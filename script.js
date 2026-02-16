// script.js - Common functionality for all pages

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-bars');
            this.querySelector('i').classList.toggle('fa-times');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            }
        });
    });
    
    // Page navigation dots
    const pageDots = document.querySelectorAll('.page-dot');
    if (pageDots.length > 0) {
        pageDots.forEach(dot => {
            dot.addEventListener('click', function() {
                const page = this.getAttribute('data-page');
                if (page === 'home') {
                    window.location.href = 'index.html';
                } else {
                    window.location.href = `${page}.html`;
                }
            });
        });
        
        // Highlight current page dot
        const currentPage = window.location.pathname.split('/').pop().split('.')[0];
        if (currentPage === 'index' || currentPage === '') {
            document.querySelector('.page-dot[data-page="home"]').classList.add('active');
        } else {
            document.querySelector(`.page-dot[data-page="${currentPage}"]`).classList.add('active');
        }
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add active class to current nav link
    const currentLocation = window.location.href;
    navLinks.forEach(link => {
        if (link.href === currentLocation) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});