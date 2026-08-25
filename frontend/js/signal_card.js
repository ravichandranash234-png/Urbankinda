/**
 * Signal Card Component - Placeholder
 */

const signalCardComponent = {
    render: (signal) => {
        return `
            <div class="card signal-card">
                <div class="card-body">
                    <h5 class="card-title">${signal.symbol}</h5>
                    <p class="card-text">Signal: ${signal.action}</p>
                </div>
            </div>
        `;
    },
};
