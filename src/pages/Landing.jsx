import { useEffect, useRef, useState } from "react";

/* ── Google Fonts injected once ── */
const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);
  return null;
};

/* ── Design tokens ── */
const T = {
  bg: "#050507",
  surface: "#0d0d12",
  card: "#111118",
  border: "rgba(255,255,255,0.06)",
  borderHover: "rgba(255,255,255,0.14)",
  accent: "#00e5a0",
  accentDim: "rgba(0,229,160,0.12)",
  accentGlow: "rgba(0,229,160,0.35)",
  blue: "#4f8ef7",
  amber: "#f59e0b",
  text: "#f0f0f5",
  muted: "#5a5a72",
  mutedLight: "#8888a8",
  fontDisplay: "'Syne', sans-serif",
  fontBody: "'DM Sans', sans-serif",
};

/* ── Keyframe styles injected once ── */
const GlobalStyles = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { background: ${T.bg}; color: ${T.text}; font-family: ${T.fontBody}; overflow-x: hidden; cursor: none; }
      #vs-cursor { position:fixed;top:0;left:0;z-index:9999;width:12px;height:12px;background:${T.accent};border-radius:50%;pointer-events:none;transform:translate(-50%,-50%);transition:width .25s,height .25s,opacity .25s,transform .15s; }
      #vs-ring { position:fixed;top:0;left:0;z-index:9998;width:36px;height:36px;border:1.5px solid rgba(0,229,160,0.5);border-radius:50%;pointer-events:none;transform:translate(-50%,-50%);transition:width .25s,height .25s; }
      @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
      @keyframes pulseGlow { 0%,100%{opacity:.7;transform:translate(-50%,-50%) scale(1)} 50%{opacity:1;transform:translate(-50%,-50%) scale(1.08)} }
      @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }
      @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      @keyframes progFill { from{width:0%} to{width:var(--pw)} }
      .vs-fadeup-1 { animation: fadeUp .7s .1s both; }
      .vs-fadeup-2 { animation: fadeUp .7s .25s both; }
      .vs-fadeup-3 { animation: fadeUp .7s .4s both; }
      .vs-fadeup-4 { animation: fadeUp .7s .55s both; }
      .vs-fadeup-5 { animation: fadeUp .9s .7s both; }
      .vs-reveal { opacity:0;transform:translateY(32px);transition:opacity .7s ease,transform .7s ease; }
      .vs-reveal.visible { opacity:1;transform:translateY(0); }
      .vs-delay-1.vs-reveal.visible { transition-delay:.1s; }
      .vs-delay-2.vs-reveal.visible { transition-delay:.2s; }
      .vs-delay-3.vs-reveal.visible { transition-delay:.3s; }
      .vs-delay-4.vs-reveal.visible { transition-delay:.4s; }
      .blink-dot { animation: blink 2s infinite; }
      .pulse-glow { animation: pulseGlow 5s ease-in-out infinite; }
      .marquee-track { animation: marquee 18s linear infinite; }
      .prog-animated { animation: progFill 1.5s ease forwards; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);
  return null;
};

/* ── Custom Cursor ── */
const Cursor = () => {
  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    const cursor = document.getElementById("vs-cursor");
    const ring = document.getElementById("vs-ring");
    if (!cursor || !ring) return;
    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + "px";
      cursor.style.top = my + "px";
    };
    let raf;
    const animate = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      raf = requestAnimationFrame(animate);
    };
    animate();
    document.addEventListener("mousemove", onMove);
    const onEnter = () => { cursor.style.transform = "translate(-50%,-50%) scale(2.5)"; cursor.style.opacity = "0.5"; ring.style.width = "56px"; ring.style.height = "56px"; };
    const onLeave = () => { cursor.style.transform = "translate(-50%,-50%) scale(1)"; cursor.style.opacity = "1"; ring.style.width = "36px"; ring.style.height = "36px"; };
    document.querySelectorAll("a,button,.vs-interactive").forEach(el => { el.addEventListener("mouseenter", onEnter); el.addEventListener("mouseleave", onLeave); });
    return () => { document.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div id="vs-cursor" />
      <div id="vs-ring" />
    </>
  );
};

/* ── Scroll-reveal hook ── */
const useReveal = () => {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".vs-reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};

/* ── Counter animation hook ── */
const useCounters = () => {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = +el.dataset.target;
        const suffix = el.dataset.suffix;
        let cur = 0, step = target / 60;
        const iv = setInterval(() => {
          cur = Math.min(cur + step, target);
          el.textContent = Math.floor(cur) + suffix;
          if (cur >= target) clearInterval(iv);
        }, 16);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll(".vs-counter").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};

/* ── Progress bar animation ── */
const useProgressBars = () => {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll(".vs-prog").forEach(bar => {
          bar.style.setProperty("--pw", bar.dataset.width);
          bar.classList.add("prog-animated");
        });
      });
    }, { threshold: 0.3 });
    document.querySelectorAll(".vs-prog-host").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};

/* ════════════════════════════════════════
   SUB-COMPONENTS
═══════════════════════════════════════ */

const Nav = ({ scrolled }) => (
  <nav style={{
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "22px 48px",
    borderBottom: scrolled ? `1px solid ${T.border}` : "1px solid transparent",
    background: scrolled ? "rgba(5,5,7,0.88)" : "transparent",
    backdropFilter: scrolled ? "blur(20px)" : "none",
    transition: "all .4s ease",
  }}>
    <a href="#" style={{ fontFamily: T.fontDisplay, fontSize: "1.2rem", fontWeight: 700, letterSpacing: "-0.02em", display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: T.text }}>
      <span style={{ width: 30, height: 30, borderRadius: "50%", background: T.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#000", boxShadow: `0 0 16px ${T.accentGlow}` }}>V</span>
      VidyaSetu
    </a>
    <ul style={{ display: "flex", gap: 36, listStyle: "none" }}>
      {["features", "platform", "social-proof", "faq"].map((id, i) => (
        <li key={id}>
          <a href={`#${id}`} style={{ fontSize: "0.82rem", fontWeight: 500, color: T.mutedLight, textDecoration: "none", letterSpacing: "0.02em" }}
            onMouseEnter={e => e.target.style.color = T.text}
            onMouseLeave={e => e.target.style.color = T.mutedLight}>
            {["Features", "Platform", "Stories", "FAQ"][i]}
          </a>
        </li>
      ))}
    </ul>
    <a href="/login" style={{ fontSize: "0.82rem", fontWeight: 600, padding: "9px 22px", borderRadius: 100, background: T.accent, color: "#000", textDecoration: "none", transition: "box-shadow .3s, transform .2s" }}
      onMouseEnter={e => { e.target.style.boxShadow = `0 0 24px ${T.accentGlow}`; e.target.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.target.style.boxShadow = "none"; e.target.style.transform = "none"; }}>
      Get started free
    </a>
  </nav>
);

const BtnPrimary = ({ href = "#", children, style = {} }) => (
  <a href={href} className="vs-interactive" style={{
    display: "inline-flex", alignItems: "center", gap: 10,
    padding: "14px 30px", borderRadius: 100,
    background: T.accent, color: "#000",
    fontFamily: T.fontBody, fontWeight: 600, fontSize: "0.9rem",
    textDecoration: "none", border: "none",
    transition: "box-shadow .3s, transform .2s",
    boxShadow: `0 4px 30px rgba(0,229,160,0.3)`,
    ...style,
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 40px rgba(0,229,160,0.45)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 30px rgba(0,229,160,0.3)"; }}>
    {children}
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
  </a>
);

const BtnGhost = ({ href = "#", children }) => (
  <a href={href} className="vs-interactive" style={{
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: "14px 28px", borderRadius: 100,
    border: `1px solid ${T.borderHover}`, color: T.mutedLight,
    fontFamily: T.fontBody, fontWeight: 500, fontSize: "0.9rem",
    textDecoration: "none", background: "transparent",
    transition: "border-color .2s, color .2s",
  }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.color = T.text; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = T.borderHover; e.currentTarget.style.color = T.mutedLight; }}>
    {children}
  </a>
);

const SectionTag = ({ children }) => (
  <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: T.accent, display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
    <span style={{ width: 24, height: 1.5, background: T.accent, display: "inline-block" }} />
    {children}
  </div>
);

/* ── Hero Dashboard Mock ── */
const HeroDashboard = () => (
  <div className="vs-reveal vs-prog-host" style={{ marginTop: 80, width: "100%", maxWidth: 880, position: "relative" }}>
    <div style={{ position: "absolute", bottom: -40, left: "50%", transform: "translateX(-50%)", width: "70%", height: 80, background: T.accentGlow, filter: "blur(50px)", borderRadius: "50%", pointerEvents: "none" }} />
    <div style={{ border: `1px solid ${T.border}`, borderRadius: 24, background: T.surface, overflow: "hidden", boxShadow: `0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px ${T.border}` }}>
      {/* Title bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 24px", borderBottom: `1px solid ${T.border}`, background: T.card }}>
        <div style={{ display: "flex", gap: 7 }}>
          {["#ff5f57", "#ffbd2e", "#28c840"].map((c, i) => <div key={i} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />)}
        </div>
        <div style={{ flex: 1, margin: "0 24px", background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "5px 14px", fontSize: "0.72rem", color: T.muted, textAlign: "center", border: `1px solid ${T.border}` }}>
          app.vidyasetu.in / dashboard
        </div>
        <div style={{ width: 60 }} />
      </div>
      {/* Body */}
      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", minHeight: 340 }}>
        {/* Sidebar */}
        <div style={{ padding: "24px 20px", borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", gap: 6 }}>
          {[["Overview", null], ["Dashboard", true], ["Volunteers", false], ["Students", false], ["Manage", null], ["Cohorts", false], ["Sessions", false], ["CSR Reports", false]].map(([label, active], i) =>
            active === null
              ? <div key={i} style={{ fontSize: "0.65rem", fontWeight: 600, color: T.muted, textTransform: "uppercase", letterSpacing: "0.1em", padding: "0 10px", marginTop: 12, marginBottom: 4 }}>{label}</div>
              : <div key={i} className="vs-interactive" style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, fontSize: "0.8rem", fontWeight: 500, color: active ? T.accent : T.mutedLight, background: active ? T.accentDim : "transparent", cursor: "none" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: active ? T.accent : T.muted, flexShrink: 0 }} />
                {label}
              </div>
          )}
        </div>
        {/* Main */}
        <div style={{ padding: "24px 28px" }}>
          <div style={{ fontFamily: T.fontDisplay, fontSize: "1rem", fontWeight: 700, marginBottom: 20, color: T.text }}>Program Health — Q2 2025</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 20 }}>
            {[
              { label: "Active Volunteers", value: "347", color: T.accent, delta: "▲ 12% vs last month", dc: T.accent },
              { label: "Students Reached", value: "2,891", color: T.blue, delta: "▲ 8% vs last month", dc: T.blue },
              { label: "Avg. Grade Velocity", value: "+2.1", color: T.text, delta: "▲ 0.4 vs Q1", dc: T.accent },
            ].map((c, i) => (
              <div key={i} style={{ background: T.card, borderRadius: 14, padding: 16, border: `1px solid ${T.border}` }}>
                <div style={{ fontSize: "0.65rem", fontWeight: 600, color: T.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{c.label}</div>
                <div style={{ fontFamily: T.fontDisplay, fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.04em", color: c.color }}>{c.value}</div>
                <div style={{ fontSize: "0.7rem", color: c.dc, marginTop: 3 }}>{c.delta}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "Reading Cohort — Pune", pct: "94%", color: T.accent, w: "94%" },
              { label: "Math Cohort — Delhi", pct: "78%", color: T.blue, w: "78%" },
              { label: "Science Cohort — Mumbai", pct: "61%", color: T.amber, w: "61%" },
            ].map((p, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.73rem", color: T.mutedLight, marginBottom: 5 }}>
                  <span>{p.label}</span><span>{p.pct}</span>
                </div>
                <div style={{ height: 5, background: "rgba(255,255,255,0.06)", borderRadius: 100, overflow: "hidden" }}>
                  <div className="vs-prog" data-width={p.w} style={{ height: "100%", borderRadius: 100, background: p.color, width: 0, transition: "width 1.5s ease" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

/* ── Feature Card ── */
const FeatCard = ({ num, icon, title, body, tag, tagColor, glowColor, delay = "" }) => {
  const [hov, setHov] = useState(false);
  return (
    <div className={`vs-reveal vs-interactive ${delay}`}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: T.card, border: `1px solid ${hov ? T.borderHover : T.border}`,
        borderRadius: 22, padding: "36px 32px", position: "relative", overflow: "hidden",
        transition: "border-color .3s, transform .3s, box-shadow .3s",
        transform: hov ? "translateY(-4px)" : "none",
        boxShadow: hov ? `0 24px 60px rgba(0,0,0,0.4), 0 24px 60px ${glowColor}22` : "none",
        cursor: "none",
      }}>
      <div style={{ position: "absolute", top: -60, left: -40, width: 180, height: 180, borderRadius: "50%", background: `radial-gradient(circle, ${glowColor}30, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: 28, right: 28, fontFamily: T.fontDisplay, fontSize: "0.65rem", fontWeight: 700, color: T.muted, letterSpacing: "0.1em" }}>{num}</div>
      <div style={{ width: 48, height: 48, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 44, fontSize: 22, border: `1px solid rgba(255,255,255,0.08)`, background: `${glowColor}18` }}>{icon}</div>
      <div style={{ fontFamily: T.fontDisplay, fontSize: "1.15rem", fontWeight: 700, marginBottom: 12, color: T.text, letterSpacing: "-0.02em" }}>{title}</div>
      <p style={{ fontSize: "0.85rem", color: T.mutedLight, lineHeight: 1.7, fontWeight: 300 }}>{body}</p>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 5, marginTop: 24, padding: "5px 12px", borderRadius: 100, fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.04em", background: `${tagColor}18`, color: tagColor, border: `1px solid ${tagColor}33` }}>{tag}</div>
    </div>
  );
};

/* ── Testimonial Card ── */
const TestiCard = ({ quote, name, role, initials, avatarBg, delay = "" }) => {
  const [hov, setHov] = useState(false);
  return (
    <div className={`vs-reveal vs-interactive ${delay}`}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: T.card, border: `1px solid ${hov ? T.borderHover : T.border}`, borderRadius: 20, padding: 28, transition: "border-color .3s, transform .3s", transform: hov ? "translateY(-4px)" : "none", cursor: "none" }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
        {"★★★★★".split("").map((s, i) => <span key={i} style={{ color: T.accent, fontSize: 13 }}>{s}</span>)}
      </div>
      <p style={{ fontSize: "0.87rem", color: T.mutedLight, lineHeight: 1.75, fontWeight: 300, marginBottom: 20, fontStyle: "italic" }}>"{quote}"</p>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: avatarBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#000", flexShrink: 0 }}>{initials}</div>
        <div>
          <div style={{ fontSize: "0.82rem", fontWeight: 600, color: T.text }}>{name}</div>
          <div style={{ fontSize: "0.7rem", color: T.muted }}>{role}</div>
        </div>
      </div>
    </div>
  );
};

/* ── FAQ Item ── */
const FaqItem = ({ q, a, delay = "" }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`vs-reveal vs-interactive ${delay}`} onClick={() => setOpen(!open)}
      style={{ background: T.card, border: `1px solid ${open ? "rgba(0,229,160,0.2)" : T.border}`, borderRadius: 16, overflow: "hidden", transition: "border-color .3s", cursor: "none" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", fontSize: "0.87rem", fontWeight: 600, color: T.text, userSelect: "none" }}>
        {q}
        <div style={{ width: 24, height: 24, borderRadius: "50%", background: open ? T.accentDim : "rgba(255,255,255,0.06)", border: `1px solid ${open ? "rgba(0,229,160,0.3)" : T.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background .2s, transform .3s", transform: open ? "rotate(45deg)" : "none", fontSize: 14, color: open ? T.accent : T.mutedLight }}>+</div>
      </div>
      <div style={{ maxHeight: open ? 200 : 0, overflow: "hidden", transition: "max-height .4s ease", fontSize: "0.82rem", color: T.mutedLight, lineHeight: 1.75, fontWeight: 300, padding: open ? "0 24px 20px" : "0 24px" }}>{a}</div>
    </div>
  );
};

/* ════════════════════════════════════════
   MAIN LANDING PAGE
═══════════════════════════════════════ */
export default function VidyaSetuLanding() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useReveal();
  useCounters();
  useProgressBars();

  const noiseStyle = {
    position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none",
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
    opacity: 0.5,
  };

  return (
    <>
      <FontLoader />
      <GlobalStyles />
      <Cursor />
      <div style={{ position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none", ...noiseStyle }} />

      <div style={{ minHeight: "100vh", background: T.bg, color: T.text, fontFamily: T.fontBody, overflowX: "hidden" }}>
        <Nav scrolled={scrolled} />

        {/* ── HERO ── */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "140px 32px 80px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          {/* Glows */}
          <div className="pulse-glow" style={{ position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 500, background: "radial-gradient(ellipse, rgba(0,229,160,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)", backgroundSize: "72px 72px", maskImage: "radial-gradient(ellipse 70% 60% at center, black 30%, transparent 80%)", pointerEvents: "none" }} />

          <div className="vs-fadeup-1" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 100, border: `1px solid rgba(0,229,160,0.3)`, background: "rgba(0,229,160,0.07)", fontSize: "0.75rem", fontWeight: 500, color: T.accent, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 32 }}>
            <span className="blink-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: T.accent }} />
            Now live — offline-first platform
          </div>

          <h1 className="vs-fadeup-2" style={{ fontFamily: T.fontDisplay, fontSize: "clamp(3rem,7vw,6.5rem)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.04em", maxWidth: 900, marginBottom: 28 }}>
            Scale Educational<br />
            Impact{" "}
            <span style={{ color: T.accent }}>Without</span>
            <br />
            <span style={{ color: T.mutedLight, fontWeight: 600 }}>the overhead.</span>
          </h1>

          <p className="vs-fadeup-3" style={{ fontSize: "1.05rem", color: T.mutedLight, maxWidth: 480, marginBottom: 44, fontWeight: 300 }}>
            Recruit, manage, and track expert volunteer cohorts with AI matching, automated session logs, and one-click CSR reports.
          </p>

          <div className="vs-fadeup-3" style={{ display: "flex", gap: 16, alignItems: "center", justifyContent: "center", marginBottom: 64 }}>
            <BtnPrimary href="/login">Start for free</BtnPrimary>
            <BtnGhost href="#features">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polygon points="10,8 16,12 10,16" /></svg>
              See demo
            </BtnGhost>
          </div>

          {/* Stats */}
          <div className="vs-fadeup-4" style={{ display: "flex", gap: 48, justifyContent: "center" }}>
            {[{ target: 4200, suffix: "+", label: "Volunteers placed" }, { target: 98, suffix: "%", label: "Matching accuracy" }, { target: 60, suffix: "s", label: "Sync time offline" }].map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 48 }}>
                {i > 0 && <div style={{ width: 1, height: 40, background: T.border }} />}
                <div style={{ textAlign: "center" }}>
                  <div className="vs-counter" data-target={s.target} data-suffix={s.suffix} style={{ fontFamily: T.fontDisplay, fontSize: "1.9rem", fontWeight: 800, letterSpacing: "-0.04em", color: T.text }}>0{s.suffix}</div>
                  <div style={{ fontSize: "0.72rem", color: T.muted, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 2 }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          <HeroDashboard />
        </section>

        {/* ── LOGO STRIP ── */}
        <div style={{ padding: "32px 0", borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}`, overflow: "hidden" }}>
          <div className="marquee-track" style={{ display: "flex", alignItems: "center", gap: 64, whiteSpace: "nowrap", width: "max-content" }}>
            {["Tata Trusts", "Teach For India", "Akanksha", "Pratham", "Tata Trusts", "Teach For India", "Akanksha", "Pratham"].map((name, i) => (
              <div key={i} style={{ fontFamily: T.fontDisplay, fontSize: "0.85rem", fontWeight: 700, color: T.muted, letterSpacing: "0.1em", textTransform: "uppercase" }}>{name}</div>
            ))}
          </div>
        </div>

        {/* ── FEATURES ── */}
        <section id="features" style={{ padding: "120px 0" }}>
          <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 40px" }}>
            <div style={{ textAlign: "center", marginBottom: 72 }}>
              <div className="vs-reveal" style={{ display: "flex", justifyContent: "center" }}><SectionTag>Platform capabilities</SectionTag></div>
              <h2 className="vs-reveal vs-delay-1" style={{ fontFamily: T.fontDisplay, fontSize: "clamp(2rem,4vw,3.4rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em", color: T.text, marginBottom: 16 }}>
                Managing volunteers with VidyaSetu<br />is <span style={{ color: T.accent }}>simple.</span>
              </h2>
              <p className="vs-reveal vs-delay-2" style={{ fontSize: "1rem", color: T.mutedLight, maxWidth: 480, margin: "0 auto", fontWeight: 300, lineHeight: 1.7 }}>VidyaSetu abstracts logging, tracking, and compliance—so you can lead, not micromanage.</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
              <FeatCard num="01" icon="🌐" title="Offline Logging Matrix" body="Cache massive datasets for local operation. Synchronizes automatically within 60 seconds of reaching any connectivity node—no data loss, ever." tag="✓ 60s sync" tagColor={T.accent} glowColor={T.accent} />
              <FeatCard num="02" icon="🧠" title="AI Intelligent Sorting" body="Automate mentor pairing with zero human bias. Establishes perfect equilibrium based on subject gap severity and verified historical progress velocity." tag="✓ 98% accuracy" tagColor={T.blue} glowColor={T.blue} delay="vs-delay-1" />
              <FeatCard num="03" icon="🛡" title="CSR Audit Generation" body="Extract macro-level organizational health. Distill verified volunteer engagement and student competency gains into one-click PDF compliance reports." tag="✓ 1-click export" tagColor={T.amber} glowColor={T.amber} delay="vs-delay-2" />

              {/* Wide card */}
              <div className="vs-reveal vs-delay-1 vs-interactive" style={{ gridColumn: "1 / -1", background: T.card, border: `1px solid ${T.border}`, borderRadius: 22, padding: "36px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center", cursor: "none" }}>
                <div>
                  <div style={{ fontFamily: T.fontDisplay, fontSize: "0.65rem", fontWeight: 700, color: T.muted, letterSpacing: "0.1em", marginBottom: 8 }}>04</div>
                  <div style={{ fontSize: 22, marginBottom: 16 }}>⚡</div>
                  <div style={{ fontFamily: T.fontDisplay, fontSize: "1.4rem", fontWeight: 700, color: T.text, letterSpacing: "-0.03em", marginBottom: 12 }}>Intelligent Volunteer<br />Matching Engine</div>
                  <p style={{ fontSize: "0.88rem", color: T.mutedLight, lineHeight: 1.7, fontWeight: 300 }}>Our proprietary algorithm evaluates 40+ signals — teaching style, subject expertise, geo-availability, and grade-lift history — to pair the right mentor with the right cohort, every time.</p>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 5, marginTop: 28, padding: "5px 12px", borderRadius: 100, fontSize: "0.7rem", fontWeight: 600, background: T.accentDim, color: T.accent, border: `1px solid rgba(0,229,160,0.2)` }}>✓ Live AI matching</div>
                </div>
                <div style={{ background: T.surface, borderRadius: 16, padding: 28, border: `1px solid ${T.border}` }}>
                  <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.muted, marginBottom: 14 }}>Top Matches — Pune Reading Cohort</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {[
                      { init: "PD", name: "Priya Desai", role: "Sr. Reading Mentor · Verified", pct: "98%", pctBg: T.accentDim, pctColor: T.accent, avatarBg: T.accent },
                      { init: "RV", name: "Rahul Verma", role: "Math Specialist · Verified", pct: "84%", pctBg: "rgba(79,142,247,0.1)", pctColor: T.blue, avatarBg: T.blue },
                      { init: "SK", name: "Sunita Krishnan", role: "Science Lead · Verified", pct: "71%", pctBg: "rgba(245,158,11,0.1)", pctColor: T.amber, avatarBg: T.amber },
                    ].map((m, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderRadius: 12, background: T.card, border: `1px solid ${T.border}` }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ width: 34, height: 34, borderRadius: "50%", background: m.avatarBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#000" }}>{m.init}</div>
                          <div>
                            <div style={{ fontSize: "0.83rem", fontWeight: 600, color: T.text }}>{m.name}</div>
                            <div style={{ fontSize: "0.7rem", color: T.muted, marginTop: 1 }}>{m.role}</div>
                          </div>
                        </div>
                        <div style={{ fontFamily: T.fontDisplay, fontSize: "0.85rem", fontWeight: 800, padding: "4px 10px", borderRadius: 8, background: m.pctBg, color: m.pctColor }}>{m.pct}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── PLATFORM ── */}
        <section id="platform" style={{ padding: "120px 0", borderTop: `1px solid ${T.border}` }}>
          <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <div className="vs-reveal"><SectionTag>Native access nodes</SectionTag></div>
              <h2 className="vs-reveal vs-delay-1" style={{ fontFamily: T.fontDisplay, fontSize: "clamp(2rem,4vw,3.4rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em", color: T.text, marginBottom: 16 }}>Build your dream<br /><span style={{ color: T.accent }}>education team.</span></h2>
              <p className="vs-reveal vs-delay-2" style={{ fontSize: "1rem", color: T.mutedLight, fontWeight: 300, lineHeight: 1.7, maxWidth: 420 }}>Onboard volunteers in under a week — trained, background-verified, and ready to teach in offline-first communities.</p>
              <div className="vs-reveal vs-delay-3" style={{ marginTop: 36 }}><BtnPrimary href="/login">Explore full platform</BtnPrimary></div>
            </div>
            <div className="vs-reveal vs-delay-2" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { icon: "🎓", title: "Volunteer Recruitment Pipeline", desc: "AI-screened applicants, background checks, and instant onboarding flows.", featured: true },
                { icon: "📊", title: "Session Logging & Attendance", desc: "Offline-cached forms sync automatically. Zero manual reconciliation.", featured: false },
                { icon: "📁", title: "Compliance & CSR Reporting", desc: "Generate board-ready impact reports with one click, fully auditable.", featured: false },
                { icon: "🔔", title: "Automated Alerts & Nudges", desc: "Proactively surface at-risk cohorts before they fall behind.", featured: false },
              ].map((c, i) => {
                const [hov, setHov] = useState(false);
                return (
                  <div key={i} className="vs-interactive"
                    onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
                    style={{ background: c.featured ? `linear-gradient(135deg, rgba(0,229,160,0.04), ${T.card})` : T.card, border: `1px solid ${c.featured ? "rgba(0,229,160,0.2)" : hov ? T.borderHover : T.border}`, borderRadius: 20, padding: "24px 28px", display: "flex", alignItems: "center", gap: 20, transition: "border-color .3s, transform .3s, box-shadow .3s", transform: hov ? "translateX(6px)" : "none", boxShadow: hov ? "0 16px 40px rgba(0,0,0,0.3)" : "none", cursor: "none" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "0.9rem", fontWeight: 600, color: T.text, marginBottom: 4 }}>{c.title}</div>
                      <div style={{ fontSize: "0.78rem", color: T.mutedLight, fontWeight: 300 }}>{c.desc}</div>
                    </div>
                    <div style={{ color: T.muted, fontSize: "1.2rem", transition: "color .2s, transform .2s", transform: hov ? "translateX(4px)" : "none" }}>→</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section id="social-proof" style={{ padding: "120px 0", borderTop: `1px solid ${T.border}` }}>
          <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 40px" }}>
            <div style={{ textAlign: "center" }}>
              <div className="vs-reveal" style={{ display: "flex", justifyContent: "center" }}><SectionTag>What our clients say</SectionTag></div>
              <h2 className="vs-reveal vs-delay-1" style={{ fontFamily: T.fontDisplay, fontSize: "clamp(2rem,4vw,3.4rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em", color: T.text }}>We've heard it<br /><span style={{ color: T.accent }}>all before.</span></h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, marginTop: 60 }}>
              <TestiCard quote="VidyaSetu cut our volunteer onboarding time from 3 weeks to 4 days. The offline sync is a game-changer for our field teams in rural Maharashtra." name="Anjali Mehta" role="Program Director · Akanksha Foundation" initials="AM" avatarBg={T.accent} />
              <TestiCard quote="The CSR report generation alone saved us 40 hours per quarter. Our board now receives real-time impact dashboards without any extra effort." name="Karan Sharma" role="CSR Head · Tata Trusts" initials="KS" avatarBg={T.blue} delay="vs-delay-1" />
              <TestiCard quote="We scaled from 80 to 350 active volunteers in one semester. AI matching ensured every student got a mentor perfectly suited to their learning gaps." name="Ritu Pillai" role="Operations Lead · Pratham Education" initials="RP" avatarBg={T.amber} delay="vs-delay-2" />
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" style={{ padding: "120px 0", borderTop: `1px solid ${T.border}` }}>
          <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 40px" }}>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <div className="vs-reveal" style={{ display: "flex", justifyContent: "center" }}><SectionTag>Common questions</SectionTag></div>
              <h2 className="vs-reveal vs-delay-1" style={{ fontFamily: T.fontDisplay, fontSize: "clamp(2rem,4vw,3.4rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em", color: T.text }}>We've heard it<br /><span style={{ color: T.accent }}>all before.</span></h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <FaqItem q="Does VidyaSetu work without internet?" a="Yes. VidyaSetu is built offline-first. Volunteers can log sessions, take attendance, and enter student data completely offline. Everything syncs within 60 seconds when a connection is available." />
              <FaqItem q="How does the AI matching work?" a="Our algorithm evaluates 40+ signals including subject expertise, teaching history, geographic availability, language preference, and historical grade-lift velocity to produce the most compatible volunteer–student match." delay="vs-delay-1" />
              <FaqItem q="Can we generate CSR compliance reports?" a="Absolutely. VidyaSetu auto-generates board-ready PDF impact reports summarizing volunteer hours, student progress, cohort outcomes, and CSR compliance metrics — all in one click." delay="vs-delay-2" />
              <FaqItem q="How quickly can we onboard volunteers?" a="Most organizations onboard a new volunteer within 4–7 days including background verification, training module completion, and cohort assignment — compared to the industry average of 3–4 weeks." delay="vs-delay-3" />
              <FaqItem q="Is there a limit on volunteers per plan?" a="Our Starter plan supports up to 50 active volunteers. The Growth and Enterprise plans are unlimited. All plans include the full feature set — no paywalling of core capabilities." />
              <FaqItem q="How is student data privacy handled?" a="All student data is encrypted at rest and in transit. We are compliant with India's DPDP Act 2023. No student PII is ever used to train AI models. Full data residency in India." delay="vs-delay-1" />
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section id="cta" style={{ padding: "140px 0 160px" }}>
          <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 40px" }}>
            <div className="vs-reveal" style={{ textAlign: "center", position: "relative", background: "linear-gradient(135deg, rgba(0,229,160,0.06), rgba(79,142,247,0.04))", border: `1px solid rgba(0,229,160,0.15)`, borderRadius: 32, padding: "80px 48px", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -60, left: -60, width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,229,160,0.15), transparent 70%)", pointerEvents: "none" }} />
              <div style={{ position: "absolute", bottom: -60, right: -60, width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(79,142,247,0.12), transparent 70%)", pointerEvents: "none" }} />
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 100, border: `1px solid rgba(0,229,160,0.3)`, background: "rgba(0,229,160,0.07)", fontSize: "0.75rem", fontWeight: 500, color: T.accent, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 28 }}>✦ Join 120+ organisations</div>
              <h2 style={{ fontFamily: T.fontDisplay, fontSize: "clamp(2rem,4vw,3.8rem)", fontWeight: 800, letterSpacing: "-0.04em", marginBottom: 20 }}>
                Ready to scale your<br /><span style={{ color: T.accent }}>educational impact?</span>
              </h2>
              <p style={{ color: T.mutedLight, marginBottom: 44, fontSize: "1rem", fontWeight: 300 }}>Start free. No credit card required. Live in under 48 hours.</p>
              <div style={{ display: "flex", gap: 16, alignItems: "center", justifyContent: "center" }}>
                <BtnPrimary href="/login">Get started free</BtnPrimary>
                <BtnGhost href="#">Talk to sales</BtnGhost>
              </div>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer style={{ borderTop: `1px solid ${T.border}`, padding: "40px 0" }}>
          <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontFamily: T.fontDisplay, fontSize: "1.1rem", fontWeight: 800, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 30, height: 30, borderRadius: "50%", background: T.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#000" }}>V</span>
              VidyaSetu
            </div>
            <div style={{ display: "flex", gap: 28 }}>
              {["Privacy", "Terms", "Contact", "Blog"].map(l => (
                <a key={l} href="#" style={{ fontSize: "0.78rem", color: T.muted, textDecoration: "none" }}
                  onMouseEnter={e => e.target.style.color = T.text}
                  onMouseLeave={e => e.target.style.color = T.muted}>{l}</a>
              ))}
            </div>
            <div style={{ fontSize: "0.74rem", color: T.muted }}>© 2025 VidyaSetu. All rights reserved.</div>
          </div>
        </footer>
      </div>
    </>
  );
}