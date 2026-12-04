# [CrisWiki](https://hellocris.github.io/)

> 在线访问：[CrisWiki](https://hellocris.github.io/)

> 基于 VitePress 搭建的个人笔记文档网站，内容以技术笔记、面试记录和项目总结为主。

## 技术栈

- [VitePress](https://vitepress.dev/) 1.x
- Node.js >= 20.0.0，npm >= 10.0.0
- GitHub Actions + GitHub Pages 自动部署

## 文档内容

| 目录              | 说明                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------- |
| `docs/notes/`     | 技术笔记：HTML、CSS、JS、TS、Vue、Java、Node.js、Electron、小程序、Git、Linux、网络                     |
| `docs/interview/` | 面试相关：八股文分类整理（JS/TS、HTML/CSS、浏览器与网络、框架、工程化、性能、安全、数据结构）及工作经历 |
| `docs/projects/`  | 项目总结：如荣耀官网项目的无障碍、国际化、性能优化等                                                    |
| `docs/profile/`   | 个人介绍与免责声明                                                                                      |
| `docs/gongkao/`   | 考公考编相关资料                                                                                        |

## 项目结构

```bash
├── .github/          # GitHub Actions 配置（自动部署）
├── .vscode/          # VS Code 配置
├── docs/             # 文档源码目录
│   ├── .vitepress/   # VitePress 配置
│   │   ├── config.mts         # 主配置
│   │   ├── searchConfig.mts   # 搜索配置
│   │   ├── sidebarConfig.mts  # 侧边栏配置
│   │   └── theme/             # 自定义主题样式
│   ├── notes/        # 技术笔记
│   ├── interview/    # 面试记录
│   ├── projects/     # 项目相关文档
│   ├── profile/      # 个人信息说明
│   ├── gongkao/      # 考公考编相关文档
│   ├── public/       # 静态资源（logo、favicon 等）
│   └── index.md      # 首页
├── .gitignore        # Git 忽略文件
├── package.json      # npm 配置与脚本
└── README.md         # 项目说明
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 本地开发

启动开发服务器（默认 http://localhost:5173）：

```bash
npm run docs:dev
```

### 打包 & 预览

```bash
npm run docs:build     # 构建产物输出到 docs/.vitepress/dist
npm run docs:preview   # 预览构建结果
```

## 部署

推送到 `source` 分支后，GitHub Actions 会自动构建并将产物发布到 `master` 分支，由 GitHub Pages 托管。

## 写作约定

- 笔记文件统一放在 `docs/` 对应分类目录下，新增页面后需在 `docs/.vitepress/sidebarConfig.mts` 中补充导航。
- 静态资源放在 `docs/public/`，引用时使用以 `/` 开头的绝对路径。
