// utilities
  function formatDate(datetimeStr) {
    if (!datetimeStr) return '';
    const dt = new Date(datetimeStr);
    return dt.toLocaleString(undefined, { month: 'long', day: 'numeric', year: 'numeric', hour:'2-digit', minute:'2-digit' });
  }

  function getEventsFromStorage() {
    return JSON.parse(localStorage.getItem('sarEvents') || '[]');
  }
// delete event by id
  function deleteEvent(id) {
    let events = getEventsFromStorage();
    events = events.filter(ev => ev.id !== id);
    localStorage.setItem('sarEvents', JSON.stringify(events));
    renderEvents(events); 
  }

  function renderEvents(list) {
    const grid = document.getElementById('eventsGrid');
    grid.innerHTML = '';

    if (!list || list.length === 0) {
      grid.innerHTML = '<p class="text-white">No events found.</p>';
      return;
    }

    list.forEach((ev) => {
      const imgSrc = ev.image || 'assets/images/default-event.png';
      grid.innerHTML += `
        <div class="col-md-4 col-sm-6 d-flex justify-content-center">
          <div class="event-card">
            <img src="${imgSrc}" alt="${ev.name}">
            <div class="p-3">
              <h6>${ev.name}</h6>
              <p><i class="fa-solid fa-calendar"></i> ${formatDate(ev.datetime)}</p>
              <p><i class="fa-solid fa-location-dot"></i> ${ev.location || ''}</p>
              <a href="#" class="btn btn-register w-100 mb-2" onclick="viewDetails('${ev.id}')">View Details</a>
              <a href="#" class="btn btn-danger w-100" onclick="deleteEvent('${ev.id}')">Delete</a>
            </div>
          </div>
        </div>
      `;
    });
  }

  function viewDetails(id) {
    localStorage.setItem('selectedEventId', id);
    window.location.href = 'event-details.html';
  }

  // filtering
  document.addEventListener('DOMContentLoaded', () => {
    let events = getEventsFromStorage();
    renderEvents(events);

    const searchInput = document.getElementById('searchInput');
    const dateFilter = document.getElementById('dateFilter');
    const typeFilter = document.getElementById('typeFilter');

    function applyFilters() {
      const q = searchInput.value.trim().toLowerCase();
      const dateVal = dateFilter.value;
      const typeVal = typeFilter.value;

      const filtered = events.filter(ev => {
        const matchName = ev.name.toLowerCase().includes(q);
        const matchType = typeVal ? (ev.type === typeVal) : true;
        const matchDate = dateVal ? (ev.datetime && ev.datetime.startsWith(dateVal)) : true;
        return matchName && matchType && matchDate;
      });

      renderEvents(filtered);
    }

    searchInput.addEventListener('input', applyFilters);
    dateFilter.addEventListener('change', applyFilters);
    typeFilter.addEventListener('change', applyFilters);
  });
