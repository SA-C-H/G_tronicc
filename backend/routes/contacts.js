const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const Joi = require('joi');

// Validation schema
const contactSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().optional(),
  subject: Joi.string().required(),
  message: Joi.string().required(),
  service_interest: Joi.string().optional(),
  is_processed: Joi.boolean().default(false)
});

// GET all contacts (admin only)
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json(data);
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

// POST create contact
router.post('/', async (req, res) => {
  try {
    const { error, value } = contactSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { data, error: insertError } = await supabase
      .from('contacts')
      .insert([value])
      .select()
      .single();

    if (insertError) throw insertError;

    res.status(201).json({ 
      message: 'Contact request submitted successfully',
      data 
    });
  } catch (error) {
    console.error('Error creating contact:', error);
    res.status(500).json({ error: 'Failed to submit contact request' });
  }
});

// PUT mark contact as processed (admin only)
router.put('/:id/process', async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('contacts')
      .update({ is_processed: true })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Contact not found' });
      }
      throw error;
    }

    res.json(data);
  } catch (error) {
    console.error('Error processing contact:', error);
    res.status(500).json({ error: 'Failed to process contact' });
  }
});

// DELETE contact (admin only)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('contacts')
      .delete()
      .eq('id', id);

    if (error) throw error;

    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).json({ error: 'Failed to delete contact' });
  }
});

module.exports = router;
