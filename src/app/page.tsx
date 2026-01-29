'use client';

import Link from 'next/link';
import Header from '@/components/Header';

const modules = [
  {
    id: 'compatibility',
    href: '/compatibility',
    icon: '🧩',
    title: '智能配單中心',
    description: 'AI 相容性檢查與自動推薦',
    color: 'from-emerald-500 to-teal-500',
    stats: '支援 10,000+ 零件',
  },
  {
    id: 'issues',
    href: '/issues',
    icon: '🚨',
    title: '硬體災情雷達',
    description: '即時追蹤災情與避坑提醒',
    color: 'from-red-500 to-orange-500',
    stats: '3 則新災情',
    alert: true,
  },
  {
    id: 'diagnosis',
    href: '/diagnosis',
    icon: '🔧',
    title: '故障診斷大師',
    description: 'AI 問診與一鍵修復指南',
    color: 'from-blue-500 to-cyan-500',
    stats: '100+ 常見問題',
  },
  {
    id: 'warranty',
    href: '/warranty',
    icon: '🛡️',
    title: '保固管家',
    description: '追蹤保固與維權指南',
    color: 'from-purple-500 to-pink-500',
    stats: '2 件即將到期',
    alert: true,
  },
  {
    id: 'prices',
    href: '/prices',
    icon: '💰',
    title: '比價神器',
    description: '歷史價格與降價提醒',
    color: 'from-amber-500 to-yellow-500',
    stats: '5 個追蹤中',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header title="組機守護者" />
      
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 mb-4 shadow-lg animate-pulse-glow">
            <span className="text-4xl">🛡️</span>
          </div>
          <h2 className="text-2xl font-bold gradient-text mb-2">
            PC Guardian
          </h2>
          <p className="text-[var(--text-secondary)] text-sm">
            從選購到維護，全程陪伴
          </p>
        </div>

        {/* AI Status Card */}
        <Link href="/settings" className="block mb-6">
          <div className="glass-card p-4 flex items-center justify-between hover:bg-[var(--bg-card-hover)] transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--accent)]/20 flex items-center justify-center">
                <span className="text-xl">🤖</span>
              </div>
              <div>
                <p className="text-sm font-medium">AI 助手狀態</p>
                <p className="text-xs text-[var(--text-muted)]">點擊設定 API 或 OAuth</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--warning)] animate-pulse"></span>
              <span className="text-xs text-[var(--text-muted)]">未設定</span>
            </div>
          </div>
        </Link>

        {/* Module Grid */}
        <div className="space-y-3">
          {modules.map((module, index) => (
            <Link
              key={module.id}
              href={module.href}
              className="block animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="glass-card p-4 hover:bg-[var(--bg-card-hover)] transition-all duration-200 group">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
                    <span className="text-2xl">{module.icon}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{module.title}</h3>
                      {module.alert && (
                        <span className="w-2 h-2 rounded-full bg-[var(--danger)] animate-pulse"></span>
                      )}
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                      {module.description}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] mt-1">
                      {module.stats}
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Tips */}
        <div className="mt-8 glass-card p-4">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <span>💡</span> 今日提示
          </h3>
          <div className="space-y-2 text-sm text-[var(--text-secondary)]">
            <p>• RTX 5070Ti 建議避開 12VHPWR 版本</p>
            <p>• Intel 13/14 代 CPU 記得設定降壓</p>
            <p>• 原價屋開倉日預計下週三</p>
          </div>
        </div>
      </div>
    </main>
  );
}
