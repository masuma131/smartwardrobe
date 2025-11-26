# Swipe Approach - Visual Architecture

## Component Hierarchy

```
SwipeApproach (Router)
│
├── OnboardingScreen
│   └── Collects: participantId
│   └── Stores: swipe_task_start
│   └── Routes to: ContextScreen
│
├── ContextScreen
│   └── Inputs: weather, occasion, mood
│   └── Actions: generateOutfits(3)
│   └── Stores: outfit_context
│   └── Routes to: OutfitSwipeScreen
│
├── OutfitSwipeScreen (Main)
│   │
│   ├── SwipeCard (×3 animated)
│   │   ├── Uses: Framer Motion drag
│   │   ├── Tracks: swipe speed, direction
│   │   └── Events: outfit-swiped (custom)
│   │
│   ├── Stats Display
│   │   ├── Liked count
│   │   ├── Current index
│   │   └── Remaining count
│   │
│   └── Action Buttons
│       ├── Regenerate → New outfits
│       └── Inspect → OutfitDetailScreen
│
├── OutfitDetailScreen
│   │
│   ├── Item Grid (2×2)
│   │   └── Click item → showAlternatives
│   │
│   └── Alternatives Panel
│       ├── Current item display
│       └── Alternative items list
│           └── Click to swap
│
├── SavedOutfitsScreen
│   │
│   ├── Main Preview
│   │   └── Large outfit display
│   │
│   └── Alternatives Carousel
│       └── Click to select
│
└── ConfirmScreen
    ├── Success animation
    ├── Final outfit preview
    ├── Session stats
    └── Next action buttons
```

## Data Flow Diagram

```
User Input
    ↓
Session Storage
    ├── participantId
    ├── swipe_task_start (timestamp)
    ├── outfit_context
    ├── liked_outfits
    ├── inspecting_outfit
    └── final_outfit
    ↓
Event Tracking
    ├── trackEvent() calls
    ├── Analytics events array
    ├── localStorage: smartwardrobe-analytics
    └── Each event with timestamp
    ↓
Analytics Export
    └── JSON download or API send
```

## Swipe Gesture Detection

```
User Drags Card
    ↓
Framer Motion captures movement
    ├── offset.x (horizontal distance)
    ├── velocity.x (speed)
    └── timestamp (for duration)
    ↓
Check Thresholds
    ├── Distance > 100px? OR
    └── Velocity > 500px/s?
    ↓
Calculate Direction
    ├── offset.x > 0 → RIGHT (Like)
    └── offset.x < 0 → LEFT (Pass)
    ↓
Fire Event
    ├── outfit-swiped custom event
    ├── Include: direction, speed, outfitId
    └── Update UI state
    ↓
Track Analytics
    └── outfit_swiped_left OR outfit_swiped_right
```

## Screen Transitions

```
START
  │
  ├─► Onboarding ────► (Start Timer)
  │        │
  │        └─► Context Selection ────► (Generate Outfits)
  │               │
  │               └─► Outfit Swipe Screen (Loop)
  │                     │
  │                     ├─► [Swipe Left/Right]
  │                     │     └─► Like or Pass
  │                     │
  │                     ├─► [Tap Card]
  │                     │     └─► Detail Screen (Loop)
  │                     │          │
  │                     │          ├─► [Click Item]
  │                     │          │     └─► Show Alternatives
  │                     │          │
  │                     │          └─► [Done]
  │                     │               └─► Back to Swipe
  │                     │
  │                     └─► [All Swiped] ────► Saved Outfits
  │                                              │
  │                                              ├─► [Select Favorite]
  │                                              └─► Confirm Screen
  │
  └─ (End, Show Results, Option to Continue)
```

## File Dependencies

```
index.tsx (Router)
├── imports OnboardingScreen.tsx
├── imports ContextScreen.tsx
├── imports OutfitSwipeScreen.tsx
│   └── imports SwipeCard.tsx
│       └── requires: Framer Motion, Lucide icons
├── imports OutfitDetailScreen.tsx
├── imports SavedOutfitsScreen.tsx
├── imports ConfirmScreen.tsx
│
└── All components import:
    ├── react, react-router-dom
    ├── lib/types.ts (TypeScript interfaces)
    ├── lib/outfit-engine.ts (generateOutfits, swapItem, etc.)
    ├── lib/analytics.ts (trackEvent)
    ├── lucide-react (icons)
    └── framer-motion (animations)
```

## Component State Management

```
OnboardingScreen
├── State: participantId (string)
└── Effects: None

ContextScreen
├── State: context (OutfitContext)
├── State: mood (string)
└── Effects: None

OutfitSwipeScreen
├── State: context (OutfitContext | null)
├── State: outfits (Outfit[])
├── State: currentIndex (number)
├── State: likedOutfits (Outfit[])
├── State: swipeCount (number)
├── State: isLoading (boolean)
└── Effects:
    ├── Initialize outfits on mount
    └── Listen for swipe events

SwipeCard
├── State: startSwipeTime (number | null)
└── Effects: None (pure render)

OutfitDetailScreen
├── State: outfit (Outfit | null)
├── State: context (OutfitContext | null)
├── State: swappingItem (ClothingItem | null)
├── State: alternatives (ClothingItem[])
├── State: swapCount (number)
└── Effects:
    └── Load outfit from session storage on mount

SavedOutfitsScreen
├── State: likedOutfits (Outfit[])
├── State: context (OutfitContext | null)
├── State: selectedOutfit (Outfit | null)
├── State: participantId (string)
└── Effects:
    └── Load data from session storage on mount

ConfirmScreen
├── State: outfit (Outfit | null)
├── State: context (OutfitContext | null)
├── State: participantId (string)
├── State: taskDuration (number)
└── Effects:
    └── Load data and calculate duration on mount
```

## Analytics Event Flow

```
Session Lifecycle
│
├─ onboarding_complete
│  └── Data: { participantId, timestamp }
│
├─ context_selected
│  └── Data: { weather, occasion, mood }
│
├─ outfits_generated
│  └── Data: { count: 3, context }
│
├─ [Loop: Swipe Outfits]
│  │
│  ├─ outfit_swiped_right
│  │  └── Data: { outfitIndex, outfitId }
│  │
│  ├─ outfit_swiped_left
│  │  └── Data: { outfitIndex, outfitId }
│  │
│  ├─ outfit_inspected (when user taps)
│  │  └── Data: { outfitId, itemCount }
│  │
│  ├─ item_selected_for_swap
│  │  └── Data: { itemId, category, alternativesCount }
│  │
│  ├─ item_swapped
│  │  └── Data: { oldItemId, newItemId, category }
│  │
│  └─ detail_screen_approved
│     └── Data: { outfitId, swapsInSession }
│
├─ outfits_regenerated (optional)
│  └── Data: { previousLikes }
│
├─ swiping_complete
│  └── Data: { totalOutfitsViewed, outfitsLiked, totalSwipes }
│
├─ saved_screen_viewed
│  └── Data: { totalLikedOutfits, participantId }
│
└─ task_completed
   └── Data: { outfitId, timeElapsed, totalLiked, participantId, context }
```

## Navigation Paths

```
/swipe                    → Redirects to /swipe/onboarding
/swipe/onboarding         → OnboardingScreen
/swipe/context            → ContextScreen
/swipe/outfits            → OutfitSwipeScreen
/swipe/detail             → OutfitDetailScreen
/swipe/saved              → SavedOutfitsScreen
/swipe/confirm            → ConfirmScreen

Typical User Path:
onboarding → context → outfits ↔ detail → outfits → saved → confirm

Alternative Paths:
- From outfits: Can regenerate to get new outfits
- From outfits: Can jump to detail by tapping
- From detail: Can go back to continue swiping
- From saved: Can go back to keep swiping
```

## Gesture Detection Flowchart

```
Start Drag
    ↓
Record Start Time
    ↓
    ├─ Calculate Drag Distance (offset.x)
    │
    ├─ Get Swipe Velocity (velocity.x)
    │
    └─ Calculate Duration
        ↓
    ┌─ Distance > 100px? ────→ YES → Check direction
    │                             │
    │                             ├─ x > 0 → RIGHT (Like)
    │                             └─ x < 0 → LEFT (Pass)
    │                             ↓
    │                             Fire outfit-swiped event
    │                             ↓
    │                             Move to next card
    │
    └─ OR Velocity > 500px/s?
        ├─ YES → Fire swipe event (same as above)
        └─ NO → Snap back to original position
```

## Key Interaction Points

```
Interface Interaction Points:

Onboarding
└─ Input Text Field
   └─ Button: "Start Task"

Context Screen
├─ Weather Buttons (4)
├─ Occasion Buttons (4)
├─ Mood Chips (3)
└─ Button: "Generate Outfits"

Swipe Screen
├─ Card Area
│  ├─ Drag gesture
│  └─ Tap to inspect
├─ Button: "New Set" (regenerate)
└─ Button: "Inspect"

Detail Screen
├─ Item Grid
│  └─ Click item to swap
├─ Alternatives List
│  └─ Click to swap
├─ Button: "Keep Swiping"
└─ Button: "Good to Go"

Saved Screen
├─ Outfit Card Options
│  └─ Click to select
├─ Button: "Back to Swiping"
└─ Button: "Confirm & Complete"

Confirm Screen
├─ Button: "Try New Scenario"
└─ Button: "Back to Start"
```

---

This architecture ensures:
✅ Clear component separation  
✅ Unidirectional data flow  
✅ Easy to track analytics  
✅ Simple state management  
✅ Scalable to add new features  
✅ Easy to test interactions  
