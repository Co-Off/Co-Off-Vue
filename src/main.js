import './assets/main.css'
import './assets/formulario.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './plugins/axios'
import { useAuthStore } from '@/stores/auth'

const app = createApp(App)
app.use(createPinia())
app.use(router)

// Recupera a sessão guardada no navegador (se houver) antes de qualquer tela depender dela.
useAuthStore().init()

app.mount('#app')
