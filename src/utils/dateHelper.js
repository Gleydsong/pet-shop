/**
 * Date Helper Module using Day.js
 * Provides date manipulation utilities
 */
import dayjs from 'dayjs';
import 'dayjs/locale/pt-br';

// Configure Day.js to use Portuguese locale
dayjs.locale('pt-br');

/**
 * Format date to DD/MM/YYYY
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date
 */
export function formatDate(date) {
    if (!date) return '';
    return dayjs(date).format('DD/MM/YYYY');
}

/**
 * Format time to HH:MM
 * @param {string} time - Time string (HH:MM)
 * @returns {string} Formatted time
 */
export function formatTime(time) {
    if (!time) return '';
    return time;
}

/**
 * Get today's date in YYYY-MM-DD format
 * @returns {string} Today's date
 */
export function getTodayDate() {
    return dayjs().format('YYYY-MM-DD');
}

/**
 * Check if date is today
 * @param {string} date - Date to check
 * @returns {boolean} True if date is today
 */
export function isToday(date) {
    if (!date) return false;
    return dayjs(date).isSame(dayjs(), 'day');
}

/**
 * Check if date is valid
 * @param {string} date - Date to validate
 * @returns {boolean} True if date is valid
 */
export function isValidDate(date) {
    if (!date) return false;
    return dayjs(date).isValid();
}

/**
 * Normalize date string (remove time if present)
 * @param {string} date - Date string
 * @returns {string} Normalized date
 */
export function normalizeDate(date) {
    if (!date) return '';
    return date.split('T')[0];
}

/**
 * Compare two dates
 * @param {string} date1 - First date
 * @param {string} date2 - Second date
 * @returns {number} -1 if date1 < date2, 0 if equal, 1 if date1 > date2
 */
export function compareDates(date1, date2) {
    const d1 = dayjs(date1);
    const d2 = dayjs(date2);
    if (d1.isBefore(d2)) return -1;
    if (d1.isAfter(d2)) return 1;
    return 0;
}

export default dayjs;

