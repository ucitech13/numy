<template>
  <div>
    <!-- <NuxtRouteAnnouncer />
    <NuxtWelcome /> -->

    <!-- Debug Router -->
    <!-- <div style="background: yellow; padding: 10px; font-size: 12px;">
      <strong>Debug Info:</strong><br>
      Current Path: {{ $route?.path || 'undefined' }}<br>
      Route Name: {{ $route?.name || 'undefined' }}<br>
      Route Matched: {{ $route?.matched?.length || 0 }} routes
    </div> -->

    <LayoutsNavbar />
    <!-- START CONTENT -->
    <main class="min-h-screen bg-gray-50">
      <NuxtPage />
    </main>
    <LayoutsFooter />
  </div>
</template>
