/* Playground settings.
   "api" is the address of the Antahpragna API (no trailing slash needed). Leave it empty to show "launching soon".
   IMPORTANT: if you change the API address, also change "connect-src" in the Content-Security-Policy <meta> tag
   at the top of every .html page (search for antahpragna-api.onrender.com), or the browser will block the requests. */
window.IC_PLAYGROUND = {
  api: "https://antahpragna-api.onrender.com",
  region: "Singapore"
};
// Company address shown in every page footer and on the Contact page. Write it between the quotes; use \n for a new line.
window.IC_COMPANY = { address: "" };
