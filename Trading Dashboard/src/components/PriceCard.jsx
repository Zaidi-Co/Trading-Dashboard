import { memo, useMemo } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { formatPrice, formatVolume } from '../utils/mockDataGenerator';

/**
 * Price card component showing real-time price data
 */
export const PriceCard = memo(({ 
  priceData, 
  isSelected, 
  onClick 
}) => {
  const { symbol, name, price, change, changePercent, high24h, low24h, volume } = priceData;

  const isPositive = change >= 0;
  
  // Memoize formatted values
  const formattedPrice = useMemo(() => formatPrice(price, symbol), [price, symbol]);
  const formattedChange = useMemo(() => formatPrice(Math.abs(change), symbol), [change, symbol]);
  const formattedHigh = useMemo(() => formatPrice(high24h, symbol), [high24h, symbol]);
  const formattedLow = useMemo(() => formatPrice(low24h, symbol), [low24h, symbol]);
  const formattedVolume = useMemo(() => formatVolume(volume), [volume]);

  return (
    <div
      onClick={onClick}
      className={`
        cursor-pointer rounded-xl p-4 transition-all duration-200 hover:shadow-lg
        ${isSelected 
          ? 'bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-500' 
          : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
        }
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            {symbol}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {name}
          </p>
        </div>
        <div className={`
          flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold
          ${isPositive 
            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
            : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
          }
        `}>
          {isPositive ? (
            <TrendingUp className="h-3 w-3" />
          ) : (
            <TrendingDown className="h-3 w-3" />
          )}
          {changePercent.toFixed(2)}%
        </div>
      </div>

      {/* Price */}
      <div className="mb-3">
        <div className="text-2xl font-bold text-gray-900 dark:text-white">
          ${formattedPrice}
        </div>
        <div className={`
          text-sm font-medium
          ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}
        `}>
          {isPositive ? '+' : '-'}${formattedChange}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div>
          <div className="text-gray-500 dark:text-gray-400">High</div>
          <div className="font-semibold text-gray-900 dark:text-white">
            ${formattedHigh}
          </div>
        </div>
        <div>
          <div className="text-gray-500 dark:text-gray-400">Low</div>
          <div className="font-semibold text-gray-900 dark:text-white">
            ${formattedLow}
          </div>
        </div>
        <div>
          <div className="text-gray-500 dark:text-gray-400">Volume</div>
          <div className="font-semibold text-gray-900 dark:text-white flex items-center gap-1">
            <Activity className="h-3 w-3" />
            {formattedVolume}
          </div>
        </div>
      </div>
    </div>
  );
});

PriceCard.displayName = 'PriceCard';
