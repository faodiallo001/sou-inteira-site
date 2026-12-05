const products=[
  {id:'crop',type:'crop',name:'Crop Manga Longa',price:149.9,badge:'3 CORES',images:{'Off-white':'assets/products/crop-offwhite.png','Preto':'assets/products/crop-black.png','Rosa':'assets/products/crop-pink.png'}},
  {id:'tee',type:'tee',name:'T-shirt Clássica',price:119.9,badge:'3 CORES',images:{'Off-white':'assets/products/tee-offwhite.png','Preto':'assets/products/tee-black.png','Rosa':'assets/products/tee-pink.png'}},
  {id:'hoodie',type:'hoodie',name:'Hoodie sem Cordões',price:249.9,badge:'SEM CORDÕES',images:{'Off-white':'assets/products/hoodie-offwhite.png','Preto':'assets/products/hoodie-black.png','Rosa':'assets/products/hoodie-pink.png'}}
];
const phrases=[
  {id:'money',label:'Meu dinheiro. Minha liberdade.',display:'MEU DINHEIRO.<br>MINHA LIBERDADE.'},
  {id:'ela',label:'Ela terminou. A vida dela, não.',display:'ELA TERMINOU.<br>A VIDA DELA, NÃO.'},
  {id:'esposa',label:'Sua esposa não é sua empregada.',display:'SUA ESPOSA<br>NÃO É SUA<br>EMPREGADA.'}
];
const colors=['Off-white','Preto','Rosa'];
let cart=JSON.parse(localStorage.getItem('inteira-cart')||'[]');
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const grid=document.querySelector('#product-grid');

function renderProducts(filter='all'){
  grid.innerHTML=products.filter(p=>filter==='all'||p.type===filter).map(p=>`
    <article class="product" data-color="Off-white" data-phrase="money">
      <div class="product-image">
        <div class="product-viewport"><img src="${p.images['Off-white']}" alt="${p.name} off-white — frente e verso"><span class="back-slogan">${phrases[0].display}</span></div>
        <span class="badge">${p.badge}</span>
        <button class="photo-nav prev" type="button" aria-label="Cor anterior">‹</button><button class="photo-nav next" type="button" aria-label="Próxima cor">›</button>
        <span class="photo-count">1 / 3</span>
      </div>
      <div class="product-body">
        <div class="product-title"><h3>${p.name}</h3><span class="price">${money(p.price)}</span></div>
        <p class="option-label">Escolha a frase</p>
        <div class="phrase-buttons" aria-label="Escolha a frase">${phrases.map((x,i)=>`<button class="phrase-choice ${i===0?'active':''}" type="button" data-phrase="${x.id}">${x.label}</button>`).join('')}</div>
        <p class="view-label">Off-white · frente e verso</p>
        <div class="color-buttons" aria-label="Escolha a cor">
          <button class="color-choice active" type="button" data-color="Off-white"><span class="dot off"></span>Off-white</button>
          <button class="color-choice" type="button" data-color="Preto"><span class="dot black"></span>Preto</button>
          <button class="color-choice" type="button" data-color="Rosa"><span class="dot pink"></span>Rosa</button>
        </div>
        <div class="options"><select class="size" aria-label="Tamanho"><option>P</option><option selected>M</option><option>G</option></select></div>
        <p class="verified-meta">Novo · 0 compras verificadas</p><button class="add" data-id="${p.id}">Adicionar à sacola</button>
      </div>
    </article>`).join('');
}
function setColor(card,color){
  const p=products.find(x=>x.id===card.querySelector('.add').dataset.id),index=colors.indexOf(color),img=card.querySelector('.product-viewport img');
  card.dataset.color=color;img.src=p.images[color];img.alt=`${p.name} ${color.toLowerCase()} — frente e verso`;
  card.querySelector('.photo-count').textContent=`${index+1} / 3`;card.querySelector('.view-label').textContent=`${color} · frente e verso`;
  card.querySelectorAll('.color-choice').forEach(b=>b.classList.toggle('active',b.dataset.color===color));
}
function setPhrase(card,id){
  const phrase=phrases.find(x=>x.id===id);card.dataset.phrase=id;card.querySelector('.back-slogan').innerHTML=phrase.display;
  card.querySelectorAll('.phrase-choice').forEach(b=>b.classList.toggle('active',b.dataset.phrase===id));
}
function save(){localStorage.setItem('inteira-cart',JSON.stringify(cart));renderCart()}
function add(id,card){
  const p=products.find(x=>x.id===id),color=card.dataset.color,size=card.querySelector('.size').value,phrase=phrases.find(x=>x.id===card.dataset.phrase),key=`${id}-${phrase.id}-${color}-${size}`,found=cart.find(x=>x.key===key);
  found?found.qty++:cart.push({...p,key,color,size,phrase:phrase.label,img:p.images[color],qty:1});save();toast('Adicionado à sacola');
}
function renderCart(){
  const box=document.querySelector('#cart-items'),empty=document.querySelector('#cart-empty');
  box.innerHTML=cart.map(i=>`<div class="cart-row"><div class="mini-viewport"><img src="${i.img}" alt="${i.name} ${i.color}"></div><div><h3>${i.name}</h3><p>${i.phrase}</p><p>${i.color} · ${i.size}</p><div class="qty"><button data-action="minus" data-key="${i.key}">−</button><span>${i.qty}</span><button data-action="plus" data-key="${i.key}">+</button><button class="remove" data-action="remove" data-key="${i.key}">Remover</button></div></div><strong>${money(i.price*i.qty)}</strong></div>`).join('');
  empty.hidden=cart.length>0;document.querySelector('.cart-footer').hidden=cart.length===0;document.querySelector('#cart-count').textContent=cart.reduce((a,i)=>a+i.qty,0);document.querySelector('#cart-total').textContent=money(cart.reduce((a,i)=>a+i.price*i.qty,0));
}
function openCart(){document.querySelector('.cart').classList.add('open');document.querySelector('.drawer-backdrop').hidden=false;document.body.classList.add('lock')}
function closeCart(){document.querySelector('.cart').classList.remove('open');document.querySelector('.drawer-backdrop').hidden=true;document.body.classList.remove('lock')}
function toast(text){const e=document.querySelector('#toast');e.textContent=text;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1800)}
renderProducts();renderCart();document.querySelector('#year').textContent=new Date().getFullYear();
grid.addEventListener('click',e=>{const card=e.target.closest('.product');if(!card)return;const color=e.target.closest('.color-choice'),phrase=e.target.closest('.phrase-choice');if(color)setColor(card,color.dataset.color);if(phrase)setPhrase(card,phrase.dataset.phrase);if(e.target.closest('.prev'))setColor(card,colors[(colors.indexOf(card.dataset.color)+2)%3]);if(e.target.closest('.next'))setColor(card,colors[(colors.indexOf(card.dataset.color)+1)%3]);if(e.target.matches('.add'))add(e.target.dataset.id,card)});
document.querySelector('.filters').onclick=e=>{if(!e.target.dataset.filter)return;document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');renderProducts(e.target.dataset.filter)};
document.querySelector('.cart-button').onclick=openCart;document.querySelector('.close-cart').onclick=closeCart;document.querySelector('.drawer-backdrop').onclick=closeCart;document.querySelector('.close-link').onclick=closeCart;
document.querySelector('#cart-items').onclick=e=>{const key=e.target.dataset.key,action=e.target.dataset.action;if(!key)return;const i=cart.findIndex(x=>x.key===key);if(action==='plus')cart[i].qty++;if(action==='minus')cart[i].qty--;if(action==='remove'||cart[i]?.qty===0)cart.splice(i,1);save()};
document.querySelector('#checkout').onclick=()=>{document.querySelector('#checkout-note').textContent='O pagamento ainda não está ativo. Estamos preparando o checkout seguro.';toast('Checkout em preparação')};
const menuBtn=document.querySelector('.menu-button'),nav=document.querySelector('.topbar nav');menuBtn.onclick=()=>nav.classList.toggle('open');nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
document.querySelector('#contact-form').onsubmit=e=>{e.preventDefault();document.querySelector('#contact-status').textContent='Mensagem preparada. O envio será ativado antes do lançamento.';toast('Contato em preparação')};

// Visual review prototype. Reviews stay only on the current page until the backend is connected.
const reviewForm=document.querySelector('#review-form');
if(reviewForm){
  const ratingInput=reviewForm.elements.rating;
  const stars=[...reviewForm.querySelectorAll('.star-picker button')];
  const photoInput=document.querySelector('#review-photo');
  const photoPreview=document.querySelector('#review-photo-preview');
  let reviewPhoto='';
  let demoRatings=[];

  const paintStars=value=>stars.forEach(star=>star.classList.toggle('active',Number(star.dataset.rating)<=value));
  stars.forEach(star=>star.onclick=()=>{ratingInput.value=star.dataset.rating;paintStars(Number(star.dataset.rating))});

  const clearPhoto=()=>{reviewPhoto='';photoInput.value='';photoPreview.innerHTML='';photoPreview.hidden=true};
  photoInput.onchange=()=>{
    const file=photoInput.files[0];
    if(!file)return clearPhoto();
    if(file.size>5*1024*1024){toast('A imagem deve ter no máximo 5 MB');return clearPhoto()}
    const reader=new FileReader();
    reader.onload=()=>{
      reviewPhoto=reader.result;
      photoPreview.innerHTML='';
      const img=document.createElement('img');img.src=reviewPhoto;img.alt='Prévia da foto da avaliação';
      const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','Remover foto');remove.onclick=clearPhoto;
      photoPreview.append(img,remove);photoPreview.hidden=false;
    };
    reader.readAsDataURL(file);
  };

  reviewForm.onsubmit=e=>{
    e.preventDefault();
    const rating=Number(ratingInput.value);
    if(!rating){toast('Escolha de 1 a 5 estrelas');stars[0].focus();return}
    const card=document.createElement('article');card.className='review-card';
    const head=document.createElement('div');head.className='review-card-head';
    const identity=document.createElement('div');
    const name=document.createElement('h3');name.textContent=reviewForm.elements.reviewer.value.trim();
    const product=document.createElement('p');product.className='review-product';product.textContent=reviewForm.elements.product.value;
    identity.append(name,product);
    const score=document.createElement('span');score.className='stars';score.textContent='★'.repeat(rating)+'☆'.repeat(5-rating);score.setAttribute('aria-label',rating+' estrelas de 5');
    head.append(identity,score);
    const comment=document.createElement('p');comment.textContent=reviewForm.elements.review.value.trim();
    card.append(head,comment);
    if(reviewPhoto){const img=document.createElement('img');img.src=reviewPhoto;img.alt='Foto adicionada por '+name.textContent;card.append(img)}
    const badge=document.createElement('span');badge.className='review-demo-badge';badge.textContent='PRÉVIA — NÃO SALVO';card.append(badge);
    document.querySelector('#review-list').prepend(card);
    document.querySelector('#review-empty').hidden=true;
    demoRatings.push(rating);
    document.querySelector('#review-count').textContent=demoRatings.length;
    document.querySelector('#review-average').textContent=(demoRatings.reduce((sum,n)=>sum+n,0)/demoRatings.length).toFixed(1).replace('.',',');
    reviewForm.reset();ratingInput.value='';paintStars(0);clearPhoto();
    document.querySelector('#review-form-status').textContent='Avaliação exibida nesta página. O backend será conectado depois para salvá-la.';
    toast('Avaliação adicionada à prévia');
  };
}
