// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import vant from 'vant'
import 'vant/lib/index.css'
import '@vant/touch-emulator' // 在桌面浏览器模拟移动端触摸事件
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(vant)
app.use(router)

app.mount('#app')