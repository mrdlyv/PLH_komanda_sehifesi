function toggleDesc(button) {
    const infoBox = button.nextElementSibling;
    
    if (infoBox.classList.contains('active')) {
        infoBox.classList.remove('active');
        button.innerText = "Məlumat";
    } else {
        document.querySelectorAll('.extra-info').forEach(box => {
            box.classList.remove('active');
            box.previousElementSibling.innerText = "Məlumat";
        });
        infoBox.classList.add('active');
        button.innerText = "Bağla";
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.team-card');
    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        setTimeout(() => {
            card.style.transition = "all 0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 100);
    });
});