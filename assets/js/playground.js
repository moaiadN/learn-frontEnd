/* ============================================ */
/* WebCraft Academy - Interactive Playground    */
/* ============================================ */

const Playground = {
    init: function() {
        const editor = document.getElementById('html-editor');
        const preview = document.getElementById('preview-frame');
        const resetBtn = document.getElementById('reset-code');

        if (!editor || !preview) return;

        const defaultCode = editor.value;

        const updatePreview = () => {
            const blob = new Blob([editor.value], { type: 'text/html' });
            preview.src = URL.createObjectURL(blob);
        };

        // Debounced input
        let debounceTimer;
        editor.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(updatePreview, 300);
        });

        // Reset button
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                if (confirm('هل تريد إعادة تعيين الكود إلى الحالة الافتراضية؟')) {
                    editor.value = defaultCode;
                    updatePreview();
                }
            });
        }

        // Initial render
        updatePreview();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Playground.init();
});