import { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  generateInitialPrice, 
  generatePriceUpdate, 
  generateHistoricalData,
  SYMBOLS 
} from '../utils/mockDataGenerator';

/**
 * Custom hook to simulate real-time price streaming
 */
export const usePriceStream = (symbols = []) => {
  const [prices, setPrices] = useState({});
  const [chartData, setChartData] = useState({});
  const [isStreaming, setIsStreaming] = useState(true);

  // Initialize prices and chart data for symbols
  useEffect(() => {
    const initialPrices = {};
    const initialChartData = {};

    symbols.forEach(symbol => {
      if (SYMBOLS[symbol]) {
        initialPrices[symbol] = generateInitialPrice(symbol);
        initialChartData[symbol] = generateHistoricalData(symbol, 50);
      }
    });

    setPrices(initialPrices);
    setChartData(initialChartData);
  }, [symbols.join(',')]); // Re-initialize if symbols change

  // Stream price updates
  useEffect(() => {
    if (!isStreaming || symbols.length === 0) return;

    const interval = setInterval(() => {
      setPrices(prevPrices => {
        const updatedPrices = { ...prevPrices };
        
        symbols.forEach(symbol => {
          if (updatedPrices[symbol]) {
            updatedPrices[symbol] = generatePriceUpdate(updatedPrices[symbol], symbol);
          }
        });

        return updatedPrices;
      });

      // Update chart data with new price point
      setChartData(prevChartData => {
        const updatedChartData = { ...prevChartData };
        
        symbols.forEach(symbol => {
          if (updatedChartData[symbol] && prices[symbol]) {
            const newDataPoint = {
              timestamp: Date.now(),
              time: new Date().toLocaleTimeString(),
              price: prices[symbol].price,
              open: prices[symbol].price,
              high: prices[symbol].price,
              low: prices[symbol].price,
              close: prices[symbol].price,
              volume: prices[symbol].volume * 0.01,
            };

            // Keep last 50 data points
            updatedChartData[symbol] = [
              ...updatedChartData[symbol].slice(-49),
              newDataPoint,
            ];
          }
        });

        return updatedChartData;
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [isStreaming, symbols.join(','), prices]);

  const toggleStreaming = useCallback(() => {
    setIsStreaming(prev => !prev);
  }, []);

  // Memoized price list sorted by change percent
  const sortedPrices = useMemo(() => {
    return Object.values(prices).sort((a, b) => b.changePercent - a.changePercent);
  }, [prices]);

  return {
    prices,
    chartData,
    isStreaming,
    toggleStreaming,
    sortedPrices,
  };
};
