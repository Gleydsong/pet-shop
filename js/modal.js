

const Modal = {
    overlay: null,
    form: null,
    closeBtn: null,
    phoneInput: null,

    /**
     * Initialize modal functionality
     */
    init() {
        this.overlay = document.getElementById('modalOverlay');
        this.form = document.getElementById('appointmentForm');
        this.closeBtn = document.getElementById('btnCloseModal');
        this.phoneInput = document.getElementById('phone');

        this.attachEventListeners();
        this.setupInputMasks();
    },

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        // Close modal on button click
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.close());
        }

        // Close modal on overlay click
        if (this.overlay) {
            this.overlay.addEventListener('click', (e) => {
                if (e.target === this.overlay) {
                    this.close();
                }
            });
        }

        // Close modal on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen()) {
                this.close();
            }
        });

        // Form submit handler
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    },

    /**
     * Setup input masks for phone
     */
    setupInputMasks() {
        if (this.phoneInput) {
            this.phoneInput.addEventListener('input', (e) => {
                this.applyPhoneMask(e.target);
            });
        }
    },

    /**
     * Apply phone mask (00) 0 0000-0000
     * @param {HTMLInputElement} input - The phone input element
     */
    applyPhoneMask(input) {
        let value = input.value.replace(/\D/g, '');
        
        if (value.length > 11) {
            value = value.slice(0, 11);
        }

        if (value.length > 6) {
            value = value.replace(/^(\d{2})(\d{1})(\d{4})(\d{0,4}).*/, '($1) $2 $3-$4');
        } else if (value.length > 2) {
            value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
        } else if (value.length > 0) {
            value = value.replace(/^(\d*)/, '($1');
        }

        input.value = value;
    },

    /**
     * Open modal
     */
    open() {
        // Ensure overlay is found
        if (!this.overlay) {
            this.overlay = document.getElementById('modalOverlay');
        }
        
        if (this.overlay) {
            // Reset form BEFORE opening to ensure all fields are empty
            this.resetForm();
            
            // Clear all form fields explicitly
            this.clearAllFields();
            
            this.overlay.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Focus first input after modal opens
            setTimeout(() => {
                if (this.form) {
                    const firstInput = this.form.querySelector('input');
                    if (firstInput) firstInput.focus();
                }
            }, 300);
        } else {
            console.error('Modal overlay não encontrado! Verifique se o elemento #modalOverlay existe no HTML.');
        }
    },

    /**
     * Close modal
     */
    close() {
        if (this.overlay) {
            this.overlay.classList.remove('active');
            document.body.style.overflow = '';
            
            // Reset form after animation
            setTimeout(() => {
                this.resetForm();
            }, 200);
        }
    },

    /**
     * Check if modal is open
     * @returns {boolean}
     */
    isOpen() {
        return this.overlay && this.overlay.classList.contains('active');
    },

    /**
     * Handle form submission
     * @param {Event} e - Submit event
     */
    handleSubmit(e) {
        e.preventDefault();

        // Get form data
        const formData = this.getFormData();

        // Validate form
        const validation = this.validateForm(formData);
        if (!validation.isValid) {
            this.showValidationError(validation.message);
            return;
        }

        // Check for duplicate time slot
        const storage = window.Storage || Storage;
        if (storage.hasAppointmentAtDateTime(formData.date, formData.time)) {
            this.showValidationError('Já existe um agendamento para este horário nesta data.');
            return;
        }

        // Save appointment
        try {
            storage.saveAppointment(formData);
            
            // Clear form before closing
            this.resetForm();
            this.clearAllFields();
            
            this.close();
            
            // Trigger custom event for app.js to handle
            window.dispatchEvent(new CustomEvent('appointmentCreated', { 
                detail: formData 
            }));
        } catch (error) {
            console.error('Erro ao salvar agendamento:', error);
            this.showValidationError('Erro ao salvar agendamento. Tente novamente.');
        }
    },

    /**
     * Get form data
     * @returns {Object} Form data object
     */
    getFormData() {
        return {
            tutorName: document.getElementById('tutorName').value.trim(),
            petName: document.getElementById('petName').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            service: document.getElementById('service').value.trim(),
            date: document.getElementById('appointmentDate').value,
            time: document.getElementById('appointmentTime').value
        };
    },

    /**
     * Validate form data
     * @param {Object} data - Form data
     * @returns {Object} Validation result with isValid and message
     */
    validateForm(data) {
        if (!data.tutorName) {
            return { isValid: false, message: 'Por favor, informe o nome do tutor.' };
        }

        if (!data.petName) {
            return { isValid: false, message: 'Por favor, informe o nome do pet.' };
        }

        if (!data.phone) {
            return { isValid: false, message: 'Por favor, informe o telefone.' };
        }

        // Validate phone format
        const phoneDigits = data.phone.replace(/\D/g, '');
        if (phoneDigits.length < 10) {
            return { isValid: false, message: 'Telefone inválido. Digite um número completo.' };
        }

        if (!data.service) {
            return { isValid: false, message: 'Por favor, informe a descrição do serviço.' };
        }

        if (!data.date) {
            return { isValid: false, message: 'Por favor, selecione uma data.' };
        }

        if (!data.time) {
            return { isValid: false, message: 'Por favor, selecione um horário.' };
        }

        // Validate time is within business hours (09:00 - 21:00)
        const [hours, minutes] = data.time.split(':').map(Number);
        if (hours < 9 || hours >= 21) {
            return { isValid: false, message: 'Horário deve estar entre 09:00 e 21:00.' };
        }

        return { isValid: true, message: '' };
    },

    /**
     * Show validation error
     * @param {string} message - Error message
     */
    showValidationError(message) {
        // Use the toast system from app.js if available
        if (window.App && window.App.showToast) {
            window.App.showToast(message);
        } else {
            alert(message);
        }
    },

    /**
     * Reset form
     */
    resetForm() {
        if (this.form) {
            this.form.reset();
        }
    },

    /**
     * Clear all form fields explicitly
     */
    clearAllFields() {
        const tutorName = document.getElementById('tutorName');
        const petName = document.getElementById('petName');
        const phone = document.getElementById('phone');
        const service = document.getElementById('service');
        const appointmentDate = document.getElementById('appointmentDate');
        const appointmentTime = document.getElementById('appointmentTime');

        if (tutorName) tutorName.value = '';
        if (petName) petName.value = '';
        if (phone) phone.value = '';
        if (service) service.value = '';
        if (appointmentDate) appointmentDate.value = '';
        if (appointmentTime) appointmentTime.value = '';
    },

    /**
     * Get today's date in YYYY-MM-DD format
     * @returns {string} Today's date
     */
    getTodayDate() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }
};

// Make Modal available globally
window.Modal = Modal;

// Initialize modal when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Modal.init());
} else {
    Modal.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Modal;
}

