// 1 导入包
import { createWebHistory ,createRouter,createWebHashHistory } from "vue-router";

// 2 导入路由组件
import Articles from "../pages/Articles"
import MessageBoard from "../pages/MessageBoard"
import List from "../components/List"
import Grid from "../components/Grid"
import SingleArticle from "../components/SingleArticle"

// 3 制定路由规则
const routes = [
    {path:"/",redirect:"/messageboard"},
    {path:"/article/:id",name:"文章详情",component:SingleArticle},
    {path:"/articles",name:"热点文章",component:Articles,
    children:[
        {path:"/articles",redirect:"/articles/list"},
        {path:"list",name:"推荐好文",component:List},
        {path:"grid",name:"生态系统",component:Grid},

    ]},
    {path:"/messageboard",name:"留言板",component:MessageBoard}
]

// 4 使用工厂函数创建路由
const router = createRouter({
    linkActiveClass:"link-dark",
    history:createWebHashHistory(),
    routes:routes
})

//5 导出路由
export default router