This directory holds static assets that are served as-is by Vite.

Usage:
- Place files here and reference them with absolute paths starting with `/`.
  Example in React: `<img src="/images/logo.png" alt="Logo" />`
- Do not import these files in JS; they are copied directly to the dist root at build time.

Common files:
- `/favicon.ico`, `/favicon.svg`
- `/robots.txt`
- `/images/*`
- `/site.webmanifest`
