import React from 'react';
import '../styles/CalendarHeader.css';

interface CalendarHeaderProps {
  currentDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentDate,
  onPrevMonth,
  onNextMonth,
}) => {
  return (
    <div className="calendar-header">
      <button className="nav-button prev" onClick={onPrevMonth} aria-label="Previous month">
        ← Previous
      </button>
      <h2 className="current-month">
        {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </h2>
      <button className="nav-button next" onClick={onNextMonth} aria-label="Next month">
        Next →
      </button>
    </div>
  );
};

export default CalendarHeader;
