# OuterMind

OuterMind is a reference library for designers. It opens on your Library. The first time, the Library asks for the places you already save to, brings those saves in and keeps them in sync.

This is Saoumya's version, built on the team prototype ([Letaaa-00/Outermind-Prototype](https://github.com/Letaaa-00/Outermind-Prototype)).

## What's real

| Source | How it works | Needs |
| --- | --- | --- |
| Pinterest, public | Paste a profile or board link. OuterMind reads Pinterest's public feed for it: a profile gives the latest saves, a board gives that board. With "check for new pins" on, new pins arrive each time the app opens. | Nothing |
| Pinterest, account | Connect Pinterest, then pick boards, including secret ones. Uses the Pinterest API v5. | A Pinterest app (see below) |
| Notion | Pick pages shared with OuterMind. Each page becomes a note, and its images become references linked to it. Image links are refreshed through `/api/notion-image`, because Notion's file links expire after an hour. | A Notion integration (see below) |
| Files and links | Files from your computer, or any link with a note. | Nothing |

Phone, browser extension, Figma plugin and AI chat capture are listed under "Previews of upcoming capture methods" in Import. They are previews, not working integrations.

The Library stores data in the browser (`localStorage`). Sign-in tokens live in HTTP-only cookies and never reach the page.

## Run it locally

```bash
node tools/dev-server.mjs 3000
```

Open http://localhost:3000. The dev server serves `dist/` and runs the `api/` routes the way Vercel does. To open the simulated desktop from the original prototype, add `#desktop` to the URL.

## Deploy on Vercel

Import this repository into Vercel. Keep the root directory as `.`. No build command is needed: `vercel.json` serves `dist/`, and the files in `api/` become serverless functions.

Then add the environment variables for the sources you want to use, under Project → Settings → Environment Variables, and redeploy.

### Notion

Pick one option.

**Just your workspace (fastest).**
1. Go to notion.so/my-integrations and create an internal integration with "Read content".
2. Copy its secret into `NOTION_TOKEN`.
3. In Notion, open each page you want in OuterMind, choose ••• → Connections, and add the integration.

**Anyone's workspace (sign in with Notion).**
1. Create a public integration at notion.so/my-integrations.
2. Set its redirect URI to `https://<your-domain>/api/notion-callback`.
3. Copy the client ID and secret into `NOTION_CLIENT_ID` and `NOTION_CLIENT_SECRET`.

### Pinterest account sign-in (optional)

Public links work without this.
1. Create an app at developers.pinterest.com. Pinterest reviews new apps before they get Trial access.
2. Set the redirect URI to `https://<your-domain>/api/pinterest-callback`.
3. Copy the app ID and secret into `PINTEREST_APP_ID` and `PINTEREST_APP_SECRET`.

## Map

- `dist/boot.js`, `dist/boot-open.js`: open straight into the Library.
- `dist/sources.js`, `dist/sources.css`: Pinterest and Notion import, the Library's first-run panel, and sync on open.
- `api/`: `status`, `pinterest`, `pinterest-connect`, `pinterest-callback`, `notion`, `notion-image`, `notion-connect`, `notion-callback`, `disconnect`.
- The rest of `dist/` is the team prototype: Library views, Create with AI, Maintain and Community.
