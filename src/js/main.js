import { loadPartial } from "./utils.mjs";

async function init() {
  await loadPartial("main-header", "/partials/header.html");
  await loadPartial("main-footer", "/partials/footer.html");
}

init();