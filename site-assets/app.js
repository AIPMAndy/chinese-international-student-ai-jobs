(function(){
  'use strict';
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
  const base=document.body.dataset.base||'';
  const english=()=>document.querySelector('.reading-tools')?.lang==='en';
  const menu=$('#menu-toggle'),nav=$('#nav-links');
  if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'收起':'目录';});}
  const temporaryState=new Map();
  const storage={get(k){try{return localStorage.getItem(k)??temporaryState.get(k)??null;}catch(e){return temporaryState.get(k)??null;}},set(k,v){temporaryState.set(k,v);try{localStorage.setItem(k,v);return true;}catch(e){return false;}}};
  const readButton=$('#mark-read');
  if(readButton){const key='ai-jobs-read:'+readButton.dataset.chapter;const update=()=>{const done=storage.get(key)==='1';readButton.textContent=done?'已读 · 取消标记':'标记已读';readButton.setAttribute('aria-pressed',String(done));};update();readButton.addEventListener('click',()=>{const done=storage.get(key)==='1';if(storage.set(key,done?'0':'1'))update();else{readButton.textContent=done?'标记已读':'本次已读（浏览器未保存）';readButton.setAttribute('aria-pressed',String(!done));}});}
  $$('[data-read-status]').forEach(el=>{if(storage.get('ai-jobs-read:'+el.dataset.readStatus)==='1')el.textContent='已读';});
  $$('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(button.dataset.copy);button.textContent=document.documentElement.lang==='en'?'Copied':'已复制';}catch(e){button.textContent=document.documentElement.lang==='en'?'Select and copy AIPMAndy':'请长按复制 AIPMAndy';}}));
  function filterCards(kind){
    const cards=$$('.'+kind+'-card');
    if(!cards.length)return;
    const q=$('#filter-query'),country=$('#filter-region'),route=$('#filter-route');
    const check=$('#filter-verified'),count=$('#filter-count'),empty=$('#filter-empty'),reset=$('#filter-reset');
    const exportButton=kind==='job'?$('#filter-export'):null;
    const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    if(kind==='job'){
      cards.forEach(card=>{
        const match=(card.dataset.jobDeadline||'').match(/20\d{2}-\d{2}-\d{2}/);
        const warning=card.querySelector('.deadline-audit');
        if(match&&match[0]<today&&warning){
          warning.textContent='资料标注的截止日 '+match[0]+' 已过。请重新阅读雇主原文核对，不能据此断定岗位关闭。';
          warning.hidden=false;
        }
      });
    }
    const description=$('#filter-export-note');
    const originalDescription=description?.textContent;
    const originalEmpty=empty?.textContent;
    if(count && q)q.setAttribute('aria-describedby','filter-count');
    function run(){
      const needle=(q?q.value:'').trim().toLocaleLowerCase();
      let n=0;
      cards.forEach(card=>{
        const show=(!needle||card.dataset.search.toLocaleLowerCase().includes(needle))&&
          (!country||!country.value||card.dataset.region===country.value)&&
          (!route||!route.value||card.dataset.route===route.value)&&
          (!check||!check.checked||card.dataset.verified==='yes');
        card.hidden=!show;
        if(show)n++;
      });
      const en=english();
      if(count){
        count.lang=en?'en':'zh-CN';
        count.textContent=en?n+' of '+cards.length+(kind==='job'?' job records':' locations'):
          '显示 '+n+' / '+cards.length+' 条'+(kind==='job'?'岗位研究记录':'地区资格记录');
      }
      if(empty){
        empty.lang=en?'en':'zh-CN';
        empty.hidden=n!==0;
        empty.textContent=en?'No matches. Try a shorter search or clear the filters.':originalEmpty;
      }
      if(description){
        description.hidden=n===0;
        description.lang=en?'en':'zh-CN';
        description.textContent=en?'Your TXT file contains the matching records, source links and original review dates. Check the listing for current deadlines and requirements. The export stays on this device.':originalDescription;
      }
      if(exportButton)exportButton.disabled=n===0;
      if(reset)reset.disabled=!(Boolean(needle)||(country&&country.value)||(route&&route.value)||(check&&check.checked));
    }
    document.addEventListener('reading-language',run);
    [q,country,route,check].filter(Boolean).forEach(el=>el.addEventListener(el.tagName==='INPUT'&&el.type!=='checkbox'?'input':'change',run));
    if(reset)reset.addEventListener('click',()=>{
      if(q)q.value='';
      if(country)country.value='';
      if(route)route.value='';
      if(check)check.checked=false;
      run();
      if(q)q.focus();
    });
    if(exportButton)exportButton.addEventListener('click',()=>{
      const visible=cards.filter(card=>!card.hidden);
      if(!visible.length)return;
      const plain=value=>String(value||'未说明').replace(/[\r\n\t]+/g,' ').trim();
      const lines=[
        'AI 岗位研究 · 待核验清单（仅供个人求职研究）',
        '导出日期（北京时间）：'+today,
        '当前筛选：'+visible.length+' / '+cards.length+' 条',
        '重要：此表是历史岗位研究，不代表岗位仍开放。截止日已过不等于雇主确认关闭；身份、签证支持和实际申请条件须逐条以原文为准。',
        ''
      ];
      visible.forEach((card,index)=>{
        const match=(card.dataset.jobDeadline||'').match(/20\d{2}-\d{2}-\d{2}/);
        const past=Boolean(match&&match[0]<today);
        lines.push(
          (index+1)+'. '+plain(card.dataset.jobId)+' · '+plain(card.querySelector('h2')?.textContent),
          '公司/级别：'+plain(card.querySelector('.job-company')?.textContent),
          '地区/路线：'+plain(card.dataset.region)+' / '+plain(card.dataset.route),
          '资料状态：'+(card.dataset.verified==='yes'?'历史官方详情可读':'仅索引可读，必须进一步核实'),
          '资料标注截止：'+plain(card.dataset.jobDeadline)+(past?'【原记载日期已过，须复查】':''),
          '历史核验日：'+plain(card.dataset.jobChecked),
          '雇主原文：'+plain(card.dataset.jobUrl),
          '行动：先查是否仍接受申请、毕业窗口与身份许可，再准备能力和项目证据。',
          ''
        );
      });
      lines.push('作者：AI酋长Andy · 星觉科技','微信：AIPMAndy','个人官网：https://metaver.vip/','公司官网：https://www.a6no1.cn/','咨询与陪跑：https://metaver.vip/services','本清单未上传任何浏览器输入。');
      const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\n')+'\n'],{type:'text/plain;charset=utf-8'}));
      const a=document.createElement('a');
      a.href=url;a.download='AI岗位研究核验清单-'+today+'.txt';document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),5000);
    });
    run();
  }
  filterCards('job');filterCards('region');
  const wizard=$('#route-wizard');
  if(wizard){const result=$('#wizard-result');
    // Editing any answer invalidates the previous recommendation immediately.
    const invalidate=()=>{
      if(result.hidden)return;
      result.textContent='回答已修改。请重新生成下一步行动；之前的判断已失效。';
    };
    wizard.addEventListener('input',invalidate);
    wizard.addEventListener('change',invalidate);
    wizard.addEventListener('submit',event=>{event.preventDefault();const v=Object.fromEntries(new FormData(wizard).entries());let title='',reason='',actions=[],link='read/docs-02-gap-and-learning.html';if(v.programming==='none'){title='先建立编程证据，再选技术主线';reason='目前的信息不足以支持直接申请需要独立编码的 AI 技术岗位。先完成一个可自行修改、调试并解释的基础项目，再重新判断。';actions=['独立读取 JSON/CSV、编写函数，并解释报错。','运行第一个教学样例，改一条输入，找到对应输出。','把“照步骤运行”和“自己实现”分开记录。'];}else if(v.programming==='basic'){title='先补一段完整的工程链路';reason='会课程代码是起点。下一步要证明你能从输入、处理到测试独立完成一个小任务。暂不把研究或工程岗位的硬门槛当作已满足。';actions=['选一个目标 JD，列出三项必需能力及对应证据。','补 Python 调试、数据结构和测试；完成样例二的输入校验。','能不用提示解释一次失败后，再决定算法、工程或应用主线。'];}else if(v.preference==='research'&&v.math==='strong'&&v.research==='independent'){title='优先研究算法 / 机器学习路线';reason='你提供的基础允许开始逐 JD 对照研究或应用机器学习要求。研究型岗位还必须核对具体学历、研究方向和个人贡献；自查结果不表示通过招聘门槛。';actions=['把一项研究写成问题、基线、方法、实验、失败与限制。','按目标方向补对照与消融，证明结果不是数据泄漏。','逐岗位核对论文、学位、毕业时间与专业要求。'];link='read/docs-01-role-map.html';}else if(v.math==='strong'&&(v.preference==='research'||v.preference==='models')){title='优先研究应用机器学习路线';reason='编程与数学基础可用于建模和实验准备。没有独立研究证据时，先证明数据、基线、验证和误差分析，不把调用模型写成研究创新。';actions=['完成样例一，解释训练/验证/测试为何分开。','添加一个可比较基线和一次单变量实验。','把数据来源、个人贡献和测试集限制写进项目卡。'];link='read/docs-01-role-map.html';}else if(v.preference==='systems'){title='优先研究 AI 工程路线';reason='把现有编码能力用于模型服务、数据接口与系统可靠性。训练基础设施、GPU 或编译方向仍需要额外专项能力，不能由此直接推定适配。';actions=['完成样例二：正常请求、错误请求、版本与健康检查。','分别记录模型质量和服务延迟，说明硬件与请求条件。','准备一次回滚、超时和并发资源问题的讲解。'];link='projects.html#service';}else{title='优先研究 AI 应用工程路线';reason='先证明你能把检索或模型能力接入任务，并对效果与失败负责。应用工程仍要求独立开发、调试与评测能力。';actions=['完成样例三，分别看检索命中、最终结果和拒答。','加入一个原有样例没有覆盖的问题，保留失败分析。','能解释什么时候用确定性代码、检索或模型，以及权限边界。'];link='projects.html#retrieval';}
  let eligibility='';if(v.eligibility==='unknown'){eligibility='<div class="notice"><strong>第一步：先确认工作资格。</strong><p>当前身份、未来支持、工作地点或毕业窗口仍不明确。先把岗位标为“先确认”，不要把下面的学习方向当作可投结论。</p><a href="'+base+'regions.html">查看地区核验表</a></div>';}else if(v.eligibility==='blocked'){eligibility='<div class="notice"><strong>本轮先排除该岗位的资格障碍。</strong><p>已有明确不符合条件的事项。下面只提供学习方向；选择其他合格职位或取得书面确认后，再进入投递。</p><a href="'+base+'jobs.html">重新筛选岗位</a></div>';}else{eligibility='<p class="small-muted">你已自报完成资格核查。投递当天仍需复查原始 JD 与许可有效期。</p>';}
  result.innerHTML=eligibility+'<p class="eyebrow">下一步学习判断</p><h2>'+title+'</h2><p>'+reason+'</p><ul>'+actions.map(a=>'<li>'+a+'</li>').join('')+'</ul><a class="button secondary" href="'+base+link+'">开始补证据</a><p class="small-muted">这是规则化自查，不计算录用概率，不替代雇主资格审查。回答只在当前浏览器计算，不上传。</p>';result.hidden=false;result.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});});}
  const searchForm=$('#site-search');
  if(searchForm){const input=$('#search-query'),results=$('#search-results'),count=$('#search-count');
    // The index is a local file. An unavailable index must not look like an empty search.
    let retrying=false;
    function indexUnavailable(){
      if(Array.isArray(window.AI_JOBS_SEARCH) && window.AI_JOBS_SEARCH.length) return false;
      const english=document.querySelector(".reading-tools")?.lang==="en";
      results.replaceChildren();
      results.setAttribute('aria-busy',String(retrying));
      count.textContent=retrying
        ? (english?'Loading the search index…':'正在加载搜索索引…')
        : (english?'Search is unavailable. Retry or open the guide from the navigation menu.':'搜索索引未能加载。请重试，或直接从目录阅读。');
      if(retrying) return true;
      const again=document.createElement('button');
      again.type='button';again.dataset.retry='';
      again.textContent=english?'Retry search':'重新加载搜索';
      again.addEventListener('click',()=>{
        if(retrying)return;
        retrying=true;
        input.focus({preventScroll:true});
        indexUnavailable();
        const script=document.createElement('script');
        const finish=()=>{
          retrying=false;
          script.remove();
          results.setAttribute('aria-busy','false');
          search();
        };
        script.src='data/search-index.js';
        script.onload=finish;
        script.onerror=finish;
        document.head.append(script);
      });
      results.append(again);
      return true;
    }
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));function search(){
      const en=english();
      count.lang=en?'en':'zh-CN';
      if(indexUnavailable())return;
      const data=window.AI_JOBS_SEARCH;
      const query=input.value.trim();
      if(!query){
        const tip=document.createElement('p');
        tip.className='small-muted';tip.lang=count.lang;
        tip.textContent=en?'Try Python, macro F1 or 加拿大 (Canada). The results link to Chinese source material.':'输入岗位名、技术词、国家或具体问题，如“工作资格”“macro F1”“加拿大”。';
        results.replaceChildren(tip);count.textContent='';return;
      }
      const terms=query.toLocaleLowerCase().split(/\s+/).filter(Boolean);const ranked=data.map(d=>{const hay=(d.title+' '+d.text).toLocaleLowerCase();const ok=terms.every(t=>hay.includes(t));return {d,score:ok?terms.reduce((n,t)=>n+(d.title.toLocaleLowerCase().includes(t)?10:1),0):0};}).filter(x=>x.score).sort((a,b)=>b.score-a.score);count.textContent=en?ranked.length+' matching documents':'找到 '+ranked.length+' 篇相关内容';results.innerHTML=ranked.slice(0,40).map(({d})=>{const pos=d.text.toLocaleLowerCase().indexOf(terms[0]);const start=Math.max(0,pos-45);const snippet=d.text.slice(start,start+190);return '<a class="search-item" href="'+base+escape(d.url)+'"><small>'+escape(d.section)+'</small><h2>'+escape(d.title)+'</h2><p>'+(start?'…':'')+escape(snippet)+(start+190<d.text.length?'…':'')+'</p></a>';}).join('')||(en?'<div class="empty-state" lang="en">No matches. Try a shorter term or open the chapter list.</div>':'<div class="empty-state">没有找到匹配内容。试试更短的词，或从章节目录开始。</div>');}
    const params=new URLSearchParams(location.search);input.value=params.get('q')||'';search();searchForm.addEventListener('submit',e=>{e.preventDefault();search();try{history.replaceState(null,'','?q='+encodeURIComponent(input.value));}catch(err){}});input.addEventListener('input',search);
    document.addEventListener('reading-language',search);
  }
})();

// Reading companion
// Bilingual reading guide. Keep the original article, citations and downloads intact.
(() => {
  'use strict';
  const $ = (sel, scope=document) => scope.querySelector(sel);
  const all = (sel, scope=document) => Array.from(scope.querySelectorAll(sel));
  const main = $('main');
  if (!main || $('.front') || $('.reading-tools')) return;
  const records = {
  "downloads": [
    "Choose a file",
    "The PDF and editable worksheets are in Chinese. Choose the source archive for the code and original material. The checksum link lists the size and fingerprint of each file.",
    "guide.html",
    "Read online"
  ],
  "guide": [
    "AI career guide",
    "Pick a chapter or use the search box. Each chapter opens with an English task and keeps the original Chinese text below.",
    "read/docs-00-start.html",
    "Start with chapter 00"
  ],
  "jobs": [
    "Explore 18 job descriptions",
    "Search by company or skill, then filter by location and role. These dated samples show what employers asked for. Check the original posting for current availability. The TXT checklist contains Chinese notes.",
    "self-check.html",
    "Check my next step"
  ],
  "projects": [
    "Three ways to test an AI project",
    "Each example uses synthetic data. Compare the prediction, the service response and the source returned for a question. Each measures a different part of the work.",
    "read/docs-04-project-workflow.html",
    "Plan a project"
  ],
  "docs-00-start": [
    "Your first 90 minutes",
    "Choose one listing. Highlight the output the team expects, one requirement you can prove and one you still need to check. Save the original wording and date.",
    "../jobs.html",
    "Find a sample role"
  ],
  "docs-01-role-map": [
    "What AI teams hire for",
    "Read the verbs in the listing. Training a classifier, serving a model and checking retrieved answers require different kinds of evidence. Pick the closest example below.",
    "../projects.html",
    "Compare three projects"
  ],
  "docs-02-gap-and-learning": [
    "Map your skill gaps",
    "Choose the hardest required task. Rate your current evidence, define one small test and decide what a reviewer should be able to reproduce.",
    "../self-check.html",
    "Check my starting point"
  ],
  "docs-03-evidence": [
    "Show your contribution",
    "Separate team results from your own work. Include one decision you made, its alternatives and the artifact that supports it.",
    "",
    ""
  ],
  "docs-04-project-workflow": [
    "Build a testable project",
    "Start with one baseline, change one variable and save a failing example. Keep the evaluation data separate from the data used to tune the model.",
    "../projects.html#ml",
    "Inspect the classifier"
  ],
  "docs-05-portfolio-and-resume": [
    "Portfolio and résumé",
    "Give a reviewer a short route from one résumé claim to its test, data source and limitations.",
    "",
    ""
  ],
  "docs-06-technical-interviews": [
    "Technical interviews",
    "Explain a design decision out loud. Then describe the input that broke your first approach and what you measured after the fix.",
    "",
    ""
  ],
  "docs-07-region-and-eligibility": [
    "Location and eligibility",
    "Copy the location, graduation window and stated work requirements from a single posting. Keep missing details open until the employer or relevant authority confirms them.",
    "../regions.html",
    "Browse the research"
  ],
  "docs-08-targeted-applications": [
    "Targeted applications",
    "For each required skill, link to a verifiable example. Mark gaps clearly and tailor the first two lines of your application.",
    "",
    ""
  ],
  "docs-09-review-and-next-steps": [
    "Review your results",
    "Separate unanswered applications from interview outcomes. Change one part of your approach and decide what evidence would justify keeping it.",
    "",
    ""
  ],
  "research-coverage-gaps": [
    "What the research covers",
    "Use the dated notes to distinguish a missing source from an unanswered question. Mark the source you need to revisit before making a decision.",
    "../regions.html",
    "Review locations"
  ],
  "regions": [
    "Compare location requirements",
    "Choose a region or search for a term in the original Chinese notes. Compare the dates and scope of the cited sources. Flag conflicts for follow-up.",
    "read/docs-07-region-and-eligibility.html",
    "Read the eligibility guide"
  ],
  "search": [
    "Search the Chinese collection",
    "Try a company name, a technical term such as macro F1, or a Chinese phrase such as 工作资格 (work eligibility). The index includes chapters, templates and region notes.",
    "guide.html",
    "Browse chapters"
  ],
  "self-check": [
    "Which task should you practise next?",
    "Answer all five questions about one job. The result suggests practice tasks based on your answers. It cannot predict an offer or confirm eligibility.",
    "jobs.html",
    "Compare sample jobs"
  ]
};
  const labels = {
  "跳到正文": "Skip to content",
  "跳转到正文": "Skip to content",
  "主导航": "Navigation",
  "主要导航": "Navigation",
  "菜单": "Menu",
  "目录": "Menu",
  "首页": "Home",
  "个人官网": "Personal site",
  "公司官网": "Company site",
  "搜索": "Search",
  "清空筛选": "Clear filters",
  "全部类型": "All types",
  "核验来源": "Sources",
  "验证记录": "Verification notes",
  "复制微信号": "Copy WeChat ID",
  "微信 AIPMAndy": "WeChat AIPMAndy",
  "可编辑模板": "Editable templates",
  "下载 PDF ↗": "PDF ↗",
  "下载 PDF ↓": "PDF ↓",
  "下载": "Download",
  "打开章节导航": "Browse chapters",
  "章节导航": "Chapters",
  "阅读目录": "Contents",
  "复制": "Copy",
  "上一步": "Previous",
  "下一步": "Next",
  "标记已读": "Mark as read",
  "已读 · 取消标记": "Mark as unread",
  "已读": "Read",
  "下载可编辑源文件": "Download editable source",
  "搜索关键词": "Search terms",
  "快速找到当前的卡点。": "What do you need help with?",
  "搜索全部章节、地区说明、岗位研究与可编辑模板。全文索引随网站打包；下载源码并在本地启动静态服务器后，可断网搜索。": "Search chapters, regional notes, job descriptions and editable templates. To search offline, download the source files and serve the site locally.",
  "示例": "Example",
  "AI 岗位求职攻略首页": "AI career guide home",
  "AI 岗位求职指南": "AI career guide",
  "AI酋长Andy · OPEN GUIDE": "Andy · OPEN GUIDE",
  "阅读攻略": "Guide",
  "岗位库": "Jobs",
  "地区资格": "Regions",
  "项目实测": "Projects",
  "资料下载": "Downloads",
  "岗位自查": "Self-check",
  "收起": "Close",
  "搜索全部攻略与模板": "Search all guides and templates",
  "攻略章节": "Chapters",
  "完整中文攻略": "Full guide in Chinese",
  "搜索全部内容": "Search",
  "离线阅读与模板下载 →": "Downloads →",
  "可编辑模板包": "Editable templates",
  "覆盖缺口与更新队列": "Coverage gaps",
  "岗位、公司或技能": "Role, employer or skill",
  "地区、路径或条件": "Region, route or requirement",
  "国家 / 地区": "Location",
  "区域": "Region",
  "技术路线": "Role",
  "全部地区": "All locations",
  "全部区域": "All regions",
  "全部路线": "All roles",
  "算法与机器学习": "Machine learning",
  "AI 工程": "AI engineering",
  "AI 应用工程": "AI applications",
  "交叉岗位": "Hybrid roles",
  "仅官方详情可读": "Official detail pages only",
  "下载当前筛选核验清单 TXT": "Export Chinese checklist · TXT",
  "如 Python、research、毕业": "Try Python or research",
  "如英国、毕业、申请日期": "Try 英国 (UK) or 毕业 (graduation)",
  "试试：面试、工作资格、macro F1、英国": "Try Python, macro F1 or 英国 (UK)",
  "工单分类：从基线到失败分析": "Ticket classification: inspect the mistakes",
  "模型服务：把正常和错误输入都说清楚": "Model service: test valid and invalid inputs",
  "有出处的检索：命中、回答与拒答分开测": "Retrieval: measure matches, answers and abstentions",
  "下载 SOURCE ZIP ↓": "Source ZIP ↓",
  "下载 TEMPLATES ZIP ↓": "Templates ZIP ↓",
  "查看文件大小与完整 SHA-256 校验清单": "File sizes and SHA-256 checksums",
  "01 / 这条岗位的工作资格，核清了吗？": "01 / Have you checked eligibility for this role?",
  "02 / 你目前能独立完成多少编程工作？": "02 / How independently can you code?",
  "03 / 概率、线性代数与模型评估基础如何？": "03 / How well do you know the mathematics and evaluation methods?",
  "04 / 你有怎样的研究证据？": "04 / What research can you show?",
  "05 / 你更想交付哪一种工作？": "05 / What would you like to build?",
  "请选择": "Select an option",
  "未确认，或毕业/地点/支持条件有未知项": "Some conditions are still unclear",
  "已对照具体 JD 与当前身份确认": "I have checked the requirements",
  "已有明确不符合的硬条件": "I do not meet a stated requirement",
  "先选一条具体 JD。没有写明的条件不自动视为允许。": "Use one listing. Keep missing conditions open for confirmation.",
  "还不能独立写完并调试一个程序": "I need help writing and debugging",
  "能完成课程/教程，但独立项目仍需要帮助": "I can follow a tutorial but need support",
  "能独立编码、调试、测试并解释取舍": "I can code, test and explain my choices",
  "需要从基础补起": "I am learning the basics",
  "学过，能解释常见概念": "I can explain the main concepts",
  "能用于建模与实验，并解释假设和限制": "I can apply them and explain limitations",
  "暂时没有": "None yet",
  "课程实验或复现，个人贡献可说明": "Coursework or a replication study",
  "有可归属的研究问题、对照和实验贡献": "Original research with clear contributions",
  "可验证的预测、排序或推荐模型": "Prediction, ranking or recommendation",
  "新问题、新方法与研究结论": "Research questions and methods",
  "可部署、可观测的模型系统": "A deployable model service",
  "完成具体任务的 AI 应用": "An application for a specific task",
  "生成下一步行动": "Show my next step",
  "无需姓名、学校或个人证件。回答不上传。": "Your answers stay in this browser.",
  "亚洲": "Asia",
  "欧洲": "Europe",
  "北美": "North America",
  "大洋洲": "Oceania",
  "回国": "Returning to China",
  "中国大陆 / 中国香港": "Mainland China / Hong Kong",
  "中国大陆（回国）": "Mainland China",
  "中国香港": "Hong Kong",
  "英国": "United Kingdom",
  "美国": "United States",
  "荷兰": "Netherlands",
  "加拿大": "Canada",
  "德国": "Germany",
  "法国": "France",
  "新西兰": "New Zealand",
  "日本": "Japan",
  "新加坡": "Singapore",
  "澳大利亚": "Australia",
  "下一步学习判断": "Your practice route",
  "开始补证据": "Start building evidence",
  "第一步：先确认工作资格。": "Confirm eligibility first.",
  "本轮先排除该岗位的资格障碍。": "Resolve the stated requirement first.",
  "当前身份、未来支持、工作地点或毕业窗口仍不明确。先把岗位标为“先确认”，不要把下面的学习方向当作可投结论。": "At least one requirement is unclear. Ask for clarification before treating the listing as a match.",
  "已有明确不符合条件的事项。下面只提供学习方向；选择其他合格职位或取得书面确认后，再进入投递。": "You flagged a requirement you cannot meet. Review other listings or seek written clarification. Use the following suggestions for practice.",
  "重新筛选岗位": "Review other jobs",
  "查看地区核验表": "Review locations",
  "岗位资格未知：先确认。": "Check any unresolved requirement first.",
  "00｜先把目标缩到一个能验证的岗位": "00 · Your first 90 minutes",
  "01｜按实际工作区分 AI 岗位": "01 · What AI teams hire for",
  "02｜从自己的基础，走到一条可申请路线": "02 · Map your skill gaps",
  "03｜把已有经历变成可信证据": "03 · Show your contribution",
  "04｜做一个可验证的技术项目": "04 · Build a testable project",
  "05｜把项目变成 GitHub、简历与面试证据": "05 · Portfolio and résumé",
  "06｜技术面试：按岗位练，不背一份万能题库": "06 · Technical interviews",
  "07｜地区、毕业时间与雇主资格分别核查": "07 · Location and eligibility",
  "08｜定向申请：用同一套证据回答这条 JD": "08 · Targeted applications",
  "09｜用投递和面试记录，定位下一步": "09 · Review your results"
};
  const siteKey = 'chinese-international-student-ai-jobs';
  const file = location.pathname.split('/').pop().replace(/\.html$/, '');
  const note = records[file];
  const back = $('header a[href*="index.html"]');
  const base = back ? back.getAttribute('href').split('#')[0] : 'index.html';
  const target = '#main';
  const languageKey = siteKey + ':locale';
  const shared = new URLSearchParams(location.search).get('lang');
  let preference;
  try { preference = sessionStorage.getItem(languageKey+':visit') || localStorage.getItem(languageKey); } catch {}
  let english = (['en','zh'].includes(shared) ? shared : preference || (/^zh/i.test(navigator.language)?'zh':'en')) === 'en';
  function node(tag, cls, text) {
    const e=document.createElement(tag);
    if (cls) e.className=cls;
    if (text) e.textContent=text;
    return e;
  }
  const words=[], attrs=[];
  // The brand name, byline and filter text already supply the visible control names.
  for(const el of all('header a.brand[aria-label],header a.wordmark[aria-label],button#filter-reset[aria-label]')){
    if (el.textContent.trim()) el.removeAttribute('aria-label');
  }
  const edit = (n, text) => { if (n && text && n.data.trim()!==text) words.push([n,n.data,n.data.replace(n.data.trim(),()=>text)]); };
  const translated = new Map();
  const save = (n,text) => {if (n) translated.set(n,text);};
  const firstText = el => el && Array.from(el.childNodes).find(n=>n.nodeType===3 && n.data.trim());
  function collect(scope) {
    const walk = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const n=walk.currentNode, label=n.data.trim();
      if(!label || n.parentElement.closest('script,style,code,pre,.reading-tools,[data-source-text]'))continue;
      if(n.parentElement.closest('article.prose,.reading-main .prose,article.article,article.reader') &&
         !n.parentElement.closest('nav,summary,.page-tools,.mobile-contents,.mobile-chapters,.chapter-nav,.page-links,.reader-next,button,label,select,.audit-controls'))continue;
      if(Object.hasOwn(labels,label)) save(n,labels[label]);
    }
  }
  collect(document.body);
  for(const el of all('[placeholder],[aria-label],button[title],a[title]')){
    for (const key of ['aria-label','placeholder','title']) {
      const zh=el.getAttribute(key);
      if (zh && Object.hasOwn(labels,zh)) attrs.push([el,key,zh,labels[zh]]);
    }
  }
  const chapterLinks = 'aside a,.mobile-chapters a,.mobile-contents a,.chapter-nav a,.chapter-list a,.pager a,.page-links a,.chapter-pagination a,.reader-next a';
  for (const link of all(chapterLinks)){
    if(!link.hasAttribute('href') || link.origin!==location.origin)continue;
    const slug=link.pathname.split('/').pop().replace(/\.html$/, '');
    const title=records[slug]?.[0];
    if(!title)continue;
    const n=firstText($('strong',link)||link);
    if(!n)continue;
    const num=n.data.trim().match(/^\d{2}/)?.[0];
    const marker=n.data.includes('←')?'← ':'';
    save(n,marker+(num?num+' · ':'')+title+(n.data.includes('→')?' →':''));
  }
  const extra = [];
  function summary(title,action,href,cta) {
    const card=node('section','reading-task');
    card.lang='en';
    card.append(node('div','reading-title',title), node('p','',action));
    if(href && cta){
      const next=node('a','reading-next',cta+' →');
      next.setAttribute('href',href);card.append(next);
    }
    return card;
  }
  const home = node('a','reading-home');
  home.setAttribute('href',base+target);
  const tools=node('div','reading-tools');
  const bar=node('div','reading-bar');
  const language=node('button','reading-switch');
  language.type='button';
  bar.append(home,language);
  const source=node('span','reading-source','Original notes and downloadable files are in Chinese.');
  source.lang='en';
  const intro=note && !file.startsWith('stage-') && summary(...note);
  tools.append(bar);
  if(intro)tools.append(intro);
  tools.append(source);
  const parent=main;
  parent.prepend(tools);
  for (const article of all('article.prose,.reading-main .prose,.article,#reading,.prose .content')) article.lang='zh-CN';

  const tasks={
    ml:'Look at the two incorrect predictions out of twelve tickets. Compare their labels and consider which class would be most costly to miss.',
    service:'Check one accepted request and one rejected request. A passing endpoint test tells you about the service contract. You still need a separate test for model quality.',
    retrieval:'Compare the retrieved source with the expected one. Record source matches separately from the quality of an answer or the decision to abstain.'
  };
  for(const [id,text] of Object.entries(tasks)){
    const h=$('#'+id+' h2');
    if(!h) continue;
    const p=node('p','reading-task',text);
    p.lang='en';
    h.after(p);
    extra.push(on=>p.hidden=!on);
  }
  const check=$('#route-wizard');
  const result=$('#wizard-result');
  if(check && result) {
    const answers={
  "先建立编程证据，再选技术主线": [
    "Start by writing a small program",
    "Practise a complete task you can modify and explain independently.",
    "Read a CSV or JSON file and handle a missing field.",
    "Change one input in the first example and trace the output.",
    "Separate steps you followed from code you wrote yourself."
  ],
  "先补一段完整的工程链路": [
    "Finish a small project end to end",
    "Show that you can turn an input into a tested result without following a tutorial.",
    "Pick a simple task with a clear input and output.",
    "Include a failure case and explain how you handled it.",
    "Document the steps so another person can reproduce the result."
  ],
  "优先研究算法 / 机器学习路线": [
    "Explore research and machine learning",
    "Compare your research contribution with the specific requirements of each listing.",
    "Describe the question, baseline, method and limitations.",
    "Use a controlled comparison and check the data split.",
    "Verify degree, publication and graduation requirements."
  ],
  "优先研究应用机器学习路线": [
    "Explore applied machine learning",
    "Start with a measurable model comparison. Explain your data and error analysis.",
    "Run the classifier and explain the train, validation and test split.",
    "Add a comparable baseline and change one factor.",
    "Record the source, your contribution and test limitations."
  ],
  "优先研究 AI 工程路线": [
    "Explore AI engineering",
    "Use your programming experience to show how a model service behaves.",
    "Test valid and invalid inputs, version information and service health.",
    "Record quality and response time separately.",
    "Explain how to handle timeouts and unexpected load."
  ],
  "优先研究 AI 应用工程路线": [
    "Explore AI applications",
    "Connect a retrieval or model component to a specific task and measure failures.",
    "Choose questions with verifiable answers.",
    "Measure source matches separately from answer quality.",
    "Record a failure and define when to request human review."
  ]
};
    let localized=[];
    function localize(){
      if(result.hidden)return;
      localized=[];
      const heading=result.querySelector('h2');
      const answer=heading && answers[heading.textContent];
      if(answer){
        const body=heading.nextElementSibling;
        [heading,body,...result.querySelectorAll('li')].forEach((el,j)=>{
          if(el && answer[j])localized.push([el,el.textContent,answer[j]]);
        });
      }
      for(const el of result.querySelectorAll('a,.eyebrow,.notice strong,.notice p,.small-muted')){
        const text=el.textContent;
        const value=labels[text] || (el.matches('.small-muted')?(text.startsWith('你已')?'You reported checking eligibility. Recheck the current posting before applying.':'Practice guidance only. Your answers stay in this browser.'):null);
        if(value)localized.push([el,text,value]);
      }
      if(!heading && result.textContent.includes('已修改'))localized.push([result,result.textContent,'Your answers changed. Run the check again for a new recommendation.']);
      renderResult(english);
    }
    function renderResult(on){
      result.lang=on?'en':'zh-CN';
      for(const [el,zh,en] of localized)el.textContent=on?en:zh;
    }
    for(const event of ['submit','input','change'])check.addEventListener(event,localize);
    extra.push(renderResult);
  }
  for (const el of all('#mark-read,#menu-toggle')) el.addEventListener('click',()=>{
    if(english && labels[el.textContent])el.textContent=labels[el.textContent];
  });

  for(const el of all('.toc-panel summary')){
    const count=el.textContent.match(/\d+/);
    if(count)save(firstText(el),'On this page · '+count[0]+' sections');
  }
  for(const [n,text] of translated)edit(n,text);
  const show=()=>{
    tools.lang=english?'en':'zh-CN';
    home.textContent=english?'← AI Career Lab':'← 返回求职实验室';
    language.lang=english?'zh-CN':'en';
    language.textContent=english?'中文':'EN · English';
    source.hidden=!english || !source.textContent;
    if(intro)intro.hidden=!english;
    for(const [n,zh,en] of words) {
      n.data=english?en:zh;
    }
    for(const [el,key,zh,en] of attrs)el.setAttribute(key,english?en:zh);
    for(const part of extra)part(english);
    for(const el of all('header,aside,nav,.mobile-chapters,.mobile-contents,.step,.page-heading,.page-head,.chapter-list,.reading-top,.reading-tools,.mobile-cta,.reader-next,.reading-banner,form:not([method="dialog"])'))el.lang=english?'en':'zh-CN';
    for(const el of all('a[download],a[href$=".pdf"],a[href$=".zip"],a[href$=".xlsx"],a[href$=".csv"],a[href$=".md"]')){
      if(!el.href || el.origin!==location.origin || el.classList.contains('reading-next') || el.closest('header') && el.textContent.includes('PDF') && !el.hasAttribute('download')) continue;
      const hint=$('.file-language',el);
      if(hint){hint.hidden=!english;continue;}
      const ext=el.pathname.toLowerCase();
      if(!/\.(pdf|zip|xlsx|csv|md)$/.test(ext)) continue;
      const info=node('span','file-language', /resume-en\.md/.test(ext)?'English':/source|src\.zip/.test(ext)?'Code + Chinese docs':/\.zip/.test(ext)?'Includes Chinese files':'Chinese');
      info.lang='en';info.hidden=!english;
      el.append(info);
    }
    document.dispatchEvent(new Event('reading-language'));
  };
  language.addEventListener('click',()=>{
    english=!english;
    try {
      localStorage.setItem(languageKey, english?'en':'zh');
      sessionStorage.setItem(languageKey+':visit',english?'en':'zh');
    } catch {}
    if(shared){
      const url=new URL(location.href);url.searchParams.delete('lang');history.replaceState(history.state,'',url);
    }
    show();
  });
  show();
})();
