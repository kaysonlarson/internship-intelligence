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
const sample=()=>({profile:'Marketing student • Expected May 2028\nCreated presentations and graphics with Canva and Photoshop.\nUsed Excel and Tableau to track outcomes.\nBusiness development experience with CRM software.\nBuilt communication and research skills through class projects.\nTeamwork, organization and collaboration on student events.',demo:true,jobs:[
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
let data=sample(),idx=0,tab=0,sim=new Set(),notice=''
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
const initials=j=>'<span class="initial '+(j.source===0?'':j.source?'sp':'other')+'">'+esc(j.company.slice(0,2).toUpperCase())+'</span>'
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
function render(){
 const jobs=data.jobs,j=jobs[idx],prof=Object.keys(analyze(data.profile))
 const pos=$('.rail')?.scrollLeft||0
 root.innerHTML=`<div class="row"><div><small>${present?'Presentation / ':''}${data.demo?'Sample profile · 2027 posting summaries':'Personal workspace'}</small><h1>Internship desk</h1></div><div class="actions">${data.demo?button('start','Use my resume','primary'):button('profile','Edit resume')}${button('job','+ Add listing',data.demo?'outline':'primary')}</div></div>
 <p>${present?'Presentation changes reset on reload.':data.demo?'Demo changes reset on reload. Use your resume to start a saved workspace.':'Saved on this browser only. Clear your data on shared devices.'} ${notice}</p>
 ${sim.size?'<div class="row simulation"><b>Simulating · '+[...sim].join(', ')+'</b>'+button('reset','Reset simulation','link')+'</div>':''}
 <div class="layout"><aside><div class="row"><small>Listings / ${jobs.length}</small>${button('profile','Resume · '+prof.length+' skills','link')}</div><div class="rail">${jobs.map((r,i)=>{let s=stats(r);return button('select:'+i,`${initials(r)}<div><b>${esc(r.name)}</b><span class="muted">${esc(r.company)}</span>${bar(s.pct)}<div class="statusline">${esc(r.status)}<b>${percent(s.pct)}</b></div></div>`,'role '+(i===idx&&tab===0?'active':''))}).join('')}</div>
 ${data.demo||present?'':'<div class="row">'+(sample().jobs.every(j=>jobs.some(x=>x.source===j.source))?'':button('samples','Load examples','link'))+button('clear','Clear local data','red')+'</div>'}</aside>
 <section><div class="tabs">${['Overview','Skill map','Compare & track'].map((k,i)=>button('tab:'+i,k,tab===i?'active':'')).join('')}</div>
 <div id="view">${!j?'<div class="panel"><h2>Compare your first role</h2><p>Paste the full posting or try the four examples with your own resume.</p><div class="actions">'+button('job','Add listing','btn')+button('samples','Load examples')+'</div></div>':tab===0?overview(j):tab===1?mapView():tracker()}</div>
 <details><summary>How skill coverage works</summary><p>Each distinct tracked skill mentioned in the listing counts once. Coverage divides matches by the number of tracked skills in that posting. A dash means no recognized terms. Simulated skills never change your resume.</p><p>Keyword matching can miss synonyms, alternatives and context. Requirement labels are estimates. Confirm them against the source. This score measures word overlap, not eligibility or hiring odds.</p><p>${skills.length} tracked terms · ${skills.join(', ')}</p></details></section></div>`
 $('.rail').scrollLeft=pos
}
function overview(j){
 const {terms,all,hit,missing,left,pct,base}=stats(j)
 const flags=pieces(j.text).filter(t=>/graduat|GPA|sponsor|authoriz|visa|enroll|major|degree|year[s]? of|citizen|relocat|on.site|hybrid|remote|\$|per hour|deadline|must|eligible|eligibility|class of|junior|senior|20[2-3]\d/i.test(t))
 const top=left.find(k=>terms[k].mode==='Required')||left[0]
 const proof=analyze(data.profile)
 return `<div class="score"><div class="ring"><svg viewBox="0 0 100 100" fill="none" stroke-width="7" aria-hidden="true"><defs><linearGradient id="arc"><stop stop-color="#70d7ff"/><stop offset="1" stop-color="#ae92ff"/></linearGradient></defs><circle cx="50" cy="50" r="44" stroke="#ffffff20"/><circle cx="50" cy="50" r="44" pathLength="100" stroke="url(#arc)" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="${100-(pct||0)}"/></svg><strong>${percent(pct)}</strong></div><div><small>${sim.size?'Simulated · '+percent(base)+' original':'Skill coverage'}</small><h2>${esc(j.name)}</h2><p>${esc(j.company)} · ${all.length?(all.length-left.length)+' of '+all.length+' skills covered':'No tracked skills detected'}</p></div></div>
 <div class="tiles"><div><section class="panel"><div class="row"><h3>Resume matches</h3>${button('edit','Edit listing','link')}</div>${pills(hit)||'No matching terms yet.'}
 ${missing.length?'<div class="rule"><h3>What if you learned…</h3><p>Select a skill to simulate it across all listings.</p>'+['Required','Preferred','Mentioned'].map(mode=>{let a=missing.filter(k=>terms[k].mode===mode);return a.length?'<div class="stack"><p>'+mode+'</p><div>'+a.map(toggle).join('')+'</div></div>':''}).join('')+'</div>':''}
 <details><summary>See the evidence</summary>${all.map(k=>'<div class="rule"><b>'+k+' · '+terms[k].mode+'</b><p>Listing · '+esc(terms[k].line)+'</p><p>Resume · '+esc(proof[k]?.line||'No mention found')+'</p></div>').join('')||'Review the listing.'}</details></section></div>
 <div><section class="panel"><small>Check before applying</small><h3>Requirements & logistics</h3>${flags.map(t=>'<blockquote>'+esc(t)+'</blockquote>').join('')||'Review the full posting manually.'}${demoSource(j)}<details><summary>${demoSource(j)?'Posting summary':'Full listing'}</summary><pre>${esc(j.text)}</pre></details></section>
 <section class="panel"><small>Resume check</small><h3>${top?'Review '+top:'Check the context'}</h3><p>${top?'If you have used '+top+', name the project and what you achieved. Otherwise, look for a way to practice it.':'Review the original posting for degree, location and experience rules. A keyword match alone cannot establish eligibility.'}</p>${button('tab:1','Compare skill gaps →','link')}</section></div></div>`
}
function mapView(){
 const scores=data.jobs.map(stats)
 const gaps=skills.map(k=>[k,scores.filter(s=>s.missing.includes(k)).length,scores.filter(s=>s.missing.includes(k)&&s.terms[k].mode==='Required').length]).filter(a=>a[1]).sort((a,b)=>b[1]-a[1]||b[2]-a[2])
 return `<div class="panel"><small>Across ${scores.length} listings</small><h2>What to learn next</h2><p>${gaps.length?gaps[0][0]+' appears in '+gaps[0][1]+' of '+scores.length+' listings and is missing from your resume.':'No tracked gaps found.'} Select skills to simulate their impact.</p>
 ${gaps.map(([k,n,r])=>'<div class="skill"><div>'+toggle(k)+'<div class="muted">'+r+' required</div></div>'+bar(100*n/scores.length)+'<b>'+n+' / '+scores.length+'</b></div>').join('')}</div>
 <div class="panel"><h3>Resume → simulation</h3>${scores.map((s,i)=>'<div class="row rule"><b>'+esc(data.jobs[i].name)+'</b><strong>'+percent(s.base)+' → '+percent(s.pct)+'</strong></div>'+bar(s.pct)).join('')}</div>`
}
function tracker(){
 const jobs=data.jobs, applied=jobs.filter(j=>j.status!=='Saved').length
 return '<div class="panel"><small>Application pipeline</small><h2>Compare & track</h2><p>'+applied+' of '+jobs.length+' past the saved stage</p>'+bar(100*applied/jobs.length)+statuses.map(k=>'<span class="pill sim">'+k+' · '+jobs.filter(j=>j.status===k).length+'</span>').join('')+jobs.map((j,i)=>{let s=stats(j);return `<div class="track"><div class="row">${button('select:'+i,esc(j.name),'link')}<select aria-label="Status for ${esc(j.name)}" data-i="${i}">${statuses.map(k=>'<option '+(k===j.status?'selected':'')+'>'+k+'</option>').join('')}</select></div><div class="row"><span class="muted">${esc(j.company)}</span><strong>${percent(s.pct)}</strong></div>${bar(s.pct)}<p>${s.all.length?s.left.length?'Missing · '+s.left.join(', '):'All tracked skills covered':'No tracked terms'}</p>${pieces(j.text).filter(x=>/\$|per hour/.test(x)).map(t=>'<p>'+esc(t)+'</p>').join('')}</div>`}).join('')+'</div>'
}
function form(a){
 const profile=['profile','start'].includes(a), j=a==='edit'?data.jobs[idx]:null
 modal.innerHTML=`<form><div class="row"><h2>${profile?'Resume':j?'Edit listing':'New listing'}</h2>${button('close','Close','link')}</div>
 ${profile?'<p>Paste resume text without contact details. Personal workspaces are stored on this device. Starting a workspace removes sample listings.</p><input type="file" accept=".txt,.pdf" aria-label="Import text or PDF"><small id="msg">For PDF import only, the browser loads PDF.js from jsDelivr. Parsing happens locally. You can also copy and paste.</small>':'<label>Role<input required name="role" maxlength="95" value="'+esc(j?.name||'')+'"></label><label>Company / location<input required name="org" maxlength="100" value="'+esc(j?.company||'')+'"></label>'}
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
 for(let i=1;i<=doc.numPages;i++){const p=await doc.getPage(i);t+=(await p.getTextContent()).items.map(v=>v.str+(v.hasEOL?'\n':' ')).join('')}
 if(!t.trim())throw Error()
 out.value=t
 }
 msg.textContent='Check the imported text before saving.'
 }catch{msg.textContent='Could not read this file. Copy the resume text and paste below.'}
 }
 modal.querySelector('form').onsubmit=e=>{
 e.preventDefault();let f=new FormData(e.target),body=f.get('body').trim()
 if(!body||(!profile&&(!f.get('role').trim()||!f.get('org').trim())))return alert('Fill in each field.')
 if(profile){if(a==='start'){data={jobs:data.jobs.filter(j=>j.source===undefined),demo:false};idx=0}data.profile=body}
 else{let r={name:f.get('role'),company:f.get('org'),text:body,status:j?.status||'Saved'};if(j)data.jobs[idx]=r;else idx=data.jobs.push(r)-1}
 sim.clear();tab=0;modal.close();save();render()
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return
 e.preventDefault();const [a,k]=b.dataset.act.split(':')
 if(a==='close')return modal.close()
 if(['profile','start','job','edit'].includes(a))return form(a)
 if(a==='samples'){
 const extra=sample().jobs.filter(j=>!data.jobs.some(x=>x.source===j.source))
 if(!extra.length)return alert('All four samples are already loaded.')
 idx=data.jobs.length;data.jobs.push(...extra);sim.clear();tab=0;save()
 }
 if(a==='tab')tab=+k
 if(a==='select'){idx=+k;tab=0}
 if(a==='toggle'){if(sim.has(k))sim.delete(k);else sim.add(k)}
 if(a==='reset')sim.clear()
 if(a==='delete'&&confirm('Remove this listing?')){data.jobs.splice(idx,1);idx=0;modal.close();sim.clear();save()}
 if(a==='clear'&&confirm('Remove your resume and all saved jobs from this browser?')){localStorage.removeItem(key);location.reload();return}
 render()
 if(['tab','select','samples'].includes(a))$('#view').classList.add('appear')
 if(a==='select'&&matchMedia('(max-width:760px)').matches)$('.tabs').scrollIntoView({block:'start'})
 if(a==='toggle')document.querySelector('[data-act="toggle:'+k+'"]')?.focus({preventScroll:true})
})
if(root)root.onchange=e=>{if(e.target.matches('select')){data.jobs[e.target.dataset.i].status=e.target.value;save();render()}}
init()
