import { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  generateInitialPrice, 
  generatePriceUpdate, 
  generateHistoricalData,
  SYMBOLS 
} from '../utils/mockDataGenerator';

const createInitialState = (symbols) => {
  const prices = {};
  const chartData = {};

  symbols.forEach(symbol => {
    if (SYMBOLS[symbol]) {
      prices[symbol] = generateInitialPrice(symbol);
      chartData[symbol] = generateHistoricalData(symbol, 50);
    }
  });

  return { prices, chartData };
};

export const usePriceStream = (symbols = []) => {
  const [{ prices, chartData }, setState] = useState(() =>
    createInitialState(symbols)
  );

  const [isStreaming, setIsStreaming] = useState(true);

  // Reinitialize ONLY when symbols change
  useEffect(() => {
    setState(createInitialState(symbols));
  }, [symbols]);

  // Stream price updates
  useEffect(() => {
    if (!isStreaming || !symbols.length) return;

    const interval = setInterval(() => {
      setState(prev => {
        const updatedPrices = { ...prev.prices };
        const updatedChartData = { ...prev.chartData };

        symbols.forEach(symbol => {
          if (!updatedPrices[symbol]) return;

          const newPrice = generatePriceUpdate(updatedPrices[symbol], symbol);
          updatedPrices[symbol] = newPrice;

          const newPoint = {
            timestamp: Date.now(),
            time: new Date().toLocaleTimeString(),
            price: newPrice.price,
            open: newPrice.price,
            high: newPrice.price,
            low: newPrice.price,
            close: newPrice.price,
            volume: newPrice.volume * 0.01,
          };

          updatedChartData[symbol] = [
            ...updatedChartData[symbol].slice(-49),
            newPoint,
          ];
        });

        return {
          prices: updatedPrices,
          chartData: updatedChartData,
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isStreaming, symbols]);

  const toggleStreaming = useCallback(() => {
    setIsStreaming(prev => !prev);
  }, []);

  const sortedPrices = useMemo(() => {
    return Object.values(prices).sort(
      (a, b) => b.changePercent - a.changePercent
    );
  }, [prices]);

  return {
    prices,
    chartData,
    isStreaming,
    toggleStreaming,
    sortedPrices,
  };
};
