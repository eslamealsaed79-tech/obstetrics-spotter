'use strict';
// Course-aligned revision notes. **...** marks selected high-yield exam terms.
const OPS_GROUPS = [
  {
    "id": "8",
    "title": "Traction & Correction",
    "ar": "سكشن 8 • تصحيح وضع الجنين"
  },
  {
    "id": "9",
    "title": "Fetotomy",
    "ar": "سكشن 9 • تقطيع الجنين الميت"
  },
  {
    "id": "10",
    "title": "Caesarean Section",
    "ar": "سكشن 10 • القيصرية"
  },
  {
    "id": "extra",
    "title": "Related Operations",
    "ar": "سكشن 6 ومحاضرة 6 • العمليات المرتبطة"
  }
];
const OP_CARDS = [
{
  "id": "traction",
  "g": "8",
  "title": "Traction (forced extraction)",
  "ar": "الشد أو السحب",
  "def": "Withdrawal of the fetus from the dam through the **birth canal** by controlled **external traction**.",
  "ind": "Normal PPP with inefficient labor (**uterine inertia**); Relative or absolute fetal oversize (**feto-pelvic disproportion**) when vaginal delivery is feasible; Mild incomplete dilation of cervix, vagina or vulva; After correction of **abnormal PPP**.",
  "steps": [
    "Assess fetal viability, **PPP**, dilation and fetal size relative to the pelvis.",
    "Apply **posterior epidural anesthesia**; wash the perineum and tail with warm water and soap, then mild antiseptic.",
    "Apply **zinc oxide ointment** to the operator’s hands and external genitalia (lubricant and astringent; reduces edema in the course).",
    "Introduce warm **artificial fetal fluids** via uterine pump or tube if needed; lubrication may be unnecessary if the amnion is intact.",
    "Fix ropes or chains just above the **fetlock joints** (metacarpo-/metatarsophalangeal joints); locks on the volar/plantar aspects. Loop each fetal part separately.",
    "Maintain head alignment with suitable head fixation; the course describes a **head snare** over the poll, below the ears and secured in the mouth, and reserves short eye hooks for a dead fetus.",
    "Assistants apply traction under the operator’s direction. In anterior presentation, advance one shoulder before the other to **reduce shoulder diameter**.",
    "Start on the **more ventral limb** while maintaining fetal tilting. Hold it when progress stops, then pull the other limb.",
    "Continue **alternate traction** until the shoulders are delivered; then apply simultaneous traction to both limbs.",
    "Use the **tilting position**: hips at about 45° to the pelvic inlet (rotate the delivered fetus as needed, up to 90°); one trochanter enters first.",
    "In posterior presentation, maintain about **45° tilt**, beginning with the more ventral limb.",
    "Direction: initially **parallel to the dam’s spine**, then increasingly **ventral** after head and shoulders (anterior) or fetal pelvis (posterior) are delivered.",
    "Apply traction synchronously with the dam’s **expulsive efforts**.",
    "Maintain head–forelimb alignment: head too far ahead causes **elbow flexion**; feet too far ahead cause **neck deviation**.",
    "Protect the **dorsal commissure and perineum** with flat hands during delivery of head, shoulders and hips; guide progress through cervix. Stop if resistance or lack of progression indicates obstruction."
  ],
  "tip": "احفظ: فحص → Epidural → Wash → Zinc oxide → Fetal fluids → Fixation → **Alternate traction** → Both limbs → **45° tilt** → Parallel then ventral → Contractions → Perineal protection.",
  "images": [
    {
      "src": "assets/ops-8-9-1.webp",
      "caption": "Alternate traction: one shoulder at a time — S8 p.9"
    },
    {
      "src": "assets/ops-8-11-1.webp",
      "caption": "Alignment of the forelimbs and head — S8 p.11"
    },
    {
      "src": "assets/ops-8-11-3.webp",
      "caption": "Direction of traction — S8 p.11"
    },
    {
      "src": "assets/ops-8-11-4.webp",
      "caption": "Delivery through the pelvic canal — S8 p.11"
    }
  ],
  "source": "Section 8 • pp. 9–11",
  "notes": [
    "Artificial fetal-fluid examples in the course: paraffin oil and linseed preparations.",
    "The **shoulder and hip diameters** are reduced by allowing one side to enter first. Curving the fetus stretches dorsal muscles and relaxes ventral muscles."
  ]
},
{
  "id": "repulsion",
  "g": "8",
  "title": "Repulsion (retropulsion)",
  "ar": "ترجيع الجنين لجوا",
  "def": "Pushing the fetus from the **narrow pelvic canal** back into the roomy uterus to obtain space for manipulation.",
  "ind": "Correction of abnormal **position** or **posture**.",
  "steps": [
    "Position the dam **standing** when possible; alternatively lateral recumbency with legs extended. Sternal recumbency makes repulsion difficult.",
    "Provide adequate **lubrication** and use the operator’s arm or a **crutch repeller**.",
    "Guard the crutch part with the operator’s hand while force is applied.",
    "**Anterior presentation:** place the hand/crutch between shoulder and chest, or across the chest beneath the neck.",
    "**Posterior presentation:** place it on the fetal perineal region over the **ischial arch**.",
    "Repel the fetus into the uterus to create room; withdraw or reposition a slipped repeller immediately to prevent **uterine perforation**.",
    "Correct the abnormal PPP before traction."
  ],
  "tip": "Anterior = **shoulder/chest**، Posterior = **perineum/ischial arch**. الهدف مساحة للحركة مش سحب الجنين.",
  "images": [
    {
      "src": "assets/station-085.webp",
      "caption": "Repulsion of the fetus — S8 p.12"
    },
    {
      "src": "assets/station-075.webp",
      "caption": "Crutch repeller — S8 p.4"
    }
  ],
  "source": "Section 8 • p.12"
},
{
  "id": "rotation",
  "g": "8",
  "title": "Rotation",
  "ar": "تصحيح الـ Position",
  "def": "Turning the fetus around its **longitudinal axis** to restore **dorso-sacral position**.",
  "ind": "Abnormal position: **dorso-iliac** or **dorso-pubic**.",
  "steps": [
    "**Dorso-iliac:** lubricate fetus and birth canal; repulsion is not always necessary but may help.",
    "Apply **caudal and downward traction** to the extremities and rotate dorsally using the operator’s hand.",
    "A **torsion fork or torsion hook** may be used after adequate lubrication and repulsion.",
    "**Dorso-pubic:** repel the fetal body out of the pelvis, leaving the limbs within the pelvic cavity.",
    "Secure chains at the fetlocks; two assistants apply **cross-traction**.",
    "One limb is guided upward → horizontally to either side → downward; the other passes obliquely underneath it.",
    "The operator supports the **withers/body**, lifts toward the pelvic brim and uses the pelvis as a fulcrum to turn the fetus.",
    "**Posterior presentation:** similar rotation, with the hand/arm beneath the fetal buttocks.",
    "Confirm the normal dorso-sacral position before traction."
  ],
  "tip": "Rotation = **Position**، محور longitudinal. Iliac: lubrication + caudal traction + hand rotation. Pubic: **repulsion, cross-traction, pelvic fulcrum**.",
  "images": [
    {
      "src": "assets/station-086.webp",
      "caption": "Rotation with a torsion fork — S8 p.13"
    },
    {
      "src": "assets/station-062.webp",
      "caption": "Dorso-pubic position — S7 p.12"
    },
    {
      "src": "assets/station-074.webp",
      "caption": "Torsion fork — S8 p.4"
    }
  ],
  "source": "Section 8 • p.13"
},
{
  "id": "version",
  "g": "8",
  "title": "Version",
  "ar": "تصحيح الـ Presentation",
  "def": "Turning the fetus on its **transverse axis** into anterior or posterior longitudinal presentation.",
  "ind": "Correction of **transverse or vertical presentation**, especially in the mare (rare in cows).",
  "steps": [
    "Obtain adequate room and lubrication.",
    "Apply **repulsion** to the cranial or caudal end and **traction** to the opposite end (two antagonistic forces).",
    "Convert the transverse/vertical presentation to a **longitudinal presentation**.",
    "Prefer posterior longitudinal presentation when feasible to avoid complication by **head and neck deviation**.",
    "Confirm normal position and posture before assisted extraction."
  ],
  "tip": "Version = تغيير **Presentation**. Repulsion of one end + traction of the other. Posterior preferred لو ينفع.",
  "images": [
    {
      "src": "assets/station-040.webp",
      "caption": "Dorso-transverse presentation — S7 p.3"
    },
    {
      "src": "assets/station-041.webp",
      "caption": "Ventro-transverse presentation — S7 p.3"
    },
    {
      "src": "assets/station-039.webp",
      "caption": "Longitudinal presentation — S7 p.2"
    }
  ],
  "source": "Section 8 • p.14; Section 7 • pp.2–3"
},
{
  "id": "knee",
  "g": "8",
  "title": "Correction of knee (carpal) flexion",
  "ar": "فرد مفصل الركبة الأمامية",
  "def": "Correction of flexion of the **carpal (knee) joint** of the forelimb.",
  "ind": "Anterior presentation with unilateral or bilateral knee flexion.",
  "steps": [
    "Secure head alignment; the course places the rope loop knot **under the chin**, not on the lower jaw, to protect it from fracture.",
    "Apply two **antagonistic forces**: repel the fetal body to gain space while guiding the head toward the birth canal with the secured head rope (course: traction on the rope fixed at the lower jaw; avoid harmful pressure on the jaw).",
    "Grasp the claws of the flexed limb; keep the **back of the hand toward the uterine wall**. Use right hand for left limb and vice versa.",
    "Flex and hold the limb at the **fetlock** to shorten its effective length.",
    "Cup the hoof, then make a **semicircular movement** to bring it over the pelvic brim.",
    "Extend the forelimb; confirm head and limb alignment before traction."
  ],
  "tip": "**Under chin → two antagonistic forces → claws in hand → fetlock flexion → semicircle**. احمي الرحم باليد.",
  "images": [
    {
      "src": "assets/station-060.webp",
      "caption": "Bilateral carpal flexion — S7 p.10"
    },
    {
      "src": "assets/ops-8-15-1.webp",
      "caption": "Sequence of correction of forelimb flexion — S8 p.15"
    }
  ],
  "source": "Section 8 • pp.14–15"
},
{
  "id": "elbow",
  "g": "8",
  "title": "Correction of elbow flexion",
  "ar": "فرد الكوع",
  "def": "Incomplete extension of the elbow; the **olecranon** is wedged at the pelvic brim.",
  "ind": "The fetal nose is at or below the **fetlock joints**, instead of the middle of the metacarpal bones.",
  "steps": [
    "Identify the olecranon wedged against the **pelvic brim**.",
    "Apply controlled traction to the limb in an **obliquely upward direction** to lift the olecranon over the pelvic brim.",
    "Place the hand beneath the olecranon, elevate it and extend the limb as traction is applied.",
    "Recheck the normal relationship between nose and forelimbs."
  ],
  "tip": "**Nose at fetlock + olecranon wedged**. علاجها upward traction مع رفع الكوع.",
  "images": [
    {
      "src": "assets/station-051.webp",
      "caption": "Elbow flexion — S7 p.7"
    },
    {
      "src": "assets/ops-8-15-1.webp",
      "caption": "Forelimb flexion correction sequence — S8 p.15"
    }
  ],
  "source": "Section 8 • p.15"
},
{
  "id": "shoulder",
  "g": "8",
  "title": "Correction of shoulder flexion",
  "ar": "فرد الرجل الأمامية المحتبسة بالكامل",
  "def": "Complete retention of a forelimb at the **shoulder joint**.",
  "ind": "Bilateral shoulder flexion is **butt presentation**.",
  "steps": [
    "Repel and lubricate the fetus to obtain sufficient room.",
    "Take the **radius and ulna** of the flexed limb in the hand.",
    "Pull gently forward to convert shoulder flexion to **knee flexion**, protecting the uterus from rupture.",
    "Correct knee flexion: shorten at fetlock, cup hoof, extend using a semicircular movement.",
    "Confirm restored extension before traction."
  ],
  "tip": "**Shoulder → knee → extension**. أول نقطة مميزة radius & ulna.",
  "images": [
    {
      "src": "assets/station-050.webp",
      "caption": "Shoulder flexion — S7 p.7"
    },
    {
      "src": "assets/station-057.webp",
      "caption": "Bilateral shoulder flexion / butt presentation — S7 p.8"
    },
    {
      "src": "assets/ops-8-15-1.webp",
      "caption": "Forelimb correction sequence — S8 p.15"
    }
  ],
  "source": "Section 8 • p.15"
},
{
  "id": "hip",
  "g": "8",
  "title": "Correction of hip flexion",
  "ar": "فرد الرجل الخلفية المحتبسة",
  "def": "Retention of the hindlimb due to flexion at the **hip joint**.",
  "ind": "Posterior presentation; bilateral hip flexion is **breech presentation**.",
  "steps": [
    "Repel the fetus to obtain room.",
    "Bring the retained hindlimb forward into the pelvic canal by converting **hip flexion into hock flexion**.",
    "Correct the hock using the same principles as forelimb knee flexion.",
    "Protect the hoof from contacting the uterine wall, shorten the limb and extend it.",
    "Repeat for the other limb if needed and check normal PPP before traction."
  ],
  "tip": "**Hip → hock → extension**. Breech = bilateral HIP flexion.",
  "images": [
    {
      "src": "assets/station-053.webp",
      "caption": "Hip flexion — S7 p.7"
    },
    {
      "src": "assets/station-058.webp",
      "caption": "Breech presentation — S7 p.8"
    },
    {
      "src": "assets/ops-8-16-1.webp",
      "caption": "Hindlimb correction sequence — S8 p.16"
    }
  ],
  "source": "Section 8 • p.16"
},
{
  "id": "hock",
  "g": "8",
  "title": "Correction of hock flexion",
  "ar": "تصحيح ثني العرقوب",
  "def": "Correction of a retained hindlimb flexed at the **hock (tarsal) joint**.",
  "ind": "Posterior presentation with unilateral or bilateral hock flexion.",
  "steps": [
    "Repel and lubricate to create sufficient room.",
    "Use the same rules as correcting **knee flexion** in a forelimb.",
    "Flex further at the hock and fetlock to shorten the limb and grasp the hoof.",
    "Cup the hoof with the hand protecting the uterus; guide it over the pelvic brim.",
    "Extend the hindlimb in the birth canal and recheck normal posture."
  ],
  "tip": "**Same principle as knee flexion** بس في hindlimb.",
  "images": [
    {
      "src": "assets/station-061.webp",
      "caption": "Bilateral hock flexion — S7 p.11"
    },
    {
      "src": "assets/ops-8-16-1.webp",
      "caption": "Hindlimb flexion correction sequence — S8 p.16"
    }
  ],
  "source": "Section 8 • p.16"
},
{
  "id": "dorsal-head",
  "g": "8",
  "title": "Correction of dorsal head deviation",
  "ar": "الرأس راجعة لفوق",
  "def": "Dorsal deviation of the fetal head and neck.",
  "steps": [
    "Provide space through **repulsion of the fetus**.",
    "The head usually comes **downward**; guide it into the normal extended posture.",
    "Confirm normal head/limb alignment before extraction."
  ],
  "tip": "أسهل نوع غالباً: **Repulsion → head downward**.",
  "images": [
    {
      "src": "assets/station-048.webp",
      "caption": "Dorsal deviation of head and neck — S7 p.6"
    }
  ],
  "source": "Section 8 • p.17"
},
{
  "id": "lateral-head",
  "g": "8",
  "title": "Correction of lateral head deviation",
  "ar": "الرأس والرقبة ناحية الجنب",
  "def": "Lateral deviation of the fetal head and neck away from the pelvic inlet.",
  "steps": [
    "If the cow is lying down, use **lateral recumbency** with hindquarters higher than forequarters.",
    "The fetal head should be in the **upper flank** above the fetal body.",
    "Provide lubrication and secure the head atraumatically; the course describes a loop with its ring **under the chin**, not on the lower jaw.",
    "Apply **two antagonistic forces**: repel fetal body cranially while guiding the head toward the pelvic inlet.",
    "Restore normal head and neck extension and check the forelimbs before traction."
  ],
  "tip": "**Upper flank + under chin + two antagonistic forces**. الجسم لجوا والرأس لقدام.",
  "images": [
    {
      "src": "assets/station-049.webp",
      "caption": "Lateral deviation — S7 p.6"
    },
    {
      "src": "assets/station-087.webp",
      "caption": "Steps of lateral head deviation correction — S8 p.17"
    }
  ],
  "source": "Section 8 • p.17"
},
{
  "id": "ventral-head",
  "g": "8",
  "title": "Correction of ventral head deviation",
  "ar": "انحراف الرأس لتحت: Vertex / Poll / Nape",
  "def": "Downward deviation of the fetal head: **Vertex** (mild), **Poll** (moderate), **Nape/Head-breast** (severe).",
  "steps": [
    "**Vertex:** nose caught against the pelvis; forehead enters the pelvic inlet.",
    "Provide **epidural anesthesia** and sufficient artificial fetal fluid.",
    "In vertex posture, gently repel the head with the operator’s thumb, restore normal extension and apply controlled traction.",
    "**Poll/nape:** head, neck, ears and forehead are held between the forelimbs.",
    "Standing cow: apply epidural and intrauterine artificial fetal fluids; **repel one forelimb** into the uterus to obtain room.",
    "Rotate the head laterally, then bring it **upward and forward over the pelvic brim**.",
    "Re-extend the forelimb and deliver after the posture is corrected.",
    "In a cast cow (course alternative): epidural before casting, adequate fluid, **repel both forelimbs**, and dorsal recumbency facilitates head extension."
  ],
  "tip": "Vertex = **thumb repulsion**. Poll/Nape: standing → one leg; cast → both legs. الرأس lateral ثم upward & forward.",
  "images": [
    {
      "src": "assets/station-045.webp",
      "caption": "Vertex — mild — S7 p.6"
    },
    {
      "src": "assets/station-046.webp",
      "caption": "Poll — moderate — S7 p.6"
    },
    {
      "src": "assets/station-047.webp",
      "caption": "Nape — severe — S7 p.6"
    },
    {
      "src": "assets/ops-8-18-2.webp",
      "caption": "Correction: first stages — S8 p.18"
    },
    {
      "src": "assets/ops-8-18-1.webp",
      "caption": "Correction: final stages — S8 p.18"
    }
  ],
  "source": "Section 8 • p.18",
  "notes": [
    "Downward head deviation is described in all species except swine in the course."
  ]
},
{
  "id": "fetotomy-prep",
  "g": "9",
  "title": "Fetotomy: indications & preparation",
  "ar": "التحضير واختيار الـ Fetotomy",
  "def": "Division of a **dead fetus in utero** into parts to decrease its size and permit vaginal extraction. **Partial fetotomy**: standing or recumbent dam; **total fetotomy**: recumbent dam in the course.",
  "ind": "**Oversized dead fetus** (absolute/relative); **Uncorrectable abnormal PPP** due to limited pelvic space; Dead fetus within a narrow birthway; **First-degree deficient cervical dilation**, when accessible; **Fetal emphysema**; Hydropic fetus (**hydrocephalus, anasarca**); Fetal anomalies preventing extraction.",
  "contra": "**Live fetus**; Extreme narrowing of bony birthway; **Second- or third-degree deficient cervical dilation**; Rupture of birthway (especially ventral floor); **Severe hemorrhage**; **Severe sepsis** (toxemia, septicemia, endotoxemia); Very poor maternal prognosis.",
  "steps": [
    "Confirm **fetal death**, accessibility and maternal suitability; select partial or total technique.",
    "Prepare **three buckets**: warm water, mild antiseptic solution and compensatory fetal fluids.",
    "Prepare a sterile **uterine pump** for introduction of fluid.",
    "Prepare embryotome, wire saw, two handles, **threader/metal sound**, Krey–Schoettler hook, brush, Sand’s saw director and chains/ropes.",
    "Wash external genitalia with warm water and soap, then disinfectant.",
    "Apply **zinc oxide ointment** (lubricant/astringent) to vulva, perineum and operator’s hands to protect against scratches.",
    "Apply suitable **epidural anesthesia** and sufficient lubrication.",
    "Avoid knotting, stopping or excessive friction of the wire inside the fetotome tubes.",
    "Protect the maternal birthway during sectioning and extraction."
  ],
  "tip": "**3 buckets + uterine pump + embryotome set + wash + zinc oxide + epidural**. Partial standing/lying؛ Total lying.",
  "images": [
    {
      "src": "assets/station-076.webp",
      "caption": "Double-tube embryotome — S8 p.5"
    },
    {
      "src": "assets/station-078.webp",
      "caption": "Saw wire — S8 p.5"
    },
    {
      "src": "assets/station-080.webp",
      "caption": "Sand saw director — S8 p.6"
    },
    {
      "src": "assets/ops-9-3-1.webp",
      "caption": "Fetotomy equipment — S9 p.3"
    }
  ],
  "source": "Section 9 • pp.2–3",
  "notes": [
    "Indications for **total fetotomy** in the course: narrow pelvis (adequate access for the operation), absolutely large dead fetus and fetal monsters/anomalies.",
    "In dead fetal hydrocephalus: **cephalotomy by a longitudinal cut** is described."
  ]
},
{
  "id": "transverse",
  "g": "9",
  "title": "Transverse cut",
  "ar": "القطع العرضي",
  "def": "Cut **perpendicular** to the longitudinal axis of the embryotome.",
  "ind": "Base of the neck when the head/neck is **extended**; **Extended forelimb or hindlimb**; Section through the trunk.",
  "steps": [
    "Pass the **wire through both tubes** of the embryotome and attach the two handles, making a loop at its head.",
    "Lubricate the part to be sectioned and fix it with an obstetrical chain or **Krey–Schoettler hook**.",
    "Pass the fixation chain through the saw loop, then guide the wire loop around the dead fetal part.",
    "Introduce the embryotome to the correct section site **under protection of the hand**.",
    "Secure the fixation chain to the **movable plate** of the embryotome.",
    "Guide the wires with the respective hands and adjust the fixation of the fetus to the fetotome.",
    "Hold the outer end of the embryotome with one hand and guide its head with the other; keep fingers away from the **two wire openings**.",
    "The assistant performs the controlled section while maternal tissues are protected.",
    "The cut is complete when the wire passes directly between the two openings at the head of the embryotome.",
    "Remove the sectioned part under hand/arm protection to avoid injury from **sharp bone edges**."
  ],
  "tip": "**Both tubes → two handles → chain/hook → loop → movable plate → protect → section → remove.**",
  "images": [
    {
      "src": "assets/station-088.webp",
      "caption": "Transverse cut — S9 p.4"
    },
    {
      "src": "assets/ops-9-6-1.webp",
      "caption": "Embryotome positioning in the birth canal — S9 p.6"
    }
  ],
  "source": "Section 9 • pp.4–6"
},
{
  "id": "oblique",
  "g": "9",
  "title": "Oblique cut",
  "ar": "القطع المائل",
  "def": "Cut at an **oblique angle** to the embryotome’s longitudinal axis.",
  "ind": "Removal of a forelimb at the **axilla (shoulder joint)**; Removal of a hindlimb at the **hip joint**.",
  "steps": [
    "As in transverse cut: pass the wire through **both tubes**, attach both handles and create a loop.",
    "Lubricate and secure the fetal part with chain or suitable hook.",
    "Pass the loop around the part and introduce the fetotome with hand protection.",
    "Key difference: introduce the head of the embryotome **as far anteriorly as necessary** around the part to achieve the oblique angle.",
    "Secure the fixation chain to the movable plate and ensure correct wire position.",
    "Perform controlled sectioning under tissue protection; verify completion and remove the part carefully."
  ],
  "tip": "نفس transverse لكن الفرق: **fetotome head further anteriorly**. Axilla أو hip.",
  "images": [
    {
      "src": "assets/station-089.webp",
      "caption": "Oblique cut — S9 p.4"
    },
    {
      "src": "assets/ops-9-6-3.webp",
      "caption": "Fetotome position during sectioning — S9 p.6"
    }
  ],
  "source": "Section 9 • pp.4–6"
},
{
  "id": "longitudinal",
  "g": "9",
  "title": "Longitudinal cut",
  "ar": "القطع الطولي",
  "def": "Cut **parallel** to the longitudinal axis of the embryotome.",
  "ind": "**Laterally deviated head and neck**; **Flexed limb**; **Pelvic bisection** in anterior presentation after anterior parts are removed; Cephalotomy for dead hydrocephalic fetus.",
  "steps": [
    "Thread the saw wire through **one tube only** and attach its outer end to **Sand’s saw director**.",
    "Pass the director around the selected fetal part inside the uterus.",
    "Fix the fetus using a chain or double hook where required.",
    "Draw the wire around the **whole length of the fetal part** and bring its end outside the dam.",
    "Detach the wire from the director and attach it to the **threader (metal sound)**.",
    "Pass the threader through the second tube and attach the two handles.",
    "Introduce the embryotome under hand protection to the selected site.",
    "Separate fixation of the individual part is not necessary for this longitudinal cut, as described in the course.",
    "Perform the controlled section, verify completion when the wire passes between the head openings and remove the part under hand protection."
  ],
  "tip": "**One tube → Sand’s director → whole length → detach → threader → second tube → handles.** ده اللي بيميزه عن transverse.",
  "images": [
    {
      "src": "assets/station-090.webp",
      "caption": "Longitudinal cut — S9 p.4"
    },
    {
      "src": "assets/station-080.webp",
      "caption": "Sand saw director — S8 p.6"
    },
    {
      "src": "assets/ops-9-6-2.webp",
      "caption": "Pelvic section — S9 p.6"
    }
  ],
  "source": "Section 9 • pp.4–6"
},
{
  "id": "german-anterior",
  "g": "9",
  "title": "German (Dutch) fetotomy — anterior",
  "ar": "الألماني في الـ Anterior: 7 cuts",
  "def": "Total fetotomy: German/Dutch technique in anterior presentation, dorsal position and extended posture (**7 cuts** in the course diagram).",
  "steps": [
    "Make transverse cuts at the **forelimb knee joints**.",
    "Section the head and neck: transverse if extended, **longitudinal if laterally deviated**.",
    "Make a transverse section behind the shoulders, then change to a longitudinal cut along the middle of the vertebral column.",
    "Complete the transverse cut through the **breast/chest**.",
    "Remove the viscera/internal organs by blunt dissection (**evisceration**).",
    "Make a transverse cut through the **lumbar region**.",
    "Divide hindquarters by longitudinal pelvic bisection."
  ],
  "tip": "**Knees → Head & neck → Shoulder/spine → Breast → Evisceration → Lumbar → Pelvic bisection**. 7 cuts حسب رسم السكشن؛ evisceration مش قطع مستقل.",
  "images": [
    {
      "src": "assets/station-091.webp",
      "caption": "German anterior scheme — S9 p.8"
    }
  ],
  "source": "Section 9 • p.8"
},
{
  "id": "danish-anterior",
  "g": "9",
  "title": "Danish fetotomy — anterior",
  "ar": "الدنماركي في الـ Anterior: 4 cuts",
  "def": "Total fetotomy in anterior presentation with **4 cuts** (Danish technique).",
  "steps": [
    "First: **oblique cut through the axilla**, without transverse knee cuts.",
    "Second: **transverse cut through the chest**.",
    "Remove viscera as required; finish the same as German anterior (transverse lumbar cut and longitudinal pelvic bisection)."
  ],
  "tip": "**Axilla → Chest → Lumbar → Pelvis**. مفيش knee cuts. 4 cuts.",
  "images": [
    {
      "src": "assets/station-092.webp",
      "caption": "Danish anterior scheme — S9 p.8"
    }
  ],
  "source": "Section 9 • p.8"
},
{
  "id": "german-posterior",
  "g": "9",
  "title": "German (Dutch) fetotomy — posterior",
  "ar": "الألماني في الـ Posterior: 6 cuts",
  "def": "Total fetotomy in posterior presentation, dorsal position and extended posture (**6 cuts** in the course diagram).",
  "steps": [
    "Make transverse cuts at the **hindlimb hock joints**.",
    "Make a transverse cut in front of the pelvis, then change to a longitudinal cut through the pelvic midline.",
    "Complete the **transverse cut**.",
    "Perform **evisceration** of the internal organs.",
    "Make a transverse cut through the **lumbar region**.",
    "Complete with an oblique cut at the **axilla**."
  ],
  "tip": "**Hocks → Pelvis → Complete transverse → Evisceration → Lumbar → Axilla**. German = 7 anterior / 6 posterior.",
  "images": [
    {
      "src": "assets/station-093.webp",
      "caption": "German posterior scheme — S9 p.9"
    }
  ],
  "source": "Section 9 • p.9"
},
{
  "id": "danish-posterior",
  "g": "9",
  "title": "Danish fetotomy — posterior",
  "ar": "الدنماركي في الـ Posterior: 4 cuts",
  "def": "Total fetotomy in posterior presentation using the Danish technique (**4 cuts**).",
  "steps": [
    "First: **oblique cut just in front of the pelvis**, without two transverse hock cuts.",
    "Second: transverse cut through the **lumbar region**.",
    "Complete the embryotomy in the same manner as the German posterior technique, as stated in the course."
  ],
  "tip": "**Oblique before pelvis → lumbar → finish as German**. مفيش hock cuts؛ Danish = 4/4.",
  "images": [
    {
      "src": "assets/station-094.webp",
      "caption": "Danish posterior scheme — S9 p.9"
    }
  ],
  "source": "Section 9 • p.9"
},
{
  "id": "transverse-german",
  "g": "9",
  "title": "German fetotomy — abdominal transverse presentation",
  "ar": "الألماني مع الـ abdominal transverse",
  "def": "German technique in a dead fetus with **abdominal transverse (ventro-transverse) presentation**.",
  "steps": [
    "Section both forelimbs at the **knee joints**.",
    "Section both hindlimbs at the **hock joints**.",
    "Turn the fetus slightly to access and section the **head and neck**.",
    "Try extraction of the remaining fetus; if impossible, complete the embryotomy."
  ],
  "tip": "**Knees → Hocks → Turn fetus → Head & neck → Remainder**.",
  "images": [
    {
      "src": "assets/station-041.webp",
      "caption": "Abdominal (ventro-)transverse presentation — S7 p.3"
    },
    {
      "src": "assets/station-088.webp",
      "caption": "Example of transverse section — S9 p.4"
    }
  ],
  "source": "Section 9 • p.10"
},
{
  "id": "fetotomy-care",
  "g": "9",
  "title": "Aftercare following fetotomy",
  "ar": "العناية بالأم بعد الـ Fetotomy",
  "def": "Re-examination of the mother after fetotomy and care for complications.",
  "steps": [
    "Examine the **soft and bony birthway** for injuries, tears or fractures.",
    "Search for a second fetus and any remaining fetal parts.",
    "Examine placenta; remove if freely detachable, otherwise allow **natural expulsion**.",
    "Clean the birth canal caudal to the cervix with appropriate hygiene/antisepsis.",
    "Evaluate the uterus and possible infection; institute appropriate veterinary treatment and supportive care.",
    "Monitor general condition, hemorrhage, discharge, hydration and recovery."
  ],
  "tip": "**Injury → second fetus/remnants → placenta → hygiene → infection → follow-up**.",
  "images": [
    {
      "src": "assets/station-076.webp",
      "caption": "Embryotome used for fetotomy — S8 p.5"
    },
    {
      "src": "assets/station-063.webp",
      "caption": "Twin pregnancy — S7 p.12"
    }
  ],
  "source": "Section 9 • p.10",
  "notes": [
    "**Species distinction:** uterine wash in cattle is discussed after infected birth/embryotomy (not routine puerperium); the mare has higher uterine contractility and uterine lavage is discussed after obstetric interference. Clinical use is case-dependent.",
    "Antimicrobial treatment is mentioned in the course; drug, route and dose depend on veterinary assessment."
  ]
},
{
  "id": "csection",
  "g": "10",
  "title": "Standing left flank caesarean section",
  "ar": "القيصرية من الناحية الشمال",
  "def": "Extraction of the fetus through surgical incisions in the **abdominal wall and uterus** (laparo-hysterotomy), not through the normal birthway.",
  "ind": "Relative or absolute fetal oversize (**feto-pelvic disproportion**); Narrow bony/soft birthway or **second/third-degree cervical non-dilation**; Uncorrectable **PPP**; Severe **irreducible uterine torsion**; Monsters, fetal ankylosis, anasarca or ascites; **Uterine rupture or severe hemorrhage** (selected cases); Severely damaged vaginal prolapse; **Elective cases**: prolonged gestation, suspected disproportion or life-threatening maternal disease.",
  "steps": [
    "Examine dam and fetus, determine the **pregnant uterine horn**, clinical condition and ability to remain standing; choose a clean, well-lighted site.",
    "Restrain the standing cow. Appropriate **sedation** if necessary (xylazine is mentioned in the course; it increases uterine tone).",
    "Consider **myometrial relaxation** where indicated (clenbuterol is the course example), to facilitate uterine manipulation.",
    "Clip, wash and aseptically prepare the left flank surgical site.",
    "Provide **local infiltration anesthesia**; caudal epidural is optional to reduce straining and tail movements.",
    "**Opening the flank:** vertical skin incision (course: 25–30 cm), about 10 cm below the lumbar transverse processes, between the **last rib and tuber coxae**.",
    "Open skin and abdominal muscle layers; control bleeding at every layer by hemostasis/ligation before opening the **peritoneum**.",
    "**Locate the uterus:** caudal to and below the rumen; gently displace rumen cranially if necessary and exteriorize uterus when possible.",
    "**Uterine incision:** over the fetal extremity on the **greater curvature** of the pregnant horn, along longitudinal muscle fibers, **between cotyledons** to avoid hemorrhage (course: about 20 cm, adequate for delivery).",
    "**Remove fetus:** anterior presentation → rear end first; posterior presentation → front end first (as taught in the section).",
    "**Placenta:** remove carefully if easily detachable; otherwise leave for natural expulsion.",
    "Clean the uterine incision with **saline**; close using **Cushing and Lembert** inverting sutures (course: chromic catgut No. 1 or 0).",
    "Close laparotomy incision routinely, layer by layer, and institute postoperative care: indicated antimicrobial cover, **fluid therapy**, analgesia and regular wound dressing."
  ],
  "tip": "**Restrain → sedation → myometrial relaxation → preparation → anesthesia → flank → uterus → fetus → placenta → Cushing/Lembert → abdominal closure → postop**.",
  "images": [
    {
      "src": "assets/station-096.webp",
      "caption": "Standing left flank incision — S10 p.6"
    },
    {
      "src": "assets/station-097.webp",
      "caption": "Clinical uterine incision and closure photos — S10 p.7"
    },
    {
      "src": "assets/station-098.webp",
      "caption": "Abdominal wall layers — S10 p.8"
    }
  ],
  "source": "Section 10 • pp.5–8",
  "notes": [
    "The course discusses uterine/abdominal antimicrobials and routine postoperative antibiotics; selection depends on clinical assessment and withdrawal requirements.",
    "**Poor prognosis:** prolonged dystocia, emphysematous or putrefied fetus, infected birth/sepsis, long-standing high-degree torsion, uterine rupture or pelvic fracture."
  ]
},
{
  "id": "approaches",
  "g": "10",
  "title": "Caesarean section: approaches",
  "ar": "اختيار مكان فتح البطن",
  "def": "Choice of **laparotomy site** according to the dam, fetus and exteriorization of the uterus.",
  "steps": [
    "**Standing left flank (most common):** only local anesthesia usually required; incision easily extended; less postoperative soiling and herniation.",
    "Left flank disadvantages: rumen can limit access and uterine exteriorization may be difficult; peritoneal contamination if dead/emphysematous calf. Rumen reduces risk of intestinal prolapse.",
    "**Right flank:** good access to right uterine horn, but greater risk of small intestine falling through the wound.",
    "**Ventro-lateral / midline:** uterus, including emphysematous fetus, may be exteriorized more readily; lower contamination when exteriorized.",
    "Ventro-lateral / midline disadvantages: heavier sedation/general anesthesia, greater postoperative wound soiling and herniation risk.",
    "Standing flank is preferred if the cow can remain standing; otherwise **sternal or lateral recumbency** may be chosen. Standing simplifies wound opening/closure because intra-abdominal pressure is lower."
  ],
  "tip": "**Left: rumen حماية للأمعاء / صعوبة إخراج الرحم. Ventral: إخراج الرحم أسهل / wound risks أعلى.**",
  "images": [
    {
      "src": "assets/station-095.webp",
      "caption": "Possible abdominal approaches — S10 p.5"
    },
    {
      "src": "assets/station-096.webp",
      "caption": "Left flank landmarks — S10 p.6"
    }
  ],
  "source": "Section 10 • pp.4–5"
},
{
  "id": "csection-care",
  "g": "10",
  "title": "C-section closure & postoperative care",
  "ar": "قفل الجرح والعناية بعد العملية",
  "def": "Closure of uterine and abdominal incisions and postoperative monitoring.",
  "steps": [
    "Manage placenta without forcibly detaching it. Clean uterine incision with saline and close with **Cushing and Lembert inverting sutures** (course: chromic catgut No. 1 or 0).",
    "Close abdominal layers routinely: peritoneum, transversus abdominis, internal oblique, external oblique and skin, as appropriate.",
    "Give appropriate **antimicrobial cover**, analgesia and fluid therapy according to case.",
    "Perform regular **wound dressing**; monitor general condition, appetite, discharge and surgical wound.",
    "Watch for **peritonitis, wound breakdown, seroma**, retained fetal membranes, metritis, infertility, mastitis and sudden death.",
    "**Seroma:** a pocket of sterile serous fluid between muscle layers or beneath the skin; differentiate from infection."
  ],
  "tip": "**Cushing + Lembert → abdominal layers → antibiotics as indicated → fluids → dressing**. Complications: peritonitis, wound, seroma, placenta, metritis, infertility, mastitis.",
  "images": [
    {
      "src": "assets/station-097.webp",
      "caption": "Uterine closure — S10 p.7"
    },
    {
      "src": "assets/station-098.webp",
      "caption": "Abdominal layers — S10 p.8"
    }
  ],
  "source": "Section 10 • pp.7–8",
  "notes": [
    "Course names E. coli infection in association with postoperative mastitis. Prognosis worsens with prolonged dystocia and repeated unsuccessful extraction attempts."
  ]
},
{
  "id": "epidural",
  "g": "extra",
  "title": "Caudal epidural anesthesia",
  "ar": "التخدير فوق الجافية",
  "def": "Regional analgesia involving the **epidural space**; reduces pain and straining without interfering with uterine contractions.",
  "ind": "Analgesia of vulva, perineum and vagina for episiotomy, prolapse repair, repair of lacerations and pubic symphysiotomy; Facilitate obstetrical examination and correction of PPP; Reduce straining and tail movement; Assist suitable obstetrical surgery.",
  "steps": [
    "Restrain the animal; prepare needle, syringe, local anesthetic, clippers and disinfectant.",
    "Clip and disinfect the region from sacrum to the **third coccygeal vertebra**.",
    "Locate the injection space by moving the tail up and down; cow and mare: **first intercoccygeal space**.",
    "The course describes insertion perpendicular to the dorsal tail surface through the selected intervertebral space and ligament.",
    "Signs of correct site: penetration of **ligamentum flavum**, minimal injection resistance, **aspiration negative for blood or CSF**.",
    "Administer the selected local anesthetic (lignocaine in the course) after confirmation by the veterinarian.",
    "Assess tail relaxation and decrease in straining; the course describes tail paralysis within about 2 minutes and full effect in 15–20 minutes."
  ],
  "tip": "**Clip → move tail → locate space → confirm ligament/aspiration/no resistance → inject → tail paralysis**.",
  "images": [
    {
      "src": "assets/station-031.webp",
      "caption": "Caudal epidural landmarks — S6 p.3"
    }
  ],
  "source": "Section 6 • pp.2–4",
  "notes": [
    "Sites (Exam!): cow/mare: **1st intercoccygeal**; buffalo: **sacrococcygeal**; she-donkey: **2nd intercoccygeal**.",
    "**Low/posterior**: tail, vulva, perineum, rectum, posterior vagina; usually standing. **High/anterior**: same + udder and hindlimbs; may cause recumbency. Neither interrupts uterine contractions."
  ]
},
{
  "id": "prolapse",
  "g": "extra",
  "title": "Reduction of vaginal prolapse",
  "ar": "إرجاع المهبل الهابط",
  "def": "Replacement of the **prolapsed vagina** and prevention of recurrence.",
  "steps": [
    "Examine the tissue and apply **epidural anesthesia** to reduce straining.",
    "Relieve bladder pressure by catheterization or lifting the prolapsed portion as appropriate.",
    "Wash the protruded tissue with warm water and soap, then mild antiseptic.",
    "Reduce edema and protect tissue (course mentions **astringent** and antibiotic emulsion); lubricate.",
    "Reduce the prolapse with the **fist/palm rather than fingers** to avoid puncturing the mucous membrane.",
    "Retain with suitable vulvar sutures or external retainer, ensuring urine drainage.",
    "Monitor tissue and remove retention before parturition."
  ],
  "tip": "**Epidural → bladder → wash → astringent/lubricate → fist reduction → retention**. البول لازم يطلع.",
  "images": [
    {
      "src": "assets/station-037.webp",
      "caption": "Vaginal prolapse — clinical example"
    },
    {
      "src": "assets/ops-lec-6-14-2.webp",
      "caption": "Vulvar retention after replacement — Lecture 6 p.14"
    }
  ],
  "source": "Lecture 6 • pp.13–16"
},
{
  "id": "buhner",
  "g": "extra",
  "title": "Bühner suture",
  "ar": "غرزة بوهنر لمنع رجوع الـ Prolapse",
  "def": "A **circumferential subcutaneous vulvar retention suture** that does not pass through the vaginal wall.",
  "ind": "Retention after reduction of vaginal prolapse in selected cases.",
  "steps": [
    "Reduce prolapse and prepare the vulvar/perineal region aseptically.",
    "Use **Bühner needle and nylon tape**, passing the tape subcutaneously around the vulva through small dorsal/ventral access incisions (shown in the lecture diagram).",
    "Bring tape ends together and secure a retention opening that allows **free urination** without excessive pressure.",
    "Monitor the tissue and remove or release suture before calving."
  ],
  "tip": "**Bühner needle + nylon tape → subcutaneous, not vaginal wall → leave urine opening → remove before birth**.",
  "images": [
    {
      "src": "assets/ops-lec-6-15-2.webp",
      "caption": "Vulvar suturing methods including Bühner — Lecture 6 p.15"
    },
    {
      "src": "assets/station-084.webp",
      "caption": "Flessa needle for vulvar suturing — S8 p.7"
    }
  ],
  "source": "Lecture 6 • p.15 (illustrated diagram); Section 8 • p.7"
},
{
  "id": "retainers",
  "g": "extra",
  "title": "Vulvar retention methods",
  "ar": "طرق تثبيت الفرج بعد الـ Prolapse",
  "def": "Retention of the reduced vagina without obstructing urination.",
  "steps": [
    "**Metal nails and wooden balls:** 3 sutures, near dorsal commissure, middle and near ventral commissure; leave a ventral gap for urine.",
    "**Gauze strip:** a sterile strip and seton needle; 2 sutures, one dorsal and one near ventral commissure, leaving urine opening.",
    "Disadvantages of gauze: infection, gauze lysis in 1–2 weeks, pus and scar formation.",
    "**Vulvar truss:** leather or metal piece padded with toweling over vulva; ropes around neck and chest; padding protects tissues over ischial arch.",
    "Truss allows checking and adjustment in cattle kept in stanchions or box stalls.",
    "Vulvar sutures not passing through vaginal wall: **shoe-tape-like, Bühner and Mintscheff**; prolapse retainer also described for ewes."
  ],
  "tip": "**Nails 3; gauze 2; truss = padded external piece + neck/chest ropes**. كلهم يسمحوا بالبول.",
  "images": [
    {
      "src": "assets/ops-lec-6-14-1.webp",
      "caption": "Metal nails / wooden balls — Lecture 6 p.14"
    },
    {
      "src": "assets/ops-lec-6-14-2.webp",
      "caption": "Gauze retention — Lecture 6 p.14"
    },
    {
      "src": "assets/ops-lec-6-14-4.webp",
      "caption": "Vulvar truss — Lecture 6 p.14"
    },
    {
      "src": "assets/ops-lec-6-15-3.webp",
      "caption": "Ewe prolapse retainer — Lecture 6 p.15"
    }
  ],
  "source": "Lecture 6 • pp.14–15"
},
{
  "id": "direct-torsion",
  "g": "extra",
  "title": "Direct re-torsion of the uterus",
  "ar": "فك الالتواء المباشر",
  "def": "Direct rotation of the gravid uterus **opposite to the direction of torsion**, relieving the twist from uterine side/internal os.",
  "ind": "**Cervical torsion**, sufficiently open birth canal and degree suitable for vaginal manipulation (course: less than 180–240°); not pre-cervical torsion.",
  "steps": [
    "Determine the degree, type and direction of torsion.",
    "Apply **epidural anesthesia** with the cow standing; raise hindquarters appropriately.",
    "The course describes releasing intact fetal sacs when necessary to reach the fetus, following clinical assessment.",
    "Grasp the fetal limbs at the **metacarpal or metatarsal region**, flex the knee/hock joints and repel to gain space.",
    "Apply gradual rotational movements at intervals to the accessible limbs; guide them upward and toward the side **opposite to the torsion**, with control to avoid injury.",
    "Re-examine to confirm correction and assess cervical dilation and fetal status."
  ],
  "tip": "**Direct = rotate uterus OPPOSITE**. لازم Cervical + open birth canal + accessible fetus.",
  "images": [
    {
      "src": "assets/ops-lec-6-22-2.webp",
      "caption": "Detorsion fork — Lecture 6 p.22"
    },
    {
      "src": "assets/ops-lec-6-20-1.webp",
      "caption": "Right / clockwise torsion — Lecture 6 p.20"
    },
    {
      "src": "assets/ops-lec-6-20-2.webp",
      "caption": "Left / counterclockwise torsion — Lecture 6 p.20"
    }
  ],
  "source": "Lecture 6 • p.22"
},
{
  "id": "indirect-torsion",
  "g": "extra",
  "title": "Indirect re-torsion (rolling the cow)",
  "ar": "فك الالتواء بلف الأم",
  "def": "Rolling the cow in the **same direction as uterine torsion**, so the dam rotates around the relatively stationary gravid uterus; relief occurs from vaginal side/external os.",
  "steps": [
    "Examine the cow to determine **direction and degree** of torsion.",
    "Apply epidural analgesia and clean the external genitalia.",
    "Cast cow on the **same side as the torsion** with trained assistants.",
    "Restrain the two forelimbs and two hindlimbs with ropes, held by assistants (or all four together). The goal is to limit motion of the gravid uterus.",
    "With torsion over 180° and closed cervix, the course describes vaginal palpation of the **spiral fold** to assess/stabilize it; with less than 180° and accessible fetus, grasp fetus to help stabilize uterus.",
    "Roll the cow in the **same direction** while the uterus remains relatively stationary.",
    "After a half-turn (**180°**), return the dam slowly to the starting position or reposition over the flexed legs as described in the course; reassess vaginally.",
    "If not corrected, reassess before any further rolling; if irreducible, evaluate caesarean section."
  ],
  "tip": "**Indirect = SAME direction**. Cow moves, uterus relatively fixed. افحص بعد كل محاولة.",
  "images": [
    {
      "src": "assets/ops-lec-6-20-1.webp",
      "caption": "Right torsion — Lecture 6 p.20"
    },
    {
      "src": "assets/ops-lec-6-24-1.webp",
      "caption": "Rolling with plank: variation of indirect method — Lecture 6 p.24"
    }
  ],
  "source": "Lecture 6 • pp.23–24",
  "notes": [
    "Indications for C-section in torsion: **irreducible torsion**, persistent insufficient cervical dilation after reduction, or **pre-cervical torsion**."
  ]
},
{
  "id": "schaffer",
  "g": "extra",
  "title": "Schaffer’s method (plank method)",
  "ar": "طريقة اللوح الخشبي لفك الالتواء",
  "def": "Schaffer’s plank method: modification of **indirect rolling** in which a wooden plank stabilizes the uterus.",
  "steps": [
    "Determine the torsion direction and position the cast cow on the same side.",
    "Place a **wide plank** over the flank (course: 2–3 m long, 30–40 cm wide), its other end on the ground.",
    "An assistant stabilizes the gravid uterus through the plank while other assistants turn the dam slowly by the leg ropes, in the **same direction as torsion**.",
    "Check the correction/direction by vaginal palpation and reassess the cervix."
  ],
  "tip": "**Plank fixes uterus; cow rolls slowly SAME direction**. ميزاته: slow rolling، less assistance، easy vaginal checking.",
  "images": [
    {
      "src": "assets/ops-lec-6-24-1.webp",
      "caption": "Schaffer plank method — Lecture 6 p.24"
    }
  ],
  "source": "Lecture 6 • p.24",
  "notes": [
    "**Advantages:** uterus remains fixed while the dam turns slowly; less assistance needed; easier veterinary vaginal palpation to verify correct direction."
  ]
}
];
