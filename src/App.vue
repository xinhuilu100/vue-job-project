<template>
  <div>
    <!-- 导航栏 -->
    <header class="d-flex flex-wrap align-items-center justify-content-center py-3  border-bottom">
      <ul class="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
        <li>
          <router-link to="/messageboard" class="nav-link px-2 link-secondary">热门招聘</router-link>
        </li>
        <li>
          <router-link to="/articles" class="nav-link px-2 link-secondary">就业服务</router-link>
        </li>
      </ul>
    </header>

    <!-- 路由视图 -->
    <router-view></router-view>

    <!-- 底部栏 -->
    <footer class="py-5 text-muted text-center text-small">
      <p>© 2020-2032</p>
    </footer>
  </div>
</template>

<script>
  export default {}
</script>

<style>
  @import "./assets/css/bootstrap.css"
</style>

