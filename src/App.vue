<template>
  <div class="d-flex flex-column flex-grow-1 min-vh-100">
    <!-- Navbar Institucional con Datos de Usuario y Botón Salir -->
    <Navbar :current-user="currentUser" @go-home="handleGoHome" @logout="handleLogout" />

    <main class="container my-4 my-lg-5 flex-grow-1 max-w-desktop">
      <!-- VISTA 0: Formulario de Autenticación (Login / Registro) -->
      <LoginModal v-if="!currentUser" @user-logged="onUserLogged" />

      <!-- VISTA 1: Selector de Grados Académicos -->
      <GradeSelector
        v-else-if="currentView === 'selection'"
        v-model:selectedGrade="selectedGrade"
        @start-session="startSession" />

      <!-- VISTA 2: Cuestionario -->
      <section v-else-if="currentView === 'quiz'" class="animate__animated animate__fadeIn">
        <!-- Encabezado del Reto -->
        <div class="card border-0 shadow-sm mb-3">
          <div class="card-body py-2 px-3 d-flex justify-content-between align-items-center">
            <button class="btn btn-outline-secondary btn-sm fs-8 border-0" @click="confirmExit">
              <i class="bi bi-arrow-left me-1"></i> Salir
            </button>
            <div class="badge bg-primary-subtle text-primary fw-bold fs-8">Grado {{ selectedGrade }}.º</div>
            <div class="fs-8 text-muted fw-bold">Pregunta {{ currentIndex + 1 }}/{{ questions.length }}</div>
          </div>
        </div>

        <!-- Tarjeta de la Pregunta y Opciones -->
        <div class="card border-0 shadow-sm mb-3">
          <div class="card-body p-4">
            <span class="badge bg-purple-subtle text-purple fw-bold fs-8 mb-2">{{ currentQuestion.area }}</span>
            <h2 class="h6 fw-bold text-dark mb-4">{{ currentQuestion.question }}</h2>

            <div class="d-grid gap-2">
              <button
                v-for="(opt, idx) in currentQuestion.options"
                :key="idx"
                class="btn btn-option text-start p-3 border rounded-3 d-flex align-items-center gap-3"
                :class="getOptionClass(idx)"
                :disabled="hasAnswered"
                @click="submitAnswer(idx)"
              >
                <span class="badge-letter font-monospace font-bold">{{ String.fromCharCode(65 + idx) }}</span>
                <span class="fs-7 font-medium text-dark flex-grow-1">{{ opt }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Panel de Retroalimentación Inmediata -->
        <FeedbackPanel
          v-if="hasAnswered"
          :is-correct="isCorrect"
          :explanation="currentQuestion.explanation"
          :is-last="currentIndex === questions.length - 1"
          @next-question="nextQuestion"
        />
      </section>

      <!-- VISTA 3: Reporte Diagnóstico Final con Gráficos por Materia -->
      <DiagnosticReport
        v-else-if="currentView === 'results'"
        :score="correctCount * 50"
        :accuracy="Math.round((correctCount / questions.length) * 100)"
        :correct-count="correctCount"
        :total-questions="questions.length"
        :user-answers="userAnswers"
        @go-home="currentView = 'selection'"
      />
    </main>

    <!-- Pie de Página Institucional -->
    <footer class="bg-dark text-white-50 py-3 text-center fs-8 border-top border-secondary-subtle">
      <div class="container">
        <p class="mb-0 font-medium">Saber Plus &copy; 2026 | Proyecto Integrador I</p>
        <small class="text-white-40">Ingeniería de Sistemas - Universidad Francisco de Paula Santander (Ocaña)</small>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import Swal from 'sweetalert2';
import Navbar from './components/Navbar.vue';
import LoginModal from './components/LoginModal.vue';
import GradeSelector from './components/GradeSelector.vue';
import FeedbackPanel from './components/FeedbackPanel.vue';
import DiagnosticReport from './components/DiagnosticReport.vue';
import { questionBank, getBalancedQuiz } from './data/questionBank';
import { authService } from './services/authService';

// Estado de usuario y vista actual
const currentUser = ref(null);
const currentView = ref('selection');
const selectedGrade = ref('5');

// Estado del cuestionario
const questions = ref([]);
const currentIndex = ref(0);
const hasAnswered = ref(false);
const selectedOption = ref(null);
const isCorrect = ref(false);
const correctCount = ref(0);
const userAnswers = ref([]);

// Cargar usuario persistido en localStorage al iniciar la app
onMounted(() => {
  currentUser.value = authService.getCurrentUser();
});

// Eventos de Autenticación
const onUserLogged = (user) => {
  currentUser.value = user;
  currentView.value = 'selection';
};

const handleLogout = () => {
  Swal.fire({
    title: '¿Cerrar sesión?',
    text: 'Tu progreso quedará guardado para tu próximo ingreso.',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#2563eb',
    cancelButtonColor: '#64748b',
    confirmButtonText: 'Sí, salir',
    cancelButtonText: 'Cancelar'
  }).then((res) => {
    if (res.isConfirmed) {
      authService.logout();
      currentUser.value = null;
      currentView.value = 'selection';
    }
  });
};

const handleGoHome = () => {
  if (currentUser.value) {
    currentView.value = 'selection';
  }
};

// Computada para obtener la pregunta actual basada en el arreglo de 10 preguntas
const currentQuestion = computed(() => questions.value[currentIndex.value] || {});

// Iniciar sesión de preguntas seleccionando exactamente 10 equilibradas
const startSession = () => {
  // Genera el cuestionario equilibrado de 10 preguntas (2 por área)
  questions.value = getBalancedQuiz(selectedGrade.value, questionBank);
  
  currentIndex.value = 0;
  correctCount.value = 0;
  hasAnswered.value = false;
  userAnswers.value = [];
  currentView.value = 'quiz';
};

// Validar respuesta del estudiante y registrar área
const submitAnswer = (idx) => {
  hasAnswered.value = true;
  selectedOption.value = idx;
  isCorrect.value = (idx === currentQuestion.value.correct);

  // Guardar en el historial de áreas para el gráfico final
  userAnswers.value.push({
    area: currentQuestion.value.area,
    isCorrect: isCorrect.value
  });

  if (isCorrect.value) {
    correctCount.value++;
    const updatedPoints = authService.updateUserPoints(50);
    currentUser.value.points = updatedPoints;

    Swal.fire({
      icon: 'success',
      title: '¡Acierto! (+50 pts)',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 1500
    });
  }
};

// Avanzar a la siguiente pregunta o mostrar el reporte
const nextQuestion = () => {
  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++;
    hasAnswered.value = false;
    selectedOption.value = null;
  } else {
    currentView.value = 'results';
  }
};

// Confirmar salida antes de terminar la ronda
const confirmExit = () => {
  Swal.fire({
    title: '¿Deseas salir?',
    text: 'Se perderá el avance no guardado de esta ronda.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#2563eb',
    cancelButtonColor: '#64748b',
    confirmButtonText: 'Sí, salir',
    cancelButtonText: 'Cancelar'
  }).then((res) => {
    if (res.isConfirmed) currentView.value = 'selection';
  });
};

// Estilos dinámicos para las opciones al responder
const getOptionClass = (idx) => {
  if (!hasAnswered.value) return '';
  if (idx === currentQuestion.value.correct) return 'btn-option-correct';
  if (idx === selectedOption.value && !isCorrect.value) return 'btn-option-incorrect';
  return '';
};
</script>