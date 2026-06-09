<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import type { Recipe } from '../types'
import { getRecipeById } from '../utils/recommend'
import { loadFavorites } from '../utils/storage'

const router = useRouter()
const favorites = ref<string[]>([])
const recipes = ref<Recipe[]>([])

onMounted(() => {
  favorites.value = loadFavorites()
  recipes.value = favorites.value
    .map(id => getRecipeById(id))
    .filter(Boolean) as Recipe[]
})

function goToRecipe(id: string) {
  router.push(`/recipe/${id}`)
}
</script>

<template>
  <div class="page">
    <div class="page-title">我的收藏</div>

    <div v-if="recipes.length === 0" class="empty-state">
      <div class="empty-icon">⭐</div>
      <p>还没有收藏任何菜谱</p>
      <van-button type="primary" size="small" to="/">去看看推荐</van-button>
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
            <span>🔥 {{ recipe.difficulty }}级</span>
          </div>
        </div>
        <van-icon name="arrow" color="#969799" />
      </div>
    </div>
  </div>
</template>
