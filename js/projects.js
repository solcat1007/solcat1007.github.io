/* SOLCAT 全部公开项目索引数据（按真实仓库核对） */
window.SOLCAT_PROJECTS = [
  // ===== 旗舰与核心工程 (flagship) =====
  {
    repo: "solcat1007.github.io",
    title: "SOLCAT 推理工坊与开源总门户",
    category: "flagship",
    stack: "HTML5 · MYCIN Engine · PWA",
    meta: "74 仓检索 · 实时演算台",
    demo: "https://solcat1007.github.io/",
    desc: "账号根域名交互门户：首屏嵌入实时 MYCIN 正向链推理演算台，提供全量 74 个公开项目的分类检索与页内沙盒预览。"
  },
  {
    repo: "qingtu-travel-v2",
    title: "晴途 v3 · 3D 中国文旅地图",
    category: "flagship",
    stack: "Vue 3 · Vite · Three.js",
    meta: "396 景区 · 24 城地铁",
    demo: "https://solcat1007.github.io/qingtu-travel-v2/",
    featured: true,
    wide: true,
    desc: "零后端纯静态 3D 中国文旅与全国交通地图，涵盖 42 地封面、396 个景区档案、24 城 257 条地铁全量站点与高铁航线网络。"
  },
  {
    repo: "expert-studio",
    title: "Expert Studio 可视化工作台",
    category: "flagship",
    stack: "HTML5 · ExpertEngine v2.1 · Python",
    meta: "规则 IDE",
    demo: "https://solcat1007.github.io/expert-studio/",
    featured: true,
    desc: "面向知识工程师的浏览器端专家系统 IDE：图形化编辑产生式规则、多知识库持久化、四种冲突消解策略与实时推理沙盒。"
  },
  {
    repo: "expert-system",
    title: "SOLCAT 专家系统推理内核",
    category: "flagship",
    stack: "Python 3 · Zero-Dep",
    meta: "24 规则示例 · 15 单测",
    demo: "",
    featured: true,
    desc: "零依赖可教学产生式规则引擎，完整实现正向链、反向链 DFS、MYCIN 确定性因子代数、解释追踪与交互式 CLI Shell。"
  },
  {
    repo: "solcat-kb-audit",
    title: "KB Audit 知识库静态审计器",
    category: "flagship",
    stack: "Python 3 · HTML5 · DAG",
    meta: "7 项形式化检查",
    demo: "https://solcat1007.github.io/solcat-kb-audit/",
    featured: true,
    desc: "产生式规则库静态一致性分析工具：检测循环依赖、不可达死规则、条件遮蔽、CF 越界，并生成交互式规则依赖拓扑图。"
  },
  {
    repo: "solcat-expert-mcp",
    title: "Expert MCP 符号推理服务端",
    category: "flagship",
    stack: "Python 3 · MCP JSON-RPC 2.0",
    meta: "5 个确定性推理工具",
    demo: "",
    featured: true,
    desc: "零第三方依赖的 Model Context Protocol 服务端，让 Claude Code 与 AI Agent 直接调用正向/反向链推理、MYCIN 置信度合成与规则审计。"
  },
  {
    repo: "solcat-sat-lab",
    title: "SAT Lab 布尔可满足性实验室",
    category: "flagship",
    stack: "Python 3 · DPLL · HTML5",
    meta: "单元传播 · CNF 归约",
    demo: "https://solcat1007.github.io/solcat-sat-lab/",
    featured: true,
    desc: "零依赖 DPLL 布尔可满足性求解引擎与逐步回溯调试台，内置 N 皇后、地图三着色、真假话谜题与鸽巢原理 UNSAT 证伪编译。"
  },
  {
    repo: "solcat-rete-viz",
    title: "Rete Viz 模式匹配编译实验室",
    category: "flagship",
    stack: "Python 3 · Forgy Rete · SVG",
    meta: "Alpha/Beta 共享 · 增量撤回",
    demo: "https://solcat1007.github.io/solcat-rete-viz/",
    featured: true,
    desc: "零依赖 Charles Forgy Rete 规则编译与增量模式匹配器：可视化拆解 Alpha 过滤网、Beta 前缀共享与事实撤回令牌传播。"
  },
  {
    repo: "solcat-bayes-net",
    title: "Bayes Net 贝叶斯与因果推理台",
    category: "flagship",
    stack: "Python 3 · Pearl do() · SVG",
    meta: "变量消元 · D-分离探针",
    demo: "https://solcat1007.github.io/solcat-bayes-net/",
    featured: true,
    desc: "零依赖离散贝叶斯信念网络精确推断引擎：支持 Pearl do(X=x) 因果图手术、辛普森悖论对比与 Bayes-Ball 条件独立性判定。"
  },
  {
    repo: "solcat-petri-lab",
    title: "Petri Lab 并发死锁形式化验证台",
    category: "flagship",
    stack: "Python 3 · Petri Net · BFS",
    meta: "可达标识图 · 死锁反例重放",
    demo: "https://solcat1007.github.io/solcat-petri-lab/",
    featured: true,
    desc: "支持带权弧与抑制弧的 Petri 网并发模拟器与可达图穷举验证器，自动定位最短死锁反例路径并审计线性库所不变量。"
  },
  {
    repo: "solcat-automata-studio",
    title: "Automata Studio 正则与最简自动机",
    category: "flagship",
    stack: "Python 3 · Hopcroft DFA · SVG",
    meta: "Thompson NFA · 等价性反例",
    demo: "https://solcat1007.github.io/solcat-automata-studio/",
    featured: true,
    desc: "手写正则递归下降编译、Thompson NFA、子集构造 DFA、Hopcroft 分区最小化及乘积自动机无限串集等价性证明工作台。"
  },
  {
    repo: "solcat-csp-vis",
    title: "CSP Vis 弧相容与约束满足工坊",
    category: "flagship",
    stack: "Python 3 · AC-3 · MRV+MAC",
    meta: "候选微格剪枝 · 回溯对拍",
    demo: "https://solcat1007.github.io/solcat-csp-vis/",
    featured: true,
    desc: "有限域约束满足求解器：实时可视化 Mackworth AC-3 候选域微格收缩，并排对拍朴素回溯与 MRV+LCV+MAC 节点展开规模。"
  },
  {
    repo: "win7-web",
    title: "Windows 7 网页仿真桌面",
    category: "flagship",
    stack: "HTML5 · CSS3 · Vanilla JS",
    meta: "10+ 可交互应用",
    demo: "https://solcat1007.github.io/win7-web/",
    featured: true,
    wide: true,
    desc: "纯静态复刻经典 Aero 毛玻璃桌面、八方向缩放窗口系统、开始菜单、记事本、画图、扫雷、CMD 与内置故障诊断专家助手。"
  },
  {
    repo: "open-problems-in-cs",
    title: "计算机科学 100 个开放问题档案",
    category: "flagship",
    stack: "Python · HTML5 · CC BY 4.0",
    meta: "100 档案 · 6 交互演示",
    demo: "https://solcat1007.github.io/open-problems-in-cs/",
    featured: true,
    desc: "对计算机科学 100 个未解与条件可解问题进行严谨分级归档，附在线阅读检索台、6 个浏览器交互演示与 8 个可运行复现实验。"
  },
  {
    repo: "sushixing",
    title: "溯世行 · 国风水墨横版跑酷",
    category: "flagship",
    stack: "Canvas 2D · Vanilla JS",
    meta: "18 历史时代关卡",
    demo: "https://solcat1007.github.io/sushixing/",
    featured: true,
    desc: "原生 Canvas 水墨风横版动作游戏，从远古炎黄争战、秦汉唐宋一路穿梭至现代航母出海，共 18 个历史时代关卡。"
  },
  {
    repo: "haitao-puzzle",
    title: "海龟汤 AI Agent 主持人技能包",
    category: "flagship",
    stack: "Python · JSON · Agent Skill",
    meta: "143 题完整汤底",
    demo: "",
    featured: true,
    desc: "零依赖水平思考谜题库与 CLI 检索工具，每题具备结构化判定事实与递进提示，可直接挂载至 Claude Code 等 Agent。"
  },
  {
    repo: "solcat-skills",
    title: "SOLCAT 个人 Agent Skills 集合",
    category: "flagship",
    stack: "Agent Skill · Markdown",
    meta: "9 正式技能 + 1 彩蛋",
    demo: "",
    desc: "面向 AI 编程与创作助手的场景化技能包：涵盖 Blender 建模、摄影前后期方法论、剧本杀创作等工作流。"
  },
  {
    repo: "polyglot-tools",
    title: "Polyglot Tools 六语言同构实现",
    category: "flagship",
    stack: "Go · C · C++ · C# · Rust · Java",
    meta: "6 语言跨编译对拍 CI",
    demo: "",
    desc: "用 Go、C99、C++17、C#、Rust、Java 分别实现同一套递归下降计算器、单位换算、密码生成与 2048 核心状态机并自动对拍。"
  },
  {
    repo: "mini-tools",
    title: "Mini Tools 29 合 1 纯前端工具集",
    category: "flagship",
    stack: "HTML5 · PWA · Offline",
    meta: "29 款实用小工具",
    demo: "https://solcat1007.github.io/mini-tools/",
    desc: "零构建、离线即用的纯前端日常效率工具箱合集。"
  },
  {
    repo: "game-minimal",
    title: "极简禅意单文件小游戏合集",
    category: "flagship",
    stack: "HTML5 · Canvas",
    meta: "6 款白底黑线小游戏",
    demo: "https://solcat1007.github.io/game-minimal/",
    desc: "克制留白的白底黑线视觉风格，收录 6 款单文件零依赖休闲小游戏。"
  },

  // ===== 33+1 专家系统矩阵 (expert) =====
  // 医疗与身心健康 (health)
  { repo: "med-expert", title: "常见症状问诊专家系统", category: "expert", domain: "health", rules: 26, stack: "ExpertEngine · PWA", meta: "26 条规则", demo: "https://solcat1007.github.io/med-expert/", desc: "基于症状组合、持续时间与伴随体征进行常见轻症分诊科普推理。" },
  { repo: "emergency-expert", title: "急救处置指导专家系统", category: "expert", domain: "health", rules: 29, stack: "ExpertEngine · PWA", meta: "29 条规则", demo: "https://solcat1007.github.io/emergency-expert/", desc: "依据意识、呼吸、出血与环境条件推理紧急分级与现场处置演练步骤。" },
  { repo: "psychology-expert", title: "心理调适专家系统", category: "expert", domain: "health", rules: 27, stack: "ExpertEngine · PWA", meta: "27 条规则", demo: "https://solcat1007.github.io/psychology-expert/", desc: "结合困扰类型、持续周期与支持系统给出自我情绪调适参考方案。" },
  { repo: "nutrition-expert", title: "营养膳食诊断专家系统", category: "expert", domain: "health", rules: 26, stack: "ExpertEngine · PWA", meta: "26 条规则", demo: "https://solcat1007.github.io/nutrition-expert/", desc: "针对饮食结构、作息与营养目标提供膳食平衡搭配推理。" },
  { repo: "fitness-expert", title: "健身训练专家系统", category: "expert", domain: "health", rules: 28, stack: "ExpertEngine · PWA", meta: "28 条规则", demo: "https://solcat1007.github.io/fitness-expert/", desc: "覆盖增肌、减脂、力量突破与运动恢复阶段的训练处方推理。" },
  { repo: "skincare-expert", title: "护肤与皮肤问题诊断专家系统", category: "expert", domain: "health", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/skincare-expert/", desc: "围绕肤质特征、屏障状态与成分耐受度进行护肤方案匹配推理。" },
  { repo: "pet-expert", title: "猫狗健康问诊专家系统", category: "expert", domain: "health", rules: 26, stack: "ExpertEngine · PWA", meta: "26 条规则", demo: "https://solcat1007.github.io/pet-expert/", desc: "针对犬猫食欲、排泄、精神与皮毛异常提供居家观察与就医建议。" },

  // IT 与工程排障 (tech)
  { repo: "prompt-expert", title: "AI 提示词工程诊断专家系统", category: "expert", domain: "tech", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/prompt-expert/", desc: "围绕需求表达、结构设计、约束控制与迭代调优诊断提示词翻车根因与改进策略。" },
  { repo: "sec-expert", title: "网络安全事件研判专家系统", category: "expert", domain: "tech", rules: 25, stack: "ExpertEngine · PWA", meta: "25 条规则", demo: "https://solcat1007.github.io/sec-expert/", desc: "基于流量异常、日志告警与进程行为辅助研判安全事件类型与止损动作。" },
  { repo: "devops-expert", title: "DevOps 故障排查专家系统", category: "expert", domain: "tech", rules: 26, stack: "ExpertEngine · PWA", meta: "26 条规则", demo: "https://solcat1007.github.io/devops-expert/", desc: "面向构建流水线、容器编排与发布异常进行根因定位与回滚决策推理。" },
  { repo: "network-expert", title: "网络故障诊断专家系统", category: "expert", domain: "tech", rules: 26, stack: "ExpertEngine · PWA", meta: "26 条规则", demo: "https://solcat1007.github.io/network-expert/", desc: "逐层排查物理链路、DNS、路由抖动与端口连通性并给出诊断命令。" },
  { repo: "dba-expert", title: "数据库故障诊断专家系统", category: "expert", domain: "tech", rules: 26, stack: "ExpertEngine · PWA", meta: "26 条规则", demo: "https://solcat1007.github.io/dba-expert/", desc: "定位慢查询锁等待、连接池耗尽、主从延迟与磁盘瓶颈问题。" },
  { repo: "car-expert", title: "汽车故障诊断专家系统", category: "expert", domain: "tech", rules: 32, stack: "ExpertEngine · PWA", meta: "32 条规则", demo: "https://solcat1007.github.io/car-expert/", desc: "结合异响、仪表故障灯、启动表现与工况推理车辆常见机械电路故障。" },
  { repo: "career-expert", title: "IT 职业规划专家系统", category: "expert", domain: "tech", rules: 27, stack: "ExpertEngine · PWA", meta: "27 条规则", demo: "https://solcat1007.github.io/career-expert/", desc: "根据技术栈偏好、工作年限与能力模型推理技术方向与进阶路径。" },
  { repo: "pc-build-expert", title: "电脑装机兼容性诊断专家系统", category: "expert", domain: "tech", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/pc-build-expert/", desc: "依据 CPU 插槽、主板芯片组、内存代际与电源功率推理装机兼容性瓶颈与升级建议。" },
  { repo: "watch-expert", title: "腕表选购与养护诊断专家系统", category: "expert", domain: "tech", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/watch-expert/", desc: "结合机芯类型、防水等级、表径与佩戴场景推理选表方向与走时/进水养护要点。" },

  // 餐饮与风味诊断 (food)
  { repo: "chef-expert", title: "菜谱搭配专家系统", category: "expert", domain: "food", rules: 28, stack: "ExpertEngine · PWA", meta: "28 条规则", demo: "https://solcat1007.github.io/chef-expert/", desc: "根据手头食材、口味偏好与烹饪器材推理家常菜谱与火候要点。" },
  { repo: "baking-expert", title: "烘焙翻车诊断专家系统", category: "expert", domain: "food", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/baking-expert/", desc: "分析戚风塌陷、面团不发、曲奇摊平与烤色不均等烘焙失败根因。" },
  { repo: "coffee-expert", title: "咖啡冲煮诊断专家系统", category: "expert", domain: "food", rules: 26, stack: "ExpertEngine · PWA", meta: "26 条规则", demo: "https://solcat1007.github.io/coffee-expert/", desc: "依据酸苦涩风味偏差、流速与粉水比调整研磨度、水温与注水手法。" },
  { repo: "tea-expert", title: "茶叶冲泡诊断专家系统", category: "expert", domain: "food", rules: 21, stack: "ExpertEngine · PWA", meta: "21 条规则", demo: "https://solcat1007.github.io/tea-expert/", desc: "针对六大茶类发酵度、器皿材质与投茶量给出水温与出汤时间建议。" },
  { repo: "wine-expert", title: "葡萄酒品鉴与侍酒诊断专家系统", category: "expert", domain: "food", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/wine-expert/", desc: "围绕醒酒时间、侍酒温度、香气缺陷与餐酒搭配进行推理评估。" },
  { repo: "cocktail-expert", title: "鸡尾酒调制与配方诊断专家系统", category: "expert", domain: "food", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/cocktail-expert/", desc: "根据基酒风味、酸甜苦平衡与融水程度诊断调酒配方与摇合技法。" },
  { repo: "perfume-expert", title: "香水选香与香调诊断专家系统", category: "expert", domain: "food", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/perfume-expert/", desc: "依据前中后调、香调家族、场合与季节推理选香方向与被稀释/串味的保存建议。" },

  // 自然、户外与生态 (nature)
  { repo: "plant-expert", title: "植物病虫害诊断专家系统", category: "expert", domain: "nature", rules: 26, stack: "ExpertEngine · PWA", meta: "26 条规则", demo: "https://solcat1007.github.io/plant-expert/", desc: "通过叶片黄化斑点、茎干状态与浇水光照条件识别植物病虫害。" },
  { repo: "aquarium-expert", title: "水族箱生态诊断专家系统", category: "expert", domain: "nature", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/aquarium-expert/", desc: "结合氨氮亚盐指标、藻类爆发与鱼只状态排查硝化系统失衡原因。" },
  { repo: "fishing-expert", title: "钓鱼鱼情研判专家系统", category: "expert", domain: "nature", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/fishing-expert/", desc: "综合气压水温、风向水深与目标鱼种推理钓位选择与饵料线组搭配。" },
  { repo: "camping-expert", title: "露营装备与故障研判专家系统", category: "expert", domain: "nature", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/camping-expert/", desc: "针对海拔温差、风雪地形与帐篷炉具异常给出露营装备核查建议。" },
  { repo: "astronomy-expert", title: "天文观测诊断专家系统", category: "expert", domain: "nature", rules: 26, stack: "ExpertEngine · PWA", meta: "26 条规则", demo: "https://solcat1007.github.io/astronomy-expert/", desc: "依据光害等级、视宁度、月相与望远镜口径推理当晚适宜观测目标。" },
  { repo: "weather-expert", title: "天气现象研判专家系统", category: "expert", domain: "nature", rules: 26, stack: "ExpertEngine · PWA", meta: "26 条规则", demo: "https://solcat1007.github.io/weather-expert/", desc: "结合云状演变、气压变化与温湿露点进行常见中小尺度天气科普判读。" },

  // 学科、人文与博弈 (learning)
  { repo: "logic-puzzle-expert", title: "逻辑推理谜题专家系统", category: "expert", domain: "learning", rules: 21, stack: "ExpertEngine · PWA", meta: "21 条规则", demo: "https://solcat1007.github.io/logic-puzzle-expert/", desc: "运用产生式规则求解经典真假话岛屿与约束满足逻辑谜题。" },
  { repo: "chess-expert", title: "国际象棋局面诊断专家系统", category: "expert", domain: "learning", rules: 28, stack: "ExpertEngine · PWA", meta: "28 条规则", demo: "https://solcat1007.github.io/chess-expert/", desc: "围绕王城安全、中心控制、兵形弱点与子力活跃度评估棋局战略计划。" },
  { repo: "study-expert", title: "学习方法诊断专家系统", category: "expert", domain: "learning", rules: 27, stack: "ExpertEngine · PWA", meta: "27 条规则", demo: "https://solcat1007.github.io/study-expert/", desc: "诊断假性努力、遗忘过快与偏科瓶颈，匹配间隔重复与主动回忆策略。" },
  { repo: "language-expert", title: "外语学习诊断专家系统", category: "expert", domain: "learning", rules: 21, stack: "ExpertEngine · PWA", meta: "21 条规则", demo: "https://solcat1007.github.io/language-expert/", desc: "针对听说读写短板、词汇量阶段与输入习惯制定外语突破方案。" },
  { repo: "music-expert", title: "音乐学习诊断专家系统", category: "expert", domain: "learning", rules: 21, stack: "ExpertEngine · PWA", meta: "21 条规则", demo: "https://solcat1007.github.io/music-expert/", desc: "排查节奏不稳、视奏卡顿与乐理薄弱环节，提供针对性练习曲目建议。" },
  { repo: "photo-expert", title: "摄影参数诊断专家系统", category: "expert", domain: "learning", rules: 22, stack: "ExpertEngine · PWA", meta: "22 条规则", demo: "https://solcat1007.github.io/photo-expert/", desc: "诊断糊片、过曝欠曝、噪点与景深失控原因，给出曝光三要素参数建议。" },
  { repo: "legal-expert", title: "法律咨询专家系统", category: "expert", domain: "learning", rules: 29, stack: "ExpertEngine · PWA", meta: "29 条规则", demo: "https://solcat1007.github.io/legal-expert/", desc: "面向劳动争议、消费维权与合同纠纷提供证据留存与维权途径科普。" },
  { repo: "financial-expert", title: "个人理财规划专家系统", category: "expert", domain: "learning", rules: 28, stack: "ExpertEngine · PWA", meta: "28 条规则", demo: "https://solcat1007.github.io/financial-expert/", desc: "围绕应急备用金、负债结构与风险承受度进行家庭资产配置科普演示。" },
  { repo: "expert-lottery", title: "规则驱动抽奖系统", category: "expert", domain: "learning", rules: 15, stack: "ExpertEngine · HTML5", meta: "15 条规则", demo: "https://solcat1007.github.io/expert-lottery/", desc: "把抽奖资格、保底补偿与奖池权重全部透明建模为可审计产生式规则。" },

  // ===== 纯前端独立工具与小游戏 (webtools) =====
  { repo: "quick-calculator", title: "Quick Calculator 快捷计算器", category: "webtools", stack: "HTML5 · PWA", meta: "单文件工具", demo: "https://solcat1007.github.io/quick-calculator/", desc: "支持键盘快捷输入与历史记录回溯的轻量在线计算器。" },
  { repo: "password-generator", title: "Password Generator 密码生成器", category: "webtools", stack: "WebCrypto · PWA", meta: "加密随机", demo: "https://solcat1007.github.io/password-generator/", desc: "基于浏览器加密安全随机源的密码生成与熵值强度评估工具。" },
  { repo: "unit-converter", title: "Unit Converter 单位换算器", category: "webtools", stack: "HTML5 · PWA", meta: "多维换算", demo: "https://solcat1007.github.io/unit-converter/", desc: "涵盖长度、质量、温度、面积与存储容量的即时双向换算器。" },
  { repo: "pomodoro", title: "Pomodoro 番茄专注计时器", category: "webtools", stack: "HTML5 · PWA", meta: "专注统计", demo: "https://solcat1007.github.io/pomodoro/", desc: "支持自定义专注与休息时长、轮次统计及提示音的番茄钟。" },
  { repo: "note-pad", title: "Note Pad 在线记事本", category: "webtools", stack: "HTML5 · LocalStorage", meta: "自动保存", demo: "https://solcat1007.github.io/note-pad/", desc: "打开即写、本地持久化的零干扰纯文本与 Markdown 便签本。" },
  { repo: "note-helper", title: "Note Helper 笔记文本助手", category: "webtools", stack: "HTML5 · JS", meta: "文本整理", demo: "https://solcat1007.github.io/note-helper/", desc: "集成字数统计、去重排版与待办摘录的轻量笔记辅助页面。" },
  { repo: "todo-list", title: "Todo List 待办事项清单", category: "webtools", stack: "HTML5 · Drag & Drop", meta: "本地持久化", demo: "https://solcat1007.github.io/todo-list/", desc: "支持优先级过滤、拖拽排序与离线存储的简洁任务清单。" },
  { repo: "day-counter", title: "Day Counter 纪念日与倒数日", category: "webtools", stack: "HTML5 · PWA", meta: "日期推算", demo: "https://solcat1007.github.io/day-counter/", desc: "重要日程倒计时、已过天数计算与日期间隔推算工具。" },
  { repo: "typing-speed", title: "Typing Speed 打字测速训练", category: "webtools", stack: "HTML5 · Canvas", meta: "WPM 实时曲线", demo: "https://solcat1007.github.io/typing-speed/", desc: "实时统计每分钟击键速度（WPM）、准确率与错字分布的打字练习页。" },
  { repo: "pixel-draw", title: "Pixel Draw 在线像素画板", category: "webtools", stack: "Canvas 2D · HTML5", meta: "导出 PNG", demo: "https://solcat1007.github.io/pixel-draw/", desc: "支持网格尺寸切换、调色板吸管、填充与无损导出 PNG 的像素编辑器。" },
  { repo: "breathing-exercise", title: "Breathing Exercise 呼吸引导", category: "webtools", stack: "WebAudio · PWA", meta: "4-7-8 节律", demo: "https://solcat1007.github.io/breathing-exercise/", desc: "内置箱式呼吸与 4-7-8 放松节律的视觉及轻柔音频引导工具。" },
  { repo: "2048-game", title: "2048 数字滑块拼图", category: "webtools", stack: "HTML5 · CSS3 · JS", meta: "触控与键盘", demo: "https://solcat1007.github.io/2048-game/", desc: "流畅动画与最高分本地记录的经典 2048 益智游戏。" },
  { repo: "snake-game", title: "Snake 经典贪吃蛇", category: "webtools", stack: "Canvas 2D · JS", meta: "多档速度", demo: "https://solcat1007.github.io/snake-game/", desc: "支持键盘与触控方向操控的原生 Canvas 贪吃蛇游戏。" },
  { repo: "memory-game", title: "Memory Game 记忆翻牌配对", category: "webtools", stack: "HTML5 · CSS3 · JS", meta: "步数挑战", demo: "https://solcat1007.github.io/memory-game/", desc: "考验瞬时空间记忆的卡片翻转配对益智小游戏。" },

  // ===== Python / CLI 与服务端工具 (python) =====
  { repo: "pr-trim", title: "PRTrim 剪辑缓存清理工具", category: "python", stack: "Python · tkinter · CLI", meta: "跨平台 GUI/CLI", demo: "", desc: "Premiere Pro 媒体缓存扫描、.prproj 断链检测、大文件归档与安全清理工具。" },
  { repo: "subtitle-converter", title: "Subtitle Converter 字幕转换器", category: "python", stack: "Python · Zero-Dep", meta: "SRT / ASS / VTT", demo: "", desc: "支持时间轴整体偏移校准与多编码识别的 SRT、ASS、VTT 字幕互转工具。" },
  { repo: "video-inspector", title: "Video Inspector 视频元数据检查器", category: "python", stack: "Python · FFprobe", meta: "批量媒体分析", demo: "", desc: "快速提取视频编码格式、码率、帧率、色彩空间与音轨流信息的命令行工具。" },
  { repo: "lottery-site", title: "漫展抽奖与返图展示系统", category: "python", stack: "Python · Flask · Gunicorn", meta: "并发文件锁", demo: "", desc: "面向漫展现场的限定奖池抽奖、HEIC 自动转码返图墙与摄影师留言后台。" },
  { repo: "wechat-bot", title: "WeChatBot 微信智能助手", category: "python", stack: "Python · Automation", meta: "v3.28", demo: "", desc: "基于 Python 的微信消息自动化处理与对话接入机器人框架。" }
];
