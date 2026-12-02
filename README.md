# TonYoga Italy landing page

Landing page for Tony Sanchez at the 17th IYSF World Championship of Yogasana Sports,
Marina di Camerota, Italy, 4 to 6 December 2026.

It is made to be served at **https://tonyoga.com/italy**.

## What is here

| Path | What it is |
| --- | --- |
| `italy/index.html` | The page. One file, with its styles and script inside. |
| `italy/img/` | 8 photos, and `share.jpg` (the picture shown when the link is shared). |

The page uses the paths `/italy/img/...`, so the folder has to be served at `/italy`.
It does not work from another folder name without changing those paths.

## Put it live

1. Copy the whole `italy` folder into the website root on the server. This is the folder
   nginx serves, where the site's own `index.html` is (`/var/www/tony/build` in
   `VPS_DEPLOYMENT.md` of the main repository).
2. Open https://tonyoga.com/italy. No build and no restart are needed. It works with and
   without the last slash.

A full deploy of the main site rebuilds the website root, so a folder that was only copied
there is lost at the next deploy. To keep the page, the same files are in the main
repository as `frontend/public/italy/`
([PyTech95/TonyYoga_ios pull request 11](https://github.com/PyTech95/TonyYoga_ios/pull/11)).
Merge that, or copy the folder again after each deploy.

## Contact form

- The form sends to the site's existing service, `POST /api/enquiries`
  (`backend/routers/enquiries.py` in the main repository). No backend change is needed.
- Each message is saved in the database (collection `enquiries`) with source `italy` and
  interest `Italy championship 2026`.
- The backend emails the message to tony@tonysanchezyoga.com and tonyoga.online@gmail.com,
  and sends the visitor a short confirmation.
- The form only sends on tonyoga.com. On any other address it shows "Preview only".

## Check after uploading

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
