<template>
    <div class="container my-5">
        <div class="row p-4 pt-lg-5  pb-lg-5 align-items-center rounded-3 border shadow-lg">
            <div class="col-lg-12 p-3 p-lg-5 pt-lg-3">
                <h1 class="display-4 mb-4 fw-bold lh-1">
                    {{ articleInfo.data.title }}
                </h1>

                <div class="bg-light p-2 pt-4 mt-4 mb-4 rounded" v-if="introduce">
                    <p class="d-flex justify-content-between">
                        <small>{{ introduce }}</small>
                        <small style="min-width: 150px; text-align: right;">{{ author }}</small>
                    </p>
                </div>
                
                <p class="lead" style="line-height:1.8">
                    {{ articleInfo.data.content }}
                </p>
                <div class="d-grid gap-2 d-md-flex justify-content-end mb-4 mb-lg-3">
                    <button type="button" class="btn btn-success btn-lg px-4" v-on:click="back">返回</button>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { reactive,getCurrentInstance } from 'vue'
import { useRouter } from 'vue-router'
import useStore from '../store/index.js'
import { storeToRefs } from 'pinia'
const store = useStore()
const {author,introduce} = storeToRefs(store)
const currentInstance = getCurrentInstance()
const { $axios } = currentInstance.appContext.config.globalProperties
const router = useRouter()
const articleInfo = reactive({
    data: {}
})
function back() {
    router.go(-1)
}

function getArticle() {
    $axios.get('http://localhost:3000/article/' + router.currentRoute.value.params.id)
    .then((response) => {
        if (response.status == 200) {
            articleInfo.data = response.data
        }
    })
}

getArticle()
</script>