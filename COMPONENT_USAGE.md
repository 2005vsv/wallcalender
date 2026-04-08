# 💡 Component Usage Examples

This file shows how to use and customize the wall calendar component.

## Basic Usage

The component is already integrated into your app. Simply start the dev server:

```bash
npm run dev
```

## Component Structure

### Main Component: WallCalendar
Located in `src/components/WallCalendar.tsx`

```typescript
import WallCalendar from './components/WallCalendar';

function App() {
  return <WallCalendar />;
}
```

---

## 🎯 How to Customize

### 1. Change Month Display

Edit `src/components/WallCalendar.tsx`:

```typescript
// Current code (line 30-31):
const [currentDate, setCurrentDate] = useState(new Date(2026, 3)); // April 2026

// Change to (example: January 2027):
const [currentDate, setCurrentDate] = useState(new Date(2027, 0)); // January 2027
```

### 2. Customize Colors

Edit `src/index.css`:

```css
:root {
  /* Change these colors */
  --primary-color: #6366f1;      /* Indigo instead of Blue */
  --secondary-color: #8b5cf6;    /* Purple instead of Pink */
  --accent-color: #f97316;       /* Orange instead of Amber */
}
```

### 3. Add Background Image

Edit `src/components/WallCalendar.tsx` around line 40:

```typescript
// Replace the gradient:
const calendarImageUrl = useMemo(() => {
  const monthNames = ['January', 'February', ...];
  const monthName = monthNames[currentDate.getMonth()];
  
  // Use a real image URL
  return `https://images.unsplash.com/search/photos?q=${monthName}`;
}, [currentDate]);
```

### 4. Change Default Month

```typescript
// April 2026
const [currentDate, setCurrentDate] = useState(new Date(2026, 3));

// Alternative dates:
// January: new Date(2026, 0)
// June: new Date(2026, 5)
// December: new Date(2026, 11)
```

### 5. Modify Note Placeholder Text

Edit `src/components/NotesSection.tsx`:

```typescript
// Around line 72-73
<textarea
  placeholder="Your custom placeholder text here..."
  // ... other props
/>
```

---

## 📝 Working with Notes

### Save Notes to Backend

Edit `src/components/WallCalendar.tsx`:

```typescript
const handleUpdateGeneralNotes = useCallback(async (content: string) => {
  setMonthlyNotes(prev => ({
    ...prev,
    general: content,
  }));

  // Save to backend
  try {
    await fetch('/api/notes', {
      method: 'POST',
      body: JSON.stringify({
        month: currentDate.getMonth(),
        year: currentDate.getFullYear(),
        content
      })
    });
  } catch (error) {
    console.error('Failed to save notes:', error);
  }
}, [currentDate]);
```

### Export Notes as PDF

Create a new file `src/utils/exportNotes.ts`:

```typescript
export const exportNotesToPDF = (monthlyNotes: MonthlyNotes, month: string) => {
  const content = `
${month} Notes

General Notes:
${monthlyNotes.general}

Date-Specific Notes:
${Object.entries(monthlyNotes.dateNotes)
  .map(([date, note]) => `${date}: ${note}`)
  .join('\n')}
  `;

  const element = document.createElement('a');
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
  element.setAttribute('download', `${month}-notes.txt`);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};
```

---

## 🎨 Styling Customization

### Custom Day Cell Style

Edit `src/styles/CalendarGrid.css`:

```css
/* Make day cells larger */
.day-cell {
  aspect-ratio: 1;
  /* Change to: */
  min-height: 60px;
}

/* Change hover effect */
.day-cell:not(.empty):hover {
  /* Add your custom styles */
  background: linear-gradient(...);
}
```

### Custom Header Style

Edit `src/styles/CalendarHeader.css`:

```css
/* Make header buttons larger */
.nav-button {
  padding: 10px 20px;
  /* Change to: */
  padding: 15px 30px;
  font-size: 16px;
}
```

---

## 🚀 Advanced Features

### Add Holiday Highlighting

Create `src/utils/holidays.ts`:

```typescript
export const HOLIDAYS: Record<number, number[]> = {
  0: [1],           // January 1 - New Year
  3: [4, 15],       // April (example dates)
  6: [4],           // July 4
  11: [25],         // December 25 - Christmas
};

export const isHoliday = (month: number, day: number): boolean => {
  return HOLIDAYS[month]?.includes(day) ?? false;
};
```

Use in `CalendarGrid.tsx`:

```typescript
import { isHoliday } from '../utils/holidays';

// In the day cell:
const holiday = isHoliday(currentDate.getMonth(), day);

<div className={`day-cell ${holiday ? 'holiday' : ''}`}>
  {day}
</div>
```

### Add Event Reminders

Create `src/hooks/useReminders.ts`:

```typescript
import { useEffect, useState } from 'react';

interface Reminder {
  date: string;
  time: string;
  message: string;
}

export const useReminders = (reminders: Reminder[]) => {
  const [alerts, setAlerts] = useState<Reminder[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const currentTime = now.toISOString().split('T')[0];
      
      reminders.forEach(reminder => {
        if (reminder.date === currentTime) {
          setAlerts(prev => [...prev, reminder]);
        }
      });
    }, 60000); // Check every minute

    return () => clearInterval(timer);
  }, [reminders]);

  return alerts;
};
```

### Multi-Month View

Create `src/components/MultiMonthView.tsx`:

```typescript
import WallCalendar from './WallCalendar';

export const MultiMonthView = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
      {[0, 1, 2].map(monthOffset => (
        <div key={monthOffset}>
          <WallCalendar initialMonthOffset={monthOffset} />
        </div>
      ))}
    </div>
  );
};
```

---

## 🔌 Integration Examples

### With Redux

```typescript
import { useDispatch, useSelector } from 'react-redux';

export const ConnectedCalendar = () => {
  const dispatch = useDispatch();
  const { notes } = useSelector(state => state.calendar);

  const handleUpdateNotes = (content: string) => {
    dispatch(updateNotes(content));
  };

  return <WallCalendar onUpdateNotes={handleUpdateNotes} />;
};
```

### With React Query

```typescript
import { useQuery, useMutation } from '@tanstack/react-query';

export const QueryCalendar = () => {
  const { data: notes } = useQuery({
    queryKey: ['calendar-notes'],
    queryFn: async () => {
      const res = await fetch('/api/calendar/notes');
      return res.json();
    }
  });

  const mutation = useMutation({
    mutationFn: (newNotes) => fetch('/api/calendar/notes', {
      method: 'POST',
      body: JSON.stringify(newNotes)
    })
  });

  return <WallCalendar initialNotes={notes} />;
};
```

### With Next.js

Create `pages/calendar.tsx`:

```typescript
import type { NextPage } from 'next';
import WallCalendar from '@/components/WallCalendar';

const CalendarPage: NextPage = () => {
  return (
    <main>
      <WallCalendar />
    </main>
  );
};

export default CalendarPage;
```

---

## 🎯 Props Reference

If you modify components to accept props, here's a template:

```typescript
interface WallCalendarProps {
  initialMonth?: number;          // 0-11
  initialYear?: number;           // e.g., 2026
  onDateRangeChange?: (start: Date, end: Date) => void;
  onNotesChange?: (notes: string) => void;
  disableDates?: (date: Date) => boolean;
  highlightDates?: (date: Date) => boolean;
}

const WallCalendar: React.FC<WallCalendarProps> = ({
  initialMonth = new Date().getMonth(),
  // ... handle props
}) => {
  // ...
};
```

---

## 🧪 Testing Examples

### Test Date Selection

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import WallCalendar from './WallCalendar';

test('selects date range', () => {
  render(<WallCalendar />);
  
  const day10 = screen.getByText('10');
  const day20 = screen.getByText('20');
  
  fireEvent.click(day10);
  fireEvent.click(day20);
  
  expect(day10).toHaveClass('start-date');
  expect(day20).toHaveClass('end-date');
});
```

### Test Notes

```typescript
test('saves notes', () => {
  render(<WallCalendar />);
  
  const textarea = screen.getByPlaceholderText(/Type your notes/);
  fireEvent.change(textarea, { target: { value: 'Test note' } });
  
  expect(textarea.value).toBe('Test note');
});
```

---

## 🌐 Internationalization (i18n)

Create `src/i18n/translations.ts`:

```typescript
export const translations = {
  en: {
    prev: 'Previous',
    next: 'Next',
    monthOverview: 'Month Overview',
    dateNotes: 'Date Notes',
    noDateSelected: 'No date selected',
  },
  es: {
    prev: 'Anterior',
    next: 'Siguiente',
    monthOverview: 'Vista General del Mes',
    dateNotes: 'Notas por Fecha',
    noDateSelected: 'Ninguna fecha seleccionada',
  },
};
```

Use in components:

```typescript
const [language, setLanguage] = useState<'en' | 'es'>('en');
const t = translations[language];

return <button>{t.prev}</button>;
```

---

## 📚 More Resources

- Check `README.md` for full documentation
- See `GETTING_STARTED.md` for quick start
- Review `PROJECT_SUMMARY.md` for feature overview

---

**Happy coding! 🎉**
