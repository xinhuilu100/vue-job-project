<template>
    <!-- 页面容器 -->
    <div class="container">
        <main>
            <!-- 文章内容 -->
            <div class="py-5 text-center">
                <img class="d-block mx-auto " src="../assets/img/logo.png">
                <p class="lead">
                    {{ article }}
                </p>
            </div>

            <!-- 留言列表 -->
            <div class="py-5">
                <Title>最新岗位</Title>
                <Comments v-bind:messageList="messageList.content" v-bind:avatar_male="avatar_male"
                    v-bind:avatar_female="avatar_female" v-on:parentSupport="support">
                </Comments>

            </div>

            <!-- 发表留言 -->
            <div class="col-md-12">
                <Title>发布岗位</Title>
                <form class="needs-validation">
                    <div class="row g-3">
                        <div class="col-12">
                            <label for="name" class="form-label">企业名称:</label>
                            <input type="text" class="form-control active" id="name" placeholder="请输入企业名称" required
                                v-model="message.name">
                        </div>

                        <div class="col-12">
                            <label for="email" class="form-label">邮箱:</label>
                            <input type="email" class="form-control" id="email" placeholder="name@email.com" required
                                v-model="message.email">
                        </div>

                        <div class="col-12">
                            <div>
                                <p class="form-label">规模:</p>
                                <div class="form-check">
                                    <input id="male" name="gender" type="radio" class="form-check-input" required
                                        value="1" v-model="message.gender">
                                    <label class="form-check-label" for="male">上市企业</label>
                                </div>
                                <div class="form-check">
                                    <input id="female" name="gender" type="radio" class="form-check-input" value="0"
                                        v-model="message.gender">
                                    <label class="form-check-label" for="female">非上市企业</label>
                                </div>
                            </div>
                        </div>

                        <div class="col-12 py-2">
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" role="switch" id="unnamed-switch"
                                    v-model="message.unnamed">
                                <label for="unnamed-switch">匿名发布</label>
                            </div>
                        </div>

                        <div class="col-12 py-2">
                            <label  class="form-label">预览:</label>
                            <input class="list-group-item list-group-item-action list-group-item-success form-control"
                                placeholder="企业,规模,邮箱" v-model="tip">
                        </div>

                        <div class="col-12">
                            <label class="form-label">岗位信息:</label>
                            <textarea class="form-control" name="" id="" cols="30" rows="5" placeholder="请输入招聘岗位信息和要求"
                                v-model="message.content">
                </textarea>
                        </div>

                        <div class="col-12 py-2">
                            <p :class="['list-group-item', 'list-group-item-action', promptSty]">
                                {{ promptMsg }}
                            </p>
                        </div>
                    </div>
                    <hr class="my-4">
                    <button class="w-100 btn btn-success btn-lg" type="submit" v-on:click.prevent="submit">确认发布</button>
                </form>
            </div>

        </main>
    </div>
</template>

<script setup>
import { reactive, ref, nextTick, getCurrentInstance, computed, watch } from 'vue'
import avatar_male from "../assets/img/male.png"
import avatar_female from "../assets/img/female.png"
import Comments from "../components/Comments.vue"
import Title from "../components/Title.vue"
const currentInstance = getCurrentInstance()
const { $axios } = currentInstance.appContext.config.globalProperties

const promptMsg = ref("")
const promptSty = ref("")
const article = ref("就业职通网主要面向高效应届毕业生，实现就业政策解读、招聘信息浏览、线上招聘直播、在线简历编写和投递等功能，以推动应届毕业生更充分、更高质量的就业。")
const message = reactive({
    id: "",
    email: "",
    name: "",
    content: "",
    gender: 0,
    support: 0,     //点赞数量
    has_sup: false, //点赞状态
    unnamed: false   //匿名状态
})
const messageList = reactive({
    content: []
})

//vue方法

getComments().then(result => {
    if (result.status == 200) {
        messageList.content = result.data
    }
})

// 点赞方法
function support(newData) {
    //数据传递给接口
    postSupportState(newData).then(postResult => {
        if (postResult.status == 200) {
            getSupportState(newData.data.id).then(getResult => {
                if (getResult.status == 200) {
                    messageList.content[newData.index] = getResult.data
                }
            })
        }
    })
}

// 提交方法
function submit() {
    if (message.name.trim() == "" || message.email.trim() == "" || message.content.trim() == "") {
        alert("信息输入不全，请输入完整信息！")
        return
    }

    let messageInfo = {
        id: Date.now(),
        email: message.email,
        name: message.name,
        content: message.content,
        gender: message.gender,
        support: 0,     //点赞数量
        has_sup: false, //点赞状态
        unnamed: message.unnamed  //匿名状态
    }
    postComments(messageInfo).then(postResult => {
        if (postResult.status == 201) {
            message.id = ""
            message.email = ""
            message.name = ""
            message.content = ""
            message.gender = 0
            message.support = 0
            message.has_sup = false
            message.unnamed = false
            getComments().then(getResult => {
                if (getResult.status == 200) {
                    messageList.content = getResult.data
                    nextTick(() => {
                        window.location.href = `#${messageInfo.id}`
                    })
                }
            })
        }
    })
}

//获取评论数据
function getComments() {
    return $axios.get("http://localhost:3000/messageList")
}

//上传评论数据
function postComments(data) {
    return $axios.post("http://localhost:3000/messageList", data)
}

//上传更新的点赞数据
function postSupportState(newData) {
    return $axios.put("http://localhost:3000/messageList/" + newData.data.id, newData.data)
}

//获取更新的点赞数据
function getSupportState(id) {
    return $axios.get("http://localhost:3000/messageList/" + id)
}


//计算属性
const tip = computed({
    get() {
        if (message.name == "" && message.email == "") return
        let gender = message.gender == 0 ? "女" : "男"
        let name = message.unnamed == true ? "匿名" : message.name
        return name + "," + gender + "," + message.email
    },
    set(val) {
        let arr = val.split(",")
        message.name = arr[0]
        message.gender = arr[1] == "女" ? "0" : "1"
        message.email = arr[2]
    }
})


//侦听器
watch(message, (newVal, oldVal) => {
    if (newVal.content.length <= 20) {
        promptMsg.value = "输入内容不少于20个字符"
        promptSty.value = "list-group-item-warning"
    }
    else if (newVal.content.length > 140) {
        promptMsg.value = "输入内容不超过140个字符"
        promptSty.value = "list-group-item-danger"
    }
    else {
        promptMsg.value = "您已输入" + newVal.content.length + "个字符"
        promptSty.value = "list-group-item-success"
    }

}, { immediate: true, deep: true })

</script>