import dotenv from 'dotenv';
import mongoose from 'mongoose';
import BodySystem from '../models/BodySystem.js';
import Organ from '../models/Organ.js';
import Disease from '../models/Disease.js';
import Surgery from '../models/Surgery.js';
import Instrument from '../models/Instrument.js';
import User from '../models/User.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/surgilearn';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Promise.all([
      BodySystem.deleteMany({}),
      Organ.deleteMany({}),
      Disease.deleteMany({}),
      Surgery.deleteMany({}),
      Instrument.deleteMany({}),
      User.deleteMany({}),
    ]);

    // 1. Seed 15 Surgical Instruments
    const instrumentsData = [
      {
        name: 'Castroviejo Barraquer Eye Speculum',
        slug: 'barraquer-eye-speculum',
        category: 'Retracting',
        description: 'A lightweight wire spring speculum designed to gently hold the eyelids apart during ophthalmic procedures.',
        simpleDescription: 'A small spring tool that keeps the eyelids open safely during eye surgery.',
        howItIsUsed: 'Compressed gently and placed beneath the upper and lower eyelids to maintain an unobstructed surgical field.',
        handlingAndSterilization: 'Autoclave sterilization at 134°C; inspect wire tension before each use.',
        commonVariants: ['Solid blade speculum', 'Fenestrated wire speculum'],
      },
      {
        name: '2.4 mm Keratome Blade',
        slug: 'keratome-blade',
        category: 'Cutting',
        description: 'A precision beveled micro-blade used to create a self-sealing clear corneal incision.',
        simpleDescription: 'A tiny, ultra-sharp blade used to make a small, self-sealing opening in the front of the eye.',
        howItIsUsed: 'Advanced into the peripheral cornea at a controlled angle to form a multi-planar tunnel.',
        handlingAndSterilization: 'Single-use sterile disposable blade; dispose of in a sharps container immediately after use.',
        commonVariants: ['2.2 mm keratome', '2.75 mm keratome'],
      },
      {
        name: 'Utrata Capsulorhexis Forceps',
        slug: 'utrata-capsulorhexis-forceps',
        category: 'Microsurgical',
        description: 'Fine-tipped cross-action forceps engineered for tearing a circular opening in the anterior lens capsule.',
        simpleDescription: 'Delicate tweezers used to make a smooth, round opening in the thin bag holding the eye lens.',
        howItIsUsed: 'Inserted through the corneal incision to grasp and guide the anterior capsule flap in a continuous circle.',
        handlingAndSterilization: 'Ultrasonic cleaning followed by steam sterilization; protect tips with silicone sleeves.',
        commonVariants: ['Curved shaft Utrata', 'Straight shaft Utrata'],
      },
      {
        name: 'Phacoemulsification Handpiece',
        slug: 'phacoemulsification-handpiece',
        category: 'Suction',
        description: 'An ultrasonic handpiece that fragments the cloudy lens nucleus while simultaneously irrigating and aspirating.',
        simpleDescription: 'A vibrating pen-like tool that breaks up the cloudy lens and gently suctions it out.',
        howItIsUsed: 'Guided into the anterior chamber to emulsify lens segments using controlled ultrasonic energy.',
        handlingAndSterilization: 'Flush irrigation/aspiration channels immediately after use; autoclave per manufacturer cycle.',
        commonVariants: ['Torsional phaco handpiece', 'Longitudinal phaco handpiece'],
      },
      {
        name: 'Sinskey Hook',
        slug: 'sinskey-hook',
        category: 'Microsurgical',
        description: 'A blunt-tipped micro-hook used to manipulate, rotate, and position the intraocular lens.',
        simpleDescription: 'A tiny blunt hook used to gently rotate and center the new artificial lens.',
        howItIsUsed: 'Engages the optic-haptic junction or positioning holes to dial the lens into the capsular bag.',
        handlingAndSterilization: 'Inspect tip under microscope for burrs; steam sterilize.',
        commonVariants: ['Straight Sinskey', 'Angled Sinskey'],
      },
      {
        name: 'IOL Injector Cartridge',
        slug: 'iol-injector-cartridge',
        category: 'Microsurgical',
        description: 'A delivery system that folds and inserts a flexible intraocular lens through a sub-3 mm incision.',
        simpleDescription: 'A small tube that folds and places the new artificial lens inside the eye.',
        howItIsUsed: 'Loaded with viscoelastic and the folded IOL, then advanced gently into the capsular bag.',
        handlingAndSterilization: 'Single-use sterile cartridge; reusable titanium handpiece is autoclaved.',
        commonVariants: ['Preloaded injector', 'Screw-style injector'],
      },
      {
        name: 'Irrigating-Aspirating (I/A) Cannula',
        slug: 'ia-cannula',
        category: 'Suction',
        description: 'A dual-lumen cannula used to remove residual cortical lens fibers and viscoelastic material.',
        simpleDescription: 'A fine suction tube that cleans out leftover lens pieces and gel from the eye.',
        howItIsUsed: 'Swept gently along the capsular bag equator while maintaining chamber stability with balanced salt solution.',
        handlingAndSterilization: 'Flush lumens with distilled water; autoclave.',
        commonVariants: ['Coaxial I/A', 'Bimanual I/A'],
      },
      {
        name: 'No. 15 Scalpel Blade',
        slug: 'no-15-scalpel',
        category: 'Cutting',
        description: 'A small curved surgical blade ideal for making short, precise skin incisions.',
        simpleDescription: 'A small, curved surgical knife used for precise skin cuts.',
        howItIsUsed: 'Mounted on a No. 3 Bard-Parker handle and drawn smoothly across the skin.',
        handlingAndSterilization: 'Single-use sterile blade; handle is autoclaved.',
        commonVariants: ['No. 11 blade', 'No. 10 blade'],
      },
      {
        name: 'Laparoscopic Trocar (5 mm / 10 mm)',
        slug: 'laparoscopic-trocar',
        category: 'Retracting',
        description: 'A hollow port with a valve that provides sealed access for laparoscopic instruments into the abdomen.',
        simpleDescription: 'A small tube placed through the belly wall so cameras and tools can enter without air leaking.',
        howItIsUsed: 'Inserted through a small skin incision after insufflation to establish working ports.',
        handlingAndSterilization: 'Disassemble valves for thorough cleaning or use single-use sterile trocars.',
        commonVariants: ['Bladeless optical trocar', 'Hasson blunt trocar'],
      },
      {
        name: 'Laparoscopic 30° Endoscope',
        slug: 'laparoscopic-endoscope',
        category: 'Imaging',
        description: 'A rigid fiber-optic camera with an angled lens providing magnified, angled visualization of the abdomen.',
        simpleDescription: 'A thin lighted camera that lets the surgeon see inside the abdomen on a screen.',
        howItIsUsed: 'Inserted through the umbilical trocar and rotated to view around organs.',
        handlingAndSterilization: 'Low-temperature plasma sterilization or high-level disinfection; never bend.',
        commonVariants: ['0° laparoscope', '45° laparoscope'],
      },
      {
        name: 'Maryland Dissecting Forceps',
        slug: 'maryland-dissector',
        category: 'Grasping',
        description: 'Curved, fine-tipped laparoscopic forceps used for blunt dissection and isolating blood vessels.',
        simpleDescription: 'Curved laparoscopic tweezers used to gently separate tissues and blood vessels.',
        howItIsUsed: 'Closed tips are inserted between tissue planes and gently spread apart.',
        handlingAndSterilization: 'Flush shaft port; steam sterilize.',
        commonVariants: ['Insulated monopolar Maryland', 'Non-insulated Maryland'],
      },
      {
        name: 'Laparoscopic Endoscopic Stapler',
        slug: 'endoscopic-stapler',
        category: 'Suturing',
        description: 'A mechanical device that places rows of titanium staples and divides tissue simultaneously.',
        simpleDescription: 'A surgical stapler that seals and cuts tissue cleanly at the same time.',
        howItIsUsed: 'Positioned across the base of the appendix, closed, and fired to seal and transect.',
        handlingAndSterilization: 'Single-patient-use sterile stapler with replaceable staple cartridges.',
        commonVariants: ['Vascular load (white)', 'Standard tissue load (blue)'],
      },
      {
        name: 'Metzenbaum Dissecting Scissors',
        slug: 'metzenbaum-scissors',
        category: 'Cutting',
        description: 'Long-handled, slender surgical scissors designed for cutting delicate soft tissues.',
        simpleDescription: 'Slender surgical scissors made for cutting soft, delicate tissue.',
        howItIsUsed: 'Held with thumb and ring finger for controlled, precise tissue division.',
        handlingAndSterilization: 'Autoclave with blades slightly open.',
        commonVariants: ['Curved Metzenbaum', 'Straight Metzenbaum'],
      },
      {
        name: 'Needle Holder (Mayo-Hegar)',
        slug: 'mayo-hegar-needle-holder',
        category: 'Suturing',
        description: 'A ratcheted clamp with cross-hatched jaws that securely grips curved surgical needles.',
        simpleDescription: 'A locking clamp that holds a surgical needle steady while stitching.',
        howItIsUsed: 'Grasps the needle two-thirds from the tip to drive sutures through tissue.',
        handlingAndSterilization: 'Inspect tungsten-carbide inserts for wear; autoclave unlocked.',
        commonVariants: ['Castroviejo needle holder', 'Olsen-Hegar needle holder'],
      },
      {
        name: 'Yankauer Suction Tip',
        slug: 'yankauer-suction-tip',
        category: 'Suction',
        description: 'A rigid, angled suction tube with a bulbous tip used to clear fluid and blood without damaging tissue.',
        simpleDescription: 'A sturdy suction wand used to clear fluid and keep the surgical area clean.',
        howItIsUsed: 'Connected to vacuum tubing and guided into pooled fluid.',
        handlingAndSterilization: 'Available as single-use sterile plastic or autoclavable stainless steel.',
        commonVariants: ['Poole suction tip', 'Frazier suction tip'],
      },
      {
        name: 'Babcock Tissue Forceps',
        slug: 'babcock-forceps',
        category: 'Grasping',
        description: 'Atraumatic, fenestrated grasping forceps with smooth rounded jaws for holding delicate tubular structures.',
        simpleDescription: 'Gentle rounded clamps used to hold soft organs like the intestine or appendix without crushing them.',
        howItIsUsed: 'Closed around tubular structures such as the appendix or fallopian tube for gentle traction.',
        handlingAndSterilization: 'Autoclave unlocked; inspect ratchet teeth.',
        commonVariants: ['Short Babcock', 'Laparoscopic Babcock'],
      },
      {
        name: 'DeBakey Atraumatic Forceps',
        slug: 'debakey-forceps',
        category: 'Grasping',
        description: 'Fine, non-crushing thumb forceps with longitudinal rib-like serrations for handling blood vessels and delicate tissue.',
        simpleDescription: 'Precision tweezers with gentle grooves for holding blood vessels safely.',
        howItIsUsed: 'Held like a pencil to stabilize tissue edges during dissection or suturing.',
        handlingAndSterilization: 'Ultrasonic clean and steam sterilize.',
        commonVariants: ['1.5 mm tip DeBakey', '2.0 mm tip DeBakey'],
      },
      {
        name: 'Kelly Hemostatic Forceps',
        slug: 'kelly-hemostat',
        category: 'Grasping',
        description: 'A ratcheted clamp with transverse serrations along the distal half of the jaws for occluding medium-sized blood vessels.',
        simpleDescription: 'A locking clamp used to pinch blood vessels shut and stop bleeding.',
        howItIsUsed: 'Clamped across a bleeding vessel prior to ligation or cautery.',
        handlingAndSterilization: 'Autoclave with ratchet open.',
        commonVariants: ['Curved Kelly', 'Straight Kelly'],
      },
      {
        name: 'Army-Navy Retractor',
        slug: 'army-navy-retractor',
        category: 'Retracting',
        description: 'A double-ended handheld retractor with different blade depths for retracting superficial wound edges.',
        simpleDescription: 'A sturdy metal hand tool used to hold skin and muscle back so the surgeon can see.',
        howItIsUsed: 'Held by an assistant to gently pull back skin and subcutaneous tissue.',
        handlingAndSterilization: 'Standard steam autoclave.',
        commonVariants: ['Parker retractor', 'Richardson retractor'],
      },
      {
        name: 'Vitrectomy Cutter (23G / 25G)',
        slug: 'vitrectomy-cutter',
        category: 'Microsurgical',
        description: 'A high-speed pneumatic guillotine cutter with integrated aspiration used to remove vitreous gel from the posterior segment.',
        simpleDescription: 'A tiny high-speed cutter that safely removes cloudy or pulling gel from the back of the eye.',
        howItIsUsed: 'Inserted through scleral trocars under microscope visualization to excise vitreous.',
        handlingAndSterilization: 'Single-use sterile disposable probe.',
        commonVariants: ['23-gauge cutter', '25-gauge cutter', '27-gauge cutter'],
      },
      {
        name: 'Endolaser Probe',
        slug: 'endolaser-probe',
        category: 'Imaging',
        description: 'A fiber-optic laser probe delivering targeted photocoagulation to the retina during vitreoretinal surgery.',
        simpleDescription: 'A thin light-laser probe used to seal retinal tears from inside the eye.',
        howItIsUsed: 'Directed toward retinal breaks to create chorioretinal adhesion.',
        handlingAndSterilization: 'Single-use sterile fiber-optic probe.',
        commonVariants: ['Curved endolaser', 'Illuminated endolaser'],
      },
    ];

    const instruments = await Instrument.insertMany(instrumentsData);
    const instBySlug = Object.fromEntries(instruments.map((i) => [i.slug, i._id]));

    // 2. Seed 2 Body Systems
    const [eyeSystem, digestiveSystem] = await BodySystem.insertMany([
      {
        name: 'Ophthalmic (Eye) System',
        slug: 'ophthalmic-system',
        description: 'The sensory system responsible for vision, comprising the globe, cornea, lens, retina, and optic nerve.',
        simpleDescription: 'The system of the body that lets us see, including the cornea, lens, and retina.',
        icon: 'Eye',
        order: 1,
      },
      {
        name: 'Digestive System',
        slug: 'digestive-system',
        description: 'The gastrointestinal tract and accessory organs responsible for breaking down food, absorbing nutrients, and eliminating waste.',
        simpleDescription: 'The organs that break down food, absorb nutrients, and remove waste.',
        icon: 'Stethoscope',
        order: 2,
      },
    ]);

    // 3. Seed Organs
    const [eyeOrgan, appendixOrgan] = await Organ.insertMany([
      {
        name: 'Human Eye',
        slug: 'human-eye',
        bodySystem: eyeSystem._id,
        description: 'A complex spherical sensory organ that focuses light onto the retina to produce visual signals.',
        simpleDescription: 'The organ that captures light and sends visual pictures to the brain.',
        functions: ['Light refraction', 'Image focusing', 'Phototransduction'],
      },
      {
        name: 'Appendix',
        slug: 'appendix',
        bodySystem: digestiveSystem._id,
        description: 'A narrow, blind-ended tubular pouch attached to the cecum in the lower right abdomen.',
        simpleDescription: 'A small finger-shaped pouch attached to the large intestine.',
        functions: ['Lymphoid tissue support', 'Gut microbiome reservoir'],
      },
    ]);

    eyeSystem.organs.push(eyeOrgan._id);
    digestiveSystem.organs.push(appendixOrgan._id);
    await Promise.all([eyeSystem.save(), digestiveSystem.save()]);

    // 4. Seed 6 Diseases
    const [cataract, glaucoma, appendicitis, retinalDetachment, cholelithiasis, pepticUlcer] = await Disease.insertMany([
      {
        name: 'Cataract',
        slug: 'cataract',
        bodySystem: eyeSystem._id,
        organ: eyeOrgan._id,
        overview: 'A progressive clouding of the natural crystalline lens of the eye, leading to decreased visual acuity and glare.',
        simpleOverview: 'Clouding of the eye’s natural lens that makes vision blurry or hazy.',
        causes: ['Age-related protein aggregation', 'UV radiation exposure', 'Ocular trauma', 'Long-term corticosteroid use'],
        symptoms: ['Blurred or cloudy vision', 'Glare and halos around lights', 'Faded color perception', 'Frequent prescription changes'],
        riskFactors: ['Advancing age', 'Diabetes mellitus', 'Smoking', 'Prolonged sunlight exposure'],
        diagnosis: 'Slit-lamp biomicroscopy, visual acuity testing, and dilated retinal examination.',
        treatmentOptions: ['Updated eyeglasses (early stage)', 'Phacoemulsification cataract surgery with IOL implantation'],
        complications: ['Severe vision loss if untreated', 'Secondary lens-induced glaucoma'],
        prevention: ['UV-blocking sunglasses', 'Smoking cessation', 'Blood sugar control'],
        references: ['American Academy of Ophthalmology (AAO) Preferred Practice Pattern'],
      },
      {
        name: 'Primary Open-Angle Glaucoma',
        slug: 'glaucoma',
        bodySystem: eyeSystem._id,
        organ: eyeOrgan._id,
        overview: 'A chronic optic neuropathy characterized by progressive retinal ganglion cell loss and visual field defects, often associated with elevated intraocular pressure.',
        simpleOverview: 'Damage to the optic nerve, usually from high fluid pressure inside the eye, which can slowly reduce side vision.',
        causes: ['Impaired aqueous humor outflow', 'Elevated intraocular pressure'],
        symptoms: ['Gradual loss of peripheral vision', 'Often asymptomatic in early stages'],
        riskFactors: ['Elevated intraocular pressure', 'Family history', 'Age over 60', 'Myopia'],
        diagnosis: 'Tonometry, gonioscopy, optic nerve head evaluation, and automated perimetry.',
        treatmentOptions: ['Topical prostaglandin analogs', 'Laser trabeculoplasty', 'Trabeculectomy'],
        complications: ['Irreversible blindness'],
        prevention: ['Regular dilated eye exams'],
        references: ['European Glaucoma Society Terminology and Guidelines'],
      },
      {
        name: 'Acute Appendicitis',
        slug: 'acute-appendicitis',
        bodySystem: digestiveSystem._id,
        organ: appendixOrgan._id,
        overview: 'Acute inflammation of the vermiform appendix, typically caused by luminal obstruction, requiring prompt surgical evaluation.',
        simpleOverview: 'Sudden painful swelling and infection of the appendix that usually needs surgery.',
        causes: ['Fecalith obstruction', 'Lymphoid hyperplasia', 'Parasitic or foreign body obstruction'],
        symptoms: ['Periumbilical pain migrating to right lower quadrant', 'Nausea and vomiting', 'Low-grade fever', 'Loss of appetite'],
        riskFactors: ['Adolescence and young adulthood', 'Low-fiber diet'],
        diagnosis: 'Clinical exam (McBurney point tenderness), CBC, ultrasound, or abdominal CT scan.',
        treatmentOptions: ['Laparoscopic appendectomy', 'Intravenous antibiotics'],
        complications: ['Appendiceal perforation', 'Peritonitis', 'Intra-abdominal abscess'],
        prevention: ['No guaranteed prevention; high-fiber diet may reduce risk'],
        references: ['WSES Jerusalem Guidelines for Diagnosis and Treatment of Acute Appendicitis'],
      },
      {
        name: 'Rhegmatogenous Retinal Detachment',
        slug: 'retinal-detachment',
        bodySystem: eyeSystem._id,
        organ: eyeOrgan._id,
        overview: 'Separation of the neurosensory retina from the underlying retinal pigment epithelium due to a retinal tear.',
        simpleOverview: 'The light-sensing layer at the back of the eye peels away from its support layer.',
        causes: ['Posterior vitreous detachment', 'Ocular trauma', 'High myopia'],
        symptoms: ['Sudden flashes of light', 'New floaters', 'Curtain or shadow over visual field'],
        riskFactors: ['Severe nearsightedness', 'Previous eye surgery', 'Family history'],
        diagnosis: 'Dilated indirect ophthalmoscopy and B-scan ocular ultrasound.',
        treatmentOptions: ['Pars plana vitrectomy', 'Scleral buckle', 'Pneumatic retinopexy'],
        complications: ['Permanent central vision loss if macula detaches'],
        prevention: ['Prompt evaluation of new flashes and floaters'],
        references: ['AAO Retinal Detachment Preferred Practice Pattern'],
      },
      {
        name: 'Symptomatic Cholelithiasis (Gallstones)',
        slug: 'cholelithiasis',
        bodySystem: digestiveSystem._id,
        overview: 'Formation of hardened cholesterol or pigment stones within the gallbladder causing biliary colic.',
        simpleOverview: 'Hardened stones in the gallbladder that can block bile flow and cause upper belly pain.',
        causes: ['Cholesterol supersaturation in bile', 'Gallbladder hypomotility'],
        symptoms: ['Right upper quadrant pain after fatty meals', 'Nausea', 'Bloating'],
        riskFactors: ['Obesity', 'Rapid weight loss', 'Female sex', 'Age over 40'],
        diagnosis: 'Right upper quadrant abdominal ultrasound and liver function tests.',
        treatmentOptions: ['Laparoscopic cholecystectomy', 'Dietary fat modification'],
        complications: ['Acute cholecystitis', 'Choledocholithiasis', 'Gallstone pancreatitis'],
        prevention: ['Gradual weight management', 'Balanced fiber-rich diet'],
        references: ['SAGES Guidelines for the Clinical Application of Laparoscopic Biliary Tract Surgery'],
      },
      {
        name: 'Peptic Ulcer Disease',
        slug: 'peptic-ulcer-disease',
        bodySystem: digestiveSystem._id,
        overview: 'Mucosal defects in the stomach or proximal duodenum extending through the muscularis mucosae.',
        simpleOverview: 'Sores in the lining of the stomach or upper small intestine.',
        causes: ['Helicobacter pylori infection', 'Chronic NSAID use'],
        symptoms: ['Burning epigastric pain', 'Indigestion', 'Nausea'],
        riskFactors: ['NSAIDs', 'Smoking', 'H. pylori infection'],
        diagnosis: 'Upper GI endoscopy (EGD) and H. pylori testing.',
        treatmentOptions: ['Proton pump inhibitors', 'H. pylori eradication therapy'],
        complications: ['GI bleeding', 'Perforation', 'Gastric outlet obstruction'],
        prevention: ['Limit NSAIDs', 'Treat H. pylori'],
        references: ['ACG Clinical Guideline: Management of Peptic Ulcer Disease'],
      },
    ]);

    // 5. Seed 4 Surgeries
    const [cataractSurgery, appendectomy, vitrectomy, cholecystectomy] = await Surgery.insertMany([
      {
        name: 'Phacoemulsification Cataract Surgery',
        slug: 'phacoemulsification-cataract-surgery',
        bodySystem: eyeSystem._id,
        linkedDiseases: [cataract._id],
        purpose: 'To remove the clouded natural lens and replace it with a clear artificial intraocular lens (IOL) to restore vision.',
        simplePurpose: 'To take out the cloudy natural lens and put in a clear artificial lens.',
        indications: ['Visually significant cataract affecting daily activities', 'Lens-induced glaucoma'],
        contraindications: ['Active ocular infection (e.g., endophthalmitis)', 'Uncontrolled severe systemic illness'],
        preOpPreparation: [
          'Biometry measurements to calculate IOL power',
          'Pupillary dilation with mydriatic drops',
          'Topical anesthetic and povidone-iodine antisepsis',
        ],
        anesthesiaType: 'Topical or peribulbar local anesthesia',
        difficultyLevel: 'Intermediate',
        estimatedStudyTime: 25,
        steps: [
          {
            order: 1,
            title: 'Draping and Speculum Placement',
            explanation: 'After sterile prep, the Barraquer eye speculum is placed to gently retract the eyelids and expose the cornea.',
            simpleExplanation: 'The eye area is cleaned and a small spring clip holds the eyelids open.',
            instrumentsUsed: [instBySlug['barraquer-eye-speculum']],
            commonMistakes: ['Excessive pressure on the globe during speculum insertion'],
            safetyPoints: ['Ensure eyelashes are completely covered by sterile drape'],
          },
          {
            order: 2,
            title: 'Clear Corneal Incision',
            explanation: 'A 2.4 mm keratome blade creates a self-sealing tri-planar corneal tunnel into the anterior chamber.',
            simpleExplanation: 'A tiny, self-sealing opening is made at the edge of the cornea.',
            instrumentsUsed: [instBySlug['keratome-blade']],
            commonMistakes: ['Making the tunnel too short, causing wound leakage'],
            safetyPoints: ['Maintain anterior chamber depth with viscoelastic'],
          },
          {
            order: 3,
            title: 'Continuous Curvilinear Capsulorhexis',
            explanation: 'Utrata forceps are used to tear a smooth, circular 5.0–5.5 mm opening in the anterior lens capsule.',
            simpleExplanation: 'A smooth round window is made in the thin bag holding the lens.',
            instrumentsUsed: [instBySlug['utrata-capsulorhexis-forceps']],
            commonMistakes: ['Radial tear extending toward the equator'],
            safetyPoints: ['Keep the anterior chamber pressurized with viscoelastic'],
          },
          {
            order: 4,
            title: 'Phacoemulsification & Cortex Removal',
            explanation: 'The ultrasonic phaco handpiece fragments and aspirates the lens nucleus, followed by I/A cannula cleanup of residual cortex.',
            simpleExplanation: 'The cloudy lens is broken up with sound waves and gently suctioned out.',
            instrumentsUsed: [instBySlug['phacoemulsification-handpiece'], instBySlug['ia-cannula']],
            commonMistakes: ['Posterior capsule rupture from excessive vacuum'],
            safetyPoints: ['Keep phaco tip visible in the central safe zone'],
          },
          {
            order: 5,
            title: 'Intraocular Lens (IOL) Implantation',
            explanation: 'A folded IOL is injected into the capsular bag and centered using a Sinskey hook.',
            simpleExplanation: 'The new clear artificial lens is folded, placed inside, and centered.',
            instrumentsUsed: [instBySlug['iol-injector-cartridge'], instBySlug['sinskey-hook']],
            commonMistakes: ['Placing a haptic outside the capsular bag'],
            safetyPoints: ['Remove all viscoelastic after IOL positioning to prevent pressure spikes'],
          },
        ],
        postOpCare: [
          'Use prescribed antibiotic and steroid eye drops',
          'Wear protective eye shield while sleeping for 1 week',
          'Avoid rubbing the eye or heavy lifting',
        ],
        risks: ['Posterior capsule opacification', 'Endophthalmitis (rare)', 'Cystoid macular edema'],
        recoveryTimeline: 'Visual improvement within 24–48 hours; full stabilization in 4–6 weeks.',
        quiz: [
          {
            type: 'mcq',
            question: 'Which instrument is used to create the circular opening in the anterior lens capsule?',
            options: ['Sinskey Hook', 'Utrata Capsulorhexis Forceps', 'Barraquer Speculum', 'Keratome Blade'],
            correctAnswer: 'Utrata Capsulorhexis Forceps',
            hint: 'Think of delicate cross-action forceps.',
            explanation: 'Utrata forceps are specifically designed for continuous curvilinear capsulorhexis.',
          },
          {
            type: 'true_false',
            question: 'Viscoelastic should be left inside the anterior chamber at the end of cataract surgery.',
            options: ['True', 'False'],
            correctAnswer: 'False',
            hint: 'Consider what happens to intraocular pressure.',
            explanation: 'Residual viscoelastic can block trabecular outflow and cause postoperative IOP spikes.',
          },
        ],
      },
      {
        name: 'Laparoscopic Appendectomy',
        slug: 'laparoscopic-appendectomy',
        bodySystem: digestiveSystem._id,
        linkedDiseases: [appendicitis._id],
        purpose: 'Minimally invasive removal of an inflamed appendix to prevent perforation and peritonitis.',
        simplePurpose: 'Removing an infected appendix through tiny keyhole cuts.',
        indications: ['Acute appendicitis', 'Recurrent appendicitis'],
        contraindications: ['Uncorrectable coagulopathy', 'Severe cardiopulmonary instability'],
        preOpPreparation: ['NPO status', 'IV fluid resuscitation', 'Broad-spectrum prophylactic antibiotics'],
        anesthesiaType: 'General endotracheal anesthesia',
        difficultyLevel: 'Beginner',
        estimatedStudyTime: 20,
        steps: [
          {
            order: 1,
            title: 'Skin Incision & Trocar Placement',
            explanation: 'A No. 15 scalpel creates small port incisions; trocars are placed and pneumoperitoneum is established.',
            simpleExplanation: 'Small keyhole cuts are made and hollow ports are placed.',
            instrumentsUsed: [instBySlug['no-15-scalpel'], instBySlug['laparoscopic-trocar']],
            commonMistakes: ['Injury to epigastric vessels during lateral port placement'],
            safetyPoints: ['Insert lateral trocars under direct camera visualization'],
          },
          {
            order: 2,
            title: 'Diagnostic Laparoscopy',
            explanation: 'A 30° laparoscope inspects the abdominal cavity and confirms appendiceal inflammation.',
            simpleExplanation: 'The camera looks inside to locate the swollen appendix.',
            instrumentsUsed: [instBySlug['laparoscopic-endoscope']],
            commonMistakes: ['Missing concomitant pelvic pathology'],
            safetyPoints: ['Maintain intra-abdominal pressure around 12–15 mmHg'],
          },
          {
            order: 3,
            title: 'Mesoappendix Dissection',
            explanation: 'Maryland dissecting forceps isolate the mesoappendix and appendiceal artery.',
            simpleExplanation: 'The tissue and blood vessel attached to the appendix are carefully separated.',
            instrumentsUsed: [instBySlug['maryland-dissector']],
            commonMistakes: ['Thermal injury to adjacent cecum'],
            safetyPoints: ['Confirm hemostasis of the appendiceal artery'],
          },
          {
            order: 4,
            title: 'Appendiceal Division & Extraction',
            explanation: 'An endoscopic stapler seals and divides the base of the appendix, followed by specimen retrieval and suction.',
            simpleExplanation: 'A surgical stapler seals and cuts the appendix free, and it is removed.',
            instrumentsUsed: [instBySlug['endoscopic-stapler'], instBySlug['yankauer-suction-tip']],
            commonMistakes: ['Leaving an overly long appendiceal stump'],
            safetyPoints: ['Place specimen in a retrieval bag to prevent wound contamination'],
          },
        ],
        postOpCare: ['Early ambulation', 'Advance diet as tolerated', 'Monitor port sites for infection'],
        risks: ['Surgical site infection', 'Intra-abdominal abscess', 'Bleeding'],
        recoveryTimeline: 'Discharge within 24 hours for uncomplicated cases; full activity in 1–2 weeks.',
        quiz: [
          {
            type: 'mcq',
            question: 'Which instrument simultaneously seals and divides the base of the appendix?',
            options: ['Maryland Dissector', 'Endoscopic Stapler', 'Yankauer Suction', 'No. 15 Scalpel'],
            correctAnswer: 'Endoscopic Stapler',
            hint: 'It places rows of titanium staples.',
            explanation: 'The laparoscopic endoscopic stapler fires rows of staples while dividing tissue.',
          },
        ],
      },
      {
        name: 'Pars Plana Vitrectomy',
        slug: 'pars-plana-vitrectomy',
        bodySystem: eyeSystem._id,
        linkedDiseases: [retinalDetachment._id],
        purpose: 'Microsurgical removal of vitreous gel to relieve retinal traction and reattach the retina.',
        simplePurpose: 'Removing the gel inside the back of the eye so the retina can be flattened and sealed.',
        indications: ['Rhegmatogenous retinal detachment', 'Non-clearing vitreous hemorrhage'],
        contraindications: ['Active ocular infection'],
        preOpPreparation: ['Dilated fundus exam', 'Pupillary dilation', 'Peribulbar block'],
        anesthesiaType: 'Peribulbar or general anesthesia',
        difficultyLevel: 'Advanced',
        estimatedStudyTime: 30,
        steps: [
          {
            order: 1,
            title: 'Microcannula Trocar Placement',
            explanation: 'Three 23G/25G valved trocars are placed 3.5–4 mm posterior to the limbus.',
            simpleExplanation: 'Three tiny ports are placed on the white of the eye.',
            instrumentsUsed: [instBySlug['barraquer-eye-speculum']],
            commonMistakes: ['Incorrect distance from limbus'],
            safetyPoints: ['Verify infusion cannula tip is in the vitreous cavity before turning on fluid'],
          },
          {
            order: 2,
            title: 'Core & Peripheral Vitrectomy',
            explanation: 'The high-speed vitrectomy cutter removes central and peripheral vitreous traction.',
            simpleExplanation: 'The tiny cutter removes the pulling gel safely.',
            instrumentsUsed: [instBySlug['vitrectomy-cutter']],
            commonMistakes: ['Iatrogenic retinal break'],
            safetyPoints: ['Use high cut rates near the mobile retina'],
          },
          {
            order: 3,
            title: 'Endolaser Photocoagulation',
            explanation: 'An endolaser probe surrounds retinal tears with laser spots to create chorioretinal adhesion.',
            simpleExplanation: 'A tiny laser seals the tear in the retina.',
            instrumentsUsed: [instBySlug['endolaser-probe']],
            commonMistakes: ['Over-treating near the macula'],
            safetyPoints: ['Confirm retinal flattening before laser application'],
          },
        ],
        postOpCare: ['Maintain prescribed head positioning', 'Use antibiotic and steroid drops'],
        risks: ['Cataract progression', 'Elevated IOP', 'Recurrent detachment'],
        recoveryTimeline: '2–6 weeks depending on gas tamponade.',
        quiz: [
          {
            type: 'mcq',
            question: 'Which instrument is used to seal retinal tears from inside the eye during vitrectomy?',
            options: ['Sinskey Hook', 'Endolaser Probe', 'Keratome Blade', 'Kelly Hemostat'],
            correctAnswer: 'Endolaser Probe',
            hint: 'It delivers targeted photocoagulation.',
            explanation: 'The endolaser probe applies laser photocoagulation around retinal breaks.',
          },
        ],
      },
      {
        name: 'Laparoscopic Cholecystectomy',
        slug: 'laparoscopic-cholecystectomy',
        bodySystem: digestiveSystem._id,
        linkedDiseases: [cholelithiasis._id],
        purpose: 'Minimally invasive removal of the gallbladder for symptomatic gallstones.',
        simplePurpose: 'Removing the gallbladder through small keyhole cuts.',
        indications: ['Symptomatic cholelithiasis', 'Acute cholecystitis'],
        contraindications: ['Uncorrectable coagulopathy', 'Suspected gallbladder carcinoma'],
        preOpPreparation: ['NPO status', 'Prophylactic antibiotics', 'DVT prophylaxis'],
        anesthesiaType: 'General endotracheal anesthesia',
        difficultyLevel: 'Intermediate',
        estimatedStudyTime: 25,
        steps: [
          {
            order: 1,
            title: 'Port Placement & Pneumoperitoneum',
            explanation: 'Four laparoscopic trocars are placed after establishing CO2 pneumoperitoneum.',
            simpleExplanation: 'Small keyhole ports are placed in the upper abdomen.',
            instrumentsUsed: [instBySlug['no-15-scalpel'], instBySlug['laparoscopic-trocar'], instBySlug['laparoscopic-endoscope']],
            commonMistakes: ['Vascular injury on initial entry'],
            safetyPoints: ['Insert ports under direct vision'],
          },
          {
            order: 2,
            title: 'Critical View of Safety',
            explanation: 'Maryland dissector clears Calot triangle until only the cystic duct and artery enter the gallbladder.',
            simpleExplanation: 'The two tubes leading to the gallbladder are clearly identified before cutting.',
            instrumentsUsed: [instBySlug['maryland-dissector'], instBySlug['babcock-forceps']],
            commonMistakes: ['Misidentifying the common bile duct'],
            safetyPoints: ['Always achieve the Critical View of Safety before clipping'],
          },
        ],
        postOpCare: ['Early ambulation', 'Low-fat diet initially'],
        risks: ['Bile duct injury', 'Bleeding', 'Port-site infection'],
        recoveryTimeline: '1–2 weeks for full return to normal activities.',
        quiz: [
          {
            type: 'true_false',
            question: 'Achieving the Critical View of Safety helps prevent bile duct injury.',
            options: ['True', 'False'],
            correctAnswer: 'True',
            hint: 'It confirms the cystic duct and artery anatomy.',
            explanation: 'The Critical View of Safety is the standard method to avoid misidentifying the common bile duct.',
          },
        ],
      },
    ]);

    // Link surgeries back to diseases
    cataract.relatedSurgeries.push(cataractSurgery._id);
    appendicitis.relatedSurgeries.push(appendectomy._id);
    retinalDetachment.relatedSurgeries.push(vitrectomy._id);
    cholelithiasis.relatedSurgeries.push(cholecystectomy._id);
    await Promise.all([cataract.save(), appendicitis.save(), retinalDetachment.save(), cholelithiasis.save()]);

    // 6. Seed Sample Users (1 Student, 1 Admin)
    await User.create([
      {
        name: 'Alex Rivera (Student)',
        email: 'student@surgilearn.edu',
        password: 'student123',
        role: 'student',
        badges: ['First Steps'],
        streak: { current: 1, longest: 1, lastStudyDate: new Date() },
      },
      {
        name: 'Dr. Jordan Lee (Admin)',
        email: 'admin@surgilearn.edu',
        password: 'admin123',
        role: 'admin',
      },
    ]);

    console.log('Seed completed successfully!');
    console.log('Summary: 2 Body Systems, 2 Organs, 3 Diseases, 2 Surgeries, 15 Instruments, 2 Users');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();
