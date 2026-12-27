// src/browser.ts
import { run } from "./mod.ts";
export { run };

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('script[type="text/ibi"]').forEach((s) => {
    console.log(`Run ibi`);
    run(s.textContent ?? "");
  });
});
