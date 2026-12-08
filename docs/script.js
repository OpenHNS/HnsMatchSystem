(() => {
    const root = document.documentElement;
    const button = document.querySelector('#theme');

    try {
        if (localStorage.getItem('hns-theme') === 'light') root.classList.add('light')
    } catch (e) {}

    function label() {
        button.textContent = root.classList.contains('light') ? '☾' : '☀';
        button.setAttribute('aria-label', 'Переключить тему')
    }

    if (button) {
        label();
        button.addEventListener('click', () => {
            root.classList.toggle('light');
            label();
            try {
                localStorage.setItem('hns-theme', root.classList.contains('light') ? 'light' : 'dark')
            } catch (e) {}
        })
    }

    const links = [...document.querySelectorAll('.sidebar a')];

    function active() {
        links.forEach(a => a.classList.toggle('active', a.hash === (location.hash || '#installation') || location.hash.startsWith(a.hash + '-')))
    }

    window.addEventListener('hashchange', active);
    active()
})();
