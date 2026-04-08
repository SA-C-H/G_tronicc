# Guide d'Hébergement - Administration B-TRONIC AUTO

## 🚀 Accès à l'administration après hébergement

### 1. Configuration de l'URL d'accès

Après hébergement, l'interface d'administration sera accessible via :

```
https://votredomaine.com/admin
```

ou

```
https://admin.votredomaine.com
```

### 2. Identifiants sécurisés

**⚠️ IMPORTANT :** Les identifiants sont générés automatiquement !

Exécutez d'abord :
```bash
cd backend
node setup-security.js
```

Le script va créer des identifiants uniques et sécurisés qui s'afficheront **UNE SEULE FOIS**.

**Accès par défaut (après exécution du script) :**
- **Nom d'utilisateur :** généré automatiquement
- **Mot de passe :** généré automatiquement (16 caractères)

🔐 **Changez ces identifiants après la première connexion !**

### 3. Configuration pour la production

#### Variables d'environnement requises :

```bash
NODE_ENV=production
PORT=3001
SUPABASE_URL=votre_url_supabase
SUPABASE_ANON_KEY=votre_cle_supabase
SUPABASE_SERVICE_KEY=votre_cle_service_supabase
JWT_SECRET=votre_secret_jwt
```

#### Configuration du serveur web (Nginx/Apache)

**Exemple Nginx :**

```nginx
server {
    listen 80;
    server_name votredomaine.com;
    
    # Redirection vers HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name votredomaine.com;
    
    # SSL configuration
    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;
    
    # Frontend
    location / {
        root /var/www/garage-btronic/dist;
        try_files $uri $uri/ /index.html;
    }
    
    # Backend API
    location /api/ {
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    
    # Administration
    location /admin {
        proxy_pass http://localhost:3002;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 4. Sécurisation de l'accès admin

#### Option 1 : Authentification basique Nginx
```nginx
location /admin {
    auth_basic "Administration B-TRONIC";
    auth_basic_user_file /etc/nginx/.htpasswd;
    proxy_pass http://localhost:3002;
}
```

#### Option 2 : IP whitelist
```nginx
location /admin {
    allow 192.168.1.0/24;  # Votre réseau local
    allow votre_ip_fixe;
    deny all;
    proxy_pass http://localhost:3002;
}
```

### 5. Processus de déploiement

#### Étape 1 : Préparation du backend
```bash
cd backend
npm install --production
npm run build  # Si build script existe
```

#### Étape 2 : Démarrage des services
```bash
# Backend principal
npm start

# Interface d'administration
node admin-server.js
```

#### Étape 3 : Utilisation de PM2 (recommandé)
```bash
# Installation PM2
npm install -g pm2

# Configuration PM2
pm2 start ecosystem.config.js

# ecosystem.config.js
module.exports = {
  apps: [
    {
      name: 'garage-backend',
      script: './server.js',
      cwd: './backend',
      env: {
        NODE_ENV: 'production',
        PORT: 3001
      }
    },
    {
      name: 'garage-admin',
      script: './admin-server.js',
      cwd: './backend',
      env: {
        NODE_ENV: 'production',
        PORT: 3002
      }
    }
  ]
};
```

### 6. Surveillance et maintenance

#### Logs PM2
```bash
pm2 logs garage-backend
pm2 logs garage-admin
```

#### Redémarrage des services
```bash
pm2 restart garage-backend
pm2 restart garage-admin
```

### 7. Sauvegarde

#### Base de données Supabase
- Configurer les sauvegardes automatiques dans Supabase
- Exporter régulièrement les données

#### Fichiers
```bash
# Sauvegarde des fichiers de configuration
tar -czf backup-$(date +%Y%m%d).tar.gz backend/
```

## 🔐 Mesures de sécurité recommandées

1. **Changer les identifiants par défaut**
2. **Utiliser HTTPS obligatoirement**
3. **Limiter l'accès par IP si possible**
4. **Surveiller les logs d'accès**
5. **Maintenir les dépendances à jour**
6. **Configurer des backups réguliers**

## 📞 Support technique

En cas de problème d'accès à l'administration :
1. Vérifier que les services tournent : `pm2 list`
2. Consulter les logs : `pm2 logs`
3. Vérifier la configuration du firewall
4. Tester l'accès directement sur le port 3002

---

*Garage B-TRONIC AUTO - Guide de déploiement v1.0*
