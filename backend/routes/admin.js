const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const jwt = require('jsonwebtoken');

// Middleware d'authentification admin
const authAdmin = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied. Admin role required.' });
    }
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token.' });
  }
};

// POST login admin
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Vérification des identifiants (à adapter selon vos besoins)
    if (username !== process.env.ADMIN_USERNAME || password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { username, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ token, message: 'Login successful' });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// GET dashboard stats
router.get('/dashboard', authAdmin, async (req, res) => {
  try {
    // Statistiques des services
    const { count: servicesCount } = await supabase
      .from('services')
      .select('*', { count: 'exact', head: true });

    // Statistiques des témoignages
    const { count: testimonialsCount } = await supabase
      .from('testimonials')
      .select('*', { count: 'exact', head: true });

    const { count: pendingTestimonials } = await supabase
      .from('testimonials')
      .select('*', { count: 'exact', head: true })
      .eq('is_approved', false);

    // Statistiques des contacts
    const { count: contactsCount } = await supabase
      .from('contacts')
      .select('*', { count: 'exact', head: true });

    const { count: unprocessedContacts } = await supabase
      .from('contacts')
      .select('*', { count: 'exact', head: true })
      .eq('is_processed', false);

    res.json({
      services: servicesCount || 0,
      testimonials: testimonialsCount || 0,
      pendingTestimonials: pendingTestimonials || 0,
      contacts: contactsCount || 0,
      unprocessedContacts: unprocessedContacts || 0
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

// GET recent activities
router.get('/activities', authAdmin, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    // Récupérer les contacts récents
    const { data: recentContacts } = await supabase
      .from('contacts')
      .select('id, name, subject, created_at, is_processed')
      .order('created_at', { ascending: false })
      .limit(limit);

    // Récupérer les témoignages récents
    const { data: recentTestimonials } = await supabase
      .from('testimonials')
      .select('id, name, rating, created_at, is_approved')
      .order('created_at', { ascending: false })
      .limit(limit);

    res.json({
      contacts: recentContacts || [],
      testimonials: recentTestimonials || []
    });
  } catch (error) {
    console.error('Error fetching activities:', error);
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

// POST upload image (admin only)
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

router.post('/upload', authAdmin, upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ 
      message: 'File uploaded successfully',
      imageUrl 
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    res.status(500).json({ error: 'Failed to upload file' });
  }
});

module.exports = router;
