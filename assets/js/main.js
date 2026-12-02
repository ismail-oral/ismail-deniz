document.addEventListener('DOMContentLoaded', () => {
  // Yıl bilgisini otomatik güncelle
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobil menü kontrolü
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Proje filtreleme
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.dataset.filter;
      projectCards.forEach((card) => {
        if (category === 'all' || card.dataset.category === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Scroll reveal animasyonu
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));

  // Etkileşimli CLI Terminali
  const cliForm = document.getElementById('cliForm');
  const cliInput = document.getElementById('cliInput');
  const cliOutput = document.getElementById('cliOutput');
  const cliChips = document.querySelectorAll('.cli-chip');

  const commands = {
    help: 'Kullanılabilir komutlar: skills, education, cloud, projects, clear',
    skills: 'Sistem: Ubuntu, Kali Linux, Windows, VirtualBox, UFW | Kod: Python, C, SQLite, HTML/CSS/JS | Ağ: TCP/IP, Subnetting, NAT/PAT',
    education: 'Burdur Mehmet Akif Ersoy Üniversitesi (MAKÜ) — Bulut Bilişim Operatörlüğü | Dijital Üniversite Platformu — Yapay Zeka Okulu (Modern Yazılım Geliştirme)',
    cloud: 'Bu statik site herhangi bir sunucu derleme (build) adımına ihtiyaç duymadan doğrudan Cloudflare Pages Edge ağı üzerinde çalışacak şekilde yapılandırılmıştır.',
    projects: 'Statik Zararlı Yazılım Analizi, Python OOP Simülasyon Paketi, Hastane Randevu ER & SQLite, C Kitap Öneri Sistemi, Moda & AI Konsept Tasarımları.'
  };

  function runCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      cliOutput.innerHTML = '';
      return;
    }

    const cmdLine = document.createElement('p');
    cmdLine.innerHTML = `<span style="color:#38bdf8;">ismail@pages:~$</span> ${escapeHtml(rawCmd)}`;
    cliOutput.appendChild(cmdLine);

    const resLine = document.createElement('p');
    if (commands[cmd]) {
      resLine.textContent = commands[cmd];
      resLine.style.color = '#e2e8f0';
    } else {
      resLine.textContent = `Komut bulunamadı: "${rawCmd}". Yardım için "help" yazın.`;
      resLine.style.color = '#f87171';
    }
    cliOutput.appendChild(resLine);
    cliOutput.scrollTop = cliOutput.scrollHeight;
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[m]);
  }

  if (cliForm && cliInput) {
    cliForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runCommand(cliInput.value);
      cliInput.value = '';
    });
  }

  cliChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      runCommand(chip.dataset.cmd || '');
    });
  });
});
