<template>
  <div class="p-6 space-y-5">
    <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
      <div class="flex items-center gap-3 w-full sm:w-auto">
        <div class="relative flex-1 sm:w-64">
          <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input v-model="search" type="text" placeholder="Cari program..." class="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white" />
        </div>
        <select v-model="filterType" class="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
          <option value="">Semua Tipe</option>
          <option value="Bootcamp">Bootcamp</option>
          <option value="Online Course">Online Course</option>
        </select>
      </div>
      <button @click="openCreate" class="btn-primary text-sm flex-shrink-0 flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Tambah Program
      </button>
    </div>

    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-gray-400">Memuat data...</div>
      <div v-else-if="filtered.length === 0" class="p-12 text-center text-gray-400">
        <div class="text-4xl mb-3">🎓</div>
        <p>Tidak ada program ditemukan.</p>
      </div>
      <div v-else class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="bg-gray-50 border-b border-gray-100 text-left">
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Program</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipe</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Durasi</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Harga</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tanggal</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Peserta</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr v-for="b in filtered" :key="b.id" class="hover:bg-gray-50 transition-colors">
              <td class="px-5 py-4">
                <div class="font-semibold text-gray-800 text-sm">{{ b.title }}</div>
                <div class="text-xs text-gray-400 mt-0.5">{{ b.level }}</div>
              </td>
              <td class="px-5 py-4">
                <span :class="`text-xs font-semibold px-2.5 py-1 rounded-full ${b.type === 'Bootcamp' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`">{{ b.type }}</span>
              </td>
              <td class="px-5 py-4 text-sm text-gray-600">{{ b.duration }}</td>
              <td class="px-5 py-4 text-sm font-semibold text-gray-800">{{ formatPrice(b.price) }}</td>
              <td class="px-5 py-4">
                <div v-if="b.start_date" class="text-xs text-gray-600 space-y-0.5">
                  <div><span class="text-gray-400">Mulai:</span> {{ formatDate(b.start_date) }}</div>
                  <div><span class="text-gray-400">Selesai:</span> {{ formatDate(b.end_date) }}</div>
                </div>
                <span v-else class="text-xs text-gray-300">–</span>
              </td>
              <td class="px-5 py-4">
                <div class="flex items-center gap-1.5">
                  <span class="text-sm font-bold text-gray-800">{{ b.enrollments }}</span>
                  <span class="text-xs text-gray-400">peserta</span>
                </div>
              </td>
              <td class="px-5 py-4">
                <button @click="toggleStatus(b)" :class="`text-xs font-semibold px-3 py-1 rounded-full transition-all ${b.status === 'active' ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`">
                  {{ b.status === 'active' ? '● Aktif' : '○ Draft' }}
                </button>
              </td>
              <td class="px-5 py-4">
                <div class="flex items-center gap-2">
                  <button @click="openEdit(b)" class="p-1.5 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="Edit">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                  <button @click="confirmDelete(b)" class="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <transition name="modal">
      <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50" @click="closeModal"></div>
        <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
          <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 class="font-bold text-gray-900">{{ editingId ? 'Edit Program' : 'Tambah Program Baru' }}</h3>
            <button @click="closeModal" class="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <form @submit.prevent="saveBootcamp" class="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nama Program *</label>
              <input v-model="form.title" type="text" required placeholder="Full Stack Web Development" class="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1.5">Tipe *</label>
                <select v-model="form.type" required class="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                  <option value="Bootcamp">Bootcamp</option>
                  <option value="Online Course">Online Course</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
                <select v-model="form.status" class="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                  <option value="active">Aktif</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1.5">Durasi</label>
                <input v-model="form.duration" type="text" placeholder="3 Bulan Intensif" class="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1.5">Level</label>
                <input v-model="form.level" type="text" placeholder="Beginner – Intermediate" class="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1.5">Harga (Rp) *</label>
              <input v-model.number="form.price" type="number" required min="0" placeholder="2500000" class="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1.5">Deskripsi</label>
              <textarea v-model="form.description" rows="3" placeholder="Deskripsi singkat program..." class="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"></textarea>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1.5">Tanggal Mulai</label>
                <input v-model="form.start_date" type="date" class="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1.5">Tanggal Selesai</label>
                <input v-model="form.end_date" type="date" class="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
            </div>
            <div class="flex gap-3 pt-2">
              <button type="button" @click="closeModal" class="flex-1 px-4 py-2.5 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors text-sm">Batal</button>
              <button type="submit" :disabled="saving" class="flex-1 btn-primary text-sm disabled:opacity-70">
                {{ saving ? 'Menyimpan...' : (editingId ? 'Simpan Perubahan' : 'Tambah Program') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </transition>

    <!-- Delete confirm -->
    <transition name="modal">
      <div v-if="deleteTarget" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50" @click="deleteTarget = null"></div>
        <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
          <div class="text-4xl mb-3">🗑️</div>
          <h3 class="font-bold text-gray-900 mb-2">Hapus Program?</h3>
          <p class="text-gray-500 text-sm mb-5">Program "<strong>{{ deleteTarget?.title }}</strong>" akan dihapus secara permanen.</p>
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
import { ref, reactive, onMounted } from 'vue'
import { useAdminBootcamps } from '../../application/composables/admin/useAdminBootcamps.js'
import { formatPrice, formatDate } from '../../domain/models/bootcamp.js'

const { bootcamps, loading, saving, deleting, search, filterType, filtered, fetch, create, update, toggleStatus, remove } = useAdminBootcamps()

const showModal = ref(false)
const editingId = ref(null)
const deleteTarget = ref(null)
const form = reactive({ title: '', type: 'Bootcamp', duration: '', level: '', price: 0, status: 'active', description: '', start_date: '', end_date: '' })

function openCreate() {
  editingId.value = null
  Object.assign(form, { title: '', type: 'Bootcamp', duration: '', level: '', price: 0, status: 'active', description: '', start_date: '', end_date: '' })
  showModal.value = true
}

function openEdit(b) {
  editingId.value = b.id
  Object.assign(form, { title: b.title, type: b.type, duration: b.duration, level: b.level, price: b.price, status: b.status, description: b.description || '', start_date: b.start_date || '', end_date: b.end_date || '' })
  showModal.value = true
}

function closeModal() { showModal.value = false }

async function saveBootcamp() {
  if (editingId.value) {
    await update(editingId.value, { ...form })
  } else {
    await create({ ...form })
  }
  closeModal()
}

function confirmDelete(b) { deleteTarget.value = b }

async function doDelete() {
  await remove(deleteTarget.value.id)
  deleteTarget.value = null
}

onMounted(fetch)
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.25s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
