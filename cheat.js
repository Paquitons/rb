(function () {
  function toast(msg) {
    var d = document.createElement("div");
    d.textContent = msg;
    d.style.cssText = "position:fixed;top:10px;right:10px;z-index:99999;background:#060e1a;color:#e8a020;border:2px solid #e8a020;border-radius:6px;padding:8px 12px;font:14px Arial,sans-serif";
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 1200);
  }
  window.addEventListener("keydown", function (e) {
    if (e.key !== "`") return;
    e.preventDefault();
    try {
      var g = yyInst(null, null, 98);
      if (g && typeof g.gmlcoach_credit === "number") {
        g.gmlcoach_credit += 100;
        toast("+100 credits (" + g.gmlcoach_credit + ")");
      } else {
        toast("Credits not found here. Open a career first.");
      }
    } catch (err) {
      toast("Cheat failed: " + err.message);
    }
  }, true);
})();
