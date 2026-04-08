import React, { useCallback, useMemo, useState } from 'react';
import '../styles/WallCalendar.css';
import CalendarGrid from './CalendarGrid';
import CalendarHeader from './CalendarHeader';
import NotesSection from './NotesSection';

interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface MonthlyNotes {
  general: string;
  dateNotes: Record<string, string>;
}

const WallCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3)); // April 2026
  const [dateRange, setDateRange] = useState<DateRange>({ start: null, end: null });
  const [monthlyNotes, setMonthlyNotes] = useState<MonthlyNotes>({
    general: '',
    dateNotes: {},
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showFlip, setShowFlip] = useState(false);

  const monthImages = {
    0: 'https://images.unsplash.com/photo-1544511564-0c4661c94f1d?w=800&q=80', // January - Snow
    1: 'https://images.unsplash.com/photo-1517080102559-37ec17efafb1?w=800&q=80', // February - Hearts/Love
    2: 'https://images.unsplash.com/photo-1490874962080-28797ce5dbc5?w=800&q=80', // March - Spring Flowers
    3: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80', // April - Cherry Blossoms
    4: 'https://images.unsplash.com/photo-1455849318169-8d2e64b84a8f?w=800&q=80', // May - Flowers
    5: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', // June - Sunset Beach
    6: 'https://images.unsplash.com/photo-1502933691298-84fc14542831?w=800&q=80', // July - Summer Beach
    7: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&q=80', // August - Beach Waves
    8: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', // September - Mountains
    9: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', // October - Fall Colors
    10: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f4b?w=800&q=80', // November - Autumn Leaves
    11: 'https://images.unsplash.com/photo-1513180714748-da61d19dc979?w=800&q=80', // December - Christmas/Winter
  };

  const calendarImageUrl = useMemo(() => {
    const month = currentDate.getMonth();
    return monthImages[month as keyof typeof monthImages];
  }, [currentDate]);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handleDateClick = useCallback((day: number) => {
    const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);

    if (!dateRange.start || (dateRange.start && dateRange.end)) {
      // Start a new range
      setDateRange({ start: clickedDate, end: null });
      setSelectedDate(clickedDate);
    } else if (!dateRange.end) {
      // Complete the range
      if (clickedDate < dateRange.start) {
        setDateRange({ start: clickedDate, end: dateRange.start });
      } else {
        setDateRange({ start: dateRange.start, end: clickedDate });
      }
      setSelectedDate(clickedDate);
    }
  }, [currentDate, dateRange]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    setShowFlip(true);
    setTimeout(() => setShowFlip(false), 600);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    setShowFlip(true);
    setTimeout(() => setShowFlip(false), 600);
  };

  const handleUpdateGeneralNotes = useCallback((content: string) => {
    setMonthlyNotes(prev => ({
      ...prev,
      general: content,
    }));
  }, []);

  const handleUpdateDateNote = useCallback((date: string, content: string) => {
    setMonthlyNotes(prev => ({
      ...prev,
      dateNotes: {
        ...prev.dateNotes,
        [date]: content,
      },
    }));
  }, []);

  const isDateInRange = (day: number): boolean => {
    if (!dateRange.start || !dateRange.end) return false;
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date >= dateRange.start && date <= dateRange.end;
  };

  const isStartDate = (day: number): boolean => {
    if (!dateRange.start) return false;
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date.getTime() === dateRange.start.getTime();
  };

  const isEndDate = (day: number): boolean => {
    if (!dateRange.end) return false;
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date.getTime() === dateRange.end.getTime();
  };

  const getDateKey = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };

  const selectedDateKey = selectedDate ? getDateKey(selectedDate) : null;
  const selectedDateNote = selectedDateKey ? monthlyNotes.dateNotes[selectedDateKey] : '';

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayOfMonth = getFirstDayOfMonth(currentDate);

  return (
    <div className="wall-calendar">
      <CalendarHeader
        currentDate={currentDate}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
      />

      <div className={`calendar-container ${showFlip ? 'flip' : ''}`}>
        <div className="calendar-content">
          {/* Hero Image Section */}
          <div
            className="calendar-image"
            style={{
              backgroundImage: `url(${calendarImageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="image-overlay">
              <div className="month-title">
                {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </div>
            </div>
          </div>

          {/* Calendar Grid Section */}
          <div className="calendar-grid-section">
            <CalendarGrid
              currentDate={currentDate}
              daysInMonth={daysInMonth}
              firstDayOfMonth={firstDayOfMonth}
              onDateClick={handleDateClick}
              isDateInRange={isDateInRange}
              isStartDate={isStartDate}
              isEndDate={isEndDate}
            />
          </div>
        </div>
      </div>

      {/* Notes Section */}
      <NotesSection
        generalNotes={monthlyNotes.general}
        selectedDate={selectedDate}
        selectedDateNote={selectedDateNote}
        onUpdateGeneralNotes={handleUpdateGeneralNotes}
        onUpdateDateNote={handleUpdateDateNote}
      />
    </div>
  );
};

export default WallCalendar;
