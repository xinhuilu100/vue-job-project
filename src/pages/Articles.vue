<template>
    <div>
        <nav class="py-2 bg-light border-bottom">
            <div class="container d-flex flex-wrap">
                <ul class="nav me-auto">
                    <li class="nav-item">
                        <router-link to="/articles/list" class="nav-link link-secondary px-2 ">就业指导
                        </router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/articles/grid" class="nav-link link-secondary px-2">推荐企业
                        </router-link>
                    </li>
                </ul>
            </div>
        </nav>
        <router-view v-slot="{ Component }" :articleList="articleList.content">
            <transition enter-active-class="animate__animated animate__fadeInRight "
                leave-active-class="animate__animated animate__fadeOutLeft absolute">
                <component :is="Component" />
            </transition>
        </router-view>

    </div>
</template>
<script setup>
import { reactive,getCurrentInstance } from 'vue'
const currentInstance = getCurrentInstance()
const {$axios} = currentInstance.appContext.config.globalProperties
let articleList = reactive({
    content: []
})

function getArticle() {
    $axios.get('http://localhost:3000/articleList/')
    .then((response) => {
        if (response.status == 200) {
           articleList.content = response.data
        }
    })
}
getArticle()
</script>

<style>
.absolute {
    position: absolute;
}
</style>
