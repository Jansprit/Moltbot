'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import { AISettings, CustomAPIConfig } from '@/types';
import {
  loadAISettings,
  saveAISettings,
  addCustomConfig,
  updateCustomConfig,
  deleteCustomConfig,
  connectOAuthProvider,
  disconnectOAuthProvider,
  defaultAISettings,
} from '@/lib/ai-settings';

export default function SettingsPage() {
  const [settings, setSettings] = useState<AISettings>(defaultAISettings);
  const [activeTab, setActiveTab] = useState<'custom' | 'oauth'>('custom');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    apiUrl: '',
    modelName: '',
    apiKey: '',
  });

  useEffect(() => {
    setSettings(loadAISettings());
  }, []);

  const handleSave = (newSettings: AISettings) => {
    setSettings(newSettings);
    saveAISettings(newSettings);
  };

  const handleAddConfig = () => {
    if (!formData.name || !formData.apiUrl || !formData.apiKey) return;
    
    const newSettings = addCustomConfig(settings, {
      ...formData,
      enabled: true,
    });
    handleSave(newSettings);
    setFormData({ name: '', apiUrl: '', modelName: '', apiKey: '' });
    setShowAddForm(false);
  };

  const handleUpdateConfig = (id: string, updates: Partial<CustomAPIConfig>) => {
    const newSettings = updateCustomConfig(settings, id, updates);
    handleSave(newSettings);
  };

  const handleDeleteConfig = (id: string) => {
    if (confirm('確定要刪除此 API 設定？')) {
      const newSettings = deleteCustomConfig(settings, id);
      handleSave(newSettings);
    }
  };

  const handleOAuthConnect = (providerId: string) => {
    // Simulate OAuth flow
    const accountName = prompt('請輸入授權帳號名稱（模擬）：');
    if (accountName) {
      const newSettings = connectOAuthProvider(settings, providerId, accountName);
      handleSave(newSettings);
    }
  };

  const handleOAuthDisconnect = (providerId: string) => {
    if (confirm('確定要解除此 OAuth 連接？')) {
      const newSettings = disconnectOAuthProvider(settings, providerId);
      handleSave(newSettings);
    }
  };

  return (
    <main className="min-h-screen">
      <Header title="AI 設定" showBack showSettings={false} />
      
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-[var(--bg-card)] rounded-xl mb-6">
          <button
            onClick={() => setActiveTab('custom')}
            className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === 'custom'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            🔑 自訂 API
          </button>
          <button
            onClick={() => setActiveTab('oauth')}
            className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === 'oauth'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            🔗 OAuth 授權
          </button>
        </div>

        {/* Custom API Tab */}
        {activeTab === 'custom' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[var(--text-secondary)]">
                自訂 AI 服務 API 連接
              </p>
              <button
                onClick={() => setShowAddForm(true)}
                className="px-4 py-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium rounded-lg transition-colors"
              >
                + 新增
              </button>
            </div>

            {/* Add Form */}
            {showAddForm && (
              <div className="glass-card p-4 space-y-4 animate-fade-in">
                <h3 className="font-semibold">新增 API 設定</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-[var(--text-muted)] mb-1">服務名稱 *</label>
                    <input
                      type="text"
                      placeholder="例如：OpenAI、Claude、Custom LLM"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-muted)] mb-1">API 位址 *</label>
                    <input
                      type="url"
                      placeholder="https://api.example.com/v1/chat/completions"
                      value={formData.apiUrl}
                      onChange={(e) => setFormData({ ...formData, apiUrl: e.target.value })}
                      className="w-full px-3 py-2 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-muted)] mb-1">模型名稱</label>
                    <input
                      type="text"
                      placeholder="例如：gpt-4、claude-3-opus、gemini-pro"
                      value={formData.modelName}
                      onChange={(e) => setFormData({ ...formData, modelName: e.target.value })}
                      className="w-full px-3 py-2 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-muted)] mb-1">API Key *</label>
                    <input
                      type="password"
                      placeholder="sk-..."
                      value={formData.apiKey}
                      onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                      className="w-full px-3 py-2 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleAddConfig}
                    className="flex-1 py-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    儲存
                  </button>
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setFormData({ name: '', apiUrl: '', modelName: '', apiKey: '' });
                    }}
                    className="flex-1 py-2 bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-sm font-medium rounded-lg hover:bg-[var(--border)] transition-colors"
                  >
                    取消
                  </button>
                </div>
              </div>
            )}

            {/* Config List */}
            {settings.customConfigs.length === 0 && !showAddForm ? (
              <div className="glass-card p-8 text-center">
                <p className="text-4xl mb-3">🔌</p>
                <p className="text-[var(--text-secondary)]">尚未設定任何 API</p>
                <p className="text-sm text-[var(--text-muted)] mt-1">點擊「新增」開始設定</p>
              </div>
            ) : (
              <div className="space-y-3">
                {settings.customConfigs.map((config) => (
                  <div key={config.id} className="glass-card p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{config.name}</h4>
                          <span className={`w-2 h-2 rounded-full ${config.enabled ? 'bg-[var(--accent)]' : 'bg-[var(--text-muted)]'}`}></span>
                        </div>
                        <p className="text-xs text-[var(--text-muted)] mt-1 break-all">{config.apiUrl}</p>
                        {config.modelName && (
                          <p className="text-xs text-[var(--text-secondary)] mt-1">模型：{config.modelName}</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdateConfig(config.id, { enabled: !config.enabled })}
                          className={`px-3 py-1 text-xs rounded-lg transition-colors ${
                            config.enabled
                              ? 'bg-[var(--accent)]/20 text-[var(--accent)]'
                              : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'
                          }`}
                        >
                          {config.enabled ? '啟用中' : '已停用'}
                        </button>
                        <button
                          onClick={() => handleDeleteConfig(config.id)}
                          className="p-1 text-[var(--danger)] hover:bg-[var(--danger)]/20 rounded transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* OAuth Tab */}
        {activeTab === 'oauth' && (
          <div className="space-y-4">
            <p className="text-sm text-[var(--text-secondary)]">
              使用 OAuth 授權連接 AI 服務
            </p>

            <div className="space-y-3">
              {settings.oauthProviders.map((provider) => (
                <div key={provider.id} className="glass-card p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[var(--bg-secondary)] flex items-center justify-center text-2xl">
                        {provider.icon}
                      </div>
                      <div>
                        <h4 className="font-medium">{provider.name}</h4>
                        <p className="text-xs text-[var(--text-muted)]">{provider.description}</p>
                        {provider.connected && provider.accountName && (
                          <p className="text-xs text-[var(--accent)] mt-1">
                            ✓ 已連接：{provider.accountName}
                          </p>
                        )}
                      </div>
                    </div>
                    {provider.connected ? (
                      <button
                        onClick={() => handleOAuthDisconnect(provider.id)}
                        className="px-4 py-2 bg-[var(--danger)]/20 text-[var(--danger)] text-sm font-medium rounded-lg hover:bg-[var(--danger)]/30 transition-colors"
                      >
                        解除連接
                      </button>
                    ) : (
                      <button
                        onClick={() => handleOAuthConnect(provider.id)}
                        className="px-4 py-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        授權連接
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card p-4 mt-6">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <span>ℹ️</span> 關於 OAuth 授權
              </h4>
              <ul className="text-sm text-[var(--text-secondary)] space-y-1">
                <li>• 授權後，App 將使用您的帳號配額</li>
                <li>• 您的 API Key 不會被儲存在本地</li>
                <li>• 隨時可以解除授權連接</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
