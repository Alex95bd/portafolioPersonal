(function(){
  var log=document.getElementById('log'),btn=document.getElementById('rerun'),timer=null;
  var logo=document.querySelector('.hero-brand-mark'),logoTimer=null;
  var executed=document.getElementById('tests-executed');
  var buildStatus=document.getElementById('build-status'),buildLabel=document.getElementById('build-label');
  var buildSummary=document.getElementById('build-summary');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tests=[
    ['EjemploServiceTest','validarOperacion'],
    ['EjemploControllerTest','validarRespuestaHttp'],
    ['EjemploRepositoryTest','consultarRegistro']
  ];
  function line(h){log.insertAdjacentHTML('beforeend',h+'\n')}
  function run(){
    clearTimeout(timer);log.innerHTML='';
    executed.textContent='0';
    buildStatus.classList.add('is-running');
    buildLabel.textContent='DEMO EN PROCESO';
    buildSummary.classList.add('is-running');
    buildSummary.innerHTML='<span class="summary-icon" aria-hidden="true">…</span><strong>DEMO SIMULADA</strong><span>No ejecuta pruebas reales.</span>';
    line('<span class="cy">[DEMO]</span> Secuencia visual de ejemplo; no se ejecuta Maven.');
    var i=0;
    function next(){
      if(i<tests.length){
        var t=tests[i++];
        line('<span class="ok">  ✔ EJEMPLO</span> '+t[0]+'.'+t[1]);
        executed.textContent=i;
        reduce?next():timer=setTimeout(next,520);
      }else{
        buildStatus.classList.remove('is-running');
        buildLabel.textContent='DEMO FINALIZADA';
        buildSummary.classList.remove('is-running');
        buildSummary.innerHTML='<span class="summary-icon" aria-hidden="true">✓</span><strong>DEMO FINALIZADA</strong><span>La secuencia visual terminó; no representa resultados reales.</span>';
      }
    }
    reduce?next():timer=setTimeout(next,450);
  }
  function animateLogo(){
    if(reduce||!logo)return;
    clearTimeout(logoTimer);
    logo.classList.remove('is-animating');
    void logo.offsetWidth;
    logo.classList.add('is-animating');
    logoTimer=setTimeout(function(){logo.classList.remove('is-animating')},950);
  }
  btn.addEventListener('click',function(){run();animateLogo()});
  if(logo)logo.addEventListener('click',animateLogo);
  run();
})();
