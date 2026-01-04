// DATA RS BHAYANGKARA BRIMOB
const rsBrimob = {
  nama: "RS Bhayangkara Brimob Depok",
  alamat: "Jl. Komjen Pol. M. Jasin, Kelapa Dua, Cimanggis, Kota Depok",
  lat: -6.35484,
  lng: 106.84941
};

// INISIALISASI MAP
const map = L.map('map').setView([rsBrimob.lat, rsBrimob.lng], 13);

// BASE MAP (TIDAK ABU-ABU)
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO'
}).addTo(map);

// POLYGON WILAYAH KOTA DEPOK
const depokArea = [
  [-6.335, 106.820],
  [-6.345, 106.900],
  [-6.405, 106.930],
  [-6.460, 106.900],
  [-6.480, 106.850],
  [-6.460, 106.780],
  [-6.410, 106.750],
  [-6.360, 106.760]
];

L.polygon(depokArea, {
  color: "#27ae60",
  fillColor: "#27ae60",
  fillOpacity: 0.35
}).addTo(map).bindPopup("Wilayah Kota Depok");

// Fokus peta ke wilayah Depok
map.fitBounds(depokArea);

// ICON RUMAH SAKIT
const hospitalIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2967/2967350.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -35]
});

// ==============================
// POPUP CONTENT
// ==============================
const popupContent = `
  <div style="text-align:center">
    <h3>🏥 ${rsBrimob.nama}</h3>
    <p>${rsBrimob.alamat}</p>
    <p><b>Jenis:</b> Rumah Sakit</p>
    <a href="https://www.google.com/maps?q=${rsBrimob.lat},${rsBrimob.lng}" target="_blank">
      Buka di Google Maps
    </a>
  </div>
`;

// ==============================
// MARKER RS
// ==============================
L.marker([rsBrimob.lat, rsBrimob.lng], { icon: hospitalIcon })
  .addTo(map)
  .bindTooltip("🏥 RS Bhayangkara Brimob", {
    permanent: true,
    direction: "top"
  })
  .bindPopup(popupContent)
  .openPopup();

// ==============================
// SKALA PETA
// ==============================
L.control.scale().addTo(map);