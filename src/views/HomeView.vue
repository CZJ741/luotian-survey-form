<template>
  <div class="home">
    <van-nav-bar title="社区基础信息调查" fixed />
    <div class="content">

      <van-button 
        type="primary" 
        block 
        round 
        @click="$router.push('/form')"
        class="start-btn"
      >
        开始填写调查表
      </van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.home {
  padding-top: 46px; // 导航栏高度
  padding-bottom: 20px;
}

.content {
  padding: 20px;
}

.start-btn {
  margin-top: 30px;
}
</style>