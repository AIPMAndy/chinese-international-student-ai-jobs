(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const bar = $('#deskbar'), drawer = $('.drawer'), nav = $('#deskbar nav');
  const locale = $('[data-locale]'), key = 'chinese-international-student-ai-jobs:locale';
  const params = new URLSearchParams(location.search);
  let pref;
  try { pref = sessionStorage.getItem(key+':visit') || localStorage.getItem(key); } catch {}
  let en = (['zh','en'].includes(params.get('lang')) ? params.get('lang') :
    pref || (/^zh/i.test(navigator.language) ? 'zh' : 'en')) === 'en';
  const t = (zh,english) => en ? english : zh;
  const lexicon = {
  "跳到正文": "Skip to content",
  "主导航": "Navigation",
  "菜单": "Menu",
  "本版资料覆盖": "Coverage",
  "技术主路线": "Technical tracks",
  "研究/建模 · 工程 · 应用": "Research, systems and applications",
  "真实雇主 JD 研究记录": "Job descriptions studied",
  "16 条详情可读 · 2 条待复核": "16 accessible and 2 awaiting review",
  "代表性地区资格记录": "Regional records",
  "保留访问限制与官方冲突": "Access limits and conflicts noted",
  "本地可运行技术样例": "Runnable examples",
  "已有实测报告 · 明确教学边界": "Tested with teaching data",
  "面试官会追问什么？": "What will an interviewer ask?",
  "按实际职责分流。岗位标题不能代替对 JD 的逐条判断。": "Read the responsibilities in each listing. Job titles alone can be misleading.",
  "阅读完整岗位路线图 →": "Open the role map →",
  "R1 / 技术路线": "R1 / RESEARCH",
  "算法与机器学习": "Algorithms and machine learning",
  "从数据和实验回答问题。研究岗位还要证明新的问题、方法与个人贡献。": "Answer questions with data and experiments. For research, explain the novelty and your contribution.",
  "你要拿出的证据": "What to show",
  "数据划分、基线、消融、误差分析": "Data splits, baselines, ablations and errors",
  "查看对应教学项目 →": "Open sample project →",
  "R2 / 技术路线": "R2 / SYSTEMS",
  "AI 工程": "AI engineering",
  "把模型交给其他系统使用。接口、资源、可靠性和观测都需要证据。": "Show how another system can use the model, including its interface, resource use and monitoring.",
  "输入校验、模型版本、延迟、回滚": "Input validation, model versions, latency and rollback",
  "R3 / 技术路线": "R3 / APPLICATIONS",
  "AI 应用工程": "Applied AI engineering",
  "把检索或模型能力接入具体任务。评测、引用、拒答和权限一起验收。": "Build retrieval or inference into a task and test citations, refusals and permissions.",
  "任务评测、证据引用、失败与回退": "Task evaluation, citations, failures and recovery",
  "今天就能开始。": "Start today.",
  "对照两条岗位要求。": "Compare two listings.",
  "不同学历、专业和技术基础，都从约束与证据开始。先把“可投”“先确认”和“先补能力”分开。": "Group roles into those you can pursue, those to verify and those that need more preparation.",
  "做一次岗位自查": "Check my fit",
  "写下你的真实约束": "List your constraints",
  "毕业日期、入职时间、目标地点、当前工作资格。": "Graduation, start date, location and current work eligibility.",
  "对照两条具体 JD": "Read two job descriptions",
  "分清必需条件与加分项，保留原始链接和核验日期。": "Separate required skills from preferences. Save links and review dates.",
  "把要求对应到证据": "Match each requirement to evidence",
  "课程、研究、实习、开源贡献和项目，分别写清个人职责。": "Describe your contribution to coursework, research, internships or open source.",
  "运行一个样例，解释一个失败": "Run a sample and explain a failure",
  "从输入到输出走一遍。成功运行只是开始，解释与改进才形成你的证据。": "Trace one input to its output, explain the error and propose an improvement.",
  "地区覆盖与来源边界": "Coverage and limits",
  "本版有 19 个代表性地区资格记录，覆盖北美、欧洲、亚洲、大洋洲和回国求职。非洲、南美洲不纳入。并未穷尽其余全部国家。岗位网页可读不等于仍在招，也不等于接受你的工作资格。": "19 sample records across North America, Europe, Asia, Oceania and returning to China. This is a partial index. A readable listing does not confirm hiring or eligibility.",
  "查看访问限制、日期冲突与待确认事项 →": "Check access limits, conflicting dates and open questions →",
  "可选的一对一支持": "Optional coaching",
  "卡在岗位判断、项目诊断或面试准备？": "Need help choosing a role, reviewing a project or preparing for interviews?",
  "先使用完整免费的攻略、代码和模板。需要进一步诊断，可说明目标地区、毕业时间、技术基础与具体卡点。咨询和求职陪跑不承诺录用。": "The guide, samples and templates are free. For individual feedback, include your location, graduation date, experience and question. Coaching cannot guarantee a job.",
  "微信 · 备注“留学生 AI 岗位”": "WeChat · Mention AI careers",
  "复制微信号": "Copy WeChat ID",
  "把岗位要求，变成可以验证的证据。": "Connect job requirements to evidence.",
  "作者：AI酋长Andy · 星觉科技 · 北京 · 微信号：AIPMAndy": "Andy · Beijing · WeChat AIPMAndy",
  "个人官网 metaver.vip": "Personal site · metaver.vip",
  "公司官网 a6no1.cn": "Company site · a6no1.cn",
  "咨询与陪跑": "Coaching",
  "留学生求职总攻略": "Student career guide",
  "产品岗位攻略": "Product careers",
  "商科岗位攻略": "Business careers",
  "GitHub 开源仓库": "GitHub repository",
  "版本 1.0.0 · 资料核验 2026-11-13": "Version 1.0.0 · Reviewed Nov 13, 2026",
  "免费内容完整开放 · 教学模拟明确标注": "Free guide · Simulated examples labeled",
  "独立阅读，无账号、无数据上传、无访问统计。": "No account, uploads or analytics.",
  "搜索全文": "Full-text search",
  "待补信息与核验边界": "Scope and gaps"
};
  const title = document.title;
  const texts = [], attrs = [];
  const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node = walker.currentNode, el = node.parentElement, cn = node.data.trim();
    if(!cn || el.closest('script,style,[data-source-text]')) continue;
    const value = el.dataset.en || lexicon[cn];
    if(value) texts.push([node,node.data,node.data.replace(cn,()=>value)]);
  }
  for(const el of all('[aria-label],[placeholder],[title]')){
    for(const name of ['aria-label','placeholder','title']){
      const cn = el.getAttribute(name);
      if(cn && lexicon[cn]) attrs.push([el,name,cn,lexicon[cn]]);
    }
  }
  function translate(){
    document.documentElement.lang = t('zh-CN','en');
    try { sessionStorage.setItem(key+':visit', t('zh','en')); } catch {}
    if($('.front')) document.title=t(title,'AI Career Lab · Andy');
    for(const [node,zh,english] of texts) node.data=t(zh,english);
    for(const [el,name,zh,english] of attrs) el.setAttribute(name,t(zh,english));
    locale.textContent=t('EN','中文');
    locale.lang=t('en','zh-CN');
    locale.setAttribute('aria-label',t('EN · English','中文'));
    nav.setAttribute('aria-label',t('主导航','Navigation'));
    drawer.setAttribute('aria-label',nav.classList.contains('shown')?t('关闭菜单','Close menu'):t('菜单','Menu'));
    for(const el of all('.wechat[data-id]')) el.setAttribute('aria-label',t('微信 AIPMAndy，点击复制','WeChat AIPMAndy, copy ID'));
    document.dispatchEvent(new Event('guide-language'));
  }
  function toggle(open){
    nav.classList.toggle('shown',open);
    drawer.setAttribute('aria-expanded',String(open));
    drawer.setAttribute('aria-label',open?t('关闭菜单','Close menu'):t('菜单','Menu'));
    drawer.querySelector('path').setAttribute('d',open?'M3 3L17 17M17 3L3 17':'M1 6h18M1 14h18');
  }
  // Keep the drawer and its links adjacent in the keyboard order on small screens.
  const smallScreen=matchMedia('(max-width:1080px)');
  const controls=drawer.parentElement;
  function menuPosition(){
    const inMenu=nav.contains(document.activeElement);
    if(smallScreen.matches) controls.after(nav);
    else controls.before(nav);
    toggle(false);
    if(inMenu)(smallScreen.matches ? drawer : nav.querySelector('a')).focus();
  }
  smallScreen.addEventListener('change',menuPosition);
  menuPosition();
  drawer.addEventListener('click',()=>toggle(!nav.classList.contains('shown')));
  nav.addEventListener('click',()=>toggle(false));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && nav.classList.contains('shown')){toggle(false);drawer.focus();}
  });
  for(const evt of ['focusin','pointerdown']) document.addEventListener(evt,e=>{
    if(!bar.contains(e.target)) toggle(false);
  });
  locale.addEventListener('click',()=>{
    en=!en;
    try { localStorage.setItem(key,t('zh','en')); } catch {}
    if(params.has('lang')){
      const url=new URL(location.href);
      url.searchParams.delete('lang');
      try { history.replaceState(null,'',url); } catch {}
    }
    translate();
  });
  let timeout, copyRequest=0;
  async function copy(value,message){
    const request=++copyRequest;
    const line=$('#notice-line');
    clearTimeout(timeout);
    line.textContent='';
    try {
      await navigator.clipboard.writeText(value);
      if(request!==copyRequest)return;
      line.textContent=message;
      timeout=setTimeout(()=>{line.textContent='';},2700);
    } catch {
      if(request!==copyRequest)return;
      const modal=$('#manual'), input=modal.querySelector('input');
      modal.querySelector('span').textContent=t('请长按或选中后手动复制','Select the text and copy it manually');
      input.value=value;
      modal.showModal(); input.focus(); input.select();
    }
  }
  for(const btn of all('[data-id],[data-copy="AIPMAndy"]')) btn.addEventListener('click',()=>copy('AIPMAndy',t('已复制微信号 AIPMAndy','Copied WeChat ID AIPMAndy')));
  const shareState = {};
  for(const btn of all('[data-pass]')) btn.addEventListener('click',()=>{
    const url=new URL('chinese-international-student-ai-jobs/', 'https://aipmandy.github.io/');
    for(const [k,v] of Object.entries(shareState)) if(v) url.searchParams.set(k,v);
    url.searchParams.set('lang',t('zh','en'));
    copy(url.href,t('已复制当前选择的链接','Link to this selection copied'));
  });
  translate();
    if(!$(".front")) return;
  const switches=all('[data-pick]');
  function switchTo(key){
    const active=switches.find(b=>b.dataset.pick===key)||switches[0];
    for(const b of switches) b.setAttribute('aria-pressed',String(b===active));
    for(const p of all('[data-panel]')) p.hidden=p.dataset.panel!==active.dataset.pick;
    shareState.track=active.dataset.pick;
    $('.front').dataset.current=active.dataset.pick;
  }
  for(const b of switches) b.addEventListener('click',()=>switchTo(b.dataset.pick));
  switchTo(params.get("track"));
})();
