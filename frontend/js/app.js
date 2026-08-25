/**
 * Main App Controller
 */

const app = {
    currentPage: 'scanner',

    async init() {
        // Initialize all views
        await scannerView.init();
        await dashboardView.init();
        
        console.log('✅ Urbankinda initialized successfully');
    },
};

// Show/hide pages
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page-content').forEach(page => {
        page.style.display = 'none';
    });

    // Show selected page
    const pageMap = {
        'scanner': 'scanner-page',
        'stock-detail': 'stock-detail-page',
        'signal-history': 'signal-history-page',
        'strategy-lab': 'strategy-lab-page',
        'proxy-lab': 'proxy-lab-page',
        'backtest-lab': 'backtest-lab-page',
        'dashboard': 'dashboard-page',
    };

    if (pageMap[pageName]) {
        document.getElementById(pageMap[pageName]).style.display = 'block';
        app.currentPage = pageName;

        // Initialize page if needed
        switch (pageName) {
            case 'scanner':
                scannerView.render();
                break;
            case 'dashboard':
                dashboardView.render();
                break;
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
