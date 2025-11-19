<template>
  <div class="login-container">
    <div class="login-header">
      <h2 class="title">调查员登录</h2>
      <p class="subtitle">湖北大别山自然保护区罗田片区社区基础信息调查</p>
    </div>
    <van-form @submit="onSubmit" class="login-form">
      <van-cell-group class="input-group">
        <van-field
          v-model="form.phone"
          label="账号"
          placeholder="请输入账号"
          type="text"
          required
          :rules="[
            { required: true, message: '请输入账号' },
            // { pattern: /^1[3-9]\d{9}$/, message: '账号格式错误' }
          ]"
          clearable
          left-icon="phone-o"
        />
        <van-field
          v-model="form.password"
          label="密码"
          placeholder="请输入密码"
          type="password"
          required
          :rules="[{ required: true, message: '请输入密码' }]"
          clearable
          left-icon="lock"
        />
      </van-cell-group>
      <div class="action-group">
        <van-button
          round
          block
          type="primary"
          native-type="submit"
          :loading="loading"
          class="login-button"
        >
          登录
        </van-button>
      </div>
    </van-form>
    <div class="footer-text">
      <p>如有问题，请联系管理员</p>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { showConfirmDialog } from 'vant'; // 仅导入需要的函数
import axios from 'axios';

interface LoginForm {
  phone: string;
  password: string;
}

export default defineComponent({
  setup() {
    const router = useRouter();
    const loading = ref(false);
    const form = reactive<LoginForm>({
      phone: '',
      password: ''
    });

    const onSubmit = async () => {
      loading.value = true;
      try {
        const response = await axios.post('http://127.0.0.1:8000/api/auth/login', {
          phone: form.phone.trim(),
          password: form.password.trim()
        }, {
          timeout: 10000, // 10秒超时
          headers: { 'Content-Type': 'application/json' }
        });

        const { data } = response;
        
        // 检查响应数据结构
        if (data?.success && data?.data?.phone) {
          localStorage.setItem('operator', JSON.stringify(data.data));
          
          await showConfirmDialog({
            message: `登录成功！\n欢迎：${data.data.phone}`,
            showCancelButton: false,
            confirmButtonText: '开始调查'
          });
          
          router.replace('/form');
        } else {
          throw new Error(data?.message || '服务器返回数据格式错误');
        }

      } catch (error: any) {
        console.error('登录错误详情:', error);
        
        let errorTitle = '登录失败';
        let errorMsg = '未知错误，请联系管理员';
        
        if (error.code === 'ECONNABORTED') {
          errorMsg = '网络连接超时，请检查网络后重试';
        } else if (error.response) {
          // 服务器返回了错误响应
          const { status, data } = error.response;
          
          switch (status) {
            case 400:
              errorMsg = data?.message || '请求参数错误';
              break;
            case 401:
              errorMsg = '账号或密码错误';
              break;
            case 403:
              errorMsg = '账号已被禁用，请联系管理员';
              break;
            case 404:
              errorMsg = '登录接口不存在，请联系管理员';
              break;
            case 500:
              errorMsg = `服务器内部错误：${data?.detail || data?.message || '未知错误'}`;
              break;
            default:
              errorMsg = `服务器错误(${status})：${data?.message || '未知错误'}`;
          }
        } else if (error.request) {
          // 请求已发出但没有收到响应
          errorMsg = '无法连接到服务器，请检查网络连接';
        } else {
          // 其他错误
          errorMsg = error.message || '登录请求异常';
        }
        
        await showConfirmDialog({
          title: errorTitle,
          message: errorMsg,
          showCancelButton: false,
          confirmButtonText: '我知道了'
        });
        
      } finally {
        loading.value = false;
      }
    };

    return { form, loading, onSubmit };
  }
});
</script>

<style scoped>
/* 保持原有样式不变 */
.login-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #e0f7e9 0%, #ffffff 100%);
  padding: 20px;
  box-sizing: border-box;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.title {
  font-size: 28px;
  font-weight: 600;
  color: #0da146;
  margin: 0;
  text-shadow: 1px 1px 3px rgba(13, 161, 70, 0.3);
}

.subtitle {
  font-size: 14px;
  color: #666;
  margin: 5px 0 0;
  font-style: italic;
}

.login-form {
  width: 100%;
  max-width: 400px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  padding: 20px;
  overflow: hidden;
}

.input-group {
  margin-bottom: 20px;
}

.van-field {
  margin-bottom: 15px;
  border-radius: 8px;
  background: #f9f9f9;
  transition: all 0.3s ease;
}

.van-field:focus-within {
  background: #f0f9f4;
  box-shadow: 0 0 5px rgba(13, 161, 70, 0.2);
}

.van-field__left-icon {
  color: #0da146;
  font-size: 18px;
}

.action-group {
  margin-top: 20px;
}

.login-button {
  background: linear-gradient(135deg, #0da146, #19d22f);
  border: none;
  font-size: 16px;
  font-weight: 500;
  padding: 12px;
  border-radius: 25px;
  transition: all 0.3s ease;
}

.login-button:hover:not(:disabled) {
  opacity: 0.9;
  transform: translateY(-2px);
}

.login-button:disabled {
  background: #b0bec5;
}

.footer-text {
  margin-top: 20px;
  text-align: center;
  color: #757575;
  font-size: 12px;
}

.footer-text p {
  margin: 0;
}

/* 响应式设计 */
@media (max-width: 375px) {
  .login-form {
    padding: 15px;
  }
  .title {
    font-size: 24px;
  }
  .login-button {
    font-size: 14px;
  }
}
</style>