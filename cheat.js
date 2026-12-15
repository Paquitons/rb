(function () {
  var FIELDS = [
    ["coach_credit", "Coach credits"],
    ["recruitment_credits", "Recruitment credits"],
    ["recruitment_credits_cap", "Recruitment credits cap"]
  ];
  function slotKeys() {
    return Object.keys(localStorage).filter(function (k) { return /savedata\d*\.ini$/i.test(k); });
  }
  function getVal(text, name) {
    var m = text.match(new RegExp("^" + name + "\\s*=\\s*\"?([^\"\\r\\n]*)\"?", "m"));
    return m ? m[1] : null;
  }
  function setVal(text, name, val) {
    return text.replace(new RegExp("^(" + name + "\\s*=\\s*\"?)[^\"\\r\\n]*(\"?)", "m"), function (_, a, b) { return a + val + b; });
  }
  var box;
  function build() {
    box = document.createElement("div");
    box.style.cssText = "position:fixed;top:10px;right:10px;z-index:99999;background:#060e1a;color:#faf8f5;border:2px solid #e8a020;border-radius:8px;padding:12px;font:14px Arial,sans-serif;width:260px;display:none";
    document.body.appendChild(box);
  }
  function render() {
    var keys = slotKeys();
    var h = "<b style='color:#e8a020'>Cheat menu</b> <span style='float:right;cursor:pointer' id='cm_x'>X</span><br><br>";
    if (!keys.length) { box.innerHTML = h + "No save found. Start a game and play a down first."; return wire(); }
    h += "Save: <select id='cm_slot' style='width:100%'>" + keys.map(function (k) { return "<option value='" + k + "'>" + k + "</option>"; }).join("") + "</select><br><br>";
    h += "<div id='cm_fields'></div><button id='cm_apply' style='width:100%;margin-top:8px'>Apply and reload</button><div id='cm_msg' style='margin-top:6px;color:#e8a020'></div>";
    box.innerHTML = h; wire(); fill();
  }
  function fill() {
    var k = document.getElementById("cm_slot").value, t = localStorage.getItem(k) || "", f = "";
    FIELDS.forEach(function (x) {
      var v = getVal(t, x[0]);
      f += x[1] + "<br><input data-f='" + x[0] + "' value='" + (v === null ? "" : v) + "' " + (v === null ? "disabled placeholder='not in save'" : "") + " style='width:100%;margin-bottom:6px'><br>";
    });
    document.getElementById("cm_fields").innerHTML = f;
  }
  function wire() {
    var x = document.getElementById("cm_x"); if (x) x.onclick = function () { box.style.display = "none"; };
    var s = document.getElementById("cm_slot"); if (s) s.onchange = fill;
    var a = document.getElementById("cm_apply");
    if (a) a.onclick = function () {
      var k = document.getElementById("cm_slot").value, t = localStorage.getItem(k);
      if (t.indexOf("[savegame]") < 0) { document.getElementById("cm_msg").textContent = "Save format not recognized."; return; }
      [].forEach.call(document.querySelectorAll("#cm_fields input:not([disabled])"), function (i) {
        var n = parseFloat(i.value); if (!isNaN(n)) t = setVal(t, i.getAttribute("data-f"), n);
      });
      localStorage.setItem(k, t); location.reload();
    };
  }
  window.addEventListener("keydown", function (e) {
    if (e.key === "F9") { e.preventDefault(); if (!box) build(); box.style.display = box.style.display === "none" ? "block" : "none"; if (box.style.display === "block") render(); }
  }, true);
})();
