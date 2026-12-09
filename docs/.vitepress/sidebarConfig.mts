// 目录菜单配置
export const sidebarConfig = [
  {
    text: "👩‍💻简介",
    collapsed: false,
    items: [
      {
        text: "Cris是谁?",
        link: "/profile/who-is-cris",
      },
      {
        text: "笔记说明",
        link: "/profile/disclaimer",
      },
    ],
  },
  {
    text: "📝 笔记",
    collapsed: false,
    items: [
      { text: "目录", link: "/notes/index.md" },
      {
        text: "HTML",
        collapsed: true,
        items: [
          { text: "HTML基础", link: "/notes/html/base.md" },
          { text: "HTML5", link: "/notes/html/html5.md" },
          { text: "无障碍(a11y)", link: "/notes/html/a11y.md" },
        ],
      },
      {
        text: "CSS",
        collapsed: true,
        items: [
          { text: "CSS基础", link: "/notes/css/base.md" },
          { text: "CSS属性", link: "/notes/css/property.md" },
          { text: "CSS3", link: "/notes/css/css3.md" },
        ],
      },
      {
        text: "JavaScript",
        collapsed: true,
        items: [
          { text: "JavaScript基础", link: "/notes/js/base.md" },
          { text: "DOM", link: "/notes/js/dom.md" },
          { text: "BOM", link: "/notes/js/bom.md" },
          { text: "JavaScript高级", link: "/notes/js/advanced.md" },
          { text: "ES6 新增特性", link: "/notes/js/es6.md" },
          { text: "js模块化", link: "/notes/js/module.md" },
          { text: "正则表达式", link: "/notes/js/regex.md" },
          { text: "JSON", link: "/notes/js/json.md" },
        ],
      },
      {
        text: "TypeScript",
        collapsed: true,
        items: [
          { text: "TypeScript基础", link: "/notes/ts/base.md" },
          { text: "TypeScript高级类型", link: "/notes/ts/advancedTypes.md" },
        ],
      },
      {
        text: "Node.js",
        collapsed: true,
        items: [
          { text: "Node.js基础", link: "/notes/nodejs/base.md" },
          { text: "Express", link: "/notes/nodejs/express.md" },
          { text: "数据库", link: "/notes/nodejs/database.md" },
        ],
      },
      {
        text: "Vue",
        collapsed: true,
        items: [
          { text: "Vue2", link: "/notes/vue/base2.md" },
          { text: "Vue3", link: "/notes/vue/base3.md" },
        ],
      },
      {
        text: "Electron",
        collapsed: true,
        items: [{ text: "Electron基础", link: "/notes/electron/base.md" }],
      },
      {
        text: "Java",
        collapsed: true,
        items: [
          { text: "Java基础", link: "/notes/java/base.md" },
          { text: "面向对象", link: "/notes/java/oop.md" },
          { text: "API与异常", link: "/notes/java/api.md" },
          { text: "集合", link: "/notes/java/collections.md" },
          { text: "高级特性", link: "/notes/java/advanced.md" },
        ],
      },
      {
        text: "小程序",
        collapsed: true,
        items: [{ text: "微信小程序", link: "/notes/mini/weixin.md" }],
      },
      {
        text: "IT基础知识",
        collapsed: true,
        items: [
          { text: "Linux", link: "/notes/others/linux.md" },
          { text: "Git", link: "/notes/others/git.md" },
          { text: "网络", link: "/notes/others/network.md" },
        ],
      },
    ],
  },
  {
    text: "🛠️ 实战",
    collapsed: false,
    items: [
      { text: "目录", link: "/projects/index.md" },
      {
        text: "荣耀官网",
        collapsed: true,
        items: [
          {
            text: "域名切换专项",
            link: "/projects/honorWebsite/domainSwitch.md",
          },
          {
            text: "性能优化专项",
            link: "/projects/honorWebsite/performanceOptimization.md",
          },
          { text: "VUE&AEM专项", link: "/projects/honorWebsite/vueAem.md" },
          {
            text: "无障碍专项",
            link: "/projects/honorWebsite/accessibility.md",
          },
          { text: "PINTLE专项", link: "/projects/honorWebsite/pintle.md" },
          {
            text: "GA实现JS监控告警专项",
            link: "/projects/honorWebsite/gaMonitor.md",
          },
          { text: "GEO专项", link: "/projects/honorWebsite/geo.md" },
        ],
      },
    ],
  },
  {
    text: "🎯 面试",
    collapsed: false,
    items: [
      { text: "目录", link: "/interview/index.md" },
      {
        text: "八股文",
        collapsed: true,
        items: [
          { text: "HTML/CSS 问题", link: "/interview/8part/html&css.md" },
          { text: "JS/TS 问题", link: "/interview/8part/js&ts.md" },
          { text: "前端框架问题", link: "/interview/8part/framework.md" },
          { text: "工程化问题", link: "/interview/8part/engineering.md" },
          { text: "性能问题", link: "/interview/8part/performance.md" },
          {
            text: "浏览器/网络问题",
            link: "/interview/8part/browser&network.md",
          },
          {
            text: "前端安全问题",
            link: "/interview/8part/security.md",
          },
          { text: "数据结构问题", link: "/interview/8part/dataStructure.md" },
        ],
      },
      {
        text: "工作经历",
        collapsed: true,
        items: [
          { text: "荣耀", link: "/interview/experience/honor.md" },
          { text: "海尔", link: "/interview/experience/haier.md" },
        ],
      },
    ],
  },
  {
    text: "📈 考公考编",
    collapsed: false,
    items: [
      { text: "目录", link: "/gongkao/index.md" },
      { text: "考试大纲", link: "/gongkao/dagang/index.md" },
      {
        text: "行测",
        collapsed: true,
        items: [
          { text: "概览", link: "/gongkao/xingce/index.md" },
          { text: "言语理解与表达", link: "/gongkao/xingce/yanyu.md" },
          { text: "数量关系", link: "/gongkao/xingce/shuliang.md" },
          { text: "判断推理", link: "/gongkao/xingce/panduan.md" },
          { text: "资料分析", link: "/gongkao/xingce/ziliao.md" },
          { text: "常识判断", link: "/gongkao/xingce/changshi.md" },
        ],
      },
      {
        text: "申论",
        collapsed: true,
        items: [
          { text: "概览", link: "/gongkao/shenlun/index.md" },
          { text: "申论基础", link: "/gongkao/shenlun/jichu.md" },
          { text: "归纳概括", link: "/gongkao/shenlun/gaina.md" },
          { text: "综合分析", link: "/gongkao/shenlun/fenxi.md" },
          { text: "提出对策", link: "/gongkao/shenlun/duice.md" },
          { text: "贯彻执行", link: "/gongkao/shenlun/zhixing.md" },
          { text: "申发论述", link: "/gongkao/shenlun/zuowen.md" },
        ],
      },
      {
        text: "面试",
        collapsed: true,
        items: [
          { text: "概览", link: "/gongkao/mianshi/index.md" },
          { text: "面试基础", link: "/gongkao/mianshi/jichu.md" },
          { text: "综合分析", link: "/gongkao/mianshi/zonghefenxi.md" },
          { text: "计划组织协调", link: "/gongkao/mianshi/jihuazuzhi.md" },
          { text: "人际关系", link: "/gongkao/mianshi/renjiguanxi.md" },
          { text: "应急应变", link: "/gongkao/mianshi/yingjibian.md" },
          { text: "其他题型", link: "/gongkao/mianshi/qita.md" },
        ],
      },
    ],
  },
];
