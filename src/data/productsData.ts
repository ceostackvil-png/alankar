export type Variant = {
  name: string;
  slug: string;
  image?: string;
};

export type Subcategory = {
  name: string;
  slug: string;
  description?: string;
  heroImage?: string;
  variants?: Variant[];
};

export type Category = {
  name: string;
  slug: string;
  description?: string;
  heroImage?: string;
  subcategories: Subcategory[];
};

export const categories: Category[] = [
  {
    name: "Seating",
    slug: "seating",
    description: "Ergonomic chairs for every workspace need.",
    heroImage: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1200",
    subcategories: [
      { 
        name: "Mesh Office Chair", 
        slug: "mesh-office-chair",
        heroImage: "/images/Chair icons/High Back (M).jpg",
        variants: [
          { name: "High Back (M)", slug: "high-back-m", image: "/images/Chair icons/High Back (M).jpg" },
          { name: "Mid Back (M)", slug: "mid-back-m", image: "/images/Chair icons/Mid Back (M).jpg" },
          { name: "Low Back (M)", slug: "low-back-m", image: "/images/Chair icons/Low Back (M).jpg" },
          { name: "Visitor (M)", slug: "visitor-m", image: "/images/Chair icons/Visitor (M).jpg" },
        ]
      },
      { 
        name: "Leatherette Office Chair", 
        slug: "leatherette-office-chair",
        heroImage: "/images/Chairs/Mesh chair/l-h-1-1.jpg",
        variants: [
          { name: "High Back (L)", slug: "high-back-l", image: "/images/Chairs/Mesh chair/l-h-1-1.jpg" },
          { name: "Mid Back (L)", slug: "mid-back-l", image: "/images/Chairs/Mesh chair/l-m-1-1.jpg" },
          { name: "Low Back (L)", slug: "low-back-l", image: "/images/Chairs/Mesh chair/l-l-1.jpg" },
          { name: "Visitor (L)", slug: "visitor-l", image: "/images/Chairs/Mesh chair/l-v-1.jpg" },
        ]
      },
      { 
        name: "Fabric Office Chair", 
        slug: "fabric-office-chair",
        heroImage: "/images/Chairs/Mesh chair/f-h-1-1.png",
        variants: [
          { name: "High Back (F)", slug: "high-back-f", image: "/images/Chairs/Mesh chair/f-h-1-1.png" },
          { name: "Mid Back (F)", slug: "mid-back-f", image: "/images/Chairs/Mesh chair/f-m-1-1.jpg" },
          { name: "Low Back (F)", slug: "low-back-f", image: "/images/Chairs/Mesh chair/f-l-1.jpg" },
          { name: "Visitor (F)", slug: "visitor-f", image: "/images/Chairs/Mesh chair/f-v-1.jpg" },
        ]
      },
      { 
        name: "Recliner Chair", 
        slug: "recliner-chair",
        heroImage: "/images/Chairs/Mesh chair/r-1-1.jpg"
      },
      
      { 
        name: "Auditorium Chair", 
        slug: "auditorium-chair",
        heroImage: "/images/Chair icons/High Back (M).jpg",
        variants: [
          { name: "Push Back", slug: "push-back", image: "/images/Chair icons/High Back (M).jpg" },
          { name: "Recovery Cushion", slug: "recovery-cushion", image: "/images/Chair icons/Mid Back (M).jpg" },
          { name: "Reclining", slug: "reclining", image: "/images/Chair icons/Low Back (M).jpg" },
        ]
      },
      { 
        name: "Lounge Chair", 
        slug: "lounge-chair",
        heroImage: "/images/Chairs/Mesh chair/l-1-1.jpg"
      },
    ],
  },
  {
    name: "Sofa/ Lounger",
    slug: "sofa-lounger",
    description: "Comfortable sofas, loungers and visitor benches.",
    heroImage: "/images/sofa & lounger/so-s-1.jpg",
    subcategories: [
      { 
        name: "Sofa", 
        slug: "sofa",
        heroImage: "/images/sofa & lounger/so-s-1.jpg"
      },
      { 
        name: "Visitor Bench", 
        slug: "visitor-bench",
        heroImage: "/images/Sofa and lounger icons/visitor bench/single.webp",
        variants: [
          { name: "Single Seater (V)", slug: "single-seater-v", image: "/images/Sofa and lounger icons/visitor bench/single.webp" },
          { name: "Double Seater (V)", slug: "double-seater-v", image: "/images/Sofa and lounger icons/visitor bench/double.webp" },
          { name: "Triple Seater (V)", slug: "triple-seater-v", image: "/images/Sofa and lounger icons/visitor bench/triple.webp" },
          { name: "Four Seater (V)", slug: "four-seater-v", image: "/images/Sofa and lounger icons/visitor bench/four.png" },
        ]
      },
      { 
        name: "Recliner Sofa", 
        slug: "recliner-sofa",
        heroImage: "/images/sofa & lounger/so-s-1.jpg"
      },
      { 
        name: "Lounger", 
        slug: "lounger",
        heroImage: "/images/sofa & lounger/so-s-1.jpg"
      },
      { 
        name: "Pouffe", 
        slug: "pouffe",
        heroImage: "/images/sofa & lounger/so-s-1.jpg"
      },
    ],
  },
  {
    name: "Table",
    slug: "table",
    description: "Tables for cabins, meetings, receptions and more.",
    heroImage: "/images/Tables/c-e-1-1.jpg",
    subcategories: [
      { 
        name: "Cabin Table", 
        slug: "cabin-table",
        heroImage: "/images/Tables/c-e-1-1.jpg",
        variants: [
          { name: "Executive", slug: "executive", image: "/images/Tables/c-e-1-1.jpg" },
          { name: "Office", slug: "office", image: "/images/Tables/c-o-1-1.jpg" },
          { name: "Desk", slug: "desk", image: "/images/Tables/c-d-1.jpg" },
        ]
      },
      { 
        name: "Workstation", 
        slug: "workstation",
        heroImage: "/images/Tables/c-o-1-1.jpg"
      },
      { 
        name: "Meeting Table", 
        slug: "meeting-table",
        heroImage: "/images/Tables/m-c-1.jpg",
        variants: [
          { name: "Conference", slug: "conference", image: "/images/Tables/m-c-1.jpg" },
          { name: "Dining", slug: "dining", image: "/images/Tables/m-d-1.jpg" },
        ]
      },
      { 
        name: "Reception Table", 
        slug: "reception-table",
        heroImage: "/images/Tables/r-1.jpg"
      },
      { 
        name: "Cafe Dining Table", 
        slug: "cafe-dining-table",
        heroImage: "/images/Table icons/cafe dining table/round.webp",
        variants: [
          { name: "Round Table", slug: "round-table", image: "/images/Table icons/cafe dining table/round.webp" },
          { name: "Square Table", slug: "square-table", image: "/images/Table icons/cafe dining table/square.webp" },
          { name: "Rectangle Table", slug: "rectangle-table", image: "/images/Table icons/cafe dining table/rectangle.webp" },
        ]
      },
      { 
        name: "Center Table", 
        slug: "center-table",
        heroImage: "/images/Table icons/center table/marble or tile.webp",
        variants: [
          { name: "Marble/Tile Top", slug: "marble-tile-top", image: "/images/Table icons/center table/marble or tile.webp" },
          { name: "Wood Top", slug: "wood-top", image: "/images/Table icons/center table/woodtop.webp" },
          { name: "Glass Top", slug: "glass-top", image: "/images/Table icons/center table/glass.webp" },
        ]
      },
      { 
        name: "Corner Table", 
        slug: "corner-table",
        heroImage: "/images/Table icons/corner table/marble or tile.webp",
        variants: [
          { name: "Marble/Tile Top", slug: "marble-tile-top", image: "/images/Table icons/corner table/marble or tile.webp" },
          { name: "Wood Top", slug: "wood-top", image: "/images/Table icons/corner table/woodtop.webp" },
          { name: "Glass Top", slug: "glass-top", image: "/images/Table icons/corner table/glasstop.webp" },
        ]
      },
    ],
  },
  {
    name: "Storage",
    slug: "storage",
    description: "Durable storage solutions for office and institutional needs.",
    heroImage: "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=1200",
    subcategories: [
      { 
        name: "Metal Storage", 
        slug: "metal-storage",
        heroImage: "/images/Storage icons/metal/pedestal.webp",
        variants: [
          { name: "Pedestal (M)", slug: "pedestal-m", image: "/images/Storage icons/metal/pedestal.webp" },
          { name: "Tall Cabinet", slug: "tall-cabinet", image: "/images/Storage icons/metal/tall cabinates.webp" },
          { name: "Short Cabinet", slug: "short-cabinet", image: "/images/Storage icons/metal/shortcabinates.webp" },
          { name: "Filing Cabinet", slug: "filing-cabinet", image: "/images/Storage icons/metal/filing.webp"},
          { name: "Open Rack", slug: "open-rack", image: "/images/Storage icons/metal/open rack.webp" },
          { name: "Overhead Cabinet", slug: "overhead-cabinet", image: "/images/Storage icons/metal/over head.webp" },
          { name: "Shoe Rack", slug: "shoe-rack", image: "/images/Storage icons/metal/shoe.webp" },
        ]
      },
      { 
        name: "Wood Storage", 
        slug: "wood-storage",
        heroImage: "/images/Storage icons/wood/pedestal.webp",
        variants: [
          { name: "Pedestal (W)", slug: "pedestal-w", image: "/images/Storage icons/wood/pedestal.webp" },
          { name: "Tall Cabinets (W)", slug: "tall-cabinets-w", image: "/images/Storage icons/wood/tallcabinates.webp" },
          { name: "Short Cabinets (W)", slug: "short-cabinets-w", image: "/images/Storage icons/wood/short abinates.webp" },
          { name: "Locker (W)", slug: "locker-w", image: "/images/Storage icons/wood/locker.webp" },
          { name: "Wall Cabinets", slug: "wall-cabinets", image: "/images/Storage icons/wood/wall.webp" },
        ]
      },
      { 
        name: "Compactor Storage", 
        slug: "compactor-storage",
        heroImage: "/images/Storage icons/compactor/four.webp"
      },
      { 
        name: "Almirah", 
        slug: "almirah",
        heroImage: "/images/Storage icons/almirah/double door.webp",
        variants: [
          { name: "Dressing Table", slug: "dressing-table", image: "/images/Storage icons/almirah/dressing table.png" },
          { name: "Double Door", slug: "double-door", image: "/images/Storage icons/almirah/double door.webp" },
          { name: "Triple Door", slug: "triple-door", image: "/images/Storage icons/almirah/tripledoor.webp" },
          { name: "Four Door", slug: "four-door", image: "/images/Storage icons/almirah/four door.webp" },
        ]
      },
      { 
        name: "Supermarket Rack", 
        slug: "supermarket-rack",
        heroImage: "/images/supermarket/ASSM01-1.png"
      },
    ],
  },
  {
    name: "Institutional",
    slug: "institutional",
    description: "Ergonomic and durable furniture for education and institutions.",
    heroImage: "/images/Institutional icons/student desk/single seat desk.png",
    subcategories: [
      { name: "Training Chair", slug: "training-chair", heroImage: "/images/training chairs/ASTC01.jpg" },
      { 
        name: "Student Desk", 
        slug: "student-desk",
        heroImage: "/images/Institutional icons/student desk/single seat desk.png",
        variants: [
          { name: "Foldable", slug: "foldable", image: "/images/Institutional icons/student desk/foldable.webp" },
          { name: "Single Seat Desk", slug: "single-seat-desk", image: "/images/Institutional icons/student desk/single seat desk.png" },
          { name: "Double Seat Desk", slug: "double-seat-desk", image: "/images/Institutional icons/student desk/double seat.webp" },
        ]
      },
      { name: "Library Rack", slug: "library-rack", heroImage: "/images/institutional/li-1.jpg" },
      { 
        name: "Lab Table", 
        slug: "lab-table",
        heroImage: "/images/Institutional icons/lab table/singe side.webp",
        variants: [
          { name: "Single Side Seating", slug: "single-side-seating", image: "/images/Institutional icons/lab table/singe side.webp" },
          { name: "Double Side Seating", slug: "double-side-seating", image: "/images/Institutional icons/lab table/double side.webp" },
          { name: "With Shelf & Sink", slug: "with-shelf-sink", image: "/images/Institutional icons/lab table/with shelf and sink.webp" },
        ]
      },
      { 
        name: "Hostel Furniture", 
        slug: "hostel-furniture",
        heroImage: "/images/Institutional icons/hostel furniture/sngle bed.webp",
        variants: [
          { name: "Single Bed", slug: "single-bed", image: "/images/Institutional icons/hostel furniture/sngle bed.webp" },
          { name: "Bunk Bed", slug: "bunk-bed", image: "/images/Institutional icons/hostel furniture/bunk bed.png" },
          { name: "Double Bed", slug: "double-bed", image: "/images/Institutional icons/hostel furniture/double bed.webp" },
          { name: "Study Table", slug: "study-table", image: "/images/Institutional icons/hostel furniture/study table.webp" },
        ]
      },
      { 
        name: "Kindergarten Furniture", 
        slug: "kindergarten-furniture",
        heroImage: "/images/Institutional icons/kindergarten/kids chair.webp",
        variants: [
          { name: "Kids chair", slug: "kids-chair", image: "/images/Institutional icons/kindergarten/kids chair.webp" },
          { name: "Kids table", slug: "kids-table", image: "/images/Institutional icons/kindergarten/kids table.webp" },
        ]
      },
      { name: "Sliding Board", slug: "sliding-board", heroImage: "/images/Sliding Board/ASSL01.jpg" },
    ],
  },
  {
    name: "Healthcare",
    slug: "healthcare",
    description: "Furniture for hospitals and healthcare facilities.",
    heroImage: "https://images.pexels.com/photos/1957478/pexels-photo-1957478.jpeg?auto=compress&cs=tinysrgb&w=1200",
    subcategories: [
      { 
        name: "Hospital Bed", 
        slug: "hospital-bed",
        heroImage: "/images/Healthcare icons/Hospital beds/icu bed.webp",
        variants: [
          { name: "ICU Bed", slug: "icu-bed", image: "/images/Healthcare icons/Hospital beds/icu bed.webp" },
          { name: "Medical Bed", slug: "medical-bed", image: "/images/Healthcare icons/Hospital beds/medical bed.webp" },
          { name: "Manual Fowler", slug: "manual-fowler", image: "/images/Healthcare icons/Hospital beds/manual fowler.webp" },
          { name: "Pediatric Bed", slug: "pediatric-bed", image: "/images/Healthcare icons/Hospital beds/pediatric.webp" },
          { name: "Basic Bed", slug: "basic-bed", image: "/images/Healthcare icons/Hospital beds/basic.webp" },
          { name: "Examination Table", slug: "examination-table", image: "/images/Healthcare icons/Hospital beds/examination couch.webp" },
          { name: "Gynae Examination", slug: "gynae-examination", image: "/images/Healthcare icons/Hospital beds/gynae.webp" },
          { name: "Labor Table", slug: "labor-table", image: "/images/Healthcare icons/Hospital beds/labor.webp" },
        ]
      },
      { 
        name: "Ward Utility", 
        slug: "ward-utility",
        heroImage: "/images/Healthcare icons/ward/overbed.webp",
        variants: [
          { name: "Overbed Table", slug: "overbed-table", image: "/images/Healthcare icons/ward/overbed.webp" },
          { name: "Bedside Locker", slug: "bedside-locker", image: "/images/Healthcare/wa-bl-3.jpg" },
          { name: "Blood Donation", slug: "blood-donation", image: "/images/Healthcare icons/ward/blood donation chair.webp" },
          { name: "Doctor Stool", slug: "doctor-stool", image: "/images/Healthcare icons/ward/doctor stool.webp" },
          { name: "Foot Step", slug: "foot-step", image: "/images/Healthcare icons/ward/foot steps.webp" },
          { name: "Basin", slug: "basin", image: "/images/Healthcare icons/ward/basin.webp" },
          { name: "Saline Stand", slug: "saline-stand", image: "/images/Healthcare icons/ward/saline stand.webp" },
          { name: "Fold Screen", slug: "fold-screen", image: "/images/Healthcare icons/ward/fold screen.png" },
        ]
      },
      { 
        name: "Equipment Trolley/ Cart", 
        slug: "equipment-trolley-cart",
        heroImage: "/images/Healthcare icons/Equipment Trolley Cart/carts.webp",
        variants: [
          { name: "Carts", slug: "carts", image: "/images/Healthcare icons/Equipment Trolley Cart/carts.webp" },
          { name: "Machine Trolley", slug: "machine-trolley", image: "/images/Healthcare icons/Equipment Trolley Cart/machine trolley.webp" },
          { name: "Monitor Trolley", slug: "monitor-trolley", image: "/images/Healthcare icons/Equipment Trolley Cart/monitor trolley.webp" },
          { name: "Dressing Trolley", slug: "dressing-trolley", image: "/images/Healthcare icons/Equipment Trolley Cart/dressing trolley.webp" },
          { name: "Bin", slug: "bin", image: "/images/Healthcare icons/Equipment Trolley Cart/bin.webp" },
        ]
      },
      { 
        name: "Wheel chair/ Stretcher", 
        slug: "wheel-chair-stretcher",
        heroImage: "/images/Healthcare icons/wheel chairs and stretchers/wheel chair.webp",
        variants: [
          { name: "Wheel Chair", slug: "wheel-chair", image: "/images/Healthcare icons/wheel chairs and stretchers/wheel chair.webp" },
          { name: "Stretcher", slug: "stretcher", image: "/images/Healthcare icons/wheel chairs and stretchers/stretcher.webp" },
        ]
      },
    ],
  },
];

export const slugify = (text: string | undefined): string => {
  if (!text) return "";
  return text
    .toLowerCase()
    .replace(/\//g, " ")
    .replace(/[^a-z0-9\s-/]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/\/\-\//g, "/");
};


