document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animation Observer for fading in elements
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Stop observing once it has appeared
            }
        });
    }, observerOptions);

    const faders = document.querySelectorAll('.fade-in');
    faders.forEach(fader => {
        observer.observe(fader);
    });

    // Add slight interactive animation to buttons on click
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        btn.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        btn.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1.05)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    // Calendar Selection Logic
    const calendarDays = document.getElementById('calendarDays');
    if (calendarDays) {
        const dates = calendarDays.querySelectorAll('span:not(.disabled)');
        dates.forEach(date => {
            date.addEventListener('click', () => {
                // Remove selected class from all
                dates.forEach(d => d.classList.remove('selected'));
                // Add selected class to clicked
                date.classList.add('selected');
            });
        });
    }

    // Tab Switching Logic
    const tabHeaders = document.querySelectorAll('#campTabs span');
    const tabPanes = document.querySelectorAll('.tab-pane');

    if (tabHeaders.length > 0) {
        tabHeaders.forEach(header => {
            header.addEventListener('click', () => {
                // Remove active from all headers
                tabHeaders.forEach(h => h.classList.remove('active'));
                // Add active to clicked header
                header.classList.add('active');
                
                // Hide all tab panes
                tabPanes.forEach(pane => pane.style.display = 'none');
                
                // Show target tab pane
                const targetId = header.getAttribute('data-target');
                const targetPane = document.getElementById(targetId);
                if (targetPane) {
                    targetPane.style.display = 'block';
                }
            });
        });
    }
});
