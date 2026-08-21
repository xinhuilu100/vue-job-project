<template>
    <!-- 留言列表渲染 -->
    <div class="d-flex text-muted mb-3" v-for="(item, index) in messageList" v-bind:key="item.id" v-bind:id="item.id">
        <div class="border-bottom col-md-12">
            <img :src="item.gender == 0 ? avatar_female : avatar_male" alt="" width="24" height="24" class="img">
            <strong class="text-gray-dark" v-if="!item.unnamed">{{ item.name }}</strong>
            <strong v-else>匿名用户</strong>
            <p class="mt-3" v-html=" item.content "></p>
            <div class="message_sup">
                <!-- 渲染时间 -->
                <small> {{ parserTime(item.time) }} </small>
                <div :class="['support', { supportActived: item.has_sup }]" v-on:click="support(index)">
                    <!-- supportActived样式表示激活 -->
                    <img src="../assets/img/support.png" alt="">
                    <span>{{ item.support }}</span>
                </div>
            </div>
        </div>
    </div>
    <!-- 留言列表渲染结束 -->
</template>

<script setup>
import { defineProps , defineEmits, toRefs } from 'vue'
//接收父组件数据和方法
const props = defineProps({
    messageList:Array,
    avatar_female:String,
    avatar_male:String
})

const emits = defineEmits(['parentSupport'])

const {messageList,avatar_female,avatar_male} = toRefs(props)


//解析时间戳
function parserTime(time) {
    if (!time) {
        return
    }
    let date = new Date(time);
    let Y = date.getFullYear() + '年';
    let M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '月';
    let D = date.getDate() + '日';
    return Y + M + D
}

//点赞方法
function support(index) {
    let newData = {
        data: {
            id: messageList.value[index].id,
            email: messageList.value[index].email,
            name: messageList.value[index].name,
            content: messageList.value[index].content,
            gender: messageList.value[index].gender,
            support: messageList.value[index].support + 1,
            has_sup: true,
            unnamed: messageList.value[index].unnamed,
        },
        index: index
    }

    emits('parentSupport', newData)
}
</script>

<style>
/* 样式 */
.message_sup {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.support {
    cursor: pointer;
    display: flex;
    align-items: flex-start;
    height: 22px;
    overflow: hidden;
    margin: 10px;
}

.support span {
    margin-left: 5px;
}

.supportActived img {
    position: relative;
    top: -23px;
}
.img{
    position: relative;
    left: -4px;
    top: -2px;
}
</style>
