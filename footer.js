document.addEventListener('DOMContentLoaded', function() {
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (!footerPlaceholder) return;

  // 1. Inject CSS
  const style = document.createElement('style');
  style.innerHTML = `
    .footer-section { 
      background: #050505; 
      padding: 6rem 6vw 3rem; 
      border-top: 1px solid rgba(255, 255, 255, 0.05); 
      font-family: 'Inter', sans-serif; 
      color: #fff; 
    }
    .footer-container { 
      max-width: 1400px; 
      margin: 0 auto; 
    }
    .footer-top { 
      display: grid; 
      grid-template-columns: 2fr 1fr 1fr 1.5fr; 
      gap: 4rem; 
      margin-bottom: 4rem; 
    }
    
    /* Logo Styles */
    .footer-logo { 
      display: inline-block; 
      margin-bottom: 1.5rem; 
      text-decoration: none;
    }
    .footer-logo img { 
      height: 100px; /* Logo ka size bada kar diya */
      width: auto; 
      object-fit: contain;
      max-width: 100%;
    }

    .footer-brand-desc { 
      font-size: 0.9rem; 
      color: rgba(255, 255, 255, 0.4); 
      line-height: 1.6; 
      max-width: 300px;
    }
    .footer-links-title { 
      font-family: 'Playfair Display', serif; 
      font-size: 1.1rem; 
      margin-bottom: 1.2rem; 
      color: #fff; 
    }
    .footer-links-list, .footer-contact-list { 
      list-style: none; 
      padding: 0; 
      display: flex; 
      flex-direction: column; 
      gap: 0.8rem; 
    }
    .footer-links-list a, .footer-contact-list a { 
      color: rgba(255,255,255,0.5); 
      text-decoration: none; 
      font-size: 0.9rem; 
      transition: color 0.3s; 
    }
    .footer-links-list a:hover, .footer-contact-list a:hover { 
      color: #c9a84c; 
    }
    .footer-bottom { 
      border-top: 1px solid rgba(255, 255, 255, 0.05); 
      padding-top: 2rem; 
      display: flex; 
      justify-content: space-between; 
      font-size: 0.8rem; 
      color: rgba(255,255,255,0.3); 
    }
    .footer-bottom a {
      color: inherit;
      text-decoration: none;
      transition: color 0.3s;
    }
    .footer-bottom a:hover {
      color: #c9a84c;
    }
    
    @media (max-width: 900px) { 
      .footer-top { grid-template-columns: 1fr 1fr; } 
      .footer-bottom { flex-direction: column; gap: 1rem; } 
    }
    @media (max-width: 600px) { 
      .footer-top { grid-template-columns: 1fr; } 
    }
  `;
  document.head.appendChild(style);

  // 2. Inject HTML
  footerPlaceholder.innerHTML = `
    <footer class="footer-section">
      <div class="footer-container">
        <div class="footer-top">
          <div>
            <!-- Yahan logo set kiya hai -->
            <a href="index.html" class="footer-logo">
              <img src="https://i.postimg.cc/BnYLBv0f/alwareen.png" alt="AL-WAREEN Logo">
            </a>
            <p class="footer-brand-desc">A diversified Saudi business group delivering integrated solutions across six specialized divisions.</p>
          </div>
          <div>
            <h4 class="footer-links-title">Divisions</h4>
            <ul class="footer-links-list">
              <li><a href="#">Transportation</a></li>
              <li><a href="#">Construction</a></li>
              <li><a href="#">IT Solutions</a></li>
              <li><a href="#">Logistics</a></li>
              <li><a href="#">Hospitality</a></li>
              <li><a href="#">Real Estate</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-links-title">Company</h4>
            <ul class="footer-links-list">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Why Choose Us</a></li>
              <li><a href="#">Our Impact</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-links-title">Contact</h4>
            <ul class="footer-contact-list">
              <li>Riyadh, Saudi Arabia</li>
              <li><a href="mailto:contact@al-wareen.com">contact@al-wareen.com</a></li>
              <li><a href="tel:+966112345678">+966 11 234 5678</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} AL-WAREEN Business Group. All Rights Reserved.</p>
          <div>
            <a href="#" style="margin-right: 1rem;">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `;
});
