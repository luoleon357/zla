<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Recipe, MoodType } from '../types'
import { getDailyRecommendations } from '../utils/recommend'
import { moodConfigs } from '../data/recipes'
import { loadFamilyMembers } from '../utils/storage'
import { calculateCyclePhase, formatPhaseDisplay } from '../utils/cycle'

const router = useRouter()
const recipes = ref<Recipe[]>([])
const selectedMood = ref<MoodType | null>(null)
const familyMembers = ref(loadFamilyMembers())
const showMoodSelector = ref(true)

const hasFemale = computed(() => familyMembers.value.some(m => m.role === 'adult_female'))
const currentPhase = computed(() => {
  if (!hasFemale.value) return null
  return calculateCyclePhase()
})

const phaseDisplay = computed(() => {
  if (!currentPhase.value) return null
  return formatPhaseDisplay(currentPhase.value.phase)
})

const moods = Object.values(moodConfigs)

function selectMood(mood: MoodType) {
  selectedMood.value = selectedMood.value === mood ? null : mood
  loadRecommendations()
}

function loadRecommendations() {
  recipes.value = getDailyRecommendations(selectedMood.value || undefined, 6)
}

function goToRecipe(id: string) {
  router.push(`/recipe/${id}`)
}

function goToSettings() {
  router.push('/settings')
}

onMounted(() => {
  loadRecommendations()
})
</script>

<template>
  <div class="home">
    <!-- Header -->
    <div class="header">
      <div class="header-title">今天吃啥</div>
      <div class="header-subtitle">Dear炮哥&宇哥的家庭点菜助手</div>
    </div>

    <div class="page">
      <!-- 周期提示 -->
      <div v-if="phaseDisplay" class="cycle-indicator" @click="router.push('/cycle')">
        <span class="cycle-dot" :style="{ background: phaseDisplay.color }"></span>
        <span>{{ phaseDisplay.emoji }} {{ phaseDisplay.label }}期 · 点击查看推荐</span>
      </div>

      <!-- 心情选择 -->
      <div v-if="showMoodSelector" class="mood-section">
        <div class="section-title">
          <span>今天心情如何？</span>
        </div>
        <div class="mood-grid">
          <div
            v-for="mood in moods"
            :key="mood.type"
            class="mood-item"
            :class="{ active: selectedMood === mood.type }"
            @click="selectMood(mood.type as MoodType)"
          >
            <span class="mood-emoji">{{ mood.emoji }}</span>
            <span class="mood-label">{{ mood.label }}</span>
          </div>
        </div>
      </div>

      <!-- 推荐列表 -->
      <div class="recommend-section">
        <div class="section-title">
          <span>{{ selectedMood ? '为您推荐' : '今日推荐' }}</span>
          <van-icon name="replay" @click="loadRecommendations" />
        </div>

        <div v-if="recipes.length === 0" class="empty-state">
          <div class="empty-icon">🍽️</div>
          <p>暂无推荐，请先添加家庭成员信息</p>
          <van-button type="primary" size="small" @click="goToSettings">去设置</van-button>
        </div>

        <div v-else class="recipe-list">
          <div
            v-for="recipe in recipes"
            :key="recipe.id"
            class="card recipe-card"
            @click="goToRecipe(recipe.id)"
          >
            <div class="recipe-info">
              <div class="recipe-name">{{ recipe.name }}</div>
              <div class="recipe-meta">
                <span>⏱️ {{ recipe.cookTime }}分钟</span>
                <span>🔥 {{ recipe.difficulty }}级难度</span>
                <span>{{ recipe.nutrition.calories }}卡</span>
              </div>
              <div class="tag-list">
                <span v-for="tag in recipe.tags.slice(0, 3)" :key="tag" class="tag">
                  {{ tag }}
                </span>
                <span v-if="recipe.childFriendly" class="tag" style="background: #e8f5e9; color: #4caf50;">
                  👶 儿童友好
                </span>
              </div>
            </div>
            <van-icon name="arrow" color="#969799" />
          </div>
        </div>
      </div>

      <!-- 快捷入口 -->
      <div class="quick-actions">
        <van-grid :column-num="3" :border="false">
          <van-grid-item icon="user-o" text="家庭成员" to="/family" />
          <van-grid-item icon="chart-trending-o" text="营养分析" to="/nutrition" />
          <van-grid-item icon="star-o" text="我的收藏" to="/favorites" />
        </van-grid>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home {
  min-height: 100vh;
  background: #f7f8fa;
}

.mood-section {
  margin-bottom: 20px;
}

.recommend-section {
  margin-bottom: 20px;
}

.quick-actions {
  margin-top: 20px;
}

.section-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
