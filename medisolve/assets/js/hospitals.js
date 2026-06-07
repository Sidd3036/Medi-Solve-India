/*
 * Script for the hospitals page.
 * Displays a list of hospitals and allows simple search filtering.
 */
document.addEventListener('DOMContentLoaded', () => {
  const listContainer = document.getElementById('hospitalListContainer');
  const searchInput = document.getElementById('hospitalSearchInput');
  const searchButton = document.getElementById('hospitalSearchButton');
  // Copy global HOSPITALS data
  const hospitalsData = typeof HOSPITALS !== 'undefined' ? HOSPITALS.slice() : [];
  // Query param filtering (optional)
  const params = getQueryParams();
  const initialQuery = params.search || '';
  if (initialQuery) {
    searchInput.value = decodeURIComponent(initialQuery);
  }
  renderHospitals(filterHospitals(initialQuery));

  function filterHospitals(query) {
    if (!query) return hospitalsData;
    const q = query.toLowerCase();
    return hospitalsData.filter((h) => {
      return (
        h.name.toLowerCase().includes(q) ||
        h.address.toLowerCase().includes(q)
      );
    });
  }

  function renderHospitals(list) {
    listContainer.innerHTML = '';
    if (!list || list.length === 0) {
      listContainer.innerHTML = '<p>No hospitals found for your search.</p>';
      return;
    }
    // Use a fragment to minimize reflows
    const fragment = document.createDocumentFragment();
    list.forEach((h) => {
      fragment.appendChild(createHospitalCard(h));
    });
    listContainer.appendChild(fragment);
  }

  function createHospitalCard(h) {
    const card = document.createElement('div');
    card.className = 'hospital-card';
    card.style.backgroundColor = '#fff';
    card.style.border = '1px solid #e5e7eb';
    card.style.borderRadius = '8px';
    card.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
    card.style.padding = '1rem';
    card.style.marginBottom = '1rem';
    card.innerHTML = `
      <h3 style="color:#0b3d91; margin-bottom:0.5rem;">${h.name}</h3>
      <p style="font-size:0.9rem; color:#555; margin-bottom:0.5rem;">${h.address}</p>
      <p style="font-size:0.9rem; color:#777; margin-bottom:0.5rem;">Phone: <a href="tel:${h.phone.replace(/[^0-9+]/g, '')}">${h.phone}</a></p>
      <div style="margin-top:0.5rem;">
        <a href="tel:${h.phone.replace(/[^0-9+]/g, '')}" class="btn" style="background-color:#0b3d91; color:#fff; padding:0.5rem 1rem; border-radius:4px; font-size:0.85rem; text-decoration:none; margin-right:0.5rem;">Call</a>
        <a href="${h.map}" class="btn" target="_blank" style="background-color:#e09b2d; color:#fff; padding:0.5rem 1rem; border-radius:4px; font-size:0.85rem; text-decoration:none;">Map</a>
      </div>
    `;
    return card;
  }

  function handleSearch() {
    const query = searchInput.value.trim();
    renderHospitals(filterHospitals(query));
  }
  searchButton.addEventListener('click', handleSearch);
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
  });
});