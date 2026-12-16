// Render the public, crawlable versions of the buyer pages with the browser's own
// templates. Run from the repo root after changing the catalogue or navigation.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createContext, runInContext } from 'node:vm';
import { join } from 'node:path';

const folder = 'public/catalogue';
const read = name => readFileSync(join(folder,name),'utf8');
const save = (name,body) => writeFileSync(join(folder,name),body);
// Retain the public filenames while invalidating stale copies after photo edits.
function revision(files){
 const hash=createHash('sha256');
 for(const file of files)hash.update(readFileSync(join(folder,file)));
 return hash.digest('hex').slice(0,12);
}
const navyRevision=revision(Array.from({length:5},(_,n)=>['','-sm'].map(size=>`collection/navy-${n}${size}.webp`)).flat());
const cssRevision=revision(['collection.css']),jsRevision=revision(['collection.js']),studioRevision=revision(['studio.js']);
const context = createContext({window:{navyRevision},location:{origin:''},URLSearchParams});
for (const file of ['licensed-catalog.js','collection.js','studio.js']) {
  runInContext(read(file), context, {filename:file});
}
const {studioCollection:gallery,home,homeNavigation,homeFooter,library,h}=runInContext(
  '({studioCollection, home, homeNavigation, homeFooter, library, h})',context
);
const replaceSection = (html,pattern,content) =>
  html.replace(pattern,(_,before,after)=>before+content+after);
const navy=gallery.responsive('navy');
function preloadNavy(html){
 return html.replace(/<meta property="og:image" content="[^"]+">/,
  `<meta property="og:image" content="https://huamei.io${navy.src}">\n  <link rel="preload" as="image" href="${navy.src}" imagesrcset="${navy.srcset}" imagesizes="${navy.sizes}" fetchpriority="high">`);
}
function shell(template,body){
  const nav = homeNavigation();
  let page=template
   .replace(/\n  <link rel="preload" as="image" href="\/catalogue\/collection\/navy-0\.webp[^>]*>/g,'')
   .replace(/href="\/catalogue\/collection\.css[^"]*"/,`href="/catalogue/collection.css?v=${cssRevision}"`)
   .replace(/src="\/catalogue\/studio\.js[^"]*"/,`src="/catalogue/studio.js?v=${studioRevision}"`)
   .replace(/<script defer src="\/catalogue\/collection\.js[^>]*>/,`<script defer src="/catalogue/collection.js?v=${jsRevision}" data-navy-revision="${navyRevision}">`);
  page=replaceSection(page,/(<nav class="desktop-nav"[^>]*>)[\s\S]*?(<\/nav>)/,nav);
  page=replaceSection(page,/(<nav id="mobile-nav"[^>]*>)[\s\S]*?(<\/nav>)/,nav);
  page=replaceSection(page,/(<footer>)[\s\S]*?(<\/footer>)/,homeFooter());
  // Preserve a separate non-JS route for sending a brief.
  return replaceSection(page,/(<main [^>]+>)[\s\S]*?(<\/main>)/,body.replaceAll('href="#quote"','href="/begin"'));
}
const entries = {
 'index.html': home(), 'industries.html':gallery.list(true),
 'packaging.html':gallery.list(false), 'library.html':library(new URLSearchParams())
};
for(const [file,body] of Object.entries(entries)){
 const html=shell(read(file),body);
 save(file,file==='index.html'?preloadNavy(html):html);
}
const template = read('index.html').replace(' media="not all"','');
const paths=[];
mkdirSync(join(folder,'pages'),{recursive:true});
function render(path,title,description,body,cover){
 const canonical = 'https://huamei.io'+path;
 // Keep the same English fallback as /company-updates until translated routes exist.
 const alternates = ['en','zh-Hans','x-default'].map(lang =>
  `<link rel="alternate" hreflang="${lang}" href="${canonical}">`).join('\n  ');
 const heading = title+' | Huamei Packaging';
 const image = path==='/work/navy'?'https://huamei.io'+navy.src:'https://huamei.io/catalogue/'+cover;
 let page=shell(template,body)
  .replace(/<title>[^<]+<\/title>/,'<title>'+h(heading)+'</title>')
  .replace(/<link rel="canonical" href="[^"]+">/,`<link rel="canonical" href="${canonical}">\n  ${alternates}`)
  .replace(/(<meta name="description" content=")[^"]+"/,'$1'+h(description)+'"')
  .replace(/(<meta property="og:(title|description|url|image)" content=")[^"]+"/g,(_,prefix,name)=>
   prefix+h({title:heading,description,url:canonical,image}[name])+'"')
  .replace(/<script type="application\/ld\+json">.*?<\/script>/,()=>
   '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebPage',
   name:title,description,url:canonical,image,publisher:{'@id':'https://huamei.io/#org'}})+'</script>');
 if(path==='/work/navy')page=preloadNavy(page);
 save('pages/'+path.slice(1).replace('/','-')+'.html',page.replace(/^[ \t]+$/gm,''));
 paths.push(path);
}
render('/work','Our work','Browse Huamei packaging designs, structural samples and close-ups of print and finishing.',gallery.collection(),'collection/olive-0.webp');
for(const item of Object.values(gallery.items)){
 render('/work/'+item.id,item.name,item.copy,gallery.gallery(item),'collection/'+item.id+'-0.webp');
}
render('/drawings','Structural drawings','Explore packaging dielines for cartons, bags and paper inserts.',gallery.drawings(),'collection/radial-3.webp');
for(const [id,[name,description]] of Object.entries(gallery.drawingData)){
 render('/drawings/'+id,name,description,gallery.drawings(id),'drawings/'+id+'.svg');
}
writeFileSync('src/lib/catalogue-paths.json',JSON.stringify(paths,null,2)+'\n');
console.log('Rendered', paths.length + Object.keys(entries).length, 'catalogue pages');
