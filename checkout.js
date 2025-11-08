// Checkout Form Management

// Google Form URL - Replace with your actual Google Form URL
const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse';

// Open checkout modal
function openCheckout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const checkoutModal = document.getElementById('checkoutModal');
    const overlay = document.getElementById('overlay');
    
    // Populate order summary
    populateOrderSummary();
    
    // Update total in form
    const formTotal = document.getElementById('formTotal');
    formTotal.textContent = getCartTotal().toFixed(2);
    
    // Show modal
    checkoutModal.classList.add('open');
    overlay.classList.add('show');
}

// Close checkout modal
function closeCheckout() {
    const checkoutModal = document.getElementById('checkoutModal');
    const overlay = document.getElementById('overlay');
    checkoutModal.classList.remove('open');
    overlay.classList.remove('show');
    
    // Reset form
    document.getElementById('checkoutForm').reset();
}

// Populate order summary
function populateOrderSummary() {
    const cart = getCart();
    const orderSummary = document.getElementById('orderSummary');
    
    orderSummary.innerHTML = cart.map(item => `
        <div class="order-summary-item">
            <span>${item.name} (Qty: ${item.quantity})</span>
            <span>₹${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
}

// Submit form to Google Form
function submitToGoogleForm(formData) {
    // Note: Google Forms require specific entry IDs for each field
    // You'll need to inspect your Google Form to get the correct entry IDs
    // This is a template - replace entry.XXXXXXX with your actual entry IDs
    
    const form = new FormData();
    
    // Map form data to Google Form entry IDs
    // Example: form.append('entry.123456789', formData.customerName);
    // You need to replace these with your actual Google Form entry IDs
    
    // For now, we'll create a URL with query parameters
    // Note: This method has limitations due to CORS, so you may need to use a server-side proxy
    // or use the actual form submission method
    
    const params = new URLSearchParams();
    params.append('entry.XXXXXXX', formData.customerName); // Replace with actual entry ID
    params.append('entry.XXXXXXX', formData.customerEmail); // Replace with actual entry ID
    params.append('entry.XXXXXXX', formData.customerPhone); // Replace with actual entry ID
    params.append('entry.XXXXXXX', formData.customerAddress); // Replace with actual entry ID
    params.append('entry.XXXXXXX', formData.orderSummary); // Replace with actual entry ID
    params.append('entry.XXXXXXX', formData.totalAmount); // Replace with actual entry ID
    
    // Create a hidden iframe to submit the form
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.name = 'hidden_iframe';
    document.body.appendChild(iframe);
    
    // Create a form to submit
    const submitForm = document.createElement('form');
    submitForm.method = 'POST';
    submitForm.action = GOOGLE_FORM_URL;
    submitForm.target = 'hidden_iframe';
    
    // Add all parameters as hidden inputs
    params.forEach((value, key) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        submitForm.appendChild(input);
    });
    
    document.body.appendChild(submitForm);
    submitForm.submit();
    
    // Clean up after a delay
    setTimeout(() => {
        document.body.removeChild(submitForm);
        document.body.removeChild(iframe);
    }, 1000);
}

// Alternative method: Open Google Form in new window with pre-filled data
function openGoogleFormWithData(formData) {
    // This method opens Google Form in a new window
    // You'll need to set up your Google Form to accept URL parameters
    // and configure it to pre-fill fields
    
    const params = new URLSearchParams();
    params.append('entry.XXXXXXX', formData.customerName);
    params.append('entry.XXXXXXX', formData.customerEmail);
    params.append('entry.XXXXXXX', formData.customerPhone);
    params.append('entry.XXXXXXX', formData.customerAddress);
    params.append('entry.XXXXXXX', formData.orderSummary);
    params.append('entry.XXXXXXX', formData.totalAmount);
    
    const url = `${GOOGLE_FORM_URL}?${params.toString()}`;
    window.open(url, '_blank');
}

// Handle form submission
document.addEventListener('DOMContentLoaded', function() {
    const checkoutForm = document.getElementById('checkoutForm');
    const closeCheckoutBtn = document.getElementById('closeCheckout');
    const cancelCheckoutBtn = document.getElementById('cancelCheckout');
    
    // Close button events
    if (closeCheckoutBtn) {
        closeCheckoutBtn.addEventListener('click', closeCheckout);
    }
    
    if (cancelCheckoutBtn) {
        cancelCheckoutBtn.addEventListener('click', closeCheckout);
    }
    
    // Overlay click to close
    const overlay = document.getElementById('overlay');
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeCheckout();
        }
    });
    
    // Form submission
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                customerName: document.getElementById('customerName').value.trim(),
                customerEmail: document.getElementById('customerEmail').value.trim(),
                customerPhone: document.getElementById('customerPhone').value.trim(),
                customerAddress: document.getElementById('customerAddress').value.trim(),
                orderSummary: generateOrderSummaryText(),
                totalAmount: getCartTotal().toFixed(2)
            };
            
            // Validate form
            if (!formData.customerName || !formData.customerEmail || !formData.customerPhone || !formData.customerAddress) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.customerEmail)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Show loading state
            const submitBtn = checkoutForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;
            
            // Submit to Google Form
            try {
                // Method 1: Direct submission (may have CORS issues)
                // submitToGoogleForm(formData);
                
                // Method 2: Open in new window (recommended)
                // You need to configure your Google Form to accept URL parameters
                openGoogleFormWithData(formData);
                
                // Show success message
                alert('Thank you for your enquiry! Your order details have been submitted. We will contact you soon.');
                
                // Clear cart
                saveCart([]);
                if (typeof updateCartUI === 'function') {
                    updateCartUI();
                }
                
                // Close modal
                closeCheckout();
                
                // Redirect or reload
                window.location.reload();
                
            } catch (error) {
                console.error('Error submitting form:', error);
                alert('There was an error submitting your form. Please try again or contact us directly.');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});

// Generate order summary as text
function generateOrderSummaryText() {
    const cart = getCart();
    return cart.map(item => 
        `${item.name} - Qty: ${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}`
    ).join('; ');
}

// Instructions for setting up Google Form:
/*
1. Create a Google Form with the following fields:
   - Name (Short answer)
   - Email (Short answer)
   - Phone (Short answer)
   - Address (Paragraph)
   - Order Summary (Paragraph)
   - Total Amount (Short answer)

2. Get the form's entry IDs:
   - Open your Google Form
   - Click "Send" and copy the form link
   - The form ID is in the URL: /forms/d/e/FORM_ID/formResponse
   - To get entry IDs, inspect the form HTML or use Google Forms API

3. Update the GOOGLE_FORM_URL constant with your form's URL

4. Update the entry IDs in the submitToGoogleForm and openGoogleFormWithData functions
   - Replace 'entry.XXXXXXX' with your actual entry IDs

5. For pre-filling, enable "Get pre-filled link" in Google Forms settings
   - This allows URL parameters to pre-fill form fields
*/

