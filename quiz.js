const quizData = [
    {
        id: 1,
        question: "التشريع الإسلامي يستمد سلطته من:",
        type: "multiple",
        options: ["القانون الروماني", "الشرع الإسلامي الحنيف", "التقاليد القبلية", "آراء الفقهاء فقط"],
        correct: 1
    },
    {
        id: 2,
        question: "القرآن الكريم هو المصدر الأول والأساسي للتشريع الإسلامي",
        type: "truefalse",
        correct: true
    },
    {
        id: 3,
        question: "أهم مصادر التشريع الإسلامي الأربعة هي:",
        type: "multiple",
        options: ["القرآن والسنة والإجماع والقياس", "القرآن والحديث والعرف والعادة", "القرآن فقط", "السنة والإجماع فقط"],
        correct: 0
    },
    {
        id: 4,
        question: "السنة النبوية تضم أقوال وأفعال الرسول صلى الله عليه وسلم وتقريره",
        type: "truefalse",
        correct: true
    },
    {
        id: 5,
        question: "مصدر التشريع الذي يعتمد على اتفاق الأمة على حكم معين يسمى:",
        type: "multiple",
        options: ["القياس", "الإجماع", "الاستحسان", "المصلحة المرسلة"],
        correct: 1
    },
    {
        id: 6,
        question: "الإجماع لا يمكن أن ينعقد إذا خالفه عالم واحد",
        type: "truefalse",
        correct: true
    },
    {
        id: 7,
        question: "عملية إلحاق الفرع بالأصل في الحكم تسمى:",
        type: "multiple",
        options: ["الاستحسان", "القياس", "سد الذرائع", "المصلحة"],
        correct: 1
    },
    {
        id: 8,
        question: "القياس يقوم على وجود ثلاثة عناصر أساسية فقط",
        type: "truefalse",
        correct: false
    },
    {
        id: 9,
        question: "التشريع في مكة اهتم بشكل أساسي بـ:",
        type: "multiple",
        options: ["تنظيم المعاملات المالية", "تصحيح العقيدة والأخلاق", "النظام الإداري", "الأحكام الجنائية"],
        correct: 1
    },
    {
        id: 10,
        question: "مرحلة التشريع بالمدينة كانت مرحلة النضج التشريعي والتفاصيل",
        type: "truefalse",
        correct: true
    },
    {
        id: 11,
        question: "عدد السور المكية يزيد عن السور المدنية",
        type: "truefalse",
        correct: true
    },
    {
        id: 12,
        question: "اهتم التشريع المدني بشكل خاص بـ:",
        type: "multiple",
        options: ["العقيدة وحدها", "الأخلاق والسلوك", "المعاملات والعبادات والأحكام", "التاريخ والحضارة"],
        correct: 2
    },
    {
        id: 13,
        question: "بدأ تدوين السنة النبوية في:",
        type: "multiple",
        options: ["عهد النبي صلى الله عليه وسلم", "الخلافة الراشدة", "القرن الأول والثاني الهجري", "القرن الخامس الهجري"],
        correct: 2
    },
    {
        id: 14,
        question: "كتب الحديث الستة تعتبر أهم مراجع الحديث النبوي الشريف",
        type: "truefalse",
        correct: true
    },
    {
        id: 15,
        question: "من أشهر مجمعي الحديث في القرن الثالث الهجري:",
        type: "multiple",
        options: ["الإمام مالك", "الإمام الشافعي", "الإمام البخاري ومسلم", "الإمام أحمد بن حنبل"],
        correct: 2
    },
    {
        id: 16,
        question: "ظهور المذاهب الفقهية كان في:",
        type: "multiple",
        options: ["القرن الأول الهجري", "القرن الثاني والثالث الهجري", "القرن الخامس الهجري", "العصر الحديث"],
        correct: 1
    },
    {
        id: 17,
        question: "المذاهب الفقهية الأربعة المشهورة هي مذاهب الإمام أبو حنيفة والشافعي ومالك وأحمد",
        type: "truefalse",
        correct: true
    },
    {
        id: 18,
        question: "الاستحسان يقصد به:",
        type: "multiple",
        options: ["تحسين النوايا", "الخروج عن القياس لدليل أقوى", "اتباع الأهواء", "الأخذ برأي واحد فقط"],
        correct: 1
    },
    {
        id: 19,
        question: "المصلحة المرسلة تعني اعتبار المصلحة العامة حتى بدون نص شرعي محدد",
        type: "truefalse",
        correct: true
    },
    {
        id: 20,
        question: "سد الذرائع يقصد به:",
        type: "multiple",
        options: ["فتح جميع الطرق", "منع الوسائل المؤدية للحرام", "السماح بكل شيء", "تحريم كل شيء"],
        correct: 1
    },
    {
        id: 21,
        question: "التشريع الإسلامي يحافظ على الضروريات الخمس والتي تشمل الدين والنفس والعقل والمال والعرض",
        type: "truefalse",
        correct: true
    },
    {
        id: 22,
        question: "أهمية التشريع الإسلامي تشمل:",
        type: "multiple",
        options: ["تحقيق العدل فقط", "تنظيم المجتمع فقط", "تحقيق العدل وتنظيم المجتمع وحفظ الضروريات", "لا توجد أهمية"],
        correct: 2
    },
    {
        id: 23,
        question: "الاجتهاد في الإسلام يقتصر على المذاهب الأربعة فقط",
        type: "truefalse",
        correct: false
    },
    {
        id: 24,
        question: "العرف يعتبر مصدراً من مصادر التشريع الإسلامي:",
        type: "multiple",
        options: ["لا يعتبر مطلقاً", "يعتبر مصدراً تبعياً", "يعتبر المصدر الأساسي", "لم يُذكر في الإسلام"],
        correct: 1
    },
    {
        id: 25,
        question: "الخلاف الفقهي بين الفقهاء يعتبر ظاهرة صحية في التشريع الإسلامي",
        type: "truefalse",
        correct: true
    },
    {
        id: 26,
        question: "أول من قنّن الفقه الإسلامي بشكل منظم هو:",
        type: "multiple",
        options: ["النبي صلى الله عليه وسلم", "الخلفاء الراشدون", "الإمام أبو حنيفة والمذاهب الأخرى", "العلماء المعاصرون"],
        correct: 2
    },
    {
        id: 27,
        question: "الإجماع والقياس لم يكونا موجودين في عهد النبي صلى الله عليه وسلم",
        type: "truefalse",
        correct: false
    },
    {
        id: 28,
        question: "يقصد بالتشريع التدريجي في الإسلام:",
        type: "multiple",
        options: ["تشريع سريع غير منظم", "نزول الأحكام على مراحل حسب حاجات الناس", "عدم وجود أحكام نهائية", "كل الخيارات صحيحة"],
        correct: 1
    },
    {
        id: 29,
        question: "الأحكام الشرعية تقسم إلى أقسام حسب الملزومية منها الواجب والمحرم والمكروه والمستحب والمباح",
        type: "truefalse",
        correct: true
    },
    {
        id: 30,
        question: "الحكم الشرعي يقصد به:",
        type: "multiple",
        options: ["قول قاضي واحد", "خطاب الشارع المتعلق بأفعال المكلفين", "رأي الفقيه الواحد", "القانون الوضعي"],
        correct: 1
    },
    {
        id: 31,
        question: "نسخ الحكم الشرعي في الإسلام يعني إلغاء حكم سابق بحكم جديد",
        type: "truefalse",
        correct: true
    },
    {
        id: 32,
        question: "أمثلة على نسخ الأحكام في القرآن الكريم موجودة وثابتة",
        type: "truefalse",
        correct: true
    },
    {
        id: 33,
        question: "يسمى المصدر الذي يستنبط منه الحكم الشرعي:",
        type: "multiple",
        options: ["الدليل الشرعي", "الرأي الشخصي", "العادة والتقليد", "القانون الدولي"],
        correct: 0
    },
    {
        id: 34,
        question: "الشروط العامة للمجتهد تشمل الإسلام والعدالة والذكورة فقط",
        type: "truefalse",
        correct: false
    },
    {
        id: 35,
        question: "تقليد المذهب الواحد يعني اتباع آراء إمام معين في الفقه:",
        type: "multiple",
        options: ["لا يجوز أبداً", "يجوز لمن لا يستطيع الاجتهاد", "يجوز دائماً", "حرام شرعاً"],
        correct: 1
    },
    {
        id: 36,
        question: "الفتوى تعريفها:",
        type: "multiple",
        options: ["حكم قاضٍ", "إخبار بحكم شرعي في واقعة معينة", "رأي فردي", "قانون مكتوب"],
        correct: 1
    },
    {
        id: 37,
        question: "المفتي يجب أن يكون عالماً مجتهداً أو مقلداً يحسن فقه المذهب",
        type: "truefalse",
        correct: true
    },
    {
        id: 38,
        question: "القضاء والفتوى لهما نفس الطبيعة والحكم في الإسلام",
        type: "truefalse",
        correct: false
    },
    {
        id: 39,
        question: "المصادر المعاصرة للتشريع الإسلامي تشمل:",
        type: "multiple",
        options: ["المصادر التقليدية فقط", "قرارات مؤسسات إسلامية معاصرة مثل المجامع الفقهية", "الإعلام والصحافة", "كل ما سبق"],
        correct: 1
    },
    {
        id: 40,
        question: "الاجتهاد الجماعي يعتبر من أشكال الاجتهاد المعاصر المهمة",
        type: "truefalse",
        correct: true
    },
    {
        id: 41,
        question: "التوافق والاختلاف بين المذاهب الفقهية يعكس:",
        type: "multiple",
        options: ["ضعف التشريع الإسلامي", "تنوع المصادر والفهم", "عدم وجود نظام واضح", "خطأ المجتهدين"],
        correct: 1
    },
    {
        id: 42,
        question: "أصول الفقه هي علم يدرس قواعد استنباط الأحكام من أدلتها",
        type: "truefalse",
        correct: true
    },
    {
        id: 43,
        question: "عدد كتب أصول الفقه المشهورة:",
        type: "multiple",
        options: ["كتاب واحد", "ثلاثة كتب", "عشرات الكتب", "لا توجد كتب"],
        correct: 2
    },
    {
        id: 44,
        question: "الإمام الشافعي يعتبر من مؤسسي علم أصول الفقه",
        type: "truefalse",
        correct: true
    },
    {
        id: 45,
        question: "الاستصحاب يعني:",
        type: "multiple",
        options: ["اتباع الجماعة", "البقاء على الحال الأول حتى يقوم دليل على التغيير", "الخروج عن المعروف", "عدم الاستقرار"],
        correct: 1
    },
    {
        id: 46,
        question: "التعارض بين الأدلة يحتاج إلى قواعد خاصة للجمع أو الترجيح بينها",
        type: "truefalse",
        correct: true
    },
    {
        id: 47,
        question: "قواعد تعطيل العموم تسمى:",
        type: "multiple",
        options: ["المخصصات", "المطلقات", "النصوص العامة", "الأحكام المطلقة"],
        correct: 0
    },
    {
        id: 48,
        question: "التفسير يختلف عن الاستنباط",
        type: "truefalse",
        correct: true
    },
    {
        id: 49,
        question: "الاستخراج والاستنباط هما نفس الشيء في الفقه",
        type: "truefalse",
        correct: false
    },
    {
        id: 50,
        question: "المكلف بالحكم الشرعي يجب أن يكون:",
        type: "multiple",
        options: ["بالغاً عاقلاً", "بالغاً فقط", "عاقلاً فقط", "أي شخص"],
        correct: 0
    },
    {
        id: 51,
        question: "الحكم الشرعي لا ينطبق على الصغير والمجنون والناسي",
        type: "truefalse",
        correct: true
    },
    {
        id: 52,
        question: "التقسيمات المختلفة للأحكام الشرعية تشمل تقسيمات حسب:",
        type: "multiple",
        options: ["الملزومية فقط", "الملزومية والحكمة والصيغة", "الشكل والحجم", "اللون والصوت"],
        correct: 1
    },
    {
        id: 53,
        question: "الحكم الشرعي قد يكون متعلقاً بالعبادات أو المعاملات أو كليهما",
        type: "truefalse",
        correct: true
    },
    {
        id: 54,
        question: "الحكمة من التشريع الإسلامي هي:",
        type: "multiple",
        options: ["التشدد والصعوبة", "التيسير ورفع الحرج عن الأمة", "الإرباك والتأثير السلبي", "لا يوجد حكمة محددة"],
        correct: 1
    },
    {
        id: 55,
        question: "رفع الحرج مبدأ أساسي في التشريع الإسلامي",
        type: "truefalse",
        correct: true
    },
    {
        id: 56,
        question: "الضرورات تبيح المحظورات هذا مبدأ:",
        type: "multiple",
        options: ["خاطئ", "إسلامي معروف", "لم يُقرر", "حديث الاختراع"],
        correct: 1
    },
    {
        id: 57,
        question: "التشريع الإسلامي يتسم بالصلاحية لكل زمان ومكان",
        type: "truefalse",
        correct: true
    },
    {
        id: 58,
        question: "المرونة في التشريع الإسلامي تعني:",
        type: "multiple",
        options: ["تغيير الأحكام حسب الأهواء", "تطبيق الأحكام بمرونة حسب الأحوال مع الحفاظ على الأصول", "عدم وجود أحكام ثابتة", "كل ما سبق"],
        correct: 1
    },
    {
        id: 59,
        question: "الأصول الثابتة والقواعد المرنة من مميزات التشريع الإسلامي",
        type: "truefalse",
        correct: true
    },
    {
        id: 60,
        question: "تطور الفقه الإسلامي عبر التاريخ يدل على:",
        type: "multiple",
        options: ["ضعف الشريعة الإسلامية", "حيوية التشريع الإسلامي ومرونته", "فشل المذاهب الفقهية", "عدم وجود نظام واضح"],
        correct: 1
    }
];

let currentQuestion = 0;
let userAnswers = [];
let quizStarted = false;

function initializeQuiz() {
    const container = document.getElementById('questionsContainer');
    container.innerHTML = '';
    userAnswers = new Array(quizData.length).fill(null);

    quizData.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-container';
        if (index === 0) questionDiv.classList.add('active');
        questionDiv.id = `question-${index}`;

        const questionNumber = document.createElement('div');
        questionNumber.className = 'question-number';
        questionNumber.textContent = `السؤال ${index + 1} من ${quizData.length}`;

        const questionText = document.createElement('div');
        questionText.className = 'question-text';
        questionText.textContent = q.question;

        const answerOptions = document.createElement('div');
        answerOptions.className = 'answer-options';

        if (q.type === 'truefalse') {
            const options = ['صحيح', 'خطأ'];
            options.forEach((option, optIndex) => {
                const label = document.createElement('label');
                label.className = 'answer-option';
                const radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = `question-${index}`;
                radio.value = optIndex === 0;
                radio.onChange = () => handleAnswerChange(index, optIndex === 0);
                if (userAnswers[index] !== null && userAnswers[index] === (optIndex === 0)) {
                    label.classList.add('selected');
                    radio.checked = true;
                }
                label.appendChild(radio);
                label.appendChild(document.createTextNode(option));
                answerOptions.appendChild(label);
            });
        } else {
            q.options.forEach((option, optIndex) => {
                const label = document.createElement('label');
                label.className = 'answer-option';
                const radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = `question-${index}`;
                radio.value = optIndex;
                radio.onChange = () => handleAnswerChange(index, optIndex);
                if (userAnswers[index] !== null && userAnswers[index] === optIndex) {
                    label.classList.add('selected');
                    radio.checked = true;
                }
                label.appendChild(radio);
                label.appendChild(document.createTextNode(option));
                answerOptions.appendChild(label);
            });
        }

        questionDiv.appendChild(questionNumber);
        questionDiv.appendChild(questionText);
        questionDiv.appendChild(answerOptions);

        const footer = document.createElement('div');
        footer.className = 'question-footer';

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'btn btn-nav btn-prev';
        prevBtn.textContent = 'السؤال السابق';
        prevBtn.disabled = index === 0;
        prevBtn.onclick = () => goToPrevious();

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'btn btn-nav btn-next';
        nextBtn.textContent = 'السؤال التالي';
        nextBtn.disabled = index === quizData.length - 1;
        nextBtn.id = `next-btn-${index}`;
        nextBtn.onclick = () => goToNext();

        if (index === quizData.length - 1) {
            footer.style.display = 'none';
        }

        footer.appendChild(prevBtn);
        footer.appendChild(nextBtn);
        questionDiv.appendChild(footer);

        container.appendChild(questionDiv);
    });

    document.getElementById('totalQuestions').textContent = quizData.length;
    updateProgressBar();
}

function handleAnswerChange(index, value) {
    userAnswers[index] = value;
    const labels = document.querySelectorAll(`label[for^="question-${index}"], .question-container:nth-child(${index + 1}) .answer-option`);
    labels.forEach(label => label.classList.remove('selected'));
    
    const checked = document.querySelector(`input[name="question-${index}"]:checked`);
    if (checked) {
        checked.parentElement.classList.add('selected');
    }
}

function goToNext() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        showQuestion(currentQuestion);
        updateProgressBar();
    }
}

function goToPrevious() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion(currentQuestion);
        updateProgressBar();
    }
}

function showQuestion(index) {
    document.querySelectorAll('.question-container').forEach(q => q.classList.remove('active'));
    document.getElementById(`question-${index}`).classList.add('active');
    document.getElementById('currentQuestion').textContent = index + 1;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProgressBar() {
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    document.querySelector('.progress-fill').style.width = progress + '%';
}

function calculateResults() {
    let correctCount = 0;
    let wrongCount = 0;

    quizData.forEach((q, index) => {
        let isCorrect = false;
        if (q.type === 'truefalse') {
            isCorrect = userAnswers[index] === q.correct;
        } else {
            isCorrect = userAnswers[index] === q.correct;
        }
        if (isCorrect) {
            correctCount++;
        } else {
            wrongCount++;
        }
    });

    const percentage = Math.round((correctCount / quizData.length) * 100);
    const score = Math.round((correctCount / quizData.length) * 100);

    return { correctCount, wrongCount, percentage, score };
}

function showResults() {
    const results = calculateResults();
    
    document.getElementById('questionsContainer').style.display = 'none';
    document.getElementById('submitBtn').style.display = 'none';
    document.querySelector('.question-counter').style.display = 'none';
    document.getElementById('progressBar').style.display = 'none';

    const resultContainer = document.getElementById('resultContainer');
    resultContainer.classList.add('show');

    document.getElementById('resultScore').textContent = results.score + '%';
    document.getElementById('correctAnswers').textContent = results.correctCount;
    document.getElementById('wrongAnswers').textContent = results.wrongCount;
    document.getElementById('percentage').textContent = results.percentage + '%';

    let title, message, feedbackClass, feedbackText;

    if (results.percentage >= 90) {
        title = 'ممتاز جداً! 🎉';
        message = 'تهانينا! أنت متميز جداً وحققت درجة عالية جداً في الاختبار.';
        feedbackClass = 'excellent';
        feedbackText = 'أداؤك رائع! استمر في هذا المستوى العالي من التحصيل الدراسي.';
    } else if (results.percentage >= 80) {
        title = 'ممتاز! 👏';
        message = 'عمل رائع! لقد حققت درجة عالية في الاختبار.';
        feedbackClass = 'excellent';
        feedbackText = 'أداؤك جيد جداً. لا تتوقف عن المذاكرة وراجع النقاط التي اخطأت فيها.';
    } else if (results.percentage >= 70) {
        title = 'جيد جداً! 👍';
        message = 'أداء جيد! حققت نسبة مقبولة في الاختبار.';
        feedbackClass = 'good';
        feedbackText = 'أداؤك جيد. حاول مراجعة الأجزاء التي وجدت صعوبة فيها والعودة للاختبار.';
    } else if (results.percentage >= 60) {
        title = 'مقبول! 📚';
        message = 'أداء متوسط. تحتاج إلى مراجعة بعض المفاهيم الأساسية.';
        feedbackClass = 'average';
        feedbackText = 'أداؤك متوسط. نوصيك بمراجعة المادة بشكل أفضل والعودة للاختبار مرة أخرى.';
    } else {
        title = 'نحتاج مراجعة! 📖';
        message = 'درجتك تحت المتوسط. تحتاج إلى مراجعة شاملة للمادة.';
        feedbackClass = 'poor';
        feedbackText = 'أداؤك يحتاج إلى تحسين. نوصيك بمراجعة المادة من البداية والعودة للاختبار.';
    }

    document.getElementById('resultTitle').textContent = title;
    document.getElementById('resultMessage').textContent = message;
    
    const feedback = document.getElementById('resultFeedback');
    feedback.textContent = feedbackText;
    feedback.className = 'result-feedback ' + feedbackClass;
}

document.getElementById('quizForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showResults();
});

document.addEventListener('DOMContentLoaded', () => {
    initializeQuiz();
});
