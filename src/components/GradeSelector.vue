<template>
  <section class="animate__animated animate__fadeIn">
    <div class="row g-4 align-items-stretch">
      
      <!-- Columna Izquierda: Banner e Información del Proyecto -->
      <div class="col-12 col-lg-5 d-flex flex-column justify-content-between">
        <div class="card card-hero-pro text-white p-4 p-xl-5 h-100 d-flex flex-column justify-content-between">
          <div>
            <div class="d-flex justify-content-between align-items-center mb-3">
              <span class="badge bg-white text-dark fw-bold text-uppercase fs-8 px-3 py-1.5 rounded-pill">ODS 4: Educación de Calidad</span>
              <i class="bi bi-book-half fs-3 text-white-50"></i>
            </div>
            <h2 class="h3 fw-extrabold mb-3">Entrenamiento Interactivo Pruebas Saber</h2>
            <p class="fs-7 text-white-90 lh-relaxed mb-4">
              Saber Plus transforma la preparación académica en una experiencia ágil mediante retos gamificados adaptados a las evaluaciones del Estado.
            </p>
          </div>

          <div class="border-top border-white-20 pt-3">
            <div class="d-flex align-items-center gap-3">
              <div class="bg-white-10 p-2.5 rounded-circle text-center" style="width: 44px; height: 44px;">
                <i class="bi bi-lightning-charge-fill text-warning fs-5"></i>
              </div>
              <div>
                <span class="fw-bold d-block fs-7">Microentrenamiento Recomendado</span>
                <small class="text-white-75 fs-8">Sesiones diarias de 10 a 20 minutos</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Columna Derecha: Selector de Grados Académicos -->
      <div class="col-12 col-lg-7">
        <div class="card border-0 shadow-sm rounded-4 p-4 p-xl-5 h-100 d-flex flex-column justify-content-between bg-white">
          <div>
            <div class="d-flex align-items-center gap-2 mb-2">
              <i class="bi bi-mortarboard-fill text-primary fs-4"></i>
              <h3 class="h5 fw-bold text-dark mb-0">Selecciona tu Grado Académico</h3>
            </div>
            <p class="text-muted fs-7 mb-4">Elige el nivel de escolaridad para cargar los contenidos correspondientes:</p>

            <div class="row g-3 mb-4">
              <div v-for="grade in grades" :key="grade.id" class="col-6 col-sm-3 col-lg-6">
                <div 
                  class="card card-grade-pro text-center p-3 p-xl-4"
                  :class="{ 'active': selectedGrade === grade.id }"
                  @click="$emit('update:selectedGrade', grade.id)"
                >
                  <div class="fs-1 fw-black mb-1" :class="grade.textColor">{{ grade.name }}</div>
                  <span class="badge bg-white text-dark border fs-8 fw-semibold">{{ grade.level }}</span>
                </div>
              </div>
            </div>
          </div>

          <button 
            class="btn btn-primary bg-gradient-primary w-100 py-3.5 fw-bold rounded-3 shadow-sm text-uppercase fs-7 tracking-wide mt-2"
            :disabled="!selectedGrade"
            @click="$emit('start-session')"
          >
            Iniciar Sesión de Práctica <i class="bi bi-play-fill ms-1 fs-6"></i>
          </button>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
defineProps({
  selectedGrade: { type: String, default: '5' }
});

defineEmits(['update:selectedGrade', 'start-session']);

const grades = [
  { id: '3', name: '3.º', level: 'Primaria', textColor: 'text-primary' },
  { id: '5', name: '5.º', level: 'Primaria', textColor: 'text-purple' },
  { id: '7', name: '7.º', level: 'Secundaria', textColor: 'text-warning' },
  { id: '9', name: '9.º', level: 'Secundaria', textColor: 'text-success' }
];
</script>