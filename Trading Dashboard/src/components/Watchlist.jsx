import { memo, useCallback } from 'react';
import { Plus, X, Star } from 'lucide-react';
import { SYMBOLS } from '../utils/mockDataGenerator';

/**
 * Watchlist management component
 */
export const Watchlist = memo(({ 
  watchlist, 
  onAdd, 
  onRemove 
}) => {
  const availableSymbols = Object.keys(SYMBOLS).filter(
    symbol => !watchlist.includes(symbol)
  );

  const handleAdd = useCallback((symbol) => {
    onAdd(symbol);
  }, [onAdd]);

  const handleRemove = useCallback((symbol) => {
    onRemove(symbol);
  }, [onRemove]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-2 mb-4">
        <Star className="h-5 w-5 text-yellow-500" fill="currentColor" />
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Watchlist
        </h3>
      </div>

      {/* Current watchlist */}
      <div className="mb-4">
        {watchlist.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
            Your watchlist is empty. Add symbols below.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {watchlist.map(symbol => (
              <div
                key={symbol}
                className="flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg px-3 py-2 text-sm font-medium"
              >
                <span>{symbol}</span>
                <button
                  onClick={() => handleRemove(symbol)}
                  className="hover:bg-blue-200 dark:hover:bg-blue-800/50 rounded-full p-0.5 transition-colors"
                  aria-label={`Remove ${symbol}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Available symbols to add */}
      {availableSymbols.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
            Add to Watchlist
          </h4>
          <div className="flex flex-wrap gap-2">
            {availableSymbols.map(symbol => (
              <button
                key={symbol}
                onClick={() => handleAdd(symbol)}
                className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
              >
                <Plus className="h-3 w-3" />
                {symbol}
              </button>
            ))}
          </div>
        </div>
      )}

      {availableSymbols.length === 0 && watchlist.length > 0 && (
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center py-2">
          All symbols added to watchlist
        </p>
      )}
    </div>
  );
});

Watchlist.displayName = 'Watchlist';
