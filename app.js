// Zeigt die Themen einer Klassenseite als Reiter an.
// Die Liste THEMEN steht direkt in der jeweiligen Klassenseite (index.html).
(function () {
  var ziel = document.getElementById("themen");
  var themen = window.THEMEN || [];
  if (!themen.length) {
    ziel.innerHTML = '<div class="leer">Hier erscheinen bald die Materialien.</div>';
    return;
  }
  var nav = document.createElement("nav");
  nav.className = "tabs";
  nav.setAttribute("role", "tablist");
  var inhalt = document.createElement("div");
  ziel.appendChild(nav);
  ziel.appendChild(inhalt);

  function slug(s) { return s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  function zeige(index) {
    var t = themen[index];
    [].forEach.call(nav.children, function (b, k) {
      b.classList.toggle("aktiv", k === index);
      b.setAttribute("aria-selected", k === index ? "true" : "false");
    });
    inhalt.innerHTML = "";
    var liste = document.createElement("div");
    liste.className = "liste";
    (t.dateien || []).forEach(function (d) {
      var a = document.createElement("a");
      a.className = "material";
      a.href = d.datei;
      var txt = document.createElement("div");
      var ti = document.createElement("div");
      ti.className = "titel";
      ti.textContent = d.titel;
      txt.appendChild(ti);
      if (d.info) {
        var inf = document.createElement("div");
        inf.className = "info";
        inf.textContent = d.info;
        txt.appendChild(inf);
      }
      var p = document.createElement("span");
      p.className = "pfeil";
      p.textContent = "→";
      a.appendChild(txt);
      a.appendChild(p);
      liste.appendChild(a);
    });
    if (!liste.children.length) liste.innerHTML = '<div class="leer">Zu diesem Thema gibt es noch kein Material.</div>';
    inhalt.appendChild(liste);
    history.replaceState(null, "", "#" + slug(t.thema));
  }

  var start = themen.length - 1;
  themen.forEach(function (t, k) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "tab";
    b.setAttribute("role", "tab");
    b.textContent = t.thema;
    b.addEventListener("click", function () { zeige(k); });
    nav.appendChild(b);
    if (location.hash === "#" + slug(t.thema)) start = k;
  });
  zeige(start);
})();
