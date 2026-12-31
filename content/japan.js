/* JAPAN: the story at the top, then the filmstrip, one block for each day
   Text stays between backticks `like this`, and every line inside { } ends with a comma.

   Add:   copy the template, paste it into the list where it should appear, fill it in.
   Hide:  change  hide: false  to  hide: true
   tab is the button above the strip. id is a short name no other block uses.

   Photos: upload the picture into the img folder first, then write its name in file.
           caption is what people read; alt describes the picture for screen readers.
           size is the width and height in pixels. It is optional.

  {
    id: `day8`,
    tab: `<b>3</b> Nov`,
    date: `3 November`,
    title: `Title`,
    text: `What happened that day.`,
    photos: [
      { file: `my-photo.jpg`, caption: `What we see here` },
    ],
    hide: false,
  },
*/

const japanStory = {
  when: `26 October to 1 November 2025, Yamanashi and Tokyo`,
  text: `Seven of us from PUST were chosen for the Sakura Science Exchange Program, funded by the Japan Science and Technology Agency. The University of Yamanashi hosted us for a week. We went round its laboratories, joined a deep learning seminar, presented our own ideas, and saw Mount Fuji and Tokyo.`,
  facts: {
    "My ideathon team": `Manob Chandra Chanda, Mst. Munni Khatun and me`,
    "Laboratories": `Optics, robotics and multimedia processing`,
    "Seminar": `Deep neural networks`,
    "In the news": `<a href="#press">Amar Desh, Kaler Kantho, The Daily Campus and others</a>`,
  },
  stepsTitle: `The idea I took to Japan became my first-author paper`,
  steps: [
    { when: `29 October 2025`, title: `Ideathon`, text: `We had to solve a farming problem with AI. I presented a way to spot nutrient deficiency in rice leaves.` },
    { when: `Back home`, title: `Working model`, text: `I built a Vision Transformer that reads a photo of a leaf and names the deficiency, with 92% accuracy.` },
    { when: `June 2026`, title: `IEEE paper`, text: `I presented it at IEEE PECCII as first author. <a href="https://doi.org/10.1109/PECCII70991.2026.11661872">Read the paper</a>` },
  ],
};

const japanDays = [
  {
    id: `day1`,
    tab: `<b>26</b> Oct`,
    date: `26 October`,
    title: `Arrival`,
    text: `Our hosts met us at the airport with the exchange banner.`,
    photos: [
      { file: `d1-arrival.webp`, caption: `Meeting our hosts at the airport`, size: [1200, 900] },
    ],
    hide: false,
  },
  {
    id: `day2`,
    tab: `<b>27</b> Oct`,
    date: `27 October`,
    title: `Inauguration and laboratories`,
    text: `We had our opening session, went round the university’s laboratories, and ended the day with a gala dinner.`,
    photos: [
      { file: `d2-all.webp`, caption: `All of us on the campus steps`, size: [1200, 900] },
      { file: `d2-opening.webp`, caption: `Our opening session`, size: [1200, 900] },
      { file: `d2-optical.webp`, caption: `Watching a demonstration among oscilloscopes and optical equipment`, size: [1200, 900] },
      { file: `d2-bench.webp`, caption: `Our group beside an optical bench of lenses and mirrors`, size: [1200, 900] },
      { file: `d2-robotics.webp`, caption: `With the members of a robotics laboratory`, size: [1200, 904] },
      { file: `d2-multimedia.webp`, caption: `Our visit to the Multimedia Processing Laboratory`, size: [1200, 900] },
      { file: `d2-dinner.webp`, caption: `Our gala dinner, at an Indian restaurant`, size: [1200, 900] },
    ],
    hide: false,
  },
  {
    id: `day3`,
    tab: `<b>28</b> Oct`,
    date: `28 October`,
    title: `AI seminar and museum`,
    text: `We joined a deep learning seminar, then visited the hall that honours Nobel laureate Satoshi Omura.`,
    photos: [
      { file: `d3-lecture.webp`, caption: `Our seminar on deep neural networks`, size: [1200, 900] },
      { file: `d3-laptops.webp`, caption: `Working on our laptops during the seminar`, size: [1200, 900] },
      { file: `d3-omura.webp`, caption: `Our group outside the Omura memorial hall`, size: [1200, 900] },
      { file: `d3-bust.webp`, caption: `With the bust of Satoshi Omura`, size: [900, 1200] },
      { file: `d3-view.webp`, caption: `Our view of Mount Fuji over the rooftops`, size: [1200, 900] },
    ],
    hide: false,
  },
  {
    id: `day4`,
    tab: `<b>29</b> Oct`,
    date: `29 October`,
    title: `Ideathon`,
    text: `Our task was to solve a farming problem with AI and present it the same afternoon. I presented our system for spotting nutrient deficiency in rice leaves, made with Manob Chandra Chanda and Mst. Munni Khatun. It later became our <a href="#projects">PECCII paper</a>.`,
    photos: [
      { file: `d4-title.webp`, caption: `Ready to present at the ideathon`, size: [1200, 900] },
      { file: `d4-team.webp`, caption: `With my teammates, Manob Chandra Chanda and Mst. Munni Khatun`, size: [1200, 900] },
      { file: `d4-group.webp`, caption: `All of us from the ideathon`, size: [1200, 676] },
    ],
    hide: false,
  },
  {
    id: `day5`,
    tab: `<b>30</b> Oct`,
    date: `30 October`,
    title: `Mount Fuji`,
    text: `We spent the morning at the Fujiyama Twin Terrace, then saw Oishi Park and its maples, and the Yamanashi Prefectural Museum.`,
    photos: [
      { file: `d5-group.webp`, caption: `Our group at the Fujiyama Twin Terrace, with Mount Fuji behind us`, size: [1200, 900] },
      { file: `d5-maple.webp`, caption: `The maples, red against the sun`, size: [1200, 900] },
      { file: `d5-lunch.webp`, caption: `Noodles in iron pots with a friend`, size: [1200, 900] },
      { file: `d5-museum.webp`, caption: `Inside a cut-out of Hokusai’s Great Wave`, size: [1200, 900] },
    ],
    hide: false,
  },
  {
    id: `day6`,
    tab: `<b>31</b> Oct`,
    date: `31 October`,
    title: `Tokyo`,
    text: `We took the Ginza Line to Asakusa and Sensō-ji temple. The National Museum of Nature and Science was also on our programme.`,
    photos: [
      { file: `d6-gate.webp`, caption: `At the gate of Sensō-ji`, size: [900, 1200] },
      { file: `d6-temple.webp`, caption: `Our group between the red pillars of Sensō-ji`, size: [1200, 900] },
      { file: `d6-metro.webp`, caption: `Our selfie on the Tokyo Metro platform`, size: [1200, 900] },
      { file: `d6-street.webp`, caption: `On a Tokyo street`, size: [900, 1200] },
    ],
    hide: false,
  },
  {
    id: `day7`,
    tab: `<b>1</b> Nov`,
    date: `1 November`,
    title: `Departure`,
    text: `We flew home to Bangladesh.`,
    photos: [
      { file: `d7-window.webp`, caption: `At the airport window before we flew home`, size: [1200, 951] },
      { file: `d7-lounge.webp`, caption: `Waiting at the gate to fly home`, size: [1200, 900] },
    ],
    hide: false,
  },
  {
    id: `home`,
    tab: `<b>2</b> Dec`,
    date: `2 December`,
    title: `Back at PUST`,
    text: `A month after Japan, I received my certificate from the leaders of my own university: the Vice-Chancellor, Pro-Vice-Chancellor, Treasurer, Proctor and Dean.`,
    photos: [
      { file: `home-cert.webp`, caption: `Receiving my Sakura Science certificate at PUST, 2 December 2025`, alt: `Me receiving the certificate in an office, with five university officials`, size: [1200, 900] },
    ],
    hide: false,
  },
  {
    id: `press`,
    tab: `<b>Press</b>`,
    date: `October to December 2025`,
    title: `In the news`,
    text: `Newspapers in Bangladesh wrote about the seven of us. Six weeks after we came home, the two universities <a href="https://www.yamanashi.ac.jp/en/8955">signed an agreement</a> on exchange and joint research.`,
    links: {
      "The Daily Campus": `https://thedailycampus.com/engineering-university/222759`,
      "Kaler Kantho": `https://www.kalerkantho.com/online/campus-online/2025/10/15/1592110`,
      "Somoyer Konthosor": `https://somoyerkonthosor.com/post/2025/10/15/68ef8d48953f7`,
      "Risingbd": `https://www.risingbd.com/campus/news/625199`,
    },
    cutting: { name: `Amar Desh`, note: `Print edition. It names each of us.`,
      file: `news-amardesh.webp`, caption: `Amar Desh, print edition, on our week in Japan`, alt: `Bengali newspaper cutting with a photo of us and two hosts at the airport`, size: [2200, 551] },
    photos: [
      { file: `news-campus.webp`, caption: `The Daily Campus, 15 October 2025`, alt: `Daily Campus article page with a photo of the seven of us and our professor`, size: [939, 1142] },
    ],
    hide: false,
  },
];
