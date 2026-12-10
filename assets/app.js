(function(){
  var cfg = window.MELOWAVE_CONFIG || {};
  function isTodo(v){ return !v || String(v).indexOf("TODO") !== -1; }
  var modal = document.getElementById("soon-modal");
  var modalText = document.getElementById("soon-text");
  function openSoon(kind){
    if(!modal) return;
    modalText.textContent = kind === "trial"
      ? "L'essai gratuit 14 jours arrive très bientôt : le téléchargement sera activé dès que le fichier d'installation final sera publié. Écris à " + (cfg.SUPPORT_EMAIL||"") + " pour être prévenu au lancement."
      : "L'achat ouvre très bientôt : le paiement sécurisé (TVA incluse, gérée par le marchand officiel) sera activé dès la mise en vente. En attendant, l'essai gratuit 14 jours te permettra de tout tester. Écris à " + (cfg.SUPPORT_EMAIL||"") + " pour être prévenu.";
    modal.classList.add("open");
  }
  document.querySelectorAll("[data-checkout]").forEach(function(el){
    if(isTodo(cfg.CHECKOUT_URL)){
      el.addEventListener("click", function(e){ e.preventDefault(); openSoon("buy"); });
      el.setAttribute("aria-disabled","true");
    } else {
      el.setAttribute("href", cfg.CHECKOUT_URL);
    }
  });
  document.querySelectorAll("[data-trial]").forEach(function(el){
    if(isTodo(cfg.TRIAL_DOWNLOAD_URL)){
      el.addEventListener("click", function(e){ e.preventDefault(); openSoon("trial"); });
      el.setAttribute("aria-disabled","true");
    } else {
      el.setAttribute("href", cfg.TRIAL_DOWNLOAD_URL);
    }
  });
  if(modal){
    modal.addEventListener("click", function(e){ if(e.target===modal) modal.classList.remove("open"); });
    var close=document.getElementById("soon-close");
    if(close) close.addEventListener("click", function(){ modal.classList.remove("open"); });
  }
  // --- Démo A/B ---
  var player=document.getElementById("demo-player");
  var btns=document.querySelectorAll("[data-demo]");
  if(player && btns.length){
    btns.forEach(function(b){
      b.addEventListener("click", function(){
        btns.forEach(function(x){x.classList.remove("active");});
        b.classList.add("active");
        var pos=player.currentTime||0; var wasPlaying=!player.paused;
        player.src=b.getAttribute("data-demo");
        player.addEventListener("loadedmetadata", function h(){
          try{ player.currentTime=Math.min(pos, player.duration||pos); }catch(e){}
          if(wasPlaying) player.play();
          player.removeEventListener("loadedmetadata", h);
        });
      });
    });
  }
  // --- Aperçu plugin interactif (maquette) ---
  var retune=document.getElementById("mock-retune");
  var amount=document.getElementById("mock-amount");
  var formant=document.getElementById("mock-formant");
  function bindKnob(input, knobId, outId, fmt){
    if(!input) return;
    var knob=document.getElementById(knobId), out=document.getElementById(outId);
    function upd(){
      var v=parseFloat(input.value);
      var min=parseFloat(input.min), max=parseFloat(input.max);
      var rot=-135 + 270*((v-min)/(max-min));
      if(knob) knob.style.setProperty("--rot", rot+"deg");
      if(out) out.textContent=fmt(v);
      drawCurve();
    }
    input.addEventListener("input", upd); upd();
  }
  function drawCurve(){
    var svg=document.getElementById("pitch-path");
    var target=document.getElementById("target-path");
    if(!svg) return;
    var r=retune?parseFloat(retune.value):80;
    var a=amount?parseFloat(amount.value)/100:0.85;
    // Courbe entrante fausse (fixe) et courbe corrigée (approche la cible selon Retune/Amount)
    var raw=[62,58,66,55,70,60,57,64,59,68,61,56,63];
    var W=600,H=110, mid=55;
    function pts(arr){ return arr.map(function(y,i){ return (i*(W/(arr.length-1))).toFixed(1)+","+(y).toFixed(1); }).join(" "); }
    var rawY=raw.map(function(v){ return H-v; });
    var k=1-a*(r<20?1: Math.max(0.25, 1-(r/400)*0.7));
    var corrY=rawY.map(function(y){ return mid + (y-mid)*k; });
    svg.setAttribute("points", pts(corrY));
    if(target) target.setAttribute("points", pts(rawY.map(function(){return mid;})));
    var centsEl=document.getElementById("mock-cents");
    if(centsEl) centsEl.textContent = (r<20? "0 cent (snap)" : "+"+Math.round(38*k)+" cents → cible");
  }
  bindKnob(retune,"knob-retune","out-retune",function(v){return v+" ms";});
  bindKnob(amount,"knob-amount","out-amount",function(v){return v+" %";});
  bindKnob(formant,"knob-formant","out-formant",function(v){return (v>0?"+":"")+v+" st";});
  var keySel=document.getElementById("mock-key"), scaleSel=document.getElementById("mock-scale"), tgt=document.getElementById("mock-target");
  function updTarget(){ if(tgt && keySel && scaleSel) tgt.textContent = keySel.value+" · "+scaleSel.value; }
  if(keySel) keySel.addEventListener("change",updTarget);
  if(scaleSel) scaleSel.addEventListener("change",updTarget);
  updTarget(); drawCurve();
})();
