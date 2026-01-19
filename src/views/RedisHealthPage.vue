<template>
  <div class="page">
    <el-card class="card" shadow="never">
      <div slot="header">Redis 健康检查 - 测试接口</div>
      <el-button type="primary" size="small" @click="checkHealth">检查健康</el-button>
    </el-card>

    <el-card class="card" shadow="never">
      <div slot="header">最新响应</div>
      <el-input type="textarea" :rows="12" v-model="responseText" readonly />
    </el-card>
  </div>
</template>

<script>
import http from '../api/http';

export default {
  name: 'RedisHealthPage',
  data() {
    return {
      responseText: ''
    };
  },
  methods: {
    setResponse(payload) {
      this.responseText = JSON.stringify(payload, null, 2);
    },
    async checkHealth() {
      try {
        const resp = await http.get('/common/redis/health');
        this.setResponse(resp.data);
      } catch (error) {
        this.setResponse({ error: error.message });
      }
    }
  }
};
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card {
  border-radius: 6px;
}
</style>
