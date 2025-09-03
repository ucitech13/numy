<template>
  <div>
    <!-- Konten Tailwind -->
    <!-- Hero Section -->
    <!-- <section class="text-center py-20 bg-white">
            <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Selamat Datang di Aplikasi Kami
            </h1>
            <p class="text-gray-600 text-lg mb-6 max-w-xl mx-auto">
            Solusi terbaik untuk kebutuhan bisnis dan produktivitas Anda.
            </p>
            <div class="space-x-4">
            <button class="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
                Mulai Sekarang
            </button>
            <button class="bg-gray-200 text-gray-800 px-6 py-3 rounded hover:bg-gray-300">
                Pelajari Lebih Lanjut
            </button>
            </div>
        </section> -->

    <!-- START JUMBOTRON -->

    <section
      class="bg-center bg-no-repeat bg-[url('https://flowbite.s3.amazonaws.com/docs/jumbotron/conference.jpg')] bg-gray-700 bg-blend-multiply"
    >
      <div class="px-4 mx-auto max-w-screen-xl text-center py-24 lg:py-56">
        <h1
          class="mb-4 text-4xl font-extrabold tracking-tight leading-none text-white md:text-5xl lg:text-6xl"
        >
          We invest in the world’s potential
        </h1>
        <p
          class="mb-8 text-lg font-normal text-gray-300 lg:text-xl sm:px-16 lg:px-48"
        >
          Here at Flowbite we focus on markets where technology, innovation, and
          capital can unlock long-term value and drive economic growth.
        </p>
        <div
          class="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0"
        >
          <a
            href="#"
            class="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900"
          >
            Get started
            <svg
              class="w-3.5 h-3.5 ms-2 rtl:rotate-180"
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
          <a
            href="#"
            class="inline-flex justify-center hover:text-gray-900 items-center py-3 px-5 sm:ms-4 text-base font-medium text-center text-white rounded-lg border border-white hover:bg-gray-100 focus:ring-4 focus:ring-gray-400"
          >
            Learn more
          </a>
        </div>
      </div>
    </section>

    <!-- END JUMBOTRON -->

    <!-- Fitur Section -->
    <section class="py-16 bg-gray-100">
      <div class="container mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
        <div class="bg-white p-6 rounded shadow hover:shadow-md transition">
          <h3 class="text-xl font-semibold mb-2">Fitur Unggulan</h3>
          <p class="text-gray-600">
            Fitur yang mendukung produktivitas dan efisiensi.
          </p>
        </div>
        <div class="bg-white p-6 rounded shadow hover:shadow-md transition">
          <h3 class="text-xl font-semibold mb-2">UI Modern</h3>
          <p class="text-gray-600">
            Desain yang bersih, responsif, dan user-friendly.
          </p>
        </div>
        <div class="bg-white p-6 rounded shadow hover:shadow-md transition">
          <h3 class="text-xl font-semibold mb-2">Keamanan</h3>
          <p class="text-gray-600">
            Data Anda aman dengan enkripsi dan proteksi modern.
          </p>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="py-16 bg-blue-600 text-white text-center">
      <h2 class="text-3xl font-bold mb-4">Siap untuk memulai?</h2>
      <p class="mb-6 text-lg">
        Daftar sekarang dan nikmati fitur premium secara gratis.
      </p>
      <button
        class="bg-white text-blue-600 px-6 py-3 rounded hover:bg-gray-100"
      >
        Daftar Sekarang
      </button>
    </section>
    <!-- END CONTENT -->
  </div>
</template>

<script setup>
useHead({
  title: "Pemetaan - Nuxt App",
});
</script>