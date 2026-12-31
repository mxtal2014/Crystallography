# Crystallography (EN / 繁體中文)

An interactive, bilingual (**English & Traditional Chinese**) crystallography website covering **Beginner → Intermediate → Advanced** concepts with:
- **6 Interactive Laboratories** (3D Bravais lattices, 3D Miller planes, 2D symmetry & 5-fold restriction, Bragg's Law wavefronts, Ewald sphere & extinctions, and 1D Fourier phase problem)
- **100-Question Self-Check Quiz Bank per Level** (300 questions total, showing 10 random per level with a Refresh button)
- **Private Reader Messaging & Owner Auto-Reply Email Notifications** (keeps the owner's contact information completely private on the server)

## Run Locally on Windows

Start the zero-dependency Python 3 server inside this folder:

```powershell
python server.py
```

Then open `http://localhost:8080` in your browser.

- **Owner Inbox:** Click **Owner Inbox** in the *Leave a Private Message* section. Default local password: `crystallography-admin` (set `ADMIN_PASSWORD` in `.env` before deploying online).
- **Email Notifications:** Server-side owner notifications are configured in `.env` (`OWNER_EMAIL=laichinwu@gmail.com`, blocked from browser access). Out of the box on local PC, replies are saved to SQLite (`data/messages.db`) and logged to `data/outbox_preview.log`. Add your Gmail App Password to `SMTP_PASS` (or set `RESEND_API_KEY`) in `.env` to deliver real emails automatically.

## Hosting & Sharing Online (Google Sites vs. Better Methods)

Because the private messaging & auto-reply system protects the owner's email on the server, **static-only** hosts (Google Sites, GitHub Pages) cannot run `server.py` directly. Recommended free hosting options:

1. **Render / Railway / Fly.io / PythonAnywhere (Free tier):** Deploy this folder and run `python server.py` with environment variables (`ADMIN_PASSWORD`, `FROM_EMAIL`, `RESEND_API_KEY` or `SMTP_*`).
2. **Google Sites Integration:** Once hosted on Render/Railway/etc., link or embed your live URL inside a Google Site if you want a `sites.google.com` portal page.

## Non-Profit Educational Citations

- [IUCr Teaching Pamphlets](https://www.iucr.org/what-we-do/education/pamphlets)
- [IUCr Online Dictionary of Crystallography](https://dictionary.iucr.org/)
- [RCSB PDB-101 Guide to Understanding PDB Data](https://pdb101.rcsb.org/learn/guide-to-understanding-pdb-data/contents)
- [Bilbao Crystallographic Server](https://cryst.ehu.es/)
- [Crystallography Open Database (COD)](https://www.crystallography.net/cod/)
- [CCDC Education & Outreach](https://www.ccdc.cam.ac.uk/community/education-and-outreach/)
- [ASM Materials Platform for Data Science (Pearson's Crystal Data)](https://asm.mpds.io/#start)
- [AMCSD (American Mineralogist Crystal Structure Database)](https://www.rruff.net/amcsd)
