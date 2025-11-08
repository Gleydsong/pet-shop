/**
 * API Service Module
 * Handles all HTTP requests to JSON Server
 */

const API_BASE_URL = '/api';

/**
 * API Service Object
 */
const API = {
    /**
     * Make HTTP request
     * @param {string} endpoint - API endpoint
     * @param {Object} options - Fetch options
     * @returns {Promise} Fetch promise
     */
    async request(endpoint, options = {}) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers,
                },
                ...options,
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Request Error:', error);
            throw error;
        }
    },

    /**
     * Get all appointments
     * @returns {Promise<Array>} Array of appointments
     */
    async getAppointments() {
        try {
            const data = await this.request('/appointments');
            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.error('Error fetching appointments:', error);
            return [];
        }
    },

    /**
     * Get appointment by ID
     * @param {string|number} id - Appointment ID
     * @returns {Promise<Object|null>} Appointment object or null
     */
    async getAppointmentById(id) {
        try {
            return await this.request(`/appointments/${id}`);
        } catch (error) {
            console.error('Error fetching appointment:', error);
            return null;
        }
    },

    /**
     * Get appointments filtered by date
     * @param {string} date - Date in YYYY-MM-DD format
     * @returns {Promise<Array>} Array of appointments for the date
     */
    async getAppointmentsByDate(date) {
        try {
            // Normalize date for comparison
            const normalizedDate = date ? date.split('T')[0] : date;
            const appointments = await this.getAppointments();
            
            return appointments.filter(apt => {
                const aptDate = apt.date ? apt.date.split('T')[0] : apt.date;
                return aptDate === normalizedDate;
            });
        } catch (error) {
            console.error('Error filtering appointments by date:', error);
            return [];
        }
    },

    /**
     * Create new appointment
     * @param {Object} appointmentData - Appointment data
     * @returns {Promise<Object>} Created appointment
     */
    async createAppointment(appointmentData) {
        try {
            return await this.request('/appointments', {
                method: 'POST',
                body: JSON.stringify({
                    ...appointmentData,
                    createdAt: new Date().toISOString(),
                }),
            });
        } catch (error) {
            console.error('Error creating appointment:', error);
            throw error;
        }
    },

    /**
     * Update appointment
     * @param {string|number} id - Appointment ID
     * @param {Object} appointmentData - Updated appointment data
     * @returns {Promise<Object>} Updated appointment
     */
    async updateAppointment(id, appointmentData) {
        try {
            return await this.request(`/appointments/${id}`, {
                method: 'PUT',
                body: JSON.stringify(appointmentData),
            });
        } catch (error) {
            console.error('Error updating appointment:', error);
            throw error;
        }
    },

    /**
     * Delete appointment
     * @param {string|number} id - Appointment ID
     * @returns {Promise<boolean>} True if deleted successfully
     */
    async deleteAppointment(id) {
        try {
            await this.request(`/appointments/${id}`, {
                method: 'DELETE',
            });
            return true;
        } catch (error) {
            console.error('Error deleting appointment:', error);
            return false;
        }
    },

    /**
     * Check if appointment exists at date and time
     * @param {string} date - Date in YYYY-MM-DD format
     * @param {string} time - Time in HH:MM format
     * @returns {Promise<boolean>} True if appointment exists
     */
    async hasAppointmentAtDateTime(date, time) {
        try {
            const appointments = await this.getAppointmentsByDate(date);
            return appointments.some(apt => apt.time === time);
        } catch (error) {
            console.error('Error checking appointment:', error);
            return false;
        }
    },
};

export default API;

