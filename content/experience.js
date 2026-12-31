/* EXPERIENCE
   Text stays between backticks `like this`, and every line inside { } ends with a comma.

   Add:   copy the template, paste it into the list where it should appear, fill it in.
   Hide:  change  hide: false  to  hide: true
   certificate and scores are optional: delete those lines if you do not need them.
   Certificate: upload the picture into the img folder first, then write its name in file.
   {energy articles} becomes the line that counts the energy papers.

  {
    title: `Research assistant`,
    when: `January 2027 – now`,
    where: `With Prof. Name, University`,
    text: `What I did, in one or two sentences.`,
    certificate: { file: `my-certificate.jpg`, caption: `Certificate, January 2027` },
    hide: false,
  },
*/

const experience = [
  {
    title: `IELTS instructor`,
    when: `Now`,
    text: `I teach students preparing for the IELTS exam. My own Academic score, from December 2026:`,
    scores: { Overall: `7.5`, Listening: `8.5`, Reading: `8.0`, Writing: `6.5`, Speaking: `6.5` },
    hide: false,
  },
  {
    title: `Research assistant, thin films`,
    when: `April 2025 – September 2026`,
    where: `With Prof. Dr. Sheikh Rashel Al Ahmed, PUST`,
    text: `I prepared precursor solutions, deposited and annealed WS<sub>2</sub> films, analysed XRD, SEM and UV–Vis data, ran SCAPS-1D simulations, and contributed to manuscripts and reports. <a href="#thesis">My thesis</a> belongs to this work.`,
    hide: false,
  },
  {
    title: `Research assistant, energy systems`,
    when: `January 2024 – February 2025`,
    where: `With Md. Fatin Ishraque, PUST`,
    text: `I worked on microgrid optimisation and power system stability, and analysed simulation results.{energy articles}`,
    hide: false,
  },
];
