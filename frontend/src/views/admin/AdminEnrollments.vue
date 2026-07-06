<template>
  <div class="p-6 space-y-5">
    <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
      <div class="flex items-center gap-3 w-full sm:w-auto flex-wrap">
        <select v-model="filterBootcampId" class="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white min-w-48">
          <option value="">Semua Program</option>
          <option v-for="b in bootcamps" :key="b.id" :value="b.id">{{ b.title }}</option>
        </select>
        <div class="relative flex-1 sm:w-64">
          <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input v-model="search" type="text" placeholder="Cari nama atau email..." class="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white" />
        </div>
      </div>
      <div class="text-sm text-gray-500 flex-shrink-0">
        <span class="font-semibold text-gray-800">{{ filtered.length }}</span> pendaftar
        <span v-if="filterBootcampId"> untuk program ini</span>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-gray-400">Memuat data...</div>
      <div v-else-if="filtered.length === 0" class="p-12 text-center text-gray-400">
        <div class="text-4xl mb-3">📋</div>
        <p class="font-medium">Belum ada pendaftar.</p>
        <p class="text-sm mt-1">{{ filterBootcampId || search ? 'Coba ubah filter pencarian.' : 'Pendaftaran baru akan muncul di sini.' }}</p>
      </div>
      <div v-else class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="bg-gray-50 border-b border-gray-100 text-left">
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Pendaftar</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Kontak</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Program</th>
              <th class="px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tanggal Daftar</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr v-for="e in filtered" :key="e.id" class="hover:bg-gray-50 transition-colors">
              <td class="px-5 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 text-primary-700 font-bold text-sm">{{ e.name.charAt(0).toUpperCase() }}</div>
                  <div class="font-semibold text-gray-800 text-sm">{{ e.name }}</div>
                </div>
              </td>
              <td class="px-5 py-4">
                <div class="text-sm text-gray-700">{{ e.email }}</div>
                <div class="text-xs text-gray-400 mt-0.5">{{ e.phone }}</div>
              </td>
              <td class="px-5 py-4">
                <span class="text-sm font-medium text-gray-700 bg-blue-50 px-3 py-1 rounded-full">{{ e.bootcamp_title }}</span>
              </td>
              <td class="px-5 py-4 text-sm text-gray-500">{{ formatDate(e.createdAt) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAdminEnrollments } from '../../application/composables/admin/useAdminEnrollments.js'
import { formatDate }           from '../../domain/models/enrollment.js'

const { bootcamps, loading, filterBootcampId, search, filtered, fetch } = useAdminEnrollments()

onMounted(fetch)
</script>
