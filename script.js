// 네비게이션 스크롤 효과
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 모바일 메뉴 토글
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// 메뉴 링크 클릭 시 모바일 메뉴 닫기
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 스크롤 탑 버튼
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// 스크롤 시 섹션 페이드인 효과
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// 관찰할 요소들
const sections = document.querySelectorAll('.section, .content-card, .personality-card, .philosophy-card, .timeline-item, .future-card, .contact-card');
sections.forEach(section => {
    observer.observe(section);
});

// 부드러운 스크롤 (네비게이션 링크)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // 네비게이션 높이 고려
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 타이핑 효과 (선택사항 - 헤더 타이틀에 적용)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 페이지 로드 시 애니메이션
window.addEventListener('load', () => {
    // 스크롤 인디케이터 페이드인
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.transition = 'opacity 1s ease-in';
        setTimeout(() => {
            scrollIndicator.style.opacity = '1';
        }, 500);
    }
    
    // 프로필 카드 애니메이션
    const profileCard = document.querySelector('.profile-card');
    if (profileCard) {
        profileCard.style.transform = 'scale(0.9)';
        profileCard.style.opacity = '0';
        profileCard.style.transition = 'all 0.8s ease-out';
        setTimeout(() => {
            profileCard.style.transform = 'scale(1)';
            profileCard.style.opacity = '1';
        }, 300);
    }
});

// 카드 호버 효과 강화
document.querySelectorAll('.personality-card, .future-card, .timeline-content').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// 연락처 카드 클릭 효과
const contactCard = document.querySelector('.contact-card');
if (contactCard) {
    contactCard.addEventListener('click', () => {
        contactCard.style.transform = 'scale(0.98)';
        setTimeout(() => {
            contactCard.style.transform = 'scale(1)';
        }, 200);
    });
}

// 콘솔 메시지 (개발자용)
console.log('%c👨‍💻 김민수의 자기소개 페이지', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%c이 페이지는 HTML, CSS, JavaScript로 제작되었습니다.', 'color: #6b7280; font-size: 12px;');

