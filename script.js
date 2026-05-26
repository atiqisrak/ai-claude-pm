/* ── Data ── */
const SKILLS = [
  /* CORE PM */
  {id:'prd-writer',name:'prd-writer',cat:'core',icon:'ph-file-text',
   copy:'Use the prd-writer skill',
   desc:'Generate comprehensive PRDs — problem statement, solution design, success metrics, requirements, and implementation details ready for engineering.',
   when:'Starting a new feature · Aligning eng/design/stakeholders · Before development kicks off · Scoping a big ask',
   author:'Industry best practice',
   tags:['PRD','requirements','specification','feature','scope','document','engineering','launch','user stories','acceptance criteria']},
  {id:'jobs-to-be-done',name:'jobs-to-be-done',cat:'core',icon:'ph-user-focus',
   copy:'Use the jobs-to-be-done skill',
   desc:'Uncover the real job customers hire your product for. Shift from "what do customers want?" to "what progress are they trying to make?"',
   when:'Understanding why customers buy · Reducing churn · Finding real competitive set · Improving positioning · Roadmap prioritization',
   author:'Clayton Christensen & Bob Moesta',
   tags:['JTBD','customer','motivation','churn','interview','hire','fire','why','discovery','interview','switch','context']},
  {id:'working-backwards',name:'working-backwards',cat:'core',icon:'ph-arrow-circle-left',
   copy:'Use the working-backwards skill',
   desc:'Start from the customer outcome and work backwards. Write the press release and FAQ before writing a line of code. Forces clarity on customer value.',
   when:'Defining a new product · Writing a customer-focused PRD · Board or investor pitch · Pre-build alignment sessions',
   author:'Amazon (Andy Jassy / Jeff Bezos)',
   tags:['working backwards','press release','PR FAQ','amazon','customer','outcome','define','narrative','announcement']},
  {id:'feature-prioritization-assistant',name:'feature-prioritization-assistant',cat:'core',icon:'ph-sort-ascending',
   copy:'Use the feature-prioritization-assistant skill',
   desc:'Calculate RICE scores, weigh Impact vs. Effort, and make data-driven roadmap decisions. Stop relying on HiPPO opinions.',
   when:'Building a roadmap · Triaging a backlog · Saying no with data · Sprint planning · Quarterly planning cycles',
   author:'Intercom (RICE) · ICE framework',
   tags:['RICE','prioritization','backlog','roadmap','scoring','impact','effort','reach','confidence','triage','HiPPO','rank']},
  {id:'okrs',name:'okrs',cat:'core',icon:'ph-target',
   copy:'Use the okrs skill',
   desc:'Set Objectives and Key Results that focus the team, create alignment, and drive measurable progress. Avoid vague "improve X" goals.',
   when:'Quarterly planning · Team alignment sessions · Setting North Star metrics · Annual strategy kickoff',
   author:'Andy Grove (Intel) · John Doerr · Christina Wodtke',
   tags:['OKR','objectives','key results','quarterly','planning','metrics','goals','alignment','focus','measure','KPI','North Star']},
  {id:'stakeholder-update-generator',name:'stakeholder-update-generator',cat:'core',icon:'ph-megaphone-simple',
   copy:'Use the stakeholder-update-generator skill',
   desc:'Generate crisp stakeholder updates and release notes — highlights, risks, decisions needed, and asks — tailored for exec or cross-functional audiences.',
   when:'Weekly/monthly status updates · Feature launch announcements · Escalating a blocker · Translating progress for leadership',
   author:'Industry best practice',
   tags:['stakeholder','update','status','communication','release','notes','exec','leadership','announcement','escalation','report']},

  /* STRATEGY */
  {id:'competitive-analysis-framework',name:'competitive-analysis-framework',cat:'strategy',icon:'ph-chart-bar',
   copy:'Use the competitive-analysis-framework skill',
   desc:'Map the competitive landscape — strengths, weaknesses, positioning, and differentiation opportunities. Build data-backed battle cards.',
   when:'Entering a new market · Repositioning · Investor/board prep · Sales battle cards · Strategic planning cycles',
   author:'Industry best practice',
   tags:['competitive','analysis','landscape','competitors','differentiation','battle card','market','SWOT','positioning','moat']},
  {id:'positioning-canvas',name:'positioning-canvas',cat:'strategy',icon:'ph-compass',
   copy:'Use the positioning-canvas skill',
   desc:'Make your product\'s value obvious to the right customers. Define competitive alternatives, unique attributes, target segment, and market category.',
   when:'Repositioning a product · Struggling with messaging · New category creation · Go-to-market strategy · Website rewrite',
   author:'April Dunford — Obviously Awesome',
   tags:['positioning','April Dunford','obviously awesome','category','differentiation','message','value','target','market','segment']},
  {id:'seven-powers',name:'seven-powers',cat:'strategy',icon:'ph-lightning',
   copy:'Use the seven-powers skill',
   desc:'Identify durable competitive advantages (scale, network effects, switching costs, counter-positioning, cornered resource, process power, branding) in your business.',
   when:'Analyzing your defensibility · Investor pitch prep · Long-term strategy · Identifying moats · Competitive threat assessment',
   author:'Hamilton Helmer — 7 Powers',
   tags:['7 powers','moat','defensibility','network effects','switching costs','scale','counter-positioning','Hamilton Helmer','competitive advantage','strategy']},
  {id:'strategic-narrative',name:'strategic-narrative',cat:'strategy',icon:'ph-story',
   copy:'Use the strategic-narrative skill',
   desc:'Craft a movement-based pitch that defines a new world customers want to live in. Go beyond feature lists to a story of change.',
   when:'Pitch deck creation · All-hands presentations · Investor meetings · Defining your "why" · Sales narrative refresh',
   author:'Andy Raskin — Strategic Narrative',
   tags:['strategic narrative','Andy Raskin','pitch','story','narrative','movement','change','why','presentation','investor','vision']},
  {id:'monetizing-innovation',name:'monetizing-innovation',cat:'strategy',icon:'ph-currency-dollar',
   copy:'Use the monetizing-innovation skill',
   desc:'Price before you build. Design pricing models around willingness to pay, choose the right value metric, and structure packaging tiers that capture maximum value.',
   when:'Launching a new product · Remodelling pricing · Subscription vs. usage choice · Freemium tier design · Value metric selection',
   author:'Madhavan Ramanujam — Simon-Kucher',
   tags:['pricing','monetization','willingness to pay','freemium','subscription','value metric','packaging','tiers','revenue','Ramanujam']},
  {id:'shape-up',name:'shape-up',cat:'strategy',icon:'ph-clock-countdown',
   copy:'Use the shape-up skill',
   desc:'Fixed-time, variable-scope delivery. Use 6-week cycles, betting tables, and circuit breakers to escape estimate-driven development and endless sprint cycles.',
   when:'Tired of Scrum · Large feature shaping · Fixing scope creep · Team delivery structure · Engineering planning',
   author:'Ryan Singer — Basecamp/37signals',
   tags:['shape up','Ryan Singer','Basecamp','37signals','6 weeks','fixed time','variable scope','betting','circuit breaker','appetite','hill chart']},
  {id:'shaping',name:'shaping',cat:'strategy',icon:'ph-pencil-ruler',
   copy:'Use the shaping skill',
   desc:'Shape raw ideas into well-bounded work before handing to engineering. Define problem, appetite, solution sketch, rabbit holes, and no-gos.',
   when:'Before sprint planning · Scoping fuzzy requests · Defining "done" · Pre-wireframe concept work · Writing Shape Up pitches',
   author:'Ryan Singer — Shape Up',
   tags:['shaping','scope','pitch','appetite','rabbit hole','sketch','boundary','define','Shape Up','solution']},
  {id:'breadboarding',name:'breadboarding',cat:'strategy',icon:'ph-circuit-board',
   copy:'Use the breadboarding skill',
   desc:'Low-fidelity concept shaping for flows and interactions — before committing to pixels. Map places, affordances, and connection lines.',
   when:'Exploring interaction ideas · Before wireframing · Communicating flows to eng · Early concept validation · UX shaping',
   author:'Ryan Singer — Shape Up',
   tags:['breadboarding','low-fi','concept','interaction','flow','wireframe','UX','shaping','affordance','sketch']},

  /* GROWTH */
  {id:'growth-loops',name:'growth-loops',cat:'growth',icon:'ph-arrow-clockwise',
   copy:'Use the growth-loops skill',
   desc:'Design self-reinforcing growth systems where output becomes input — moving beyond linear funnels to compounding loops (viral, content, paid, product).',
   when:'Growth strategy planning · Funnel fatigue · Building compounding channels · Moving off paid-only acquisition · Retention strategy',
   author:'Brian Balfour / Reforge · Elena Verna',
   tags:['growth loops','viral loop','compounding','acquisition','retention','content loop','paid loop','product loop','Reforge','Balfour','funnel']},
  {id:'product-led-growth',name:'product-led-growth',cat:'growth',icon:'ph-rocket-launch',
   copy:'Use the product-led-growth skill',
   desc:'Let the product drive acquisition, activation, and monetization. Design self-serve flows, freemium models, PQLs (Product Qualified Leads), and bottoms-up GTM.',
   when:'Designing freemium · PLG motion · Reducing sales dependency · PQL definition · Self-serve onboarding · Activation optimization',
   author:'Elena Verna · Hila Qu',
   tags:['PLG','product-led growth','freemium','PQL','self-serve','onboarding','activation','bottoms-up','GTM','virality','expansion']},
  {id:'product-led-seo',name:'product-led-seo',cat:'growth',icon:'ph-magnifying-glass-plus',
   copy:'Use the product-led-seo skill',
   desc:'Treat SEO as a product — not marketing. Build programmatic pages, evaluate organic fit for your business model, and optimize for AI search.',
   when:'Organic acquisition strategy · Programmatic SEO · AI search optimization · Content as product · Evaluating SEO investment',
   author:'Eli Schwartz — Product-Led SEO',
   tags:['SEO','product-led SEO','programmatic','organic','Eli Schwartz','content','search','AI search','acquisition','pages']},
  {id:'hierarchy-of-engagement',name:'hierarchy-of-engagement',cat:'growth',icon:'ph-chart-line-up',
   copy:'Use the hierarchy-of-engagement skill',
   desc:'Identify the core action, build accruing benefits, and create mounting loss aversion. The retention ladder from first use to habit to lock-in.',
   when:'Improving retention · Defining North Star metric · Core action identification · Engagement mechanics design · Reducing churn',
   author:'Sarah Tavel — Benchmark',
   tags:['engagement','retention','core action','North Star','habit','lock-in','accruing benefits','Sarah Tavel','DAU','MAU','stickiness']},
  {id:'hierarchy-of-marketplaces',name:'hierarchy-of-marketplaces',cat:'growth',icon:'ph-storefront',
   copy:'Use the hierarchy-of-marketplaces skill',
   desc:'Build a defensible two-sided marketplace: solve chicken-and-egg, achieve liquidity, then tip the market. Progression from focused launch to dominance.',
   when:'Marketplace launch strategy · Chicken-and-egg problem · GMV growth · Supply/demand balance · Marketplace defensibility',
   author:'Sarah Tavel — Benchmark',
   tags:['marketplace','two-sided','chicken-and-egg','liquidity','GMV','supply','demand','network effect','Sarah Tavel','tip','dominance']},
  {id:'hooked-model',name:'hooked-model',cat:'growth',icon:'ph-hook',
   copy:'Use the hooked-model skill',
   desc:'Design habit-forming products through Trigger → Action → Variable Reward → Investment loops. Build products users return to without prompting.',
   when:'Consumer product habit design · Engagement feature design · Notification strategy · Onboarding loops · Reducing churn',
   author:'Nir Eyal — Hooked',
   tags:['hooked','habit','trigger','action','variable reward','investment','Nir Eyal','behavioral','loop','retention','engagement','dopamine']},

  /* RESEARCH */
  {id:'ab-test-designer',name:'ab-test-designer',cat:'research',icon:'ph-split',
   copy:'Use the ab-test-designer skill',
   desc:'Design statistically rigorous A/B tests. Define hypotheses, select the right metric, calculate sample sizes, and set up guardrail metrics.',
   when:'Testing a new feature · Conversion rate optimization · Validating a hypothesis · Experiment planning · Pre-launch validation',
   author:'Industry best practice',
   tags:['A/B test','experiment','hypothesis','sample size','control','variant','statistical significance','conversion','CRO','split test']},
  {id:'trustworthy-experiments',name:'trustworthy-experiments',cat:'research',icon:'ph-scales',
   copy:'Use the trustworthy-experiments skill',
   desc:'Run controlled experiments you can actually trust. Avoid false positives, p-hacking, novelty effects, and survivorship bias with Kohavi\'s guardrails.',
   when:'Questioning experiment results · Experiment culture building · Avoiding bias · Large-scale testing programs · Statistical rigor',
   author:'Ronny Kohavi — Trustworthy Online Controlled Experiments',
   tags:['trustworthy experiments','Kohavi','false positive','p-hacking','novelty effect','guardrail','OEC','bias','CUPED','variance reduction']},
  {id:'pmf-survey',name:'pmf-survey',cat:'research',icon:'ph-chart-pie',
   copy:'Use the pmf-survey skill',
   desc:'Measure product-market fit quantitatively with the 40% rule. Ask "How disappointed would you be if you could no longer use this product?" and use segmentation to find your superhero users.',
   when:'Validating PMF · Deciding to scale · Identifying ideal customer profile · Repositioning · Pre-Series A prep',
   author:'Sean Ellis · Rahul Vohra (Superhuman)',
   tags:['PMF','product-market fit','40%','Sean Ellis','Rahul Vohra','Superhuman','survey','segment','ideal customer','disappointed','scale']},
  {id:'user-feedback-synthesizer',name:'user-feedback-synthesizer',cat:'research',icon:'ph-chat-dots',
   copy:'Use the user-feedback-synthesizer skill',
   desc:'Analyze collections of user feedback to surface patterns, themes, and actionable insights. Turn NPS verbatims, support tickets, and interview notes into signal.',
   when:'Quarterly voice-of-customer review · Post-launch feedback analysis · Roadmap input synthesis · NPS deep-dive · Research readout',
   author:'Industry best practice',
   tags:['feedback','synthesis','NPS','user research','patterns','themes','qualitative','support tickets','interviews','voice of customer','sentiment']},
  {id:'opportunity-solution-trees',name:'opportunity-solution-trees',cat:'research',icon:'ph-tree-structure',
   copy:'Use the opportunity-solution-trees skill',
   desc:'Map outcomes → opportunities → solutions → experiments in a connected tree. Visualize discovery to avoid solution-first thinking and test assumptions continuously.',
   when:'Discovery sprint planning · Connecting outcomes to experiments · Opportunity backlog grooming · Continuous discovery · Research framing',
   author:'Teresa Torres — Continuous Discovery Habits',
   tags:['OST','opportunity solution tree','Teresa Torres','discovery','continuous','outcome','opportunity','experiment','assumption','interview']},
  {id:'design-sprint',name:'design-sprint',cat:'research',icon:'ph-calendar-check',
   copy:'Use the design-sprint skill',
   desc:'Compress months of work into 5 focused days: Map → Sketch → Decide → Prototype → Test. Go from problem to validated prototype before committing engineering resources.',
   when:'High-stakes feature decisions · New product concepts · UX validation · De-risking before build · Team alignment on direction',
   author:'Jake Knapp — Google Ventures',
   tags:['design sprint','Jake Knapp','Google Ventures','5 days','prototype','test','validate','user testing','lightning decision jam','map sketch decide']},
  {id:'thinking-in-bets',name:'thinking-in-bets',cat:'research',icon:'ph-dice-five',
   copy:'Use the thinking-in-bets skill',
   desc:'Make explicit bets under uncertainty. Separate decision quality from outcomes, assign confidence levels, and avoid "resulting" (judging decisions by outcomes alone).',
   when:'High-stakes product decisions · Disagreements in prioritization · Strategic bets · Risk-weighted roadmap · Post-mortems',
   author:'Annie Duke — Thinking in Bets',
   tags:['thinking in bets','Annie Duke','decision','uncertainty','probability','confidence','resulting','poker','bet','risk','bias','calibration']},

  /* PEOPLE */
  {id:'radical-candor',name:'radical-candor',cat:'people',icon:'ph-heart-straight',
   copy:'Use the radical-candor skill',
   desc:'Challenge directly while caring personally. Deliver feedback that lands, have difficult conversations, and build high-performing teams without being a jerk or a pushover.',
   when:'Giving performance feedback · Difficult 1:1 conversations · Managing underperformers · Praise that actually motivates · Team culture building',
   author:'Kim Scott — Radical Candor',
   tags:['radical candor','Kim Scott','feedback','1:1','performance','candor','care','challenge','direct','obnoxious aggression','ruinous empathy','team']},
];

const COMMANDS = [
  {id:'write-prd',name:'/write-prd',icon:'ph-file-plus',
   copy:'/write-prd ',
   desc:'Comprehensive PRD workflow — problem statement, user stories, functional + technical requirements, risks, and implementation timeline.',
   chains:'prd-writer skill (3 sequential passes)',
   example:'/write-prd Smart notification system that reduces alert fatigue',
   tags:['PRD','requirements','feature','spec']},
  {id:'validate-idea',name:'/validate-idea',icon:'ph-test-tube',
   copy:'/validate-idea ',
   desc:'Fast validation before building — JTBD discovery, assumption mapping, pretotype experiments, and PMF measurement plan.',
   chains:'jobs-to-be-done + trustworthy-experiments + pmf-survey',
   example:'/validate-idea Notion template marketplace for PMs',
   tags:['validate','idea','JTBD','experiments','PMF']},
  {id:'competitive-intel',name:'/competitive-intel',icon:'ph-binoculars',
   copy:'/competitive-intel ',
   desc:'Deep competitive analysis from landscape mapping to strategic moats and positioning. Outputs battle card + differentiation strategy.',
   chains:'competitive-analysis-framework + seven-powers + positioning-canvas',
   example:'/competitive-intel Design tool market (Figma, Sketch, Adobe XD)',
   tags:['competitive','landscape','moat','positioning','battle card']},
  {id:'strategy',name:'/strategy',icon:'ph-compass',
   copy:'/strategy ',
   desc:'Build a strategic narrative — define your market movement, identify 7 Powers, and craft a pitch that resonates.',
   chains:'strategic-narrative + seven-powers + positioning-canvas',
   example:'/strategy Our AI-first project management product',
   tags:['strategy','narrative','7 powers','pitch','vision']},
  {id:'growth',name:'/growth',icon:'ph-trend-up',
   copy:'/growth ',
   desc:'Growth strategy session — design growth loops, choose PLG vs. sales-led motion, define activation funnel.',
   chains:'growth-loops + product-led-growth + hierarchy-of-engagement',
   example:'/growth B2B SaaS collaboration tool with 5K free users',
   tags:['growth','loops','PLG','activation','acquisition']},
  {id:'pricing',name:'/pricing',icon:'ph-currency-dollar',
   copy:'/pricing ',
   desc:'Pricing strategy deep-dive — willingness to pay research, value metric selection, tier packaging, and freemium vs. trial trade-offs.',
   chains:'monetizing-innovation + positioning-canvas',
   example:'/pricing Developer API tool currently free-tier only',
   tags:['pricing','willingness to pay','freemium','value metric','tiers','monetize']},
  {id:'okr-planning',name:'/okr-planning',icon:'ph-target',
   copy:'/okr-planning ',
   desc:'Structured OKR planning session — define objectives, craft measurable key results, review scoring cadence.',
   chains:'okrs skill (full planning flow)',
   example:'/okr-planning Q3 for the growth squad',
   tags:['OKR','objectives','key results','planning','quarterly']},
  {id:'plan-launch',name:'/plan-launch',icon:'ph-rocket-launch',
   copy:'/plan-launch ',
   desc:'Go-to-market launch plan — messaging, channels, success metrics, rollout phasing, and stakeholder comms.',
   chains:'working-backwards + stakeholder-update-generator',
   example:'/plan-launch Mobile app v2.0 with AI assistant feature',
   tags:['launch','GTM','go-to-market','announcement','rollout','channels']},
  {id:'discover',name:'/discover',icon:'ph-magnifying-glass',
   copy:'/discover ',
   desc:'User research and discovery session — interview guide, opportunity mapping, synthesis approach.',
   chains:'opportunity-solution-trees + jobs-to-be-done + user-feedback-synthesizer',
   example:'/discover Why enterprise customers churn after 90 days',
   tags:['discovery','research','interview','OST','opportunity','JTBD']},
];

/* ── State ── */
let currentCat = 'all';
let currentView = 'grid';
let searchQuery = '';

/* ── Render ── */
function getIconClass(cat){
  const m={core:'sc-icon-core',strategy:'sc-icon-strategy',growth:'sc-icon-growth',research:'sc-icon-research',people:'sc-icon-people',command:'sc-icon-command'};
  return m[cat]||'sc-icon-core';
}

function renderSkillCard(s, hl=''){
  const hlText=(t)=>hl?t.replace(new RegExp(`(${hl.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`,'gi'),'<span class="hl">$1</span>'):t;
  return `<div class="skill-card" data-id="${s.id}" data-cat="${s.cat}" onclick="copySkill('${s.id}')" title="Click to copy: ${s.copy}">
    <div class="sc-top">
      <div class="sc-row1">
        <div class="sc-icon ${getIconClass(s.cat)}"><i class="ph ${s.icon}"></i></div>
        <div class="sc-meta">
          <div class="sc-name">${hlText(s.name)}</div>
          <div class="sc-author">${hlText(s.author)}</div>
        </div>
        <button class="sc-copy-btn" id="copybtn-${s.id}" title="Copy command" onclick="event.stopPropagation();copySkill('${s.id}')"><i class="ph ph-copy"></i></button>
      </div>
      <div class="sc-desc">${hlText(s.desc)}</div>
      <div class="sc-when">
        <span class="sc-when-lbl">When:</span>
        <span class="sc-when-text">${hlText(s.when)}</span>
      </div>
      <div class="sc-tags">${s.tags.slice(0,4).map(t=>`<span class="sc-tag tag-${s.cat}">${hlText(t)}</span>`).join('')}</div>
    </div>
  </div>`;
}

function renderCmdCard(c, hl=''){
  const hlText=(t)=>hl?t.replace(new RegExp(`(${hl.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`,'gi'),'<span class="hl">$1</span>'):t;
  return `<div class="cmd-card" data-id="${c.id}" data-cat="command" onclick="copyCmd('${c.id}')" title="Click to copy: ${c.copy}">
    <div class="cmd-top">
      <div class="cmd-icon"><i class="ph ${c.icon}"></i></div>
      <div class="cmd-body">
        <div class="cmd-name">${hlText(c.name)}</div>
        <div class="cmd-sub">Slash command</div>
      </div>
      <button class="cmd-copy-btn" id="copybtn-cmd-${c.id}" title="Copy" onclick="event.stopPropagation();copyCmd('${c.id}')"><i class="ph ph-copy"></i></button>
    </div>
    <div class="cmd-desc">${hlText(c.desc)}</div>
    <div class="cmd-chains"><i class="ph ph-link-chain"></i> Chains: ${hlText(c.chains)}</div>
    <div class="cmd-example">${hlText(c.example)}</div>
  </div>`;
}

function renderAll(){
  const container = document.getElementById('skillsContainer');
  const q = searchQuery.toLowerCase().trim();

  let filteredSkills = SKILLS.filter(s=>{
    if(currentCat !== 'all' && currentCat !== 'command' && s.cat !== currentCat) return false;
    if(currentCat === 'command') return false;
    if(!q) return true;
    const hay = [s.name,s.cat,s.desc,s.when,s.author,...s.tags].join(' ').toLowerCase();
    return hay.includes(q);
  });

  let filteredCmds = COMMANDS.filter(c=>{
    if(currentCat !== 'all' && currentCat !== 'command') return false;
    if(!q) return true;
    const hay = [c.name,c.desc,c.chains,c.example,...c.tags].join(' ').toLowerCase();
    return hay.includes(q);
  });

  // Update search note
  const note = document.getElementById('searchNote');
  if(q){
    const total = filteredSkills.length + filteredCmds.length;
    note.style.display='block';
    note.innerHTML=`Found <strong>${total}</strong> result${total!==1?'s':''} for "<strong>${q}</strong>"`;
  } else {
    note.style.display='none';
  }

  let html = '';

  if(!q && currentCat==='all'){
    /* Grouped view */
    const catOrder=['core','strategy','growth','research','people'];
    const catMeta={
      core:{label:'Core PM',icon:'ph-file-text'},
      strategy:{label:'Strategy & Positioning',icon:'ph-target'},
      growth:{label:'Growth & Retention',icon:'ph-trend-up'},
      research:{label:'Research & Experiments',icon:'ph-flask'},
      people:{label:'People & Teams',icon:'ph-users'}
    };
    catOrder.forEach(cat=>{
      const skills = SKILLS.filter(s=>s.cat===cat);
      const m = catMeta[cat];
      html+=`<div class="section-hd"><i class="ph ${m.icon}"></i> ${m.label} <span class="section-count">${skills.length}</span></div>`;
      html+=`<div class="skill-grid ${currentView==='list'?'list-view':''}">${skills.map(s=>renderSkillCard(s,'')).join('')}</div>`;
    });
    /* Commands */
    html+=`<div class="section-hd"><i class="ph ph-terminal"></i> Slash Commands <span class="section-count">${COMMANDS.length}</span></div>`;
    html+=`<div class="cmd-grid">${COMMANDS.map(c=>renderCmdCard(c,'')).join('')}</div>`;
  } else if(currentCat==='command'){
    html+=`<div class="section-hd"><i class="ph ph-terminal"></i> Slash Commands <span class="section-count">${COMMANDS.length}</span></div>`;
    html+=`<div class="cmd-grid">${COMMANDS.map(c=>renderCmdCard(c,q)).join('')}</div>`;
  } else {
    /* Flat search / category filter */
    if(filteredSkills.length>0){
      const sectionLabel = currentCat!=='all'?currentCat.charAt(0).toUpperCase()+currentCat.slice(1)+' PM Skills':'Skills';
      html+=`<div class="skill-grid ${currentView==='list'?'list-view':''}">${filteredSkills.map(s=>renderSkillCard(s,q)).join('')}</div>`;
    }
    if(filteredCmds.length>0){
      html+=`<div class="section-hd"><i class="ph ph-terminal"></i> Commands <span class="section-count">${filteredCmds.length}</span></div>`;
      html+=`<div class="cmd-grid">${filteredCmds.map(c=>renderCmdCard(c,q)).join('')}</div>`;
    }
    if(filteredSkills.length===0 && filteredCmds.length===0){
      html+=`<div class="skill-grid"><div class="empty-state"><div class="empty-icon"><i class="ph ph-magnifying-glass"></i></div><div class="empty-title">No matches for "${q}"</div><div class="empty-sub">Try different keywords like "roadmap", "pricing", "JTBD", or "Nir Eyal"</div></div></div>`;
    }
  }

  container.innerHTML = html;

  // 3D tilt on cards
  document.querySelectorAll('.skill-card,.cmd-card').forEach(card=>{
    card.addEventListener('mousemove',e=>{
      const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5;
      const y=(e.clientY-r.top)/r.height-.5;
      card.style.transform=`translateY(-4px) scale(1.01) rotateX(${-y*4}deg) rotateY(${x*4}deg)`;
    });
    card.addEventListener('mouseleave',()=>{
      card.style.transform='';
    });
  });
}

/* ── Filter & view ── */
function filterCat(cat, el){
  currentCat=cat;
  searchQuery='';
  document.getElementById('searchInput').value='';
  document.getElementById('searchClear').classList.remove('visible');
  document.getElementById('searchNote').style.display='none';
  // Update sidebar nav
  document.querySelectorAll('.nav-item[data-cat]').forEach(n=>n.classList.toggle('active',n.getAttribute('data-cat')===cat));
  // Update filter chips
  document.querySelectorAll('.filter-chip[data-cat]').forEach(c=>c.classList.toggle('active',c.getAttribute('data-cat')===cat));
  renderAll();
  window.scrollTo({top:0,behavior:'smooth'});
  // Close sidebar on mobile
  closeSidebarMobile();
  return false;
}

function closeSidebarMobile(){
  const shell=document.getElementById('appShell');
  if(shell) shell.classList.remove('sidebar-open');
}

function setView(v){
  currentView=v;
  document.getElementById('vGrid').classList.toggle('active',v==='grid');
  document.getElementById('vList').classList.toggle('active',v==='list');
  renderAll();
}

function scrollToSection(id){
  document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});
  return false;
}

/* ── Copy ── */
function copyToClipboard(text){
  if(navigator.clipboard){return navigator.clipboard.writeText(text);}
  const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);return Promise.resolve();
}

function showToast(text){
  const tc=document.getElementById('toastContainer');
  const t=document.createElement('div');t.className='toast';
  t.innerHTML=`<i class="ph ph-check-circle"></i> Copied! <span class="toast-code">${text}</span>`;
  tc.appendChild(t);
  requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add('show')));
  setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),400);},2400);
}

function flashCopyBtn(btnId){
  const btn=document.getElementById(btnId);
  if(!btn)return;
  btn.classList.add('copied');
  btn.innerHTML='<i class="ph ph-check"></i>';
  setTimeout(()=>{btn.classList.remove('copied');btn.innerHTML='<i class="ph ph-copy"></i>';},1800);
}

function copySkill(id){
  const s=SKILLS.find(x=>x.id===id);if(!s)return;
  copyToClipboard(s.copy).then(()=>{
    showToast(s.copy);
    flashCopyBtn('copybtn-'+id);
  });
}

function copyCmd(id){
  const c=COMMANDS.find(x=>x.id===id);if(!c)return;
  copyToClipboard(c.copy).then(()=>{
    showToast(c.copy);
    flashCopyBtn('copybtn-cmd-'+id);
  });
}

/* ── Search ── */
const searchInput=document.getElementById('searchInput');
const searchClear=document.getElementById('searchClear');
let searchTimer;
searchInput.addEventListener('input',e=>{
  searchQuery=e.target.value;
  searchClear.classList.toggle('visible',searchQuery.length>0);
  clearTimeout(searchTimer);
  searchTimer=setTimeout(()=>{currentCat='all';renderAll();},180);
});
searchClear.addEventListener('click',()=>{
  searchQuery='';searchInput.value='';
  searchClear.classList.remove('visible');
  document.getElementById('searchNote').style.display='none';
  renderAll();searchInput.focus();
});
// ⌘K focus
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();searchInput.focus();searchInput.select();}
  if(e.key==='Escape'&&document.activeElement===searchInput){searchInput.blur();}
});

/* ── Sidebar ── */
const toggleBtn=document.getElementById('sidebarToggle');
const shell=document.getElementById('appShell');
toggleBtn.addEventListener('click',()=>{
  if(window.innerWidth <= 700){
    shell.classList.toggle('sidebar-open');
  } else {
    shell.classList.toggle('sidebar-collapsed');
    const icon=toggleBtn.querySelector('i');
    const c=shell.classList.contains('sidebar-collapsed');
    if(icon)icon.style.transform=c?'scaleX(-1)':'';
    localStorage.setItem('sbcol',c);
  }
});
if(localStorage.getItem('sbcol')==='true' && window.innerWidth > 700){
  shell.classList.add('sidebar-collapsed');
  const icon=toggleBtn.querySelector('i');
  if(icon)icon.style.transform='scaleX(-1)';
}

/* ── Dark mode ── */
const themeBtn=document.getElementById('themeToggle');
function applyTheme(dark){
  dark?document.documentElement.setAttribute('data-theme','dark'):document.documentElement.removeAttribute('data-theme');
  const icon=themeBtn.querySelector('i');
  if(icon)icon.className=dark?'ph ph-moon':'ph ph-sun';
}
applyTheme(localStorage.getItem('theme')==='dark');
themeBtn.addEventListener('click',()=>{
  const dark=document.documentElement.getAttribute('data-theme')!=='dark';
  applyTheme(dark);localStorage.setItem('theme',dark?'dark':'light');
});

/* ── Scroll to top FAB ── */
const fab=document.getElementById('scrollTopFab');
window.addEventListener('scroll',()=>fab.classList.toggle('visible',window.scrollY>400),{passive:true});

/* ── Parallax orbs ── */
document.addEventListener('mousemove',e=>{
  const x=e.clientX/window.innerWidth-.5;
  const y=e.clientY/window.innerHeight-.5;
  const move=(el,fx,fy)=>{el.style.transform=`translate(${x*fx}px,${y*fy}px)`;};
  const o1=document.getElementById('orb1'),o2=document.getElementById('orb2'),o3=document.getElementById('orb3'),o4=document.getElementById('orb4');
  if(o1)move(o1,-24,-18);
  if(o2)move(o2,18,24);
  if(o3)move(o3,12,-14);
  if(o4)move(o4,-16,20);
},{passive:true});

/* ── Init ── */
renderAll();
