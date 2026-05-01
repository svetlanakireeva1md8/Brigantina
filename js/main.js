// js/main.js
// Ждём полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    // Прелоадер - скрываем после загрузки страницы
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                preloader.classList.add('hide');
            }, 500);
        });
    }

    // Кнопка "Узнать подробнее" - переход в VK
    const learnMoreBtn = document.getElementById('learnMoreBtn');
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function() {
            window.open('https://vk.com/brigantinegroup', '_blank');
        });
    }

    // Кнопка "Перейти в VK" в секции VK-сообщества
    const vkCommunityButton = document.getElementById('vkCommunityButton');
    if (vkCommunityButton) {
        vkCommunityButton.addEventListener('click', function() {
            window.open('https://vk.com/brigantinegroup', '_blank');
        });
    }

    // Иконка VK в баннере
    const vkSocialBlock = document.getElementById('vkSocialBlock');
    if (vkSocialBlock) {
        vkSocialBlock.addEventListener('click', function() {
            window.open('https://vk.com/brigantinegroup', '_blank');
        });
    }

    // Функция для показа уведомления
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%)';
        notification.style.backgroundColor = '#1B4E31';
        notification.style.color = '#FFF9EE';
        notification.style.padding = '12px 24px';
        notification.style.borderRadius = '60px';
        notification.style.fontFamily = 'Geologica, sans-serif';
        notification.style.fontSize = '14px';
        notification.style.zIndex = '9999';
        notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '1';
        }, 10);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 2000);
    }

    // Автоматическая замена пробелов на неразрывные после предлогов
    function fixOrphanPrepositions() {
        const elements = document.querySelectorAll('.about-text, .stat-card p, .benefit-card p, .step-item p, .hero-subtitle, .footer-sign, .steps-text-main, .vk-community-text p');
        const prepositions = ['в', 'на', 'с', 'по', 'из', 'от', 'до', 'без', 'для', 'к', 'о', 'у', 'за', 'при', 'под', 'и', 'а', 'но', 'или', 'не', 'ни'];
        
        elements.forEach(el => {
            if (el.dataset.fixedOrphans === 'true') return;
            
            let html = el.innerHTML;
            prepositions.forEach(prep => {
                const regex = new RegExp(`\\s${prep}\\s`, 'gi');
                html = html.replace(regex, ` ${prep}&nbsp;`);
            });
            el.innerHTML = html;
            el.dataset.fixedOrphans = 'true';
        });
    }
    
    setTimeout(fixOrphanPrepositions, 100);

    // Копирование данных из контактных карточек
    const contactCards = document.querySelectorAll('.contact-card');
    
    if (contactCards.length > 0) {
        contactCards.forEach((card) => {
            card.addEventListener('click', function(e) {
                e.stopPropagation();
                
                const info = this.querySelector('.contact-info');
                if (!info) return;
                
                const title = info.querySelector('h5').innerText;
                const value = info.querySelector('p').innerText;
                
                let copyText = '';
                let notificationText = '';
                
                if (title === 'Телефон') {
                    copyText = value;
                    notificationText = 'Телефон скопирован: ' + value;
                } else if (title === 'Email') {
                    copyText = value;
                    notificationText = 'Email скопирован: ' + value;
                } else if (title === 'Telegram') {
                    window.open('https://t.me/' + value.replace('@', ''), '_blank');
                    return;
                } else if (title === 'YouTube') {
                    window.open('https://www.youtube.com/@' + value.replace('@', ''), '_blank');
                    return;
                }
                
                if (copyText) {
                    navigator.clipboard.writeText(copyText).then(() => {
                        showNotification(notificationText);
                    }).catch(() => {
                        alert('Не удалось скопировать');
                    });
                }
            });
        });
    }

    // Контакты в футере
    const footerContacts = document.querySelectorAll('.footer-contact-item');
    if (footerContacts.length > 0) {
        footerContacts.forEach((contact) => {
            contact.addEventListener('click', function(e) {
                e.stopPropagation();
                const imgSrc = this.querySelector('img').getAttribute('src');
                const valueSpan = this.querySelector('.contact-value').innerText;
                
                if (imgSrc.includes('phone.svg')) {
                    navigator.clipboard.writeText(valueSpan).then(() => {
                        showNotification('Телефон скопирован: ' + valueSpan);
                    }).catch(() => {
                        alert('Не удалось скопировать телефон');
                    });
                } else if (imgSrc.includes('mail.svg')) {
                    navigator.clipboard.writeText(valueSpan).then(() => {
                        showNotification('Email скопирован: ' + valueSpan);
                    }).catch(() => {
                        alert('Не удалось скопировать email');
                    });
                } else if (imgSrc.includes('vk.svg')) {
                    window.open('https://vk.com/brigantinegroup', '_blank');
                } else if (imgSrc.includes('telegram.svg')) {
                    const tgUsername = valueSpan.replace('@', '');
                    window.open('https://t.me/' + tgUsername, '_blank');
                }
            });
        });
    }

    // Анимация при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.stat-card, .benefit-card, .step-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
    
    // Ленивая загрузка
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        console.log(`Lazy loading supported, ${images.length} images will lazy load`);
    } else {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
});