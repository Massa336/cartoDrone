// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====


// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====


// Liste des cultures //
const cultures = [
    {nom:"Mais", image:"../images/mais.jpeg"},
    {nom:"Tomate", image:"../images/tomate.jpeg"},
    {nom:"Manioc", image:"../images/manioc.jpeg"},
    {nom:"Piment", image:"../images/piment.jpeg"},
    {nom:"Gombo", image:"../images/gombo.jpeg"},
];

const conteneurBoutons = document.getElementById("boutons");
const imageProfil = document.getElementById("image-profil");
const message = document.getElementById("message");


// Affiche l'image de la culture choisie //
function afficherProfil(culture, bouton) {
    imageProfil.src = culture.image;
    imageProfil.alt = "Profil de sol : " + culture.nom;
    imageProfil.hidden = false;
    message.hidden = true;


    document.querySelectorAll(".btn-culture").forEach(b => b.classList.remove(actif));
    bouton.classList.add("actif");
}


// Crée un bouton pour chaque culture //
if(conteneurBoutons) {
    cultures.forEach(culture => {
    const bouton = document.createElement("bouton");
    bouton.className = "btn-culture";
    bouton.textContent = culture.nom;
    bouton.addEventListener("click", () => afficherProfil(culture, bouton));
    conteneurBoutons.appendChild(bouton);
})
}

