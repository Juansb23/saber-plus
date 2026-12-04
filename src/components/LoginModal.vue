<template>
  <div class="row justify-content-center align-items-center py-4 my-2 my-lg-4 animate__animated animate__fadeIn">
    <div class="col-12 col-md-8 col-lg-5">
      <div class="card card-login-pro border-0 p-4 p-xl-5">
        
        <!-- Header del Formulario -->
        <div class="text-center mb-4">
          <div class="bg-primary-subtle text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-2" style="width: 60px; height: 60px;">
            <i class="bi bi-person-badge-fill fs-2"></i>
          </div>
          <h2 class="h4 fw-bold text-dark mb-1">Bienvenido a Saber Plus</h2>
          <p class="fs-7 text-muted">Ingresa tus credenciales para guardar tu progreso académico</p>
        </div>

        <!-- Selector de Modo (Login / Registro) -->
        <div class="btn-group w-100 mb-4 p-1 bg-light rounded-3" role="group">
          <button 
            type="button" 
            class="btn btn-sm py-2 fw-bold transition-all rounded-2"
            :class="isRegisterMode ? 'btn-white text-muted' : 'btn-primary shadow-sm'"
            @click="isRegisterMode = false"
          >
            Iniciar Sesión
          </button>
          <button 
            type="button" 
            class="btn btn-sm py-2 fw-bold transition-all rounded-2"
            :class="isRegisterMode ? 'btn-primary shadow-sm' : 'btn-white text-muted'"
            @click="isRegisterMode = true"
          >
            Registrarse
          </button>
        </div>

        <!-- Formulario -->
        <form @submit.prevent="handleSubmit">
          <!-- Campo Nombre (solo en registro) -->
          <div v-if="isRegisterMode" class="mb-3">
            <label class="form-label fs-8 fw-bold text-uppercase text-secondary">Nombre Completo</label>
            <div class="input-group">
              <span class="input-group-text bg-light border-end-0"><i class="bi bi-person text-muted"></i></span>
              <input v-model="form.name" type="text" class="form-control border-start-0 fs-7" placeholder="Ej. Carlos Pérez" required />
            </div>
          </div>

          <!-- Campo Email -->
          <div class="mb-3">
            <label class="form-label fs-8 fw-bold text-uppercase text-secondary">Correo Electrónico</label>
            <div class="input-group">
              <span class="input-group-text bg-light border-end-0"><i class="bi bi-envelope text-muted"></i></span>
              <input v-model="form.email" type="email" class="form-control border-start-0 fs-7" placeholder="estudiante@ejemplo.com" required />
            </div>
          </div>

          <!-- Campo Contraseña -->
          <div class="mb-4">
            <label class="form-label fs-8 fw-bold text-uppercase text-secondary">Contraseña</label>
            <div class="input-group">
              <span class="input-group-text bg-light border-end-0"><i class="bi bi-lock text-muted"></i></span>
              <input v-model="form.password" type="password" class="form-control border-start-0 fs-7" placeholder="••••••••" required />
            </div>
          </div>

          <button type="submit" class="btn btn-primary bg-gradient-primary w-100 py-3 fw-bold rounded-3 text-uppercase fs-7 shadow-sm">
            {{ isRegisterMode ? 'Crear Cuenta e Ingresar' : 'Entrar a la Plataforma' }}
            <i class="bi bi-arrow-right ms-1"></i>
          </button>
        </form>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import Swal from 'sweetalert2';
import { authService } from '../services/authService';

const emit = defineEmits(['user-logged']);

const isRegisterMode = ref(false);
const form = reactive({
  name: '',
  email: '',
  password: ''
});

const handleSubmit = () => {
  try {
    let user;
    if (isRegisterMode.value) {
      if (!form.name.trim()) {
        Swal.fire({ icon: 'warning', title: 'Campo requerido', text: 'Ingresa tu nombre completo.' });
        return;
      }
      user = authService.register(form.name, form.email, form.password);
      Swal.fire({ icon: 'success', title: '¡Cuenta creada!', text: `Bienvenido(a), ${user.name}.`, timer: 1500, showConfirmButton: false });
    } else {
      user = authService.login(form.email, form.password);
      Swal.fire({ icon: 'success', title: '¡Hola de nuevo!', text: `Sesión iniciada como ${user.name}.`, timer: 1500, showConfirmButton: false });
    }
    emit('user-logged', user);
  } catch (error) {
    Swal.fire({ icon: 'error', title: 'Error de acceso', text: error.message, confirmButtonColor: '#2563eb' });
  }
};
</script>