import {defineStore} from 'pinia'
import state from './state.js'
import actions from './actions'
const store = defineStore('articles',{
    state,
    actions
})
export default store