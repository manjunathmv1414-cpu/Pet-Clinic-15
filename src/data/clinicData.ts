import type {
  FaqItem,
  FacilitySuite,
  JournalArticle,
  JourneyStep,
  TestimonialStory,
  Veterinarian,
  VeterinaryService,
  WhyChooseBlock,
} from '../types';

import heroImg from '../assets/images/hero_veterinary_editorial_1795003319709.jpg';
import consultationSuiteImg from '../assets/images/clinic_consultation_suite_1795003302919.jpg';
import diagnosticLabImg from '../assets/images/clinic_diagnostic_lab_1795003311319.jpg';
import drElenaVanceImg from '../assets/images/doctor_elena_vance_1795003375162.jpg';
import drMarcusChenImg from '../assets/images/doctor_marcus_chen_1795003311757.jpg';
import drAmaraKhanImg from '../assets/images/doctor_priya_nair_1795003390456.jpg';
import wellnessSculptureImg from '../assets/images/vet_3d_heart_wellness_1795003307561.jpg';
import seniorDogConservatoryImg from '../assets/images/journal_senior_dog_care_1795003329779.jpg';

export const CLINIC_INFO = {
  name: 'Verdant Paws',
  fullName: 'Verdant Paws Veterinary Hospital',
  trustStatement: 'Modern Veterinary Medicine. Compassionate Care.',
  address: '418 Waverly Place, Botanical Quarter, Portland, OR 97205',
  shortAddress: '418 Waverly Place, Portland',
  phoneDisplay: '(503) 555-0194',
  phoneHref: 'tel:+15035550194',
  emergencyPhoneDisplay: '(503) 555-0911',
  emergencyPhoneHref: 'tel:+15035550911',
  whatsappNumber: '15035550194',
  whatsappHref:
    'https://wa.me/15035550194?text=Hello%20Verdant%20Paws%20Veterinary%20Hospital%2C%20I%20would%20like%20to%20inquire%20about%20an%20appointment.',
  email: 'care@verdantpawsvet.com',
  hours: [
    { days: 'Monday – Friday', time: '08:00 – 20:00' },
    { days: 'Saturday – Sunday', time: '09:00 – 18:00' },
    { days: 'Urgent Triage Desk', time: 'Daily 08:00 – 22:00' },
  ],
  mapsHref: 'https://maps.google.com/?q=Portland+OR+97205',
};

export const IMAGES = {
  hero: heroImg,
  consultationSuite: consultationSuiteImg,
  diagnosticLab: diagnosticLabImg,
  drElenaVance: drElenaVanceImg,
  drMarcusChen: drMarcusChenImg,
  drAmaraKhan: drAmaraKhanImg,
  wellnessSculpture: wellnessSculptureImg,
  seniorDogConservatory: seniorDogConservatoryImg,
};

export const VETERINARY_SERVICES: VeterinaryService[] = [
  {
    slug: 'general-veterinary-consultation',
    index: '01',
    title: 'General Veterinary Consultation',
    shortTitle: 'General Consultation',
    category: 'Clinical Medicine',
    sculpture: 'consultation',
    tagline: 'Unhurried forty-minute physical examinations designed around calm animal observation.',
    summary:
      'Comprehensive nose-to-tail medical assessments conducted in sound-buffered suites, giving every dog and cat space to settle before clinical palpation.',
    duration: '40 minutes',
    leadDoctorSlug: 'elena-vance',
    image: IMAGES.consultationSuite,
    clinicalScope: [
      'Cardiopulmonary auscultation and pulse quality assessment',
      'Ophthalmic, otoscopic, and oral cavity evaluation',
      'Lymph node, abdominal, and musculoskeletal palpation',
      'Dermatological coat and skin barrier inspection',
    ],
    diagnosticProtocol:
      'Every consultation begins with a behavioral comfort check and baseline vitals recorded silently without rushing. Where subtle abnormalities appear, immediate point-of-care screening is available on-site.',
    whatToExpect: [
      {
        step: 'Calm Suite Arrival',
        detail: 'Species-separated consultation rooms allow dogs and cats to explore at their own pace prior to examination.',
      },
      {
        step: 'History & Lifestyle Review',
        detail: 'Your veterinarian reviews appetite, energy shifts, travel exposure, and subtle home behavior patterns.',
      },
      {
        step: 'Systematic Physical Exam',
        detail: 'Gentle organ-by-organ assessment with transparent verbal explanation at every step.',
      },
      {
        step: 'Written Care Summary',
        detail: 'You leave with a structured medical summary, medication schedule if needed, and clear follow-up dates.',
      },
    ],
    preparationTips: [
      'Bring any current supplements, medications, or recent medical records from prior clinics.',
      'Cats travel most comfortably in hard-sided carriers lined with a familiar unwashed blanket.',
      'Note any changes in water intake, gait, or sleep posture observed over the past month.',
    ],
    recommendedFrequency: 'Every 12 months for healthy adults; every 6 months for seniors or chronic care.',
  },
  {
    slug: 'preventive-healthcare',
    index: '02',
    title: 'Preventive Healthcare',
    shortTitle: 'Preventive Healthcare',
    category: 'Preventive & Wellness',
    sculpture: 'preventive',
    tagline: 'Proactive baseline screening that detects subtle physiological changes years before symptoms surface.',
    summary:
      'Structured annual and semi-annual wellness protocols combining blood chemistry panels, parasite protection, and early organ function tracking.',
    duration: '45 minutes',
    leadDoctorSlug: 'amara-khan',
    image: IMAGES.wellnessSculpture,
    clinicalScope: [
      'Annual comprehensive metabolic and complete blood count baselines',
      'Feline and canine vector-borne and intestinal parasite screening',
      'Early renal biomarker (SDMA) and thyroid trend monitoring',
      'Personalized weight, coat, and regional parasite prevention plans',
    ],
    diagnosticProtocol:
      'Rather than relying on single-point lab results, Verdant Paws tracks longitudinal biomarkers over time so minor shifts in kidney, liver, or metabolic values prompt gentle early intervention.',
    whatToExpect: [
      {
        step: 'Baseline Sample Collection',
        detail: 'Low-stress venous and urinalysis collection performed by gentle Fear-Free certified nurses.',
      },
      {
        step: 'Regional Risk Mapping',
        detail: 'Parasite and lifestyle screening tailored to Pacific Northwest trails, parks, or indoor living.',
      },
      {
        step: 'Longitudinal Health Review',
        detail: 'Side-by-side comparison against your companion’s prior healthy baseline.',
      },
    ],
    preparationTips: [
      'If bloodwork is planned, ask our care desk whether an 8-hour food fast is recommended.',
      'Fresh morning urine samples are helpful for senior wellness checks; collection kits are available at reception.',
    ],
    recommendedFrequency: 'Annual baseline from age 1 to 7; semi-annual wellness intervals thereafter.',
  },
  {
    slug: 'vaccination',
    index: '03',
    title: 'Vaccination',
    shortTitle: 'Vaccination',
    category: 'Preventive & Wellness',
    sculpture: 'vaccination',
    tagline: 'Evidence-based immunization schedules calibrated to age, exposure, and immune history.',
    summary:
      'Tailored core and lifestyle vaccines administered with quiet handling, pre-visit immune checks, and titer testing options where clinically appropriate.',
    duration: '25 minutes',
    leadDoctorSlug: 'amara-khan',
    clinicalScope: [
      'Core canine immunizations (DHPPi, Rabies) and lifestyle boosters (Leptospirosis, Bordetella)',
      'Core feline immunizations (FVRCP, Rabies) and outdoor FeLV assessment',
      'Puppy and kitten primary immunity series with socialization guidance',
      'Quantitative vaccine antibody titer assessments when requested',
    ],
    diagnosticProtocol:
      'No animal receives an immunization without a pre-vaccination physical examination confirming temperature, hydration, and lymph node stability.',
    whatToExpect: [
      {
        step: 'Pre-Vaccine Wellness Check',
        detail: 'Full vitals check to verify your pet is immunologically ready for vaccination.',
      },
      {
        step: 'Targeted Administration',
        detail: 'Room-temperature single-site micro-needle administration paired with distraction rewards.',
      },
      {
        step: 'Digital Certificate Update',
        detail: 'Immediate digital immunization record issued for boarding, travel, and home records.',
      },
    ],
    preparationTips: [
      'Bring prior vaccination certificates so we avoid unnecessary duplicate boosters.',
      'Notify our nursing team if your pet has ever shown mild soreness or lethargy after past shots.',
    ],
    recommendedFrequency: 'Puppy/kitten series every 3–4 weeks until 16 weeks; adult boosters every 1–3 years by protocol.',
  },
  {
    slug: 'pet-surgery',
    index: '04',
    title: 'Pet Surgery',
    shortTitle: 'Pet Surgery',
    category: 'Surgical & Dental',
    sculpture: 'surgery',
    tagline: 'Positive-pressure sterile surgical suites with continuous multiparameter anesthesia monitoring.',
    summary:
      'Soft-tissue, reproductive, mass-removal, and orthopedic stabilization procedures guided by pre-anesthetic bloodwork, dedicated nursing, and multimodal pain control.',
    duration: 'Half-day hospital stay',
    leadDoctorSlug: 'marcus-chen',
    image: IMAGES.diagnosticLab,
    clinicalScope: [
      'Minimally invasive laparoscopic spays and gastropexy procedures',
      'Soft-tissue abdominal, gastrointestinal, and reconstructive surgery',
      'Oncologic mass excisions with margin histology submission',
      'Individualized balanced anesthesia and multi-stage post-operative analgesia',
    ],
    diagnosticProtocol:
      'Every surgical candidate completes same-morning pre-anesthetic hematology, organ chemistry, and ECG assessment before entering our climate-controlled induction suite.',
    whatToExpect: [
      {
        step: 'Morning Admission & Pre-Op Labs',
        detail: 'Dedicated surgical nurse admits your pet and confirms fasted pre-anesthetic blood values.',
      },
      {
        step: 'Continuous Monitoring',
        detail: 'End-tidal CO2, pulse oximetry, ECG, core temperature, and blood pressure tracked every minute.',
      },
      {
        step: 'Heated Quiet Recovery',
        detail: 'One-on-one post-operative monitoring in sound-insulated glass recovery suites until fully alert.',
      },
      {
        step: 'Guided Home Discharge',
        detail: 'Walk-through of incision care, pain medication timing, and 72-hour nurse follow-up call.',
      },
    ],
    preparationTips: [
      'Withhold solid food after midnight prior to morning admission; plain water may remain until 06:00 unless advised otherwise.',
      'Prepare a quiet, slip-free resting area at home for the first 48 hours of recovery.',
    ],
    recommendedFrequency: 'As clinically indicated, preceded by surgical consultation with Dr. Chen.',
  },
  {
    slug: 'diagnostic-laboratory-services',
    index: '05',
    title: 'Diagnostic & Laboratory Services',
    shortTitle: 'Diagnostics & Lab',
    category: 'Clinical Medicine',
    sculpture: 'diagnostics',
    tagline: 'Same-visit digital radiography, abdominal ultrasound, and point-of-care hematology.',
    summary:
      'Rapid in-house clinical pathology and high-resolution imaging that delivers clear diagnostic answers within minutes rather than days of anxious waiting.',
    duration: '30 – 60 minutes',
    leadDoctorSlug: 'elena-vance',
    image: IMAGES.diagnosticLab,
    clinicalScope: [
      'Low-dose digital radiography (X-ray) with board-certified radiologist review',
      'High-definition abdominal and thoracic point-of-care ultrasonography',
      'In-house CBC, comprehensive biochemistry, electrolyte, and coagulation panels',
      'Fine-needle cytology, urinalysis microscopy, and endocrine assays',
    ],
    diagnosticProtocol:
      'Padded positioning troughs and warm acoustic ultrasound gel ensure imaging stays gentle and frequently requires zero sedation.',
    whatToExpect: [
      {
        step: 'Targeted Sample or Scan',
        detail: 'Performed in our quiet diagnostic wing with soft lighting and minimal restraint.',
      },
      {
        step: 'Rapid In-House Analysis',
        detail: 'Most blood chemistry panels and digital radiographs are ready for doctor review within 20 minutes.',
      },
      {
        step: 'Visual Screen Walkthrough',
        detail: 'Your veterinarian reviews radiographs or ultrasound findings directly alongside you.',
      },
    ],
    preparationTips: [
      'Abdominal ultrasounds yield clearest acoustic detail when your pet has fasted 8 hours beforehand.',
      'Full bladders help evaluate urinary structures—avoid a walk right before arrival if urinary imaging is scheduled.',
    ],
    recommendedFrequency: 'As indicated during illness workups, pre-surgical screening, or senior wellness checks.',
  },
  {
    slug: 'dental-care',
    index: '06',
    title: 'Dental Care',
    shortTitle: 'Dental Care',
    category: 'Surgical & Dental',
    sculpture: 'dental',
    tagline: 'Full-mouth digital dental radiography and ultrasonic periodontal care under safe anesthesia.',
    summary:
      'Preventing painful tooth root abscesses and systemic oral inflammation through thorough subgingival scaling, polishing, and digital root imaging.',
    duration: 'Half-day dental stay',
    leadDoctorSlug: 'marcus-chen',
    clinicalScope: [
      'Complete oral charting and periodontal pocket depth measurement',
      'Full-mouth intraoral digital X-rays to inspect roots beneath the gumline',
      'Ultrasonic scaling, subgingival curettage, and enamel polishing',
      'Local nerve blocks and surgical extractions when diseased teeth require removal',
    ],
    diagnosticProtocol:
      'More than half of veterinary dental disease occurs below the visible gumline. Every Verdant Paws dental procedure includes full-mouth intraoral radiography.',
    whatToExpect: [
      {
        step: 'Oral Exam & Pre-Op Bloodwork',
        detail: 'Baseline organ health confirmed prior to gentle general anesthesia.',
      },
      {
        step: 'Radiographic & Ultrasonic Suite',
        detail: 'Digital root imaging followed by comprehensive cleaning and enamel protection.',
      },
      {
        step: 'Before & After Dental Chart',
        detail: 'Detailed tooth-by-tooth report with custom at-home brushing and chew guidance.',
      },
    ],
    preparationTips: [
      'Please inform us of any facial sensitivity, dropping kibble, or preference for chewing on one side.',
      'Soft meals are recommended for 5–7 days only if extractions were required.',
    ],
    recommendedFrequency: 'Annual dental oral checks; professional cleaning as periodontal grading indicates.',
  },
  {
    slug: 'pet-nutrition',
    index: '07',
    title: 'Pet Nutrition',
    shortTitle: 'Pet Nutrition',
    category: 'Preventive & Wellness',
    sculpture: 'nutrition',
    tagline: 'Evidence-led dietary formulation for metabolic balance, allergies, and organ support.',
    summary:
      'Caloric and macronutrient planning tailored to life stage, body condition score, food sensitivities, renal protection, and gastrointestinal resilience.',
    duration: '35 minutes',
    leadDoctorSlug: 'amara-khan',
    clinicalScope: [
      'Body condition and muscle condition scoring beyond scale weight',
      'Elimination diet trials for chronic dermatological or GI sensitivities',
      'Therapeutic renal, hepatic, cardiac, and urinary stone prevention diets',
      'Balanced home-cooked or hybrid feeding review with clinical supplement auditing',
    ],
    diagnosticProtocol:
      'Every nutrition plan calculates exact resting energy requirements (RER) and checks existing treats, chews, and toppers against clinical nutrient targets.',
    whatToExpect: [
      {
        step: 'Current Diet Audit',
        detail: 'Bring photos of ingredient labels, treat bags, and exact daily scoop volumes.',
      },
      {
        step: 'Metabolic & Muscle Assessment',
        detail: 'Hands-on evaluation of rib cover, waist tuck, and lean muscle retention.',
      },
      {
        step: 'Custom Feeding Blueprint',
        detail: 'Gram-precise daily portions, hydration tips, and gradual 10-day transition schedule.',
      },
    ],
    preparationTips: [
      'Photograph the guaranteed analysis and ingredient panels of all foods and treats currently fed.',
      'Track three typical days of treats and table extras prior to your appointment.',
    ],
    recommendedFrequency: 'At puppy/kitten transitions, weight shifts, or whenever medical conditions require dietary support.',
  },
  {
    slug: 'senior-pet-care',
    index: '08',
    title: 'Senior Pet Care',
    shortTitle: 'Senior Pet Care',
    category: 'Preventive & Wellness',
    sculpture: 'senior',
    tagline: 'Dedicated longevity medicine focused on joint comfort, cognitive clarity, and organ preservation.',
    summary:
      'Gentle semi-annual geriatric care uniting osteoarthritis management, blood pressure screening, metabolic labs, and home mobility adaptations.',
    duration: '50 minutes',
    leadDoctorSlug: 'elena-vance',
    image: IMAGES.seniorDogConservatory,
    clinicalScope: [
      'Non-invasive Doppler blood pressure and cardiac murmur surveillance',
      'Osteoarthritis pain scoring and modern targeted joint therapies',
      'Cognitive dysfunction screening and sleep-cycle support',
      'Semi-annual organ chemistry, urinalysis, and thyroid tracking',
    ],
    diagnosticProtocol:
      'Senior consultations take place on cushioned orthopedic floor mats rather than raised tables whenever preferred, reducing joint strain during examination.',
    whatToExpect: [
      {
        step: 'Mobility & Comfort Observation',
        detail: 'Relaxed gait assessment on padded non-slip clinic flooring.',
      },
      {
        step: 'Cardiovascular & Organ Screening',
        detail: 'Gentle blood pressure cuff measurement and comprehensive geriatric bloodwork.',
      },
      {
        step: 'Quality-of-Life Partnership',
        detail: 'Practical home adjustments—ramps, traction mats, and comfort medications—reviewed together.',
      },
    ],
    preparationTips: [
      'Record short smartphone videos of your senior pet rising from rest or climbing stairs.',
      'Bring a fresh morning urine sample if possible to reduce clinic handling.',
    ],
    recommendedFrequency: 'Every 6 months starting around age 7 for large dogs and age 9 for cats and small breeds.',
  },
  {
    slug: 'emergency-veterinary-care',
    index: '09',
    title: 'Emergency Veterinary Care',
    shortTitle: 'Emergency Care',
    category: 'Urgent Care',
    sculpture: 'emergency',
    tagline: 'Immediate daytime stabilization, toxin decontamination, and urgent trauma triage.',
    summary:
      'Same-day urgent veterinary response for acute respiratory distress, toxin ingestion, lacerations, sudden collapse, or persistent gastrointestinal illness.',
    duration: 'Immediate Triage',
    leadDoctorSlug: 'marcus-chen',
    clinicalScope: [
      'Rapid airway, breathing, and circulation triage within minutes of arrival',
      'Oxygen therapy, intravenous fluid resuscitation, and pain stabilization',
      'Toxin ingestion decontamination and continuous vitals monitoring',
      'Urgent laceration repair, foreign-body stabilization, and overnight ICU handoff coordination',
    ],
    diagnosticProtocol:
      'Our urgent triage desk prioritizes life-threatening presentations immediately upon arrival. Call ahead so our treatment bay and oxygen station are prepared at the door.',
    whatToExpect: [
      {
        step: 'Call-Ahead Door Triage',
        detail: 'Our nursing team meets urgent arrivals directly at the Waverly Place side entrance.',
      },
      {
        step: 'Rapid Stabilization',
        detail: 'Immediate oxygen, warming, IV access, or analgesia before detailed diagnostics.',
      },
      {
        step: 'Clear Estimate & Updates',
        detail: 'Transparent diagnostic and treatment options shared promptly as stabilization progresses.',
      },
    ],
    preparationTips: [
      'Call (503) 555-0911 while en route so our surgical and triage team prepares immediately.',
      'If toxin ingestion is suspected, bring packaging or plant samples directly with you.',
    ],
    recommendedFrequency: 'Available daily 08:00 – 22:00 with coordinated 24-hour regional ICU referral thereafter.',
  },
];

export const VETERINARIANS: Veterinarian[] = [
  {
    slug: 'elena-vance',
    name: 'Dr. Elena Vance, DVM',
    credentials: 'Doctor of Veterinary Medicine · Medical Director',
    role: 'Medical Director & Internal Medicine',
    specialization: 'Small Animal Internal Medicine & Geriatric Longevity',
    experienceLabel: 'Clinical Lead · Companion Diagnostics & Senior Care',
    portrait: IMAGES.drElenaVance,
    shortBio:
      'Dr. Vance leads Verdant Paws’ medical protocols with a calm diagnostic discipline focused on chronic internal medicine, endocrine balance, and senior companion comfort.',
    fullBiography: [
      'Dr. Elena Vance founded the clinical philosophy behind Verdant Paws around a simple observation: diagnostic clarity improves dramatically when an animal feels unhurried and safe.',
      'As Medical Director, she oversees diagnostic ultrasound protocols, longitudinal wellness screening, and complex internal medicine cases ranging from feline renal support to canine endocrine management.',
      'Known by pet parents for drawing clear anatomical diagrams during appointments, Dr. Vance ensures every family understands both the medical rationale and gentle home-care steps.',
    ],
    education: [
      'Doctor of Veterinary Medicine (DVM), Oregon State University Carlson College of Veterinary Medicine',
      'Rotating Small Animal Medicine & Surgery Internship, Pacific Veterinary Specialists',
      'Certified Fear-Free Veterinary Professional',
    ],
    clinicalFocus: [
      'Abdominal & Thoracic Ultrasonography',
      'Feline & Canine Internal Medicine',
      'Geriatric Mobility & Osteoarthritis Care',
      'Endocrine & Renal Disease Management',
    ],
    consultationDays: 'Monday, Tuesday, Thursday, Friday',
    philosophyQuote:
      'Great veterinary medicine listens carefully—to subtle bloodwork trends, to quiet body language, and to the family who knows their companion best.',
  },
  {
    slug: 'marcus-chen',
    name: 'Dr. Marcus Chen, DVM',
    credentials: 'Doctor of Veterinary Medicine · Lead Surgeon',
    role: 'Head of Surgery & Veterinary Dentistry',
    specialization: 'Soft-Tissue Surgery, Dentistry & Urgent Stabilization',
    experienceLabel: 'Surgical Lead · Minimally Invasive & Dental Procedures',
    portrait: IMAGES.drMarcusChen,
    shortBio:
      'Dr. Chen directs the sterile surgical theatre and digital dental suite, specializing in soft-tissue procedures, pain-minimized recovery, and urgent surgical stabilization.',
    fullBiography: [
      'Dr. Marcus Chen brings methodical surgical precision and calm bedside reassurance to every soft-tissue, dental, and urgent trauma case at Verdant Paws.',
      'He designed our positive-pressure surgical suite and multiparameter anesthesia workflow so patients transition smoothly from gentle pre-medication through heated one-on-one recovery.',
      'In veterinary dentistry, Dr. Chen champions routine intraoral radiography, uncovering hidden root pathology before chronic oral pain alters a pet’s appetite or demeanor.',
    ],
    education: [
      'Doctor of Veterinary Medicine (DVM), University of California, Davis School of Veterinary Medicine',
      'Advanced Continuing Training in Soft-Tissue Microsurgery & Laparoscopy',
      'Veterinary Dental Radiography & Periodontal Surgery Certification',
    ],
    clinicalFocus: [
      'Soft-Tissue & Abdominal Surgery',
      'Periodontal Care & Oral Radiography',
      'Multimodal Surgical Analgesia',
      'Urgent Trauma & Toxin Stabilization',
    ],
    consultationDays: 'Monday, Wednesday, Thursday, Saturday',
    philosophyQuote:
      'A surgical outcome is measured not only in the operating suite, but in how comfortably a patient eats, rests, and greets their family that same evening.',
  },
  {
    slug: 'amara-khan',
    name: 'Dr. Amara Khan, DVM',
    credentials: 'Doctor of Veterinary Medicine · Preventive & Feline Care',
    role: 'Lead Feline & Preventive Wellness Veterinarian',
    specialization: 'Feline Medicine, Clinical Nutrition & Preventive Protocols',
    experienceLabel: 'Preventive Lead · Feline Health & Clinical Nutrition',
    portrait: IMAGES.drAmaraKhan,
    shortBio:
      'Dr. Khan guides puppy and kitten foundations, feline-friendly medicine, dermatology, and individualized nutritional care plans tailored to every stage of life.',
    fullBiography: [
      'Dr. Amara Khan leads Verdant Paws’ feline-dedicated consultation wing and preventive wellness programs, cultivating quiet, scent-neutral spaces designed specifically for sensitive cats and shy dogs.',
      'Her clinical work centers on evidence-based nutrition, chronic allergy and skin-barrier care, and bespoke vaccination schedules that protect health without over-intervention.',
      'Dr. Khan partners closely with new pet parents during puppy and kitten milestones, helping build lifelong positive habits around gentle physical handling and dental care.',
    ],
    education: [
      'Doctor of Veterinary Medicine (DVM), Washington State University College of Veterinary Medicine',
      'Feline-Friendly Practice & Low-Stress Handling Accreditation',
      'Postgraduate Clinical Nutrition & Dermatology Symposium Fellow',
    ],
    clinicalFocus: [
      'Feline Internal & Behavioral Wellness',
      'Therapeutic & Life-Stage Pet Nutrition',
      'Dermatology & Allergy Management',
      'Puppy & Kitten Preventive Foundations',
    ],
    consultationDays: 'Tuesday, Wednesday, Friday, Sunday',
    philosophyQuote:
      'Preventive care should feel reassuring and clear—small, thoughtful adjustments in nutrition and routine add years of quiet comfort.',
  },
];

export const CLINIC_FACILITIES: FacilitySuite[] = [
  {
    id: 'consultation-suites',
    index: '01',
    name: 'Species-Separated Consultation Suites',
    subtitle: 'Natural Daylight · Acoustic Timber · Padded Floor Seating',
    description:
      'Four sunlit consultation rooms featuring tall arched windows, pheromone-diffused air circulation, and species-separated canine and feline wings to eliminate waiting-room anxiety.',
    equipmentHighlights: [
      'Warm non-slip orthopedic exam mats alongside hydraulic brushed-steel tables',
      'Dimmable circadian lighting for calming ophthalmic and feline exams',
      'Sound-absorbing sage oak cabinetry concealing clinical instruments until needed',
    ],
    image: IMAGES.consultationSuite,
    caption: 'Fig. 1 — Canine Suite B with tall limestone arches and acoustic timber cabinetry.',
  },
  {
    id: 'diagnostic-laboratory',
    index: '02',
    name: 'Digital Diagnostic & Reference Lab',
    subtitle: '20-Minute Hematology · High-Definition Ultrasound · Digital X-Ray',
    description:
      'An integrated imaging and clinical pathology wing equipped for same-visit hematology, organ chemistry, cytology microscopy, and high-resolution abdominal ultrasonography.',
    equipmentHighlights: [
      'Dedicated low-stress Doppler ultrasound bay with warmed acoustic gel',
      'In-house hematology, electrolyte, urinalysis, and coagulation analyzers',
      'Low-dose digital radiography with instant DICOM review screens',
    ],
    image: IMAGES.diagnosticLab,
    caption: 'Fig. 2 — Diagnostic imaging bay and point-of-care hematology bench.',
  },
  {
    id: 'surgical-recovery',
    index: '03',
    name: 'Sterile Surgical Theatre & Quiet Recovery',
    subtitle: 'Positive-Pressure Air · Multiparameter Anesthesia · Heated Wards',
    description:
      'Hospital-grade sterile operating theatre paired with glass-fronted, sound-insulated recovery suites where nursing teams maintain continuous sightlines and gentle warmth.',
    equipmentHighlights: [
      'HEPA-filtered positive-pressure surgical ventilation and LED shadowless optics',
      'Continuous capnography, ECG, blood pressure, and active warm-air blankets',
      'Separate canine and feline quiet recovery wards with direct nurse stations',
    ],
    image: IMAGES.hero,
    caption: 'Fig. 3 — Quiet companion comfort remains central across every surgical recovery suite.',
  },
];

export const WHY_CHOOSE_BLOCKS: WhyChooseBlock[] = [
  {
    index: '01',
    title: 'Qualified Veterinary Professionals',
    description:
      'Every visit is led directly by a dedicated Doctor of Veterinary Medicine supported by licensed veterinary technicians.',
    sculpture: 'consultation',
  },
  {
    index: '02',
    title: 'Modern Diagnostic Facilities',
    description:
      'In-house ultrasound, digital radiography, and 20-minute blood chemistry provide clear answers during a single calm visit.',
    sculpture: 'diagnostics',
  },
  {
    index: '03',
    title: 'Personalized Healthcare',
    description:
      'Forty-minute appointments allow tailored diagnostic, nutritional, and medication plans shaped around your pet’s exact life stage.',
    sculpture: 'nutrition',
  },
  {
    index: '04',
    title: 'Preventive Wellness',
    description:
      'Longitudinal health baselines catch subtle renal, dental, and metabolic shifts early—supporting healthier years together.',
    sculpture: 'preventive',
  },
  {
    index: '05',
    title: 'Compassionate Treatment',
    description:
      'Species-separated entrances, quiet suites, and Fear-Free handling practices replace clinical stress with calm curiosity.',
    sculpture: 'senior',
  },
  {
    index: '06',
    title: 'Ongoing Pet Parent Support',
    description:
      'Direct post-visit written summaries, clear WhatsApp nurse triage check-ins, and 72-hour surgical recovery calls.',
    sculpture: 'emergency',
  },
];

export const HEALTHCARE_JOURNEY: JourneyStep[] = [
  {
    step: '01',
    title: 'Book Your Appointment',
    duration: '2 minutes online or by phone',
    summary: 'Select your preferred veterinarian, suite timing, and visit focus with zero waiting-room friction.',
    detail:
      'Our care coordinators confirm species-specific arrival notes, transfer prior vaccination or lab records seamlessly, and prepare your quiet room before you step through the door.',
  },
  {
    step: '02',
    title: 'Meet Your Veterinarian',
    duration: 'Unhurried arrival',
    summary: 'Step directly into a sunlit consultation room where your pet settles comfortably before any exam begins.',
    detail:
      'Your doctor takes time to observe natural posture, review home routines, and greet your companion at floor level with gentle familiarity.',
  },
  {
    step: '03',
    title: 'Consultation & Diagnosis',
    duration: '30 – 45 minutes',
    summary: 'Thorough physical examination supported by immediate on-site ultrasound, X-ray, or blood analysis if needed.',
    detail:
      'Every clinical finding is explained plainly alongside visual imaging on screen so you never feel left guessing about next steps.',
  },
  {
    step: '04',
    title: 'Personalized Treatment',
    duration: 'Clear written care plan',
    summary: 'Evidence-based medical, nutritional, or surgical care matched to your pet’s temperament and home rhythm.',
    detail:
      'Receive transparent cost estimates beforehand, compounded or easy-to-administer medications, and practical demonstrations from our nursing team.',
  },
  {
    step: '05',
    title: 'Follow-up & Wellness',
    duration: 'Continuous partnership',
    summary: 'Proactive nursing check-ins, longitudinal lab tracking, and seasonal preventive reminders.',
    detail:
      'From 72-hour post-procedure calls to semi-annual senior mobility reviews, our team stays connected across every chapter of their life.',
  },
];

export const TESTIMONIAL_STORIES: TestimonialStory[] = [
  {
    id: 'story-barnaby',
    petParent: 'Claire Holloway',
    petName: 'Barnaby',
    speciesAndBreed: '11-year-old Golden Retriever',
    serviceVisited: 'Senior Pet Care & Ultrasound',
    visitMonth: 'October 2026',
    image: IMAGES.seniorDogConservatory,
    quote:
      'For the first time in years, Barnaby walked happily into a veterinary clinic without trembling. Dr. Vance examined him on a cushioned floor mat, explained his joint plan clearly, and within three weeks he was trotting up the garden steps again.',
    beforeSummary: 'Stiffness rising after rest and reluctance around raised clinic exam tables.',
    outcomeSummary: 'Targeted osteoarthritis therapy and senior mobility plan restored comfortable morning walks.',
  },
  {
    id: 'story-milo-cleo',
    petParent: 'David & Hannah Sato',
    petName: 'Cleo',
    speciesAndBreed: '4-year-old British Shorthair',
    serviceVisited: 'Dental Care & Feline Consultation',
    visitMonth: 'September 2026',
    image: IMAGES.hero,
    quote:
      'Having a separate feline wing made all the difference for Cleo. Intraoral X-rays caught a painful resorptive tooth lesion she had been hiding completely, and Dr. Chen walked us through every image before and after her procedure.',
    beforeSummary: 'Subtle pawing at her jaw and quieter evening appetite noticed at home.',
    outcomeSummary: 'Full-mouth dental radiography and gentle extraction resolved hidden root discomfort.',
  },
  {
    id: 'story-pippin',
    petParent: 'Nadia Lindqvist',
    petName: 'Pippin',
    speciesAndBreed: '6-year-old Cocker Spaniel',
    serviceVisited: 'Diagnostics & Pet Nutrition',
    visitMonth: 'August 2026',
    image: IMAGES.consultationSuite,
    quote:
      'We received Pippin’s bloodwork and abdominal ultrasound answers during the same morning visit, followed by a practical nutrition blueprint from Dr. Khan. No guesswork, no waiting four days by the phone.',
    beforeSummary: 'Recurring digestive sensitivity and fluctuating coat condition across three diets.',
    outcomeSummary: 'Same-day GI ultrasound and tailored hydrolysed nutrition stabilized digestion within 14 days.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'recognizing-subtle-joint-stiffness-senior-dogs',
    title: 'The Quiet Signals of Canine Aging: Recognizing Subtle Mobility Shifts Early',
    category: 'Dog Health',
    readingTime: '6 min read',
    publishedDate: 'November 2026',
    authorName: 'Dr. Elena Vance, DVM',
    authorRole: 'Medical Director & Internal Medicine',
    authorSlug: 'elena-vance',
    heroImage: IMAGES.seniorDogConservatory,
    figureCaption: 'Fig. 1 — Morning sun rest and gradual warm-up pacing remain healthy habits for senior retrievers when supported early.',
    excerpt:
      'Dogs rarely limp at the earliest stage of osteoarthritis. Learning to read hesitation before stairs, shifting sleep postures, and shorter greeting rituals allows gentle intervention years sooner.',
    marginNote:
      'Clinical Note: Over 80% of dogs above age eight show radiographic joint changes even before obvious lameness appears at home.',
    bodyParagraphs: [
      'Most pet parents expect joint discomfort to announce itself with an unmistakable limp. In practice, dogs are remarkably stoic companions—especially breeds wired for play or family connection. Long before a gait asymmetry appears on walks, subtle behavioral adjustments reveal early articular stiffness.',
      'Watch closely during the first thirty seconds after your dog rises from an afternoon nap. Taking an extra beat to stretch the hind limbs, choosing carpet runners over hardwood floors, or pausing briefly at the base of porch steps are often the earliest physical clues.',
      'During semi-annual senior consultations at Verdant Paws, we evaluate muscle symmetry along the thighs and lumbar spine alongside quiet range-of-motion checks on cushioned floor mats. Combining lean body-condition nutrition with targeted anti-inflammatory therapies preserves comfort without heavy sedation.',
      'Simple architectural adjustments at home—non-slip woven runners, raised ceramic water bowls, and supportive orthopedic bolsters—work seamlessly alongside clinical care to protect joyful daily movement well into double-digit years.',
    ],
    keyTakeaways: [
      'Observe the first 30 seconds after waking rather than mid-walk momentum.',
      'Maintain a lean body condition score; even 8% excess weight increases joint load significantly.',
      'Film a 15-second clip of stair ascent or rising on hardwood to share with your veterinarian.',
    ],
  },
  {
    slug: 'designing-stress-free-feline-clinic-visits',
    title: 'Why Feline Medicine Begins Before Your Cat Leaves the Living Room',
    category: 'Cat Health',
    readingTime: '5 min read',
    publishedDate: 'October 2026',
    authorName: 'Dr. Amara Khan, DVM',
    authorRole: 'Lead Feline & Preventive Wellness Veterinarian',
    authorSlug: 'amara-khan',
    heroImage: IMAGES.hero,
    figureCaption: 'Fig. 2 — Species-separated feline environments preserve calm curiosity and accurate heart-rate baselines.',
    excerpt:
      'Cats hide discomfort instinctively and carry clinic carrier stress for hours. Preparing carrier familiarity at home transforms both physical exam accuracy and feline trust.',
    marginNote:
      'Feline Baseline: Stress-induced elevations can temporarily alter blood glucose and heart rate; calm arrival yields cleaner diagnostics.',
    bodyParagraphs: [
      'For many cats, a veterinary appointment begins to feel overwhelming the moment a dusty carrier is pulled from a hallway closet. That sudden visual cue elevates cortisol and blood pressure long before arrival.',
      'Leaving an open, top-loading carrier integrated into a sunny corner of your living room—lined with soft fleece and occasional catnip or treats—turns the carrier into a familiar resting alcove rather than a signal of disruption.',
      'Inside Verdant Paws, feline patients enter directly into scent-neutral rooms separate from canine traffic. We examine cats inside the bottom half of their own carrier whenever they feel safest there, preserving calm vital signs and accurate auscultation.',
    ],
    keyTakeaways: [
      'Choose a hard-sided carrier with a fully removable top lid for gentle exam access.',
      'Drape a light breathable linen towel over the carrier during car travel to soften visual motion.',
      'Keep carrier blankets unwashed for 48 hours after a visit so familiar home scents settle quickly.',
    ],
  },
  {
    slug: 'decoding-pet-nutrition-beyond-marketing-labels',
    title: 'Beyond Front-of-Bag Claims: Reading Companion Food Labels with Clinical Clarity',
    category: 'Pet Nutrition',
    readingTime: '7 min read',
    publishedDate: 'October 2026',
    authorName: 'Dr. Amara Khan, DVM',
    authorRole: 'Lead Feline & Preventive Wellness Veterinarian',
    authorSlug: 'amara-khan',
    heroImage: IMAGES.wellnessSculpture,
    figureCaption: 'Fig. 3 — Caloric balance and bioavailable amino acids matter far more than front-label culinary adjectives.',
    excerpt:
      'Evaluating nutritional adequacy statements, caloric density per gram, and verified digestibility helps pet parents cut through confusing boutique pet-food marketing.',
    marginNote:
      'Label Check: Always locate the AAFCO nutritional adequacy statement on the side panel rather than front-facing marketing slogans.',
    bodyParagraphs: [
      'Walk down any modern pet aisle and you will encounter words crafted for human kitchens rather than canine or feline physiology. Yet digestive comfort, skin barrier resilience, and renal longevity depend on measurable nutrient bioavailability—not picturesque packaging.',
      'Start by checking three quiet details on every bag or tin: the exact life-stage nutritional adequacy statement, kilocalories per kilogram or cup, and whether the manufacturer employs full-time board-certified veterinary nutritionists in formulation.',
      'For dogs and cats managing sensitivities, kidney support, or weight recalibration, measuring daily portions by kitchen gram scale rather than a plastic scoop prevents unintended overfeeding by up to twenty percent.',
    ],
    keyTakeaways: [
      'Weigh dry kibble portions with a kitchen gram scale for consistent caloric accuracy.',
      'Account for training treats and dental chews within 10% of total daily calories.',
      'Transition between formulas gradually over 7 to 10 days to protect gut microbiome stability.',
    ],
  },
  {
    slug: 'modern-vaccination-schedules-and-titer-science',
    title: 'Calibrated Immunity: Understanding Core Vaccines, Lifestyle Boosters & Titers',
    category: 'Vaccination',
    readingTime: '5 min read',
    publishedDate: 'September 2026',
    authorName: 'Dr. Amara Khan, DVM',
    authorRole: 'Lead Feline & Preventive Wellness Veterinarian',
    authorSlug: 'amara-khan',
    heroImage: IMAGES.consultationSuite,
    figureCaption: 'Fig. 4 — Pre-vaccination physical exams confirm immune readiness prior to every individualized booster.',
    excerpt:
      'Immunity is not one-size-fits-all. Separating essential core protection from regional lifestyle exposure keeps pets safely protected without unnecessary frequency.',
    marginNote:
      'Regional Note: Pacific Northwest trail dogs face elevated Leptospirosis exposure from standing rainwater and wildlife.',
    bodyParagraphs: [
      'Modern veterinary immunology balances dependable protection against serious infectious disease with thoughtful restraint. Rather than repeating every vaccine automatically every twelve months, contemporary protocols distinguish core immunizations from regional lifestyle boosters.',
      'Core canine and feline vaccines establish multi-year protection once primary puppy or kitten series are completed cleanly. Meanwhile, exposure-based vaccines—such as Leptospirosis for trail hikers or Bordetella for daycare companions—are evaluated annually against actual household habits.',
      'During every vaccination appointment at Verdant Paws, we perform a complete physical exam first so only healthy, rested immune systems are challenged.',
    ],
    keyTakeaways: [
      'Complete puppy and kitten booster series through 16 weeks when maternal antibodies fade.',
      'Review seasonal travel, boarding, and trail-water habits annually with your doctor.',
      'Report mild post-vaccine soreness so future appointments can adjust timing or spacing.',
    ],
  },
  {
    slug: 'value-of-baseline-diagnostics-in-healthy-adults',
    title: 'Why Healthy-Pet Bloodwork Creates Your Veterinarian’s Most Powerful Compass',
    category: 'Preventive Healthcare',
    readingTime: '4 min read',
    publishedDate: 'August 2026',
    authorName: 'Dr. Elena Vance, DVM',
    authorRole: 'Medical Director & Internal Medicine',
    authorSlug: 'elena-vance',
    heroImage: IMAGES.diagnosticLab,
    figureCaption: 'Fig. 5 — Longitudinal in-house hematology trends pinpoint subtle shifts before outward illness emerges.',
    excerpt:
      'Broad laboratory reference ranges average thousands of different breeds. Knowing your own dog or cat’s healthy personal baseline reveals subtle shifts years earlier.',
    marginNote:
      'Diagnostic Insight: Comparing a pet’s current kidney values against their own 3-year-old baseline catches decline far sooner than population averages.',
    bodyParagraphs: [
      'Standard laboratory reference intervals are necessarily wide—designed to span everything from a miniature Dachshund to an Irish Wolfhound. Consequently, an individual pet’s liver or kidney value can drift noticeably upward while still technically sitting inside a generic "normal" box.',
      'Recording a single healthy baseline panel during young adulthood creates an irreplaceable personal benchmark. When we recheck values years later, small directional trends stand out immediately, inviting gentle dietary or hydration support long before nausea or weight loss develops.',
    ],
    keyTakeaways: [
      'Establish a baseline metabolic and CBC panel between ages 2 and 4.',
      'Pair blood chemistry with urinalysis for complete renal concentrating insight.',
      'Same-day in-house testing delivers clear trend reviews in under 20 minutes.',
    ],
  },
  {
    slug: 'reading-canine-and-feline-calm-signals',
    title: 'Listening with Our Eyes: Understanding Subtle Stress & Comfort Body Language',
    category: 'Pet Behaviour',
    readingTime: '5 min read',
    publishedDate: 'July 2026',
    authorName: 'Dr. Amara Khan, DVM',
    authorRole: 'Lead Feline & Preventive Wellness Veterinarian',
    authorSlug: 'amara-khan',
    heroImage: IMAGES.consultationSuite,
    figureCaption: 'Fig. 6 — Soft posture and unhurried eye contact guide gentle clinical handling.',
    excerpt:
      'Lip-licking, whale eye, ear rotation, and tail carriage communicate comfort or overwhelm long before vocalizing. Here is how our clinic team adapts in real time.',
    marginNote:
      'Handling Principle: Respecting early displacement signals prevents fear escalation and builds enduring trust.',
    bodyParagraphs: [
      'Animals communicate discomfort in quiet increments before ever growling or retreating. In dogs, brief yawns when not tired, quick tongue flicks, or turning the head aside signal a polite request for breathing room.',
      'In cats, subtle ear flattening, tight whisker compression, or resting hunched rather than curled signals vigilance or physical tenderness. Training both clinical teams and pet parents to notice these soft cues transforms routine care.',
      'At Verdant Paws, we pause immediately when a patient asks for space—adjusting lighting, posture, or reward pacing so medical care remains collaborative.',
    ],
    keyTakeaways: [
      'Recognize yawns, lip flicks, and head turns as early canine requests for space.',
      'Avoid leaning directly over anxious pets; kneel calmly at a 45-degree side angle.',
      'Let your veterinary team know preferred treats or touch sensitivities ahead of arrival.',
    ],
  },
  {
    slug: 'preparing-your-pet-for-safe-dental-anesthesia',
    title: 'Inside Modern Veterinary Dentistry: Why Intraoral X-Rays & Gentle Anesthesia Matter',
    category: 'Veterinary Advice',
    readingTime: '6 min read',
    publishedDate: 'June 2026',
    authorName: 'Dr. Marcus Chen, DVM',
    authorRole: 'Head of Surgery & Veterinary Dentistry',
    authorSlug: 'marcus-chen',
    heroImage: IMAGES.diagnosticLab,
    figureCaption: 'Fig. 7 — Full-mouth digital dental radiography paired with continuous multiparameter monitoring.',
    excerpt:
      'Anesthesia-free scaling polishes only visible crown enamel while leaving painful subgingival root infections untouched. Discover how modern dental suites protect safety and comfort.',
    marginNote:
      'Dental Fact: Up to 60% of each canine and feline tooth sits beneath the gumline, invisible without intraoral X-rays.',
    bodyParagraphs: [
      'Pet parents naturally feel protective whenever general anesthesia is recommended for dental cleaning. Understanding what happens beneath the gumline clarifies why gentle, monitored anesthesia is essential for real pain relief.',
      'Plaque mineralizing along the tooth crown is largely cosmetic; the genuine medical threat resides inside deep periodontal pockets and tooth roots hidden below the gingiva. Without airway protection and digital intraoral radiographs, painful root fractures or abscesses remain unseen.',
      'Through pre-anesthetic blood screening, individualized micro-dosed protocols, warm-air blankets, and continuous nurse monitoring, dental patients wake smoothly with fresher comfort and healthier hearts and kidneys.',
    ],
    keyTakeaways: [
      'Insist on full-mouth dental X-rays alongside ultrasonic scaling.',
      'Pre-anesthetic organ screening verifies readiness for every age group.',
      'Daily enzymatic brushing or VOHC-accepted chews extend time between cleanings.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Appointments & Visits',
    question: 'How long is a standard veterinary consultation at Verdant Paws?',
    answer:
      'General consultations are scheduled for 40 minutes, and senior wellness assessments for 50 minutes. Longer appointment windows ensure your pet settles calmly into our acoustic suites and you never feel rushed through questions.',
  },
  {
    id: 'faq-2',
    category: 'Appointments & Visits',
    question: 'Do you have separate waiting and exam spaces for cats?',
    answer:
      'Yes. Verdant Paws features dedicated canine and feline consultation wings with separate circulation pathways, pheromone-conditioned air, and elevated carrier perches so feline patients never encounter dogs in waiting areas.',
  },
  {
    id: 'faq-3',
    category: 'Medical & Diagnostics',
    question: 'How quickly will I receive bloodwork and ultrasound results?',
    answer:
      'Most routine hematology, organ chemistry, urinalysis, and digital radiography evaluations are completed in our on-site diagnostic wing within 20 to 30 minutes, allowing your doctor to review findings with you during the same visit.',
  },
  {
    id: 'faq-4',
    category: 'Medical & Diagnostics',
    question: 'Can you request medical records from our previous veterinary clinic?',
    answer:
      'Of course. Once you submit an appointment request, our care coordinators contact your prior clinic directly with your consent to gather vaccine certificates, imaging, and laboratory baselines before your arrival.',
  },
  {
    id: 'faq-5',
    category: 'Surgery & Recovery',
    question: 'What safety monitoring is used during surgery and dental procedures?',
    answer:
      'Every anesthetized patient completes same-morning pre-operative bloodwork and receives continuous multiparameter tracking—ECG, blood pressure, oxygen saturation, end-tidal CO2, and core body temperature—monitored one-on-one by a dedicated surgical technician through recovery.',
  },
  {
    id: 'faq-6',
    category: 'Surgery & Recovery',
    question: 'When can my pet return home after a dental cleaning or routine surgery?',
    answer:
      'Most dental and soft-tissue surgical patients are admitted between 08:00 and 08:45 and return home comfortably between 15:30 and 17:30 that same afternoon once fully awake, warm, and walking steadily.',
  },
  {
    id: 'faq-7',
    category: 'Billing & Urgent Care',
    question: 'Do you accept pet health insurance and provide transparent estimates?',
    answer:
      'Yes. We provide itemized treatment estimates prior to every diagnostic or surgical step and submit itemized medical invoices and clinical notes directly to all major pet insurance providers on your behalf.',
  },
  {
    id: 'faq-8',
    category: 'Billing & Urgent Care',
    question: 'What should I do if my pet has an urgent symptom during clinic hours?',
    answer:
      'Call our urgent triage line immediately at (503) 555-0911 while en route so our nursing team can prepare oxygen and stabilization bays at the Waverly Place side entrance. For overnight emergencies past 22:00, our line connects directly with our partnered 24-hour regional ICU.',
  },
];
