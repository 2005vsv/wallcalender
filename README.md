# 📅 Wall Calendar - Interactive React Component

A polished, fully responsive wall calendar component built with React and TypeScript. Features date range selection, integrated notes section, and beautiful animations.

## ✨ Features

### Core Features
- **Wall Calendar Aesthetic**: Beautiful design inspired by physical wall calendars with a prominent hero image
- **Date Range Selection**: Intuitive interface to select start and end dates with visual feedback
- **Integrated Notes Section**: 
  - General monthly notes for overview
  - Date-specific notes for selected dates
  - Tabbed interface for easy switching
- **Fully Responsive Design**:
  - Desktop: Side-by-side layout with image and calendar
  - Tablet: Stacked layout with optimized spacing
  - Mobile: Touch-friendly vertical layout with all features accessible
- **Dark/Light Theme**: Toggle between themes for comfortable viewing

### Creative Enhancements
- **Smooth Animations**:
  - Fade-in effects on load
  - Flip animation when navigating months
  - Smooth transitions on all interactions
- **Visual Hierarchy**:
  - Current date highlighting with indicator dot
  - Color-coded date states (start, end, in-range)
  - Gradient backgrounds for visual appeal
- **Accessibility**:
  - Keyboard navigation support
  - ARIA labels and semantic HTML
  - Focus states for all interactive elements
- **Touch Optimization**: Touch-friendly buttons and controls for mobile devices

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:5173`

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
src/
├── components/
│   ├── WallCalendar.tsx          # Main calendar component
│   ├── CalendarHeader.tsx         # Month navigation header
│   ├── CalendarGrid.tsx           # Day grid with date selection
│   └── NotesSection.tsx           # Notes and tasks area
├── styles/
│   ├── WallCalendar.css           # Main calendar styles
│   ├── CalendarHeader.css         # Header styles
│   ├── CalendarGrid.css           # Grid and day cell styles
│   └── NotesSection.css           # Notes section styles
├── App.tsx                        # App wrapper with theme toggle
├── App.css                        # App styles
├── index.css                      # Global styles
└── main.tsx                       # React entry point
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Blue (#2563eb)
- **Secondary**: Pink (#ec4899)
- **Accent**: Amber (#f59e0b)
- **Background**: Light gray (#f9fafb) / Dark gray (#111827)

### Responsive Breakpoints
- **Desktop**: 1025px and above - Side-by-side layout
- **Tablet**: 769px - 1024px - Stacked layout with optimized spacing
- **Mobile**: 480px - 768px - Touch-optimized layout
- **Small Mobile**: Below 480px - Compact view

## 🖱️ Usage

### Selecting Dates
1. Click on a date to set the start date
2. Click another date to set the end date
3. All dates between start and end are highlighted
4. Click a date to start a new range

### Using Notes
1. **Month Overview Tab**: Add notes for the entire month
2. **Date Notes Tab**: Select a specific date and add notes for that day
3. Notes are automatically saved in the component state

### Theme Toggle
Click the theme button (🌙/☀️) in the header to switch between light and dark modes

## 🎯 Key Components

### WallCalendar
The main component managing:
- Calendar state (current month, date range)
- Notes management
- Month navigation
- Date selection logic

### CalendarGrid
Displays:
- Day names header (Sun-Sat)
- Calendar day cells
- Visual states for date selection
- Today indicator

### NotesSection
Features:
- Tabbed interface (Month/Date)
- Textarea for note input
- Empty state messages
- Date formatting

### CalendarHeader
Provides:
- Month/year display
- Previous/Next month navigation
- Month flip animation trigger

## 🔧 Customization

### Change Hero Image
Edit [src/components/WallCalendar.tsx](src/components/WallCalendar.tsx#L40) - update the `calendarImageUrl` to use real image URLs:

```typescript
// Replace this:
const calendarImageUrl = `linear-gradient(...)`;

// With:
const calendarImageUrl = `https://example.com/image-${month}.jpg`;
```

### Customize Colors
Edit [src/index.css](src/index.css) to modify CSS variables:

```css
:root {
  --primary-color: #your-color;
  --secondary-color: #your-color;
  --accent-color: #your-color;
  /* ... */
}
```

### Add Holidays
Modify [src/components/CalendarGrid.tsx](src/components/CalendarGrid.tsx) to add holiday detection and styling

## 📱 Browser Support
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Technologies Used
- **React 19**: UI library
- **TypeScript 5**: Type-safe JavaScript
- **Vite 6**: Build tool
- **CSS3**: Styling with custom properties

## 📝 License
MIT

## 🤝 Contributing
Feel free to fork and create pull requests for any improvements!

## 🐛 Known Limitations
- Notes are stored in component state (not persisted to backend)
- Hero image uses gradient placeholder (implement real image loading)
- No recurring event support
- No event export functionality

## 🚀 Future Enhancements
- [ ] Local storage persistence for notes
- [ ] Real image integration with API
- [ ] Holiday markers by country
- [ ] Multiple calendar views (week, day)
- [ ] Export notes to PDF
- [ ] Recurring events
- [ ] Event reminders
- [ ] Share calendar functionality

---

**Built with ❤️ using React and TypeScript**
