(() => {
  'use strict';
  const data = window.DECK_DATA.slides;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tx = (key, value, tag='span', cls='') => `<${tag} class="${cls}" data-edit="${key}">${value}</${tag}>`;
  const link = (url, label, cls='text-link') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const video = (file,poster,label) => `<div class="media-frame"><video controls muted loop playsinline preload="metadata" poster="assets/${poster}" aria-label="${label}"><source src="assets/${file}" type="video/mp4"></video><img class="print-still" src="assets/${poster}" alt="${label}"></div>`;
  const tones = {22:'D',21:'D',5:'D',6:'D',7:'C',8:'A',9:'D',10:'A',11:'A',12:'B',13:'C'};
  const chapters={28:'03 / 应用总结',29:'结束语',2:'00 / 个人简介',24:'00 / NeDO',3:'01 / 应用与价值',21:'01 / 行业案例',4:'02 / 论文实验',5:'02 / 服装仿真',17:'02 / 材料变化',18:'02 / 材料变化',19:'02 / 现场交互',8:'02 / 现场交互',16:'02 / 从训练到测试',20:'02 / 方法与生态',25:'02 / 团队实测',6:'02 / 数字内容',7:'02 / 机器人',9:'02 / 跨任务适配',10:'03 / 工业研发',11:'03 / 航天工程',12:'03 / 生物医学',13:'03 / 人形机器人',26:'04 / 前沿研究',27:'04 / 现场讨论',14:'04 / 科研资助与产业合作',22:'附录 A / 社区案例',23:'附录 B / 拓展研究',15:'附录 C / 参考资料'};
  
  
  
  
  
  
  
  const states = {synthesis:"行业案例与研究展望",robotDemo:"团队实验与社区演示",external:'行业案例',researchcase:'外部案例 · NeDO 方向待验证',outlook:'已启动研究与应用展望',target:'规模参照与研究目标',discussion:'讨论提纲',fashion:'行业案例与社区演示',bench:'团队实测 · Trial A',team:'团队公开演示',community:'第三方公开实践',extension:'作者公开研究演示',concept:'应用推演 · 待共同研究',summary:'NeDO · 研究与产业交流'};
  // Palette keys are independent of the A–D labels shown on P04.
  const domainByTone={D:"A",A:"B",B:"C",C:"D"};
  const s = (i) => data[i-1];
  const bodies = {};
  bodies[1] = `<div class="cover-visual"><video autoplay muted loop playsinline preload="metadata" poster="assets/stairs-poster.jpg" aria-label="NeDO 多层衣物仿真"><source src="assets/stairs.mp4" type="video/mp4"></video><img class="print-still" src="assets/stairs-poster.jpg" alt="NeDO 多层衣物仿真"></div><div class="cover-copy"><div class="kicker">大连理工大学 × NVIDIA</div><h1>NeDO</h1>${tx('1-title','当物理世界<br>可以被实时计算','h2')}${tx('1-sub','NeDO 如何赋能<br>数字内容创作、工业研发、<br>生物医学与具身智能','p','deck-title')}<div class="speaker">${tx('1-speaker','曹俊杰 · 大连理工大学')}<br><span class="date">大工周二创业沙龙 · 第 147 期</span></div></div><span class="cover-mark">画面：团队多层衣物仿真</span>`;
  bodies[2] = `<div class="profile-v12"><div class="profile-research"><span class="profile-label">研究领域</span><div>${tx('2-research-a-v12','计算机图形学 · 计算机视觉','p')}${tx('2-research-b-v13','数字人体，异常/缺陷检测，全域精密工业检测，物理仿真/Physical AI。','p')}</div></div><div class="profile-evidence"><section class="profile-science"><div class="profile-section-label">科研积累</div><div class="cit-count">2,385 <span>次论文引用</span></div><p class="profile-source">${link('assets/junjie-cao-scholar-20261216.pdf','Google Scholar · 2026.12.16','profile-source-link')}</p><div class="lab-next"><div class="profile-section-label">近期进展</div>${tx('2-lab','正在组建校企联合实验室，<br>推进民航科研与应用。','h3')}</div></section><section class="profile-project"><div class="profile-section-label">项目转化</div>${tx('2-project-head-v12','激光雷达客机识别与实时追踪','h3')}<a class="project-evidence-image" href="assets/lidar-airport-project.png" target="_blank" rel="noopener noreferrer" aria-label="查看 LiDAR 项目完整材料"><img src="assets/lidar-airport-project.png" alt="LiDAR 客机识别项目的引导设备、实物样机与机场运行通告"><span>查看项目原图</span></a><div class="project-outcomes"><div><strong>厘米级</strong><span>室外百米场景 · 实时追踪</span></div><div><strong>2,000<small> 万元</small></strong><span>截至 2023 年相关产品累计销售额</span></div></div><div class="project-milestones"><div><b>2021 年初</b><span>算法研发与测试完成</span></div><div><b>2021.08</b><span>机场现场测试</span></div><div><b>2022.03</b><span>获通告，进入试运行</span></div></div></section></div></div>`;
  bodies[24] = `<div class="intro-contributions"><section class="intro-contribution paradigm"><div class="contribution-label">${tx('24-label-a','范式创新','h3')}<span>Paradigm Shift</span></div>${tx('24-head-a-v13','物理模型与<br>求解策略解耦。','p','contribution-headline')}${tx('24-copy-a-v13','物理模型给出反馈，AI 学会逐步修正。<br>即使物理规律的描述变了，求解策略仍可能复用。','p','contribution-copy')}<div class="contribution-mechanism"><span>模型反馈偏差</span><i aria-hidden="true">→</i><b>AI 更新状态</b><i aria-hidden="true">→</i><span>反复修正</span></div></section><section class="intro-contribution access"><div class="contribution-label">${tx('24-label-b','民主平权','h3')}<span>Democratization</span></div>${tx('24-head-b-v13','让高保真物理仿真<br>触手可及','p','contribution-headline')}${tx('24-copy-b-v13','降低对高端计算设备的依赖，<br>让实时仿真走进日常终端，催生新的产品形态。','p','contribution-copy')}<div class="contribution-access-points"><span>个人电脑</span><span>手机</span><span>边缘设备</span></div></section></div><p class="intro-team">NeDO 由大连理工大学与来自 NVIDIA 的研究者合作完成。</p>`;
  const fields=[["A","数字内容创作","新一代内容生产工具与互动产品","降低游戏、影视、数字人和虚拟服装的制作成本，创造高品质的实时互动体验。","40%–60%","Eventyrsport 估计改版轮数减少","#fff5e9","#a55300","https://www.style3d.com/case-studies/eventyrsport-3d-appeal-workflow/"],["B","工业研发","新一代工业仿真与智能设计软件","贯通设计、仿真与优化，探索更多设计方案，减少实物试验，缩短研发周期。","50%","马瑞利预计实体样机需求减少","#edf4fe","#185db6","https://resources.sw.siemens.com/en-US/case-study-marelli/"],["C","生物医学","生物医学仿真平台与个体化诊疗服务","从细胞、组织到器官，模拟复杂生命过程，支持疾病研究、药械研发与个体化诊疗。","1.76 亿美元","Heartflow 2025 年营收","#edf8f4","#06765a","https://www.sec.gov/Archives/edgar/data/1464521/000146452126000040/htfl-20260318xex99_1.htm"],["D","具身智能","机器人训练与验证的物理仿真基础设施","大规模生成物理交互数据，训练与验证机器人技能，降低数据采集和真机试错成本。","11 小时","NVIDIA 用物理仿真生成 78 万条训练轨迹，仅用","#f3effc","#7045bd","https://d1qx31qr3h6wln.cloudfront.net/publications/GR00T%20N1%20Whitepaper.pdf#page=7"]];
  const domains=Object.fromEntries(Object.entries(domainByTone).map(([tone,key])=>[tone,key+" "+fields.find(row=>row[0]===key)[1]]));
  bodies[3]=`<div class="fields">${fields.map(([id,title,value,examples,metric,caption,tint,color,url])=>`<article class="field" style="--field:${color};--tint:${tint}"><div class="field-head"><span class="letter">${id}</span>${tx('field4-'+id,title,'h3')}<span class="field-status">NeDO · ${id==='A'?'已有验证':'应用展望'}</span></div>${tx('value4-'+id,value,'div','value')}${tx('example4-'+id,examples,'p')}<a class="field-bottom" href="${url}" target="_blank" rel="noopener noreferrer" title="查看行业案例原始出处">${id==='D'?`<span>${caption} <strong>${metric}</strong><br>相当于 6,500 小时人工示范数据</span>`:`<span>${caption}</span><strong>${metric}</strong>`}<span aria-hidden="true">↗</span></a></article>`).join('')}</div>`;
  bodies[4]=`<div class="results-split"><section class="benchmark-lead"><div class="eyebrow">论文实验　/　双层服装</div><strong>64.98<small> 有效帧 / 秒</small></strong><p>约 4.54 万个三角面<br>每个物理步平均耗时 3.08 毫秒</p><div class="speed-lines"><div><label>实时目标</label><i style="width:66.67%"></i><b>60</b></div><div class="measured"><label>论文实测</label><i style="width:72.2%"></i><b>64.98</b></div><div class="estimate"><label>新版预估</label><i style="width:100%"></i><b>≈90</b></div></div><small>仅计仿真，不含渲染。新版约 90 fps 为团队估计，待同条件复测。</small></section><section class="fact-list"><div><b>约 11 万个参数</b><p>以 32 位存储，模型权重约 0.44 MB。</p></div><div><b>48 分 47 秒</b><p>开源布料模型用一张 RTX 4090 训练 50 万步。</p></div><div><b>无需预先计算仿真轨迹</b><p>用服装、人体动作和物理规律训练，无需其他软件提供标准答案。</p></div></section></div>`;
  bodies[5]=`<div class="split fashion-compare"><div class="video-block"><div class="media-frame"><video controls muted loop playsinline preload="metadata" poster="assets/fashion-real-simulation-poster.jpg" aria-label="真人动作与 NeDO 衣物仿真上下对照"><source src="assets/fashion-real-simulation.mp4#t=0.001" type="video/mp4"></video><img class="print-still" src="assets/fashion-real-simulation-poster.jpg" alt="真人动作与 NeDO 衣物仿真上下对照"></div><div class="video-label"><span>上：真人画面 · 下：NeDO 仿真</span>${link('https://zhoujingyu.com/nedo/','官网原视频')}</div></div><div class="fashion-modeling"><section class="fashion-representations"><div class="eyebrow">同一场景，两种建模方式</div><div class="representation-row">${tx('5-shell-object-v7','人体与多层服装','b')}${tx('5-shell-model-v7','用表面描述贴合、起皱和滑动','p')}</div><div class="representation-row">${tx('5-solid-object-v7','项链与吊坠','b')}${tx('5-solid-model-v7','用实体描述配饰的摆动和碰撞','p')}</div></section><section class="fashion-challenge-block"><div class="eyebrow">三个服装仿真难点</div><ol class="fashion-challenges"><li>${tx('5-challenge-1-v7','紧身衣裤贴着身体运动','b')}</li><li>${tx('5-challenge-2-v7','细长背带压在毛衣上','b')}</li><li>${tx('5-challenge-3-v7','毛衣下摆塞在裤腰里','b')}</li></ol></section></div></div>`;
  bodies[6]=`<div class="split creator-layout humanoit-layout"><div class="video-block"><div class="media-frame humanoit-player" id="humanoitPlayer"><video controls playsinline preload="none" poster="assets/humanoit.webp" aria-label="Humanoit 数字人系统原视频（含声音）"><source src="https://video.twimg.com/amplify_video/2133211746189922305/vid/avc1/1920x1080/_6E1hlqokYXMovEn.mp4" type="video/mp4"></video><div class="humanoit-launch"><button type="button" id="humanoitPlay" class="launch-button">▶ 播放原视频（含音乐）</button><span id="humanoitStatus">点击播放 · 1 分 16 秒</span><a href="https://video.twimg.com/amplify_video/2133211746189922305/vid/avc1/1920x1080/_6E1hlqokYXMovEn.mp4" target="_blank" rel="noopener noreferrer">新窗口打开原视频</a></div><img class="print-still" src="assets/humanoit.webp" alt="Humanoit 编辑器中的衣物设计"></div><div class="video-label"><span>Avetis Zakharyan · Humanoit 原视频（含音乐）</span>${link('https://github.com/azakhary/humanoit','项目与完整视频')} ${link('https://x.com/azakhary/status/2133222828396724334','X 原帖')}</div></div><div class="creator-copy"><div><div class="eyebrow">开源数字人产品 × 物理计算</div>${tx('6-humanoit-claim-v1','设计师改完衣服，<br>就能看动作效果。','p','creator-claim')}</div><div class="creator-stack humanoit-points"><span>完整数字人工作流</span><b>人体、面部与表情</b><b>衣物设计、贴合与运动</b><strong>NeDO · 服装物理求解</strong><b>游戏 · 虚拟主播 · 数字演艺</b></div><p class="creator-note">NeDO 负责服装仿真。可与创作团队验证，换装后要手工修正的画面能少多少。</p><div class="creator-more"><span>其他社区接入</span><div>${link('https://x.com/KingdomFRGame/status/2130001182936416703','游戏引擎')} ${link('https://github.com/LUKE-hyungjin/newton-blender','Blender')}</div></div></div></div>`;
  bodies[7]=`<div class="robot-evidence"><article class="robot-case robot-grasp"><div class="robot-case-head"><span>家庭服务</span>${tx('7-grasp-title-v16','机械臂折叠衣物','h3')}</div>${video('franka.mp4','franka.webp','Franka 机械臂折叠 T 恤仿真')}<div class="robot-case-source"><span>NeDO 团队实验</span>${link('https://ankachan.github.io/Projects/NeDO/','项目主页')}</div></article><article class="robot-case robot-care"><div class="robot-case-head"><span>医疗护理</span>${tx('7-care-title-v16','双机械臂为患者盖被','h3')}</div>${video('hospital-blanket.mp4','hospital-blanket-poster.jpg','Maziyar PANAHI：双机械臂操作被单并与人体接触的医院场景仿真')}<div class="robot-case-source"><span>NeDO 社区应用 · Maziyar PANAHI</span>${link('https://x.com/MaziyarPanahi/status/2129994598080737695','作者原帖')}</div></article></div><p class="robot-case-caption">高效、可信的柔性物体仿真，有望降低服务机器人获取训练数据和验证操作策略的成本。</p>`;
  bodies[8]=`<div class="live-layout"><div class="live-demo-block"><div class="live-demo-stage" id="rigidPanel"><div class="live-demo-cover rigid-video-cover"><video controls muted loop playsinline preload="metadata" poster="assets/rigid-dynamics-grid-poster.jpg" aria-label="NeDO 团队刚体拓展：刚柔交互、关节机械和碰撞传递的六格演示"><source src="assets/rigid-dynamics-grid.mp4" type="video/mp4"></video><img class="print-still" src="assets/rigid-dynamics-grid-poster.jpg" alt="NeDO 团队刚体拓展六格演示"></div></div><div class="demo-toolbar rigid-demo-toolbar"><span>团队拓展 · 原始演示</span><div><button class="demo-start" data-demo-load="rigid">亲手试一试</button><button class="demo-stop" data-demo-stop="rigid" hidden>返回视频</button><button class="demo-expand" data-demo-expand="rigid" hidden>放大交互</button>${link('https://x.com/AnkaHeChen/status/2132915143940202724','原帖')}${link('https://ankachan.github.io/nedo-demos/#rigid','独立交互')}</div></div></div><div class="live-guide"><div class="eyebrow">从物体到机械系统</div><div class="demo-action"><b>刚柔交互</b><p>机器人与布料共同响应</p></div><div class="demo-action"><b>关节联动</b><p>一处转动，其他零件怎样跟随？</p></div><div class="demo-action"><b>碰撞传递</b><p>碰撞影响多个构件的运动</p></div><div class="gear-reference"><b>齿轮与机械联动</b><p>转动一个，看相邻齿轮如何响应</p>${link('https://x.com/koguGameDev/status/2132684501314859242','播放齿轮原帖')}</div></div></div>`;
  bodies[9]=`<div class="smoke-layout"><div class="video-block"><div class="media-frame smoke-poster"><img src="assets/smoke-poster.jpg" alt="作者原帖中烟雾压力更新微调前后的真实对照画面">${link('https://x.com/zhojyu/status/2131040843016646993','播放烟雾微调视频','play-link')}</div><div class="video-label"><span>微调前 / 微调后</span>${link('https://x.com/zhojyu/status/2131238111434924391','查看参考对比')}</div><div class="adapt-line"><div><b>布料预训练</b><p>复用已有网络</p></div><div><b>烟雾任务微调</b><p>学习压力更新</p></div></div></div><div class="smoke-content"><div class="eyebrow">团队适配实验</div>${tx('9-lead','换一个任务，<br>从已有模型起步。','p','lead')}<div class="big-pair"><div><strong>400<small> 步</small></strong><span>微调训练</span></div><div><strong>≈4<small> 秒</small></strong><span>该实验设置中的微调耗时</span></div></div>${tx('9-copy','约 4 秒是这次调整模型的用时。<br>完整烟雾仿真还包含其他计算。','p','support')}<div class="status">视频与参考结果见作者原帖</div></div></div>`;
  bodies[11]=`<div class="canopy-tabs"><button data-asp="0" aria-pressed="true">开伞实拍与仿真</button><button data-asp="1" aria-pressed="false">伞衣、伞绳与计算规模</button></div><div class="space-case" data-flight="0"><div class="evidence-pair">
<figure>${video('aspire-flight.mp4','aspire-flight.jpg','NASA ASPIRE 第三次飞行试验实拍')}<figcaption><b>2018 年 · 高空试验实拍</b>${link('https://science.nasa.gov/resource/parachute-for-perseverance/','NASA / JPL-Caltech ↗')}</figcaption></figure>
<figure><a class="flow-shot" href="https://www.nas.nasa.gov/SC23/research/project11.html" target="_blank" rel="noopener noreferrer"><img src="assets/aspire.png" alt="NASA LAVA 模拟超声速开伞，颜色表示气流密度"></a><figcaption><b>2023 年 · 开伞仿真</b>${link('https://www.nas.nasa.gov/SC23/research/project11.html','NASA Ames · LAVA 仿真 ↗')}</figcaption></figure></div>
<div class="probe"><b>NASA · 2023 年</b><span>约 0.8 秒的物理过程，用 2,000 个 CPU 核心算了约 48 小时。</span></div>
<div class="canopy-extra"><b>NeDO 能帮上哪一步？</b><span>能否加快伞衣折叠计算并防止自穿透？NASA 2024 年报告中，单算初始伞形就用了 ${link('https://www.nas.nasa.gov/assets/nas/pdf/ams/2024/AMS_20240822_Cadieux.pdf#page=23','约 14.9 万核时')}。</span></div></div>
<div class="mesh-page" data-flight="1" hidden><div class="mesh-view"><figure><img src="assets/aspire-mesh.png" alt="NASA SR03 的伞衣、80 根悬挂绳及连接部件"><figcaption>${link('https://ntrs.nasa.gov/api/citations/20240008469/downloads/LAVA_Supersonic_Parachute_Aviation2024_final.pdf#page=5','NASA · ASPIRE SR03 结构网格，2024 年论文图 2 ↗')}</figcaption></figure><div class="mesh-totals"><p><b>26.77 万</b>伞衣三角壳单元</p><p><b>7.70 万</b>绳索与加强构件的梁单元</p><p><b>约 3 亿</b>流体网格单元</p></div></div>
<div class="flow-details"><div><b>避免了自穿透，拉力就算准了吗？</b><p>无穿透只保证布面不相交。还要看伞何时完全张开、拉力峰值有多大，能否对上实测。</p></div><div><b>结构部分能省多少时间？</b><p>气流每推进一步，结构通常细算 10–20 步。原文未披露各部分耗时占比，不能按步数推算。</p></div></div></div>`;
  $('stage').addEventListener('click',e=>{let b=e.target.closest('[data-asp]');if(!b)return;document.querySelectorAll('[data-asp]').forEach(el=>el.setAttribute('aria-pressed',el===b));document.querySelectorAll('[data-flight]').forEach(el=>{el.hidden=el.dataset.flight!==b.dataset.asp;const v=el.querySelector('video');if(v){if(el.hidden)v.pause();else if(!matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{});}});});
  const detailTabs=labels=>'<div class="canopy-tabs">'+labels.map((label,k)=>`<button data-case="${k}" aria-pressed="${!k}">${label}</button>`).join('')+'</div>';
  const proof=(idx,media,cap,blocks)=>`<div class="proof-panel" data-detail="${idx}" ${idx?'hidden':''}><figure>${media}<figcaption>${cap}</figcaption></figure><div class="proof-text">${blocks.map(([h,p])=>`<div><b>${h}</b><p>${p}</p></div>`).join('')}</div></div>`;
  $('stage').addEventListener('click',e=>{
    const b=e.target.closest('[data-case]');if(!b)return;
    const scope=b.closest('.slide');
    scope.querySelectorAll('[data-case-title],[data-case-sub]').forEach(x=>x.hidden=(x.dataset.caseTitle??x.dataset.caseSub)!==b.dataset.case);
    scope.querySelectorAll('[data-case]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    scope.querySelectorAll('[data-detail]').forEach(el=>{
      el.hidden=el.dataset.detail!==b.dataset.case;
      el.querySelectorAll('video').forEach(v=>{if(el.hidden||v.hidden)v.pause();else if(!matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{})})
    })
  });
  const industry=data.find(x=>x.id===10);
  const demo18=(file,label)=>`<video muted loop playsinline preload="metadata" src="assets/${file}.mp4" aria-label="${label}"></video>`;
  bodies[10]=detailTabs(['机翼设计','汽车碰撞'])+`
  <div class="ind18" data-detail="0">
    <figure><div>${demo18('wind','翼型风洞实拍')}<img hidden src="assets/icing.jpg" alt="NASA 结冰机翼气流分离仿真"></div>
    <figcaption><button data-play18>播放</button><span id="windCredit">${link(industry.sources[0].url,'剑桥大学 · 风洞实拍 ↗')} · ${link(industry.sources[1].url,'CC BY-SA 3.0')}</span><button id="swap18">看 NASA 流场图</button></figcaption></figure>
    <aside><img src="assets/aircraft.jpg" alt="NASA 整机表面压力对比"><small>左侧　原始设计　　　右侧　优化后</small>
    <b>4% <em>NASA 仿真中的最高减阻幅度</em></b>
    <p>一次整机优化要做数百次仿真，动用 1,280 个 CPU 核心，最长耗时 100 小时。 ${link(industry.sources[3].url,'NASA ↗')}</p></aside>
    <div class="ask18"><strong>NeDO 的机会</strong>能否加快气流计算，让工程师在同样的时间里评估更多由 AI 生成的外形方案？</div></div>
  <div class="ind18" data-detail="1" hidden>
    <figure><div>${demo18('yaris','丰田 Yaris 正面碰撞仿真')}</div><figcaption><button data-play18>播放</button>横轴　时间（毫秒）<span>纵轴　整车减速度（g）</span></figcaption></figure>
    <aside><p>模拟正面碰撞的前 40 毫秒</p><b>8.4 <em>分钟 · 192 个 CPU 核心</em></b><p>换个车速、角度或碰撞位置，就要重新验证。</p><p>车身橙色表示永久变形。约 49 毫秒时，整车减速度达到 45 g。</p><small>${link(industry.sources[4].url,'cloudHPC ↗')}　动画约 98 毫秒，计时仅含前 40 毫秒</small></aside>
    <div class="ask18"><strong>NeDO 的机会</strong>能否更快算准材料变形、接触与破坏，在制造样车前发现更多设计缺陷？</div></div>`;
  $('stage').addEventListener('click',e=>{
    const fig=e.target.closest('.ind18 figure');if(!fig)return;
    const v=fig.querySelector('video'), btn=fig.querySelector('[data-play18]');
    if(e.target.id==='swap18'){
      const ice=fig.querySelector('img'), showIce=ice.hidden;
      ice.hidden=!showIce; v.hidden=btn.hidden=showIce;
      $('windCredit').innerHTML=showIce?link(industry.sources[2].url,'NASA · 结冰机翼流场仿真 ↗'):link(industry.sources[0].url,'剑桥大学 · 风洞实拍 ↗')+' · '+link(industry.sources[1].url,'CC BY-SA 3.0');
      e.target.textContent=showIce?'返回风洞实拍':'看 NASA 流场图';
      if(showIce)v.pause();else v.play().catch(()=>{});
    }else if(e.target===btn||e.target===v){if(v.paused)v.play().catch(()=>{});else v.pause()}
  });
  for(const ev of ['play','pause'])$('stage').addEventListener(ev,e=>{
    if(e.target.matches('.ind18 video'))e.target.closest('figure').querySelector('button').textContent=e.target.paused?'播放':'暂停';
  },true);

  bodies[12]=detailTabs(['血细胞与瓣叶','一毫升血液','CT 与虚拟植入','时间花在哪？','脾脏狭缝'])+`<div class="cardio-case" data-detail="0"><div class="evidence-pair">
<figure>${video('blood-flow.mp4','blood-flow.jpg','Lykov 等人模拟血细胞在三维动脉网络中的运动')}<figcaption><b>红细胞挤过血管</b>${link('https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1004410#sec006','Lykov 等 · PLOS 原片节选 ↗')}</figcaption><p>当两个细胞几乎贴在一起，夹在中间的血浆怎样排开？这会影响细胞变形和通过狭窄处的速度。</p></figure>
<figure>${video('trileaflet.mp4','trileaflet.jpg','Simcenter 三叶心脏瓣膜流固耦合仿真开合动画')}<figcaption><b>三片瓣叶如何合拢</b>${link('https://blogs.sw.siemens.com/simcenter/fsi-simulation-heart-valve/','Siemens · 简化开合动画 ↗')}</figcaption><p>瓣叶要相互贴合，不能彼此穿透。血液可以从没合严的缝隙回流，不能穿过瓣叶。动画预留了间隙。</p></figure></div>
<div class="probe"><b>NeDO 的机会</b>${tx('12-op','能否更快算准细胞膜和瓣叶的变形，既避免穿透，又保留真实的流动间隙？')}</div></div>`+proof(1,'<img src="assets/vascular.jpg" alt="血管分叉及局部放大图，展示细胞之间的狭窄间隙">',link('https://cims.nyu.edu/gcl/papers/2019-Scalable-Simulation.pdf#page=10','血管示意 · SC19 图 8，约 26.2 万个红细胞 ↗'),[
    ['49.5 亿个红细胞','杜克大学团队在超级计算机 Frontier 上，逐个模拟了 1 毫升血液中的红细胞。 <a class="text-link" href="https://sc26.supercomputing.org/proceedings/posters/poster_files/rpost197s2-file3.pdf#page=2" target="_blank" rel="noopener">SC26 ↗</a>'],
    ['约 7.6 秒算一步','这次计算动用了 9,400 个节点。每一步都要更新血流、细胞受力和形状。'],
    ['细胞挤在一起时怎么办？','另一项研究模拟了血管中的约 105 万个红细胞，其中 16% 需要防止彼此穿过或穿出血管壁。']
  ])+proof(2,'<img src="assets/implant.jpg" alt="CT、支架展开、局部接触压力和瓣周漏流的原论文图">',link('https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/ccd.30816#page=7','Hokken 等 · PRECISE-TAVI，原论文图 3 ↗'),[
    ['CT 看形状，仿真看受力','上排是三位患者的 CT。下排左侧模拟支架撑开后，哪些部位受到挤压。'],
    ['血液会从哪里漏出来？','支架应贴住组织，不能穿进去。右下图显示血液可能沿缝隙绕过人工瓣膜。'],
    ['77 例中，35% 调整术前方案','医生比较不同尺寸和植入深度后调整了选择。这项研究使用的是 FEops。']
  ]);
  bodies[12]+=`<div class="v5-cost" data-detail="3" hidden>
  <div class="costrow">
    <h3>约 105 万个红细胞 <small>12,288 个 CPU 核心 · 10 步用时约 3 小时 27 分</small><a href="https://cims.nyu.edu/gcl/papers/2019-Scalable-Simulation.pdf#page=8" target="_blank" rel="noopener">SC19 · 图 5 估读 ↗</a></h3>
    <div class="costbar"><span style="width:56%">56%</span><strong style="width:24%">24%</strong><i style="width:20%">20%</i></div>
    <div class="costkey"><span>计算血管壁对血流的影响</span><strong>接触检测与处理</strong><i>其他计算</i></div>
  </div>
  <div class="costrow">
    <h3>49.5 亿个红细胞 <small>Frontier 超算 · 每步约 7.6 秒</small><a href="https://sc26.supercomputing.org/proceedings/posters/poster_files/rpost197s2-file3.pdf#page=2" target="_blank" rel="noopener">SC26 · 图 2 ↗</a></h3>
    <div class="costbar"><span style="width:77%">77%</span><strong style="width:3.7%" aria-label="3.7%"></strong><i style="width:19.3%">19.3%</i></div>
    <div class="costkey"><span>同步等待与两项主要通信</span><strong>细胞受力计算 3.7%</strong><i>其余环节</i></div>
  </div>
  <div class="costtip"><b>NeDO 的机会在哪里？</b><span>第二例即使把受力计算加快 10 倍，整步也只省约 3.3%。更值得问的是，细胞严重挤压时，能否算准间隙并防止穿透？</span></div>
</div>
`;
  bodies[12]+=`<div class="spleen" data-detail="4" hidden><div class="triptych">
   <figure>${video('lab.mp4','lab.jpg','微流控芯片中的显微实拍，红细胞挤过宽 0.94 微米的缝隙')}<figcaption><b>实拍 · 仿脾脏芯片</b>${link('https://pmc.ncbi.nlm.nih.gov/articles/PMC10622898/','PNAS 2023 ↗')}</figcaption><p>缝宽 0.94 微米。红细胞挤到一半时，形状像一只哑铃。</p></figure>
   <figure>${video('sp1.mp4','sp1.jpg','被动模型，单个红细胞挤开可变形狭缝')}<figcaption><b>仿真 · 细胞挤开狭缝</b>${link('https://pmc.ncbi.nlm.nih.gov/articles/PMC11560667/','Li 等 2024 ↗')}</figcaption><p>红细胞变形的同时，缝两侧的内皮细胞也被挤弯了。</p></figure>
   <figure>${video('sp3.mp4','sp3.jpg','主动开缝模型，多枚红细胞先后通过')}<figcaption><b>仿真 · 狭缝主动张开</b>${link('https://pmc.ncbi.nlm.nih.gov/articles/PMC11560667/','Li 等 2024 ↗')}</figcaption><p>研究者假设内皮细胞能主动让出空间，观察一串红细胞怎样通过。</p></figure>
   </div><div class="probe"><b>NeDO 的机会</b>${tx('12-slit','细胞膜很难拉伸，仿真时每步只能推进极短的时间。能否用更少步数，算准细胞通过所需的最低压差？')}</div></div>`;
  // MimicNow Fig. 9 and Table VIII, one profiled training run.
  const mnTimes=[
    ['更新动作策略与评分模型',35.5,'#455b7a'],['物理仿真',24.5,'#7045bd'],['训练世界模型',21.3,'#117d79'],
    ['世界模型筛查动作',9.6,'#ac5b20'],['启动与准备',4.7,'#95aac3'],['其他',4.3,'#ced7e4']
  ];
  const mnExamples=[
    ['berry','抓取草莓','轻了会滑落，重了会压伤。夹多紧才能拿稳？','斯坦福大学 · DexFruit','https://dex-fruit.github.io/'],
    ['cable','装配线缆','线缆要贴着导向柱弯过去。松手后，会不会回弹脱槽？','卡内基梅隆大学 · 加速演示','https://helennn.github.io/cable-manip/'],
    ['sleeve','辅助穿衣','手臂一动，袖口就可能卡住。怎样调整拉力和方向？','卡内基梅隆大学等 · 辅助穿衣','https://dressing-motion.github.io/']
  ];
  bodies[13]=detailTabs(['谁来验证','时间花在哪','为什么绊脚','提前避让','NeDO 的机会'])+
  proof(0,video('mn-wm.mp4','mn-wm.jpg','MimicNow 用世界模型筛查动作，标出待验证的片段'),link('https://mimicnow.github.io/#method','MimicNow · 红色标出模型认为可能失败的动作 ↗'),[
    ['物理仿真提供训练数据','让机器人在仿真里走，记录它怎么落脚、身体怎么晃。世界模型从这些记录中学习。'],
    ['世界模型用 29 秒筛查近 13 万段动作','第一轮标出了 12.6% 的动作，覆盖了仿真中 97% 的失败案例。哪些是误报？'],
    ['物理仿真确认哪里真的容易摔','让机器人在仿真里反复试走。常摔的多练，能走稳的少练。新记录再用来更新世界模型。']
  ])+`<div class="mn-time" data-detail="1" hidden>
    <div class="mn-time-head"><div><strong>24.5%</strong><span>物理仿真用时 218.7 秒</span></div><p>MimicNow 单次训练计时<br>1 张 RTX 5090 · 共 892.2 秒</p></div>
    <div class="mn-strip" aria-hidden="true">${mnTimes.map(([name,pct,c])=>`<span style="flex:${pct};background:${c}">${pct>5?pct+'%':''}</span>`).join('')}</div>
    <div class="mn-key">${mnTimes.map(([name,pct,c])=>`<div><i style="background:${c}"></i>${name}<b>${pct}%</b></div>`).join('')}</div>
    <div class="mn-repeat"><b>仿真怎么安排重试？</b><p>训练后期，仿真中每开始 10 次练习，平均有 6 次从复习清单中选动作。清单根据仿真中每个动作试了几次、失败了几次持续调整。</p></div>
    <small>仿真用时包括计算运动、重置环境和读取状态。${link('https://arxiv.org/pdf/2612.39768#page=15','图 9 与表 VIII 中文重绘 ↗')}　${link('https://arxiv.org/pdf/2612.39768#page=13','训练安排 ↗')}</small>
  </div>`+`<div class="mn-four" data-detail="2" hidden>
    <div class="mn-triptych">
      <figure><img src="assets/barrier_a.jpg" alt="世界模型中两腿重叠"><figcaption>世界模型里，两腿相互穿过</figcaption></figure>
      <figure><img src="assets/barrier_b.jpg" alt="仿真中一条腿挡住另一条腿"><figcaption>物理仿真里，两腿相撞，机器人摔倒</figcaption></figure>
      <figure><img src="assets/barrier_c.jpg" alt="加入距离惩罚后两腿提前错开"><figcaption>提前避让，两腿错开通过</figcaption></figure>
    </div>
    <div class="mn-figures">
      <div><strong>2.35 倍</strong><span>肢体相碰时，世界模型的单步预测误差<br>从 0.225 升至 0.529。</span></div>
      <div><strong>13.75% → 0.24%</strong><span>加入避让训练后，仿真中机器人自身<br>肢体相碰的时间步占比下降。</span></div>
    </div>
    ${link('https://arxiv.org/pdf/2612.39768#page=4','MimicNow · 论文图 4（a–c 原图，d–e 数据重排）↗')}
  </div>`+
  proof(3,video('mn-barrier.mp4','mn-barrier.jpg','MimicNow 展示侧移时身体各部位的间距'),link('https://mimicnow.github.io/#method','MimicNow · 侧移时的肢体间距 ↗'),[
    ['两腿相距不到 5 厘米就扣分','训练时，预演中两腿的间距一旦小于 5 厘米，这个动作就会被扣分。机器人逐渐学会提前避让。'],
    ['平均失败动作数从 17.2 降到 0','在近 13 万段动作的仿真测试中，加入避让训练后，10 次独立训练都通过了整套测试。'],
    ['如果任务偏要靠接触呢？','扣分能让两条腿少碰到一起，却不能保证它们绝不穿透。换成抓草莓，两根手指都避开果实，还能抓起来吗？']
  ])+
  `<div class="mn-contact" data-detail="4" hidden>
    <div class="mn-photos">${mnExamples.map(([id,name,question,credit,url])=>`<figure>
      ${video('mn-'+id+'.mp4','mn-'+id+'.jpg','机器人'+name+' · 真机演示')}
      <figcaption><b>${name}</b><p>${question}</p>${link(url,credit+' ↗')}</figcaption>
    </figure>`).join('')}</div>
    <div class="mn-prospect"><b>NeDO 的机会</b><p>以穿衣为例，能否更快、更稳定地模拟衣袖与运动手臂的接触，既防止穿透，又算准拉力？</p></div>
    <small>三段视频均为真机演示。仅辅助穿衣论文报告了物理仿真训练，三项任务均未验证 NeDO。</small>
  </div>`;

  bodies[14]=`<div class="partner-layout"><div>${tx('14-main','欢迎带来一个<br><em>真实算例。</em>','p','partner-main')}<p class="contact-line">现用工具 · 一次用时 · 允许误差<br><a href="mailto:jjcao@dlut.edu.cn">jjcao@dlut.edu.cn</a><br>${link('https://jjcao.github.io/','曹俊杰 · 研究主页与联系方式')}</p></div><div class="partner-options"><div class="partner-option">${tx('14-1','科研资助','b')}${tx('14-1-desc','支持亿级网格、多尺度求解<br>与复杂工况下的可靠性研究。','p')}</div><div class="partner-option">${tx('14-2','企业横向','b')}${tx('14-2-desc','共同选定任务与验收标准，<br>交付精度、用时和成本对照报告。','p')}</div><div class="partner-option">${tx('14-3','产业合作','b')}${tx('14-3-desc','引荐行业伙伴，验证效果后，<br>再接入现有软件或设备。','p')}</div></div></div>`;
  const refs=[['项目主页','论文、团队视频与社区集成','https://zhoujingyu.com/nedo/'],['开源实现','最新训练配置与预训练模型','https://github.com/zhojyu/nedo'],['刚体与刚柔交互','浏览器演示及开发分支入口','https://ankachan.github.io/nedo-demos/#rigid'],['NDM Gym','机械手 × 布料 / 软体','https://frank-zy-dou.github.io/ndm-gym/nedo/'],['烟雾适配原帖','微调实验及后续参考对比','https://x.com/zhojyu/status/2131040843016646993'],['齿轮新演示','kogu · NeDORigid 机械交互','https://x.com/koguGameDev/status/2132684501314859242'],['Blender 社区插件','预览、动画缓存与工具集成','https://github.com/LUKE-hyungjin/newton-blender'],['服装设计工具','FashionCraft · 纸样与动态预览','https://x.com/PdaU3yaeE56Xce3/status/2129689958441275834'],['面条仿真','kogu · PC 浏览器互动演示','https://x.com/koguGameDev/status/2132315302142894217'],['PhysSkin × NeDO','表示与求解结合的拓展研究','https://x.com/huahuo359/status/2132720538992947387'],['生成与物理','Majid · 角色动态组合演示','https://x.com/majidmanzarpour/status/2130103704715976996'],['护理场景','双机械臂、被单与人体接触','https://x.com/MaziyarPanahi/status/2129994598080737695'],['刚体研究演示','团队长文与六格机构视频','https://x.com/AnkaHeChen/status/2132915143940202724'],['曹俊杰','研究方向、论文与联系入口','https://jjcao.github.io/']];
  bodies[15]=`<div class="sources-grid">${refs.map(([name,desc,url])=>`<a class="source-item" href="${url}" target="_blank" rel="noopener noreferrer"><b>${name}</b><span>${desc}</span></a>`).join('')}</div>`;
  bodies[16]=`<div class="scale-comparison"><table class="scale-table"><thead><tr><th scope="col">网格规模</th><th scope="col">训练 · 模板平均</th><th scope="col">测试 · 已报告最大值</th><th scope="col">相对训练平均</th></tr></thead><tbody><tr class="scale-vertices"><th scope="row">顶点数</th><td>${tx('16-train-vertices','5,185','strong','scale-number')}<span class="scale-detail">单层服装模板</span></td><td>${tx('16-test-vertices','501<small>K</small>','strong','scale-number')}<span class="scale-detail">实体梁 · 约 50.1 万顶点</span></td><td>${tx('16-vertex-ratio','≈97<small>×</small>','strong','scale-ratio')}<span class="scale-detail">顶点规模</span></td></tr><tr class="scale-faces"><th scope="row">三角面片数</th><td>${tx('16-train-faces','10,183','strong','scale-number')}<span class="scale-detail">单层服装模板</span></td><td>${tx('16-test-faces','75.4<small>K</small>','strong','scale-number')}<span class="scale-detail">Hanging 布料 · 3.82 万顶点</span></td><td>${tx('16-face-ratio','≈7.4<small>×</small>','strong','scale-ratio')}<span class="scale-detail">三角面片规模</span></td></tr></tbody></table><div class="scale-takeaway">${tx('16-takeaway','换到更复杂的物体，这两个实验都没有重新训练。','p')}</div><p class="scale-scope">倍数比较的是网格大小，不代表计算提速。两项最大值来自不同算例。<br>来源：论文附录 A · Fig.26 · Table 4</p></div>`;
  bodies[17]=`<div class="paired-experiments"><article class="experiment-card">${video('plastic-paper.mp4','plastic-paper-poster.jpg','纸张揉皱后的塑性折痕')}<div class="experiment-caption">${tx('17-paper-title','纸张 · 揉皱后保留折痕','h3')}${tx('17-paper-copy','薄片从平整到褶皱，留下永久形变。','p')}</div></article><article class="experiment-card">${video('plastic-can.mp4','plastic-can-poster.jpg','易拉罐受压并在卸载后保留形变')}<div class="experiment-caption">${tx('17-can-title','易拉罐 · 压板抬起后仍然压扁','h3')}${tx('17-can-copy','罐壁屈曲、折叠，卸载后保留压痕。','p')}</div></article></div>${tx('17-takeaway','加入材料的塑性规律，就能计算撤力后留下的变形。','p','experiment-takeaway')}`;
  bodies[18]=`<div class="paired-experiments"><article class="experiment-card">${video('cloth-tearing.mp4','cloth-tearing-poster.jpg','布片在拉伸下撕裂，网格连接关系变化')}<div class="experiment-caption">${tx('18-cloth-title','碎布 · 拉伸引起撕裂','h3')}${tx('18-cloth-copy','裂口扩展，网格连接随之改变。','p')}</div></article><article class="experiment-card">${video('glass.mp4','glass-impact-poster.jpg','球撞击玻璃杯后，杯子破碎并散开')}<div class="experiment-caption">${tx('18-glass-title','碎玻璃杯 · 撞击触发破碎','h3')}${tx('18-glass-copy','实体断开，碎片继续运动与接触。','p')}</div></article></div>${tx('18-takeaway','沿用布料预训练网络，无需针对断裂重新训练。','p','experiment-takeaway')}`;
  bodies[19]=`<div class="live-layout"><div class="live-demo-block"><div class="live-demo-stage" id="ballPanel"><div class="live-demo-cover ball-cover"><img src="assets/squishy-ball-reference.jpg" alt="论文 Fig.17 软球挤压形变示例"><span class="live-cover-credit">论文软球示例 · 点击进入网页交互</span><button class="demo-launch" data-demo-load="ball">开始软球交互</button></div></div><div class="demo-toolbar"><span>官方 Squishy Ball 交互</span><div><button class="demo-stop" data-demo-stop="ball" hidden>返回封面</button><button class="demo-expand" data-demo-expand="ball" hidden>放大交互</button>${link('https://ankachan.github.io/nedo-demos/#squishy-ball-heading','独立打开')}</div></div></div><div class="live-guide"><div class="eyebrow">交互方法</div><div class="demo-action"><b>拉一拉</b><p>点击 Pull，或按住 Shift 拖动</p></div><div class="demo-action"><b>改软硬</b><p>切换刚度，比较形变程度</p></div><div class="demo-action"><b>看回弹</b><p>松手后观察形状与运动恢复</p></div><div class="live-demo-fact"><b>2,068 顶点</b><span>5,863 四面体 · 当前网页示例</span></div></div></div>`;
  const trials=[
 ['布料扭转','Fig13','2,500 顶点 · 两端各转 3 圈 · 5,401 步','自交步数',[[5,'15.48','6.41','4,834','0'],[10,'21.08','9.54','4,415','0']],'两档设置下，NeDO 均未检出布料自交。'],
 ['双层服装','TwoLayers','45,411 个三角面 · 4,040 步','人体 / 层间 / 自交',[[5,'19.45','12.34','300 / 215 / 940','222 / 0 / 0'],[10,'29.25','18.11','890 / 193 / 342','197 / 0 / 0']],'NeDO 未检出层间相交或自交，衣物与人体仍有相交。']];
  bodies[20]=`<div class="significance-graphic"><img src="assets/nedo-significance.webp" alt="NeDO 两层意义原图：左侧是从单次预测到神经迭代求解的范式变化；右侧是模型与训练成本，以及多硬件、计算框架和应用生态。"><a href="assets/nedo-significance.webp" target="_blank" rel="noopener noreferrer" class="significance-zoom">查看原图</a></div>`;
  bodies[25]=`<div class="trial-tabs">${trials.map(([name],i)=>`<button data-trial="${i}" aria-pressed="${!i}">0${i+1}　${name}</button>`).join('')}<span>Trial A　·　NVIDIA A40　·　每秒 300 个物理步</span></div>${trials.map(([name,file,size,hit,rows,note],i)=>`<div class="trial" ${i?'hidden':''}><div><video controls playsinline muted loop preload="metadata" poster="assets/${file}.jpg" src="assets/${file}-Style3D-Standalone.mp4" aria-label="${name}"></video><div class="trial-caption">${size}</div></div><div><table><thead><tr><th>求解器</th><th>用时 (秒)</th><th>${hit}</th></tr></thead><tbody>${rows.map(([n,a,b,x,y])=>`<tr class="trial-group"><th colspan="3">${n} 次迭代 / 步　·　节省 ${Math.round(100*(1-b/a))}% 用时</th></tr><tr><td>SolverStyle3D</td><td>${a}</td><td>${x}</td></tr><tr><td>NeDO 独立版</td><td>${b}</td><td>${y}</td></tr>`).join('')}</tbody></table><p>${note}</p></div></div>`).join('')}<div class="trial-note"><span>行业背景　${link('https://zhuanlan.zhihu.com/p/2041209740928225692','知乎访谈')}　︱　${link('https://mp.weixin.qq.com/s/GjPtyYKNNz9-fSj-J4fFhQ','微信报道')}</span>　相交按时间步计。迭代次数相同，精度未对齐。仅比较本次设置。</div>`;
  const business=[
   ['面料厂','海天材料 · HTT','近 700','种面料入库','这块布做成衣服，穿起来什么样？','每块布样都有二维码。客户先在线查看成衣效果，再决定要寄哪几块布样。','https://www.style3d.com/case-studies/htt-corporation-client-engagement/'],
   ['品牌方','丹麦户外品牌 · Eventyrsport','2–3','轮虚拟改版','先在屏幕上改，再请工厂打样','用供应商的纸样检查尺寸与合身度。品牌方估计，改版轮次减少约四至六成。','https://www.style3d.com/case-studies/eventyrsport-3d-appeal-workflow/'],
   ['代工厂','服装设计与制造 · Kashion','约 1 万','款数字设计 / 年','给不同买家看不同的款','把版型和样衣存进数字展厅，向全球 100 多家客户展示设计，买家选中后再深入沟通。','https://www.style3d.com/case-studies/kashion-turning-ai-3d-business-value/']
  ];
  const bizArt=[
  `<div class="htt-shots"><img src="assets/htt-samples.png" alt="海天材料带二维码的实物布样卡"><img hidden src="assets/htt-mobile.png" alt="海天材料手机展厅"><img hidden src="assets/htt-display.png" alt="电脑上查看面料与成衣效果"></div><figcaption class="htt-switch"><button aria-pressed="true">实物布样</button><span>→</span><button aria-pressed="false">手机展厅</button><span>→</span><button aria-pressed="false">成衣预览</button></figcaption>`,
  '<img src="assets/eventyrsport.jpg" alt="Eventyrsport 数字样衣及细节"><figcaption>Eventyrsport · 数字样衣与局部细节</figcaption>',
  '<img src="assets/kashion.jpg" alt="Kashion 同款连衣裙的不同面料效果"><figcaption>Kashion · 同款服装的不同面料效果</figcaption>'];
  bodies[21]=`<div class="f-tabs">${['凌迪科技',...business.map(c=>c[0]),'动态试穿 ▶'].map((v,i)=>`<button data-fashion="${i}" aria-pressed="${!i}">${v}</button>`).join('')}</div>
   <div class="f-panel founder"><div class="enterprise">
   <small>Style3D　/　凌迪科技</small>
   <div class="reach">3,000<span>+ 家客户</span></div>
   ${tx('comp-clients','覆盖服装品牌、面料供应商和生产制造企业，包括安踏、波司登等。','p')}
   ${tx('comp-newton','进入 NVIDIA Newton 生态','h3')}
   ${tx('comp-solver','凌迪自主研发的布料仿真求解器已集成至 Newton，并进一步支持机器人与柔性物体的交互仿真。','p')}
   <div class="enterprise-links">${link('https://m.eeo.com.cn/2026/0916/1037759.shtml','客户与市场 ↗')}${link('https://github.com/newton-physics/newton/tree/main/newton/_src/solvers/style3d','Newton 官方代码 ↗')}${link('https://www.jiemian.com/article/15482735.html','最新进展 ↗')}</div>
   </div><div class="researchers"><small>凌迪研究院　/　计算机图形学团队</small>
   <div><b>王华民</b>${tx('comp-w','凌迪首席科学家。因物理仿真研究贡献，当选国际计算机学会（ACM）杰出会员。')}</div>
   <div><b>杨垠</b>${tx('comp-y','犹他大学副教授，专攻高速仿真。获美国国家科学基金会青年教师 CAREER 奖。')}</div>
   <div><b>蒋陈凡夫</b>${tx('comp-j','加州大学洛杉矶分校人工智能与视觉计算实验室主任，共同提出防穿透的 IPC 算法。')}</div>
   <aside class="paper-note"><strong>三人共同参与的布料仿真研究</strong><br>获图形学顶会 ${link('https://yangzzzy.github.io/','SIGGRAPH 2025 最佳论文荣誉提名 ↗')}</aside>
   </div></div>
   ${business.map(([role,name,val,unit,head,desc,url],i)=>`<div class="f-panel" hidden><figure>${bizArt[i]}</figure><div><small>${name}</small><div class="f-value">${val} <span>${unit}</span></div>${tx('f-head'+i,head,'h3')}${tx('f-desc'+i,desc,'p')}${link(url,'图文来源 · Style3D 客户案例 ↗')}</div></div>`).join('')}
   <div class="f-panel" hidden><div>${video('fashioncraft.mp4','fashioncraft-poster.jpg','FashionCraft 动态试穿')}</div><div><small>NeDO 社区演示 · FashionCraft</small><h3>从二维纸样到动态试穿</h3><p>看衣服缝合后如何垂落，人物转身时，裙摆和褶皱又怎样变化。</p>${link('https://x.com/PdaU3yaeE56Xce3/status/2129689958441275834','ChamIseul Creator · 原帖 ↗')}</div></div>
`;
  bodies[22]=`<div class="split wide community-feature pasta-feature"><div class="video-block">${video('kogu-pasta.mp4','kogu-pasta-poster.jpg','kogu 浏览器面条仿真：叉起、搅动与交互')}<div class="video-label"><span>kogu · 原帖视频</span>${link('https://x.com/koguGameDev/status/2132315302142894217','查看原帖')}</div></div><div class="feature-explanation"><div class="eyebrow">面向新对象的适配</div><div class="feature-step">${tx('22-physics-title','NeDO 专用模型','b')}${tx('22-physics-copy','接入面条物理，<br>计算运动与交互。','p')}</div><div class="feature-step">${tx('22-visual-title','物理 + 材质','b')}${tx('22-visual-copy','结合半透明与细节渲染，<br>构成可操作的体验。','p')}</div><div class="feature-callout">${tx('22-realtime','PC 浏览器实时运行','strong')}<span>作者原帖报告</span></div></div></div>`;
  bodies[23]=`<div class="split wide community-feature extension-feature"><div class="video-block">${video('physskin-nedo.mp4','physskin-nedo-poster.jpg','PhysSkin 与 NeDO 式优化结合：多物体形变、接触与软体堆积')}<div class="video-label"><span>Yuanhang Lei · 研究演示</span>${link('https://zju3dv.github.io/PhysStudio/','网页交互')}</div></div><div class="feature-explanation"><div class="eyebrow">表示方法 × 求解方法</div><div class="feature-step">${tx('23-representation-title','PhysSkin','b')}${tx('23-representation-copy','从静态几何，<br>学习紧凑的形变表示。','p')}</div><div class="feature-step">${tx('23-optimizer-title','NeDO 式优化','b')}${tx('23-optimizer-copy','在形变子空间中，<br>推进物理运动。','p')}</div><div class="feature-callout">${tx('23-outlook','探索新的加速路径','strong')}<span>拓展研究 · 原视频保留比较结果</span></div></div></div>`;
  bodies[26]=`<div class="future-split"><div class="scale-goal"><div class="eyebrow">外部规模参照　/　Transolver-3</div><strong>超过 1.6 亿</strong><h3>个网格单元</h3><p>在工业级网格上预测物理量的空间分布。</p>${link('https://proceedings.mlr.press/v306/zhou26ay.html','ICML 2026 · Transolver-3 ↗')}</div><section class="fact-list"><div><b>NeDO 的研究目标</b><p>把基于物理模型的迭代求解推进到亿级网格，先从有可靠参考结果的算例开始。</p></div><div><b>规模上去，结果还可靠吗？</b><p>在更复杂的结构和载荷下，检查误差是否达标，求解能否稳定完成。</p></div><div><b>同样精度下，要花多少资源？</b><p>比较总用时、显存和多卡计算成本。</p></div></section></div><p class="scale-disclaimer">两种方法的任务不同。这里仅参考问题规模，NeDO 尚未达到该规模。</p>`;
  const prompts=[['单次等待','一个方案要算一夜，设计师只能第二天再改？'],['反复计算','只换材料或尺寸，就得把几百个方案重新算一遍？'],['实时交互','设计师改完参数，客户能否当场看到结果？'],['设备限制','车载芯片、手机或机器人，能否在本机算完？'],['结果可信度','算得快的方案误差太大，算得准的又赶不上决策？']];
  bodies[27]=`<div class="topic-layout"><div class="topics">${prompts.map(([tag,q],k)=>`<button type="button" aria-pressed="false" data-topic="${k}"><i></i><b>${tag}</b><span>${q}</span></button>`).join('')}</div><div class="talk-prompt"><div class="eyebrow">请举一个例子</div><h3>最想把哪一步<br>从多久缩到多久？</h3><p>精度至少要达到多少？<br>如果能做到，会改变哪个决定？</p></div></div>`;
  $('stage').addEventListener('click', e=>{const b=e.target.closest('[data-topic]');if(b)b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));});

  const cues22=[['怎样才算叠得好？','衣袖收进来、左右对齐，衣服能整齐地放进抽屉。应用决定什么结果值得追求。'],['下一步抓哪里？','世界模型估计不同抓法的后果，控制策略据此选动作。也可以把候选动作交给仿真复核。'],['要搭建怎样的场景？','把机械臂、桌面、衣物和材料属性放进同一个场景，输入动作，调用求解器。'],['提起这一角，整件衣服怎么动？','给定抓取动作和材料特性，NeDO 迭代计算布料的变形，配合接触处理防止布料互相穿透。'],['计算在哪里完成？','训练可以集中在服务器上。若想在机器人本机预演，还要验证算力、内存和响应时间是否够用。']];
  bodies[28]=detailTabs(['仿真的三种用途','NeDO 的位置'])+`<div class="s22" data-detail="0"><article>
<figure><h2><span>01</span>帮工程师选设计</h2><img src="assets/aircraft.jpg" alt="NASA 飞机表面压力对比，左侧原始外形，右侧优化后"><p>机翼怎样改，阻力更小？NASA 用数百次仿真比较方案，整机阻力<b>最高降低 4%</b>。</p><a target=_blank href="https://www.nas.nasa.gov/SC24/research/project03.php">NASA Ames · 整机气动优化 ↗</a></figure>
<figure><h2><span>02</span>为 AI 生成训练数据</h2><video preload="metadata" src="assets/dex-assembly.mp4" aria-label="双手机器人装配仿真" muted loop playsinline></video><p>零件换了位置，还能装好吗？研究团队从 <b>60 条人工示范</b>出发，为 9 项任务生成<b>超过 2 万条示范</b>。</p><a target=_blank href="https://dexmimicgen.github.io/">DexMimicGen · 双手操作研究 ↗</a></figure>
<figure><h2><span>03</span>帮机器人预演动作</h2><video preload="metadata" src="assets/franka-short.mp4" aria-label="NeDO 机械臂叠衣仿真" muted loop playsinline></video><p>换个抓点，衣服会叠得更齐吗？未来能否让机器人<b>先模拟几种抓法</b>，再选择下一步动作？</p><a target=_blank href="https://ankachan.github.io/Projects/NeDO/">NeDO · 叠衣仿真，动作选择为设想 ↗</a></figure>
</article>
<div class="bigline"><span>从工程师选方案到机器人选动作，物理计算要<b>算得准、算得快、用得起</b>。</span></div></div>
  <div class="s22" data-detail="1" hidden><div class=grid><div class=layers>
<button class=role22><i>01</i><b>应用</b>家庭服务、智能制造、工业设计</button>
<button class=role22><i>02</i><b>智能决策</b>世界模型、控制策略</button>
<button class=role22><i>03</i><b>仿真平台</b>Newton、MuJoCo 等</button>
<button class="role22 core"><i>04</i><b>物理求解</b><strong>NeDO　/　传统数值求解器</strong></button>
<button class=role22><i>05</i><b>计算硬件</b>CPU、GPU、边缘计算设备</button>
</div><div class=example><video preload="metadata" src="assets/franka-short.mp4" muted loop playsinline aria-label="机械臂抓取衣物的仿真实验"></video><h3 id=q22></h3><p id=a22></p></div></div>
<div class="bigline"><span><b>NeDO 的定位</b>　为不同仿真平台和行业软件提供可复用的物理求解能力。</span></div></div>`;
  bodies[29]=`<div class="final29">
  <div class="endmark">NeDO <span> /　Physical AI</span></div>
  <div class="endtext"><p>过去，物理仿真帮助人类设计产品。</p>
  <h2>未来，物理仿真还将帮助 AI 学习物理世界，<br>并参与智能设备的决策与行动。</h2>
  <p><b>NeDO</b> 希望为这一变化提供更高效、更通用、更容易部署的物理求解能力。</p></div>
  <div class="endlinks"><span>曹俊杰　·　大连理工大学</span><a href="mailto:jjcao@dlut.edu.cn">jjcao@dlut.edu.cn</a><a href="https://jjcao.github.io/" target="_blank" rel="noopener">个人主页 ↗</a></div></div>`;
  $('stage').innerHTML=data.map((item,page)=>{const id=item.id;return `<section class="slide ${id===1?'cover':id===20?'significance-slide':id===25?'bench-slide':id===2?'profile-slide':id===24?'intro-slide':''}" id="slide-${id}" data-slide="${id}" data-tone="${tones[id]||'A'}" aria-label="第 ${page+1} 页：${esc(item.title)}">${(id===1||id===29)?bodies[id]:`<div class="kicker">${esc(chapters[id])}</div>${tx(`${id}-title${id===10?'-industry':id===2?'-v12':id===12?'-v3':id===5?'-v7':[6,7,8,21].includes(id)?'-v11':''}`,esc(item.title),'h2')}${tx(`${id}-subtitle${id===10?'-industry':id===2?'-v12':id===12?'-v3':id===5?'-v7':[6,7,8,21].includes(id)?'-v11':''}`,esc(item.subtitle),'p','subtitle')}<div class="content">${bodies[id]}</div><footer class="slide-footer"><button class="source-open" data-notes="${id}">${id===2?'Scholar 数据 + 项目材料':id===16?'团队论文实验':id===8?'团队拓展 + 第三方演示':states[item.evidence]} · 备注与来源</button><span class="domain-stamp">${tones[id]?'<i></i>'+domains[tones[id]]:id===2?'Junjie Cao':'Neural Deformable Optimizer'}</span></footer>`}</section>`}).join('');
  document.querySelectorAll('[data-trial]').forEach(btn=>btn.onclick=()=>{
    document.querySelectorAll('[data-trial]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
    document.querySelectorAll('.trial').forEach((el,i)=>{el.hidden=i!==Number(btn.dataset.trial);const v=el.querySelector('video');if(el.hidden)v.pause();else if(!matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{});});
  });
  document.querySelectorAll('.htt-switch button').forEach((btn,k)=>btn.onclick=()=>{
    document.querySelectorAll('.htt-switch button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
    document.querySelectorAll('.htt-shots img').forEach((im,i)=>im.hidden=i!==k);
  });
  document.querySelectorAll('[data-fashion]').forEach((btn,k)=>btn.onclick=()=>{
    document.querySelectorAll('[data-fhead]').forEach(e=>e.hidden=+e.dataset.fhead!==k);
    document.querySelectorAll('[data-fashion]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
    document.querySelectorAll('.f-panel').forEach((el,i)=>{el.hidden=i!==k;const v=el.querySelector('video');if(v){if(el.hidden)v.pause();else if(!matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{});}});
  });
  const fashionHeads=[['一块布，能不能先看成衣再寄样？','面料厂把布样和成衣预览连起来，让客户按需挑选实物样品。'],['改一件样衣，要来回寄几次？','品牌方先在屏幕上核对版型和尺寸，把需要实物确认的问题留给打样。'],['上万款设计，怎么给不同买家看？','代工厂把款式和面料组合放进数字展厅，买家先挑款，再讨论细节。'],['从二维纸样到动态试穿','独立开发者将 NeDO 接入 FashionCraft。这个演示与前面的 Style3D 客户案例相互独立。']];
  for(const [i,sel] of ['h2','p.subtitle'].entries()){
    const base=document.querySelector('#slide-21 '+sel);
    base.dataset.fhead=0;
    fashionHeads.forEach((texts,k)=>{const x=base.cloneNode(false);x.hidden=true;x.dataset.fhead=k+1;x.dataset.edit+='-tab-'+(k+1);x.textContent=texts[i];base.after(x)})
  }
  const rows22=[...document.querySelectorAll('.role22')];
  function pick22(i){
    rows22.forEach((r,j)=>r.setAttribute('aria-pressed',String(i===j)));
    $('q22').textContent=cues22[i][0];$('a22').textContent=cues22[i][1];
  }
  rows22.forEach((r,i)=>r.onclick=()=>pick22(i));
  pick22(3);
  document.querySelectorAll('.s22 video').forEach(v=>{
    v.tabIndex=0;v.setAttribute('role','button');
    v.onclick=()=>v.paused?v.play().catch(()=>{}):v.pause();
    v.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();v.click()}};
  });
  const slides=[...document.querySelectorAll('.slide')];

  document.querySelector('#slide-12 [data-case="0"]').after(document.querySelector('#slide-12 [data-case="4"]'));
  const caseHeads={
    28:[data.find(d=>d.id===28).visible.slice(2)],
   10:[industry.visible.slice(2)],
   12:[['模拟一毫升血液，要算多少个红细胞？','血管越窄，细胞越要变形才能挤过去。要看清它们怎样通过，就要逐个计算细胞的形状和位置。'],['CT 看得见形状，支架撑开后哪里会漏？','换一个尺寸，受力和缝隙都会变。若能更快算准支架与组织的接触，就有机会多比较几种植入方案。'],['加快细胞受力计算，整场仿真能快多少？','两个团队模拟的场景和算法不同。把每项用时拆开，才能看出加速哪个环节最有用。'],['8 微米的红细胞，怎样挤过不到 1 微米的缝？','脾脏会拦下难以变形的红细胞。要算准哪些能通过，就得让细胞膜充分弯折，又不能让它穿过缝壁或自身。']],
   13:[["训练近 15 分钟，物理仿真占了多久？", "世界模型负责快速推演大量可能性，物理仿真负责提供动力学依据、生成可信数据、验证结果，以及处理那些学习模型难以可靠预测的复杂物理过程。"], ["同一步侧移，为什么预演能过，仿真却摔了？", "看橙色和蓝色的两条腿。哪怕只在一瞬间穿过彼此，机器人也可能学会一个现实中做不到的动作。"], ["怎样让机器人少绊到自己？", "MimicNow 在训练时就鼓励两腿提前错开，让世界模型少遇到难以预测的碰撞。"], ["两腿可以提前错开，抓稳草莓却要靠接触", "MimicNow 的距离惩罚（Barrier）能减少绊脚。接触不可避免时，仅靠这项惩罚无法算出接触力、摩擦和形变。"]]
  };
  for(const [id,variants] of Object.entries(caseHeads)){
    const slide=$('slide-'+id);
    for(const [index,tag,attr] of [[0,'h2','data-case-title'],[1,'p.subtitle','data-case-sub']]){
      const base=slide.querySelector(tag);
      base.setAttribute(attr,'0');
      variants.forEach((pair,k)=>{
        const node=base.cloneNode(false);
        node.hidden=true;node.setAttribute(attr,String(k+1));
        node.dataset.edit+='-detail-'+(k+1);
        node.textContent=pair[index];base.after(node);
      });
    }
  }
  const editKey='nedo-alumni-v8-20261224-edits';
  let edits={};try{edits=JSON.parse(localStorage.getItem(editKey)||'{}')}catch(e){}
  const original={};
  document.querySelectorAll('[data-edit]').forEach(el=>{original[el.dataset.edit]=el.innerHTML;if(Object.hasOwn(edits,el.dataset.edit))el.textContent=edits[el.dataset.edit]});
  let index=0, editing=false, returnFocus=null;
  const getIndex=()=>{const n=parseInt(location.hash.replace('#',''),10);return Number.isFinite(n)?Math.min(data.length-1,Math.max(0,n-1)):0};
  let toastTimer;
  function toast(message){$('toast').textContent=message;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),2800)}
  function show(i,updateHash=true){
    index=Math.max(0,Math.min(data.length-1,i));
    slides.forEach((el,n)=>{const active=n===index;el.classList.toggle('active',active);el.setAttribute('aria-hidden',String(!active));el.querySelectorAll('video').forEach(v=>{if(v.hidden||v.closest('.trial[hidden],.f-panel[hidden],[data-flight][hidden],[data-detail][hidden]'))v.pause();else if(v.closest('#humanoitPlayer')){if(!active)v.pause()}else if(active && !matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{});else v.pause()});if(!active)el.querySelectorAll('.live-demo-stage iframe').forEach(frame=>unloadDemo(frame.dataset.demo))});
    $('pageCounter').textContent=`${String(index+1).padStart(2,'0')} / ${data.length}`;
    $('currentSection').textContent=data[index].section;
    $('progress').style.width=`${(index+1)/data.length*100}%`;
    $('progress').style.background=`var(--${(tones[data[index].id]||'A').toLowerCase()})`;
    $('prevBtn').disabled=index===0;$('nextBtn').disabled=index===data.length-1;
    if(updateHash)history.replaceState(null,'',`#${index+1}`);
    document.querySelectorAll('.overview-item').forEach((b,n)=>b.classList.toggle('current',n===index));
    if($('notes').classList.contains('open'))renderNotes();
    if(matchMedia('(max-width:700px) and (orientation:portrait)').matches)window.scrollTo({top:0,behavior:'instant'});
  }
  function renderNotes(){const item=data[index];$('notesBody').innerHTML=`<div class="notes-context">${String(index+1).padStart(2,'0')} / ${data.length} · ${esc(states[item.evidence])}</div><h3>${esc(item.title)}</h3><p>${esc(item.notes)}</p><h3>原始资料</h3><ol>${item.sources.map(src=>`<li><a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.title)}</a></li>`).join('')}</ol>${item.evidence==='concept'?'<h3>画面说明</h3><p>本页为 AI 生成的应用概念图，用于讨论可能性。图中颜色与形变不代表计算结果。</p>':''}`}
  function closeOverlay(id){$(id).classList.remove('open');if(id==='media')$('tweetFrame').removeAttribute('srcdoc');if(returnFocus) returnFocus.focus();returnFocus=null}
  function openOverlay(id){document.querySelectorAll('.overlay').forEach(e=>e.classList.remove('open'));returnFocus=document.activeElement;if(id==='notes')renderNotes();$(id).classList.add('open');$(id).querySelector('.close').focus()}
  $('overviewGrid').innerHTML=data.map((x,i)=>`<button class="overview-item" data-jump="${i}" style="border-top:3px solid var(--${(tones[x.id]||'A').toLowerCase()})"><span>${String(i+1).padStart(2,'0')} · ${esc(x.section)}</span><b>${esc(x.title)}</b></button>`).join('');
  $('overviewBtn').onclick=()=>openOverlay('overview');$('notesBtn').onclick=()=>openOverlay('notes');
  document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>closeOverlay(b.dataset.close));
  document.querySelectorAll('.overlay').forEach(el=>el.addEventListener('click',e=>{if(e.target===el)closeOverlay(el.id)}));
  document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{show(Number(b.dataset.jump));closeOverlay('overview')});
  document.querySelectorAll('[data-notes]').forEach(b=>b.onclick=()=>openOverlay('notes'));
  document.querySelectorAll('.slide a[href^="https://x.com/"]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const url=a.href;const post=esc(url);$('mediaStatus').innerHTML=`通过 X 官方组件加载，能否播放取决于网络与 X。也可 <a href="${post}" target="_blank" rel="noopener noreferrer">独立打开原帖</a>。`;$('tweetFrame').srcdoc=`<!doctype html><html lang="zh"><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0;padding:0 8px;background:#fff;font:15px sans-serif}blockquote{max-width:550px;margin:10px auto}a{color:#2376df}</style></head><body><blockquote class="twitter-tweet" data-dnt="true" data-align="center"><a href="${post}">查看作者原帖</a></blockquote><script async src="https://platform.x.com/widgets.js" charset="utf-8"><\/script></body></html>`;openOverlay('media')}));
  // Humanoit: playback must start from a user gesture (otherwise browsers block unmuted autoplay).
  const humanoitBox=$('humanoitPlayer');
  if(humanoitBox){
    const player=humanoitBox.querySelector('video');
    const status=$('humanoitStatus');
    const playButton=$('humanoitPlay');
    let attempted=false;
    playButton.onclick=async()=>{
      attempted=true;
      status.textContent='正在加载视频…';
      player.muted=false;
      try{player.load();await player.play();status.textContent='播放中（可使用播放器调节声音）';}
      catch(e){status.textContent='该网络无法加载 X 视频，请使用「新窗口打开原视频」或「项目与完整视频」。';}
    };
    player.addEventListener('playing',()=>{status.textContent='播放中（有声音）';humanoitBox.classList.add('is-playing')});
    player.addEventListener('error',()=>{status.textContent='视频服务器加载失败：可点击「新窗口打开原视频」。';humanoitBox.classList.remove('is-playing')});
    player.addEventListener('pause',()=>{humanoitBox.classList.remove('is-playing')});
    player.addEventListener('ended',()=>{status.textContent='播放结束，可重新播放';humanoitBox.classList.remove('is-playing')});
  }
  $('prevBtn').onclick=()=>show(index-1);$('nextBtn').onclick=()=>show(index+1);
  $('printBtn').onclick=()=>window.print();
  async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else toast('当前浏览器不支持全屏，可横屏浏览。')}catch(e){toast('当前浏览器未允许全屏。')}}
  $('fullscreenBtn').onclick=full;
  function toggleEdit(){editing=!editing;document.body.classList.toggle('editing',editing);$('editBtn').classList.toggle('is-on',editing);$('editBtn').textContent=editing?'完成编辑':'编辑';document.querySelectorAll('[data-edit]').forEach(el=>{if(editing){el.contentEditable='true';el.spellcheck=false}else el.removeAttribute('contenteditable')});if(editing)toast('点击虚线内的文字即可改稿，修改保存在此浏览器。')}
  $('editBtn').onclick=toggleEdit;
  $('stage').addEventListener('input',e=>{const el=e.target.closest('[data-edit]');if(!el)return;edits[el.dataset.edit]=el.innerText;try{localStorage.setItem(editKey,JSON.stringify(edits))}catch(err){toast('浏览器未允许保存，请导出改稿。')}});
  $('stage').addEventListener('paste',e=>{if(!editing||!e.target.closest('[data-edit]'))return;e.preventDefault();const text=e.clipboardData.getData('text/plain');document.execCommand('insertText',false,text)});
  $('exportEdits').onclick=()=>{const file={title:'NeDO｜当物理世界可以被实时计算',format:'NeDO web deck text edits v1',savedAt:new Date().toISOString(),edits};const blob=new Blob([JSON.stringify(file,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='NeDO_网页演示稿_改稿.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('已导出当前改稿，可交回继续合并。')};
  $('resetEdits').onclick=()=>{if(!confirm('还原此浏览器中对演示稿的文字修改？'))return;edits={};try{localStorage.removeItem(editKey)}catch(e){}document.querySelectorAll('[data-edit]').forEach(el=>el.innerHTML=original[el.dataset.edit]);toast('已还原初稿文字。')};
  const demoConfig={ball:{panel:'ballPanel',url:'https://ankachan.github.io/nedo-demos/#squishy-ball-heading',title:'NeDO 官方软球交互'},rigid:{panel:'rigidPanel',url:'https://ankachan.github.io/nedo-demos/#rigid',title:'NeDO 官方刚体与关节交互'}};
  function unloadDemo(key){const c=demoConfig[key];if(!c)return;const panel=$(c.panel);panel.querySelector('iframe')?.remove();const cover=panel.querySelector('.live-demo-cover');cover.hidden=false;const clip=cover.querySelector('video');if(clip){if(panel.closest('.slide').classList.contains('active')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)clip.play().catch(()=>{});else clip.pause()}document.querySelector(`[data-demo-load="${key}"]`).hidden=false;panel.closest('.live-layout').classList.remove('demo-expanded');document.querySelector(`[data-demo-stop="${key}"]`).hidden=true;const expand=document.querySelector(`[data-demo-expand="${key}"]`);expand.hidden=true;expand.textContent='放大交互';}
  document.querySelectorAll('[data-demo-load]').forEach(button=>button.onclick=()=>{const key=button.dataset.demoLoad;Object.keys(demoConfig).forEach(unloadDemo);const c=demoConfig[key],panel=$(c.panel),frame=document.createElement('iframe');frame.src=c.url;frame.title=c.title;frame.dataset.demo=key;frame.allow='fullscreen';const cover=panel.querySelector('.live-demo-cover');cover.querySelector('video')?.pause();cover.hidden=true;button.hidden=true;panel.append(frame);document.querySelector(`[data-demo-stop="${key}"]`).hidden=false;document.querySelector(`[data-demo-expand="${key}"]`).hidden=false;});
  document.querySelectorAll('[data-demo-stop]').forEach(button=>button.onclick=()=>unloadDemo(button.dataset.demoStop));
  document.querySelectorAll('[data-demo-expand]').forEach(button=>button.onclick=()=>{const panel=$(demoConfig[button.dataset.demoExpand].panel);const expanded=panel.closest('.live-layout').classList.toggle('demo-expanded');button.textContent=expanded?'收起交互':'放大交互';});
  document.addEventListener('keydown',e=>{
    const open=document.querySelector('.overlay.open');
    if(e.key==='Escape'){if(open)closeOverlay(open.id);else if(editing)toggleEdit();return}
    if(open){if(e.key==='Tab'){const f=[...open.querySelectorAll('button,a,[tabindex]')].filter(x=>!x.disabled);const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){last.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault()}}return}
    if(e.target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.altKey||e.metaKey)return;
    if(e.key===' '&&e.target.closest('button,a'))return;
    if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){if(e.key===' '&&e.target.tagName==='BUTTON')return;e.preventDefault();show(index+1)}
    else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();show(index-1)}
    else if(e.key==='Home')show(0);else if(e.key==='End')show(data.length-1);
    else if(e.key.toLowerCase()==='n')openOverlay('notes');else if(e.key.toLowerCase()==='t')openOverlay('overview');else if(e.key.toLowerCase()==='f')full();else if(e.key.toLowerCase()==='e')toggleEdit();
  });
  function showLinkedSlide(){
    show(getIndex(),false);
    if(location.hash==='#21-contact')document.querySelector('#slide-13 [data-case="4"]').click();
    else if(location.hash==='#21')document.querySelector('#slide-13 [data-case="0"]').click();
  }
  window.addEventListener('hashchange',showLinkedSlide);
  window.addEventListener('beforeprint',()=>document.querySelectorAll('video').forEach(v=>v.pause()));
  window.addEventListener('afterprint',()=>show(index));
  showLinkedSlide();
})();

