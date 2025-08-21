import { asyncRun } from "./workerApi.mjs";

const script = `
    import statistics
    statistics.stdev(A_rank)
`;

const context = {
  A_rank: [0.8, 0.4, 1.2, 3.7, 2.6, 5.8],
};

async function main() {
  const { result, error } = await asyncRun(script, context);
  if (result) {
    console.log("pyodideWorker result:", result);
    const outEl = document.getElementById("output");
    if (outEl) {
      outEl.textContent = String(result);
    }
  } else if (error) {
    console.log("pyodideWorker error:", error);
    const outEl = document.getElementById("output");
    if (outEl) {
      outEl.textContent = `Error: ${error}`;
    }
  }
}

main();