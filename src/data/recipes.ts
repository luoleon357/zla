import type { Recipe, RecipeTag } from '../types'

// 预设菜谱数据 - 使用真实视频链接
export const recipes: Recipe[] = [
  {
    id: '1',
    name: '番茄炒蛋',
    tags: ['quick', 'stir_fry', 'vegetable', 'light'],
    ingredients: ['番茄', '鸡蛋', '葱', '盐', '糖'],
    nutrition: { calories: 180, protein: 8, carbs: 10, fat: 12 },
    difficulty: 1,
    cookTime: 10,
    servings: 2,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=番茄炒蛋教程', title: 'B站搜索: 番茄炒蛋' }
    ],
    steps: [
      { order: 1, description: '番茄切块，鸡蛋打散', duration: '2分钟' },
      { order: 2, description: '热油炒蛋至凝固盛出', duration: '2分钟' },
      { order: 3, description: '炒番茄出汁，加糖调味', duration: '3分钟' },
      { order: 4, description: '倒入鸡蛋翻炒均匀', duration: '2分钟' }
    ],
    tips: ['加点糖提鲜', '番茄要炒出汁'],
    childFriendly: true
  },
  {
    id: '2',
    name: '蒜蓉西兰花',
    tags: ['quick', 'stir_fry', 'vegetable', 'low_calorie'],
    ingredients: ['西兰花', '蒜', '盐', '蚝油'],
    nutrition: { calories: 80, protein: 4, carbs: 6, fat: 5, fiber: 3 },
    difficulty: 1,
    cookTime: 8,
    servings: 2,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=蒜蓉西兰花做法', title: 'B站搜索: 蒜蓉西兰花' }
    ],
    steps: [
      { order: 1, description: '西兰花切小朵焯水', duration: '3分钟' },
      { order: 2, description: '热油爆香蒜末', duration: '1分钟' },
      { order: 3, description: '倒入西兰花翻炒', duration: '3分钟' },
      { order: 4, description: '加蚝油调味出锅', duration: '1分钟' }
    ],
    childFriendly: true
  },
  {
    id: '3',
    name: '可乐鸡翅',
    tags: ['meat', 'braise', 'sweet', 'hard'],
    ingredients: ['鸡翅中', '可乐', '酱油', '姜', '蒜'],
    nutrition: { calories: 320, protein: 18, carbs: 15, fat: 20 },
    difficulty: 2,
    cookTime: 25,
    servings: 3,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=可乐鸡翅做法', title: 'B站搜索: 可乐鸡翅' }
    ],
    steps: [
      { order: 1, description: '鸡翅两面划刀焯水', duration: '5分钟' },
      { order: 2, description: '煎至两面金黄', duration: '5分钟' },
      { order: 3, description: '倒入可乐没过鸡翅', duration: '1分钟' },
      { order: 4, description: '加酱油小火焖煮', duration: '15分钟' },
      { order: 5, description: '大火收汁出锅', duration: '3分钟' }
    ],
    tips: ['收汁时注意别糊锅'],
    childFriendly: true
  },
  {
    id: '4',
    name: '酸辣土豆丝',
    tags: ['quick', 'stir_fry', 'vegetable', 'sour', 'spicy', 'appetizing'],
    ingredients: ['土豆', '干辣椒', '花椒', '醋', '蒜'],
    nutrition: { calories: 150, protein: 3, carbs: 25, fat: 5 },
    difficulty: 2,
    cookTime: 12,
    servings: 2,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=酸辣土豆丝做法', title: 'B站搜索: 酸辣土豆丝' }
    ],
    steps: [
      { order: 1, description: '土豆切丝泡水去淀粉', duration: '5分钟' },
      { order: 2, description: '热油爆香干辣椒花椒', duration: '1分钟' },
      { order: 3, description: '大火快炒土豆丝', duration: '4分钟' },
      { order: 4, description: '淋醋加盐出锅', duration: '1分钟' }
    ],
    childFriendly: false
  },
  {
    id: '5',
    name: '红烧排骨',
    tags: ['meat', 'braise', 'hard'],
    ingredients: ['排骨', '酱油', '糖', '料酒', '八角', '桂皮'],
    nutrition: { calories: 450, protein: 25, carbs: 10, fat: 35 },
    difficulty: 3,
    cookTime: 50,
    servings: 4,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=红烧排骨做法', title: 'B站搜索: 红烧排骨' }
    ],
    steps: [
      { order: 1, description: '排骨冷水下锅焯水', duration: '10分钟' },
      { order: 2, description: '炒糖色至焦糖色', duration: '5分钟' },
      { order: 3, description: '下排骨裹糖色', duration: '5分钟' },
      { order: 4, description: '加酱油料酒香料', duration: '2分钟' },
      { order: 5, description: '加热水小火炖煮', duration: '35分钟' },
      { order: 6, description: '大火收汁', duration: '5分钟' }
    ],
    childFriendly: true
  },
  {
    id: '6',
    name: '清蒸鲈鱼',
    tags: ['seafood', 'steam', 'light', 'muscle_building'],
    ingredients: ['鲈鱼', '葱', '姜', '蒸鱼豉油', '料酒'],
    nutrition: { calories: 180, protein: 28, carbs: 2, fat: 6 },
    difficulty: 2,
    cookTime: 20,
    servings: 2,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=清蒸鲈鱼做法', title: 'B站搜索: 清蒸鲈鱼' }
    ],
    steps: [
      { order: 1, description: '鲈鱼处理干净划刀', duration: '5分钟' },
      { order: 2, description: '抹盐料酒腌制', duration: '5分钟' },
      { order: 3, description: '大火蒸8-10分钟', duration: '10分钟' },
      { order: 4, description: '淋蒸鱼豉油浇热油', duration: '2分钟' }
    ],
    tips: ['蒸鱼时间根据大小调整'],
    childFriendly: true
  },
  {
    id: '7',
    name: '麻婆豆腐',
    tags: ['spicy', 'stir_fry', 'vegetable', 'sour', 'appetizing'],
    ingredients: ['豆腐', '肉末', '豆瓣酱', '花椒', '辣椒面'],
    nutrition: { calories: 200, protein: 12, carbs: 8, fat: 14 },
    difficulty: 2,
    cookTime: 15,
    servings: 2,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=麻婆豆腐做法', title: 'B站搜索: 麻婆豆腐' }
    ],
    steps: [
      { order: 1, description: '豆腐切块焯水', duration: '3分钟' },
      { order: 2, description: '炒肉末至变色', duration: '3分钟' },
      { order: 3, description: '加豆瓣酱炒香', duration: '2分钟' },
      { order: 4, description: '加豆腐轻轻翻炒', duration: '5分钟' },
      { order: 5, description: '勾芡撒花椒粉', duration: '2分钟' }
    ],
    childFriendly: false
  },
  {
    id: '8',
    name: '紫菜蛋花汤',
    tags: ['quick', 'soup', 'light'],
    ingredients: ['紫菜', '鸡蛋', '虾皮', '香油', '盐'],
    nutrition: { calories: 60, protein: 5, carbs: 3, fat: 3 },
    difficulty: 1,
    cookTime: 5,
    servings: 2,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=紫菜蛋花汤做法', title: 'B站搜索: 紫菜蛋花汤' }
    ],
    steps: [
      { order: 1, description: '紫菜泡发洗净', duration: '2分钟' },
      { order: 2, description: '水开下紫菜虾皮', duration: '2分钟' },
      { order: 3, description: '淋蛋液成花', duration: '1分钟' }
    ],
    childFriendly: true
  },
  {
    id: '9',
    name: '红糖糍粑',
    tags: ['dessert', 'sweet', 'fry'],
    ingredients: ['糯米粉', '红糖', '黄豆粉', '油'],
    nutrition: { calories: 280, protein: 4, carbs: 45, fat: 10 },
    difficulty: 2,
    cookTime: 20,
    servings: 4,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=红糖糍粑做法', title: 'B站搜索: 红糖糍粑' }
    ],
    steps: [
      { order: 1, description: '糯米粉加水和团', duration: '5分钟' },
      { order: 2, description: '分成小块搓圆压扁', duration: '3分钟' },
      { order: 3, description: '小火煎至两面金黄', duration: '8分钟' },
      { order: 4, description: '撒黄豆粉淋红糖浆', duration: '2分钟' }
    ],
    childFriendly: true
  },
  {
    id: '10',
    name: '红烧牛肉面',
    tags: ['staple', 'meat', 'braise', 'hard'],
    ingredients: ['牛腩', '面条', '番茄', '八角', '桂皮', '香叶'],
    nutrition: { calories: 520, protein: 28, carbs: 55, fat: 22 },
    difficulty: 4,
    cookTime: 90,
    servings: 4,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=红烧牛肉面做法', title: 'B站搜索: 红烧牛肉面' }
    ],
    steps: [
      { order: 1, description: '牛腩切块焯水', duration: '10分钟' },
      { order: 2, description: '炒糖色下牛肉', duration: '10分钟' },
      { order: 3, description: '加香料炖煮1小时', duration: '60分钟' },
      { order: 4, description: '煮面条装碗', duration: '5分钟' },
      { order: 5, description: '浇牛肉汤汁', duration: '2分钟' }
    ],
    childFriendly: true
  },
  {
    id: '11',
    name: '红枣枸杞银耳汤',
    tags: ['dessert', 'soup', 'sweet', 'blood_enriching', 'warming'],
    ingredients: ['银耳', '红枣', '枸杞', '冰糖'],
    nutrition: { calories: 120, protein: 2, carbs: 28, fat: 0.5 },
    difficulty: 2,
    cookTime: 45,
    servings: 4,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=银耳汤做法', title: 'B站搜索: 银耳汤' }
    ],
    steps: [
      { order: 1, description: '银耳提前泡发撕小朵', duration: '30分钟' },
      { order: 2, description: '银耳下锅煮20分钟', duration: '20分钟' },
      { order: 3, description: '加红枣枸杞冰糖', duration: '10分钟' },
      { order: 4, description: '继续炖煮至浓稠', duration: '15分钟' }
    ],
    tips: ['经期滋补佳品'],
    childFriendly: true
  },
  {
    id: '12',
    name: '菠菜猪肝汤',
    tags: ['soup', 'blood_enriching', 'quick'],
    ingredients: ['猪肝', '菠菜', '姜', '料酒', '盐'],
    nutrition: { calories: 150, protein: 18, carbs: 8, fat: 5, fiber: 2 },
    difficulty: 2,
    cookTime: 15,
    servings: 2,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=菠菜猪肝汤做法', title: 'B站搜索: 菠菜猪肝汤' }
    ],
    steps: [
      { order: 1, description: '猪肝切片盐水浸泡', duration: '5分钟' },
      { order: 2, description: '焯水去血沫', duration: '3分钟' },
      { order: 3, description: '清水煮姜片和猪肝', duration: '5分钟' },
      { order: 4, description: '加菠菜煮软调味', duration: '2分钟' }
    ],
    tips: ['补血养气，适合经期'],
    childFriendly: true
  },
  {
    id: '13',
    name: '口水鸡',
    tags: ['meat', 'cold', 'spicy', 'sour', 'appetizing'],
    ingredients: ['鸡腿', '花生碎', '辣椒油', '花椒油', '蒜泥', '酱油'],
    nutrition: { calories: 350, protein: 28, carbs: 8, fat: 24 },
    difficulty: 3,
    cookTime: 30,
    servings: 3,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=口水鸡做法', title: 'B站搜索: 口水鸡' }
    ],
    steps: [
      { order: 1, description: '鸡腿煮熟过冰水', duration: '20分钟' },
      { order: 2, description: '调制料汁', duration: '5分钟' },
      { order: 3, description: '鸡腿切块摆盘', duration: '3分钟' },
      { order: 4, description: '浇料汁撒花生碎', duration: '2分钟' }
    ],
    childFriendly: false
  },
  {
    id: '14',
    name: '蒸蛋羹',
    tags: ['quick', 'steam', 'light', 'breakfast'],
    ingredients: ['鸡蛋', '温水', '盐', '香油', '酱油'],
    nutrition: { calories: 100, protein: 8, carbs: 2, fat: 7 },
    difficulty: 1,
    cookTime: 12,
    servings: 1,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=蒸蛋羹做法', title: 'B站搜索: 蒸蛋羹' }
    ],
    steps: [
      { order: 1, description: '鸡蛋打散加温水1:1.5', duration: '2分钟' },
      { order: 2, description: '过滤蛋液去气泡', duration: '2分钟' },
      { order: 3, description: '上锅蒸8分钟', duration: '8分钟' },
      { order: 4, description: '淋香油酱油', duration: '1分钟' }
    ],
    tips: ['温水是关键，比例要准'],
    childFriendly: true
  },
  {
    id: '15',
    name: '酸汤肥牛',
    tags: ['meat', 'soup', 'sour', 'spicy', 'appetizing'],
    ingredients: ['肥牛卷', '金针菇', '黄灯笼辣椒酱', '醋', '蒜'],
    nutrition: { calories: 380, protein: 22, carbs: 12, fat: 28 },
    difficulty: 2,
    cookTime: 20,
    servings: 2,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=酸汤肥牛做法', title: 'B站搜索: 酸汤肥牛' }
    ],
    steps: [
      { order: 1, description: '金针菇焯水铺底', duration: '5分钟' },
      { order: 2, description: '炒黄灯笼辣椒酱', duration: '3分钟' },
      { order: 3, description: '加水煮开放肥牛', duration: '8分钟' },
      { order: 4, description: '淋醋调味出锅', duration: '2分钟' }
    ],
    childFriendly: false
  },
  {
    id: '16',
    name: '宫保鸡丁',
    tags: ['meat', 'stir_fry', 'spicy', 'sweet'],
    ingredients: ['鸡胸肉', '花生米', '干辣椒', '花椒', '黄瓜', '胡萝卜'],
    nutrition: { calories: 320, protein: 25, carbs: 15, fat: 18 },
    difficulty: 2,
    cookTime: 20,
    servings: 2,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=宫保鸡丁做法', title: 'B站搜索: 宫保鸡丁' }
    ],
    steps: [
      { order: 1, description: '鸡丁腌制上浆', duration: '10分钟' },
      { order: 2, description: '炸花生米备用', duration: '5分钟' },
      { order: 3, description: '炒鸡丁至变色', duration: '5分钟' },
      { order: 4, description: '加配菜和料汁', duration: '3分钟' },
      { order: 5, description: '撒花生米出锅', duration: '1分钟' }
    ],
    childFriendly: false
  },
  {
    id: '17',
    name: '清炒时蔬',
    tags: ['quick', 'vegetable', 'stir_fry', 'light', 'low_calorie'],
    ingredients: ['时令蔬菜', '蒜', '盐'],
    nutrition: { calories: 60, protein: 2, carbs: 8, fat: 3, fiber: 3 },
    difficulty: 1,
    cookTime: 5,
    servings: 2,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=清炒时蔬做法', title: 'B站搜索: 清炒时蔬' }
    ],
    steps: [
      { order: 1, description: '蔬菜洗净切段', duration: '2分钟' },
      { order: 2, description: '热油爆香蒜末', duration: '1分钟' },
      { order: 3, description: '大火快炒蔬菜', duration: '2分钟' }
    ],
    childFriendly: true
  },
  {
    id: '18',
    name: '番茄牛腩',
    tags: ['meat', 'braise', 'sour', 'soup', 'hard'],
    ingredients: ['牛腩', '番茄', '土豆', '胡萝卜', '番茄酱'],
    nutrition: { calories: 380, protein: 24, carbs: 25, fat: 20 },
    difficulty: 3,
    cookTime: 90,
    servings: 4,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=番茄牛腩做法', title: 'B站搜索: 番茄牛腩' }
    ],
    steps: [
      { order: 1, description: '牛腩切块焯水', duration: '10分钟' },
      { order: 2, description: '番茄炒出汁', duration: '5分钟' },
      { order: 3, description: '加牛腩炖煮1小时', duration: '60分钟' },
      { order: 4, description: '加土豆胡萝卜', duration: '15分钟' }
    ],
    childFriendly: true
  },
  {
    id: '19',
    name: '糖醋里脊',
    tags: ['meat', 'deep_fry', 'sweet', 'sour'],
    ingredients: ['里脊肉', '淀粉', '番茄酱', '醋', '糖'],
    nutrition: { calories: 400, protein: 20, carbs: 30, fat: 22 },
    difficulty: 3,
    cookTime: 25,
    servings: 3,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=糖醋里脊做法', title: 'B站搜索: 糖醋里脊' }
    ],
    steps: [
      { order: 1, description: '里脊切条腌制', duration: '10分钟' },
      { order: 2, description: '裹淀粉炸至金黄', duration: '8分钟' },
      { order: 3, description: '调糖醋汁煮开', duration: '3分钟' },
      { order: 4, description: '倒入里脊裹汁', duration: '2分钟' }
    ],
    childFriendly: true
  },
  {
    id: '20',
    name: '姜撞奶',
    tags: ['dessert', 'sweet', 'warming'],
    ingredients: ['牛奶', '姜汁', '糖'],
    nutrition: { calories: 150, protein: 5, carbs: 18, fat: 6 },
    difficulty: 2,
    cookTime: 15,
    servings: 2,
    videos: [
      { platform: 'bilibili', url: 'https://search.bilibili.com/all?keyword=姜撞奶做法', title: 'B站搜索: 姜撞奶' }
    ],
    steps: [
      { order: 1, description: '姜磨汁过滤', duration: '5分钟' },
      { order: 2, description: '牛奶加糖煮至70度', duration: '5分钟' },
      { order: 3, description: '牛奶冲入姜汁', duration: '1分钟' },
      { order: 4, description: '静置凝固', duration: '5分钟' }
    ],
    tips: ['暖宫驱寒，适合经期'],
    childFriendly: true
  }
]

// 心情配置映射
export const moodConfigs = {
  happy: {
    type: 'happy',
    emoji: '😊',
    label: '开心',
    preferredTags: ['hard', 'meat', 'seafood'] as RecipeTag[],
    excludeTags: ['quick'] as RecipeTag[]
  },
  tired: {
    type: 'tired',
    emoji: '😴',
    label: '疲惫',
    preferredTags: ['quick', 'soup', 'light'] as RecipeTag[],
    excludeTags: ['hard', 'deep_fry'] as RecipeTag[]
  },
  no_appetite: {
    type: 'no_appetite',
    emoji: '🤢',
    label: '没胃口',
    preferredTags: ['sour', 'appetizing', 'soup', 'light'] as RecipeTag[],
    excludeTags: ['greasy', 'deep_fry'] as RecipeTag[]
  },
  craving_spicy: {
    type: 'craving_spicy',
    emoji: '🌶️',
    label: '想吃辣',
    preferredTags: ['spicy', 'sour'] as RecipeTag[],
    excludeTags: [] as RecipeTag[]
  },
  craving_sweet: {
    type: 'craving_sweet',
    emoji: '🍬',
    label: '想吃甜',
    preferredTags: ['sweet', 'dessert'] as RecipeTag[],
    excludeTags: ['spicy'] as RecipeTag[]
  },
  comfort: {
    type: 'comfort',
    emoji: '🤗',
    label: '需要安慰',
    preferredTags: ['soup', 'sweet', 'warming'] as RecipeTag[],
    excludeTags: ['spicy'] as RecipeTag[]
  },
  celebration: {
    type: 'celebration',
    emoji: '🎉',
    label: '庆祝',
    preferredTags: ['hard', 'meat', 'seafood'] as RecipeTag[],
    excludeTags: ['quick'] as RecipeTag[]
  }
}

// 周期阶段营养需求
export const cyclePhaseNutrition = {
  menstrual: {
    label: '经期',
    preferredTags: ['blood_enriching', 'warming', 'soup'] as RecipeTag[],
    excludeTags: ['spicy', 'cold', 'raw'] as RecipeTag[],
    tips: '注意补充铁质，避免生冷辛辣'
  },
  follicular: {
    label: '卵泡期',
    preferredTags: ['muscle_building', 'vegetable', 'protein'] as RecipeTag[],
    excludeTags: [] as RecipeTag[],
    tips: '精力充沛，适合增肌运动'
  },
  ovulation: {
    label: '排卵期',
    preferredTags: ['light', 'vegetable', 'low_calorie'] as RecipeTag[],
    excludeTags: [] as RecipeTag[],
    tips: '代谢旺盛，注意清淡饮食'
  },
  luteal: {
    label: '黄体期',
    preferredTags: ['sweet', 'warming', 'soup'] as RecipeTag[],
    excludeTags: ['greasy'] as RecipeTag[],
    tips: '易疲劳情绪波动，可适当甜食'
  }
}

// 儿童不宜标签
export const childUnsafeTags: RecipeTag[] = ['spicy', 'alcohol', 'raw']
