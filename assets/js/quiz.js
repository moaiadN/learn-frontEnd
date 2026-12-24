/* ============================================ */
/* WebCraft Academy - Quiz System               */
/* ============================================ */

const QuizSystem = {
    currentQ: 0,
    score: 0,
    answered: false,
    questions: [],

    init: function(questionsArray) {
        this.questions = questionsArray;
        this.currentQ = 0;
        this.score = 0;
        this.render();
    },

    render: function() {
        const container = document.getElementById('quiz-container');
        if (!container) return;

        if (this.currentQ >= this.questions.length) {
            this.showResult();
            return;
        }

        const q = this.questions[this.currentQ];
        this.answered = false;

        container.innerHTML = `
            <div class="mb-6">
                <div class="flex justify-between items-center mb-3">
                    <span class="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">السؤال ${this.currentQ + 1} من ${this.questions.length}</span>
                    <span class="text-sm text-slate-500">النقاط: <span class="font-bold text-success" id="quiz-score">${this.score}</span></span>
                </div>
                <h3 class="text-xl font-bold leading-snug mb-4">${q.q}</h3>
                <div id="explanation" class="hidden mt-4 p-4 bg-primary/5 border-r-4 border-primary rounded-lg text-sm text-slate-700 dark:text-slate-300">
                    <strong class="text-primary">💡 التوضيح:</strong> ${q.explanation}
                </div>
            </div>
            <div class="space-y-3">
                ${q.options.map((opt, idx) => `
                    <button onclick="QuizSystem.checkAnswer(${idx})" class="quiz-option w-full text-right p-4 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-primary transition-all flex justify-between items-center group">
                        <span class="text-sm md:text-base">${opt}</span>
                        <i class="fa-regular fa-circle text-slate-400 group-hover:text-primary"></i>
                    </button>
                `).join('')}
            </div>
            <button id="next-btn" onclick="QuizSystem.nextQuestion()" class="hidden mt-6 w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-sky-600 transition-colors">
                ${this.currentQ === this.questions.length - 1 ? 'عرض النتيجة' : 'السؤال التالي'} <i class="fa-solid fa-arrow-left mr-2"></i>
            </button>
        `;
    },

    checkAnswer: function(selected) {
        if (this.answered) return;
        this.answered = true;
        const q = this.questions[this.currentQ];
        
        document.querySelectorAll('.quiz-option').forEach((opt, idx) => {
            opt.style.pointerEvents = 'none';
            if (idx === q.correct) {
                opt.classList.add('correct');
                opt.querySelector('i').className = 'fa-solid fa-circle-check';
            } else if (idx === selected) {
                opt.classList.add('wrong');
                opt.querySelector('i').className = 'fa-solid fa-circle-xmark';
            }
        });

        if (selected === q.correct) {
            this.score++;
            document.getElementById('quiz-score').textContent = this.score;
        }
        
        document.getElementById('explanation').classList.remove('hidden');
        document.getElementById('next-btn').classList.remove('hidden');
    },

    nextQuestion: function() {
        this.currentQ++;
        this.render();
    },

    showResult: function() {
        const container = document.getElementById('quiz-container');
        container.classList.add('hidden');
        document.getElementById('quiz-result').classList.remove('hidden');
        document.getElementById('final-score').textContent = this.score;
        
        const msg = document.getElementById('result-message');
        const emoji = document.getElementById('result-emoji');
        
        if (this.score === this.questions.length) { 
            msg.textContent = "ممتاز! فهمك مثالي."; 
            emoji.textContent = "🏆"; 
        } else if (this.score >= this.questions.length * 0.6) { 
            msg.textContent = "جيد جداً! راجع الأخطاء البسيطة."; 
            emoji.textContent = "👏"; 
        } else { 
            msg.textContent = "راجع القسم النظري وحاول مجدداً."; 
            emoji.textContent = "📚"; 
        }
    },

    reset: function() {
        this.currentQ = 0;
        this.score = 0;
        document.getElementById('quiz-result').classList.add('hidden');
        document.getElementById('quiz-container').classList.remove('hidden');
        this.render();
    }
};

// Make resetQuiz globally available for the HTML button
window.resetQuiz = function() {
    QuizSystem.reset();
};