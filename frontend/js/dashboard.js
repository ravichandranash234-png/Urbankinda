/**
 * Dashboard View
 */

const dashboardView = {
    async init() {
        await this.render();
        // Refresh every 60 seconds
        setInterval(() => this.render(), 60000);
    },

    async render() {
        try {
            utils.showLoader('dashboard-component');
            const summary = await apiClient.dashboard.getSummary();
            const performance = await apiClient.dashboard.getPerformance(30);
            const health = await apiClient.dashboard.getHealth();
            const topPerformers = await apiClient.dashboard.getTopPerformers();
            const recentTrades = await apiClient.dashboard.getRecentTrades();

            let html = `
                <div class="row mb-4">
                    <div class="col-md-12">
                        <h2>Dashboard</h2>
                        <p class="text-muted">System overview and performance metrics</p>
                    </div>
                </div>

                <!-- System Health -->
                <div class="row mb-4">
                    <div class="col-md-12">
                        <div class="card">
                            <div class="card-header bg-light">
                                <h5 class="mb-0">System Health</h5>
                            </div>
                            <div class="card-body">
                                <div class="row">
                                    <div class="col-md-4">
                                        <small class="text-muted">Data Provider</small>
                                        <p><span class="badge badge-${health.data_provider_status === 'healthy' ? 'success' : 'warning'}">${health.data_provider_status}</span></p>
                                    </div>
                                    <div class="col-md-4">
                                        <small class="text-muted">Database</small>
                                        <p><span class="badge badge-${health.database_status === 'healthy' ? 'success' : 'warning'}">${health.database_status}</span></p>
                                    </div>
                                    <div class="col-md-4">
                                        <small class="text-muted">Data Freshness</small>
                                        <p>${health.data_freshness_minutes} minutes ago</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Performance Summary -->
                <div class="row mb-4">
                    <div class="col-md-3">
                        <div class="card">
                            <div class="card-body">
                                <h6 class="card-title">Win Rate</h6>
                                <h4>${(performance.win_rate * 100).toFixed(1)}%</h4>
                                <small class="text-muted">${performance.winning_signals}/${performance.total_signals} trades</small>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card">
                            <div class="card-body">
                                <h6 class="card-title">Avg R:R</h6>
                                <h4>${performance.avg_rr.toFixed(2)}</h4>
                                <small class="text-muted">Risk-Reward Ratio</small>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card">
                            <div class="card-body">
                                <h6 class="card-title">Total P&L</h6>
                                <h4>${utils.formatCurrency(performance.total_pnl)}</h4>
                                <small class="text-muted">Last 30 days</small>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card">
                            <div class="card-body">
                                <h6 class="card-title">Sharpe Ratio</h6>
                                <h4>${performance.sharpe_ratio.toFixed(2)}</h4>
                                <small class="text-muted">Risk-adjusted return</small>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Top Performers -->
                <div class="row mb-4">
                    <div class="col-md-6">
                        <div class="card">
                            <div class="card-header bg-light">
                                <h5 class="mb-0">Top Performers</h5>
                            </div>
                            <div class="card-body">
                                <div class="table-responsive">
                                    <table class="table table-sm">
                                        <thead>
                                            <tr>
                                                <th>Strategy</th>
                                                <th>Win Rate</th>
                                                <th>P&L</th>
                                            </tr>
                                        </thead>
                                        <tbody>
            `;

            topPerformers.forEach(performer => {
                html += `
                    <tr>
                        <td>${performer.name}</td>
                        <td>${(performer.win_rate * 100).toFixed(1)}%</td>
                        <td>${utils.formatCurrency(performer.total_pnl)}</td>
                    </tr>
                `;
            });

            html += `
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Recent Trades -->
                    <div class="col-md-6">
                        <div class="card">
                            <div class="card-header bg-light">
                                <h5 class="mb-0">Recent Trades</h5>
                            </div>
                            <div class="card-body">
                                <div class="table-responsive">
                                    <table class="table table-sm">
                                        <thead>
                                            <tr>
                                                <th>Symbol</th>
                                                <th>Entry</th>
                                                <th>Exit</th>
                                                <th>P&L</th>
                                            </tr>
                                        </thead>
                                        <tbody>
            `;

            recentTrades.forEach(trade => {
                const pnlClass = trade.pnl >= 0 ? 'text-success' : 'text-danger';
                html += `
                    <tr>
                        <td><strong>${trade.symbol}</strong></td>
                        <td>${utils.formatCurrency(trade.entry_price)}</td>
                        <td>${utils.formatCurrency(trade.exit_price)}</td>
                        <td class="${pnlClass}">${utils.formatCurrency(trade.pnl)}</td>
                    </tr>
                `;
            });

            html += `
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('dashboard-component').innerHTML = html;
        } catch (error) {
            document.getElementById('dashboard-component').innerHTML = `<div class="alert alert-danger">Error loading dashboard: ${error.message}</div>`;
        }
    },
};
