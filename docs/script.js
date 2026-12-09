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

    const typewriter = document.querySelector('#typewriter');
    if (typewriter) {
        const phrases = [
            'Хнс микс система',
            'hns mix system',
            'Скачать хнс онлайн',
            "Hide'N'Seek",
            'Система матчей хнс'
        ];
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!reducedMotion) {
            let phraseIndex = 0;
            let characterIndex = phrases[0].length;
            let deleting = true;

            const type = () => {
                const phrase = phrases[phraseIndex];

                if (!deleting) {
                    characterIndex += 1;
                    typewriter.textContent = phrase.slice(0, characterIndex);

                    if (characterIndex === phrase.length) {
                        deleting = true;
                        window.setTimeout(type, 1700);
                        return
                    }
                } else {
                    characterIndex -= 1;
                    typewriter.textContent = phrase.slice(0, characterIndex);

                    if (characterIndex === 0) {
                        deleting = false;
                        phraseIndex = (phraseIndex + 1) % phrases.length;
                        window.setTimeout(type, 350);
                        return
                    }
                }

                window.setTimeout(type, deleting ? 38 : 82)
            };

            window.setTimeout(type, 1700)
        }
    }

    function active() {
        links.forEach(a => a.classList.toggle('active', a.hash === (location.hash || '#installation') || location.hash.startsWith(a.hash + '-')))
    }

    window.addEventListener('hashchange', active);
    active()

    const progress = document.querySelector('#reading-progress-bar');
    if (progress) {
        const updateProgress = () => {
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const value = height > 0 ? Math.min(100, (window.scrollY / height) * 100) : 0;
            progress.style.width = `${value}%`
        };
        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress()
    }

    document.querySelectorAll('pre').forEach(pre => {
        const source = pre.textContent;
        const copy = document.createElement('button');
        copy.className = 'copy-code';
        copy.type = 'button';
        copy.textContent = 'Копировать';
        copy.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(source);
                copy.textContent = 'Скопировано';
                setTimeout(() => { copy.textContent = 'Копировать' }, 1600)
            } catch (e) {
                copy.textContent = 'Не удалось'
            }
        });
        pre.append(copy)
    })
})();
