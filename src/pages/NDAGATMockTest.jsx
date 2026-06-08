import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const QUESTION_BANK_1 = [
 { q: "She yelled out in pain. (Nearest meaning to underlined word 'yelled')", options: ["A) Chilled", "B) Shouted", "C) Suppressed", "D) Oppressed"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The research has yielded useful information. ('yielded')", options: ["A) Produced", "B) Retained", "C) Regained", "D) Prohibited"], correct: 0, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "A pair of oxen, yoked together, was used. ('yoked')", options: ["A) Succumbed", "B) Hitched", "C) Detached", "D) Liberated"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "He is a wayward child. ('wayward')", options: ["A) Headstrong", "B) Compliant", "C) Docile", "D) Pile"], correct: 0, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Her enthusiasm for the whole idea was waning rapidly. ('waning')", options: ["A) Rewiring", "B) Reviving", "C) Soaring", "D) Fading"], correct: 3, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Better be poor than wicked. ('wicked')", options: ["A) Evil", "B) Rich", "C) Benign", "D) Pleasing"], correct: 0, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Be wary of strangers who offer you a ride. ('wary')", options: ["A) Cautious", "B) Heedless", "C) Polite", "D) Respectful"], correct: 0, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The fire fighters made valiant efforts to save them... ('valiant')", options: ["A) Utmost", "B) Supreme", "C) Chickenhearted", "D) Valorous"], correct: 3, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The point you make is perfectly valid. ('valid')", options: ["A) Laughable", "B) Legitimate", "C) Groundless", "D) Unreasonable"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "She had no personal vanity about her appearance. ('vanity')", options: ["A) Fiction", "B) Altruism", "C) Humility", "D) Conceit"], correct: 3, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "I was in bed with the flu. My wife can vouch for that. (Opposite of 'vouch')", options: ["A) Confirm", "B) Repudiate", "C) Simplify", "D) Crucify"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "She gave rather vulgar laugh. (Opposite of 'vulgar')", options: ["A) Decent", "B) Coarse", "C) Cute", "D) Sad"], correct: 0, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "It was considered unseemly to talk in such a way... (Opposite of 'unseemly')", options: ["A) Appropriate", "B) Untoward", "C) Adorable", "D) Lovely"], correct: 0, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "She utterly failed to convince them. (Opposite of 'utterly')", options: ["A) Sufficiently", "B) Partly", "C) Inadequately", "D) Wholly"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "He was taciturn and unsociable. (Opposite of 'taciturn')", options: ["A) Kind", "B) Rude", "C) Talkative", "D) Sociable"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "His reputation was permanently tainted by the financial scandal. (Opposite of 'tainted')", options: ["A) Spoiled", "B) Spotless", "C) Harmed", "D) Tarnished"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "Please be more temperate in your language. (Opposite of 'temperate')", options: ["A) Gentle", "B) Violent", "C) Squalid", "D) Sober"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "The eagle seized its prey in a tenacious grip. (Opposite of 'tenacious')", options: ["A) Crucial", "B) Plentiful", "C) Irresolute", "D) Dogged"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "Timid dogs bark most. (Opposite of 'Timid')", options: ["A) Cowardly", "B) Miniature", "C) Colossal", "D) Daring"], correct: 3, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "The student was tortured. (Opposite of 'tortured')", options: ["A) Loved", "B) Soothed", "C) Prisoned", "D) Tormented"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "Rearrange: P: emotional dissonance, Q: contributes to ego depletion, R: coping with time pressure and, S: requires self-control effort and thus", options: ["A) PQSR", "B) PSQR", "C) RPSQ", "D) RPQS"], correct: 2, topic: "English - Jumbled Sentences", year: "NDA-2024" },
      { q: "Rearrange: P: Nurturing your imagination, Q: creative thinking is the process of, R: allowing you, S: to 'think out of the box'", options: ["A) QRSP", "B) QPSR", "C) QPRS", "D) PSRQ"], correct: 2, topic: "English - Jumbled Sentences", year: "NDA-2024" },
      { q: "Rearrange: P: many of the negative aspects, Q: the book, R: dispels, S: of growing older", options: ["A) QRPS", "B) QRSR", "C) PQRS", "D) PRQS"], correct: 0, topic: "English - Jumbled Sentences", year: "NDA-2024" },
      { q: "Rearrange: P: despite the violence, Q: reports say that polling, R: was orderly and peaceful, S: that preceded the elections", options: ["A) PQRS", "B) QRSP", "C) PSQR", "D) QSPR"], correct: 2, topic: "English - Jumbled Sentences", year: "NDA-2024" },
      { q: "Rearrange: P: after 150 years of struggle, Q: against brutal colonial rule,, R: the country won, S: its independence", options: ["A) PQRS", "B) SQRP", "C) RSQP", "D) QPRS"], correct: 0, topic: "English - Jumbled Sentences", year: "NDA-2024" },
      { q: "Rearrange: P: How a job description and an organization's culture align, Q: with their values and interests, R: can communicate their interest honestly, S: job seekers who spend time evaluating", options: ["A) PQRS", "B) SQRP", "C) PQSR", "D) SPQR"], correct: 3, topic: "English - Jumbled Sentences", year: "NDA-2024" },
      { q: "Rearrange: P: On coparcenary rights of women, Q: of ending discrimination, R: SC decision, S: is in line with the aim", options: ["A) RSQP", "B) RSPQ", "C) RPSQ", "D) RQSP"], correct: 2, topic: "English - Jumbled Sentences", year: "NDA-2024" },
      { q: "Rearrange: P: in the healthcare industry for dosing drugs and, Q: different treatments in patients, and, R: for surgical procedures in the operating room, S: AI is being tested and used", options: ["A) SRPQ", "B) SPQR", "C) PRSQ", "D) QPRS"], correct: 1, topic: "English - Jumbled Sentences", year: "NDA-2024" },
      { q: "Rearrange: P: to strictly follow the Standard Operating Procedure, Q: to contain the spread of COVID-19, R: the minister requested the general public, S: framed by the State government.", options: ["A) QRSP", "B) RPQS", "C) RPSQ", "D) RQSP"], correct: 2, topic: "English - Jumbled Sentences", year: "NDA-2024" },
      { q: "Rearrange: P: is to attain governmental office, Q: the principal reason for entering parliament, R: creates some specific problems, S: the fact that", options: ["A) SRPQ", "B) PRSQ", "C) SPRQ", "D) SQPR"], correct: 3, topic: "English - Jumbled Sentences", year: "NDA-2024" },
      { q: "Respite care intended to relieve parents _____ the burden of caring for disabled children.", options: ["A) Of", "B) From", "C) With", "D) For"], correct: 0, topic: "English - Prepositions", year: "NDA-2024" },
      { q: "He is blind _____ one eye.", options: ["A) In", "B) With", "C) Of", "D) To"], correct: 0, topic: "English - Prepositions", year: "NDA-2024" },
      { q: "The government is not blind _____ the fact that the national debt is increasing.", options: ["A) By", "B) With", "C) Of", "D) To"], correct: 3, topic: "English - Prepositions", year: "NDA-2024" },
      { q: "Oranges are rich _____ vitamin C.", options: ["A) In", "B) With", "C) For", "D) Of"], correct: 0, topic: "English - Prepositions", year: "NDA-2024" },
      { q: "An honorary degree was conferred _____ him by Oxford University in 2019.", options: ["A) To", "B) On", "C) For", "D) Upto"], correct: 1, topic: "English - Prepositions", year: "NDA-2024" },
      { q: "The cattle are fed _____ barley.", options: ["A) With", "B) On", "C) From", "D) Off"], correct: 1, topic: "English - Prepositions", year: "NDA-2024" },
      { q: "She drinks _____ a tall glass.", options: ["A) From", "B) In", "C) With", "D) To"], correct: 0, topic: "English - Prepositions", year: "NDA-2024" },
      { q: "Do you think he'll agree _____ proposal?", options: ["A) For", "B) On", "C) With", "D) To"], correct: 3, topic: "English - Prepositions", year: "NDA-2024" },
      { q: "He agreed with them _____ their change.", options: ["A) For", "B) With", "C) To", "D) On"], correct: 3, topic: "English - Prepositions", year: "NDA-2024" },
      { q: "I totally agree _____ you.", options: ["A) With", "B) On", "C) To", "D) For"], correct: 0, topic: "English - Prepositions", year: "NDA-2024" },
      { q: "Spot the error: You should try (a)/ to do everything (b)/ quickly and orderly (c)/ no error (d)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 2, topic: "English - Spotting Errors", year: "NDA-2024" },
      { q: "Spot the error: Measuring and keeping land records (a) / is the main work (b)/ of a patwari (c)/ No error (d)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 1, topic: "English - Spotting Errors", year: "NDA-2024" },
      { q: "Spot the error: Her pen was (a)/ clenched between (b)/ her teeth (c)/ no error (d)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 3, topic: "English - Spotting Errors", year: "NDA-2024" },
      { q: "Spot the error: My friends and myself (a)/ have been invited (b)/ to the party (c)/ no error (d)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 0, topic: "English - Spotting Errors", year: "NDA-2024" },
      { q: "Spot the error: A government spokesman was quoted (a)/ as saying the they would (b)/ take steps to restore order (c)/ No error (d)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 1, topic: "English - Spotting Errors", year: "NDA-2024" },
      { q: "Spot the error: They said to their teacher (a)/ that they would (b)/ never absent again (c)/ No error (d)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 2, topic: "English - Spotting Errors", year: "NDA-2024" },
      { q: "Spot the error: It is time I got down (a)/ to think positively (b)/ about this show (c)/ No error (d)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 1, topic: "English - Spotting Errors", year: "NDA-2024" },
      { q: "Spot the error: On no account (a)/ the house should (b)/ be left unlocked (c)/ No error (d)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 1, topic: "English - Spotting Errors", year: "NDA-2024" },
      { q: "Spot the error: There is no power (a)/ in my house (b)/ since morning (c)/ No error (d)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 0, topic: "English - Spotting Errors", year: "NDA-2024" },
      { q: "Spot the error: The accommodation package includes (a)/ admission to the golf course (b)/ at no extra expense (c)/ No error (d)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 3, topic: "English - Spotting Errors", year: "NDA-2024" },
      { q: "A cord is used to lower the vertically a block of mass M by distance d with constant downward acceleration g/2. Work done by cord on the block is?", options: ["A) -Mg(d/2)", "B) Mg(d/2)", "C) Mg(d/4)", "D) 3Mg(d/2)"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "A solid sphere and a hollow sphere of the same mass have the same motion of inertia about their respective diameters. The ratio of their radii will be?", options: ["A) 1:2", "B) 3:5", "C) √5 : √3", "D) 5:4"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "A car moves on a circular road, describing equal angles about the centre in equal intervals of times. Which of the statements about the velocity of car is true?", options: ["A) Magnitude of velocity is constant but the direction of velocity changes", "B) Velocity is constant", "C) Both magnitude and direction of velocity changes", "D) Velocity is directed towards the centre of circle"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Which of the following physical quantities is dimensionless?", options: ["A) Strain", "B) Work", "C) Power", "D) Force"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "The magnetic field of the solenoid depends on?", options: ["A) Length", "B) Turns", "C) Both (a) and (b)", "D) None of these"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "When a stress of 10^7 Nm^-2 is applied to a suspended wire, its length increases by 10^-4 of its original length. Determine the young modulus material of the wire.", options: ["A) 10^8 Nm^-2", "B) 10^11 Nm^-2", "C) 10^7 Nm^-2", "D) 10^10 Nm^-2"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "The commercial unit of energy is?", options: ["A) Watt", "B) Watt-hour", "C) Kilowatt-hour", "D) Kilowatt"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "If a wire is stretched to make it 0.1% longer than its new resistance will be?", options: ["A) Increase by 0.05%", "B) Increase by 0.2%", "C) Decrease by 0.05%", "D) Decrease by 0.2%"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "A long solenoid is formed by winding 20 turns/cm. What current is necessary to produce a magnetic field of 20mT inside the solenoid?", options: ["A) 6 A", "B) 8 A", "C) 9 A", "D) 10 A"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "The position x of a particle varies with time (t) as x = at² - bt³. The acceleration at time t of the particle will be equal to zero, where t is equal to?", options: ["A) 2a/3b", "B) a/b", "C) a/3b", "D) Zero"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "Which cell organelle does function as the digestive system of the cell?", options: ["A) Vacuoles", "B) Lysosomes", "C) Plastids", "D) Ribosomes"], correct: 1, topic: "Biology", year: "NDA-2024" },
      { q: "Which type of cell junction is found in intercalated discs of cardiac muscles?", options: ["A) Tight junctions", "B) Adhering junctions", "C) Gap junctions", "D) All of the above"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "Which of these plants are called the 'amphibians of plant kingdom'?", options: ["A) Tracheophyta", "B) Pteridophyta", "C) Thallophyta", "D) Bryophyta"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "The scientist who saw the living cells for the first time was?", options: ["A) Robert Hooke", "B) Leeuwenhoek", "C) M.J. Schleiden", "D) Rudolf Virchow"], correct: 1, topic: "Biology", year: "NDA-2024" },
      { q: "What is the sequence of events that occurs during double fertilisation in flowering plants?", options: ["A) Formation of pollen tube, fusion of sperm nuclei with egg and polar nuclei, development of endosperm and embryo.", "B) Pollen grain germination, fertilisation of the egg and polar nuclei, and embryo sac formation.", "C) Pollination, pollen grain germination, fusion of sperm nuclei with egg and polar nuclei, development of embryo.", "D) Formation of embryo sac, fusion of sperm nuclei with egg, development of endosperm and embryo."], correct: 0, topic: "Biology", year: "NDA-2024" },
      { q: "In which part of a flower are the egg cells found?", options: ["A) Ovule", "B) Pistil", "C) Stigma", "D) Ovary"], correct: 0, topic: "Biology", year: "NDA-2024" },
      { q: "Which of the following pairings of organisms has a double circulation pathway?", options: ["A) Mammals and reptiles", "B) Aves and mammals", "C) Aves and amphibians", "D) Mammals and amphibians"], correct: 1, topic: "Biology", year: "NDA-2024" },
      { q: "Phenotypic ratio of a typical monohybrid cross is?", options: ["A) 1:2:1", "B) 9:3:3:1", "C) 3:1", "D) 1:1"], correct: 2, topic: "Biology", year: "NDA-2024" },
      { q: "Karyokinesis and cytokinesis means the division of?", options: ["A) Nucleus and cytoplasm respectively", "B) Cytoplasm and nucleus respectively", "C) Mitochondria and nucleus respectively", "D) Endoplasmic reticulum and nucleus respectively"], correct: 0, topic: "Biology", year: "NDA-2024" },
      { q: "Which one of the following is NOT a function of the kidney?", options: ["A) Regulation of blood pH", "B) Removal of metabolic wastes from the body", "C) Production of antibodies", "D) Regulation of osmotic pressures of the blood"], correct: 2, topic: "Biology", year: "NDA-2024" },
      { q: "Anemia is caused in man due to the deficiency of?", options: ["A) Folic acid", "B) Vitamin-B12", "C) Iron", "D) All of these"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "As we move from Be to B what happens to the ionization energy?", options: ["A) Decreases", "B) Increases", "C) Remains the same", "D) No change"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Despite being in different groups, the chemistry of lithium and magnesium is very similar. It is because:", options: ["A) They have similar electronic configurations", "B) They are found together in nature", "C) They are nearly the same size", "D) Their charge-to-size ratio is nearly the same"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "German silver is used to make decorative articles, coinage metal, ornaments etc. The name is given because:", options: ["A) It is an alloy of copper and contains silver as one of its components", "B) Germans were the first to use silver", "C) Its appearance is like silver", "D) It is an alloy of silver"], correct: 2, topic: "Chemistry", year: "NDA-2024" },
      { q: "Decomposition of ozone into oxygen in the presence of ultraviolet ray is an example of?", options: ["A) Physical change", "B) Chemical change", "C) Both (a) and (b)", "D) None of the above"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which of the following alkali metal used in photoelectric cell?", options: ["A) Lithium", "B) Sodium", "C) Rubidium", "D) Potassium"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which of the following is not a quality of an ideal fuel?", options: ["A) Inexpensive", "B) Less combustible", "C) Produces less pollution", "D) Widely available"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "The equivalent weight of Ba(OH)2 is (given, atomic weight of Ba is 137.3)?", options: ["A) 85.7", "B) 137", "C) 154.3", "D) 171.3"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which of the following are the properties of an electron?", options: ["A) Electron is not constituent of cathode ray", "B) Electron is a negatively charged particle", "C) The mass of electron is equal to the mass of proton", "D) Electron is deflected by electric field but not by magnetic field"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Lanthanides and actinides are collectively called?", options: ["A) Transition elements", "B) Inner transition elements", "C) d-block elements", "D) s-block elements"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "An element X has three electrons in its outermost shell and Y has five electrons in its outermost shell. What will be the formula of compound formed?", options: ["A) XY", "B) XY₃", "C) X₂Y", "D) X₃Y₅"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Identify the oxidizing agent in the reaction: CuO + H2 -> Cu + H2O", options: ["A) CuO", "B) H2", "C) Cu", "D) H2O"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "How many moles of oxygen are present in 67.2 L of oxygen gas at STP?", options: ["A) 3", "B) 5", "C) 2", "D) 4"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "The position of a particle at any instant of time t is given by the relation x(t) = (v/A)(1 - e^(-At)) where v is the velocity. Then the dimensions of A is?", options: ["A) [T⁻¹]", "B) [T²]", "C) [L¹]", "D) [L⁻²]"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "A body moving along a straight line travels one third of total distance with speed 3.0 m/s. Remaining distance covered with speed 4.0 m/s for half time and 5.0 m/s for other half. Average speed is?", options: ["A) 4 m/s", "B) 6 m/s", "C) 3.8 m/s", "D) 2.4 m/s"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "The current in a wire passing normally through the center of a conducting loop is increasing at a constant rate. What will be induced emf the loop?", options: ["A) Indefinite", "B) Minimum", "C) Maximum", "D) Zero"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "For reaction: 4NH₃ + 5O₂ -> 4NO + 6H₂O. If 45 L of reactants are used up at 298 K and 1 atm, then the volume of nitrogen monoxide (NO) produced is:", options: ["A) 20 L", "B) 25 L", "C) 30 L", "D) 35 L"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "What is reaction taking place at standard hydrogen electrode?", options: ["A) 2H⁺(aq) + 2e⁻ <=> H₂(g)", "B) 2H⁺(aq) + 2e⁻ <=> H₂O(g)", "C) H⁺(aq) + 2e⁻ <=> H₂O(g)", "D) None of these"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "The Bronze is an alloy of", options: ["A) Cu and Zn", "B) Pb and Zn", "C) Cu and Sn", "D) Pb and Sn"], correct: 2, topic: "Chemistry", year: "NDA-2024" },
      { q: "What is the correct order of reactivity of halogens towards hydrogen?", options: ["A) F₂ > Br₂ > Cl₂ > I₂", "B) F₂ > Cl₂ > I₂ > Br₂", "C) Cl₂ > F₂ > Br₂ > I₂", "D) F₂ > Cl₂ > Br₂ > I₂"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "In which stage does synapsis take place?", options: ["A) Zygotene", "B) Leptotene", "C) Metaphase", "D) Pachytene"], correct: 0, topic: "Biology", year: "NDA-2024" },
      { q: "What are exoplanets?", options: ["A) Planets within our solar system", "B) Planets outside our solar system", "C) Planets orbiting the Sun", "D) None of the above"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Who presented a hypothesis suggesting that Earth originated from gas?", options: ["A) Immanuel Kant", "B) Laplace", "C) Chamberlin", "D) Jean and Jeffery's"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Which of the following countries has the highest time zone among the given options?", options: ["A) France", "B) USA", "C) China", "D) India"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Insolation reaches the earth surface in the form of:", options: ["A) Short waves", "B) Long waves", "C) Lorentz curve", "D) Microwaves"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Near the equator, the patterns of convection currents are called:", options: ["A) Coriolis cells", "B) Hadley cells", "C) High-pressure cells", "D) El Niño events"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Weather patterns are largely determined in the:", options: ["A) Stratosphere", "B) Troposphere", "C) Mesosphere", "D) Lithosphere"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Guyots are:", options: ["A) Low sand beach", "B) Oceanic volcanic islands", "C) Coral reef pinnacles", "D) Flat-topped submarine mountains"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "A zone with rapid changes in density with depth is called the:", options: ["A) Thermocline", "B) Densocline", "C) Pycnocline", "D) Halocline"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "The Gulf Stream is current flowing:", options: ["A) In the Pacific Ocean", "B) On the western side of the North Atlantic Ocean", "C) Near the Cape of Good Hope", "D) None of these"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Which out of the following is also known as 'Outer Himalayas'?", options: ["A) Shivalik Range", "B) Satpura Range", "C) Aravalli Range", "D) Karakoram Range"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Which of the following river has the world's biggest riverine island?", options: ["A) Brahmaputra", "B) Yamuna", "C) Ganga", "D) Sabarmati"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Which among the following cities of India does not fall in Torrid Zone?", options: ["A) Chennai", "B) Mumbai", "C) Bangalore", "D) Jaipur"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "Consider: I. Wheat is sown in mid-Oct-Nov and harvested in March. II. Wheat grows well in a cool, moist climate and ripens in a warm, dry climate. Which are correct?", options: ["A) Only I", "B) Only II", "C) Both I and II", "D) Neither I nor II"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "Which is the artificial port of India?", options: ["A) Kandla", "B) Mangalore", "C) Haldia", "D) Chennai (Madras)"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "Sunderbans in India is a fine example of which among the following kind of forests?", options: ["A) Dry Forests", "B) Deciduous Forests", "C) Tidal Forests", "D) Wet Deciduous Forests"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "Which among the following states has highest population density in 2011 Census?", options: ["A) Maharastra", "B) Bihar", "C) West Bengal", "D) Uttar Pradesh"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Which of the following is NOT a correct statement about Alluvial soil?", options: ["A) Most abundant type of soil found in India", "B) Generally fertile", "C) Lacks nitrogen and tend to be phosphoric", "D) Generally comprise high percentage of clay and retain moisture for long time"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "The French Revolution is marked by a watershed revolution in History, which of the following ideas grew from it?", options: ["A) Justice, Liberty and Equality", "B) Justice, Fraternity and Liberty", "C) Liberty, Equality and Democracy", "D) Liberty, Equality and Fraternity"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Consider about Civil Rights Movement in USA: I. Aimed to abolish legal racial discrimination against African-Americans. II. Led by Abraham Lincoln and practised non-violent methods. Correct?", options: ["A) I only", "B) Both I and II", "C) II only", "D) None of the above"], correct: 0, topic: "History", year: "NDA-2024" },
      { q: "Which of the following ruler has issued the gold coins in the Gupta empire?", options: ["A) Samudragupta", "B) Chandragupta I", "C) Chandragupta II", "D) Skandagupta"], correct: 1, topic: "History", year: "NDA-2024" },
      { q: "Which is correct about Rabatak Inscription? I. Complete info about Kushana empire. II. Written on rock in Bacterian language. III. Located in Kashmir.", options: ["A) I, II and III", "B) I and II", "C) II and III", "D) Only II"], correct: 1, topic: "History", year: "NDA-2024" },
      { q: "It narrates Chandragupta's accession to the throne of Magadha and exploits of Chanakya by listing strategies... Which play is this?", options: ["A) Ashtadhyayi", "B) Mudrarakshasa", "C) Devichandraguptam", "D) Mricchakatika"], correct: 1, topic: "History", year: "NDA-2024" },
      { q: "Which statement is incorrect regarding Harshvardhan?", options: ["A) Belonged to Vardhana Dynasty", "B) Had the title of Maharajadhiraj", "C) Hiuen-Tsang visited his court", "D) Capital of his Empire was Pataliputra"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Buddha attained Nirvana in which of the following Mahajanapada?", options: ["A) Malla", "B) Magadh", "C) Anga", "D) Vajji"], correct: 0, topic: "History", year: "NDA-2024" },
      { q: "Arrange treaties established by British in correct order: I. Treaty of Saugauli, II. Treaty of Yandabo, III. Treaty of Gandamak.", options: ["A) III-II-I", "B) I-II-III", "C) II-I-III", "D) III-I-II"], correct: 1, topic: "History", year: "NDA-2024" },
      { q: "Which is the last European power who came to India in 17th century?", options: ["A) Dutch", "B) British", "C) French", "D) Danish"], correct: 2, topic: "History", year: "NDA-2024" },
      { q: "Vijayanagara kingdom exported which of the following items to foreign countries like Portugal, Dutch and Britain?", options: ["A) Cotton clothes", "B) Horses", "C) Ivory", "D) Honey"], correct: 0, topic: "History", year: "NDA-2024" },
      { q: "Which of the following are the three jewels of Jain religion?", options: ["A) Right Faith, Right Knowledge, Right Action", "B) Right Knowledge, Right Action, Right Speech", "C) Right Speech, Right Action, Right Faith", "D) All of the above"], correct: 0, topic: "History", year: "NDA-2024" },
      { q: "Identify temple: On bank of Krishna river, UNESCO 1987, Chalukya architecture, 7th-8th century.", options: ["A) Temples of Gangaikondacholisvaram", "B) Temples of Pattadakal", "C) Virupaksha temple", "D) Nellaiappar temple"], correct: 1, topic: "History", year: "NDA-2024" },
      {
        q: "Which of the following Inscription of the Pallava Dynasty mentioned the Great Musician Rudracharya?",
        options: [
          "A) Kudumiyanmalai inscriptions",
          "B) Uttiramerur Inscriptions",
          "C) Ennayiram Inscriptions",
          "D) Seeyamangalam Inscriptions"
        ],
        correct: 0,
        topic: "History - Ancient India",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following statements:\nAssertion (A): Modernization of India resulted by socio-religious movement of the 19th century.\nReason (R): Modern education and scientific temper were the core of socio-religious movement.",
        options: [
          "A) (A) is true but (R) is false",
          "B) Both (A) and (R) are true and (R) is correct explanation of (A)",
          "C) (A) is false but (R) is true",
          "D) Both (A) and (R) are true and (R) is incorrect explanation of (A)"
        ],
        correct: 1,
        topic: "History - Modern India",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "With reference to the Tinkathiya system which of the following is not correct?",
        options: [
          "A) It was an economic policy of East India Company",
          "B) It was largely practiced in South India",
          "C) It was related to Indigo cultivation",
          "D) It forced farmers to grow Indigo in 3 out of 20 part"
        ],
        correct: 1,
        topic: "History - Modern India",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is a fundamental duty of the citizen under Part IV A of the constitution?\n1. Vote in the election\n2. Strive towards excellence in all spheres\n3. Safeguarding the public property",
        options: [
          "A) 1 only",
          "B) 2 only",
          "C) 2 and 3 only",
          "D) 1 and 3 only"
        ],
        correct: 2,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following statements is true regarding the effect of a national emergency on fundamental rights?",
        options: [
          "A) Except for rights under Articles 20 & 21, Article 358 deals with suspension of all FRs.",
          "B) Article 359 deals with the suspension of all Fundamental Rights",
          "C) Article 359 deals with the suspension of the fundamental rights guaranteed by Article 19 only",
          "D) Article 358 deals with the suspension of the fundamental rights guaranteed by Article 19 only."
        ],
        correct: 3,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following Parliamentary procedures is used to point out a violation of rules or cancel a question asked by a Member of Parliament in Lok Sabha or Rajya Sabha?",
        options: [
          "A) Adjournment motion",
          "B) Point of Order",
          "C) Calling Attention Motion",
          "D) Zero Hour"
        ],
        correct: 1,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following features characterizes the Parliamentary form of Government?",
        options: [
          "A) The executive is accountable to the legislature",
          "B) The executive is accountable to the judiciary",
          "C) The legislature is accountable to the executive",
          "D) The judiciary is accountable to the executive"
        ],
        correct: 0,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which feature of the Indian Constitution ensures the division of powers between the central government and the state governments?",
        options: [
          "A) Parliamentary system",
          "B) Federal system",
          "C) Presidential system",
          "D) Unitary system"
        ],
        correct: 1,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following statements:\n1. The provision for amendment of the constitution under Part 20 and Art 368 was extracted from the South African Constitution.\n2. Removal of SC Judges is inspired by Weimar constitution.\n3. Rule of Law is inspired by American Constitution.",
        options: [
          "A) 1, 2 and 3",
          "B) Only 1",
          "C) Only 2",
          "D) 2 and 3"
        ],
        correct: 1,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "How many rights are provided under Article 19?",
        options: [
          "A) 2",
          "B) 4",
          "C) 6",
          "D) 7"
        ],
        correct: 2,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "With respect to the Supreme Court and High Court, consider the following statements:\n1. The Constitution has not prescribed any minimum age for appointment as a SC judge.\n2. The President is empowered to increase the strength of SC judges.\n3. The writ jurisdiction of SC is wider than HC.",
        options: [
          "A) 1 only",
          "B) 1 and 2",
          "C) 2 and 3",
          "D) 3 only"
        ],
        correct: 0,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is not considered a Constitutional Amendment under Article 368?",
        options: [
          "A) Amending Fundamental Rights",
          "B) Amendment in any of the lists in Seventh Schedule",
          "C) Amending Directive Principle of State Policy",
          "D) Formation of new states and alteration of areas"
        ],
        correct: 3,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The National Medical Commission (NMC) has approved the first Medical Sciences and Research College in which of the following North-Eastern states?",
        options: [
          "A) Nagaland",
          "B) Assam",
          "C) Manipur",
          "D) Sikkim"
        ],
        correct: 0,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following Ministry recently launched an online platform called SATHI?",
        options: [
          "A) Ministry of Health and Family Welfare",
          "B) Ministry of Education",
          "C) Ministry of Agriculture and Farmers' Welfare",
          "D) Ministry of External Affairs"
        ],
        correct: 2,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In the upcoming year, which of the following state governments plans to replace all government-owned vehicles with electric vehicles?",
        options: [
          "A) Madhya Pradesh",
          "B) Delhi",
          "C) Uttar Pradesh",
          "D) Kerala"
        ],
        correct: 2,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following states receives an award for implementing the Pradhan Mantri Fasal Bima Yojana (PMFBY) program effectively?",
        options: [
          "A) Madhya Pradesh",
          "B) Karnataka",
          "C) Uttar Pradesh",
          "D) Kerala"
        ],
        correct: 1,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Recently, the Indian Army has collaborated with the following universities to teach Chinese to Indian military personnel.",
        options: [
          "A) Delhi University",
          "B) Tezpur University",
          "C) Hyderabad University",
          "D) Indian Institute of Science Bangalore"
        ],
        correct: 1,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Who recently became the first female officer in the IAF to receive the Gallantry Award?",
        options: [
          "A) Deepika Misra",
          "B) Avani Chaturvedi",
          "C) Bhawana Kanth",
          "D) Mohana Singh"
        ],
        correct: 0,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Recently, NATO and its allies conducted 'Locked Shields' for which of the following fields?",
        options: [
          "A) Cyber defense exercise",
          "B) Nuclear defense exercise",
          "C) Air Force defense exercise",
          "D) Military defense exercise"
        ],
        correct: 0,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following state receives an award for implementing the Mahatma Gandhi National Rural Employment Guarantee Scheme (MGNREGS) program effectively?",
        options: [
          "A) Madhya Pradesh",
          "B) Karnataka",
          "C) Rajasthan",
          "D) Kerala"
        ],
        correct: 3,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "According to the 'Water Bodies 1st Census Report' by the Ministry of Jal Shakti, which of the following state has the most ponds and reservoirs?",
        options: [
          "A) West Bengal",
          "B) Karnataka",
          "C) Rajasthan",
          "D) Kerala"
        ],
        correct: 0,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of these cities will host the World Buddhist Summit?",
        options: [
          "A) Mumbai",
          "B) Delhi",
          "C) Gaya",
          "D) Patna"
        ],
        correct: 1,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Who among the following becomes the National Technical Research Organisation (NTRO) chairman?",
        options: [
          "A) N. K. Singh",
          "B) Arun Kumar Singh",
          "C) Arun Sinha",
          "D) Madhabi Puri"
        ],
        correct: 2,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "India's first water metro will be developed in which of the following state?",
        options: [
          "A) West Bengal",
          "B) Rajasthan",
          "C) Karnataka",
          "D) Kerala"
        ],
        correct: 3,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following African nations will receive the first Indian Institute of Technology (IIT) campus?",
        options: [
          "A) Tanzania",
          "B) Nigeria",
          "C) Algeria",
          "D) Seychelles"
        ],
        correct: 0,
        topic: "Current Affairs",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which organization is accountable for calculating the Gross Domestic Product of India?",
        options: [
          "A) Indian Statistical Institute",
          "B) Reserve Bank of India",
          "C) National Statistical Office",
          "D) Ministry of Commerce and Industry"
        ],
        correct: 2,
        topic: "Economics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which organisation is responsible for regulating international trade and resolving disputes between member countries?",
        options: [
          "A) The International Monetary Fund",
          "B) The World Bank",
          "C) The United Nations",
          "D) The World Trade Organisation"
        ],
        correct: 3,
        topic: "Economics / Organizations",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following statements about the Deen Dayal Upadhaya Grameen Kaushalaya Yojana (DDU-GKY) is not correct?",
        options: [
          "A) It is a generational poverty alleviation programme.",
          "B) It aims to convert India's demographic surplus into a demographic dividend.",
          "C) It is a placement-linked skill training programme exclusively for rural girls.",
          "D) The scheme aims to benefit more than 55 million poor rural folk."
        ],
        correct: 2,
        topic: "Government Schemes",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following statement is correct about the NITI Aayog?",
        options: [
          "A) NITI Aayog was Formed 25 January 2016",
          "B) NITI Aayog comes under the Ministry of Commerce and Industry",
          "C) The full form of NITI Aayog is National institute for Transfigure India",
          "D) The NITI Aayog is a policy think tank of the Government of India"
        ],
        correct: 3,
        topic: "Indian Polity & Economics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The Gandhian Plan emphasised more on:",
        options: [
          "A) Industrial sector",
          "B) Textile sector",
          "C) Agricultural sector",
          "D) Service sector"
        ],
        correct: 2,
        topic: "Economics & History",
        year: "NDA-2024 (Mock)"
      }
];

// ── QUESTION BANK 2 ─────────────────────────────────────────────────────────
const QUESTION_BANK_2 = [
 
{
        q: "The façade of our school building got a face-lift recently. (Nearest meaning to underlined word 'façade')",
        options: ["A) Basement", "B) Top", "C) Front", "D) Floor"],
        correct: 2, topic: "English - Synonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "We didn't expect such a judicious remark from him. (Nearest meaning to 'judicious')",
        options: ["A) Legal", "B) Shrewd", "C) Irrational", "D) Sagacious"],
        correct: 3, topic: "English - Synonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "I don't see why he should be so obsequious to his brother just because the latter is rich. (Nearest meaning to 'obsequious')",
        options: ["A) Unusually kind", "B) Unfriendly", "C) Excessively respectful", "D) Offensive"],
        correct: 2, topic: "English - Synonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "He gave such a vivid description of the house we wanted to rent that we didn't have to look at it. (Nearest meaning to 'vivid')",
        options: ["A) Simple", "B) Detailed", "C) Clear", "D) Confuse"],
        correct: 1, topic: "English - Synonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "The BSF intercepted yesterday a truck carrying arms and ammunition. (Nearest meaning to 'intercepted')",
        options: ["A) Found", "B) Stopped", "C) Met", "D) Interrupted"],
        correct: 1, topic: "English - Synonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "He had the nerve to suggest that I was cheating. (Nearest meaning to 'nerve')",
        options: ["A) Courage", "B) Additional power", "C) Capacity", "D) Audacity"],
        correct: 3, topic: "English - Synonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "\"I have learnt a great deal working in factories and for a time I've been a weaver. Here are my testimonials, Mr. Sharma.\" (Nearest meaning to 'testimonials')",
        options: ["A) Credentials", "B) Tokens", "C) Testaments", "D) Witness"],
        correct: 0, topic: "English - Synonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Eventually vision is affected and the patient is only able to see if light is present. (Nearest meaning to 'Eventually')",
        options: ["A) Initially", "B) Primarily", "C) Ultimately", "D) Gradually"],
        correct: 2, topic: "English - Synonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Before finalising this transaction, I have to sign an indemnity bond. (Nearest meaning to 'indemnity')",
        options: ["A) A compensation bond", "B) A security bond", "C) A partnership bond", "D) A reparation bond"],
        correct: 0, topic: "English - Synonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Even today many people are guided by abstruse moral values. (Nearest meaning to 'abstruse')",
        options: ["A) Irrational", "B) Obscure", "C) Impracticable", "D) Dangerous"],
        correct: 1, topic: "English - Synonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "She is slender in figure. (Opposite of 'slender')",
        options: ["A) Strong", "B) Well built", "C) Stout", "D) Slim"],
        correct: 2, topic: "English - Antonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "The two friends were distinct in everything; dress, manners, hair-style and food habits. (Opposite of 'distinct')",
        options: ["A) Similar", "B) Uniform", "C) Opposite", "D) Different"],
        correct: 0, topic: "English - Antonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "The chairman initiated the proceedings with a brief speech. (Opposite of 'initiated')",
        options: ["A) Complicated", "B) Started", "C) Closed", "D) Confused"],
        correct: 2, topic: "English - Antonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Let us not aggravate the sufferings of the poor. (Opposite of 'aggravate')",
        options: ["A) Abbreviate", "B) Alleviate", "C) Advocate", "D) Appreciate"],
        correct: 1, topic: "English - Antonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "He stood gazing at the serene expanse of the sea. (Opposite of 'serene')",
        options: ["A) Scenic", "B) Clear", "C) Tranquil", "D) Ruffled"],
        correct: 3, topic: "English - Antonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "The man at the gate had a forbidding appearance. (Opposite of 'forbidding')",
        options: ["A) Lenient", "B) Handsome", "C) Tranquil", "D) Mild"],
        correct: 3, topic: "English - Antonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "A crowd gathered quickly when the police came. (Opposite of 'gathered')",
        options: ["A) Collected", "B) Dispersed", "C) Spread", "D) Disappeared"],
        correct: 1, topic: "English - Antonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "In ancient days, a fragile glass jar was considered to be more valuable than a human slave. (Opposite of 'fragile')",
        options: ["A) Broad", "B) Tall", "C) Strong", "D) Heavy"],
        correct: 2, topic: "English - Antonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "It is a Herculean task for me. (Opposite of 'Herculean')",
        options: ["A) Indecent", "B) Puny", "C) Ponderous", "D) Big"],
        correct: 1, topic: "English - Antonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "His timidity proved to be costly. (Opposite of 'timidity')",
        options: ["A) Boldness", "B) Arrogance", "C) Self-assertion", "D) Self-confidence"],
        correct: 0, topic: "English - Antonyms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: Make head or tail of something.",
        options: ["A) Believe it", "B) Remember it", "C) Understand it", "D) Face it"],
        correct: 2, topic: "English - Idioms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: To curry favour with.",
        options: ["A) Display favour", "B) Seek favour", "C) Cook favour", "D) To seek or gain favour by attention"],
        correct: 3, topic: "English - Idioms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: Send someone packing.",
        options: ["A) Give him our best wishes", "B) Recall with honour", "C) Give him another work", "D) Terminate his services immediately"],
        correct: 3, topic: "English - Idioms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: Gather roses only",
        options: ["A) Desired to attain fame by hard work", "B) Wanted to seek all the enjoyments of life", "C) Wanted to paint a rosy picture of the past", "D) Make safe investment"],
        correct: 1, topic: "English - Idioms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: Painted the town red",
        options: ["A) Caused disturbance in the town by noisy merry making", "B) Were asked to be ready for any emergency", "C) Were advised not to incur troubles by thoughtless actions", "D) Decided to shun fighting and shedding blood"],
        correct: 0, topic: "English - Idioms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: To throw down the gauntlet.",
        options: ["A) To put several conditions for negotiation", "B) To behaved as if he were very great and important person", "C) To threw the challenge", "D) To abused and insulted uncle's son"],
        correct: 2, topic: "English - Idioms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: Rake one's brains.",
        options: ["A) To brain-washed several experts", "B) To subjected my mind to hard thinking", "C) To read a number of books", "D) To consulted several people"],
        correct: 1, topic: "English - Idioms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: To call a spade a spade.",
        options: ["A) Stand by his friends and relatives", "B) Help needy person", "C) Be outspoken in language", "D) Put up a simple dress"],
        correct: 2, topic: "English - Idioms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: To worship the rising sun.",
        options: ["A) To honour the promising sun", "B) To indulge in flattery", "C) To welcome the coming events", "D) To honour a man who is coming in power"],
        correct: 3, topic: "English - Idioms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: To beat a retreat.",
        options: ["A) To take rest", "B) To fight the enemy", "C) To hid from the enemy", "D) To withdraw"],
        correct: 3, topic: "English - Idioms", year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: I can guarantee / P: as medical representative / Q: without any doubt / R: for the post for which he was applied / S: that this candidate will be successful",
        options: ["A) SPRQ", "B) SRQP", "C) PSRQ", "D) QSPR"],
        correct: 3, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: The broker said that / P: a person / Q: should shop carefully / R: who buys a house / S: for the lowest interest rate",
        options: ["A) SPRQ", "B) PRQS", "C) SPQR", "D) PSRQ"],
        correct: 1, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: Most of our small farmers / P: do not get a fair return / Q: on the sale of their farm-products / R: on their investments in back breaking / S: and high cost of seeds and fertilizers",
        options: ["A) PQRS", "B) PQSR", "C) PRQS", "D) PRSQ"],
        correct: 3, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: When / P: the mother bird came home / Q: the storm had subsided / R: cried piteously / S: and on not finding her bound ones",
        options: ["A) QSPR", "B) PSRQ", "C) PRSQ", "D) QPSR"],
        correct: 3, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: The guide said that / P: nowhere in the world / Q: a fairer building / R: you will find / S: than the Taj Mahal",
        options: ["A) RQPS", "B) PRQS", "C) PSQR", "D) RQSP"],
        correct: 1, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: She gave / P: her old coat / Q: to a beggar / R: the one with the brown fur on it / S: shivering with cold",
        options: ["A) PRQS", "B) SQPR", "C) PQRS", "D) RPQS"],
        correct: 0, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: The medical teams / P: at the ground said that the injured / Q: by the surging crowds, / R: included women and children / S: who were trampled",
        options: ["A) PRQS", "B) PQRS", "C) QPRS", "D) PSQR"],
        correct: 3, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: He / P: at the hurdles on his way / Q: who has his eyes / R: does not look / S: fixed on the goal",
        options: ["A) PQRS", "B) SRPQ", "C) QSRP", "D) RQPS"],
        correct: 2, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: We do not know when / P: but we know / Q: the exact date of his death / R: for certain / S: Shakespeare was born",
        options: ["A) SPRQ", "B) PQRS", "C) PSQR", "D) SRQP"],
        correct: 0, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: P: He / Q: almost / R: planned the entire strategy of operation / S: single-handed",
        options: ["A) RSPQ", "B) PRQS", "C) SQRP", "D) QPSR"],
        correct: 1, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: With a fresh coat (a) of paint (b) the school can look much nice (c)/ No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 2, topic: "English - Error Spotting", year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Several days passed before (a)/ Jeff worked over enough (b)/ courage to return to the house (c)/ No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 1, topic: "English - Error Spotting", year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: The Government offered him (a)/ clerical job (b)/ but he turned it over. (c)/ No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 2, topic: "English - Error Spotting", year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: There was a (a)/ comparison between (b)/ you and he (c)/ No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 2, topic: "English - Error Spotting", year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: My wife, having finish her work (a)/ rushed to meet me (b)/ at the event (c)/ No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 0, topic: "English - Error Spotting", year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Me and my son (a)/ were at home (b)/ last night (c)/ No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 0, topic: "English - Error Spotting", year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: While he might not (a) have been successful, (b)/ yet I offered him the chance (c)/ No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 2, topic: "English - Error Spotting", year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: I doubt whether (a)/ Binary has really lost (b)/ 15 kg. (c)/ No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 3, topic: "English - Error Spotting", year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: The captain could not (a)/ explain that why the (b)/ team lost their match. (c)/ No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 1, topic: "English - Error Spotting", year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Repeating again you mistake (a)/ will cause problem (b)/ for you (c)/ No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 0, topic: "English - Error Spotting", year: "NDA-2024 (Mock)"
      },
      {
        q: "In which of the following groups of organisms, food material is broken down outside the body and absorbed?",
        options: ["A) Mushroom, green plants, Amoeba", "B) Yeast, mushroom, bread mould", "C) Paramecium, Amoeba, Cuscuta", "D) Cuscuta, lice, tapeworm"],
        correct: 1, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which is the correct sequence of air passage during inhalation?",
        options: ["A) Nostrils -> Larynx -> Pharynx -> Trachea -> Lungs", "B) Nasal passage -> Trachea -> Pharynx -> Larynx -> Alveoli", "C) Larynx -> Nostrils -> Pharynx -> Lungs", "D) Nostrils -> Pharynx -> Larynx -> Trachea -> Alveoli"],
        correct: 3, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "Posture and balance of the body is controlled by",
        options: ["A) Cerebrum", "B) Cerebellum", "C) Medulla", "D) Pons"],
        correct: 1, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "In flower, the parts that produce male and female gametes (germ cells) are",
        options: ["A) Stamen and anther", "B) Filament and stigma", "C) Anther and ovary", "D) Stamen and style"],
        correct: 2, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "The virus is chemically composed of",
        options: ["A) Protein and lipid", "B) Nucleic acid and protein", "C) Lipid and carbohydrate", "D) Carbohydrate"],
        correct: 1, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following has a working correlation between fungi and root of higher plants?",
        options: ["A) Coralloid root", "B) Biofertilisers", "C) Mycorrhiza", "D) Lichen"],
        correct: 2, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider: 1. Anatomical 2. Physiological 3. Phagocytic 4. Mechanical. Which of the above are defence barriers for innate immunity?",
        options: ["A) 1 and 2", "B) 1, 2 and 3", "C) 2, 3 and 4", "D) All of these"],
        correct: 3, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider statements: 1. ECG is a record of myoelectrical changes... 2. PET scanning is valuable for measurement of cerebral blood volume... 3. Artificial heart valves may be mechanical or biological. Which are correct?",
        options: ["A) 1 and 2", "B) 1 and 3", "C) 2 and 3", "D) All of these"],
        correct: 3, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "Deficiency of which one of the following minerals is most likely to lead to an immunodeficiency?",
        options: ["A) Calcium", "B) Zinc", "C) Lead", "D) Copper"],
        correct: 1, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following statements correctly describe the properties of hormones? 1. They are steroids, proteins... 2. Not produced by body organs... 3. Do not influence working of organs which secreted them. 4. Act as coenzymes...",
        options: ["A) 1 and 4", "B) 2, 3 and 4", "C) 1 and 3", "D) All of these"],
        correct: 2, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "If excess fertilizer is applied to a plant without water, the plant will",
        options: ["A) Be stunted in growth", "B) Develop modifications", "C) Die due to plasmolysis", "D) Remain unaffected"],
        correct: 2, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following plants is used for green manuring in India?",
        options: ["A) Wheat", "B) Sunn hemp", "C) Cotton", "D) Rice"],
        correct: 1, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "S1: ATP contains deoxyribose sugar. S2: ATP is a nucleotide.",
        options: ["A) Both true, S2 is correct explanation", "B) Both true, S2 is not correct explanation", "C) S1 is true but S2 is false", "D) S1 is false but S2 is true"],
        correct: 3, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "S1: Cromagnon man has more intelligence than the man of present time. S2: He is regarded as the most recent ancestor of modern man.",
        options: ["A) Both true, S2 is correct explanation", "B) Both true, S2 is not correct explanation", "C) S1 is true but S2 is false", "D) S1 is false but S2 is true"],
        correct: 1, topic: "Biology", year: "NDA-2024 (Mock)"
      },
      {
        q: "The function of sand in mortar is",
        options: ["A) To prevent excessive shrinkage which might result in cracks", "B) To make the mass compact", "C) To decrease the plasticity of mass", "D) To increase the hardness"],
        correct: 0, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following pesticides is banned in some countries?",
        options: ["A) Dieldrin", "B) Chlordane", "C) DDT", "D) Parathion"],
        correct: 2, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "The metal present in brass and bronze is",
        options: ["A) Zn", "B) Mg", "C) Cu", "D) Pb"],
        correct: 2, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "The strong smelling substance added in LPG is",
        options: ["A) Ethyl mercaptan", "B) Ether", "C) Ethanol", "D) Ethanal"],
        correct: 0, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Identify correct statements with respect to CO",
        options: ["A) It combines with water to give carbonic acid", "B) It reacts with hemoglobin in red blood cells", "C) It is a powerful oxidizing agent", "D) It is used to prepare aerated drinks"],
        correct: 1, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Carbon is soluble in",
        options: ["A) conc. H2SO4", "B) conc. HCl", "C) conc. HNO3", "D) dil. HCl"],
        correct: 0, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "The total number of electrons present in 18 mL of water (density of water is 1 gL⁻¹) is",
        options: ["A) 6.02 × 10²³", "B) 6.02 × 10²²", "C) 6.02 × 10²⁵", "D) 6.02 × 10²⁴"],
        correct: 3, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Mountaineers carry oxygen cylinders with them because",
        options: ["A) Density of air is high at the altitudes", "B) Density of air is low at the altitudes", "C) air is less pure at the altitudes", "D) air contains no oxygen at the altitudes"],
        correct: 1, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider: 1. Isotopes have same atomic & mass number. 2. Isobars have same mass but different atomic number. 3. Wave number is reciprocal of wavelength. 4. Isotones have different number of neutrons. Which are correct?",
        options: ["A) 1, 2 and 3", "B) 2, 3 and 4", "C) 2 and 3", "D) 1 and 4"],
        correct: 2, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "C2H2 is iso-structural with",
        options: ["A) H2O2", "B) NO2", "C) SnCl2", "D) CO2"],
        correct: 3, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following modes of expressing concentration is independent to temperature?",
        options: ["A) Molarity", "B) Molality", "C) Formality", "D) Normality"],
        correct: 1, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match: A. Co-60, B. U-Pb method, C. Cd, D. I-131 -> 1. Thyroid, 2. Cancer, 3. Geological dating, 4. Control rods",
        options: ["A) A-2, B-3, C-4, D-1", "B) A-4, B-3, C-1, D-2", "C) A-2, B-3, C-1, D-4", "D) A-3, B-2, C-4, D-1"],
        correct: 0, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "92U235 belongs to group III B. If it loses one alpha-particle, the new element will belong to group",
        options: ["A) I B", "B) I A", "C) III B", "D) V B"],
        correct: 2, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which pair of elements is from the same period of the periodic table?",
        options: ["A) Cl and Br", "B) Na and Ca", "C) K and Br", "D) Cl and Li"],
        correct: 2, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "The reaction 2KClO3(s) -> 2KCl(s) + 3O2(g) is used for oxygen prep. Which statement is correct?",
        options: ["A) It is a decomposition reaction and endothermic in nature.", "B) It is a combination reaction.", "C) It is a decomposition reaction and accompanied by release of heat.", "D) It is a photochemical decomposition reaction and exothermic in nature."],
        correct: 0, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "The electronic configuration of three element X, Y and Z are X-2,8; Y-2,8,7 and Z-2,8,2. Which of the following is correct?",
        options: ["A) X is a metal", "B) Y is a metal", "C) Z is a non-metal", "D) Y is a non-metal and Z is a metal"],
        correct: 3, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Arrange the following elements in the order of their decreasing metallic character: Na, Si, Cl, Mg, Al",
        options: ["A) Cl > Si > Al > Mg > Na", "B) Na > Mg > Al > Si > Cl", "C) Na > Al > Mg > Cl > Si", "D) Al > Na > Si > Ca > Mg"],
        correct: 1, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "The IUPAC name of the compound with structural formula CH3-CH=CH-C#CH is",
        options: ["A) Pent-2-en-4-yne", "B) Pent-1-yne-3-ene", "C) Pent-3-en-1-yne", "D) Pent-2-en-5-yne"],
        correct: 2, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is used as an anti-knocking material?",
        options: ["A) TEL", "B) C2H5OH", "C) Glyoxal", "D) Freon"],
        correct: 0, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following compounds is found abundantly in nature?",
        options: ["A) Fructose", "B) Starch", "C) Glucose", "D) Cellulose"],
        correct: 3, topic: "Chemistry", year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider Sukhoi Fifth Generation (T-50) stealth fighter: 1. Jointly developed by Russia & India. 2. Two versions (single for Russia, double for IAF). Which are correct?",
        options: ["A) Only 1", "B) Only 2", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 2, topic: "Current Affairs & Defense", year: "NDA-2024 (Mock)"
      },
      {
        q: "A major cause of World War I was",
        options: ["A) A decline in the policy of imperialism", "B) The existence of opposing alliances", "C) An increase in acts of aggression by England", "D) The spread of communism throughout Europe"],
        correct: 1, topic: "History", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is the premier police training institution for IPS officers?",
        options: ["A) Officers training Academy", "B) Sardar Vallabhbhai Patel National Police Academy", "C) National Defence Academy", "D) Rashtriya Indian Military College"],
        correct: 1, topic: "General Knowledge", year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider: 1. Lakshya is a drone... 2. Nishant is a surveillance aircraft... 3. Rustom 1 can be used as unmanned combat aerial vehicle... Which are correct?",
        options: ["A) Only 1", "B) Only 2", "C) 1 and 2", "D) All of these"],
        correct: 3, topic: "Defense & Tech", year: "NDA-2024 (Mock)"
      },
      {
        q: "Election commission of India: 1. Not responsible for local body elections. 2. CEC and ECs have equal powers. Which are correct?",
        options: ["A) Only 1", "B) Only 2", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 2, topic: "Indian Polity", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which among the following are the methods adopted by Parliament to ensure the accountability of the executive?",
        options: ["A) No confidence motion", "B) Financial control", "C) Approval and ratification of laws", "D) All of the above"],
        correct: 3, topic: "Indian Polity", year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider statements about the Socialist party (formed within Congress in 1934, underwent splits to KMPP/PSP, included JP Narayan, Rammanohar Lohia, etc). Which are correct?",
        options: ["A) Only a", "B) Only b", "C) Only c", "D) All of the above"],
        correct: 3, topic: "History", year: "NDA-2024 (Mock)"
      },
      {
        q: "Base rate: 1. Determined by RBI. 2. Takes into account market traditions & costs. 3. Does not unduly favour prime borrowers. 4. Reviewed quarterly. Which are correct?",
        options: ["A) 1 and 2", "B) 2 and 3", "C) 2, 3 and 4", "D) All of these"],
        correct: 2, topic: "Economy", year: "NDA-2024 (Mock)"
      },
      {
        q: "'Dhamma Mahamatras' stands for",
        options: ["A) a tax levied by Mauryas", "B) officers appointed for the administration of justice", "C) officers appointed for propagating dharma among various social groups", "D) dharma yatras undertaken by Ashoka"],
        correct: 2, topic: "History", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is correctly matched?",
        options: ["A) Igneous - Granite, dolerite, magnetite, basalt", "B) Metamorphic - Slate, marble, quartzite", "C) Sedimentary rocks - sandstones, limestones, coal and peat", "D) All are correct"],
        correct: 3, topic: "Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Mahajanapadas to Capitals: A. Anga, B. Magadha, C. Vatsa, D. Avanti -> 1. Mahishmati, 2. Kaushambi, 3. Girivraja, 4. Champa",
        options: ["A) A-1, B-3, C-4, D-2", "B) A-2, B-4, C-1, D-3", "C) A-1, B-2, C-3, D-4", "D) A-4, B-3, C-2, D-1"],
        correct: 3, topic: "History", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match New States in Demand to Parent States: A. Telangana, B. Vidarbha, C. Harit Pradesh, D. Gorkhaland -> 1. WB, 2. UP, 3. AP, 4. MH",
        options: ["A) A-3, B-4, C-2, D-1", "B) A-3, B-4, C-1, D-2", "C) A-4, B-3, C-1, D-2", "D) A-4, B-3, C-2, D-1"],
        correct: 0, topic: "Indian Polity & Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Lines to Factors: A. Isobaths, B. Isonif, C. Isobronts, D. Isohels -> 1. Sunshine, 2. Depth, 3. Snow, 4. Thunderstorm",
        options: ["A) 2, 4, 3, 1", "B) 2, 3, 4, 1", "C) 3, 1, 4, 2", "D) 3, 1, 2, 4"],
        correct: 1, topic: "Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Himalayan Peaks to States: A. K2, B. Nanda Devi, C. Tara Pahar, D. Kanchejunga -> 1. UK, 2. J&K, 3. Sikkim, 4. HP",
        options: ["A) 2, 4, 1, 3", "B) 2, 1, 4, 3", "C) 3, 1, 4, 2", "D) 3, 4, 1, 2"],
        correct: 1, topic: "Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Plants: A. Narora, B. Maharana Pratap Sagar, C. Tarapur, D. Kalpakkam -> 1. TN, 2. UP, 3. HP, 4. MH",
        options: ["A) 2, 3, 4, 1", "B) 1, 3, 4, 2", "C) 2, 3, 1, 4", "D) 1, 4, 3, 2"],
        correct: 0, topic: "Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Bodies to Articles: A. Finance Commission, B. UPSC, C. Election Commission, D. CAG -> 1. Art-148, 2. Art-280, 3. Art-315, 4. Art-324",
        options: ["A) 3, 4, 1, 2", "B) 2, 3, 4, 1", "C) 2, 1, 3, 4", "D) 1, 2, 4, 3"],
        correct: 1, topic: "Indian Polity", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Governor Generals to Acts: A. Cornwallis, B. Hastings, C. Bentinck, D. Dalhousie -> 1. Charter 1833, 2. Charter 1853, 3. Charter 1786, 4. Regulating 1773",
        options: ["A) 3, 4, 1, 2", "B) 2, 4, 3, 1", "C) 2, 1, 3, 4", "D) 1, 2, 4, 3"],
        correct: 0, topic: "History", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Waterfalls to States: A. Jog, B. Siva Samundram, C. Purva, D. Dasam -> 1. Jharkhand, 2. TN, 3. Karnataka, 4. MP",
        options: ["A) 2, 3, 1, 4", "B) 2, 3, 4, 1", "C) 3, 2, 1, 4", "D) 3, 2, 4, 1"],
        correct: 3, topic: "Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Sources to Topographies: A. Underground water, B. Sea waves, C. Wind, D. Glacier -> 1. Stake, 2. Lappez, 3. Paternoster, 4. Inselberg",
        options: ["A) 2, 1, 4, 3", "B) 1, 2, 3, 4", "C) 1, 2, 4, 3", "D) 2, 1, 3, 4"],
        correct: 0, topic: "Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Livestocks to States: A. Cow, B. Sheep, C. Buffalo, D. Goat -> 1. J&K, 2. Punjab/UP, 3. MP, 4. West Bengal",
        options: ["A) 2, 3, 4, 1", "B) 3, 1, 4, 2", "C) 3, 1, 2, 4", "D) 4, 3, 2, 1"],
        correct: 2, topic: "Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Seasons to Months: A. Hot dry, B. Hot wet, C. Cool dry, D. Cool wet -> 1. Jun-Sep, 2. Mar-Jun, 3. Dec-Jan, 4. Sep-mid",
        options: ["A) 2, 1, 3, 4", "B) 2, 1, 4, 3", "C) 1, 2, 4, 3", "D) 1, 2, 3, 4"],
        correct: 0, topic: "Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider: 1. Chandragupta I assumed Maharajadhiraj. 2. Chandragupta II started Gupta Era on 320 AD. 3. Chandragupta I married Kumar Devi. 4. According to Manu Samhita, Lichchhavis were degraded Kshatriyas. Which are correct?",
        options: ["A) 1, 2 and 4", "B) 1, 3 and 4", "C) 2, 3 and 4", "D) All of these"],
        correct: 1, topic: "History", year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of these rivers has cuspate deltas?",
        options: ["A) Amazon", "B) Nile", "C) Mississppi", "D) Tiber River"],
        correct: 3, topic: "Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Jawaharlal Nehru was to write of her in 1937: 'A day will come when India also will remember her and cherish her.' Who is being referred?",
        options: ["A) Rani Gaidinliu", "B) Madam Cama", "C) Sarojini Naidu", "D) Indira Gandhi"],
        correct: 0, topic: "History", year: "NDA-2024 (Mock)"
      },
      {
        q: "The cycling of elements in an ecosystem is called",
        options: ["A) Chemical cycles", "B) Bio-geochemical cycles", "C) Geological cycles", "D) Geochemical cycles"],
        correct: 1, topic: "Geography/Environment", year: "NDA-2024 (Mock)"
      },
      {
        q: "Who were the 'responsivists'?",
        options: ["A) The group that offered cooperation to the government so that Hindu interest might be safeguarded", "B) The group that offered cooperation to safeguard Muslim interests", "C) The group of people who were against Gandhian Politics", "D) None of the above"],
        correct: 0, topic: "History", year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider: 1. Annie Besant was first women Pres of INC. 2. Lucknow session 1916 presided by Madan Mohan Malviya. 3. Gandhi presided over Belgaum in 1924. Which are correct?",
        options: ["A) Only 1", "B) 2 and 3", "C) 1 and 3", "D) All of these"],
        correct: 2, topic: "History", year: "NDA-2024 (Mock)"
      },
      {
        q: "Kandha Revolt against the British was led by",
        options: ["A) Chakra Bishoyi", "B) Dandasena", "C) Tomma Dora", "D) Birsa Munda"],
        correct: 0, topic: "History", year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider 'Inflation Index Bonds': 1. More risky as they increase inflation risk. 2. Better financial instrument compared to gold to hedge risk. Which are correct?",
        options: ["A) Only 1", "B) Only 2", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 1, topic: "Economy", year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider: 1. Thar is West of Aravalli. 2. Ravi passes through far Western part of desert. 3. Luni passes between Thar and Aravalli. Which are INCORRECT?",
        options: ["A) Only 2", "B) Only 3", "C) 1 and 2", "D) 2 and 3"],
        correct: 0, topic: "Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Western coast of the Deccan is an example of",
        options: ["A) Uplifted lowland coast", "B) Emergent upland coast", "C) Dalmatian coast", "D) Estuarine coast"],
        correct: 1, topic: "Geography", year: "NDA-2024 (Mock)"
      },
      {
        q: "Pick up the correct food chain",
        options: ["A) Grass -> Chamelion -> Insect -> Bird", "B) Grass -> Fox -> Rabbit -> Bird", "C) Phytoplankton -> Zooplankton -> Fish", "D) Fallen Leaves -> Bacteria -> Insect larvae"],
        correct: 2, topic: "Biology/Environment", year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider: 1. Advocate General appointed by President. 2. High courts have original appellate and advisory jurisdiction. Which are correct?",
        options: ["A) Only 1", "B) Only 2", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 3, topic: "Indian Polity", year: "NDA-2024 (Mock)"
      },
      {
        q: "Aruna Asif Ali was associated with which one of the following?",
        options: ["A) Bardoli Satyagraha", "B) Quit India Movement", "C) Civil Disobedience Movement", "D) Khilafat Movement"],
        correct: 1, topic: "History", year: "NDA-2024 (Mock)"
      },
      {
        q: "The Luxury tourism train run by Maharashtra Tourism, which has resumed operations, earlier stopped following Mumbai terror attack is:",
        options: ["A) Palace on Wheels", "B) The Golden Chariot", "C) Deccan Odyssey", "D) Royal Orient Train"],
        correct: 2, topic: "General Knowledge", year: "NDA-2024 (Mock)"
      },
      {
        q: "Anthony De Mello Trophy is associated with test cricket series played between:",
        options: ["A) Australia and India", "B) England and India", "C) England and Australia", "D) South Africa and India"],
        correct: 1, topic: "Sports", year: "NDA-2024 (Mock)"
      },
      {
        q: "What is the distance of a full marathon?",
        options: [
          "A) 40 km",
          "B) 48 km",
          "C) 21.5 km",
          "D) 42.195 km"
        ],
        correct: 3,
        topic: "General Knowledge",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following statements about 'chit fund' in India is/are correct?\n1. It is kind of savings scheme.\n2. There are no acts regulating the activities relating to chit funds in India.",
        options: [
          "A) Only 1",
          "B) Only 2",
          "C) 1 and 2",
          "D) Neither 1 nor 2"
        ],
        correct: 0,
        topic: "Indian Economy",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The power of the Supreme Court of India to decide disputes between the central and the states fall under its",
        options: [
          "A) Advisory Jurisdiction",
          "B) Appellate jurisdiction",
          "C) Original jurisdiction",
          "D) Constitution jurisdiction"
        ],
        correct: 2,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Money laundering normally involves",
        options: [
          "A) Placement of funds",
          "B) Layering of funds",
          "C) Integration of funds",
          "D) All of these"
        ],
        correct: 3,
        topic: "Indian Economy",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following statements related to weathering:\n1. Oxidation weathering takes place in that type of rocks which have more iron oxide.\n2. The ferric oxides and ferric hydroxides give red and yellow colours to many rocks and soils.\n3. The Chambal Valley is mostly affected by the hydration weathering.\n4. Igneous rock is mostly affected by the carbonation weathering.\nWhich of the statements given above is/are incorrect?",
        options: [
          "A) 1 and 2",
          "B) 3 and 4",
          "C) Only 4",
          "D) Only 2"
        ],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following statements regarding earthquakes:\n1. In earthquakes, shocks are generated at a point known as epicenter.\n2. Point of origin of shock may be within crust or mantle.\n3. The more earthquake-prone areas are the margin of tectonic plates.\nWhich of the statements given above are correct?",
        options: [
          "A) 1 and 3",
          "B) 1 and 2",
          "C) 2 and 3",
          "D) All of these"
        ],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Majuli, the largest river island in the world is environmentally degraded due to:\n1. Floods\n2. Erosion\n3. Increasing population pressure\n4. Development of transport activities\nWhich of the statements given above are correct?",
        options: [
          "A) 1 and 4",
          "B) 1 and 3",
          "C) 1, 2 and 3",
          "D) 2, 3 and 4"
        ],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following gases are found in Jupiter's atmosphere?",
        options: [
          "A) Hydrogen, Helium, Methane, Ammonia",
          "B) Nitrogen, Carbon dioxide, Argon",
          "C) Nitrogen, Sodium, Helium",
          "D) Ethane, Phosphine, Neon"
        ],
        correct: 0,
        topic: "Geography / Astronomy",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Who was the first Indian to be elected to the leadership to Communist International?",
        options: [
          "A) Subhash Chandra Bose",
          "B) Bhagat Singh",
          "C) MN Roy",
          "D) JL Nehru"
        ],
        correct: 2,
        topic: "Modern History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following statements regarding Sayyid Dynasty:\n1. Bahlol Lodhi introduced a 'Gaz-i-Sikandri' and wrote poems under the name of 'Gulrukh'.\n2. Ibrahim Lodhi faught a battle with Rana Sanga at Khatauli.\nWhich of the statements given above is/are correct?",
        options: [
          "A) Only 1",
          "B) Only 2",
          "C) Both 1 and 2",
          "D) Neither 1 nor 2"
        ],
        correct: 1,
        topic: "Medieval History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Total internal reflection is possible when light ray",
        options: [
          "A) Enters into water from air",
          "B) Enters into glass from air",
          "C) Enters into water from glass",
          "D) Enters into glass from water"
        ],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The refractive index of a thin prism of prism angle 5° is 1.4. Find the angle of deviation of light ray falling on this prism.",
        options: [
          "A) 3°",
          "B) 2°",
          "C) 7°",
          "D) 8°"
        ],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Number of lenses used in compound microscope is",
        options: [
          "A) 1",
          "B) 2",
          "C) 3",
          "D) 4"
        ],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which color of light will have more resolving power for a telescope?",
        options: [
          "A) Red light",
          "B) Green light",
          "C) Violet light",
          "D) Yellow light"
        ],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "When light enters from rarer medium to denser medium then its",
        options: [
          "A) Frequency increases speed decreases",
          "B) Frequency is same but wavelength is smaller in denser medium then in rarer",
          "C) Frequency is same but wavelength is greater in denser medium then in rarer",
          "D) Frequency decrease and wavelength same"
        ],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "If a mirror is unable to focus all the rays from an object at the principal focus, then it is called",
        options: [
          "A) Spherical aberration",
          "B) Chromatic aberration",
          "C) Parallax",
          "D) Optical illusion"
        ],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The centre of mass of a rigid body lies",
        options: [
          "A) Inside the body only",
          "B) Outside the body only",
          "C) Neither inside nor outside the body",
          "D) Either inside or outside the body"
        ],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A body's tendency to resist angular acceleration is called",
        options: [
          "A) Torque",
          "B) Moment of inertia",
          "C) Angular momentum",
          "D) None of the above"
        ],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is a conductor?",
        options: [
          "A) Diamond",
          "B) Graphite",
          "C) Wood",
          "D) Sand"
        ],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A calorimeter is a device used to measure the",
        options: [
          "A) Change in volume",
          "B) Change in temperature",
          "C) Change in pressure",
          "D) Heat Flow"
        ],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The temperature at which a solid melts to become a liquid at the atmospheric pressure is called its melting point. The melting point of a solid is an indication of",
        options: [
          "A) Strength of the intermolecular force of attraction",
          "B) Strength of the intermolecular force of repulsion",
          "C) Molecular mass",
          "D) Molecular size"
        ],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The correct value of 0°C on Kelvin scale is",
        options: [
          "A) 273.15 K",
          "B) 273.16 K",
          "C) 273 K",
          "D) 273.2 K"
        ],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A particular system gains 200 kJ of heat, and results in a change in internal energy of 129 kJ. Calculate the work done",
        options: [
          "A) +329 kJ",
          "B) +71 kJ",
          "C) -329 kJ",
          "D) -71 kJ"
        ],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The square root of the product of inductance and capacitance has the dimension of",
        options: [
          "A) Length",
          "B) Mass",
          "C) Time",
          "D) No dimension"
        ],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "When a spring is suspended with 100 gm mass, it is stretched by 1 cm. Find the spring constant. (g=10 m/s²)",
        options: [
          "A) 50 N/m",
          "B) 25 N/m",
          "C) 200 N/m",
          "D) 100 N/m"
        ],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Kilo-Watt-Hour is the unit of",
        options: [
          "A) Electric power",
          "B) Energy",
          "C) Impulse",
          "D) Rate of Power"
        ],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "An ideal transformer has 500 and the 1000 turns in the primary and the secondary coil. If the DC voltage of 120 V is applied to the primary coil, then the emf produced at the secondary coil will be",
        options: [
          "A) 60 V",
          "B) 240 V",
          "C) 30 V",
          "D) Zero"
        ],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following conclusions could not be derived from Rutherford's a particle scattering experiment?",
        options: [
          "A) Most of the space in the atom is empty",
          "B) The radius of the atom is about 10⁵ times the radius of the nucleus",
          "C) Electrons move in a circular path of fixed energy called orbits",
          "D) Nearby all the mass of the atom resides in the nucleus"
        ],
        correct: 2,
        topic: "Physics / Chemistry",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which series of hydrogen spectrum corresponds to ultraviolet region?",
        options: [
          "A) Balmer series",
          "B) Brackett series",
          "C) Paschen series",
          "D) Lyman series"
        ],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "When n identical cells each of emf E are connected in series, the equivalent emf of the combination will be",
        options: [
          "A) nE",
          "B) E",
          "C) E/n²",
          "D) n²E"
        ],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      }

];

// ── QUESTION BANK 3 ─────────────────────────────────────────────────────────
const QUESTION_BANK_3 = [
  { q: "That is not an occasion to make an impromptu speech.", options: ["A) Without preparation", "B) Thoughtless", "C) Improper", "D) Long and boring"], correct: 0, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The country's economy is beginning to look up now.", options: ["A) Look clear", "B) Go down", "C) Remain static", "D) Improve"], correct: 3, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Bana is Sanskrit, Lyly in English and Prasad in Hindi are celebrated for their florid style.", options: ["A) Ornate", "B) Rich", "C) Refined", "D) Rambling"], correct: 0, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The eyewitness testimony was incontrovertible.", options: ["A) Disputable", "B) Debatable", "C) Unacceptable", "D) Unquestionable"], correct: 3, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "He gave an evocative rendering of his recent poems.", options: ["A) Thrilling", "B) Enchanting", "C) Emotional", "D) Incantatory"], correct: 2, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Devotees believe that Gold dwells is their heart.", options: ["A) Lives", "B) Insists", "C) Travels", "D) Enters"], correct: 0, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Not everyone can respond a difficult question quickly.", options: ["A) Discuss", "B) Argue", "C) Answer", "D) Deny"], correct: 2, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Mountaineering in bad weather is dangerous.", options: ["A) Threatening", "B) Shaky", "C) Perilous", "D) Slippery"], correct: 2, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Stellar groupings tend to be unlimited.", options: ["A) Lengthy", "B) Heavenly", "C) Huge", "D) Infinite"], correct: 3, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "One who rules with unlimited power is called a dictator.", options: ["A) Anarchist", "B) Autocrat", "C) Egoist", "D) Sycophant"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "His candid remarks impressed the authorities. (Antonym)", options: ["A) Blunt", "B) Guarded", "C) Sincere", "D) Unconventional"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "The guilty appealed to the jury to condone its punishment. (Antonym)", options: ["A) Accept", "B) Forgive", "C) Condemn", "D) Criticise"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "His family severed ties with him for marrying inter-caste. (Antonym)", options: ["A) Joined", "B) Included", "C) Detached", "D) Disrupted"], correct: 0, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "I was upset by his hostile attitude. (Antonym)", options: ["A) Friendly", "B) Negative", "C) Positive", "D) Inimical"], correct: 0, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "There is an obscure cave on the other side of the hill. (Antonym)", options: ["A) Well-known", "B) Infamous", "C) Notorious", "D) Admired"], correct: 0, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "There was a Mammoth gathering to listen to the leader. (Antonym)", options: ["A) Negligible", "B) Tiny", "C) Poor", "D) Large"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "The writer's Erudition in science is revealed in every page. (Antonym)", options: ["A) Unenlightened", "B) Ignorance", "C) Intelligence", "D) Hollowness"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "The question is not whether the court vindicates him... (Antonym)", options: ["A) Reprieves", "B) Absolved", "C) Indicts", "D) Summons"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "Servitude is not helpful for mental growth. (Antonym)", options: ["A) Service", "B) Retirement", "C) Freedom", "D) Termination"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "The Paucity of good teachers is the chief reason... (Antonym)", options: ["A) Presence", "B) Surplus", "C) Appointment", "D) Retention"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "Idiom: A culture vulture", options: ["A) Someone keen to experience art/literature", "B) Defends ancient culture", "C) Ashamed of own culture", "D) Looks critically at culture"], correct: 0, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: A rotten apple", options: ["A) Remove something rotten", "B) One bad person in a group", "C) Loving and kind person", "D) Disorganised person"], correct: 1, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: A double entendre", options: ["A) Look at something twice", "B) Situation you cannot escape", "C) A word which has two meanings", "D) Causes advantages and problems"], correct: 2, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: To cut your own throat", options: ["A) To stop doing something", "B) Do something because you are angry", "C) Behave relaxed", "D) Allow someone to do something"], correct: 0, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: Cook the books", options: ["A) Record false info in accounts", "B) Do something that spoils", "C) Tell a false story", "D) Be very angry"], correct: 0, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: My two cents", options: ["A) My money", "B) My opinion", "C) My decision", "D) My explanation"], correct: 1, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: Down the road", options: ["A) In future", "B) In the past", "C) At present", "D) No particular time"], correct: 0, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: Be in the Saddle", options: ["A) Be in full control of situation", "B) Sold quickly", "C) Cheat by giving less", "D) Brief respite"], correct: 0, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: Talk turkey", options: ["A) Pass obstacle", "B) Talk bluntly", "C) Utter chaos", "D) Not taken seriously"], correct: 1, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: Carp and cavil", options: ["A) Raise objection on trivial issues", "B) Contentious matter", "C) Keep close watch", "D) Something extra"], correct: 0, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Error: The long-distance train (a)/ which met with an accident (b)/ was carrying some army personal (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Error: Police reports claim that (a)/ substantial seizure of cocaine have been made (b)/ in the last two months. (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 1, topic: "English - Errors", year: "NDA-2024" },
      { q: "Error: The green paint on the wall (a)/ provides a suitable contrast (b)/ with the yellow doors. (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Error: He never has (a)/ and never will (b)/ take such strong measures. (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 0, topic: "English - Errors", year: "NDA-2024" },
      { q: "Error: If I would have arrived (a)/ sooner, I would (b)/ not have missed the fun. (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 0, topic: "English - Errors", year: "NDA-2024" },
      { q: "Error: Because of the (a)/ extenuating circumstances (b)/ the court acquitted him out of the crime. (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Error: The author said during the press conference (a)/ that there were (b)/ two farther volumes to be published. (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Error: A great many (a)/ students (b)/ has been declared successful. (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Error: Every house should (a)/ have the device as it protects (b)/ people from a common disaster. (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 1, topic: "English - Errors", year: "NDA-2024" },
      { q: "Error: The job for drawing water (a)/ from the village well is usually (b)/ carried out by women. (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 0, topic: "English - Errors", year: "NDA-2024" },
      { q: "Reorder: The students knew that / P: to control unruly / Q: in the administration / R: our new principal / S: took a number", options: ["A) RSPQ", "B) RSQP", "C) PQRS", "D) QRPS"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reorder: According to the Big Bang Theory, / P: in a moment of infinite temp / Q: the universe came into existence / R: some 10 to 15 billion years ago / S: and density", options: ["A) PSRQ", "B) QPSR", "C) RPQS", "D) QSPR"], correct: 3, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reorder: P: is to convince your reader / Q: the aim of an argumentative essay / R: you have taken on a subject is right / S: that the position", options: ["A) SQPR", "B) RQSP", "C) PQSR", "D) QPSR"], correct: 3, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reorder: P: The thieves fled away from those pursuing / Q: with dense shrubs / R: into a forest covered / S: very favourable to concealment", options: ["A) PRQS", "B) RPQS", "C) QSRP", "D) PRQS (dup)"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reorder: P: the fact that man is ignorant of himself / Q: must not be allowed / R: to cloud the other fact / S: that man has reached the moon", options: ["A) PQRS", "B) RPQS", "C) SQRP", "D) SPRQ"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reorder: P: A person is just like a bubble. / Q: the air has reclaimed it / R: this bubble doesn't have substance / S: but when it bursts, where is it?", options: ["A) PRSQ", "B) RSQP", "C) SQPR", "D) QPSR"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reorder: P: The leader must learn to rule himself. / Q: organization cannot be successful without rules / R: similarly no play is possible without rules / S: if he cannot rule himself, he cannot rule others", options: ["A) RSPQ", "B) QRPS", "C) SPQR", "D) QPRS"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reorder: P: providence had helped me / Q: to retain my true identity and / R: changed the course of my life / S: in the process", options: ["A) PSQR", "B) PQSR", "C) RSQR", "D) PRSQ"], correct: 1, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reorder: P: He had / Q: 'no' to him / R: such a winning smile / S: that I could not say", options: ["A) QPRS", "B) RPQS", "C) SPQR", "D) PRSQ"], correct: 3, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reorder: P: he nodded / Q: he understood / R: as though / S: everything", options: ["A) PRQS", "B) PSQR", "C) QRSP", "D) SPRQ"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "From which plant are anti-malarial drugs obtained?", options: ["A) Digitalis", "B) Cinchona", "C) Isabgol", "D) Henbane"], correct: 1, topic: "Biology", year: "NDA-2024" },
      { q: "The leaves of which plant are used as beedi shells?", options: ["A) Shikakai", "B) Cuprate", "C) Tendu", "D) Lemon grass"], correct: 2, topic: "Biology", year: "NDA-2024" },
      { q: "From whose seed is biofuel obtained?", options: ["A) Jamun", "B) Jacaranda", "C) Jatropha", "D) Juniper"], correct: 2, topic: "Biology", year: "NDA-2024" },
      { q: "What is the reason for the sweet taste of fruits?", options: ["A) Maltose", "B) Ribose", "C) Lactose", "D) Fructose"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "The study of plants used for vegetables is called", options: ["A) Floriculture", "B) Pomology", "C) Horticulture", "D) Olericulture"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "Match List-I with List-II: A. Tobacco, B. Drug, C. Rice, D. Tuber -> 1. Lucknow, 2. Thiruvananthapuram, 3. Rajahmundry, 4. Cuttack", options: ["A) 3, 1, 4, 2", "B) 1, 4, 2, 3", "C) 4, 2, 3, 1", "D) 2, 3, 1, 4"], correct: 0, topic: "Biology Institutes", year: "NDA-2024" },
      { q: "Improper handling and storage of cereals results in aflatoxins produced by?", options: ["A) Bacteria", "B) Protozoa", "C) Mildew / Fungi", "D) Virus"], correct: 2, topic: "Biology", year: "NDA-2024" },
      { q: "Consider organisms: 1. Agaricus 2. Nostoc 3. Spirogyra. Which are used as Bio fertilizer?", options: ["A) 1 and 2", "B) Only 2", "C) 2 and 3", "D) Only 3"], correct: 1, topic: "Biology", year: "NDA-2024" },
      { q: "The leaves of which plants are used for rearing silk-worms?", options: ["A) Mulberry", "B) Castor", "C) Eagle", "D) Teak"], correct: 0, topic: "Biology", year: "NDA-2024" },
      { q: "Correct sequence of ecosystems in terms of their decreasing productivity?", options: ["A) Oceans, Lake, Grasslands, Mangroves", "B) Mangroves, Ocean, Grassland, Lake", "C) Mangroves, Grassland, Lake, Oceans", "D) Oceans, Mangrove, Lake, Grassland"], correct: 2, topic: "Ecology", year: "NDA-2024" },
      { q: "Which statement about properties of neutrons is not correct?", options: ["A) Mass is almost equal to proton", "B) Possess zero charge", "C) Located inside atomic nuclei", "D) Revolve around atomic nuclei"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "Mixture of sodium chloride and ammonium chloride can be separated by", options: ["A) Sublimation", "B) Filtration", "C) Chromatography", "D) Distillation"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Symbol of element was introduced by", options: ["A) John Dalton", "B) Antoine Lavoisier", "C) Jons Jacob Berzelius", "D) Robert Boyle"], correct: 2, topic: "Chemistry", year: "NDA-2024" },
      { q: "Identify pair of elements liquid at room temp and standard pressure", options: ["A) Bromine and fluorine", "B) Mercury and rubidium", "C) Bromine and thallium", "D) Bromine and mercury"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which oxide shows both acidic and basic behavior?", options: ["A) Zinc oxide", "B) Copper oxide", "C) Magnesium oxide", "D) Calcium oxide"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Silver articles turn black in open due to formation of", options: ["A) H2S", "B) AgS", "C) AgSO4", "D) Ag2S"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which element is a non-metal but is lustrous?", options: ["A) Carbon", "B) Silicon", "C) Germanium", "D) Iodine"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which metal has both malleability and ductility properties predominantly?", options: ["A) Na", "B) Au", "C) Ce", "D) Hg"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which is used in soda-acid fire extinguishers?", options: ["A) Sodium chloride", "B) Sodium hydrogen carbonate", "C) Calcium hydrogen carbonate", "D) Acetic acid"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which sodium compound is used for softening hard water?", options: ["A) Na2CO3", "B) NaHCO3", "C) NaOH", "D) Na2SO4"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Slaked lime reacts with component (A) in air to form component (B) giving shiny finish.", options: ["A) A-O2, B-CaCO3", "B) A-CO2, B-Ca(OH)2", "C) A-O2, B-Ca(OH)2", "D) A-CO2, B-CaCO3"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which substance makes silver articles black?", options: ["A) Sulphur", "B) Oxygen", "C) Carbon dioxide", "D) Phosphorus"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which metal is kept immersed in Kerosene oil?", options: ["A) Calcium", "B) Sodium", "C) Vanadium", "D) Magnesium"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which noble gas is not found in the atmosphere?", options: ["A) Argon", "B) Krypton", "C) Radon", "D) Xenon"], correct: 2, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which element is a metalloid?", options: ["A) P", "B) Al", "C) As (Arsenic)", "D) Pt"], correct: 2, topic: "Chemistry", year: "NDA-2024" },
      { q: "Polity: 1. President cannot appoint PM if not member of LS/RS. 2. Candidate must have majority support of BOTH houses. Correct?", options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Polity: 1. Speaker advises Pres to summon Parliament. 2. PM resignation = Council resignation. 3. No confidence against one minister in LS = against entire Council. Correct?", options: ["A) 1 and 2", "B) 2 and 3", "C) 1 and 3", "D) 1, 2 and 3"], correct: 1, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Who decides whether a bill is a Money Bill?", options: ["A) Finance Minister", "B) Speaker of Lok Sabha", "C) Parliamentary Affairs Minister", "D) President"], correct: 1, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Polity: 1. CJ of HC appointed by Governor. 2. Judge holds office till 65. Correct?", options: ["A) Only 1", "B) Only 2", "C) Both 1 and 2", "D) Neither 1 nor 2"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "During Emergency, Lok Sabha term can be extended for a period not exceeding?", options: ["A) 6 weeks", "B) 3 months", "C) 6 months", "D) One year"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "What is the term of a member of the Rajya Sabha?", options: ["A) 3 years", "B) 4 years", "C) 5 years", "D) 6 years"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Which dynasty was associated with Gandhara School of Art?", options: ["A) Chalukyas", "B) Guptas", "C) Kushanas", "D) Mauryas"], correct: 2, topic: "Ancient History", year: "NDA-2024" },
      { q: "Where did Gautam Buddha give his first sermon?", options: ["A) Gaya", "B) Rajgriha", "C) Sarnath", "D) Sanchi"], correct: 2, topic: "Ancient History", year: "NDA-2024" },
      { q: "Which ruler checked Harshavardhana's expedition in south India?", options: ["A) Pulakesin I", "B) Pulakesin II", "C) Vikramaditya I", "D) Vikramaditya II"], correct: 1, topic: "Ancient History", year: "NDA-2024" },
      { q: "Who was Delhi sultan when mongols under Changez Khan loomed India?", options: ["A) Iltutmish", "B) Balban", "C) Jalauddin Khalji", "D) Alauddin Khalji"], correct: 0, topic: "Medieval History", year: "NDA-2024" },
      { q: "Who fought the battle of Waihand?", options: ["A) Anandapala and Mahmud Ghazni", "B) Jayapala and Muhammad Ghori", "C) Prithviraj Chauhan and Ghori", "D) Jaichandra and Bakhtiyar Khalji"], correct: 0, topic: "Medieval History", year: "NDA-2024" },
      { q: "Which Mughal emperor spent greater part of reign to overthrow Deccan Kingdoms?", options: ["A) Akbar", "B) Jahangir", "C) Shahjahan", "D) Aurangzeb"], correct: 3, topic: "Medieval History", year: "NDA-2024" },
      { q: "1. War of succession among Shahjahan's sons in 1657. 2. No codified law of succession. Correct?", options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"], correct: 2, topic: "Medieval History", year: "NDA-2024" },
      { q: "Who issued firman granting Diwani of Bengal, Bihar and Orissa to the English?", options: ["A) Ahmad Shah", "B) Bahadur Shah", "C) Farrukh Siyar", "D) Shah Alam II"], correct: 3, topic: "Modern History", year: "NDA-2024" },
      { q: "Which act introduced communal electorate in India?", options: ["A) Councils Act, 1861", "B) Councils Act, 1892", "C) Councils Act, 1909", "D) GOI Act, 1935"], correct: 2, topic: "Modern History", year: "NDA-2024" },
      { q: "1. Charter 1813 gave 1 lakh for edu. 2. Wood's 1854 recommended varsities in Cal, Bom, Madras. Correct?", options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither"], correct: 2, topic: "Modern History", year: "NDA-2024" },
      { q: "Who introduced the subsidiary alliance in India?", options: ["A) Cornwallis", "B) Ellenborough", "C) Macaulay", "D) Wellesley"], correct: 3, topic: "Modern History", year: "NDA-2024" },
      { q: "Where was the first peasant movement launched by Mahatma Gandhi?", options: ["A) Bardoli", "B) Dandi", "C) Champaran", "D) Wardha"], correct: 2, topic: "Modern History", year: "NDA-2024" },
      { q: "Founder of Punjab Naujawan Bharat Sabha in 1926?", options: ["A) Lala Lajpat Rai", "B) Sardar Bhagat Singh", "C) Lala Hardyal", "D) Sohan Singh Bhakhna"], correct: 1, topic: "Modern History", year: "NDA-2024" },
      { q: "1. INC formed under Dufferin. 2. 1st Pres WC Banerji. 3. 1st session Calcutta. 4. Govt officials present. Correct?", options: ["A) 1, 2, 3", "B) 1, 2, 4", "C) 3, 4", "D) All"], correct: 1, topic: "Modern History", year: "NDA-2024" },
      { q: "Which pair is correctly matched? (Curzon: Partition of Bengal)", options: ["A) Cornwallis: Subsidiary", "B) Dalhousie: Permanent Settlement", "C) Lytton: Doctrine of Lapse", "D) Curzon: Partition of Bengal"], correct: 3, topic: "Modern History", year: "NDA-2024" },
      { q: "Match 1857: A. Lucknow, B. Kanpur, C. Bihar, D. Rohilkhand -> 1. Maulavi, 2. Kunwar, 3. Nana, 4. Hazrat Mahal", options: ["A) 2, 3, 4, 1", "B) 4, 1, 2, 3", "C) 4, 3, 2, 1", "D) 2, 1, 4, 3"], correct: 2, topic: "Modern History", year: "NDA-2024" },
      { q: "Disciples of which leader were called Young Bengal?", options: ["A) Keshab Chandra Sen", "B) Henry Derozio", "C) Surendra Nath Banerji", "D) Madhusudan Datta"], correct: 1, topic: "Modern History", year: "NDA-2024" },
      { q: "Who was instrumental in formation of Congress Socialist Party?", options: ["A) P.C. Joshi", "B) Subhas Chandra Bose", "C) Acharya Narendra Dev", "D) Ram Manohar Lohia"], correct: 2, topic: "Modern History", year: "NDA-2024" },
      { q: "Chronology: 1. Bardoli, 2. Champaran, 3. Rowlatt. Order?", options: ["A) 2-3-1", "B) 3-2-1", "C) 2-1-3", "D) 1-2-3"], correct: 0, topic: "Modern History", year: "NDA-2024" },
      { q: "Which civilization included Sumer, Babylon and Assyria?", options: ["A) Mesopotamia", "B) Sumerian", "C) Armenia", "D) Persian"], correct: 0, topic: "World History", year: "NDA-2024" },
      { q: "First civilization with selection of govt employees on education & competitive exams?", options: ["A) Egypt", "B) Chinese", "C) Iranian", "D) Arab"], correct: 1, topic: "World History", year: "NDA-2024" },
      { q: "Renaissance movement was first started in?", options: ["A) England", "B) Turkey", "C) Italy", "D) France"], correct: 2, topic: "World History", year: "NDA-2024" },
      { q: "Poet of the Renaissance of Italy?", options: ["A) Homer", "B) Rosetti", "C) Dante", "D) Virgil"], correct: 2, topic: "World History", year: "NDA-2024" },
      { q: "Which city is nearest to tropic of cancer?", options: ["A) Patna", "B) Ranchi", "C) Rourkela", "D) Varanasi"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Match Rocks: A. Igneous, B. Metamorphic, C. Sedimentary -> 1. Basalt/Granite, 2. Limestone, 3. Marble", options: ["A) 1, 2, 3", "B) 1, 3, 2", "C) 2, 3, 1", "D) 3, 1, 2"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Tropical evergreen forests in India found in:", options: ["A) Western Ghats", "B) Eastern Ghats", "C) Western Himalaya", "D) Central Himalaya"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Match Location/Industry: A. Moradabad, B. Mathura, C. Salem, D. Coimbatore -> Brass, Oil, Steel, Cotton", options: ["A) 1, 6, 4, 3", "B) 4, 3, 2, 1", "C) 5, 6, 4, 1", "D) 4, 3, 1, 2"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Match Atomic Plant: A. Kalpakkam, B. Narora, C. Rawatbhata, D. Tarapur", options: ["A) TN, UP, Raj, MH", "B) Kar, MP, MH, Raj", "C) UP, TN, MH, Raj", "D) MH, Raj, TN, UP"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Match Town/Plant: A. Namrup, B. Vishakhapatnam, C. Perambur, D. Renukoot", options: ["A) Fert, Steel, Coach, Alum", "B) Alum, Fert, Coach, Steel", "C) Coach, Steel, Fert, Alum", "D) Steel, Alum, Coach, Fert"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Which town is known for aluminum industry?", options: ["A) Coimbatore", "B) Koraput", "C) Ranchi", "D) Rourkela"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "At which towns do NH 6 and 7 cross each other?", options: ["A) Bhopal", "B) Gwalior", "C) Jhansi", "D) Nagpur"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "Descending population (2001): AP, Kar, TN", options: ["A) AP - Kar - TN", "B) AP - TN - Kar", "C) Kar - TN - AP", "D) TN - AP - Kar"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Which pair is not correctly matched? Town/River", options: ["A) Jaipur / Narmada", "B) Surat / Tapi", "C) Vijaywada / Krishna", "D) Vishakhapatnam / Godavari"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Largest planet among given: Earth, Venus, Mars, Mercury", options: ["A) Earth", "B) Venus", "C) Mars", "D) Mercury"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Match Ports: Mumbai, Visakha, Chennai, Kochi", options: ["A) Biggest, Land-locked, Oldest, Queen of Arabian", "B) Queen, Biggest, Oldest, Land-locked", "C) Oldest, Land-locked, Queen, Biggest", "D) Biggest, Oldest, Queen, Land-locked"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Which is a crater lake in India?", options: ["A) Lonar Lake", "B) Sambhar Lake", "C) Chilika Lake", "D) Vembanad Lake"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Fine-grained bed of ephemeral lake in desert is known as", options: ["A) Playa", "B) Oasis", "C) Drumlin", "D) Natural levee"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Factor NOT affecting distribution of groundwater:", options: ["A) Amount of precipitation", "B) Rate of evaporation", "C) Infiltration ability", "D) Distance from the sea"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "At what temperature is density of water maximum?", options: ["A) 1°C", "B) 2°C", "C) 3°C", "D) 4°C"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Who gave first evidence of big-bang theory?", options: ["A) Edwin Hubble", "B) Albert Einstein", "C) S Chandrasekhar", "D) Stephen Hawking"], correct: 0, topic: "Physics/Astronomy", year: "NDA-2024" },
      { q: "Bar is a unit of", options: ["A) Force", "B) Energy", "C) Pressure", "D) Frequency"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "Assertion: Pressure cooker food cooked above boiling point. Reason: Boiling point increases as pressure increases.", options: ["A) Both true, R explains A", "B) Both true, R not correct", "C) A true, R false", "D) A false, R true"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Phenomenon of mirage is due to:", options: ["A) Polarisation", "B) Dispersion", "C) Diffraction", "D) Total internal reflection"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Earthquake (shock) waves are:", options: ["A) Infrasonic", "B) Ultrasonic", "C) Seismic", "D) Infrared"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "Image by concave mirror is same size, real, inverted when object at:", options: ["A) Infinity", "B) Between P and F", "C) At F", "D) At C"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Power of lens of focal length 1 cm is", options: ["A) 1 D", "B) 10 D", "C) 100 D", "D) 0.01 D"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "In microscope, most suitable distance for viewing image is at", options: ["A) Near point", "B) Focus", "C) Infinity", "D) Less than focal length"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Object lens of refracting telescope is a", options: ["A) Concave", "B) Convex", "C) Meniscus", "D) Plano-convex"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "Which is used in a magnifying glass?", options: ["A) Convex lens", "B) Concave lens", "C) Convex mirror", "D) Concave mirror"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Ray parallel to principal axis of convex lens after refraction:", options: ["A) Passes through second principal focus", "B) Centre of curvature", "C) Pole", "D) Remains parallel"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "CM of 1kg at origin, 2kg at (6,9):", options: ["A) (6,4)", "B) (4,6)", "C) (4,4)", "D) (6,6)"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "Moment of inertia of m at 5 units and 2m at 2 units from origin:", options: ["A) 22 m", "B) 33 m", "C) 9 m", "D) 29 m"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "Cold steel spoon in hot milk, heat transferred by:", options: ["A) Convection", "B) Radiation", "C) Conduction", "D) All"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "Calorimeter vessel made of metallic materials because", options: ["A) They take up heat quickly (Good conductors)", "B) They are hard", "C) They are not good conductor of heat", "D) All"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Latent heat is heat needed to", options: ["A) Vaporize into steam/vice versa", "B) Change temp", "C) Change phase without temp change", "D) Convert ice to steam"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Temp of sun measured by", options: ["A) Gas thermometer", "B) Platinum resistance", "C) Pyrometer", "D) Vapor pressure"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "Ideal gas dW=0, dQ<0. Then:", options: ["A) Temp decrease", "B) Volume increase", "C) Pressure constant", "D) Temp increase"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Angular momentum M / linear momentum p dimension is:", options: ["A) [L²]", "B) [L⁰]", "C) [L¹]", "D) [L³]"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "Potential energy of spring vs elongation graph is:", options: ["A) Straight line", "B) Ellipse", "C) Line not thru centre", "D) Parabola"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Work W=at²+bt+c. Power at t=0?", options: ["A) 2a", "B) 2a+b", "C) 2a+b+c", "D) b"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Remains constant in ideal step-down transformer:", options: ["A) Current", "B) Voltage", "C) Power", "D) All"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "Rutherford alpha scattering, NOT derived:", options: ["A) Most space empty", "B) Radius 10⁵ times nucleus", "C) Electrons in circular orbits", "D) Mass in nucleus"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "Solar spectrum is example of", options: ["A) Line emission", "B) Continuous emission", "C) Band absorption", "D) Line absorption"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Five cells 2V in parallel, output voltage:", options: ["A) 10 V", "B) 2.5 V", "C) 5 V", "D) 2 V"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Metallic wire carrying current remains:", options: ["A) Positively charged", "B) Negatively charged", "C) Neutral", "D) Can't say"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "If length of conductor increased, slope of V-I curve (where I is y-axis):", options: ["A) Increases", "B) Decreases", "C) Remains same", "D) Can't say"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "Force between two charges does NOT depend upon:", options: ["A) Magnitude", "B) Distance", "C) Medium", "D) Mass / None of these"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Positive charge generated on body by:", options: ["A) Adding proton", "B) Removing electron", "C) Adding electron", "D) Adding proton or removing electron"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "Most of substances show which magnetic property?", options: ["A) Diamagnetism", "B) Paramagnetism", "C) Ferromagnetism", "D) None of these"], correct: 0, topic: "Physics", year: "NDA-2024" },
];

// ── QUESTION BANK 4 ─────────────────────────────────────────────────────────
const QUESTION_BANK_4 = [
  { q: "He disdained to notice the insult.", options: ["A) Was very proud", "B) Refused", "C) Was unhappy", "D) Was too reluctant"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Why did you make that flippant remark?", options: ["A) Highly critical", "B) Not showing deserved respect", "C) Casual", "D) Indifferent"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The weavers have to do monotonous work.", options: ["A) Autonomous", "B) Irksome", "C) Exhausting", "D) Repetitive"], correct: 3, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The deputy inspector General make a perfunctory inspection of the police station.", options: ["A) Thorough and complete", "B) Superficial", "C) Done as a routine but without interest", "D) Intensive"], correct: 2, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "He is just laying up a lot of trouble for himself.", options: ["A) Clearing", "B) Accumulating", "C) Accepting", "D) Removing"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "She deftly masked her feelings.", options: ["A) Hid", "B) Flaunted", "C) Oblique", "D) Obscured"], correct: 0, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "They describe the act as a blatant betrayal of faith.", options: ["A) Loyal", "B) Faithfulness", "C) Treachery", "D) Honesty"], correct: 2, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The portal will help victims and complainants to anonymously report cyber-crime.", options: ["A) Incognito", "B) Directly", "C) Unfailingly", "D) In situ"], correct: 0, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "His salubrious words calmed the students.", options: ["A) Provoking", "B) Pleasant", "C) Ridiculous", "D) Thanking"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Don't condone such acts which lead to unrest in the country.", options: ["A) Regard", "B) Punish", "C) Aware of", "D) Over look"], correct: 3, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The speaker was unable to pacify the crowd. (Antonym)", options: ["A) Excite", "B) Antagonize", "C) Threaten", "D) Challenge"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "Servitude is not helpful for mental growth. (Antonym)", options: ["A) Disservice", "B) Retirement", "C) Freedom", "D) Termination"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "His attitude to poor people is deplorable. (Antonym)", options: ["A) Commendable", "B) Miserable", "C) Equitable", "D) Desirable"], correct: 0, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "He has an aversion to milk. (Antonym)", options: ["A) Dear", "B) Loving", "C) Liking", "D) Pet"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "Wars leave behind a large number of emaciated soldiers... (Antonym)", options: ["A) Hefty", "B) Thin", "C) Disillusioned", "D) Determined"], correct: 0, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "The writer's erudition in science is revealed in every page... (Antonym)", options: ["A) Unenlightened", "B) Ignorance", "C) Intelligence", "D) Hollowness"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "It was a mystery as to where the young girl had acquired such a naïve belief. (Antonym)", options: ["A) Credulous", "B) Childlike", "C) Wise", "D) Innocent"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "I would beg of all friends not to rush to Birla house nor try to dissuade me... (Antonym)", options: ["A) Certain", "B) Composed", "C) Careless", "D) Heedless"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "There prevailed a woebegone feeling in the room. (Antonym)", options: ["A) Sad", "B) Cheerful", "C) Sleepy", "D) Thoughtful"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "It appears that the whole group is mutinous. (Antonym)", options: ["A) Arrogant", "B) Lucky", "C) Obedient", "D) Sincere"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "Idiom: Shooting fish in a barrel", options: ["A) To do random acts of stupidity", "B) To behave in a cruel manner", "C) Ridiculously easy", "D) To escape through a narrow opening"], correct: 2, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: Chink in one's armour", options: ["A) A spotless shield tells that the person has not fought", "B) A small crack if not repaired will break the shield", "C) An area of vulnerability", "D) One's primary defence system"], correct: 2, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: Rule of thumb", options: ["A) A rough unit of measure", "B) A broadly accurate guide based on practice", "C) To force someone to work", "D) To use your power"], correct: 1, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: To jump ship", options: ["A) Climbing the career ladders", "B) To jump to grab an opportunity", "C) To leave an organization", "D) To renounce great wealth"], correct: 2, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: All bark and no bite", options: ["A) Children should only be scolded", "B) To be full of big talk but lacking action", "C) The person who appears most scary will help you", "D) A person who talks a lot will never harm you"], correct: 1, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: Curiosity killed the cat", options: ["A) Constantly asking questions is avoided", "B) Everybody has a fatal weakness", "C) Being inquisitive about other people's affairs may get you into trouble", "D) Everyone feels like killing a nagging person"], correct: 2, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: Cock and bull story", options: ["A) To get extremely confused", "B) To secretly wish bad", "C) To refuse request politely", "D) To make false and absurd stories"], correct: 3, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: To come hell or high water", options: ["A) To easily lose motivation", "B) Whatever difficulties may occur", "C) To accomplish a very difficult task", "D) Wanting revenge very badly"], correct: 1, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: Flea market", options: ["A) Market for semiprecious stones", "B) Market where stolen goods are sold", "C) A street market selling secondhand goods", "D) Small but crowded place"], correct: 2, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Idiom: Whole nine yards", options: ["A) Long clothing", "B) Till last minute", "C) Counting length", "D) Everything"], correct: 3, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Spot the Error: As soon as we went for an afternoon siesta, my pet (a)/ rabbit Tia digged a huge hole right (b)/ in the middle of the lawn (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 1, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: Every Saturday, your mother (a)/ prepares a pudding (b)/ isn't she? (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: Although this is a narrowest (a)/ street, many large trucks (b)/ can enter it (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 0, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: The small café (a)/ at the end of the (b)/ road is her. (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: I looked him at the (a)/ eyes end told (b)/ him all I knew (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 0, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: The big ship sank (a)/ and every one (b)/ abroad drowned (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: It is difficult to (a)/ make out that they are (b)/ twins because they do no resemble to each other (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: Everyone are very (a)/ well equipped with (b)/ his own weapons (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 0, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: I can swim (a)/ very fast when (b)/ I was only five (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 0, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: The letter was (a)/ posting yesterday by (b)/ my mother (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 1, topic: "English - Errors", year: "NDA-2024" },
      { q: "Reordering: A: She was a tall woman and carried a large purse. B: Suddenly boy ran up behind her and tried to snatch. C: It was 11 O'clock at night... D: It had a long strap...", options: ["A) CADB", "B) DCBA", "C) ACDB", "D) DBCA"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reordering: A: Security cameras captured... B: Commuters in Virginia got a shock... C: However, it eventually backed out... D: Nobody knows how it made into the station.", options: ["A) DCBA", "B) BADC", "C) BDCA", "D) ADCB"], correct: 1, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reordering: A: It is because nowadays... B: But this pastime is getting out of favour. C: It is really a thrilling exercise. D: Flying kites is my favourite pastime.", options: ["A) DCBA", "B) CDAB", "C) DBAC", "D) BCDA"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reordering: A: If we drove 10 km... B: Aditya and I were returning... C: We had reached a point... D: We were driving along National Highway.", options: ["A) CDBA", "B) BDAC", "C) BDCA", "D) ACBD"], correct: 2, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reordering: A: They appeared to be posing for selfies. B: An expeditioner had left it sitting... C: In Antarctica, two penguins found... D: The penguins curiously stared down...", options: ["A) CBDA", "B) CADB", "C) DACB", "D) BCDA"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reordering: A: Mr. Adams was very proud... B: The vault was a small one... C: It fastened three solid steel bolts... D: The Elmore Bank had just put in a new safe.", options: ["A) BCAD", "B) ADBC", "C) ABCD", "D) DBCA"], correct: 3, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reordering: A: I caught a snake once. B: That well is full of snakes. C: I caught it by its tail... D: Whenever we catch one...", options: ["A) BCAD", "B) CBDA", "C) ACBD", "D) BDAC"], correct: 3, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reordering: A: There were some mangoes lying beside him. B: She looked at the mangoes longingly. C: Romi was growing fast... D: Just as he was about to eat one, Kamla came along.", options: ["A) ABCD", "B) BCAD", "C) CBDA", "D) CADB"], correct: 3, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reordering: A: I learnt to push Lily's wheel chair. B: I stopped the chair in front of the pond... C: All of a sudden, the wheel-chair shook violently. D: One afternoon, I wheeled her to the park.", options: ["A) DACB", "B) DBAC", "C) ABCD", "D) ADBC"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Reordering: A: It was tossed high on the waves. B: A violent storm rocked the sea. C: The helpless people aboard plunged into the sea. D: Fierce winds struck a sailing ship.", options: ["A) DCBA", "B) DABC", "C) DBAC", "D) BDCA"], correct: 2, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Which one of the following vitamins helps in clotting of blood?", options: ["A) Vitamin-A", "B) Vitamin-B6", "C) Vitamin-D", "D) Vitamin-K"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "Which one of the following glands in the human body stores iodine?", options: ["A) Parathyroid", "B) Thyroid", "C) Pituitary", "D) Adrenal"], correct: 1, topic: "Biology", year: "NDA-2024" },
      { q: "Which one of the following diseases are preventable by vaccine? 1. Tetanus 2. Polio 3. Leprosy 4. Pertussis", options: ["A) 1 and 3", "B) 2 and 4", "C) 1, 2 and 4", "D) All of these"], correct: 2, topic: "Biology", year: "NDA-2024" },
      { q: "In the context of ecology and environment, what does the Red Data Book pertain to?", options: ["A) Details of harmful levels of various pollutants", "B) A complete list of all endangered plants and animals", "C) A description of the consequences of nuclear holocaust", "D) Description of genetically modified plants"], correct: 1, topic: "Biology / Environment", year: "NDA-2024" },
      { q: "Which of the following is not a bird?", options: ["A) Bat", "B) Emu", "C) Kiwi", "D) Ostrich"], correct: 0, topic: "Biology", year: "NDA-2024" },
      { q: "Match Scientist to Work: A. Banting, B. Lister, C. Pasteur, D. Jenner -> 1. Small pox, 2. Germ theory, 3. Antiseptic, 4. Insulin", options: ["A) 4, 3, 2, 1", "B) 4, 2, 1, 3", "C) 3, 4, 2, 1", "D) 1, 4, 3, 2"], correct: 0, topic: "Biology", year: "NDA-2024" },
      { q: "Which organisms reside in the roots of pulse plants to do nitrogen fixation?", options: ["A) Bacteria", "B) Fungi", "C) Protozoa", "D) Virus"], correct: 0, topic: "Biology", year: "NDA-2024" },
      { q: "Persons working in textile factories (carpet weavers) are exposed to which occupational disease?", options: ["A) Asbestosis", "B) Asthma and tuberculosis", "C) Silicosis", "D) Siderosis"], correct: 1, topic: "Biology / Health", year: "NDA-2024" },
      { q: "Dim-vision in the evening and night results from the deficiency of:", options: ["A) Vitamin-A", "B) Vitamin-E", "C) Vitamin-B12", "D) Vitamin-C"], correct: 0, topic: "Biology", year: "NDA-2024" },
      { q: "Which of the following nutrients is not a structural component of the plant?", options: ["A) Nitrogen", "B) Calcium", "C) Phosphorus", "D) Potassium"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "What is Jeweller's rouge?", options: ["A) Ferric oxide", "B) Ferrous oxide", "C) Ferrous carbonate", "D) Ferric carbonate"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Misch metal is widely used in the manufacture of:", options: ["A) Material of car brake", "B) Smoke detectors", "C) Cigarette lighters", "D) Emergency lights"], correct: 2, topic: "Chemistry", year: "NDA-2024" },
      { q: "What is the pH value of pure water?", options: ["A) 1", "B) 6", "C) 7", "D) 10"], correct: 2, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which one of the following is an element?", options: ["A) Topaz", "B) Diamond", "C) Ruby", "D) Sapphire"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which one of the following is used in the manufacture of safety matches?", options: ["A) Red phosphorus", "B) White phosphorus", "C) Phosphate trioxide", "D) Black phosphorus"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which one of the following is correct? Butter is:", options: ["A) A supercooled oil", "B) An emulsion", "C) A molecular solid", "D) None of these"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which one of the following is the softest?", options: ["A) Sodium", "B) Aluminum", "C) Iron", "D) Copper"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which one of the following properties changes with valency?", options: ["A) Atomic weight", "B) Equivalent weight", "C) Molecular weight", "D) Density"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which of the following has maximum density?", options: ["A) Chloroform", "B) Water", "C) Benzene", "D) Ice"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which one of the following is used in the preparation of antiseptic solution?", options: ["A) Potassium nitrate", "B) Iodine", "C) Iodine chloride", "D) Potassium chloride"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which one of the following is not a chemical change?", options: ["A) Burning of coal in air", "B) Fermentation of sugar cane juice", "C) Crystallization of table salt from sea water", "D) Cracking of petroleum"], correct: 2, topic: "Chemistry", year: "NDA-2024" },
      { q: "Statement I: Addition of water to aqueous HCl decreases pH. Statement II: Addition of water suppresses ionization of HCl.", options: ["A) Both true, II is correct explanation", "B) Both true, II is not correct explanation", "C) I is true, II is false", "D) Both I and II are false"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which is the secondary source of light in a fluorescent lamp?", options: ["A) Neon gas", "B) Argon gas", "C) Mercury gas", "D) Fluorescent coating"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "Setting of plaster of Paris is:", options: ["A) Dehydration", "B) Oxidation with atmosphere oxygen", "C) Hydration leading to another hydrate", "D) Combination with atmosphere CO2"], correct: 2, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which one is heavy water used in nuclear reactor?", options: ["A) Water having molecular weight 18u", "B) Water having molecular weight 20u", "C) Water at 4°C but having molecular weight 19u", "D) Water below the ice in a frozen sea"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "The rusting of iron nail:", options: ["A) Decreases its weight", "B) Increases its weight", "C) Does not affect but iron is oxidized", "D) Does not affect weight but iron is reduced"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Match King to Region: A. Shashanka, B. Kharavela, C. Simuka, D. Bhaskara Varman -> 1. Assam, 2. Maharashtra, 3. Orissa, 4. Bengal", options: ["A) 4, 2, 3, 1", "B) 1, 3, 2, 4", "C) 4, 3, 2, 1", "D) 1, 2, 3, 4"], correct: 2, topic: "History", year: "NDA-2024" },
      { q: "In ancient India, the 'Yaudheyas' were:", options: ["A) A sect of the Buddhism", "B) A sect of the Jainism", "C) A republican tribe", "D) Vassals of the Cholas"], correct: 2, topic: "History", year: "NDA-2024" },
      { q: "The 'Dashakumarcharita' (Tales of Ten Princes) was composed by:", options: ["A) Bhatti", "B) Banabhatta", "C) Bhasa", "D) Dandin"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Which statements about the Hasting Plan of 1772 is/are correct? 1. Each district had a civil and criminal Court. 2. Judges helped by native assessors.", options: ["A) 1 and 2", "B) 3 and 4", "C) 2 and 4", "D) 2 only"], correct: 0, topic: "History", year: "NDA-2024" },
      { q: "Which statements about formation of INC are true? 1. Formed under Motilal Nehru. 2. Safety Valve theory from Wedderburn's bio of Hume. 3. Pres from same region. 4. W.C. Banerjee was first Pres.", options: ["A) 1, 2 and 4", "B) 2 and 3", "C) 2 and 4 only", "D) 1 and 3"], correct: 2, topic: "History", year: "NDA-2024" },
      { q: "Statements about Jyotirao Phule's Satyashodhak Samaj: 1. Set up in 1873. 2. Phule argued Brahmins were progeny of 'alien' Aryans. 3. Focus on Kunbi peasantry led to privileging Maratha identity.", options: ["A) 1 and 2 only", "B) 2 only", "C) 1 and 3 only", "D) 1, 2 and 3"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Statements about Maulvi Ahmadullah Shah: 1. Known as Danka Shah. 2. Fought Battle of Chinhat. 3. Killed by Henry Lawrence.", options: ["A) 1 only", "B) 1 and 3", "C) 2 and 3", "D) 1 and 2"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Who is the author of the autobiography Amar Katha (1913)?", options: ["A) Satyajit Ray", "B) Rassundari Devi", "C) Ganesh Chandra Ghosh", "D) Binodini Dasi"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Name the French revolutionary who wrote Declaration of the Rights of Women and Female citizen.", options: ["A) Olympe de Gouges", "B) Nancy Ruhling", "C) Maximilien Robespierre", "D) Mary Wollstonecraft"], correct: 0, topic: "World History", year: "NDA-2024" },
      { q: "Hind Swaraj: 1. Formulates conception of part life for individual and society. 2. Outcome of Gandhi's prolonged struggle against colonial raj.", options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"], correct: 2, topic: "History", year: "NDA-2024" },
      { q: "Which archaeologist first identified similarities between pre-Harappan and mature Harappan culture?", options: ["A) Amalananda Ghosh", "B) Rakhaldas Banerji", "C) Daya Ram Sahni", "D) Sir John Marshall"], correct: 0, topic: "History", year: "NDA-2024" },
      { q: "Vijayanagara Empire: 1. Kings ruled on behalf of God Virupaksha. 2. Used title 'Hindu Suratrana'. 3. Orders signed in Kannada, Sanskrit, Tamil. 4. Royal Portrait in temples.", options: ["A) 4 only", "B) 1 and 2 only", "C) 1, 2 and 3", "D) 1, 2 and 4"], correct: 1, topic: "History", year: "NDA-2024" },
      { q: "Iqta in medieval India meant:", options: ["A) Land to religious personnel", "B) Land revenue from territories assigned to army officers", "C) Charity for education", "D) Right of the Zamindar"], correct: 1, topic: "History", year: "NDA-2024" },
      { q: "Which book was not illustrated with paintings in Akbar's court?", options: ["A) Hamzanama", "B) Razmnama", "C) Baburnama", "D) Tarikh-i-Alfi"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Which kingdom did the temple of Hazara Rama belong to?", options: ["A) Avadh", "B) Travancore", "C) Vijayanagara", "D) Ahom"], correct: 2, topic: "History", year: "NDA-2024" },
      { q: "The Agrahara in early India was:", options: ["A) Village/land granted to Brahmins", "B) Garland of flowers", "C) Land grant to officers", "D) Land settled by Vaishya farmers"], correct: 0, topic: "History", year: "NDA-2024" },
      { q: "The Lilavati of Bhaskara is a standard text on:", options: ["A) Mathematics", "B) Surgery", "C) Poetics", "D) Linguistics"], correct: 0, topic: "History", year: "NDA-2024" },
      { q: "The followers of Gorakhnath were called:", options: ["A) Jogis", "B) Nath-Panthis", "C) Tantriks", "D) Sanyasis"], correct: 1, topic: "History", year: "NDA-2024" },
      { q: "Match Power Plant to State: A. Satpura, B. Dhuvaran, C. Tanakpur, D. Dabhol", options: ["A) 4, 3, 2, 1", "B) 1, 3, 2, 4", "C) 1, 2, 3, 4", "D) 4, 2, 3, 1"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "The power to legislate on all matters relating to elections to Panchayats lies with:", options: ["A) Parliament of India", "B) State Legislatures", "C) State Election Commission", "D) Election Commission of India"], correct: 1, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Which Article of the Constitution protects against double jeopardy?", options: ["A) Article 20", "B) Article 21", "C) Article 22", "D) Article 23"], correct: 0, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Under which Article is the annual financial statement laid before Parliament?", options: ["A) Article 110", "B) Article 111", "C) Article 112", "D) Article 113"], correct: 2, topic: "Indian Polity", year: "NDA-2024" },
      { q: "The total number of members in the Union Council of Ministers shall not exceed:", options: ["A) 10% of Parliament", "B) 15% of Parliament", "C) 10% of Lok Sabha", "D) 15% of Lok Sabha"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Which provision states the President shall not be answerable to any Court for official duties?", options: ["A) Article 53", "B) Article 74", "C) Article 361", "D) Article 363"], correct: 2, topic: "Indian Polity", year: "NDA-2024" },
      { q: "What is the term of a member of the Rajya Sabha?", options: ["A) 3 years", "B) 4 years", "C) 5 years", "D) 6 years"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Who has the power to regulate the right of citizenship in India?", options: ["A) Union Cabinet", "B) Parliament", "C) Supreme Court", "D) Law Commission"], correct: 1, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Which schedule contains the three lists dividing powers between Union and States?", options: ["A) Fifth", "B) Sixth", "C) Seventh", "D) Eighth"], correct: 2, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Who was the Chairman of the Provincial Constitution Committee of the Constituent Assembly?", options: ["A) Dr BR Ambedkar", "B) Pt Jawaharlal Nehru", "C) Dr Rajendra Prasad", "D) Sardar Patel"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "As per the Constitution, what is the limit prescribed for the number of members in a State Legislative Assembly?", options: ["A) 350", "B) 400", "C) 450", "D) 500"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "The process whereby certain minerals absorb water, expand and change is called:", options: ["A) Hydration", "B) Oxidation", "C) Hydrolysis", "D) Carbonation"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Which one of the following is the longest Latitude?", options: ["A) 90 degree", "B) 23.5 degree", "C) 0 degree", "D) 66.5 degree"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "Mahanavami Dibba: 1. Giant box of sweets. 2. Massive platform with relief carvings. Correct?", options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"], correct: 1, topic: "History", year: "NDA-2024" },
      { q: "Basket-of-eggs topography is related to:", options: ["A) Drumlins", "B) Eskers", "C) Cirques", "D) Moraines"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Which one of the following planets has the highest density?", options: ["A) Mercury", "B) Venus", "C) Jupiter", "D) Earth"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "Point of origin of Earthquake Wave is known as:", options: ["A) Epicenter", "B) Focus", "C) Photosphere", "D) Seismic Zone"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "The maximum depth of Lithosphere is found in the:", options: ["A) Pacific Ocean", "B) Siberian Plain", "C) Patagonian Desert", "D) Himalayan Mountains"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "Large body of magmatic material cooling deep in Earth's crust forming large domes is:", options: ["A) Batholiths", "B) Laccoliths", "C) Lopoliths", "D) Phacoliths"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Which one of the following is not a form of condensation?", options: ["A) Dew", "B) Fog", "C) Frost", "D) Sleet"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "Which one of the following is a form of rain bearing clouds?", options: ["A) Cumulus", "B) Stratus", "C) Nimbus", "D) Cirrus"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "In which country is intensive subsistence agriculture NOT predominantly practiced?", options: ["A) India", "B) Japan", "C) Canada", "D) Indonesia"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "Natural vegetation covering maximum geographical area in India is:", options: ["A) Tropical deciduous forest", "B) Tropical thorn forest", "C) Montane forest", "D) Tropical evergreen forest"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "River Beas joins the river:", options: ["A) Indus", "B) Satluj", "C) Chenab", "D) Ravi"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Wildlife Sanctuaries (South to North order): Shikari Devi, Bhadra, Similipal, Pachmarhi", options: ["A) 1-2-3-4", "B) 2-4-3-1", "C) 2-3-4-1", "D) 3-1-2-4"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "Match Rivers & Towns: A. Bhagirathi, B. Alaknanda, C. Nayar, D. Ganga -> Towns: Lansdowne, Narendra Nagar, Uttarkashi, Pauri", options: ["A) 3, 1, 4, 2", "B) 3, 4, 1, 2", "C) 2, 4, 1, 3", "D) 2, 1, 4, 3"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "'Majuli', the river island, is located in which river?", options: ["A) Jamuna", "B) Padma", "C) Ganga", "D) Brahmaputra"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "Which Indian State recorded negative growth of population as per Census 2011?", options: ["A) Manipur", "B) Mizoram", "C) Tripura", "D) Nagaland"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "Match Port & Location: A. Kolkata, B. Mormugao, C. Visakhapatnam, D. Paradip", options: ["A) 3, 1, 4, 2", "B) 3, 4, 1, 2", "C) 2, 4, 1, 3", "D) 2, 1, 4, 3"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Which crop was introduced by Portuguese in India?", options: ["A) Opium", "B) Coffee", "C) Betel leaf", "D) Chili"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Which one of the following is NOT a west flowing river?", options: ["A) Periyar", "B) Bharatpuzha", "C) Pamba", "D) Tamraparni"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "River Sarda before entering the Plains is known as:", options: ["A) Saraswati", "B) Bhagirathi", "C) Kali", "D) Pindar"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "Correct sequence of proved coal reserves in decreasing order:", options: ["A) Jharkhand, Chhattisgarh, Odisha, WB", "B) Jharkhand, Odisha, Chhattisgarh, WB", "C) Odisha, WB, Jharkhand, Chhattisgarh", "D) Odisha, Chhattisgarh, WB, Jharkhand"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Kamarajar Port is situated along the coast of which Indian State?", options: ["A) Andhra Pradesh", "B) Odisha", "C) Tamil Nadu", "D) Karnataka"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "Smallest Union Territory by geographical area:", options: ["A) Daman and Diu", "B) Chandigarh", "C) Dadra and Nagar Haveli", "D) Lakshadweep"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "Island name changes: 1. Ross = Shaheed 2. Neil = Netaji 3. Havelock = Swaraj. Correct?", options: ["A) 1, 2 and 3", "B) 2 and 3 only", "C) 1 and 2 only", "D) 3 only"], correct: 3, topic: "Current Affairs", year: "NDA-2024" },
      { q: "A concave mirror of focal length f produces an image n times the size of object. If image is real, distance of object is:", options: ["A) (n-1)f", "B) (n+1)f", "C) (n+1/n)f", "D) (n-1/n)f"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "A convergent lens will become less convergent in:", options: ["A) oil", "B) water", "C) both oil and water", "D) none of these"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "Branch of optics dealing with formation of images using straight-line propagation:", options: ["A) geometrical optics", "B) physical optics", "C) corpuscular optics", "D) quantum optics"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "When light travels from one medium to another, what does not change?", options: ["A) frequency", "B) refractive index", "C) velocity", "D) wavelength"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Two lenses -15 D and +5 D in contact. Focal length of equivalent lens:", options: ["A) -10 cm", "B) -20 cm", "C) +10 cm", "D) None"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Refractive index water=4/3, glass=5/3. Critical angle from glass to water is:", options: ["A) sin⁻¹(4/5)", "B) sin⁻¹(5/6)", "C) sin⁻¹(1/2)", "D) sin⁻¹(2/1)"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Which electromagnetic wave has highest wavelength?", options: ["A) X-ray", "B) ultraviolet rays", "C) infrared rays", "D) microwaves"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Who first demonstrated the existence of electromagnetic waves?", options: ["A) Hertz", "B) Maxwell", "C) Ampere", "D) Faraday"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Choose the wrong statement:", options: ["A) EM waves are transverse", "B) EM waves travel with speed of light in free space", "C) EM waves are produced by accelerating charges", "D) EM waves travel with same speed in all media"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Transformer 8:1 turn ratio, 120 V primary. Secondary voltage:", options: ["A) 15 V", "B) 120 V", "C) 180 V", "D) 960 V"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "An acceptor circuit is:", options: ["A) series resonant circuit", "B) parallel resonant circuit", "C) LCR circuit", "D) None of these"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "The average power dissipation in pure inductance or capacitance is:", options: ["A) 1/2 LI²", "B) 3/2 CV²", "C) either (a) or (b)", "D) zero"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Neutral point in magnetic field of horizontal bar magnet is where field due to magnet is:", options: ["A) zero", "B) more than earth's", "C) less than earth's", "D) equal to that of earth"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Which has higher magnetic susceptibility?", options: ["A) diamagnetic", "B) paramagnetic", "C) ferromagnetic", "D) None of these"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "Which is not a unit of magnetic induction?", options: ["A) gauss", "B) tesla", "C) weber", "D) weber/metre²"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "The number of electrons that constitute 1 A of current is:", options: ["A) 6.25 x 10^16", "B) 6.25 x 10^17", "C) 6.25 x 10^18", "D) 6.25 x 10^19"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "A 3-ohm wire is cut into three pieces to form a triangle. Equivalent resistance between corners:", options: ["A) 2/3 Ω", "B) 3/2 Ω", "C) 1/2 Ω", "D) 1/3 Ω"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "A 5A fuse wire withstands max 1W. Resistance is:", options: ["A) 0.2 Ω", "B) 5 Ω", "C) 0.4 Ω", "D) 0.04 Ω"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "In which form is energy stored in a capacitor?", options: ["A) Charge", "B) Potential", "C) Capacitance", "D) Electric field"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Semiconductors of both p-type and n-type are produced by:", options: ["A) ionic solids", "B) covalent solids", "C) metallic solids", "D) molecular solids"], correct: 1, topic: "Physics", year: "NDA-2024" }
];

// ── QUESTION BANK 5 ─────────────────────────────────────────────────────────
const QUESTION_BANK_5 = [
{ q: "He disdained to notice the insult.", options: ["A) Was very proud", "B) Refused", "C) Was unhappy", "D) Was too reluctant"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Why did you make that flippant remark?", options: ["A) Highly critical", "B) Not showing deserved respect", "C) Casual", "D) Indifferent"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The weavers have to do monotonous work.", options: ["A) Autonomous", "B) Irksome", "C) Exhausting", "D) Repetitive"], correct: 3, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The deputy inspector General make a perfunctory inspection of the police station.", options: ["A) Thorough and complete", "B) Superficial", "C) Done as a routine but without interest", "D) Intensive"], correct: 2, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "He is just laying up a lot of trouble for himself.", options: ["A) Clearing", "B) Accumulating", "C) Accepting", "D) Removing"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "She deftly masked her feelings.", options: ["A) Hid", "B) Flaunted", "C) Oblique", "D) Obscured"], correct: 0, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "They describe the act as a blatant betrayal of faith.", options: ["A) Loyal", "B) Faithfulness", "C) Treachery", "D) Honesty"], correct: 2, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The portal will help victims and complainants to anonymously report cyber-crime.", options: ["A) Incognito", "B) Directly", "C) Unfailingly", "D) In situ"], correct: 0, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "His salubrious words calmed the students.", options: ["A) Provoking", "B) Pleasant", "C) Ridiculous", "D) Thanking"], correct: 1, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "Don't condone such acts which lead to unrest in the country.", options: ["A) Regard", "B) Punish", "C) Aware of", "D) Over look"], correct: 3, topic: "English - Synonyms", year: "NDA-2024" },
      { q: "The speaker was unable to pacify the crowd. (Antonym)", options: ["A) Excite", "B) Antagonize", "C) Threaten", "D) Challenge"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "Servitude is not helpful for mental growth. (Antonym)", options: ["A) Disservice", "B) Retirement", "C) Freedom", "D) Termination"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "His attitude to poor people is deplorable. (Antonym)", options: ["A) Commendable", "B) Miserable", "C) Equitable", "D) Desirable"], correct: 0, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "He has an aversion to milk. (Antonym)", options: ["A) Dear", "B) Loving", "C) Liking", "D) Pet"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "Wars leave behind a large number of emaciated soldiers... (Antonym)", options: ["A) Hefty", "B) Thin", "C) Disillusioned", "D) Determined"], correct: 0, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "The writer's erudition in science is revealed in every page... (Antonym)", options: ["A) Unenlightened", "B) Ignorance", "C) Intelligence", "D) Hollowness"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "It was a mystery as to where the young girl had acquired such a naïve belief. (Antonym)", options: ["A) Credulous", "B) Childlike", "C) Wise", "D) Innocent"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "I would beg of all friends not to rush to Birla house nor try to dissuade me or be anxious about me. (Antonym of anxious)", options: ["A) Certain", "B) Composed", "C) Careless", "D) Heedless"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "There prevailed a woebegone feeling in the room. (Antonym)", options: ["A) Sad", "B) Cheerful", "C) Sleepy", "D) Thoughtful"], correct: 1, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "It appears that the whole group is mutinous. (Antonym)", options: ["A) Arrogant", "B) Lucky", "C) Obedient", "D) Sincere"], correct: 2, topic: "English - Antonyms", year: "NDA-2024" },
      { q: "Shooting fish in a barrel", options: ["A) To do random acts of stupidity", "B) To behave in a cruel manner", "C) Ridiculously easy", "D) To escape through a narrow opening"], correct: 2, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Chink in one's armour", options: ["A) A spotless shield tells that the person has not fought", "B) A small crack if not repaired will break the shield", "C) An area of vulnerability", "D) One's primary defence system"], correct: 2, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Rule of thumb", options: ["A) A rough unit of measure", "B) A broadly accurate guide based on practice", "C) To force someone to work", "D) To use your power"], correct: 1, topic: "English - Idioms", year: "NDA-2024" },
      { q: "To jump ship", options: ["A) Climbing the career ladders", "B) To jump to grab an opportunity", "C) To leave an organization", "D) To renounce great wealth"], correct: 2, topic: "English - Idioms", year: "NDA-2024" },
      { q: "All bark and no bite", options: ["A) Children should only be scolded", "B) To be full of big talk but lacking action", "C) The person who appears most scary will help you", "D) A person who talks a lot will never harm you"], correct: 1, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Curiosity killed the cat", options: ["A) Constantly asking questions is avoided", "B) Everybody has a fatal weakness", "C) Being inquisitive about other people's affairs may get you into trouble", "D) Everyone feels like killing a nagging person"], correct: 2, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Cock and bull story", options: ["A) To get extremely confused", "B) To secretly wish bad", "C) To refuse request politely", "D) To make false and absurd stories"], correct: 3, topic: "English - Idioms", year: "NDA-2024" },
      { q: "To come hell or high water", options: ["A) To easily lose motivation", "B) Whatever difficulties may occur", "C) To accomplish a very difficult task", "D) Wanting revenge very badly"], correct: 1, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Flea market", options: ["A) Market for semiprecious stones", "B) Market where stolen goods are sold", "C) A street market selling secondhand goods", "D) Small but crowded place"], correct: 2, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Whole nine yards", options: ["A) Long clothing", "B) Till last minute", "C) Counting length", "D) Everything"], correct: 3, topic: "English - Idioms", year: "NDA-2024" },
      { q: "Spot the Error: As soon as we went for an afternoon siesta, my pet (a)/ rabbit Tia digged a huge hole right (b)/ in the middle of the lawn (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 1, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: Every Saturday, your mother (a)/ prepares a pudding (b)/ isn't she? (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: Although this is a narrowest (a)/ street, many large trucks (b)/ can enter it (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 0, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: The small café (a)/ at the end of the (b)/ road is her. (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: I looked him at the (a)/ eyes end told (b)/ him all I knew (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 0, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: The big ship sank (a)/ and every one (b)/ abroad drowned (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: It is difficult to (a)/ make out that they are (b)/ twins because they do no resemble to each other (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 2, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: Everyone are very (a)/ well equipped with (b)/ his own weapons (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 0, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: I can swim (a)/ very fast when (b)/ I was only five (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 0, topic: "English - Errors", year: "NDA-2024" },
      { q: "Spot the Error: The letter was (a)/ posting yesterday by (b)/ my mother (c)", options: ["A) a", "B) b", "C) c", "D) No error"], correct: 1, topic: "English - Errors", year: "NDA-2024" },
      { q: "Order: A: She was a tall woman... B: Suddenly boy ran up behind... C: It was 11 O'clock at night... D: It had a long strap...", options: ["A) CADB", "B) DCBA", "C) ACDB", "D) DBCA"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Order: A: Security cameras captured... B: Commuters in Virginia got a shock... C: However, it eventually backed out... D: Nobody knows how it made into the station.", options: ["A) DCBA", "B) BADC", "C) BDCA", "D) ADCB"], correct: 1, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Order: A: It is because nowadays... B: But this pastime is getting out of favour. C: It is really a thrilling exercise. D: Flying kites is my favourite pastime.", options: ["A) DCBA", "B) CDAB", "C) DBAC", "D) BCDA"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Order: A: If we drove 10 km... B: Aditya and I were returning... C: We had reached a point... D: We were driving along National Highway.", options: ["A) CDBA", "B) BDAC", "C) BDCA", "D) ACBD"], correct: 2, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Order: A: They appeared to be posing for selfies. B: An expeditioner had left it sitting... C: In Antarctica, two penguins found... D: The penguins curiously stared down...", options: ["A) CBDA", "B) CADB", "C) DACB", "D) BCDA"], correct: 0, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Order: A: Mr. Adams was very proud... B: The vault was a small one... C: It fastened three solid steel bolts... D: The Elmore Bank had just put in a new safe.", options: ["A) BCAD", "B) ADBC", "C) ABCD", "D) DBCA"], correct: 3, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Order: A: I caught a snake once. B: That well is full of snakes. C: I caught it by its tail... D: Whenever we catch one...", options: ["A) BCAD", "B) CBDA", "C) ACBD", "D) BDAC"], correct: 2, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Order: A: There were some mangoes lying beside him. B: She looked at the mangoes longingly. C: Romi was growing fast... D: Just as he was about to eat one, Kamla came along.", options: ["A) ABCD", "B) BCAD", "C) CBDA", "D) CADB"], correct: 3, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Order: A: I learnt to push Lily's wheel chair. B: I stopped the chair in front of the pond... C: All of a sudden, the wheel-chair shook violently. D: One afternoon, I wheeled her to the park.", options: ["A) DACB", "B) DBAC", "C) ABCD", "D) ADBC"], correct: 1, topic: "English - Reordering", year: "NDA-2024" },
      { q: "Order: A: It was tossed high on the waves. B: A violent storm rocked the sea. C: The helpless people aboard plunged into the sea. D: Fierce winds struck a sailing ship.", options: ["A) DCBA", "B) DABC", "C) DBAC", "D) BDCA"], correct: 2, topic: "English - Reordering", year: "NDA-2024" },
      { q: "The important site of formation of glycoproteins and glycolipids is?", options: ["A) Mitochondria", "B) Golgi Apparatus", "C) Plastids", "D) RER"], correct: 1, topic: "Biology", year: "NDA-2024" },
      { q: "Cardiac muscles fibers are:", options: ["A) Striated and involuntary", "B) Striated and voluntary", "C) Non-striated and voluntary", "D) Non-striated and involuntary"], correct: 0, topic: "Biology", year: "NDA-2024" },
      { q: "Match Kingdom with Cell Wall: Monera, Fungi, Plantae, Animalia.", options: ["A) 1-P, 2-Q, 3-S, 4-R", "B) 1-P, 2-S, 3-Q, 4-R", "C) 1-R, 2-Q, 3-S, 4-P", "D) 1-Q, 2-R, 3-P, 4-S"], correct: 2, topic: "Biology", year: "NDA-2024" },
      { q: "Which part of the gynoecium makes fruit?", options: ["A) Stigma", "B) Style", "C) Anther", "D) Ovary"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "Connecting structure of placenta and the fetus is?", options: ["A) Amnion", "B) Umbilical cord", "C) Yolk sac", "D) Chorion"], correct: 1, topic: "Biology", year: "NDA-2024" },
      { q: "Which organelle is called the powerhouse of cell?", options: ["A) Chloroplasts", "B) Mitochondria", "C) Nucleus", "D) Plastids"], correct: 1, topic: "Biology", year: "NDA-2024" },
      { q: "Ciliated epithelium is mainly present in which of the following organs?", options: ["A) Stomach", "B) Bronchioles", "C) Fallopian tube", "D) Both (b) and (c)"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "Which of the following is the primary photosynthetic pigment?", options: ["A) Carotenoids", "B) Xanthophylls", "C) Chromophores", "D) Chlorophyll"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "Which plant hormone is responsible for inhibiting growth and promoting dormancy?", options: ["A) Auxin", "B) Gibberellin", "C) Cytokinin", "D) Abscisic acid"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "Time period of simple pendulum measured inside a stationary lift is T. If the lift starts accelerating upwards with acceleration g/3, the time period is?", options: ["A) T√3", "B) T√3 / r²", "C) T√(3)/2", "D) T/√3"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "In the given figure acceleration of particle at any time will be?", options: ["A) g", "B) g/2", "C) 2g", "D) None of these"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "When a particle is executing SHM of amplitude A, the energy is half kinetic and half potential at what displacement from the mean position?", options: ["A) A/√2", "B) A/√5", "C) A/2", "D) A/√7"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "The first law of thermodynamics is a statement of the conservation of?", options: ["A) Mass", "B) Entropy", "C) Momentum", "D) Energy"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "A wire 50 cm long and 1mm² in cross-section carries a current of 4 A when connected to a 2 V battery. The resistivity of the wire is?", options: ["A) 2x10⁻⁷ Ω m", "B) 5x10⁻⁷ Ω m", "C) 4x10⁻⁶ Ω m", "D) 1x10⁻⁶ Ω m"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Match the wires in Column I with their respective color code: Live, Earth, Neutral.", options: ["A) 1-c, 2-a, 3-b", "B) 1-b, 2-a, 3-c", "C) 1-b, 2-c, 3-a", "D) 1-c, 2-b, 3-a"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "The current in the circuit with a triangle of 30Ω resistors and a 2V battery is?", options: ["A) 1 A", "B) 1/5 A", "C) 1/2 A", "D) 1/10 A"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Which electromagnetic wave has the longest wavelength?", options: ["A) Radio waves", "B) Microwaves", "C) X-rays", "D) Gamma rays"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Density of atmosphere at sea level is 1.5kg/m³. Assume it does not change with altitude. How high would atmosphere extend?", options: ["A) 5.6x10³ m", "B) 6.8x10³ m", "C) 5.5x10⁵ m", "D) Zero"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "A solid object of density 2.5 kg/m³ floats in a fluid with one-third of its volume immersed. What is the density of the fluid?", options: ["A) 6 kg/m³", "B) 7.5 kg/m³", "C) 10 kg/m³", "D) 8.4 kg/m³"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "A ball is thrown horizontally with velocity 15 m/s from a 30m tall building. How far away will it hit the ground?", options: ["A) 20 m", "B) 36.7 m", "C) 40 m", "D) 50 m"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "Solid spherical ball (1kg, 3cm radius) rotating at 50 rad/s. Kinetic energy of rotation is:", options: ["A) 5 J", "B) 0.5 J", "C) 0.45 J", "D) 5.5 J"], correct: 2, topic: "Physics", year: "NDA-2024" },
      { q: "Suppose plane mirror is rotated through angle θ, reflected ray is rotated by:", options: ["A) θ", "B) 2θ", "C) 3θ", "D) θ/2"], correct: 1, topic: "Physics", year: "NDA-2024" },
      { q: "When light passes from air into a denser medium, it?", options: ["A) Slows down", "B) Speeds up", "C) Changes direction", "D) Both (A) and (C)"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Which of the following is a derived unit?", options: ["A) Unit of mass", "B) Unit of length", "C) Unit of temperature", "D) Unit of volume"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Element 'Y' produces a solid chloride YCl2 with high melting point. Y is most likely in the same group as:", options: ["A) Mg", "B) Si", "C) Na", "D) Al"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Identify the oxide having the highest lattice enthalpy:", options: ["A) Na2O", "B) MgO", "C) CaO", "D) Al2O3"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "What is the oxidation number of chlorine in ClO3-?", options: ["A) +1", "B) +3", "C) +5", "D) +7"], correct: 2, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which of the following statements is true regarding galvanic cells?", options: ["A) Only S1", "B) Only S2", "C) Only S3 (Chemical to Electrical)", "D) All are correct"], correct: 2, topic: "Chemistry", year: "NDA-2024" },
      { q: "What happens when ethylene dibromide is added to petrol?", options: ["A) Octane number increases", "B) Helps in elimination of lead oxide", "C) Removes sulphur", "D) Substitute for tetraethyl lead"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "Which functional group is present in acetone?", options: ["A) -CHO", "B) -CO-", "C) -COOH", "D) -O-"], correct: 1, topic: "Chemistry", year: "NDA-2024" },
      { q: "What is the equivalent weight of CaO?", options: ["A) 30 g", "B) 25 g", "C) 27 g", "D) 28 g"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "In CH4 even if carbon and hydrogen are from different sources they always combine in same proportion. Which law?", options: ["A) Law of constant proportion", "B) Law of multiple proportion", "C) Law of conservation of mass", "D) Law of conservation of energy"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "How much, for each degree of longitude, does local time vary from Greenwich time?", options: ["A) 4 minutes", "B) 8 minutes", "C) 6 minutes", "D) 10 minutes"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Karst topography is found mainly in regions characterized by:", options: ["A) Alluvial fans", "B) Glacial outwash plains", "C) Limestone bedrock", "D) Loess"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "Which area is not a subduction zone?", options: ["A) Southeast Asia", "B) Andes Mountains", "C) Mid-Atlantic Ridge", "D) Caribbean Plate"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "Reason temperature increases with altitude through most of stratosphere is:", options: ["A) Heat released by UV absorption by ozone", "B) Sunlight is more intense", "C) Jet stream friction", "D) Water vapor levels high"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Which of these regions does not experience monsoon conditions?", options: ["A) North America", "B) Australia", "C) West Africa", "D) South America"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Mist is a result of:", options: ["A) Condensation", "B) Evaporation", "C) Sublimation", "D) None of these"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "The steepest part of the continental margin is the:", options: ["A) Shelf", "B) Rise", "C) Beach", "D) Slope"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "The period of a diurnal tide is:", options: ["A) 12 hours", "B) 24 hours 50 minutes", "C) 12 hours 50 minutes", "D) 12 hours 25 minutes"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Animals that break down coral reefs include:", options: ["A) Sponges", "B) Worms", "C) Acanthaster sea stars", "D) All of the above"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "Transport route connecting Kashmir from Leh crosses high mountain ranges at:", options: ["A) Pir Panjal pass", "B) Karakoram pass", "C) Banihal pass", "D) Zoji La pass"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "The 'Chilka lake region' lies in between the deltas of:", options: ["A) Ganga and Mahanadi", "B) Godavari and Krishna", "C) Mahanadi and Godavari", "D) Krishna and Cauvery"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "Soil can best be conserved on the hills by which method?", options: ["A) Strip cropping", "B) Crop rotation", "C) Contour ploughing", "D) Terracing"], correct: 3, topic: "Geography", year: "NDA-2024" },
      { q: "Riparian forest is found:", options: ["A) Along banks of rivers and wetlands", "B) Tarai region", "C) Western Ghats slopes", "D) Eastern Ghats slopes"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Consider: 1. TN gets half rain from NE monsoon. 2. Kerala only state receiving heavy rain from SW monsoon. 3. SW monsoon stronger than NE monsoon.", options: ["A) 1, 2 and 3", "B) 1 and 2", "C) 1 and 3", "D) 2 and 3"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "Largest producer of natural rubber in India:", options: ["A) Tamil Nadu", "B) Assam", "C) Kerala", "D) Andhra Pradesh"], correct: 2, topic: "Geography", year: "NDA-2024" },
      { q: "In India, diamonds are found at:", options: ["A) Panna (MP)", "B) Golkonda (AP)", "C) Khetri (Rajasthan)", "D) None of these"], correct: 0, topic: "Geography", year: "NDA-2024" },
      { q: "Which tribe is not found in Central India?", options: ["A) Gonds", "B) Todas", "C) Bhils", "D) Munda"], correct: 1, topic: "Geography", year: "NDA-2024" },
      { q: "Incorrect statement about Bhakti Movement:", options: ["A) Believed in freedom from cycle of life", "B) Supported ritual, fast, and sacrifice", "C) Firm believer of Universal Brotherhood", "D) Opposed Caste system"], correct: 1, topic: "History", year: "NDA-2024" },
      { q: "Sufi 'Friend of God' claiming proximity to Allah, acquiring Grace (Barakat) for miracles (Karamat):", options: ["A) Wali", "B) Khalifa", "C) Murid", "D) Ziyarat"], correct: 0, topic: "History", year: "NDA-2024" },
      { q: "Correct order of Vijayanagara Dynasties:", options: ["A) Sangam- Suluva - Tuluva - Aravidu", "B) Aravidu - Tuluva - Suluva - Sangam", "C) Sangam-Tuluva- Aravidu- Suluva", "D) Tuluva Suluva - Aravidu - Sangam"], correct: 0, topic: "History", year: "NDA-2024" },
      { q: "Major demand of Bardoli Satyagraha (1928):", options: ["A) Against Opium Cultivation", "B) Increase in labour wage rates", "C) Reduction in newly enhanced revenue rate", "D) Supply of agricultural inputs at subsidized rate"], correct: 2, topic: "History", year: "NDA-2024" },
      { q: "Which is not a part of Four noble truths?", options: ["A) Dukkha", "B) Samudaya", "C) Nirodh", "D) Nirvan"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Which step was not taken by Allauddin Khilji?", options: ["A) Chehra and Dagh system", "B) Divine right theory of Kingship", "C) Banned the wine", "D) Introduced the Chalisah"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Correct statement about Mauryan empire:", options: ["A) Established by Ashoka", "B) Megasthenes was ambassador during Bindusara", "C) Ashoka adopted Ajivika sect", "D) Chandragupta renounced throne and adopted Jainism under Bhadra Bahu"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "First major public appearance of Mahatma Gandhi in India was at:", options: ["A) Champaran (1917)", "B) Kheda (1918)", "C) Inauguration of BHU (1916)", "D) Rowlatt Satyagraha (1919)"], correct: 2, topic: "History", year: "NDA-2024" },
      { q: "Correct pair of Buddhist councils and patron:", options: ["A) First - Ashoka", "B) Second - Ajatsatru", "C) Third - Kalasoka", "D) Fourth - Kanishka"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Who introduced local self government in India?", options: ["A) Lord Mayo", "B) Lord Ripon", "C) Lord Bentick", "D) Lord Wellesley"], correct: 1, topic: "History", year: "NDA-2024" },
      { q: "Editor of 'Indian Social Reformer' (1890):", options: ["A) K. T. Telang", "B) Veeresalingam", "C) N. G. Chandavarkar", "D) K. N. Natarajan"], correct: 3, topic: "History", year: "NDA-2024" },
      { q: "Features taken from Australian Constitution: 1. Free Trade 2. Joint sittings 3. Concurrent list 4. Advisory Jurisdiction", options: ["A) 1, 2, 3, 4", "B) 1 and 2", "C) 3 and 4", "D) 1, 2 and 3"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Incorrect statement about Money Bill:", options: ["A) Prior permission of president required", "B) Under Article 110", "C) Can be introduced in any house", "D) Speaker decides which bill is money bill"], correct: 2, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Writ by higher court to transfer case from lower court:", options: ["A) Certiorari", "B) Mandamus", "C) Quo warranto", "D) Prohibition"], correct: 0, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Objective Resolution presented in constituent assembly by:", options: ["A) Pt Jawahar Lal Nehru", "B) Dr Bhimrao Ambedkar", "C) Sardar Patel", "D) Dr Rajendra Prasad"], correct: 0, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Match Schedules: A. Second, B. Third, C. Eleventh, D. Twelfth -> 1. Panchayats, 2. Municipalities, 3. Oaths, 4. Emoluments", options: ["A) 4, 3, 1, 2", "B) 3, 4, 2, 1", "C) 3, 2, 4, 1", "D) 1, 4, 2, 3"], correct: 0, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Identify correct statement: 1. 11th Schedule has 28 matters. 2. Added by 73rd Amendment, covers article 243-F.", options: ["A) Only 1", "B) Only 2", "C) Both 1 and 2", "D) Neither 1 nor 2"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Philosophical postulates of Preamble based on:", options: ["A) Nehru Report", "B) Objectives Resolution", "C) Mahatma Gandhi's recommendation", "D) INC Resolution 1929"], correct: 1, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Viceroy of India during August Offer:", options: ["A) Lord Birkenhead", "B) Lord Wavell", "C) Lord Linlithgow", "D) Lord Bentinck"], correct: 2, topic: "History", year: "NDA-2024" },
      { q: "Features of Indian Constitution: 1. Rigidity & flexibility. 2. Single citizenship. 3. Strictly federal.", options: ["A) 1 only", "B) 2 and 3 only", "C) 1, 2 and 3", "D) 1 and 2 only"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Special Majority consists of:", options: ["A) Majority of total membership only", "B) Majority of total membership and 2/3 of present & voting", "C) 2/3 of total membership", "D) 2/3 of present & voting only"], correct: 1, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Which schedule was amended by 7th Amendment Act 1956?", options: ["A) Sixth schedule", "B) Seventh schedule", "C) Second schedule", "D) First schedule"], correct: 3, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Who used phrase 'lawyers' paradise' for Indian constitution?", options: ["A) H.V. Kamath", "B) K.C. Wheare", "C) Sir Ivor Jennings", "D) Morris Jones"], correct: 2, topic: "Indian Polity", year: "NDA-2024" },
      { q: "Sunga dynasty: 1. Pushyamitra assassinated Brihadratha. 2. Replaced by Satavahanas. 3. Brahmans following Hinduism. 4. Vasumitra last ruler.", options: ["A) Only 1", "B) Only 1 and 3", "C) Only 2, 3 and 4", "D) 1, 2, 3 and 4"], correct: 1, topic: "History", year: "NDA-2024" },
      { q: "Largest Recipient of ADB funded programs in 2022:", options: ["A) India", "B) China", "C) Pakistan", "D) USA"], correct: 2, topic: "Current Affairs", year: "NDA-2024" },
      { q: "Operation Kaveri related to:", options: ["A) Evacuate Indians from Sudan", "B) Cleaning Kaveri River", "C) Forestation in kaveri basin", "D) Forestation in kaveri basin"], correct: 0, topic: "Current Affairs", year: "NDA-2024" },
      { q: "Best Director in 68th Filmfare Awards 2023:", options: ["A) Dibakar Banerjee", "B) Mahesh Bhatt", "C) A. Kodandarami Reddy", "D) Sanjay Leela Bhansali"], correct: 3, topic: "Current Affairs", year: "NDA-2024" },
      { q: "Awarded Australia's highest civilian honor recently:", options: ["A) Anand Mahindra", "B) Campbell Wilson", "C) Ratan Tata", "D) Acharya Balkrishna"], correct: 2, topic: "Current Affairs", year: "NDA-2024" },
      { q: "India in 'AJEYA WARRIOR - 2023' with:", options: ["A) USA", "B) France", "C) Japan", "D) United Kingdom"], correct: 3, topic: "Current Affairs", year: "NDA-2024" },
      { q: "Host of SCO Summit 2023:", options: ["A) China", "B) Russia", "C) Kazakhstan", "D) India"], correct: 3, topic: "Current Affairs", year: "NDA-2024" },
      { q: "First Indian to Finish on Podium in British F4:", options: ["A) Narain Karthikeyan", "B) Karun Chandhok", "C) Jaden Pariat", "D) Ashok Pawar"], correct: 2, topic: "Current Affairs", year: "NDA-2024" },
      { q: "Company wins Global Gold Award for CSR work:", options: ["A) TCS", "B) Reliance", "C) Power Grid Corporation of India", "D) Indian Oil"], correct: 2, topic: "Current Affairs", year: "NDA-2024" },
      { q: "Author of book 'Reflections' released by FM:", options: ["A) Narayanan Vaghul", "B) Sanjiv Chadha", "C) Agha Hasan Abedi", "D) Uday Kotak"], correct: 0, topic: "Current Affairs", year: "NDA-2024" },
      { q: "Badminton Asia Championships men's doubles medal pair:", options: ["A) Satwiksairaj & Chirag Shetty", "B) Srikanth & Gopichand", "C) Satwiksairaj & Srikanth", "D) Gopichand & Srikanth"], correct: 0, topic: "Current Affairs", year: "NDA-2024" },
      { q: "Ayushman Bharat Diwas:", options: ["A) 28 April", "B) 01 May", "C) 03 May", "D) 30 April"], correct: 3, topic: "Current Affairs", year: "NDA-2024" },
      { q: "New chairman of Atomic Energy Commission:", options: ["A) AK Mohanty", "B) Alok Sharma", "C) Mohan Singh", "D) Ravi Kumar"], correct: 0, topic: "Current Affairs", year: "NDA-2024" },
      { q: "First cable-stayed rail bridge in which state?", options: ["A) Kerala", "B) Assam", "C) Sikkim", "D) Jammu and Kashmir"], correct: 3, topic: "Current Affairs", year: "NDA-2024" },
      { q: "NOT a part of Union Budget:", options: ["A) Revenue Budget", "B) Capital Budget", "C) Economic Survey", "D) Finance Bill"], correct: 2, topic: "Economy", year: "NDA-2024" },
      { q: "Ministry supervises Pradhan Mantri Mudra Yojana (PMMY):", options: ["A) MOLE", "B) Skill Development", "C) Finance", "D) HRD"], correct: 2, topic: "Economy", year: "NDA-2024" },
      { q: "NOT a member of ASEAN:", options: ["A) Singapore", "B) Philippines", "C) Japan", "D) Thailand"], correct: 2, topic: "Geography/IR", year: "NDA-2024" },
      { q: "Which 5-year plan saw Operation Flood (White Revolution)?", options: ["A) Third", "B) Fourth", "C) Rolling Plan", "D) Gandhian plan"], correct: 1, topic: "Economy", year: "NDA-2024" },
      { q: "Aerobic respiration sequence:", options: ["A) Glucose -> Pyruvate -> CO2 + H2O", "B) Glucose -> Pyruvate -> H2O", "C) Glucose -> Pyruvate + Energy -> CO2 + H2O", "D) Glucose (cytoplasm) -> Pyruvate + Energy (mitochondria) -> CO2 + H2O + Energy"], correct: 3, topic: "Biology", year: "NDA-2024" },
      { q: "Genes inherited by a child:", options: ["A) More from father", "B) More from mother", "C) Equal from each parent", "D) Never constant"], correct: 2, topic: "Biology", year: "NDA-2024" },
      { q: "Result of ozone hole:", options: ["A) Acid rain", "B) UV rays reach surface", "C) Global warming", "D) Greenhouse effect"], correct: 1, topic: "Environment", year: "NDA-2024" },
      { q: "Max horizontal throw = 100m. Max height vertically with same effort:", options: ["A) 100 m", "B) 80 m", "C) 60 m", "D) 50 m"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Kinetic energy of 160g ball at 22 m/s:", options: ["A) 176 J", "B) 1.76 J", "C) 3872 J", "D) 38.72 J"], correct: 3, topic: "Physics", year: "NDA-2024" },
      { q: "Upper part of bi-focal is concave lens. Lower is convex.", options: ["A) True", "B) False", "C) Can't justify", "D) None of these"], correct: 0, topic: "Physics", year: "NDA-2024" },
      { q: "Which is a physical change?", options: ["A) Oxidation", "B) Reduction", "C) Both A and B", "D) None of these"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "Oxidation number of Cr in K2Cr2O7:", options: ["A) +6 (Fallback A due to typo)", "B) +3", "C) +1", "D) -6"], correct: 0, topic: "Chemistry", year: "NDA-2024" },
      { q: "Match cells: Leclanche, NiCd, Fuel, Mercury", options: ["A) A-i, B-ii, C-iii, D-iv", "B) A-v, B-ii, C-i, D-iv", "C) A-ii, B-iii, C-i, D-iv", "D) A-iv, B-iii, C-v, D-ii"], correct: 3, topic: "Chemistry", year: "NDA-2024" },
      { q: "Electron-rich hydrides:", options: ["A) Methane", "B) Boron hydride", "C) Ammonia", "D) Sodium hydride"], correct: 2, topic: "Chemistry", year: "NDA-2024" }
];

// ── QUESTION BANK 6 ─────────────────────────────────────────────────────────
const QUESTION_BANK_6 = [
  {
        q: "Synonym: Devote",
        options: ["A) Retain", "B) Pursue", "C) Dedicate", "D) Check"],
        correct: 2,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Synonym: Decimated",
        options: ["A) Devastate", "B) Victorious", "C) Undertake", "D) Add"],
        correct: 0,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Synonym: Compassion",
        options: ["A) Insensitivity", "B) Clemency", "C) Grave", "D) Impudent"],
        correct: 1,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Synonym: Elegiac",
        options: ["A) Mournful", "B) Select", "C) Desirable", "D) Laudatory"],
        correct: 0,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Synonym: Devious",
        options: ["A) Guileless", "B) Artful", "C) Desolate", "D) Yearning"],
        correct: 1,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Antonym: Spineless",
        options: ["A) Daring", "B) Gutless", "C) Cowardly", "D) Pathetic"],
        correct: 0,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Antonym: Foment",
        options: ["A) Abet", "B) Dampen", "C) Flout", "D) Dissolve"],
        correct: 3,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Antonym: Omit",
        options: ["A) Exclude", "B) Include", "C) Blemished", "D) Faultless"],
        correct: 1,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Antonym: Flippant",
        options: ["A) Impertinent", "B) Pert", "C) Grave", "D) Impudent"],
        correct: 2,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Antonym: Frolic",
        options: ["A) Brood", "B) Gambol", "C) Prank", "D) Solidify"],
        correct: 0,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: To be at one's finger's end",
        options: ["A) To be highly perplexed", "B) To be completely conversant with", "C) To count things", "D) To be hopeless"],
        correct: 1,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: To be old as the hills",
        options: ["A) To be wise and learned", "B) Not being worth the age", "C) To be very ancient", "D) To be old but foolish"],
        correct: 2,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: To play to the gallery",
        options: ["A) To be able to do a work easily", "B) To work hard to achieve the best", "C) Trying to get appreciation from least intelligent people", "D) Use wrong means to achieve success"],
        correct: 2,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: To break the ice",
        options: ["A) To end the hostility", "B) To start a conversation", "C) To end up partnership", "D) To start quarreling"],
        correct: 1,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: In a nutshell",
        options: ["A) The majority", "B) The ordinary members", "C) Briefly and concisely", "D) The official machinery"],
        correct: 2,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "One Word Substitution: One who eats too much.",
        options: ["A) Glutton", "B) Elysium", "C) Bath phobia", "D) Ophidiophobia"],
        correct: 0,
        topic: "English - One Word",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "One Word Substitution: Animals who live in herds.",
        options: ["A) Sociable", "B) Gregarious", "C) Carnivorous", "D) Social"],
        correct: 1,
        topic: "English - One Word",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "One Word Substitution: A written attack using humour to provoke contempt.",
        options: ["A) Lampoon", "B) Diatribe", "C) Sacrilege", "D) Byctophobia"],
        correct: 1,
        topic: "English - One Word",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "One Word Substitution: An animal with two feet.",
        options: ["A) Sartorial", "B) Biped", "C) Knell", "D) Replica"],
        correct: 1,
        topic: "English - One Word",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "One Word Substitution: Fear of depth.",
        options: ["A) Hydrophobia", "B) Phasmophobia", "C) Bathophobia", "D) Ophidiophobia"],
        correct: 2,
        topic: "English - One Word",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: I will go provide that I ________ what I like.",
        options: ["A) Wear", "B) Could wear", "C) Weared", "D) Can wear"],
        correct: 3,
        topic: "English - Fill in Blanks",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: If he gets late today, he ________ his bus.",
        options: ["A) May miss", "B) Misses", "C) Could miss", "D) Will miss"],
        correct: 0,
        topic: "English - Fill in Blanks",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: If you act well you ________ a chance in movies.",
        options: ["A) Got", "B) Will get", "C) May get", "D) Would get"],
        correct: 2,
        topic: "English - Fill in Blanks",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: If you want to look slim, you ________ exercise.",
        options: ["A) Should", "B) Would", "C) Will", "D) Could"],
        correct: 0,
        topic: "English - Fill in Blanks",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: If you want to join the club, you ________ to the head of the club.",
        options: ["A) Talked", "B) Must talk", "C) Will talk", "D) Talk"],
        correct: 1,
        topic: "English - Fill in Blanks",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nIndiscriminate industrialization resulted\nP. as the rural\nQ. in cities in search\nR. in urban migration\nS. Poor settled\n6. of opportunities.",
        options: ["A) PQRS", "B) SRQP", "C) RPSQ", "D) PSQR"],
        correct: 2,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nThere are some stores\nP. that make it easy\nQ. who have\nR. with reasonable goods\nS. for people\n6. a limited budget.",
        options: ["A) PQRS", "B) SPQR", "C) RPSQ", "D) QPSR"],
        correct: 2,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nThe transition from\nP. school to college\nQ. meet it\nR. so one must\nS. is demanding\n6. without expectations.",
        options: ["A) SQRP", "B) PSRQ", "C) PRQS", "D) RQPS"],
        correct: 1,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nThe Railways have launched\nP. where one can find\nQ. on a Google map\nR. an online application\nS. the exact location\n6. on a real time basis.",
        options: ["A) QRSP", "B) QRPS", "C) RPSQ", "D) SQPR"],
        correct: 2,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nA man is born alone\nP. Good and bad\nQ. he experiences the\nR. and dies alone, and consequences of\n6. his actions alone.",
        options: ["A) RQSP", "B) RQPS", "C) QSPR", "D) PQRS"],
        correct: 1,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "(Antonym) Diminish",
        options: ["A) Enkindle", "B) Increase", "C) Produce", "D) Arouse"],
        correct: 1,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "(Antonym) Hampered",
        options: ["A) Facilitated", "B) Prompted", "C) Relieved", "D) Instigated"],
        correct: 0,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "(Antonym) Equanimity",
        options: ["A) Sorrow", "B) Discontentment", "C) Agitation", "D) Silence"],
        correct: 2,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "(Antonym) Spurious",
        options: ["A) Fresh", "B) Modern", "C) Genuine", "D) Interesting"],
        correct: 2,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "(Antonym) Threw cold water on",
        options: ["A) Supported", "B) Defeated", "C) Amended", "D) Modified"],
        correct: 0,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "(Synonym) Hostility",
        options: ["A) Illness", "B) Enmity", "C) Disturbance", "D) Derogatory"],
        correct: 1,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "(Synonym) Indifferent",
        options: ["A) Dissimilar", "B) Various", "C) Interference", "D) Unconcerned"],
        correct: 3,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "(Synonym) Defect",
        options: ["A) Loss", "B) Harm", "C) Shortcoming", "D) Delicate"],
        correct: 2,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "(Synonym) Jealous",
        options: ["A) Envious", "B) Unhappy", "C) Regretful", "D) Remorse"],
        correct: 0,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: In the teeth of",
        options: ["A) In fashion", "B) Inspite of something", "C) In brief", "D) Fail to keep position"],
        correct: 1,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: At snail's pace",
        options: ["A) Do something very carefully", "B) Be very persistent", "C) Do something very slowly", "D) Keep your moves secret"],
        correct: 2,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: Put your best foot forward",
        options: ["A) Take care to dress well", "B) Walk very cautiously", "C) Try as hard as one can", "D) Check every step"],
        correct: 2,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: Rule the roost",
        options: ["A) To make all the decisions", "B) To be prosperous but generous", "C) To frequently pick a quarrel", "D) To blindly follow others"],
        correct: 0,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idiom Meaning: At arm's length",
        options: ["A) Checking the length of fabric", "B) As close as one can touch", "C) Avoiding too much closeness", "D) Using one's arm to measure length"],
        correct: 2,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: \n(P) Happiness does not consist in rank or position \n(Q) it is a state of mind \n(R) who are contended \n(S) available to those",
        options: ["A) PQRS", "B) QPRS", "C) PQSR", "D) RPSQ"],
        correct: 2,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: \n(P) A person \n(Q) another's view point \n(R) limited in mind and culture \n(S) who cannot understand \n... is to that extent.",
        options: ["A) QRPS", "B) PSQR", "C) RPSQ", "D) SRQP"],
        correct: 1,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: \n(P) The whole valley \n(Q) with date-palms \n(R) was pleasantly \n(S) and was well planted \n... green with crops.",
        options: ["A) QSRP", "B) RSQP", "C) PQSR", "D) SRPQ"],
        correct: 0,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: \n(P) The extent of social progress \n(Q) in various nation-building activities \n(R) is an important indicator \n(S) of women's participation",
        options: ["A) PRSQ", "B) SQRP", "C) RSQP", "D) QPRS"],
        correct: 1,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering: \n(P) We intend to shift \n(Q) with our family \n(R) to Bombay \n(S) which consists of three persons.",
        options: ["A) PQRS", "B) PRQS", "C) QRPS", "D) RQPS"],
        correct: 1,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: The composition contained (a) / even no less than twenty mistakes. (b) / No error (c) / (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 1,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Oil is found in petroliferous rock. Which one among the following structures demonstrates an ideal trap?",
        options: ["A) Horizontal structure", "B) Fault structure", "C) Synclinal structure", "D) Anticlinal structure"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one among the following statements is not correct?",
        options: [
          "A) Solar noon occurs simultaneously at locations with the same longitude", 
          "B) One meridian, which is directly under the Sun, experiences solar noon at a given time", 
          "C) Places having same longitude experience solar noon at different times", 
          "D) Solar noon occurs at different times at locations with the same latitude"
        ],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Amarkantak plateau in the Maikal hills marks the origin of the river:",
        options: ["A) Gandak", "B) Chambal", "C) Narmada", "D) Ghaggar"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The westerlies have their origin in the:",
        options: ["A) Polar highs", "B) Subtropical highs", "C) Equatorial lows", "D) Sub Polar lows"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Mid-latitude cyclones:",
        options: [
          "A) Usually move across North-America from East to West", 
          "B) Are generally found only over the ocean", 
          "C) Generally bring clear skis and little precipitation", 
          "D) Are formed in regions of strong temperature contras"
        ],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Red soil colour is caused by:",
        options: ["A) Aluminium compounds", "B) Mercury compounds", "C) Iron compound", "D) Clay"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following statements about Nathu la Pass are correct?\n1. It links Sikkim with Tibet\n2. It was the main artery of the ancient Silk Route\n3. It was reopened in the year 2006",
        options: ["A) 1, 2 and 3", "B) 1 and 2", "C) 2 and 3", "D) 1 and 3"],
        correct: 0,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In soil, water that is readily available to plant roots is:",
        options: ["A) Gravitational water", "B) Capillary water", "C) Hygroscopic water", "D) Bound water"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following are true of matrilineal societies?\n1. Newly married couple stays with the woman's parents\n2. As per the rules of inheritance, the property passes from mother to daughter\n3. Women play a dominant role in the family\n4. Examples of matrilineal societies are those of the Khasi and Jaintia tribes of Meghalaya",
        options: ["A) 1, 2, 3 and 4", "B) 1 and 3", "C) 2 and 4", "D) 1, 2 and 4"],
        correct: 0,
        topic: "Indian Society / Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one among the following is a sea without having a coastline?",
        options: ["A) North sea", "B) Sargasso sea", "C) Baltic sea", "D) Bering sea"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one among the following is the correct sequence of the rivers from North to South?",
        options: [
          "A) Damodar-Brahmani-Mahanadi-Tungabhadra", 
          "B) Damodar-Mahanadi-Brahmani-Tungabhadra", 
          "C) Brahmani-Tungabhadra-Damodar-Mahanadi", 
          "D) Damodar-Brahmani-Tungabhadra-Mahanadi"
        ],
        correct: 0,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one among the following states does not form part of the Narmada basin?",
        options: ["A) Madhya Pradesh", "B) Gujarat", "C) Rajasthan", "D) Maharashtra"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The Circle of illumination divides Earth into two hemispheres known as:",
        options: ["A) East and West", "B) North and South", "C) Day and night", "D) Summer and Winter"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one among the following African countries is not landlocked?",
        options: ["A) Zambia", "B) Uganda", "C) Angola", "D) Zimbabwe"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following sanctuaries of India: 1. Periyar 2. Dachigam 3. Sariska 4. Kanha. Which one among the following is the correct sequence of location of the above sanctuaries from South to North?",
        options: ["A) 1, 4, 2, 3", "B) 4, 1, 3, 2", "C) 1, 4, 3, 2", "D) 3, 1, 4, 2"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Satellite having the same orbital period as the period of rotation of the Earth about its own axis is known as:",
        options: ["A) Polar satellite", "B) Stationary satellite", "C) Geostationary satellite", "D) INSAT"],
        correct: 2,
        topic: "Geography / Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one among the following is responsible for formation of Ozone Holes in the stratosphere?",
        options: ["A) Benzopyrene", "B) Hydrocarbons", "C) Chloro Fluoro carbons", "D) UV radiation"],
        correct: 2,
        topic: "Geography / Environment",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match the following Hydroelectric power stations to their correct Map Locations:\nA. Nagarjuna Sagar\nB. Mettur\nC. Hirakud\nD. Sileru",
        options: ["A) 3, 4, 1, 2", "B) 3, 1, 4, 2", "C) 2, 1, 4, 3", "D) 2, 4, 1, 3"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Albedo effect would be relatively higher in:",
        options: ["A) Early morning and late evening", "B) Early morning only", "C) Noon", "D) Late evening only"],
        correct: 0,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Why is Himalayan region poor in mineral resources?",
        options: [
          "A) Himalayan region is made up of crystalline rocks", 
          "B) Displacement of rock strata has disturbed the arrangement of rocks and made it complex", 
          "C) The climatic conditions are not suitable for exploration of minerals", 
          "D) The rugged terrain makes exploration of minerals difficult and costly"
        ],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Composite volcanic cone is also called strata cone because of the:",
        options: [
          "A) Alternating sheets of lava and pyroclastic materials", 
          "B) Uneven streams of lava flow", 
          "C) Cataclysmic eruption", 
          "D) Eruption of lava flow from a fissure"
        ],
        correct: 0,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following are UNESCO recognized world heritage sites?\n1. Caves of Ajanta\n2. Temple and Caves at Ellora\n3. Mandapas of Mahabalipuram\n4. Caves of Kanheri",
        options: ["A) 1 and 4", "B) 1, 2 and 3", "C) 1, 3 and 4", "D) 2, 3 and 4"],
        correct: 1,
        topic: "General Knowledge / History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The humidity of air measured in percentage is called?",
        options: ["A) Absolute humidity", "B) Specific humidity", "C) Relative humidity", "D) All of these"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Chinook is a:",
        options: ["A) Cold wind in Europe", "B) Tropical desert storm in West Asia", "C) Warm wind in North-America", "D) Depression to South Africa"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following dams is constructed across Krishna River?",
        options: ["A) Ukai Dam", "B) Krishna Sagar Dam", "C) Srisailam Dam", "D) Metur Dam"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "If the amount of heat given to a system is 35 J and the amount of work done on the system is 15 J, then the change in internal energy of the system is:",
        options: ["A) -50 J", "B) 20 J", "C) 30 J", "D) 50 J"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The internal energy of an ideal gas depends upon:",
        options: ["A) Specific volume", "B) Pressure", "C) Temperature", "D) Density"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In changing the state of thermodynamics from A to B state, the heat required is Q and the work done by the system is W. The change in its internal energy is:",
        options: ["A) Q + W", "B) Q - W", "C) Q", "D) (Q-W)/2"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "When an ideal monoatomic gas is heated at constant pressure, fraction of heat energy supplied which increases the internal energy of gas, is:",
        options: ["A) 2/5", "B) 3/5", "C) 3/7", "D) 3/4"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The first law of thermodynamics is concerned with the conservation of:",
        options: ["A) Momentum", "B) Energy", "C) Mass", "D) Temperature"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A system is given 300 calories of heat and it does 600 joules of work. How much does the internal energy of the system change in this process? (J=4.18 joule/cal)",
        options: ["A) 654 joule", "B) 156.5 joule", "C) -300 joule", "D) -528.2 joule"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "If Q, E and W denote respectively the heat added, change in internal energy and the work done in a closed cycle process, then:",
        options: ["A) E = 0", "B) Q = 0", "C) W = 0", "D) Q = W = 0"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "110 J of heat is added to a gaseous system, whose internal energy change is 40 J, then the amount of external work is:",
        options: ["A) 150 J", "B) 70 J", "C) 110 J", "D) 40 J"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is not a thermodynamical function?",
        options: ["A) Enthalpy", "B) Work done", "C) Gibb's energy", "D) Internal energy"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "During an isothermal expansion, a confined ideal gas does -150 J of work against its surrounding. This implies that:",
        options: ["A) 150 J of heat has been added to the gas", "B) 150 J of heat has been removed from the gas", "C) 300 J of heat has been added to the gas", "D) No heat is transferred because the process is isothermal"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following statement is true?",
        options: [
          "A) Internal energy of a gas depends only on the state of the gas", 
          "B) In an isothermal process change in internal energy is maximum", 
          "C) Area under pressure, volume graph equals heat supplied in any process", 
          "D) Work done is state dependent but not path dependent"
        ],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A perfect gas contained in a cylinder is kept in vacuum. If the cylinder suddenly bursts, then the temperature of the gas:",
        options: ["A) Remains constant", "B) Becomes zero", "C) Increases", "D) Decreases"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is not a thermodynamics co-ordinate?",
        options: ["A) P", "B) T", "C) V", "D) R"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In a thermodynamic system working substance is ideal gas, its internal energy is in the form of:",
        options: ["A) Kinetic energy only", "B) Kinetic and potential energy", "C) Potential energy", "D) None of these"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "First law of thermodynamics is a special case of:",
        options: ["A) Newton's law", "B) Law of conservation of energy", "C) Charle's law", "D) Law of heat exchange"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following cell organelles contains DNA?",
        options: ["A) Golgi apparatus", "B) Mitochondrion", "C) Lysosome", "D) Endoplasmic reticulum"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Who among the following scientists introduced the concept of immunization to the medical world?",
        options: ["A) Edward Jenner", "B) Robert Koch", "C) Robert Hooke", "D) Carl Linnaeus"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is the correct sequence of organs that occur in the path of urine flow in human body?",
        options: [
          "A) Kidney, ureter, urinary bladder, urethra",
          "B) Kidney, urinary bladder, ureter, urethra",
          "C) Kidney, ureter, urethra, urinary bladder",
          "D) Urinary bladder, kidney, urethra, ureter"
        ],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is the 'energy currency' for cellular processes?",
        options: ["A) Glucose", "B) ATP", "C) ADP", "D) Pyruvic acid"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is the first enzyme to mix with food in the digestive tract?",
        options: ["A) Trypsin", "B) Cellulose", "C) Pepsin", "D) Amylase"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is the correct sequence of events during sexual reproduction in plants?",
        options: [
          "A) Seedling, formation of embryo, pollination, fertilization, division of zygote",
          "B) Formation of embryo, seedling, pollination, fertilization, division of zygote",
          "C) Pollination, fertilization, division of zygote, formation of embryo, seedling",
          "D) Seedling, formation of embryo, division of zygote, pollination, fertilization"
        ],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Chlorophyll in photosynthetic prokaryotic bacteria is associated with:",
        options: ["A) Plastids", "B) Membranous vesicles", "C) Nucleoids", "D) Chromosomes"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is not an epidemic disease?",
        options: ["A) Cholera", "B) Malaria", "C) Smallpox", "D) Elephantiasis"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match List I (Air Pollutant) with List II (Effect):\nA. Chlorofluorocarbon  1. Acid rain\nB. Sulphur dioxide     2. Depletion in ozone layer\nC. Lead compound       3. Harmful for nervous system\nD. Carbon dioxide      4. Topmost contribution to greenhouse effect",
        options: ["A) 4, 3, 1, 2", "B) 4, 1, 3, 2", "C) 2, 1, 3, 4", "D) 2, 3, 4, 1"],
        correct: 2,
        topic: "Environment",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is not a gaseous air pollutant?",
        options: ["A) Oxides of Sulphur", "B) Oxides of nitrogen", "C) Hydrocarbon", "D) Smoke"],
        correct: 3,
        topic: "Environment",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one among the following statements is not true for Mammals?",
        options: [
          "A) They possess hair on the body",
          "B) Some of them lay eggs",
          "C) Their heart is three chambered",
          "D) Some are aquatic"
        ],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following diseases in humans can spread through air?",
        options: ["A) Dengue", "B) Tuberculosis", "C) HIV-AIDS", "D) Goitre"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Cobalt is associated with:",
        options: ["A) Growth hormone", "B) Vitamin B12", "C) Hemoglobin", "D) Intestinal enzymes"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Neutrophils and lymphocytes originate from:",
        options: ["A) Kidney tubule", "B) Spleen", "C) Bone marrow", "D) Lymph node"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In artificial insemination (AI) process, which of the following is/are introduced into the uterus of the female?",
        options: ["A) Egg only", "B) Fertilized egg", "C) Sperm only", "D) Egg and sperm"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following vitamins has a role in blood clotting?",
        options: ["A) Vitamin A", "B) Vitamin B", "C) Vitamin D", "D) Vitamin K"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following hormones contains peptide chain?",
        options: ["A) Oxytocin", "B) Corticotropin", "C) Insulin", "D) Cortisone"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following pairs of vitamin and disease is/are correctly matched?\n1. Vitamin A - Rickets\n2. Vitamin B1 - Beriberi\n3. Vitamin C - Scurvy",
        options: ["A) 2 only", "B) 2 and 3 only", "C) 1 and 3 only", "D) 1, 2 and 3"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The process of copying genetic information from one strand of DNA into RNA is termed as:",
        options: ["A) Translation", "B) Transcription", "C) Replication", "D) Mutation"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The mammalian heart is myogenic and it is regulated by nerves. The heartbeat originates from:",
        options: ["A) Sinoatrial node", "B) QRS wave", "C) T wave", "D) Hepatic portal system"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match List-I (Cell Organelle) with List-II (Function):\nA. Mitochondria  1. Photosynthesis\nB. Chloroplast   2. Protein synthesis\nC. Ribosomes     3. Intracellular digestion\nD. Lysosomes     4. ATP formation",
        options: ["A) 3, 1, 2, 4", "B) 3, 2, 1, 4", "C) 4, 1, 2, 3", "D) 4, 2, 1, 3"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A biological community in its environment such as a pond, an ocean, a forest, even an aquarium is known as:",
        options: ["A) Biome", "B) Community", "C) Abiotic environment", "D) Ecosystem"],
        correct: 3,
        topic: "Ecology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following elements is essential for the formation of chlorophyll in green plants?",
        options: ["A) Calcium", "B) Iron", "C) Magnesium", "D) Potassium"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is a true fish as per the biological system of classification?",
        options: ["A) Silver fish", "B) Jelly fish", "C) Cuttle fish", "D) Flying fish"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is not a primary function of a green leaf?",
        options: ["A) Manufacture of food", "B) Interchange of gases", "C) Evaporation of water", "D) Conduction of food and water"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Two strands of DNA are held together by:",
        options: ["A) Hydrogen bonds", "B) Covalent bonds", "C) Electrostatic force", "D) Van der Waals forces"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Gland with Hormone:\nA. Pancreas  1. Cortisol\nB. Pituitary 2. Vitamin D\nC. Adrenal   3. TSH\nD. Kidneys   4. Glucagon",
        options: ["A) 4, 3, 1, 2", "B) 4, 1, 3, 2", "C) 2, 1, 3, 4", "D) 2, 3, 1, 4"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Deficiency of which of the following elements is responsible for weakening of bones?\n1. Calcium\n2. Phosphorus\n3. Nitrogen\n4. Carbon",
        options: ["A) 1 and 2", "B) Only 1", "C) 1, 2 and 3", "D) Only 4"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following statements is/are correct?\n1. Amnion contains fluid.\n2. Ultrasound scan can detect the sex of an embryo.",
        options: ["A) Only 1", "B) Only 2", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following structures of a plant is responsible for transpiration?",
        options: ["A) Xylem", "B) Root", "C) Stomata", "D) Bark"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one among the following is the generic name of the causal organism of Elephantiasis?",
        options: ["A) Filaria", "B) Microfilaria", "C) Wuchereria bancrofti", "D) Culex pipiens"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one among the following is the correct pathway for the elimination of urine?",
        options: [
          "A) Kidneys, Ureters, Bladder, Urethra",
          "B) Kidneys, Urethra, Bladder, Ureters",
          "C) Urethra, Ureters, Bladder, Kidneys",
          "D) Bladder, Ureters, Kidneys, Urethra"
        ],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following parts are found in both plant and animal cells?",
        options: [
          "A) Cell membrane, Chloroplast, Vacuole",
          "B) Cell wall, Nucleus, Vacuole",
          "C) Cell membrane, Cytoplasm, Nucleus",
          "D) Cell wall, Chloroplast, Cytoplasm"
        ],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following types of pesticides is convenient to control stored grain pests?",
        options: ["A) Systemic pesticides", "B) Fumigants", "C) Contact poisons", "D) Stomach poisons"],
        correct: 1,
        topic: "Agriculture",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Animal with Phyla:\nA. Ascaris            1. Mammalia\nB. Malarial parasite  2. Arthropoda\nC. Housefly           3. Nematoda\nD. Cow                4. Protozoa",
        options: ["A) 3, 4, 2, 1", "B) 3, 2, 4, 1", "C) 1, 2, 4, 3", "D) 1, 4, 2, 3"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In normal adult human, what is the rate of heart beat per minute?",
        options: ["A) 72-80", "B) 70-75", "C) 80-97", "D) 82-87"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The terms lubb and dubb relates to which one of the following?",
        options: ["A) Heart", "B) Eyes", "C) Teeth", "D) Lungs"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Malaria in the human body is caused by which one of the following organisms?",
        options: ["A) Bacteria", "B) Virus", "C) Mosquito", "D) Protozoan"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is a free living bacterium that helps in nitrogen fixation in soil?",
        options: ["A) Azotobacter", "B) Anabaena", "C) Azolla", "D) Nostoc"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is an example of vestigial organ in man?",
        options: ["A) Jaw apparatus", "B) Ear muscles", "C) Canine teeth", "D) Humerus"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Two wires A and B of same material and same mass have radii 2r and r respectively. If resistance of wire A is 34Ω, then resistance of B will be:",
        options: ["A) 544 Ω", "B) 272 Ω", "C) 68 Ω", "D) 17 Ω"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The resistance of a conductor increases with:",
        options: ["A) Increase in length", "B) Increase in temperature", "C) Decrease in cross-sectional area", "D) All of these"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "There are n similar conductors each of resistance R. The resultant resistance comes out to be x when connected in parallel. If they are connected in series, the resistance comes out to be:",
        options: ["A) x/n²", "B) n²x", "C) x/n", "D) nx"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Two cells, each of e.m.f. E and internal resistance r are connected in parallel between the resistance R. The maximum energy given to the resistor will be, only when:",
        options: ["A) R = r/2", "B) R = r", "C) R = 2r", "D) R = 0"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A cell of internal resistance r is connected to an external resistance R. The current will be maximum in R, if:",
        options: ["A) R = r", "B) R < r", "C) R > r", "D) R = r/2"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is the correct Kirchhoff's loop rule:",
        options: [
          "A) The algebraic sum of the currents meeting at a junction is zero",
          "B) The algebraic sum of potential drops across all resistors in a circuit is zero",
          "C) The algebraic sum of the currents across all the resistors in a circuit is zero",
          "D) The algebraic sum of potential drops across all resistors plus those across sources in a circuit is zero"
        ],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The internal resistance of a cell is the resistance of:",
        options: ["A) Electrodes of the cell", "B) Vessel of the cell", "C) Electrolyte used in the cell", "D) Material used in the cell"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Kirchhoff's first and second laws prove the:",
        options: [
          "A) Conservation of charge and energy",
          "B) Conservation of current and energy",
          "C) Conservation of mass and charge",
          "D) None of these"
        ],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A galvanometer can be converted into an ammeter by connecting:",
        options: [
          "A) Low resistance in series",
          "B) High resistance in parallel",
          "C) Low resistance in parallel",
          "D) High resistance in series"
        ],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The accurate measurement of emf can be obtained using:",
        options: ["A) Multimeter", "B) Voltmeter", "C) Voltameter", "D) Potentiometer"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The law governing the force between electric charges is known as:",
        options: ["A) Ampere's law", "B) Ohm's law", "C) Faraday's law", "D) Coulomb's law"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The charge q is projected into a uniform electric field E, work done when it moves a distance Y is:",
        options: ["A) qEY", "B) qY/E", "C) qE/Y", "D) Y/qE"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Energy associated with a moving charge is due to a:",
        options: ["A) Electric field", "B) Magnetic field", "C) Both electric field and magnetic field", "D) None of these"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "When 10¹⁹ electrons are removed from a neutral metal plate through some process, the charge on it becomes:",
        options: ["A) -1.6 C", "B) +1.6 C", "C) 10¹⁹ C", "D) 10⁻¹⁹ C"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "One of the following is not a property of field lines:",
        options: [
          "A) Field lines are continuous curve without any breaks",
          "B) Two field lines cannot cross each other",
          "C) Field lines start at positive charge and end at negative charges",
          "D) They form closed loops"
        ],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Four point charges -Q, -q, 2q and 2Q are placed, one at each corner of the square. The relation between Q and q for which the potential at the centre of the square is zero is:",
        options: ["A) Q = -q", "B) Q = -1/q", "C) Q = q", "D) Q = 1/q"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Number of electron in one coulomb of charge will be:",
        options: ["A) 5.46 × 10²⁹", "B) 6.25 × 10¹⁸", "C) 1.6 × 10¹⁹", "D) 9 × 10¹¹"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Two protons are a distance of 1 × 10⁻¹⁰ cm from each other. The forces acting on them are:",
        options: [
          "A) Nuclear force and coulomb force",
          "B) Nuclear force and gravitational force",
          "C) Coulomb force and gravitational force",
          "D) Nuclear, coulomb and gravitational force"
        ],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Electric charges 1µC, -1µC and 2µC are placed in air at the corners A, B and C respectively of an equilateral triangle ABC having length of each side 10 cm. The resultant force on the charge at C is:",
        options: ["A) 0.9 N", "B) 1.8 N", "C) 2.7 N", "D) 3.6 N"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A body has -80 micro coulomb of charge. Number of additional electrons in it will be:",
        options: ["A) 8 × 10⁻⁵", "B) 80 × 10⁻¹⁷", "C) 5 × 10¹⁴", "D) 1.28 × 10⁻¹⁷"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
     

];

// ── QUESTION BANK 7 ─────────────────────────────────────────────────────────
const QUESTION_BANK_7 = [
 {
        q: "Spot the Error: He told us (a) / that (b) / he has not read the book (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 2,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: The minister announced (a) / compensation for the victims (b) / from the accident. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 2,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: I should (a) / have preferred (b) / to go by myself. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 3,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: There is (a) / no place (b) / in this compartment. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 1,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: She is so _______ that she does not do her work on time.",
        options: ["A) Lanky", "B) Knotty", "C) Lax", "D) Lenient"],
        correct: 2,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: They was a great _______ in the parliament therefore the bill would not be passed.",
        options: ["A) Pandemonium", "B) Patronage", "C) Stink", "D) Prudence"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: There was a _______ of papers in my room.",
        options: ["A) Stag", "B) Stack", "C) Stink", "D) Sting"],
        correct: 1,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: _______ is intolerable in U.P. these days.",
        options: ["A) Vandalism", "B) Unanimity", "C) Unison", "D) Verity"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: I am _______ in buying this property.",
        options: ["A) Disinterested", "B) Uninterested", "C) Toxic", "D) Timid"],
        correct: 1,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "She could easily eat the _______ biryani by herself.",
        options: ["A) Hole", "B) Whole", "C) Haul", "D) Hall"],
        correct: 1,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The goods were taken on a public _______.",
        options: ["A) Courier", "B) Carryer", "C) Carrier", "D) Carier"],
        correct: 2,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The government has finally agreed to _______ the entertainment tax on the movie.",
        options: ["A) Wager", "B) Waive", "C) Waiver", "D) Web"],
        correct: 1,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "While driving his car, he applied _______ in time to save himself and his family from an accident.",
        options: ["A) Brave", "B) Bricks", "C) Braces", "D) Brakes"],
        correct: 3,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Soon after the doctor gave her the next _______ of the medicine, the patient began to _______.",
        options: ["A) Dose, dozed", "B) Dosed, doze", "C) Doze, dose", "D) Dose, doze"],
        correct: 3,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "(Synonym) Condemn",
        options: ["A) Censure", "B) Despair", "C) Kill", "D) Hit"],
        correct: 0,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Synonym: DEBONAIR",
        options: ["A) Bed-ridden", "B) Candid", "C) Elegant", "D) Thrifty"],
        correct: 2,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Synonym: TO ASSUAGE",
        options: ["A) To assume", "B) To forget", "C) To resolve", "D) To mitigate"],
        correct: 3,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Synonym: TO BROWBEAT",
        options: ["A) To bully", "B) To chase", "C) To give a hint", "D) To revive old friendship"],
        correct: 0,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Synonym: BEE IN ONE'S BONNET",
        options: ["A) Sickness", "B) Obsession", "C) Misery", "D) Freshness"],
        correct: 1,
        topic: "English - Idioms / Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Synonym: THE WORSE FOR WEAR",
        options: ["A) Worrisome", "B) Financially poor", "C) Hostile", "D) Shabby from use"],
        correct: 3,
        topic: "English - Idioms / Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Antonym: INORDINATE",
        options: ["A) Distant", "B) Facile", "C) Moderate", "D) Attractive"],
        correct: 2,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Antonym: REDOUBTABLE",
        options: ["A) Truthful", "B) Crafty", "C) Widely travelled", "D) Ordinary"],
        correct: 3,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Antonym: CONSANGUINE",
        options: ["A) Of different kind", "B) Invisible", "C) Urbane", "D) Untenanted"],
        correct: 0,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Antonym: ON THE BLINK",
        options: ["A) Apologetically", "B) Blindly", "C) Legally", "D) In working order"],
        correct: 3,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Antonym: PREDILECTION",
        options: ["A) Analogy", "B) Anticlimax", "C) Antipathy", "D) Argument"],
        correct: 2,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nP: way to fuel growth\nQ: economists argue that\nR: and alleviate poverty\nS: free trade is a magic bullet - the quickest",
        options: ["A) Q-P-S-R", "B) R-S-P-Q", "C) Q-S-P-R", "D) R-P-S-Q"],
        correct: 2,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nP: maestro appeared to be enjoying every bit of it\nQ: and followed every composition the\nR: thunderous applause from\nS: an appreciative audience preceded",
        options: ["A) P-Q-S-R", "B) R-S-Q-P", "C) P-S-Q-R", "D) R-Q-S-P"],
        correct: 1,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nP: farmers to smoke their fields during\nQ: in view the prevailing weather conditions\nR: agricultural experts have advised\nS: the night to protect vegetables from cold",
        options: ["A) S-R-P-Q", "B) Q-P-R-S", "C) S-P-R-Q", "D) Q-R-P-S"],
        correct: 3,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nP: stressful or joyful\nQ: with the belief in the evanescence of life itself\nR: necessary to rise above the situations\nS: and in the philosophical of the purpose of life",
        options: ["A) R-P-Q-S", "B) Q-S-R-P", "C) R-S-Q-P", "D) Q-P-R-S"],
        correct: 0,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nP: and development on the other affects\nQ: in the relationship between death and birth rates on the one hand\nR: but the age structure of the population\nS: not just the rate of population growth",
        options: ["A) S-R-Q-P", "B) Q-P-S-R", "C) S-P-Q-R", "D) Q-R-S-P"],
        correct: 1,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: An unit is an abstract idea. (a) / defined either by reference to (b) / a randomly chosen material standard or to a natural phenomenon. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) No error"],
        correct: 0,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Microwaves are the principle carriers (a) / of television, telephone and data transmissions (b) / between stations on earth and between the earth and satellites. (c) / No error (d).",
        options: ["A) a", "B) b", "C) c", "D) No error"],
        correct: 0,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Mahavira was an advocate of nonviolence and vegetarianism, (a) / who revived and recognized the Jain doctrine (b) / and established rules for their monastic order. (c) / No error (d).",
        options: ["A) a", "B) b", "C) c", "D) No error"],
        correct: 1,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Amit has been deceiving Mona (a) / for many years but she (b) / has not still tumbled to it, (c) / No error (d).",
        options: ["A) a", "B) b", "C) c", "D) No error"],
        correct: 2,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: A major contribution of Mathura sculptors (a) / of that period were the creation and popularization (b) / of the Buddha's image in human form. (c) / No error (d).",
        options: ["A) a", "B) b", "C) c", "D) No error"],
        correct: 1,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: Although I was _______ of his plans, I encouraged him, because there was no one else who was willing to help.",
        options: ["A) sceptical", "B) remorseful", "C) fearful", "D) excited"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: You have no business to _______ pain on a weak and poor person.",
        options: ["A) inflict", "B) put", "C) direct", "D) force"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: Her uncle died in a car accident. He was quite rich. She suddenly _______ all her uncle's money.",
        options: ["A) succeeded", "B) caught", "C) gave", "D) inherited"],
        correct: 3,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: There was a major accident. The plane crashed. The pilot _______ did not see the tower.",
        options: ["A) likely", "B) probably", "C) scarcely", "D) hurriedly"],
        correct: 1,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: The car we were travelling in _______ a mile from home.",
        options: ["A) broke off", "B) broke down", "C) broke into", "D) broke up"],
        correct: 1,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Reading Comprehension:\nConsider the following statements:\n1. India's rich cultural heritage prevents India from surging ahead to become an active partner in the global economy.\n2. By and large, India's youth still believe in a thrifty lifestyle.\nWhich of the statements given above is/are correct based on the passage?",
        options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 3,
        topic: "English - Comprehension",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What is the approximate number of people in India who are in the age group 15-25 years according to the passage's demographics?",
        options: ["A) 500 million", "B) 350 million", "C) 210 million", "D) 180 million"],
        correct: 3,
        topic: "English - Comprehension",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In the recent past, which sector has witnessed a phenomenal growth?",
        options: ["A) Heavy industry", "B) Service industry", "C) Petrochemical industry", "D) Textile industry"],
        correct: 1,
        topic: "English - Comprehension",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following statements:\n1. Rising consumption demand will retard economic growth.\n2. India's youth are its greatest opportunity as well as threat.\nWhich of the statements given above is/are correct?",
        options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 1,
        topic: "English - Comprehension",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following statements:\n1. Information Technology sector provides a relatively large proportion of jobs in India.\n2. In the coming decade only uneducated youth will remain deprived of employment opportunity.\nWhich of the statements given above is/are correct?",
        options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 3,
        topic: "English - Comprehension",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: Although I was _______ of his plans, I encouraged him, because there was no one else who was willing to help.",
        options: ["A) sceptical", "B) remorseful", "C) fearful", "D) excited"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: You have no business to _______ pain on a weak and poor person.",
        options: ["A) inflict", "B) put", "C) direct", "D) force"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: Her uncle died in a car accident. He was quite rich. She suddenly _______ all her uncle's money.",
        options: ["A) succeeded", "B) caught", "C) gave", "D) inherited"],
        correct: 3,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: There was a major accident. The plane crashed. The pilot _______ did not see the tower.",
        options: ["A) likely", "B) probably", "C) scarcely", "D) hurriedly"],
        correct: 1,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: The car we were travelling in _______ a mile from home.",
        options: ["A) broke off", "B) broke down", "C) broke into", "D) broke up"],
        correct: 1,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Reading Comprehension:\nConsider the following statements:\n1. India's rich cultural heritage prevents India from surging ahead to become an active partner in the global economy.\n2. By and large, India's youth still believe in a thrifty lifestyle.\nWhich of the statements given above is/are correct based on the passage?",
        options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 3,
        topic: "English - Comprehension",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What is the approximate number of people in India who are in the age group 15-25 years according to the passage's demographics?",
        options: ["A) 500 million", "B) 350 million", "C) 210 million", "D) 180 million"],
        correct: 2,
        topic: "English - Comprehension",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In the recent past, which sector has witnessed a phenomenal growth?",
        options: ["A) Heavy industry", "B) Service industry", "C) Petrochemical industry", "D) Textile industry"],
        correct: 1,
        topic: "English - Comprehension",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following statements:\n1. Rising consumption demand will retard economic growth.\n2. India's youth are its greatest opportunity as well as threat.\nWhich of the statements given above is/are correct?",
        options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 1,
        topic: "English - Comprehension",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following statements:\n1. Information Technology sector provides a relatively large proportion of jobs in India.\n2. In the coming decade only uneducated youth will remain deprived of employment opportunity.\nWhich of the statements given above is/are correct?",
        options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 3,
        topic: "English - Comprehension",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A judge of Supreme Court of India can be removed from office by which / whom among the following?",
        options: ["A) Parliament by law", "B) Judges of supreme court by Majority", "C) President on a resolution by parliament", "D) President on his/her own discretion"],
        correct: 2,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Under which among the following articles, President has pardoning power?",
        options: ["A) Article 70", "B) Article 72", "C) Article 74", "D) Article 73"],
        correct: 1,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Who is empowered to revoke President's Rule?",
        options: ["A) The President", "B) The Parliament", "C) The Governor", "D) The State Legislative Assembly"],
        correct: 0,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The Constitution empowers a high court to issue writs under which Article?",
        options: ["A) Article 32", "B) Article 76", "C) Article 144", "D) Article 226"],
        correct: 3,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Who issues a notification for prorogation of the session in the state legislative assembly?",
        options: ["A) Chief Minister", "B) Governor", "C) Speaker", "D) Chairman"],
        correct: 1,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "How many number of members are nominated by the President to the Rajya sabha?",
        options: ["A) 20", "B) 18", "C) 12", "D) 15"],
        correct: 2,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which among the following is not a standing committee?",
        options: ["A) Public accounts committee", "B) Ethics committee", "C) Railway convention committee", "D) Business advisory committee"],
        correct: 2,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What among the following is NOT true about the Public Accounts Committee?",
        options: ["A) The committee was first set up in 1919", "B) It's main function is to audit the annual reports of CAG", "C) It consists of 15 Lok Sabha members and 7 Rajya Sabha members", "D) The term of the office of the Public Accounts Committee is one year"],
        correct: 0,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "National emergency is declared under which of the following articles?",
        options: ["A) Article 358", "B) Article 352", "C) Article 359", "D) Article 360"],
        correct: 1,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Among which of the followings are appointed by the Governor?",
        options: ["A) Advocate General", "B) Chief secretary of the State", "C) Vice-chancellors of universities", "D) All the above"],
        correct: 3,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Why is Carbon Monoxide a pollutant?",
        options: ["A) Makes nervous system inactive", "B) Reacts with haemoglobin", "C) It reacts with Oxygen", "D) It inhibits glycolysis"],
        correct: 1,
        topic: "Biology / Environment",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following animals is sanguinivorous?",
        options: ["A) Fruit-fly", "B) Mosquito", "C) House-fly", "D) Snail"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The number of chambers in a human heart is:",
        options: ["A) Two", "B) Three", "C) Four", "D) Five"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which is the heaviest organ of the human body?",
        options: ["A) Skin", "B) Liver", "C) Brain", "D) Bone"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What are the vegetative parts of a flower?",
        options: ["A) Sepals", "B) Petals", "C) Both 1 & 2", "D) None of these"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following give maximum energy after breaking down?",
        options: ["A) Fat", "B) Sugar", "C) Carbohydrate", "D) Protein"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What are plants without seeds having vascular tissue?",
        options: ["A) Gymnosperms", "B) Bryophytes", "C) Angiosperm", "D) Pteridophytes"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is not caused by bacteria?",
        options: ["A) Typhoid", "B) Tetanus", "C) Plague", "D) Chicken pox"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Through which of the following mechanisms genes control the activity of living organisms?",
        options: ["A) Photosynthesis", "B) Protein synthesis", "C) Vitamins", "D) Hormones"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Who gave the theory of Five Kingdom of Classification?",
        options: ["A) RH Whittaker", "B) Ernest Haeckel", "C) Copeland", "D) Carolus Linnaeus"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Narrow water area attached with a main land in the form of channels, known as \"Kayals\" are found in which among the following states of India?",
        options: ["A) Karnataka", "B) Maharashtra", "C) Kerala", "D) Tamil Nadu"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following agriculture practices is considered eco friendly?",
        options: ["A) Organic farming", "B) Cultivation of high yielding varieties", "C) Growing plants in glass houses", "D) Shifting cultivation"],
        correct: 0,
        topic: "Geography / Environment",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following lakes and their locations is incorrectly matched?",
        options: ["A) Loktak- Manipur", "B) Lonar- Maharashtra", "C) Chilika-Andhra Pradesh", "D) Roopkund- Uttarakhand"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The Idukki hydroelectric plant is on river:",
        options: ["A) Krishna", "B) Periyar", "C) Godavari", "D) Tungabhadra"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The lake which formed in front of the waterfall is known as by which of the following name?",
        options: ["A) Plunge-pool Lake", "B) Ox-bow lake", "C) Delta Lakes", "D) Alluvial fan Lakes"],
        correct: 0,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Bay of Bengal is connected with Palk Bay Through which of the following?",
        options: ["A) Adam's Bridge", "B) Mannar Island", "C) Palk Strait", "D) Portugal Bay"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which among the following matches of the Mangrove forest of India and their places are correct?\n1. Bhitarkanika- Odisha\n2. Sundarban- West Bengal\n3. Pichvaram- Tamil Nadu\n4. Coringa- Andhra Pradesh",
        options: ["A) 1 & 3", "B) 2 & 4", "C) 1, 2 & 4", "D) 1, 2, 3 & 4"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which tribal group is dominant in the 'Blue Mountains' of South India?",
        options: ["A) Todas", "B) Lepchas", "C) Lambadas", "D) Chenchus"],
        correct: 0,
        topic: "Geography / Demographics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which among the following matches of Doabs of the Punjab Haryana plains and their location between rivers are correct?\n1. Bari Doab- Between Beas and Ravi\n2. Bist Doab- Between Beas and Satluj\n3. Rechna Doab- Between Ravi and Chenab\n4. Chaj Doab- Between Chenab and Jhelum",
        options: ["A) 1 & 4", "B) 1, 2 & 3", "C) 2, 3 & 4", "D) 1, 2, 3 & 4"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which among the following states of India have common borders with Pakistan?\n1. Jammu and Kashmir\n2. Punjab\n3. Rajasthan\n4. Gujarat",
        options: ["A) 1 & 2", "B) 1, 2 & 3", "C) 1, 3 & 4", "D) 1, 2, 3 & 4"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The actual flow of electrons which constitute the current is from-",
        options: ["A) Negative to positive terminal", "B) Positive to negative terminal", "C) Flow at random", "D) None of the above"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In case of negative work, what is the angle between the force and displacement?",
        options: ["A) 0 degree", "B) 45 degree", "C) 90 degree", "D) 180 degree"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In which sound travels faster?",
        options: ["A) Gas", "B) Liquid", "C) Solid", "D) None of these"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "At the time of short circuit, then current in the circuit?",
        options: ["A) Vary continuously", "B) Increases heavily", "C) Decreases substantially", "D) Does not change"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What is the minimum height of a plane mirror to see the full size image of a person?",
        options: ["A) The height of a person", "B) Half the height of a person", "C) One-fourth the height of the person", "D) Double the height of the person"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is not the unit of energy?",
        options: ["A) Joule", "B) Newton-metre", "C) Kilowatt", "D) Kilowatt hour"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which instrument is uses to measure quantities of heat?",
        options: ["A) Calipers", "B) Barometer", "C) Calorimeter", "D) Electro metre"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The bending of light when it passes around a corner or a slit is due to:",
        options: ["A) Reflection", "B) Refraction", "C) Diffraction", "D) Total internal reflection"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Potential is measured in:",
        options: ["A) Watt", "B) Joule", "C) Joule/coulomb", "D) Newton-second"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Angle of friction and angle of repose are:",
        options: ["A) Equal to each other", "B) Not to each other", "C) Proportional to each other", "D) None of these"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "If the distance between two masses is doubled the gravitational attraction between them:",
        options: ["A) Is doubled", "B) Is reduced to half", "C) Becomes four times", "D) Is reduced to quarter"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The escape velocity from the surface of the earth does not depend on:",
        options: ["A) Mass of the earth", "B) Value of G", "C) Radius of the earth", "D) Mass of the body"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A rectifier is an electron device used to convert?",
        options: ["A) Alternative current into direct", "B) Direct current into alternating current", "C) Sinusoidal pulse into square pulse", "D) None of these"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "SONAR is based on the principle of:",
        options: ["A) Resonance", "B) Reverberation", "C) Echo", "D) None of these"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sound waves in air are _____ waves.",
        options: ["A) Radio", "B) Transverse", "C) Longitudinal", "D) Electromagnetic"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "At upper atmosphere, an astronaut feels:",
        options: ["A) Extremely hot", "B) Slightly hotter", "C) Extremely cool", "D) Slightly cooler"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Metal tea pots have wooden handles because:",
        options: ["A) Wood is bad conductor of heat", "B) It prevents electric shock", "C) It gives beauty to the pots", "D) It is hygienic"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The image formed on retina of a human eye is:",
        options: ["A) Virtual and inverted", "B) Virtual and erect", "C) Real and erect", "D) Real and inverted"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In electric supply lines in India, which parameter is kept constant?",
        options: ["A) Voltage", "B) Current", "C) Frequency", "D) Power"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The lens used in a simple microscope is:",
        options: ["A) Concave", "B) Convex", "C) Cylindrical", "D) None of these"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following statements:\n1. Under the Government of India Act, 1919, the Indian Legislature was made more representative and for the first time bicameral.\n2. The Government of India Act, 1935, prescribed a federation taking the Provinces and the Indian States as units.\nWhich of the statements given above is/are correct?",
        options: ["A) Only 1", "B) Only 2", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 2,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following are the principal features of the Government of India Act, 1919?\n1. Introduction of dyarchy in the executive government of the Provinces.\n2. Introduction of separate communal electorates for Muslims.\n3. Devolution of legislative authority by the Centre to the Provinces.\n4. Expansion and reconstitution of Central and Provincial Legislatures.",
        options: ["A) 1, 2 and 3", "B) 2, 3 and 4", "C) 1, 2 and 4", "D) 1, 3 and 4"],
        correct: 3,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the following statements:\n1. The first Public Service Commission in India was set up in the year 1926, on the recommendation of the Lee Commission.\n2. The Government of India Act, 1935, provided for setting up of public service commissions at both the federal and provincial levels.\nWhich of the statements is/are correct?",
        options: ["A) Only 1", "B) Only 2", "C) Both 1 and 2", "D) Neither 1 nor 2"],
        correct: 2,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following Acts provided the setting up of a Board of Control in Britain, through which the British Government could fully control the British East India Company's civil, military and revenue affairs in India?",
        options: ["A) Regulating Act of 1773", "B) Pitt's India Act of 1784", "C) Charter Act of 1833", "D) Government of India Act of 1858"],
        correct: 1,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match list I with List II:\nAct 1935, Act 1909, Act 1919, Act 1858\nProvisions: 1. Transfer of power to Crown, 2. Dominion status, 3. Provincial autonomy, 4. Separate electorate for Muslims, 5. Dyarchy in States.",
        options: ["A) A-1, B-4, C-2, D-3", "B) A-3, B-5, C-4, D-1", "C) A-1, B-5, C-4, D-3", "D) A-3, B-4, C-2, D-1"],
        correct: 1,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Partially responsible governments in the provinces were established under which one of the following Acts?",
        options: ["A) The Government of India Act, 1919", "B) The Government of India Act, 1935", "C) Indian Councils Act, 1909", "D) Indian Councils Act, 1892"],
        correct: 0,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The initial idea of recruitment on merit principle can be traced to the:",
        options: ["A) Lee Commission", "B) Macaulay Committee", "C) Islington Commission", "D) Maxwell Committee"],
        correct: 1,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "During the period of British rule in India, the rules made under which one of the following were known as the Devolution Rules?",
        options: ["A) Government of India Act, 1919", "B) Indian Councils Act, 1909", "C) Indian Councils Act, 1892", "D) Government of India Act, 1935"],
        correct: 0,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following pairs is correctly matched regarding the Acts?",
        options: ["A) Government of India Act, 1935 : Provincial autonomy", "B) Indian councils Act, 1909 : Responsible government", "C) Government of India Act, 1909 : Dyarchy in States", "D) India councils Act, 1982 : Principle of Election"],
        correct: 0,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Assertion (A): Notwithstanding the introduction of Provincial Autonomy, the Government of India Act, 1935 retained control of the Central Government over the Provinces.\nReason (R): The Governor was required to act in his own discretion in certain matters under the control and directions of the Governor-General.",
        options: ["A) Both A and R are true and R is the correct explanation of A", "B) Both A and R are true but R is not the correct explanation of A", "C) A is true but R is false", "D) A is false but R is true"],
        correct: 0,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In the Federation established by the Act of 1935, residuary powers were given to the:",
        options: ["A) Federal Legislature", "B) Provincial Legislature", "C) Governor General", "D) Provincial Governor"],
        correct: 2,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match list I with list II:\nA. Government of India Act, 1858\nB. India councils Act, 1861\nC. Indian councils Act, 1909\nD. Government of India Act, 1919",
        options: ["A) A-1, B-4, C-2, D-3", "B) A-2, B-3, C-4, D-5 (Dyarchy)", "C) 1858->Sec of State, 1861->Devolution, 1909->Morley Minto, 1919->Dyarchy", "D) None of these"],
        correct: 2,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The Government of India Act, 1919, was based upon:",
        options: ["A) Morley-Minto Reforms", "B) Montague-Chelmsford Report", "C) Ramsay McDonald Award", "D) Nehru Report"],
        correct: 1,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Under which one of the following Acts, was the Communal Electorate System introduced by the British in India, for the first time?",
        options: ["A) Government of India Act, 1909", "B) Government of India Act, 1919", "C) Indian Councils Act of 1861", "D) Indian Councils Act of 1892"],
        correct: 0,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What were the salient features of the Government of India Act, 1935?\n1. Abolition of Council of India\n2. Dyarchy at the Centre\n3. Abolition of Diarchy in the States\n4. Establishment of Federal Court",
        options: ["A) 2 and 3", "B) 1, 2 and 3", "C) 1, 3 and 4", "D) 1, 2, 3 and 4"],
        correct: 3,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match List I with List II:\nFederal scheme -> 1935\nDyarchy in provincial gov -> 1919\nCommunal representation -> 1909\nRigid centralization -> 1861",
        options: ["A) A-2, B-1, C-4, D-3", "B) A-3, B-4, C-1, D-2", "C) A-2, B-4, C-1, D-3", "D) A-3, B-1, C-4, D-2"],
        correct: 1,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Who among the following was the Finance Minister of India in the Interim Government during 1946-1947?",
        options: ["A) R.K. Shanmukham Chetty", "B) John Mathai", "C) Liaquat Ali Khan", "D) Chintamanrao Deshmukh"],
        correct: 2,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following Acts laid the foundation of the British Administration in India?",
        options: ["A) Regulating Act, 1773", "B) Pitt's India Act, 1784", "C) Indian Councils Act, 1861", "D) Indian Councils Act, 1892"],
        correct: 0,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match List I with List II (Provisions to Acts):\nGovernor General of Bengal as India -> 1833\nDyarchy in Indian gov -> 1919\nAll India Fed / Prov Autonomy -> 1935\nControl transferred to British Crown -> 1858",
        options: ["A) A-1, B-4, C-3, D-2", "B) A-2, B-3, C-4, D-1", "C) A-1, B-3, C-4, D-2", "D) A-2, B-4, C-3, D-1"],
        correct: 2,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Who among the following was the first Law Minister of India?",
        options: ["A) Jawahar Lal Nehru", "B) Maulana Abul Kalam Azad", "C) Dr. BR Ambedkar", "D) T Krishnamachari"],
        correct: 2,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "With reference to the period of British Rule in India, Indian Statutory Commission is popularly known as:",
        options: ["A) Cabinet Mission", "B) Hunter Commission", "C) Sadlar Commission", "D) Simon Commission"],
        correct: 3,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "During the British Rule in India, who was the first Indian to be appointed as Law Member of the Governor General's Council?",
        options: ["A) Raja Kishori Lal Goswami", "B) Motilal Nehru", "C) Satyendra Sinha", "D) Tej Bahadur Sapru"],
        correct: 2,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The human heart is:",
        options: ["A) Neurogenic heart", "B) Myogenic heart", "C) Pulsating heart", "D) Ampullary heart"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spermology is the study of:",
        options: ["A) Seed", "B) Leaf", "C) Fruit", "D) Pollen grain"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Who is known as the father of Zoology?",
        options: ["A) Darwin", "B) Aristotle", "C) Lamark", "D) Theophrastus"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Animal without red blood cells:",
        options: ["A) Frog", "B) Earthworm", "C) Snake", "D) Peacock"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The energy released by 1 gram of glucose is:",
        options: ["A) 6 kcal", "B) 4 kcal", "C) 5 kcal", "D) 3 kcal"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Chambered heart occurs in:",
        options: ["A) Leech", "B) Earthworm", "C) Snail", "D) Cockroach"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The corner of the cells of collenchyma tissue in plant are thickened due to deposition of:",
        options: ["A) Lignin and suberin", "B) Suberin and cutin", "C) Cellulose and pectin", "D) Chitin and lignin"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Some species of which of the below kinds of organisms are employed as biopesticides?\n1. Bacteria\n2. Fungi\n3. Flowering plants",
        options: ["A) 1 only", "B) 2 and 3 only", "C) 1 and 3 only", "D) 1, 2 and 3"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A comb run through one's dry hair attracts small bits of paper. This is due to:",
        options: ["A) Comb is a good conductor", "B) Paper is a good conductor", "C) The atoms in the paper get polarized by the charged comb", "D) The comb possesses magnetic properties"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The value of electric permittivity of free space is:",
        options: ["A) 9×10⁹ NC²/m²", "B) 8.85×10⁻¹² Nm²/C²sec", "C) 8.85×10⁻¹² C²/Nm²", "D) 9×10⁹ C²/Nm²"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Two electrons are separated by a distance of 1A. What is the coulomb force between them?",
        options: ["A) 2.3×10⁻⁸ N", "B) 4.6×10⁻⁸ N", "C) 1.5×10⁻⁸ N", "D) None of these"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Identify the wrong statement. Coulomb's law correctly describes the electric force that:",
        options: ["A) Binds the electrons of an atom to its nucleus", "B) Binds the protons and neutrons in the nucleus of an atom", "C) Binds atoms together to form molecules", "D) Binds atoms and molecules together to form solids"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "At a certain distance from a point charge the electric field is 500 V/m and the potential is 3000 V. What is this distance?",
        options: ["A) 6m", "B) 12m", "C) 36m", "D) 144m"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Pick out the statement which is incorrect:",
        options: ["A) The electric field lines forms closed loop", "B) Field lines never intersect", "C) The tangent drawn to a line of force represents the direction of electric field", "D) A negative test charge experiences a force opposite to the direction of the field"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "An electron is moving towards x-axis. An electric field is along y-direction then path of electron is:",
        options: ["A) Circular", "B) Elliptical", "C) Parabola", "D) None of these"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What is immaterial for an electric fuse wire?",
        options: ["A) Its specific resistance", "B) Its radius", "C) Its length", "D) Current flowing through it"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The direction of magnetic lines of forces close to a straight conductor carrying current will be:",
        options: ["A) Along the length of the conductor", "B) Radially outward", "C) Circular in a plane perpendicular to the conductor", "D) Helical"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A current I flows along the length of an infinitely long, straight and thin-walled pipe. Then:",
        options: ["A) The magnetic field at all points inside is the same but not zero", "B) The magnetic field at any point inside the pipe is zero", "C) The magnetic field is zero only on the axis of the pipe", "D) The magnetic field is different at different points inside"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The current is flowing in south direction along a power line. The direction of magnetic field above the power line (Neglecting earth's field) is:",
        options: ["A) South", "B) East", "C) North", "D) West"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A positive charge is moving towards an observer. The direction of magnetic induction is:",
        options: ["A) Clockwise", "B) Anticlockwise", "C) Right", "D) Left"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A particle is moving in a uniform magnetic field, then:",
        options: ["A) Its momentum changes but total energy remains the same", "B) Both momentum and total energy remain the same", "C) Both will change", "D) Total energy changes but momentum remains the same"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The magnetic field on the axis of a long solenoid having n turns per unit length and carrying a current I is:",
        options: ["A) μ₀ni", "B) μ₀n²i", "C) μ₀ni²", "D) None of the above"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The force between two parallel current carrying wires is independent of:",
        options: ["A) Their distance of separation", "B) The length of the wires", "C) The magnitude of currents", "D) The radii of the wires"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
];

// ── QUESTION BANK 8 ─────────────────────────────────────────────────────────
const QUESTION_BANK_8 = [
  {
        q: "DEBONAIR (Synonym)",
        options: ["A) Bed-ridden", "B) Candid", "C) Elegant", "D) Thrifty"],
        correct: 2,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "TO ASSUAGE (Synonym)",
        options: ["A) To assume", "B) To forget", "C) To resolve", "D) To mitigate"],
        correct: 3,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "TO BROWBEAT (Synonym)",
        options: ["A) To bully", "B) To chase", "C) To give a hint", "D) To revive old friendship"],
        correct: 0,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "BEE IN ONE'S BONNET (Idiom / Synonym)",
        options: ["A) Sickness", "B) Obsession", "C) Misery", "D) Freshness"],
        correct: 1,
        topic: "English - Idioms / Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "THE WORSE FOR WEAR (Idiom / Synonym)",
        options: ["A) Worrisome", "B) Financially poor", "C) Hostile", "D) Shabby from use"],
        correct: 3,
        topic: "English - Idioms / Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "INORDINATE (Antonym)",
        options: ["A) Distant", "B) Facile", "C) Moderate", "D) Attractive"],
        correct: 2,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "REDOUBTABLE (Antonym)",
        options: ["A) Truthful", "B) Crafty", "C) Widely travelled", "D) Ordinary"],
        correct: 3,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "CONSANGUINE (Antonym)",
        options: ["A) Of different kind", "B) Invisible", "C) Urbane", "D) Untenanted"],
        correct: 0,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "ON THE BLINK (Antonym)",
        options: ["A) Apologetically", "B) Blindly", "C) Legally", "D) In working order"],
        correct: 3,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "PREDILECTION (Antonym)",
        options: ["A) Analogy", "B) Anticlimax", "C) Antipathy", "D) Argument"],
        correct: 2,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nP: way to fuel growth\nQ: economists argue that\nR: and alleviate poverty\nS: free trade is a magic bullet - the quickest",
        options: ["A) Q-P-S-R", "B) R-S-P-Q", "C) Q-S-P-R", "D) R-P-S-Q"],
        correct: 2,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nP: maestro appeared to be enjoying every bit of it\nQ: and followed every composition the\nR: thunderous applause from\nS: an appreciative audience preceded",
        options: ["A) P-Q-S-R", "B) R-S-Q-P", "C) P-S-Q-R", "D) R-Q-S-P"],
        correct: 1,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nP: farmers to smoke their fields during\nQ: in view the prevailing weather conditions\nR: agricultural experts have advised\nS: the night to protect vegetables from cold",
        options: ["A) S-R-P-Q", "B) Q-P-R-S", "C) S-P-R-Q", "D) Q-R-P-S"],
        correct: 3,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nP: stressful or joyful\nQ: with the belief in the evanescence of life itself\nR: necessary to rise above the situations\nS: and in the philosophical of the purpose of life",
        options: ["A) R-P-Q-S", "B) Q-S-R-P", "C) R-S-Q-P", "D) Q-P-R-S"],
        correct: 0,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sentence Reordering:\nP: and development on the other affects\nQ: in the relationship between death and birth rates on the one hand\nR: but the age structure of the population\nS: not just the rate of population growth",
        options: ["A) S-R-Q-P", "B) Q-P-S-R", "C) S-P-Q-R", "D) Q-R-S-P"],
        correct: 1,
        topic: "English - Jumbled Sentences",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: An unit is an abstract idea. (a) / defined either by reference to (b) / a randomly chosen material standard or to a natural phenomenon. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) No error"],
        correct: 0,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Microwaves are the principle carriers (a) / of television, telephone and data transmissions (b) / between stations on earth and between the earth and satellites. (c) / No error (d).",
        options: ["A) a", "B) b", "C) c", "D) No error"],
        correct: 0,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Mahavira was an advocate of nonviolence and vegetarianism, (a) / who revived and recognized the Jain doctrine (b) / and established rules for their monastic order. (c) / No error (d).",
        options: ["A) a", "B) b", "C) c", "D) No error"],
        correct: 2,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Amit has been deceiving Mona (a) / for many years but she (b) / has not still tumbled to it, (c) / No error (d).",
        options: ["A) a", "B) b", "C) c", "D) No error"],
        correct: 2,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: A major contribution of Mathura sculptors (a) / of that period were the creation and popularization (b) / of the Buddha's image in human form. (c) / No error (d).",
        options: ["A) a", "B) b", "C) c", "D) No error"],
        correct: 1,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },{
        q: "Choose the word opposite in meaning to the given word: OPAQUE",
        options: ["A) Hazy", "B) Transparent", "C) Hostile", "D) Adamant"],
        correct: 1,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Choose the word opposite in meaning to the given word: ENLARGE",
        options: ["A) Improve", "B) Escalate", "C) Increase", "D) Condense"],
        correct: 3,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Choose the word opposite in meaning to the given word: SCANTY",
        options: ["A) Humble", "B) Plentiful", "C) Easy", "D) Hopeful"],
        correct: 1,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Choose the word opposite in meaning to the given word: SMART",
        options: ["A) Elegant", "B) Simple", "C) Huge", "D) Ugly"],
        correct: 3,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Choose the word opposite in meaning to the given word: MIGHTY",
        options: ["A) Lazy", "B) Strong", "C) Powerful", "D) Insignificant"],
        correct: 3,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Choose the word similar in meaning to the given word: NEPOTISM",
        options: ["A) Favoritism", "B) Carefulness", "C) Honesty", "D) Loyalty"],
        correct: 0,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Choose the word similar in meaning to the given word: LIBERAL",
        options: ["A) Narrow-minded", "B) Tolerant", "C) Miser", "D) Educated"],
        correct: 1,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Choose the word similar in meaning to the given word: AFFILIATE",
        options: ["A) Control", "B) Associate", "C) Separate", "D) Destroy"],
        correct: 1,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Choose the word similar in meaning to the given word: DYNAMIC",
        options: ["A) Vigorous", "B) Careless", "C) Weak", "D) Lazy"],
        correct: 0,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Choose the word similar in meaning to the given word: IRONIC",
        options: ["A) Honest", "B) Flexible", "C) Sarcastic", "D) Tasty"],
        correct: 2,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Select the meaning of the Idiom: Make up one's mind",
        options: ["A) To achieve", "B) To decide", "C) To pretend", "D) To lie"],
        correct: 1,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Select the meaning of the Idiom: Our PM is received with open arms wherever he goes",
        options: ["A) Harmoniously", "B) Promptly", "C) Honourably", "D) Warmly"],
        correct: 3,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Select the meaning of the Idiom: Up in arms",
        options: ["A) To be nervous", "B) To be rude", "C) To be angry", "D) To be defensive"],
        correct: 2,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Select the meaning of the Idiom: Touch and go",
        options: ["A) Unchanging", "B) Unimportant", "C) Undoubted", "D) Uncertain"],
        correct: 3,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Select the meaning of the Idiom: Unless you are above board in your dealings, you will not be able to win the trust of your clients.",
        options: ["A) Old and reckless", "B) Exceptionally talented", "C) Honest and frank", "D) Smart and deceptive"],
        correct: 2,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: The company has decided to _______ all UK operations after this year.",
        options: ["A) Seize", "B) Cease", "C) Prescribe", "D) Proscribe"],
        correct: 1,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: Aman and Raju _______ together for a long time.",
        options: ["A) Have lived", "B) Was lived", "C) Has lived", "D) Have been living"],
        correct: 3,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: The French _______ reputed to have a very good sense of humour.",
        options: ["A) Are", "B) Is", "C) Will", "D) Was"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: The terrorists were armed _______ machine guns.",
        options: ["A) By", "B) Of", "C) With", "D) For"],
        correct: 2,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: He was allowed to sleep _______ he had finished his homework.",
        options: ["A) Till", "B) After", "C) While", "D) Only"],
        correct: 1,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Select the appropriate homonym: The group of travellers were wonderstruck by the _______ of the coin.",
        options: ["A) Wait", "B) White", "C) Weight", "D) Wide"],
        correct: 2,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Select the appropriate homonym: The children enjoyed the _______ very much.",
        options: ["A) Feer", "B) Fair", "C) Fear", "D) Fere"],
        correct: 1,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Select the appropriate homonym: She could easily eat the _______ biryani by herself.",
        options: ["A) Hole", "B) Whole", "C) Haul", "D) Hall"],
        correct: 1,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Select the appropriate homonym: The goods were taken on a public _______.",
        options: ["A) Courier", "B) Carryer", "C) Carrier", "D) Carier"],
        correct: 2,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Select the appropriate homonym: The government has finally agreed to _______ the entertainment tax on the movie.",
        options: ["A) Wager", "B) Waive", "C) Waiver", "D) Web"],
        correct: 1,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: If you have asked me (a) / for the truth I would have told (b) / you at that time. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 0,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: If I will be the millionaire (a) / I would eradicate (b) / poverty from the country. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 0,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: A bird in hand (a) / is better than (b) / two in the bush. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 3,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: The opportunity to attain foundational literacy (a) / and pursue a honest livelihood (b) / must be viewed as basic right of every citizen. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 1,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Though there is progress (a) / for different Directions, (b) / why is there no brotherhood? (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 1,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What is the capital of Indonesia?",
        options: ["A) Jakarta", "B) Sumatra", "C) Nusantara", "D) Brunei"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sandwich Trench is in which ocean?",
        options: ["A) Pacific Ocean", "B) Indian Ocean", "C) Antarctic ocean", "D) Atlantic Ocean"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which river flows on the border of Zimbabwe and Zambia?",
        options: ["A) Congo", "B) Limpopo", "C) Zambezi", "D) Nile River"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which is the busiest port of India?",
        options: ["A) Cochin", "B) Kandla", "C) Mundra", "D) Port Blair"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Where in the world is Savanna type climate found?",
        options: ["A) India", "B) Sudan", "C) Argentina", "D) China"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which is the largest desert of North America?",
        options: ["A) Sonoran", "B) Mojave", "C) California", "D) Yuma"],
        correct: 0,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What does the Bablamendav Strait connect?",
        options: ["A) Djibouti - Yemen", "B) Red Sea - Indian Ocean", "C) Red Sea - Mediterranean Sea", "D) Mediterranean Sea - Atlantic Ocean"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Where is the world's largest diamond mine?",
        options: ["A) India", "B) Japan", "C) Russia", "D) America"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which river passes through most countries in the world?",
        options: ["A) Nile", "B) Danube", "C) Amazon", "D) Ganga"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which is the coldest layer of the atmosphere?",
        options: ["A) Mesosphere", "B) Thermosphere", "C) Ionosphere", "D) Troposphere"],
        correct: 0,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following constitutional articles regarding Panchayat was added by the 73rd Constitutional Amendment?",
        options: ["A) 243 to 243-T", "B) 244 to 244-P", "C) 243 to 243-O", "D) 243 to 243-ZA"],
        correct: 2,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The state which first accepted Panchayati Raj?",
        options: ["A) Rajasthan", "B) Bihar", "C) Gujarat", "D) Uttar Pradesh"],
        correct: 0,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which committee first recommended three-tier Panchayati Raj in India?",
        options: ["A) Ashok Mehta Committee", "B) Balwant Rai Mehta Committee", "C) Hanumanthaya Roy Committee", "D) Setalvad Committee"],
        correct: 1,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "MNREGA program was brought to implement which of the following articles of the Indian Constitution?",
        options: ["A) Article 43", "B) Article 45", "C) Article 47", "D) Article 50"],
        correct: 0,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What is the minimum age limit prescribed for a candidate to contest elections for Panchayati Raj Institution?",
        options: ["A) 18 years", "B) 21 years", "C) 25 years", "D) 30 years"],
        correct: 1,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Were the streets of the cities of Indus Valley Civilization?",
        options: ["A) Narrow and crooked", "B) Broad and straight", "C) Narrow and sloppy", "D) Slippery"],
        correct: 1,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Where was the huge bathroom (Great Bath) found?",
        options: ["A) Lothal", "B) Harappa", "C) Mohenjodaro", "D) Ropar"],
        correct: 2,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "With which metal were the people of Indus Valley Civilization unfamiliar?",
        options: ["A) Gold", "B) Iron", "C) Copper", "D) Bronze"],
        correct: 1,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "From which material were the houses of Indus Valley civilization made?",
        options: ["A) Wood", "B) Brick", "C) Stone", "D) Bamboo"],
        correct: 1,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which was the sacred animal of the Indus Valley Civilization?",
        options: ["A) Cow", "B) Elephant", "C) Humped bull", "D) Lion"],
        correct: 2,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Indus Valley Civilization was?",
        options: ["A) Perfume based", "B) Matriarch", "C) Patriarch", "D) Priest head with equal rights as parents"],
        correct: 1,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following are the specific characteristics of a child who drinks mother's milk as compared to a child who drinks bottle milk?\n1. He will be tall\n2. It will have more resistance to diseases\n3. It contains more protein and vitamins\n4. There will be abnormal increase in his height",
        options: ["A) 1,2,3", "B) 1,2,4", "C) 1,3,4", "D) 2,3,4"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which part of blood in human body resists diseases?",
        options: ["A) RBC", "B) WBC", "C) Plasma", "D) Fat"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Is it a disease related to respiratory system?",
        options: ["A) Beri Beri", "B) Choline", "C) Arthritis", "D) Influenza"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "When does the heart of a human embryo start beating?",
        options: ["A) In the first week of its development", "B) In the third week of its development", "C) In the fourth week of its development", "D) In the sixth week of its development"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In case of test tube baby:",
        options: ["A) The growth of the embryo takes place in the test tube", "B) Fertilization takes place inside the test tube", "C) Fertilization occurs outside the mother's body", "D) Unfertilized egg changes inside the test tube"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following vitamins is considered a hormone?",
        options: ["A) Vitamin A", "B) Vitamin B", "C) Vitamin C", "D) Vitamin D"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "At what age do the enzymes rennin and lactase required for digesting milk disappear in the human body?",
        options: ["A) 2", "B) 3", "C) 5", "D) 8"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "If the temperature of air increases, its ability to absorb water vapor will:",
        options: ["A) Decreases", "B) Increases", "C) First decreases and then increases", "D) Has no effect"],
        correct: 1,
        topic: "Geography / Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Cork is obtained from which of the following trees?",
        options: ["A) Albergia", "B) Cedars", "C) Quercus", "D) Argymon"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Endothermic reactions are those in which:",
        options: ["A) Heat is evolved", "B) Heat is absorbed", "C) Temperature increases", "D) Light is produced"],
        correct: 1,
        topic: "Chemistry",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Ohm's law is obeyed in?",
        options: ["A) A metallic conductor", "B) A semi conductor", "C) An electron tube", "D) In all of the above"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The gate which is called universal gate is?",
        options: ["A) OR gate", "B) NOR gate", "C) NOT gate", "D) AND gate"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In an AC circuit, value of v and i are v = 100sin(100t) volt and i = 100 sin(100t + π/3) mA, then energy-decay in the circuit is:",
        options: ["A) 10⁴ watt", "B) 10 watt", "C) 2.5 watt", "D) 5 watt"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following relation is correct?",
        options: ["A) F = q(V × B)", "B) F = (V × B)", "C) F = q(V/B)", "D) F = qVB"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Unit of specific heat is:",
        options: ["A) Joule/kgK", "B) J/°C", "C) J/Kg", "D) erg/kg°C"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is not the unit of speed and velocity?",
        options: ["A) m/sec", "B) foot/sec", "C) cm/sec", "D) gm/sec"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match list I with list II:\na. Solid angle 1. Pascal\nb. Impulse 2. Steradian\nc. Viscosity 3. Newton-sec\nd. Pressure 4. Pascal-sec\n(Codes: A, B, C, D)",
        options: ["A) 2, 4, 3, 1", "B) 2, 3, 4, 1", "C) 1, 4, 3, 2", "D) 1, 3, 4, 2"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Dimensional formula of Planck's constant:",
        options: ["A) M¹L²T⁻¹", "B) M²LT⁻¹", "C) MLT⁻²", "D) None of these"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which is a vector quantity in the following?",
        options: ["A) Time", "B) Momentum", "C) Volume", "D) Density"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "If displacement of a particle is zero then the distance travelled by the particle is:",
        options: ["A) Zero", "B) Negative", "C) Not zero", "D) May or may not be zero"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "When a constant force is applied to a body it moves with uniform:",
        options: ["A) Speed", "B) Velocity", "C) Acceleration", "D) Momentum"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In vacuum all freely falling bodies have the same:",
        options: ["A) Speed", "B) Velocity", "C) Acceleration", "D) Force"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The gravitational and inertial masses of a body are:",
        options: ["A) Exactly equal", "B) Nearly equal", "C) Unrelated", "D) Unequal"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "If a man weights 12.5 kg on the moon how much will his weight on the earth:",
        options: ["A) 75kg", "B) 62.5kg", "C) 50kg", "D) 80kg"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "When a drop of oil is allowed to touch the surface of water, the drop of oil will:",
        options: ["A) Get mixed with water", "B) Spread out in thin film over surface", "C) Retain its spherical shape", "D) Shin in bottom"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The force of attraction between like molecules is called:",
        options: ["A) Diffusion", "B) Cohesion", "C) Adhesion", "D) Surface tension"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following relation is not correct:",
        options: ["A) W=JH", "B) H=W/J", "C) H=WJ", "D) J=W/H"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A glacier on a mountain will melt earlier:",
        options: ["A) From bottom", "B) From top", "C) From both sides", "D) From any side"],
        correct: 0,
        topic: "Geography / Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Good absorbers of heat are:",
        options: ["A) Highly polished", "B) Non-emitter of heat", "C) Poor emitter of heat", "D) Good emitter of heat"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
   {
        q: "A man runs towards a mirror at a speed 15 m/s. The speed of the image relative to the man is:",
        options: ["A) 15 ms⁻¹", "B) 30 ms⁻¹", "C) 35 ms⁻¹", "D) 20 ms⁻¹"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A 2.0 cm tall object is placed 15 cm in front of a concave mirror of focal length 10 cm. What is the size and nature of the image?",
        options: ["A) 4 cm, real", "B) 4 cm, virtual", "C) 1.0 cm, real", "D) None of these"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A virtual image larger than the object can be obtained by:",
        options: ["A) Concave mirror", "B) Convex mirror", "C) Plane mirror", "D) Concave lens"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A light wave has a frequency of 4×10¹⁴ Hz and a wavelength of 5×10⁻⁷ metres in a medium. The refractive index of the medium is:",
        options: ["A) 1.5", "B) 1.33", "C) 1.0", "D) 0.66"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "White light is incident normally on a glass slab. Inside the glass slab:",
        options: ["A) Red light travels faster than other colours", "B) Violet light travels faster than other colours", "C) Yellow light travels faster than other colours", "D) All colours travel with the same speed"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      }, {
        q: "Two identical conducting balls A and B have positive charges q₁ and q₂ respectively. But q₁ ≠ q₂. The balls are brought together so that they touch each other and then kept in their original positions. The force between them is:",
        options: [
          "A) Less than that before the balls touched",
          "B) Greater than that before the balls touched",
          "C) Same as that before the balls touched",
          "D) Zero"
        ],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Two charged spherical conductors of radii R₁ and R₂ are connected by a wire. Then the ratio of surface charge densities of the spheres (σ₁ / σ₂) is:",
        options: ["A) R₁ / R₂", "B) R₂ / R₁", "C) √(R₁ / R₂)", "D) R₁² / R₂²"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "One metallic sphere A is given positive charge whereas another identical metallic sphere B of exactly same mass as of A is given equal amount of negative charge. Then:",
        options: [
          "A) Mass of A and mass of B still remain equal",
          "B) Mass of A increases",
          "C) Mass of B decreases",
          "D) Mass of B increases"
        ],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "If 10¹⁰ electrons are acquired by a body every second, the time required for the body to get a total charge of 1 C will be:",
        options: ["A) Two hours", "B) Two days", "C) Two years", "D) 20 years"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Two point charges +3µC and +8µC repel each other with a force of 40N. If a charge of -5µC is added to each of them, then the force between them will become:",
        options: ["A) -10 N", "B) +10 N", "C) +20 N", "D) -20 N"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is the highest peak of Andaman and Nicobar?",
        options: ["A) Port Blair", "B) Mount Diyobli", "C) Saddle Peak", "D) Indira Point"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Ranjit Sagar artificial lake is situated on which river?",
        options: ["A) Luni River", "B) Ravi River", "C) Chenab River", "D) Godavari River"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Palghat Pass connects which two places?",
        options: ["A) Pallakkad - Coimbatore", "B) Koyattam - Madurai", "C) Kakinada - Marakanam", "D) Kotopuram - Kollam"],
        correct: 0,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which soil is called barren soil? (ऊसर मिट्टी)",
        options: ["A) Saline soil", "B) Deltatic soil", "C) Desert soil", "D) Forest soil"],
        correct: 0,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which state of India is the leader in tobacco production?",
        options: ["A) Maharashtra", "B) Madhya Pradesh", "C) Andhra Pradesh", "D) Gujarat"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following ports is known as co-operative port?",
        options: ["A) Jawaharlal Nehru", "B) K. Kamaraj", "C) Tuticorin", "D) Newmangaluru"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Shora and Bonda are the main tribes living in which state?",
        options: ["A) Andhra Pradesh", "B) Orissa", "C) Telangana", "D) Tamil Nadu"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Balghat in Madhya Pradesh is famous for the production of which mineral?",
        options: ["A) Bauxite", "B) Copper", "C) Manganese", "D) Tungsten"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which is the farthest galaxy from our solar system?",
        options: ["A) Wiliam 1", "B) Andromeda", "C) HD 1", "D) Lymen alpha blobs"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Lapies Erosional landform is the example of which of the following?",
        options: ["A) River", "B) Wind", "C) Sea", "D) Under ground water"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Pertusis Disease is caused by which of the given agent?",
        options: ["A) Protozoa", "B) Bacteria", "C) Virus", "D) Fungus"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Anthophobia is the fear of which of the given option?",
        options: ["A) Cats", "B) Water", "C) Fruits", "D) Flowers"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is the largest phylum in the world?",
        options: ["A) Cyclostomata", "B) Arthopoda", "C) Mollusca", "D) Porifera"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is the example of bryophyte?",
        options: ["A) Cladophora", "B) Horstail", "C) Marchantia", "D) Thuja"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Pollination by ant is called?",
        options: ["A) Opiophily", "B) Myrmecophily", "C) Ornithophily", "D) Entomophily"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Neolithic site burjhome is located in which place?",
        options: ["A) Gujarat", "B) Tamil Nadu", "C) Bihar", "D) Jammu & Kashmir"],
        correct: 3,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In which mandala of the Rig Veda are learned women (Apala, Ghosha, Sikta, Visvara) mentioned?",
        options: ["A) Third Mandal", "B) Seventh Mandal", "C) Eight Mandal", "D) Ninth Mandal"],
        correct: 2,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What was pasture land called in Vedic times?",
        options: ["A) Khilya", "B) Urvara", "C) Dhanya", "D) Dhanva"],
        correct: 0,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "How many times is the word agriculture mentioned in the Rigvedic period?",
        options: ["A) 4", "B) 24", "C) 3", "D) 1"],
        correct: 1,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Whom do the eyes of the Vedas represent?",
        options: ["A) Nirukta", "B) Grammar", "C) Education", "D) Astrology"],
        correct: 3,
        topic: "History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What separates the Strait of Bab el Mandeb?",
        options: ["A) Java- Sumatra", "B) Iran- Oman", "C) Djibuti - Yaman", "D) Indonesia - Malaysia"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is Saltiest lake of the world?",
        options: ["A) Dead Sea", "B) Lake Vangolu", "C) Caspian Sea", "D) Baikal"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which is the longest lake of the world?",
        options: ["A) Caspian Sea", "B) Victoria", "C) Tanganyika", "D) Superior"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Highest peak of Andeez mountain range?",
        options: ["A) Akankagua", "B) Metograsso", "C) Antiplano", "D) Pentagonia"],
        correct: 0,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Highest peak of Antarctica?",
        options: ["A) Pamar Peak", "B) MCMudro Peak", "C) Mount Erabus", "D) Mount Vinson Massif"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following country have an unwritten constitution?",
        options: ["A) USA", "B) UK", "C) India", "D) Pakistan"],
        correct: 1,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which part of Indian constitution deals with fundamental right?",
        options: ["A) Part I", "B) Part II", "C) Part III", "D) Part IV"],
        correct: 2,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Under which article of the constitution of India can the president of India be impeached?",
        options: ["A) Article 61", "B) Article 65", "C) Article 75", "D) Article 356"],
        correct: 0,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Article 1 of the constitution of India declares India as?",
        options: ["A) Federal State", "B) Quasi Federal State", "C) Unitary State", "D) Union of State"],
        correct: 3,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "By which one of the following constitutional amendments Delhi has become National Capital Region (NCR)?",
        options: ["A) 61st Amendments", "B) 69th Amendments", "C) 71st Amendments", "D) 79th Amendments"],
        correct: 1,
        topic: "Indian Polity",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Nuclear sizes are expressed in a unit named",
        options: ["A) Fermi", "B) Angstrom", "C) Newton", "D) Tesla"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The highest temperature which can be recorded by a medical mercury thermometer is",
        options: ["A) 37°C", "B) 100°C", "C) 38.7°C", "D) 98°C"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Ratio of specific heats for monatomic gas Y = Cp/Cv is equal to",
        options: ["A) 1.66", "B) 1.50", "C) 1.82", "D) 14.33"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Myopia a defect of eye can be corrected by using",
        options: ["A) Convex lens", "B) Concave lens", "C) Cylindrical lens", "D) All of these"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Type of glass used in making lenses and prism is",
        options: ["A) Flint glass", "B) Pyrex glass", "C) Crown glass", "D) Jena glass"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A red ribbon placed in green light will look:",
        options: ["A) Blue", "B) Black", "C) Green", "D) Orange"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Magnetic field is a:",
        options: ["A) Vector quantity", "B) Scalar quantity", "C) Scalar as well as vector quantity", "D) Neither vector nor scalar"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following is not a chemical source of electricity;",
        options: ["A) Dry cell", "B) Lead acid cell", "C) Daniel cell", "D) Dynamo"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following acid is used in a car battery?",
        options: ["A) HCI", "B) H2SO4", "C) NH2CI", "D) HNO3"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A DC motor can have a efficiency",
        options: ["A) Equal to 1", "B) Less than 1", "C) More than 1", "D) None of these"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
     ];

// ── QUESTION BANK 9 ─────────────────────────────────────────────────────────
const QUESTION_BANK_9 = [
  {
        q: "Human craving for comfort leads to anxiety. (Find the Antonym of 'craving')",
        options: ["A) Like", "B) Dislike", "C) Discomfort", "D) Complacency"],
        correct: 1,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "His writings on the subject are obscure. (Find the Antonym)",
        options: ["A) Murky", "B) Vague", "C) Obvious", "D) Uncertain"],
        correct: 2,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The achievements of the team have been monumental in the last ten years. (Find the Antonym)",
        options: ["A) Enormous", "B) Memorable", "C) Striking", "D) Unimpressive"],
        correct: 3,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "His frail appearance was considered a merit. (Find the Antonym)",
        options: ["A) Weak", "B) Sturdy", "C) Delicate", "D) Big"],
        correct: 2,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The novel depicts the hapless status of certain sections of society. (Find the Antonym)",
        options: ["A) Wretched", "B) Miserable", "C) Rural", "D) Fortunate"],
        correct: 3,
        topic: "English - Antonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Ravi told his friend that he had no intention to malign him. (Find the Synonym)",
        options: ["A) Benign", "B) Slander", "C) Praise", "D) Greet"],
        correct: 1,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Sheela appeared to be vexed. (Find the Synonym)",
        options: ["A) Clear", "B) Calm", "C) Displeased", "D) Uncomplicated"],
        correct: 2,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Do not hold any preconception about people. (Find the Synonym)",
        options: ["A) Notion", "B) Experiment", "C) Great Idea", "D) Conceit"],
        correct: 0,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "All mortal elements are impermanent. (Find the Synonym)",
        options: ["A) Temporal", "B) Immortal", "C) Never-Ending", "D) Divinely"],
        correct: 0,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The itinerary of the group's visit to the hills was given to everyone. (Find the Synonym)",
        options: ["A) Invitation", "B) Information", "C) Schedule", "D) Names"],
        correct: 2,
        topic: "English - Synonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Our greatest glory is (a) / not in never falling but in (b) / raising every time we fall. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 2,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Rahim was one of that (a) / selected for (b) / the award. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 0,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Sujini has met her old friend (a) / Guru before she shifted (b) / to Hyderabad two years ago (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 0,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: This monument happens (a) / to be one of the old monument (b) / in the city. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 1,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Amit told to Divya (a) / that he would come (b) / with a reward for her. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 0,
        topic: "English - Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idioms and Phrases: A queer fish",
        options: ["A) A strange person", "B) A good person", "C) An unlucky person", "D) A lucky person"],
        correct: 0,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idioms and Phrases: Eat like a bird",
        options: ["A) Eat very quickly", "B) Eat a lot", "C) Eat continuously", "D) Eat very little"],
        correct: 3,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idioms and Phrases: Lock horns",
        options: ["A) Be like a bull", "B) Argue about something", "C) Agree with some", "D) Think about the horns"],
        correct: 1,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idioms and Phrases: Early bird",
        options: ["A) Low flying", "B) Latest", "C) Ancient avian", "D) First arrival"],
        correct: 3,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idioms and Phrases: Be in the pink",
        options: ["A) To be very healthy", "B) To be very colourful", "C) To be very sad", "D) To be very rich"],
        correct: 2,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Homonyms: The villagers kept the _______ out, to collect the rain water.",
        options: ["A) Cruise", "B) Crus", "C) Cruse", "D) Crews"],
        correct: 0,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Homonyms: I find that students nowadays are not interested in _______ letters by hand.",
        options: ["A) Writing", "B) Righting", "C) Rating", "D) Rioting"],
        correct: 0,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Homonyms: The Princess firmly held the _______ in her hands.",
        options: ["A) Reign", "B) Rein", "C) Ran", "D) Rain"],
        correct: 0,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Homonyms: The room was very _______.",
        options: ["A) Quilt", "B) Quit", "C) Quite", "D) Quiet"],
        correct: 3,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Homonyms: Raghav had a good _______ for stage plays.",
        options: ["A) Trip", "B) Troupe", "C) Trope", "D) Troop"],
        correct: 1,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: The French _______ reputed to have a very good sense of humour.",
        options: ["A) Are", "B) Is", "C) Will", "D) Was"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: The terrorists were armed _______ machine guns.",
        options: ["A) By", "B) Of", "C) With", "D) For"],
        correct: 2,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: He was allowed to sleep _______ he had finished his homework.",
        options: ["A) Till", "B) After", "C) While", "D) Only"],
        correct: 1,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: Kalidas is _______ Shakespeare of India.",
        options: ["A) A", "B) The", "C) An", "D) No article"],
        correct: 1,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: France is _______ European country.",
        options: ["A) The", "B) A", "C) No article required", "D) An"],
        correct: 1,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: A company of five thousand soldiers, (a) / having marched tirelessly for over five days, (b) / have just moved into their cantonment. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 2,
        topic: "English - Spotting Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Every person who believes in principles (a) / must stand up to fight (b) / for their convictions. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 2,
        topic: "English - Spotting Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: The Olympic Games reflects (a) / the highest spirit of (b) / human endeavour and achievement. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 0,
        topic: "English - Spotting Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: The principal of the school (a) / stressed the need for discipline (b) / amongst the students. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 3,
        topic: "English - Spotting Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Spot the Error: Failure is the stepping stone to success; (a) / however, successive failures are not (b) / successive stepping stones to success. (c) / No error (d)",
        options: ["A) a", "B) b", "C) c", "D) d"],
        correct: 3,
        topic: "English - Spotting Errors",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idioms and Phrases: Counting your chickens",
        options: ["A) Confident of success", "B) Greedily accumulating wealth", "C) Being careful about spending money", "D) Getting scared because of danger"],
        correct: 0,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idioms and Phrases: The icing on the cake",
        options: ["A) Baked food that is delicate and delicious", "B) Extra benefit over and above an already good deal", "C) Getting what you asked for", "D) More than what is needed"],
        correct: 1,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idioms and Phrases: A stitch in time saves nine",
        options: ["A) Tailoring one's efforts efficiently", "B) Making an effort to succeed", "C) Inability to take timely decision", "D) Timely action that prevents a negative outcome"],
        correct: 3,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idioms and Phrases: At sixes and sevens",
        options: ["A) On top of the situation", "B) State of denial", "C) State of total confusion", "D) Well-planned and prepared"],
        correct: 2,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Idioms and Phrases: Talking twenty to the dozen",
        options: ["A) Talking hurriedly and rapidly", "B) Talking too much", "C) Talking without making sense", "D) Talking out of turn"],
        correct: 0,
        topic: "English - Idioms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Homonyms: The frog adopts itself to live both in water and on land.",
        options: ["A) No substitution", "B) Frog adepts itself", "C) Frog adapts itself", "D) Frog alters itself"],
        correct: 2,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Homonyms: Her duel attitude misguides everyone.",
        options: ["A) Dwell", "B) Dual", "C) Deul", "D) Duel"],
        correct: 1,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Homonyms: This compartment is reserved for military person.",
        options: ["A) Military members", "B) Military personnel", "C) Military personality", "D) Military personal"],
        correct: 1,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Homonyms: The hunter dogs followed the hyena's _______",
        options: ["A) Scent", "B) Sense", "C) Cense", "D) Cents"],
        correct: 0,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Homonyms: Kiran had a short _______ as a writer.",
        options: ["A) Caress", "B) Carer", "C) Career", "D) Carrier"],
        correct: 2,
        topic: "English - Homonyms",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: They _______ (buy) vegetable last week.",
        options: ["A) Bought", "B) Buys", "C) Have bought", "D) buy"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: The children ran _______ the room.",
        options: ["A) Into", "B) Onto", "C) Besides", "D) At"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: John as well as Tom _______ waiting for you.",
        options: ["A) Is", "B) Were", "C) Have been", "D) Are"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: This cruise ship _______ in November and December.",
        options: ["A) Sails", "B) Sells", "C) Sales", "D) Seals"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fill in the blank: Canada does not require that U.S. citizens obtain passports to enter the country and _______",
        options: ["A) Mexico doesn't either", "B) Mexico does neither", "C) Neither Mexico does", "D) Either does Mexico"],
        correct: 0,
        topic: "English - Fill Ups",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following statement is correct about effects of antibodies on viruses?",
        options: [
          "A) Viruses are non-living entities but it can interact with antibodies", 
          "B) Taking antibodies cures viral infections", 
          "C) Viruses do not posses metabolic pathways on which antibodies can function, whereas bacteria have such pathways", 
          "D) Viruses are resistant to antibodies"
        ],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In prokaryotic organisms, nuclear region is not surrounded by a membrane. This undefined nuclear region is known as:",
        options: ["A) Nucleic acid", "B) Nucleoid", "C) Nucleolus", "D) Nucleosome"],
        correct: 1,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following plant tissue has dead cells?",
        options: ["A) Epidermis", "B) Parenchyma", "C) Collenchyma", "D) Sclerenchyma"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Cartilage is NOT found in:",
        options: ["A) Larynx", "B) Nose", "C) Ear", "D) Urinary bladder"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The part of the human eye on which the image is formed is:",
        options: ["A) Pupil", "B) Cornea", "C) Retina", "D) Iris"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following is NOT a component of human male reproduction system?",
        options: ["A) Cervix", "B) Urethra", "C) Seminal vesicle", "D) Vas deferens"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Movement of materials to different parts of cytoplasm and nucleus is generally carried out by:",
        options: ["A) Ribosome", "B) Mitochondria", "C) Lysosome", "D) Endoplasmic reticulum"],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In mitochondria, ATP synthesizing chemical reactions take place in the:",
        options: ["A) Outer membrane", "B) Matrix", "C) Inner membrane", "D) DNA of mitochondria"],
        correct: 2,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Squamous epithelial cells are found in the inner lining of:",
        options: ["A) Oesophagus", "B) Small intestine", "C) Ducts of salivary gland", "D) Kidney"],
        correct: 0,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following in not a bio-mass energy source?",
        options: ["A) Wood", "B) Nuclear reactor", "C) Gobar gas", "D) Coal"],
        correct: 1,
        topic: "Environment",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "If human blood is placed in a 2% detergent solution, what will happen to the RBC?",
        options: [
          "A) The RBC will Shrink", 
          "B) The RBC will swell and become turgid", 
          "C) The RBC will swell and burst", 
          "D) The RBC will lyse"
        ],
        correct: 3,
        topic: "Biology",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one of the following terms describes the practice of growing two or more crops simultaneously on the same piece of land?",
        options: ["A) Crop rotation", "B) Mixed cropping", "C) Intercropping", "D) Mixed farming"],
        correct: 2,
        topic: "Agriculture",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In the Mesopotamian records, which one of the following terms was used for the Indus Valley (Harappans)?",
        options: ["A) Dilmun", "B) Meluha", "C) Magan", "D) Failaka"],
        correct: 1,
        topic: "Ancient History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Consider the statements about the Nagara style of temple architecture:\n1. This style of temples are commonly found in the areas between Himalayas and Vindhyas.\n2. The most striking feature of this style is its pyramidal shikhara.\nWhich of the statements given above is/are correct?",
        options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 and 2"],
        correct: 0,
        topic: "Art & Culture",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Travellers to their Countries:\n1. Marco Polo - Italy\n2. Ibn Battuta - Morocco\n3. Nikitin - Russia\n4. Seydi Ali Reis - Turkey\nWhich of the pairs are correctly matched?",
        options: ["A) 1, 2 and 3", "B) 2 and 3", "C) 1, 2, 3 and 4", "D) 1 and 4"],
        correct: 2,
        topic: "Medieval History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The Indian national congress was founded during the viceroyalty of:",
        options: ["A) Lord Lytton", "B) Lord Ripon", "C) Lord Dufferin", "D) Lord Mayo"],
        correct: 2,
        topic: "Modern History",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Arrange the coal mines of India from East to West:\n1. Bokaro\n2. Adilabad\n3. Raniganj\n4. Bishrampur",
        options: ["A) 1, 2, 3, 4", "B) 3, 1, 4, 2", "C) 4, 1, 3, 2", "D) 2, 4, 1, 3"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Ports to their features:\nA. Kandla\nB. Kochi\nC. Visakhapatnam\nD. Kolkata\n1. Deepest Landlocked\n2. Mouth of lagoon\n3. Tidal port\n4. Inland riverine",
        options: ["A) 3, 1, 2, 4", "B) 3, 2, 1, 4", "C) 4, 1, 2, 3", "D) 4, 2, 1, 3"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one among the following agricultural crops/groups of crops may be grown in abundant in lowlands and river deltas of fertile alluvial soil where there is high summer temperature and rainfall varies from 180 cm to 250 cm?",
        options: ["A) Wheat and sugarcane", "B) Cotton", "C) Maize and coarse crops", "D) Rice, jute and tea"],
        correct: 3,
        topic: "Geography / Agriculture",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Mountain Passes to States:\nA. Zoji La\nB. Lipulekh\nC. Shipki La\nD. Nathu La\n1. Himachal Pradesh, 2. Sikkim, 3. Uttarakhand, 4. J&K",
        options: ["A) 1, 3, 4, 2", "B) 3, 1, 4, 2", "C) 3, 1, 2, 4", "D) 4, 3, 1, 2 (Correct Mapping)"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The Indian Standard Time (IST) is based on:",
        options: ["A) 90° E meridian", "B) 82 1/2° E meridian", "C) 75° E meridian", "D) 0° meridian"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Arrange the following tropical forest groups in the correct sequence based on area covered in India beginning from the largest covered area:\n1. Moist deciduous\n2. Dry deciduous\n3. Wet evergreen\n4. Semi-evergreen",
        options: ["A) 1, 2, 3, 4", "B) 3, 4, 2, 1", "C) 1, 3, 2, 4", "D) 4, 3, 2, 1"],
        correct: 0,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which one among the following is the major reason for low agricultural productivity in dry regions of India?",
        options: ["A) Constraints of financial resources", "B) Rural indebtedness", "C) Dependence on erratic monsoon", "D) Small size of landholdings"],
        correct: 2,
        topic: "Geography / Agriculture",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The Deccan Trap formation was caused by:",
        options: ["A) Shield eruption", "B) Composite eruption", "C) Caldera eruption", "D) Flood basalt eruption"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Himalayan Peaks to States:\nA. K2\nB. Nanda Devi\nC. Tara Pahar\nD. Kanchenjunga\n1. Uttarakhand, 2. J&K, 3. Sikkim, 4. Himachal Pradesh",
        options: ["A) 2, 4, 1, 3", "B) 2, 1, 4, 3", "C) 3, 1, 4, 2", "D) 3, 4, 1, 2"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Match Nuclear Power Stations to States:\nA. Narora\nB. Maharana Pratap Sagar\nC. Tarapur\nD. Kalpakkam\n1. Tamil Nadu, 2. UP, 3. HP, 4. Maharashtra",
        options: ["A) 2, 4, 3, 1", "B) 1, 3, 4, 2", "C) 2, 3, 4, 1", "D) 1, 4, 3, 2"],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In India, the tropical Savannah (AW) type of climate prevails largely in?",
        options: ["A) Rajasthan desert region", "B) Peninsular plateau region", "C) Jammu & Kashmir region", "D) North-Eastern region"],
        correct: 1,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The Nokrek Biosphere Reserve is located in:",
        options: ["A) Arunachal Pradesh", "B) Assam", "C) Sikkim", "D) Meghalaya"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Where is Aghil Pass Located?",
        options: ["A) Nepal Himalayas", "B) Sikkim Himalayas", "C) Eastern Himalayas", "D) Trans-Himalayas"],
        correct: 3,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The 'Golden Quadrilateral' which connects Delhi, Mumbai, Chennai and Kolkata passes through:",
        options: [
          "A) Amritsar, Ahmedabad, Pune, Patna", 
          "B) Jaipur, Porbandar, Hyderabad, Varanasi", 
          "C) Vadodara, Pune, Visakhapatnam, Varanasi", 
          "D) Nagpur, Bhopal, Surat, Amritsar"
        ],
        correct: 2,
        topic: "Geography",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Ampere-hour is the unit of which among the following?",
        options: ["A) Power", "B) Energy", "C) Intensity of current", "D) Amount of charge"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Who discovered X-rays?",
        options: ["A) Madam Curie", "B) Einstein", "C) Roentgen", "D) J.J. Thomson"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "At what temperature will the density of water be maximum?",
        options: ["A) 0°C", "B) 32°C", "C) -4°C", "D) 4°C"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Light from the laser is:",
        options: ["A) Monochromatic", "B) Composite", "C) Dispersed light", "D) Incoherent"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Choke is used to:",
        options: ["A) Reduce the current in AC circuit", "B) Reduce the current in DC circuit", "C) Convert AC to DC", "D) Convert DC to AC"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The weight of a body is:",
        options: ["A) The same everywhere on the surface of the earth", "B) Maximum at the poles", "C) Maximum at the equator", "D) More on the hills than in the plains"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "At what temperature a body will not radiate any heat energy?",
        options: ["A) 0°C", "B) 273°C", "C) 100°C", "D) -273°C"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
       {
        q: "Nuclear sizes are expressed in a unit named",
        options: ["A) Fermi", "B) Angstrom", "C) Newton", "D) Tesla"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The highest temperature which can be recorded by a medical mercury thermometer is",
        options: ["A) 37°C", "B) 100°C", "C) 38.7°C", "D) 98°C"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Ratio of specific heats for monatomic gas Y = Cp/Cv is equal to",
        options: ["A) 1.66", "B) 1.50", "C) 1.82", "D) 14.33"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Only one part of moon can be seen from earth because:",
        options: ["A) Only one part reflects light", "B) It does not rotate", "C) The period of rotation and revolution are equal", "D) None of these"],
        correct: 2,
        topic: "Astronomy / Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Parsec is a unit of:",
        options: ["A) Pressure", "B) Astronomical distance", "C) Time", "D) Energy"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "In which among the following is alternating current not used?",
        options: ["A) Refrigeration", "B) Heat production", "C) Electroplating", "D) Radio detection"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What will be the effect on gravitational acceleration if the earth suddenly stops its rotation?",
        options: ["A) It will reduce at the poles", "B) It will increase at the poles", "C) It will decrease at the equator", "D) It will increase at the equator"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Ball pen works on the principle of:",
        options: ["A) Viscosity", "B) Boyle's law", "C) Gravitational force", "D) Capillarity and surface tension"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The forms of matter are:",
        options: ["A) 3", "B) 4", "C) 5", "D) 7"],
        correct: 2,
        topic: "Physics / Chemistry",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A moving electric charge produces:",
        options: ["A) Only electric field", "B) Only magnetic field", "C) Both electric and magnetic field", "D) Either electric or a magnetic field"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Lightning conductors are made up of:",
        options: ["A) Iron", "B) Aluminium", "C) Copper", "D) Steel"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which of the following quantities has not been expressed in proper unit?",
        options: ["A) Torque: Newton metre", "B) Stress: Newton metre-2", "C) Modulus of elasticity: Newton metre-2", "D) Surface tension: Newton metre-2"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A man goes 10 m towards North, then 20m towards east then displacement is:",
        options: ["A) 22.5 m", "B) 25 m", "C) 25.5 m", "D) 30 m"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "A car of mass 1000 kg moves on a circular track of radius 20m. if the coefficient of friction is 0.64, then the maximum velocity with which the car moves is:",
        options: ["A) 22.4 m/s", "B) 5.6 m/s", "C) 11.2 m/s", "D) 6.5 m/s"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Choose the incorrect statement:",
        options: [
          "A) No work is done if the displacement is perpendicular to the direction of the applied force.", 
          "B) If the angle between the force and displacement is obtuse then work done is negative.", 
          "C) Frictional force is non-conservative.", 
          "D) All the central forces are non-conservative."
        ],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "What is the direction of electric current in an electric circuit?",
        options: ["A) From positive to positive terminal", "B) From negative to positive terminal", "C) From positive to negative terminal", "D) From negative to negative terminal"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
   {
        q: "The element of an electric heater is made of",
        options: ["A) Nichrome", "B) Copper", "C) Aluminum", "D) None of these"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "When water is heated from 0°C to 100°C, the volume of water",
        options: ["A) Increase gradually", "B) Degrease gradually", "C) Fist increase, then decrease", "D) First decrease, then increase"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "One mega watt hour (MWH) is equal to",
        options: ["A) 3.6 x 10^3 Joule", "B) 3.6 x 10^4 Joule", "C) 3.6 x 10^6 Joule", "D) 3.6 x 10^9 Joule"],
        correct: 3,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Einstein got the Nobel Prize for?",
        options: ["A) Theory of Relativity", "B) Photo-electric effect", "C) Polarization", "D) Radio activity"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Galvanometer can be converted into a voltmeter by using",
        options: ["A) Low resistance in series", "B) High resistance in series", "C) Low resistance in parallel", "D) High resistance in parallel"],
        correct: 1,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Gas law was given by",
        options: ["A) Boyle", "B) Ostwald", "C) Arrhenius", "D) Faraday"],
        correct: 0,
        topic: "Chemistry / Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "The ozone layer protects us from",
        options: ["A) Ultra violet rays", "B) Radio waves", "C) Visual radiation", "D) Infrared radiation"],
        correct: 0,
        topic: "Environment / Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Fire in the diesel engine is produces by which of the following?",
        options: ["A) Compression", "B) Spark plug", "C) Friction", "D) Self starter"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which among the following is the best conductor of electricity?",
        options: ["A) Silver", "B) Copper", "C) Gold", "D) Lead"],
        correct: 0,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
      {
        q: "Which among the following order of decreasing wavelengths of electromagnetic waves is correct?\n1. Radios waves\n2. Infrared rays\n3. Visible light\n4. X-rays",
        options: ["A) 2,1,4,3", "B) 1,3,2,4", "C) 1,2,3,4", "D) 4,3,2,1"],
        correct: 2,
        topic: "Physics",
        year: "NDA-2024 (Mock)"
      },
  {
    q: "Where and under whom second Buddhist council held:",
    options: [
      "A) Under Upagupta in Patliputra",
      "B) Under Vasumitra in Kashmir",
      "C) Under Kashyap in Rajgir",
      "D) Under Sabkami in Vaishali"
    ],
    correct: 3,
    topic: "History",
    year: "Mock Test"
  },
  {
    q: "\"Fast and Secured Transmission of Electronic Records\" FASTER a digital platform launched by which Indian institute?",
    options: [
      "A) Central Bureau of Investigation",
      "B) Research and Analysis Wing of India",
      "C) Election Commission of India",
      "D) Supreme Court of India"
    ],
    correct: 3,
    topic: "Current Affairs",
    year: "Mock Test"
  },
  {
    q: "India's first state to install an L-route server to provide uninterrupted internet access",
    options: [
      "A) Uttar Pradesh",
      "B) Madhya Pradesh",
      "C) Rajasthan",
      "D) Uttarakhand"
    ],
    correct: 2,
    topic: "Current Affairs",
    year: "Mock Test"
  },
  {
    q: "\"World Heritage Day\" is observed every year on which day?",
    options: [
      "A) 7 April",
      "B) 11 April",
      "C) 17 April",
      "D) 18 April"
    ],
    correct: 3,
    topic: "Current Affairs",
    year: "Mock Test"
  },
  {
    q: "The world's highest tunnel at Shinku La Pass at 16,580 feet which connects Himachal Pradesh to Ladakh will build by?",
    options: [
      "A) Border Roads Organization",
      "B) Ministry of Road Transport and Highways",
      "C) National Highways Authority of India",
      "D) Border Security Force"
    ],
    correct: 0,
    topic: "Current Affairs",
    year: "Mock Test"
  },
  {
    q: "The 'Positive Pay System' for cheque payment has been developed by which institution?",
    options: [
      "A) National Payments Corporation of India",
      "B) Indian Financial Technology and Allied Services",
      "C) Ministry of Finance",
      "D) NITI Aayog"
    ],
    correct: 0,
    topic: "Economy",
    year: "Mock Test"
  },
  {
    q: "India's first carbon-neutral panchayat, fully powered by solar energy",
    options: [
      "A) Palli village, Jammu and Kashmir",
      "B) Mawlynnong, Meghalaya",
      "C) Kachai Village, Manipur",
      "D) Kumbalangi village, Kerala"
    ],
    correct: 0,
    topic: "Current Affairs",
    year: "Mock Test"
  },
  {
    q: "Which Union Ministry launched the 'Export Promotion Capital Goods scheme'?",
    options: [
      "A) Ministry of Labour and Employment",
      "B) Ministry of Commerce Ministry",
      "C) Ministry of Corporate Affairs",
      "D) Ministry of Finance"
    ],
    correct: 1,
    topic: "Economy",
    year: "Mock Test"
  },
  {
    q: "Which Indian Institute released the report \"State of the economy\"",
    options: [
      "A) State Bank of India",
      "B) Reserve Bank of India",
      "C) Industry Development Bank of India",
      "D) Imperial Bank of India"
    ],
    correct: 1,
    topic: "Economy",
    year: "Mock Test"
  },
  {
    q: "Who has won the Formula One Australian Grand Prix 2022?",
    options: [
      "A) Lewis Hamilton",
      "B) Charles Leclerc",
      "C) Max Verstappen",
      "D) Valtteri Bottas"
    ],
    correct: 1,
    topic: "Current Affairs",
    year: "Mock Test"
  },
  {
    q: "With whose permission did the English set up their first factory in Surat?",
    options: [
      "A) Akbar",
      "B) Babar",
      "C) Shahjahan",
      "D) Jahangir"
    ],
    correct: 3,
    topic: "History",
    year: "Mock Test"
  },
  {
    q: "Which country is to host men's Hockey World Cup in 2023?",
    options: [
      "A) Spain",
      "B) Germany",
      "C) India",
      "D) Netherlands"
    ],
    correct: 2,
    topic: "Current Affairs",
    year: "Mock Test"
  },
  {
    q: "Consider the following statements: \n1. The National Highways network of India is a network of trunk roads that are owned by the Ministry of Road Transport and Highways. \n2. India is the fastest highway developer in the world. \nSelect the correct options",
    options: [
      "A) 1 Only",
      "B) Both 1 and 2",
      "C) 2 Only",
      "D) Neither 1 nor 2"
    ],
    correct: 1,
    topic: "Geography",
    year: "Mock Test"
  },
  {
    q: "Which of the following animals are found in the Pasupathi Seal:",
    options: [
      "A) a rhino, an elephant and a lion, a horse and two deers",
      "B) a rhino, a buffalo, an elephant and a tiger and two deers",
      "C) a rhino, a buffalo, and a tiger, a horse and two deers",
      "D) a rhino, a buffalo, an elephant, lion and a horse."
    ],
    correct: 1,
    topic: "History",
    year: "Mock Test"
  },
  {
    q: "Which of the following statements are true: \n1. Chauri Chaura incident in 1922 that led to failure of Non-cooperation movement \n2. The August Offer envisaged that after the War a representative body of Indians would be set up to frame the new Constitution. \n3. Acharya Vinoba Bhave was the first to offer Satyagraha and he was sentenced to three months imprisonment.",
    options: [
      "A) 1 and 2 only",
      "B) 2 and 3 only",
      "C) 1 and 3 only",
      "D) All of the above"
    ],
    correct: 3,
    topic: "History",
    year: "Mock Test"
  },
  {
    q: "Which of the following statements are true regarding Madhubani paintings: \n1. Paintings made from the paste of powdered Wheat. \n2. Madhubani art is practiced in the Mithila region (Bihar) of the Indian subcontinent. \n3. Madhubani painting has received GI (Geographical Indication) status.",
    options: [
      "A) 1 and 2 only",
      "B) 2 and 3 only",
      "C) 1 and 3 only",
      "D) All of the above"
    ],
    correct: 1,
    topic: "Art & Culture",
    year: "Mock Test"
  },
  {
    q: "Rohtang tunnel will cut through which of the following Ranges?",
    options: [
      "A) Dhauladhar Range",
      "B) Shivalik Range",
      "C) Karakoram Range",
      "D) Pirpanjal Range"
    ],
    correct: 3,
    topic: "Geography",
    year: "Mock Test"
  },
  {
    q: "Consider the following Committee of the Headed by Constituent Assembly \n1. Steering committee : Dr. Rajendra Prasad \n2. Committee for negotiating with states : Sardar Patel \n3. Union Constitution Committee : Jawaharlal Nehru \nWhich of the following are correctly matched?",
    options: [
      "A) 1 and 2 only",
      "B) 1 and 3 only",
      "C) 2 and 3 only",
      "D) 1, 2 and 3"
    ],
    correct: 1,
    topic: "Polity",
    year: "Mock Test"
  },
  {
    q: "Which of the following refers to the termination of a session of a House of Parliament?",
    options: [
      "A) Adjournment",
      "B) Adjournment sine die",
      "C) Prorogation",
      "D) Dissolution"
    ],
    correct: 2,
    topic: "Polity",
    year: "Mock Test"
  },
  {
    q: "The strait of Dover is located between",
    options: [
      "A) Russia and the United States",
      "B) England and France",
      "C) Spain and Morocco",
      "D) Italy and Albania"
    ],
    correct: 1,
    topic: "Geography",
    year: "Mock Test"
  },
  {
    q: "Which of the following was not worshipped in Indus valley Civilization?",
    options: [
      "A) Vishnu",
      "B) Neem Tree",
      "C) Pashupati",
      "D) Mother Goddess"
    ],
    correct: 0,
    topic: "History",
    year: "Mock Test"
  },
  {
    q: "The term Stagflation is a situation of",
    options: [
      "A) high inflation with recession",
      "B) constant rate of inflation",
      "C) low inflation with high recession",
      "D) None of the above"
    ],
    correct: 0,
    topic: "Economy",
    year: "Mock Test"
  },
  {
    q: "Specific heat of a substance depends upon",
    options: [
      "A) Mass",
      "B) Volume",
      "C) Temperature",
      "D) Nature"
    ],
    correct: 3,
    topic: "Physics",
    year: "Mock Test"
  },
  {
    q: "If a charged particle moves through a magnetic field perpendicular to it",
    options: [
      "A) both momentum and energy of particle change.",
      "B) momentum as well as energy are constant.",
      "C) energy is constant but momentum changes.",
      "D) momentum is constant but energy changes."
    ],
    correct: 2,
    topic: "Physics",
    year: "Mock Test"
  },
  {
    q: "Which one of the following is considered as a cell within a cell?",
    options: [
      "A) Ribosome",
      "B) Chloroplast",
      "C) Lysosome",
      "D) Golgi complex"
    ],
    correct: 1,
    topic: "Biology",
    year: "Mock Test"
  },
  {
    q: "Which one of the following statement is correct? A seed is ripened",
    options: [
      "A) ovary",
      "B) flower",
      "C) gynoecium",
      "D) ovule"
    ],
    correct: 3,
    topic: "Biology",
    year: "Mock Test"
  },
  {
    q: "Which one of the following causes the disease Syphilis?",
    options: [
      "A) Bacteria",
      "B) Fungus",
      "C) Protozoan",
      "D) Virus"
    ],
    correct: 0,
    topic: "Biology",
    year: "Mock Test"
  },
  {
    q: "Who are the first time saw bacteria through a microscope made by himself?",
    options: [
      "A) Anton Van Leeuwenhoek",
      "B) Louis Pasteur",
      "C) Robert Hooke",
      "D) Robert Virchow"
    ],
    correct: 0,
    topic: "Biology",
    year: "Mock Test"
  },
  {
    q: "Which one of the following statements is correct?",
    options: [
      "A) Both boiling and evaporation are surface phenomena.",
      "B) Boiling is a surface phenomenon, but evaporation is a bulk phenomenon.",
      "C) Both boiling and evaporation are bulk phenomena.",
      "D) Boiling is a bulk phenomenon, but evaporation is a surface phenomenon."
    ],
    correct: 3,
    topic: "Physics",
    year: "Mock Test"
  },
  {
    q: "Which one of the following pairs is correctly matched?",
    options: [
      "A) Mass Spectrograph : Chadwick",
      "B) Atomic number : Moseley",
      "C) Neutron : Millikan",
      "D) Measurement of charge of an electron : Aston"
    ],
    correct: 1,
    topic: "Chemistry",
    year: "Mock Test"
  },
  {
    q: "The image formed by a convex mirror of a real object is larger the object",
    options: [
      "A) When u < 2f",
      "B) When u > 2f",
      "C) for all values of u",
      "D) for no value of u"
    ],
    correct: 3,
    topic: "Physics",
    year: "Mock Test"
  },
  {
    q: "Match List I with List II and select the correct answer from the codes given below: \nList I: A. Limestone, B. Copper, C. Bauxite, D. Manganese \nList II: 1. Cement, 2. Electrical goods, 3. Manufacture of aeroplane, 4. Steel",
    options: [
      "A) 1, 2, 3, 4",
      "B) 2, 3, 1, 4",
      "C) 4, 3, 2, 1",
      "D) 3, 4, 1, 2"
    ],
    correct: 0,
    topic: "Chemistry",
    year: "Mock Test"
  },
  {
    q: "A current carrying power line carries current from west to east. Then the direction of the magnetic field 2m above it is:",
    options: [
      "A) west to east",
      "B) south to north",
      "C) north to south",
      "D) None of these"
    ],
    correct: 2,
    topic: "Physics",
    year: "Mock Test"
  },
  {
    q: "Which one of the following acids is used for etching glass?",
    options: [
      "A) H₂SO₄",
      "B) HNO₃",
      "C) HF",
      "D) HCl"
    ],
    correct: 2,
    topic: "Chemistry",
    year: "Mock Test"
  },
  {
    q: "Spot the wrong statement: The acceleration due to gravity 'g' decrease if",
    options: [
      "A) We go down from the surface of the earth towards its centre",
      "B) We go up from the surface of the earth",
      "C) We go from the equator towards the poles on the surface of the earth",
      "D) The rotational velocity of the earth is increased"
    ],
    correct: 2,
    topic: "Physics",
    year: "Mock Test"
  },
  {
    q: "Magnetic, electrostatic and gravitational forces came under the category of",
    options: [
      "A) non-contact forces",
      "B) contact forces",
      "C) frictional forces",
      "D) non-frictional forces"
    ],
    correct: 0,
    topic: "Physics",
    year: "Mock Test"
  },
  {
    q: "Match List I with List II and select the correct answer from the codes given below: \nList I: A. Sour Milk, B. Vinegar and pickle, C. Soda Water, D. Apple \nList II: 1. Malic acid, 2. Carbonic acid, 3. Acetic acid, 4. Lactic acid",
    options: [
      "A) 1, 2, 3, 4",
      "B) 4, 3, 1, 2",
      "C) 4, 3, 2, 1",
      "D) 3, 4, 2, 1"
    ],
    correct: 2,
    topic: "Chemistry",
    year: "Mock Test"
  }
];

// ── QUESTION BANK 10 ────────────────────────────────────────────────────────
const QUESTION_BANK_10 = [
  { q: "All of my efforts to save her life have gone in _______.", options: ["A) vain", "B) vein", "C) van", "D) vane"], correct: 0, topic: "English - Fill in the Blanks", year: "NDA-2024 (Mock)" },
      { q: "Ambition is one of those _______ which are never satisfied.", options: ["A) predilections", "B) propensities", "C) postulations", "D) appetites"], correct: 3, topic: "English - Fill in the Blanks", year: "NDA-2024 (Mock)" },
      { q: "The management is going to change the _______ criteria for undergraduate courses.", options: ["A) available", "B) curricular", "C) appearance", "D) eligibility"], correct: 3, topic: "English - Fill in the Blanks", year: "NDA-2024 (Mock)" },
      { q: "The _______ pronouncements from the CEO left no room for dissent among the board members.", options: ["A) Insouciant", "B) Pugnacious", "C) Imperious", "D) Mellifluous"], correct: 2, topic: "English - Fill in the Blanks", year: "NDA-2024 (Mock)" },
      { q: "The decision to wear such an elaborate diamond necklace to the modest, intimate gathering was widely regarded as _______, completely overshadowing the understated elegance of the host's decor.", options: ["A) frugal", "B) discreet", "C) ostentatious", "D) unassuming"], correct: 2, topic: "English - Fill in the Blanks", year: "NDA-2024 (Mock)" },
      { q: "The delicate giggles from the Thai ladies were soon overshadowed by the _______ laughs emanating from the group of lads nearby, collectively painting a vivid, lively scene.", options: ["A) Querulous", "B) Evanescent", "C) Vociferous", "D) Obsequious"], correct: 2, topic: "English - Fill in the Blanks", year: "NDA-2024 (Mock)" },
      { q: "The unique biological heritage of the Southern Ocean is exemplified by the significant number of diatom species and a substantial fraction of dinoflagellate taxa demonstrating a high degree of _______ to its circumpolar waters.", options: ["A) Synchroneity", "B) Cosmopolitanism", "C) Allopatry", "D) Endemism"], correct: 3, topic: "English - Fill in the Blanks", year: "NDA-2024 (Mock)" },
      { q: "Technology can be _______ and people seem to be more attached to screens than ever before.", options: ["A) addictive", "B) contagious", "C) infatuated", "D) incorrigible"], correct: 0, topic: "English - Fill in the Blanks", year: "NDA-2024 (Mock)" },
      { q: "She was _______ to have worked with some renowned scientists of the world.", options: ["A) favourable", "B) charmed", "C) fortunate", "D) affluent"], correct: 2, topic: "English - Fill in the Blanks", year: "NDA-2024 (Mock)" },
      { q: "She was moving slowly and _______ yesterday when she fell.", options: ["A) shakily", "B) firmly", "C) vaguely", "D) strongly"], correct: 0, topic: "English - Fill in the Blanks", year: "NDA-2024 (Mock)" },

      // English: Spotting Errors
      { q: "Neither of the proposals (a)/ submitted by the team (b)/ were accepted by the board. (c)/ No error (d)", options: ["A) a", "B) b", "C) c", "D) d"], correct: 2, topic: "English - Spotting Errors", year: "NDA-2024 (Mock)" },
      { q: "Neither the students nor their professor were (a)/ able to fully comprehend the intricate details of the (b)/ quantum physics lecture, leaving everyone puzzled (c)/ No Error (d)", options: ["A) a", "B) b", "C) c", "D) d"], correct: 0, topic: "English - Spotting Errors", year: "NDA-2024 (Mock)" },
      { q: "The reason why (a)/ he was absent (b)/ is because he was ill (c)/ No Error (d)", options: ["A) a", "B) b", "C) c", "D) d"], correct: 2, topic: "English - Spotting Errors", year: "NDA-2024 (Mock)" },
      { q: "If he would have studied (A)/ more diligently for the exam, (B)/ he might have passed it easily. (C)/ No error (D)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 0, topic: "English - Spotting Errors", year: "NDA-2024 (Mock)" },
      { q: "The committee was unable (a)/ to reach a consensus, (b)/ leading to further delays (c)/ and frustrate all involved. No Error. (d)", options: ["A) a", "B) b", "C) c", "D) d (Actually D represents the error part 'and frustrate...')"], correct: 3, topic: "English - Spotting Errors", year: "NDA-2024 (Mock)" },
      { q: "Despite of (A)/ the inclement weather, (B)/ the outdoor concert proceeded as scheduled (C)/. No error (D)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 0, topic: "English - Spotting Errors", year: "NDA-2024 (Mock)" },
      { q: "Each of the participants (a)/ was asked to bring their own materials (b)/ for the workshop (c)/ No Error (d)", options: ["A) a", "B) b", "C) c", "D) d"], correct: 1, topic: "English - Spotting Errors", year: "NDA-2024 (Mock)" },
      { q: "She is one of the few employees (A) / whom, I believe, (B) / are truly dedicated to their work. (C) / No error (D)", options: ["A) A", "B) B", "C) C", "D) D"], correct: 1, topic: "English - Spotting Errors", year: "NDA-2024 (Mock)" },
      { q: "Neither of the two students(a)/ have submitted their assignments(b)/ to the professor on time(c)/ No Error(d).", options: ["A) a", "B) b", "C) c", "D) d"], correct: 1, topic: "English - Spotting Errors", year: "NDA-2024 (Mock)" },
      { q: "Neither of the proposals (a)/ submitted by the committee (b)/ are acceptable. (c)/ No error (d)", options: ["A) a", "B) b", "C) c", "D) d"], correct: 2, topic: "English - Spotting Errors", year: "NDA-2024 (Mock)" },

      // English: Synonyms
      { q: "The public CONTEMNED the politician's deceptive tactics.", options: ["A) Praise", "B) Scorn", "C) Revere", "D) Approve"], correct: 1, topic: "English - Synonyms", year: "NDA-2024 (Mock)" },
      { q: "The object HOVERED over us.", options: ["A) Oscillated", "B) Careened", "C) Plummeted", "D) Poised"], correct: 3, topic: "English - Synonyms", year: "NDA-2024 (Mock)" },
      { q: "The INCESSANT chatter from the next cubicle left him utterly exasperated.", options: ["A) Amused", "B) Confused", "C) Weary", "D) Annoyed"], correct: 3, topic: "English - Synonyms", year: "NDA-2024 (Mock)" }, // Note: Contextual synonym for exasperated/incessant effect
      { q: "City leaders have ADDUCED attracting businesses and keeping young professionals here as motives.", options: ["A) Inferred", "B) Presented", "C) Concluded", "D) Disputed"], correct: 1, topic: "English - Synonyms", year: "NDA-2024 (Mock)" },
      { q: "Despite the overwhelming odds, the INTREPID explorer continued his journey.", options: ["A) Impetuous", "B) Apprehensive", "C) Prudent", "D) Dauntless"], correct: 3, topic: "English - Synonyms", year: "NDA-2024 (Mock)" },

      // English: Word Pairs (Confusables)
      { q: "Select the option that appropriately describes 'Perspicacity' and 'Perspicuity':", options: ["A) Perspicacity means ability to discern and Perspicuity means lucidity of expression", "B) Perspicacity means lucidity of expression and Perspicuity means ability to discern", "C) Perspicacity means tenacity and Perspicuity means lucidity of expression", "D) Perspicacity means ability to discern and Perspicuity means tenacity"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Deify' and 'Defy':", options: ["A) To deify means to confer upon one the status of God and to defy means to oppose", "B) To deify means to confer upon one the status of God and to defy means to deny", "C) To deify means to oppose and to defy means to confer upon one the status of God", "D) To deify means to oppose and to defy means to deny"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Evoke' and 'Invoke':", options: ["A) Evoke means to elicit a response and Invoke means to provoke", "B) Evoke means to call upon through an appeal and Invoke means to elicit a response", "C) Evoke means to provoke and Invoke means to call upon through an appeal", "D) Evoke means to elicit a response and Invoke means to call upon through an appeal"], correct: 3, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Sympathy' and 'Empathy':", options: ["A) Sympathy means sharing another's feelings and Empathy means understanding another's feelings", "B) Sympathy means expressing another's feelings and Empathy means sharing another's feelings", "C) Sympathy means pitying another's feelings and Empathy means emphasising another's feelings", "D) Sympathy means emphasising another's feelings and Empathy means pitying another's feelings"], correct: 2, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Accept' and 'Except':", options: ["A) Accept means to exclude and Except means to agree", "B) Accept means to agree and Except means to extend", "C) Accept means to agree and Except means to exclude", "D) Accept means to extend and Except means to agree"], correct: 2, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Reward' and 'Award':", options: ["A) Reward is compensation for effort and Award is prize for recognition", "B) Reward is prize for recognition and Award is compensation for effort", "C) Reward is prize for recognition and Award is gift from someone", "D) Reward is gift from someone and Award is compensation for effort"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Emigrate' and 'Immigrate':", options: ["A) Emigrate means to illegally go to another country and Immigrate means to arrive at another country", "B) Emigrate means to arrive at another country and Immigrate means to leave for another country", "C) Emigrate means to leave for another country and Immigrate means to illegally enter a country", "D) Emigrate means to leave for another country and Immigrate means to arrive at another country"], correct: 3, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Immolate' and 'Emulate':", options: ["A) Immolate means to sacrifice and Emulate means to follow someone out of admiration", "B) Immolate means to burn and Emulate means to wear ornaments", "C) Immolate means to burn and Emulate means to simulate", "D) Immolate means to destroy and Emulate means to imitate"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Peek', 'Peak', and 'Pique':", options: ["A) Peek: To look quickly/furtively. Peak: Pointed top. Pique: Stimulate interest or irritate.", "B) Peek: Stimulate interest. Peak: Look quickly. Pique: Pointed top.", "C) Peek: Ship's hold. Peak: Disappear quickly. Pique: Pointed top.", "D) Peek: Look quickly. Peak: Feeling of irritation. Pique: Highest point of sound wave."], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Lightening' and 'Lightning':", options: ["A) Lightening: making something less dark/heavy. Lightning: sudden high-voltage electrical discharge.", "B) Lightening: reduction of mass. Lightning: loud sonic boom.", "C) Lightening: illuminating a space. Lightning: spontaneous combustion.", "D) Lightening: swift movement of light. Lightning: gradual decrease in pressure."], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },

      // English: Antonyms
      { q: "I have never heard of such a DARING crime.", options: ["A) Audacious", "B) Circumspect", "C) Vigilant", "D) Craven"], correct: 3, topic: "English - Antonyms", year: "NDA-2024 (Mock)" },
      { q: "The lawyer argued that the evidence presented was not PERTINENT to the case.", options: ["A) Essential", "B) Germane", "C) Extraneous", "D) Inherent"], correct: 2, topic: "English - Antonyms", year: "NDA-2024 (Mock)" },
      { q: "Ashok was a NATIVE of that town and so he felt really comfortable there.", options: ["A) Indigenous", "B) Alien", "C) Domestic", "D) Original"], correct: 1, topic: "English - Antonyms", year: "NDA-2024 (Mock)" },
      { q: "Despite the best efforts of the mediator, the negotiations remained persistently ACRIMONIOUS.", options: ["A) Belligerent", "B) Harmonious", "C) Vitriolic", "D) Contentious"], correct: 1, topic: "English - Antonyms", year: "NDA-2024 (Mock)" },
      { q: "Brooke was FRANTIC about arranging an awesome birthday party for her son.", options: ["A) Agitated", "B) Unperturbed", "C) Reticent", "D) Turbulent"], correct: 1, topic: "English - Antonyms", year: "NDA-2024 (Mock)" },

      // English: Jumbled Sentences
      { q: "Rearrange: while offering immense opportunities, (P) / also presents complex (Q) / The rapid development of technology. (R) / ethical dilemmas that demand careful consideration. (S)", options: ["A) RPQS", "B) RQSP", "C) PRQS", "D) QPRS"], correct: 0, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)" },
      { q: "Rearrange: how individuals interact, (P) / has fundamentally altered (Q) / The pervasive influence of digital technology on daily life (R) / creating both opportunities and challenges. (S)", options: ["A) QSRP", "B) RSQP", "C) RQPS", "D) SRQP"], correct: 2, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)" },
      { q: "Rearrange: proved to be an arduous task. (P) / of the ancient map, (Q) / Despite the intricate details (R) / locating the hidden treasure (S)", options: ["A) RPQS", "B) SPRQ", "C) RQSP", "D) SQPR"], correct: 2, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)" },
      { q: "Rearrange: attracting investors globally and expanding rapidly. (P) / the innovative startup, driven by a clear vision, (Q) / achieved remarkable success, (R) / Despite significant challenges in the early stages, (S)", options: ["A) QSRP", "B) SQRP", "C) SRQP", "D) RQPS"], correct: 1, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)" },
      { q: "Rearrange: While the exact mechanisms remain unknown, (P) / researchers continue to explore (Q) / how these subtle environmental shifts influence (R) / the long-term evolutionary trajectories of species. (S)", options: ["A) QPRS", "B) PQRS", "C) PRQS", "D) RQPS"], correct: 1, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)" },

      // English: Comprehension
      { q: "According to the passage, what makes us really happy?", options: ["A) A soulful music.", "B) A soulful sculptures art.", "C) Freeing our mind.", "D) Embracing what feeds our soul."], correct: 3, topic: "English - Comprehension", year: "NDA-2024 (Mock)" },
      { q: "According to the passage, why does our amateurish attempts motivate us?", options: ["A) Because even unknown forces of the universe are assisting us in them.", "B) Because we never knew that this part ever existed inside us.", "C) Because these amateur attempts of ours are insincere ones.", "D) Because they still are clumsy and need improvement."], correct: 1, topic: "English - Comprehension", year: "NDA-2024 (Mock)" },
      { q: "What activities can nutrify soul?", options: ["A) Creative activities that needs your involvement.", "B) Any activity that doesn't touch the soul.", "C) Peaceful and calming activities.", "D) Immaculate artwork."], correct: 2, topic: "English - Comprehension", year: "NDA-2024 (Mock)" },
      { q: "What can you infer from Michelangelo's statement - 'I saw the angel in the marble and carved until I set him free'?", options: ["A) Michelangelo's soul probably didn't want to free the angel and hence his artwork portrayed the same.", "B) Michelangelo didn't like the angel and hence wanted to do away with it.", "C) Michelangelo wanted his artwork to look as close to real as possible.", "D) Michelangelo's mind felt free after setting the angel free in his artwork."], correct: 2, topic: "English - Comprehension", year: "NDA-2024 (Mock)" },
      { q: "Why do creative pursuits appeal us?", options: ["A) They nutrify our souls.", "B) Inside each one of us, is an artist craving to come out.", "C) They identify beauty of our body.", "D) They are not simple activities."], correct: 1, topic: "English - Comprehension", year: "NDA-2024 (Mock)" },

      // GAT: General Knowledge / Science / Geography / History / Polity
      { q: "Which of the following statements about the Eurozone and its membership criteria is incorrect?", options: ["A) Deficit not to exceed 3% of GDP and debt not to exceed 60%.", "B) Inflation rate must not exceed that of the three best-performing states by more than 2.5 percentage points.", "C) Denmark holds an official opt-out from adopting the Euro.", "D) Croatia became the 20th member of the Eurozone on January 1, 2023."], correct: 1, topic: "Economy / Current Affairs", year: "NDA-2024 (Mock)" },
      { q: "Sehaj's observation about a new plant is that its stem is thick with waxy layers and roots are very deep. Identify the correct habitat of the plant.", options: ["A) Desert", "B) Mountain", "C) Water", "D) Grassland"], correct: 0, topic: "Biology / Environment", year: "NDA-2024 (Mock)" },
      { q: "The section of a constitution that serves as an introductory statement, often articulating the fundamental purposes, guiding principles, and the source of authority behind the document, is known by what specific term?", options: ["A) Preamble", "B) Enacting Clause", "C) Bill of Rights", "D) Directive Principles"], correct: 0, topic: "Polity", year: "NDA-2024 (Mock)" },
      { q: "In a ballistics demonstration, a bullet of mass 50 g is fired with an initial speed of 200 m/s into a soft plywood block of thickness 2 cm. The bullet penetrates the block and emerges. If the average resistive force exerted by the plywood is 45 kN, by what percentage is the emergent speed reduced compared to its initial speed?", options: ["A) 68.4%", "B) 31.6%", "C) 90%", "D) 10%"], correct: 0, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "Consider the following statements regarding the National Real Estate Development Council (NAREDCO): 1. Established in 1998, functions as an autonomous industry body under Ministry of Housing and Urban Affairs. 2. Mandated by RERA to serve as apex self-regulatory organization. 3. Provides unified platform for government, industry and public. How many are correct?", options: ["A) Only one", "B) Only two", "C) All three", "D) None"], correct: 1, topic: "Current Affairs / Economy", year: "NDA-2024 (Mock)" },
      { q: "Which of the following statements regarding the effect of humidity on evaporation is correct?", options: ["A) The rate of evaporation decreases with increase in humidity", "B) Humidity sometimes increases the rate of evaporation, sometimes decreases", "C) Humidity does not affect evaporation", "D) The rate of evaporation decreases as the humidity decreases"], correct: 0, topic: "Physics / Geography", year: "NDA-2024 (Mock)" },
      { q: "According to the kinetic theory of gases, which of the following statements is/are true? a. Average translational kinetic energy per molecule is directly proportional to absolute temperature. b. RMS speed is inversely proportional to absolute temperature. c. Volume occupied by molecules is negligible compared to container volume.", options: ["A) a & b are true", "B) b & c are true", "C) a & c are true", "D) b & d are true"], correct: 2, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "Which of the following statements is/are correct regarding circular motion? A. A body performing circular motion always experiences a non-zero acceleration directed towards the center. B. Instantaneous work done by centripetal force is always zero. C. Magnitude of centripetal force is mv²/r directed away from center.", options: ["A) A and B", "B) B only", "C) B and C", "D) A, B and C"], correct: 0, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "This British civil servant is widely credited as one of the founders of the Indian National Congress in 1885. Following his retirement, his reclusive lifestyle earned him the epithet 'Hermit of Shimla'. Identify this prominent figure.", options: ["A) George Yule", "B) William Wedderburn", "C) Sir Henry Cotton", "D) Allan Octavian Hume"], correct: 3, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "What is the name of the organic compound with a benzene ring attached to an NH2 group?", options: ["A) Tropone", "B) Aniline", "C) Cyclohexene", "D) Benzene"], correct: 1, topic: "Chemistry", year: "NDA-2024 (Mock)" },
      { q: "Sameer sees a variety of mirrors. A: erect, same size. B: erect, diminished. C: inverted, diminished. D: inverted, magnified. Which conclusions can be drawn?", options: ["A) A- Plane mirror, B- Convex mirror, C- Concave mirror, D- Concave Mirror.", "B) A and B-Plane mirror, C and D-Concave mirror", "C) A-Plane mirror, B Concave mirror, C- Convex mirror, D- Concave Mirror.", "D) A and B Convex mirror, C and D - Concave mirror"], correct: 0, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "Which of the following are exothermic reactions? (i) Reaction of water with quick lime (ii) Dilution of an acid (iii) Evaporation of water (iv) Sublimation of Camphor", options: ["A) (i) and (ii)", "B) (ii) and (iii)", "C) (i) and (iv)", "D) (ii) and (iv)"], correct: 0, topic: "Chemistry", year: "NDA-2024 (Mock)" },
      { q: "An agricultural practice characterized by clearing forest land, cultivating crops for a few seasons until soil fertility declines, and then abandoning the plot. Also known as 'Milpa', 'Roca', 'Ladang', and 'Jhum'. This is:", options: ["A) Intensive subsistence farming", "B) Shifting cultivation", "C) Plantation agriculture", "D) Commercial grain farming"], correct: 1, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "Edward Jenner's groundbreaking work led to the development of the first successful vaccine. Which disease did this primarily target, and from what specific biological source was it derived?", options: ["A) Tuberculosis; attenuated Mycobacterium bovis", "B) Smallpox; lesions from cowpox-infected animals", "C) Rabies; dried spinal cord of infected rabbits", "D) Poliomyelitis; inactivated poliovirus cultures"], correct: 1, topic: "Biology", year: "NDA-2024 (Mock)" },
      { q: "In an experiment, samples of two colourless solutions X and Y were taken. 1. On adding turmeric solution to X, it acquired a bright yellow colour. 2. On adding phenolphthalein indicator to Y, it turned a distinct pink. 3. When dilute HCl was added dropwise to Y, effervescence was observed. Conclusion?", options: ["A) Y is a strong alkali, and X is a strong acid.", "B) Y is a basic solution containing carbonate/bicarbonate ions, and X is either acidic or neutral.", "C) X is a basic solution, and Y is an acidic solution.", "D) Both X and Y are neutral salts."], correct: 1, topic: "Chemistry", year: "NDA-2024 (Mock)" },
      { q: "Which among the following chemicals is used to purify water as a disinfectant?", options: ["A) Chlorine", "B) Ethanol", "C) Phosphorus", "D) Teflon"], correct: 0, topic: "Chemistry", year: "NDA-2024 (Mock)" },
      { q: "Consider two masses m₁ and m₂ connected through a pulley. Mass m₂ starts from rest at height h and falls down. With what speed it hits the ground? (Assume m₂ > m₁)", options: ["A) √((m₁/(m₁+m₂))gh)", "B) √(2gh)", "C) √(((m₂-m₁)/(m₁+m₂))2gh)", "D) √((m₁/(m₁+m₂))2gh)"], correct: 2, topic: "Physics", year: "NDA-2024 (Mock)" }, // Note: Standard Atwood machine formula used v = sqrt(2ah) where a = g(m2-m1)/(m1+m2)
      { q: "When a CD is seen in sunlight, rainbow-like colors are seen. This can be explained on the basis of the phenomenon of:", options: ["A) reflection and diffraction", "B) reflection and transmission", "C) diffraction and transmission", "D) refraction, diffraction and transmission"], correct: 3, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "Which Part of the Indian Constitution contains the articles that empower the Parliament to create new All-India Services?", options: ["A) Part III", "B) Part IX", "C) Part VII", "D) Part XIV"], correct: 3, topic: "Indian Polity", year: "NDA-2024 (Mock)" },
      { q: "To which of the following dynasties did the ruler Gautamiputra Satkarni belong?", options: ["A) Chalukya", "B) Pallava", "C) Shaka", "D) Satavahana"], correct: 3, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "Gold is preferred for making jewellery because it is: (a) Malleable (b) Resistant to corrosion (c) Highly reactive (d) Sonorous", options: ["A) (a) only", "B) Only (b)", "C) (a) and (b)", "D) (a), (b) and (c)"], correct: 2, topic: "Chemistry", year: "NDA-2024 (Mock)" },
      { q: "_______ was the capital city of the Vijaynagar Empire.", options: ["A) Magadha", "B) Kanchi", "C) Hampi", "D) Kalyani"], correct: 2, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "Match the following: 1. Kuka Movement 2. Mappila Rebellion 3. Bardoli Satyagraha 4. All India Kisan Congress with A. Lucknow (1936) B. Gujarat (1928) C. Kerala (1922) D. Punjab (1854-72)", options: ["A) 1-A, 2-C, 3-B, 4-D", "B) 1-D, 2-C, 3-B, 4-A", "C) 1-D, 2-C, 3-A, 4-B", "D) 3-D, 2-C, 1-A, 4-B"], correct: 1, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "Consider female Bhakti Saints: 1. Karaikkal Ammaiyar (5th-6th C) 2. Mahadeviyakka (12th C) 3. Muktabai (Late 13th C) 4. Janabai (14th C). Chronological order?", options: ["A) 2, 1, 4, 3", "B) 1, 3, 2, 4", "C) 1, 2, 3, 4", "D) 3, 1, 2, 4"], correct: 2, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "Consider properties of magnetic field lines: I) Form continuous closed loops. II) Inside magnet, run from North to South. III) Closer lines mean stronger field. IV) Compass needle aligns perpendicular to field line. Which are correct?", options: ["A) I and III only", "B) I and II only", "C) II and IV only", "D) I, III, and IV only"], correct: 0, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "Which among the following statements is correct?", options: ["A) Troposphere contains a layer of Ozone gas", "B) In stratosphere, Meteorites burn up", "C) In Mesosphere, temperature rise very rapidly", "D) In Thermosphere, radio waves are reflected back"], correct: 3, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "Two plane mirrors are placed at an angle of 60° to each other. How many images of a coin are formed, when it is placed 4 cm away from the mirror?", options: ["A) 6", "B) 5", "C) 4", "D) 3"], correct: 1, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "At a certain location, total intensity of Earth's magnetic field is B. Vertical component is B/√2. What is the angle of dip?", options: ["A) 30°", "B) 45°", "C) 60°", "D) 90°"], correct: 1, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "Among the districts of Jharkhand, which is recognized for holding extensive high-grade bauxite deposits on plateau tops?", options: ["A) Koderma", "B) Lohardaga", "C) Sahebganj", "D) Gumla"], correct: 1, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "A comet moves in an elliptical orbit around the Sun. Semi-major axis = 1.5×10¹² m, e = 0.9. If speed when farthest is V_f, what is speed when nearest (V_n) given conservation of angular momentum?", options: ["A) 3.0×10⁴ m/s", "B) 1.6×10³ m/s", "C) 3×10⁴ m/s", "D) 5.7×10⁵ m/s (Derived from V_n = V_f * (1+e)/(1-e))"], correct: 3, topic: "Physics", year: "NDA-2024 (Mock)" }, // Placeholder for numerical option
      { q: "Which of the following statements about the Great Barrier Reef is correct?", options: ["A) It is the world's second-largest coral reef system.", "B) Recognized as UNESCO site primarily for geological formations.", "C) Overall coral cover has consistently increased over past decade.", "D) It supports an exceptional biodiversity, including over 1500 species of fish."], correct: 3, topic: "Geography / Environment", year: "NDA-2024 (Mock)" },
      { q: "What is the full form of SEBI?", options: ["A) State Exchange Board of India", "B) Securities and Exchange Board of India", "C) Securities and Exchange Bank of India", "D) Standard Exchange Board of India"], correct: 1, topic: "Economy", year: "NDA-2024 (Mock)" },
      { q: "Assertion (A): A fish in a lake appears to be larger and raised to a man on the shore. Reason (R): The light rays reaching the man from the fish bend away from the normal.", options: ["A) Both A and R are true, R is correct explanation.", "B) Both A and R are true, R is not correct explanation.", "C) A is true, R is false.", "D) Both A and R are false."], correct: 0, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "The primary significance of Earth-Sun Lagrangian points lies in their role as locations where:", options: ["A) Net gravitational attraction is precisely zero.", "B) Gravitational and centrifugal forces achieve equilibrium, enabling spacecraft to maintain fixed relative position.", "C) Peak intensity regions of solar flares are observed.", "D) Planetary resonances lead to accelerated orbital decay."], correct: 1, topic: "Physics / Astronomy", year: "NDA-2024 (Mock)" },
      { q: "Emerging as a prominent school of thought in Buddhism, Mahayana emphasizes the Bodhisattva path. What is the literal Sanskrit meaning of 'Mahayana'?", options: ["A) Small Way", "B) Great Vehicle", "C) Noble Journey", "D) Expansive Path"], correct: 1, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "Consider the following pairs: 1. Kamarajar Port - First major port registered as a company. 2. Mundra Port - Largest privately owned port. 3. Visakhapatnam Port - Largest container port. How many are correctly matched?", options: ["A) Only one pair", "B) Only two pairs", "C) All three pairs", "D) None of the pairs"], correct: 1, topic: "Geography", year: "NDA-2024 (Mock)" }, // Visakha is wrong, JNPT is largest container
      { q: "Which of the following is a natural sweetener?", options: ["A) Aspartame", "B) Sucrose", "C) Sucralose", "D) Saccharin"], correct: 1, topic: "Chemistry", year: "NDA-2024 (Mock)" },
      { q: "Which of the following statements about Greenfield Expressway projects is NOT true?", options: ["A) Designed on new alignments avoiding existing urban centers.", "B) Objective includes reducing travel time and fuel consumption.", "C) Feature controlled access and advanced traffic management.", "D) Primarily involve extensive upgrading and widening of existing national highway corridors."], correct: 3, topic: "Geography / Infrastructure", year: "NDA-2024 (Mock)" },
      { q: "Which of the following was not a Portuguese colony?", options: ["A) Goa", "B) Daman", "C) Pondicherry", "D) Diu"], correct: 2, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "Known affectionately as 'Namma Metro', this system was the first in South India to operate a 750V DC third rail traction system. Which city?", options: ["A) Delhi Metro", "B) Mumbai Metro", "C) Chennai Metro", "D) Bengaluru Metro"], correct: 3, topic: "Current Affairs / Infrastructure", year: "NDA-2024 (Mock)" },
      { q: "Which of the following metals has an ore called Galena?", options: ["A) Nickel", "B) Copper", "C) Iron", "D) Lead"], correct: 3, topic: "Chemistry", year: "NDA-2024 (Mock)" },
      { q: "Assertion: Nitrates and nitrites are commonly added to processed meats. Reason: These compounds primarily help in fixing the characteristic pinkish-red color of cured meats.", options: ["A) Both are correct, R explains A", "B) Both are correct, R does not fully explain A (as they are mainly for preservation)", "C) A is true, R is false", "D) A is false, R is true"], correct: 1, topic: "Biology / Chemistry", year: "NDA-2024 (Mock)" },
      { q: "The Srimandir Parikrama Project is associated with the enhancement of the periphery of which iconic temple in Odisha?", options: ["A) Lingaraj Temple", "B) Konark Sun Temple", "C) Puri Jagannath Temple", "D) Mukteswar Temple"], correct: 2, topic: "Current Affairs", year: "NDA-2024 (Mock)" },
      { q: "The construction of the Colosseum was initiated on the site of which controversial former Emperor's opulent private palace complex?", options: ["A) Augustus", "B) Caligula", "C) Domitian", "D) Nero"], correct: 3, topic: "World History", year: "NDA-2024 (Mock)" },
      { q: "Which statement accurately describes Intensive Subsistence agriculture?", options: ["A) Prioritizes large-scale mechanization.", "B) Associated with expansive land use in sparsely populated areas.", "C) Involves small landholdings with substantial manual labor aiming for high output per unit area.", "D) Heavy reliance on shifting cultivation."], correct: 2, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "Choose the correct option: (A) Agriculture is a primary activity. (B) Favorable topography of soil is essential. (C) Suitable climate is vital. (D) Land on which crops are grown is arable land.", options: ["A) A, B, C, D are correct", "B) Only A, B, C are correct", "C) Only B, C, D are correct", "D) Only A, C, D are correct"], correct: 0, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "Which statements about mitosis in human cells are correct? A: Results in two genetically identical diploid daughter cells. B: Mature neurons and cardiac muscle cells lose ability to divide. C: During anaphase, sister chromatids separate.", options: ["A) Only A", "B) A, B, and C", "C) Only B and C", "D) Only A and B"], correct: 1, topic: "Biology", year: "NDA-2024 (Mock)" },
      { q: "Which of the following is NOT a former name of Lakshadweep?", options: ["A) Amindivi Island", "B) Kavaratti Island", "C) Minicoy Island", "D) Laccadive Island"], correct: 1, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "Which observation is incorrect about the reaction of copper sulphate and iron?", options: ["A) The colour of solution changes from green to blue", "B) Iron sulphate is the product formed", "C) Iron is more reactive than copper", "D) It is a chemical change"], correct: 0, topic: "Chemistry", year: "NDA-2024 (Mock)" },
      { q: "Consider statements: 1. Amarkantak Hills are at confluence of Vindhya and Sahyadri. 2. Biligirirangan Hills constitute easternmost part of Satpura. 3. Seshachalam Hills constitute southernmost part of Western Ghats. How many are correct?", options: ["A) Only one", "B) Only two", "C) All three", "D) None"], correct: 3, topic: "Geography", year: "NDA-2024 (Mock)" }, // All are incorrect, so D None.
      { q: "Consider statements regarding landslide susceptibility: 1. Approx 12.6% of India's land area is landslide-prone. 2. NLSM program by GSI aims to generate 1:10,000 scale susceptibility maps.", options: ["A) 2 only", "B) 1 only", "C) Both 1 and 2", "D) Neither 1 nor 2"], correct: 2, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "Insufficient exposure to sunlight causes deficiency of which vitamin?", options: ["A) Vitamin E and K", "B) Vitamin A", "C) Vitamin D", "D) Vitamin C"], correct: 2, topic: "Biology", year: "NDA-2024 (Mock)" },
      { q: "Production of human insulin in bacteria and 'Golden Rice' illustrate application of which process?", options: ["A) Fermentation", "B) Chromatographic separation", "C) Cell fusion", "D) Recombinant DNA technology"], correct: 3, topic: "Biology", year: "NDA-2024 (Mock)" },
      { q: "Which of the following was the capital of Pallavas?", options: ["A) Aihole", "B) Puhar", "C) Raichur Doab", "D) Kanchipuram"], correct: 3, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "A point object is placed 60 cm from a convex lens of focal length 30 cm. If a plane mirror is put perpendicular to principal axis at 40 cm from lens, the final image is formed at:", options: ["A) 20 cm from plane mirror, virtual", "B) 20 cm from lens, real", "C) 20 cm from plane mirror (virtual) -> actually 20cm from lens", "D) 30 cm from plane mirror, virtual"], correct: 1, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "Which of the following is known as 'bodybuilding food'?", options: ["A) Fats", "B) Carbohydrates", "C) Proteins", "D) Vitamins"], correct: 2, topic: "Biology", year: "NDA-2024 (Mock)" },
      { q: "A voltmeter of resistance 150 Ω is connected across A and B in a circuit (100 Ω resistor in parallel with voltmeter). If total current and other resistors dictate a specific drop, the reading is:", options: ["A) 40 V", "B) 20 V", "C) 15 V", "D) 25 V"], correct: 2, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "Which statement about Sohrai painting is incorrect?", options: ["A) Created by women during harvest festival.", "B) Received GI tag in 2020 recognizing origins solely in Simdega district.", "C) Depicts motifs of nature, fertility.", "D) Characterized by vibrant earth tones."], correct: 1, topic: "Art & Culture", year: "NDA-2024 (Mock)" }, // Hazaribagh, not Simdega
      { q: "Neolithic sites: I. Mehrgarh showcases uninterrupted cultural sequence from 7000 BCE. II. Gufkral and Burzahom have pit-dwellings; human burials with dogs predominantly in later phases of Gufkral.", options: ["A) I is true, II is false", "B) Both false", "C) Both true", "D) I is false, II is true"], correct: 0, topic: "History", year: "NDA-2024 (Mock)" }, // Burzahom is famous for dog burials.
      { q: "Consider statements: 1. India has more arable area than China. 2. Proportion of irrigated area is more in India than China. 3. Average productivity per hectare in Indian agriculture is higher than China. How many correct?", options: ["A) Only one", "B) Only two", "C) All three", "D) None"], correct: 1, topic: "Geography", year: "NDA-2024 (Mock)" }, // 1 and 2 are true
      { q: "The historical transition of Angkor Wat from Hindu to Buddhist worship was influenced by:", options: ["A) Arrival of Buddhist missionaries from Sri Lanka.", "B) Natural disasters.", "C) Invasion by Champa kingdom.", "D) Reign of King Jayavarman VII who embraced Mahayana Buddhism."], correct: 3, topic: "World History", year: "NDA-2024 (Mock)" },
      { q: "Coparcenary inheritance means:", options: ["A) Favourite son inheriting", "B) Eldest son inheriting", "C) Division of inheritance among all sons and daughters", "D) Division of inheritance among all sons"], correct: 2, topic: "Polity / Law", year: "NDA-2024 (Mock)" }, // Hindu Succession Act amendment includes daughters
      { q: "Wave propagation: 1. Longitudinal waves necessitate medium with non-zero bulk modulus. 2. Transverse waves require finite shear modulus, confining them to elastic solids.", options: ["A) 1 only", "B) 2 only", "C) Neither 1 nor 2", "D) Both 1 and 2"], correct: 3, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "Ultimate fate of Rani Durgavati's son, Vir Narain, during Mughal invasion:", options: ["A) Captured and died in captivity.", "B) Mortally wounded fighting alongside his mother.", "C) Died defending the fortress of Chauragarh after being sent there.", "D) Escaped to neighboring kingdom."], correct: 2, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "Which statement is correct? I. Myopia corrected by convex lens. II. Farsightedness corrected by concave lens.", options: ["A) Both I and II", "B) Only I", "C) Neither I nor II", "D) Only II"], correct: 2, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "Which correctly represents metals in decreasing order of reactivity?", options: ["A) Al > Zn > Fe > Cu", "B) Cu > Fe > Zn > Al", "C) Zn > Al > Cu > Fe", "D) Fe > Zn > Cu > Al"], correct: 0, topic: "Chemistry", year: "NDA-2024 (Mock)" },
      { q: "Buoyancy and Archimedes' principle: I. Apparent weight decreases by volume of fluid displaced. II. For an object to float partially submerged, buoyant force must equal actual weight, and its average density must be less than fluid's density.", options: ["A) Only I", "B) Both I and II", "C) Only II", "D) Neither I nor II"], correct: 2, topic: "Physics", year: "NDA-2024 (Mock)" }, // I is false, it decreases by WEIGHT of fluid displaced.
      { q: "Which statements are NOT true about inter-state distribution of scheduled caste population (2011)? A. Bihar has largest number. B. Punjab has highest percentage share. C. Maharashtra has third largest. D. Tamil Nadu has more than Andhra Pradesh.", options: ["A) A and B only", "B) B and C only", "C) C and D only", "D) A and C only"], correct: 3, topic: "Geography", year: "NDA-2024 (Mock)" }, // UP has largest number, WB is 2nd.
      { q: "Which one of the following statements is NOT correct about sound?", options: ["A) Vibration produces sound in humans.", "B) Sound can travel through vacuum.", "C) If amplitude becomes twice, loudness will be four times.", "D) Higher the frequency of vibration, shriller the sound."], correct: 1, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "Heavy Engineering Corporation (HEC) Limited is primarily located in which city?", options: ["A) Ranchi", "B) Jamshedpur", "C) Bokaro", "D) Dhanbad"], correct: 0, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "Which of the following has the highest boiling point?", options: ["A) Alkenes", "B) Alkanes", "C) Free carbon dioxide", "D) Alkynes"], correct: 3, topic: "Chemistry", year: "NDA-2024 (Mock)" },
      { q: "Fuel Cells: 1. Directly converts chemical energy of fuel to electrical energy producing water and heat. 2. ISRO conducted tests on PEMFC for Gaganyaan.", options: ["A) Both 1 and 2", "B) 2 Only", "C) 1 Only", "D) Neither 1 nor 2"], correct: 0, topic: "Current Affairs / Science", year: "NDA-2024 (Mock)" },
      { q: "In a U-tube, water (15 cm) and oil (20 cm) balance each other. Density of oil is:", options: ["A) 1000 kg/m³", "B) 1333 kg/m³", "C) 1200 kg/m³", "D) 750 kg/m³"], correct: 3, topic: "Physics", year: "NDA-2024 (Mock)" },
      { q: "A rocket travels vertically upward with constant velocity 20 m/s. After 35 seconds, fuel is cut off. It then travels as a free body. Maximum height achieved is: (g=10 m/s²)", options: ["A) 700 m", "B) 800 m", "C) 680 m", "D) 720 m"], correct: 3, topic: "Physics", year: "NDA-2024 (Mock)" }, // 700m + (v^2/2g) = 700 + 400/20 = 720m
      { q: "Which of the following is NOT an east flowing river?", options: ["A) Subarnarekha", "B) Palar", "C) Periyar", "D) Brahmani"], correct: 2, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "Which Astrobotic Technology lunar lander, launched in January 2024, experienced a critical propellant anomaly?", options: ["A) Nova-C Lander", "B) Griffin Lander", "C) Artemis Lander", "D) Peregrine Lander"], correct: 3, topic: "Current Affairs", year: "NDA-2024 (Mock)" },
      { q: "Wetland City Accreditation (WCA) scheme: 1. Recognizes cities safeguarding urban wetlands. 2. India nominated Indore, Bhopal, Udaipur. 3. Valid for three years.", options: ["A) 1 only", "B) 2 only", "C) 1 and 2 only", "D) 1, 2 and 3"], correct: 2, topic: "Environment / Current Affairs", year: "NDA-2024 (Mock)" }, // Accreditation is valid for 6 years, not 3.
      { q: "Liver gland secretes _______ that is stored in a sac called the gall bladder.", options: ["A) mucous", "B) bile juice", "C) hydrochloric acid", "D) estrogen"], correct: 1, topic: "Biology", year: "NDA-2024 (Mock)" },
      { q: "Match Disease with Affected Organs: i. Alzheimer's, ii. Diphtheria, iii. Gonorrhoea, iv. Mumps -> a. Salivary glands, b. Reproductive tract, c. Brain, d. Nose and throat.", options: ["A) i-c, ii-a, iii-b, iv-d", "B) i-d, ii-c, iii-b, iv-a", "C) i-c, ii-d, iii-a, iv-b", "D) i-c, ii-d, iii-b, iv-a"], correct: 3, topic: "Biology", year: "NDA-2024 (Mock)" },
      { q: "Consider statements about insolation: (A) Incoming solar energy intercepted by earth. (B) Varies during a day, in a season, and in a year. (C) Increases from equator towards poles.", options: ["A) Only (A) and (B) are true", "B) Only (B) and (C) are true", "C) Only (A) and (C) are true", "D) All (A), (B) and (C) are true"], correct: 0, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "Match Cyclones to Water body: i. Tauktae, ii. Yaas, iii. Katrina, iv. Ingrid -> a. Bay of Bengal, b. Gulf of Mexico, c. Arabian Sea, d. Atlantic Ocean.", options: ["A) i-d, ii-c, iii-b, iv-a", "B) i-c, ii-a, iii-d, iv-b", "C) i-c, ii-d, iii-b, iv-a", "D) i-c, ii-d, iii-a, iv-b"], correct: 1, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "Statements on women's participation: (A) A large number participated in Civil Disobedience Movement. (B) British officials and Indian nationalists felt it gave immense force.", options: ["A) (A) is true, (B) is false", "B) (A) is false, (B) is true", "C) Both (A) and (B) are true", "D) Both (A) and (B) are false"], correct: 2, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "Plants require nutrients for their growth which can be supplied through:", options: ["A) Soil and air only", "B) Soil, water and air", "C) Soil and water only", "D) soil only"], correct: 1, topic: "Biology", year: "NDA-2024 (Mock)" },
      { q: "Provincial elections 1946: 1. INC secured over 90% of non-Muslim votes. 2. Extended right to vote to 10-15% of adult population. 3. In NWFP, Muslim League formed government.", options: ["A) 1, 2 and 3", "B) 3 only", "C) 2 and 3 only", "D) 1 and 2 only"], correct: 3, topic: "History", year: "NDA-2024 (Mock)" }, // In NWFP, Congress formed the govt, not Muslim League.
      { q: "Which statement about Rock Glaciers is incorrect?", options: ["A) Surface morphology includes ridges and furrows.", "B) Exhibit measurable downslope movement.", "C) Indicator of permafrost conditions.", "D) Primarily formed by long-term accumulation of snow like true glaciers."], correct: 3, topic: "Geography", year: "NDA-2024 (Mock)" }, // Rock glaciers are mostly rock/debris with interstitial ice.
      { q: "An aircraft begins take-off run with initial velocity 10 m/s. Average acceleration is 2.5 m/s². Take-off velocity is 60 m/s. Minimum length of runway?", options: ["A) 650 m", "B) 750 m", "C) 720 m", "D) 700 m"], correct: 3, topic: "Physics", year: "NDA-2024 (Mock)" }, // (60^2 - 10^2) / (2*2.5) = (3600-100)/5 = 3500/5 = 700m
      { q: "Which of the following is called suicide bag of the cell?", options: ["A) Mitochondrion", "B) lysosome", "C) Golgi apparatus", "D) Nucleus"], correct: 1, topic: "Biology", year: "NDA-2024 (Mock)" },
      { q: "Uniform wire of 120 Ω cut into 6 equal parts. C1 = 3 parts in parallel. C2 = 2 parts in parallel. C1 and C2 in series. Equivalent resistance?", options: ["A) 20/3 Ω", "B) 50/3 Ω", "C) 10 Ω", "D) 20 Ω"], correct: 1, topic: "Physics", year: "NDA-2024 (Mock)" }, // Each part = 20 Ω. C1 = 20/3. C2 = 20/2 = 10. Total = 20/3 + 10 = 50/3 Ω
      { q: "The modern synthetic theory of evolution is based on:", options: ["A) Genetic recombination and natural selection", "B) Genetic and chromosomal mutation", "C) Reproductive isolation", "D) All of the above"], correct: 3, topic: "Biology", year: "NDA-2024 (Mock)" },
      { q: "What is the name of the graph that is drawn, when the temperature is kept constant?", options: ["A) Isotherm", "B) Isochoric and isobar", "C) Isochoric", "D) Isobar"], correct: 0, topic: "Physics / Chemistry", year: "NDA-2024 (Mock)" },
      { q: "Match Joint with Position: A. Ball and socket, B. Fixed, C. Hinge, D. Pivotal -> i. Elbow, ii. Arm and shoulder, iii. Upper jaw and head, iv. Neck and head.", options: ["A) A-i, B-iii, C-iv, D-ii", "B) A-iv, B-ii, C-i, D-iii", "C) A-ii, B-iii, C-i, D-iv", "D) A-ii, B-iv, C-iii, D-i"], correct: 2, topic: "Biology", year: "NDA-2024 (Mock)" },
      { q: "Assertion (A): Surface salinity of Mediterranean Sea is higher than North Atlantic. Reason (R): High evaporation, limited freshwater, restricted water exchange.", options: ["A) Both A and R are true and R is correct explanation.", "B) Both A and R are true, R is not correct explanation.", "C) A is true, R is false.", "D) A is false, R is true."], correct: 0, topic: "Geography", year: "NDA-2024 (Mock)" },
      { q: "Which approach did Alluri Sitaram Raju adopt to fight against colonial government in Gudem Hills?", options: ["A) Complete non-violence", "B) Formal petitions", "C) Armed guerrilla warfare tactics", "D) Hunger strikes"], correct: 2, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "Lala Lajpat Rai was also known as:", options: ["A) Sher-e-Bengal", "B) Sher-e-Maharashtra", "C) Sher-e-Kashmir", "D) Sher-e-Punjab"], correct: 3, topic: "History", year: "NDA-2024 (Mock)" },
      { q: "From V-I graphs (V on y-axis, I on x-axis), R1 is lowest slope, R3 is highest slope. Conclude:", options: ["A) R1 = R2 = R3", "B) R1 < R2 < R3", "C) R1 = R2 > R3", "D) R2 > R1 > R3"], correct: 1, topic: "Physics", year: "NDA-2024 (Mock)" }, // V = IR, slope is R. Highest slope R3 means R3 > R2 > R1
      { q: "Block m1=4 kg on table (μk=0.2), connected via pulley to m2=2 kg hanging. Total force exerted by string on pulley?", options: ["A) 18.5 N", "B) 22.2 N", "C) 31.4 N", "D) 15.7 N"], correct: 1, topic: "Physics", year: "NDA-2024 (Mock)" }, // Tension T ~ 15.7N. Force on pulley = √2 T = 1.414 * 15.7 = 22.2 N
      { q: "The economic concept 'Goldilocks effect' refers to an economy that:", options: ["A) Undergoes rapid expansion leading to correction.", "B) Experiences sustained moderate growth, avoiding overheating or recession.", "C) Is characterized by deflationary pressures.", "D) Reaches critical point of development surpassing resource consumption."], correct: 1, topic: "Economy", year: "NDA-2024 (Mock)" },
      { q: "Maximum and minimum values of resultant of two forces are 40 and 20. Magnitude if acting perpendicular?", options: ["A) 10√10 units", "B) 30 units", "C) 20 units", "D) 40 units"], correct: 0, topic: "Physics", year: "NDA-2024 (Mock)" }, // F1+F2=40, F1-F2=20 => F1=30, F2=10. Perpendicular resultant = √(900+100) = √1000 = 10√10
      { q: "Stream of water (20 m/s, area 10^-1 m²) hits a vertical wall. Force exerted assuming no rebound?", options: ["A) 40000 N", "B) 400 N", "C) 2250 N", "D) 4000 N"], correct: 0, topic: "Physics", year: "NDA-2024 (Mock)" }, // F = ρAv² = 1000 * 0.1 * 400 = 40000 N
      { q: "PRITHVI Vigyan scheme is implemented by which ministry?", options: ["A) Ministry of Science and Technology", "B) Ministry of Environment, Forest and Climate Change", "C) Ministry of Agriculture", "D) Ministry of Earth Sciences"], correct: 3, topic: "Current Affairs", year: "NDA-2024 (Mock)" }
];

// ── QUESTION BANK 11 ────────────────────────────────────────────────────────
const QUESTION_BANK_11 = [
  {
    "q": "Bana in Sanskrit, Lyly in English and Prasad in Hindi are celebrated for their florid style.",
    "options": [
      "A) ornate",
      "B) rich",
      "C) refined",
      "D) rambling"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Very few of our batsmen have any real consistency.",
    "options": [
      "A) constancy",
      "B) competence",
      "C) permanence",
      "D) uniformity"
    ],
    "correct": 3,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "For better health we must refrain from smoking.",
    "options": [
      "A) dissuade",
      "B) desist",
      "C) prevent",
      "D) curb"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "He gave an evocative rendering of his recent poems.",
    "options": [
      "A) thrilling",
      "B) enchanting",
      "C) emotional",
      "D) incantatory"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Why did you make that, flippant remark?",
    "options": [
      "A) highly critical",
      "B) not showing deserved respect",
      "C) casual",
      "D) indifferent"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "The weavers have to do monotonous work.",
    "options": [
      "A) autonomous",
      "B) irksome",
      "C) exhausting",
      "D) repetitive"
    ],
    "correct": 3,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "He is very intelligent, but ill-favored by nature.",
    "options": [
      "A) unlucky",
      "B) weak in health",
      "C) short-tempered",
      "D) ugly"
    ],
    "correct": 3,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "He is a sycophant who tries to win over politicians.",
    "options": [
      "A) a psychologist",
      "B) an opportunist",
      "C) an unscrupulous man",
      "D) a flatterer"
    ],
    "correct": 3,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Please do not interfere with my work.",
    "options": [
      "A) meddle",
      "B) help",
      "C) object",
      "D) copy"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "There was no ostensible reason for her being angry at her husband's remarks.",
    "options": [
      "A) hidden",
      "B) covert",
      "C) apparent",
      "D) secret"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "He was deeply depressed over the news. (Find Antonym)",
    "options": [
      "A) satisfied",
      "B) elated",
      "C) impressed",
      "D) affected"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "Ashoka was a magnanimous king. (Find Antonym)",
    "options": [
      "A) Small",
      "B) petty",
      "C) kind",
      "D) majestic"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "Popular fiction in a sense has enriched world literature. (Find Antonym)",
    "options": [
      "A) devalued",
      "B) undervalued",
      "C) depreciated",
      "D) impoverished"
    ],
    "correct": 2,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "The speaker was irritated with his puerile questions. (Find Antonym)",
    "options": [
      "A) impertinent",
      "B) serious",
      "C) inane",
      "D) irrelevant"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "He wanted to inaugurate the project right on schedule. (Find Antonym)",
    "options": [
      "A) terminate",
      "B) inculcate",
      "C) facilitate",
      "D) ameliorate"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "I cannot see much likeness between the two boys. (Find Antonym)",
    "options": [
      "A) enmity",
      "B) hatred",
      "C) difference",
      "D) dislike"
    ],
    "correct": 2,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "The wise say that life is meant not merely to accumulate wealth but for self-realization. (Find Antonym)",
    "options": [
      "A) amass",
      "B) produce",
      "C) scatter",
      "D) gather"
    ],
    "correct": 2,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "Real happiness does not lie in material possessions alone. (Find Antonym)",
    "options": [
      "A) physical",
      "B) essential",
      "C) spiritual",
      "D) manual"
    ],
    "correct": 2,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "A lady of few words she is given to laconic answer. (Find Antonym)",
    "options": [
      "A) copious",
      "B) lingering",
      "C) terse",
      "D) brief"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "The minister was accused of indulging in nepotism. (Find Antonym)",
    "options": [
      "A) imparity",
      "B) hatred",
      "C) condemnation",
      "D) indifference"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "Spot the error: When shall we (a)/ arrive (b)/ to our destination ?(c)/ No error (d)",
    "options": [
      "A) When shall we",
      "B) arrive",
      "C) to our destination?",
      "D) No error"
    ],
    "correct": 2,
    "topic": "English - Spotting Errors",
    "year": "Mock Test"
  },
  {
    "q": "Spot the error: Based on the newspaper reports (a)/ we can conclude that (b)/ many accidents caused by reckless driving (c)/ No error (d)",
    "options": [
      "A) Based on the newspaper reports",
      "B) we can conclude that",
      "C) many accidents caused by reckless driving",
      "D) No error"
    ],
    "correct": 2,
    "topic": "English - Spotting Errors",
    "year": "Mock Test"
  },
  {
    "q": "Spot the error: Females (a)/ are not appointed(b)/ in our college (c)/ No error (d)",
    "options": [
      "A) Females",
      "B) are not appointed",
      "C) in our college",
      "D) No error"
    ],
    "correct": 3,
    "topic": "English - Spotting Errors",
    "year": "Mock Test"
  },
  {
    "q": "Spot the error: The officer (a)/ is angry on the clerk (b)/ for not attending to the work (c)/ No error (d)",
    "options": [
      "A) The officer",
      "B) is angry on the clerk",
      "C) for not attending to the work",
      "D) No error"
    ],
    "correct": 1,
    "topic": "English - Spotting Errors",
    "year": "Mock Test"
  },
  {
    "q": "Spot the error: No sooner (a)/ I had spoken (b)/ than he left (c)/ No error (d)",
    "options": [
      "A) No sooner",
      "B) I had spoken",
      "C) than he left",
      "D) No error"
    ],
    "correct": 1,
    "topic": "English - Spotting Errors",
    "year": "Mock Test"
  },
  {
    "q": "What is the main contention of the passage about the Printing Press?",
    "options": [
      "A) To stress the popularity of the printing press.",
      "B) To point out the disappointment of serious readers.",
      "C) To shed light on the morale of the publishers.",
      "D) To bring out the evil impacts of the printing press."
    ],
    "correct": 3,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "Many things have happened _______ I met you last.",
    "options": [
      "A) before",
      "B) when",
      "C) from",
      "D) since"
    ],
    "correct": 3,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "If _______ permits we will go put for a walk.",
    "options": [
      "A) climate",
      "B) whether",
      "C) weather",
      "D) whither"
    ],
    "correct": 2,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "His persuasive tone was able to tackle the boy whom other teachers had found _______.",
    "options": [
      "A) peripatetic",
      "B) obdurate",
      "C) tenacious",
      "D) squeamish"
    ],
    "correct": 1,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "I always fall _______ old friends in times of need.",
    "options": [
      "A) over",
      "B) through",
      "C) back on",
      "D) off"
    ],
    "correct": 2,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "The campers _______ their tents at the base of the mountain.",
    "options": [
      "A) established",
      "B) grounded",
      "C) installed",
      "D) pitched"
    ],
    "correct": 3,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "To take with a grain of salt:",
    "options": [
      "A) To take with some reservation",
      "B) To take with total disbelief",
      "C) To take whole heartedly",
      "D) To take seriously"
    ],
    "correct": 0,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
  {
    "q": "To bring one's eggs to a bad market:",
    "options": [
      "A) To face on humiliating situation",
      "B) To bring one's commodities to a market where there is no demand for them",
      "C) To show one's talents before audience which is incapable of appreciating them",
      "D) To fail in one's plans because one goes to the wrong people for help"
    ],
    "correct": 3,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
   { q: "Neither of the proposals (a)/ submitted by the committee (b)/ are acceptable. (c)/ No error (d)", options: ["A) a", "B) b", "C) c", "D) d"], correct: 2, topic: "English - Spotting Errors", year: "NDA-2024 (Mock)" },

      // English: Synonyms
      { q: "The public CONTEMNED the politician's deceptive tactics.", options: ["A) Praise", "B) Scorn", "C) Revere", "D) Approve"], correct: 1, topic: "English - Synonyms", year: "NDA-2024 (Mock)" },
      { q: "The object HOVERED over us.", options: ["A) Oscillated", "B) Careened", "C) Plummeted", "D) Poised"], correct: 3, topic: "English - Synonyms", year: "NDA-2024 (Mock)" },
      { q: "The INCESSANT chatter from the next cubicle left him utterly exasperated.", options: ["A) Amused", "B) Confused", "C) Weary", "D) Annoyed"], correct: 3, topic: "English - Synonyms", year: "NDA-2024 (Mock)" }, // Note: Contextual synonym for exasperated/incessant effect
      { q: "City leaders have ADDUCED attracting businesses and keeping young professionals here as motives.", options: ["A) Inferred", "B) Presented", "C) Concluded", "D) Disputed"], correct: 1, topic: "English - Synonyms", year: "NDA-2024 (Mock)" },
      { q: "Despite the overwhelming odds, the INTREPID explorer continued his journey.", options: ["A) Impetuous", "B) Apprehensive", "C) Prudent", "D) Dauntless"], correct: 3, topic: "English - Synonyms", year: "NDA-2024 (Mock)" },

      // English: Word Pairs (Confusables)
      { q: "Select the option that appropriately describes 'Perspicacity' and 'Perspicuity':", options: ["A) Perspicacity means ability to discern and Perspicuity means lucidity of expression", "B) Perspicacity means lucidity of expression and Perspicuity means ability to discern", "C) Perspicacity means tenacity and Perspicuity means lucidity of expression", "D) Perspicacity means ability to discern and Perspicuity means tenacity"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Deify' and 'Defy':", options: ["A) To deify means to confer upon one the status of God and to defy means to oppose", "B) To deify means to confer upon one the status of God and to defy means to deny", "C) To deify means to oppose and to defy means to confer upon one the status of God", "D) To deify means to oppose and to defy means to deny"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Evoke' and 'Invoke':", options: ["A) Evoke means to elicit a response and Invoke means to provoke", "B) Evoke means to call upon through an appeal and Invoke means to elicit a response", "C) Evoke means to provoke and Invoke means to call upon through an appeal", "D) Evoke means to elicit a response and Invoke means to call upon through an appeal"], correct: 3, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Sympathy' and 'Empathy':", options: ["A) Sympathy means sharing another's feelings and Empathy means understanding another's feelings", "B) Sympathy means expressing another's feelings and Empathy means sharing another's feelings", "C) Sympathy means pitying another's feelings and Empathy means emphasising another's feelings", "D) Sympathy means emphasising another's feelings and Empathy means pitying another's feelings"], correct: 2, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Accept' and 'Except':", options: ["A) Accept means to exclude and Except means to agree", "B) Accept means to agree and Except means to extend", "C) Accept means to agree and Except means to exclude", "D) Accept means to extend and Except means to agree"], correct: 2, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Reward' and 'Award':", options: ["A) Reward is compensation for effort and Award is prize for recognition", "B) Reward is prize for recognition and Award is compensation for effort", "C) Reward is prize for recognition and Award is gift from someone", "D) Reward is gift from someone and Award is compensation for effort"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Emigrate' and 'Immigrate':", options: ["A) Emigrate means to illegally go to another country and Immigrate means to arrive at another country", "B) Emigrate means to arrive at another country and Immigrate means to leave for another country", "C) Emigrate means to leave for another country and Immigrate means to illegally enter a country", "D) Emigrate means to leave for another country and Immigrate means to arrive at another country"], correct: 3, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Immolate' and 'Emulate':", options: ["A) Immolate means to sacrifice and Emulate means to follow someone out of admiration", "B) Immolate means to burn and Emulate means to wear ornaments", "C) Immolate means to burn and Emulate means to simulate", "D) Immolate means to destroy and Emulate means to imitate"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Peek', 'Peak', and 'Pique':", options: ["A) Peek: To look quickly/furtively. Peak: Pointed top. Pique: Stimulate interest or irritate.", "B) Peek: Stimulate interest. Peak: Look quickly. Pique: Pointed top.", "C) Peek: Ship's hold. Peak: Disappear quickly. Pique: Pointed top.", "D) Peek: Look quickly. Peak: Feeling of irritation. Pique: Highest point of sound wave."], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Lightening' and 'Lightning':", options: ["A) Lightening: making something less dark/heavy. Lightning: sudden high-voltage electrical discharge.", "B) Lightening: reduction of mass. Lightning: loud sonic boom.", "C) Lightening: illuminating a space. Lightning: spontaneous combustion.", "D) Lightening: swift movement of light. Lightning: gradual decrease in pressure."], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },

      // English: Antonyms
      { q: "I have never heard of such a DARING crime.", options: ["A) Audacious", "B) Circumspect", "C) Vigilant", "D) Craven"], correct: 3, topic: "English - Antonyms", year: "NDA-2024 (Mock)" },
  {
    q: "A solid cube of iron (specific gravity = 8) is melted into sheets. The side of the cube is 1m. The sheets are used to make a hollow cube. This cube floats such that its whole volume is inside water. What should be the minimum length of side of such a cube?",
    options: [
      "A) 2.0 m",
      "B) 2.5 m",
      "C) 2.75 m",
      "D) 3.0 m"
    ],
    correct: 0,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "A vessel contains oil of density 0.8 gm/cm3 over mercury of density 13.6 gm/cm3. A homogeneous sphere floats with half of its volume immersed in mercury and the other half in oil. The density of the material of the sphere in CGS unit is",
    options: [
      "A) 3.3",
      "B) 6.4",
      "C) 7.2",
      "D) 12.8"
    ],
    correct: 2,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "Consider the following statements: A body weighs less at the equator than at the poles because: \n1. earth rotates about its axis. \n2. the ice cap at the poles increases gravitational pull. \n3. equatorial diameter is greater than the polar diameter. \n4. of some unknown facts. \nWhich of the statements given above is/are incorrect?",
    options: [
      "A) 1 and 2",
      "B) 3 only",
      "C) 1 and 3",
      "D) 4 only"
    ],
    correct: 3,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "A bullet travelling horizontally hits a block kept at rest on a horizontal surface and gets embedded into it, the two together then move with a uniform velocity. Which one of the following conservation laws holds?",
    options: [
      "A) Conservation of angular momentum",
      "B) Conservation of kinetic energy",
      "C) Conservation of linear momentum",
      "D) Conservation of velocity"
    ],
    correct: 2,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "On planet Earth, there is no centrifugal force at the",
    options: [
      "A) Equator",
      "B) Tropic of cancer",
      "C) Tropic of Capricorn",
      "D) Poles"
    ],
    correct: 3,
    topic: "Geography / Physics",
    year: "NDA Mock Test"
  },
  {
    q: "If the ratio of the weight of a man in a stationary lift and when it is moving downwards with uniform acceleration 'a' is 3: 2, then the value of 'a' is",
    options: [
      "A) 3g/2",
      "B) g/3",
      "C) g",
      "D) 2g/3"
    ],
    correct: 1,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "An object is undergoing a non-accelerated motion. Its rate of change of momentum is",
    options: [
      "A) a non-zero constant",
      "B) zero",
      "C) not a constant",
      "D) None of the above"
    ],
    correct: 1,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "A force F is applied on a body (which moves on a straight line) for a duration of 3 s. The momentum of the body changes from 10 g cm/s to 40 g cm/s. The magnitude of the force F is",
    options: [
      "A) 10 dyne",
      "B) 10 newton",
      "C) 120 dyne",
      "D) 12 dyne"
    ],
    correct: 0,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "Which among the following thermometers is preferred for measuring temperature around 125°C?",
    options: [
      "A) Mercury thermometer",
      "B) Constant volume gas thermometer",
      "C) Optical pyrometer",
      "D) Platinum resistance thermometer"
    ],
    correct: 2,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "For a steel boat floating on a lake, the weight of the water displaced by the boat is",
    options: [
      "A) less than the weight of the boat",
      "B) more than the weight of the boat",
      "C) equal to the weight of the part of the boat which is below the water level of the lake",
      "D) equal to the weight of the boat"
    ],
    correct: 3,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "The time period of a simple pendulum oscillating in a laboratory at north pole is 4s. Accounting for earth's rotation only, what will be the time period of this pendulum oscillating in a laboratory at equator?",
    options: [
      "A) Less than 4s",
      "B) More than 4s",
      "C) Equal to 4s",
      "D) Infinity"
    ],
    correct: 1,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "Sound moves with higher velocity if",
    options: [
      "A) Pressure of the medium is decreased",
      "B) Temperature of the medium is increased",
      "C) Humidity of the medium is increased",
      "D) Both B and C"
    ],
    correct: 2,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "When light waves travel from air to glass, which variables are affected?",
    options: [
      "A) Wavelength, frequency and velocity",
      "B) Velocity and frequency only",
      "C) Wavelength and frequency only",
      "D) Wavelength and velocity only"
    ],
    correct: 3,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "An object is placed at a distance of 12 cm from a convex lens on its principal axis and a virtual image of certain size is formed. If the object is moved further 8 cm away from the lens, a real image of the same size as that of the virtual image is formed. Which one of the following is the focal length of the lens?",
    options: [
      "A) 15 cm",
      "B) 18 cm",
      "C) 16 cm",
      "D) 20 cm"
    ],
    correct: 1,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "'The stars seem to be higher on the sky than they actually are'. This can be explained by",
    options: [
      "A) atmospheric refraction",
      "B) dispersion of light",
      "C) total internal reflection",
      "D) diffraction of light"
    ],
    correct: 0,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "An object is placed at the focus of a concave mirror. The image will be",
    options: [
      "A) real, inverted, same size at the focus",
      "B) real, upright, same size at the focus",
      "C) virtual, inverted, highly enlarged at infinity",
      "D) real, inverted, highly enlarged at infinity"
    ],
    correct: 3,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "Assertion (A): A person stands at a distance of 1m in front of a concave mirror. If the radius of curvature of the mirror is 4m, the image of the person lies at a distance 2m behind the mirror.\nReason (R): The general mirror equation confirms the location of the image from the mirror and it could be a real image.",
    options: [
      "A) Both A and R are individually true and R is the correct explanation of A",
      "B) Both A and R are individually true but R is NOT the correct explanation of A",
      "C) A is true but R is false",
      "D) A is false but R is true"
    ],
    correct: 2,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "When an electric bulb breaks, what is the reason for a mild bang?",
    options: [
      "A) A chemical reaction between the enclosed gases",
      "B) Compressed gases rush out suddenly",
      "C) The air rushes in to fill the evacuated space",
      "D) None of the above"
    ],
    correct: 2,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "A wire has a resistance of 32 ohms. It is melted and drawn into a wire of half of its original length. What is the resistance of the new wire?",
    options: [
      "A) 32 ohms",
      "B) 16 ohms",
      "C) 8 ohms",
      "D) 4 ohms"
    ],
    correct: 2,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "The effective resistance of three equal resistances, each of resistance r, connected in parallel, is",
    options: [
      "A) 3/r",
      "B) r/3",
      "C) 3r",
      "D) r^3"
    ],
    correct: 1,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "Magnets attract magnetic substances are iron, nickel, cobalt, etc. They can also repel",
    options: [
      "A) paramagnetic substances",
      "B) ferromagnetic substances",
      "C) diamagnetic substances",
      "D) non-magnetic substances"
    ],
    correct: 2,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "The earth's magnetic field is approximately",
    options: [
      "A) 1 Tesla",
      "B) 2 Gauss",
      "C) 10^4 Tesla",
      "D) 1 Gauss"
    ],
    correct: 3,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "Repeaters used in telephone links are:",
    options: [
      "A) Rectifiers",
      "B) Oscillators",
      "C) Amplifiers",
      "D) Transformers"
    ],
    correct: 2,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "If an a-particle is projected normally through a uniform magnetic field, then the path of the a-particle inside the field will be",
    options: [
      "A) circular",
      "B) parabolic",
      "C) elliptical",
      "D) a straight line"
    ],
    correct: 0,
    topic: "Physics",
    year: "NDA Mock Test"
  },
  {
    q: "One litre of an unknown gas weighs 1.25 g at STP. Which one of the following can be the formula for the gas?",
    options: [
      "A) O2",
      "B) CO",
      "C) CO2",
      "D) SO2"
    ],
    correct: 1,
    topic: "Chemistry",
    year: "NDA Mock Test"
  },
  {
    q: "Which is the rarest naturally occurring element of earth?",
    options: [
      "A) Gold",
      "B) Antimony",
      "C) Germanium",
      "D) Astatine"
    ],
    correct: 3,
    topic: "Chemistry",
    year: "NDA Mock Test"
  },
  {
    q: "Which among the following is a chemical change?",
    options: [
      "A) A wet towel dries in the sun",
      "B) Lemon juice added to tea causing its colour to change",
      "C) Hot air rises over a radiator",
      "D) Coffee is brewed by passing steam through ground coffee"
    ],
    correct: 1,
    topic: "Chemistry",
    year: "NDA Mock Test"
  },
  {
    q: "Which of the following pairs is/are correctly matched? \n1. Isotopes: Atoms with same atomic number but different atomic mass \n2. Isobars: Atoms with same number of neutrons but different atomic number \n3. Isotones: Atoms with same mass number but different atomic number",
    options: [
      "A) 1, 2 and 3",
      "B) 1 only",
      "C) 1 and 2 only",
      "D) 2 only"
    ],
    correct: 1,
    topic: "Chemistry",
    year: "NDA Mock Test"
  },
  {
    q: "Which one of the following pairs of elements is most essential for building cells in the human body?",
    options: [
      "A) Nitrogen & Aluminium",
      "B) Carbon and Calcium",
      "C) Nitrogen & Carbon",
      "D) Calcium and Phosphorus"
    ],
    correct: 2,
    topic: "Biology / Chemistry",
    year: "NDA Mock Test"
  },
  {
    q: "Which of the statements regarding carbon dioxide is/are correct? \n1. It is prepared on large scale by the action of water on lime. \n2. In the solid form it can be used as a refrigerant.",
    options: [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    correct: 1,
    topic: "Chemistry",
    year: "NDA Mock Test"
  },
  
  {
    "q": "DIRECTIONS: This question consists of two statements, Statement I and Statement II. You are to examine these two statements carefully and select the answer to these items using the codes given below.\nStatement I: Carbon dioxide is a compound\nStatement II: Carbon and Oxygen combine together in the ratio 3: 8 by mass.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I.",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I.",
      "C) Statement I is true but Statement II is false.",
      "D) Statement I is false but Statement II is true."
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which among the following is an element?",
    "options": [
      "A) Alumina",
      "B) Brass",
      "C) Graphite",
      "D) Silica"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Iron nails are dipped into blue copper sulphate solution. After sometime iron nails are",
    "options": [
      "A) dissolved and blue colour is discharged",
      "B) dissolved but blue colour is not discharged",
      "C) not dissolved and blue colour is not discharged",
      "D) not dissolved but blue colour is discharged"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following is a double salt?",
    "options": [
      "A) K4 [Fe(CN)6]",
      "B) K2 SO4. AL2 (SO4)3.24H2O",
      "C) CuSO4.5H2O",
      "D) NaCl"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "What is the purpose of adding plasticizers in paint manufacturing process?",
    "options": [
      "A) They act as a film-forming constituent",
      "B) They reduce the viscosity",
      "C) They prevent the polymerization and condensation",
      "D) They provide elasticity to the film and minimize its cracking"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following materials is suitable for water purification?",
    "options": [
      "A) Silicones",
      "B) Zeolites",
      "C) Asbestos",
      "D) Quartz"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "The major component used in preparation of different types of glasses is",
    "options": [
      "A) Silica",
      "B) Sodium borate",
      "C) Calcium silicate",
      "D) Sodium silicate"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "The concentration of hydrochloric acid in a given solution is 10^-8 M. What is the value of pH for this solution?",
    "options": [
      "A) 7",
      "B) > 7 but not 14",
      "C) < 7",
      "D) 14"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Statement I: Metal ions are Lewis acids. \nStatement II: Metal ions are electron pair acceptors.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I.",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I.",
      "C) Statement I is true but Statement II is false.",
      "D) Statement I is false but Statement II is true."
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Kinetic viscosity of a given liquid is the ratio of the",
    "options": [
      "A) coefficient of viscosity to the density",
      "B) coefficient of viscosity to the surface tension",
      "C) density to the coefficient of viscosity",
      "D) surface tension to the coefficient of viscosity"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following types of plants produces spores and embryo, but without seeds and vascular tissues?",
    "options": [
      "A) Gymnosperms",
      "B) Pteridophytes",
      "C) Bryophytes",
      "D) Angiosperms"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following crops would be preferred for sowing in order to enrich the soil with nitrogen?",
    "options": [
      "A) Wheat",
      "B) Mustard",
      "C) Sunflower",
      "D) Gram"
    ],
    "correct": 3,
    "topic": "Agriculture",
    "year": "Mock Test"
  },
  {
    "q": "The main function of the inner bark of a woody plant is to",
    "options": [
      "A) transport minerals and water from the roots to the leaves",
      "B) act as a membrane impermeable to water and gas",
      "C) transport food from the leaves to the other parts of the plant",
      "D) protect the plant from herbivorous animals"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "In human beings, the digestion of proteins starts in which part of the alimentary canal?",
    "options": [
      "A) Mouth",
      "B) Stomach",
      "C) Doudenum",
      "D) Ileum"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following diseases is caused by bacteria and spreads through faecal matter by houseflies?",
    "options": [
      "A) Pertussis",
      "B) Typhoid",
      "C) Diphtheria",
      "D) Chickenpox"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Due to accumulation of which one of the following, joggers experience pain in their leg muscles after running?",
    "options": [
      "A) Lactic acid",
      "B) Acetic acid",
      "C) Malic acid",
      "D) Citric acid"
    ],
    "correct": 0,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Release of which one of the following chemicals is responsible for causing fatigue after muscular activity in human beings?",
    "options": [
      "A) Glucuronic acid",
      "B) Uric acid",
      "C) Pyruvic acid",
      "D) Lactic acid"
    ],
    "correct": 3,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following organs breaks down fat to produce cholesterol?",
    "options": [
      "A) Intestine",
      "B) Liver",
      "C) Lungs",
      "D) Kidneys"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "After entering the human body through mosquito bite, the malarial parasite (plasmodium) shows initial multiplication in",
    "options": [
      "A) Spinal chord",
      "B) Blood",
      "C) Liver",
      "D) Spleen"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements regarding osmosis in animal cells:\n1. If the water potential of the solution Surrounding the cell is too high, the cell shrinks.\n2. If the water potential of the solution surrounding the cell is too low, the cell swells and bursts.\n3. It is important to maintain a constant water potential inside the animal body.\n4. In animal cells, water potential far exceeds the solute potential.\nWhich of the statements given above is/are correct?",
    "options": [
      "A) 1 and 2",
      "B) 3 only",
      "C) 4 only",
      "D) 2 and 3"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Who of the following was a contemporary of Alexander, the Great?",
    "options": [
      "A) Bimbisara",
      "B) Chandragupta Maurya",
      "C) Ashoka",
      "D) Pushyamitra Sunga"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "The themes of the murals of the Ajanta Caves are:\n1. Decorative designs which include a variety of animals, trees and flowers.\n2. Portraits of various Buddhas and Bodhiysattvas.\n3. Narrative scenes portraying Jataka stories.\nSelect the correct answer using the code given below.",
    "options": [
      "A) 1, 2 and 3",
      "B) 2 and 3 only",
      "C) 1 and 3 only",
      "D) 1 and 2 only"
    ],
    "correct": 2,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "During Aurangzeb's reign, whose duty was it to see that people lived their lives in accordance with the 'Sharia'?",
    "options": [
      "A) Ahadis",
      "B) Mansabhdars",
      "C) Muhtasibs",
      "D) Walashuhis"
    ],
    "correct": 0,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements:\n1. The Indian National Congress was formed during the Viceroyalty of Lord Dufferin.\n2. The first President of Indian National Congress was Woomesh Chandra Banerji.\n3. The first session of the Indian National Congress was held in Calcutta.\n4. In the first session of the Indian National Congress some government officials were also present.\nWhich of the following statements given above are correct?",
    "options": [
      "A) 1, 2 and 3 only",
      "B) 1, 2 and 4 only",
      "C) 3 and 4 only",
      "D) 1, 2, 3 and 4"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following pairs is correctly matched?",
    "options": [
      "A) Lord Cornwallis: Subsidiary Alliance",
      "B) Lord Dalhousie: Permanent Settlement of Bengal",
      "C) Lord Lytton: Doctrine of Lapse",
      "D) Lord Curzon: Partition of Bengal"
    ],
    "correct": 3,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Due to the leadership and success in which one of the following did Vallabhbhai Patel get the title of 'Sardar'?",
    "options": [
      "A) Kheda Satyagraha",
      "B) Non-Cooperation Movement",
      "C) Bardoli Satyagraha",
      "D) Civil Disobedience Movement"
    ],
    "correct": 2,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Who among the following was not associated with the Lahore conspiracy case?",
    "options": [
      "A) Bhagat Singh",
      "B) Surya Sen",
      "C) Rajguru",
      "D) Sukhdev"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following with regard to the Poona Pact, 1932 is not correct?",
    "options": [
      "A) Adequate representation of depressed sections in government jobs",
      "B) Reservation of seats for the depressed classes in the provincial legislature",
      "C) Acceptance of joint electorate system",
      "D) Reservation of seats for the depressed classes in the central legislature"
    ],
    "correct": 0,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "The core of the safety-valve thesis rests on the assumption that",
    "options": [
      "A) a violent anti-colonial revolution was bound to occur unless a constitutional platform like the congress was founded.",
      "B) the congress would assist the British in administering the colony.",
      "C) the congress leaders would constitute the colonial elite.",
      "D) the congress as a party would assist the colonial rulers to implement political and social reforms."
    ],
    "correct": 0,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "The First Anglo- Burmese War was concluded by a treaty. Which one among the following is that?",
    "options": [
      "A) Treaty of Bharma",
      "B) Treaty of Tamu",
      "C) Treaty of Bhamo",
      "D) Treaty of Yandabo"
    ],
    "correct": 3,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "The Jury Act of 1827 was opposed by many Indians. One of the grounds for opposing it was that it denied both to the Hindus and Mohammedans the honor of a seat on the Grand Jury. Which among the following was known for his opposition to the Jury Act?",
    "options": [
      "A) Gopal Krishna Gokhale",
      "B) Lord Sinha",
      "C) Sir Syed Ahmed Khan",
      "D) Raja Rammohan Roy"
    ],
    "correct": 3,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Assertion (A): The Government of India Act of 1858 transferred the governance of India from the East India Company to the Crown.\nReason (R): The East India Company was unwilling to administer India any more.",
    "options": [
      "A) Both A and R are individually true and R is the correct explanation of A",
      "B) Both A and R are individually true but R is NOT the correct explanation of A",
      "C) A is true but R is false",
      "D) A is false but R is true"
    ],
    "correct": 2,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Who of the following published a famous pamphlet known as 'Right of Mass' and urged the people in England, America and France to fight for their liberty?",
    "options": [
      "A) Thomas Jefferson",
      "B) Thomas Paine",
      "C) John Locke",
      "D) Jean Jacques Rousseau"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Statement I: The Russian Revolution of 1917 inspired the Indian working-class movement.\nStatement II: The Non-Cooperation Movement (1921-22) saw the involvement of the Indian working class.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I",
      "C) Statement I is true but Statement II is false",
      "D) Statement I is false but Statement II is true."
    ],
    "correct": 0,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following cities is located on the bank of the Irrawaddy river?",
    "options": [
      "A) Bangkok",
      "B) Hanoi",
      "C) Manila",
      "D) Yangon"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "In which one of the following areas is monsoon climate found?",
    "options": [
      "A) Pacific Coast of Columbia",
      "B) South-Eastern United States",
      "C) Southern Part of South Africa",
      "D) Central California"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Foucault experiment is proof of which one of the following?",
    "options": [
      "A) Revolution of Earth",
      "B) Rotation of Earth",
      "C) Rotation of Moon",
      "D) Revolution of Moon"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following is the time required for the earth to return to a given point in its orbit with reference to fixed stars called?",
    "options": [
      "A) Lunar year",
      "B) Solar year",
      "C) Tropical year",
      "D) Sidereal year"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which among the following planets is smaller in size than the earth?",
    "options": [
      "A) Neptune",
      "B) Venus",
      "C) Saturn",
      "D) Uranus"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "What is the reason for the major hot deserts of the world lying in the western part of the tropical latitude?",
    "options": [
      "A) They lie in the rain-shadow area of the mountains",
      "B) They are influenced by trade winds",
      "C) They are influenced by monsoon winds",
      "D) They are influenced by dry winds"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following statements are correct?\n1. In a cyclone, the area of low pressure is at the centre surrounded by the areas of high pressure.\n2. In a cyclone, the areas of low pressure surround the area of high pressure\n3. In an anti-cyclone, the area of high pressure is surrounded by the areas of low pressure\n4. In an anti-cyclone, the area of low pressure is surrounded by the areas of high pressure",
    "options": [
      "A) 1 and 2",
      "B) 1 and 3",
      "C) 1 and 4",
      "D) 2 and 4"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "The exceptionally high and low tides that occur at the time of the new moon or the full moon when the Sun, the Moon and the Earth are approximately aligned is called",
    "options": [
      "A) Spring",
      "B) Fall",
      "C) Neap",
      "D) Diurnal"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Rain shadow effect is associated with",
    "options": [
      "A) Cyclonic rainfall",
      "B) Orographic rainfall",
      "C) Convectional rainfall",
      "D) Frontal rainfall"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following statements is not correct?",
    "options": [
      "A) More than 50% of world's animal species are found in tropical rain forest",
      "B) One-third of land surface is arid or semi-arid",
      "C) Floating plants (phytoplankton) in the ocean produce over half the world's oxygen",
      "D) World's important deserts are located across the equator"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "When the winds blow from all sides to the central low in an anticlockwise direction, then this phenomenon is known as",
    "options": [
      "A) anti-tropical cyclones of southern hemisphere",
      "B) temperate cyclones of northern hemisphere",
      "C) tropical cyclones of southern hemisphere",
      "D) tropical cyclones of northern hemisphere"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Statement I: There is a large-scale fluctuation of oil flow from oil wells prior to earthquakes.\nStatement II: Tectonic stress accumulates to a certain level, the pore pressure within a deep oil bearing stratum reaches its breaking strength causing oil to sprout along the oil wells.",
    "options": [
      "A) Both the statements are individually true And Statement II is the correct explanation of Statement I.",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I.",
      "C) Statement I is true but Statement II is false.",
      "D) Statement I is false but Statement II is true."
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements:\n1. In the coastal regions, the land breeze Blows over to the sea during night.\n2. In the coastal regions, during night, the air over the sea is warmer than the air over land.\nWhich of the statements given above is/are correct?",
    "options": [
      "A) Only 1",
      "B) Only 2",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Match List I with List II and select the correct answer using the code given below the Lists:\nList-l (Mineral)\nA. Bauxite\nB. Copper\nC. Iron ore\nD. Coal\nList-II (Mine)\n1. Balaghat\n2. Korba\n3. Singareni\n4. Keonjhar",
    "options": [
      "A) 2, 1, 4, 3",
      "B) 3, 1, 4, 2",
      "C) 3, 4, 1, 2",
      "D) 2, 1, 4, 3"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Among the following, which one has recorded the highest population growth rate during 1991-2001?",
    "options": [
      "A) Arunachal Pradesh",
      "B) Manipur",
      "C) Nagaland",
      "D) Sikkim"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following sets of States does not receive most of its rainfall from SW Monsoon during the months of June to September?",
    "options": [
      "A) Arunachal Pradesh",
      "B) Assam and Karnataka",
      "C) Himachal Pradesh and Rajasthan",
      "D) Tamil Nadu and Jammu & Kashmir"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Matchlist I with List II and select the correct answer using the codes given below the lists:\nList I (Peak)\nA. Dodabetta\nB. Guru Shikhar\nC. Kalsubai\nD. Dhupgarh\nList II (State)\n1. Maharashtra\n2. Madhaya Pradesh\n3. Tamil Nadu\n4. Rajasthan",
    "options": [
      "A) 3, 1, 4, 2",
      "B) 2, 1, 4, 3",
      "C) 3, 4, 1, 2",
      "D) 2, 4, 1, 3"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following statements is/are correct?\nI. Mumbai receives more rainfall than Pune because it is located at the windward side of Western Ghats\nII. Vidarbha region experiences semi-arid climate as it is located in a rain shadow region\nIII. In India monsoon reaches Kashmir valley at the last\nSelect the correct answer using the code given below:",
    "options": [
      "A) I, II and III",
      "B) I and II only",
      "C) II and III only",
      "D) I only"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "The Gulf of Mannar is situated along the coast of",
    "options": [
      "A) Tamil Nadu",
      "B) Kerala",
      "C) Karnataka",
      "D) Andhra Pradesh"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following statements is/are correct?\n1. The local time of Itanagar (Arunachal Pradesh) is about two hours ahead than Dwarka (Gujarat).\n2. The local time at Chennai (Tamil Nadu) and Lucknow (Uttar Pradesh) is almost same.\n3. The local time of Mumbai (Maharashtra) is one hour ahead than Kolkata (West Bengal).\nSelect the correct answer using the code given below:",
    "options": [
      "A) 1 and 2 only",
      "B) 2 only",
      "C) 1 and 3 only",
      "D) 1, 2 and 3"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements:\n1. The Chief Justice of a High Court is appointed by the Governor of the state.\n2. Every Judge of a High Court including the Chief Justice holds office until he/she attains the age of 65 years.\nWhich of the statements given above is/are correct?",
    "options": [
      "A) Only 1",
      "B) Only 2",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 3,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Which among the following statements is/are the feature(s) of a Federal state?\n1. The power of the central and the state (Constituent Unit) Government are clearly laid down.\n2. It has an unwritten constitution.\nSelect the correct answer using the code given below:",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 0,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Who can initiate impeachment proceedings against the President of India?",
    "options": [
      "A) Only Lok Sabha",
      "B) Only Rajya Sabha",
      "C) Either House of the Parliament",
      "D) Any Legislative Assembly"
    ],
    "correct": 2,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following features of the Constitution of India is indicative of the fact that the real executive power is vested in the Council of Ministers headed by the Prime Minister?",
    "options": [
      "A) Federalism",
      "B) Representative legislature",
      "C) Universal adult franchise",
      "D) Parliamentary democracy"
    ],
    "correct": 3,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following is not a function of the Comptroller and Auditor General of India?",
    "options": [
      "A) Auditing the transactions of Centre and state Governments relating to contingency funds and public accounts",
      "B) Compiling the accounts of Defence",
      "C) Auditing the accounts of institutions financed by the Government",
      "D) Compiling the accounts of States"
    ],
    "correct": 1,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Which among the following is not correct with regard to Sampoorna Garmeena Rozgar Yojana?\n1. The cash component of the programme is borne exclusively by the Central Government.\n2. Food grains are provided free of costs to the States/ Union Territories.",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 1,
    "topic": "Economy",
    "year": "Mock Test"
  },
  {
    "q": "Which among the following statements is/are true with regard to WTO membership?\n1. All WTO members automatically receive the 'most favoured nation' status.\n2. Over 75% of WTO members are from developing countries, WTO membership allows them access to developed markets at the lower tariff.",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "Economy",
    "year": "Mock Test"
  },
  {
    "q": "Anup Sridhar, a well-known sportsperson, is associated with which one of the following games/sports?",
    "options": [
      "A) Badminton",
      "B) Shooting",
      "C) Table Tennis",
      "D) Boxing"
    ],
    "correct": 1,
    "topic": "Sports",
    "year": "Mock Test"
  },
  {
    "q": "The Governments of which one of the following pairs of countries are planning to build a rail tunnel link between Europe and Africa?",
    "options": [
      "A) Algeria and France",
      "B) Egypt and Greece",
      "C) Morocco and Spain",
      "D) Libya and Italy"
    ],
    "correct": 2,
    "topic": "Current Affairs",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following pairs are correctly matched?\n1. Arundhati Roy: The God of small Things\n2. Kiran Desai: The Inheritance of Loss.\n3. Jhumpa Lahiri: The Name-sake",
    "options": [
      "A) 1, 2 and 3",
      "B) 2 and 3 only",
      "C) 1 and 3 only",
      "D) 1 and 2 only"
    ],
    "correct": 0,
    "topic": "Literature",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements:\n1. Lamba in Gujarat is famous for wind power plant.\n2. Manikaran in Himachal Pradesh is famous for geo thermal energy plant.\nWhich of the statements given above is/are correct?",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following is not a member of BASIC bloc of countries?",
    "options": [
      "A) South Africa",
      "B) China",
      "C) India",
      "D) Australia"
    ],
    "correct": 3,
    "topic": "International Relations",
    "year": "Mock Test"
  },
  {
    "q": "Match List-l with List-II and select the correct answer using the codes given below the lists. \nList-I (Joint exercise)\nA: Indra\nB: Cope India\nC: Ind-Indo Copart\nD: Ayutthaya's\nList II (Type)\n1. Joint anti-terrorism exercise\n2. Joint air force exercise\n3. Coordinated maritime patrolling\n4. Joint arm exercise",
    "options": [
      "A) A-1; B-2; C-3; D-4",
      "B) A-1; B-3; C-2; D-4",
      "C) A-4; B-3; C-2; D-1",
      "D) A-4; B-2; C-3; D-1"
    ],
    "correct": 0,
    "topic": "Defense",
    "year": "Mock Test"
  },
  {
    "q": "Which among the following islands in the South China Sea are the source of conflict between several countries?",
    "options": [
      "A) Marshall Islands",
      "B) Solomon Islands",
      "C) Kuril Islands",
      "D) Spratly Island"
    ],
    "correct": 3,
    "topic": "Current Affairs",
    "year": "Mock Test"
  },
 { q: "Which among the following chemicals is used to purify water as a disinfectant?", options: ["A) Chlorine", "B) Ethanol", "C) Phosphorus", "D) Teflon"], correct: 0, topic: "Chemistry", year: "NDA-2024 (Mock)" },
 { q: "Consider two masses m₁ and m₂ connected through a pulley. Mass m₂ starts from rest at height h and falls down. With what speed it hits the ground? (Assume m₂ > m₁)", options: ["A) √((m₁/(m₁+m₂))gh)", "B) √(2gh)", "C) √(((m₂-m₁)/(m₁+m₂))2gh)", "D) √((m₁/(m₁+m₂))2gh)"], correct: 2, topic: "Physics", year: "NDA-2024 (Mock)" }, // Note: Standard Atwood machine formula used v = sqrt(2ah) where a = g(m2-m1)/(m1+m2)
];

// ── QUESTION BANK 12 ────────────────────────────────────────────────────────
const QUESTION_BANK_12 = [

  {
    "q": "He kept his eyes peeled and his ears pricked for some important clue.",
    "options": [
      "A) hint",
      "B) inkling",
      "C) intimation",
      "D) signal"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "His forthright behaviour shows that he is honest but he seems rude to some people.",
    "options": [
      "A) courteous",
      "B) straightforward",
      "C) tactful",
      "D) correct"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The old man manifested his greed at the sight of a huge amount of money.",
    "options": [
      "A) displayed",
      "B) concealed",
      "C) suppressed",
      "D) marked"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "I can no longer be satisfied with fictitious good conduct.",
    "options": [
      "A) based on facts",
      "B) based on imagination",
      "C) based on works of fiction",
      "D) based on feudal ties"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The two executioners approached the tree with a red-mark on its side.",
    "options": [
      "A) executive engineers",
      "B) explorers",
      "C) experimenters",
      "D) those who inflict capital punishment"
    ],
    "correct": 3,
    "topic": "English - Synonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Please do not interfere with my work.",
    "options": [
      "A) meddle",
      "B) help",
      "C) object",
      "D) copy"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "It needs an expert to decipher the secret message sent to the Army Officers during war time.",
    "options": [
      "A) swindle",
      "B) decode",
      "C) make up",
      "D) defy"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "She is not seen even smiling these days, she is rather pensive.",
    "options": [
      "A) sad",
      "B) thoughtful",
      "C) gloomy",
      "D) black"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Being a sociable bird she was conspicuous by her absence in the club last evening.",
    "options": [
      "A) important",
      "B) prominent",
      "C) ignorant",
      "D) apparent"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The communal politics has done imponderable loss to the unity in India.",
    "options": [
      "A) incalculable",
      "B) invaluable",
      "C) irreparable",
      "D) invulnerable"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "I was upset by his hostile attitude. (Find Antonym)",
    "options": [
      "A) friendly",
      "B) positive",
      "C) negative",
      "D) inimical"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Everybody called it a lavish party. (Find Antonym)",
    "options": [
      "A) big",
      "B) wasteful",
      "C) frugal",
      "D) expensive"
    ],
    "correct": 2,
    "topic": "English - Antonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "It was a baseless rumour that triggered riots and arson at an unprecedented scale throughout the country. (Find Antonym)",
    "options": [
      "A) choked",
      "B) tapered off",
      "C) diluted",
      "D) ignited"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The fallen trees blocked our passage to freedom from the wood. (Find Antonym)",
    "options": [
      "A) facilitated",
      "B) started",
      "C) checked",
      "D) promoted"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Kapil's bowling yesterday proved very costly. (Find Antonym)",
    "options": [
      "A) economical",
      "B) frugal",
      "C) thrifty",
      "D) expensive"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "I am still dubious about that plan. (Find Antonym)",
    "options": [
      "A) certain",
      "B) doubtful",
      "C) docile",
      "D) faithful"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "He will never turn down your request. (Find Antonym)",
    "options": [
      "A) turn up",
      "B) turn over",
      "C) reject",
      "D) accept"
    ],
    "correct": 3,
    "topic": "English - Antonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "They approached the stranger warily. (Find Antonym)",
    "options": [
      "A) suspiciously",
      "B) cautiously",
      "C) carefully",
      "D) carelessly"
    ],
    "correct": 3,
    "topic": "English - Antonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "She was Overstrung before the performance. (Find Antonym)",
    "options": [
      "A) excited",
      "B) calm",
      "C) enthusiastic",
      "D) cheerful"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "There are no permanent adversaries in politics. (Find Antonym)",
    "options": [
      "A) associates",
      "B) allies",
      "C) collaborators",
      "D) partners"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Spot the error: One of the questions (a)/ he asked me was (b)/ \"Who did you travel with (c) ?\"/No error (d)",
    "options": [
      "A) One of the questions",
      "B) he asked me was",
      "C) \"Who did you travel with ?\"",
      "D) No error"
    ],
    "correct": 3,
    "topic": "English - Spotting Errors",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Spot the error: I know (a)/ a doctor (b)/ you are referring to (c)/ No error (d)",
    "options": [
      "A) I know",
      "B) a doctor",
      "C) you are referring to",
      "D) No error"
    ],
    "correct": 1,
    "topic": "English - Spotting Errors",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Spot the error: The introduction of job-oriented courses (a)/ in the self-financing colleges (b)/ attract many students (c)/ No error (d)",
    "options": [
      "A) The introduction of job-oriented courses",
      "B) in the self-financing colleges",
      "C) attract many students",
      "D) No error"
    ],
    "correct": 2,
    "topic": "English - Spotting Errors",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Spot the error: It is better (a)/ to keep one's head in the face of danger than(b)/ losing one's courage (c)/ No error (d)",
    "options": [
      "A) It is better",
      "B) to keep one's head in the face of danger than",
      "C) losing one's courage",
      "D) No error"
    ],
    "correct": 2,
    "topic": "English - Spotting Errors",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Spot the error: The short story (a)/ should not exceed (b)/ more than two hundred words (c)/ No error (d)",
    "options": [
      "A) The short story",
      "B) should not exceed",
      "C) more than two hundred words",
      "D) No error"
    ],
    "correct": 2,
    "topic": "English - Spotting Errors",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which is the good news for parents according to the passage?",
    "options": [
      "A) School will take the responsibility of preparing students for the board.",
      "B) School will provide study facilities to the poor student.",
      "C) Schools will enforce discipline to ensure higher attendance of students.",
      "D) No students can be barred from the Boards without prior clearance from the CBSE."
    ],
    "correct": 3,
    "topic": "English - Comprehension",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "What is the ruling of the CBSE?",
    "options": [
      "A) Students must pass the pre-board exam before appearing for the Board exam.",
      "B) Schools should follow the practice of performance linked debarment.",
      "C) Schools should maintain the performance record of students at high level.",
      "D) Schools must motivate students to work hard."
    ],
    "correct": 0,
    "topic": "English - Comprehension",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "What is the faulty assumption of schools according to the passage?",
    "options": [
      "A) Students who do not do well at pre-boards will be motivated to work hard.",
      "B) Pre-boards are generally easy and therefore students take them lightly.",
      "C) Students who fare poorly at the pre-board will fail at the boards.",
      "D) Learning by note is a better method of learning."
    ],
    "correct": 2,
    "topic": "English - Comprehension",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which of the following according to the passage is the problem with our school system?",
    "options": [
      "A) Providing study facilities to the students.",
      "B) Linking pre-board performance of students to the boards.",
      "C) Teacher's lack of knowledge of child psychology.",
      "D) Attracting talented students."
    ],
    "correct": 1,
    "topic": "English - Comprehension",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "According to the passage parents had to live with the threat of",
    "options": [
      "A) falling grades of their wards.",
      "B) not getting their wards admitted in the quality schools.",
      "C) schools not treating their wards with the attitude of counsellor.",
      "D) linking performance of their wards in pre-boards to the debarment."
    ],
    "correct": 3,
    "topic": "English - Comprehension",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Why do our achievements fail to correlate with our potential?",
    "options": [
      "A) Because of lack of intelligence.",
      "B) Because of lack of discipline.",
      "C) Because of lack of external help.",
      "D) Because of lack of self-discipline."
    ],
    "correct": 3,
    "topic": "English - Comprehension",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "How does one's self-confidence develop?",
    "options": [
      "A) By taking risks.",
      "B) By always meeting with success.",
      "C) By being cautious.",
      "D) By being garrulous."
    ],
    "correct": 0,
    "topic": "English - Comprehension",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "What does every chance in our life teach us?",
    "options": [
      "A) It helps us to become philosophical.",
      "B) It helps us to become idealistic.",
      "C) It helps us to learn.",
      "D) It shows us our limitation."
    ],
    "correct": 2,
    "topic": "English - Comprehension",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "How does the author reward him after his success?",
    "options": [
      "A) By taking a short holiday.",
      "B) By doing more work.",
      "C) By visiting friends.",
      "D) By thanking God."
    ],
    "correct": 0,
    "topic": "English - Comprehension",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "What does the author try to convey?",
    "options": [
      "A) One has to be complacent about his present self.",
      "B) One has to work hard and learn at least from failures.",
      "C) Only inborn genius brings success in life.",
      "D) One has to believe in luck."
    ],
    "correct": 1,
    "topic": "English - Comprehension",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Last year our company made a ______ of several lakhs of rupees.",
    "options": [
      "A) profit",
      "B) gain",
      "C) rise",
      "D) raise"
    ],
    "correct": 0,
    "topic": "English - Fill in the blanks",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The food that an average Indian eats have been found to be deficient ______ vitamins and proteins.",
    "options": [
      "A) of",
      "B) from",
      "C) with",
      "D) in"
    ],
    "correct": 3,
    "topic": "English - Fill in the blanks",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The patient is ______ of stomach ache.",
    "options": [
      "A) suffering",
      "B) experiencing",
      "C) complaining",
      "D) afflicting"
    ],
    "correct": 2,
    "topic": "English - Fill in the blanks",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "A good teacher should ______ responses from the students.",
    "options": [
      "A) elicit",
      "B) provoke",
      "C) command",
      "D) infer"
    ],
    "correct": 0,
    "topic": "English - Fill in the blanks",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Had he taken his degree five years ago he ______ got a promotion by now.",
    "options": [
      "A) might",
      "B) would have",
      "C) will be",
      "D) was"
    ],
    "correct": 1,
    "topic": "English - Fill in the blanks",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Idiom/Phrase meaning: Hobson's choice",
    "options": [
      "A) Feeling of insecurity",
      "B) Accept or leave the other",
      "C) Feeling of strength",
      "D) Excellent choice"
    ],
    "correct": 1,
    "topic": "English - Idioms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Idiom/Phrase meaning: To take the bull by the horns",
    "options": [
      "A) To punish a person severely for his arrogance",
      "B) To grapple courageously with difficulty that lies in our way",
      "C) To handle it by fierce attack",
      "D) To bypass the legal process and take action according to one's own whims"
    ],
    "correct": 1,
    "topic": "English - Idioms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Idiom/Phrase meaning: To cast pearls before a swine",
    "options": [
      "A) To spend recklessly",
      "B) To spend a lot of money on the upkeep of domestic hogs",
      "C) To waste money over trifles",
      "D) To offer to a person a thing which he cannot appreciate"
    ],
    "correct": 3,
    "topic": "English - Idioms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Idiom/Phrase meaning: To take people by storm",
    "options": [
      "A) To put people in utter surprise",
      "B) To captivate them unexpectedly",
      "C) To exploit people's agitation",
      "D) To bring out something sensational attracting people's attention"
    ],
    "correct": 1,
    "topic": "English - Idioms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Idiom/Phrase meaning: To read between the lines",
    "options": [
      "A) To concentrate",
      "B) To read carefully",
      "C) To suspect",
      "D) To grasp the hidden meaning"
    ],
    "correct": 3,
    "topic": "English - Idioms",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Reorder the sentences: \nS1: Gopal worked as a labourer at the building site. \nS6: He unscrewed the lid and found a valuable collection of old silver in it. \nP: But Gopal made a bid and he got the box. \nQ: There was no key to it and it seemed useless but Gopal took it home. \nR: Once while returning from his work Gopal stopped at an auction sale. \nS: No one seemed to want a rough old box when it was put up for sale.",
    "options": [
      "A) SPRQ",
      "B) SRPQ",
      "C) RSPQ",
      "D) RPQS"
    ],
    "correct": 2,
    "topic": "English - Jumbled Sentences",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Reorder the sentences: \nS1: The ancestors of whales, it is said, lived on land, for they still have slight traces of hind-legs. \nS6: He has flippers on his sides to keep him balanced and layers of fat or oil under the skin which furnish heat and make the huge body light and buoyant. \nP: But ages ago, whales changed their home-moving from the land to the sea. \nQ: He is shaped like a submarine boat, with a tail turned into a power paddle. \nR: The whale is suited to live in water. \nS: They are warm-blooded animals and feed their babies as land mammals do.",
    "options": [
      "A) PRSQ",
      "B) SPRQ",
      "C) RQPS",
      "D) QPRS"
    ],
    "correct": 1,
    "topic": "English - Jumbled Sentences",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Reorder the sentences: \nS1: There was a check-post for passing vehicles at a village called Gobindapur, a short distance from where the road to Dhanbad branched off from the Grand Trunk Road. \nS6: He asked me more than once if I was sure that the man had noted the number down. \nP: When I came sufficiently near, he moved back and the barrier was lifted. \nQ: I slowed down and found a man coming forward with pencil and book in hand. \nR: I told uncle that the man had taken down the number of the car, adding that it was a routine practice. \nS: As I approached it, I saw the barrier coming down slowly.",
    "options": [
      "A) RSPQ",
      "B) SQPR",
      "C) PQSR",
      "D) RPQS"
    ],
    "correct": 1,
    "topic": "English - Jumbled Sentences",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Reorder the sentences: \nS1: My journey was to last for thirty-six hours. \nS6: In the steel trunk under the seat, there was a bag containing two hundred rupees that did not belong to me. \nP: Every mile of the country through which the train was running, was interesting. \nQ: Yet I was not happy. \nR: I had the carriage for myself. \nS: The train would stop for breakfast, lunch and dinner.",
    "options": [
      "A) RSPQ",
      "B) SQPR",
      "C) PQSR",
      "D) RPQS"
    ],
    "correct": 0,
    "topic": "English - Jumbled Sentences",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Reorder the sentences: \nS1: The life of early men had advantages and disadvantages. \nS6: On the whole, there was friendship and amity within the tribes. \nP: Then, they had enough physical exercise which made them healthy and active. \nQ: They could roam for months without fear of meeting a stranger. \nR: One of the advantages was that they were not overcrowded. \nS: They lived in small tribes where everybody knew everybody else.",
    "options": [
      "A) QSRP",
      "B) RQPS",
      "C) SPRQ",
      "D) PRQS"
    ],
    "correct": 1,
    "topic": "English - Jumbled Sentences",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Consider the following statements: An external pressure po is applied to the surface of a liquid in a container. Then,\n1. the pressure on all side-wells increases by po\n2. the pressure on the bottom wall increases by p0.\n3. The pressure at all points inside the liquid increases by po.\nWhich of the statements given above is/are correct?",
    "options": [
      "A) 1, 2 and 3",
      "B) 1 and 2 only",
      "C) 1 and 3 only",
      "D) 2 and 3 only"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "A liquid rises to a certain length in a capillary tube. The tube is inclined to an angle of 45°. The length of the liquid column will",
    "options": [
      "A) increase",
      "B) decrease",
      "C) remain unchanged",
      "D) first decrease and then increase"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "A mass m1 is moving on a plane surface along a straight path under the action of a force F. Another mass m2 is added on to m1 and the acceleration drops to 1/5 of the earlier value of the acceleration. Assuming that F remains constant, what is the ratio m1: m2 ?",
    "options": [
      "A) 1/6",
      "B) 1/5",
      "C) 1/4",
      "D) 4/5"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "A rubber ball dropped from 24 m height loses its kinetic energy by 25%. What is the height to which it rebounds?",
    "options": [
      "A) 6 m",
      "B) 12 m",
      "C) 18 m",
      "D) 24 m"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "A book is kept on the surface of a table. If the gravitational pull of the earth on the book is the force of action, then the force of reaction is exerted by",
    "options": [
      "A) the book on the table",
      "B) the book on the earth",
      "C) the table on the book",
      "D) the table on the earth"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "When a moving bus suddenly applies brakes, the passengers sitting in it fall in the forward direction. This can be explained by",
    "options": [
      "A) the theory of relativity",
      "B) Newton's first law",
      "C) Newton's second law",
      "D) Newton's third law"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "A body attached to a spring balance weighs 10 kg on the Earth. The body attached to the same spring balance is taken to a planet where gravity is half that of the Earth. The balance will read",
    "options": [
      "A) 20 kg",
      "B) 10 kg",
      "C) 5 kg",
      "D) 2.5 kg"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "If an object undergoes a uniform circular motion, then its",
    "options": [
      "A) acceleration remains uniform",
      "B) velocity changes",
      "C) speed changes",
      "D) velocity remains uniform"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Why do two ice blocks join to form one block when pressed together?",
    "options": [
      "A) Melting point of ice is lowered with increase in pressure",
      "B) Melting point of ice increases with increase in pressure",
      "C) Melting point of ice remains unchanged with increase in pressure",
      "D) Melting point of ice is 0°C"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "In a pressure cooker, cooking is faster because the increases in vapour pressure",
    "options": [
      "A) increases the specific heat",
      "B) decreases the specific heat",
      "C) decreases the boiling point",
      "D) increases the boiling point"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The turntable of a gramophone is rotated at a constant speed of x revolutions/minute. Which one of the following values of the revolutions per minute is not used?",
    "options": [
      "A) 78 r.p.m.",
      "B) 56 r.p.m.",
      "C) 45 r.p.m.",
      "D) 33 r.p.m"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Microwave oven consumes less power due to",
    "options": [
      "A) small frequency of radiation",
      "B) short wavelength of radiation",
      "C) large frequency as well as wavelength of radiation",
      "D) small frequency as well as wavelength of radiation"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Consider the following statements:\n1. The focal length of the objective of a microscope is less than the focal length of the eyepiece.\n2. The minimum distance between an object and its real image formed by a convex lens of focal length f is equal to 4f.",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The ratio of the focal length of the objective to the focal length of the eyepiece is greater than one for",
    "options": [
      "A) a microscope",
      "B) a telescope",
      "C) both microscope and telescope",
      "D) neither microscope nor telescope"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Yellow colour light is used as fog light because yellow colour",
    "options": [
      "A) light is most scattered by fog",
      "B) has the longest wavelength among all colours",
      "C) has the longest wavelength among all colours except red and orange but the red colour is already used for brake light and stop light whereas orange colour is avoided due to its similarity with red",
      "D) has the shortest wavelength among all colours not already reserved for other purpose"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following statements is correct? The space surrounding a charge in uniform motion has",
    "options": [
      "A) only an electric field",
      "B) only a magnetic field",
      "C) both electric and magnetic fields",
      "D) neither an electric field nor a magnetic field"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following is correct? One unit of electric power is consumed when",
    "options": [
      "A) 1 A of current flows for 1 sec at 220 V",
      "B) 1 A of current flows for 1 sec at 10 V",
      "C) 100 A of current flows for 1 sec at 10 V",
      "D) 10 A of current flows for 1 hour at 100 V"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Non-conductors, whose polarization is caused by an electric field, are known as",
    "options": [
      "A) Semi-conductors",
      "B) Super-conductors",
      "C) Dielectrics",
      "D) Resistive conductors"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "If a heater coil is cut into two equal parts and only one part is used in the heater, the heat generated will be",
    "options": [
      "A) doubled",
      "B) four times",
      "C) one-fourth",
      "D) halved"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "A hollow metal ball carrying an electric charge produces no electric field at points",
    "options": [
      "A) outside the sphere",
      "B) on its surface",
      "C) inside the sphere",
      "D) only at the centre"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Two metallic wires A and B are of same material and have equal length. If the cross-sectional area of B is double that of A, then which one among the following is the electrical resistance of B?",
    "options": [
      "A) Twice that of A",
      "B) 4 times that of A",
      "C) 1/4 that of A",
      "D) 1/2 that of A"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Assertion(A): If the filament of a light bulb is not uniform horizontal its life is shortened.\nReason(R): Resistance of glowing light bulb is less than that of bulb at room temperature.",
    "options": [
      "A) Both A and R are individually true and R is the correct explanation of A",
      "B) Both A and R are individually true but R is NOT the correct explanation of A",
      "C) A is true but R is false",
      "D) A is false but R is true"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following is the unit of activity of a radioactive source?",
    "options": [
      "A) Lux",
      "B) Becquerel",
      "C) Tesla",
      "D) Siemens"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Assertion (A): Radio does not work in a moving train unless aerial is put outside the window.\nReason (R): The train compartment acts as a hollow cylinder and charge is centred which does not allow radio to work.",
    "options": [
      "A) Both A and R are individually true and R is the correct explanation of A",
      "B) Both A and R are individually true but R is NOT the correct explanation of A",
      "C) A is true but R is false",
      "D) A is false but R is true"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "What is the weight of one atom of Hydrogen in grams?",
    "options": [
      "A) 6.023 × 10⁻²³",
      "B) 1.66 × 10⁻²⁴",
      "C) 6.62 × 10⁻²⁴",
      "D) None of these"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "In which one of the following situations a chemical reaction does not occur?",
    "options": [
      "A) Common salt is exposed to air",
      "B) Coal is burnt in air",
      "C) Sodium is placed in water",
      "D) Iron is kept in moist air"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one among the following most correctly determines the atomic number of an element?",
    "options": [
      "A) Number of protons",
      "B) Number of protons and electrons",
      "C) Number of ions",
      "D) Number of nucleons"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Statement I: Conversion of blue copper sulphate to black cupric oxide on heating is a physical change.\nStatement II: A change in which chemical composition does not change is called physical change.",
    "options": [
      "A) Both the statements individually true and Statement II is the correct explanation of Statement I.",
      "B) Both the statements are individually true but Statement II is not correct explanation of Statement I.",
      "C) Statement I is true but Statement II is false.",
      "D) Statement I is false but Statement II is true."
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "A student by chance mixed acetone with alcohol. This mixture of acetone and alcohol can be separated by",
    "options": [
      "A) filtration",
      "B) separating funnel",
      "C) fractional crystallization",
      "D) fractional distillation"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which of the following is not a nitrogenous fertilizer?",
    "options": [
      "A) Ca(CN)2",
      "B) CaCN2",
      "C) NH4NO3",
      "D) Urea"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which of the following represent a chemical change?\n1. Magnetization of iron\n2. Condensation of liquid\n3. Burning of fuel\n4. Rusting of iron\nSelect the correct answer using the code given below:",
    "options": [
      "A) 1 and 2",
      "B) 2 and 3",
      "C) 3 and 4",
      "D) 1 and 4"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The metal constituent of chlorophyll is",
    "options": [
      "A) Iron",
      "B) Potassium",
      "C) Manganese",
      "D) Magnesium"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "A glass of water does not turn into ice as it reaches 0°C. It is because",
    "options": [
      "A) water does not solidify at 0°C",
      "B) a certain amount of heat must be supplied to the glass of water so as to solidify",
      "C) a certain amount of heat must be taken out from the glass of water so as to solidify",
      "D) water solidifies at 0K only"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following acids is used for etching glass?",
    "options": [
      "A) H2SO4",
      "B) HNO3",
      "C) HF",
      "D) HCl"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which substance is used to retard the setting action of cement?",
    "options": [
      "A) CaO",
      "B) Al2O3",
      "C) CaSO4.2H2O",
      "D) Na2O + K2O"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which of the statements about glass are correct?\n1. glass is a super-cooled liquid having infinite viscosity.\n2. violet coloured glass is obtained by adding MnO2.\n3. glass is a man-made silicate.\n4. glass is a crystalline substance.\nSelect the correct answer using the codes given below.",
    "options": [
      "A) 1, 2 and 4",
      "B) 2, 3 and 4",
      "C) 1, 2 and 3",
      "D) 1 and 3"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following is the correct order of oxidation number of Iodine (I) in I2, HI, HIO4 and ICl?",
    "options": [
      "A) HIO4 < HI < ICl < I2",
      "B) HI < I2 < ICl < HIO4",
      "C) I2 < ICl < HIO4 < HI",
      "D) ICl < HIO4 < HI < I2"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "In KMnO4 molecule, the oxidation states of the elements Potassium (K), Manganese (Mn) and Oxygen (O) are respectively",
    "options": [
      "A) +1, +5, -2",
      "B) +1, +7, -2",
      "C) 0, 0, 0",
      "D) +1, +7, 0"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Let us assume that air density (0.0013g/cm³) remains constant as we go up in the atmosphere. In such a hypothetical case, what is the approximate height of atmosphere to have 1 atmospheric pressure?",
    "options": [
      "A) 4 km",
      "B) 8 km",
      "C) 40 km",
      "D) 80 km"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "In plants, which one of the following tissues is dead?",
    "options": [
      "A) Parenchyma",
      "B) Collenchyma",
      "C) Sclerenchyma",
      "D) Phloem"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The natural dye present in turmeric is known as",
    "options": [
      "A) Cinnamin",
      "B) Phenolphthalein",
      "C) Methyl orange",
      "D) Curcumin"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one among the following statements regarding cell is not correct?",
    "options": [
      "A) Shape and size of cells are related to specific function",
      "B) Some cells have changing shapes",
      "C) Each cell has its own capacity to perform",
      "D) Same type of cells are present in all body tissues"
    ],
    "correct": 3,
    "topic": "Biology",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which of the following statements about sexual reproduction in flowering plants are correct?\n1. Stamen is present in the centre of a flower.\n2. Stamen produces pollen grains in the ovary.\n3. The swollen bottom part of carpel is the ovary.\n4. The fusion of germ cells gives rise to zygote.\nSelect the correct answer using the code given below.",
    "options": [
      "A) 2, 3 and 4 only",
      "B) 2 and 4 only",
      "C) 3 and 4 only",
      "D) 1, 2, 3 and 4 only"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Cretinism is a human disorder which is due to the under secretion of:",
    "options": [
      "A) Adrenalin hormone",
      "B) Cortisone hormone",
      "C) Glucagon hormone",
      "D) Thyroxin hormone"
    ],
    "correct": 3,
    "topic": "Biology",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "In human body which one among the following is the largest in size?",
    "options": [
      "A) Thyroid",
      "B) Pancreas",
      "C) Liver",
      "D) Spleen"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following glands in human body is enlarge due to goiter?",
    "options": [
      "A) Adrenal cortex",
      "B) Adrenal medulla",
      "C) Pituitary",
      "D) Thyroid"
    ],
    "correct": 3,
    "topic": "Biology",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "In human beings, the digestion of proteins starts in which part of the alimentary canal?",
    "options": [
      "A) Mouth",
      "B) Stomach",
      "C) Doudenum",
      "D) Ileum"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "The wounds of face bleed profusely because",
    "options": [
      "A) of its rich vascularity",
      "B) it is close to the heart",
      "C) its skin is soft",
      "D) of fast contraction of facial muscle"
    ],
    "correct": 0,
    "topic": "Biology",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Food wrapped in newspaper is likely to get contaminated with",
    "options": [
      "A) lead",
      "B) aluminium",
      "C) iron",
      "D) magnesium"
    ],
    "correct": 0,
    "topic": "Health",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Carbohydrates are stored in plants and animals in the form of",
    "options": [
      "A) cellulose and glucose respectively",
      "B) starch and glycogen respectively",
      "C) starch and glucose respectively",
      "D) cellulose and glycogen respectively"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which of the following statements is/are correct?\n1. Ligaments are highly flexible.\n2. Ligaments connect muscles and bones.\n3. Ligaments contain very little matrix.",
    "options": [
      "A) 1, 2 and 3",
      "B) 1 only",
      "C) 2 and 3 only",
      "D) 1 and 3 only"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one among the following statements about a healthy diet is correct?",
    "options": [
      "A) Regular eating of high-energy snacks between meals is healthy since it provides energy and vitamins in plenty.",
      "B) Fruits and vegetables make a good choice because their energy content is high.",
      "C) A balanced diet must contain plenty of fat and protein with little carbohydrates and fibre.",
      "D) An optimal quantity of fat, protein carbohydrate with adequate amount of water and fibre makes a healthy diet."
    ],
    "correct": 3,
    "topic": "Biology",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Among the following who was the earliest visitor to India?",
    "options": [
      "A) Alberuni",
      "B) Fa-Hien",
      "C) Hiuen-Tsang",
      "D) Megasthanes"
    ],
    "correct": 3,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one among the following statements is not correct?",
    "options": [
      "A) Gandhara School of Arts owed its origin to the IndoGreek rulers but the real patrons of the school were the Kushans, especially Kanishka",
      "B) Rich carving, elaborate ornamentations and complex symbolism were not the main features of the Gandhara sculpture",
      "C) The Graeco-Roman architectural impact modified the structure of the Buddhist Stupas",
      "D) The artists of the Amravati School of Arts mainly used white marble"
    ],
    "correct": 1,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Who among the following Sultans of Delhi was the first to have paid to his soldiers in cash?",
    "options": [
      "A) Iltutmish",
      "B) Alauddin Khalji",
      "C) Muhammad bin Tughlaq",
      "D) Feroz Tughlaq"
    ],
    "correct": 1,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following Acts introduced communal electorate in India?",
    "options": [
      "A) Indian Councils Act, 1861",
      "B) Indian Councils Act, 1892",
      "C) Indian Councils Act, 1909",
      "D) Government of India Act, 1935"
    ],
    "correct": 2,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Who among the following was a founder of the Swaraj Party?",
    "options": [
      "A) Vallabbhai Patel",
      "B) Rajendra Prasad",
      "C) C. R. Das",
      "D) Narendra Dev"
    ],
    "correct": 2,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Who was the first Foreign Minister of free India?",
    "options": [
      "A) Jawaharlal Nehru",
      "B) Gulzari Lal Nanda",
      "C) Lal Bahadur Shastri",
      "D) John Mathai"
    ],
    "correct": 0,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Consider the following statements with regard to Champaran Satyagraha:\n1. The Champaran Satyagraha marked Mahatma Gandhi's first appearance in Indian politics as a leader of the masses.\n2. Young nationalists like Rajendra Prasad and J. B. Kriplani worked with Mahatma Gandhi at Champaran.\n3. It was during this movement that Mahatma Gandhi formulated his philosophy of Satyagraha.\nWhich of the statements given above is/are correct?",
    "options": [
      "A) 3 only",
      "B) 1 and 2",
      "C) 2 and 3",
      "D) 1 and 3"
    ],
    "correct": 1,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Consider the following statements relating to Jawaharlal Nehru's attitude towards science and technology:\nI. Nehru was convinced that science and technology were crucial to the solution of India's problems relating to underdevelopment and poverty\nII. To emphasize the importance of science and scientific research, Nehru himself became the Chairman of the Council of Scientific and Industrial Research\nWhich of the statements given above is/are correct?",
    "options": [
      "A) I only",
      "B) II only",
      "C) Both I and II",
      "D) Neither I nor II"
    ],
    "correct": 2,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which among the following statements with regard to Raja Rammohan Roy are correct?\nI. He started the Atmiya Sabha\nII. He wrote the Gift of Monotheist\nIII. He published the Precepts of Jesus\nIV. He founded the Brahmo Sabha",
    "options": [
      "A) II, III and IV only",
      "B) I, II, and III only",
      "C) I, III and IV only",
      "D) I, II, III and IV"
    ],
    "correct": 3,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one among the following was the major demand of the Bardauli Satyagraha organised under the leadership of Sardar Vallabh Bhai Patel?",
    "options": [
      "A) Land to the Tiller",
      "B) Increase in the rates of labour wage",
      "C) Rollback of newly enhanced revenue rate",
      "D) Supply of agricultural inputs to the farmers at subsidised rate"
    ],
    "correct": 2,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one among the following statements relating to the Home Rule movement is not correct?",
    "options": [
      "A) The movement, instead of going forward after its great advance in 1917, gradually declined in 1918",
      "B) Annie Besant, the leader of the movement did not oppose the entry of Extremists",
      "C) The movement became weaker and weaker because of the continuous differences of opinion among the nationalist leaders",
      "D) The movement was again revived by Mahatma Gandhi"
    ],
    "correct": 3,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Consider the following statement: 'No Indian could have started the Indian National congress... If the founder of the congress had not been a great Englishman and a distinguished ex-official, such was the distrust of political agitation in those days that the authority would have at once found some way or the other to suppress the movement.' Who among the following gave the statement?",
    "options": [
      "A) W. Wedderburn",
      "B) G.K Gokhale",
      "C) R. Palme Dutt",
      "D) Allan Octavian Hume"
    ],
    "correct": 1,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Who authored the Declaration of Independence (USA)?",
    "options": [
      "A) George Washington",
      "B) Benjamin Franklin",
      "C) Thomas Jefferson",
      "D) Calvin Coolidge"
    ],
    "correct": 2,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which among the following is/are the impact/ impacts of industrial revolution in England?\n1. Cottage industry was replaced by the factory system of production using machines.\n2. It led to the overpopulation of villages.\n3. It led to the emergence of working class movements.",
    "options": [
      "A) 1, 2 and 3",
      "B) 1 and 3 only",
      "C) 1 only",
      "D) 2 and 3 only"
    ],
    "correct": 1,
    "topic": "History",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Consider the following statements:\n1. The Labrador current is a cold current in the North Atlantic Ocean.\n2. The Falkland current is a warm current that flows along the Chile coast of South Pacific Ocean.\nWhich of the statements given above is/are correct?",
    "options": [
      "A) Only 1",
      "B) Only 2",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Mount Merapi is located on which one of the islands?",
    "options": [
      "A) Java",
      "B) Sumatra",
      "C) Borneo",
      "D) Celebes"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following is produced by rain water action?",
    "options": [
      "A) Gorge",
      "B) Cliff",
      "C) Gully",
      "D) Dome"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Detroit is famous for which one of the following industries?",
    "options": [
      "A) Textile",
      "B) Food Processing",
      "C) Automobiles",
      "D) Locomotive"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following is the correct order in which the gases from the atmosphere disappear as one moves away from the surface of the earth?",
    "options": [
      "A) Carbon dioxide-Oxygen-Nitrogen",
      "B) Oxygen-Nitrogen-Carbon dioxide",
      "C) Carbon dioxide-Nitrogen-Oxygen",
      "D) Nitrogen-Oxygen-Carbon dioxide"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following is generally found in sedimentary rocks?",
    "options": [
      "A) Basalt",
      "B) Silica",
      "C) Shale",
      "D) Magnesium"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Consider the following statements about rocks:\nI. Shale becomes slate through metamorphosis\nII. Shale is converted to slate when it is subjected to tremendous pressure and high temperature\nWhich of the statements given above is/are correct?",
    "options": [
      "A) I only",
      "B) II only",
      "C) Both I and II",
      "D) Neither I nor II"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following is the correct sequence of the four stages of water movement in a hydrological cycle?",
    "options": [
      "A) Evaporation-Condensation-Infiltration-Precipitation",
      "B) Evaporation-Condensation-Precipitation-Infiltration",
      "C) Infiltration-Evaporation-Condensation-Precipitation",
      "D) Condensation-Precipitation-Evaporation-Infiltration"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which of the following is/are the chief characteristics of commercial grain farming of the middle latitude grasslands?\n1. The size of farms are generally large.\n2. Cultivation is highly mechanized.\n3. It is a type of extensive farming.\nSelect the correct answer using the code given below:",
    "options": [
      "A) 1 and 2 only",
      "B) 2 only",
      "C) 1, 2 and 3",
      "D) 1 and 3 only"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one among the following agricultural crops/groups of crops may be grown in abundant in lowlands and river deltas of fertile alluvial soil where there is high summer temperature and rainfall varies from 180 cm to 250 cm?",
    "options": [
      "A) Wheat and sugarcane",
      "B) Cotton",
      "C) Maize and coarse crops",
      "D) Rice, jute and tea"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The grassland region of South Africa is known as",
    "options": [
      "A) Selvas",
      "B) Downs",
      "C) Veldt",
      "D) Llanos"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Statement I: Temperatures of countries like United Kingdom, Norway, the Netherlands and Denmark are higher as compared to places located on similar latitudes during the winter.\nStatement II: United Kingdom, Norway, the Netherlands and Denmark are located on the coast.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I.",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I.",
      "C) Statement I is true but Statement II is false.",
      "D) Statement I is false but Statement II is true."
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following pairs is not correctly matched? Town - River",
    "options": [
      "A) Vishakhapatnam - Godavari",
      "B) Bharuch - Narmada",
      "C) Surat - Tapi",
      "D) Vijaywada - Krishna"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Sandstone is a",
    "options": [
      "A) Extrusive igneous rock",
      "B) Intrusive igneous rock",
      "C) Metamorphic rock",
      "D) Sedimentary rock"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The Tropic of Cancer passes through which one of the following?",
    "options": [
      "A) Assam",
      "B) Manipur",
      "C) Mizoram",
      "D) Nagaland"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Consider the following rivers:\n1. Betwa 2. Kosi 3. Gandak\nWhich of the above join(s) Yamuna river?",
    "options": [
      "A) 1 only",
      "B) 1 and 2",
      "C) 1 and 3",
      "D) 2 and 3"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Iron ore from Kudremukh is most likely to be exported through",
    "options": [
      "A) Goa",
      "B) Kochi",
      "C) Mangalore",
      "D) Ennore"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Identify from the following states of India through which the Tropic of Cancer passes and arrange them from East to West.\n1. Gujarat 2. West Bengal 3. Uttar Pradesh 4. Jharkhand 5. Madhya Pradesh 6. Bihar 7. Chhattisgarh",
    "options": [
      "A) 2-5-7-4-1",
      "B) 2-4-7-5-1",
      "C) 3-2-6-7-5",
      "D) 3-7-4-6-2"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Match List I with List II and select the correct answer using the code given below the Lists:\nList I (Himalayan Peak) A. Nanda Devi B. K2 C. Tara Pahar D. Kanchenjunga\nList II (State) 1. Uttarakhand 2. Jammu & Kashmir 3. Sikkim 4. Himachal Pradesh",
    "options": [
      "A) A-2, B-4, C-1, D-3",
      "B) A-1, B-2, C-4, D-3",
      "C) A-3, B-1, C-4, D-2",
      "D) A-3, B-4, C-1, D-2"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Assertion (A): Narmada and Tapti rivers do not form deltas.\nReason (R): These rivers form estuaries.",
    "options": [
      "A) Both A and R are individually true and R is the correct explanation of A",
      "B) Both A and R are individually true but R is NOT the correct explanation of A",
      "C) A is true but R is false",
      "D) A is false but R is true"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Statement I: The semi-arid tracts of India stretching from eastern Rajasthan in the north to south central Tamil Nadu are agriculturally less productive.\nStatement II: The semi-arid tracts are homeland to a large number of central Indian Scheduled Tribes population.",
    "options": [
      "A) Both the statements individually true and Statement II is the correct explanation of Statement I.",
      "B) Both the statements are individually true but Statement II is not correct explanation of Statement I.",
      "C) Statement I is true but Statement II is false.",
      "D) Statement I is false but Statement II is true."
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following Amendments of the Constitution of India deals with the issue of strengthening of the Panchayati Raj?",
    "options": [
      "A) 42nd",
      "B) 44th",
      "C) 73rd",
      "D) 86th"
    ],
    "correct": 2,
    "topic": "Polity",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "The Government Bill means a bill introduced by a",
    "options": [
      "A) Member of the Treasury bench in the Lok Sabha",
      "B) Member of the Parliament who is not a Minister",
      "C) Minister in the Lok Sabha",
      "D) Minister in any House of the Parliament"
    ],
    "correct": 3,
    "topic": "Polity",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Vice-President of India is elected by an electoral college consisting of",
    "options": [
      "A) members of both Houses of Parliament",
      "B) members of Rajya Sabha only",
      "C) elected members of both Houses of Parliament",
      "D) elected members of Lok Sabha only"
    ],
    "correct": 0,
    "topic": "Polity",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which Five-Year Plan had an objective of 'Rapid Industrialization with particular emphasis on development of basic and heavy industries'?",
    "options": [
      "A) First",
      "B) Second",
      "C) Third",
      "D) Fourth"
    ],
    "correct": 1,
    "topic": "Economy",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which of the following regarding Revised Macro Management of Agriculture Scheme (2008-2009) is/are correct?\n1. Allocate funds to States and Union Territories on a criterion based on gross cropped area and area under small and marginal holdings.\n2. The assistance is provided to the States and Union Territories as 100% grant.",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 0,
    "topic": "Economy",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Where is Baikonur Cosmodrome located?",
    "options": [
      "A) Belarus",
      "B) Kazakhstan",
      "C) Russia",
      "D) Ukraine"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Match List I with List II and select the correct answer using the codes given below the Lists:\nList-I (UN Bodies) A. International Court of Justice B. Food and Agriculture Organization C. UNESCO D. WHO\nList-II (Headquarters) 1. Geneva 2. Rome 3. Washington 4. The Hague 5. Paris",
    "options": [
      "A) A-2, B-3, C-5, D-4",
      "B) A-1, B-2, C-3, D-5",
      "C) A-3, B-4, C-1, D-5",
      "D) A-4, B-2, C-5, D-1"
    ],
    "correct": 3,
    "topic": "International Organizations",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Where is the headquarters of the International Bank of Reconstruction and Development located?",
    "options": [
      "A) Geneva",
      "B) Washington DC",
      "C) London",
      "D) Paris"
    ],
    "correct": 1,
    "topic": "International Organizations",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which one of the following is the international aircraft identification mark (registration prefix) for India?",
    "options": [
      "A) AT",
      "B) VT",
      "C) IX",
      "D) VX"
    ],
    "correct": 1,
    "topic": "General Knowledge",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Consider the following paragraph and identify the writer referred to therein: She is the winner of the Sahitya Akademi Award, the Jnanpith Award and is also India's first Principal Prince Claus laureate. One of the most celebrated writers of contemporary Indian literature, she is noted for her novels which include The Moth-Eaten Howdah of the Tusker, Pages Stained with Blood and The Man from Chinnamasta.",
    "options": [
      "A) Anita Desai",
      "B) Indira Goswami",
      "C) Mahasweta Devi",
      "D) Chitra Mudgal"
    ],
    "correct": 1,
    "topic": "Literature",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Consider the following passage and identify the form of dance theatre referred thereto: This is a uniquely traditional form of dance theatre of India with a formidable classical background. The main essence of this form of dance drama is its attachment with religion, which provides the most common theme for its plays... The narrator, who is also a part of the team is called Bhagavata...",
    "options": [
      "A) Cheraw",
      "B) Yakshagana",
      "C) Devarattam",
      "D) Jatra"
    ],
    "correct": 1,
    "topic": "Art & Culture",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Which amongst the following statements is/are correct about the INS Arihant?\nI. It is India's first nuclear submarine.\nII. It is India's first aircraft carrier.\nIII. It has been indigenously built in India.",
    "options": [
      "A) I only",
      "B) II and III only",
      "C) I and III only",
      "D) II only"
    ],
    "correct": 2,
    "topic": "Defense",
    "year": "NDA-2024 (Mock)"
  },
  {
    "q": "Match List I with List II and select the correct answer using the code given below the Lists:\nList-I (World Heritage Site) A. Ellora Caves B. Brihadisvara Temple C. Hampi D. Mahabodhi Temple\nList-II (State) 1. Maharashtra 2. Karnataka 3. Tamil Nadu 4. Bihar",
    "options": [
      "A) A-4, B-1, C-2, D-3",
      "B) A-4, B-2, C-1, D-3",
      "C) A-3, B-2, C-1, D-4",
      "D) A-1, B-3, C-2, D-4"
    ],
    "correct": 3,
    "topic": "Art & Culture",
    "year": "NDA-2024 (Mock)"
  }

];

// ── QUESTION BANK 13 ────────────────────────────────────────────────────────
const QUESTION_BANK_13 = [
 
  {
    "q": "Rearrange the following: P: was an excellent teacher, Q: because he made learning so enjoyable, R: Mr. Sharma, S: that all his students loved",
    "options": [
      "A) RPSQ",
      "B) PQRS",
      "C) SRPQ",
      "D) RSPQ"
    ],
    "correct": 3,
    "topic": "English - Jumbled Sentences",
    "year": "Mock Test"
  },
  {
    "q": "Rearrange the following: P: he would have reached on time, Q: if he had started early, R: John missed the bus, S: and therefore was late",
    "options": [
      "A) RSPQ",
      "B) RPQS",
      "C) QPRS",
      "D) RSQP"
    ],
    "correct": 3,
    "topic": "English - Jumbled Sentences",
    "year": "Mock Test"
  },
  {
    "q": "Rearrange the following: P: to complete his assignment, Q: James worked hard, R: before the deadline, S: to ensure he submitted it",
    "options": [
      "A) QPSR",
      "B) PSRQ",
      "C) SPQR",
      "D) QRPS"
    ],
    "correct": 0,
    "topic": "English - Jumbled Sentences",
    "year": "Mock Test"
  },
  {
    "q": "Rearrange the following: P: due to heavy rains, Q: the match was postponed, R: as the field was waterlogged, S: and players couldn't play",
    "options": [
      "A) PRSQ",
      "B) QSPR",
      "C) PQRS",
      "D) RSPQ"
    ],
    "correct": 2,
    "topic": "English - Jumbled Sentences",
    "year": "Mock Test"
  },
  {
    "q": "Rearrange the following: P: she decided to leave the job, Q: as she was unhappy with her boss, R: despite having a good salary, S: and a comfortable work environment",
    "options": [
      "A) QPRS",
      "B) RSQP",
      "C) QRSP",
      "D) RQSP"
    ],
    "correct": 1,
    "topic": "English - Jumbled Sentences",
    "year": "Mock Test"
  },
  {
    "q": "Find which word class the underlined word belongs to: She quickly finished her homework and went out to play.",
    "options": [
      "A) Noun",
      "B) Adverb",
      "C) Verb",
      "D) Adjective"
    ],
    "correct": 1,
    "topic": "English - Word Class",
    "year": "Mock Test"
  },
  {
    "q": "Find which word class the underlined word belongs to: The beautiful painting was displayed in the art gallery.",
    "options": [
      "A) Noun",
      "B) Adverb",
      "C) Verb",
      "D) Adjective"
    ],
    "correct": 3,
    "topic": "English - Word Class",
    "year": "Mock Test"
  },
  {
    "q": "Find which word class the underlined word belongs to: We went to the park but it started raining.",
    "options": [
      "A) Conjunction",
      "B) Preposition",
      "C) Adverb",
      "D) Pronoun"
    ],
    "correct": 0,
    "topic": "English - Word Class",
    "year": "Mock Test"
  },
  {
    "q": "Find which word class the underlined word belongs to: John and Mary are best friends.",
    "options": [
      "A) Pronoun",
      "B) Preposition",
      "C) Conjunction",
      "D) Adverb"
    ],
    "correct": 2,
    "topic": "English - Word Class",
    "year": "Mock Test"
  },
  {
    "q": "Find which word class the underlined word belongs to: She placed the book on the table.",
    "options": [
      "A) Conjunction",
      "B) Preposition",
      "C) Noun",
      "D) Verb"
    ],
    "correct": 3,
    "topic": "English - Word Class",
    "year": "Mock Test"
  },
  {
    "q": "Select the option that is opposite in meaning to the underlined word: The benevolent king was loved by all his subjects.",
    "options": [
      "A) Generous",
      "B) Cruel",
      "C) Kind",
      "D) Compassionate"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "Select the option that is opposite in meaning to the underlined word: The student gave a vague answer to the teacher's question.",
    "options": [
      "A) Clear",
      "B) Uncertain",
      "C) Ambiguous",
      "D) Confusing"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "Select the option that is opposite in meaning to the underlined word: The soldiers showed bravery on the battlefield.",
    "options": [
      "A) Courage",
      "B) Cowardice",
      "C) Heroism",
      "D) Boldness"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "Select the option that is opposite in meaning to the underlined word: The teacher was strict with the students.",
    "options": [
      "A) Lenient",
      "B) Harsh",
      "C) Severe",
      "D) Rigid"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "Select the option that is opposite in meaning to the underlined word: The area was deserted after the storm.",
    "options": [
      "A) Empty",
      "B) Crowded",
      "C) Abandoned",
      "D) Isolated"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "What is the main idea of the passage?",
    "options": [
      "A) The importance of industries in modern life",
      "B) The effects of pollution on the environment and health",
      "C) The benefits of deforestation",
      "D) The role of technology in pollution control"
    ],
    "correct": 1,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "According to the passage, how does air pollution affect human health?",
    "options": [
      "A) It improves respiratory health",
      "B) It causes respiratory diseases",
      "C) It has no impact on health",
      "D) It increases oxygen levels in the air"
    ],
    "correct": 1,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "What is one major cause of water pollution mentioned in the passage?",
    "options": [
      "A) Cutting down trees",
      "B) Dumping waste into rivers and oceans",
      "C) Using eco-friendly products",
      "D) Reducing industrial production"
    ],
    "correct": 1,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "How does land pollution affect the environment?",
    "options": [
      "A) It makes the land more fertile",
      "B) It helps in the growth of forests",
      "C) It leads to loss of fertile soil and disrupts ecosystems",
      "D) It improves agricultural productivity"
    ],
    "correct": 2,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "What does the author suggest to combat pollution?",
    "options": [
      "A) Increasing industrial activities",
      "B) Ignoring environmental laws",
      "C) Reducing waste and using eco-friendly products",
      "D) Promoting deforestation"
    ],
    "correct": 2,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "Select the option that is nearest in meaning to the underlined word: She gave a concise explanation of the topic.",
    "options": [
      "A) Brief",
      "B) Lengthy",
      "C) Confusing",
      "D) Detailed"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Select the option that is nearest in meaning to the underlined word: The old man was known for his generosity towards the poor.",
    "options": [
      "A) Kindness",
      "B) Greed",
      "C) Selfishness",
      "D) Cruelty"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Select the option that is nearest in meaning to the underlined word: The lawyer gave a plausible argument in court.",
    "options": [
      "A) Unbelievable",
      "B) Convincing",
      "C) Weak",
      "D) False"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Select the option that is nearest in meaning to the underlined word: The scientist made a remarkable discovery.",
    "options": [
      "A) Ordinary",
      "B) Unimportant",
      "C) Extraordinary",
      "D) Insignificant"
    ],
    "correct": 2,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Select the option that is nearest in meaning to the underlined word: The students were ecstatic after winning the championship.",
    "options": [
      "A) Euphonic",
      "B) Disconsolate",
      "C) Worried",
      "D) Angry"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: We saw",
    "options": [
      "A) The older of all monuments in the city",
      "B) The old of all monuments in the city",
      "C) The oldest monument in the city",
      "D) An oldest of all monuments in the city"
    ],
    "correct": 2,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: If you study hard,",
    "options": [
      "A) you would pass the exam",
      "B) you might pass the exam",
      "C) you will pass the exam",
      "D) you will be passed the exam"
    ],
    "correct": 2,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: Despite the heavy rain,",
    "options": [
      "A) they continued the match",
      "B) the sun was shining brightly",
      "C) people decided to stay indoors",
      "D) the desert remained dry"
    ],
    "correct": 0,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: His condition is serious, but",
    "options": [
      "A) It should be worse",
      "B) It ought to be worse",
      "C) It could be worse",
      "D) It had been going to be worse"
    ],
    "correct": 2,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: He ran so fast that",
    "options": [
      "A) he may win the race",
      "B) he won the gold medal",
      "C) he will win the gold medal",
      "D) he should win the gold medal"
    ],
    "correct": 1,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: The teacher asked the students to be quiet because",
    "options": [
      "A) she was making too much noise",
      "B) the class is making too much noise",
      "C) they were making too much noise",
      "D) he was making too much noise"
    ],
    "correct": 2,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: If I had a million dollars, I",
    "options": [
      "A) would travel the world",
      "B) will travel the world",
      "C) will have travelled the world",
      "D) would had travelled the world"
    ],
    "correct": 0,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: He is very popular",
    "options": [
      "A) because of he helps others",
      "B) because he helps others",
      "C) because when he helps others",
      "D) although he helps others"
    ],
    "correct": 1,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: The baby started crying when",
    "options": [
      "A) he had heard a loud noise",
      "B) he heard a loud noise",
      "C) he has heard a loud noise",
      "D) he hear a loud noise"
    ],
    "correct": 1,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: I didn't go to the party",
    "options": [
      "A) since I was feeling sick",
      "B) despite feeling sick",
      "C) if I feel sick",
      "D) so I feeling sick"
    ],
    "correct": 0,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Idiom: \"Spill the beans\"",
    "options": [
      "A) To waste food",
      "B) To reveal a secret",
      "C) To make a mess",
      "D) To cook a meal"
    ],
    "correct": 1,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
  {
    "q": "Idiom: \"Hit the nail on the head\"",
    "options": [
      "A) To make a mistake",
      "B) To do a perfect job",
      "C) To drive a nail into a wall",
      "D) To hurt oneself"
    ],
    "correct": 1,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
  {
    "q": "Idiom: \"Bite the bullet\"",
    "options": [
      "A) To endure a painful experience bravely",
      "B) To chew something hard",
      "C) To shoot a gun",
      "D) To avoid danger"
    ],
    "correct": 0,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
  {
    "q": "Idiom: \"Under the weather\"",
    "options": [
      "A) Feeling unwell",
      "B) Enjoying the rain",
      "C) Traveling in bad weather",
      "D) Working outdoors"
    ],
    "correct": 0,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
  {
    "q": "Idiom: \"Burn the midnight oil\"",
    "options": [
      "A) To work late into the night",
      "B) To waste resources",
      "C) To burn something accidentally",
      "D) To sleep early"
    ],
    "correct": 0,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
  {
    "q": "Directions: In this section, there is a passage that has some blank spaces, each with four words or group of words. Select whichever word or group of words you consider the most appropriate for the blank space and indicate your response on the Answer Sheet accordingly. The world is facing an increasing number of environmental challenges. One of the biggest problems is (1) ______ pollution, which affects both human health and natural ecosystems.",
    "options": [
      "A) Air",
      "B) Sound",
      "C) Space",
      "D) Oil"
    ],
    "correct": 0,
    "topic": "English - Cloze Test",
    "year": "Mock Test"
  },
  {
    "q": "...Factories and vehicles release harmful (2) _______ into the air, leading to respiratory diseases and global warming. ",
    "options": [
      "A) Vitamins",
      "B) Gases",
      "C) Plants",
      "D) Liquids"
    ],
    "correct": 1,
    "topic": "English - Cloze Test",
    "year": "Mock Test"
  },
  {
    "q": "...Water pollution is another major issue, caused by the dumping of (3) _______ into rivers and oceans. This not only harms marine life but also makes drinking water unsafe. Deforestation is a serious concern as well.",
    "options": [
      "A) Flowers",
      "B) Clothes",
      "C) Waste",
      "D) Toys"
    ],
    "correct": 2,
    "topic": "English - Cloze Test",
    "year": "Mock Test"
  },
  {
    "q": "...Large areas of forests are being cut down to make way for (4) _______ and industries.This leads to loss of biodiversity and contributes to climate change. To address these problems, governments and individuals must take action. ",
    "options": [
      "A) Schools",
      "B) Roads",
      "C) Agriculture",
      "D) Parks"
    ],
    "correct": 2,
    "topic": "English - Cloze Test",
    "year": "Mock Test"
  },
  {
    "q": "...To address these problems, governments and individuals must take action. Using (5) _______ energy sources, such as solar and wind power , can help reduce pollution.",
    "options": [
      "A) Renewable",
      "B) Traditional",
      "C) Expensive",
      "D) Harmful"
    ],
    "correct": 0,
    "topic": "English - Cloze Test",
    "year": "Mock Test"
  },
  {
    "q": "...People should also practice (6) _______ by reusing and recycling materials instead of throwing them away.",
    "options": [
      "A) Gardening",
      "B) Conservation",
      "C) Transportation",
      "D) Cooking"
    ],
    "correct": 1,
    "topic": "English - Cloze Test",
    "year": "Mock Test"
  },
  {
    "q": "...In addition, stricter (7) _______ need to be enforced to prevent illegal dumping  and excessive use of natural resources.",
    "options": [
      "A) Traditions",
      "B) Laws",
      "C) Stories",
      "D) Games"
    ],
    "correct": 1,
    "topic": "English - Cloze Test",
    "year": "Mock Test"
  },
  {
    "q": "...If immediate action is not taken, future generations will face even worse environmental (8) _______.Everyone has a role to play in protecting the environment.",
    "options": [
      "A) Solutions",
      "B) Problems",
      "C) Benefits",
      "D) Jobs"
    ],
    "correct": 1,
    "topic": "English - Cloze Test",
    "year": "Mock Test"
  },
  {
    "q": "...By making small changes in daily life, such as using (9) _______ instead of plastic bags and conserving water, people can make a big difference",
    "options": [
      "A) Metal",
      "B) Wooden",
      "C) Cloth",
      "D) Paper"
    ],
    "correct": 2,
    "topic": "English - Cloze Test",
    "year": "Mock Test"
  },
  {
    "q": "...Together, we can work towards a cleaner, (10) _______ planet for future generations.",
    "options": [
      "A) Polluted",
      "B) Greener",
      "C) Empty",
      "D) Dark"
    ],
    "correct": 1,
    "topic": "English - Cloze Test",
    "year": "Mock Test"
  },
  {
    "q": "When heat rays are reflected from Earth, gases like Carbon Dioxide, Nitrous Oxide do not allow them to escape back to the space causing our planet to heat up. These gases are known as",
    "options": [
      "A) Noble gas",
      "B) Green-house gas",
      "C) Hot gas",
      "D) Blue gas"
    ],
    "correct": 1,
    "topic": "Chemistry / Environment",
    "year": "Mock Test"
  },
  {
    "q": "The temperature at which a solid melts to become a liquid at the atmospheric pressure is called its melting point. The melting point of a solid is an indication of",
    "options": [
      "A) Strength of the intermolecular forces of attraction",
      "B) Strength of the intermolecular forces of repulsion",
      "C) Molecular mass",
      "D) Molecular size"
    ],
    "correct": 0,
    "topic": "Physics / Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "What is the number of water molecules present in a Ferrous Sulphate crystal?",
    "options": [
      "A) 1",
      "B) 3",
      "C) 5",
      "D) 7"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following energy is stored in the links between the atoms?",
    "options": [
      "A) Nuclear energy",
      "B) Chemical energy",
      "C) Potential energy",
      "D) Thermal energy"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following statements is correct?",
    "options": [
      "A) Fullerenes have only six-membered carbon rings",
      "B) Fullerenes are cage-like molecules",
      "C) Diamond is thermodynamically the most stable allotrope of carbon",
      "D) Graphite is slippery and hard, and is therefore used as a dry lubricant in machines"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following is the correct sequence of change in colours when a turmeric stain on white clothes is scrubbed by soap and then washed with water?",
    "options": [
      "A) Yellow-Pink-Blue",
      "B) Yellow-reddish brown-yellow",
      "C) Yellow-reddish brown-blue",
      "D) Yellow-blue-pink"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "On exposure to moist air, copper gains a green coat on its surface due to formation of which one of the following compounds?",
    "options": [
      "A) Copper carbonate",
      "B) Copper oxide",
      "C) Copper sulphate",
      "D) Copper nitrate"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "The atomic number of an element is 8. How many electrons will it gain to form a compound with sodium?",
    "options": [
      "A) One",
      "B) Two",
      "C) Three",
      "D) Four"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Match List I with List II: A. Argon B. Neon C. Krypton D. Xenon with 1. In lights for advertising display 2. Airport landing lights 3. Photographer's flash gun 4. In tungsten filament.",
    "options": [
      "A) A-3, B-1, C-2, D-4",
      "B) A-3, B-2, C-1, D-4",
      "C) A-4, B-2, C-1, D-3",
      "D) A-4, B-1, C-2, D-3"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following is the correct electronic configuration of chlorine?",
    "options": [
      "A) 2,7,8",
      "B) 2,8,7",
      "C) 2,8,8",
      "D) 7,8,2"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "The burning sensation of a bee sting can be stopped by rubbing the affected area with soap. This is because",
    "options": [
      "A) A bee sting is acidic and soap, an alkali, neutralizes it",
      "B) A bee sting is alkaline and soap, an acid neutralizes it",
      "C) Soap cleans the affected area and removes the sting",
      "D) Soap acts as an anesthetic and dulls the sensation"
    ],
    "correct": 0,
    "topic": "Biology / Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following metals does Not react with cold water?",
    "options": [
      "A) Calcium (Ca)",
      "B) Potassium (k)",
      "C) Magnesium (Mg)",
      "D) Sodium (Na)"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Solder is an alloy of",
    "options": [
      "A) Cu and Sn",
      "B) Fe and Zn",
      "C) Pb and Sn",
      "D) Ag and Zn"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following pairs of elements is liquid at room temperature and at normal pressure?",
    "options": [
      "A) Gallium and Bromine",
      "B) Mercury and Bromine",
      "C) Gallium and Mercury",
      "D) Gallium and Caesium"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following is the correct sequence of levels of hierarchy classification of organisms from higher to lower?",
    "options": [
      "A) Phylum - Class - Order - Family - Genus",
      "B) Phylum - Class - Family - Order - Genus",
      "C) Family - Order - Class - Species - Genus",
      "D) Class - Family - Order - Species - Genus"
    ],
    "correct": 0,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following cell organelles does NOT possess its own genetic material encoding proteins?",
    "options": [
      "A) Ribosome",
      "B) Nucleus",
      "C) Mitochondria",
      "D) Chloroplast"
    ],
    "correct": 0,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Shoots of plant show upward movement and it can be designated to be",
    "options": [
      "A) Negatively phototropic",
      "B) Positively chemotropic",
      "C) Positively hydrotropic",
      "D) Negatively geotropic"
    ],
    "correct": 3,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Girth of stem of a plant increases due to division of cells in",
    "options": [
      "A) Apical meristem only",
      "B) Lateral meristem only",
      "C) Apical and intercalary meristem",
      "D) Both apical and lateral meristem"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Carbohydrates are stored in plants and animals in the form of",
    "options": [
      "A) Cellulose and glucose respectively",
      "B) Starch and glycogen respectively",
      "C) Starch and glucose respectively",
      "D) Cellulose and glycogen respectively"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following parts of body does not take part in the process of breathing?",
    "options": [
      "A) Bronchi",
      "B) Bowman's capsule",
      "C) Diaphragm",
      "D) Trachea"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following depicts the correct circuit of a reflex arc?",
    "options": [
      "A) Effector - sensory neuron - spinal cord - motor neuron - receptor",
      "B) Receptor - sensory neuron - spinal cord - motor neuron - effector",
      "C) Receptor - sensory neuron - brain - motor neuron - effector",
      "D) Sensory neuron - receptor - brain - effector - motor neuron"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "The sex of a new born baby is determined by the chromosome inherited from",
    "options": [
      "A) The mother",
      "B) The father",
      "C) Mother's mother",
      "D) Father's father"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following hormones is responsible for the development of female sexual characters?",
    "options": [
      "A) Prolactin",
      "B) Estrogen",
      "C) Oxytocin",
      "D) Progesterone"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "The genetic material is found in",
    "options": [
      "A) Nucleus",
      "B) Cytoplasm",
      "C) Cell membrane",
      "D) Ribosome"
    ],
    "correct": 0,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following is not included in the major clinical sign as a case definition of AIDS in children <12 years of age?",
    "options": [
      "A) Persistent cough for more than 1 month",
      "B) Loss of weight",
      "C) Chronic diarrhea",
      "D) Prolonged fever"
    ],
    "correct": 0,
    "topic": "Biology / Health",
    "year": "Mock Test"
  },
  {
    "q": "Dropsy is a disease caused due to adulteration in",
    "options": [
      "A) Ghee",
      "B) Arhar dal",
      "C) Mustard oil",
      "D) Turmeric powder"
    ],
    "correct": 2,
    "topic": "Biology / Health",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following animals does not undergo periodic moulting of their external body covering?",
    "options": [
      "A) Cockroach",
      "B) Cobra",
      "C) Earthworm",
      "D) Dragonfly"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "The boundary between North Korea and South Korea is marked by which one of the following?",
    "options": [
      "A) 16 parallel",
      "B) 29 parallel",
      "C) 38 parallel",
      "D) 49 parallel"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Match the following: A. Muzaffarnagar B. Adoni C. Ranchi D. Jalandhar with 1. Cotton Textiles 2. Sugar 3. Sports goods 4. Engineering goods",
    "options": [
      "A) A-2, B-1, C-4, D-3",
      "B) A-1, B-3, C-4, D-2",
      "C) A-2, B-3, C-4, D-1",
      "D) A-1, B-4, C-3, D-2"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following tributaries of the Ganga system flows northwards?",
    "options": [
      "A) Kosi",
      "B) Ghaghara",
      "C) Gandak",
      "D) Sone"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "For which one of the following is planimeter used?",
    "options": [
      "A) To know the surface area on a map",
      "B) To know the distance on a map",
      "C) To know the direction on a map",
      "D) To know the height of places on a map"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "The city of Nasik is situated on the bank of which one of the following rivers?",
    "options": [
      "A) Krishna",
      "B) Mandovi",
      "C) Godavari",
      "D) Tapti"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Rihand Valley Project is located in which one of the following states?",
    "options": [
      "A) Odisha",
      "B) Gujarat",
      "C) Himachal Pradesh",
      "D) Uttar Pradesh"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following states has the largest forest area to its total land area?",
    "options": [
      "A) Mizoram",
      "B) Arunachal Pradesh",
      "C) Sikkim",
      "D) Jammu and Kashmir"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "What is the correct order or occurrence of the following places as one moves from East to West? 1. Murshidabad 2. Gorakhpur 3. Bhopal 4. Bhavnagar",
    "options": [
      "A) 2, 4, 3, 1",
      "B) 1, 3, 4, 2",
      "C) 1, 2, 3, 4",
      "D) 4, 3, 2, 1"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following Indian states does not have a common international border with Bangladesh?",
    "options": [
      "A) Manipur",
      "B) West Bengal",
      "C) Tripura",
      "D) Asom"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "28.38 N and 77.12 E are the respective latitude and longitude of which one of the following places?",
    "options": [
      "A) Jaipur",
      "B) Delhi",
      "C) Lucknow",
      "D) Allahabad"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Mist is a result of which one of the following?",
    "options": [
      "A) Condensation",
      "B) Evaporation",
      "C) Sublimation",
      "D) Saturation"
    ],
    "correct": 0,
    "topic": "Geography / Physics",
    "year": "Mock Test"
  },
  {
    "q": "In which one of the following states is Ranganathittu Bird Sanctuary located?",
    "options": [
      "A) Tamil Nadu",
      "B) Kerala",
      "C) Karnataka",
      "D) Andhra Pradesh"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Pattadakal group of monuments are located in which one of the following states?",
    "options": [
      "A) Bihar",
      "B) Odisha",
      "C) Madhya Pradesh",
      "D) Karnataka"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Match the following: A. Aurangabad B. Guwahati C. Puducherry D. Varanasi with 1. Auroville 2. Sarnath 3. Ellora temples 4. Nilanchal hills",
    "options": [
      "A) A-3, B-4, C-1, D-2",
      "B) A-2, B-1, C-4, D-3",
      "C) A-3, B-1, C-4, D-2",
      "D) A-2, B-4, C-1, D-3"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "For which one of the following is Sualkuchi famous?",
    "options": [
      "A) Bird sanctuary",
      "B) Temple city",
      "C) Silk centre",
      "D) Hill station"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "In which one of the following countries is the volcano 'Guallatiri' located?",
    "options": [
      "A) Peru",
      "B) Chile",
      "C) Tanzania",
      "D) Ecuador"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "The Island of Honshu is located in which one of the following countries?",
    "options": [
      "A) Indonesia",
      "B) Malaysia",
      "C) Japan",
      "D) South Korea"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following rivers flows into the Arabian Sea?",
    "options": [
      "A) Indravati",
      "B) Godavari",
      "C) Cauvery",
      "D) Narmada"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Match the following: A. Slate B. Lignite C. Bauxite D. Granite with 1. Igneous rock 2. Metamorphic rock 3. Non-ferrous mineral 4. Sedimentary rock",
    "options": [
      "A) A-1, B-3, C-3, D-2",
      "B) A-2, B-4, C-3, D-1",
      "C) A-2, B-3, C-4, D-1",
      "D) A-1, B-4, C-3, D-2"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following places is famous for production of railways coaches?",
    "options": [
      "A) Nasik",
      "B) Kapurthala",
      "C) Kanpur",
      "D) Kochi"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Who among the following can be the chairperson of the National Human Rights Commission?",
    "options": [
      "A) A member of either house of Parliament",
      "B) A chief justice of the Supreme Court of India",
      "C) A social worker actively involved in the promotion of human rights",
      "D) None of these"
    ],
    "correct": 1,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following Schedules of the Constitution of India includes the disqualification of a Legislator on grounds of defection?",
    "options": [
      "A) 8th Schedule",
      "B) 7th Schedule",
      "C) 9th Schedule",
      "D) 10th Schedule"
    ],
    "correct": 3,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Who among the following determines the authority who shall readjust the allocation of seats in the Lok Sabha to the states and division of each state into territorial constituencies?",
    "options": [
      "A) The President of India",
      "B) The Parliament of India",
      "C) The Chief Election Commissioner of India",
      "D) The Lok Sabha alone"
    ],
    "correct": 1,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements: 1. The maximum number of the Judges of the Supreme Court of India is prescribed in the constitution of India. 2. The maximum number of the members of the Union Public service commission is prescribed in the constitution of India. Which is/are correct?",
    "options": [
      "A) Only 1",
      "B) Only 2",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 0,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following dynasties was associated with Gandhara School of Art?",
    "options": [
      "A) Chalukyas",
      "B) Guptas",
      "C) Kushanas",
      "D) Maurays"
    ],
    "correct": 2,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Where did Gautam Buddha give his first sermon?",
    "options": [
      "A) Gaya",
      "B) Rajgriha",
      "C) Sarnath",
      "D) Sanchi"
    ],
    "correct": 2,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following statements about Chandragupta II is not correct?",
    "options": [
      "A) Kailidas and Amarsingh were famous scholars in his court",
      "B) He expanded his empire both through matrimonial alliances and conquests",
      "C) He married a Naga princess, named Kubera Naga",
      "D) He married a Naga daughter Prabhawati to an Ahom prince"
    ],
    "correct": 3,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following cities was the best producer of silk cloth under Gupta reign?",
    "options": [
      "A) Pataliputra",
      "B) Mushidabad",
      "C) Ghazipur",
      "D) Varanasi"
    ],
    "correct": 3,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following sects was associated with Gosala Maskariputra?",
    "options": [
      "A) Vajrayana",
      "B) Ajivikas",
      "C) Sthaviravadins",
      "D) Mahasanghikas"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Who fought the battle of Waihand?",
    "options": [
      "A) Anandapala and Mahmud Ghazni",
      "B) Jayapala and Muhammad Ghori",
      "C) Prithviraj Chauhan and Muhammad Ghori",
      "D) Jaichandra and Bakhtuyar Khalji"
    ],
    "correct": 0,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements: 1. A war of succession started among the four sons of the emperor shahajahan in 1657 AD. 2. There was no codified law of succession for the Mughal dynasty. Which is/are correct?",
    "options": [
      "A) Only 1",
      "B) Only 2",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Which sultan declared himself as Sikandar-i Sani, the second Alexander?",
    "options": [
      "A) Balban",
      "B) Kaiqubad",
      "C) Iltutmish",
      "D) Alauddin Khalji"
    ],
    "correct": 3,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements: 1. INC formed under Lord Dufferin. 2. First president was W.C. Banerji. 3. First session held in Calcutta. 4. Govt officials were present. Which are correct?",
    "options": [
      "A) 1, 2 and 3",
      "B) 1, 2 and 4",
      "C) 3 and 4",
      "D) 1, 2, 3 and 4"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Disciples of which one of the leader in Bengal during the Indian freedom struggle were called Young Bengal?",
    "options": [
      "A) Keshab Chandra Sen",
      "B) Henry Derozio",
      "C) Surendra Nath Banerji",
      "D) Madhusudan Datta"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Who was the first Indian native ruler to accept the system of Subsidiary Alliance?",
    "options": [
      "A) Scindia of Gwalior",
      "B) Nizam of Hyderabad",
      "C) Dalip Singh of Punjab",
      "D) Gaikwad of Baroda"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Who prescribed the separate electorates for India on the basis of the communal award in august, 1932?",
    "options": [
      "A) Lord Irwin",
      "B) Ramsay MacDonald",
      "C) Lord Linlithgo",
      "D) Winston Churchill"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Bande Mataram, the nationalist song, was a party of",
    "options": [
      "A) Durgesh nandini",
      "B) Saraswati Chandra",
      "C) Grihadaha",
      "D) Anand math"
    ],
    "correct": 3,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "The agenda for the London was to",
    "options": [
      "A) Discuss the report of the simon commission",
      "B) Form a constitution for India",
      "C) Find a solution of the communal problem in India",
      "D) Find a solution for the problems of the 'depressed classes' of India"
    ],
    "correct": 0,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following was not a demand of the early congress (1885-1905)?",
    "options": [
      "A) Indianization of the superior grades of the administrative services",
      "B) Purna Swaraj complete independence",
      "C) Abolition of the Arms Act",
      "D) Autonomy within the empire"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "The Preamble of the Indian Constitution adopted on 26th November, 1949 did not include the terms: 1. Socialist 2. Secular 3. Integrity 4. Republic. Codes:",
    "options": [
      "A) 1, 2 and 3",
      "B) 2, 3 and 4",
      "C) 1, 2 and 4",
      "D) 3 and 4"
    ],
    "correct": 0,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Sikkim was made an integral part of India under the",
    "options": [
      "A) 36th Amendment",
      "B) 39th Amendment",
      "C) 40th Amendment",
      "D) 42nd Amendment"
    ],
    "correct": 0,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Who decides whether a bill is money bill or not?",
    "options": [
      "A) Prime minister",
      "B) Speaker of Lok Sabha",
      "C) Chairman of Rajya Sabha",
      "D) Vice President"
    ],
    "correct": 1,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "In which state of India is the High Court of Lakshadweep located?",
    "options": [
      "A) Tamil Nadu",
      "B) Kerala",
      "C) Andhra Pradesh",
      "D) Karnataka"
    ],
    "correct": 1,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Which article of the Indian Constitution provides for the institution of Panchayati Raj?",
    "options": [
      "A) Article-36",
      "B) Article-39",
      "C) Article-40",
      "D) Article-48"
    ],
    "correct": 2,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Recently, famous personality 'Pankaj Udhas' passed away at the age of 72, he was?",
    "options": [
      "A) Actor",
      "B) Singer",
      "C) Mathematician",
      "D) Scientist"
    ],
    "correct": 1,
    "topic": "Current Affairs",
    "year": "Mock Test"
  },
  {
    "q": "Who has recently become the new Vigilance Commissioner of the Central Vigilance Commission?",
    "options": [
      "A) KS Mathur",
      "B) AS Rajeev",
      "C) JD Sharma",
      "D) PK Chawla"
    ],
    "correct": 1,
    "topic": "Current Affairs",
    "year": "Mock Test"
  },
  {
    "q": "Recently, lyricist Gulzar and Jagatguru Rambhadracharya have been given the 58th Jnanpith Award, which is given in which field?",
    "options": [
      "A) Acting",
      "B) Medical",
      "C) Literature",
      "D) Social service"
    ],
    "correct": 2,
    "topic": "Current Affairs",
    "year": "Mock Test"
  },
  {
    "q": "Which cricket team has won the title of ICC U-19 World Cup 2024?",
    "options": [
      "A) India",
      "B) England",
      "C) Australia",
      "D) Pakistan"
    ],
    "correct": 2,
    "topic": "Current Affairs",
    "year": "Mock Test"
  },
  {
    "q": "Recently, 5 sites in India have been included in 'Ramsar Sites', thus how many Ramsar sites are there in India now?",
    "options": [
      "A) 77",
      "B) 89",
      "C) 84",
      "D) 97"
    ],
    "correct": 0,
    "topic": "Current Affairs",
    "year": "Mock Test"
  },
  {
    "q": "A lens of focal power 0.5 D is",
    "options": [
      "A) A convex lens of focal length 0.5 m",
      "B) A concave lens of focal length 0.5 m",
      "C) A convex lens of focal length 2 m",
      "D) A concave lens of focal length 2 m"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "The focal lengths for violet, green and red-light rays are f_V, f_G and f_R respectively. Which of the following is the true relationship?",
    "options": [
      "A) f_R < f_G < f_V",
      "B) f_V < f_G < f_R",
      "C) f_G < f_R < f_V",
      "D) f_G < f_V < f_R"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "The figures represent three cases of a ray passing through a prism of angle A. The case corresponding to minimum deviation is",
    "options": [
      "A) 1",
      "B) 2",
      "C) 3",
      "D) None of these"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "The true statement is",
    "options": [
      "A) The order of colors in the primary and the secondary rainbows is the same",
      "B) The intensity of colors in the primary and the secondary rainbows is the same",
      "C) The intensity of light in the primary rainbow is greater and the order of colors is the same than the secondary rainbow",
      "D) The intensity of light for different colors in primary rainbow is greater and the order of colors is reverse than the secondary rainbow"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "At sun rise or sunset, the sun looks more red than at mid-day because",
    "options": [
      "A) The sun is hottest at these times",
      "B) Of the scattering of light",
      "C) Of the effects of refraction",
      "D) Of the effects of diffraction"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Stars are not visible in the day time because",
    "options": [
      "A) Stars hide behind the sun",
      "B) Stars do not reflect sun rays during day",
      "C) Stars vanish during the day",
      "D) Atmosphere scatters sunlight into a blanket of extreme brightness through which faint stars cannot be visible"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "A body under the action of several forces will have zero acceleration",
    "options": [
      "A) When the body is very light",
      "B) When the body is very heavy",
      "C) When the body is a point body",
      "D) When the vector sum of all the forces acting on it is zero"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Statement 1: Position-time graph of a stationary object is a straight line parallel to time axis. Statement 2: For a stationary object, position does not change with time.",
    "options": [
      "A) Statement 1 is correct and Statement 2 is incorrect",
      "B) Statement 1 is incorrect and Statement 2 is correct",
      "C) Both statement 1 and 2 are correct",
      "D) Both statement 1 and 2 are incorrect"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "When a bus suddenly takes a turn, the passengers are thrown outwards because of",
    "options": [
      "A) Inertia of direction",
      "B) Acceleration of motion",
      "C) Speed of motion",
      "D) Both (b) and (c)"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "A cricket ball of mass 250 g collides with a bat with velocity 10 m/s and returns with the same velocity within 0.01 second. The force acted on bat is",
    "options": [
      "A) 25 N",
      "B) 50 N",
      "C) 250 N",
      "D) 500 N"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "A thief stole a box full of valuable articles of weight W and while carrying it on his back, he jumped down a wall of height 'h' from the ground. Before he reached the ground, he experienced a load of",
    "options": [
      "A) 2W",
      "B) W",
      "C) W/2",
      "D) Zero"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Rocket engines lift a rocket from the earth surface because hot gas with high velocity",
    "options": [
      "A) Push against the earth",
      "B) Push against the air",
      "C) React against the rocket and push it up",
      "D) Heat up the air which lifts the rocket"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Two masses of 1 gm and 4 gm are moving with equal kinetic energies. The ratio of the magnitudes of their linear momenta is",
    "options": [
      "A) 4:1",
      "B) √2:1",
      "C) 1:2",
      "D) 1:16"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "What is the length of seconds pendulum at a place where g=10 m/s²",
    "options": [
      "A) 1 m",
      "B) 1.4 m",
      "C) 1.0142 m",
      "D) 2 m"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Parsec is the unit of length and 1 Parsec is equal to",
    "options": [
      "A) 3.26 light year",
      "B) 3 light year",
      "C) 4 light year",
      "D) 1 light year"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "A force of 10 N acts on a body of mass 2 Kg for 3 s, initially at rest. Find the velocity acquired by the body",
    "options": [
      "A) 15 m/s",
      "B) 10 m/s",
      "C) 20 m/s",
      "D) 30 m/s"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Complete the following statement: torr is the unit of _____ and 1 torr is equal to _____ atm.",
    "options": [
      "A) Force, 1",
      "B) Pressure, 1",
      "C) Force, 760",
      "D) Pressure, 1/760 (Interpreted from 760)"
    ],
    "correct": 3,
    "topic": "Physics / Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Relative density of silver is 10.5. What is the density of silver?",
    "options": [
      "A) 10500 kgm⁻³",
      "B) 105 kgm⁻³",
      "C) 1050 kgm⁻³",
      "D) 105000 kgm⁻³"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Two identical roads A and B made up of iron and brass respectively are heated to the same temperature rise. The final length will be:",
    "options": [
      "A) more of rod A than of B",
      "B) more of rod B than of A",
      "C) same for both rods A and B",
      "D) nothing can be said"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Water is cooled from 4°C to 0°C. It will:",
    "options": [
      "A) contract",
      "B) expand",
      "C) first contract and then expand",
      "D) first expand and then contract"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Normal temperature of human body is 98.6 °F, its value in centigrade is-",
    "options": [
      "A) 34°C",
      "B) 38°C",
      "C) 37°C",
      "D) 100°C"
    ],
    "correct": 2,
    "topic": "Physics / Biology",
    "year": "Mock Test"
  },
  {
    "q": "A medium is required for transfer of heat by the process of:",
    "options": [
      "A) radiation",
      "B) convection",
      "C) conduction",
      "D) both b and c"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "The increase of carbon dioxide gas in atmosphere will cause:",
    "options": [
      "A) decrease in temperature",
      "B) increase in temperature",
      "C) no change in temperature",
      "D) nothing can be said"
    ],
    "correct": 1,
    "topic": "Physics / Environment",
    "year": "Mock Test"
  },
   {
    "q": "Match List I with List II and select the correct answer using the code given below the Lists:\nList I (Himalayan Peak) A. Nanda Devi B. K2 C. Tara Pahar D. Kanchenjunga\nList II (State) 1. Uttarakhand 2. Jammu & Kashmir 3. Sikkim 4. Himachal Pradesh",
    "options": [
      "A) A-2, B-4, C-1, D-3",
      "B) A-1, B-2, C-4, D-3",
      "C) A-3, B-1, C-4, D-2",
      "D) A-3, B-4, C-1, D-2"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA-2024 (Mock)"
  },

];

// ── QUESTION BANK 14 ────────────────────────────────────────────────────────
const QUESTION_BANK_14 = [
  {
    "q": "Spot the Error: My friend was habitual (a) / to drive a car (b) / at very high speed. (c) / No error (d)",
    "options": [
      "A) My friend was habitual",
      "B) to drive a car",
      "C) at very high speed.",
      "D) No error"
    ],
    "correct": 1,
    "topic": "English - Spotting Errors",
    "year": "NDA II 2016"
  },
  {
    "q": "Spot the Error: Being a day of national mourning (a) / the offices were closed (b) / and the national flag flew half mast. (c) / No error (d)",
    "options": [
      "A) Being a day of national mourning",
      "B) the offices were closed",
      "C) and the national flag flew half mast.",
      "D) No error"
    ],
    "correct": 0,
    "topic": "English - Spotting Errors",
    "year": "NDA II 2016"
  },
  {
    "q": "Spot the Error: If you are wanting to watch (a) / the birds nesting (b) / you must not let them see you. (c) / No error (d)",
    "options": [
      "A) If you are wanting to watch",
      "B) the birds nesting",
      "C) you must not let them see you.",
      "D) No error"
    ],
    "correct": 0,
    "topic": "English - Spotting Errors",
    "year": "NDA II 2016"
  },
  {
    "q": "Spot the Error: He does not listen to what I say, (a) / although I am advising him (b) / for a long time. (c) / No error (d)",
    "options": [
      "A) He does not listen to what I say,",
      "B) although I am advising him",
      "C) for a long time.",
      "D) No error"
    ],
    "correct": 1,
    "topic": "English - Spotting Errors",
    "year": "NDA II 2016"
  },
  {
    "q": "Spot the Error: It is most essential for us (a) / to reach the station before noon (b) / lest we should miss the train. (c) / No error (d)",
    "options": [
      "A) It is most essential for us",
      "B) to reach the station before noon",
      "C) lest we should miss the train.",
      "D) No error"
    ],
    "correct": 0,
    "topic": "English - Spotting Errors",
    "year": "NDA II 2016"
  },
  {
    "q": "Spot the Error: I asked him (a) / what had brought (b) / him there. (c) / No error (d)",
    "options": [
      "A) I asked him",
      "B) what had brought",
      "C) him there.",
      "D) No error"
    ],
    "correct": 3,
    "topic": "English - Spotting Errors",
    "year": "NDA II 2016"
  },
  {
    "q": "Synonyms: Hospitality is a virtue for which the natives of the East in general are highly admired.",
    "options": [
      "A) Duty of a doctor",
      "B) Generosity shown to guests",
      "C) Cleanliness in hospitals",
      "D) Kindness"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "NDA II 2016"
  },
  {
    "q": "Synonyms: House rent in cities like Mumbai or Delhi has risen to astronomical figures beyond the reach of even high-salaried people.",
    "options": [
      "A) exorbitant",
      "B) commercial",
      "C) planetary",
      "D) illogical"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "NDA II 2016"
  },
  {
    "q": "Synonyms: Appropriate technology holds the key to a nation's development.",
    "options": [
      "A) Modern",
      "B) Suitable",
      "C) Effective",
      "D) Growing"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "NDA II 2016"
  },
  {
    "q": "Synonyms: He was enamoured of his own golden voice.",
    "options": [
      "A) very fond of",
      "B) concerned with",
      "C) obsessed with",
      "D) imbued with"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "NDA II 2016"
  },
  {
    "q": "Antonyms: The culprit was sentenced by the Court.",
    "options": [
      "A) acquitted",
      "B) punished",
      "C) relieved",
      "D) pardoned"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "NDA II 2016"
  },
  {
    "q": "Antonyms: Thrifty as he is, he can well afford to live within his means.",
    "options": [
      "A) careless",
      "B) instinctive",
      "C) sentimental",
      "D) extravagant"
    ],
    "correct": 3,
    "topic": "English - Antonyms",
    "year": "NDA II 2016"
  },
  {
    "q": "Antonyms: Do not give him a responsible job, he is immature.",
    "options": [
      "A) thoughtful",
      "B) cautious",
      "C) calculating",
      "D) seasoned"
    ],
    "correct": 3,
    "topic": "English - Antonyms",
    "year": "NDA II 2016"
  },
  {
    "q": "Antonyms: Akbar the great was a sagacious ruler.",
    "options": [
      "A) haughty",
      "B) cunning",
      "C) rude",
      "D) unwise"
    ],
    "correct": 3,
    "topic": "English - Antonyms",
    "year": "NDA II 2016"
  },
  {
    "q": "Selecting Words: She has been lying in bed for the last fortnight. I hope she will ______",
    "options": [
      "A) come out",
      "B) pull out",
      "C) pull through",
      "D) go out"
    ],
    "correct": 2,
    "topic": "English - Fill in the Blanks",
    "year": "NDA II 2016"
  },
  {
    "q": "Selecting Words: The path of progress is beset ______ difficulties.",
    "options": [
      "A) with",
      "B) by",
      "C) through",
      "D) along"
    ],
    "correct": 0,
    "topic": "English - Fill in the Blanks",
    "year": "NDA II 2016"
  },
  {
    "q": "Selecting Words: I feel ______ for those who are cruel to their children.",
    "options": [
      "A) sympathy",
      "B) contempt",
      "C) admiration",
      "D) craving"
    ],
    "correct": 1,
    "topic": "English - Fill in the Blanks",
    "year": "NDA II 2016"
  },
  {
    "q": "Ordering of Words: P: in order to understand, Q: will be made just once, R: The statement therefore, S: you must listen carefully what the speaker has said",
    "options": [
      "A) SPRQ",
      "B) SRQP",
      "C) RSPQ",
      "D) SPQR"
    ],
    "correct": 2,
    "topic": "English - Jumbled Sentences",
    "year": "NDA II 2016"
  },
  {
    "q": "Ordering of Words: P: The small boy, Q: who broke his leg, R: fell down, S: and climbed the wall",
    "options": [
      "A) PSRQ",
      "B) SQRP",
      "C) QSRP",
      "D) SPRQ"
    ],
    "correct": 0,
    "topic": "English - Jumbled Sentences",
    "year": "NDA II 2016"
  },
  {
    "q": "Sentence Improvement: My old teacher gave many poor students money in spite of he was poor.",
    "options": [
      "A) even though",
      "B) as if",
      "C) however",
      "D) NO IMPROVEMENT"
    ],
    "correct": 0,
    "topic": "English - Sentence Improvement",
    "year": "NDA II 2016"
  },
  {
    "q": "Sentence Improvement: You should to read the newspapers regularly if you want to be well-informed.",
    "options": [
      "A) ought",
      "B) have to",
      "C) should be",
      "D) NO IMPROVEMENT"
    ],
    "correct": 1,
    "topic": "English - Sentence Improvement",
    "year": "NDA II 2016"
  },
  {
    "q": "Sentence Improvement: If he had listening to me he would not have got lost.",
    "options": [
      "A) listened me",
      "B) listened to me",
      "C) listen me",
      "D) NO IMPROVEMENT"
    ],
    "correct": 1,
    "topic": "English - Sentence Improvement",
    "year": "NDA II 2016"
  },
  { q: "City leaders have ADDUCED attracting businesses and keeping young professionals here as motives.", options: ["A) Inferred", "B) Presented", "C) Concluded", "D) Disputed"], correct: 1, topic: "English - Synonyms", year: "NDA-2024 (Mock)" },
      { q: "Despite the overwhelming odds, the INTREPID explorer continued his journey.", options: ["A) Impetuous", "B) Apprehensive", "C) Prudent", "D) Dauntless"], correct: 3, topic: "English - Synonyms", year: "NDA-2024 (Mock)" },

      // English: Word Pairs (Confusables)
      { q: "Select the option that appropriately describes 'Perspicacity' and 'Perspicuity':", options: ["A) Perspicacity means ability to discern and Perspicuity means lucidity of expression", "B) Perspicacity means lucidity of expression and Perspicuity means ability to discern", "C) Perspicacity means tenacity and Perspicuity means lucidity of expression", "D) Perspicacity means ability to discern and Perspicuity means tenacity"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Deify' and 'Defy':", options: ["A) To deify means to confer upon one the status of God and to defy means to oppose", "B) To deify means to confer upon one the status of God and to defy means to deny", "C) To deify means to oppose and to defy means to confer upon one the status of God", "D) To deify means to oppose and to defy means to deny"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Evoke' and 'Invoke':", options: ["A) Evoke means to elicit a response and Invoke means to provoke", "B) Evoke means to call upon through an appeal and Invoke means to elicit a response", "C) Evoke means to provoke and Invoke means to call upon through an appeal", "D) Evoke means to elicit a response and Invoke means to call upon through an appeal"], correct: 3, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Sympathy' and 'Empathy':", options: ["A) Sympathy means sharing another's feelings and Empathy means understanding another's feelings", "B) Sympathy means expressing another's feelings and Empathy means sharing another's feelings", "C) Sympathy means pitying another's feelings and Empathy means emphasising another's feelings", "D) Sympathy means emphasising another's feelings and Empathy means pitying another's feelings"], correct: 2, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Accept' and 'Except':", options: ["A) Accept means to exclude and Except means to agree", "B) Accept means to agree and Except means to extend", "C) Accept means to agree and Except means to exclude", "D) Accept means to extend and Except means to agree"], correct: 2, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Reward' and 'Award':", options: ["A) Reward is compensation for effort and Award is prize for recognition", "B) Reward is prize for recognition and Award is compensation for effort", "C) Reward is prize for recognition and Award is gift from someone", "D) Reward is gift from someone and Award is compensation for effort"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Emigrate' and 'Immigrate':", options: ["A) Emigrate means to illegally go to another country and Immigrate means to arrive at another country", "B) Emigrate means to arrive at another country and Immigrate means to leave for another country", "C) Emigrate means to leave for another country and Immigrate means to illegally enter a country", "D) Emigrate means to leave for another country and Immigrate means to arrive at another country"], correct: 3, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Immolate' and 'Emulate':", options: ["A) Immolate means to sacrifice and Emulate means to follow someone out of admiration", "B) Immolate means to burn and Emulate means to wear ornaments", "C) Immolate means to burn and Emulate means to simulate", "D) Immolate means to destroy and Emulate means to imitate"], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Peek', 'Peak', and 'Pique':", options: ["A) Peek: To look quickly/furtively. Peak: Pointed top. Pique: Stimulate interest or irritate.", "B) Peek: Stimulate interest. Peak: Look quickly. Pique: Pointed top.", "C) Peek: Ship's hold. Peak: Disappear quickly. Pique: Pointed top.", "D) Peek: Look quickly. Peak: Feeling of irritation. Pique: Highest point of sound wave."], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },
      { q: "Select the option that appropriately describes 'Lightening' and 'Lightning':", options: ["A) Lightening: making something less dark/heavy. Lightning: sudden high-voltage electrical discharge.", "B) Lightening: reduction of mass. Lightning: loud sonic boom.", "C) Lightening: illuminating a space. Lightning: spontaneous combustion.", "D) Lightening: swift movement of light. Lightning: gradual decrease in pressure."], correct: 0, topic: "English - Vocabulary", year: "NDA-2024 (Mock)" },

      // English: Antonyms
      { q: "I have never heard of such a DARING crime.", options: ["A) Audacious", "B) Circumspect", "C) Vigilant", "D) Craven"], correct: 3, topic: "English - Antonyms", year: "NDA-2024 (Mock)" },
      { q: "The lawyer argued that the evidence presented was not PERTINENT to the case.", options: ["A) Essential", "B) Germane", "C) Extraneous", "D) Inherent"], correct: 2, topic: "English - Antonyms", year: "NDA-2024 (Mock)" },
      { q: "Ashok was a NATIVE of that town and so he felt really comfortable there.", options: ["A) Indigenous", "B) Alien", "C) Domestic", "D) Original"], correct: 1, topic: "English - Antonyms", year: "NDA-2024 (Mock)" },
      { q: "Despite the best efforts of the mediator, the negotiations remained persistently ACRIMONIOUS.", options: ["A) Belligerent", "B) Harmonious", "C) Vitriolic", "D) Contentious"], correct: 1, topic: "English - Antonyms", year: "NDA-2024 (Mock)" },
      { q: "Brooke was FRANTIC about arranging an awesome birthday party for her son.", options: ["A) Agitated", "B) Unperturbed", "C) Reticent", "D) Turbulent"], correct: 1, topic: "English - Antonyms", year: "NDA-2024 (Mock)" },

      // English: Jumbled Sentences
      { q: "Rearrange: while offering immense opportunities, (P) / also presents complex (Q) / The rapid development of technology. (R) / ethical dilemmas that demand careful consideration. (S)", options: ["A) RPQS", "B) RQSP", "C) PRQS", "D) QPRS"], correct: 0, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)" },
      { q: "Rearrange: how individuals interact, (P) / has fundamentally altered (Q) / The pervasive influence of digital technology on daily life (R) / creating both opportunities and challenges. (S)", options: ["A) QSRP", "B) RSQP", "C) RQPS", "D) SRQP"], correct: 2, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)" },
      { q: "Rearrange: proved to be an arduous task. (P) / of the ancient map, (Q) / Despite the intricate details (R) / locating the hidden treasure (S)", options: ["A) RPQS", "B) SPRQ", "C) RQSP", "D) SQPR"], correct: 2, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)" },
      { q: "Rearrange: attracting investors globally and expanding rapidly. (P) / the innovative startup, driven by a clear vision, (Q) / achieved remarkable success, (R) / Despite significant challenges in the early stages, (S)", options: ["A) QSRP", "B) SQRP", "C) SRQP", "D) RQPS"], correct: 1, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)" },
      { q: "Rearrange: While the exact mechanisms remain unknown, (P) / researchers continue to explore (Q) / how these subtle environmental shifts influence (R) / the long-term evolutionary trajectories of species. (S)", options: ["A) QPRS", "B) PQRS", "C) PRQS", "D) RQPS"], correct: 1, topic: "English - Jumbled Sentences", year: "NDA-2024 (Mock)" },

      // English: Comprehension
      { q: "According to the passage, what makes us really happy?", options: ["A) A soulful music.", "B) A soulful sculptures art.", "C) Freeing our mind.", "D) Embracing what feeds our soul."], correct: 3, topic: "English - Comprehension", year: "NDA-2024 (Mock)" },
      { q: "According to the passage, why does our amateurish attempts motivate us?", options: ["A) Because even unknown forces of the universe are assisting us in them.", "B) Because we never knew that this part ever existed inside us.", "C) Because these amateur attempts of ours are insincere ones.", "D) Because they still are clumsy and need improvement."], correct: 1, topic: "English - Comprehension", year: "NDA-2024 (Mock)" },
      { q: "What activities can nutrify soul?", options: ["A) Creative activities that needs your involvement.", "B) Any activity that doesn't touch the soul.", "C) Peaceful and calming activities.", "D) Immaculate artwork."], correct: 2, topic: "English - Comprehension", year: "NDA-2024 (Mock)" },
      { q: "What can you infer from Michelangelo's statement - 'I saw the angel in the marble and carved until I set him free'?", options: ["A) Michelangelo's soul probably didn't want to free the angel and hence his artwork portrayed the same.", "B) Michelangelo didn't like the angel and hence wanted to do away with it.", "C) Michelangelo wanted his artwork to look as close to real as possible.", "D) Michelangelo's mind felt free after setting the angel free in his artwork."], correct: 2, topic: "English - Comprehension", year: "NDA-2024 (Mock)" },
        {
    "q": "Select the option that is opposite in meaning to the underlined word: The teacher was strict with the students.",
    "options": [
      "A) Lenient",
      "B) Harsh",
      "C) Severe",
      "D) Rigid"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "Select the option that is opposite in meaning to the underlined word: The area was deserted after the storm.",
    "options": [
      "A) Empty",
      "B) Crowded",
      "C) Abandoned",
      "D) Isolated"
    ]
  },
  {
    "q": "Statement I: Variability of annual rainfall is very high in western part of Rajasthan. Statement II: Average annual rainfall is extremely low in western Rajasthan.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I",
      "C) Statement I is true but Statement II is false",
      "D) Statement I is false but Statement II is true"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  
  {
    "q": "Statement I: Ozone is a tri-atomic molecule of oxygen. Statement II: Ozone is concentrated mainly in stratosphere.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I",
      "C) Statement I is true but Statement II is false",
      "D) Statement I is false but Statement II is true"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Statement I: The laterite soils develop in areas with high temperature and high rainfall. Statement II: Laterite soils are the result of intense leaching process.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I",
      "C) Statement I is true but Statement II is false",
      "D) Statement I is false but Statement II is true"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Statement I: Too much salt content in diet could be one of the reasons for kidney failure. Statement II: High salt may cause high blood pressure.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I",
      "C) Statement I is true but Statement II is false",
      "D) Statement I is false but Statement II is true"
    ],
    "correct": 0,
    "topic": "Biology",
    "year": "NDA II 2016"
  },
  {
    "q": "Statement I: The city of Rome revived in a spectacular way in the 15th century. Statement II: From the 15th century onwards, artists were known individually by name, not as member of a group or a guild, in Roman society.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I",
      "C) Statement I is true but Statement II is false",
      "D) Statement I is false but Statement II is true"
    ],
    "correct": 1,
    "topic": "World History",
    "year": "NDA II 2016"
  },
  {
    "q": "Statement I: Chartism was the political reform campaign for democratic rights which swept over Britain between 1838 and 1848. Statement II: The trade union movement declined by the 1830s as it failed to fulfil the aspirations of the working class.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I",
      "C) Statement I is true but Statement II is false",
      "D) Statement I is false but Statement II is true"
    ],
    "correct": 0,
    "topic": "World History",
    "year": "NDA II 2016"
  },
  {
    "q": "'Sahel' region of Sahara desert is associated with",
    "options": [
      "A) core area of Sahara desert",
      "B) southern moving edge of Sahara desert",
      "C) northern fringe of Sahara desert bordering Mediterranean sea",
      "D) another name of Sahara desert"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following pairs of a river and its tributary is not correctly matched?",
    "options": [
      "A) Godavari : Wainganga",
      "B) Cauvery : Bhavani",
      "C) Narmada : Amaravati",
      "D) Krishna : Bhima"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "In which one of the following countries, the Mediterranean type of Biome is found?",
    "options": [
      "A) Chile",
      "B) Kenya",
      "C) Argentina",
      "D) Bolivia"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Arrange the following states in order of their decreasing population size as per the census 2011: 1. West Bengal 2. Bihar 3. Maharashtra 4. Andhra Pradesh",
    "options": [
      "A) 2-3-1-4",
      "B) 3-2-1-4",
      "C) 1-4-3-2",
      "D) 3-1-4-2"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Match List I (River) with List II (Mouth of the river): A. Danube B. Rhine C. Rhone D. Loire AND 1. North sea 2. Black sea 3. Bay of Biscay 4. Mediterranean sea",
    "options": [
      "A) A-2, B-1, C-4, D-3",
      "B) A-3, B-4, C-1, D-2",
      "C) A-2, B-4, C-1, D-3",
      "D) A-3, B-1, C-4, D-2"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Match List I (Process) with List II (Type of change): A. Heating Camphor B. Cooling of water vapour up to room temperature C. Cooking an egg D. Formation of water vapour at room temperature AND 1. Chemical 2. Evaporation 3. Condensation 4. Sublimation",
    "options": [
      "A) A-4, B-3, C-1, D-2",
      "B) A-4, B-1, C-3, D-2",
      "C) A-2, B-1, C-3, D-4",
      "D) A-2, B-3, C-1, D-4"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "Identify the element having zero valency",
    "options": [
      "A) Sulphur",
      "B) Phosphorous",
      "C) Lead",
      "D) Radon"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "There are six electrons, six protons and six neutrons in an atom of an element. What is the atomic number of the element?",
    "options": [
      "A) 6",
      "B) 12",
      "C) 18",
      "D) 24"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following has different number of molecules? (All are kept at normal temperature and pressure)",
    "options": [
      "A) 3 gram of Hydrogen",
      "B) 48 gram of Oxygen",
      "C) 42 gram of Nitrogen",
      "D) 2 gram of Carbon"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "Combination of one volume of nitrogen with three volumes of hydrogen produces",
    "options": [
      "A) one volume of ammonia",
      "B) two volumes of ammonia",
      "C) three volumes of ammonia",
      "D) one and a half volumes of ammonia"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "Consider the following statements about cactus: 1. The leaves are reduced to spines. 2. The stem does the photosynthesis. Which of the statements given above is/are correct?",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "NDA II 2016"
  },
  {
    "q": "In which one of the following, methanogens, i.e., methane producing bacteria are not present?",
    "options": [
      "A) Rumen of cattle",
      "B) Aerobic environment",
      "C) Anaerobic sludge",
      "D) Excreta of cattle"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "NDA II 2016"
  },
  {
    "q": "Malarial parasite is a",
    "options": [
      "A) bacteria",
      "B) protozoa",
      "C) virus",
      "D) fungus"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "NDA II 2016"
  },
  {
    "q": "With reference to biodiversity, which of the following statements is/are correct? 1. Species richness and high degree of endemism are important criteria for identifying biodiversity hot spots. 2. Species diversity is highest in the tropics and decreases down the poles. 3. Biodiversity conservation may be in situ as well as ex situ.",
    "options": [
      "A) 1 only",
      "B) 2 and 3 only",
      "C) 1, 2 and 3",
      "D) 1 and 3 only"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "NDA II 2016"
  },
  {
    "q": "It is difficult to kill viruses because they",
    "options": [
      "A) consist of tough protein coat",
      "B) are very small in size",
      "C) lack cellular structure",
      "D) spend a lot of time inside the host's cells"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "NDA II 2016"
  },
  {
    "q": "When a ray of light enters a glass slab, then",
    "options": [
      "A) only the frequency changes",
      "B) frequency and velocity change",
      "C) frequency does not change",
      "D) frequency and wavelength change"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "A ball is thrown vertically upward from the ground with a speed of 25.2 m/s. The ball will reach the highest point of its journey in",
    "options": [
      "A) 5.14 s",
      "B) 3.57 s",
      "C) 2.57 s",
      "D) 1.29 s"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "One kilowatt hour is equal to",
    "options": [
      "A) 36 x 10^3 joule",
      "B) 36 x 10^5 joule",
      "C) 10^3 joule",
      "D) 10^5 joule"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "When sound waves are propagated through a medium, the physical quantity/quantities transmitted is/are",
    "options": [
      "A) matter only",
      "B) energy only",
      "C) energy and matter only",
      "D) energy, momentum and matter"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Pressure is a scalar quantity because",
    "options": [
      "A) it is the ratio of force to area and both force and area are vectors",
      "B) it is the ratio of magnitude of force to area",
      "C) it is the ratio of component of force (normal to area) to area",
      "D) none of the above"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "A person is unable to read a newspaper without his glasses. He is most probably suffering from",
    "options": [
      "A) myopia",
      "B) presbyopia",
      "C) astigmatism",
      "D) hypermetropia"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "The free fall acceleration g increases as one proceeds, at sea level, from the equator toward either pole. The reason is",
    "options": [
      "A) Earth is a sphere with same density everywhere",
      "B) Earth is a sphere with different density at the polar regions than in the equatorial regions",
      "C) Earth is approximately an ellipsoid having its equatorial radius greater than its polar radius by 21 km",
      "D) Earth is approximately an ellipsoid having its equatorial radius smaller than its polar radius by 21 km"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following statements is correct?",
    "options": [
      "A) The measurement of mass taken by a spring weighing balance is correct at the place where the spring balance is calibrated for",
      "B) The measurement of mass taken by a spring weighing balance is correct at all places",
      "C) The measurement of mass taken by a spring weighing balance is correct at the places where the acceleration due to gravity is same with the place where the spring balance is calibrated for",
      "D) A spring balance cannot be used to measure mass at any place"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following is not a contact force?",
    "options": [
      "A) Push force",
      "B) Gravitational force",
      "C) Frictional force",
      "D) Strain force"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "When a force of 1 newton acts on a mass of 1 kg which is able to move freely, the object moves in the direction of force with a/an",
    "options": [
      "A) speed of 1 km/s",
      "B) acceleration of 1 m/s²",
      "C) speed of 1 m/s",
      "D) acceleration of 1 km/s²"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following items is used in the household wirings to prevent accidental fire in case of short circuit?",
    "options": [
      "A) Insulated wire",
      "B) Plastic switches",
      "C) Non-metallic coatings on conducting wires",
      "D) Electric fuse"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following are the features of the ideology of utilitarianism? 1. Utilitarians believed that all value derives from land 2. The most celebrated spokesmen of utilitarianism were Jeremy Bentham and John Stuart Mill 3. Utilitarians were advocates of the idea that India could be ruled through indigenous laws and customs 4. Utilitarians were advocates of the idea of the 'greatest good for the greatest number of people'",
    "options": [
      "A) 1 and 4 only",
      "B) 2 and 4 only",
      "C) 1, 2 and 4",
      "D) 2 and 3"
    ],
    "correct": 1,
    "topic": "History",
    "year": "NDA II 2016"
  },
  {
    "q": "Who among the following invented the powerloom that revolutionized the cotton textile industry?",
    "options": [
      "A) Edmund Cartwright",
      "B) Samuel Crompton",
      "C) Richard Arkwright",
      "D) James Hargreaves"
    ],
    "correct": 0,
    "topic": "History",
    "year": "NDA II 2016"
  },
  {
    "q": "Subsidiary Alliance was a system devised by",
    "options": [
      "A) Lord Wellesley",
      "B) Lord Dalhousie",
      "C) Lord Canning",
      "D) Lord Ripon"
    ],
    "correct": 0,
    "topic": "History",
    "year": "NDA II 2016"
  },
  {
    "q": "Consider the following statements: 1. Periplus is a Greek word meaning sailing around. 2. Erythraean was the Greek name for the Mediterranean Sea. Which of the statements given above is/are correct?",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 0,
    "topic": "History",
    "year": "NDA II 2016"
  },
  {
    "q": "Who among the following was defeated by Saina Nehwal to win the women's title of the Australian Open Super Series Badminton Tournament, 2016?",
    "options": [
      "A) Sun Yu",
      "B) Carolina Marin",
      "C) Wang Yihan",
      "D) Sung Ji Hyun"
    ],
    "correct": 0,
    "topic": "Sports",
    "year": "NDA II 2016"
  },
  {
    "q": "Consider the following statements: He was an Indian journalist, editor and author. He was associated with the Statesman, the Guardian, the Times of India etc. He received the Ramnath Goenka Lifetime Achievement Award in 2013. He died in June 2016. The person referred to above is",
    "options": [
      "A) BK Karanjia",
      "B) KM Mathew",
      "C) Inder Malhotra",
      "D) Nanasaheb Parulekar"
    ],
    "correct": 2,
    "topic": "Current Affairs",
    "year": "NDA II 2016"
  },
  {
    "q": "Achyut Lahkar, who died recently, was a",
    "options": [
      "A) sports administrator",
      "B) wildlife photographer",
      "C) mobile theatre personality",
      "D) bureaucrat"
    ],
    "correct": 2,
    "topic": "Current Affairs",
    "year": "NDA II 2016"
  },
  {
    "q": "Recently Microsoft announced its 26.2 billion dollar acquisition of which one of the following professional networking sites?",
    "options": [
      "A) PartnerUp",
      "B) PerfectBusiness",
      "C) StartupNation",
      "D) LinkedIn"
    ],
    "correct": 3,
    "topic": "Current Affairs",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following statements concerning Mediterranean climatic region are correct? 1. It is found in the latitude range 30° to 45° northern and southern hemisphere 2. Mediterranean climate experiences extreme temperature conditions 3. In Mediterranean climate, rainfall occurs mainly during summer season 4. In Mediterranean climate, rainfall is mainly due to Westerlies",
    "options": [
      "A) 1, 2 and 4",
      "B) 1 and 4 only",
      "C) 1, 2 and 3",
      "D) 3 and 4"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Arrange the following states in decreasing order of their total area under forest cover: 1. Jharkhand 2. Chhattisgarh 3. Arunachal Pradesh 4. Madhya Pradesh",
    "options": [
      "A) 4-3-2-1",
      "B) 4-2-3-1",
      "C) 3-4-1-2",
      "D) 2-1-3-4"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following statements concerning Scheduled Castes (SC) population in India are correct? 1. The highest percentage of SC population out of the total population of the state is found in Punjab 2. Bihar is the second largest state in respect of total SC population in India 3. Uttar Pradesh has the highest number of SC population in India 4. Among the Indian states, the lowest percentage of SC population out of the total population of the state is found in Goa",
    "options": [
      "A) 1, 2 and 3",
      "B) 1 and 3 only",
      "C) 2 and 4 only",
      "D) 1, 2 and 4"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Match List I (Element) with List II (Highest Valency): A. Sulfur B. Phosphorous C. Lead D. Silver AND 1. Five 2. Six 3. Two 4. Four",
    "options": [
      "A) A-2, B-4, C-1, D-3",
      "B) A-2, B-1, C-4, D-3",
      "C) A-3, B-1, C-4, D-2",
      "D) A-3, B-4, C-1, D-2"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following species is not capable of showing disproportionation reaction?",
    "options": [
      "A) ClO⁻",
      "B) ClO2⁻",
      "C) ClO3⁻",
      "D) ClO4⁻"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following statements is correct?",
    "options": [
      "A) Covalent bonds are directional",
      "B) Ionic bonds are directional",
      "C) Both covalent and ionic bonds are directional",
      "D) Both covalent and ionic bonds are non-directional"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "When one strikes a safety match, the first step is",
    "options": [
      "A) burning of sulfur",
      "B) decomposition of potassium chlorate into potassium chloride and oxygen",
      "C) conversion of a small amount of red phosphorus into white phosphorus",
      "D) burning of glue and starch"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "The LPG cooking gas contains propane and butane as the constituents. A sulfur containing compound is added to the LPG, because",
    "options": [
      "A) it lowers the cost of production",
      "B) it enhances the efficiency of LPG",
      "C) it facilitates easy detection of leakage of the gas",
      "D) it assists in liquefying hydrocarbons"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "The genetic material of bacteria is found in",
    "options": [
      "A) nucleus",
      "B) cytoplasm",
      "C) cell membrane",
      "D) ribosome"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "NDA II 2016"
  },
  {
    "q": "A horse and a donkey can breed to produce mule which is an infertile animal. The infertility is because horse and donkey belong to different",
    "options": [
      "A) class",
      "B) order",
      "C) species",
      "D) genus"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "NDA II 2016"
  },
  {
    "q": "A plant having yellow leaves with dead spots has the deficiency of",
    "options": [
      "A) Potassium",
      "B) Magnesium",
      "C) Nitrate",
      "D) Phosphate"
    ],
    "correct": 0,
    "topic": "Biology",
    "year": "NDA II 2016"
  },
  {
    "q": "Fluoride toothpaste is sometimes recommended because fluoride",
    "options": [
      "A) prevents plaque formation",
      "B) hardens the enamel of the tooth",
      "C) kills pathogenic bacteria",
      "D) prevents tooth ache"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "NDA II 2016"
  },
  {
    "q": "Along a streamline flow of fluid",
    "options": [
      "A) the velocity of all fluid particles at a given instant is constant",
      "B) the speed of a fluid particle remains constant",
      "C) the velocity of all fluid particles crossing a given position is constant",
      "D) the velocity of a fluid particle remains constant"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "How is the kinetic energy of a moving object affected if the net work done on it is positive?",
    "options": [
      "A) Decreases",
      "B) Increases",
      "C) Remains constant",
      "D) Becomes zero"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "A particle is executing simple harmonic motion. Which one of the following statements about the acceleration of the oscillating particle is true?",
    "options": [
      "A) It is always in the opposite direction to velocity",
      "B) It is proportional to the frequency of oscillation",
      "C) It is minimum when the speed is maximum",
      "D) It decreases as the potential energy increases"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following four particles, whose displacement x and acceleration a_x are related as follows, is executing simple harmonic motion?",
    "options": [
      "A) a_x = +3x",
      "B) a_x = +3x^2",
      "C) a_x = -3x^2",
      "D) a_x = -3x"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "If we plot a graph between volume V and inverse of pressure P (i.e., 1/P) for an ideal gas at constant temperature T, the curve so obtained is",
    "options": [
      "A) straight line",
      "B) circle",
      "C) parabola",
      "D) hyperbola"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following statements is correct?",
    "options": [
      "A) The speed of sound waves in a medium depends upon the elastic property of the medium but not on inertia property",
      "B) The speed of sound waves in a medium depends upon the inertia property of the medium but not on elastic property",
      "C) The speed of sound waves in a medium depends neither on its elastic property nor on its inertia property",
      "D) The speed of sound waves in a medium depends both on elastic and inertia properties of the medium"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following statements is not correct?",
    "options": [
      "A) Pitch of a sound is its characteristic by which we can generally differentiate between a male voice and a female voice",
      "B) The loudness of sound is related to its frequency",
      "C) A musical sound has certain well defined frequencies which are generally harmonics of a fundamental frequency",
      "D) The timbre of a particular musical sound is related to the waveform of the sound wave"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "A particle executes linear simple harmonic motion with amplitude of 2 cm. When the particle is at 1 cm from the mean position, the magnitudes of the velocity and the acceleration are equal. Then its time period (in seconds) is",
    "options": [
      "A) 2pi / sqrt(3)",
      "B) sqrt(3) / 2pi",
      "C) sqrt(3) / pi",
      "D) 1 / (2pi * sqrt(3))"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following statements is not correct?",
    "options": [
      "A) The longest wavelength of light visible to human eye is about 700 nm",
      "B) The shortest wavelength of light visible to human eye is about 400 nm",
      "C) The wavelength of gamma rays is longer than that of X-rays",
      "D) The ability of a telescope to form separable images of close objects is called its resolving power"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "If the image of an object, formed by a concave mirror is virtual, erect and magnified, then the object is placed",
    "options": [
      "A) at the principal focus",
      "B) at the centre of curvature",
      "C) beyond the centre of curvature",
      "D) between the pole of the mirror and the principal focus"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "When three resistors, each having resistance r, are connected in parallel, their resultant resistance is x. If these three resistances are connected in series, the total resistance will be",
    "options": [
      "A) 3x",
      "B) 3rx",
      "C) 9x",
      "D) 3/x"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following was/were the feature(s) of Lenin's New Economic Policy (NEP) for the Soviet Union ? 1. Private retail trading was strictly forbidden 2. Private enterprise was strictly forbidden 3. Peasants were not allowed to sell their surplus 4. To secure liquid capital, concessions were allowed to foreign capitalists...",
    "options": [
      "A) 1 only",
      "B) 2 and 3",
      "C) 1, 2 and 4",
      "D) 4 only"
    ],
    "correct": 3,
    "topic": "World History",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following was/were the reasons for the defeat of British during the American War of Independence? 1. The remoteness of the American Continent and the lack of good roads 2. The British authorities failed to rally the loyalist Americans 3. The Americans benefited from the extraordinary military leadership of George Washington 4. The Americans had access to superior arms and ammunition",
    "options": [
      "A) 1, 2 and 4",
      "B) 3 only",
      "C) 2 and 3 only",
      "D) 1, 2 and 3"
    ],
    "correct": 3,
    "topic": "World History",
    "year": "NDA II 2016"
  },
  {
    "q": "The industrial revolution in England had a profound impact on the lives of people. Which of the following statements are correct about that? 1. Women were the main workers in the silk, lace-making and knitting industries 2. Factory managers were well aware of the health risks of industrial work on children 3. Children were often employed in textile factories 4. The novel 'Hard Times' by Charles Dickens was a severe critique of the horrors of industrialization",
    "options": [
      "A) 1 and 3 only",
      "B) 1 and 2",
      "C) 1, 3 and 4",
      "D) 3 and 4 only"
    ],
    "correct": 2,
    "topic": "World History",
    "year": "NDA II 2016"
  },
  {
    "q": "Consider the following statements: 1. British colonialism continued to grow steadily in the 18th and 19th centuries 2. Raw cotton for the textile industry in Britain during the industrial revolution needed to be imported. Which of the statements given above is/are correct?",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "World History",
    "year": "NDA II 2016"
  },
  {
    "q": "Who among the following was the author of Neel Darpan, published in 1860?",
    "options": [
      "A) Reverend James Long",
      "B) Michael Madhusudan Dutta",
      "C) Raja Ram Mohan Roy",
      "D) Dinabandhu Mitra"
    ],
    "correct": 3,
    "topic": "History",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following organizations was started by Jyotirao Phule in 1873 ?",
    "options": [
      "A) Prarthana Samaj",
      "B) Bahujan Samaj",
      "C) Justice Party",
      "D) Satyashodhak Samaj"
    ],
    "correct": 3,
    "topic": "History",
    "year": "NDA II 2016"
  },
  {
    "q": "Although used earlier by French and German writers, the term 'Industrial Revolution' in English was first popularized by",
    "options": [
      "A) Adam Smith",
      "B) Arnold Toynbee",
      "C) James Mill",
      "D) Bertrand Russell"
    ],
    "correct": 1,
    "topic": "World History",
    "year": "NDA II 2016"
  },
  {
    "q": "In the 19th century, the majority of the workers in Japan's modern industries were mainly",
    "options": [
      "A) Japanese men and children",
      "B) Japanese women and Chinese men",
      "C) women",
      "D) Japanese and Chinese men"
    ],
    "correct": 2,
    "topic": "World History",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following statements regarding recent developments in international affairs is/are correct? 1. NATO's defence ministers agree to boost support for Ukraine with a comprehensive package of assistance which will help it strengthen defence and to modernize its armed forces. 2. Israel announces plans for construction of dwelling units for Jewish settlers in a Palestinian neighbourhood of East Jerusalem.",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "Current Affairs",
    "year": "NDA II 2016"
  },
  {
    "q": "As per the RBI guidelines, which one of the following is the minimum tenure of Masala Bonds that an Indian company can issue offshore?",
    "options": [
      "A) Five years",
      "B) Four years",
      "C) Three years",
      "D) Two years"
    ],
    "correct": 2,
    "topic": "Economy",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following statements about Krishi Kalyan Cess (KKC) is/are correct? 1. KKC is calculated in the same way as Service Tax is calculated. 2. The current rate of KKC is 0.50%. 3. KKC is similar to the KKS (Krishi Kalyan Surcharge).",
    "options": [
      "A) 1, 2 and 3",
      "B) 1 and 2 only",
      "C) 2 and 3 only",
      "D) 1 only"
    ],
    "correct": 1,
    "topic": "Economy",
    "year": "NDA II 2016"
  },
  {
    "q": "Which country won the Thomas Cup Badminton Championship, 2016?",
    "options": [
      "A) Indonesia",
      "B) Denmark",
      "C) China",
      "D) Malaysia"
    ],
    "correct": 1,
    "topic": "Current Affairs",
    "year": "NDA II 2016"
  },
  {
    "q": "Match List I (Ultra mega power project at different stages of development) with List II (State): A. Sasan B. Mundra C. Tilaiya D. Krishnapattam AND 1. Gujarat 2. Madhya Pradesh 3. Andhra Pradesh 4. Jharkhand",
    "options": [
      "A) A-2, B-1, C-4, D-3",
      "B) A-3, B-4, C-1, D-2",
      "C) A-2, B-4, C-1, D-3",
      "D) A-3, B-1, C-4, D-2"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "The world's largest biomass cookstove system for cooking in community kitchen has been installed at",
    "options": [
      "A) Tirupati",
      "B) Amritsar",
      "C) Shirdi",
      "D) Udupi"
    ],
    "correct": 2,
    "topic": "Current Affairs",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following sectors is the largest contributor to carbon dioxide emissions from fuel consumption in India?",
    "options": [
      "A) Electricity and heat production",
      "B) Transport",
      "C) Manufacturing industries and constructions",
      "D) Others"
    ],
    "correct": 0,
    "topic": "Environment",
    "year": "NDA II 2016"
  },
  {
    "q": "As per census 2011, which one of the following states has the highest number of inhabitated villages?",
    "options": [
      "A) Uttar Pradesh",
      "B) Odisha",
      "C) Rajasthan",
      "D) Maharashtra"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "The property of electric current which is applicable in the fuse wire is",
    "options": [
      "A) chemical effect of current",
      "B) magnetic effect of current",
      "C) heating effect of current",
      "D) optical property of current"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following statements is not correct?",
    "options": [
      "A) The SI unit of charge is ampere-second",
      "B) Debye is the unit of dipole moment",
      "C) Resistivity of a wire of length l and area of cross-section a depends upon both l and a",
      "D) The kinetic energy of an electron of mass m kg and charge e coulomb, when accelerated through a potential difference of V volt, is eV joule"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "Two balls, A and B, are thrown simultaneously, A vertically upward with a speed of 20 m/s from the ground and B vertically downward from a height of 40 m with the same speed and along the same line of motion. At what points do the two balls collide by taking acceleration due to gravity as 9.8 m/s^2?",
    "options": [
      "A) The balls will collide after 3s at a height of 30.2 m from the ground",
      "B) The balls will collide after 2s at a height of 20.1 m from the ground",
      "C) The balls will collide after 1s at a height of 15.1 m from the ground",
      "D) The balls will collide after 5s at a height of 20 m from the ground"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "NDA II 2016"
  },
  {
    "q": "The setting time of cement is lowered by adding",
    "options": [
      "A) oxides of aluminium",
      "B) gypsum",
      "C) oxides of magnesium",
      "D) silica"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "Emulsion is known as a",
    "options": [
      "A) colloidal solution of substances having different physical states",
      "B) true solution",
      "C) distillation mixture for making alcohols",
      "D) colloidal solution of two liquids"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "If one mixes up ashes with animal fat, the substance received in the crude form is called",
    "options": [
      "A) Pheromone",
      "B) Soap",
      "C) Cement",
      "D) Concrete"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following statements with regard to coverage rate of Aadhar cards during 2015 is/are correct? 1. The coverage rate of Aadhar cards in western India is quite high and it is above 90 per cent in Gujarat 2. The coverage rate of Aadhar cards is the highest in southern India and it is almost 100 per cent in the states of Telangana and Andhra Pradesh 3. The penetration of Aadhar cards has been very low in north-eastern part of India and it is the lowest in Assam and Meghalaya",
    "options": [
      "A) 2 only",
      "B) 1 and 3 only",
      "C) 2 and 3 only",
      "D) 1, 2 and 3"
    ],
    "correct": 3,
    "topic": "Current Affairs",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following is the correct descending order of countries in terms of per capita availability of arable land?",
    "options": [
      "A) India - China - Brazil",
      "B) China - Brazil - India",
      "C) Brazil - China - India",
      "D) Brazil - India - China"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Match List I (Geomorphic Agent) with List II (Feature): A. Ground water B. Running water C. Glacier D. Wind AND 1. Plunge pool 2. Horns 3. Playas 4. Lapies",
    "options": [
      "A) A-4, B-1, C-2, D-3",
      "B) A-3, B-2, C-1, D-4",
      "C) A-3, B-1, C-2, D-4",
      "D) A-4, B-2, C-1, D-3"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following statements concerning temperature is/are correct? 1. In winter season isotherms in Northern Hemisphere are more or less circular on continents 2. Isotherms are parallel to latitude in Southern Hemisphere in oceans 3. Minimum temperature during winter is recorded in Northern Canada",
    "options": [
      "A) 1 and 2 only",
      "B) 1 and 3 only",
      "C) 1, 2 and 3",
      "D) 2 only"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following statement(s) concerning natural regions of the world is/are correct? 1. Equatorial climatic regions have less urbanization 2. Mediterranean climatic regions have high level of urbanization 3. Equatorial climatic regions have high concentration of human population 4. Mediterranean climatic regions practice plantation farming",
    "options": [
      "A) 1 and 2 only",
      "B) 1, 2 and 3",
      "C) 2 and 4",
      "D) 1 only"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following gases gives acidic solution on dissolving in water?",
    "options": [
      "A) Hydrogen",
      "B) Carbondioxide",
      "C) Nitrogen",
      "D) Oxygen"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "How many moles of hydrogen atom are present in one mole of Aluminium hydroxide?",
    "options": [
      "A) One mole",
      "B) Two moles",
      "C) Three moles",
      "D) Four moles"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "The United Nations proclaimed 21 June as",
    "options": [
      "A) International Mother Language Day",
      "B) International Widows' Day",
      "C) International Day of Yoga",
      "D) International Day against Drug Abuse and Illicit Trafficking"
    ],
    "correct": 2,
    "topic": "Current Affairs",
    "year": "NDA II 2016"
  },
  {
    "q": "Who are Bhawana Kanth, Avani Chaturvedi and Mohana Singh?",
    "options": [
      "A) Sprinters",
      "B) Rock climbers",
      "C) Fighter pilots",
      "D) Mountaineers"
    ],
    "correct": 2,
    "topic": "Current Affairs",
    "year": "NDA II 2016"
  },
  {
    "q": "Consider the following statements about the Constitution of India: 1. A Member of Parliament enjoys freedom of speech in the Parliament as a Parliamentary Privilege protected by the Constitution of India. 2. The Constitution has vested the power to amend the Constitution in the Parliament. Which of the statements given above is/are correct?",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "Indian Polity",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following statements about the Union Executive in India is correct?",
    "options": [
      "A) According to the Constitution of India, the total number of members of the Council of Ministers cannot exceed 20% of the total number of Members of the House of the People",
      "B) The rank of the different Ministers is determined by the President",
      "C) The Ministers are appointed by the President on the advice of the Prime Minister",
      "D) Only a member of either House of Parliament can be appointed as a Minister"
    ],
    "correct": 2,
    "topic": "Indian Polity",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following statements about Money Bill is correct?",
    "options": [
      "A) A Bill shall be deemed to be a Money Bill only if it provides for imposition of fines or penalties",
      "B) A Money Bill shall be introduced in the Rajya Sabha",
      "C) The Rajya Sabha can reject the Money Bill",
      "D) The Speaker of the Lok Sabha finally decides if it is a Money Bill, should any dispute about it arise"
    ],
    "correct": 3,
    "topic": "Indian Polity",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following powers of the Prime Minister of India is codified in the Constitution of India itself ?",
    "options": [
      "A) The power of advising the President as regards the appointment of other Ministers",
      "B) The power to allocate business amongst the Ministers",
      "C) The power to summon the meeting of the Cabinet",
      "D) The power to transfer a Minister from one Department to another"
    ],
    "correct": 0,
    "topic": "Indian Polity",
    "year": "NDA II 2016"
  },
  {
    "q": "The cylindrical stone seals were used in which civilization ?",
    "options": [
      "A) Harappan",
      "B) Egyptian",
      "C) Roman",
      "D) Mesopotamian"
    ],
    "correct": 3,
    "topic": "History",
    "year": "NDA II 2016"
  },
  {
    "q": "Which of the following statements with regards to the Civil Disobedience movement is/are correct? 1. The movement received massive response from business groups and peasantry 2. The movement coincided with large scale labour upsurge in Maharashtra 3. The movement was marked by the mass participation of lawyers and students",
    "options": [
      "A) 1 only",
      "B) 1 and 2 only",
      "C) 2 and 3 only",
      "D) 1, 2 and 3"
    ],
    "correct": 3,
    "topic": "History",
    "year": "NDA II 2016"
  },
 
];

// ── QUESTION BANK 15 ────────────────────────────────────────────────────────
const QUESTION_BANK_15 = [
  {
    "q": "The early monsoon have brought respite to the people (Find Synonym)",
    "options": [
      "A) despite",
      "B) inspite of",
      "C) interval of relief",
      "D) rest"
    ],
    "correct": 2,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Furtive glances were exchanged between the lovers at the feast. (Find Synonym)",
    "options": [
      "A) unknown",
      "B) secret",
      "C) unsuspecting",
      "D) clandestine"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "The resignation of the Chief minister is intriguing. (Find Synonym)",
    "options": [
      "A) curious",
      "B) interesting",
      "C) secret",
      "D) diplomatic"
    ],
    "correct": 0,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "She purchased gimcrack ornaments from the market. (Find Synonym)",
    "options": [
      "A) expensive",
      "B) worthless",
      "C) rare",
      "D) smuggled"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Mohinder amaranth had penchant for hook shoots. (Find Synonym)",
    "options": [
      "A) art",
      "B) inclination",
      "C) strength",
      "D) desire"
    ],
    "correct": 1,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "The flat has been refurbished recently. (Find Synonym)",
    "options": [
      "A) white-washed",
      "B) painted",
      "C) renovated",
      "D) repaired"
    ],
    "correct": 2,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "She is very discreet. (Find Synonym)",
    "options": [
      "A) mannered",
      "B) mild",
      "C) proud",
      "D) prudent"
    ],
    "correct": 3,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "The five experiments gave disparate results. (Find Synonym)",
    "options": [
      "A) similar",
      "B) encouraging",
      "C) strange",
      "D) different"
    ],
    "correct": 3,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Our fates seemed intertwined. (Find Synonym)",
    "options": [
      "A) complicated",
      "B) destined",
      "C) complex",
      "D) linked"
    ],
    "correct": 3,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "Some satirists are known for their trenchant style. (Find Synonym)",
    "options": [
      "A) sharp",
      "B) critical",
      "C) aggressive",
      "D) incisive"
    ],
    "correct": 3,
    "topic": "English - Synonyms",
    "year": "Mock Test"
  },
  {
    "q": "How dare you desecrate an idol of this temple (Find Antonym)",
    "options": [
      "A) defile",
      "B) pollute",
      "C) deify",
      "D) impious"
    ],
    "correct": 2,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "you are advised to show clemency to the defeated enemy. (Find Antonym)",
    "options": [
      "A) callousness",
      "B) mercy",
      "C) leniency",
      "D) kindness"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "A character without a blemish is a virtue of a leader. (Find Antonym)",
    "options": [
      "A) stigma",
      "B) adornment",
      "C) strength",
      "D) blot"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "At his success in the examination he felt elated (Find Antonym)",
    "options": [
      "A) exultant",
      "B) dejected",
      "C) resting",
      "D) jubilant"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "The prime minister's radio broadcast galvanized the people's spirit. (Find Antonym)",
    "options": [
      "A) frightened",
      "B) pacified",
      "C) dampened",
      "D) distracted"
    ],
    "correct": 2,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "I am rather precarious position in my place of work. (Find Antonym)",
    "options": [
      "A) comfortable",
      "B) senior",
      "C) privileged",
      "D) secure"
    ],
    "correct": 3,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "The young business executive was very perspicacious. (Find Antonym)",
    "options": [
      "A) banal",
      "B) clever",
      "C) humble",
      "D) unreliable"
    ],
    "correct": 3,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "In facing adverse situations, he was vey stoical. (Find Antonym)",
    "options": [
      "A) tactless",
      "B) flinching",
      "C) awkward",
      "D) assured"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "The politician was flummoxed by the questions put to him (Find Antonym)",
    "options": [
      "A) comfortable",
      "B) annoyed",
      "C) delighted",
      "D) disconcerted"
    ],
    "correct": 0,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "They approached the stranger warily. (Find Antonym)",
    "options": [
      "A) humility",
      "B) selflessness",
      "C) modesty",
      "D) dignity"
    ],
    "correct": 1,
    "topic": "English - Antonyms",
    "year": "Mock Test"
  },
  {
    "q": "In the passage it is said that democracy",
    "options": [
      "A) should aim at the intellectual growth of all people.",
      "B) should strengthen religion.",
      "C) should work for spiritual development of every human being.",
      "D) both a and c"
    ],
    "correct": 3,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following is correct?",
    "options": [
      "A) A good religion supports wars if necessary",
      "B) A good religion grants a number of privileges to people.",
      "C) A good religion divides man from man",
      "D) A good religion supports democratic system."
    ],
    "correct": 3,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "The writer of the passage stresses the importance of",
    "options": [
      "A) religion.",
      "B) science.",
      "C) science and democracy.",
      "D) democracy."
    ],
    "correct": 2,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "The writer says that",
    "options": [
      "A) educated people are likely to accept faith not supported by reason",
      "B) people should have unquestionable faith in religion.",
      "C) Faith and reason are two separate entities.",
      "D) Faith without rational evidence may not be acceptable to the educated people"
    ],
    "correct": 3,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "What according to the writer is the role of religion in the present age?",
    "options": [
      "A) To promote rational thinking",
      "B) To inculcate scientific spirit in man.",
      "C) To strengthen faith in democracy.",
      "D) To develop faith in God"
    ],
    "correct": 2,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "Unless consumption is reduced the oil reserve will run out by the middle of",
    "options": [
      "A) 20th century.",
      "B) 21st century.",
      "C) 23rd century.",
      "D) 24th century."
    ],
    "correct": 1,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "Hatfield's comment on oil reserve is",
    "options": [
      "A) not to be taken seriously.",
      "B) to be taken seriously.",
      "C) to be made public in oil using countries.",
      "D) to be circulated in all oil producing countries."
    ],
    "correct": 1,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "To deal With economic consequences",
    "options": [
      "A) there should be a cut in the use of oil.",
      "B) serious planning is needed.",
      "C) oil exploration should be geared up.",
      "D) manufacture of vehicles should be controlled."
    ],
    "correct": 1,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "According to Industry and energy experts there Is",
    "options": [
      "A) short supply of oil.",
      "B) adequate supply of oil.",
      "C) plenty of oil.",
      "D) increase in oil use."
    ],
    "correct": 2,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "The current consumption of oil is _____ million barrels.",
    "options": [
      "A) forty nine",
      "B) fifty nine",
      "C) sixty nine",
      "D) seventy nine"
    ],
    "correct": 2,
    "topic": "English - Comprehension",
    "year": "Mock Test"
  },
  {
    "q": "She found a few good cards in a shop and she bought ________ cards last night.",
    "options": [
      "A) those",
      "B) that",
      "C) them",
      "D) this"
    ],
    "correct": 0,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Ten miles ________ a long way to walk.",
    "options": [
      "A) are",
      "B) is",
      "C) are being",
      "D) are not"
    ],
    "correct": 1,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "The mechanic ________ the vehicle since this morning.",
    "options": [
      "A) repaired",
      "B) repairing",
      "C) has been repairing",
      "D) will be repairing"
    ],
    "correct": 2,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "I complimented him ________ his success in the examination.",
    "options": [
      "A) at",
      "B) on",
      "C) about",
      "D) for"
    ],
    "correct": 1,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Security arrangements have been tightened up in all ________ areas.",
    "options": [
      "A) sensible",
      "B) sensual",
      "C) sensitive",
      "D) sensational"
    ],
    "correct": 2,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "A tall order:",
    "options": [
      "A) A task difficult to perform",
      "B) A bid problem",
      "C) A royal summon",
      "D) A big demand"
    ],
    "correct": 0,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
  {
    "q": "All and sundry:",
    "options": [
      "A) Greater share",
      "B) All of a sudden",
      "C) Completion of work",
      "D) Everyone without distinction"
    ],
    "correct": 3,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
  {
    "q": "To play fast and loose:",
    "options": [
      "A) To beguile others",
      "B) To be winning sometimes and losing at other times",
      "C) To play with someone's feeling",
      "D) To play tricks"
    ],
    "correct": 3,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
  {
    "q": "To set the people by ears:",
    "options": [
      "A) To box the people",
      "B) To insult and disgrace the people",
      "C) To punish heavily",
      "D) To excite people to a quarrel"
    ],
    "correct": 3,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
  {
    "q": "To give chapter and verse for a thing:",
    "options": [
      "A) To produce the proof of something",
      "B) To eulogize the qualities of a thing",
      "C) To make publicity of a thing",
      "D) To attach artificial value to a thing"
    ],
    "correct": 0,
    "topic": "English - Idioms",
    "year": "Mock Test"
  },
  {
    "q": "S1: So, we went on in the quiet and the twilight deepened into night. S6: Then, as the darkness grew deeper, she put her arms round my neck and closing her eyes rightly pressed her face against my shoulder. P: My breathing became suddenly difficult. Q: I concentrated on my food and I was convinced I had to eat. R: The clear blue of the distance faded and one star after another came out. S: Neena's fears and her fatigue grew upon her. I took her in my arms and talked to her and caressed her.",
    "options": [
      "A) PRSQ",
      "B) QPRS",
      "C) QSRP",
      "D) SPRQ"
    ],
    "correct": 1,
    "topic": "English - Jumbled Sentences",
    "year": "Mock Test"
  },
  {
    "q": "S1: Kennedy kicked moodily at the leg of the chair which he was holding. S6: It was a depressing beginning. P: Now, his chief desire seemed to be to score off the human race in general, his best friend included. Q: If he had asked Fenn to help him in a tight place, then he knew he could have relied on him. R: Last term he and Fenn had been as close friends as you could wish to see. S: The feeling that his whole world had fallen about his ears was increasing with every hour he spend at Kay's.",
    "options": [
      "A) PRSQ",
      "B) RSPQ",
      "C) SRQP",
      "D) RQPS"
    ],
    "correct": 3,
    "topic": "English - Jumbled Sentences",
    "year": "Mock Test"
  },
  {
    "q": "S1: I sat at the table and ate. S6: I was just the normal Ramaswamy, husband Madeleine. P: The ground grew dim and the trees black. Q: I stopped, however any exhibition of the extraordinary. R: It happened quite simply and naturally. S: I hardly realised it till it was all over.",
    "options": [
      "A) PRQS",
      "B) QSPR",
      "C) QPSR",
      "D) RSPQ"
    ],
    "correct": 3,
    "topic": "English - Jumbled Sentences",
    "year": "Mock Test"
  },
  {
    "q": "S1: Todd borrowed this dollar last year on the 8th of April. S6: And I said, 'certainly'. P: He needed a dollar to pay his taxi and I lent it to him. Q: He merely said, 'Let me have a dollar, will you'! R: It happened quite simply and naturally. S: I hardly realised it till it was all over.",
    "options": [
      "A) PRSQ",
      "B) RSPQ",
      "C) QRPS",
      "D) PQRS"
    ],
    "correct": 0,
    "topic": "English - Jumbled Sentences",
    "year": "Mock Test"
  },
  {
    "q": "S1: People have always been fascinated by dreams. S6: But a small number, perhaps less than 5% have them regularly. P: In fact, only recently have there been serious studies to find out how many of us actually have nightmares. Q: Now that is changing. R: But the study of nightmares has been curiously neglected. S: While results so far are inconclusive, it seems fair to say that at least half the population has occasional nightmares.",
    "options": [
      "A) PRSQ",
      "B) RSPQ",
      "C) SRQP",
      "D) RQPS"
    ],
    "correct": 1,
    "topic": "English - Jumbled Sentences",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: He ran so fast that",
    "options": [
      "A) he may win the race",
      "B) he won the gold medal",
      "C) he will win the gold medal",
      "D) he should win the gold medal"
    ],
    "correct": 1,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: The teacher asked the students to be quiet because",
    "options": [
      "A) she was making too much noise",
      "B) the class is making too much noise",
      "C) they were making too much noise",
      "D) he was making too much noise"
    ],
    "correct": 2,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: If I had a million dollars, I",
    "options": [
      "A) would travel the world",
      "B) will travel the world",
      "C) will have travelled the world",
      "D) would had travelled the world"
    ],
    "correct": 0,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: He is very popular",
    "options": [
      "A) because of he helps others",
      "B) because he helps others",
      "C) because when he helps others",
      "D) although he helps others"
    ],
    "correct": 1,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Complete the sentence: The baby started crying when",
    "options": [
      "A) he had heard a loud noise",
      "B) he heard a loud noise",
      "C) he has heard a loud noise",
      "D) he hear a loud noise"
    ],
    "correct": 1,
    "topic": "English - Fill in the blanks",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements:\n1. The fraction of a ball floating inside the liquid depends upon density of the liquid.\n2. The fraction of a ball floating inside the liquid depends upon mass of the ball.\n3. The fraction of a ball floating inside the liquid depends upon density of the ball.\nWhich of the statements given above are correct?",
    "options": [
      "A) 1 and 2 only",
      "B) 2 and 3 only",
      "C) 1 and 3 only",
      "D) 1, 2 and 3"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "When a ship floats on water",
    "options": [
      "A) it displaces no water",
      "B) the mass of water displaced is equal to the mass of the ship",
      "C) the mass of water displaced is lesser than the mass of the ship",
      "D) the mass of water displaced is greater than the mass of the ship"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following correctly represents the variation between linear momentum (P) and kinetic energy (E) of a body?",
    "options": [
      "A) Graph with E on Y and P on X showing a straight line passing through origin",
      "B) Graph with E on Y and P on X showing a parabola opening upwards E ∝ p²",
      "C) Graph with P on Y and E on X showing a straight line",
      "D) Graph with E on Y and P on X showing a curve flattening out"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "A long jumper runs before jumping because he",
    "options": [
      "A) maintains momentum conservation",
      "B) covers a greater distance",
      "C) gains energy by running",
      "D) gains momentum"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "A man is sitting on a rotating stool with his arms outstretched. If suddenly he folds his arms the angular velocity of the man would",
    "options": [
      "A) increase",
      "B) decrease",
      "C) become zero",
      "D) remain constant"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "A man is at rest in the middle of a horizontal plane of perfectly smooth surface of ice. He can move himself to the shore by making use of Newton's",
    "options": [
      "A) first law of motion",
      "B) second law of motion",
      "C) third law of motion",
      "D) first, second and third laws of motion"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "A body weighs 5 kg on equator. At the poles it is likely to weigh",
    "options": [
      "A) 5 kg",
      "B) less than 5 kg but not zero",
      "C) 0 kg",
      "D) more than 5 kg"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "If an object undergoes a uniform circular motion, then its",
    "options": [
      "A) acceleration remains uniform",
      "B) velocity changes",
      "C) speed changes",
      "D) velocity remains uniform"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Two equal amounts of water are mixed by gently pouring both into an insulated cup. One part is initially at 90°C and the other part is initially at Ti°C. If the final temperature of the mixture is 131°C, what is the value of T?",
    "options": [
      "A) 90°",
      "B) 68",
      "C) 20",
      "D) 0"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "The surface temperature of the Sun is nearly",
    "options": [
      "A) 2000 K",
      "B) 4000 K",
      "C) 6000 K",
      "D) 8000 K"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements for a simple harmonic motion:\n1. The magnitude of the velocity of the body is proportional to its displacement from the mean position.\n2. The magnitude of the acceleration of the body is proportional to its displacement from the mean position.\n3. The sum of the kinetic energy and potential energy of the body is always constant.\nWhich of the statements given above is/are correct?",
    "options": [
      "A) 1 and 3",
      "B) 2 and 3",
      "C) Only 3",
      "D) Only 2"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "A sonometer wire having a length of 50 cm is vibrating in the fundamental mode with a frequency of 100Hz. Which of the following is the type of propagating wave and its speed?",
    "options": [
      "A) Longitudinal, 50 m/s",
      "B) Transverse, 50 m/s",
      "C) Longitudinal, 100 m/s",
      "D) Transverse, 100 m/s"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "What is the essential difference between a terrestrial telescope and an astronomical telescope?",
    "options": [
      "A) One of the lenses in a terrestrial telescope is concave",
      "B) The final image formed in a terrestrial telescope is virtual",
      "C) A terrestrial telescope forms an erect image while an astronomical telescope forms an inverted image",
      "D) A terrestrial telescope forms an inverted image while an astronomical telescope forms an erect image"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "How far must a girl stand in front of a concave spherical mirror of radius 120 cm to see an erect image of her face four times its natural size?",
    "options": [
      "A) 40 cm from the mirror",
      "B) 45 cm from the mirror",
      "C) 50 cm from the mirror",
      "D) 55 cm from the mirror"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Light travels slower in glass than in air because",
    "options": [
      "A) refractive index of air is less than that of glass",
      "B) refractive index of air is greater than that of glass",
      "C) density of glass is greater than that of air",
      "D) density of glass is less than that of air"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "The mirror used for the head light of a car is",
    "options": [
      "A) spherical concave",
      "B) plane",
      "C) cylindrical",
      "D) parabolic concave"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "What is the number of neutral points for a bar magnet with its north pole pointing geographical north?",
    "options": [
      "A) Zero",
      "B) One",
      "C) Two",
      "D) Infinite"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "In our houses we get 220 VAC What does the value 220 V represent?",
    "options": [
      "A) Constant voltage",
      "B) Effective voltage",
      "C) Average voltage",
      "D) Peak voltage"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "The resistance of a Wire that must be placed parallel with a 12Ω resistance to obtain a combined resistance of 4Ω is",
    "options": [
      "A) 2Ω",
      "B) 4Ω",
      "C) 6Ω",
      "D) 8Ω"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following is the resistance that must be placed parallel with 12 ohm's resistance to obtain a combined resistance of 4 ohm's?",
    "options": [
      "A) 2 ohm's",
      "B) 4 ohm's",
      "C) 6 ohm's",
      "D) 8 ohm's"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "The material used for electric fuse is an alloy of tin and lead. This alloy should have",
    "options": [
      "A) high specific resistance and low melting point",
      "B) low specific resistance and high melting point",
      "C) low specific resistance and low melting point",
      "D) high specific resistance and high melting point"
    ],
    "correct": 0,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "For which among the following house appliances, magnet is an essential part?",
    "options": [
      "A) Calling bell",
      "B) Fan",
      "C) Washing machine",
      "D) All of the above"
    ],
    "correct": 3,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Which type of cell can be used if a device requires 75 A of current for 15 seconds?",
    "options": [
      "A) Simple voltaic cell",
      "B) Daniel cell",
      "C) Leclanche cell",
      "D) Lead-acid cell"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following is the range of frequency used in optical communication?",
    "options": [
      "A) 10^3 - 10^4 Hz",
      "B) 10^8 - 10^9 Hz",
      "C) 10^13 - 10^14 Hz",
      "D) 10^16 - 10^17 Hz"
    ],
    "correct": 2,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "An oxide of nitrogen has molecular weight 30. What is the number of electrons in one molecule of the compound?",
    "options": [
      "A) 14",
      "B) 15",
      "C) 22",
      "D) 23"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following elements shows variable equivalent mass?",
    "options": [
      "A) Zinc",
      "B) Silver",
      "C) Calcium",
      "D) Iron"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "The deficiency of which one of the following leads to dental caries?",
    "options": [
      "A) Iron",
      "B) Copper",
      "C) Fluorine",
      "D) Zinc"
    ],
    "correct": 2,
    "topic": "Chemistry / Biology",
    "year": "Mock Test"
  },
  {
    "q": "The number of protons in a negatively charged atom (anion) is",
    "options": [
      "A) more than the atomic number of the element",
      "B) less than the atomic number of the element",
      "C) more than the number of electrons in the atom",
      "D) less than the number of electrons in the atom"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "How many milligrams is 1 carat of diamond equal to?",
    "options": [
      "A) 100 mg",
      "B) 150 mg",
      "C) 200 mg",
      "D) 250 mg"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following statements about diamond are correct?\n1. It is used as a gem in jewellery because of its ability to reflect light.\n2. It is good conductor of electricity.\n3. It is used for cutting glass, marble stones and other hard materials.\n4. It is used for drilling of rocks.",
    "options": [
      "A) 1, 3 and 4",
      "B) 2, 3 and 4",
      "C) 1, 2 and 3",
      "D) 2 and 4"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following is the correct order in which the gases H2, Ne, O2 and N2 are evolved on fractional distillation of liquid air?",
    "options": [
      "A) H2, Ne, O2, N2",
      "B) H2, Ne, N2, O2",
      "C) N2, O2, Ne, H2",
      "D) O2, N2, H2, Ne"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following is the correct order of reactivity of the elements?",
    "options": [
      "A) Cu > Mg > Zn > Na",
      "B) Na > Zn > Mg > Cu",
      "C) Cu > Zn > Mg > Na",
      "D) Na > Mg > Zn > Cu"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "When aqueous solutions of two salts are mixed, the third salt formed may appear as a solid precipitate or a clear solution depending upon the solubility of its ions. It is observed that all salts of Na, K, NH4 are soluble. All nitrates and bicarbonates are also soluble. All halides (chlorides, bromides, iodides) are soluble except those of Ag, Hg (1) and Pb. All sulphates are soluble except those of Ag, Ca, Ba and Pb. Which one among the following combinations of solutions will produce a solid precipitate?",
    "options": [
      "A) Sodium sulphate and barium chloride",
      "B) Magnesium sulphate and barium bicarbonate",
      "C) Lithium iodide and barium chloride",
      "D) Ammonium sulphate and potassium bromide"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following is the main constituent of soda lime glass?",
    "options": [
      "A) Sodium oxide",
      "B) Calcium oxide",
      "C) Calcium carbonate",
      "D) Silica"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "What is the reason for white cement to be white?",
    "options": [
      "A) It does not contain carbon",
      "B) It does not contain silicon",
      "C) It does not contain iron",
      "D) It does not contain calcium"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "What is a mixture of potassium nitrate, powdered charcoal and sulphur called?",
    "options": [
      "A) Glass",
      "B) Cement",
      "C) Paint",
      "D) Gun power"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following is the main ingredient in cement?",
    "options": [
      "A) Gypsum",
      "B) Limestone",
      "C) Clay",
      "D) Ash"
    ],
    "correct": 1,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Two elements gallium and oxygen combine to form a compound Ga2O3. Which among the following is the valency of gallium?",
    "options": [
      "A) 1",
      "B) 2",
      "C) 3",
      "D) 4"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following is an electrochemical cell that cannot be charged?",
    "options": [
      "A) Electrolytic cell",
      "B) Storage cell",
      "C) Primary cell",
      "D) Fuel cell"
    ],
    "correct": 2,
    "topic": "Chemistry",
    "year": "Mock Test"
  },
  {
    "q": "Flow velocities in an incompressible fluid can be measured with which one of the following?",
    "options": [
      "A) Barometer",
      "B) Venturi tube",
      "C) Strain gauge",
      "D) Manometer"
    ],
    "correct": 1,
    "topic": "Physics",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following is considered as a cell within a cell?",
    "options": [
      "A) Ribosome",
      "B) Chloroplast",
      "C) Lysosome",
      "D) Golgi complex"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following organelles of a cell is/are involved in photosynthesis?",
    "options": [
      "A) Chloroplast",
      "B) Mitochondrion",
      "C) Endoplasmic reticulum",
      "D) Golgi bodi"
    ],
    "correct": 0,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following Indian scientists proposed a theory for long distance transport of water in plants?",
    "options": [
      "A) JC Bose",
      "B) Birbal Sahni",
      "C) P Maheshwari",
      "D) NS Parihar"
    ],
    "correct": 0,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements in relation to plant tissue chlorenchyma:\n1. It is formed by the palisade and spongy mesophyll.\n2. It is a form of parenchyma which contains chloroplasts.\n3. It serves to transport organic solutes made by photosynthesis.\n4. It is a thin transparent layer which has chiefly a protective function.",
    "options": [
      "A) 1 and 2 only",
      "B) 1, 2 and 4",
      "C) 2 and 3",
      "D) 1 only"
    ],
    "correct": 0,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "A surge of which hormone stimulates ovulation in human females?",
    "options": [
      "A) Luteinizing hormone",
      "B) Estrogen",
      "C) Follicle stimulating hormone",
      "D) Progesterone"
    ],
    "correct": 0,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following carries out the function in human beings similar to the one which Malpighian tubules perform in cockroaches and other insects?",
    "options": [
      "A) Lungs",
      "B) Kidneys",
      "C) Heart",
      "D) Reproductive organs"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "From the evolutionary point of view, which one among the following is the most primitive animal?",
    "options": [
      "A) Dolphin",
      "B) Otter",
      "C) Turtle",
      "D) Walrus"
    ],
    "correct": 2,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Oral Rehydration Therapy is recommended for patients suffering from",
    "options": [
      "A) tuberculosis",
      "B) typhoid",
      "C) tetanus",
      "D) cholera"
    ],
    "correct": 3,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following items.\n1. Proteins, carbohydrates and fats\n2. Vitamins\n3. Minerals\n4. Water\nWhich of the above are considered as the constituents of food?",
    "options": [
      "A) 1, 2 and 4 only",
      "B) 1 and 3 only",
      "C) 2 and 3 only",
      "D) 1, 2, 3 and 4"
    ],
    "correct": 3,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following statements is/are correct?\n1. Ligaments are highly flexible.\n2. Ligaments connect muscles and bones.\n3. Ligaments contain very little matrix.\nSelect the correct answer using the code given below:",
    "options": [
      "A) 1, 2 and 3",
      "B) 1 and 3 only",
      "C) 2 and 3 only",
      "D) 1 only"
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "The Nobel Prize in Medicine for the year 2012 has been awarded to John B. Gurdon and Shinya Yamanaka for the discovery that",
    "options": [
      "A) mature specialized cells can be reprogrammed to become immature cells",
      "B) stem cells can be programmed to develop individual body organs",
      "C) dendritic cells have a critical role in the development of adaptive immunity",
      "D) thymus cells have a critical role in the development of innate immunity"
    ],
    "correct": 0,
    "topic": "Biology / Current Affairs",
    "year": "Mock Test"
  },
  {
    "q": "Kalhana's well-known work 'Rajatarangini' is an important source material for the study of which one of the following?",
    "options": [
      "A) Ancient Kamarupa",
      "B) Post-Mauryan Magadha",
      "C) Medieval Rajasthan",
      "D) Early medieval Kashmir"
    ],
    "correct": 3,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following is not the characteristic feature of the Harappan settlement?",
    "options": [
      "A) Doorways and windows generally faced the side lanes and rarely opened onto the main streets",
      "B) Houses generally had separate bathing areas and toilets",
      "C) The citadel was walled but the lower town was not walled",
      "D) Drains and water chutes from the second storey were often built inside the wall"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Between whom was the Battle of Chausa fought?",
    "options": [
      "A) Bahadur Shah of Gujarat and Humayun",
      "B) Humayun and Sher Khan",
      "C) Akbar and Rana Pratap",
      "D) Jehangir and Rana Amar Singh"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements:\n1. The East India Company for the first time through the Charter Act of 1813, adopted a provision to spend one lakh rupees per annum for the spread of education in India.\n2. The Wood's Dispatch of 1854 recommended the establishment of one university each in Calcutta, Bombay and Madras on the model of the London University.\nWhich one of the statements given above is/are correct?",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Who among the following national leaders did not opt to defend the case dealing with the trial of the soldiers of the Indian National Army in 1945?",
    "options": [
      "A) Sir Tej Bahadur Sapru",
      "B) Bhulabhai Desai",
      "C) C. Rajagopalachari",
      "D) Jawaharlal Nehru"
    ],
    "correct": 2,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Who among the following established Fergusson College at Pune in the Year 1885?",
    "options": [
      "A) Deccan Education society",
      "B) Bhartiya Sewak Samaj",
      "C) Samaj Sewa Sangh",
      "D) Theosophical Society"
    ],
    "correct": 0,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "The Passive Resistance Association was first formed by Mahatma Gandhi in South Africa in 1906 to organize a campaign against the introduction of",
    "options": [
      "A) Poll Tax",
      "B) Certificate of Registration",
      "C) Legislations against Indian Businessmen",
      "D) Legislations to disenfranchise the Indians"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "What was the effect of the Government of India Act of 1935 on the national movement?",
    "options": [
      "A) It strengthened the movement",
      "B) It weakened the movement by satisfying the people",
      "C) It weakened the movement, because separate electorate for the Muslims and Hindus created dissensions",
      "D) It weakened the movement, because the Act introduced federal system"
    ],
    "correct": 0,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following was not a demand of the early congress (1885-1905)?",
    "options": [
      "A) Indianization of the superior grades of the administrative services",
      "B) Purna Swaraj/complete independence",
      "C) Abolition of the Arms Act",
      "D) Autonomy within the empire"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Tipu Sultan's major interest in building ships was to",
    "options": [
      "A) fight the English at sea",
      "B) promote trade and commerce",
      "C) maintain diplomatic relations with Muscat (Oman)",
      "D) establish an overseas settlement at port Basra (Iraq), which would be under his control, on lines of the European companies"
    ],
    "correct": 1,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Why did Gandhiji go to Champaran?",
    "options": [
      "A) To launch a Satyagraha movement",
      "B) To launch a non-cooperation movement",
      "C) To enquire into the grievances of the indigo cultivators",
      "D) To fight against the zamindars"
    ],
    "correct": 2,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements:\n1. Gandhiji's Salt Satyagraha in 1930 was against the State monopoly of the manufacture and sale of salt.\n2. The American news magazine Time' covered the progress of Gandhiji's walk to Dandi on the Salt Satyagraha.\n3. The Vicerory of India at the time of the Salt Satyagraha was Lord Ripon.\n4. Gandhiji did not complete the Dandi March due to illhealth.\nWhich of the statements given above is/are correct?",
    "options": [
      "A) 1, 2 and 3",
      "B) 4",
      "C) 1 and 2",
      "D) 1 and 3"
    ],
    "correct": 2,
    "topic": "History",
    "year": "Mock Test"
  },
  {
    "q": "In which country did the Industrial Revolution begin in the year 1750?",
    "options": [
      "A) France",
      "B) Italy",
      "C) Germany",
      "D) England"
    ],
    "correct": 3,
    "topic": "World History",
    "year": "Mock Test"
  },
  {
    "q": "The international body which was formed in Europe (in 1889) to coordinate the efforts of socialists all over Europe was called",
    "options": [
      "A) Social Democratic Party",
      "B) Commune",
      "C) Second International",
      "D) Labour Party"
    ],
    "correct": 2,
    "topic": "World History",
    "year": "Mock Test"
  },
  {
    "q": "In which country is the active volcano Mount Merapi located?",
    "options": [
      "A) Philippines",
      "B) Japan",
      "C) Indonesia",
      "D) Italy"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements:\n1. In tropical grassland regions, rainfall mainly occurs in the short summer season with a long dry season.\n2. In Mediterranean region, the winter rainfall is caused by the passage of cyclones in the westerly wind belt which lies over this area.\nWhich of the statements given above is/are correct?",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following statements is/are correct with regard to lines of latitude?\n1. They are concentric circles numbered from 0° to 90°.\n2. They are circles on a globe which are parallel to the Equator and which are to the North and South of the Equator.",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Kiel Canal connects",
    "options": [
      "A) Baltic Sea and North Sea",
      "B) Red Ocean and Mediterranean Sea",
      "C) Caribbean Sea and Pacific Sea",
      "D) Atlantic Ocean and Pacific Ocean"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements related to stratification of atmospheric layers\n1. All storms and cloudiness are restricted to stratosphere.\n2. Cirrus clouds are formed on the top layers of troposphere.\n3. Stratosphere is also an 'isoclinal layer'. Which of the statements given above are correct?",
    "options": [
      "A) 1 and 2 only",
      "B) 1 and 3",
      "C) 2 and 3",
      "D) 1, 2 and 3"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "The interval between two high tides is approximately",
    "options": [
      "A) 4 hours",
      "B) 6 hours",
      "C) 12 hours",
      "D) 24 hours"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Xerophytes thrive in",
    "options": [
      "A) hot and arid condition",
      "B) cool and wet condition",
      "C) hot and wet condition",
      "D) cool and arid condition"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Match list I with list II and select the correct answer using the code given below the lists:\nList I (Agents of erosion): (A) Running water (B) Glacier (C) Wind (D) Underground Water\nList II (Topographical feature): 1. Cirque 2. Barchan 3. Rift Valley 4. Doline 5. Gorge",
    "options": [
      "A) A-5; B-1; C-2; D-4",
      "B) A-5; B-2; C-1; D-3",
      "C) A-4; B-2; C-1; D-5",
      "D) A-3; B-4; C-1; D-2"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Match List I with List II and select the correct answer using the code given below the lists:\nList I (Desert): A. Kalahari B. Namib C. Nubian D. Atacama\nList II (Country): 1. Angola 2. Sudan 3. Botswana 4. Chile",
    "options": [
      "A) A-4; B-2; C-1; D-3",
      "B) A-3; B-2; C-1; D-4",
      "C) A-4; B-1; C-2; D-3",
      "D) A-3; B-1; C-2; D-4"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Arrange the following tropical forest groups in the correct order of sequence based on area covered in India beginning from the largest covered area:\n1. Moist deciduous\n2. Dry deciduous\n3. Wet evergreen\n4. Semi-evergreen",
    "options": [
      "A) 1-2-3-4",
      "B) 3-4-2-1",
      "C) 1-3-2-4",
      "D) 4-3-2-1"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following statements is/are true\n1. The angle of the axis in relation to the plane in which the earth revolves around the sun is not constant.\n2. The amount of energy given off by the sun changes with the transparency of the atmosphere.",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Statement I: Oxidation in our body cells releases dangerous free radicals.\nStatement II: Our body itself produces antioxidants to neutralise harmful free radicals.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I.",
      "B) Both the statements 'are individually true but Statement II is not the correct explanation of Statement I.",
      "C) Statement I is true but Statement II is false.",
      "D) Statement I is false but Statement II is true."
    ],
    "correct": 1,
    "topic": "Biology",
    "year": "Mock Test"
  },
  {
    "q": "In which one of the following states is Zojila pass located?",
    "options": [
      "A) Arunachal Pradesh",
      "B) Jammu and Kashmir",
      "C) Himachal Pradesh",
      "D) Sikkim"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following is the correct sequence of passes when one travels along the Himalayas from Kashmir to Sikkim?",
    "options": [
      "A) Zozila-Nathula-Shipkila",
      "B) Nathula-Shipkila-Zozila",
      "C) Nathula-Zozila-Shipkila",
      "D) Zozila-Shipkila-Nathula"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "In which of the following Hills is tea cultivated?",
    "options": [
      "A) Maikala Hills",
      "B) Nallamalai Hills",
      "C) Nilgiri Hills",
      "D) Shivalik Hills"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following types of forest covers the maximum area in India?",
    "options": [
      "A) Tropical rain forest",
      "B) Tropical moist deciduous forest",
      "C) Tropical dry deciduous forest",
      "D) Tropical dry evergreen forest"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Match List-I with List-II and select the correct answer using the code given below the Lists: \nList-I (Type of vegetation): A. Mangrove B. Scrub C. Teak D. Coniferous\nList-II (State): 1 Madhya Pradesh 2 Karnataka 3 Rajasthan 4 Arunachal Pradesh",
    "options": [
      "A) 4132",
      "B) 2134",
      "C) 4312",
      "D) 2314"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which one among the following is a correct sequence of the Indian ports from north to south?",
    "options": [
      "A) Haldia - Kandla - Paradeep - Kochi",
      "B) Kandla Haldia - Paradeep - Kochi",
      "C) Kandla - Haldia - Kochi - Paradeep",
      "D) Kochi - Kandla - Haldia - Paradeep"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "The Deccan Trap Formation was caused by",
    "options": [
      "A) Shield eruption",
      "B) Composite eruption",
      "C) Caldera eruption",
      "D) Flood basalt eruption"
    ],
    "correct": 3,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Which of the following statements is/are correct?\n1. Inter-Tropical Convergence Zone is a low pressure belt which forms an important zone of contact over Northern India and Pakistan.\n2. Inter-Tropical Convergence Zone invites inflow of winds from different directions.",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements:\n1. The President of India cannot appoint a person as Prime Minister if he/she is not a member of either Lok Sabha or Rajya Sabha.\n2. The candidate for the office of Prime Minster must have the support of the majority members of both Lok Sabha and Rajya Sabha.",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither 1 nor 2"
    ],
    "correct": 3,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Consider the following statements:\n1. Salary and allowances of the Speaker of Lok Sabha are charged on the Consolidated Fund of India.\n2. In the Warrant of Precedence, the Speaker of Lok Sabha ranks higher than all the Union Cabinet Ministers other than Prime Minister.",
    "options": [
      "A) 1 only",
      "B) 2 only",
      "C) Both 1 and 2",
      "D) Neither1 nor 2"
    ],
    "correct": 2,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "The idea of including the Emergency provisions in the Constitution of India has been borrowed from the",
    "options": [
      "A) Constitution of Canada",
      "B) Weimar Constitution of Germany",
      "C) Constitution of Ireland",
      "D) Constitution of the USA"
    ],
    "correct": 1,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "Right to Information in India is a",
    "options": [
      "A) Fundamental Right",
      "B) Legal Right",
      "C) Both Fundamental and Legal Rights",
      "D) Neither Fundamental nor Legal Right"
    ],
    "correct": 1,
    "topic": "Indian Polity",
    "year": "Mock Test"
  },
  {
    "q": "In which of the following years was the planning commission set up in India?",
    "options": [
      "A) 1947",
      "B) 1948",
      "C) 1949",
      "D) 1950"
    ],
    "correct": 3,
    "topic": "Economy",
    "year": "Mock Test"
  },
  {
    "q": "Which one among following led to the Greek economic crisis of 2010?",
    "options": [
      "A) Excessive borrowing from IMF",
      "B) Sudden depreciation of Euro",
      "C) Unrestricted spending and cheap loans",
      "D) Outflow of foreign capital due to political unrest"
    ],
    "correct": 2,
    "topic": "Economy / International Relations",
    "year": "Mock Test"
  },
  {
    "q": "What is Shenzhou VI, that was recently in the news?",
    "options": [
      "A) A Chinese new Intercontinental Ballistic Missile",
      "B) A Chinese manned spacecraft to orbit the earth",
      "C) A Taiwanese indigenously developed satellite",
      "D) A North Korean missile fitted with nuclear warheads"
    ],
    "correct": 1,
    "topic": "Current Affairs / Space",
    "year": "Mock Test"
  },
  {
    "q": "Which one of the following is the correct sequence of the hills of Meghalaya, from east to west?",
    "options": [
      "A) Garo - Khasi - Jaintia",
      "B) Jaintia - Khasi - Garo",
      "C) Khasi - Jaintia - Garo",
      "D) Jaintia - Garo - Khasi"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "Mock Test"
  },
 {
    "q": "Statement I: Ozone is a tri-atomic molecule of oxygen. Statement II: Ozone is concentrated mainly in stratosphere.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I",
      "C) Statement I is true but Statement II is false",
      "D) Statement I is false but Statement II is true"
    ],
    "correct": 1,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Statement I: The laterite soils develop in areas with high temperature and high rainfall. Statement II: Laterite soils are the result of intense leaching process.",
    "options": [
      "A) Both the statements are individually true and Statement II is the correct explanation of Statement I",
      "B) Both the statements are individually true but Statement II is not the correct explanation of Statement I",
      "C) Statement I is true but Statement II is false",
      "D) Statement I is false but Statement II is true"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following pairs of a river and its tributary is not correctly matched?",
    "options": [
      "A) Godavari : Wainganga",
      "B) Cauvery : Bhavani",
      "C) Narmada : Amaravati",
      "D) Krishna : Bhima"
    ],
    "correct": 2,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "In which one of the following countries, the Mediterranean type of Biome is found?",
    "options": [
      "A) Chile",
      "B) Kenya",
      "C) Argentina",
      "D) Bolivia"
    ],
    "correct": 0,
    "topic": "Geography",
    "year": "NDA II 2016"
  },
  {
    "q": "Identify the element having zero valency",
    "options": [
      "A) Sulphur",
      "B) Phosphorous",
      "C) Lead",
      "D) Radon"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "There are six electrons, six protons and six neutrons in an atom of an element. What is the atomic number of the element?",
    "options": [
      "A) 6",
      "B) 12",
      "C) 18",
      "D) 24"
    ],
    "correct": 0,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },
  {
    "q": "Which one of the following has different number of molecules? (All are kept at normal temperature and pressure)",
    "options": [
      "A) 3 gram of Hydrogen",
      "B) 48 gram of Oxygen",
      "C) 42 gram of Nitrogen",
      "D) 2 gram of Carbon"
    ],
    "correct": 3,
    "topic": "Chemistry",
    "year": "NDA II 2016"
  },

];

// ═══════════════════════════════════════════════════════════════════════════════
//  MAP: test ID → question bank
//  Add new banks here when you add more tests.
// ═══════════════════════════════════════════════════════════════════════════════
const QUESTION_BANKS = {
  1:  QUESTION_BANK_1,
  2:  QUESTION_BANK_2,
  3:  QUESTION_BANK_3,
  4:  QUESTION_BANK_4,
  5:  QUESTION_BANK_5,
  6:  QUESTION_BANK_6,
  7:  QUESTION_BANK_7,
  8:  QUESTION_BANK_8,
  9:  QUESTION_BANK_9,
  10: QUESTION_BANK_10,
  11: QUESTION_BANK_11,
  12: QUESTION_BANK_12,
  13: QUESTION_BANK_13,
  14: QUESTION_BANK_14,
  15: QUESTION_BANK_15,
};

// ═══════════════════════════════════════════════════════════════════════════════
//  EXAM CONFIG — change these if the pattern changes
// ═══════════════════════════════════════════════════════════════════════════════
const CONFIG = {
  TOTAL_QUESTIONS: 150,
  DURATION_MINUTES: 150,
  MAX_MARKS: 600,
  MARKS_CORRECT: 4,
  MARKS_WRONG: -1.33,
  MARKS_SKIP: 0,
  TOTAL_TESTS: 15,
  PAPER_NAME: "GAT",
  EXAM_NAME: "National Defence Academy",
};

// ═══════════════════════════════════════════════════════════════════════════════
//  SECTIONS — topic tags used in questions
// ═══════════════════════════════════════════════════════════════════════════════
const SECTIONS = [
  "English", "General Knowledge", "Current Affairs", "History",
  "Geography", "Civics", "Physics", "Chemistry", "Biology", "Reasoning",
];

// ═══════════════════════════════════════════════════════════════════════════════
//  DESIGN TOKENS
// ═══════════════════════════════════════════════════════════════════════════════
const C = {
  TEAL: "#0ABFBC", TEAL_D: "#07A0A0",
  INDIGO: "#6C63FF", INDIGO_D: "#5148E8",
  CORAL: "#FF6B6B", CORAL_D: "#E85555",
  EMERALD: "#10D48E", EMERALD_D: "#0CB87A",
  AMBER: "#F7B731", AMBER_D: "#E0A020",
  SAPPHIRE: "#3B8BEB",
  pageBg: d => d
    ? `radial-gradient(ellipse 65% 55% at 10% 5%,rgba(10,191,188,.10) 0%,transparent 55%),radial-gradient(ellipse 50% 45% at 90% 95%,rgba(108,99,255,.08) 0%,transparent 55%),#060810`
    : `radial-gradient(ellipse 65% 55% at 10% 5%,rgba(10,191,188,.07) 0%,transparent 55%),radial-gradient(ellipse 50% 45% at 90% 95%,rgba(108,99,255,.06) 0%,transparent 55%),#ECEEF5`,
  navBg: d => d ? "rgba(6,8,16,.96)" : "rgba(236,238,245,.96)",
  cardBg: d => d ? "rgba(10,14,26,.90)" : "rgba(255,255,255,.92)",
  cardBdr: d => d ? "rgba(255,255,255,.07)" : "rgba(20,30,80,.08)",
  rowBg: d => d ? "rgba(14,20,38,.80)" : "rgba(248,249,255,.90)",
  primary: d => d ? "#DDE3F5" : "#0D1530",
  secondary: d => d ? "#7A8BB0" : "#4A5580",
  muted: d => d ? "#3D4D70" : "#9BA5C0",
  navBdr: d => d ? "rgba(255,255,255,.06)" : "rgba(20,30,80,.07)",
  shadow: d => d ? "0 16px 56px rgba(0,0,0,.72)" : "0 12px 44px rgba(20,30,80,.12)",
  tealDim: d => d ? "rgba(10,191,188,.14)" : "rgba(10,191,188,.08)",
  tealBdr: d => d ? "rgba(10,191,188,.42)" : "rgba(10,191,188,.32)",
  indigoDim: d => d ? "rgba(108,99,255,.14)" : "rgba(108,99,255,.08)",
  indigoBdr: d => d ? "rgba(108,99,255,.42)" : "rgba(108,99,255,.30)",
  coralDim: d => d ? "rgba(255,107,107,.12)" : "rgba(255,107,107,.08)",
  coralBdr: d => d ? "rgba(255,107,107,.38)" : "rgba(255,107,107,.28)",
  emeraldDim: d => d ? "rgba(16,212,142,.12)" : "rgba(16,212,142,.08)",
  emeraldBdr: d => d ? "rgba(16,212,142,.38)" : "rgba(16,212,142,.28)",
  palBtn: (d, s) => {
    if (s === "current") return "linear-gradient(135deg,#FF6B6B,#E85555)";
    if (s === "answered") return "linear-gradient(135deg,#10D48E,#0CB87A)";
    if (s === "marked") return "linear-gradient(135deg,#6C63FF,#5148E8)";
    return d ? "rgba(255,255,255,.07)" : "rgba(20,30,80,.06)";
  },
  palTxt: (d, s) => ["current", "answered", "marked"].includes(s) ? "#fff" : d ? "#5A6A90" : "#7A87A8",
};

const TOPIC_HUE = {
  "English": "#0ABFBC",
  "General Knowledge": "#6C63FF",
  "Current Affairs": "#FF6B6B",
  "History": "#F7B731",
  "Geography": "#10D48E",
  "Civics": "#3B8BEB",
  "Physics": "#EC4899",
  "Chemistry": "#F97316",
  "Biology": "#A78BFA",
  "Reasoning": "#7A8BB0",
};

const CARD_GRADIENTS = [
  ["#0ABFBC", "#6C63FF"], ["#FF6B6B", "#F7B731"], ["#6C63FF", "#0ABFBC"],
  ["#10D48E", "#3B8BEB"], ["#F7B731", "#FF6B6B"], ["#3B8BEB", "#10D48E"],
  ["#EC4899", "#6C63FF"],
];

// ═══════════════════════════════════════════════════════════════════════════════
//  GLOBAL CSS
// ═══════════════════════════════════════════════════════════════════════════════
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Fira+Code:wght@400;500;600&family=Playfair+Display:ital,wght@0,700;0,900;1,600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{min-height:100vh;overflow-x:hidden;}
button,input,select{font-family:'Plus Jakarta Sans',sans-serif;}
.def-bg{background-image:radial-gradient(rgba(10,191,188,.15) 1px,transparent 1px),radial-gradient(rgba(108,99,255,.10) 1px,transparent 1px);background-size:38px 38px,76px 76px;background-position:0 0,19px 19px;}
.mono{font-family:'Fira Code',monospace;}
.jakarta{font-family:'Plus Jakarta Sans',sans-serif;}
.serif{font-family:'Playfair Display',serif;}
.scroll-y{overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(10,191,188,.35) transparent;}
.scroll-y::-webkit-scrollbar{width:4px;}
.scroll-y::-webkit-scrollbar-thumb{background:rgba(10,191,188,.35);border-radius:2px;}
@keyframes float-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@keyframes scale-in{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:scale(1)}}
@keyframes shimmer-move{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes timer-warn{0%,100%{opacity:1}50%{opacity:.45}}
@keyframes option-pop{0%{transform:scale(1)}50%{transform:scale(1.016)}100%{transform:scale(1)}}
@keyframes badge-glow{0%,100%{box-shadow:0 0 0 0 rgba(10,191,188,.45)}60%{box-shadow:0 0 0 7px rgba(10,191,188,0)}}
.float-up{animation:float-up .42s cubic-bezier(.22,1,.36,1) both;}
.scale-in{animation:scale-in .35s cubic-bezier(.22,1,.36,1) both;}
.option-pop{animation:option-pop .17s ease;}
.timer-warn{animation:timer-warn 1s ease-in-out infinite;}
.shimmer{background:linear-gradient(90deg,#0ABFBC,#6C63FF,#FF6B6B,#10D48E,#0ABFBC);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer-move 5s linear infinite;}
.badge-glow{animation:badge-glow 2.4s ease-in-out infinite;}
`;

// ═══════════════════════════════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════════════════════════════
const fmt = s => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return `${h > 0 ? String(h).padStart(2, "0") + ":" : ""}${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

const calcScore = (questions, answers) => {
  let correct = 0, wrong = 0, skipped = 0;
  questions.forEach((q, i) => {
    if (answers[i] === undefined || answers[i] === null) skipped++;
    else if (answers[i] === q.correct) correct++;
    else wrong++;
  });
  const score = Math.round((correct * CONFIG.MARKS_CORRECT + wrong * CONFIG.MARKS_WRONG) * 100) / 100;
  return { correct, wrong, skipped, score };
};

const buildQuestions = (testId) => {
  const bank = QUESTION_BANKS[testId] || QUESTION_BANK_1;
  const questions = bank.map(q => ({ ...q }));
  // Pad with placeholders if bank has fewer than TOTAL_QUESTIONS
  const needed = CONFIG.TOTAL_QUESTIONS - questions.length;
  for (let j = 0; j < needed; j++) {
    questions.push({
      q: `[Test ${testId}] Q${bank.length + j + 1}: Add your GAT question here.`,
      options: ["A) Option one", "B) Option two", "C) Option three", "D) Option four"],
      correct: null,
      topic: SECTIONS[j % SECTIONS.length],
      year: "",
    });
  }
  return questions;
};

const MOCK_TESTS = Array.from({ length: CONFIG.TOTAL_TESTS }, (_, i) => {
  const id = i + 1;
  return {
    id,
    title: `NDA GAT Mock Test – ${id}`,
    serial: `NDA/GAT/${String(id).padStart(2, "0")}`,
    duration: CONFIG.DURATION_MINUTES,
    totalQ: CONFIG.TOTAL_QUESTIONS,
    sections: SECTIONS,
    questions: buildQuestions(id),
  };
});

// ═══════════════════════════════════════════════════════════════════════════════
//  REUSABLE UI COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════
function PrismBar({ variant = "default" }) {
  const bars = {
    default: "linear-gradient(90deg,#0ABFBC,#6C63FF,#FF6B6B,#10D48E)",
    teal: "linear-gradient(90deg,#07A0A0,#0ABFBC,#3B8BEB)",
    indigo: "linear-gradient(90deg,#5148E8,#6C63FF,#FF6B6B)",
    coral: "linear-gradient(90deg,#E85555,#FF6B6B,#F7B731)",
    emerald: "linear-gradient(90deg,#0CB87A,#10D48E,#0ABFBC)",
  };
  return <div style={{ height: 3, background: bars[variant] || bars.default, flexShrink: 0 }} />;
}

function SectionLabel({ text, color = C.TEAL }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
      <div style={{ width: 3, height: 18, background: color, borderRadius: 2, flexShrink: 0, boxShadow: `0 0 10px ${color}99` }} />
      <span className="jakarta" style={{ fontWeight: 700, fontSize: 11.5, letterSpacing: ".2em", textTransform: "uppercase", color }}>{text}</span>
    </div>
  );
}

function Chip({ label, color = C.TEAL }) {
  return (
    <span className="jakarta" style={{ padding: "3px 12px", borderRadius: 7, background: `${color}15`, border: `1px solid ${color}40`, fontSize: 11.5, fontWeight: 600, letterSpacing: ".06em", color }}>{label}</span>
  );
}

function StatTile({ label, val, color, isDark }) {
  return (
    <div style={{ padding: "14px 12px", textAlign: "center", borderRadius: 12, background: C.cardBg(isDark), backdropFilter: "blur(14px)", border: `1px solid ${C.cardBdr(isDark)}`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 110%,${color}1A,transparent 65%)`, pointerEvents: "none" }} />
      <div className="mono" style={{ fontSize: 22, color, lineHeight: 1, marginBottom: 4 }}>{val}</div>
      <div className="jakarta" style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: C.secondary(isDark) }}>{label}</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  MOCK LIST PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function MockListPage({ isDark, onSelect, attempted }) {
  const [search, setSearch] = useState("");
  const filtered = MOCK_TESTS.filter(mt =>
    mt.title.toLowerCase().includes(search.toLowerCase()) || mt.serial.includes(search)
  );

  return (
    <div className="float-up">
      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 12, marginBottom: 22 }}>
        {[
          { label: "Total Tests", val: CONFIG.TOTAL_TESTS, color: C.INDIGO },
          { label: "Attempted", val: attempted.length, color: C.EMERALD },
          { label: "Remaining", val: CONFIG.TOTAL_TESTS - attempted.length, color: C.CORAL },
          { label: "Qs / Test", val: CONFIG.TOTAL_QUESTIONS, color: C.TEAL },
          { label: "Duration", val: `${CONFIG.DURATION_MINUTES} m`, color: C.SAPPHIRE },
          { label: "Max Marks", val: CONFIG.MAX_MARKS, color: C.AMBER },
        ].map(s => <StatTile key={s.label} {...s} isDark={isDark} />)}
      </div>

      {/* Marking banner */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22, padding: "13px 20px", borderRadius: 10, background: `linear-gradient(90deg,${C.coralDim(isDark)},${C.indigoDim(isDark)},${C.tealDim(isDark)})`, border: `1px solid ${C.indigoBdr(isDark)}` }}>
        <span style={{ fontSize: 18 }}>📋</span>
        <span className="jakarta" style={{ fontSize: 13, color: C.secondary(isDark), lineHeight: 1.5 }}>
          <strong style={{ color: C.CORAL }}>Marking:</strong>&nbsp;
          <span style={{ color: C.EMERALD }}>+{CONFIG.MARKS_CORRECT} correct</span>&nbsp;·&nbsp;
          <span style={{ color: C.CORAL }}>{CONFIG.MARKS_WRONG} incorrect</span>&nbsp;·&nbsp;
          0 unattempted&nbsp;&nbsp;|&nbsp;&nbsp;
          <strong style={{ color: C.TEAL }}>Total {CONFIG.MAX_MARKS} Marks · {CONFIG.TOTAL_QUESTIONS} Questions · {CONFIG.DURATION_MINUTES} Min</strong>
        </span>
      </div>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: 24 }}>
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by title or serial number…"
          style={{ width: "100%", padding: "11px 16px 11px 42px", borderRadius: 10, border: `1px solid ${C.cardBdr(isDark)}`, background: C.cardBg(isDark), backdropFilter: "blur(14px)", color: C.primary(isDark), fontSize: 14, outline: "none" }}
          onFocus={e => e.target.style.borderColor = C.tealBdr(isDark)}
          onBlur={e => e.target.style.borderColor = C.cardBdr(isDark)}
        />
        <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: C.muted(isDark), pointerEvents: "none" }}>🔍</span>
      </div>

      {/* Cards grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))", gap: 18 }}>
        {filtered.map((mt, idx) => {
          const done = attempted.includes(mt.id);
          const [from, to] = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];
          return (
            <motion.div
              key={mt.id}
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * .022, duration: .44, ease: [.22, 1, .36, 1] }}
              whileHover={{ y: -5, scale: 1.012 }} whileTap={{ scale: .976 }}
              onClick={() => onSelect(mt.id)}
              style={{ cursor: "pointer", borderRadius: 14, overflow: "hidden", background: C.cardBg(isDark), backdropFilter: "blur(18px)", border: `1px solid ${done ? `${C.EMERALD}44` : C.cardBdr(isDark)}`, boxShadow: done ? `0 0 0 1px ${C.EMERALD}22,${C.shadow(isDark)}` : C.shadow(isDark) }}
            >
              <div style={{ height: 3, background: `linear-gradient(90deg,${from},${to})` }} />
              <div style={{ padding: "18px 20px 17px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <span className="mono" style={{ fontSize: 10.5, color: from, letterSpacing: ".1em" }}>{mt.serial}</span>
                  {done && <span className="jakarta badge-glow" style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 9px", borderRadius: 20, fontSize: 10.5, fontWeight: 700, letterSpacing: ".08em", background: `${C.EMERALD}18`, border: `1px solid ${C.EMERALD}44`, color: C.EMERALD }}>✓ DONE</span>}
                </div>
                <h3 className="jakarta" style={{ fontWeight: 700, fontSize: 16.5, color: C.primary(isDark), lineHeight: 1.28, marginBottom: 13 }}>{mt.title}</h3>
                <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 14 }}>
                  <Chip label={`${mt.totalQ} Qs`} color={C.INDIGO} />
                  <Chip label={`${mt.duration} Min`} color={C.TEAL} />
                  <Chip label={`${CONFIG.MAX_MARKS} Marks`} color={C.AMBER} />
                </div>
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 14 }}>
                  {mt.sections.slice(0, 5).map(s => (
                    <span key={s} className="jakarta" style={{ padding: "2px 8px", borderRadius: 5, fontSize: 10.5, fontWeight: 500, color: TOPIC_HUE[s] || C.secondary(isDark), background: `${TOPIC_HUE[s] || C.INDIGO}14`, border: `1px solid ${TOPIC_HUE[s] || C.INDIGO}28` }}>{s}</span>
                  ))}
                  {mt.sections.length > 5 && <span className="jakarta" style={{ padding: "2px 8px", borderRadius: 5, fontSize: 10.5, fontWeight: 500, color: C.muted(isDark) }}>+{mt.sections.length - 5} more</span>}
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 15px", borderRadius: 9, background: done ? `${C.EMERALD}12` : `linear-gradient(90deg,${from}18,${to}12)`, border: `1px solid ${done ? `${C.EMERALD}38` : `${from}35`}` }}>
                  <span className="jakarta" style={{ fontWeight: 700, fontSize: 13.5, letterSpacing: ".08em", textTransform: "uppercase", color: done ? C.EMERALD : from }}>{done ? "Retake Test" : "Start Test"}</span>
                  <span style={{ fontSize: 15, color: done ? C.EMERALD : from }}>→</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      {filtered.length === 0 && <div style={{ textAlign: "center", padding: "70px 20px", color: C.secondary(isDark), fontSize: 15 }}>No tests match your search.</div>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  INTRO PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function IntroPage({ mt, isDark, onStart, onBack }) {
  const cBg = C.cardBg(isDark), cBdr = C.cardBdr(isDark);
  return (
    <div className="scale-in" style={{ maxWidth: 760, margin: "0 auto" }}>
      <button onClick={onBack} className="jakarta" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "9px 18px", borderRadius: 9, border: `1px solid ${cBdr}`, background: cBg, backdropFilter: "blur(12px)", cursor: "pointer", marginBottom: 24, fontWeight: 700, fontSize: 13, letterSpacing: ".08em", color: C.TEAL }} onMouseEnter={e => e.currentTarget.style.borderColor = C.tealBdr(isDark)} onMouseLeave={e => e.currentTarget.style.borderColor = cBdr}>← ALL TESTS</button>

      <div style={{ borderRadius: 16, overflow: "hidden", background: cBg, border: `1px solid ${cBdr}`, backdropFilter: "blur(22px)", boxShadow: C.shadow(isDark) }}>
        <PrismBar />
        <div style={{ padding: "34px 38px" }}>
          <div className="mono" style={{ fontSize: 11, color: C.CORAL, letterSpacing: ".18em", marginBottom: 10 }}>{mt.serial}</div>
          <h2 className="serif" style={{ fontWeight: 700, fontSize: "clamp(1.5rem,3vw,2.1rem)", color: C.primary(isDark), lineHeight: 1.2, marginBottom: 28, fontStyle: "italic" }}>{mt.title}</h2>

          <div style={{ height: 1, background: `linear-gradient(90deg,transparent,${C.tealBdr(isDark)},transparent)`, marginBottom: 26 }} />

          {/* Exam details */}
          <SectionLabel text="Examination Details" color={C.TEAL} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(155px,1fr))", gap: 13, marginBottom: 30 }}>
            {[
              { label: "Total Questions", val: String(CONFIG.TOTAL_QUESTIONS), col: C.INDIGO },
              { label: "Duration", val: "2 Hrs 30 Min", col: C.TEAL },
              { label: "Maximum Marks", val: String(CONFIG.MAX_MARKS), col: C.EMERALD },
              { label: "Correct Answer", val: `+${CONFIG.MARKS_CORRECT}`, col: C.EMERALD },
              { label: "Incorrect Answer", val: `${CONFIG.MARKS_WRONG}`, col: C.CORAL },
              { label: "Unattempted", val: "0", col: C.secondary(isDark) },
            ].map(item => (
              <div key={item.label} style={{ padding: "14px 15px", borderRadius: 11, background: isDark ? "rgba(255,255,255,.04)" : "rgba(20,30,80,.03)", border: `1px solid ${item.col}2A`, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${item.col},transparent)` }} />
                <div className="mono" style={{ fontSize: 19, color: item.col, marginBottom: 4 }}>{item.val}</div>
                <div className="jakarta" style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: C.secondary(isDark) }}>{item.label}</div>
              </div>
            ))}
          </div>

          {/* Marking scheme */}
          <SectionLabel text="Marking Scheme" color={C.CORAL} />
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 30 }}>
            {[
              { txt: "Correct", pts: `+${CONFIG.MARKS_CORRECT}`, col: C.EMERALD },
              { txt: "Incorrect", pts: `${CONFIG.MARKS_WRONG}`, col: C.CORAL },
              { txt: "Unattempted", pts: "0", col: C.muted(isDark) },
            ].map(m => (
              <div key={m.txt} style={{ flex: "1 1 140px", padding: "16px", borderRadius: 11, background: `${m.col}12`, border: `1px solid ${m.col}33`, textAlign: "center" }}>
                <div className="mono" style={{ fontSize: 26, color: m.col, marginBottom: 4 }}>{m.pts}</div>
                <div className="jakarta" style={{ fontSize: 11.5, fontWeight: 600, color: C.secondary(isDark), letterSpacing: ".1em", textTransform: "uppercase" }}>{m.txt}</div>
              </div>
            ))}
          </div>

          {/* Topics */}
          <SectionLabel text="Topics Covered" color={C.INDIGO} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 30 }}>
            {mt.sections.map(s => (
              <span key={s} className="jakarta" style={{ padding: "4px 13px", borderRadius: 7, background: `${TOPIC_HUE[s] || C.INDIGO}14`, border: `1px solid ${TOPIC_HUE[s] || C.INDIGO}30`, fontSize: 12.5, color: TOPIC_HUE[s] || C.INDIGO, fontWeight: 500 }}>{s}</span>
            ))}
          </div>

          {/* Instructions */}
          <SectionLabel text="Instructions" color={C.INDIGO} />
          <ul style={{ paddingLeft: 0, listStyle: "none", marginBottom: 34 }}>
            {[
              "Read each question carefully before selecting your answer.",
              "Navigate between questions using the palette or Prev/Next buttons.",
              "Blue questions on the palette = marked for review.",
              `Negative marking: ${CONFIG.MARKS_WRONG} per wrong answer. Attempt wisely.`,
              "Timer auto-submits the paper when 150 minutes expire.",
              "Complete topic-wise analysis is shown immediately after submission.",
            ].map((ins, i) => (
              <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "9px 0", borderBottom: `1px solid ${C.navBdr(isDark)}` }}>
                <span className="mono" style={{ color: C.TEAL, fontSize: 12.5, flexShrink: 0, marginTop: 2 }}>{String(i + 1).padStart(2, "0")}.</span>
                <span className="jakarta" style={{ fontSize: 13.5, color: C.secondary(isDark), lineHeight: 1.6 }}>{ins}</span>
              </li>
            ))}
          </ul>

          <motion.button
            whileHover={{ scale: 1.025 }} whileTap={{ scale: .97 }}
            onClick={onStart}
            className="jakarta"
            style={{ width: "100%", padding: "17px", borderRadius: 11, border: "none", cursor: "pointer", background: "linear-gradient(135deg,#0ABFBC,#6C63FF,#FF6B6B)", fontWeight: 800, fontSize: 17, letterSpacing: ".14em", textTransform: "uppercase", color: "#fff", boxShadow: "0 10px 38px rgba(10,191,188,.45)" }}
          >COMMENCE TEST →</motion.button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  EXAM PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function ExamPage({ mt, isDark, onSubmit }) {
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState(new Set());
  const [curQ, setCurQ] = useState(0);
  const [time, setTime] = useState(mt.duration * 60);
  const [flash, setFlash] = useState(false);
  const [palette, setPalette] = useState(true);
  const [confirm, setConfirm] = useState(false);
  const questions = mt.questions;

  useEffect(() => {
    const t = setInterval(() => setTime(s => {
      if (s <= 1) { clearInterval(t); onSubmit(answers); return 0; }
      return s - 1;
    }), 1000);
    return () => clearInterval(t);
  }, []);

  const pick = (qi, oi) => { setAnswers(a => ({ ...a, [qi]: oi })); setFlash(true); setTimeout(() => setFlash(false), 180); };
  const toggleMark = () => setMarked(m => { const n = new Set(m); n.has(curQ) ? n.delete(curQ) : n.add(curQ); return n; });
  const getState = qi => {
    if (qi === curQ) return "current";
    if (answers[qi] !== undefined) return "answered";
    if (marked.has(qi)) return "marked";
    return "empty";
  };

  const q = questions[curQ];
  const topicC = TOPIC_HUE[q?.topic] || C.TEAL;
  const answered = Object.keys(answers).length;
  const remaining = questions.length - answered;
  const timeWarn = time < 300, timeCrit = time < 60;
  const cBg = C.cardBg(isDark), cBdr = C.cardBdr(isDark);

  return (
    <div>
      {/* Sticky header */}
      <div style={{ position: "sticky", top: 0, zIndex: 80, background: isDark ? "rgba(6,8,16,.97)" : "rgba(236,238,245,.97)", backdropFilter: "blur(18px)", borderBottom: `1px solid ${C.navBdr(isDark)}`, padding: "10px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div>
          <div className="jakarta" style={{ fontWeight: 700, fontSize: 14.5, color: C.primary(isDark) }}>{mt.serial} · <span style={{ color: C.TEAL }}>Q{curQ + 1}</span>/{questions.length}</div>
          <span className="mono" style={{ fontSize: 10, color: topicC }}>{q?.topic}{q?.year ? ` · ${q.year}` : ""}</span>
        </div>

        {/* Progress bar */}
        <div style={{ flex: 1, maxWidth: 290 }}>
          <div style={{ height: 6, borderRadius: 3, overflow: "hidden", background: isDark ? "rgba(255,255,255,.07)" : "rgba(20,30,80,.07)" }}>
            <motion.div animate={{ width: `${(answered / questions.length) * 100}%` }} transition={{ duration: .4 }} style={{ height: "100%", borderRadius: 3, background: "linear-gradient(90deg,#0ABFBC,#6C63FF,#FF6B6B)" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
            <span className="jakarta" style={{ fontSize: 10.5, color: C.muted(isDark) }}>{answered} answered</span>
            <span className="jakarta" style={{ fontSize: 10.5, color: C.muted(isDark) }}>{remaining} left</span>
          </div>
        </div>

        {/* Timer */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 15px", borderRadius: 9, border: `1px solid ${timeCrit ? `${C.CORAL}66` : timeWarn ? `${C.AMBER}66` : C.tealBdr(isDark)}`, background: timeCrit ? `${C.CORAL}14` : timeWarn ? `${C.AMBER}10` : C.tealDim(isDark), transition: "all .3s" }}>
          <span style={{ fontSize: 13 }}>{timeCrit ? "⚠" : "⏱"}</span>
          <span className={`mono${timeCrit ? " timer-warn" : ""}`} style={{ fontSize: 20, fontWeight: 600, color: timeCrit ? C.CORAL : timeWarn ? C.AMBER : C.TEAL }}>{fmt(time)}</span>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setPalette(p => !p)} className="jakarta" style={{ padding: "8px 13px", borderRadius: 8, cursor: "pointer", background: C.tealDim(isDark), border: `1px solid ${C.tealBdr(isDark)}`, fontWeight: 700, fontSize: 12.5, color: C.TEAL }}>{palette ? "HIDE" : "PALETTE"}</button>
          <button onClick={() => setConfirm(true)} className="jakarta" style={{ padding: "8px 13px", borderRadius: 8, cursor: "pointer", background: C.coralDim(isDark), border: `1px solid ${C.coralBdr(isDark)}`, fontWeight: 700, fontSize: 12.5, color: C.CORAL }}>SUBMIT</button>
        </div>
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gap: 16, padding: "18px 0", gridTemplateColumns: palette ? "1fr 268px" : "1fr", alignItems: "start" }}>

        {/* Question card */}
        <div style={{ borderRadius: 14, background: cBg, border: `1px solid ${cBdr}`, backdropFilter: "blur(18px)", overflow: "hidden" }}>
          <div style={{ height: 3, background: `linear-gradient(90deg,${topicC},${topicC}55,transparent)` }} />
          <div style={{ padding: "26px 30px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
              <div className="mono" style={{ width: 36, height: 36, borderRadius: 9, flexShrink: 0, background: C.tealDim(isDark), border: `1.5px solid ${C.tealBdr(isDark)}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, color: C.TEAL }}>{curQ + 1}</div>
              <span style={{ padding: "3px 11px", borderRadius: 20, fontSize: 11.5, fontWeight: 700, fontFamily: "'Plus Jakarta Sans',sans-serif", letterSpacing: ".07em", background: `${topicC}18`, border: `1px solid ${topicC}44`, color: topicC }}>{q?.topic}</span>
              {q?.year && <span className="jakarta" style={{ padding: "3px 9px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: `${C.AMBER}14`, border: `1px solid ${C.AMBER}44`, color: C.AMBER }}>{q.year}</span>}
              {marked.has(curQ) && <span className="jakarta" style={{ padding: "3px 9px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: `${C.INDIGO}18`, border: `1px solid ${C.INDIGO}44`, color: C.INDIGO }}>★ MARKED</span>}
            </div>

            <p className="jakarta" style={{ fontSize: "clamp(15px,2vw,17px)", color: C.primary(isDark), lineHeight: 1.85, marginBottom: 26, fontWeight: 400, whiteSpace: "pre-line" }}>{q?.q}</p>

            {/* Options */}
            <div style={{ display: "grid", gap: 10 }}>
              {q?.options.map((opt, oi) => {
                const sel = answers[curQ] === oi;
                const optC = [C.CORAL, C.INDIGO, C.TEAL, C.EMERALD][oi];
                return (
                  <motion.div
                    key={oi}
                    whileHover={{ x: 4 }} whileTap={{ scale: .99 }}
                    className={flash && sel ? "option-pop" : ""}
                    onClick={() => pick(curQ, oi)}
                    style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 18px", borderRadius: 11, cursor: "pointer", border: `1.5px solid ${sel ? optC : cBdr}`, background: sel ? (isDark ? `${optC}1C` : `${optC}0E`) : C.rowBg(isDark), transition: "all .14s", position: "relative", overflow: "hidden" }}
                  >
                    {sel && <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 0% 50%,${optC}16,transparent 60%)`, pointerEvents: "none" }} />}
                    <div className="jakarta" style={{ width: 30, height: 30, borderRadius: 8, flexShrink: 0, border: `1.5px solid ${sel ? optC : C.muted(isDark)}`, background: sel ? optC : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: sel ? "#fff" : C.muted(isDark), transition: "all .14s" }}>
                      {["A", "B", "C", "D"][oi]}
                    </div>
                    <span className="jakarta" style={{ fontSize: 14.5, color: C.primary(isDark), fontWeight: sel ? 600 : 400, lineHeight: 1.45 }}>{opt}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Controls */}
            <div style={{ display: "flex", gap: 10, marginTop: 24, flexWrap: "wrap" }}>
              <button onClick={toggleMark} className="jakarta" style={{ padding: "9px 16px", borderRadius: 9, cursor: "pointer", background: marked.has(curQ) ? `${C.INDIGO}14` : "transparent", border: `1.5px solid ${marked.has(curQ) ? `${C.INDIGO}55` : cBdr}`, fontWeight: 700, fontSize: 12.5, color: marked.has(curQ) ? C.INDIGO : C.secondary(isDark) }}>
                {marked.has(curQ) ? "★ UNMARK" : "☆ MARK"}
              </button>
              <div style={{ flex: 1 }} />
              {curQ > 0 && <button onClick={() => setCurQ(c => c - 1)} className="jakarta" style={{ padding: "9px 20px", borderRadius: 9, cursor: "pointer", border: `1.5px solid ${cBdr}`, background: "transparent", fontWeight: 700, fontSize: 14, color: C.secondary(isDark) }}>← PREV</button>}
              {curQ < questions.length - 1 && (
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }} onClick={() => setCurQ(c => c + 1)} className="jakarta" style={{ padding: "9px 22px", borderRadius: 9, cursor: "pointer", border: "none", background: "linear-gradient(135deg,#0ABFBC,#6C63FF)", fontWeight: 700, fontSize: 14, color: "#fff", boxShadow: "0 4px 18px rgba(10,191,188,.40)" }}>NEXT →</motion.button>
              )}
            </div>
          </div>
        </div>

        {/* Palette */}
        {palette && (
          <div style={{ borderRadius: 14, background: cBg, border: `1px solid ${cBdr}`, backdropFilter: "blur(18px)", padding: 16, position: "sticky", top: 72, maxHeight: "calc(100vh - 100px)" }} className="scroll-y">
            <div className="jakarta" style={{ fontWeight: 700, fontSize: 11.5, letterSpacing: ".14em", textTransform: "uppercase", color: C.TEAL, marginBottom: 12, paddingBottom: 10, borderBottom: `1px solid ${C.navBdr(isDark)}` }}>Question Palette</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 12 }}>
              {[
                { c: C.CORAL, l: "Current" },
                { c: C.EMERALD, l: "Answered" },
                { c: C.INDIGO, l: "Marked" },
                { c: isDark ? "rgba(255,255,255,.07)" : "rgba(20,30,80,.06)", l: "Not visited" },
              ].map(({ c, l }) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 11.5, color: C.secondary(isDark) }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: c, flexShrink: 0 }} />{l}
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 4 }}>
              {questions.map((_, qi) => {
                const s = getState(qi);
                return (
                  <motion.button key={qi} whileHover={{ scale: 1.12 }} whileTap={{ scale: .9 }} onClick={() => setCurQ(qi)} className="mono" style={{ width: "100%", aspectRatio: "1", borderRadius: 7, border: "none", cursor: "pointer", fontSize: 9.5, fontWeight: 600, background: C.palBtn(isDark, s), color: C.palTxt(isDark, s), outline: qi === curQ ? `2px solid ${C.TEAL}` : "none", outlineOffset: 1 }}>
                    {qi + 1}
                  </motion.button>
                );
              })}
            </div>
            <div style={{ marginTop: 14, padding: "12px 13px", borderRadius: 10, background: C.tealDim(isDark), border: `1px solid ${C.tealBdr(isDark)}` }}>
              {[
                { label: "Answered", val: answered, col: C.EMERALD },
                { label: "Marked", val: marked.size, col: C.INDIGO },
                { label: "Skipped", val: remaining, col: C.secondary(isDark) },
              ].map(s => (
                <div key={s.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, fontWeight: 600, color: C.secondary(isDark) }}>
                  <span>{s.label}</span>
                  <span className="mono" style={{ color: s.col }}>{s.val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Submit confirmation modal */}
      <AnimatePresence>
        {confirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,.72)", backdropFilter: "blur(9px)", padding: 24 }}>
            <motion.div initial={{ scale: .86, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: .9, opacity: 0 }} transition={{ duration: .26, ease: [.22, 1, .36, 1] }} style={{ maxWidth: 460, width: "100%", borderRadius: 16, background: cBg, border: `1px solid ${C.tealBdr(isDark)}`, overflow: "hidden", boxShadow: "0 28px 72px rgba(0,0,0,.75)" }}>
              <PrismBar />
              <div style={{ padding: "30px 34px" }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>⚠</div>
                <h3 className="jakarta" style={{ fontWeight: 800, fontSize: 22, color: C.primary(isDark), marginBottom: 10 }}>Confirm Submission</h3>
                <p className="jakarta" style={{ fontSize: 14, color: C.secondary(isDark), lineHeight: 1.7, marginBottom: 26 }}>
                  <strong style={{ color: C.EMERALD }}>{answered} answered</strong> · <strong style={{ color: C.CORAL }}>{remaining} unattempted</strong>. This action cannot be undone.
                </p>
                <div style={{ display: "flex", gap: 12 }}>
                  <button onClick={() => setConfirm(false)} className="jakarta" style={{ flex: 1, padding: "12px", borderRadius: 10, cursor: "pointer", border: `1.5px solid ${cBdr}`, background: "transparent", fontWeight: 700, fontSize: 14, color: C.secondary(isDark) }}>CANCEL</button>
                  <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: .97 }} onClick={() => { setConfirm(false); onSubmit(answers); }} className="jakarta" style={{ flex: 1, padding: "12px", borderRadius: 10, cursor: "pointer", border: "none", background: "linear-gradient(135deg,#FF6B6B,#0ABFBC)", fontWeight: 700, fontSize: 14, color: "#fff", boxShadow: "0 6px 22px rgba(10,191,188,.45)" }}>SUBMIT TEST</motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  RESULT PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function ResultPage({ mt, answers, isDark, onRetake, onBack }) {
  const questions = mt.questions;
  const { correct, wrong, skipped, score } = calcScore(questions, answers);
  const total = questions.length;
  const maxScore = CONFIG.MAX_MARKS;
  const pct = Math.max(0, Math.round((score / maxScore) * 100));
  const rank = score >= 480 ? "Distinction" : score >= 360 ? "First Class" : score >= 240 ? "Qualifying" : "Below Cutoff";
  const rankCol = score >= 480 ? C.TEAL : score >= 360 ? C.EMERALD : score >= 240 ? C.SAPPHIRE : C.CORAL;

  // Topic-wise breakdown
  const topicMap = {};
  questions.forEach((q, i) => {
    const t = q.topic || "Others";
    if (!topicMap[t]) topicMap[t] = { total: 0, correct: 0, wrong: 0 };
    topicMap[t].total++;
    if (answers[i] === q.correct) topicMap[t].correct++;
    else if (answers[i] !== undefined) topicMap[t].wrong++;
  });

  const [review, setReview] = useState(false);
  const [revQ, setRevQ] = useState(0);
  const cBg = C.cardBg(isDark), cBdr = C.cardBdr(isDark);

  // Review mode
  if (review) {
    const q = questions[revQ];
    const userAns = answers[revQ];
    const isOk = userAns === q?.correct;
    const topicC = TOPIC_HUE[q?.topic] || C.TEAL;
    return (
      <div className="float-up" style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22, flexWrap: "wrap" }}>
          <button onClick={() => setReview(false)} className="jakarta" style={{ padding: "9px 18px", borderRadius: 9, border: `1px solid ${cBdr}`, background: cBg, backdropFilter: "blur(12px)", cursor: "pointer", fontWeight: 700, fontSize: 13, color: C.TEAL }}>← RESULT</button>
          <div style={{ display: "flex", gap: 7, marginLeft: "auto" }}>
            {revQ > 0 && <button onClick={() => setRevQ(r => r - 1)} className="jakarta" style={{ padding: "7px 14px", borderRadius: 8, border: `1px solid ${cBdr}`, background: "transparent", cursor: "pointer", fontWeight: 700, fontSize: 13, color: C.secondary(isDark) }}>← PREV</button>}
            {revQ < total - 1 && <button onClick={() => setRevQ(r => r + 1)} className="jakarta" style={{ padding: "7px 14px", borderRadius: 8, border: "none", background: "linear-gradient(135deg,#0ABFBC,#6C63FF)", cursor: "pointer", fontWeight: 700, fontSize: 13, color: "#fff" }}>NEXT →</button>}
          </div>
        </div>

        <div style={{ borderRadius: 14, background: cBg, border: `1px solid ${cBdr}`, backdropFilter: "blur(18px)", overflow: "hidden" }}>
          <div style={{ height: 3, background: `linear-gradient(90deg,${isOk ? C.EMERALD : userAns !== undefined ? C.CORAL : C.muted(isDark)},transparent)` }} />
          <div style={{ padding: "24px 30px" }}>
            <div className="jakarta" style={{ fontWeight: 700, fontSize: 14.5, color: C.primary(isDark), marginBottom: 20 }}>
              Q{revQ + 1}/{total}
              <span style={{ marginLeft: 12, fontSize: 12.5, color: topicC }}>({q?.topic}{q?.year ? ` · ${q.year}` : ""})</span>
            </div>
            <p className="jakarta" style={{ fontSize: 16.5, color: C.primary(isDark), lineHeight: 1.82, marginBottom: 24, whiteSpace: "pre-line" }}>{q?.q}</p>
            <div style={{ display: "grid", gap: 9 }}>
              {q?.options.map((opt, oi) => {
                const isC = oi === q.correct, isU = oi === userAns;
                let bg = "transparent", bdr = cBdr, col = C.primary(isDark);
                if (isC) { bg = `${C.EMERALD}14`; bdr = `${C.EMERALD}55`; col = C.EMERALD; }
                else if (isU && !isC) { bg = `${C.CORAL}14`; bdr = `${C.CORAL}44`; col = C.CORAL; }
                return (
                  <div key={oi} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 10, border: `1.5px solid ${bdr}`, background: bg }}>
                    <div className="jakarta" style={{ width: 28, height: 28, borderRadius: 7, flexShrink: 0, border: `1.5px solid ${bdr}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12.5, fontWeight: 700, color: col }}>
                      {["A", "B", "C", "D"][oi]}{isC ? " ✓" : ""}{isU && !isC ? " ✗" : ""}
                    </div>
                    <span className="jakarta" style={{ fontSize: 14, color: C.primary(isDark) }}>{opt}</span>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 16 }}>
              {userAns === undefined
                ? <Chip label="NOT ATTEMPTED" color={C.muted(isDark)} />
                : isOk
                  ? <Chip label={`✓ CORRECT (+${CONFIG.MARKS_CORRECT})`} color={C.EMERALD} />
                  : <Chip label={`✗ INCORRECT (${CONFIG.MARKS_WRONG})`} color={C.CORAL} />
              }
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main result view
  return (
    <div className="float-up" style={{ maxWidth: 900, margin: "0 auto" }}>
      {/* Score hero */}
      <div style={{ borderRadius: 16, overflow: "hidden", background: cBg, border: `1px solid ${C.tealBdr(isDark)}`, boxShadow: C.shadow(isDark), backdropFilter: "blur(18px)", marginBottom: 20 }}>
        <PrismBar variant="teal" />
        <div style={{ padding: "30px 34px" }}>
          <div className="mono" style={{ fontSize: 10.5, color: C.CORAL, letterSpacing: ".18em", marginBottom: 10 }}>{mt.serial} — RESULT</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 28, flexWrap: "wrap" }}>
            <div>
              <div className="mono shimmer" style={{ fontSize: "clamp(3rem,8vw,5rem)", fontWeight: 700, lineHeight: 1 }}>{score}</div>
              <div className="jakarta" style={{ fontSize: 13, color: C.secondary(isDark), letterSpacing: ".1em", marginTop: 4 }}>OUT OF {maxScore}</div>
            </div>
            <div style={{ paddingLeft: 26, borderLeft: `2px solid ${C.navBdr(isDark)}` }}>
              <div className="jakarta" style={{ fontWeight: 800, fontSize: 22, color: rankCol, letterSpacing: ".03em", marginBottom: 4 }}>{rank}</div>
              <div className="jakarta" style={{ fontSize: 12.5, color: C.secondary(isDark), letterSpacing: ".1em" }}>PERCENTILE ~{pct}%</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 10, alignItems: "center" }}>
              <button onClick={onRetake} className="jakarta" style={{ padding: "10px 20px", borderRadius: 9, cursor: "pointer", border: `1.5px solid ${C.tealBdr(isDark)}`, background: C.tealDim(isDark), fontWeight: 700, fontSize: 13.5, color: C.TEAL }}>RETAKE</button>
              <button onClick={onBack} className="jakarta" style={{ padding: "10px 20px", borderRadius: 9, cursor: "pointer", border: `1.5px solid ${cBdr}`, background: "transparent", fontWeight: 700, fontSize: 13.5, color: C.secondary(isDark) }}>← TESTS</button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Correct", val: correct, color: C.EMERALD },
          { label: "Wrong", val: wrong, color: C.CORAL },
          { label: "Skipped", val: skipped, color: C.muted(isDark) },
          { label: "Accuracy", val: `${correct + wrong ? Math.round(correct / (correct + wrong) * 100) : 0}%`, color: C.SAPPHIRE },
          { label: "Attempted", val: `${correct + wrong}/${total}`, color: C.INDIGO },
        ].map(s => <StatTile key={s.label} {...s} isDark={isDark} />)}
      </div>

      {/* Topic analysis */}
      <div style={{ borderRadius: 14, background: cBg, border: `1px solid ${cBdr}`, backdropFilter: "blur(16px)", padding: "22px 26px", marginBottom: 20 }}>
        <SectionLabel text="Topic-wise Analysis" color={C.TEAL} />
        {Object.entries(topicMap).map(([topic, data]) => {
          const tPct = data.total ? Math.round(data.correct / data.total * 100) : 0;
          const tc = tPct >= 70 ? C.EMERALD : tPct >= 40 ? C.AMBER : C.CORAL;
          const topC = TOPIC_HUE[topic] || C.TEAL;
          return (
            <div key={topic} style={{ display: "grid", gridTemplateColumns: "170px 1fr 65px 48px", alignItems: "center", gap: 14, padding: "9px 0", borderBottom: `1px solid ${C.navBdr(isDark)}` }}>
              <div>
                <div className="jakarta" style={{ fontSize: 13, color: C.primary(isDark), fontWeight: 500, marginBottom: 1 }}>{topic}</div>
                <div className="mono" style={{ fontSize: 9.5, color: topC, letterSpacing: ".08em" }}>{data.correct}/{data.total}</div>
              </div>
              <div style={{ height: 6, borderRadius: 3, overflow: "hidden", background: isDark ? "rgba(255,255,255,.07)" : "rgba(20,30,80,.06)" }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${tPct}%` }} transition={{ duration: .8, ease: [.22, 1, .36, 1] }} style={{ height: "100%", background: tc, borderRadius: 3 }} />
              </div>
              <div className="mono" style={{ fontSize: 11.5, color: C.secondary(isDark), textAlign: "right" }}>{data.correct}/{data.total}</div>
              <div className="jakarta" style={{ fontSize: 12.5, fontWeight: 700, color: tc, textAlign: "right" }}>{tPct}%</div>
            </div>
          );
        })}
      </div>

      <motion.button whileHover={{ scale: 1.012 }} whileTap={{ scale: .98 }} onClick={() => { setReview(true); setRevQ(0); }} className="jakarta" style={{ width: "100%", padding: "15px", borderRadius: 11, cursor: "pointer", border: `1.5px solid ${C.tealBdr(isDark)}`, background: C.tealDim(isDark), fontWeight: 700, fontSize: 16, letterSpacing: ".1em", textTransform: "uppercase", color: C.TEAL }}>
        📋 &nbsp;REVIEW ALL ANSWERS
      </motion.button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  ROOT COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
export default function NDAGATMock() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => {
    const ob = new MutationObserver(() => setIsDark(document.documentElement.classList.contains("dark")));
    ob.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => ob.disconnect();
  }, []);

  const [attempted, setAttempted] = useState(() => {
    try { return JSON.parse(localStorage.getItem("nda-gat-mocks") || "[]"); }
    catch { return []; }
  });

  const [phase, setPhase] = useState("list");
  const [activeId, setActiveId] = useState(null);
  const [lastAnswers, setLastAnswers] = useState({});
  const activeMock = activeId ? MOCK_TESTS.find(m => m.id === activeId) : null;

  // Navigate to a phase and push browser history so back gesture works
  const nav = (p, id) => {
    window.history.pushState({ gatPhase: p, gatId: id !== undefined ? id : activeId }, "");
    setPhase(p);
    if (id !== undefined) setActiveId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Listen for browser/device back gesture (popstate)
  useEffect(() => {
    window.history.replaceState({ gatPhase: "list" }, "");
    const handlePopState = (e) => {
      if (e.state && e.state.gatPhase !== undefined) {
        setPhase(e.state.gatPhase);
        if (e.state.gatId !== undefined) setActiveId(e.state.gatId);
      } else {
        setPhase("list");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const submitExam = useCallback(answers => {
    setLastAnswers(answers);
    const n = [...new Set([...attempted, activeId])];
    setAttempted(n);
    try { localStorage.setItem("nda-gat-mocks", JSON.stringify(n)); } catch { }
    nav("result");
  }, [activeId, attempted]);

  const Orbs = () => (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle,rgba(10,191,188,.09) 0%,transparent 70%)", top: -130, left: -130, filter: "blur(50px)" }} />
      <div style={{ position: "absolute", width: 460, height: 460, borderRadius: "50%", background: "radial-gradient(circle,rgba(108,99,255,.07) 0%,transparent 70%)", bottom: -100, right: -100, filter: "blur(50px)" }} />
      <div style={{ position: "absolute", width: 340, height: 340, borderRadius: "50%", background: "radial-gradient(circle,rgba(255,107,107,.05) 0%,transparent 70%)", top: "45%", right: "8%", filter: "blur(60px)" }} />
    </div>
  );

  return (
    <div className="def-bg" style={{ minHeight: "100vh", background: C.pageBg(isDark), color: C.primary(isDark), fontFamily: "'Plus Jakarta Sans',sans-serif", transition: "background .4s,color .3s", position: "relative" }}>
      <style>{CSS}</style>
      <Orbs />



      {/* Main */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: `calc(var(--app-header-height, 64px) + 16px) 26px 80px`, position: "relative", zIndex: 1 }}>
        {phase === "list" && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26, flexWrap: "wrap", gap: 14 }}>
            <div>
              <h2 className="jakarta" style={{ fontWeight: 800, fontSize: "clamp(1.2rem,3vw,1.75rem)", color: C.primary(isDark), margin: 0 }}>
                Select a <span className="shimmer">GAT Mock Test</span>
              </h2>
              <p className="jakarta" style={{ fontSize: 13.5, color: C.secondary(isDark), marginTop: 5 }}>
                {CONFIG.TOTAL_TESTS} full-length tests · NDA pattern · {CONFIG.TOTAL_QUESTIONS} questions · {CONFIG.DURATION_MINUTES} minutes
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 18px", borderRadius: 10, background: `linear-gradient(90deg,${C.emeraldDim(isDark)},${C.tealDim(isDark)})`, border: `1px solid ${C.emeraldBdr(isDark)}` }}>
              <span style={{ fontSize: 16 }}>⭐</span>
              <span className="jakarta" style={{ fontWeight: 700, fontSize: 14.5, letterSpacing: ".05em", color: C.EMERALD }}>{attempted.length} / {CONFIG.TOTAL_TESTS} Completed</span>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {phase === "list" && (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }}>
              <MockListPage isDark={isDark} onSelect={id => nav("intro", id)} attempted={attempted} />
            </motion.div>
          )}
          {phase === "intro" && activeMock && (
            <motion.div key="intro" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: .34, ease: [.22, 1, .36, 1] }}>
              <IntroPage mt={activeMock} isDark={isDark} onStart={() => nav("exam")} onBack={() => window.history.back()} />
            </motion.div>
          )}
          {phase === "exam" && activeMock && (
            <motion.div key="exam" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .28 }}>
              <ExamPage mt={activeMock} isDark={isDark} onSubmit={submitExam} />
            </motion.div>
          )}
          {phase === "result" && activeMock && (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .34, ease: [.22, 1, .36, 1] }}>
              <ResultPage mt={activeMock} answers={lastAnswers} isDark={isDark} onRetake={() => nav("intro")} onBack={() => window.history.back()} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}