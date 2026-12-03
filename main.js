document.addEventListener('DOMContentLoaded', () => {
    
    // Select both forms (Hero and Bottom CTA)
    const forms = document.querySelectorAll('.waitlist-form, .cta-form');

    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            
            // Get the email input from the specific form submitted
            const emailInput = form.querySelector('input[type="email"]');
            const submitBtn = form.querySelector('button');
            const email = emailInput.value;

            const originalBtnText = submitBtn.textContent;
            
            // UI Loading state
            submitBtn.textContent = 'Joining...';
            submitBtn.disabled = true;

            try {
                // Send data to your Node.js backend
                const response = await fetch('/api/waitlist', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email })
                });

                const data = await response.json();

                if (response.ok) {
                    // Success UI
                    submitBtn.textContent = 'Joined! ✓';
                    submitBtn.style.backgroundColor = '#1A4D2E'; // Dark green
                    emailInput.value = '';
                    alert('Success! You have been added to the waitlist.');
                } else {
                    throw new Error(data.error || 'Failed to join');
                }
            } catch (error) {
                console.error(error);
                alert(error.message);
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    });
});