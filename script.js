// Main JavaScript for the horror site
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add eerie sound effects on hover (optional)
    const cards = document.querySelectorAll('.feature-card, .story-card, .video-card, .spot-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Random scary quotes that appear occasionally
    const scaryQuotes = [
        "誰かがあなたを見ています...",
        "後ろを振り返らないでください",
        "深夜の3時33分です",
        "あなたは一人ではありません",
        "影が動いています..."
    ];

    // Show random quote occasionally (very subtle)
    if (Math.random() < 0.1) { // 10% chance
        setTimeout(() => {
            showScaryMessage(scaryQuotes[Math.floor(Math.random() * scaryQuotes.length)]);
        }, Math.random() * 30000 + 10000); // Between 10-40 seconds
    }

    // Parallax effect for fog
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const fog = document.querySelector('.fog-overlay');
        if (fog) {
            fog.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
});

// Show scary message function
function showScaryMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.9);
        color: #8b0000;
        padding: 2rem;
        border-radius: 10px;
        border: 1px solid #8b0000;
        z-index: 10000;
        font-size: 1.2rem;
        text-align: center;
        box-shadow: 0 0 30px rgba(139, 0, 0, 0.5);
        animation: fadeInOut 4s ease-in-out;
    `;
    
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 4000);
}

// Add CSS animation for scary message
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }
    
    .nav-menu.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: rgba(0, 0, 0, 0.95);
        padding: 1rem;
        border-top: 1px solid rgba(139, 0, 0, 0.3);
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            display: none;
        }
    }
`;
document.head.appendChild(style);

// Filter functionality for stories, videos, and spots
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('[data-category], [data-region]');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-category') || this.getAttribute('data-region');
            
            items.forEach(item => {
                const itemCategory = item.getAttribute('data-category') || item.getAttribute('data-region');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease-in-out';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Initialize filters when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeFilters);

// Add fade in animation
const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(fadeInStyle);
