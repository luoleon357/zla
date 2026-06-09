<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { showSuccessToast } from 'vant'
import type { MenstrualCycle, CyclePhase } from '../types'
import { loadCycleRecords, saveCycleRecords } from '../utils/storage'
import { calculateCyclePhase, formatPhaseDisplay } from '../utils/cycle'
import { cyclePhaseNutrition } from '../data/recipes'

const records = ref<MenstrualCycle[]>([])
const showAddModal = ref(false)
const newRecord = ref<Partial<MenstrualCycle>>({
  startDate: '',
  cycleLength: 28,
  periodLength: 5
})

const currentPhase = computed(() => calculateCyclePhase())
const phaseDisplay = computed(() => formatPhaseDisplay(currentPhase.value.phase))

const phaseConfig = computed(() => cyclePhaseNutrition[currentPhase.value.phase])

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return `${date.getMonth() + 1}月${date.getDate()}日`
}

function addRecord() {
  if (!newRecord.value.startDate) return

  const record: MenstrualCycle = {
    id: Date.now().toString(),
    startDate: newRecord.value.startDate,
    cycleLength: newRecord.value.cycleLength || 28,
    periodLength: newRecord.value.periodLength || 5
  }

  records.value.unshift(record)
  saveCycleRecords(records.value)
  showAddModal.value = false
  showSuccessToast('记录已保存')
}

function deleteRecord(id: string) {
  records.value = records.value.filter(r => r.id !== id)
  saveCycleRecords(records.value)
}

onMounted(() => {
  records.value = loadCycleRecords()
})
</script>

<template>
  <div class="cycle-page">
    <van-nav-bar title="周期管理" left-arrow @click-left="$router.back()" />

    <div class="page">
      <!-- 当前状态 -->
      <div class="card" :style="{ borderColor: phaseDisplay.color, borderWidth: '2px' }">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px">
          <span style="font-size: 32px">{{ phaseDisplay.emoji }}</span>
          <div>
            <div style="font-size: 18px; font-weight: 600">当前：{{ phaseDisplay.label }}期</div>
            <div style="font-size: 14px; color: #969799">
              周期第 {{ currentPhase.dayInCycle }} 天
            </div>
          </div>
        </div>
        <div style="background: #f7f8fa; padding: 12px; border-radius: 8px">
          <div style="font-weight: 500; margin-bottom: 4px">饮食建议</div>
          <div style="font-size: 14px; color: #666">{{ phaseConfig?.tips }}</div>
        </div>
      </div>

      <!-- 阶段说明 -->
      <div class="card">
        <div class="section-title">周期阶段说明</div>
        <div class="phase-list">
          <div v-for="(config, phase) in cyclePhaseNutrition" :key="phase" class="phase-item">
            <div class="phase-header">
              <span class="phase-emoji">{{ formatPhaseDisplay(phase as CyclePhase).emoji }}</span>
              <span class="phase-label">{{ config.label }}</span>
            </div>
            <div class="phase-tip">{{ config.tips }}</div>
          </div>
        </div>
      </div>

      <!-- 记录列表 -->
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px">
          <div class="section-title" style="margin-bottom: 0">历史记录</div>
          <van-button size="small" type="primary" @click="showAddModal = true">
            + 记录
          </van-button>
        </div>

        <div v-if="records.length === 0" class="empty-state">
          <p>还没有记录</p>
        </div>

        <div v-else>
          <van-cell
            v-for="record in records.slice(0, 10)"
            :key="record.id"
            :title="formatDate(record.startDate)"
            :label="`周期 ${record.cycleLength} 天 · 经期 ${record.periodLength} 天`"
          >
            <template #right-icon>
              <van-icon name="delete-o" @click="deleteRecord(record.id)" />
            </template>
          </van-cell>
        </div>
      </div>

      <!-- 隐私提示 -->
      <div style="text-align: center; padding: 16px; color: #969799; font-size: 12px">
        🔒 所有数据仅存储在本地设备，不会上传到服务器
      </div>
    </div>

    <!-- 添加记录弹窗 -->
    <van-popup v-model:show="showAddModal" position="bottom" round style="height: 50%">
      <div class="modal-content">
        <div class="section-title">记录月经开始日期</div>
        <van-cell-group inset>
          <van-field v-model="newRecord.startDate" type="date" label="开始日期" />
          <van-field
            v-model.number="newRecord.cycleLength"
            type="number"
            label="周期长度"
            placeholder="通常28天"
          >
            <template #extra>天</template>
          </van-field>
          <van-field
            v-model.number="newRecord.periodLength"
            type="number"
            label="经期长度"
            placeholder="通常5天"
          >
            <template #extra>天</template>
          </van-field>
        </van-cell-group>
        <div style="padding: 16px">
          <van-button type="primary" block @click="addRecord">保存</van-button>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<style scoped>
.cycle-page {
  min-height: 100vh;
  background: #f7f8fa;
}

.modal-content {
  padding: 16px;
  padding-top: 24px;
}

.phase-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.phase-item {
  padding: 12px;
  background: #f7f8fa;
  border-radius: 8px;
}

.phase-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.phase-emoji {
  font-size: 20px;
}

.phase-label {
  font-weight: 500;
}

.phase-tip {
  font-size: 12px;
  color: #666;
}
</style>
