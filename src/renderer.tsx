import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Ademuwagun Michael Oluwamuyiwa | 3D Animator & Video Editor</title>
        <meta name="description" content="Nigerian 3D Animator & Video Editor crafting cinematic visuals. Available for freelance projects." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&display=swap" rel="stylesheet" />
        <style>{`
          *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

          :root {
            --bg: #050508;
            --bg2: #0a0a10;
            --bg3: #0f0f1a;
            --gold: #f5c518;
            --gold2: #e8a800;
            --purple: #7c3aed;
            --purple2: #9f67ff;
            --cyan: #06b6d4;
            --text: #e8e8f0;
            --text2: #9090a8;
            --border: rgba(255,255,255,0.08);
            --card: rgba(255,255,255,0.04);
          }

          html { scroll-behavior: smooth; }
          body {
            font-family: 'Inter', sans-serif;
            background: var(--bg);
            color: var(--text);
            overflow-x: hidden;
            line-height: 1.6;
          }

          em { font-family: 'Playfair Display', serif; font-style: italic; color: var(--gold); }

          /* ===== SCROLLBAR ===== */
          ::-webkit-scrollbar { width: 4px; }
          ::-webkit-scrollbar-track { background: var(--bg); }
          ::-webkit-scrollbar-thumb { background: var(--purple); border-radius: 4px; }

          /* ===== NAVBAR ===== */
          #navbar {
            position: fixed; top: 0; left: 0; right: 0; z-index: 100;
            display: flex; align-items: center; justify-content: space-between;
            padding: 1rem 5%;
            background: rgba(5,5,8,0.85);
            backdrop-filter: blur(20px);
            border-bottom: 1px solid var(--border);
            transition: all 0.3s;
          }
          #navbar.scrolled {
            padding: 0.7rem 5%;
            background: rgba(5,5,8,0.97);
          }
          .nav-logo {
            font-family: 'Playfair Display', serif;
            font-size: 1.6rem; font-weight: 900;
            background: linear-gradient(135deg, var(--gold), var(--purple2));
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
            letter-spacing: 0.1em;
          }
          .nav-links { display: flex; gap: 2rem; }
          .nav-link {
            color: var(--text2); text-decoration: none; font-size: 0.9rem;
            font-weight: 500; transition: color 0.2s; position: relative; padding-bottom: 4px;
          }
          .nav-link::after {
            content: ''; position: absolute; bottom: 0; left: 0;
            width: 0; height: 2px;
            background: linear-gradient(90deg, var(--gold), var(--purple2));
            transition: width 0.3s;
          }
          .nav-link:hover, .nav-link.active { color: var(--text); }
          .nav-link:hover::after, .nav-link.active::after { width: 100%; }
          .nav-cta {
            background: linear-gradient(135deg, var(--gold), var(--gold2));
            color: #000; padding: 0.5rem 1.4rem; border-radius: 50px;
            text-decoration: none; font-weight: 700; font-size: 0.85rem;
            transition: all 0.3s; letter-spacing: 0.02em;
          }
          .nav-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(245,197,24,0.35); }
          .hamburger {
            display: none; flex-direction: column; gap: 5px;
            background: none; border: none; cursor: pointer; padding: 5px;
          }
          .hamburger span {
            width: 24px; height: 2px; background: var(--text);
            display: block; transition: all 0.3s; border-radius: 2px;
          }

          /* ===== MOBILE MENU ===== */
          .mobile-menu {
            display: none; position: fixed; top: 65px; left: 0; right: 0; z-index: 99;
            background: rgba(5,5,8,0.97); backdrop-filter: blur(20px);
            flex-direction: column; padding: 1rem 5% 2rem;
            border-bottom: 1px solid var(--border);
            transform: translateY(-20px); opacity: 0; pointer-events: none;
            transition: all 0.3s;
          }
          .mobile-menu.open {
            display: flex; transform: translateY(0); opacity: 1; pointer-events: all;
          }
          .mobile-menu a {
            color: var(--text); text-decoration: none; font-size: 1.1rem;
            padding: 0.8rem 0; border-bottom: 1px solid var(--border);
            font-weight: 500;
          }

          /* ===== SECTIONS ===== */
          .section { min-height: 100vh; padding: 100px 5% 80px; position: relative; }

          /* ===== HERO ===== */
          .hero-section {
            display: flex; align-items: center; justify-content: space-between;
            gap: 4rem; overflow: hidden;
          }
          .hero-bg {
            position: absolute; inset: 0; z-index: 0; overflow: hidden;
          }
          .hero-orb {
            position: absolute; border-radius: 50%;
            filter: blur(100px); pointer-events: none;
          }
          .orb1 {
            width: 600px; height: 600px;
            background: radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%);
            top: -200px; left: -200px;
            animation: orbFloat 8s ease-in-out infinite;
          }
          .orb2 {
            width: 500px; height: 500px;
            background: radial-gradient(circle, rgba(245,197,24,0.12) 0%, transparent 70%);
            top: 50%; right: -100px;
            animation: orbFloat 10s ease-in-out infinite reverse;
          }
          .orb3 {
            width: 400px; height: 400px;
            background: radial-gradient(circle, rgba(6,182,212,0.10) 0%, transparent 70%);
            bottom: -100px; left: 40%;
            animation: orbFloat 12s ease-in-out infinite;
          }
          .grid-overlay {
            position: absolute; inset: 0;
            background-image: 
              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
            background-size: 60px 60px;
          }
          @keyframes orbFloat {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(30px, -30px) scale(1.05); }
          }
          .hero-content { position: relative; z-index: 1; flex: 1; max-width: 650px; }
          .hero-badge {
            display: inline-flex; align-items: center; gap: 8px;
            background: rgba(245,197,24,0.12); border: 1px solid rgba(245,197,24,0.3);
            color: var(--gold); padding: 6px 16px; border-radius: 50px;
            font-size: 0.8rem; font-weight: 600; margin-bottom: 1.5rem;
            animation: fadeUp 0.6s ease both;
          }
          .hero-title {
            font-size: clamp(2.5rem, 5vw, 4rem);
            font-weight: 900; line-height: 1.1;
            margin-bottom: 1.5rem;
            animation: fadeUp 0.6s ease 0.1s both;
          }
          .hero-line1, .hero-line2 { display: block; }
          .hero-line3 { display: block; color: var(--text2); }
          .hero-sub {
            font-size: 1.05rem; color: var(--text2); line-height: 1.8;
            margin-bottom: 2rem;
            animation: fadeUp 0.6s ease 0.2s both;
          }
          .hero-sub strong { color: var(--text); }
          .hero-stats {
            display: flex; align-items: center; gap: 1.5rem;
            margin-bottom: 2.5rem;
            animation: fadeUp 0.6s ease 0.3s both;
          }
          .stat { text-align: center; }
          .stat-num { display: block; font-size: 2rem; font-weight: 900; color: var(--gold); line-height: 1; }
          .stat-label { font-size: 0.75rem; color: var(--text2); font-weight: 500; }
          .stat-divider { width: 1px; height: 40px; background: var(--border); }
          .hero-btns {
            display: flex; gap: 1rem; flex-wrap: wrap;
            animation: fadeUp 0.6s ease 0.4s both;
          }
          .btn-primary {
            display: flex; align-items: center; gap: 8px;
            background: linear-gradient(135deg, var(--gold), var(--gold2));
            color: #000; padding: 0.8rem 1.8rem; border-radius: 50px;
            text-decoration: none; font-weight: 700; font-size: 0.95rem;
            transition: all 0.3s;
          }
          .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 12px 35px rgba(245,197,24,0.4); }
          .btn-secondary {
            display: flex; align-items: center;
            border: 1px solid var(--border); color: var(--text);
            padding: 0.8rem 1.8rem; border-radius: 50px;
            text-decoration: none; font-weight: 600; font-size: 0.95rem;
            transition: all 0.3s;
          }
          .btn-secondary:hover {
            border-color: var(--purple2); color: var(--purple2);
            box-shadow: 0 0 25px rgba(124,58,237,0.2);
          }

          .hero-visual {
            position: relative; z-index: 1; flex: 0 0 auto;
            display: flex; flex-direction: column; align-items: center; gap: 2rem;
            animation: fadeUp 0.6s ease 0.5s both;
          }
          .hero-card-wrap {
            display: flex; flex-direction: column; gap: 1rem;
          }
          .hero-card {
            position: relative; width: 200px;
            background: var(--card); border: 1px solid var(--border);
            border-radius: 16px; padding: 1.2rem 1.5rem;
            display: flex; align-items: center; gap: 1rem;
            backdrop-filter: blur(10px); overflow: hidden;
            transition: all 0.3s; cursor: default;
          }
          .hero-card:hover {
            border-color: rgba(245,197,24,0.3);
            transform: translateX(-6px);
            box-shadow: 0 8px 30px rgba(0,0,0,0.3);
          }
          .card-glow {
            position: absolute; inset: 0; opacity: 0;
            background: linear-gradient(135deg, rgba(245,197,24,0.08), rgba(124,58,237,0.08));
            transition: opacity 0.3s;
          }
          .hero-card:hover .card-glow { opacity: 1; }
          .card-icon-wrap { font-size: 1.6rem; }
          .card-label { font-size: 0.85rem; font-weight: 600; color: var(--text); }
          .scroll-indicator {
            display: flex; align-items: center; gap: 8px;
            color: var(--text2); font-size: 0.75rem;
          }
          .scroll-dot {
            width: 8px; height: 8px; border-radius: 50%;
            background: var(--gold);
            animation: pulse 2s ease infinite;
          }
          @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.8); } }

          /* ===== SECTION HEADER ===== */
          .section-header { text-align: center; margin-bottom: 4rem; }
          .section-tag {
            display: inline-block;
            color: var(--gold); font-size: 0.8rem; font-weight: 600;
            letter-spacing: 0.15em; text-transform: uppercase;
            margin-bottom: 1rem;
          }
          .section-title { font-size: clamp(2rem, 4vw, 3rem); font-weight: 900; margin-bottom: 1rem; }
          .section-sub { color: var(--text2); font-size: 1rem; max-width: 550px; margin: 0 auto; }

          /* ===== PORTFOLIO ===== */
          .portfolio-section { background: var(--bg2); }
          .portfolio-tabs {
            display: flex; justify-content: center; gap: 0.75rem;
            flex-wrap: wrap; margin-bottom: 3rem;
          }
          .tab-btn {
            background: var(--card); border: 1px solid var(--border);
            color: var(--text2); padding: 0.5rem 1.3rem;
            border-radius: 50px; cursor: pointer; font-size: 0.85rem;
            font-weight: 500; transition: all 0.3s; font-family: inherit;
          }
          .tab-btn:hover { border-color: var(--purple2); color: var(--text); }
          .tab-btn.active {
            background: linear-gradient(135deg, var(--purple), var(--purple2));
            border-color: transparent; color: #fff;
          }
          .portfolio-grid {
            display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 1.5rem;
          }
          .portfolio-item {
            background: var(--card); border: 1px solid var(--border);
            border-radius: 16px; overflow: hidden;
            transition: all 0.3s;
          }
          .portfolio-item:hover {
            border-color: rgba(245,197,24,0.25);
            transform: translateY(-6px);
            box-shadow: 0 20px 50px rgba(0,0,0,0.4);
          }
          .portfolio-item.hidden { display: none; }
          .portfolio-thumb {
            height: 200px; position: relative; overflow: hidden;
          }
          .animation-thumb { background: linear-gradient(135deg, #1a0533, #3b0764, #7c3aed, #4c1d95); }
          .animation-thumb2 { background: linear-gradient(135deg, #0c1445, #1e3a8a, #3b82f6, #0ea5e9); }
          .video-thumb { background: linear-gradient(135deg, #450a0a, #7f1d1d, #dc2626, #f87171); }
          .video-thumb2 { background: linear-gradient(135deg, #022c22, #064e3b, #059669, #34d399); }
          .vfx-thumb { background: linear-gradient(135deg, #451a03, #78350f, #d97706, #fbbf24); }
          .vfx-thumb2 { background: linear-gradient(135deg, #0f172a, #1e3a5f, #0369a1, #38bdf8); }
          .thumb-overlay {
            position: absolute; inset: 0;
            background: rgba(0,0,0,0.4);
            display: flex; align-items: center; justify-content: center;
            opacity: 0; transition: opacity 0.3s;
          }
          .portfolio-item:hover .thumb-overlay { opacity: 1; }
          .thumb-play {
            width: 56px; height: 56px; border-radius: 50%;
            background: rgba(245,197,24,0.9);
            display: flex; align-items: center; justify-content: center;
            font-size: 1.2rem; color: #000; padding-left: 4px;
            transform: scale(0.8); transition: transform 0.3s;
          }
          .portfolio-item:hover .thumb-play { transform: scale(1); }
          .thumb-label {
            position: absolute; top: 12px; left: 12px;
            background: rgba(0,0,0,0.6); color: var(--gold);
            font-size: 0.7rem; font-weight: 700; padding: 4px 10px;
            border-radius: 50px; letter-spacing: 0.08em; text-transform: uppercase;
          }
          .portfolio-info { padding: 1.25rem; }
          .portfolio-info h3 { font-size: 1.05rem; font-weight: 700; margin-bottom: 0.5rem; }
          .portfolio-info p { font-size: 0.85rem; color: var(--text2); line-height: 1.6; margin-bottom: 1rem; }
          .portfolio-tools { display: flex; gap: 0.5rem; flex-wrap: wrap; }
          .tool-tag {
            background: rgba(124,58,237,0.15); border: 1px solid rgba(124,58,237,0.25);
            color: var(--purple2); font-size: 0.7rem; font-weight: 600;
            padding: 3px 10px; border-radius: 50px;
          }

          /* ===== ABOUT ===== */
          .about-section { background: var(--bg); }
          .about-grid {
            display: grid; grid-template-columns: 1fr 1.6fr;
            gap: 5rem; align-items: center; max-width: 1100px; margin: 0 auto;
          }
          .about-visual { display: flex; justify-content: center; }
          .about-avatar-wrap { position: relative; }
          .about-avatar {
            width: 260px; height: 260px; border-radius: 50%;
            background: linear-gradient(135deg, var(--purple), var(--purple2), var(--gold));
            display: flex; align-items: center; justify-content: center;
            position: relative;
          }
          .avatar-initials {
            font-family: 'Playfair Display', serif;
            font-size: 4rem; font-weight: 900; color: #fff;
            text-shadow: 0 0 40px rgba(0,0,0,0.5);
          }
          .avatar-ring {
            position: absolute; inset: -12px; border-radius: 50%;
            border: 2px solid rgba(245,197,24,0.3);
            animation: ringRotate 8s linear infinite;
          }
          .avatar-ring2 {
            position: absolute; inset: -24px; border-radius: 50%;
            border: 1px solid rgba(124,58,237,0.2);
            animation: ringRotate 12s linear infinite reverse;
          }
          @keyframes ringRotate { to { transform: rotate(360deg); } }
          .about-badge-card {
            position: absolute; bottom: -20px; right: -20px;
            background: var(--bg3); border: 1px solid var(--border);
            border-radius: 12px; padding: 0.9rem 1.1rem;
            display: flex; align-items: center; gap: 10px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.4);
            backdrop-filter: blur(10px);
          }
          .badge-icon { font-size: 1.6rem; }
          .badge-title { font-size: 0.85rem; font-weight: 700; color: var(--text); }
          .badge-sub { font-size: 0.7rem; color: var(--text2); }
          .about-content .section-tag { display: block; margin-bottom: 0.5rem; }
          .about-content .section-title { text-align: left; margin-bottom: 1.5rem; }
          .about-text { color: var(--text2); margin-bottom: 1rem; line-height: 1.8; }
          .about-text strong { color: var(--text); }
          .about-strengths { margin: 2rem 0; display: flex; flex-direction: column; gap: 1rem; }
          .strength-item {
            display: flex; gap: 1rem; align-items: flex-start;
            background: var(--card); border: 1px solid var(--border);
            border-radius: 12px; padding: 1rem 1.25rem;
            transition: all 0.3s;
          }
          .strength-item:hover { border-color: rgba(245,197,24,0.2); transform: translateX(4px); }
          .strength-icon { font-size: 1.3rem; flex-shrink: 0; margin-top: 2px; }
          .strength-item h4 { font-size: 0.9rem; font-weight: 700; margin-bottom: 0.25rem; }
          .strength-item p { font-size: 0.82rem; color: var(--text2); }
          .tools-title { font-size: 0.85rem; font-weight: 700; color: var(--text2); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.75rem; }
          .tools-grid { display: flex; flex-wrap: wrap; gap: 0.5rem; }
          .tool-item {
            display: flex; align-items: center; gap: 6px;
            background: var(--card); border: 1px solid var(--border);
            border-radius: 8px; padding: 0.4rem 0.85rem;
            font-size: 0.82rem; font-weight: 500;
            transition: all 0.3s;
          }
          .tool-item:hover { border-color: var(--purple2); color: var(--purple2); }

          /* ===== SERVICES ===== */
          .services-section { background: var(--bg2); }
          .services-grid {
            display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
            gap: 1.5rem; margin-bottom: 2rem;
          }
          .service-card {
            position: relative; background: var(--card); border: 1px solid var(--border);
            border-radius: 20px; padding: 2rem; transition: all 0.35s;
            display: flex; flex-direction: column; gap: 1rem;
          }
          .service-card:hover {
            border-color: rgba(124,58,237,0.4);
            transform: translateY(-8px);
            box-shadow: 0 25px 60px rgba(0,0,0,0.4);
          }
          .service-featured {
            border-color: rgba(245,197,24,0.3);
            background: linear-gradient(135deg, rgba(245,197,24,0.05), rgba(124,58,237,0.05));
          }
          .service-featured:hover { border-color: var(--gold); }
          .featured-badge {
            position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
            background: linear-gradient(135deg, var(--gold), var(--gold2));
            color: #000; font-size: 0.72rem; font-weight: 800;
            padding: 4px 14px; border-radius: 50px; white-space: nowrap;
            letter-spacing: 0.05em; text-transform: uppercase;
          }
          .service-icon-wrap { margin-bottom: 0.5rem; }
          .service-icon { font-size: 2.5rem; }
          .service-card h3 { font-size: 1.2rem; font-weight: 800; }
          .service-card p { font-size: 0.85rem; color: var(--text2); line-height: 1.7; }
          .service-list { list-style: none; display: flex; flex-direction: column; gap: 0.4rem; }
          .service-list li {
            font-size: 0.82rem; color: var(--text2);
            display: flex; align-items: center; gap: 8px;
          }
          .service-list li::before {
            content: '✓'; color: var(--gold); font-weight: 700; flex-shrink: 0;
          }
          .service-price { margin-top: auto; display: flex; align-items: baseline; gap: 4px; }
          .price-from { font-size: 0.78rem; color: var(--text2); }
          .price-val { font-size: 1.6rem; font-weight: 900; color: var(--gold); }
          .price-per { font-size: 0.78rem; color: var(--text2); }
          .service-btn {
            display: block; text-align: center;
            background: transparent; border: 1px solid var(--border);
            color: var(--text); padding: 0.65rem;
            border-radius: 10px; text-decoration: none;
            font-weight: 600; font-size: 0.88rem;
            transition: all 0.3s;
          }
          .service-featured .service-btn {
            background: linear-gradient(135deg, var(--gold), var(--gold2));
            border-color: transparent; color: #000;
          }
          .service-btn:hover {
            background: linear-gradient(135deg, var(--purple), var(--purple2));
            border-color: transparent; color: #fff;
          }
          .service-featured .service-btn:hover {
            background: linear-gradient(135deg, var(--purple), var(--purple2));
            color: #fff;
          }
          .services-note {
            text-align: center; padding: 1.5rem;
            background: var(--card); border: 1px solid var(--border);
            border-radius: 12px; font-size: 0.9rem; color: var(--text2);
          }
          .services-note a { color: var(--gold); text-decoration: none; font-weight: 600; }

          /* ===== CONTACT ===== */
          .contact-section { background: var(--bg); }
          .contact-grid {
            display: grid; grid-template-columns: 1fr 1.4fr;
            gap: 4rem; align-items: start; max-width: 1100px; margin: 0 auto;
          }
          .contact-info h3 { font-size: 1.5rem; font-weight: 800; margin-bottom: 1rem; }
          .contact-intro { color: var(--text2); line-height: 1.8; margin-bottom: 2rem; font-size: 0.9rem; }
          .contact-links { display: flex; flex-direction: column; gap: 1rem; }
          .contact-item {
            display: flex; align-items: center; gap: 1rem;
            background: var(--card); border: 1px solid var(--border);
            border-radius: 12px; padding: 1rem 1.25rem;
            text-decoration: none; transition: all 0.3s;
          }
          .contact-item:hover {
            border-color: rgba(245,197,24,0.3);
            transform: translateX(6px);
          }
          .contact-item-icon { font-size: 1.4rem; flex-shrink: 0; }
          .contact-item-label { font-size: 0.72rem; color: var(--text2); font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em; }
          .contact-item-val { font-size: 0.9rem; font-weight: 600; color: var(--text); }
          .contact-form-wrap {
            background: var(--card); border: 1px solid var(--border);
            border-radius: 20px; padding: 2rem;
          }
          .contact-form { display: flex; flex-direction: column; gap: 1.25rem; }
          .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
          .form-group { display: flex; flex-direction: column; gap: 0.4rem; }
          .form-group label { font-size: 0.8rem; font-weight: 600; color: var(--text2); }
          .form-group input, .form-group select, .form-group textarea {
            background: var(--bg3); border: 1px solid var(--border);
            color: var(--text); border-radius: 10px; padding: 0.75rem 1rem;
            font-size: 0.9rem; font-family: inherit;
            transition: border-color 0.3s; outline: none; resize: vertical;
          }
          .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
            border-color: var(--purple2);
            box-shadow: 0 0 0 3px rgba(124,58,237,0.15);
          }
          .form-group select option { background: var(--bg3); }
          .form-submit {
            display: flex; align-items: center; justify-content: center; gap: 10px;
            background: linear-gradient(135deg, var(--gold), var(--gold2));
            color: #000; border: none; padding: 0.9rem 2rem;
            border-radius: 12px; font-weight: 800; font-size: 0.95rem;
            cursor: pointer; font-family: inherit; transition: all 0.3s;
          }
          .form-submit:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(245,197,24,0.35); }
          .form-success {
            display: none; text-align: center; padding: 1rem;
            background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.3);
            border-radius: 10px; font-size: 0.9rem; color: #34d399;
          }
          .form-success.show { display: block; }

          /* ===== FOOTER ===== */
          .footer {
            background: var(--bg2); border-top: 1px solid var(--border);
            padding: 3rem 5% 2rem;
          }
          .footer-inner { text-align: center; display: flex; flex-direction: column; gap: 1.5rem; align-items: center; }
          .footer-logo {
            font-family: 'Playfair Display', serif;
            font-size: 2rem; font-weight: 900;
            background: linear-gradient(135deg, var(--gold), var(--purple2));
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          }
          .footer-brand p { font-size: 0.9rem; color: var(--text); font-weight: 600; }
          .footer-tagline { font-size: 0.8rem; color: var(--text2); margin-top: 4px; }
          .footer-links { display: flex; gap: 2rem; flex-wrap: wrap; justify-content: center; }
          .footer-links a { color: var(--text2); text-decoration: none; font-size: 0.85rem; transition: color 0.2s; }
          .footer-links a:hover { color: var(--gold); }
          .footer-copy { font-size: 0.75rem; color: var(--text2); }

          /* ===== ANIMATIONS ===== */
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .fade-up {
            opacity: 0; transform: translateY(30px);
            transition: opacity 0.7s ease, transform 0.7s ease;
          }
          .fade-up.visible { opacity: 1; transform: translateY(0); }

          /* ===== RESPONSIVE ===== */
          @media (max-width: 900px) {
            .hero-section { flex-direction: column; text-align: center; padding-top: 130px; }
            .hero-btns { justify-content: center; }
            .hero-stats { justify-content: center; }
            .hero-visual { width: 100%; }
            .hero-card-wrap { flex-direction: row; justify-content: center; }
            .hero-card { width: auto; flex: 1; max-width: 160px; }
            .about-grid { grid-template-columns: 1fr; gap: 3rem; }
            .about-content .section-title { text-align: center; }
            .about-content .section-tag { text-align: center; }
            .contact-grid { grid-template-columns: 1fr; }
            .nav-links, .nav-cta { display: none; }
            .hamburger { display: flex; }
            .form-row { grid-template-columns: 1fr; }
          }
          @media (max-width: 600px) {
            .section { padding: 100px 5% 60px; }
            .hero-card-wrap { flex-direction: column; align-items: center; }
            .hero-card { width: 220px; max-width: 100%; }
            .services-grid, .portfolio-grid { grid-template-columns: 1fr; }
            .about-avatar { width: 200px; height: 200px; }
            .avatar-initials { font-size: 3rem; }
          }
        `}</style>
      </head>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: `
          // ===== NAVBAR SCROLL =====
          window.addEventListener('scroll', () => {
            const nav = document.getElementById('navbar');
            if (window.scrollY > 50) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
            updateActiveNav();
          });

          // ===== SCROLL TO SECTION =====
          function scrollToSection(id) {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }

          // ===== ACTIVE NAV =====
          function updateActiveNav() {
            const sections = ['home','portfolio','about','services','contact'];
            const scrollY = window.scrollY + 120;
            sections.forEach(id => {
              const el = document.getElementById(id);
              const link = document.querySelector('.nav-link[href="#'+id+'"]');
              if (el && link) {
                if (scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
                  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                  link.classList.add('active');
                }
              }
            });
          }

          // ===== MOBILE MENU =====
          function toggleMenu() {
            const m = document.getElementById('mobileMenu');
            m.classList.toggle('open');
          }

          // ===== PORTFOLIO FILTER =====
          function filterPortfolio(cat, btn) {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.portfolio-item').forEach(item => {
              if (cat === 'all' || item.dataset.cat === cat) {
                item.classList.remove('hidden');
                item.style.animation = 'fadeUp 0.4s ease both';
              } else {
                item.classList.add('hidden');
              }
            });
          }

          // ===== CONTACT FORM =====
          function handleSubmit(e) {
            e.preventDefault();
            const btn = e.target.querySelector('.form-submit');
            btn.textContent = 'Sending...';
            btn.disabled = true;
            setTimeout(() => {
              document.getElementById('formSuccess').classList.add('show');
              e.target.reset();
              btn.innerHTML = '<span>Send Message</span>';
              btn.disabled = false;
            }, 1500);
          }

          // ===== SCROLL ANIMATIONS =====
          const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('visible');
              }
            });
          }, { threshold: 0.1 });

          document.addEventListener('DOMContentLoaded', () => {
            document.querySelectorAll('.portfolio-item, .service-card, .strength-item, .contact-item, .tool-item').forEach(el => {
              el.classList.add('fade-up');
              observer.observe(el);
            });
          });

          // ===== CARD TILT =====
          document.querySelectorAll('.hero-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
              const rect = card.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              card.style.transform = 'translateX(-6px) rotateY(' + (x*10) + 'deg) rotateX(' + (-y*10) + 'deg)';
            });
            card.addEventListener('mouseleave', () => {
              card.style.transform = '';
            });
          });
        `}} />
      </body>
    </html>
  )
})
