function toggleDesc(button) {
    // Düymənin olduğu kartın içindəki extra-info divini tapırıq
    const infoBox = button.nextElementSibling;
    
    // Əgər basılan artıq açıqdırsa, onu bağla
    if (infoBox.classList.contains('active')) {
        infoBox.classList.remove('active');
        button.innerText = "Məlumat";
    } else {
        // Əvvəlcə bütün digər açıq məlumatları bağla (səliqəli görünüş üçün)
        document.querySelectorAll('.extra-info').forEach(box => {
            box.classList.remove('active');
            // Digər düymələrin yazısını da sıfırla
            box.previousElementSibling.innerText = "Məlumat";
        });

        // Seçiləni aç və yazısını dəyiş
        infoBox.classList.add('active');
        button.innerText = "Bağla";
    }
}

// Səhifə yüklənəndə animasiya effekti (opsional)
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