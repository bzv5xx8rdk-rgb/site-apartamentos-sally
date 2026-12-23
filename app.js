const copy={
pt:['Hospedagens','Conheça sua anfitriã','Entre o mar<em>e a serra</em>','Conhecer as hospedagens','Apartamentos com imagens ilustrativas de IA. Fotos da casa com arrumação virtual por IA.',null,'Voltar ao início','Ampliar imagem','Anterior','Próxima','Pausar','Reproduzir','Fechar','Apartamento','Casa','Entre os jardins do Aterro e a Baía de Guanabara, descubra o Flamengo a pé ou de bicicleta.','O primeiro dos dois apartamentos no Leme. Comece o dia com uma caminhada pela areia até o encontro com Copacabana.','Outra opção no Leme, no mesmo bairro da Pedra do Leme e dos caminhos pela mata até o Forte Duque de Caxias.','Na Serra da Mantiqueira, do lado mineiro da divisa com o Rio de Janeiro, entre trilhas, rios e cachoeiras.','Sala com poltronas de madeira e vista para as árvores','Sala clara com detalhes azuis e o mar ao fundo','Quarto em tons de terracota com venezianas de madeira','Varanda coberta com vista para a mata','Imagem ilustrativa'],
en:['Stays','Meet your host','Between the sea<em>and the mountains</em>','Explore our stays','AI illustrations for the apartments. House photos virtually staged with AI.',null,'Back to top','Enlarge image','Previous','Next','Pause','Play','Close','Apartment','House','Explore Flamengo on foot or by bike between the gardens of Flamengo Park and Guanabara Bay.','The first of two apartments in Leme. Start the day with a walk along the sand towards Copacabana.','A second option in Leme, home to Pedra do Leme and the forest trail to Duque de Caxias Fort.','In the Mantiqueira mountains, on the Minas Gerais side of the border with Rio de Janeiro, amid trails, rivers and waterfalls.','Living room with wooden armchairs overlooking trees','Bright living room with blue accents overlooking the sea','Terracotta bedroom with wooden shutters','Covered veranda overlooking the forest','Illustrative image'],
fr:['Hébergements','Faites connaissance avec votre hôte','Entre mer<em>et montagne</em>','Découvrir les hébergements','Illustrations par IA pour les appartements. Photos de la maison mises en scène par IA.',null,'Retour en haut','Agrandir','Précédente','Suivante','Pause','Lecture','Fermer','Appartement','Maison','Découvrez Flamengo à pied ou à vélo, entre les jardins du parc de Flamengo et la baie de Guanabara.','Le premier des deux appartements du Leme. Commencez la journée par une promenade sur le sable en direction de Copacabana.','Une deuxième adresse dans le quartier du Leme, connu pour la Pedra do Leme et le sentier forestier menant au fort Duque de Caxias.','Dans la Serra da Mantiqueira, côté Minas Gerais, à la frontière avec Rio de Janeiro, entre sentiers, rivières et cascades.','Salon avec fauteuils en bois donnant sur les arbres','Salon clair aux accents bleus avec vue sur la mer','Chambre aux tons terre cuite avec volets en bois','Terrasse couverte donnant sur la forêt','Image illustrative']}
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s)
const names=['Flamengo','Leme 1','Leme 2','Visconde de Mauá'], locations=['Rio de Janeiro, RJ','Visconde de Mauá, MG']
let t,index=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,timer
function show(i){
index=(i+2)%2
all('picture').forEach((el,k)=>el.classList.toggle('on',index===k))
$('.location span').textContent=locations[index]
$('#count').textContent='0'+(index+1)
$('.line').style.setProperty('--pos',(index+1)*50+'%')
clearTimeout(timer)
if(playing)timer=setTimeout(()=>show(index+1),9500)
}
function playback(){
$('#pause').setAttribute('aria-label',t[playing?10:11])
$('#pause path').setAttribute('d',playing?'M7 4v12m6-12v12':'M6 4v12l9-6Z')
all('picture img').forEach(x=>x.style.animationPlayState=playing?'running':'paused')
show(index)
}
$('#pause').onclick=()=>{playing=!playing;playback()}
$('.prev').onclick=()=>show(index-1)
$('.next').onclick=()=>show(index+1)
let start
$('#home').ontouchstart=e=>start=e.touches[0].clientX
$('#home').ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>60)show(index-Math.sign(dx))}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.remove('wait')}))
function language(lang){
t=copy[lang]
const bio=hostBio[lang]
$('#sally h2').textContent=bio.title
$('#sally blockquote').textContent=bio.quote
$('#sally .story').replaceChildren(...bio.paragraphs.map(text=>{
 const p=document.createElement('p')
 p.textContent=text
 return p
}))
if(hostPortrait){
 const portrait=$('#sally img') || document.createElement('img')
 portrait.alt=bio.alt
 if(!portrait.hasAttribute('src')){
  portrait.width=1122
  portrait.height=1402
  portrait.loading='lazy'
  portrait.src=hostPortrait
  $('.host-layout').prepend(portrait)
 }
}
document.documentElement.lang=lang==='pt'?'pt-BR':lang
all('[data-t]').forEach(x=>x.innerHTML=t[x.dataset.t])
document.title='Sally • '+$('h1').innerText.replace('\n',' ')
$('summary span').textContent=lang.toUpperCase()
all('details button').forEach(b=>b.setAttribute('aria-pressed',b.lang===lang))
$('details').open=false
$('.prev').setAttribute('aria-label',t[8])
$('.next').setAttribute('aria-label',t[9])
$('#close').setAttribute('aria-label',t[12])
$('#list').innerHTML=names.map((name,i)=>`<article class="wait"><button aria-label="${t[7]} · ${name}"><img loading="lazy" src="stay${i}.webp" alt="${t[19+i]}"><span>+</span></button><div><small>${i===3?t[14]+' · Minas Gerais':t[13]+' · Rio de Janeiro'}</small><h3>${name}</h3><p>${t[15+i]}</p></div></article>`).join('')
all('article').forEach((a,i)=>{
observer.observe(a)
{
const link=document.createElement('a')
link.className='visit'
link.href=['flamengo','leme-1','leme-2','visconde-de-maua'][i]+'.html'
link.textContent=i===3?{pt:"Conhecer a casa →",en:"Explore the house →",fr:"Découvrir la maison →"}[lang]:{pt:'Conhecer o apartamento',en:'Explore the apartment',fr:'Découvrir l’appartement'}[lang]+'  →'
a.querySelector('div').append(link)
}
a.querySelector('button').onclick=()=>{
$('dialog img').src='stay'+i+'.webp'
$('dialog img').alt=t[19+i]
$('dialog div').textContent=names[i]+' · '+(i===3?{pt:'Foto tratada com IA',en:'AI-edited photo',fr:'Photo retouchée par IA'}[lang]:t[23])
$('dialog').showModal()
}
})
playback()
}
$('#close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close()}
all('details button').forEach(b=>b.onclick=()=>{language(b.lang);localStorage.setItem('lang',b.lang)})
function menu(open){$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
document.onclick=e=>{if(!e.target.closest('details'))$('details').open=false;menu(!!e.target.closest('#menu')&&!$('nav').classList.contains('open'))}
document.onkeydown=e=>{if(e.key==='Escape'){menu(false);$('details').open=false}}
language(localStorage.getItem('lang')||'pt')
