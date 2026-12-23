const $=q=>document.querySelector(q), all=q=>document.querySelectorAll(q)
const units=[
 {name:'Flamengo',path:'flamengo.html',airbnb:null},
 {name:'Leme 1',path:'leme-1.html',airbnb:null},
 {name:'Leme 2',path:'leme-2.html',airbnb:null},
 {name:'Visconde de Mauá',path:'visconde-de-maua.html',airbnb:null}
]
const id=Number($('main').dataset.id),unit=units[id]
const house=id===3
const photos=house?
 [2,1,0,3,9,8,4,5,10,11,6,7,12,14,13].map(n=>'fotos/m'+Math.floor(n/4)+'-'+n%4+'.webp'):
 ['stay'+id,'room'+2*id,'room'+(2*id+1),...Array.from({length:12},(_,i)=>'fotos/apt'+id+'-'+i)].map(p=>p+'.webp')
const strings={
pt:['Hospedagens','Conheça sua anfitriã','Apartamento','Ampliar foto','Imagens ilustrativas criadas com IA. As fotos reais ainda não estão disponíveis.','A hospedagem','Hóspedes, quartos, camas e banheiros','A capacidade e a distribuição dos cômodos ainda serão confirmadas.','Comodidades','A lista de itens disponíveis será confirmada pela Sally.','Regras da casa','Horários de entrada e saída e regras da estadia a confirmar.','Avaliações','Ainda não há avaliações publicadas nesta página.','Sua reserva','Ver disponibilidade','O link deste anúncio ainda não está disponível.','Outros apartamentos','Voltar ao início','Fechar','Anterior','Próxima','Imagem ilustrativa','O bairro','Sala|Quarto|Sala de jantar|Sala|Quarto|Mesa de café|Quarto|Sala|Cozinha'],
en:['Stays','Meet your host','Apartment','Enlarge photo','Illustrative AI images. Actual photos are not yet available.','The apartment','Guests, bedrooms, beds and bathrooms','Capacity and room layout are awaiting confirmation.','Amenities','Sally will confirm the list of amenities.','House rules','Check-in and check-out times and house rules are pending confirmation.','Reviews','No guest reviews have been published on this page yet.','Your reservation','Check availability','The link to this listing is not yet available.','Other apartments','Back to top','Close','Previous','Next','Illustrative image','The neighbourhood','Living room|Bedroom|Dining room|Living room|Bedroom|Breakfast table|Bedroom|Living room|Kitchen'],
fr:['Hébergements','Faites connaissance avec votre hôte','Appartement','Agrandir la photo','Illustrations créées par IA. Les photos réelles ne sont pas encore disponibles.','Le logement','Voyageurs, chambres, lits et salles de bains','La capacité et la disposition des pièces restent à confirmer.','Équipements','Sally confirmera la liste des équipements.','Règlement intérieur','Les horaires d’arrivée et de départ et les règles du séjour restent à confirmer.','Avis','Aucun avis publié sur cette page pour le moment.','Votre réservation','Voir les disponibilités','Le lien vers cette annonce n’est pas encore disponible.','Autres appartements','Retour en haut','Fermer','Précédente','Suivante','Illustration','Le quartier','Salon|Chambre|Salle à manger|Salon|Chambre|Table du petit déjeuner|Chambre|Salon|Cuisine']
}
const descriptions={
pt:[
['O apartamento da Sally no Flamengo fica na Zona Sul do Rio, em um bairro entre a Baía de Guanabara e as ruas arborizadas do Catete.','Reserve uma manhã para percorrer o Aterro do Flamengo de bicicleta. Pelo caminho, os jardins de Burle Marx se abrem para a baía e o Pão de Açúcar. Para uma pausa à sombra, conheça os jardins do Museu da República, no Catete.'],
['Leme 1 é um dos dois apartamentos da Sally no Leme, bairro que ocupa uma das pontas da praia de Copacabana.','Comece pelo Caminho dos Pescadores, junto à Pedra do Leme. De lá, acompanhe a curva da praia pelo calçadão em direção a Copacabana, com uma parada para água de coco nos quiosques.'],
['Leme 2 é a segunda opção da Sally no Leme, na Zona Sul do Rio. Aqui, a praia divide a paisagem com a mata que cobre o morro do Leme.','Para ver a orla do alto, explore a trilha do Forte Duque de Caxias. O caminho passa pela Mata Atlântica até o mirante. Consulte os horários de visita do forte antes de sair.']],
en:[
['Sally’s Flamengo apartment is in Rio’s South Zone, between Guanabara Bay and the tree-lined streets of Catete.','Cycle through Flamengo Park in the morning. The gardens designed by Burle Marx open onto views of the bay and Sugarloaf Mountain. For a shady break, visit the gardens of the Museum of the Republic in Catete.'],
['Leme 1 is one of Sally’s two apartments in Leme, the neighbourhood at one end of Copacabana Beach.','Start at Caminho dos Pescadores by Pedra do Leme. Follow the curve of the promenade towards Copacabana and stop at a kiosk for fresh coconut water.'],
['Leme 2 is Sally’s second apartment in Leme, in Rio’s South Zone. Here, the beach meets the forested slopes of Morro do Leme.','For a view over the shore, take the trail to Fort Duque de Caxias through the Atlantic Forest. Check the fort’s visiting hours before you set out.']],
fr:[
['L’appartement de Sally à Flamengo se situe dans la zone sud de Rio, entre la baie de Guanabara et les rues arborées de Catete.','Parcourez le parc de Flamengo à vélo le matin. Les jardins de Burle Marx offrent des vues sur la baie et le Pain de Sucre. Pour une pause à l’ombre, visitez les jardins du musée de la République à Catete.'],
['Leme 1 est l’un des deux appartements de Sally à Leme, à une extrémité de la plage de Copacabana.','Partez du Caminho dos Pescadores, au pied de la Pedra do Leme. Suivez la promenade vers Copacabana et arrêtez-vous à un kiosque pour boire une eau de coco.'],
['Leme 2 est le deuxième appartement de Sally à Leme, dans la zone sud de Rio. Ici, la plage côtoie les pentes boisées du Morro do Leme.','Pour admirer le littoral, suivez le sentier du fort Duque de Caxias à travers la forêt atlantique jusqu’au belvédère. Vérifiez les horaires de visite du fort avant de partir.']]
}
const modal=$('dialog')
let current=0,t,rooms
function slide(n){
 current=(n+photos.length)%photos.length
 $('dialog img').src=photos[current]
 $('dialog img').alt=rooms[current]
 $('dialog span').textContent=(current+1)+' / '+photos.length+' · '+rooms[current]
}
function render(lang){
 t=[...strings[lang]]
 const v=tour[lang]
 t[17]=v[2]
 t[4]=house?v[4]:v[11]
 if(house){t[2]=v[0];t[23]=v[1];t[22]=v[3];t[9]=v[12]}
 rooms=house?v[7].split('|'):t[24].split('|').slice(3*id,3*id+3).concat(v[8].split('|'))
 const [intro,area]=house?[v[5],v[6]]:descriptions[lang][id]
 document.documentElement.lang=lang==='pt'?'pt-BR':lang
 $('summary span').textContent=lang.toUpperCase()
 $('details').open=false
 all('details button').forEach(b=>b.setAttribute('aria-pressed',b.lang===lang))
 all('nav a').forEach((a,i)=>a.textContent=t[i])
 $('main').innerHTML=`
 <div class="title"><div><small>${t[2]} · ${house?"Minas Gerais":"Rio de Janeiro, RJ"}</small><h1>${unit.name}</h1></div><a href="index.html#hospedagens">← &nbsp;${t[0]}</a></div>
 <div class="gallery">${photos.slice(0,3).map((src,i)=>`<button aria-label="${t[3]} · ${rooms[i]}"><img src="${src}" alt="${rooms[i]}"></button>`).join('')}</div>
 <div class="caption"><p class="note">${t[4]}</p><button id="grid" aria-expanded="false" aria-controls="thumbs">${v[9]}</button></div>
 <div id="thumbs" hidden>${photos.map((src,i)=>`<button><img loading="lazy" src="${src}" alt=""><span>${rooms[i]}</span></button>`).join('')}</div>
 <div class="layout"><section><h2>${t[5]}</h2><p>${intro}</p>
 <h2>${t[23]}</h2><p>${area}</p>${house?`<figure><img loading="lazy" src="fotos/m3-3.webp" alt="${v[10]}"><figcaption class="note">${v[10]} · ${v[3]}</figcaption></figure>`:''}
 ${[6,8,10,12].map(i=>`<div class="info"><h3>${t[i]}</h3><p>${t[i+1]}</p></div>`).join('')}</section>
 <aside id="reserva"><h2>${t[14]}</h2>
 ${unit.airbnb?`<a class="cta" target="_blank" rel="noopener" href="${unit.airbnb}">${t[15]}</a>`:`<button class="cta" disabled>${t[15]}</button><p>${t[16]}</p>`}</aside></div>
 <div class="more"><small>${t[17]}</small>${units.filter(u=>u!==unit).map(u=>`<a href="${u.path}">${u.name} →</a>`).join('')}</div>`
 $('footer').innerHTML=`<a href="index.html">Sally</a><a href="#top">${t[18]} ↑</a>`
 modal.setAttribute('aria-label',unit.name+' · '+t[22])
 modal.innerHTML=`<button class="round" id="close" aria-label="${t[19]}">×</button><img alt=""><div><button class="round prev" aria-label="${t[20]}">←</button><span aria-live="polite"></span><button class="round next" aria-label="${t[21]}">→</button></div><small>${t[22]}</small>`
 $('#grid').onclick=()=>{
  const grid=$('#thumbs')
  grid.hidden=!grid.hidden
  $('#grid').setAttribute('aria-expanded',!grid.hidden)
 }
 for(const selector of ['.gallery button','#thumbs button'])all(selector).forEach((b,i)=>b.onclick=()=>{slide(i);modal.showModal()})
 $('#close').onclick=()=>modal.close()
 $('.prev').onclick=()=>slide(current-1)
 $('.next').onclick=()=>slide(current+1)
}
let x
modal.ontouchstart=e=>x=e.touches[0].clientX
modal.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50)slide(current-Math.sign(dx))}
modal.onclick=e=>{if(e.target===modal)modal.close()}
all('details button').forEach(b=>b.onclick=()=>{render(b.lang);localStorage.setItem('lang',b.lang)})
function menu(open){$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
document.onclick=e=>{if(!e.target.closest('details'))$('details').open=false;menu(!!e.target.closest('#menu')&&!$('nav').classList.contains('open'))}
document.onkeydown=e=>{
 if(e.key==='Escape'){menu(false);$('details').open=false}
 if(modal.open&&['ArrowLeft','ArrowRight'].includes(e.key))slide(current+(e.key==='ArrowRight'?1:-1))
}
render(localStorage.getItem('lang')||'pt')
