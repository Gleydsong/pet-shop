/**
 * Main Application Module
 * Handles rendering, filtering, and interactions
 */

const App = {
    currentDate: null,
    
    // DOM Elements
    elements: {
        dateFilter: null,
        btnNewAppointment: null,
        morningSection: null,
        afternoonSection: null,
        eveningSection: null,
        morningClients: null,
        afternoonClients: null,
        eveningClients: null,
        emptyState: null,
        toast: null,
        toastMessage: null
    },

    /**
     * Initialize the application
     */
    init() {
        this.cacheElements();
        this.setInitialDate();
        this.attachEventListeners();
        this.renderAppointments();
    },

    /**
     * Cache DOM elements
     */
    cacheElements() {
        this.elements.dateFilter = document.getElementById('dateFilter');
        this.elements.btnNewAppointment = document.getElementById('btnNewAppointment');
        this.elements.morningSection = document.getElementById('morningSection');
        this.elements.afternoonSection = document.getElementById('afternoonSection');
        this.elements.eveningSection = document.getElementById('eveningSection');
        this.elements.morningClients = document.getElementById('morningClients');
        this.elements.afternoonClients = document.getElementById('afternoonClients');
        this.elements.eveningClients = document.getElementById('eveningClients');
        this.elements.emptyState = document.getElementById('emptyState');
        this.elements.toast = document.getElementById('toast');
        this.elements.toastMessage = document.getElementById('toastMessage');
        
        // Debug: verify elements were found
        if (!this.elements.morningClients || !this.elements.afternoonClients || !this.elements.eveningClients) {
            console.error('Alguns elementos de container não foram encontrados!', {
                morningClients: !!this.elements.morningClients,
                afternoonClients: !!this.elements.afternoonClients,
                eveningClients: !!this.elements.eveningClients
            });
        }
    },

    /**
     * Set initial date to today
     */
    setInitialDate() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        this.currentDate = `${year}-${month}-${day}`;
        
        if (this.elements.dateFilter) {
            this.elements.dateFilter.value = this.currentDate;
        }
    },

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        // Date filter change
        if (this.elements.dateFilter) {
            this.elements.dateFilter.addEventListener('change', (e) => {
                this.currentDate = e.target.value;
                this.renderAppointments();
            });
        }

        // New appointment button
        if (this.elements.btnNewAppointment) {
            this.elements.btnNewAppointment.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                // Try to use Modal directly
                if (window.Modal && typeof window.Modal.open === 'function') {
                    window.Modal.open();
                } else if (typeof Modal !== 'undefined' && typeof Modal.open === 'function') {
                    Modal.open();
                } else {
                    console.error('Modal não está disponível. Verifique se modal.js foi carregado corretamente.');
                    // Fallback: try to open modal manually
                    const overlay = document.getElementById('modalOverlay');
                    if (overlay) {
                        overlay.classList.add('active');
                        document.body.style.overflow = 'hidden';
                    }
                }
            });
        } else {
            console.error('Botão "NOVO AGENDAMENTO" não encontrado!');
        }

        // Listen for appointment created event
        window.addEventListener('appointmentCreated', (event) => {
            console.log('Evento appointmentCreated disparado!', event.detail);
            // Small delay to ensure modal is closed and DOM is ready
            setTimeout(() => {
                console.log('Renderizando após criar agendamento...');
                this.renderAppointments();
                this.showToast('Agendamento criado com sucesso!');
            }, 150);
        });
    },

    /**
     * Render all appointments for the current date
     */
    renderAppointments() {
        // Ensure Storage is available
        const storage = window.Storage || Storage;
        
        if (!storage) {
            console.error('Storage não está disponível!');
            return;
        }

        if (!this.currentDate) {
            console.error('Data atual não definida!');
            return;
        }

        // Ensure elements are cached
        if (!this.elements.morningClients) {
            this.elements.morningClients = document.getElementById('morningClients');
        }
        if (!this.elements.afternoonClients) {
            this.elements.afternoonClients = document.getElementById('afternoonClients');
        }
        if (!this.elements.eveningClients) {
            this.elements.eveningClients = document.getElementById('eveningClients');
        }

        // Clear all containers first to ensure clean state
        if (this.elements.morningClients) this.elements.morningClients.innerHTML = '';
        if (this.elements.afternoonClients) this.elements.afternoonClients.innerHTML = '';
        if (this.elements.eveningClients) this.elements.eveningClients.innerHTML = '';

        // Get all appointments first to debug
        const allAppointments = storage.getAppointments();
        console.log('Todos os agendamentos no Storage:', allAppointments);
        console.log('Data atual do filtro:', this.currentDate);
        
        const appointments = storage.getAppointmentsByDate(this.currentDate);
        console.log('Agendamentos filtrados para a data:', appointments);

        if (appointments.length === 0) {
            console.log('Nenhum agendamento encontrado para a data:', this.currentDate);
            this.showEmptyState();
            // Hide all period sections when empty
            this.togglePeriodSection('morningSection', false);
            this.togglePeriodSection('afternoonSection', false);
            this.togglePeriodSection('eveningSection', false);
            return;
        }

        this.hideEmptyState();

        // Group appointments by period
        const grouped = this.groupAppointmentsByPeriod(appointments);
        console.log('Agendamentos agrupados:', grouped);

        // Render each period (this will clear and populate containers)
        this.renderPeriod('morning', grouped.morning, this.elements.morningClients);
        this.renderPeriod('afternoon', grouped.afternoon, this.elements.afternoonClients);
        this.renderPeriod('evening', grouped.evening, this.elements.eveningClients);

        // Show/hide period sections based on content
        // Always show sections that have appointments
        const morningSection = document.getElementById('morningSection');
        const afternoonSection = document.getElementById('afternoonSection');
        const eveningSection = document.getElementById('eveningSection');
        
        if (grouped.morning.length > 0) {
            if (morningSection) {
                morningSection.style.display = '';
                morningSection.style.visibility = 'visible';
            }
        } else {
            if (morningSection) morningSection.style.display = 'none';
        }
        
        if (grouped.afternoon.length > 0) {
            if (afternoonSection) {
                afternoonSection.style.display = '';
                afternoonSection.style.visibility = 'visible';
            }
        } else {
            if (afternoonSection) afternoonSection.style.display = 'none';
        }
        
        if (grouped.evening.length > 0) {
            if (eveningSection) {
                eveningSection.style.display = '';
                eveningSection.style.visibility = 'visible';
            }
        } else {
            if (eveningSection) eveningSection.style.display = 'none';
        }
        
        console.log('Estado das seções após renderização:', {
            morning: { visible: grouped.morning.length > 0, display: morningSection?.style.display },
            afternoon: { visible: grouped.afternoon.length > 0, display: afternoonSection?.style.display },
            evening: { visible: grouped.evening.length > 0, display: eveningSection?.style.display }
        });
    },

    /**
     * Group appointments by period (morning, afternoon, evening)
     * @param {Array} appointments - Array of appointments
     * @returns {Object} Grouped appointments
     */
    groupAppointmentsByPeriod(appointments) {
        const grouped = {
            morning: [],
            afternoon: [],
            evening: []
        };

        appointments.forEach(apt => {
            const [hours] = apt.time.split(':').map(Number);
            
            if (hours >= 9 && hours < 13) {
                grouped.morning.push(apt);
            } else if (hours >= 13 && hours < 18) {
                grouped.afternoon.push(apt);
            } else if (hours >= 18 && hours < 21) {
                grouped.evening.push(apt);
            }
        });

        // Sort each period by time
        Object.keys(grouped).forEach(period => {
            grouped[period].sort((a, b) => a.time.localeCompare(b.time));
        });

        return grouped;
    },

    /**
     * Render appointments for a specific period
     * @param {string} period - Period name
     * @param {Array} appointments - Appointments for this period
     * @param {HTMLElement} container - Container element
     */
    renderPeriod(period, appointments, container) {
        if (!container) {
            console.error(`Container não encontrado para período: ${period}`);
            return;
        }

        // Always clear the container first
        container.innerHTML = '';

        if (appointments.length === 0) {
            // Container is already empty, no need to do anything
            return;
        }

        console.log(`Renderizando ${appointments.length} agendamento(s) para período ${period}:`, appointments);

        const html = appointments.map(apt => {
            if (!apt.id) {
                console.error('Agendamento sem ID!', apt);
                apt.id = 'temp-' + Date.now() + '-' + Math.random();
            }
            const htmlItem = this.createAppointmentHTML(apt);
            console.log(`HTML gerado para agendamento ${apt.id}:`, htmlItem.substring(0, 100));
            return htmlItem;
        }).join('');
        
        if (!html || html.trim() === '') {
            console.error(`HTML vazio para período ${period}!`, appointments);
            return;
        }
        
        console.log(`Inserindo HTML no container ${period}, tamanho:`, html.length);
        container.innerHTML = html;
        
        // Verify the HTML was inserted
        const insertedHTML = container.innerHTML;
        console.log(`Verificação: Container ${period} tem ${insertedHTML.length} caracteres após inserção`);
        
        if (insertedHTML.length === 0) {
            console.error(`ERRO: HTML não foi inserido no container ${period}!`);
        }

        // Attach remove event listeners to the newly created buttons
        const removeButtons = container.querySelectorAll('.btn-remove');
        
        removeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                // Use currentTarget which always points to the element with the listener
                const button = e.currentTarget;
                const id = button.getAttribute('data-id') || button.dataset.id;
                
                if (id) {
                    this.handleRemoveAppointment(id);
                } else {
                    console.error('ID do agendamento não encontrado!', {
                        button: button,
                        dataset: button.dataset,
                        attributes: Array.from(button.attributes).map(attr => ({ name: attr.name, value: attr.value }))
                    });
                }
            });
        });
    },

    /**
     * Create HTML for a single appointment
     * @param {Object} appointment - Appointment data
     * @returns {string} HTML string
     */
    createAppointmentHTML(appointment) {
        // Ensure ID exists
        if (!appointment.id) {
            console.error('Agendamento sem ID!', appointment);
            appointment.id = 'temp-' + Date.now();
        }
        
        return `
            <div class="appointment-item">
                <div class="appointment-info">
                    <span class="appointment-time">${this.formatTime(appointment.time)}</span>
                    <div class="appointment-names">
                        <span class="pet-name">${this.escapeHtml(appointment.petName)}</span>
                        <span class="tutor-name">/ ${this.escapeHtml(appointment.tutorName)}</span>
                    </div>
                    <span class="appointment-service">${this.escapeHtml(appointment.service)}</span>
                </div>
                <div class="appointment-actions">
                    <button type="button" class="btn-remove" data-id="${this.escapeHtml(String(appointment.id))}" aria-label="Remover agendamento">
                        Remover agendamento
                    </button>
                </div>
            </div>
        `;
    },

    /**
     * Handle remove appointment
     * @param {string} id - Appointment ID
     */
    handleRemoveAppointment(id) {
        if (!id) {
            console.error('ID do agendamento não fornecido!');
            this.showToast('Erro: ID do agendamento não encontrado.');
            return;
        }
        
        if (confirm('Deseja realmente remover este agendamento?')) {
            const storage = window.Storage || Storage;
            
            if (!storage) {
                console.error('Storage não está disponível!');
                this.showToast('Erro: Sistema de armazenamento não disponível.');
                return;
            }
            
            const success = storage.deleteAppointment(id);
            
            if (success) {
                // Immediately re-render to update the UI
                this.renderAppointments();
                this.showToast('Agendamento removido com sucesso!');
            } else {
                console.error('Falha ao remover agendamento. ID:', id);
                this.showToast('Erro ao remover agendamento. Tente novamente.');
            }
        }
    },

    /**
     * Toggle period section visibility
     * @param {string} sectionId - Section ID
     * @param {boolean} show - Show or hide
     */
    togglePeriodSection(sectionId, show) {
        const section = document.getElementById(sectionId);
        if (section) {
            if (show) {
                section.style.display = '';
                section.style.visibility = 'visible';
            } else {
                // Hide section if there are no appointments
                section.style.display = 'none';
            }
        } else {
            console.error(`Seção não encontrada: ${sectionId}`);
        }
    },

    /**
     * Show empty state
     */
    showEmptyState() {
        if (this.elements.emptyState) {
            this.elements.emptyState.style.display = 'block';
        }
        // Ensure all period sections are hidden
        this.togglePeriodSection('morningSection', false);
        this.togglePeriodSection('afternoonSection', false);
        this.togglePeriodSection('eveningSection', false);
        // Ensure all containers are empty
        if (this.elements.morningClients) this.elements.morningClients.innerHTML = '';
        if (this.elements.afternoonClients) this.elements.afternoonClients.innerHTML = '';
        if (this.elements.eveningClients) this.elements.eveningClients.innerHTML = '';
    },

    /**
     * Hide empty state
     */
    hideEmptyState() {
        if (this.elements.emptyState) {
            this.elements.emptyState.style.display = 'none';
        }
    },

    /**
     * Show toast notification
     * @param {string} message - Message to show
     */
    showToast(message) {
        if (!this.elements.toast || !this.elements.toastMessage) return;

        this.elements.toastMessage.textContent = message;
        this.elements.toast.classList.add('show');

        // Hide after 3 seconds
        setTimeout(() => {
            this.elements.toast.classList.remove('show');
        }, 3000);
    },

    /**
     * Format time to HH:MM
     * @param {string} time - Time in HH:MM format
     * @returns {string} Formatted time
     */
    formatTime(time) {
        return time;
    },

    /**
     * Escape HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
};

// Make App available globally for modal.js
window.App = App;

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    App.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = App;
}

