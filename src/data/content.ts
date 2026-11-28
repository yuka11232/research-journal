export type Photograph = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

const photo = (name: string, alt: string, caption: string, width: number, height: number): Photograph => ({
  src: `/images/${name}.webp`, alt, caption, width, height,
});

export const photographs = {
  portrait: photo("nihal-portrait", "Nihal Alakbarova standing in front of an illustrated Baku skyline", "Nihal Alakbarova · Baku, Azerbaijan", 968, 1250),
  cups: photo("herbarium-collection", "A collection of reusable cups decorated with botanical illustrations", "The Living Herbarium · Native flora, in everyday life", 1600, 1200),
  cup: photo("herbarium-cup", "A reusable cup illustrated with red and yellow tulips", "Botanical illustration on a reusable cup", 1200, 1600),
  herbariumUse: photo("herbarium-in-use", "Nihal holding one of the botanical cups in a café", "Bringing botanical education into a café setting", 1200, 1600),
  herbariumConversation: photo("herbarium-conversation", "Nihal and others gathered around a café table with botanical cups", "The Living Herbarium · In conversation", 1600, 1200),
  herbariumDisplay: photo("herbarium-display", "Botanical cups and plant-themed materials displayed on wooden shelves", "A public display of the botanical collection", 1086, 1448),
  ecoField: photo("ecopassport-field", "EcoPassport volunteers collecting litter in a coastal field", "EcoPassport · A day of collective environmental action", 1179, 1484),
  ecoCleanup: photo("ecopassport-cleanup", "Volunteers wearing gloves and collecting litter in blue bags near the coast", "Community clean-up activity", 1179, 1485),
  ecoCoast: photo("ecopassport-coast", "EcoPassport volunteers working together along the coastline", "Environmental engagement, on the ground", 1179, 1444),
  kumiho: photo("kumiho-presentation", "Nihal presenting the Kumiho Hunters educational website on a large display", "Presenting Kumiho Hunters", 960, 1280),
  kumihoTeam: photo("kumiho-team", "The Kumiho Hunters student team at the Embassy of South Korea in Azerbaijan", "Kumiho Hunters · The student team at the embassy", 1548, 1600),
  kumihoConversation: photo("kumiho-conversation", "Nihal and another student discussing their project during an embassy meeting", "Sharing the initiative at the Embassy of South Korea", 959, 1280),
  flora: photo("botanicals-flora", "Botanicals cover about Azerbaijani plants and atmospheric carbon dioxide sequestration", "Botanicals · Azerbaijani plants and carbon sequestration", 1800, 1277),
  aquatic: photo("botanicals-aquatic", "Botanicals cover about the carbon sequestration potential of microalgae and macroalgae in Azerbaijan", "Botanicals · Aquatic ecosystems of Azerbaijan", 1800, 1277),
  recognition: photo("botanical-recognition", "Nihal receiving a certificate associated with One Species, Different Conditions", "One Species, Different Conditions · Recognition photograph", 1179, 1105),
  conference: photo("conference-team", "Conference volunteers gathered in front of the banner for the twentieth Parliamentary Union of the OIC Member States conference", "20th PUIC Conference · Baku, 22–25 June 2026", 1280, 720),
  conferenceFlags: photo("conference-flags", "The conference organizing group standing in front of the flags of participating states", "Conference volunteering and event support", 1600, 1066),
  heart: photo("heart-awareness", "Nihal and a healthcare collaborator in front of a breast-health educational presentation", "There Is Only Room for Heart · School-based awareness", 1600, 1200),
};

export const site = {
  name: "Nihal Alakbarova",
  title: "Nihal Alakbarova — A Research Journal",
  description: "A personal field journal of botanical research, environmental initiatives and community projects by Nihal Alakbarova, a student in Baku, Azerbaijan.",
  origin: "https://nihal-research-journal.yousefelharoun512.chatgpt.site",
  email: "alakbarovanihal006@gmail.com",
  location: "Baku, Azerbaijan",
  school: "Baku Oxford School",
  label: "Science · Innovation · Curiosity",
  hero: {
    titleStart: "Curiosity,",
    titleMiddle: "cultivated",
    titleEnd: "into impact.",
    introduction: "I'm Nihal Alakbarova, a student in Baku, Azerbaijan, exploring the intersection of science, innovation and the natural world.",
    note: "A personal archive of questions, observations and ideas taking root.",
  },
  about: {
    heading: "A curiosity that extends beyond the classroom.",
    paragraphs: [
      "Born and raised in Baku, Azerbaijan, I have always been curious about the world around me and the ways seemingly small ideas can lead to meaningful change. My interests lie at the intersection of science, innovation, and creativity, particularly in understanding living systems and exploring how knowledge can be translated into real-world impact.",
      "I am currently completing my education at Baku Oxford School, where I have pursued independent interests beyond the classroom. From documenting 23 plant species through botanical research to contributing to educational initiatives that have reached over 1,000 students, I enjoy turning curiosity into something tangible.",
      "Looking ahead, I hope to pursue further studies in the sciences, deepen my involvement in research, and explore how scientific discovery and innovation can address challenges beyond the laboratory.",
    ],
    interests: ["Botany & biodiversity", "Molecular biology", "Environmental innovation", "Public health", "Science communication"],
    stats: [{ value: "23", label: "Plant species documented", detail: "One Species, Different Conditions" }, { value: "1,000+", label: "Students reached", detail: "Through educational initiatives" }],
  },
  projects: {
    heading: "Ideas beyond the classroom.",
    introduction: "A collection of projects exploring the connections between science, technology, education and society.",
    filters: ["All work", "Botany", "Environment", "Technology", "Community"],
  },
  research: {
    heading: "Understanding the living world.",
    introduction: "From careful observation to accessible science. A growing archive of botanical investigations, visual documentation and questions worth following.",
    note: "Observe carefully. Document thoughtfully. Keep asking.",
  },
  engagement: {
    heading: "Science in conversation with society.",
    title: "Learning through participation.",
    paragraphs: [
      "Curiosity also means listening, showing up and contributing. My interests extend into community education, health awareness and the work that brings people together.",
      "At the 20th Conference of the Parliamentary Union of the OIC Member States in Baku, I contributed as a volunteer. The experience offered a close view of the coordination and collaboration behind an international gathering.",
    ],
    date: "22–25 June 2026",
    caption: "20th Conference of the Parliamentary Union of the OIC Member States",
  },
  contact: {
    heading: "Good questions are the beginning of good conversations.",
    introduction: "I'm interested in conversations about scientific research, sustainability, education and ideas that can make a meaningful difference.",
  },
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "engagement", label: "Engagement" },
  { id: "recognition", label: "Recognition" },
  { id: "contact", label: "Contact" },
];

export type Entry = {
  number: string;
  slug: string;
  title: string;
  category: string;
  filters: string[];
  description: string;
  role: string;
  period: string;
  theme: string;
  cover?: Photograph;
  gallery: Photograph[];
  sections: { title: string; text: string[] }[];
  links: { label: string; url: string }[];
  related?: string;
};

export const mediaUrl = "https://azertag.az/en/xeber/azerbaijani_school_students_present_kumiho_hunters_cybersecurity_project_at_south_korean_embassy-4471836";

export const projects: Entry[] = [
  {
    number: "01", slug: "the-living-herbarium", title: "The Living Herbarium", category: "Botanical research & design", filters: ["Botany"], theme: "herbarium",
    description: "Bringing the native flora of Azerbaijan out of the archive and into everyday life.", role: "Founder & Researcher", period: "2025–ongoing", cover: photographs.cups,
    gallery: [photographs.cups, photographs.cup, photographs.herbariumUse, photographs.herbariumConversation, photographs.herbariumDisplay],
    sections: [
      { title: "A herbarium for everyday life.", text: ["The Living Herbarium connects botanical documentation with public-facing design. I developed a botanical education concept using reusable cups illustrated with native Azerbaijani flora, bringing references to local plant diversity into cafés, restaurants and hotels.", "The project grows from my interest in making the natural world easier to notice. A familiar object can become an invitation to look more closely at the plants around us."] },
      { title: "From documentation to a designed object.", text: ["My role combines plant documentation with the development of the cup collection and its presentation in public settings. The photographic archive follows the project through illustrated cups, a collection display and conversations in a café setting.", "The botanical designs connect a reusable object with an educational purpose: encouraging awareness of Azerbaijan's flora in the places where people already gather."] },
      { title: "A continuing line of enquiry.", text: ["The Living Herbarium is part of a broader interest in botanical observation and science communication. It sits alongside my independent study, One Species, Different Conditions, and the Botanicals magazine."] },
    ], links: [], related: "one-species-different-conditions",
  },
  {
    number: "02", slug: "ecopassport", title: "EcoPassport", category: "Environmental sustainability", filters: ["Environment", "Community"], theme: "ecopassport", cover: photographs.ecoField,
    description: "Connecting environmental awareness with practical, local action.", role: "Founder", period: "2025–ongoing",
    gallery: [photographs.ecoField, photographs.ecoCleanup, photographs.ecoCoast],
    sections: [
      { title: "Awareness becomes participation.", text: ["I created EcoPassport as an environmental engagement platform designed to connect people with local ecological issues. The concept brings together environmental issue reporting, volunteer coordination and conservation missions.", "The photographs document one practical side of that work: volunteers gathering litter in a coastal landscape, working together with gloves and collection bags."] },
      { title: "Organizing around local environments.", text: ["My contribution includes developing the initiative and coordinating its community focus. The aim is to make environmental engagement tangible through activities that connect people with the conditions in their own surroundings.", "The project is acknowledged in my portfolio through parliamentary recognition. Its documentation is presented here through original photographs of community activity."] },
    ], links: [],
  },
  {
    number: "03", slug: "kumiho-hunters", title: "Kumiho Hunters", category: "Technology & cybersecurity", filters: ["Technology", "Community"], theme: "kumiho", cover: photographs.kumiho,
    description: "Digital safety, made approachable through education and storytelling.", role: "Founder & Chief Executive Officer", period: "2025–ongoing",
    gallery: [photographs.kumiho, photographs.kumihoTeam, photographs.kumihoConversation],
    sections: [
      { title: "Building safer digital habits.", text: ["Kumiho Hunters is a student cybersecurity education initiative for younger audiences. Through stories and age-appropriate examples, it introduces ways to recognize online risks, protect personal information and ask a trusted adult for help.", "The project takes its name from a figure in Korean folklore, connecting an educational mission with an interest in Korean culture and cross-cultural communication."] },
      { title: "My contribution.", text: ["As founder, I have led the initiative's development and school outreach. The project combines educational content, workshop delivery and communication with young audiences."] },
      { title: "Sharing the work.", text: ["AZERTAC reported on the student team's presentation at the Embassy of South Korea in Azerbaijan on 20 October 2026. The coverage names me as a member of the team that prepared the project and describes its digital-safety activities.", "The original photographs show the project presentation, the student team and a discussion at the embassy."] },
    ], links: [{ label: "Visit project", url: "https://kumihohunters.site/" }, { label: "Read AZERTAC coverage", url: mediaUrl }],
  },
  {
    number: "04", slug: "ecoai", title: "EcoAI", category: "Technology & environment", filters: ["Technology", "Environment"], theme: "ecoai",
    description: "Exploring environmental liveability through a structured framework of local indicators.", role: "Founder & Researcher", period: "2025–ongoing", gallery: [],
    sections: [
      { title: "A framework for environmental questions.", text: ["EcoAI explores how different dimensions of environmental conditions can be brought together for structured comparison. I developed a framework of environmental indicators to assess liveability across districts of Azerbaijan.", "The work connects environmental research with digital-platform development. Its purpose is to make local conditions easier to investigate and to identify questions that deserve closer study."] },
      { title: "The digital project.", text: ["Baku EcoMap provides a digital point of entry into this environmental work. It connects my interest in local environmental conditions with the possibilities of digital tools.", "Explore the live application through the project link below."] },
    ], links: [{ label: "Visit project", url: "https://baku-ecomap.vercel.app/" }],
  },
  {
    number: "05", slug: "the-youth-collective", title: "The Youth Collective", category: "Community & education", filters: ["Community", "Environment"], theme: "collective",
    description: "Making botanical knowledge and sustainability a shared, hands-on experience.", role: "Chief Sustainability Officer", period: "2024–ongoing", gallery: [],
    sections: [
      { title: "Learning, together.", text: ["The Youth Collective is a youth-led community in Baku that brings practical learning, mentorship and student projects together. Its approach encourages participants to learn skills, develop ideas and pass knowledge on to others.", "My role focuses on sustainability and botanical education. I plan and deliver practical workshops introducing plant knowledge, biodiversity and environmental responsibility to young people across Azerbaijan."] },
      { title: "Education that invites participation.", text: ["The programme uses hands-on activities to connect sustainability with students' everyday environments. These educational initiatives have reached approximately 1,000 students.", "My contribution is part of a wider collaborative organization, with a particular focus on making environmental learning accessible and relevant."] },
    ], links: [{ label: "Visit The Youth Collective", url: "https://www.youth-collective.com/" }],
  },
  {
    number: "06", slug: "there-is-only-room-for-heart", title: "There Is Only Room for Heart", category: "Public health & awareness", filters: ["Community"], theme: "heart", cover: photographs.heart,
    description: "Creating space for breast-health education, awareness and shared experience.", role: "Founder", period: "2025–ongoing", gallery: [photographs.heart],
    sections: [
      { title: "A space for awareness.", text: ["There Is Only Room for Heart is a breast-cancer awareness initiative. I founded it to create opportunities for education and conversation, working with an oncologist on school-based lectures and organizing survivor-led discussion circles.", "The initiative has received support from Leyla Medical Center. The original photograph documents an educational setting with a breast-health presentation."] },
      { title: "Science, care and communication.", text: ["This work connects my interest in public health with community education. My role involves organizing opportunities for healthcare professionals and people with lived experience to share knowledge with an audience."] },
    ], links: [],
  },
];

export const research: Entry[] = [
  {
    number: "R.01", slug: "one-species-different-conditions", title: "One Species, Different Conditions", category: "Independent botanical study", filters: ["Botany"], theme: "botany", cover: photographs.recognition,
    description: "Investigating how plant characteristics vary across environmental conditions.", role: "Founder & Research Lead", period: "2024–ongoing", gallery: [photographs.recognition],
    sections: [
      { title: "The question.", text: ["How do plant characteristics vary across different environmental conditions? This question is at the centre of my independent botanical study, One Species, Different Conditions."] },
      { title: "Observation and documentation.", text: ["I recorded observations and measurements for 23 plant species and organized the findings into a botanical atlas. The work connects field observation, plant documentation and the careful comparison of visible characteristics.", "The project also involved essential-oil extraction from Mentha longifolia, connecting field-based questions with laboratory work. Detailed experimental records are not included in this online archive."] },
      { title: "Recognition.", text: ["The study received endorsement from the Institute of Botany of Azerbaijan. The recognition photograph is preserved below as part of the project archive."] },
    ], links: [], related: "the-living-herbarium",
  },
  {
    number: "R.02", slug: "botanicals", title: "Botanicals", category: "Botanical magazine & science communication", filters: ["Botany"], theme: "botanicals", cover: photographs.flora,
    description: "An editorial exploration of Azerbaijani flora, biodiversity and the environmental roles of plants.", role: "Founder & Editor-in-Chief", period: "2024–ongoing", gallery: [photographs.flora, photographs.aquatic],
    sections: [
      { title: "Making botanical science accessible.", text: ["I founded Botanicals as a botanical research magazine focused on Azerbaijani flora, plant biodiversity, conservation and the environmental roles of native species. My work includes authoring and editing scientific topics into educational content for school audiences.", "The magazine connects research interests with visual storytelling and editorial design. It is a student science-communication project."] },
      { title: "From terrestrial plants to aquatic ecosystems.", text: ["The covers in this archive address two connected themes: the contribution of Azerbaijani plants to atmospheric carbon dioxide sequestration, and the carbon-sequestration potential of microalgae and macroalgae in Azerbaijan's aquatic ecosystems.", "The original cover designs are reproduced in their original proportions. They can be opened for a closer look in the image gallery."] },
      { title: "Sharing knowledge.", text: ["The magazine has been used as a resource for school audiences and received endorsement from the Institute of Botany of Azerbaijan. My aim is to connect scientific curiosity with clear, engaging explanations."] },
    ], links: [], related: "one-species-different-conditions",
  },
];

export const recognition = [
  { label: "Media coverage", date: "20 October 2026", title: "Kumiho Hunters at the South Korean Embassy", body: "AZERTAC coverage of the student team's cybersecurity education initiative.", href: mediaUrl, external: true },
  { label: "Community engagement", date: "June 2026", title: "20th PUIC Conference", body: "Recognition for volunteering contribution to the conference in Baku.", href: "/#engagement", external: false },
  { label: "Environmental initiative", date: "May 2026", title: "EcoPassport", body: "Parliamentary acknowledgement of the environmental engagement platform.", href: "/projects/ecopassport/", external: false },
  { label: "Botanical research", date: "Research archive", title: "One Species, Different Conditions", body: "Institute of Botany endorsement and original recognition photograph.", href: "/research/one-species-different-conditions/", external: false },
];
