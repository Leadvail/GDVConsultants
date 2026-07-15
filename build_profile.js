const fs = require('fs');

const hubHtml = fs.readFileSync('hub.html', 'utf8');

const headerEndIndex = hubHtml.indexOf('<!-- HERO SHOWCASE -->');
const footerStartIndex = hubHtml.indexOf('<!-- FOOTER -->');

const header = hubHtml.substring(0, headerEndIndex);
let footer = hubHtml.substring(footerStartIndex);

// Remove the default contact modal script since we add a custom one for Andy
footer = footer.replace(/<script>[\s\S]*?<\/script>/, '');

const content = `
<section class="profile-section">
  <div class="container">
    <div class="profile-grid">
      <!-- Sidebar -->
      <aside class="profile-sidebar">
        <div class="profile-image-wrap">
          <img src="images/partner3_headshot.png" alt="Andy Vaillant" width="400" height="400" style="width:100%; height:auto;">
        </div>
        <div class="qualifications-card">
          <h3>Qualifications</h3>
          <div class="qual-item">
            <svg class="qual-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
            <div>
              <strong>Level 5 Coaching Apprenticeship</strong> – Distinction
            </div>
          </div>
          <div class="qual-item">
            <svg class="qual-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            <div>
              <strong>Accredited Bodies</strong> – Association for Coaching Member
            </div>
          </div>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="profile-content">
        <h1>Andy Vaillant</h1>
        <div class="profile-role">Executive Coach</div>
        <div class="profile-bio">
          <p>It is a bit of a challenge to sum up a career that spans both the heat of emergency operations and the quiet, reflective space of executive coaching, but I think the link between them is actually quite simple: <span class="highlight-text">it is all about how people think when the pressure is on.</span></p>
          <p>I have spent my career at the sharp end of incident command, training and assessing the leaders who have to make life-altering decisions in seconds. When you are operating in those high-stakes environments, you quickly realise that technical skill only gets you so far. The real difference-maker is human factors—the way our brains handle stress, the biases that creep into our judgement, and the way we communicate when everything is on the line. Through my work developing the Officer Development Programme and my transition into Level 5 coaching, I have found that the challenges faced by senior executives are remarkably similar to those faced by incident commanders. The "incidents" might look different—perhaps a boardroom crisis rather than a physical one—but the need for clarity, critical decision-making, and self-awareness remains the same.</p>
          <div class="profile-quote">
            "My approach to coaching isn't about giving you a textbook answer. It is about using my background in critical decision-making and human behaviours to help you unpick your own processes."
          </div>
          <p>I am interested in how you lead when you're uncomfortable, how you progress others, and how you build a resilient mindset that holds up under scrutiny.</p>
          <p><strong>To be honest, I think true leadership development happens in that space between knowing what to do and actually being able to do it when it matters most. I am here to help you navigate that gap.</strong></p>
        </div>
        <div class="profile-cta">
          <button class="btn btn-amber" id="chemistry-btn">Book Chemistry Call with Andy</button>
        </div>
      </main>
    </div>
  </div>
</section>

<!-- Bespoke Modal for Chemistry Call -->
<div class="modal-overlay" id="chemistry-modal" hidden aria-hidden="true">
  <div class="modal-card">
    <button class="modal-close" id="chemistry-modal-close" aria-label="Close modal">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>
    <div class="modal-header">
      <h2>Book a Chemistry Call with Andy</h2>
      <p>Let's discuss your leadership development needs and see if my coaching approach is the right fit.</p>
    </div>
    <form class="contact-form" name="andy-chemistry-call" method="POST" data-netlify="true">
      <input type="hidden" name="form-name" value="andy-chemistry-call" />
      <div class="form-group">
        <label for="chem-name">Full Name <span class="required">*</span></label>
        <input type="text" id="chem-name" name="full-name" required placeholder="Jane Doe" />
      </div>
      <div class="form-group">
        <label for="chem-email">Email Address <span class="required">*</span></label>
        <input type="email" id="chem-email" name="email" required placeholder="jane@company.com" />
      </div>
      <div class="form-group">
        <label for="chem-org">Organisation</label>
        <input type="text" id="chem-org" name="organisation" placeholder="Company Name" />
      </div>
      <div class="form-group">
        <label for="chem-message">What are your primary goals for this call? <span class="required">*</span></label>
        <textarea id="chem-message" name="message" rows="4" required placeholder="Tell me a bit about what you're looking to achieve..."></textarea>
      </div>
      <button type="submit" class="btn btn-teal form-submit-btn">Request Call</button>
    </form>
  </div>
</div>

<script>
  const chemBtn = document.getElementById('chemistry-btn');
  const chemModal = document.getElementById('chemistry-modal');
  const chemClose = document.getElementById('chemistry-modal-close');

  if (chemBtn && chemModal) {
    chemBtn.addEventListener('click', () => {
      chemModal.hidden = false;
      chemModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  }

  function closeChemModal() {
    chemModal.hidden = true;
    chemModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (chemClose) chemClose.addEventListener('click', closeChemModal);
  window.addEventListener('click', (e) => {
    if (e.target === chemModal) closeChemModal();
  });
</script>

`;

// Fix title
let finalHtml = header.replace('<title>HUB | GDV Consultants</title>', '<title>Andy Vaillant | GDV Consultants</title>');

// We also need to add back the navigation logic that was in the footer (the mobile hamburger logic)
// I'll grab it from index.html instead of completely stripping script
const indexHtml = fs.readFileSync('index.html', 'utf8');
const navScriptMatch = indexHtml.match(/(<script>[\s\S]*?const navHamburger[\s\S]*?<\/script>)/);
let navScript = '';
if (navScriptMatch) {
  // Extract just the hamburger and modal logic that's universal
  navScript = `<script>
    const navHamburger = document.getElementById('nav-hamburger');
    const navLinksList = document.getElementById('nav-links');
    if (navHamburger && navLinksList) {
      navHamburger.addEventListener('click', () => {
        const isExpanded = navHamburger.getAttribute('aria-expanded') === 'true';
        navHamburger.setAttribute('aria-expanded', !isExpanded);
        navLinksList.classList.toggle('open');
      });
    }

    const headerEl = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) headerEl.classList.add('scrolled');
      else headerEl.classList.remove('scrolled');
    });
  </script>`;
}

finalHtml += content + footer + navScript;

fs.writeFileSync('profile-andy.html', finalHtml);
console.log('Created profile-andy.html');
