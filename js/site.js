(function(){
  // People named on this site -> LinkedIn. Names are auto-linked in prose and photo captions.
  var PEOPLE={
    'Derek Pietz':'https://www.linkedin.com/in/derek-pietz-7915062/',
    'Madison Whitt':'https://www.linkedin.com/in/madison-m-whitt/',
    'Gbolabo Odunaiya':'https://www.linkedin.com/in/gbolabo-odunaiya/',
    'Wayne Richter':'https://www.linkedin.com/in/wayne-richter-27309a2/',
    'Russell Williams':'https://www.linkedin.com/in/russellkwilliams/',
    'Alex Garden':'https://www.linkedin.com/in/agarden/',
    'Daniel Hudson':'https://www.linkedin.com/in/daniel-t-hudson/',
    'Peter So':'https://www.linkedin.com/in/petermjso/',
    'Jos Goble':'https://www.linkedin.com/in/jos-goble-1974917/',
    'Fritz Huizenga':'https://www.linkedin.com/in/fritzhuizenga/',
    'Montse Coronel':'https://www.linkedin.com/in/montse-coronel/',
    'Rachel Soukup':'https://www.linkedin.com/in/rdonohoe/',
    'Cory Bowdach':'https://www.linkedin.com/in/cbowdach/',
    'Chris Saito':'https://www.linkedin.com/in/csaito/',
    'Peter Ishiguro':'https://www.linkedin.com/in/peter-ishiguro/',
    'Graham Betchart':'https://www.linkedin.com/in/grahambetchart/',
    'Joshua Van Hoven':'https://www.linkedin.com/in/joshua-van-hoven-366b0914/',
    'Josh Van Hoven':'https://www.linkedin.com/in/joshua-van-hoven-366b0914/',
    'Angela Duckworth':'https://www.linkedin.com/in/angeladuckworth/',
    'Simon Sinek':'https://www.linkedin.com/in/simonsinek/'
  };
  var NAME_RE=new RegExp('('+Object.keys(PEOPLE).map(function(n){return n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|')+')');
  function linkify(text){
    var frag=document.createDocumentFragment();
    if(!text){return frag;}
    text.split(NAME_RE).forEach(function(part,i){
      if(i%2){var a=document.createElement('a');a.href=PEOPLE[part];a.target='_blank';a.rel='noopener';a.textContent=part;frag.appendChild(a);}
      else if(part){frag.appendChild(document.createTextNode(part));}
    });
    return frag;
  }
  function linkifyNode(root){
    var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return (n.parentElement.closest('a,script,style')||!NAME_RE.test(n.nodeValue))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}}),nodes=[],n;
    while((n=walker.nextNode()))nodes.push(n);
    nodes.forEach(function(t){t.parentNode.replaceChild(linkify(t.nodeValue),t);});
  }
  if(Object.keys(PEOPLE).length){document.querySelectorAll('.cell p,.cell .result,.band figcaption,.timeline p,.now p,.products p,.products .award').forEach(linkifyNode);}
  var lb=document.getElementById('lb'),img=document.getElementById('lbImg'),vid=document.getElementById('lbVid'),cap=document.getElementById('lbCap');
  function setCap(text){cap.replaceChildren(linkify(text||''));}
  function open(src,text){vid.style.display='none';vid.pause();img.style.display='';img.src=src;img.alt=text||'';setCap(text);lb.classList.add('open');document.body.style.overflow='hidden';}
  function openVideo(src,text){img.style.display='none';img.src='';vid.style.display='';vid.src=src;vid.muted=false;setCap(text);lb.classList.add('open');document.body.style.overflow='hidden';vid.play().catch(function(){});}
  function close(){lb.classList.remove('open');img.src='';vid.pause();vid.removeAttribute('src');vid.load();document.body.style.overflow='';}
  document.querySelectorAll('.band video').forEach(function(v){
    var f=v.closest('figure');
    f.addEventListener('mouseenter',function(){v.play().catch(function(){})});
    f.addEventListener('mouseleave',function(){v.pause()});
    v.addEventListener('click',function(e){e.stopPropagation();openVideo(v.getAttribute('src'),v.dataset.cap)});
  });
  document.addEventListener('click',function(e){
    var b=e.target.closest('.thumbs button');
    if(b){var f=b.closest('figure'),m=f.querySelector(':scope > img'),mv=f.querySelector(':scope > video.main');
      if(b.dataset.video){ if(!mv){mv=document.createElement('video');mv.className='main';mv.muted=true;mv.loop=true;mv.playsInline=true;f.insertBefore(mv,m);}
        mv.src=b.dataset.video;mv.poster=b.dataset.src;mv.dataset.cap=b.dataset.cap;mv.style.display='';m.style.display='none';mv.play().catch(function(){});
        mv.onclick=function(ev){ev.stopPropagation();openVideo(mv.getAttribute('src'),mv.dataset.cap)};
      } else { if(mv){mv.pause();mv.style.display='none';} m.style.display='';m.src=b.dataset.src;m.dataset.cap=b.dataset.cap;m.alt=b.dataset.cap; }
      f.querySelectorAll('.thumbs button').forEach(function(x){x.setAttribute('aria-current',x===b?'true':'false')});return;}
    var t=e.target;
    if(t.tagName==='IMG'&&t.dataset.cap&&!t.closest('.lb')){open(t.src,t.dataset.cap);return;}
    if(t===lb||t.id==='lbClose'){close();}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&lb.classList.contains('open'))close();});
})();

(function(){
  var n=document.querySelector('.nav'),b=n&&n.querySelector('.menubtn');
  if(!b)return;
  b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus();}});
})();
