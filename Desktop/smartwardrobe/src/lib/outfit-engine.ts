import { mockWardrobe } from './mock-wardrobe'
import type { OutfitContext, Outfit, ClothingItem } from './types'

/**
 * Get next item for a specific category, excluding already rejected items
 */
export function getNextCategoryItem(
  category: ClothingItem['category'],
  context: OutfitContext,
  excludeIds: string[] = []
): ClothingItem {
  const suitableItems = filterByContext(mockWardrobe, context)
  const availableItems = suitableItems.filter(
    item => item.category === category && !excludeIds.includes(item.id)
  )

  if (availableItems.length === 0) {
    // Fallback: get any item from this category
    const allItems = mockWardrobe.filter(item => item.category === category)
    return allItems[Math.floor(Math.random() * allItems.length)]
  }

  return availableItems[Math.floor(Math.random() * availableItems.length)]
}

/**
 * Generate items to swipe through individually (1 top, 1 bottom, 1 shoe)
 * Used by the Swipe approach
 */
export function generateSwipeItems(context: OutfitContext): ClothingItem[] {
  const suitableItems = filterByContext(mockWardrobe, context)
  
  const top = pickRandomItem(suitableItems, 'top')
  const bottom = pickRandomItem(suitableItems, 'bottom')
  const shoes = pickRandomItem(suitableItems, 'shoes')
  
  return [top, bottom, shoes]
}

/**
 * Generate outfits based on context
 * This is the CORE SHARED LOGIC used by all 5 approaches
 */
export function generateOutfits(context: OutfitContext, count: number = 3): Outfit[] {
  const outfits: Outfit[] = []

  for (let i = 0; i < count; i++) {
    const outfit = generateSingleOutfit(context)
    outfits.push(outfit)
  }

  return outfits
}

function generateSingleOutfit(context: OutfitContext): Outfit {
  // Filter items that match the context
  const suitableItems = filterByContext(mockWardrobe, context)

  // Pick one item from each category
  const top = pickRandomItem(suitableItems, 'top')
  const bottom = pickRandomItem(suitableItems, 'bottom')
  const shoes = pickRandomItem(suitableItems, 'shoes')
  
  // Optionally add outerwear for cold/rainy weather
  const items: ClothingItem[] = [top, bottom, shoes]
  
  if (context.weather === 'cold' || context.weather === 'rainy') {
    const outerwear = pickRandomItem(suitableItems, 'outerwear')
    items.push(outerwear)
  }

  return {
    id: `outfit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    items,
    context,
    createdAt: Date.now()
  }
}

/**
 * Filter wardrobe items by context tags
 */
function filterByContext(wardrobe: ClothingItem[], context: OutfitContext): ClothingItem[] {
  const relevantTags = [
    context.weather,
    context.occasion,
    'versatile' // Always include versatile items
  ]

  return wardrobe.filter(item => 
    item.tags.some(tag => relevantTags.includes(tag))
  )
}

/**
 * Pick a random item from a specific category
 */
function pickRandomItem(items: ClothingItem[], category: ClothingItem['category']): ClothingItem {
  const categoryItems = items.filter(item => item.category === category)
  
  if (categoryItems.length === 0) {
    // Fallback: pick from all wardrobe items in this category
    const fallbackItems = mockWardrobe.filter(item => item.category === category)
    return fallbackItems[Math.floor(Math.random() * fallbackItems.length)]
  }

  return categoryItems[Math.floor(Math.random() * categoryItems.length)]
}

/**
 * Swap a specific item in an outfit
 */
export function swapItem(outfit: Outfit, itemToReplace: ClothingItem): Outfit {
  const alternatives = mockWardrobe.filter(
    item => item.category === itemToReplace.category && item.id !== itemToReplace.id
  )

  if (alternatives.length === 0) {
    return outfit // Can't swap if no alternatives
  }

  const newItem = alternatives[Math.floor(Math.random() * alternatives.length)]

  return {
    ...outfit,
    items: outfit.items.map(item => 
      item.id === itemToReplace.id ? newItem : item
    ),
    id: `outfit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}` // New ID for modified outfit
  }
}

/**
 * Get alternative items for a specific category and context
 */
export function getAlternatives(category: ClothingItem['category'], context: OutfitContext, excludeIds: string[] = []): ClothingItem[] {
  const suitableItems = filterByContext(mockWardrobe, context)
  
  return suitableItems
    .filter(item => item.category === category && !excludeIds.includes(item.id))
    .slice(0, 5) // Return max 5 alternatives
}
