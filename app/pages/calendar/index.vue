<template>
    <div>
      <!-- Header Section -->
      <section class="bg-white py-8 border-b">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">Kalender</h1>
              <p class="mt-2 text-gray-600">Kelola jadwal dan acara Anda</p>
            </div>
            <div class="mt-4 sm:mt-0 flex space-x-3">
              <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                + Tambah Acara
              </button>
              <button class="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                Hari Ini
              </button>
            </div>
          </div>
        </div>
      </section>
  
      <!-- Calendar Navigation -->
      <section class="bg-gray-50 py-4">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center">
            <div class="flex items-center space-x-4">
              <button @click="previousMonth" class="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                </svg>
              </button>
              <h2 class="text-xl font-semibold text-gray-900">
                {{ currentMonthYear }}
              </h2>
              <button @click="nextMonth" class="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>
            <div class="flex space-x-2">
              <button 
                v-for="view in views" 
                :key="view.id"
                @click="currentView = view.id"
                :class="[
                  'px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                  currentView === view.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-200'
                ]"
              >
                {{ view.name }}
              </button>
            </div>
          </div>
        </div>
      </section>
  
      <!-- Calendar Grid -->
      <section class="py-6">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="bg-white rounded-lg shadow">
            <!-- Calendar Header -->
            <div class="grid grid-cols-7 gap-px bg-gray-200">
              <div 
                v-for="day in dayNames" 
                :key="day"
                class="bg-gray-50 py-3 text-center text-sm font-semibold text-gray-900"
              >
                {{ day }}
              </div>
            </div>
            
            <!-- Calendar Body -->
            <div class="grid grid-cols-7 gap-px bg-gray-200">
              <div 
                v-for="(day, index) in calendarDays" 
                :key="index"
                :class="[
                  'bg-white p-2 h-32 relative',
                  day.isCurrentMonth ? 'text-gray-900' : 'text-gray-400',
                  day.isToday ? 'bg-blue-50' : ''
                ]"
              >
                <div class="flex justify-between items-start">
                  <span :class="[
                    'text-sm font-medium',
                    day.isToday ? 'bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center' : ''
                  ]">
                    {{ day.date }}
                  </span>
                </div>
                
                <!-- Events for this day -->
                <div class="mt-1 space-y-1">
                  <div 
                    v-for="event in day.events" 
                    :key="event.id"
                    :class="[
                      'text-xs p-1 rounded truncate',
                      event.type === 'meeting' ? 'bg-blue-100 text-blue-800' :
                      event.type === 'deadline' ? 'bg-red-100 text-red-800' :
                      event.type === 'personal' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    ]"
                  >
                    {{ event.title }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  
      <!-- Upcoming Events -->
      <section class="py-8 bg-gray-50">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 class="text-xl font-semibold text-gray-900 mb-6">Acara Mendatang</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div 
              v-for="event in upcomingEvents" 
              :key="event.id"
              class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h4 class="font-semibold text-gray-900 mb-1">{{ event.title }}</h4>
                  <p class="text-sm text-gray-600 mb-2">{{ event.description }}</p>
                  <div class="flex items-center text-sm text-gray-500">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    {{ event.date }} • {{ event.time }}
                  </div>
                  <div class="flex items-center text-sm text-gray-500 mt-1">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    {{ event.location }}
                  </div>
                </div>
                <span :class="[
                  'px-2 py-1 text-xs font-medium rounded-full',
                  event.type === 'meeting' ? 'bg-blue-100 text-blue-800' :
                  event.type === 'deadline' ? 'bg-red-100 text-red-800' :
                  event.type === 'personal' ? 'bg-green-100 text-green-800' :
                  'bg-yellow-100 text-yellow-800'
                ]">
                  {{ event.typeLabel }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </template>
  
  <script setup>
  // Reactive data
  const currentDate = ref(new Date())
  const currentView = ref('month')
  
  const views = [
    { id: 'month', name: 'Bulan' },
    { id: 'week', name: 'Minggu' },
    { id: 'day', name: 'Hari' }
  ]
  
  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
  
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ]
  
  // Sample events data
  const events = [
    {
      id: 1,
      title: 'Meeting Tim Proyek',
      description: 'Diskusi progress proyek dan planning sprint berikutnya',
      date: '2024-07-25',
      time: '09:00',
      location: 'Ruang Meeting A',
      type: 'meeting',
      typeLabel: 'Meeting'
    },
    {
      id: 2,
      title: 'Deadline Proposal',
      description: 'Submit proposal klien untuk proyek e-commerce',
      date: '2024-07-26',
      time: '17:00',
      location: 'Online',
      type: 'deadline',
      typeLabel: 'Deadline'
    },
    {
      id: 3,
      title: 'Workshop UI/UX',
      description: 'Workshop internal tentang best practices UI/UX design',
      date: '2024-07-27',
      time: '14:00',
      location: 'Ruang Training',
      type: 'workshop',
      typeLabel: 'Workshop'
    },
    {
      id: 4,
      title: 'Code Review',
      description: 'Review kode untuk modul payment gateway',
      date: '2024-07-28',
      time: '10:30',
      location: 'Online',
      type: 'meeting',
      typeLabel: 'Meeting'
    },
    {
      id: 5,
      title: 'Client Presentation',
      description: 'Presentasi progress proyek kepada klien',
      date: '2024-07-29',
      time: '15:00',
      location: 'Client Office',
      type: 'meeting',
      typeLabel: 'Meeting'
    },
    {
      id: 6,
      title: 'Team Lunch',
      description: 'Makan siang bersama tim untuk bonding',
      date: '2024-07-30',
      time: '12:00',
      location: 'Restaurant ABC',
      type: 'personal',
      typeLabel: 'Personal'
    }
  ]
  
  // Computed properties
  const currentMonthYear = computed(() => {
    const month = monthNames[currentDate.value.getMonth()]
    const year = currentDate.value.getFullYear()
    return `${month} ${year}`
  })
  
  const calendarDays = computed(() => {
    const year = currentDate.value.getFullYear()
    const month = currentDate.value.getMonth()
    
    // First day of the month
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    
    // Start from the first Sunday before or on the first day of the month
    const startDate = new Date(firstDay)
    startDate.setDate(firstDay.getDate() - firstDay.getDay())
    
    const days = []
    const today = new Date()
    
    for (let i = 0; i < 42; i++) { // 6 weeks * 7 days
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      
      const dayEvents = events.filter(event => {
        const eventDate = new Date(event.date)
        return eventDate.toDateString() === date.toDateString()
      })
      
      days.push({
        date: date.getDate(),
        fullDate: date,
        isCurrentMonth: date.getMonth() === month,
        isToday: date.toDateString() === today.toDateString(),
        events: dayEvents
      })
    }
    
    return days
  })
  
  const upcomingEvents = computed(() => {
    const today = new Date()
    return events
      .filter(event => new Date(event.date) >= today)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 6)
  })
  
  // Methods
  const previousMonth = () => {
    const newDate = new Date(currentDate.value)
    newDate.setMonth(newDate.getMonth() - 1)
    currentDate.value = newDate
  }
  
  const nextMonth = () => {
    const newDate = new Date(currentDate.value)
    newDate.setMonth(newDate.getMonth() + 1)
    currentDate.value = newDate
  }
  
  // SEO Meta
  useHead({
    title: 'Kalender - Kelola Jadwal dan Acara',
    meta: [
      {
        name: 'description',
        content: 'Kelola jadwal, meeting, deadline, dan acara penting lainnya dengan sistem kalender yang mudah digunakan.'
      }
    ]
  })
</script>