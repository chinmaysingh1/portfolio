export type ModalSection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
};

export type ProjectModal = {
  gradient: "blue" | "purple" | "dark";
  tag: string;
  title: string;
  image?: string;
  imageAlt?: string;
  skills: string[];
  sections: ModalSection[];
  website?: { label: string; href: string };
  github?: string;
};

export type Project = {
  id: string;
  tag: string;
  title: string;
  award?: string;
  blurb: string;
  tech: string[];
  glow?: "blue" | "purple";
  size: "large" | "medium" | "full" | "half";
  modal?: ProjectModal;
  href?: string;
  cta?: string;
};

export const projects: Project[] = [
  {
    id: "kairs",
    tag: "Startup • Medical Device",
    title: "KAIRS",
    award: "🏆 $44.7k Won",
    blurb:
      "Co-Founder, Jul 2024 to Present. A wearable knee sleeve that tracks how a patient's knee actually moves during at-home rehab, so clinicians can see recovery between visits. Undergraduate Runner-Up: 2026 Collegiate Inventors Competition. 2nd Place and People's Choice: 2026 UNC Gillings Pitch Competition. Winner: NC State VenturePack Grand Prize 2025. Global First Runner-Up: 2024 Medtronic/BMES Student Design Competition.",
    tech: ["C++", "ESP32-C6", "BLE", "Python", "Medical Device Design"],
    glow: "blue",
    size: "large",
    modal: {
      gradient: "blue",
      tag: "Startup Venture • Medical Device",
      title: "KAIRS: Knee Artificial Intelligence Rehabilitation Sleeve",
      image: "/assets/KAIRS_Pitch.webp",
      imageAlt: "KAIRS Device",
      skills: ["🔌 C++ / ESP32-C6", "🐍 Python", "📡 IMU Sensor Fusion", "📶 Bluetooth Low Energy"],
      sections: [
        {
          title: "The Unmet Clinical Need",
          paragraphs: [
            "Following a personal orthopedic injury and speaking to multiple clinicians, I realized that many forms of orthopedic rehabilitation are often unmonitored or lack the proper data to inform clinicians' decisions, leading to poor recovery outcomes and high rates of re-injury. In particular, one of the largest areas of rehabilitation is post-operative knee rehabilitation.",
          ],
        },
        {
          title: "The Solution",
          paragraphs: [
            "KAIRS (Knee Artificial Intelligence Rehabilitation Sleeve) is a wearable knee sleeve that tracks how a patient's knee actually moves during at-home rehab, so clinicians can see recovery between visits instead of relying on check-ins. I co-founded it in July 2024.",
          ],
        },
        {
          title: "My Contributions",
          list: [
            "Wrote all device firmware in C++ (PlatformIO, ESP32-C6) across 5 prototypes: dual IMUs at 200 Hz, Bluetooth Low Energy streaming to a mobile app, 12-hour battery.",
            "Knee flexion tracks a goniometer within 2° mean absolute error in pilot testing.",
            "Co-developing the recovery score, which combines knee kinematics with psychological readiness to return to sport (ACL-RSI).",
            "Ran 100+ customer discovery interviews with orthopedic surgeons, physical therapists, and physiatrists.",
            "Wrote the patentability and prior-art analysis (19 verified references).",
          ],
        },
        {
          title: "Impact & Awards",
          list: [
            "$44,700 Funding: Non-dilutive, from 8 pitch competitions plus a 1789 Student Venture Fund grant.",
            "2nd Place and People's Choice: 2026 UNC Gillings Pitch Competition.",
            "Undergraduate Runner-Up: 2026 Collegiate Inventors Competition, presented to National Inventors Hall of Fame inductees and USPTO officials at USPTO headquarters in Alexandria, Virginia.",
            "Student Venture Fund: UNC-Chapel Hill 2026 Student Venture Fund recipient.",
            "Grand Champion: NC State VenturePack Challenge 2025 (also voted Audience's Choice Winner).",
            "First Place: Winner of i4 competition at 2026 UNC/NCSU Lampe Joint Department of Biomedical Engineering Design Symposium.",
            "Viewer's Choice Award: 2026 Joan and Chester Luby Pitch Competition (Innovate Carolina).",
            "Global Runner-Up: 2nd Place at 2024 BMES/Medtronic Student Design Competition.",
            "Second Place: 2nd place at the 2025 NC State Wolf Den Competition.",
            "Top 8 Worldwide: Finalist in the Digital Health Track at the 2026 Johns Hopkins Healthcare Design Competition, selected from 568 teams across 43 countries.",
          ],
        },
      ],
      website: { label: "Our Website", href: "https://www.kairs.ai/" },
      github: "https://github.com/chinmaysingh1/kairs-firmware.git",
    },
  },
  {
    id: "igem",
    tag: "Startup • Synthetic Biology",
    title: "Cualli, LLC",
    award: "🥇 iGEM Gold • $10.7k Raised",
    blurb:
      "Co-Founder & CFO, Oct 2026 to Present. Engineering probiotics that sequester PFAS (\"forever chemicals\") in the gut. Cualli spun out of UNC's 2025 iGEM project, where I led the wet lab team. 3rd Place: Carolina Pitch Fest 2026.",
    tech: ["Synthetic Biology", "Fundraising", "Business Strategy"],
    glow: "purple",
    size: "medium",
    modal: {
      gradient: "purple",
      tag: "Startup Venture • Synthetic Biology",
      title: "Cualli: Living Medicine for PFAS",
      image: "/assets/iGEM.webp",
      imageAlt: "UNC iGEM team at the 2025 Grand Jamboree",
      skills: [
        "💼 Fundraising & Strategy",
        "🧬 Genetic Recombineering",
        "🧫 E. coli Culture",
        "⚡️ Electrochemistry",
      ],
      sections: [
        {
          title: "The Venture",
          paragraphs: [
            "Cualli is engineering probiotics that sequester PFAS (\"forever chemicals\") in the gut. It spun out of UNC's 2025 iGEM project, where I led the wet lab team.",
            "I'm Co-Founder & CFO (Oct 2026 to Present). Before that I was Co-Founder & Co-CTO (Jan 2026 to Oct 2026).",
          ],
          list: [
            "Run Cualli's budget and fundraising; $10,700 raised in non-dilutive funding from 2 competitions and 2 1789 Student Venture Fund grants.",
            "Led R&D on the proof of concept and core technology before the spinout.",
            "3rd place at Carolina Pitch Fest (Oct 2026) and a Fall 2026 1789 Student Venture Fund award.",
          ],
        },
        {
          title: "Origins: UNC iGEM",
          paragraphs: [
            "Cualli grew out of the UNC iGEM team, where I served as Wet Lab Team Lead from January 2025 to February 2026, managing a team of 6 researchers to develop a novel probiotic aimed at environmental health.",
            "We engineered Nissle 1917 E. coli, which have a natural affinity to uptake PFAS, to knock out the AcrB gene within the TolC efflux pump complex. We hypothesized this would prevent PFAS (Forever Chemicals) from re-entering the human gut, reducing systemic toxicity.",
            "Our work and experimentation led to a gold medal at the 2025 iGEM Grand Jamboree in Paris, France.",
          ],
        },
        {
          title: "iGEM Wet Lab Contributions",
          list: [
            "Organized bi-weekly lab workflows, managed check-ins with members, and discussed project directions.",
            "Wrote all experimental protocols and validated with Sode Lab members.",
            "Conducted proof of concept experiment with small-molecule inhibitor.",
            "Cultivated wildtype Nissle 1917 E. coli and treated in triplicate form with PFAS and GPN, and just PFAS, to establish a control and an experimental group.",
            "Conducted E. coli transformation via RecA-mediated recombination.",
            "Assessed viable transformed colonies via gel electrophoresis.",
            "Built upon and further developed a novel electrochemistry technique to quantify PFAS concentrations in extracellular and intracellular environments of Nissle 1917 E. coli for both proof of concept and transformation experiments.",
            "Wrote MATLAB code, importing and analyzing experimentation data after collection.",
            "Presented on findings and experiments at the iGEM Grand Jamboree in Paris, France.",
            "Presented findings to large groups and managed sub-team coordination.",
          ],
        },
      ],
      website: { label: "Our Website", href: "https://cualli.bio" },
      github: "https://github.com/chinmaysingh1/iGEMMATLAB.git",
    },
  },
  {
    id: "cbid-lymphedema",
    tag: "Johns Hopkins CBID • Medical Device",
    title: "Expanding Access to Surgical Lymphedema Treatment",
    blurb:
      "CBID team project, Jun 2026 to Present. Lymphovenous anastomosis (LVA) can treat lymphedema, but it takes supermicrosurgery skills most microsurgeons don't have. We're designing a device so more microsurgeons can offer it.",
    tech: ["Needs-Finding", "Microsurgery", "Medical Device Design"],
    glow: "blue",
    size: "half",
    modal: {
      gradient: "blue",
      tag: "CBID Team Project • Johns Hopkins • Jun 2026 to Present",
      title: "Expanding Access to Surgical Lymphedema Treatment",
      skills: [
        "🩺 Clinical Shadowing",
        "🗣️ Surgeon Interviews",
        "🔍 Needs-Finding",
        "⚖️ Concept Evaluation",
      ],
      sections: [
        {
          title: "The Need",
          paragraphs: [
            "After clinical immersion in microsurgery, peripheral nerve, and reconstructive surgery, our team chose lymphedema as our need. Lymphovenous anastomosis (LVA) can treat it, but the procedure takes supermicrosurgery skills most microsurgeons don't have. We're designing a device so more microsurgeons can offer it.",
          ],
        },
        {
          title: "What I've Done",
          list: [
            "180+ hours of clinical shadowing and 50+ surgeon interviews through the Hopkins program to define the need.",
            "Mapped other specialties that could use the same device, including surgical oncology, gynecologic oncology, head and neck surgery, and interventional radiology.",
            "Building an objective framework to evaluate and narrow our device concepts.",
          ],
        },
      ],
    },
  },
  {
    id: "cbid-intelehealth",
    tag: "Johns Hopkins CBID • Global Health",
    title: "Bringing Musculoskeletal Rehabilitation Closer to Rural Indian Communities",
    blurb:
      "CBID global health project with Intelehealth, Jun 2026 to Present. Bringing joint and musculoskeletal care to rural patients through Intelehealth's telemedicine network. 80+ patient and clinician interviews across three sites in India.",
    tech: ["Global Health", "Telemedicine", "iOS Prototyping", "Ethnography"],
    glow: "purple",
    size: "half",
    modal: {
      gradient: "purple",
      tag: "CBID Global Health Project with Intelehealth • Jun 2026 to Present",
      title: "Bringing Musculoskeletal Rehabilitation Closer to Rural Indian Communities",
      skills: [
        "🌏 Field Interviews",
        "🧭 Ethnographic Research",
        "📱 iOS Prototyping",
        "🩺 Triage Design",
      ],
      sections: [
        {
          title: "The Project",
          paragraphs: [
            "A CBID global health team working with Intelehealth to bring joint and musculoskeletal care to rural patients through its telemedicine network.",
          ],
        },
        {
          title: "What I've Done",
          list: [
            "80+ patient and clinician interviews across three sites in India: rural Nashik (Peth and Surgana), urban Bangalore, and Gadchiroli with SEARCH.",
            "Researched how culture, gender, health literacy, and cost shape care-seeking for joint pain, which fed the team's field plan.",
            "Built the iPhone version of the team's rules-based triage prototype for frontline health workers, demoed to Intelehealth in Dec 2026.",
          ],
        },
      ],
    },
  },
  {
    id: "gemma-intake",
    tag: "AI/ML • Global Health",
    title: "Multilingual Clinical Intake Model",
    blurb:
      "Final project, AI/ML in Global Health (Johns Hopkins), Sep 2026 to Dec 2026. A voice-based telehealth intake model that picks the next question from Intelehealth's Ayu clinical protocols and writes up a full history for the remote doctor. LoRA fine-tuned Gemma 4 E4B reached 99.3% full-turn accuracy vs. 90.7% for the base model, on synthetic data.",
    tech: ["LLM Fine-Tuning", "LoRA", "Python", "Global Health"],
    glow: "blue",
    size: "full",
    modal: {
      gradient: "blue",
      tag: "Final Project • AI/ML in Global Health • Johns Hopkins • Sep 2026 to Dec 2026",
      title: "Multilingual Clinical Intake Model (Gemma 4 E4B)",
      skills: [
        "🧠 LoRA Fine-Tuning",
        "🐍 Python",
        "🗣️ Multilingual Speech Data",
        "☁️ Google Colab",
      ],
      sections: [
        {
          title: "The Project",
          paragraphs: [
            "A voice-based intake model for telehealth. It takes what a patient says during a visit, picks the next question from Intelehealth's Ayu clinical protocols, and writes up a full history for the remote doctor. I presented it to Intelehealth's CEO and co-founders.",
          ],
        },
        {
          title: "Results",
          list: [
            "LoRA fine-tuned Gemma 4 E4B on ~15,600 synthetic spoken answers in English, Hindi, Marathi, and Spanish.",
            "99.3% full-turn accuracy vs. 90.7% for the base model, and 98.7% on held-out chief complaints.",
            "Results are on synthetic data. Built in Python on Google Colab.",
          ],
        },
      ],
    },
  },
  {
    id: "capstone",
    tag: "Engineering",
    title: "Senior Design",
    blurb:
      "Project Lead. Built a haptic feedback glove and VR environment for neurorehabilitation after stroke.",
    tech: ["ESP32", "C++", "Unreal Engine 5"],
    glow: "purple",
    size: "medium",
    modal: {
      gradient: "dark",
      tag: "Electronics and Medical Device Design",
      title: "Three Musketeers: A Haptic Feedback Glove for Neurorehabilitation",
      image: "/assets/ThreeMusk.webp",
      imageAlt: "Senior Design Team",
      skills: ["🔌 ESP32 / C++", "🎮 Unreal Engine 5", "🖨️ 3D Printing", "⚙️ Servo Motors"],
      sections: [
        {
          title: "Role: Team Lead & Environment Designer",
          paragraphs: [
            "Organized group and searched for unmet clinical needs within the space of neuroscience and brain-computer interfaces.",
          ],
        },
        {
          title: "Key Contributions",
          list: [
            "Established connections with multiple clinicians in areas of BCI research.",
            "Established connection with Dr. Chad Bouton of the Northwell Feinstein Institute of Bioelectronic Medicine through Dr. Robert Langer.",
            "Developed Proof of Concept in Unreal Engine 5, using Blueprints and Epic Games' Fab Asset Manager.",
            "Developed bill of materials for supplies needed to develop haptic feedback glove.",
            "Built the glove on an ESP-32 architecture with servo motors, power supplies, and extensive 3-D printing, handling the soldering and wiring and writing the firmware in C++ with PlatformIO.",
            "Coordinated efforts to visit Bouton Lab in New York City, New York to learn more about their technologies and research, as well as how to establish tech to best assist the lab.",
          ],
        },
      ],
      github: "https://github.com/acastiller1212/UNCSeniorDesign2526.git",
    },
  },
  {
    id: "biocast",
    tag: "Media • Web Dev",
    title: "BioCast",
    blurb:
      "Co-Founder & Host. Interviewed leaders like Dr. Robert Langer, Directors of the NIH, and more.",
    tech: ["Science Communication", "Web Development"],
    size: "medium",
    modal: {
      gradient: "dark",
      tag: "Web Development & Media",
      title: "BioCast Podcast",
      image: "/assets/BioCastLogo.webp",
      imageAlt: "BioCast Website",
      skills: ["💻 HTML/CSS/JS", "🎙️ Adobe Audition", "📢 Marketing"],
      sections: [
        {
          title: "The Project",
          paragraphs: [
            "Co-founded a podcast alongside Parth Shirolkar to bridge the gap between complex biological research and the public, particularly within a post-Covid-19 world, where medical misinformation is rampant.",
            "Another goal is to show how some of the most prolific researchers live and establishing a connection between them and the general public.",
          ],
        },
        {
          title: "Contributions",
          list: [
            "Coded entire website from scratch using HTML and CSS.",
            "Cold emailed guests and established connections with Dr. Robert Langer and Dr. Eric Green.",
            "Coordinated and collaborated on interview logistics with some of the greatest minds in science.",
            "Established connections with JP Flores, Host of From where does it STEM?. Co-hosted multiple episodes with him.",
            "Wrote questions and interview scripts.",
            "Conducted interviews via Zoom or in-person in some cases.",
            "Edited most episodes using Audacity or Adobe Audition.",
          ],
        },
        {
          title: "Notable Guests",
          list: [
            "Dr. Robert Langer: Co-founder of Moderna.",
            "Dr. Eric Green: Former Director of the NHGRI.",
            "Dr. Sethuraman Panchanathan: Director of the NSF.",
            "Dr. Karolin Luger: researcher who discovered the 3-D structure of chromatin and the nucleosome.",
            "Dr. Chad Bouton: inventor of the Double Neural Bypass; prolific BCI researcher, and PI of the Bouton Lab.",
          ],
        },
      ],
      website: { label: "Our Website", href: "https://www.biocast.co/" },
      github: "https://github.com/chinmaysingh1/biocast.git",
    },
  },
  {
    id: "ewh",
    tag: "Leadership",
    title: "Engineering World Health @ UNC",
    blurb: "President and Founder. Organized UNC's inaugural 'Engineer-A-Thon'.",
    tech: ["Leadership", "Event Organization"],
    size: "medium",
    modal: {
      gradient: "dark",
      tag: "Leadership & Electronics",
      title: "Engineering World Health",
      image: "/assets/EWH.webp",
      imageAlt: "Circuit Building",
      skills: ["🔌 Soldering", "💡 Circuit Design", "👥 Event Planning"],
      sections: [
        {
          title: "Role: President",
          paragraphs: [
            "I re-opened and led the UNC Chapter, focusing on hands-on engineering skills for undergraduates.",
          ],
        },
        {
          title: "Impact",
          list: [
            "Engineer-A-Thon: Organized UNC's first event for 40+ students, fundraising and managing a $2,000 corporate budget.",
            "Guest Speakers: Hosted Dr. Robert Langer and Dr. Eric Green as guest speakers for the chapter.",
            "Skills Workshops: Personally instructed 20+ students in soldering and electronics training to build optical heart rate monitors and pressure calibration kits.",
            "Career Advice and Future Goals: Conducted fireside chat with UNC professors regarding career prospects within biomedical engineering, as well as post-graduation plans for BME students.",
          ],
        },
      ],
    },
  },
];

export const personalCards: Project[] = [
  {
    id: "mission",
    tag: "Purpose • Clinical Translation",
    title: "Why I Build",
    blurb:
      "Driven by the goal of becoming a physician-engineer. Building at the intersection of neuroscience, rehabilitation technology, and hardware design.",
    tech: ["Neuroengineering", "Global Health", "Problem Solving"],
    glow: "blue",
    size: "full",
    modal: {
      gradient: "blue",
      tag: "Purpose • Clinical Translation",
      title: "Why I Build",
      skills: ["🧠 Neuroscience", "🦾 Rehabilitation", "⚙️ Device Design"],
      sections: [
        {
          title: "The Mission",
          paragraphs: [
            "I want to become a physician-engineer because I am drawn to the space where medicine and engineering fail to fully meet. In healthcare, patients are often asked to recover within systems that are fragmented, reactive, and limited by tools that were never designed around how people actually live and heal. I want to help close that gap by building technologies that do more than perform well in theory—they need to work in the clinic, in the home, and in the uncertainty of real life.",
          ],
        },
        {
          title: "From Problem to Practice",
          paragraphs: [
            "My work sits at the intersection of neuroscience, rehabilitation, and human-centered design. I am most motivated by problems where biology, hardware, and behavior collide: restoring movement, improving recovery, and creating systems that clinicians can trust and patients can actually use. Long term, I do not just want to study disease or invent devices in isolation. I want to become the kind of builder who can understand a problem at the bedside, trace it to its technical roots, and create something practical enough to change care.",
          ],
        },
        {
          title: "Discipline Beyond the Lab",
          paragraphs: [
            "Outside of engineering, Taekwondo has shaped how I think about growth: repetition, restraint, humility, and the willingness to keep refining what is still imperfect. That mindset carries directly into how I build. The goal is not just to make something impressive once. It is to make something reliable, rigorous, and worthy of real trust.",
          ],
        },
      ],
    },
  },
  {
    id: "adventures",
    tag: "Systems • Exploration",
    title: "How I Think",
    blurb:
      "Applying a strategic mindset to everyday life—from navigating new cultures globally to beating the clock in escape rooms.",
    tech: ["Escape Rooms", "International Travel"],
    size: "half",
    modal: {
      gradient: "purple",
      tag: "Systems • Exploration",
      title: "How I Think",
      skills: ["🌍 Perspective", "🧩 Systems Thinking", "🤝 Teamwork"],
      sections: [
        {
          title: "Strategy Under Pressure",
          paragraphs: [
            "I love escape rooms because they compress everything I enjoy about problem-solving into one space: incomplete information, hidden constraints, time pressure, and the need to think clearly with other people. The best breakthroughs rarely come from brute force. They come from pattern recognition, communication, and noticing what others overlook. That instinct shows up everywhere in my work, from research and prototyping to leadership and collaboration.",
          ],
        },
        {
          title: "A Wider Lens",
          paragraphs: [
            "Travel has also changed the way I think about innovation. Seeing different places, cultures, and ways of living has made me more skeptical of one-size-fits-all solutions and more aware that useful technology has to fit real people in real contexts. That perspective matters to me because healthcare is never just a technical problem. It is also a human one, shaped by environment, access, culture, and trust.",
          ],
        },
        {
          title: "Fun!",
          paragraphs: [
            "Aside from escape rooms and traveling, I am a huge fan of watching shows, anime, and more. A few of my all-time favorites (in no particular order): Breaking Bad, Better Call Saul, Steins;Gate, Fullmetal Alchemist: Brotherhood, and Severance.",
            "Some of the shows I'm watching right now: NCIS, Agent Kim Reactivated, and Re:Zero Season 4.",
          ],
        },
      ],
    },
  },
  {
    id: "workbench",
    tag: "Hardware • Hobbies",
    title: "Workbench & Hardware",
    blurb:
      "Exploring embedded systems, microcontrollers, and retro-tech displays beyond the laboratory.",
    tech: ["ESP32 / Pi", "Nixie Tubes", "Mechanical Keyboards"],
    glow: "purple",
    size: "half",
    href: "/hardware",
    cta: "View Projects",
  },
];

export const tickerSkills = [
  "TensorFlow",
  "Python",
  "MATLAB",
  "AlphaFold",
  "Unreal Engine 5",
  "Rapid Prototyping",
  "PCB Design",
  "R Analysis",
  "Stem Cell Culture",
  "Antibody Engineering",
  "PyTorch",
  "C++",
  "ESP32",
  "PlatformIO",
  "IMU Sensor Fusion",
  "Bluetooth Low Energy",
  "LoRA Fine-Tuning",
  "Customer Discovery",
  "Clinical Needs-Finding",
  "Risk Analysis",
  "Verification Testing",
];

export type TimelineEntry = {
  date: string;
  role: string;
  title: string;
  institution: string;
  body: string;
  tech?: string[];
};

export const education: TimelineEntry[] = [
  {
    date: "Jun 2026 to May 2027",
    role: "Graduate Program",
    title: "Johns Hopkins University",
    institution: "Center for Bioengineering Innovation and Design (CBID) • GPA 4.0",
    body: "One of 23 students selected worldwide for the CBID M.S.E. program in Biomedical Engineering. Clinical immersion in microsurgery, peripheral nerve, and reconstructive surgery: 180+ hours of clinical shadowing and 50+ surgeon interviews. Team need: lymphovenous anastomosis (LVA) for lymphedema that microsurgeons without supermicrosurgery training can perform. Global health project with Intelehealth on orthopedic care in rural India. Teaching Assistant, BME Design Team Program.",
    tech: ["Translational Engineering", "Medical Device Design", "Global Health"],
  },
  {
    date: "Aug 2022 to May 2026",
    role: "Undergraduate Program",
    title: "UNC Chapel Hill & NC State University",
    institution: "Lampe Joint Department of Biomedical Engineering",
    body: "Earned a B.S. in Biomedical Engineering with a Minor in Data Science. Awarded Dean's List honors for 8 consecutive semesters. Campus leader serving as President of Engineering World Health and Wet-Lab Lead for the Gold-Medal winning UNC iGEM team.",
    tech: ["Neuroengineering", "Synthetic Biology", "Data Science"],
  },
  {
    date: "Aug 2020 to May 2022",
    role: "High School",
    title: "North Carolina School of Science and Mathematics",
    institution: "High School Diploma",
    body: "Selected to attend the nation's top-ranked public residential high school for gifted students. Completed rigorous, specialized coursework in advanced STEM principles, laying the foundational framework for a career in bioengineering.",
    tech: ["Advanced STEM", "Residential Program"],
  },
];

export const experience: TimelineEntry[] = [
  {
    date: "Aug 2026 to Present",
    role: "Teaching Assistant",
    title: "BME Design Team Program",
    institution: "Johns Hopkins University • Baltimore, MD",
    body: "Team Leaders Class TA and design team TA for the Johns Hopkins BME undergraduate design program. Support 18 student team leads across 16 design teams in the Team Leaders Class, and grade Team Leaders Class assignments, including project plans and budgets, alongside the other TAs and faculty. TA for 2 design teams, with weekly check-ins and biweekly desk reviews alongside their faculty mentors.",
    tech: ["Design Reviews", "Mentorship", "Teaching"],
  },
  {
    date: "Jan 2025 to May 2026",
    role: "Teaching Assistant",
    title: "Junior Design & Manufacturing (BMME 398)",
    institution:
      "Lampe Joint Department of Biomedical Engineering at the University of North Carolina at Chapel Hill and North Carolina State University",
    body: "Facilitated lab sections for the Junior Design and Manufacturing course. Instructed students and graded assignments for the VR Module (Unreal Engine 5 and game development for biomedical applications) and the Cell Culture Module (mammalian cell culture), and assisted with machine shop and fabrication lab maintenance.",
    tech: ["Unreal Engine 5", "VR", "Cell Culture", "Teaching"],
  },
  {
    date: "Jan 2025 to May 2026",
    role: "Undergraduate Researcher",
    title: "Sode Lab",
    institution:
      "Lampe Joint Department of Biomedical Engineering at the University of North Carolina at Chapel Hill and North Carolina State University",
    body: "Conducted scFv antibody research under mentorship of Dr. Madoka Nagata to develop pH-specific antibodies for diabetes sensing in continuous glucose monitor development. Leveraged AlphaFold to predict 3D structures and cultivated genetically modified E. coli.",
    tech: [
      "AlphaFold",
      "Antibody Engineering",
      "Bacterial Cell Culture",
      "Binding affinities",
    ],
  },
  {
    date: "Aug 2023 to May 2024",
    role: "Peer Mentor",
    title: "How Cells Function (BIOL 103)",
    institution: "University of North Carolina at Chapel Hill",
    body: "Served as a peer mentor for students in BIOL 103. Answered questions, tutored students, and held weekly office hours to strengthen understanding of lectures and assignments.",
    tech: ["Peer Mentoring", "Cell Biology", "Teaching"],
  },
  {
    date: "Dec 2022 to Dec 2024",
    role: "Undergraduate Researcher",
    title: "Stein Lab",
    institution: "University of North Carolina at Chapel Hill",
    body: "Cultivated and differentiated brain organoids from iPSCs to examine biomarkers of autism spectrum disorder (ASD) and cortical hyperexpansion. Assisted with mycoplasma testing via gel electrophoresis.",
    tech: ["Stem Cells", "3-D Brain Organoids"],
  },
  {
    date: "Jun 2022 to Dec 2024",
    role: "Undergraduate Researcher",
    title: "Zylka Lab",
    institution: "University of North Carolina at Chapel Hill",
    body: "Studied effects of spinal macrophages on nociceptive pain. Induced cytokine secretion via agonist antibodies and quantified results using Fiji and ImageJ. Quantified cell counts in sex-specific RAG induction of mouse spinal cords. Examined effects of azoxystrobin on mice brains.",
  },
  {
    date: "Aug 2021 to Dec 2022",
    role: "Research Intern",
    title: "Troester Lab",
    institution: "University of North Carolina at Chapel Hill",
    body: "Assisted with the Carolina Breast Cancer Study's Third Phase. Documented data, analyzed tumors, and utilized NanoDrop machines to record DNA concentrations. Conducted research on epigenetics and racial disparities among breast cancer patients.",
  },
];

export type Award = {
  icon: string;
  title: string;
  org: string;
  detail: string;
  tier?: "gold" | "silver";
  // Featured entries span the full grid row and show date, prizes, and a source link.
  featured?: boolean;
  date?: string;
  prizes?: string[];
  context?: string;
  link?: { label: string; href: string };
};

export const awards: Award[] = [
  {
    icon: "🏅",
    title: "Undergraduate Runner-Up",
    org: "Collegiate Inventors Competition",
    date: "October 2026",
    prizes: ["$5,000 Cash Prize", "USPTO Patent Acceleration Certificate"],
    detail:
      "KAIRS was named one of 10 national finalists from 160 applicants, then placed second among the five undergraduate teams. We presented to a judging panel of National Inventors Hall of Fame inductees and USPTO officials at USPTO headquarters in Alexandria, Virginia.",
    context:
      "Established in 1990, the national collegiate invention competition is run by the National Inventors Hall of Fame and sponsored by the U.S. Patent and Trademark Office.",
    link: {
      label: "Official 2026 winners announcement",
      href: "https://www.invent.org/news/cic/2026/winners",
    },
    tier: "gold",
    featured: true,
  },
  {
    icon: "🥈",
    title: "2nd Place and People's Choice",
    org: "UNC Gillings Pitch Competition 2026",
    detail: "Judges' 2nd place plus the audience vote for KAIRS. UNC Gillings School of Global Public Health, Nov 2026.",
    tier: "silver",
  },
  {
    icon: "🥉",
    title: "3rd Place",
    org: "Carolina Pitch Fest 2026",
    detail: "Placed third with Cualli. Innovate Carolina, Oct 2026.",
  },
  {
    icon: "🌍",
    title: "Top 8 Worldwide",
    org: "Johns Hopkins Healthcare Design Comp 2026",
    detail: "Digital Health Track finalist, from 568 teams across 43 countries.",
  },
  {
    icon: "🥇",
    title: "First Place, i4",
    org: "UNC/NCSU BME Design Symposium 2026",
    detail: "Lampe Joint Department of Biomedical Engineering.",
  },
  {
    icon: "🎤",
    title: "Viewer's Choice Award",
    org: "Luby Pitch Competition 2026",
    detail: "Won $15,000 for KAIRS at Innovate Carolina's Joan and Chester Luby Pitch Competition, Apr 2026.",
  },
  {
    icon: "🧬",
    title: "iGEM Gold Medal",
    org: "iGEM Grand Jamboree 2025",
    detail: "UNC iGEM (became Cualli). Wet Lab Team Lead; presented at the Grand Jamboree in Paris.",
    tier: "gold",
  },
  {
    icon: "🏆",
    title: "Grand Prize Winner",
    org: "NC State VenturePack 2025",
    detail: "Won $12,500 in non-dilutive funding for KAIRS.",
    tier: "gold",
  },
  {
    icon: "🗳️",
    title: "Audience Choice",
    org: "NC State VenturePack 2025",
    detail: "Voted best startup by audience.",
  },
  {
    icon: "🥈",
    title: "2nd Place Global",
    org: "BMES/Medtronic Design Comp",
    detail: "AI/ML in Sports Injury Treatment track.",
    tier: "silver",
  },
  {
    icon: "💡",
    title: "KEEN Award",
    org: "Entrepreneurial Mindset",
    detail: "UNC BEAM MakerFest Fall 2024.",
  },
  {
    icon: "🎓",
    title: "Dean's List",
    org: "Academic Excellence",
    detail: "Awarded 8 consecutive semesters.",
  },
];

export const hardwareProjects: Project[] = [
  {
    id: "nixie",
    tag: "Retro-Tech • Electronics",
    title: "IN-14 Nixie Tube Displays",
    blurb:
      "Designing and building functional art pieces using vintage Soviet vacuum tubes and custom PCBs.",
    tech: ["Soldering", "Circuit Design"],
    glow: "purple",
    size: "large",
  },
  {
    id: "nas",
    tag: "Security • Privacy",
    title: "Building Home NAS",
    blurb:
      "Modifying a Raspberry Pi 5 to self-host media and function as a Network Attached Storage (NAS).",
    tech: ["Digital Security", "Networking"],
    size: "medium",
  },
  {
    id: "portfolio-site",
    tag: "WebDev • UI/UX",
    title: "Coding Personal Portfolio Website",
    blurb: "Designing and building my own personal portfolio website.",
    tech: ["HTML", "CSS", "JavaScript"],
    size: "medium",
  },
  {
    id: "repair",
    tag: "Right to Repair • Electronics",
    title: "Electronics Repair",
    blurb: "Replacing battery on Apple iPhone 13 and screen on Apple Watch Series 3.",
    tech: ["Repair", "DIY"],
    glow: "blue",
    size: "large",
  },
];

export const heroStats = [
  { num: "$55.4k", label: "Funding Won" },
  { num: "5+", label: "Years Research" },
  { num: "Runner-up", label: "2026 Collegiate Inventors Competition" },
  { num: "200+", label: "Customer Discovery Interviews" },
];
