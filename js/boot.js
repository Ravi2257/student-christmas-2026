/* Creates the SITE object the content files fill in, and notices typing
   mistakes in those files so the page can say which file to check. */
window.SITE = { problems: [] };
window.addEventListener("error", function (e) {
  if (e.filename && /\/content\/[^/]+\.js/.test(e.filename)) {
    SITE.problems.push(e.filename.split("/").pop() + ", near line " + e.lineno + ": " + e.message);
  }
});