import React from 'react';
import { useCalendarState } from '../hooks/useCalendarState';
import { InteractiveCalendar } from './InteractiveCalendar';
import { MonthEventsList } from './MonthEventsList';
import { SelectedDayDetails } from './SelectedDayDetails';

export const CalendarSection: React.FC = () => {
  const {
    viewYear,
    viewMonth,
    selectedDate,
    prevMonth,
    nextMonth,
    goToToday,
    setSelectedDate,
    selectedEvents,
    notasDoMes,
    colegioEventos,
  } = useCalendarState();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7">
        <InteractiveCalendar
          viewYear={viewYear}
          viewMonth={viewMonth}
          selectedDate={selectedDate}
          onPrevMonth={prevMonth}
          onNextMonth={nextMonth}
          onGoToToday={goToToday}
          onSelectDate={setSelectedDate}
          colegioEventos={colegioEventos}
        />
      </div>

      <div className="lg:col-span-5 flex flex-col gap-6">
        <SelectedDayDetails
          selectedDate={selectedDate ?? ''}
          selectedEvents={selectedEvents}
        />
        <MonthEventsList
          viewMonth={viewMonth}
          notasDoMes={notasDoMes}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
      </div>
    </div>
  );
};
