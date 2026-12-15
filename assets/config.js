/* Configuration partagée par toutes les pages (chargée juste après le CDN Tailwind). */
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'], /* titres */
            },
            colors: {
                /* Couleurs sobres de la charte (identiques sur toutes les pages) */
                'brand-dark': '#0f172a',
                'brand-gray': '#64748b',
                'brand-light': '#f8fafc',
                'brand-border': '#e2e8f0',
                'brand-red': '#e11d48',
                'dot-irt': '#2563eb',
                'dot-gestion': '#10b981',
            }
        }
    }
};

/* Réglages du site : à adapter si le dépôt change de nom. */
window.SITE = {
    nom: "ESGIS Ressources",
    depot: "https://github.com/josias229/BE-ESGIS",
    /* Lien utilisé par « Soumettre » et « Devenir mentor » (formulaire, WhatsApp, e-mail…).
       Par défaut : création d'une « issue » sur le dépôt GitHub. */
    lienSoumission: "https://github.com/josias229/BE-ESGIS/issues/new?title=%5BSoumission%5D%20&body=Niveau%20%3A%0AMati%C3%A8re%20%3A%0AType%20(%C3%A9preuve%2C%20cours%2C%20TD%E2%80%A6)%20%3A%0AAnn%C3%A9e%20%3A%0A%0AJoignez%20le%20fichier%20ci-dessous.",
    /* Lien « Proposer une question » des mini-quiz */
    lienQuestion: "https://github.com/josias229/BE-ESGIS/issues/new?title=%5BQuiz%5D%20&body=Niveau%20et%20mati%C3%A8re%20%3A%0AQuestion%20%3A%0AR%C3%A9ponse%20A%20%3A%0AR%C3%A9ponse%20B%20%3A%0AR%C3%A9ponse%20C%20%3A%0AR%C3%A9ponse%20D%20%3A%0ABonne%20r%C3%A9ponse%20%3A%0AExplication%20%28facultatif%29%20%3A",
    lienMentor: "https://github.com/josias229/BE-ESGIS/issues/new?title=%5BMentor%5D%20&body=Nom%20%3A%0AFili%C3%A8re%20et%20niveau%20%3A%0AMati%C3%A8res%20que%20je%20peux%20accompagner%20%3A%0AContact%20%3A"
};
