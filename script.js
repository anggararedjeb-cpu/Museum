// Museum Data
const museums = [
  {
    id: "geologi",
    name: "Museum Geologi Bandung",
    category: "Sains & Teknologi",
    description: "Museum Geologi Bandung adalah museum yang menyimpan dan mengelola koleksi geologi, seperti fosil, batuan, dan mineral. Didirikan pada 16 Mei 1928, museum ini memiliki koleksi fosil manusia purba dan replika kerangka dinosaurus.",
    image: "https://images.unsplash.com/photo-1686987195191-b3f91321d37d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9sb2d5JTIwbXVzZXVtJTIwaW5kb25lc2lhfGVufDF8fHx8MTc2NDU1ODQ5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    address: "Jl. Diponegoro No.57, Cihaur Geulis, Kec. Cibeunying Kaler, Kota Bandung",
    phone: "(022) 7213822",
    hours: "Senin-Kamis: 08:00-16:00, Sabtu-Minggu: 08:00-14:00",
    ticketPrice: "Rp 3.000 (Dewasa), Rp 2.000 (Anak-anak)",
    facilities: ["Parkir", "Toilet", "Musholla", "Perpustakaan", "Ruang Audio Visual"],
    website: "https://museum.geology.esdm.go.id",
    coordinates: { lat: -6.9004, lng: 107.6219 }
  },
  {
    id: "konferensi-asia-afrika",
    name: "Museum Konferensi Asia Afrika",
    category: "Sejarah",
    description: "Museum yang mengenang peristiwa bersejarah Konferensi Asia-Afrika tahun 1955. Gedung ini menyimpan berbagai dokumentasi, foto, dan benda-benda bersejarah dari konferensi yang menghasilkan Dasa Sila Bandung.",
    image: "https://images.unsplash.com/photo-1706264568861-81855ecf51a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGFmcmljYW4lMjBjb25mZXJlbmNlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzY0NTU4NDk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    address: "Jl. Asia Afrika No.65, Braga, Kec. Sumur Bandung, Kota Bandung",
    phone: "(022) 4233564",
    hours: "Selasa-Kamis: 08:00-16:00, Jumat: 14:00-16:00, Sabtu-Minggu: 09:00-16:00",
    ticketPrice: "Gratis",
    facilities: ["Parkir", "Toilet", "Perpustakaan", "Ruang Konferensi", "Gift Shop"],
    website: "https://mkaa.id",
    coordinates: { lat: -6.9215, lng: 107.6095 }
  },
  {
    id: "pos-indonesia",
    name: "Museum Pos Indonesia",
    category: "Sejarah & Komunikasi",
    description: "Museum yang menampilkan sejarah pos dan telekomunikasi Indonesia sejak zaman kolonial hingga modern. Koleksinya mencakup perangko langka, peralatan pos antik, dan teknologi komunikasi masa lalu.",
    image: "https://images.unsplash.com/photo-1730211939703-2e333d77d630?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3N0JTIwb2ZmaWNlJTIwbXVzZXVtfGVufDF8fHx8MTc2NDU1ODQ5OHww&ixlib=rb-4.1.0&q=80&w=1080",
    address: "Jl. Cilaki No.73, Citarum, Kec. Bandung Wetan, Kota Bandung",
    phone: "(022) 4207166",
    hours: "Selasa-Minggu: 09:00-15:00",
    ticketPrice: "Rp 2.000",
    facilities: ["Parkir", "Toilet", "Perpustakaan Filateli", "Ruang Edukasi"],
    coordinates: { lat: -6.9025, lng: 107.6307 }
  },
  {
    id: "sri-baduga",
    name: "Museum Sri Baduga",
    category: "Budaya & Tradisi",
    description: "Museum negeri yang menyimpan koleksi benda-benda budaya Jawa Barat, khususnya Sunda. Menampilkan berbagai artefak, keramik, wayang golek, dan benda-benda tradisional lainnya.",
    image: "https://images.unsplash.com/photo-1680144653445-9ea91934e5d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGluZG9uZXNpYW4lMjBtdXNldW18ZW58MXx8fHwxNzY0NTU4NDk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    address: "Jl. BKR No.185, Pelindung Hewan, Kec. Astanaanyar, Kota Bandung",
    phone: "(022) 5200923",
    hours: "Selasa-Kamis: 08:00-15:00, Jumat: 08:00-11:00, Sabtu-Minggu: 08:00-14:00",
    ticketPrice: "Rp 5.000",
    facilities: ["Parkir", "Toilet", "Musholla", "Taman", "Ruang Pameran"],
    coordinates: { lat: -6.9447, lng: 107.5934 }
  },
  {
    id: "barli",
    name: "Museum Barli",
    category: "Seni & Budaya",
    description: "Museum seni rupa yang didedikasikan untuk karya-karya pelukis Barli Sasmitawinata. Menampilkan lebih dari 200 lukisan dengan berbagai tema, dari potret hingga pemandangan alam.",
    image: "https://images.unsplash.com/photo-1643820509303-79e98ac7e006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBnYWxsZXJ5JTIwbXVzZXVtfGVufDF8fHx8MTc2NDUyNzUyM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    address: "Jl. Prof. Sutami No.91, Sukarasa, Kec. Sukasari, Kota Bandung",
    phone: "(022) 2013917",
    hours: "Senin-Sabtu: 09:00-15:00",
    ticketPrice: "Rp 10.000",
    facilities: ["Parkir", "Toilet", "Galeri", "Workshop Lukis"],
    coordinates: { lat: -6.8671, lng: 107.6033 }
  },
  {
    id: "mainan",
    name: "Museum Mainan",
    category: "Hiburan & Edukasi",
    description: "Museum yang menampilkan koleksi mainan dari berbagai negara dan era. Dari mainan tradisional Indonesia hingga action figures dan robot vintage dari Jepang.",
    image: "https://images.unsplash.com/photo-1764023488533-815876753b3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3klMjBtdXNldW0lMjB2aW50YWdlfGVufDF8fHx8MTc2NDU1ODQ5OXww&ixlib=rb-4.1.0&q=80&w=1080",
    address: "Jl. Setra Sari Kulon No.1, Sarijadi, Kec. Sukasari, Kota Bandung",
    phone: "(022) 2500748",
    hours: "Selasa-Minggu: 09:00-17:00",
    ticketPrice: "Rp 25.000 (Weekday), Rp 35.000 (Weekend)",
    facilities: ["Parkir", "Toilet", "Café", "Play Area", "Gift Shop"],
    coordinates: { lat: -6.8733, lng: 107.5888 }
  },
  {
    id: "mandala-wangsit",
    name: "Museum Mandala Wangsit Siliwangi",
    category: "Militer & Sejarah",
    description: "Museum yang menyimpan koleksi peralatan militer dan dokumentasi sejarah perjuangan TNI, khususnya Divisi Siliwangi. Menampilkan senjata, seragam, dan diorama perjuangan kemerdekaan.",
    image: "https://images.unsplash.com/photo-1745520387366-8ed7dde4c259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMG11c2V1bSUyMGJ1aWxkaW5nfGVufDF8fHx8MTc2NDU1ODQ5OXww&ixlib=rb-4.1.0&q=80&w=1080",
    address: "Jl. Lembong No.38, Braga, Kec. Sumur Bandung, Kota Bandung",
    phone: "(022) 4205346",
    hours: "Selasa-Minggu: 08:00-15:00",
    ticketPrice: "Gratis",
    facilities: ["Parkir", "Toilet", "Perpustakaan Militer", "Ruang Diorama"],
    coordinates: { lat: -6.9175, lng: 107.6098 }
  },
  {
    id: "gedung-sate",
    name: "Gedung Sate",
    category: "Sejarah & Arsitektur",
    description: "Ikon Kota Bandung yang dibangun tahun 1920 dengan arsitektur Indo-Eropa yang indah. Meski berfungsi sebagai kantor pemerintahan, gedung ini memiliki area museum yang terbuka untuk umum.",
    image: "https://images.unsplash.com/photo-1631650669141-ee124e2f641f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5kdW5nJTIwY2l0eSUyMGhlcml0YWdlfGVufDF8fHx8MTc2NDU1ODQ5OXww&ixlib=rb-4.1.0&q=80&w=1080",
    address: "Jl. Diponegoro No.22, Citarum, Kec. Bandung Wetan, Kota Bandung",
    phone: "(022) 4264440",
    hours: "Senin-Jumat: 08:00-16:00 (dengan pemberitahuan sebelumnya)",
    ticketPrice: "Gratis",
    facilities: ["Parkir", "Toilet", "Taman", "Area Foto"],
    coordinates: { lat: -6.9024, lng: 107.6186 }
  }
];

// State
let currentFilter = "Semua";
let searchQuery = "";
let filteredMuseums = [...museums];

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
const heroSearch = document.getElementById('heroSearch');
const museumSearch = document.getElementById('museumSearch');
const filterButtons = document.getElementById('filterButtons');
const museumGrid = document.getElementById('museumGrid');
const museumModal = document.getElementById('museumModal');
const closeModal = document.getElementById('closeModal');

// Initialize
function init() {
  createFilterButtons();
  renderMuseums();
  setupEventListeners();
}

// Mobile Menu Toggle
function setupEventListeners() {
  menuToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
  });

  // Search functionality
  heroSearch.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    filterMuseums();
    // Scroll to museums section
    if (searchQuery) {
      document.getElementById('museums').scrollIntoView({ behavior: 'smooth' });
    }
  });

  museumSearch.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    filterMuseums();
  });

  // Close modal
  closeModal.addEventListener('click', () => {
    museumModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  });

  // Close modal when clicking outside
  museumModal.addEventListener('click', (e) => {
    if (e.target === museumModal) {
      museumModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
}

// Create Filter Buttons
function createFilterButtons() {
  const categories = ["Semua", ...new Set(museums.map(m => m.category))];
  
  categories.forEach(category => {
    const button = document.createElement('button');
    button.className = `filter-btn ${category === currentFilter ? 'active' : ''}`;
    button.textContent = category;
    button.addEventListener('click', () => {
      currentFilter = category;
      updateFilterButtons();
      filterMuseums();
    });
    filterButtons.appendChild(button);
  });
}

// Update Filter Buttons
function updateFilterButtons() {
  const buttons = filterButtons.querySelectorAll('.filter-btn');
  buttons.forEach(button => {
    if (button.textContent === currentFilter) {
      button.classList.add('active');
    } else {
      button.classList.remove('active');
    }
  });
}

// Filter Museums
function filterMuseums() {
  filteredMuseums = museums.filter(museum => {
    const matchesSearch = 
      museum.name.toLowerCase().includes(searchQuery) ||
      museum.description.toLowerCase().includes(searchQuery) ||
      museum.category.toLowerCase().includes(searchQuery);
    
    const matchesCategory = currentFilter === "Semua" || museum.category === currentFilter;
    
    return matchesSearch && matchesCategory;
  });
  
  renderMuseums();
}

// Render Museums
function renderMuseums() {
  museumGrid.innerHTML = '';
  
  if (filteredMuseums.length === 0) {
    museumGrid.innerHTML = '<div style="text-align: center; padding: 3rem; color: var(--amber-600); grid-column: 1 / -1;">Tidak ada museum yang ditemukan</div>';
    return;
  }
  
  filteredMuseums.forEach((museum, index) => {
    const card = createMuseumCard(museum, index);
    museumGrid.appendChild(card);
  });
}

// Create Museum Card
function createMuseumCard(museum, index) {
  const card = document.createElement('div');
  card.className = 'museum-card';
  card.style.animation = `fadeIn 0.5s ease ${index * 0.1}s both`;
  
  card.innerHTML = `
    <div class="museum-card-image">
      <img src="${museum.image}" alt="${museum.name}" loading="lazy">
      <div class="museum-category">${museum.category}</div>
    </div>
    <div class="museum-card-content">
      <h3>${museum.name}</h3>
      <p class="museum-description">${museum.description}</p>
      <div class="museum-info">
        <div class="info-row">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span class="info-text">${museum.address}</span>
        </div>
        <div class="info-row">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          <span class="info-text">${museum.hours.split(',')[0]}</span>
        </div>
        <div class="info-row">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path>
            <path d="M13 5v2"></path>
            <path d="M13 17v2"></path>
            <path d="M13 11v2"></path>
          </svg>
          <span class="info-text">${museum.ticketPrice.split(',')[0]}</span>
        </div>
      </div>
      <button class="museum-card-button">Lihat Detail</button>
    </div>
  `;
  
  card.addEventListener('click', () => {
    openMuseumDetail(museum);
  });
  
  return card;
}

// Open Museum Detail Modal
function openMuseumDetail(museum) {
  // Populate modal content
  document.getElementById('modalImage').src = museum.image;
  document.getElementById('modalImage').alt = museum.name;
  document.getElementById('modalCategory').textContent = museum.category;
  document.getElementById('modalName').textContent = museum.name;
  document.getElementById('modalAddress').textContent = museum.address;
  document.getElementById('modalDescription').textContent = museum.description;
  document.getElementById('modalHours').textContent = museum.hours;
  document.getElementById('modalPrice').textContent = museum.ticketPrice;
  document.getElementById('modalPhone').textContent = museum.phone;
  document.getElementById('modalCoordinates').textContent = `${museum.coordinates.lat}, ${museum.coordinates.lng}`;
  
  // Populate facilities
  const facilitiesGrid = document.getElementById('modalFacilities');
  facilitiesGrid.innerHTML = '';
  museum.facilities.forEach(facility => {
    const facilityItem = document.createElement('div');
    facilityItem.className = 'facility-item';
    facilityItem.innerHTML = `
      <div class="facility-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <span class="facility-name">${facility}</span>
    `;
    facilitiesGrid.appendChild(facilityItem);
  });
  
  // Add website button if exists
  const websiteButton = document.getElementById('websiteButton');
  if (museum.website) {
    websiteButton.innerHTML = `
      <a href="${museum.website}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-full" style="display: block; text-align: center; text-decoration: none; margin-bottom: 1rem;">
        Kunjungi Website
      </a>
    `;
  } else {
    websiteButton.innerHTML = '';
  }
  
  // Show modal
  museumModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Scroll to top of modal
  museumModal.scrollTop = 0;
}

// Add fade in animation
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
