<template>
    <div>
      <!-- Breadcrumb -->
      <section class="bg-gray-50 py-4">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav class="flex" aria-label="Breadcrumb">
            <ol class="flex items-center space-x-4">
              <li>
                <NuxtLink to="/" class="text-gray-500 hover:text-gray-700">
                  Dashboard
                </NuxtLink>
              </li>
              <li>
                <svg class="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                </svg>
              </li>
              <li>
                <NuxtLink to="/users" class="text-gray-500 hover:text-gray-700">
                  Users
                </NuxtLink>
              </li>
              <li>
                <svg class="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                </svg>
              </li>
              <li class="text-gray-900">
                {{ user ? user.name : 'Loading...' }}
              </li>
            </ol>
          </nav>
        </div>
      </section>
  
      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-20">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span class="ml-3 text-gray-600 text-lg">Loading user details...</span>
      </div>
  
      <!-- Error State -->
      <div v-else-if="error" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="text-center">
          <div class="text-red-600 text-xl mb-4">{{ error }}</div>
          <div class="space-x-4">
            <button 
              @click="fetchUser"
              class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Coba Lagi
            </button>
            <NuxtLink 
              to="/users"
              class="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 inline-block"
            >
              Kembali ke Users
            </NuxtLink>
          </div>
        </div>
      </div>
  
      <!-- User Detail -->
      <div v-else-if="user" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header with Actions -->
        <div class="bg-white shadow-md rounded-lg overflow-hidden mb-8">
          <div class="px-6 py-8 sm:px-8">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <div class="flex items-center space-x-6">
                <!-- Avatar Placeholder -->
                <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {{ getInitials(user.name) }}
                </div>
                <div>
                  <h1 class="text-3xl font-bold text-gray-900">{{ user.name }}</h1>
                  <p class="text-lg text-gray-600 mt-1">{{ user.position || 'No Position' }}</p>
                  <p class="text-sm text-gray-500 mt-1">User ID: #{{ user.id }}</p>
                </div>
              </div>
              <div class="mt-6 sm:mt-0 flex space-x-3">
                <button 
                  @click="editMode = true"
                  class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Edit User
                </button>
                <button 
                  @click="deleteUser"
                  class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  Delete User
                </button>
              </div>
            </div>
          </div>
        </div>
  
        <!-- User Information Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <!-- Contact Information -->
          <div class="bg-white shadow-md rounded-lg p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <svg class="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
              Informasi Kontak
            </h3>
            <div class="space-y-3">
              <div class="flex items-center">
                <svg class="w-4 h-4 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span class="text-gray-700">{{ user.email }}</span>
              </div>
              <div class="flex items-center">
                <svg class="w-4 h-4 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 002 2h2a2 2 0 002-2V4a2 2 0 00-2-2h-2a2 2 0 00-2 2z"></path>
                </svg>
                <span class="text-gray-700">{{ user.position || 'Not specified' }}</span>
              </div>
            </div>
          </div>
  
          <!-- Employment Information -->
          <div class="bg-white shadow-md rounded-lg p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <svg class="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
              </svg>
              Informasi Pekerjaan
            </h3>
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-gray-600">Gaji:</span>
                <span class="text-lg font-semibold text-green-600">
                  {{ user.salary ? formatCurrency(user.salary) : 'Not specified' }}
                </span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-gray-600">Bergabung:</span>
                <span class="text-gray-700">{{ formatDate(user.created_at) }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-gray-600">Status:</span>
                <span class="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                  Active
                </span>
              </div>
            </div>
          </div>
        </div>
  
        <!-- Activity Timeline (Sample) -->
        <div class="bg-white shadow-md rounded-lg p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-6 flex items-center">
            <svg class="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            Aktivitas Terakhir
          </h3>
          <div class="flow-root">
            <ul class="-mb-8">
              <li v-for="(activity, index) in sampleActivities" :key="index">
                <div class="relative pb-8" :class="{ 'pb-0': index === sampleActivities.length - 1 }">
                  <div v-if="index !== sampleActivities.length - 1" class="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"></div>
                  <div class="relative flex space-x-3">
                    <div>
                      <span :class="[
                        'h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white',
                        activity.type === 'created' ? 'bg-green-500' :
                        activity.type === 'updated' ? 'bg-blue-500' :
                        'bg-gray-400'
                      ]">
                        <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="activity.icon"></path>
                        </svg>
                      </span>
                    </div>
                    <div class="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                      <div>
                        <p class="text-sm text-gray-900">{{ activity.description }}</p>
                      </div>
                      <div class="text-right text-sm whitespace-nowrap text-gray-500">
                        {{ activity.time }}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
  
      <!-- Edit Modal -->
      <div v-if="editMode" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg p-6 w-full max-w-md mx-4">
          <h3 class="text-lg font-semibold mb-4">Edit User</h3>
          <form @submit.prevent="updateUser">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Nama *</label>
                <input
                  v-model="editForm.name"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  v-model="editForm.email"
                  type="email"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Posisi</label>
                <select
                  v-model="editForm.position"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Pilih Posisi</option>
                  <option value="Software Engineer">Software Engineer</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                  <option value="Project Manager">Project Manager</option>
                  <option value="Data Analyst">Data Analyst</option>
                  <option value="DevOps Engineer">DevOps Engineer</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Gaji</label>
                <input
                  v-model="editForm.salary"
                  type="number"
                  step="0.01"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
              </div>
            </div>
            <div class="flex justify-end space-x-3 mt-6">
              <button
                type="button"
                @click="cancelEdit"
                class="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                type="submit"
                :disabled="updating"
                class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {{ updating ? 'Updating...' : 'Update' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  // Get user ID from route params
  const route = useRoute()
  const userId = route.params.id
  
  // Reactive data
  const user = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const editMode = ref(false)
  const updating = ref(false)
  
  const editForm = ref({
    name: '',
    email: '',
    position: '',
    salary: ''
  })
  
  // Sample activities for demonstration
  const sampleActivities = [
    {
      type: 'created',
      description: 'User account created',
      time: '2 days ago',
      icon: 'M12 6v6m0 0v6m0-6h6m-6 0H6'
    },
    {
      type: 'updated',
      description: 'Profile information updated',
      time: '1 day ago',
      icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
    },
    {
      type: 'login',
      description: 'Last login',
      time: '5 hours ago',
      icon: 'M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1'
    }
  ]
  
  // Fetch user data
  const fetchUser = async () => {
    loading.value = true
    error.value = null
    
    try {
    //   const response = await $fetch(`/api/users/${userId}`)
      const response = await $fetch(`/api/${userId}`)
      
      if (response.success) {
        user.value = response.data
        // Populate edit form
        editForm.value = {
          name: response.data.name,
          email: response.data.email,
          position: response.data.position || '',
          salary: response.data.salary || ''
        }
      }
    } catch (err) {
      console.error('Error fetching user:', err)
      if (err.statusCode === 404) {
        error.value = 'User tidak ditemukan'
      } else {
        error.value = 'Gagal memuat detail user'
      }
    } finally {
      loading.value = false
    }
  }
  
  // Update user
  const updateUser = async () => {
    updating.value = true
    
    try {
      const response = await $fetch(`/api/users/${userId}`, {
        method: 'PUT',
        body: editForm.value
      })
      
      if (response.success) {
        user.value = response.data
        editMode.value = false
        // Show success message (you can implement toast notification)
        alert('User berhasil diupdate!')
      }
    } catch (err) {
      console.error('Error updating user:', err)
      alert('Gagal mengupdate user: ' + (err.data?.message || err.message))
    } finally {
      updating.value = false
    }
  }
  
  // Cancel edit
  const cancelEdit = () => {
    editMode.value = false
    // Reset form to original values
    editForm.value = {
      name: user.value.name,
      email: user.value.email,
      position: user.value.position || '',
      salary: user.value.salary || ''
    }
  }
  
  // Delete user
  const deleteUser = async () => {
    if (confirm(`Apakah Anda yakin ingin menghapus user ${user.value.name}?`)) {
      try {
        await $fetch(`/api/users/${userId}`, {
          method: 'DELETE'
        })
        
        alert('User berhasil dihapus!')
        await navigateTo('/users')
      } catch (err) {
        console.error('Error deleting user:', err)
        alert('Gagal menghapus user: ' + (err.data?.message || err.message))
      }
    }
  }
  
  // Utility functions
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR'
    }).format(amount)
  }
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  // Initialize data
  onMounted(() => {
    fetchUser()
  })
  
  // SEO Meta
  useHead({
    title: computed(() => user.value ? `${user.value.name} - User Detail` : 'Loading User...'),
    meta: [
      {
        name: 'description',
        content: computed(() => user.value ? `Detail informasi user ${user.value.name} - ${user.value.position || 'No Position'}` : 'Loading user details...')
      }
    ]
  })
  </script>