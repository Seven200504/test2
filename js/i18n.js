const i18n = {
  zh: {
    // Nav
    nav_about: '关于',
    nav_education: '教育',
    nav_experience: '实习',
    nav_competitions: '比赛',
    nav_research: '科研',
    nav_campus: '校园',
    nav_skills: '技能',

    // Hero
    hero_name: '沈可涵',
    hero_subtitle: '金融工程 · 量化金融',
    hero_school: '香港中文大学（深圳）',
    hero_contact: '联系方式',

    // About
    about_title: '关于我',
    about_text1: '香港中文大学（深圳）金融工程（量化方向）本科生，专注于量化金融、因子投资与机器学习交叉领域。具备扎实的数理统计基础与丰富的量化研究实战经验，致力于将数据驱动方法应用于金融市场分析。',
    about_text2: '曾在多家券商金工组、私募基金及会计师事务所实习，参与高频因子构建、择时策略研发、事件驱动策略回测等项目；多次在数学建模与商业案例竞赛中获奖。',
    about_tags: ['量化研究', '因子投资', '机器学习', '高频数据', '资产定价', '数据科学'],

    // Education
    education_title: '教育经历',
    edu_cuhksz_school: '香港中文大学（深圳）',
    edu_cuhksz_degree: '金融工程 - 量化方向 本科',
    edu_cuhksz_date: '2023 年 9 月 — 至今',
    edu_cuhksz_courses_label: '核心课程',
    edu_cuhksz_courses: [
      '微积分', '线性代数', '概率论与数理统计', '常微分方程',
      '随机过程', '最优化', '数学建模', '微观经济学', '宏观金融学',
      '计量经济学', '行为经济学', '公司金融学', '投资组合分析与管理',
      '固定收益分析', '期权期货与衍生品', '金融科技实践',
      '最优化算法在机器学习中的应用', 'Python（中级）', '数据结构',
      '机器学习', '加密货币与区块链'
    ],
    edu_berkeley_school: '加利福尼亚大学伯克利分校',
    edu_berkeley_degree: '哈斯商学院（HASS）暑期交流',
    edu_berkeley_date: '2025 年 6 月 — 2025 年 8 月',
    edu_berkeley_courses_label: '课程成绩',
    edu_berkeley_courses: ['行为金融学（A range）', '公司金融学（A range）'],
    edu_highschool_school: '杭州市学军中学（紫金港校区）',
    edu_highschool_degree: '高中',
    edu_highschool_date: '2020 年 9 月 — 2023 年 6 月',

    // Experience
    experience_title: '实习经历',
    exp_1_title: '港股增强型股东回报因子研究 — 考虑净回购的股息率+因子',
    exp_1_company: '中欧瑞博 × 香港中文大学（深圳）数据科学学院',
    exp_1_role: '量化研究（Capstone 项目 · 团队 3 人）',
    exp_1_date: '2026 年 1 月 — 2026 年 5 月',
    exp_1_award: '1/45 Outstanding Award',
    exp_1_details: [
      '独立负责日频回购因子与事件驱动策略全部模块；覆盖 HSCI 成分股约 1,044 只股票、3,383 个交易日、157 万条日频观测。',
      '构建滚动累积回购金额、回购收益率、每股回购金额等基础因子，使用日频横截面 Spearman 秩相关进行 IC 检验；一年期滚动回购金额 IC 均值 0.0103。',
      '设计多类增强因子（截面变换、增量/加速度、事件交互、残差化、OOS 时间切分）；回购金额与公告事件交互后 IC 提升至 0.022–0.023（t > 2.5）。',
      '搭建事件驱动策略回测框架，覆盖多持有期；1 天持有期组合年化 20.62%，夏普 0.80，信息比率 0.68。',
      '使用 CAPM 与两/三因子模型结合 Newey-West HAC 标准误进行 Alpha 归因；5 天持有期策略年化 Alpha 约 4.2%–4.6%。'
    ],
    exp_2_title: '量化研究员实习生',
    exp_2_company: '北京安贤私募基金管理有限公司',
    exp_2_role: '量化研究员实习生',
    exp_2_date: '2025 年 12 月 — 2026 年 2 月',
    exp_2_details: [
      '基于 A 股 Level-2 高频数据（逐笔委托、逐笔成交、Snapshot）开展微观结构因子研究，利用上午盘订单流信息预测 11:30 至次日的横截面超额收益。',
      '构建多类订单流事件驱动因子（Cancel Impact、Cancel Spread 及订单簿价差因子），通过识别金额 Top20% 大额撤单事件刻画价格冲击路径。',
      '核心单因子 IC 达 0.043+（t-stat ≈ 17），系列因子 IC 达 0.02+（t-stat > 10）。',
      '设计事件级→日度因子聚合框架，系统分析异常值来源，重新设计中间价对齐逻辑，显著提升因子稳定性与回测表现。'
    ],
    exp_3_title: '量化研究员助理',
    exp_3_company: '国联 & 民生证券金工组',
    exp_3_role: '量化研究员助理',
    exp_3_date: '2025 年 4 月 — 2025 年 6 月',
    exp_3_details: [
      '构建并评估多个量价择时策略版本（ver0–ver16），涵盖统计反转、价量共振、订单流失衡等经典结构，引入动态门限与冷却机制控制交易频率。',
      '设计微观结构特征（ofi、taker_ratio、price_pos_in_bar 等），采用 future VWAP 作为收益基准，构建净值曲线并进行 IS/OOS 分离测试。',
      '引入机器学习模型（LightGBM、LSTM）进行信号预测与择时判断，结合置信度过滤与 class weight 调控提升预测分布泛化能力。',
      '构建解释性驱动的特征筛选框架（GRU + Saliency Map + TSR + Permutation Importance），特征数由 68 缩减至 52，Test MSE 降至 0.1279，IC 提升 0.0102。'
    ],
    exp_4_title: '量化研究实习生',
    exp_4_company: '国泰海通金工组（远程）',
    exp_4_role: '量化研究实习生',
    exp_4_date: '2024 年 4 月 — 2025 年 6 月',
    exp_4_details: [
      '构建并迭代多版本因子模型体系（VER1–VER22），涵盖 MLP、LightGBM、LSTM、BiLSTM、Attention 等架构，以 MSE 与 Rank IC 双指标评估。',
      '自定义排序优化损失函数（RankNet / Tanh Rank IC / Sampled Pairwise Loss），使用基础 MLP 模型实现 IC 由 0.062 提升至 0.088。',
      '构建高鲁棒性训练框架：Dropout、Batch Normalization、LeakyReLU、Cosine Annealing、Early Stopping 等，增强小样本场景泛化能力。',
      '开发金融特定数据处理流程：横截面标准化、滞后特征构造、按日期分组缺失值填补、信息量+方差联合特征筛选。'
    ],
    exp_5_title: '财务审计实习生',
    exp_5_company: '天健会计师事务所杭州总所',
    exp_5_role: '财务审计实习生（11 总 3 部）',
    exp_5_date: '2024 年 12 月 — 2025 年 1 月',
    exp_5_details: [
      '跟随团队前往英特集团 4 个子公司进行监盘及盘点、拉取回单并对账。',
      '协助完成年度审计报告，负责审计底稿的注释编辑、Excel 链接及校对。',
      '自主完成审计底稿自动化（Python-Excel 代码编程）。'
    ],
    exp_6_title: '融资业务部经理助理',
    exp_6_company: '海通证券股份有限公司（浙江分公司）',
    exp_6_role: '融资业务部经理助理 · 投行部',
    exp_6_date: '2024 年 7 月 — 2024 年 8 月',
    exp_6_details: [
      '研读海通证券内部培训材料，熟悉券商行业整体及融资业务部门的业务开展模式。',
      '从需求和供给两维度分析目标公司所在领域现状，查阅 WHO、卫健委等权威数据及 Nature 论文。',
      '基于证监委科创版上市要求评估目标公司核心技术，为其制定融资计划。',
      '使用 Wind、同花顺等平台拉取数据，使用 Canvas、PowerPoint、Adobe InDesign 排版优化 20 页投资推介书。'
    ],
    exp_7_title: '金融产品经理助理',
    exp_7_company: '中国银行（浙江省分行）',
    exp_7_role: '金融产品经理助理 · 金融部',
    exp_7_date: '2023 年 12 月 — 2024 年 1 月',
    exp_7_details: [
      '协助完成中国交通投资集团有限公司 5 个相关项目，涵盖矿山、高速扩建、存量审核及追加贷款。',
      '搜集目标公司年报、信用评级报告等信息，建立现金流模型，预测高速公路车流量及盈利情况。'
    ],

    // Competitions
    competitions_title: '比赛经历',
    comp_1_name: 'HKSI 案例比赛 2026（Fintech 主题）',
    comp_1_award: '半决赛晋级（Semi-finalist）',
    comp_1_role: 'StashAway 项目组',
    comp_1_desc: '提出 AI 驱动的"认知中断"反诈框架，设计多维行为风险评分模型与三层 AI 干预架构，完成商业化设计并向高管完成英文提案路演。',
    comp_2_name: '美国大学生数学建模竞赛（MCM）2026',
    comp_2_award: 'B 题：太空电梯月球殖民地物流系统',
    comp_2_role: '团队编号：2604556',
    comp_2_desc: '构建"成本–时间–环境"多目标优化模型，求得最优混合策略（45% 火箭 + 55% 电梯），工期缩短 40%+，成本降低 20%+。全文 LaTeX 撰写 25 页。',
    comp_3_name: '"云工开物" AI+运营新势力实训营',
    comp_3_award: '第一名',
    comp_3_role: '组长',
    comp_3_desc: '设计覆盖"策略生成—效果评估—调整—再生成"的结构化提示词系统，载入 MCP 模块，实现多节点 AI 营销链路自动衔接与策略复盘闭环。',
    comp_4_name: '第一届"良文杯"统计建模与 AI 预测挑战赛 2025',
    comp_4_award: '初赛 TOP 15',
    comp_4_role: '组员 · 算法设计',
    comp_4_desc: '设计 Directional Penalty Loss 降低方向性误判，方向预测准确率提升 3.7%；构建双分支输出结构与可学习时间感知位置编码，极端行情 F1 提升 5.2%。',
    comp_5_name: '欧莱雅 Brandstorm 商业创新挑战赛 2025',
    comp_5_award: '中国大陆赛区冠军 / 全球前五十',
    comp_5_role: '组员 · 市场调研 & 营销策略负责人',
    comp_5_desc: '提出面向 30-50 岁男性的智能护发产品"DARKLION"，构建设备+药剂+App 生态系统，完成竞品分析、用户细分与全年营销策划。',
    comp_6_name: '美国大学生数学建模竞赛（MCM）2025',
    comp_6_award: 'Meritorious Award（一等奖）',
    comp_6_role: '团队编号：2522826 · A 题',
    comp_6_desc: '开发"StairWear Analyzer"数学模型，基于 Archard 磨损理论分析历史建筑楼梯磨损特征，结合 GMM、小波分析，模型预测与历史记录一致性通过卡方检验。',
    comp_7_name: '第二届 AI For Science 科技竞赛（大湾区）2024',
    comp_7_award: '二等奖 · 单题前十 · 总榜前一百',
    comp_7_role: '建模 & 论文手',
    comp_7_desc: '使用 LightGBM 作为基础预测模型，整合 FinBERT 进行新闻情感分析，多轮集成训练与超参数优化提升预测精度。',
    comp_8_name: '全国大学生数学建模竞赛 2024（广东赛区）',
    comp_8_award: '省级三等奖',
    comp_8_role: '建模 & 编程手',
    comp_8_desc: '利用差分法、微元法和积分构建龙身运动模型，应用螺旋最小化搜索法优化路径，降低模型误差。',
    comp_9_name: '深圳杯数学建模挑战赛 2024',
    comp_9_award: '入围决赛',
    comp_9_role: '建模 & 编程手',
    comp_9_desc: '基于 LM 算法建立多残骸落点精确位置和时间模型，通过旋涡模型与聚类模型验证与优化。',
    comp_10_name: '名企挑战赛（第八届 华南赛区）',
    comp_10_award: '深圳市赛区第三名',
    comp_10_role: '队长',
    comp_10_desc: '选择现制茶饮行业分析消费降级背景下的商业运营模式，统筹各方信息、组织线上会议并合理分配任务。',

    // Research
    research_title: '科研经历',
    res_1_name: 'Factorsim（因子2组）',
    res_1_role: '组员',
    res_1_date: '2024 年 10 月 — 至今',
    res_1_details: [
      '基于日频量价数据，针对 A 股全体股票，开发结合低波动率、收益率与小单成交特征的复合因子，IC 稳定在 0.025 以上。',
      '设计 fillna、ifelse 等函数替代常规 numpy 方法，确保在无有效数据时安全退出并返回默认值，保证因子计算稳定性。',
      '在多轮回测中通过因子分层和 IC 分析优化因子表现，确保 IC、分层 Alpha 等指标稳定。'
    ],

    // Campus
    campus_title: '校园经历',
    campus_1_name: '金融工程学会（学术性社团）',
    campus_1_role: '副社长（2025.09-至今） / 学术部成员（2024.09-至今）',
    campus_1_desc: '协助组织"上证 ETF"宣讲活动；撰写"金融工程强相关实习面试题库建立"策划案；主要负责"因子投资"课程筹建和运营。',
    campus_2_name: '求索小组（数学·创业）',
    campus_2_role: '主要负责人（2023.09-至今）',
    campus_2_desc: '提出并实施小组初步构想，负责小组初期建立；参与论坛日常管理及新成员筛选工作。',
    campus_3_name: 'TEDxCUHKSZ',
    campus_3_role: '策划部副部长（2023.09-至今）',
    campus_3_desc: '协助管理层面试和筛选新成员；独立完成 OPENx 年度活动的策划和方案撰写。',
    campus_4_name: '聚乐部',
    campus_4_role: '财务 & 活动部负责人（2023.09-2024.09）',
    campus_4_desc: '组织和协调钢琴教师与学员间的对接及试课活动；负责日常课程管理、考勤记录及部门财务协调。',
    campus_5_name: '推理协会',
    campus_5_role: '外联部成员（2023.09-2024.09）',
    campus_5_desc: '独立完成一次学院规模的活动策划案书写；与学生会和其他社团部门沟通协调活动细节。',

    // Skills
    skills_title: '技能与证书',
    skills_programming_title: '编程语言',
    skills_programming: ['Python', 'SQL', 'MATLAB', 'LaTeX', 'HTML/CSS'],
    skills_quant_title: '量化技能',
    skills_quant: ['因子构建', '横截面回归', 'Fama-French 归因', '高频数据分析', '回测框架', '机器学习'],
    skills_tools_title: '工具与平台',
    skills_tools: ['pandas', 'numpy', 'statsmodels', 'scipy', 'matplotlib', 'scikit-learn', 'LightGBM', 'PyTorch', 'Wind', '同花顺'],
    skills_language_title: '语言能力',
    skills_language: 'TOEFL 96/120（2025.09）',
    skills_cert_title: '证书与奖牌',
    skills_cert: 'World Quant Challenge 铜牌',

    // Interests
    interests_title: '兴趣爱好',
    interest_1: 'Kaggle ML 竞赛',
    interest_2: '小提琴（业余 10 级）',
    interest_3: '辩论写作（知乎 7w+ 浏览）',
    interest_4: '篮球',
    interest_5: '游泳',

    // Footer
    footer_text: '© 2025 Kehan Shen. All Rights Reserved.',
    back_to_top: '回到顶部',

    // Other
    expand: '展开详情',
    collapse: '收起',
    download_resume: '下载简历',
  },

  en: {
    // Nav
    nav_about: 'About',
    nav_education: 'Education',
    nav_experience: 'Experience',
    nav_competitions: 'Competitions',
    nav_research: 'Research',
    nav_campus: 'Campus',
    nav_skills: 'Skills',

    // Hero
    hero_name: 'Kehan Shen',
    hero_subtitle: 'Financial Engineering · Quantitative Finance',
    hero_school: 'The Chinese University of Hong Kong, Shenzhen',
    hero_contact: 'Contact',

    // About
    about_title: 'About Me',
    about_text1: 'Undergraduate in Financial Engineering (Quantitative Finance) at The Chinese University of Hong Kong, Shenzhen, focusing on the intersection of quantitative finance, factor investing, and machine learning. Equipped with a solid foundation in mathematics and statistics, along with extensive hands-on experience in quantitative research.',
    about_text2: 'Internship experience spans quantitative research at securities firms, hedge funds, and accounting firms, covering high-frequency factor construction, market timing strategies, and event-driven backtesting. Multiple awards in mathematical modeling and business case competitions.',
    about_tags: ['Quantitative Research', 'Factor Investing', 'Machine Learning', 'High-Frequency Data', 'Asset Pricing', 'Data Science'],

    // Education
    education_title: 'Education',
    edu_cuhksz_school: 'The Chinese University of Hong Kong, Shenzhen',
    edu_cuhksz_degree: 'B.Sc. Financial Engineering — Quantitative Finance',
    edu_cuhksz_date: 'Sep 2023 — Present',
    edu_cuhksz_courses_label: 'Core Courses',
    edu_cuhksz_courses: [
      'Calculus', 'Linear Algebra', 'Probability & Statistics', 'ODEs',
      'Stochastic Processes', 'Optimization', 'Mathematical Modeling',
      'Microeconomics', 'Macro Finance', 'Econometrics', 'Behavioral Economics',
      'Corporate Finance', 'Portfolio Analysis & Management',
      'Fixed Income Analysis', 'Options, Futures & Derivatives',
      'FinTech Practice', 'Optimization in Machine Learning',
      'Python (Intermediate)', 'Data Structures', 'Machine Learning',
      'Cryptocurrency & Blockchain'
    ],
    edu_berkeley_school: 'University of California, Berkeley',
    edu_berkeley_degree: 'Haas School of Business · Summer Session',
    edu_berkeley_date: 'Jun 2025 — Aug 2025',
    edu_berkeley_courses_label: 'Grades',
    edu_berkeley_courses: ['Behavioral Finance (A range)', 'Corporate Finance (A range)'],
    edu_highschool_school: 'Hangzhou Xuejun High School (Zijingang)',
    edu_highschool_degree: 'High School',
    edu_highschool_date: 'Sep 2020 — Jun 2023',

    // Experience
    experience_title: 'Experience',
    exp_1_title: 'Enhanced Shareholder Return Factor for HK Stocks — Net Buyback-Adjusted Dividend Yield+',
    exp_1_company: 'China Europe Ruibo × CUHK(SZ) School of Data Science',
    exp_1_role: 'Quantitative Research (Capstone Project · Team of 3)',
    exp_1_date: 'Jan 2026 — May 2026',
    exp_1_award: '1/45 Outstanding Award',
    exp_1_details: [
      'Independently built daily-frequency buyback factors and event-driven strategy modules; covered ~1,044 HSCI constituent stocks, 3,383 trading days, and 1.57M daily observations.',
      'Constructed rolling cumulative buyback amount, buyback yield, and per-share buyback amount factors; one-year rolling buyback amount achieved IC mean of 0.0103 via Spearman rank correlation.',
      'Designed multiple enhanced factor variants; buyback amount × event dummy interaction lifted IC to 0.022–0.023 (t > 2.5).',
      'Built event-driven backtesting framework across multiple holding periods; 1-day holding portfolio achieved 20.62% annualized return, Sharpe 0.80, IR 0.68.',
      'Performed Alpha attribution using CAPM and 2/3-factor models with Newey-West HAC; 5-day holding strategy yielded annualized Alpha of ~4.2%–4.6% (2F model).'
    ],
    exp_2_title: 'Quantitative Research Intern',
    exp_2_company: 'Beijing Anxian Private Equity Fund Management Co., Ltd.',
    exp_2_role: 'Quantitative Research Intern',
    exp_2_date: 'Dec 2025 — Feb 2026',
    exp_2_details: [
      'Conducted microstructure factor research using A-share Level-2 high-frequency data (tick-level orders, trades, snapshots), predicting cross-sectional excess returns from morning order flow.',
      'Constructed multiple order-flow event-driven factors (Cancel Impact, Cancel Spread, order book spread factors), identifying top-20% large cancellation events to characterize price impact paths.',
      'Core single-factor IC reached 0.043+ (t-stat ≈ 17); series factors achieved IC of 0.02+ (t-stat > 10).',
      'Designed event-level → daily factor aggregation framework; diagnosed and fixed mid-price alignment logic, significantly improving factor stability and backtest performance.'
    ],
    exp_3_title: 'Quantitative Research Assistant',
    exp_3_company: 'Guolian & Minsheng Securities — Financial Engineering',
    exp_3_role: 'Quantitative Research Assistant',
    exp_3_date: 'Apr 2025 — Jun 2025',
    exp_3_details: [
      'Built and evaluated multiple market-timing strategies (ver0–ver16) covering statistical reversal, volume-price resonance, and order flow imbalance; introduced dynamic thresholds and cooldown mechanisms.',
      'Designed microstructure features (ofi, taker_ratio, price_pos_in_bar); used future VWAP as return benchmark with IS/OOS split testing and confusion matrix diagnostics.',
      'Introduced ML models (LightGBM, LSTM) for signal prediction with confidence filtering and class weight tuning.',
      'Built explainability-driven feature selection framework (GRU + Saliency Map + TSR + Permutation Importance); reduced features from 68 to 52, Test MSE dropped to 0.1279, IC improved by 0.0102.'
    ],
    exp_4_title: 'Quantitative Research Intern',
    exp_4_company: 'Guotai Haitong Securities — Financial Engineering (Remote)',
    exp_4_role: 'Quantitative Research Intern',
    exp_4_date: 'Apr 2024 — Jun 2025',
    exp_4_details: [
      'Built and iterated multi-version factor models (VER1–VER22) covering MLP, LightGBM, LSTM, BiLSTM, and Attention architectures with dual MSE & Rank IC evaluation.',
      'Custom-designed ranking loss functions (RankNet / Tanh Rank IC / Sampled Pairwise Loss); boosted IC from 0.062 to 0.088 with a basic MLP model.',
      'Built robust training framework with Dropout, Batch Normalization, LeakyReLU, Cosine Annealing, and Early Stopping for small-sample financial data scenarios.',
      'Developed financial data processing pipeline: cross-sectional standardization, lagged feature construction, grouped missing value imputation, and joint information+variance feature selection.'
    ],
    exp_5_title: 'Financial Audit Intern',
    exp_5_company: 'Pan-China Certified Public Accountants — Hangzhou HQ',
    exp_5_role: 'Financial Audit Intern',
    exp_5_date: 'Dec 2024 — Jan 2025',
    exp_5_details: [
      'Participated in inventory monitoring and reconciliation at 4 subsidiaries of Intech Group.',
      'Assisted in completing annual audit reports, responsible for audit working paper annotations, Excel linking, and proofreading.',
      'Independently automated audit working papers using Python-Excel programming.'
    ],
    exp_6_title: 'Financing Business Assistant Manager',
    exp_6_company: 'Haitong Securities Co., Ltd. (Zhejiang Branch)',
    exp_6_role: 'IBD · Financing Business Assistant',
    exp_6_date: 'Jul 2024 — Aug 2024',
    exp_6_details: [
      'Studied internal training materials and analyzed sales data to understand business models and strategic layouts of the securities industry.',
      'Analyzed the target startup\'s domain from both demand and supply perspectives, referencing WHO, NHFPC data, and Nature publications.',
      'Evaluated the target company\'s core technology against STAR Market listing requirements and developed a tailored financing plan.',
      'Used Wind and iFinD platforms for data retrieval; designed and polished a 20-page investment pitchbook using Canvas, PowerPoint, and Adobe InDesign.'
    ],
    exp_7_title: 'Financial Product Manager Assistant',
    exp_7_company: 'Bank of China (Zhejiang Branch)',
    exp_7_role: 'Financial Product Manager Assistant',
    exp_7_date: 'Dec 2023 — Jan 2024',
    exp_7_details: [
      'Assisted in 5 projects for China Communications Investment Group, covering mining, highway expansion, annual credit review, and additional loan facilities.',
      'Collected annual reports and credit rating reports; built cash flow models to forecast highway traffic volume and profitability.'
    ],

    // Competitions
    competitions_title: 'Competitions',
    comp_1_name: 'HKSI Case Competition 2026 (Fintech)',
    comp_1_award: 'Semi-finalist',
    comp_1_role: 'StashAway Track',
    comp_1_desc: 'Proposed an AI-driven "Cognitive Safeguard Framework" to combat financial fraud; designed multi-dimensional behavioral risk scoring and a three-tier AI intervention architecture; delivered English pitch to StashAway executives.',
    comp_2_name: 'MCM/ICM 2026',
    comp_2_award: 'Problem B: Lunar Colony Logistics with Space Elevator',
    comp_2_role: 'Team #2604556',
    comp_2_desc: 'Built a "cost–time–environment" multi-objective optimization model; derived optimal hybrid strategy (45% rocket + 55% elevator), reducing construction time by 40%+ and cost by 20%+. Full 25-page LaTeX paper.',
    comp_3_name: '"Yungong Kaiwu" AI + Operations Bootcamp',
    comp_3_award: '1st Place',
    comp_3_role: 'Team Leader',
    comp_3_desc: 'Designed a structured prompt-chain system covering "strategy generation → evaluation → prompt refinement → regeneration" with MCP modules for multi-node AI marketing automation.',
    comp_4_name: '1st "Liangwen Cup" Statistical Modeling & AI Challenge 2025',
    comp_4_award: 'Preliminary Top 15',
    comp_4_role: 'Algorithm Design',
    comp_4_desc: 'Designed Directional Penalty Cross-Entropy Loss with 4× penalty for directional misclassification; built dual-branch architecture with learnable temporal position encoding. Directional accuracy +3.7%, extreme-regime F1 +5.2%.',
    comp_5_name: 'L\'Oréal Brandstorm 2025',
    comp_5_award: 'China Mainland Champion / Global Top 50',
    comp_5_role: 'Market Research & Marketing Strategy Lead',
    comp_5_desc: 'Proposed "DARKLION" smart hair-care product for men aged 30–50, integrating device + formula + app ecosystem; conducted competitive analysis, user segmentation, and full-year marketing campaign planning.',
    comp_6_name: 'MCM/ICM 2025',
    comp_6_award: 'Meritorious Award',
    comp_6_role: 'Team #2522826 · Problem A',
    comp_6_desc: 'Developed "StairWear Analyzer" mathematical model based on Archard wear theory for archaeological stair wear analysis; integrated GMM and wavelet analysis; model predictions consistent with historical records via chi-squared test.',
    comp_7_name: '2nd AI For Science Competition (Greater Bay Area) 2024',
    comp_7_award: '2nd Prize · Topic Top 10 · Overall Top 100',
    comp_7_role: 'Modeling & Paper Writing',
    comp_7_desc: 'Used LightGBM as base model with FinBERT-based news sentiment analysis; multi-round ensemble training and hyperparameter optimization for stock trend prediction.',
    comp_8_name: 'CUMCM 2024 (Guangdong Division)',
    comp_8_award: 'Provincial 3rd Prize',
    comp_8_role: 'Modeling & Programming',
    comp_8_desc: 'Built dragon-dance kinematic model using finite difference, infinitesimal element, and integral methods; applied spiral minimization search for path optimization.',
    comp_9_name: 'Shenzhen Cup Mathematical Modeling Challenge 2024',
    comp_9_award: 'Finalist',
    comp_9_role: 'Modeling & Programming',
    comp_9_desc: 'Established multi-debris localization model using Levenberg-Marquardt algorithm; validated with vortex models and clustering for precision optimization.',
    comp_10_name: 'Corporate Challenge (8th Edition, South China)',
    comp_10_award: 'Shenzhen 3rd Place',
    comp_10_role: 'Team Leader',
    comp_10_desc: 'Analyzed freshly-made tea industry business models under consumption downgrade; coordinated team meetings, information synthesis, and task delegation.',

    // Research
    research_title: 'Research',
    res_1_name: 'Factorsim (Factor Team 2)',
    res_1_role: 'Team Member',
    res_1_date: 'Oct 2024 — Present',
    res_1_details: [
      'Developed composite factors combining low volatility, returns, and small-order characteristics using daily price-volume data for the entire A-share market; IC stable above 0.025.',
      'Designed safe-exit utility functions (fillna, ifelse) replacing standard numpy methods to ensure computation stability when valid data is unavailable.',
      'Optimized factor performance through multi-round backtesting with factor stratification and IC analysis.'
    ],

    // Campus
    campus_title: 'Campus Activities',
    campus_1_name: 'Financial Engineering Society',
    campus_1_role: 'Vice President (Sep 2025–) / Academic Dept. (Sep 2024–)',
    campus_1_desc: 'Assisted in organizing "SSE ETF" promotion events; authored the "FE Internship Interview Question Bank" proposal; led the development and operation of the "Factor Investing" course.',
    campus_2_name: 'Math & Entrepreneurship Study Group',
    campus_2_role: 'Founder & Lead (Sep 2023–)',
    campus_2_desc: 'Conceived and established the group; managed forum operations and new member selection.',
    campus_3_name: 'TEDxCUHKSZ',
    campus_3_role: 'Deputy Director of Curation (Sep 2023–)',
    campus_3_desc: 'Assisted in interviewing and selecting new members; independently planned and drafted the annual OPENx event proposal.',
    campus_4_name: 'Music Club',
    campus_4_role: 'Finance & Events Lead (Sep 2023–Sep 2024)',
    campus_4_desc: 'Coordinated piano teacher-student matching and trial lessons; managed daily course operations, attendance, and departmental finances.',
    campus_5_name: 'Deduction & Mystery Club',
    campus_5_role: 'External Relations (Sep 2023–Sep 2024)',
    campus_5_desc: 'Authored a college-wide event proposal; liaised with student union and other clubs to coordinate event details.',

    // Skills
    skills_title: 'Skills & Certifications',
    skills_programming_title: 'Programming',
    skills_programming: ['Python', 'SQL', 'MATLAB', 'LaTeX', 'HTML/CSS'],
    skills_quant_title: 'Quantitative',
    skills_quant: ['Factor Construction', 'Cross-Sectional Regression', 'Fama-French Attribution', 'High-Frequency Data', 'Backtesting', 'Machine Learning'],
    skills_tools_title: 'Tools & Platforms',
    skills_tools: ['pandas', 'numpy', 'statsmodels', 'scipy', 'matplotlib', 'scikit-learn', 'LightGBM', 'PyTorch', 'Wind', 'iFinD'],
    skills_language_title: 'Languages',
    skills_language: 'TOEFL 96/120 (Sep 2025)',
    skills_cert_title: 'Certificates & Badges',
    skills_cert: 'World Quant Challenge — Bronze',

    // Interests
    interests_title: 'Interests',
    interest_1: 'Kaggle ML Competitions',
    interest_2: 'Violin (Amateur Level 10)',
    interest_3: 'Debate Writing (Zhihu 70k+ views)',
    interest_4: 'Basketball',
    interest_5: 'Swimming',

    // Footer
    footer_text: '© 2025 Kehan Shen. All Rights Reserved.',
    back_to_top: 'Back to Top',

    // Other
    expand: 'Expand',
    collapse: 'Collapse',
    download_resume: 'Download Resume',
  }
};
