/* LEADERSHIP AND EXTRACURRICULAR
   Text stays between backticks `like this`, and every line inside { } ends with a comma.

   Add:   copy the template, paste it into the list where it should appear, fill it in.
   Hide:  change  hide: false  to  hide: true
   Up to three photos fit well in one row; secondRow is optional, and so are photos.

   Photos: upload the picture into the img folder first, then write its name in file.
           caption is what people read; alt describes the picture for screen readers.
           size is the width and height in pixels. It is optional.

  {
    title: `Club or event`,
    role: `My role, dates`,
    text: `What I did, in one or two sentences.`,
    photos: [
      { file: `my-photo.jpg`, caption: `What we see here` },
    ],
    hide: false,
  },
*/

const activities = [
  {
    title: `PUST Career and Entrepreneurship Club`,
    role: `Organizing Secretary (Career), from October 2025`,
    text: `I organise seminars and workshops, have run sessions for students, and hosted an episode of the club’s podcast.`,
    photos: [
      { file: `freshers-all.webp`, caption: `Our Freshers’ Reception and Career Seminar, September 2026`, alt: `Club members, guests and students on stage at the seminar`, size: [1300, 731] },
      { file: `freshers-team.webp`, caption: `With the club team at the seminar`, alt: `Me in a grey suit with club members`, size: [1300, 975] },
      { file: `podcast.webp`, caption: `Hosting Mic & Minds, February 2025`, alt: `Poster for episode 6 of the Mic and Minds podcast with me as host`, size: [800, 800] },
    ],
    hide: false,
  },
  {
    title: `PUST Photographic Society`,
    role: `Joint Secretary, October 2025 – August 2026`,
    text: `I helped run exhibitions, workshops and training for members. In July 2026 I taught a session on the basics of photography myself, starting with how to compose a frame.`,
    photos: [
      { file: `photo-session.webp`, caption: `Teaching composition, July 2026`, alt: `Me with a microphone explaining a slide to a classroom`, size: [1300, 975] },
      { file: `photo-class.webp`, caption: `The students who came to my session`, alt: `Me speaking to a classroom full of students`, size: [1300, 975] },
      { file: `photowalk.webp`, caption: `Our campus photowalk, November 2024`, alt: `Six members of the photographic society at a campus monument`, size: [1300, 867] },
    ],
    hide: false,
  },
  {
    title: `National Semiconductor Symposium`,
    role: `BEAR Patron, 2025`,
    text: `I was the symposium’s campus ambassador at PUST.`,
    photos: [
      { file: `cert-bear.webp`, caption: `My certificate of appreciation`, size: [1300, 919] },
      { file: `bear.webp`, caption: `Joining as a BEAR Patron`, alt: `Poster welcoming me as a BEAR Patron`, size: [800, 1000] },
    ],
    hide: false,
  },
  {
    title: `Bridging Borders`,
    role: `Participant, September 2026`,
    text: `A group of Russians in training at the Rooppur Nuclear Power Plant came to PUST to meet people here. We talked about each other’s languages and lives, and about how a power plant works.`,
    photos: [
      { file: `russia-group.webp`, caption: `All of us at the PUST programme`, alt: `Bangladeshi and Russian participants together in a hall`, size: [1300, 759] },
      { file: `russia-table.webp`, caption: `Talking with two of the Russian participants`, alt: `Me at a table with two Russian participants`, size: [1300, 975] },
    ],
    hide: false,
  },
  {
    title: `Online Leadership Course`,
    role: `Aspire Institute, March 2023`,
    text: `I completed the course as part of the Aspire Leaders Program.`,
    photos: [
      { file: `cert-aspire.webp`, caption: `My certificate of completion`, alt: `My Online Leadership Course certificate`, size: [1300, 1005] },
    ],
    hide: false,
  },
  {
    title: `Cricket and football`,
    role: `Team owner and goalkeeper, 2026`,
    text: `I owned Electric Supremacy and led the team through the whole EECE sports week cricket tournament in January. In July I kept goal for our side in the department’s mini-bar football tournament. We were runners-up in both.`,
    photos: [
      { file: `cricket-team.webp`, caption: `Electric Supremacy, my cricket team`, alt: `Cricket team in blue Electric Supremacy shirts with me in the front row`, size: [1300, 975] },
      { file: `cricket.webp`, caption: `Celebrating together, January 2026`, alt: `The cricket team in blue shirts cheering`, size: [1300, 975] },
    ],
    secondRow: [
      { file: `football-team.webp`, caption: `Our football side, July 2026`, alt: `Football team with me kneeling in the front row`, size: [1300, 1040] },
      { file: `football.webp`, caption: `With the runners-up trophy`, alt: `Me holding up a trophy and a medal beside a lake`, size: [975, 1300] },
    ],
    hide: false,
  },
  {
    title: `Debate and quiz`,
    role: `At school, 2017`,
    text: `I led my school’s debating team to the inter-school championship. The same year we came second in an inter-school quiz.`,
    photos: [
      { file: `debate-award.webp`, caption: `Receiving our champions’ crest`, alt: `Me and two teammates in school uniform receiving a crest`, size: [1280, 720] },
      { file: `debate-team.webp`, caption: `My debating team with the crest`, alt: `Four students and a man in a suit holding a crest and trophies`, size: [1032, 581] },
    ],
    secondRow: [
      { file: `quiz.webp`, caption: `Runners-up in our quiz`, alt: `Three students holding a crest`, size: [1300, 731] },
    ],
    hide: false,
  },
];
