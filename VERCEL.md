Deploying to Vercel (manual)

1) Push your repo to GitHub

```bash
git init
git add .
git commit -m "Initial: movie-search"
# create repo on GitHub and add remote, then:
git remote add origin <your-git-url>
git push -u origin main
```

2) Deploy via Vercel web UI
- Go to https://vercel.com/dashboard
- Import Project → select your GitHub repo
- Build settings (if asked):
  - Framework Preset: Other
  - Build Command: `npm run build`
  - Output Directory: `dist`
- Deploy

3) Or deploy with Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

Notes
- `vercel.json` is included to force static-build and SPA routing.
- If you want CI/CD on pushes to `main`, enable the Git provider integration in Vercel.
