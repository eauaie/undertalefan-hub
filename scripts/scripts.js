
// Mobile nav toggle
const navToggle = () => {
  const links = document.querySelector('.nav-links');
  if (links) links.classList.toggle('open');
};

// Back to top
const topBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (!topBtn) return;
  topBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
});
if (topBtn) {
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Theme toggle
const themeBtn = document.getElementById('themeToggle');
const setTheme = (mode) => {
  document.documentElement.setAttribute('data-theme', mode);
  localStorage.setItem('theme', mode);
};
const savedTheme = localStorage.getItem('theme');
if (savedTheme) setTheme(savedTheme);
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
}

// Sortable table
function sortTableByColumn(table, column, asc = true) {
  const dir = asc ? 1 : -1;
  const tBody = table.tBodies[0];
  const rows = Array.from(tBody.querySelectorAll('tr'));

  const sortedRows = rows.sort((a, b) => {
    const aCol = a.querySelector(`td:nth-child(${column + 1})`).textContent.trim();
    const bCol = b.querySelector(`td:nth-child(${column + 1})`).textContent.trim();
    const parseTime = (s) => {
      const m = s.match(/^(\d+):(\d{2})$/);
      return m ? parseInt(m[1], 10) * 60 + parseInt(m[2], 10) : NaN;
    };
    const aTime = parseTime(aCol);
    const bTime = parseTime(bCol);
    if (!Number.isNaN(aTime) && !Number.isNaN(bTime)) return (aTime - bTime) * dir;

    const aNum = parseFloat(aCol);
    const bNum = parseFloat(bCol);
    if (!Number.isNaN(aNum) && !Number.isNaN(bNum)) return (aNum - bNum) * dir;

    return aCol.localeCompare(bCol) * dir;
  });

  while (tBody.firstChild) tBody.removeChild(tBody.firstChild);
  tBody.append(...sortedRows);
}

document.addEventListener('DOMContentLoaded', () => {
  // Attach sort handlers
  document.querySelectorAll('table.sortable').forEach(table => {
    table.querySelectorAll('th').forEach((th, idx) => {
      th.addEventListener('click', () => {
        const asc = th.classList.toggle('asc');
        sortTableByColumn(table, idx, asc);
      });
    });
  });

  // LIGHTBOX
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeBtn = lightbox ? lightbox.querySelector('.lightbox-close') : null;
  let clickGuard = false;

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    if (lightboxImg) lightboxImg.src = '';
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
    // Prevent immediate click-through
    clickGuard = true;
    setTimeout(() => { clickGuard = false; }, 250);
  };

  if (lightbox && lightboxImg) {
    document.querySelectorAll('.gallery img').forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', (e) => {
        if (clickGuard) return;
        lightboxImg.src = img.src;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
        document.body.classList.add('modal-open');
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeLightbox();
      });
    }
    // Close when clicking the dark backdrop (not the image itself)
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeLightbox();
      }
    });
    // Do not close when clicking on the large image
    if (lightboxImg) {
      lightboxImg.addEventListener('click', (e) => e.stopPropagation());
    }
    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  }
});

// Routes toggle
function setRoute(route) {
  document.querySelectorAll('[data-route]').forEach(el => {
    el.style.display = el.dataset.route === route ? 'block' : 'none';
  });
  const el = document.getElementById('routeLabel');
  if (el) el.textContent = route.charAt(0).toUpperCase() + route.slice(1);
}

// Robust gallery filter that coexists with the lightbox
function filterGallery(character) {
  // If lightbox is open, close it first
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  if (lightbox && lightbox.classList.contains('open')) {
    lightbox.classList.remove('open');
    if (lightboxImg) lightboxImg.src = '';
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('.gallery img').forEach(img => {
    const show = character === 'all' || img.dataset.character === character;
    img.style.display = show ? 'block' : 'none';
  });
}
