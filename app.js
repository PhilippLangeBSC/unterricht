// Zeigt die Themen und Materialien einer Klassenseite an.
// Die Liste THEMEN steht direkt in der jeweiligen Klassenseite (index.html).
(function () {
  var ziel = document.getElementById("themen");
  var themen = window.THEMEN || [];
  if (!themen.length) {
    ziel.innerHTML = '<div class="leer">Hier erscheinen bald die Materialien.</div>';
    return;
  }
  themen.forEach(function (t) {
    var sec = document.createElement("section");
    sec.className = "thema";
    var h = document.createElement("h2");
    h.textContent = t.thema;
    sec.appendChild(h);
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
    sec.appendChild(liste);
    ziel.appendChild(sec);
  });
})();
