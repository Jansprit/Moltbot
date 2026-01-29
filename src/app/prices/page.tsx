'use client';

import { useState } from 'react';
import Header from '@/components/Header';

interface PriceItem {
  id: string;
  name: string;
  category: string;
  currentPrice: number;
  lowestPrice: number;
  highestPrice: number;
  priceChange: number;
  stores: { name: string; price: number; url: string }[];
  tracking: boolean;
  targetPrice?: number;
}

const mockPrices: PriceItem[] = [
  {
    id: '1',
    name: 'NVIDIA RTX 5070 Ti',
    category: '顯示卡',
    currentPrice: 24900,
    lowestPrice: 23500,
    highestPrice: 28900,
    priceChange: -800,
    stores: [
      { name: '原價屋', price: 24900, url: '#' },
      { name: '欣亞', price: 25200, url: '#' },
      { name: '蝦皮', price: 24500, url: '#' },
    ],
    tracking: true,
    targetPrice: 23000,
  },
  {
    id: '2',
    name: 'AMD Ryzen 9 9850X3D',
    category: 'CPU',
    currentPrice: 18900,
    lowestPrice: 17500,
    highestPrice: 21900,
    priceChange: 0,
    stores: [
      { name: '原價屋', price: 18900, url: '#' },
      { name: '欣亞', price: 18900, url: '#' },
    ],
    tracking: true,
    targetPrice: 17000,
  },
  {
    id: '3',
    name: 'Crucial DDR5-6000 32GB Kit',
    category: '記憶體',
    currentPrice: 4290,
    lowestPrice: 3890,
    highestPrice: 5990,
    priceChange: 200,
    stores: [
      { name: '原價屋', price: 4290, url: '#' },
      { name: 'PChome', price: 4390, url: '#' },
    ],
    tracking: false,
  },
];

const upcomingSales = [
  { date: '2026-02-05', name: '原價屋開倉日', icon: '🏪' },
  { date: '2026-02-14', name: '情人節促銷', icon: '💝' },
  { date: '2026-03-08', name: '38婦女節', icon: '🌸' },
];

export default function PricesPage() {
  const [prices, setPrices] = useState(mockPrices);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleTracking = (id: string) => {
    setPrices(prices.map(p => 
      p.id === id ? { ...p, tracking: !p.tracking } : p
    ));
  };

  const filteredPrices = prices.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen">
      <Header title="比價神器" showBack />
      
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Search */}
        <div className="relative mb-4">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="搜尋零件..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl text-sm focus:outline-none focus:border-[var(--accent)]"
          />
        </div>

        {/* Upcoming Sales */}
        <div className="glass-card p-4 mb-6">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <span>📅</span> 促銷日曆
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {upcomingSales.map((sale, index) => (
              <div
                key={index}
                className="flex-shrink-0 bg-[var(--bg-secondary)] rounded-xl p-3 min-w-[120px]"
              >
                <span className="text-2xl block mb-1">{sale.icon}</span>
                <p className="text-xs font-medium">{sale.name}</p>
                <p className="text-xs text-[var(--text-muted)]">{sale.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Price Tracking Summary */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">價格追蹤</h3>
          <span className="text-xs text-[var(--text-muted)]">
            {prices.filter(p => p.tracking).length} 個追蹤中
          </span>
        </div>

        {/* Price Cards */}
        <div className="space-y-3">
          {filteredPrices.map((item, index) => (
            <div
              key={item.id}
              className="glass-card p-4 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs text-[var(--text-muted)]">{item.category}</p>
                  <h4 className="font-semibold">{item.name}</h4>
                </div>
                <button
                  onClick={() => toggleTracking(item.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    item.tracking
                      ? 'bg-[var(--accent)]/20 text-[var(--accent)]'
                      : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'
                  }`}
                >
                  {item.tracking ? '🔔' : '🔕'}
                </button>
              </div>

              {/* Current Price */}
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-2xl font-bold">NT$ {item.currentPrice.toLocaleString()}</span>
                <span className={`text-sm font-medium ${
                  item.priceChange < 0 ? 'text-[var(--accent)]' : 
                  item.priceChange > 0 ? 'text-[var(--danger)]' : 'text-[var(--text-muted)]'
                }`}>
                  {item.priceChange > 0 ? '+' : ''}{item.priceChange.toLocaleString()}
                </span>
              </div>

              {/* Price Range */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex-1 h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[var(--accent)] to-teal-400 rounded-full"
                    style={{
                      width: `${((item.highestPrice - item.currentPrice) / (item.highestPrice - item.lowestPrice)) * 100}%`,
                    }}
                  ></div>
                </div>
                <div className="text-xs text-[var(--text-muted)] shrink-0">
                  <span className="text-[var(--accent)]">${item.lowestPrice.toLocaleString()}</span>
                  {' - '}
                  <span>${item.highestPrice.toLocaleString()}</span>
                </div>
              </div>

              {/* Stores */}
              <div className="space-y-1">
                {item.stores.slice(0, 3).map((store, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">{store.name}</span>
                    <span className={store.price === Math.min(...item.stores.map(s => s.price)) ? 'text-[var(--accent)] font-medium' : ''}>
                      ${store.price.toLocaleString()}
                      {store.price === Math.min(...item.stores.map(s => s.price)) && ' 🏆'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Target Price */}
              {item.tracking && item.targetPrice && (
                <div className="mt-3 pt-3 border-t border-[var(--border)] flex items-center justify-between">
                  <span className="text-xs text-[var(--text-muted)]">目標價格</span>
                  <span className="text-xs font-medium text-[var(--warning)]">
                    NT$ {item.targetPrice.toLocaleString()}
                    （差 ${(item.currentPrice - item.targetPrice).toLocaleString()}）
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Add Price Alert */}
        <button className="w-full mt-6 glass-card p-4 flex items-center justify-center gap-2 text-[var(--accent)] hover:bg-[var(--bg-card-hover)] transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <span className="font-medium">新增價格追蹤</span>
        </button>
      </div>
    </main>
  );
}
