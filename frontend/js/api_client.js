/**
 * API Client - Centralized API communication
 */

const API_BASE_URL = 'http://localhost:8000/api';

const apiClient = {
    // Scanner endpoints
    scanner: {
        getScanner: async (params = {}) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/scanner`, { params });
                return response.data;
            } catch (error) {
                console.error('Error fetching scanner:', error);
                throw error;
            }
        },
        getByRegime: async (regime, limit = 50) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/scanner/by-regime/${regime}`, {
                    params: { limit }
                });
                return response.data;
            } catch (error) {
                console.error(`Error fetching signals for regime ${regime}:`, error);
                throw error;
            }
        },
        getBySector: async (sector, limit = 50) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/scanner/by-sector/${sector}`, {
                    params: { limit }
                });
                return response.data;
            } catch (error) {
                console.error(`Error fetching signals for sector ${sector}:`, error);
                throw error;
            }
        },
        getHighQuality: async (minQuality = 75, limit = 50) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/scanner/high-quality`, {
                    params: { min_quality: minQuality, limit }
                });
                return response.data;
            } catch (error) {
                console.error('Error fetching high-quality signals:', error);
                throw error;
            }
        },
        getStatistics: async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/scanner/statistics`);
                return response.data;
            } catch (error) {
                console.error('Error fetching statistics:', error);
                throw error;
            }
        },
    },

    // Signal endpoints
    signals: {
        getActive: async (limit = 100, offset = 0) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/signals/active`, {
                    params: { limit, offset }
                });
                return response.data;
            } catch (error) {
                console.error('Error fetching active signals:', error);
                throw error;
            }
        },
        getBySymbol: async (symbol) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/signals/${symbol}`);
                return response.data;
            } catch (error) {
                console.error(`Error fetching signal for ${symbol}:`, error);
                throw error;
            }
        },
        refresh: async (symbol) => {
            try {
                const response = await axios.post(`${API_BASE_URL}/signals/${symbol}/refresh`);
                return response.data;
            } catch (error) {
                console.error(`Error refreshing signal for ${symbol}:`, error);
                throw error;
            }
        },
        getHistory: async (symbol, limit = 50, days = 90) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/signals/${symbol}/history`, {
                    params: { limit, days }
                });
                return response.data;
            } catch (error) {
                console.error(`Error fetching history for ${symbol}:`, error);
                throw error;
            }
        },
        getStatistics: async (days = 90) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/signals/history/statistics`, {
                    params: { days }
                });
                return response.data;
            } catch (error) {
                console.error('Error fetching signal statistics:', error);
                throw error;
            }
        },
    },

    // Stock endpoints
    stocks: {
        getProfile: async (symbol) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/stocks/${symbol}`);
                return response.data;
            } catch (error) {
                console.error(`Error fetching profile for ${symbol}:`, error);
                throw error;
            }
        },
        getRegime: async (symbol) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/stocks/${symbol}/regime`);
                return response.data;
            } catch (error) {
                console.error(`Error fetching regime for ${symbol}:`, error);
                throw error;
            }
        },
        getProxies: async (symbol) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/stocks/${symbol}/proxies`);
                return response.data;
            } catch (error) {
                console.error(`Error fetching proxies for ${symbol}:`, error);
                throw error;
            }
        },
        getChart: async (symbol, timeframe = '1d', bars = 100) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/stocks/${symbol}/chart`, {
                    params: { timeframe, bars }
                });
                return response.data;
            } catch (error) {
                console.error(`Error fetching chart for ${symbol}:`, error);
                throw error;
            }
        },
        getNews: async (symbol, limit = 10) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/stocks/${symbol}/news`, {
                    params: { limit }
                });
                return response.data;
            } catch (error) {
                console.error(`Error fetching news for ${symbol}:`, error);
                throw error;
            }
        },
    },

    // Strategy endpoints
    strategy: {
        getCombinations: async (stock = null, regime = null) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/strategy/combinations`, {
                    params: { stock, regime, active_only: true }
                });
                return response.data;
            } catch (error) {
                console.error('Error fetching combinations:', error);
                throw error;
            }
        },
        getPerformance: async (comboId) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/strategy/combinations/${comboId}/performance`);
                return response.data;
            } catch (error) {
                console.error(`Error fetching performance for ${comboId}:`, error);
                throw error;
            }
        },
        runBacktest: async (config) => {
            try {
                const response = await axios.post(`${API_BASE_URL}/strategy/backtest`, config);
                return response.data;
            } catch (error) {
                console.error('Error running backtest:', error);
                throw error;
            }
        },
    },

    // Proxy endpoints
    proxies: {
        getAll: async (category = null) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/proxies`, {
                    params: { category }
                });
                return response.data;
            } catch (error) {
                console.error('Error fetching proxies:', error);
                throw error;
            }
        },
        getByCategory: async (category) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/proxies/category/${category}`);
                return response.data;
            } catch (error) {
                console.error(`Error fetching proxies for category ${category}:`, error);
                throw error;
            }
        },
        getPerformance: async (proxyId) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/proxies/${proxyId}/performance`);
                return response.data;
            } catch (error) {
                console.error(`Error fetching performance for ${proxyId}:`, error);
                throw error;
            }
        },
    },

    // Dashboard endpoints
    dashboard: {
        getSummary: async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/dashboard/summary`);
                return response.data;
            } catch (error) {
                console.error('Error fetching dashboard summary:', error);
                throw error;
            }
        },
        getPerformance: async (days = 30) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/dashboard/performance`, {
                    params: { days }
                });
                return response.data;
            } catch (error) {
                console.error('Error fetching performance:', error);
                throw error;
            }
        },
        getHealth: async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/dashboard/health`);
                return response.data;
            } catch (error) {
                console.error('Error fetching health status:', error);
                throw error;
            }
        },
        getTopPerformers: async (days = 90, limit = 10) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/dashboard/top-performers`, {
                    params: { days, limit }
                });
                return response.data;
            } catch (error) {
                console.error('Error fetching top performers:', error);
                throw error;
            }
        },
        getRecentTrades: async (limit = 20) => {
            try {
                const response = await axios.get(`${API_BASE_URL}/dashboard/recent-trades`, {
                    params: { limit }
                });
                return response.data;
            } catch (error) {
                console.error('Error fetching recent trades:', error);
                throw error;
            }
        },
    },
};
