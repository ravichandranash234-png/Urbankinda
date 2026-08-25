"""API Routes Package"""

from .scanner import router as scanner_router
from .signal import router as signal_router
from .stock import router as stock_router
from .strategy import router as strategy_router
from .proxy import router as proxy_router
from .performance import router as performance_router
from .backtest import router as backtest_router
from .dashboard import router as dashboard_router

__all__ = [
    "scanner_router",
    "signal_router",
    "stock_router",
    "strategy_router",
    "proxy_router",
    "performance_router",
    "backtest_router",
    "dashboard_router",
]
