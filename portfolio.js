const gridFirst = document.getElementById('grid-first');
const gridSecond = document.getElementById('grid-second');
const dialog = document.getElementById('project-dialog');
const media = document.getElementById('project-media');
const title = document.getElementById('project-title');
const description = document.getElementById('project-description');
const software = document.getElementById('project-software');
const toolsByProject = [
  'Blender / DaVinci Resolve\n/ Illustrator',
  'After Effects / Illustrator\n/ Blender / DaVinci Resolve',
  'Blender\n/ Photoshop',
  'Photoshop / InDesign\n/ Illustrator',
  'Blender\n/ DaVinci Resolve',
  'Photoshop / Blender\n/ ComfyUI / Illustrator',
  'Blender / DaVinci Resolve\n/ ComfyUI / Photoshop',
  'Blender\n/ DaVinci Resolve',
  'After Effects / Photoshop\n/ Illustrator / InDesign'
];
const labels = ['WOOD AND VOLUME','RAVAGE','POCHETTE DVD','COULOIR 53','GÉNÉRIQUE LAYLOW','BIC BROSSE','TARANTINO','PLAY TIME','STAY HOUSE'];
const counts = [9,5,4,5,5,5,6,4,5];
const slugBySource = ['wood-and-volume','generique-laylow','bic-brosse','exposition-tarantino','couloir-53','ravage','pochette-dvd','stay-house','playtime'];
let current = 0, lastTrigger = null, slideIndex = 0, slides = [];

ordreProjets.forEach((sourceIndex,index)=>{
  const project=projets[sourceIndex], button=document.createElement('button');
  button.type='button'; button.setAttribute('aria-label',`Ouvrir le projet ${project.nom}`);
  if(index<8){button.style.left=`${(156+(index%4)*416)/1920*100}%`;button.style.top=`${(192+Math.floor(index/4)*432)/1080*100}%`;}
  else{button.style.left=`${156/1920*100}%`;button.style.top=`${-24/500*100}%`;}
  const img=document.createElement('img'), label=document.createElement('span');
  img.src=`grille/vignette-${String(sourceIndex+1).padStart(2,'0')}.jpg`;img.alt='';img.width=img.height=360;img.loading=index<4?'eager':'lazy';
  label.textContent=`${String(index+1).padStart(2,'0')}  ${labels[index]}`;
  button.append(img,label);button.addEventListener('click',()=>openProject(index,button));
  (index<8?gridFirst:gridSecond).append(button);
});

function showSlide(){
  const item=slides[slideIndex], project=projets[ordreProjets[current]];
  media.replaceChildren();let el;
  if(item.type==='video'){
    el=document.createElement('iframe');el.src=`https://www.youtube.com/embed/${encodeURIComponent(project.video)}`;
    el.title=`Vidéo : ${project.nom}`;el.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';el.allowFullscreen=true;
    media.append(el);
    const link=document.createElement('a');link.href=`https://www.youtube.com/watch?v=${encodeURIComponent(project.video)}`;link.textContent='Regarder sur YouTube';link.target='_blank';link.rel='noopener noreferrer';media.append(link);
  }else{el=document.createElement('img');el.className=item.type==='moodboard'?'moodboard-image':'individual-image';el.src=item.url;el.alt=item.type==='moodboard'?`Montage visuel : ${project.nom}`:`${project.nom} — visuel ${slideIndex+1}`;media.append(el);if(item.type==='moodboard' && ordreProjets[current]===8){const detail=document.createElement('img');detail.className='playtime-moodboard-detail';detail.src='images-moodboards/projet-09/05.jpg';detail.alt='';detail.setAttribute('aria-hidden','true');media.append(detail);}}
}
function renderProject(index){
  current=(index+ordreProjets.length)%ordreProjets.length;
  const sourceIndex=ordreProjets[current], project=projets[sourceIndex];title.textContent=project.nom;
  description.replaceChildren(...descriptionsInDesign[sourceIndex].map(text=>{const p=document.createElement('p');p.textContent=text;return p;}));
  software.textContent=toolsByProject[sourceIndex];
  const suffix=String(sourceIndex+1).padStart(2,'0');
  slides=[];
  if(project.video)slides.push({type:'video'});
  slides.push({type:'moodboard',url:`moodboards/projet-${suffix}.jpg`});
  for(let i=1;i<=counts[sourceIndex];i++)slides.push({type:'image',url:`images-moodboards/projet-${suffix}/${String(i).padStart(2,'0')}.jpg`});
  slideIndex=0;showSlide();
}
function openProject(index,trigger){lastTrigger=trigger;renderProject(index);document.body.classList.add('dialog-open');dialog.showModal();document.getElementById('close-dialog').focus();}
document.getElementById('media-prev').addEventListener('click',()=>{slideIndex=(slideIndex-1+slides.length)%slides.length;showSlide();});
document.getElementById('media-next').addEventListener('click',()=>{slideIndex=(slideIndex+1)%slides.length;showSlide();});
document.getElementById('previous-project').addEventListener('click',()=>renderProject(current-1));
document.getElementById('next-project').addEventListener('click',()=>renderProject(current+1));
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{media.replaceChildren();document.body.classList.remove('dialog-open');lastTrigger?.focus();});
const initial=document.body.dataset.project || new URLSearchParams(location.search).get('projet');
if(initial){const source=slugBySource.indexOf(initial),index=ordreProjets.indexOf(source);if(index>=0)openProject(index,null);}
