# Dark Hill lander

A one-page site built with [Astro](https://astro.build).

## Run it in VS Code

Needs [Node.js](https://nodejs.org) 22.23.4 or newer (`node -v` to check).

1. File > Open Folder, and choose this folder (the one containing `package.json`).
2. Terminal > New Terminal, then run `npm install` and `npm run dev`.
3. Open http://localhost:4322

## Change it

- Words, prices and contact details: `src/data/site.ts` (all sample content)
- Colours: the top of `src/styles/global.css`
- Page layout: `src/pages/index.astro`

## Host it on GitHub Pages

1. Create an empty public repository on GitHub, without a README.
2. In it, open Settings > Pages and set Source to **GitHub Actions**.
3. Put these files in the repository on the `main` branch. In VS Code: Source Control >
   Initialize Repository, commit, then add the repository as a remote and push.
   Uploading in the browser also works, but include the hidden `.github` folder and
   leave out `node_modules` and `dist`.
4. The Actions tab shows the deploy. The site appears at
   `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

If the first deploy ran before step 2 and failed, open it in Actions and choose Re-run all jobs.
Every later push to `main` redeploys the site.
