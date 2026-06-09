<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import type { Recipe } from '../types'
import { searchRecipes, filterByPreferences, filterChildFriendly } from '../utils/recommend'
import { loadFamilyMembers } from '../utils/storage'

const router = useRouter()
const searchValue = ref('')
const results = ref<Recipe[]>([])
const searching = ref(false)

const familyMembers = loadFamilyMembers()
const hasChild = familyMembers.some(m => m.role === 'child')

function onSearch() {
  if (!searchValue.value.trim()) {
    results.value = []
    return
  }
  
  searching.value = true
  let found = searchRecipes(searchValue.value)
  
  // 应用家庭成员偏好过滤
  found = filterByPreferences(found, familyMembers)
  
  // 儿童友好过滤
  if (hasChild) {
    found = filterChildFriendly(found)
  }
  
  results.value = found
  searching.value = false
}

watch(searchValue, () => {
  onSearch()
})

function goToRecipe(id: string) {
  router.push(`/recipe/${id}`)
}
</script>

<template>
  <div class="page search-page">
    <div class="page-title">搜索菜谱</div>
    
    <van-search
      v-model="searchValue"
      show-action
      placeholder="搜索菜名、食材..."
      @search="onSearch"
    >
      <template #action>
        <div @click="onSearch">搜索</div>
      </template>
    </van-search>

    <div v-if="results.length > 0" class="results">
      <div class="result-count">找到 {{ results.length }} 个结果</div>
      
      <div
        v-for="recipe in results"
        :key="recipe.id"
        class="card recipe-card"
        @click="goToRecipe(recipe.id)"
      >
        <div class="recipe-info">
          <div class="recipe-name">{{ recipe.name }}</div>
          <div class="recipe-meta">
            <span>⏱️ {{ recipe.cookTime }}分钟</span>
            <span>🔥 {{ recipe.difficulty }}级</span>
          </div>
          <div class="tag-list">
            <span v-for="tag in recipe.tags.slice(0, 4)" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
        <van-icon name="arrow" color="#969799" />
      </div>
    </div>

    <div v-else-if="searchValue && !searching" class="empty-state">
      <div class="empty-icon">🔍</div>
      <p>没有找到相关菜谱</p>
    </div>

    <div v-else class="search-tips">
      <div class="section-title">热门搜索</div>
      <van-tag
        v-for="keyword in ['排骨', '鸡肉', '豆腐', '土豆', '番茄']"
        :key="keyword"
        size="large"
        style="margin: 4px"
        @click="searchValue = keyword"
      >
        {{ keyword }}
      </van-tag>
    </div>
  </div>
</template>

<style scoped>
.search-page {
  padding-top: 0;
}

.result-count {
  font-size: 14px;
  color: #969799;
  margin-bottom: 12px;
}

.search-tips {
  margin-top: 20px;
}
</style>
