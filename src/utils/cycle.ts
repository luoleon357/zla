import type { CyclePhase } from '../types'
import { loadCycleRecords } from './storage'

// 计算当前周期阶段
export function calculateCyclePhase(targetDate: Date = new Date()): {
  phase: CyclePhase
  dayInCycle: number
  daysUntilNext: number
} {
  const records = loadCycleRecords()
  if (records.length === 0) {
    return { phase: 'follicular', dayInCycle: 1, daysUntilNext: 28 }
  }

  // 按日期排序，取最近的一条记录
  const sortedRecords = [...records].sort((a, b) => 
    new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  )
  
  const latestRecord = sortedRecords[0]
  const startDate = new Date(latestRecord.startDate)
  const cycleLength = latestRecord.cycleLength || 28
  const periodLength = latestRecord.periodLength || 5

  // 计算距离上次月经开始的天数
  const daysSinceStart = Math.floor((targetDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
  
  // 当前周期天数（1开始）
  const dayInCycle = (daysSinceStart % cycleLength) + 1
  
  // 计算阶段
  let phase: CyclePhase
  if (dayInCycle <= periodLength) {
    phase = 'menstrual'  // 经期：第1-5天
  } else if (dayInCycle <= 13) {
    phase = 'follicular' // 卵泡期：第6-13天
  } else if (dayInCycle <= 16) {
    phase = 'ovulation'  // 排卵期：第14-16天
  } else {
    phase = 'luteal'     // 黄体期：第17-28天
  }

  const daysUntilNext = cycleLength - dayInCycle + 1

  return { phase, dayInCycle, daysUntilNext }
}

// 获取当前活跃的女性成员
export function getActiveFemaleMembers(members: { id: string; name: string; role: string }[]): { id: string; name: string }[] {
  return members.filter(m => m.role === 'adult_female')
}

// 格式化周期阶段显示
export function formatPhaseDisplay(phase: CyclePhase): { label: string; emoji: string; color: string } {
  const displays = {
    menstrual: { label: '经期', emoji: '🌺', color: '#e91e63' },
    follicular: { label: '卵泡期', emoji: '🌸', color: '#ff9800' },
    ovulation: { label: '排卵期', emoji: '✨', color: '#4caf50' },
    luteal: { label: '黄体期', emoji: '🌙', color: '#9c27b0' }
  }
  return displays[phase]
}

// 检查是否需要记录新的周期
export function shouldPromptNewRecord(): boolean {
  const records = loadCycleRecords()
  if (records.length === 0) return true
  
  const latestRecord = records.sort((a, b) => 
    new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  )[0]
  
  const startDate = new Date(latestRecord.startDate)
  const expectedNextStart = new Date(startDate)
  expectedNextStart.setDate(expectedNextStart.getDate() + (latestRecord.cycleLength || 28))
  
  // 如果已经过了预期的下次月经日期，提醒记录
  const today = new Date()
  return today >= expectedNextStart
}
