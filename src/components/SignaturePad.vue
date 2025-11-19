<template>
  <div class="signature-pad">
    <div class="header">
      <span>请在下方签名</span>
      <van-button type="primary" size="small" @click="clear">重签</van-button>
    </div>
    <canvas
      ref="canvas"
      @mousedown="startDrawing"
      @mousemove="draw"
      @mouseup="stopDrawing"
      @mouseleave="stopDrawing"
      @touchstart="startDrawing"
      @touchmove="draw"
      @touchend="stopDrawing"
    ></canvas>
    <div class="actions">
      <van-button type="default" @click="$emit('cancel')">取消</van-button>
      <van-button type="primary" @click="confirm">确认</van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const emit = defineEmits(['confirm', 'cancel'])

const canvas = ref<HTMLCanvasElement | null>(null)
let isDrawing = false
let ctx: CanvasRenderingContext2D | null = null

onMounted(() => {
  if (canvas.value) {
    canvas.value.width = window.innerWidth * 0.9
    canvas.value.height = 200
    ctx = canvas.value.getContext('2d')
    if (ctx) {
      ctx.strokeStyle = '#000'
      ctx.lineWidth = 2
      ctx.lineCap = 'round'
    }
  }
})

const startDrawing = (e: MouseEvent | TouchEvent) => {
  isDrawing = true
  const rect = canvas.value?.getBoundingClientRect()
  if (rect && ctx) {
    const x = (e instanceof MouseEvent ? e.clientX : e.touches[0].clientX) - rect.left
    const y = (e instanceof MouseEvent ? e.clientY : e.touches[0].clientY) - rect.top
    ctx.beginPath()
    ctx.moveTo(x, y)
  }
}

const draw = (e: MouseEvent | TouchEvent) => {
  if (!isDrawing || !ctx) return
  e.preventDefault()
  const rect = canvas.value?.getBoundingClientRect()
  if (rect) {
    const x = (e instanceof MouseEvent ? e.clientX : e.touches[0].clientX) - rect.left
    const y = (e instanceof MouseEvent ? e.clientY : e.touches[0].clientY) - rect.top
    ctx.lineTo(x, y)
    ctx.stroke()
  }
}

const stopDrawing = () => {
  isDrawing = false
}

const clear = () => {
  if (ctx && canvas.value) {
    ctx.clearRect(0, 0, canvas.value.width, canvas.value.height)
  }
}

const confirm = () => {
  if (canvas.value) {
    const signature = canvas.value.toDataURL('image/png')
    emit('confirm', signature)
  }
}
</script>

<style scoped>
.signature-pad {
  padding: 15px;
  background: #fff;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

canvas {
  display: block;
  width: 100%;
  height: 200px;
  border: 1px solid #ccc;
  background: #f9f9f9;
}

.actions {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
}

.actions button {
  width: 48%;
}
</style>