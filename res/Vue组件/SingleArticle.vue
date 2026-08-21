<template>
    <div class="container my-5">
        <div class="row p-4 pt-lg-5  pb-lg-5 align-items-center rounded-3 border shadow-lg">
            <div class="col-lg-12 p-3 p-lg-5 pt-lg-3">
                <h1 class="display-4 mb-4 fw-bold lh-1">
                    {{ articleInfo.title }}
                </h1>
                <p class="lead" style="line-height:1.8">
                    {{ articleInfo.content }}
                </p>
                <div class="d-grid gap-2 d-md-flex justify-content-end mb-4 mb-lg-3">
                    <button type="button" class="btn btn-success btn-lg px-4" v-on:click="back">返回</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            articleInfo: {
                title: "Vue生命周期",
                content: "本小节我们一起来了解一下 Vue 实例的生命周期。包括生命周期的几个阶段，以及各个阶段触发时机和作用。"
            }
        }
    }
}
</script>