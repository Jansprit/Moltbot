'use client';

import { useState } from 'react';
import Header from '@/components/Header';

const categories = [
  { id: 'cpu', name: 'CPU', icon: '🧠' },
  { id: 'motherboard', name: '主機板', icon: '📟' },
  { id: 'ram', name: '記憶體', icon: '💾' },
  { id: 'gpu', name: '顯示卡', icon: '🎮' },
  { id: 'storage', name: '儲存裝置', icon: '💿' },
  { id: 'psu', name: '電源供應器', icon: '🔌' },
  { id: 'case', name: '機殼', icon: '🖥️' },
  { id: 'cooler', name: '散熱器', icon: '❄️' },
];

const presets = [
  { id: 'gaming', name: '遊戲主機', budget: '30,000 - 50,000', icon: '🎮' },
  { id: 'creator', name: '創作工作站', budget: '50,000 - 80,000', icon: '🎬' },
  { id: 'office', name: '文書辦公', budget: '15,000 - 25,000', icon: '💼' },
  { id: 'budget', name: '入門遊戲', budget: '20,000 - 30,000', icon: '💰' },
];

export default function CompatibilityPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [budget, setBudget] = useState('');

  return (
    <main className="min-h-screen">
      <Header title="智能配單中心" showBack />
      
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* AI Assistant Card */}
        <div className="glass-card p-4 mb-6 border-l-4 border-[var(--accent)]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--accent)]/20 flex items-center justify-center shrink-0">
              <span className="text-xl">🤖</span>
            </div>
            <div>
              <p className="text-sm">
                嗨！我是配單助手。告訴我你的預算和用途，我會幫你推薦最佳配置。
              </p>
              <button className="mt-2 text-xs text-[var(--accent)] font-medium">
                開始 AI 對話 →
              </button>
            </div>
          </div>
        </div>

        {/* Quick Presets */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">快速預設</h3>
          <div className="grid grid-cols-2 gap-3">
            {presets.map((preset) => (
              <button
                key={preset.id}
                className="glass-card p-4 text-left hover:bg-[var(--bg-card-hover)] transition-colors"
              >
                <span className="text-2xl mb-2 block">{preset.icon}</span>
                <h4 className="font-medium text-sm">{preset.name}</h4>
                <p className="text-xs text-[var(--text-muted)] mt-1">NT$ {preset.budget}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Budget Input */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">自訂預算</h3>
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">NT$</span>
              <input
                type="number"
                placeholder="輸入預算"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl text-sm focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
            <button className="px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium rounded-xl transition-colors">
              生成
            </button>
          </div>
        </div>

        {/* Manual Selection */}
        <div>
          <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">手動選擇零件</h3>
          <div className="space-y-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className="w-full glass-card p-4 flex items-center justify-between hover:bg-[var(--bg-card-hover)] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{cat.icon}</span>
                  <span className="font-medium">{cat.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--text-muted)]">未選擇</span>
                  <svg className="w-4 h-4 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Compatibility Status */}
        <div className="mt-6 glass-card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">相容性檢查</h3>
            <span className="px-2 py-1 bg-[var(--text-muted)]/20 text-[var(--text-muted)] text-xs rounded-full">
              待檢查
            </span>
          </div>
          <div className="space-y-2 text-sm text-[var(--text-secondary)]">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[var(--border)] flex items-center justify-center text-xs">?</span>
              <span>CPU 與主機板插槽</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[var(--border)] flex items-center justify-center text-xs">?</span>
              <span>記憶體相容性</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[var(--border)] flex items-center justify-center text-xs">?</span>
              <span>電源瓦數估算</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
