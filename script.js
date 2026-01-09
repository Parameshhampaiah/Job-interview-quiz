// ================= QUESTION BANKS =================

const hr = [
 {q:"Tell me about yourself",o:["Intro","Skills","Story","All"],a:3},
 {q:"Your strength?",o:["Hard work","Confidence","Skills","All"],a:3},
 {q:"Your weakness?",o:["Overthinking","Late","None","Perfect"],a:0},
 {q:"Why hire you?",o:["Skills","Fit","Potential","All"],a:3},
 {q:"5 year goal?",o:["Job","Lead","Growth","None"],a:2},

 {q:"Handle stress?",o:["Panic","Plan","Avoid","Ignore"],a:1},
 {q:"Team player?",o:["No","Sometimes","Yes","Rare"],a:2},
 {q:"Motivation?",o:["Money","Growth","Learning","All"],a:3},
 {q:"Relocate?",o:["No","Yes","Never","Maybe"],a:1},
 {q:"Know company?",o:["No","Little","Yes","Expert"],a:2},

 {q:"Big achievement?",o:["Marks","Project","Internship","All"],a:3},
 {q:"Time management?",o:["Plan","Rush","Delay","Skip"],a:0},
 {q:"Handle criticism?",o:["Ignore","Accept","Fight","Avoid"],a:1},
 {q:"Why this field?",o:["Money","Interest","Trend","Force"],a:1},
 {q:"Short goal?",o:["Job","Skill","Money","None"],a:1},

 {q:"Long goal?",o:["Settle","Lead","Learn","Quit"],a:1},
 {q:"Flexible hours?",o:["No","Yes","Sometimes","Never"],a:1},
 {q:"Pressure handling?",o:["Cry","Calm","Quit","Panic"],a:1},
 {q:"Fresher?",o:["Yes","No","Maybe","NA"],a:0},
 {q:"Questions for us?",o:["No","Salary","Growth","Role"],a:2}
];

const tech = [
 {q:"HTML stands for?",o:["Hyper Text Markup Language","High Text","Hyperlinks","None"],a:0},
 {q:"CSS used for?",o:["Logic","Styling","DB","Server"],a:1},
 {q:"JS is?",o:["Markup","Styling","Programming","None"],a:2},
 {q:"DOM means?",o:["Document Object Model","Data Object","Display","None"],a:0},
 {q:"LocalStorage?",o:["Server","Browser","DB","Cache"],a:1},

 {q:"Array symbol?",o:["{}","[]","()","<>"],a:1},
 {q:"JS file ext?",o:[".java",".js",".jsx",".j"],a:1},
 {q:"Frontend tech?",o:["Node","React","Mongo","SQL"],a:1},
 {q:"Backend?",o:["UI","Server","Design","Style"],a:1},
 {q:"== vs ===?",o:["Same","Strict","Loose","None"],a:1},

 {q:"Function?",o:["Variable","Block","Reusable code","Loop"],a:2},
 {q:"Object stores?",o:["Index","Key-value","Loop","Text"],a:1},
 {q:"Event?",o:["Action","Style","Tag","Loop"],a:0},
 {q:"Responsive design?",o:["Fast","Mobile fit","Server","None"],a:1},
 {q:"Browser?",o:["App","OS","Compiler","DB"],a:0},

 {q:"URL?",o:["Address","Server","IP","Code"],a:0},
 {q:"Git?",o:["Language","Tool","DB","Server"],a:1},
 {q:"API?",o:["UI","Bridge","Style","Loop"],a:1},
 {q:"Quiz helps?",o:["Practice","Fun","Spam","None"],a:0},
 {q:"JS runs on?",o:["Client","Server","Both","None"],a:2}
];

const aptitude = [
 {q:"2 + 3 × 4 = ?",o:["20","14","24","10"],a:1},
 {q:"25% of 200?",o:["25","50","75","100"],a:1},
 {q:"Average of 2,4,6?",o:["4","6","8","12"],a:0},
 {q:"LCM of 4 & 6?",o:["10","12","24","6"],a:1},
 {q:"Square of 12?",o:["124","144","132","122"],a:1},

 {q:"15% of 60?",o:["6","9","12","15"],a:1},
 {q:"Ratio 2:4 =",o:["1:2","2:1","4:2","3:2"],a:0},
 {q:"10² = ?",o:["10","20","100","1000"],a:2},
 {q:"Cube of 3?",o:["9","27","81","18"],a:1},
 {q:"5×6?",o:["30","25","35","20"],a:0},

 {q:"20% of 50?",o:["5","10","15","20"],a:1},
 {q:"Odd number?",o:["2","4","6","7"],a:3},
 {q:"Even number?",o:["3","5","7","8"],a:3},
 {q:"Smallest prime?",o:["0","1","2","3"],a:2},
 {q:"1000m =",o:["1km","10km","100km","0.1km"],a:0},

 {q:"Speed =",o:["D/T","T/D","D×T","None"],a:0},
 {q:"50% =",o:["1/4","1/2","3/4","1"],a:1},
 {q:"9×9?",o:["72","81","90","99"],a:1},
 {q:"1 dozen =",o:["10","11","12","13"],a:2},
 {q:"10 + 20?",o:["20","25","30","40"],a:2}
];

const reasoning = [
 {q:"2,4,8,16 ?",o:["18","24","32","64"],a:2},
 {q:"Day after Monday?",o:["Sunday","Tuesday","Wednesday","Friday"],a:1},
 {q:"Opposite of Hot?",o:["Warm","Cold","Cool","Heat"],a:1},
 {q:"Odd one out?",o:["Apple","Banana","Carrot","Mango"],a:2},
 {q:"Eye : See :: Ear : ?",o:["Hear","Talk","Taste","Smell"],a:0},

 {q:"2 is to 4 as 3 is to?",o:["6","7","8","9"],a:0},
 {q:"1,4,9 ?",o:["12","15","16","18"],a:2},
 {q:"Biggest animal?",o:["Ant","Cat","Elephant","Dog"],a:2},
 {q:"Pen used for?",o:["Write","Read","Eat","Play"],a:0},
 {q:"Fish lives in?",o:["Land","Water","Air","Tree"],a:1},

 {q:"Doctor works in?",o:["School","Hospital","Office","Shop"],a:1},
 {q:"Opposite of Up?",o:["Down","Left","Right","Top"],a:0},
 {q:"Z,Y,X ?",o:["W","V","U","T"],a:0},
 {q:"Knife used for?",o:["Writing","Cutting","Reading","Driving"],a:1},
 {q:"Odd one?",o:["Circle","Square","Triangle","Cube"],a:3},

 {q:"If today is Friday, tomorrow?",o:["Thursday","Saturday","Sunday","Monday"],a:1},
 {q:"Sun rises in?",o:["North","South","East","West"],a:2},
 {q:"Car : Road :: Boat : ?",o:["Air","Water","Sky","Land"],a:1},
 {q:"Smallest?",o:["Elephant","Ant","Dog","Cat"],a:1},
 {q:"Even number?",o:["3","5","7","8"],a:3}
];

// ================= LOGIC =================

const round = localStorage.getItem("round");
const questions =
  round === "hr" ? hr :
  round === "tech" ? tech :
  round === "aptitude" ? aptitude :
  reasoning;

let index = Number(localStorage.getItem("index")) || 0;
let score = Number(localStorage.getItem("score")) || 0;

const qEl = document.getElementById("question");
const pEl = document.getElementById("progress");
const optEl = document.getElementById("options");

function loadQuestion(){
  if(index >= questions.length){
    localStorage.setItem("score", score);
    window.location.href = "result.html";
    return;
  }

  pEl.innerText = `Question ${index+1} / 20`;
  qEl.innerText = questions[index].q;
  optEl.innerHTML = "";

  questions[index].o.forEach((opt,i)=>{
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(btn,i);
    optEl.appendChild(btn);
  });
}

function checkAnswer(btn,i){
  document.querySelectorAll("#options button").forEach(b=>b.disabled=true);

  if(i === questions[index].a){
    btn.classList.add("correct");
    score++;
  }else{
    btn.classList.add("wrong");
    optEl.children[questions[index].a].classList.add("correct");
  }

  setTimeout(()=>{
    index++;
    localStorage.setItem("index", index);
    localStorage.setItem("score", score);
    loadQuestion();
  },800);
}

function resumeLater(){
  localStorage.setItem("index", index);
  localStorage.setItem("score", score);
  window.location.href = "index.html";
}

loadQuestion();
