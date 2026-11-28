import { SiteConfiguration } from '../types';

/**
 * =======================================================================
 * RANGMAHAL BY SHANTAM — CENTRAL SITE CONFIGURATION & CONTENT REPOSITORY
 * =======================================================================
 * 
 * All business details, contact numbers, WhatsApp configurations,
 * categories, projects, and imagery are organized here.
 * 
 * When official client photos, addresses, or phone numbers are supplied,
 * update this single file to reflect them throughout the entire website.
 */
export const siteConfig: SiteConfiguration = {
  company: {
    name: 'Rangmahal by Shantam',
    brandTagline: 'Luxury Design Studio by Shantam',
    legalName: 'Rangmahal by Shantam Interior Architecture',
    shortIntro: 'Luxury design studio by Shantam. With over 100,000+ sq.ft of bespoke architecture and turnkey residential & commercial spaces underway, we sculpt noble sanctuaries that seamlessly unite modernism, artisanal craftsmanship, and peaceful living across Prayagraj, Lucknow, and Varanasi.',
    storyParagraphs: [
      'Founded and directed by Shantam, Rangmahal by Shantam is a premier interior architecture and luxury design firm dedicated to purposeful spatial transformation. Inspired by the palace courts ("Rangmahal") of timeless architecture and grounded in the serene, mindful balance of "Shantam", our atelier curates spaces that feel deeply personal, regal, and enduringly comfortable.',
      'From expansive luxury residences and boutique apartment transformations to prestigious executive chambers and bespoke joinery, every detail is engineered with precision. With over 100,000 sq.ft currently underway across Prayagraj, Lucknow, Varanasi, and beyond, we combine custom ambient illumination, noble materials, and space-saving architectural millwork tailored to modern lifestyles.'
    ],
    noteOnClientData: 'Verified with official studio channels (@rangmahalbyshantam).'
  },

  contact: {
    // Official verified studio WhatsApp & phone number from Instagram profile & official posts
    phoneDisplay: '+91 88743 93902 (Studio Hotline)',
    phoneRaw: '+918874393902',
    whatsappNumber: '918874393902', // Official WhatsApp click-to-chat
    email: 'rangmahalbyshantam@gmail.com',
    address: {
      line1: 'Design Atelier & Studio Hub',
      cityState: 'Prayagraj (Allahabad), Uttar Pradesh',
      country: 'India (Serving Prayagraj, Lucknow & Varanasi)',
      note: 'Available for site consultations across Prayagraj, Lucknow & Varanasi.'
    },
    // Google Maps Embed URL - Centered on Prayagraj design district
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

  // CATEGORIES / EXPLORE OUR SPACES (Categorized by interior spaces as required)
  categories: [
    {
      id: 'cat-master-bedroom',
      slug: 'master-bedroom',
      title: 'Master Bedroom',
      subtitle: 'Sanctuaries of Serenity & Tactile Warmth',
      coverImage: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
      description: 'Private retreats composed with acoustic softness, gentle indirect illumination, custom headboard millwork, and understated luxury that invites complete repose.',
      gallery: [
        {
          url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85',
          caption: 'Primary suite with textured lime-wash wall, boucle upholstery, and ambient warm cove lighting.'
        },
        {
          url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=85',
          caption: 'Minimalist bedroom featuring fluted oak paneling, bronze sconces, and silk-wool drapery.'
        },
        {
          url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1400&q=85',
          caption: 'Classic neoclassical suite with rich velvet accents, herringbone timber flooring, and subtle brass trims.'
        },
        {
          url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=85',
          caption: 'Warm beige retreat with woven cane elements and bespoke low-slung platform framing.'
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
      gallery: [
        {
          url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
          caption: 'Formal living pavilion with travertine stone fireplace, curved linen seating, and double-height apertures.'
        },
        {
          url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85',
          caption: 'Contemporary salon featuring rich burgundy velvet chairs, custom brass chandelier, and fluted marble pillars.'
        },
        {
          url: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1400&q=85',
          caption: 'Earthy minimalist lounge with clay plaster finish, organic ceramics, and custom low coffee tables.'
        },
        {
          url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1400&q=85',
          caption: 'Modern traditional formal salon blending archival Indian carved motifs with contemporary Italian upholstery.'
        }
      ]
    },
    {
      id: 'cat-kitchen-dining',
      slug: 'kitchen-dining',
      title: 'Kitchen & Dining',
      subtitle: 'Culinary Precision & Aristocratic Feasting',
      coverImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85',
      description: 'Culinary spaces that unite professional-grade functionality with the elegance of bespoke cabinetry, monolithic stone islands, and celebratory dining halls.',
      gallery: [
        {
          url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85',
          caption: 'Gourmet kitchen with bookmatched quartzite island, reeded dark walnut cabinetry, and concealed storage.'
        },
        {
          url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=85',
          caption: 'Twelve-seat formal dining hall with monolithic marble tabletop and hand-blown glass pendant sculpture.'
        },
        {
          url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
          caption: 'Contemporary open-plan kitchen with brass hardware detailing and seamless integrated wine display.'
        }
      ]
    },
    {
      id: 'cat-wardrobe-dressing',
      slug: 'wardrobe-dressing',
      title: 'Wardrobes & Dressing Suites',
      subtitle: 'Private Boutiques Tailored for Every Garment',
      coverImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
      description: 'Walk-in closets and dressing rooms fitted with tinted glass vitrines, bespoke leather drawer inserts, perimeter LED illumination, and custom vanity islands.',
      gallery: [
        {
          url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85',
          caption: 'Fluted glass and anodized bronze wardrobe system with internal micro-suede lining and watch displays.'
        },
        {
          url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=85',
          caption: 'Bespoke dressing salon with circular marble vanity, illuminated archway mirror, and velvet pouf.'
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
      gallery: [
        {
          url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=85',
          caption: 'Master bath featuring Calacatta Viola marble vanity, fluted glass shower screen, and freestanding tub.'
        },
        {
          url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=85',
          caption: 'Powder room with deep burgundy lacquered walls, brushed gold fixtures, and hand-carved stone basin.'
        }
      ]
    },
    {
      id: 'cat-commercial-boutique',
      slug: 'commercial-boutique',
      title: 'Commercial & Boutique Spaces',
      subtitle: 'Memorable Brand Environments & Executive Suites',
      coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      description: 'High-impact retail flagships, executive offices, and private club lounges engineered to project brand stature, prestige, and immersive customer journeys.',
      gallery: [
        {
          url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85',
          caption: 'Executive boardroom featuring acoustic ribbed timber baffles and bespoke polished burl wood table.'
        },
        {
          url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85',
          caption: 'Boutique design lounge with custom lounge chairs, arch alcoves, and warm architectural lighting.'
        }
      ]
    }
  ],

  // PROJECTS / PORTFOLIO (Categorized by DESIGN STYLE as strictly mandated; grounded in official Instagram projects)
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
        },
        {
          url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85',
          caption: 'Private client discussion lounge with deep burgundy accents and classic proportions.'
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
      overview: {
        spaceType: 'Turnkey 2BHK Luxury Apartment',
        palette: 'Warm Beige, Smoked Walnut, Brushed Bronze, Off-White',
        materials: 'Roman Travertine, Fluted Timber Panels, Curved Bouclé, Bronze Trims',
        features: [
          'Custom ambient illumination and cove drop ceiling design',
          'Space-saving bespoke joinery with seamless push-to-open flush reveals',
          'High-contrast open-concept salon connecting lounge and dining zones',
          'Integrated TV console backdrop framed by refined geometric metal profiles'
        ]
      },
      gallery: [
        {
          url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
          caption: 'Living lounge featuring curved seating, travertine marble, and indirect ceiling glow.'
        },
        {
          url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
          caption: 'Compact open kitchen and dining island integrated seamlessly into the main hall.'
        },
        {
          url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85',
          caption: 'Primary bedroom sanctuary with custom acoustic headboard millwork.'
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
      overview: {
        spaceType: 'Master Bedroom Suite (Turnkey 25-Day Execution)',
        palette: 'Pale Birch, Warm Oatmeal, Soft Amber, Muted Clay',
        materials: 'Nordic Oak Slats, Bouclé Fabric, Matte Laminate, Smoked Mirrors',
        features: [
          'Full-width upholstered bed-back with recessed warm LED reading lights',
          'Seamless wardrobe with internal sensor lighting and soft-close hardware',
          'Floating vanity unit with backlit curved arch mirror',
          'Acoustically softened perimeter ceiling with discreet AC diffuser grilles'
        ]
      },
      gallery: [
        {
          url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=85',
          caption: 'Master bed wall with slatted oak details, warm ambient cove, and soft linen bedding.'
        },
        {
          url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=85',
          caption: 'Natural diffused daylight framing the low-slung platform framing.'
        },
        {
          url: 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1400&q=85',
          caption: 'Integrated wardrobe wall with warm vertical LED accent reveals.'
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
      description: 'A bespoke dressing and wardrobe showcase by Rangmahal by Shantam. Finished in an elegant custom pastel mint lacquer accented with long brushed brass profiles, fluted glass showcases, and velvet seating, proving that functional storage can be the defining art piece of a room.',
      overview: {
        spaceType: 'Master Dressing Room & Boutique Wardrobe',
        palette: 'Pastel Mint, Champagne Brass, Soft Cream, Dusty Rose',
        materials: 'Satin Lacquer, Anodized Brass Extrusions, Fluted Glass, Micro-Suede',
        features: [
          'Floor-to-ceiling built-in wardrobe with continuous vertical brass pulls',
          'Tinted fluted glass vitrines with internal proximity-sensor illumination',
          'Dedicated accessory island with glass top and velvet watch compartments',
          'Plush velvet dressing corner with circular illuminated vanity'
        ]
      },
      gallery: [
        {
          url: 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1400&q=85',
          caption: 'Bespoke wardrobe system showing glass vitrines and brass handle details.'
        },
        {
          url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85',
          caption: 'Dressing salon with circular marble vanity, archway mirror, and velvet pouf.'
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
      description: 'A gourmet modular kitchen engineered for ergonomic perfection and clutter-free living. Pairing matte black soft-touch fronts with warm natural timber, seamless quartz countertops, anti-glare task under-cabinet LED tracks, and a concealed utility zone.',
      overview: {
        spaceType: 'Modular Gourmet Kitchen & Breakfast Counter',
        palette: 'Matte Charcoal, Natural Teak, Quartzite White, Brushed Nickel',
        materials: 'Anti-fingerprint Matte Laminate, Solid Quartz, Blum Hardware, Fluted Oak',
        features: [
          'Monolithic stone island with integrated induction hub and breakfast bar',
          'Handleless push-to-open and J-profile overhead storage cabinets',
          'Concealed spice racks, corner carousels, and dual-bin waste sorting',
          'Recessed anti-glare task lighting calibrated for culinary precision'
        ]
      },
      gallery: [
        {
          url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
          caption: 'Gourmet island with monolithic quartzite and dark walnut reeded detailing.'
        },
        {
          url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85',
          caption: 'Minimalist open-plan kitchen with seamless integrated pantry storage.'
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
      description: 'Completed in Mathura-Vrindavan, this expansive living lounge brings traditional spiritual warmth into dialogue with sleek contemporary Italian furnishings. Features a fluted timber backdrop, custom plush grey sectional, and multi-scene mood lighting.',
      overview: {
        spaceType: 'Heritage Formal Salon (4,800 sq.ft Residence)',
        palette: 'Warm Terracotta, Sandstone Beige, Antique Brass, Muted Slate',
        materials: 'Jaisalmer Sandstone, Teak Wood, Pure Belgian Linen, Handcrafted Brass',
        features: [
          'Fluted timber feature backdrop with warm vertical mood wash illumination',
          'Custom extra-deep sectional sofa engineered for maximum family relaxation',
          'Hand-carved sandstone accents paying homage to local temple architecture',
          'Acoustic ceiling baffles and motorized sheer drapery for soft diffused sunlight'
        ]
      },
      gallery: [
        {
          url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1400&q=85',
          caption: 'The central salon blending handcrafted heritage timber with modern mood lighting.'
        },
        {
          url: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1400&q=85',
          caption: 'Intimate seating nook with textured plaster walls and organic ceramic styling.'
        }
      ]
    }
  ],

  // OUR WORK — SEPARATE collective portfolio gallery of overall body of work
  ourWork: [
    {
      id: 'work-1',
      title: 'Ashok Nagar 2BHK Turnkey Salon',
      category: 'Living Room',
      style: 'Contemporary Luxury',
      locationTag: 'Ashok Nagar, Prayagraj',
      instagramReelUrl: 'https://www.instagram.com/reel/DcBrn-7SUII/',
      imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape'
    },
    {
      id: 'work-2',
      title: "The High Court Advocate's Chamber",
      category: 'Commercial',
      style: 'Classic Neoclassical',
      locationTag: 'High Court Allahabad',
      instagramReelUrl: 'https://www.instagram.com/reel/DX12ST1SE_j/',
      imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape'
    },
    {
      id: 'work-3',
      title: 'Jhalwa 25-Day Turnkey Sanctuary',
      category: 'Master Bedroom',
      style: 'Scandinavian',
      locationTag: 'Jhalwa, Prayagraj',
      instagramReelUrl: 'https://www.instagram.com/reel/DdPOkKvyzBJ/',
      imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80',
      aspectRatio: 'portrait'
    },
    {
      id: 'work-4',
      title: 'Bespoke Pastel Mint Wardrobe Suite',
      category: 'Wardrobe',
      style: 'Modern Luxury',
      locationTag: 'Prayagraj Atelier',
      instagramReelUrl: 'https://www.instagram.com/reel/DgJi5w9sftX/',
      imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
      aspectRatio: 'portrait'
    },
    {
      id: 'work-5',
      title: 'Purpose-Driven Modular Kitchen',
      category: 'Kitchen',
      style: 'Minimalist',
      locationTag: 'Prayagraj Residence',
      instagramReelUrl: 'https://www.instagram.com/reel/DZcnsE1S8Z3/',
      imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape'
    },
    {
      id: 'work-6',
      title: 'Vrindavan Heritage Living Salon',
      category: 'Living Room',
      style: 'Modern Traditional',
      locationTag: 'Mathura & Vrindavan',
      instagramReelUrl: 'https://www.instagram.com/reel/DY9vxfuy8Gp/',
      imageUrl: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape'
    },
    {
      id: 'work-7',
      title: 'Fluted Timber Backlit Feature Wall',
      category: 'Living Room',
      style: 'Modern Luxury',
      locationTag: 'Prayagraj Estate',
      instagramReelUrl: 'https://www.instagram.com/reel/Df_98TxyjbB/',
      imageUrl: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=900&q=80',
      aspectRatio: 'portrait'
    },
    {
      id: 'work-8',
      title: 'Curated Illuminated Oval Vanity',
      category: 'Bathroom',
      style: 'Contemporary',
      locationTag: 'Allahabad Residence',
      instagramReelUrl: 'https://www.instagram.com/reel/DgQHMJgyEea/',
      imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80',
      aspectRatio: 'portrait'
    },
    {
      id: 'work-9',
      title: 'Calacatta Viola Monolithic Powder Suite',
      category: 'Bathroom',
      style: 'Contemporary Luxury',
      locationTag: 'Lucknow Residence',
      imageUrl: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80',
      aspectRatio: 'portrait'
    }
  ],

  // Instagram curated showcase links matching official reels
  instagramShowcase: [
    {
      id: 'ig-1',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
      postUrl: 'https://www.instagram.com/reel/DZcnsE1S8Z3/',
      caption: 'Every corner designed with purpose ✨ (Prayagraj 8874393902)'
    },
    {
      id: 'ig-2',
      imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80',
      postUrl: 'https://www.instagram.com/reel/DcBrn-7SUII/',
      caption: 'You won’t believe this is a 2BHK: high-end finishes & bespoke flow (Ashok Nagar)'
    },
    {
      id: 'ig-3',
      imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80',
      postUrl: 'https://www.instagram.com/reel/DX12ST1SE_j/',
      caption: 'The Art of Advocacy: Luxury chamber commanding respect (Allahabad High Court)'
    },
    {
      id: 'ig-4',
      imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=600&q=80',
      postUrl: 'https://www.instagram.com/reel/DdPOkKvyzBJ/',
      caption: 'Aesthetic bedroom designed and handed over in 25 days (Jhalwa, Prayagraj)'
    }
  ]
};
