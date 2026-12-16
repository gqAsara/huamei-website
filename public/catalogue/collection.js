'use strict';
// Curated Huamei studies. Artwork is illustrative. No client or test claims.
const studioCollection = (() => {
 const studies = {
  mist: ['Mist blue gift set','rigid','jewellery','Foil edge & woven handles','hot-foil',
   'A pale blue box sits inside a matching carrier. A narrow gold line marks the join between lid and base, and a drawstring pouch holds the piece.',
   'Pouch size, closed box dimensions and handle length','Slide the box through the bag opening and check that the handles clear the lid.','Gold mark on blue paper','Lid and base reveal'],
  shoppers: ['Cord-handle shoppers','bag','fashion','Cord handles & side gussets','',
   'Deep side folds open out to take a stack of garments. The black and white bags pair the cord colour with the paper.',
   'Folded garment size, largest stack and preferred handle drop','Lift the full bag by both handles and look for creasing around the cord holes.','Side fold','Cord attachment'],
  amber: ['Amber fragrance box','rigid','beauty','Wrapped board','wraps',
   'A warm paper wrap frames a single glass bottle. The cream insert leaves room for the cap and keeps the label facing up.',
   'Bottle length with cap, widest point and filled weight','Check the fit at the shoulders and lift the bottle out with one hand.','Wrapped corner','Glass and insert'],
  cutout: ['Die-cut handle bags','bag','lifestyle','Folded top & hand slot','',
   'A long hand slot runs across the folded top of each carrier. The side panels taper from a broad base to a narrow grip.',
   'Packed width, depth, height and weight','Lift a loaded sample. Check that the slots line up and leave room for fingers above the product.','Gold lettering','Folded handle edge'],
  lattice: ['Folded lattice insert','inserts','lifestyle','Triangular paper folds','',
   'Fluted paper folds inwards from each corner of a square tray. The folds meet in the centre and leave a series of triangular pockets.',
   'Item profile, quantity per tray and pocket depth','Load the pockets and slide the tray into its sleeve. Check that the folds stay in place.','Sleeve opening','Fluted folds'],
  twins: ['Arched bottle box','carton','drinks','Shaped window','',
   'An arched window frames a pair of bottles. The lower edge sits beneath the labels, leaving the front panel visible around the base.',
   'Bottle height and diameter, filled weight and label position','Stand both bottles in the sample. Check that the window shows each label in full when viewed from the front.','Window arch','Base corner'],
  olive: ['Olive jewellery set','drawer','jewellery','Foil & ribbon pull','hot-foil',
   'Two sliding trays share one paper colour and gold mark. A dark insert keeps the chain separate from the earrings.',
   'Chain length, pendant depth and earring back height','Check that the chain stays in its slot as the drawer opens.','Foil on textured paper','Woven pull tab'],
  cap: ['Printed cap box','rigid','fashion','Inside lid artwork','offset',
   'The crown of the cap sits inside a deep square base. An orange and navy print runs from the outer walls to the inside of the hinged lid.',
   'Crown height, brim length and width across the brim','Close the lid over a full sample and look for pressure marks on the crown.','Inner lid print','Print across a corner'],
  voyage: ['Travel skincare mailer','mailer','beauty','Five shaped openings','',
   'A blue tray brings three small bottles, a jar and a tube up to the same display level. Each opening follows the shape of its container.',
   'A filled sample of each container and the intended order','Lift the jar and tube out separately and check the space between each cap and the lid.','Corrugated lid edge','Tray depth'],
  coral: ['Coral folding gift box','collapsible','lifestyle','Two-tone paper wrap','wraps',
   'A coral cover folds over a black inner frame. The corner panels fold inwards so the box can travel flat before assembly.',
   'Product height, finished footprint and lining colour','Assemble the sample and check that the front flap sits level against the black side walls.','Wrapped lid edge','Contrast side wall'],
  knot: ['Blue ring drawer','drawer','jewellery','Foil linework & pull tab','hot-foil',
   'A pair of rings sits upright in a navy tray. The fine line on the pale blue sleeve follows a knot across the top.',
   'Ring sizes, stone height and spacing between bands','Close the sleeve over the tallest setting and check that both rings stay upright.','Knot illustration','Woven drawer pull'],
  duo: ['Bottle insert set','inserts','drinks','Shaped bottle recesses','',
   'Two bottle-shaped openings follow the shoulders and narrow at the neck. A strip of the insert separates the bottle bodies.',
   'Bottle outline with cap, shoulder height and filled weight','Fit the bottles side by side and check for pressure at each shoulder. Lift one out without moving the other.','Inside lid illustration','Insert corner'],
  candle: ['Candle drawer box','drawer','lifestyle','Kraft sleeve & fitted tray','',
   'A white tray slides out of a kraft sleeve. The candle jar sits in a wide recess beside smaller cut-outs for accessories.',
   'Jar diameter, height with lid and accessory dimensions','Slide the loaded tray shut. Check that the lid clears the sleeve and the jar lifts out easily.','Sleeve lettering','Jar recess'],
  graphite: ['Graphite folding case','collapsible','fashion','Folding corner panels','wraps',
   'Four triangular folds let the side panels rise from a flat sheet. The wrap continues across the lid and front flap.',
   'Flat storage space, assembled height and wrap colour','Raise all four corners on the packing bench and look for any gap where the panels meet.','Corner liner','Hinged side panel'],
  patisserie: ['Pastel bakery bag','bag','food','Printed pastry motifs','offset',
   'Pastry illustrations wrap around a light green carrier. The folded side panels open out to take a boxed dessert.',
   'Largest dessert box, loaded weight and preferred handle drop','Carry the filled bag by both handles and check that the dessert box stays level.','Pastry illustration','Bottom fold'],
  cell: ['Honeycomb bottle insert','inserts','drinks','Die-cut honeycomb','',
   'A honeycomb paper core creates a deep recess for two bottles. The cut edge follows the body and neck of each bottle.',
   'Width across both bottles, height and individual filled weights','Confirm separation between the glass bodies and check clearance above the caps.','Neck cutout','Honeycomb edge'],
  mint: ['Mint and blush mailer','mailer','fashion','Two-colour board','offset',
   'Wide wings tuck inside the pink walls as the mint lid closes. The folded front edge gives the lid a continuous strip of colour.',
   'Folded product size, filled weight and inside colour','Load the mailer, close the wings and check for rubbing along the coloured folds.','Lid crease','Folded corner'],
  navy: ['Navy presentation sleeve','carton','lifestyle','Die cut & blind deboss','deboss',
   'A curved flap lifts to reveal a pen nib against a gold panel. Debossed lines trace the barrel on the navy paper.',
   'Contents, opening direction and artwork position','Lift the flap and check the cut edge for tears. Under side light, check that the barrel lines meet the nib.','Paper grain and scored lines','Debossed pen barrel'],
  chalet: ['House-shaped gift drawers','drawer','food','Divided drawers & pulls','hot-foil',
   'A pitched roof sits above several pull-out trays. The smaller compartments can hold individually wrapped sweets or gifts of different sizes.',
   'Wrapped piece sizes, total count and preferred assortment','Fill each drawer with the intended wrapped pieces and slide it past the tray above.','Decorative roof panel','Drawer knob and thumb cut'],
  divider: ['Divided sock tray','inserts','fashion','Central paper divider','',
   'A single white partition sets two pairs of rolled socks side by side. The low walls leave the two colours visible when the lid lifts off.',
   'Roll diameter, length and number of rolls per side','Load the tray and check that the divider stands straight without squeezing the fabric.','Wrapped tray wall','Divider edge'],
  botanical: ['Botanical serum carton','carton','beauty','Inside print','offset',
   'The carton unfolds into an illustrated guide. Two folded paper supports hold the bottle clear of the outer panels.',
   'Bottle diameter, cap profile and artwork in reading order','Check that creases miss the small type and supports do not rub the label.','Botanical illustration','Flap artwork'],
  marble: ['Marbled mailer','mailer','lifestyle','Printed corrugated board','offset',
   'A deep green interior meets a printed outer wall. The rolling side panels fold over the exposed corrugated edges.',
   'Packed size, shipping method and space for cushioning','Choose the board with a packed sample, then check the locks and corners after a transit trial.','Printed outer wall','Folded edge'],
  watch: ['Kraft watch display','rigid','jewellery','Raised display block','wraps',
   'A black display block sits above the shallow kraft base. The watch face stays visible as soon as the lid lifts off.',
   'Case width, strap length and crown projection','Measure the clearance above the glass and check that the strap wraps around the support.','Mark on kraft paper','Stepped display base'],
  keepsake: ['Baby gift mailer','mailer','lifestyle','Divided tray','',
   'A straight divider separates the folded fabric from a knitted bear. Both gifts sit side by side beneath a tuck-in lid.',
   'Folded fabric size, toy dimensions and space for a gift card','Close the lid over the bear and check that its ears clear the side flaps.','Inside lid','Tray divider'],
  ribbon: ['Kraft retail bags','bag','fashion','Ribbon handles','',
   'A family of kraft bags shares a ribbon handle and folded top edge. The base width changes with the product inside.',
   'Largest packed item, loaded weight and preferred handle drop','Test the handle anchors with a full bag and check the base stays flat.','Handle anchor','Side gusset'],
  nocturne: ['Fragrance discovery set','drawer','beauty','Fine foil detail','hot-foil',
   'Six individual slots keep glass vials apart. Fine metallic lines run across the dark sleeve and around the lid artwork.',
   'Vial diameter, length, cap shape and number of scents','Check the foil proof for broken lines, then test removal of the two middle vials.','Metallic linework','Vial spacing'],
  seal: ['Slim folding carton','carton','beauty','Centre seam & round seal','',
   'A round gold seal bridges the centre seam. The side panels fold back to reveal a narrow insert with a finger opening above the product.',
   'Product length, widest point and seal diameter','Bring the panels together over a loaded insert. Check that the seam runs through the centre of the seal.','Round seal','Folded side panel'],
  silver: ['Silver cutlery case','rigid','lifestyle','Fabric lining & printed wrap','wraps',
   'A silver patterned cover opens over a blue fabric lining. Folds in the fabric follow the length of the cutlery.',
   'Length, weight and count of the pieces in the set','Check that the pieces stay apart and that the lid closes without catching the lining.','Wrapped hinge','Fabric at the corner'],
  radial: ['Kraft locking insert','inserts','lifestyle','Radial die cut','',
   'Flexible paper tabs form a circular opening in a fitted tray. A compact mailer folds around the whole assembly.',
   'Diameter at the support point, container height and weight','Test the tabs for scuffing and make sure the product clears the lid.','Radial cuts','Tray corner'],
  clay: ['Terracotta skincare set','drawer','beauty','Printed sleeve','offset',
   'A fitted tray brings a jar, bottle and spatula together. A ribbon pull opens the illustrated sleeve in one movement.',
   'Jar diameter, bottle height and spatula length','Check the recesses with the filled products and pull the drawer open on a flat surface.','Sleeve artwork','Tray clearance'],
  fold: ['Folding presentation box','collapsible','fashion','Foil & hinged corners','hot-foil',
   'Contrast lining continues across the hinged lid. Folded corners let the rigid walls lie flat before the box is assembled.',
   'Assembled dimensions, packed weight and flat storage space','Assemble a sample on the packing bench and check all four corners before closing the lid.','Inside lid foil','Corner hinge'],
  hours: ['Double-ended drawer box','drawer','fashion','Twin ribbon pulls','offset',
   'Two trays slide out from opposite ends of a long sleeve. A contrasting ribbon on each end gives the customer a place to pull.',
   'Size of each folded accessory and the preferred tray travel','Open one side at a time to check that the other tray stays in place.','Sleeve typography','Ribbon and tray'],
  pine: ['Pine green gift box','rigid','food','Ribbon with metallic edges','wraps',
   'A green ribbon crosses the lid and sides of a textured box. Its narrow metallic edges frame the bow on top.',
   'Size of the wrapped assortment, ribbon width and bow height','Tie the bow on a packed sample and check the headroom inside the shipping carton.','Ribbon weave','Lid seam and wrap'],
  trio: ['Three-piece display set','rigid','beauty','Angled sides & foil','hot-foil',
   'The removable cover meets the base along a sloping edge. With the cover off, three small cartons stand side by side in a contrasting liner.',
   'Carton dimensions, row width and amount of label to show','Lift off the cover and check that the centre carton comes out without disturbing the other two.','Fine foil outline','Sloping side edge'],
  pair: ['Twin bottle mailer','mailer','drinks','Honeycomb paper wrap','',
   'Each bottle sits in its own channel, wrapped in an open mesh of paper. A central divider runs the length of the box.',
   'Bottle length, diameter, filled weight and thickness of the wrap','Pack both bottles and close the flap. Check the gap between the necks and the end wall.','Locking tab','Honeycomb wrap'],
  tide: ['Coastal perfume box','rigid','beauty','Fine line print','offset',
   'A pale blue tray picks up the printed line across the lid. The lid lifts away to reveal the bottle in a single recess.',
   'Bottle footprint, filled weight and colour target','Compare line sharpness and paper colour on a folded proof.','Contour artwork','Printed lid edge'],
  gilt: ['Geometric gift box','rigid','food','Patterned foil','hot-foil',
   'Metallic lines carry a repeat across the lid and sides. A two-piece construction leaves the base available for a divided tray.',
   'Wrapped piece count, tray layout and artwork repeat','Check the pattern over the corners and verify the fit with wrapped sweets.','Pattern repeat','Wrapped foil corner'],
  cube: ['Vermilion cube','collapsible','lifestyle','Fold-in gussets','wraps',
   'A square lid closes over four deep sides. Diagonal folds inside the corners keep the outside faces clear for artwork.',
   'Item width and height, weight and lid clearance','Check that the folds sit against the walls without pressing on the product.','Lid overhang','Inside corner fold'],
  vials: ['Kraft vial wallet','carton','beauty','Paper slots & blind mark','deboss',
   'A folding kraft cover opens around a row of small vials. Narrow slots keep each sample visible and give the labels room to face upwards.',
   'Vial length, cap diameter and number of samples','Check that the slots hold each vial when the wallet is tilted and still allow easy removal.','Recessed lettering','Folded spine'],
  cradle: ['Folded bottle carrier','inserts','drinks','Folded paper support','',
   'A single folded structure wraps around a bottle. The end panels locate the neck and base while side folds close around the glass.',
   'Filled bottle weight, shoulder profile and neck diameter','Check the neck opening and lock the base around a full bottle before transit trials.','Folded end panel','Corner lock'],
  winter: ['Advent drawers','drawer','lifestyle','Numbered foil','hot-foil',
   'Each compartment has a numbered front and a discreet thumb notch. The drawer openings follow the size of each gift.',
   'Number of gifts, individual dimensions and preferred opening order','Load all drawers and check that each opens independently without shifting the others.','Foil numerals','Thumb notch'],
  forest: ['Forest shirt box','rigid','fashion','Paper wrap & tissue','wraps',
   'A two-piece presentation box leaves room for a folded collar. Matching tissue keeps the garment separate from the board.',
   'Folded garment dimensions, collar height and number of layers','Check the lid closes without flattening the collar or catching the tissue.','Lid lining','Garment clearance'],
  nightfall: ['Halloween sweet drawer','drawer','food','Illustrated sleeve','offset',
   'A black drawer carries wrapped sweets beneath a violet sleeve. A short pull tab keeps the opening edge clear of the illustration.',
   'Wrapped sweet dimensions, number per tray and print artwork','Check how the illustration meets the fold and slide out the loaded tray using the tab.','Sleeve illustration','Drawer lip'],
  linen: ['Gift box with paper band','rigid','food','Printed band & tie','offset',
   'A printed band wraps a neutral lift-off box. Seasonal artwork can change on the band while the inner construction stays the same.',
   'Wrapped product size, tray layout and finished band width','Check that the band slides freely without marking the paper or catching the lid.','Kraft band print','Tie and tag'],
  citrus: ['Citrus fragrance case','rigid','beauty','Illustrated inner lid','offset',
   'The inner lid opens to an illustrated citrus print. A continuous orange frame surrounds the glass bottle.',
   'Bottle shape, label position and inner lid artwork','Check colour against the printed proof and inspect the hinge after repeated opening.','Inside illustration','Hinge and tray'],
 };
 const all=Object.keys(studies);
 const items=Object.fromEntries(all.map(id=>{
  const [name,format,industry,detail,finish,copy,need,check,close,edge]=studies[id];
  return [id,{id,name,format,industry,detail,finish,copy,need,check,views:['Overview','Second view','Construction',close,edge]}];
 }));
 const drawingData={
  insert:['Radial insert','Cut tabs flex around a round container. Check its diameter at the point of contact.','inserts'],
  'paper-bag':['Paper bag','The side gussets set the depth. Position the handle holes above the loaded centre of gravity.','bag'],
  'tuck-carton':['Tuck-end carton','Check the tuck flap, thumb cut and side seam against the artwork.','carton'],
  'jewel-tray':['Folded tray','Side walls turn up around the product. Leave room for a finger to lift it out.','inserts'],
  'bottle-carton':['Bottle carton','Plan the upper closure around the cap and test the base with a filled bottle.','carton'],
  gable:['Handled carton','The two top panels fold together to form a carry handle. Check it under load.','carton'],
 };
 const byFormat={rigid:'tide',collapsible:'fold',drawer:'olive',carton:'botanical',bag:'ribbon',mailer:'marble',inserts:'cell'};
 const byIndustry={beauty:'clay',jewellery:'olive',fashion:'forest',drinks:'cradle',food:'linen',lifestyle:'winter'};
 const navyRevision=typeof document==='undefined'?window.navyRevision:document.currentScript?.dataset.navyRevision;
 const path=(id,n=0,small=false)=>`/catalogue/collection/${id}-${n}${small?'-sm':''}.webp${id==='navy'&&navyRevision?'?v='+navyRevision:''}`;
 const responsive=(id,n=0)=>({
  src:path(id,n),srcset:`${path(id,n,true)} ${n?440:660}w, ${path(id,n)} 1254w`,sizes:'(max-width: 760px) 100vw, 54vw'
 });
 function photo(id,n=0,large=false,priority=false){
  const a=items[id],source=responsive(id,n);
  return `<img alt="${h(a.name+' · '+a.views[n])}" width="1254" height="1254" src="${large?source.src:path(id,n,true)}" ${large?`srcset="${source.srcset}" sizes="${source.sizes}"`:''} ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
 }
 const eyebrow=t=>`<span class="hm-label">${t}</span>`;
 const arrow='<span aria-hidden="true">↗</span>';
 const sectionTitle=(label,title,tail='')=>`<div class="hm-section-head"><div>${eyebrow(label)}<h2>${title}</h2></div>${tail}</div>`;
 const button=(title,href)=>link(title,href,'btn primary');
 const workUrl=id=>'/work/'+id;
 const ask=(a,source='work')=>encode('quote',{project:a.name,format:a.format,industry:a.industry,finish:a.finish,source});
 const tile=(id,caption,sub,href,n=0)=>`<a href="${h(href||workUrl(id))}" class="hm-tile"><div>${photo(id,n,n!==0)}</div><h3>${h(caption||items[id].name)} ${arrow}</h3><p>${h(sub||items[id].detail)}</p></a>`;
 const tiles=(ids,cls='')=>`<div class="hm-grid ${cls}">${ids.map(id=>tile(id)).join('')}</div>`;
 const slides=[['navy',0],['olive',2],['linen',0],['amber',2]];
 function slide(index){
  const [id,n]=slides[index],a=items[id];
  return `<div class="feature-photo"><a class="hm-cover" href="${workUrl(id)}">${photo(id,n,true,true)}</a></div>
   <figcaption class="feature-bar"><a href="${workUrl(id)}"><small>${h(a.detail)}</small><strong>${h(a.name)} ${arrow}</strong></a>
   <div class="arrows"><button data-step="-1" aria-label="Previous design">←</button><span class="mono">${index+1} / ${slides.length}</span><button data-step="1" aria-label="Next design">→</button></div></figcaption>`
 }
 const formatNotes={rigid:'Lift-off lids and wrapped board',drawer:'Sliding trays and ribbon pulls',collapsible:'Flat storage, rigid walls',carton:'Printed panels and locking flaps',bag:'Paper, gussets and handles',mailer:'Board strength and transit fit',inserts:'Recesses shaped to the product'};
 const formatList=()=>Object.entries(byFormat).map(([f,id])=>tile(id,formats[f].name,formatNotes[f],'#packaging/'+f)).join('');
 const industryList=()=>Object.entries(byIndustry).map(([s,id])=>tile(id,industries[s].name,industries[s].options.join(' · '),'#industry/'+s)).join('');
 function formatExample(id,copy,alt){
  const r=byId.get(photoEdit.formats[id]);
  return `<a class="pack-tile" href="#packaging/${id}"><div>${img(r.photo,alt||r.title)}</div><h3>${h(formats[id].name)}${arrow}</h3><p>${h(copy)}</p></a>`
 }
 function opening(index){
  return `<div class="wrap"><section class="hero">
   <div class="hero-copy"><div class="kicker"><i></i> Paper packaging manufacturer <span>/</span> Est. 1992</div>
   <h1>Custom paper<br><em>packaging.</em></h1>
   <p>We design and make boxes, paper bags and inserts for retail, gifting and delivery. Start with a product or a sample you like.</p>
   <div class="actions"><a class="btn primary" href="#quote?source=hero">Request a quote ${arrow}</a>${link('Explore packaging →','#packaging')}
    <a class="film-link" href="#film" aria-label="Watch the Huamei film, 1 minute 38 seconds"><span class="film-play" aria-hidden="true"></span>Watch the film <time datetime="PT1M38S">01:38</time></a>
   </div></div><figure class="hero-feature" id="feature" aria-live="polite">${slide(index)}</figure></section></div>
   <section class="wrap hm-section" id="hm-selection">
    ${sectionTitle('Packaging formats','Three gift box styles.',link('Compare all formats →','#packaging'))}
    <div class="pack-tiles">
     ${formatExample('rigid','A fitted tray keeps the jars apart.','An open gift box with four jars in a fitted tray and a gold ribbon')}
     ${formatExample('collapsible','Flat for storage, with a hinged lid.','Sage green folding gift boxes with a matching paper bag')}
     ${formatExample('drawer','A sliding tray for jewellery and small gifts.','Pink jewellery drawer box with a red sleeve')}
    </div>
   </section>`
 }
 function foldout(){
  return `<section class="wrap hm-section hm-foldout"><a href="/drawings" class="hm-diagram"><img src="/catalogue/drawings/insert.svg" alt="Cut lines and folds on a radial insert" loading="lazy"><small>01 / 06 &nbsp; &nbsp; PAPER INSERT</small></a>
   <a href="/work/radial" class="hm-close">${photo('radial',3,true)}</a><div>${eyebrow('Structural design')}<h2>From a flat sheet <br>to a fitted insert.</h2><p>Here, a ring of cut tabs bends around a round product. Explore the drawings and see what we check on a paper sample.</p>${link('See structural drawings →','/drawings')}</div></section>`
 }
 function fieldStories(){
  const packing=byId.get('px-7289727');
  return `<section class="field-strip" id="hm-field"><div class="wrap hm-section">
   ${sectionTitle('People & process','Beyond the sample room.',link('Read the field notes →','#field-notes'))}
   <div class="hm-stories">
    <a href="#factory"><figure>${img(own('sample-review'),'Huamei colleagues discussing a packaging sample by the display shelves')}
     <figcaption><h3>Reviewing a sample ${arrow}</h3><p>Inside the Huamei factory</p></figcaption></figure></a>
    <a href="${h(refUrl(packing))}"><figure>${img(packing.photo,'A shop owner attaching a label to a parcel at her packing table')}
     <figcaption><h3>Ready for dispatch ${arrow}</h3><p>Industry reference · ${h(packing.author)}</p></figcaption></figure></a>
   </div></div></section>`
 }
 // These links remain available in the static page, including when the CMS is offline.
 function information(){
  return `<section id="hm-information" class="wrap hm-information" aria-label="News and packaging questions">
   <article data-channel="question">
    <div class="hm-channel"><h2><a href="/news">Packaging Q&amp;A</a></h2>${link('All questions →','/news')}</div>
    <time datetime="2026-11-25">25 November 2026</time>
    <h3><a href="/news/2026-11-25">How do I measure a box to fit my product?</a></h3>
    <p>Measure the space inside the assembled box, then compare it with the product in its insert or wrapping.</p>
    ${link('Read the answer →','/news/2026-11-25')}
   </article>
   <article data-channel="company">
    <div class="hm-channel"><h2><a href="/company-updates">Company updates</a></h2>${link('All updates →','/company-updates')}</div>
    <span class="hm-film-duration">Company film &nbsp; · &nbsp; 01:38</span>
    <h3><a href="#film">A visit to the Huamei factory</a></h3>
    <p>Follow a pack from the sample room to the press floor and meet the people who make it.</p>
    ${link('Watch the film →','#film')}
   </article>
  </section>`
 }
 async function loadInformation(section){
  if(!section)return;
  let latest;
  try{
   const response=await fetch('/api/home-updates',{priority:'low'});
   if(!response.ok)return;
   latest=await response.json();
  }catch{return}
  if(!section.isConnected)return;
  for(const article of section.querySelectorAll('[data-channel]')){
   const channel=article.dataset.channel,entry=latest?.[channel];
   if(!entry||typeof entry.title!=='string'||!entry.title.trim()||
      typeof entry.summary!=='string'||!entry.summary.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(entry.date))continue;
   const date=new Date(entry.date+'T00:00:00Z');
   if(!Number.isFinite(date.valueOf()))continue;
   const company=channel==='company';
   if(company&&!/^\/company-updates[#/][a-z0-9-]+$/.test(entry.href))continue;
   const url=company?entry.href:'/news/'+entry.date;
   const time=document.createElement('time');
   time.dateTime=entry.date;
   time.textContent=date.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
   article.querySelector('time,.hm-film-duration').replaceWith(time);
   const title=article.querySelector('h3 a'),action=article.querySelector(':scope > a');
   title.href=action.href=url;
   title.textContent=entry.title;
   article.querySelector('p').textContent=entry.summary;
   if(company)action.textContent='Read the update →';
  }
 }
 function afterFilm(){
  return `<section class="wrap hm-section" id="hm-formats">${sectionTitle('By structure','Choose your packaging.',link('Compare all formats →','#packaging'))}
   <div class="hm-formats">${Object.entries(byFormat).map(([f,id])=>`<a href="#packaging/${f}">${photo(id)}<span>${formats[f].name}</span>${arrow}</a>`).join('')}<a class="hm-extra" href="#finishes">Materials & finishes ${arrow}</a></div>
   </section>
   <section class="hm-finishes"><div class="wrap hm-section">${sectionTitle('Materials & finishes','A closer look.',link('All materials & finishes →','#finishes'))}
   <div class="hm-grid hm-three">${tile('navy','Blind deboss','The outline of a pen pressed into navy paper','/work/navy',4)}${tile('gilt','Foil stamping','A repeating pattern across the corner','/work/gilt',4)}${tile('citrus','Inside print','Illustration on the inner lid','/work/citrus',3)}</div></div></section>
   <section class="wrap hm-section" id="hm-markets">${sectionTitle('Industries','What are you packing?')}
   <div class="hm-markets">${Object.entries(byIndustry).map(([s,id])=>`<a href="#industry/${s}">${industries[s].name} ${arrow}</a>`).join('')}</div></section>
   <section class="wrap hm-section hm-process"><a href="#factory">${img(own('print-inspection'),'Huamei technicians checking a paper sheet on the sample cutting table')}</a><div>${eyebrow('Sampling & production')}<h2>Start with a sample.</h2>
   <ol><li><b>Send your brief</b><p>Share a photo, approximate quantity and destination.</p></li><li><b>Check the fit</b><p>Review a structural sample before signing off artwork and finishes.</p></li><li><b>Approve production</b><p>Agree on the signed sample, inspection points and delivery schedule.</p></li></ol>${link('How to order →','#ordering')}</div></section>
   ${fieldStories()}
   ${information()}
   <section class="wrap final-rfq">${invitation('Have a project in mind?','Our minimum production order is 300 pieces. Send a reference image and the quantity for each design.')}</section>`
 }

 function page(title,lead,content,parent='',tail=''){
  const trail=[['Home','#home']];
  if(parent)trail.push(parent);
  trail.push([title]);
  return `<div class="wrap hm-inner">${bread(trail)}<div class="hm-intro"><div><h1>${h(title)}</h1><p>${h(lead)}</p></div>${tail}</div>${content}</div>`
 }
 const list=(market)=>page(market?'Industries':'Packaging formats',market?
 'Start with the product you need to protect. Our minimum order is 300 pieces.':
 'Compare how the pack opens, ships and holds the product in place. Our minimum order is 300 pieces.',
 `<section class="hm-grid">${market?industryList():formatList()}</section>${articleLinks()}`);
 function articleLinks(){
  return `<div class="hm-links">${link('Structural drawings →','/drawings')}${link('Materials & finishes →','#finishes')}${link('Sampling & production →','#ordering')}</div>`
 }
 const drawingFor={carton:'tuck-carton',bag:'paper-bag',inserts:'insert',drawer:'jewel-tray'};
 function technical(id){
  const [title,copy,format]=drawingData[id];
  return `<a href="/drawings/${id}" class="hm-tile hm-pattern"><div><img src="/catalogue/drawings/${id}.svg" loading="lazy" alt="${title} structural drawing"></div><h3>${title} ${arrow}</h3><p>${copy}</p></a>`
 }
 function askDrawing(id){
  if(!Object.hasOwn(drawingData,id))return '#quote';
  const [project,,format]=drawingData[id];
  return encode('quote',{format,project,source:'product'});
 }
 function drawings(id){
  if(!Object.hasOwn(drawingData,id))return page('Structural drawings','Explore six reference dielines from the Huamei design archive. These drawings show a folding principle. Production dimensions depend on your product and paper stock.',
     `<div class="hm-grid">${Object.keys(drawingData).map(technical).join('')}</div>${articleLinks()}`);
  const [title,copy,format]=drawingData[id];
  return page(title,copy,`<div class="hm-drawing-detail"><img src="/catalogue/drawings/${id}.svg" alt="${title} unfolded"><p>Reference drawing &nbsp; / &nbsp; Not to scale &nbsp; / &nbsp; For discussion only</p></div>${sectionTitle('Product design','Related samples') }${tiles(byFamily(format).slice(0,3))}`,['Structural drawings','/drawings'],button('Discuss this structure',askDrawing(id)));
 }
 function gallery(a){
  const {id,name,format,industry,copy,need,detail,check,views}=a;
  const src=ask(a);
  const diagram=({botanical:'bottle-carton',olive:'jewel-tray',radial:'insert',ribbon:'paper-bag',navy:'tuck-carton',
   mist:'paper-bag',shoppers:'paper-bag',patisserie:'paper-bag',knot:'jewel-tray',twins:'bottle-carton'})[id];
  // Rotate ties so neighbouring products lead to different examples in the same family.
  const index=all.indexOf(id);
  const neighbours=all.slice(index+1).concat(all.slice(0,index));
  const relevance=k=>(items[k].industry===industry?3:0)+(items[k].format===format?2:0);
  const related=neighbours.filter(relevance).sort((a,b)=>relevance(b)-relevance(a)).slice(0,3);
  return `<div class="wrap hm-inner">
  ${bread([['Home','#home'],['Our work','/work'],[name]])}
  <section class="hm-study"><div class="hm-views">
   <div id="hm-main-view">${photo(id,0,true,true)}</div>
   <div class="hm-thumbs">${views.map((view,n)=>`<button type="button" data-photo="${n}" aria-pressed="${!n}" aria-label="${h(view)}">${photo(id,n)}</button>`).join('')}</div>
   <small id="hm-caption" aria-live="polite">01 / 05 &nbsp; · &nbsp; Overview</small>
  </div><div class="hm-info">${eyebrow('Huamei design collection')}<h1>${name}</h1><p>${copy}</p>
   <dl><div><dt>Structure</dt><dd>${link(formats[format].name,'#packaging/'+format)}</dd></div><div><dt>Detail</dt><dd>${h(detail)}</dd></div><div><dt>Minimum order</dt><dd>300 pieces. Confirm any split by design.</dd></div><div><dt>To get a quote</dt><dd>${need}</dd></div><div><dt>Sample check</dt><dd>${check}</dd></div></dl>
   <div class="hm-actions">${button('Quote a similar design',src)}${link('How to order →','#ordering')}</div>
  </div></section>
  <section class="hm-pair">${[3,4].map(n=>`<figure>${photo(id,n,true)}<figcaption>${h(views[n])}</figcaption></figure>`).join('')}</section>
  ${diagram?`<section class="hm-note"><img src="/catalogue/drawings/${diagram}.svg" alt="" loading="lazy"><div>${eyebrow('Related drawing · Not to scale')}<h2>${drawingData[diagram][0]}</h2><p>A reference construction from our archive. Your sample will have its own measurements and dieline.</p>${link('View drawing →','/drawings/'+diagram)}</div></section>`:''}
  ${sectionTitle('Our work','More designs',link('All designs →','/work'))}${tiles(related)}
  </div>`
 }
 function bind(id){
  if(!Object.hasOwn(items,id))return;
  main.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>{
    const n=Number(b.dataset.photo);
    main.querySelector('#hm-main-view').innerHTML=photo(id,n,true,true);
    main.querySelector('#hm-caption').textContent='0'+(n+1)+' / 05   ·   '+items[id].views[n];
    main.querySelectorAll('[data-photo]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
  });
 }
 const otherFormats={
  olive:['bag','inserts'],radial:['mailer'],nocturne:['inserts'],clay:['inserts'],cradle:['carton'],amber:['inserts'],
  mist:['bag'],candle:['inserts'],keepsake:['inserts'],voyage:['inserts'],pair:['inserts'],duo:['rigid'],
  vials:['inserts'],divider:['rigid'],chalet:['inserts'],watch:['inserts'],knot:['inserts']
 };
 const matches=(id,f,s)=>(!f||items[id].format===f||otherFormats[id]?.includes(f))&&(!s||items[id].industry===s);
 const byFamily=f=>all.filter(id=>matches(id,f));
 function collection(f,s){
  if(!Object.hasOwn(formats,f))f='';
  if(!Object.hasOwn(industries,s))s='';
  const filter=(label,current,opts,param)=>`<label>${label}<select name="${param}"><option value="">All</option>${Object.entries(opts).map(([id,item])=>`<option value="${id}" ${current===id?'selected':''}>${h(item.name)}</option>`).join('')}</select></label>`;
  const ids=all.filter(id=>matches(id,f,s));
  return page('Our work','Explore the Huamei design collection. Open any sample to see its construction, paper details and what to check before production.',
    `<form id="hm-filter">${filter('Packaging',f,formats,'format')}${filter('Industry',s,industries,'industry')}<button class="under">Apply</button><a href="/work">Reset</a>
     <output>${ids.length===all.length?all.length:ids.length+' of '+all.length} designs</output></form>
    ${ids.length?tiles(ids):'<p>No matching designs. <a class="under" href="/work">See all designs →</a></p>'}
    <div class="hm-links">${link('Structural drawings →','/drawings')}${link('External design references →','#cases')}</div>`);
 }
 function group(id,market){
  const set=market?industries:formats,record=set[id],primary=(market?byIndustry:byFormat)[id];
  const href=encode('quote',{[market?'industry':'format']:id,source:market?'industry':'product'});
  const designs=all.filter(k=>matches(k,market?'':id,market?id:''));
  const more=designs.filter(k=>k!==primary);
  const alt=market?record.prompt:record.prompt.replace(/\.$/,'');
  const where=market?['Industries','#industries']:['Packaging','#packaging'];
  return `<div class="wrap hm-inner">
    ${bread([['Home','#home'],where,[record.name]])}
    <section class="hm-category">
    <div>${eyebrow(market?'By industry':'By structure')}<h1>${record.name}</h1><p>${h(record.intro)}</p>
    <div class="hm-callout"><b>${market?'What to send':'For your sample'}</b><p>${h(alt)}.</p></div>
    ${button(market?'Discuss your project':'Quote this format',href)}</div>
    <a href="${workUrl(primary)}">${photo(primary,0,true,true)}<span>${h(items[primary].name)} ${arrow}</span></a></section>
    ${sectionTitle('Huamei collection','Construction & details',link('View all '+designs.length+' designs →','/work'+encode('work',{[market?'industry':'format']:id})))}
    <div class="hm-grid">${more.map(k=>tile(k)).join('')}
    ${!market&&drawingFor[id]?technical(drawingFor[id]):''}</div>
    ${articleLinks()}
    ${quoteStrip('Planning a production run?','Our minimum order is 300 pieces. Ask us to confirm any split by design, sample costs and delivery dates.',href)}
   </div>`
 }
 const finishes=[
  ['hot-foil','Hot foil stamping','nocturne',3,'Check fine lines and gaps with a foil strike on the chosen wrap.'],
  ['deboss','Blind debossing','navy',4,'Review impression depth under side light and inspect the reverse of the sheet.'],
  ['offset','Inside printing','citrus',3,'Proof the artwork on the open panel and check clearance along the hinge.'],
  ['wraps','Wrapped board','amber',4,'Check turn-ins, paper grain and how the corners meet.'],
  ['','Honeycomb paper','cell',4,'Check crush resistance and the fit around the product with a packed sample.'],
  ['','Ribbon handles','ribbon',3,'Match handle colour, length and reinforcement to the loaded bag.']
 ];
 function finishPage(){
  return page('Materials & finishes','See how paper, print and surface details behave at the edges and folds. Open a design for close-ups or request a sample of the detail.',
   `<section class="hm-grid">${finishes.map(([key,title,id,n,tip])=>`<div>${tile(id,title,tip,null,n)}<div class="hm-links slim">
   ${key?link('Process →','/craft/'+key):''}${link('Request a sample →',encode('quote',{source:'finishes',finish:key,project:title,format:items[id].format}))}</div></div>`).join('')}</section>
    <div class="hm-links">${link('Embossing →','/craft/emboss')}${link('Spot UV →','/craft/spot-uv')}${link('Soft-touch laminate →','/craft/soft-touch')}</div>`)
 }
 function factory(){
  const rows=[
   ['showroom','Sample room','Compare opening styles and check the dimensions against your product.','/drawings','Structural drawings'],
   ['press-room','Print production','Review colour targets and artwork on the selected stock.','/house/factory','Production equipment'],
   ['quality-lab','Quality control','Agree on fit, cosmetic limits and inspection records before the run.','/house/standards','Quality standards'],
   ['design-team','Design coordination','Share product dimensions and dielines with the team.','#quote?source=factory','Send a brief'],
   ['sample-review','Sample approval','Keep a signed reference to compare with production.','#ordering','Sampling & production'],
   ['dispatch','Packing & dispatch','Check outer carton markings and documentation for your destination.','/house/certifications','Review certifications']
  ];
  return page('Our factory','Huamei has made paper packaging in China since 1992. Follow the work from a structural sample to a packed carton.',
   `<div class="hm-grid factory-pictures">${rows.map(([id,title,body,href,action])=>`<div><a href="${href}" class="hm-tile"><div>${img(own(id),title)}</div><h3>${title}</h3><p>${body}</p></a>${link(action+' →',href)}</div>`).join('')}</div>${articleLinks()}`);
 }
 return {drawingData,opening,foldout,afterFilm,loadInformation,slide,count:slides.length,gallery,collection,items,group,list,drawings,finishPage,factory,bind,ask,askDrawing,responsive};
})();
