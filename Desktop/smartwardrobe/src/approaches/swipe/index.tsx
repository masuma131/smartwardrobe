import { Routes, Route, Navigate } from 'react-router-dom'
import OnboardingScreen from './OnboardingScreen'
import ContextScreen from './ContextScreen'
import OutfitSwipeScreen from './OutfitSwipeScreen'
import OutfitDetailScreen from './OutfitDetailScreen'
import SavedOutfitsScreen from './SavedOutfitsScreen'
import ConfirmScreen from './ConfirmScreen'

export default function SwipeApproach() {
  return (
    <Routes>
      <Route index element={<Navigate to="onboarding" replace />} />
      <Route path="onboarding" element={<OnboardingScreen />} />
      <Route path="context" element={<ContextScreen />} />
      <Route path="outfits" element={<OutfitSwipeScreen />} />
      <Route path="detail" element={<OutfitDetailScreen />} />
      <Route path="saved" element={<SavedOutfitsScreen />} />
      <Route path="confirm" element={<ConfirmScreen />} />
    </Routes>
  )
}
