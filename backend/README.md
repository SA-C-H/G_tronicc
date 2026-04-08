# Backend Garage B-TRONIC AUTO

Backend API pour la gestion du site web du Garage B-TRONIC AUTO avec Supabase.

## Installation

1. Installer les dépendances:
```bash
npm install
```

2. Configurer les variables d'environnement:
```bash
cp .env.example .env
# Éditer le fichier .env avec vos credentials Supabase
```

3. Créer les tables dans Supabase:
```bash
# Exécuter le contenu du fichier database/schema.sql dans votre projet Supabase
```

## Scripts

- `npm start` - Lancer le serveur en production
- `npm run dev` - Lancer le serveur en développement avec nodemon

## Structure

```
backend/
|-- config/
|   |-- supabase.js          # Configuration Supabase
|-- routes/
|   |-- services.js          # API pour les services
|   |-- testimonials.js      # API pour les témoignages
|   |-- contacts.js          # API pour les contacts
|   |-- admin.js             # API pour l'administration
|-- database/
|   |-- schema.sql           # Schéma de la base de données
|-- public/
|   |-- admin.html           # Interface d'administration
|   |-- admin.js             # JavaScript de l'interface
|-- uploads/                 # Dossier pour les uploads d'images
|-- server.js                # Serveur principal
|-- admin-server.js          # Serveur interface d'administration
|-- package.json
|-- .env.example
```

## API Endpoints

### Services
- `GET /api/services` - Lister tous les services actifs
- `GET /api/services/:slug` - Détail d'un service
- `POST /api/services` - Créer un service (admin)
- `PUT /api/services/:id` - Mettre à jour un service (admin)
- `DELETE /api/services/:id` - Supprimer un service (admin)

### Témoignages
- `GET /api/testimonials` - Lister les témoignages approuvés
- `GET /api/testimonials/all` - Lister tous les témoignages (admin)
- `POST /api/testimonials` - Créer un témoignage
- `PUT /api/testimonials/:id/approve` - Approuver un témoignage (admin)
- `DELETE /api/testimonials/:id` - Supprimer un témoignage (admin)

### Contacts
- `GET /api/contacts` - Lister tous les contacts (admin)
- `POST /api/contacts` - Créer une demande de contact
- `PUT /api/contacts/:id/process` - Marquer comme traité (admin)
- `DELETE /api/contacts/:id` - Supprimer un contact (admin)

### Administration
- `POST /api/admin/login` - Connexion admin
- `GET /api/admin/dashboard` - Statistiques du tableau de bord
- `GET /api/admin/activities` - Activités récentes
- `POST /api/admin/upload` - Upload d'images (admin)

## Configuration Supabase

1. Créer un nouveau projet sur [supabase.com](https://supabase.com)
2. Exécuter le script `database/schema.sql` dans l'éditeur SQL
3. Récupérer les clés API depuis Settings > API
4. Configurer les variables d'environnement

## Sécurité

- JWT pour l'authentification admin
- Rate limiting sur les endpoints API
- Validation des données avec Joi
- Row Level Security (RLS) sur Supabase

## Lancement

1. Serveur principal:
```bash
npm run dev
```

2. Interface d'administration:
```bash
node admin-server.js
```

Accès:
- API: http://localhost:3001
- Admin: http://localhost:3002/admin
