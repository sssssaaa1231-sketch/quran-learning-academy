const $ = id => document.getElementById(id);
let currentPaper = null, index = 0, score = 0, selected = [];
function showHome(){
  $("home").hidden=false; $("test").hidden=true; $("result").hidden=true;
  $("paper-list").innerHTML="";
  papers.forEach(p=>{
    const a=document.createElement("a"); a.className="paper-card"; a.href="#paper-"+p.id;
    const title=document.createElement("strong"); title.textContent=p.title;
    const sub=document.createElement("span"); sub.textContent=(p.date||"")+" • "+p.questions.length+" سوالات";
    a.append(title,sub); a.onclick=e=>{e.preventDefault();startPaper(p.id)}; $("paper-list").append(a);
  });
}
function startPaper(id){
  currentPaper=papers.find(p=>p.id===id); if(!currentPaper)return;
  index=0;score=0;selected=[];
  $("home").hidden=true;$("test").hidden=false;$("result").hidden=true;
  $("paper-title").textContent=currentPaper.title;renderQuestion();
}
function renderQuestion(){
  const q=currentPaper.questions[index];
  $("counter").textContent=`سوال ${index+1} / ${currentPaper.questions.length}`;
  $("question").textContent=q.q;$("options").innerHTML="";$("feedback").textContent="";
  $("next").disabled=true;$("next").textContent=index===currentPaper.questions.length-1?"نتیجہ دیکھیں":"اگلا سوال";
  q.options.forEach((v,i)=>{
    const b=document.createElement("button");b.className="opt";
    const mark=document.createElement("span");mark.textContent="ABCD"[i];b.append(mark,document.createTextNode(v));
    b.onclick=()=>choose(i);$("options").append(b);
  });
  $("bar").style.width=(index/currentPaper.questions.length*100)+"%";
}
function choose(choice){
  if(selected[index]!==undefined)return;
  selected[index]=choice;const q=currentPaper.questions[index];
  [...$("options").children].forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add("correct");if(i===choice&&choice!==q.answer)b.classList.add("wrong")});
  if(choice===q.answer){score++;$("feedback").textContent="✓ شاباش! درست جواب۔ "+(q.explanation||"")}
  else $("feedback").textContent="درست جواب: "+q.options[q.answer]+"۔ "+(q.explanation||"");
  $("next").disabled=false;$("bar").style.width=((index+1)/currentPaper.questions.length*100)+"%";
}
$("next").onclick=()=>{
  if(index<currentPaper.questions.length-1){index++;renderQuestion()}
  else showResult();
};
function showResult(){
  $("test").hidden=true;$("result").hidden=false;
  const total=currentPaper.questions.length;
  $("final-score").textContent=`${score} / ${total}`;
  $("result-message").textContent=`آپ کے ${total} میں سے ${score} جواب درست ہیں۔`;
  $("review").innerHTML="";
  currentPaper.questions.forEach((q,i)=>{
    const p=document.createElement("p");
    p.textContent=`${i+1}. ${selected[i]===q.answer?"✓ درست":"✗ درست جواب: "+q.options[q.answer]}`;
    $("review").append(p);
  });
}
$("back").onclick=showHome;$("home-again").onclick=showHome;
showHome();