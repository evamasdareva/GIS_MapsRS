document.addEventListener("DOMContentLoaded", function () {

  // ==============================
  // DATA RS AWAL
  // ==============================
  const rsBrimob = {
    nama: "RS Bhayangkara Brimob Depok",
    alamat: "Jl. Komjen Pol. M. Jasin, Kelapa Dua, Cimanggis, Kota Depok",
    lat: -6.35484,
    lng: 106.84941
  };

  // ==============================
  // INISIALISASI MAP
  // ==============================
  const map = L.map("map").setView([rsBrimob.lat, rsBrimob.lng], 13);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    attribution: "© OpenStreetMap © CARTO"
  }).addTo(map);

  // ==============================
  // POLYGON KOTA DEPOK
  // ==============================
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

  const polygonDepok = L.polygon(depokArea, {
    color: "#27ae60",
    fillColor: "#27ae60",
    fillOpacity: 0.35
  }).addTo(map);

  polygonDepok.bindPopup("Wilayah Kota Depok");

  map.fitBounds(depokArea);

  // ==============================
  // ICON RS
  // ==============================
  const hospitalIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2967/2967350.png",
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -35]
  });

  // ==============================
  // MARKER RS AWAL
  // ==============================
  const popupAwal = `
    <div style="text-align:center">
      <h3>🏥 ${rsBrimob.nama}</h3>
      <p>${rsBrimob.alamat}</p>
      <a href="https://www.google.com/maps?q=${rsBrimob.lat},${rsBrimob.lng}" target="_blank">
        Buka di Google Maps
      </a>
    </div>
  `;

  L.marker([rsBrimob.lat, rsBrimob.lng], { icon: hospitalIcon })
    .addTo(map)
    .bindTooltip(rsBrimob.nama, {
      direction: "top",
      sticky: true
    })
    .bindPopup(popupAwal);

  // ==============================
  // TAMBAH RS BARU
  // ==============================
  document.getElementById("btnTambah").addEventListener("click", function () {

    const nama = document.getElementById("namaRs").value.trim();
    const alamat = document.getElementById("alamatRs").value.trim();
    const lat = parseFloat(document.getElementById("latRs").value);
    const lng = parseFloat(document.getElementById("lngRs").value);

    if (!nama || !alamat || isNaN(lat) || isNaN(lng)) {
      alert("Data tidak valid");
      return;
    }

    const popupRS = `
      <div style="text-align:center">
        <h3>🏥 ${nama}</h3>
        <p>${alamat}</p>
        <a href="https://www.google.com/maps?q=${lat},${lng}" target="_blank">
          Buka di Google Maps
        </a>
      </div>
    `;

    L.marker([lat, lng], { icon: hospitalIcon })
      .addTo(map)
      .bindTooltip(nama, {
        direction: "top",
        sticky: true
      })
      .bindPopup(popupRS)
      .openPopup();

    map.setView([lat, lng], 15);

    document.getElementById("namaRs").value = "";
    document.getElementById("alamatRs").value = "";
    document.getElementById("latRs").value = "";
    document.getElementById("lngRs").value = "";
  });

});
