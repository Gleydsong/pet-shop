/**
 * Storage Module - LocalStorage Management
 * Handles all CRUD operations for appointments
 */

const Storage = {
    STORAGE_KEY: 'petshop_appointments',

    /**
     * Get all appointments from LocalStorage
     * @returns {Array} Array of appointment objects
     */
    getAppointments() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return [];
        }
    },

    /**
     * Save a new appointment to LocalStorage
     * @param {Object} appointmentData - The appointment data to save
     * @returns {Object} The saved appointment with generated ID
     */
    saveAppointment(appointmentData) {
        try {
            const appointments = this.getAppointments();
            
            // Create new appointment object with unique ID
            const newAppointment = {
                id: this.generateId(),
                tutorName: appointmentData.tutorName,
                petName: appointmentData.petName,
                phone: appointmentData.phone,
                service: appointmentData.service,
                date: appointmentData.date,
                time: appointmentData.time,
                createdAt: new Date().toISOString()
            };

            // Add to appointments array
            appointments.push(newAppointment);

            // Save to localStorage
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(appointments));

            return newAppointment;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            throw error;
        }
    },

    /**
     * Delete an appointment by ID
     * @param {string} id - The appointment ID to delete
     * @returns {boolean} True if deleted successfully
     */
    deleteAppointment(id) {
        try {
            if (!id) {
                console.error('ID não fornecido para deleteAppointment');
                return false;
            }
            
            const appointments = this.getAppointments();
            const initialLength = appointments.length;
            const filteredAppointments = appointments.filter(apt => apt.id !== id);
            
            // Check if any appointment was actually removed
            if (filteredAppointments.length === initialLength) {
                console.warn('Nenhum agendamento encontrado com o ID:', id);
                return false;
            }
            
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filteredAppointments));
            return true;
        } catch (error) {
            console.error('Error deleting from localStorage:', error);
            return false;
        }
    },

    /**
     * Get appointment by ID
     * @param {string} id - The appointment ID
     * @returns {Object|null} The appointment object or null if not found
     */
    getAppointmentById(id) {
        const appointments = this.getAppointments();
        return appointments.find(apt => apt.id === id) || null;
    },

    /**
     * Get appointments filtered by date
     * @param {string} date - Date in YYYY-MM-DD format
     * @returns {Array} Array of appointments for the specified date
     */
    getAppointmentsByDate(date) {
        const appointments = this.getAppointments();
        // Normalize dates for comparison (remove time if present)
        const normalizedDate = date ? date.split('T')[0] : date;
        const filtered = appointments.filter(apt => {
            const aptDate = apt.date ? apt.date.split('T')[0] : apt.date;
            return aptDate === normalizedDate;
        });
        console.log(`Filtrando agendamentos: data buscada="${normalizedDate}", encontrados=${filtered.length}`, filtered);
        return filtered;
    },

    /**
     * Check if an appointment already exists for the same date and time
     * @param {string} date - Date in YYYY-MM-DD format
     * @param {string} time - Time in HH:MM format
     * @returns {boolean} True if appointment exists
     */
    hasAppointmentAtDateTime(date, time) {
        const appointments = this.getAppointmentsByDate(date);
        return appointments.some(apt => apt.time === time);
    },

    /**
     * Generate a unique ID for appointments
     * @returns {string} Unique ID
     */
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    /**
     * Clear all appointments (for testing purposes)
     */
    clearAll() {
        localStorage.removeItem(this.STORAGE_KEY);
    },

    /**
     * Get appointments count
     * @returns {number} Total number of appointments
     */
    getCount() {
        return this.getAppointments().length;
    }
};

// Make Storage available globally
window.Storage = Storage;

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Storage;
}

