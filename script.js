'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const xy=p=>p.join(',');
let active,stepIds=[],persist=true;
function read(key, fallback){try{return JSON.parse(localStorage.getItem('camd.v1.'+key))??fallback;}catch{return fallback;}}
function save(key,value){try{localStorage.setItem('camd.v1.'+key,JSON.stringify(value));}catch{persist=false;}}
const checked=read('steps',{}),prefs=read('overlays',{dim:true,center:true,hatch:true});
function theme(t){document.documentElement.dataset.theme=t;$('#theme').textContent=t==='dark'?'Light mode':'Dark mode';}
theme(read('theme',matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
$('#theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(t);save('theme',t);};
function contains(vertices,[x,y]){
 let inside=false;
 for(let i=0,j=vertices.length-1;i<vertices.length;j=i++){
  const [a,b]=vertices[i],[c,d]=vertices[j];
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
 }
 return inside;
}
function area(p){return Math.abs(p.reduce((v,[x,y],i)=>{const [a,b]=p[(i+1)%p.length];return v+x*b-y*a;},0))/2;}
function boundary(it,items){if(it.area)return it.area;const hit=items.filter(b=>b.view===it.view&&b.kind==='path'&&b.closed&&contains(b.p,it.p[0])).sort((a,b)=>area(a.p)-area(b.p));return hit[0]?.p;}
function pathD(points,close){return 'M'+points.map(([x,y])=>x+' '+(-y)).join(' L')+(close?' Z':'');}
function arcD([[x1,y1],[x2,y2],[x3,y3]]){
 const det=2*(x1*(y2-y3)+x2*(y3-y1)+x3*(y1-y2));
 if(Math.abs(det)<1e-7)return pathD([[x1,y1],[x3,y3]]);
 const s1=x1*x1+y1*y1,s2=x2*x2+y2*y2,s3=x3*x3+y3*y3;
 const cx=(s1*(y2-y3)+s2*(y3-y1)+s3*(y1-y2))/det,cy=(s1*(x3-x2)+s2*(x1-x3)+s3*(x2-x1))/det;
 const a=Math.atan2(y1-cy,x1-cx),b=Math.atan2(y3-cy,x3-cx),tau=2*Math.PI;
 const ccw=det>0,span=((ccw?b-a:a-b)+tau)%tau,r=Math.hypot(x1-cx,y1-cy);
 return 'M'+x1+' '+(-y1)+' A'+r+' '+r+' 0 '+Number(span>Math.PI)+' '+Number(!ccw)+' '+x3+' '+(-y3);
}
function bounds(items){const pts=items.flatMap(i=>i.kind==='circle'?[[i.p[0][0]-i.r,i.p[0][1]-i.r],[i.p[0][0]+i.r,i.p[0][1]+i.r]]:i.p);
 return {l:Math.min(...pts.map(p=>p[0])),r:Math.max(...pts.map(p=>p[0])),b:Math.min(...pts.map(p=>p[1])),t:Math.max(...pts.map(p=>p[1]))};}
function dimSVG(i,font){
 const [[x,y],[X,Y],[a,b]]=i.p, horizontal= x!==X&&(y===Y||b>=Math.max(y,Y)||b<=Math.min(y,Y));
 const p=horizontal?[[x,y],[x,b],[X,b],[X,Y]]:[[x,y],[a,y],[a,Y],[X,Y]];
 const u=horizontal?x:a,v=horizontal?b:y,U=horizontal?X:a,V=horizontal?b:Y;
 const h=font*.5;
 return '<g class="dimension" fill="none" stroke-width=".55"><path d="'+pathD(p)+'"/><path d="'+pathD([[u-h,v-h],[u+h,v+h]])+' '+pathD([[U-h,V-h],[U+h,V+h]])+'"/></g><text class="dimtext" font-size="'+font+'" text-anchor="middle" transform="translate('+((u+U)/2)+' '+(-(v+V)/2)+') rotate('+(horizontal?0:-90)+')" y="-1.4">'+num(Math.abs(horizontal?X-x:Y-y))+'</text>';
}
function paint(el,id,v,unique){
 const m=drawings[id],items=m.items.filter(i=>v==='all'||i.view===Number(v)),bb=bounds(items);
 const span=Math.max(bb.r-bb.l,bb.t-bb.b,10),fs=Math.max(1.55,span*.029),pad=fs*2.4,pat=unique+'-lines';
 el.setAttribute('viewBox',[bb.l-pad,-bb.t-pad,bb.r-bb.l+2*pad,bb.t-bb.b+2*pad].join(' '));
 let svg='<defs>'+[0,1].map(n=>'<pattern id="'+pat+n+'" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate('+(n?45:-45)+')"><path d="M0 0V3" stroke="var(--blue)" stroke-width=".42"/></pattern>').join('')+'</defs>';
 function shape(i){
 const [[x,y]]=i.p,cls=i.layer.toLowerCase(),sw=['object','arrow','cutting'].includes(cls)?Math.max(.48,span*.004):Math.max(.25,span*.002);
 if(i.kind==='dim')return dimSVG(i,fs);
 if(i.kind==='text')return '<text class="dimtext" x="'+x+'" y="'+(-y)+'" font-size="'+i.size+'">'+esc(i.value)+'</text>';
 if(i.kind==='hatch'){
 const p=boundary(i,m.items),c=m.items.find(j=>j.kind==='circle'&&j.view===i.view&&Math.hypot(j.p[0][0]-x,j.p[0][1]-y)<j.r);
 const fill='url(#'+pat+Number((id==='stud'&&y<70)||(id==='coupling'&&x>312)||(id==='rivets'&&y>143))+')';
 if(!p&&c)return '<circle class="hatch" cx="'+c.p[0][0]+'" cy="'+(-c.p[0][1])+'" r="'+c.r+'" fill="'+fill+'"/>';
 if(!p)return '';
 const holes=(i.holes||[]).map(({p:[a,b],r})=>' M'+(a-r)+' '+(-b)+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z').join('');
 return '<path class="hatch" d="'+pathD(p,true)+holes+'" fill-rule="evenodd" fill="'+fill+'"/>';
 }
 const attr=' class="'+cls+'" fill="none" stroke-width="'+sw+'" stroke-linejoin="round"';
 if(i.kind==='circle')return '<circle'+attr+' cx="'+x+'" cy="'+(-y)+'" r="'+i.r+'"/>';
 return '<path'+attr+' d="'+(i.kind==='arc'?arcD(i.p):pathD(i.p,i.closed))+'"/>';
 }
 let captions='';
 if(v==='all' && m.labels.length>1){
  for(const [j,label] of m.labels.entries()){
   const extent=bounds(items.filter(i=>i.view===j));
   const name=label.name;
   captions+='<text class="caption" text-anchor="middle" font-size="'+(fs*.73)+'" x="'+((extent.l+extent.r)/2)+'" y="'+(-extent.b+fs*1.15)+'">'+esc(name)+'</text>';
  }
 }
 el.innerHTML=svg+captions+[...items].sort((a,b)=>Number(b.kind==='hatch')-Number(a.kind==='hatch')).map(shape).join('');
}
function teachingFor(id){return teaching[id]??(id==='stud'||id==='heads'?teaching.fast:['p6','p7','p10','bracket'].includes(id)?teaching.ortho:teaching.section);}
function step(key,title,html){
 const id=[active[0],drawings[active[0]].revision,key].filter(Boolean).join('/');stepIds.push(id);
 return '<div class="step"><input aria-label="'+esc(title)+' completed" id="step-'+key+'" data-step="'+id+'" type="checkbox" '+(checked[id]?'checked':'')+'><label for="step-'+key+'"><b>'+esc(title)+'</b>'+html+'</label></div>';
}
function toolName(i){return ({path:i.p.length===2?'LINE':'PLINE',circle:'CIRCLE',arc:'ARC',hatch:'HATCH',dim:'DIMLINEAR',text:'TEXT'})[i.kind];}
function sequence(i){
 const cmd=toolName(i),p=i.p.map(xy);
 switch(i.kind){
 case 'path':return [cmd,...p,i.closed?'C':'[Enter to finish]'];
 case 'circle':return [cmd,p[0],i.r];
 case 'arc':return [cmd,...p];
 case 'dim':return [cmd,...p];
 case 'text':return [cmd,p[0],i.size,0,i.value,'[finish text]'];
 default:return [];
 }
}
function guide(i,n,angle){
 const cmd=toolName(i),[alias,place]=commands[cmd];
 const name=({Cutting:'Cutting plane',Arrow:'Viewing arrow',Object:'Visible outline',Hidden:'Hidden edge',Center:'Centreline',Hatch:'Section lining',Dimension:'Annotation',Detail:'Thread detail'})[i.layer];
 const label=cmd==='CIRCLE'?'circle, radius '+i.r+' mm':cmd==='PLINE'?(i.closed?'closed outline':'connected edges'):cmd==='LINE'?'line':cmd.toLowerCase();
 const menu='Home → Layers → layer list → <strong>'+i.layer+'</strong>. ';
 let body=menu+'Ribbon: '+esc(place)+'. Command: <strong>'+cmd+'</strong> ('+alias+'). ';
 if(cmd==='TEXT'){body+='Type the insertion point <code>'+xy(i.p[0])+'</code> and press Enter. Enter height '+i.size+' and rotation 0, pressing Enter after each. Type <code>'+esc(i.value)+'</code>, press Enter, then press Enter on the empty line to finish.';}
 else if(cmd==='HATCH')body+='Choose ANSI31, scale 1 and angle '+angle+'°. Click Pick Points, type <code>'+xy(i.p[0])+'</code>, press Enter, then click Close Hatch Creation. If the ribbon closes after Enter, the hatch is already complete.';
 else body+='<span class="keys">'+sequence(i).map(esc).join(' ↵ ')+'</span>';
 return step('draw-'+n,(n+1)+'. '+name+' · '+label,body);
}
function nav(){
 const q=$('#search').value.trim().toLowerCase();let group='',html='';
 for(const s of sheets){if(!s.join(' ').toLowerCase().includes(q) &&
    !(drawings[s[0]].revision==='III2' && s[7].split(' ').some(plate=>plate.split('-')[0]===q)))continue;
 if(group!==s[2]){group=s[2];html+='<div class="group">'+group+'</div>';}
 html+='<a href="#'+s[0]+'" '+(s[0]===active?.[0]?'aria-current="page"':'')+'><span>'+s[1]+'</span>'+s[3]+'</a>';
 }
 if(q){for(const [n,[name,body]] of topics.entries()){if((name+' '+body).toLowerCase().includes(q))html+='<a href="#topic-'+n+'"><span>Ref.</span>'+name+'</a>';}}
 $('#index').innerHTML=html||'<p>No matching sheet. Try a part name or page number.</p>';
}
function progress(){const done=stepIds.filter(id=>checked[id]).length;$('#count').textContent=done+' of '+stepIds.length+' steps'+(persist?' · saved on this device':' · session only');$('#bar').max=stepIds.length;$('#bar').value=done;}
function plates(s){if(!s[7])return '';
 return '<details><summary>Inspect original manual plates · pp. '+s[4]+'</summary><div class="sourcegrid">'+s[7].split(' ').map(key=>'<button data-plate="'+key+'"><img loading="lazy" alt="Original drawing on page '+key.split('-')[0]+'" src="assets/p'+key+'.webp"><small>Page '+key.split('-')[0]+' · enlarge ↗</small></button>').join('')+'</div></details>';
}
function render(){
 const destination=location.hash.slice(1);
 active=sheets.find(s=>s[0]===destination)||(destination.startsWith('topic-')?sheets.find(s=>s[0]==='heads'):sheets[0]);const s=active,id=s[0],m=drawings[id],t=teachingFor(id);stepIds=[];nav();
 const views=m.labels.map((v,j)=>'<option value="'+j+'">'+esc(v.name)+'</option>').join('');
 const mistakes=t.slice(1,3).map(pair=>pair.split('|')).map(([q,a])=>'<div class="callout"><strong>'+q+'</strong><br>'+a+'</div>').join('');
 const qs=t.slice(3).map(pair=>pair.split('|')).map(([q,a])=>'<details><summary>'+q+'</summary>'+a+'</details>').join('');
 const viewsInfo=m.labels.map((v,j)=>(j+1)+'. '+v.name).join(' · ');
 const grp=m.labels.map((v,j)=>{
 const items=m.items.map((i,n)=>({i,n})).filter(x=>x.i.view===j);
 return '<details class="viewsteps" '+(!j?'open':'')+'><summary>'+esc(v.name)+' · '+items.length+' actions</summary>'+items.map(({i,n})=>guide(i,n,(id==='stud'&&i.p[0][1]<70)||(id==='rivets'&&i.p[0][1]>143)||(id==='coupling'&&i.p[0][0]>312)?90:0)).join('')+'</details>';
 }).join('');
 const projection=m.revision==='III2'?'Follow the labelled view arrangement on this plate. The sections are placed for comparison.':id==='p7'?'Third angle. Place the plan above the front view.': 'First angle for orthographic layouts. Place the plan below the front and the right-side view to its left.';
 $('#main').innerHTML='<div class="eyebrow">'+s[2]+' / '+s[1]+'</div><h2>'+s[3]+'</h2><div class="meta">Manual pp. '+s[4]+' · Drawing '+id.toUpperCase()+'</div><h3>Aim &amp; real-world context</h3><p class="intro">'+s[5]+'</p><p>'+s[6]+'</p>'+m.notes.map(n=>'<p class="callout">'+n+'</p>').join('')+
 '<section><h3>Blueprint viewer</h3><div class="row"><label for="view">Drawing view</label><select id="view"><option value="all">Whole drawing</option>'+views+'</select></div><div class="switches">'+[['dim','Dimensions','Dimension'],['center','Centerlines','Center'],['hatch','Sectional hatching','Hatch']].map(([key,label,l])=>'<label><input type="checkbox" data-overlay="'+key+'" data-layer="'+l+'">'+label+'</label>').join('')+'</div><div class="blueprint"><svg id="blue" role="img" aria-label="'+s[3]+' construction"></svg></div><p class="meta">'+esc(viewsInfo)+'</p>'+plates(s)+'</section>'+
 '<section><div class="row"><h3>Lab progress</h3><span id="count" class="status" aria-live="polite"></span></div><progress id="bar"></progress><p>Suggested two-hour split: 5 min attendance, 15 min concept, 15 min demonstration, 75 min drawing, 10 min checking and viva.</p></section>'+
 '<details><summary>Teacher’s pre-lab setup checklist</summary><p>'+projection+' For hand-drafted 2D views, the arrangement on the sheet sets the projection.</p><table><thead><tr><th>Layer</th><th>Linetype</th><th>Weight (mm)</th></tr></thead><tbody>'+layers.map(l=>'<tr>'+l.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+prep.map(([a,b],j)=>step('setup-'+j,a,esc(b))).join('')+'</details>'+
 '<section id="construction"><div class="eyebrow">AutoCAD 2020 · Model space</div><h3>Click-by-click construction</h3><p>Start at the command line. Each ↵ means press Enter after the preceding entry, including the last value. At <code>[Enter to finish]</code>, press Enter on an empty prompt. Coordinates are absolute X,Y in mm. Press Esc twice if a different command is active. The origins and page spacing are classroom choices.</p>'+grp+
 (supplements[id]?'<details class="viewsteps"><summary>'+esc(supplements[id].title)+'</summary>'+supplements[id].steps.map(([title,body],j)=>step('supp-'+j,title,esc(body))).join('')+'</details>':'')+
 (id==='commands'?'<details class="viewsteps"><summary>Editing and display drills</summary>'+drills.map(([a,b],j)=>step('drill-'+j,a,esc(b))).join('')+'</details>':'')+
 step('check','Check and save',checkpoints[id]+' Type Z ↵ E ↵. Compare each view with the plate and its stated dimensions. Type DI ↵, enter the two endpoints of a dimension shown above and read Distance (use Delta X or Delta Y for a projected dimension). Press Ctrl+S.')+'</section>'+
 '<section><h3>Common student mistakes &amp; quick fixes</h3>'+mistakes+'</section>'+
 '<details id="viva"><summary>Instructor Notes &amp; Viva Questions</summary><p>'+t[0]+'</p>'+qs+'</details>'+
 (['zero','heads','stud'].includes(id)?'<section><h3>Sheet 3 freehand sketch reference</h3><dl>'+topics.map(([a,b],j)=>'<dt id="topic-'+j+'">'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl></section>':'')+
 '<details><summary>Manual viva revision and reading · pp. 66–67</summary>'+referenceViva.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'<p>Manual reading: R. K. Dhawan and P. S. Gill, <em>A Textbook of Machine Drawing</em>. Further reading: S. Trymbaka Murthy, <em>Computer Aided Engineering Drawing</em>; K. R. Gopalakrishna, <em>Engineering Graphics</em>; W. J. Luzadder and J. M. Duff, <em>Fundamentals of Engineering Drawing</em>.</p></details>'+
 '<section class="row">'+(sheets.indexOf(s)>0?'<a href="#'+sheets[sheets.indexOf(s)-1][0]+'">← Previous plate</a>':'')+(sheets.indexOf(s)<sheets.length-1?'<a href="#'+sheets[sheets.indexOf(s)+1][0]+'">Next plate →</a>':'')+'</section>';
 $('#view').onchange=()=>display();display();progress();document.title=s[3]+' · CAMD Drawing Studio';
}
function display(){
 const view = $('#view').value;
 const model = drawings[active[0]];
 paint($('#blue'), active[0], view, 'lesson');
 for (const input of document.querySelectorAll('[data-overlay]')) {
  const available = model.items.some(item => item.layer === input.dataset.layer && (view === 'all' || item.view === Number(view)));
  input.disabled = !available;
  input.checked = available && prefs[input.dataset.overlay];
  input.title = available ? '' : 'This view has no marks on this layer.';
  $('#blue').classList.toggle('hide-' + input.dataset.overlay, !input.checked);
 }
}
$('#main').addEventListener('change',e=>{if(e.target.dataset.step){checked[e.target.dataset.step]=e.target.checked;save('steps',checked);progress();}if(e.target.dataset.overlay){prefs[e.target.dataset.overlay]=e.target.checked;save('overlays',prefs);display();}});
$('#main').addEventListener('click',e=>{const b=e.target.closest('[data-plate]');if(!b)return;$('#large').src='assets/p'+b.dataset.plate+'.webp';$('#large').alt=active[3]+' — original manual illustration';$('#caption').textContent='CAMD Lab Manual · page '+b.dataset.plate.split('-')[0];$('#lightbox').showModal();});
$('#dismiss').onclick=()=>$('#lightbox').close();
function listTools(){const q=$('#lookup').value.toLowerCase().trim();$('#cmdlist').innerHTML=Object.entries(commands).filter(([k,a])=>[k,...a].join(' ').toLowerCase().includes(q)).map(([k,[a,p,d]])=>'<div class="cmd"><strong>'+k+' · '+a+'</strong><small>'+p+'</small>'+d+'</div>').join('')||'No matching command.';}
$('#cheat').onclick=()=>{$('#lookup').value='';listTools();$('#modal').showModal();$('#lookup').focus();};$('#close').onclick=()=>$('#modal').close();
$('#lookup').oninput=listTools;$('#search').oninput=nav;
document.addEventListener('click',e=>{const a=e.target.closest('[data-jump]');if(!a)return;e.preventDefault();const target=document.getElementById(a.dataset.jump);if(target.tagName==='DETAILS')target.open=true;if(a.classList.contains('skip'))target.focus({preventScroll:true});target.scrollIntoView();});
window.addEventListener('hashchange',()=>{render();$('#main').focus({preventScroll:true});(document.getElementById(location.hash.slice(1))||$('#main')).scrollIntoView();});
render();paint($('#cover'),'coupling',0,'hero');
