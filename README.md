# Petits Scholars International — Official Website

A responsive, progressive educational web application for **Petits Scholars International** (Airport Residential Area, Accra, Ghana — EYFS Nursery & Cambridge Primary, ages 6 months to 11 years).

Designed & developed by **Felix Anark** ([anarkajaab@gmail.com](mailto:anarkajaab@gmail.com)).

## Repository Structure

| Path | Purpose |
| :--- | :--- |
| `index.html` | Main application shell, semantic header/footer chrome, modals, and accessibility dock |
| `assets/css/styles.css` | Custom design tokens, glassmorphism surfaces, fluid typography, and accessibility overrides |
| `assets/js/app.js` | Hash-based SPA router (19 views), grounded school content, Ask the Bear (`⌘K`), interactive 6m–11y Journey Explorer, synced video transcript cinema player, and placement concierge |
| `404.html` | Automatic SPA route fallback for GitHub Pages |
| `.nojekyll` | Disables Jekyll processing on GitHub Pages |

## Quick Upload to GitHub

### Option 1 — GitHub Web Interface (No Terminal Needed)
1. Sign in to GitHub and create a new repository (for example, `petits-scholars-international`).
2. Click **uploading an existing file** (or **Add file → Upload files**).
3. Unzip this folder and drag all files (`index.html`, `404.html`, `.nojekyll`, `.gitignore`, `README.md`, and the `assets/` folder) into the upload box.
4. Click **Commit changes**.

### Option 2 — Git CLI (Terminal)
Unzip the archive, open a terminal inside the folder, and run:

```bash
git init
git add .
git commit -m "Initial commit: Petits Scholars International website"
git branch -M main
git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/<YOUR-REPO-NAME>.git
git push -u origin main
```

## Enable Free Live Hosting on GitHub Pages
1. Open your repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Within 60 seconds your live site will publish at `https://<YOUR-GITHUB-USERNAME>.github.io/<YOUR-REPO-NAME>/`.

## Local Development Preview
Run any lightweight static file server from the project root:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080` in your browser.
