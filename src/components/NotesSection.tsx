import React, { useState } from 'react';
import '../styles/NotesSection.css';

interface NotesSectionProps {
  generalNotes: string;
  selectedDate: Date | null;
  selectedDateNote: string;
  onUpdateGeneralNotes: (content: string) => void;
  onUpdateDateNote: (date: string, content: string) => void;
}

const NotesSection: React.FC<NotesSectionProps> = ({
  generalNotes,
  selectedDate,
  selectedDateNote,
  onUpdateGeneralNotes,
  onUpdateDateNote,
}) => {
  const [activeTab, setActiveTab] = useState<'general' | 'date'>('general');

  const handleGeneralNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdateGeneralNotes(e.target.value);
  };

  const handleDateNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (selectedDate) {
      const dateKey = selectedDate.toISOString().split('T')[0];
      onUpdateDateNote(dateKey, e.target.value);
    }
  };

  const dateDisplay = selectedDate
    ? selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    : 'No date selected';

  return (
    <div className="notes-section">
      <div className="notes-header">
        <h3 className="notes-title">📝 Notes & Tasks</h3>
      </div>

      <div className="notes-tabs">
        <button
          className={`tab ${activeTab === 'general' ? 'active' : ''}`}
          onClick={() => setActiveTab('general')}
        >
          Month Overview
        </button>
        <button
          className={`tab ${activeTab === 'date' ? 'active' : ''}`}
          onClick={() => setActiveTab('date')}
          disabled={!selectedDate}
        >
          Date Notes {selectedDate && `(${dateDisplay})`}
        </button>
      </div>

      <div className="notes-content">
        {activeTab === 'general' ? (
          <div className="notes-tab-content">
            <p className="notes-description">
              Add general notes and tasks for this month.
            </p>
            <textarea
              className="notes-textarea"
              value={generalNotes}
              onChange={handleGeneralNotesChange}
              placeholder="Type your monthly notes here... You can add tasks, reminders, or any other information for this month."
              rows={8}
            />
          </div>
        ) : (
          <div className="notes-tab-content">
            {selectedDate ? (
              <>
                <p className="notes-description">
                  Add notes for {dateDisplay}
                </p>
                <textarea
                  className="notes-textarea"
                  value={selectedDateNote}
                  onChange={handleDateNoteChange}
                  placeholder="Type your notes for this date... Add events, reminders, or any other details."
                  rows={8}
                />
              </>
            ) : (
              <div className="empty-state">
                <p>Select a date from the calendar to add specific notes.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesSection;
