/* PROJECTS AND SKILLS
   Text stays between backticks `like this`, and every line inside { } ends with a comma.

   Add:   copy the template, paste it into the list where it should appear, fill it in.
   Hide:  change  hide: false  to  hide: true
   A project with photos is shown large. One without photos is shown small, below.
   Up to three photos fit well in one row; secondRow is optional.

   Photos: upload the picture into the img folder first, then write its name in file.
           caption is what people read; alt describes the picture for screen readers.
           size is the width and height in pixels. It is optional.

  {
    title: `Project name`,
    when: `January 2027`,
    text: `What I built and what it does.`,
    photos: [
      { file: `my-photo.jpg`, caption: `What we see here` },
    ],
    hide: false,
  },
*/

const projects = [
  {
    title: `Rice nutrient deficiency detection`,
    when: `August 2025 – June 2026`,
    text: `A rice plant short of a nutrient shows it in its leaves. I built the Vision Transformer pipeline that reads a leaf photo and names the deficiency, with 92% accuracy. In October 2025 I presented the idea at an ideathon in Japan. In June 2026 I presented the finished paper at IEEE PECCII.`,
    photos: [
      { file: `d4-talk.webp`, caption: `Explaining the idea in Yamanashi, October 2025`, alt: `Me explaining how the app and cloud system work`, size: [1200, 900] },
      { file: `peccii.webp`, caption: `At PECCII, where I presented the paper, June 2026`, alt: `Me in a suit in front of the PECCII 2026 banner`, size: [1300, 865] },
    ],
    secondRow: [
      { file: `cert-peccii.webp`, caption: `My certificate of presentation, IEEE PECCII`, alt: `My certificate of presentation`, size: [1300, 927] },
      { file: `peccii-award.webp`, caption: `Receiving my certificate`, alt: `Me receiving a certificate from the session panel`, size: [1280, 960] },
      { file: `peccii-session.webp`, caption: `With the professors and moderators`, alt: `Presenters and moderators standing together`, size: [1280, 960] },
    ],
    hide: false,
  },
  {
    title: `IoT-based electronic voting machine`,
    when: `January – June 2025`,
    text: `My ESP32 prototype checks voters by RFID card and fingerprint, and has an OLED display.`,
    hide: false,
  },
  {
    title: `Face recognition attendance`,
    when: `June 2025`,
    text: `My Python and OpenCV program recognises faces on a webcam and logs attendance to CSV.`,
    hide: false,
  },
];

const skills = {
  "In the lab": `Precursor solutions, spin coating, thermal annealing; analysis of XRD, SEM and UV–Vis data`,
  "Electronics": `ESP32, Arduino, LTspice, oscilloscope`,
  "Simulation": `SCAPS-1D, MATLAB, DIgSILENT PowerFactory`,
  "Code and writing": `Python, C, LaTeX, Origin`,
};
