<template>
  <div>
    <!-- Header Section -->
    <section class="bg-white py-12">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1
            class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl"
          >
            Proyek Kami
          </h1>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Eksplorasi berbagai proyek inovatif yang telah kami kerjakan dengan
            dedikasi tinggi
          </p>
        </div>
      </div>
    </section>

    <!-- Filter Tabs -->
    <section class="bg-gray-50 py-8">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex justify-center space-x-4">
          <button
            v-for="filter in filters"
            :key="filter.id"
            @click="activeFilter = filter.id"
            :class="[
              'px-6 py-3 rounded-lg font-medium transition-colors',
              activeFilter === filter.id
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100',
            ]"
          >
            {{ filter.name }}
          </button>
        </div>
      </div>
    </section>

    <!-- Projects Grid -->
    <section class="py-16 bg-gray-50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="project in filteredProjects"
            :key="project.id"
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div class="aspect-w-16 aspect-h-9">
              <img
                :src="project.image"
                :alt="project.title"
                class="w-full h-48 object-cover"
              />
            </div>
            <div class="p-6">
              <div class="flex items-center justify-between mb-2">
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-xs font-medium',
                    project.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : project.status === 'ongoing'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-yellow-100 text-yellow-800',
                  ]"
                >
                  {{ project.statusText }}
                </span>
                <span class="text-sm text-gray-500">{{ project.year }}</span>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                {{ project.title }}
              </h3>
              <p class="text-gray-600 text-sm mb-4">
                {{ project.description }}
              </p>
              <div class="flex flex-wrap gap-2 mb-4">
                <span
                  v-for="tech in project.technologies"
                  :key="tech"
                  class="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                >
                  {{ tech }}
                </span>
              </div>
              <button
                class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Lihat Detail
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-blue-800 py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold text-white mb-4">Punya Ide Proyek?</h2>
        <p class="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
          Mari wujudkan ide Anda menjadi kenyataan. Tim kami siap membantu
          mengembangkan solusi yang tepat.
        </p>
        <button
          class="bg-orange-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Mulai Proyek Baru
        </button>
      </div>
    </section>
  </div>
</template>
  
  <script setup>
// Reactive data
const activeFilter = ref("all");

const filters = [
  { id: "all", name: "Semua" },
  { id: "web", name: "Web App" },
  { id: "mobile", name: "Mobile App" },
  { id: "design", name: "UI/UX Design" },
];

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Platform e-commerce modern dengan fitur lengkap untuk UMKM",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    category: "web",
    status: "completed",
    statusText: "Selesai",
    year: "2024",
    technologies: ["Vue.js", "Node.js", "MongoDB", "Stripe"],
  },
  {
    id: 2,
    title: "Mobile Banking App",
    description:
      "Aplikasi mobile banking dengan keamanan tinggi dan UX yang intuitif",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    category: "mobile",
    status: "ongoing",
    statusText: "Berlangsung",
    year: "2024",
    technologies: ["React Native", "Firebase", "Biometric Auth"],
  },
  {
    id: 3,
    title: "Healthcare Management System",
    description:
      "Sistem manajemen rumah sakit terintegrasi untuk efisiensi operasional",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    category: "web",
    status: "completed",
    statusText: "Selesai",
    year: "2023",
    technologies: ["React", "Express.js", "PostgreSQL", "Docker"],
  },
  {
    id: 4,
    title: "Food Delivery App Design",
    description:
      "Desain UI/UX modern untuk aplikasi food delivery dengan fokus pada kemudahan penggunaan",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    category: "design",
    status: "completed",
    statusText: "Selesai",
    year: "2024",
    technologies: ["Figma", "Adobe XD", "Prototyping"],
  },
  {
    id: 5,
    title: "Learning Management System",
    description:
      "Platform pembelajaran online dengan fitur video conference dan assessment",
    image:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    category: "web",
    status: "planning",
    statusText: "Perencanaan",
    year: "2024",
    technologies: ["Next.js", "WebRTC", "GraphQL", "AWS"],
  },
  {
    id: 6,
    title: "Fitness Tracker App",
    description:
      "Aplikasi mobile untuk tracking aktivitas fitness dan kesehatan",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    category: "mobile",
    status: "ongoing",
    statusText: "Berlangsung",
    year: "2024",
    technologies: ["Flutter", "HealthKit", "Firebase", "ML Kit"],
  },
];

// Computed property for filtered projects
const filteredProjects = computed(() => {
  if (activeFilter.value === "all") {
    return projects;
  }
  return projects.filter((project) => project.category === activeFilter.value);
});

// SEO Meta
useHead({
  title: "Proyek Kami - Portfolio Aplikasi & Sistem Terbaik",
  meta: [
    {
      name: "description",
      content:
        "Eksplorasi berbagai proyek inovatif yang telah kami kerjakan, mulai dari web app, mobile app, hingga UI/UX design.",
    },
  ],
});
</script>