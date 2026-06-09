import CryptoJS from 'crypto-js'
import type { FamilyMember, MenstrualCycle, RecommendationHistory, AppState } from '../types'

const STORAGE_KEYS = {
  FAMILY: 'today_eat_family',
  CYCLE: 'today_eat_cycle',
  HISTORY: 'today_eat_history',
  FAVORITES: 'today_eat_favorites',
  SETTINGS: 'today_eat_settings'
}

// 加密密钥（实际使用时可以让用户设置）
const ENCRYPTION_KEY = 'dear-paogeyuge-2024'

// 加密函数
export function encrypt(data: string): string {
  return CryptoJS.AES.encrypt(data, ENCRYPTION_KEY).toString()
}

// 解密函数
export function decrypt(encryptedData: string): string {
  const bytes = CryptoJS.AES.decrypt(encryptedData, ENCRYPTION_KEY)
  return bytes.toString(CryptoJS.enc.Utf8)
}

// 安全存储（加密）
export function setSecureItem(key: string, data: unknown): void {
  const jsonStr = JSON.stringify(data)
  const encrypted = encrypt(jsonStr)
  localStorage.setItem(key, encrypted)
}

// 安全读取（解密）
export function getSecureItem<T>(key: string, defaultValue: T): T {
  const encrypted = localStorage.getItem(key)
  if (!encrypted) return defaultValue
  try {
    const decrypted = decrypt(encrypted)
    return JSON.parse(decrypted) as T
  } catch {
    return defaultValue
  }
}

// 普通存储
export function setItem(key: string, data: unknown): void {
  localStorage.setItem(key, JSON.stringify(data))
}

export function getItem<T>(key: string, defaultValue: T): T {
  const data = localStorage.getItem(key)
  if (!data) return defaultValue
  try {
    return JSON.parse(data) as T
  } catch {
    return defaultValue
  }
}

// 家庭成员管理
export function saveFamilyMembers(members: FamilyMember[]): void {
  setItem(STORAGE_KEYS.FAMILY, members)
}

export function loadFamilyMembers(): FamilyMember[] {
  return getItem<FamilyMember[]>(STORAGE_KEYS.FAMILY, [])
}

// 生理周期管理（加密存储）
export function saveCycleRecords(records: MenstrualCycle[]): void {
  setSecureItem(STORAGE_KEYS.CYCLE, records)
}

export function loadCycleRecords(): MenstrualCycle[] {
  return getSecureItem<MenstrualCycle[]>(STORAGE_KEYS.CYCLE, [])
}

// 推荐历史
export function saveRecommendationHistory(history: RecommendationHistory[]): void {
  // 只保留最近30天
  const filtered = history.slice(-30)
  setItem(STORAGE_KEYS.HISTORY, filtered)
}

export function loadRecommendationHistory(): RecommendationHistory[] {
  return getItem<RecommendationHistory[]>(STORAGE_KEYS.HISTORY, [])
}

// 收藏菜谱
export function saveFavorites(favorites: string[]): void {
  setItem(STORAGE_KEYS.FAVORITES, favorites)
}

export function loadFavorites(): string[] {
  return getItem<string[]>(STORAGE_KEYS.FAVORITES, [])
}

// 获取完整应用状态
export function loadAppState(): AppState {
  return {
    familyMembers: loadFamilyMembers(),
    cycleRecords: loadCycleRecords(),
    recommendationHistory: loadRecommendationHistory(),
    favoriteRecipes: loadFavorites()
  }
}

// 清除所有数据
export function clearAllData(): void {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key)
  })
}

// 导出数据（备份用）
export function exportData(): string {
  const state = loadAppState()
  return JSON.stringify(state, null, 2)
}

// 导入数据
export function importData(jsonStr: string): boolean {
  try {
    const data = JSON.parse(jsonStr) as AppState
    if (data.familyMembers) saveFamilyMembers(data.familyMembers)
    if (data.cycleRecords) saveCycleRecords(data.cycleRecords)
    if (data.favoriteRecipes) saveFavorites(data.favoriteRecipes)
    return true
  } catch {
    return false
  }
}
