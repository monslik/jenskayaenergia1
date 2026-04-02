(function () {
  "use strict";

  // Плавное появление блоков при скролле
  const revealEls = document.querySelectorAll("[data-reveal]");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));

  // 3D-наклон карточек
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      card.style.setProperty("--gx", `${x}%`);
      card.style.setProperty("--gy", `${y}%`);
      const rx = (y / 100 - 0.5) * -12;
      const ry = (x / 100 - 0.5) * 12;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  // Кнопка + ответ C# API
  const btn = document.getElementById("pulseBtn");
  const hint = document.getElementById("apiHint");
  btn?.addEventListener("click", async () => {
    btn.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }],
      { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
    try {
      const res = await fetch("/api/energy");
      if (!res.ok) throw new Error("no api");
      const data = await res.json();
      if (hint && data.message) hint.textContent = data.message;
    } catch {
      if (hint) {
        hint.textContent =
          "Откройте сайт через сервер (dotnet run), чтобы получить послание с API.";
      }
    }
  });

  // Лёгкие частицы на canvas
  const canvas = document.getElementById("particles");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  const prefersReduced =
    typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dots = [];
  var light =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(max-width: 768px)").matches;
  const COUNT = prefersReduced ? 0 : light ? 28 : 48;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  for (let i = 0; i < COUNT; i++) {
    dots.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2.2 + 0.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      a: Math.random() * 0.5 + 0.2,
    });
  }

  function tick() {
    if (!ctx || COUNT === 0) return;
    ctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > w) d.vx *= -1;
      if (d.y < 0 || d.y > h) d.vy *= -1;
      const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 4);
      g.addColorStop(0, `rgba(232, 164, 196, ${d.a})`);
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize);
  if (COUNT > 0) requestAnimationFrame(tick);
})();
