// src/stores/formStore.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

interface FormData {
  householder: string; //户主姓名
  householderRegion: string; //住房所在地区
  locationManual: string; //住房所在地区（手动输入）
  town: string;       // 镇
  village: string;    // 村
  group_name: string;      // 小组
  isLowIncome: string;//是否低保
  phone: string;//联系电话
  investigator: string; // 调查人员
  householderIdNumber: string;   // 户主身份证号
  date: string;
  houseCertificateImgs: { url: string }[]
  forestCertificateImgs: { url: string }[]
  farmlandCertificateImgs: { url: string }[]
  idFrontImgs: { url: string }[]
  idBackImgs: { url: string }[]
  

  //第2页
  totalIncome: string;//家庭年总收入
  incomeSources: {
    planting: string;//种植收入
    breeding: string;//养殖收入
    migrantWork: string;//外出务工收入
  };
  //第3页
  familyMembers: Array<{ //家庭成员信息
    name: string;
    gender: string;
    ethnicity: string;
    idNumber: string;
    age: string;
    politicalStatus: string;
    education: string;
    workUnit: string;
    income: string;
    health: string;
  }>;

  //第4页
  houseCertificate: string; //房屋所有权证编号
  houseArea: string;//房屋面积
  attachmentArea: string;// 附属物面积
  landContractYears: string;//土地承包年限
  forestCertificate: string;//山林权证编号
  forestRegion: string;        // 山林所在区域
  forestArea: string;//山林面积
  underforestCrops: string;//林下种植作物种类及面积
  farmlandCertificate: string;//耕地权证编号
  farmlandRegion: string;      // 水田所在区域
  farmlandArea: string;//耕地面积
  farmlandCrops: string; //耕地种植作物种类及面积

  //第5页
  hasOtherHouse: boolean;//是否有其他房屋
  otherHouseArea: string;//其他房屋面积
  otherHouseLocation: string; //其他房屋位置

  //第6页
  suggestions: string;//建议和意见
  location: string;//所在位置
  signature: string;//签名


}

export const useFormStore = defineStore('form', () => {
  const formData = ref<FormData>({
    householder: '',
    householderRegion: '',
    town: '',
    village: '',
    group_name: '',
    isLowIncome: '',
    phone: '',
    investigator: '',
    householderIdNumber: '',

    date: new Date().toLocaleDateString('en-CA'), // 2025-08-20
    houseCertificateImgs: [],
    forestCertificateImgs: [],
    farmlandCertificateImgs: [],
    idFrontImgs: [],
    idBackImgs: [],
    totalIncome: null as any,
    incomeSources: { planting: '', breeding: '', migrantWork: '' },
    familyMembers: [{ name: '', gender: '', ethnicity: '', idNumber: '', age: '', politicalStatus: '', education: '', workUnit: '', income: '', health: '' }],
    houseCertificate: '',
    houseArea: '',
    attachmentArea: '',
    landContractYears: '',
    forestCertificate: '',
    forestArea: '',
    underforestCrops: '',
    farmlandCertificate: '',
    farmlandRegion: '',
    forestRegion: '',
    farmlandArea: '',
    farmlandCrops: '',
    hasOtherHouse: false,
    otherHouseArea: '',

    otherHouseLocation: '',
    suggestions: '',
    location: '',
    locationManual: '',
    signature: ''
  })

  const currentPage = ref(1)
  const totalPages = 7
  const isLastPage = computed(() => currentPage.value === totalPages)
  const progress = computed(() => Math.round((currentPage.value / totalPages) * 100))

  

  return { formData, currentPage, isLastPage, progress }
})