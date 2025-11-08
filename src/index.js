/**
 * Entry Point
 * Initializes the application
 */
import App from './js/app.js';
import Modal from './js/modal.js';

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        Modal.init();
        App.init();
    });
} else {
    Modal.init();
    App.init();
}

