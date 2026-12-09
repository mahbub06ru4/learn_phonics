# Deployment (GitHub Pages)

Static site, HashRouter, no server.

```bash
cd apps/phonics && npm run deploy
```
This builds and copies the output to `<repo>/docs/` with `.nojekyll` and `CNAME` = `phonics.skilldev.org`. Commit and push `docs/`.

GitHub → Settings → Pages: branch `main`, folder `/docs`, custom domain `phonics.skilldev.org`, then Enforce HTTPS once the certificate is issued.

DNS (Namecheap): CNAME `phonics` → `mahbub06ru4.github.io`.
