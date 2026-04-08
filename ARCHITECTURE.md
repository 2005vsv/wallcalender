# 📊 Wall Calendar Architecture & Flow Diagrams

## Component Tree

```
App (Theme Wrapper)
├── Header (Theme Toggle)
└── WallCalendar (Main Component)
    ├── CalendarHeader
    │   ├── Button: Previous Month
    │   ├── Title: Current Month/Year
    │   └── Button: Next Month
    ├── Calendar Container
    │   ├── Hero Image Section
    │   │   ├── Background Image/Gradient
    │   │   └── Month Title Overlay
    │   └── CalendarGrid
    │       ├── Week Day Headers (Sun-Sat)
    │       └── Day Cells (Grid 7x6)
    │           ├── Empty Cells (prev/next month)
    │           ├── Current Month Days
    │           └── Special States
    │               ├── Today Indicator
    │               ├── Start Date
    │               ├── End Date
    │               └── In-Range Dates
    └── NotesSection
        ├── Tabs
        │   ├── Month Overview
        │   └── Date Notes
        ├── Textarea
        └── Auto-save Handler
```

## State Management Flow

```
┌─────────────────────────────────────┐
│      WallCalendar Component         │
└─────────────────────────────────────┘
           │
    ┌──────┴──────────┬──────────────────┬──────────────┐
    │                 │                  │              │
    ▼                 ▼                  ▼              ▼
┌─────────┐    ┌─────────────┐   ┌────────────┐  ┌──────────────┐
│ Current │    │  Date Range │   │   Monthly  │  │  Selected    │
│  Date   │    │ (start,end) │   │   Notes    │  │    Date      │
└─────────┘    └─────────────┘   └────────────┘  └──────────────┘
    │               │                  │              │
    │ Month         │ Click Date       │ Text Input   │ Date
    │ Navigation    │ Selection        │ Changes      │ Selection
    │               │                  │              │
    └───────────────┴──────────────────┴──────────────┘
                        │
                        ▼
            ┌──────────────────────────┐
            │  Re-render Components    │
            └──────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
    Calendar        Notes            Headers
    Updates         Update           Refresh
```

## Date Selection Logic

```
Initial State:
{ start: null, end: null }

First Click (day 10):
{ start: Date(10), end: null }
  └─ Renders with "start-date" class

Second Click (day 20):
{ start: Date(10), end: Date(20) }
  └─ If day < start: Swap them
  └─ All days 10-20 render with "in-range" class

Third Click (day 5):
{ start: Date(5), end: null }
  └─ Reset to start new range
```

## Notes State Structure

```
monthlyNotes: {
  general: "String of general notes for the month",
  dateNotes: {
    "2026-04-10": "Notes for this specific date",
    "2026-04-15": "Another date's notes",
    "2026-04-20": "More date-specific notes"
  }
}

When date is selected:
1. Get date key: "2026-04-10"
2. Look up in dateNotes: monthlyNotes.dateNotes["2026-04-10"]
3. Display in textarea
4. On change: Update dateNotes[key] = newContent
```

## Responsive Layout Flow

```
Viewport >= 1025px (DESKTOP)
┌────────────────────────────────┐
│  App Header                    │
├────────────────────────────────┤
│  Navigation (Prev | Month | Next)
│  ┌─────────────┬──────────────┐
│  │   Image     │   Calendar   │
│  │  (50%)      │   (50%)      │
│  │             │              │
│  │             │              │
│  └─────────────┴──────────────┘
├────────────────────────────────┤
│  Notes Section (Full Width)    │
└────────────────────────────────┘


Viewport 769-1024px (TABLET)
┌────────────────────────────┐
│  App Header                │
├────────────────────────────┤
│  Navigation (Prev | Month | Next)
│  ┌────────────────────────┐
│  │   Image (Full Width)   │
│  │                        │
│  ├────────────────────────┤
│  │  Calendar (Full Width) │
│  │                        │
│  └────────────────────────┘
├────────────────────────────┤
│  Notes Section (Full Width)│
└────────────────────────────┘


Viewport 480-768px (MOBILE)
┌──────────────────┐
│ Header           │
├──────────────────┤
│ Nav (Wrapped)    │
│ Prev | Month     │
│ Next             │
├──────────────────┤
│ Image (Compact)  │
│                  │
├──────────────────┤
│ Calendar         │
│ (Touch-friendly) │
├──────────────────┤
│ Notes            │
│ (Full Width)     │
└──────────────────┘


Viewport < 480px (SMALL MOBILE)
┌──────────────────┐
│ Header           │
│ (Compact)        │
├──────────────────┤
│ Nav              │
│ (Stacked)        │
├──────────────────┤
│ Image            │
│ (Minimal)        │
├──────────────────┤
│ Calendar         │
│ (Minimal)        │
├──────────────────┤
│ Notes            │
│ (Compact)        │
└──────────────────┘
```

## Theme Switching Flow

```
Initial Load:
┌─────────────────┐
│  theme: 'light' │
└─────────────────┘
        │
        ▼
┌──────────────────────────────┐
│  App has class: .light       │
│  CSS Variables load light    │
│  All colors render light     │
└──────────────────────────────┘
        │
   Click 🌙
        │
        ▼
┌─────────────────┐
│  theme: 'dark'  │
└─────────────────┘
        │
        ▼
┌──────────────────────────────┐
│  App has class: .dark        │
│  CSS Variables load dark     │
│  All colors render dark      │
│  Background: Dark Gray       │
│  Text: White                 │
│  Surfaces: Dark Surfaces     │
└──────────────────────────────┘
```

## Animation Timeline

```
Page Load:
0ms     ════════════════════════ 600ms
│       App Fade-In
│       component appears smoothly
│       opacity: 0 → 1
│       transform: translateY(20px) → 0
└─ Complete, visible

Month Navigation Click:
0ms     ════════════════════════ 600ms
│       360° Flip Animation
│       transform: rotateY(0deg) → 360deg
│       opacity: 1 → 0.5 → 1
└─ Complete, new month visible

Date Hover:
0ms ════ 300ms
│   Scale: 1 → 1.05
│   Shadow: small → medium
│   Color: change to gradient
└─ Smooth transition

Date Click:
0ms ════ 300ms
│   Background: change gradient
│   Border: change color
│   Transform: instant
└─ Complete
```

## Data Flow Diagram

```
User Interactions
    │
    ├─ Click Date ──────────┐
    │                       │
    ├─ Type Notes ──────────┤──→ Event Handler
    │                       │
    ├─ Click Theme ─────────┤
    │                       │
    └─ Navigate Month ──────┘
                │
                ▼
        State Update
                │
    ┌───────────┼───────────┐
    │           │           │
    ▼           ▼           ▼
  Date       Notes       Theme
  Range      Text       Toggle
    │           │           │
    └───────────┼───────────┘
                │
                ▼
        Component Re-render
                │
    ┌───────────┼───────────┬─────────────┐
    │           │           │             │
    ▼           ▼           ▼             ▼
Calendar     Notes       Header      Styles
Grid         Display     Update      Update
    │           │           │             │
    └───────────┼───────────┼─────────────┘
                │
                ▼
        Browser Renders
                │
                ▼
        User Sees Update
```

## CSS Variable System

```
Light Mode (:root)
├─ Colors
│  ├─ --primary-color: #2563eb
│  ├─ --secondary-color: #ec4899
│  ├─ --accent-color: #f59e0b
│  ├─ --background-color: #f9fafb
│  ├─ --surface-color: #ffffff
│  ├─ --text-primary: #111827
│  ├─ --text-secondary: #6b7280
│  └─ --border-color: #e5e7eb
├─ Shadows
│  ├─ --shadow-sm: 0 1px 2px 0 rgba(...)
│  ├─ --shadow-md: 0 4px 6px -1px rgba(...)
│  └─ --shadow-lg: 0 10px 15px -3px rgba(...)
├─ Effects
│  ├─ --transition: all 0.3s cubic-bezier(...)
│  └─ --border-radius: 12px
└─ (Applied to all elements)

Dark Mode (.dark class)
├─ Colors (overrides)
│  ├─ --background-color: #111827
│  ├─ --surface-color: #1f2937
│  ├─ --text-primary: #f9fafb
│  ├─ --text-secondary: #d1d5db
│  └─ --border-color: #374151
└─ (Shadows & effects auto-update)
```

## Event Handling Flow

```
User Action
    │
    ├─ Date Click
    │   └─ handleDateClick(day)
    │       ├─ Check if start exists
    │       ├─ Check if end exists
    │       ├─ Set range accordingly
    │       └─ Update state
    │
    ├─ Notes Change
    │   └─ handleUpdateGeneralNotes(content)
    │       ├─ Update monthlyNotes.general
    │       └─ Re-render
    │
    ├─ Theme Toggle
    │   └─ toggleTheme()
    │       ├─ Switch theme state
    │       ├─ CSS variables update
    │       └─ Re-render App
    │
    └─ Month Navigation
        ├─ handlePrevMonth()
        │  ├─ Decrement month
        │  ├─ Trigger flip animation
        │  └─ Re-render calendar
        │
        └─ handleNextMonth()
           ├─ Increment month
           ├─ Trigger flip animation
           └─ Re-render calendar
```

## Component Communication

```
App (Parent)
  └─ Passes: (none, manages own state)
  └─ Receives: None
      │
      ├─ WallCalendar (Child)
      │   ├─ Passes: handlers, props to children
      │   ├─ Receives: None
      │       │
      │       ├─ CalendarHeader (Grandchild)
      │       │   ├─ Passes: onPrevMonth, onNextMonth
      │       │   └─ Receives: currentDate
      │       │
      │       ├─ CalendarGrid (Grandchild)
      │       │   ├─ Passes: onDateClick, date states
      │       │   └─ Receives: calendar data
      │       │
      │       └─ NotesSection (Grandchild)
      │           ├─ Passes: handlers
      │           └─ Receives: notes data
```

## File Size & Bundle Impact

```
Production Build:
┌─────────────────────────────────┐
│ index.html (0.46 KB)            │  ┐
├─────────────────────────────────┤  ├─ Total: 211 KB
│ index.css (10.57 KB)            │  ├─ Gzipped: 65 KB
├─────────────────────────────────┤  │
│ index.js (200.39 KB)            │  │
│ - React Runtime                 │  │
│ - All Components                │  │
│ - All State Logic               │  │
└─────────────────────────────────┘  ┘

Distribution:
- HTML: 0.22% (0.46 KB)
- CSS: 5.01% (10.57 KB)
- JavaScript: 94.77% (200.39 KB)
```

---

**All diagrams show the complete architecture and flow of the Wall Calendar component!**
