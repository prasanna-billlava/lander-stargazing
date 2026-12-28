import { defineConfig } from 'astro/config';

// On GitHub Actions the address is worked out from the repository name, so the
// same code works in any repo. Locally the site is served from "/".
// Using a custom domain? Replace this with: site: 'https://yourdomain.com', base: '/'
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repo?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;

export default defineConfig({
  site: owner ? `https://${owner.toLowerCase()}.github.io` : 'http://localhost',
  base: owner && !isUserSite ? `/${repo}` : '/',
});
