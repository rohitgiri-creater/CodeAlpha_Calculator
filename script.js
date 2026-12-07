// Simple calculator: no eval(), calculates one operation at a time.
const out=document.getElementById('out'), expr=document.getElementById('expr');
let cur='0', prev=null, op=null, fresh=false;
const sym={'+':'+','-':'−','*':'×','/':'÷'};

function fmt(n){return String(+parseFloat(n.toPrecision(12)))}
function render(){out.classList.remove('err');out.textContent=cur;expr.textContent=prev!==null&&op?`${prev} ${sym[op]}${fresh?'':' '+cur}`:''}
function calc(a,b,o){a=parseFloat(a);b=parseFloat(b);
  switch(o){case '+':return a+b;case '-':return a-b;case '*':return a*b;
    case '/':if(b===0)throw new Error('Cannot divide by zero');return a/b}}
function error(msg){cur='0';prev=null;op=null;fresh=false;out.textContent=msg;out.classList.add('err');expr.textContent=''}

function press(a,v){
  try{
    if(a==='num'){ if(fresh||cur==='0'){cur=v;fresh=false}else if(cur.length<15)cur+=v }
    else if(a==='dot'){ if(fresh){cur='0.';fresh=false}else if(!cur.includes('.'))cur+='.' }
    else if(a==='op'){
      if(op&&!fresh){cur=fmt(calc(prev,cur,op))}
      prev=cur;op=v;fresh=true
    }
    else if(a==='eq'){
      if(op===null)return;
      const r=fmt(calc(prev,cur,op));expr.textContent=`${prev} ${sym[op]} ${cur} =`;
      cur=r;prev=null;op=null;fresh=true;out.classList.remove('err');out.textContent=cur;return
    }
    else if(a==='clear'){cur='0';prev=null;op=null;fresh=false}
    else if(a==='back'){ if(!fresh){cur=cur.length>1?cur.slice(0,-1):'0'} }
    else if(a==='percent'){cur=fmt(parseFloat(cur)/100)}
    render();
  }catch(e){error(e.message)}
}

document.querySelector('.keys').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(b)press(b.dataset.a,b.dataset.v);
});
document.addEventListener('keydown',e=>{
  const k=e.key;
  if(/^[0-9]$/.test(k))press('num',k);
  else if('+-*/'.includes(k)){e.preventDefault();press('op',k)}
  else if(k==='.'||k===',')press('dot');
  else if(k==='Enter'||k==='='){e.preventDefault();press('eq')}
  else if(k==='Backspace')press('back');
  else if(k==='Escape'||k==='Delete')press('clear');
  else if(k==='%')press('percent');
});
