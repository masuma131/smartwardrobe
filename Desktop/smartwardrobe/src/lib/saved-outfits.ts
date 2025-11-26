import type { Outfit } from './types'

const STORAGE_KEY = 'smartwardrobe-saved-outfits'

/**
 * Get all saved outfits from localStorage
 */
export function getSavedOutfits(): Outfit[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch (error) {
    console.error('Error loading saved outfits:', error)
    return []
  }
}

/**
 * Save an outfit to localStorage
 */
export function saveOutfit(outfit: Outfit): boolean {
  try {
    const currentSaved = getSavedOutfits()
    
    // Check if already saved
    const alreadySaved = currentSaved.some(saved => saved.id === outfit.id)
    if (alreadySaved) {
      return false // Already saved
    }

    // Add to saved list
    const updated = [outfit, ...currentSaved] // New ones first
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    return true
  } catch (error) {
    console.error('Error saving outfit:', error)
    return false
  }
}

/**
 * Remove a saved outfit
 */
export function removeSavedOutfit(outfitId: string): boolean {
  try {
    const currentSaved = getSavedOutfits()
    const filtered = currentSaved.filter(outfit => outfit.id !== outfitId)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    return true
  } catch (error) {
    console.error('Error removing saved outfit:', error)
    return false
  }
}

/**
 * Check if an outfit is saved
 */
export function isOutfitSaved(outfitId: string): boolean {
  const saved = getSavedOutfits()
  return saved.some(outfit => outfit.id === outfitId)
}

/**
 * Clear all saved outfits
 */
export function clearSavedOutfits(): void {
  localStorage.removeItem(STORAGE_KEY)
}