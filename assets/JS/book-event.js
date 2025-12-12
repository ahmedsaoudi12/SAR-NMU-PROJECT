
  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve(null);
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
      reader.readAsDataURL(file);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('eventForm');
    const imageInput = document.getElementById('eventImage');
    const preview = document.getElementById('imagePreview');
    const cancelBtn = document.getElementById('cancelBtn');

    // preview image when selected
    imageInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) { preview.style.display='none'; preview.src=''; return; }
      const url = URL.createObjectURL(file);
      preview.src = url;
      preview.style.display = 'block';
    });

    cancelBtn.addEventListener('click', () => {
      form.reset();
      preview.src = '';
      preview.style.display = 'none';
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // collect resources
      const resources = Array.from(document.querySelectorAll('.resource-checkbox:checked')).map(i => i.value);

      // build event object
      const eventObj = {
        id: 'ev_' + Date.now(),
        name: document.getElementById('eventName').value.trim(),
        audience: document.getElementById('eventAudience').value,
        type: document.getElementById('eventType').value,
        resources: resources,
        location: document.getElementById('eventLocation').value.trim(),
        datetime: document.getElementById('eventDateTime').value,
        description: document.getElementById('eventDescription').value.trim(),
        createdAt: new Date().toISOString()
      };

        // handle image
      const file = imageInput.files[0];
      try {
        const base64 = await fileToBase64(file);
        if (base64) eventObj.image = base64;
      } catch (err) {
        console.error('Image read error', err);
      }

      // save to localStorage
      const events = JSON.parse(localStorage.getItem('sarEvents') || '[]');
      events.unshift(eventObj); // add to start so newest shows first
      localStorage.setItem('sarEvents', JSON.stringify(events));

      // success & redirect to history
      alert('Event submitted successfully!');
      window.location.href = 'history.html';
    });
  });