-- Création des tables pour le garage B-TRONIC AUTO

-- Table des services
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  short_description TEXT NOT NULL,
  hero_tagline TEXT NOT NULL,
  long_description TEXT NOT NULL,
  icon TEXT NOT NULL,
  images TEXT[] DEFAULT '{}',
  included TEXT[] NOT NULL,
  ideal_for TEXT[] NOT NULL,
  process JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des témoignages
CREATE TABLE testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  comment TEXT NOT NULL,
  service TEXT,
  date TEXT,
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des contacts
CREATE TABLE contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  service_interest TEXT,
  is_processed BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des images (pour la gestion des uploads)
CREATE TABLE images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  filename TEXT NOT NULL,
  original_name TEXT NOT NULL,
  url TEXT NOT NULL,
  size INTEGER NOT NULL,
  mime_type TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Création des index pour optimiser les performances
CREATE INDEX idx_services_slug ON services(slug);
CREATE INDEX idx_services_active ON services(is_active);
CREATE INDEX idx_testimonials_approved ON testimonials(is_approved);
CREATE INDEX idx_contacts_processed ON contacts(is_processed);

-- Création des triggers pour mettre à jour les timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contacts_updated_at BEFORE UPDATE ON contacts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insertion des données initiales (services existants)
INSERT INTO services (title, slug, short_description, hero_tagline, long_description, icon, images, included, ideal_for, process) VALUES
(
  'Diagnostic automobile',
  'diagnostic-automobile',
  'Analyse complète de votre véhicule avec équipements modernes pour identifier rapidement les problèmes.',
  'Trouver la cause, vite et bien',
  'Nous effectuons un diagnostic précis (électronique et mécanique) pour détecter l''origine d''une panne, réduire les essais inutiles et vous proposer une solution claire avec un devis transparent.',
  'Search',
  ARRAY['/images/services/diagnostic-automobile/1.png', '/images/services/diagnostic-automobile/2.png', '/images/services/diagnostic-automobile/3.webp'],
  ARRAY['Lecture et interprétation des défauts (OBD)', 'Contrôle visuel et tests ciblés', 'Rapport simple et recommandations', 'Devis avant intervention'],
  ARRAY['Voyants allumés au tableau de bord', 'Perte de puissance, à-coups, calage', 'Surconsommation de carburant', 'Bruit anormaux ou fumées'],
  '[
    {"title": "Accueil & écoute", "description": "Nous notons vos symptômes et l''historique du véhicule."},
    {"title": "Diagnostic", "description": "Tests électroniques et mécaniques selon le cas."},
    {"title": "Explication", "description": "Nous vous présentons les causes probables et les options."},
    {"title": "Intervention", "description": "Réparation après validation, puis contrôle final."}
  ]'::jsonb
),
(
  'Réparation moteur',
  'reparation-moteur',
  'Réparation et révision complète de tous types de moteurs par nos mécaniciens experts.',
  'Performance, fiabilité, tranquillité',
  'Du simple remplacement de pièces à la révision, nous intervenons avec méthode pour restaurer les performances et la fiabilité de votre moteur, en privilégiant des pièces adaptées et des réglages soignés.',
  'Settings',
  ARRAY['/images/services/reparation-moteur/1.webp', '/images/services/reparation-moteur/2.webp', '/images/services/reparation-moteur/3.webp'],
  ARRAY['Contrôle compression / fuites (selon besoin)', 'Remplacement pièces d''usure (courroies, joints, etc.)', 'Réglages et essais routiers', 'Conseils d''entretien pour éviter la récidive'],
  ARRAY['Bruit moteur, cliquetis, vibrations', 'Manque de puissance / fumée excessive', 'Surchauffe ou consommation d''huile', 'Difficultés au démarrage'],
  '[
    {"title": "Diagnostic", "description": "Identification de la cause (mécanique / électronique)."},
    {"title": "Devis", "description": "Proposition de réparation et planning."},
    {"title": "Réparation", "description": "Intervention contrôlée, pièces et réglages."},
    {"title": "Contrôle", "description": "Vérifications et essai final avant restitution."}
  ]'::jsonb
),
(
  'Vidange',
  'vidange',
  'Vidange professionnelle avec huiles de qualité pour prolonger la vie de votre moteur.',
  'Un moteur bien lubrifié dure plus longtemps',
  'La vidange régulière protège le moteur contre l''usure prématurée. Nous utilisons des huiles adaptées et respectons les recommandations constructeur pour garantir une lubrification optimale.',
  'Droplet',
  ARRAY['/images/services/vidange/2.jpg', '/images/services/vidange/3.webp'],
  ARRAY['Vidange huile moteur', 'Remplacement filtre à huile', 'Contrôle niveaux (liquide de refroidissement, frein, etc.)', 'Rappel intervalle d''entretien'],
  ARRAY['Entretien périodique', 'Trajets urbains fréquents', 'Après long voyage', 'Avant saison chaude'],
  '[
    {"title": "Vérification", "description": "Contrôle du kilométrage, huile et fuites éventuelles."},
    {"title": "Remplacement", "description": "Huile + filtre, selon spécifications."},
    {"title": "Contrôle", "description": "Niveaux, étanchéité, témoin/maintenance."}
  ]'::jsonb
),
(
  'Changement de pneus',
  'changement-de-pneus',
  'Vente et installation de pneus neufs avec équilibrage et parallélisme.',
  'Adhérence et sécurité au quotidien',
  'Des pneus en bon état réduisent la distance de freinage et améliorent la tenue de route. Nous vous aidons à choisir la bonne dimension et le bon type selon votre usage.',
  'Disc',
  ARRAY['/images/services/changement-de-pneus/1.png', '/images/services/changement-de-pneus/2.jpg'],
  ARRAY['Montage / démontage', 'Équilibrage des roues', 'Contrôle pression & usure', 'Conseils sur la rotation et l''entretien'],
  ARRAY['Pneus usés ou craquelés', 'Vibrations au volant', 'Freinage moins efficace', 'Préparation long trajet'],
  '[
    {"title": "Contrôle", "description": "Usure, dimension, pression et état général."},
    {"title": "Montage", "description": "Installation et équilibrage."},
    {"title": "Validation", "description": "Test et recommandations d''utilisation."}
  ]'::jsonb
),
(
  'Carrosserie',
  'carrosserie',
  'Réparation et peinture de carrosserie pour redonner à votre véhicule son aspect neuf.',
  'Un résultat propre, une finition soignée',
  'Chocs, rayures, bosses ou peinture ternie : nous remettons en état votre carrosserie avec des étapes de préparation rigoureuses pour un rendu durable et harmonieux.',
  'Car',
  ARRAY['/images/services/carrosserie/1.webp', '/images/services/carrosserie/2.jpg', '/images/services/carrosserie/3.webp'],
  ARRAY['Débosselage et redressage (selon cas)', 'Préparation (ponçage, mastic, apprêt)', 'Peinture et vernis', 'Polissage / finition'],
  ARRAY['Rayures et impacts', 'Peinture écaillée / ternie', 'Bosses légères à moyennes', 'Rénovation avant revente'],
  '[
    {"title": "Évaluation", "description": "Contrôle des dégâts et estimation."},
    {"title": "Préparation", "description": "Redressage, mastic, apprêt."},
    {"title": "Peinture", "description": "Application et finition."},
    {"title": "Contrôle", "description": "Vérification du rendu et nettoyage."}
  ]'::jsonb
),
(
  'Dépannage',
  'depannage',
  'Service de dépannage rapide disponible pour vous assister en cas de panne.',
  'On vous aide, rapidement',
  'En cas de panne, nous vous guidons et intervenons selon la situation. Notre objectif : vous remettre en route en sécurité ou organiser la solution la plus adaptée.',
  'Phone',
  ARRAY[]::text[],
  ARRAY['Assistance téléphonique', 'Évaluation rapide de la panne', 'Solutions de remise en route (selon cas)', 'Orientation vers réparation au garage'],
  ARRAY['Véhicule qui ne démarre pas', 'Panne électrique', 'Problème d''alimentation / surchauffe', 'Voyant critique'],
  '[
    {"title": "Contact", "description": "Vous nous appelez, nous posons les bonnes questions."},
    {"title": "Sécurisation", "description": "Conseils immédiats pour éviter d''aggraver la panne."},
    {"title": "Solution", "description": "Assistance / intervention et suite à donner."}
  ]'::jsonb
),
(
  'Vente de pièces',
  'vente-de-pieces',
  'Large gamme de pièces automobiles neuves et garanties pour tous types de véhicules.',
  'Les bonnes pièces, au bon prix',
  'Nous proposons des pièces adaptées à votre véhicule et à votre budget, avec des conseils pour éviter les incompatibilités et préserver la fiabilité.',
  'ShoppingBag',
  ARRAY[]::text[],
  ARRAY['Conseil et compatibilité', 'Pièces neuves selon disponibilité', 'Montage possible au garage', 'Garantie selon la pièce'],
  ARRAY['Remplacement d''une pièce d''usure', 'Préparation entretien', 'Pièce introuvable ailleurs', 'Besoin de montage professionnel'],
  '[
    {"title": "Identification", "description": "Modèle, année, référence si disponible."},
    {"title": "Proposition", "description": "Options de pièces et délais."},
    {"title": "Validation", "description": "Achat + montage si souhaité."}
  ]'::jsonb
),
(
  'Entretien automobile',
  'entretien-automobile',
  'Entretien régulier et préventif pour maintenir votre véhicule en parfait état.',
  'Prévenir coûte moins cher que réparer',
  'Un entretien planifié augmente la durée de vie du véhicule et réduit les pannes. Nous vous aidons à suivre les échéances (huile, filtres, freins, refroidissement, etc.).',
  'Wrench',
  ARRAY['/images/services/entretien-automobile/1.jpeg', '/images/services/entretien-automobile/2.webp', '/images/services/entretien-automobile/3.jpg'],
  ARRAY['Contrôle général de sécurité', 'Contrôle freins / suspension (selon besoin)', 'Contrôle batterie et charge', 'Plan d''entretien personnalisé'],
  ARRAY['Entretien périodique', 'Préparation avant long trajet', 'Véhicule d''occasion nouvellement acheté', 'Usage intensif / professionnel'],
  '[
    {"title": "Bilan", "description": "Contrôle des points clés et usures."},
    {"title": "Plan", "description": "Priorisation des interventions selon urgence et budget."},
    {"title": "Réalisation", "description": "Entretien et vérifications finales."}
  ]'::jsonb
);

-- Politiques de sécurité (RLS - Row Level Security)
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE images ENABLE ROW LEVEL SECURITY;

-- Politiques pour la table services
CREATE POLICY "Les services actifs sont visibles par tout le monde" ON services
  FOR SELECT USING (is_active = true);

CREATE POLICY "Les administrateurs peuvent insérer des services" ON services
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Les administrateurs peuvent mettre à jour les services" ON services
  FOR UPDATE USING (true);

CREATE POLICY "Les administrateurs peuvent supprimer des services" ON services
  FOR DELETE USING (true);

-- Politiques pour la table testimonials
CREATE POLICY "Les témoignages approuvés sont visibles par tout le monde" ON testimonials
  FOR SELECT USING (is_approved = true);

CREATE POLICY "Tout le monde peut créer un témoignage" ON testimonials
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Les administrateurs peuvent voir tous les témoignages" ON testimonials
  FOR SELECT USING (true);

CREATE POLICY "Les administrateurs peuvent mettre à jour les témoignages" ON testimonials
  FOR UPDATE USING (true);

CREATE POLICY "Les administrateurs peuvent supprimer les témoignages" ON testimonials
  FOR DELETE USING (true);

-- Politiques pour la table contacts
CREATE POLICY "Tout le monde peut créer un contact" ON contacts
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Les administrateurs peuvent voir tous les contacts" ON contacts
  FOR ALL USING (true);

-- Politiques pour la table images
CREATE POLICY "Les images sont visibles par tout le monde" ON images
  FOR SELECT USING (true);

CREATE POLICY "Les administrateurs peuvent gérer les images" ON images
  FOR ALL USING (true);
