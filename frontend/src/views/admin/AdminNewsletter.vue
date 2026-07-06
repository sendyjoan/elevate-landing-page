<template>
  <div class="p-6 space-y-5">
    <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      <div class="relative flex-1 sm:max-w-xs">
        <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input v-model="search" type="text" placeholder="Cari email..." class="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white" />
      </div>
      <select v-model="filterActive" class="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
        <option value="">Semua Status</option>
        <option value="active">Aktif</option>
        <option value="inactive">Tidak Aktif</option>
      </select>
      <div class="flex gap-2 ml-auto">
        <span class="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-green-100 text-green-700 rounded-full">
          <span class="w-2 h-2 bg-green-500 rounded-full"></span>{{ activeCount }} Aktif
        </span>
        <span class="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-gray-100 text-gray-500 rounded-full">{{ inactiveCount }} Nonaktif</span>
      </div>
      <button @click="exportCSV" class="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 text-sm transition-colors flex-shrink-0">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Export CSV
      </button>
    </div>

    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-gray-400">Memuat data...</div>
      <div v-else-if="filtered.length === 0" class="p-12 text-center text-gray-400">
        <div class="text-4xl mb-3">📧</div>
        <p>Tidak ada subscriber ditemukan.</p>
      </div>
      <div v-else class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="bg-gray-50 border-b border-gray-100 text-left">
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">No</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tanggal Daftar</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr v-for="(s, idx) in filtered" :key="s.id" class="hover:bg-gray-50 transition-colors">
              <td class="px-5 py-3.5 text-sm text-gray-400 font-mono">{{ idx + 1 }}</td>
              <td class="px-5 py-3.5">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 text-primary-700 font-bold text-xs">{{ s.email.charAt(0).toUpperCase() }}</div>
                  <span class="text-sm font-medium text-gray-800">{{ s.email }}</span>
                </div>
              </td>
              <td class="px-5 py-3.5 text-sm text-gray-500">{{ formatDate(s.subscribedAt) }}</td>
              <td class="px-5 py-3.5">
                <button @click="toggle(s)" :class="`text-xs font-semibold px-3 py-1 rounded-full transition-all ${s.active ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`">
                  {{ s.active ? '● Aktif' : '○ Nonaktif' }}
                </button>
              </td>
              <td class="px-5 py-3.5">
                <button @click="confirmDelete(s)" class="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="!loading && filtered.length > 0" class="px-5 py-3 border-t border-gray-50 text-xs text-gray-400">
        Menampilkan {{ filtered.length }} dari {{ subscribers.length }} subscriber
      </div>
    </div>

    <!-- Delete confirm -->
    <transition name="modal">
      <div v-if="deleteTarget" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50" @click="deleteTarget = null"></div>
        <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
          <div class="text-4xl mb-3">🗑️</div>
          <h3 class="font-bold text-gray-900 mb-2">Hapus Subscriber?</h3>
          <p class="text-gray-500 text-sm mb-5 break-all">Email <strong>{{ deleteTarget?.email }}</strong> akan dihapus dari daftar newsletter.</p>
          <div class="flex gap-3">
            <button @click="deleteTarget = null" class="flex-1 px-4 py-2.5 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 text-sm">Batal</button>
            <button @click="doDelete" :disabled="deleting" class="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl py-2.5 text-sm transition-colors disabled:opacity-70">
              {{ deleting ? 'Menghapus...' : 'Ya, Hapus' }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAdminNewsletter } from '../../application/composables/admin/useAdminNewsletter.js'

const { subscribers, loading, deleting, search, filterActive, activeCount, inactiveCount, filtered, fetch, toggle, remove } = useAdminNewsletter()

const deleteTarget = ref(null)

function formatDate(d) {
  return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

function confirmDelete(s) { deleteTarget.value = s }

async function doDelete() {
  await remove(deleteTarget.value.id)
  deleteTarget.value = null
}

function exportCSV() {
  const rows = [['No', 'Email', 'Status', 'Tanggal Daftar']]
  filtered.value.forEach((s, i) => rows.push([i + 1, s.email, s.active ? 'Aktif' : 'Nonaktif', formatDate(s.subscribedAt)]))
  const csv = rows.map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `newsletter-subscribers-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

onMounted(fetch)
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.25s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
