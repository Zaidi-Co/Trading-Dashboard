import { memo, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

/**
 * Custom tooltip for chart
 */
const CustomTooltip = ({ active, payload, isDark }) => {
  if (!active || !payload || !payload[0]) return null;

  const data = payload[0].payload;
  
  return (
    <div className={`
      rounded-lg p-3 shadow-lg border
      ${isDark 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-200'
      }
    `}>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
        {data.time}
      </p>
      <p className="text-sm font-bold text-gray-900 dark:text-white">
        ${data.price?.toFixed(2)}
      </p>
    </div>
  );
};

/**
 * Real-time chart component
 */
export const Chart = memo(({ 
  data = [], 
  symbol = '', 
  isDark = false 
}) => {
  // Memoize chart data to prevent unnecessary re-renders
  const chartData = useMemo(() => {
    return data.map(d => ({
      ...d,
      price: Number(d.price) || 0,
    }));
  }, [data]);

  // Determine if trend is positive
  const isPositiveTrend = useMemo(() => {
    if (chartData.length < 2) return true;
    const firstPrice = chartData[0].price;
    const lastPrice = chartData[chartData.length - 1].price;
    return lastPrice >= firstPrice;
  }, [chartData]);

  const lineColor = isPositiveTrend ? '#10b981' : '#ef4444';
  const gradientId = `gradient-${symbol}`;

  if (!chartData || chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-80 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
        <p className="text-gray-500 dark:text-gray-400">
          No chart data available
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          {symbol} Price Chart
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Real-time price movement
        </p>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop 
                offset="5%" 
                stopColor={lineColor} 
                stopOpacity={0.3}
              />
              <stop 
                offset="95%" 
                stopColor={lineColor} 
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke={isDark ? '#374151' : '#e5e7eb'}
            opacity={0.5}
          />
          
          <XAxis
            dataKey="time"
            stroke={isDark ? '#9ca3af' : '#6b7280'}
            style={{ fontSize: '10px' }}
            tickLine={false}
            interval="preserveStartEnd"
            minTickGap={50}
          />
          
          <YAxis
            stroke={isDark ? '#9ca3af' : '#6b7280'}
            style={{ fontSize: '10px' }}
            tickLine={false}
            domain={['auto', 'auto']}
            tickFormatter={(value) => `$${value.toFixed(0)}`}
          />
          
          <Tooltip 
            content={<CustomTooltip isDark={isDark} />}
            cursor={{ stroke: lineColor, strokeWidth: 1 }}
          />
          
          <Area
            type="monotone"
            dataKey="price"
            stroke={lineColor}
            strokeWidth={2}
            fill={`url(#${gradientId})`}
            animationDuration={300}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

Chart.displayName = 'Chart';
