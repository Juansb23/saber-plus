<template>
  <div class="card border-0 shadow-sm animate__animated animate__fadeInUp mt-3" :class="cardClass">
    <div class="card-body p-4">
      <div class="d-flex align-items-start gap-3">
        <div class="fs-3">{{ isCorrect ? '🎉' : '💡' }}</div>
        <div>
          <h3 class="h6 fw-bold mb-1">{{ isCorrect ? '¡Excelente Trabajo! (+50 pts)' : 'Retroalimentación Explicativa:' }}</h3>
          <p class="fs-7 mb-0 lh-relaxed">{{ explanation }}</p>
        </div>
      </div>
      <button class="btn btn-dark w-100 mt-3 py-2-5 fw-bold fs-7 rounded-3" @click="$emit('next-question')">
        {{ isLast ? 'Ver Reporte Diagnóstico' : 'Siguiente Reto' }} <i class="bi bi-arrow-right ms-1"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  isCorrect: Boolean,
  explanation: String,
  isLast: Boolean
});

defineEmits(['next-question']);

const cardClass = computed(() => props.isCorrect ? 'bg-success-subtle border-success-subtle' : 'bg-warning-subtle border-warning-subtle');
</script>