# Coivoit - Application de Covoiturage

## 📋 Description du Projet

**Coivoit** est une application web simple de gestion de trajets de covoiturage. Elle permet aux utilisateurs de consulter et d'ajouter des trajets disponibles avec leur destination et prix.

---

## 🎯 Fonctionnalités

- ✅ **Afficher les trajets** : Liste dynamique des trajets disponibles
- ✅ **Ajouter un trajet** : Interface pour créer un nouveau trajet
- ✅ **API REST** : Endpoints GET et POST pour gérer les trajets
- ✅ **Interface responsive** : Page HTML avec formulaire et liste

---

## 📁 Structure du Projet

```
Coivoit-app/
├── server.js           # Serveur Express (Node.js)
├── package.json        # Dépendances du projet
├── public/
│   ├── index.html      # Page principale
│   ├── script.js       # Logique JavaScript (fetch API)
│   └── style.css       # Styles CSS
└── README.md           # Ce fichier
```

---

## 🔧 Technologie Utilisée

- **Backend** : Node.js + Express.js
- **Frontend** : HTML5 + CSS3 + JavaScript (Vanilla)
- **API** : REST avec JSON

---

## 📊 Données

Chaque trajet contient :
- `ville` : Destination du trajet (string)
- `prix` : Prix du trajet en euros (number)
- `date` : Date du trajet (optionnel, string)

---

## 🚀 Comment Lancer l'Application

### 1️⃣ Installation des dépendances
```bash
npm install
```

### 2️⃣ Démarrer le serveur
```bash
npm start
```

### 3️⃣ Accéder à l'application
Ouvrir votre navigateur et aller à : **http://localhost:3000**

---

## 📡 Endpoints API

### GET `/trajets`
Récupère la liste de tous les trajets
```javascript
Response: [
  { ville: "Paris", prix: 25, date: undefined },
  { ville: "Lyon", prix: 40, date: undefined }
]
```

### POST `/trajets`
Ajoute un nouveau trajet
```javascript
Body: { ville: "Marseille", prix: 50, date: "2026-03-15" }
Response: { ville: "Marseille", prix: 50, date: "2026-03-15" }
```

---

## 🐛 Bugs Corrigés

- ✅ **Parenthèse manquante** : Backtick fermant dans le template literal (ligne 12 de script.js)
- ✅ **Package.json vide** : Fichier de configuration créé avec les dépendances

---

## 💡 Améliorations Possibles

- [ ] Base de données persistante (MongoDB, PostgreSQL)
- [ ] Authentification utilisateur
- [ ] Filtrage et recherche de trajets
- [ ] Suppression de trajets
- [ ] Validation des données
- [ ] Responsive design avancé
- [ ] Gestion des erreurs améliorée

---

## 📝 Notes

- Le serveur écoute sur le **port 3000**
- Les trajets sont stockés en mémoire (réinitialisés au redémarrage)
- L'interface charge automatiquement les trajets au chargement de la page

---

**Projet créé le 12 mars 2026**
