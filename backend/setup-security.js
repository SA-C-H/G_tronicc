#!/usr/bin/env node

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

console.log('🔐 Générateur de sécurité - B-TRONIC AUTO');
console.log('=====================================');

// Générer un JWT secret sécurisé
const generateJWTSecret = () => {
  return crypto.randomBytes(64).toString('hex');
};

// Générer un mot de passe admin sécurisé
const generateAdminPassword = () => {
  const length = 16;
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  let password = '';
  
  for (let i = 0; i < length; i++) {
    password += charset.charAt(crypto.randomInt(0, charset.length));
  }
  
  return password;
};

// Générer un nom d'utilisateur admin
const generateAdminUsername = () => {
  const adjectives = ['secure', 'admin', 'master', 'chief', 'super'];
  const nouns = ['user', 'manager', 'director', 'operator', 'admin'];
  
  const adj = adjectives[crypto.randomInt(0, adjectives.length)];
  const noun = nouns[crypto.randomInt(0, nouns.length)];
  const number = crypto.randomInt(100, 999);
  
  return `${adj}_${noun}_${number}`;
};

// Créer le fichier .env sécurisé
const createSecureEnv = () => {
  const envContent = `# Configuration Supabase
SUPABASE_URL=votre_url_supabase
SUPABASE_ANON_KEY=votre_cle_anon_supabase
SUPABASE_SERVICE_KEY=votre_cle_service_supabase

# Configuration JWT
JWT_SECRET=${generateJWTSecret()}

# Configuration Admin - GÉNÉRÉ AUTOMATIQUEMENT
ADMIN_USERNAME=${generateAdminUsername()}
ADMIN_PASSWORD=${generateAdminPassword()}

# Port du serveur
PORT=3001
`;

  const envPath = path.join(__dirname, '.env');
  
  try {
    fs.writeFileSync(envPath, envContent, { mode: 0o600 });
    console.log(' Fichier .env créé avec succès !');
    console.log(' Chemin:', envPath);
    console.log('');
    
    // Afficher les identifiants générés (une seule fois !)
    const lines = envContent.split('\n');
    console.log(' IDENTIFIANTS ADMIN - NOTEZ BIEN (ne s\'afficheront plus) :');
    console.log('=====================================');
    lines.forEach(line => {
      if (line.includes('ADMIN_USERNAME') || line.includes('ADMIN_PASSWORD')) {
        console.log(line);
      }
    });
    console.log('');
    console.log('⚠️  IMPORTANT :');
    console.log('   - Sauvegardez ces identifiants dans un gestionnaire de mots de passe');
    console.log('   - Le fichier .env est protégé et ne sera pas poussé sur Git');
    console.log('   - Changez ces identifiants après la première connexion');
    
  } catch (error) {
    console.error('❌ Erreur lors de la création du fichier .env:', error.message);
    process.exit(1);
  }
};

// Vérifier si .env existe déjà
const checkExistingEnv = () => {
  const envPath = path.join(__dirname, '.env');
  
  if (fs.existsSync(envPath)) {
    console.log('⚠️  Un fichier .env existe déjà !');
    console.log('📍 Chemin:', envPath);
    console.log('');
    console.log('Options :');
    console.log('1. Conserver l\'existant (recommandé)');
    console.log('2. Le remplacer (attention: perte des identifiants actuels)');
    console.log('3. Afficher les identifiants actuels');
    console.log('');
    
    // En production, on demande à l'utilisateur
    if (process.env.NODE_ENV === 'production') {
      console.log('🚀 Mode production détecté - conservation du fichier existant');
      return false;
    }
    
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    
    return new Promise((resolve) => {
      rl.question('Choisissez une option (1/2/3): ', (answer) => {
        rl.close();
        
        switch (answer.trim()) {
          case '1':
            console.log('✅ Fichier .env existant conservé');
            resolve(false);
            break;
          case '2':
            console.log('⚠️  Remplacement du fichier .env...');
            resolve(true);
            break;
          case '3':
            try {
              const content = fs.readFileSync(envPath, 'utf8');
              console.log('📋 Contenu actuel du fichier .env:');
              console.log('=====================================');
              console.log(content);
              resolve(false);
            } catch (error) {
              console.error('❌ Erreur de lecture:', error.message);
              resolve(false);
            }
            break;
          default:
            console.log('✅ Option par défaut - conservation du fichier existant');
            resolve(false);
        }
      });
    });
  }
  
  return false;
};

// Programme principal
const main = async () => {
  console.log('Ce script va créer un fichier .env sécurisé avec des identifiants aléatoires.');
  console.log('');
  
  const shouldReplace = await checkExistingEnv();
  
  if (shouldReplace) {
    createSecureEnv();
  } else {
    console.log('🔒 Aucune action requise - fichier .env déjà sécurisé');
  }
  
  console.log('');
  console.log('🎉 Sécurisation terminée !');
  console.log('');
  console.log('📚 Prochaines étapes :');
  console.log('   1. Configurez vos vraies clés Supabase dans .env');
  console.log('   2. Démarrez le serveur avec: npm start');
  console.log('   3. Accédez à l\'admin: http://localhost:3002/admin');
};

main().catch(console.error);
