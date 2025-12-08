  // --- PRELOADER ---
  window.addEventListener('load', () => {
    const pre = document.getElementById('preloader');
    // small delay so animation shows briefly even on fast loads
    setTimeout(() => {
      pre.style.opacity = '0';
      pre.style.transform = 'scale(0.98)';
      pre.setAttribute('aria-hidden', 'true');
      // remove after transition
      setTimeout(() => pre.remove(), 420);
    }, 650);
  });

  // --- TYPING ANIMATION (Simple typewriter) ---
  (function(){
    // The text to type (you can change this)
    const base = "Hello, I'm ";
    const name = "Pavithira";
    const descriptor = " Web Developer";
    const target = document.getElementById('typewriter');
    const caret = document.getElementById('caret');

    // Build the full string with span for highlight
    // We'll type base, then highlight name, then descriptor
    const full = base + name + descriptor;
    let i = 0;
    const speed = 50; // ms per character

    // Clear existing text nodes (we'll re-type)
    target.innerHTML = '';

    const spanBase = document.createElement('span');
    spanBase.textContent = base;
    target.appendChild(spanBase);

    const nameSpan = document.createElement('span');
    nameSpan.className = 'highlight';
    target.appendChild(nameSpan);

    const restSpan = document.createElement('span');
    target.appendChild(restSpan);

    target.appendChild(caret);

    function type() {
      if (i < full.length) {
        i++;
        const current = full.slice(0,i);
        // split into parts
        if (i <= base.length) {
          spanBase.textContent = current;
        } else if (i <= base.length + name.length) {
          spanBase.textContent = base;
          nameSpan.textContent = current.slice(base.length, i);
        } else {
          spanBase.textContent = base;
          nameSpan.textContent = name;
          restSpan.textContent = current.slice(base.length + name.length, i);
        }
        setTimeout(type, speed);
      } else {
        // keep caret blinking; no loop/backspace since Option A requested
        caret.style.display = 'inline-block';
      }
    }
    // small delay before typing starts to allow preloader
    setTimeout(type, 900);
  })();

  // --- THEME TOGGLE (small moon/sun icon, stores preference) ---
  (function(){
    const toggle = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');
    const root = document.documentElement;

    // apply saved theme or detect
    const saved = localStorage.getItem('theme');
    if (saved) root.setAttribute('data-theme', saved);
    else {
      // detect user preference
      const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
      root.setAttribute('data-theme', prefersLight ? 'light' : 'dark');
    }
    // render icon according to theme
    function renderIcon(){
      const theme = root.getAttribute('data-theme');
      if (theme === 'light'){
        // show sun icon
        icon.innerHTML = '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>';
        icon.style.transform = 'rotate(0deg)';
      } else {
        // show moon icon
        icon.innerHTML = '<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path>';
        icon.style.transform = 'rotate(0deg)';
      }
    }
    renderIcon();

    toggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', current);
      localStorage.setItem('theme', current);
      // micro animation
      icon.style.transform = 'rotate(360deg)';
      setTimeout(()=> icon.style.transform = 'rotate(0deg)', 300);
      renderIcon();
    });
  })();

  // small niceties
  document.getElementById('year').textContent = new Date().getFullYear();

  // smooth nav highlight (optional)
  document.querySelectorAll('nav ul li a').forEach(a=>{
    a.addEventListener('click', ()=> {
      // close mobile menus if any later
    });
  });


    // Set current year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Back to top smooth scroll
  document.getElementById('backToTop').addEventListener('click', function(e){
    e.preventDefault();
    window.scrollTo({top:0, behavior:'smooth'});
  });

    const icons = [
    { link: "https://www.linkedin.com/in/pavithiranilavalagan", color: "#0e76a8", icon: "fab fa-linkedin-in" },
    { link: "https://github.com/pavithira-nilavalagan", color: "#333", icon: "fab fa-github" },
    { link: "mailto:pavithiranilavalagan@gmail.com", color: "#ff5722", icon: "fas fa-envelope" },
    { link: "tel:+918870620676", color: "#4caf50", icon: "fas fa-phone" }
  ];

  let currentIndex = 0;
  const iconContainer = document.getElementById("iconContainer");

  function showIcon(index) {
    const data = icons[index];
    iconContainer.innerHTML = `<a href="${data.link}" target="_blank" style="color:${data.color};"><i class="${data.icon}"></i></a>`;
  }

  document.getElementById("prevIcon").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + icons.length) % icons.length;
    showIcon(currentIndex);
  });

  document.getElementById("nextIcon").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % icons.length;
    showIcon(currentIndex);
  });


  showIcon(currentIndex);
