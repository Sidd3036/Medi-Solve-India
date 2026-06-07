/*
 * Script for the appointments page.
 * Displays a list of booked appointments stored in localStorage and allows cancellation.
 */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('appointmentsContainer');
  renderAppointments();

  function renderAppointments() {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    container.innerHTML = '';
    if (appointments.length === 0) {
      container.innerHTML = '<p>You have no upcoming appointments.</p>';
      return;
    }
    const list = document.createElement('div');
    list.style.display = 'grid';
    list.style.gap = '1.5rem';
    list.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
    appointments.forEach((appt) => {
      list.appendChild(createAppointmentCard(appt));
    });
    container.appendChild(list);
  }

  function createAppointmentCard(appt) {
    const card = document.createElement('div');
    card.className = 'appointment-card';
    card.style.backgroundColor = '#fff';
    card.style.border = '1px solid #e5e7eb';
    card.style.borderRadius = '8px';
    card.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
    card.style.padding = '1rem';
    card.innerHTML = `
      <h3 style="color:#0b3d91; margin-bottom:0.5rem;">${appt.doctorName}</h3>
      <p style="font-size:0.9rem; color:#555; margin-bottom:0.25rem;">${appt.specialization} – ${appt.hospital}</p>
      <p style="font-size:0.9rem; color:#777; margin-bottom:0.25rem;">Patient: ${appt.patientName}</p>
      <p style="font-size:0.9rem; color:#777; margin-bottom:0.25rem;">Phone: ${appt.patientPhone}</p>
      <p style="font-size:0.9rem; color:#777; margin-bottom:0.25rem;">Date: ${appt.date}</p>
      <p style="font-size:0.9rem; color:#777; margin-bottom:0.5rem;">Time: ${appt.time}</p>
      <button class="cancel-btn" data-id="${appt.id}" style="padding:0.5rem 1rem; background-color:#dc3545; color:#fff; border:none; border-radius:4px; cursor:pointer;">Cancel</button>
    `;
    return card;
  }

  // Handle cancellation via event delegation
  container.addEventListener('click', (e) => {
    if (e.target.matches('.cancel-btn')) {
      const id = e.target.getAttribute('data-id');
      if (confirm('Are you sure you want to cancel this appointment?')) {
        cancelAppointment(parseInt(id, 10));
      }
    }
  });

  function cancelAppointment(id) {
    let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments = appointments.filter((appt) => appt.id !== id);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    renderAppointments();
  }
});