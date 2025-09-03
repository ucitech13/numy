<template>
  <div>
    <!-- Header Section -->
    <section class="bg-white py-8 border-b">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Manajemen Users</h1>
            <p class="mt-2 text-gray-600">Kelola data pengguna dari database MySQL</p>
          </div>
          <button 
            @click="showCreateModal = true"
            class="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            + Tambah User
          </button>
        </div>
      </div>
    </section>

    <!-- Filters Section -->
    <section class="bg-gray-50 py-4">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex-1">
            <input
              v-model="searchQuery"
              @input="debouncedSearch"
              type="text"
              placeholder="Cari berdasarkan nama atau email..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
          </div>
          <div>
            <select 
              v-model="selectedPosition"
              @change="fetchUsers"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Semua Posisi</option>
              <option value="Software Engineer">Software Engineer</option>
              <option value="UI/UX Designer">UI/UX Designer</option>
              <option value="Project Manager">Project Manager</option>
              <option value="Data Analyst">Data Analyst</option>
              <option value="DevOps Engineer">DevOps Engineer</option>
            </select>
          </div>
        </div>
      </div>
    </section>

    <!-- Users Table -->
    <section class="py-8">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="bg-white shadow-md rounded-lg overflow-hidden">
          <!-- Loading State -->
          <div v-if="loading" class="flex justify-center items-center py-12">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span class="ml-2 text-gray-600">Loading users...</span>
          </div>

          <!-- Error State -->
          <div v-else-if="error" class="text-center py-12">
            <div class="text-red-600 mb-4">{{ error }}</div>
            <button 
              @click="fetchUsers"
              class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Coba Lagi
            </button>
          </div>

          <!-- Users Table -->
          <div v-else-if="users.length > 0">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Posisi
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Gaji
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tanggal Dibuat
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div class="text-sm font-medium text-gray-900">{{ user.name }}</div>
                      <div class="text-sm text-gray-500">{{ user.email }}</div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      {{ user.position || 'N/A' }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {{ user.salary ? formatCurrency(user.salary) : 'N/A' }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ formatDate(user.created_at) }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                      @click="viewUser(user.id)"
                      class="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      Detail
                    </button>
                    <button 
                      @click="editUser(user)"
                      class="text-green-600 hover:text-green-900"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>

            <!-- Pagination -->
            <div class="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
              <div class="flex items-center justify-between">
                <div class="text-sm text-gray-700">
                  Menampilkan {{ pagination.offset + 1 }} - {{ Math.min(pagination.offset + pagination.limit, pagination.total) }} dari {{ pagination.total }} users
                </div>
                <div class="flex space-x-2">
                  <button 
                    @click="previousPage"
                    :disabled="pagination.offset === 0"
                    :class="[
                      'px-3 py-2 text-sm font-medium rounded-md',
                      pagination.offset === 0
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    ]"
                  >
                    Previous
                  </button>
                  <button 
                    @click="nextPage"
                    :disabled="!pagination.hasMore"
                    :class="[
                      'px-3 py-2 text-sm font-medium rounded-md',
                      !pagination.hasMore
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    ]"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-else class="text-center py-12">
            <div class="text-gray-500 mb-4">Tidak ada user yang ditemukan</div>
            <button 
              @click="showCreateModal = true"
              class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Tambah User Pertama
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Create User Modal -->
    <div v-if="showCreateModal" class="fixed inset-0 bg-red-50 bg-opacity-25 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h3 class="text-lg font-semibold mb-4">Tambah User Baru</h3>
        <form @submit.prevent="createUser">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Nama *</label>
              <input
                v-model="newUser.name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input
                v-model="newUser.email"
                type="email"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Posisi</label>
              <select
                v-model="newUser.position"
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
                v-model="newUser.salary"
                type="number"
                step="0.01"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
            </div>
          </div>
          <div class="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              @click="showCreateModal = false"
              class="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="submit"
              :disabled="creating"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {{ creating ? 'Creating...' : 'Simpan' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
// Reactive data
const users = ref([])
const loading = ref(false)
const error = ref(null)
const searchQuery = ref('')
const selectedPosition = ref('')
const pagination = ref({
  total: 0,
  limit: 10,
  offset: 0,
  hasMore: false
})

const showCreateModal = ref(false)
const creating = ref(false)
const newUser = ref({
  name: '',
  email: '',
  position: '',
  salary: ''
})

// Fetch users function
const fetchUsers = async () => {
  loading.value = true
  error.value = null
  
  try {
    const params = new URLSearchParams({
      limit: pagination.value.limit.toString(),
      offset: pagination.value.offset.toString()
    })
    
    if (searchQuery.value) {
      params.append('search', searchQuery.value)
    }
    
    if (selectedPosition.value) {
      params.append('position', selectedPosition.value)
    }

    const response = await $fetch(`/api/users?${params.toString()}`)
    
    if (response.success) {
      users.value = response.data
      pagination.value = response.pagination
    }
  } catch (err) {
    console.error('Error fetching users:', err)
    error.value = 'Gagal memuat data users. Pastikan database MySQL sudah running.'
  } finally {
    loading.value = false
  }
}

// Debounced search
let searchTimeout
const debouncedSearch = () => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    pagination.value.offset = 0
    fetchUsers()
  }, 500)
}

// Pagination functions
const nextPage = () => {
  if (pagination.value.hasMore) {
    pagination.value.offset += pagination.value.limit
    fetchUsers()
  }
}

const previousPage = () => {
  if (pagination.value.offset > 0) {
    pagination.value.offset -= pagination.value.limit
    fetchUsers()
  }
}

// Create user function
const createUser = async () => {
  creating.value = true
  
  try {
    const response = await $fetch('/api/users', {
      method: 'POST',
      body: newUser.value
    })
    
    if (response.success) {
      showCreateModal.value = false
      newUser.value = { name: '', email: '', position: '', salary: '' }
      await fetchUsers() // Refresh the list
    }
  } catch (err) {
    console.error('Error creating user:', err)
    alert('Gagal membuat user: ' + (err.data?.message || err.message))
  } finally {
    creating.value = false
  }
}

// View user detail
const viewUser = (userId) => {
  navigateTo(`/users/${userId}`)
}

// Edit user (placeholder)
const editUser = (user) => {
  alert(`Edit user: ${user.name} (Coming soon!)`)
}

// Utility functions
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
    day: 'numeric'
  })
}

// Initialize data
onMounted(() => {
  fetchUsers()
})

// SEO Meta
useHead({
  title: 'Manajemen Users - Database MySQL Integration',
  meta: [
    {
      name: 'description',
      content: 'Kelola data pengguna dengan koneksi langsung ke database MySQL menggunakan Nuxt.js'
    }
  ]
})
</script>