// ============================================================================
// SERVEUR COIVOIT - Gestion des trajets de covoiturage
// ============================================================================

// Importe la librairie Express (framework web pour Node.js)
const express = require('express')

// Crée une application Express
const app = express()

// Configure Express pour comprendre les données JSON
app.use(express.json())

// Configure Express pour servir les fichiers du dossier 'public'
// (HTML, CSS, JavaScript, images, etc.)
app.use(express.static('public'))

// Crée une liste vide pour stocker les trajets en mémoire
let trajets = []

// ============================================================================
// ROUTE 1 : GET /trajets
// Purpose: Récupère la liste de tous les trajets
// ============================================================================

app.get('/trajets', (req, res) => {
    // req = requête du client
    // res = réponse à envoyer au client
    
    // Renvoie la liste des trajets en format JSON
    res.json(trajets)
})

// ============================================================================
// ROUTE 2 : POST /trajets
// Purpose: Ajoute un nouveau trajet à la liste
// ============================================================================

app.post('/trajets', (req, res) => {
    // Récupère les données envoyées par le client depuis le formulaire
    const trajet = {
        ville : req.body.ville,      // Exemple: "Paris"
        prix : req.body.prix,        // Exemple: 25
        date : req.body.date         // Exemple: "2026-03-12"
    }
    
    // Ajoute le nouveau trajet à la liste
    trajets.push(trajet)
    
    // Renvoie le trajet ajouté au client
    res.json(trajet)
})

// ============================================================================
// Démarrage du serveur
// ============================================================================

// Démarre le serveur sur le port 3000
app.listen(3000, () => {
    // Message d'confirmation dans la console
    console.log('Server is running on port 3000')
    // Accédez à l'application à : http://localhost:3000
})