<template>
  <q-page padding class="auth-page auth-only-light">
    <div class="auth-center">
      <q-card class="auth-card">
        <div class="auth-hero">
          <q-avatar size="44px" class="hero-avatar">
            <q-icon name="how_to_reg" size="26px" />
          </q-avatar>
          <div>
            <div class="hero-title">Регистрация</div>
            <div class="hero-subtitle">Мы отправим код в ваш Telegram</div>
          </div>
        </div>

        <q-card-section>
          <q-form class="auth-form">
            <q-input outlined label="Телефон" class="auth-input">
              <template #prepend><q-icon name="smartphone" /></template>
            </q-input>

            <q-input outlined label="Код из Telegram" maxlength="6" inputmode="numeric" class="auth-input">
              <template #prepend><q-icon name="lock" /></template>
            </q-input>

            <q-btn no-caps label="Завершить регистрацию" class="btn-green" />
            <q-btn flat no-caps label="Назад" class="btn-outline" />
          </q-form>
        </q-card-section>

        <q-separator />

        <q-card-section class="auth-bottom text-center">
          Уже есть аккаунт?
          <RouterLink to="/login" class="auth-link">Войти</RouterLink>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.auth-only-light { background: #ffffff !important; color: #111827 !important; }
</style>
