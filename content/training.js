/* INDUSTRIAL TRAINING
   Text stays between backticks `like this`, and every line inside { } ends with a comma.

   Add:   copy the template, paste it into the list where it should appear, fill it in.
   Hide:  change  hide: false  to  hide: true
   photo is the first picture in the row. topics opens when a reader clicks it. Both are optional.

   Photos: upload the picture into the img folder first, then write its name in file.
           caption is what people read; alt describes the picture for screen readers.
           size is the width and height in pixels. It is optional.

  {
    title: `Industrial training at `,
    when: `Place, dates`,
    text: `What I did, in one or two sentences.`,
    topics: {
      "Group name": `Topic, topic, topic`,
    },
    photo: { file: `my-photo.jpg`, caption: `What we see here` },
    photos: [
      { file: `my-certificate.jpg`, caption: `My certificate` },
    ],
    hide: false,
  },
*/

const trainings = [
  {
    title: `Industrial training at Ghorashal`,
    when: `Ghorashal Training Center and power station, 5–13 July 2025`,
    text: `After working with power systems as simulations, I spent nine days beside real ones. Engineers from the station taught us how a plant is run, controlled and protected, and we went into the units to see what they had described. We also watched a gas turbine plant run on a simulator, and finished with group presentations.`,
    topics: {
      "Running the plant": `Thermal cycle of a 210 MW unit, start-up and shutdown, boiler and auxiliaries, steam and gas turbines, combined cycle operation, fuel supply, efficiency monitoring, water treatment`,
      "Control and instrumentation": `Siemens SPPA-T3000 distributed control system, PLC and SCADA basics, connecting field signals to the control system, reading Siemens drawings and function blocks`,
      "Substation and protection": `Circuit breakers, isolators, busbars, lightning arresters, grounding, relay types and settings, transformer faults and their remedies`,
      "Grid and metering": `Generation, transmission and distribution, synchronising a generator with the grid, GIS mapping, smart prepayment metering, smart grid`,
    },
    photo: { file: `unit7.webp`, caption: `At Unit 7, the combined cycle plant`, alt: `Me standing before the pipework of a power plant`, size: [830, 1300] },
    photos: [
      { file: `gtc-award.webp`, caption: `Receiving my certificate`, alt: `Me receiving a certificate across a desk`, size: [1300, 1040] },
      { file: `cert-gtc.webp`, caption: `My certificate of completion`, size: [1300, 890] },
    ],
    hide: false,
  },
];
