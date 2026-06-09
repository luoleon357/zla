import type { Recipe, FamilyMember, MoodType, CyclePhase } from '../types'
import { recipes, moodConfigs, cyclePhaseNutrition } from '../data/recipes'
import { loadRecommendationHistory, loadFamilyMembers } from './storage'
import { calculateCyclePhase } from './cycle'

// 获取最近N天推荐的菜谱ID
function getRecentRecommendedIds(days: number = 5): Set<string> {
  const history = loadRecommendationHistory()
  const recentIds = new Set<string>()
  const today = new Date()
  
  for (let i = 1; i <= days; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    const record = history.find(h => h.date === dateStr)
    if (record) {
      record.recipeIds.forEach(id => recentIds.add(id))
    }
  }
  
  return recentIds
}

// 过滤儿童不友好的菜谱
export function filterChildFriendly(recipeList: Recipe[]): Recipe[] {
  return recipeList.filter(recipe => recipe.childFriendly)
}

// 根据过敏原和忌口过滤
export function filterByPreferences(recipeList: Recipe[], members: FamilyMember[]): Recipe[] {
  const allAllergies = members.flatMap(m => m.allergies)
  const allDislikes = members.flatMap(m => m.dislikes)
  const hasChild = members.some(m => m.role === 'child')
  
  return recipeList.filter(recipe => {
    // 检查过敏原
    const hasAllergen = recipe.ingredients.some(ing => 
      allAllergies.some(allergy => 
        ing.toLowerCase().includes(allergy.toLowerCase())
      )
    )
    if (hasAllergen) return false
    
    // 检查忌口
    const hasDislike = recipe.ingredients.some(ing =>
      allDislikes.some(dislike =>
        ing.toLowerCase().includes(dislike.toLowerCase())
      )
    )
    if (hasDislike) return false
    
    // 儿童过滤
    if (hasChild && !recipe.childFriendly) return false
    
    return true
  })
}

// 根据心情筛选菜谱
export function filterByMood(recipeList: Recipe[], mood: MoodType): Recipe[] {
  const config = moodConfigs[mood]
  if (!config) return recipeList
  
  // 先排除不想要的
  let filtered = recipeList
  if (config.excludeTags.length > 0) {
    filtered = filtered.filter(recipe =>
      !recipe.tags.some(tag => config.excludeTags.includes(tag))
    )
  }
  
  // 优先选择符合心情的
  const preferred = filtered.filter(recipe =>
    recipe.tags.some(tag => config.preferredTags.includes(tag))
  )
  
  return preferred.length > 0 ? preferred : filtered
}

// 根据周期阶段筛选菜谱
export function filterByCyclePhase(recipeList: Recipe[], phase: CyclePhase): Recipe[] {
  const config = cyclePhaseNutrition[phase]
  
  // 排除不宜的
  let filtered = recipeList.filter(recipe =>
    !recipe.tags.some(tag => config.excludeTags.includes(tag))
  )
  
  // 优先选择推荐的
  const preferred = filtered.filter(recipe =>
    recipe.tags.some(tag => config.preferredTags.includes(tag))
  )
  
  return preferred.length > 0 ? preferred : filtered
}

// 主推荐算法
export function getDailyRecommendations(
  mood?: MoodType,
  count: number = 6
): Recipe[] {
  let candidates = [...recipes]
  
  // 1. 获取家庭成员并过滤
  const members = loadFamilyMembers()
  candidates = filterByPreferences(candidates, members)
  
  // 2. 如果有儿童，过滤儿童不友好菜谱
  const hasChild = members.some(m => m.role === 'child')
  if (hasChild) {
    candidates = filterChildFriendly(candidates)
  }
  
  // 3. 检查是否有女性成员需要周期关怀
  const hasFemale = members.some(m => m.role === 'adult_female')
  if (hasFemale) {
    const { phase } = calculateCyclePhase()
    candidates = filterByCyclePhase(candidates, phase)
  }
  
  // 4. 根据心情筛选 - 这是关键，必须在随机之前
  if (mood) {
    candidates = filterByMood(candidates, mood)
  }
  
  // 5. 排除最近推荐过的
  const recentIds = getRecentRecommendedIds(5)
  let available = candidates.filter(r => !recentIds.has(r.id))
  
  // 如果排除后不够，使用全部候选
  if (available.length < count) {
    available = candidates
  }
  
  // 6. 随机打乱（每次调用都不同，不使用日期种子）
  const shuffled = available.sort(() => Math.random() - 0.5)
  
  return shuffled.slice(0, count)
}

// 搜索菜谱
export function searchRecipes(query: string): Recipe[] {
  const lowerQuery = query.toLowerCase()
  return recipes.filter(recipe => 
    recipe.name.toLowerCase().includes(lowerQuery) ||
    recipe.ingredients.some(ing => ing.toLowerCase().includes(lowerQuery)) ||
    recipe.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  )
}

// 根据ID获取菜谱
export function getRecipeById(id: string): Recipe | undefined {
  return recipes.find(r => r.id === id)
}

// 计算营养均衡
export function calculateNutritionBalance(recipeIds: string[]): {
  protein: number
  carbs: number
  fat: number
  fiber: number
  calories: number
} {
  const selectedRecipes = recipeIds.map(id => getRecipeById(id)).filter(Boolean) as Recipe[]
  
  return selectedRecipes.reduce((acc, recipe) => ({
    protein: acc.protein + recipe.nutrition.protein,
    carbs: acc.carbs + recipe.nutrition.carbs,
    fat: acc.fat + recipe.nutrition.fat,
    fiber: acc.fiber + (recipe.nutrition.fiber || 0),
    calories: acc.calories + recipe.nutrition.calories
  }), { protein: 0, carbs: 0, fat: 0, fiber: 0, calories: 0 })
}

// 分析一周营养均衡
export function analyzeWeeklyBalance(): {
  meat: number
  vegetable: number
  staple: number
  soup: number
  suggestion: string
} {
  const history = loadRecommendationHistory()
  const lastWeek = history.slice(-7)
  
  let meat = 0, vegetable = 0, staple = 0, soup = 0
  
  lastWeek.forEach(day => {
    day.recipeIds.forEach(id => {
      const recipe = getRecipeById(id)
      if (recipe) {
        if (recipe.tags.includes('meat') || recipe.tags.includes('seafood')) meat++
        if (recipe.tags.includes('vegetable')) vegetable++
        if (recipe.tags.includes('staple')) staple++
        if (recipe.tags.includes('soup')) soup++
      }
    })
  })
  
  let suggestion = '本周饮食均衡，继续保持！'
  if (meat > vegetable * 2) suggestion = '肉类偏多，建议增加蔬菜摄入'
  else if (vegetable > meat * 2) suggestion = '蔬菜偏多，可以适当增加蛋白质'
  else if (staple < 3) suggestion = '主食偏少，注意碳水补充'
  
  return { meat, vegetable, staple, soup, suggestion }
}
