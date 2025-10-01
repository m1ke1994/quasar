<template>
  <q-layout view="lHh Lpr lFf" :class="themeClass">
    <!-- Верхний хедер -->
    <q-header v-if="!hideLayoutParts" elevated :class="headerClass">
      <q-toolbar>
        <!-- ЛЕВО: меню -->
        <q-btn flat round dense icon="more_vert" :color="headerBtnColor">
          <q-menu anchor="bottom left" self="top left">
            <q-list style="min-width: 200px">
              <q-item clickable v-ripple @click="go('/chats')">
                <q-item-section avatar><q-icon name="chat" /></q-item-section>
                <q-item-section>Выбрать чаты</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>

        <q-toolbar-title class="text-bold text-green text-sm">{{ currentTitle }}</q-toolbar-title>
        <q-space />

        <!-- Переключатель темы -->
        <q-btn
          flat dense round
          :icon="isPurple ? 'dark_mode' : 'light_mode'"
          :color="headerBtnColor"
          @click="toggleTheme"
          class="q-mr-xs"
        />

        <!-- Камера -->
        <q-btn
          flat round dense
          icon="photo_camera"
          @click="onCamera"
          :color="headerBtnColor"
          class="q-mr-xs"
        />

        <!-- Зелёная кнопка плюс -->
        <q-btn
          round dense
          class="btn-plus"
          icon="add"
          @click="go('/create-task')"
        />
      </q-toolbar>
    </q-header>

    <!-- Основной контент -->
    <q-page-container>
      <router-view />
    </q-page-container>

    <!-- Нижнее меню вкладок -->
    <q-footer v-if="!hideLayoutParts" :class="footerClass">
      <q-tabs
        v-model="tab"
        align="justify"
        :active-color="brandColorName"
        :indicator-color="brandColorName"
        class="q-pa-sm"
      >
        <q-route-tab name="chats" icon="chat" label="Чаты" to="/chats" />
        <q-route-tab name="tasks" icon="work" label="Задания" to="/tasks" />
        <q-route-tab name="responses" icon="assignment" label="Отклики" to="/responses" />
        <q-route-tab name="create" icon="add_circle" label="Создать" to="/create-task" />
        <q-route-tab name="notifications" icon="notifications" label="Уведомления" to="/notifications" />
        <q-route-tab name="profile" icon="person" label="Профиль" to="/profile" />
      </q-tabs>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const tab = ref('chats')

// скрывать хедер/футер на логине и регистрации
const hideLayoutParts = computed(() => {
  return route.path.startsWith('/login') || route.path.startsWith('/register')
})

// Тема: светлая / тёмно-фиолетовая
const isPurple = ref(true)
const toggleTheme = () => { isPurple.value = !isPurple.value }

const themeClass  = computed(() => isPurple.value ? 'theme-purple'  : 'theme-light')
const headerClass = computed(() => isPurple.value ? 'header-purple' : 'header-light')
const footerClass = computed(() => isPurple.value ? 'footer-purple' : 'footer-light')

const headerBtnColor = computed(() => isPurple.value ? 'white' : 'black')

const currentTitle = computed(() => {
  const p = route.path
  if (p.startsWith('/chats')) return 'Чаты'
  if (p.startsWith('/tasks')) return 'Задания'
  if (p.startsWith('/responses')) return 'Отклики'
  if (p.startsWith('/create-task')) return 'Создать задание'
  if (p.startsWith('/notifications')) return 'Уведомления'
  if (p.startsWith('/profile')) return 'Профиль'
  return 'Whatchap'
})

function go (path) { router.push(path) }
function onCamera () { console.log('camera clicked') }

watch(() => route.path, (p) => {
  if (p.startsWith('/chats')) tab.value = 'chats'
  else if (p.startsWith('/tasks')) tab.value = 'tasks'
  else if (p.startsWith('/responses')) tab.value = 'responses'
  else if (p.startsWith('/create-task')) tab.value = 'create'
  else if (p.startsWith('/notifications')) tab.value = 'notifications'
  else if (p.startsWith('/profile')) tab.value = 'profile'
}, { immediate: true })

const brandColorName = 'brand'
</script>


<style lang="scss" scoped>
/* Кастомный зелёный #4CAF50 для активных табов */
:deep(.text-brand) { color: #4CAF50 !important; }
:deep(.bg-brand)   { background: #4CAF50 !important; }

/* Темы */
.theme-light { background: #ffffff; color: #111827; }
.theme-purple { background: #1f1133; color: #ffffff; }

/* Хедер */
.header-light {
  background: #ffffff !important;
  color: #111827 !important;
  border-bottom: 1px solid rgba(0,0,0,0.08);
}
.header-purple {
  background: #2a164a !important;
  color: #ffffff !important;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

/* Футер/табы */
.footer-light {
  background: #ffffff !important;
  color: #111827 !important;
  border-top: 1px solid rgba(0,0,0,0.08);
}
.footer-purple {
  background: #24123f !important;
  color: #ffffff !important;
  border-top: 1px solid rgba(255,255,255,0.08);
}

/* Кнопка плюс — всегда зелёная */
.btn-plus { background: #4CAF50 !important; color: #ffffff !important; }

/* Цвет иконок-кнопок в хедере */
:deep(.text-black) { color: #111827 !important; }
:deep(.text-white) { color: #ffffff !important; }

/* Лёгкая визуальная настройка табов */
:deep(.q-tabs .q-tab) { opacity: 0.85; }
:deep(.q-tabs .q-tab--active) { opacity: 1; }
</style>
