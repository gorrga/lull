# Lull offline copy

Standalone copy of the Lull baby sleep app. It keeps logs in this browser's localStorage under the key `lull.v1`. There is no server and no account.

This copy does not include the Grok builder script, Grok project tags, or the `/__grok/` paths. Atkinson Hyperlegible is stored locally in `assets/fonts/`.

## Open it locally

Service workers and localStorage need http, so do not open `index.html` directly from the file system.

```bash
cd lull-site
python3 -m http.server 8080
```

Then open http://127.0.0.1:8080/

## Host on GitHub Pages

1. Create a public repository named `lull` under `gorrga`.
2. Put the contents of this folder (not the folder itself) at the repository root, including `.nojekyll`.
3. In Settings, Pages, deploy from the `main` branch, root folder.
4. The app will be at https://gorrga.github.io/lull/

Paths are relative, so the same files also work at a domain root.

## Offline

After the first visit, `sw.js` caches the app. It can then open with no network. On a phone, use Add to Home Screen.

## Moving logs from the old grok.me address

localStorage does not carry across domains. If a link opens this app with `#import=` followed by the URL-encoded JSON of the old `lull.v1` value, the inline script saves that JSON and clears the hash before the app starts.

Logs already saved on daisy-yellow-valley-wave.grok.me stay on that site until they are exported this way.
