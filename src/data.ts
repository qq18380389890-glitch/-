export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  details: {
    role: string;
    highlights: string[];
  };
}

export const PROJECTS: Project[] = [
  {
    id: "aigc-canvas",
    title: "灵感画布 (Inspiration Canvas)",
    category: "AIGC 生产力操作系统",
    description: "下一代节点式全模态 AIGC 生产力工具。定义从 0 到 1 的体验架构，提出 “LOD 降噪” 原则，将产品首单转化时间逼近于 0。",
    tags: ["AIGC", "无限画布", "交互系统"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1600",
    details: {
      role: "UX/UI 设计负责人",
      highlights: [
        "针对复杂画布连线，构建“物理降维+数据流向可视”机制",
        "设计基于大模型算力波动的容错与“静默退还”信任闭环",
        "引入叠层微缩图，大幅降低复杂系统的视觉认知负荷"
      ]
    }
  },
  {
    id: "pipeline-saas",
    title: "小智协同平台 (SaaS Pipeline)",
    category: "B端复杂系统 / 管线流程",
    description: "将管线方法论转化为可配置的图形化流程。支持流程编排、变更同步与产出集成，显著提升流程可视性和执行一致性。",
    tags: ["SaaS", "管线管理", "效率工具"],
    image: "https://images.unsplash.com/photo-1551288049-bbdac8a28a1e?auto=format&fit=crop&q=80&w=1600",
    details: {
      role: "主导设计师",
      highlights: [
        "实现任务定向派发与人事匹配，提供清晰的个人工作视图",
        "依托数据看板生成项目状态报告，辅助决策与持续优化",
        "制定全套 B 端复杂系统的视觉与交互规范"
      ]
    }
  },
  {
    id: "intranet",
    title: "企业数字化内网 (Digital Intranet)",
    category: "公司内网改造",
    description: "老旧内网系统的现代化升级。构建既具备工作台功能又兼容多板块的平台网站，为全球工作室提供统一体验。",
    tags: ["数字化转型", "B端交互", "体验升级"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600",
    details: {
      role: "UX 设计师",
      highlights: [
        "采用 1440px 有效区设计，确保跨屏幕尺寸的统一还原",
        "沉淀标准化 UI 组件库，提升多元板块的开发与迭代效率",
        "优化导航层级，平衡基础功能与高频工作入口的可见性"
      ]
    }
  }
];
