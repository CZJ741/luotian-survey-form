<!-- src/views/SuccessView.vue -->
<template>
  <div class="success">
    <van-nav-bar title="提交成功" fixed />
    <div class="content">
      <van-icon name="checked" size="80px" color="#07c160" />
      <h2>提交成功</h2>
      <p>感谢您的参与</p>
      <van-button 
        type="primary" 
        block 
        round 
        @click="$router.push('/form')"
        class="back-btn"
      >
        再填一份（需手动刷新）
      </van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.success {
  padding-top: 46px;
  text-align: center;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: #f7f8fa;
}

.content {
  padding: 40px 20px;
  
  h2 {
    margin: 20px 0 10px;
    font-size: 24px;
    color: #333;
  }
  
  p {
    color: #666;
    margin-bottom: 30px;
  }
}

.back-btn {
  margin-top: 20px;
}
</style>