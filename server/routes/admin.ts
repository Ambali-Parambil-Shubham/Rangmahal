import express, { Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import bcrypt from 'bcryptjs';
import { db, AdminUser, ProjectRecord, CategoryRecord, WorkRecord, MediaRecord } from '../db';
import { authenticateAdmin, requireRoles, AuthenticatedRequest } from '../middleware/auth';

export const adminRouter = express.Router();

// All routes under adminRouter strictly require authentication
adminRouter.use(authenticateAdmin);

// Setup Media Storage with strict validation
const UPLOADS_DIR = path.resolve(process.cwd(), 'public', 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '');
    const unique = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
    cb(null, `${cleanBase}-${unique}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 15 * 1024 * 1024 // 15MB limit
  },
  fileFilter: (_req, file, cb) => {
    const allowedMimes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/avif',
      'image/svg+xml',
      'video/mp4'
    ];
    const allowedExts = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.svg', '.mp4'];
    const ext = path.extname(file.originalname).toLowerCase();

    if (allowedMimes.includes(file.mimetype) && allowedExts.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Allowed formats: JPEG, PNG, WebP, AVIF, SVG, MP4.'));
    }
  }
});

// =========================================================================
// 1. DASHBOARD OVERVIEW & STATS (Role-scoped for data protection)
// =========================================================================
adminRouter.get('/dashboard/stats', (req: AuthenticatedRequest, res: Response) => {
  const projects = db.getProjects();
  const categories = db.getCategories();
  const ourWork = db.getOurWork();
  const enquiries = db.getEnquiries();
  const logs = db.getActivityLogs();

  // Compute total photographs across galleries
  let totalPhotos = ourWork.length;
  projects.forEach(p => { totalPhotos += (p.gallery?.length || 0) + 1; });
  categories.forEach(c => { totalPhotos += (c.gallery?.length || 0) + 1; });

  const isEnquiryAuthorized = req.user?.role === 'Super Admin' || req.user?.role === 'Enquiry Manager';
  const isSuperAdmin = req.user?.role === 'Super Admin';

  const stats = {
    publishedProjects: projects.filter(p => p.is_published).length,
    totalProjects: projects.length,
    totalCategories: categories.length,
    totalPhotographs: totalPhotos,
    // Strictly protect customer phone numbers and enquiry details from unauthorized roles
    totalEnquiries: isEnquiryAuthorized ? enquiries.length : 0,
    newEnquiries: isEnquiryAuthorized ? enquiries.filter(e => e.status === 'New').length : 0,
    followUpEnquiries: isEnquiryAuthorized ? enquiries.filter(e => e.status === 'Follow-up' || e.status === 'Contacted').length : 0,
    convertedEnquiries: isEnquiryAuthorized ? enquiries.filter(e => e.status === 'Converted').length : 0,
    recentEnquiries: isEnquiryAuthorized ? enquiries.slice(0, 5) : [],
    recentProjects: projects.slice(0, 5),
    recentLogs: isSuperAdmin ? logs.slice(0, 8) : []
  };

  return res.json({ success: true, data: stats });
});

// =========================================================================
// 2. CATEGORIES MANAGEMENT (Content Manager & Super Admin)
// =========================================================================
adminRouter.get('/categories', requireRoles('Content Manager'), (_req, res) => {
  return res.json({ success: true, data: db.getCategories() });
});

adminRouter.post('/categories', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const { title, subtitle, coverImage, description, gallery } = req.body;
  if (!title) {
    return res.status(400).json({ success: false, error: 'Category title is required.' });
  }

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const newCat: CategoryRecord = {
    id: `cat-${Date.now()}`,
    slug,
    title,
    subtitle: subtitle || '',
    coverImage: coverImage || 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    description: description || '',
    display_order: db.getCategories().length + 1,
    is_published: true,
    gallery: Array.isArray(gallery) ? gallery : []
  };

  db.getCategories().push(newCat);
  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'CATEGORY_CREATED', `Created space category "${title}".`, req.ip);

  return res.json({ success: true, data: newCat });
});

adminRouter.put('/categories/:id', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const cat = db.getCategories().find(c => c.id === req.params.id);
  if (!cat) return res.status(404).json({ success: false, error: 'Category not found.' });

  const { title, subtitle, coverImage, description, gallery, is_published, display_order } = req.body;
  if (title) cat.title = title;
  if (subtitle !== undefined) cat.subtitle = subtitle;
  if (coverImage) cat.coverImage = coverImage;
  if (description !== undefined) cat.description = description;
  if (gallery !== undefined) cat.gallery = gallery;
  if (is_published !== undefined) cat.is_published = is_published;
  if (display_order !== undefined) cat.display_order = display_order;

  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'CATEGORY_UPDATED', `Updated category "${cat.title}".`, req.ip);
  return res.json({ success: true, data: cat });
});

adminRouter.delete('/categories/:id', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const cats = db.getCategories();
  const index = cats.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Category not found.' });

  const deleted = cats.splice(index, 1)[0];
  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'CATEGORY_DELETED', `Deleted category "${deleted.title}".`, req.ip);
  return res.json({ success: true, message: 'Category removed safely.' });
});

// =========================================================================
// 3. PROJECTS MANAGEMENT (Content Manager & Super Admin)
// =========================================================================
adminRouter.get('/projects', requireRoles('Content Manager'), (_req, res) => {
  return res.json({ success: true, data: db.getProjects() });
});

adminRouter.post('/projects', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const { title, style, tagline, locationTag, instagramReelUrl, coverImage, description, overview, gallery, is_published } = req.body;
  if (!title || !style) {
    return res.status(400).json({ success: false, error: 'Project title and design style are mandatory.' });
  }

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const newProj: ProjectRecord = {
    id: `proj-${Date.now()}`,
    slug,
    title,
    style,
    tagline: tagline || '',
    locationTag,
    instagramReelUrl,
    coverImage: coverImage || 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
    description: description || '',
    display_order: db.getProjects().length + 1,
    is_published: is_published !== false,
    overview: overview || {
      spaceType: 'Turnkey Architectural Interior',
      palette: 'Warm Beige, Bronze, Off-White',
      materials: 'Natural Teak, Travertine, Fluted Glass',
      features: ['Bespoke millwork', 'Custom ambient cove lighting']
    },
    gallery: Array.isArray(gallery) ? gallery : []
  };

  db.getProjects().unshift(newProj);
  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'PROJECT_CREATED', `Created project "${title}" in style "${style}".`, req.ip);

  return res.json({ success: true, data: newProj });
});

adminRouter.put('/projects/:id', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const proj = db.getProjects().find(p => p.id === req.params.id);
  if (!proj) return res.status(404).json({ success: false, error: 'Project not found.' });

  const { title, style, tagline, locationTag, instagramReelUrl, coverImage, description, overview, gallery, is_published, display_order } = req.body;
  if (title) proj.title = title;
  if (style) proj.style = style;
  if (tagline !== undefined) proj.tagline = tagline;
  if (locationTag !== undefined) proj.locationTag = locationTag;
  if (instagramReelUrl !== undefined) proj.instagramReelUrl = instagramReelUrl;
  if (coverImage) proj.coverImage = coverImage;
  if (description !== undefined) proj.description = description;
  if (overview) proj.overview = overview;
  if (gallery !== undefined) proj.gallery = gallery;
  if (is_published !== undefined) proj.is_published = is_published;
  if (display_order !== undefined) proj.display_order = display_order;

  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'PROJECT_UPDATED', `Updated project "${proj.title}".`, req.ip);
  return res.json({ success: true, data: proj });
});

adminRouter.delete('/projects/:id', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const projects = db.getProjects();
  const index = projects.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Project not found.' });

  const deleted = projects.splice(index, 1)[0];
  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'PROJECT_DELETED', `Deleted project "${deleted.title}".`, req.ip);
  return res.json({ success: true, message: 'Project removed successfully.' });
});

// =========================================================================
// 4. OUR WORK GALLERY (Separated from Projects)
// =========================================================================
adminRouter.get('/our-work', requireRoles('Content Manager'), (_req, res) => {
  return res.json({ success: true, data: db.getOurWork() });
});

adminRouter.post('/our-work', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const { title, category, style, imageUrl, aspectRatio, locationTag, instagramReelUrl } = req.body;
  if (!title || !imageUrl) {
    return res.status(400).json({ success: false, error: 'Title and image URL are required.' });
  }

  const newWork: WorkRecord = {
    id: `work-${Date.now()}`,
    title,
    category: category || 'Living Room',
    style: style || 'Contemporary Luxury',
    imageUrl,
    aspectRatio: aspectRatio || 'landscape',
    locationTag,
    instagramReelUrl,
    display_order: db.getOurWork().length + 1,
    is_published: true
  };

  db.getOurWork().unshift(newWork);
  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'PORTFOLIO_ITEM_ADDED', `Added portfolio work "${title}".`, req.ip);

  return res.json({ success: true, data: newWork });
});

adminRouter.put('/our-work/:id', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const item = db.getOurWork().find(w => w.id === req.params.id);
  if (!item) return res.status(404).json({ success: false, error: 'Work item not found.' });

  const { title, category, style, imageUrl, aspectRatio, locationTag, instagramReelUrl, is_published, display_order } = req.body;
  if (title) item.title = title;
  if (category) item.category = category;
  if (style) item.style = style;
  if (imageUrl) item.imageUrl = imageUrl;
  if (aspectRatio) item.aspectRatio = aspectRatio;
  if (locationTag !== undefined) item.locationTag = locationTag;
  if (instagramReelUrl !== undefined) item.instagramReelUrl = instagramReelUrl;
  if (is_published !== undefined) item.is_published = is_published;
  if (display_order !== undefined) item.display_order = display_order;

  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'PORTFOLIO_ITEM_UPDATED', `Updated portfolio item "${item.title}".`, req.ip);
  return res.json({ success: true, data: item });
});

adminRouter.delete('/our-work/:id', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const list = db.getOurWork();
  const index = list.findIndex(w => w.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Work item not found.' });

  const deleted = list.splice(index, 1)[0];
  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'PORTFOLIO_ITEM_DELETED', `Deleted portfolio item "${deleted.title}".`, req.ip);
  return res.json({ success: true, message: 'Portfolio item deleted.' });
});

// =========================================================================
// 5. ENQUIRIES & LEAD MANAGEMENT (Enquiry Manager & Super Admin)
// =========================================================================
adminRouter.get('/enquiries', requireRoles('Enquiry Manager'), (req, res) => {
  const { status, search } = req.query;
  let items = db.getEnquiries();

  if (status && status !== 'All') {
    items = items.filter(e => e.status === status);
  }

  if (search) {
    const q = String(search).toLowerCase();
    items = items.filter(e => e.name.toLowerCase().includes(q) || e.phone.includes(q) || e.requirement.toLowerCase().includes(q));
  }

  return res.json({ success: true, data: items });
});

adminRouter.put('/enquiries/:id', requireRoles('Enquiry Manager'), (req: AuthenticatedRequest, res) => {
  const enquiry = db.getEnquiries().find(e => e.id === req.params.id);
  if (!enquiry) return res.status(404).json({ success: false, error: 'Enquiry not found.' });

  const { status, internal_notes } = req.body;
  if (status) enquiry.status = status;
  if (internal_notes !== undefined) enquiry.internal_notes = internal_notes;

  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'ENQUIRY_UPDATED', `Updated enquiry from "${enquiry.name}" (Status: ${enquiry.status}).`, req.ip);
  return res.json({ success: true, data: enquiry });
});

adminRouter.get('/enquiries/export', requireRoles('Enquiry Manager'), (_req, res) => {
  const enquiries = db.getEnquiries();
  let csv = 'ID,Name,Phone,Requirement,Status,Source,Date,Internal Notes\n';

  enquiries.forEach(e => {
    const safeName = `"${e.name.replace(/"/g, '""')}"`;
    const safeReq = `"${e.requirement.replace(/"/g, '""')}"`;
    const safeNotes = `"${(e.internal_notes || '').replace(/"/g, '""')}"`;
    csv += `${e.id},${safeName},${e.phone},${safeReq},${e.status},${e.source},${e.created_at},${safeNotes}\n`;
  });

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="rangmahal-enquiries-export.csv"');
  return res.send(csv);
});

adminRouter.delete('/enquiries/:id', requireRoles('Enquiry Manager'), (req: AuthenticatedRequest, res) => {
  const list = db.getEnquiries();
  const index = list.findIndex(e => e.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Enquiry not found.' });

  const deleted = list.splice(index, 1)[0];
  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'ENQUIRY_DELETED', `Deleted enquiry of "${deleted.name}".`, req.ip);
  return res.json({ success: true, message: 'Enquiry record deleted.' });
});

// =========================================================================
// 6. MEDIA LIBRARY & UPLOADS (Media Manager & Content Manager)
// =========================================================================
adminRouter.get('/media', requireRoles('Media Manager', 'Content Manager'), (_req, res) => {
  return res.json({ success: true, data: db.getMediaAssets() });
});

adminRouter.post('/media/upload', requireRoles('Media Manager', 'Content Manager'), upload.single('file'), (req: AuthenticatedRequest, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No valid file uploaded.' });
  }

  const fileUrl = `/uploads/${req.file.filename}`;
  const newMedia: MediaRecord = {
    id: `media-${Date.now()}`,
    filename: req.file.filename,
    original_name: req.file.originalname,
    mime_type: req.file.mimetype,
    size: req.file.size,
    url: fileUrl,
    alt_text: req.body.alt_text || req.file.originalname,
    uploaded_by: req.user!.email,
    created_at: new Date().toISOString()
  };

  db.getMediaAssets().unshift(newMedia);
  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'MEDIA_UPLOADED', `Uploaded media file: ${newMedia.original_name}.`, req.ip);

  return res.json({ success: true, data: newMedia });
});

adminRouter.delete('/media/:id', requireRoles('Media Manager', 'Content Manager'), (req: AuthenticatedRequest, res: Response) => {
  const mediaList = db.getMediaAssets();
  const index = mediaList.findIndex(m => m.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Media asset not found.' });

  const item = mediaList[index];
  const filePath = path.join(UPLOADS_DIR, item.filename);

  // Check if file is referenced in published projects/categories before delete
  const isUsedInProject = db.getProjects().some(p => p.coverImage.includes(item.filename));
  const isUsedInCat = db.getCategories().some(c => c.coverImage.includes(item.filename));

  if (isUsedInProject || isUsedInCat) {
    return res.status(400).json({
      success: false,
      error: 'Cannot delete: This media asset is currently set as a cover image for a project or category.'
    });
  }

  if (fs.existsSync(filePath)) {
    try { fs.unlinkSync(filePath); } catch (e) { console.error('Error unlinking file:', e); }
  }

  mediaList.splice(index, 1);
  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'MEDIA_DELETED', `Deleted media asset: ${item.original_name}.`, req.ip);

  return res.json({ success: true, message: 'Media asset deleted successfully.' });
});

// =========================================================================
// 7. CONTENT BLOCKS (HOMEPAGE, STORY, CONTACT, APPEARANCE, SEO)
// =========================================================================
adminRouter.get('/content', requireRoles('Content Manager'), (_req, res) => {
  return res.json({ success: true, data: db.getSiteContent() });
});

adminRouter.put('/content/homepage', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const content = db.getSiteContent();
  const { brandTagline, shortIntro, whyChooseUs } = req.body;

  if (brandTagline) content.company.brandTagline = brandTagline;
  if (shortIntro) content.company.shortIntro = shortIntro;
  if (Array.isArray(whyChooseUs)) content.whyChooseUs = whyChooseUs;

  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'HOMEPAGE_UPDATED', 'Updated homepage hero and distinction blocks.', req.ip);
  return res.json({ success: true, data: content });
});

adminRouter.put('/content/story', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const content = db.getSiteContent();
  const { storyParagraphs } = req.body;

  if (Array.isArray(storyParagraphs)) {
    content.company.storyParagraphs = storyParagraphs;
    db.save();
    db.logActivity(req.user!.id, req.user!.email, 'STORY_UPDATED', 'Updated Our Story introductory paragraphs.', req.ip);
  }

  return res.json({ success: true, data: content });
});

adminRouter.put('/content/contact', requireRoles('Content Manager'), (req: AuthenticatedRequest, res) => {
  const content = db.getSiteContent();
  const { phoneDisplay, phoneRaw, whatsappNumber, email, address, googleMapsEmbedUrl, googleMapsDirectionsUrl, social } = req.body;

  if (phoneDisplay) content.contact.phoneDisplay = phoneDisplay;
  if (phoneRaw) content.contact.phoneRaw = phoneRaw;
  if (whatsappNumber) content.contact.whatsappNumber = whatsappNumber;
  if (email) content.contact.email = email;
  if (address) content.contact.address = address;
  if (googleMapsEmbedUrl) content.contact.googleMapsEmbedUrl = googleMapsEmbedUrl;
  if (googleMapsDirectionsUrl) content.contact.googleMapsDirectionsUrl = googleMapsDirectionsUrl;
  if (social) content.social = social;

  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'CONTACT_INFO_UPDATED', 'Updated studio contact, WhatsApp & map details.', req.ip);
  return res.json({ success: true, data: content });
});

adminRouter.put('/content/seo', requireRoles('Super Admin'), (req: AuthenticatedRequest, res) => {
  const content = db.getSiteContent();
  const { metaTitle, metaDescription, ogImage, canonicalUrl } = req.body;

  if (metaTitle) content.seo.metaTitle = metaTitle;
  if (metaDescription) content.seo.metaDescription = metaDescription;
  if (ogImage) content.seo.ogImage = ogImage;
  if (canonicalUrl) content.seo.canonicalUrl = canonicalUrl;

  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'SEO_SETTINGS_UPDATED', 'Updated global SEO meta tags.', req.ip);
  return res.json({ success: true, data: content.seo });
});

adminRouter.put('/content/appearance', requireRoles('Super Admin'), (req: AuthenticatedRequest, res) => {
  const content = db.getSiteContent();
  const { announcementBanner, showInstagramFeed } = req.body;

  if (announcementBanner !== undefined) content.appearance.announcementBanner = announcementBanner;
  if (showInstagramFeed !== undefined) content.appearance.showInstagramFeed = showInstagramFeed;

  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'APPEARANCE_UPDATED', 'Updated website appearance flags.', req.ip);
  return res.json({ success: true, data: content.appearance });
});

// =========================================================================
// 8. ADMIN USER MANAGEMENT (Strictly Super Admin Only)
// =========================================================================
adminRouter.get('/users', requireRoles('Super Admin'), (_req, res) => {
  // Strip password_hash for security
  const safeUsers = db.getAdminUsers().map(u => ({
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role,
    is_active: u.is_active,
    created_at: u.created_at,
    last_login: u.last_login
  }));
  return res.json({ success: true, data: safeUsers });
});

adminRouter.post('/users', requireRoles('Super Admin'), async (req: AuthenticatedRequest, res) => {
  const { email, name, role, password } = req.body;

  if (!email || !name || !role || !password) {
    return res.status(400).json({ success: false, error: 'All fields (email, name, role, password) are required.' });
  }

  const cleanEmail = String(email).trim().toLowerCase();
  const existing = db.getAdminUsers().find(u => u.email.toLowerCase() === cleanEmail);
  if (existing) {
    return res.status(400).json({ success: false, error: 'An administrator account with this email already exists.' });
  }

  if (String(password).length < 8) {
    return res.status(400).json({ success: false, error: 'Password must be at least 8 characters long.' });
  }

  const salt = bcrypt.genSaltSync(12);
  const newUser: AdminUser = {
    id: `user-${Date.now()}`,
    email: cleanEmail,
    name: String(name).trim(),
    role,
    password_hash: bcrypt.hashSync(String(password), salt),
    is_active: true,
    created_at: new Date().toISOString(),
    last_login: null
  };

  db.getAdminUsers().push(newUser);
  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'ADMIN_USER_CREATED', `Created new administrator: ${newUser.email} (${newUser.role}).`, req.ip);

  return res.json({
    success: true,
    data: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      is_active: newUser.is_active,
      created_at: newUser.created_at
    }
  });
});

adminRouter.put('/users/:id', requireRoles('Super Admin'), async (req: AuthenticatedRequest, res) => {
  const user = db.getAdminUsers().find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ success: false, error: 'Administrator not found.' });

  const { name, role, is_active, password } = req.body;

  // Protect against deactivating or demoting the last active Super Admin
  if (user.role === 'Super Admin' && (role !== 'Super Admin' || is_active === false)) {
    const activeSuperAdmins = db.getAdminUsers().filter(u => u.role === 'Super Admin' && u.is_active && u.id !== user.id);
    if (activeSuperAdmins.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Operation rejected: Cannot deactivate or demote the last remaining active Super Admin.'
      });
    }
  }

  if (name) user.name = name;
  if (role) user.role = role;
  if (is_active !== undefined) user.is_active = is_active;
  if (password && String(password).length >= 8) {
    const salt = bcrypt.genSaltSync(12);
    user.password_hash = bcrypt.hashSync(String(password), salt);
  }

  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'ADMIN_USER_UPDATED', `Updated administrator ${user.email}.`, req.ip);

  return res.json({
    success: true,
    data: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      is_active: user.is_active
    }
  });
});

adminRouter.delete('/users/:id', requireRoles('Super Admin'), (req: AuthenticatedRequest, res) => {
  const users = db.getAdminUsers();
  const index = users.findIndex(u => u.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, error: 'Administrator not found.' });

  const target = users[index];

  // Prevent self deletion
  if (target.id === req.user!.id) {
    return res.status(400).json({ success: false, error: 'You cannot delete your own active administrator account.' });
  }

  // Prevent deleting the last Super Admin
  if (target.role === 'Super Admin') {
    const otherSuperAdmins = users.filter(u => u.role === 'Super Admin' && u.id !== target.id);
    if (otherSuperAdmins.length === 0) {
      return res.status(400).json({ success: false, error: 'Cannot delete the last Super Admin.' });
    }
  }

  users.splice(index, 1);
  db.save();
  db.logActivity(req.user!.id, req.user!.email, 'ADMIN_USER_DELETED', `Deleted administrator account ${target.email}.`, req.ip);

  return res.json({ success: true, message: 'Administrator account deleted.' });
});

// =========================================================================
// 9. ACTIVITY LOGS (Strictly Super Admin Only)
// =========================================================================
adminRouter.get('/activity-logs', requireRoles('Super Admin'), (req, res) => {
  const page = parseInt(String(req.query.page || '1'), 10);
  const limit = parseInt(String(req.query.limit || '50'), 10);
  const logs = db.getActivityLogs();

  const start = (page - 1) * limit;
  const paginated = logs.slice(start, start + limit);

  return res.json({
    success: true,
    data: paginated,
    total: logs.length,
    page,
    totalPages: Math.ceil(logs.length / limit)
  });
});
