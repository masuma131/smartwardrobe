// Core domain types
export interface ClothingItem {
  id: string
  name: string
  category: 'top' | 'bottom' | 'shoes' | 'outerwear'
  imageUrl: string
  tags: string[] // e.g., ['casual', 'warm', 'formal']
}

export interface OutfitContext {
  weather: 'sunny' | 'rainy' | 'cold' | 'hot'
  occasion: 'casual' | 'formal' | 'athletic' | 'party'
  mood?: string
}

export interface Outfit {
  id: string
  items: ClothingItem[]
  context: OutfitContext
  createdAt: number
}

// Analytics types
export interface AnalyticsEvent {
  approach: string // 'avatar', 'flatlay', etc.
  action: string // 'onboarding_complete', 'outfit_saved', etc.
  data: Record<string, any>
  timestamp: number
}
