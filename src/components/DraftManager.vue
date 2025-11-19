<!-- <template>
  <div class="draft-manager">
    <h2>草稿管理</h2>
    <van-button type="primary" @click="showCreateNew = true">新建表单</van-button>
    
    <div class="draft-list">
      <van-cell 
        v-for="draft in drafts" 
        :key="draft.id"
        :title="`草稿 ${draft.id.slice(0,8)}`"
        :label="new Date(draft.timestamp).toLocaleString()"
        @click="loadDraft(draft.id)"
      >
        <template #right-icon>
          <van-button 
            size="small" 
            type="danger" 
            @click.stop="deleteDraft(draft.id)"
          >删除</van-button>
        </template>
      </van-cell>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const drafts = ref<any[]>([])
const showCreateNew = ref(false)

const loadDrafts = () => {
  const keys = Object.keys(localStorage)
  drafts.value = keys
    .filter(key => key.startsWith('draft_'))
    .map(key => {
      const draft = JSON.parse(localStorage.getItem(key)!)
      return {
        id: key.replace('draft_', ''),
        ...draft
      }
    })
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

const loadDraft = (id: string) => {
  localStorage.setItem('currentDraftId', id)
  router.push('/form')
}

const deleteDraft = (id: string) => {
  localStorage.removeItem(`draft_${id}`)
  if (localStorage.getItem('currentDraftId') === id) {
    localStorage.removeItem('currentDraftId')
  }
  loadDrafts()
}

const createNewForm = () => {
  localStorage.removeItem('currentDraftId')
  router.push('/form')
}

onMounted(() => {
  loadDrafts()
})
</script> -->