const COLORS=['red','green','blue','yellow']
const SPECIALS=['skip','reverse','draw2']
let deck=[],discard=[]
let playerHand=[],cpuHand=[]
let currentPlayer='player'

function buildDeck(){
  deck=[]
  for(let c of COLORS){
    for(let i=0;i<=9;i++) deck.push({color:c,value:String(i)})
    for(let s of SPECIALS) deck.push({color:c,value:s}), deck.push({color:c,value:s})
  }
  for(let i=0;i<4;i++) deck.push({color:'wild',value:'wild'}), deck.push({color:'wild',value:'wild4'})
  deck.push({color:'fnaf',value:'animatronic'})
}

function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}

function draw(n=1){const arr=[];for(let i=0;i<n;i++){if(deck.length===0){deck=shuffleRefill();}arr.push(deck.pop())}return arr}

function shuffleRefill(){let top=discard.pop();let newDeck=discard.splice(0).concat([]);shuffle(newDeck);discard=[top];return newDeck}

function startGame(){buildDeck();shuffle(deck);playerHand=[];cpuHand=[];for(let i=0;i<7;i++){playerHand.push(...draw(1));cpuHand.push(...draw(1))}discard.push(deck.pop());render()}

function render(){document.getElementById('cpu-count').textContent=cpuHand.length;renderHand();renderCenter();log('Turno: '+currentPlayer)}

function renderHand(){const handEl=document.getElementById('hand');handEl.innerHTML='';playerHand.forEach((card,idx)=>{const el=document.createElement('div');el.className='card '+card.color;el.dataset.idx=idx;el.innerHTML=`<div class="top">${card.color}</div><div class="big">${card.value}</div>`;el.onclick=()=>playCard(idx);handEl.appendChild(el)})}

function renderCenter(){const discardEl=document.getElementById('discard');const top=discard[discard.length-1];discardEl.textContent=top? top.value+' ('+top.color+')':'--';document.getElementById('deck').onclick=()=>{playerDraw()} }

function canPlay(card,top){if(!top) return true;return card.color===top.color||card.value===top.value||card.color==='wild'||card.color==='fnaf'}

function playCard(idx){if(currentPlayer!=='player') return;const card=playerHand[idx];const top=discard[discard.length-1];if(!canPlay(card,top))return log('No puedes jugar esa carta');playerHand.splice(idx,1);discard.push(card);log('Has jugado: '+card.value+' ('+card.color+')');applyEffect(card,'player');checkWin();currentPlayer='cpu';render();setTimeout(cpuTurn,800)}

function playerDraw(){if(currentPlayer!=='player') return;playerHand.push(...draw(1));log('Robaste 1 carta');render();currentPlayer='cpu';setTimeout(cpuTurn,800)}

function applyEffect(card,owner){if(card.value==='skip'){log('Siguiente jugador pierde turno');if(owner==='player')currentPlayer='player';else currentPlayer='cpu'}
else if(card.value==='reverse'){log('Reverse played');if(owner==='player')currentPlayer='player';else currentPlayer='cpu'}
else if(card.value==='draw2'){const target=(owner==='player')?cpuHand:playerHand;target.push(...draw(2));log('Se robaron 2 cartas')}
else if(card.value==='wild'){if(owner==='player'){const col=prompt('Elige color: red, green, blue, yellow')||'red';discard[discard.length-1].color=col}else{discard[discard.length-1].color=COLORS[Math.floor(Math.random()*4)]}}
else if(card.value==='wild4'){const target=(owner==='player')?cpuHand:playerHand;target.push(...draw(4));if(owner==='player'){const col=prompt('Elige color: red, green, blue, yellow')||'red';discard[discard.length-1].color=col}else{discard[discard.length-1].color=COLORS[Math.floor(Math.random()*4)]}}
else if(card.value==='animatronic'){log('¡Animatronic Attack! El objetivo descarta una carta al azar');const target=(owner==='player')?cpuHand:playerHand;if(target.length>0){const r=Math.floor(Math.random()*target.length);target.splice(r,1)}}
}

function cpuTurn(){render();if(currentPlayer!=='cpu') return;const top=discard[discard.length-1];let idx=cpuHand.findIndex(c=>canPlay(c,top));if(idx===-1){cpuHand.push(...draw(1));log('CPU roba');currentPlayer='player';render();return}else{const card=cpuHand.splice(idx,1)[0];discard.push(card);log('CPU juega '+card.value+' ('+card.color+')');applyEffect(card,'cpu');checkWin();currentPlayer='player';render();}}

function checkWin(){if(cpuHand.length===0){log('CPU gana! Reiniciando...');setTimeout(startGame,1500)}if(playerHand.length===0){log('¡Has ganado! Reiniciando...');setTimeout(startGame,1500)} }

function log(msg){const m=document.getElementById('messages');const time=new Date().toLocaleTimeString();m.innerHTML=`<div>[${time}] ${msg}</div>`+m.innerHTML}

document.getElementById('btn-draw').onclick=()=>playerDraw()
document.getElementById('btn-say-uno').onclick=()=>log('¡UNO!')
startGame()
