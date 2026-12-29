window.DECK_DATA = {
  "slides": [
    {
      "id": 1,
      "section": "开场",
      "title": "当物理世界可以被实时计算",
      "subtitle": "NeDO 如何赋能数字内容创作、工业研发、生物医学与具身智能",
      "visible": [
        "当物理世界可以被实时计算",
        "NeDO 如何赋能数字内容创作、工业研发、生物医学与具身智能"
      ],
      "notes": "面料厂的客户能否在寄样之前，就看到不同面料的成衣效果？一顶降落伞打开不到一秒，为什么要动用两千个计算核心算两天？这两个问题反映了物理计算的两种价值，一种改变客户体验，一种帮助工程师判断高代价的设计风险。今天想请大家想一想，自己行业里什么决定会因为仿真更快、更可靠而改变。",
      "sources": [
        {
          "url": "https://zhoujingyu.com/nedo/",
          "title": "NeDO 项目主页：论文、演示与社区案例"
        },
        {
          "url": "https://github.com/zhojyu/nedo",
          "title": "NeDO 开源仓库与最新 README"
        }
      ],
      "evidence": "summary"
    },
    {
      "id": 2,
      "section": "个人简介",
      "title": "曹俊杰",
      "subtitle": "大连理工大学数学科学学院 · 副教授",
      "visible": [
        "曹俊杰",
        "大连理工大学数学科学学院 · 副教授"
      ],
      "notes": "我们曾在机场的室外百米场景中用激光雷达识别客机，实时跟踪其位置，支持飞机泊位引导。2021 年初完成核心算法研发与测试，8 月首批设备进场测试，2022 年 3 月进入试运行阶段。截至 2023 年，相关产品累计销售 2,000 万元。销售数据属于此前的民航项目，与 NeDO 无关。目前正在组建校企联合实验室，推进民航科研与应用。学术数据采用 2026 年 12 月 16 日 Google Scholar 快照。",
      "sources": [
        {
          "url": "assets/junjie-cao-scholar-20261216.pdf",
          "title": "Google Scholar 统计快照 · 2026.12.16"
        },
        {
          "url": "https://scholar.google.com/citations?user=BJ0esbQAAAAJ&hl=en",
          "title": "Google Scholar：Junjie Cao 个人档案"
        },
        {
          "url": "https://jjcao.github.io/publications.html",
          "title": "个人主页：精选论文与研究成果"
        },
        {
          "url": "assets/lidar-airport-project.png",
          "title": "本人提供的 LiDAR 项目材料：算法、设备、机场通告与累计销售"
        },
        {
          "url": "https://faculty.dlut.edu.cn/jjcao/zh_CN/index.htm",
          "title": "大连理工大学：曹俊杰个人主页"
        }
      ],
      "evidence": "summary"
    },
    {
      "id": 24,
      "section": "两项贡献",
      "title": "NeDO 如何改变物理仿真？",
      "subtitle": "从衣服起皱到玻璃破碎，为什么同一套求解方法能处理这么不同的现象？",
      "visible": [
        "NeDO 如何改变物理仿真？",
        "从衣服起皱到玻璃破碎，为什么同一套求解方法能处理这么不同的现象？"
      ],
      "notes": "物理模型与求解策略解耦。模型告诉我们当前状态还偏离物理要求多少、往哪个方向偏。神经网络利用这些反馈和之前的调整，给出下一步修正，再由物理模型重新评价。\n\n从布料到实体、从弹性形变到撕裂，物理模型和物体之间的连接关系会改变。团队在多种可变形物体实验中复用了同一套权重。更换任务后是否需要微调或重训，取决于具体问题。\n\n这里的民主平权指降低对高端计算设备的依赖。过去一些需要高端服务器的仿真任务，有机会直接在日常终端上完成。手机与浏览器已有交互演示，更多边缘设备上的产品机会还要看具体任务对精度、延迟和内存的要求。",
      "sources": [
        {
          "url": "https://jjcao.github.io/nedo-significance/",
          "title": "NeDO 的意义与愿景：模型与求解解耦；降低使用、研究与开发门槛"
        },
        {
          "url": "https://zhoujingyu.com/nedo/",
          "title": "NeDO 项目主页：论文、方法与公开演示"
        },
        {
          "url": "https://github.com/zhojyu/nedo",
          "title": "NeDO 开源仓库：模型、训练与实现"
        }
      ],
      "evidence": "summary"
    },
    {
      "id": 3,
      "section": "四个领域",
      "title": "四个领域，新的产业机会",
      "subtitle": "当高保真物理仿真变得更快、更经济、更易部署，哪些行业将从中受益？",
      "visible": [
        "四个领域，新的产业机会",
        "当高保真物理仿真变得更快、更经济、更易部署，哪些行业将从中受益？",
        "数字内容创作",
        "新一代内容生产工具与互动产品",
        "降低游戏、影视、数字人和虚拟服装的制作成本，创造高品质的实时互动体验。",
        "40%–60%",
        "Eventyrsport 估计改版轮数减少",
        "工业研发",
        "新一代工业仿真与智能设计软件",
        "贯通设计、仿真与优化，探索更多设计方案，减少实物试验，缩短研发周期。",
        "50%",
        "马瑞利预计实体样机需求减少",
        "生物医学",
        "生物医学仿真平台与个体化诊疗服务",
        "从细胞、组织到器官，模拟复杂生命过程，支持疾病研究、药械研发与个体化诊疗。",
        "1.76 亿美元",
        "Heartflow 2025 年营收",
        "具身智能",
        "机器人训练与验证的物理仿真基础设施",
        "大规模生成物理交互数据，训练与验证机器人技能，降低数据采集和真机试错成本。",
        "NVIDIA 用物理仿真生成 78 万条训练轨迹，仅用 11 小时，相当于 6,500 小时人工示范数据。"
      ],
      "notes": "标签说明 NeDO 的应用进展。数字内容创作已有服装、数字人等演示验证。其余三个领域是待验证的应用方向。四组行业数字均来自外部案例，不能当作 NeDO 的实测结果或收益承诺。\n\nA ｜ 数字内容创作。设计师可以先试版型和面料，消费者可以实时体验虚拟试穿。丹麦户外品牌 Eventyrsport 使用 Style3D 后，先在数字样衣上修改两到三轮，再向供应商索取实物样衣。品牌估计，相比传统流程，改版轮数减少了 40%–60%。该比例只针对改版轮数。\n\nB ｜ 工业研发。汽车零部件供应商马瑞利用西门子 Simcenter Amesim 比较汽车热管理系统设计。研发团队希望少做实体样机，更快响应客户。企业预计，仿真流程全面投入使用并融入研发后，所需实体样机数量可减少一半。50% 是对样机数量的预估，不能据此推算研发总成本降幅。\n\nC ｜ 生物医学。产品可以是服务科研和药械开发的仿真平台，也可以是面向医院的个体化分析服务。Heartflow 根据患者的冠脉 CT 影像建立三维模型，利用 AI 和流体仿真分析血流与压力，辅助医生评估冠脉狭窄的影响。2025 年公司总营收 1.76 亿美元，同比增长 40%。年报称收入几乎全部来自 FFRCT 分析。这个案例说明个体化计算服务有付费市场，NeDO 在血流计算中的适用性仍需验证。\n\nD ｜ 具身智能。NVIDIA 在 GR00T N1 白皮书第 7 页报告，预训练和后训练合计生成 78 万条仿真轨迹，仅用 11 小时，相当于 6,500 小时人工示范数据。\n\n以桌面搬运为例，研究人员先通过遥操作采集几十条人工示范。DexMimicGen 把动作拆成抓取、搬运、放置等片段。物体和容器换了位置，系统就按新位置调整动作，再平滑地连接起来。\n\n动作连起来，杯子就一定能放进篮子吗？虚拟机器人要在物理仿真中逐步执行动作，最后检查任务是否完成。只有成功的轨迹才进入训练集。仅预训练阶段，54 种起点与终点容器组合各生成 1 万条，共 54 万条。\n\n企业可以用少量人工示范覆盖更多场景，减少反复遥操作采集的成本。11 小时是生成这批数据的用时，6,500 小时是等量示范的累计时长。两者的比值不能当作物理求解器的加速倍数。NeDO 在这项任务上的表现尚待验证。",
      "sources": [
        {
          "title": "Style3D × Eventyrsport · 数字样衣与改版轮数",
          "url": "https://www.style3d.com/case-studies/eventyrsport-3d-appeal-workflow/"
        },
        {
          "title": "西门子 × 马瑞利 · 汽车热管理系统研发",
          "url": "https://resources.sw.siemens.com/en-US/case-study-marelli/"
        },
        {
          "title": "Heartflow · 2025 财年业绩公告",
          "url": "https://www.sec.gov/Archives/edgar/data/1464521/000146452126000040/htfl-20260318xex99_1.htm"
        },
        {
          "url": "https://d1qx31qr3h6wln.cloudfront.net/publications/GR00T%20N1%20Whitepaper.pdf#page=7",
          "title": "NVIDIA · GR00T N1 原始白皮书，第 7 页，仿真轨迹生成与筛选"
        },
        {
          "title": "Heartflow · 2025 年报，冠脉血流仿真与收入构成",
          "url": "https://www.sec.gov/Archives/edgar/data/1464521/000146452126000042/htfl-20251231x10k.htm"
        }
      ],
      "evidence": "external"
    },
    {
      "id": 21,
      "section": "服装产业",
      "title": "Style3D：从数字服装走向具身智能",
      "subtitle": "刘郴于 2015 年创办凌迪科技。这家公司的设计软件能模拟面料如何垂落、起褶，让设计师在打样前就能比较不同方案。",
      "visible": [
        "Style3D：从数字服装走向具身智能",
        "刘郴于 2015 年创办凌迪科技。这家公司的设计软件能模拟面料如何垂落、起褶，让设计师在打样前就能比较不同方案。",
        "3,000+ 家客户",
        "进入 NVIDIA Newton 生态",
        "凌迪研究院与图形学团队",
        "面料厂、品牌方、代工厂",
        "FashionCraft 动态试穿"
      ],
      "notes": "从数字样衣到机器人训练，两个市场都需要计算布料怎样起褶、受力和变形。凌迪的 SolverStyle3D 已集成到 NVIDIA、Google DeepMind 和迪士尼研究院共同发起的开源物理引擎 Newton。2026 年 12 月的升级增加了刚体和柔性物体的双向作用。以机械臂提起装有苹果的布袋为例，袋子带动苹果，苹果的重量又把布袋往下拉。\\n\\n三位研究者共同参与的高性能 CPU 布料仿真论文，获计算机图形学顶会 SIGGRAPH 2025 最佳论文荣誉提名。论文有八位作者，Zixuan Lu、Ziheng Liu 为共同第一作者。研究者把服装划分成多个区域，让多核处理器并行计算，论文展示了倒立、跳舞等动作下的服装仿真。\n\n王华民于 2025 年当选国际计算机学会（ACM）杰出会员，获表彰的正是他在图形学与计算机视觉中的物理建模和仿真贡献。杨垠获美国国家科学基金会 CAREER 奖（2019），该奖支持有潜力在研究和教育方面发挥带头作用的青年教师。蒋陈凡夫是加州大学洛杉矶分校数学教授，带领人工智能与视觉计算实验室，与合作者共同提出 IPC 接触算法，让柔性物体在挤压、折叠时保持表面不相互穿透。\n\n凌迪科技把服装行业的经验与计算机图形学研究结合起来，做出企业可以日常使用的工具。客户总数来自 2026 年 9 月的《经济观察报》报道，覆盖公司不同业务，不能视为某个求解器的付费客户数。王华民的职务见 SIGGRAPH 2026。杨垠、蒋陈凡夫曾加入研究院，以下介绍研究背景，不推断目前任职。IPC 是蒋陈凡夫等人的合作研究，不代表 Style3D 产品采用该算法。\n\n海天材料为近 700 种面料建档，每种面料都有二维码。依次点击实物布样、手机展厅、成衣预览，展示客户如何选布。品牌方可以在实物打样前修改版型，代工厂可以把数字款式展示给不同买家。前三个案例的配图和数据来自 Style3D 对应客户案例，展示客户的业务流程。最后一项为独立开发者将 NeDO 接入 FashionCraft 的视频。 三个行业案例说明数字化如何改变选样、改版和展示。近 700 种及约 1 万款分别是入库与设计规模，无法据此推算销量或节省费用。可与伙伴讨论的指标包括寄样件数、改版轮数和选样等待时间。我们希望为已有工具提供求解能力，避免重复开发同类服装软件。",
      "sources": [
        {
          "title": "Newton 官方代码 · SolverStyle3D",
          "url": "https://github.com/newton-physics/newton/tree/main/newton/_src/solvers/style3d"
        },
        {
          "title": "界面新闻 · 凌迪科技升级 Newton 仿真求解器",
          "url": "https://www.jiemian.com/article/15482735.html"
        },
        {
          "title": "ACM 2025 年杰出会员名单 · 王华民及其获选理由",
          "url": "https://www.acm.org/binaries/content/assets/press-releases/2025/december/distinguished-members-2025.pdf#page=6"
        },
        {
          "title": "杨垠 · NSF CAREER 奖与 SIGGRAPH 2025 最佳论文荣誉提名",
          "url": "https://yangzzzy.github.io/"
        },
        {
          "title": "UCLA · 蒋陈凡夫的实验室及代表性贡献",
          "url": "https://math.ucla.edu/~cffjiang/index.html"
        },
        {
          "title": "王华民 · 学术简历及获奖记录",
          "url": "https://wanghmin.github.io/uploads/Huamin_Wang_CV.pdf#page=9"
        },
        {
          "title": "凌迪科技 · 公司与产品",
          "url": "https://www.style3d.com/aboutus/introduction?lang=zh-CN"
        },
        {
          "title": "经济观察报 · 公司客户规模（2026 年 9 月）",
          "url": "https://m.eeo.com.cn/2026/0916/1037759.shtml"
        },
        {
          "title": "Style3D · 创始人刘郴",
          "url": "https://zhresource.style3d.com/academy1"
        },
        {
          "title": "SIGGRAPH 2026 · 王华民",
          "url": "https://s2026.conference-schedule.org/presenter/?uid=769143"
        },
        {
          "title": "凌迪研究院 · 成立与团队介绍",
          "url": "https://zhresource.style3d.com/news5"
        },
        {
          "title": "王华民、杨垠等 · 高性能 CPU 布料仿真",
          "url": "https://wanghmin.github.io/publication/lu-2025-hpc/Lu-2025-HPC.pdf"
        },
        {
          "title": "蒋陈凡夫等 · IPC 接触算法",
          "url": "https://ipc-sim.github.io/"
        },
        {
          "url": "https://x.com/PdaU3yaeE56Xce3/status/2129689958441275834",
          "title": "ChamIseul Creator：NeDO 接入 FashionCraft（原帖）"
        },
        {
          "url": "https://zhoujingyu.com/nedo/",
          "title": "NeDO 官方主页：FashionCraft 社区演示"
        },
        {
          "title": "Z Potentials 对话凌迪科技 · 虚拟样衣与机器人训练",
          "url": "https://zhuanlan.zhihu.com/p/2041209740928225692"
        },
        {
          "title": "海天材料 · 数字面料库",
          "url": "https://www.style3d.com/case-studies/htt-corporation-client-engagement/"
        },
        {
          "title": "Eventyrsport · 打样",
          "url": "https://www.style3d.com/case-studies/eventyrsport-3d-appeal-workflow/"
        },
        {
          "title": "Kashion · 数字款式展示",
          "url": "https://www.style3d.com/case-studies/kashion-turning-ai-3d-business-value/"
        }
      ],
      "evidence": "fashion"
    },
    {
      "id": 4,
      "section": "性能与成本",
      "title": "双层服装仿真快于实时，三类穿插均为零",
      "subtitle": "单张 RTX 4090 模拟穿双层衣服上下楼。布料自身、内外两层、衣服与人体之间都没有穿插。",
      "visible": [
        "双层服装仿真快于实时，三类穿插均为零",
        "单张 RTX 4090 模拟穿双层衣服上下楼。布料自身、内外两层、衣服与人体之间都没有穿插。",
        "双层服装 · 论文 64.98 有效帧/秒",
        "新版预计约 90 fps · 待同条件复测"
      ],
      "notes": "论文附录说明实验使用单张 NVIDIA RTX 4090。表 4 的双层服装有约 2.31 万顶点、4.54 万个三角面，物理步长 1/300 秒，每步迭代 5 次，平均耗时 3.08 毫秒。按 60 Hz 目标折算，每帧需要 5 步，论文报告 64.98 有效帧/秒，约为实时的 1.08 倍。该数值衡量物理计算吞吐量，未计入完整应用的显示开销。每步迭代 20 次时降至 28.40 有效帧/秒。\n\n48 分 47 秒来自开源 README 的新版布料模型（50 万步），与论文早期训练用时分开报告。约 0.44 MB 按 11 万个参数各 4 字节估算，仅为权重大小。训练利用物理能量，无需其他求解器预先计算运动轨迹，仍需服装模型和人体动作。\n\n团队预计新实现可达到约 90 fps，目前缺少同一硬件、同一算例与相同精度设置下的正式复测。该数字单独标注为估计值，不参与论文测速对比。\n\n表 1 的双层服装算例中，每步迭代 5 次，三类相交三角形对的逐帧平均数均为 0。这个指标说明几何上没有穿插。受力是否准确，还要单独检验。后面的独立对比实验采用另一套测试条件。",
      "sources": [
        {
          "url": "https://zhoujingyu.com/nedo/",
          "title": "NeDO 项目主页：论文、演示与社区案例"
        },
        {
          "url": "https://github.com/zhojyu/nedo#pretrained-checkpoint",
          "title": "README：预训练模型的步数、数据与精确训练时间"
        },
        {
          "url": "https://zhoujingyu.com/nedo.pdf#page=18",
          "title": "NeDO 论文 · 表 4 双层服装算例、物理步长与有效帧率"
        },
        {
          "title": "NeDO 论文 · 表 1，三类相交与有效帧率",
          "url": "https://zhoujingyu.com/nedo.pdf#page=9"
        }
      ],
      "evidence": "team"
    },
    {
      "id": 5,
      "section": "联合建模",
      "title": "跳一段舞，哪些细节最难算？",
      "subtitle": "看背带会不会滑动，毛衣能否留在裤腰里，吊坠怎样随身体摆动。",
      "visible": [
        "跳一段舞，哪些细节最难算？",
        "看背带会不会滑动，毛衣能否留在裤腰里，吊坠怎样随身体摆动。"
      ],
      "notes": "这个算例的核心是多种表示联合建模，以及复杂穿着关系的仿真。模型设置由团队补充确认：人体与多层服装采用 mesh / 薄壳模型；项链与吊坠采用 tetmesh / 实体模型。讲解先指出视频中的两类模型，再引导听众观察三个服装仿真难点：一是紧身上衣和裤子，二是细长背带，三是毛衣塞进裤子的穿着关系。这些对象和穿着关系在同一场景中共同出现，体现服装、人体与配饰一起仿真的能力。上半为真人画面，下半为 NeDO 仿真。公开视频来源为官网 Abstract 正上方；具体表示类型和难点依据团队在本次讨论中的补充说明。",
      "sources": [
        {
          "url": "https://zhoujingyu.com/nedo/",
          "title": "NeDO 项目主页：Abstract 上方的真人动作与仿真对照视频"
        },
        {
          "url": "https://zhoujingyu.com/_astro/kunkun.D0XfhYXa.mp4",
          "title": "官网原视频文件：kunkun.D0XfhYXa.mp4"
        }
      ],
      "evidence": "team"
    },
    {
      "id": 17,
      "section": "永久变形",
      "title": "纸上的折痕，罐身的凹陷",
      "subtitle": "包装设计关心的一个问题，是运输挤压后还会留下多深的凹痕。",
      "visible": [
        "纸上的折痕，罐身的凹陷",
        "包装设计关心的一个问题，是运输挤压后还会留下多深的凹痕。"
      ],
      "notes": "先看纸张揉皱，再看易拉罐被压扁。两段都突出塑性形变：作用结束后，物体仍保留改变后的形状。项目主页把两者列为训练中未见的塑性模型测试。这里展示的是 NeDO 在加入相应材料模型后继续求解的能力；视频播放速度不作为计算帧率。纸张对应论文 Fig.16，易拉罐对应 Fig.7。",
      "sources": [
        {
          "url": "https://zhoujingyu.com/nedo/",
          "title": "项目主页：Generalize to Novel Energy Formulations"
        },
        {
          "url": "https://zhoujingyu.com/_astro/crumple.DVutPJmZ.mp4",
          "title": "原视频：纸样薄片揉皱"
        },
        {
          "url": "https://zhoujingyu.com/_astro/can.P42p4tAJ.mp4",
          "title": "原视频：易拉罐受压与卸载"
        },
        {
          "url": "https://zhoujingyu.com/nedo.pdf#page=6",
          "title": "论文：塑性形变与易拉罐实验"
        }
      ],
      "evidence": "team"
    },
    {
      "id": 18,
      "section": "撕裂与破碎",
      "title": "撕裂和破碎之后，继续计算运动",
      "subtitle": "物理模型给出断裂规则。物体一分为二后，求解器继续计算各部分的运动和碰撞。",
      "visible": [
        "撕裂和破碎之后，继续计算运动",
        "物理模型给出断裂规则。物体一分为二后，求解器继续计算各部分的运动和碰撞。"
      ],
      "notes": "左边看布片被拉开，右边看球撞碎玻璃杯。布料与杯子分别代表薄壳和四面体实体的拓扑变化。论文说明训练集中没有断裂，展示时没有重新训练网络。断裂规则由物理模型给定：布料按拉伸阈值断边，杯子按抗拉强度断开四面体界面；NeDO 在网格更新后继续求解。玻璃杯视频是原始球击杯子案例，不是茶壶恢复算例。",
      "sources": [
        {
          "url": "https://zhoujingyu.com/nedo.pdf#page=6",
          "title": "论文 Fracture：布料和玻璃杯的拓扑变化及无需重训"
        },
        {
          "url": "https://zhoujingyu.com/_astro/pull.MhwDZ7SH.mp4",
          "title": "原视频：布片拉伸撕裂"
        },
        {
          "url": "https://zhoujingyu.com/_astro/ball-glass.vD4mVqnU.mp4",
          "title": "原视频：球击碎玻璃杯"
        }
      ],
      "evidence": "team"
    },
    {
      "id": 19,
      "section": "网页交互",
      "title": "打开浏览器，亲手拉一拉软球",
      "subtitle": "游戏和互动展示可以让用户当场改变软硬、施加外力，观察不同的结果。",
      "visible": [
        "打开浏览器，亲手拉一拉软球",
        "游戏和互动展示可以让用户当场改变软硬、施加外力，观察不同的结果。"
      ],
      "notes": "点击“开始软球交互”载入官方网页演示。先切换 Pull（也可按住 Shift），拖动球体，再松手看回弹；切换刚度观察软硬变化。当前官方交互页标注 NeDO v2，网格为 2,068 顶点、5,863 四面体，模型为 114,628 参数、100 万步训练。它与前面 48 分 47 秒、50 万训练步的公开布料 checkpoint 不是同一版本，不能混用训练数据。该网页通过 WebGPU 运行；本页统一称网页交互。封面使用论文软球实验图，注明其为论文示例，不冒充网页运行截图。",
      "sources": [
        {
          "url": "https://ankachan.github.io/nedo-demos/#squishy-ball-heading",
          "title": "官方 Squishy Ball 网页交互"
        },
        {
          "url": "https://zhoujingyu.com/nedo.pdf#page=8",
          "title": "封面参考：论文 Fig.17 的软球示例"
        }
      ],
      "evidence": "team"
    },
    {
      "id": 8,
      "section": "刚体与机构",
      "title": "转动一个齿轮，整套机构怎么动？",
      "subtitle": "团队用重新训练的模型演示机械联动，右侧另附开发者的齿轮实例。",
      "visible": [
        "转动一个齿轮，整套机构怎么动？",
        "团队用重新训练的模型演示机械联动，右侧另附开发者的齿轮实例。"
      ],
      "notes": "团队的六格演示依次展示机器人与布料、关节机械装置、连杆机构、多米诺、平衡结构和摆球。原动图为约 9.96 秒 MP4，按原速循环播放；编码帧率不代表求解速度。作者长文明示，刚体与 MPM 使用重新训练的网络。因此本页属于团队拓展研究，不将原始布料版本约 110K 参数、48 分 47 秒训练及布料权重零样本泛化口径套到这组刚体结果。点击“亲手试一试”进入官方网页刚体交互；“返回视频”恢复六格演示。网页交互与六格视频是两个展示入口，不保证当前网页版本包含视频中的全部场景。右侧保留 kogu 的齿轮与机械联动原帖。",
      "sources": [
        {
          "url": "https://x.com/AnkaHeChen/status/2132915143940202724",
          "title": "AnkaHeChen：NeDO 拓展研究与刚体六格演示（原帖）"
        },
        {
          "url": "https://x.com/i/article/2130423354213720064",
          "title": "作者长文：Long Lasting Problems in Simulation Solved by NeDO"
        },
        {
          "url": "https://ankachan.github.io/nedo-demos/#rigid",
          "title": "NeDO 官方网页刚体与关节交互"
        },
        {
          "url": "https://github.com/AnkaChan/newton-neural/tree/ankac/nedo-solver",
          "title": "NeDO / Newton 拓展研究分支"
        },
        {
          "url": "https://x.com/koguGameDev/status/2132684501314859242",
          "title": "kogu：齿轮与机械交互演示"
        }
      ],
      "evidence": "team"
    },
    {
      "id": 16,
      "section": "规模迁移",
      "title": "小网格训练，大规模测试",
      "subtitle": "训练只用了 15 件单层服装。下表比较每件衣服的平均网格规模与论文中最大的测试算例。",
      "visible": [
        "小网格训练，大规模测试",
        "训练只用了 15 件单层服装。下表比较每件衣服的平均网格规模与论文中最大的测试算例。"
      ],
      "notes": "这一页比较训练网格的平均规模与论文已经报告的最大测试规模。训练均值按 15 个单层服装模板统计：7 个来自 HOOD，8 个来自 ContourCraft；顶点范围 971–12,146，平均 5,185；三角面片范围 1,758–23,949，平均 10,183。这里不是把动作帧或批次累加。测试顶点最大值来自第 4.5 节、Fig.26 的实体梁分辨率实验：最高约 501K 顶点，每时间步 10 次迭代；该算例未公开给出四面体单元总数或 FPS。三角面片最大值来自 Table 4 的 Hanging 算例（Fig.37），报告 38.2K 顶点、75.4K 三角面片。两个最大值分别来自不同场景，不能合成同一模型的顶点／面片配对。比值由论文公布的数值计算：501,000 / 5,185 ≈ 96.6，75,400 / 10,183 ≈ 7.4。前者在页面取约 97 倍。测试数据是论文已经报告的规模，不是方法的规模上限，也不将最大规模实验表述为实时演示。三角面片与体网格的四面体单元分别统计。",
      "sources": [
        {
          "url": "https://zhoujingyu.com/nedo.pdf#page=16",
          "title": "论文附录 A（第 16 页）：15 件训练服装的平均顶点与三角面片数"
        },
        {
          "url": "https://zhoujingyu.com/nedo.pdf#page=10",
          "title": "论文 Fig.26（第 10 页；正文第 9 页）：最高 501K 顶点的体网格分辨率测试"
        },
        {
          "url": "https://zhoujingyu.com/nedo.pdf#page=18",
          "title": "论文 Table 4（第 18 页）：Hanging 38.2K 顶点、75.4K 三角面片"
        }
      ],
      "evidence": "team"
    },
    {
      "id": 20,
      "section": "开发生态",
      "title": "从浏览器到游戏引擎，开发者如何接入",
      "subtitle": "右侧列出已有的接入尝试。不同平台上的功能与性能取决于各自的实现。",
      "visible": [
        "从浏览器到游戏引擎，开发者如何接入",
        "右侧列出已有的接入尝试。不同平台上的功能与性能取决于各自的实现。"
      ],
      "notes": "左侧说明求解方法，右侧列出已有接入尝试。演讲时可以沿右图由下往上看，先看 Blender、Unity、Godot 等创作工具，再看计算平台。不同社区实现的功能、成熟度和性能各异。图中 45K 三角形的实时表现仅限论文对应的双层服装实验。",
      "sources": [
        {
          "url": "assets/nedo-significance.webp",
          "title": "方法与生态图 · Paradigm Shift / Democratization"
        },
        {
          "url": "https://jjcao.github.io/nedo-significance.html",
          "title": "NeDO 意义说明页"
        },
        {
          "url": "https://github.com/zhojyu/nedo",
          "title": "公开实现与训练时间说明"
        }
      ],
      "evidence": "summary"
    },
    {
      "id": 25,
      "section": "对比实验",
      "title": "四组布料测试，NeDO 用时缩短 37%–59%",
      "subtitle": "对照组是 Newton 平台的 SolverStyle3D。同一个在布料上训练的 NeDO 模型，还能模拟纸张起皱、布料撕裂和玻璃碎裂。",
      "visible": [
        "四组布料测试，NeDO 用时缩短 37%–59%",
        "对照组是 Newton 平台的 SolverStyle3D。同一个在布料上训练的 NeDO 模型，还能模拟纸张起皱、布料撕裂和玻璃碎裂。"
      ],
      "notes": "P05 介绍的是 Style3D Research 参与的 SIGGRAPH 2025 获荣誉提名论文，研究用多核 CPU 分区求解布料。这里比较的是 A40 上的公开求解器 SolverStyle3D。二者都采用投影动力学，实验记录不足以确认实现一致。这里不把团队的 GPU 对照实验说成对那篇 CPU 论文的直接复现或比较。\n\n扭转用时缩短约 55%–59%，双层服装缩短约 37%–38%。四组实验中，NeDO 的用时与检出相交的步数都更低。P08、P09 演示同一个优化器在更换材料和破坏模型后还能做什么，未针对这些任务与另一求解器做对照。\n\n双层服装每步迭代 5 次时，单次用时从 19.45 秒降至 12.34 秒。若同样任务串行重算 1,000 次，按差值 7.11 秒线性估算可少等约 1.98 小时。这是算术举例，未实测批量运行，精度也未对齐。\n\n凌迪科技从服装工业软件起步。品牌商用虚拟样衣看合身度，制造商据此改版，面料商用数字样布展示不同面料的垂坠效果。2026 年 5 月，凌迪科技首席科学家王华民在 Z Potentials 访谈中介绍，服装行业客户约占八成。11 月，创始人刘郴披露全球服务企业超过 3,000 家。这个数字反映公司整体业务覆盖范围，不能据此推算 SolverStyle3D 的付费用户数或机器人业务规模。\n\n从虚拟试衣到机器人辅助穿衣，都要计算布料怎样折叠、接触和滑动。SolverStyle3D 和 NeDO 都能处理这类问题，因此选择相同的布料任务进行比较。四组设置下，NeDO 总用时缩短约 37%–59%。这里只讨论两个求解器在给定设置下的表现。先看扭转，再切到双层服装。左半屏每步迭代 5 次，右半屏 10 次。表内为检出相交的时间步数，同一步可能出现多类相交。双层服装中，两种方法都记录到衣物与人体相交。扭转仅统计布料自交。\n\n本组 Trial A 在 A40 上以 FP32、300 Hz 运行，SolverStyle3D 每轮外迭代含 10 次 PCG。相同外迭代数不代表相同工作量或精度。预热后计时含 GPU 轨迹记录，排除编译、相交统计和渲染。节时比例按两种实现总用时之差除以 SolverStyle3D 总用时计算。未对照实物测量，结果仅描述本次实现与设置。 录像未列明 SolverStyle3D 的版本，无法据此评价报道中的新版刚柔耦合功能或完整机器人平台。\n\n补充指标（按 NeDO 参考能量，以 30 Hz 采样的 RMS 力，单位 mN，依次为 SolverStyle3D / NeDO）：扭转 5 次 619.215 / 235.536，10 次 630.775 / 169.983。双层服装 5 次 281.334 / 50.294，10 次 203.564 / 20.651。该指标依赖参考能量，不能视为与真实物体之间的误差。",
      "sources": [
        {
          "title": "扭转 · 原始实验视频",
          "url": "assets/Fig13-Style3D-Standalone.mp4"
        },
        {
          "title": "双层服装 · 原始实验视频",
          "url": "assets/TwoLayers-Style3D-Standalone.mp4"
        },
        {
          "title": "NeDO 范式与应用生态 · 原图",
          "url": "assets/nedo-significance.webp"
        },
        {
          "title": "Z Potentials 对话凌迪科技 · 虚拟样衣与机器人训练",
          "url": "https://zhuanlan.zhihu.com/p/2041209740928225692"
        },
        {
          "title": "量子位 · 凌迪科技的刚柔耦合与物流分拣案例（2026.12.23）",
          "url": "https://mp.weixin.qq.com/s/GjPtyYKNNz9-fSj-J4fFhQ"
        },
        {
          "title": "亿邦动力 · 凌迪科技创始人刘郴谈全球服务企业数量（2026.11.23）",
          "url": "https://www.ebrun.com/20261123/722837.shtml"
        },
        {
          "title": "Newton 官方文档 · SolverStyle3D 的功能范围",
          "url": "https://newton-physics.github.io/newton/latest/solvers/style3d.html"
        },
        {
          "title": "牛顿物理引擎 · SolverStyle3D 公开实现",
          "url": "https://github.com/newton-physics/newton/blob/main/newton/_src/solvers/style3d/solver_style3d.py"
        },
        {
          "title": "SIGGRAPH 2025 · 多核 CPU 分区布料仿真",
          "url": "https://wanghmin.github.io/publication/lu-2025-hpc/Lu-2025-HPC.pdf"
        },
        {
          "title": "NeDO 论文演示 · 塑性、撕裂与脆性断裂",
          "url": "https://zhoujingyu.com/nedo/"
        }
      ],
      "evidence": "bench"
    },
    {
      "id": 6,
      "section": "游戏与数字人",
      "title": "数字人换装，让衣摆跟着角色动起来",
      "subtitle": "开发者把 NeDO 接入开源数字人编辑器 Humanoit，让服装跟随角色动作变化。",
      "visible": [
        "数字人换装，让衣摆跟着角色动起来",
        "开发者把 NeDO 接入开源数字人编辑器 Humanoit，让服装跟随角色动作变化。"
      ],
      "notes": "Humanoit 整合了人体、面部、动画和服装等多个模块。作者说明衣物仿真使用 NeDO。游戏、虚拟主播和数字演艺是可能受益的方向，实际能减少多少返工，需要与创作团队实测。原帖和项目主页提供完整演示。",
      "sources": [
        {
          "url": "https://x.com/azakhary/status/2133222828396724334",
          "title": "Avetis Zakharyan：Humanoit 系统及 NeDO 接入原帖"
        },
        {
          "url": "https://github.com/azakhary/humanoit",
          "title": "Humanoit 开源仓库、原始演示和工作流"
        },
        {
          "url": "https://video.twimg.com/amplify_video/2133211746189922305/vid/avc1/1920x1080/_6E1hlqokYXMovEn.mp4",
          "title": "Humanoit 原视频 1:16（含音频）"
        }
      ],
      "evidence": "community"
    },
    {
      "id": 7,
      "section": "机器人操作",
      "title": "机器人如何学会与柔软的世界交互？",
      "subtitle": "抓起一件衣服、为患者盖好被子，这些看似简单的动作，都需要处理不断变化的形状、接触与摩擦。",
      "visible": [
        "机器人如何学会与柔软的世界交互？",
        "抓起一件衣服、为患者盖好被子，这些看似简单的动作，都需要处理不断变化的形状、接触与摩擦。"
      ],
      "notes": "左侧是 NeDO 团队的 Franka 机械臂叠衣仿真，右侧是 Maziyar PANAHI 的护理场景仿真。作者报告单张 GPU 用 7 秒计算了 15 秒的被单运动，未披露 GPU 型号。两段视频展示的是物理仿真。能否据此降低机器人训练与验证成本，还要通过具体任务验证。",
      "sources": [
        {
          "title": "NeDO 团队 · Franka 机械臂折叠衣物",
          "url": "https://ankachan.github.io/Projects/NeDO/"
        },
        {
          "url": "https://x.com/MaziyarPanahi/status/2129994598080737695",
          "title": "Maziyar PANAHI：医院被单与人体接触仿真（原帖）"
        },
        {
          "url": "https://zhoujingyu.com/nedo/",
          "title": "NeDO 官方主页：医院场景社区演示"
        }
      ],
      "evidence": "robotDemo"
    },
    {
      "id": 9,
      "section": "跨任务适配",
      "title": "从布料到烟雾，复用已有模型",
      "subtitle": "团队用已有的布料模型做起点，针对烟雾流动中的压力计算做了一次短训练。",
      "visible": [
        "从布料到烟雾，复用已有模型",
        "团队用已有的布料模型做起点，针对烟雾流动中的压力计算做了一次短训练。"
      ],
      "notes": "烟雾这一页展示的是针对新任务的微调实验。团队将NeDO用于压力更新环节，经过四百步、约四秒的微调后得到原帖中的结果，随后又与收敛参考进行比较。它说明方法可以通过适配进入新的物理任务；这里的证据是微调后的表现，不能称为零样本泛化。 约 4 秒指该设置中的微调总时间，不是每帧仿真耗时；不能直接推导相对多重网格等传统求解器的加速比。",
      "sources": [
        {
          "url": "https://x.com/zhojyu/status/2131040843016646993",
          "title": "Jingyu Zhou：烟雾压力更新的微调演示"
        },
        {
          "url": "https://x.com/zhojyu/status/2131238111434924391",
          "title": "Jingyu Zhou：与收敛参考的后续比较"
        }
      ],
      "evidence": "team"
    },
    {
      "id": 10,
      "sources": [
        {
          "title": "剑桥大学 · Holger Babinsky 风洞实拍",
          "url": "https://commons.wikimedia.org/wiki/File:Flow_over_aerofoils.webm"
        },
        {
          "title": "风洞视频节选 · CC BY-SA 3.0",
          "url": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "title": "NASA · 结冰机翼流场视频",
          "url": "https://www.nas.nasa.gov/SC24/research/project04.php"
        },
        {
          "title": "NASA · 整机气动优化与减阻数据",
          "url": "https://www.nas.nasa.gov/SC24/research/project03.php"
        },
        {
          "title": "cloudHPC · Yaris 碰撞动画与性能测试",
          "url": "https://cloudhpc.cloud/2026/11/01/opencourant-crash-simulation-toyota-yaris-scalability/"
        }
      ],
      "evidence": "researchcase",
      "section": "工业研发",
      "title": "飞机的外形怎样改，飞起来更省油？",
      "subtitle": "机翼弯曲一点，气流就会改变。降低飞行阻力，有望让飞机在多年运营中持续节油。",
      "notes": "01　发现更好的设计\n左侧是剑桥大学 Holger Babinsky 的风洞实拍（原片 60–82 秒，静音转码，节选沿用 CC BY-SA 3.0）。观察烟线怎样绕过翼型。切换到 NASA 结冰机翼图，可以看见气流离开翼面。它与右侧的减阻研究是两个项目。\n\n右图来自 NASA Ames。颜色表示机身表面压力，橙色显示激波。LAVA 团队在 Electra 上用 32 个节点、1,280 个核心做整机优化，最长耗时 100 小时。4% 是阻力最大降幅，实际节油还取决于航程和飞行条件。\n\n如果 AI 提出更多外形，工程师仍要比较不同速度、高度与姿态下的表现。NeDO 在烟雾中的压力求解是研究起点，能否准确计算机翼绕流、缩短优化周期仍需验证。\n\n02　提前发现设计缺陷\n车头通过折叠、挤压来吸能。如果钢板在仿真里相互穿过，受力和吸能就可能算错。工程师需要改变速度、角度和撞击位置，逐一比较不同结构。提前发现薄弱处，有机会减少样车返工。\n\ncloudHPC 用 OpenCourant 显式有限元模拟丰田 Yaris 以 56 km/h 正面撞墙。940 个零件、约 152 万单元，前 40 毫秒共 40,171 步。192 个 CPU 核心用时 8.4 分钟。动画由原动图转码、调整播放速度，展示约 98 毫秒。长时测试在 98.2 毫秒中断。\n\n曲线由整车平动动能推算，约第 49 毫秒达到 45 g。g 为重力加速度，整车减速度与乘员承受的加速度有别。NeDO 的塑性、接触和防穿实验提供了研究基础，碰撞力与吸能精度仍待验证。以上均为外部案例。",
      "visible": [
        "飞机的外形怎样改，飞起来更省油？",
        "机翼弯曲一点，气流就会改变。降低飞行阻力，有望让飞机在多年运营中持续节油。",
        "汽车碰撞时，哪里该硬，哪里该软？",
        "车头要能变形吸收冲击，乘员舱要尽量保持完整。换一种材料、改一处厚度，都可能改变结果。"
      ]
    },
    {
      "id": 11,
      "sources": [
        {
          "title": "NASA Ames · ASPIRE 第三次飞行试验的 LAVA 仿真、用时与载荷对照",
          "url": "https://www.nas.nasa.gov/SC23/research/project11.html"
        },
        {
          "title": "NASA / JPL-Caltech · 2018 年 ASPIRE 第三次飞行试验原始动图",
          "url": "https://science.nasa.gov/resource/parachute-for-perseverance/"
        },
        {
          "title": "NeDO · 团队公开论文与演示",
          "url": "https://zhoujingyu.com/nedo/"
        },
        {
          "title": "NASA Ames · 2024 年 8 月报告，第 23 页，独立的初始形状计算为 149k 核时",
          "url": "https://www.nas.nasa.gov/assets/nas/pdf/ams/2024/AMS_20240822_Cadieux.pdf#page=23"
        },
        {
          "title": "Cadieux 等 · 2023 年论文，第 4–5 页，结构单元、悬挂绳与自接触",
          "url": "https://ntrs.nasa.gov/api/citations/20220018747/downloads/LAVA_Supersonic_Parachute_SciTech2023_final.pdf#page=4"
        },
        {
          "title": "Cadieux 等 · 2024 年论文，第 2–6 页，流固耦合与计算资源，结构图来自图 2",
          "url": "https://ntrs.nasa.gov/api/citations/20240008469/downloads/LAVA_Supersonic_Parachute_Aviation2024_final.pdf#page=2"
        },
        {
          "title": "NASA LAVA · 开伞初期的伞衣自接触",
          "url": "https://ntrs.nasa.gov/api/citations/20240009984/downloads/2024-07-23_AIAA_ADS_LAVA_FSI_ASPIRE.pdf?attachment=true#page=6"
        }
      ],
      "evidence": "researchcase",
      "section": "航天工程",
      "title": "模拟开伞过程中的 0.8 秒，为什么要算两天？",
      "subtitle": "伞衣折叠后，不同部位会贴在一起。展开时若发生自穿透，开伞时刻和伞绳承受的最大拉力都可能算错。",
      "notes": "两组独立的 NASA 数据，不能相加或相除。左侧是 2018 年 9 月 7 日 ASPIRE 第三次高空飞行试验实拍，右侧是 NASA 在 2023 年 SC23 项目网页展示的 LAVA 流固耦合仿真图，颜色代表气流密度。\n\n01 ｜ NASA 2023 年项目网页给出的典型规模为约 0.8 秒物理过程，2,000 个 CPU 核心约 48 小时，合计约 9.6 万核时。2024 年论文报告的多数 48 小时运行包括约 0.25 秒纯流场初始化和 0.6 秒流固耦合。这是模拟的物理时间，文中未给出流体、结构和接触各自的计算耗时。不同网格、工况与算法版本用时不同。\n\n02 ｜ NASA Ames 2024 年 8 月报告第 23 页给出另一项独立计算。由于实拍遮挡，研究人员用结构动力学和接触，配合重力及简化阻力来生成开伞初始形状，耗费约 14.9 万 CPU 核时。它单独体现了伞衣折叠与自接触的计算需求，不能计入前述 48 小时。\n\n03 ｜ LAVA 流体端用约 3 亿笛卡尔网格单元、WENO 与显式三阶 SSPRK。结构端用 MITC3 三角壳、只承拉的 Timoshenko 梁、集中质量和显式二阶中心差分。每个流体步通常对应 10 至 20 个结构子步。力与位移在两端交换，缆索不直接参与该版本的气动力交换。\n\n04 ｜ 2023 年 SR03 结构网格为 267,668 个伞衣三角壳。含径向加强缝时，伞绳和加强构件合计 76,954 个梁单元，去掉径向加强缝的版本为 61,193 个。加厚后用于流体边界的 541,416 个三角面不属于结构网格。接触模块通过射线追踪预测三角面接触，再施加相反冲量来防穿。论文确认了伞衣自接触，未见覆盖所有绳绳、绳布接触的说明。\n\n05 ｜ NeDO 更贴近伞衣折叠、展开过程中的非线性变形和自接触。原结构算法采用显式积分，单步便宜。需要考虑能否以更少的步数抵消迭代及防穿开销。现有数据不能换算为 NeDO 对整套 LAVA 的加速比。",
      "visible": [
        "模拟开伞过程中的 0.8 秒，为什么要算两天？",
        "伞衣折叠后，不同部位会贴在一起。展开时若发生自穿透，开伞时刻和伞绳承受的最大拉力都可能算错。",
        "2018 年 9 月 7 日 · NASA ASPIRE SR03 高空试验",
        "2023 年 · NASA LAVA 报告，2,000 核 × 约 48 小时",
        "2024 年 · 独立的初始伞形计算，约 14.9 万核时"
      ]
    },
    {
      "id": 12,
      "section": "生物医学",
      "title": "血液该从哪里流过，哪里绝不能穿过？",
      "subtitle": "在这些仿真里，血浆不能穿过血管壁或红细胞膜。红细胞可以变形、相互挤压，却不能彼此穿透或穿出血管壁。",
      "visible": [
        "血液该从哪里流过，哪里绝不能穿过？",
        "在这些仿真里，血浆不能穿过血管壁或红细胞膜。红细胞可以变形、相互挤压，却不能彼此穿透或穿出血管壁。",
        "血细胞与三叶瓣开合",
        "红细胞过脾脏狭缝 · 芯片实拍与两种仿真",
        "一毫升血液中的红细胞",
        "CT 重建与虚拟植入",
        "时间花在哪？ · SC19 与 SC26 两个算例"
      ],
      "notes": "脾脏狭缝｜为什么有的红细胞能通过，有的会卡住？Moreau 等观察到直径约 8 微米的健康红细胞在 37 °C 下甚至能通过 0.28 微米的刚性缝隙。左侧是仿脾脏微流控芯片的显微实拍（Moreau 等，2023，Movie S2，缝宽 0.94 微米），中、右为另一团队的仿真（Li 等，2024，视频 1 和 3）。三个视频的工况和播放速度不同，不能逐帧比较。右侧是作者设定的主动开缝模型。\n\n最值得探索的是刚好能通过时的压差。细胞膜容易弯曲，面积却难以拉大。Moreau 等指出，采用实测面积模量 375–450 mN/m 时，稳定时间步显著变小。临界通过时运动又很慢，作者改用 Abaqus/Explicit 做准静态计算，采用 8,878 个 S4 壳单元、刚性壁面、全表面通用接触、人工质量与阻尼，不显式求血流。动态计算另用自研有限元与边界积分，不能混用网格数。见补充材料 §2.2–2.3。\n\nLi 等用扩展版 LAMMPS 做耗散粒子动力学。每个红细胞膜 500 个顶点，粒子间用短程软排斥。每次仿真约 200 万步、960 CPU 核时，未单列膜和接触耗时。软排斥不提供连续几何无穿保证，文中也没有据此证明发生穿透。\n\n同一研究方向 2019 年的独立计时显示，黏度比为 5 时，膜有限元占 17%，流体边界积分占 83%。仅加快膜计算，整场提速上限约 1.20 倍，不能把这个比例套到 2024 年。NeDO 值得试的是大变形下的膜与壁面接触、膜自接触，以及多组参数下的临界压差。要同时检查面积、体积、无穿透和临界压差。以上均为外部研究，尚无 NeDO 实测。\n\n左侧是 Lykov 等人的三维动脉网络血细胞仿真片段。右侧是 Rafael Ritterbusch 的三叶心脏瓣膜演示。两者来自独立研究，均与 P04 的人工瓣膜植入研究不同。\n\n右侧示例用周期性压力载荷驱动瓣叶，以 60° 对称扇区简化几何。作者在瓣叶与刚性平面之间设置无摩擦接触，保留小间隙。因此这段动画只用于展示瓣膜开合，不能当作三片瓣叶直接接触、完全闭合或无穿透的证据。\n\n另外的瓣膜研究报告了瓣叶滑动时的非物理穿透和求解不收敛，也有专门面向三叶瓣多体接触的研究。NeDO 可能与这类柔性接触问题相关，尚无医学验证。\n\n两类误差要分开 ｜ 细胞之间、细胞与血管壁之间的表面不应相交。另一方面，在采用不透流边界的仿真中，流体相对运动边界不应产生虚假的法向流量。防止三角面穿透，不能单独保证流体不漏，也不能保证狭缝压力算得准。这里不讨论生理性的跨膜物质交换。\n\nHARVEY 的计算过程 ｜ SC26 每个红细胞用 642 个顶点和 1,280 个三角形描述，流体格距 1 微米。Ames 等 2020 年 §2.3 明确采用前向欧拉，先用周围流速推进膜顶点，再用有限元和材料模型求膜力，回传流体。同组 2023 年公式 (5) 也是显式位置更新。SC26 的海报流程与此一致，短文没有重列积分公式。\n\n接触处理的证据 ｜ SC26 写明初始排布时会消除跨分区的重叠。同组 2023 年论文在放入新细胞时用均匀背景网格搜索邻近细胞，剔除重叠者。运行中，细胞通过共同的流体相互影响。公开方法没有说明运动中是否另加短程排斥力、连续碰撞检测或硬接触约束。Skalak 模型描述膜拉伸和剪切，单靠该模型无法判定两个表面是否相交。\n\n时间步由什么决定 ｜ Wu 等 ICCS 2026 §2.1、§2.4 写明，流体、膜和耦合共用一个时间步。流体的格距、黏度与松弛参数决定时间换算，显式膜力反馈还必须稳定。该论文与 SC26 是两个算例。SC26 没有披露物理步长或稳定性对照，不能认定瓶颈在膜，也不能推断单改膜的算法可让整场仿真少走几步。\n\n精度依据 ｜ Wu 等 ICCS 2026 在直管中算出的近壁无红细胞层平均约 5 微米、最窄约 2 微米，与文献观测相符。同组独立的单细胞材料研究利用体积罚项，将细胞体积变化控制在 1% 以内。以上结果都不能替代 SC26 对运动过程中几何相交的检查。\n\n判断机会 ｜ 更有研究价值的是高密度挤压时的几何精度。比较相交次数、最小间隙、细胞体积漂移和过狭窄段时间，才能判断严格防穿能否改善有用的预测。若开销主要在流体和通信，单纯替换细胞受力计算的收益很小。\n\n红细胞 ｜ 把血液当作连续流体，通常无需逐个处理细胞接触。逐个模拟红细胞时，细胞膜之间、细胞膜与血管壁之间可能只隔着很薄的液层。即便没有真实碰撞，计算中也要防止它们穿过去。\n\n杜克大学 HARVEY · SC26 ｜ Wu 等在 Frontier 上使用 9,400 个节点模拟 1 毫升血液。论文按 601,600 个 CPU 核心与 75,200 个 AMD GPU（按原文计数）统计。按图 2 中 2.78 秒占 36.6% 反推，主循环约 7.6 秒一步。初始化另需约 20.6 秒。论文未给出这一步对应多少物理时间。图中的血管源自 SC19，和这个立方体算例相互独立。\n\n图 2 ｜ 同步等待 36.6%、细胞通信更新 25.3%、速度通信 15.1%，三项合计 77.0%。细胞力向流体网格分配 9.3%，速度插值 2.9%，细胞受力计算 3.7%，位置传输 3.3%，流体通信 2.7%，流体碰撞与迁移 0.2%，其他 0.8%。合计因四舍五入略有偏差。0.2% 是格子玻尔兹曼流体更新。论文没有单独列出细胞接触耗时，也没有报告与 SC19 等价的严格无穿保证。\n\nLu、Morse 等 · SC19 ｜ 图 5 最大测试含 1,048,576 个红细胞，约 16% 的细胞启用防碰撞处理。12,288 个 CPU 核心算 10 步耗时 12,446 秒。按图 5 最右侧堆叠柱估读，接触检测与处理约 24%，血管壁对流速的影响约 56%（BIE-solve 和 BIE-FMM），其余快速多极子调用和其他操作合计约 20%。单个细胞的形变与流体相互作用耦合，未单列耗时。图 8 的血管示意约有 26.2 万个细胞。\n\nNeDO 的机会 ｜ 优先考虑狭窄处细胞密集、反复挤压，且严格防穿占用大量时间的场景。如果其他环节不变，假设整个 24% 的接触模块快 10 倍，总用时约减少 21.6%。实际仍需保留检测和防穿检查。若只把 SC26 中 3.7% 的受力计算提速 10 倍，整步仅节省约 3.3%。两项均为假设推算，未用 NeDO 实测。\n\n另一个单卡参照 ｜ 颗粒法研究报告，RTX 3090 相对 96 核 CPU，纯流体约快 3.5 倍，含细胞的算例接近 20 倍。不同模型、网格、步长与精度不能直接比较。\n\n虚拟植入 ｜ Hokken 等的图 3 上排是三位患者的 CT，下排左侧展示支架展开与接触压力，右侧展示瓣周漏流。植入时支架与钙化组织接触，压力和缝隙都会随尺寸及位置改变。该研究与 Siemens 瓣叶开合演示相互独立。 PRECISE-TAVI 是一项前瞻性多中心观察研究。团队根据 CT 建立患者主动脉根部有限元模型，用 FEops HEARTguide 模拟两种候选人工瓣膜尺寸和两档植入深度，分析接触压力和瓣周漏。77 例中有 35% 的术前计划调整，涉及尺寸选择（12%）或植入高度（23%）。这一比例不代表临床疗效。",
      "sources": [
        {
          "title": "Moreau 等 · PNAS 2023，芯片实验 Movie S2",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10622898/"
        },
        {
          "title": "PNAS 补充材料 §2.2–2.3 · 真实刚度与求解代价",
          "url": "https://pmc-oa-opendata.s3.amazonaws.com/PMC10622898.1/pnas.2300095120.sapp.pdf#page=4"
        },
        {
          "title": "Li 等 · 2024，狭缝被动变形和主动开合，视频 1、3",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11560667/"
        },
        {
          "title": "Li 等 · 补充材料表 S1、S2，膜顶点与相互作用",
          "url": "https://ars.els-cdn.com/content/image/1-s2.0-S0010482524012836-mmc4.pdf#page=2"
        },
        {
          "title": "2019 · 相同方向的流固分项计时，表 III",
          "url": "https://peng.lab.uic.edu/wp-content/uploads/sites/568/2019/09/PhysFluids2019small.pdf"
        },
        {
          "title": "2026 · 口形红细胞的过缝仿真与其他算例",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13722006/"
        },
        {
          "title": "Lykov 等 · 三维动脉网络血流仿真，PLOS Computational Biology，2015，S1 Video",
          "url": "https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1004410#sec006"
        },
        {
          "title": "原始 S1 Video · CC0 完整动图",
          "url": "https://doi.org/10.1371/journal.pcbi.1004410.s001"
        },
        {
          "title": "Rafael Ritterbusch · 三叶心脏瓣膜的流固耦合仿真，Siemens Simcenter，2020",
          "url": "https://blogs.sw.siemens.com/simcenter/fsi-simulation-heart-valve/"
        },
        {
          "title": "Kemp 等 · 人工主动脉瓣流固耦合仿真的实验验证",
          "url": "https://pubmed.ncbi.nlm.nih.gov/23907849/"
        },
        {
          "title": "Hokken 等 · PRECISE-TAVI 多中心观察研究，2023",
          "url": "https://pubmed.ncbi.nlm.nih.gov/37668110/"
        },
        {
          "title": "房室瓣有限元建模 · 滑动、非物理穿透与接触收敛问题",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9254695/"
        },
        {
          "title": "三叶瓣模型中的多体接触 · Neural Network Finite Element",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12044607/"
        },
        {
          "title": "Lu、Morse 等 · 红细胞防碰撞统计，SC19 图 5、图 8",
          "url": "https://cims.nyu.edu/gcl/papers/2019-Scalable-Simulation.pdf#page=8"
        },
        {
          "title": "PRECISE-TAVI · 图 3，CT、支架接触压力和瓣周漏",
          "url": "https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/ccd.30816#page=7"
        },
        {
          "title": "Wu 等 · SC26，Frontier 全机运行分项计时，图 2、表 I",
          "url": "https://sc26.supercomputing.org/proceedings/posters/poster_files/rpost197s2-file3.pdf#page=2"
        },
        {
          "title": "Wu 等 · SC26 海报，HARVEY 中 CPU 与 GPU 的分工",
          "url": "https://sc26.supercomputing.org/proceedings/posters/poster_files/rpost197s2-file2.pdf"
        },
        {
          "title": "Computer Physics Communications · 颗粒法血流仿真，RTX 3090 与 96 核 CPU 对照",
          "url": "https://www.sciencedirect.com/science/article/abs/pii/S001046552400273X"
        },
        {
          "title": "Ames 等 · HARVEY 多 GPU 实现，§2.3 式 (6)–(8)，前向欧拉更新",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7402620/"
        },
        {
          "title": "HARVEY 局部细化研究 · 细胞注入、重叠剔除与位置更新，式 (5)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10731911/"
        },
        {
          "title": "Wu 等 · ICCS 2026，§2.1、§2.4 共用时间步与稳定性，§3 无细胞层厚度",
          "url": "https://www.iccs-meeting.org/archive/iccs2026/papers/167890201.pdf#page=5"
        },
        {
          "title": "HARVEY 膜材料研究 · LBM 时间尺度、体积约束及膜位置更新，式 (2)、(15)–(18)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10785665/"
        },
        {
          "title": "Fai 与 Rycroft · 薄液层中的浸入边界法及润滑修正",
          "url": "https://arxiv.org/abs/1701.08865"
        }
      ],
      "evidence": "researchcase"
    },
    {
      "id": 13,
      "section": "人形机器人",
      "title": "有了世界模型，为什么还要做物理仿真？",
      "subtitle": "未来 Physical AI 的训练系统，很可能会长期同时依赖世界模型和物理仿真。",
      "visible": [
        "有了世界模型，为什么还要做物理仿真？",
        "未来 Physical AI 的训练系统，很可能会长期同时依赖世界模型和物理仿真。",
        "训练近 15 分钟，物理仿真占了多久？",
        "世界模型负责快速推演大量可能性，物理仿真负责提供动力学依据、生成可信数据、验证结果，以及处理那些学习模型难以可靠预测的复杂物理过程。",
        "同一步侧移，为什么预演能过，仿真却摔了？",
        "看橙色和蓝色的两条腿。哪怕只在一瞬间穿过彼此，机器人也可能学会一个现实中做不到的动作。",
        "怎样让机器人少绊到自己？",
        "MimicNow 在训练时就鼓励两腿提前错开，让世界模型少遇到难以预测的碰撞。",
        "两腿可以提前错开，抓稳草莓却要靠接触",
        "MimicNow 的距离惩罚（Barrier）能减少绊脚。接触不可避免时，仅靠这项惩罚无法算出接触力、摩擦和形变。",
        "物理仿真确认哪里真的容易摔",
        "抓取草莓、装配线缆、辅助穿衣"
      ],
      "notes": "未来 Physical AI 的训练系统，很可能会长期同时依赖世界模型和物理仿真。\n世界模型负责快速推演大量可能性，物理仿真负责提供动力学依据、生成可信数据、验证结果，以及处理那些学习模型难以可靠预测的复杂物理过程。\n\n① 谁来验证。MimicNow 在物理仿真中采集运动记录，世界模型学习动作的后果，并在约 29 秒内筛查 129,514 段动作。论文表 XIV 首轮标记了 12.6% 的动作，覆盖 5 次训练合计 332 个仿真失败案例中的约 97%。标红只是预警。把疑似失败的片段和仿真里最近失败的片段放在一起，用仿真里每段动作的尝试与失败记录调整抽样。反复失败的更常被选中，误报逐渐减少。控制策略在世界模型中试着改动作，新的仿真结果再用来检验和更新模型。\n\n② 时间花在哪。图 9 是单张 RTX 5090 开启同步分段计时的一次训练，892.2 秒中，物理仿真用去 218.7 秒，包含推进、重置和读取观测。这部分不能直接当作 NeDO 能节省的时间。计时过程会减慢训练，这次筛查了 3 轮，常规训练通常有 4 至 5 轮。图中各项按论文保留一位小数。采样开始 1,000 步后，60% 的仿真重置机会分配给动态复习集合，另外 40% 分给逆向课程和均匀采样。60% 指重置次数占比，与耗时占比不同。\n\n③ 为什么绊脚。图 4 比较侧移的同一瞬间。两腿相碰时，世界模型归一化单步预测误差由 0.225 变成 0.529。13.75% 和 0.24% 比较的是加入避让惩罚前后，全库物理仿真中发生自接触的时间步占比。这个数字不能解释成穿透率或摔倒率。\n\n④ 提前避让。MimicNow 用距离惩罚（barrier loss）鼓励机器人提前避让。在世界模型的预演中对过小的肢体间距扣分，双腿之间留 5 厘米，其他身体部位配对留 1 厘米。这是训练偏好，无法保证几何无穿。移除这项惩罚，5 次独立训练平均各有 17.2 段动作未通过仿真测试。完整方法 10 次均为 0。局部关节位置平均误差也从 19.4 升至 21.4 毫米。零失败只限论文的动作库和判定标准。\n\n⑤ NeDO 的机会。MimicNow 通过距离惩罚减少机器人自身部位之间不必要的碰撞。抓取、装配和穿衣需要主动接触，单靠距离惩罚无法判断夹多紧、线缆如何回弹、袖子会不会卡住。三段均为原项目真机视频，线缆装配采用原项目的加速版。\n\n抓取草莓。斯坦福团队用遥操作采集示范，结合视觉和触觉学习抓取。FruitSplat 用于检查果实压伤。论文没有报告用物理仿真训练或评测。\n\n装配线缆。卡内基梅隆大学团队让 UR5e 机械臂利用视觉和指尖触觉在实体装配板上布线，六种布局共成功 51 次，尝试 60 次。模拟线缆形变是论文引用的其他研究。\n\n辅助穿衣。研究者在 NVIDIA FleX 中用静止手臂预训练视觉策略，另在 PyBullet 中测试跨仿真环境迁移。手臂运动时的布料仿真不够稳定，衣物与手臂之间的力也难准确模拟。团队用 8 人参与的 192 次真机试验采集视觉和力反馈进行微调，并邀请 12 人参加 264 次实测。\n\n这里有一个可以共同验证的问题。能否用 NeDO 加快柔性接触计算，在手臂活动时保持衣袖不穿透，并用实测拉力检验结果？这三个项目均未报告使用 NeDO。",
      "sources": [
        {
          "title": "MimicNow · 世界模型筛查、提前避让与图 4",
          "url": "https://mimicnow.github.io/#method"
        },
        {
          "title": "MimicNow · 图 4 与表 I、IX、XIII、XV",
          "url": "https://arxiv.org/pdf/2612.39768#page=4"
        },
        {
          "title": "MimicNow · 图 9 与表 VIII，训练各项用时",
          "url": "https://arxiv.org/pdf/2612.39768#page=15"
        },
        {
          "title": "MimicNow · 附录 A，如何安排仿真练习",
          "url": "https://arxiv.org/pdf/2612.39768#page=13"
        },
        {
          "title": "MimicNow · 表 XIV，世界模型筛查与仿真核验",
          "url": "https://arxiv.org/pdf/2612.39768#page=18"
        },
        {
          "title": "斯坦福大学 · DexFruit，草莓抓取视频",
          "url": "https://dex-fruit.github.io/"
        },
        {
          "title": "卡内基梅隆大学 · Cable Routing and Assembly，ICRA 2023",
          "url": "https://helennn.github.io/cable-manip/"
        },
        {
          "title": "卡内基梅隆大学等 · Robot-Assisted Dressing，CoRL 2025",
          "url": "https://dressing-motion.github.io/"
        },
        {
          "url": "https://ankachan.github.io/nedo-demos/#rigid",
          "title": "技术基础：官方刚体与刚柔耦合演示"
        },
        {
          "url": "https://github.com/newton-physics/newton-neural/pull/8",
          "title": "技术基础：Newton Neural 中的 NeDO 拓展"
        },
        {
          "title": "DexFruit 论文 · 遥操作示范与真实果实评测",
          "url": "https://arxiv.org/pdf/2508.07118"
        },
        {
          "title": "线缆装配论文 · 第五节与表 II",
          "url": "https://arxiv.org/pdf/2303.11765"
        },
        {
          "title": "辅助穿衣论文 · 仿真预训练、接触力局限与真机微调",
          "url": "https://arxiv.org/pdf/2509.12741"
        }
      ],
      "evidence": "researchcase"
    },
    {
      "id": 28,
      "section": "应用总结与 NeDO 定位",
      "title": "物理仿真正在成为 Physical AI 的基础设施",
      "subtitle": "工程师、AI 和机器人都要回答同一个问题。如果换一种做法，结果会怎样？",
      "visible": [
        "物理仿真正在成为 Physical AI 的基础设施",
        "工程师、AI 和机器人都要回答同一个问题。如果换一种做法，结果会怎样？",
        "机器人提起衣角，NeDO 负责算什么？",
        "世界模型可以快速推演多种抓法。要用物理仿真核对效果，就得算出布料怎样受力、折叠和接触。"
      ],
      "notes": "01　仿真的三种用途\n先看谁在使用仿真。设计飞机时，工程师希望在研发周期内多比较几种外形。训练机器人时，同一套物理规律能帮助生成许多场景下的示范。再往前一步，如果机器人每次动手前也能预演，就会对计算成本和响应时间提出新要求。\n\n左图是 P18 的回顾，4% 指 NASA 算例中阻力的最大降幅。中间视频是 DexMimicGen 的装配任务，数字来自整个项目，涵盖 9 项任务。两个项目都没有使用 NeDO。\n\n右侧是 NeDO 的叠衣仿真。画面只说明能够计算给定动作下的布料运动。能否在真实设备的时间预算内比较抓法，并让真机叠得更好，是下一步的研究问题。\n\n02　NeDO 的位置\n点击左侧各层，右侧用同一件衣服解释不同角色。演示默认停在物理求解层。点击视频可暂停或继续。\n\n这是一张功能分工图，各层可能交叉。仿真可为世界模型提供数据和验证，世界模型也能筛选值得精算的动作。图中的平台和硬件是行业举例，不代表已全部接入 NeDO。视频展示给定操作下的仿真，未演示完整自主控制。\n\n合作时，行业伙伴熟悉具体工艺、系统和验收要求，我们可以共同验证其中一段物理计算。在同等精度下，能省多少时间、降低多少成本、覆盖多大规模？\n\n接下一页。要从一件衣服走向整架飞机，我们还需要解决跨尺度、大规模物理求解问题。",
      "sources": [
        {
          "url": "https://www.nas.nasa.gov/SC24/research/project03.php",
          "title": "NASA Ames · 整机气动优化 ↗"
        },
        {
          "url": "https://dexmimicgen.github.io/",
          "title": "DexMimicGen · 双手操作研究 ↗"
        },
        {
          "url": "https://ankachan.github.io/Projects/NeDO/",
          "title": "NeDO · 叠衣仿真，动作选择为设想 ↗"
        }
      ],
      "evidence": "synthesis"
    },
    {
      "id": 26,
      "sources": [
        {
          "title": "Transolver-3 · ICML 2026 论文与规模口径",
          "url": "https://proceedings.mlr.press/v306/zhou26ay.html"
        },
        {
          "title": "NeDO · 已报告实验规模",
          "url": "https://zhoujingyu.com/nedo.pdf"
        }
      ],
      "evidence": "target",
      "section": "科研方向",
      "title": "下一步，向亿级网格的工业计算迈进",
      "subtitle": "飞机和汽车的整机设计，需要同时看清整体表现和局部细节。",
      "notes": "Transolver-3 在包括飞机和汽车设计在内的基准上展示了工业规模物理场预测，报告网格超过 1.6 亿个单元。这里仅参考其问题规模。NeDO 探索的是按物理模型迭代求解，任务、误差标准和计算过程都不同。论文中 NeDO 的 50.1 万是顶点数，不能与网格单元数相除。\n\n可从有参考解的工程问题出发，逐级扩大网格，检查误差、收敛稳定性、峰值显存和总用时。研究内容包括远距离作用的传递、多尺度求解与多卡并行。",
      "visible": [
        "下一步，向亿级网格的工业计算迈进",
        "飞机和汽车的整机设计，需要同时看清整体表现和局部细节。"
      ]
    },
    {
      "id": 27,
      "sources": [
        {
          "title": "NeDO 开源实现",
          "url": "https://github.com/zhojyu/nedo"
        }
      ],
      "evidence": "discussion",
      "section": "现场讨论",
      "title": "你的企业有没有这样的计算问题？",
      "subtitle": "选出最影响业务的一两项，看看哪一步值得先做对照实验。",
      "notes": "请大家从正在使用的工具讲起。一次要等多长时间？一个项目要重算多少次？今天的结果必须准到什么程度？哪项指标改善才值得换方案？如果现有计算很快、等待主要在其他环节，就先不把它列为加速课题。",
      "visible": [
        "你的企业有没有这样的计算问题？",
        "选出最影响业务的一两项，看看哪一步值得先做对照实验。"
      ]
    },
    {
      "id": 14,
      "section": "合作与交流",
      "title": "带一个真实问题，做一次联合验证",
      "subtitle": "我们专注物理求解，与已有行业软件和设备互补，避免同质化竞争。",
      "visible": [
        "带一个真实问题，做一次联合验证",
        "我们专注物理求解，与已有行业软件和设备互补，避免同质化竞争。"
      ],
      "notes": "欢迎校友引荐有真实计算难题的企业，也欢迎资助面向亿级规模的长期研究。企业提供一个可脱敏算例、当前做法和可接受误差，双方先约定验收标准，交付用时、精度、内存与失败案例的对照报告。确认有价值后再讨论接入。",
      "sources": [
        {
          "url": "https://faculty.dlut.edu.cn/jjcao/zh_CN/index.htm",
          "title": "大连理工大学：曹俊杰个人主页"
        },
        {
          "url": "https://github.com/zhojyu/nedo",
          "title": "NeDO 开源仓库与最新 README"
        }
      ],
      "evidence": "summary"
    },
    {
      "id": 29,
      "section": "结束语",
      "title": "物理仿真与 AI 的未来",
      "subtitle": "过去，物理仿真帮助人类设计产品。",
      "visible": [
        "过去，物理仿真帮助人类设计产品。",
        "未来，物理仿真还将帮助 AI 学习物理世界，并参与智能设备的决策与行动。",
        "NeDO 希望为这一变化提供更高效、更通用、更容易部署的物理求解能力。"
      ],
      "notes": "欢迎校友支持基础研究，或带来真实的物理计算问题，与我们共同验证。",
      "sources": [
        {
          "url": "https://jjcao.github.io/",
          "title": "曹俊杰 · 个人主页"
        }
      ],
      "evidence": "summary"
    },
    {
      "id": 22,
      "section": "附录 · 互动体验",
      "title": "面条仿真如何做成浏览器互动？",
      "subtitle": "开发者为面条制作了专用模型，结合材质渲染，在电脑浏览器中演示。",
      "visible": [
        "面条仿真如何做成浏览器互动？",
        "开发者为面条制作了专用模型，结合材质渲染，在电脑浏览器中演示。"
      ],
      "notes": "kogu 于 2026-12-14 发布的面条仿真演示。原帖明确说使用“NeDOで作った専用モデル”（用 NeDO 制作的专用模型），并接入面条物理；这条原帖没有说明该模型是从头训练还是微调，因此本页不推断训练方式，也不称其直接复用布料预训练权重。作者同时介绍半透明与细微凹凸的面条着色器；渲染效果与物理求解各有作用。作者报告 PC 浏览器在视频画质下实时运行，但本帖未列硬件型号或统一 FPS；这是作者报告，未在本页进行独立性能测量。视频按原速嵌入，时长 38.8 秒；视频编码帧率不是求解器性能。此帖与另一页的刚体齿轮演示分别保留，不能把其他旧实验中的结论迁移到此例。",
      "sources": [
        {
          "url": "https://x.com/koguGameDev/status/2132315302142894217",
          "title": "kogu：NeDO 专用模型与浏览器面条仿真（作者原帖）"
        }
      ],
      "evidence": "community"
    },
    {
      "id": 23,
      "section": "附录 · 拓展研究",
      "title": "PhysSkin 与 NeDO 式优化",
      "subtitle": "用较少的控制量描述复杂形变，探索如何降低运动计算量。",
      "visible": [
        "PhysSkin 与 NeDO 式优化",
        "用较少的控制量描述复杂形变，探索如何降低运动计算量。"
      ],
      "notes": "Yuanhang Lei（@huahuo359）于 2026-12-15 公开的 PhysSkin × NeDO 拓展研究演示。原帖用语为“PhysSkin with NeDO-style optimization”：PhysSkin 从静态几何预测可泛化的蒙皮场，轻量求解器在降阶空间中推进动力学。本页保留“NeDO 式优化”的措辞，不推断其直接使用原始 NeDO 布料权重。它展示表示方法与求解方法的组合，不命名为 PhysSkin++。嵌入的是本帖新视频（约 82.3 秒），不是引用帖的旧 PhysSkin 视频。视频包含 VBD / NeDO / Ours 的多模型对比、角色形变接触和软体堆积。例：约 32 秒的画面列出 40,471 simulation nodes、180,624 tetrahedra、每物理帧 1/30 秒，并显示 VBD 6.3 fps、NeDO 6.1 fps、Ours 202 fps。这些数字为作者视频中该时刻、该设置的显示值，随片段变化；其他片段还采用 ms/step 或 ms/frame 口径。本页未独立核对完整比较设置，故保留原始视频标签，不把某一帧提炼为通用加速倍数。PhysSkin 官方论文项目作为方法背景，不等同于这项组合已有独立论文验证。",
      "sources": [
        {
          "url": "https://x.com/huahuo359/status/2132720538992947387",
          "title": "Yuanhang Lei：PhysSkin 与 NeDO-style optimization（作者原帖）"
        },
        {
          "url": "https://zju3dv.github.io/PhysSkin/",
          "title": "PhysSkin 官方项目：方法背景与论文"
        },
        {
          "url": "https://github.com/zju3dv/PhysSkin",
          "title": "PhysSkin 官方开源代码"
        }
      ],
      "evidence": "extension"
    },
    {
      "id": 15,
      "section": "附录 · 资料",
      "title": "项目、代码与演示原帖",
      "subtitle": "点击条目查看原始材料，或通过个人主页联系曹俊杰。",
      "visible": [
        "项目、代码与演示原帖",
        "点击条目查看原始材料，或通过个人主页联系曹俊杰。"
      ],
      "notes": "这页集中放出参考入口。项目主页可以查看论文、视频和社区汇总，代码仓库提供实现与训练说明，官方拓展和社区项目保留各自的原始记录。欢迎从最接近自己需求的一个例子继续交流，并带来你们目前正在计算、希望实时估计或准备反复测试的具体问题。",
      "sources": [
        {
          "url": "https://zhoujingyu.com/nedo/",
          "title": "NeDO 项目主页：论文、演示与社区案例"
        },
        {
          "url": "https://zhoujingyu.com/nedo.pdf",
          "title": "Neural Deformable Optimizer：论文"
        },
        {
          "url": "https://github.com/zhojyu/nedo",
          "title": "NeDO 开源仓库与最新 README"
        },
        {
          "url": "https://ankachan.github.io/nedo-demos/#rigid",
          "title": "NeDO 官方拓展演示：刚体、关节与刚柔耦合"
        },
        {
          "url": "https://frank-zy-dou.github.io/ndm-gym/nedo/",
          "title": "NDM：NeDO 集成与机械手交互演示"
        },
        {
          "url": "https://faculty.dlut.edu.cn/jjcao/zh_CN/index.htm",
          "title": "大连理工大学：曹俊杰个人主页"
        },
        {
          "url": "https://x.com/koguGameDev/status/2132315302142894217",
          "title": "kogu：NeDO 专用模型与浏览器面条仿真（作者原帖）"
        },
        {
          "url": "https://x.com/huahuo359/status/2132720538992947387",
          "title": "Yuanhang Lei：PhysSkin 与 NeDO-style optimization（作者原帖）"
        },
        {
          "url": "https://x.com/majidmanzarpour/status/2130103704715976996",
          "title": "Majid Manzarpour：Gemini 4 Neon + Tripo 3.5 + NeDO + Three.js（原帖）"
        },
        {
          "url": "https://x.com/KingdomFRGame/status/2130001182936416703",
          "title": "Kingdom of France：游戏引擎接入原帖"
        },
        {
          "url": "https://x.com/hyungjin_luke/status/2129949712304468219",
          "title": "Blender 插件作者原帖"
        },
        {
          "url": "https://github.com/LUKE-hyungjin/newton-blender",
          "title": "Blender 社区插件代码"
        },
        {
          "url": "https://x.com/PdaU3yaeE56Xce3/status/2129689958441275834",
          "title": "ChamIseul Creator：NeDO 接入 FashionCraft（原帖）"
        },
        {
          "url": "https://x.com/MaziyarPanahi/status/2129994598080737695",
          "title": "Maziyar PANAHI：医院被单与人体接触仿真（原帖）"
        },
        {
          "url": "https://x.com/AnkaHeChen/status/2132915143940202724",
          "title": "AnkaHeChen：NeDO 拓展研究与刚体六格演示（原帖）"
        },
        {
          "url": "https://x.com/i/article/2130423354213720064",
          "title": "作者长文：Long Lasting Problems in Simulation Solved by NeDO"
        },
        {
          "url": "https://github.com/AnkaChan/newton-neural/tree/ankac/nedo-solver",
          "title": "NeDO / Newton 拓展研究分支"
        },
        {
          "url": "https://x.com/koguGameDev/status/2132684501314859242",
          "title": "kogu：齿轮与机械交互演示"
        }
      ],
      "evidence": "summary"
    }
  ]
};

