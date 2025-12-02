import { Routes, Route, Navigate } from 'react-router-dom'
import OnboardingScreen from './OnboardingScreen'
import CapsuleBuilderScreen from './CapsuleBuilderScreen'
import WardrobeScreen from './WardrobeScreen'
import SavedScreen from './SavedScreen'
import ProfileScreen from './ProfileScreen'
import CapsuleViewScreen from './CapsuleViewScreen'
import OutfitsScreen from './OutfitScreen'
import AddClothingScreen from './AddClothingScreen'



export default function CapsuleApproach() {
  return (
    <Routes>
      <Route index element={<Navigate to="onboarding" replace />} />
      <Route path="onboarding" element={<OnboardingScreen />} />
      <Route path="builder" element={<CapsuleBuilderScreen />} />
      <Route path="wardrobe" element={<WardrobeScreen />} />
      <Route path="saved" element={<SavedScreen />} />
      <Route path="profile" element={<ProfileScreen />} />
      <Route path="outfits" element={<OutfitsScreen />} />
      <Route path="view" element={<CapsuleViewScreen />} />
      <Route path="add-clothing" element={<AddClothingScreen />} />

    </Routes>
  )
}