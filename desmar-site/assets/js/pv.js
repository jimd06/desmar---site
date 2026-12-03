/* Μετρητής επισκεπτών Desmar: χωρίς cookies, χωρίς προσωπικά στοιχεία.
   Στέλνει μόνο τη σελίδα, από πού ήρθε ο επισκέπτης και το πλάτος της οθόνης.
   ?nocount=1 → η συσκευή αυτή δεν μετριέται πια (για εμάς), ?nocount=0 → ξανά. */
(function () {
  try {
    var q = location.search;
    if (/[?&]nocount=1/.test(q)) localStorage.setItem("dm_nocount", "1");
    if (/[?&]nocount=0/.test(q)) localStorage.removeItem("dm_nocount");
    if (localStorage.getItem("dm_nocount") === "1") return;
  } catch (e) { /* χωρίς localStorage: μετράμε κανονικά */ }
  if (navigator.webdriver) return;
  var body = JSON.stringify({ u: location.href, r: document.referrer || "", w: window.innerWidth || 0 });
  var url = "https://api.desmar.ai/api/v1/pv";
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: "text/plain" }))) return;
  } catch (e) { /* συνεχίζουμε με fetch */ }
  try {
    fetch(url, { method: "POST", body: body, credentials: "include", keepalive: true,
                 headers: { "Content-Type": "text/plain" } });
  } catch (e) { /* τίποτα: ο μετρητής δεν επηρεάζει ποτέ τη σελίδα */ }
})();
