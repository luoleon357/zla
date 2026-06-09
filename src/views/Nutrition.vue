<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { analyzeWeeklyBalance } from '../utils/recommend'

const balance = ref({
  meat: 0,
  vegetable: 0,
  staple: 0,
  soup: 0,
  suggestion: ''
})

onMounted(() => {
  balance.value = analyzeWeeklyBalance()
})
</script>

<template>
  <div class="nutrition-page">
    <van-nav-bar title="营养分析" left-arrow @click-left="$router.back()" />

    <div class="page">
      <!-- 本周概览 -->
      <div class="card">
        <div class="section-title">📊 本周饮食概览</div>
        <van-grid :column-num="4" :border="false">
          <van-grid-item>
            <div class="stat-value">{{ balance.meat }}</div>
            <div class="stat-label">荤菜</div>
          </van-grid-item>
          <van-grid-item>
            <div class="stat-value">{{ balance.vegetable }}</div>
            <div class="stat-label">素菜</div>
          </van-grid-item>
          <van-grid-item>
            <div class="stat-value">{{ balance.staple }}</div>
            <div class="stat-label">主食</div>
          </van-grid-item>
          <van-grid-item>
            <div class="stat-value">{{ balance.soup }}</div>
            <div class="stat-label">汤品</div>
          </van-grid-item>
        </van-grid>
      </div>

      <!-- 建议卡片 -->
      <div class="card" style="background: linear-gradient(135deg, #fff5f5, #fff)">
        <div style="display: flex; align-items: center; gap: 12px">
          <span style="font-size: 32px">💡</span>
          <div>
            <div style="font-weight: 600; margin-bottom: 4px">饮食建议</div>
            <div style="font-size: 14px; color: #666">{{ balance.suggestion }}</div>
          </div>
        </div>
      </div>

      <!-- 健康提示 -->
      <div class="card">
        <div class="section-title">健康小贴士</div>
        <div class="tips">
          <div class="tip-item">
            <van-icon name="success" color="#4caf50" />
            <span>建议每日摄入蔬菜300-500克</span>
          </div>
          <div class="tip-item">
            <van-icon name="success" color="#4caf50" />
            <span>蛋白质每日约50-75克</span>
          </div>
          <div class="tip-item">
            <van-icon name="success" color="#4caf50" />
            <span>主食粗细搭配更健康</span>
          </div>
          <div class="tip-item">
            <van-icon name="success" color="#4caf50" />
            <span>每天至少喝8杯水</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nutrition-page {
  min-height: 100vh;
  background: #f7f8fa;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: #ff6b6b;
}

.stat-label {
  font-size: 12px;
  color: #969799;
  margin-top: 4px;
}

.tips {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tip-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}
</style>
