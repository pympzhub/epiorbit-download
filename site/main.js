(function(){
 const btn=document.getElementById('lang');
 if(!btn)return;
 let lang='pt';
 function apply(next){
  lang=next;document.documentElement.lang=lang==='pt'?'pt-PT':'en';btn.textContent=lang==='pt'?'EN':'PT';
  document.querySelectorAll('[data-pt][data-en]').forEach(el=>{const value=el.getAttribute('data-'+lang); if(!value)return; if(el.tagName==='H1' && value.includes('<em>')) el.innerHTML=value; else el.textContent=value;});
  document.title=lang==='pt'?'EpiOrbit — O teu universo de séries, anime e filmes':'EpiOrbit — Your universe of series, anime and movies';
 }
 btn.addEventListener('click',()=>apply(lang==='pt'?'en':'pt'));
 apply('pt');
})();
