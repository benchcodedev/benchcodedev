/**
 * BENCHCODE DEV — HEARTBEAT STYLE + BRAND PALETTE INTERACTION ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initFAQ();
  initFooterYear();
});

/* ── Theme Toggle (Light / Dark Mode) ────────────────────────────── */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  
  // Check saved preference or default to theme-light
  const saved = localStorage.getItem('benchcode_theme') || 'theme-light';
  document.body.className = saved;
  updateThemeIcon(saved);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isLight = document.body.classList.contains('theme-light');
      const newTheme = isLight ? 'theme-dark' : 'theme-light';
      document.body.className = newTheme;
      localStorage.setItem('benchcode_theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (icon) {
      icon.textContent = theme === 'theme-dark' ? '☼' : '◐';
    }
  }
}

/* ── FAQ Technical Accordion ─────────────────────────────────────── */
function initFAQ() {
  const items = document.querySelectorAll('.hb-faq-item');
  items.forEach(item => {
    const trigger = item.querySelector('.hb-faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      items.forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          const otherTrigger = other.querySelector('.hb-faq-trigger');
          otherTrigger && otherTrigger.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      } else {
        item.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

function initFooterYear() {
  const yr = document.getElementById('year');
  if (yr) {
    yr.textContent = new Date().getFullYear();
  }
}

/* ── ERP Lightbox Modal Gallery (10 Clean Screens) ─────────────── */
const erpScreenshots = [
  { src: 'assets/erp_1.png', caption: '1. Dashboard Overview & HR Performance Metrics' },
  { src: 'assets/erp_2.png', caption: '2. Gudang & Stok WMS — SKU Catalog Management' },
  { src: 'assets/erp_3.png', caption: '3. Pengadaan & PO — Purchase Order Flow' },
  { src: 'assets/erp_4.png', caption: '4. Faktur Pembelian — Supplier Transaction Modal' },
  { src: 'assets/erp_5.png', caption: '5. Sales Order — Order Processing' },
  { src: 'assets/erp_6.png', caption: '6. Penjualan Langsung — Direct Sales Ledger' },
  { src: 'assets/erp_7.png', caption: '7. CRM Pelanggan — Customer Pipeline & Funnel' },
  { src: 'assets/erp_8.png', caption: '8. CRM Aktivitas — Meeting & Demo Follow-up' },
  { src: 'assets/erp_9.png', caption: '9. HRIS & Karyawan — Attendance Analytics' },
  { src: 'assets/erp_10.png', caption: '10. Remunerasi Payroll — Salary Slip & Benefits' }
];

let currentErpIndex = 0;

function openErpModal(index = 0) {
  const modal = document.getElementById('erp-modal');
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  setErpSlide(index);
}

function closeErpModal() {
  const modal = document.getElementById('erp-modal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function setErpSlide(index) {
  if (index < 0) index = erpScreenshots.length - 1;
  if (index >= erpScreenshots.length) index = 0;
  currentErpIndex = index;

  const img = document.getElementById('erp-modal-img');
  const caption = document.getElementById('erp-caption-text');
  const counter = document.getElementById('erp-counter');
  const thumbs = document.querySelectorAll('.erp-thumb-item');

  if (img) {
    img.style.opacity = '0.3';
    setTimeout(() => {
      img.src = erpScreenshots[index].src;
      img.alt = erpScreenshots[index].caption;
      img.style.opacity = '1';
    }, 100);
  }

  if (caption) caption.textContent = erpScreenshots[index].caption;
  if (counter) counter.textContent = `Screen ${index + 1} of ${erpScreenshots.length}`;

  thumbs.forEach((t, i) => {
    if (i === index) t.classList.add('active');
    else t.classList.remove('active');
  });
}

function prevErpSlide() {
  setErpSlide(currentErpIndex - 1);
}

function nextErpSlide() {
  setErpSlide(currentErpIndex + 1);
}

// Keyboard controls
document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('erp-modal');
  if (modal && modal.classList.contains('active')) {
    if (e.key === 'Escape') closeErpModal();
    if (e.key === 'ArrowLeft') prevErpSlide();
    if (e.key === 'ArrowRight') nextErpSlide();
  }
});
