/* ==========================================================================
   PSICOTECH — MODO CLARO / ESCURO
   Carregado no <head> para a página já abrir no tema certo (sem "piscar").
   Guarda só a preferência de cor no navegador. O login não é alterado.
   ========================================================================== */
(function(){
  var CHAVE='psicotech-tema';
  var raiz=document.documentElement;

  function lerTema(){
    try{return localStorage.getItem(CHAVE)==='dark'?'dark':'light';}catch(e){return 'light';}
  }
  function aplicar(tema){
    raiz.setAttribute('data-theme',tema);
    var texto=tema==='dark'?'Ativar modo claro':'Ativar modo escuro';
    document.querySelectorAll('.botao-tema').forEach(function(b){
      b.setAttribute('aria-label',texto);
      b.title=texto;
    });
  }
  function alternar(){
    var novo=raiz.getAttribute('data-theme')==='dark'?'light':'dark';
    try{localStorage.setItem(CHAVE,novo);}catch(e){}
    aplicar(novo);
  }

  var ICONES=
    '<svg class="icone-lua" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 13.5A9 9 0 1 1 10.5 3a7 7 0 0 0 10.5 10.5z"/></svg>'+
    '<svg class="icone-sol" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function criarBotao(){
    var b=document.createElement('button');
    b.type='button';
    b.className='botao-tema';
    b.innerHTML=ICONES;
    b.addEventListener('click',alternar);
    return b;
  }

  /* marca quando o login está na tela, para o fundo dele continuar o original */
  function vigiarLogin(){
    var login=document.getElementById('scr-login');
    if(!login)return;
    function marcar(){
      var visivel=login.classList.contains('active')&&document.getElementById('fullbleed-wrap').style.display!=='none';
      raiz.classList.toggle('na-tela-login',visivel);
    }
    var olho=new MutationObserver(marcar);
    olho.observe(login,{attributes:true,attributeFilter:['class']});
    olho.observe(document.getElementById('fullbleed-wrap'),{attributes:true,attributeFilter:['style']});
    marcar();
  }

  aplicar(lerTema());

  document.addEventListener('DOMContentLoaded',function(){
    /* menus das páginas públicas */
    document.querySelectorAll('.full-bleed.tema .landing__nav').forEach(function(nav){
      var grupo=nav.lastElementChild;
      grupo.insertBefore(criarBotao(),grupo.firstChild);
    });
    /* Privacidade e Termos */
    ['scr-privacy','scr-terms'].forEach(function(id){
      var tela=document.getElementById(id);
      if(tela)tela.appendChild(criarBotao());
    });
    /* área logada: ao lado do botão de sair */
    var sair=document.getElementById('ic-logout-btn');
    if(sair)sair.parentNode.insertBefore(criarBotao(),sair);

    aplicar(lerTema());
    vigiarLogin();
  });

  /* mantém abas diferentes com o mesmo tema */
  window.addEventListener('storage',function(e){if(e.key===CHAVE)aplicar(lerTema());});
})();
