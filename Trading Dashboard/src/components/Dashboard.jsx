import { useState, useCallback, useMemo } from 'react';
import { Activity, Play, Pause, BarChart3 } from 'lucide-react';
import { PriceCard } from './PriceCard';
import { Chart } from './Chart';
import { Watchlist } from './Watchlist';
import { ThemeToggle } from './ThemeToggle';
import { usePriceStream } from '../hooks/usePriceStream';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useTheme } from '../hooks/useTheme';

/**
 * Main dashboard component
 */
export const Dashboard = () => {
  const { toggleTheme, isDark } = useTheme();
  const [watchlist, setWatchlist] = useLocalStorage('trading-watchlist', ['AAPL', 'BTC']);
  const [selectedSymbol, setSelectedSymbol] = useState('AAPL');
  
  const { prices, chartData, isStreaming, toggleStreaming } = usePriceStream(watchlist);

  const handleAddToWatchlist = useCallback((symbol) => {
    setWatchlist(prev => [...prev, symbol]);
    if (watchlist.length === 0) {
      setSelectedSymbol(symbol);
    }
  }, [watchlist.length, setWatchlist]);

  const handleRemoveFromWatchlist = useCallback((symbol) => {
    setWatchlist(prev => prev.filter(s => s !== symbol));
    if (selectedSymbol === symbol && watchlist.length > 1) {
      const remainingSymbols = watchlist.filter(s => s !== symbol);
      setSelectedSymbol(remainingSymbols[0]);
    }
  }, [selectedSymbol, watchlist, setWatchlist]);

  const handleSelectSymbol = useCallback((symbol) => {
    setSelectedSymbol(symbol);
  }, []);

  // Memoize price cards array
  const priceCards = useMemo(() => {
    return watchlist.map(symbol => prices[symbol]).filter(Boolean);
  }, [watchlist, prices]);

  const currentChartData = chartData[selectedSymbol] || [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-2">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Trading Dashboard
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Real-time market data
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Streaming toggle */}
              <button
                onClick={toggleStreaming}
                className={`
                  flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all
                  ${isStreaming
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }
                `}
              >
                {isStreaming ? (
                  <>
                    <Activity className="h-4 w-4 animate-pulse" />
                    <span className="hidden sm:inline">Live</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-4 w-4" />
                    <span className="hidden sm:inline">Paused</span>
                  </>
                )}
              </button>

              <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {watchlist.length === 0 ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 mb-4">
              <BarChart3 className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No symbols in watchlist
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Add symbols to your watchlist to start tracking prices
            </p>
            <Watchlist
              watchlist={watchlist}
              onAdd={handleAddToWatchlist}
              onRemove={handleRemoveFromWatchlist}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Price Cards & Watchlist */}
            <div className="lg:col-span-1 space-y-6">
              {/* Price Cards */}
              <div className="space-y-4">
                {priceCards.map(priceData => (
                  <PriceCard
                    key={priceData.symbol}
                    priceData={priceData}
                    isSelected={priceData.symbol === selectedSymbol}
                    onClick={() => handleSelectSymbol(priceData.symbol)}
                  />
                ))}
              </div>

              {/* Watchlist Management */}
              <Watchlist
                watchlist={watchlist}
                onAdd={handleAddToWatchlist}
                onRemove={handleRemoveFromWatchlist}
              />
            </div>

            {/* Right Column - Chart */}
            <div className="lg:col-span-2">
              <Chart
                data={currentChartData}
                symbol={selectedSymbol}
                isDark={isDark}
              />

              {/* Market Stats */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {prices[selectedSymbol] && (
                  <>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                        24h High
                      </div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        ${prices[selectedSymbol].high24h.toFixed(2)}
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                        24h Low
                      </div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        ${prices[selectedSymbol].low24h.toFixed(2)}
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                        Change
                      </div>
                      <div className={`text-lg font-bold ${
                        prices[selectedSymbol].change >= 0 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        {prices[selectedSymbol].changePercent.toFixed(2)}%
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                        Volume
                      </div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        {(prices[selectedSymbol].volume / 1000000).toFixed(1)}M
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Real-Time Trading Dashboard - Mock Data Only
            </p>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {isStreaming ? 'Live Updates Active' : 'Updates Paused'}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
