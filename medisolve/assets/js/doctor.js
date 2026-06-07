/*
 * Script for the doctor profile page.
 * Fetches the doctor based on ID from query params and displays details.
 */
document.addEventListener('DOMContentLoaded', () => {
  const profileContainer = document.getElementById('doctorProfileContainer');
  const params = getQueryParams();
  const doctorId = parseInt(params.id, 10);
  if (!doctorId) {
    profileContainer.innerHTML = '<p>Invalid doctor selection. Please go back and try again.</p>';
    return;
  }
  if (typeof DOCTORS === 'undefined') {
    profileContainer.innerHTML = '<p>Doctor information not available.</p>';
    return;
  }
  const doc = DOCTORS.find((d) => d.id === doctorId);
  if (!doc) {
    profileContainer.innerHTML = '<p>Doctor not found. Please go back and try another doctor.</p>';
    return;
  }
  renderProfile(doc);

  function renderProfile(doc) {
    const emoji = doc.gender === 'female' ? '👩‍⚕️' : '👨‍⚕️';
    const div = document.createElement('div');
    div.className = 'doctor-profile';
    div.style.maxWidth = '800px';
    div.style.margin = '2rem auto';
    div.style.backgroundColor = '#fff';
    div.style.border = '1px solid #e5e7eb';
    div.style.borderRadius = '8px';
    div.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
    div.innerHTML = `
      <div class="doctor-img-placeholder" style="height:220px; font-size:4rem;">${emoji}</div>
      <div class="doctor-content" style="padding:1.5rem;">
        <h2 style="color:#0b3d91; margin-bottom:0.5rem;">${doc.name}</h2>
        <p style="font-size:1rem; color:#555; margin-bottom:0.5rem;">
          <strong>${doc.specialization}</strong> at <strong>${doc.hospital}</strong>
        </p>
        <p style="font-size:0.9rem; color:#777; margin-bottom:0.5rem;">Experience: ${doc.experience} years</p>
        <p style="font-size:0.9rem; color:#777; margin-bottom:0.5rem;">Rating: ${doc.rating.toFixed(1)}</p>
        <p style="font-size:0.9rem; color:#777; margin-bottom:0.5rem;">Email: <a href="mailto:${doc.email}">${doc.email}</a></p>
        <p style="font-size:0.9rem; color:#777; margin-bottom:1rem;">Phone: <a href="tel:${doc.phone}">${doc.phone}</a></p>
        <p style="font-size:1rem; color:#555; margin-bottom:1.5rem;">${doc.description}</p>
        <a href="appointment.html?id=${doc.id}" class="btn" style="background-color:#0b3d91; color:#fff; padding:0.75rem 1.5rem; border-radius:4px; text-decoration:none; font-weight:bold;">Book Appointment</a>
      </div>
    `;
    profileContainer.appendChild(div);
  }
});