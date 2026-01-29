// AI Provider configuration types
export interface CustomAPIConfig {
  id: string;
  name: string;
  apiUrl: string;
  modelName: string;
  apiKey: string;
  enabled: boolean;
}

export interface OAuthProvider {
  id: string;
  name: string;
  icon: string;
  description: string;
  connected: boolean;
  connectedAt?: string;
  accountName?: string;
}

export interface AISettings {
  activeProvider: 'custom' | 'oauth';
  customConfigs: CustomAPIConfig[];
  oauthProviders: OAuthProvider[];
  selectedProviderId?: string;
}

// Module types
export interface HardwareIssue {
  id: string;
  component: string;
  title: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  affectedVersions: string[];
  description: string;
  source: string;
  reportedAt: string;
  reportsCount: number;
}

export interface WarrantyItem {
  id: string;
  component: string;
  brand: string;
  model: string;
  purchaseDate: string;
  warrantyEndDate: string;
  store: string;
  receiptImage?: string;
}

export interface PriceAlert {
  id: string;
  component: string;
  targetPrice: number;
  currentPrice: number;
  stores: string[];
  enabled: boolean;
}
