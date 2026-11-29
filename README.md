# Kernbeam

React and Vite marketing website for a software and AI engineering company.

## Run locally

Use Node.js 22.12+ in the 22.x release line, or Node.js 24+. Then run:

```sh
npm ci
npm run dev
```

If Windows PowerShell reports that `npm.ps1` cannot be loaded, use the `.cmd` launcher from the project folder. Run `npm.cmd ci` on first setup or after the lockfile changes, then start the development server.

```powershell
npm.cmd run dev
```

Open the local URL Vite prints (usually `http://127.0.0.1:5173`). Leave the server running while you edit `src/main.jsx` or `src/style.css`. Saving a file updates the page automatically. Press Ctrl+C in the terminal to stop the server.

## Homepage inquiries

Run the local dev server and submit the form under Contact. With email delivery unconfigured, each submission is saved as a JSON file under `~/.stratum-systems/inquiries/` in your user home directory. The form confirms local storage. Local preview uses the same handler.

## Deploy on Vercel

Import the repository root with the Vite preset. Use `npm run build` and the `dist` output directory. Vercel serves the contact endpoint from `api/contact.js`.

To email inquiries, configure these server-side environment variables in Vercel and redeploy. For local email testing, fill in the root `.env` file and restart Vite. On a fresh checkout, copy `.env.example` to `.env` first.

- `RESEND_API_KEY` — a Resend API key with sending permission.
- `CONTACT_FROM` — a sender address on your verified Resend domain.
- `CONTACT_TO` — the inbox that receives project inquiries.

The visitor’s email is the reply-to address. In production, the form confirms submission once Resend accepts the message. If delivery is unavailable, visitors can retry with their entries intact. To also show a public email link, set `VITE_CONTACT_EMAIL` before building.
