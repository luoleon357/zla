<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showSuccessToast } from 'vant'
import type { Recipe } from '../types'
import { getRecipeById } from '../utils/recommend'
import { loadFavorites, saveFavorites } from '../utils/storage'

const route = useRoute()
const router = useRouter()
const recipe = ref<Recipe | null>(null)
const favorites = ref<string[]>([])

const isFavorite = computed(() => {
  if (!recipe.value) return false
  return favorites.value.includes(recipe.value.id)
})

function toggleFavorite() {
  if (!recipe.value) return
  
  if (isFavorite.value) {
    favorites.value = favorites.value.filter(id => id !== recipe.value!.id)
    showSuccessToast('已取消收藏')
  } else {
    favorites.value.push(recipe.value.id)
    showSuccessToast('已添加收藏')
  }
  saveFavorites(favorites.value)
}

function openVideo(url: string) {
  window.open(url, '_blank')
}

function copyLink(url: string) {
  navigator.clipboard.writeText(url)
  showSuccessToast('链接已复制')
}

function getPlatformLabel(platform: string): string {
  const labels: Record<string, string> = {
    bilibili: 'B站',
    douyin: '抖音',
    xiaohongshu: '小红书',
    youtube: 'YouTube'
  }
  return labels[platform] || platform
}

function getPlatformClass(platform: string): string {
  return `platform-${platform}`
}

onMounted(() => {
  const id = route.params.id as string
  recipe.value = getRecipeById(id) || null
  favorites.value = loadFavorites()
})
</script>

<template>
  <div class="recipe-detail">
    <van-nav-bar
      :title="recipe?.name || '菜谱详情'"
      left-arrow
      @click-left="router.back()"
    >
      <template #right>
        <van-icon
          :name="isFavorite ? 'star' : 'star-o'"
          :color="isFavorite ? '#ff6b6b' : '#969799'"
          size="22"
          @click="toggleFavorite"
        />
      </template>
    </van-nav-bar>

    <div v-if="recipe" class="page">
      <!-- 基本信息 -->
      <div class="card">
        <div class="recipe-header">
          <h2 class="recipe-title">{{ recipe.name }}</h2>
          <div class="recipe-meta">
            <van-icon name="clock-o" /> {{ recipe.cookTime }}分钟
            <van-divider vertical />
            <van-icon name="fire-o" /> {{ recipe.difficulty }}级难度
            <van-divider vertical />
            {{ recipe.nutrition.calories }}卡路里
          </div>
          <div class="tag-list">
            <span v-for="tag in recipe.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
      </div>

      <!-- 营养信息 -->
      <div class="card">
        <div class="section-title">📊 营养成分</div>
        <div class="nutrition-bar">
          <div class="nutrition-item">
            <div class="nutrition-value">{{ recipe.nutrition.protein }}g</div>
            <div class="nutrition-label">蛋白质</div>
          </div>
          <div class="nutrition-item">
            <div class="nutrition-value">{{ recipe.nutrition.carbs }}g</div>
            <div class="nutrition-label">碳水</div>
          </div>
          <div class="nutrition-item">
            <div class="nutrition-value">{{ recipe.nutrition.fat }}g</div>
            <div class="nutrition-label">脂肪</div>
          </div>
          <div class="nutrition-item">
            <div class="nutrition-value">{{ recipe.nutrition.fiber || 0 }}g</div>
            <div class="nutrition-label">纤维</div>
          </div>
        </div>
      </div>

      <!-- 食材 -->
      <div class="card">
        <div class="section-title">🥗 食材清单</div>
        <div class="ingredients">
          <span
            v-for="ing in recipe.ingredients"
            :key="ing"
            class="ingredient-tag"
          >
            {{ ing }}
          </span>
        </div>
      </div>

      <!-- 制作步骤 -->
      <div class="card">
        <div class="section-title">📝 制作步骤</div>
        <div class="steps">
          <div v-for="step in recipe.steps" :key="step.order" class="step-item">
            <div class="step-number">{{ step.order }}</div>
            <div class="step-content">
              <div>{{ step.description }}</div>
              <div v-if="step.duration" class="step-duration">
                ⏱️ 预计 {{ step.duration }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 小贴士 -->
      <div v-if="recipe.tips?.length" class="card">
        <div class="section-title">💡 小贴士</div>
        <ul class="tips-list">
          <li v-for="(tip, index) in recipe.tips" :key="index">{{ tip }}</li>
        </ul>
      </div>

      <!-- 视频教程 -->
      <div v-if="recipe.videos?.length" class="card">
        <div class="section-title">🎬 视频教程</div>
        <div
          v-for="video in recipe.videos"
          :key="video.url"
          class="video-link"
          @click="openVideo(video.url)"
        >
          <span :class="['video-platform', getPlatformClass(video.platform)]">
            {{ getPlatformLabel(video.platform) }}
          </span>
          <span style="flex: 1">{{ video.title || '观看教程' }}</span>
          <van-icon name="arrow" />
        </div>
        <van-button
          v-for="video in recipe.videos"
          :key="'copy-' + video.url"
          size="small"
          style="margin-top: 8px; margin-right: 8px"
          @click="copyLink(video.url)"
        >
          复制{{ getPlatformLabel(video.platform) }}链接
        </van-button>
      </div>
    </div>

    <van-empty v-else description="菜谱不存在" />
  </div>
</template>

<style scoped>
.recipe-detail {
  min-height: 100vh;
  background: #f7f8fa;
}

.recipe-header {
  text-align: center;
}

.recipe-title {
  font-size: 22px;
  margin-bottom: 12px;
}

.recipe-meta {
  font-size: 14px;
  color: #969799;
  margin-bottom: 12px;
}

.ingredients {
  display: flex;
  flex-wrap: wrap;
}

.tips-list {
  padding-left: 20px;
  margin: 0;
}

.tips-list li {
  margin-bottom: 8px;
  color: #666;
}
</style>
