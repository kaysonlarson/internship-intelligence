const $=s=>document.querySelector(s), root=$('#workspace'), modal=$('dialog')
const present=location.search.includes('present')
if(present)$('nav').innerHTML=(location.search.includes('saved')?'<a href="app.html?present">Sample demo</a>':'<a href="app.html?present&saved">Use saved workspace</a>')+'<a class="outline" href="presentation.html">← Back to presentation</a>'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const skills='Excel|Tableau|Canva|SQL|Python|Power BI|Google Sheets|CRM|KIPU|Adobe Firefly|Photoshop|DaVinci Resolve|Premiere Pro|Salesforce|HubSpot|Social media|Google Analytics|Google Ads|Meta Ads|A/B testing|HTML|CSS|JavaScript|Java|C++|React|GitHub|Figma|Illustrator|InDesign|PowerPoint|Microsoft Office|Outlook|WordPress|SEO|SEM|Email marketing|Market research|Financial analysis|Business development|Communication|Presentations|Leadership|Teamwork|Project management|Data analysis|Data visualization|Copywriting|Content creation|Event planning|Customer service|Sales|Research|Accounting|Budgeting|Forecasting|Financial modeling|Bloomberg|VBA|Pivot tables|Jira|Asana|Slack|Notion|Adobe Creative Cloud|Mailchimp|TikTok|Instagram|LinkedIn Ads|Public relations|Google Workspace|AWS|Snowflake|Looker|SPSS|SAS|Funnel analysis'.split('|')
const aliases={CRM:'customer relationship management',SQL:'mysql|postgresql|structured query language','Power BI':'powerbi','Google Analytics':'ga4',Presentations:'presentation|public speaking',Communication:'communications',Salesforce:'salesforce.com',SEO:'search engine optimization','Data analysis':'data analytics|analyze data', 'Pivot tables':'pivot table','Microsoft Office':'ms office|microsoft 365'}
const pattern=k=>new RegExp('(?:^|[^a-z0-9])(?:'+[k,...(aliases[k]||'').split('|').filter(Boolean)].map(x=>x.replaceAll('+','\\+').replaceAll('.','\\.').replaceAll(' ','\\s+')).join('|')+')(?![a-z0-9])','i')
const scan=t=>skills.filter(k=>pattern(k).test(t))
const pieces=t=>t.split(/\n+|(?<=[.!?])\s+/).filter(s=>s.trim())
const sample=()=>({profile:'Marketing student • Expected May 2028\nUsed Excel and Tableau to track results.\nCreated Canva graphics and presentations.\nManaged contacts in a CRM. Strong communication skills.',jobs:[
['Growth Marketing Intern','Aster Labs · Boston','Required skills: Excel, Tableau, communication and SQL.\nPreferred: Canva.\nApplicants must graduate between December 2027 and June 2028.\nHybrid in Boston, three days per week. Pay is $26/hour.'],
['Revenue Operations Intern','Fieldwork · Chicago','Use Excel, CRM and SQL to track leads.\nPresentations are part of the weekly review.\nMinimum GPA of 3.0. No visa sponsorship available.'],
['Brand Strategy Intern','Orchard · Seattle','Use Canva and communication skills to build campaigns.\nMarket research and presentations preferred.\nMust be enrolled in a marketing program.'],
['Digital Analytics Intern','Loft · New York','Required: SQL, Excel and Tableau.\nPython or Google Analytics preferred.\nOn-site, 40 hours per week. $30 per hour.']
].map(([name,company,text])=>({name,company,text,status:'Saved'})),demo:true})
const key='shortlist-work-v1'
let data=sample(), idx=0, tab=0, sim=new Set()
if(!present || location.search.includes('saved'))try{data=JSON.parse(localStorage.getItem(key))||data}catch{}
let notice=''
function save(){
 if(present||data.demo)return
 try{localStorage.setItem(key,JSON.stringify(data))}catch{notice='Storage unavailable. Changes will last until refresh.'}
}
const statuses=['Saved','Applied','Interview','Offer','Rejected','Withdrawn']
function stats(j){
 const all=scan(j.text), have=scan(data.profile), hit=all.filter(k=>have.includes(k)), missing=all.filter(k=>!have.includes(k)), left=missing.filter(k=>!sim.has(k))
 return {all,hit,missing,left,pct:all.length?Math.round((all.length-left.length)*100/all.length):null}
}
const percent=n=>n===null?'—':n+'%'
const bar=n=>'<div class="bar"><i style="width:'+(n||0)+'%"></i></div>'
const button=(action,title,cls='outline')=>'<button class="'+cls+'" data-act="'+action+'">'+title+'</button>'
const pills=(arr,cls='')=>arr.map(k=>'<span class="pill '+cls+'">'+k+'</span>').join(' ')
const toggle=k=>button('toggle:'+k,(sim.has(k)?'✓ ':'+ ')+k,'pill '+(sim.has(k)?'sim':'gap'))
function render(){
 const jobs=data.jobs,j=jobs[idx], prof=scan(data.profile)
 root.innerHTML=`<div class="row"><div><label>Shortlist / ${data.demo?'Fictional demo':'My workspace'}</label><h1>Internship desk</h1></div><div class="row">${data.demo?button('start','Use my resume','btn'):button('profile','Edit resume')}${button('job','+ Add listing',data.demo?'outline':'btn')}</div></div>
 <p class="muted spacer">${present?'Presentation mode · Changes reset on reload.':data.demo?'Sample resume and jobs. Demo changes reset on reload.':'Saved in this browser only. Clear your data on shared devices.'} ${notice}</p>
 ${sim.size?'<div class="panel row sim"><b>Simulating • '+[...sim].join(', ')+'</b>'+button('reset','Reset simulation')+'</div>':''}
 <div class="layout"><aside><div class="row"><label>Listings / ${jobs.length}</label>${button('profile','Resume · '+prof.length+' skills','link')}</div><div class="rail">${jobs.map((r,i)=>{let s=stats(r);return button('select:'+i,`<b>${esc(r.name)}</b><br><small>${esc(r.company)}</small>${bar(s.pct)}<div class="row"><small>${esc(r.status)}</small><b>${percent(s.pct)}</b></div>`,'role '+(i===idx?'active':''))}).join('')}</div>
 ${data.demo||present?'':button('clear','Clear local data','red')}</aside>
 <section><div class="tabs">${['Overview','Skill map','Compare & track'].map((k,i)=>button('tab:'+i,k,tab===i?'active':'')).join('')}</div>
 ${!j?'<div class="panel"><h2>Add a real posting.</h2><p>Paste the full job description, including qualifications.</p>'+button('job','Add listing','btn')+'</div>':tab===0?overview(j):tab===1?mapView():tracker()}
 <details><summary>How is this calculated?</summary><p>Coverage is the share of distinct tracked skills mentioned in a listing that also appear in the resume, plus any simulated skills. All mentions count equally, including preferences. A dash means no tracked skills were found. This cannot predict hiring or verify eligibility. Review the wording for exceptions, missing synonyms and context.</p><p>${skills.length} tracked terms · ${skills.join(', ')}</p></details></section></div>`
}
function overview(j){
 let {all,hit,missing,left,pct}=stats(j)
 let flags=pieces(j.text).filter(t=>/graduat|GPA|sponsor|authoriz|visa|enroll|major|degree|year[s]? of|citizen|relocat|on.site|hybrid|remote|\$|per hour|deadline|must|eligible|eligibility|class of|junior|senior|20[2-3]\d/i.test(t))
 return `<div class="stats"><div class="ring" style="--p:${pct||0}%"><b>${percent(pct)}</b></div><div><label>${sim.size?'Simulated ':''}Skill coverage</label><h2>${esc(j.name)}</h2><p>${all.length?(all.length-left.length)+' of '+all.length+' skills covered'+(sim.size?' · '+hit.length+' on resume':''):'No tracked skills detected'}</p></div></div>
 <div class="panel"><div class="row"><h3>Resume matches</h3>${button('edit','Edit listing','link')}</div>${pills(hit)||'No matching terms yet.'}
 ${missing.length?'<h3>What if you learned…</h3><p class="muted">Select a skill to simulate it across all listings.</p>'+missing.map(toggle).join(''):''}
 <details><summary>See the evidence</summary>${all.map(k=>'<p><b>'+k+'</b></p>'+[j.text,data.profile].map((t,i)=>'<small>'+(i?'Resume':'Listing')+'</small><p>'+esc(pieces(t).find(a=>pattern(k).test(a))||'No mention found')+'</p>').join('')).join('')||'Review the full listing below.'}</details></div>
 <div class="panel"><label>Check before applying</label><h3>Requirements & logistics</h3>${flags.map(t=>'<blockquote>'+esc(t)+'</blockquote>').join('')||'No obvious flags. Check the full text.'}<details><summary>Full listing</summary><pre>${esc(j.text)}</pre></details></div>`
}
function mapView(){
 const scores=data.jobs.map(stats)
 const gaps=skills.map(k=>[k,scores.filter(s=>s.missing.includes(k)).length]).filter(a=>a[1]).sort((a,b)=>b[1]-a[1])
 return `<div class="panel"><label>Across ${scores.length} listings</label><h2>What to learn next</h2><p>${gaps.length?gaps[0][0]+' appears in '+gaps[0][1]+' listings and is missing from your resume.':'No tracked gaps found.'} Select skills to see how coverage changes.</p>
 ${gaps.map(([k,n])=>'<div class="skill"><div>'+toggle(k)+'</div>'+bar(100*n/scores.length)+'<b>'+n+' / '+scores.length+'</b></div>').join('')}</div>
 <div class="panel"><h3>Resume → simulation</h3>${scores.map((s,i)=>'<p>'+esc(data.jobs[i].name)+' · <b>'+s.hit.length+' → '+(s.all.length-s.left.length)+' / '+s.all.length+'</b></p>'+bar(s.pct)).join('')}</div>`
}
function tracker(){
 return '<div class="panel"><label>Application pipeline</label><h2>Compare listings</h2>'+statuses.map(k=>'<span class="pill sim">'+k+' · '+data.jobs.filter(j=>j.status===k).length+'</span>').join('')+data.jobs.map((j,i)=>{let s=stats(j);return `<div class="spacer"><div class="row">${button('select:'+i,esc(j.name),'link')}<select aria-label="Status for ${esc(j.name)}" data-i="${i}">${statuses.map(k=>'<option '+(k===j.status?'selected':'')+'>'+k+'</option>').join('')}</select></div><small>${esc(j.company)}</small>${bar(s.pct)}<b>${percent(s.pct)}</b> · ${s.all.length?s.left.join(', ')||'All tracked skills covered':'No tracked terms'}</div>`}).join('')+'</div>'
}
function form(a){
 const profile=['profile','start'].includes(a), j=a==='edit'?data.jobs[idx]:null
 modal.innerHTML=`<form><div class="row"><h2>${profile?'Resume':j?'Edit listing':'New listing'}</h2>${button('close','Close','link')}</div>
 ${profile?'<p>Paste resume text without contact details. Personal workspaces are stored on this device. Starting a workspace removes sample listings.</p><input type="file" accept=".txt,.pdf" aria-label="Import text or PDF"><small id="msg">For PDF import only, the browser loads PDF.js from jsDelivr. Parsing happens locally. You can also copy and paste.</small>':'<label>Role<input required name="role" maxlength="95" value="'+esc(j?.name||'')+'"></label><label>Company / location<input required name="org" maxlength="100" value="'+esc(j?.company||'')+'"></label>'}
 <label for="bodyText">${profile?'Resume text':'Job description'}</label><textarea id="bodyText" required name="body">${esc(profile?(a==='start'?'':data.profile):j?.text||'')}</textarea><div class="row"><button class="btn">Save ${profile?'resume':'listing'}</button>${j?button('delete','Delete listing','red'):''}</div></form>`
 modal.showModal()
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
 if(profile){if(a==='start'){data={jobs:[],demo:false};idx=0}data.profile=body}
 else{let r={name:f.get('role'),company:f.get('org'),text:body,status:j?.status||'Saved'};if(j)data.jobs[idx]=r;else idx=data.jobs.push(r)-1}
 sim.clear();tab=0;modal.close();save();render()
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return
 e.preventDefault();const [a,k]=b.dataset.act.split(':')
 if(a==='close')return modal.close()
 if(['profile','start','job','edit'].includes(a))return form(a)
 if(a==='tab')tab=+k
 if(a==='select'){idx=+k;tab=0}
 if(a==='toggle'){if(sim.has(k))sim.delete(k);else sim.add(k)}
 if(a==='reset')sim.clear()
 if(a==='delete'&&confirm('Remove this listing?')){data.jobs.splice(idx,1);idx=0;modal.close();sim.clear();save()}
 if(a==='clear'&&confirm('Remove your resume and all saved jobs from this browser?')){localStorage.removeItem(key);location.reload();return}
 render()
})
root.onchange=e=>{if(e.target.matches('select')){data.jobs[e.target.dataset.i].status=e.target.value;save();render()}}
render()
