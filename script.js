/* ==========================================================================
   Interactive Behavior — Theme Toggle, Project Case Studies, Pub Filters
   ========================================================================== */

(function () {
  // 1. Theme Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('dkp-theme');
  if (savedTheme === 'dark') {
    root.setAttribute('data-theme', 'dark');
  }
  const updateThemeIcon = () => {
    if (!themeBtn) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = isDark ? '☀' : '☾';
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  };
  updateThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      if (next === 'dark') {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme');
      }
      localStorage.setItem('dkp-theme', next);
      updateThemeIcon();
    });
  }

  // 2. Mobile Navigation Toggle
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // 3. Project Category Filter
  const projectBtns = document.querySelectorAll('[data-project-filter]');
  const projectCards = document.querySelectorAll('.project-card');
  projectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      projectBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-project-filter');
      projectCards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        card.style.display = cat === 'all' || cats.includes(cat) ? 'flex' : 'none';
      });
    });
  });

  // 4. Case Study Modal Data & Handlers
  const caseStudies = {
    cavitation: {
      title: 'Cavitation-Induced Droplet Breakage (VOF-DNS)',
      badge: 'Multiphase CFD · Doctoral & Postdoctoral Research',
      images: [
        { src: 'assets/img/cavitation-vof.jpg', alt: 'Boundary condition, mesh, pressure and velocity contours showing droplet deformation near collapsing cavities' }
      ],
      narrative:
        'Under intense fluid acceleration inside fuel injectors, pumps, and cavitating reactors, vapor cavities form and violently implode—generating shockwaves and micro-jets exceeding 100 m/s. Using OpenFOAM (compressibleMultiphaseInterFoam) with microsecond adaptive timestepping and 0.25 µm interface resolution, this work resolved cavity collapse, pressure impulse spikes up to 60 MPa, droplet stretching, ligament formation, and secondary breakup.',
      specs: [
        ['Solver / Framework', 'OpenFOAM (compressibleMultiphaseInterFoam), VOF-DNS'],
        ['Mesh Size & Resolution', '4 million cells · 0.25 µm minimum cell size'],
        ['Courant Number & Step', 'Co = 0.05 · Adaptive microsecond timestep'],
        ['Peak Collapse Pressure', '60 MPa localized pressure spike'],
        ['Verification (GCI / Richardson)', 'GCI = 1.2% · Richardson Extrapolation = 4%'],
        ['Published Impact', 'Ultrasonics Sonochemistry (2025), Physics of Fluids (2025), ACS Omega (2026)']
      ],
      outcomes: [
        'Derived the first cavitation-specific droplet breakage frequency closure linking micro-scale collapse to device-scale prediction.',
        'Developed reduced-order breakage models 10–100× faster than full CFD/PBM with experimental validation R² > 0.9.',
        'Executed large-scale production runs on ICHEC (Ireland) and MeluXina EuroHPC (Luxembourg) up to 128 cores per case.'
      ]
    },
    bluffbody: {
      title: 'Submerged Bluff Body Hydrodynamics & Impact (3D IDDES)',
      badge: 'Hydrodynamics · Turbulence Modeling (M.Sc. / Marine)',
      images: [
        { src: 'assets/img/sphere-dns.png', alt: '3D CFD visualization of flow structures and pressure zones around a moving bluff body in water' }
      ],
      narrative:
        'Submerged devices and underwater payloads face intense hydrodynamic resistance, vortex shedding, stagnation zones, and cavitation inception. A full 3D Digital Twin using the SST k–ω IDDES framework mapped internal and external flow structures across bounded and unbounded water domains, cutting physical trial-and-error iterations by 25%.',
      specs: [
        ['Turbulence Framework', '3D SST k–ω IDDES (Improved Delayed Detached Eddy Simulation)'],
        ['Mesh & Time Step', '4.5 million cells · 1 µs transient step'],
        ['Maximum Velocity', '15 m/s'],
        ['Verification (GCI / Richardson)', 'GCI = 1.5% · Richardson Extrapolation = 2%'],
        ['Published Output', 'Physics of Fluids (2022), J. Offshore Mech. Arctic Eng. (2022)']
      ],
      outcomes: [
        'Identified vortex shedding, stagnation pockets, and low-pressure zones susceptible to cavitation inception.',
        'Quantified residence time distribution and correlated simulation trends directly with experimental benchmarks.',
        'Cut prototype trial-and-error design cycles by 25%.'
      ]
    },
    blower: {
      title: 'HVAC Air Blower Simulation & Flow Optimization',
      badge: 'Rotating Machinery CFD · Industrial Consultancy',
      images: [
        { src: 'assets/img/blower-cfd.jpg', alt: 'Velocity contours showing improved discharge uniformity in HVAC blower' },
        { src: 'assets/img/mesh-vof.png', alt: 'Polyhedral mesh refinement in thin clearances and rotating interfaces' }
      ],
      narrative:
        'Inefficient HVAC blowers suffer from internal flow recirculation, dead zones, pressure losses, and acoustic noise. Using a 30-million-cell polyhedral mesh to resolve microscopic blade-to-housing clearances, Moving Reference Frame (MRF) and transient sliding mesh simulations guided blade and volute geometry modifications.',
      specs: [
        ['Solver & Mesh', 'ANSYS Fluent · 30 million polyhedral cells'],
        ['Rotating Models', 'MRF vs. Transient Sliding Mesh (blade–volute interaction)'],
        ['Time Step & Velocity', '1 µs · 7 m/s maximum velocity'],
        ['Verification (GCI / Richardson)', 'GCI = 1.7% · Richardson Extrapolation = 2.5%'],
        ['Measured Gains', '+20% Flow Uniformity · +12% Pressure Rise · −10% Recirculation']
      ],
      outcomes: [
        'Reduced internal recirculation and aerodynamic loss by 10% across operating points.',
        'Improved outlet discharge flow uniformity by 20% and boosted pressure rise by 12%.',
        'Lowered acoustic emissions and reduced engineering redesign cycles.'
      ]
    },
    fan: {
      title: 'Ceiling Fan Bearing Failure & Vibration Root-Cause Study',
      badge: 'Structural FEA & Experimental Validation · IIT Delhi',
      images: [
        { src: 'assets/img/ceiling-fan.png', alt: 'Exploded fan assembly and bearing housing compliance diagram' },
        { src: 'assets/img/vibration.png', alt: 'Acceleration RMS vibration plots across rib and weld cover configurations' }
      ],
      narrative:
        'Premature bearing failures in lightly built rotating machinery cause noise complaints and warranty claims. Structural compliance and modal FEA combined with vibrometer, anemometer, and thermocouple testing revealed that cover housing flexibility—not the bearings alone—induced shaft misalignment and localized stress concentration.',
      specs: [
        ['Analysis Methods', 'Structural Compliance FEA, Modal & Vibration Response, Contact Mechanics'],
        ['Experimental Validation', 'Anemometer, laser vibrometer, thermocouple tests (within 2% of FEA/CFD)'],
        ['Upper Cover Improvement', '~48% Von Mises stress reduction · 3.5% deformation reduction'],
        ['Lower Cover Improvement', '~20% stress reduction · 1.5% deformation reduction'],
        ['Reliability & Air Delivery', '1.5× Bearing Life Improvement · +5% Air Delivery & Efficiency']
      ],
      outcomes: [
        'Stiffened top/bottom housing covers with rib and spot-weld geometry optimization.',
        'Extended bearing service life by 1.5× while boosting air delivery efficiency by 5%.',
        'Published findings in Proc. IMechE Part J: Journal of Engineering Tribology (2026).'
      ]
    },
    gear: {
      title: 'Gear–Pinion Contact Stress & Failure Analysis',
      badge: 'Nonlinear Contact FEA · Paper Manufacturing Plant',
      images: [
        { src: 'assets/img/gear-fea.png', alt: 'Force application and directional deformation of helical gear-pinion assembly' }
      ],
      narrative:
        'In a Kraft paper manufacturing plant, premature helical reduction gearbox pinion failure caused costly downtime. Nonlinear contact mechanics simulation modeled an 18.2 kN axial thrust (corresponding to 3.75 kW) and thrust-disc interface misalignment to isolate asymmetric edge loading and root stress concentrations.',
      specs: [
        ['Analysis Type', 'Nonlinear 3D Contact Mechanics & Misalignment Sensitivity FEA'],
        ['Loading Condition', '18.2 kN Axial Thrust (3.75 kW transmission)'],
        ['Contact Stress Reduction', '31% peak contact stress reduction after alignment/geometry correction'],
        ['Published Output', 'Applied Sciences 10(8), 2935 (2020)']
      ],
      outcomes: [
        'Identified edge loading and asymmetric pressure distribution between gear land and thrust disc.',
        'Achieved 31% reduction in tooth contact stress via geometric and alignment remedies.',
        'Significantly extended gearbox service life and lowered plant maintenance frequency.'
      ]
    },
    fluidics: {
      title: 'Multichannel Bio-Printer Fluidics & Heavy-Haul Rail FEA',
      badge: 'Industrial R&D & Consultancy (2025–2026)',
      images: [],
      narrative:
        'Across recent industrial R&D at Designing Alley (Nov 2025 – Jun 2026) and independent CAE consultancy (Jun – Sept 2026), simulation-driven workflows delivered rapid physical convergence and third-party design verification for high-precision fluidic printheads and heavy-haul railway infrastructure.',
      specs: [
        ['Bio-Printer Microfluidics', 'Unsteady multiphase VOF CFD across 4 design variants (ANSYS Fluent)'],
        ['Prototype Convergence', 'Eliminated cross-channel contamination; converged in 3 printed prototypes'],
        ['IP Recognition', 'Pfizer INDovation IP Support Programme 2026 (patent filing grant)'],
        ['Heavy-Haul Rail FEA', '3D structural FEA & third-party report verification for fastening systems']
      ],
      outcomes: [
        'Established technical specifications for controlled droplet formation and material selection.',
        'Awarded competitive Pfizer INDovation IP grant for 3D bio-printer microfluidic channel design.',
        'Delivered verified structural, thermal, and CFD feasibility studies for clients in the Netherlands, UK, and India.'
      ]
    }
  };

  const backdrop = document.getElementById('case-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBadge = document.getElementById('modal-badge');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  function openModal(id) {
    const data = caseStudies[id];
    if (!data || !backdrop) return;
    modalTitle.textContent = data.title;
    modalBadge.textContent = data.badge;

    const galleryHtml = data.images.length
      ? `<div class="modal-gallery">${data.images
          .map((img) => `<img src="${img.src}" alt="${img.alt}" loading="lazy" />`)
          .join('')}</div>`
      : '';

    const specsHtml = data.specs.length
      ? `<table class="modal-specs"><tbody>${data.specs
          .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
          .join('')}</tbody></table>`
      : '';

    const outcomesHtml = data.outcomes.length
      ? `<h4>Key Engineering Outcomes</h4><ul class="check-list">${data.outcomes
          .map((o) => `<li>${o}</li>`)
          .join('')}</ul>`
      : '';

    modalBody.innerHTML = `${galleryHtml}<p>${data.narrative}</p>${specsHtml}${outcomesHtml}`;
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!backdrop) return;
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-case]').forEach((el) => {
    el.addEventListener('click', () => openModal(el.getAttribute('data-open-case')));
  });
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // 5. Publications Filter & Search
  const pubBtns = document.querySelectorAll('[data-pub-filter]');
  const pubSearch = document.getElementById('pub-search');
  const pubItems = document.querySelectorAll('.pub-item');
  let activePubFilter = 'all';

  function filterPublications() {
    const q = (pubSearch ? pubSearch.value : '').trim().toLowerCase();
    pubItems.forEach((item) => {
      const type = item.getAttribute('data-pub-type') || '';
      const text = item.textContent.toLowerCase();
      const matchType = activePubFilter === 'all' || type === activePubFilter;
      const matchQuery = !q || text.includes(q);
      item.style.display = matchType && matchQuery ? 'flex' : 'none';
    });
  }

  pubBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      pubBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activePubFilter = btn.getAttribute('data-pub-filter');
      filterPublications();
    });
  });

  if (pubSearch) {
    pubSearch.addEventListener('input', filterPublications);
  }

  // 6. Copy to Clipboard Buttons
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied!';
      } catch {
        btn.textContent = value;
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });

  // 7. Mailto Composer (static GitHub Pages compatible)
  const inquiryForm = document.getElementById('inquiry-form');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const topic = document.getElementById('inq-topic').value;
      const name = document.getElementById('inq-name').value.trim();
      const message = document.getElementById('inq-msg').value.trim();
      const subject = encodeURIComponent(`[Website Inquiry] ${topic}${name ? ' — ' + name : ''}`);
      const body = encodeURIComponent(
        `Hello Dr. Pandey,\n\n${message || 'I would like to discuss a potential collaboration/project.'}\n\nBest regards,\n${name || ''}`
      );
      window.location.href = `mailto:pdk201994@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
