"""
Crystallography — Local & Production Server (Python 3 Standard Library)
- Serves static website files safely (blocks .env, server.py, and data/)
- Stores reader private messages in SQLite (data/messages.db)
- Authenticates owner via ADMIN_PASSWORD & HMAC-signed bearer tokens
- Automatically sends email notifications to readers on owner reply via Resend or SMTP
  without exposing the owner's private contact information.
"""

from __future__ import annotations

import base64
import datetime
import email.message
import hashlib
import hmac
import http.server
import json
import mimetypes
import os
import re
import secrets
import smtplib
import sqlite3
import ssl
import urllib.error
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DB_PATH = DATA_DIR / "messages.db"
PREVIEW_LOG = DATA_DIR / "outbox_preview.log"


def load_dotenv(env_path: Path) -> None:
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        k = k.strip()
        v = v.strip().strip('"').strip("'")
        if k and k not in os.environ:
            os.environ[k] = v


load_dotenv(BASE_DIR / ".env")

PORT = int(os.environ.get("PORT", "8080"))
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "crystallography-admin")
SESSION_SECRET = os.environ.get("SESSION_SECRET", secrets.token_hex(32)).encode("utf-8")
FROM_EMAIL = os.environ.get("FROM_EMAIL", "mxtal2014 <no-reply@example.com>")
OWNER_EMAIL = os.environ.get("OWNER_EMAIL", "").strip()
SITE_URL = os.environ.get("SITE_URL", f"http://localhost:{PORT}").rstrip("/")
RESEND_API_KEY = os.environ.get("RESEND_API_KEY", "").strip()
SMTP_HOST = os.environ.get("SMTP_HOST", "").strip()
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
SMTP_USER = os.environ.get("SMTP_USER", "").strip()
SMTP_PASS = os.environ.get("SMTP_PASS", "").strip()
# Gmail App Passwords are often copied with spaces (e.g. "abcd efgh ijkl mnop")
if "gmail" in SMTP_HOST.lower():
    SMTP_PASS = SMTP_PASS.replace(" ", "")

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def init_db() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                topic TEXT NOT NULL,
                message TEXT NOT NULL,
                lang TEXT NOT NULL DEFAULT 'en',
                created_at TEXT NOT NULL,
                reply_text TEXT,
                replied_at TEXT,
                notify_status TEXT
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS site_stats (
                key TEXT PRIMARY KEY,
                val INTEGER NOT NULL DEFAULT 0
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS visitors (
                visitor_id TEXT PRIMARY KEY,
                first_seen TEXT NOT NULL,
                last_seen TEXT NOT NULL,
                visits INTEGER NOT NULL DEFAULT 1
            )
            """
        )
        conn.execute("INSERT OR IGNORE INTO site_stats (key, val) VALUES ('total_views', 0)")
        conn.commit()


def sign_token(ttl_seconds: int = 86400) -> str:
    exp = int(datetime.datetime.now(datetime.timezone.utc).timestamp()) + ttl_seconds
    payload = base64.urlsafe_b64encode(json.dumps({"role": "owner", "exp": exp}).encode("utf-8")).decode("ascii")
    sig = hmac.new(SESSION_SECRET, payload.encode("ascii"), hashlib.sha256).hexdigest()
    return f"{payload}.{sig}"


def verify_token(token: str) -> bool:
    if not token or "." not in token:
        return False
    payload, sig = token.split(".", 1)
    expected = hmac.new(SESSION_SECRET, payload.encode("ascii"), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(sig, expected):
        return False
    try:
        data = json.loads(base64.urlsafe_b64decode(payload.encode("ascii")).decode("utf-8"))
        now = int(datetime.datetime.now(datetime.timezone.utc).timestamp())
        return data.get("role") == "owner" and int(data.get("exp", 0)) > now
    except Exception:
        return False


def send_email_notification(to_addr: str, subject: str, body_text: str) -> str:
    """
    Sends email via Resend API or SMTP using server-side credentials.
    Owner's personal contact email is never placed in headers/replies.
    Falls back to local preview log if neither Resend nor SMTP is configured.
    """
    resend_attempted = False
    if RESEND_API_KEY and ("onboarding@resend.dev" not in FROM_EMAIL or not (SMTP_HOST and SMTP_USER and SMTP_PASS) or to_addr.lower() == OWNER_EMAIL.lower()):
        resend_attempted = True
        payload = json.dumps(
            {
                "from": FROM_EMAIL,
                "to": [to_addr],
                "subject": subject,
                "text": body_text,
            }
        ).encode("utf-8")
        req = urllib.request.Request(
            "https://api.resend.com/emails",
            data=payload,
            headers={
                "Authorization": f"Bearer {RESEND_API_KEY}",
                "Content-Type": "application/json",
                "User-Agent": "Crystallography/1.0",
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                if 200 <= resp.status < 300:
                    return "sent"
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="ignore")
            print(f"[Email error via Resend] HTTP {exc.code}: {detail}")
        except urllib.error.URLError as exc:
            print(f"[Email error via Resend] {exc}")

    if SMTP_HOST and SMTP_USER and SMTP_PASS:
        msg = email.message.EmailMessage()
        msg["Subject"] = subject
        smtp_from = f"mxtal2014 <{SMTP_USER}>" if "onboarding@resend.dev" in FROM_EMAIL else FROM_EMAIL
        msg["From"] = smtp_from
        msg["To"] = to_addr
        msg.set_content(body_text)
        try:
            ctx = ssl.create_default_context()
            if SMTP_PORT == 465:
                with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, context=ctx, timeout=12) as smtp:
                    smtp.login(SMTP_USER, SMTP_PASS)
                    smtp.send_message(msg)
            else:
                with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=12) as smtp:
                    smtp.starttls(context=ctx)
                    smtp.login(SMTP_USER, SMTP_PASS)
                    smtp.send_message(msg)
            return "sent"
        except Exception as exc:
            print(f"[Email error via SMTP] {exc}")
            return "failed"

    if resend_attempted:
        return "failed"

    # Local dev preview fallback
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    stamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    entry = f"\n--- [{stamp}] TO: {to_addr} | SUBJECT: {subject} ---\n{body_text}\n"
    with PREVIEW_LOG.open("a", encoding="utf-8") as fh:
        fh.write(entry)
    return "local-preview"


class AtlasHandler(http.server.BaseHTTPRequestHandler):
    def _send_json(self, code: int, data: dict) -> None:
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def _read_json(self) -> dict | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0 or length > 65536:
                return None
            raw = self.rfile.read(length)
            return json.loads(raw.decode("utf-8"))
        except Exception:
            return None

    def _is_owner(self) -> bool:
        auth = self.headers.get("Authorization", "")
        if auth.startswith("Bearer "):
            return verify_token(auth[7:].strip())
        return False

    def do_GET(self) -> None:
        path_only = self.path.split("?", 1)[0]

        if path_only == "/api/stats":
            with sqlite3.connect(DB_PATH) as conn:
                row_views = conn.execute("SELECT val FROM site_stats WHERE key = 'total_views'").fetchone()
                row_uniq = conn.execute("SELECT COUNT(*) FROM visitors").fetchone()
            self._send_json(
                200,
                {
                    "total_views": int(row_views[0]) if row_views else 0,
                    "unique_visitors": int(row_uniq[0]) if row_uniq else 0,
                },
            )
            return

        if path_only == "/api/admin/messages":
            if not self._is_owner():
                self._send_json(401, {"error": "Unauthorized"})
                return
            with sqlite3.connect(DB_PATH) as conn:
                conn.row_factory = sqlite3.Row
                rows = conn.execute(
                    "SELECT id, name, email, topic, message, lang, created_at, reply_text, replied_at, notify_status "
                    "FROM messages ORDER BY id DESC"
                ).fetchall()
            self._send_json(200, {"messages": [dict(r) for r in rows]})
            return

        # Serve static files safely
        rel = "index.html" if path_only == "/" else path_only.lstrip("/")
        if rel.startswith("data/") or rel in {"server.py", ".env", ".env.example"} or rel.startswith("."):
            self.send_error(403, "Forbidden")
            return

        target = (BASE_DIR / rel).resolve()
        try:
            target.relative_to(BASE_DIR.resolve())
        except ValueError:
            self.send_error(403, "Forbidden")
            return

        if not target.is_file():
            self.send_error(404, "Not Found")
            return

        ctype, _ = mimetypes.guess_type(str(target))
        data = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", f"{ctype or 'application/octet-stream'}; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self) -> None:
        path_only = self.path.split("?", 1)[0]

        if path_only == "/api/stats/visit":
            body = self._read_json() or {}
            visitor_id = re.sub(r"[^a-zA-Z0-9_-]", "", str(body.get("visitor_id", "")))[:64]
            count_view = bool(body.get("count_view", True))
            now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
            with sqlite3.connect(DB_PATH) as conn:
                if count_view:
                    conn.execute("UPDATE site_stats SET val = val + 1 WHERE key = 'total_views'")
                if visitor_id:
                    existing = conn.execute("SELECT visits FROM visitors WHERE visitor_id = ?", (visitor_id,)).fetchone()
                    if existing:
                        if count_view:
                            conn.execute(
                                "UPDATE visitors SET last_seen = ?, visits = visits + 1 WHERE visitor_id = ?",
                                (now, visitor_id),
                            )
                    else:
                        conn.execute(
                            "INSERT INTO visitors (visitor_id, first_seen, last_seen, visits) VALUES (?, ?, ?, 1)",
                            (visitor_id, now, now),
                        )
                conn.commit()
                row_views = conn.execute("SELECT val FROM site_stats WHERE key = 'total_views'").fetchone()
                row_uniq = conn.execute("SELECT COUNT(*) FROM visitors").fetchone()
            self._send_json(
                200,
                {
                    "total_views": int(row_views[0]) if row_views else 0,
                    "unique_visitors": int(row_uniq[0]) if row_uniq else 0,
                },
            )
            return

        if path_only == "/api/messages":
            body = self._read_json()
            if not body:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return
            name = str(body.get("name", "")).strip()[:80]
            reader_email = str(body.get("email", "")).strip()[:120]
            topic = str(body.get("topic", "")).strip()[:120]
            message = str(body.get("message", "")).strip()[:2000]
            lang = "zh-Hant" if body.get("lang") == "zh-Hant" else "en"

            if not name or not topic or not message or not EMAIL_RE.match(reader_email):
                self._send_json(400, {"error": "Please provide your name, a valid email, topic, and message."})
                return

            now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
            with sqlite3.connect(DB_PATH) as conn:
                cur = conn.execute(
                    "INSERT INTO messages (name, email, topic, message, lang, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                    (name, reader_email, topic, message, lang, now),
                )
                msg_id = cur.lastrowid
                conn.commit()

            # Optional private alert to owner (server-side only; OWNER_EMAIL is never exposed to clients)
            if OWNER_EMAIL:
                send_email_notification(
                    OWNER_EMAIL,
                    f"[mxtal2014] New reader message (#{msg_id}): {topic}",
                    f"From: {name} ({reader_email})\nTopic: {topic}\n\n{message}\n\nReply via Owner Inbox at {SITE_URL}",
                )

            self._send_json(201, {"ok": True, "id": msg_id})
            return

        if path_only == "/api/admin/login":
            body = self._read_json()
            if not body:
                self._send_json(400, {"error": "Invalid payload"})
                return
            pw = str(body.get("password", ""))
            if not hmac.compare_digest(pw.encode("utf-8"), ADMIN_PASSWORD.encode("utf-8")):
                self._send_json(401, {"error": "Invalid owner password"})
                return
            self._send_json(200, {"token": sign_token()})
            return

        if path_only == "/api/admin/reply":
            if not self._is_owner():
                self._send_json(401, {"error": "Unauthorized"})
                return
            body = self._read_json()
            if not body:
                self._send_json(400, {"error": "Invalid payload"})
                return
            msg_id = body.get("id")
            reply_text = str(body.get("reply", "")).strip()[:3000]
            if not isinstance(msg_id, int) or not reply_text:
                self._send_json(400, {"error": "Message ID and reply text are required"})
                return

            with sqlite3.connect(DB_PATH) as conn:
                conn.row_factory = sqlite3.Row
                row = conn.execute("SELECT * FROM messages WHERE id = ?", (msg_id,)).fetchone()
                if not row:
                    self._send_json(404, {"error": "Message not found"})
                    return

                if row["lang"] == "zh-Hant":
                    subj = f"[晶體學圖譜] 作者回覆您的訊息：{row['topic']}"
                    mail_body = (
                        f"{row['name']} 您好：\n\n"
                        f"網站作者已回覆您在《晶體學圖譜》留下的私人訊息。\n\n"
                        f"【您的提問】\n{row['message']}\n\n"
                        f"【作者回覆】\n{reply_text}\n\n"
                        f"若有任何後續問題，歡迎回到網站私訊區再次留言：{SITE_URL}/#contact-owner\n"
                        f"（此為系統自動通知信，請勿直接回覆此郵件）"
                    )
                else:
                    subj = f"[mxtal2014] Reply to your message: {row['topic']}"
                    mail_body = (
                        f"Hi {row['name']},\n\n"
                        f"The Crystallography owner has replied to your private message.\n\n"
                        f"Your original message:\n{row['message']}\n\n"
                        f"Owner's reply:\n{reply_text}\n\n"
                        f"To send a follow-up question, please use the website message form: {SITE_URL}/#contact-owner\n"
                        f"(This is an automated notification email; please do not reply directly.)"
                    )

                notify_status = send_email_notification(row["email"], subj, mail_body)
                replied_at = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
                conn.execute(
                    "UPDATE messages SET reply_text = ?, replied_at = ?, notify_status = ? WHERE id = ?",
                    (reply_text, replied_at, notify_status, msg_id),
                )
                conn.commit()

            self._send_json(200, {"ok": True, "notify_status": notify_status})
            return

        self._send_json(404, {"error": "Not found"})


if __name__ == "__main__":
    init_db()
    if ADMIN_PASSWORD == "crystallography-admin":
        print("[Notice] Using default local ADMIN_PASSWORD='crystallography-admin'. Set ADMIN_PASSWORD in .env before public deployment.")
    if not RESEND_API_KEY and not SMTP_HOST:
        print(f"[Notice] No SMTP/Resend key set — email notifications will be saved to {PREVIEW_LOG} in local-preview mode.")
    server = http.server.ThreadingHTTPServer(("0.0.0.0", PORT), AtlasHandler)
    print(f"Crystallography running at http://localhost:{PORT}")
    if OWNER_EMAIL:
        mode = "Resend API" if RESEND_API_KEY else (f"SMTP ({SMTP_HOST})" if (SMTP_HOST and SMTP_USER and SMTP_PASS) else "local-preview (data/outbox_preview.log)")
        print(f"[Email] OWNER_EMAIL configured | delivery mode: {mode}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down...")
        server.shutdown()
