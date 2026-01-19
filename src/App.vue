<template>
  <div id="app">
    <el-container class="app-shell">
      <el-aside width="220px" class="app-sidebar">
        <div class="app-brand">base-web</div>
        <el-menu :default-active="activeMenu" router class="app-menu">
          <el-menu-item index="/sample-items">示例条目管理</el-menu-item>
          <el-menu-item index="/redis-health">Redis 健康检查</el-menu-item>
        </el-menu>
      </el-aside>
      <el-container>
        <el-header class="app-header">后端控制台</el-header>
        <el-main class="app-main">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script>
export default {
  name: 'App',
  computed: {
    activeMenu() {
      return this.$route.path;
    }
  }
};
</script>

<style>
html,
body,
#app {
  height: 100%;
  margin: 0;
}

.app-shell {
  height: 100%;
  background: #f5f7fa;
}

.app-sidebar {
  background: #1f2933;
  color: #ffffff;
}

.app-brand {
  padding: 18px 16px;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.app-menu {
  border-right: none;
  background: transparent;
}

.app-menu .el-menu-item {
  color: #dce3e8;
}

.app-menu .el-menu-item.is-active {
  background: #0b1015;
  color: #ffffff;
}

.app-header {
  background: #ffffff;
  border-bottom: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  padding: 0 20px;
  font-weight: 600;
}

.app-main {
  padding: 20px;
}
</style>
