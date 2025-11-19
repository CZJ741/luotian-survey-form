<template>
  <van-config-provider :theme-vars="themeVars">
    <router-view />
  </van-config-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const themeVars = ref({
  // 可以在这里覆盖Vant的默认变量
  primaryColor: '#1989fa',
  buttonPrimaryBackground: '#1989fa',
})
</script>

<style lang="scss">
// 全局样式
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, 
    Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  background-color: #f7f8fa;
  color: #333;
  margin: 0;
  padding: 0;
}
</style>