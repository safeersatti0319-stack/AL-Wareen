(function () {
  'use strict';

  // 1. Fonts load karo
  if (!document.getElementById('aw-nav-fonts')) {
    const fontLink = document.createElement('link');
    fontLink.id = 'aw-nav-fonts';
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,600&family=Inter:wght@300;400;500;600;700&display=swap';
    document.head.appendChild(fontLink);
  }

  // 2. CSS styles
  const CSS = `
    .aw-topline { background: #050505; border-bottom: 1px solid rgba(201,168,76,0.12); padding: 0.45rem 6vw; display: flex; justify-content: space-between; align-items: center; font-family: 'Inter', sans-serif; font-size: 0.62rem; font-weight: 500; letter-spacing: 0.28em; text-transform: uppercase; color: rgba(201,168,76,0.55); }
    .aw-topline-right { color: rgba(255,255,255,0.25); letter-spacing: 0.2em; font-weight: 400; }
    .aw-navbar { position: sticky; top: 0; z-index: 1000; background: rgba(10,10,10,0.92); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); border-bottom: 1px solid rgba(201,168,76,0.15); padding: 0 6vw; font-family: 'Inter', sans-serif; transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease; }
    .aw-navbar.aw-scrolled { background: rgba(5,5,5,0.97); border-bottom-color: rgba(201,168,76,0.3); box-shadow: 0 8px 40px rgba(0,0,0,0.6); }
    .aw-nav-inner { display: flex; align-items: center; justify-content: space-between; max-width: 1440px; margin: 0 auto; height: 80px; transition: height 0.35s ease; }
    .aw-navbar.aw-scrolled .aw-nav-inner { height: 68px; }
    
    .aw-logo { display: flex; align-items: center; gap: 0.85rem; text-decoration: none; flex-shrink: 0; background: transparent !important; border: none !important; outline: none !important; -webkit-tap-highlight-color: transparent; transition: transform 0.3s ease; }
    .aw-logo:hover { transform: translateY(-1px); }
    .aw-logo img { display: block; height: 70px; width: auto; object-fit: contain; mix-blend-mode: screen; filter: brightness(1.2) contrast(1.15) saturate(1.1); background: transparent !important; border: none !important; box-shadow: none !important; transition: height 0.35s ease, filter 0.3s ease; }
    .aw-navbar.aw-scrolled .aw-logo img { height: 44px; }
    .aw-logo:hover img { filter: brightness(1.35) contrast(1.2) saturate(1.15); }
    
    .aw-nav-links { display: flex; align-items: center; gap: 0.25rem; list-style: none; margin: 0; padding: 0; }
    .aw-nav-links a { position: relative; display: inline-block; padding: 0.6rem 1rem; font-size: 0.72rem; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(255,255,255,0.68); text-decoration: none; transition: color 0.3s ease; }
    .aw-nav-links a::after { content: ''; position: absolute; bottom: 2px; left: 50%; transform: translateX(-50%) scaleX(0); width: calc(100% - 2rem); height: 1.5px; background: linear-gradient(90deg, transparent, #c9a84c, #e6c86b, #c9a84c, transparent); transform-origin: center; transition: transform 0.35s cubic-bezier(0.2,0.9,0.4,1); border-radius: 2px; }
    .aw-nav-links a:hover { color: #e6c86b; }
    .aw-nav-links a:hover::after { transform: translateX(-50%) scaleX(1); }
    .aw-nav-links a.aw-active { color: #e6c86b; }
    .aw-nav-links a.aw-active::after { transform: translateX(-50%) scaleX(1); }

    .aw-nav-actions { display: flex; align-items: center; gap: 0.9rem; flex-shrink: 0; }
    .aw-lang-btn { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 50%; border: 1px solid rgba(201,168,76,0.25); background: transparent; color: #c9a84c; font-size: 0.62rem; font-weight: 600; letter-spacing: 0.08em; cursor: pointer; transition: all 0.3s ease; font-family: inherit; }
    .aw-lang-btn:hover { background: rgba(201,168,76,0.1); border-color: rgba(201,168,76,0.6); box-shadow: 0 0 16px rgba(201,168,76,0.2); }
    
    .aw-nav-cta { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.7rem 1.5rem; background: linear-gradient(135deg, #c9a84c, #e6c86b, #b8923a); color: #0b0b0b; font-weight: 600; font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none; border-radius: 1px; position: relative; overflow: hidden; transition: transform 0.3s ease, box-shadow 0.3s ease; box-shadow: 0 2px 16px rgba(201,168,76,0.2); }
    .aw-nav-cta::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent); transition: left 0.5s ease; }
    .aw-nav-cta:hover::before { left: 100%; }
    .aw-nav-cta:hover { transform: translateY(-1px); box-shadow: 0 6px 28px rgba(201,168,76,0.4); }
    
    .aw-hamburger { display: none; flex-direction: column; justify-content: center; gap: 5px; width: 42px; height: 42px; background: transparent; border: 1px solid rgba(201,168,76,0.25); border-radius: 4px; cursor: pointer; padding: 9px; transition: border-color 0.3s ease, background 0.3s ease; }
    .aw-hamburger:hover { border-color: rgba(201,168,76,0.6); background: rgba(201,168,76,0.06); }
    .aw-hamburger i { display: block; width: 100%; height: 1.5px; background: #c9a84c; border-radius: 2px; transition: transform 0.35s cubic-bezier(0.2,0.9,0.4,1), opacity 0.25s ease; transform-origin: center; }
    .aw-hamburger.aw-active i:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
    .aw-hamburger.aw-active i:nth-child(2) { opacity: 0; transform: scaleX(0); }
    .aw-hamburger.aw-active i:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

    .aw-mobile-menu { display: none; position: fixed; inset: 0; z-index: 999; background: rgba(5,5,5,0.98); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); padding: 7rem 6vw 3rem; flex-direction: column; gap: 0.5rem; opacity: 0; pointer-events: none; transition: opacity 0.4s ease; font-family: 'Inter', sans-serif; }
    .aw-mobile-menu.aw-open { opacity: 1; pointer-events: auto; }
    .aw-mobile-menu a { display: block; padding: 1.1rem 0; font-family: 'Playfair Display', serif; font-size: 1.6rem; font-weight: 600; color: rgba(255,255,255,0.75); text-decoration: none; border-bottom: 1px solid rgba(201,168,76,0.1); transition: color 0.3s ease, padding-left 0.3s ease, opacity 0.5s ease, transform 0.5s cubic-bezier(0.2,0.9,0.4,1); opacity: 0; transform: translateY(16px); }
    .aw-mobile-menu.aw-open a { opacity: 1; transform: translateY(0); }
    .aw-mobile-menu a:hover { color: #e6c86b; padding-left: 0.5rem; }
    .aw-mobile-menu .aw-mobile-cta { margin-top: 1.5rem; border: none; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #0b0b0b; background: linear-gradient(135deg, #c9a84c, #e6c86b, #b8923a); padding: 1rem 2rem !important; text-align: center; border-radius: 1px; transition: transform 0.3s ease, box-shadow 0.3s ease; }
    .aw-mobile-menu .aw-mobile-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(201,168,76,0.4); }

    @media (max-width: 900px) {
      .aw-nav-links, .aw-nav-actions .aw-nav-cta, .aw-nav-actions .aw-lang-btn { display: none; }
      .aw-hamburger { display: flex; }
      .aw-mobile-menu { display: flex; }
      .aw-topline { font-size: 0.55rem; letter-spacing: 0.2em; }
      .aw-topline-right { display: none; }
    }
  `;

  // 3. Style tag inject karo
  if (!document.getElementById('aw-nav-style')) {
    const styleTag = document.createElement('style');
    styleTag.id = 'aw-nav-style';
    styleTag.textContent = CSS;
    document.head.appendChild(styleTag);
  }

  // 4. HTML markup
  const LOGO_URL = 'https://i.postimg.cc/BnYLBv0f/alwareen.png';
  const markup = `
    <div class="aw-topline">
      <span>Guided by Light · Built on Trust</span>
      <span class="aw-topline-right">Kingdom of Saudi Arabia</span>
    </div>
    <header class="aw-navbar" id="aw-navbar">
      <div class="aw-nav-inner">
        <a class="aw-logo" href="index.html">
          <img src="${LOGO_URL}" alt="AL-WAREEN official logo">
        </a>
        <nav>
          <ul class="aw-nav-links">
            <li><a href="index.html" class="aw-active">Home</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="industries.html">Industries</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </nav>
        <div class="aw-nav-actions">
          <button class="aw-lang-btn" aria-label="Switch language">AR</button>
          <a class="aw-nav-cta" href="mailto:ceo@alwareen.com">Get in Touch <span class="aw-arrow">↗</span></a>
          <button class="aw-hamburger" id="aw-hamburger" aria-label="Open menu" aria-expanded="false">
            <i></i><i></i><i></i>
          </button>
        </div>
      </div>
    </header>
    <div class="aw-mobile-menu" id="aw-mobile-menu">
      <a href="index.html">Home</a>
      <a href="about.html">About</a>
      <a href="services.html">Services</a>
      <a href="industries.html">Industries</a>
      <a href="contact.html">Contact</a>
      <a href="mailto:ceo@alwareen.com" class="aw-mobile-cta">Get in Touch ↗</a>
    </div>
  `;

  // 5. Body ke shuru mein inject karo
  const insertNavbar = () => {
    if (document.getElementById('aw-navbar')) return;
    const wrapper = document.createElement('div');
    wrapper.id = 'aw-navbar-root';
    wrapper.innerHTML = markup;
    document.body.insertBefore(wrapper, document.body.firstChild);

    // Scroll effect
    const navbar = document.getElementById('aw-navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('aw-scrolled', window.scrollY > 20);
    }, { passive: true });

    // Mobile menu logic
    const hamburger = document.getElementById('aw-hamburger');
    const mobileMenu = document.getElementById('aw-mobile-menu');
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        const isOpen = hamburger.classList.toggle('aw-active');
        mobileMenu.classList.toggle('aw-open', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });
      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('aw-active');
          mobileMenu.classList.remove('aw-open');
          document.body.style.overflow = '';
        });
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertNavbar);
  } else {
    insertNavbar();
  }
})();
