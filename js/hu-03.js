/**
 * HU-03: Ejercicios guiados de respiración sin iniciar sesión.
 * Controla el modal, el temporizador y las fases Inhala / Sostén / Exhala.
 */
(function(){
  var modal=document.getElementById('modal-respiracion'),
      circulo=document.getElementById('circulo-respiracion'),
      indicador=document.getElementById('texto-indicador'),
      tiempo=document.getElementById('modal-tiempo'),
      titulo=document.getElementById('modal-titulo'),
      categoria=document.getElementById('modal-categoria'),
      instruccion=document.getElementById('modal-instruccion'),
      btnDetener=document.getElementById('btn-detener'),
      btnCerrar=document.getElementById('cerrar-modal');
  var RITMOS={
    'Alivio rápido':[4,2,6],
    'Respiración consciente':[4,4,4],
    'Meditación corta':[4,0,4],
    'Pausa activa':[3,0,3],
    'Antes de dormir':[4,7,8]
  };
  var timer=null, tick=null, fin=0, disparador=null, activo=false;

  function fmt(ms){var s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
  function limpiar(){clearTimeout(timer);clearInterval(tick);activo=false;}

  function fase(fases,i){
    if(!activo) return;
    if(Date.now()>=fin){return terminar();}
    var f=fases[i%fases.length];
    indicador.textContent=f.texto;
    circulo.style.transitionDuration=f.seg+'s';
    circulo.classList.remove('inhala','sosten','exhala');
    circulo.classList.add(f.clase);
    timer=setTimeout(function(){fase(fases,i+1);},f.seg*1000);
  }

  function terminar(){
    limpiar();
    indicador.textContent='¡Listo!';
    circulo.style.transitionDuration='1s';
    circulo.classList.remove('inhala','sosten','exhala');
    tiempo.textContent='';
    instruccion.textContent='Has completado el ejercicio. Tómate un momento antes de continuar.';
    btnDetener.textContent='Cerrar';
  }

  function abrir(a){
    var d=a.dataset, r=RITMOS[d.titulo]||[4,4,4], ini=r[0], sos=r[1], exh=r[2];
    var num=a.closest('.card')&&a.closest('.card').querySelector('.card__num');
    disparador=a;
    titulo.textContent=d.titulo;
    categoria.textContent='Ejercicio guiado'+(num?' · '+num.textContent.trim():'');
    instruccion.textContent='Sigue el ritmo del círculo para liberar tensión.';
    btnDetener.textContent='Detener ejercicio';
    indicador.textContent='Prepárate...';
    circulo.style.transitionDuration='0s';
    circulo.classList.remove('inhala','sosten','exhala');
    modal.style.display='flex';
    modal.classList.add('abierto');
    document.body.classList.add('modal-abierto');
    btnDetener.focus();

    var fases=[{texto:'Inhala',seg:ini,clase:'inhala'}];
    if(sos>0) fases.push({texto:'Sostén',seg:sos,clase:'sosten'});
    fases.push({texto:'Exhala',seg:exh,clase:'exhala'});

    limpiar(); activo=true;
    fin=Date.now()+(+d.tiempo)*60000+2000;
    tiempo.textContent=fmt(fin-Date.now()-2000);
    tick=setInterval(function(){tiempo.textContent=fmt(fin-Date.now()-2000);},500);
    timer=setTimeout(function(){void circulo.offsetWidth;fase(fases,0);},2000);
  }

  function cerrar(){
    limpiar();
    modal.classList.remove('abierto');
    modal.style.display='none';
    document.body.classList.remove('modal-abierto');
    if(disparador) disparador.focus();
  }

  document.querySelectorAll('.btn-iniciar-ejercicio').forEach(function(a){
    a.addEventListener('click',function(e){e.preventDefault();abrir(a);});
  });
  btnDetener.addEventListener('click',cerrar);
  btnCerrar.addEventListener('click',cerrar);
  modal.addEventListener('click',function(e){if(e.target===modal) cerrar();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('abierto')) cerrar();});
})();
