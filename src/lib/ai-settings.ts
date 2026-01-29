'use client';

import { AISettings, CustomAPIConfig, OAuthProvider } from '@/types';

const STORAGE_KEY = 'pc-guardian-ai-settings';

export const defaultOAuthProviders: OAuthProvider[] = [
  {
    id: 'codex',
    name: 'Codex OAuth',
    icon: '🤖',
    description: 'OpenAI Codex 服務',
    connected: false,
  },
  {
    id: 'anthropic',
    name: 'Anthropic OAuth',
    icon: '🧠',
    description: 'Claude AI 服務',
    connected: false,
  },
  {
    id: 'antigravity',
    name: 'Antigravity OAuth',
    icon: '🚀',
    description: 'Google DeepMind Antigravity 服務',
    connected: false,
  },
  {
    id: 'gemini',
    name: 'Gemini CLI OAuth',
    icon: '✨',
    description: 'Google Gemini 服務',
    connected: false,
  },
];

export const defaultAISettings: AISettings = {
  activeProvider: 'custom',
  customConfigs: [],
  oauthProviders: defaultOAuthProviders,
};

export function loadAISettings(): AISettings {
  if (typeof window === 'undefined') return defaultAISettings;
  
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return defaultAISettings;
    }
  }
  return defaultAISettings;
}

export function saveAISettings(settings: AISettings): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function addCustomConfig(settings: AISettings, config: Omit<CustomAPIConfig, 'id'>): AISettings {
  const newConfig: CustomAPIConfig = {
    ...config,
    id: crypto.randomUUID(),
  };
  return {
    ...settings,
    customConfigs: [...settings.customConfigs, newConfig],
  };
}

export function updateCustomConfig(settings: AISettings, id: string, updates: Partial<CustomAPIConfig>): AISettings {
  return {
    ...settings,
    customConfigs: settings.customConfigs.map(c => 
      c.id === id ? { ...c, ...updates } : c
    ),
  };
}

export function deleteCustomConfig(settings: AISettings, id: string): AISettings {
  return {
    ...settings,
    customConfigs: settings.customConfigs.filter(c => c.id !== id),
  };
}

export function connectOAuthProvider(settings: AISettings, providerId: string, accountName: string): AISettings {
  return {
    ...settings,
    oauthProviders: settings.oauthProviders.map(p =>
      p.id === providerId
        ? { ...p, connected: true, connectedAt: new Date().toISOString(), accountName }
        : p
    ),
  };
}

export function disconnectOAuthProvider(settings: AISettings, providerId: string): AISettings {
  return {
    ...settings,
    oauthProviders: settings.oauthProviders.map(p =>
      p.id === providerId
        ? { ...p, connected: false, connectedAt: undefined, accountName: undefined }
        : p
    ),
  };
}
