<template>
  <div class="card border-0 shadow-sm rounded-4 p-4 p-xl-5 bg-white text-center animate__animated animate__fadeIn">
    <!-- Icono de Trofeo y Encabezado -->
    <div class="d-flex justify-content-center mb-3">
      <div class="icon-trophy-wrapper bg-warning-subtle text-warning">
        <i class="bi bi-trophy-fill fs-1"></i>
      </div>
    </div>
    
    <h2 class="h4 fw-extrabold text-dark mb-1">¡Sesión Finalizada!</h2>
    <p class="text-muted fs-7 mb-4">Revisa tu rendimiento general y las áreas que requieren refuerzo</p>

    <!-- Indicadores Rápidos -->
    <div class="row g-3 mb-4">
      <div class="col-6 col-sm-3">
        <div class="p-3 bg-light rounded-3 border">
          <small class="text-muted fs-8 fw-bold text-uppercase d-block mb-1">Puntaje</small>
          <span class="fs-4 fw-black text-primary">+{{ score }} pts</span>
        </div>
      </div>
      <div class="col-6 col-sm-3">
        <div class="p-3 bg-light rounded-3 border">
          <small class="text-muted fs-8 fw-bold text-uppercase d-block mb-1">Precisión</small>
          <span class="fs-4 fw-black text-success">{{ accuracy }}%</span>
        </div>
      </div>
      <div class="col-6 col-sm-3">
        <div class="p-3 bg-light rounded-3 border">
          <small class="text-muted fs-8 fw-bold text-uppercase d-block mb-1">Aciertos</small>
          <span class="fs-4 fw-black text-dark">{{ correctCount }}/{{ totalQuestions }}</span>
        </div>
      </div>
      <div class="col-6 col-sm-3">
        <div class="p-3 bg-light rounded-3 border">
          <small class="text-muted fs-8 fw-bold text-uppercase d-block mb-1">Errores</small>
          <span class="fs-4 fw-black text-danger">{{ totalQuestions - correctCount }}</span>
        </div>
      </div>
    </div>

    <!-- Gráfico Diagnóstico de Rendimiento por Área -->
    <div class="my-4 p-3 bg-light rounded-3 border">
      <h3 class="h6 fw-bold text-dark mb-3 text-start">
        <i class="bi bi-bar-chart-line-fill text-primary me-2"></i>Diagnóstico por Materias Evaluadas
      </h3>
      <div style="position: relative; height: 260px;">
        <canvas ref="chartCanvas"></canvas>
      </div>
    </div>

    <!-- Botón de Acción -->
    <button class="btn btn-primary bg-gradient-primary py-3 px-5 fw-bold rounded-3 text-uppercase fs-7 shadow-sm mt-2" @click="$emit('go-home')">
      Volver al Menú Principal <i class="bi bi-house-door-fill ms-1"></i>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import Chart from 'chart.js/auto';

const props = defineProps({
  score: { type: Number, default: 0 },
  accuracy: { type: Number, default: 0 },
  correctCount: { type: Number, default: 0 },
  totalQuestions: { type: Number, default: 0 },
  // Recibe el historial de respuestas recopilado durante la prueba
  userAnswers: { type: Array, default: () => [] }
});

defineEmits(['go-home']);

const chartCanvas = ref(null);

onMounted(() => {
  if (!chartCanvas.value) return;

  // Agrupar aciertos y errores por área
  const areaStats = {};
  
  props.userAnswers.forEach(item => {
    const area = item.area || 'General';
    if (!areaStats[area]) {
      areaStats[area] = { correct: 0, incorrect: 0 };
    }
    if (item.isCorrect) {
      areaStats[area].correct++;
    } else {
      areaStats[area].incorrect++;
    }
  });

  const labels = Object.keys(areaStats);
  const correctData = labels.map(l => areaStats[l].correct);
  const incorrectData = labels.map(l => areaStats[l].incorrect);

  new Chart(chartCanvas.value, {
    type: 'bar',
    data: {
      labels: labels.length > 0 ? labels : ['Desempeño General'],
      datasets: [
        {
          label: 'Aciertos',
          data: labels.length > 0 ? correctData : [props.correctCount],
          backgroundColor: '#10b981',
          borderRadius: 6
        },
        {
          label: 'Errores (Área a reforzar)',
          data: labels.length > 0 ? incorrectData : [props.totalQuestions - props.correctCount],
          backgroundColor: '#f43f5e',
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            footer: (tooltipItems) => {
              const item = tooltipItems[0];
              if (item.datasetIndex === 1 && item.raw > 0) {
                return '⚠️ Requiere refuerzo en este tema';
              }
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1 }
        }
      }
    }
  });
});
</script>