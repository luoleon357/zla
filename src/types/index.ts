// 家庭成员角色
export type MemberRole = 'adult_male' | 'adult_female' | 'child'

// 家庭成员
export interface FamilyMember {
  id: string
  name: string
  role: MemberRole
  avatar?: string
  allergies: string[]       // 过敏原
  dislikes: string[]        // 忌口/不爱吃
  childAge?: number         // 儿童年龄
  isPregnant?: boolean      // 是否孕期
  isBreastfeeding?: boolean // 是否哺乳期
}

// 菜谱标签
export type RecipeTag = 
  // 口味
  | 'spicy' | 'sour' | 'sweet' | 'salty' | 'bitter' | 'light'
  // 烹饪方式
  | 'stir_fry' | 'braise' | 'steam' | 'boil' | 'deep_fry' | 'cold' | 'roast'
  // 类型
  | 'quick' | 'hard' | 'soup' | 'staple' | 'vegetable' | 'meat' | 'seafood' | 'dessert'
  // 健康标签
  | 'blood_enriching' | 'warming' | 'muscle_building' | 'low_calorie' | 'appetizing'
  // 场合
  | 'breakfast' | 'lunch' | 'dinner' | 'snack'
  // 特殊
  | 'alcohol' | 'raw' | 'greasy' | 'fry'

// 营养信息
export interface Nutrition {
  calories: number      // 卡路里
  protein: number       // 蛋白质 g
  carbs: number         // 碳水 g
  fat: number           // 脂肪 g
  fiber?: number        // 纤维 g
}

// 视频来源
export interface VideoSource {
  platform: 'douyin' | 'bilibili' | 'xiaohongshu' | 'youtube'
  url: string
  title?: string
  cover?: string
}

// 制作步骤
export interface CookingStep {
  order: number
  description: string
  image?: string
  duration?: string  // 预计时间
}

// 菜谱
export interface Recipe {
  id: string
  name: string
  image?: string
  tags: RecipeTag[]
  ingredients: string[]       // 食材列表
  nutrition: Nutrition
  difficulty: 1 | 2 | 3 | 4 | 5  // 难度 1-5
  cookTime: number            // 烹饪时间（分钟）
  servings: number            // 份数
  videos: VideoSource[]
  steps: CookingStep[]
  tips?: string[]             // 小贴士
  childFriendly: boolean      // 儿童友好
  season?: ('spring' | 'summer' | 'autumn' | 'winter')[]  // 适合季节
}

// 心情类型
export type MoodType = 
  | 'happy'        // 开心
  | 'tired'        // 疲惫
  | 'no_appetite'  // 没胃口
  | 'craving_spicy' // 想吃辣
  | 'craving_sweet' // 想吃甜
  | 'comfort'      // 需要安慰
  | 'celebration'  // 庆祝

// 心情配置
export interface MoodConfig {
  type: MoodType
  emoji: string
  label: string
  preferredTags: RecipeTag[]
  excludeTags?: RecipeTag[]
}

// 生理周期阶段
export type CyclePhase = 'menstrual' | 'follicular' | 'ovulation' | 'luteal'

// 生理周期记录
export interface MenstrualCycle {
  id: string
  startDate: string       // 开始日期 YYYY-MM-DD
  cycleLength: number     // 周期长度（天）
  periodLength: number    // 经期长度（天）
}

// 推荐历史
export interface RecommendationHistory {
  date: string
  recipeIds: string[]
}

// 应用状态
export interface AppState {
  familyMembers: FamilyMember[]
  cycleRecords: MenstrualCycle[]
  recommendationHistory: RecommendationHistory[]
  favoriteRecipes: string[]
}
