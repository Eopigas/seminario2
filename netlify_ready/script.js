
function login(){
  const u=document.getElementById('user').value;
  const p=document.getElementById('pass').value;
  if(u==='aluno' && p==='123'){
    localStorage.setItem('auth','1');
    window.location='menu.html';
  } else {
    document.getElementById('erro').textContent='Usuário ou senha incorretos';
  }
}
function checkAuth(){
  if(localStorage.getItem('auth')!=='1') window.location='index.html';
}
function enviarMsg(){
  const box=document.getElementById('chatbox');
  const m=document.getElementById('msg').value;
  if(!m) return;
  box.innerHTML+=`<p><b>Você:</b> ${m}</p>`;
  document.getElementById('msg').value='';
  let resp="Poderia repetir?";
  if(m.toLowerCase().includes("invest")) resp="Investimentos são aplicações financeiras destinadas a rentabilidade.";
  if(m.toLowerCase().includes("risco")) resp="O risco depende do tipo de investimento escolhido.";
  box.innerHTML+=`<p><b>Consultor:</b> ${resp}</p>`;
  box.scrollTop=box.scrollHeight;
}
function addInvest(){
  const nome=document.getElementById('invNome').value;
  const val=document.getElementById('invValor').value;
  if(!nome||!val) return;
  let lista=JSON.parse(localStorage.getItem('invest')||"[]");
  lista.push({nome,val});
  localStorage.setItem('invest',JSON.stringify(lista));
  carregarInvestimentos();
}
function carregarInvestimentos(){
  let lista=JSON.parse(localStorage.getItem('invest')||"[]");
  const ul=document.getElementById('listaInv');
  ul.innerHTML='';
  lista.forEach((x,i)=>{
    ul.innerHTML+=`<li>${x.nome} - ${x.val}% <button onclick="delInv(${i})">X</button></li>`;
  });
}
function delInv(i){
  let lista=JSON.parse(localStorage.getItem('invest')||"[]");
  lista.splice(i,1);
  localStorage.setItem('invest',JSON.stringify(lista));
  carregarInvestimentos();
}
