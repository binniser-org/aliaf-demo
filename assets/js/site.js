(function(){
  var d=document, h=d.documentElement;
  // header shadow
  var hdr=d.querySelector('.hdr');
  function onS(){ if(hdr) hdr.classList.toggle('scrolled', window.scrollY>8); }
  window.addEventListener('scroll', onS, {passive:true}); onS();
  // mobile nav
  var b=d.querySelector('.burger'), nav=d.querySelector('.nav');
  if(b&&nav) b.addEventListener('click', function(){ var o=nav.classList.toggle('open'); b.setAttribute('aria-expanded', o); d.body.style.overflow=o?'hidden':''; });
  // reveal
  var els=[].slice.call(d.querySelectorAll('.rv'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); }, {rootMargin:'0px 0px -8% 0px', threshold:.08});
    els.forEach(function(e){ io.observe(e); });
  } else els.forEach(function(e){ e.classList.add('in'); });
  // gallery
  d.querySelectorAll('.thumbs button').forEach(function(t){
    t.addEventListener('click', function(){
      var m=d.querySelector('.pd-gal .main img'); if(!m) return;
      d.querySelectorAll('.thumbs button').forEach(function(x){x.classList.remove('on');}); t.classList.add('on');
      m.style.opacity=0; setTimeout(function(){ m.src=t.dataset.src; m.classList.toggle('photo-mode', t.dataset.mode==='photo'); m.style.opacity=1; }, 180);
    });
  });
  // language toggle (AR default, EN via data-en)
  var toast=d.createElement('div'); toast.className='toast'; d.body.appendChild(toast);
  function say(t){ toast.textContent=t; toast.classList.add('show'); clearTimeout(say.t); say.t=setTimeout(function(){toast.classList.remove('show');}, 2600); }
  function apply(lang){
    var en=lang==='en';
    h.lang=en?'en':'ar'; h.dir=en?'ltr':'rtl';
    d.querySelectorAll('[data-en]').forEach(function(el){
      if(el.dataset.ar===undefined) el.dataset.ar=el.innerHTML;
      el.innerHTML = en ? el.dataset.en : el.dataset.ar;
    });
    d.querySelectorAll('iframe[data-en-src]').forEach(function(el){
      if(el.dataset.arSrc===undefined) el.dataset.arSrc=el.getAttribute('src');
      var want = en ? el.dataset.enSrc : el.dataset.arSrc;
      if(el.getAttribute('src')!==want) el.setAttribute('src', want);
    });
    d.querySelectorAll('[data-en-ph]').forEach(function(el){
      if(el.dataset.arPh===undefined) el.dataset.arPh=el.placeholder;
      el.placeholder = en ? el.dataset.enPh : el.dataset.arPh;
    });
    d.querySelectorAll('[data-en-title]').forEach(function(el){
      if(el.dataset.arTitle===undefined) el.dataset.arTitle=el.getAttribute('title')||'';
      el.setAttribute('title', en ? el.dataset.enTitle : el.dataset.arTitle);
    });
    if(h.dataset.arDoctitle===undefined) h.dataset.arDoctitle=d.title;
    if(h.dataset.titleEn) d.title = en ? h.dataset.titleEn : h.dataset.arDoctitle;
    var md=d.querySelector('meta[name="description"]');
    if(md){ if(md.dataset.arDesc===undefined) md.dataset.arDesc=md.getAttribute('content')||''; if(md.dataset.descEn) md.setAttribute('content', en?md.dataset.descEn:md.dataset.arDesc); }
    var l=d.querySelector('.lang'); if(l) l.textContent = en ? 'ع' : 'EN';
  }
  var q=(location.search.match(/[?&]lang=(en|ar)\b/)||[])[1];
  var cur=q||localStorage.getItem('aliaf-lang')||'ar';
  if(q){ try{ localStorage.setItem('aliaf-lang', q); }catch(e){} }
  apply(cur);
  var lb=d.querySelector('.lang');
  if(lb) lb.addEventListener('click', function(){
    cur = cur==='en' ? 'ar' : 'en'; try{ localStorage.setItem('aliaf-lang', cur); }catch(e){} apply(cur);
    if(/[?&]lang=/.test(location.search) && history.replaceState){ var u=new URL(location.href); u.searchParams.set('lang', cur); history.replaceState(null,'',u); }
    if(cur==='en' && !d.body.hasAttribute('data-full-en')) say('English for this page is in progress (demo)');
  });
  // demo form
  var f=d.querySelector('form.f');
  if(f) f.addEventListener('submit', function(e){ e.preventDefault(); say(h.lang==='en'?'Demo only — form not connected yet':'ديمو فقط — النموذج غير مربوط حالياً'); });
})();

/* dec 16: awards lightbox */
(function(){
  var d=document, h=d.documentElement;
  var cards=[].slice.call(d.querySelectorAll('[data-award]'));
  var lb=d.getElementById('aw-lb');
  if(!cards.length || !lb) return;
  var img=lb.querySelector('img'), cap=lb.querySelector('figcaption'), cur=0, last=null;
  function isEn(){ return h.lang==='en'; }
  function show(i){
    cur=(i+cards.length)%cards.length;
    var c=cards[cur];
    img.src=c.getAttribute('data-award');
    var t=isEn()?c.dataset.capEn:c.dataset.capAr;
    img.alt=t; cap.textContent=t;
  }
  function open(i){ last=d.activeElement; show(i); lb.hidden=false; d.body.classList.add('lb-open'); lb.querySelector('.lb-close').focus(); }
  function close(){ lb.hidden=true; d.body.classList.remove('lb-open'); if(last&&last.focus) last.focus(); }
  cards.forEach(function(c,i){ c.addEventListener('click', function(){ open(i); }); });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function(){ show(cur-1); });
  lb.querySelector('.lb-next').addEventListener('click', function(){ show(cur+1); });
  lb.addEventListener('click', function(e){ if(e.target===lb || e.target.classList.contains('lb-fig')) close(); });
  d.addEventListener('keydown', function(e){
    if(lb.hidden) return;
    if(e.key==='Escape') close();
    else if(e.key==='ArrowLeft') show(h.dir==='rtl'?cur+1:cur-1);
    else if(e.key==='ArrowRight') show(h.dir==='rtl'?cur-1:cur+1);
  });
  if(cards.length<2){ lb.querySelector('.lb-prev').hidden=true; lb.querySelector('.lb-next').hidden=true; }
  // keep captions in sync with language toggle
  var lbtn=d.querySelector('.lang');
  if(lbtn) lbtn.addEventListener('click', function(){ setTimeout(function(){ if(!lb.hidden) show(cur); },0); });
})();

/* sync alt / aria-label with language on every page */
(function(){
  var d=document, h=d.documentElement;
  var lbtn=d.querySelector('.lang');
  function isEn(){ return h.lang==='en'; }
  // data-en-alt / data-en-aria
  function syncAttrs(){
    var en=isEn();
    d.querySelectorAll('[data-en-alt]').forEach(function(el){ if(el.dataset.arAlt===undefined) el.dataset.arAlt=el.getAttribute('alt')||''; el.setAttribute('alt', en?el.dataset.enAlt:el.dataset.arAlt); });
    d.querySelectorAll('[data-en-aria]').forEach(function(el){ if(el.dataset.arAria===undefined) el.dataset.arAria=el.getAttribute('aria-label')||''; el.setAttribute('aria-label', en?el.dataset.enAria:el.dataset.arAria); });
  }
  syncAttrs();
  if(lbtn) lbtn.addEventListener('click', function(){ setTimeout(syncAttrs,0); });
})();

/* EN on narrow screens: Google hides the place card under ~400px, so render the embed at 640px and scale it down */
(function(){
  var W=640;
  function fit(){
    var en=document.documentElement.lang==='en';
    document.querySelectorAll('.map-wrap,.ftr-map').forEach(function(box){
      var f=box.querySelector('iframe'); if(!f) return;
      var cw=box.clientWidth;
      if(en && cw && cw<420){
        box.classList.add('map-scaled');
        var ch=box.classList.contains('ftr-map')?220:300;
        if(!box.classList.contains('ftr-map')) box.style.height=ch+'px';
        var s=cw/W;
        f.style.width=W+'px'; f.style.height=Math.ceil(ch/s)+'px';
        f.style.transform='scale('+s+')'; f.style.transformOrigin='0 0';
      }else{
        box.classList.remove('map-scaled'); box.style.height='';
        f.style.width=''; f.style.height=''; f.style.transform=''; f.style.transformOrigin='';
      }
    });
  }
  window.addEventListener('resize',fit);
  window.addEventListener('load',fit);
  var lb=document.querySelector('.lang'); if(lb) lb.addEventListener('click',function(){ setTimeout(fit,0); });
  new MutationObserver(fit).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  fit();
})();
/* news ticker loader (assets/data/news.json) */
(function(){
  var bar=document.querySelector('.news-bar');
  if(!bar) return;
  var track=bar.querySelector('[data-news-track]');
  var lbl=bar.querySelector('[data-news-label]');
  if(!track) return;
  function render(data){
    if(!data || data.enabled===false || !Array.isArray(data.items) || !data.items.length){
      bar.hidden=true;
      return;
    }
    bar.hidden=false;
    var en=document.documentElement.lang==='en';
    if(lbl){
      lbl.dataset.ar=data.labelAr||'آخر الأخبار';
      lbl.dataset.en=data.labelEn||'Latest News';
      lbl.textContent=en?lbl.dataset.en:lbl.dataset.ar;
    }
    function buildSeq(hidden){
      var div=document.createElement('div');
      div.className='news-seq';
      if(hidden) div.setAttribute('aria-hidden','true');
      data.items.forEach(function(it){
        var txt=en?(it.en||it.ar||''):(it.ar||it.en||'');
        if(!txt) return;
        var el;
        if(it.href){
          el=document.createElement('a');
          el.href=it.href;
          if(hidden) el.tabIndex=-1;
        } else {
          el=document.createElement('span');
          el.className='news-item';
        }
        el.dataset.ar=it.ar||it.en||'';
        el.dataset.en=it.en||it.ar||'';
        el.textContent=txt;
        div.appendChild(el);
        var sep=document.createElement('span');
        sep.className='news-sep';
        sep.setAttribute('aria-hidden','true');
        sep.textContent='•';
        div.appendChild(sep);
      });
      return div;
    }
    track.innerHTML='';
    track.appendChild(buildSeq(false));
    track.appendChild(buildSeq(true));
  }
  fetch('assets/data/news.json', {cache:'no-cache'})
    .then(function(r){ return r.ok ? r.json() : null; })
    .then(function(data){ if(data) render(data); })
    .catch(function(){ /* keep static fallback */ });
})();
