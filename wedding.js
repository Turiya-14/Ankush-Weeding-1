const mr={
groom:'अंकुश',bride:'आकांक्षा',paper:'शुभविवाहाचे निमंत्रण',flip:'पत्रिका उलटवा',slide:'खाली सरकवा',
invite:'दोन्ही कुटुंबांच्या वतीने आपणांस शुभविवाहाचे सस्नेह निमंत्रण.',son:'ज्येष्ठ चिरंजीव',daughter:'ज्येष्ठ कन्या',
groomFamily:'सौ. मंगल व श्री. बाळासाहेब सजन कासार',groomPlace:'शेवगेदारणा',brideFamily:'सौ. वैशाली व श्री. संजय नामदेव होळकर',bridePlace:'लासलगांव',bothFamilies:'समस्त कासार आणि होळकर परिवार',
auspicious:'मंगलमय सुरुवात',touch:'तारीख पाहण्यासाठी दिव्याला स्पर्श करा',lit:'मंगल सोहळ्याची सुरुवात',next:'आयुष्याचे नवे पर्व',unfolding:'आपली गोष्ट इथून सुरू होते',big:'सोहळ्यासाठी उरले',days:'दिवस',numbers:'१० · १२ · २०२६',remember:'आठवणीत राहील असा दिवस',calendar:'दिनदर्शिकेत जतन करा',
bond:'दोन कुटुंबे · आयुष्यभराचे नाते',programme:'अविस्मरणीय विवाह सोहळा',celebrate:'प्रेमाचा, आनंदाचा आणि एकत्र येण्याचा दिवस.',date:'१० डिसेंबर २०२६',dayNum:'१०',month:'डिसेंबर २०२६',weekday:'गुरुवार',
mehndi:'मेंदी समारंभ',mehndiNote:'आप्तांच्या सहवासात खुलणारी मेंदीची नक्षी.',haldi:'हळद समारंभ',haldiNote:'हळदीचा रंग, हशा आणि घरच्यांचे आशीर्वाद.',mehndiVenue:'सौभाग्यनगर हाऊस, कासाब्लांका, अष्टपद फेज ५, लाम रोड, देवळाली कॅम्प',wedding:'शुभविवाह',together:'आयुष्याच्या नव्या प्रवासाची सुरुवात तुमच्या सोबतीने करूया.',weddingTime:'दुपारी १२:३६ वा.',haldiDate:'बुधवार, ९ डिसेंबर २०२६',haldiTime:'सायंकाळी ७:०० वा.',venueName:'उपासना लॉन्स',
closing:'आनंदात सहभागी व्हा',closingCopy:'आमच्या नव्या प्रवासाच्या सुरुवातीला आपली उपस्थिती आणि आपले आशीर्वाद आमच्यासाठी मोलाचे आहेत.',love:'◆ स्नेहपूर्वक',venue:'विवाहस्थळ',venueAddress:'छत्रपती संभाजीनगर–नाशिक हायवे, पिंपळस (रामाचे), ता. निफाड.',hosts:'समस्त कासार परिवार',rsvp:'उपस्थिती कळवा',rsvpNote:'धन्यवाद! हा आनंद आपल्यासोबत साजरा करण्यास आम्ही उत्सुक आहोत.',mapCta:'Google Maps वर पाहा',patrikaCaption:'तुमच्या आशीर्वादांसह, आमच्या नव्या वाटेवर',galleryKicker:'अंकुश आणि आकांक्षा',galleryTitle:'आमचे काही क्षण',galleryHint:'छायाचित्र मोठे करून पाहण्यासाठी त्यावर स्पर्श करा.',photoClose:'बंद करा',photoPrev:'मागील',photoNext:'पुढील',again:'मुखपृष्ठावर जा'
};
const root=document.documentElement, $=s=>document.querySelector(s), fields=[...document.querySelectorAll('[data-t]')], en=fields.map(el=>el.textContent);
const hero=$('#hero'), cover=$('#cover'), story=$('#story'), flip=$('#flip'), diya=$('#diya'), panel=$('#datePanel'), music=$('#music');
const alts={lake:'अंकुश आणि आकांक्षा तलावाकाठी',patrika:'हिरवळीच्या वाटेवर अंकुश आणि आकांक्षा',close:'एकमेकांच्या मिठीत अंकुश आणि आकांक्षा',walk:'चालताना एकमेकांकडे पाहणारे अंकुश आणि आकांक्षा',green:'हिरवळीच्या पार्श्वभूमीवर अंकुश आणि आकांक्षा',celebrate:'फुलांच्या वर्षावात अंकुश आणि आकांक्षा'};
const altFields=[...document.querySelectorAll('[data-alt]')], originalAlts=altFields.map(el=>el.alt);
let lang='en', opened=false, timer;
const track=$('#wedding-track');
function refresh(){
 const translated=lang==='mr';
 fields.forEach((el,i)=>{el.textContent=translated?(mr[el.dataset.t]??en[i]):en[i]});
 altFields.forEach((el,i)=>el.alt=translated?(alts[el.dataset.alt]??originalAlts[i]):originalAlts[i]);
 if(!panel.hidden) diya.querySelector('[data-t=touch]').textContent=translated?mr.lit:'Let the celebration begin';
 const days=Math.ceil((Date.parse('2026-12-10T12:36:00+05:30')-Date.now())/86400000);
 $('#countdown').hidden=days<=0;
 $('#days').textContent=new Intl.NumberFormat(translated?'mr-IN-u-nu-deva':'en-IN').format(Math.max(0,days));
 root.lang=lang;document.title=translated?'अंकुश आणि आकांक्षा · विवाह निमंत्रण':'Ankush & Akanksha · Wedding Invitation';
 document.querySelectorAll('[data-lang]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.lang===lang));
 setMusicLabel();
}
document.querySelectorAll('[data-lang]').forEach(x=>x.addEventListener('click',()=>{lang=x.dataset.lang;refresh()}));
refresh();
function openCard(){
 if(opened)return;opened=true;
 root.classList.add('opening');
 flip.disabled=true;
 clearTimeout(timer);
 timer=setTimeout(()=>{
   cover.hidden=true;root.classList.remove('opening','locked');root.classList.add('opened');
   hero.inert=false;story.hidden=false;hero.querySelector('h1').focus({preventScroll:true});
 },matchMedia('(prefers-reduced-motion:reduce)').matches?10:1250);
}
flip.addEventListener('click',openCard);
let x0=0,y0=0;
cover.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
cover.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(Math.abs(t.clientX-x0)>54&&Math.abs(t.clientX-x0)>Math.abs(t.clientY-y0))openCard()},{passive:true});
$('#slide').addEventListener('click',()=>$('#families').focus({preventScroll:true}));
diya.addEventListener('click',()=>{
 panel.hidden=!panel.hidden;diya.classList.toggle('lit',!panel.hidden);
 diya.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden)throwPetals();refresh();
});
let startOnGesture=true;
function setMusicLabel(){
 const playing=!track.paused&&!track.ended;
 music.setAttribute('aria-pressed',String(playing));
 music.setAttribute('aria-label',lang==='mr'?(playing?'संगीत बंद करा':'संगीत सुरू करा'):(playing?'Turn music off':'Turn music on'));
}
function playWeddingTrack(){
 if(track.ended)track.currentTime=0;
 void track.play().then(()=>{startOnGesture=false;setMusicLabel();},()=>{setMusicLabel();});
}
for(const event of ['play','pause','ended','error'])track.addEventListener(event,setMusicLabel);
music.addEventListener('click',()=>{
 startOnGesture=false;
 if(track.paused||track.ended)playWeddingTrack();
 else track.pause();
});
document.addEventListener('click',event=>{
 if(startOnGesture&&!music.contains(event.target))playWeddingTrack();
},true);
playWeddingTrack();
$('#restart').addEventListener('click',()=>{
 opened=false;
 cover.hidden=false;flip.disabled=false;hero.inert=true;story.hidden=true;
 panel.hidden=true;diya.classList.remove('lit');diya.setAttribute('aria-expanded','false');refresh();
 root.classList.remove('opened');root.classList.add('locked');window.scrollTo({top:0,behavior:'instant'});flip.focus({preventScroll:true});
});

let clearPetals;
function throwPetals(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const layer=$('.petals'), space=diya.clientWidth;
 clearTimeout(clearPetals);layer.replaceChildren();
 const colors=['#f0a630','#efbc4c','#b44560','#dc7256','#f4c886','#a93452'];
 const flowers=document.createDocumentFragment();
 for(let i=0;i<28;i++){
  const side=i%2===0?-1:1, spread=(.12+Math.random()*.43)*space;
  const petal=document.createElement('i');
  petal.style.cssText=`--x:${side*spread}px;--lift:${-95-Math.random()*98}px;--fall:${Math.random()*120+12}px;--spin:${side*(95+Math.random()*370)}deg;--wait:${Math.round(Math.random()*180)}ms;--life:${1050+Math.round(Math.random()*610)}ms;--petal:${colors[i%colors.length]};--size:${8+Math.random()*8}px`;
  flowers.append(petal);
 }
 layer.append(flowers);
 clearPetals=window.setTimeout(()=>layer.replaceChildren(),1950);
}

const photoDialog=$('#photo-dialog'), photoImage=photoDialog.querySelector('img'), photoLinks=[...document.querySelectorAll('.photo-grid a')];
let photoIndex=0;
function showPhoto(i){
 photoIndex=(i+photoLinks.length)%photoLinks.length;
 const a=photoLinks[photoIndex];photoImage.src=a.href;photoImage.alt=a.querySelector('img').alt;
 photoDialog.querySelector('.photo-count').textContent=(photoIndex+1)+' / '+photoLinks.length;
}
photoLinks.forEach((a,i)=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!photoDialog.showModal)return;
 e.preventDefault();showPhoto(i);photoDialog.showModal();
}));
$('.photo-close').addEventListener('click',()=>photoDialog.close());
$('#photo-prev').addEventListener('click',()=>showPhoto(photoIndex-1));
$('#photo-next').addEventListener('click',()=>showPhoto(photoIndex+1));
photoDialog.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showPhoto(photoIndex+(e.key==='ArrowRight'?1:-1));}
});

window.addEventListener('pageshow',event=>{if(event.persisted) {lang='en';refresh();}});
