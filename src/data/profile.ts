export type Publication = {
  title: string;
  authors: string;
  year: string;
  venue: string;
  type: "Book" | "Article" | "Conference";
  link?: string;
};

export const profile = {
  name: "Prof. Univ. Dr. Neculai Bolohan",
  role: "Professor of Archaeology",
  affiliation: "Faculty of History, Alexandru Ioan Cuza University of Iasi",
  specialization: "Bronze Age archaeology and cultural heritage management",
  museumRole: "Director, Muzeul Universitatii (UAIC University Museum)",
  email: "neculai.bolohan@uaic.ro",
  office: "Faculty of History, UAIC Iasi, Romania",
  orcid: "https://orcid.org/",
  researchGate: "https://www.researchgate.net/",
  scholar: "https://scholar.google.com/citations?user=1PKJ6WIAAAAJ&hl=en",
  academia: "https://uaic.academia.edu/BolohanNeculai",
  cvLink:
    "https://www.uaic.ro/wp-content/uploads/2020/10/N.-Bolohan-CV-si-lista-lucr%C4%83rilor_1961-2020.pdf",
  photo: "/images/prof-bolohan-placeholder.jpg",
  biography: [
    "Prof. Univ. Dr. Neculai Bolohan is a senior academic at Alexandru Ioan Cuza University of Iasi, with sustained contributions to prehistoric archaeology in Eastern Europe.",
    "His work integrates archaeological field research, chronological modelling, and interdisciplinary interpretation for Bronze Age contexts east of the Carpathians.",
    "Alongside research and teaching, he leads cultural heritage initiatives as Director of the UAIC University Museum.",
  ],
  researchFocus: [
    "Middle and Late Bronze Age chronology in Eastern Romania",
    "Noua culture and intercultural interactions east of the Carpathians",
    "Preventive archaeology, judicial archaeology, and heritage stewardship",
    "Interdisciplinary methods including Bayesian chronology and ancient DNA discussions",
  ],
  museum: {
    title: "Muzeul Universitatii (UAIC)",
    description:
      "The museum section highlights institutional leadership, heritage communication, and educational outreach coordinated through the UAIC University Museum.",
    link: "https://www.uaic.ro/despre-uaic/muzeul-universitatii/",
  },
  courses: [
    "Preistorie generala",
    "Epoca metalelor in spatiul carpatic",
    "Metode moderne de cercetare in arheologie",
    "Arheologie preventiva si managementul patrimoniului",
  ],
  studentResources: [
    "Syllabi and seminar bibliography (PDF download placeholder)",
    "Fieldwork documentation templates (download placeholder)",
    "Office hours and supervision schedule (to be updated each semester)",
  ],
  publications: [
    {
      title:
        "Middle Bronze Age Chronology East of the Carpathian Area. A Bayesian Model",
      authors: "Neculai Bolohan, A. Gafincu, I. Stoleriu",
      year: "2020",
      venue: "Bronze Age Chronology in the Carpathian Basin",
      type: "Article",
    },
    {
      title:
        "Current approaches in local archaeology. Between taxonomies and hidden histories of the artefacts",
      authors: "Neculai Bolohan",
      year: "2013",
      venue: "ARHEOINVEST Conference, Iasi",
      type: "Conference",
    },
    {
      title:
        "Hoisesti - La Curmatura 1, Neamt County. An Archaeological Survey in Eastern Romania",
      authors: "Neculai Bolohan, A. Drob",
      year: "2021",
      venue: "Regional archaeology publication",
      type: "Article",
    },
    {
      title: "Thoughts and Words About Metals",
      authors: "Neculai Bolohan, A. Drob",
      year: "2024",
      venue: "ZIRIDAVA - Studia Archaeologica 38",
      type: "Article",
    },
    {
      title:
        "Cercetari arheologice sistematice la Isaiia-Balta Popii (jud. Iasi, 2016-2017)",
      authors: "Neculai Bolohan et al.",
      year: "2017",
      venue: "Field research report",
      type: "Conference",
    },
    {
      title:
        "Cercetare arheologica judiciara la Horlesti-Hatas (jud. Iasi, octombrie 2015)",
      authors: "Neculai Bolohan et al.",
      year: "2015",
      venue: "Judicial archaeology report",
      type: "Conference",
    },
    {
      title:
        "Cercetari de suprafata in bazinul paraului Corogea (jud. Botosani, iunie 2015)",
      authors: "Neculai Bolohan et al.",
      year: "2015",
      venue: "Regional fieldwork documentation",
      type: "Conference",
    },
    {
      title: "Supraveghere arheologica la Cotnari-Cetatea Catalina",
      authors: "Neculai Bolohan et al.",
      year: "2007",
      venue: "Heritage monitoring documentation",
      type: "Conference",
    },
  ] as Publication[],
};
