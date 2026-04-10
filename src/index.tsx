import { Hono } from 'hono'
import { renderer } from './renderer'

const app = new Hono()

app.use(renderer)

app.get('/', (c) => {
  return c.render(
    <div id="app">
      {/* ===== NAVBAR ===== */}
      <nav id="navbar">
        <div class="nav-logo">AMO</div>
        <div class="nav-links">
          <a href="#home" class="nav-link active" onclick="scrollToSection('home')">Home</a>
          <a href="#portfolio" class="nav-link" onclick="scrollToSection('portfolio')">Portfolio</a>
          <a href="#about" class="nav-link" onclick="scrollToSection('about')">About</a>
          <a href="#services" class="nav-link" onclick="scrollToSection('services')">Services</a>
          <a href="#contact" class="nav-link" onclick="scrollToSection('contact')">Contact</a>
        </div>
        <a href="#contact" class="nav-cta" onclick="scrollToSection('contact')">Hire Me</a>
        <button class="hamburger" id="hamburger" onclick="toggleMenu()">
          <span></span><span></span><span></span>
        </button>
      </nav>

      {/* ===== MOBILE MENU ===== */}
      <div class="mobile-menu" id="mobileMenu">
        <a href="#home" onclick="scrollToSection('home'); toggleMenu()">Home</a>
        <a href="#portfolio" onclick="scrollToSection('portfolio'); toggleMenu()">Portfolio</a>
        <a href="#about" onclick="scrollToSection('about'); toggleMenu()">About</a>
        <a href="#services" onclick="scrollToSection('services'); toggleMenu()">Services</a>
        <a href="#contact" onclick="scrollToSection('contact'); toggleMenu()">Contact</a>
      </div>

      {/* ===== HOME SECTION ===== */}
      <section id="home" class="section hero-section">
        <div class="hero-bg">
          <div class="hero-orb orb1"></div>
          <div class="hero-orb orb2"></div>
          <div class="hero-orb orb3"></div>
          <div class="grid-overlay"></div>
        </div>
        <div class="hero-content">
          <div class="hero-badge">✦ Available for Projects</div>
          <h1 class="hero-title">
            <span class="hero-line1">3D Animator &</span>
            <span class="hero-line2">Video Editor</span>
            <span class="hero-line3">Crafting <em>Cinematic</em> Visuals</span>
          </h1>
          <p class="hero-sub">
            I'm <strong>Ademuwagun Michael Oluwamuyiwa</strong> — a Nigerian creative bringing stories to life 
            through breathtaking 3D animation, precision video editing, and immersive visual effects.
          </p>
          <div class="hero-stats">
            <div class="stat">
              <span class="stat-num">50+</span>
              <span class="stat-label">Projects Done</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-num">5+</span>
              <span class="stat-label">Years Experience</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-num">30+</span>
              <span class="stat-label">Happy Clients</span>
            </div>
          </div>
          <div class="hero-btns">
            <a class="btn-primary" href="#portfolio" onclick="scrollToSection('portfolio')">
              <span>View My Work</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a class="btn-secondary" href="#contact" onclick="scrollToSection('contact')">Hire Me</a>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-card-wrap">
            <div class="hero-card">
              <div class="card-glow"></div>
              <div class="card-icon-wrap">
                <div class="card-icon">🎬</div>
              </div>
              <p class="card-label">3D Animation</p>
            </div>
            <div class="hero-card">
              <div class="card-glow"></div>
              <div class="card-icon-wrap">
                <div class="card-icon">🎥</div>
              </div>
              <p class="card-label">Video Editing</p>
            </div>
            <div class="hero-card">
              <div class="card-glow"></div>
              <div class="card-icon-wrap">
                <div class="card-icon">✨</div>
              </div>
              <p class="card-label">VFX & Motion</p>
            </div>
          </div>
          <div class="scroll-indicator">
            <div class="scroll-dot"></div>
            <span>Scroll to explore</span>
          </div>
        </div>
      </section>

      {/* ===== PORTFOLIO SECTION ===== */}
      <section id="portfolio" class="section portfolio-section">
        <div class="section-header">
          <span class="section-tag">✦ My Work</span>
          <h2 class="section-title">Selected <em>Projects</em></h2>
          <p class="section-sub">A curated showcase of my best creative work — where storytelling meets technical mastery.</p>
        </div>

        <div class="portfolio-tabs">
          <button class="tab-btn active" onclick="filterPortfolio('all', this)">All</button>
          <button class="tab-btn" onclick="filterPortfolio('animation', this)">🎬 Animation</button>
          <button class="tab-btn" onclick="filterPortfolio('video', this)">🎥 Video Editing</button>
          <button class="tab-btn" onclick="filterPortfolio('vfx', this)">✨ VFX & Motion</button>
        </div>

        <div class="portfolio-grid" id="portfolioGrid">

          <div class="portfolio-item" data-cat="animation">
            <div class="portfolio-thumb animation-thumb">
              <div class="thumb-overlay">
                <div class="thumb-play">▶</div>
              </div>
              <div class="thumb-label">3D Animation</div>
            </div>
            <div class="portfolio-info">
              <h3>Character Cinematic Reel</h3>
              <p>Full 3D character animation with realistic cloth simulation and facial rigging. Showcases dynamic storytelling through movement.</p>
              <div class="portfolio-tools">
                <span class="tool-tag">Blender</span>
                <span class="tool-tag">After Effects</span>
              </div>
            </div>
          </div>

          <div class="portfolio-item" data-cat="video">
            <div class="portfolio-thumb video-thumb">
              <div class="thumb-overlay">
                <div class="thumb-play">▶</div>
              </div>
              <div class="thumb-label">Video Editing</div>
            </div>
            <div class="portfolio-info">
              <h3>Brand Commercial Edit</h3>
              <p>High-energy product commercial with cinematic color grading, sound design, and dynamic cut transitions for social media.</p>
              <div class="portfolio-tools">
                <span class="tool-tag">Premiere Pro</span>
                <span class="tool-tag">DaVinci Resolve</span>
              </div>
            </div>
          </div>

          <div class="portfolio-item" data-cat="vfx">
            <div class="portfolio-thumb vfx-thumb">
              <div class="thumb-overlay">
                <div class="thumb-play">▶</div>
              </div>
              <div class="thumb-label">VFX</div>
            </div>
            <div class="portfolio-info">
              <h3>Particle & Fire VFX</h3>
              <p>Photo-realistic fire, smoke, and particle simulations composited seamlessly into live footage for a cinematic short film.</p>
              <div class="portfolio-tools">
                <span class="tool-tag">Blender</span>
                <span class="tool-tag">After Effects</span>
                <span class="tool-tag">Nuke</span>
              </div>
            </div>
          </div>

          <div class="portfolio-item" data-cat="animation">
            <div class="portfolio-thumb animation-thumb2">
              <div class="thumb-overlay">
                <div class="thumb-play">▶</div>
              </div>
              <div class="thumb-label">3D Product</div>
            </div>
            <div class="portfolio-info">
              <h3>Product Visualization</h3>
              <p>Photorealistic 3D product render and animation for a tech brand — showcasing material detail, lighting, and camera work.</p>
              <div class="portfolio-tools">
                <span class="tool-tag">Blender</span>
                <span class="tool-tag">Cycles Renderer</span>
              </div>
            </div>
          </div>

          <div class="portfolio-item" data-cat="video">
            <div class="portfolio-thumb video-thumb2">
              <div class="thumb-overlay">
                <div class="thumb-play">▶</div>
              </div>
              <div class="thumb-label">YouTube</div>
            </div>
            <div class="portfolio-info">
              <h3>YouTube Long-Form Edit</h3>
              <p>Engaging long-form YouTube video with animated subtitles, B-roll integration, sound effects, and retention-optimized pacing.</p>
              <div class="portfolio-tools">
                <span class="tool-tag">Premiere Pro</span>
                <span class="tool-tag">After Effects</span>
              </div>
            </div>
          </div>

          <div class="portfolio-item" data-cat="vfx">
            <div class="portfolio-thumb vfx-thumb2">
              <div class="thumb-overlay">
                <div class="thumb-play">▶</div>
              </div>
              <div class="thumb-label">Motion Graphics</div>
            </div>
            <div class="portfolio-info">
              <h3>Animated Motion Identity</h3>
              <p>Full brand motion identity — animated logo, lower thirds, transitions, and title cards for a content creator.</p>
              <div class="portfolio-tools">
                <span class="tool-tag">After Effects</span>
                <span class="tool-tag">Motion Bro</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section id="about" class="section about-section">
        <div class="about-grid">
          <div class="about-visual">
            <div class="about-avatar-wrap">
              <div class="about-avatar">
                <div class="avatar-initials">AMO</div>
                <div class="avatar-ring"></div>
                <div class="avatar-ring2"></div>
              </div>
              <div class="about-badge-card">
                <span class="badge-icon">🏆</span>
                <div>
                  <p class="badge-title">Top-Rated Creator</p>
                  <p class="badge-sub">Nigeria's Creative Scene</p>
                </div>
              </div>
            </div>
          </div>
          <div class="about-content">
            <span class="section-tag">✦ About Me</span>
            <h2 class="section-title">The Story <em>Behind</em> the Visuals</h2>
            <p class="about-text">
              I'm <strong>Ademuwagun Michael Oluwamuyiwa</strong> — a passionate 3D animator, video editor, 
              and visual storyteller based in Nigeria. My journey started with a deep love for games and 
              animation, which led me to master the art of bringing imagination to life.
            </p>
            <p class="about-text">
              With a background in game design and cinematic animation, I blend technical precision with 
              artistic vision. Every frame I create tells a story — whether it's a product commercial, 
              a character animation, or a jaw-dropping VFX sequence.
            </p>
            <div class="about-strengths">
              <div class="strength-item">
                <div class="strength-icon">🎯</div>
                <div>
                  <h4>Cinematic Storytelling</h4>
                  <p>Every project is crafted with narrative purpose and visual impact.</p>
                </div>
              </div>
              <div class="strength-item">
                <div class="strength-icon">💡</div>
                <div>
                  <h4>Realism & Detail</h4>
                  <p>Photorealistic renders and animations that blur the line between real and CGI.</p>
                </div>
              </div>
              <div class="strength-item">
                <div class="strength-icon">⚡</div>
                <div>
                  <h4>Fast Turnaround</h4>
                  <p>Professional delivery with clear timelines and client communication.</p>
                </div>
              </div>
            </div>
            <div class="tools-section">
              <h4 class="tools-title">Tools & Software</h4>
              <div class="tools-grid">
                <div class="tool-item"><span class="tool-ico">🔵</span>Blender</div>
                <div class="tool-item"><span class="tool-ico">🔴</span>After Effects</div>
                <div class="tool-item"><span class="tool-ico">🟣</span>Premiere Pro</div>
                <div class="tool-item"><span class="tool-ico">⚫</span>DaVinci Resolve</div>
                <div class="tool-item"><span class="tool-ico">🟠</span>Cinema 4D</div>
                <div class="tool-item"><span class="tool-ico">🟢</span>Nuke</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section id="services" class="section services-section">
        <div class="section-header">
          <span class="section-tag">✦ What I Offer</span>
          <h2 class="section-title">Services <em>Built</em> to Perform</h2>
          <p class="section-sub">Professional creative services designed to elevate your brand and captivate your audience.</p>
        </div>

        <div class="services-grid">
          <div class="service-card">
            <div class="service-icon-wrap">
              <div class="service-icon">🎥</div>
            </div>
            <h3>Video Editing</h3>
            <p>Professional video editing for ads, social media content, YouTube channels, and brand films. Includes color grading, sound design, and motion text.</p>
            <ul class="service-list">
              <li>Social Media Reels & Ads</li>
              <li>YouTube Long-Form Videos</li>
              <li>Brand Commercials</li>
              <li>Color Grading & Sound</li>
            </ul>
            <div class="service-price">
              <span class="price-from">From</span>
              <span class="price-val">₦25,000</span>
              <span class="price-per">/ project</span>
            </div>
            <a class="service-btn" href="#contact" onclick="scrollToSection('contact')">Get Quote</a>
          </div>

          <div class="service-card service-featured">
            <div class="featured-badge">Most Popular</div>
            <div class="service-icon-wrap">
              <div class="service-icon">🎬</div>
            </div>
            <h3>3D Animation</h3>
            <p>Cinematic 3D animations for product showcases, character storytelling, explainer videos, and architectural visualization.</p>
            <ul class="service-list">
              <li>Product 3D Animation</li>
              <li>Character Animation</li>
              <li>Explainer Videos</li>
              <li>Architectural Walkthrough</li>
            </ul>
            <div class="service-price">
              <span class="price-from">From</span>
              <span class="price-val">₦80,000</span>
              <span class="price-per">/ project</span>
            </div>
            <a class="service-btn" href="#contact" onclick="scrollToSection('contact')">Get Quote</a>
          </div>

          <div class="service-card">
            <div class="service-icon-wrap">
              <div class="service-icon">✨</div>
            </div>
            <h3>VFX & Motion Graphics</h3>
            <p>Eye-catching visual effects and motion graphics that make your content unforgettable — from particle effects to full brand animations.</p>
            <ul class="service-list">
              <li>Particle & Fire Effects</li>
              <li>Animated Logo & Intros</li>
              <li>Lower Thirds & Titles</li>
              <li>Compositing & Green Screen</li>
            </ul>
            <div class="service-price">
              <span class="price-from">From</span>
              <span class="price-val">₦40,000</span>
              <span class="price-per">/ project</span>
            </div>
            <a class="service-btn" href="#contact" onclick="scrollToSection('contact')">Get Quote</a>
          </div>
        </div>

        <div class="services-note">
          <p>💬 Not sure which service fits? <a href="#contact" onclick="scrollToSection('contact')">Let's talk</a> — all prices are negotiable based on project scope.</p>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section id="contact" class="section contact-section">
        <div class="section-header">
          <span class="section-tag">✦ Let's Connect</span>
          <h2 class="section-title">Ready to Create <em>Something</em> Amazing?</h2>
          <p class="section-sub">Whether you have a brief or just an idea — reach out and let's bring your vision to life.</p>
        </div>

        <div class="contact-grid">
          <div class="contact-info">
            <h3>Get In Touch</h3>
            <p class="contact-intro">I'm currently available for freelance projects, collaborations, and full-time opportunities. Let's create something cinematic.</p>

            <div class="contact-links">
              <a class="contact-item" href="mailto:michael@koko.com">
                <div class="contact-item-icon">📧</div>
                <div>
                  <p class="contact-item-label">Email</p>
                  <p class="contact-item-val">michael@koko.com</p>
                </div>
              </a>
              <a class="contact-item" href="https://wa.me/2348000000000" target="_blank">
                <div class="contact-item-icon">💬</div>
                <div>
                  <p class="contact-item-label">WhatsApp</p>
                  <p class="contact-item-val">+234 800 000 0000</p>
                </div>
              </a>
              <a class="contact-item" href="https://instagram.com/" target="_blank">
                <div class="contact-item-icon">📸</div>
                <div>
                  <p class="contact-item-label">Instagram</p>
                  <p class="contact-item-val">@ademuwagun.michael</p>
                </div>
              </a>
              <a class="contact-item" href="https://tiktok.com/" target="_blank">
                <div class="contact-item-icon">🎵</div>
                <div>
                  <p class="contact-item-label">TikTok</p>
                  <p class="contact-item-val">@ademuwagun.michael</p>
                </div>
              </a>
            </div>
          </div>

          <div class="contact-form-wrap">
            <form class="contact-form" id="contactForm" onsubmit="handleSubmit(event)">
              <div class="form-row">
                <div class="form-group">
                  <label>Your Name</label>
                  <input type="text" placeholder="John Doe" required />
                </div>
                <div class="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="john@email.com" required />
                </div>
              </div>
              <div class="form-group">
                <label>Service Needed</label>
                <select>
                  <option value="">Select a service...</option>
                  <option>Video Editing</option>
                  <option>3D Animation</option>
                  <option>VFX & Motion Graphics</option>
                  <option>Other / Collaboration</option>
                </select>
              </div>
              <div class="form-group">
                <label>Project Details</label>
                <textarea placeholder="Tell me about your project, timeline, and budget..." rows={5}></textarea>
              </div>
              <button type="submit" class="form-submit">
                <span>Send Message</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
              </button>
              <div class="form-success" id="formSuccess">
                ✅ Message sent! I'll get back to you within 24 hours.
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer class="footer">
        <div class="footer-inner">
          <div class="footer-brand">
            <div class="footer-logo">AMO</div>
            <p>Ademuwagun Michael Oluwamuyiwa</p>
            <p class="footer-tagline">3D Animator · Video Editor · Visual Storyteller</p>
          </div>
          <div class="footer-links">
            <a href="#home" onclick="scrollToSection('home')">Home</a>
            <a href="#portfolio" onclick="scrollToSection('portfolio')">Portfolio</a>
            <a href="#about" onclick="scrollToSection('about')">About</a>
            <a href="#services" onclick="scrollToSection('services')">Services</a>
            <a href="#contact" onclick="scrollToSection('contact')">Contact</a>
          </div>
          <p class="footer-copy">© 2025 Ademuwagun Michael Oluwamuyiwa · koko.com · All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
})

export default app
