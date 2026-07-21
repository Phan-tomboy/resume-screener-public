// 模拟数据类型定义与预设数据

export type Recommendation = 'strong_recommend' | 'talent_pool' | 'not_suitable';

export interface ScoreWeights {
  experience: number; // 专业/经验匹配权重
  skills: number; // 核心技能匹配权重
  projects: number; // 项目/成果质量权重
  collaboration: number; // 沟通与协作权重
}

export interface Job {
  id: string;
  name: string;
  department: string;
  responsibilities: string;
  requirementsMust: string[];
  requirementsPreferred: string[];
  weights: ScoreWeights;
  createdAt: string;
}

export interface EvaluationDimensions {
  experience: number;
  skills: number;
  projects: number;
  collaboration: number;
}

export interface Evaluation {
  overallScore: number;
  dimensions: EvaluationDimensions;
  strengths: string[];
  risks: string[];
  recommendation: Recommendation;
  interviewQuestions: string[];
  summary: string;
}

export interface Resume {
  id: string;
  candidateName: string;
  jobId: string;
  fileName: string;
  uploadTime: string;
  status: 'pending' | 'evaluated';
  evaluation?: Evaluation;
}

// ========== 预设岗位数据 ==========

export const initialJobs: Job[] = [
  {
    id: 'job-1',
    name: '高级前端工程师',
    department: '技术部',
    responsibilities:
      '1. 负责公司核心产品前端架构设计与开发\n2. 主导性能优化与工程化建设\n3. 参与技术选型与 Code Review\n4. 指导初级工程师成长',
    requirementsMust: [
      '5年以上前端开发经验',
      '精通 React/Vue 等主流框架',
      '深入理解 TypeScript',
      '熟悉 Webpack/Vite 等构建工具',
    ],
    requirementsPreferred: [
      '有大型 SaaS 项目经验',
      '有前端团队管理经验',
      '开源项目贡献者',
      '有 SSR/SSG 实践经验',
    ],
    weights: { experience: 30, skills: 30, projects: 20, collaboration: 20 },
    createdAt: '2025-01-15T09:00:00Z',
  },
  {
    id: 'job-2',
    name: '产品经理（增长方向）',
    department: '产品部',
    responsibilities:
      '1. 负责用户增长策略制定与落地\n2. 设计 A/B 实验并推动数据驱动决策\n3. 跨部门协作推动产品迭代\n4. 分析用户行为数据，挖掘增长机会',
    requirementsMust: [
      '3年以上互联网产品经验',
      '有用户增长相关经验',
      '熟练使用数据分析工具',
      '具备较强的逻辑思维和数据敏感度',
    ],
    requirementsPreferred: [
      '有 DAU 千万级产品经验',
      '熟悉 SQL 或 Python 数据分析',
      '有从 0 到 1 产品经验',
    ],
    weights: { experience: 25, skills: 25, projects: 30, collaboration: 20 },
    createdAt: '2025-01-20T14:30:00Z',
  },
  {
    id: 'job-3',
    name: 'UI/UX 设计师',
    department: '设计部',
    responsibilities:
      '1. 负责产品界面视觉设计与交互设计\n2. 建立和维护设计规范系统\n3. 参与用户研究与可用性测试\n4. 与前端紧密协作确保设计还原度',
    requirementsMust: [
      '3年以上 UI/UX 设计经验',
      '精通 Figma/Sketch 等设计工具',
      '有完整产品从 0 到 1 设计经验',
      '具备良好的设计审美与排版能力',
    ],
    requirementsPreferred: ['有设计系统搭建经验', '会动效设计', '有前端基础'],
    weights: { experience: 20, skills: 35, projects: 30, collaboration: 15 },
    createdAt: '2025-01-25T10:15:00Z',
  },
];

// ========== 预设简历与评估数据 ==========

export const initialResumes: Resume[] = [
  {
    id: 'resume-1',
    candidateName: '张明',
    jobId: 'job-1',
    fileName: '张明_高级前端工程师.pdf',
    uploadTime: '2025-07-18T08:30:00Z',
    status: 'evaluated',
    evaluation: {
      overallScore: 87,
      dimensions: { experience: 85, skills: 92, projects: 80, collaboration: 88 },
      strengths: [
        '7年前端经验，深度参与多个大型 SaaS 项目从 0 到 1 的建设',
        'React 生态精通，有自定义 Hooks 库和组件库开源经验',
        '主导过前端性能优化项目，首屏加载提升 60%',
      ],
      risks: ['近 2 年偏向技术管理，一线编码量有所下降'],
      recommendation: 'strong_recommend',
      interviewQuestions: [
        '请详细描述你在性能优化项目中采用的具体策略和衡量指标',
        '你如何看待前端工程化未来的发展趋势？',
      ],
      summary:
        '候选人技术深度和广度均表现优秀，有丰富的项目实战经验和团队协作能力，与岗位高度匹配。',
    },
  },
  {
    id: 'resume-2',
    candidateName: '李华',
    jobId: 'job-1',
    fileName: '李华_前端开发.pdf',
    uploadTime: '2025-07-18T09:15:00Z',
    status: 'evaluated',
    evaluation: {
      overallScore: 68,
      dimensions: { experience: 60, skills: 75, projects: 65, collaboration: 72 },
      strengths: [
        'TypeScript 和 React 基础扎实，代码质量较好',
        '有参与中型项目的完整开发周期经验',
      ],
      risks: ['前端经验仅 3 年，未达到 5 年要求', '缺少大型项目架构设计经验'],
      recommendation: 'talent_pool',
      interviewQuestions: [
        '请分享一个你遇到的最复杂的前端技术问题及解决方案',
        '你对前端架构设计有什么理解和实践？',
      ],
      summary:
        '候选人基础技能达标但经验尚浅，可作为中级岗位储备人才，建议进入人才库观察。',
    },
  },
  {
    id: 'resume-3',
    candidateName: '王芳',
    jobId: 'job-2',
    fileName: '王芳_产品经理.pdf',
    uploadTime: '2025-07-18T10:00:00Z',
    status: 'evaluated',
    evaluation: {
      overallScore: 91,
      dimensions: { experience: 88, skills: 85, projects: 95, collaboration: 92 },
      strengths: [
        '5年产品经验，主导过 DAU 从 50 万到 500 万的增长项目',
        '数据驱动决策能力强，有丰富的 A/B 实验设计经验',
        '跨部门协作能力强，有带领 10 人产品团队的经验',
      ],
      risks: [],
      recommendation: 'strong_recommend',
      interviewQuestions: [
        '请描述你主导的最成功的增长实验，从假设到结果的全过程',
        '你如何平衡短期增长指标与长期用户体验？',
      ],
      summary:
        '候选人在增长方向经验丰富，项目成果突出，数据思维和协作能力俱佳，强烈推荐面试。',
    },
  },
  {
    id: 'resume-4',
    candidateName: '赵强',
    jobId: 'job-2',
    fileName: '赵强_产品经理简历.docx',
    uploadTime: '2025-07-18T11:20:00Z',
    status: 'evaluated',
    evaluation: {
      overallScore: 45,
      dimensions: { experience: 40, skills: 50, projects: 42, collaboration: 48 },
      strengths: ['对产品工作有基本认知，学习意愿较强'],
      risks: [
        '产品经验仅 1 年，远低于 3 年要求',
        '缺乏数据分析和增长相关实践经验',
        '过往项目以执行为主，缺少策略层面的参与',
      ],
      recommendation: 'not_suitable',
      interviewQuestions: [
        '你如何看待数据驱动和直觉驱动在产品决策中的关系？',
        '请描述一个你参与的产品迭代过程及你的具体贡献',
      ],
      summary:
        '候选人经验与岗位要求差距较大，暂不匹配当前岗位，建议后续关注其成长。',
    },
  },
  {
    id: 'resume-5',
    candidateName: '陈静',
    jobId: 'job-3',
    fileName: '陈静_UI设计师.pdf',
    uploadTime: '2025-07-18T14:00:00Z',
    status: 'evaluated',
    evaluation: {
      overallScore: 78,
      dimensions: { experience: 75, skills: 85, projects: 72, collaboration: 80 },
      strengths: [
        '4年设计经验，作品集风格统一且有较高的完成度',
        'Figma 熟练度高，有设计系统搭建经验',
        '有动效设计能力，理解前端实现原理',
      ],
      risks: ['缺少 B 端复杂业务的设计经验'],
      recommendation: 'strong_recommend',
      interviewQuestions: [
        '请展示你的设计系统并说明你在其中承担的角色',
        '你如何处理设计还原度与开发效率之间的平衡？',
      ],
      summary:
        '候选人设计能力扎实，工具熟练度高，有一定的前端理解力，与岗位匹配度较高。',
    },
  },
  {
    id: 'resume-6',
    candidateName: '刘伟',
    jobId: 'job-1',
    fileName: '刘伟_前端工程师.pdf',
    uploadTime: '2025-07-19T08:45:00Z',
    status: 'pending',
  },
  {
    id: 'resume-7',
    candidateName: '孙莉',
    jobId: 'job-3',
    fileName: '孙莉_视觉设计师.docx',
    uploadTime: '2025-07-19T09:30:00Z',
    status: 'pending',
  },
];

// ========== 评估逻辑 ==========

// 根据候选人姓名生成确定性随机分数
function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

// 模拟 AI 评估：基于候选人姓名和岗位生成评分
export function generateEvaluation(candidateName: string, jobId: string, weights: ScoreWeights): Evaluation {
  const seed = hashString(candidateName + jobId);

  const dimensions: EvaluationDimensions = {
    experience: Math.round(40 + seededRandom(seed + 1) * 55),
    skills: Math.round(40 + seededRandom(seed + 2) * 55),
    projects: Math.round(35 + seededRandom(seed + 3) * 60),
    collaboration: Math.round(45 + seededRandom(seed + 4) * 50),
  };

  const overallScore = Math.round(
    (dimensions.experience * weights.experience +
      dimensions.skills * weights.skills +
      dimensions.projects * weights.projects +
      dimensions.collaboration * weights.collaboration) /
      100,
  );

  // 生成优势
  const strengthPool = [
    `${dimensions.experience > 70 ? '丰富' : '有一定'}的行业经验，对岗位领域有深入理解`,
    `${dimensions.skills > 70 ? '精通' : '掌握'}核心技术栈，代码质量${dimensions.skills > 75 ? '优秀' : '良好'}`,
    `有${dimensions.projects > 70 ? '突出的' : ''}项目成果，${
      dimensions.projects > 75 ? '展现了较强的技术深度' : '具备项目落地能力'
    }`,
    `团队协作${dimensions.collaboration > 75 ? '能力强' : '意识良好'}，沟通表达清晰`,
  ];
  const strengths: string[] = [];
  const sortedDims = [
    { name: 0, value: dimensions.experience },
    { name: 1, value: dimensions.skills },
    { name: 2, value: dimensions.projects },
    { name: 3, value: dimensions.collaboration },
  ].sort((a, b) => b.value - a.value);
  for (let i = 0; i < Math.min(3, sortedDims.filter((d) => d.value >= 55).length); i++) {
    if (strengthPool[sortedDims[i].name]) {
      strengths.push(strengthPool[sortedDims[i].name]);
    }
  }
  if (strengths.length === 0) strengths.push(strengthPool[0]);

  // 生成风险
  const riskPool = [
    '工作经验年限略低于岗位要求',
    '缺少大型项目架构设计经验',
    '技术栈与岗位要求有部分差异',
    '近期待业时间较长，需了解原因',
  ];
  const risks: string[] = [];
  const weakDims = sortedDims.filter((d) => d.value < 55);
  if (weakDims.length > 0) {
    risks.push(riskPool[weakDims[0].name] || riskPool[0]);
  }
  if (overallScore < 60) {
    risks.push('整体匹配度偏低，多项核心能力有待验证');
  }

  // 推荐
  let recommendation: Recommendation;
  if (overallScore >= 75) {
    recommendation = 'strong_recommend';
  } else if (overallScore >= 50) {
    recommendation = 'talent_pool';
  } else {
    recommendation = 'not_suitable';
  }

  // 面试问题
  const questionPool = [
    `请详细描述你在${strengths[0]?.includes('经验') ? '相关领域' : '过往项目'}中最有挑战的一次经历`,
    '你如何看待当前行业的技术/业务发展趋势？',
    '请分享一次你在团队中解决冲突的经历',
    '如果加入团队，你计划在前三个月完成什么目标？',
    '请描述一个你主导的从 0 到 1 的项目过程',
  ];
  const interviewQuestions = [
    questionPool[seed % questionPool.length],
    questionPool[(seed + 2) % questionPool.length],
  ];

  // 摘要
  const summary =
    overallScore >= 75
      ? `候选人整体表现优秀，${strengths[0] || '综合能力突出'}，与岗位高度匹配，建议优先安排面试。`
      : overallScore >= 50
        ? `候选人具备一定的基础能力，${risks[0] || '部分方面有待提升'}，建议进入人才库持续观察。`
        : `候选人与当前岗位匹配度较低，${risks[0] || '核心能力存在差距'}，暂不建议推进。`;

  return {
    overallScore,
    dimensions,
    strengths,
    risks,
    recommendation,
    interviewQuestions,
    summary,
  };
}

// ========== 工具函数 ==========

export function getRecommendationLabel(rec: Recommendation): string {
  switch (rec) {
    case 'strong_recommend':
      return '强烈推荐面试';
    case 'talent_pool':
      return '进入人才库';
    case 'not_suitable':
      return '暂不合适';
  }
}

export function getRecommendationColor(rec: Recommendation): string {
  switch (rec) {
    case 'strong_recommend':
      return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    case 'talent_pool':
      return 'text-amber-600 bg-amber-50 border-amber-200';
    case 'not_suitable':
      return 'text-red-600 bg-red-50 border-red-200';
  }
}

export function getScoreColor(score: number): string {
  if (score >= 75) return 'score-green';
  if (score >= 50) return 'score-yellow';
  return 'score-red';
}

export function getScoreBgColor(score: number): string {
  if (score >= 75) return 'bg-emerald-50 border-emerald-200';
  if (score >= 50) return 'bg-amber-50 border-amber-200';
  return 'bg-red-50 border-red-200';
}

export function getScoreTextColor(score: number): string {
  if (score >= 75) return 'text-emerald-600';
  if (score >= 50) return 'text-amber-600';
  return 'text-red-600';
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

export function formatDateTime(dateStr: string): string {
  const d = new Date(dateStr);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day} ${hours}:${minutes}`;
}
