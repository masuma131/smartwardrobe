# SmartWardrobe - Mobile Outfit Recommendation Prototype

A mobile-first web application testing different UI approaches for outfit recommendations.

## Overview

SmartWardrobe presents 5 different user interface approaches for the same outfit recommendation functionality. This project is designed for HCI usability testing and comparison.

## Tech Stack

- **React 18** with TypeScript
- **Vite** - Build tool
- **React Router** - Navigation
- **Lucide React** - Icons
- Inline styles (no Tailwind dependency)

## Quick Start
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:5173
```

## Project Structure
```
src/
├── approaches/          # 5 UI implementations
│   ├── avatar/         # Avatar Try-On (Inprogress)
│   ├── swipe/          # Swipe-Based (Todo)
│   └── capsule/        # Capsule Builder (placeholder)
└── lib/                # Shared backend logic
    ├── mock-wardrobe.ts    # 25 clothing items
    ├── outfit-engine.ts    # Outfit generation
    ├── analytics.ts        # Event tracking
    └── types.ts            # TypeScript types
```

## Features

### Completed Approaches

**1. Avatar Try-On (Blue)**
- Paper-doll style outfit display
- Vertical clothing stack
- Item-by-item swapping
- Bottom navigation

**2. Flat-Lay Collage (Purple)**
- Side-by-side outfit comparison
- Grid layout
- Multi-outfit selection

### Shared Functionality

- Context-based outfit generation (weather + occasion)
- 25 pre-loaded wardrobe items
- Item swapping
- Analytics tracking (localStorage)
- Mobile-optimized (375px - 500px)

## Testing

Each approach tracks:
- Task completion time
- User interactions
- Item swaps
- Navigation patterns

Export analytics:
```javascript
// Browser console
JSON.parse(localStorage.getItem('smartwardrobe-analytics'))
```

## Team

BTH745 Project • Group 1 • 2024
- Masuma Begum
- Mary-Anne Ibeh
- Daniel Cheng
- Aliasgher Virani
- Rajini Deshika

## License

Academic project - TMU 2024