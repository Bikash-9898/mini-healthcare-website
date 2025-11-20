// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Form Step Management
let currentStep = 1;
const totalSteps = 4;
let formData = {
    doctor: '',
    specialty: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    reason: '',
    insurance: '',
    previousVisit: ''
};

// Initialize form
document.addEventListener('DOMContentLoaded', () => {
    // Set minimum date to today
    const dateInput = document.getElementById('apptDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
    
    // Doctor selection
    document.querySelectorAll('.doctor-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.doctor-option').forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            formData.doctor = option.dataset.doctor;
            formData.specialty = option.dataset.specialty;
            updateSummary();
        });
    });
    
    // Date selection
    if (dateInput) {
        dateInput.addEventListener('change', (e) => {
            formData.date = e.target.value;
            updateSummary();
        });
    }
    
    // Time slot selection
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.addEventListener('click', () => {
            document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
            slot.classList.add('selected');
            formData.time = slot.dataset.time;
            updateSummary();
        });
    });
    
    // Form inputs
    document.getElementById('fullName')?.addEventListener('input', (e) => {
        formData.name = e.target.value;
        updateSummary();
    });
    
    document.getElementById('email')?.addEventListener('input', (e) => {
        formData.email = e.target.value;
    });
    
    document.getElementById('phone')?.addEventListener('input', (e) => {
        formData.phone = e.target.value;
    });
    
    document.getElementById('age')?.addEventListener('input', (e) => {
        formData.age = e.target.value;
    });
    
    document.getElementById('gender')?.addEventListener('change', (e) => {
        formData.gender = e.target.value;
    });
    
    document.getElementById('reason')?.addEventListener('input', (e) => {
        formData.reason = e.target.value;
    });
    
    document.getElementById('insurance')?.addEventListener('input', (e) => {
        formData.insurance = e.target.value;
    });
    
    document.getElementById('previousVisit')?.addEventListener('change', (e) => {
        formData.previousVisit = e.target.value;
    });
});

// Navigation functions
function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < totalSteps) {
            document.getElementById(`step${currentStep}`).classList.remove('active');
            currentStep++;
            document.getElementById(`step${currentStep}`).classList.add('active');
            updateSummary();
        }
    }
}

function prevStep() {
    if (currentStep > 1) {
        document.getElementById(`step${currentStep}`).classList.remove('active');
        currentStep--;
        document.getElementById(`step${currentStep}`).classList.add('active');
    }
}

// Validation
function validateCurrentStep() {
    switch (currentStep) {
        case 1:
            if (!formData.doctor) {
                alert('Please select a doctor');
                return false;
            }
            return true;
        case 2:
            if (!formData.date) {
                alert('Please select a date');
                return false;
            }
            if (!formData.time) {
                alert('Please select a time slot');
                return false;
            }
            return true;
        case 3:
            const name = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            
            if (!name || !email || !phone) {
                alert('Please fill in all required fields');
                return false;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return false;
            }
            
            // Phone validation
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(phone) || phone.replace(/\D/g, '').length < 10) {
                alert('Please enter a valid phone number');
                return false;
            }
            
            return true;
        case 4:
            const terms = document.getElementById('terms');
            if (!terms.checked) {
                alert('Please agree to the Terms & Conditions');
                return false;
            }
            return true;
        default:
            return true;
    }
}

// Update summary sidebar
function updateSummary() {
    document.getElementById('summaryDoctor').textContent = formData.doctor || 'Not selected';
    document.getElementById('summarySpecialty').textContent = formData.specialty || '-';
    
    if (formData.date) {
        const date = new Date(formData.date);
        document.getElementById('summaryDate').textContent = date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } else {
        document.getElementById('summaryDate').textContent = 'Not selected';
    }
    
    if (formData.time) {
        const [hours, minutes] = formData.time.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        document.getElementById('summaryTime').textContent = `${displayHour}:${minutes} ${ampm}`;
    } else {
        document.getElementById('summaryTime').textContent = 'Not selected';
    }
    
    document.getElementById('summaryPatient').textContent = formData.name || '-';
}

// Form submission
const appointmentForm = document.getElementById('appointmentForm');
if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!validateCurrentStep()) {
            return;
        }
        
        // Generate appointment ID
        const appointmentId = 'APT-' + Date.now();
        
        // Show success modal
        document.getElementById('appointmentId').textContent = appointmentId;
        document.getElementById('successModal').classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // In a real application, you would send this data to a server
        console.log('Appointment Data:', {
            ...formData,
            appointmentId: appointmentId
        });
    });
}

// Close success modal
function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        
        // Reset form and redirect
        appointmentForm.reset();
        formData = {
            doctor: '',
            specialty: '',
            date: '',
            time: '',
            name: '',
            email: '',
            phone: '',
            age: '',
            gender: '',
            reason: '',
            insurance: '',
            previousVisit: ''
        };
        
        // Reset to first step
        document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
        currentStep = 1;
        document.getElementById('step1').classList.add('active');
        
        // Reset selections
        document.querySelectorAll('.doctor-option').forEach(opt => opt.classList.remove('selected'));
        document.querySelectorAll('.time-slot').forEach(slot => slot.classList.remove('selected'));
        updateSummary();
    }
}

// Close modal when clicking outside
const successModal = document.getElementById('successModal');
if (successModal) {
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            closeSuccessModal();
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

