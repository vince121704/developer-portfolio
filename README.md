## Run locally

Install Node.js 22, then open a terminal and run:

```sh
git clone https://github.com/vince121704/vxnceportfolio.git
cd vxnceportfolio
npm install -g pnpm@11.25.0
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite, normally:

http://127.0.0.1:5173/vxnceportfolio/

To preview the production build locally:

```sh
pnpm build
pnpm preview
```

Open the preview URL printed in the terminal, including `/vxnceportfolio/`.

## Deploy to GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Push changes to the `main` branch:

   ```sh
   git add .
   git commit -m "update portfolio"
   git push origin main
   ```

5. Open the **Actions** tab and wait for **Deploy portfolio to GitHub Pages** to finish successfully. The workflow builds the site and publishes it automatically.
6. Visit https://vince121704.github.io/vxnceportfolio/.

Keep the `base` value in `vite.config.js` set to `/vxnceportfolio/`. If the repository name changes, update that value before deploying again.
