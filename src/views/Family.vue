<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { showSuccessToast, showConfirmDialog } from 'vant'
import type { FamilyMember, MemberRole } from '../types'
import { loadFamilyMembers, saveFamilyMembers } from '../utils/storage'

const members = ref<FamilyMember[]>([])
const showAddModal = ref(false)
const editingMember = ref<FamilyMember | null>(null)

const newMember = ref<{
  name: string
  role: string
  allergies: string
  dislikes: string
  childAge?: number
}>({
  name: '',
  role: 'adult_male',
  allergies: '',
  dislikes: '',
  childAge: undefined
})

const roleOptions = [
  { label: '爸爸', value: 'adult_male' },
  { label: '妈妈', value: 'adult_female' },
  { label: '小孩', value: 'child' }
]

function getRoleLabel(role: MemberRole): string {
  const labels: Record<MemberRole, string> = {
    adult_male: '爸爸',
    adult_female: '妈妈',
    child: '小孩'
  }
  return labels[role]
}

function getRoleEmoji(role: MemberRole): string {
  const emojis: Record<MemberRole, string> = {
    adult_male: '👨',
    adult_female: '👩',
    child: '👶'
  }
  return emojis[role]
}

function openAddModal() {
  editingMember.value = null
  newMember.value = {
    name: '',
    role: 'adult_male',
    allergies: '',
    dislikes: '',
    childAge: undefined
  }
  showAddModal.value = true
}

function editMember(member: FamilyMember) {
  editingMember.value = member
  newMember.value = {
    name: member.name,
    role: member.role,
    allergies: member.allergies.join(', '),
    dislikes: member.dislikes.join(', '),
    childAge: member.childAge
  }
  showAddModal.value = true
}

async function deleteMember(member: FamilyMember) {
  try {
    await showConfirmDialog({
      title: '确认删除',
      message: `确定要删除 ${member.name} 吗？`
    })
    members.value = members.value.filter(m => m.id !== member.id)
    saveFamilyMembers(members.value)
    showSuccessToast('删除成功')
  } catch {
    // 用户取消
  }
}

function saveMember() {
  if (!newMember.value.name?.trim()) {
    return
  }

  const allergies = newMember.value.allergies
    ? newMember.value.allergies.split(',').map(s => s.trim()).filter(Boolean)
    : []
  const dislikes = newMember.value.dislikes
    ? newMember.value.dislikes.split(',').map(s => s.trim()).filter(Boolean)
    : []

  if (editingMember.value) {
    // 编辑
    const index = members.value.findIndex(m => m.id === editingMember.value!.id)
    if (index !== -1) {
      members.value[index] = {
        id: editingMember.value.id,
        name: newMember.value.name,
        role: newMember.value.role as MemberRole,
        allergies,
        dislikes,
        childAge: newMember.value.role === 'child' ? newMember.value.childAge : undefined
      }
    }
  } else {
    // 新增
    const member: FamilyMember = {
      id: Date.now().toString(),
      name: newMember.value.name,
      role: newMember.value.role as MemberRole,
      allergies,
      dislikes,
      childAge: newMember.value.role === 'child' ? newMember.value.childAge : undefined
    }
    members.value.push(member)
  }

  saveFamilyMembers(members.value)
  showAddModal.value = false
  showSuccessToast(editingMember.value ? '修改成功' : '添加成功')
}

onMounted(() => {
  members.value = loadFamilyMembers()
})
</script>

<template>
  <div class="family-page">
    <van-nav-bar title="家庭成员" left-arrow @click-left="$router.back()" />

    <div class="page">
      <van-button type="primary" block @click="openAddModal" style="margin-bottom: 16px">
        <van-icon name="plus" /> 添加成员
      </van-button>

      <div v-if="members.length === 0" class="empty-state">
        <div class="empty-icon">👨‍👩‍👧‍👦</div>
        <p>还没有添加家庭成员</p>
      </div>

      <div v-else class="member-list">
        <div
          v-for="member in members"
          :key="member.id"
          class="card member-card"
        >
          <div class="member-avatar">
            {{ getRoleEmoji(member.role) }}
          </div>
          <div class="member-info">
            <div class="member-name">{{ member.name }}</div>
            <div class="member-role">
              {{ getRoleLabel(member.role) }}
              <span v-if="member.childAge"> · {{ member.childAge }}岁</span>
            </div>
            <div v-if="member.allergies.length" class="member-tags">
              <van-tag v-for="a in member.allergies" :key="a" type="danger" style="margin-right: 4px">
                忌: {{ a }}
              </van-tag>
            </div>
            <div v-if="member.dislikes.length" class="member-tags">
              <van-tag v-for="d in member.dislikes" :key="d" type="warning" style="margin-right: 4px">
                不爱: {{ d }}
              </van-tag>
            </div>
          </div>
          <div class="member-actions">
            <van-icon name="edit" size="20" @click="editMember(member)" />
            <van-icon name="delete-o" size="20" color="#ee0a24" style="margin-left: 12px" @click="deleteMember(member)" />
          </div>
        </div>
      </div>
    </div>

    <!-- 添加/编辑弹窗 -->
    <van-popup v-model:show="showAddModal" position="bottom" round style="height: 80%">
      <div class="modal-content">
        <van-cell-group inset>
          <van-field v-model="newMember.name" label="姓名" placeholder="请输入姓名" />
          
          <van-field name="role" label="角色">
            <template #input>
              <van-radio-group v-model="newMember.role" direction="horizontal">
                <van-radio v-for="opt in roleOptions" :key="opt.value" :name="opt.value">
                  {{ opt.label }}
                </van-radio>
              </van-radio-group>
            </template>
          </van-field>

          <van-field
            v-if="newMember.role === 'child'"
            v-model.number="newMember.childAge"
            type="number"
            label="年龄"
            placeholder="请输入年龄"
          />

          <van-field
            v-model="newMember.allergies"
            label="过敏原"
            placeholder="多个用逗号分隔"
          >
            <template #extra>
              <span style="font-size: 12px; color: #969799">如: 花生, 海鲜</span>
            </template>
          </van-field>

          <van-field
            v-model="newMember.dislikes"
            label="不爱吃"
            placeholder="多个用逗号分隔"
          >
            <template #extra>
              <span style="font-size: 12px; color: #969799">如: 香菜, 胡萝卜</span>
            </template>
          </van-field>
        </van-cell-group>

        <div style="padding: 16px">
          <van-button type="primary" block @click="saveMember">保存</van-button>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<style scoped>
.family-page {
  min-height: 100vh;
  background: #f7f8fa;
}

.modal-content {
  padding: 16px;
  padding-top: 24px;
}

.member-tags {
  margin-top: 4px;
}

.member-actions {
  display: flex;
  align-items: center;
}
</style>
