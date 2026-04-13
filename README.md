# chengdashia Hexo Source

This repository contains the Hexo source for <https://chengdashia.github.io>.

## Publishing Flow

1. Qexo writes posts and pages to this source repository.
2. A push to `main` triggers `.github/workflows/deploy.yml`.
3. GitHub Actions runs `npm ci` and `npm run build`.
4. The generated `public/` directory is pushed to `chengdashia/chengdashia.github.io` on the `master` branch.

## Required GitHub Secret

Add this repository secret before relying on automatic deployment:

- `PAGES_DEPLOY_TOKEN`: a GitHub token that can write to `chengdashia/chengdashia.github.io`.

The same token can also be used in Qexo if it has write access to this source repository.
