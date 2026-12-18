// PIX estático com valor preenchido no payload. A confirmação do pagamento não é automática.
const PIX_KEY='+5562984346717';
const MERCHANT='KARLA KARICIA ROCHA VIEIRA';
const CITY='APARECIDA DE GOIANIA';
const WHATSAPP='556284346717';
const amounts=[20,50,80,100,150,200,250,300];
const amountBox=document.getElementById('amounts');
const payment=document.getElementById('payment');
let currentAmount=0,currentPayload='';
function field(id,value){return id+String(value.length).padStart(2,'0')+value}
function crc16(payload){let crc=0xFFFF;for(let i=0;i<payload.length;i++){crc^=payload.charCodeAt(i)<<8;for(let j=0;j<8;j++)crc=(crc&0x8000)?((crc<<1)^0x1021):(crc<<1);crc&=0xFFFF;}return crc.toString(16).toUpperCase().padStart(4,'0')}
function pixPayload(amount){
 // Payload PIX estático no padrão EMV/BR Code (com valor definido).
 const gui=field('00','br.gov.bcb.pix');
 const key=field('01',PIX_KEY);
 const merchantAccount=field('26',gui+key);
 const additional=field('05','***');
 let p=field('00','01')+field('01','11')+merchantAccount+field('52','0000')+field('53','986')+field('54',amount.toFixed(2))+field('58','BR')+field('59',MERCHANT.slice(0,25))+field('60','APARECIDA GO')+field('62',additional)+'6304';
 return p+crc16(p);
}
function brl(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function selectAmount(value){currentAmount=value;currentPayload=pixPayload(value);document.getElementById('chosenTitle').textContent=brl(value);document.getElementById('qrcode').innerHTML='';payment.hidden=false;document.getElementById('copyStatus').textContent='';if(window.QRCode){new QRCode(document.getElementById('qrcode'),{text:currentPayload,width:220,height:220,colorDark:'#241b16',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});}else{document.getElementById('qrcode').textContent='Não foi possível carregar o gerador de QR Code. Verifique sua conexão.';}payment.scrollIntoView({behavior:'smooth',block:'center'});}
amounts.forEach(v=>{const b=document.createElement('button');b.className='amount-button';b.textContent=brl(v);b.addEventListener('click',()=>selectAmount(v));amountBox.appendChild(b)});
document.getElementById('customBtn').addEventListener('click',()=>{const raw=document.getElementById('customAmount').value.replace(',','.');const value=Number(raw);const err=document.getElementById('customError');if(!Number.isFinite(value)||value<20||value>300){err.textContent='Digite um valor entre R$ 20,00 e R$ 300,00.';return;}if(Math.round(value*100)!==value*100){err.textContent='Use no máximo duas casas decimais.';return;}err.textContent='';selectAmount(value)});
document.getElementById('copyPix').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(currentPayload);document.getElementById('copyStatus').textContent='Código PIX copiado!';}catch(e){document.getElementById('copyStatus').textContent='Seu navegador não permitiu copiar. Use a opção de copiar pelo QR Code ou selecione o código no computador.';}});
document.getElementById('sendMessage').addEventListener('click',(event)=>{const msg=`Olá, Karla e Ibson! Fiz uma contribuição de ${brl(currentAmount)} para a viagem do casal. Meu nome é: _____. Minha mensagem para vocês: _____.`;event.currentTarget.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;event.currentTarget.target='_blank';event.currentTarget.rel='noopener noreferrer';});
