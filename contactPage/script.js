document.addEventListener('DOMContentLoaded', function() {
  // Custom checkbox functionality
  const privacyConsent = document.getElementById('privacyConsent');
  const checkboxLabel = document.querySelector('.kirker-contact-form-checkbox-label');

  // Function to show visual feedback when checkbox changes
  function updateCheckboxStyles() {
    const checkmark = document.querySelector('.kirker-contact-form-checkmark');
    if (privacyConsent.checked) {
      // Remove solid background and replace with gradient + pattern
      checkmark.style.backgroundImage = `
        linear-gradient(135deg, var(--kirker-primary) 0%, var(--kirker-accent) 100%),
        url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h10v10H0V0zm10 10h10v10H10V10z' fill='%23ffffff' fill-opacity='0.15'/%3E%3C/svg%3E")
      `;
      checkmark.style.backgroundColor = 'transparent';
      checkmark.style.borderColor = 'var(--kirker-gold)';
      checkmark.style.boxShadow = '0 0 10px rgba(44, 62, 80, 0.2), inset 0 0 8px rgba(117, 158, 184, 0.3)';
      checkmark.style.transform = 'scale(1.05) rotate(3deg)';
    } else {
      checkmark.style.backgroundImage = 'none';
      checkmark.style.backgroundColor = '#f8f9fa';
      checkmark.style.borderColor = 'var(--kirker-border)';
      checkmark.style.boxShadow = 'none';
      checkmark.style.transform = 'scale(1)';
    }
  }

  if (checkboxLabel && privacyConsent) {
    // Use a single click handler on the label instead of multiple handlers
    checkboxLabel.addEventListener('click', function(e) {
      // Skip handling if user clicked directly on the input 
      // (let the browser's native handling work)
      if (e.target.tagName === 'INPUT') {
        return;
      }

      // Prevent default label behavior (which would toggle the checkbox again)
      e.preventDefault();

      // Toggle the checkbox state once
      privacyConsent.checked = !privacyConsent.checked;

      // Update visual styles
      updateCheckboxStyles();

      // Trigger change event for validation
      const event = new Event('change', { bubbles: true });
      privacyConsent.dispatchEvent(event);
    });
  }

  // Initialize checkbox state on page load without console logs
  if (privacyConsent) {
    setTimeout(updateCheckboxStyles, 100);
  }
});