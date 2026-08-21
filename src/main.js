import { createApp } from 'vue'
import App from './App.vue'
import axios from 'axios'
import VueAxios from 'vue-axios'
import router from './router/index.js'
import 'animate.css'
import {createPinia} from 'pinia'
const app = createApp(App)
app.use(VueAxios,axios)
app.use(router)
app.use( createPinia() )
axios.interceptors.request.use( function(config){
    if(config.data){
        config.data.time = Date.now()
    }
    return config
},  function(err){
    console.error(err)
}  )
app.mount('#app')
//设计vue全局属性
app.config.globalProperties.$axios =  axios
