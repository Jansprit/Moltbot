'use client';

import { useState } from 'react';
import Header from '@/components/Header';

const symptoms = [
  { id: 'bsod', icon: '💀', label: '藍屏死機' },
  { id: 'reboot', icon: '🔄', label: '自動重開機' },
  { id: 'black', icon: '⬛', label: '黑屏無訊號' },
  { id: 'crash', icon: '💥', label: '遊戲閃退' },
  { id: 'freeze', icon: '🥶', label: '畫面凍結' },
  { id: 'glitch', icon: '📺', label: '破圖/花屏' },
  { id: 'slow', icon: '🐢', label: '效能低落' },
  { id: 'noise', icon: '🔊', label: '異常噪音' },
  { id: 'hot', icon: '🔥', label: '過熱問題' },
  { id: 'boot', icon: '⚡', label: '無法開機' },
];

const chatMessages = [
  {
    role: 'assistant',
    content: '你好！我是診斷助手。請描述你遇到的電腦問題，或從下方選擇症狀類型。',
  },
];

export default function DiagnosisPage() {
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState('');

  const handleSymptomSelect = (symptomId: string) => {
    setSelectedSymptom(symptomId);
    const symptom = symptoms.find(s => s.id === symptomId);
    if (symptom) {
      setMessages([
        ...messages,
        { role: 'user', content: `我遇到「${symptom.label}」的問題` },
        { role: 'assistant', content: `了解，「${symptom.label}」是常見問題。請問：\n\n1. 這個問題是什麼時候開始的？\n2. 發生前有做過什麼變動嗎？（更新驅動、安裝軟體、換硬體等）\n3. 問題發生時你正在做什麼？` },
      ]);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([
      ...messages,
      { role: 'user', content: input },
      { role: 'assistant', content: '正在分析您的問題...\n\n根據您的描述，可能的原因有：\n\n1. **驅動程式問題** - 建議更新或降級顯卡驅動\n2. **硬體相容性** - 檢查記憶體是否在 QVL 清單中\n3. **電源供應不足** - 確認瓦數是否足夠\n\n需要我提供詳細的排查步驟嗎？' },
    ]);
    setInput('');
  };

  return (
    <main className="min-h-screen">
      <Header title="故障診斷大師" showBack />
      
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Symptoms Grid */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">選擇症狀</h3>
          <div className="grid grid-cols-5 gap-2">
            {symptoms.map((symptom) => (
              <button
                key={symptom.id}
                onClick={() => handleSymptomSelect(symptom.id)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 ${
                  selectedSymptom === symptom.id
                    ? 'bg-[var(--accent)] text-white scale-105'
                    : 'bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)]'
                }`}
              >
                <span className="text-xl mb-1">{symptom.icon}</span>
                <span className="text-[10px] text-center leading-tight">{symptom.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="glass-card p-4 mb-4 h-[300px] overflow-y-auto">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[var(--accent)] text-white rounded-br-md'
                      : 'bg-[var(--bg-secondary)] rounded-bl-md'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="描述你的問題..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 px-4 py-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl text-sm focus:outline-none focus:border-[var(--accent)]"
          />
          <button
            onClick={handleSend}
            className="px-4 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-xl transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button className="glass-card p-4 text-left hover:bg-[var(--bg-card-hover)] transition-colors">
            <span className="text-xl mb-2 block">📋</span>
            <h4 className="font-medium text-sm">生成求助文</h4>
            <p className="text-xs text-[var(--text-muted)] mt-1">自動整理系統資訊</p>
          </button>
          <button className="glass-card p-4 text-left hover:bg-[var(--bg-card-hover)] transition-colors">
            <span className="text-xl mb-2 block">📚</span>
            <h4 className="font-medium text-sm">知識庫</h4>
            <p className="text-xs text-[var(--text-muted)] mt-1">查看常見問題解法</p>
          </button>
        </div>
      </div>
    </main>
  );
}
