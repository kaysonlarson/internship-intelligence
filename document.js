// The preview and PDF share a single layout in 72-point-per-inch page coordinates.
const paperFaces=[face0,face1]
if(typeof FontFace!=='undefined'&&document.fonts)for(const [i,f] of paperFaces.entries()){
 const font=new FontFace('ShortlistText','url(data:font/ttf;base64,'+f.data+')',{weight:i?'700':'400'})
 document.fonts.add(font);font.load().catch(()=>{})
}
const glyphId=(f,c)=>f.map[c.codePointAt(0)]
function textWidth(t,size,bold){
 const f=paperFaces[+bold]
 return Array.from(t).reduce((w,c)=>w+(f.w[glyphId(f,c)]||510),0)*size/1000
}
function wrapText(text,width,size,bold){
 const lines=[]
 let line=''
 for(const word of text.split(/\s+/)){
 const trial=line?line+' '+word:word
 if(textWidth(trial,size,bold)<=width){line=trial;continue}
 if(line)lines.push(line)
 line=''
 for(const c of word){
 if(line&&textWidth(line+c,size,bold)>width){lines.push(line);line=''}
 line+=c
 }
 }
 if(line)lines.push(line)
 return lines
}
function paginate(rows,layout='classic'){
 const pages=[[]],tight=layout==='compact',modern=layout==='modern',left=50.4,right=561.6
 let y=0,section='',prev='',unsupported=false
 for(const [i,row] of rows.entries()){
 const kind=row.type,t=row.text.normalize('NFC').replace(/[ﬀﬁﬂﬃﬄ]/g,c=>c.normalize('NFKC'))
 const name=kind==='name',contact=kind==='contact',head=kind==='section',bullet=kind==='bullet'
 if(head)section=t.toLowerCase()
 const match=!bullet&&!head&&!contact&&t.match(/^(.+?)\s+((?:Expected\s+)?(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|Spring|Summer|Fall|Winter)[a-z]*\.?\s+)?(?:19|20)\d{2}(?:\s*[-–—]\s*(?:(?:[A-Za-z]+\.?\s+)?(?:19|20)\d{2}|present|current))?)$/i)
 const isTitle=/experience|employment|work history/.test(section)&&prev==='dated'&&!bullet&&!head
 const noteLine=!head&&!bullet&&!match&&prev==='title'&&t.length>55
 const bold=!!(head||name||match||isTitle)
 const size=name?24:contact?9:noteLine?10:tight?10:11
 const leading=tight?12.5:13.84
 const gap=head?(prev==='contact'?25.2:25.85):prev==='section'?20.36:contact?18.8:bullet?(prev==='note'?19.5:18.86):noteLine?14.9:/involvement|activities/.test(section)?17.8:15.84
 const indent=bullet?11:0,date=match?.[2]||'',dw=textWidth(date,size,false)
 const lines=contact&&textWidth(t,size,false)<=right-left?[t]:wrapText(match?match[1]:t,right-left-indent-(date?dw+10:0),size,bold)
 const height=Math.max(0,lines.length-1)*leading
 y=y?y+gap*(tight?.86:1):name?65:57
 if(y+Math.min(height,670)+(head?42:match||isTitle?18:0)>747&&pages.at(-1).length){pages.push([]);y=57}
 for(const [k,line] of lines.entries()){
 if(k)y+=leading
 if(y>747){pages.push([]);y=57}
 const x=(name||contact)&&!modern?(612-textWidth(line,size,bold))/2:left+indent
 const add=(str,at,b)=>{if([...str].some(c=>glyphId(paperFaces[+b],c)==null))unsupported=true
 pages.at(-1).push({str,x:at,y,bold:b,size,i,rule:head&&k===lines.length-1,accent:modern&&(head||name)})}
 if(!k&&bullet)add('•',left,false)
 add(line,x,bold)
 if(!k&&date)add(date,right-dw,false)
 }
 prev=head?'section':match?'dated':isTitle?'title':noteLine?'note':kind
 }
 return {pages,unsupported}
}
function paperSVG(doc,rows,v){
 return doc.pages.map((page,index)=>'<svg viewBox="0 0 612 792" class="sheet" xmlns="http://www.w3.org/2000/svg" aria-label="Resume page '+(index+1)+'">'+page.map(p=>{
 const r=rows[p.i],change=!v.before&&(p.i!==r.id||v.original[r.id]?.text!==r.text)
 return (p.rule?'<path stroke="#101820" stroke-width=".65" d="M50.4 '+(p.y+3)+'H561.6"/>':'')+'<text data-cvrow="'+r.id+'" x="'+p.x+'" y="'+p.y+'" font-size="'+p.size+'" font-weight="'+(p.bold?700:400)+'" fill="'+(p.accent?'#006c65':'#000')+'"'+(change?' class="marked"':'')+'>'+esc(p.str)+'</text>'
 }).join('')+'</svg>').join('')
}
function makePDF(doc){
 if(doc.unsupported)throw Error('Unsupported glyph')
 const objects=['',''],put=s=>objects.push(s)
 const hex=n=>n.toString(16).padStart(4,'0')
 const stream=(s,key='')=>'<< '+key+' /Length '+s.length+' >>\nstream\n'+s+'\nendstream'
 const ids=paperFaces.map((f,i)=>{
 const bytes=atob(f.data),fontName='ShortlistText-'+(i?'Bold':'Regular')
 const file=put(stream(bytes,'/Length1 '+bytes.length))
 const desc=put('<< /Type /FontDescriptor /FontName /'+fontName+' /Flags 32 /FontBBox [-600 -350 1500 1200] /ItalicAngle 0 /Ascent 952 /Descent -268 /CapHeight 635 /StemV '+(i?125:80)+' /FontFile2 '+file+' 0 R >>')
 const cid=put('<< /Type /Font /Subtype /CIDFontType2 /BaseFont /'+fontName+' /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor '+desc+' 0 R /CIDToGIDMap /Identity /W [0 ['+f.w.join(' ')+']] >>')
 const pairs=Object.entries(f.map).map(([cp,g])=>'<'+hex(g)+'> <'+hex(+cp)+'>')
 let cmap='/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /SLUnicode def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n'
 while(pairs.length){const part=pairs.splice(0,90);cmap+=part.length+' beginbfchar\n'+part.join('\n')+'\nendbfchar\n'}
 const uni=put(stream(cmap+'endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend'))
 return put('<< /Type /Font /Subtype /Type0 /BaseFont /'+fontName+' /Encoding /Identity-H /DescendantFonts ['+cid+' 0 R] /ToUnicode '+uni+' 0 R >>')
 })
 const kids=doc.pages.map(page=>{
 const content=page.map(p=>{
 const b=+p.bold,s=[...p.str].map(c=>hex(glyphId(paperFaces[b],c))).join('')
 return (p.accent?'0 .42 .39':'0 0 0')+' rg BT /F'+b+' '+p.size+' Tf '+p.x.toFixed(2)+' '+(792-p.y).toFixed(2)+' Td <'+s+'> Tj ET\n'+(p.rule?'.65 w 50.4 '+(789-p.y)+' m 561.6 '+(789-p.y)+' l S\n':'')
 }).join('')
 const data=put(stream(content))
 return put('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F0 '+ids[0]+' 0 R /F1 '+ids[1]+' 0 R >> >> /Contents '+data+' 0 R >>')+' 0 R'
 })
 objects[0]='<< /Type /Catalog /Pages 2 0 R >>'
 objects[1]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+kids.length+' >>'
 let out='%PDF-1.5\n%\xE2\xE3\xCF\xD3\n',table='0000000000 65535 f \n'
 for(const [i,obj] of objects.entries()){table+=String(out.length).padStart(10,'0')+' 00000 n \n';out+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'}
 const start=out.length
 out+='xref\n0 '+(objects.length+1)+'\n'+table+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n'
 return new Blob([Uint8Array.from(out,c=>c.charCodeAt(0))],{type:'application/pdf'})
}
function downloadPDF(j){
 const v=version(j),doc=paginate(v.ordered,v.layout)
 if(doc.unsupported){v.before=false;render();window.print();return}
 const a=document.createElement('a')
 a.href=URL.createObjectURL(makePDF(doc))
 a.download='Resume-'+j.name.replace(/[^\w]+/g,'-')+'.pdf'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
