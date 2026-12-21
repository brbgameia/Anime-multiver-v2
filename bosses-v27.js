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

/* V28 — cross-world items and original, character-responsive transformation art. */
(()=>{
'use strict';
const VERSION='V28';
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
function path28(ctx,d,fill,stroke,width=3){const q=new Path2D(d);if(fill){ctx.fillStyle=fill;ctx.fill(q)}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(q)}}
function ellipse28(ctx,x,y,rx,ry,fill,stroke,width=3){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
function line28(ctx,points,stroke,w){ctx.beginPath();ctx.moveTo(...points[0]);for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}
function gradient28(ctx,x1,y1,x2,y2,colors){let g=ctx.createLinearGradient(x1,y1,x2,y2);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g}
function pathGrad28(ctx,d,p,x1=120,y1=100,x2=540,y2=720){path28(ctx,d,gradient28(ctx,x1,y1,x2,y2,[p.light,p.main,p.shadow]),p.shadow,4)}
function sample28(image){
 if(!image)return null;
 try{let c=document.createElement('canvas');c.width=64;c.height=76;let x=c.getContext('2d',{willReadFrequently:true});x.drawImage(image,0,0,64,76);let z=x.getImageData(0,0,64,76).data,left=64,top=76,right=0,bottom=0,colors=new Map();
  for(let y=0;y<76;y++)for(let a=0;a<64;a++){let i=(y*64+a)*4;if(z[i+3]<30)continue;left=Math.min(left,a);top=Math.min(top,y);right=Math.max(right,a);bottom=Math.max(bottom,y);if(y<26||y>68||a<12||a>51)continue;let r=z[i],g=z[i+1],b=z[i+2],max=Math.max(r,g,b),min=Math.min(r,g,b);if(max<47||max>239||max-min<23)continue;if(r>g*1.1&&g>b*1.1&&r-b<90)continue;let k=[r,g,b].map(v=>Math.round(v/24)*24).map(v=>Math.min(v,255).toString(16).padStart(2,'0')).join('');colors.set(k,(colors.get(k)||0)+1)}
  const dominant=[...colors].sort((a,b)=>b[1]-a[1])[0]?.[0];let w=image.naturalWidth||image.width,h=image.naturalHeight||image.height;
  if(right<=left||bottom<=top)return {image,rect:[0,0,w,h],color:dominant&&'#'+dominant};
  return {image,rect:[Math.max(0,(left-1)*w/64),Math.max(0,(top-1)*h/76),Math.min(w,(right-left+3)*w/64),Math.min(h,(bottom-top+3)*h/76)],color:dominant&&'#'+dominant};
 }catch{return {image,rect:[0,0,image.naturalWidth||image.width,image.naturalHeight||image.height]}}
}
function baseBox28(sample,scale=0.87,yEnd=777){
 let [,,w,h]=sample?.rect||[0,0,310,650],height=Math.min(CH*scale,CW*.74*h/w),width=height*w/h;return {x:(CW-width)/2,y:yEnd-height,w:width,h:height}
}
function base28(ctx,sample,box,p,variant){
 const {x,y,w,h}=box;
 ctx.save();if(variant==='element'){ctx.shadowColor=p.glow;ctx.shadowBlur=16;ctx.filter='saturate(.65) brightness(1.25)'}else if(variant==='ki'){ctx.shadowColor=p.glow;ctx.shadowBlur=10}
 if(sample?.image)ctx.drawImage(sample.image,...sample.rect,x,y,w,h);
 else{
  // Only used if the player has no approved base; its colors come from the character description.
  ctx.translate(x,y);ctx.scale(w/310,h/650);
  path28(ctx,'M110 261L63 357 69 498 94 616 132 637 156 495 179 635 216 628 242 501 247 352 199 261Z',p.shadow,'#151828',4);
  path28(ctx,'M107 104Q73 117 62 157L35 327 75 344 105 235 109 302 204 302 207 236 238 343 278 320 248 154Q230 114 202 106Z',p.cloth,'#181925',4);
  path28(ctx,'M101 123L149 232 207 120 196 274 114 274Z',mix28(p.cloth,'#ffffff',.2),'#171d2c',3);
  path28(ctx,'M110 82Q103 115 137 133Q165 144 193 117L200 72 171 31 123 41Z',p.skin,'#1f2433',4);
  path28(ctx,'M104 86L87 40 112 13 145 18 171 0 207 24 219 53 196 94 189 59 152 47 137 71 123 54Z',p.hair,'#111725',3);
  line28(ctx,[[119,85],[141,80]],p.eye,4);line28(ctx,[[165,80],[188,84]],p.eye,4);
  path28(ctx,'M100 296H213L209 325H102Z','#1e2436','#111725',3);
 }
 ctx.restore();
}
function aura28(ctx,p,kind,level=1){
 ctx.save();let g=ctx.createRadialGradient(340,409,25,340,409,340);g.addColorStop(0,p.glow+'24');g.addColorStop(.64,p.main+'42');g.addColorStop(1,p.main+'00');ctx.fillStyle=g;ctx.fillRect(0,45,CW,735);
 ctx.shadowColor=p.glow;ctx.shadowBlur=20;
 const shapes=['M222 730Q95 673 151 506Q101 440 171 342L127 224 204 276 198 114 270 184 338 25 383 174 449 96 446 263 533 211 501 359Q576 429 527 504Q579 663 458 733','M197 693Q141 599 189 477L157 375 234 397 226 234 284 296 338 152 388 285 454 229 451 395 522 362 491 474Q549 613 482 693'];
 for(let i=0;i<shapes.length;i++){path28(ctx,shapes[i],p.main+(i?'38':'18'),i?p.light+'b5':p.main+'be',i?2.5:4)}
 ctx.shadowBlur=0;
 for(let i=0;i<28;i++){let seed=(p.seed+i*1543)>>>0,x=110+seed%460,y=90+((seed*17)>>>0)%650,r=1+(seed%4);ellipse28(ctx,x,y,r,r*1.7,p.light+'bb')}
 if(['gate','ki','element','cloak','aura'].includes(kind)){for(let i=0;i<8;i++){let x=140+(i*69)%415,y=135+(i*127)%565;path28(ctx,`M${x} ${y}l${i%2?22:-22} -26 8 6 16 -24`,null,p.light+'b0',2.5)}}
 ctx.restore();
}
function ribs28(ctx,p,stand=false){
 // Original armoured spirit; larger shoulders, sculpted plate edges and a translucent core.
 ctx.save();ctx.globalAlpha=stand ? .78 : .88;ctx.shadowColor=p.main;ctx.shadowBlur=25;
 path28(ctx,'M340 37L395 66 427 143 503 151 598 207 633 343 597 489 541 564 487 713 411 763H264L189 713 138 564 79 487 49 343 81 207 177 151 253 143 284 66Z',p.main+'26',p.light+'96',4);
 ctx.shadowBlur=6;
 const plates=[
 'M335 54L292 87 269 127 281 177 315 189 340 171Z',
 'M345 54L388 87 411 127 399 177 365 189 340 171Z',
 'M258 138L222 150 188 103 173 174 220 228 268 211 288 173Z',
 'M422 138L458 150 492 103 507 174 460 228 412 211 392 173Z',
 'M176 156L97 187 65 258 130 288 205 257 217 218Z',
 'M504 156L583 187 615 258 550 288 475 257 463 218Z',
 'M101 273L74 342 113 479 156 529 199 496 175 410 153 318Z',
 'M579 273L606 342 567 479 524 529 481 496 505 410 527 318Z',
 'M115 466L85 515 91 602 150 623 191 563 169 511Z',
 'M565 466L595 515 589 602 530 623 489 563 511 511Z',
 'M209 487L174 590 189 694 259 748 286 691 257 596Z',
 'M471 487L506 590 491 694 421 748 394 691 423 596Z'];
 for(const d of plates)pathGrad28(ctx,d,p);
 ctx.shadowBlur=0;
 path28(ctx,'M280 122L311 106 335 124 310 144 283 139ZM400 122L369 106 345 124 370 144 397 139Z',p.light,p.shadow,2);
 path28(ctx,'M309 158L340 184 371 158 357 192 340 203 323 192Z',p.shadow,p.light,2);
 for(let i=0;i<5;i++){const y=246+i*58,W=130-i*11;path28(ctx,`M${340-W} ${y}Q${340-W-38} ${y+12} ${340-W} ${y+43}L${340-W+43} ${y+61} 340 ${y+49} ${340+W-43} ${y+61} ${340+W} ${y+43}Q${340+W+38} ${y+12} ${340+W} ${y}`,null,p.light+'bd',8);path28(ctx,`M${340-W} ${y+7}L${340-W+36} ${y+42} 340 ${y+28} ${340+W-36} ${y+42} ${340+W} ${y+7}`,null,p.shadow,3)}
 for(let i=0;i<6;i++){for(const sign of [-1,1]){let x=340+sign*(194+i%2*26),y=239+i*58;line28(ctx,[[x-12,y],[x,y+9],[x+12,y-3]],p.light+'cc',2.8)}}
 ctx.restore()
}
function wings28(ctx,p,type='phoenix'){
 ctx.save();for(const dir of [-1,1]){ctx.save();ctx.translate(340,0);ctx.scale(dir,1);
  let feather=type!=='pterosaur'&&type!=='dragon';pathGrad28(ctx,feather?'M-8 295Q74 119 268 83L296 235 256 407 194 496 151 459 108 490 80 422 32 419Z':'M0 265Q75 120 290 103L267 259 286 425 201 345 155 487 111 355 42 421Z',p,0,150,290,440);
  if(feather)for(let i=0;i<9;i++){let x=70+i*24,y=243-i*11;path28(ctx,`M${x} ${y}Q${x+58} ${y+115} ${x+10} ${y+196}Q${x-21} ${y+121} ${x-9} ${y+47}Z`,i%2?p.main:p.light,p.shadow,2.5)}
  else for(const [x,y] of [[267,259],[286,425],[201,345],[155,487],[42,421]])path28(ctx,`M0 265Q100 215 ${x} ${y}`,null,p.light+'96',4);
  ctx.restore()}ctx.restore();
}
function tail28(ctx,p,kind='dragon',compact=false){
 ctx.save();const d=compact?'M350 608C477 709 611 651 585 531S487 430 518 371':'M343 638C483 777 656 676 594 528S448 422 502 348';
 ctx.lineCap='round';path28(ctx,d,null,p.shadow,52);path28(ctx,d,null,p.main,43);path28(ctx,d,null,p.light+'a8',7);
 for(let i=0;i<9;i++){let x=392+i*21,y=683-Math.pow(i-2,2)*3;path28(ctx,`M${x} ${y}l17 -18 5 23Z`,p.hair,p.shadow,2)}
 ctx.restore()
}
function dragonHead28(ctx,p,x,y,scale=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.lineJoin='round';
 const fur=p.hair,edge=p.shadow;
 path28(ctx,'M-72 18L-93 -34 -70 -90 -42 -57 -4 -99 24 -51 73 -68 61 -9 101 28 51 43 81 81 20 71 -7 107 -45 67 -95 78 -76 45Z',fur,edge,4);
 path28(ctx,'M-51 -42Q-105 -91 -99 -145Q-63 -120 -35 -79L-10 -48Z',gradient28(ctx,-100,-145,-18,-45,[p.light,'#d6c5a0',edge]),edge,4);
 path28(ctx,'M29 -39Q62 -102 107 -121Q101 -76 55 -38L49 -12Z',gradient28(ctx,105,-121,29,-12,[p.light,'#d6c5a0',edge]),edge,4);
 pathGrad28(ctx,'M-80 -7L-57 -41 2 -55 45 -27 63 17 23 64 -23 73 -71 47 -105 28 -110 7Z',p,-110,-55,55,70);
 path28(ctx,'M-105 29Q-68 38 -35 21L16 29 31 56 -18 77 -73 60 -111 43Z',p.light,edge,4);
 path28(ctx,'M-110 28Q-65 45 -30 27Q-6 26 17 37L-14 52 -67 48 -111 42Z',edge);
 for(let i=0;i<5;i++){let xx=-90+i*18;path28(ctx,`M${xx} 37l8 17 8 -15Z`,'#f9f0dc',edge,1.5)}
 path28(ctx,'M-53 -19L-15 -25 1 -10 -23 8 -53 0Z',edge);
 ellipse28(ctx,-29,-8,12,9,p.eye,edge,2);ellipse28(ctx,-30,-8,3,8,'#111827');ellipse28(ctx,-33,-12,2.4,2.4,'#fff');
 path28(ctx,'M-76 -25L-43 -35 -12 -26 -41 -22Z',p.light,edge,2);ellipse28(ctx,-95,10,6,4,edge);
 for(let i=0;i<4;i++){path28(ctx,`M${20+i*9} ${-16+i*9}q13 1 16 11q-15 6 -21 -2`,null,p.shadow,2)}
 path28(ctx,'M-103 11C-145 -3 -154 -35 -177 -21S-176 21 -203 21M-93 33C-149 54 -154 94 -188 80S-184 49 -212 61',null,p.light,4);
 path28(ctx,'M9 64L-10 100 2 89 22 105 27 74',fur,edge,3);ctx.restore()
}
function serpent28(ctx,p,multi=false){
 // Hand-authored serpent body with original scale pattern and personalised head/mane.
 ctx.save();ctx.lineCap='round';
 const segments=[[158,660],[101,573],[122,465],[247,419],[421,451],[538,367],[517,240],[412,190],[291,211]];
 function point(t){let q=t*(segments.length-1),i=Math.min(segments.length-2,Math.floor(q)),u=q-i,a=segments[Math.max(0,i-1)],b=segments[i],c=segments[i+1],d=segments[Math.min(segments.length-1,i+2)];const f=j=>.5*((2*b[j])+(-a[j]+c[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(-a[j]+3*b[j]-3*c[j]+d[j])*u*u*u);return [f(0),f(1)]}
 const track=new Path2D();track.moveTo(...point(0));for(let i=1;i<=180;i++)track.lineTo(...point(i/180));
 ctx.shadowColor=p.glow;ctx.shadowBlur=12;ctx.strokeStyle=p.shadow;ctx.lineWidth=107;ctx.stroke(track);ctx.shadowBlur=0;ctx.strokeStyle=p.main;ctx.lineWidth=95;ctx.stroke(track);ctx.strokeStyle=mix28(p.main,p.light,.43);ctx.lineWidth=54;ctx.stroke(track);ctx.strokeStyle=p.main;ctx.lineWidth=40;ctx.stroke(track);
 for(let i=2;i<79;i++){let t=i/80,[x,y]=point(t),[nx,ny]=point(Math.min(1,t+.006)),a=Math.atan2(ny-y,nx-x);ctx.save();ctx.translate(x,y);ctx.rotate(a);for(let j=-2;j<=2;j++){let yy=j*16+(i%2?8:0);path28(ctx,`M-5 ${yy-8}Q10 ${yy} -5 ${yy+8}`,null,p.shadow+'9e',1.8);path28(ctx,`M-5 ${yy-7}Q3 ${yy} -5 ${yy+3}`,null,p.light+'9e',1)}if(i%4===0){path28(ctx,'M-14 -43L-5 -72 16 -44Z',p.hair,p.shadow,3)}ctx.restore()}
 // Jointed forelegs and talons.
 for(const [x,y,dir] of [[248,425,-1],[507,333,1],[170,632,-1]]){ctx.save();ctx.translate(x,y);ctx.scale(dir,1);path28(ctx,'M0 0Q45 20 66 56L48 102 16 99 35 60 -18 28Z',p.main,p.shadow,5);for(let i=0;i<3;i++)path28(ctx,`M${9+i*16} 94l${7+i*5} 28 11 -23Z`,p.light,p.shadow,2);ctx.restore()}
 pathGrad28(ctx,'M151 665Q96 723 54 698L69 742 129 752 159 711 204 746 187 686Z',p);
 dragonHead28(ctx,p,286,204,1.14);
 if(multi){dragonHead28(ctx,p,453,192,.75);dragonHead28(ctx,p,390,95,.68)}
 ctx.restore()
}
function animal28(ctx,p,kind){
 if(kind==='dragon'||kind==='serpent'){serpent28(ctx,p,kind==='serpent');return}
 if(['phoenix','pterosaur'].includes(kind)){
  wings28(ctx,p,kind);
  pathGrad28(ctx,'M340 186Q385 192 398 246L398 368 425 444 389 550 340 580 291 550 255 444 282 368 282 246Z',p);
  path28(ctx,'M340 488L291 748 340 683 389 748 371 490',p.main,p.shadow,5);
  pathGrad28(ctx,'M309 202Q290 146 325 109L369 101 399 159 383 213 345 233Z',p);
  path28(ctx,'M336 175L276 192 338 215 369 183Z',p.light,p.shadow,4);
  ellipse28(ctx,350,148,10,10,p.eye,p.shadow,3);
  for(const d of [-1,1]){ctx.save();ctx.translate(340,0);ctx.scale(d,1);path28(ctx,'M32 484L65 573 37 608 16 591 35 569 9 501Z',p.light,p.shadow,4);ctx.restore()}
  return
 }
 const long=kind==='giraffe'||kind==='brachio',big=kind==='mammoth'||kind==='ape',cat=kind==='leopard',wolf=kind==='wolf'||kind==='beast';
 ctx.save();ctx.translate(0,long?-30:0);
 pathGrad28(ctx,'M154 448Q132 358 215 321 351 266 486 357L552 429 536 555 452 590 230 585 150 535Z',p);
 for(const [x,y] of [[180,507],[271,523],[446,507],[518,510]]){path28(ctx,`M${x-33} ${y}l15 127 -12 22 63 0 6 -26 -3 -123Z`,p.main,p.shadow,5);path28(ctx,`M${x-18} ${y+138}h57l-4 24h-62Z`,p.hair,p.shadow,3)}
 path28(ctx,'M504 366Q604 300 622 384Q639 455 596 487',null,p.shadow,32);path28(ctx,'M504 366Q604 300 622 384Q639 455 596 487',null,p.main,23);
 if(long)pathGrad28(ctx,'M177 405Q132 342 148 178L178 96 244 103 255 206 238 371 266 409Z',p);
 let headY=long?139:339;
 ctx.translate(201,headY);
 path28(ctx,big?'M-78 -35L-103 -72 -76 -90 -48 -58 43 -58 80 -91 105 -63 86 -17 58 38 -19 67 -74 30Z':'M-70 -32L-77 -86 -35 -64 1 -53 47 -85 65 -29 72 24 29 60 -25 59 -81 17Z',p.hair,p.shadow,4);
 pathGrad28(ctx,'M-59 -34Q-24 -69 27 -40L63 -6 36 40 -14 54 -63 31 -90 8Z',p,-80,-55,70,60);
 path28(ctx,'M-88 5L-25 12 8 36 -17 53 -68 33 -99 19Z',p.light,p.shadow,3);ellipse28(ctx,-92,14,8,5,p.shadow);ellipse28(ctx,-38,-13,11,9,p.eye,p.shadow,3);ellipse28(ctx,-39,-13,3,7,p.shadow);
 if(kind==='mammoth'){path28(ctx,'M-85 12Q-132 73 -85 128L-62 112Q-97 88 -61 33Z',p.main,p.shadow,5);path28(ctx,'M-80 29Q-154 79 -155 39Q-118 54 -91 15Z','#dacfbc',p.shadow,3)}
 if(cat||kind==='giraffe')for(let i=0;i<5;i++)ellipse28(ctx,-30+(i%3)*22,8+Math.floor(i/3)*18,6,5,p.shadow);
 ctx.restore();
 if(cat||kind==='giraffe')for(let i=0;i<26;i++){let x=204+(i*43)%310,y=355+(i*29)%160;ellipse28(ctx,x,y,9,6,p.shadow+'aa')}
}
function hybrid28(ctx,p,sample,box,kind){
 if(['dragon','serpent','wolf','leopard','giraffe','brachio','mammoth','beast'].includes(kind))tail28(ctx,p,kind,true);
 if(['phoenix','pterosaur'].includes(kind))wings28(ctx,p,kind);
 base28(ctx,sample,box,p,'');
 const cx=box.x+box.w/2,ty=box.y,half=Math.max(30,Math.min(63,box.w*.16));
 ctx.save();
 if(kind!=='human'){
 for(let d of [-1,1]){ctx.save();ctx.translate(cx+d*half,ty+box.h*.075);ctx.scale(d,1);
  const horn=(kind==='dragon'||kind==='serpent'||kind==='mammoth')?'M0 12Q45 -4 49 -68Q20 -47 -10 -8Z':'M0 12L12 -56 47 -8 30 26Z';
  pathGrad28(ctx,horn,p,0,-50,35,25);ctx.restore()}
 }
 // Scale/feather bracers and shoulder guards use the colors of the original outfit.
 const shY=ty+box.h*.24;
 for(let d of [-1,1]){ctx.save();ctx.translate(cx+d*box.w*.24,shY);ctx.scale(d,1);
  pathGrad28(ctx,'M-28 -10Q6 -35 36 -6L48 32 13 43 -25 27Z',p,-30,-25,45,40);
  for(let i=0;i<4;i++)path28(ctx,`M${-18+i*12} 4q11 11 17 0M${-18+i*12} 17q11 11 17 0`,null,p.shadow+'c0',2);
  path28(ctx,'M32 22L52 3 45 36Z',p.light,p.shadow,2);ctx.restore()}
 if(kind==='human'){for(let i=0;i<5;i++){let x=cx-63+i*25,y=ty+19-Math.sin(i)*9;ellipse28(ctx,x,y,26,16,p.light,p.shadow,1.5)}}
 ctx.restore()
}
function crest28(ctx,p,box,kind){
 const x=box.x+box.w/2,y=box.y+box.h*.14,hh=Math.max(20,box.h*.074),ww=Math.max(24,Math.min(55,box.w*.15));
 ctx.save();ctx.translate(x,y);ctx.shadowColor=p.glow;ctx.shadowBlur=8;
 if(kind==='mask'||kind==='hollow'||kind==='demon'){path28(ctx,`M${-ww} ${-hh}L0 ${-hh*.72} ${ww} ${-hh} ${ww*.78} 12 0 ${hh*.7} ${-ww*.78} 12Z`,kind==='demon'?p.main:'#e1e4e9',p.shadow,2);for(let s of [-1,1]){ellipse28(ctx,s*ww*.43,0,ww*.18,4,p.eye,p.shadow,2)}}
 else if(kind==='mark'||kind==='sage'){for(let d of [-1,1])path28(ctx,`M${d*ww*.2} -6Q${d*ww} -19 ${d*ww*.7} 10L${d*ww*.4} 17Z`,p.main+'dd',p.shadow,1)}
 else if(kind==='ki'){path28(ctx,`M${-ww} ${-hh}L${-ww*.9} ${-hh*2} ${-ww*.45} ${-hh*1.65} 0 ${-hh*2.35} ${ww*.36} ${-hh*1.7} ${ww*.8} ${-hh*2} ${ww} ${-hh} 0 ${-hh*.7}Z`,p.main+'ab',p.light,2)}
 ctx.restore()
}
function drawForm28(ctx,player,look,form,sample){
 ctx.clearRect(0,0,CW,CH);ctx.lineJoin='round';ctx.lineCap='round';
 const pal=palette28(player,look,form,sample?.color);const kind=form.kind;
 if(kind==='animal'){aura28(ctx,pal,'aura');animal28(ctx,pal,form.species);return pal}
 aura28(ctx,pal,kind);
 if(kind==='ape'){animal28(ctx,pal,'ape');return pal}
 let box=baseBox28(sample,(kind==='armor'||kind==='stand') ? .68 : kind==='giant' ? .94 : .86,kind==='armor'||kind==='stand'?764:788);
 if(kind==='armor'||kind==='stand')ribs28(ctx,pal,kind==='stand');
 if(kind==='wings')wings28(ctx,pal,'phoenix');
 if(kind==='cloak'||kind==='beastAura')for(let j=0;j<4;j++){ctx.save();ctx.translate(CW/2,630);ctx.rotate((j-1.5)*.28);pathGrad28(ctx,'M-13 0Q-110 -100 -45 -246L8 -320Q-3 -147 43 -64L25 0Z',pal,0,-320,0,0);ctx.restore()}
 if(kind==='hybrid'){hybrid28(ctx,pal,sample,box,form.species);return pal}
 base28(ctx,sample,box,pal,kind);
 if(['mask','hollow','mark','sage','ki','demon'].includes(kind))crest28(ctx,pal,box,kind);
 if(kind==='blade'){ctx.save();ctx.translate(520,505);ctx.rotate(.32);pathGrad28(ctx,'M-8 84H8L13 -214 0 -249 -13 -214Z',pal,0,-240,0,80);path28(ctx,'M-31 60H31V75H-31Z',pal.hair,pal.light,3);ctx.restore()}
 if(['armor','stand','gate','element','cloak','beastAura'].includes(kind)){ctx.save();ctx.globalCompositeOperation='screen';for(let d of [-1,1]){let x=340+d*box.w*.34,y=box.y+box.h*.36;path28(ctx,`M${x} ${y}q${d*50} 60 ${d*18} 141l${-d*22} 49`,null,pal.light+'7b',3)}ctx.restore()}
 return pal
}
let cachedOwner=null,cachedSource=null,cachedSample=null,artCache28=new Map();
async function loadApproved28(src){
 if(!src)return null;
 return new Promise(resolve=>{const im=new Image(),timer=setTimeout(()=>resolve(null),2100);im.onload=()=>{clearTimeout(timer);resolve(sample28(im))};im.onerror=()=>{clearTimeout(timer);resolve(null)};im.src=src});
}
async function formArt28(owner,form){
 let src=choosePlayer16()?.src||null;
 if(cachedOwner!==owner||cachedSource!==src){cachedOwner=owner;cachedSource=src;cachedSample=null;artCache28.clear()}
 const key=JSON.stringify([form.id,form.species,owner.name,owner.look,owner.clothes12,owner.story,owner.fruitChoice]);
 if(artCache28.has(key))return artCache28.get(key);
 let sample=cachedSample||await loadApproved28(src);
 if(cachedOwner===owner&&cachedSource===src)cachedSample=sample;
 let canvas=document.createElement('canvas');canvas.width=CW;canvas.height=CH;
 let ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas indisponível');
 let v=playerLook07(),pal=drawForm28(ctx,owner,v,form,sample),result={url:canvas.toDataURL('image/png'),color:pal.main,base:!!sample};
 if(cachedOwner===owner&&cachedSource===src){if(artCache28.size>=8)artCache28.delete(artCache28.keys().next().value);artCache28.set(key,result)}
 return result;
}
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
 if(active)h=h.replace(/<small class="spriteStatus13">[\s\S]*?<\/small>/, '<small class="spriteStatus13 am28-current">'+esc(active.name)+'</small>');
 if(b.amAnimating28){
  let color=hex28(b.amArt28?.color,'#73caff');
  h=h.replace('<div class="fighter" id="playerSprite">','<div class="fighter am28-reveal" id="playerSprite" style="--am28-color:'+color+'"><div class="am28-fx" aria-hidden="true"><div class="am28-ring"></div><div class="am28-ring am28-ring-two"></div>'+Array.from({length:12},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'<div class="am28-flash"></div></div>');
 }
 if(!b.ended&&available.length){
  const preferred=available.some(f=>f.id===b.amForm28)?b.amForm28:available[available.length-1].id;
  const controls='<div class="card am28-controls"><div class="row spread"><b>Transformações</b><small class="gold">Ação livre · não passa o turno</small></div><div class="am28-actions"><select id="am28-form" aria-label="Escolher transformação" '+((busy||used)?'disabled':'')+'>'+available.map(f=>'<option value="'+esc(f.id)+'" '+(f.id===preferred?'selected':'')+'>'+esc(f.name)+'</option>').join('')+'</select>'+btn(busy?'Transformando…':'Transformar',"transform28(document.getElementById('am28-form').value)",busy||used||p.en<15,true)+(b.form?btn('Voltar à forma base',"transform28('base')",busy||used):'')+'</div><small>'+ (active?'Ativa: '+esc(active.name)+' · ':'') +'15 EN para ativar/trocar · +35% de dano · 8% EN por turno'+(used?' · Transformação já realizada neste turno.':'')+'</small></div>';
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
window.transform28=async function(id){
 const b=battle,owner=p;if(!b||b.ended||!owner||owner.hp<=0||b.amPending28||b.amAnimating28||b.amTransformTurn28===b.turn)return;
 const f=id==='base'?null:forms28().find(v=>v.id===id);
 if(id!=='base'&&!f)return;
 if(!f&&!b.form||f&&b.form&&b.amForm28===f.id)return;
 if(f&&owner.en<15)return say('Energia insuficiente para a transformação.');
 b.amPending28=true;render();
 let art=null;
 try{if(f)art=await formArt28(owner,f)}catch(err){console.warn('Visual de transformação indisponível',err);}
 if(battle!==b||p!==owner||b.ended){b.amPending28=false;return}
 if(f&&owner.en<15){b.amPending28=false;render();return say('Energia insuficiente.')}
 if(f&&!art){b.amPending28=false;render();return say('Não foi possível preparar a imagem da forma. Tente novamente.')}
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
window.AM_BUILD=VERSION;window.AM_RELEASE='Multiverso · transformações';document.title='Anime Multiverse — V28 · Transformações';render();
})();
