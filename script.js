// script.js
document.addEventListener('DOMContentLoaded', function() {
    const surveyForm = document.getElementById('survey-form');
    const submitButton = document.getElementById('submit');
    
    // Form submission handler
    surveyForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission
        
        // Validate required fields
        if (validateForm()) {
            // Collect form data
            const formData = collectFormData();
            
            // Display success message
            showSuccessMessage();
            
            // Log data to console (in real app, you'd send to server)
            console.log('Form submitted with data:', formData);
            
            // Optional: Reset form after submission
            // surveyForm.reset();
        }
    });
    
    // Real-time validation for number field
    const numberInput = document.getElementById('number');
    if (numberInput) {
        numberInput.addEventListener('input', function() {
            validateNumberField(this);
        });
    }
    
    // Real-time validation for email field
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            validateEmailField(this);
        });
    }
    
    // Form validation function
    function validateForm() {
        let isValid = true;
        
        // Validate name
        const nameInput = document.getElementById('name');
        if (!nameInput.value.trim()) {
            showError(nameInput, 'Name is required');
            isValid = false;
        } else {
            clearError(nameInput);
        }
        
        // Validate email
        const emailInput = document.getElementById('email');
        if (!emailInput.value.trim()) {
            showError(emailInput, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email address');
            isValid = false;
        } else {
            clearError(emailInput);
        }
        
        // Validate number (optional but if provided, check range)
        const numberInput = document.getElementById('number');
        if (numberInput.value && !validateNumberField(numberInput)) {
            isValid = false;
        }
        
        // Validate dropdown
        const dropdown = document.getElementById('dropdown');
        if (dropdown.value === 'Select one') {
            showError(dropdown, 'Please select a course');
            isValid = false;
        } else {
            clearError(dropdown);
        }
        
        return isValid;
    }
    
    // Email validation helper
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Number field validation
    function validateNumberField(input) {
        const value = input.value;
        const min = parseInt(input.min);
        const max = parseInt(input.max);
        
        if (value === '') {
            clearError(input);
            return true;
        }
        
        if (isNaN(value) || value < min || value > max) {
            showError(input, `Age must be between ${min} and ${max}`);
            return false;
        } else {
            clearError(input);
            return true;
        }
    }
    
    // Email field validation
    function validateEmailField(input) {
        if (input.value && !isValidEmail(input.value)) {
            showError(input, 'Please enter a valid email address');
            return false;
        } else {
            clearError(input);
            return true;
        }
    }
    
    // Show error message
    function showError(input, message) {
        clearError(input);
        
        // Add error class
        input.style.border = '2px solid red';
        
        // Create error message element
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.style.color = 'red';
        errorElement.style.fontSize = '12px';
        errorElement.style.marginTop = '5px';
        errorElement.textContent = message;
        
        // Insert after the input
        input.parentNode.appendChild(errorElement);
    }
    
    // Clear error message
    function clearError(input) {
        input.style.border = '';
        
        const existingError = input.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
    }
    
    // Collect all form data
    function collectFormData() {
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            age: document.getElementById('number').value || 'Not provided',
            course: document.getElementById('dropdown').value,
            recommendation: getSelectedRadioValue('reco'),
            yearLevel: getSelectedCheckboxValues('name'),
            suggestions: document.querySelector('textarea').value
        };
        
        return formData;
    }
    
    // Get selected radio button value
    function getSelectedRadioValue(name) {
        const selected = document.querySelector(`input[name="${name}"]:checked`);
        return selected ? selected.nextElementSibling.textContent : 'Not selected';
    }
    
    // Get selected checkbox values
    function getSelectedCheckboxValues(name) {
        const checkboxes = document.querySelectorAll(`input[name="${name}"]:checked`);
        const values = Array.from(checkboxes).map(cb => cb.nextElementSibling.textContent);
        return values.length > 0 ? values.join(', ') : 'None selected';
    }
    
    // Show success message
    function showSuccessMessage() {
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.style.backgroundColor = '#4CAF50';
        successMessage.style.color = 'white';
        successMessage.style.padding = '15px';
        successMessage.style.borderRadius = '5px';
        successMessage.style.margin = '20px 0';
        successMessage.style.textAlign = 'center';
        successMessage.innerHTML = `
            <h3>Thank You!</h3>
            <p>Your survey response has been submitted successfully.</p>
        `;
        
        // Insert before the form
        surveyForm.parentNode.insertBefore(successMessage, surveyForm);
        
        // Remove message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    }
    
    // Add some interactive features
    submitButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.2s';
    });
    
    submitButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});