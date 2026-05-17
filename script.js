/* =====================================================
   DBOBO! KOTA HOUSE — Vanilla JS Interactions
   ===================================================== */
(() => {
  "use strict";

  /* ---- Preloader ---- */
  window.addEventListener("load", () => {
    setTimeout(() => document.getElementById("preloader")?.classList.add("done"), 400);
  });

  /* ---- Year ---- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Custom cursor ---- */
  const cursor = document.getElementById("cursor");
  const dot = document.getElementById("cursorDot");
  let mx = 0, my = 0, cx = 0, cy = 0;
  if (cursor && matchMedia("(hover:hover)").matches) {
    window.addEventListener("mousemove", e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    });
    const loop = () => {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.querySelectorAll("a,button,.card,.masonry__item,.faq__item summary,input,textarea")
      .forEach(el => {
        el.addEventListener("mouseenter", () => cursor.classList.add("hover"));
        el.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
      });
  }

  /* ---- Sticky nav scroll state ---- */
  const nav = document.getElementById("nav");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");
  burger?.addEventListener("click", () => {
    burger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navLinks?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    burger.classList.remove("open");
    navLinks.classList.remove("open");
  }));

  /* ---- Reveal on scroll ---- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  /* ---- Counter ---- */
  const counters = document.querySelectorAll("[data-count]");
  const cIO = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || "";
      const dur = 1600;
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.floor(target * eased);
        el.textContent = val.toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cIO.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(c => cIO.observe(c));

  /* ---- Magnetic buttons ---- */
  document.querySelectorAll("[data-magnet]").forEach(btn => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
    });
    btn.addEventListener("mouseleave", () => btn.style.transform = "");
  });

  /* ---- Card tilt ---- */
  document.querySelectorAll(".tilt").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `translateY(-8px) perspective(900px) rotateX(${y * -6}deg) rotateY(${x * 8}deg)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "");
  });

  /* ---- Parallax (about images & hero subtle) ---- */
  const parEls = document.querySelectorAll(".parallax");
  const parallax = () => {
    const sy = window.scrollY;
    parEls.forEach(el => {
      const speed = parseFloat(el.dataset.speed) || 0.1;
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2;
      const off = (center - window.innerHeight / 2) * speed;
      el.style.transform = `translateY(${-off}px)`;
    });
  };
  window.addEventListener("scroll", parallax, { passive: true });
  parallax();

  /* ---- Hero mouse tilt ---- */
  const heroImg = document.querySelector(".hero__img");
  if (heroImg && matchMedia("(hover:hover)").matches) {
    document.querySelector(".hero")?.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      heroImg.style.transform = `scale(1.05) translate(${x}px, ${y}px)`;
    });
  }

  /* ---- Testimonials carousel ---- */
  const track = document.getElementById("testiTrack");
  const cards = track?.children || [];
  const dots = document.getElementById("testiDots");
  let idx = 0, auto;
  if (track && cards.length) {
    [...cards].forEach((_, i) => {
      const b = document.createElement("button");
      if (i === 0) b.classList.add("active");
      b.addEventListener("click", () => go(i));
      dots.appendChild(b);
    });
    const go = (i) => {
      idx = (i + cards.length) % cards.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      [...dots.children].forEach((d, n) => d.classList.toggle("active", n === idx));
      restart();
    };
    document.getElementById("testiPrev").addEventListener("click", () => go(idx - 1));
    document.getElementById("testiNext").addEventListener("click", () => go(idx + 1));
    const restart = () => { clearInterval(auto); auto = setInterval(() => go(idx + 1), 6000); };
    restart();
  }

  /* ---- Lightbox gallery ---- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const items = [...document.querySelectorAll(".masonry__item")];
  let lbIdx = 0;
  const open = (i) => {
    lbIdx = i;
    lbImg.src = items[i].dataset.full;
    lbImg.alt = items[i].querySelector("img")?.alt || "";
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  };
  const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
  items.forEach((el, i) => el.addEventListener("click", () => open(i)));
  document.getElementById("lbClose")?.addEventListener("click", close);
  document.getElementById("lbPrev")?.addEventListener("click", () => open((lbIdx - 1 + items.length) % items.length));
  document.getElementById("lbNext")?.addEventListener("click", () => open((lbIdx + 1) % items.length));
  lb?.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") open((lbIdx - 1 + items.length) % items.length);
    if (e.key === "ArrowRight") open((lbIdx + 1) % items.length);
  });

  /* ---- Smooth anchor scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.offsetTop - 60, behavior: "smooth" });
    });
  });
})();
