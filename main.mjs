import { asyncRun } from "./workerApi.mjs";

// Example: use stdlib AND our local package `mypkg` loaded by the worker.
const script = `
import statistics
from mypkg import add, mean, describe

sdev = statistics.stdev(A_rank)
sum_val = add(2, 3)
mean_val = mean(A_rank)
summary = describe(A_rank)

# Return a composite result
{"stdev": sdev, "sum": sum_val, "mean": mean_val, "summary": summary}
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
      outEl.textContent = JSON.stringify(result, null, 2);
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