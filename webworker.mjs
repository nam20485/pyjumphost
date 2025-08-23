// webworker.mjs
import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v0.28.2/full/pyodide.mjs";

let pyodideReadyPromise = loadPyodide();

// Install a local pure-Python package (served with this app) into Pyodide's FS so it can be imported.
async function installLocalPythonPackage(pyodide) {
  // We keep this very defensive: if files are missing, just skip without breaking user code.
  try {
    const base = new URL("./py_pkg/src/mypkg/", import.meta.url);
    const files = ["__init__.py", "examples.py"]; // keep in sync with py_pkg/src/mypkg

    // Ensure target dirs exist
    try { pyodide.FS.mkdir("/pkg"); } catch {}
    try { pyodide.FS.mkdir("/pkg/mypkg"); } catch {}

    for (const fname of files) {
      const url = new URL(fname, base);
      const res = await fetch(url);
      if (!res.ok) continue;
      const text = await res.text();
      pyodide.FS.writeFile(`/pkg/mypkg/${fname}`, text);
    }

    // Prepend /pkg to sys.path so `import mypkg` works
    await pyodide.runPythonAsync(
      "import sys\n" +
      "p = '/pkg'\n" +
      "\n" +
      "# Avoid duplicating on hot reloads\n" +
      "\n" +
      "sys.path = ([p] + [x for x in sys.path if x != p])\n"
    );
  } catch (e) {
    // Non-fatal: surface in console for debugging but do not block execution
    console.warn("Local package install skipped/failed:", e);
  }
}

self.onmessage = async (event) => {
  // make sure loading is done
  const pyodide = await pyodideReadyPromise;
  const { id, python, context } = event.data;

  // Make local package available (best-effort)
  await installLocalPythonPackage(pyodide);

  // Now load any built-in packages we need, run the code, and send the result back.
  await pyodide.loadPackagesFromImports(python);

  // make a Python dictionary with the data from `context`
  const dict = pyodide.globals.get("dict");
  const globals = dict(Object.entries(context));
  try {
    // Execute the python code in this context
    const result = await pyodide.runPythonAsync(python, { globals });
    self.postMessage({ result, id });
  } catch (error) {
    self.postMessage({ error: error.message, id });
  }
};