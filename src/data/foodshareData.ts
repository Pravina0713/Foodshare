export interface PdfImageAsset {
  id: string;
  slideNumber: number;
  src: string;
  title: string;
  caption: string;
  section: string;
  category: 'ecosystem' | 'journeys' | 'disaster' | 'product';
}

export interface DistrictBatch {
  id: string;
  donorName: string;
  shelterName: string;
  mealType: string;
  portions: number;
  freshness: string;
  status: 'Available' | 'Requested' | 'En Route';
}

export interface DistrictData {
  id: string;
  name: string;
  region: 'North' | 'West' | 'Central' | 'South';
  mapX: number;
  mapY: number;
  labelDx?: number;
  labelDy?: number;
  activeDonors: number;
  sheltersServed: number;
  activeVolunteers: number;
  mealsSavedToday: number;
  alertLevel: 'Normal' | 'High Demand' | 'Flood Relief';
  leadPhoto: PdfImageAsset;
  batches: DistrictBatch[];
}

export interface RoleJourney {
  id: 'donor' | 'receiver' | 'volunteer';
  label: string;
  audience: string;
  summary: string;
  image: PdfImageAsset;
  steps: {
    step: string;
    title: string;
    detail: string;
  }[];
  safeguards: string[];
}

export const PDF_IMAGES: PdfImageAsset[] = [
  {
    id: 'page04',
    slideNumber: 4,
    src: '/assets/pdf_images/page04_problem_chef.jpg',
    title: 'Surplus Food Preparation',
    caption: 'Hotels, colleges, and restaurants often end service with fresh, edible meals that need rapid redistribution.',
    section: 'Surplus Kitchens',
    category: 'ecosystem',
  },
  {
    id: 'page05',
    slideNumber: 5,
    src: '/assets/pdf_images/page05_solution_child.jpg',
    title: 'Connecting Meals to Communities',
    caption: 'Direct meal handoff connecting surplus kitchen batches to orphanages and community shelters.',
    section: 'Community Reach',
    category: 'ecosystem',
  },
  {
    id: 'page06',
    slideNumber: 6,
    src: '/assets/pdf_images/page06_benefits_flood_rescue.jpg',
    title: 'Disaster & Flood Response',
    caption: 'Faster alerts and emergency supply routing during floods when families lose access to food and clean water.',
    section: 'Flood Relief',
    category: 'disaster',
  },
  {
    id: 'page07',
    slideNumber: 7,
    src: '/assets/pdf_images/page07_workflow_volunteer_handoff.jpg',
    title: 'Four-Step Handoff in Action',
    caption: 'Volunteers collect verified food packages from donors and deliver them directly to neighborhood recipients.',
    section: 'Field Handoff',
    category: 'ecosystem',
  },
  {
    id: 'page08',
    slideNumber: 8,
    src: '/assets/pdf_images/page08_features_mobile_map.jpg',
    title: 'Live Food Map Interface',
    caption: 'Geolocated surplus food pins paired with meal photos, freshness metadata, and instant volunteer routing.',
    section: 'Live Mapping',
    category: 'product',
  },
  {
    id: 'page09',
    slideNumber: 9,
    src: '/assets/pdf_images/page09_modules_tablet_ops.jpg',
    title: 'Donor & Operations Dashboard',
    caption: 'Kitchen managers track active food posts, pickup windows, and real-time volunteer arrivals from one screen.',
    section: 'Operations Console',
    category: 'product',
  },
  {
    id: 'page10',
    slideNumber: 10,
    src: '/assets/pdf_images/page10_donor_school_meals.jpg',
    title: 'Campus & Shelter Meal Impact',
    caption: 'Structured portions from institutional kitchens serving regular, warm meals to local students and shelters.',
    section: 'Donor Impact',
    category: 'journeys',
  },
  {
    id: 'page11',
    slideNumber: 11,
    src: '/assets/pdf_images/page11_receiver_delivery_rider.jpg',
    title: 'Rapid Last-Mile Dispatch',
    caption: 'Verified two-wheeler delivery partners receive turn-by-turn dispatch notifications for time-sensitive meals.',
    section: 'Last-Mile Rider',
    category: 'journeys',
  },
  {
    id: 'page12',
    slideNumber: 12,
    src: '/assets/pdf_images/page12_volunteer_water_relief.jpg',
    title: 'Clean Water & Field Relief',
    caption: 'Volunteers distributing bottled drinking water and emergency essentials in flood-affected neighborhoods.',
    section: 'Water & Relief',
    category: 'journeys',
  },
  {
    id: 'page13',
    slideNumber: 13,
    src: '/assets/pdf_images/page13_disaster_relief_supplies.jpg',
    title: 'Emergency Supply Staging',
    caption: 'Coordinated staging of dry rations, blankets, clothing, and drinking water during natural disasters.',
    section: 'Supply Staging',
    category: 'disaster',
  },
  {
    id: 'page14',
    slideNumber: 14,
    src: '/assets/pdf_images/page14_community_kitchen_prep.jpg',
    title: 'Hygienic Community Kitchens',
    caption: 'Food safety protocols enforced at prep stations with gloved handling, sealed trays, and timestamped batches.',
    section: 'Hygiene Protocol',
    category: 'disaster',
  },
  {
    id: 'page15',
    slideNumber: 15,
    src: '/assets/pdf_images/page15_safety_laptop_analytics.jpg',
    title: 'Safety Verification & Analytics',
    caption: 'End-to-end audit trails combining photo proof, preparation timestamps, user verification, and post-delivery ratings.',
    section: 'Trust Analytics',
    category: 'product',
  },
  {
    id: 'page16',
    slideNumber: 16,
    src: '/assets/pdf_images/page16_tech_parcel_handoff.jpg',
    title: 'Verified Donor-to-Partner Pickup',
    caption: 'Seamless physical handoff backed by cloud status sync, push notifications, and live pickup confirmation.',
    section: 'Verified Pickup',
    category: 'product',
  },
  {
    id: 'page17',
    slideNumber: 17,
    src: '/assets/pdf_images/page17_volunteers_green_campus.jpg',
    title: 'Sustainable Urban Communities',
    caption: 'Aligned with UN SDG 11 (Sustainable Cities and Communities) to create cleaner, safer, resilient neighborhoods.',
    section: 'Urban Sustainability',
    category: 'ecosystem',
  },
  {
    id: 'page18',
    slideNumber: 18,
    src: '/assets/pdf_images/page18_impact_warehouse_team.jpg',
    title: 'Coordinated Relief Logistics',
    caption: 'Volunteer teams sorting and packing food and essential supplies while earning incentives, certificates, and badges.',
    section: 'Relief Logistics',
    category: 'disaster',
  },
  {
    id: 'page19',
    slideNumber: 19,
    src: '/assets/pdf_images/page19_future_meal_tray.jpg',
    title: 'Scaled Zero-Waste Meal Reach',
    caption: 'Expanding with AI demand prediction, multi-language accessibility, city partnerships, and carbon savings tracking.',
    section: 'Future Reach',
    category: 'product',
  },
];

export const IMAGE_BY_ID = Object.fromEntries(PDF_IMAGES.map((img) => [img.id, img])) as Record<
  string,
  PdfImageAsset
>;

function makeDistrict(
  id: string,
  name: string,
  region: DistrictData['region'],
  mapX: number,
  mapY: number,
  alertLevel: DistrictData['alertLevel'],
  donors: number,
  shelters: number,
  volunteers: number,
  meals: number,
  photo: PdfImageAsset,
  donorName: string,
  shelterName: string,
  mealType: string,
  portions: number,
  status: DistrictBatch['status'] = 'Available',
): DistrictData {
  return {
    id,
    name,
    region,
    mapX,
    mapY,
    activeDonors: donors,
    sheltersServed: shelters,
    activeVolunteers: volunteers,
    mealsSavedToday: meals,
    alertLevel,
    leadPhoto: photo,
    batches: [
      {
        id: `${id}-b1`,
        donorName,
        shelterName,
        mealType,
        portions,
        freshness: alertLevel === 'Flood Relief' ? '4 hrs safe' : '2.5 hrs safe',
        status,
      },
    ],
  };
}

export const DISTRICTS_DATA: DistrictData[] = [
  // NORTH REGION (11 districts)
  makeDistrict('thiruvallur', 'Thiruvallur', 'North', 430, 56, 'High Demand', 20, 11, 30, 620, IMAGE_BY_ID.page04, 'Ambattur Industrial Canteen', 'Avadi Children Shelter', 'Steamed Rice & Vegetable Curry', 85),
  makeDistrict('chennai', 'Chennai', 'North', 466, 78, 'Flood Relief', 48, 22, 74, 1580, IMAGE_BY_ID.page06, 'Guindy Tech Park Kitchen', 'Adyar Hope Orphanage', 'Hot Meals & Drinking Water Packs', 140),
  makeDistrict('chengalpattu', 'Chengalpattu', 'North', 442, 116, 'Flood Relief', 26, 14, 41, 890, IMAGE_BY_ID.page12, 'OMR Campus Mess', 'Tambaram Relief Camp', 'Water Bottles & Packed Meals', 110),
  makeDistrict('kanchipuram', 'Kanchipuram', 'North', 392, 108, 'High Demand', 19, 11, 28, 610, IMAGE_BY_ID.page07, 'Sriperumbudur Dining Hub', 'Kanchi Elders Home', 'Millet Meals & Sambar Trays', 75),
  makeDistrict('ranipet', 'Ranipet', 'North', 346, 88, 'Normal', 14, 8, 21, 430, IMAGE_BY_ID.page16, 'SIPCOT Partner Kitchen', 'Arcot Community Care', 'Sealed Chapati & Dal Boxes', 60),
  makeDistrict('vellore', 'Vellore', 'North', 298, 86, 'Normal', 24, 13, 34, 720, IMAGE_BY_ID.page10, 'Katpadi Hostel Dining', 'Vellore Shelter Home', 'Vegetable Pulao & Curd', 95, 'Requested'),
  makeDistrict('tirupattur', 'Tirupattur', 'North', 246, 106, 'Normal', 11, 6, 17, 340, IMAGE_BY_ID.page05, 'Vaniyambadi Catering', 'Jolarpet Care Home', 'Packed Rice & Curry Bowls', 50),
  makeDistrict('tiruvannamalai', 'Tiruvannamalai', 'North', 332, 148, 'High Demand', 18, 10, 26, 560, IMAGE_BY_ID.page14, 'Temple Town Annadanam Hub', 'Polur Community Shelter', 'Warm Sambar Rice & Water', 90),
  makeDistrict('villupuram', 'Villupuram', 'North', 382, 178, 'Normal', 17, 9, 25, 520, IMAGE_BY_ID.page09, 'Highway Convention Hall', 'Tindivanam Orphanage', 'Packed Tiffin & Fruit', 70),
  makeDistrict('kallakurichi', 'Kallakurichi', 'North', 316, 198, 'Normal', 12, 7, 18, 360, IMAGE_BY_ID.page17, 'Chinnasalem College Mess', 'Sankarapuram Care Home', 'Hot Meals & Dal Boxes', 55),
  makeDistrict('cuddalore', 'Cuddalore', 'North', 418, 212, 'Flood Relief', 23, 13, 37, 790, IMAGE_BY_ID.page13, 'Neyveli Township Kitchen', 'Cuddalore Coastal Camp', 'Dry Rations, Blankets & Water', 130),

  // WEST REGION (8 districts)
  makeDistrict('krishnagiri', 'Krishnagiri', 'West', 196, 114, 'Normal', 16, 9, 24, 480, IMAGE_BY_ID.page04, 'Hosur Tech Park Mess', 'Krishnagiri Town Shelter', 'Sealed Chapati & Rice Meals', 80),
  makeDistrict('dharmapuri', 'Dharmapuri', 'West', 194, 158, 'Normal', 13, 7, 19, 390, IMAGE_BY_ID.page10, 'Palacode College Dining', 'Pennagaram Children Home', 'Nutritious Millet & Curry', 60),
  makeDistrict('salem', 'Salem', 'West', 234, 204, 'Normal', 25, 12, 33, 710, IMAGE_BY_ID.page15, 'Fairlands Banquet Hall', 'Hasthampatti Shelter', 'Packed Tiffin & Meals', 85),
  makeDistrict('namakkal', 'Namakkal', 'West', 228, 248, 'Normal', 15, 8, 22, 460, IMAGE_BY_ID.page16, 'Tiruchengode Campus Mess', 'Rasipuram Care Home', 'Warm Rice & Sambar Packs', 65),
  makeDistrict('erode', 'Erode', 'West', 176, 236, 'Normal', 18, 10, 26, 540, IMAGE_BY_ID.page14, 'Perundurai College Dining', 'Erode Town Shelter', 'Lemon Rice & Dal Meals', 75),
  makeDistrict('nilgiris', 'Nilgiris', 'West', 84, 222, 'High Demand', 12, 7, 18, 350, IMAGE_BY_ID.page13, 'Ooty Heritage Kitchen', 'Coonoor Hill Shelter', 'Hot Meals & Warm Blankets', 60),
  makeDistrict('coimbatore', 'Coimbatore', 'West', 118, 274, 'Normal', 38, 18, 56, 1260, IMAGE_BY_ID.page08, 'RS Puram Catering Hub', 'Peelamedu Community Care', 'Sealed South Indian Meals', 120),
  makeDistrict('tiruppur', 'Tiruppur', 'West', 168, 278, 'Normal', 22, 11, 31, 670, IMAGE_BY_ID.page11, 'Avinashi Apparel Canteen', 'Palladam Night Shelter', 'Chapati & Vegetable Kurma', 90, 'En Route'),

  // CENTRAL REGION (9 districts)
  makeDistrict('perambalur', 'Perambalur', 'Central', 306, 242, 'Normal', 10, 6, 15, 310, IMAGE_BY_ID.page05, 'Veppanthattai Kitchen', 'Perambalur Care Center', 'Packed Rice & Sambar', 45),
  makeDistrict('ariyalur', 'Ariyalur', 'Central', 352, 246, 'Normal', 11, 6, 16, 330, IMAGE_BY_ID.page07, 'Jayankondam Hostel', 'Ariyalur Elders Shelter', 'Steamed Rice & Curry', 50),
  makeDistrict('mayiladuthurai', 'Mayiladuthurai', 'Central', 420, 256, 'Flood Relief', 14, 8, 23, 470, IMAGE_BY_ID.page12, 'Sirkazhi Relief Kitchen', 'Coastal Flood Shelter', 'Water Packs & Dry Rations', 95),
  makeDistrict('karur', 'Karur', 'Central', 228, 294, 'Normal', 15, 8, 21, 440, IMAGE_BY_ID.page04, 'Kulithalai Dining Hall', 'Karur Town Orphanage', 'Sealed Vegetarian Meals', 65),
  makeDistrict('tiruchirappalli', 'Tiruchirappalli', 'Central', 286, 286, 'High Demand', 28, 15, 42, 920, IMAGE_BY_ID.page09, 'Thillai Nagar Convention', 'Srirangam Destitute Home', 'Warm Sambar Rice & Sweet', 105, 'Requested'),
  makeDistrict('thanjavur', 'Thanjavur', 'Central', 356, 298, 'Flood Relief', 21, 11, 32, 690, IMAGE_BY_ID.page18, 'Delta Community Kitchen', 'Kumbakonam Flood Camp', 'Drinking Water & Ration Kits', 135),
  makeDistrict('tiruvarur', 'Tiruvarur', 'Central', 402, 306, 'Flood Relief', 13, 8, 22, 460, IMAGE_BY_ID.page06, 'Mannargudi Relief Hub', 'Tiruvarur Shelter Camp', 'Water, Clothes & Warm Food', 90),
  makeDistrict('nagapattinam', 'Nagapattinam', 'Central', 436, 308, 'Flood Relief', 15, 9, 25, 510, IMAGE_BY_ID.page13, 'Velankanni Aid Kitchen', 'Nagapattinam Coastal Camp', 'Emergency Kits & Drinking Water', 115),
  makeDistrict('pudukkottai', 'Pudukkottai', 'Central', 316, 338, 'Normal', 14, 8, 20, 410, IMAGE_BY_ID.page19, 'Alangudi Campus Mess', 'Pudukkottai Care Home', 'Packed Rice & Vegetable Bowls', 60),

  // SOUTH REGION (10 districts)
  makeDistrict('dindigul', 'Dindigul', 'South', 202, 336, 'Normal', 19, 10, 27, 580, IMAGE_BY_ID.page10, 'Palani Institutional Mess', 'Dindigul Children Home', 'Hot Meals & Fruit Packs', 80),
  makeDistrict('theni', 'Theni', 'South', 144, 374, 'Normal', 13, 7, 19, 380, IMAGE_BY_ID.page17, 'Periyakulam Farm Kitchen', 'Bodi Community Shelter', 'Fresh Packed Rice Meals', 55),
  makeDistrict('madurai', 'Madurai', 'South', 238, 384, 'Normal', 32, 16, 48, 1040, IMAGE_BY_ID.page05, 'KK Nagar Hotel Plaza', 'Anna Nagar Children Home', 'Idli, Pongal & Sambar Packs', 115),
  makeDistrict('sivaganga', 'Sivaganga', 'South', 298, 382, 'Normal', 13, 7, 19, 370, IMAGE_BY_ID.page16, 'Karaikudi College Mess', 'Sivaganga Shelter Home', 'Sealed Meals & Curd Rice', 60),
  makeDistrict('ramanathapuram', 'Ramanathapuram', 'South', 342, 424, 'High Demand', 15, 9, 24, 490, IMAGE_BY_ID.page12, 'Rameswaram Coastal Hub', 'Paramakudi Relief Camp', 'Drinking Water & Meal Trays', 85),
  makeDistrict('virudhunagar', 'Virudhunagar', 'South', 216, 426, 'Normal', 16, 9, 23, 470, IMAGE_BY_ID.page14, 'Sivakasi Industrial Mess', 'Rajapalayam Care Home', 'Packed Lunch & Water', 70),
  makeDistrict('thoothukudi', 'Thoothukudi', 'South', 256, 472, 'Flood Relief', 22, 13, 35, 760, IMAGE_BY_ID.page06, 'Harbor Community Kitchen', 'Thoothukudi Flood Camp', 'Water Bottles, Clothes & Food', 125),
  makeDistrict('tenkasi', 'Tenkasi', 'South', 148, 464, 'Normal', 12, 7, 18, 350, IMAGE_BY_ID.page11, 'Courtallam Resort Kitchen', 'Sankarankoil Shelter', 'Hot Rice & Vegetable Packs', 55),
  makeDistrict('tirunelveli', 'Tirunelveli', 'South', 194, 488, 'Flood Relief', 19, 11, 30, 640, IMAGE_BY_ID.page13, 'Palayamkottai Relief Hub', 'Thamirabarani Shelter Camp', 'Water, Blankets & Meals', 110),
  makeDistrict('kanyakumari', 'Kanyakumari', 'South', 164, 542, 'Normal', 15, 8, 22, 450, IMAGE_BY_ID.page19, 'Nagercoil Coastal Kitchen', 'Cape Community Home', 'Packed Rice & Vegetable Curry', 65),
];

export const ROLE_JOURNEYS: RoleJourney[] = [
  {
    id: 'donor',
    label: 'Donor Journey',
    audience: 'Hotels, colleges, and restaurants',
    summary: 'Post surplus edible meals in under 45 seconds with mandatory freshness timestamps and pickup windows.',
    image: IMAGE_BY_ID.page10,
    steps: [
      {
        step: '01',
        title: 'Post',
        detail: 'Add food type, portion quantity, prepared time, photo proof, and pickup window.',
      },
      {
        step: '02',
        title: 'Confirm',
        detail: 'Review and accept a nearby verified shelter request and matched volunteer.',
      },
      {
        step: '03',
        title: 'Track',
        detail: 'Monitor live pickup arrival, handoff verification, and final delivery status.',
      },
    ],
    safeguards: [
      'Fast 3-field posting flow lets kitchen staff list surplus food right at closing hours.',
      'Mandatory expiry window and photo attachment verify food safety before listing goes live.',
    ],
  },
  {
    id: 'receiver',
    label: 'Receiver Journey',
    audience: 'Orphanages, shelters, and relief camps',
    summary: 'Browse real-time surplus listings nearby on the district map and request exact meal counts.',
    image: IMAGE_BY_ID.page11,
    steps: [
      {
        step: '01',
        title: 'Browse',
        detail: 'See available verified food batches nearby on the live map with expiry countdowns.',
      },
      {
        step: '02',
        title: 'Request',
        detail: 'Send a single-tap request specifying the exact number of portions needed.',
      },
      {
        step: '03',
        title: 'Receive',
        detail: 'Get instant push and SMS alerts when the volunteer is en route and upon arrival.',
      },
    ],
    safeguards: [
      'SMS fallback notifications ensure low-connectivity shelters never miss urgent meal allocations.',
      'Clear distance and freshness indicators build immediate confidence for shelter caretakers.',
    ],
  },
  {
    id: 'volunteer',
    label: 'Volunteer Journey',
    audience: 'Local delivery partners and community responders',
    summary: 'Accept nearby rescue routes, verify hygienic pickup, complete delivery, and earn incentives & badges.',
    image: IMAGE_BY_ID.page12,
    steps: [
      {
        step: '01',
        title: 'Accept',
        detail: 'Choose an active pickup-to-shelter route close to your current location.',
      },
      {
        step: '02',
        title: 'Collect',
        detail: 'Verify food batch freshness and collect the sealed parcel from the donor.',
      },
      {
        step: '03',
        title: 'Deliver',
        detail: 'Complete drop-off with recipient confirmation to earn points, allowance, and badges.',
      },
    ],
    safeguards: [
      'Nearest-volunteer matching keeps transit times short so hot meals stay safe and edible.',
      'Per-delivery CSR/NGO incentives, recharge points, and coordinator growth paths sustain participation.',
    ],
  },
];

export const FOUR_STEPS = [
  {
    number: '01',
    title: 'Post',
    description: 'Donor lists food type, prepared timestamp, photo, and pickup window.',
  },
  {
    number: '02',
    title: 'Request',
    description: 'Nearby verified orphanage or shelter sends a portion request.',
  },
  {
    number: '03',
    title: 'Collect',
    description: 'Nearest matched volunteer picks up the sealed meal batch.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Meal reaches people in need with ratings and impact logged.',
  },
];

export const APP_MODULES = [
  { name: 'Donor Dashboard', summary: 'Create listings, manage pickup windows, and monitor delivery status.' },
  { name: 'Receiver Requests', summary: 'Filter nearby food availability and submit exact meal count requests.' },
  { name: 'Volunteer Tasks', summary: 'Accept nearby routes, view turn-by-turn directions, and confirm drop-offs.' },
  { name: 'All-District Live Map', summary: '38-district spatial view connecting surplus kitchens, shelters, and active riders.' },
  { name: 'Emergency Alerts', summary: 'Flood and disaster warnings with priority routing for critical districts.' },
  { name: 'Supply Board', summary: 'Community posting board for drinking water, clothes, and essential relief items.' },
  { name: 'Rewards & Ratings', summary: 'Per-delivery NGO/CSR incentives, recharge points, certificates, and trust ratings.' },
];

export const KEY_FEATURES = [
  { title: 'All-District Live Food Map', detail: 'Real-time geolocation pins across all 38 districts for surplus meals and shelter needs.' },
  { title: 'Instant Notifications', detail: 'Push alerts for new batches, accepted requests, and arrival ETAs.' },
  { title: 'Nearest Volunteer Matching', detail: 'Proximity-based dispatch minimizing transit duration for perishable food.' },
  { title: 'Verified Profiles', detail: 'Identity and kitchen/shelter verification across all three participant roles.' },
  { title: 'Freshness Details & Photo', detail: 'Mandatory preparation time, expiry window, and visual batch verification.' },
  { title: 'Impact Dashboard', detail: 'Live counters for meals saved, waste prevented, and district reach.' },
  { title: 'SMS Support', detail: 'Reliable fallback messaging for areas with limited mobile data coverage.' },
];
