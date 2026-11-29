# Stratum Studio

React and Vite marketing website for a software engineering studio.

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

## Configure and launch

1. Replace the sample studio name, service copy, and concept portfolio with your business details in `src/main.jsx`. Update the title and description in `index.html` and replace `public/mark.svg` with your brand mark.
2. Set `VITE_CONTACT_EMAIL` to your business inbox before building. The form opens an email draft on the visitor’s device. With no inbox configured, it displays a short availability message. If you need direct submissions, connect a form service or server endpoint before launch.
3. Run `npm ci` followed by `npm run build`. Use `npm run preview` to check the production bundle locally.
4. Publish the contents of `dist/` to the root of your static host. On a Git-based static host, use `npm run build` as the build command and `dist` as the output directory. Configure `VITE_CONTACT_EMAIL` as a build-time environment variable on the host.
5. Attach your domain, enable HTTPS, and send yourself a test inquiry from the live site.

The original hero and freight images are included as locally served WebP files.
