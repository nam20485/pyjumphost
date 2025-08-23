# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Running the Application
```bash
# Recommended: Use Node.js http-server
npx http-server -c-1 -p 8080 .
# Then visit http://localhost:8080/index.html

# Alternative: Python server (ensure Python 3.11+ for proper .mjs MIME type)
python -m http.server 8080

# Docker option
docker build -t pyjumphost-nginx .
docker run --rm -p 8080:80 pyjumphost-nginx
```

**Important**: Never use `file://` scheme - module workers require HTTP serving.

## Architecture

This is a browser-based application that runs Python code in the browser using Pyodide via Web Workers:

### Core Components
- **`main.mjs`**: Entry point that orchestrates Python script execution and displays results
- **`workerApi.mjs`**: Provides request/response abstraction for communicating with the web worker
- **`webworker.mjs`**: Web Worker that loads Pyodide, installs local Python packages, and executes Python code
- **`index.html`**: Simple HTML page that loads the main module and displays output

### Python Package Integration
- **`py_pkg/src/mypkg/`**: Local Python package that gets dynamically installed into Pyodide's filesystem
- Package functions (`add`, `mean`, `describe`) become importable as `import mypkg` within the Python execution context
- Installation is handled by fetching package files and writing them to Pyodide's virtual `/pkg` directory

### Key Patterns
- **Async Communication**: Uses promise-based request/response pattern with unique message IDs for worker communication
- **Dynamic Package Loading**: Local Python packages are fetched and installed at runtime into Pyodide's filesystem
- **Error Handling**: Non-fatal approach to package installation - continues execution even if local packages fail to load
- **Context Injection**: JavaScript objects can be passed as context variables to Python code execution

The application demonstrates running both Python standard library (`statistics`) and custom local packages (`mypkg`) in a single execution context within the browser.