import React from 'react';
import '../styles/CalendarGrid.css';

interface CalendarGridProps {
  currentDate: Date;
  daysInMonth: number;
  firstDayOfMonth: number;
  onDateClick: (day: number) => void;
  isDateInRange: (day: number) => boolean;
  isStartDate: (day: number) => boolean;
  isEndDate: (day: number) => boolean;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({
  currentDate,
  daysInMonth,
  firstDayOfMonth,
  onDateClick,
  isDateInRange,
  isStartDate,
  isEndDate,
}) => {
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const days: (number | null)[] = [];

  // Add empty cells for days before the month starts
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }

  // Add days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  // Add empty cells to fill the last row
  while (days.length % 7 !== 0) {
    days.push(null);
  }

  const isToday = (day: number): boolean => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  return (
    <div className="calendar-grid">
      {/* Calendar days */}
      <div className="grid-body">
        {days.map((day, index) => {
          const isCurrentMonth = day !== null;
          const inRange = isCurrentMonth && isDateInRange(day);
          const isStart = isCurrentMonth && isStartDate(day);
          const isEnd = isCurrentMonth && isEndDate(day);
          const today = isCurrentMonth && isToday(day);

          return (
            <div
              key={index}
              className={`day-cell ${!isCurrentMonth ? 'empty' : ''} ${inRange ? 'in-range' : ''} ${isStart ? 'start-date' : ''} ${isEnd ? 'end-date' : ''} ${today ? 'today' : ''}`}
              onClick={() => isCurrentMonth && onDateClick(day!)}
              role={isCurrentMonth ? 'button' : undefined}
              tabIndex={isCurrentMonth ? 0 : undefined}
              onKeyDown={(e) => {
                if (isCurrentMonth && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onDateClick(day!);
                }
              }}
            >
              {isCurrentMonth && (
                <>
                  <div className="cell-day-name">
                    {weekDays[new Date(currentDate.getFullYear(), currentDate.getMonth(), day!).getDay()]}
                  </div>
                  <div className="cell-date">{day}</div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
