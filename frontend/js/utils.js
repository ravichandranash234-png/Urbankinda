/**
 * Utility Functions
 */

const utils = {
    /**
     * Format number as currency
     */
    formatCurrency: (value, decimals = 2) => {
        if (!value) return '₹0';
        return '₹' + parseFloat(value).toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },

    /**
     * Format percentage
     */
    formatPercent: (value, decimals = 2) => {
        if (!value) return '0%';
        return parseFloat(value).toFixed(decimals) + '%';
    },

    /**
     * Format date
     */
    formatDate: (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    },

    /**
     * Get badge color for signal action
     */
    getSignalBadgeClass: (action) => {
        const classes = {
            'BUY': 'badge-success',
            'SELL': 'badge-danger',
            'HOLD': 'badge-warning',
            'WAIT': 'badge-info',
            'NO_TRADE': 'badge-secondary',
        };
        return classes[action] || 'badge-secondary';
    },

    /**
     * Get badge color for quality
     */
    getQualityBadgeClass: (quality) => {
        if (quality >= 80) return 'badge-success';
        if (quality >= 70) return 'badge-warning';
        return 'badge-danger';
    },

    /**
     * Get regime color
     */
    getRegimeColor: (regime) => {
        const colors = {
            'STRONG_BULL': '#28a745',
            'WEAK_BULL': '#90ee90',
            'SIDEWAYS': '#ffc107',
            'WEAK_BEAR': '#ffb3b3',
            'STRONG_BEAR': '#dc3545',
        };
        return colors[regime] || '#999';
    },

    /**
     * Get uncertainty badge class
     */
    getUncertaintyBadgeClass: (uncertainty) => {
        const classes = {
            'LOW': 'badge-success',
            'MEDIUM': 'badge-warning',
            'HIGH': 'badge-danger',
        };
        return classes[uncertainty] || 'badge-secondary';
    },

    /**
     * Format P&L with color
     */
    formatPnL: (pnl) => {
        if (!pnl) return '₹0';
        const color = pnl >= 0 ? 'text-success' : 'text-danger';
        const sign = pnl >= 0 ? '+' : '';
        return `<span class="${color}">${sign}₹${pnl.toFixed(2)}</span>`;
    },

    /**
     * Debounce function
     */
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * Show toast notification
     */
    showToast: (message, type = 'info') => {
        const toast = document.createElement('div');
        toast.className = `toast align-items-center text-white bg-${type === 'error' ? 'danger' : type} border-0`;
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'assertive');
        toast.setAttribute('aria-atomic', 'true');
        toast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        `;
        document.body.appendChild(toast);
        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
        setTimeout(() => toast.remove(), 5000);
    },

    /**
     * Loading spinner
     */
    showLoader: (containerId, show = true) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        if (show) {
            container.innerHTML = '<div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div>';
        }
    },
};
