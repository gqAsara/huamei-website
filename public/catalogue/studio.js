'use strict';
const industries = {
  beauty:{name:'Beauty & fragrance', hero:'Beauty &|fragrance', intro:'Start with the bottle, jar or bar. Compare cartons and gift sets, then specify the clearance your product needs.', prompt:'Container dimensions, cap height and filled weight', options:['Single product','Discovery set','Gift assortment']},
  drinks:{name:'Wine & spirits', hero:'Wine &|spirits', intro:'Compare how bottles travel, stand on a shelf and arrive as gifts. Start your brief with the filled bottle and its destination.',prompt:'Bottle dimensions, neck clearance and filled weight',options:['Single bottle','Two-bottle set','Bottle & glassware']},
  food:{name:'Confectionery', hero:'Confectionery|packaging',intro:'Plan a gift box around the number of pieces, their wrappers and the spacing between them.',prompt:'Piece count, wrapped dimensions and tray layout', options:['Single layer','Two layers','Assorted pieces']},
  jewellery:{name:'Jewellery & watches',hero:'Jewellery|packaging',intro:'From a single ring to a matching set, start with how the piece sits, how the box opens and how a customer lifts it out.',prompt:'Item dimensions, fastening and presentation position',options:['Ring roll','Earring card','Pendant tabs']},
  fashion:{name:'Fashion & retail',hero:'Fashion &|retail',intro:'Plan the boutique handover or the first opening at home. Compare carriers and mailers against the folded garment or accessory.',prompt:'Folded product dimensions, loaded weight and sales channel',options:['Retail handover','Online order','Seasonal gifting']},
  lifestyle:{name:'Lifestyle & gifting',hero:'Lifestyle &|gifting',intro:'Choose a structure for the items in your set, the way they are arranged and the journey from packing table to recipient.',prompt:'Item list, packed dimensions and shipping method', options:['Single gift','Gift assortment','Subscription set']}
};
const formats = {
  rigid:{name:'Rigid boxes',short:'Rigid box',intro:'A board-built presentation box for retail handover and gifting.',prompt:'Specify the lid fit, board build and wrapped finish.'},
  collapsible:{name:'Folding rigid boxes',short:'Folding rigid box',intro:'A gift box with rigid panels that stores flat and folds into shape at the packing table.',prompt:'Specify the assembled size, closure and space available for flat storage.'},
  carton:{name:'Folding cartons',short:'Folding carton',intro:'A flat-delivered carton for individual products or grouped units.',prompt:'Specify the packed size, closure and artwork for each panel.'},
  drawer:{name:'Drawer boxes',short:'Drawer box',intro:'A sliding tray and sleeve that reveal the product as the customer opens the pack.',prompt:'Specify the tray depth, pull and clearance around the item.'},
  bag:{name:'Paper bags',short:'Paper bag',intro:'A paper carrier sized for the purchase and the weight at handover.',prompt:'Specify the finished width, gusset, handle and loaded weight.'},
  mailer:{name:'Corrugated mailers',short:'Corrugated mailer',intro:'A shipping pack designed around the filled product and the delivery route.',prompt:'Specify the load, internal protection and delivery method.'},
  inserts:{name:'Custom inserts',short:'Custom insert',intro:'A fitted support that holds, separates or presents the contents of a box.',prompt:'Share a product drawing, the number of cavities and how the item lifts out.'}
};
const ownPhotos = [
 ['factory-exterior','The Huamei factory','Factory exterior'],['showroom','Sample room','Packaging samples and structures'],['print-inspection','Prototype cutting','Structural sampling'],['press-room','Offset printing','Print production'],['quality-lab','Inspection equipment','Quality control'],['warehouse','Warehouse storage','Packed goods'],['dispatch','Dispatch','Preparation for loading'],['factory-visit','Client visit','Huamei reception'],['sample-review','Sample review','Project discussion'],['design-team','Project office','Design and coordination']
];
const kindNames={brief:'Custom packaging brief',pack:'Packaging reference',process:'Packing in practice',scene:'Industry photograph',archive:'Design archive'};
// Keep the photographer's original title and credit alongside each application.
const fieldNotes={
 'px-6969967':{
  title:'A paper bag at the counter',
  summary:'A customer picks up both handles with one hand. Try the same movement with the heaviest purchase in the bag. The base should sit flat as the handles come together.',
  specs:[['Measure','Width and depth of the largest box'],['Check on a sample','Grip space and how the handles attach to the bag'],['For a quote','Packed weight, handle style and quantity']]
 },
 'px-6958425':{
  title:'Opening a skincare mailer',
  summary:'The bottle sits in a bed of shredded paper. Look at how much room there is around the cap and where your fingers can reach under the bottle. Try a fitted paper insert if the bottle shifts in transit.',
  specs:[['Measure','Length with cap, widest diameter and filled weight'],['Check on a sample','Bottle movement and clearance under the lid'],['For a quote','Number of bottles per pack and delivery method']]
 },
 'px-7289727':{
  title:'Ready for dispatch',
  formats:['mailer'],
  summary:'At a packing bench, the operator needs a clear spot for the shipping label. Fold the carton, pack a typical order and check where the tape and label land before you approve the artwork.',
  specs:[['Measure','Shipping label and available space on the closed box'],['Check on a sample','Can the label lie flat without crossing a fold or seam?'],['For a quote','Packed dimensions, weight and delivery destination']]
 }
};
const records=(window.LICENSED_CATALOG || []).filter(r=>r.kind!=='sample').map(r=>fieldNotes[r.id]?{...r,...fieldNotes[r.id]}:r);
const byId=new Map(records.map(r=>[r.id,r]));
const bottleMailer=byId.get('px-6958425');
if(bottleMailer){
 bottleMailer.gallery=[['px-6958425','Open the mailer'],['px-6958457','Lift the bottle'],['px-6958453','Check the cushioning']]
  .filter(([id])=>byId.has(id)).map(([id,label])=>{
   const {gallery,...record}=byId.get(id);
   return {photo:record.photo,alt:record.original,label,record};
  });
}
const drawerBriefId='jewellery-drawer';
const $=s=>document.querySelector(s);
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const encode=(route,values={})=>{const q=new URLSearchParams(Object.entries(values).filter(([,v])=>v!==''&&v!=null));return '#'+route+(q.size?'?'+q:'')};
const imageUrl=file=>'/catalogue/'+file;
const img=(file,alt,lazy=true)=>'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' decoding="async" src="'+h(imageUrl(file))+'" alt="'+h(alt)+'">';
const link=(label,href,cls='under')=>'<a class="'+cls+'" href="'+h(href)+'">'+h(label)+'</a>';
const refUrl=(r,params={})=>encode(r.kind==='brief'?'product/'+r.id:'case/'+r.id,params);
const titleCase=s=>s.charAt(0).toUpperCase()+s.slice(1);
const count=n=>n.toLocaleString('en-US');
const viewName=r=>kindNames[r.kind]||'Packaging reference';
const industryOf=(r,chosen)=>r?.sectors?.includes(chosen)?chosen:r?.sectors?.[0]||'';
const formatOf=(r,chosen)=>r?.formats?.includes(chosen)?chosen:r?.formats?.[0]||'';
const findRows=(s='',f='')=>records.filter(r=>(!s||r.sectors.includes(s))&&(!f||r.formats.includes(f)));
const boxRows=rows=>rows.filter(r=>['pack','archive'].includes(r.kind));
function bread(items){return '<nav class="path" aria-label="Breadcrumb">'+items.map((item,i)=>(i?'<span aria-hidden="true">/</span>':'')+(item[1]?link(item[0],item[1],''):h(item[0]))).join('')+'</nav>'}
function headline(k,t,extra=''){return '<div class="heading-line"><div><span class="suptitle">'+h(k)+'</span><h2>'+h(t)+'</h2></div>'+extra+'</div>'}
function card(r,context={}){return '<a class="pic-card" href="'+h(refUrl(r,context))+'"><div class="pic">'+img(r.photo,r.title)+'</div><span class="card-note">'+h(viewName(r))+'</span><h3>'+h(r.title)+'</h3></a>'}
function grid(cards){return '<div class="picture-grid">'+cards.join('')+'</div>'}
function frame(body){return '<div class="wrap studio">'+body+'</div>'}
function quoteStrip(title,copy,href='#quote'){return '<section class="quote-strip section-space"><div><h2>'+h(title)+'</h2><p>'+h(copy)+'</p></div>'+link('Request a quote',href,'btn')+'</section>'}
const photoEdit = window.PHOTO_SELECTION || {home:['un-zPYro5uenhs','px-9159719'],industry:{},features:{},formats:{}};
function drawerBrief(){
 const opening=byId.get(photoEdit.drawer), jewellery=byId.get(photoEdit.jewel);
 if(!opening || !jewellery)return null;
 const views=[
   {ref:opening, short:'Sliding structure', label:'Drawer construction · '+opening.title},
   {ref:jewellery, short:'Jewellery presentation', label:'Jewellery presentation reference · '+jewellery.title}
 ];
 return {...opening,id:drawerBriefId,title:'Plan a jewellery drawer box',kind:'brief',sectors:['jewellery'],formats:['drawer'],
  summary:'The pink drawer slides out of a red sleeve with a ribbon pull. The second image shows another way to hold jewellery on an insert. Share the size of your piece to specify your own drawer box.',
  specs:[['Opening','Paper sleeve and sliding tray'],['For a quote','Share the size and weight of your piece and the insert you prefer.']],
  gallery:views.map(v=>({photo:v.ref.photo,alt:v.ref.title,label:v.label,short:v.short,record:v.ref}))};
}
const brief=drawerBrief();
if(brief)byId.set(drawerBriefId,brief);
const legacyProducts={'huamei-rigid':'rigid','huamei-carton':'carton','huamei-bag':'bag','huamei-mailer':'mailer','huamei-food':'rigid','huamei-bottle':'carton'};
const own=(id)=>'assets/'+id+'.webp';
let slideIndex=0;

const ar='<span aria-hidden="true">↗</span>';
const invitation=(title,body)=>'<div class="invitation"><div><h2>'+title+'</h2><p>'+body+'</p></div><a class="btn primary" href="#quote">Request a quote '+ar+'</a></div>';

let disposeFilm;
function setupFilm(){
 const video=main.querySelector('#film');
 const link=main.querySelector('.film-link');
 const playlist='/video/huamei-v6/film.m3u8';
 const fallback='/video/huamei-v6/film-en.mp4';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const automatic=!reduced&&!navigator.connection?.saveData;
 let player,preload,visibility;
 let visible=false,active=false,ready=false,resume=automatic,disposed=false;
 video.muted=true;

 function play(){
  if(active&&ready&&resume){
   video.play().catch(()=>{/* The native play button is available if autoplay is blocked. */});
  }
 }
 function sync(){
  active=visible&&!document.hidden;
  if(active)play();
  else video.pause();
 }
 function useMp4(){
  if(disposed)return;
  const position=video.currentTime;
  player?.destroy();
  player=null;
  video.onerror=null;
  video.src=fallback;
  if(position)video.currentTime=position;
  ready=true;
  play();
 }
 async function prepare(){
  preload.disconnect();
  // Prefer bounded byte ranges on MSE browsers. Safari can stream natively.
  if((!window.MediaSource||window.ManagedMediaSource)&&video.canPlayType('application/vnd.apple.mpegurl')){
   video.onerror=useMp4;
   video.src=playlist;
   video.preload='auto';
  }else{
   try{
    await import('/vendor/hls-1.6.16/hls.light.min.js');
    if(disposed)return;
    const Hls=window.Hls;
    if(!Hls.isSupported())return useMp4();
    player=new Hls({
     maxBufferLength:6,maxMaxBufferLength:6,backBufferLength:12,
     abrBandWidthFactor:0.8,abrBandWidthUpFactor:0.55,
    });
    player.on(Hls.Events.ERROR,(_,error)=>{if(error.fatal)useMp4()});
    player.loadSource(playlist);
    player.attachMedia(video);
   }catch{
    return useMp4();
   }
  }
  ready=true;
  play();
 }

 link.onclick=event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  video.scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});
  video.focus({preventScroll:true});
  resume=true;
  play();
 };
 // Only resume after a visibility pause. Respect pauses made by the visitor.
 // Reserve more headroom for slow segments only while the film is playing.
 video.onplaying=()=>{if(player)player.config.maxMaxBufferLength=42};
 video.onpause=()=>{
  if(player)player.config.maxMaxBufferLength=6;
  if(active)resume=false;
 };
 video.onplay=()=>{resume=true};
 video.onvolumechange=()=>{video.loop=video.muted};
 if('IntersectionObserver' in window){
  visibility=new IntersectionObserver(([entry])=>{
   visible=entry.intersectionRatio>=0.35||entry.intersectionRect.height>=innerHeight*0.6;
   sync();
  },{threshold:[0,0.15,0.35,0.6]});
  visibility.observe(video);
  if(automatic){
   preload=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting)prepare();
   },{rootMargin:'600px 0px'});
   preload.observe(video);
  }else useMp4();
 }else{
  visible=true;
  resume=false;
  useMp4();
  sync();
 }
 document.addEventListener('visibilitychange',sync);
 disposeFilm=()=>{
  disposed=true;
  preload?.disconnect();
  visibility?.disconnect();
  document.removeEventListener('visibilitychange',sync);
  video.pause();
  player?.destroy();
  video.removeAttribute('src');
  video.load();
 };
}
function homeGallery(){
 const feature=$('#feature');
 if(!feature)return;
 setupFilm();
 studioCollection.loadInformation(main.querySelector('#hm-information'));
 feature.onclick=event=>{
  const b=event.target.closest('[data-step]');
  if(!b)return;
  const length=studioCollection.count;
  slideIndex=(slideIndex+Number(b.dataset.step)+length)%length;
  feature.innerHTML=studioCollection.slide(slideIndex);
  feature.querySelector('[data-step="'+b.dataset.step+'"]').focus({preventScroll:true});
 }
}
function home(){
 return `${studioCollection.opening(slideIndex)}
 <section class="wrap block"><div class="visit-feature">
   <video id="film" controls muted playsinline loop preload="none" width="1920" height="1080" poster="/video/huamei-v6/cover.jpg" aria-label="Huamei company film">
    <track kind="captions" srclang="en" label="English" src="/video/huamei-v6/film-en.vtt">
    <track kind="subtitles" srclang="zh-Hans" label="中文" src="/video/huamei-v6/film-zh.vtt">
    <a href="/video/huamei-v6/film-en.mp4">Watch the Huamei film</a>
   </video>
   <div><span class="kicker tint">At Huamei</span><h2>Meet the people behind your pack.</h2><p>From the sample room to the press floor, see where Huamei develops and produces paper packaging.</p><a class="under" href="#factory">Visit the factory →</a></div>
  </div></section>

 ${studioCollection.foldout()}
 ${studioCollection.afterFilm()}`;
}

const filters={all:'All images',boxes:'Packaging references',context:'Scenes & packing',archive:'Design archive'};
function library(params){const s=Object.hasOwn(industries,params.get('industry'))?params.get('industry'):'',f=Object.hasOwn(formats,params.get('format'))?params.get('format'):'';
 const type=Object.hasOwn(filters,params.get('type'))?params.get('type'):'all',term=(params.get('q')||'').trim().slice(0,120);
 const all=findRows(s,f).filter(r=>(type==='all'||(type==='boxes'?['pack','archive'].includes(r.kind):type==='context'?['scene','process'].includes(r.kind):r.kind===type))&&(!term||[r.title,r.caption,r.author,r.summary,...r.sectors,...r.formats].join(' ').toLowerCase().includes(term.toLowerCase())));
 const pp=18,pages=Math.max(1,Math.ceil(all.length/pp)),n=Math.max(1,Math.min(pages,parseInt(params.get('page'),10)||1));
 const opts=(obj,value,any)=>'<option value="">'+any+'</option>'+Object.entries(obj).map(([k,v])=>'<option value="'+k+'" '+(k===value?'selected':'')+'>'+h(v.name)+'</option>').join('');
 const config={industry:s,format:f,type:type==='all'?'':type,q:term};
 const controls='<form id="catalog-filter" class="controlbar"><label>Industry<select name="industry" aria-label="Industry">'+opts(industries,s,'All industries')+'</select></label><label>Structure<select name="format" aria-label="Structure">'+opts(formats,f,'All structures')+'</select></label><label>Showing<select name="type" aria-label="Showing">'+Object.entries(filters).map(([k,v])=>'<option value="'+k+'" '+(k===type?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>Search<input name="q" type="search" value="'+h(term)+'" placeholder="Box, detail or photographer"></label><button class="btn primary" type="submit">Apply</button></form>';
 return frame(bread([['Home','#home'],['Design library']])+'<div class="pagelead"><span class="suptitle">Packaging research</span><h1>Design library</h1><p>This inspiration library includes third-party designs and public collections. See Our work for the Huamei collection. Each reference credits its source. Choose the structure or detail you want to include in your own brief.</p></div>'+controls+'<p class="result-count" role="status">'+(all.length?'Showing '+((n-1)*pp+1)+'–'+Math.min(n*pp,all.length)+' of '+count(all.length):'No matches. Try a different search or clear the filters.')+'</p>'+grid(all.slice((n-1)*pp,n*pp).map(r=>card(r,{industry:s,format:f})))+'<div class="pager">'+(n>1?link('Previous',encode('cases',{...config,page:n-1}), ''):'<span></span>')+'<span>Page '+n+' of '+pages+'</span>'+(n<pages?link('Next page',encode('cases',{...config,page:n+1}), ''):'<span></span>')+'</div>')}
function credits(r,includeExtra=true){
 const external=(text,url)=>url?'<a href="'+h(url)+'" target="_blank" rel="noopener noreferrer">'+h(text)+'</a>':h(text);
 const parts=[h(r.author),r.url&&external('Original on '+r.source,r.url),h(r.original),r.license&&external(r.license,r.terms),h(r.edit)];
 return '<div class="photo-credit">'+parts.filter(Boolean).join(' · ')+'</div>'+(includeExtra&&r.additional?credits(r.additional,false):'');
}
function safeQty(s){return /^[1-9]\d{0,8}$/.test(s||'')?s:''}
function selection(r,p){
 const industry=industryOf(r,p.get('industry')), format=formatOf(r,p.get('format'));
 const options=r.id===drawerBriefId?industries.jewellery.options:industries[industry]?.options||['Single product','Assorted set','Help me choose'];
 const option=options.includes(p.get('option'))?p.get('option'):options[0];
 return {industry,format,options,option,quantity:safeQty(p.get('quantity'))};
}
function specTable(rows){return '<dl class="specset">'+rows.filter(([,v])=>v).map(([k,v])=>'<div><dt>'+h(k)+'</dt><dd>'+h(v)+'</dd></div>').join('')+'</dl>'}
function referencePage(r,p){
 const sel=selection(r,p),market=industries[sel.industry],fmt=formats[sel.format];
 const context=sel.industry?{industry:sel.industry}:{};
 const pictures=r.gallery||[{photo:r.photo,label:r.kind==='scene'?'Industry scene':'Reference view',alt:r.title}];

 const intro=r.summary||({scene:'Use this setting to describe how your customer will encounter the product. Include the size and structure you want in your brief.',process:'Use this packing detail to describe your own workflow. Add the product and packaging requirements when you request a quote.',archive:'A paper packaging object from a public collection. Its original design and construction are presented here as a reference.'}[r.kind] || (market?.intro||'Use this photograph as a starting point for your own packaging specification.'));

 const specs=r.specs||[['Application',market?.name],['Format',fmt?.name],['Briefing detail',market?.prompt||fmt?.prompt]];
 const fields='<form class="purchase" id="configure"><fieldset><legend>'+(r.id===drawerBriefId?'Requested insert':'Your application')+'</legend><div class="option-row">'+sel.options.map(o=>'<label><input type="radio" name="option" value="'+h(o)+'" '+(o===sel.option?'checked':'')+'><span>'+h(o)+'</span></label>').join('')+'</div></fieldset><label class="ctrl">Estimated quantity (production minimum 300 pieces)<input type="number" name="quantity" min="1" max="999999999" step="1" inputmode="numeric" placeholder="e.g. 1,000" value="'+h(sel.quantity)+'"></label><button class="btn primary" type="submit">'+(r.kind==='brief'?'Request a quote for this box':r.kind==='scene'?'Discuss this application':'Quote a similar structure')+'</button></form>';
 return frame(bread([['Home','#home'],[market?.name||'Design library',market?encode('industry/'+sel.industry):'#cases'],[r.title]])+'<section class="product-split"><div class="product-media"><figure><img id="large-image" src="'+h(imageUrl(pictures[0].photo))+'" alt="'+h(pictures[0].alt||r.title)+'" fetchpriority="high"><figcaption><span id="view-description">'+h(pictures[0].label)+'</span><button id="enlarge" type="button">Enlarge image</button></figcaption></figure>'+(pictures.length>1?'<div class="view-choices" aria-label="Product views">'+pictures.map((v,i)=>'<button type="button" data-view="'+i+'" aria-pressed="'+(i===0)+'">'+img(v.photo,'')+h(v.short||v.label)+'</button>').join('')+'</div>':'')+'<div id="media-credit">'+credits(pictures[0].record||r)+'</div></div><div class="product-copy"><span class="suptitle">'+h(viewName(r))+(r.sku?' · '+h(r.sku):'')+'</span><h1>'+h(r.title)+'</h1><p>'+h(intro)+'</p>'+specTable(specs)+fields+'</div></section><section class="section-space">'+headline('Design library','Related packaging',link('Browse the library',encode('cases',{...context,type:'boxes'})))+grid(boxRows(findRows(sel.industry)).filter(o=>o!==r).slice(0,3).map(o=>card(o,context)))+'</section>');
}
const inquiryEmail='jackychan@huamei.io';
// The preview never sends a project, including when Next is running on a custom port.
const online=['https://huamei.io','https://www.huamei.io'].includes(location.origin);
const inquiryPrivacy=online
 ? 'Your contact details, reference files and brief go to Huamei by email through Resend. We use them to respond to your project. Contact '+inquiryEmail+' about your information.'
 : 'Preview only. Your brief stays in this tab. No inquiry or file is sent.';
const sessionKey='huamei-commercial-inquiry-v1';
let saved=null,drafts=new Map(),lastRoute='';
if(online)try{saved=JSON.parse(sessionStorage.getItem(sessionKey)||'null')}catch{}

const inquiryFinishes={
 'hot-foil':'Hot foil stamping',emboss:'Embossing',deboss:'Debossing',
 'soft-touch':'Soft-touch laminate','spot-uv':'Spot UV',offset:'Offset printing',wraps:'Paper or cloth wrap',
};
const inquiryStructures={magnetic:'Magnetic closure',book:'Book-style box'};
function inquirySource(p){
 const routes=['home','work','project','product','case','article','craft','industry','industries','packaging','cases','factory','finishes','ordering','contact','header','footer','hero','blog','sample','library'];
 const previous=lastRoute.slice(1).split(/[/?]/)[0];
 return [p.get('source'),previous].find(value=>routes.includes(value))||'direct';
}
function quotePage(p){
 const r=byId.get(p.get('ref')),sel=r?selection(r,p):null;
 const industry=sel?.industry||(Object.hasOwn(industries,p.get('industry'))?p.get('industry'):'');
 const format=sel?.format||(Object.hasOwn(formats,p.get('format'))?p.get('format'):'');
 const finish=Object.hasOwn(inquiryFinishes,p.get('finish'))?p.get('finish'):'';
 const structure=Object.hasOwn(inquiryStructures,p.get('structure'))?inquiryStructures[p.get('structure')]:'';
 const project=(p.get('project')||'').replace(/\s+/g,' ').trim().slice(0,120);
 const key=JSON.stringify([r?.id,industry,format,finish,structure,project,p.get('option'),p.get('quantity')]);
 const d=drafts.get(key)||{},option=d.option??sel?.option,quantity=d.quantity??safeQty(p.get('quantity'));
 const back=r?refUrl(r,{industry,format,option,quantity}):format?encode('packaging/'+format):industry?encode('industry/'+industry):'#home';
 const choose=(name,choices,selected,any)=>'<select name="'+name+'"><option value="">'+any+'</option>'+Object.entries(choices).map(([id,v])=>'<option value="'+id+'" '+(id===selected?'selected':'')+'>'+h(v.name||v)+'</option>').join('')+'</select>';
 const optionField=sel?'<label>'+(r.id===drawerBriefId?'Requested insert':'Application')+'<select name="option">'+sel.options.map(x=>'<option '+(x===option?'selected':'')+'>'+h(x)+'</option>').join('')+'</select></label>':'';
 const reference=r?'<div class="selection">'+img(r.photo,r.title)+'<div><p>'+h(viewName(r))+'</p><b>'+h(r.title)+'</b>'+link('Return to details',back,'tab-link')+'</div></div>':'';
 const contact=online?'We’ll reply by email. '+link('Privacy','#privacy','under'):'Local preview. Your brief and files stay in this tab.';
 const showSpecs=finish||industry||d.industry||d.finish||d.dimensions||d.delivery||d.company;
 const sizeUnit=['mm','cm','in'].map(u=>'<option value="'+u+'" '+(d.unit===u?'selected':'')+'>'+u+'</option>').join('');
 return frame(bread([['Home','#home'],[r?r.title:'Packaging brief',back],['Inquiry']])+
  '<section class="brief-split"><div class="side-brief"><span class="suptitle">Project inquiry</span><h1>Request a <em>quote</em></h1>'+
  '<p>Tell us what goes inside. A photo or a few words will help us suggest a structure and plan a sample.</p>'+reference+
  '<p class="inquiry-email">Prefer email? '+link(inquiryEmail,'mailto:'+inquiryEmail,'under')+'</p></div>'+
  '<form id="inquiry" method="post" data-key="'+h(key)+'" data-source="'+h(inquirySource(p))+'">'+
  '<h2>Your packaging brief</h2><p class="form-note">Minimum production order of 300 pieces. For multiple designs, include the quantity for each so we can confirm the split. Only fields marked * are required.</p>'+
  (project?'<label>Design reference<input name="project" maxlength="120" value="'+h(d.project??project)+'"></label>':'')+
  '<label>What are you packing? *<textarea name="product" required maxlength="2500" placeholder="'+h(industries[industry]?.prompt||'e.g. Two glass bottles in a gift set')+'">'+h(d.product??(r?.id===drawerBriefId?'Jewellery in a custom drawer box':''))+'</textarea></label>'+
  '<div class="inquiry-files"><label class="file-picker"><span>Attach photos or drawings</span><small id="attachment-help">PDF, AI, INDD, JPG, PNG · Up to 5 files, 3 MiB total</small>'+
  '<input name="attachments" aria-describedby="attachment-help attachment-error" type="file" multiple accept=".pdf,.ai,.indd,.png,.jpg,.jpeg"></label>'+
  '<p role="alert" id="attachment-error"></p><ul id="attachment-list" aria-live="polite"></ul></div>'+
  '<label>File link<input name="fileLink" type="url" maxlength="1800" value="'+h(d.fileLink)+'" placeholder="https://… for larger files"></label>'+
  '<div class="field-pair"><label>Packaging format'+choose('format',formats,d.format??format,'Help me choose')+'</label>'+
  '<label>Estimated quantity<input name="quantity" type="number" min="1" max="999999999" step="1" inputmode="numeric" value="'+h(quantity)+'" placeholder="Number of packs"></label></div>'+
  optionField+(structure?'<label>Box style<input name="structure" maxlength="100" value="'+h(d.structure??structure)+'"></label>':'')+
  '<details class="inquiry-specs"'+(showSpecs?' open':'')+'><summary>Dimensions, finish &amp; delivery details</summary>'+
  '<div class="inquiry-size"><label>Product dimensions<input name="dimensions" maxlength="100" value="'+h(d.dimensions)+'" placeholder="Length × width × height"></label><label>Units<select name="unit">'+sizeUnit+'</select></label></div>'+
  '<div class="field-pair"><label>Industry'+choose('industry',industries,d.industry??industry,'Help me choose')+'</label>'+
  '<label>Finish'+choose('finish',inquiryFinishes,d.finish??finish,'Help me choose')+'</label></div>'+
  '<div class="field-pair"><label>Delivery destination &amp; timing<input name="delivery" maxlength="280" placeholder="e.g. London, by September" value="'+h(d.delivery)+'"></label>'+
  '<label>Company<input name="company" maxlength="180" autocomplete="organization" value="'+h(d.company)+'"></label></div></details>'+
  '<div class="field-pair"><label>Your name *<input name="name" required maxlength="180" autocomplete="name" value="'+h(d.name)+'"></label>'+
  '<label>Work email *<input name="email" type="email" required maxlength="180" autocomplete="email" placeholder="you@company.com" value="'+h(d.email)+'"></label></div>'+
  '<input name="company_website" type="hidden" value="" autocomplete="off">'+
  '<div class="form-end"><button class="btn primary" type="submit">'+(online?'Send inquiry':'Preview inquiry')+'</button><small>'+contact+'</small></div><p id="form-error" role="alert"></p></form></section>');
}
function briefText(brief){return Object.entries(brief).filter(([,value])=>value).map(([key,value])=>key+' — '+value).join('\n')}
function emailDraft(brief){return 'mailto:'+inquiryEmail+'?subject='+encodeURIComponent('Custom packaging inquiry')+'&body='+encodeURIComponent(briefText(brief))}
function receipt(){
 if(!saved)return quotePage(new URLSearchParams());
 const sent=saved['Sent to']===inquiryEmail;
 const actions='<button class="btn primary" type="button" id="download-brief">Download brief</button>'+link('Back to packaging','#packaging');
 return frame('<div class="credit-page inquiry-receipt"><span class="suptitle">'+(sent?'Project inquiry':'Local preview')+'</span><h1>'+(sent?'Inquiry sent':'Your inquiry preview')+'</h1><p class="studio-note">'+(sent?'Thank you. Our packaging team will reply to '+h(saved.Email)+'.':'No message or file was sent. You can download a text copy of your brief.')+'</p>'+specTable(Object.entries(saved))+'<div class="actions">'+actions+'</div></div>');
}

function staticPage(route,p){
 const info={factory:['Our factory','Visit the factory floor and the sample room through photographs from Huamei’s own archive.'],finishes:['Materials & finishes','Compare structural details and discuss which ones need a physical sample.'],ordering:['How to order','Start with the product. Agree on a structure and a sample before finalising artwork and production.'],'field-notes':['Packaging in use','See how products are packed, wrapped and presented in stores and at the packing table.'],contact:['Contact Huamei','Discuss structure, sampling, timing and delivery with the packaging team.'],privacy:['Inquiry privacy',inquiryPrivacy],credits:['Image credits','Source pages, creators and usage terms for the imagery in this catalogue. Individual reference pages also carry their own credits.']};
 const [title,lead]=info[route];let body='';

 if(route==='field-notes'){
  const featured=Object.keys(fieldNotes).map(id=>byId.get(id)).filter(Boolean);
  const others=records.filter(r=>r.kind==='process'&&!fieldNotes[r.id]);
  body=grid([...featured,...others].slice(0,18).map(r=>card(r)))+link('Browse scenes and packing photographs',encode('cases',{type:'context'}));
 }
 if(route==='ordering'){const steps=[['Brief','Send product dimensions, an estimated quantity, your destination and target date.'],['Sample','Use a physical sample to check the fit, opening and removal of each item.'],['Production & delivery','Confirm the approved artwork, material specification, packing method and shipping arrangements.']];const faqs=[['What is the minimum order?','Our minimum production order is 300 pieces. List the quantity for each design so we can confirm whether they can be combined.'],['How fast can I get a sample?','A plain structural model and a printed sample have different schedules. We confirm cost, dispatch and delivery separately when we review your artwork.'],['When does production start?','We agree the production date after you sign off the sample and artwork. Allow separate time for shipping and customs.'],['Can I start without final artwork?','Yes. A description of your product, its size and your estimated quantity are enough to discuss a first structure.'],['How is the price calculated?','The quote depends on dimensions, materials, print, inserts, finishes, quantity and destination.'],['What should I check on a sample?','Check the filled pack, fit and clearance, how it opens, and any print or foil details you want approved before production.']];body='<div class="line-list">'+steps.map(([x,y])=>'<div><h3>'+x+'</h3><p>'+y+'</p></div>').join('')+'</div><section id="faq" class="section-space">'+headline('Before you order','Buyer questions')+faqs.map(([x,y],i)=>'<details class="question" '+(!i&&p.get('view')==='faq'?'open':'')+'><summary>'+x+'</summary><p>'+y+'</p></details>').join('')+'</section>'}
 if(route==='contact')body='<section class="image-story">'+img(own('design-team'),'Huamei project office')+'<div><span class="suptitle">Project email</span><h2>Speak with our team</h2>'+link(inquiryEmail,'mailto:'+inquiryEmail,'under')+'</div></section>';
 if(route==='credits'){const idx=new Map();for(const r of records){const key=r.source+' '+r.license;if(!idx.has(key))idx.set(key,r)}body='<div class="credit-page">'+[...idx.values()].map(r=>'<div class="credits"><h3>'+h(r.source)+'</h3><p>'+h(r.license)+' · '+(r.terms?link('Usage terms',r.terms,''):'Huamei project assets')+'</p></div>').join('')+'<div class="credits"><h3>Huamei archive</h3><p>Huamei supplied the design collection, structural drawings, factory photography and company identity. The original manufacturer is named on public-collection records.</p></div><div class="credits"><h3>Individual photographs</h3>'+records.map(r=>'<p>'+link(r.title,refUrl(r),'')+' · '+h(r.author)+' · '+(r.url?link(r.source,r.url,''):h(r.source))+' · '+(r.terms?link(r.license,r.terms,''):h(r.license))+(r.edit?' · '+h(r.edit):'')+'</p>').join('')+'</div></div>'}
 return frame(bread([['Home','#home'],[title]])+'<div class="pagelead"><h1>'+h(title)+'</h1><p>'+h(lead)+'</p></div>'+body+(!['privacy','credits'].includes(route)?quoteStrip('Tell us about your pack','A product description and rough quantity are enough to begin.'):''));
}
const catalogueRoutes={'/industry':'industries','/craft':'packaging','/volumes':'cases'};
function getRoute(){const raw=location.hash.slice(1)||catalogueRoutes[location.pathname]||(/\/(work|drawings)(\/|$)/.test(location.pathname)?location.pathname.slice(1):''),split=raw.indexOf('?');return [split<0?raw:raw.slice(0,split),new URLSearchParams(split<0?'':raw.slice(split+1))]}
const main=typeof document==='undefined'?null:$('main'),menu=main&&$('#menu'),mobile=main&&$('#mobile-nav');
function closeMenu(){mobile.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');document.querySelectorAll('.nav-group[open]').forEach(el=>el.open=false)}
function setQuoteLinks(url){for(const el of document.querySelectorAll('[data-rfq],footer a[data-foot-rfq],.sub-links a[data-nav-rfq]'))el.href=url}
function configureUrl(r,params,form){const c=selection(r,params);const data=new FormData(form);return encode('quote',{ref:r.id,industry:c.industry,format:c.format,option:data.get('option'),quantity:safeQty(data.get('quantity'))})}
let inquiryAttemptId;
// Mirror src/lib/commission.ts for the static catalogue. The API revalidates each file.
function inquiryFileError(files){
 if(files.length>5)return 'Choose up to five files.';
 if(files.some(file=>!file.size))return 'An empty file cannot be attached. Please choose another file.';
 if(files.some(file=>!/\.(pdf|ai|indd|png|jpe?g)$/i.test(file.name)))return 'Use PDF, AI, INDD, PNG or JPG, or share a file link below.';
 if(files.reduce((sum,f)=>sum+f.size,0)>3*1024*1024)return 'Files must total 3 MiB or less. Share a link below for larger files.';
 return '';
}
function trackQuote(event,form,p){
 if(!online)return;
 const ref=byId.get(p.get('ref'));
 // Only known site values go to analytics. Never include free text, file names or URLs.
 window.huameiTrackInquiry?.(event,'catalogue',{
  inquiry_source:form.dataset.source,
  packaging_format:form.elements.format.value||'unspecified',
  packaging_industry:form.elements.industry.value||'unspecified',
  packaging_finish:form.elements.finish.value||'unspecified',
  reference_id:ref?.id||(p.has('project')?'project':'none'),
 });
}
async function sendInquiry(brief,website,files){
 const fields=new FormData();
 const notes=['Reference','Reference type','Reference source','Application','Requested insert','Box style','Product dimensions','Project','File link','Inquiry source'];
 const values={
  name:brief.Name,email:brief.Email,brand:brief.Company,industry:brief.Industry,
  brief:brief.Product,qty:brief.Quantity,ship:brief.Delivery,structure:brief['Packaging format'],
  finishing:brief.Finish,company_website:website||'',
  notes:briefText(Object.fromEntries(Object.entries(brief).filter(([key])=>notes.includes(key)))),
 };
 for(const [key,value] of Object.entries(values))if(value)fields.set(key,value);
 const headers={Accept:'application/json'};
 if(window.crypto?.subtle&&typeof crypto.randomUUID==='function'){
  inquiryAttemptId??=crypto.randomUUID();
  const digest=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
  // JSON.stringify(File) produces {}. Distinguish replaced attachments on a retry.
  const fileHashes=await Promise.all(files.map(async file=>[file.name,await digest(await file.arrayBuffer())]));
  headers['X-Huamei-Order-Key']=inquiryAttemptId+':'+await digest(new TextEncoder().encode(JSON.stringify([[...fields],fileHashes])));
 }
 for(const file of files)fields.append('attachments',file);
 const response=await fetch('/api/commission',{method:'POST',headers,body:fields});
 const result=await response.json();
 if(!response.ok||result.ok!==true||result.preview)throw new Error('Delivery failed');
 return result.analyticsLead===true;
}
function validFileLink(value){
 try{
  const url=new URL(value);
  return ['https:','http:'].includes(url.protocol)&&!url.username&&!url.password;
 }catch{return false}
}
async function saveInquiry(event,p,files){
 event.preventDefault();
 const form=event.currentTarget,button=form.querySelector('[type=submit]');
 if(button.disabled)return;
 const data=Object.fromEntries(new FormData(form));
 const invalid=(field,message)=>{field.setCustomValidity(message);field.reportValidity()};
 if(!data.product.trim())return invalid(form.elements.product,'Describe the product you are packing.');
 if(!data.name.trim())return invalid(form.elements.namedItem('name'),'Enter your name.');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))return invalid(form.elements.email,'Enter a valid email address.');
 if(data.fileLink&&!validFileLink(data.fileLink))return invalid(form.elements.fileLink,'Enter a download link starting with https:// or http://.');
 const r=byId.get(p.get('ref'));
 const brief={
  Name:data.name.trim(),Email:data.email.trim(),Company:data.company.trim(),Product:data.product.trim(),
  Reference:r?.title||'','Reference type':r?viewName(r):'',
  'Reference source':r?.gallery?.filter(v=>v.record).map(v=>v.record.url).join(' | ')||r?.url||'',
  Project:data.project?.trim()||'',Industry:industries[data.industry]?.name||'',
  'Packaging format':formats[data.format]?.name||'Help me choose',
  [r?.id===drawerBriefId?'Requested insert':'Application']:data.option||'',
  'Box style':data.structure?.trim()||'',Finish:inquiryFinishes[data.finish]||'',
  'Product dimensions':data.dimensions.trim()?data.dimensions.trim()+' '+data.unit:'',
  Quantity:data.quantity||'',Delivery:data.delivery.trim(),
  Attachments:files.map(file=>file.name).join(', '),'File link':data.fileLink.trim(),
  'Inquiry source':form.dataset.source,
 };
 const originalLabel=button.textContent;
 button.disabled=true;
 if(online)button.textContent='Sending…';
 form.querySelector('#form-error').textContent='';
 try{
  if(online){
   const lead=await sendInquiry(brief,data.company_website,files);
   if(lead)trackQuote('generate_lead',form,p);
   brief['Sent to']=inquiryEmail;inquiryAttemptId=undefined;
   try{
    // Private sharing links and file names need not survive a reload.
    sessionStorage.setItem(sessionKey,JSON.stringify({...brief,Attachments:undefined,'File link':undefined}));
   }catch{}
  }
  saved=brief;drafts.delete(form.dataset.key);location.hash='#saved';
 }catch{
  const error=form.querySelector('#form-error');
  error.innerHTML='We could not confirm delivery. Please retry or '+link('email your brief',emailDraft(brief),'under')+'.'+(files.length?' Add your attachments manually when sending by email.':'');
  button.disabled=false;button.textContent=originalLabel;
 }
}

function homeNavigation(){
 const group=(title,links)=>`<details class="nav-group"><summary>${title}</summary><div class="sub-links">${links.map(([l,t])=>`<a href="${l}">${t}</a>`).join("")}</div></details>`;
 return group('Packaging',[['#packaging','Compare structures'],...Object.entries(formats).map(([id,f])=>[encode('packaging/'+id),f.name]),['/drawings','Structural drawings']])
  +group('Industries',[['#industries','All industries'],...Object.keys(industries).map(id=>[encode('industry/'+id),industries[id].name])])
  +'<a href="/work">Our work</a><a href="#finishes">Materials &amp; finishes</a>'
  +group('Our factory',[['#factory','Factory & team'],['/house/factory','Production equipment'],['/house/standards','Quality control'],['/house/certifications','Certifications']])
  +group('News &amp; Q&amp;A',[['/news','Packaging Q&amp;A'],['/company-updates','Company updates'],['/research','Packaging Research']])
  +group('How to order',[['#ordering','Sampling & production'],['#ordering?view=faq','Buyer questions'],['#quote','Request a quote'],['#contact','Contact us']]);
}
function homeFooter(){return `<div class="wrap footer-grid"><div><a href="#home" class="foot-logo"><img src="${h(imageUrl('assets/huamei-logo-dark.png'))}" width="1818" height="431" alt="Huamei Product Packaging"></a><p>Custom paper packaging<br>Manufacturer since 1992</p><a href="mailto:${h(inquiryEmail)}">${h(inquiryEmail)}</a></div><div><h2>Packaging</h2>${Object.entries(formats).map(([id,f])=>`<a href="#packaging/${id}">${f.name}</a>`).join("")}</div><div><h2>Explore</h2><a href="#industries">Industries</a><a href="/work">Our work</a><a href="/drawings">Structural drawings</a><a href="#cases">Design references</a><a href="#finishes">Materials &amp; finishes</a><a href="#field-notes">Packaging in use</a></div><div><h2>News &amp; Q&amp;A</h2><a href="/news">Packaging Q&amp;A</a><a href="/company-updates">Company updates</a><a href="/research">Packaging Research</a><a href="/blogs">Buyer guides</a></div><div><h2>Work with us</h2><a href="#factory">Our factory &amp; team</a><a href="#ordering">Sampling &amp; production</a><a href="/house/certifications">Certifications</a><a href="#contact">Contact</a><a href="#quote" class="footer-quote">Request a quote ↗</a></div></div><div class="wrap footer-end"><span>Huamei Packaging</span><a href="#credits">Image credits</a><a href="#privacy">Inquiry privacy</a></div>`;}
let showingArchiveHeader;
let inquiryOpen=false;
function setCatalogueChrome(isHome){
 if(showingArchiveHeader===isHome)return;
 showingArchiveHeader=isHome;
 const nav=homeNavigation();
 $('.desktop-nav').innerHTML=nav;
 mobile.innerHTML=nav;
 $('footer').innerHTML=homeFooter();
 document.querySelectorAll('.sub-links a[href="#quote"]').forEach(a=>a.dataset.navRfq='');
 $('footer a[href="#quote"]').dataset.footRfq='';
}
const detailStyles=typeof document==='undefined'?null:document.querySelector('link[rel="stylesheet"][href$="studio.css"]')
 ||[...document.querySelectorAll('style')].find(style=>style.textContent.trimStart().startsWith(':root{--wine:'));

function render(){
 const [route,p]=getRoute();if(route==='content'){main.focus();return}closeMenu();
 const [base,id]=route.split('/');let output,rfq='#quote',r=null;
 if(base==='industry'&&Object.hasOwn(industries,id)){output=studioCollection.group(id,true);rfq=encode('quote',{industry:id})}
 else if(base==='packaging'&&Object.hasOwn(formats,id)){output=studioCollection.group(id,false);rfq=encode('quote',{format:id})}
 else if(base==='case'||base==='product'){
  const legacyFormat=base==='product'?legacyProducts[id]:null;
  r=byId.get(id);
  output=r?referencePage(r,p):legacyFormat?studioCollection.group(legacyFormat,false):library(p);
  if(legacyFormat)rfq=encode('quote',{format:legacyFormat});
 }
 else if(base==='work'){
  if(Object.hasOwn(studioCollection.items,id)){
   output=studioCollection.gallery(studioCollection.items[id]);
   rfq=studioCollection.ask(studioCollection.items[id]);
  }else output=studioCollection.collection(p.get('format'),p.get('industry'));
 }
 else if(base==='drawings'){output=studioCollection.drawings(id);rfq=studioCollection.askDrawing(id)}
 else if(base==='finishes') output=studioCollection.finishPage();
 else if(base==='factory') output=studioCollection.factory();
 else if(base==='cases'){output=library(p);rfq=encode('quote',{industry:p.get('industry'),format:p.get('format')})}
 else if(base==='industries'||base==='packaging') output=studioCollection.list(base==='industries');
 else if(base==='quote'){output=quotePage(p);rfq=location.hash}
 else if(base==='saved')output=receipt();
 else if(['privacy','contact','credits','field-notes','ordering'].includes(base))output=staticPage(base,p);
 else output=home();
 disposeFilm?.();
 disposeFilm=undefined;
 main.innerHTML=output;
 const isHome=Boolean(main.querySelector('#feature'));
 if(detailStyles)detailStyles.media=isHome?'not all':'all';
 setCatalogueChrome(isHome);homeGallery();document.title=(main.querySelector('h1')?.innerText||'Custom paper packaging').replace(/\s+/g,' ').trim()+' — Huamei';
 if(base==='work'){
  studioCollection.bind(id);
  const form=$('#hm-filter');
  if(form){
   const filter=e=>{e.preventDefault();location.hash=encode('work',Object.fromEntries(new FormData(form)))};
   form.onsubmit=filter;
   form.onchange=filter;
  }
 }
 const config=$('#configure');if(config&&r){rfq=configureUrl(r,p,config);config.oninput=()=>setQuoteLinks(configureUrl(r,p,config));config.onsubmit=e=>{e.preventDefault();location.hash=configureUrl(r,p,config)}}
 setQuoteLinks(rfq);
 const f=$('#catalog-filter');if(f){const apply=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));location.hash=encode('cases',{...v,type:v.type==='all'?'':v.type})};f.onsubmit=apply;f.onchange=e=>{if(e.target.tagName==='SELECT')apply(e)}}
 const inquiry=$('#inquiry');
 if(inquiry){
  if(!inquiryOpen)trackQuote('quote_open',inquiry,p);
  let started=false,files=drafts.get(inquiry.dataset.key)?.attachments||[];
  const picker=inquiry.elements.attachments,list=inquiry.querySelector('#attachment-list');
  const fileError=inquiry.querySelector('#attachment-error');
  function remember(){
   drafts.set(inquiry.dataset.key,{...Object.fromEntries(new FormData(inquiry)),attachments:files});
  }
  function showFiles(message=''){
   picker.setCustomValidity(message);
   fileError.textContent=message;
   if(message){
    const dismiss=document.createElement('button');
    dismiss.type='button';dismiss.textContent='Dismiss';
    dismiss.onclick=()=>{showFiles();picker.focus()};
    fileError.append(' ',dismiss);
   }
   list.innerHTML=files.map((file,i)=>'<li><span>'+h(file.name)+'</span><small>'+Math.ceil(file.size/1024)+' KB</small><button type="button" data-remove="'+i+'" aria-label="Remove '+h(file.name)+'">Remove</button></li>').join('');
  }
  picker.onchange=()=>{
   if(!picker.files.length)return;
   const next=[...files,...picker.files];
   const message=inquiryFileError(next);
   picker.value='';
   if(!message)files=next;
   showFiles(message);
   remember();
  };
  list.onclick=event=>{
   const button=event.target.closest('[data-remove]');
   if(!button)return;
   const i=Number(button.dataset.remove);
   files=files.filter((_,index)=>index!==i);
   showFiles();remember();
   (list.querySelectorAll('button')[i]||picker).focus();
  };
  showFiles();
  inquiry.oninput=event=>{
   if(!started&&event.target.name&&event.target.name!=='company_website'&&event.target.type!=='hidden'){
    started=true;
    trackQuote('quote_start',inquiry,p);
   }
   if(event.target!==picker){
    event.target.setCustomValidity('');
    remember();
   }
  };
  inquiry.onsubmit=e=>saveInquiry(e,p,files);
 }
 inquiryOpen=Boolean(inquiry);
 const gallery=r?.gallery||[];const setView=(i)=>{const v=gallery[i];if(!v)return;const photo=$('#large-image');photo.src=imageUrl(v.photo);photo.alt=v.alt||v.label;$('#view-description').textContent=v.label;$('#media-credit').innerHTML=credits(v.record||r);main.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.view)===i))};
 main.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(Number(b.dataset.view)));
 const zoom=$('#enlarge');if(zoom)zoom.onclick=()=>{const original=$('#large-image'),d=document.createElement('dialog');d.className='photo-view';d.setAttribute('aria-label',original.alt);d.innerHTML='<img src="'+h(original.src)+'" alt="'+h(original.alt)+'"><div class="viewer-bar"><p>'+h($('#view-description').textContent)+'</p><button autofocus type="button">Close</button></div>';document.body.append(d);d.showModal();d.querySelector('button').onclick=()=>d.close();d.addEventListener('close',()=>{d.remove();zoom.focus()},{once:true})};
 const download=$('#download-brief');if(download)download.onclick=()=>{const blob=new Blob([briefText(saved)],{type:'text/plain;charset=utf-8'});const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='Huamei-packaging-inquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)};
 window.scrollTo(0,0);if(lastRoute)main.focus({preventScroll:true});lastRoute=location.hash||'#home';
 if(isHome&&p.get('view')==='uses')main.querySelector('#hm-markets')?.scrollIntoView();
 if(isHome&&p.get('view')==='formats')main.querySelector('#hm-formats')?.scrollIntoView();
 if(isHome&&(base==='film'||p.get('view')==='film'))main.querySelector('#film').scrollIntoView({block:'center'});
 if(isHome&&p.get('view')==='info')main.querySelector('#hm-information')?.scrollIntoView();
 if(isHome&&p.get('view')==='field')main.querySelector('#hm-field')?.scrollIntoView();
 if(base==='ordering'&&p.get('view')==='faq')$('#faq')?.scrollIntoView();
}
if(menu){
menu.onclick=()=>{if(!mobile.hidden){closeMenu();return}mobile.hidden=false;menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation')};
document.addEventListener('click',e=>{document.querySelectorAll('.nav-group[open]').forEach(g=>{if(!g.contains(e.target)||e.target.closest('a'))g.open=false});const a=e.target.closest('a[href^="#"]');if(!e.defaultPrevented&&a?.hash===location.hash){closeMenu();window.scrollTo(0,0)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!mobile.hidden){closeMenu();menu.focus()}else{const opened=document.querySelector('.nav-group[open]');if(opened){opened.open=false;opened.querySelector('summary').focus()}}}});
window.matchMedia('(min-width:1161px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
$('.skip').onclick=e=>{e.preventDefault();main.focus()};window.addEventListener('hashchange',render);render();
}
