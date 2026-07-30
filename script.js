const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Custom cursor
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor) {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    }
});

function animateFollower() {
    if (!follower) return;
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor hover effect on interactive elements
document.querySelectorAll('a, button, .work-item, .skill-block').forEach(el => {
    el.addEventListener('mouseenter', () => follower?.classList.add('hover'));
    el.addEventListener('mouseleave', () => follower?.classList.remove('hover'));
});

// Floating Leaves
const leavesContainer = document.getElementById('leaves');
const leafEmojis = ['🌿', '🍃', '🌱', '🍀'];

function createLeaf() {
    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.textContent = leafEmojis[Math.floor(Math.random() * leafEmojis.length)];
    leaf.style.left = Math.random() * 100 + '%';
    leaf.style.animationDuration = (Math.random() * 8 + 8) + 's';
    leaf.style.fontSize = (Math.random() * 1 + 0.8) + 'rem';
    leaf.style.opacity = Math.random() * 0.4 + 0.2;
    leavesContainer.appendChild(leaf);

    setTimeout(() => leaf.remove(), 16000);
}

// Keep decorative motion out of the way for visitors who request less motion.
if (!prefersReducedMotion) {
    setInterval(createLeaf, 1500);
    for (let i = 0; i < 5; i++) {
        setTimeout(createLeaf, i * 300);
    }
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start'
            });
        }
    });
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.about-grid, .skill-block, .work-item, .contact-content').forEach(el => {
    el.classList.add('reveal-ready');
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});
