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
  let timeout;
  async function copy(value,message){
    try {
      await navigator.clipboard.writeText(value);
      const line=$('#notice-line');
      line.textContent=message;
      clearTimeout(timeout);
      timeout=setTimeout(()=>{line.textContent='';},2700);
    } catch {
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
    url.searchParams.set('via','example');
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

  // The exercise uses only the built-in demo settings. Drafts stay in the dialog.
  if (!$('#rehearsal')) return;
  const [englishTitle, englishDesc, topic, siteName] = ["Explain an AI project", "Choose an AI project, explain its evaluation and limits, then save a debrief and compare job requirements. Original chapters are in Chinese.", ["把 AI 评测写成项目经历", "How to describe an AI evaluation in a portfolio"], "chinese-international-student-ai-jobs"];
  const entry=$('#rehearsal');
  const choices=all('[data-answer]');
  const sheet=$('#coaching');
  const draft=$('#brief-question');
  const preview=$('#brief-preview');
  const goal=$('#brief-goal');
  const initialMeta=all('meta[name=description],meta[property="og:description"],meta[name="twitter:description"],meta[property="og:title"],meta[name="twitter:title"],meta[property="og:locale"]').map(el=>[el,el.content]);
  const channel=['exercise','example'].includes(params.get('via'))?'shared':params.has('utm_source')?'campaign':document.referrer?'referral':'direct';
  // Non-identifying, per-tab counts only. No network calls, raw query strings, answers or text.
  const brokenLink=channel==='shared' && Object.entries(shareState).some(([k,v])=>
    (params.get(k)||'')!==String(v??'') || params.getAll(k).length>1);
  const counted=new Set();
  function observe(kind,once=false){
    if(once && counted.has(kind))return;
    counted.add(kind);
    const detail={event:kind,site:siteName,source:channel,language:en?'en':'zh'};
    try {
      const key=siteName+':practice:'+channel+':'+kind;
      sessionStorage.setItem(key,String(1+Number(sessionStorage.getItem(key)||0)));
    }catch{}
    document.dispatchEvent(new CustomEvent('freekit:activity',{detail}));
  }
  const anchor=$('.practice-jump');
  const caseInput=$('#case-context');
  const cue=$('#case-cue');
  const promptZh='选一项查看理由，免费保存复盘。';
  let exercise, selected=-1;
  function getExercise(){
    
    const test={
      ml:[t('分类器 · 10 / 12','Classifier · 10 of 12'),
        t('面试官问，83.3% 能说明什么？','What does 83.3% tell an interviewer?'),
        t('这 12 条样例里有 2 条错分','Two of these 12 tickets were misclassified'),t('线上每 100 条约有 83 条正确','About 83 of every 100 live tickets will be right'),0,
        t('12 条是教学样本。把两条错分按类别和代价拆开，再用新数据复测，才能讨论实际效果。','These are 12 teaching examples. Break down both errors by category and cost, then test a fresh sample before predicting production performance.'),
        t('列出两条错分各自的真实类别、预测类别和后果。','List the true class, predicted class and consequence of each error.')],
      service:[t('模型服务 · 14 / 14','Model service · 14 of 14'),
        t('接口检查全过，能说模型答得准吗？','All API checks passed. Does that prove accuracy?'),
        t('可以，说明所有答案正确','Yes, all answers are correct'),t('只能说明这些接口检查通过','Only the tested API behaviors passed'),1,
        t('接口能按约定返回结果，预测仍可能错。把请求是否成功和预测是否正确分开计数。','An API can return the expected format while making a wrong prediction. Report request success separately from prediction accuracy.'),
        t('用同一条请求记录返回状态、预期标签和实际标签。','Record status, expected class and predicted class for the same request.')],
      retrieval:[t('检索问答 · 12 / 16','Retrieval · 12 of 16'),
        t('四道题没答对，先查哪一项？','Four answers failed. Where would you start?'),
        t('把四次失败都算作模型生成错误','Label all four as generation errors'),t('检查证据有没有被检索到','Check whether the right evidence was retrieved'),1,
        t('检索遗漏和拿到资料后仍答错，需要不同的修复。另列证据不足时应该拒答的样例。','Missing evidence and a wrong answer with good evidence need different fixes. Flag the cases where the system should have abstained.'),
        t('为四个失败样例标出应引用的段落和实际检索结果。','For each failed case, record the expected passage and the actual retrieval result.')]
    };
    return test[shareState.track]||test.ml;

  }
  function meta(){
    for(const [el,original] of initialMeta){
      const name=el.name||el.getAttribute('property')||'';
      el.content=!en?original:name.includes('description')?englishDesc:name.includes('locale')?'en_US':englishTitle+' · Andy';
    }
    $('#case-received').hidden=channel!=='shared'||brokenLink;
    $('#case-invalid').hidden=!brokenLink;
  }
  function renderFeedback(){
    const right=selected===exercise[4];
    const good=exercise[2+exercise[4]];
    $('#case-mark').textContent=right?t('判断正确','Correct'):t('再看一眼依据','Check the evidence');
    $('#case-why').textContent=(right?'':good+'。 ').replace('。 ',en?'. ':'。 ')+exercise[5];
    $('#case-next').textContent=exercise[6];
    $('#case-outcome').hidden=false;
    $('#case-outcome').dataset.state=right?'pass':'revise';
    cue.hidden=true;
    choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(selected===j)));
  }
  function renderTask(translateOnly=false){
    const next=getExercise();
    if(!translateOnly && exercise && JSON.stringify(next)===JSON.stringify(exercise))return;
    exercise=next;
    if(!translateOnly||!exercise)selected=-1;
    $('#case-outcome').hidden=true;
    $('#case-choices').hidden=!exercise;
    $('#case-status').textContent='';
    cue.hidden=false;
    cue.textContent=exercise?t(promptZh,'Pick an answer for an explanation and a free debrief.'):t('请先输入 0 至 999999 的金额，最多两位小数。','Enter a subtotal from 0 to 999999 with up to two decimals first.');
    caseInput.textContent=exercise?exercise[0]:t('金额待修正','Check the subtotal');
    $('#case-question').textContent=exercise?exercise[1]:t('输入有效金额后继续','Correct the amount to continue');
    if(!exercise)return;
    choices.forEach((b,j)=>{
      b.setAttribute('aria-pressed',String(selected===j));
      b.querySelector('span').textContent=exercise[2+j];
    });
    if(selected>=0)renderFeedback();
  }
  function actionURL(){
    // Never pass along an incoming query, employer name, answer or coaching note.
    if(location.protocol==='file:')return '';
    const url=new URL('./',location.href);
    for(const [key,val] of Object.entries(shareState))if(val)url.searchParams.set(key,val);
    url.searchParams.set('lang',en?'en':'zh');
    url.searchParams.set('via','exercise');
    url.hash='rehearsal';
    return url.href;
  }
  choices.forEach((button,j)=>button.addEventListener('click',()=>{
    if(!exercise)return;
    selected=j;
    renderFeedback();
    observe('exercise_completed',true);
    if(channel==='shared' && !brokenLink)observe('shared_activation',true);
    $('#review-detail').focus({preventScroll:true});
    if($('#review-detail').getBoundingClientRect().bottom>innerHeight-16)$('#review-detail').scrollIntoView({block:'center'});
  }));
  $('#save-review').addEventListener('click',()=>{
    if(!exercise||selected<0)return;
    const note=[
      t('求职练习复盘 · Andy','Career practice notes · Andy'),exercise[0],exercise[1],
      t('我的选择','My choice')+' — '+exercise[selected+2],
      t('参考判断','Suggested answer')+' — '+exercise[exercise[4]+2],
      exercise[5],t('下一步','Next step')+' — '+exercise[6],
      t('教学练习，请用自己的真实材料替换示例。','Practice example. Use your own evidence in applications.'),
      actionURL()
    ].join('\n\n');
    const blob=URL.createObjectURL(new Blob(['\ufeff',note],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=blob;a.download=siteName+'-practice.txt';
    entry.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(blob),3000);
    $('#case-status').textContent=t('已请求下载。请查看浏览器的下载记录。','Download requested. Check your browser’s downloads.');
    observe('notes_requested');
  });
  $('#send-review').addEventListener('click',async()=>{
    if(!exercise||selected<0)return;
    const url=actionURL();
    if(!url){
      $('#case-status').textContent=t('本地文件不能生成分享链接，请打开网站版练习。','Open the web version to share. Local files cannot be shared by link.');
      return;
    }
    try{
      await navigator.clipboard.writeText(url);
      $('#case-status').textContent=t('已复制练习链接，对方可独立作答。','Exercise link copied. Anyone with it can try independently.');
      observe('exercise_link_copied');
    }catch{
      const manual=$('#manual'),input=manual.querySelector('input');
      manual.querySelector('span').textContent=t('请选择下方链接并手动复制。','Select and copy this link manually.');
      input.value=url;manual.showModal();input.focus();input.select();
      observe('manual_share_shown');
    }
  });
  function invalidate(){
    preview.value='';
    $('#brief-output').hidden=true;
    $('#brief-error').textContent='';
    $('#brief-update').textContent='';
    draft.removeAttribute('aria-invalid');
  }
  $('#open-brief').addEventListener('click',()=>{
    if(!exercise||selected<0)return;
    sheet.showModal();goal.focus({preventScroll:true});observe('brief_opened');
  });
  $('#close-brief').addEventListener('click',()=>sheet.close());
  sheet.addEventListener('close',()=>{
    invalidate();
    $('#brief-form').reset();
    goal.selectedIndex=0;
    sheet.scrollTop=0;
  });
  window.addEventListener('pagehide',()=>{
    if(sheet.open)sheet.close();
    invalidate();
    $('#brief-form').reset();
  });
  draft.addEventListener('input',invalidate);
  goal.addEventListener('change',invalidate);
  $('#brief-form').addEventListener('submit',event=>{
    event.preventDefault();
    const question=draft.value.trim();
    if(!exercise||question.length<6||question.length>180){
      draft.setAttribute('aria-invalid','true');
      $('#brief-error').textContent=t('请用 6 至 180 个字符写下目标岗位和具体问题。','Enter a target role and one question in 6–180 characters.');
      draft.focus();return;
    }
    preview.value=[
      t('Andy 你好，我想了解求职陪跑。','Hi Andy, I would like to ask about career coaching.'),
      topic[en?1:0],t('练习背景','Practice context')+' — '+exercise[0],
      goal.selectedOptions[0].textContent.trim(),question
    ].join('\n');
    $('#brief-output').hidden=false;
    preview.focus();preview.scrollIntoView({block:'center'});
    observe('brief_prepared',true);
  });
  async function handoff(contact){
    const value=contact?'AIPMAndy':preview.value;
    if(!value)return;
    const status=$('#brief-update');
    try{
      await navigator.clipboard.writeText(value);
      status.textContent=contact?t('已复制微信号。','WeChat ID copied.'):t('提纲已复制，请自行发送。','Brief copied. Send it yourself when ready.');
      observe(contact?'coaching_contact_copied':'brief_copied');
    }catch{
      if(contact){
        const range=document.createRange();
        range.selectNodeContents($('#brief-contact b'));
        const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
      }else{preview.focus();preview.select();}
      status.textContent=t('无法自动复制，请长按或手动复制选中内容。','Automatic copy is unavailable. Copy the selection manually.');
    }
    status.scrollIntoView({block:'nearest'});
  }
  $('#copy-brief').addEventListener('click',()=>handoff(false));
  $('#brief-contact').addEventListener('click',()=>handoff(true));
  $('.brief-reach a').addEventListener('click',()=>observe('coaching_info_requested'));
  for(const name of ['click','input','change']){
    $('.front').addEventListener(name,e=>{
      if(e.target.closest('[data-pick],[data-background],input,select,[data-amount],#reset-rate,#build-plan')){
        queueMicrotask(()=>renderTask());
      }
    });
  }
  document.addEventListener('guide-language',()=>{meta();queueMicrotask(()=>renderTask(true));});
  anchor.addEventListener('click',()=>observe('exercise_opened',true));
  if (channel==='shared' && location.hash==='#rehearsal'){
    if(document.activeElement===document.body){
      entry.focus({preventScroll:true});
      entry.scrollIntoView({block:'start'});
    }
  }
  meta();renderTask();observe('visit',true);
  if(brokenLink)observe('invalid_share',true);

})();
