# TonYoga Italy landing page

Landing page for Tony Sanchez at the 17th IYSF World Championship of Yogasana Sports,
Marina di Camerota, Italy, 4 to 6 December 2026.

It is a React project, made to be served at **https://tonyoga.com/italy**.

## What is here

| Path | What it is |
| --- | --- |
| `frontend/` | The React project (Vite, React 19). |
| `frontend/index.html` | Page title, share tags and fonts. |
| `frontend/src/App.jsx` | The page, section by section. |
| `frontend/src/components/` | One file per section. `EnquiryForm.jsx` is the contact form. |
| `frontend/src/content.js` | Links, the facts about Tony, the gallery list and the three offers. |
| `frontend/src/index.css` | All styles. |
| `frontend/src/assets/` | The 8 photos. |
| `frontend/public/` | `favicon.ico` and `img/share.jpg` (the picture shown when the link is shared). |

## Build

Needs Node 18 or newer.

```bash
git clone https://github.com/PyTech95/tonyoga-italy.git
cd tonyoga-italy/frontend
npm ci
npm run build
```

The finished page is in `frontend/build/`.

To work on it locally, run `npm run dev` and open http://localhost:5173/italy/.
The contact form cannot send from a local copy, because the enquiry service is only on tonyoga.com.

## Put it live at tonyoga.com/italy

Every file path in the build starts with `/italy/` (`base` in `frontend/vite.config.js`), so the
build has to be served at `/italy`. Copy it into the website root as a folder named `italy`:

```bash
WEB_ROOT=/var/www/tony/build      # the folder nginx serves for tonyoga.com: check it on the server
rm -rf "$WEB_ROOT/italy"
cp -r build "$WEB_ROOT/italy"
```

Then open https://tonyoga.com/italy. No restart is needed. With the site's nginx rule
`try_files $uri $uri/index.html /index.html` it opens with and without the last slash.

To update the page later: `git pull`, `npm ci`, `npm run build`, then the three lines above again.

### Deploys of the main site

The main site's deploy script (`deploy/server-deploy.sh` in `PyTech95/TonyYoga_ios`) keeps
folders that exist only on the server, so `italy` stays in place after a deploy done with it.

Two things remove or replace it:

- Running `yarn build` by hand straight into the website root. Copy the folder again afterwards.
- Merging pull request 11 of `PyTech95/TonyYoga_ios`. It adds an older plain-HTML copy of this
  page to the main site, and every deploy would then put that copy at `/italy` in place of this
  build. Host from one place only.

## Contact form

- The form sends to the site's existing service, `POST /api/enquiries`
  (`backend/routers/enquiries.py` in the main repository). No backend change is needed.
- Each message is saved in the database (collection `enquiries`) with source `italy` and
  interest `Italy championship 2026`.
- The backend emails the message to tony@tonysanchezyoga.com and tonyoga.online@gmail.com,
  and sends the visitor a short confirmation.
- The form only sends on tonyoga.com. On any other address it shows "Preview only".

## Check after going live

1. In Admin > Settings > Email, the email switch must be on. Press "Send test".
2. Open https://tonyoga.com/italy, fill in the form with your own email and send it.
3. Confirm the message reaches tony@tonysanchezyoga.com (look in spam too) and that your
   own inbox gets the confirmation.

## Good to know

- If email is switched off or the mail server refuses, the visitor still sees "received"
  and the message is only in the database. There is no admin screen that lists enquiries,
  so step 1 above matters.
- The form has a hidden trap field against simple bots. The service itself has no spam
  limit and does not escape HTML in the email it sends to the team. Both are existing
  behaviour of `/api/enquiries`.
- Fonts load from Google Fonts. Photos are from the November 2026 studio shoot.
