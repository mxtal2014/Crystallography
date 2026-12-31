/* ==========================================================================
   Crystallography — App Bootstrap, Theme, TOC, 300-Q Quiz & Messaging
   ========================================================================== */

(function () {
  "use strict";

  // Paste your deployed Google Apps Script Web App URL here:
  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyfzjiXPBf52rRZfGmGqsJPYNSt3guHERw5Gg1wbBKmnX8cjF8X6-6blC-eoGPyRCV0/exec";

  const QUIZ_PAGE_SIZE = 10;

  const QUIZ_STATE = {
    activeLevel: "beginner",
    answers: {
      beginner: {},
      intermediate: {},
      advanced: {}
    },
    currentIndices: {
      beginner: null,
      intermediate: null,
      advanced: null
    },
    seenPool: {
      beginner: new Set(),
      intermediate: new Set(),
      advanced: new Set()
    }
  };

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function pickNextRandomSet(level, bankLen) {
    const count = Math.min(QUIZ_PAGE_SIZE, bankLen);
    if (bankLen === 0) return [];
    const seen = QUIZ_STATE.seenPool[level];
    let remaining = [];
    for (let i = 0; i < bankLen; i++) {
      if (!seen.has(i)) remaining.push(i);
    }
    if (remaining.length < count) {
      // Finish remaining unseen first, then start a new shuffled cycle
      seen.clear();
      const firstBatch = shuffleArray(remaining);
      const rest = shuffleArray(
        Array.from({ length: bankLen }, (_, i) => i).filter(i => !firstBatch.includes(i))
      );
      const picked = firstBatch.concat(rest.slice(0, count - firstBatch.length));
      picked.forEach(idx => seen.add(idx));
      return picked;
    }
    const picked = shuffleArray(remaining).slice(0, count);
    picked.forEach(idx => seen.add(idx));
    return picked;
  }

  function ensureCurrentSet(level, bankLen) {
    const cur = QUIZ_STATE.currentIndices[level];
    if (!cur || !cur.length || cur.some(i => i >= bankLen)) {
      QUIZ_STATE.currentIndices[level] = pickNextRandomSet(level, bankLen);
      QUIZ_STATE.answers[level] = {};
    }
    return QUIZ_STATE.currentIndices[level];
  }

  function t(key, fallback) {
    return (window.CRYSTAL_I18N && window.CRYSTAL_I18N.t(key)) || fallback || "";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatOverbars(str) {
    return escapeHtml(str).replace(/([0-9a-zA-Z])\u0304/g, '<span class="miller-bar">$1</span>');
  }

  function stripLeadingNumber(str) {
    return String(str || "").replace(/^\s*\d+\.\s*/, "");
  }

  /* ------------------------------------------------------------------------
     Quiz Rendering (100-Q bank per level, show 10 random, refresh button)
     ------------------------------------------------------------------------ */
  function updateQuizScore() {
    const level = QUIZ_STATE.activeLevel;
    const bank = window.CRYSTAL_I18N ? window.CRYSTAL_I18N.getQuizzes(level) : [];
    const indices = ensureCurrentSet(level, bank.length);
    const ansMap = QUIZ_STATE.answers[level] || {};
    let correct = 0;
    let answered = 0;
    indices.forEach((bankIdx, displayIdx) => {
      const item = bank[bankIdx];
      if (!item) return;
      if (ansMap[displayIdx] !== undefined) {
        answered++;
        if (ansMap[displayIdx] === item.ans) correct++;
      }
    });
    const badge = document.getElementById("quiz-score-badge");
    if (badge) {
      badge.textContent = `${correct} / ${indices.length} (${answered}/${indices.length})`;
    }
    const metaEl = document.getElementById("quiz-bank-meta");
    if (metaEl) {
      const fmt = t("quizBankMetaFmt", "Showing {shown} random questions · Bank: {total} · Seen in cycle: {seen}/{total}");
      metaEl.textContent = fmt
        .replace(/\{shown\}/g, String(indices.length))
        .replace(/\{total\}/g, String(bank.length))
        .replace(/\{seen\}/g, String(QUIZ_STATE.seenPool[level].size));
    }
  }

  window.renderQuizzes = function () {
    const container = document.getElementById("quiz-container");
    if (!container || !window.CRYSTAL_I18N) return;
    const level = QUIZ_STATE.activeLevel;
    const bank = window.CRYSTAL_I18N.getQuizzes(level);
    const indices = ensureCurrentSet(level, bank.length);
    const ansMap = QUIZ_STATE.answers[level] || {};
    container.innerHTML = "";

    const badgeClassMap = {
      beginner: "badge-beginner",
      intermediate: "badge-intermediate",
      advanced: "badge-advanced"
    };
    const badgeLabelMap = {
      beginner: t("level1Tag", "BEGINNER"),
      intermediate: t("level2Tag", "INTERMEDIATE"),
      advanced: t("level3Tag", "ADVANCED")
    };

    indices.forEach((bankIdx, displayIdx) => {
      const item = bank[bankIdx];
      if (!item) return;

      const card = document.createElement("div");
      card.className = "quiz-card";

      const badge = document.createElement("span");
      badge.className = `track-badge ${badgeClassMap[level]}`;
      badge.textContent = `${badgeLabelMap[level]} · #${bankIdx + 1}`;

      const qEl = document.createElement("p");
      qEl.className = "quiz-q";
      qEl.innerHTML = formatOverbars(`${displayIdx + 1}. ${stripLeadingNumber(item.q)}`);

      const optsWrap = document.createElement("div");
      optsWrap.className = "quiz-options";

      const fb = document.createElement("div");
      fb.className = "quiz-feedback";
      const secId = item.sec || "";
      const secAnchor = secId === "1.1b" ? "#nobel-prizes" : (secId ? `#ch-${secId.replace(/\./g, "-")}` : "");
      const isZh = window.CRYSTAL_I18N.getLang && window.CRYSTAL_I18N.getLang() === "zh-Hant";
      const secLabel = secId ? (isZh ? `相關章節：§${secId}` : `Related section: §${secId}`) : "";
      fb.innerHTML =
        `<div>${formatOverbars(item.exp)}</div>` +
        (secId ? `<a class="quiz-sec-ref" href="${secAnchor}">${escapeHtml(secLabel)} →</a>` : "");

      const chosen = ansMap[displayIdx];

      item.opts.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opt";
        btn.innerHTML = formatOverbars(optText);

        if (chosen !== undefined) {
          if (idx === item.ans) btn.classList.add("correct");
          else if (idx === chosen) btn.classList.add("wrong");
        }

        btn.addEventListener("click", () => {
          QUIZ_STATE.answers[level][displayIdx] = idx;
          optsWrap.querySelectorAll(".quiz-opt").forEach((b, bIdx) => {
            b.classList.remove("correct", "wrong");
            if (bIdx === item.ans) b.classList.add("correct");
            else if (bIdx === idx) b.classList.add("wrong");
          });
          fb.classList.add("visible");
          updateQuizScore();
        });
        optsWrap.appendChild(btn);
      });

      if (chosen !== undefined) {
        fb.classList.add("visible");
      }

      card.appendChild(badge);
      card.appendChild(qEl);
      card.appendChild(optsWrap);
      card.appendChild(fb);
      container.appendChild(card);
    });

    updateQuizScore();
  };

  function initQuizControls() {
    document.querySelectorAll(".quiz-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        QUIZ_STATE.activeLevel = tab.dataset.quizLevel;
        document.querySelectorAll(".quiz-tab").forEach(b => {
          b.classList.toggle("active", b === tab);
        });
        window.renderQuizzes();
      });
    });

    const refreshBtn = document.getElementById("quiz-refresh-btn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => {
        const level = QUIZ_STATE.activeLevel;
        const bank = window.CRYSTAL_I18N ? window.CRYSTAL_I18N.getQuizzes(level) : [];
        QUIZ_STATE.currentIndices[level] = pickNextRandomSet(level, bank.length);
        QUIZ_STATE.answers[level] = {};
        window.renderQuizzes();
      });
    }

    const resetBtn = document.getElementById("quiz-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        QUIZ_STATE.answers[QUIZ_STATE.activeLevel] = {};
        window.renderQuizzes();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Reader Private Messaging + Owner Inbox Modal
     ------------------------------------------------------------------------ */
  let ownerToken = "";

  function setStatus(el, kind, msg) {
    if (!el) return;
    el.className = "msg-status" + (kind ? ` ${kind}` : "");
    el.textContent = msg || "";
  }

  function initReaderMessageForm() {
    const form = document.getElementById("reader-msg-form");
    const statusEl = document.getElementById("msg-status");
    const submitBtn = document.getElementById("msg-submit-btn");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL === "YOUR_WEB_APP_URL") {
        setStatus(statusEl, "err", "Apps Script URL is not configured yet.");
        return;
      }

      const payload = {
        name: document.getElementById("msg-name").value.trim(),
        email: document.getElementById("msg-email").value.trim(),
        topic: document.getElementById("msg-topic").value.trim(),
        message: document.getElementById("msg-body").value.trim(),
        lang: window.CRYSTAL_I18N ? window.CRYSTAL_I18N.getLang() : "en"
      };

      submitBtn.disabled = true;
      setStatus(statusEl, "", "");

      try {
        // When running on the local/self-hosted Python server (server.py),
        // post directly to /api/messages so messages appear in Owner Inbox
        // and trigger server-side email notifications to OWNER_EMAIL.
        const isLocalBackend = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
        let resp, data;

        if (isLocalBackend) {
          resp = await fetch("/api/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          data = await resp.json().catch(() => ({}));
          if (!resp.ok || !data.ok) {
            setStatus(statusEl, "err", data.error || t("msgErrGeneric"));
          } else {
            setStatus(statusEl, "ok", t("msgSentOk"));
            form.reset();
          }
        } else if (APPS_SCRIPT_URL && APPS_SCRIPT_URL !== "YOUR_WEB_APP_URL") {
          resp = await fetch(APPS_SCRIPT_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
          });
          data = await resp.json().catch(() => ({}));
          if (!resp.ok || data.status !== "ok") {
            setStatus(statusEl, "err", data.error || t("msgErrGeneric"));
          } else {
            setStatus(statusEl, "ok", t("msgSentOk"));
            form.reset();
          }
        } else {
          resp = await fetch("/api/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          data = await resp.json().catch(() => ({}));
          if (!resp.ok) {
            setStatus(statusEl, "err", data.error || t("msgErrGeneric"));
          } else {
            setStatus(statusEl, "ok", t("msgSentOk"));
            form.reset();
          }
        }
      } catch (_err) {
        setStatus(statusEl, "err", t("msgErrGeneric") || "Failed to send message.");
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  function initOwnerInboxModal() {
    const openBtn = document.getElementById("open-owner-inbox-btn");
    const modal = document.getElementById("owner-modal");
    const closeBtn = document.getElementById("close-owner-modal");
    const loginView = document.getElementById("owner-login-view");
    const inboxView = document.getElementById("owner-inbox-view");
    const loginForm = document.getElementById("owner-login-form");
    const loginStatus = document.getElementById("owner-login-status");
    const passInput = document.getElementById("owner-password-input");
    const refreshBtn = document.getElementById("refresh-inbox-btn");
    const logoutBtn = document.getElementById("owner-logout-btn");
    const listEl = document.getElementById("owner-messages-list");
    const countEl = document.getElementById("inbox-count-label");

    if (!openBtn || !modal) return;

    function openModal() {
      modal.hidden = false;
      if (ownerToken) {
        loginView.hidden = true;
        inboxView.hidden = false;
        loadMessages();
      } else {
        loginView.hidden = false;
        inboxView.hidden = true;
        if (window.location.protocol === "file:") {
          setStatus(loginStatus, "err", `You opened this page as a local file (${window.location.href}). Close this tab and open http://localhost:8080 in your browser while python server.py is running.`);
        } else {
          setStatus(loginStatus, "", "");
        }
      }
    }

    function closeModal() {
      modal.hidden = true;
    }

    async function loadMessages() {
      if (window.location.protocol === "file:") {
        listEl.innerHTML = `<div class="msg-status err">${escapeHtml(t("msgErrLocal"))}</div>`;
        return;
      }
      try {
        const resp = await fetch("/api/admin/messages", {
          headers: { Authorization: `Bearer ${ownerToken}` }
        });
        if (resp.status === 401) {
          ownerToken = "";
          loginView.hidden = false;
          inboxView.hidden = true;
          return;
        }
        const data = await resp.json();
        const msgs = data.messages || [];
        countEl.textContent = `${t("inboxCountLabel", "Messages:")} ${msgs.length}`;

        if (!msgs.length) {
          listEl.innerHTML = `<p class="modal-desc">${escapeHtml(t("inboxEmpty", "No messages yet."))}</p>`;
          return;
        }

        listEl.innerHTML = "";
        msgs.forEach(m => {
          const card = document.createElement("div");
          card.className = "inbox-item";

          const badgeHtml = m.reply_text
            ? `<span class="track-badge badge-beginner">${escapeHtml(t("lblRepliedBadge", "Replied"))} · ${escapeHtml(m.notify_status === "sent" ? t("lblNotifiedBadge", "Email Sent") : t("lblLocalPreviewBadge", "Local Preview"))}</span>`
            : `<span class="track-badge badge-advanced">Unread / Pending</span>`;

          card.innerHTML = `
            <div class="inbox-meta">
              <span><strong>${escapeHtml(m.name)}</strong> (${escapeHtml(m.email)})</span>
              <span>${escapeHtml(m.created_at)}</span>
            </div>
            <div class="inbox-topic">${badgeHtml} &nbsp;${escapeHtml(m.topic)}</div>
            <p class="inbox-msg">${escapeHtml(m.message)}</p>
          `;

          const replyBox = document.createElement("div");
          replyBox.className = "inbox-reply-box";

          if (m.reply_text) {
            const prev = document.createElement("div");
            prev.className = "inbox-existing-reply";
            prev.innerHTML = `<strong>Reply (${escapeHtml(m.replied_at || "")}):</strong><br>${escapeHtml(m.reply_text)}`;
            replyBox.appendChild(prev);
          }

          const replyForm = document.createElement("form");
          replyForm.className = "msg-form";
          const ta = document.createElement("textarea");
          ta.rows = 2;
          ta.required = true;
          ta.placeholder = t("lblReplyPlaceholder", "Write your reply...");
          const sendRow = document.createElement("div");
          sendRow.className = "msg-form-actions";
          const sendBtn = document.createElement("button");
          sendBtn.type = "submit";
          sendBtn.className = "btn btn-sm btn-primary";
          sendBtn.textContent = t("btnSendReply", "Send Reply & Notify Reader");
          const rStatus = document.createElement("div");
          rStatus.className = "msg-status";

          sendRow.appendChild(sendBtn);
          replyForm.appendChild(ta);
          replyForm.appendChild(sendRow);
          replyForm.appendChild(rStatus);

          replyForm.addEventListener("submit", async (ev) => {
            ev.preventDefault();
            sendBtn.disabled = true;
            try {
              const rResp = await fetch("/api/admin/reply", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${ownerToken}`
                },
                body: JSON.stringify({ id: m.id, reply: ta.value.trim() })
              });
              const rData = await rResp.json().catch(() => ({}));
              if (!rResp.ok) {
                setStatus(rStatus, "err", rData.error || "Failed to send reply");
              } else {
                loadMessages();
              }
            } catch (_e) {
              setStatus(rStatus, "err", "Server unreachable");
            } finally {
              sendBtn.disabled = false;
            }
          });

          replyBox.appendChild(replyForm);
          card.appendChild(replyBox);
          listEl.appendChild(card);
        });
      } catch (_err) {
        listEl.innerHTML = `<div class="msg-status err">${escapeHtml(t("msgErrLocal"))}</div>`;
      }
    }

    openBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (window.location.protocol === "file:") {
        setStatus(loginStatus, "err", `You opened this page as a local file (${window.location.href}). Close this tab and open http://localhost:8080 in your browser while python server.py is running.`);
        return;
      }
      setStatus(loginStatus, "", "");
      try {
        const resp = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password: passInput.value })
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok || !data.token) {
          setStatus(loginStatus, "err", data.error || `Login failed (HTTP ${resp.status})`);
          return;
        }
        ownerToken = data.token;
        passInput.value = "";
        loginView.hidden = true;
        inboxView.hidden = false;
        loadMessages();
      } catch (err) {
        setStatus(loginStatus, "err", `Cannot reach backend at ${window.location.origin}/api/admin/login (${err && err.message ? err.message : "network error"}). Open http://localhost:8080 and make sure python server.py is running.`);
      }
    });

    if (refreshBtn) refreshBtn.addEventListener("click", loadMessages);
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        ownerToken = "";
        loginView.hidden = false;
        inboxView.hidden = true;
      });
    }
  }

  /* ------------------------------------------------------------------------
     Theme, Sidebar & Language Bootstrap
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem("crystal_theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("crystal_theme", next);
        if (window.CRYSTAL_LABS) window.CRYSTAL_LABS.redrawAll();
      });
    }
  }

  function initSidebar() {
    const sidebar = document.getElementById("sidebar-toc");
    const openBtn = document.getElementById("mobile-toc-btn");
    const closeBtn = document.getElementById("close-toc-btn");
    if (openBtn && sidebar) openBtn.addEventListener("click", () => sidebar.classList.add("open"));
    if (closeBtn && sidebar) closeBtn.addEventListener("click", () => sidebar.classList.remove("open"));
    if (sidebar) {
      sidebar.querySelectorAll(".toc-link").forEach(link => {
        link.addEventListener("click", () => sidebar.classList.remove("open"));
      });
    }

    const links = Array.from(document.querySelectorAll(".toc-link"));
    const targets = links.map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === id));
          }
        });
      }, { rootMargin: "-20% 0px -65% 0px" });
      targets.forEach(tEl => obs.observe(tEl));
    }
  }

  function initLanguageControls() {
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        window.CRYSTAL_I18N.setLang(btn.dataset.lang);
      });
    });

    const savedLang = localStorage.getItem("crystal_lang") || "en";
    window.CRYSTAL_I18N.setLang(savedLang === "zh-Hans" ? "zh-Hant" : savedLang);
  }

  async function initViewCounter() {
    const viewsEl = document.getElementById("stat-total-views");
    const uniqEl = document.getElementById("stat-unique-visitors");
    if (!viewsEl || !uniqEl) return;

    if (window.location.protocol === "file:") {
      viewsEl.textContent = "Local";
      uniqEl.textContent = "1";
      return;
    }

    let vid = localStorage.getItem("crystal_visitor_id");
    if (!vid) {
      vid = "v_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem("crystal_visitor_id", vid);
    }

    const countedSession = sessionStorage.getItem("crystal_counted_view") === "1";
    try {
      const resp = await fetch("/api/stats/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitor_id: vid, count_view: !countedSession })
      });
      if (resp.ok) {
        const data = await resp.json();
        viewsEl.textContent = Number(data.total_views || 0).toLocaleString();
        uniqEl.textContent = Number(data.unique_visitors || 0).toLocaleString();
        sessionStorage.setItem("crystal_counted_view", "1");
      }
    } catch (_err) {
      viewsEl.textContent = "—";
      uniqEl.textContent = "—";
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initSidebar();
    initQuizControls();
    initReaderMessageForm();
    initOwnerInboxModal();
    if (window.CRYSTAL_LABS) window.CRYSTAL_LABS.initAll();
    initLanguageControls();
    initViewCounter();
  });
})();