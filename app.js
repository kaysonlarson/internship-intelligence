const $=s=>document.querySelector(s), root=$('#workspace'), modal=$('dialog')
const present=location.search.includes('present')
if(root&&present)root.classList.add('showcase')
if(present)$('nav').innerHTML='<a href="presentation.html">Introduction</a><a class="outline" href="presentation.html#lessons">Takeaways →</a>'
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
'https://directjobhub.com/job/market-intelligence-sales-associate-internship-at-s-p-global-1p8mu81bn',
'https://job-boards.greenhouse.io/nflcareers/jobs/5476742008',
'https://itron.wd5.myworkdayjobs.com/en-US/Itron/job/Intern---Marketing-Communications---Sales-Enablement--Summer-2027-_JR102950-1']
const sample=()=>({grad:'2028-05',gpa:'3.1',profile:"Alex Morgan\nSpokane, WA | (509) 555-0148 | alex.morgan@example.com\n\nEducation\nGonzaga University | Spokane, WA   Expected May 2028\nBachelor of Business Administration in Marketing | GPA: 3.1/4.0\nRelevant coursework: Consumer Behavior, Business Analytics, Marketing Research, Information Systems\n\nProfessional Experience\nRiverbend Community Events | Spokane, WA   May 2026 – Present\nBusiness Development Intern\n• Coordinated check-in for 180 guests at four campus events, scheduling 12 volunteers across two shifts.\n• Logged 35 sponsor conversations in a CRM and scheduled follow-up calls with 12 local businesses.\n• Designed event graphics in Canva and Photoshop for four campus events and gave presentations to sponsors.\n• Used Excel for audience research, comparing sign-ups by referral source and tracking trends in Tableau.\n• Wrote a sponsor outreach guide that the team used for training three new volunteers.\n\nNorthline Outfitters | Salt Lake City, UT   May 2025 – August 2025\nSales Associate\n• Helped customers compare hiking gear based on their trip plans, budget and previous experience.\n• Reviewed weekly sales reports in Excel to identify which products needed to be restocked before weekends.\n• Photographed new arrivals and edited product images in Photoshop for the store's weekly email.\n• Collected questions from customers and worked with the store manager to update the rental guide.\n\nProjects\nCampus Coffee Survey | Marketing Research   Fall 2026\n• Surveyed 86 students about coffee purchases and grouped responses by price, location and wait time.\n• Built a Tableau dashboard to compare buying habits across class years and recommended a morning pickup window.\n\nLeadership and Activities\nStudent Finance Mentors | Volunteer Instructor   January 2026 – May 2026\n• Taught high school students how to compare risk across stocks and bonds using a mock investment portfolio.\n• Created weekly presentations and practice worksheets with two other instructors.\nClub Baseball | Team Member   September 2024 – Present\n• Organized travel and equipment pickup for a 22-player roster across six away games.\n\nSkills\nTools: Excel, Tableau, Google Sheets, CRM, Canva, Photoshop, Adobe Premiere Pro\nStrengths: Sponsor communication, event organization, team collaboration, public speaking\nInterests: Sports marketing, outdoor photography, baseball",demo:true,jobs:[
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
 ,['2027 Undergraduate Summer Intern (CA)','NFL · Inglewood, CA',`Required: Undergraduate junior (rising senior) graduating Winter 2027 or Spring 2028. Minimum GPA of 3.0.
Required: Word, PowerPoint, Excel, Outlook, Teams, organization and communication.
Preferred: Interest in sports, media or entertainment.
Full-time on site June 7 to August 13, 2027. Application deadline: December 22, 2026 at 11:59 PM Pacific.`,'2026-12-22'],
['Marketing Communications & Sales Enablement Intern','Itron · Liberty Lake, WA / Raleigh, NC',`Required: At least two years of coursework in marketing, communications or a related degree program. Must be currently enrolled.
Required: Writing, communication, organization, attention to detail, Word, Excel and PowerPoint. Must be willing to learn Power BI.
Preferred: Workfront, Teams, SharePoint, Power BI and Power Automate.
Responsibilities: Develop marketing campaigns, write sales materials, coordinate trade shows and support training and lead follow-up.
Summer 2027, about 10 weeks, 40 hours per week. Hybrid with two to three days on site. $15.87 - $44.23 per hour.`]
].map(([name,company,text,deadline=''],source)=>({name,company,text,source,deadline,status:'Saved'}))})
const key='shortlist-work-v1'
const demoKey=key+'-demo-v2'
let data=sample(),idx=1,tab=3,notice=''
function sameJob(a,b){
 if(a.source!==undefined&&a.source===b.source)return true
 const x=sourceURL(a),y=sourceURL(b)
 return !!(x&&y&&jobKey(x)===jobKey(y))
}
function readDemo(){
 const list=JSON.parse(localStorage.getItem(demoKey)||'null')
 if(Array.isArray(list))return list
 const jobs=sample().jobs
 const legacy=JSON.parse(localStorage.getItem(key+'-jobs')||'[]')
 if(Array.isArray(legacy))for(const j of legacy){
 const old=jobs.find(x=>sameJob(x,j))
 if(old)Object.assign(old,j,{deadline:j.deadline||old.deadline})
 else jobs.push(j)
 }
 return jobs
}
function loadWorkspace(){
 try{
 const personal=!present&&JSON.parse(localStorage.getItem(key)||'null')
 if(personal&&Array.isArray(personal.jobs)&&typeof personal.profile==='string'){
 data=personal
 if(!data.classListings26){
 for(const listing of sample().jobs.slice(4)){
 const found=data.jobs.find(x=>sameJob(x,listing))
 if(!found)data.jobs.push(listing)
 else if(!found.deadline&&listing.deadline)found.deadline=listing.deadline
 }
 data.classListings26=true
 }
 idx=0
 }else{
 data.jobs=readDemo()
 idx=Math.max(0,data.jobs.findIndex(j=>j.source===1))
 }
 }catch{notice='Browser storage unavailable. Changes may not persist.'}
}
function save(){
 try{
 if(data.demo)localStorage.setItem(demoKey,JSON.stringify(data.jobs))
 else localStorage.setItem(key,JSON.stringify(data))
 notice=''
 return true
 }catch{
 notice='Could not save. Check browser storage before closing.'
 toast(notice)
 return false
 }
}
function copyForClass(){
 const jobs=readDemo()
 for(const j of data.jobs){
 const {notes,...listing}=j
 const found=jobs.find(x=>sameJob(x,j))
 if(found)Object.assign(found,listing)
 else jobs.push(listing)
 }
 localStorage.setItem(demoKey,JSON.stringify(jobs))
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
 const hit=all.filter(k=>have[k]),missing=all.filter(k=>!have[k])
 return {terms,all,hit,missing}
}
const bar=n=>'<div class="bar"><i style="width:'+(n||0)+'%"></i></div>'
const button=(action,title,cls='outline')=>'<button type="button" class="'+cls+'" data-act="'+action+'">'+title+'</button>'
const pills=a=>a.map(k=>'<span class="pill">✓ '+k+'</span>').join('')
const initials=j=>'<span class="initial '+(j.source===0?'':j.source?'sp':'other')+'">'+esc(j.company.startsWith('S&P')?'SP':j.company.slice(0,2).toUpperCase())+'</span>'
function listingURL(raw){
 try{
 const u=new URL(raw.trim())
 if(!/^https?:$/.test(u.protocol)||u.username||u.password||!u.hostname.includes('.')||u.pathname==='/'&&!u.search&&!u.hash||/\/(?:userhome|applications|candidatehome|login|signin|myapplications)(?:[/?_]|$)/i.test(u.pathname)||[...u.searchParams.keys()].some(k=>/password|token|signature|session/i.test(k)))return ''
 return u.href
 }catch{return ''}
}
const sourceURL=j=>listingURL(j?.url||sources[j?.source]||'')
const demoSource=j=>sourceURL(j)?'<a class="link" href="'+esc(sourceURL(j))+'" target="_blank" rel="noopener noreferrer">Open posting ↗︎</a>':''
function jobKey(url){
 const u=new URL(postingLink(url))
 for(const k of [...u.searchParams.keys()])if(/^(utm_|trk|trackingId|refId|gh_src|source$|ref$)/i.test(k))u.searchParams.delete(k)
 u.searchParams.sort()
 return u.hostname.replace(/^www\./,'')+u.pathname.replace(/\/$/,'')+u.search+(u.hash.startsWith('#/')?u.hash:'')
}
function validDay(y,m,d){
 const date=new Date(Date.UTC(+y,+m-1,+d))
 return +y>=2000&&+y<2100&&date.getUTCMonth()===+m-1&&date.getUTCDate()===+d?date.toISOString().slice(0,10):''
}
function findDeadline(body){
 const hits=new Map(),months='jan feb mar apr may jun jul aug sep oct nov dec'.split(' ')
 const text=body.replace(/end date\s*:\s*(.{4,30}?)\s*\(\d+\+? days? left to apply\)/gi,'Posting end date: $1').replace(/\s+/g,' ')
 const label=/\b(?:applications? (?:will be |are )?(?:accepted|open) (?:through|until)|(?:submit (?:your )?application|applications? must be submitted|please apply) (?:no later than|by)|apply no later than|(?:job )?posting (?:expiration date|expires)|application(?:s)?(?:\s+submission)?\s+(?:deadline|due|clos(?:es?|ing|ure)|end date|accepted (?:through|until)|must be (?:received|submitted) by)|apply (?:by|before|until|through)|last (?:date|day) to apply|(?:posting|job|position|vacancy) (?:end date|closes|closing date)|(?:application )?closing date|deadline(?: to apply| for applications)?|accepting applications (?:through|until))\b/gi
 for(const m of text.matchAll(label)){
 const rest=text.slice(m.index+m[0].length,m.index+m[0].length+90)
 const dm=rest.match(/^[\s:.,–—-]*(?:(?:on|is|of|by|date|at|the|sun\w*|mon\w*|tue\w*|wed\w*|thu\w*|fri\w*|sat\w*|[0-9]{1,2}:[0-9]{2}|[ap]\.?m\.?|[ecmp][sd]?t)[\s,:.-]+)*?(?:(20\d\d)-(\d{1,2})-(\d{1,2})|(\d{1,2})[/-](\d{1,2})[/-](20\d\d)|([a-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(20\d\d)|(\d{1,2})\s+([a-z]{3,9})\.?,?\s+(20\d\d))\b/i)
 if(!dm)continue
 const month=dm[7]||dm[11]
 if(month&&!/^(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|jun(e)?|jul(y)?|aug(ust)?|sep(t(ember)?)?|oct(ober)?|nov(ember)?|dec(ember)?)$/i.test(month))continue
 const day=dm[1]?validDay(dm[1],dm[2],dm[3]):dm[4]?validDay(dm[6],dm[4],dm[5]):validDay(dm[9]||dm[12],months.indexOf((dm[7]||dm[11]).toLowerCase().slice(0,3))+1,dm[8]||dm[10])
 if(day)hits.set(day,m[0]+dm[0])
 }
 if(hits.size===1){const [day,quote]=[...hits][0];return {day,quote}}
 return {day:'',quote:hits.size?'Multiple deadlines found. Choose the right one.':/rolling basis|until filled|rolling (?:admissions|applications|deadline)/i.test(text)?'Rolling applications. Check the posting regularly.':'No clear deadline found. Leave blank if unknown.'}
}
function init(){
 const theme=$('.theme')
 function icon(){
 const light=document.documentElement.dataset.theme==='light'
 theme.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">'+(light?'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>')+'</svg>'
 theme.title=light?'Dark mode':'Light mode'
 }
 icon();theme.onclick=()=>{let value=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=value;try{localStorage.setItem('sl-theme',value)}catch{}icon()}
 if(!present)document.querySelectorAll('nav a')[root?1:$('.deck')?2:0].setAttribute('aria-current','page')
 if(root){loadWorkspace();render();return}
 if(!$('.hero'))return
 const art=$('.art')
 if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 $('.hero').onpointermove=e=>{art.style.setProperty('--x',(e.clientX/innerWidth-.5)*30+'px');art.style.setProperty('--y',(e.clientY/innerHeight-.5)*22+'px')}
 }
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(items=>items.forEach(i=>{if(i.isIntersecting){i.target.classList.add('in');observer.unobserve(i.target)}}));document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}
 const choices=[...document.querySelectorAll('[data-example]')]
 if(choices.length){
 const example=sample()
 const show=button=>{
 const design=button.dataset.example==='1',job=example.jobs[Number(button.dataset.example)]
 const bullet=example.profile.split('\n').find(line=>line.includes(design?'event graphics':'sponsor conversations'))
 for(const item of choices){
 item.setAttribute('aria-pressed',String(item===button))
 item.className=item===button?'primary':'secondary'
 }
 const check=design?'The job requires PowerPoint. Alex lists Canva and Photoshop, so PowerPoint is still worth checking.':'The job involves tracking prospects in a CRM. Alex has done that with sponsors. Cold calling is still worth checking.'
 $('#preview').innerHTML='<small>'+esc(job.company)+'</small><h3>'+esc(job.name)+'</h3><small>Check the fit</small><p>'+check+'</p><small>Lead with this experience</small><blockquote>'+esc(bullet.slice(2))+'</blockquote><a href="app.html?present" class="link">Explore the sample dashboard →</a>'
 }
 choices.forEach(item=>item.onclick=()=>show(item))
 show(choices[0])
 return
 }
 const draw=k=>{
 const rows=data.jobs.filter(j=>stats(j).terms[k])
 $('#preview').innerHTML='<small>Sample listings · '+esc(k)+'</small>'+rows.map(j=>'<section><div class="row"><b>'+esc(j.company.split(' ·')[0])+'</b><strong>'+stats(j).terms[k].mode+'</strong></div><p>'+esc(j.name)+'</p></section>').join('')+'<a href="app.html?present" class="link">Open sample dashboard →</a>'
 }
 draw('PowerPoint')
 $('#simulate').onclick=e=>{
 const next=e.currentTarget.getAttribute('aria-pressed')!=='true'
 e.currentTarget.setAttribute('aria-pressed',String(next))
 e.currentTarget.textContent=next?'Compare PowerPoint':'Compare multitasking'
 draw(next?'Multitasking':'PowerPoint')
 }
}
const sections=['Analyzer','Skill tree','Tracker','Dashboard','Resume builder','Interview prep','Prep sheet','Resume builder','AI Coach']
const symbols=[
 'M3 7V3h4m10 0h4v4m0 10v4h-4M7 21H3v-4M3 12h18',
 'M12 6v6M5 18v-6h14v6M9 2h6v4H9zM2 18h6v4H2zm14 0h6v4h-6z',
 'M3 5h18v14H3zM9 5v14m6-14v14',
 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
 'M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h3',
 'M3 4h18v13H9l-6 4zM7 9h10m-10 4h6']
symbols.push('M6 4h12v18H6zM9 2h6v5H9zm0 11 2 2 4-5')
symbols.push('M4 3h12v7M4 3v18h12v-4M8 7h4M8 11h3m0 7 1-4 7-7 3 3-7 7z')
symbols.push('M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z')
Object.assign(symbols,{
 0:'M3 8V5Q3 3 5 3H8 M16 3H19Q21 3 21 5V8 M21 16V19Q21 21 19 21H16 M8 21H5Q3 21 3 19V16 M7 15v-3m5 3V7m5 8v-5',
 2:'M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Z M8 2v4m8-4v4M3 9h18M8 15l3 3 5-6',
 3:'M3 4q0-1 1-1h5q1 0 1 1v7q0 1-1 1H4q-1 0-1-1z M14 4q0-1 1-1h5q1 0 1 1v3q0 1-1 1h-5q-1 0-1-1z M3 17q0-1 1-1h5q1 0 1 1v3q0 1-1 1H4q-1 0-1-1z M14 13q0-1 1-1h5q1 0 1 1v7q0 1-1 1h-5q-1 0-1-1z',
 5:'M8 6a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0Z M5 11v1a7 7 0 0 0 14 0v-1M12 19v3M9 22h6',
 7:'M17 6V4q0-2-2-2H5Q3 2 3 4v16q0 2 2 2h10 M7 7h6M7 11h3M12 19l1-4 7-7 3 3-7 7zM18 10l3 3',
 8:'M10 4Q11 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4ZM19 2v6M16 5h6M19 17v4M17 19h4'
})
const glyph=i=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linejoin="round" stroke-linecap="round"><path d="'+symbols[i]+'"/></svg>'
let compact=false,focusSkill='',timer
const notes=new WeakMap()
function note(j){
 if(!notes.has(j))notes.set(j,{n:0,answers:[],feedback:[],bullet:'',suggestions:{}})
 return notes.get(j)
}
function toast(s){clearTimeout(timer);$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').textContent='',3200)}
// Only compare dates attached to a graduation requirement. A program year,
// an example answer or "undergraduate" in a title is not a cutoff.
function gradCheck(line,date){
 if(/\b(?:preferred|preferably|ideally|recommended|example|e\.g|i\.e|ie:|optional)\b/i.test(line))return
 const month='january|february|march|april|may|june|july|august|september|october|november|december'
 const stamp='(?:('+month+'|spring|fall|summer|winter)\\s+(?:of\\s+)?)?(20[2-4]\\d)\\b'
 const cue=/\b(?:graduat(?:ing|ion|e|ed)(?:\s+(?:date|window|year|range))?|class of|degree(?:\s+(?:completed|completion))?(?=\s+(?:by|between|in|no later|from)))\b/i
 const found=cue.exec(line)
 if(!found)return
 const tail=line.slice(found.index+found[0].length).trim().toLowerCase()
 const prefix=/^[:\s–-]*(?:(?:is|of|in|the|during|must be|expected|at least|between|from|by|no later than|no earlier than|on or before|on or after|on|before|after)\s+)*/.exec(tail)[0]
 const raw=tail.slice(prefix.length)
 const first=new RegExp('^'+stamp).exec(raw)
 if(!first)return
 const rest=raw.slice(first[0].length)
 if(/^\s+(?:internship|program|season|summer intern|undergraduate)\b/.test(rest))return
 const second=new RegExp('^\\s*(?:and|through|to|until|or|[-–—/])\\s*'+stamp).exec(rest)
 const point=(d,end)=>+d[2]*12+(month.split('|').indexOf(d[1])+1||({spring:[1,6],fall:[8,12],summer:[5,9],winter:[1,12]}[d[1]]||[1,12])[+end])
 let lo=point(first,false),hi=point(second||first,true)
 const [year,m]=date.split('-').map(Number),d=year*12+m
 let fail=false
 if(second){
  if(/^\s*or\b/.test(rest))fail=![first,second].some(v=>d>=point(v,false)&&d<=point(v,true))
  else if(lo>hi)return
  else fail=d<lo||d>hi
 }else{
  if(/between|from/.test(prefix)||/^\s*(?:or|and|to|through)\s+(?!earlier|later)/.test(rest))return
  if(/by|no later|on or before/.test(prefix)||/^\s*or earlier/.test(rest))lo=0
  else if(/no earlier|on or after/.test(prefix)||/^\s*or later/.test(rest))hi=Infinity
  else if(/before|after/.test(prefix))return
  fail=d<lo||d>hi
 }
 return {line,fail:!!date&&fail,msg:!date?'Check graduation window':fail?'Check graduation date':'Graduation appears in range'}
}
function eligibility(j){
 const checks=[]
 const date=data.grad||'', gpa=data.gpa??''
 for(const line of pieces(j.text)){
  const min=line.match(/gpa(?:\s+(?:of|at least|is|minimum))*[\s:≥>=]*(\d(?:\.\d+)?)/i)
  if(min&&!/prefer|recommended|maximum/i.test(line)){
   const low=Number(min[1])
   checks.push({line,fail:gpa!==''&&+gpa<low,msg:gpa===''?'Check your GPA':+gpa<low?'GPA below minimum':'GPA meets stated minimum'})
  }
  const graduation=gradCheck(line,date)
  if(graduation)checks.push(graduation)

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
function priorities(){
 const now=new Date(),today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())
 const saved=data.jobs.map((j,i)=>({j,i,flag:eligibility(j).find(r=>r.fail),time:Date.parse(j.deadline)})).filter(x=>x.j.status==='Saved').sort((a,b)=>(a.time||Infinity)-(b.time||Infinity))
 const open=saved.filter(x=>!Number.isFinite(x.time)||x.time>=today)
 const deadline=open.find(x=>x.time),next=open.find(x=>!x.flag&&(!present||x.j.source===1))||open.find(x=>!x.flag),issue=open.find(x=>x.flag)||saved.find(x=>x.time<today)
 const card=(label,line,hint,x)=>button(x?'select:'+x.i:'tab:2','<small>'+label+' <span>↗</span></small><b>'+esc(line)+'</b><span>'+hint+'</span>','priority')
 return '<div class="priorities">'+(next?card('Review next',next.j.name,esc(next.j.company)+(next.time?' · '+due(next.j):''),next):card('Applications','Review your tracker','No unflagged roles waiting'))+
 (deadline?card('Next deadline',deadline.j.name,esc(deadline.j.deadline)+' · '+due(deadline.j),deadline):card('Deadlines','Add a deadline','Add a deadline in Tracker →'))+
 (issue?card('Double-check',issue.j.name,issue.time<today?'Deadline passed':esc(issue.flag.msg),issue):card('Eligibility','Review requirements','No GPA or date conflict detected',next))+'</div>'
}
function highlight(raw,k){
 const re=patterns.get(k)
 if(!re)return esc(raw)
 const rx=new RegExp(re.source.replace('(?:^|[^a-z0-9])','(^|[^a-z0-9])'),'gi')
 let html='',start=0
 for(const m of raw.matchAll(rx)){
 const from=m.index+m[1].length
 const end=m.index+m[0].length
 html+=esc(raw.slice(start,from))+'<mark>'+esc(raw.slice(from,end))+'</mark>'
 start=end
 }
 return html+esc(raw.slice(start))
}
function skillProof(s,k,proof){
 const adj=!proof[k]&&(bridges[k]||[]).find(a=>proof[a]),key=adj||k
 const lines=proof[key]?[...new Set([proof[key].line,...pieces(data.profile).filter(t=>patterns.get(key).test(t))])].slice(0,2):[]
 return '<div class="proofline"><small>From the posting</small><p>'+highlight(s.terms[k].line,k)+'</p>'+
 (lines.length?'<small>'+(adj?'Related experience · '+esc(adj):'From the resume')+'</small>'+lines.map(t=>'<p>'+highlight(t,key)+'</p>').join('')+(adj?'<p>This shows '+esc(adj)+'. Check whether you’ve actually used '+esc(k)+' before adding it.</p>':'')+button('locate:'+key,'Show in resume →','link'):button('inspect:'+k,'See where this skill matters →','link'))+'</div>'
}
function locateSkill(k){
 modal.innerHTML='<div class="row"><small>Original resume</small>'+button('close','Close','link')+'</div><h2>'+esc(k)+'</h2><div class="sourceDoc" tabindex="0">'+highlight(data.profile,k)+'</div>'+button('fromproof','Build tailored resume →','primary')
 modal.showModal()
 const el=$('.sourceDoc'),mark=el.querySelector('mark')
 if(mark)el.scrollTop=mark.offsetTop-el.clientHeight*.37
}
function switchButton(j){
 if(!data.demo||![1,3].includes(j.source))return ''
 const other=data.jobs.findIndex(r=>r.source===(j.source===1?3:1))
 return other<0?'':button('switchrole:'+other,'Switch to '+(j.source===1?'sales':'design')+' ⇄','roleSwitch')
}
function animateResume(focus){
 const selector='#paper text[data-cvrow]',capture=()=>Array.from(document.querySelectorAll(selector))
 const before=new Map()
 for(const el of capture())if(!before.has(el.dataset.cvrow))before.set(el.dataset.cvrow,el.getBoundingClientRect().top)
 render()
 $(focus)?.focus({preventScroll:true})
 if(!before.size||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const offsets=new Map()
 for(const el of capture()){
 const id=el.dataset.cvrow,scale=el.getScreenCTM()?.d
 if(!before.has(id)||!scale)continue
 if(!offsets.has(id))offsets.set(id,(before.get(id)-el.getBoundingClientRect().top)/scale)
 const dy=offsets.get(id)
 if(Math.abs(dy)>1&&Math.abs(dy)<180)el.animate([{transform:'translateY('+dy+'px)',opacity:.38},{transform:'translateY(0)',opacity:1}],{duration:510,easing:'cubic-bezier(.22,.76,.25,1)'})
 }
}
function dashboard(){
 const jobs=data.jobs,sent=jobs.filter(j=>j.status!=='Saved')
 const locations=new Map(),pay=[]
 for(const j of jobs){
  let region=j.company.split(/\s+[·|–—]\s+|,\s*/).slice(1).join(', ')||(/remote/i.test(j.text)?'Remote':'Location unspecified')
  locations.set(region,1+(locations.get(region)||0))
  let m=j.text.match(/\$\s*(\d{1,3}(?:\.\d{1,2})?)(?:\s*(?:-|–|—|to)\s*\$?\s*(\d{1,3}(?:\.\d{1,2})?))?\s*(?:\/\s*|per\s+|an\s+)(?:hour|hr)\b/i)
  if(m)pay.push([j.name,m[0],+m[1]])
 }
 const metric=(n,label)=>'<div><strong>'+n+'</strong><p>'+label+'</p></div>'
 const group=(a,n)=>'<div class="row"><span>'+esc(a)+'</span><b>'+n+'</b></div>'+bar(n*100/jobs.length)
 return `${priorities()}${tree()}<div class="tiles"><div><div class="panel"><div class="row"><h3>Your listings</h3>${button('compare:'+idx,'Compare with AI →','link')}</div>${roleRows()}</div>
 <div class="panel"><h3>Locations</h3>${[...locations].map(([a,n])=>group(a,n)).join('')}<h3 class="rule">Hourly pay</h3>${pay.length?pay.sort((a,b)=>b[2]-a[2]).map(([name,value])=>'<p>'+esc(name)+' · <b>'+esc(value)+'</b></p>').join(''):'<p>No explicit hourly rates found. Include a rate like $23/hr in the description to compare pay.</p>'}</div></div>
 <div><div class="metrics panel">${metric(jobs.length,'Listings')}${metric(sent.length,'Applied or later')}${metric(jobs.filter(j=>eligibility(j).some(r=>r.fail)).length,'Potential conflicts')}</div>
 <div class="panel"><h3>Application stages</h3>${statuses.map(a=>group(a,jobs.filter(j=>j.status===a).length)).join('')}<p>Counts use the current status of each application.</p>${button('tab:2','Update tracker →','link')}</div></div></div>`
}
const practiceIdeas={
 PowerPoint:'Turn a class project into three slides. Show the question, one chart and your recommendation.',
 Multitasking:'Plan two events with overlapping deadlines. Show how you handled a scheduling conflict.',
 'Attention to detail':'Proofread a campaign brief against its source data. Save a checklist of what you corrected.',
 'Data analysis':'Use a spreadsheet to compare registrations across events. Chart one trend and explain it.',
 'Project management':'Build a one-week event plan with owners, deadlines and dependencies.',
 'Problem solving':'Write a short case study on a problem you solved. Include two options and the result.',
 'Cold calling':'Practice a 30-second introduction with a friend and revise it after one objection.',
 'Sales prospecting':'Build a list of five potential customers and explain why each might need the product.',
 Illustrator:'Create a small set of matching vector icons for a campus event.',
 Training:'Make a quick-start guide for a tool you know and have a classmate test it.'
}
function tree(){
 const gaps=gapList()
 if(!gaps.length)return '<div class="panel"><h3>No unmatched terms found</h3><p>Check the posting for requirements outside the tracked skills.</p>'+button('tab:0','Open Analyzer →','primary')+'</div>'
 if(!gaps.some(g=>g.k===focusSkill))focusSkill=gaps[0].k
 const k=focusSkill,order=['Required','Preferred','Mentioned']
 const group=data.jobs.map((j,i)=>({j,i,t:stats(j).terms[k]})).filter(o=>o.t).sort((a,b)=>order.indexOf(a.t.mode)-order.indexOf(b.t.mode))
 const options=gaps.map(g=>'<option '+(k===g.k?'selected ':'')+'value="'+esc(g.k)+'">'+esc(g.k)+' · '+g.count+' '+(g.count===1?'role':'roles')+'</option>').join('')
 const branches=group.map(({j,i,t})=>button('select:'+i,'<span class="branchTop"><small>'+esc(j.company.split(' ·')[0])+'</small><span class="badge '+t.mode+'">'+t.mode+'</span></span><b>'+esc(j.name)+'</b><span class="link">Analyze role →</span>','leaf')).join('')
 const related=(bridges[k]||[]).filter(a=>analyze(data.profile)[a])
 return '<section class="panel skillmap"><div class="row"><h2>Skills to check</h2><select id="mapSkill" aria-label="Explore another skill">'+options+'</select></div><div class="network"><div class="trunk"><small>Not listed on the resume</small><h2>'+esc(k)+'</h2><p>'+group.length+(group.length===1?' listing mentions it.':' listings mention it.')+'</p>'+(related.length?'<div class="adjacent">Related experience<br><b>'+esc(related.slice(0,2).join(' · '))+'</b></div>':'')+'</div><div class="branches">'+branches+'</div></div><div class="practice"><small>Try this</small><p>'+esc(practiceIdeas[k]||'Pick one responsibility from a linked posting and make a small work sample using '+k+'.')+'</p>'+button('plan','Ask AI Coach →','link')+'</div></section>'
}
function roleRows(){
 return data.jobs.map((j,i)=>{
 const s=stats(j),problems=eligibility(j).filter(r=>r.fail)
 const missing=s.missing.filter(k=>s.terms[k].mode==='Required')
 const hint=problems.length?problems[0].msg:missing.length?'Check '+missing.join(' · '):s.hit.length?'Found '+s.hit.slice(0,3).join(' · '):'Review the posting'
 return button('select:'+i,initials(j)+'<span>'+esc(j.name)+'<span class="'+(problems.length?'caution':'muted')+'">'+esc(hint)+'</span></span><span class="link">→</span>','rankbtn jobline')
 }).join('')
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
 const lines=examples.map((c,i)=>`<article class="proof"><div class="row"><small>0${i+1} / ${c.skills.join(' · ')}</small>${button('tab:7','Resume builder ↗','link')}</div><p>${esc(c.line)}</p><details><summary>Why this line?</summary><blockquote>${esc(c.posting)}</blockquote></details></article>`).join('')
 const prompt=angle?'How did you use '+angle.adj+', and what would you need to learn to do the same work with '+key+'?':questions(j)[0]
 return `<div class="pack"><div class="packetHead"><small>${data.demo?'Sample student':'Your resume'} / ${s.hit.length} matching terms</small><h2>${esc(j.name)}</h2><p>${esc(j.company)}</p><div class="actions">${button('print','Print / Save PDF','primary')}${button('download','Download notes','outline')}</div></div>
 <div class="verify ${issues.length?'warning':''}"><div class="row"><b>${issues.length?'Check before applying':'Review the original requirements'}</b>${button('tab:0','Open analyzer →','link')}</div><p>${issues.length?issues.map(x=>esc(x.msg+' · '+x.line)).join('<br>'):'Confirm dates, location and work authorization. A term match cannot verify eligibility.'}</p></div>
 <div class="tiles"><div class="panel"><small>From the resume</small><h3>Lead with this evidence</h3>${lines||'<p>No matching lines found. Add relevant projects or experience to the resume.</p>'}</div>
 <div><div class="panel spotlight"><small>Transferable experience</small><h3>${angle?angle.adj+' → '+key:key?'Check '+key:'Review your examples'}</h3>
 ${angle?'<blockquote>'+esc(analyze(data.profile)[angle.adj].line)+'</blockquote><p>The listing mentions '+key+'. This line shows related experience in '+angle.adj+', but it does not establish '+key+' proficiency.</p>':'<p>Only describe work you have actually done. Verify missing terms against the original posting.</p>'}
 ${gaps.length?'<p><b>Missing from resume</b> · '+gaps.join(', ')+'</p>':''}</div>
 <div class="panel"><small>Prepare one story</small><h3>${esc(prompt)}</h3><p>What did you do yourself? What changed as a result?</p>
 <textarea aria-label="My talking points" id="talking" placeholder="Add your talking points before exporting…" maxlength="1200">${esc(n.talking||'')}</textarea><div class="printnote">${esc(n.talking||'')}</div><p>Notes stay here until you reload. Export to keep them.</p></div></div></div>
 <p class="muted">Built from keyword matches and suggested skill connections.</p></div>`
}
function exportNotes(j){
 const {examples,issues,gaps,related}=brief(j)
 const content=[j.name,j.company,data.demo?'Sample profile':'Personal prep','',...issues.map(r=>r.msg+' — '+r.line),'','Resume evidence',...examples.map(c=>c.skills.join(', ')+' — '+c.line+'\nListing: '+c.posting),'','Missing terms: '+(gaps.join(', ')||'None detected'),...related.map(r=>r.adj+' may be relevant to '+r.k+'. Verify actual experience.'),'','Practice',...questions(j),note(j).talking||''].join('\n')
 const a=document.createElement('a')
 a.download='Shortlist-'+j.name.replace(/[^a-z0-9]+/gi,'-').slice(0,55)+'.txt'
 a.href=URL.createObjectURL(new Blob([content],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
let active=null
const modes={0:'analysis',5:'interview'}
function coach(mode,j){
 const text=note(j).suggestions[mode]
 return `<div class="panel coach"><small>✦ Cloudflare AI</small><h3>${{analysis:'Role briefing',interview:'Interview coach'}[mode]}</h3>
 <p>Review the excerpts first. Only the text you approve goes to Cloudflare for feedback.</p>
 <div class="actions">${active?button('stop','Cancel request','outline'):button('ai:'+mode,'Review & generate →','primary')}</div>
 <p role="status" class="result">${esc(active?.status||text||'')}</p>
 </div>`
}
function refreshCoach(){
 if(tab===7||tab===8){
 const j=data.jobs[idx]
 if(tab===7){$('#revisions').outerHTML=changesPanel(j);$('#revisions').scrollIntoView({block:'nearest'})}
 else{$('#view').innerHTML=chat(j);focusThread()}
 return
 }
 const pane=$('.coach')
 if(pane&&modes[tab]&&data.jobs[idx])pane.outerHTML=coach(modes[tab],data.jobs[idx])
}
function promptDialog(mode,j){
 const n=note(j)
 if(mode==='interview'&&!n.answers[n.n]?.trim())return toast('Type a practice answer first.')
 const extra=['batch','chat'].includes(mode)?'':mode==='interview'?'Question: '+questions(j)[n.n]+'\nAnswer: '+n.answers[n.n]:'Evidence from resume:\n'+brief(j).examples.map(c=>c.line.slice(0,420)).join('\n')
 const t=(mode==='chat'?chatContext(j):mode==='batch'?batchContext(j):'Role: '+j.name+'\n'+extra+'\n\nJob description:\n'+j.text.slice(0,3800)).replace(/[\w.+-]+@[\w.-]+\.[a-z]+/gi,'[email removed]').replace(/(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}/g,'[phone removed]').slice(0,7900)
 if(mode==='batch'&&!version(j).inputs.length)return toast('This bullet is too long. Shorten it in Edit version.')
 modal.innerHTML='<div class="row"><h2>Review excerpts</h2>'+button('close','Close','link')+'</div><p>Remove private details. Clicking Send sends only this text and the task type to Cloudflare Workers AI. Check suggestions before use.</p><textarea id="external" aria-label="Text for Cloudflare" maxlength="8000">'+esc(t)+'</textarea><div class="actions">'+button('send:'+mode,'Send to Cloudflare AI','primary')+'</div>'
 modal.showModal()
}
function cancelAI(message,redraw=true){
 const run=active;if(!run)return
 active=null;clearTimeout(run.timer);run.controller.abort()
 run.owner.suggestions[run.mode]=message;if(redraw)refreshCoach()
}
async function runAI(mode,j){
 if(active)return
 const text=$('#external').value.trim()
 if(!text)return $('#external').focus()
 modal.close()
 const run=active={owner:note(j),question:note(j).question,mode,controller:new AbortController(),status:'Generating feedback…'}
 if(mode==='batch')run.status='Reviewing bullet wording…'
 run.timer=setTimeout(()=>cancelAI('Request timed out. Retry when ready.'),mode==='batch'?65000:35000)
 refreshCoach()
 try{
 const res=await fetch('/api/coach',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({mode,text}),signal:run.controller.signal})
 const body=await res.json().catch(()=>({error:res.status===429?'Cloudflare reached its usage limit. Try again later.':'Cloudflare could not complete the request. Please try again.'}))
 if(active===run){
 run.owner.suggestions[mode]=body.text||body.error||'No result. Try again.'
 if(body.text&&mode==='batch')run.owner.suggestions.batch=parseChanges(j,body.text)
 if(body.text&&mode==='chat'){
 const n=run.owner;n.log??=[];n.log.push({q:run.question,a:body.text});if(n.question===run.question)n.question='';n.suggestions.chat=''
 }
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
 else if(!section&&(/@|linkedin\.com|\d{3}[-. )]/i.test(t)||prev?.type==='name'&&t.includes('|'))){type='contact';txt=t.replace(/ *\| */g,'  |  ')}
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
function tailorPanel(j){
 const v=version(j),rows=v.before?v.original:v.ordered,doc=paginate(rows,v.layout)
 const first=v.ordered.find((r,i)=>r.type==='bullet'&&r.id>i),s=stats(j)
 const moved=v.ordered.findIndex((r,i)=>r===first)
 const lead=first&&v.original[moved-1]?.type!=='bullet'&&!v.edited&&v.original[moved]?.type==='bullet'&&v.original[moved].text!==first.text
 const reason=v.edited?'Your approved wording is shown in the tailored copy.':first?'Moved up for '+first.keys.join(', ')+'.':v.changed?'Reordered skills to put relevant tools first.':'Your existing order already works for the matches we found.'
 return '<div class="writer"><div class="previewbox"><div class="row switcher"><div class="actions">'+button('before','Original',v.before?'primary':'outline')+button('after','Tailored',!v.before?'primary':'outline')+'</div><small>'+doc.pages.length+(doc.pages.length===1?' page':' pages')+'</small></div><div id="paper">'+paperSVG(doc,rows,v)+'</div></div><div class="choices"><section class="panel"><small>01 · Order</small><h3>Lead with relevant work</h3>'+(lead?'<div class="comparison"><div class="'+(v.before?'current':'')+'"><small>Original first bullet</small><p>'+esc(v.original[moved].text)+'</p></div><div class="'+(!v.before?'current':'')+'"><small>Tailored first bullet</small><p>'+esc(first.text)+'</p></div></div>':'')+'<p>'+esc(reason)+'</p><p>Blue text shows changes. The download removes the color.</p>'+button('editcv','Edit text','link')+' &nbsp; '+button('resetcv','Reset','link')+'</section>'+changesPanel(j)+'<section class="panel"><small>03 · Export</small><h3>Save your tailored copy</h3><div class="actions">'+button('pdf',paginate(v.ordered,v.layout).unsupported?'Print / Save PDF':'Download PDF ↓','primary')+button('docx','Word ↓','outline')+'</div><p>Download before refreshing. Only approved wording is included.</p><details><summary>Page style · '+esc(v.layout||'classic')+'</summary><div class="actions layouts">'+['classic','modern','compact'].map(k=>button('layout:'+k,k[0].toUpperCase()+k.slice(1),(v.layout||'classic')===k?'primary':'outline')).join('')+'</div></details></section><details class="panel"><summary>Check before applying</summary><p>'+(!v.ordered.some(r=>r.type==='contact')?'Check your contact information. ':'')+'Review names, dates and claims.</p><p>Missing from the original resume · '+esc(s.missing.join(', ')||'No tracked gaps')+'</p>'+button('tab:8','Ask AI Coach →','link')+'</details></div></div>'
}
function changesPanel(j){
 const v=version(j),list=v.pending||[],r=list[0],has=v.ordered.some(x=>x.type==='bullet')
 const status=active?.status||note(j).suggestions.batch
 const kept=v.kept||[]
 const reasons=!active&&kept.length?'<details class="rule"'+(!r?' open':'')+'><summary>Keep current wording ('+kept.length+')</summary>'+kept.map(item=>'<blockquote>'+esc(item.source)+'</blockquote><p>'+esc(item.why)+'</p>').join('')+'</details>':''
 return '<section class="panel revisions" id="revisions"><small>02 · Wording · Optional</small><h3>'+(r?'Review '+list.length+' remaining':'Polish the writing')+'</h3>'+(r?'<div class="revision"><small>Current bullet</small><p>'+esc(r.source)+'</p><label for="suggest0">AI suggestion</label><textarea id="suggest0" maxlength="1200">'+esc(r.t)+'</textarea><p>'+esc(r.why)+'</p><p class="caution" id="risk0">'+esc(risk(r.source,r.t))+'</p><div class="actions">'+button('approve:0','Use edit','primary')+button('skip:0','Keep original','outline')+'</div>'+button('stopreview','Discard remaining suggestions','link')+'</div>':'<p role="status">'+esc(status||(has?'AI suggests clearer wording for up to 16 bullets. Review each one before it changes.':'Use Edit text to add bullets starting with • or a dash.'))+'</p>'+(active?button('stop','Cancel'):has?button('rewrite','✦ Suggest edits','outline'):''))+reasons+'</section>'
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
function resumeDoc(rows,layout){
 const modern=layout==="modern",tight=layout==="compact"
 const body=rows.map(r=>{
 const {type,text}=r,section=type==='section',name=type==='name',contact=type==='contact',bullet=type==='bullet',entry=type==='entry'
 const size=name?(modern?42:37):contact?18:tight?19:21
 const props=(name||section||entry?'<w:keepNext/>':'')+'<w:keepLines/>'+(section?'<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="2" w:color="385272"/></w:pBdr>':'')+
 '<w:spacing w:before="'+(section?tight?80:135:entry?55:0)+'" w:after="'+(tight?18:section?76:40)+'" w:line="240" w:lineRule="auto"/>'+(bullet?'<w:ind w:left="245" w:hanging="245"/>':'')+(!modern&&(name||contact)?'<w:jc w:val="center"/>':'')
 const style='<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/>'+(section||name||entry?'<w:b/>':'')+'<w:color w:val="'+(section||name?modern?'006C65':'1A385B':'202938')+'"/><w:sz w:val="'+size+'"/>'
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
 a.href=URL.createObjectURL(resumeDoc(version(j).ordered,version(j).layout))
 a.download='Resume-'+(j.company.split(' ·')[0]+'-'+j.name).replace(/[^a-zA-Z0-9]+/g,'-').slice(0,100)+'.docx'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
const prompts=[
 ['Compare roles','Which role should I prioritize? Compare the requirements and evidence, including any eligibility flags. Give me a concrete next step.'],
 ['Find weak spots','What would a recruiter question in my resume for this role? Show the exact evidence and two ways to improve it without adding claims.'],
 ['Plan a project','Suggest one small portfolio project that addresses a shared skill gap. Give me a one-week plan and a concrete deliverable.'],
 ['Draft cover letter','Draft a brief, specific cover letter for the selected role based only on my evidence. Use [Name] for the signature.'],
 ['Practice interview','Ask me one realistic interview question about this job. After each answer, critique my evidence and ask one follow-up.']
]
function coachChecks(j){
 const roles=[j,...data.jobs.filter(x=>x!==j)].slice(0,8)
 const warnings=roles.flatMap(x=>eligibility(x).filter(e=>e.fail).map(e=>'<p class="caution"><b>'+esc(x.name)+'</b> · '+esc(e.msg)+'<br>'+esc(e.line)+'</p>'))
 const req=stats(j),gaps=req.missing.filter(k=>req.terms[k].mode==='Required')
 const more=pieces(j.text).filter(t=>/authoriz|sponsorship|citizenship|visa/i.test(t)).slice(0,2)
 return '<section class="panel"><small>Checks from the listings</small><h3>Before you apply</h3>'+warnings.join('')+(gaps.length?'<p><b>Required skills missing from your resume for this role</b><br>'+esc(gaps.join(', '))+'</p>':'')+more.map(t=>'<blockquote>'+esc(t)+'</blockquote>').join('')+'<p>Confirm eligibility in the original posting. These checks can miss requirements.</p>'+button('tab:0','Check this listing →','link')+'</section>'
}
function chat(j){
 const n=note(j),s=stats(j),log=n.log||[]
 return '<div class="mentor"><section class="panel conversation"><small>✦ Cloudflare AI · '+esc(j.name)+'</small><h2>'+(log.length?'Keep exploring':'What would you like to figure out?')+'</h2><div class="thread" aria-live="polite">'+log.map((m,i)=>'<div class="ask">'+esc(m.q)+'</div><article><small>Shortlist</small><p>'+esc(m.a)+'</p>'+button('copyreply:'+i,'Copy answer','link')+'</article>').join('')+'</div><div class="actions suggestions">'+prompts.map(([t],i)=>button('idea:'+i,t,'outline')).join('')+'</div><label for="question">Ask about your applications</label><textarea id="question" maxlength="850" placeholder="I want a creative role on the East Coast. Which one should I focus on?">'+esc(n.question||'')+'</textarea><div class="row">'+(active?button('stop','Stop','outline'):button('ask','Review & send →','primary'))+(log.length?button('erasechat','Clear chat','link'):'')+'</div><p role="status">'+esc(active?.status||n.suggestions.chat||'Review the exact text before sharing. Chat lasts until reload.')+'</p></section><aside>'+coachChecks(j)+'<div class="panel"><small>What the coach sees</small><h3>'+esc(j.name)+'</h3><p>Selected posting, original resume excerpts, summaries of up to eight roles and recent messages in this chat.</p><b>Matched skills</b><p>'+esc(s.hit.join(', ')||'None detected')+'</p><b>Check for evidence</b><p>'+esc(s.missing.join(', ')||'No tracked gaps')+'</p>'+button('tab:7','Open resume builder →','link')+'</div><div class="panel"><small>Before you apply</small><p>Check every suggestion against the posting and your experience.</p>'+button('tab:3','See shared skills →','link')+'</div></aside></div>'
}
function chatContext(j){
 const n=note(j),history=(n.log||[]).slice(-2).map(m=>'Student: '+m.q.slice(0,260)+'\nCoach: '+m.a.slice(0,450)).join('\n')
 const summary=[j,...data.jobs.filter(x=>x!==j)].slice(0,8).map(x=>{
 const s=stats(x)
 return [x.name,x.company,x.status,...eligibility(x).map(e=>e.msg),'Missing required evidence '+s.missing.filter(k=>s.terms[k].mode==='Required').join(', '),'Matched '+s.hit.join(', '),'Other gaps '+s.missing.filter(k=>s.terms[k].mode!=='Required').join(', ')].join(' | ').slice(0,330)
 }).join('\n')
 const evidence=parseResume(data.profile).filter(r=>!['contact','name'].includes(r.type)).map(r=>r.text).join('\n')
 return ['Student question: '+n.question,'Selected role: '+j.name+' at '+j.company,'Recent conversation\n'+history,'Original evidence\n'+evidence.slice(0,1850),'Posting excerpt\n'+j.text.slice(0,1200),'Role summaries\n'+summary].join('\n\n')
}
function batchContext(j){
 const v=version(j)
 v.inputs=[]
 let t='Target job: '+j.name+'\nListing excerpt: '+j.text.slice(0,1600)+'\nResume bullets:\n'
 for(const [i,r] of v.ordered.entries()){
 if(r.type!=='bullet')continue
 const line=i+' | '+r.text.replaceAll('|',' ')+'\n'
 if(v.inputs.length>=16)break
 if(t.length+line.length>7750)continue
 v.inputs.push(i);t+=line
 }
 return t
}
function parseChanges(j,raw){
 const v=version(j),seen=new Set(),list=[],kept=[]
 for(let line of raw.split('\n')){
 const row=line.trim().replace(/^[-*]\s+/, '').replace(/^\|\s*|\s*\|$/g,'')
 const m=row.match(/^(?:\*\*)?#?(\d+)(?:\*\*)?[.)]?\s*\|\s*([^|]+)\|\s*(.+)$/)
 if(!m||!v.inputs.includes(+m[1])||seen.has(+m[1]))continue
 const i=+m[1],r=v.ordered[i],t=m[2].trim().replace(listMarker,'')
 if(!t||t.endsWith('?')||t.length>1200)continue
 seen.add(i)
 const review={i,source:r.text,t,why:m[3].trim()}
 if(t===r.text)kept.push(review)
 else list.push(review)
 }
 if(!seen.size)return 'The AI response could not be matched to your bullets. Try Suggest edits again.'
 v.pending=list
 v.kept=kept
 const summary='AI reviewed '+seen.size+' of '+v.inputs.length+' submitted bullets.'
 return summary+(list.length?' Review the suggested edits below.':' It recommends keeping the current wording.')
}
function risk(source,t){
 const numbers=x=>JSON.stringify(x.match(/\d+(?:[.,]\d+)*%?/g)||[])
 const added=scan(t).filter(k=>!scan(source).includes(k))
 return [numbers(source)!==numbers(t)?'Numbers changed.':'',added.length?'New terms include '+added.join(', ')+'.':''].filter(Boolean).join(' ')
}
function focusThread(){
 const t=$('.thread')
 if(t)t.scrollTop=t.scrollHeight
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
 if(active)cancelAI('Request stopped when the view changed.',false)
 const jobs=data.jobs,j=jobs[idx],prof=Object.keys(analyze(data.profile))
 const content=!j?'<div class="panel"><h2>Compare your first role</h2><p>Paste a posting or try the sample listings with your resume.</p><div class="actions">'+button('job','Add listing','btn')+button('samples','Load examples')+'</div></div>':[overview,tree,tracker,dashboard,tailorPanel,interview,kit,tailorPanel,chat][tab](j)
 root.innerHTML=`<div class="shell ${compact?'compact':''}"><aside class="side"><div class="row"><small>Workspace</small><button class="collapse" data-act="collapse" aria-label="Toggle sidebar">${compact?'»':'«'}</button></div>
 <div class="sideitems">${[3,0,7,8,5,2].map(i=>'<button type="button" title="'+sections[i]+'" aria-label="'+sections[i]+'" class="sidebtn '+((i===tab||i===0&&[1,6].includes(tab))?'chosen':'')+'" data-act="tab:'+i+'">'+'<i class="navicon">'+glyph(i)+'</i><span>'+sections[i]+'</span></button>').join('')}</div>
 <div class="profilebox">${data.demo&&data.profile===sample().profile?'<div class="student"><i>AM</i><b>Alex Morgan</b></div>':''}<small>${data.demo?'Sample student':'My profile'}</small><p>${prof.length} skills detected</p>${button('profile','Edit profile','link')}
 ${!data.demo&&!present?'<div class="rule">'+(sample().jobs.every(x=>jobs.some(y=>sameJob(x,y)))?'':button('samples','Load examples','link'))+button('clear','Clear local data','red')+'</div>':''}</div></aside>
 <section class="desk"><div class="row"><div><small>${present?'Presenting / ':''}${data.demo?'Sample profile · Summer 2027':'Personal workspace'}</small><h1>${sections[tab]}</h1></div><div class="actions">${data.demo?button('start','Use my resume','primary'):button('profile','Edit resume')}${button('job','+ Add listing',data.demo?'outline':'primary')}</div></div>
 <p>${present?'Listings and dates save in this browser.':data.demo?'Listings, deadlines and statuses save in this browser and appear in the presentation.':'Saved in this browser. Clear your data on shared devices.'} ${notice}</p>
 ${j&&[0,5,6,7,8].includes(tab)?'<div class="pick"><select id="rolepick" aria-label="Choose a listing">'+jobs.map((r,i)=>'<option value="'+i+'" '+(i===idx?'selected':'')+'>'+esc(r.name)+' · '+esc(r.company)+'</option>').join('')+'</select>'+(tab===7?switchButton(j):'')+button('edit','Edit listing','link')+demoSource(j)+'</div>':''}
 ${!data.demo&&!present?'<div class="mobiletools">'+(jobs.length&&!sample().jobs.every(x=>jobs.some(y=>sameJob(x,y)))?button('samples','Load examples','link'):'')+button('clear','Clear local data','red')+'</div>':''}<div id="view">${content}</div>
 <details><summary>How skills are matched</summary><p>Shortlist checks the posting and resume for named skills and common synonyms. Required and preferred labels come from the wording in the listing. “No mention” means we didn’t find the term in the resume. Open the skill in Analyzer to check both sources.</p><p>${skills.length} tracked terms · ${skills.join(', ')}</p></details>${data.demo&&!present?button('resetdemo','Reset sample listings','link'):''}</section></div>`
}
function overview(j){
 const {s,examples,issues,related}=brief(j),proof=analyze(data.profile)
 const names=Object.keys(s.terms)
 const groups=['Required','Preferred','Mentioned'].map(mode=>{
 const keys=names.filter(k=>s.terms[k].mode===mode)
 if(!keys.length)return ''
 return '<div class="reqgroup"><small>'+mode+'</small>'+keys.map(k=>{
 const found=!!proof[k]
 return '<details class="matchline"><summary><b>'+esc(k)+'</b><span class="'+(found?'matched':'needs')+'">'+(found?'✓ In resume':'No mention')+'</span></summary>'+skillProof(s,k,proof)+'</details>'
 }).join('')+'</div>'
 }).join('')
 const best=!version(j).edited&&version(j).ordered.find(r=>r.type==="bullet"&&r.keys?.length)
 const lead=best?{line:version(j).original[best.id].text,skills:best.keys}:examples[0],gap=related[0]
 const checks=pieces(j.text).filter(t=>/graduat|GPA|sponsor|authoriz|visa|enroll|major|degree|year[s]? of|citizen|relocat|on.site|hybrid|remote|\$|per hour|deadline|must|eligible|eligibility|class of|juniors?/i.test(t))
 const leadText=lead?'<small>From your resume</small><blockquote>'+esc(lead.line.replace(listMarker,''))+'</blockquote>'+pills(lead.skills):'<p>Look for a school or work example related to this posting.</p>'
 return (issues.length?checkPanel(j):'')+'<div class="tiles evidence"><div><section class="panel"><small>Job posting vs. resume</small><h2>What the role asks for</h2><p>Open a skill to see the exact wording.</p>'+(groups||'<p>No tracked terms found. Read the original posting below.</p>')+'</section><details class="panel"><summary>Posting & eligibility</summary>'+checks.map(t=>'<blockquote>'+esc(t)+'</blockquote>').join('')+(issues.length?'':checkPanel(j))+'<pre>'+esc(j.text)+'</pre></details></div><div><section class="panel spotlight story"><h2>What to highlight</h2>'+leadText+(gap?'<div class="rule"><b>Check '+esc(gap.k)+'</b><p>The resume mentions '+esc(gap.adj)+'. That alone doesn’t show experience with '+esc(gap.k)+'.</p>'+button('inspect:'+gap.k,'Explore '+esc(gap.k)+' →','link')+'</div>':'')+'<div class="actions">'+button('tab:7','Build tailored resume →','primary')+button('tab:6','Prep sheet','outline')+'</div></section>'+coach('analysis',j)+'</div></div>'
}
function due(j){
 if(!j.deadline)return ''
 const now=new Date(),days=Math.round((Date.parse(j.deadline)-Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/86400000)
 if(!Number.isFinite(days))return ''
 return '<span class="'+(days<=3?'caution':'muted')+'">'+(days<0?'Deadline passed':days===0?'Due today':days===1?'Due tomorrow':'Due in '+days+' days')+'</span>'
}
function tracker(){
 const jobs=data.jobs, applied=jobs.filter(j=>j.status!=='Saved').length
 return '<div class="panel"><small>Application pipeline</small><h2>Compare & track</h2>'+(data.demo?'':button('copyclass','Copy listings to presentation','outline'))+'<p>'+applied+' of '+jobs.length+' past the saved stage</p>'+bar(100*applied/jobs.length)+statuses.map(k=>'<span class="pill sim">'+k+' · '+jobs.filter(j=>j.status===k).length+'</span>').join('')+jobs.map((j,i)=>({j,i})).sort((a,b)=>(a.j.deadline||"9999").localeCompare(b.j.deadline||"9999")).map(({j,i})=>{let s=stats(j);return `<div class="track"><div class="row">${button('select:'+i,esc(j.name),'link')}<select aria-label="Status for ${esc(j.name)}" data-i="${i}">${statuses.map(k=>'<option '+(k===j.status?'selected':'')+'>'+k+'</option>').join('')}</select></div><div class="row">${demoSource(j)}${button("manage:"+i,"Edit listing","link")}</div>${j.notes?'<details><summary>Private notes</summary><p style="white-space:pre-wrap">'+esc(j.notes)+'</p></details>':''}<div class="row"><label>Application deadline <input type="date" data-i="${i}" value="${esc(j.deadline||'')}"></label>${j.status==='Saved'?due(j):''}</div><div class="row"><span class="muted">${esc(j.company)}</span><strong>${s.hit.length} matching terms</strong></div><p>${s.all.length?s.missing.length?'No mention · '+s.missing.join(', '):'All tracked skills covered':'No tracked terms'}</p>${pieces(j.text).filter(x=>/\$|per hour/.test(x)).map(t=>'<p>'+esc(t)+'</p>').join('')}</div>`}).join('')+'</div>'
}
function postingLink(raw){
 try{
 const u=new URL(raw.trim().replace(/^(?=(?:www\.|[\w.-]+\.[a-z]{2,}\/))/i,'https://'))
 if(u.username||u.password||!/^https?:$/.test(u.protocol))return raw
 const p=u.pathname,h=u.hostname
 if(/(^|\.)linkedin\.com$/.test(h)&&p.startsWith('/jobs/')){
 const id=p.match(/^\/jobs\/view\/(?:.*-)?(\d+)\/?$/)?.[1]||u.searchParams.get('currentJobId')
 if(/^\d{5,16}$/.test(id))return 'https://www.linkedin.com/jobs/view/'+id+'/'
 }
 if(/^(?:job-)?boards\.greenhouse\.io$/.test(h)&&p==='/embed/job_app'){
 const org=u.searchParams.get('for'),id=u.searchParams.get('token')
 if(org&&/^[\w-]+$/.test(org)&&/^\d+$/.test(id))return 'https://job-boards.greenhouse.io/'+org+'/jobs/'+id
 }
 if(['jobs.lever.co','jobs.ashbyhq.com'].includes(h))u.pathname=p.replace(/\/(?:apply|application)\/?$/,'')
 if(h.endsWith('.myworkdayjobs.com'))u.pathname=p.replace(/\/apply(?:\/.*)?$/i,'')
 return u.href
 }catch{return raw}
}
function linkHints(raw){
 if(!raw)return {}
 const u=new URL(raw),h=u.hostname
 let parts
 try{parts=decodeURIComponent(u.pathname).split('/').filter(Boolean)}catch{return {}}
 const name=s=>s?.replace(/[-_]+/g,' ').trim().replace(/\b[a-z]/g,c=>c.toUpperCase())
 if(h.endsWith('.myworkdayjobs.com')&&parts.includes('job')){
 const tenant=h.split('.')[0],slug=parts.at(-1).replace(/^XMLNAME-/i,'').replace(/_[^_]+$/,'')
 const org=({spgi:'S&P Global',mmc:'Marsh McLennan',usbank:'U.S. Bank',discoverylandco:'Discovery Land Company'})[tenant]||name(tenant)
 return {org,role:/[a-z]{3}/i.test(slug)?name(slug):'',place:parts.at(-2)!=='job'?name(parts.at(-2)):''}
 }
 if(['jobs.lever.co','jobs.ashbyhq.com','job-boards.greenhouse.io','boards.greenhouse.io'].includes(h)&&parts.length>=2&&parts[0]!=='embed')return {org:name(parts[0])}
 return {}
}
function pastedFields(text){
 const lines=text.slice(0,1800).split(/\n/).map(x=>x.trim()).filter(Boolean).slice(0,20)
 const field=key=>{
 for(const [i,line] of lines.entries()){
 const m=line.match(new RegExp('^(?:'+key+')\\s*(?::|\\s+[–—-]|$)\\s*(.*)$','i'))
 if(m)return m[1]||lines[i+1]||''
 }
 }
 const result={role:field('(?:job |internship |position )?title|position|role'),org:field('company(?: name)?|employer|organization'),place:field('(?:job |primary )?locations?')}
 const title=lines.slice(0,6).find(l=>l.length<110&&/\bintern(?:ship)?\b/i.test(l)&&!/[.!?:]$|^(?:apply|we |this |as |the |our |about |join |seeking |looking |for |an )/i.test(l)&&!l.includes(':'))
 if(title&&!result.role){
 const [role,org]=title.replace(/ page is loaded$/i,'').split(/\s+(?:at|\||@)\s+/i)
 result.role=role
 if(!result.org&&org)result.org=org
 }
 if(!result.place)result.place=lines.slice(0,10).find(l=>/^(?:remote|[A-Za-z .'-]+, [A-Z]{2}(?:, USA?)?)(?:\s*[·•(].*)?$/.test(l)||/^Remote$/i.test(l))?.split(/[·•]/)[0].trim()
 return result
}
function listingForm(j){
 const [org,...parts]=(j?.company||'').split(' · ')
 modal.innerHTML='<form class="listingForm"><div class="row"><h2>'+(j?'Edit listing':'Add listing')+'</h2>'+button('close','Close','link')+'</div><label for="jobURL">Posting link</label><div class="urlbar"><input type="url" id="jobURL" required maxlength="3000" placeholder="https://careers.company.com/job/…" autocomplete="off"><button class="outline" type="button" id="lookup">Autofill ↗</button></div><p id="importHint" role="status"></p><label for="jobBody">Job description</label><textarea id="jobBody" required placeholder="Paste the full posting, including qualifications and the application deadline."></textarea><div class="pair"><label>Internship title<input required id="jobTitle" maxlength="120" placeholder="Marketing Intern"></label><label>Company<input required id="jobOrg" maxlength="100" placeholder="Company name"></label></div><div class="pair"><label>Location · Optional<input id="jobPlace" maxlength="100" placeholder="Seattle, WA or remote"></label><label>Application deadline<input type="date" id="jobDate"></label></div><p id="dateHint" role="status"></p><details><summary>Application status & private notes</summary><label>Status<select id="jobStatus">'+statuses.map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>Personal notes<textarea maxlength="2000" id="jobNotes" placeholder="Recruiter, referral, follow-up or housing details"></textarea></label><p>Notes stay in this browser and are excluded from AI prompts.</p></details><div class="row savebar"><button class="primary" type="submit">'+(j?'Save changes':'Save & analyze →')+'</button>'+(j?button('delete','Delete listing','red'):'<span class="muted">'+(present?'Resets on reload':'Saved on this device')+'</span>')+'</div></form>'
 const form=modal.querySelector('form'),url=$('#jobURL'),body=$('#jobBody'),role=$('#jobTitle'),company=$('#jobOrg'),place=$('#jobPlace'),deadline=$('#jobDate'),status=$('#jobStatus'),notesField=$('#jobNotes'),hint=$('#importHint'),dateHint=$('#dateHint'),lookup=$('#lookup')
 const info='Paste a public job link to autofill through Cloudflare. If needed, paste the full posting below.'
 url.value=sourceURL(j);role.value=j?.name||'';company.value=org;place.value=parts.join(' · ');body.value=j?.text||'';deadline.value=j?.deadline||'';status.value=j?.status||'Saved';notesField.value=j?.notes||''
 let locked=!!deadline.value,expiry='',generation=0
 function validate(){
 const raw=url.value.trim(),u=listingURL(raw)
 const duplicate=u&&data.jobs.find(x=>x!==j&&sourceURL(x)&&jobKey(sourceURL(x))===jobKey(u))
 let msg=raw&&!u?'Paste the full job posting URL, including https://. Account and sign-in links don’t work.':duplicate?'Already saved as '+duplicate.name+'. Open it from Tracker.':''
 url.setCustomValidity(msg);hint.textContent=msg||info
 return msg?'':u
 }
 function scanDate(){
 const result=findDeadline(body.value)
 if(!result.day&&expiry&&/^\d{4}-\d{2}-\d{2}$/.test(expiry)&&validDay(...expiry.split('-'))&&result.quote.startsWith('No clear')){
 result.day=expiry;result.quote='Posting expires '+expiry+'. Confirm the application cutoff.'
 }
 if(!locked)deadline.value=result.day
 const label=locked?'Your date is kept. ':result.day?'Detected · ':''
 dateHint.textContent=label+(body.value.trim()||result.day?result.quote:'Include a deadline with the year to autofill it, or leave blank.')+(deadline.value?' '+due({deadline:deadline.value}).replace(/<[^>]+>/g,''):'')
 }
 const auto=new Map(),manual=new Set()
 let pending,active
 function populate(values,priority){
 for(const [field,value] of [[role,values.role],[company,values.org],[place,values.place],[body,values.text]]){
 if(!value||typeof value!=='string'||manual.has(field)||field.value&&(!auto.has(field)||auto.get(field)>priority))continue
 field.value=value.trim().slice(0,field.maxLength>0?field.maxLength:40000)
 auto.set(field,priority)
 }
 }
 for(const field of [role,company,place,body])field.addEventListener('input',()=>{manual.add(field);auto.delete(field)})
 function readText(){
 for(const [el,priority] of auto)if(priority===2){el.value='';auto.delete(el)}
 populate(linkHints(listingURL(url.value)),1)
 populate(pastedFields(body.value),2)
 scanDate()
 }
 url.oninput=e=>{
 clearTimeout(pending);active?.abort();generation++;lookup.disabled=false;lookup.textContent='Autofill ↗';expiry=''
 for(const el of auto.keys())el.value=''
 auto.clear()
 const normalized=postingLink(url.value)
 if(e.inputType==='insertFromPaste'||e.data?.length>5||!e.inputType)url.value=normalized
 const target=validate()
 scanDate()
 if(!target)return
 populate(linkHints(target),1)
 if(body.value)readText()
 if(!j&&(e.inputType==='insertFromPaste'||e.data?.length>5||!e.inputType))pending=setTimeout(()=>{if(form.isConnected&&modal.open)lookup.click()},350)
 }
 url.onchange=()=>{const next=postingLink(url.value);if(next!==url.value){url.value=next;url.oninput({})}}
 url.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();url.onchange();lookup.click()}}
 deadline.oninput=()=>{locked=!!deadline.value;if(locked)scanDate();else dateHint.textContent='Date cleared. Edit the description to scan again.'}
 body.oninput=()=>{expiry='';readText();if(validate())hint.textContent='Checked the pasted text. Review the fields below.'}
 lookup.onclick=async()=>{
 clearTimeout(pending)
 const target=validate()
 if(!target)return url.reportValidity()
 readText()
 const id=++generation,ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000)
 active=ctrl
 lookup.disabled=true;lookup.textContent='Checking…';hint.textContent='Looking for public job details…'
 const fallback=()=>body.value.trim()?'Checked the pasted text. Review the fields below.':(auto.size?'Suggested details from the link. ':'')+'Paste the full posting with its heading below to fill the rest.'
 try{
 const safe=new URL(target);safe.search='';safe.hash=''
 const res=await fetch('/api/listing',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({url:safe.href}),signal:ctrl.signal})
 const result=await res.json()
 if(generation!==id||!form.isConnected)return
 if(!result.job){hint.textContent=result.error||fallback();return}
 const job=result.job
 populate(job,3)
 expiry=job.expiry;scanDate()
 hint.textContent=body.value.trim()?'Review the details before saving. You can edit any field.':fallback()
 }catch{if(id===generation)hint.textContent=fallback()}
 finally{clearTimeout(timer);if(id===generation){lookup.disabled=false;lookup.textContent='Autofill ↗'}}
 }
 form.onsubmit=e=>{
 e.preventDefault()
 const link=validate()
 if(!link)return url.reportValidity()
 for(const el of [body,role,company])if(!el.value.trim()){el.value='';return el.reportValidity()}
 const r={name:role.value.trim(),company:[company.value.trim(),place.value.trim()].filter(Boolean).join(' · '),text:body.value.trim(),url:link,deadline:deadline.value,status:status.value,notes:notesField.value.trim()}
 if(j){
 if(j.source!==undefined&&link===sourceURL(j))r.source=j.source
 if(j.name===r.name&&j.company===r.company&&j.text===r.text)Object.assign(j,r)
 else data.jobs[idx]=r
 }else idx=data.jobs.push(r)-1
 generation++;focusSkill='';tab=0;modal.close();const ok=save();render();if(ok)toast('Listing saved in this browser');window.scrollTo(0,0)
 }
 validate();scanDate();modal.showModal();modal.scrollTop=0
}
function form(a){
 if(a==='job'||a==='edit')return listingForm(a==='edit'?data.jobs[idx]:null)
 const profile=true
 modal.innerHTML=`<form><div class="row"><h2>Resume</h2>${button('close','Close','link')}</div>
 <p>Paste your resume or import a text-based PDF. Contact details are optional. Personal workspaces are saved in this browser. Sample resume edits only last until reload. Saving resets drafts and chat. Starting a workspace keeps your listings. Presentations use the sample resume.</p><label>Drop a PDF or TXT here, or browse</label><input type="file" accept=".txt,.pdf" aria-label="Import text or PDF"><small id="msg">For PDF import only, the browser loads PDF.js from jsDelivr. Parsing happens locally.</small>
 <div class="pair"><label>Graduation <input type="month" name="grad" min="2020-01" max="2049-12" value="${a==='start'?'':esc(data.grad||'')}"></label><label>GPA (4.0 scale)<input type="number" name="gpa" min="0" max="4" step="0.01" value="${a==='start'?'':esc(data.gpa||'')}"></label></div><p>Both fields are optional.</p>
 <label for="bodyText">Resume text</label><textarea id="bodyText" required name="body">${esc(a==='start'?'':data.profile)}</textarea><button class="btn">Save resume</button></form>`
 modal.showModal()
 modal.scrollTop=0
 if(profile){
 const picker=modal.querySelector('input')
 picker.onchange=e=>importFile(e.target.files[0])
 picker.ondragover=e=>{e.preventDefault();picker.classList.add('over')}
 picker.ondragleave=()=>picker.classList.remove('over')
 picker.ondrop=e=>{e.preventDefault();picker.classList.remove('over');importFile(e.dataTransfer.files[0])}
 }
 async function importFile(f){
 let out=$('#bodyText'),msg=$('#msg')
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
 if(!body)return alert('Add your resume text.')
 if(a==='start'){data={jobs:data.jobs,demo:false,classListings26:true};idx=0}
 data.profile=body;data.grad=f.get('grad');data.gpa=f.get('gpa');for(const item of data.jobs)notes.delete(item)
 focusSkill='';tab=0;modal.close();save();render()
 }
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return
 e.preventDefault();const [a,k]=b.dataset.act.split(':')
 const current=data.jobs[idx]
 if(a==='compare'){idx=+k;tab=8;note(data.jobs[idx]).question=prompts[0][1];render();focusThread();window.scrollTo(0,0);return}
 if(a==='idea'){const n=note(current);n.question=prompts[+k][1];$('#question').value=n.question;$('#question').focus();return}
 if(a==='ask'){
 const n=note(current);n.question=$('#question').value.trim()
 if(!n.question)return $('#question').focus()
 return promptDialog('chat',current)
 }
 if(a==='copyreply'){
 try{await navigator.clipboard.writeText(note(current).log[+k].a);toast('Answer copied')}catch{toast('Select the answer and copy it manually.')}return
 }
 if(a==='erasechat'){if(confirm('Clear this role’s conversation?')){note(current).log=[];note(current).question='';render()}return}
 if(a==='layout'){version(current).layout=k;render();return}
 if(a==='rewrite'){
 if(active)return toast('Wait for the current request or cancel it.')
 const v=version(current)
 if(v.pending?.length&&!confirm('Replace the remaining suggestions?'))return
 v.before=false;render();promptDialog('batch',current);return
 }
 if(a==='approve'||a==='skip'){
 const v=version(current),r=v.pending[+k],t=r.t.trim().replace(listMarker,'')
 if(a==='approve'){
 if(!t||t.includes('\n')||t.endsWith('?'))return toast('Use a single complete statement.')
 if(v.ordered[r.i]?.text!==r.source)return toast('The source changed. Generate fresh suggestions.')
 const warning=risk(r.source,t)
 if(warning&&!confirm(warning+' Have you verified this against your experience?'))return
 v.ordered[r.i].text=t;v.edited=true;v.before=false
 }
 v.pending.splice(+k,1)
 if(!v.pending.length)note(current).suggestions.batch='Review complete. Check the tailored preview before exporting.'
 render();$('#revisions')?.scrollIntoView({block:'nearest'});return
 }
 if(a==='locate')return locateSkill(k)
 if(a==='fromproof'){modal.close();version(current).before=false;tab=7;render();window.scrollTo(0,0);return}
 if(a==='switchrole'){idx=+k;version(data.jobs[idx]).before=false;animateResume('.roleSwitch');return}
 if(a==='before'||a==='after'){version(current).before=a==='before';animateResume('[data-act="'+a+'"]');return}
 if(a==='docx')return exportResume(current)
 if(a==='inspect'){focusSkill=k;tab=3;render();window.scrollTo(0,0);return}
 if(a==='plan'){
 const target=data.jobs.findIndex(j=>stats(j).terms[focusSkill]?.mode==='Required')
 idx=target>=0?target:data.jobs.findIndex(j=>stats(j).terms[focusSkill])
 if(idx<0){idx=0;return}
 const n=note(data.jobs[idx]);n.question='How can I practice '+focusSkill+' for this role? Give me one project I can finish in a weekend and a way to show the result.'
 tab=8;render();focusThread();window.scrollTo(0,0);return
 }
 if(a==='pdf')return downloadPDF(current)
 if(a==='stopreview'){version(current).pending=[];note(current).suggestions.batch='Remaining suggestions discarded.';render();return}
 if(a==='editcv')return editCV(current)
 if(a==='commitcv'){
 const text=$('#cvinput').value.trim()
 if(!text)return $('#cvinput').focus()
 delete note(current).cvTarget;const v=version(current);v.pending=[];v.kept=[];note(current).suggestions.batch='';v.ordered=parseResume(text).map(r=>({...r,keys:scan(r.text)}));v.before=false;v.edited=true;modal.close();render();return
 }
 if(a==='resetcv'){if(!version(current).edited||confirm('Reset manual changes in this version?')){delete note(current).cvTarget;delete note(current).cv;delete note(current).suggestions.batch;render()}return}
 if(a==='stop')return cancelAI('Request canceled. Retry when ready.')
 if(a==='ai')return promptDialog(k,current)
 if(a==='print')return window.print()
 if(a==='download')return exportNotes(current)
 if(a==='collapse'){compact=!compact;render();return}
 if(a==='send')return runAI(k,current)
 if(a==='focus'){focusSkill=k;render();$('.node.on')?.focus({preventScroll:true});return}
 if(a==='feedback'){const n=note(current);$('#feedback').innerHTML=n.feedback[n.n]=feedback(current);return}
 if(a==='next'){cancelAI('');const n=note(current);n.n=(n.n+1)%3;delete n.suggestions.interview;render();return}
 if(a==='manage'){idx=+k;return listingForm(data.jobs[idx])}
 if(a==='close')return modal.close()
 if(['profile','start','job','edit'].includes(a))return form(a)
 if(a==='samples'){
 const extra=sample().jobs.filter(j=>!data.jobs.some(x=>x.source===j.source))
 if(!extra.length)return alert('All samples are already loaded.')
 idx=data.jobs.length;data.jobs.push(...extra);focusSkill='';tab=0;save()
 }
 if(a==='tab')tab=+k
 if(a==='select'){idx=+k;tab=0}
 if(a==='delete'&&!confirm('Remove this listing?'))return
 if(a==='delete'){data.jobs.splice(idx,1);idx=0;modal.close();focusSkill='';save()}
 if(a==='copyclass'){
 if(!confirm('Copy listings, dates and statuses into the class demo on this browser? Your resume and private notes stay out.'))return
 try{copyForClass();toast('Listings copied. Open Present to see them.')}catch{toast('Could not copy. Check browser storage.')}
 return
 }
 if(a==='resetdemo'&&confirm('Remove the custom sample listings and restore the six example internships and their original dates?')){
 localStorage.removeItem(demoKey);localStorage.removeItem(key+'-jobs');location.reload();return
 }
 if(a==='clear'&&confirm('Remove your resume and all saved jobs from this browser?')){localStorage.removeItem(key);localStorage.removeItem(key+'-jobs');localStorage.removeItem(demoKey);location.reload();return}
 render()
 focusThread()
 if(['tab','select','samples'].includes(a))$('#view').classList.add('appear')
 if(['select','tab'].includes(a))window.scrollTo({top:0,behavior:'instant'})
})
if(root){
 window.addEventListener('storage',e=>{
 if(e.key!==(data.demo?demoKey:key)||modal.open)return
 const old=data.jobs[idx]
 loadWorkspace()
 const at=old?data.jobs.findIndex(j=>sameJob(j,old)):-1
 if(at>=0)idx=at
 render()
 })
 window.addEventListener('pageshow',e=>{if(e.persisted&&!modal.open){loadWorkspace();render()}})
 root.onchange=e=>{
 if(e.target.id==='mapSkill'){focusSkill=e.target.value;render();$('#mapSkill').focus({preventScroll:true});return}
 if(e.target.id==='rolepick'){idx=+e.target.value;if(tab===7){version(data.jobs[idx]).before=false;animateResume('#rolepick')}else{render();focusThread()}}
 else if(e.target.type==='date'){data.jobs[e.target.dataset.i].deadline=e.target.value;const ok=save();render();if(ok)toast('Deadline saved in this browser')}
 else if(e.target.matches('select')){data.jobs[e.target.dataset.i].status=e.target.value;const ok=save();render();if(ok)toast('Status saved in this browser')}
 }
 root.oninput=e=>{
 if(e.target.matches('input[type=date][data-i]')&&!e.target.validity.badInput){data.jobs[e.target.dataset.i].deadline=e.target.value;save();return}
 if(!data.jobs[idx])return
 const n=note(data.jobs[idx])
 if(e.target.id==='question'){n.question=e.target.value;return}
 if(e.target.id.startsWith('suggest')){
 const k=+e.target.id.slice(7),r=n.cv.pending[k];r.t=e.target.value;$('#risk'+k).textContent=risk(r.source,r.t);return
 }
 if(e.target.id==='talking'){n.talking=e.target.value;$('.printnote').textContent=n.talking;return}
 if(active)cancelAI('')
 if(e.target.id==='answer'){n.answers[n.n]=e.target.value;delete n.feedback[n.n];delete n.suggestions.interview;$('#feedback').textContent='';$('.result').textContent=''}
 }
}
init()
