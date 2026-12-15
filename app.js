const $=s=>document.querySelector(s), root=$('#workspace'), modal=$('dialog')
const present=location.search.includes('present')
if(present)$('nav').innerHTML=(location.search.includes('saved')?'<a href="app.html?present">Sample demo</a>':'<a href="app.html?present&saved">Use saved workspace</a>')+'<a class="outline" href="presentation.html">← Back to presentation</a>'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const skills='Excel|Tableau|Canva|SQL|Python|Power BI|Google Sheets|CRM|KIPU|Adobe Firefly|Photoshop|DaVinci Resolve|Premiere Pro|Salesforce|HubSpot|Social media|Google Analytics|Google Ads|Meta Ads|A/B testing|HTML|CSS|JavaScript|Java|C++|React|GitHub|Figma|Illustrator|InDesign|PowerPoint|Microsoft Office|Outlook|WordPress|SEO|SEM|Email marketing|Market research|Financial analysis|Business development|Communication|Presentations|Leadership|Teamwork|Project management|Data analysis|Data visualization|Copywriting|Content creation|Event planning|Customer service|Sales|Research|Accounting|Budgeting|Forecasting|Financial modeling|Bloomberg|VBA|Pivot tables|Jira|Asana|Slack|Notion|Adobe Creative Cloud|Mailchimp|TikTok|Instagram|LinkedIn Ads|Public relations|Google Workspace|AWS|Snowflake|Looker|SPSS|SAS|Funnel analysis|Collaboration|Training|Organization|Multitasking|Problem solving|Analytical skills|Attention to detail|Sales prospecting|Cold calling|Product management|SharePoint|Design thinking'.split('|')
const aliases={Organization:'organizational skills',Collaboration:'collaborate|collaborative',Training:'training materials','Problem solving':'problem-solving',PowerPoint:'power point',CRM:'customer relationship management',SQL:'mysql|postgresql|structured query language','Power BI':'powerbi','Google Analytics':'ga4',Presentations:'presentation|public speaking',Communication:'communications',Salesforce:'salesforce.com',SEO:'search engine optimization','Data analysis':'data analytics|analyze data', 'Pivot tables':'pivot table','Microsoft Office':'ms office|microsoft 365'}
const pattern=k=>new RegExp('(?:^|[^a-z0-9])(?:'+[k,...(aliases[k]||'').split('|').filter(Boolean)].map(x=>x.replaceAll('+','\\+').replaceAll('.','\\.').replaceAll(' ','\\s+')).join('|')+')(?![a-z0-9])','i')
const patterns=new Map(skills.map(k=>[k,pattern(k)]))
const scan=t=>skills.filter(k=>patterns.get(k).test(t)).filter(k=>!(k==='Sales'&&/sales prospecting/i.test(t)&&!patterns.get(k).test(t.replace(/sales prospecting/ig,'')))&&!(k==='Research'&&/market research/i.test(t)&&!patterns.get(k).test(t.replace(/market research/ig,''))))
const pieces=t=>t.split(/\n+|(?<=[.!?])\s+/).filter(s=>s.trim())
const sources=[
'https://truist.wd1.myworkdayjobs.com/en-US/Careers/job/XMLNAME-2027-Enterprise-Payments-Summer-Intern_R0121539',
'https://katchup.world/student/jobs/192689',
'https://magnanisearch.com/jobs/6667',
'https://directjobhub.com/job/market-intelligence-sales-associate-internship-at-s-p-global-1p8mu81bn']
const sample=()=>({grad:'2028-05',gpa:'3.1',profile:'Alex Morgan\nSeattle, WA | alex@example.com\nEducation\nSample University | Marketing student • Expected May 2028\nProject experience\nCampus events team | Student volunteer\n• Created presentations and graphics with Canva and Photoshop.\n• Used Excel and Tableau to track outcomes.\n• Business development experience with CRM software.\n• Built communication and research skills through class projects.\n• Teamwork, organization and collaboration on student events.',demo:true,jobs:[
['Enterprise Payments','Truist · Charlotte, NC / Atlanta, GA',`Required: Research, communication, organization and problem solving.
Bachelor’s graduation between December 2027 and May 2028. Minimum GPA of 3.2.
Must spend ten weeks in Charlotte or Atlanta.
Preferred: Excel, PowerPoint, data analysis, presentations and teamwork.`],
['Business Content Design & Production','S&P Global · Massachusetts',`Required: PowerPoint, presentations, communication and attention to detail.
Bachelor’s degree in marketing, design, business or a similar field. Graduation by June 2028.
Preferred: Experience with tools such as Excel, Photoshop, Canva, Illustrator or SharePoint.`],
['Commercial Strategy','S&P Global · New York, NY',`Required: Communication, organization, multitasking, project management and training experience.
Bachelor’s graduation from fall 2027 through spring 2028.
Additional interests: Collaboration and product management.
Program dates: June 1 to August 6, 2027.`],
['Market Intelligence Sales Associate','S&P Global · New York, NY',`Required: Collaboration, organization and multitasking in a business development setting.
Relevant bachelor’s or master’s degree by May 2028.
Must have indefinite work authorization in the job country.
Responsibilities: CRM, sales prospecting and cold calling.`]
].map(([name,company,text],source)=>({name,company,text,source,status:'Saved'}))})
const key='shortlist-work-v1'
let data=sample(),idx=0,tab=present?0:3,sim=new Set(),notice=''
if(root&&(!present||location.search.includes('saved')))try{
 const saved=JSON.parse(localStorage.getItem(key))
 if(saved?.jobs&&typeof saved.profile==='string')data=saved
 else if(present&&location.search.includes('saved'))notice='No saved workspace on this device. Showing the sample.'
}catch{notice='Storage unavailable.'}
function save(){
 if(present||data.demo)return
 try{localStorage.setItem(key,JSON.stringify(data))}catch{notice='Storage unavailable. Changes will last until refresh.'}
}
const statuses=['Saved','Applied','Interview','Offer','Rejected','Withdrawn']
const cache=new Map()
function analyze(t){
 if(cache.has(t))return cache.get(t)
 const result={};let group='Mentioned'
 for(const line of pieces(t)){
 const pref=/prefer|nice to have|a plus|bonus|desirable|optional/i.test(line)
 const req=/required|minimum|must |essential|basic qualifications/i.test(line)
 const mode=pref?'Preferred':req?'Required':/responsibilities|additional interests|about us|benefits|duties|what you.ll do/i.test(line)?'Mentioned':group
 if(/:\s*$/.test(line)||/^(?:preferred|required|minimum|basic|additional) qualifications\s*$/i.test(line))group=mode
 for(const k of scan(line))if(!result[k]||mode==='Required'||result[k].mode==='Mentioned')result[k]={line,mode}
 }
 for(const k of scan(t))if(!result[k]&&k.includes(' ')){
 const start=t.search(patterns.get(k))
 result[k]={line:t.slice(Math.max(0,start-42),start+k.length+50).trim(),mode:'Mentioned'}
 }
 if(cache.size>80)cache.clear()
 cache.set(t,result);return result
}
function stats(j){
 const terms=analyze(j.text),all=Object.keys(terms),have=analyze(data.profile)
 const hit=all.filter(k=>have[k]),missing=all.filter(k=>!have[k]),left=missing.filter(k=>!sim.has(k))
 const pct=n=>all.length?Math.round(n*100/all.length):null
 return {terms,all,hit,missing,left,pct:pct(all.length-left.length),base:pct(hit.length)}
}
const percent=n=>n===null?'—':n+'%'
const bar=n=>'<div class="bar"><i style="width:'+(n||0)+'%"></i></div>'
const button=(action,title,cls='outline')=>'<button type="button" class="'+cls+'" data-act="'+action+'">'+title+'</button>'
const toggle=k=>button('toggle:'+k,(sim.has(k)?'✓ ':'+ ')+k,'pill '+(sim.has(k)?'sim':'gap'))
const pills=a=>a.map(k=>'<span class="pill">✓ '+k+'</span>').join('')
const initials=j=>'<span class="initial '+(j.source===0?'':j.source?'sp':'other')+'">'+esc(j.company.startsWith('S&P')?'SP':j.company.slice(0,2).toUpperCase())+'</span>'
const demoSource=j=>Number.isInteger(j.source)&&sources[j.source]?'<a class="link" href="'+sources[j.source]+'" target="_blank" rel="noopener noreferrer">Posting source ↗</a>':''
function init(){
 const theme=$('.theme')
 function icon(){
 const light=document.documentElement.dataset.theme==='light'
 theme.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">'+(light?'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>')+'</svg>'
 theme.title=light?'Dark mode':'Light mode'
 }
 icon();theme.onclick=()=>{let value=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=value;try{localStorage.setItem('sl-theme',value)}catch{}icon()}
 if(!present)document.querySelectorAll('nav a')[root?1:$('.deck')?2:0].setAttribute('aria-current','page')
 if(root){render();return}
 if(!$('.hero'))return
 const art=$('.art')
 if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 $('.hero').onpointermove=e=>{art.style.setProperty('--x',(e.clientX/innerWidth-.5)*30+'px');art.style.setProperty('--y',(e.clientY/innerHeight-.5)*22+'px')}
 }
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(items=>items.forEach(i=>{if(i.isIntersecting){i.target.classList.add('in');observer.unobserve(i.target)}}));document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}
 const first=data.jobs.slice(0,2)
 $('#preview').innerHTML='<small>Sample profile / Skill coverage</small>'+first.map(j=>'<section><div class="row"><b>'+esc(j.company.split(' ·')[0])+'</b><strong>'+percent(stats(j).pct)+'</strong></div>'+bar(stats(j).pct)+'<p class="muted">'+esc(j.name)+' · '+stats(j).terms.PowerPoint.mode+'</p></section>').join('')+'<a href="app.html?present" class="link">Explore all four roles →</a>'
 $('#simulate').onclick=e=>{
 if(sim.size)sim.clear();else sim.add('PowerPoint')
 e.currentTarget.setAttribute('aria-pressed',!!sim.size)
 e.currentTarget.textContent=sim.size?'↺ Reset example':'+ Try PowerPoint'
 document.querySelectorAll('#preview section').forEach((el,i)=>{const s=stats(first[i]);el.querySelector('strong').textContent=(sim.size?percent(s.base)+' → ':'')+percent(s.pct);el.querySelector('i').style.width=s.pct+'%'})
 }
}
const sections=['Analyzer','Skill tree','Tracker','Dashboard','Resume studio','Interview','Prep sheet','Tailor resume']
const symbols=[
 'M3 7V3h4m10 0h4v4m0 10v4h-4M7 21H3v-4M3 12h18',
 'M12 6v6M5 18v-6h14v6M9 2h6v4H9zM2 18h6v4H2zm14 0h6v4h-6z',
 'M3 5h18v14H3zM9 5v14m6-14v14',
 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
 'M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h3',
 'M3 4h18v13H9l-6 4zM7 9h10m-10 4h6']
symbols.push('M6 4h12v18H6zM9 2h6v5H9zm0 11 2 2 4-5')
symbols.push('M4 3h12v7M4 3v18h12v-4M8 7h4M8 11h3m0 7 1-4 7-7 3 3-7 7z')
const glyph=i=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+symbols[i]+'"/></svg>'
let compact=false,focusSkill='',timer
const notes=new WeakMap()
function note(j){
 if(!notes.has(j))notes.set(j,{n:0,answers:[],feedback:[],bullet:'',suggestions:{}})
 return notes.get(j)
}
function toast(s){clearTimeout(timer);$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').textContent='',3200)}
function eligibility(j){
 const checks=[]
 const date=data.grad||'', gpa=data.gpa??''
 for(const line of pieces(j.text)){
  const min=line.match(/gpa(?:\s+(?:of|at least|is|minimum))*[\s:≥>=]*(\d(?:\.\d+)?)/i)
  if(min&&!/prefer|recommended|maximum/i.test(line)){
   const low=Number(min[1])
   checks.push({line,fail:gpa!==''&&+gpa<low,msg:gpa===''?'Check your GPA':+gpa<low?'GPA below minimum':'GPA meets stated minimum'})
  }
  if(!/graduat|class of|degree by|degree.*complet/i.test(line))continue
  const months=['january','february','march','april','may','june','july','august','september','october','november','december']
  const dates=[...line.toLowerCase().matchAll(/(?:(january|february|march|april|may|june|july|august|september|october|november|december|spring|fall|summer|winter)\s+)?(20[2-4]\d)/g)]
  if(!dates.length||dates.length>2)continue
  const point=(d,end)=>+d[2]*12+(months.indexOf(d[1])+1||({spring:[1,6],fall:[8,12],summer:[5,9],winter:[1,12]}[d[1]]||[1,12])[+end])
  let lo=point(dates[0],false),hi=point(dates.at(-1),true)
  if(dates.length===1){
   if(/\bby\b|no later|or earlier|on or before/i.test(line))lo=0
   else if(/no earlier|or later|on or after/i.test(line))hi=Infinity
   else if(/before|after|prefer/i.test(line))continue
  }
  const [year,month]=date.split('-').map(Number),d=year*12+month
  const fail=!!date&&(d<lo||d>hi)
  checks.push({line,fail,msg:!date?'Check graduation window':fail?'Check graduation date':'Graduation appears in range'})
 }
 return checks
}
function checkPanel(j){
 const rows=eligibility(j),failed=rows.filter(r=>r.fail)
 return '<div class="verify '+(failed.length?'warning':'')+'"><div class="row"><b>'+(failed.length?'⚠ Possible mismatch · '+failed.map(r=>r.msg).join(', '):'Eligibility review')+'</b>'+button('profile','Edit profile','link')+'</div><p>'+[data.grad?'Graduation '+esc(data.grad):'Graduation unknown',data.gpa?'GPA '+esc(data.gpa):'GPA unknown'].join(' · ')+(data.demo?' · Sample student':'')+'</p>'+rows.map(r=>'<div class="checkline"><b>'+r.msg+'</b> &nbsp;'+esc(r.line)+'</div>').join('')+'<p>Review the original terms. This checks common date and GPA wording only.</p></div>'
}
function gapList(){
 const jobs=data.jobs.map(stats)
 return skills.map(k=>({k,count:jobs.filter(s=>s.missing.includes(k)).length,required:jobs.filter(s=>s.missing.includes(k)&&s.terms[k].mode==='Required').length})).filter(s=>s.count).sort((a,b)=>b.count-a.count||skills.indexOf(a.k)-skills.indexOf(b.k))
}
function dashboard(){
 const jobs=data.jobs,rank=jobs.map((j,i)=>({i,j,s:stats(j)})).sort((a,b)=>(b.s.pct??-1)-(a.s.pct??-1))
 const gaps=gapList(),sent=jobs.filter(j=>j.status!=='Saved'),response=sent.filter(j=>['Interview','Offer','Rejected'].includes(j.status)).length
 const locations=new Map(),pay=[]
 for(const j of jobs){
  let region=j.company.split(/\s+[·|–—]\s+|,\s*/).slice(1).join(', ')||(/remote/i.test(j.text)?'Remote':'Location unspecified')
  locations.set(region,1+(locations.get(region)||0))
  let m=j.text.match(/\$\s*(\d{1,3}(?:\.\d{1,2})?)(?:\s*(?:-|–|—|to)\s*\$?\s*(\d{1,3}(?:\.\d{1,2})?))?\s*(?:\/\s*|per\s+|an\s+)(?:hour|hr)\b/i)
  if(m)pay.push([j.name,m[0],+m[1]])
 }
 const metric=(n,label)=>'<div><strong>'+n+'</strong><p>'+label+'</p></div>'
 const group=(a,n)=>'<div class="row"><span>'+esc(a)+'</span><b>'+n+'</b></div>'+bar(n*100/jobs.length)
 return `<div class="metrics panel">${metric(jobs.length,'Listings')}${metric(sent.length,'Applied or later')}${metric(sent.length?percent(Math.round(response*100/sent.length)):'—','Recorded responses')}${metric(jobs.filter(j=>eligibility(j).some(r=>r.fail)).length,'Potential conflicts')}</div>
 <div class="tiles"><div><div class="panel"><small>${sim.size?'Simulated coverage':'Resume coverage'}</small><h2>Role comparison</h2>${rank.map(({j,s,i})=>'<div class="rank">'+button('select:'+i,initials(j)+'<span>'+esc(j.name)+'</span><b>'+percent(s.pct)+'</b>','rankbtn')+bar(s.pct)+(eligibility(j).some(r=>r.fail)?'<span class="caution">Check eligibility</span>':'')+'</div>').join('')}</div>
 <div class="panel"><h3>Locations</h3>${[...locations].map(([a,n])=>group(a,n)).join('')}<h3 class="rule">Hourly pay</h3>${pay.length?pay.sort((a,b)=>b[2]-a[2]).map(([name,value])=>'<p>'+esc(name)+' · <b>'+esc(value)+'</b></p>').join(''):'<p>No explicit hourly rates found. Include a rate like $23/hr in the description to compare pay.</p>'}</div></div>
 <div><div class="panel spotlight"><small>Skill opportunity</small><h2>${gaps[0]?.k||'Review your matches'}</h2><p>${gaps.length?gaps[0].count+' listing(s) mention this gap. Required in '+gaps[0].required+'.':'No common gaps detected.'}</p>${button('tab:1','Explore skill tree →','primary')}</div>
 <div class="panel"><h3>Application stages</h3>${statuses.map(a=>group(a,jobs.filter(j=>j.status===a).length)).join('')}<p>Responses include interviews, offers and rejections. Counts use current status only.</p>${button('tab:2','Update tracker →','link')}</div></div></div>`
}
function tree(){
 const gaps=gapList()
 if(!gaps.length)return '<div class="panel"><h2>No skill gaps detected</h2><p>Review eligibility and check for skills the scanner missed.</p>'+button('tab:0','Review listing')+'</div>'
 if(!gaps.some(s=>s.k===focusSkill))focusSkill=gaps[0].k
 const k=focusSkill,selected=sim.has(k),group=data.jobs.map((j,i)=>({j,i,s:stats(j)})).filter(o=>o.s.missing.includes(k))
 const branches=group.map(({j,s,i})=>`<button class="leaf" data-act="select:${i}"><small>${esc(j.company.split(' ·')[0])} · ${s.terms[k].mode}</small><b>${esc(j.name)}</b><strong>${percent(s.base)} ${s.base!==s.pct?'→ '+percent(s.pct):''}</strong></button>`).join('')
 return `<div class="panel tree"><small>Explore missing skills</small><h2>One skill across ${group.length} ${group.length===1?'role':'roles'}</h2><p>Pick a skill, then simulate it. Open a connected role to check the evidence.</p>
 <div class="nodes">${gaps.map(g=>button('focus:'+g.k,(sim.has(g.k)?'✓ ':'')+g.k+' <b>'+g.count+'</b>',g.k===k?'node on':'node')).join('')}</div>
 <div class="network ${selected?'glowing':''}"><div class="trunk"><small>Selected skill</small><h2>${k}</h2>${button('toggle:'+k,selected?'✓ Remove skill':'+ Simulate skill','primary')}</div><div class="branches">${branches}</div></div>
 <p>Coverage includes all active simulations. The skill tree uses the original resume to identify gaps.</p></div>
 <div class="panel"><h3>Skills on your resume</h3>${pills(Object.keys(analyze(data.profile)))||'No tracked skills yet.'}</div>`
}
const bridges={
 PowerPoint:['Presentations','Canva','Google Slides','Design'],'Data analysis':['Excel','Tableau','Google Sheets','Financial analysis'],
 SQL:['Excel','Data analysis','Tableau'],Salesforce:['CRM','KIPU'],CRM:['Salesforce','KIPU'],
 'Project management':['Organization','Event planning','Leadership','Teamwork'],
 'Sales prospecting':['Business development','Sales','CRM'],Training:['Presentations','Leadership','Communication'],
 'Cold calling':['Business development','Sales'],Illustrator:['Photoshop','Canva'],
 'Power BI':['Tableau','Excel'],Tableau:['Data analysis','Excel'],Multitasking:['Organization','Project management'],
 'Problem solving':['Research','Data analysis','Financial analysis'], 'Attention to detail':['Financial analysis','Data analysis','Excel']
}
function brief(j){
 const s=stats(j), proof=analyze(data.profile), cards=[]
 const score=k=>s.terms[k].mode==='Required'?3:s.terms[k].mode==='Preferred'?1:2
 const byPriority=(a,b)=>score(b)-score(a)
 for(const k of [...s.hit].sort(byPriority)){
 const line=proof[k].line.trim()
 if(!line||/@|https?:|\d{3}[-. ]\d{3}[-. ]\d{4}/.test(line))continue
 let card=cards.find(c=>c.line===line)
 if(!card){card={line,skills:[],priority:score(k),posting:s.terms[k].line};cards.push(card)}
 card.skills.push(k)
 }
 const gaps=[...s.missing].sort(byPriority)
 const related=gaps.map(k=>({k,adj:(bridges[k]||[]).find(a=>proof[a]&&!/@|https?:/.test(proof[a].line))})).filter(x=>x.adj)
 const examples=cards.sort((a,b)=>b.priority-a.priority||b.skills.length-a.skills.length).slice(0,3)
 const issues=eligibility(j).filter(r=>r.fail)
 return {examples,issues,gaps,related,s}
}
function kit(j){
 const {examples,issues,gaps,related,s}=brief(j),n=note(j)
 const angle=related[0]
 const key=angle?.k||gaps[0]
 const lines=examples.map((c,i)=>`<article class="proof"><div class="row"><small>0${i+1} / ${c.skills.join(' · ')}</small>${button('useproof:'+i,'Edit in studio ↗','link')}</div><p>${esc(c.line)}</p><details><summary>Why this line?</summary><blockquote>${esc(c.posting)}</blockquote></details></article>`).join('')
 const prompt=angle?'How did you use '+angle.adj+', and what would you need to learn to do the same work with '+key+'?':questions(j)[0]
 return `<div class="pack"><div class="packetHead"><small>${data.demo?'Sample student':'Your resume'} / ${percent(s.base)} keyword coverage</small><h2>${esc(j.name)}</h2><p>${esc(j.company)}</p><div class="actions">${button('print','Print / Save PDF','primary')}${button('download','Download notes','outline')}</div></div>
 <div class="verify ${issues.length?'warning':''}"><div class="row"><b>${issues.length?'Check before applying':'Review the original requirements'}</b>${button('tab:0','Open analyzer →','link')}</div><p>${issues.length?issues.map(x=>esc(x.msg+' · '+x.line)).join('<br>'):'Confirm dates, location and work authorization. A term match cannot verify eligibility.'}</p></div>
 <div class="tiles"><div class="panel"><small>From the resume</small><h3>Lead with this evidence</h3>${lines||'<p>No matching lines found. Add relevant projects or experience to the resume.</p>'}</div>
 <div><div class="panel spotlight"><small>Transferable experience</small><h3>${angle?angle.adj+' → '+key:key?'Check '+key:'Review your examples'}</h3>
 ${angle?'<blockquote>'+esc(analyze(data.profile)[angle.adj].line)+'</blockquote><p>The listing mentions '+key+'. This line shows related experience in '+angle.adj+', but it does not establish '+key+' proficiency.</p>':'<p>Only describe work you have actually done. Verify missing terms against the original posting.</p>'}
 ${gaps.length?'<p><b>Missing from resume</b> · '+gaps.join(', ')+'</p>':''}</div>
 <div class="panel"><small>Prepare one story</small><h3>${esc(prompt)}</h3><p>What did you do yourself? What changed as a result?</p>
 <textarea aria-label="My talking points" id="talking" placeholder="Add your talking points before exporting…" maxlength="1200">${esc(n.talking||'')}</textarea><div class="printnote">${esc(n.talking||'')}</div><p>Notes stay here until you reload. Export to keep them.</p></div></div></div>
 <p class="muted">Built from keyword matches and suggested skill connections. Simulated skills are excluded.</p></div>`
}
function exportNotes(j){
 const {examples,issues,gaps,related}=brief(j)
 const content=[j.name,j.company,data.demo?'Sample profile':'Personal prep','',...issues.map(r=>r.msg+' — '+r.line),'','Resume evidence',...examples.map(c=>c.skills.join(', ')+' — '+c.line+'\nListing: '+c.posting),'','Missing terms: '+(gaps.join(', ')||'None detected'),...related.map(r=>r.adj+' may be relevant to '+r.k+'. Verify actual experience.'),'','Practice',...questions(j),note(j).talking||''].join('\n')
 const a=document.createElement('a')
 a.download='Shortlist-'+j.name.replace(/[^a-z0-9]+/gi,'-').slice(0,55)+'.txt'
 a.href=URL.createObjectURL(new Blob([content],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
let active=null
const modes={0:'analysis',4:'studio',5:'interview'}
function coach(mode,j){
 const text=note(j).suggestions[mode]
 return `<div class="panel coach"><small>✦ Cloudflare AI</small><h3>${{analysis:'Role briefing',studio:'Tailor this bullet',interview:'Interview coach'}[mode]}</h3>
 <p>Review the excerpts first. Only the text you approve goes to Cloudflare for feedback.</p>
 <div class="actions">${active?button('stop','Cancel request','outline'):button('ai:'+mode,'Review & generate →','primary')}</div>
 <p role="status" class="result">${esc(active?.status||text||'')}</p>
 ${mode==='studio'&&text&&note(j).generated?button('accept','Use as draft','outline'):''}</div>`
}
function refreshCoach(){
 const pane=$('.coach')
 if(pane&&modes[tab]&&data.jobs[idx])pane.outerHTML=coach(modes[tab],data.jobs[idx])
}
function promptDialog(mode,j){
 const n=note(j)
 if(mode==='interview'&&!n.answers[n.n]?.trim())return toast('Type a practice answer first.')
 if(mode==='studio'&&!n.bullet.trim())return toast('Select or enter a bullet first.')
 const extra=mode==='studio'?'Selected bullet: '+n.bullet:mode==='interview'?'Question: '+questions(j)[n.n]+'\nAnswer: '+n.answers[n.n]:'Evidence from resume:\n'+brief(j).examples.map(c=>c.line.slice(0,420)).join('\n')
 const t=('Role: '+j.name+'\n'+extra+'\n\nJob description:\n'+j.text.slice(0,3800)).replace(/[\w.+-]+@[\w.-]+\.[a-z]+/gi,'[email removed]').replace(/(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}/g,'[phone removed]').slice(0,7900)
 modal.innerHTML='<div class="row"><h2>Review excerpts</h2>'+button('close','Close','link')+'</div><p>Remove private details. Clicking Send sends only this text and the task type to Cloudflare Workers AI. Check suggestions before use.</p><textarea id="external" aria-label="Text for Cloudflare" maxlength="8000">'+esc(t)+'</textarea><div class="actions">'+button('send:'+mode,'Send to Cloudflare AI','primary')+'</div>'
 modal.showModal()
}
function cancelAI(message){
 const run=active;if(!run)return
 active=null;clearTimeout(run.timer);run.controller.abort()
 run.owner.suggestions[run.mode]=message;refreshCoach()
}
async function runAI(mode,j){
 if(active)return
 const text=$('#external').value.trim()
 if(!text)return $('#external').focus()
 modal.close()
 const run=active={owner:note(j),mode,controller:new AbortController(),status:'Generating feedback…'}
 if(mode==='studio')run.owner.generated=false
 run.timer=setTimeout(()=>cancelAI('Request timed out. Retry when ready.'),35000)
 refreshCoach()
 try{
 const res=await fetch('/api/coach',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({mode,text}),signal:run.controller.signal})
 const body=await res.json()
 if(active===run){
 run.owner.suggestions[mode]=body.text||body.error||'No result. Try again.'
 if(mode==='studio')run.owner.generated=!!body.text
 }
 }catch{if(active===run)run.owner.suggestions[mode]='Connection unavailable. Try again in a moment.'}
 finally{clearTimeout(run.timer);if(active===run){active=null;refreshCoach()}}
}
// Plain-text resume parser. Only sort adjacent bullets inside one role.
const heading=/^(?:(?:professional|relevant|work|employment|leadership|volunteer|other|additional|internship|research|community|project|industry|professional work|related|career|selected|campus|technical|key|core|computer|software|academic|extracurricular|personal|professional and volunteer|professional development)\s+)*(?:education|employment|experience[s]?|skills|qualifications|certifications|activities|interests|leadership|involvement|honors|awards|summary|profile|objective|projects|employment history|work history|service|languages|training|coursework|publications|skills (?:&|and) interests|leadership and activities|honors and awards|volunteering|volunteer work|references|achievements|competencies)$/i
const listMarker=/^(?:[•●◦▪►◆‣∙\uf0b7]|[-–*]\s)\s*/
const dateLine=/\b(?:19|20)\d{2}\b|\bpresent\b/i
function parseResume(raw){
 const lines=raw.replace(/\r\n?/g,'\n').replace(/\u00ad/g,'').replace(/\u00a0/g,' ').split('\n')
 let rows=[],section='',gap=false
 for(let part of lines){
 const t=part.trim().replace(/\s+/g,' ')
 if(!t){gap=true;continue}
 const prev=rows.at(-1),h=t.replace(/:$/,'')
 let type='line',txt=t
 if(heading.test(h)){type='section';section=h.toLowerCase()}
 else if(listMarker.test(t)){type='bullet';txt=t.replace(listMarker,'')}
 else if(!rows.length&&t.length<65&&!/[@|•\d]/.test(t)&&t.split(' ').length<=5)type='name'
 else if(!section&&(/@|linkedin\.com|\d{3}[-. )]/i.test(t)||prev?.type==='name'&&t.includes('|')))type='contact'
 else if(/skills|competencies/.test(section)&&!dateLine.test(t)){
 if(prev?.type==='skills'&&!gap&&(!t.includes(':')||prev.text.endsWith(','))){prev.text+=' '+t;continue}
 type='skills'
 }
 else if(prev?.type==='bullet'&&!gap&&!/\||\b(?:present|current)\s*$/i.test(t)&&!(dateLine.test(t)&&/[–—-]|\s{3,}/.test(part)&&!/^\p{Ll}/u.test(t))&&(!/[.!?]$/.test(prev.text)||/^[a-z]/.test(t))){
 prev.text+=(prev.text.endsWith('-')?'':' ')+t;continue
 }
 else if(dateLine.test(t)&&t.length<165||t.includes('|')&&t.length<120)type='entry'
 rows.push({type,text:txt,id:rows.length});gap=false
 }
 return rows
}
function tailor(raw,j){
 const original=parseResume(raw),terms=stats(j).terms
 const weights={Required:5,Preferred:2,Mentioned:3}
 const relevance=t=>Object.keys(terms).filter(k=>patterns.get(k).test(t))
 const rank=t=>relevance(t).reduce((v,k)=>v+weights[terms[k].mode],0)
 const ordered=original.map(r=>({...r,keys:relevance(r.text)}))
 for(let i=0;i<ordered.length;){
 let r=ordered[i]
 if(r.type==='bullet'){
 let end=i+1
 while(ordered[end]?.type==='bullet')end++
 const block=ordered.slice(i,end).sort((a,b)=>rank(b.text)-rank(a.text)||a.id-b.id)
 ordered.splice(i,end-i,...block);i=end;continue
 }
 if(r.type==='skills'&&!/[()\[][^)\]]*,/.test(r.text)){
 const prefix=r.text.match(/^[^,:]{1,30}:\s*/)?.[0]||''
 const parts=r.text.slice(prefix.length).split(/,\s*/)
 if(parts.length>1&&parts.every(x=>x&&x.length<80))r.text=prefix+parts.sort((a,b)=>rank(b)-rank(a)).join(', ')
 }
 i++
 }
 return {original,ordered,changed:ordered.filter((r,i)=>r.id!==i||r.text!==original[i].text).length}
}
function version(j){
 const n=note(j)
 if(!n.cv)n.cv=tailor(data.profile,j)
 return n.cv
}
function resumePreview(j){
 const v=version(j),rows=v.before?v.original:v.ordered
 return rows.map((r,i)=>{
 const moved=!v.before&&(r.id!==i||r.text!==v.original[r.id]?.text)
 const cls='cvrow '+r.type+(moved?' moved':'')
 return '<div class="'+cls+'">'+(r.type==='bullet'?'<span>•</span>':'')+(r.type==='bullet'&&!v.before?button('polish:'+i,esc(r.text),'cvbullet'):'<div>'+esc(r.text)+'</div>')+'</div>'
 }).join('')
}
function tailorPanel(j){
 const v=version(j),s=stats(j),top=v.ordered.find((r,i)=>r.type==='bullet'&&r.id>i)
 const why=v.edited?'Review your edits against the original.':top?'Moved a bullet about '+top.keys.join(' and ')+' higher within its original role.':v.changed?'Prioritized listed tools within your skills section.':'No safe reorder found. Use clear bullet markers and section headings, or edit the text directly.'
 const changes=v.edited?[]:v.ordered.filter((r,i)=>r.id>i&&r.type==='bullet')
 return `<div class="cvtools"><div><small>Tailored for ${esc(j.company)}</small><h2>${esc(j.name)}</h2><p>${esc(why)} Simulated skills stay out of the document.</p></div>
 <div class="actions">${button('docx','Download Word ↓','primary')}${button('pdf','Print / Save PDF','outline')}</div></div>
 <div class="cvgrid"><section class="previewbox"><div class="row"><div class="actions">${button('before','Original',v.before?'primary':'outline')}${button('after','Tailored',!v.before?'primary':'outline')}</div>${button('editcv','Edit version','link')}</div>
 <div class="paper" id="paper">${resumePreview(j)}</div></section>
 <div><div class="panel"><small>Review before sending</small><h3>${v.edited?'Custom edits':v.changed+' lines repositioned'}</h3>
 <p>Click any bullet in Tailored to polish it. Blue marks show changed lines and disappear from exports. Word and PDF always use the tailored version.</p>
 ${v.ordered.some(r=>r.type==='name')?'':'<p class="caution">Add your name before applying.</p>'}
 ${v.ordered.some(r=>r.type==='contact')?'':'<p class="caution">Check your contact information.</p>'}
 ${changes.slice(0,3).map(r=>'<div class="rule"><b>'+esc(r.keys.join(' · '))+'</b><p>'+esc(r.text)+'</p></div>').join('')}
 <p>Check the preview for line breaks, employers and dates. Your edits last until you reload this page.</p>
 ${button('resetcv','Reset version','link')}</div>
 <div class="panel"><small>Still missing in the source</small><p>${s.missing.join(', ')||'No tracked gaps found.'}</p><p>Add these only if you have used them.</p>${button('tab:4','Polish a bullet with AI →','link')}</div></div></div>`
}
function editCV(j){
 const v=version(j)
 modal.innerHTML='<div class="row"><h2>Edit version</h2>'+button('close','Close','link')+'</div><p>Only changes this role’s copy. Keep each heading, employer and bullet on its own line.</p><textarea aria-label="Tailored resume text" id="cvinput">'+esc(v.ordered.map(r=>(r.type==='bullet'?'• ':'')+r.text).join('\n'))+'</textarea>'+button('commitcv','Update preview','primary')
 modal.showModal()
}
function wordZip(entries){
 const parts=[],directory=[],enc=new TextEncoder()
 const le=(v,n)=>Array.from({length:n},(_,i)=>(v>>>(8*i))&255)
 let offset=0
 for(const [path,xml] of Object.entries(entries)){
 const name=enc.encode(path),bytes=enc.encode(xml)
 let crc=-1
 for(const byte of bytes){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 const fields=[20,0,0,0,0,0,0,0,33,0,...le(~crc,4),...le(bytes.length,4),...le(bytes.length,4),...le(name.length,2),0,0]
 const header=new Uint8Array([80,75,3,4,...fields,...name])
 parts.push(header,bytes)
 directory.push(...[80,75,1,2,20,0,...fields,...Array(10).fill(0),...le(offset,4),...name])
 offset+=header.length+bytes.length
 }
 const count=Object.keys(entries).length
 return new Blob([...parts,new Uint8Array(directory),new Uint8Array([80,75,5,6,0,0,0,0,...le(count,2),...le(count,2),...le(directory.length,4),...le(offset,4),0,0])],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
}
function resumeDoc(rows){
 const body=rows.map(r=>{
 const {type,text}=r,section=type==='section',name=type==='name',contact=type==='contact',bullet=type==='bullet',entry=type==='entry'
 const size=name?37:contact?18:section?21:21
 const props=(name||section||entry?'<w:keepNext/>':'')+'<w:keepLines/>'+(section?'<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="2" w:color="385272"/></w:pBdr>':'')+
 '<w:spacing w:before="'+(section?135:entry?55:0)+'" w:after="'+(section?76:40)+'" w:line="240" w:lineRule="auto"/>'+(bullet?'<w:ind w:left="245" w:hanging="245"/>':'')+(name||contact?'<w:jc w:val="center"/>':'')
 const style='<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/>'+(section||name||entry?'<w:b/>':'')+'<w:color w:val="'+(section||name?'1A385B':'202938')+'"/><w:sz w:val="'+size+'"/>'
 return '<w:p><w:pPr>'+props+'</w:pPr><w:r><w:rPr>'+style+'</w:rPr><w:t xml:space="preserve">'+(bullet?'•   ':'')+esc((section?text.toUpperCase():text).replace(/[\x00-\x08\x0b-\x1f]/g,''))+'</w:t></w:r></w:p>'
 }).join('')
 const start='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
 return wordZip({
 '[Content_Types].xml':start+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
 '_rels/.rels':start+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
 'word/document.xml':start+'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+body+'<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="780" w:bottom="780" w:left="940" w:right="940" w:header="360" w:footer="360" w:gutter="0"/></w:sectPr></w:body></w:document>'
 })
}
function exportResume(j){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(resumeDoc(version(j).ordered))
 a.download='Resume-'+(j.company.split(' ·')[0]+'-'+j.name).replace(/[^a-zA-Z0-9]+/g,'-').slice(0,100)+'.docx'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
function studio(j){
 const n=note(j),s=stats(j)
 const lines=pieces(data.profile).filter(l=>l.length>12&&!/@|https?:|\d{3}[-. ]\d{3}/.test(l)).sort((a,b)=>s.hit.filter(k=>patterns.get(k).test(b)).length-s.hit.filter(k=>patterns.get(k).test(a)).length)
 if(!n.initialized){n.bullet=lines[0]||'';n.initialized=true}
 return `<div class="tiles"><div class="panel"><small>Resume studio</small><h2>Find your evidence</h2><p>Start with a line from your resume. The most relevant lines appear first.</p><div class="examples">${lines.map((l,i)=>button('line:'+i,esc(l),'example')).join('')}</div>
 <label for="bullet">Draft bullet</label><textarea id="bullet" maxlength="1400" placeholder="What did you do, how and with what result?">${esc(n.bullet)}</textarea><div id="review">${review(n.bullet,j)}</div>
 ${n.cvTarget?'<div class="rule"><small>Original bullet</small><p>'+esc(n.cvTarget.text)+'</p><p>Verify every claim before saving.</p>'+button('savebullet','Save to tailored resume','primary')+'</div>':''}<div class="actions">${button('copy','Copy draft','outline')}${button('profile','Edit resume')}</div><p>Your source resume stays unchanged.</p></div>
 <div>${coach('studio',j)}<div class="panel"><small>From this listing</small><h3>Evidence to consider</h3>${s.hit.map(k=>'<details><summary>'+k+' · '+s.terms[k].mode+'</summary><p>'+esc(s.terms[k].line)+'</p></details>').join('')||'<p>No tracked overlap yet.</p>'}<p>Only include skills you have actually used.</p></div></div></div>`
}
function review(t,j){
 const found=stats(j).all.filter(k=>patterns.get(k).test(t))
 return pills(found)+'<p>'+(!/^[\s•*-]*(led|built|designed|developed?|managed?|created?|improved?|coordinated?|analyzed?|taught|organized?|increased?|reduced?|conducted?|presented?|delivered?|supported?|assisted?|tracked?|wrote|planned?|implemented?|generated?)\b/i.test(t)?'Try opening with a specific action verb. ':'')+(!/\d/.test(t)?'Add a real number if you have one. ':'')+(found.length?'Check that the outcome is clear.':'Describe how your work connects to this role.')+'</p>'
}
function questions(j){
 const {hit,missing,terms}=stats(j),skill=hit[0],gap=missing.find(k=>terms[k].mode==='Required')||missing[0]
 return [skill?'Tell me about a time you used '+skill+' to solve a problem. What changed?':'Which project best prepared you for '+j.name+'?',gap?'How would you build experience in '+gap+' during your first month?':'Describe a time you learned a new tool under pressure.','Why '+j.name+' at '+j.company.split(' ·')[0]+'? Which part of the work interests you most?']
}
function interview(j){
 const n=note(j),qs=questions(j),q=n.n
 return `<div class="tiles"><div class="panel"><small>Practice · ${q+1} / ${qs.length}</small>${bar(100*(q+1)/qs.length)}<h2>${esc(qs[q])}</h2>
 <label for="answer">Your answer</label><textarea id="answer" maxlength="3000" placeholder="Use a specific example from school or work.">${esc(n.answers[q]||'')}</textarea>
 <div class="row">${button('feedback','Check answer','primary')}${button('next',q===2?'First question ↺':'Next question →','link')}</div><div id="feedback" aria-live="polite">${n.feedback[q]||''}</div><p>Practice answers last until you reload.</p></div>
 <div>${coach('interview',j)}<div class="panel"><small>Practice guide</small><h3>Build your answer</h3><p>${['Describe the situation, your task, what you did and the result.','Name a learning resource, a project and how you would test your progress.','Connect a specific responsibility to a real experience and what you want to learn.'][q]}</p></div></div></div>`
}
function feedback(j){
 const n=note(j),t=(n.answers[n.n]||'').trim()
 if(!t)return '<p>Type an answer first.</p>'
 const tips=[],words=t.split(/\s+/).length
 if(words<30)tips.push('Add one concrete example.')
 if(words>150)tips.push('Trim the setup to keep the answer focused.')
 if(!/\bI\b/i.test(t))tips.push('Explain what you personally did.')
 if(n.n===0&&!/\d|result|improv|increas|decreas|led to|so that|helped/i.test(t))tips.push('Describe what changed as a result.')
 if(n.n===1&&!/week|day|month|practice|course|project/i.test(t))tips.push('Include a concrete timeline or project.')
 if(!stats(j).all.some(k=>patterns.get(k).test(t)))tips.push('Mention a relevant skill from the role.')
 return '<div class="rule"><small>Checklist · '+words+' words · ~'+Math.ceil(words/2.2)+' sec</small><p>'+(tips.join(' ')||'Try saying this aloud, then ask a friend what stood out.')+'</p></div>'
}
function render(){
 if(active)cancelAI('Request stopped when the view changed.')
 const jobs=data.jobs,j=jobs[idx],prof=Object.keys(analyze(data.profile))
 const content=!j?'<div class="panel"><h2>Compare your first role</h2><p>Paste a posting or try the four examples with your resume.</p><div class="actions">'+button('job','Add listing','btn')+button('samples','Load examples')+'</div></div>':[overview,tree,tracker,dashboard,studio,interview,kit,tailorPanel][tab](j)
 root.innerHTML=`<div class="shell ${compact?'compact':''}"><aside class="side"><div class="row"><small>Workspace</small><button class="collapse" data-act="collapse" aria-label="Toggle sidebar">${compact?'»':'«'}</button></div>
 <div class="sideitems">${[3,0,7,6,1,4,5,2].map(i=>'<button type="button" title="'+sections[i]+'" aria-label="'+sections[i]+'" class="sidebtn '+(tab===i?'chosen':'')+'" data-act="tab:'+i+'">'+glyph(i)+'<span>'+sections[i]+'</span></button>').join('')}</div>
 <div class="profilebox"><small>${data.demo?'Sample student':'My profile'}</small><p>${prof.length} skills detected</p>${button('profile','Edit profile','link')}
 ${!data.demo&&!present?'<div class="rule">'+(sample().jobs.every(x=>jobs.some(y=>y.source===x.source))?'':button('samples','Load examples','link'))+button('clear','Clear local data','red')+'</div>':''}</div></aside>
 <section class="desk"><div class="row"><div><small>${present?'Presenting / ':''}${data.demo?'Sample profile · 2027 summaries':'Personal workspace'}</small><h1>${sections[tab]}</h1></div><div class="actions">${data.demo?button('start','Use my resume','primary'):button('profile','Edit resume')}${button('job','+ Add listing',data.demo?'outline':'primary')}</div></div>
 <p>${present?'Presentation changes reset on reload.':data.demo?'Sample changes reset on reload. Use your resume to save a workspace.':'Saved in this browser. Clear your data on shared devices.'} ${notice}</p>
 ${j&&[0,4,5,6,7].includes(tab)?'<div class="pick"><select id="rolepick" aria-label="Choose a listing">'+jobs.map((r,i)=>'<option value="'+i+'" '+(i===idx?'selected':'')+'>'+esc(r.name)+' · '+esc(r.company)+'</option>').join('')+'</select>'+button('edit','Edit listing','link')+'</div>':''}
 ${sim.size?'<div class="row simulation"><b>Simulating · '+[...sim].join(', ')+'</b>'+button('reset','Reset simulation','link')+'</div>':''}
 ${!data.demo&&!present?'<div class="mobiletools">'+(jobs.length&&!sample().jobs.every(x=>jobs.some(y=>y.source===x.source))?button('samples','Load examples','link'):'')+button('clear','Clear local data','red')+'</div>':''}<div id="view">${content}</div>
 <details><summary>How skill coverage works</summary><p>Coverage counts distinct tracked terms shared by the resume and posting. Every term counts once, including preferences. A dash means no recognized terms. Simulations never change your resume. Resume studio and practice use your actual skills.</p><p>Keywords can miss context and alternatives. Verify requirements against the original source. This is not a hiring probability or an eligibility decision.</p><p>${skills.length} tracked terms · ${skills.join(', ')}</p></details></section></div>`
}
function overview(j){
 const {terms,all,hit,missing,left,pct,base}=stats(j)
 const flags=pieces(j.text).filter(t=>/graduat|GPA|sponsor|authoriz|visa|enroll|major|degree|year[s]? of|citizen|relocat|on.site|hybrid|remote|\$|per hour|deadline|must|eligible|eligibility|class of|junior|senior|20[2-3]\d/i.test(t))
 const top=left.find(k=>terms[k].mode==='Required')||left[0]
 const proof=analyze(data.profile)
 return `<div class="score"><div class="ring"><svg viewBox="0 0 100 100" fill="none" stroke-width="7" aria-hidden="true"><defs><linearGradient id="arc"><stop stop-color="#70d7ff"/><stop offset="1" stop-color="#ae92ff"/></linearGradient></defs><circle cx="50" cy="50" r="44" stroke="#ffffff20"/><circle cx="50" cy="50" r="44" pathLength="100" stroke="url(#arc)" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="${100-(pct||0)}"/></svg><strong>${percent(pct)}</strong></div><div><small>${sim.size?'Simulated · '+percent(base)+' original':'Skill coverage'}</small><h2>${esc(j.name)}</h2><p>${esc(j.company)} · ${all.length?(all.length-left.length)+' of '+all.length+' skills covered':'No tracked skills detected'}</p></div></div>
 <div class="packcta"><div><b>Make this application yours</b><p>Reorder your strongest evidence for this role.</p></div>${button('tab:7','Tailor my resume →','primary')+button('tab:6','Prep sheet','outline')}</div>${checkPanel(j)}<div class="tiles"><div><section class="panel"><div class="row"><h3>Resume matches</h3>${button('tab:4','Resume studio →','link')}</div>${pills(hit)||'No matching terms yet.'}
 ${missing.length?'<div class="rule"><h3>What if you learned…</h3><p>Select a skill to simulate it across all listings.</p>'+['Required','Preferred','Mentioned'].map(mode=>{let a=missing.filter(k=>terms[k].mode===mode);return a.length?'<div class="stack"><p>'+mode+'</p><div>'+a.map(toggle).join('')+'</div></div>':''}).join('')+'</div>':''}
 <details><summary>See the evidence</summary>${all.map(k=>'<div class="rule"><b>'+k+' · '+terms[k].mode+'</b><p>Listing · '+esc(terms[k].line)+'</p><p>Resume · '+esc(proof[k]?.line||'No mention found')+'</p></div>').join('')||'Review the listing.'}</details></section></div>
 <div><section class="panel"><small>Check before applying</small><h3>Requirements & logistics</h3>${flags.map(t=>'<blockquote>'+esc(t)+'</blockquote>').join('')||'Review the full posting manually.'}${demoSource(j)}<details><summary>${demoSource(j)?'Posting summary':'Full listing'}</summary><pre>${esc(j.text)}</pre></details></section>
 ${coach("analysis",j)}<section class="panel"><small>Resume check</small><h3>${top?'Review '+top:'Check the context'}</h3><p>${top?'If you have used '+top+', name the project and what you achieved. Otherwise, look for a way to practice it.':'Review the original posting for degree, location and experience rules. A keyword match alone cannot establish eligibility.'}</p>${button('tab:1','Compare skill gaps →','link')}</section></div></div>`
}
function tracker(){
 const jobs=data.jobs, applied=jobs.filter(j=>j.status!=='Saved').length
 return '<div class="panel"><small>Application pipeline</small><h2>Compare & track</h2><p>'+applied+' of '+jobs.length+' past the saved stage</p>'+bar(100*applied/jobs.length)+statuses.map(k=>'<span class="pill sim">'+k+' · '+jobs.filter(j=>j.status===k).length+'</span>').join('')+jobs.map((j,i)=>{let s=stats(j);return `<div class="track"><div class="row">${button('select:'+i,esc(j.name),'link')}<select aria-label="Status for ${esc(j.name)}" data-i="${i}">${statuses.map(k=>'<option '+(k===j.status?'selected':'')+'>'+k+'</option>').join('')}</select></div><div class="row"><span class="muted">${esc(j.company)}</span><strong>${percent(s.pct)}</strong></div>${bar(s.pct)}<p>${s.all.length?s.left.length?'Missing · '+s.left.join(', '):'All tracked skills covered':'No tracked terms'}</p>${pieces(j.text).filter(x=>/\$|per hour/.test(x)).map(t=>'<p>'+esc(t)+'</p>').join('')}</div>`}).join('')+'</div>'
}
function form(a){
 const profile=['profile','start'].includes(a), j=a==='edit'?data.jobs[idx]:null
 modal.innerHTML=`<form><div class="row"><h2>${profile?'Resume':j?'Edit listing':'New listing'}</h2>${button('close','Close','link')}</div>
 ${profile?'<p>Paste your resume or import a text-based PDF. Contact details are optional. Personal workspaces are saved in this browser. Starting a workspace removes sample listings. Presentation changes reset when reloaded.</p><input type="file" accept=".txt,.pdf" aria-label="Import text or PDF"><small id="msg">For PDF import only, the browser loads PDF.js from jsDelivr. Parsing happens locally. You can also copy and paste.</small>':'<label>Role<input required name="role" maxlength="95" value="'+esc(j?.name||'')+'"></label><label>Company · Location<input placeholder="Acme · Seattle, WA" required name="org" maxlength="100" value="'+esc(j?.company||'')+'"></label>'}
 ${profile?`<div class="pair"><label>Graduation <input type="month" name="grad" min="2020-01" max="2049-12" value="${a==='start'?'':esc(data.grad||'')}"></label><label>GPA (4.0 scale)<input type="number" name="gpa" min="0" max="4" step="0.01" value="${a==='start'?'':esc(data.gpa||'')}"></label></div><p>Both fields are optional. They help check common eligibility rules.</p>`:''}
 <label for="bodyText">${profile?'Resume text':'Job description'}</label><textarea id="bodyText" required name="body">${esc(profile?(a==='start'?'':data.profile):j?.text||'')}</textarea><div class="row"><button class="btn">Save ${profile?'resume':'listing'}</button>${j?button('delete','Delete listing','red'):''}</div></form>`
 modal.showModal()
 modal.scrollTop=0
 if(profile)modal.querySelector('input').onchange=async e=>{
 let f=e.target.files[0],out=$('#bodyText'),msg=$('#msg')
 if(!f)return
 try{
 msg.textContent='Reading file…'
 if(/\.txt$/i.test(f.name))out.value=await f.text()
 else{
 const url='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/'
 const pdf=await import(url+'pdf.min.mjs')
 pdf.GlobalWorkerOptions.workerSrc=url+'pdf.worker.min.mjs'
 const doc=await pdf.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise
 let t=''
 for(let i=1;i<=doc.numPages;i++){const p=await doc.getPage(i);const rows=[]
 for(const item of (await p.getTextContent()).items){
 if(!item.str?.trim())continue
 const [, , , ,x,y]=item.transform
 let row=rows.find(row=>Math.abs(row.y-y)<2.8)
 if(!row){row={y,cells:[]};rows.push(row)}
 row.cells.push({x,str:item.str,width:item.width})
 }
 for(const row of rows.sort((a,b)=>b.y-a.y)){
 let end=-Infinity
 for(const item of row.cells.sort((a,b)=>a.x-b.x)){
 t+=(end===-Infinity?'':item.x-end>16?'    ':item.x-end>1?' ':'')+item.str
 end=item.x+item.width
 }
 t+='\n'
 }}
 if(!t.trim())throw Error()
 out.value=t
 }
 msg.textContent='Check the imported text before saving.'
 }catch{msg.textContent='Could not read this file. Copy the resume text and paste below.'}
 }
 modal.querySelector('form').onsubmit=e=>{
 e.preventDefault();let f=new FormData(e.target),body=f.get('body').trim()
 if(!body||(!profile&&(!f.get('role').trim()||!f.get('org').trim())))return alert('Fill in each field.')
 if(profile){if(a==='start'){data={jobs:data.jobs.filter(j=>j.source===undefined),demo:false};idx=0}data.profile=body;data.grad=f.get('grad');data.gpa=f.get('gpa');for(const item of data.jobs)notes.delete(item)}
 else{let r={name:f.get('role'),company:f.get('org'),text:body,status:j?.status||'Saved'};if(j)data.jobs[idx]=r;else idx=data.jobs.push(r)-1}
 sim.clear();tab=0;modal.close();save();render()
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return
 e.preventDefault();const [a,k]=b.dataset.act.split(':')
 const current=data.jobs[idx]
 if(a==='polish'){
 const n=note(current),row=version(current).ordered[+k]
 n.cvTarget=row;n.bullet=row.text;n.initialized=true;delete n.suggestions.studio
 tab=4;render();window.scrollTo(0,0);promptDialog('studio',current);return
 }
 if(a==='savebullet'){
 const n=note(current),t=n.bullet.trim().replace(listMarker,'')
 if(!t||t.includes('\n')||t.endsWith('?'))return toast('Use one complete bullet, on a single line.')
 if(!n.cv?.ordered.includes(n.cvTarget))return toast('Select the bullet again in Tailor resume.')
 const numbers=t=>JSON.stringify(t.match(/\d+(?:[.,]\d+)*%?/g)||[])
 if(numbers(n.cvTarget.text)!==numbers(t)&&!confirm('Numbers changed. Have you verified them against your experience?'))return
 n.cvTarget.text=t;n.cv.edited=true;n.cv.before=false;delete n.cvTarget;tab=7;render();window.scrollTo(0,0);return
 }
 if(a==='before'||a==='after'){version(current).before=a==='before';render();return}
 if(a==='docx')return exportResume(current)
 if(a==='pdf'){version(current).before=false;render();window.print();return}
 if(a==='editcv')return editCV(current)
 if(a==='commitcv'){
 const text=$('#cvinput').value.trim()
 if(!text)return $('#cvinput').focus()
 delete note(current).cvTarget;const v=version(current);v.ordered=parseResume(text).map(r=>({...r,keys:scan(r.text)}));v.before=false;v.edited=true;modal.close();render();return
 }
 if(a==='resetcv'){if(!version(current).edited||confirm('Reset manual changes in this version?')){delete note(current).cvTarget;delete note(current).cv;render()}return}
 if(a==='stop')return cancelAI('Request canceled. Retry when ready.')
 if(a==='ai')return promptDialog(k,current)
 if(a==='accept'){const draft=$('#bullet');draft.value=note(current).suggestions.studio;draft.dispatchEvent(new Event('input',{bubbles:true}));refreshCoach();draft.focus();return}
 if(a==='print')return window.print()
 if(a==='download')return exportNotes(current)
 if(a==='useproof'){delete note(current).cvTarget;const n=note(current);n.initialized=true;n.bullet=brief(current).examples[+k].line;delete n.suggestions.studio;tab=4;render();window.scrollTo(0,0);return}
 if(a==='collapse'){compact=!compact;render();return}
 if(a==='send')return runAI(k,current)
 if(a==='focus'){focusSkill=k;render();$('.node.on')?.focus({preventScroll:true});return}
 if(a==='copy'){if(!navigator.clipboard){$('#bullet').select();return toast('Copy the selected text using your keyboard.')}navigator.clipboard.writeText($('#bullet').value).then(()=>toast('Draft copied')).catch(()=>{$('#bullet').select();toast('Use your keyboard to copy the selection.')});return}
 if(a==='line'){delete note(current).cvTarget;const draft=$('#bullet');draft.value=b.textContent;draft.dispatchEvent(new Event('input',{bubbles:true}));draft.focus();return}
 if(a==='feedback'){const n=note(current);$('#feedback').innerHTML=n.feedback[n.n]=feedback(current);return}
 if(a==='next'){cancelAI('');const n=note(current);n.n=(n.n+1)%3;delete n.suggestions.interview;render();return}
 if(a==='close')return modal.close()
 if(['profile','start','job','edit'].includes(a))return form(a)
 if(a==='samples'){
 const extra=sample().jobs.filter(j=>!data.jobs.some(x=>x.source===j.source))
 if(!extra.length)return alert('All four samples are already loaded.')
 idx=data.jobs.length;data.jobs.push(...extra);sim.clear();tab=0;save()
 }
 if(a==='tab')tab=+k
 if(a==='select'){idx=+k;tab=0}
 if(a==='toggle'){focusSkill=k;if(sim.has(k))sim.delete(k);else sim.add(k)}
 if(a==='reset')sim.clear()
 if(a==='delete'&&confirm('Remove this listing?')){data.jobs.splice(idx,1);idx=0;modal.close();sim.clear();save()}
 if(a==='clear'&&confirm('Remove your resume and all saved jobs from this browser?')){localStorage.removeItem(key);location.reload();return}
 render()
 if(['tab','select','samples'].includes(a))$('#view').classList.add('appear')
 if(['select','tab'].includes(a))window.scrollTo({top:0,behavior:'instant'})
 if(a==='toggle')document.querySelector('[data-act="toggle:'+k+'"]')?.focus({preventScroll:true})
})
if(root){
 root.onchange=e=>{
 if(e.target.id==='rolepick'){idx=+e.target.value;render()}
 else if(e.target.matches('select')){data.jobs[e.target.dataset.i].status=e.target.value;save();render()}
 }
 root.oninput=e=>{
 if(!data.jobs[idx])return
 const n=note(data.jobs[idx])
 if(e.target.id==='talking'){n.talking=e.target.value;$('.printnote').textContent=n.talking;return}
 if(active)cancelAI('')
 if(e.target.id==='answer'){n.answers[n.n]=e.target.value;delete n.feedback[n.n];delete n.suggestions.interview;$('#feedback').textContent='';$('.result').textContent=''}
 if(e.target.id==='bullet'){n.bullet=e.target.value;delete n.suggestions.studio;$('#review').innerHTML=review(n.bullet,data.jobs[idx]);$('.result').textContent=''}
 }
}
init()
