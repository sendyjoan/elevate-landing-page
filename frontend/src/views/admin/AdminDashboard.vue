<template>
  <div class="p-6 space-y-6">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="card in statCards" :key="card.label" class="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <div class="flex items-start justify-between mb-3">
          <div :class="`w-10 h-10 ${card.iconBg} rounded-xl flex items-center justify-center text-lg`">{{ card.icon }}</div>
          <span :class="`text-xs font-semibold px-2 py-1 rounded-full ${card.badgeClass}`">{{ card.badge }}</span>
        </div>
        <div class="text-2xl font-black text-gray-900">
          <span v-if="loading">—</span>
          <span v-else>{{ card.value }}</span>
        </div>
        <div class="text-sm text-gray-400 mt-0.5">{{ card.label }}</div>
      </div>
    </div>

    <div class="grid lg:grid-cols-2 gap-6">
      <!-- Recent contacts -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div class="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 class="font-bold text-gray-800">Pesan Terbaru</h3>
          <RouterLink to="/admin/contacts" class="text-sm text-primary-600 hover:text-primary-700 font-medium">Lihat semua →</RouterLink>
        </div>
        <div v-if="loading" class="p-8 text-center text-gray-400 text-sm">Memuat...</div>
        <div v-else-if="recentContacts.length === 0" class="p-8 text-center text-gray-400 text-sm">Belum ada pesan.</div>
        <ul v-else class="divide-y divide-gray-50">
          <li v-for="c in recentContacts" :key="c.id" class="flex items-start gap-3 px-5 py-4 hover:bg-gray-50 transition-colors">
            <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 text-primary-700 font-bold text-sm">
              {{ c.name.charAt(0).toUpperCase() }}
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <span class="font-semibold text-gray-800 text-sm truncate">{{ c.name }}</span>
                <span v-if="!c.read" class="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></span>
              </div>
              <p class="text-xs text-gray-400 truncate">{{ c.message }}</p>
            </div>
            <span class="text-xs text-gray-300 flex-shrink-0">{{ formatDate(c.createdAt) }}</span>
          </li>
        </ul>
      </div>

      <!-- Program stats -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div class="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 class="font-bold text-gray-800">Program Teratas</h3>
          <RouterLink to="/admin/enrollments" class="text-sm text-primary-600 hover:text-primary-700 font-medium">Lihat pendaftar →</RouterLink>
        </div>
        <div v-if="loading" class="p-8 text-center text-gray-400 text-sm">Memuat...</div>
        <div v-else-if="topBootcamps.length === 0" class="p-8 text-center text-gray-400 text-sm">Belum ada program.</div>
        <ul v-else class="divide-y divide-gray-50">
          <li v-for="b in topBootcamps" :key="b.id" class="flex items-center gap-3 px-5 py-4">
            <div class="flex-1 min-w-0">
              <div class="font-semibold text-gray-800 text-sm truncate">{{ b.title }}</div>
              <div class="flex items-center gap-2 mt-0.5">
                <span :class="`text-xs px-2 py-0.5 rounded-full font-medium ${b.type === 'Bootcamp' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`">{{ b.type }}</span>
                <span :class="`text-xs px-2 py-0.5 rounded-full font-medium ${b.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`">{{ b.status === 'active' ? 'Aktif' : 'Draft' }}</span>
              </div>
            </div>
            <div class="text-right flex-shrink-0">
              <div class="font-bold text-gray-900 text-sm">{{ b.enrollments }}</div>
              <div class="text-xs text-gray-400">peserta</div>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 class="font-bold text-gray-800 mb-4">Aksi Cepat</h3>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <RouterLink v-for="action in quickActions" :key="action.label" :to="action.to"
          :class="`flex flex-col items-center gap-2 p-4 rounded-xl border-2 border-dashed transition-all hover:-translate-y-0.5 ${action.borderClass} ${action.hoverClass}`">
          <span class="text-2xl">{{ action.icon }}</span>
          <span class="text-xs font-semibold text-center" :class="action.textClass">{{ action.label }}</span>
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAdminStats } from '../../application/composables/admin/useAdminStats.js'
import { formatDate }    from '../../domain/models/contact.js'

const { stats, recentContacts, topBootcamps, loading } = useAdminStats()

const statCards = computed(() => [
  { icon: '🎓', iconBg: 'bg-blue-100',   label: 'Total Program',      value: stats.value.totalBootcamps ?? 0,   badge: `${stats.value.activeBootcamps ?? 0} aktif`,         badgeClass: 'bg-blue-100 text-blue-700' },
  { icon: '👥', iconBg: 'bg-purple-100', label: 'Total Enrollments',  value: stats.value.totalEnrollments ?? 0, badge: 'semua program',                                     badgeClass: 'bg-purple-100 text-purple-700' },
  { icon: '💬', iconBg: 'bg-orange-100', label: 'Pesan Masuk',        value: stats.value.totalContacts ?? 0,    badge: `${stats.value.unreadContacts ?? 0} belum dibaca`,   badgeClass: stats.value.unreadContacts > 0 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500' },
  { icon: '📧', iconBg: 'bg-green-100',  label: 'Subscriber',         value: stats.value.totalSubscribers ?? 0, badge: `${stats.value.activeSubscribers ?? 0} aktif`,       badgeClass: 'bg-green-100 text-green-700' },
])

const quickActions = [
  { icon: '➕', label: 'Tambah Program',  to: '/admin/bootcamps',   borderClass: 'border-blue-200',   hoverClass: 'hover:bg-blue-50',   textClass: 'text-blue-700' },
  { icon: '📋', label: 'Lihat Pendaftar', to: '/admin/enrollments', borderClass: 'border-purple-200', hoverClass: 'hover:bg-purple-50', textClass: 'text-purple-700' },
  { icon: '💬', label: 'Baca Pesan',      to: '/admin/contacts',    borderClass: 'border-orange-200', hoverClass: 'hover:bg-orange-50', textClass: 'text-orange-700' },
  { icon: '📧', label: 'Subscriber',      to: '/admin/newsletter',  borderClass: 'border-green-200',  hoverClass: 'hover:bg-green-50',  textClass: 'text-green-700' },
]
</script>
