# Garage B-TRONIC AUTO

Site web moderne pour garage automobile professionnel avec interface d'administration.

## Déploiement

### Frontend sur Vercel
Le frontend est configuré pour être déployé sur Vercel.

**Configuration :**
- `.vercelignore` : Ignore le backend pour le déploiement
- `vercel.json` : Configure le build statique
- Variables d'environnement à configurer dans Vercel

**Variables d'environnement Vercel :**
```
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_ANON_KEY=votre_cle_anon_supabase
```

### Backend séparé
Le backend doit être déployé séparément (Heroku, Render, Railway, etc.).

**URL API à configurer dans `vercel.json` :**
```json
{
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "https://votre-backend-url.com/api/$1"
    }
  ]
}
```

## Installation locale

```bash
# Frontend
npm install
npm run dev

# Backend (dossier séparé)
cd backend
npm install
npm start
```

## Sécurité

**IMPORTANT :** Exécutez le script de sécurité avant déploiement :
```bash
cd backend
node setup-security.js
```

## Architecture

- **Frontend :** React + TypeScript + TailwindCSS
- **Backend :** Node.js + Express + Supabase
- **Admin :** Interface séparée sur `/admin`
- **Déploiement :** Vercel (frontend) + hébergement séparé (backend)

---

*Garage B-TRONIC AUTO - v1.0*
