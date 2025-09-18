# Coffee Recipes Web App Implementation Plan

## 🏗️ Technology Stack

### Frontend
- **React 18** with TypeScript for type safety
- **Vite** for fast development and optimized builds
- **React Router v6** for navigation
- **Tailwind CSS** + **shadcn/ui** for styling and components
- **@dnd-kit** for drag-and-drop functionality
- **Dexie.js** for IndexedDB abstraction
- **Zustand** for state management
- **Lucide React** for icons

### Development Tools
- **ESLint** + **Prettier** for code quality
- **Vitest** for unit testing
- **Playwright** for E2E testing

## 📁 Project Structure

```
coffee-recipes-app/
├── src/
│   ├── components/
│   │   ├── ui/           # shadcn/ui components
│   │   ├── recipe/       # Recipe-specific components
│   │   └── layout/       # Layout components
│   ├── pages/           # Route pages
│   ├── lib/
│   │   ├── db/          # Database layer
│   │   ├── types/       # TypeScript types
│   │   └── utils/       # Utilities
│   ├── stores/          # Zustand stores
│   ├── styles/          # Global styles
│   └── assets/          # Icons, images
├── public/              # Static assets
└── tests/              # Test files
```

## 🗄️ Data Layer Design

### IndexedDB Schema (via Dexie)
```typescript
// Database version 1
recipes: '++id, name, brewer, updatedAt'
```

### State Management
- **Recipe Store** (Zustand): CRUD operations, filtering, search
- **UI Store**: Modal states, view preferences

## 🎨 UI Components & Routes

### Routes
- `/` - Recipe list view
- `/recipe/new` - Create recipe
- `/recipe/:id` - View recipe
- `/recipe/:id/edit` - Edit recipe

### Key Components
1. **RecipeGrid** - Card-based recipe browser
2. **RecipeCard** - Individual recipe preview
3. **RecipeForm** - Create/edit form with step management
4. **StepEditor** - Drag-and-drop step ordering
5. **RecipeViewer** - Clean recipe display
6. **BrewerFilter** - Filter dropdown
7. **SearchBar** - Recipe name search

## 🚀 Implementation Phases

### Phase 1: Foundation (2 days)
- Initialize React + Vite + TypeScript project
- Set up Tailwind CSS + shadcn/ui
- Configure ESLint, Prettier
- Implement Dexie database layer
- Create base types and interfaces

### Phase 2: Core Features (3 days)
- Recipe CRUD operations
- Recipe list with grid layout
- Basic recipe form (no drag-drop yet)
- Recipe detail view
- Zustand store setup

### Phase 3: Advanced Features (2 days)
- Drag-and-drop step reordering
- Search functionality
- Filter by brewer
- Brewer icons
- Form validation

### Phase 4: Polish & Testing (2 days)
- Mobile responsive design
- Loading states & error handling
- Unit tests for critical functions
- E2E tests for main user flows
- Performance optimization

### Phase 5: Final Touches (1 day)
- Accessibility improvements
- PWA manifest for offline
- Documentation
- Deployment setup

## 🎯 Success Metrics
- All acceptance criteria from PRD pass
- Lighthouse score > 90
- Works offline after first load
- Sub-second recipe operations
- Zero runtime errors
- Mobile-first responsive design

## 🔮 Future-Ready Considerations
- Versioned database schema
- Modular component architecture
- Clear separation of concerns
- Prepared for auth integration
- Ready for sync capabilities