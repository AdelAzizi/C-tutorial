document.addEventListener('DOMContentLoaded', () => {
    const tocElement = document.getElementById('toc');
    const contentElement = document.getElementById('content');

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
        sections.forEach((section, index) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${section.id}`;
            a.textContent = section.title;
            a.dataset.url = `sections/${section.id}.html`;

            // Basic locking logic: only first section is unlocked initially, or if completed
            // For now, let's keep it simple and unlock all for development.
            // A more robust implementation would check against `completedSections`.
            // if (index > 0 && !completedSections.includes(sections[index - 1].id)) {
            //     li.classList.add('locked');
            // }

            li.appendChild(a);
            tocElement.appendChild(li);
        });
    }

    async function loadSection(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const text = await response.text();
            contentElement.innerHTML = text;
        } catch (error) {
            contentElement.innerHTML = `<p>متاسفانه در بارگذاری این بخش مشکلی پیش آمد. لطفاً دوباره تلاش کنید.</p><p>Error: ${error.message}</p>`;
        }
    }

    tocElement.addEventListener('click', (event) => {
        if (event.target.tagName === 'A') {
            event.preventDefault();
            const url = event.target.dataset.url;

            // Update active link
            document.querySelectorAll('#toc a').forEach(link => link.classList.remove('active'));
            event.target.classList.add('active');

            loadSection(url);
            // Update URL hash for better navigation history
            window.location.hash = event.target.hash;
        }
    });

    // Initial setup
    populateTOC();

    // Load content based on hash on page load
    if (window.location.hash) {
        const link = document.querySelector(`a[href="${window.location.hash}"]`);
        if (link) {
            link.click();
        }
    }
});
