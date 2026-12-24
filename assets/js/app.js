/* ============================================ */
/* WebCraft Academy - Core App Functions        */
/* ============================================ */

const WebCraft = {
    // 1. Dark Mode Management
    initDarkMode: function() {
        const themeToggle = document.getElementById('theme-toggle');
        const html = document.documentElement;
        
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            html.classList.add('dark');
        }
        
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                html.classList.toggle('dark');
                localStorage.theme = html.classList.contains('dark') ? 'dark' : 'light';
            });
        }
    },

    // 2. Scroll Animations
    initAnimations: function() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });
        
        document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    },

    // 3. Step Indicator Logic
    initStepIndicator: function() {
        const steps = document.querySelectorAll('.step');
        if (steps.length === 0) return;

        const sections = [
            document.getElementById('theory'),
            document.getElementById('playground'),
            document.getElementById('project'),
            document.getElementById('quiz')
        ].filter(Boolean); // Remove nulls if a section is missing

        function update() {
            const scrollPos = window.scrollY + 200;
            sections.forEach((section, idx) => {
                if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
                    steps.forEach((step, sIdx) => {
                        step.classList.remove('active', 'completed');
                        if (sIdx < idx) step.classList.add('completed');
                        else if (sIdx === idx) step.classList.add('active');
                    });
                }
            });
        }
        
        window.addEventListener('scroll', update);
        update(); // Run once on load
    },

    // Master Init Function
    init: function() {
        this.initDarkMode();
        this.initAnimations();
        this.initStepIndicator();
    }
};

// Run when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    WebCraft.init();
});