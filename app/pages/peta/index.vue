<template>
  <div class="p-3">
    <h3>Peta Data Kemitraan</h3>
    <div
      class="mt-5 max-w-full bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
    >
      <!-- Peta menggantikan gambar -->
      <div class="rounded-t-lg overflow-hidden h-48 w-full">
        <LMap
          ref="map"
          :zoom="zoom"
          :center="center"
          :use-global-leaflet="false"
          style="height: 100%; width: 100%"
        >
          <LTileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          />
          <LMarker :lat-lng="markerLatLng">
            <LPopup>
              <div>
                <h3>Lokasi Saya</h3>
                <p>Ini adalah marker di peta</p>
              </div>
            </LPopup>
          </LMarker>
        </LMap>
      </div>

      <div class="p-5">
        <h5
          class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
        >
          Lorem Ipsum
        </h5>
        <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
          Neque porro quisquam est qui dolorem ipsum quia dolor sit amet,
          consectetur, adipisci velit...
        </p>
        <a
          href="#"
          class="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Read more
          <svg
            class="rtl:rotate-180 w-3.5 h-3.5 ms-2"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </a>
      </div>
    </div>
  </div>
</template>


<script setup>
// Data reaktif untuk peta
const zoom = ref(13);
const center = ref([-7.5719, 110.8267]); // Koordinat Yogyakarta sebagai contoh
const markerLatLng = ref([-7.5719, 110.8267]);

// Meta untuk halaman
useHead({
  title: "Peta Kemitraan - Nuxt App",
});
</script>

<style scoped>
/* Style tambahan jika diperlukan */
/* .leaflet-container {
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
} */
</style>