'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import { HardwareIssue } from '@/types';

const mockIssues: HardwareIssue[] = [
  {
    id: '1',
    component: 'RTX 5070 Ti',
    title: '12VHPWR 接頭燒毀事件',
    severity: 'critical',
    affectedVersions: ['Sapphire Nitro+', 'Gigabyte Gaming OC'],
    description: '多起 12VHPWR 接頭過熱燒毀報告，建議選用 8-pin 版本',
    source: '巴哈姆特、Reddit',
    reportedAt: '2026-01-28',
    reportsCount: 47,
  },
  {
    id: '2',
    component: 'RX 9070 XT',
    title: 'Adrenalin 26.1.1 驅動導致畫面凍結',
    severity: 'high',
    affectedVersions: ['All'],
    description: '更新到最新驅動後，遊戲中畫面凍結卡頓，建議降級到 25.12.1',
    source: '巴哈姆特',
    reportedAt: '2026-01-27',
    reportsCount: 23,
  },
  {
    id: '3',
    component: 'Intel 13/14 代 CPU',
    title: 'BIOS 預設下不穩定',
    severity: 'high',
    affectedVersions: ['i9-13900K', 'i9-14900K', 'i7-13700K', 'i7-14700K'],
    description: '需要在 BIOS 中進行降壓設定才能穩定運行',
    source: '巴哈姆特、官方公告',
    reportedAt: '2026-01-14',
    reportsCount: 913,
  },
  {
    id: '4',
    component: 'RTX 5060 Ti',
    title: 'GPU 使用率偏低問題',
    severity: 'medium',
    affectedVersions: ['Various'],
    description: '部分用戶反映 GPU 使用率不到 60%，可能是 CPU 瓶頸或驅動問題',
    source: '巴哈姆特',
    reportedAt: '2026-01-28',
    reportsCount: 12,
  },
];

const severityConfig = {
  critical: { label: '嚴重', color: 'bg-red-500', textColor: 'text-red-400' },
  high: { label: '高', color: 'bg-orange-500', textColor: 'text-orange-400' },
  medium: { label: '中', color: 'bg-yellow-500', textColor: 'text-yellow-400' },
  low: { label: '低', color: 'bg-blue-500', textColor: 'text-blue-400' },
};

export default function IssuesPage() {
  const [filter, setFilter] = useState<'all' | 'critical' | 'high' | 'medium'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredIssues = mockIssues.filter((issue) => {
    if (filter !== 'all' && issue.severity !== filter) return false;
    if (searchQuery && !issue.component.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !issue.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <main className="min-h-screen">
      <Header title="硬體災情雷達" showBack />
      
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Search */}
        <div className="relative mb-4">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="搜尋零件或災情..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl text-sm focus:outline-none focus:border-[var(--accent)]"
          />
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'all', label: '全部' },
            { id: 'critical', label: '🔴 嚴重' },
            { id: 'high', label: '🟠 高' },
            { id: 'medium', label: '🟡 中' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as typeof filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filter === f.id
                  ? 'bg-[var(--accent)] text-white'
                  : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Alert Banner */}
        <div className="glass-card p-4 mb-6 border-l-4 border-[var(--danger)] bg-[var(--danger)]/10">
          <div className="flex items-start gap-3">
            <span className="text-xl">⚠️</span>
            <div>
              <p className="font-semibold text-sm text-[var(--danger)]">新災情警報</p>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                RTX 5070 Ti 12VHPWR 接頭燒毀事件持續增加中
              </p>
            </div>
          </div>
        </div>

        {/* Issues List */}
        <div className="space-y-3">
          {filteredIssues.map((issue, index) => {
            const severity = severityConfig[issue.severity];
            return (
              <div
                key={issue.id}
                className="glass-card p-4 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${severity.color}`}></span>
                    <span className="font-semibold text-sm">{issue.component}</span>
                  </div>
                  <span className={`text-xs ${severity.textColor}`}>{severity.label}</span>
                </div>
                <h4 className="font-medium mb-2">{issue.title}</h4>
                <p className="text-sm text-[var(--text-secondary)] mb-3">{issue.description}</p>
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <div className="flex items-center gap-3">
                    <span>📊 {issue.reportsCount} 則報告</span>
                    <span>📅 {issue.reportedAt}</span>
                  </div>
                  <button className="text-[var(--accent)] font-medium">
                    詳情 →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Subscribe CTA */}
        <div className="mt-6 glass-card p-4 text-center">
          <p className="text-2xl mb-2">🔔</p>
          <h4 className="font-semibold mb-1">訂閱災情通知</h4>
          <p className="text-sm text-[var(--text-secondary)] mb-3">
            關注特定零件，有災情立即推播
          </p>
          <button className="px-6 py-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium rounded-lg transition-colors">
            設定訂閱
          </button>
        </div>
      </div>
    </main>
  );
}
