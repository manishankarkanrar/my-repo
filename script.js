document.addEventListener('DOMContentLoaded', () => {
    // Scroll to top functionality
    const scrollTopBtn = document.getElementById('scrollTop');
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Prevent form submission for demo
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Login functionality goes here!');
        });
    }
});
