import {createApp} from 'vue'
import './style.css'
import App from './App.vue'
import router from './router' // 1. 导入我们创建的 router
import 'vuetify/styles'
import {createVuetify} from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css' // 引入图标库 CSS

// 2. 创建 Vuetify 实例
const vuetify = createVuetify({
    components,
    directives,
})

createApp(App).use(vuetify).use(router).mount('#app')
