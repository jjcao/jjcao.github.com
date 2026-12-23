window.DECK_DATA = {
  "slides": [
    {
      "id": 1,
      "section": "开场",
      "title": "NeDO：更快地计算物理世界",
      "subtitle": "已有演示、四领域价值与合作讨论",
      "visible": [
        "曹俊杰 · 大连理工大学",
        "面向科研资助、企业研发与工程合作"
      ],
      "notes": "今天我想介绍NeDO，一种学习型物理求解器。我们先看服装、游戏和机器人等已有演示与接入，再讨论工业、医学、人形机器人和嵌入式设备中的可能用途。希望大家带着自己的研发问题看这些结果，看看哪些计算环节值得一起推进。",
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
      "title": "曹俊杰｜个人简介",
      "subtitle": "Junjie Cao · 大连理工大学数学科学学院 · 副教授",
      "visible": [
        "研究领域：计算机图形学、计算机视觉；数字人体，异常/缺陷检测，全域精密工业检测，物理仿真/Physical AI。",
        "Google Scholar：总被引 2,385 次；h-index 24；i10-index 45。",
        "2021 年以来被引 1,130 次，占总被引 47.4%。",
        "LiDAR 客机识别与厘米级实时追踪；截至 2023 年累计销售金额 2000 万元。"
      ],
      "notes": "我是曹俊杰，来自大连理工大学数学科学学院。研究领域包括计算机图形学、计算机视觉，以及数字人体、异常/缺陷检测、全域精密工业检测、物理仿真/Physical AI。科研数据来自本人提供的 Google Scholar 导出 PDF，打印时间为 2026 年 12 月 16 日 20:01：账户总被引 2,385 次，h-index 24，i10-index 45；Since 2021 栏为被引 1,130 次、h-index 18、i10-index 27。占比 47.4% = 1,130 / 2,385，表示这些引用发生在 2021 年以来，不表示这些引用只属于近年发表的论文。PDF 未保留年度引用图，本页只据已知统计绘制分段占比。h-index 24 表示至少 24 篇论文各被引至少 24 次；i10-index 45 表示 45 篇论文各被引至少 10 次。代表作包括点云骨架提取 515 次、学习式 PDE 与视觉显著性 156 次、点云法向估计 115 次、织物缺陷检测 105 次。所有引用数均按 Scholar 档案显示值，不是对条目归属重新清理后的统计。项目仅介绍室外大场景下基于 LiDAR 的客机识别与厘米级实时追踪：图中标注研究期 2020—2021；2021 年初完成核心算法研发和测试，2021 年 8 月首批集成硬件部署机场开展现场测试，2022 年 3 月获运行通告并进入试运行。通告正文明确为 2022 年 3 月 1 日起试运行，不将其改写成正式商业投运。至 2023 年累计销售金额 2000 万元，是项目产品销售口径，不是科研经费或个人收入。项目数据与图片由本人提供。",
      "sources": [
        {
          "url": "assets/junjie-cao-scholar-20261216.pdf",
          "title": "用户提供的 Google Scholar 导出 PDF：2026-12-16，第 1 页指标与代表作"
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
      "section": "NeDO 开场介绍",
      "title": "NeDO：两个核心贡献",
      "subtitle": "从求解范式，到使用门槛",
      "visible": [
        "范式创新：物理模型与求解策略解耦。",
        "物理模型计算梯度，神经求解器学习可复用的迭代策略。",
        "民主平权：让更多人能用，也能参与开发。",
        "手机与浏览器直接体验，单卡训练、开源实现支持研究与共创。"
      ],
      "notes": "这里强调的范式创新是物理模型与求解策略解耦。每轮迭代由当前物理模型计算梯度，神经求解器结合梯度与迭代历史提出更新，学习的是可复用的求解策略。典型单步预测器学习的状态演化映射往往与特定物理模型耦合。NeDO 论文已在缝合、塑性、体弹性、撕裂和破碎等可变形仿真实验中展示同一套网络权重的复用；更多物理任务仍需实验检验。传统数值方法嵌入每轮迭代提供约束保障：例如几何截断限制可能导致穿透的位移，下一轮从修正位置重新计算梯度并继续迭代。民主平权有两层：第一，降低使用门槛，让用户在兼容的手机与浏览器中体验本机运行的高保真仿真，无需安装专业软件；第二，降低研究与开发门槛，以轻量模型、单卡训练、无需教师轨迹的训练方式和开源实现支持更多研究者与开发者参与，社区已开展多平台移植与集成。这里不表示所有任务都已在所有设备上实时运行。模型规模、精确训练时间和具体算例由后续页面提供，不在本页重复。两项表述依据用户指定的 NeDO 的意义与愿景页面，2026-12-16 核对。NeDO 由大连理工大学与来自 NVIDIA 的研究者合作完成。",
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
      "section": "四领域总览",
      "title": "01 / 四个领域，四种价值",
      "subtitle": "四类工作目标，贯穿后面的演示与应用讨论",
      "visible": [
        "🔵 A 工业与工程｜比较更多结构、材料与工况，缩短设计计算等待。",
        "🟢 B 生命科学与医学｜加速生命科学探索与医学研发，为机制研究与方案探索提供计算支持。",
        "🟣 C Physical AI 与机器人｜更快运行训练与测试场景，比较更多操作策略。",
        "🟠 D 数字内容与互动体验｜服装设计与试穿、游戏角色与数字人创作、实时浏览器交互。"
      ],
      "notes": "这四个领域是整场分享的总览。工业关注设计比较，生命科学与医学关注生物体系的计算研究与医学研发，机器人关注训练和测试，数字内容关注制作与实时互动。生命科学与医学不只包含力学问题：团队已开始蛋白质相关研究，但目前暂无可展示的实验数据；具体任务尚未在本次交流中展开。组织与器械交互是其中一个医学应用方向。后面区分已有演示、已启动的研究探索，以及希望合作研究的应用设想。 数字内容方向按服装试穿、数字人创作、浏览器交互三层组织：联合建模页说明技术能力，FashionCraft 说明行业设计工作流，Humanoit 说明完整产品接入。",
      "sources": [
        {
          "url": "https://zhoujingyu.com/nedo/",
          "title": "技术基础与公开演示；四领域为本次交流框架"
        }
      ],
      "evidence": "summary"
    },
    {
      "id": 4,
      "section": "NeDO 的计算核心",
      "title": "一个小模型，学习如何求解",
      "subtitle": "物理模型定义问题，NeDO 迭代修正状态",
      "visible": [
        "约 11 万参数",
        "单张 RTX 4090：50 万步训练，48 分 47 秒",
        "4.5 万三角形双层服装示例：快于实时"
      ],
      "notes": "NeDO参与物理求解中的迭代更新，让有限的计算时间更有效地接近解。这里的三个数字对应公开布料版本及项目示例：约十一万参数，单张RTX4090训练四十八分四十七秒，四点五万三角形双层服装快于实时。它们说明模型规模和具体实验表现。 精确训练时间对应 2026-12-05 的公开布料 checkpoint、50 万步训练。45.4K 三角形双层服装案例在 RTX 4090 上为 64.98 有效 FPS（物理步长 1/300 秒、5 次迭代）。这些口径不延伸到后续 WebGPU v2 或刚体模型。",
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
          "url": "https://zhoujingyu.com/nedo.pdf",
          "title": "NeDO 论文：双层服装算例、物理步长与有效帧率"
        }
      ],
      "evidence": "team"
    },
    {
      "id": 5,
      "section": "D / 数字内容与互动体验",
      "title": "服装：多种表示，联合建模",
      "subtitle": "人体、多层服装与配饰，在同一场景中共同交互",
      "visible": [
        "人体与多层服装：mesh / 薄壳模型",
        "项链与吊坠：tetmesh / 实体模型",
        "三个仿真难点：紧身衣、裤；细长背带；毛衣塞进裤子"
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
      "section": "代表实验 / 塑性形变",
      "title": "塑性形变：纸与易拉罐",
      "subtitle": "外力撤去后，褶皱与压痕仍然保留",
      "visible": [
        "纸张：揉皱后保留折痕。",
        "易拉罐：压板抬起后，仍保持压扁的形状。",
        "在物理模型中加入塑性，NeDO 继续求解。"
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
      "section": "代表实验 / 撕裂与破碎",
      "title": "撕裂与破碎：碎布、碎玻璃杯",
      "subtitle": "物体的连接关系改变后，仍能继续计算运动与接触",
      "visible": [
        "碎布：拉伸引起撕裂，裂口继续扩展。",
        "玻璃杯：撞击触发破碎，碎片散开。",
        "沿用布料预训练网络，无需针对断裂重新训练。"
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
      "section": "网页现场交互 / 软体",
      "title": "网页交互：拉伸、回弹与软硬变化",
      "subtitle": "亲手拖动软球，现场改变外力与材料参数",
      "visible": [
        "拉一拉：切到 Pull，或按住 Shift 拖动。",
        "改软硬：切换刚度，比较形变。",
        "看回弹：松手后观察形状与运动恢复。"
      ],
      "notes": "点击“开始软球交互”载入用户指定的官方网页演示。先切换 Pull（也可按住 Shift），拖动球体，再松手看回弹；切换刚度观察软硬变化。当前官方交互页标注 NeDO v2，网格为 2,068 顶点、5,863 四面体，模型为 114,628 参数、100 万步训练。它与前面 48 分 47 秒、50 万训练步的公开布料 checkpoint 不是同一版本，不能混用训练数据。该网页通过 WebGPU 运行；本页统一称网页交互。封面使用论文软球实验图，注明其为论文示例，不冒充网页运行截图。",
      "sources": [
        {
          "url": "https://ankachan.github.io/nedo-demos/#squishy-ball-heading",
          "title": "用户指定：官方 Squishy Ball 网页交互"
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
      "section": "A / 工业与工程",
      "title": "刚体与机构：碰撞、约束和机械联动",
      "subtitle": "先看团队的拓展演示，再亲手施加外力",
      "visible": [
        "刚柔交互：机器人与布料。",
        "关节联动：机械装置与连杆机构。",
        "碰撞传递：多米诺、平衡结构和摆球。",
        "点击进入官方网页交互，并保留 kogu 齿轮演示入口。"
      ],
      "notes": "主画面替换为 AnkaHeChen 于 2026-12-15 发布长文中的原始六格动图，内容与用户图 4 一致：机器人与布料、关节机械装置、连杆机构、多米诺、平衡结构和摆球。原动图为约 9.96 秒 MP4，按原速循环播放；编码帧率不代表求解速度。作者长文明示，刚体与 MPM 使用重新训练的网络。因此本页属于团队拓展研究，不将原始布料版本约 110K 参数、48 分 47 秒训练及布料权重零样本泛化口径套到这组刚体结果。点击“亲手试一试”进入官方网页刚体交互；“返回视频”恢复六格演示。网页交互与六格视频是两个展示入口，不保证当前网页版本包含视频中的全部场景。右侧保留 kogu 的齿轮与机械联动原帖。",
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
      "section": "训练与测试规模",
      "title": "小网格训练，大规模测试",
      "subtitle": "15 件单层服装训练，扩展到不同规模的测试网格",
      "visible": [
        "训练平均：5,185 个顶点；10,183 个三角面片。",
        "已报告测试最大顶点数：501K，实体梁网格分辨率测试；约为训练平均的 97 倍。",
        "已报告三角网格最大面片数：75.4K，Hanging 布料；约为训练平均的 7.4 倍。"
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
      "section": "NeDO 的意义",
      "title": "两层意义：求解范式与应用普及",
      "subtitle": "学习如何求解物理，让高保真仿真触手可及",
      "visible": [
        "求解范式：学习如何求解物理，而非一次性预测状态。",
        "应用普及：小模型、低训练成本，以及多种硬件、框架和应用生态。"
      ],
      "notes": "本页直接使用团队在本次讨论中提供的原图，接在训练与测试规模对比之后。先讲左侧的求解范式：由物理模型定义问题，以梯度为接口，用神经网络反复更新求解状态，并结合数值约束。再讲右侧的应用普及：约 110K 参数、48 分 47 秒单卡训练、无需教师仿真数据，以及硬件、框架和应用生态的扩展。图中的 45K 三角形快于实时对应论文服装案例；网页 v2 交互示例的训练版本另见前页备注。图中平台与应用标志保留团队原图表述。",
      "sources": [
        {
          "url": "assets/nedo-significance.webp",
          "title": "用户提供的原图：Paradigm Shift / Democratization"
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
      "section": "团队实测",
      "title": "布料仿真：算得多快，衣物会穿插吗？",
      "subtitle": "据凌迪科技披露，公司已服务全球 3,000 多家企业，约八成客户来自服装行业。我们选用其在 Newton 仿真平台上的布料求解器 SolverStyle3D 作参照，比较同一动作下的耗时与穿插。",
      "visible": [
        "布料扭转",
        "双层服装",
        "总用时与相交步数"
      ],
      "notes": "凌迪科技从服装工业软件起步。品牌商用虚拟样衣看合身度，制造商据此改版，面料商用数字样布展示不同面料的垂坠效果。2026 年 5 月，凌迪科技首席科学家王华民在 Z Potentials 访谈中介绍，服装行业客户约占八成。11 月，创始人刘郴披露全球服务企业超过 3,000 家。这个数字反映公司整体业务覆盖范围，不能据此推算 SolverStyle3D 的付费用户数或机器人业务规模。\n\n从虚拟试衣到机器人辅助穿衣，都要计算布料怎样折叠、接触和滑动。SolverStyle3D 和 NeDO 都能处理这类问题，因此选择相同的布料任务进行比较。四组设置下，NeDO 总用时缩短约 37%–59%。这里只讨论两个求解器在给定设置下的表现。先看扭转，再切到双层服装。左半屏每步迭代 5 次，右半屏 10 次。表内为检出相交的时间步数，同一步可能出现多类相交。双层服装中，两种方法都记录到衣物与人体相交。扭转仅统计布料自交。\n\n本组 Trial A 在 A40 上以 FP32、300 Hz 运行，SolverStyle3D 每轮外迭代含 10 次 PCG。相同外迭代数不代表相同工作量或精度。预热后计时含 GPU 轨迹记录，排除编译、相交统计和渲染。节时比例按两种实现总用时之差除以 SolverStyle3D 总用时计算。未对照实物测量，结果仅描述本次实现与设置。 录像未列明 SolverStyle3D 的版本，无法据此评价报道中的新版刚柔耦合功能或完整机器人平台。\n\n补充指标（按 NeDO 参考能量，以 30 Hz 采样的 RMS 力，单位 mN，依次为 SolverStyle3D / NeDO）：扭转 5 次 619.215 / 235.536，10 次 630.775 / 169.983。双层服装 5 次 281.334 / 50.294，10 次 203.564 / 20.651。该指标依赖参考能量，不能视为与真实物体之间的误差。",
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
        }
      ],
      "evidence": "bench"
    },
    {
      "id": 6,
      "section": "D / 数字内容与互动体验",
      "title": "数字人创作：从静态角色到可交互数字人",
      "subtitle": "NeDO 作为服装物理模块，接入完整的数字人创作工具链",
      "visible": [
        "人体与面部编辑：角色外观、表情、头发及动作。",
        "服装与物理表现：NeDO 提供服装仿真，接入人体 Rig。",
        "数字内容产品化：游戏角色、虚拟主播、数字演艺及品牌内容。"
      ],
      "notes": "主画面改为 Avetis Zakharyan 于 2026-12-16 发布的开源 Humanoit 演示（GitHub README 提供原始 1:16 MP4，含原声）。Humanoit 是整合人体和面部编辑、头发、服装、动画、语音到表情、肌肉表现等功能的开源数字人编辑器。作者明确称其中衣物模拟采用 NVIDIA NeDO，并与人体 rig 集成；不能把面部动画、音乐、肌肉效果或整体渲染全部归功于 NeDO。浏览器编辑器另需下载资源及 Companion；不将本视频解释为无依赖的纯浏览器高保真求解测速。原 Majid 组合演示从主画面撤下；游戏引擎与 Blender 插件仍是补充入口。对行业交流重点：NeDO 已能作为独立物理模块进入完整数字人产品工作流，游戏、数字演艺、虚拟主播等为潜在应用方向，不宣称这些都已商业验证。",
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
      "id": 21,
      "section": "D / 数字内容与互动体验",
      "title": "服装设计：从选面料到看样衣",
      "subtitle": "面料厂帮客户选布，品牌方提前改版，代工厂向买家展示更多款式。",
      "visible": [
        "海天材料：近 700 种面料入库",
        "Eventyrsport：2–3 轮虚拟改版",
        "Kashion：每年约 1 万款数字设计",
        "FashionCraft：动态试穿"
      ],
      "notes": "海天材料为近 700 种面料建档，每种面料都有二维码。依次点击实物布样、手机展厅、成衣预览，展示客户如何选布。品牌方可以在实物打样前修改版型，代工厂可以把数字款式展示给不同买家。前三个案例的配图和数据来自 Style3D 对应客户案例，展示客户的业务流程。第四项为独立开发者将 NeDO 接入 FashionCraft 的视频。",
      "sources": [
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
      "id": 22,
      "section": "D / 数字内容与互动体验",
      "title": "面条仿真：为新对象制作专用模型",
      "subtitle": "把面条的运动与交互，带进 PC 浏览器",
      "visible": [
        "NeDO 专用模型：接入面条物理。",
        "物理与材质渲染共同构成互动体验。",
        "作者报告在 PC 浏览器中实时运行。"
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
      "id": 7,
      "section": "C / Physical AI 与机器人",
      "title": "机器人抓住布料后，会发生什么？",
      "subtitle": "凌迪的物流分拣案例关注软包装滑移。下方两段 NeDO 社区演示，分别看抓取形变和布料与人体的接触。",
      "visible": [
        "机械手抓取：NDM Gym 中的布料和软体操作。",
        "护理场景：双机械臂、被单与人体共同参与接触。",
        "作者报告：15 秒被单运动，用单 GPU 7 秒计算。"
      ],
      "notes": "据量子位报道，凌迪在 SynReal 中改变包裹的材质、摆放和褶皱，再用真机试抓暴露的问题校准仿真。这里可以和物流企业联合测试，固定抓取策略，比较不同袋材和装填量下的滑落率。下方是独立的 NeDO 社区仿真，左侧来自 NDM Gym，右侧来自 Maziyar PANAHI。右侧计时由作者报告，未披露 GPU 型号和完整计时条件。两段演示均未验证真机任务成功率。",
      "sources": [
        {
          "url": "https://frank-zy-dou.github.io/ndm-gym/nedo/",
          "title": "NDM Gym：NeDO 与机械手布料／软体操作"
        },
        {
          "url": "https://x.com/MaziyarPanahi/status/2129994598080737695",
          "title": "Maziyar PANAHI：医院被单与人体接触仿真（原帖）"
        },
        {
          "url": "https://zhoujingyu.com/nedo/",
          "title": "NeDO 官方主页：医院场景社区演示"
        },
        {
          "title": "量子位 · 凌迪科技的刚柔耦合与物流分拣案例（2026.12.23）",
          "url": "https://mp.weixin.qq.com/s/GjPtyYKNNz9-fSj-J4fFhQ"
        }
      ],
      "evidence": "community"
    },
    {
      "id": 9,
      "section": "D / 数字内容与互动体验",
      "title": "烟雾：一次很短的任务微调",
      "subtitle": "从布料预训练模型，适配到烟雾的压力更新",
      "visible": [
        "针对烟雾压力更新进行微调",
        "400 步 · 约 4 秒（该实验设置）",
        "观察微调结果与收敛参考"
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
      "id": 23,
      "section": "NeDO 拓展研究",
      "title": "NeDO 拓展研究：与 PhysSkin 结合",
      "subtitle": "先把形变表示变紧凑，再在较低维的空间中计算运动",
      "visible": [
        "PhysSkin：从静态几何学习形变表示。",
        "NeDO 式优化：在学习得到的形变子空间中推进运动。",
        "把表示方法与求解方法结合，探索新的加速路径。"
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
      "id": 12,
      "section": "B / 生命科学与医学",
      "title": "从蛋白质研究，到医学应用",
      "subtitle": "B / 生命科学与医学 · 加速科学探索与医学研发",
      "visible": [
        "蛋白质相关研究：团队已开始探索，暂无可展示的实验数据。",
        "探索生物体系中的优化与模拟求解，支持生命科学研究。",
        "组织与器械：器械研发、生物医学模型与操作模拟的应用展望。"
      ],
      "notes": "生命科学与医学的展望需要覆盖生物体系中的计算研究，不限于组织和器械的力学仿真。根据团队在本次讨论中的补充，蛋白质相关研究已经启动，目前还没有可展示的实验数据。这里仅将优化与模拟求解作为可探索的计算方向，不替团队确定具体蛋白质任务，也不声称已完成折叠预测、分子动力学加速或药物筛选。组织与器械的交互是另一个医学应用展望。希望这些计算方法能够为生命机制研究和医学研发提供支持。蛋白质研究状态来自团队陈述；右侧采用 RCSB PDB 公开的 1UBQ（泛素）结构图，仅用于示意蛋白质研究对象，不代表当前课题的具体蛋白质，也不是 NeDO 实验结果。",
      "sources": [
        {
          "url": "https://www.rcsb.org/structure/1UBQ",
          "title": "图像来源：RCSB PDB 1UBQ（泛素）的公开结构图，非本项目结果"
        },
        {
          "url": "https://github.com/zhojyu/nedo",
          "title": "技术基础：NeDO 公开实现；蛋白质研究状态来自团队补充，并无公开结果"
        },
        {
          "url": "https://www.sofa-framework.org/applications/plugins/dejavu-simulation/",
          "title": "应用背景：SOFA 医疗交互仿真；非 NeDO 医学成果"
        }
      ],
      "evidence": "concept"
    },
    {
      "id": 13,
      "section": "C / Physical AI 与机器人",
      "title": "让人形机器人进入柔性世界",
      "subtitle": "C / Physical AI 与机器人 · 换一张软硬不同的沙发，机器人还能坐稳吗？",
      "visible": [
        "坐上沙发：身体与坐垫双向作用",
        "踩过软地毯：接触、形变与全身响应",
        "为策略训练与测试提供更快的物理仿真"
      ],
      "notes": "量子位报道了 Newton 中 SolverStyle3D 的刚柔双向耦合。把这个问题放到人形机器人身上，身体压下坐垫，坐垫的反力又会改变机器人的姿态。我们希望在仿真中改变坐垫刚度和摩擦，再用训练中没见过的实物验证坐稳成功率和躯干最大倾角。这是拟合作的研究方向。",
      "sources": [
        {
          "url": "https://ankachan.github.io/nedo-demos/#rigid",
          "title": "技术基础：官方刚体与刚柔耦合演示"
        },
        {
          "url": "https://github.com/newton-physics/newton-neural/pull/8",
          "title": "技术基础：Newton Neural 中的 NeDO 拓展"
        },
        {
          "title": "Z Potentials 对话凌迪科技 · 虚拟样衣与机器人训练",
          "url": "https://zhuanlan.zhihu.com/p/2041209740928225692"
        },
        {
          "title": "量子位 · 凌迪科技的刚柔耦合与物流分拣案例（2026.12.23）",
          "url": "https://mp.weixin.qq.com/s/GjPtyYKNNz9-fSj-J4fFhQ"
        }
      ],
      "evidence": "concept"
    },
    {
      "id": 14,
      "section": "合作",
      "title": "NeDO 的合作机会：把求解能力接入现有工具",
      "subtitle": "我们希望与产业伙伴分工合作，避免同质化竞争。已有产品继续服务客户，NeDO 专注求解。",
      "visible": [
        "真实计算问题",
        "科研资助",
        "企业横向",
        "工程合作"
      ],
      "notes": "我们希望在求解器层面与已有工具和平台互补，避免同质化竞争。合作可以从行业伙伴提出的具体问题出发，选取有代表性的算例，在同一硬件和精度要求下比较用时，再看是否适合接入现有流程。",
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
      "id": 15,
      "section": "参考入口",
      "title": "继续看演示，也继续聊问题",
      "subtitle": "项目、代码与原始记录",
      "visible": [
        "项目主页：论文、视频与公开案例",
        "开源仓库：实现、训练配置与说明",
        "官方拓展与社区项目：查看原始证据",
        "作者主页：研究方向与联系入口"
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