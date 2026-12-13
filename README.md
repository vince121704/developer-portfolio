## Run locally

Install Git and Node.js 22 LTS (22.12 or newer). Open a terminal in the folder where you want to save the project:

```sh
git clone https://github.com/vince121704/vxnceportfolio.git
cd vxnceportfolio
npx --yes pnpm@11.25.0 install --frozen-lockfile
npx --yes pnpm@11.25.0 dev
```

Keep the terminal running and open the URL printed by Vite, including `/vxnceportfolio/`. The default is:

http://127.0.0.1:5173/vxnceportfolio/

If port 5173 is already in use, Vite prints a different port. Use that address. Press `Ctrl+C` in the terminal to stop the server.

If you already cloned the repository, open a terminal inside `vxnceportfolio`, run `git pull`, and run the install and dev commands above. Do not open `index.html` directly.

To preview the production build locally:

```sh
npx --yes pnpm@11.25.0 build
npx --yes pnpm@11.25.0 preview
```

Open the preview URL printed in the terminal, including `/vxnceportfolio/`.

GeoMaster is at `/vxnceportfolio/activities/geomaster/index.html`. The ByteMe sample-data showcase is at `/vxnceportfolio/byteme.html`. Both work through the Vite server and on GitHub Pages.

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
