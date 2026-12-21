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
