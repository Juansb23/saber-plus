<template>
  <header class="navbar navbar-dark bg-gradient-primary sticky-top shadow-sm py-2">
    <div class="container-fluid px-3 px-md-4">
      <!-- Marca Institucional -->
      <a class="navbar-brand d-flex align-items-center gap-2 me-0" href="#" @click.prevent="$emit('go-home')">
        <i class="bi bi-controller text-warning fs-3"></i>
        <div>
          <span class="fw-bold tracking-wide text-uppercase d-block lh-1">SABER PLUS</span>
          <small class="text-white-50 fs-8 d-none d-sm-block">I.E. Colegio Fray José María Arévalo</small>
        </div>
      </a>

      <!-- Área de Usuario y Gamificación -->
      <div v-if="currentUser" class="d-flex align-items-center gap-2 gap-sm-3">
        <!-- Puntos y Nivel -->
        <div class="d-flex align-items-center gap-2 bg-white-10 px-2.5 px-sm-3 py-1 rounded-pill border border-light-20">
          <div class="d-flex align-items-center gap-1 text-white fs-7">
            <i class="bi bi-star-fill text-warning"></i>
            <span class="fw-bold">{{ currentUser.points || 0 }} <span class="d-none d-sm-inline">pts</span></span>
          </div>
          <div class="vr bg-light opacity-50 my-1"></div>
          <div class="d-flex align-items-center gap-1 text-white fs-7">
            <i class="bi bi-trophy-fill text-amber"></i>
            <span class="fw-bold">Niv {{ level }}</span>
          </div>
        </div>

        <!-- Nombre del Estudiante -->
        <div class="d-none d-md-flex align-items-center gap-2 text-white fs-7 font-semibold">
          <i class="bi bi-person-circle fs-5 text-white-80"></i>
          <span>{{ currentUser.name }}</span>
        </div>

        <!-- Botón Bonito de Cerrar Sesión -->
        <button 
          class="btn btn-sm btn-outline-light d-flex align-items-center gap-1 rounded-pill px-3 border-light-20 fs-8 fw-bold"
          title="Cerrar Sesión"
          @click="$emit('logout')"
        >
          <i class="bi bi-box-arrow-right"></i>
          <span class="d-none d-sm-inline">Salir</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  currentUser: { type: Object, default: null }
});

defineEmits(['go-home', 'logout']);

const level = computed(() => {
  const pts = props.currentUser?.points || 0;
  return Math.floor(pts / 100) + 1;
});
</script>