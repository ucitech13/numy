<template>
  <nav class="bg-white dark:bg-gray-800 text-black dark:text-white shadow">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 justify-between items-center">
        <!-- Logo -->
        <div class="flex items-center">
          <NuxtLink to="/">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
              class="h-8 w-auto"
              alt="Logo"
            />
          </NuxtLink>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden sm:flex items-center space-x-4 ml-6">
          <NuxtLink
            v-for="(link, index) in links"
            :key="index"
            :to="link.to"
            class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700"
            active-class="bg-gray-200 dark:bg-gray-900"
          >
            {{ link.label }}
          </NuxtLink>

          <!-- Toggle Dark Mode -->
          <!-- <button
            @click="toggleDarkMode"
            class="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            :aria-label="
              isDark ? 'Switch to light mode' : 'Switch to dark mode'
            "
          >
            <span v-if="isDark">🌙</span>
            <span v-else>☀️</span>
          </button> -->
        </div>

        <!-- Mobile Menu Button -->
        <div class="sm:hidden flex items-center space-x-2">
          <!-- Toggle Dark Mode (mobile) -->
          <!-- <button
            @click="toggleDarkMode"
            class="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            <span v-if="isDark">🌙</span>
            <span v-else>☀️</span>
          </button> -->

          <!-- Menu Toggle Button -->
          <button
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            class="inline-flex items-center justify-center p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <svg
              v-if="!isMobileMenuOpen"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <svg
              v-else
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isMobileMenuOpen" class="sm:hidden px-4 pb-4 space-y-1">
      <NuxtLink
        v-for="(link, index) in links"
        :key="'mobile-' + index"
        :to="link.to"
        class="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
        active-class="bg-gray-200 dark:bg-gray-900"
      >
        {{ link.label }}
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";

const isMobileMenuOpen = ref(false);
const isDark = ref(false);

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/team", label: "Team" },
  { to: "/projects", label: "Projects" },
  { to: "/calendar", label: "Calendar" },
  { to: "/users", label: "Users" },
  { to: "/peta", label: "Peta" },
];

// Toggle dark mode
function toggleDarkMode() {
  isDark.value = !isDark.value;
  updateHtmlClass();
  localStorage.setItem("theme", isDark.value ? "dark" : "light");
}

function updateHtmlClass() {
  const html = document.documentElement;
  if (isDark.value) {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }
}

// Check user/system preference
onMounted(() => {
  const stored = localStorage.getItem("theme");
  if (stored === "dark") {
    isDark.value = true;
  } else if (stored === "light") {
    isDark.value = false;
  } else {
    // follow system
    isDark.value = window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  updateHtmlClass();
});
</script>
