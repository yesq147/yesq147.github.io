<script setup>
import { ref } from 'vue'

const activeNav = ref('首页')
const navItems = [
  { name: '首页', id: '首页' },
  { name: '精选项目', id: '精选项目' },
  { name: '策划能力', id: '策划能力' },
  { name: '工作经历', id: '工作经历' },
  { name: '关于我', id: '关于我' }
]

function goTo(item) {
  activeNav.value = item.name
  const el = document.getElementById(item.id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="app">
    <!-- 顶部通栏导航 -->
    <header class="navbar">
      <div class="nav-inner">
        <button
          v-for="item in navItems"
          :key="item.id"
          class="nav-btn"
          :class="{ active: activeNav === item.name }"
          @click="goTo(item)"
        >
          {{ item.name }}
        </button>
      </div>
    </header>

    <!-- ================= 首页 Hero（通栏满屏 + 便签呼吸散落） ================= -->
    <section id="首页" class="hero-section">
      <div class="hero-full">
        <img src="./assets/images/1beijing.png" class="hero-bg-img" alt="首页背景" />

        <!-- 7张散落便签：带呼吸浮动动画 -->
        <img src="./assets/images/bq1.png" class="note-deco" style="top:12%; left:34%; width:85px; --rot:-18deg;" alt="" />
        <img src="./assets/images/bq2.png" class="note-deco" style="top:8%; left:55%; width:95px; --rot:12deg;" alt="" />
        <img src="./assets/images/bq3.png" class="note-deco" style="top:22%; left:68%; width:70px; --rot:25deg;" alt="" />
        <img src="./assets/images/bq4.png" class="note-deco" style="top:55%; left:28%; width:75px; --rot:-8deg;" alt="" />
        <img src="./assets/images/bq5.png" class="note-deco" style="top:48%; left:48%; width:60px; --rot:18deg;" alt="" />
        <img src="./assets/images/bq6.png" class="note-deco" style="top:68%; left:62%; width:80px; --rot:-22deg;" alt="" />
        <img src="./assets/images/bq7.png" class="note-deco" style="top:72%; left:40%; width:70px; --rot:8deg;" alt="" />

        <div class="hero-content">
          <h1>叶诗琪</h1>
          <h2>游戏玩法/系统策划</h2>

          <div class="hero-tags">
            <span>3个完整策划项目</span>
            <span>低保真线框图</span>
            <span>玩法原型 & 流程图</span>
          </div>

          <div class="hero-btns">
            <button class="btn-primary">
              <span class="btn-icon">⬇</span> 下载PDF版简历
            </button>
            <button class="btn-primary">
              <span class="btn-icon">◎</span> 查看代表项目
            </button>
          </div>
        </div>
      </div>

      <!-- 下方居中容器 -->
      <div class="container">
        <div class="intro-box">
          <img src="./assets/images/图片占位.png" class="placeholder-large" alt="占位图" />
          <h3>玩法机制·系统设计·交互体验</h3>
          <p>将复制的文化内容、玩法规则与交互流程转化为玩家容易理解、愿意思考并持续参与的游戏体验</p>
        </div>

        <div class="core-ability">
          <h3 class="divider-title">— 核心能力 —</h3>
          <div class="ability-cards">
            <div class="ability-card">
              <img src="./assets/images/icon1.png" alt="系统思考" />
              <p>系统思考判官</p>
            </div>
            <div class="ability-card">
              <img src="./assets/images/icon2.png" alt="完整开发流程" />
              <p>完整开发流程</p>
            </div>
            <div class="ability-card">
              <img src="./assets/images/icon3.png" alt="熟练运用agent能力" />
              <p>熟练运用<br />agent能力</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 精选项目横向条 -->
    <section id="精选项目" class="section strip-section">
      <div class="strip-wrap">
        <img src="./assets/images/tiaoxing.png" class="strip-bg" alt="" />
        <div class="strip-cards">
          <img src="./assets/images/图片占位.png" v-for="n in 5" :key="n" class="strip-card-img" alt="" />
        </div>
      </div>
    </section>

    <!-- 桥梁大侦探 -->
    <section class="section project-section">
      <div class="project-header">
        <div class="project-header-text">
          <h2>桥梁大侦探</h2>
          <h4>1-2人协作 · 桥梁科普推理游戏</h4>
          <p>玩家分别扮演「现场勘查」与「分析处置」角色，通过三屏联动完成桥梁隐患排查</p>
          <div class="meta-tags">
            <span>3个显示屏</span>
            <span>0座桥梁×3个问题</span>
            <span>单局时长4mins</span>
          </div>
        </div>
        <img src="./assets/images/dazhentanbeijing.png" class="project-cover" alt="桥梁大侦探" />
      </div>

      <h3 class="sub-title">| 策划挑战</h3>
      <div class="challenge-grid">
        <div class="challenge-card"><span>1</span><div><h5>把专业检测流程转化为游戏行为</h5><p>将真实桥梁的检测步骤和术语，转化为可玩、可学习、可复用的系统</p></div></div>
        <div class="challenge-card"><span>2</span><div><h5>让双人合作产生信息传递</h5><p>通过三屏分工和信息不对称，驱动沟通、汇报与协作决策</p></div></div>
        <div class="challenge-card"><span>3</span><div><h5>让错误本身承担教学作用</h5><p>用分级错误强调结果理解，形成“玩中学、错中学”的闭环</p></div></div>
      </div>

      <h3 class="sub-title">| 核心循环</h3>
      <div class="loop-box">发现异常 → 选择工具 → 判读隐患 → 分析原因 → 选择处置 → 复查结案</div>

      <h3 class="sub-title">| 协作系统</h3>
      <div class="collab-grid">
        <div class="collab-card"><h5>A屏 | 现场勘查台</h5><img src="./assets/images/youxijiemian.png" alt="" /><p>探索现场 · 发现异常 · 判断证据</p></div>
        <div class="collab-card"><h5>主屏 | 总控台</h5><img src="./assets/images/youxijiemian.png" alt="" /><p>案件总览 · 信息同步</p></div>
        <div class="collab-card"><h5>B屏 | 分析处置台</h5><img src="./assets/images/youxijiemian.png" alt="" /><p>接收证据 · 原因推理 · 方案判断</p></div>
      </div>

      <h3 class="sub-title">| 低保真线框图</h3>
      <div class="wireframe-grid">
        <img src="./assets/images/image 1.png" alt="" />
        <img src="./assets/images/image 2.png" alt="" />
        <img src="./assets/images/image 3.png" alt="" />
        <img src="./assets/images/image 4.png" alt="" />
        <img src="./assets/images/image 5.png" alt="" />
        <img src="./assets/images/image 6.png" alt="" />
        <img src="./assets/images/image 7.png" alt="" />
        <img src="./assets/images/image 8.png" alt="" />
      </div>
    </section>

    <!-- 筑桥者 -->
    <section class="section project-section">
      <div class="project-header">
        <div class="project-header-text">
          <h2>筑桥者</h2>
          <h4>跨越千年的动态历史长卷</h4>
          <p>以宋代泉州洛阳桥为舞台，玩家穿越千年，在不同身份中体验造桥智慧与海丝贸易的繁荣</p>
        </div>
        <img src="./assets/images/zhuqiaozhebeijing.png" class="project-cover" alt="筑桥者" />
      </div>

      <h3 class="sub-title">| 三个身份</h3>
      <div class="role-grid">
        <div class="role-card"><img src="./assets/images/caixiang.png" alt="" /><h5>蔡襄线</h5><p>规划·民生·筹资<br />规划桥址，收集造桥需求<br />筹集资金<br />建成前后场景变化</p></div>
        <div class="role-card"><img src="./assets/images/gongjiang.png" alt="" /><h5>工匠线</h5><p>造桥智慧·造桥工艺顺序<br />了解古代的造桥智慧<br />了解正确的造桥顺序</p></div>
        <div class="role-card"><img src="./assets/images/fushang.png" alt="" /><h5>富商线</h5><p>规划·民生·筹资<br />收集商贸货物<br />运送货物<br />见证桥梁对经济发展的影响</p></div>
      </div>

      <h3 class="sub-title">| 低保真线框图</h3>
      <div class="wireframe-grid">
        <img src="./assets/images/image 5.png" alt="" />
        <img src="./assets/images/image 6.png" alt="" />
        <img src="./assets/images/image 7.png" alt="" />
        <img src="./assets/images/image 8.png" alt="" />
        <img src="./assets/images/image 1.png" alt="" />
        <img src="./assets/images/image 2.png" alt="" />
        <img src="./assets/images/image 3.png" alt="" />
        <img src="./assets/images/image 4.png" alt="" />
      </div>
    </section>

    <!-- 策划能力 -->
    <section id="策划能力" class="section ability-section">
      <div class="ability-bar left"><h2>玩法设计能力</h2><p>探索 → 战斗 → 获得资源 → 构筑角色 → 挑战更强敌人 → 解锁新内容</p></div>
      <div class="ability-bar right"><h2>系统设计能力</h2><p>延长中期养成目标，同时避免玩家因强化失败产生过强挫败感。</p></div>
      <div class="ability-bar left"><h2>交互 / 玩家体验设计</h2><p>玩家如何理解系统、完成操作，并获得清晰自然的反馈。</p></div>
    </section>

    <!-- 工作经历 -->
    <section id="工作经历" class="section work-section">
      <div class="work-block orange"><h3>福建电视台《行游福建》栏目组</h3><p class="meta">2025.01-2025.11　编导</p><p>内容策划：独立完成9套宣传方案，为地方旅行宣传项目定制整体视频传播策略，产出内容成为项目核心创意素材</p><p>拆解需求：拆解地方模糊的传播需求和目标，将其转化为团队可执行的清晰指令，并直接参与核心创意内容的产出，部分成果应用于福建电视台综合频道</p><p>全案执行：全程参与多个TVC视频项目，协助总负责人完成从需求对接、方案撰写到执行落地的全流程把控，严格的时间管理和流程跟进能力，参与项目成品的审核</p><p>统筹负责：对接地方政府需求，对项目最终成品负责，持续观察传播效果，并阶段性与地方政府沟通目标达成情况，确保项目按预期推进</p></div>
      <div class="work-block dark"><h3>引响文化传媒</h3><p class="meta">2026.01-2026.02　广告客户执行</p><p>内容策划：根据客户需求、目标用户及品牌调性，审核KOL选题、大纲、脚本和成稿，识别内容逻辑、表达方式及呈现效果方面的问题，并提出可执行的优化意见。</p><p>推进执行：负责内容项目全流程推进，拆解大纲、脚本、初稿、修改及上线等制作节点，持续跟进完成情况，确保各阶段成果按时交付。</p><p>偏差调整：协调客户、创作者及内部团队之间的工作配合，准确传达需求与修改意见，及时解决制作过程中的内容偏差和进度问题。</p></div>
      <div class="work-block orange"><h3>厦门风云科技</h3><p class="meta">2026.04-至今　多媒体内容策划</p><p>策划文档：撰写游戏策划方案、交互逻辑及功能说明文档，独立策划“桥梁大侦探”“筑桥者”等科普互动游戏，完成玩法流程、工具系统、选择分支、评分反馈及失败机制设计</p><p>部门配合：与视觉、动画及程序团队协同制作，跟进功能模块开发，及时沟通并解决界面表现、交互逻辑与程序实现之间的问题</p><p>项目验收：负责项目阶段性成果检查和体验验收，核对功能完整性、交互流畅度和视觉呈现效果</p><p>体验优化：针对目标用户和实际使用场景优化游戏体验，调整信息层级、新手引导、按钮布局、操作反馈及难度设置，兼顾趣味性与易用性</p><p>概念图输出：使用AI工具辅助场景构思、角色及界面概念表达，快速生成视觉参考，支持方案沟通和美术制作</p></div>
    </section>

    <!-- 关于我 -->
    <section id="关于我" class="section about-section"><h2>关于我</h2><p>个人简介 / 联系方式 / 社交链接（待补充）</p></section>
  </div>
</template>

<style scoped>
.app { background: #050505; min-height: 100vh; color: #fff; }
img { max-width: 100%; display: block; }

/* 导航 */
.navbar { position: sticky; top: 0; z-index: 100; background: rgba(0,0,0,0.9); border-bottom: 1px solid rgba(255,255,255,0.15); }
.nav-inner { max-width: 1400px; margin: 0 auto; padding: 16px 40px; display: flex; justify-content: flex-end; gap: 10px; }
.nav-btn { background: transparent; border: 1px solid rgba(255,255,255,0.35); color: #b5b5b5; padding: 8px 18px; font-size: 14px; transition: 0.2s; }
.nav-btn:hover { color: #fff; border-color: #f59e0b; }
.nav-btn.active { color: #f59e0b; border-color: #f59e0b; }

/* 首页通栏 Hero */
.hero-section { width: 100%; }
.hero-full { position: relative; width: 100%; min-height: 600px; overflow: hidden; display: flex; align-items: center; }
.hero-bg-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }

/* 散落便签 + 呼吸浮动动画 */
.note-deco {
  position: absolute;
  z-index: 2;
  opacity: 0.9;
  pointer-events: none;
  filter: drop-shadow(0 4px 10px rgba(0,0,0,0.15));
  animation: floatNote 5s ease-in-out infinite;
}
.note-deco:nth-of-type(2n) { animation-duration: 4.5s; animation-delay: 0.4s; }
.note-deco:nth-of-type(3n) { animation-duration: 6s; animation-delay: 0.8s; }
.note-deco:nth-of-type(4n) { animation-duration: 5.5s; animation-delay: 1.2s; }
.note-deco:nth-of-type(5n) { animation-duration: 6.5s; animation-delay: 0.6s; }

@keyframes floatNote {
  0%, 100% {
    transform: translateY(0) scale(1) rotate(var(--rot, 0deg));
  }
  50% {
    transform: translateY(-14px) scale(1.06) rotate(calc(var(--rot, 0deg) + 4deg));
  }
}

.hero-content { position: relative; z-index: 3; padding: 60px 8%; color: #fff; }
.hero-content h1 { font-size: 64px; font-weight: 900; letter-spacing: 4px; text-shadow: 0 2px 6px rgba(0,0,0,0.15); }
.hero-content h2 { font-size: 26px; font-weight: 800; margin-top: 6px; }
.hero-tags { display: flex; margin: 28px 0; border-radius: 8px; overflow: hidden; background: rgba(255,255,255,0.12); backdrop-filter: blur(4px); width: fit-content; }
.hero-tags span { padding: 12px 22px; font-size: 14px; border-right: 1px solid rgba(255,255,255,0.35); color: #fff; }
.hero-tags span:last-child { border-right: none; }
.hero-btns { display: flex; flex-direction: column; gap: 12px; width: 220px; margin-top: 40px; }
.btn-primary { display: flex; align-items: center; gap: 10px; background: #f97316; border: none; color: #fff; padding: 12px 18px; font-size: 14px; font-weight: 700; border-radius: 4px; box-shadow: 0 2px 6px rgba(0,0,0,0.15); }
.btn-icon { font-size: 16px; }

.container { max-width: 1400px; margin: 0 auto; padding: 0 40px; }
.intro-box { text-align: center; padding: 60px 0; }
.placeholder-large { width: 100%; max-width: 900px; margin: 0 auto 24px; }
.intro-box h3 { font-size: 20px; letter-spacing: 2px; }
.intro-box p { color: #aaa; font-size: 14px; margin-top: 8px; }

.core-ability { text-align: center; padding-bottom: 60px; }
.divider-title { font-size: 22px; letter-spacing: 4px; margin-bottom: 36px; }
.ability-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; max-width: 1000px; margin: 0 auto; }
.ability-card { background: #111; border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; padding: 40px 20px; }
.ability-card img { width: 70px; height: 70px; object-fit: contain; margin: 0 auto 20px; }
.ability-card p { font-weight: 700; font-size: 16px; }

/* 后续板块共用样式 */
.section { max-width: 1400px; margin: 0 auto; padding: 40px; }
.strip-section { padding: 60px 0; }
.strip-wrap { position: relative; }
.strip-bg { width: 100%; }
.strip-cards { position: absolute; inset: 0; display: flex; align-items: center; justify-content: space-around; padding: 0 40px; }
.strip-card-img { width: 16%; max-width: 200px; }
.project-section { border-top: 1px solid rgba(255,255,255,0.08); padding-top: 80px; }
.project-header { display: grid; grid-template-columns: 1fr 1.2fr; gap: 40px; align-items: center; margin-bottom: 50px; }
.project-header h2 { font-size: 42px; font-weight: 900; }
.project-header h4 { color: #f59e0b; font-size: 18px; margin: 10px 0; }
.project-header p { font-size: 14px; color: #cbd5e1; }
.meta-tags { display: flex; gap: 12px; margin-top: 20px; }
.meta-tags span { border: 1px solid rgba(255,255,255,0.25); padding: 6px 12px; font-size: 12px; }
.project-cover { width: 100%; border-radius: 4px; }
.sub-title { border-left: 4px solid #f59e0b; padding-left: 12px; font-size: 18px; margin: 40px 0 20px; letter-spacing: 1px; }
.challenge-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.challenge-card { background: #111; border: 1px solid rgba(255,255,255,0.12); border-radius: 8px; padding: 22px; display: flex; gap: 14px; }
.challenge-card span { color: #f59e0b; font-size: 26px; font-weight: 900; }
.challenge-card h5 { font-size: 15px; margin-bottom: 8px; }
.challenge-card p { font-size: 12px; color: #9ca3af; }
.loop-box { background: linear-gradient(90deg,#3b1a0a,#1a0f05); border: 1px solid rgba(245,158,11,0.35); text-align: center; padding: 24px; font-weight: 700; font-size: 18px; letter-spacing: 2px; }
.collab-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.collab-card { background: #111; border: 1px solid rgba(255,255,255,0.12); padding: 18px; border-radius: 8px; text-align: center; }
.collab-card h5 { margin-bottom: 12px; }
.collab-card img { width: 100%; margin-bottom: 12px; border-radius: 4px; }
.collab-card p { font-size: 13px; color: #9ca3af; }
.wireframe-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.wireframe-grid img { border-radius: 4px; background: #fff; }
.role-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.role-card { background: #111; border: 1px solid rgba(255,255,255,0.12); border-radius: 8px; padding: 20px; }
.role-card img { width: 100%; height: 240px; object-fit: cover; border-radius: 6px; margin-bottom: 14px; }
.role-card h5 { color: #f59e0b; font-size: 18px; margin-bottom: 10px; }
.role-card p { font-size: 13px; color: #cbd5e1; line-height: 1.8; }
.ability-section { display: flex; flex-direction: column; gap: 36px; padding-top: 80px; padding-bottom: 80px; }
.ability-bar { padding: 46px 40px; background: linear-gradient(90deg,#d9531e,#f59e0b); color: #000; width: 62%; }
.ability-bar.left { align-self: flex-start; }
.ability-bar.right { align-self: flex-end; }
.ability-bar h2 { font-size: 28px; font-weight: 900; margin-bottom: 8px; }
.ability-bar p { font-size: 13px; font-weight: 600; }
.work-section { padding-top: 40px; padding-bottom: 80px; }
.work-block { padding: 40px; margin-bottom: 14px; }
.work-block.orange { background: linear-gradient(90deg,#d9531e,#f59e0b); color: #0a0a0a; }
.work-block.dark { background: #050505; color: #e5e7eb; border-left: 4px solid #f59e0b; }
.work-block h3 { font-size: 24px; font-weight: 900; margin-bottom: 6px; }
.work-block .meta { font-weight: 700; margin-bottom: 14px; }
.work-block p { font-size: 13px; line-height: 1.9; }
.about-section { text-align: center; padding: 80px 40px; }
.about-section h2 { font-size: 32px; margin-bottom: 14px; }

@media (max-width: 900px) {
  .project-header, .challenge-grid, .collab-grid, .role-grid, .ability-cards, .wireframe-grid { grid-template-columns: 1fr; }
  .ability-bar { width: 100%; }
  .hero-content h1 { font-size: 40px; }
  .nav-inner { padding: 12px 16px; }
}
</style>
