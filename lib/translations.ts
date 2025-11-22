
export type Language = 'en' | 'cn';

export const translations = {
  en: {
    nav: {
      github: "GitHub",
      docs: "Docs",
      getStarted: "Get Started"
    },
    hero: {
      badge: "System v1.3.0",
      title1: "VoiceHub",
      title2: "Campus Radio.",
      subtitle: "A pure, audiophile-grade broadcasting system designed for the modern campus.",
    },
    showcase: {
      totalSongs: "Total Songs",
      registeredUsers: "Users",
      todaySchedule: "Today's Schedule",
      weeklyRequests: "Weekly Requests",
      recentActivity: "Recent Activity",
      systemStatus: "System Status",
      quickActions: "Quick Actions",
      manageSchedule: "Manage Schedule",
      newSubmission: "New Song Submission",
      dbConnection: "Database Connection",
      apiService: "API Service",
      normal: "Normal",
      online: "Online"
    },
    features: {
      title1: "Professional",
      title2: "Grade Control.",
      subtitle: "Engineered for stability and ease of use. Manage your station like a pro.",
      cards: [
        { title: "Smart Requests", description: "Search NetEase & QQ Music. Intelligent deduplication and blacklisting prevents spam." },
        { title: "Schedule Manager", description: "Drag & drop interface for effortless playlist curation. Drafts & PDF export included." },
        { title: "Role-Based Access", description: "Granular permissions for Students, DJs, and Admins. Secure JWT authentication." },
        { title: "Real-time Notifications", description: "Integration with MeoW & social platforms. Get alerted when your song plays." },
        { title: "Data Analytics", description: "Visualize trends, popular tracks, and user engagement." },
        { title: "Modern Stack", description: "Serverless PostgreSQL (Neon), Drizzle ORM, and Nuxt 3 Server API." },
        { title: "Hi-Res Audio", description: "Support for Standard, HQ, Lossless, and Hi-Res formats with dynamic URL fetching." }
      ]
    },
    tech: {
      label: "Architecture",
      title: "Full-Stack Power"
    },
    footer: {
      tagline: "Campus Broadcast System",
      madeWith: "Designed for",
      using: "The Future of Radio"
    }
  },
  cn: {
    nav: {
      github: "GitHub",
      docs: "文档",
      getStarted: "开始使用"
    },
    hero: {
      badge: "系统版本 v1.3.0",
      title1: "VoiceHub",
      title2: "声动校园",
      subtitle: "一个现代化的校园广播站点歌平台，用于高效收集点歌请求与编排广播节目。",
    },
    showcase: {
      totalSongs: "总歌曲数",
      registeredUsers: "注册用户",
      todaySchedule: "今日排期",
      weeklyRequests: "本周点歌",
      recentActivity: "最近活动",
      systemStatus: "系统状态",
      quickActions: "快速操作",
      manageSchedule: "管理排期",
      newSubmission: "新歌曲投稿",
      dbConnection: "数据库连接",
      apiService: "API服务",
      normal: "正常",
      online: "在线"
    },
    features: {
      title1: "功能",
      title2: "概览",
      subtitle: "这是一个使用Nuxt 3全栈框架开发的低成本校园广播站点歌系统。系统提供完整的点歌投票、排期管理、权限控制和打印导出功能，具备现代化的UI设计。",
      cards: [
        { title: "智能点歌系统", description: "支持网易云音乐和QQ音乐搜索，可投票及选择期望播出时段。智能去重与限额管理优化曲库。" },
        { title: "排期管理", description: "直观的拖拽界面进行排期管理，支持草稿保存、多时段配置、备注编写及自定义PDF导出打印。" },
        { title: "权限控制", description: "多级权限体系（普通用户/管理员/超管），支持按年级班级分类用户及黑名单管理。" },
        { title: "实时通知", description: "集成 MeoW 及社交账号绑定。歌曲被选中、投票及系统消息实时推送。" },
        { title: "数据安全", description: "完整的数据库备份、恢复、重置及自检修复机制，支持文件导入导出，确保数据安全。" },
        { title: "现代交互体验", description: "响应式深色玻璃态UI，针对移动端优化的触摸体验，流畅的动画交互反馈。" },
        { title: "高解析音质", description: "内置播放器支持标准、HQ、无损及 Hi-Res 格式，动态获取最新播放链接。" }
      ]
    },
    tech: {
      label: "系统架构",
      title: "前沿全栈技术"
    },
    footer: {
      tagline: "校园广播站点歌系统",
      madeWith: "为未来而设计",
      using: "VoiceHub"
    }
  }
};