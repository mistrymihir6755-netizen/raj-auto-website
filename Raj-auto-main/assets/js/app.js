/**
 * RAJ AUTO - Main Application Script
 * Mobile Navigation, Modals, Dynamic WhatsApp Popover, Filter Logic, and Lead Capture
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Drawer Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');
  const closeMobileMenuBtn = document.getElementById('closeMobileMenuBtn');
  const mobileBackdrop = document.getElementById('mobileBackdrop');

  if (mobileMenuBtn && mobileMenuDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuDrawer.classList.remove('translate-x-full');
      if (mobileBackdrop) mobileBackdrop.classList.remove('hidden');
    });

    const closeDrawer = () => {
      mobileMenuDrawer.classList.add('translate-x-full');
      if (mobileBackdrop) mobileBackdrop.classList.add('hidden');
    };

    if (closeMobileMenuBtn) closeMobileMenuBtn.addEventListener('click', closeDrawer);
    if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeDrawer);
  }

  // 2. Sticky Header with Scroll Shadow
  const mainHeader = document.getElementById('mainHeader');
  if (mainHeader) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        mainHeader.classList.add('shadow-md');
      } else {
        mainHeader.classList.remove('shadow-md');
      }
    });
  }

  // 3. Floating WhatsApp Menu Toggle
  const waFloatingTrigger = document.getElementById('waFloatingTrigger');
  const waFloatingPopup = document.getElementById('waFloatingPopup');
  const closeWaPopup = document.getElementById('closeWaPopup');

  if (waFloatingTrigger && waFloatingPopup) {
    waFloatingTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      waFloatingPopup.classList.toggle('hidden');
    });

    if (closeWaPopup) {
      closeWaPopup.addEventListener('click', (e) => {
        e.stopPropagation();
        waFloatingPopup.classList.add('hidden');
      });
    }

    document.addEventListener('click', (e) => {
      if (!waFloatingPopup.contains(e.target) && !waFloatingTrigger.contains(e.target)) {
        waFloatingPopup.classList.add('hidden');
      }
    });
  }

  // 4. "Sell / Exchange Car" Modal
  const sellCarModal = document.getElementById('sellCarModal');
  const openSellCarBtns = document.querySelectorAll('.open-sell-car-btn');
  const closeSellCarModalBtn = document.getElementById('closeSellCarModalBtn');
  const sellCarForm = document.getElementById('sellCarForm');

  if (sellCarModal) {
    openSellCarBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sellCarModal.classList.remove('hidden');
      });
    });

    if (closeSellCarModalBtn) {
      closeSellCarModalBtn.addEventListener('click', () => {
        sellCarModal.classList.add('hidden');
      });
    }

    sellCarModal.addEventListener('click', (e) => {
      if (e.target === sellCarModal) {
        sellCarModal.classList.add('hidden');
      }
    });

    if (sellCarForm) {
      sellCarForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const brand = document.getElementById('sellBrand')?.value || '';
        const model = document.getElementById('sellModel')?.value || '';
        const year = document.getElementById('sellYear')?.value || '';
        const km = document.getElementById('sellKm')?.value || '';
        const fuel = document.getElementById('sellFuel')?.value || '';
        const expectedPrice = document.getElementById('sellPrice')?.value || '';
        const phone = document.getElementById('sellPhone')?.value || '';

        const msg = `Hello RAJ AUTO! I want to sell/exchange my old car in Bardoli/Surat:
• Make & Model: ${brand} ${model}
• Reg Year: ${year}
• KM Driven: ${km} km
• Fuel Type: ${fuel}
• Expected Price: ₹${expectedPrice}
• My Phone: ${phone}

Please contact me with a fair valuation and inspection schedule.`;

        window.open(`https://wa.me/919825171226?text=${encodeURIComponent(msg)}`, '_blank');
        sellCarModal.classList.add('hidden');
        showToast('Valuation request submitted! Opening WhatsApp...');
      });
    }
  }

  // 5. "Inquire About Car" Modal
  const inquireModal = document.getElementById('inquireModal');
  const openInquireBtns = document.querySelectorAll('.open-inquire-btn');
  const closeInquireModalBtn = document.getElementById('closeInquireModalBtn');
  const carInquireForm = document.getElementById('carInquireForm');
  const inquireCarTitle = document.getElementById('inquireCarTitle');
  const inquireCarInput = document.getElementById('inquireCarInput');

  if (inquireModal) {
    openInquireBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const carName = btn.getAttribute('data-car') || 'Vehicle Inquiry';
        if (inquireCarTitle) inquireCarTitle.textContent = carName;
        if (inquireCarInput) inquireCarInput.value = carName;
        inquireModal.classList.remove('hidden');
      });
    });

    if (closeInquireModalBtn) {
      closeInquireModalBtn.addEventListener('click', () => {
        inquireModal.classList.add('hidden');
      });
    }

    inquireModal.addEventListener('click', (e) => {
      if (e.target === inquireModal) {
        inquireModal.classList.add('hidden');
      }
    });

    if (carInquireForm) {
      carInquireForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const car = inquireCarInput?.value || 'Selected Vehicle';
        const name = document.getElementById('inquireName')?.value || '';
        const phone = document.getElementById('inquirePhone')?.value || '';
        const action = document.querySelector('input[name="inquireType"]:checked')?.value || 'Test Drive';

        const msg = `Hello RAJ AUTO! I am interested in:
• Vehicle: ${car}
• Request: ${action}
• Name: ${name}
• Phone: ${phone}
• Location: Bardoli / Surat region

Please send me more photos, inspection report, and best price.`;

        window.open(`https://wa.me/919825171226?text=${encodeURIComponent(msg)}`, '_blank');
        inquireModal.classList.add('hidden');
        showToast('Inquiry sent! Opening WhatsApp...');
      });
    }
  }

  // 6. Generic Toast Notification
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 transition-all text-sm font-medium border border-rose-500';
    toast.innerHTML = `<svg class="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg> ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translate(-50%, 10px)';
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  // 7. Car Filter Tabs (on index.html & car-deals.html)
  const filterTabs = document.querySelectorAll('.car-filter-tab');
  const carItems = document.querySelectorAll('.car-item');

  if (filterTabs.length > 0 && carItems.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');
        filterTabs.forEach(t => {
          t.classList.remove('bg-brand-red', 'text-white');
          t.classList.add('bg-slate-100', 'text-slate-700');
          t.classList.remove('bg-slate-200', 'text-slate-800');
        });
        tab.classList.add('bg-brand-red', 'text-white');
        tab.classList.remove('bg-slate-100', 'text-slate-700', 'bg-slate-200', 'text-slate-800');

        carItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter || category.includes(filter)) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  // Expose toast globally
  window.showToast = showToast;
});
