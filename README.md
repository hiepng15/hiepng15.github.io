# Nguyễn Huy Hiệp

Source for [hiepng15.github.io](https://hiepng15.github.io/), my portfolio of research and engineering projects.

## Local development

Use Node.js 22 and npm. From a fresh clone, run `npm ci` once, then `npm start`.
The development server opens at [localhost:3000](http://localhost:3000).

- Edit the introduction, biography, work experience and contact section in `src/`.
- Edit the project list in `src/Work.js` and the figures in `src/projects/`.
- The HTML template, page title, favicon and manifest are in `public/`.

Run `npm test -- --watchAll=false --runInBand` for the tests and `npm run build` for a local production build.
The output in `build/` is generated and ignored by Git.

## GitHub Pages

In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
The [Portfolio Pages workflow](.github/workflows/pages.yml) runs the tests and builds the site on pull requests to `main`.
Only a push to `main` or a manual run on `main` can publish the contents of `build/`.

Review the result in [Actions → Portfolio Pages](https://github.com/hiepng15/hiepng15.github.io/actions/workflows/pages.yml).
To republish the latest commit, choose **Run workflow**, select `main` and confirm.
