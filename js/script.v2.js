document.addEventListener('DOMContentLoaded', () => {
  const links = Array.from(document.querySelectorAll('.link')).map(a => ({text: a.innerText.trim(), href: a.href}));

  // Copy links
  document.getElementById('copyBtn').addEventListener('click', async () => {
    const text = links.map(l => l.text + ': ' + l.href).join('\n');
    try{ await navigator.clipboard.writeText(text); alert('All links copied!'); }
    catch{ prompt('Copy the links:', text); }
  });

  const vcardDataString = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Rout;Anupam;;;',
    'FN:Anupam Rout',
    'TITLE:Fullstack Developer',
    'TEL;TYPE=CELL:+916372537767',
    'EMAIL:anupamrout846@gmail.com',
    'ADR;TYPE=HOME:;;Cuttack;Odisha;;India',
    'URL;type=GitHub:https://github.com/AnupamRout',
    'URL;type=LinkedIn:https://www.linkedin.com/in/anupam-rout-075072260/',
    'URL;type=Portfolio:https://mellow-nougat-a4e8bf.netlify.app',
    'URL;type=Portfolio:https://anupamrout.github.io/portfolio-2/',
    'URL;type=Instagram:https://www.instagram.com/anupam_rout_/',
    'URL;type=Threads:https://www.threads.com/@anupam_rout_',
    'URL;type=Twitter:https://x.com/anupam_rout18',
    'URL;type=Pinterest:https://in.pinterest.com/anupamrout846/',
    'END:VCARD'
  ].join('\r\n');

  // QR code modal
  const qrBtn = document.getElementById('qrBtn');
  const qrModal = document.getElementById('qrModal');
  const closeModal = qrModal.querySelector('.close');
  const qrCodeDiv = document.getElementById('qrcode');
  const qrTypeSelector = document.getElementById('qrTypeSelector');
  const qrHint = document.getElementById('qrHint');

  const qrCodeData = {
    website: "https://anupamrout.github.io/portfolio-2/",
    whatsapp: "https://wa.me/916372537767",
    vcard: vcardDataString
  };

  const qrHintData = {
      website: "Scan the QR code to visit the website.",
      whatsapp: "Scan the QR code to open WhatsApp.",
      vcard: "Scan the QR code to save the contact."
  }

  let qrCodeInstance = null;

  const generateQRCode = (type) => {
    qrCodeDiv.innerHTML = '';
    if (qrCodeInstance) {
      qrCodeInstance.clear();
    }
    qrCodeInstance = new QRCode(qrCodeDiv, {
      text: qrCodeData[type],
      width: 180,
      height: 180,
    });
    qrHint.textContent = qrHintData[type];

    // Update active button
    qrTypeSelector.querySelectorAll('.qr-type-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.type === type);
    });
  };

  if (qrBtn) {
    qrBtn.onclick = () => {
      qrModal.style.display = 'flex';
      generateQRCode('website'); // Generate website QR by default
    };
  }

  if (qrTypeSelector) {
    qrTypeSelector.addEventListener('click', (e) => {
      if (e.target.classList.contains('qr-type-btn')) {
        const type = e.target.dataset.type;
        generateQRCode(type);
      }
    });
  }

  if (closeModal) {
    closeModal.onclick = () => qrModal.style.display = 'none';
  }
  window.onclick = e => { if(e.target === qrModal) qrModal.style.display = 'none'; };

  // vCard download
  const vcardBtn = document.getElementById('vcardBtn');
  if (vcardBtn) {
    vcardBtn.addEventListener('click', () => {
      const blob = new Blob([vcardDataString], {type:'text/vcard;charset=utf-8'});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'Anupam_Rout.vcf';
      a.click();
    });
  }

  // Share API
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      try{
        await navigator.share({
          title:"Anupam Rout — Contact Card",
          text:"Check out my contact card:",
          url:window.location.href
        });
        // Increment share count
        let shares = Number(localStorage.getItem('shareClicks') || 0);
        shares++;
        localStorage.setItem('shareClicks', shares);
        const shareCountEl = document.getElementById('shareCount');
        if(shareCountEl) shareCountEl.textContent = shares;
      }catch(err){ alert("Sharing not supported on this device."); }
    });
  }

  // Dark/Light mode
  const modeBtn = document.getElementById('modeBtn');
  if (modeBtn) {
    modeBtn.addEventListener('click', () => {
      document.body.classList.toggle('light');
    });
  }

  // Auto last updated date
  const lastUpdatedEl = document.getElementById('lastUpdated');
  if (lastUpdatedEl) {
    lastUpdatedEl.textContent = "Last updated: " + new Date().toLocaleDateString();
  }


  // Book a meeting
  const bookMeetingBtn = document.getElementById('bookMeetingBtn');
  if (bookMeetingBtn) {
    bookMeetingBtn.addEventListener('click', () => {
      const title = encodeURIComponent('Meeting with Anupam Rout');
      const details = encodeURIComponent('Discussion with Anupam Rout, Fullstack Developer (MCA Student).');
      const location = encodeURIComponent('Google Meet');
      const startDate = '20250910T043000Z';
      const endDate = '20250910T050000Z';
      const dates = `${startDate}/${endDate}`;

      const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dates}`;

      window.open(calendarUrl, '_blank');
    });
  }

  // Read more button
  const readMoreBtn = document.getElementById('readMoreBtn');
  const aboutTextWrapper = document.getElementById('aboutTextWrapper');

  if (readMoreBtn && aboutTextWrapper) {
    readMoreBtn.addEventListener('click', () => {
      aboutTextWrapper.classList.toggle('expanded');
      if (aboutTextWrapper.classList.contains('expanded')) {
        readMoreBtn.textContent = 'Read less';
      } else {
        readMoreBtn.textContent = 'Read more';
      }
    });
  }

  // Animated Stats Counter
  const statsSection = document.getElementById('statsSection');
  if (statsSection) {
    const counters = statsSection.querySelectorAll('.stat-number');
    let animationStarted = false;

    const animateCounters = () => {
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 1500; // 1.5 seconds
        const stepTime = Math.abs(Math.floor(duration / target));
        let current = 0;

        const timer = setInterval(() => {
          current += 1;
          counter.innerText = current;
          if (current >= target) {
            clearInterval(timer);
            counter.innerText = target; // Ensure it ends on the exact target
          }
        }, stepTime);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animationStarted) {
          animationStarted = true;
          animateCounters();
          observer.unobserve(statsSection);
        }
      });
    }, {
      threshold: 0.5
    });

    observer.observe(statsSection);
  }

  // Easter Egg Fun Fact
  const funFacts = [
    "I built my first full website during my MCA journey — and it actually worked on the first try (surprisingly!).",
    "I can survive late-night coding marathons powered only by coffee and music.",
    "When I’m not coding, I’m probably exploring games or experimenting with fun mini-projects.",
    "I once cloned Amazon/Flipkart as a side project just to learn — now it’s one of my favorite portfolio pieces.",
    "I love solving algorithm challenges — they feel like brain workouts.",
    "I created not one, but two portfolio sites because one just wasn’t enough!",
    "Besides coding, I enjoy UI/UX design — making apps look as good as they work.",
    "Debugging is like being a detective — except the crime scene is my own code."
  ];

  const toast = document.getElementById('funFactToast');
  const factText = document.getElementById('funFactText');
  const closeToastBtn = document.getElementById('closeToastBtn');
  let toastTimeout;

  const showFunFact = () => {
    if (!toast || !factText) return;
    // Clear any existing timeout
    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }

    // Pick a random fact
    const randomIndex = Math.floor(Math.random() * funFacts.length);
    factText.textContent = funFacts[randomIndex];

    // Show the toast
    toast.classList.add('show');

    // Set a timeout to hide it
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 5000); // Hide after 5 seconds
  };

  const hideFunFact = () => {
    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }
    toast.classList.remove('show');
  };

  document.addEventListener('keydown', (e) => {
    // Check if the user is typing in an input field
    if (e.target.tagName.toLowerCase() === 'input' || e.target.tagName.toLowerCase() === 'textarea') {
      return;
    }
    if (e.key.toLowerCase() === 'a') {
      showFunFact();
    }
  });

  if (closeToastBtn) {
      closeToastBtn.addEventListener('click', hideFunFact);
  }

  // Analytics
  function initAnalytics() {
    const viewCountEl = document.getElementById('viewCount');
    const shareCountEl = document.getElementById('shareCount');

    if (viewCountEl && shareCountEl) {
      // Page View
      let views = Number(localStorage.getItem('pageViews') || 0);
      views++;
      localStorage.setItem('pageViews', views);
      viewCountEl.textContent = views;

      // Share Count (initial display)
      let shares = localStorage.getItem('shareClicks') || 0;
      shareCountEl.textContent = shares;
    }
  }

  initAnalytics();
});