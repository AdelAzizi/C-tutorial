document.addEventListener('DOMContentLoaded', () => {
    const tocElement = document.getElementById('toc');
    const contentElement = document.getElementById('content');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const body = document.body;

    const sections = [
        { id: '00-introduction', title: 'مقدمه و معرفی' },
        { id: '01-hello-world', title: 'اولین برنامه C++' },
        { id: '02-compilation', title: 'کامپایل و اجرا' },
        { id: '03-language-basics', title: 'مبانی زبان' },
        { id: '04-data-types', title: 'انواع داده‌ها' },
        { id: '05-control-flow', title: 'ساختارهای کنترل' },
        { id: '06-arrays-and-pointers', title: 'آرایه‌ها و اشاره‌گرها' },
        { id: '07-functions', title: 'توابع' },
        { id: '08-collections', title: 'ساختارهای داده مجموعه‌ای' },
        { id: '09-glossary', title: 'واژه‌نامه' }
    ];

    let completedSections = JSON.parse(localStorage.getItem('completedSections')) || [];

    function populateTOC() {
        tocElement.innerHTML = ''; // Clear existing TOC
        const isAllComplete = sections.every(s => s.id === '09-glossary' || completedSections.includes(s.id));

        sections.forEach((section, index) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${section.id}`;
            a.textContent = section.title;
            a.dataset.url = `sections/${section.id}.html`;

            const isCompleted = completedSections.includes(section.id);
            if (isCompleted) {
                li.classList.add('completed');
            }

            const isLocked = index > 0 && !completedSections.includes(sections[index - 1].id) && section.id !== '09-glossary';
            if (isLocked) {
                li.classList.add('locked');
            }

            li.appendChild(a);
            tocElement.appendChild(li);
        });

        if (isAllComplete && tocElement.querySelector('.congrats') == null) {
            const congrats = document.createElement('p');
            congrats.className = 'congrats';
            congrats.textContent = 'شما تمام بخش‌ها را تکمیل کرده‌اید! 🎉';
            congrats.style.textAlign = 'center';
            congrats.style.marginTop = '1rem';
            tocElement.appendChild(congrats);
        }
    }

    async function loadSection(url, callback) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const text = await response.text();
            contentElement.innerHTML = text;
            if (callback) callback();
        } catch (error) {
            contentElement.innerHTML = `<p>متاسفانه در بارگذاری این بخش مشکلی پیش آمد. لطفاً دوباره تلاش کنید.</p><p>Error: ${error.message}</p>`;
        }
    }

    function handleSectionCompletion(sectionId) {
        if (!completedSections.includes(sectionId)) {
            completedSections.push(sectionId);
            localStorage.setItem('completedSections', JSON.stringify(completedSections));
        }
        populateTOC();

        const currentIndex = sections.findIndex(s => s.id === sectionId);
        const nextSection = sections[currentIndex + 1];
        if (nextSection) {
            const nextSectionLink = tocElement.querySelector(`a[href="#${nextSection.id}"]`);
            if (nextSectionLink) {
                nextSectionLink.click();
            }
        }
    }

    function attachEventListeners() {
        const completeButton = contentElement.querySelector('.complete-btn');
        if (completeButton) {
            const sectionId = completeButton.dataset.sectionId;
            if (completedSections.includes(sectionId)) {
                completeButton.textContent = 'تکمیل شد ✔';
                completeButton.disabled = true;
            }
        }
    }

    tocElement.addEventListener('click', (event) => {
        const link = event.target.closest('a');
        if (link && !link.parentElement.classList.contains('locked')) {
            event.preventDefault();
            const url = link.dataset.url;
            document.querySelectorAll('#toc a').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            loadSection(url, attachEventListeners);
            window.location.hash = link.hash;
        } else if (link) {
            event.preventDefault();
        }
    });

    contentElement.addEventListener('click', (event) => {
        if (event.target.classList.contains('complete-btn')) {
            const sectionId = event.target.dataset.sectionId;
            event.target.textContent = 'تکمیل شد ✔';
            event.target.disabled = true;
            handleSectionCompletion(sectionId);
        }
        if (event.target.classList.contains('check-quiz-btn')) {
            handleQuizCheck(event.target);
        }
    });

    function handleQuizCheck(button) {
        const quizContainer = button.closest('.quiz');
        const form = quizContainer.querySelector('form');
        const quizType = form.id.split('-')[0]; // 'mc' or 'matching'

        if (quizType === 'mc' || form.id === 'quiz-form') {
            const radioButtons = form.querySelectorAll('input[type="radio"]');
            const selected = form.querySelector('input[type="radio"]:checked');
            const feedbackContainer = quizContainer.querySelector('.feedback-container, #quiz-feedback');

            if (!selected) {
                feedbackContainer.textContent = 'لطفاً یک گزینه را انتخاب کنید.';
                feedbackContainer.style.color = 'orange';
                return;
            }

            // This is a simple example. A real implementation would have a map of answers.
            const correctAnswers = { 'quiz-form': 'c', 'mc-form-2': 'b' };
            const correctAnswer = correctAnswers[form.id];

            if (selected.value === correctAnswer) {
                feedbackContainer.textContent = '✅ صحیح است!';
                feedbackContainer.style.color = 'lightgreen';
            } else {
                feedbackContainer.textContent = '❌ اشتباه است. دوباره تلاش کنید.';
                feedback.style.color = 'salmon';
            }
        } else if (quizType === 'matching') {
            const selects = form.querySelectorAll('select');
            let allCorrect = true;
            selects.forEach(select => {
                const isCorrect = select.value === select.dataset.correct;
                const icon = select.nextElementSibling;
                if(select.value) {
                   icon.textContent = isCorrect ? '✅' : '❌';
                } else {
                   icon.textContent = '';
                }
                if (!isCorrect && select.value) allCorrect = false;
            });
            const feedbackContainer = quizContainer.querySelector('.feedback-container');
            if(Array.from(selects).some(s => !s.value)) {
                feedbackContainer.textContent = 'لطفاً تمام موارد را مطابقت دهید.';
                feedbackContainer.style.color = 'orange';
            } else if (allCorrect) {
                feedbackContainer.textContent = 'عالی! همه موارد صحیح هستند.';
                feedbackContainer.style.color = 'lightgreen';
            } else {
                feedbackContainer.textContent = 'برخی موارد نادرست هستند. دوباره تلاش کنید.';
                feedback-container.style.color = 'salmon';
            }
        }
    }

    // Initial setup
    populateTOC();

    if (window.location.hash) {
        const link = document.querySelector(`a[href="${window.location.hash}"]`);
        if (link && !link.parentElement.classList.contains('locked')) {
            link.click();
        } else {
            document.querySelector('#toc a:not(.locked)').click();
        }
    } else {
        document.querySelector('#toc a:not(.locked)').click();
    }

    sidebarToggle.addEventListener('click', () => {
        body.classList.toggle('sidebar-collapsed');
    });
});
