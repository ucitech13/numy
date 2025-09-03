<template>
    <footer class="bg-gray-900 text-white py-8">
      <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <!-- Logo & Description -->
        <div>
          <h2 class="text-2xl font-bold mb-2">NamaBrand</h2>
          <p class="text-gray-400">Deskripsi singkat tentang aplikasi atau perusahaan kamu.</p>
        </div>
  
        <!-- Navigation Links -->
        <div>
          <h3 class="text-xl font-semibold mb-4">Navigasi</h3>
          <ul class="space-y-2">
            <li><a href="/" class="hover:text-blue-400">Beranda</a></li>
            <li><a href="/tentang" class="hover:text-blue-400">Tentang Kami</a></li>
            <li><a href="/layanan" class="hover:text-blue-400">Layanan</a></li>
            <li><a href="/kontak" class="hover:text-blue-400">Kontak</a></li>
          </ul>
        </div>
  
        <!-- Social Media -->
        <div>
          <h3 class="text-xl font-semibold mb-4">Ikuti Kami</h3>
          <div class="flex space-x-4">
            <a href="#" class="hover:text-blue-400" aria-label="Facebook">
              <i class="fab fa-facebook-f"></i>
            </a>
            <a href="#" class="hover:text-blue-400" aria-label="Twitter">
              <i class="fab fa-twitter"></i>
            </a>
            <a href="#" class="hover:text-blue-400" aria-label="Instagram">
              <i class="fab fa-instagram"></i>
            </a>
            <a href="#" class="hover:text-blue-400" aria-label="LinkedIn">
              <i class="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
  
      </div>
  
      <div class="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
        &copy; {{ new Date().getFullYear() }} NamaBrand. All rights reserved.
      </div>
    </footer>
  </template>
  
  <script setup>
  // Tidak ada script khusus, tapi kamu bisa menambahkan props/data jika diperlukan
  </script>
  
  <style scoped>
  /* Gunakan Font Awesome jika ingin ikon sosial: https://cdnjs.com/libraries/font-awesome */
  </style>
  