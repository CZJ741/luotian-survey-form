<!-- src/views/FormView.vue -->
<template>
  <div class="form-container">
    <FormHeader
      class="form-header"
      title="湖北大别山国家级自然保护区罗田片区社区基础信息调查表"
    />

    <!-- 进度条 -->
    <div class="progress-container">
      <van-steps :active="currentPage - 1" active-color="#07c160">
        <van-step>基本信息</van-step>
        <van-step>经济情况</van-step>
        <van-step>家庭成员</van-step>
        <van-step>房屋土地</van-step>
        <van-step>其他住房</van-step>
        <van-step>需求确认</van-step>
        <van-step>信息总览</van-step>
      </van-steps>
    </div>

    <van-form class="form-content">
      <!-- 第1页：基本信息 -->
      <van-cell-group v-if="showSection(1)" title="基本信息">
        <van-field
          v-model="formData.householder"
          label="户主"
          placeholder="请输入户主姓名"
          required
        />
        <van-field
          v-model="formData.householderRegion"
          label="住户所在区域"
          is-link
          readonly
          @click="showHouseholderRegionPicker = true"
        />
        <van-field
          v-model="formData.location"
          label="房屋坐标"
          placeholder="点击获取位置"
          readonly
          is-link
          @click="getLocation"
        />
        <van-field
          v-model="formData.locationManual"
          label="房屋地址（手动输入）"
          placeholder="请输入房屋地址"
        />
        <div class="compact-fields">
          <van-field
            v-model="formData.town"
            label="镇"
            placeholder="请输入镇"
            required
          />
          <van-field
            v-model="formData.village"
            label="村"
            placeholder="请输入村"
            required
          />
          <van-field
            v-model="formData.group_name"
            label="小组"
            placeholder="请输入小组"
            required
          />
        </div>
        <van-field
          v-model="formData.isLowIncome"
          label="是否低保"
          required
          is-link
          readonly
          @click="showIncomePicker = true"
        />
        <van-field
          v-model="formData.phone"
          label="户主联系电话"
          placeholder="请输入联系电话"
          type="tel"
          required
        />
        <van-field
          v-model="formData.investigator"
          label="调查员"
          placeholder="请输入调查员姓名"
          required
        />
        <van-field v-model="formData.date" label="填表日期" readonly />
        <van-field
          v-model="formData.householderIdNumber"
          label="户主身份证号码"
          placeholder="请输入18位身份证号"
          required
          />

        <!-- 身份证正反面 -->

        <van-field label="户主身份证正面（国徽面）" readonly >
          <template #input>
            <van-uploader
              v-model="formData.idFrontImgs"
              :max-count="5"

              :after-read="(file) => afterRead(file, 'id_front')"
              :before-delete="beforeDelete"
              @oversize="onOversize"
            />
          </template>
        </van-field>
        <van-field label="户主身份证反面（人像面）" readonly >
          <template #input>
            <van-uploader
              v-model="formData.idBackImgs"
              :max-count="5"
              :after-read="(file) => afterRead(file, 'id_back')"
              :before-delete="beforeDelete"
              @oversize="onOversize"
            />
          </template>
        </van-field>
      </van-cell-group>

      <!-- 第2页：家庭经济情况 -->
      <van-cell-group v-if="showSection(2)" title="家庭经济情况（填写数字即可）">
        <van-field
          v-model="formData.totalIncome"
          label="家庭年总收入"
          placeholder="请输入年收入(万元)"
          type="number"
          required
        />
        <van-field
          v-model="formData.incomeSources.planting"
          label="种植收入"
          placeholder="请输入金额(万元)"
          type="number"
        />
        <van-field
          v-model="formData.incomeSources.breeding"
          label="养殖收入"
          placeholder="请输入金额(万元)"
          type="number"
        />
        <van-field
          v-model="formData.incomeSources.migrantWork"
          label="外出务工收入"
          placeholder="请输入金额(万元)"
          type="number"
        />
      </van-cell-group>

      <!-- 第3页：家庭成员 -->
      <van-cell-group v-if="showSection(3)" title="家庭成员（按户口本顺序填写）">
        <div v-for="(member, index) in formData.familyMembers" :key="index">
          <FamilyMember
            :member="member"
            :index="index"
            @remove="removeMember(index)"
            @updateGender="updateGender"
          />
        </div>
        <van-button
          type="primary"
          plain
          block
          @click="addMember"
          icon="plus"
          class="add-member-btn"
        >
          添加家庭成员
        </van-button>
      </van-cell-group>

      <!-- 第4页：房屋与土地信息 -->
      <van-cell-group v-if="showSection(4)" title="房屋与土地信息">
        <van-field
          v-model="formData.houseCertificate"
          label="房屋所有权证编号"
          placeholder="示例：X（20XX）XX市不动产权第XXX号  （也可填写土地证，若都没有可填“无”）"  
        />
        <van-field
          v-model="formData.houseArea"
          label="房屋面积"
          placeholder="请输入面积(m²)"
          type="number"

        />
        <van-field
          v-model="formData.attachmentArea"
          label="附属物面积"
          placeholder="请输入面积(m²)"
          type="number"
 
        />
        <van-field
          v-model="formData.landContractYears"
          label="土地承包年限"
          placeholder="格式:  年-年   例：1980-2050"
        />
        <van-field
          v-model="formData.forestCertificate"
          label="山林权证编号"
          placeholder="请输入编号 如有多本林权证，请依次填写，并以顿号（“、”）分隔"
        />
          <!-- 山林区域 -->
        <van-field
          v-model="formData.forestRegion"
          label="山林所在区域"
          is-link
          readonly
          @click="showForestRegionPicker = true"
        />
        <van-field
          v-model="formData.forestArea"
          label="山林面积"
          placeholder="请输入山林面积(单位：亩)"
          type="number"
        />
        <van-field
          v-model="formData.underforestCrops"
          label="林下作物种类及面积"
          placeholder="请输入作物种类及面积"
        />

        <!-- 证件拍照 -->
        <van-field label="房屋所有权证" readonly >
          <template #input>
            <van-uploader
              v-model="formData.houseCertificateImgs"
              :max-count="5"
              multiple
              :after-read="(file) => afterRead(file, 'house_certificate')"
              :before-delete="beforeDelete"
              @oversize="onOversize"
            />
          </template>
        </van-field>
        <van-field label="山林权证" readonly>
          <template #input>
            <van-uploader
              v-model="formData.forestCertificateImgs"
              :max-count="5"
              multiple
              :after-read="(file) => afterRead(file, 'forest_certificate')"
              :before-delete="beforeDelete"
              @oversize="onOversize"
            />
          </template>
        </van-field>
        <van-field label="耕地权证" readonly>
          <template #input>
            <van-uploader
              v-model="formData.farmlandCertificateImgs"
              :max-count="5"
              multiple
              :after-read="(file) => afterRead(file, 'farmland_certificate')"
              :before-delete="beforeDelete"
              @oversize="onOversize"
            />
          </template>
        </van-field>
      </van-cell-group>

      <!-- 第5页：耕地与其他住房 -->
      <van-cell-group v-if="showSection(5)" title="耕地与其他住房">
        <van-field
          v-model="formData.farmlandCertificate"
          label="耕地权证编号"
          placeholder="请输入耕地权证编号：  如有多本林权证，请依次填写，并以顿号（“、”）分隔"
        />
          <!-- 耕地区域 -->
      <van-field
        v-model="formData.farmlandRegion"
        label="耕地所在区域"
        is-link
        readonly
        @click="showFarmlandRegionPicker = true"
      />
        <van-field
          v-model="formData.farmlandArea"
          label="耕地面积"
          placeholder="请输入面积(单位：亩)"
          type="number"
        />
        <van-field
          v-model="formData.farmlandCrops"
          label="耕地作物种类及面积"
          placeholder="请输入耕地作物种类及面积"
        />
        <van-field name="switch" label="另建(购)住房">
          <template #input>
            <van-switch v-model="formData.hasOtherHouse" size="20" />
          </template>
        </van-field>
        <van-field
          v-if="formData.hasOtherHouse"
          v-model="formData.otherHouseArea"
          label="面积"
          placeholder="请输入面积(单位：m²)"
          type="number"
        />
        <van-field
          v-if="formData.hasOtherHouse"
          v-model="formData.otherHouseLocation"
          label="具体位置"
          placeholder="请输入具体位置"
        />
      </van-cell-group>

      <!-- 第6页：需求与确认 -->
      <van-cell-group v-if="showSection(6)" title="需求与确认">
        <van-field
          v-model="formData.suggestions"
          rows="3"
          autosize
          label="对教育、社区医疗、社区公共服务设施、文体活动的需求和建议"
          type="textarea"
          placeholder="请输入您的需求和意见"
        />
        <van-field
          v-model="formData.signature"
          label="签名"
          placeholder="点击签名"
          readonly
          is-link
          @click="showSignaturePad = true"
          required
        />
      </van-cell-group>

      <!-- 第7页：信息总览 -->
      <van-cell-group v-if="showSection(7)" title="信息总览&nbsp;&nbsp;请确认信息是否正确填写！ 若需修改 请通过页面下方翻页按钮返回相应页进行修改">
        <!-- 基本信息 -->
        <van-cell title="户主" :value="formData.householder || '未填写'" />
        <van-cell title="房屋所在区域" :value="formData.householderRegion || '未填写'" />
        <van-cell title="房屋地址（手动输入）" :value="formData.locationManual || '未填写'" />
        <van-cell title="镇" :value="formData.town || '未填写'" />
        <van-cell title="村" :value="formData.village || '未填写'" />
        <van-cell title="小组" :value="formData.group_name || '未填写'" />
        <van-cell title="是否低保" :value="formData.isLowIncome || '未填写'" />
        <van-cell title="联系电话" :value="formData.phone || '未填写'" />
        <van-cell title="调查人员" :value="formData.investigator || '未填写'" />
        <van-cell title="填表日期" :value="formData.date || '未填写'" />
        <van-cell title="房屋坐标" :value="formData.location || '未填写'" />

        <!-- 家庭经济情况 -->
        <van-cell-group title="家庭经济情况">
          <van-cell
            title="家庭年总收入"
            :value="formData.totalIncome ? `${formData.totalIncome} 万元` : '未填写'"
          />
          <van-cell
            title="种植收入"
            :value="formData.incomeSources.planting ? `${formData.incomeSources.planting} 万元` : '未填写'"
          />
          <van-cell
            title="养殖收入"
            :value="formData.incomeSources.breeding ? `${formData.incomeSources.breeding} 万元` : '未填写'"
          />
          <van-cell
            title="外出务工收入"
            :value="formData.incomeSources.migrantWork ? `${formData.incomeSources.migrantWork} 万元` : '未填写'"
          />
        </van-cell-group>

        <!-- 家庭成员 -->
        <van-cell-group title="家庭成员">
          <div v-for="(member, index) in formData.familyMembers" :key="index">
            <van-cell :title="`成员 ${index + 1}`" />
            <van-cell title="姓名" :value="member.name || '未填写'" />
            <van-cell title="性别" :value="member.gender || '未填写'" />
            <van-cell title="民族" :value="member.ethnicity || '未填写'" />
            <van-cell title="身份证号" :value="member.idNumber || '未填写'" />
            <van-cell title="年龄" :value="member.age || '未填写'" />
            <van-cell
              title="政治面貌"
              :value="member.politicalStatus || '未填写'"
            />
            <van-cell title="教育程度" :value="member.education || '未填写'" />
            <van-cell title="工作单位" :value="member.workUnit || '未填写'" />
            <van-cell
              title="收入"
              :value="member.income ? `${member.income} 万元` : '未填写'"
            />
            <van-cell title="健康状况" :value="member.health || '未填写'" />
          </div>
        </van-cell-group>

        <!-- 房屋及土地情况 -->
        <van-cell-group title="房屋及土地情况">
          <van-cell
            title="房屋所有权证编号"
            :value="formData.houseCertificate || '未填写'"
          />
          <van-cell
            title="房屋面积"
            :value="formData.houseArea ? `${formData.houseArea} 平方米` : '未填写'"
          />
          <van-cell
            title="附属物面积"
            :value="formData.attachmentArea ? `${formData.attachmentArea} 平方米` : '未填写'"
          />
          <van-cell
            title="土地承包年限"
            :value="formData.landContractYears || '未填写'"
          />
          <van-cell
            title="山林权证编号"
            :value="formData.forestCertificate || '未填写'"
          />
          <van-cell title="山林所在区域" :value="formData.forestRegion || '未填写'" />
          <van-cell
            title="山林面积"
            :value="formData.forestArea ? `${formData.forestArea} 亩` : '未填写'"
          />
          <van-cell
            title="林下种植作物"
            :value="formData.underforestCrops || '未填写'"
          />
          <van-cell
            title="耕地权证编号"
            :value="formData.farmlandCertificate || '未填写'"
          />
          <van-cell title="耕地所在区域" :value="formData.farmlandRegion || '未填写'" />
          <van-cell
            title="耕地面积"
            :value="formData.farmlandArea ? `${formData.farmlandArea} 亩` : '未填写'"
          />
          <van-cell
            title="耕地种植作物"
            :value="formData.farmlandCrops || '未填写'"
          />
        </van-cell-group>

        <!-- 证件图片预览 -->
        <van-cell-group title="已上传图片">
          <van-cell
            v-for="(img, idx) in allImgs"
            :key="idx"
            :title="img.label"
            :value="img.urls.length ? `${img.urls.length}张` : '未上传'"
          />
        </van-cell-group>

        <!-- 建议和签名 -->
        <van-cell-group title="建议和签名">
          <van-cell
            title="建议和意见"
            :value="formData.suggestions || '未填写'"
          />
          <van-cell
            title="签名"
            :value="formData.signature ? '已签名' : '未签名'"
          />
        </van-cell-group>
      </van-cell-group>

      <!-- 分页控制按钮 -->
      <div class="page-controls">
        <van-button
          v-if="currentPage > 1"
          plain
          type="default"
          block
          @click="prevPage"
          >上一页</van-button
        >
        <van-button
          v-if="!isLastPage"
          type="primary"
          block
          @click="nextPage"
          >下一页</van-button
        >
        <van-button
          v-if="isLastPage"
          type="primary"
          block
          :loading="loading"
          @click="onSubmit"
          >提交</van-button
        >
      </div>
    </van-form>

    <!-- 区域选择器 -->
    <van-popup v-model:show="showHouseholderRegionPicker" position="bottom">
      <van-picker
        :columns="regionOptions"
        @confirm="onHouseholderRegionConfirm"
        @cancel="showHouseholderRegionPicker = false"
      />
    </van-popup>
        <van-popup v-model:show="showFarmlandRegionPicker" position="bottom">
      <van-picker
        :columns="regionOptions"
        @confirm="onFarmlandRegionConfirm"
        @cancel="showFarmlandRegionPicker = false"
      />
    </van-popup>
        <van-popup v-model:show="showForestRegionPicker" position="bottom">
      <van-picker
        :columns="regionOptions"
        @confirm="onForestRegionConfirm"
        @cancel="showForestRegionPicker = false"
      />
    </van-popup>

    <!-- 低保选择器 -->
    <van-popup v-model:show="showIncomePicker" position="bottom">
      <van-picker
        :columns="incomeColumns"
        @confirm="onIncomeConfirm"
        @cancel="showIncomePicker = false"
      />
    </van-popup>

    <!-- 签名板 -->
    <van-popup v-model:show="showSignaturePad" position="bottom" round>
      <signature-pad
        @confirm="onSignatureConfirm"
        @cancel="showSignaturePad = false"
      />
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  showToast,
  showLoadingToast,
  closeToast,
  showConfirmDialog
} from 'vant'
import axios from 'axios'
import { useFormStore } from '../stores/formStore'
import FormHeader from '../components/FormHeader.vue'
import { storeToRefs } from 'pinia'

const router = useRouter()
const formStore = useFormStore()
const { formData, currentPage, isLastPage } = storeToRefs(formStore)

const loading = ref(false)
const showIncomePicker = ref(false)
const showSignaturePad = ref(false)

const showHouseholderRegionPicker = ref(false)
const showFarmlandRegionPicker = ref(false)
const showForestRegionPicker = ref(false)


const regionOptions = [
  { text: '保护区外', value: '保护区外' },
  { text: '核心区',   value: '核心区' },
  { text: '缓冲区',   value: '缓冲区' },
  { text: '试验区',   value: '试验区' },
  { text: '无',   value: '无' }
]

const onHouseholderRegionConfirm = ({ selectedOptions }: any) => {
  formData.value.householderRegion = selectedOptions[0].value
  showHouseholderRegionPicker.value = false
}
const onFarmlandRegionConfirm = ({ selectedOptions }: any) => {
  formData.value.farmlandRegion = selectedOptions[0].value
  showFarmlandRegionPicker.value = false
}
const onForestRegionConfirm = ({ selectedOptions }: any) => {
  formData.value.forestRegion = selectedOptions[0].value
  showForestRegionPicker.value = false
}
const incomeColumns = [
  { text: '是', value: '是' },
  { text: '否', value: '否' }
]

const showSection = (page: number) => currentPage.value === page

/* 所有图片汇总，信息总览用 */
const allImgs = computed(() => [
  { label: '房屋所有权证', urls: formData.value.houseCertificateImgs },
  { label: '山林权证', urls: formData.value.forestCertificateImgs },
  { label: '耕地权证', urls: formData.value.farmlandCertificateImgs },
  { label: '身份证正面', urls: formData.value.idFrontImgs },
  { label: '身份证反面', urls: formData.value.idBackImgs }
])

// 添加图片上传相关的状态和方法
const uploading = ref(false)

const afterRead = async (file: any, imgType: string) => {
  if (uploading.value || !formData.value.householderIdNumber) {
    showToast('请先填写户主身份证号')
    return
  }

  uploading.value = true
  file.status = 'uploading'
  file.message = '上传中...'

  try {
    const formDataObj = new FormData()
    formDataObj.append('files', file.file)
    formDataObj.append('householderIdNumber', formData.value.householderIdNumber)
    formDataObj.append('img_type', imgType)

    const { data } = await axios.post('http://127.0.0.1:8000/api/upload-images', formDataObj, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })

    if (data.success) {
      file.status = 'done'
      file.message = '上传成功'
      file.url = data.data[0].url
      
      // 更新对应的图片数组
      updateImageArray(imgType, data.data[0].url)
    } else {
      throw new Error(data.message)
    }
  } catch (error: any) {
    file.status = 'failed'
    file.message = '上传失败'
    showToast(error.response?.data?.detail || '上传失败')
  } finally {
    uploading.value = false
  }
}

const updateImageArray = (imgType: string, url: string) => {
  switch (imgType) {
    case 'id_front':
      if (!formData.value.idFrontImgs.some(img => img.url === url)) {
        formData.value.idFrontImgs.push({ url })
      }
      break
    case 'id_back':
      if (!formData.value.idBackImgs.some(img => img.url === url)) {
        formData.value.idBackImgs.push({ url })
      }
      break
    case 'house_certificate':
      if (!formData.value.houseCertificateImgs.some(img => img.url === url)) {
        formData.value.houseCertificateImgs.push({ url })
      }
      break
    case 'forest_certificate':
      if (!formData.value.forestCertificateImgs.some(img => img.url === url)) {
        formData.value.forestCertificateImgs.push({ url })
      }
      break
    case 'farmland_certificate':
      if (!formData.value.farmlandCertificateImgs.some(img => img.url === url)) {
        formData.value.farmlandCertificateImgs.push({ url })
      }
      break
  }
}

const onOversize = () => {
  showToast('图片大小不能超过5MB')
}

// const onRegionConfirm = ({
//   selectedOptions
// }: {
//   selectedOptions: { text: string; value: string }[]
// }) => {
//   if (selectedOptions[0]) {
//     formData.value.householderRegion = selectedOptions[0].value
//     showRegionPicker.value = false
//   }
// }

const onIncomeConfirm = ({
  selectedOptions
}: {
  selectedOptions: { text: string; value: string }[]
}) => {
  if (selectedOptions[0]) {
    formData.value.isLowIncome = selectedOptions[0].value
    showIncomePicker.value = false
  }
}



const addMember = () => {
  formData.value.familyMembers.push({
    name: '',
    gender: '',
    ethnicity: '',
    idNumber: '',
    age: '',
    politicalStatus: '',
    education: '',
    workUnit: '',
    income: '',
    health: ''
  })
}

const removeMember = (index: number) => {
  if (formData.value.familyMembers.length > 1) {
    formData.value.familyMembers.splice(index, 1)
  } else {
    showConfirmDialog({
      message: '至少保留一名家庭成员！',
      showCancelButton: false
    })
  }
}

const getLocation = () => {
  showLoadingToast({ message: '获取位置中...', forbidClick: true })
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        // 直接输出 WGS-84
        formData.value.location = `WGS-84 ${coords.longitude.toFixed(
          6
        )}, ${coords.latitude.toFixed(6)}`
        closeToast()
      },
      (error) => {
        closeToast()
        showToast({
          message: `获取位置失败: ${error.message}`,
          className: 'custom-toast'
        })
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  } else {
    showConfirmDialog({
      message: '浏览器不支持地理位置',
      showCancelButton: false
    })
  }
}

const onSignatureConfirm = (signature: string) => {
  formData.value.signature = signature
  showSignaturePad.value = false
}

const updateGender = ({ index, gender }: { index: number; gender: string }) => {
  formData.value.familyMembers[index].gender = gender
}

const validateCurrentPage = (page: number): boolean => {
  switch (page) {
    case 1:
      if (
        !formData.value.householder ||
        !formData.value.town ||
        !formData.value.village ||
        !formData.value.group_name ||
        !formData.value.isLowIncome ||
        !formData.value.phone ||
        !formData.value.investigator ||
        !formData.value.householderIdNumber 


      ) {
        showConfirmDialog({
          message: '请检查！ 字段需填写完整',
          showCancelButton: false
        })
        return false
      }
      if (!/^1[3-9]\d{9}$/.test(formData.value.phone)) {
        showConfirmDialog({
          message: '请输入正确的联系电话！',
          showCancelButton: false
        })
        return false
      }
      if (!/^\d{17}[\dXx]$/.test(formData.value.householderIdNumber)) {
        showConfirmDialog({
          message: '请输入正确的18位身份证号码！',
          showCancelButton: false
        })
        return false
      }
      return true

    case 2:
      if (!formData.value.totalIncome) {
        showConfirmDialog({
          message: '请填写家庭年总收入',
          showCancelButton: false
        })
        return false
      }
      return true

    case 3:
      if (
        formData.value.familyMembers.length === 0 ||
        formData.value.familyMembers.some(
          (m) =>
            !m.name ||
            !m.gender ||
            !m.idNumber ||
            !m.age ||
            !m.education ||
            !m.income ||
            !m.health
        )
      ) {
        showConfirmDialog({
          message:
            '请将信息填写完整',
          showCancelButton: false
        })
        return false
      }
      return true

    case 4:
      return true
    case 5:
      return true

    case 6:
      if (!formData.value.signature) {
        showConfirmDialog({
          message: '请完成签名',
          showCancelButton: false
        })
        return false
      }
      return true

    default:
      return true
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const nextPage = () => {
  if (currentPage.value < 7 && validateCurrentPage(currentPage.value)) {
    currentPage.value++
  }
}

const onSubmit = async () => {
  loading.value = true
  try {
    const { data } = await axios.get(`http://127.0.0.1:8000/api/check-number`, {
      params: { householderIdNumber: formData.value.householderIdNumber }
    })
    const { exists, id } = data
    if (exists && id) {
      try {
        await showConfirmDialog({
          title: '提示',
          message: '该户主已填写过一份数据，是否覆盖？'
        })
        await axios.put(`http://127.0.0.1:8000/api/update/${id}`, sanitizePayload(formData.value))
        await showConfirmDialog({
          message: '数据已覆盖',
          showCancelButton: false
        })
        router.push('/success')
      } catch {
        await showConfirmDialog({
          message: '已取消提交',
          showCancelButton: false
        })
      }
    } else {
      await axios.post('http://127.0.0.1:8000/api/submit', sanitizePayload(formData.value))
      await showConfirmDialog({
        message: '提交成功',
        showCancelButton: false
      })
      router.push('/success')
    }
  } catch (err: any) {
    await showConfirmDialog({
      message: '提交失败',
      showCancelButton: false
    })
  } finally {
    loading.value = false
  }
}
// 添加删除图片的方法
const beforeDelete = (): Promise<boolean> =>
  showConfirmDialog({ message: '确定删除这张图片吗？' })
    .then(() => true)
    .catch(() => false);

const sanitizePayload = (raw: any) => {
  const clone = JSON.parse(JSON.stringify(raw))

  // 不再转为Number，保持字符串
  // 空字符串转为null（仅对Optional字段）
  const toNullIfEmpty = (v: any) => (v === '' ? null : v)

  // Optional数值字段
  const optionalFields = ['forestArea', 'farmlandArea', 'otherHouseArea', 'underforestCrops', 'farmlandCrops']
  optionalFields.forEach(k => {
    if (k in clone) {
      clone[k] = toNullIfEmpty(clone[k])
    }
  })

  // incomeSources
  if (clone.incomeSources) {
    ['planting', 'breeding', 'migrantWork'].forEach(k => {
      clone.incomeSources[k] = toNullIfEmpty(clone.incomeSources[k])
    })
  }

  // 家庭成员 income
  clone.familyMembers?.forEach((m: any) => {
    m.income = toNullIfEmpty(m.income)
  })

  return clone
}
</script>

<style scoped>
.van-toast {
  min-width: 250px;
  background-color: #333;
  color: #fff;
  border-radius: 10px;
}
.custom-toast {
  min-width: 200px;
  background-color: #4caf50;
  color: #fff;
  border-radius: 8px;
}
.progress-container {
  background: white;
  padding: 16px;
  margin-bottom: 16px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.progress-text {
  text-align: center;
  margin-top: 8px;
  font-size: 14px;
  color: #666;
}
.compact-fields {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 0 16px;
}
.form-header {
  margin: 0 auto 20px;
  max-width: 800px;
  padding: 18px 20px;
  border-radius: 16px 16px 0 0;
  background: linear-gradient(135deg, #0da146, #19d22f);
  color: #fff;
  box-shadow: 0 4px 12px rgba(73, 116, 181, 0.25);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
  letter-spacing: 0.5px;
}
.form-container {
  padding: 16px;
  background: #f7f8fa;
  min-height: 100vh;
}
.form-content {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
}
.van-cell-group {
  margin-bottom: 20px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.van-cell-group__title {
  padding: 12px 16px;
  font-size: 16px;
  font-weight: 500;
  color: #333;
  background: #f5f5f5;
}
.van-field {
  padding: 12px 16px;
}
.add-member-btn {
  margin: 16px 0;
  border-radius: 8px;
}
.page-controls {
  display: flex;
  gap: 12px;
  margin: 20px 0;
  padding: 0 10px;
  position: sticky;
  bottom: 20px;
  background: white;
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}
@media (max-width: 375px) {
  .form-content {
    padding: 12px;
  }
  .page-controls {
    flex-wrap: wrap;
  }
  .page-controls .van-button {
    flex: 1 0 40%;
  }
}
</style>