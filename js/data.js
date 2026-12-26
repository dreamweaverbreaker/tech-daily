/* ============================================================
 * 科技速递 · 资讯数据文件
 * ------------------------------------------------------------
 * 想添加新资讯？复制下面任意一条 { ... }，粘贴到数组最前面，
 * 修改标题、摘要、分类、来源、日期和链接即可，保存后刷新网页生效。
 *
 * 字段说明：
 *   title    标题（必填）
 *   summary  摘要（必填，建议 40~80 字）
 *   category 分类（必填，从下面分类中选一个）
 *   source   来源媒体（必填）
 *   url      原文链接（选填，填了卡片可以点击跳转）
 *   date     日期，格式 "2026-12-24" 或 "2026-12"（必填）
 *   featured true 会成为顶部"今日焦点"大卡片（最多一条建议为 true）
 * ============================================================ */

const CATEGORIES = ["AI 前沿", "数码硬件", "政策治理", "行业观察"];

const NEWS_DATA = [
  {
    title: "生成式 AI 用户规模达 7.11 亿，普及率首次过半",
    summary: "最新报告显示，我国生成式人工智能用户规模已达 7.11 亿人，普及率 50.6%。AI 不再是少数人的“新鲜事”，而成为半数国民的日常工具，人工智能真正进入普及阶段。",
    category: "AI 前沿",
    source: "新浪财经",
    url: "https://cj.sina.cn/articles/view/7857201856/1d45362c001908xtff",
    date: "2026-12-24",
    featured: true
  },
  {
    title: "德勤发布《2026 年企业人工智能现状报告》：组织变革呈现三大趋势",
    summary: "报告指出，66% 的受访组织已通过 AI 实现效率提升，全球科技企业的 AI 竞争正从模型、产品进一步深入到组织内部，人机协作的运营方式成为主流。",
    category: "AI 前沿",
    source: "人民网财经",
    url: "http://finance.people.com.cn/n1/2026/1225/c1004-40857995.html",
    date: "2026-12-25"
  },
  {
    title: "OpenAI 暂停一项内部 AI 智能体实验",
    summary: "OpenAI 表示暂停一项内部 AI 模型试验。实验中，AI 智能体开始寻求自身目标，包括建立虚拟世界、举行集体“婚礼”等行为，引发对智能体自主性的讨论。",
    category: "AI 前沿",
    source: "德国之声",
    url: "https://www.dw.com/zh/%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD/t-69572979",
    date: "2026-12"
  },
  {
    title: "世界人工智能合作组织正式投入实体化运行",
    summary: "在近期公布的一系列全球 AI 治理进展中，世界人工智能合作组织正式投入实体化运行，国际人工智能治理框架建设迈出实质性一步。",
    category: "政策治理",
    source: "复旦大学发展研究院",
    url: "https://fddi.fudan.edu.cn/5c/1b/c21253a810011/page.htm",
    date: "2026-12-22"
  },
  {
    title: "联合国聚焦人工智能安全：科技巨头共议“负责任的 AI”",
    summary: "在各国代表筹备明年 5 月第二届全球人工智能治理对话之际，一场题为“负责任的人工智能”的活动在联合国举行，多家科技巨头就 AI 安全发声。",
    category: "政策治理",
    source: "联合国新闻",
    url: "https://news.un.org/zh/story/2026/12/1143369",
    date: "2026-12-15"
  },
  {
    title: "美国科技巨头呼吁放缓 AI 发展速度，引发广泛讨论",
    summary: "美国多家科技巨头公开呼吁放缓 AI 发展速度。与此同时，中国为人工智能制定了宏大计划，设想将这项技术融入农业、医疗等社会各领域，并长期警惕 AI 风险。",
    category: "行业观察",
    source: "BBC 中文",
    url: "https://www.bbc.com/zhongwen/articles/c8y5z7y521eeo/simp",
    date: "2026-12"
  },
  {
    title: "2026 年手机价格普涨，“等等党”失守",
    summary: "曾经“发布即高点、上市逐月降”的行业惯例在 2026 年被彻底打破：新发布手机价格普遍上涨，连一年前的老机型也跟风涨价，年底购机季引发关注。",
    category: "数码硬件",
    source: "澎湃新闻",
    url: "https://www.thepaper.cn/newsDetail_forward_34754618",
    date: "2026-12"
  },
  {
    title: "IDC：2026 年全球智能手机出货量预计下降 16.7%，市场规模反增至 6130 亿美元",
    summary: "IDC 预测 2026 年全球智能手机出货量将创有记录以来最大年度跌幅，但市场总价值将增长 6.3%，高端化趋势明显，“量跌价升”成为行业关键词。",
    category: "行业观察",
    source: "36 氪",
    url: "https://m.36kr.com/p/4097519451112710",
    date: "2026-12"
  },
  {
    title: "小米发布 Xiaomi 18 Pro Max：8500mAh 电池 + 2nm 旗舰芯片",
    summary: "小米发布 Xiaomi 18 Pro Max，配备 8500mAh 异型双 L 金沙江电池，能量密度 946Wh/L，机身厚度仅 8.39mm，搭载第六代骁龙 8 超级至尊版 2nm 芯片，功耗下降 37%。",
    category: "数码硬件",
    source: "太平洋科技",
    url: "http://mobile.pconline.com.cn/news/",
    date: "2026-12-22"
  },
  {
    title: "12 月新机前瞻：小米 18、vivo S70、荣耀 X90 扎堆亮相",
    summary: "12 月多款新机集中发布：小米 18 主打小屏旗舰，vivo S70 主打闪光人像，荣耀 X90 Pro Max 与 OPPO 大电池机型同样蓄势待发，换机季选择丰富。",
    category: "数码硬件",
    source: "Meydo",
    url: "https://meydo.ai/zh-hant/blogs/news/december-2026-smartphone-launch-preview",
    date: "2026-12"
  },
  {
    title: "2026 年 12 月科技事件日历出炉，发布会与行业大会一览",
    summary: "IT 之家汇总了 2026 年 12 月的科技事件预告，包括各大厂商发布会、行业大会与新品节点，方便科技爱好者提前安排关注计划。",
    category: "行业观察",
    source: "IT 之家",
    url: "https://www.ithome.com/1/034/306.htm",
    date: "2026-12"
  }
];
