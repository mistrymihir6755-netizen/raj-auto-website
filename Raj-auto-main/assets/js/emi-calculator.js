/**
 * RAJ AUTO - Interactive EMI Loan Calculator
 * Supports Real-time Sliders, Indian Number Formatting, and WhatsApp Lead Integration
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const loanAmountInput = document.getElementById('loanAmount');
  const loanAmountSlider = document.getElementById('loanAmountSlider');
  const interestRateInput = document.getElementById('interestRate');
  const interestRateSlider = document.getElementById('interestRateSlider');
  const loanTenureInput = document.getElementById('loanTenure');
  const loanTenureSlider = document.getElementById('loanTenureSlider');

  // Outputs
  const monthlyEmiDisplay = document.getElementById('monthlyEmi');
  const principalAmountDisplay = document.getElementById('principalAmountDisplay');
  const totalInterestDisplay = document.getElementById('totalInterest');
  const totalAmountDisplay = document.getElementById('totalAmount');
  const whatsappEmiBtn = document.getElementById('whatsappEmiBtn');
  const principalRatioBar = document.getElementById('principalRatioBar');
  const interestRatioBar = document.getElementById('interestRatioBar');
  const principalPercent = document.getElementById('principalPercent');
  const interestPercent = document.getElementById('interestPercent');

  // Preset Buttons
  const presetButtons = document.querySelectorAll('[data-preset]');

  // Indian Rupee Formatter
  function formatINR(number) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Math.round(number));
  }

  // Calculate EMI
  function calculateEMI() {
    if (!loanAmountSlider || !interestRateSlider || !loanTenureSlider) return;

    const principal = parseFloat(loanAmountSlider.value) || 0;
    const annualRate = parseFloat(interestRateSlider.value) || 0;
    const months = parseInt(loanTenureSlider.value, 10) || 12;

    const monthlyRate = annualRate / (12 * 100);
    let emi = 0;

    if (monthlyRate > 0) {
      emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
            (Math.pow(1 + monthlyRate, months) - 1);
    } else {
      emi = principal / months;
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    // Display updates
    if (monthlyEmiDisplay) monthlyEmiDisplay.textContent = formatINR(emi);
    if (principalAmountDisplay) principalAmountDisplay.textContent = formatINR(principal);
    if (totalInterestDisplay) totalInterestDisplay.textContent = formatINR(totalInterest);
    if (totalAmountDisplay) totalAmountDisplay.textContent = formatINR(totalPayment);

    // Visual Percentage Bar
    if (totalPayment > 0 && principalRatioBar && interestRatioBar) {
      const pPercent = Math.round((principal / totalPayment) * 100);
      const iPercent = 100 - pPercent;
      principalRatioBar.style.width = `${pPercent}%`;
      interestRatioBar.style.width = `${iPercent}%`;
      if (principalPercent) principalPercent.textContent = `${pPercent}%`;
      if (interestPercent) interestPercent.textContent = `${iPercent}%`;
    }

    // Update WhatsApp apply link with pre-filled details
    if (whatsappEmiBtn) {
      const message = `Hello RAJ AUTO! I checked my loan EMI on your website:
• Loan Amount: ${formatINR(principal)}
• Interest Rate: ${annualRate}%
• Tenure: ${months} Months (${(months / 12).toFixed(1)} Yrs)
• Estimated Monthly EMI: ${formatINR(emi)}/mo

Please share the eligibility criteria and documentation needed for fast loan approval.`;
      
      const encodedMsg = encodeURIComponent(message);
      whatsappEmiBtn.href = `https://wa.me/919825171226?text=${encodedMsg}`;
    }
  }

  // Sync Input <-> Slider
  function bindSync(input, slider) {
    if (!input || !slider) return;

    slider.addEventListener('input', () => {
      input.value = slider.value;
      calculateEMI();
    });

    input.addEventListener('input', () => {
      slider.value = input.value;
      calculateEMI();
    });
  }

  bindSync(loanAmountInput, loanAmountSlider);
  bindSync(interestRateInput, interestRateSlider);
  bindSync(loanTenureInput, loanTenureSlider);

  // Handle Preset Clicks (Used Car, New Car, Commercial, Equipment)
  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.getAttribute('data-preset');
      presetButtons.forEach(b => b.classList.remove('bg-brand-red', 'text-white'));
      btn.classList.add('bg-brand-red', 'text-white');

      if (preset === 'used-car') {
        loanAmountSlider.value = 450000;
        interestRateSlider.value = 10.5;
        loanTenureSlider.value = 48;
      } else if (preset === 'new-car') {
        loanAmountSlider.value = 1000000;
        interestRateSlider.value = 8.5;
        loanTenureSlider.value = 60;
      } else if (preset === 'commercial') {
        loanAmountSlider.value = 1500000;
        interestRateSlider.value = 9.8;
        loanTenureSlider.value = 48;
      } else if (preset === 'equipment') {
        loanAmountSlider.value = 2500000;
        interestRateSlider.value = 11.0;
        loanTenureSlider.value = 36;
      }

      if (loanAmountInput) loanAmountInput.value = loanAmountSlider.value;
      if (interestRateInput) interestRateInput.value = interestRateSlider.value;
      if (loanTenureInput) loanTenureInput.value = loanTenureSlider.value;

      calculateEMI();
    });
  });

  // Initial Calculation
  calculateEMI();
});
