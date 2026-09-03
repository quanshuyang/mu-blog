'use strict'

const githubProfile = 'https://github.com/quanshuyang'

const projects = {
  featured: [
    {
      name: 'Skill-Agent',
      category: '全栈 Agent 应用',
      summary: '面向人员数据分析的对话式应用，串联 Skill 路由、MCP 工具、流式回答、图表与报告导出。',
      stack: 'FastAPI / React / LangChain / SSE'
    },
    {
      name: 'RAG Agent',
      category: '知识库与检索',
      summary: '将本地文档构建为可复用知识库，提供流式问答、独立检索接口与质量评测流程。',
      stack: 'FastAPI / Milvus / HuggingFace / ragas'
    },
    {
      name: '拾知 Shizhi',
      category: '本地桌面应用',
      summary: '面向个人知识沉淀的本地桌面工具，支持快速采集、全局热键、AI 翻译与 Markdown 导出。',
      stack: 'Tauri / Rust / SQLite'
    }
  ],
  compact: [
    ['MCP Agent', 'LangChain Agent 与人员 MCP 的前后端集成实验。', 'FastAPI / React / MCP'],
    ['CAD Diff Agent', '对比新旧 PDF 图纸，识别尺寸修改与元素增删。', 'LangGraph / OpenCV / RapidOCR'],
    ['Profit Forecast Agent', '基于营销时序数据预测下一月盈亏与增长方向。', 'Prophet / LangChain / MCP'],
    ['Image Search DeepAgent', '以 DeepAgent 工作流完成图像搜索与结果处理。', 'DeepAgent / Tool Calling']
  ]
}

const count = collection => collection ? collection.length : 0
const link = path => `${hexo.config.root || '/'}${path.replace(/^\//, '')}`

const iconCard = (icon, title, summary, href, external = false) => `
  <a class="portfolio-home-card" href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}>
    <i class="${icon}" aria-hidden="true"></i>
    <span class="portfolio-home-card-title">${title}</span>
    <span class="portfolio-home-card-summary">${summary}</span>
    <span class="portfolio-home-card-action">进入 <i class="fas fa-arrow-right" aria-hidden="true"></i></span>
  </a>`

const homeContent = locals => {
  const cards = [
    iconCard('fas fa-briefcase', '作品集', '7 个项目 · 3 个重点展示', link('portfolio/')),
    iconCard('fas fa-book-open', '博客', `${count(locals.posts)} 篇文章 · 技术与实践记录`, link('blog/')),
    iconCard('fas fa-archive', '归档', `${count(locals.posts)} 篇文章，按时间查看`, link('archives/')),
    iconCard('fas fa-folder-open', '分类', `${count(locals.categories)} 个分类，按主题浏览`, link('categories/')),
    iconCard('fas fa-tags', '标签', `${count(locals.tags)} 个标签，快速定位内容`, link('tags/')),
    iconCard('fab fa-github', 'GitHub', '查看开源项目与代码仓库', githubProfile, true)
  ].join('')

  return `
    <section class="portfolio-home" aria-labelledby="portfolio-home-title">
      <div class="portfolio-home-intro">
        <p class="portfolio-eyebrow">个人网站</p>
        <h1 id="portfolio-home-title">全树阳</h1>
        <p>记录项目、技术文章与学习过程。</p>
      </div>
      <div class="portfolio-home-grid">${cards}</div>
    </section>`
}

const featuredCard = (project, index) => `
  <article class="portfolio-featured-card">
    <p class="portfolio-card-number">0${index + 1}</p>
    <p class="portfolio-card-category">${project.category}</p>
    <h2>${project.name}</h2>
    <p class="portfolio-card-summary">${project.summary}</p>
    <p class="portfolio-stack">${project.stack}</p>
    <a href="${githubProfile}" target="_blank" rel="noopener">在 GitHub 主页查看 <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
  </article>`

const compactItem = project => `
  <article class="portfolio-compact-item">
    <div><h3>${project[0]}</h3><p>${project[1]}</p></div>
    <p class="portfolio-stack">${project[2]}</p>
    <a href="${githubProfile}" target="_blank" rel="noopener" aria-label="在 GitHub 主页查看 ${project[0]}"><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
  </article>`

const portfolioContent = () => `
  <section class="portfolio-page" aria-labelledby="portfolio-page-title">
    <header class="portfolio-page-header">
      <p class="portfolio-eyebrow">项目作品集</p>
      <h1 id="portfolio-page-title">做过的项目</h1>
      <p>从工具服务、知识库到完整应用，以下内容记录实习期以来的项目实践。</p>
    </header>
    <section class="portfolio-featured" aria-labelledby="featured-projects-title">
      <div class="portfolio-section-heading"><p class="portfolio-eyebrow">重点项目</p><h2 id="featured-projects-title">三个完整实践</h2></div>
      <div class="portfolio-featured-grid">${projects.featured.map(featuredCard).join('')}</div>
    </section>
    <section class="portfolio-compact" aria-labelledby="other-projects-title">
      <div class="portfolio-section-heading"><p class="portfolio-eyebrow">其他项目</p><h2 id="other-projects-title">更多项目实践</h2></div>
      <div class="portfolio-compact-list">${projects.compact.map(compactItem).join('')}</div>
    </section>
  </section>`

hexo.extend.generator.register('portfolio-pages', function (locals) {
  return [
    {
      path: '',
      layout: ['page'],
      data: {
        title: '全树阳的个人网站',
        type: 'portfolio-home',
        top_img: false,
        aside: false,
        comments: false,
        content: homeContent(locals)
      }
    },
    {
      path: 'portfolio/',
      layout: ['page'],
      data: {
        title: '作品集',
        type: 'portfolio-page',
        top_img: false,
        aside: false,
        comments: false,
        content: portfolioContent()
      }
    }
  ]
})
