/* ==========================================================================
   MAIN.JS — Lógica do site (você não precisa editar este arquivo).
   Conteúdo vem de js/config.js.
   Módulos: Util · Render · Sky (partículas) · Counter · Player · Intro ·
            Reveal (scroll) · Gallery · Letter · Reasons · Finale
   ========================================================================== */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const HEART_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';

  /* ------------------------------------------------------------- Util */
  const Util = {
    /** "DD/MM/AAAA" + "HH:MM" -> Date local */
    parseDate(d, t = "00:00") {
      const [dd, mm, yyyy] = d.split("/").map(Number);
      const [hh = 0, mi = 0] = (t || "00:00").split(":").map(Number);
      return new Date(yyyy, mm - 1, dd, hh, mi, 0);
    },
    fmtTime(s) {
      if (!isFinite(s)) return "0:00";
      const m = Math.floor(s / 60), r = Math.floor(s % 60);
      return `${m}:${String(r).padStart(2, "0")}`;
    },
    /** Imagem com fallback elegante caso o link/arquivo falhe */
    img(src, alt = "", loading = "lazy") {
      const img = new Image();
      img.alt = alt;
      img.decoding = "async";
      img.loading = loading;
      img.onerror = () => img.parentElement && img.parentElement.classList.add("img-fallback");
      img.src = src;
      return img;
    },
    toast(msg, ms = 3200) {
      const t = $("#toast");
      t.textContent = msg;
      t.classList.add("is-on");
      clearTimeout(t._h);
      t._h = setTimeout(() => t.classList.remove("is-on"), ms);
    },
  };

  /* ----------------------------------------------------------- Render
     Injeta os textos do CONFIG no HTML.                                    */
  const Render = {
    init() {
      const C = CONFIG;
      const set = (sel, val) => $$(sel).forEach((el) => (el.textContent = val));
      set("[data-nome]", C.nomeDela);
      set("[data-seu-nome]", C.seuNome);
      set("[data-nomes]", `De ${C.seuNome}, para`);
      set("[data-intro-eyebrow]", C.intro.sobrescrito);
      set("[data-intro-btn]", C.intro.botao);
      set("[data-hero-frase]", C.hero.frase);
      set("[data-hero-rotulo]", C.hero.rotuloContador);
      set("[data-carta-saudacao]", C.carta.saudacao);
      set("[data-carta-assinatura]", C.carta.assinatura);
      set("[data-final-chamada]", C.final.chamada);
      set("[data-final-botao]", C.final.botao);
      set("[data-final-titulo]", C.final.titulo);
      set("[data-final-mensagem]", C.final.mensagem);
      document.title = `Para você, ${C.nomeDela} 💜`;

      const start = Util.parseDate(C.dataInicio, C.horaInicio);
      set("[data-desde]", `desde ${start.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" })}`);

      const hero = $("#heroImg");
      hero.onerror = () => hero.parentElement.classList.add("img-fallback");
      hero.src = C.hero.foto;

      this.timeline(C.linhaDoTempo || []);
      this.gallery(C.galeria);
      this.letter(C.carta.paragrafos);
      this.reasons(C.motivos);
    },

    timeline(items) {
      const wrap = $("#timeline");
      if (!wrap) return; // seção removida
      items.forEach((it) => {
        const el = document.createElement("article");
        el.className = "tl-item";
        el.innerHTML = `
          <span class="tl-item__dot" aria-hidden="true"></span>
          <div class="tl-card glass">
            <div class="tl-card__img"></div>
            <div class="tl-card__body">
              <p class="tl-card__date"></p>
              <h3 class="tl-card__title"></h3>
              <p class="tl-card__text"></p>
            </div>
          </div>`;
        $(".tl-card__img", el).append(Util.img(it.foto, it.titulo));
        $(".tl-card__date", el).textContent = it.data;
        $(".tl-card__title", el).textContent = it.titulo;
        $(".tl-card__text", el).textContent = it.texto;
        wrap.append(el);
      });
    },

    gallery(items) {
      const wrap = $("#gallery");
      const rots = [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2];
      items.forEach((it, i) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "polaroid";
        el.style.setProperty("--rot", `${rots[i % rots.length]}deg`);
        el.setAttribute("aria-label", it.legenda);
        el.innerHTML = `
          <div class="polaroid__img">
            <div class="polaroid__caption"><strong></strong></div>
          </div>
          <p class="polaroid__date"></p>`;
        $(".polaroid__img", el).prepend(Util.img(it.foto, it.legenda));
        $(".polaroid__caption strong", el).textContent = it.legenda;
        $(".polaroid__date", el).textContent = it.data;
        wrap.append(el);
      });
    },

    letter(paragraphs) {
      const body = $("#letterBody");
      paragraphs.forEach((p) => {
        const el = document.createElement("p");
        el.textContent = p;
        body.append(el);
      });
    },

    reasons(items) {
      const wrap = $("#reasons");
      items.forEach((it) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "flip";
        el.setAttribute("aria-pressed", "false");
        el.innerHTML = `
          <span class="flip__inner">
            <span class="flip__face flip__front">${HEART_SVG}<span></span><small>toque</small></span>
            <span class="flip__face flip__back"></span>
          </span>`;
        $(".flip__front > span", el).textContent = it.frente;
        $(".flip__back", el).textContent = it.verso;
        wrap.append(el);
      });
    },
  };

  /* -------------------------------------------------------------- Sky
     Estrelas cintilantes + poucos brilhos/corações flutuando.
     Um único canvas, DPR limitado e pausa quando a aba não está visível. */
  const Sky = {
    init() {
      this.c = $("#sky");
      this.ctx = this.c.getContext("2d");
      this.resize();
      addEventListener("resize", () => {
        clearTimeout(this._r);
        this._r = setTimeout(() => this.resize(), 150);
      });
      document.addEventListener("visibilitychange", () => (document.hidden ? this.stop() : this.start()));
      this.start();
    },
    resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      this.w = innerWidth;
      this.h = innerHeight;
      this.c.width = this.w * dpr;
      this.c.height = this.h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const area = this.w * this.h;
      const nStars = Math.min(160, Math.round(area / 6000));
      const nFloat = reduceMotion ? 0 : Math.min(16, Math.round(area / 50000) + 5);
      this.stars = Array.from({ length: nStars }, () => ({
        x: Math.random() * this.w,
        y: Math.random() * this.h,
        r: Math.random() * 1.2 + 0.25,
        p: Math.random() * Math.PI * 2,
        s: 0.6 + Math.random() * 1.6,
      }));
      this.floaters = Array.from({ length: nFloat }, () => this.newFloater(true));
    },
    newFloater(anyY) {
      return {
        x: Math.random() * this.w,
        y: anyY ? Math.random() * this.h : this.h + 20,
        size: 4 + Math.random() * 7,
        vy: 0.15 + Math.random() * 0.35,
        sway: Math.random() * Math.PI * 2,
        heart: Math.random() < 0.45,
        hue: Math.random() < 0.5 ? "233,196,124" : "241,182,200",
        a: 0.25 + Math.random() * 0.4,
      };
    },
    start() {
      if (this.raf) return;
      const loop = (t) => {
        this.draw(t / 1000);
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    },
    stop() {
      cancelAnimationFrame(this.raf);
      this.raf = null;
    },
    heartPath(ctx, x, y, s) {
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.3);
      ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
      ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s);
      ctx.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
      ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
      ctx.fill();
    },
    draw(t) {
      const { ctx, w, h } = this;
      ctx.clearRect(0, 0, w, h);
      // Estrelas
      for (const s of this.stars) {
        const a = reduceMotion ? 0.6 : 0.35 + 0.65 * Math.abs(Math.sin(t * s.s + s.p));
        ctx.fillStyle = `rgba(255,248,235,${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Brilhos e corações subindo devagar
      for (let i = 0; i < this.floaters.length; i++) {
        const f = this.floaters[i];
        f.y -= f.vy;
        f.sway += 0.01;
        const x = f.x + Math.sin(f.sway) * 18;
        if (f.y < -20) this.floaters[i] = this.newFloater(false);
        ctx.fillStyle = `rgba(${f.hue},${f.a})`;
        if (f.heart) {
          this.heartPath(ctx, x, f.y, f.size * 1.4);
        } else {
          ctx.beginPath();
          ctx.arc(x, f.y, f.size * 0.28, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(${f.hue},${f.a * 0.25})`;
          ctx.beginPath();
          ctx.arc(x, f.y, f.size * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
  };

  /* ---------------------------------------------------------- Counter
     Diferença real de calendário (anos/meses/dias) + h/m/s.               */
  const Counter = {
    init() {
      this.start = Util.parseDate(CONFIG.dataInicio, CONFIG.horaInicio);
      this.els = {};
      $$("[data-unit]").forEach((el) => (this.els[el.dataset.unit] = el));
      this.last = {};
      // Antes de completar 1 ano, esconde o "0 anos" (volta sozinho no aniversário)
      this.counter = $("#counter");
      this.tick();
      setInterval(() => this.tick(), 1000);
    },
    diff(a, b) {
      if (b < a) return { anos: 0, meses: 0, dias: 0, horas: 0, minutos: 0, segundos: 0 };
      let y = b.getFullYear() - a.getFullYear();
      let mo = b.getMonth() - a.getMonth();
      let d = b.getDate() - a.getDate();
      let h = b.getHours() - a.getHours();
      let mi = b.getMinutes() - a.getMinutes();
      let s = b.getSeconds() - a.getSeconds();
      if (s < 0) { s += 60; mi--; }
      if (mi < 0) { mi += 60; h--; }
      if (h < 0) { h += 24; d--; }
      if (d < 0) { d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); mo--; }
      if (mo < 0) { mo += 12; y--; }
      return { anos: y, meses: mo, dias: d, horas: h, minutos: mi, segundos: s };
    },
    tick() {
      const v = this.diff(this.start, new Date());
      const noYears = v.anos === 0;
      if (this.noYears !== noYears) {
        this.noYears = noYears;
        this.counter.classList.toggle("counter--no-years", noYears);
        this.els.anos.parentElement.hidden = noYears;
      }
      for (const k in v) {
        if (this.last[k] === v[k]) continue; // só atualiza o que mudou
        const el = this.els[k];
        el.textContent = String(v[k]).padStart(k === "anos" ? 1 : 2, "0");
        if (hasGSAP && !reduceMotion && this.last[k] !== undefined) {
          gsap.fromTo(el, { yPercent: -30, opacity: 0.2 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
        }
        this.last[k] = v[k];
      }
    },
  };

  /* ----------------------------------------------------------- Player */
  const Player = {
    init() {
      this.tracks = CONFIG.musicas;
      this.i = 0;
      this.a = $("#audio");
      this.root = $("#player");
      this.a.volume = 0.8;

      // Lista de faixas
      const list = $("#trackList");
      this.tracks.forEach((t, i) => {
        const li = document.createElement("li");
        li.innerHTML = `<button type="button"><span class="num">${i + 1}</span><span><span class="t"></span><small></small></span></button>`;
        $(".t", li).textContent = t.titulo;
        $("small", li).textContent = t.artista;
        $("button", li).addEventListener("click", () => { this.load(i); this.play(); });
        list.append(li);
      });

      $("#playBtn").addEventListener("click", () => (this.a.paused ? this.play() : this.pause()));
      $("#nextBtn").addEventListener("click", () => this.step(1));
      $("#prevBtn").addEventListener("click", () => (this.a.currentTime > 3 ? (this.a.currentTime = 0) : this.step(-1)));
      $("#expandBtn").addEventListener("click", (e) => {
        const on = this.root.classList.toggle("is-expanded");
        e.currentTarget.setAttribute("aria-expanded", on);
      });

      this.a.addEventListener("timeupdate", () => this.progress());
      this.a.addEventListener("loadedmetadata", () => this.progress());
      this.a.addEventListener("ended", () => this.step(1));
      this.a.addEventListener("play", () => this.state(true));
      this.a.addEventListener("pause", () => this.state(false));
      this.a.addEventListener("error", () => {
        this.state(false);
        Util.toast(`🎵 Coloque o arquivo "${this.tracks[this.i].arquivo}" na pasta do site.`, 4500);
      });

      // Barra de progresso clicável/arrastável
      const bar = $("#progress");
      const seek = (e) => {
        const r = bar.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        if (isFinite(this.a.duration)) this.a.currentTime = p * this.a.duration;
      };
      bar.addEventListener("pointerdown", (e) => {
        bar.setPointerCapture(e.pointerId);
        seek(e);
        bar.onpointermove = seek;
      });
      bar.addEventListener("pointerup", () => (bar.onpointermove = null));
      bar.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") this.a.currentTime += 5;
        if (e.key === "ArrowLeft") this.a.currentTime -= 5;
      });

      this.load(0);
    },
    load(i) {
      this.i = (i + this.tracks.length) % this.tracks.length;
      const t = this.tracks[this.i];
      this.a.src = t.arquivo;
      $("#playerTitle").textContent = t.titulo;
      $("#playerArtist").textContent = t.artista;
      const cover = $("#playerCover");
      cover.style.backgroundImage = t.capa ? `url("${t.capa}")` : "";
      $$("#trackList li").forEach((li, k) => li.classList.toggle("is-active", k === this.i));
    },
    play() {
      const p = this.a.play();
      if (p && p.catch) p.catch(() => {}); // erros tratados no evento "error"
    },
    pause() { this.a.pause(); },
    step(d) {
      const wasPlaying = !this.a.paused;
      this.load(this.i + d);
      if (wasPlaying || d) this.play(); // trocar de faixa já toca a próxima
    },
    state(on) {
      this.root.classList.toggle("is-playing", on);
      $("#playBtn").setAttribute("aria-label", on ? "Pausar" : "Tocar");
    },
    progress() {
      const { currentTime: c, duration: d } = this.a;
      const p = isFinite(d) && d ? c / d : 0;
      $("#progressFill").style.transform = `scaleX(${p})`;
      $("#progress").setAttribute("aria-valuenow", Math.round(p * 100));
      $("#timeCur").textContent = Util.fmtTime(c);
      $("#timeDur").textContent = Util.fmtTime(d);
    },
    show() { this.root.classList.add("is-visible"); },
  };

  /* ------------------------------------------------------------ Intro
     O clique é um "gesto do usuário" → o navegador libera o áudio.        */
  const Intro = {
    init() {
      if (hasGSAP && !reduceMotion) {
        gsap.from(".intro__content > *", { y: 24, opacity: 0, duration: 1.2, stagger: 0.15, ease: "power3.out", delay: 0.2 });
      }
      $("#introBtn").addEventListener("click", () => this.open(), { once: true });
    },
    open() {
      Player.play(); // ← inicia a música dentro do clique (contorna o bloqueio de autoplay)

      const intro = $("#intro");
      const site = $("#site");
      const finish = () => {
        intro.remove();
        document.body.classList.remove("is-locked");
        site.removeAttribute("aria-hidden");
        Player.show();
        Reveal.init();
        Nos.arm();
      };

      if (!hasGSAP || reduceMotion) {
        intro.style.transition = "opacity .6s";
        intro.style.opacity = 0;
        setTimeout(finish, 600);
        return;
      }

      gsap.set(".hero__anim", { opacity: 0, y: 30 });
      gsap.timeline()
        .to(".intro__content", { scale: 0.92, opacity: 0, filter: "blur(8px)", duration: 0.9, ease: "power2.in" })
        .to(intro, { opacity: 0, duration: 1.1, ease: "power2.inOut" }, "-=0.3")
        .add(finish, "-=0.6")
        .fromTo(".hero__photo img", { scale: 1.25, filter: "brightness(0.3)" }, { scale: 1.08, filter: "brightness(1)", duration: 2.6, ease: "power2.out" }, "-=0.9")
        .to(".hero__anim", { opacity: 1, y: 0, duration: 1.1, stagger: 0.12, ease: "power3.out", clearProps: "transform" }, "-=2.1")
        .from(".counter__item", { y: 20, opacity: 0, scale: 0.9, duration: 0.7, stagger: 0.07, ease: "back.out(1.6)" }, "-=1.4");
    },
  };

  /* ----------------------------------------------------------- Reveal
     Animações ligadas ao scroll (GSAP ScrollTrigger).                     */
  const Reveal = {
    init() {
      if (!hasGSAP || !window.ScrollTrigger || reduceMotion) return;

      // Parallax suave na foto do hero
      gsap.to(".hero__photo img", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

      // Títulos e blocos genéricos
      $$("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });

      // Linha do tempo: linha dourada "desenha" conforme o scroll
      if ($("#timeline")) gsap.to("#timelineFill", { scaleY: 1, ease: "none", scrollTrigger: { trigger: "#timeline", start: "top 70%", end: "bottom 60%", scrub: 0.6 } });
      const wide = matchMedia("(min-width: 900px)").matches;
      $$(".tl-item").forEach((el, i) => {
        const fromX = wide ? (i % 2 ? 60 : -60) : 30;
        gsap.from($(".tl-card", el), { x: fromX, y: 20, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 82%" } });
        gsap.from($(".tl-item__dot", el), { scale: 0, duration: 0.6, ease: "back.out(3)", scrollTrigger: { trigger: el, start: "top 80%" } });
      });

      // Polaroids caem na mesa
      ScrollTrigger.batch(".polaroid", {
        start: "top 90%",
        onEnter: (els) => gsap.from(els, { y: 60, opacity: 0, rotate: () => gsap.utils.random(-12, 12), duration: 1, stagger: 0.12, ease: "power3.out", clearProps: "transform,opacity" }),
        once: true,
      });

      // Cards de motivos
      ScrollTrigger.batch(".flip", {
        start: "top 90%",
        onEnter: (els) => gsap.from(els, { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", clearProps: "transform,opacity" }),
        once: true,
      });

      // Recalcula posições quando as imagens terminam de carregar
      addEventListener("load", () => ScrollTrigger.refresh());
      $$("img").forEach((img) => img.complete || img.addEventListener("load", () => ScrollTrigger.refresh(), { once: true }));
    },
  };

  /* ---------------------------------------------- Gallery (toque = legenda) */
  const Gallery = {
    init() {
      $("#gallery").addEventListener("click", (e) => {
        const p = e.target.closest(".polaroid");
        if (!p) return;
        const open = !p.classList.contains("is-open");
        $$(".polaroid.is-open").forEach((x) => x.classList.remove("is-open"));
        p.classList.toggle("is-open", open);
      });
    },
  };

  /* ----------------------------------------------------- Letter (envelope) */
  const Letter = {
    init() {
      const env = $("#envelope");
      const card = $("#letterCard");
      env.addEventListener("click", () => {
        const open = !env.classList.contains("is-open");
        env.classList.toggle("is-open", open);
        env.setAttribute("aria-expanded", open);
        card.setAttribute("aria-hidden", !open);
        if (hasGSAP) {
          if (open) {
            gsap.to(card, { height: "auto", opacity: 1, duration: 1, delay: 0.7, ease: "power3.inOut",
              onComplete: () => window.ScrollTrigger && ScrollTrigger.refresh() });
            gsap.from("#letterCard p", { y: 16, opacity: 0, duration: 0.8, stagger: 0.18, delay: 1.1, ease: "power2.out" });
          } else {
            gsap.to(card, { height: 0, opacity: 0, duration: 0.7, ease: "power3.inOut",
              onComplete: () => window.ScrollTrigger && ScrollTrigger.refresh() });
          }
        } else {
          card.style.height = open ? "auto" : "0";
          card.style.opacity = open ? 1 : 0;
        }
      });
    },
  };

  /* ------------------------------------------------ Nos (bonequinhos)
     Animação em SVG + GSAP: os dois se encontram, dão as mãos, buquê, abraço. */
  const Nos = {
    init() {
      this.svg = $("#nosSvg");
      if (!this.svg) return;
      // estrelinhas
      const stars = $("#nStars");
      const NS = "http://www.w3.org/2000/svg";
      for (let i = 0; i < 46; i++) {
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", (Math.random() * 400).toFixed(1));
        c.setAttribute("cy", (Math.random() * 290).toFixed(1));
        c.setAttribute("r", (Math.random() * 1.3 + 0.4).toFixed(2));
        c.setAttribute("fill", "#fff8eb");
        c.setAttribute("class", "n-star");
        c.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
        stars.append(c);
      }
      this.NS = NS;
      if (!hasGSAP || reduceMotion) return; // fica na pose final (abraço) do HTML
      this.build();
      $("#nosReplay").addEventListener("click", () => this.build(true));
    },
    // chamado depois que o site abre: começa quando a cena aparece na tela
    arm() {
      if (!this.tl) return;
      if (window.ScrollTrigger) {
        ScrollTrigger.create({ trigger: ".scene", start: "top 75%", once: true, onEnter: () => this.tl.play() });
      } else {
        this.tl.play();
      }
    },
    heart(x, y, opts = {}) {
      const u = document.createElementNS(this.NS, "use");
      u.setAttribute("href", "#nHeart");
      const colors = ["#f1b6c8", "#e9c47c", "#f08aa0", "#b59cf2"];
      u.setAttribute("fill", opts.color || colors[Math.floor(Math.random() * colors.length)]);
      $("#nFx").append(u);
      const s = opts.scale || gsap.utils.random(0.6, 1.2);
      gsap.fromTo(u, { x, y, scale: 0, opacity: 1, transformOrigin: "50% 50%" }, {
        x: x + gsap.utils.random(-30, 30), y: y - gsap.utils.random(60, 120), scale: s,
        opacity: 0, rotation: gsap.utils.random(-25, 25),
        duration: opts.dur || gsap.utils.random(1.6, 2.4), ease: "power1.out",
        onComplete: () => u.remove(),
      });
    },
    burst(x, y, n = 8) { for (let i = 0; i < n; i++) gsap.delayedCall(i * 0.06, () => this.heart(x + gsap.utils.random(-25, 25), y)); },
    blink() {
      const eyes = $$("#nosSvg .n-eyes");
      gsap.to(eyes, { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.08, yoyo: true, repeat: 1 });
      this.blinkCall = gsap.delayedCall(gsap.utils.random(2.5, 4.5), () => this.blink());
    },
    build(play = false) {
      if (this.tl) this.tl.kill();
      if (this.idle) this.idle.kill();
      if (this.blinkCall) this.blinkCall.kill();
      gsap.killTweensOf("#nosSvg *");
      $("#nFx").innerHTML = "";

      const E = "#nEle", A = "#nEla";
      const q = (c, sel) => $(`${c} ${sel}`);
      const GROUND = 330;
      const T = (el) => ({ transformOrigin: "50% 0%" });

      // estado inicial
      gsap.set(E, { x: -60, y: GROUND });
      gsap.set(A, { x: 460, y: GROUND });
      gsap.set("#nosSvg .n-legL, #nosSvg .n-legR, #nosSvg .n-armFront, #nosSvg .n-armBack", { rotation: 0, transformOrigin: "50% 0%" });
      gsap.set("#nosSvg .n-bob, #nosSvg .n-head", { y: 0, rotation: 0, transformOrigin: "50% 100%" });
      gsap.set("#nosSvg .n-happy", { opacity: 0 });
      gsap.set("#nosSvg .n-eyes", { opacity: 1, x: 0 });
      gsap.set("#nosSvg .n-blush", { opacity: 0.3 });
      gsap.set("#nBouquet", { opacity: 0, scale: 0, x: 200, y: 272, transformOrigin: "50% 50%" });
      gsap.set("#nBigHeart", { opacity: 0, scale: 0, transformOrigin: "50% 50%" });
      gsap.set("#nText", { opacity: 0, y: 8 });

      const tl = gsap.timeline({ paused: !play, onComplete: () => this.startIdle() });
      this.tl = tl;
      this.blink();

      // 1) chegam andando
      const walk = (who, dir) => {
        tl.fromTo(q(who, ".n-legL"), { rotation: -22 }, { rotation: 22, duration: 0.25, repeat: 11, yoyo: true, ease: "sine.inOut" }, 0);
        tl.fromTo(q(who, ".n-legR"), { rotation: 22 }, { rotation: -22, duration: 0.25, repeat: 11, yoyo: true, ease: "sine.inOut" }, 0);
        tl.fromTo(q(who, ".n-armBack"), { rotation: 16 * dir }, { rotation: -16 * dir, duration: 0.25, repeat: 11, yoyo: true, ease: "sine.inOut" }, 0);
        tl.fromTo(q(who, ".n-armFront"), { rotation: -16 * dir }, { rotation: 16 * dir, duration: 0.25, repeat: 11, yoyo: true, ease: "sine.inOut" }, 0);
        tl.fromTo(q(who, ".n-bob"), { y: 0 }, { y: -4, duration: 0.125, repeat: 23, yoyo: true, ease: "sine.inOut" }, 0);
      };
      walk(E, 1); walk(A, -1);
      tl.to(E, { x: 160, duration: 3, ease: "power1.out" }, 0);
      tl.to(A, { x: 240, duration: 3, ease: "power1.out" }, 0);
      tl.to("#nosSvg .n-legL, #nosSvg .n-legR, #nosSvg .n-armFront, #nosSvg .n-armBack", { rotation: 0, duration: 0.25 }, 3);

      // 2) se olham e ficam coradinhos
      tl.to(q(E, ".n-eyes"), { x: 2.5, duration: 0.3 }, 3.2);
      tl.to(q(A, ".n-eyes"), { x: -2.5, duration: 0.3 }, 3.2);
      tl.to("#nosSvg .n-blush", { opacity: 0.85, duration: 0.6 }, 3.4);
      tl.to(q(E, ".n-head"), { rotation: 6, duration: 0.4, ease: "sine.inOut" }, 3.4);
      tl.to(q(A, ".n-head"), { rotation: -6, duration: 0.4, ease: "sine.inOut" }, 3.4);
      tl.call(() => this.heart(200, 205, { color: "#f08aa0", scale: 1.6, dur: 2 }), null, 3.7);

      // 3) dão as mãos
      tl.to(q(E, ".n-armFront"), { rotation: -55, duration: 0.5, ease: "back.out(2)" }, 4.4);
      tl.to(q(A, ".n-armFront"), { rotation: 55, duration: 0.5, ease: "back.out(2)" }, 4.4);
      tl.to("#nosSvg .n-head", { rotation: 0, duration: 0.4 }, 4.6);

      // 4) pulam juntos soltando corações
      [5.2, 5.85].forEach((t, i) => {
        tl.to([E, A], { y: GROUND - 20, duration: 0.25, ease: "power2.out" }, t);
        tl.to([E, A], { y: GROUND, duration: 0.3, ease: "bounce.out" }, t + 0.25);
        tl.call(() => this.burst(200, 250, 6), null, t + 0.1);
      });
      tl.to("#nosSvg .n-happy", { opacity: 1, duration: 0.2 }, 5.2);
      tl.to("#nosSvg .n-eyes", { opacity: 0, duration: 0.2 }, 5.2);
      tl.to("#nosSvg .n-happy", { opacity: 0, duration: 0.2 }, 6.7);
      tl.to("#nosSvg .n-eyes", { opacity: 1, duration: 0.2 }, 6.7);

      // 5) ele entrega o buquê
      tl.to("#nosSvg .n-armFront", { rotation: 0, duration: 0.4 }, 7);
      tl.to(q(E, ".n-armFront"), { rotation: -80, duration: 0.45, ease: "back.out(2)" }, 7.4);
      tl.to("#nBouquet", { opacity: 1, scale: 1, x: 196, y: 262, duration: 0.6, ease: "back.out(2.2)" }, 7.5);
      tl.to("#nBouquet", { x: 210, rotation: -8, duration: 0.6, ease: "sine.inOut" }, 8.2);
      tl.to(q(A, ".n-armFront"), { rotation: 70, duration: 0.45, ease: "back.out(2)" }, 8.3);
      tl.to(q(A, ".n-happy"), { opacity: 1, duration: 0.2 }, 8.5);
      tl.to(q(A, ".n-eyes"), { opacity: 0, duration: 0.2 }, 8.5);
      tl.to(A, { y: GROUND - 22, duration: 0.22, yoyo: true, repeat: 3, ease: "power2.out" }, 8.6);
      tl.call(() => this.burst(225, 230, 7), null, 8.7);
      tl.to("#nBouquet", { y: 244, duration: 0.22, yoyo: true, repeat: 3, ease: "power2.out" }, 8.6);

      // 6) abraço + coração grande + nomes
      tl.to("#nBouquet", { opacity: 0, scale: 0.6, duration: 0.4 }, 9.7);
      tl.to(E, { x: 178, duration: 0.6, ease: "power2.inOut" }, 9.8);
      tl.to(A, { x: 222, duration: 0.6, ease: "power2.inOut" }, 9.8);
      tl.to(q(E, ".n-armFront"), { rotation: -120, duration: 0.5, ease: "back.out(1.6)" }, 10.1);
      tl.to(q(A, ".n-armFront"), { rotation: 120, duration: 0.5, ease: "back.out(1.6)" }, 10.1);
      tl.to("#nosSvg .n-happy", { opacity: 1, duration: 0.25 }, 10.2);
      tl.to("#nosSvg .n-eyes", { opacity: 0, duration: 0.25 }, 10.2);
      tl.to(q(E, ".n-head"), { rotation: 8, duration: 0.5 }, 10.2);
      tl.to(q(A, ".n-head"), { rotation: -8, duration: 0.5 }, 10.2);
      tl.to("#nBigHeart", { opacity: 0.42, scale: 1, duration: 1, ease: "back.out(1.8)" }, 10.4);
      tl.call(() => this.burst(200, 230, 10), null, 10.5);
      tl.to("#nText", { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, 10.9);
    },
    startIdle() {
      const idle = gsap.timeline({ repeat: -1 });
      idle.to("#nosSvg .n-bob", { rotation: 2, duration: 1.4, ease: "sine.inOut", transformOrigin: "50% 100%" })
          .to("#nosSvg .n-bob", { rotation: -2, duration: 1.4, ease: "sine.inOut" })
          .call(() => this.heart(200 + gsap.utils.random(-40, 40), 230), null, 0.5)
          .call(() => this.heart(200 + gsap.utils.random(-40, 40), 230), null, 1.9);
      gsap.to("#nBigHeart", { scale: 1.06, duration: 0.9, yoyo: true, repeat: -1, ease: "sine.inOut" });
      this.idle = idle;
    },
  };

  /* ------------------------------------------------- Reasons (flip cards) */
  const Reasons = {
    init() {
      $("#reasons").addEventListener("click", (e) => {
        const f = e.target.closest(".flip");
        if (!f) return;
        const on = f.classList.toggle("is-flipped");
        f.setAttribute("aria-pressed", on);
      });
    },
  };

  /* ----------------------------------------- Finale (chuva de corações) */
  const Finale = {
    colors: ["#e9c47c", "#f6dfae", "#f1b6c8", "#b59cf2", "#ffffff", "#e88aa6"],
    init() {
      this.c = $("#hearts");
      this.ctx = this.c.getContext("2d");
      this.parts = [];
      $("#finalBtn").addEventListener("click", (e) => this.fire(e.currentTarget));
      $("#finalClose").addEventListener("click", () => this.closeModal());
      $("#finalModal").addEventListener("click", (e) => e.target.id === "finalModal" && this.closeModal());
    },
    size() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      this.w = innerWidth; this.h = innerHeight;
      this.c.width = this.w * dpr; this.c.height = this.h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    fire(btn) {
      this.size();
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const mobile = this.w < 640;
      const burst = reduceMotion ? 0 : mobile ? 60 : 90;
      const rain = reduceMotion ? 30 : mobile ? 90 : 150;
      const rnd = (a, b) => a + Math.random() * (b - a);

      // Explosão a partir do botão
      for (let i = 0; i < burst; i++) {
        const ang = rnd(0, Math.PI * 2), sp = rnd(4, 12);
        this.parts.push({ x: cx, y: cy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 4, s: rnd(8, 18), rot: rnd(-0.6, 0.6), vr: rnd(-0.06, 0.06), c: this.colors[i % 6], heart: Math.random() < 0.7, drag: 0.96 });
      }
      // Chuva caindo do topo
      for (let i = 0; i < rain; i++) {
        this.parts.push({ x: rnd(0, this.w), y: rnd(-this.h * 1.2, -20), vx: rnd(-0.6, 0.6), vy: rnd(1.6, 3.6), s: rnd(10, 22), rot: rnd(-0.4, 0.4), vr: 0, c: this.colors[i % 6], heart: true, drag: 1, sway: rnd(0, 6.3) });
      }
      if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
      if (!this.raf) this.loop();
      setTimeout(() => this.openModal(), reduceMotion ? 100 : 900);
    },
    drawHeart(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(0, 0, -s * 0.5, 0, -s * 0.5, s * 0.3);
      ctx.bezierCurveTo(-s * 0.5, s * 0.6, 0, s * 0.8, 0, s);
      ctx.bezierCurveTo(0, s * 0.8, s * 0.5, s * 0.6, s * 0.5, s * 0.3);
      ctx.bezierCurveTo(s * 0.5, 0, 0, 0, 0, s * 0.3);
      ctx.fill();
    },
    loop() {
      const { ctx } = this;
      ctx.clearRect(0, 0, this.w, this.h);
      this.parts = this.parts.filter((p) => p.y < this.h + 40);
      for (const p of this.parts) {
        p.vx *= p.drag;
        p.vy = p.drag < 1 ? p.vy * p.drag + 0.25 : p.vy;
        if (p.sway !== undefined) { p.sway += 0.03; p.x += Math.sin(p.sway) * 0.8; }
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        if (p.heart) this.drawHeart(ctx, p.s);
        else ctx.fillRect(-p.s / 4, -p.s / 2, p.s / 2, p.s);
        ctx.restore();
      }
      if (this.parts.length) {
        this.raf = requestAnimationFrame(() => this.loop());
      } else {
        ctx.clearRect(0, 0, this.w, this.h);
        this.raf = null;
      }
    },
    openModal() {
      const m = $("#finalModal");
      m.hidden = false;
      if (hasGSAP && !reduceMotion) {
        gsap.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.6 });
        gsap.fromTo(".final-modal__card", { y: 40, scale: 0.9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 1, ease: "back.out(1.4)" });
        gsap.from(".final-modal__card > *", { y: 14, opacity: 0, duration: 0.7, stagger: 0.12, delay: 0.3, ease: "power2.out" });
      }
      $("#finalClose").focus({ preventScroll: true });
    },
    closeModal() {
      const m = $("#finalModal");
      if (hasGSAP) gsap.to(m, { opacity: 0, duration: 0.4, onComplete: () => (m.hidden = true) });
      else m.hidden = true;
    },
  };

  /* ------------------------------------------------------------- Boot */
  document.addEventListener("DOMContentLoaded", () => {
    Render.init();
    Sky.init();
    Counter.init();
    Player.init();
    Gallery.init();
    Letter.init();
    Nos.init();
    Reasons.init();
    Finale.init();
    Intro.init();
  });
})();
