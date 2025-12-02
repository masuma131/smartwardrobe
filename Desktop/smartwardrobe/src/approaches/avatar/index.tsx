import { Routes, Route, Navigate } from 'react-router-dom'
import OnboardingScreen from './OnboardingScreen'
import ContextScreen from './ContextScreen'
import OutfitScreen from './OutfitScreen'
import ConfirmScreen from './ConfirmScreen'
import SavedScreen from './SavedScreen'
import WardrobeScreen from './WardrobeScreen'
import ProfileScreen from './ProfileScreen'
import AddClothingScreen from './AddClothingScreen'

export default function AvatarApproach() {
    return (
    <Routes>
        <Route index element={<Navigate to="onboarding" replace />} />
        <Route path="onboarding" element={<OnboardingScreen />} />
        <Route path="context" element={<ContextScreen />} />
        <Route path="outfits" element={<OutfitScreen />} />
        <Route path="confirm" element={<ConfirmScreen />} />
        <Route path="saved" element={<SavedScreen />} />
        <Route path="wardrobe" element={<WardrobeScreen />} />
        <Route path="profile" element={<ProfileScreen />} />
        <Route path="add-clothing" element={<AddClothingScreen />} />
    </Routes>
  )
}