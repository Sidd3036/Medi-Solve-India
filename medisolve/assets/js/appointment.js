/*
 * Script for the appointment booking page.
 * Dynamically renders a booking form and stores appointments in localStorage.
 */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('appointmentContainer');
  const params = getQueryParams();
  const doctorId = parseInt(params.id, 10);
  if (!doctorId) {
    container.innerHTML = '<p>Invalid doctor selection. Please go back and choose a doctor.</p>';
    return;
  }
  if (typeof DOCTORS === 'undefined') {
    container.innerHTML = '<p>Doctor information not available.</p>';
    return;
  }
  const doc = DOCTORS.find((d) => d.id === doctorId);
  if (!doc) {
    container.innerHTML = '<p>Doctor not found. Please go back and try again.</p>';
    return;
  }
  renderForm(doc);

  function renderForm(doc) {
    const formWrapper = document.createElement('div');
    formWrapper.className = 'appointment-form-wrapper';
    formWrapper.innerHTML = `
      <h1 style="color:#0b3d91; margin-bottom:1rem;">Book Appointment with ${doc.name}</h1>
      <form id="appointmentForm" class="appointment-form">
        <div class="form-group">
          <label for="patientName">Your Name</label>
          <input type="text" id="patientName" required />
        </div>
        <div class="form-group">
          <label for="patientPhone">Phone Number</label>
          <input type="tel" id="patientPhone" required pattern="[0-9]{10}" placeholder="10 digit number" />
        </div>
        <div class="form-group">
          <label for="appointmentDate">Date</label>
          <input type="date" id="appointmentDate" required />
        </div>
        <div class="form-group">
          <label for="appointmentTime">Time</label>
          <input type="time" id="appointmentTime" required />
        </div>
        <div class="form-group">
          <label for="symptoms">Describe your symptoms</label>
          <textarea id="symptoms" rows="4" placeholder="Optional"></textarea>
        </div>
        <button type="submit" class="btn" style="background-color:#0b3d91; color:#fff; padding:0.75rem 1.5rem; border:none; border-radius:4px; font-size:1rem; cursor:pointer;">Book Appointment</button>
      </form>
      <div id="appointmentSuccess" class="success-message" style="display:none; margin-top:1rem;">Your appointment has been booked successfully!</div>
    `;
    container.appendChild(formWrapper);
    const form = document.getElementById('appointmentForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleBooking(doc);
    });
  }

  function handleBooking(doc) {
    const name = document.getElementById('patientName').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('appointmentTime').value;
    const symptoms = document.getElementById('symptoms').value.trim();
    if (!name || !phone || !date || !time) {
      alert('Please fill in all required fields.');
      return;
    }
    const appointment = {
      id: Date.now(),
      doctorId: doc.id,
      doctorName: doc.name,
      specialization: doc.specialization,
      hospital: doc.hospital,
      patientName: name,
      patientPhone: phone,
      date,
      time,
      symptoms
    };
    const existing = JSON.parse(localStorage.getItem('appointments') || '[]');
    existing.push(appointment);
    localStorage.setItem('appointments', JSON.stringify(existing));
    const success = document.getElementById('appointmentSuccess');
    if (success) {
      success.style.display = 'block';
    }
    document.getElementById('appointmentForm').reset();
  }
});