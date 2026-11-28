import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'Super Admin' | 'Content Manager' | 'Enquiry Manager' | 'Media Manager';
  password_hash: string;
  is_active: boolean;
  created_at: string;
  last_login: string | null;
}

export interface CategoryRecord {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  coverImage: string;
  description: string;
  display_order: number;
  is_published: boolean;
  gallery: { url: string; caption: string }[];
}

export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  style: string;
  tagline: string;
  locationTag?: string;
  instagramReelUrl?: string;
  coverImage: string;
  description: string;
  display_order: number;
  is_published: boolean;
  overview: {
    spaceType: string;
    palette: string;
    materials: string;
    features: string[];
  };
  gallery: { url: string; caption: string }[];
}

export interface WorkRecord {
  id: string;
  title: string;
  category: string;
  style: string;
  imageUrl: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  locationTag?: string;
  instagramReelUrl?: string;
  display_order: number;
  is_published: boolean;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  requirement: string;
  notes?: string;
  source: string;
  status: 'New' | 'Contacted' | 'Follow-up' | 'Interested' | 'Converted' | 'Not Interested' | 'Closed';
  internal_notes: string;
  created_at: string;
}

export interface MediaRecord {
  id: string;
  filename: string;
  original_name: string;
  mime_type: string;
  size: number;
  url: string;
  alt_text: string;
  uploaded_by: string;
  created_at: string;
}

export interface ActivityLogRecord {
  id: string;
  user_id: string;
  user_email: string;
  action: string;
  details: string;
  ip_address: string;
  created_at: string;
}

export interface TestimonialRecord {
  id: string;
  client_name: string;
  location: string;
  text: string;
  rating: number;
  display_order: number;
  is_published: boolean;
  created_at: string;
}

export interface SiteContentRecord {
  company: {
    name: string;
    brandTagline: string;
    legalName: string;
    shortIntro: string;
    storyParagraphs: string[];
  };
  contact: {
    phoneDisplay: string;
    phoneRaw: string;
    whatsappNumber: string;
    email: string;
    address: {
      line1: string;
      cityState: string;
      country: string;
      note: string;
    };
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  social: {
    instagram: string;
    instagramHandle: string;
    youtube?: string;
  };
  whyChooseUs: {
    id: string;
    title: string;
    description: string;
    iconName: string;
  }[];
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogImage: string;
    canonicalUrl: string;
  };
  appearance: {
    primaryColor: string;
    accentColor: string;
    showInstagramFeed: boolean;
    announcementBanner?: string;
  };
}

export interface DatabaseSchema {
  admin_users: AdminUser[];
  categories: CategoryRecord[];
  projects: ProjectRecord[];
  our_work: WorkRecord[];
  enquiries: EnquiryRecord[];
  testimonials: TestimonialRecord[];
  media_assets: MediaRecord[];
  activity_logs: ActivityLogRecord[];
  site_content: SiteContentRecord;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'rangmahal.db.json');

class DatabaseManager {
  private data: DatabaseSchema;

  constructor() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    this.data = this.loadOrInitialize();
  }

  private loadOrInitialize(): DatabaseSchema {
    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(raw);
      } catch (err) {
        console.error('Failed to parse database file, reinitializing backup...', err);
      }
    }

    const initial = this.generateInitialData();
    this.saveDataDirect(initial);
    return initial;
  }

  private generateInitialData(): DatabaseSchema {
    // Generate salt and hash for default admin accounts
    const salt = bcrypt.genSaltSync(12);

    return {
      admin_users: [
        {
          id: 'user-superadmin-01',
          email: 'admin@rangmahalbyshantam.com',
          name: 'Shantam (Super Admin)',
          role: 'Super Admin',
          password_hash: bcrypt.hashSync('Rangmahal@Admin2026', salt),
          is_active: true,
          created_at: new Date().toISOString(),
          last_login: null
        },
        {
          id: 'user-content-02',
          email: 'content@rangmahalbyshantam.com',
          name: 'Priya Sharma (Content Manager)',
          role: 'Content Manager',
          password_hash: bcrypt.hashSync('Content@Rangmahal2026', salt),
          is_active: true,
          created_at: new Date().toISOString(),
          last_login: null
        },
        {
          id: 'user-enquiry-03',
          email: 'enquiry@rangmahalbyshantam.com',
          name: 'Aarav Patel (Enquiry Manager)',
          role: 'Enquiry Manager',
          password_hash: bcrypt.hashSync('Enquiry@Rangmahal2026', salt),
          is_active: true,
          created_at: new Date().toISOString(),
          last_login: null
        },
        {
          id: 'user-media-04',
          email: 'media@rangmahalbyshantam.com',
          name: 'Rohan Verma (Media Manager)',
          role: 'Media Manager',
          password_hash: bcrypt.hashSync('Media@Rangmahal2026', salt),
          is_active: true,
          created_at: new Date().toISOString(),
          last_login: null
        }
      ],
      categories: [
        {
          id: 'cat-master-bedroom',
          slug: 'master-bedroom',
          title: 'Master Bedroom',
          subtitle: 'Sanctuaries of Serenity & Tactile Warmth',
          coverImage: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
          description: 'Private retreats composed with acoustic softness, gentle indirect illumination, custom headboard millwork, and understated luxury that invites complete repose.',
          display_order: 1,
          is_published: true,
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85',
              caption: 'Primary suite with textured lime-wash wall, boucle upholstery, and ambient warm cove lighting.'
            },
            {
              url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=85',
              caption: 'Minimalist bedroom featuring fluted oak paneling, bronze sconces, and silk-wool drapery.'
            }
          ]
        },
        {
          id: 'cat-living-room',
          slug: 'living-room',
          title: 'Living Room',
          subtitle: 'The Heart of Hospitality & Cultural Grandeur',
          coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
          description: 'Expansive gathering rooms designed for gracious entertaining and contemplative solitude alike, anchored by sculptural furnishings and curated art walls.',
          display_order: 2,
          is_published: true,
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
              caption: 'Formal living pavilion with travertine stone fireplace, curved linen seating, and double-height apertures.'
            },
            {
              url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85',
              caption: 'Contemporary salon featuring rich burgundy velvet chairs, custom brass chandelier, and fluted marble pillars.'
            }
          ]
        },
        {
          id: 'cat-kitchen-dining',
          slug: 'kitchen-dining',
          title: 'Kitchen & Dining',
          subtitle: 'Culinary Precision & Aristocratic Feasting',
          coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
          description: 'Culinary spaces that unite professional-grade functionality with the elegance of bespoke cabinetry, monolithic stone islands, and celebratory dining halls.',
          display_order: 3,
          is_published: true,
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
              caption: 'Gourmet kitchen with bookmatched quartzite island, reeded dark walnut cabinetry, and concealed storage.'
            }
          ]
        },
        {
          id: 'cat-wardrobe-dressing',
          slug: 'wardrobe-dressing',
          title: 'Wardrobes & Dressing Suites',
          subtitle: 'Private Boutiques Tailored for Every Garment',
          coverImage: 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1200&q=80',
          description: 'Walk-in closets and dressing rooms fitted with tinted glass vitrines, bespoke leather drawer inserts, perimeter LED illumination, and custom vanity islands.',
          display_order: 4,
          is_published: true,
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1400&q=85',
              caption: 'Fluted glass and anodized bronze wardrobe system with internal micro-suede lining and watch displays.'
            }
          ]
        },
        {
          id: 'cat-bathrooms',
          slug: 'bathrooms',
          title: 'Luxury Bathrooms',
          subtitle: 'Monolithic Stone Spas & Restorative Oases',
          coverImage: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80',
          description: 'Private wellness en-suites sculpted with floor-to-ceiling Italian marble slabs, freestanding soaking tubs, rain shower niches, and brushed brass fixtures.',
          display_order: 5,
          is_published: true,
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=85',
              caption: 'Master bath featuring Calacatta Viola marble vanity, fluted glass shower screen, and freestanding tub.'
            }
          ]
        },
        {
          id: 'cat-commercial-boutique',
          slug: 'commercial-boutique',
          title: 'Commercial & Executive Spaces',
          subtitle: 'High-Impact Brand Flagships & Advocate Chambers',
          coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
          description: 'Prestigious advocate chambers, executive offices, and private club lounges engineered to project authority, stature, and refined comfort.',
          display_order: 6,
          is_published: true,
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85',
              caption: 'Executive boardroom featuring acoustic ribbed timber baffles and bespoke polished burl wood table.'
            }
          ]
        }
      ],
      projects: [
        {
          id: 'proj-advocate-chamber',
          slug: 'the-advocate-executive-chamber',
          title: "The Advocate's Executive Chamber",
          style: 'Classic Neoclassical',
          tagline: 'The Art of Advocacy — A Luxury Legal Chamber Designed to Command Respect',
          locationTag: 'Allahabad High Court, Prayagraj',
          instagramReelUrl: 'https://www.instagram.com/reel/DX12ST1SE_j/',
          coverImage: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85',
          description: 'A distinguished executive chamber situated near the High Court of Allahabad. Engineered for gravity, intellectual focus, and prestigious client reception, featuring bespoke floor-to-ceiling glass bookcases, fluted mahogany paneling, acoustic drapery, and integrated warm brass task lighting.',
          display_order: 1,
          is_published: true,
          overview: {
            spaceType: 'Executive Legal Chamber & Private Suite',
            palette: 'Rich Mahogany, Warm Sandstone, Antique Brass, Deep Charcoal',
            materials: 'Teak Wood Paneling, Clear Tempered Glass, Italian Leather, Brushed Brass',
            features: [
              'Bespoke library wall with continuous floor-to-ceiling illuminated book display',
              'Acoustic wall paneling to guarantee total confidentiality for sensitive discussions',
              'Executive consultation desk with concealed cable management and warm indirect LED',
              'Private lounge corner with tailored leather wingback armchairs'
            ]
          },
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85',
              caption: 'Executive desk and fluted timber wall in the main advocate consultation chamber.'
            },
            {
              url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85',
              caption: 'Library wall with custom glass vitrines and ambient architectural cove lighting.'
            }
          ]
        },
        {
          id: 'proj-ashok-nagar',
          slug: 'ashok-nagar-luxury-2bhk',
          title: 'The Ashok Nagar Residence',
          style: 'Contemporary Luxury',
          tagline: '5-Star Hotel Elegance & Bespoke Spatial Flow in a 2BHK Residence',
          locationTag: 'Ashok Nagar, Prayagraj',
          instagramReelUrl: 'https://www.instagram.com/reel/DcBrn-7SUII/',
          coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
          description: 'Proof that compact apartment spaces can feel like a world-class luxury hotel. Delivered at Ashok Nagar, Prayagraj, this turnkey 2BHK renovation utilizes clever spatial flow, concealed space-saving joinery, and a timeless high-contrast palette to maximize every square foot.',
          display_order: 2,
          is_published: true,
          overview: {
            spaceType: 'Turnkey 2BHK Luxury Apartment',
            palette: 'Warm Beige, Smoked Walnut, Brushed Bronze, Off-White',
            materials: 'Roman Travertine, Fluted Timber Panels, Curved Bouclé, Bronze Trims',
            features: [
              'Custom ambient illumination and cove drop ceiling design',
              'Space-saving bespoke joinery with seamless push-to-open flush reveals',
              'High-contrast open-concept salon connecting lounge and dining zones'
            ]
          },
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
              caption: 'Living lounge featuring curved seating, travertine marble, and indirect ceiling glow.'
            }
          ]
        },
        {
          id: 'proj-jhalwa-suite',
          slug: 'the-jhalwa-aesthetic-suite',
          title: 'The Jhalwa Aesthetic Suite',
          style: 'Scandinavian',
          tagline: '25-Day Turnkey Master Bedroom Crafted for Deep Serenity & Acoustic Softness',
          locationTag: 'Jhalwa, Prayagraj',
          instagramReelUrl: 'https://www.instagram.com/reel/DdPOkKvyzBJ/',
          coverImage: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=85',
          description: 'Designed and handed over in just 25 days in Jhalwa, Prayagraj. This master suite marries Scandinavian organic warmth with high-function modern storage, anchored by a custom upholstered bed-back and ambient architectural lighting.',
          display_order: 3,
          is_published: true,
          overview: {
            spaceType: 'Master Bedroom Suite (Turnkey 25-Day Execution)',
            palette: 'Pale Birch, Warm Oatmeal, Soft Amber, Muted Clay',
            materials: 'Nordic Oak Slats, Bouclé Fabric, Matte Laminate, Smoked Mirrors',
            features: [
              'Full-width upholstered bed-back with recessed warm LED reading lights',
              'Seamless wardrobe with internal sensor lighting and soft-close hardware'
            ]
          },
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=85',
              caption: 'Master bed wall with slatted oak details, warm ambient cove, and soft linen bedding.'
            }
          ]
        },
        {
          id: 'proj-mint-wardrobe',
          slug: 'pastel-mint-wardrobe-suite',
          title: 'The Pastel Mint Wardrobe Suite',
          style: 'Modern Luxury',
          tagline: 'When the Wardrobe Speaks Louder Than the Whole Room',
          locationTag: 'Prayagraj Atelier',
          instagramReelUrl: 'https://www.instagram.com/reel/DgJi5w9sftX/',
          coverImage: 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1400&q=85',
          description: 'A bespoke dressing and wardrobe showcase by Rangmahal by Shantam. Finished in an elegant custom pastel mint lacquer accented with long brushed brass profiles, fluted glass showcases, and velvet seating.',
          display_order: 4,
          is_published: true,
          overview: {
            spaceType: 'Master Dressing Room & Boutique Wardrobe',
            palette: 'Pastel Mint, Champagne Brass, Soft Cream, Dusty Rose',
            materials: 'Satin Lacquer, Anodized Brass Extrusions, Fluted Glass, Micro-Suede',
            features: [
              'Floor-to-ceiling built-in wardrobe with continuous vertical brass pulls',
              'Tinted fluted glass vitrines with internal proximity-sensor illumination'
            ]
          },
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1400&q=85',
              caption: 'Bespoke wardrobe system showing glass vitrines and brass handle details.'
            }
          ]
        },
        {
          id: 'proj-purpose-kitchen',
          slug: 'purpose-driven-modular-kitchen',
          title: 'The Purpose-Driven Kitchen',
          style: 'Minimalist',
          tagline: 'Every Corner Designed With Purpose — High-Precision Modular Architecture',
          locationTag: 'Prayagraj Residence',
          instagramReelUrl: 'https://www.instagram.com/reel/DZcnsE1S8Z3/',
          coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
          description: 'A gourmet modular kitchen engineered for ergonomic perfection and clutter-free living. Pairing matte black soft-touch fronts with warm natural timber, seamless quartz countertops, anti-glare task under-cabinet LED tracks.',
          display_order: 5,
          is_published: true,
          overview: {
            spaceType: 'Modular Gourmet Kitchen & Breakfast Counter',
            palette: 'Matte Charcoal, Natural Teak, Quartzite White, Brushed Nickel',
            materials: 'Anti-fingerprint Matte Laminate, Solid Quartz, Blum Hardware',
            features: [
              'Monolithic stone island with integrated induction hub and breakfast bar',
              'Handleless push-to-open and J-profile overhead storage cabinets'
            ]
          },
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
              caption: 'Gourmet island with monolithic quartzite and dark walnut reeded detailing.'
            }
          ]
        },
        {
          id: 'proj-vrindavan-lounge',
          slug: 'vrindavan-heritage-living-lounge',
          title: 'The Vrindavan Heritage Salon',
          style: 'Modern Traditional',
          tagline: 'Where Enduring Heritage Meets Contemporary Comfort & Cutting-Edge Lighting',
          locationTag: 'Mathura & Vrindavan',
          instagramReelUrl: 'https://www.instagram.com/reel/DY9vxfuy8Gp/',
          coverImage: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1400&q=85',
          description: 'Completed in Mathura-Vrindavan, this expansive living lounge brings traditional spiritual warmth into dialogue with sleek contemporary Italian furnishings.',
          display_order: 6,
          is_published: true,
          overview: {
            spaceType: 'Heritage Formal Salon (4,800 sq.ft Residence)',
            palette: 'Warm Terracotta, Sandstone Beige, Antique Brass, Muted Slate',
            materials: 'Jaisalmer Sandstone, Teak Wood, Pure Belgian Linen, Handcrafted Brass',
            features: [
              'Fluted timber feature backdrop with warm vertical mood wash illumination',
              'Custom extra-deep sectional sofa engineered for maximum family relaxation'
            ]
          },
          gallery: [
            {
              url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1400&q=85',
              caption: 'The central salon blending handcrafted heritage timber with modern mood lighting.'
            }
          ]
        }
      ],
      our_work: [
        {
          id: 'work-1',
          title: 'Ashok Nagar 2BHK Turnkey Salon',
          category: 'Living Room',
          style: 'Contemporary Luxury',
          locationTag: 'Ashok Nagar, Prayagraj',
          instagramReelUrl: 'https://www.instagram.com/reel/DcBrn-7SUII/',
          imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
          aspectRatio: 'landscape',
          display_order: 1,
          is_published: true
        },
        {
          id: 'work-2',
          title: "The High Court Advocate's Chamber",
          category: 'Commercial',
          style: 'Classic Neoclassical',
          locationTag: 'High Court Allahabad',
          instagramReelUrl: 'https://www.instagram.com/reel/DX12ST1SE_j/',
          imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
          aspectRatio: 'landscape',
          display_order: 2,
          is_published: true
        },
        {
          id: 'work-3',
          title: 'Jhalwa 25-Day Turnkey Sanctuary',
          category: 'Master Bedroom',
          style: 'Scandinavian',
          locationTag: 'Jhalwa, Prayagraj',
          instagramReelUrl: 'https://www.instagram.com/reel/DdPOkKvyzBJ/',
          imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80',
          aspectRatio: 'portrait',
          display_order: 3,
          is_published: true
        },
        {
          id: 'work-4',
          title: 'Bespoke Pastel Mint Wardrobe Suite',
          category: 'Wardrobe',
          style: 'Modern Luxury',
          locationTag: 'Prayagraj Atelier',
          instagramReelUrl: 'https://www.instagram.com/reel/DgJi5w9sftX/',
          imageUrl: 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=900&q=80',
          aspectRatio: 'portrait',
          display_order: 4,
          is_published: true
        },
        {
          id: 'work-5',
          title: 'Purpose-Driven Modular Kitchen',
          category: 'Kitchen',
          style: 'Minimalist',
          locationTag: 'Prayagraj Residence',
          instagramReelUrl: 'https://www.instagram.com/reel/DZcnsE1S8Z3/',
          imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
          aspectRatio: 'landscape',
          display_order: 5,
          is_published: true
        },
        {
          id: 'work-6',
          title: 'Vrindavan Heritage Living Salon',
          category: 'Living Room',
          style: 'Modern Traditional',
          locationTag: 'Mathura & Vrindavan',
          instagramReelUrl: 'https://www.instagram.com/reel/DY9vxfuy8Gp/',
          imageUrl: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80',
          aspectRatio: 'landscape',
          display_order: 6,
          is_published: true
        }
      ],
      enquiries: [
        {
          id: 'enq-sample-01',
          name: 'Advocate R. K. Mishra',
          phone: '+91 98200 44551',
          requirement: 'Commercial Interior',
          notes: 'Wants consultation for High Court adjoining chamber interior similar to recent video.',
          source: 'Public Web Form',
          status: 'New',
          internal_notes: 'High priority lead. Scheduled for initial site call.',
          created_at: new Date(Date.now() - 3600000 * 4).toISOString()
        },
        {
          id: 'enq-sample-02',
          name: 'Sunita Agarwal',
          phone: '+91 94150 99882',
          requirement: 'Full Home Interior',
          notes: 'Ashok Nagar 3BHK turnkey interior required before festive season.',
          source: 'WhatsApp Referral',
          status: 'Contacted',
          internal_notes: 'Sent preliminary portfolio catalog. Meeting on Friday.',
          created_at: new Date(Date.now() - 3600000 * 24).toISOString()
        }
      ],
      testimonials: [],
      media_assets: [],
      activity_logs: [
        {
          id: 'log-01',
          user_id: 'system',
          user_email: 'system@rangmahalbyshantam.com',
          action: 'INITIAL_SETUP',
          details: 'Secure CMS database initialized with authentic Rangmahal by Shantam portfolio records.',
          ip_address: '127.0.0.1',
          created_at: new Date().toISOString()
        }
      ],
      site_content: {
        company: {
          name: 'Rangmahal by Shantam',
          brandTagline: 'Luxury Design Studio by Shantam',
          legalName: 'Rangmahal by Shantam Interior Architecture',
          shortIntro: 'Luxury design studio by Shantam. With over 100,000+ sq.ft of bespoke architecture and turnkey residential & commercial spaces underway, we sculpt noble sanctuaries that seamlessly unite modernism, artisanal craftsmanship, and peaceful living across Prayagraj, Lucknow, and Varanasi.',
          storyParagraphs: [
            'Founded and directed by Shantam, Rangmahal by Shantam is a premier interior architecture and luxury design firm dedicated to purposeful spatial transformation. Inspired by the palace courts ("Rangmahal") of timeless architecture and grounded in the serene, mindful balance of "Shantam", our atelier curates spaces that feel deeply personal, regal, and enduringly comfortable.',
            'From expansive luxury residences and boutique apartment transformations to prestigious executive chambers and bespoke joinery, every detail is engineered with precision. With over 100,000 sq.ft currently underway across Prayagraj, Lucknow, Varanasi, and beyond, we combine custom ambient illumination, noble materials, and space-saving architectural millwork tailored to modern lifestyles.'
          ]
        },
        contact: {
          phoneDisplay: '+91 88743 93902 (Studio Hotline)',
          phoneRaw: '+918874393902',
          whatsappNumber: '918874393902',
          email: 'rangmahalbyshantam@gmail.com',
          address: {
            line1: 'Design Atelier & Studio Hub',
            cityState: 'Prayagraj (Allahabad), Uttar Pradesh',
            country: 'India (Serving Prayagraj, Lucknow & Varanasi)',
            note: 'Available for site consultations across Prayagraj, Lucknow & Varanasi.'
          },
          googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115348.16912384918!2d81.7787!3d25.4358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398534c9b20bd4f7%3A0x4cae479e00000000!2sPrayagraj%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
          googleMapsDirectionsUrl: 'https://maps.google.com/?q=Prayagraj+Uttar+Pradesh+India'
        },
        social: {
          instagram: 'https://www.instagram.com/rangmahalbyshantam/',
          instagramHandle: '@rangmahalbyshantam',
          youtube: 'https://youtube.com/@rangmahalprayagraj'
        },
        whyChooseUs: [
          {
            id: 'why-1',
            title: 'Architectural Cohesion',
            description: 'Every layout is designed from structural fundamentals up, ensuring seamless flow, natural luminescence, and intentional spatial harmony.',
            iconName: 'Compass'
          },
          {
            id: 'why-2',
            title: 'Bespoke Materiality & Craft',
            description: 'We collaborate with heritage stonemasons, master woodworkers, and artisanal fabricators to produce custom millwork and finishes tailored to each space.',
            iconName: 'Sparkles'
          },
          {
            id: 'why-3',
            title: 'Timeless Aesthetic Restraint',
            description: 'Rejecting fleeting micro-trends, our designs honor classical proportions and refined palettes that age gracefully across decades.',
            iconName: 'ShieldCheck'
          },
          {
            id: 'why-4',
            title: 'End-to-End Design Stewardship',
            description: 'From initial 3D visualization and technical drawings to on-site execution and white-glove styling, we oversee every detail with unwavering precision.',
            iconName: 'CheckCircle2'
          }
        ],
        seo: {
          metaTitle: 'Rangmahal by Shantam — Architecture & Luxury Interior Design',
          metaDescription: 'Luxury design studio by Shantam. 100,000+ sq.ft underway across Prayagraj, Lucknow & Varanasi. Bespoke residences, turnkey apartments & executive chambers.',
          ogImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
          canonicalUrl: 'https://rangmahalbyshantam.com'
        },
        appearance: {
          primaryColor: '#56151D',
          accentColor: '#F3EEDC',
          showInstagramFeed: true,
          announcementBanner: 'Now accepting luxury residential & commercial commissions for Prayagraj, Lucknow & Varanasi.'
        }
      }
    };
  }

  // Atomic write to prevent file corruption
  public save(): void {
    this.saveDataDirect(this.data);
  }

  private saveDataDirect(data: DatabaseSchema): void {
    const tempFile = `${DB_FILE}.tmp.${Date.now()}`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempFile, DB_FILE);
  }

  // Getters
  public getDB(): DatabaseSchema {
    return this.data;
  }

  public getAdminUsers(): AdminUser[] {
    return this.data.admin_users;
  }

  public getCategories(): CategoryRecord[] {
    return this.data.categories;
  }

  public getProjects(): ProjectRecord[] {
    return this.data.projects;
  }

  public getOurWork(): WorkRecord[] {
    return this.data.our_work;
  }

  public getEnquiries(): EnquiryRecord[] {
    return this.data.enquiries;
  }

  public getTestimonials(): TestimonialRecord[] {
    return this.data.testimonials;
  }

  public getMediaAssets(): MediaRecord[] {
    return this.data.media_assets;
  }

  public getActivityLogs(): ActivityLogRecord[] {
    return this.data.activity_logs;
  }

  public getSiteContent(): SiteContentRecord {
    return this.data.site_content;
  }

  // Audit Logger
  public logActivity(userId: string, userEmail: string, action: string, details: string, ip: string = '127.0.0.1') {
    const log: ActivityLogRecord = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      user_id: userId,
      user_email: userEmail,
      action,
      details,
      ip_address: ip,
      created_at: new Date().toISOString()
    };
    this.data.activity_logs.unshift(log);
    // Keep max 1000 logs
    if (this.data.activity_logs.length > 1000) {
      this.data.activity_logs = this.data.activity_logs.slice(0, 1000);
    }
    this.save();
  }
}

export const db = new DatabaseManager();
