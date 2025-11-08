/**
 * Main Application Module
 * Handles rendering, filtering, and interactions
 * Uses ES6 modules, Day.js, and JSON Server API
 */
import API from './api.js';
import { getTodayDate, formatTime, normalizeDate } from '../utils/dateHelper.js';
import Modal from './modal.js';
import '../../css/styles.css';
import '../../css/components.css';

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
    async init() {
        this.cacheElements();
        this.setInitialDate();
        this.attachEventListeners();
        await this.renderAppointments();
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
     * Set initial date to today using Day.js
     */
    setInitialDate() {
        this.currentDate = getTodayDate();
        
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
            this.elements.dateFilter.addEventListener('change', async (e) => {
                this.currentDate = e.target.value;
                await this.renderAppointments();
            });
        }

        // New appointment button
        if (this.elements.btnNewAppointment) {
            this.elements.btnNewAppointment.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                Modal.open();
            });
        } else {
            console.error('Botão "NOVO AGENDAMENTO" não encontrado!');
        }

        // Listen for appointment created event
        window.addEventListener('appointmentCreated', async (event) => {
            console.log('Evento appointmentCreated disparado!', event.detail);
            // Small delay to ensure modal is closed and DOM is ready
            setTimeout(async () => {
                console.log('Renderizando após criar agendamento...');
                await this.renderAppointments();
                this.showToast('Agendamento criado com sucesso!');
            }, 150);
        });
    },

    /**
     * Render all appointments for the current date
     */
    async renderAppointments() {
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

        try {
            const appointments = await API.getAppointmentsByDate(this.currentDate);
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
        } catch (error) {
            console.error('Erro ao renderizar agendamentos:', error);
            this.showToast('Erro ao carregar agendamentos. Verifique se o servidor está rodando.');
        }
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
            return;
        }

        const html = appointments.map(apt => {
            if (!apt.id) {
                console.error('Agendamento sem ID!', apt);
                apt.id = 'temp-' + Date.now() + '-' + Math.random();
            }
            return this.createAppointmentHTML(apt);
        }).join('');
        
        if (!html || html.trim() === '') {
            console.error(`HTML vazio para período ${period}!`, appointments);
            return;
        }
        
        container.innerHTML = html;

        // Attach remove event listeners to the newly created buttons
        const removeButtons = container.querySelectorAll('.btn-remove');
        
        removeButtons.forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const button = e.currentTarget;
                const id = button.getAttribute('data-id') || button.dataset.id;
                
                if (id) {
                    await this.handleRemoveAppointment(id);
                } else {
                    console.error('ID do agendamento não encontrado!');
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
        if (!appointment.id) {
            console.error('Agendamento sem ID!', appointment);
            appointment.id = 'temp-' + Date.now();
        }
        
        return `
            <div class="appointment-item">
                <span class="appointment-time">${formatTime(appointment.time)}</span>
                <div class="appointment-names">
                    <span class="pet-name">${this.escapeHtml(appointment.petName)}</span>
                    <span class="tutor-name">/ ${this.escapeHtml(appointment.tutorName)}</span>
                </div>
                <span class="appointment-service">${this.escapeHtml(appointment.service)}</span>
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
    async handleRemoveAppointment(id) {
        if (!id) {
            console.error('ID do agendamento não fornecido!');
            this.showToast('Erro: ID do agendamento não encontrado.');
            return;
        }
        
        if (confirm('Deseja realmente remover este agendamento?')) {
            try {
                const success = await API.deleteAppointment(id);
                
                if (success) {
                    await this.renderAppointments();
                    this.showToast('Agendamento removido com sucesso!');
                } else {
                    console.error('Falha ao remover agendamento. ID:', id);
                    this.showToast('Erro ao remover agendamento. Tente novamente.');
                }
            } catch (error) {
                console.error('Erro ao remover agendamento:', error);
                this.showToast('Erro ao remover agendamento. Verifique se o servidor está rodando.');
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
        this.togglePeriodSection('morningSection', false);
        this.togglePeriodSection('afternoonSection', false);
        this.togglePeriodSection('eveningSection', false);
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

        setTimeout(() => {
            this.elements.toast.classList.remove('show');
        }, 3000);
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

// Make App available globally for compatibility
window.App = App;

export default App;

