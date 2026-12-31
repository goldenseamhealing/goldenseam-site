(function(){
"use strict";
var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function data(el){
  var s=el.querySelector("script[type='application/json']");
  return s?JSON.parse(s.textContent):null;
}
function make(tag,cls,text){
  var e=document.createElement(tag);
  if(cls)e.className=cls;
  if(text!==undefined)e.textContent=text;
  return e;
}
function read(key){try{return JSON.parse(window.localStorage.getItem(key)||"null");}catch(e){return null;}}
function write(key,value){try{window.localStorage.setItem(key,JSON.stringify(value));}catch(e){}}
function pad(n){return n<10?"0"+n:String(n);}
function localDay(){
  var d=new Date();
  return {key:d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()),
    index:Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000),
    label:d.toLocaleDateString("en-US",{month:"long",day:"numeric"})};
}

document.querySelectorAll("[data-gcu='rotate']").forEach(function(root){
  var d=data(root),slot=root.querySelector(".gcu-slot"),i=0,paused=!!reduce,hold=false,timer=null;
  var pause=root.querySelector("[data-gcu-pause]"),next=root.querySelector("[data-gcu-next]");
  function render(announce){
    var item=d[i],slide=make("div","gcu-rot-slide");
    slide.appendChild(make("p","gcu-question",item.q));
    var wrap=make("div","gcu-rot-actions");
    var a=make("a","gcu-btn",item.cta);
    a.href=item.href;
    wrap.appendChild(a);slide.appendChild(wrap);
    slot.replaceChildren(slide);
    if(announce){
      var live=root.querySelector(".gcu-live");
      if(live)live.textContent=item.q;
    }
  }
  function change(manual){
    i=(i+1)%d.length;
    var old=slot.querySelector(".gcu-rot-slide");
    if(old&&!reduce){
      old.classList.add("gcu-out");
      setTimeout(function(){render(manual);},280);
    }else render(manual);
    schedule();
  }
  function schedule(){
    clearTimeout(timer);
    if(!paused)timer=setTimeout(function(){
      if(hold||document.hidden){schedule();return;}
      change(false);
    },7000);
  }
  function label(){
    pause.textContent=paused?"Play":"Pause";
    pause.setAttribute("aria-label",paused?"Play rotating questions":"Pause rotating questions");
  }
  pause.addEventListener("click",function(){paused=!paused;label();schedule();});
  var busy=false;
  next.addEventListener("click",function(){
    if(busy)return;busy=true;change(true);setTimeout(function(){busy=false;},300);
  });
  root.addEventListener("mouseenter",function(){hold=true;});
  root.addEventListener("mouseleave",function(){hold=root.contains(document.activeElement);});
  root.addEventListener("focusin",function(){hold=true;});
  root.addEventListener("focusout",function(e){if(!root.contains(e.relatedTarget))hold=false;});
  render(false);label();schedule();
});

document.querySelectorAll("[data-gcu='daily'],[data-gcu='inline']").forEach(function(root){
  var d=data(root),daily=root.getAttribute("data-gcu")==="daily";
  var q=d,day=localDay(),key="";
  if(daily){
    var idx=((day.index%d.length)%d.length);
    q=d[idx];key="gs-question-of-day-v1";
    root.querySelector(".gcu-question").textContent=q.q;
    root.querySelector(".gcu-date").textContent=day.label;
  }
  var chips=root.querySelector(".gcu-chips"),out=root.querySelector(".gcu-reveal");
  function choose(i,save){
    var a=q.a[i];if(!a)return;
    Array.prototype.forEach.call(chips.children,function(b,j){b.setAttribute("aria-pressed",String(i===j));});
    var p=make("p","",a.insight);
    var link=make("a","gcu-btn",a.label+" →");
    link.href=a.href;
    out.replaceChildren(p,link);
    out.hidden=false;
    if(save&&daily)write(key,{day:day.key,choice:i});
  }
  q.a.forEach(function(a,i){
    var b=make("button","gcu-chip",a.text);
    b.type="button";b.setAttribute("aria-pressed","false");
    b.addEventListener("click",function(){choose(i,true);});
    chips.appendChild(b);
  });
  if(daily){
    var saved=read(key);
    if(saved&&saved.day===day.key&&typeof saved.choice==="number")choose(saved.choice,false);
  }
});

document.querySelectorAll("[data-gcu='finder']").forEach(function(root){
  var d=data(root),area=root.querySelector(".gcu-finder-area"),answers=[],step=0,lastChoice=0;
  function panel(){
    area.replaceChildren();
    var p=make("div","gcu-finder-step");area.appendChild(p);return p;
  }
  function focus(el){el.setAttribute("tabindex","-1");el.focus({preventScroll:false});}
  function show(move){
    var p=panel();
    var count=make("p","gcu-count","Question "+(step+1)+" of "+d.questions.length);
    count.style.margin="0 0 8px";
    p.appendChild(count);
    var prog=make("div","gcu-finder-progress");
    prog.setAttribute("aria-hidden","true");
    d.questions.forEach(function(_,j){prog.appendChild(make("span",j<=step?"done":""));});
    p.appendChild(prog);
    var question=d.questions[step];
    var h=make("p","gcu-question",question.q);p.appendChild(h);
    h.id=root.id+"-question";
    var group=make("div","gcu-chips");group.setAttribute("role","group");group.setAttribute("aria-labelledby",h.id);
    question.a.forEach(function(a,i){
      var b=make("button","gcu-chip",a[0]);b.type="button";
      b.setAttribute("aria-pressed",String(answers[step]===i));
      b.addEventListener("click",function(){
        var now=Date.now();if(now-lastChoice<500)return;lastChoice=now;
        answers=answers.slice(0,step);answers[step]=i;
        if(step<d.questions.length-1){step++;show(true);}else finish();
      });
      group.appendChild(b);
    });
    p.appendChild(group);
    if(step>0){
      var nav=make("div","gcu-finder-nav"),back=make("button","gcu-mini","← Previous question");
      back.type="button";back.addEventListener("click",function(){step--;show(true);});
      nav.appendChild(back);p.appendChild(nav);
    }
    if(move)focus(h);
  }
  function finish(){
    var scores={};
    answers.forEach(function(a,j){
      var chosen=d.questions[j].a[a];
      chosen.slice(1).forEach(function(slug,k){
        scores[slug]=(scores[slug]||0)+(j===0?4:k===0?2:1);
      });
    });
    var primary=d.questions[0].a[answers[0]][1];
    var best=primary;
    Object.keys(scores).forEach(function(s){if(scores[s]>scores[best])best=s;});
    // The user's main concern remains the strongest guide.
    best=primary;
    var book=d.books[best],p=panel();
    var rec=make("div","gcu-recommend");
    var img=make("img");img.src=book.img;img.alt=book.name+" workbook cover";img.width=450;img.height=675;
    var text=make("div");
    text.appendChild(make("p","gcu-kicker","A guided workbook for you"));
    var h=make("h3","",book.name);text.appendChild(h);
    text.appendChild(make("p","",book.desc+" PDF $8.99 · Paperback $16.99"));
    rec.appendChild(img);rec.appendChild(text);
    var actions=make("div","gcu-rec-actions");
    var link=make("a","gcu-btn","See "+book.name+" →");link.href=book.href;actions.appendChild(link);
    // Offer a different secondary workbook supported by later answers.
    var second=null;
    Object.keys(scores).forEach(function(s){
      if(s!==best&&(!second||scores[s]>scores[second]))second=s;
    });
    if(second){
      var alt=make("a","gcu-btn gcu-secondary","Also consider "+d.books[second].name);
      alt.href=d.books[second].href;actions.appendChild(alt);
    }
    rec.appendChild(actions);p.appendChild(rec);
    var nav=make("div","gcu-finder-nav"),again=make("button","gcu-mini","Start again");
    again.type="button";
    again.addEventListener("click",function(){answers=[];step=0;show(true);});
    nav.appendChild(again);p.appendChild(nav);
    try{window.localStorage.setItem("gs-workbook-finder-v1",best);}catch(e){}
    focus(h);
  }
  var start=root.querySelector("[data-gcu-start]");
  start.addEventListener("click",function(){
    root.querySelector(".gcu-intro").hidden=true;
    answers=[];step=0;show(true);
  });
});
})();
