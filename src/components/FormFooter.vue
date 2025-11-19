<template>
  <!-- 这里至少要有一个HTML元素 -->
  <div class="form-header">{{ title }}</div>
</template>

<script>
export default {
  props: ['title']
}
</script>

<style>
.form-header {
  font-size: 18px;
}
</style>