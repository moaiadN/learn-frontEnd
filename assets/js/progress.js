/* ============================================ */
/* WebCraft Academy - Progress Tracking         */
/* ============================================ */

const ProgressSystem = {
    moduleId: '',
    nextUrl: '',
    storageKey: 'webcraft_progress',
    isLastModule: false,

    init: function(moduleId, nextUrl, isLastModule = false) {
        this.moduleId = moduleId;
        this.nextUrl = nextUrl;
        this.isLastModule = isLastModule;
        this.checkStatus();
    },

    load: function() {
        return JSON.parse(localStorage.getItem(this.storageKey) || '{}');
    },

    save: function(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    },

    checkStatus: function() {
        const progress = this.load();
        const completeBtn = document.getElementById('complete-section');
        const nextLink = document.getElementById('next-section-link');

        if (progress[this.moduleId]?.status === 'completed') {
            // Already completed
            if (completeBtn) {
                completeBtn.innerHTML = '<i class="fa-solid fa-check-circle"></i> <span>تم إكمال هذا القسم ✓</span>';
                completeBtn.classList.add('btn-completed');
                completeBtn.disabled = true;
            }
            if (nextLink && !this.isLastModule) {
                this.unlockNextButton(nextLink);
            }
        } else {
            // Not completed yet
            if (completeBtn) {
                completeBtn.addEventListener('click', () => this.markAsCompleted());
            }
        }
    },

    markAsCompleted: function() {
        const progress = this.load();
        progress[this.moduleId] = { 
            status: 'completed', 
            completedAt: Date.now(), 
            quizScore: (typeof QuizSystem !== 'undefined') ? QuizSystem.score : 0
        };
        this.save(progress);

        const completeBtn = document.getElementById('complete-section');
        if (completeBtn) {
            completeBtn.innerHTML = '<i class="fa-solid fa-check-circle"></i> <span>تم ✓</span>';
            completeBtn.classList.add('btn-completed');
            completeBtn.disabled = true;
        }

        const nextLink = document.getElementById('next-section-link');
        if (nextLink && !this.isLastModule) {
            this.unlockNextButton(nextLink);
        }

        // 🎉 إذا كان هذا آخر قسم، اعرض شاشة التهنئة
        if (this.isLastModule) {
            this.showCompletionModal();
        } else {
            // الانتقال التلقائي بعد 1.5 ثانية
            setTimeout(() => {
                window.location.href = this.nextUrl;
            }, 1500);
        }
    },

    unlockNextButton: function(element) {
        element.classList.remove('bg-slate-300', 'text-slate-500', 'cursor-not-allowed', 'pointer-events-none', 'dark:bg-slate-700', 'dark:text-slate-400');
        element.classList.add('bg-primary', 'text-white', 'hover:bg-sky-600');
        element.style.pointerEvents = 'auto';
        element.innerHTML = '<span>انتقل للقسم التالي</span> <i class="fa-solid fa-arrow-left"></i>';
    },

    // 🎊 شاشة التهنئة لإكمال المرحلة الأساسية
    showCompletionModal: function() {
        // إنشاء الـ modal ديناميكياً
        const modal = document.createElement('div');
        modal.className = 'completion-modal';
        modal.innerHTML = `
            <div class="completion-modal-overlay"></div>
            <div class="completion-modal-content">
                <div class="confetti-container">
                    <div class="confetti"></div>
                    <div class="confetti"></div>
                    <div class="confetti"></div>
                    <div class="confetti"></div>
                    <div class="confetti"></div>
                    <div class="confetti"></div>
                    <div class="confetti"></div>
                    <div class="confetti"></div>
                </div>
                
                <div class="completion-icon">
                    <i class="fa-solid fa-graduation-cap"></i>
                </div>
                
                <h2 class="completion-title">🎉 مبروك التخرج! 🎓</h2>
                <p class="completion-subtitle">لقد أكملت المرحلة الأساسية بنجاح</p>
                
                <p class="completion-message">
                    أنت الآن تمتلك الأساس المتين لبناء مواقع ويب احترافية. 
                    المرحلة المتقدمة قيد التطوير، وستكون جاهزة قريباً!
                </p>
                
                <div class="completion-buttons">
                    <a href="../index.html" class="btn-primary-large">
                        <i class="fa-solid fa-home ml-2"></i>
                        العودة للرئيسية
                    </a>
                </div>
                
                <div class="completion-footer">
                    <p>صُنع بـ <i class="fa-solid fa-heart text-danger"></i> لك</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // تفعيل الحركة بعد لحظة
        setTimeout(() => {
            modal.classList.add('active');
        }, 100);
    }
};