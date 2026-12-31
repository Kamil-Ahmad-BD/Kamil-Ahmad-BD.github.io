/* PUBLICATIONS
   Text stays between backticks `like this`, and every line inside { } ends with a comma.
   Subscript: WS<sub>2</sub> */


/* ---------- 1. GOOGLE SCHOLAR ----------
   Update these by hand from your Scholar page. */

const scholar = {
  citations: 99,
  hIndex: 5,
  checked: `December 2026`,
};


/* ---------- 2. PUBLICATIONS ----------
   Add:   copy the template below, paste it at the top of the list, fill it in.
   Hide:  change  hide: false  to  hide: true
   The paper counts all over the site follow this list.

   type   `journal`     counted as a paper and as a journal article
          `conference`  counted as a paper
          `manuscript`  shown, but not counted (not published yet)
   topic  the short name of a group from part 3
   link   the DOI link, or `` for none
   Your own name turns bold by itself.

  {
    title: ``,
    authors: `Kamil Ahmad, `,
    venue: ``,
    year: 2027,
    link: `https://doi.org/`,
    type: `journal`,
    topic: `thin-films`,
    hide: false,
  },
*/

const publications = [
  {
    title: `Fabrication and Characterization of WS<sub>2</sub> Thin Films Using a Thiol–Amine-Assisted Spin-Coating Method for Ag<sub>3</sub>AuS<sub>2</sub>-Based Near-Infrared Photodetector Applications`,
    authors: `Kamil Ahmad`,
    venue: `Manuscript ready, not yet submitted`,
    year: 2026,
    link: ``,
    type: `manuscript`,
    topic: `thin-films`,
    hide: false,
  },
  {
    title: `Rice Nutrient Deficiency Detection Using Vision Transformer for Precision Agriculture`,
    authors: `Kamil Ahmad, Manob Chandra Chanda, Ariful Islam, Mst. Munni Khatun, Sheikh Rashel Al Ahmed, Md. Sarwar Hosain`,
    venue: `IEEE PECCII, Pabna`,
    year: 2026,
    link: `https://doi.org/10.1109/PECCII70991.2026.11661872`,
    type: `conference`,
    topic: `agriculture`,
    hide: false,
  },
  {
    title: `Hydrogen and fuel cells as the cornerstones of the universal energy transfer – A comprehensive review`,
    authors: `Md. Nimul Hasan, Md. Fatin Ishraque, Sk. A. Shezan, Innocent Kamwa, Kamil Ahmad, Ahmed Alrwaili, Mohammed Alruwaili, Nowshad Amin, Naveed Ahmad`,
    venue: `International Journal of Hydrogen Energy`,
    year: 2026,
    link: `https://doi.org/10.1016/j.ijhydene.2026.153486`,
    type: `journal`,
    topic: `energy`,
    hide: false,
  },
  {
    title: `Performance Evaluation of Constant Voltage and Reactive Power Control Strategies for Renewable-Integrated Grid-Connected EV Charging Stations`,
    authors: `Sk. A. Shezan, Md. Fatin Ishraque, Kamil Ahmad, Md. Nimul Hasan, GM Shafiullah, Md Moktadir Rahman`,
    venue: `IEEE Transactions on Industry Applications`,
    year: 2025,
    link: `https://doi.org/10.1109/TIA.2025.3576748`,
    type: `journal`,
    topic: `energy`,
    hide: false,
  },
  {
    title: `Solar and battery-oriented grid connected microgrid for peak and off peak hour operation`,
    authors: `Md. Fatin Ishraque, Md. Iasir Arafat, Kamil Ahmad, Sk. A. Shezan, Md. Meheraf Hossain, Md. Ruhul Amin, Innocent Kamwa, Ali H. Alenezi`,
    venue: `Results in Engineering`,
    year: 2025,
    link: `https://doi.org/10.1016/j.rineng.2025.106766`,
    type: `journal`,
    topic: `energy`,
    hide: false,
  },
  {
    title: `Derivative Free and Dispatch Algorithm-Based Optimization and Power System Assessment of a Biomass-PV-Hydrogen Storage-Grid Hybrid Renewable Microgrid for Agricultural Applications`,
    authors: `Md. Fatin Ishraque, Akhlaqur Rahman, Kamil Ahmad, Sk. A. Shezan, Md. Meheraf Hossain, Sheikh Rashel Al Ahmed, Md. Iasir Arafat, Noor E Nahid Bintu`,
    venue: `Energy Engineering`,
    year: 2025,
    link: `https://doi.org/10.32604/ee.2025.067492`,
    type: `journal`,
    topic: `energy`,
    hide: false,
  },
  {
    title: `An Improved Energy Management Strategy for Hybrid Power Systems using Dual Predator Optimization`,
    authors: `Md. Nimul Hasan, Md. Akhlaqur Rahman, Md. Fatin Ishraque, Kamil Ahmad, Sk. A. Shezan, Md. Shatez Ahmed, Naveed Ahmad, Farooq Ahmad`,
    venue: `Journal of Sustainable Development of Energy, Water and Environment Systems`,
    year: 2025,
    link: `https://doi.org/10.13044/j.sdewes.d13.0586`,
    type: `journal`,
    topic: `energy`,
    hide: false,
  },
];


/* ---------- 3. PUBLICATION GROUPS ----------
   Shown in this order. A group with no visible paper disappears.
   {journal articles} becomes "five journal articles", counted from that group. */

const topics = [
  {
    topic: `thin-films`,
    title: `Thin films and photodetectors`,
    text: `My <a href="#thesis">thesis</a>, written up as a paper.`,
  },
  {
    topic: `agriculture`,
    title: `AI for agriculture`,
    text: `My first-author paper. It grew out of <a href="#projects">a project</a> I took to Japan, then presented at the conference.`,
  },
  {
    topic: `energy`,
    title: `Renewable energy systems`,
    text: `I co-authored {journal articles} on microgrids, storage, hydrogen and EV charging, with Md. Fatin Ishraque and colleagues.`,
  },
];
