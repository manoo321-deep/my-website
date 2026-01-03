let currentQuestion = 0;
let userAnswers = [];
let quizStarted = false;

class AdvancedQuiz {
    constructor() {
        this.questions = quizQuestions;
        this.answers = new Array(this.questions.length).fill(null);
        this.init();
    }

    init() {
        this.initializeQuiz();
        this.setupForm();
    }

    initializeQuiz() {
        const container = document.getElementById('questionsContainer');
        container.innerHTML = '';
        this.answers = new Array(this.questions.length).fill(null);

        this.questions.forEach((q, index) => {
            const questionDiv = document.createElement('div');
            questionDiv.className = 'question-container';
            if (index === 0) questionDiv.classList.add('active');
            questionDiv.id = `question-${index}`;

            const questionNumber = document.createElement('div');
            questionNumber.className = 'question-number';
            questionNumber.textContent = `السؤال ${index + 1} من ${this.questions.length}`;

            const questionText = document.createElement('div');
            questionText.className = 'question-text';
            questionText.textContent = q.question;

            const answerOptions = document.createElement('div');
            answerOptions.className = 'answer-options';

            if (q.type === 'truefalse') {
                const options = [
                    { text: 'صحيح', value: true },
                    { text: 'خطأ', value: false }
                ];
                options.forEach((option, optIndex) => {
                    const label = document.createElement('label');
                    label.className = 'answer-option';
                    const radio = document.createElement('input');
                    radio.type = 'radio';
                    radio.name = `question-${index}`;
                    radio.value = option.value;
                    radio.onChange = () => this.handleAnswer(index, option.value);
                    if (this.answers[index] === option.value) {
                        label.classList.add('selected');
                        radio.checked = true;
                    }
                    label.appendChild(radio);
                    label.appendChild(document.createTextNode(option.text));
                    answerOptions.appendChild(label);
                });
            } else if (q.type === 'mcq') {
                q.options.forEach((option, optIndex) => {
                    const label = document.createElement('label');
                    label.className = 'answer-option';
                    const radio = document.createElement('input');
                    radio.type = 'radio';
                    radio.name = `question-${index}`;
                    radio.value = optIndex;
                    radio.onChange = () => this.handleAnswer(index, optIndex);
                    if (this.answers[index] === optIndex) {
                        label.classList.add('selected');
                        radio.checked = true;
                    }
                    label.appendChild(radio);
                    label.appendChild(document.createTextNode(option));
                    answerOptions.appendChild(label);
                });
            } else if (q.type === 'fillblank') {
                const input = document.createElement('input');
                input.type = 'text';
                input.className = 'fill-blank-input';
                input.placeholder = 'أكمل الفراغ';
                input.value = this.answers[index] || '';
                input.onchange = () => this.handleAnswer(index, input.value);
                answerOptions.appendChild(input);
            }

            questionDiv.appendChild(questionNumber);
            questionDiv.appendChild(questionText);
            questionDiv.appendChild(answerOptions);

            const footer = document.createElement('div');
            footer.className = 'quiz-navigation';

            const prevBtn = document.createElement('button');
            prevBtn.type = 'button';
            prevBtn.className = 'btn-nav btn-prev';
            prevBtn.textContent = 'السؤال السابق';
            prevBtn.disabled = index === 0;
            prevBtn.onclick = (e) => { e.preventDefault(); this.goToPrevious(); };

            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'btn-nav btn-next';
            nextBtn.textContent = 'السؤال التالي';
            nextBtn.disabled = index === this.questions.length - 1;
            nextBtn.id = `next-btn-${index}`;
            nextBtn.onclick = (e) => { e.preventDefault(); this.goToNext(); };

            footer.appendChild(prevBtn);
            footer.appendChild(nextBtn);
            questionDiv.appendChild(footer);

            container.appendChild(questionDiv);
        });

        document.getElementById('totalQuestions').textContent = this.questions.length;
        this.updateProgressBar();
    }

    handleAnswer(index, value) {
        this.answers[index] = value;
        const labels = document.querySelectorAll(`#question-${index} .answer-option`);
        labels.forEach(label => label.classList.remove('selected'));
        
        const checked = document.querySelector(`#question-${index} input:checked`);
        if (checked) {
            checked.parentElement.classList.add('selected');
        }
    }

    goToNext() {
        if (currentQuestion < this.questions.length - 1) {
            currentQuestion++;
            this.showQuestion(currentQuestion);
            this.updateProgressBar();
        }
    }

    goToPrevious() {
        if (currentQuestion > 0) {
            currentQuestion--;
            this.showQuestion(currentQuestion);
            this.updateProgressBar();
        }
    }

    showQuestion(index) {
        document.querySelectorAll('.question-container').forEach(q => q.classList.remove('active'));
        document.getElementById(`question-${index}`).classList.add('active');
        document.getElementById('currentQuestion').textContent = index + 1;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    updateProgressBar() {
        const progress = ((currentQuestion + 1) / this.questions.length) * 100;
        document.querySelector('.progress-fill').style.width = progress + '%';
    }

    calculateResults() {
        let correctCount = 0;
        let wrongCount = 0;
        let detailedResults = [];

        this.questions.forEach((q, index) => {
            let isCorrect = false;
            let userAnswer = this.answers[index];
            
            if (q.type === 'truefalse') {
                isCorrect = userAnswer === q.correct;
            } else if (q.type === 'mcq') {
                isCorrect = userAnswer === q.correct;
            } else if (q.type === 'fillblank') {
                const userAns = (userAnswer || '').trim().toLowerCase();
                const correctAnswers = q.correct.split(' و ').map(a => a.trim().toLowerCase());
                isCorrect = correctAnswers.some(correct => userAns.includes(correct) || correct.includes(userAns));
            }

            if (isCorrect) {
                correctCount++;
            } else {
                wrongCount++;
            }

            detailedResults.push({
                questionNum: index + 1,
                question: q.question,
                type: q.type,
                options: q.options,
                userAnswer: userAnswer,
                correct: q.correct,
                isCorrect: isCorrect,
                options: q.options
            });
        });

        const percentage = Math.round((correctCount / this.questions.length) * 100);
        let level = 'ضعيف';
        if (percentage >= 90) level = 'متميز';
        else if (percentage >= 80) level = 'ممتاز';
        else if (percentage >= 70) level = 'جيد جداً';
        else if (percentage >= 60) level = 'جيد';

        return { correctCount, wrongCount, percentage, level, detailedResults };
    }

    showResults() {
        const results = this.calculateResults();
        
        document.getElementById('questionsContainer').style.display = 'none';
        document.getElementById('submitBtn').style.display = 'none';
        document.querySelector('.question-counter').style.display = 'none';
        document.getElementById('progressBar').style.display = 'none';

        const resultContainer = document.getElementById('resultContainer');
        resultContainer.classList.add('show');

        document.getElementById('resultScore').textContent = results.percentage + '%';
        document.getElementById('correctAnswers').textContent = results.correctCount;
        document.getElementById('wrongAnswers').textContent = results.wrongCount;
        document.getElementById('percentage').textContent = results.percentage + '%';
        document.getElementById('performanceLevel').textContent = results.level;

        let title, message, feedback;

        if (results.percentage >= 90) {
            title = 'ممتاز جداً! 🎉';
            message = 'تهانينا! لقد حققتِ درجة عالية جداً وأظهرتِ إتقاناً ممتازاً للمادة.';
            feedback = 'أداؤك استثنائي! استمري في هذا المستوى الرائع من التحصيل.';
        } else if (results.percentage >= 80) {
            title = 'ممتاز! 👏';
            message = 'عمل رائع! لقد أحرزتِ درجة عالية وفهمتِ معظم المادة بشكل جيد.';
            feedback = 'أداؤك ممتازة. حاولي مراجعة النقاط التي أخطأتِ فيها للوصول لمستوى أعلى.';
        } else if (results.percentage >= 70) {
            title = 'جيد جداً! 👍';
            message = 'أداء جيد! لقد فهمتِ الكثير من مفاهيم المادة.';
            feedback = 'أداؤك جيد. ركزي على مراجعة الأجزاء الضعيفة والعودة للاختبار.';
        } else if (results.percentage >= 60) {
            title = 'مقبول! 📚';
            message = 'أداء متوسط. تحتاجين إلى المزيد من المراجعة والدراسة.';
            feedback = 'أداؤك متوسطة. نوصيك بمراجعة المادة بعناية أكبر والعودة للاختبار.';
        } else {
            title = 'نحتاج مراجعة! 📖';
            message = 'درجتك تحت المتوسط. تحتاجين إلى دراسة شاملة ومراجعة عميقة.';
            feedback = 'أداؤك يحتاج تحسين كبير. نوصيك بمراجعة المادة من البداية بعناية.';
        }

        document.getElementById('resultTitle').textContent = title;
        document.getElementById('resultFeedback').textContent = feedback;

        const answerReviewHTML = this.generateAnswerReview(results.detailedResults);
        
        resultContainer.innerHTML += `
            <div class="answer-review" style="margin-top: 40px; text-align: right;">
                <h3 style="color: #C2185B; margin-bottom: 25px; text-align: center;">📝 تفاصيل الإجابات</h3>
                ${answerReviewHTML}
            </div>
        `;

        const quizResult = {
            date: new Date().toLocaleDateString('ar-EG'),
            score: results.percentage,
            level: results.level,
            correctAnswers: results.correctCount,
            totalQuestions: this.questions.length
        };

        const savedResults = JSON.parse(localStorage.getItem('nedaQuizResults')) || [];
        savedResults.push(quizResult);
        localStorage.setItem('nedaQuizResults', JSON.stringify(savedResults));
    }

    generateAnswerReview(detailedResults) {
        return detailedResults.map(result => {
            const isCorrect = result.isCorrect;
            const statusIcon = isCorrect ? '✅' : '❌';
            const statusColor = isCorrect ? 'rgba(123, 31, 162, 0.1)' : 'rgba(216, 27, 96, 0.1)';
            const borderColor = isCorrect ? '#7B1FA2' : '#D81B60';

            let answerHTML = '';

            if (result.type === 'truefalse') {
                const correctText = result.correct ? 'صحيح' : 'خطأ';
                const userAnswerText = result.userAnswer ? 'صحيح' : 'خطأ';
                
                answerHTML = `
                    <div style="margin: 15px 0;">
                        <p style="color: #5E1A52; margin-bottom: 8px;"><strong>إجابتك:</strong> ${userAnswerText}</p>
                        ${!isCorrect ? `<p style="color: #D81B60; margin-bottom: 8px;"><strong>الإجابة الصحيحة:</strong> ${correctText}</p>` : ''}
                    </div>
                `;
            } else if (result.type === 'mcq') {
                const userChosenOption = result.userAnswer !== null ? result.options[result.userAnswer] : 'لم تجاب';
                const correctOption = result.options[result.correct];
                
                answerHTML = `
                    <div style="margin: 15px 0;">
                        <p style="color: #5E1A52; margin-bottom: 8px;"><strong>إجابتك:</strong> ${userChosenOption}</p>
                        ${!isCorrect ? `<p style="color: #D81B60; margin-bottom: 8px;"><strong>الإجابة الصحيحة:</strong> ${correctOption}</p>` : ''}
                    </div>
                `;
            } else if (result.type === 'fillblank') {
                answerHTML = `
                    <div style="margin: 15px 0;">
                        <p style="color: #5E1A52; margin-bottom: 8px;"><strong>إجابتك:</strong> ${result.userAnswer || 'لم تجاب'}</p>
                        ${!isCorrect ? `<p style="color: #D81B60; margin-bottom: 8px;"><strong>الإجابة الصحيحة:</strong> ${result.correct}</p>` : ''}
                    </div>
                `;
            }

            return `
                <div style="background-color: ${statusColor}; border-right: 4px solid ${borderColor}; padding: 20px; margin-bottom: 15px; border-radius: 8px;">
                    <div style="display: flex; align-items: flex-start; gap: 10px; margin-bottom: 15px;">
                        <span style="font-size: 1.5rem;">${statusIcon}</span>
                        <div style="flex-grow: 1;">
                            <p style="color: #C2185B; font-weight: 700; margin-bottom: 8px;">السؤال ${result.questionNum}</p>
                            <p style="color: #5E1A52; font-size: 1.05rem; margin-bottom: 15px;">${result.question}</p>
                        </div>
                    </div>
                    ${answerHTML}
                </div>
            `;
        }).join('');
    }
}

function setupFormListener() {
    document.getElementById('quizForm').addEventListener('submit', (e) => {
        e.preventDefault();
        quiz.showResults();
    });
}

const quiz = new AdvancedQuiz();
setupFormListener();
