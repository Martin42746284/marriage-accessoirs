// ============================================
// GESTION DE LA PAGE CONTACT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // FAQ ACCORDION
    // ============================================
    
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Fermer tous les autres items
            document.querySelectorAll('.faq-item-accordion').forEach(item => {
                item.classList.remove('active');
            });
            
            // Toggle l'item cliqué
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
    
    // ============================================
    // FORMULAIRE DE CONTACT
    // ============================================
    
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Simuler l'envoi (remplacez par votre API)
            console.log('Données du formulaire:', data);
            
            // Afficher le message de succès
            formMessage.className = 'form-message success';
            formMessage.textContent = '✓ Votre message a été envoyé avec succès! Nous vous répondrons dans les plus brefs délais.';
            formMessage.style.display = 'block';
            
            // Réinitialiser le formulaire
            contactForm.reset();
            
            // Cacher le message après 5 secondes
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
            
            // En cas d'erreur (décommentez si nécessaire)
            // formMessage.className = 'form-message error';
            // formMessage.textContent = '✗ Une erreur s\'est produite. Veuillez réessayer.';
        });
    }
    
    console.log('✅ Contact.js initialisé');
});
