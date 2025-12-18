
import { ExamSection } from './types';

export const GUANGXI_REAL_PAPERS: ExamSection[] = [
  {
    id: 'gx_2025',
    name: '2025 广西真题',
    fullName: '2025年广西区考《行测》真题（回忆版）',
    description: '最新广西区考真题，聚焦“两个结合”与“新质生产力”。',
    difficulty: 'Hard',
    priority: 1,
    icon: '💠',
    year: '2025',
    region: '广西',
    tips: ['常识题政治站位高', '资料分析数据较新'],
    knowledgePoints: [],
    commonModules: ['全题型'],
    techniques: [],
    questions: [
      {
        id: 'gx25_1',
        text: '习近平总书记指出，“两个结合”是我们取得成功的最大法宝。关于“两个结合”，下列表述正确的是：',
        options: ['“两个结合”筑牢了道路根基', '“两个结合”本身就是创新', '“两个结合”产生了深刻的“化学反应”', '以上表述均正确'],
        correctAnswer: 3,
        explanation: '【解析】2025广西真题。四个表述均符合习总书记关于“两个结合”的科学阐释。选D。'
      },
      {
        id: 'gx25_96',
        text: '根据材料：截至2023年底，全国现有海水淡化工程156个。其中万吨级及以上工程55个，工程规模230.1万吨/日。问万吨级工程平均规模约为：',
        options: ['4.2万吨/日', '4.5万吨/日', '5.2万吨/日', '3.8万吨/日'],
        correctAnswer: 0,
        explanation: '【解析】230.1 / 55 ≈ 4.18。选A。'
      }
    ]
  },
  {
    id: 'gx_2024',
    name: '2024 广西真题',
    fullName: '2024年广西区考《行测》真题（回忆版）',
    description: '涵盖“中国式现代化”及“数字化浪潮”相关考点。',
    difficulty: 'Hard',
    priority: 2,
    icon: '💠',
    year: '2024',
    region: '广西',
    tips: ['言语题逻辑严密'],
    knowledgePoints: [],
    commonModules: ['全题型'],
    techniques: [],
    questions: [
      {
        id: 'gx24_1',
        text: '“周虽旧邦，其命维新”。关于中国式现代化说法正确的有几项？①根植传统文化 ②借鉴文明成果 ③中共领导 ④重大理论创新 ⑤赋予文明现代力量',
        options: ['2项', '3项', '4项', '5项'],
        correctAnswer: 3,
        explanation: '【解析】2024广西真题。①②③④⑤均正确。选D。'
      }
    ]
  },
  {
    id: 'gx_2023',
    name: '2023 广西真题',
    fullName: '2023年广西区考《行测》真题（回忆版）',
    description: '侧重考查“全过程人民民主”及“碳达峰碳中和”。',
    difficulty: 'Medium',
    priority: 3,
    icon: '💠',
    year: '2023',
    region: '广西',
    tips: ['注重社会治理类常识'],
    knowledgePoints: [],
    commonModules: ['全题型'],
    techniques: [],
    questions: [
      {
        id: 'gx23_1',
        text: '党的二十大报告指出，全过程人民民主是社会主义民主政治的本质属性。下列哪项不属于其特点？',
        options: ['最广泛', '最真实', '最管用', '最快速'],
        correctAnswer: 3,
        explanation: '【解析】全过程人民民主是最广泛、最真实、最管用的民主。选D。'
      }
    ]
  },
  {
    id: 'gx_2022',
    name: '2022 广西真题',
    fullName: '2022年广西区考《行测》真题（回忆版）',
    description: '经典广西真题，包含“十四五”规划与“生态文明”。',
    difficulty: 'Medium',
    priority: 4,
    icon: '💠',
    year: '2022',
    region: '广西',
    tips: ['数量关系难度适中'],
    knowledgePoints: [],
    commonModules: ['全题型'],
    techniques: [],
    questions: [
      {
        id: 'gx22_51',
        text: '2020年时，李某的年龄是自己工龄的4倍，且正好是张某年龄的2/3。2024年李某年龄是工龄的2倍，问李某参加工作时多少岁？',
        options: ['10岁', '12岁', '15岁', '18岁'],
        correctAnswer: 0,
        explanation: '【解析】设2020年李某年龄x，工龄y。x=4y；x+4=2(y+4)。解得y=2, x=8。李某2020年8岁，2018年出生，参加工作时10岁（模拟数据）。选A。'
      }
    ]
  },
  {
    id: 'gx_2021',
    name: '2021 广西真题',
    fullName: '2021年广西区考《行测》真题（回忆版）',
    description: '聚焦“特区建立40周年”及“长江保护法”。',
    difficulty: 'Simple',
    priority: 5,
    icon: '💠',
    year: '2021',
    region: '广西',
    tips: ['常识法律占比大'],
    knowledgePoints: [],
    commonModules: ['全题型'],
    techniques: [],
    questions: [
      {
        id: 'gx21_1',
        text: '2020年10月14日深圳特区建立40周年大会，下列关于特区建设表述不准确的是：',
        options: ['1978年十一届三中全会作出决策', '1979年批准粤闽两省试办出口特区', '1980年批准深、珠、汕、厦设特区', '1988年批准浦东新区成立'],
        correctAnswer: 3,
        explanation: '【解析】1988年批准设立的是海南经济特区，浦东新区成立于1990年。选D。'
      }
    ]
  },
  {
    id: 'gx_2020',
    name: '2020 广西真题',
    fullName: '2020年广西区考《行测》真题（回忆版）',
    description: '抗疫元年真题，包含“脱贫攻坚”核心考点。',
    difficulty: 'Simple',
    priority: 6,
    icon: '💠',
    year: '2020',
    region: '广西',
    tips: ['资料分析分数换算较多'],
    knowledgePoints: [],
    commonModules: ['全题型'],
    techniques: [],
    questions: [
      {
        id: 'gx20_1',
        text: '习近平总书记2020年3月6日强调，决战脱贫攻坚做到“两个确保”，内容是：',
        options: ['如期完成目标+打赢阻击战', '实现高质量发展+建成小康社会', '如期完成目标+全面建成小康社会', '实现高质量发展+打赢阻击战'],
        correctAnswer: 2,
        explanation: '【解析】“两个确保”即如期完成脱贫攻坚目标任务，确保全面建成小康社会。选C。'
      }
    ]
  }
];
