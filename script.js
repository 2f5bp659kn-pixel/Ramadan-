document.addEventListener('DOMContentLoaded', () => {

const welcome = document.getElementById('welcome');
const startBtn = document.getElementById('start-btn');
const studentNameInput = document.getElementById('student-name');

const game = document.getElementById('game');
const greeting = document.getElementById('greeting');
const board = document.getElementById('board');

const quiz = document.getElementById('quiz');
const questionText = document.getElementById('question-text');
const optionsDiv = document.getElementById('options');

const endMessage = document.getElementById('end-message');
const finalText = document.getElementById('final-text');

const startDate = new Date(2026, 1, 18); // 18 فبراير 2026

const questions = [
  { question: "🌙 ما هو الشهر الذي يصوم فيه المسلمون؟", options: ["🕌 رمضان","🔥 محرم","🌿 رجب","🌸 شعبان"], answer:0 },
  { question: "🥘 ما معنى الصوم؟", options: ["🚫 ترك الطعام والشراب من الفجر للمغرب","🚫 عدم اللعب","🚫 عدم النوم","🚫 عدم الدراسة"], answer:0 },
  { question: "✨ ما هي الليلة العظيمة في رمضان؟", options: ["🎉 ليلة العيد","🌟 ليلة القدر","🕌 ليلة الجمعة","🌙 ليلة النصف من شعبان"], answer:1 },
  { question: "🕌 ما اسم الصلاة التي تُصلّى في رمضان بعد صلاة العشاء؟", options: ["🌅 الفجر","☀️ الظهر","🌙 التراويح","🕋 الجمعة"], answer:2 },
  { question: "🌙 ماذا نسمّي الصلاة في آخر الليل؟", options: ["🌅 الفجر","🌟 قيام الليل","⏰ العصر","🕌 الجمعة"], answer:1 },
  { question: "🕋 كم عدد أركان الإسلام؟", options: ["3️⃣","4️⃣","5️⃣","6️⃣"], answer:2 },
  { question: "🕌 أي ركن هو الصلاة؟", options: ["1️⃣ الأول","2️⃣ الثاني","3️⃣ الثالث","5️⃣ الخامس"], answer:1 },
  { question: "🕋 ما هو الركن الخامس من الإسلام؟", options: ["🕋 الحج","🌙 الصوم","💰 الزكاة","🕌 الصلاة"], answer:0 },
  { question: "🌙 ما هو الركن الذي نفعله في رمضان؟", options: ["💰 الزكاة","🥘 الصوم","🕋 الحج","🕌 الشهادة"], answer:1 },
  { question: "🕋 كم عدد أركان الإيمان؟", options: ["3️⃣","4️⃣","5️⃣","6️⃣"], answer:2 },
  { question: "👼 الإيمان بالملائكة هو…", options: ["⚠️ عادة","✅ ركن من أركان الإيمان","❌ ركن من أركان الإسلام","❌ ليس ركنًا"], answer:1 },
  { question: "📖 من أركان الإيمان الإيمان بـ…", options: ["📚 الكتب","🎮 اللعب","🛏️ النوم","💰 المال"], answer:0 },
  { question: "👑 من هو أول الخلفاء الراشدين؟", options: ["🦁 عمر بن الخطاب","🐶 أبو بكر الصديق","🦅 علي بن أبي طالب","🐴 عثمان بن عفان"], answer:1 },
  { question: "😇 من المبشّرين بالجنة؟", options: ["👿 فرعون","🧔 هارون","🧑‍🤝‍🧑 طلحة","👼 قارون"], answer:2 },
  { question: "🏅 لقب الفاروق هو لقب…", options: ["🐶 أبو بكر","🦅 علي","🦁 عمر بن الخطاب","🐴 عثمان"], answer:2 },
  { question: "🐋 من النبي الذي ابتلعه الحوت؟", options: ["🧑 يوسف","🧑 موسى","🐋 يونس","🧑 إبراهيم"], answer:2 },
  { question: "👑 من النبي الذي كان ملكاً؟", options: ["🦁 سليمان","🧔 نوح","🧑 إسحاق","🧑 هود"], answer:0 },
  { question: "🛶 من النبي الذي بنى السفينة؟", options: ["🧔 نوح","🧑 يوسف","🧑 آدم","🧑 عيسى"], answer:0 },
  { question: "🕊️ من النبي الذي صبر على البلاء؟", options: ["🧑 أيوب","🧑 داود","🧑 إسماعيل","محمد ﷺ"], answer:0 },
  { question: "👩 من هي أم النبي عيسى؟", options: ["👩 خديجة","👩‍🍼 مريم","👩 سارة","👩 آسيا"], answer:1 },
  { question: "👸 من هي زوجة فرعون التي آمنت بالله؟", options: ["👩‍🍼 مريم","👩 هاجر","👸 آسيا","👩 زينب"], answer:2 },
  { question: "👰 من هي زوجة النبي محمد ﷺ الأولى؟", options: ["👩 عائشة","👩 حفصة","👩 خديجة","👩 سودة"], answer:2 },
  { question: "💬 ماذا يعلمنا القرآن عند الحديث مع الناس؟", options: ["😡 الصراخ","😊 الكلام الطيب","😏 السخرية","😤 الغضب"], answer:1 },
  { question: "🌟 من الأخلاق التي يحبها الله؟", options: ["❌ الكذب","✅ الصدق","❌ الأنانية","❌ الظلم"], answer:1 },
  { question: "⚖️ ماذا يأمر القرآن عند الخلاف؟", options: ["🤝 الصلح","❌ العناد","😆 الضحك","😜 المزاح"], answer:0 },
  { question: "💪 ما هي صفة تساعدنا على الصبر؟", options: ["🙏 الشكر","❌ الطمع","❌ الغضب","❌ الحسد"], answer:0 },
  { question: "🎉 ماذا نسمّي العيد الذي يأتي بعد رمضان؟", options: ["🌙 عيد الفطر","🐪 عيد الأضحى","🎊 رأس السنة","🕌 يوم الجمعة"], answer:0 },
  { question: "🎁 ماذا يسمّى المال الذي يعطى للأطفال في العيد؟", options: ["💰 زكاة","🧧 عيدية","💸 صدقة","🎀 هدية رمضان"], answer:1 },
  { question: "😊 ما هو الشعور في يوم العيد؟", options: ["😨 خوف","😢 حزن","😃 فرح وسعادة","😡 غضب"], answer:2 },
  { question: "🕌 ما اسم الصلاة التي نصليها في أول يوم العيد؟", options: ["🕌 الجمعة","🌙 التراويح","🎉 العيد","🌅 الفجر"], answer:2 },
];

// دوال فتح المربعات و الأسئلة
function getCurrentDay() {
    const today = new Date();
    const diffTime = today - startDate;
    const diffDays = Math.floor(diffTime / (1000*60*60*24));
    return diffDays;
}

function renderBoard(){
    board.innerHTML = '';
    const todayIndex = getCurrentDay();
    for(let i=0; i<30; i++){
        const box = document.createElement('div');
        box.classList.add('day-box');
        box.textContent = `اليوم ${i+1}`;
        if(i <= todayIndex){
            box.addEventListener('click', ()=> openQuestion(i));
        } else {
            box.classList.add('locked');
            box.textContent = `🔒 اليوم ${i+1}`;
        }
        board.appendChild(box);
    }
}

function openQuestion(index){
    game.style.display = 'none';
    quiz.style.display = 'flex';
    const q = questions[index];
    questionText.textContent = q.question;
    optionsDiv.innerHTML = '';
    q.options.forEach((opt,i)=>{
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = opt;
        btn.addEventListener('click', ()=>{
            if(i === q.answer){
                btn.style.backgroundColor = "green";
            } else {
                btn.style.backgroundColor = "red";
            }
            const allBtns = optionsDiv.querySelectorAll('button');
            allBtns.forEach(b=>b.disabled=true);

            setTimeout(()=>{
                alert("صيامًا مقبولًا وإفطارًا هنيئًا 🌙🍽️");
                quiz.style.display='none';
                game.style.display='flex';
                renderBoard();
                if(index===29){
                    game.style.display='none';
                    endMessage.style.display='flex';
                    finalText.textContent = "🎉 عيد سعيد 🌙✨";
                }
            },1000);
        });
        optionsDiv.appendChild(btn);
    });
}

// ربط الزر
startBtn.addEventListener('click', () => {
    const name = studentNameInput.value.trim();
    if(!name){
        alert("✏️ الرجاء إدخال اسمك");
        return;
    }
    greeting.textContent = `✨ ${name} ✨`;
    welcome.style.display = 'none';
    game.style.display = 'flex';
    renderBoard();
});
});