# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a bowling score tracking application. The core functionality involves calculating bowling scores according to standard ten-pin bowling rules, including:
- Strike scoring: 10 + next 2 rolls
- Spare scoring: 10 + next 1 roll
- Open frame scoring: sum of 2 rolls
- 10th frame special rules: bonus rolls for strikes/spares

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build for production (static export)
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Project Structure

```
bowling-score/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with AppProvider
│   ├── page.tsx           # Main page with tab navigation
│   └── globals.css        # Global styles and animations
├── components/            # React components
│   ├── PlayerList.tsx     # Player management
│   ├── ScoreInput.tsx     # Score input table
│   ├── Statistics.tsx     # Individual statistics
│   ├── TeamManager.tsx    # Team management
│   ├── TeamStatistics.tsx # Team statistics
│   ├── RuleSettings.tsx   # Rule configuration
│   ├── DataReset.tsx      # Reset functionality
│   └── ConfirmDialog.tsx  # Confirmation modal
├── contexts/              # React Context
│   └── AppContext.tsx     # Global state management
├── types/                 # TypeScript types
│   └── index.ts           # All type definitions
├── utils/                 # Utility functions
│   └── calculations.ts    # Statistics calculation logic
└── docs/                  # Development tickets
```

## Architecture Notes

### State Management

This app uses React Context API for global state management:
- **AppContext**: Manages players, teams, rules, and all CRUD operations
- **sessionStorage**: Automatic persistence (data survives page reload but not browser close)
- **Real-time updates**: All components reactively update when state changes

### Key Features

1. **Three Main Views** (Tab Navigation):
   - Individual: Player management, score input, statistics
   - Team: Team management, team statistics, rankings
   - Settings: Rule configuration, data reset

2. **Rule Settings**:
   - Exclude highest/lowest scores from calculations
   - Apply rules to individual or team statistics independently
   - Validation: total exclusions must be less than total games

3. **Responsive Design**:
   - Mobile-first approach (min-width: 320px)
   - Touch-optimized (min tap size: 44x44px)
   - High contrast for dark bowling alley environments
   - Smooth animations and transitions

### Bowling Score Calculation

Note: This app currently handles manual score entry, not frame-by-frame calculation.
For future frame-by-frame scoring implementation:

1. **Frame-by-frame calculation**: Scores cannot always be calculated immediately after a roll. Strikes and spares require looking ahead to future rolls.

2. **State management**: Track current frame, roll within frame, pins remaining, and whether each frame was a strike/spare.

3. **10th frame complexity**: The 10th frame allows up to 3 rolls if strikes/spares are scored. This is a common source of edge cases.

4. **Validation**: Ensure total pins knocked down in a frame never exceeds 10 (except in 10th frame bonus rolls).

### Testing Strategy

When writing tests for bowling score calculation:
- Test perfect game (all strikes = 300)
- Test all spares game (150)
- Test all gutter balls (0)
- Test alternating strikes and gutters
- Test 10th frame edge cases (strike-strike-strike, spare-strike, etc.)
- Test invalid inputs (negative pins, too many pins, etc.)
