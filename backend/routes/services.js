const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const Joi = require('joi');

// Validation schema
const serviceSchema = Joi.object({
  title: Joi.string().required(),
  slug: Joi.string().required(),
  shortDescription: Joi.string().required(),
  heroTagline: Joi.string().required(),
  longDescription: Joi.string().required(),
  icon: Joi.string().required(),
  images: Joi.array().items(Joi.string()).default([]),
  included: Joi.array().items(Joi.string()).required(),
  idealFor: Joi.array().items(Joi.string()).required(),
  process: Joi.array().items(Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required()
  })).required(),
  is_active: Joi.boolean().default(true)
});

// GET all services
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: true });

    if (error) throw error;

    res.json(data);
  } catch (error) {
    console.error('Error fetching services:', error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// GET service by slug
router.get('/:slug', async (req, res) => {
  try {
    const { slug } = req.params;

    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Service not found' });
      }
      throw error;
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching service:', error);
    res.status(500).json({ error: 'Failed to fetch service' });
  }
});

// POST create service (admin only)
router.post('/', async (req, res) => {
  try {
    const { error, value } = serviceSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { data, error: insertError } = await supabase
      .from('services')
      .insert([value])
      .select()
      .single();

    if (insertError) throw insertError;

    res.status(201).json(data);
  } catch (error) {
    console.error('Error creating service:', error);
    res.status(500).json({ error: 'Failed to create service' });
  }
});

// PUT update service (admin only)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { error, value } = serviceSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { data, error: updateError } = await supabase
      .from('services')
      .update(value)
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      if (updateError.code === 'PGRST116') {
        return res.status(404).json({ error: 'Service not found' });
      }
      throw updateError;
    }

    res.json(data);
  } catch (error) {
    console.error('Error updating service:', error);
    res.status(500).json({ error: 'Failed to update service' });
  }
});

// DELETE service (soft delete - admin only)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('services')
      .update({ is_active: false })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Service not found' });
      }
      throw error;
    }

    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    console.error('Error deleting service:', error);
    res.status(500).json({ error: 'Failed to delete service' });
  }
});

module.exports = router;
