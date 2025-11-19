<template>
  <div class="family-member">
    <van-field
      v-model="member.name"
      :label="`成员${index + 1}姓名`"
      placeholder="请输入姓名"
      required
    />
    <van-field
      v-model="member.gender"
      label="性别"
      required
      is-link
      readonly
      @click="showGenderPicker = true"
    />
    <!-- 民族选择 -->
    <van-field
      v-model="member.ethnicity"
      label="民族"
      required
      is-link
      readonly
      @click="showEthnicityPicker = true"
      placeholder="请选择民族"
    />
    <van-popup v-model:show="showEthnicityPicker" position="bottom">
      <van-picker
        :columns="ethnicityOptions"
        @confirm="onEthnicityConfirm"
        @cancel="showEthnicityPicker = false"
      />
    </van-popup>


    <van-field
      v-model="member.idNumber"
      label="身份证号码"
      placeholder="请输入身份证号"
      required
      :rules="[{ pattern: /^\d{17}[\dXx]$/, message: '请输入正确的身份证号' }]"
    />
    <van-field
      v-model="member.age"
      label="年龄"
      placeholder="请输入年龄"
      type="number"
            required
    />
    <!-- 政治面貌选择 -->
    <van-field
      v-model="member.politicalStatus"
      label="政治面貌"
      required
      is-link
      readonly
      @click="showPoliticalPicker = true"
      placeholder="请选择政治面貌"
    />
    <van-popup v-model:show="showPoliticalPicker" position="bottom">
      <van-picker
        :columns="politicalOptions"
        @confirm="onPoliticalConfirm"
        @cancel="showPoliticalPicker = false"
      />
    </van-popup>


    <!-- 受教育程度选择 -->
    <van-field
      v-model="member.education"
      label="受教育程度"
      required
      is-link
      readonly
      @click="showEducationPicker = true"
      placeholder="请选择受教育程度"
    />
    <van-popup v-model:show="showEducationPicker" position="bottom">
      <van-picker
        :columns="educationOptions"
        @confirm="onEducationConfirm"
        @cancel="showEducationPicker = false"
      />
    </van-popup>


    <van-field
      v-model="member.workUnit"
      label="工作/学习单位"
      placeholder="请输入单位名称"
    />
    <van-field
      v-model="member.income"
      label="年收入(万元)"
      placeholder="请输入年收入"
      required
      type="number"
    />
    <!-- 健康状况选择（已实现） -->
    <van-field
      v-model="member.health"
      label="健康状况"
      required
      is-link
      readonly
      @click="showHealthPicker = true"
      placeholder="请选择健康状况"
    />
    <van-popup v-model:show="showHealthPicker" position="bottom">
      <van-picker
        :columns="healthOptions"
        @confirm="onHealthConfirm"
        @cancel="showHealthPicker = false"
      />
    </van-popup>
    
    <van-button
      v-if="index > 0"
      type="danger"
      plain
      block
      size="small"
      @click="$emit('remove', index)"
      class="remove-btn"
    >
      删除该成员
    </van-button>

    <van-popup v-model:show="showGenderPicker" position="bottom">
      <van-picker
        :columns="[
          { text: '男', value: '男' },
          { text: '女', value: '女' }
        ]"
        @confirm="onGenderConfirm"
        @cancel="showGenderPicker = false"
      />
    </van-popup>

  </div>
  
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps({
  member: { type: Object, required: true },
  index: { type: Number, required: true }
})

const showEthnicityPicker = ref(false)
const showPoliticalPicker = ref(false)
const showEducationPicker = ref(false)
const showHealthPicker = ref(false)
const emit = defineEmits(['remove', 'updateGender'])

const ethnicityOptions = [
  { text: '汉族', value: '汉族' },
  { text: '蒙古族', value: '蒙古族' },
  { text: '回族', value: '回族' },
  { text: '藏族', value: '藏族' },
  { text: '维吾尔族', value: '维吾尔族' },
  { text: '苗族', value: '苗族' },
  { text: '彝族', value: '彝族' },
  { text: '壮族', value: '壮族' },
  { text: '布依族', value: '布依族' },
  { text: '朝鲜族', value: '朝鲜族' },
  { text: '满族', value: '满族' },
  { text: '侗族', value: '侗族' },
  { text: '瑶族', value: '瑶族' },
  { text: '白族', value: '白族' },
  { text: '土家族', value: '土家族' },
  { text: '哈尼族', value: '哈尼族' },
  { text: '哈萨克族', value: '哈萨克族' },
  { text: '傣族', value: '傣族' },
  { text: '黎族', value: '黎族' },
  { text: '傈僳族', value: '傈僳族' },
  { text: '佤族', value: '佤族' },
  { text: '畲族', value: '畲族' },
  { text: '高山族', value: '高山族' },
  { text: '拉祜族', value: '拉祜族' },
  { text: '水族', value: '水族' },
  { text: '东乡族', value: '东乡族' },
  { text: '纳西族', value: '纳西族' },
  { text: '景颇族', value: '景颇族' },
  { text: '柯尔克孜族', value: '柯尔克孜族' },
  { text: '土族', value: '土族' },
  { text: '达斡尔族', value: '达斡尔族' },
  { text: '仫佬族', value: '仫佬族' },
  { text: '羌族', value: '羌族' },
  { text: '布朗族', value: '布朗族' },
    { text: '撒拉族', value: '撒拉族' },
  { text: '毛南族', value: '毛南族' },
  { text: '仡佬族', value: '仡佬族' },
  { text: '锡伯族', value: '锡伯族' },
  { text: '阿昌族', value: '阿昌族' },
  { text: '普米族', value: '普米族' },
  { text: '塔吉克族', value: '塔吉克族' },
  { text: '怒族', value: '怒族' },
  { text: '乌孜别克族', value: '乌孜别克族' },
  { text: '俄罗斯族', value: '俄罗斯族' },
  { text: '鄂温克族', value: '鄂温克族' },
  { text: '德昂族', value: '德昂族' },
  { text: '保安族', value: '保安族' },
  { text: '裕固族', value: '裕固族' },
  { text: '京族', value: '京族' },
  { text: '塔塔尔族', value: '塔塔尔族' },
  { text: '独龙族', value: '独龙族' },
  { text: '鄂伦春族', value: '鄂伦春族' },
  { text: '赫哲族', value: '赫哲族' },
  { text: '门巴族', value: '门巴族' },
  { text: '珞巴族', value: '珞巴族' },
  { text: '基诺族', value: '基诺族' }
]
const politicalOptions = [
  { text: '群众', value: '群众' },
  { text: '党员', value: '党员' },
  { text: '团员', value: '团员' },
  { text: '其他', value: '其他' }
]
const educationOptions = [
  { text: '小学', value: '小学' },
  { text: '初中', value: '初中' },
  { text: '高中', value: '高中' },
  { text: '大专', value: '大专' },
  { text: '本科及以上', value: '本科及以上' }
]
const healthOptions = [
  { text: '健康', value: '健康' },
  { text: '一般', value: '一般' },
  { text: '患病', value: '患病' }
]
const onEthnicityConfirm = (value: any) => {
  props.member.ethnicity = Array.isArray(value.selectedValues) ? value.selectedValues[0] : value.selectedValues
  showEthnicityPicker.value = false
}
const onPoliticalConfirm = (value: any) => {
  props.member.politicalStatus = Array.isArray(value.selectedValues) ? value.selectedValues[0] : value.selectedValues
  showPoliticalPicker.value = false
}
const onEducationConfirm = (value: any) => {
  props.member.education = Array.isArray(value.selectedValues) ? value.selectedValues[0] : value.selectedValues
  showEducationPicker.value = false
}
const onHealthConfirm = (value: any) => {
  props.member.health = Array.isArray(value.selectedValues) ? value.selectedValues[0] : value.selectedValues
  showHealthPicker.value = false
}

const showGenderPicker = ref(false)

const onGenderConfirm = (value: any) => {
  // Vant Picker confirm 事件返回 { selectedValues, selectedOptions }
  const gender = Array.isArray(value.selectedValues) ? value.selectedValues[0] : value.selectedValues
  emit('updateGender', { index: props.index, gender })
  showGenderPicker.value = false
}
</script>

<style scoped>
.family-member {
  margin-bottom: 15px;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 10px;
}

.remove-btn {
  margin-top: 5px;
}
</style>

