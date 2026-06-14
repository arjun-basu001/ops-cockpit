# 🛠️ GitHub Pages Troubleshooting Guide

This guide outlines the steps required to troubleshoot common deployment errors when publishing Ops-Cockpit to GitHub Pages, specifically blank screens and resource resolution errors.

## 1. Fix the Target Folder Source in GitHub Settings

Since Ops-Cockpit compiles static production assets to the specialized `/docs` directory (to keep all deployment files visible and easily manageable on the `main` branch), you must instruct GitHub Pages to point to the `/docs` folder instead of the branch root:

1. Navigate to your repository on GitHub.
2. Click on **Settings** (clover menu in the top navigation bar).
3. Select **Pages** in the left sidebar menu (under the "Code and automation" section).
4. Under **Build and deployment** -> **Source**, ensure **Deploy from a branch** is selected.
5. In the **Branch** dropdown, select **`main`**.
6. **CRITICAL STEP**: Change the directory folder dropdown next to the branch from `/ (root)` to **`/docs`**.
7. Click **Save**.

## 2. Verify Root Base-Path Alignment

Ensure your `vite.config.ts` includes the correct root directory folder sub-address. In our case, this is configured exactly as:

```typescript
export default defineConfig(() => {
  return {
    base: '/ops-cockpit/',
    build: {
      outDir: 'docs',
      emptyOutDir: true,
    },
    // ...
  };
});
```

This base path ensures that built HTML files reference the compiled JS/CSS assets under `/ops-cockpit/assets/...` instead of root relative `/assets/...`, which prevents server resource resolution errors (404s).

## 3. Clear Browser Service Worker Caches

If your page is still blank after applying steps 1 and 2, the browser console may be serving a stale caching layer. Force-reload the page without cache:
* **Chrome/Edge/Firefox (macOS)**: `Cmd + Shift + R`
* **Chrome/Edge/Firefox (Windows/Linux)**: `Ctrl + F5`
* Or open **Chrome DevTools** -> **Application** -> **Storage** -> Click **Clear site data**.
