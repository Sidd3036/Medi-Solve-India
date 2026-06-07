/*
 * Script for the doctors listing page.
 * Fetches doctor data, filters based on search queries, and renders cards.
 */
document.addEventListener('DOMContentLoaded', () => {
  const listContainer = document.getElementById('doctorListContainer');
  const searchInput = document.getElementById('doctorSearchInput');
  const searchButton = document.getElementById('doctorSearchButton');
  // Use global DOCTORS array instead of fetching
  let doctorsData = typeof DOCTORS !== 'undefined' ? DOCTORS.slice() : [];
  // If query parameter exists, pre-fill search and filter
  const params = getQueryParams();
  const initialQuery = params.search || '';
  if (initialQuery) {
    searchInput.value = decodeURIComponent(initialQuery);
  }
  renderDoctors(filterDoctors(initialQuery));

  // Filter doctors by query string
  function filterDoctors(query) {
    if (!query) return doctorsData;
    const q = query.toLowerCase();
    return doctorsData.filter((doc) => {
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.specialization.toLowerCase().includes(q) ||
        doc.hospital.toLowerCase().includes(q)
      );
    });
  }

  // Render doctor cards to the container
  function renderDoctors(doctors) {
    listContainer.innerHTML = '';
    if (!doctors || doctors.length === 0) {
      listContainer.innerHTML = '<p>No doctors found for your search.</p>';
      return;
    }
    const fragment = document.createDocumentFragment();
    doctors.forEach((doc) => {
      fragment.appendChild(createDoctorCard(doc));
    });
    listContainer.appendChild(fragment);
  }

  // Create a card element for a doctor
  function createDoctorCard(doc) {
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
        <a href="appointment.html?id=${doc.id}" class="btn" style="margin-left:0.5rem; background-color:#e09b2d; color:#fff;">Book</a>
      </div>
    `;
    return card;
  }

  function handleSearch() {
    const query = searchInput.value.trim();
    renderDoctors(filterDoctors(query));
  }

  searchButton.addEventListener('click', handleSearch);
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
  });
});