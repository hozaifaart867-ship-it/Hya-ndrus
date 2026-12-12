const curriculum = {
  primary: {
    grades: [
      {name:"الصف الأول الابتدائي", subjects:["اللغة العربية","الفنون","اللغة الإنجليزية","التربية الإسلامية","الرياضيات"]},
      {name:"الصف الثاني الابتدائي", subjects:["اللغة العربية","الفنون","اللغة الإنجليزية","التربية الإسلامية","الرياضيات"]},
      {name:"الصف الثالث الابتدائي", subjects:["اللغة العربية","الفنون","اللغة الإنجليزية","الجغرافيا","التاريخ","التربية الإسلامية","الرياضيات","العلوم"]},
      {name:"الصف الرابع الابتدائي", subjects:["اللغة العربية","الرياضيات","اللغة الإنجليزية","العلوم الطبيعية","الجغرافيا","تكنولوجيا المعلومات والاتصالات","التربية الإسلامية","الفنون"]},
      {name:"الصف الخامس الابتدائي", subjects:["اللغة العربية","الرياضيات","اللغة الإنجليزية","العلوم","التاريخ","الجغرافيا","تكنولوجيا المعلومات","التربية الإسلامية","القرآن الكريم","الفنون"]},
      {name:"الصف السادس الابتدائي", subjects:["اللغة العربية","الرياضيات","اللغة الإنجليزية","العلوم","التاريخ","الجغرافيا","تكنولوجيا المعلومات","التربية الإسلامية","الفنون"]}
    ]
  },
  middle: {
    grades: [
      {name:"الأول المتوسط", subjects:["اللغة العربية","الرياضيات","اللغة الإنجليزية","العلوم","التاريخ","الجغرافيا","تكنولوجيا المعلومات والاتصالات","التربية الإسلامية","الفنون"]},
      {name:"الثاني المتوسط", subjects:["اللغة العربية","قواعد النحو","الرياضيات","اللغة الإنجليزية","العلوم","الإنسان والكون","التربية التقنية","الفقه والعقيدة","القرآن والتجويد"]},
      {name:"الثالث المتوسط", subjects:["اللغة العربية","الرياضيات","اللغة الإنجليزية","العلوم","التاريخ","الجغرافيا","الحاسوب","التربية الإسلامية"]}
    ]
  },
  secondary: {
    grades: [
      {name:"الأول الثانوي", subjects:["اللغة العربية","اللغة الإنجليزية","الرياضيات","الأحياء","الكيمياء","العلوم الهندسية","الحاسوب","التاريخ","الجغرافيا","الأدب والمطالعة","البلاغة والتعبير","الدراسات الإسلامية","القرآن الكريم وعلومه"]},
      {name:"الثاني الثانوي", subjects:["اللغة العربية","اللغة الإنجليزية","الرياضيات","الأحياء","الكيمياء","الفيزياء","العلوم الهندسية","التاريخ","الأدب والمطالعة","البلاغة والتعبير","القرآن الكريم وعلومه","الدراسات الإسلامية"]},
      {name:"الثالث الثانوي", subjects:["اللغة العربية: النحو","اللغة العربية: الأدب والمطالعة","اللغة العربية: البلاغة والتعبير","اللغة الإنجليزية","الرياضيات الأساسية","الرياضيات المتخصصة","الفيزياء","الكيمياء","الأحياء","العلوم الهندسية","الحاسوب","التاريخ","الجغرافيا","التربية الإسلامية","الدراسات الإسلامية"]}
    ]
  }
};

const stageLabels = {primary:"المرحلة الابتدائية",middle:"المرحلة المتوسطة",secondary:"المرحلة الثانوية"};
let currentStage = "primary";
const gradeSelect = document.getElementById("gradeSelect");
const subjectList = document.getElementById("subjectList");

function renderGrades(){
  const grades = curriculum[currentStage].grades;
  gradeSelect.replaceChildren();
  grades.forEach((grade,index)=>{
    const option=document.createElement("option");
    option.value=String(index); option.textContent=grade.name;
    gradeSelect.appendChild(option);
  });
  renderSubjects();
}
function renderSubjects(){
  const grade=curriculum[currentStage].grades[Number(gradeSelect.value)||0];
  document.getElementById("gradeTitle").textContent=grade.name+" — المواد";
  document.getElementById("gradeNote").textContent="قائمة استرشادية من الفهرس الرقمي؛ راجع طبعة عامك الدراسي.";
  subjectList.replaceChildren();
  grade.subjects.forEach(subject=>{
    const chip=document.createElement("span");
    chip.className="subject-chip"; chip.textContent=subject;
    subjectList.appendChild(chip);
  });
}
document.querySelectorAll(".stage-tab").forEach(tab=>{
  tab.addEventListener("click",()=>{
    document.querySelectorAll(".stage-tab").forEach(t=>t.classList.remove("active"));
    tab.classList.add("active"); currentStage=tab.dataset.stage; renderGrades();
  });
});
gradeSelect.addEventListener("change",renderSubjects);
renderGrades();

const menuBtn=document.getElementById("menuBtn");
const nav=document.getElementById("nav");
menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const questions=[
 {subject:"رياضيات",q:"ما ناتج 9 × 7؟",a:["54","63","72","56"],correct:1,why:"9 × 7 = 63."},
 {subject:"علوم",q:"ما الجزء الذي تمتص به النباتات معظم الماء من التربة؟",a:["الأوراق","الأزهار","الجذور","الثمار"],correct:2,why:"الجذور تمتص الماء والأملاح من التربة."},
 {subject:"لغة عربية",q:"أي الكلمات الآتية فعل ماضٍ؟",a:["يكتب","اكتب","كاتب","كتب"],correct:3,why:"«كتب» فعل ماضٍ يدل على حدث وقع في الزمن الماضي."},
 {subject:"جغرافيا",q:"ما النهران اللذان يلتقيان في الخرطوم؟",a:["النيل الأبيض والأزرق","النيل والفرات","العطبرة والنيل","الرهد والدندر"],correct:0,why:"يلتقي النيل الأبيض والنيل الأزرق في الخرطوم."},
 {subject:"لغة إنجليزية",q:"اختر الجمع الصحيح لكلمة child.",a:["childs","childes","children","childrens"],correct:2,why:"جمع child هو children."}
];
let round=[],qIndex=0,roundScore=0,answered=false;
let totalPoints=Number(localStorage.getItem("hayaPoints")||0);
let earned=JSON.parse(localStorage.getItem("hayaBadges")||"[]");
const encouragements=["خطوة صغيرة اليوم تصنع فرقاً غداً. 🌱","الخطأ فرصة تعرف منها ما تحتاج مراجعته. 💡","استمر بهدوء؛ التقدم أهم من السرعة. ⭐","أحسنت المحاولة! الفضول بداية التعلّم. 📚"];
function shuffle(arr){return [...arr].sort(()=>Math.random()-.5)}
function startRound(){
 round=shuffle(questions);qIndex=0;roundScore=0;
 document.getElementById("quizContent").hidden=false;
 document.getElementById("quizResult").hidden=true;
 showQuestion();
}
function showQuestion(){
 const q=round[qIndex];answered=false;
 document.getElementById("questionCount").textContent=`السؤال ${qIndex+1} من ${round.length}`;
 document.getElementById("quizProgress").style.width=((qIndex)/round.length*100)+"%";
 document.getElementById("questionSubject").textContent=q.subject;
 document.getElementById("questionText").textContent=q.q;
 document.getElementById("feedback").textContent="اختر إجابة واحدة.";
 const answers=document.getElementById("answers");answers.replaceChildren();
 q.a.forEach((answer,index)=>{
   const b=document.createElement("button");b.textContent=answer;
   b.addEventListener("click",()=>chooseAnswer(index,b));answers.appendChild(b);
 });
 const next=document.getElementById("nextBtn");next.disabled=true;
 next.textContent=qIndex===round.length-1?"عرض النتيجة":"السؤال التالي ←";
}
function chooseAnswer(index,button){
 if(answered)return;answered=true;
 const q=round[qIndex];
 const buttons=[...document.querySelectorAll("#answers button")];
 buttons.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct")});
 const feedback=document.getElementById("feedback");
 if(index===q.correct){
   roundScore+=10;feedback.textContent="إجابة صحيحة! "+q.why;feedback.style.color="#16835f";
 }else{
   button.classList.add("incorrect");feedback.textContent="ليست صحيحة هذه المرة. "+q.why;feedback.style.color="#b74e42";
 }
 document.getElementById("nextBtn").disabled=false;
}
document.getElementById("nextBtn").addEventListener("click",()=>{
 if(!answered)return;
 qIndex++;
 if(qIndex<round.length)showQuestion();else finishRound();
});
function finishRound(){
 totalPoints+=roundScore;localStorage.setItem("hayaPoints",String(totalPoints));
 const badge=roundScore===50?"خبير المعرفة":roundScore>=30?"مستكشف نشيط":"مشارك شجاع";
 if(!earned.includes(badge)){earned.push(badge);localStorage.setItem("hayaBadges",JSON.stringify(earned))}
 document.getElementById("quizContent").hidden=true;
 document.getElementById("quizResult").hidden=false;
 document.getElementById("quizProgress").style.width="100%";
 document.getElementById("resultMedal").textContent=roundScore===50?"🏆":roundScore>=30?"🥇":"🌱";
 document.getElementById("resultTitle").textContent=roundScore===50?"ممتاز! نتيجة كاملة":roundScore>=30?"أحسنت، تقدّم جميل!":"شكراً على المحاولة!";
 document.getElementById("resultText").textContent=`حصلت على ${roundScore} من 50 نقطة في هذه الجولة. شارتك: ${badge}.`;
 document.getElementById("encouragement").textContent=encouragements[Math.floor(Math.random()*encouragements.length)];
 renderRewards();
}
function renderRewards(){
 document.getElementById("totalPoints").textContent=totalPoints;
 const list=document.getElementById("badgeList");list.replaceChildren();
 if(!earned.length){const span=document.createElement("span");span.className="empty-badge";span.textContent="ابدأ أول تحدٍّ لتحصل على شارتك الأولى.";list.appendChild(span)}
 earned.forEach(b=>{const span=document.createElement("span");span.className="earned-badge";span.textContent="🏅 "+b;list.appendChild(span)});
}
document.getElementById("playAgain").addEventListener("click",startRound);
document.getElementById("year").textContent=new Date().getFullYear();
renderRewards();startRound();
