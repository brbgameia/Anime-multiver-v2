/* V27: independent endgame challenges. No change to normal progression. */
(()=>{
const rows={
naruto:[
['Pain','Caminho Deva','Seis Caminhos','Chibaku Tensei','Shinra Tensei','Banshō Ten’in','Chibaku Tensei','Receptor negro de Pain','Manto da Akatsuki de Pain'],
['Obito','Máscara laranja','Máscara branca','Jinchūriki do Dez-Caudas','Kamui','Correntes dimensionais','Esferas da verdade','Correntes de Obito','Máscara de Obito'],
['Kabuto','Modo sábio','Modificações corporais','Caverna dos dragões','Hakugeki','Muki Tensei','Corrupção serpentina','Escamas de Kabuto','Essência do modo sábio de Kabuto'],
['Madara','Edo Tensei','Susanoo perfeito','Jinchūriki do Dez-Caudas','Katon: Gōka Mekkyaku','Susanoo: corte','Limbo','Gunbai de Madara','Manto do Dez-Caudas'],
['Kaguya','Byakugan','Dimensão de lava','Dimensão final','Ossos de cinzas','Amenominaka','Esfera expansiva','Ossos de Kaguya','Manto de Kaguya'],
['Isshiki','Recipiente','Renascimento','Poder máximo','Sukunahikona','Daikokuten','Cubos negros','Receptores de Isshiki','Marca Kāma de Isshiki'],
['Shibai','Manifestação','Ascensão','Divindade','Pressão do Shinjutsu','Tempestade divina','Transcendência','DNA de Shibai','Essência do Shinjutsu'] ],
db:[
['Freeza','Primeira forma','Forma final','Golden Freeza','Death Beam','Death Ball','Imperial Death Beam','Armadura de Freeza','Essência de Golden Freeza'],
['Cell','Imperfeito','Perfeito','Superperfeito','Absorção','Kamehameha','Kamehameha solar','Núcleo de Cell','Carapaça de Cell'],
['Majin Boo','Majin Boo','Super Boo','Kid Boo','Raio de doce','Grito dimensional','Planet Burst','Essência Majin','Fragmento regenerativo de Boo'],
['Broly','Base','Ikari','Super Saiyajin Full Power','Eraser Cannon','Gigantic Charge','Gigantic Roar','Colar de Broly','Ki lendário de Broly'],
['Beerus','Desperto','Deus da destruição','Hakai máximo','Esfera de energia','Hakai','Esfera da destruição','Colar de Beerus','Energia da destruição'],
['Whis','Anjo','Instinto superior','Manipulação temporal','Golpe do bastão','Esquiva angelical','Retrocesso temporal','Bastão Divino de Whis','Halo angelical de Whis'],
['Zeno','Presença real','Julgamento','Apagamento','Pressão cósmica','Julgamento universal','Apagamento universal','Botão de Apagamento de Zeno','Essência de apagamento de Zeno']],
bleach:[
['Grimmjow','Arrancar','Pantera','Pantera: máximo','Cero','Desgarrón','Gran Rey Cero','Pantera de Grimmjow','Máscara de Grimmjow'],
['Ulquiorra','Arrancar','Murciélago','Segunda Etapa','Cero','Luz de la Luna','Lanza del Relámpago','Murciélago de Ulquiorra','Essência da Segunda Etapa'],
['Barragan','Rei','Arrogante','Respira','Gran Caída','Respira','Envelhecimento absoluto','Machado de Barragan','Coroa de Barragan'],
['Yamamoto','Capitão','Shikai','Bankai','Ryūjin Jakka','Jōkaku Enjō','Zanka no Tachi','Ryūjin Jakka','Haori de Yamamoto'],
['Ichibe','Monge','Ichimonji','Shirafude Ichimonji','Palma celestial','Tinta negra','Reescrita do nome','Ichimonji','Manto de Ichibe'],
['Aizen','Capitão','Hōgyoku','Transcendência','Kyōka Suigetsu','Hadō 90','Fragor','Kyōka Suigetsu','Hōgyoku de Aizen'],
['Yhwach','Imperador','The Almighty','Rei das Almas','Sankt Altar','The Almighty','Auswählen','The Almighty de Yhwach','Poder do Rei das Almas']],
op:[
['Saturn','Forma humana','Gyūki','Gyūki: regeneração','Olhar paralisante','Patas venenosas','Regeneração abissal','Veneno de Saturn','Bengala de Saturn'],
['Mars','Forma humana','Itsumade','Itsumade: voo total','Golpe de Haki','Chamas de Itsumade','Mergulho incendiário','Pluma de Itsumade','Essência de Mars'],
['Warcury','Forma humana','Hōki','Hōki: investida','Haki do rei','Rugido de Hōki','Investida colossal','Presa de Warcury','Haki de Warcury'],
['Ju Peter','Forma humana','Sandworm','Sandworm: devorador','Golpe de Haki','Sucção do verme','Devorar a terra','Presa de Ju Peter','Essência de Sandworm'],
['Nusjuro','Espadachim','Bakotsu','Bakotsu: corte gelado','Corte de Shodai Kitetsu','Galope congelante','Corte glacial','Shodai Kitetsu (Nusjuro)','Essência de Bakotsu'],
['Garling','Cavaleiro','Espadachim','Julgamento de God Valley','Corte de cavaleiro','Haki de Garling','Julgamento supremo','Espada de Garling','Manto de Garling'],
['Imu','Soberano oculto','Manifestação sombria','Manifestação abissal','Flecha sombria','Dominação abissal','Julgamento do trono','Poder sombrio de Imu','Arma sombria de Imu']],
jjk:[
['Mahito','Maldição','Transfiguração','Corpo espiritual final','Transfiguração ociosa','Polimorfismo da alma','Domínio de Mahito','Essência da alma de Mahito','Núcleo transfigurado de Mahito'],
['Jogo','Maldição vulcânica','Domínio','Meteoro máximo','Chama vulcânica','Caixão da Montanha de Ferro','Meteoro máximo','Núcleo vulcânico de Jogo','Brasa de Jogo'],
['Toji','Assassino','Arsenal','Restrição celestial máxima','Corte furtivo','Lança invertida','Corrente de mil milhas','Lança Invertida do Céu','Corrente de Mil Milhas'],
['Mahoraga','Invocação','Adaptação','Adaptação avançada','Espada de extermínio','Adaptação defensiva','Corte adaptado','Espada de Extermínio','Roda de Mahoraga'],
['Kenjaku','Suguru Geto','Manipulação de maldições','Domínio','Espíritos amaldiçoados','Uzumaki','Útero Profuso','Núcleo de Uzumaki','Registro de barreiras de Kenjaku'],
['Gojo','Venda','Seis Olhos','Ilimitado máximo','Azul','Vermelho','Roxo','Venda de Gojo','Essência do Ilimitado'],
['Sukuna','Recipiente Yuji','Recipiente Megumi','Forma Heian','Desmantelar','Dez Sombras','Corte que divide o mundo','Kamutoke de Sukuna','Essência do Santuário Malevolente']],
hxh:[
['Hisoka','Mágico','Bungee Gum','Combate extremo','Cartas','Bungee Gum','Textura surpresa','Cartas de Hisoka','Bungee Gum de Hisoka'],
['Chrollo','Líder','Skill Hunter','Bookmark','Indoor Fish','Skill Hunter','Sun and Moon','Livro Skill Hunter','Marca Sun and Moon'],
['Youpi','Guarda real','Metamorfose','Fúria','Golpe quimera','Metamorfose','Explosão de fúria','Carapaça de Youpi','Aura de fúria de Youpi'],
['Shaiapouf','Guarda real','Escamas','Beelzebub','Escamas hipnóticas','Beelzebub','Divisão celular','Asa de Pouf','Escamas hipnóticas de Pouf'],
['Neferpitou','Guarda real','Terpsichora','Pós-morte','Garras','Terpsichora','Nen pós-morte','Garra de Pitou','Marionete de Pitou'],
['Netero','Mestre','Bodhisattva','Mão zero','Primeira mão','99 mãos','Mão zero','Rosário de Netero','Bodhisattva de Netero'],
['Meruem','Rei','Evolução','Rei pós-Rosa','Golpe do rei','Síntese de aura','Aura pós-Rosa','Núcleo de Meruem','Essência evolutiva de Meruem']],
ds:[
['Gyutaro','Lua superior','Foices','Veneno máximo','Foices de sangue','Círculos de sangue','Tempestade venenosa','Foices de Gyutaro','Veneno de Gyutaro'],
['Gyokko','Vasos','Monstros aquáticos','Forma verdadeira','Peixes venenosos','Prisão de água','Toque do peixe','Vaso de Gyokko','Escamas de Gyokko'],
['Hantengu','Medo','Clones','Zohakuten','Clones emocionais','Relâmpago','Dragões de madeira','Tambor de Zohakuten','Essência emocional de Hantengu'],
['Akaza','Lua superior','Bússola','Annihilation Type','Air Type','Compass Needle','Blue Silver Chaotic Afterglow','Bússola de Akaza','Essência marcial de Akaza'],
['Doma','Lua superior','Gelo','Bodhisattva de gelo','Leques congelantes','Clones de gelo','Bodhisattva de gelo','Leques de Doma','Cristal de gelo de Doma'],
['Kokushibo','Lua superior','Respiração da lua','Forma monstruosa','Lua crescente','Corte lunar','Lua catastrófica','Kyokokukamusari','Essência lunar de Kokushibo'],
['Muzan','Forma humana','Forma de combate','Regeneração extrema','Chicotes','Ondas de choque','Regeneração primordial','Sangue primordial de Muzan','Núcleo regenerativo de Muzan']],
jojo:[
['Kars','Homem do Pilar','Lâminas de luz','Forma de vida suprema','Lâminas ósseas','Modo luz','Evolução suprema','Lâmina de Kars','Essência da forma suprema'],
['DIO','Vampiro','The World','Sangue Joestar','Facas','The World','Parada temporal','Facas de DIO','Essência de The World'],
['Yoshikage Kira','Killer Queen','Sheer Heart Attack','Bites the Dust','Primeira bomba','Sheer Heart Attack','Bites the Dust','Núcleo Killer Queen','Broche de Kira'],
['Diavolo','King Crimson','Epitaph','Tempo apagado','Previsão','King Crimson','Apagar tempo','Essência King Crimson','Epitaph de Diavolo'],
['Pucci','Whitesnake','C-Moon','Made in Heaven','Discos','Gravidade invertida','Aceleração temporal','Disco de Whitesnake','Essência Made in Heaven'],
['Funny Valentine','D4C','Dimensões','Love Train','D4C','Travessia dimensional','Love Train','Bandeira de Valentine','Essência Love Train'],
['Tooru','Wonder of U','Calamidade','Calamidade extrema','Perseguição','Fluxo de calamidade','Calamidade inevitável','Essência Wonder of U','Fragmento da calamidade'] ]};
const levels=[150,300,450,600,750,900,1000], data={}, items={};
const slots27={"naruto":["wa","wa","ac","wa","wa","wc","cc"],"db":["ac","ca","cc","cc","cc","wc","cc"],"bleach":["wa","wc","wa","wa","wa","wc","cc"],"op":["cw","cc","wc","wc","wc","wa","cw"],"jjk":["cc","cc","ww","wc","cc","ac","wc"],"hxh":["wc","cc","ac","cc","wc","cc","cc"],"ds":["wc","ca","cc","cc","wc","wc","cc"],"jojo":["wc","wc","cc","cc","cc","cc","cc"]}, slotNames27={w:'weapon',a:'armor',c:'charm'};
const slotLabels27={weapon:'Arma',armor:'Armadura',charm:'Acessório'};
// JoJo's collectible Stands and non-weapon drops always use the accessory slot.
// Only the actual weapons in the current JoJo catalogue are weapon-slot items.
const jojoWeapons27=new Set(['Lâmina de Kars','Facas de DIO']);
function supremeSlot27(w,i,j,name){
 if(w==='jojo')return jojoWeapons27.has(name)?'weapon':'charm';
 if(w==='op'&&/akuma no mi|(?:^|\s)fruta(?:\s|$)/i.test(name))return 'charm';
 return slotNames27[slots27[w][i][j]];
}
rarityColors.Infinity='#bf87ff'; if(!RARITIES.includes('Infinity'))RARITIES.push('Infinity');
for(const [w,list] of Object.entries(rows))list.forEach((r,i)=>{
 const l=levels[i],id=w+'_'+l,inf=l===1000,base=inf?400:Math.round(l*.13+12), b=data[id]={id,w,l,name:r[0],forms:r.slice(1,4),attacks:r.slice(4,7),drops:[]};
 for(let j=0;j<2;j++){
  const k='sup27_'+id+'_'+j, name=r[7+j],slot=supremeSlot27(w,i,j,name);
  const attack=r[4+(j?2:1)],effect=/retrocesso|temporal|tempo|gravidade/i.test(attack)?'time':/regenera/i.test(attack)?'heal':/veneno/i.test(attack)?'poison':/chama|fogo|meteoro/i.test(attack)?'burn':/paralis|hipn|domina/i.test(attack)?'stun':'none';
  const skill={name:name+' — '+attack,kind:slot==='weapon'?'physical':'magic',cost:inf?75:35+i*4,power:inf?1800:Math.round(l*1.3),cd:inf?7:4,effect,source:w,desc:'Técnica exclusiva de '+b.name+'; exige o espólio equipado.'};
  const x=ITEMS[k]={name,world:w,rank:inf?6:5,rarity:inf?'Infinity':'Mítico',slot,dmg:slot==='weapon'?base:0,mag:slot==='charm'?base:0,def:slot==='armor'?base:0,res:slot==='armor'?Math.ceil(base*.7):0,effect:slot==='weapon'?'pierce':'none',sources:[b.name+' · Supremo Nv. '+l],min:l,desc:'Exclusivo de '+b.name+'. '+skill.name+'.',sup27:id,skill,rate:inf?(j?.035:.08):(j?.12:.25)};items[k]=x;b.drops.push(k);
 }
});
// Imu's exact fruit/weapon names are not asserted; the artifact is a game adaptation.
const imu=items.sup27_op_1000_0;imu.desc='Adaptação do poder sombrio de Imu; não afirma um nome oficial de fruta.';
const z=items.sup27_db_1000_0;z.skill.name='Apagamento universal de Zeno';z.skill.power=2400;z.skill.effect='none';z.skill.desc='Ataque especial massivo; exige o Botão de Apagamento equipado.';z.desc=z.skill.desc;
const wh=items.sup27_db_900_0;wh.skill.name='Retrocesso temporal de Whis';wh.skill.effect='time';wh.skill.kind='magic';wh.desc='Arma equipável. Concede Retrocesso temporal (interrompe uma ação).';
const oldInit=initPlayer;initPlayer=function(){oldInit();if(p){p.supreme27??={};for(const [slot,k] of Object.entries(p.equip||{})){let x=items[k];if(x&&x.slot!==slot){delete p.equip[slot];if(!p.equip[x.slot])p.equip[x.slot]=k;}}}};
function setPhase(e,phase){let b=data[e.sup27];e.phase27=phase;e.mechanic=b.attacks[phase-1];e.atk=Math.round(e.baseAtk27*[1,1.18,1.42][phase-1]);e.def=Math.round(e.baseDef27*[1,1.1,1.25][phase-1]);e.en=100;e.burn=e.poison=e.bleed=0;e.stunImmune=2;}
window.supremeAdvance27=function(e){if(!e.sup27||e.phase27>=3)return false;let floor=Math.ceil(e.max*(e.phase27===1?.7:.3));if(e.hp>floor)return false;e.hp=floor;setPhase(e,e.phase27+1);e.phaseTurn27=battle.turn+1;e.intent='heavy';log('FASE '+e.phase27+' — '+data[e.sup27].forms[e.phase27-1]+'! '+e.mechanic+' preparado.');return true};
function attackProfile27(name,phase){let n=norm(name);if(/regener|absorc|absorv|retrocesso|sintese|evolu/.test(n))return 'renew';if(/tempo|temporal|gravidade|intangibilidade|kamui|dimens|hipn|ilusao|paralis|transfigur|domin|calamidade|adapta/.test(n))return 'disrupt';if(/veneno|gelo|sangue|alma|apagamento|hakai|aura|nen|haki|energia|pressao|c[oó]smic/.test(n))return 'drain';if(/chama|fogo|meteoro|cero|kamehameha|explos|raio|relamp|esfera|roj|blast/.test(n))return 'blast';return ['strike','drain','disrupt'][phase-1]}
window.supremeStrike27=function(e,damage,guard){let q=attackProfile27(e.mechanic,e.phase27),scale=guard?.35:1;e.lastAttack27={turn:battle.turn+1,profile:q,name:e.mechanic};if(q==='renew'){let cap=Math.ceil(e.max*[1,.7,.3][e.phase27-1]),n=Math.max(0,Math.min(cap-e.hp,Math.ceil(e.max*.035*scale)));e.hp+=n;if(n)log(e.mechanic+' restaurou '+n+' HP do Supremo.')}else if(q==='disrupt'){let n=Math.max(0,Math.min(p.en,Math.ceil(maxEn()*.08*scale)));p.en-=n;battle.focus=0;log(e.mechanic+' desestabilizou seu foco e drenou '+n+' de energia.')}else if(q==='drain'){let n=Math.min(p.en,Math.ceil(maxEn()*.14*scale));p.en-=n;log(e.mechanic+' drenou '+n+' de energia.')}else if(q==='blast'){let n=Math.ceil(damage*.2*scale);p.hp=Math.max(0,p.hp-n);log(e.mechanic+' causou '+n+' de dano residual.')}else{let n=Math.ceil(damage*.1*scale);p.hp=Math.max(0,p.hp-n);log(e.mechanic+' causou '+n+' de dano de impacto.')}};
const fx27={renew:'<circle cx="60" cy="38" r="20" fill="none" stroke="#9df1a7" stroke-width="4"/><path d="M60 12v52M34 38h52" stroke="#baf8c0" stroke-width="3"/>',disrupt:'<path d="M5 38Q35 0 60 38T115 38M5 38Q35 76 60 38T115 38" fill="none" stroke="#bd92ff" stroke-width="5"/>',drain:'<path d="M100 13L72 38 100 63M72 38H15" stroke="#fa83d9" stroke-width="6" fill="none"/>',blast:'<path d="M60 0L70 24 102 10 91 34 120 38 89 48 104 68 73 56 60 76 47 56 16 68 31 48 0 38 29 34 18 10 50 24Z" fill="#f6a449" stroke="#ffe3a6" stroke-width="3"/>',strike:'<path d="M12 65L103 12 74 65 49 31Z" fill="#eee9ff" stroke="#bbaaff" stroke-width="3"/>'};
const prevIntent=intention;intention=function(b){const e=b.e;if(!e.sup27)return prevIntent(b);if(e.phaseTurn27===b.turn)return 'heavy';const patterns=[['strike','heavy','guard','charge'],['feint','heavy','strike','charge'],['heavy','feint','heavy','charge']];return patterns[e.phase27-1][(b.turn-1)%4]};
window.startSupreme27=function(id){let b=data[id];if(!p||!b||b.w!==p.world||p.level<b.l||battle||p.scene||p.loot.length||p.hp<=0)return say('Nível, dimensão ou estado de aventura incompatível.');let e=enemyData(true);Object.assign(e,{name:b.name,l:b.l,world:b.w,boss:true,canonName:b.name,sup27:id,max:Math.round(240+b.l*13),baseAtk27:Math.round(15+b.l*.95),baseDef27:Math.round(b.l*.22),hp:Math.round(240+b.l*13),energy:b.w==='jjk',logia:false,spiritual:b.w==='bleach',demon:b.w==='ds',eye:false,byak:false});setPhase(e,1);battle={e,turn:1,cd:{},log:[b.name+' — '+b.forms[0]+' apareceu!'],form:false,guard:false,ended:false,focus:0,izanagi:false,last:-1,repeat:0};e.intent=intention(battle);tab='battle';render()};
const oldLoot=lootTable;lootTable=function(e){if(!e.sup27)return oldLoot(e);let b=data[e.sup27];return b.drops.filter(k=>Math.random()<items[k].rate)};
window.supremeWin27=function(e){p.supreme27??={};p.supreme27[e.sup27]=(p.supreme27[e.sup27]||0)+1;p.history.push('Derrotou o Supremo '+e.name+' (Nv. '+e.l+').');p.potions+=2};
const priorUse=useItem;useItem=function(k){let x=items[k];if(!x)return priorUse(k);if(!p||battle||!itemCount(k))return;if(p.level<x.min||p.origin!==x.world)return say('Exige nível '+x.min+' e origem '+W[x.world].name+'.');if(x.world==='jjk'&&has('heaven')&&x.skill.kind==='magic')return say('Restrição celestial incompatível.');if(p.skills.length>=120&&!p.skills.some(s=>s.supItem27===k))return say('Biblioteca de técnicas cheia.');p.equip[x.slot]=k;if(!p.skills.some(s=>s.supItem27===k))p.skills.push({...x.skill,supItem27:k});save();render();say(x.name+' equipado. Técnica disponível na aba Habilidades.')};
const oldCost=costOf;costOf=function(s){if(s?.supItem27&&!Object.values(p.equip).includes(s.supItem27))return maxEn()+1;return oldCost(s)};
const oldSell=sellPrice11;sellPrice11=function(k){return items[k]?Math.round(items[k].min*(items[k].rank===6?5:1.2)):oldSell(k)};
const oldSkill=skillCard;skillCard=function(s){return oldSkill(s)+(s.supItem27&&!Object.values(p.equip).includes(s.supItem27)?'<small class="muted">Equipe o espólio correspondente para usar.</small>':'')};
const oldSource=sourceLabel08;sourceLabel08=function(x){return x.sup27?x.sources[0]:oldSource(x)};
function supUI(){return `<h2>Bosses supremos</h2><p>Desafios independentes de ${esc(W[p.world].name)}. Três fases obrigatórias; não alteram o limite de nível. Recompensas exclusivas, sem venda na loja.</p><div class="skillgrid">${levels.map(l=>{let b=data[p.world+'_'+l],wins=p.supreme27?.[b.id]||0;return `<div class="card sup27-card ${l===1000?'inf27':''}"><small>NV. ${l} · ${l===1000?'INFINITY':'MÍTICO'}</small><h3>${esc(b.name)}</h3><p>${b.forms.map(esc).join(' → ')}</p><small>Vitórias: ${wins}</small>${b.drops.map(k=>`<div class="gear-row11">${itemIcon11(k)}<div>${esc(items[k].name)}<br><small>${slotLabels27[items[k].slot]} · ${Math.round(items[k].rate*1000)/10}% por vitória</small></div></div>`).join('')}${btn(p.level<l?'Bloqueado até Nv. '+l:'Desafiar',`startSupreme27('${b.id}')`,p.level<l||!!battle||!!p.scene||!!p.loot.length||p.hp<=0,true)}</div>`}).join('')}</div>`}
const oldRender=render;render=function(){oldRender();if(!p)return;document.querySelector('.tabs')?.insertAdjacentHTML('beforeend',`<button class="${tab==='supreme27'?'active':''}" onclick="go('supreme27')">Supremos</button>`);if(tab==='supreme27'&&$('content'))$('content').innerHTML=supUI();document.querySelectorAll('#content .card').forEach(c=>{if(c.querySelector('small')?.textContent.includes('Infinity'))c.classList.add('inf27')})};
const oldBattle=battleUI;battleUI=function(){let h=oldBattle();if(!battle?.e.sup27)return h;let e=battle.e,b=data[e.sup27];let fx=e.lastAttack27?.turn===battle.turn?`<div class="sup27-fx"><svg viewBox="0 0 120 76" aria-hidden="true">${fx27[e.lastAttack27.profile]}</svg><small>${esc(e.lastAttack27.name)}</small></div>`:'';return `<div class="card sup27-phase ${e.l===1000?'inf27':''}"><b>SUPREMO · FASE ${e.phase27}/3 — ${esc(b.forms[e.phase27-1])}</b><p>Golpe especial: ${esc(e.mechanic)}</p><small>Fases não podem ser puladas.</small>${fx}</div>`+h};
const oldResolve=resolveEnemy15;resolveEnemy15=function(e){if(!e.sup27)return oldResolve(e);let b=data[e.sup27],key=e.sup27+'_'+e.phase27,src=window.SUP_ART27?.[key];if(!src)return {src:null,html:visual15Blank(e.name,'Ilustração indisponível · '+b.forms[e.phase27-1]),status:'Arte indisponível'};return {src,html:`<div class="sup27-art phase${e.phase27}">${visual15Image(src,e.name+' — '+b.forms[e.phase27-1],key)}</div>`,status:'Ilustração individual V27 · Fase '+e.phase27};};
const oldIcon=itemIcon11;itemIcon11=function(k){if(!items[k])return oldIcon(k);let src=window.SUP_ICON27?.[k]||iconSrc14(k);return `<img class="item-icon11 icon14 ${items[k].rank===6?'inf27':''}" src="${src}" alt="${esc(items[k].name)}" draggable="false">`};
let css=document.createElement('style');css.textContent=`.sup27-fx{display:flex;align-items:center;gap:10px;color:#e5cbff}.sup27-fx svg{width:65px;height:42px;animation:supAura27 .4s alternate 2}.sup27-card{border-top:2px solid #ff7791}.sup27-phase{margin-bottom:12px;border-left:4px solid #ff7791}.sup27-art{position:relative;display:grid;place-items:center;width:100%;isolation:isolate}.sup27-art img{display:block;width:100%;max-width:100%;max-height:none;object-fit:contain;object-position:center bottom;margin:0 auto 6px}.sup27-art.phase2:before,.sup27-art.phase3:before{content:'';position:absolute;inset:10% 12%;border-radius:50%;z-index:-1;background:radial-gradient(ellipse,#d5a1ff77,transparent 70%);animation:supAura27 2s ease-in-out infinite alternate}.sup27-art.phase3:before{background:radial-gradient(ellipse,#fff1bd99,#b646ff44 50%,transparent 75%);animation-duration:.7s}.inf27{border:2px solid #bb82ff!important;animation:inf27 4s linear infinite}.inf27 h3,.inf27>small{color:#e1aaff;animation:infText27 4s linear infinite}@keyframes infText27{0%,100%{color:#e1aaff}33%{color:#65d5ff}66%{color:#ffd06c}}@keyframes inf27{0%,100%{border-color:#c47cff;box-shadow:0 0 8px #c47cff55}33%{border-color:#65d5ff;box-shadow:0 0 8px #65d5ff55}66%{border-color:#ffd06c;box-shadow:0 0 8px #ffd06c55}}@keyframes supAura27{to{transform:scale(1.15);opacity:.6}}@media(prefers-reduced-motion:reduce){.inf27,.sup27-art:before{animation:none!important}}`;document.head.append(css);
window.AM_SUPREME27={data,items};window.AM_BUILD='V27';window.AM_RELEASE='Supremos-final';render();
})();

/* V30 — restore automatic public AI for base and transformed appearance. */
(()=>{
'use strict';
const VERSION='V30';
const isFruit=()=>p.traits.some(t=>/^fruit[PLZ]$/.test(t));
const isCursedRestricted=()=>has('heaven');
const maxSkills=()=>p.skills.length>=120;
const occupiedEyes=()=>p.implants.filter(z=>z.slot==='eye'&&!z.spent).length;
const uniqueRaceChange={vampire:['jojo','Humano'],demon:['ds','Humano'],human:['ds','Demônio']};
const worldName=k=>W[k]?.name||k;
function itemReason28(k){
 const x=SPECIAL08[k];if(!x)return '';
 if(battle)return 'Somente fora do combate';
 if(p.level<x.min)return 'Exige nível '+x.min;
 if(['ball','corpse'].includes(x.action))return 'Use a aba Relíquias';
 if(x.action==='key')return 'Item de coleção / utilidade passiva';
 if(x.action==='ocular'&&(occupiedEyes()>=2||p.coins<30))return 'Exige espaço ocular e 30 moedas';
 if(x.action==='fruit'&&isFruit())return 'Já possui uma Akuma no Mi';
 if(x.action==='finger'&&(isCursedRestricted()||(p.relic08?.fingers||0)>=20))return 'Exige receptáculo sem restrição celestial e menos de 20 dedos';
 if(x.action==='biju'&&(!itemCount('naruto_biju_seal')||p.relic08?.biju))return 'Exige selo de contenção e nenhum fragmento vinculado';
 if(uniqueRaceChange[x.action]){const [w,r]=uniqueRaceChange[x.action];if(p.origin!==w||p.race!==r)return 'Alteração de raça exige '+r+' de '+worldName(w);}
 if(x.action==='requiem'&&(!has('stand')||has('requiem')||p.mentorTasks<2))return 'Exige Stand, duas missões de mentor e nenhuma evolução Requiem';
 if(k==='jojo_aja'&&!has('hamon'))return 'Exige Hamon';
 if(k==='jojo_steelball'&&!has('spin'))return 'Exige Spin';
 if(k==='jojo_rohanbook'&&!has('stand'))return 'Exige Stand';
 if(k==='jojo_discstand'&&has('stand'))return 'Já possui um Stand';
 if(k==='op_rumble'&&!has('fruitZ'))return 'Exige Zoan';
 if(x.world==='jjk'&&isCursedRestricted()&&['teach','energy','finger'].includes(x.action))return 'Restrição celestial impede energia amaldiçoada';
 if(k==='ds_moonblood'&&p.race!=='Demônio')return 'Exige fisiologia demoníaca';
 if(['ds_wisteria_poison','ds_chronicle'].includes(k)&&p.race==='Demônio')return 'Incompatível com fisiologia demoníaca';
 if(['hxh_angel','hxh_analysis','hxh_paladin'].includes(k)&&!itemCount('hxh_book'))return 'Exige Livro de Greed Island';
 if(['jojo_locacaca','jojo_newlocacaca'].includes(k)&&p.coins<20)return 'Exige 20 moedas para a troca equivalente';
 if(x.action==='teach'&&p.skills.some(s=>s.name===String(x.value).split('~')[0]))return 'Técnica já aprendida';
 if(['teach','ocular','fruit','biju','finger','requiem'].includes(x.action)&&maxSkills())return 'Limite de técnicas aprendidas';
 return '';
}
specialReason08=itemReason28;
// Items can teach powers from their source world without changing the character's identity.
const priorGrant28=grant;
grant=function(t){
 priorGrant28(t);
 const w=/^fruit[PLZ]$/.test(t)?'op':t==='stand'||t==='stand2'||t==='requiem'?'jojo':null;
 if(!w||w===p.origin)return;
 for(const [n,req,c,d,e,k] of CANON[w]||[])if(req===t)addSkill(n,c,d,e,k||'magic',w);
};
const priorSharingan28=activeSharingan;
activeSharingan=function(){return priorSharingan28()||p.implants.some(x=>['eye','mangekyo','itachi_eye','shisui_eye','ems_eye','sasuke_eye'].includes(x.kind)&&x.slot==='eye'&&!x.spent)};
function legacyReason28(k){
 if(battle)return 'Somente fora do combate';
 if(k==='fruit'&&isFruit())return 'Já possui uma Akuma no Mi';
 if(k==='arrow'&&has('stand'))return 'Já possui um Stand';
 if(['fruit','arrow','eye','byak'].includes(k)&&maxSkills())return 'Limite de técnicas aprendidas';
 if(['eye','byak'].includes(k)&&(occupiedEyes()>=2||p.coins<12))return 'Exige espaço ocular e 12 moedas';
 if(k==='cell'&&senjuDNA())return 'DNA Senju já integrado / herdado';
 if(k==='cell'&&p.coins<12)return 'Saldo insuficiente: necessita 12 moedas';
 if(k==='arm'&&(p.implants.some(x=>x.slot==='arm')||!itemCount('cell')))return 'Exige células Senju e espaço para braço';
 return '';
}
const priorUse28=useItem;
const legacy28=new Set(['fruit','arrow','eye','byak','cell','arm']);
useItem=function(k){
 if(!p||!ITEMS[k]||!itemCount(k))return;
 let x=ITEMS[k],special=SPECIAL08[k];
 if(x.sup27){
  if(battle)return say('Somente fora do combate');
  if(p.level<x.min)return say('Exige nível '+x.min);
  if(x.world==='jjk'&&isCursedRestricted()&&x.skill.kind==='magic')return say('Restrição celestial impede energia amaldiçoada.');
  if(maxSkills()&&!p.skills.some(s=>s.supItem27===k))return say('Biblioteca de técnicas cheia.');
  p.equip[x.slot]=k;if(!p.skills.some(s=>s.supItem27===k))p.skills.push({...x.skill,supItem27:k});
  save();render();say(x.name+' equipado. Técnica disponível em Habilidades.');return;
 }
 if(legacy28.has(k)){
  const apply=()=>{
   if(!p||!itemCount(k))return;const why=legacyReason28(k);if(why)return say(why);
   if(k==='fruit'){p.traits.push('fruitP');p.fruitChoice='Paramecia misteriosa';grant('fruitP')}
   if(k==='arrow'){p.traits.push('stand');grant('stand')}
   if(k==='eye'||k==='byak'){
    p.coins-=12;p.implants.push({kind:k,slot:'eye',spent:false});
    addSkill(k==='eye'?'Sharingan transplantado: leitura':'Byakugan transplantado: leitura',p.race==='Uchiha'?12:25,0,'shield','magic','naruto','Uso ocular temporário; não concede linhagem.');
   }
   if(k==='cell'){p.coins-=12;p.lineage??={};p.lineage.senjuImplant=true;p.implants.push({kind:'cell',slot:'dna'})}
   if(k==='arm'){take('cell');p.implants.push({kind:'arm',slot:'arm'})}
   take(k);p.history.push('Utilizou '+x.name+'.');save();render();say(x.name+' utilizado.');
  };
  const why=legacyReason28(k);if(why)return say(why);
  if(['fruit','arrow','eye','byak','cell','arm'].includes(k))return modal11('Utilizar '+x.name,k==='fruit'?'Uma Akuma no Mi por personagem.':k==='arrow'?'Um Stand por personagem.':['eye','byak','cell'].includes(k)?'Consome o item e 12 moedas.':'Consome o braço e uma amostra de DNA Senju.',apply);
  return apply();
 }
 if(special){
  const apply=()=>{
   if(!p||!itemCount(k))return;
   let why=itemReason28(k);if(why)return say(why);
   const before=new Set(p.skills);
   // Use the original item effects, with the modern modal already confirmed.
   approved11(()=>prevUse11(k));
   let changed=false;
   if(special.action==='teach'){for(const s of p.skills)if(!before.has(s)&&s.name===String(special.value).split('~')[0]){s.source=x.world;changed=true}}
   if(special.action==='fruit'&&p.fruitChoice===String(special.value).split('~')[1]){grant(String(special.value).split('~')[0]);changed=true}
   if(changed){save();render()}
  };
  const why=itemReason28(k);if(why)return say(why);
  if(['ocular','fruit','finger','biju','vampire','demon','human'].includes(special.action)){
   const detail=special.action==='ocular'?'Custo: 30 moedas e um espaço ocular.':special.action==='fruit'?'Uma Akuma no Mi por personagem.':special.action==='finger'?'Há risco de rejeição.':'O item será consumido e a alteração pode ser permanente.';
   return modal11('Usar '+x.name,detail,apply);
  }
  return apply();
 }
 priorUse28(k);
};
ITEMS.fruit.desc='Fruta misteriosa utilizável por qualquer origem. Uma Akuma no Mi por personagem.';
ITEMS.arrow.desc='Desperta um Stand em qualquer origem que ainda não possua um.';
for(const [k,x] of Object.entries(SPECIAL08)){
 if(x.action==='fruit')x.desc=x.desc.replace(/Somente[^.]*\./gi,'');
 if(['bleach_quincy_cross','bleach_medallion','bleach_spiritglove','bleach_tenshintai','bleach_fullbring_focus'].includes(k))x.desc=x.desc.replace(/(?:Somente|Exige) (?:Quincy|Shinigami|Fullbringer)[^.]*\.?/gi,'');
 if(['ds_wisteria_poison','ds_chronicle'].includes(k))x.desc=x.desc.replace(/Somente caçadores humanos; /i,'');
}
const priorInventory28=inventoryUI;
inventoryUI=function(){
 let h=priorInventory28();
 if(p.origin!=='naruto'&&itemCount('cell')){
  const why=legacyReason28('cell');
  h=h.replace('<small class="muted">Exige origem shinobi</small>',why?'<small class="muted">'+esc(why)+'</small>':'');
  h=h.replace(btn('Integrar DNA Senju · 12 moedas',"useItem('cell')",true),btn('Integrar DNA Senju · 12 moedas',"useItem('cell')",!!why));
 }
 for(const k of ['fruit','arrow','eye','byak','arm']){
  if(!itemCount(k))continue;
  const why=legacyReason28(k),label=k==='fruit'?'Comer fruta':k==='arrow'?'Despertar Stand':k==='eye'||k==='byak'?'Transplantar':'Usar';
  const old=k==='eye'||k==='byak'?'Transplantar':'Usar';
  h=h.replace(btn(old,"useItem('"+k+"')",!!battle),btn(label,"useItem('"+k+"')",!!why)+(why?'<small>'+esc(why)+'</small>':''));
 }
 return h.replace('<h2>Inventário e clínica</h2>','<h2>Inventário e clínica</h2><small class="am28-note">Equipamentos, frutas e técnicas de itens funcionam entre universos. Requisitos biológicos, nível e espaço continuam valendo.</small>');
};
// Cross-world awakening without opening unrelated innate bloodlines.
const priorTraits28=traitsUI;
traitsUI=function(){
 let h=priorTraits28();
 if(p.origin!=='op'&&isFruit()){
  const awake=has('awakening'),why=p.level<80?'Nível 80':p.sp<20?'20 SP':battle?'Fora de combate':'';
  h+='<div class="card"><h3>Akuma no Mi — '+esc(p.fruitChoice||'poder adquirido')+'</h3><p>'+ (awake?'Despertar desbloqueado.':'Despertar · Nv. 80 · 20 SP')+'</p>'+(awake?'':btn('Despertar fruta','awakenFruit28()',!!why)+(why?'<small>'+esc(why)+'</small>':''))+'</div>';
 }
 return h;
};
window.awakenFruit28=function(){if(!p||battle||!isFruit()||has('awakening')||p.level<80||p.sp<20)return;p.sp-=20;p.traits.push('awakening');p.history.push('Despertou sua Akuma no Mi.');save();render();say('Despertar desbloqueado.')};
// Available forms are selected individually, not merely the strongest unlocked one.
const formKinds28={
 susanoo:'armor',baryon:'beastAura',beastmode:'beastAura',beastcloak:'cloak',gate1:'gate',gate5:'gate',gate8:'gate',
 uim:'ki',ui:'ki',ego:'ki',black:'ki',golden:'ki',ssj4:'ki',blue:'ki',god:'ki',form3:'ki',form2:'ki',oozaru:'ape',kaioken:'ki',giant:'giant',absorb:'armor',reactor:'armor',
 segunda:'wings',resurrection:'hollow',vasto:'hollow',vollstandig:'wings',letz:'wings',fullbring:'armor',shikai:'blade',mask:'mask',shunko:'cloak',
 sulong:'beastAura',lunar:'wings',royal:'cloak',awakening:'aura',requiem:'stand',act4:'stand',act3:'stand',act2:'stand',pillar:'armor',goldspin:'aura',
 blood2:'demon',regen2:'demon',breath3:'blade',selfless:'aura',heavenbody:'aura',hatsu2:'aura',postnen:'aura',
 amplification:'aura',maximum:'aura',sixeyes:'aura'
};
const byOrigin28={naruto:'sage',db:'ki',bleach:'blade',op:'aura',jjk:'aura',hxh:'aura',ds:'mark',jojo:'stand'};
function species28(n){const v=norm(n||'');return /seiryu|uo uo|dragao/.test(v)?'dragon':/fenix|phoenix/.test(v)?'phoenix':/pteranodon/.test(v)?'pterosaur':/brachiosaurus/.test(v)?'brachio':/mamute/.test(v)?'mammoth':/leopardo/.test(v)?'leopard':/lobo|makami/.test(v)?'wolf':/girafa/.test(v)?'giraffe':/orochi|hebi/.test(v)?'serpent':/nika|daibutsu|hito hito/.test(v)?'human':'beast'}
function forms28(){
 if(!p)return [];
 const out=[],seen=new Set(),add=(id,name,kind,meta={})=>{if(!seen.has(id)){seen.add(id);out.push({id,name,kind,...meta})}};
 for(const t of W[p.origin].traits){if(!has(t[3]))continue;const kind=t[3]==='form'?byOrigin28[p.origin]:formKinds28[t[3]];if(kind)add(t[3],t[0],kind)}
 if(has('susanoo'))add('susanoo','Susanoo','armor');
 if(p.relic08?.biju)add('biju28','Manto de '+p.relic08.biju,'beastAura');
 if(has('requiem'))add('requiem','Stand Requiem','stand');
 if(has('stand'))add('stand28','Manifestar Stand','stand');
 if(has('fruitZ')){
  const sp=species28(p.fruitChoice);const n=p.fruitChoice||'Zoan';
  add('zoan-hybrid',sp==='dragon'?'Dragão — forma híbrida':n+' — forma híbrida','hybrid',{species:sp});
  if(sp!=='human')add('zoan-full',sp==='dragon'?'Dragão — forma completa':n+' — forma completa','animal',{species:sp});
 }
 if(has('fruitL'))add('logia28',(p.fruitChoice||'Logia')+' — corpo elemental','element');
 if(has('awakening'))add('awakening','Despertar — '+(p.fruitChoice||'Akuma no Mi'),'aura');
 const equipped=ITEMS[p.equip?.charm];
 if(equipped?.sup27&&equipped.world==='jojo'&&/the world|killer queen|king crimson|made in heaven|wonder of u|love train|whitesnake|epitaph/i.test(equipped.name))add('equippedstand28',equipped.name+' — manifestação','stand');
 if(equipped?.sup27==='op_1000'&&p.equip.charm==='sup27_op_1000_0')add('imu28','Manifestação sombria — poder equipado','hollow');
 return out;
}
const normalizeForm28=()=>battle?.form&&forms28().find(f=>f.id===battle.amForm28);
// Art is composed at runtime: the approved raster stays untouched, while original
// armour, limbs, and creature silhouettes inherit the character's palette.
const CW=680,CH=820;
const clamp28=(a,lo,hi)=>Math.max(lo,Math.min(hi,a));
function hash28(s){let h=2166136261;for(let i=0;i<String(s).length;i++){h^=String(s).charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function hex28(v,fallback='#536b93'){let s=String(v||'').replace(/^#/,'');return /^[0-9a-f]{6}$/i.test(s)?'#'+s:fallback}
function rgb28(v){let n=parseInt(hex28(v).slice(1),16);return [n>>16,(n>>8)&255,n&255]}
function mix28(a,b,k=.5){let A=rgb28(a),B=rgb28(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')}
function hue28(v){let [r,g,b]=rgb28(v).map(x=>x/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;if(!d)return 215;return ((max===r?(g-b)/d:max===g?(b-r)/d+2:(r-g)/d+4)*60+360)%360}
function hsl28(h,s,l){h=(h+360)%360;s/=100;l/=100;let a=s*Math.min(l,1-l),f=n=>{let k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4)}
function palette28(player,look,form,sampled){
 const seed=hash28([player.name,player.look,player.clothes12,player.story].join('|'));
 const story=norm(player.story||''),dark=(story.match(/\b(?:deus|divindade|lendari[oa]|invencivel|imortal|suprem[oa]|ancestral|destrui\w*|calamidade|absurd\w*|monstruos[oa]|onipotent\w*|imperador|soberano)\b/g)||[]).length;
 const modest=(story.match(/\b(?:aprendiz|iniciante|novat[oa]|fraco|estudante|comum)\b/g)||[]).length;
 const lore=clamp28(0.43+dark*.14-modest*.13,.12,.92);
 const cloth=hex28(sampled||look.cloth,'#4e6d94'),hair=hex28(look.hairColor,'#283343'),skin=hex28(look.skin,'#c99877'),eye=hex28(look.eyes,'#e9db94');
 let hue=hue28(cloth),main=hsl28(hue,52+(seed%18),54-lore*18),light=mix28(main,'#f4f7ff',.54),shadow=mix28(main,'#0b1021',.62),glow=mix28(main,'#f0fbff',.37),accent=eye;
 if(form.id==='susanoo'){hue=207+((seed%27)-9);main=hsl28(hue,83,71-lore*39);light=hsl28(hue-9,87,85-lore*18);shadow=hsl28(hue+14,79,22-lore*8);glow=hsl28(hue,92,82-lore*13)}
 if(form.kind==='ki'){
  let fixed={form:'#f2cf55',form2:'#f1d567',form3:'#eec653',god:'#ef645c',blue:'#36c5ef',ssj4:'#c63e66',kaioken:'#ef474f',ui:'#b2ccec',uim:'#dce9ff',ego:'#ab5de5',golden:'#dfaf48',black:'#413854'}[form.id];
  if(fixed){main=mix28(fixed,cloth,.14);light=mix28(main,'#ffffff',.62);shadow=mix28(main,'#11152a',.68);glow=mix28(main,'#ecf8ff',.34)}
 }
 if(form.kind==='element'){
  let fr=norm(player.fruitChoice||''),color=/mera|magu/.test(fr)?'#ed6841':/goro/.test(fr)?'#74abff':/hie|yuki/.test(fr)?'#94e9ff':/yami/.test(fr)?'#665184':/pika/.test(fr)?'#efdb62':/suna/.test(fr)?'#d4aa62':/gasu/.test(fr)?'#a6c984':'#acc0db';
  main=mix28(color,cloth,.14);light=mix28(main,'#ffffff',.65);shadow=mix28(main,'#101521',.6);glow=mix28(main,'#eaf7ff',.4)
 }
 return {seed,lore,cloth,hair,skin,eye,main,light,shadow,glow,accent};
}
// V29: actual reference-conditioned generation. No procedural character artwork.
const artCache29=new Map(),loading29=new Map();let job29=null,notice29='',preview29=null,selected29='',previewOwner29=null,previewSource29=null;
const validRaster29=u=>typeof u==='string'&&u.length<22000000&&/^data:image\/(?:png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(u);
const base29=()=>{const a=choosePlayer16();return a?.exact&&validRaster29(a.src)?a.src:null};
let lastSource29=null,lastFingerprint29=null;
async function fingerprint29(src){
 if(lastSource29===src&&lastFingerprint29)return lastFingerprint29;
 let h;
 if(globalThis.crypto?.subtle){let bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(src));h=Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('')}
 else h=hash28(src).toString(16)+'-'+hash28(src.split('').reverse().join('')).toString(16)+'-'+src.length;
 lastSource29=src;lastFingerprint29=h;return h;
}
async function key29(owner,f,src){return 'am29-form-v1:'+JSON.stringify([owner.free22Id||owner.name,await fingerprint29(src),owner.look,owner.clothes12,owner.story,owner.fruitChoice,f.id,f.kind,f.species,f.name])}
async function stored29(owner,f,src){
 if(!src)return null;const key=await key29(owner,f,src);if(artCache29.has(key))return artCache29.get(key);
 if(!loading29.has(key))loading29.set(key,(async()=>{let d=await dbGet14(key);if(d?.version===29&&validRaster29(d.url)){artCache29.set(key,d);return d}artCache29.set(key,null);return null})().finally(()=>loading29.delete(key)));
 return loading29.get(key);
}
function cfg29(){
 if(amOrigin30())return {url:AM_PUBLIC30,automatic:true};
 try{let raw=sessionStorage.getItem('am24-cloud')||localStorage.getItem('am26-cloud-opt-in');if(!raw)return null;let c=JSON.parse(raw),u=new URL(c.url);if(u.protocol==='https:'&&u.hostname.endsWith('.workers.dev')&&!u.username&&!u.password&&!u.port&&u.pathname==='/'&&!u.search&&!u.hash&&typeof c.secret==='string'&&c.secret.length>=24&&c.secret.length<=256)return {url:u.origin,secret:c.secret}}catch{}
 return null;
}
const local29=()=>location.protocol==='http:'&&['127.0.0.1','localhost'].includes(location.hostname)&&location.port==='8765'||location.protocol==='https:'&&location.hostname.endsWith('.ts.net');
function time29(ms){return AbortSignal.timeout(ms)}
async function cloud29(c,route,body){
 let r=await fetch(c.url+(c.automatic?'/api/appearance':'')+route,{method:'POST',headers:{'Content-Type':'application/json',...(c.automatic?{}:{Authorization:'Bearer '+c.secret})},body:JSON.stringify(body),signal:time29(route==='/status'?12000:180000),cache:'no-store',credentials:'omit',redirect:'error'});
 let d;try{d=await r.json()}catch{throw Error('Resposta inválida da IA na nuvem.')}
 if(!r.ok)throw Error(r.status===404?'O servidor integrado ainda não foi atualizado para as transformações.':String(d.error||'Falha da IA (HTTP '+r.status+').').slice(0,350));return d;
}
async function decode29(src){
 const blob=await (await fetch(src)).blob();
 if(typeof createImageBitmap==='function')return createImageBitmap(blob);
 return new Promise((ok,no)=>{let im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(Error('Não foi possível abrir a imagem.'));im.src=src});
}
function chroma29(owner,pal){const t=norm([owner.look,owner.clothes12,owner.fruitChoice,pal.main].join(' '));return /magenta|rosa|fuchsia|fucsia|roxo|purple|violeta|pink|fenix/.test(t)&&!/verde|green/.test(t)?'#00ff00':'#ff00ff'}
async function reference29(src,bg){
 const im=await decode29(src);try{const c=document.createElement('canvas');c.width=c.height=496;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,496,496);
 const scale=Math.min(456/im.width,456/im.height);x.drawImage(im,(496-im.width*scale)/2,(496-im.height*scale)/2,im.width*scale,im.height*scale);
 return c.toDataURL('image/png')}finally{im.close?.()}
}
function brief29(owner,f,pal,bg){
 const rules={
  armor:'An original elaborate protective spiritual avatar or armor manifesting around the SAME character; keep the player clearly visible inside and match identity, not any existing character.',
  stand:'Manifest an original distinct spiritual companion visibly behind the same unchanged player, coherent composition, original visual design, not a replica of an existing game character.',
  hybrid:'A powerful anatomical hybrid of the indicated creature and the original character. Keep the face identity, hair, recognizable body shape and outfit as far as anatomy allows; add creature-specific features, integrated scales, claws, horns or tail only as appropriate. Do not merely add an aura.',
  animal:'Transform entirely into the indicated creature, with no humanoid left over. Translate hair, eye color, distinctive markings, accessories and dominant palette into creature anatomy, scales, fur, mane and silhouette; preserve personality. Full body, head to tail, dramatic coherent pose.',
  ape:'A massive transformed ape with recognizable eyes, hair palette, markings and adapted clothing.',
  ki:'Fully rendered power transformation; alter hair and energy as appropriate to the selected form, retaining exact face, clothes, accessories and original identity. Use an expressive combat pose and painted energy accents.',
  hollow:'An integrated supernatural transformation with an original stylized mask and transformed anatomy appropriate to the named power; keep identity and visual motifs.',
  wings:'A fully illustrated winged transformation with natural integrated wings and the same recognizable character.',
  element:'The same character transformed into the element of the acquired power, with coherent elemental anatomy, original costume motifs and facial identity.',
  beastAura:'A dramatic beast-associated transformed silhouette and coherent luminous mantle with creature motifs, preserve recognizable character.',
  cloak:'A fully illustrated energy mantle following the base character silhouette, preserve clothing, anatomy and face.',
  blade:'A distinct empowered weapon manifestation integrated with the original character pose; keep facial identity and original outfit.',
  gate:'A dramatic empowered martial stance with visible physical and energy changes, retain exact identity.',
  demon:'A visibly altered demonic anatomy and supernatural markings appropriate to the form, retain original identity.',
  giant:'A larger, transformed muscular or colossal version of the original subject, keep the recognizable design.',
  mask:'The same person with a fully rendered original supernatural mask consistent with the transformation.',
  mark:'The same character with visible supernatural marks and altered power state.',
  sage:'A spiritual ascension with original supernatural eyes, markings and transformed energy, based on the same design.',
  aura:'A visibly distinct empowered form, not a mere glow filter; retain face, anatomy and all defining design features.'
 };
 let specific=f.id==='susanoo'?'Enormous original translucent blue spiritual warrior armor with sculpted plates, powerful imposing silhouette and the player visible inside. Blue intensity must use '+pal.main+'; this is aesthetic only.':f.species==='dragon'?(f.kind==='animal'?'Majestic long serpentine eastern-style dragon, coherent anatomy, curling body, detailed overlapping scales, full tail and horns.':'Dragon-human hybrid: coherent draconic horns, scaled skin and claws, powerful original warrior, adapt the actual hair, clothes and face of the reference.'):'';
 let desc='Transformation: '+f.name+'; archetype: '+f.kind+(f.species?'; creature: '+f.species:'')+'. '+rules[f.kind]+' '+specific+' Character appearance (literal visual specification): '+(owner.look||'')+'; outfit: '+(owner.clothes12||'')+'; acquired fruit: '+(owner.fruitChoice||'none')+'.';
 if(desc.length>12000)throw Error('Descrição de aparência excede o limite de 12.000 caracteres. Reduza o texto em Aparência.');
 let prompt='Edit image 0, the exact approved base sprite of an original fictional anime RPG player. Generate ONE brand-new, professionally illustrated full-body game sprite of that SAME individual in the specified transformed form, not a generic substitute. The input reference is authoritative for line art, proportions, face, hair, skin, markings, clothing, colors and style. Avoid reproducing any existing game artwork or stock protagonist. Preserve the original identity; only alter features necessary for this transformation. '+desc+' Visual palette: '+pal.main+' dominant transformation accents, '+pal.light+' highlights, '+pal.shadow+' shadows. Dynamic combat pose, highly detailed coherent anime cel shading, sharp refined ink, dimensional lighting matching the reference, no chibi, no emoji, no geometric cartoon or simple vector. Full body including wings, tails and weapons within ample margins, same type of RPG battle presentation. Use flat pure '+bg+' background, no scenery, no ground, no text, watermark, interface or border. No extra characters except the requested companion or armor manifestation. The body reference is not a costume template. Show the real transformed anatomy, except for forms that explicitly keep the player visible within energy or armor.';
 return {desc,prompt};
}
async function trim29(src,bg){
 if(!validRaster29(src))throw Error('O gerador não retornou uma imagem válida.');
 const im=await decode29(src);try{const c=document.createElement('canvas'),scale=Math.min(1,1024/Math.max(im.width,im.height));c.width=Math.round(im.width*scale);c.height=Math.round(im.height*scale);const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,c.width,c.height);let w=c.width,h=c.height,d=x.getImageData(0,0,w,h),a=d.data,N=w*h;
 let isKey=i=>bg==='#00ff00'?a[i+1]>145&&a[i+1]>Math.max(a[i],a[i+2])+75:a[i]>145&&a[i+2]>145&&Math.min(a[i],a[i+2])>a[i+1]+70;
 let vis=new Uint8Array(N),q=new Int32Array(N),head=0,tail=0;
 const add=j=>{if(j<0||j>=N||vis[j])return;vis[j]=1;if(a[j*4+3]>24&&!isKey(j*4))return;q[tail++]=j};
 for(let i=0;i<w;i++){add(i);add(N-w+i)}for(let i=0;i<h;i++){add(i*w);add(i*w+w-1)}
 while(head<tail){let j=q[head++];a[j*4+3]=0;if(j%w)add(j-1);if(j%w<w-1)add(j+1);add(j-w);add(j+w)}
 let l=w,t=h,r=-1,b=-1,count=0;for(let y=0;y<h;y++)for(let z=0;z<w;z++)if(a[(y*w+z)*4+3]>24){l=Math.min(l,z);r=Math.max(r,z);t=Math.min(t,y);b=Math.max(b,y);count++}
 if(count<400||r-l<30||b-t<30)throw Error('A imagem gerada não contém um personagem utilizável.');
 if(tail<N*.006&&count>N*.98)throw Error('A IA não isolou o personagem do fundo. Gere novamente.');
 x.putImageData(d,0,0);const out=document.createElement('canvas');let margin=8;out.width=r-l+1+margin*2;out.height=b-t+1+margin*2;out.getContext('2d').drawImage(c,l,t,r-l+1,b-t+1,margin,margin,r-l+1,b-t+1);let url=out.toDataURL('image/webp',.94);return validRaster29(url)?url:out.toDataURL('image/png');
 }finally{im.close?.()}
}
async function localGenerate29(ref,prompt,job){
 let info=async n=>(await(await api12('/object_info/'+n,{signal:time29(12000)})).json())[n];
 let [u,c,v,rr]=await Promise.all(['UNETLoader','CLIPLoader','VAELoader','ReferenceLatent'].map(info));
 if(!rr)throw Error('Atualize o ComfyUI: o nó ReferenceLatent é necessário para editar imagens.');
 const pick=(x,k,re)=>x?.input?.required?.[k]?.[0]?.find?.(a=>re.test(a)),m={unet:pick(u,'unet_name',/flux[-_.]?2.*klein[-_.]?4b.*fp8/i),clip:pick(c,'clip_name',/qwen[_-]?3[_-]?4b/i),vae:pick(v,'vae_name',/flux2[-_]vae/i)};
 if(!m.unet||!m.clip||!m.vae)throw Error('Os modelos FLUX.2 Klein, Qwen 3 e VAE não estão instalados.');
 let fd=new FormData();fd.append('image',await(await fetch(ref)).blob(),'am29-reference-'+Date.now()+'.png');fd.append('type','input');fd.append('overwrite','false');
 let up=await(await api12('/upload/image',{method:'POST',body:fd,signal:time29(20000)})).json();if(!/^am29-reference-\d+(?: \(\d+\))?\.png$/.test(up.name||''))throw Error('Upload da referência recusado.');
 let n=(class_type,inputs)=>({class_type,inputs}),seed=Math.floor(Math.random()*4294967295),g={'1':n('UNETLoader',{unet_name:m.unet,weight_dtype:'default'}),'2':n('CLIPLoader',{clip_name:m.clip,type:'flux2',device:'default'}),'3':n('VAELoader',{vae_name:m.vae}),'6':n('CLIPTextEncode',{clip:['2',0],text:prompt}),'7':n('ConditioningZeroOut',{conditioning:['6',0]}),'9':n('SaveImage',{filename_prefix:'AnimeMultiverse29',images:['19',0]}),'10':n('LoadImage',{image:up.name}),'20':n('VAEEncode',{pixels:['10',0],vae:['3',0]}),'21':n('ReferenceLatent',{conditioning:['6',0],latent:['20',0]}),'22':n('ReferenceLatent',{conditioning:['7',0],latent:['20',0]}),'11':n('EmptyFlux2LatentImage',{width:768,height:768,batch_size:1}),'12':n('Flux2Scheduler',{width:768,height:768,steps:4}),'13':n('RandomNoise',{noise_seed:seed}),'14':n('KSamplerSelect',{sampler_name:'euler'}),'15':n('CFGGuider',{model:['1',0],positive:['21',0],negative:['22',0],cfg:1}),'16':n('SamplerCustomAdvanced',{noise:['13',0],guider:['15',0],sampler:['14',0],sigmas:['12',0],latent_image:['11',0]}),'19':n('VAEDecode',{samples:['16',0],vae:['3',0]})};
 if(job.cancelled)throw Error('Geração cancelada.');
 let j=await(await api12('/prompt',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:g}),signal:time29(20000)})).json();if(!j.prompt_id)throw Error('ComfyUI recusou o pedido de edição.');
 for(let i=0;i<450;i++){if(job.cancelled)throw Error('Geração cancelada.');let h=await(await api12('/history/'+encodeURIComponent(j.prompt_id),{signal:time29(15000)})).json(),t=h[j.prompt_id];if(t?.status?.status_str==='error')throw Error('A edição falhou no ComfyUI. Confira os modelos/VRAM.');let im=t?.outputs?.['9']?.images?.[0];if(im){let b=await(await api12('/view?'+new URLSearchParams({filename:im.filename,subfolder:im.subfolder||'',type:im.type||'output'}))).blob();return await new Promise((ok,no)=>{const rd=new FileReader();rd.onload=()=>ok(rd.result);rd.onerror=no;rd.readAsDataURL(b)})}await new Promise(ok=>setTimeout(ok,2000))}
 throw Error('A edição ficou muito tempo na fila do ComfyUI.');
}
async function formArt28(owner,f,{force=false,isCurrent=()=>true}={}){
 const src=base29();if(!src)throw Error('Gere e aprove primeiro a aparência base do seu personagem em Aparência.');
 if(!force){const hit=await stored29(owner,f,src);if(hit)return hit;}
 if(!isCurrent()||p!==owner||base29()!==src)throw Error('A aparência mudou ou a geração foi cancelada.');
 if(job29)throw Error('Já existe uma transformação sendo gerada.');if(window.AM_FREE22?.status?.().busy)throw Error('A criação da imagem base está em andamento. Aguarde.');
 let job={owner,src,f,cancelled:false};job29=job;notice29='Preparando a referência do personagem…';render();
 try{
  const pal=palette28(owner,playerLook07(),f),bg=chroma29(owner,pal),{desc,prompt}=brief29(owner,f,pal,bg),ref=await reference29(src,bg),cfg=cfg29();
  if(job.cancelled)throw Error('Geração cancelada.');
  notice29='IA está ilustrando '+f.name+' a partir da sua arte base. Aguarde…';render();
  let output,provider,review;
  if(cfg){let status=await cloud29(cfg,'/status',{});if(!status.transform_reference)throw Error('O servidor integrado está online, mas ainda precisa receber a atualização das transformações.');if(job.cancelled)throw Error('Geração cancelada.');let result=await cloud29(cfg,'/transform',{description:desc,prompt,reference:ref});if(!result.reference_used)throw Error('A IA não confirmou o uso da referência.');output=result.image;review=result.review;provider='cloud';}
  else if(local29()){output=await localGenerate29(ref,prompt,job);provider='local';}
  else throw Error('O servidor de IA está indisponível. Nenhuma imagem substituta será desenhada.');
  if(job.cancelled||p!==owner||base29()!==src)throw Error('A aparência mudou ou a geração foi cancelada.');
  let url=await trim29(output,bg),key=await key29(owner,f,src);
  if(job.cancelled||p!==owner||base29()!==src)throw Error('Geração cancelada.');
  const result={version:29,url,color:pal.main,provider,review,form:f.name,at:Date.now()};
  artCache29.set(key,result);let saved=await dbPut14(key,result);notice29=saved?'Arte de IA pronta e salva neste dispositivo.':'Arte pronta, mas o navegador não conseguiu salvá-la. Disponível nesta sessão.';
  return result;
 }finally{if(job29===job)job29=null;render()}
}
function cancel29(){if(job29)job29.cancelled=true;notice29='Geração cancelada. O serviço de IA pode ainda concluir o pedido já enviado.';render()}
window.cancelForm29=()=>{if(battle?.amPending28){battle.amRequest29=(battle.amRequest29||0)+1;battle.amPending28=false;}cancel29()};
window.selectForm29=async id=>{selected29=id;preview29=null;notice29='';let owner=p,src=base29(),f=forms28().find(x=>x.id===id);previewOwner29=owner;previewSource29=src;if(f&&src){let a=await stored29(owner,f,src);if(p===owner&&base29()===src&&selected29===id)preview29=a}render()};
window.generateForm29=async(force=false)=>{if(!p||battle||job29)return;let owner=p,src=base29(),f=forms28().find(x=>x.id===selected29)||forms28()[0];if(!f)return;if(!src){notice29='Aprove a imagem base primeiro.';return render()}selected29=f.id;previewOwner29=owner;previewSource29=src;try{let a=await formArt28(owner,f,{force});if(p===owner&&base29()===src&&selected29===f.id)preview29=a}catch(e){notice29=e.message||'Falha da IA.'}render()};
const previousVisual29=visualUI12;
function studio29(){
 const forms=forms28();if(!forms.length)return '';
 if(!forms.some(x=>x.id===selected29))selected29=forms[0].id;
 let f=forms.find(x=>x.id===selected29),locked=!!job29||!!battle,src=base29();if(previewOwner29!==p||previewSource29!==src){preview29=null;previewOwner29=p;previewSource29=src}let vis=preview29?.form===f.name&&validRaster29(preview29.url)?preview29:null;
 if(!vis&&src&&!locked){let owner=p,id=f.id;stored29(owner,f,src).then(a=>{if(a&&p===owner&&base29()===src&&selected29===id&&preview29!==a){preview29=a;render()}})}
 return '<div class="card am29-studio"><h3>Artes das transformações · IA</h3><p class="muted">A IA usa a imagem aprovada do seu personagem como referência. Gere aqui antes da batalha para a transformação ser instantânea.</p><select aria-label="Forma" onchange="selectForm29(this.value)" '+(locked?'disabled':'')+'>'+forms.map(x=>'<option value="'+esc(x.id)+'" '+(x.id===f.id?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select><div class="am29-preview">'+(src?'<div><small>Arte base aprovada</small><img src="'+src+'" alt="Personagem base"></div>':'<small>Aprove uma imagem base na aba Aparência.</small>')+(vis?'<div><small>'+esc(f.name)+'</small><img src="'+vis.url+'" alt="'+esc(f.name)+'"></div>':'')+'</div><div class="row">'+btn('Gerar com IA','generateForm29(false)',locked||!src,true)+(vis?btn('Gerar novamente','generateForm29(true)',locked||!src):'')+(job29?btn('Cancelar','cancelForm29()'):'')+'</div><small role="status">'+esc(notice29||(vis?'Arte salva. Será usada automaticamente em combate.':'A forma ainda precisa de uma arte gerada.'))+'</small>'+ (vis?.review?.verdict&&vis.review.verdict!=='pass'?'<small>Confira a fidelidade da imagem à sua aparência. Você pode gerar outra.</small>':'')+'<p><small>A IA usa a conexão automática do jogo. Não é necessário endereço, chave ou configuração do jogador.</small></p></div>';
}
visualUI12=()=>previousVisual29()+studio29();

const oldPlayerVisual28=playerVisual15;
let renderingCombat28=false;
playerVisual15=function(){
 let f=renderingCombat28&&normalizeForm28(),art=battle?.amArt28;
 if(f&&art?.url)return image13(art.url,p.name+' — '+f.name,'am28-skin');
 return oldPlayerVisual28();
};
const oldBattle28=battleUI;
battleUI=function(){
 renderingCombat28=true;let h;
 try{h=oldBattle28()}finally{renderingCombat28=false}
 if(!battle)return h;
 let b=battle,available=forms28(),active=normalizeForm28(),busy=!!(b.amPending28||b.amAnimating28),used=b.amTransformTurn28===b.turn;
 h=h.replace(/<button\b[^>]*onclick="act\('form'\)"[^>]*>[\s\S]*?<\/button>/g,'');
 if(active)h=h.replace(/<small class="spriteStatus13">[\s\S]*?<\/small>/, '<small class="spriteStatus13 am28-current">'+esc(active.name+(b.amArt28?.url?' · arte IA':' · sem arte da forma'))+'</small>');
 if(b.amAnimating28){
  let color=hex28(b.amArt28?.color,'#73caff');
  h=h.replace('<div class="fighter" id="playerSprite">','<div class="fighter am28-reveal" id="playerSprite" style="--am28-color:'+color+'"><div class="am28-fx" aria-hidden="true"><div class="am28-ring"></div><div class="am28-ring am28-ring-two"></div>'+Array.from({length:12},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'<div class="am28-flash"></div></div>');
 }
 if(!b.ended&&available.length){
  const preferred=available.some(f=>f.id===b.amForm28)?b.amForm28:available[available.length-1].id;
  const controls='<div class="card am28-controls"><div class="row spread"><b>Transformações</b><small class="gold">Ação livre · não passa o turno</small></div><div class="am28-actions"><select id="am28-form" aria-label="Escolher transformação" '+((busy||used)?'disabled':'')+'>'+available.map(f=>'<option value="'+esc(f.id)+'" '+(f.id===preferred?'selected':'')+'>'+esc(f.name)+'</option>').join('')+'</select>'+btn(busy?'Preparando…':'Transformar',"transform28(document.getElementById('am28-form').value)",busy||used||p.en<15,true)+(b.form?btn('Voltar à forma base',"transform28('base')",busy||used):'')+(b.amPending28?btn('Cancelar geração','cancelForm29()'):'')+(!busy&&!used&&b.amArtError29?btn('Transformar sem nova arte',"transform28('"+esc(b.amArtError29.id)+"',true)",p.en<15):'')+'</div>'+(b.amPending28?'<small role="status">'+esc(notice29||'Carregando arte salva…')+'</small>':'')+(!busy&&b.amArtError29?'<p class="muted">'+esc(b.amArtError29.message)+' · Você pode tentar novamente ou manter a imagem base.</p>':'')+'<small>'+ (active?'Ativa: '+esc(active.name)+' · ':'') +'15 EN para ativar/trocar · +35% de dano · 8% EN por turno'+(used?' · Transformação já realizada neste turno.':'')+'</small></div>';
  h=h.replace(/(<h3 style="margin-top:12px">Habilidades equipadas)/,controls+'$1');
 }
 if(busy)h=h.replace(/<button\b[^>]*onclick="(?:act\(|flee\()[^"]*"[^>]*>/g,tag=>/\bdisabled\b/.test(tag)?tag:tag.slice(0,-1)+' disabled>');
 return h;
};
const beforeAct28=act;
act=function(type,index){
 const b=battle;if(!b||b.amPending28||b.amAnimating28)return;
 if(type==='form'){
  const f=forms28();if(b.form)return window.transform28('base');if(f.length)return window.transform28(f[f.length-1].id);return;
 }
 const result=beforeAct28(type,index);
 if(battle===b&&!b.form){b.amArt28=null;b.amForm28=null}
 return result;
};
window.transform28=async function(id,withoutArt=false){
 const b=battle,owner=p;if(!b||b.ended||!owner||owner.hp<=0||b.amPending28||b.amAnimating28||b.amTransformTurn28===b.turn)return;
 const f=id==='base'?null:forms28().find(v=>v.id===id);
 if(id!=='base'&&!f)return;
 if(!f&&!b.form||f&&b.form&&b.amForm28===f.id)return;
 if(f&&owner.en<15)return say('Energia insuficiente para a transformação.');
 if(withoutArt&&b.amArtError29?.id!==id)return;
 b.amArtError29=null;b.amPending28=true;const request=b.amRequest29=(b.amRequest29||0)+1;render();
 let art=null;
 try{if(f&&!withoutArt)art=await formArt28(owner,f,{isCurrent:()=>battle===b&&p===owner&&b.amRequest29===request&&!b.ended})}catch(err){
  if(battle===b&&p===owner&&b.amRequest29===request&&!b.ended){b.amArtError29={id,message:String(err?.message||'Não foi possível gerar a arte.')};b.amPending28=false;render();}return;
 }
 if(b.amRequest29!==request)return;
 if(battle!==b||p!==owner||b.ended){b.amPending28=false;return}
 if(f&&owner.en<15){b.amPending28=false;render();return say('Energia insuficiente.')}
 if(f&&!art&&!withoutArt){b.amPending28=false;b.amArtError29={id,message:'Não foi possível preparar a imagem da forma.'};render();return}
 // This is deliberately NOT the normal act() pipeline: no enemy action, cooldown,
 // regeneration tick, turn increment, focus reset, or Supreme phase advancement.
 if(f){owner.en-=15;b.form=true;b.amForm28=f.id;b.amArt28=art;log(f.name+' ativada! +35% de dano. Ação livre.')}
 else{b.form=false;b.amForm28=null;b.amArt28=null;log('Voltou à forma base. Ação livre.')}
 b.amTransformTurn28=b.turn;b.amPending28=false;b.amAnimating28=true;
 save();render();
 try{sfx(f?'heal':'hit')}catch{}
 const reduce=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(()=>{if(battle===b&&p===owner){b.amAnimating28=false;render()}},reduce?120:1350);
};
const style28=document.createElement('style');style28.textContent=`
.am29-studio{display:grid;gap:10px;margin-top:14px}.am29-studio select{width:100%;max-width:100%}.am29-preview{display:flex;gap:10px;flex-wrap:wrap}.am29-preview>div{flex:1 1 180px;min-width:0;background:#101923;border:1px solid #35445a;border-radius:10px;padding:8px;display:grid;place-items:center;gap:8px}.am29-preview img{max-width:100%;height:250px;object-fit:contain}.am29-studio a{color:#80d0ed}
.am28-note{display:block;margin:0 0 12px;color:var(--muted)}
.am28-controls{margin:12px 0;border-left:3px solid #76bdfc;display:flex;flex-direction:column;gap:9px}
.am28-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.am28-actions select{flex:1 1 180px;min-width:0;max-width:100%}.am28-actions button{flex:0 1 auto}
.arena09 .fighter .am28-skin{display:block;width:100%;max-width:100%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 6px 5px #07111a88)}
.am28-current{color:#c4e6ff!important;font-weight:600}
#playerSprite.am28-reveal{position:relative;overflow:hidden;isolation:isolate}
.am28-reveal .am28-skin,.am28-reveal img[data-player16]{animation:am28-reveal 1.35s ease-out both!important}
.am28-fx{position:absolute;z-index:8;inset:2% 0 15%;pointer-events:none;overflow:hidden}
.am28-ring{position:absolute;left:50%;top:48%;width:90%;aspect-ratio:1;border:3px solid var(--am28-color,#73caff);border-radius:50%;box-shadow:0 0 18px var(--am28-color,#73caff),inset 0 0 16px var(--am28-color,#73caff);animation:am28-ring 1.35s ease-out both}
.am28-ring-two{width:77%;animation:am28-ring2 1.35s ease-out both;border-style:dashed}
.am28-fx i{position:absolute;left:50%;top:48%;width:7px;height:7px;background:#f4faff;border-radius:50%;box-shadow:0 0 9px 3px var(--am28-color,#73caff);animation:am28-spark 1.35s ease-out both;--angle:calc(var(--i)*30deg)}
.am28-flash{position:absolute;inset:5%;border-radius:50%;background:radial-gradient(ellipse,white 0%,#ffffffed 12%,var(--am28-color,#73caff) 36%,transparent 72%);animation:am28-flash 1.35s ease-out both}
@keyframes am28-ring{0%{transform:translate(-50%,-50%) scale(1.4) rotate(0deg);opacity:0}18%{opacity:.85}58%{transform:translate(-50%,-50%) scale(.18) rotate(120deg);opacity:1}80%{opacity:.6}100%{transform:translate(-50%,-50%) scale(1.5) rotate(190deg);opacity:0}}
@keyframes am28-ring2{0%{transform:translate(-50%,-50%) scale(1.2) rotate(0deg);opacity:0}25%{opacity:.9}59%{transform:translate(-50%,-50%) scale(.1) rotate(-160deg);opacity:1}100%{transform:translate(-50%,-50%) scale(1.4) rotate(-220deg);opacity:0}}
@keyframes am28-spark{0%{transform:rotate(var(--angle)) translateX(110px) scale(.3);opacity:0}20%{opacity:1}55%{transform:rotate(calc(var(--angle) + 100deg)) translateX(15px) scale(1.1);opacity:.9}100%{transform:rotate(calc(var(--angle) + 165deg)) translateX(155px) scale(0);opacity:0}}
@keyframes am28-flash{0%,25%{opacity:0;transform:scale(.2)}47%{opacity:.25;transform:scale(.4)}64%{opacity:.9;transform:scale(1.1)}100%{opacity:0;transform:scale(1.6)}}
@keyframes am28-reveal{0%{opacity:.25;filter:brightness(2);transform:scale(.88)}44%{opacity:.1;filter:brightness(4);transform:scale(.94)}69%{opacity:1;filter:brightness(1.8) drop-shadow(0 0 16px var(--am28-color,#73caff));transform:scale(1.04)}100%{opacity:1;filter:drop-shadow(0 6px 5px #07111a88);transform:scale(1)}}
@media(prefers-reduced-motion:reduce){.am28-fx{display:none}.am28-reveal .am28-skin,.am28-reveal img[data-player16]{animation:none!important}}
`;document.head.append(style28);
// Read-only helpers allow the in-game diagnostics to inspect the currently available forms.
window.AM_V28={version:VERSION,forms:()=>forms28().map(f=>({...f})),itemReason:itemReason28,formPalette:(player,look,form)=>palette28(player,look,form)};
window.AM_V29={version:VERSION,forms:()=>forms28().map(f=>({...f})),formPalette:(player,look,form)=>palette28(player,look,form),status:()=>({generating:!!job29,notice:notice29})};/* Restore the public, rate-limited Worker on the existing game origin.
   The legacy V26 studio stays intact; its private-provider interface is bridged
   to the already-public API. The marker is not a secret or a credential. */
const AM_PUBLIC30='https://anime-multiver-v2.brboficialbr.workers.dev';
const AM_PAGES30='https://brbgameia.github.io';
const amOrigin30=()=>location.origin===AM_PUBLIC30||location.origin===AM_PAGES30;
const amMarker30='public-worker-automatic-client-v30';
const originalFetch30=window.fetch.bind(window);
if(amOrigin30()){
 window.fetch=function(input,init){
  // Only intercept the legacy internal provider calls we explicitly initiate.
  // Never forward the compatibility marker or read/send a real private key.
  let u;try{u=new URL(typeof input==='string'?input:input.url,location.href)}catch{return originalFetch30(input,init)}
  if(u.origin===AM_PUBLIC30&&['/status','/generate','/audit'].includes(u.pathname)&&!u.search&&init?.method==='POST'&&new Headers(init.headers).get('Authorization')==='Bearer '+amMarker30){
   return originalFetch30(AM_PUBLIC30+'/api/appearance'+u.pathname,{method:'POST',headers:{'Content-Type':'application/json'},body:init.body,signal:init.signal,cache:'no-store',credentials:'omit',redirect:'error'});
  }
  return originalFetch30(input,init);
 };
}
const amNativeConnect30=window.free24Connect;
const amNativeCheck30=window.free26Check;
let amConnectBusy30=false,amAttempt30=false,amConnectTimer30=null,amState30='waiting',amError30='';
function clearMarker30(){
 for(const [s,k] of [['sessionStorage','am24-cloud'],['localStorage','am26-cloud-opt-in']])try{const v=JSON.parse(window[s].getItem(k)||'null');if(v?.url===AM_PUBLIC30&&v?.secret===amMarker30)window[s].removeItem(k)}catch{}
}
async function connectAuto30(force=false){
 if(!amOrigin30())return amNativeCheck30?.();
 if(!p||amConnectBusy30||(!force&&amAttempt30))return;
 const st=window.AM_FREE22?.status?.();if(!st?.ready||st.busy||st.checking){
  if(amConnectTimer30===null)amConnectTimer30=setTimeout(()=>{amConnectTimer30=null;connectAuto30(force)},300);
  return;
 }
 amAttempt30=true;amConnectBusy30=true;amState30='connecting';amError30='';
 const holder=document.createElement('div');holder.hidden=true;holder.setAttribute('aria-hidden','true');holder.id='am30-legacy-adapter';
 // Hidden adapter inputs are used only by the existing V26 internal connect function.
 // The public server accepts no API key. Real legacy settings, if present, are untouched.
 let priorSession=null,priorRemember=null;
 try{priorSession=sessionStorage.getItem('am24-cloud');priorRemember=localStorage.getItem('am26-cloud-opt-in')}catch{}
 try{
  const ids=[['free24URL',AM_PUBLIC30],['free24Secret',amMarker30],['free26Remember','']];
  for(const [id,val] of ids){let i=document.createElement('input');i.id=id;i.value=val;if(id==='free26Remember'){i.type='checkbox';i.checked=false}holder.appendChild(i)}
  document.body.appendChild(holder);
  if(typeof amNativeConnect30==='function'){window.free24Disconnect?.();await amNativeConnect30()}else await amNativeCheck30?.();
  const result=window.AM_FREE22?.status?.();
  amState30=result?.available&&result?.provider==='cloud'?'connected':'error';amError30=amState30==='error'?String(result?.cloudError||'O servidor ainda não respondeu.').slice(0,400):'';
 }catch(e){amState30='error';amError30=String(e?.message||'Não foi possível conectar ao servidor.').slice(0,400)}
 finally{
  holder.remove();clearMarker30();
  // Preserve any older private-provider preference without using it in this connection.
  try{if(priorSession&&JSON.parse(priorSession)?.secret!==amMarker30)sessionStorage.setItem('am24-cloud',priorSession);if(priorRemember&&JSON.parse(priorRemember)?.secret!==amMarker30)localStorage.setItem('am26-cloud-opt-in',priorRemember)}catch{}
  amConnectBusy30=false;render();
 }
}
window.free26Check=()=>amOrigin30()?connectAuto30(true):amNativeCheck30?.();
const amVisualBefore30=visualUI12;
visualUI12=function(){
 let h=amVisualBefore30();if(!amOrigin30())return h;
 const title=amState30==='connected'?'IA integrada · conectada':amState30==='error'?'IA integrada · servidor indisponível':'IA integrada · conectando automaticamente';
 const details='<details '+(amState30==='connected'?'':'open')+'><summary>IA na nuvem · conexão automática</summary><p><b>'+esc(title)+'</b></p><p>O servidor integrado do jogo gera e confere as imagens. Nenhum endereço ou chave é necessário.</p>'+(amError30?'<p class="muted">'+esc(amError30)+'</p>':'')+btn('Verificar conexão','free26Check()',amConnectBusy30||window.AM_FREE22?.status?.().busy)+'<small>O texto e a imagem são enviados à Cloudflare para processamento. A cota gratuita é compartilhada.</small></details>';
 h=h.replace(/<details\b[^>]*><summary>IA na nuvem · celular sem PC<\/summary>[\s\S]*?<\/details>/,details);
 return h.replace('O GitHub só hospeda o jogo. Conecte o Worker abaixo para criar imagens no celular.','O jogo usa a IA integrada automaticamente.').replace('Configure a IA na nuvem abaixo para gerar pelo GitHub sem PC ligado, ou importe uma imagem.','A IA integrada funciona sem configuração do jogador. Também é possível importar uma imagem.').replace('Criação livre · V26','Criação livre · V30').replace('Nenhuma IA conectada',amState30==='error'?'Servidor da IA indisponível':'Conectando à IA integrada');
};
const amRenderBefore30=render;
render=function(){
 const out=amRenderBefore30();if(p&&amOrigin30()&&!amAttempt30&&!amConnectBusy30&&!amConnectTimer30){
  amConnectTimer30=setTimeout(()=>{amConnectTimer30=null;connectAuto30(false)},0)
 }return out;
};
window.AM_AUTO30={endpoint:AM_PUBLIC30+'/api/appearance',status:()=>({state:amState30,error:amError30})};

window.AM_BUILD=VERSION;window.AM_RELEASE='IA automática · transformações';document.title='Anime Multiverse — V30 · IA automática';render();
})();
