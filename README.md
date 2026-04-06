# ISBN React UI

This is a Vite React app for entry form data. It is configured to deploy as a static site.

## Local use

1. Run `npm install`
2. Run `npm run dev`
3. Open the local URL shown in the terminal

## Build

- Run `npm run build`
- The generated static site is in `dist/`

## Deploy to GitHub Pages

1. Create a GitHub repository for this project
2. Add it as a remote in this folder:
   ```bash
   git remote add origin https://github.com/<your-user>/<your-repo>.git
   ```
3. Commit and push the code:
   ```bash
   git add .
   git commit -m "Prepare deploy"
   git push -u origin main
   ```
4. Deploy:
   ```bash
   npm run deploy
   ```

After that, your app will be available at `https://<your-user>.github.io/<your-repo>/`.

## Note

- This app currently saves data in the browser `localStorage`.
- Data will remain only in the same browser and machine.
