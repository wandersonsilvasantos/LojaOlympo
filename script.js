/* CONFIGURAÇÕES: CATALOG controla as coleções; RETAIL_PRICING controla os preços. */
const CATALOG=[{
  name:'OLYMPO COUNTRY',description:'Referências western, liberdade e atitude.',products:[{
    name:'Country 01',description:'Peça demonstrativa',image:''
  }
  , {
    name:'Country 02',description:'Peça demonstrativa',image:''
  }
  , {
    name:'Country 03',description:'Peça demonstrativa',image:''
  }
  ]
}
, {
  name:'OLYMPO BASIC',description:'Essenciais, minimalismo e identidade.',products:[{
    name:'Basic 01',description:'Peça demonstrativa',image:''
  }
  , {
    name:'Basic 02',description:'Peça demonstrativa',image:''
  }
  , {
    name:'Basic 03',description:'Peça demonstrativa',image:''
  }
  ]
}
, {
  name:'COBRA GROUP',description:'Estética marcante e personalidade.',products:[{
    name:'Cobra 01',description:'Peça demonstrativa',image:''
  }
  , {
    name:'Cobra 02',description:'Peça demonstrativa',image:''
  }
  , {
    name:'Cobra 03',description:'Peça demonstrativa',image:''
  }
  ]
}
];
const RETAIL_PRICING= {
  minimumService:20,
  size: {
    small:20,
    medium:30,
    large:40,
    custom:null
  }
  ,
  extraColor:5,
  ink: {
    water:0,
    plastisol:5,
    high:10
  }
  ,
  clientPieceDiscount:.10,
  substrateFactor: {
    shirt:1,
    oversized:1,
    women:1,
    dryfit:1.15,
    crop:1,
    tank:1,
    polo:1.10,
    hoodie:1.15,
    leggings:1.25,
    top:1.20,
    shorts:1.15,
    bermuda:1.10,
    pants:1.15,
    barber:1.20
  }
}
;
const INKS=[{
  id:'water',image:'#',name:"BASE D'ÁGUA",color:'#e7e7e7',description:'Acabamento de toque mais suave, com aparência integrada ao tecido. A cobertura depende da cor da peça, da malha e da formulação.',demo:'Acabamento mais discreto e integrado ao tecido.'
}
, {
  id:'plastisol',image:'#',name:'PLASTISOL',color:'#c9c9c9',description:'Forma uma camada de tinta sobre o tecido, com boa cobertura e aparência mais encorpada. A sensação final depende da deposição e da cura.',demo:'Cobertura mais marcada e acabamento encorpado.'
}
, {
  id:'high',image:'#',name:'ALTO RELEVO',color:'#f0f0f0',description:'Cria volume perceptível na superfície da peça, destacando áreas e detalhes da arte. O resultado depende da matriz e da aplicação.',demo:'Volume e textura elevados sobre a peça.'
}
];
const $=s=>document.querySelector(s),
money=n=>new Intl.NumberFormat('pt-BR', {
  style:'currency',currency:'BRL'
}
).format(n);
function esc(s) {
  return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderCatalog(){const root=$('#catalogCollections');root.innerHTML='';CATALOG.forEach((group,index)=>{const id='collection-'+index,section=document.createElement('section');section.className='collection';section.innerHTML=`<div class="collection-head"><div><h3>${esc(group.name)}</h3><p>${esc(group.description||'Coleção OLYMPO')}</p></div><div class="carousel-actions"><button class="icon-btn" type="button" aria-label="Voltar" data-scroll="-1" data-target="${id}">‹</button><button class="icon-btn" type="button" aria-label="Avançar" data-scroll="1" data-target="${id}">›</button></div></div><div class="product-track" id="${id}">${(group.products||[]).map((p,i)=>`<article class="product-card"><div class="product-visual">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">`:`<img class="shirt-svg image-placeholder" src="#" alt="Imagem do produto ${esc(p.name)} pendente" loading="lazy" onerror="this.hidden=true;this.parentElement.classList.add('image-pending')">`}<span class="product-tag">OLYMPO · ${String(i+1).padStart(2,'0')}</span></div><div class="product-info"><h4>${esc(p.name)}</h4><p>${esc(p.description||group.name)}</p></div></article>`).join('')}</div>`;root.appendChild(section);});}
$('#catalogCollections').addEventListener('click',e=>{const b=e.target.closest('[data-scroll]');if(!b)return;const track=document.getElementById(b.dataset.target);track?.scrollBy({left:Number(b.dataset.scroll)*track.clientWidth*.8,behavior:'smooth'});});
function renderInkCards(){$('#inkCards').innerHTML=INKS.map(i=>`<article class="ink-card"><div class="ink-top"><div class="ink-jar"><div class="jar-lid"></div><div class="jar-body"><div class="jar-label">OLYMPO</div></div></div><div class="ink-swatch" style="--ink-color:${i.color}"></div></div><h3>${i.name}</h3><p>${i.description}</p><div class="application"><img class="ink-example-image" src="${esc(i.image||'#')}" alt="Exemplo visual de aplicação: ${esc(i.name)}" loading="lazy" onerror="this.hidden=true;this.parentElement.classList.add('image-pending')"><small>${i.demo}</small></div></article>`).join('');}
const canvas=$('#mockupCanvas'),ctx=canvas.getContext('2d');let artImage=null,artPos={x:450,y:420},dragging=false,dragStart=null;// Substitua cada '#' pelo caminho da fotografia/mockup correspondente no repositório.
const MOCKUP_IMAGES={shirt:'#',oversized:'#',women:'#',dryfit:'#',crop:'#',tank:'#',polo:'#',hoodie:'#',leggings:'#',top:'#',shorts:'#',bermuda:'#',pants:'#',barber:'#'};
function drawMockup(){
  const kind=$('#substrate').value;
  const imagePath=MOCKUP_IMAGES[kind]||'#';
  ctx.clearRect(0,0,900,900);
  ctx.fillStyle='#171717';
  ctx.fillRect(60,35,780,830);
  ctx.fillStyle='#aaa';
  ctx.textAlign='center';
  ctx.font='bold 22px Arial';
  ctx.fillText('MOCKUP PENDENTE',450,420);
  ctx.font='15px Arial';
  ctx.fillText('Adicione a imagem em MOCKUP_IMAGES no código',450,452);
  if(imagePath && imagePath!=='#'){
    const img=new Image();
    img.onload=()=>{
      ctx.clearRect(0,0,900,900);
      ctx.drawImage(img,60,35,780,830);
      drawArtwork();
    };
    img.onerror=()=>drawArtwork();
    img.src=imagePath;
  }
  drawArtwork();
}
function drawArtwork(){
  if(!artImage)return;
  const kind=$('#substrate').value;
  const scale=Number($('#artScale').value)/100;
  const opacity=Number($('#artOpacity').value)/100;
  const maxW=['leggings','pants','bermuda','shorts'].includes(kind)?230:kind==='top'?250:310;
  const ratio=Math.min(maxW/artImage.width,260/artImage.height)*scale;
  const w=artImage.width*ratio,h=artImage.height*ratio;
  ctx.save();ctx.globalAlpha=opacity;
  ctx.drawImage(artImage,artPos.x-w/2,artPos.y-h/2,w,h);
  ctx.restore();
}
function canvasPoint(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};}canvas.addEventListener('pointerdown',e=>{if(!artImage)return;dragging=true;dragStart=canvasPoint(e);canvas.classList.add('dragging');canvas.setPointerCapture(e.pointerId);});canvas.addEventListener('pointermove',e=>{if(!dragging)return;const p=canvasPoint(e);artPos.x=Math.max(100,Math.min(800,artPos.x+p.x-dragStart.x));artPos.y=Math.max(100,Math.min(800,artPos.y+p.y-dragStart.y));dragStart=p;drawMockup();});['pointerup','pointercancel'].forEach(ev=>canvas.addEventListener(ev,()=>{dragging=false;canvas.classList.remove('dragging');}));
$('#artwork').addEventListener('change',e=>{const f=e.target.files?.[0];if(!f)return;if(f.type!=='image/png'){toast('Envie um arquivo PNG.');e.target.value='';return;}if(f.size>12*1024*1024){toast('O arquivo deve ter até 12 MB.');e.target.value='';return;}const url=URL.createObjectURL(f),im=new Image();im.onload=()=>{artImage=im;artPos={x:450,y:420};drawMockup();URL.revokeObjectURL(url);};im.onerror=()=>toast('Não foi possível abrir essa imagem.');im.src=url;});['substrate','garmentColor'].forEach(id=>$('#'+id).addEventListener('change',drawMockup));$('#artScale').addEventListener('input',e=>{$('#scaleValue').textContent=e.target.value+'%';drawMockup();});$('#artOpacity').addEventListener('input',e=>{$('#opacityValue').textContent=e.target.value+'%';drawMockup();});$('#resetArtwork').addEventListener('click',()=>{artPos={x:450,y:420};$('#artScale').value=100;$('#artOpacity').value=100;$('#scaleValue').textContent='100%';$('#opacityValue').textContent='100%';drawMockup();});$('#downloadMockup').addEventListener('click',()=>{drawMockup();setTimeout(()=>{const a=document.createElement('a');a.download='olympo-mockup.png';a.href=canvas.toDataURL('image/png');a.click();},150);});
function retailEstimate(){const size=$('#printSize').value,colors=Math.max(1,Math.min(12,Math.floor(Number($('#colors').value)||1))),ink=$('#inkType').value,q=Math.max(1,Math.min(100,Math.floor(Number($('#quantityRetail').value)||1))),source=$('#pieceSource').value;let unit=RETAIL_PRICING.size[size];if(unit===null){$('#retailPrice').textContent='Sob consulta';$('#retailUnit').textContent='Sob consulta';$('#retailDisclaimer').textContent='Estampas acima de 29 × 40 cm precisam de avaliação.';return;}unit*=RETAIL_PRICING.substrateFactor[$('#substrate').value]||1;unit+=Math.max(0,colors-1)*RETAIL_PRICING.extraColor+RETAIL_PRICING.ink[ink];if(source==='client')unit=unit*(1-RETAIL_PRICING.clientPieceDiscount);const total=Math.max(RETAIL_PRICING.minimumService,unit*q);unit=total/q;$('#retailPrice').textContent=money(total);$('#retailUnit').textContent=money(unit);$('#retailDisclaimer').textContent=source==='olympo'?'Peça OLYMPO: valor da roupa será acrescentado após confirmação.':'Peça do cliente: desconto sugerido de 10% no serviço; mínimo de R$ 20 por pedido. O substrato pode alterar o valor.';}
['colors','inkType','printSize','pieceSource','quantityRetail','substrate'].forEach(id=>$('#'+id).addEventListener('input',retailEstimate));$('#requestQuote').addEventListener('click',()=>{const f=$('#artwork').files?.[0],msg=`Olá, OLYMPO! Gostaria de consultar a disponibilidade e solicitar um orçamento.\nPeça: ${$('#substrate').selectedOptions[0].text}\nTinta: ${$('#inkType').selectedOptions[0].text}\nTamanho: ${$('#printSize').selectedOptions[0].text}\nCores: ${$('#colors').value}\nQuantidade: ${$('#quantityRetail').value}\nFornecimento: ${$('#pieceSource').selectedOptions[0].text}\nEstimativa do serviço: ${$('#retailPrice').textContent}\nArte: ${f?f.name:'Ainda não anexei a arte'}`;if(navigator.clipboard?.writeText)navigator.clipboard.writeText(msg).then(()=>toast('Resumo copiado. Envie pelo canal de atendimento da OLYMPO.')).catch(()=>toast('Não foi possível copiar o resumo.'));else toast('Resumo preparado.');});
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),3500);}renderCatalog();renderInkCards();drawMockup();retailEstimate();window.addEventListener('scroll',()=>{const el=$('.ink-parallax');if(el){const r=$('#tintas').getBoundingClientRect();el.style.setProperty('--parallax',`${Math.max(-35,Math.min(35,-r.top*.08))}px`);}},{passive:true});