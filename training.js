// Training JavaScript for Bare Face Beauty
// Training inquiry form and page functionality

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('training-inquiry-form')) {
        initTrainingPage();
    }
});

function initTrainingPage() {
    setupTrainingForm();
    setupTrainingFAQ();
    setupScrollAnimations();
}

// Training inquiry form handler
function setupTrainingForm() {
    const trainingForm = document.getElementById('training-inquiry-form');
    
    if (trainingForm) {
        trainingForm.addEventListener('submit', handleTrainingInquiry);
        
        // Real-time validation
        const inputs = trainingForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateTrainingField);
            input.addEventListener('input', clearTrainingFieldError);
        });
    }
}

function handleTrainingInquiry(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'licenseType', 'experienceLevel', 'programInterest'];
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!data[field] || data[field].trim() === '') {
            showTrainingFieldError(field, 'This field is required');
            isValid = false;
        }
    });
    
    // Email validation
    if (data.email && !isValidEmail(data.email)) {
        showTrainingFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Phone validation
    if (data.phone && !isValidPhone(data.phone)) {
        showTrainingFieldError('phone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    if (isValid) {
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending Inquiry...';
        submitBtn.disabled = true;
        
        // Simulate sending inquiry
        setTimeout(() => {
            showTrainingNotification('Training inquiry sent successfully! I\'ll get back to you within 24 hours with detailed information.', 'success');
            e.target.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Scroll to top of form
            document.getElementById('training-inquiry').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }, 2000);
    }
}

function validateTrainingField(e) {
    const field = e.target;
    const value = field.value.trim();
    const fieldName = field.name;
    
    clearTrainingFieldError(fieldName);
    
    if (field.required && !value) {
        showTrainingFieldError(fieldName, 'This field is required');
        return false;
    }
    
    if (fieldName === 'email' && value && !isValidEmail(value)) {
        showTrainingFieldError(fieldName, 'Please enter a valid email address');
        return false;
    }
    
    if (fieldName === 'phone' && value && !isValidPhone(value)) {
        showTrainingFieldError(fieldName, 'Please enter a valid phone number');
        return false;
    }
    
    return true;
}

function showTrainingFieldError(fieldName, message) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (!field) return;
    
    field.style.borderColor = '#d32f2f';
    
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #d32f2f;
        font-size: 0.875rem;
        margin-top: 0.25rem;
        animation: fadeIn 0.3s ease-out;
    `;
    
    field.parentNode.appendChild(errorDiv);
}

function clearTrainingFieldError(fieldNameOrEvent) {
    const fieldName = typeof fieldNameOrEvent === 'string' ? fieldNameOrEvent : fieldNameOrEvent.target.name;
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (!field) return;
    
    field.style.borderColor = '';
    
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// Training FAQ functionality
function setupTrainingFAQ() {
    const faqItems = document.querySelectorAll('.training-faq .faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active', !isActive);
        });
    });
}

// Scroll animations for training page
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(`
        .benefit-card,
        .program-card,
        .requirement-item,
        .training-story-content,
        .training-instructor-image
    `);
    
    animatedElements.forEach((el, index) => {
        el.classList.add('animate-element');
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// Utility functions (reused from main script)
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleaned = phone.replace(/[\s\-\(\)]/g, '');
    return phoneRegex.test(cleaned) && cleaned.length >= 10;
}

function showTrainingNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentNode.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        max-width: 400px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#733335' : type === 'error' ? '#d32f2f' : '#733335'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.4s ease-out;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0;
        font-size: 1rem;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 6 seconds (longer for training inquiries)
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.4s ease-out';
            setTimeout(() => notification.remove(), 400);
        }
    }, 6000);
}

// Smooth scroll for internal links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }
});

// Add CSS for training page animations
const style = document.createElement('style');
style.textContent = `
    .animate-element {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease-out;
    }
    
    .animate-element.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .benefit-card {
        transition-delay: 0.1s;
    }
    
    .benefit-card:nth-child(2) {
        transition-delay: 0.2s;
    }
    
    .benefit-card:nth-child(3) {
        transition-delay: 0.3s;
    }
    
    .benefit-card:nth-child(4) {
        transition-delay: 0.4s;
    }
    
    .program-card {
        transition-delay: 0.1s;
    }
    
    .program-card:nth-child(2) {
        transition-delay: 0.2s;
    }
    
    .program-card:nth-child(3) {
        transition-delay: 0.3s;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
