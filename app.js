// Show focus rings only after an intentional Tab navigation.
document.addEventListener('keydown',event=>{if(event.key==='Tab')document.documentElement.classList.add('keyboard-navigation')},true);
document.addEventListener('pointerdown',()=>document.documentElement.classList.remove('keyboard-navigation'),true);
const motion={ease:'cubic-bezier(.22,.78,.18,1)',enter:360,exit:240,shift:280,morph:520};
// Own only these transitions: native backdrop and hover animations stay independent.
const flowAnimations=new WeakMap();
function stopFlow(node){flowAnimations.get(node)?.cancel();flowAnimations.delete(node)}
function flowIn(node){
 if(!node||reduced.matches)return;
 const fading=node.matches('.media-viewer,.image-viewer');
 const previous=flowAnimations.get(node),current=previous?getComputedStyle(node):null;
 const from=current?{opacity:current.opacity,...(!fading?{transform:current.transform}:{})}:fading?{opacity:0}:{opacity:0,transform:'translateY(8px) scale(.992)'};
 stopFlow(node);
 const animation=node.animate([from,fading?{opacity:1}:{opacity:1,transform:'translateY(0) scale(1)'}],{duration:motion.enter,easing:motion.ease});
 flowAnimations.set(node,animation);
 const release=()=>{if(flowAnimations.get(node)===animation)flowAnimations.delete(node)};
 animation.finished.then(release,release);
 return animation;
}
const closingDialogs=new WeakSet();
function presentDialog(node){
 if(!document.querySelector('dialog[open]'))document.documentElement.style.setProperty('--modal-gutter',Math.max(0,innerWidth-document.body.getBoundingClientRect().width)+'px');
 node.showModal();
}
async function flowClose(node,after){
 if(!node.open||closingDialogs.has(node))return;
 closingDialogs.add(node);
 const fading=node.matches('.media-viewer,.image-viewer'),current=getComputedStyle(node);
 const from={opacity:current.opacity,...(!fading?{transform:current.transform}:{})};
 stopFlow(node);
 node.style.setProperty('--veil-from',getComputedStyle(node,'::backdrop').opacity);
 node.classList.add('is-closing');
 try{if(!reduced.matches){
  const animation=node.animate([from,fading?{opacity:0}:{opacity:0,transform:'translateY(5px) scale(.992)'}],{duration:motion.exit,easing:motion.ease,fill:'forwards'});
  flowAnimations.set(node,animation);
  await animation.finished;
 }}catch{}finally{
  node.close();stopFlow(node);node.classList.remove('is-closing');node.style.removeProperty('--veil-from');closingDialogs.delete(node);after?.();
 }
}
const visibleProjects=projects.filter(project=>!project.hidden);
// Shuffle artwork once per page load; search and lightbox navigation share this order.
const artworkSlots=visibleProjects.flatMap((project,index)=>project.category==='Artwork'?[index]:[]);
for(let i=artworkSlots.length-1;i>0;i--){
 const j=Math.floor(Math.random()*(i+1));
 const a=artworkSlots[i],b=artworkSlots[j];
 [visibleProjects[a],visibleProjects[b]]=[visibleProjects[b],visibleProjects[a]];
}
const byId=new Map(visibleProjects.map(p=>[p.id,p]));
const paper=getComputedStyle(document.documentElement).getPropertyValue('--paper').trim();
const collection=document.querySelector('#collection'),dialog=document.querySelector('#project-dialog'),surface=document.querySelector('#project-surface');
let navigationRevision=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let active=null,source=null,busy=false,projectClosing=false,pendingProjectClose=null;
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Set sizes before srcset, then src, so the browser chooses one appropriate preview.
function imageSources(src,small,width,sizes){
 const candidates=small&&small!==src?` data-srcset="${escapeHTML(small)} 480w, ${escapeHTML(src)} ${width}w" sizes="auto, ${sizes}"`:'';
 return `data-src="${escapeHTML(src)}"${candidates}`;
}
function icon(p){
 if(!p.icon)return '';
 const size='(max-width:600px) calc((100vw - 52px)/2), (max-width:950px) calc((100vw - 92px)/2), 400px';
 const source=imageSources(p.icon,p.iconSmall,p.iconWidth,size);
 return `<img ${source} class="asset-waiting" alt="" loading="lazy" decoding="async" width="${p.width}" height="${p.height}">`;
}
function controlIcon(name) {
 const paths = {
  previous: '<path d="m14.5 7-5 5 5 5"/>',
  next: '<path d="m9.5 7 5 5-5 5"/>',
  expand: '<path d="M5 10V5h5m4 0h5v5m0 4v5h-5m-4 0H5v-5"/>',
  close: '<path d="m7 7 10 10M17 7 7 17"/>',
  play: '<path d="m8 5 12 7-12 7Z" fill="currentColor" stroke="none"/>'
 };
 return `<svg class="ui-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]}</svg>`;
}
// The log opens at the page edge. Reveal its entries without moving the summary out of reach.
const updates=document.querySelector('#updates');
updates.addEventListener('toggle',()=>{
 if(updates.open)updates.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
});

const searchInput=document.querySelector('#search');
const searchClear=document.querySelector('#search-clear');
const searchLabels={Branding:'Search branding',Web:'Search websites',Artwork:'Search artwork',Media:'Search films & channels'};
const emptyLabels={Branding:'No matching brands',Web:'No matching websites',Artwork:'No matching artwork',Media:'No matching films or channels'};
let selectedCategory='Branding';
const filterNav=document.querySelector('nav');
const filterIndicator=document.createElement('span');
filterIndicator.className='filter-indicator';filterIndicator.setAttribute('aria-hidden','true');filterNav.append(filterIndicator);
let filterAnimation;
function positionFilter(animate=false){
 const button=filterNav.querySelector('[aria-pressed="true"]');if(!button)return;
 const before=filterIndicator.getBoundingClientRect(),navRect=filterNav.getBoundingClientRect();
 const left=button.offsetLeft,width=button.offsetWidth;
 filterAnimation?.cancel();
 filterIndicator.style.width=width+'px';filterIndicator.style.transform=`translateX(${left}px)`;
 if(animate&&!reduced.matches&&filterNav.classList.contains('indicator-ready')){
  filterAnimation=filterIndicator.animate([{transform:`translateX(${before.left-navRect.left+filterNav.scrollLeft}px)`,width:before.width+'px'},{transform:`translateX(${left}px)`,width:width+'px'}],{duration:motion.shift,easing:motion.ease});
 }
 filterNav.classList.add('indicator-ready');
}
new ResizeObserver(()=>positionFilter()).observe(filterNav);
// A failed thumbnail can use its other browsing size without fetching the original.
document.addEventListener('error',event=>{
 const img=event.target;
 if(!(img instanceof HTMLImageElement)||!img.isConnected||!img.srcset)return;
 const alternative=img.srcset.split(',').map(entry=>entry.trim().split(' ')[0])
  .find(path=>new URL(path,document.baseURI).href!==img.currentSrc);
 if(!alternative)return;
 img.src=alternative;
 img.removeAttribute('srcset');
},true);

// Keep only a short lead on the current scroll position, even on fast connections.
function previewObserver(root=null,rootMargin='360px 0px'){
 return new IntersectionObserver((entries,observer)=>{
  for(const {target:img,isIntersecting} of entries){
   if(!isIntersecting||!img.isConnected||!img.dataset.src)continue;
   observer.unobserve(img);
   if(img.dataset.srcset)img.srcset=img.dataset.srcset;
   img.src=img.dataset.src;
   delete img.dataset.srcset;
   delete img.dataset.src;
  }
 },{root,rootMargin});
}
const tileImages=previewObserver();
const detailImages=previewObserver(dialog);
function observeImages(observer,container){
 container.querySelectorAll('img[data-src]').forEach(img=>observer.observe(img));
}
function revealPreview(event){
 if(event.target instanceof HTMLImageElement)event.target.classList.remove('asset-waiting');
}
collection.addEventListener('load',revealPreview,true);
collection.addEventListener('error',revealPreview,true);

function projectTile(p){
 const description=p.category==='Artwork'?` aria-describedby="desc-${p.id}"`:'';
 const caption=p.category==='Branding'?'<span class="item-desc">'+escapeHTML(p.description)+'</span>':'';
 return `<button class="item" data-project="${p.id}" aria-haspopup="dialog" aria-label="Explore ${escapeHTML(p.name)}"${description}>
  ${description?`<span hidden id="desc-${p.id}">${escapeHTML(p.artDescription)}</span>`:''}
  <span class="thumb" style="--icon-bg:${p.bg}">${icon(p)}</span>
  <span class="item-copy"><span class="item-name">${escapeHTML(p.name)}</span>${caption}</span>
 </button>`;
}
const searchText=value=>value.toLowerCase().replace(/[’']/g,'').trim();
const searchIndex=new Map(visibleProjects.map(p=>[p,searchText([p.name,p.description,p.tagline].join(' '))]));
let currentResults=[];
function render(category=selectedCategory){
 const swapping=category!==selectedCategory;
 const restoreTop=swapping&&searchInput.getBoundingClientRect().top<filterNav.getBoundingClientRect().bottom;
 const query=searchText(searchInput.value);
 searchClear.hidden=!searchInput.value.length;
 const shown=visibleProjects.filter(p=>p.category===category&&(!query||searchIndex.get(p).includes(query)));
 const first=swapping||!collection.childElementCount;
 if(!first&&shown.length===currentResults.length&&shown.every((p,i)=>p===currentResults[i]))return;
 currentResults=shown;
 ++revealGeneration;
 revealObserver?.disconnect();
 selectedCategory=category;
 if(first){
  searchInput.placeholder=searchLabels[category];
  collection.setAttribute('aria-label',category+' projects');
  collection.className='collection layout-'+category.toLowerCase();
  document.querySelector('#collection-title').textContent=category;
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));
  positionFilter(swapping);
 }
 const empty=`<div class="empty"><strong>${emptyLabels[category]}</strong><p>Try a different name or clear your search.</p><button id="clear-search">Clear search</button></div>`;
 if(category==='Artwork'||category==='Branding'){
  // Keep decoded tiles and their order while filtering. Hidden tiles never intersect.
  if(first){
   tileImages.disconnect();
   collection.innerHTML=visibleProjects.filter(p=>p.category===category).map(projectTile).join('')+empty;
   observeImages(tileImages,collection);
  }
  const matches=new Set(shown.map(p=>p.id));
  for(const card of collection.querySelectorAll('[data-project]')){
   card.classList.remove('reveal-pending');
   const hide=!matches.has(card.dataset.project);
   if(card.hidden!==hide)card.hidden=hide;
  }
  collection.querySelector('.empty').hidden=shown.length>0;
 }else{
  tileImages.disconnect();
  collection.innerHTML=!shown.length?empty:category==='Media'?mediaLibrary(shown):webLibrary(shown);
  if(category==='Media')observeImages(tileImages,collection);
 }
 document.querySelector('#count').textContent=shown.length+(category==='Artwork'?(shown.length===1?' artwork':' artworks'):(shown.length===1?' project':' projects'));
 if(!swapping)return;
 if(restoreTop){
  const top=scrollY+searchInput.closest('.search').getBoundingClientRect().top-filterNav.getBoundingClientRect().height-36;
  scrollTo({top:Math.max(0,top),behavior:reduced.matches?'instant':'smooth'});
 }
 revealCollection();
}
let revealObserver;
let revealGeneration=0;
function revealCollection(){
 const generation=++revealGeneration;
 revealObserver?.disconnect();
 if(reduced.matches)return;
 const artwork=selectedCategory==='Artwork';
 const cards=collection.querySelectorAll('.item:not([hidden]),.media-project-card,[data-listing]');
 cards.forEach(card=>card.classList.add('reveal-pending'));
 revealObserver=new IntersectionObserver(entries=>{
  if(generation!==revealGeneration)return;
  const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>{
   const ar=a.boundingClientRect,br=b.boundingClientRect;
   return Math.abs(ar.top-br.top)>25?ar.top-br.top:ar.left-br.left;
  }).map(entry=>entry.target);
  visible.forEach(card=>revealObserver.unobserve(card));
  // Reveal frames independently. Each thumbnail fades in when it is ready.
  visible.forEach((card,index)=>{
   if(!card.isConnected||!card.classList.contains('reveal-pending'))return;
   card.classList.remove('reveal-pending');
   if(reduced.matches)return;
   card.animate(artwork?[{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}]:[{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0) scale(1)'}],{id:'collection-entry',duration:motion.enter,delay:Math.min(index*32,128),easing:motion.ease,fill:'backwards'});
  });
 },{rootMargin:'120px 0px'});
 cards.forEach(card=>revealObserver.observe(card));
}
function isListing(p){
 return p.category==='Web'&&!p.url&&!p.media.length&&!p.detail;
}
function webLibrary(items){
 return items.map((p,index)=>{
  const address=p.url?new URL(p.url):null;
  const domain=address?address.hostname.replace(/^www\./,'')+(address.hostname.endsWith('.github.io')?address.pathname.replace(/\/$/,''):''):'';
  const summary=`<span class="web-index" aria-hidden="true">${String(index+1).padStart(2,'0')}</span>
   <span class="item-copy"><span class="item-name">${escapeHTML(p.name)}</span>${domain?`<span class="web-domain">${escapeHTML(domain)}</span>`:''}</span>
   <span class="web-kind">${escapeHTML(p.description)}</span>`;
  if(isListing(p))return `<div class="web-row" data-listing="${p.id}">${summary}</div>`;
  return `<button class="item web-row" data-project="${p.id}" aria-haspopup="dialog">${summary}<span class="web-arrow" aria-hidden="true">${controlIcon('next')}</span></button>`;
 }).join('');
}
function runtime(video, badge=false){
 const seconds=video.duration;
 if(!seconds)return '';
 const hours=Math.floor(seconds/3600),minutes=Math.floor(seconds/60)%60;
 const pad=n=>String(n).padStart(2,'0');
 const label=(hours?hours+':'+pad(minutes):minutes)+':'+pad(seconds%60);
 return `<time class="runtime${badge?' poster-badge':''}" datetime="PT${seconds}S">${label}</time>`;
}

function mediaLibrary(items){
 const card=p=>`<button class="media-project-card" data-channel="${p.id}" aria-haspopup="dialog" aria-label="Watch ${escapeHTML(p.name)}${p.mediaType==='film'&&p.videos[0].duration?', '+p.videos[0].duration+' seconds':''}"><span class="media-poster"><img class="asset-waiting" data-src="https://i.ytimg.com/vi/${p.videos[0].youtubeId}/hqdefault.jpg" alt="" loading="lazy"><span class="poster-play" aria-hidden="true">${controlIcon('play')}</span>${p.mediaType==='channel'?`<span class="poster-badge">${p.videos.length} videos</span>`:runtime(p.videos[0],true)}</span><span class="media-card-title">${escapeHTML(p.name)}</span><span class="media-card-type">${escapeHTML(p.description)}</span></button>`;const films=items.filter(p=>p.mediaType==='film'),series=items.filter(p=>p.mediaType==='channel');return `${films.length?`<section class="media-project-section"><div class="media-section-label"><h3>Individual projects</h3><span>${films.length}</span></div><div class="media-project-grid media-film-grid">${films.map(card).join('')}</div></section>`:''}${series.length?`<section class="media-project-section"><div class="media-section-label"><h3>Channel collections</h3><span>${series.length}</span></div><div class="media-project-grid">${series.map(card).join('')}</div></section>`:''}`}
function selectMedia(id,videoIndex=0){
 const p=byId.get(id),video=p?.videos?.[videoIndex];
 if(!video||closingDialogs.has(mediaDialog))return;
 const changing=mediaDialog.open&&mediaDialog.dataset.owner===id;
 if(changing&&Number(mediaDialog.dataset.video)===videoIndex)return;
 mediaDialog.dataset.owner=id;mediaDialog.dataset.video=videoIndex;
 const screen=mediaDialog.querySelector('#media-screen'),context=mediaDialog.querySelector('#media-context');
 mediaDialog.classList.toggle('has-queue',p.videos.length>1);
 mountVideo(screen,video);
 const meta=`<div class="watch-meta"><div><span>${escapeHTML(p.name)}${video.duration?' · '+runtime(video):''}</span><h3>${escapeHTML(video.title)}</h3></div><a href="https://www.youtube.com/watch?v=${video.youtubeId}" target="_blank" rel="noopener noreferrer">View on YouTube ↗</a></div>`;
 if(changing){context.querySelector('.watch-meta').outerHTML=meta;}
 else context.innerHTML=meta+(p.videos.length>1?`<div class="video-queue" data-queue-label="${p.mediaType==='channel'?'From the channel':'In this project'} · ${p.videos.length}" aria-label="Videos in ${escapeHTML(p.name)}">${p.videos.map((v,i)=>`<button data-video="${i}" data-owner="${p.id}" aria-pressed="${i===videoIndex}"><span class="queue-poster"><img data-src="https://i.ytimg.com/vi/${v.youtubeId}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy">${runtime(v,true)}</span><span>${escapeHTML(v.title)}</span></button>`).join('')}</div>`:'');
 context.querySelectorAll('[data-video]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.video)===videoIndex)));
 if(!changing)observeImages(queueImages,context);
 if(!mediaDialog.open){if(location.hash!==`#${id}`)pushProject(id);presentDialog(mediaDialog);mediaDialog.scrollTop=0;flowIn(mediaDialog);mediaDialog.querySelector('.media-view-close').focus({preventScroll:true})}
 else flowIn(context.querySelector('.watch-meta'));
}
function mountVideo(screen,video){
 const frame=document.createElement('iframe');
 frame.title=video.title;frame.allow='encrypted-media; fullscreen; picture-in-picture';frame.referrerPolicy='strict-origin-when-cross-origin';frame.allowFullscreen=true;
 screen.classList.add('video-loading');
 const poster=document.createElement('div');poster.className='video-loading-poster';poster.setAttribute('aria-hidden','true');
 const image=document.createElement('img');image.src=`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;image.alt='';poster.append(image);
 const label=document.createElement('span');label.textContent='Loading player';poster.append(label);
 frame.addEventListener('load',()=>{if(!frame.isConnected)return;screen.classList.remove('video-loading');
  if(reduced.matches){poster.remove();return;}
  const fade=poster.animate([{opacity:1},{opacity:0}],{duration:motion.enter,easing:motion.ease,fill:'forwards'});
  fade.finished.then(()=>poster.remove(),()=>poster.remove());
 },{once:true});
 frame.src=`https://www.youtube-nocookie.com/embed/${video.youtubeId}`;
 screen.replaceChildren(poster,frame);
}
function projectGallery(project) {
 const identity = [];
 const screenshots = [];
 project.media.forEach((image, index) => {
  const src = escapeHTML(image.src);
  const preview = image.preview || image.src;
  const size = `width="${image.width}" height="${image.height}"`;
  const sizes = image.kind==='website' ? '(max-width:600px) calc((100vw - 50px)/2), 275px'
   : project.category==='Branding' && project.media.length>1 ? '(max-width:600px) calc((100vw - 50px)/2), 418px'
   : '(max-width:600px) calc(100vw - 40px), 850px';
  const figure = `<figure><a href="${src}" style="aspect-ratio:${image.width}/${image.height}" data-image-index="${index}" aria-haspopup="dialog" aria-label="View full image: ${escapeHTML(image.caption)}"><img ${imageSources(preview,image.small,image.previewWidth,sizes)} alt="${escapeHTML(image.alt)}" loading="lazy" decoding="async" ${size}><span class="image-expand" aria-hidden="true">${controlIcon('expand')}</span></a></figure>`;
  if(image.kind==='website')screenshots.push(figure);
  else identity.push({figure,ratio:image.width/image.height});
 });

 const pairedIdentity = project.category === 'Branding' && identity.length > 1;
 // Give mixed-format boards equal height within each pair without cropping the artwork.
 const rows=[];
 for(let i=0;i<identity.length;i++){
  const left=identity[i],right=identity[i+1];
  if(pairedIdentity && project.matchRowHeights && right){
   rows.push(`<div class="media-grid" style="grid-column:1/-1;grid-template-columns:${left.ratio}fr ${right.ratio}fr">${left.figure}${right.figure}</div>`);
   i++;
  }else rows.push(left.figure);
 }
 return `<section class="media-section portfolio-media" aria-label="Project images">
  ${pairedIdentity ? '<h3>Visual identity</h3>' : ''}
  <div class="media-grid${pairedIdentity ? ' identity-grid' : ''}">${rows.join('')}</div>
  ${screenshots.length ? `<section class="project-screenshots" aria-labelledby="project-screenshots-title">
   <h3 id="project-screenshots-title">On the website</h3>
   <div class="project-screenshot-grid">${screenshots.join('')}</div>
  </section>` : ''}
 </section>`;
}

function details(p,cover) {
 const animation=byId.get(p.animationId)?.videos?.[0];
 return `<div class="detail-content">
  <div class="detail-nav"><a class="detail-brand" href="./">${controlIcon('previous')} Back to ${p.category}</a><button class="detail-close" aria-label="Close project details">Close</button></div>
  <div class="detail-heading">
   ${p.icon?`<span class="detail-icon" style="background:${p.bg}"><img src="${escapeHTML(cover||p.iconSmall||p.icon)}" alt="" decoding="async"></span>`:''}
   <h2 id="project-title">${escapeHTML(p.name)}</h2>
   <p class="tagline">${escapeHTML(p.tagline)}</p>
   ${p.detail ? `<p class="project-overview">${escapeHTML(p.detail)}</p>` : ''}
   ${p.url || animation ? `<div class="detail-actions">
    ${p.url ? `<a class="launch" href="${p.url}" target="_blank" rel="noopener noreferrer">Visit website ↗</a>` : ''}
    ${animation ? `<button class="launch project-animation" type="button" aria-haspopup="dialog">${controlIcon('play')}Logo animation ${runtime(animation)}</button>` : ''}
   </div>` : ''}
  </div>
  ${p.media.length ? projectGallery(p) : ''}
  ${p.category === 'Web' && p.url ? `<section class="preview-section">
   <div class="preview-heading"><h3>Live preview</h3><button class="load-preview" aria-expanded="false" aria-controls="preview-frame">Load preview</button></div>
   <div class="preview-frame" id="preview-frame" hidden></div>
  </section>` : ''}
  <div class="detail-footer"><span>Leo Lune${p.tagline===(p.role||p.description)?'':' · '+escapeHTML(p.role||p.description)}</span><button class="detail-close">Back to ${p.category}</button></div>
 </div>`;
}

function frameRect(rect,radius='0px'){return `inset(${rect.top}px ${Math.max(0,innerWidth-rect.right)}px ${Math.max(0,innerHeight-rect.bottom)}px ${rect.left}px round ${radius})`}
function animateSafely(node,frames,options){return node.animate(frames,{...options,fill:'both'})}
function makeLayer(tone){const layer=document.createElement('div');layer.className='morph-layer';layer.style.background=tone;layer.setAttribute('aria-hidden','true');dialog.append(layer);return layer}
function sharedElement(from,to,reverse=false){if(!from||!to)return null;const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();if(a.bottom<0||a.top>innerHeight||b.bottom<0||b.top>innerHeight)return null;const clone=to.cloneNode(true);clone.removeAttribute('id');clone.setAttribute('aria-hidden','true');const cs=getComputedStyle(to);Object.assign(clone.style,{position:'fixed',left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px',margin:'0',font:cs.font,letterSpacing:cs.letterSpacing,lineHeight:cs.lineHeight,color:cs.color,background:cs.background,display:cs.display,borderRadius:cs.borderRadius,transformOrigin:'top left',zIndex:'4',pointerEvents:'none',visibility:'visible'});clone.classList.add('shared-ghost');dialog.append(clone);const isText=to.id==='project-title';const scale=isText?parseFloat(getComputedStyle(from).fontSize)/parseFloat(cs.fontSize):a.width/b.width;const start=`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${scale})`;let frames;if(isText){frames=reverse?[{transform:'none',opacity:1},{transform:start,opacity:1}]:[{transform:start,opacity:1},{transform:'none',opacity:1}]}else{const fromStyle=getComputedStyle(from);const small={left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',borderRadius:fromStyle.borderRadius,transform:'none',opacity:1};const large={left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px',borderRadius:cs.borderRadius,transform:'none',opacity:1};frames=reverse?[large,small]:[small,large];}from.style.visibility='hidden';to.style.visibility='hidden';return {clone,from,to,animation:animateSafely(clone,frames,{duration:reverse?motion.exit:motion.morph,easing:motion.ease})}}
async function morph(element,opening){const rect=element?.getBoundingClientRect();if(!rect||reduced.matches)return;const tone=paper;const layer=makeLayer(tone);surface.style.background='transparent';dialog.classList.add('is-morphing');const content=surface.querySelector('.detail-content');const pairs=[];const cardIcon=element.querySelector('.thumb'),detailIcon=surface.querySelector('.detail-icon');const cardTitle=element.querySelector('.item-name'),detailTitle=surface.querySelector('#project-title');
for(const [a,b] of [[cardIcon,detailIcon],[cardTitle,detailTitle]]){const pair=sharedElement(a,b,!opening);if(pair)pairs.push(pair)}
const duration=opening?motion.morph:motion.exit;const scroll=dialog.scrollTop;const polygon=(left,top,right,bottom)=>`polygon(${left}px ${top+scroll}px, ${right}px ${top+scroll}px, ${right}px ${bottom+scroll}px, ${left}px ${bottom+scroll}px)`;const smallClip=polygon(rect.left,rect.top,rect.right,rect.bottom),fullClip=polygon(0,0,innerWidth,innerHeight);const contentClip=animateSafely(surface,opening?[{clipPath:smallClip},{clipPath:fullClip}]:[{clipPath:fullClip},{clipPath:smallClip}],{duration,easing:motion.ease});
const shape=animateSafely(layer,opening?[{clipPath:frameRect(rect,getComputedStyle(element).borderRadius),borderRadius:'0px'},{clipPath:'inset(0px 0px 0px 0px round 0px)',borderRadius:'0px'}]:[{clipPath:'inset(0px 0px 0px 0px round 0px)'},{clipPath:frameRect(rect,getComputedStyle(element).borderRadius)}],{duration,easing:motion.ease});
const reveal=animateSafely(content,opening?[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}]:[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(5px)'}],{duration:opening?motion.enter:motion.exit,delay:opening?70:0,easing:motion.ease});
const backdrop=animateSafely(dialog,opening?[{'--veil':'0'},{'--veil':'1'}]:[{'--veil':'1'},{'--veil':'0'}],{duration,easing:motion.ease});
try{await Promise.all([shape.finished,reveal.finished,contentClip.finished,...pairs.map(p=>p.animation.finished)])}catch{}finally{surface.style.background=tone;for(const pair of pairs){pair.from.style.visibility='';pair.to.style.visibility='';pair.clone.remove()}shape.cancel();reveal.cancel();contentClip.cancel();backdrop.cancel();layer.remove();dialog.classList.remove('is-morphing')}
}
async function openProject(p,element,writeHistory=true){if(busy||dialog.open)return;busy=true;pendingProjectClose=null;active=p;source=element;surface.dataset.category=p.category;surface.innerHTML=details(p,element?.querySelector('img')?.currentSrc);observeImages(detailImages,surface);surface.style.background=paper;document.body.classList.add('project-open');presentDialog(dialog);dialog.scrollTop=0;
 if(writeHistory)pushProject(p.id);
 try{await morph(element,true)}finally{busy=false}
 if(pendingProjectClose!==null){const updateHistory=pendingProjectClose;pendingProjectClose=null;await closeProject(updateHistory);return}surface.querySelector('.detail-close').focus({preventScroll:true})}
async function closeProject(updateHistory=true){if(!dialog.open)return;if(busy){if(!projectClosing)pendingProjectClose=updateHistory;return}const closeRevision=navigationRevision;busy=true;projectClosing=true;try{if(source?.isConnected)await morph(source,false)}finally{detailImages.disconnect();closePreview();dialog.close();surface.replaceChildren();document.body.classList.remove('project-open');if(source?.isConnected)source.focus({preventScroll:true});source=null;active=null;busy=false;projectClosing=false}if(updateHistory&&closeRevision===navigationRevision)returnToCollection()}
collection.addEventListener('click',e=>{if(e.target.closest('#clear-search')){document.querySelector('#search').value='';render();document.querySelector('#search').focus();return}const b=e.target.closest('[data-project]');if(b){const p=byId.get(b.dataset.project);if(p.category==='Artwork'){openImage(0,b,p)}else openProject(p,b)}});document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b&&b.dataset.filter!==selectedCategory){document.querySelector('#search').value='';render(b.dataset.filter)}});
dialog.addEventListener('cancel',e=>{e.preventDefault();closeProject()});surface.addEventListener('click',e=>{if(e.target.closest('.project-animation'))selectMedia(active.animationId);if(e.target.closest('.detail-close'))closeProject();if(e.target.closest('.detail-brand')){e.preventDefault();closeProject()}const b=e.target.closest('.load-preview');if(b&&active?.url)togglePreview()});
searchInput.addEventListener('input',()=>render());
searchClear.addEventListener('click',()=>{searchInput.value='';render();searchInput.focus({preventScroll:true})});
searchInput.addEventListener('keydown',event=>{if(event.key==='Escape'&&searchInput.value){event.preventDefault();searchInput.value='';render()}});
// Traverse only entries created here. A shared URL must close in place.
function pushProject(id){
 history.pushState({project:id,fromCollection:true},'',`#${id}`);
}
function returnToCollection(){
 if(history.state?.fromCollection)history.back();
 else history.replaceState(null,'',location.pathname+location.search);
}
function waitForDialogClose(node,close){
 if(!node.open)return Promise.resolve();
 return new Promise(resolve=>{node.addEventListener('close',resolve,{once:true});close()});
}
window.addEventListener('popstate',async()=>{
 const revision=++navigationRevision,p=byId.get(location.hash.slice(1));
 const currentId=imageViewer.open?(imageProject?.category==='Artwork'?imageProject.media[imageIndex]?.projectId:active?.id):mediaDialog.open?mediaDialog.dataset.owner:dialog.open?active?.id:null;
 const closing=projectClosing||[dialog,imageViewer,mediaDialog].some(node=>closingDialogs.has(node));
 if(p?.id===currentId&&!closing)return;
 // Back and Forward between a brand and its film keep the original project in place.
 if(dialog.open && active?.animationId && !projectClosing){
  if(p===active && mediaDialog.open){closeMedia(false);return}
  if(p?.id===active.animationId && !mediaDialog.open){selectMedia(p.id);return}
 }
 await Promise.all([
  waitForDialogClose(imageViewer,()=>closeImage(false)),
  waitForDialogClose(mediaDialog,()=>closeMedia(false)),
  waitForDialogClose(dialog,()=>closeProject(false))
 ]);
 if(revision!==navigationRevision)return;
 if(p)openLinkedProject(p);
});

// Keep image browsing in the project, with native modal focus management.
const imageViewer=document.createElement('dialog');
imageViewer.className='image-viewer';
imageViewer.tabIndex=-1;
imageViewer.setAttribute('aria-label','Project image viewer');
imageViewer.innerHTML=`<div class="viewer-shell"><header class="viewer-toolbar"><div><span class="viewer-project"></span></div><button class="viewer-close" aria-label="Close image viewer">Close ${controlIcon('close')}</button></header><div class="viewer-stage"><button class="viewer-prev" aria-label="Previous image">${controlIcon('previous')}</button><img class="viewer-image" alt="" draggable="false"><div class="viewer-error" hidden><p role="alert">This image couldn’t load.</p><button class="viewer-retry">Try again</button></div><button class="viewer-next" aria-label="Next image">${controlIcon('next')}</button></div><footer class="viewer-footer"><span class="viewer-count" aria-live="polite"></span><div class="viewer-thumbs" aria-label="Choose an image"></div></footer></div>`;
document.body.append(imageViewer);
let imageIndex=0,displayedImageIndex=-1,imageProject=null,imageTrigger=null,touchStart=null,imageRequest=0,suppressImageClick=false;
const stripImages=previewObserver(imageViewer.querySelector('.viewer-thumbs'),'0px 120px');
const imageAnimations=new Set();
function stopImageMotion(){
 for(const animation of imageAnimations)animation.cancel();imageAnimations.clear();
 imageViewer.querySelectorAll('.viewer-outgoing').forEach(node=>node.remove());
}
function imageMotion(node,frames,duration=motion.enter){
 if(reduced.matches)return Promise.resolve();
 const animation=node.animate(frames,{duration,easing:motion.ease,fill:'both'});imageAnimations.add(animation);
 return animation.finished.catch(()=>{}).finally(()=>{imageAnimations.delete(animation);animation.cancel()});
}
function paintedImageRect(img){
 const r=img.getBoundingClientRect();if(!img.naturalWidth||!r.width||!r.height)return null;
 const scale=Math.min(r.width/img.naturalWidth,r.height/img.naturalHeight),width=img.naturalWidth*scale,height=img.naturalHeight*scale;
 return {left:r.left+(r.width-width)/2,top:r.top+(r.height-height)/2,width,height};
}
function imageTransform(from,to){
 return `translate(${from.left+from.width/2-to.left-to.width/2}px,${from.top+from.height/2-to.top-to.height/2}px) scale(${from.width/to.width})`;
}
function updateImageControls(){
 if(imageProject.category==='Artwork'&&!closingDialogs.has(imageViewer)){const id=imageProject.media[imageIndex].projectId;if(id&&location.hash!==`#${id}`)history.replaceState({...history.state,project:id},'',`#${id}`)}
 imageViewer.querySelector('.viewer-count').textContent=`${imageIndex+1} / ${imageProject.media.length}`;
 const thumbs = imageViewer.querySelector('.viewer-thumbs');
 thumbs.querySelectorAll('[data-view-image]').forEach((button, index) => {
  const selected = index === imageIndex;
  button.setAttribute('aria-pressed', String(selected));
  if (!selected || thumbs.scrollWidth <= thumbs.clientWidth) return;
  const strip = thumbs.getBoundingClientRect();
  const tile = button.getBoundingClientRect();
  if (tile.left < strip.left || tile.right > strip.right) {
   thumbs.scrollLeft += tile.left - strip.left - (strip.width - tile.width) / 2;
  }
 });
}
let warmTask;
function cancelWarmup(){
 if(warmTask===undefined)return;
 if('cancelIdleCallback' in window)window.cancelIdleCallback(warmTask);
 else clearTimeout(warmTask);
 warmTask=undefined;
}
function showImage(index,{origin=null,direction=0}={}){
 if(!imageProject?.media?.length||closingDialogs.has(imageViewer))return;
 cancelWarmup();
 const previousIndex=imageIndex;
 imageIndex=(index+imageProject.media.length)%imageProject.media.length;
 if(displayedImageIndex===imageIndex&&!imageViewer.classList.contains('image-failed')&&!imageViewer.classList.contains('image-preview')){++imageRequest;imageViewer.classList.remove('image-loading');return;}
 direction=direction||Math.sign(index-previousIndex);
 const item=imageProject.media[imageIndex],img=imageViewer.querySelector('.viewer-image:not(.viewer-outgoing)'),error=imageViewer.querySelector('.viewer-error');
 const request=++imageRequest,decoded=new Image();decoded.src=item.src;
 if(error.contains(document.activeElement))imageViewer.querySelector('.viewer-close').focus({preventScroll:true});
 imageViewer.classList.add('image-loading');error.hidden=true;
 decoded.decode().then(()=>{
  if(request!==imageRequest||!imageProject||closingDialogs.has(imageViewer))return;
  // An already decoded original can replace the preview without interrupting its flight.
  if(displayedImageIndex===imageIndex&&imageViewer.classList.contains('image-preview')){
   img.src=item.src;imageViewer.classList.remove('image-loading','image-failed','image-preview');
  }else{
   stopImageMotion();
   const hasPrevious=displayedImageIndex>=0&&img.hasAttribute('src')&&!img.hidden;
   let outgoing;
   if(hasPrevious&&!reduced.matches){
    outgoing=img.cloneNode();outgoing.className='viewer-image viewer-outgoing';outgoing.alt='';outgoing.setAttribute('aria-hidden','true');
    img.before(outgoing);
   }
   img.src=item.src;img.alt=item.alt||item.caption||'';img.hidden=false;
   displayedImageIndex=imageIndex;imageViewer.classList.remove('image-loading','image-failed','image-preview');updateImageControls();
   const target=paintedImageRect(img);
   if(origin&&target&&origin.width&&origin.top+origin.height>0&&origin.top<innerHeight){
    imageMotion(img,[{transform:imageTransform(origin,target),opacity:.85},{transform:'none',opacity:1}],motion.morph);
   }else{
    imageMotion(img,[{opacity:0,transform:`translateX(${direction*12}px)`},{opacity:1,transform:'none'}]);
   }
   if(outgoing)imageMotion(outgoing,[{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-direction*8}px)`}],motion.shift).then(()=>outgoing.remove());
  }
  // Finish the requested image before spending bandwidth on the next one.
  const connection=navigator.connection;
  if(imageProject.media.length>1&&!connection?.saveData&&!/2g/.test(connection?.effectiveType||'')){
   const warmNext=()=>{
    warmTask=undefined;
    if(request!==imageRequest||!imageProject||!imageViewer.open||document.hidden||closingDialogs.has(imageViewer))return;
    const next=imageProject.media[(imageIndex+1)%imageProject.media.length];
    const preload=new Image();preload.fetchPriority='low';preload.src=next.src;
   };
   if('requestIdleCallback' in window)warmTask=window.requestIdleCallback(warmNext,{timeout:1500});
   else warmTask=setTimeout(warmNext,500);
  }
 }).catch(()=>{
  if(request!==imageRequest||closingDialogs.has(imageViewer))return;
  stopImageMotion();img.hidden=true;displayedImageIndex=-1;
  imageViewer.classList.remove('image-loading');imageViewer.classList.add('image-failed');error.hidden=false;updateImageControls();
 });
}
function openImage(index,trigger,project=active){
 if(imageViewer.open||closingDialogs.has(imageViewer))return;
 imageProject=project;imageTrigger=trigger;displayedImageIndex=-1;suppressImageClick=false;
 const origin=project.category==='Artwork'&&trigger?.querySelector('img')?paintedImageRect(trigger.querySelector('img')):null;
 if(project.category==='Artwork'){
  if(location.hash!==`#${project.id}`)pushProject(project.id);
  const artworks=currentResults;
  index=Math.max(0,artworks.findIndex(p=>p.id===project.id));
  imageProject={name:'Artwork',category:'Artwork',media:artworks.flatMap(p=>p.media.map(m=>({...m,preview:m.preview||p.icon,projectId:p.id})))};
 }
 const img=imageViewer.querySelector('.viewer-image:not(.viewer-outgoing)');img.removeAttribute('src');img.hidden=true;
 imageViewer.querySelector('.viewer-project').textContent=imageProject.name;
 imageViewer.querySelector('.viewer-count').textContent='';
 const single=imageProject.media.length===1;
 imageViewer.querySelector('.viewer-prev').disabled=single;
 imageViewer.querySelector('.viewer-next').disabled=single;
 imageViewer.classList.remove('image-failed','image-preview');
 imageViewer.querySelector('.viewer-thumbs').innerHTML=project.category==='Artwork'||single?'':imageProject.media.map((m,i)=>`<button data-view-image="${i}" aria-label="View image ${i+1}: ${escapeHTML(m.caption)}" aria-pressed="false"><img data-src="${escapeHTML(m.small || m.preview || m.src)}" alt="" loading="lazy"></button>`).join('');
 observeImages(stripImages,imageViewer);
 imageViewer.classList.toggle('artwork-viewer',imageProject.category==='Artwork');imageViewer.classList.toggle('single-image',single);presentDialog(imageViewer);imageViewer.scrollTop=0;
 // Paint the cached feed image immediately while its original decodes.
 const item=imageProject.media[index],cached=trigger?.querySelector('img')?.currentSrc;
 const preview=cached||item.preview;
 if(preview){
  img.src=preview;img.alt=item.alt||item.caption||'';img.hidden=false;
  imageIndex=index;displayedImageIndex=index;imageViewer.classList.add('image-preview');updateImageControls();
  img.decode().then(()=>{
   if(!imageViewer.open||closingDialogs.has(imageViewer)||imageIndex!==index||displayedImageIndex!==index||imageTrigger!==trigger)return;
   const target=paintedImageRect(img);
   if(origin&&origin.width&&origin.top+origin.height>0&&origin.top<innerHeight&&target&&!reduced.matches)imageMotion(img,[{transform:imageTransform(origin,target),opacity:.85},{transform:'none',opacity:1}],motion.morph);
  }).catch(()=>{});
 }
 imageViewer.focus({preventScroll:true});flowIn(imageViewer);showImage(index,{origin:preview?null:origin});
}
async function closeImage(updateHistory=true){
 if(!imageViewer.open||closingDialogs.has(imageViewer))return;
 const closeRevision=navigationRevision;
 cancelWarmup();
 ++imageRequest;
 const img=imageViewer.querySelector('.viewer-image:not(.viewer-outgoing)'),item=imageProject?.media[displayedImageIndex];
 const target=item?.projectId?collection.querySelector(`[data-project="${item.projectId}"]`):null;
 const origin=target?.querySelector('img')?paintedImageRect(target.querySelector('img')):null;
 const currentOpacity=getComputedStyle(img).opacity,currentTransform=getComputedStyle(img).transform;
 const blending=Boolean(imageViewer.querySelector('.viewer-outgoing'));
 if(!blending)stopImageMotion();
 const from=paintedImageRect(img);
 const tileVisible=origin&&origin.top>=filterNav.getBoundingClientRect().bottom&&origin.top+origin.height<=innerHeight;
 if(tileVisible)imageTrigger=target;
 if(!blending&&tileVisible&&from){
  imageMotion(img,[{transform:currentTransform,opacity:currentOpacity},{transform:imageTransform(origin,from),opacity:.7}],motion.exit);
 }
 await flowClose(imageViewer,()=>{
  stopImageMotion();if(imageTrigger?.isConnected){
   imageTrigger.focus({preventScroll:true});
  }
  stripImages.disconnect();
  imageViewer.querySelector('.viewer-thumbs').replaceChildren();
  imageProject=null;imageTrigger=null;touchStart=null;displayedImageIndex=-1;img.removeAttribute('src');
  if(updateHistory&&closeRevision===navigationRevision&&location.hash&&byId.get(location.hash.slice(1))?.category==='Artwork')returnToCollection();
 });
}
surface.addEventListener('click',e=>{const link=e.target.closest('[data-image-index]');if(link){e.preventDefault();openImage(Number(link.dataset.imageIndex),link)}});
imageViewer.addEventListener('cancel',e=>{e.preventDefault();closeImage()});
imageViewer.addEventListener('pointerdown',()=>{suppressImageClick=false});
imageViewer.addEventListener('click',e=>{
 if(suppressImageClick&&e.detail&&!e.target.closest('button')){suppressImageClick=false;return;}
 if(e.target===imageViewer||e.target.closest('.viewer-close'))closeImage();
 else if(e.target.closest('.viewer-retry'))showImage(imageIndex);
 else if(e.target.closest('.viewer-prev'))showImage(imageIndex-1);
 else if(e.target.closest('.viewer-next'))showImage(imageIndex+1);
 else {const thumb=e.target.closest('[data-view-image]');if(thumb){showImage(Number(thumb.dataset.viewImage));return}if(imageProject?.category==='Artwork'){const img=imageViewer.querySelector('.viewer-image:not(.viewer-outgoing)'),r=img.getBoundingClientRect();const ratio=Math.min(r.width/img.naturalWidth,r.height/img.naturalHeight);const w=img.naturalWidth*ratio,h=img.naturalHeight*ratio,left=r.left+(r.width-w)/2,top=r.top+(r.height-h)/2;const onImage=e.clientX>=left&&e.clientX<=left+w&&e.clientY>=top&&e.clientY<=top+h;if(onImage)showImage(imageIndex+(e.clientX<left+w/2?-1:1));else closeImage()}}

});
imageViewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showImage(imageIndex+(e.key==='ArrowRight'?1:-1))}});
imageViewer.querySelector('.viewer-stage').addEventListener('touchstart',e=>{suppressImageClick=false;if(e.touches.length===1&&!e.target.closest("button"))touchStart={x:e.touches[0].clientX,y:e.touches[0].clientY};else touchStart=null},{passive:true});
imageViewer.querySelector('.viewer-stage').addEventListener('touchend',e=>{if(!touchStart)return;const t=e.changedTouches[0],dx=t.clientX-touchStart.x,dy=t.clientY-touchStart.y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5){suppressImageClick=true;showImage(imageIndex+(dx<0?1:-1));}touchStart=null},{passive:true});
imageViewer.addEventListener('touchcancel',()=>{touchStart=null},{passive:true});

dialog.addEventListener('close',()=>{if(imageViewer.open)closeImage()});

let previewAnimation=null,previewHintAnimation=null,previewRevision=0;
function togglePreview(){
 const container=surface.querySelector('#preview-frame'),button=surface.querySelector('.load-preview');
 if(!container||!active?.url)return;
 const opening=button.getAttribute('aria-expanded')!=='true',revision=++previewRevision;
 const from=container.hidden?0:container.getBoundingClientRect().height;
 const computed=getComputedStyle(container),fromOpacity=container.hidden?'0':computed.opacity,fromMargin=container.hidden?'0px':computed.marginTop;
 const previousHint=surface.querySelector('.embed-hint'),hintStyle=previousHint?getComputedStyle(previousHint):null;
 const hintFrom={height:previousHint?previousHint.getBoundingClientRect().height+'px':'0px',opacity:hintStyle?.opacity||'0',marginTop:hintStyle?.marginTop||'0px',marginBottom:hintStyle?.marginBottom||'0px'};
 previewAnimation?.cancel();previewHintAnimation?.cancel();container.hidden=false;
 button.setAttribute('aria-expanded',String(opening));button.textContent=opening?'Close preview ×':'Load preview';
 if(opening&&!container.querySelector('iframe')){
  const frame=document.createElement('iframe');frame.src=active.url;frame.title=`${active.name} website preview`;frame.referrerPolicy='no-referrer';frame.sandbox='allow-scripts allow-same-origin';container.replaceChildren(frame);
  const hint=document.createElement('p');hint.className='embed-hint';hint.textContent='If the preview stays blank, use Visit website to open it in a new tab.';container.after(hint);
 }
 const target=opening?container.getBoundingClientRect().height:0;
 const finish=()=>{if(revision!==previewRevision)return;previewAnimation?.cancel();previewHintAnimation?.cancel();previewAnimation=null;previewHintAnimation=null;if(!opening)closePreview()};
 if(reduced.matches){finish();return;}
 previewAnimation=container.animate([{height:from+'px',opacity:fromOpacity,marginTop:fromMargin},{height:target+'px',opacity:opening?1:0,marginTop:opening?'20px':'0px'}],{duration:opening?motion.morph:motion.enter,easing:motion.ease,fill:'both'});
 const hint=surface.querySelector('.embed-hint');
 if(hint){const style=getComputedStyle(hint);const hintTo=opening?{height:hint.getBoundingClientRect().height+'px',opacity:'1',marginTop:style.marginTop,marginBottom:style.marginBottom}:{height:'0px',opacity:'0',marginTop:'0px',marginBottom:'0px'};previewHintAnimation=hint.animate([hintFrom,hintTo],{duration:opening?motion.morph:motion.enter,easing:motion.ease,fill:'both'});}
 previewAnimation.finished.then(finish,()=>{});
}
function closePreview(){
 ++previewRevision;previewAnimation?.cancel();previewHintAnimation?.cancel();previewAnimation=null;previewHintAnimation=null;
 const container=surface.querySelector('#preview-frame');if(!container)return;
 container.replaceChildren();container.hidden=true;surface.querySelector('.embed-hint')?.remove();
 const button=surface.querySelector('.load-preview');if(button){button.setAttribute('aria-expanded','false');button.textContent='Load preview'}
}

const clockFormat=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Gibraltar',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});
const clockLabel=document.querySelector('#gi-clock');
function updateClock(){clockLabel.textContent=clockFormat.format(new Date()).toUpperCase()}
let clockTimer,clockView=false;
function syncClock(){
 clearInterval(clockTimer);
 if(document.hidden||!clockView)return;
 updateClock();
 clockTimer=setInterval(updateClock,1000);
}
new IntersectionObserver(([entry])=>{
 clockView=entry.isIntersecting;
 syncClock();
},{rootMargin:'80px'}).observe(clockLabel.closest('.hero-clock'));
document.addEventListener('visibilitychange',syncClock);
updateClock();

collection.addEventListener('click',e=>{const c=e.target.closest('[data-channel]');if(c)selectMedia(c.dataset.channel)});

const contactDialog=document.querySelector('#contact-dialog');
const contactTrigger=document.querySelector('#open-contact');
function closeContact(){flowClose(contactDialog,()=>contactTrigger.focus({preventScroll:true}))}
contactTrigger.addEventListener('click',()=>{presentDialog(contactDialog);flowIn(contactDialog);if(!invalidField)contactStatus.hidden=true;contactDialog.scrollTop=0;
 if(!matchMedia('(pointer:coarse)').matches)(invalidField||contactDialog.querySelector('input')).focus();enterContact()});
document.querySelector('#close-contact').addEventListener('click',closeContact);
contactDialog.addEventListener('cancel',e=>{e.preventDefault();closeContact()});
contactDialog.addEventListener('click',e=>{if(e.target===contactDialog){const r=contactDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeContact()}});
const contactForm=document.querySelector('#contact-form');
const contactStatus=document.querySelector('#contact-status');
const {name:nameField,email:emailField,message:messageField}=contactForm.elements;
let invalidField=null;
contactForm.noValidate=true;
function fieldError(field){
 if(field===nameField&&!field.value.trim())return 'Add your name so I know who’s writing.';
 if(field===emailField&&!field.validity.valid)return 'Enter an email address I can reply to.';
 if(field===messageField&&!field.value.trim())return 'Write a message before continuing.';
 return '';
}
function clearContactError(){
 invalidField?.removeAttribute('aria-invalid');
 invalidField?.removeAttribute('aria-describedby');
 invalidField=null;
 contactStatus.hidden=true;
}
contactForm.addEventListener('input',event=>{
 if(!invalidField||(event.target===invalidField&&!fieldError(invalidField)))clearContactError();
});
contactForm.addEventListener('submit',event=>{
 event.preventDefault();
 clearContactError();
 invalidField=[nameField,emailField,messageField].find(fieldError);
 if(invalidField){
  invalidField.setAttribute('aria-invalid','true');
  invalidField.setAttribute('aria-describedby',contactStatus.id);
  invalidField.closest('.contact-field').append(contactStatus);
  contactStatus.textContent=fieldError(invalidField);
  contactStatus.hidden=false;
  invalidField.focus();
  return;
 }
 const name=nameField.value.trim(),email=emailField.value.trim(),message=messageField.value.trim();
 contactForm.append(contactStatus);
 const subject='Portfolio message from '+name,body=message+'\n\n'+name+'\n'+email;
 location.href='mailto:leolunedesign@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 contactStatus.hidden=false;contactStatus.textContent='Your email app should open with a draft. Send it there. If nothing opens, use my email address below.';
});

const queueImages=previewObserver(null,'150px 150px');
const mediaDialog=document.createElement('dialog');mediaDialog.className='media-viewer';mediaDialog.setAttribute('aria-label','Video player');mediaDialog.innerHTML=`<div class="media-view-bar"><span>LEO LUNE / MEDIA</span><button class="media-view-close" aria-label="Close video player">Close ${controlIcon('close')}</button></div><div id="media-screen" class="media-screen"></div><div id="media-context"></div>`;document.body.append(mediaDialog);function closeMedia(updateHistory=true){const closeRevision=navigationRevision;const frame=mediaDialog.querySelector('iframe');if(frame)frame.style.pointerEvents='none';flowClose(mediaDialog,()=>{queueImages.disconnect();
 mediaDialog.querySelector('#media-screen').replaceChildren();
 mediaDialog.querySelector('#media-context').replaceChildren();
 const owner=mediaDialog.dataset.owner;
 const trigger=dialog.open && active?.animationId===owner
  ? surface.querySelector('.project-animation')
  : document.querySelector(`[data-channel="${owner}"]`);
 trigger?.focus({preventScroll:true});
 if(updateHistory&&closeRevision===navigationRevision&&location.hash===`#${owner}`)returnToCollection()})}mediaDialog.querySelector('.media-view-close').addEventListener('click',closeMedia);mediaDialog.addEventListener('cancel',e=>{e.preventDefault();closeMedia()});mediaDialog.addEventListener('click',e=>{const v=e.target.closest('button[data-video]');if(v)selectMedia(v.dataset.owner,Number(v.dataset.video));if(e.target===mediaDialog){const r=mediaDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeMedia()}});

// Restore shared project links after all viewers are ready.
const initial=byId.get(location.hash.slice(1));
render(initial?.category);
if(initial)openLinkedProject(initial);
function openLinkedProject(p){
 if(isListing(p)){
  searchInput.value='';render('Web');
  collection.querySelector(`[data-listing="${p.id}"]`).scrollIntoView({block:'center',behavior:'instant'});
  returnToCollection();
  return;
 }
 if(selectedCategory!==p.category||!currentResults.includes(p)){
  searchInput.value='';render(p.category);
 }
 const trigger=collection.querySelector('[data-project="'+p.id+'"],[data-channel="'+p.id+'"]');
 const bounds=trigger?.getBoundingClientRect();
 if(bounds&&(bounds.bottom<=filterNav.offsetHeight||bounds.top>=innerHeight))trigger.scrollIntoView({block:'center',behavior:'instant'});
 if(p.category==='Artwork')openImage(0,trigger,p);else if(p.category==='Media')selectMedia(p.id);else openProject(p,trigger,false)}
reduced.addEventListener('change',()=>{if(reduced.matches){collection.querySelectorAll('.reveal-pending').forEach(card=>card.classList.remove('reveal-pending'));document.getAnimations().forEach(animation=>{try{animation.finish()}catch{animation.cancel()}})}});

collection.addEventListener('focusin',e=>{const card=e.target.closest('.item,.media-project-card');
 if(card){
  card.classList.remove('reveal-pending');
  card.getAnimations().filter(a=>a.id==='collection-entry').forEach(a=>a.finish());
 }});

function enterContact(){
 if(reduced.matches)return;
 contactDialog.querySelectorAll('.contact-top,h2,.contact-intro,#contact-form,.contact-direct').forEach((node,index)=>{
  node.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:motion.enter,delay:45+index*28,easing:motion.ease,fill:'backwards'});
 });
}
function enterHero(){
 if(reduced.matches||location.hash||scrollY>100)return;
 document.querySelectorAll('.hero-logo,.socials,.hero h1,.hero-contact,.hero-clock').forEach((node,index)=>{
  node.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:motion.morph,delay:index*40,easing:motion.ease,fill:'backwards'});
 });
}
enterHero();
