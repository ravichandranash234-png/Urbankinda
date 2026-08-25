/**
 * Scanner View - Live Stock Scanner
 */

const scannerView = {
    async init() {
        await this.render();
        // Refresh every 30 seconds
        setInterval(() => this.render(), 30000);
    },

    async render() {
        try {
            utils.showLoader('scanner-component');
            const data = await apiClient.scanner.getScanner();
            const stats = await apiClient.scanner.getStatistics();

            let html = `
                <div class="row mb-4">
                    <div class="col-md-12">
                        <h2>Live Stock Scanner</h2>
                        <p class="text-muted">Real-time watchlist of all stocks with active signals</p>
                    </div>
                </div>

                <!-- Statistics Cards -->
                <div class="row mb-4">
                    <div class="col-md-2">
                        <div class="card bg-light">
                            <div class="card-body text-center">
                                <h5>${data.active_signals}</h5>
                                <small>Active Signals</small>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <div class="card bg-success bg-opacity-10">
                            <div class="card-body text-center">
                                <h5>${data.buy_signals}</h5>
                                <small>BUY</small>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <div class="card bg-danger bg-opacity-10">
                            <div class="card-body text-center">
                                <h5>${data.sell_signals}</h5>
                                <small>SELL</small>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <div class="card bg-warning bg-opacity-10">
                            <div class="card-body text-center">
                                <h5>${data.hold_signals}</h5>
                                <small>HOLD</small>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <div class="card bg-info bg-opacity-10">
                            <div class="card-body text-center">
                                <h5>${data.wait_signals}</h5>
                                <small>WAIT</small>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <div class="card bg-secondary bg-opacity-10">
                            <div class="card-body text-center">
                                <h5>${data.no_trade_signals}</h5>
                                <small>NO TRADE</small>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Filters -->
                <div class="row mb-3">
                    <div class="col-md-12">
                        <div class="btn-group" role="group">
                            <button type="button" class="btn btn-outline-primary btn-sm" onclick="scannerView.filterByRegime('strong_bull')">Strong Bull</button>
                            <button type="button" class="btn btn-outline-primary btn-sm" onclick="scannerView.filterByRegime('weak_bull')">Weak Bull</button>
                            <button type="button" class="btn btn-outline-primary btn-sm" onclick="scannerView.filterByRegime('sideways')">Sideways</button>
                            <button type="button" class="btn btn-outline-primary btn-sm" onclick="scannerView.filterByRegime('weak_bear')">Weak Bear</button>
                            <button type="button" class="btn btn-outline-primary btn-sm" onclick="scannerView.filterByRegime('strong_bear')">Strong Bear</button>
                            <button type="button" class="btn btn-outline-success btn-sm" onclick="scannerView.filterHighQuality()">High Quality (75+)</button>
                        </div>
                    </div>
                </div>

                <!-- Signals Table -->
                <div class="row">
                    <div class="col-md-12">
                        <div class="table-responsive">
                            <table class="table table-hover table-sm">
                                <thead class="table-dark">
                                    <tr>
                                        <th>Symbol</th>
                                        <th>Action</th>
                                        <th>Quality</th>
                                        <th>Confidence</th>
                                        <th>Entry Zone</th>
                                        <th>Stop Loss</th>
                                        <th>Target 1</th>
                                        <th>Regime</th>
                                        <th>Uncertainty</th>
                                        <th>Validity</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
            `;

            if (data.signals && data.signals.length > 0) {
                data.signals.forEach(signal => {
                    html += `
                        <tr>
                            <td><strong>${signal.symbol}</strong></td>
                            <td><span class="badge ${utils.getSignalBadgeClass(signal.action)}">${signal.action}</span></td>
                            <td><span class="badge ${utils.getQualityBadgeClass(signal.quality)}">${signal.quality}</span></td>
                            <td>${(signal.confidence * 100).toFixed(0)}%</td>
                            <td>${signal.entry_zone}</td>
                            <td>${utils.formatCurrency(signal.stop_loss)}</td>
                            <td>${utils.formatCurrency(signal.target_1)}</td>
                            <td><span class="badge bg-info">${signal.regime}</span></td>
                            <td><span class="badge ${utils.getUncertaintyBadgeClass(signal.uncertainty)}">${signal.uncertainty}</span></td>
                            <td>${utils.formatDate(signal.validity_until)}</td>
                            <td>
                                <button class="btn btn-sm btn-primary" onclick="showPage('stock-detail')">Details</button>
                            </td>
                        </tr>
                    `;
                });
            } else {
                html += `<tr><td colspan="11" class="text-center text-muted">No active signals</td></tr>`;
            }

            html += `
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('scanner-component').innerHTML = html;
        } catch (error) {
            document.getElementById('scanner-component').innerHTML = `<div class="alert alert-danger">Error loading scanner: ${error.message}</div>`;
        }
    },

    async filterByRegime(regime) {
        try {
            utils.showLoader('scanner-component');
            const data = await apiClient.scanner.getByRegime(regime);
            // Render filtered results
            console.log('Filtered by regime:', data);
            await this.render();
        } catch (error) {
            utils.showToast('Error filtering by regime', 'error');
        }
    },

    async filterHighQuality() {
        try {
            utils.showLoader('scanner-component');
            const data = await apiClient.scanner.getHighQuality();
            console.log('High quality signals:', data);
            await this.render();
        } catch (error) {
            utils.showToast('Error filtering high quality signals', 'error');
        }
    },
};
