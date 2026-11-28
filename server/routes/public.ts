import express, { Request, Response } from 'express';
import { db, EnquiryRecord } from '../db';

export const publicRouter = express.Router();

/**
 * GET /api/public/content
 * Returns only published, public content.
 * Strictly excludes drafts, private admin users, activity logs, and unpublished projects.
 */
publicRouter.get('/content', (_req: Request, res: Response) => {
  try {
    const rawContent = db.getSiteContent();
    const categories = db.getCategories()
      .filter(c => c.is_published)
      .sort((a, b) => a.display_order - b.display_order);

    const projects = db.getProjects()
      .filter(p => p.is_published)
      .sort((a, b) => a.display_order - b.display_order);

    const ourWork = db.getOurWork()
      .filter(w => w.is_published)
      .sort((a, b) => a.display_order - b.display_order);

    const testimonials = db.getTestimonials()
      .filter(t => t.is_published)
      .sort((a, b) => a.display_order - b.display_order);

    return res.json({
      success: true,
      data: {
        company: rawContent.company,
        contact: rawContent.contact,
        social: rawContent.social,
        whyChooseUs: rawContent.whyChooseUs,
        seo: rawContent.seo,
        appearance: rawContent.appearance,
        categories,
        projects,
        ourWork,
        testimonials
      }
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: 'Failed to retrieve website content.'
    });
  }
});

/**
 * Public lead capture handler
 * Validates inputs, saves lead into database for CMS tracking
 */
const handleEnquiry = (req: Request, res: Response) => {
  try {
    const { name, phone, requirement, notes, source } = req.body;

    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid full name.'
      });
    }

    const cleanPhone = String(phone || '').replace(/[\s\-\(\)\+]/g, '');
    if (!cleanPhone || cleanPhone.length < 8 || !/^\d+$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid numeric contact number.'
      });
    }

    if (!requirement || !String(requirement).trim()) {
      return res.status(400).json({
        success: false,
        error: 'Please specify your space requirement.'
      });
    }

    const newEnquiry: EnquiryRecord = {
      id: `enq-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name: String(name).trim(),
      phone: String(phone).trim(),
      requirement: String(requirement).trim(),
      notes: notes ? String(notes).trim() : undefined,
      source: source ? String(source).trim() : 'Public Website Form',
      status: 'New',
      internal_notes: '',
      created_at: new Date().toISOString()
    };

    db.getEnquiries().unshift(newEnquiry);
    db.save();

    // Log the event
    db.logActivity(
      'public-visitor',
      cleanPhone,
      'NEW_ENQUIRY_RECEIVED',
      `Lead received from ${newEnquiry.name} for ${newEnquiry.requirement}.`,
      req.ip || 'unknown'
    );

    return res.json({
      success: true,
      message: 'Enquiry recorded successfully.',
      enquiryId: newEnquiry.id
    });
  } catch (err: any) {
    console.error('Enquiry submission error:', err);
    return res.status(500).json({
      success: false,
      error: 'An error occurred while saving your enquiry.'
    });
  }
};

publicRouter.post('/enquiries', handleEnquiry);
publicRouter.post('/', handleEnquiry);

/**
 * GET /api/public/health
 */
publicRouter.get('/health', (_req: Request, res: Response) => {
  return res.json({
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});
