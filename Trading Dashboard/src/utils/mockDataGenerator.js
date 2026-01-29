// src/utils/mockDataGenerator.js

// Mock data generator for trading dashboard

export const SYMBOLS = {
  AAPL: {
    name: 'Apple Inc.',
    type: 'stock',
    initialPrice: 175.5,
    volatility: 0.02,
  },
  TSLA: {
    name: 'Tesla Inc.',
    type: 'stock',
    initialPrice: 242.8,
    volatility: 0.03,
  },
  BTC: {
    name: 'Bitcoin',
    type: 'crypto',
    initialPrice: 43250.0,
    volatility: 0.015,
  },
  ETH: {
    name: 'Ethereum',
    type: 'crypto',
    initialPrice: 2280.5,
    volatility: 0.02,
  },
};

/**
 * Generate initial price data for a symbol
 */
export const generateInitialPrice = (symbol) => {
  const config = SYMBOLS[symbol];
  if (!config) return null;

  return {
    symbol,
    name: config.name,
    price: config.initialPrice,
    change: 0,
    changePercent: 0,
    high24h: config.initialPrice * 1.05,
    low24h: config.initialPrice * 0.95,
    volume: generateVolume(config.type),
    lastUpdate: Date.now(),
  };
};

/**
 * Generate a new price update based on previous price
 */
export const generatePriceUpdate = (currentPrice, symbol) => {
  const config = SYMBOLS[symbol];
  if (!config) return currentPrice;

  const volatility = config.volatility;
  const randomChange = (Math.random() - 0.5) * 2 * volatility;
  const newPrice = currentPrice.price * (1 + randomChange);

  const change = newPrice - config.initialPrice;
  const changePercent = (change / config.initialPrice) * 100;

  return {
    ...currentPrice,
    price: newPrice,
    change,
    changePercent,
    high24h: Math.max(currentPrice.high24h, newPrice),
    low24h: Math.min(currentPrice.low24h, newPrice),
    volume:
      currentPrice.volume + generateVolume(config.type) * 0.01,
    lastUpdate: Date.now(),
  };
};

/**
 * Generate volume based on asset type
 */
const generateVolume = (type) => {
  if (type === 'crypto') {
    return Math.random() * 1_000_000_000 + 500_000_000;
  }
  return Math.random() * 50_000_000 + 10_000_000;
};

/**
 * Generate historical chart data
 */
export const generateHistoricalData = (symbol, points = 50) => {
  const config = SYMBOLS[symbol];
  if (!config) return [];

  const data = [];
  let price = config.initialPrice;
  const now = Date.now();
  const interval = 60_000; // 1 minute intervals

  for (let i = points; i >= 0; i--) {
    const timestamp = now - i * interval;
    const randomChange =
      (Math.random() - 0.5) * 2 * config.volatility;
    price = price * (1 + randomChange);

    const open = price;
    const close =
      price * (1 + (Math.random() - 0.5) * config.volatility);
    const high =
      Math.max(open, close) *
      (1 + Math.random() * config.volatility * 0.5);
    const low =
      Math.min(open, close) *
      (1 - Math.random() * config.volatility * 0.5);

    data.push({
      timestamp,
      time: new Date(timestamp).toLocaleTimeString(),
      price: close,
      open,
      high,
      low,
      close,
      volume: generateVolume(config.type) * 0.01,
    });
  }

  return data;
};

/**
 * Format price based on asset type
 */
export const formatPrice = (price, symbol) => {
  const config = SYMBOLS[symbol];
  if (!config) return price.toFixed(2);

  if (config.type === 'crypto') {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  return price.toFixed(2);
};

/**
 * Format volume for display
 */
export const formatVolume = (volume) => {
  if (volume >= 1_000_000_000) {
    return `${(volume / 1_000_000_000).toFixed(2)}B`;
  }
  if (volume >= 1_000_000) {
    return `${(volume / 1_000_000).toFixed(2)}M`;
  }
  if (volume >= 1_000) {
    return `${(volume / 1_000).toFixed(2)}K`;
  }
  return volume.toFixed(0);
};