// логика переключения темы через кнопку .switchTheme
(function () {
    const themes = {
        light: {
            '--main-color': '#f0f0f0',
            '--text-color': '#000000',
            '--sub-color': 'rgb(193, 22, 34)',
            '--border-light': 'rgb(153, 153, 153)',
        },
        dark: {
            '--main-color': '#1e1e2f',
            '--text-color': '#f0f0f0',
            '--sub-color': '#a0a0b0',
            '--border-light': 'rgb(153, 153, 153)',
        }
    };

    // Применение темы
    function applyTheme(themeName) {
        const theme = themes[themeName];
        if (!theme) return;

        const root = document.documentElement;
        for (const [property, value] of Object.entries(theme)) {
            root.style.setProperty(property, value);
        }

        localStorage.setItem('selectedTheme', themeName);

        // Применяем фильтр для всех элементов с классом .invert
        const invertElements = document.querySelectorAll('.invert');

        if (themeName === 'dark') {
            //  чёрные иконки → белые
            invertElements.forEach(img => {
                img.style.filter = 'brightness(0) invert(1)';
            });
        } else {
            // снимаем фильтр (возвращаем исходный чёрный цвет)
            invertElements.forEach(img => {
                img.style.filter = '';
            });
        }

        // Меняем цвет кнопки в зависимости от темы
        const switchBtn = document.querySelector('.switchTheme');
        if (switchBtn) {
            switchBtn.style.color = themeName === 'light' ? '#ffffff' : '#000000';
        }
    }

    // Загрузка сохранённой темы
    function loadSavedTheme() {
        const savedTheme = localStorage.getItem('selectedTheme');
        if (savedTheme && themes[savedTheme]) {
            applyTheme(savedTheme);
        } else {
            applyTheme('light');
        }
    }

    // Переключение темы по кнопке
    function initThemeSwitcher() {
        const switchBtn = document.querySelector('.switchTheme');
        if (!switchBtn) return;

        // Убираем старый обработчик, вешаем новый
        switchBtn.removeEventListener('click', themeToggleHandler);
        switchBtn.addEventListener('click', themeToggleHandler);
    }

    function themeToggleHandler() {
        const currentTheme = localStorage.getItem('selectedTheme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(newTheme);
    }

    // Запуск при загрузке страницы
    document.addEventListener('DOMContentLoaded', () => {
        loadSavedTheme();
        initThemeSwitcher();
    });
})();
(function () {
    document.addEventListener('DOMContentLoaded', () => {
        const slides = [
            {
                title: 'Работа на производстве,<br>которому доверяют',
                subtitle: 'Стабильность, официальное трудоустройство и возможность роста'
            },
            {
                title: 'Высокая заработная плата',
                subtitle: 'Доход выше среднего по рынку и прозрачная система премирования'
            },
            {
                title: 'Удобный график работы',
                subtitle: 'Работа предполагает 4 рабочих дня в неделю'
            },
            {
                title: 'Стабильность с 1932 года',
                subtitle: 'Мы ценим опыт, надёжность и гарантируем карьерный рост'
            }
        ];

        const titleEl = document.getElementById('sliderTitle');
        const subtitleEl = document.getElementById('sliderSubtitle');
        const prevBtn = document.querySelector('.sliderArrowPrev');
        const nextBtn = document.querySelector('.sliderArrowNext');

        if (!titleEl || !subtitleEl || slides.length === 0) return;

        let currentIndex = 0;

        // Функция отображения слайда по индексу
        function showSlide(index) {
            const slide = slides[index];
            titleEl.innerHTML = slide.title;
            subtitleEl.textContent = slide.subtitle;
        }

        // Следующий слайд (с зацикливанием)
        function nextSlide() {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex);
        }

        // Предыдущий слайд (с зацикливанием)
        function prevSlide() {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(currentIndex);
        }

        // Навешиваем обработчики на стрелки
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);

        // Показываем первый слайд при загрузке
        showSlide(currentIndex);
    });
})();
// бургер-меню
(function () {
    document.addEventListener('DOMContentLoaded', () => {
        const burger = document.querySelector('.burger');
        const headerItems = document.querySelector('.headerItems');

        if (!burger || !headerItems) return;

        // Переключение меню по клику на бургер
        burger.addEventListener('click', (e) => {
            e.stopPropagation();
            headerItems.classList.toggle('active');
            burger.classList.toggle('active');
        });

        // Закрытие меню при клике на ссылку внутри него
        const menuLinks = headerItems.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                headerItems.classList.remove('active');
                burger.classList.remove('active');
            });
        });

        // Закрытие меню при клике вне его
        document.addEventListener('click', (e) => {
            if (
                headerItems.classList.contains('active') &&
                !headerItems.contains(e.target) &&
                !burger.contains(e.target)
            ) {
                headerItems.classList.remove('active');
                burger.classList.remove('active');
            }
        });
    });
})();
(function () {
    document.addEventListener('DOMContentLoaded', () => {
        const positionsList = document.querySelector('.positionsList');
        if (!positionsList) return;

        const sortSelect = document.querySelector('.sortSelect');
        if (!sortSelect) return;

        function parseSalary(card) {
            const salaryEl = card.querySelector('.cardDetails__salary');
            if (!salaryEl) return 0;
            const text = salaryEl.textContent.replace(/\s+/g, '');
            const match = text.match(/(\d+)/);
            return match ? parseInt(match[1], 10) : 0;
        }

        function parseTitle(card) {
            const titleEl = card.querySelector('.cardDetailsTitle');
            return titleEl ? titleEl.textContent.trim().toLowerCase() : '';
        }

        function applySort() {
            const cards = Array.from(positionsList.querySelectorAll('.cardItem'));
            const sortValue = sortSelect.value;

            // Сортировка
            switch (sortValue) {
                case 'salary-asc':
                    cards.sort((a, b) => parseSalary(a) - parseSalary(b));
                    break;
                case 'salary-desc':
                    cards.sort((a, b) => parseSalary(b) - parseSalary(a));
                    break;
                case 'title-asc':
                    cards.sort((a, b) => parseTitle(a).localeCompare(parseTitle(b), 'ru'));
                    break;
                case 'title-desc':
                    cards.sort((a, b) => parseTitle(b).localeCompare(parseTitle(a), 'ru'));
                    break;
                case 'hours-asc':
                    cards.sort((a, b) => parseHours(a) - parseHours(b));
                    break;
                case 'hours-desc':
                    cards.sort((a, b) => parseHours(b) - parseHours(a));
                    break;
            }
            cards.forEach(card => positionsList.appendChild(card));
        }

        sortSelect.addEventListener('change', applySort);
    });
})();