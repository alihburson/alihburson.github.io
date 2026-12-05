# Portfolio

Plain HTML/CSS/JS. No build step.

## Edit
Everything personal lives in `data.js`: your email/links, projects, experience.
Leave a project link's `url` as `""` and it simply won't show.
Put your resume PDF next to `index.html` as `resume.pdf` (the Resume button points to it).

## Preview locally
    python3 -m http.server 8000   # then open http://localhost:8000

## Host free on GitHub Pages
1. Create a repo named `<your-username>.github.io` and push these files to `main`.
2. Repo Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Your site is live at `https://<your-username>.github.io` within a minute or two.
