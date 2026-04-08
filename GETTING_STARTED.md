# 🎯 Wall Calendar - Getting Started Guide

Welcome to the Wall Calendar project! This guide will help you get started with the fully functional, responsive React calendar component.

## 📋 Project Overview

This is a production-ready React wall calendar component featuring:
- ✅ Beautiful wall calendar aesthetic with hero image
- ✅ Interactive date range selection
- ✅ Integrated notes section (monthly & date-specific)
- ✅ Fully responsive design (desktop, tablet, mobile)
- ✅ Dark/Light theme support
- ✅ Smooth animations and transitions
- ✅ Keyboard navigation support
- ✅ TypeScript for type safety

## 🚀 Quick Start (2 minutes)

### Step 1: Open the project
The project is already set up in VS Code at:
```
c:\Users\verne\OneDrive\Documents\Desktop\tufproject
```

### Step 2: Install dependencies
Open the terminal and run:
```bash
npm install
```
(Dependencies are already installed from setup)

### Step 3: Start the development server
```bash
npm run dev
```

Or use the VS Code task:
- Press `Ctrl+Shift+B` to open tasks
- Select "Dev: Start Wall Calendar"
- The dev server will start at `http://localhost:5173`

## 💻 What You Get

### ✨ Features Implemented

#### 1. **Wall Calendar Aesthetic**
- Beautiful hero image at the top with month/year overlay
- Color-coded gradient backgrounds based on current month
- Professional layout inspired by physical wall calendars

#### 2. **Date Range Selection**
- Click a date to set the start date
- Click another date to set the end date
- All dates in between are highlighted
- Visual indicators for start and end dates
- Easy-to-restart selection by clicking a new date

#### 3. **Integrated Notes**
- **Month Overview Tab**: Add general notes for the entire month
- **Date Notes Tab**: Select a date and add specific notes
- Auto-saves notes to component state
- Helpful prompts and descriptions

#### 4. **Responsive Design**
- **Desktop (1025px+)**: Side-by-side layout with image on left, calendar on right
- **Tablet (769-1024px)**: Stacked layout with optimized spacing
- **Mobile (480-768px)**: Full-width touch-optimized layout
- **Small Mobile (<480px)**: Compact view with essential features

#### 5. **Interactive Elements**
- Theme toggle (Light/Dark mode) in the header
- Smooth month navigation with animations
- Current date highlighting with indicator dot
- Keyboard navigation support (Tab, Enter, Space)
- Touch-friendly buttons on mobile

## 📱 Trying It Out

### Test Date Range Selection
1. Open the calendar
2. Click on April 10 (it becomes the start date)
3. Click on April 20 (it becomes the end date)
4. Notice the gradient highlighting for dates in between
5. Click any date to start a new range

### Add Notes
1. Scroll to the "Notes & Tasks" section at the bottom
2. Click "Month Overview" tab
3. Type some monthly notes (they auto-save)
4. Click on a date in the calendar
5. Click "Date Notes" tab
6. Add specific notes for that date

### Toggle Theme
1. Click the moon (🌙) or sun (☀️) icon in the top-right
2. Watch the entire interface change to dark/light mode

### Test Responsive Design
1. Press `F12` to open Developer Tools
2. Click the device toggle (📱) to view responsive mode
3. Try different screen sizes (iPhone, iPad, Desktop)
4. All features work perfectly on mobile!

## 📁 Project Files

```
src/
├── components/
│   ├── WallCalendar.tsx          # Main logic & state management
│   ├── CalendarHeader.tsx         # Month navigation
│   ├── CalendarGrid.tsx           # Day grid & selection
│   └── NotesSection.tsx           # Notes interface
├── styles/
│   ├── WallCalendar.css           # Layout styles
│   ├── CalendarHeader.css         # Navigation styles
│   ├── CalendarGrid.css           # Grid styles
│   └── NotesSection.css           # Notes styles
├── App.tsx                        # Theme wrapper
├── App.css                        # App styles
├── index.css                      # Global styles
└── main.tsx                       # Entry point

dist/                             # Built files (after npm run build)
```

## 🎨 Customization Ideas

### Change Colors
Edit `src/index.css` to modify CSS variables:
```css
:root {
  --primary-color: #your-color;    /* Blue */
  --secondary-color: #your-color;  /* Pink */
  --accent-color: #your-color;     /* Amber */
}
```

### Add Real Images
Edit `src/components/WallCalendar.tsx` line ~40:
```typescript
// Replace gradient with real image
const calendarImageUrl = `https://images.example.com/month-${month}.jpg`;
```

### Add Holidays
Edit `src/components/CalendarGrid.tsx` to add holiday detection:
```typescript
const holidays = {
  4: [4, 15, 22], // April holidays
};
const isHoliday = holidays[currentMonth]?.includes(day);
```

## 🛠️ Development Tasks

All tasks can be run from VS Code:
- Press `Ctrl+Shift+B` to see available tasks

### Available Commands
```bash
npm run dev      # Start dev server (hot reload)
npm run build    # Create production build
npm run preview  # Preview production build
```

## 📚 Code Structure

### WallCalendar.tsx - Main Component
Manages:
- Current month and year
- Date range selection (start, end dates)
- Monthly notes and date-specific notes
- Month navigation logic

### CalendarGrid.tsx - Day Grid
Displays:
- Calendar days in a 7-column grid
- Visual states (today, selected, in-range)
- Click handlers for date selection

### NotesSection.tsx - Notes Interface
Features:
- Tab navigation (month/date views)
- Textarea for note input
- Automatic state management

### CalendarHeader.tsx - Navigation
Includes:
- Previous/Next month buttons
- Current month/year display
- Animation triggers

## 🎯 Key Features Explained

### Date Range Selection
- **First Click**: Sets start date (highlighted with gradient)
- **Second Click**: Sets end date (dates between highlighted)
- **New Range**: Click any date to start fresh selection

### Notes Auto-Save
- Notes are stored in component state
- They persist during the current session
- To permanently save, add a backend API call

### Animation Effects
- **Fade-in**: Component loads smoothly
- **Flip**: Month changes with rotation animation
- **Hover**: Dates scale and highlight on hover

### Keyboard Support
- **Tab**: Navigate through interactive elements
- **Enter/Space**: Select dates when focused
- **Arrow Keys**: Navigate the calendar (can be added)

## 🔍 Testing Checklist

- [ ] Desktop view works (1200px+)
- [ ] Tablet view works (768px - 1024px)
- [ ] Mobile view works (320px - 480px)
- [ ] Date range selection works
- [ ] Notes auto-save
- [ ] Theme toggle works
- [ ] Month navigation works
- [ ] Keyboard navigation works
- [ ] Animations are smooth
- [ ] All colors are visible in both themes

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates a `dist/` folder with optimized files ready for deployment.

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Connect to Vercel
3. Deploy automatically on each push

### Deploy to Netlify
1. Push code to GitHub
2. Connect to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

## 💡 Tips & Tricks

1. **Fast Reload**: Press `Ctrl+Shift+R` in browser for full refresh
2. **DevTools**: Press `F12` to open developer tools
3. **Responsive Mode**: Press `Ctrl+Shift+M` in DevTools
4. **Dark Mode**: Click the theme button in the header
5. **Component State**: Open DevTools → Components to inspect state

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 5174  # Use different port
```

### CSS Not Loading
- Check if `.vscode/tasks.json` exists
- Try: `npm run build` then `npm run preview`

### Notes Not Saving
- Notes are in-memory (refresh loses data)
- To persist: Add localStorage or backend

## 📖 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vite Documentation](https://vitejs.dev)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid)

## 🎉 You're All Set!

Your wall calendar component is ready to use! Start the dev server and explore all the features. Happy coding! 🚀

---

**Need help?** Check the README.md for more detailed documentation.
