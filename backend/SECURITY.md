# 🔐 Guide de Sécurité - B-TRONIC AUTO

## ⚠️ URGENT : Sécurisation des identifiants

### Problème actuel
Les identifiants par défaut sont exposés dans la documentation :
- **Nom d'utilisateur :** `admin`
- **Mot de passe :** `btronic123`

### 🚀 Solution immédiate

#### 1. Génération d'identifiants sécurisés
```bash
cd backend
node setup-security.js
```

Ce script va :
- ✅ Générer un JWT secret aléatoire de 128 caractères
- ✅ Créer un mot de passe admin sécurisé (16 caractères)
- ✅ Générer un nom d'utilisateur admin unique
- ✅ Protéger le fichier `.env` avec permissions 600
- ✅ Afficher les identifiants **UNE SEULE FOIS**

#### 2. Configuration manuelle (alternative)
```bash
# Créer le fichier .env
cp .env.example .env

# Éditer avec des valeurs sécurisées :
nano .env
```

## 🛡️ Mesures de sécurité appliquées

### Variables d'environnement
```bash
# Clés Supabase (à remplacer avec vos vraies clés)
SUPABASE_URL=votre_url_supabase
SUPABASE_ANON_KEY=votre_cle_anon_supabase
SUPABASE_SERVICE_KEY=votre_cle_service_supabase

# JWT secret (généré automatiquement)
JWT_SECRET=abcdef123456789abcdef123456789abcdef123456789abcdef123456789abcdef123456789abcdef123456789abcdef123456789

# Admin (généré automatiquement)
ADMIN_USERNAME=secure_admin_123
ADMIN_PASSWORD=Xy9@Kp7$mN#qR2
```

### Protection des fichiers
- ✅ `.env` protégé par `.gitignore`
- ✅ Permissions 600 (lecture/écriture propriétaire uniquement)
- ✅ Aucune clé codée en dur dans le code source

## 🔍 Audit de sécurité

### Fichiers vérifiés
- ✅ `routes/admin.js` - Utilise `process.env.ADMIN_USERNAME/PASSWORD`
- ✅ `server.js` - Utilise `process.env.JWT_SECRET`
- ✅ `config/supabase.js` - Utilise `process.env.SUPABASE_*`
- ✅ `.gitignore` - Exclut `.env` et fichiers sensibles

### Variables requises pour la production
```bash
NODE_ENV=production
SUPABASE_URL=https://votre-projet.supabase.co
SUPABASE_ANON_KEY=votre_cle_anon
SUPABASE_SERVICE_KEY=votre_cle_service
JWT_SECRET=votre_secret_jwt_128_caracteres_minimum
ADMIN_USERNAME=votre_username_admin
ADMIN_PASSWORD=votre_mdp_16_caracteres_minimum
PORT=3001
```

## 🚨 Actions immédiates requises

### 1. Exécuter le script de sécurité
```bash
cd backend
node setup-security.js
```

### 2. Configurer Supabase
```bash
# Remplacer dans .env :
SUPABASE_URL=https://votre-projet.supabase.co
SUPABASE_ANON_KEY=votre_vraie_cle_anon
SUPABASE_SERVICE_KEY=votre_vraie_cle_service
```

### 3. Redéployer avec les nouvelles variables
```bash
git add .env
git commit -m "Sécurisation - Configuration production"
git push origin main
```

## 🔐 Bonnes pratiques de sécurité

### Mots de passe
- ✅ Minimum 16 caractères
- ✅ Majuscules + minuscules + chiffres + symboles
- ✅ Pas de mots du dictionnaire
- ✅ Uniques par environnement

### JWT Secrets
- ✅ Minimum 64 caractères (recommandé 128)
- ✅ Caractères aléatoires hexadécimaux
- ✅ Rotation tous les 90 jours (recommandé)

### Accès admin
- ✅ HTTPS obligatoire en production
- ✅ IP whitelist si possible
- ✅ Logs d'accès activés
- ✅ Session timeout 24h maximum

## 🚀 Déploiement sécurisé

### 1. Variables d'environnement serveur
```bash
# Sur votre serveur de production
export NODE_ENV=production
export SUPABASE_URL=votre_url_prod
export SUPABASE_ANON_KEY=votre_cle_prod
export SUPABASE_SERVICE_KEY=votre_cle_service_prod
export JWT_SECRET=votre_secret_prod
export ADMIN_USERNAME=votre_username_prod
export ADMIN_PASSWORD=votre_mdp_prod
```

### 2. Configuration Nginx avec sécurité
```nginx
server {
    listen 443 ssl http2;
    server_name votredomaine.com;
    
    # Headers de sécurité
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";
    
    # Limitation accès admin
    location /admin {
        # IP whitelist (optionnel)
        allow 192.168.1.0/24;
        allow votre_ip_fixe;
        deny all;
        
        proxy_pass http://localhost:3002;
        proxy_set_header Host $host;
    }
    
    # API sécurisée
    location /api/ {
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
        limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
        limit_req zone=api burst=20 nodelay;
    }
}
```

## 📋 Checklist de sécurité avant production

- [ ] Exécuter `node setup-security.js`
- [ ] Configurer les vraies clés Supabase
- [ ] Changer les identifiants admin après première connexion
- [ ] Activer HTTPS sur le domaine
- [ ] Configurer les backups automatiques
- [ ] Surveiller les logs d'accès
- [ ] Limiter l'accès admin par IP
- [ ] Tester toutes les routes sécurisées

## 🆘 Support et incidents

En cas de compromission des identifiants :
1. **Changer immédiatement** les variables d'environnement
2. **Révoquer** les tokens JWT existants
3. **Analyser** les logs d'accès
4. **Notifier** les utilisateurs si nécessaire

---

*Guide de sécurité B-TRONIC AUTO v1.0 - Mis à jour le 08/04/2026*
