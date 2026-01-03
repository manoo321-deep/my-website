class NedaPlatform {
    constructor() {
        this.currentUser = null;
        this.lessons = this.initializeLessons();
        this.resources = this.initializeResources();
        this.quizResults = [];
        this.init();
    }

    init() {
        const savedUser = localStorage.getItem('nedaUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.showMainContent();
        } else {
            this.setupLoginForm();
        }
    }

    setupLoginForm() {
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const errorDiv = document.getElementById('loginError');

            if (username === 'nada' && password === 'nada123') {
                this.currentUser = {
                    name: 'الطالبة ندى',
                    username: username,
                    joinDate: new Date().toLocaleDateString('ar-EG'),
                    lessonsCompleted: 0,
                    quizzesTaken: 0,
                    bestScore: 0,
                    averageScore: 0
                };

                localStorage.setItem('nedaUser', JSON.stringify(this.currentUser));
                errorDiv.style.display = 'none';
                this.showMainContent();
            } else {
                errorDiv.style.display = 'block';
                errorDiv.textContent = '❌ اسم المستخدم أو كلمة المرور غير صحيحة';
                errorDiv.className = 'login-error error';
            }
        });
    }

    showMainContent() {
        document.getElementById('loginContainer').style.display = 'none';
        document.getElementById('mainContent').style.display = 'block';
        document.getElementById('userName').textContent = this.currentUser.name;
        this.updateUserLevel();
        this.initializeLessonsPage();
        this.initializeResourcesPage();
        this.initializeDashboard();
    }

    initializeLessons() {
        return [
            {
                id: 1,
                module: 1,
                title: "مقدمة عن التشريع الإسلامي",
                description: "تعريف التشريع ومفهومه الشامل",
                content: `
                    <h3>تعريف التشريع الإسلامي</h3>
                    <p>التشريع في الإسلام هو وضع القوانين والأحكام التي تنظم حياة المجتمع المسلم، وتستمد سلطتها من الشرع الإسلامي الحنيف.</p>
                    <h3>المقصود به</h3>
                    <p>يقصد به وضع الحكم الشرعي لواقعة معينة لم يرد فيها نص صريح، بناء على أدلة شرعية وقياس صحيح.</p>
                    <h3>النقاط الأساسية:</h3>
                    <ul>
                        <li>التشريع عملية تنظيمية منضبطة</li>
                        <li>يستند إلى الأدلة الشرعية الصحيحة</li>
                        <li>يهدف إلى تحقيق مصالح الأمة</li>
                        <li>يتسم بالعدل والمرونة</li>
                    </ul>
                `,
                duration: "20 دقيقة",
                difficulty: "سهل"
            },
            {
                id: 2,
                module: 1,
                title: "مصادر التشريع الإسلامي",
                description: "القرآن والسنة والإجماع والقياس",
                content: `
                    <h3>المصادر الأساسية الأربعة</h3>
                    <h4>1. القرآن الكريم</h4>
                    <p>الكتاب المقدس الأول والمصدر الأساسي للتشريع الإسلامي، وهو كلام الله عز وجل.</p>
                    <h4>2. السنة النبوية</h4>
                    <p>أقوال وأفعال الرسول صلى الله عليه وسلم وتقريره للأمور.</p>
                    <h4>3. الإجماع</h4>
                    <p>اتفاق العلماء على حكم معين في مسألة لا نص فيها.</p>
                    <h4>4. القياس</h4>
                    <p>إلحاق الفرع بالأصل في الحكم لاشتراكهما في العلة.</p>
                    <h3>المصادر التبعية</h3>
                    <ul>
                        <li>المصلحة المرسلة</li>
                        <li>الاستحسان</li>
                        <li>العرف والعادة</li>
                        <li>سد الذرائع</li>
                    </ul>
                `,
                duration: "30 دقيقة",
                difficulty: "متوسط"
            },
            {
                id: 3,
                module: 2,
                title: "مراحل التشريع الإسلامي",
                description: "من مكة إلى المدينة والتطور التاريخي",
                content: `
                    <h3>المرحلة الأولى: التشريع بمكة</h3>
                    <p>ركزت على تصحيح العقيدة والأخلاق والمبادئ العامة للتشريع الإسلامي، وكانت مرحلة التربية الروحية.</p>
                    <h3>المرحلة الثانية: التشريع بالمدينة</h3>
                    <p>كانت مرحلة النضج التشريعي والتفاصيل، حيث تم تنظيم المعاملات والعبادات والأحكام العملية.</p>
                    <h3>المرحلة الثالثة: مرحلة التدوين</h3>
                    <p>جمع وتدوين الأحاديث والآثار لحفظ السنة النبوية في القرون الأولى.</p>
                    <h3>المرحلة الرابعة: الاجتهاد والاستنباط</h3>
                    <p>ظهور المذاهب الفقهية والاجتهاد الجماعي والفردي في استنباط الأحكام.</p>
                `,
                duration: "35 دقيقة",
                difficulty: "متوسط"
            },
            {
                id: 4,
                module: 2,
                title: "المذاهب الفقهية الأربعة",
                description: "الحنفي والشافعي والمالكي والحنبلي",
                content: `
                    <h3>المذهب الحنفي</h3>
                    <p>مؤسسه الإمام أبو حنيفة النعمان، ويتسم بالاستدلال بالقياس والاستحسان.</p>
                    <h3>المذهب الشافعي</h3>
                    <p>مؤسسه الإمام محمد بن إدريس الشافعي، وهو من أسس أصول الفقه.</p>
                    <h3>المذهب المالكي</h3>
                    <p>مؤسسه الإمام مالك بن أنس، ويعتمد على العمل أهل المدينة والمصلحة المرسلة.</p>
                    <h3>المذهب الحنبلي</h3>
                    <p>مؤسسه الإمام أحمد بن حنبل، ويتسم بالتشدد في المسائل والحفاظ على النصوص.</p>
                `,
                duration: "40 دقيقة",
                difficulty: "صعب"
            },
            {
                id: 5,
                module: 3,
                title: "أهمية وخصائص التشريع الإسلامي",
                description: "حفظ الضروريات والعدل والمرونة",
                content: `
                    <h3>الأهمية</h3>
                    <p>التشريع الإسلامي يحقق العدل، ينظم المجتمع، يحفظ الضروريات الخمس (الدين والنفس والعقل والمال والعرض).</p>
                    <h3>الخصائص</h3>
                    <h4>1. الشمول</h4>
                    <p>يغطي جميع جوانب الحياة الروحية والمادية.</p>
                    <h4>2. المرونة</h4>
                    <p>يتكيف مع تغير الظروف والأحوال.</p>
                    <h4>3. الصلاحية</h4>
                    <p>صالح لكل زمان ومكان.</p>
                    <h4>4. العدل</h4>
                    <p>يحقق العدل بين جميع أفراد المجتمع.</p>
                    <h4>5. الواقعية</h4>
                    <p>مراعاة طبيعة الإنسان وحاجاته.</p>
                `,
                duration: "25 دقيقة",
                difficulty: "متوسط"
            }
        ];
    }

    initializeResources() {
        return [
            {
                id: 1,
                title: "ملخص التشريع الإسلامي",
                category: "ملخصات",
                content: "ملخص شامل لجميع المفاهيم الأساسية في التشريع الإسلامي",
                icon: "📝"
            },
            {
                id: 2,
                title: "جدول مقارن بين المذاهب",
                category: "جداول",
                content: "جدول يقارن بين آراء المذاهب الفقهية الأربعة",
                icon: "📊"
            },
            {
                id: 3,
                title: "قاموس المصطلحات",
                category: "معاجم",
                content: "شرح المصطلحات الفقهية والشرعية الصعبة",
                icon: "📖"
            },
            {
                id: 4,
                title: "خريطة ذهنية",
                category: "مخططات",
                content: "خريطة ذهنية لتسلسل مراحل التشريع",
                icon: "🗺️"
            }
        ];
    }

    initializeLessonsPage() {
        const container = document.getElementById('lessonsContainer');
        container.innerHTML = '';

        const modules = {
            1: { title: "وحدة 1: المفاهيم الأساسية", color: "#D946A6" },
            2: { title: "وحدة 2: التطور التاريخي", color: "#EC4899" },
            3: { title: "وحدة 3: الخصائص والأهمية", color: "#F472B6" }
        };

        Object.keys(modules).forEach(moduleId => {
            const moduleSection = document.createElement('div');
            moduleSection.className = 'module-section';
            moduleSection.innerHTML = `<h3 style="color: ${modules[moduleId].color}; margin-bottom: 15px;">${modules[moduleId].title}</h3><div class="lessons-list"></div>`;

            const lessonsList = moduleSection.querySelector('.lessons-list');
            this.lessons.filter(l => l.module == moduleId).forEach(lesson => {
                const lessonCard = document.createElement('div');
                lessonCard.className = 'lesson-card';
                lessonCard.innerHTML = `
                    <div class="lesson-header">
                        <h4>${lesson.title}</h4>
                        <span class="lesson-duration">${lesson.duration}</span>
                    </div>
                    <p class="lesson-description">${lesson.description}</p>
                    <div class="lesson-meta">
                        <span class="difficulty difficulty-${lesson.difficulty.toLowerCase()}">${lesson.difficulty}</span>
                    </div>
                    <button class="btn btn-small" onclick="platform.viewLesson(${lesson.id})">عرض الدرس</button>
                `;
                lessonsList.appendChild(lessonCard);
            });

            container.appendChild(moduleSection);
        });
    }

    initializeResourcesPage() {
        const container = document.getElementById('resourcesContainer');
        container.innerHTML = '';

        this.resources.forEach(resource => {
            const card = document.createElement('div');
            card.className = 'resource-card';
            card.innerHTML = `
                <div class="resource-icon">${resource.icon}</div>
                <h3>${resource.title}</h3>
                <p class="resource-category">${resource.category}</p>
                <p>${resource.content}</p>
                <button class="btn btn-small" onclick="platform.viewResource(${resource.id})">عرض</button>
            `;
            container.appendChild(card);
        });
    }

    initializeDashboard() {
        const container = document.getElementById('dashboardContainer');
        const quizResults = JSON.parse(localStorage.getItem('nedaQuizResults')) || [];
        
        let bestScore = 0;
        let averageScore = 0;
        
        if (quizResults.length > 0) {
            bestScore = Math.max(...quizResults.map(r => r.score));
            averageScore = Math.round(quizResults.reduce((a, b) => a + b.score, 0) / quizResults.length);
        }

        container.innerHTML = `
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">📚</div>
                    <div class="stat-content">
                        <h3>الدروس المكتملة</h3>
                        <p class="stat-value">${this.currentUser.lessonsCompleted} من 5</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">🧪</div>
                    <div class="stat-content">
                        <h3>الاختبارات المأخوذة</h3>
                        <p class="stat-value">${quizResults.length}</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">⭐</div>
                    <div class="stat-content">
                        <h3>أفضل درجة</h3>
                        <p class="stat-value">${bestScore}%</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">📊</div>
                    <div class="stat-content">
                        <h3>متوسط الدرجات</h3>
                        <p class="stat-value">${averageScore}%</p>
                    </div>
                </div>
            </div>
            <div class="dashboard-section">
                <h3>السجل الأخير</h3>
                <div id="recentResults"></div>
            </div>
        `;

        const recentResultsDiv = document.getElementById('recentResults');
        if (quizResults.length > 0) {
            const recentQuizzes = quizResults.slice(-3).reverse();
            recentQuizzes.forEach(result => {
                const resultDiv = document.createElement('div');
                resultDiv.className = 'result-item';
                const levelClass = result.level.toLowerCase();
                resultDiv.innerHTML = `
                    <div class="result-info">
                        <strong>الاختبار - ${result.date}</strong>
                        <small>${result.correctAnswers} إجابة صحيحة من ${result.totalQuestions}</small>
                    </div>
                    <div class="result-score">
                        <span class="score-badge ${levelClass}">${result.score}%</span>
                        <span class="level-text">${result.level}</span>
                    </div>
                `;
                recentResultsDiv.appendChild(resultDiv);
            });
        } else {
            recentResultsDiv.innerHTML = '<p style="text-align: center; color: #7f8c8d;">لم تأخذ أي اختبارات بعد</p>';
        }
    }

    viewLesson(id) {
        const lesson = this.lessons.find(l => l.id === id);
        if (lesson) {
            const modal = document.createElement('div');
            modal.className = 'lesson-modal';
            modal.innerHTML = `
                <div class="lesson-modal-content">
                    <button class="modal-close" onclick="this.parentElement.parentElement.remove()">×</button>
                    <h2>${lesson.title}</h2>
                    <div class="modal-meta">
                        <span>⏱️ ${lesson.duration}</span>
                        <span>📖 صعوبة: ${lesson.difficulty}</span>
                    </div>
                    <div class="lesson-body">${lesson.content}</div>
                    <div class="lesson-actions">
                        <button class="btn btn-primary" onclick="platform.markLessonComplete(${lesson.id})">تم فهم الدرس</button>
                        <button class="btn btn-secondary" onclick="this.closest('.lesson-modal').remove()">إغلاق</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }
    }

    viewResource(id) {
        const resource = this.resources.find(r => r.id === id);
        if (resource) {
            alert(`${resource.title}\n\n${resource.content}`);
        }
    }

    markLessonComplete(id) {
        const completedLessons = JSON.parse(localStorage.getItem('completedLessons')) || [];
        if (!completedLessons.includes(id)) {
            completedLessons.push(id);
            localStorage.setItem('completedLessons', JSON.stringify(completedLessons));
            this.currentUser.lessonsCompleted = completedLessons.length;
            localStorage.setItem('nedaUser', JSON.stringify(this.currentUser));
            document.querySelector('.lesson-modal')?.remove();
            alert('تم تحديث سجلك بنجاح!');
        }
    }

    updateUserLevel() {
        const quizResults = JSON.parse(localStorage.getItem('nedaQuizResults')) || [];
        let level = 'مبتدئة';
        
        if (quizResults.length > 0) {
            const avgScore = quizResults.reduce((a, b) => a + b.score, 0) / quizResults.length;
            if (avgScore >= 90) level = 'متميزة';
            else if (avgScore >= 80) level = 'ممتازة';
            else if (avgScore >= 70) level = 'جيدة جداً';
            else if (avgScore >= 60) level = 'جيدة';
        }
        
        document.getElementById('userLevel').textContent = level;
    }
}

function showSection(section) {
    document.querySelectorAll('.section-page').forEach(s => s.style.display = 'none');
    
    switch(section) {
        case 'home':
            document.getElementById('homeSection').style.display = 'block';
            break;
        case 'lessons':
            document.getElementById('lessonsSection').style.display = 'block';
            break;
        case 'resources':
            document.getElementById('resourcesSection').style.display = 'block';
            break;
        case 'quiz':
            document.getElementById('quizSection').style.display = 'block';
            loadQuizInterface();
            break;
        case 'dashboard':
            document.getElementById('dashboardSection').style.display = 'block';
            platform.initializeDashboard();
            break;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function logout() {
    if (confirm('هل تريدين فعلاً تسجيل الخروج؟')) {
        localStorage.removeItem('nedaUser');
        location.reload();
    }
}

function loadQuizInterface() {
    const container = document.getElementById('quizContainer');
    container.innerHTML = `
        <div class="quiz-start">
            <h3>اختبار تاريخ التشريع الإسلامي الشامل</h3>
            <p>يتضمن هذا الاختبار 60 سؤالاً يغطي جميع أجزاء المنهج</p>
            <div class="quiz-info-grid">
                <div><strong>عدد الأسئلة:</strong> 60</div>
                <div><strong>الوقت المتوقع:</strong> 45 دقيقة</div>
                <div><strong>النقاط الكاملة:</strong> 100</div>
                <div><strong>الأسئلة:</strong> متعددة الأنواع</div>
            </div>
            <button class="btn btn-primary" onclick="startQuiz()">بدء الاختبار</button>
        </div>
    `;
}

function startQuiz() {
    window.location.href = 'quiz-advanced.html';
}

const platform = new NedaPlatform();
