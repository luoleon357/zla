<script setup lang="ts">
import { loadFamilyMembers } from '../utils/storage'
import { ref, onMounted } from 'vue'
const memberCount = ref(0)

onMounted(() => {
  const members = loadFamilyMembers()
  memberCount.value = members.length
})
</script>

<template>
  <div class="page">
    <div class="page-title">设置</div>

    <van-cell-group inset>
      <van-cell title="家庭成员" :value="`${memberCount} 人`" to="/family" is-link>
        <template #icon>
          <van-icon name="user-o" style="margin-right: 8px" />
        </template>
      </van-cell>
      
      <van-cell title="周期管理" to="/cycle" is-link>
        <template #icon>
          <van-icon name="calendar-o" style="margin-right: 8px" />
        </template>
      </van-cell>
      
      <van-cell title="营养分析" to="/nutrition" is-link>
        <template #icon>
          <van-icon name="chart-trending-o" style="margin-right: 8px" />
        </template>
      </van-cell>
      
      <van-cell title="我的收藏" to="/favorites" is-link>
        <template #icon>
          <van-icon name="star-o" style="margin-right: 8px" />
        </template>
      </van-cell>
    </van-cell-group>

    <div style="margin-top: 20px">
      <van-cell-group inset title="关于">
        <van-cell title="应用名称" value="今天吃啥" />
        <van-cell title="版本" value="1.0.0" />
        <van-cell title="开发" value="Dear炮哥&宇哥" />
      </van-cell-group>
    </div>

    <div style="margin-top: 20px">
      <van-cell-group inset title="数据管理">
        <van-cell title="导出数据" is-link @click="() => {}" />
        <van-cell title="导入数据" is-link @click="() => {}" />
      </van-cell-group>
    </div>
  </div>
</template>
