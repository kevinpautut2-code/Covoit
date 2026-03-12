// ============================================================================
// SCRIPT FRONTEND - Gestion des trajets côté client
// ============================================================================

// URL de l'API (API = Application Programming Interface)
// Cela pointe vers notre serveur Express
const api = "/trajets"

// ============================================================================
// FONCTION 1 : chargerTrajets()
// Purpose: Récupère les trajets du serveur et les affiche
// ============================================================================

async function chargerTrajets() {
    // async = permet d'attendre les réponses du serveur
    
    // Récupère les trajets du serveur (requête GET)
    const res = await fetch(api)
    // await = attend que le serveur réponde
    
    // Convertit la réponse en JSON (format lisible)
    const trajets = await res.json()
    
    // Récupère l'élément HTML <ul id="liste"> de index.html
    const liste = document.getElementById('liste')
    
    // Vide la liste pour éviter les doublons
    // (enlève tous les anciens trajets affichés)
    liste.innerHTML = ''

    // Pour chaque trajet reçu du serveur...
    trajets.forEach(trajet => {
        // Crée un nouvel élément <li> (liste item)
        const li = document.createElement('li')
        
        // Ajoute le texte au <li>
        // Exemple : "Paris - 25€"
        li.textContent = `${trajet.ville} - ${trajet.prix}€`
        
        // Ajoute l'élément <li> à la liste <ul>
        liste.appendChild(li)
    })
}

// ============================================================================
// FONCTION 2 : ajouterTrajet()
// Purpose: Ajoute un nouveau trajet au serveur
// ============================================================================

async function ajouterTrajet() {
    // Récupère la valeur du champ d'input pour la ville
    // Exemple : si l'utilisateur tape "Lyon", on récupère "Lyon"
    const ville = document.getElementById('ville').value
    
    // Récupère la valeur du champ d'input pour le prix
    // Exemple : si l'utilisateur tape "40", on récupère "40"
    const prix = document.getElementById('prix').value
   
    // Envoie les données au serveur (requête POST)
    await fetch(api, {
        method: 'POST',             // POST = ajouter des données
        headers: {
            // Indique au serveur que les données sont en JSON
            'Content-Type': 'application/json'
        },
        // Convertit les données en format JSON pour l'envoi
        // Exemple : {"ville": "Lyon", "prix": "40"}
        body: JSON.stringify({ ville, prix })
    })
    
    // Une fois l'ajout fait, rafraîchit la liste
    // (appelle chargerTrajets pour mettre à jour l'affichage)
    chargerTrajets()
}

// ============================================================================
// Démarrage : Charge les trajets au chargement de la page
// ============================================================================

// Appelle la fonction au démarrage pour afficher les trajets existants
chargerTrajets()