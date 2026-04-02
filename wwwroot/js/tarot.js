(function () {
  "use strict";
  var labels = ["Сейчас", "Препятствие", "Совет", "Скрытое", "Итог", "Дальше", "Звезда"];
  var btn = document.getElementById("tarotDraw");
  var countEl = document.getElementById("tarotCount");
  var spread = document.getElementById("tarotSpread");
  var err = document.getElementById("tarotError");

  btn?.addEventListener("click", async function () {
    if (!spread || !countEl) return;
    err.style.display = "none";
    spread.innerHTML = "";
    var n = parseInt(countEl.value, 10) || 3;
    try {
      var res = await fetch("/api/tarot/draw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ count: n }),
      });
      if (!res.ok) throw new Error("Ошибка сервера");
      var cards = await res.json();
      cards.forEach(function (c, i) {
        var div = document.createElement("div");
        div.className = "tarot-card-ui";
        div.style.animationDelay = i * 0.08 + "s";
        div.innerHTML =
          '<div class="tarot-pos">' +
          (labels[i] || "Карта " + (i + 1)) +
          "</div><h3>" +
          c.name +
          "</h3><p>" +
          c.meaning +
          "</p>";
        spread.appendChild(div);
      });
    } catch (e) {
      err.textContent = "Не удалось получить расклад. Проверьте, что сайт запущен через dotnet run.";
      err.style.display = "block";
    }
  });
})();
