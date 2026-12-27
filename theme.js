const themeBtn = document.getElementById('theme-toggle');
const root = document.documentElement;

themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
});