'use strict';
// Course-aligned revision notes. **...** marks exam terms; [[...]] isolates English in Arabic mnemonics.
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
  "tip": "تخيّل إنك بتولّد عجل: هتفحص، تجهّز، تثبّت، تعدّي الكتفين، تعدّي الحوض، وفي الآخر تحمي الأم.",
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
  ],
  "memory": [
    {
      "cue": "قبل الشد",
      "body": "الشد ينفع لو الجنين في وضع مناسب والمشكلة خمول الرحم [[uterine inertia]]، أو الحجم قريب من مقاس الحوض، أو فيه نقص بسيط في الاتساع، أو بعد تصحيح الوضع. الأول اتأكد من الحيوية والحجم واتساع الطريق ووضع الجنين [[PPP]]."
    },
    {
      "cue": "جهّز الطريق",
      "body": "افتكر أربع حاجات: تخدير خلفي [[posterior epidural]]، وغسيل الذيل والعجان بمية دافية وصابون ثم مطهّر، ودهان [[zinc oxide]] لتقليل التورم، وسائل جنيني صناعي دافي بالمضخة عند الحاجة؛ لو الكيس الأمنيوسي سليم مش لازم تزود سائل."
    },
    {
      "cue": "ثبّت الجنين",
      "body": "كل رجل بحبل أو جنزير لوحدها فوق مفصل [[fetlock]]، والقفل من سطح الرجل الراحي في الأمامية والأخمصي في الخلفية [[volar / plantar]]. الرأس في محورها؛ حبل الرأس [[head snare]] فوق قمة الرأس وتحت الودان ويتثبت في الفم حسب السكشن. خطاطيف العين القصيرة للجنين الميت فقط."
    },
    {
      "cue": "عدّي الكتفين واحد واحد",
      "body": "المساعدين يشدوا بتوجيهك. في الولادة الأمامية كتف يدخل قبل التاني عشان العرض يقل. تبدأ بالرجل الأقرب للأرض، تثبتها لما الحركة تقف، وتشد التانية؛ تكمل بالتبادل [[alternate traction]] لحد خروج الكتفين، وبعدها الرجلين مع بعض."
    },
    {
      "cue": "عدّي الحوض بالميل",
      "body": "افتكر [[45°]] لميل الحوض؛ أحد النتوءين [[trochanter]] يدخل قبل التاني. ممكن تحتاج تلف الجزء الخارج لحد [[90°]]. في الولادة الخلفية برضه تحافظ على الميل وتبدأ بالرجل الأقرب للأرض."
    },
    {
      "cue": "غيّر الاتجاه مع الخروج",
      "body": "الشد في الأول موازي لظهر الأم؛ وبعد خروج الرأس والكتفين في الأمامي، أو الحوض في الخلفي، يبقى تدريجيًا لتحت. وتشد مع انقباضات الأم، مش ضدها."
    },
    {
      "cue": "احمِ الرأس والأم",
      "body": "لو الرأس سبقت الرجلين يحصل [[elbow flexion]]، ولو الرجلين سبقوا الرأس يحصل [[neck deviation]]. ابسط إيدك على العجان والحافة العليا للفرج عشان ما يحصلش تمزق. ولو الشد مش بيحقق تقدم، توقف وتقيّم العائق."
    },
    {
      "cue": "ليه الطريقة دي؟",
      "body": "دخول كتف أو جانب من الحوض قبل التاني يقلل قطر الجزء اللي بيعدّي. تقويس الجسم يشد العضلات الظهرية ويرخي البطنية. السوائل المذكورة في السكشن تشمل البرافين ومستحضرات بذور الكتان."
    }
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
  "tip": "المكان ضيّق؟ رجّع الجنين لجوا الأول. اتجاه الرجوع واحد، لكن مكان إيدك يختلف في الأمامي والخلفي.",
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
  "source": "Section 8 • p.12",
  "memory": [
    {
      "cue": "ليه؟",
      "body": "بنرجّع الجنين من الحوض الضيق للرحم الأوسع عشان نعرف نصلح وضع الظهر أو الأطراف."
    },
    {
      "cue": "وقّف وجهّز",
      "body": "الأم واقفة أفضل، أو نايمة على جنب ورجليها مفرودة؛ النوم على الصدر يصعّب الرجوع. زوّد التزييت، واستخدم إيدك أو [[crutch repeller]] وإيدك بتحمي طرفه."
    },
    {
      "cue": "مكان الدفع",
      "body": "لو الجنين أمامي: بين الكتف والصدر أو على الصدر تحت الرقبة. لو خلفي: على عجان الجنين فوق القوس الإسكي [[ischial arch]]."
    },
    {
      "cue": "رجّع وصحّح",
      "body": "رجّعه للرحم عشان تكسب مساحة. لو الأداة زلقت، تتسحب أو تتعدل فورًا عشان ما تثقبش الرحم. بعدها صحّح الوضع وبعدين الشد."
    }
  ]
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
  "tip": "الجنين ضهره مش لفوق؛ تخيّل إنك بتلفه حوالين نفسه، من غير ما تغيّر الطرف اللي داخل الحوض.",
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
  "source": "Section 8 • p.13",
  "memory": [
    {
      "cue": "الفكرة",
      "body": "الدوران [[rotation]] حوالين المحور الطولي، والهدف إن ضهر الجنين يرجع ناحية عجز الأم [[dorso-sacral]]."
    },
    {
      "cue": "لو الضهر ناحية الجنب",
      "body": "في [[dorso-iliac]]: تزييت، وترجيع لو محتاج. شد لورا ولتحت على الأطراف مع لف الجنين بإيدك ناحية الظهر. الأداة لو احتجتها هي [[torsion fork]] أو [[torsion hook]]."
    },
    {
      "cue": "لو الضهر ناحية العانة",
      "body": "في [[dorso-pubic]]: رجّع جسم الجنين وسيب الأطراف جوه الحوض. ثبّت الجنازير عند [[fetlock]]، وخلي اتنين مساعدين يعملوا شد متقاطع [[cross-traction]]."
    },
    {
      "cue": "تخيّل تقاطع الرجلين",
      "body": "رجل تطلع لفوق ثم على الجنب ثم لتحت، والتانية تعدّي تحتها بالميل. إيدك تحت الكاهل أو الجسم، ترفعه لحافة الحوض وتستخدم الحوض كنقطة ارتكاز."
    },
    {
      "cue": "لو الجنين خلفي",
      "body": "نفس فكرة الدوران، لكن تسند المقعدة بدل الكاهل. في الآخر تتأكد إن الضهر لفوق قبل الشد."
    }
  ]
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
  "tip": "لو الجنين بالعرض، مش المطلوب تلفّه حوالين نفسه؛ المطلوب تغيّر الطرف اللي هيطلع الأول.",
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
  "source": "Section 8 • p.14; Section 7 • pp.2–3",
  "memory": [
    {
      "cue": "الفرق عن الدوران",
      "body": "الدوران [[rotation]] يصلح وضع الضهر؛ أما [[version]] فيصلح اتجاه دخول الجنين بتدويره حوالين المحور العرضي. ينفع في الوضع العرضي أو الرأسي، خصوصًا في الفرس."
    },
    {
      "cue": "قوتين عكس بعض",
      "body": "وفّر مساحة وتزييت. زق طرف لجوا [[repulsion]]، ووجّه الطرف التاني ناحية الحوض بالشد [[traction]]؛ قوتين متضادتين لحد ما الوضع يبقى طولي."
    },
    {
      "cue": "اختار الخلفي لو مناسب",
      "body": "يفضّل الخلفي لو قابل للتصحيح؛ عشان الرأس والرقبة ما يعملوش انحراف يعطّل التصحيح. راجع الوضع والأطراف قبل السحب."
    }
  ]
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
  "tip": "تخيّل الرجل عايزة تلف في مساحة ضيقة: قصّرها بثنيها، احضن الظلف بإيدك، ولفها نص دايرة.",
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
  "source": "Section 8 • pp.14–15",
  "memory": [
    {
      "cue": "ثبّت الرأس",
      "body": "عقدة الحبل تحت الدقن مش على الفك السفلي عشان ما تكسرهوش. اعمل قوتين عكس بعض: رجّع الجسم لجوا ووجّه الرأس لقدام."
    },
    {
      "cue": "احمِ جدار الرحم",
      "body": "امسك الظلف وخلي ضهر إيدك ناحية جدار الرحم؛ إيدك اليمين للرجل الشمال والعكس."
    },
    {
      "cue": "قصّر الرجل",
      "body": "اثنيها عند مفصل [[fetlock]] وامسكها وهي قصيرة عشان تعدّي من المساحة الضيقة."
    },
    {
      "cue": "نص دايرة ثم فرد",
      "body": "غطّي الظلف بكفك، لف الرجل نص دايرة [[semicircular movement]] فوق حافة الحوض، افردها وراجع الرأس والرجل قبل الشد."
    }
  ]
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
  "tip": "دي مش رجل محتجزة كلها؛ الكوع واقف محشور على حافة الحوض، فلازم ترفعه الأول.",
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
  "source": "Section 8 • p.15",
  "memory": [
    {
      "cue": "اعرفها",
      "body": "أنف الجنين عند [[fetlock]] أو تحته بدل ما يبقى في نص عظمة المشط، والنتوء [[olecranon]] محشور في حافة الحوض."
    },
    {
      "cue": "ارفع الكوع",
      "body": "شد الرجل بشكل مائل لفوق عشان النتوء يعدّي؛ اسنده من تحت بإيدك وارفعه مع الشد لحد ما الرجل تتفرد."
    },
    {
      "cue": "تأكد",
      "body": "راجع مكان الرأس بالنسبة للرجلين: الأنف يرجع للمستوى الطبيعي في نص المشط."
    }
  ]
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
  "tip": "الكتف راجع كله لورا؛ مش هتفرد الرجل مرة واحدة. حوّل المشكلة لثني الركبة الأول.",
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
  "source": "Section 8 • p.15",
  "memory": [
    {
      "cue": "اعرفها",
      "body": "الرجل الأمامية محتجزة من الكتف. لو الاتنين محتجزين اسمها [[butt presentation]]."
    },
    {
      "cue": "طلّع الساعد",
      "body": "رجّع الجنين وزوّد التزييت، امسك عظمتي الساعد [[radius and ulna]]، ووجّه الرجل لقدام بحرص لحد ما ثني الكتف يتحول لثني الركبة."
    },
    {
      "cue": "كمّل زي الركبة",
      "body": "قصّر الرجل عند [[fetlock]]، احمِ الظلف بكفك، لفها نص دايرة وافردها. اتأكد إنها في الوضع الطبيعي قبل الشد."
    }
  ]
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
  "tip": "نفس مبدأ الكتف لكن في الرجل الخلفية: الورك يتحوّل للعرقوب، ثم الرجل تتفرد.",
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
  "source": "Section 8 • p.16",
  "memory": [
    {
      "cue": "اعرفها",
      "body": "لو الوركين الاتنين مثنيين في الولادة الخلفية يبقى [[breech presentation]]."
    },
    {
      "cue": "حوّل المفصل",
      "body": "رجّع الجنين لجوا عشان مساحة، ووجّه الرجل الخلفية للحوض لحد ما ثني الورك [[hip flexion]] يتحول لثني العرقوب [[hock flexion]]."
    },
    {
      "cue": "كمّل زي الركبة",
      "body": "طبّق نفس قواعد ثني الركبة: قصّر الرجل، احضن الظلف عشان تحمي الرحم، عدّيه وافرد. كرر للتانية لو محتاج وراجع وضع الجنين قبل الشد."
    }
  ]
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
  "tip": "العرقوب في الرجل الخلفية زي الركبة في الرجل الأمامية: مساحة، تقصير، حماية الظلف، فرد.",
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
  "source": "Section 8 • p.16",
  "memory": [
    {
      "cue": "وفّر مكان",
      "body": "رجّع الجنين لجوا وزوّد التزييت عشان تقدر تحرّك المفاصل."
    },
    {
      "cue": "قصّر الرجل",
      "body": "اثنيها أكتر عند العرقوب [[hock]] ومفصل [[fetlock]]، وامسك الظلف."
    },
    {
      "cue": "عدّي وافرد",
      "body": "احضن الظلف بإيدك عشان ما يلمسش الرحم، عدّيه فوق حافة الحوض، افرد الرجل في قناة الولادة وراجع الوضع."
    }
  ]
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
  "tip": "الرأس طالعة لفوق؛ لما الجسم يرجع لجوا ويتوفر مكان، الرأس غالبًا بتنزل لوحدها.",
  "images": [
    {
      "src": "assets/station-048.webp",
      "caption": "Dorsal deviation of head and neck — S7 p.6"
    }
  ],
  "source": "Section 8 • p.17",
  "memory": [
    {
      "cue": "وفّر مساحة",
      "body": "اعمل ترجيع للجنين [[repulsion]] بدل ما تشد وهو منحرف."
    },
    {
      "cue": "رجّع الرأس",
      "body": "وجّه الرأس ناحية تحت وفي محور قناة الولادة، ثم افرد الرأس والرقبة وراجع الأطراف قبل السحب."
    }
  ]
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
  "tip": "الرأس راحت على جنب؛ الجسم يرجع لجوا والرأس تيجي لقدام بقوتين عكس بعض.",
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
  "source": "Section 8 • p.17",
  "memory": [
    {
      "cue": "ظبّط المكان",
      "body": "لو الأم نايمة، خليها على جنب والخلف أعلى من الأمام؛ رأس الجنين تكون في الجنب الأعلى فوق جسمه."
    },
    {
      "cue": "ثبّت الرأس",
      "body": "تزييت ثم تثبيت آمن للرأس؛ حلقة الحبل تحت الدقن، مش مباشرة على الفك."
    },
    {
      "cue": "قوتين عكس بعض",
      "body": "ادفع الجسم لجوا عشان تكسب مكان، وفي نفس الوقت وجّه الرأس ناحية مدخل الحوض. دي [[two antagonistic forces]]."
    },
    {
      "cue": "تأكد من الفرد",
      "body": "افرد الرأس والرقبة وراجع الرجلين الأماميتين قبل الشد."
    }
  ]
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
  "tip": "افتكر درجات الانحراف لتحت: جبهة، قمة الرأس، قفا الرأس. وفي الشديد افتكر رجل واحدة لو الأم واقفة، والرجلين لو نايمة على ضهرها.",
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
  ],
  "memory": [
    {
      "cue": "درجات الانحراف",
      "body": "[[Vertex]] بسيط: الأنف محشور والجبهة داخلة الحوض. [[Poll]] متوسط و[[Nape / head-breast]] شديد: الرأس والرقبة والودان والجبهة بين الرجلين."
    },
    {
      "cue": "البسيط",
      "body": "تخدير خلفي وسائل جنيني صناعي؛ رجّع الرأس بالإبهام بهدوء، افردها في المحور الطبيعي ثم الشد."
    },
    {
      "cue": "المتوسط والشديد، والأم واقفة",
      "body": "تخدير وسوائل؛ رجّع رجل أمامية واحدة لجوا. حرّك الرأس ناحية الجنب، ثم ارفعها لفوق وقدام فوق حافة الحوض؛ بعد كده افرد الرجل والجنين يطلع بعد التصحيح."
    },
    {
      "cue": "لو الأم بتتكتّف وتنام",
      "body": "التخدير قبل التكتيف، وسوائل كفاية، وترجيع الرجلين الأماميتين. الوضع على الضهر [[dorsal recumbency]] بيسهّل فرد الرأس حسب السكشن."
    },
    {
      "cue": "ملحوظة",
      "body": "الانحراف لتحت موجود في الأنواع المختلفة ما عدا الخنزير حسب المنهج."
    }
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
  "tip": "افتكرها كشنطة تجهيز: الأول تتأكد إنها الحالة المناسبة، ثم ٣ جرادل، أدوات، نظافة، تخدير، وحماية للرحم.",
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
  ],
  "memory": [
    {
      "cue": "اختيار الحالة",
      "body": "الجنين لازم يكون ميت. ينفع لو كبير، أو وضعه مستحيل يتعدل، أو في طريق ضيق لسه يسمح بالأداة، أو درجة أولى من قصور اتساع العنق، أو انتفاخ غازي [[emphysema]]، أو تجمع سوائل في الرأس [[hydrocephalus]] أو الجسم [[anasarca]]، أو تشوه يمنع خروجه."
    },
    {
      "cue": "إمتى ماينفعش؟",
      "body": "جنين حي، حوض ضيق جدًا، درجة تانية أو تالتة من قصور الاتساع، تمزق في طريق الولادة خصوصًا الأرضية، نزيف شديد أو تسمم/عدوى شديدة أو حالة الأم سيئة جدًا."
    },
    {
      "cue": "جزئي ولا كامل؟",
      "body": "الجزئي [[partial]] جزء واحد أو أجزاء قليلة والأم واقفة أو نايمة. الكلي [[total]] الأم نايمة؛ جنين كبير جدًا أو مشوّه أو حوض ضيق مع مساحة كفاية للأداة. في الاستسقاء الدماغي للجنين الميت [[hydrocephalus]] يُذكر [[cephalotomy]] بالقطع الطولي."
    },
    {
      "cue": "التلات جرادل والمضخة",
      "body": "جردل مية دافية، جردل مطهّر خفيف، وجردل سائل جنيني تعويضي، ومعاهم مضخة رحم معقمة."
    },
    {
      "cue": "جهّز شنطة الأدوات",
      "body": "أداة [[embryotome]]، السلك، مقبضين، عصاية تمرير السلك [[threader]]، خطاف [[Krey–Schoettler]]، الفرشة، موجّه السلك [[Sand’s saw director]]، وجنازير أو حبال التثبيت."
    },
    {
      "cue": "النظافة والتخدير",
      "body": "غسيل الفرج بمية وصابون ثم مطهّر؛ دهان [[zinc oxide]] للفرج والعجان وإيد الطبيب عشان التزييت وحماية الإيد من الخدوش. تخدير خلفي وتزييت كفاية."
    },
    {
      "cue": "أثناء العملية",
      "body": "ما تخليش السلك يتعقد أو يحك بقوة جوه الأنبوب، واحمِ طريق الولادة وإيدك من الأداة وحواف العضم أثناء إخراج أجزاء الجنين."
    }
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
  "tip": "افتكر شكل الحلقة: السلك داخل الأنبوبين، يلف حوالين الجزء، والجسم متثبت في الأداة. دي علامة القطع العرضي.",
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
  "source": "Section 9 • pp.4–6",
  "memory": [
    {
      "cue": "إمتى يتستخدم؟",
      "body": "القطع عمودي على محور الأداة [[transverse cut]]. للرقبة وهي مفرودة، أو الرجلين الأمامية والخلفية وهي مفرودة، أو الجذع."
    },
    {
      "cue": "جهّز الحلقة",
      "body": "السلك يعدّي من الأنبوبين، ومقبض على كل طرف، فتتكوّن حلقة عند رأس الأداة. زيّت الجزء وثبّته بجنزير أو [[Krey–Schoettler hook]]."
    },
    {
      "cue": "ركّب وثبّت",
      "body": "مرّر جنزير التثبيت خلال حلقة السلك، وحوّط الجزء بالحلقة. دخّل الأداة لمكان القطع تحت حماية الإيد، وثبّت الجنزير في اللوح المتحرك [[movable plate]]."
    },
    {
      "cue": "راقب الأداة",
      "body": "كل سلك في الإيد المناسبة، إيد تثبّت الطرف الخارجي والتانية توجّه الرأس؛ الأصابع بعيدة عن فتحتي السلك. المساعد ينفّذ القطع المتحكّم فيه مع حماية أنسجة الأم."
    },
    {
      "cue": "اعرف إن القطع خلص",
      "body": "السلك بقى معدّي مباشرة بين فتحتي رأس الأداة. الجزء المتفصل يطلع تحت حماية الإيد والذراع من حواف العضم الحادة."
    }
  ]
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
  "tip": "نفس القطع العرضي في التجهيز، لكن رأس الأداة تتقدم أكتر عشان خط القطع يبقى مائل.",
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
  "source": "Section 9 • pp.4–6",
  "memory": [
    {
      "cue": "مكان القطع",
      "body": "[[Oblique cut]] زاويته مائلة؛ في الرجل الأمامية عند الإبط [[axilla]]، وفي الخلفية عند الورك [[hip joint]]."
    },
    {
      "cue": "نفس تجهيز العرضي",
      "body": "السلك من الأنبوبين والمقبضين لعمل حلقة. زيّت وثبّت الجزء بجنزير أو خطاف، وحوّطه بالحلقة، ودخّل الأداة بإيدك بتحمي الأنسجة."
    },
    {
      "cue": "الفرق اللي تحفظه",
      "body": "رأس الأداة تتقدم ناحية الأمام للقدر المطلوب عشان تظبط الميل. الجنزير يتثبت في اللوح المتحرك، وتتأكد من مكان السلك."
    },
    {
      "cue": "نفس النهاية",
      "body": "يتم القطع مع الحماية، تتأكد إنه اكتمل، وتخرج الجزء المتفصل بحرص."
    }
  ]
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
  "tip": "العرضي يدخل الأنبوبين من الأول؛ الطولي يدخل أنبوب واحد، يلف السلك بطوله بالموجّه، ثم يرجع للأنبوب التاني.",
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
  "source": "Section 9 • pp.4–6",
  "memory": [
    {
      "cue": "مكان القطع",
      "body": "[[Longitudinal cut]] موازي لمحور الأداة. للرقبة المنحرفة لجنب، والرجل المثنية، وتقسيم الحوض، ولرأس الجنين الميت المصاب بالاستسقاء الدماغي حسب المنهج."
    },
    {
      "cue": "الأنبوب الأول",
      "body": "السلك في أنبوب واحد، وطرفه مربوط بموجّه [[Sand’s saw director]]. الموجّه يعدّي حوالين الجزء داخل الرحم؛ ثبّت الجنين نفسه بجنزير أو خطاف لو محتاج."
    },
    {
      "cue": "لف بالطول",
      "body": "اسحب السلك بالموجّه لحد ما يحوّط كامل طول الجزء ويطلع طرفه خارج الأم."
    },
    {
      "cue": "الأنبوب التاني",
      "body": "افصل السلك عن الموجّه واربطه بعصاية التمرير [[threader]]، مرّره في الأنبوب التاني وركّب المقبضين."
    },
    {
      "cue": "الفرق في التثبيت والنهاية",
      "body": "دخّل الأداة تحت حماية الإيد لمكان القطع. مش لازم تثبيت مستقل للجزء المقطوع نفسه في النوع ده حسب السكشن. تتأكد من اكتمال القطع عند وصول السلك بين فتحتي الرأس ثم إخراج الجزء تحت حماية الإيد."
    }
  ]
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
  "tip": "الألماني الأمامي ماشي من قدّام لورا: ركبتين، رقبة، كتف وضهر، صدر، أحشاء، قطنية، حوض.",
  "images": [
    {
      "src": "assets/station-091.webp",
      "caption": "German anterior scheme — S9 p.8"
    }
  ],
  "source": "Section 9 • p.8",
  "memory": [
    {
      "cue": "ابدأ من قدّام",
      "body": "قطع عرضي عند مفصلي الركبة الأمامية [[knees]] ثم الرأس والرقبة؛ لو الرقبة مفرودة يبقى عرضي، ولو منحرفة لجنب يبقى طولي."
    },
    {
      "cue": "الكتف والصدر",
      "body": "قطع عرضي خلف الكتفين يتحول لطولي على منتصف العمود الفقري، ثم تكمل القطع العرضي في الصدر."
    },
    {
      "cue": "الأحشاء والقطنية",
      "body": "تشيل الأحشاء [[evisceration]] بتشريح غير حاد، ثم قطع عرضي في المنطقة القطنية [[lumbar region]]."
    },
    {
      "cue": "آخر حاجة الحوض",
      "body": "تقسم الحوض نصين بقطع طولي [[pelvic bisection]]. احفظ عدد القطوع في الرسم: ٧؛ إزالة الأحشاء مش قطع مستقل."
    }
  ]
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
  "tip": "الدنماركي الأمامي مختصر عن الألماني: يبدأ بالإبط، مش الركبتين، وينتهي بنفس النهاية.",
  "images": [
    {
      "src": "assets/station-092.webp",
      "caption": "Danish anterior scheme — S9 p.8"
    }
  ],
  "source": "Section 9 • p.8",
  "memory": [
    {
      "cue": "الإبط والصدر",
      "body": "أول قطع مائل عند [[axilla]] من غير قطوع الركبة. التاني عرضي في الصدر."
    },
    {
      "cue": "كمّل زي الألماني",
      "body": "بعد إزالة الأحشاء حسب الحاجة، تكمل بالقطع العرضي القطني ثم تقسيم الحوض طوليًا."
    },
    {
      "cue": "الرقم",
      "body": "٤ قطوع حسب الرسم. قارنها بالألماني الأمامي: ٧."
    }
  ]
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
  "tip": "الألماني الخلفي عكس اتجاه البداية: عرقوبين، حوض، أحشاء، قطنية، إبط.",
  "images": [
    {
      "src": "assets/station-093.webp",
      "caption": "German posterior scheme — S9 p.9"
    }
  ],
  "source": "Section 9 • p.9",
  "memory": [
    {
      "cue": "ابدأ بالرجلين الخلفية",
      "body": "قطع عرضي عند مفصلي العرقوب [[hocks]]."
    },
    {
      "cue": "الحوض",
      "body": "قطع عرضي قدام الحوض، تحوّله لطولي في منتصف الحوض، ثم تكمل القطع العرضي."
    },
    {
      "cue": "الأحشاء والقطنية",
      "body": "إزالة الأحشاء [[evisceration]] ثم قطع عرضي في المنطقة القطنية."
    },
    {
      "cue": "آخر حاجة الإبط",
      "body": "قطع مائل عند [[axilla]]. احفظ العدد: ٦ في الخلفي مقابل ٧ في الأمامي."
    }
  ]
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
  "tip": "الدنماركي الخلفي يبدأ قدام الحوض، مش العرقوب، ثم المنطقة القطنية.",
  "images": [
    {
      "src": "assets/station-094.webp",
      "caption": "Danish posterior scheme — S9 p.9"
    }
  ],
  "source": "Section 9 • p.9",
  "memory": [
    {
      "cue": "البداية",
      "body": "قطع مائل قدام الحوض من غير قطوع العرقوب الاتنين."
    },
    {
      "cue": "القطنية",
      "body": "قطع عرضي في [[lumbar region]]."
    },
    {
      "cue": "كمّل",
      "body": "باقي الطريقة زي الألماني الخلفي حسب السكشن. العدد ٤ في الخلفي و٤ في الأمامي."
    }
  ]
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
  "tip": "الجنين بالعرض والأربع رجلين ظاهرين؛ افتكر الأمامي ثم الخلفي ثم الرأس.",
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
  "source": "Section 9 • p.10",
  "memory": [
    {
      "cue": "الأربع رجلين",
      "body": "قطع للاتنين الأماميين عند [[knees]] ثم الاتنين الخلفيين عند [[hocks]]."
    },
    {
      "cue": "لفّ عشان الرأس",
      "body": "تدوير بسيط للجنين للوصول للرأس والرقبة وقطعهما."
    },
    {
      "cue": "الباقي",
      "body": "محاولة إخراج الجزء الباقي، ولو مش ممكن يُستكمل التقطيع الكلي حسب الحالة."
    }
  ]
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
  "tip": "بعد ما الجنين يطلع، شغلك لسه ما خلصش: دوّر على إصابة، بقايا، مشيمة، عدوى، وراقب الأم.",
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
  ],
  "memory": [
    {
      "cue": "افحص الطريق",
      "body": "افحص الطريق العظمي والطري: كسر أو جرح أو تمزق؟"
    },
    {
      "cue": "دوّر على الباقي",
      "body": "اتأكد إن مفيش جنين تاني أو أجزاء من الجنين المتقطع جوه الرحم."
    },
    {
      "cue": "المشيمة",
      "body": "شيلها لو منفصلة بسهولة؛ لو لسه متصلة سيبها تنزل طبيعي."
    },
    {
      "cue": "نظافة وعلاج",
      "body": "نظّف الجزء الخلفي لقناة الولادة بعد العنق، قيّم الرحم والعدوى والعلاج الداعم والمضاد حسب الحالة."
    },
    {
      "cue": "البقرة مش زي الفرس",
      "body": "السكشن بيذكر غسيل الرحم في البقر بعد ولادة ملوثة أو تقطيع، مش غسيل روتيني بعد الولادة. الفرس انقباض رحمها أعلى ويُدرس الغسيل بعد التدخل التوليدي؛ التطبيق حسب الحالة."
    },
    {
      "cue": "راقب الأم",
      "body": "تابع الحالة العامة والنزيف والإفرازات والترطيب والتعافي."
    }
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
  "tip": "تخيّل العملية من أول ما تدخل على البقرة لحد ما تقفل الجرح: قرار، تجهيز، فتح بطن، تحديد الرحم، فتحه، إخراج، وقفل ثم متابعة.",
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
  ],
  "memory": [
    {
      "cue": "إمتى قيصرية؟",
      "body": "جنين كبير على الحوض، طريق ضيق أو عنق درجة تانية/تالتة، وضع جنين مش قابل للتصحيح، التواء رحم مش قابل للفك، تشوهات أو تجمع سوائل أو تيبّس مفاصل، تمزق/نزيف شديد في حالات مختارة، أو هبوط مهبل متضرّر. ممكن تكون اختيارية مع حمل مطوّل أو خطر على الأم."
    },
    {
      "cue": "اختار وجهّز",
      "body": "افحص الأم والجنين، اعرف قرن الرحم الحامل وحالة الأم وقدرتها على الوقوف؛ مكان نظيف ومنوّر، كتّف البقرة. افتكر المهدئ [[xylazine]] بيزود توتر الرحم، و[[clenbuterol]] مثال لدواء يرخي عضلة الرحم في المنهج."
    },
    {
      "cue": "حضّر مكان الفتح",
      "body": "حلاقة وغسيل وتطهير الفلانك الشمال، تخدير موضعي [[local infiltration]]، وتخدير خلفي اختياري لو محتاج تقلل الحزق وحركة الذيل."
    },
    {
      "cue": "افتح البطن",
      "body": "جرح رأسي [[25–30 cm]]، بين آخر ضلع والحدبة الحرقفية [[tuber coxae]]، وتحت النتوءات المستعرضة للفقرات القطنية بحوالي [[10 cm]]. افتح الطبقات وسيطر على النزيف قبل فتح البريتون."
    },
    {
      "cue": "دوّر على الرحم",
      "body": "الرحم خلف وتحت الكرش. لو الكرش معطّلك، يتوجّه لقدام، والرحم يخرج بره الجرح لو أمكن."
    },
    {
      "cue": "افتح الرحم",
      "body": "على الانحناء الأكبر [[greater curvature]] فوق طرف الجنين، مع اتجاه ألياف العضلات الطولية، وبين الفلقات [[cotyledons]] عشان تتجنب النزيف. طول الجرح في السكشن حوالي [[20 cm]]."
    },
    {
      "cue": "طلّع الجنين والمشيمة",
      "body": "لو الجنين أمامي يطلع الجزء الخلفي الأول، ولو خلفي يطلع الجزء الأمامي الأول حسب السكشن. المشيمة لو بتتفصل بسهولة تتشال، ولو لأ تسيبها تنزل طبيعي."
    },
    {
      "cue": "اقفل وراقب",
      "body": "غسيل جرح الرحم بمحلول ملحي ثم غرزتين للداخل [[Cushing and Lembert]]، والخيط المذكور [[chromic catgut No. 1 or 0]]. اقفل البطن طبقة طبقة، ثم سوائل ومسكن ومضاد حسب الحالة وغيار منتظم."
    },
    {
      "cue": "امتى فرص النجاح تقل؟",
      "body": "تأخير علاج عسر الولادة، محاولات شد فاشلة، جنين منتفخ أو متعفن، ولادة ملوثة أو تسمم، التواء شديد قديم، تمزق رحم أو كسر حوض."
    }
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
  "tip": "افتكر المفاضلة: الشمال يحمي الأمعاء لكن الكرش ممكن يعطّل الرحم؛ البطني يسهّل خروج الرحم لكن الجرح والتخدير أصعب.",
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
  "source": "Section 10 • pp.4–5",
  "memory": [
    {
      "cue": "الفلانك الشمال",
      "body": "الأشهر والبقرة واقفة، تخدير موضعي، الجرح سهل التوسيع وأقل تعرض للتلوث الخارجي والفتق. الكرش يحمي من خروج الأمعاء، لكنه يصعّب الوصول للرحم؛ احتمال تلوث بريتوني لو الجنين ميت ومنتفخ."
    },
    {
      "cue": "الفلانك اليمين",
      "body": "يسهّل الوصول لقرن الرحم اليمين، لكن احتمال خروج الأمعاء الدقيقة من الجرح أعلى."
    },
    {
      "cue": "من تحت أو المنتصف",
      "body": "[[Ventro-lateral / midline]] يسهّل إخراج الرحم حتى مع الجنين المنتفخ، فيقل تلوث البريتون لو الرحم خرج. عيبه مهدئ أقوى أو تخدير عام حسب الحالة، واحتمال تلوث الجرح والفتق أعلى."
    },
    {
      "cue": "واقفة ولا نايمة؟",
      "body": "الوقوف لو البقرة تقدر تستحمله أسهل في فتح وقفل الجرح لأن ضغط البطن أقل. لو احتمال تقع، يتختار وضع على الصدر أو الجنب."
    }
  ]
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
  "tip": "قفل رحم، قفل بطن، علاج وغيار، وبعدها راقب مضاعفات الرحم والجرح والحالة العامة.",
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
  ],
  "memory": [
    {
      "cue": "قفل الرحم",
      "body": "المشيمة ما تتشدش غصب؛ تنظيف بمحلول ملحي ثم غرز للداخل [[Cushing and Lembert]] بخيط [[chromic catgut No. 1 or 0]] في المنهج."
    },
    {
      "cue": "قفل البطن من جوه لبره",
      "body": "بريتون، عضلة البطن المستعرضة، المائلة الداخلية، المائلة الخارجية، جلد حسب الحالة."
    },
    {
      "cue": "العلاج والمتابعة",
      "body": "مضاد حسب الحالة ومسكن وسوائل، وغيار منتظم للجرح؛ تابع الشهية والإفرازات والحالة العامة."
    },
    {
      "cue": "افتكر المضاعفات حسب مكانها",
      "body": "البطن: التهاب البريتون. الجرح: فتح الجرح أو تجمع مصل [[seroma]]. الرحم: احتباس المشيمة والتهاب الرحم ثم عقم. الحالة العامة: التهاب ضرع (يُذكر [[E. coli]]) أو موت مفاجئ."
    },
    {
      "cue": "إيه الـ تجمع المصلي؟",
      "body": "جيب فيه سائل مصلي معقّم بين العضلات أو تحت الجلد، يختلف عن الصديد. التأخير وكتر محاولات الشد الفاشلة يسوءوا التوقعات."
    }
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
  "tip": "افتكر الذيل: جهّز مكانه، حرّكه لتحديد الفراغ، اتأكد من موقع الإبرة، ثم راقب ارتخاء الذيل.",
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
  ],
  "memory": [
    {
      "cue": "ليه؟",
      "body": "بيقلل الألم والحزق وحركة الذيل، ويسهّل الفحص وتصحيح الوضع وإرجاع الهبوط، وشق الفرج [[episiotomy]] وإصلاح التمزقات وفصل الارتفاق العاني [[pubic symphysiotomy]] حسب السكشن؛ ما يوقفش انقباضات الرحم."
    },
    {
      "cue": "المكان حسب الحيوان",
      "body": "البقرة والفرس: أول فراغ بين فقرات الذيل [[1st intercoccygeal]]. الجاموسة: بين العجز والذيل [[sacrococcygeal]]. الأتان: تاني فراغ [[2nd intercoccygeal]]."
    },
    {
      "cue": "جهّز",
      "body": "ثبّت الحيوان وحضّر الإبرة والسرنجة والمخدر والمطهّر. احلق وطهّر من العجز لتالت فقرة ذيلية، وحرّك الذيل لفوق وتحت عشان تحدد الفراغ."
    },
    {
      "cue": "اتأكد من المكان",
      "body": "الإبرة عمودية على جلد الناحية الظهرية في الفراغ المختار حسب السكشن؛ علامة عبور رباط [[ligamentum flavum]]، مفيش مقاومة ملحوظة، والسحب [[aspiration]] من غير دم ولا سائل نخاعي."
    },
    {
      "cue": "تأثير التخدير",
      "body": "المخدر المذكور [[lignocaine]]. ظهور ارتخاء الذيل وانخفاض الحزق؛ السكشن بيذكر شلل الذيل بعد حوالي دقيقتين، والمفعول الكامل خلال ١٥–٢٠ دقيقة."
    },
    {
      "cue": "النوعين",
      "body": "الخلفي [[low epidural]]: الذيل والفرج والعجان والمستقيم والمهبل الخلفي؛ غالبًا الأم واقفة. الأمامي [[high epidural]]: نفس المناطق زائد الضرع والرجلين الخلفيتين، فممكن تنام."
    }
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
  "tip": "المهبل طلع بره؛ قبل ما ترجّعه لازم تقلل الضغط والتورم، وبعدين تثبّته من غير ما تمنع البول.",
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
  "source": "Lecture 6 • pp.13–16",
  "memory": [
    {
      "cue": "قلّل الحزق والضغط",
      "body": "افحص النسيج، تخدير خلفي، وفرّغ ضغط المثانة بالقسطرة أو برفع الجزء الهابط حسب الحالة."
    },
    {
      "cue": "نضّف وحضّر",
      "body": "غسيل بمية دافية وصابون ثم مطهّر خفيف. قلّل التورم وحافظ على النسيج مع التزييت؛ السكشن بيذكر القابض [[astringent]] ومستحلب المضاد حسب الحالة."
    },
    {
      "cue": "رجّع بإيدك",
      "body": "الضغط براحة الإيد أو القبضة، مش أطراف الصوابع عشان ما تخرمش الغشاء المخاطي."
    },
    {
      "cue": "ثبّت وراقب",
      "body": "غرزة أو جهاز تثبيت للفرج؛ تأكد إن البول بيعدّي، تابع النسيج وفك التثبيت قبل الولادة."
    }
  ]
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
  "tip": "تخيّل حزام تحت الجلد بيلمّ الفرج من حواليه، لكن مايقفلش مجرى البول.",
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
  "source": "Lecture 6 • p.15 (illustrated diagram); Section 8 • p.7",
  "memory": [
    {
      "cue": "بعد الإرجاع",
      "body": "رجّع الهبوط، نظّف مكان الغرزة وطهّره."
    },
    {
      "cue": "الحزام تحت الجلد",
      "body": "إبرة [[Bühner]] وشريط نايلون [[nylon tape]]، يعدّي تحت الجلد حوالين الفرج من فتحات صغيرة فوق وتحت حسب الرسم، مش جوه جدار المهبل."
    },
    {
      "cue": "اربط وسيب فتحة",
      "body": "يتثبت الشريط من غير ضغط زائد، وتفضل فتحة للبول. راقب النسيج وفك الغرزة قبل الولادة."
    }
  ]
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
  "tip": "احفظها بأرقام وأشكال: مسامير تلاتة، شاش اتنين، وحزام مبطّن من بره.",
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
  "source": "Lecture 6 • pp.14–15",
  "memory": [
    {
      "cue": "مسامير وكرات خشب",
      "body": "٣ غرز: فوق، في النص، وقرب تحت؛ تسيب فتحة تحت عشان البول."
    },
    {
      "cue": "شاش",
      "body": "شريط معقّم وإبرة [[seton needle]]، غرزتين فوق وتحت مع فتحة بول. عيبه عدوى وتحلل الشاش خلال أسبوع أو اتنين وصديد وندبات."
    },
    {
      "cue": "الحزام الخارجي",
      "body": "[[Vulvar truss]] جلد أو معدن مبطّن بفوطة على الفرج؛ حبال ناحية الرقبة والصدر. التبطين يحمي عند القوس الإسكي، والجهاز سهل يتفحص ويتعدل في البقر المربوط."
    },
    {
      "cue": "الغرز التانية",
      "body": "غرز ما بتعديش في جدار المهبل: [[shoe-tape-like]]، و[[Bühner]]، و[[Mintscheff]]. وفي النعاج جهاز تثبيت للهبوط."
    }
  ]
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
  "tip": "المباشر: بتلف الرحم نفسه عكس الالتواء؛ لازم تكون قادر توصل للجنين من المهبل.",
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
  "source": "Lecture 6 • p.22",
  "memory": [
    {
      "cue": "ينفع إمتى؟",
      "body": "التواء في مستوى العنق [[cervical torsion]]، الطريق مفتوح والدرجة مناسبة، والسكشن بيذكر أقل من [[180–240°]]. مش الالتواء اللي قدام العنق. حدد الاتجاه والدرجة الأول."
    },
    {
      "cue": "حضّر البقرة",
      "body": "تخدير خلفي والأم واقفة، ارفع الخلف بصورة مناسبة. السكشن بيذكر فتح الأكياس لو لازمة للوصول بعد تقييم الحالة."
    },
    {
      "cue": "امسك الطرف",
      "body": "الوصول للرجل عند المشط الأمامي أو الخلفي [[metacarpal / metatarsal]]، تثني الركبة أو العرقوب وترجّع الجنين عشان مساحة."
    },
    {
      "cue": "لف عكس",
      "body": "حركة دورانية تدريجية ورفع للطرف ناحية عكس اتجاه الالتواء؛ التصحيح من ناحية الرحم والفتحة الداخلية للعنق. وبعدها افحص التصحيح واتساع العنق والجنين."
    }
  ]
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
  "tip": "غير المباشر: بدل ما تلف الرحم، ثبّت الرحم نسبيًا ولف جسم البقرة في نفس اتجاه الالتواء.",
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
  ],
  "memory": [
    {
      "cue": "اعرف الاتجاه وحضّر",
      "body": "حدد الاتجاه والدرجة؛ تخدير خلفي وغسيل الأعضاء الخارجية. الأم تنام على نفس جنب الالتواء."
    },
    {
      "cue": "ثبّت الجسم والرحم",
      "body": "اربط الرجلين الأماميين والخلفيين بحبال مع المساعدين (أو الأربع مع بعض) عشان تقلل حركة الرحم."
    },
    {
      "cue": "حسب الدرجة",
      "body": "فوق [[180°]] والعنق مقفول: تتلمس الثنية الحلزونية [[spiral fold]]. أقل من [[180°]] والجنين متاح: الإمساك بالجنين يساعد على تثبيت الرحم حسب المحاضرة."
    },
    {
      "cue": "لف نفس الاتجاه",
      "body": "لف جسم الأم في نفس اتجاه الالتواء مع ثبات نسبي للرحم. التصحيح من ناحية المهبل والفتحة الخارجية للعنق."
    },
    {
      "cue": "نص لفة ثم فحص",
      "body": "بعد [[180°]] تتراجع لوضع البداية ببطء أو تتعدل فوق الرجلين المثنيتين، وتفحص مرة تانية. لو مش بيتفك، إعادة تقييم أو قيصرية."
    },
    {
      "cue": "امتى قيصرية؟",
      "body": "لو الالتواء مش قابل للفك، أو العنق لسه مش متسع بعد الفك، أو الالتواء قدام العنق [[pre-cervical torsion]]."
    }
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
  "tip": "نفس فكرة لف البقرة، لكن بدل الاعتماد على الإيد لتثبيت الرحم، اللوح الخشبي هو اللي بيثبّته.",
  "images": [
    {
      "src": "assets/ops-lec-6-24-1.webp",
      "caption": "Schaffer plank method — Lecture 6 p.24"
    }
  ],
  "source": "Lecture 6 • p.24",
  "notes": [
    "**Advantages:** uterus remains fixed while the dam turns slowly; less assistance needed; easier veterinary vaginal palpation to verify correct direction."
  ],
  "memory": [
    {
      "cue": "مكان اللوح",
      "body": "حدد اتجاه الالتواء، الأم على نفس الجنب. لوح خشب عريض فوق الفلانك وطرفه التاني على الأرض؛ أبعاده في المنهج [[2–3 m]] طول و[[30–40 cm]] عرض."
    },
    {
      "cue": "ثبّت ولف",
      "body": "المساعد يثبّت الرحم عن طريق اللوح، والباقيين يلفوا جسم الأم ببطء من حبال الرجلين في نفس اتجاه الالتواء."
    },
    {
      "cue": "افحص",
      "body": "بالفحص المهبلي تتأكد من اتجاه اللف وفك الالتواء وتراجع اتساع العنق."
    },
    {
      "cue": "ليه اللوح؟",
      "body": "يثبت الرحم أثناء اللف البطيء، يحتاج مساعدين أقل، وبيسهّل الفحص أثناء التصحيح."
    }
  ]
}
];
