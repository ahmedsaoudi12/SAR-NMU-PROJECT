document.addEventListener('DOMContentLoaded', () => {
  // Get references to DOM elements
  const monthYear = document.getElementById('monthYear');
  const calendarGrid = document.getElementById('calendarGrid');
  const daysHeader = document.getElementById('daysHeader');
  const prevBtn = document.getElementById('prevMonth');
  const nextBtn = document.getElementById('nextMonth');

  // Names of weekdays
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let currentDate = new Date(); // Current date to display month/year

  // Create header for weekdays
  dayNames.forEach(d => {
    const div = document.createElement('div');
    div.className = 'col';
    div.textContent = d;
    daysHeader.appendChild(div);
  });

  // Function to render the calendar for a given month/year
  function renderCalendar(date) {
    calendarGrid.innerHTML = ''; // Clear existing calendar
    monthYear.textContent = date.toLocaleString('default', { month: 'long', year: 'numeric' });

    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay(); // Day of the week for 1st of the month
    const daysInMonth = new Date(year, month + 1, 0).getDate(); // Total days in the month

    // Add empty cells before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      const emptyDiv = document.createElement('div');
      emptyDiv.className = 'calendar-day empty';
      calendarGrid.appendChild(emptyDiv);
    }

    // Get events from localStorage
    const events = JSON.parse(localStorage.getItem('sarEvents') || '[]');

    // Create cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayDiv = document.createElement('div');
      dayDiv.className = 'calendar-day';
      dayDiv.textContent = day;

      // Add events that match this day
      events.forEach(ev => {
        if (!ev.datetime) return;
        const evDate = new Date(ev.datetime);
        if (evDate.getDate() === day && evDate.getMonth() === month && evDate.getFullYear() === year) {
          const badge = document.createElement('div');
          badge.className = 'event-badge';
          badge.textContent = ev.name;
          dayDiv.appendChild(badge); // Append event badge to the day
          dayDiv.classList.add('event'); // Add event styling
        }
      });

      calendarGrid.appendChild(dayDiv); // Add day cell to calendar grid
    }
  }

  // Previous month button
  prevBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar(currentDate);
  });

  // Next month button
  nextBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar(currentDate);
  });

  // Initial render
  renderCalendar(currentDate);
});
