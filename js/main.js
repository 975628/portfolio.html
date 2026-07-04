document.addEventListener('DOMContentLoaded', ()=>{
  // Enable JS-only styles
  document.documentElement.classList.add('js');

  // custom cursor
  const dot = document.querySelector('.cursor-dot');
  const outline = document.querySelector('.cursor-outline');

  if (!dot || !outline) return;

  window.addEventListener('mousemove', (e)=>{
    const x = e.clientX;
    const y = e.clientY;

    dot.style.left = x + 'px';
    dot.style.top = y + 'px';

    outline.style.left = (x - 17) + 'px';
    outline.style.top = (y - 17) + 'px';
  });

  // Gmail compose button behavior
  const gmailBtns = document.querySelectorAll('.gmail-btn');
  gmailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const email = btn.getAttribute('data-email') || '';
      const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
      window.open(url, '_blank', 'noopener');
    });
  });

  // detect touch-capable devices
  const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);

  // Make header contact icon open dialer on touch devices
  const navContactIcon = document.querySelector('.contact-nav-icon');
  if (navContactIcon && isTouch) {
    navContactIcon.addEventListener('click', (e) => {
      // prevent default anchor navigation and open tel: instead
      e.preventDefault();
      const phone = '+919027165095';
      window.location.href = `tel:${phone}`;
    });
  }

  // Optional: show tooltip when phone link is clicked (useful on mobile)
  const phoneLinks = document.querySelectorAll('.phone-link');

  phoneLinks.forEach(pl => {
    const tooltip = pl.querySelector('.tooltip');
    const href = pl.getAttribute('href') || '';
    const phone = href.replace(/^tel:/i, '').trim();

    pl.addEventListener('click', (e) => {
      if (isTouch) {
        // allow default behavior on touch devices (open dialer)
        if (tooltip) {
          pl.classList.add('show-tooltip');
          setTimeout(()=> pl.classList.remove('show-tooltip'), 1400);
        }
        return;
      }

      // non-touch: copy phone number to clipboard and show tooltip
      e.preventDefault();
      if (!navigator.clipboard) {
        const range = document.createRange();
        range.selectNodeContents(pl);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        try { document.execCommand('copy'); if (tooltip) { tooltip.textContent = 'Copied'; pl.classList.add('show-tooltip'); setTimeout(()=> pl.classList.remove('show-tooltip'), 1400); } } catch(e) { if (tooltip) { tooltip.textContent = 'Copy failed'; pl.classList.add('show-tooltip'); setTimeout(()=> pl.classList.remove('show-tooltip'), 1400); } }
        sel.removeAllRanges();
        return;
      }

      navigator.clipboard.writeText(phone).then(()=>{
        if (tooltip) { tooltip.textContent = 'Copied!'; pl.classList.add('show-tooltip'); setTimeout(()=> pl.classList.remove('show-tooltip'), 1400); }
      }).catch(()=>{
        if (tooltip) { tooltip.textContent = 'Copy failed'; pl.classList.add('show-tooltip'); setTimeout(()=> pl.classList.remove('show-tooltip'), 1400); }
      });
    });

    pl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pl.click();
      }
    });
  });

  // Interactive contact cube: make accessible and open mailto on activation
  const contactIcon = document.querySelector('.contact-icon');
  const contactEmail = 'puneetsharma.belon@gmail.com';
  if (contactIcon) {
    contactIcon.setAttribute('role', 'button');
    contactIcon.setAttribute('tabindex', '0');

    const activate = () => {
      const cube = contactIcon.querySelector('.cube');
      if (cube) {
        cube.classList.add('active');
        setTimeout(()=> cube.classList.remove('active'), 700);
      }
      // open mail client
      window.location.href = `mailto:${contactEmail}`;
    };

    contactIcon.addEventListener('click', activate);
    contactIcon.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  }

  // Email copy-to-clipboard with tooltip
  const typingText = document.querySelector('.typing-text');
  if (typingText) {
    const fullText = typingText.dataset.text || typingText.textContent.trim();
    typingText.textContent = '';

    let currentIndex = 0;
    const typeSpeed = 90;

    const typeInterval = setInterval(() => {
      typingText.textContent += fullText[currentIndex] || '';
      currentIndex += 1;
      if (currentIndex >= fullText.length) {
        clearInterval(typeInterval);
      }
    }, typeSpeed);
  }

  const emailLinks = document.querySelectorAll('.email-link');
  emailLinks.forEach(el => {
    const email = el.getAttribute('data-email') || el.textContent.trim();
    const tooltip = el.querySelector('.tooltip');

    const showTooltip = (msg = 'Copied') => {
      if (tooltip) {
        tooltip.textContent = msg;
        el.classList.add('show-tooltip');
        setTimeout(()=> el.classList.remove('show-tooltip'), 1800);
      }
    };

    el.addEventListener('click', (evt) => {
      evt.preventDefault();
      if (!navigator.clipboard) {
        // fallback: select and copy
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        try { document.execCommand('copy'); showTooltip('Copied'); } catch(e){ showTooltip('Copy failed'); }
        sel.removeAllRanges();
        return;
      }

      navigator.clipboard.writeText(email).then(()=>{
        showTooltip('Copied!');
      }).catch(()=>{
        showTooltip('Copy failed');
      });
    });

    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });
  });
});
