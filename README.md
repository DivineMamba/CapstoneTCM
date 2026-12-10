# Harmony Medical Hall

The React application contains the Harmony Medical Hall homepage and a
login/sign-up page.

## Project structure

```text
.
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── about.png
│   │   ├── Emily.png
│   │   ├── hero.png
│   │   ├── logo.png
│   │   ├── Michael.png
│   │   └── Sarah.png
│   ├── components/
│   │   ├── AboutComponent.jsx
│   │   ├── BackToTop.jsx
│   │   ├── DoctorsComponent.jsx
│   │   ├── FeaturesComponent.jsx
│   │   ├── FooterComponent.jsx
│   │   ├── HeroComponent.jsx
│   │   ├── NavbarComponent.jsx
│   │   └── TestimonialComponent.jsx
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── pages/
│   │   └── LoginPage.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── supabaseClient.js
├── .env.example
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Upload the source to GitHub

Create an empty GitHub repository, then run these commands from this project
folder, replacing the remote URL with your repository's URL:

```powershell
git init -b main
git add .
git commit -m "Initial homepage"
git remote add origin https://github.com/your-user/your-repository.git
git push -u origin main
```

## Publish with GitHub Pages

1. Push the source to a GitHub repository as described above.
2. In PowerShell, set the base path to the repository name (including the
   leading and trailing `/`), then deploy:

   ```powershell
   $env:VITE_BASE_PATH = "/your-repository-name/"
   npm run deploy
   ```

   For a `username.github.io` repository or a custom domain, use `/` instead.
3. In the repository settings, open **Pages** and select the `gh-pages` branch
   with the `/(root)` folder as the publishing source.

The deploy command builds `dist/` and publishes it to `gh-pages`. The app uses
hash-based routes so the login page also works when hosted on GitHub Pages.

## Authentication setup

The login and sign-up forms use Supabase email/password authentication. Copy
`.env.example` to `.env.local` and add your Supabase project URL and anon key.
Environment files are excluded from Git.
