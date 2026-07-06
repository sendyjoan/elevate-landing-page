<template>
  <div class="p-6 space-y-5">
    <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      <div class="relative flex-1 sm:max-w-xs">
        <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input v-model="search" type="text" placeholder="Cari nama atau email..." class="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white" />
      </div>
      <select v-model="filterRead" class="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
        <option value="">Semua Pesan</option>
        <option value="unread">Belum Dibaca</option>
        <option value="read">Sudah Dibaca</option>
      </select>
      <div class="ml-auto flex items-center gap-2 text-sm text-gray-500">
        <span class="w-2 h-2 bg-red-500 rounded-full"></span>
        {{ unreadCount }} belum dibaca
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-gray-400">Memuat pesan...</div>
      <div v-else-if="filtered.length === 0" class="p-12 text-center text-gray-400">
        <div class="text-4xl mb-3">💬</div>
        <p>Tidak ada pesan ditemukan.</p>
      </div>
      <div v-else class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="bg-gray-50 border-b border-gray-100 text-left">
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Pengirim</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Program</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Pesan</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tanggal</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr v-for="c in filtered" :key="c.id" :class="['hover:bg-gray-50 transition-colors cursor-pointer', !c.read ? 'bg-blue-50/30' : '']" @click="openDetail(c)">
              <td class="px-5 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 text-primary-700 font-bold text-sm">{{ c.name.charAt(0).toUpperCase() }}</div>
                  <div>
                    <div class="font-semibold text-gray-800 text-sm flex items-center gap-1.5">
                      {{ c.name }}
                      <span v-if="!c.read" class="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></span>
                    </div>
                    <div class="text-xs text-gray-400">{{ c.email }}</div>
                    <div v-if="c.phone" class="text-xs text-gray-400">{{ c.phone }}</div>
                  </div>
                </div>
              </td>
              <td class="px-5 py-4">
                <span v-if="c.program" class="text-xs bg-primary-50 text-primary-600 px-2.5 py-1 rounded-full font-medium">{{ c.program }}</span>
                <span v-else class="text-xs text-gray-300">—</span>
              </td>
              <td class="px-5 py-4 max-w-xs"><p class="text-sm text-gray-600 line-clamp-2">{{ c.message }}</p></td>
              <td class="px-5 py-4 text-sm text-gray-500 whitespace-nowrap">{{ formatDate(c.createdAt) }}</td>
              <td class="px-5 py-4">
                <span :class="`text-xs font-semibold px-2.5 py-1 rounded-full ${c.read ? 'bg-gray-100 text-gray-500' : 'bg-orange-100 text-orange-600'}`">{{ c.read ? 'Dibaca' : 'Baru' }}</span>
              </td>
              <td class="px-5 py-4" @click.stop>
                <div class="flex items-center gap-1">
                  <button v-if="!c.read" @click="markRead(c)" class="p-1.5 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="Tandai dibaca">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  </button>
                  <button @click="confirmDelete(c)" class="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Detail modal -->
    <transition name="modal">
      <div v-if="selected" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50" @click="selected = null"></div>
        <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
          <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 class="font-bold text-gray-900">Detail Pesan</h3>
            <button @click="selected = null" class="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div class="p-6 space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-black text-xl">{{ selected.name.charAt(0).toUpperCase() }}</div>
              <div>
                <div class="font-bold text-gray-900">{{ selected.name }}</div>
                <div class="text-sm text-gray-400">{{ selected.email }}</div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3 text-sm">
              <div class="bg-gray-50 rounded-xl p-3">
                <div class="text-xs text-gray-400 mb-1">WhatsApp</div>
                <div class="font-medium text-gray-700">{{ selected.phone || '—' }}</div>
              </div>
              <div class="bg-gray-50 rounded-xl p-3">
                <div class="text-xs text-gray-400 mb-1">Program Diminati</div>
                <div class="font-medium text-gray-700">{{ selected.program || '—' }}</div>
              </div>
            </div>
            <div class="bg-gray-50 rounded-xl p-4">
              <div class="text-xs text-gray-400 mb-2">Pesan</div>
              <p class="text-sm text-gray-700 leading-relaxed">{{ selected.message }}</p>
            </div>
            <div class="text-xs text-gray-400">Dikirim: {{ formatDate(selected.createdAt, true) }}</div>
          </div>
          <div class="px-6 pb-6 flex gap-3">
            <a :href="`mailto:${selected.email}`" class="flex-1 btn-primary text-sm text-center">Balas via Email</a>
            <a v-if="selected.phone" :href="`https://wa.me/${selected.phone.replace(/\D/g,'')}`" target="_blank" class="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-full text-sm text-center transition-colors">WhatsApp</a>
          </div>
        </div>
      </div>
    </transition>

    <!-- Delete confirm -->
    <transition name="modal">
      <div v-if="deleteTarget" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50" @click="deleteTarget = null"></div>
        <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
          <div class="text-4xl mb-3">🗑️</div>
          <h3 class="font-bold text-gray-900 mb-2">Hapus Pesan?</h3>
          <p class="text-gray-500 text-sm mb-5">Pesan dari <strong>{{ deleteTarget?.name }}</strong> akan dihapus permanen.</p>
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
import { useAdminContacts } from '../../application/composables/admin/useAdminContacts.js'
import { formatDate }        from '../../domain/models/contact.js'

const { loading, deleting, search, filterRead, unreadCount, filtered, fetch, markRead, remove } = useAdminContacts()

const selected = ref(null)
const deleteTarget = ref(null)

async function openDetail(c) {
  selected.value = c
  if (!c.read) await markRead(c)
}

function confirmDelete(c) { deleteTarget.value = c }

async function doDelete() {
  await remove(deleteTarget.value.id)
  deleteTarget.value = null
  if (selected.value?.id === deleteTarget.value?.id) selected.value = null
}

onMounted(fetch)
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.25s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
</style>
