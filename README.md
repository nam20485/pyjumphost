# pyjumphost

Run `main.mjs` in the browser from `index.html` using a module worker that executes Python via Pyodide.

## Quick start

1. Serve the folder over HTTP (don’t use the `file://` scheme; module workers won’t load there).
2. Open `http://localhost:PORT/index.html` in your browser.

### Option A — Node (recommended)

```pwsh
# from the project root
npx http-server -c-1 -p 8080 .
```

Then visit:

```
http://localhost:8080/index.html
```

### Option B — VS Code Live Server

- Install the "Live Server" extension
- Right‑click `index.html` > "Open with Live Server"

### Option C — Python

```pwsh
# Python 3.11+ recommended (serves .mjs with a JS MIME type on most setups)
python -m http.server 8080
```

If your Python version serves `.mjs` with the wrong MIME type (browser console shows a MIME error), prefer Option A or use a different static server.

### Option D — Docker + Nginx (production‑friendly)

```pwsh
# build and run
docker build -t pyjumphost-nginx .
docker run --rm -p 8080:80 pyjumphost-nginx
# open http://localhost:8080/index.html
```

Nginx is configured to serve `.mjs` as `application/javascript`.

## What you should see

- The page shows a JSON object with results from the stdlib and a local Python package.
- Also check the browser console for log output.

## Local Python package (used from Pyodide)

A small package is included at `py_pkg/src/mypkg` with functions `add`, `mean`, and `describe`. The web worker makes it importable (`import mypkg`) by writing it into Pyodide's in‑memory filesystem and prepending `/pkg` to `sys.path`.

## Files

- `index.html` — loads `main.mjs` as an ES module and shows the result on the page.
- `main.mjs` — calls `asyncRun(...)` and writes composite results to the page and console.
- `workerApi.mjs` — spawns a module `webworker.mjs` and implements a request/response helper.
- `webworker.mjs` — loads Pyodide, exposes a local Python package, and executes the provided Python.
- `Dockerfile` / `nginx.conf` — containerized static server.
- `py_pkg/src/mypkg` — example local Python package.
