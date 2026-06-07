/*
 * Script for the home page of MediSolve.
 * Loads top-rated doctors and injects them into the DOM.
 */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('topDoctorsContainer');
  if (!container || typeof DOCTORS === 'undefined') return;
  try {
    const topDoctors = DOCTORS.slice().sort((a, b) => b.rating - a.rating).slice(0, 3);
    topDoctors.forEach((doc) => {
      const card = document.createElement('div');
      card.className = 'doctor-card';
      const emoji = doc.gender === 'female' ? '👩‍⚕️' : '👨‍⚕️';
      card.innerHTML = `
        <div class="doctor-img-placeholder">${emoji}</div>
        <div class="doctor-content">
          <h3>${doc.name}</h3>
          <p>${doc.specialization} &ndash; ${doc.hospital}</p>
          <p class="rating">Rating: ${doc.rating.toFixed(1)}</p>
          <a href="doctor.html?id=${doc.id}" class="btn">View Profile</a>
        </div>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    console.error('Error loading doctors data:', err);
    container.innerHTML = '<p>Unable to load doctor information at the moment.</p>';
  }
});