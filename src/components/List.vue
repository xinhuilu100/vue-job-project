<template>
    <div>
        <div class="list-group ps-5 pe-5 pt-5 pb-5">
            <!-- 文章列表 -->
            <div class="list-group-item list-group-item-action d-flex gap-3 py-3" style="cursor:pointer"
                v-for="(item, index) in articleList" :key="item.id" v-on:click="goArticle(item)">
                <img src="../assets/img/message.png" alt="twbs" width="32" height="32"
                    class="rounded-circle flex-shrink-0">
                <div class="d-flex gap-2 w-100 justify-content-between">
                    <div>
                        <h6 class="mb-0">{{ item.title }}</h6>
                        <p class="mb-0 opacity-75">{{ item.introduce }}</p>
                    </div>
                    <small class="opacity-50 text-nowrap">{{ item.author }}
                    </small>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { defineProps, toRefs } from 'vue'
import { useRouter } from 'vue-router'
import useStore from '../store/index.js'
const store = useStore()
const router = useRouter()
const props = defineProps({
    articleList: Array
})
const {articleList} = toRefs(props)
function goArticle(item) {
    store.store(item)
    router.push("/article/" + item.id)
}
</script>

