'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import { WarrantyItem } from '@/types';

const mockWarranties: WarrantyItem[] = [
  {
    id: '1',
    component: '顯示卡',
    brand: 'ASUS',
    model: 'ROG STRIX RTX 4080',
    purchaseDate: '2024-03-15',
    warrantyEndDate: '2027-03-15',
    store: '原價屋',
  },
  {
    id: '2',
    component: 'CPU',
    brand: 'AMD',
    model: 'Ryzen 9 7950X3D',
    purchaseDate: '2024-06-20',
    warrantyEndDate: '2027-06-20',
    store: '欣亞',
  },
  {
    id: '3',
    component: '主機板',
    brand: 'MSI',
    model: 'MEG X670E ACE',
    purchaseDate: '2024-06-20',
    warrantyEndDate: '2027-06-20',
    store: '欣亞',
  },
  {
    id: '4',
    component: '電源供應器',
    brand: '海韻',
    model: 'PRIME TX-1000',
    purchaseDate: '2022-01-10',
    warrantyEndDate: '2026-02-10',
    store: '原價屋',
  },
];

function getDaysUntilExpiry(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diff = end.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function getStatusColor(days: number): string {
  if (days <= 0) return 'bg-[var(--danger)]';
  if (days <= 30) return 'bg-[var(--warning)]';
  return 'bg-[var(--accent)]';
}

export default function WarrantyPage() {
  const [warranties, setWarranties] = useState(mockWarranties);
  const [showAddForm, setShowAddForm] = useState(false);

  const sortedWarranties = [...warranties].sort((a, b) => 
    getDaysUntilExpiry(a.warrantyEndDate) - getDaysUntilExpiry(b.warrantyEndDate)
  );

  return (
    <main className="min-h-screen">
      <Header title="保固管家" showBack />
      
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="glass-card p-4 text-center">
            <p className="text-2xl font-bold text-[var(--accent)]">{warranties.length}</p>
            <p className="text-xs text-[var(--text-muted)]">總追蹤</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-2xl font-bold text-[var(--warning)]">
              {warranties.filter(w => getDaysUntilExpiry(w.warrantyEndDate) <= 30 && getDaysUntilExpiry(w.warrantyEndDate) > 0).length}
            </p>
            <p className="text-xs text-[var(--text-muted)]">即將到期</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-2xl font-bold text-[var(--danger)]">
              {warranties.filter(w => getDaysUntilExpiry(w.warrantyEndDate) <= 0).length}
            </p>
            <p className="text-xs text-[var(--text-muted)]">已過期</p>
          </div>
        </div>

        {/* Add Button */}
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full glass-card p-4 flex items-center justify-center gap-2 text-[var(--accent)] hover:bg-[var(--bg-card-hover)] transition-colors mb-6"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <span className="font-medium">新增保固項目</span>
        </button>

        {/* Warranty List */}
        <div className="space-y-3">
          {sortedWarranties.map((item, index) => {
            const daysLeft = getDaysUntilExpiry(item.warrantyEndDate);
            const statusColor = getStatusColor(daysLeft);
            const isExpired = daysLeft <= 0;
            const isExpiringSoon = daysLeft > 0 && daysLeft <= 30;

            return (
              <div
                key={item.id}
                className="glass-card p-4 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${statusColor}`}></span>
                      <h4 className="font-semibold">{item.brand} {item.model}</h4>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-1">{item.component}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    isExpired
                      ? 'bg-[var(--danger)]/20 text-[var(--danger)]'
                      : isExpiringSoon
                        ? 'bg-[var(--warning)]/20 text-[var(--warning)]'
                        : 'bg-[var(--accent)]/20 text-[var(--accent)]'
                  }`}>
                    {isExpired ? '已過期' : isExpiringSoon ? `剩 ${daysLeft} 天` : `剩 ${daysLeft} 天`}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs text-[var(--text-secondary)]">
                  <div>
                    <span className="text-[var(--text-muted)]">購買日期：</span>
                    <span>{item.purchaseDate}</span>
                  </div>
                  <div>
                    <span className="text-[var(--text-muted)]">到期日：</span>
                    <span>{item.warrantyEndDate}</span>
                  </div>
                  <div>
                    <span className="text-[var(--text-muted)]">購買通路：</span>
                    <span>{item.store}</span>
                  </div>
                </div>

                {isExpiringSoon && (
                  <div className="mt-3 pt-3 border-t border-[var(--border)]">
                    <button className="text-xs text-[var(--warning)] font-medium">
                      ⚠️ 提醒：保固即將到期，請備份購買證明
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Consumer Rights */}
        <div className="mt-6 glass-card p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <span>⚖️</span> 消費者維權指南
          </h3>
          <div className="space-y-2 text-sm text-[var(--text-secondary)]">
            <button className="w-full text-left p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors">
              📄 如何保留購買證明
            </button>
            <button className="w-full text-left p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors">
              📞 各品牌客服聯絡方式
            </button>
            <button className="w-full text-left p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors">
              🏛️ 消保會申訴流程
            </button>
            <button className="w-full text-left p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors">
              ⭐ 店家/品牌評價系統
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
