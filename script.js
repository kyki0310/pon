document.addEventListener('DOMContentLoaded', () => {
    // --- Плавное появление элементов при скролле ---
    const fadeElements = document.querySelectorAll('.fade-in-element');

    const observerOptions = {
        root: null, // Наблюдатель относительно viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% элемента должен быть виден
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Прекратить наблюдение после появления
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // --- Логика для модального окна ---
    const ctaButton = document.querySelector('.cta-button');
    const welcomeModal = document.getElementById('welcomeModal');
    const closeButton = document.querySelector('.close-button');
    const modalActionButton = document.querySelector('.modal-action-button');

    if (ctaButton && welcomeModal && closeButton) {
        // Открытие модального окна при клике на кнопку
        ctaButton.addEventListener('click', (event) => {
            event.preventDefault(); // Предотвращаем стандартное поведение кнопки (если она в форме)
            welcomeModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Запрещаем прокрутку страницы под модальным окном
        });

        // Функция для закрытия модального окна
        const closeModal = () => {
            welcomeModal.classList.remove('active');
            document.body.style.overflow = ''; // Восстанавливаем прокрутку страницы
        };

        // Закрытие модального окна при клике на крестик
        closeButton.addEventListener('click', closeModal);

        // Закрытие модального окна при клике на дополнительную кнопку
        if (modalActionButton) {
            modalActionButton.addEventListener('click', closeModal);
        }


        // Закрытие модального окна при клике вне его содержимого
        welcomeModal.addEventListener('click', (event) => {
            if (event.target === welcomeModal) { // Если клик был по оверлею, а не по содержимому
                closeModal();
            }
        });

        // Закрытие модального окна при нажатии Esc
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && welcomeModal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    // --- Кастомный курсор (опционально, закомментировано) ---
    // Для более продвинутого кастомного курсора в виде точки, которая следует за мышью
    // потребуется создать div-элемент и обновлять его позицию через JS,
    // скрывая при этом системный курсор.
    // Если хотите активировать, раскомментируйте этот блок и добавьте соответствующие стили в CSS.
    /*
    const customCursor = document.createElement('div');
    customCursor.classList.add('custom-dot-cursor');
    document.body.appendChild(customCursor);

    document.addEventListener('mousemove', (e) => {
        customCursor.style.left = `${e.clientX}px`;
        customCursor.style.top = `${e.clientY}px`;
    });
    // Добавить в CSS:
    // .custom-dot-cursor {
    //     position: fixed;
    //     width: 10px;
    //     height: 10px;
    //     background-color: var(--lavender);
    //     border-radius: 50%;
    //     pointer-events: none;
    //     transform: translate(-50%, -50%);
    //     z-index: 9999;
    //     transition: transform 0.1s ease-out;
    // }
    // body { cursor: none; }
    */
});