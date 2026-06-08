import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaMoon, FaSun, FaCheckCircle, FaClock,
  FaTrophy, FaRedo, FaHome, FaShieldAlt,
  FaStar, FaFlag, FaGlobe, FaArrowRight
} from "react-icons/fa";

// ============================================================
// MOCK TEST DATA
// Added unique vibrant gradients for every single card
// ============================================================
const ALL_TESTS = [
  {
    id: 1, title: "Mock Test 1", topic: "Mix Questions",
    gradient: "from-amber-500 via-orange-500 to-red-500",
    questions: [
    {
    id: 1,
    question: "Cattle rustling refers to:",
    options: ["Infertile cattle of no use to man", "Poaching", "Theft of cattle", "Stray cattle"],
    answer: 2
  },
  {
    id: 2,
    question: "Which of the following ecosystems are not managed humans?",
    options: ["Urban parks", "National parks", "Farms", "Plantations"],
    answer: 1
  },
  {
    id: 3,
    question: "Artemisia, one of the most anti-malarial drugs used to-day, is extracted from:",
    options: ["Neem tree", "Wormwood plant", "Cinchona tree.", "Neem and cinchona tree."],
    answer: 1
  },
  {
    id: 4,
    question: "In a mountainous terrain, rich biodiversity is found in areas located at",
    options: ["lower latitudes and higher altitudes", "Higher latitudes and lower altitude", "lower latitudes and lower altitudes", "Higher latitudes and higher altitudes"],
    answer: 2
  },
  {
    id: 5,
    question: "Which of the following metals are present in haemoglob in and chlorophyll, respectively?",
    options: ["Fe and Mg", "Fe and Zn", "Mg and Zn", "Zn and Mg"],
    answer: 0
  },
  {
    id: 6,
    question: "Which one of the following is the softest?",
    options: ["Sodium", "Aluminium", "Iron", "Copper"],
    answer: 0
  },
  {
    id: 7,
    question: "Which one of the following petroleum refinery products has the lowest boiling point?",
    options: ["Kerosene", "Diesel", "Gasoline", "Lubricating oil"],
    answer: 2
  },
  {
    id: 8,
    question: "Consider the following statements regarding the properties and uses of glass wool. I. Glass wool has tensile strength greater than steel. II. Glass wool is fire proof. III. Glass wool has high electrical conductivity and absorbs moisture. IV. Glass wool is used to prepare fibre glass. Which of the statements given above are correct?",
    options: ["I and II", "I, II and IV", "II and IV", "I, III and IV"],
    answer: 1
  },
  {
    id: 9,
    question: "A close bottle containing water at room temperature was taken to the Moon and then the lid is opened. The water will",
    options: ["freeze", "boil", "decompose into oxygen and hydrogen", "not change at all"],
    answer: 0
  },
  {
    id: 10,
    question: "Vermicompost is an/a",
    options: ["inorganic fertilizer", "toxic substance", "organic bio fertilizer", "synthetic fertilizer"],
    answer: 2
  },
  {
    id: 11,
    question: "Match the following lists. List I (Agent) : A. Arsenic, B. Fluoride, C. Dust, D. Noise. List II (Disease) : 1. Fluorosis, 2. Melanosis, 3. Presbycusis, 4. Sillicosis. Codes A B C D:",
    options: ["3 1 4 2", "3 4 1 2", "2 1 4 3", "2 4 1 3"],
    answer: 2
  },
  {
    id: 12,
    question: "Which one of the following gases is supporter of combustion?",
    options: ["Hydrogen", "Nitrogen", "Carbon dioxide", "Oxygen"],
    answer: 3
  },
  {
    id: 13,
    question: "Which one among the following is an example of chemical change?",
    options: ["The melting of an ice cube", "The boiling of gasoline", "The frying of an egg", "Attraction of an iron nail to a magnet"],
    answer: 2
  },
  {
    id: 14,
    question: "The hormone that contains iodine is",
    options: ["thyroxine", "testosterone", "insulin", "adrenaline"],
    answer: 0
  },
  {
    id: 15,
    question: "An example of an alkaloid is",
    options: ["is omagnolol", "psoralen", "magnolol", "papaverine"],
    answer: 3
  },
  {
    id: 16,
    question: "L-dopa is a drug that is used to treat",
    options: ["TB", "cancer", "Parkinson's disease", "malaria"],
    answer: 2
  },
  {
    id: 17,
    question: "Who gave the first evidence of the bigbang theory?",
    options: ["Edwin Hubble", "Albert Einstein", "S Chandrasekhar", "Stephen Hawking"],
    answer: 0
  },
  {
    id: 18,
    question: "Fat can be separated from milk in a cream separation because of",
    options: ["cohesive force", "gravitational force", "centrifugal force", "centripetal force"],
    answer: 2
  },
  {
    id: 19,
    question: "Which one of the following statements is correct?",
    options: ["The angle of contact of water with glass is acute while that of mercury with glass is obtuse", "The angle of contact of water with glass is obtuse, while that of mercury with glass is acute", "Both the angle of contact of water with glass and that of mercury with glass are acute", "None of the above"],
    answer: 0
  },
  {
    id: 20,
    question: "The time period of a simple pendulum having a spherical wooden bob is 2 s. If the bob is replaced by a metallic one twice as heavy, the time period will be",
    options: ["more than 2 s", "2s", "1 s", "less than 1 s"],
    answer: 1
  },
  {
    id: 21,
    question: "A device, which is used in our TV set, computer, radio set for storing the electric charge, is",
    options: ["resistor", "inductor", "capacitor", "conductor"],
    answer: 2
  },
  {
    id: 22,
    question: "You are asked to jog in a circular track of radius 35 m. Right one complete round on the circular track, your displacement and distance covered by you respectively",
    options: ["zero and 220 m", "220 m and zero", "zero and 110 m", "110 m and 220 m"],
    answer: 0
  },
  {
    id: 23,
    question: "Statement I: When a gun is fired it recoils, i.e., it pushes back, with much less velocity than the velocity of the bullet. Statement II: Velocity of the recoiling gun is less because the gun is much heavier than the bullet.",
    options: ["Both the statement I are individually true and statement II is the correct explanation of statement I", "Both the statement I are individually true and statement II is not the correct explanation of statement I", "Statement I is true and Statement II is false", "Statement I is false and Statement II is true."],
    answer: 0
  },
  {
    id: 24,
    question: "As a metal brick, thrown into a deep lake, sinks deeper and deeper, the buoyant force acting on it",
    options: ["Increases", "Decreases", "Vanishes at a particular depth", "Remains constant"],
    answer: 3
  },
  {
    id: 25,
    question: "The current drawn in amperes by 750 W electric iron when operated at 220 V is",
    options: ["0.34", "0.29", "2.90", "3.41"],
    answer: 3
  },
  {
    id: 26,
    question: "Which of the following is not a part of the Sun's atmosphere?",
    options: ["Chromospheres", "Photosphere", "Biosphere", "Corona"],
    answer: 2
  },
  {
    id: 27,
    question: "Rectangular strips of two metals A and B are riveted to make a bimetal strip. A. has higher expansively than B. When the bimetal strip is heated it",
    options: ["Remains unaffected", "Bends with A on the convex side", "Bends with B on the convex side", "Gets unriveted"],
    answer: 1
  },
  {
    id: 28,
    question: "In an electric circuit, the fuse wire should be 1. Always connected in the live (phase) wire 2. Made of a material of low melting point 3. Made of tungsten. Which of the above statements/are correct?",
    options: ["1", "1,2", "2,3", "1,2,3"],
    answer: 1
  },
  {
    id: 29,
    question: "Which one of the following statements in not correct?",
    options: ["The Vice-President of India holds office for a period of five years", "The Vice-President of India can be removed by a simple majority of votes passed in the Rajya Sabha only", "The Vice-President of India continues to be in office even after the expiry of his term till his successor takes over", "The Supreme Court of India has to look into all disputes with regard to the election of the Vice-President of India"],
    answer: 1
  },
  {
    id: 30,
    question: "Consider the following statements 1. The Union Executive consists of the President and the Council of Ministers with the Prime Minister as the head. 2. The President may, by writing under his hand addressed to the Vice-President, resign his office. 3. Executive power of the Union is vested in the Prime Minister. Which of the statements given above is/are correct?",
    options: ["1 and 3", "2 and 3", "1, 2 and 3", "Only 2"],
    answer: 3
  },
  {
    id: 31,
    question: "Consider the following statements 1. The Chairman and the Members of the UPSC are appointed by the President. 2. The Chairman and the Members of the are eligible for further employment under the Government. Which of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 32,
    question: "Who among the following recommends to the Parliament for the abolition of the Legislative Council in a State?",
    options: ["The President of India", "The Governor of the concerned State", "The Legislative Council of the concerned State", "The Legislative Assembly of the concerned State"],
    answer: 3
  },
  {
    id: 33,
    question: "The function of a Protem Speaker is to",
    options: ["conduct the proceeding of the House in the absence of the Speaker", "officiate as Speaker when the Speaker is unlikely to be elected", "swear members and hold charge till a regular Speaker is elected", "scrutinize the authenticity of the election certificates of members"],
    answer: 2
  },
  {
    id: 34,
    question: "What are the 'new issues that dominate the middle class led social agenda today? (Based on passage)",
    options: ["Price rise, progressive taxation and the Indo-USA nuclear deal", "Acute deprivation, malnourishment and famines", "Dowry deaths, gender inequalities and price rise", "Illiteracy, poverty and in fart mortality"],
    answer: 0
  },
  {
    id: 35,
    question: "Which one among the following is not correct? A special category state invariably",
    options: ["is a border State", "has harsh terrain", "has low literacy rate", "has poor infrastructure"],
    answer: 3
  },
  {
    id: 36,
    question: "Which of the following Committees are the Committees of Parliament? 1. Public Accounts Committee 2. Estimates Committee 3. Committee on Public Undertakings",
    options: ["1 and 2", "1 and 3", "2 and 3", "1, 2 and 3"],
    answer: 3
  },
  {
    id: 37,
    question: "While a proclamation of emergency is in operation the duration of the Lok Sabha can be extended for a period",
    options: ["not exceeding three months", "not exceeding nine-months", "of one year at a time", "of two years at a time"],
    answer: 2
  },
  {
    id: 38,
    question: "The Instrument of Instructions contained in the Government of India Act, 1935 has been incorporated in the Constitution of India in the year 1950 as",
    options: ["Fundamental Rights", "Directive Principles of State Policy", "Extent of Executive Power of State", "Conduct of business of the Government of India"],
    answer: 1
  },
  {
    id: 39,
    question: "The Constituent Assembly of India convened to prepare the Constitution of India appointed a sub- committee headed by Gopinath Bordoloi. Which of the following recommendations was/were made by the committee? 1. Fifth Schedule... 2. Constitution of District Councils... 3. Sixth Schedule... 4. Demarcation of territories...",
    options: ["Only 1", "1, 2 and 3", "2 and 3", "Only 4"],
    answer: 3
  },
  {
    id: 40,
    question: "The Judge of the High Courts in India is administered oath of office by",
    options: ["the Chief Justice of the High Court", "the Governor of the State", "the President of India", "the Chief Justice of India"],
    answer: 1
  },
  {
    id: 41,
    question: "Which of I the following statements about Indian Judiciary is not correct?",
    options: ["The Constitution of India has not provided for double system of courts as in the United States", "The organization of the subordinate judiciary in India varies slightly from State to State", "Every State in India has separate High Court", "The Supreme Court has issued direction to constitute an All India Judicial Service to bring about uniformity in designation of officers in criminal and civil side"],
    answer: 2
  },
  {
    id: 42,
    question: "Consider the following statements: 1. National Human Rights Commission of India can enquire into complaints relating to fake encounters 2. Its reviews on acts of terrorism have been challenged in the Supreme Court",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 43,
    question: "Which of the following programme was launched for the welfare of minorities in 2006",
    options: ["Prime Minister's New 15-Point", "Prime Minister's New 20-Point", "Prime Minister's New 10-Point", "Prime Minister's New 5-Point"],
    answer: 0
  },
  {
    id: 44,
    question: "One of the following is not the function of the municipalities under 74th Amendment",
    options: ["Construction of buildings", "Economic and social planning", "Water supply", "Fisheries"],
    answer: 3
  },
  {
    id: 45,
    question: "Match the following List I (Disease) List II (Part of Human Body Affected) A. Conjunctivities 1. Eyes B. Dermatitis 2. Joints C. Gout 3. Skin D. Meningitis 4. Spinal cord. Codes A B C D",
    options: ["2 4 1 3", "1 3 2 4", "2 3 1 4", "1 4 2 3"],
    answer: 1
  },
  {
    id: 46,
    question: "Which one among the following kinds of organisms resides in the roots of pulse plants to do nitrogen fixation?",
    options: ["Bacteria", "Fungi", "Protozoa", "Virus"],
    answer: 0
  },
  {
    id: 47,
    question: "Which chamber of human heart pumps fully oxygenated blood to aorta and thence to The body?",
    options: ["Right auricle", "Left auricle", "Right ventricle", "Left ventricle"],
    answer: 3
  },
  {
    id: 48,
    question: "Which one of the following is a freeliving bacterium that helps in nitrogen fixation in soil?",
    options: ["Azotobacter", "Anabaena", "Azolla", "Nostoc"],
    answer: 0
  },
  {
    id: 49,
    question: "Quinine is a drug used in the treatment of malaria. From which part of the plant it is obtained?",
    options: ["Roots", "Stem", "Bark", "Leaves"],
    answer: 2
  },
  {
    id: 50,
    question: "Consider the following statements 1. A person with myopia can see distant objects distinctly but cannot see nearby objects clearly. 2. A person with hypermetropia cannot see distant objects clearly. 3. A person with presbyopia can see nearby objects without corrective glasses. Which of the statements given above is/are not correct?",
    options: ["1,2 and 3", "1 and 2", "1 and 3", "Only 3"],
    answer: 0
  },
  {
    id: 51,
    question: "Dead organs are generally stored in formalin. Formalin is because it acts as a disinfectant which is due to the presence of formaldehyde",
    options: ["aqueous ferrous sulphate", "aqueous formaldehyde", "aqueous formic acid", "aqueous feme alum"],
    answer: 1
  },
  {
    id: 52,
    question: "To suspect HIV/AIDS in a young individual, which one among the following symptoms is mostly associated with?",
    options: ["Long standing jaundice and chronic liver disease", "Severe anaemia", "Chronic diarrhoea", "Severe persistent headache"],
    answer: 3
  },
  {
    id: 53,
    question: "Which one among the following statements about blood transfusion is correct? Blood group B can give blood to",
    options: ["blood Group B and receive from Group AB", "blood Groups B and AB and receive from Group B", "blood Groups B and AB and receive from Group A", "blood Group O and receive from Group B"],
    answer: 1
  },
  {
    id: 54,
    question: "Deficiency of which of the following elements is responsible for weakening of bones? 1. Calcium 2. Phosphorus 3. Nitrogen 4. Carbon",
    options: ["1 and 2", "Only 1", "1, 2 and 3", "Only 4"],
    answer: 0
  },
  {
    id: 55,
    question: "Which one among the following cattle breed produces highest amount of milk?",
    options: ["Brown Swiss", "Holstein", "Dutch belted", "Blaarkop"],
    answer: 1
  },
  {
    id: 56,
    question: "Which one of the following vitamins helps in clotting of blood?",
    options: ["Vitamin-A", "Vitamin-B6", "Vitamin-D", "Vitamin K"],
    answer: 3
  },
  {
    id: 57,
    question: "The 11th Five Year Plan strategy to raise agricultural output envisages which of the following? 1. Greater attention to land reforms. 2. Double the rate of growth of irrigated area. 3. Promote animal husbandry and fishery 4. Interest free credit to the farmers.",
    options: ["1 and 3", "2 and 3", "1, 2 and 3", "2 and 4"],
    answer: 2
  },
  {
    id: 58,
    question: "National income ignores",
    options: ["sales of a firm", "salary of employees", "exports of the IT sector", "sale of land"],
    answer: 3
  },
  {
    id: 59,
    question: "FDI in Multi-Brand Retail Trade (MBRT) in all products is now permitted in India subject to 1. a ceiling of 51% 2. minimum amount to be brought in as FDI by the foreign investor is US $100 million. 3. atleast 50% of the procurement of manufactured/ processed products should be sourced from 'small industries'. 4. retail sales locations set-up only in cities with a population of more than 10 lakh.",
    options: ["1, 2, 3 and 4", "1 and 4", "Only 2", "1, 2 and 4"],
    answer: 3
  },
  {
    id: 60,
    question: "Which bank is limited to the needs of agriculture and rural finance?",
    options: ["SBI", "NABARD", "IFC", "RBI"],
    answer: 1
  },
  {
    id: 61,
    question: "A market in which there are large numbers of sellers of a particular product, but each seller sells somewhat differentiated but close products is termed as",
    options: ["Perfect competition", "Monopoly", "Monopolistic competition", "Oligopoly"],
    answer: 2
  },
  {
    id: 62,
    question: "NABARDs primary role is:",
    options: ["to provide term loans to state cooperative banks", "to assist state governments for share capital contribution", "to act as a refinance institution", "all of these"],
    answer: 1
  },
  {
    id: 63,
    question: "The abnormal increase in buffer stock of FCI in recent times is due to:",
    options: ["as dries of bumper harvest", "procurement prices are above market prices", "additional storage facility created by FCI", "transport bottlenecks in wheat producing regions"],
    answer: 1
  },
  {
    id: 64,
    question: "Amniocentesis is legally banned because:",
    options: ["it affects the health of the mother", "it harms the foetus", "it causes the spread of AID Sran", "it is used for the purpose of selection of the sex of the foetus"],
    answer: 3
  },
  {
    id: 65,
    question: "It is often argued that population growth is not merely a question of numbers but that of the age composition of population:",
    options: ["more numbers will inevitably mean more production", "more people in the productive age group means net addition to wealth", "the nature of public expenditure on services is determined by the composition of the population", "none of the above"],
    answer: 1
  },
  {
    id: 66,
    question: "It has been estimated that rural poverty has increased after the launching of the New Economic Policy (1991). Which of the following factors may not be responsible for this?",
    options: ["Reduction in fertilizer subsidy", "Reduction in development expenditure", "Increase in the issue price of items under Public Distribution System (PDS)", "Contract farming"],
    answer: 3
  },
  {
    id: 67,
    question: "It is alleged that industrial sickness is sometimes engineered by owners promoters for ulterior motives. Which of the following not an internal factor for such sickness?",
    options: ["Mismanagement", "Diversion of funds", "Technological obsolescence", "Wrong dividend policy"],
    answer: 2
  },
  {
    id: 68,
    question: "the index is",
    options: ["a combination of longevity and literacy", "a composite of standard of living and health indices", "an index of cost of living", "a composite of annual inflation and unemployment rate"],
    answer: 3
  },
  {
    id: 69,
    question: "Who among the following had founded the Theosophical Society in the United States of America?",
    options: ["Swami Dayanand Saraswati", "Madam Blavatsky", "Madam Cama", "Lala Hardayal"],
    answer: 1
  },
  {
    id: 70,
    question: "What is the correct sequence of the following events? 1. Bardoli Satyagraha 2. Rajkot Satyagraha 3. Champaran Satyagraha 4. Nagpur Satyagraha",
    options: ["1, 2, 4, 3", "4, 3, 1, 2", "3, 1, 4, 2", "3, 4, 1, 2"],
    answer: 3
  },
  {
    id: 71,
    question: "The Ashtadhyayi of Panini, the Mahabhasya of Patanjali and the Kashika Vritti of Jayaditya deal with",
    options: ["Principles of Law", "Principles of Phonetics", "Principles of Grammar", "Principles of Linguistics"],
    answer: 2
  },
  {
    id: 72,
    question: "Which one of the following statements regarding Harappan civilisation is correct?",
    options: ["The standard Harappan seals were made of clay", "The inhabitants of Harappa had neither knowledge of copper nor bronze", "The Harrapan civilisation was rural based", "The inhabitants of Harappan grew and used cotton"],
    answer: 2
  },
  {
    id: 73,
    question: "Which among the following are the five principles of peaceful co-existence of Panch sheel as outlined by Jawaharlal Nehru?",
    options: ["Mutual respect, military collaboration, economic collaboration, de-colonisation and territorial integrity", "Mutual respect for each other territorial integrity and sovereignty, non-aggression, non-interference, equality and mutual benefit and peaceful co-existence", "Peaceful co-existence, economic collaboration cultural interaction, territorial integrity and decolonization", "Disarmament, peaceful co-existence, economic collaboration, cultural interaction and territorial integrity"],
    answer: 1
  },
  {
    id: 74,
    question: "Which of the following statements relating to the Non-Alignment Movement is/are not correct? 1. Non-alignment came to symbolise the struggle... 2. Non-alignment advanced the process of democratisation... 3. Military alliances formed a major part of non-alignment.",
    options: ["1 and 2", "2 and 3", "Only 3", "Only 1"],
    answer: 2
  },
  {
    id: 75,
    question: "Which of the following statements regarding the American Revolution is/are correct? 1. The American Revolution was a conflict between British settlers and native Americans. 2. The Americans refused to pay taxes imposed by the British Parliament in which the Americans had no representation.",
    options: ["Only 1", "Only 2", "1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 76,
    question: "Which one among the following was not true about the Kerala king, Marthanda Verma?",
    options: ["He ruled over Travancore", "He subdued the feudatories", "He gave heavy bribes to the European officers to maintain peace", "He organised a strong modern army"],
    answer: 2
  },
  {
    id: 77,
    question: "The Viceregal Lodge at Shimla is a well known ancient monument. Which of the following statements about the monument are correct? 1. The Lodge was built by 17th Viceroy... 2. The present shape... 3. It is famous for holding three meetings...",
    options: ["1, 2 and 3", "2 and 3", "1 and 3", "1 and 2"],
    answer: 2
  },
  {
    id: 78,
    question: "Which one among the following principles was not propagated by the Theosophical Society?",
    options: ["Belief in Karma and Rebirth", "Belief in Universal Brotherhood and Humanity", "Belief in Vedantic Philosophy", "Belief in the Eradication of Untouchability"],
    answer: 3
  },
  {
    id: 79,
    question: "Which one among the following depicts the correct meaning of the term Tins-i-Kamil concerning crops in Mughal India?",
    options: ["Paddy crop", "Cash crop", "Coarse crop", "Crop grown,"],
    answer: 1
  },
  {
    id: 80,
    question: "Which of the following was/were not related to Buddha's life? 1. Kanthaka 2. Alara Kalama 3. Channa 4. Goshala Maskariputra",
    options: ["Only 1", "Only 4", "1 and 2", "3 and 4"],
    answer: 1
  },
  {
    id: 81,
    question: "Sangam literature formed a very important source for the reconstruction of the history of South India. It was written in",
    options: ["Tamil", "Kannada", "Telugu", "Malayalam"],
    answer: 0
  },
  {
    id: 82,
    question: "The only inscribed stone portrait of Emperor Ashoka has been found at",
    options: ["Sanchi", "Amaravati", "Kanaganahalli", "Ajanta"],
    answer: 2
  },
  {
    id: 83,
    question: "The ruins of the Vijayanagara at Hampi were brought to light in 1800 by",
    options: ["Colonel Colin Mackenzie", "Sir John Shore", "Andrew Fraser", "John Marshall"],
    answer: 0
  },
  {
    id: 84,
    question: "Which of the following is not a central tenet of Socialism?",
    options: ["Historical Materialism", "Dialectical Materialism", "Alienation and Class Struggle", "Individual Freedom"],
    answer: 2
  },
  {
    id: 85,
    question: "The hill station of Coonoor is located in which one of the followng states?",
    options: ["Karnataka", "Andhra Pradesh", "Kerala", "Tamil Nadu"],
    answer: 3
  },
  {
    id: 86,
    question: "Which one of the following pairs is not correctly matched? Country Currency",
    options: ["Brazil Reals", "China Yuan", "Mexico Pesos", "Thailand Ringgit"],
    answer: 3
  },
  {
    id: 87,
    question: "Leaching is the maximum in the soil type of",
    options: ["Laterite", "Red", "Regur", "Desert"],
    answer: 0
  },
  {
    id: 88,
    question: "The hill range that separates the State of Manipur from the State of Nagaland is known as",
    options: ["Arakan hills", "Patkai hills", "Barail hills", "Manipur hills"],
    answer: 2
  },
  {
    id: 89,
    question: "The concept of sustainable development relates to",
    options: ["consumption levels", "exhaustible resources", "social equity", "intergenerational equity"],
    answer: 3
  },
  {
    id: 90,
    question: "Which one of the following is a correct sequence in the increasing order of salinity concentration?",
    options: ["Gulf of California, Baltic Sea, Red Sea, North Sea", "Baltic Sea, North Sea, Gulf of California, Red Sea", "Red Sea, Gulf of California, North Sea, Baltic: Sea", "North Sea, Gulf of California, Baltic Sea, Red Sea"],
    answer: 1
  },
  {
    id: 91,
    question: "Which of the following three rivers of the peninsula India have the Amarkantak region as their source?",
    options: ["Narmada, Krishna Godavari", "Son, Mahanadi, Narmada", "Godavari, Krishna, Cauvery", "Chambal. Betwa, Luni"],
    answer: 1
  },
  {
    id: 92,
    question: "Statement I Most of the East flowing rivers over the Deccan plateau have deltas at their mouth. Statement II These rivers have courses through soft rocks of the Deccan plateau.",
    options: ["Both the statements are individually true and Statement II is the correct explanation of Statement I", "Both the statements are individually true but Statement II is not the correct explanation of Statement I", "Statement I is true but Statement II is false", "Statement I is false but Statement II is true"],
    answer: 2
  },
  {
    id: 93,
    question: "Match the following List I (Natural Vegetation of India) List II (Annual Rainfall Received) A. Tropical evergreen forests 1. 100-200 cm B. Tropical deciduous forests 2. Above 200 cm C. Tropical dry forests 3. Less than 50 cm D. Arid forests 4. Above 300 cm 5. 50-100 cm Codes A B C D",
    options: ["1 2 5 3", "4 3 1 5", "2 1 5 3", "2 1 3 4"],
    answer: 2
  },
  {
    id: 94,
    question: "Horse latitudes lie within the atmospheric pressure belts of",
    options: ["Polar high", "Equatorial low", "Sub-tropical high", "Sub-polar low"],
    answer: 2
  },
  {
    id: 95,
    question: "Which one among the following is not an important factor of climate of an area?",
    options: ["Latitude", "Longitude", "Altitude", "Distance from the sea"],
    answer: 1
  },
  {
    id: 96,
    question: "Which among the following cities of India will have mid day Sun exactly overhead only a year?",
    options: ["Delhi and Chennai", "Srinagar and Darjeeling", "Hyderabad and Kohima", "Nagpur and Kolkata"],
    answer: 1
  },
  {
    id: 97,
    question: "Statement I The planet Neptune appears blue in colour. Statement II The presence of methane gas in the atmosphere of Neptune is responsible for its colour",
    options: ["Both the statements are individually true and Statement II is the correct explanation of Statement I", "Both the statements are individually true but Statement II is not the correct explanation of Statement I", "Statement I is true but Statement II is false", "Statement I is false but Statement II is true"],
    answer: 0
  },
  {
    id: 98,
    question: "Which one among the following is not an igneous rock?",
    options: ["Granite", "Basalt", "Gabbro", "Gneiss"],
    answer: 3
  },
  {
    id: 99,
    question: "Oil is found in petroliferous rock. Which one among the following structures demonstrates an ideal trap?",
    options: ["Horizontal structure", "Fault structure", "Synclinal structure", "Anticlinal structure"],
    answer: 1
  },
  {
    id: 100,
    question: "Which one among the following is responsible for formation of Ozone Holes' in the stratosphere?",
    options: ["Benzopyrene", "Hydrocarbons", "Chloro Fluoro Carbons", "UV radiation"],
    answer: 0
  },
  {
    id: 101,
    question: "Chinook is a",
    options: ["cold wind in Europe in West Asia", "warm wind in North-America", "depression to South Africa", "None of these"],
    answer: 2
  },
  {
    id: 102,
    question: "Which of the following statements relating to Earthquakes is/are correct? 1. The point of origin of Earthquake is called epicenter. 2. The lines joining the places which were affected Earthquake at the same point of time are called homoseismal lines.",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 1
  },
  {
    id: 103,
    question: "Which one of the following is the correct chronological order of the Secretary Generals of the United Nations?",
    options: ["U Thant-K Waldheim-BB Ghali-K Annan", "K Waldheim-U Thant-BB Ghali-K Annan", "U Thant-K Waldheim-K Annan-B B Ghali", "K Waldheim-BB Ghali-U Thant-K Annan"],
    answer: 0
  },
  {
    id: 104,
    question: "Match the following List (Year) List II (UN's International Year) A. 2000-1. International Year of Ecotourism B. 2004-2. International Year of Microcredit C. 2005-3. International Year of Planet Earth D. 2008-4. International Year of Struggle a gainst Slavery and its Abolition. Codes A B C D",
    options: ["3 4 2 1", "1 4 2 3", "3 2 4 1", "1 2 4 3"],
    answer: 1
  },
  {
    id: 105,
    question: "Which one of the following feature films is official nominee for Oscar, 2008 from India?",
    options: ["Rock on", "Walu", "Drona", "Tare Jameen Par"],
    answer: 3
  },
  {
    id: 106,
    question: "Consider the following statements about a famous autobiographical narrative The author of the book is/was the head of one of India's leading business houses and a Member of Rajya Sabha. In the book he embraced principles in which the creation of wealth... Who among the following is the author of the book?",
    options: ["KK Birla", "Dhiru Bhai Ambani", "Jamshedji Tata", "LN Mittal"],
    answer: 2
  },
  {
    id: 107,
    question: "Consider the following statements about concordat 1. It is an agreement between the Roman Catholic Church and the state. 2. The President of Brazil did not sign a Concordat during the Pope Benedict XVI's visit to Brazil in 2007. 3. Concordat of 2009 was signed between the Holy See and Portugal. Which of the statements given above is/are correct?",
    options: ["1,2 and 3", "1 and 2", "Only 2", "1 and 3"],
    answer: 1
  },
  {
    id: 108,
    question: "The major thrust of Jawahar Rozgar Yojna (JRY) is on",
    options: ["removal of poverty among the Scheduled Castes in rural areas", "creating additional wage employment opportunities in rural areas", "creating employment opportunities in urban areas", "providing training to rural youth for self employment"],
    answer: 1
  },
  {
    id: 109,
    question: "Consider the following paragraph and identify the person referred to therein with the help of the code given below. After training under Ustad Abdul Rehman Khan of Patiala Gharana, he turned to Ustad Ghulam Mustafa Khan._Memories Come Alive' is his autobiography. He was awarded Dada Saheb Phalke Award.",
    options: ["SD Burman", "Bhupen Hazarika", "Manna Dey", "Bhimsen Joshi"],
    answer: 2
  },
  {
    id: 110,
    question: "Which one of the following is nuclearcapable submarinelaunched ballistic missile?",
    options: ["Sagarika", "Shourya", "Prithvi", "Nag"],
    answer: 2
  },
  {
    id: 111,
    question: "Along with goods manufactured using child labour, some of the developed countries have started to boycott goods manufactured in developing countries using 'sweat labour'. 'Sweat labour' implies goods produced by",
    options: ["female labourers at a very low wage", "labourers working in inhuman/unhealthy working conditions", "labourers working for more than eight hours a day without any break", "labourers where there is a wage discrimination between male and female labourers"],
    answer: 1
  },
  {
    id: 112,
    question: "Which of the following statements regarding Global-INK (Indian Network of Knowledge) is not correct?",
    options: ["It is an ICT (Information and Communication Technology) enabled platform for next generation knowledge management", "The network will serve as a strategic 'virtual think tank'", "The outcome target will be the germination of ideas on development and articulating and mapping out solutions through innovation and technological interventions", "The network is being developed by Reliance communication"],
    answer: 3
  },
  {
    id: 113,
    question: "The Indian Research Station 'Himadri' is located at",
    options: ["Siachen", "Darjeeling", "Arctic Region", "Antarctica"],
    answer: 2
  },
  {
    id: 114,
    question: "Which of the following statements is correct with regard to Yudh Abhyas?",
    options: ["It is an Indian military 'war game' with regard to Pakistan", "It is an Indian military exercise with Oman", "It is an Indian military exercise with Bhutan", "It is an Indian military exercise with US"],
    answer: 3
  },
  {
    id: 115,
    question: "The Indian Army undertook Operation Meghdoot to establish Indian control over",
    options: ["Sir Creek", "Siachen Glacier", "Alksai Chin", "Drass Sector"],
    answer: 2
  },
  {
    id: 116,
    question: "Which one among the following statements about Grigori Perelman is not correct?",
    options: ["He is a genius from Russia", "He rejected the offer of professorship in Princeton and Stanford University", "He works in the area of cosmology", "He has refused to accept the 'Fields Medal' and the 'Millennium Prize' recently"],
    answer: 2
  },
  {
    id: 117,
    question: "Which one among the following regarding G-20 is not correct?",
    options: ["A group of developed countries", "An integral part of the United Nations", "Outside the World Bank and IMF", "An offshoot of G-7"],
    answer: 0
  },
  {
    id: 118,
    question: "Carefully read the following passage and identify the person referred to in that Her best known works are The Golden Notebook, Memoirs of a Survivor and The Summer Before the Dark. She was the oldest recipient of the Nobel Prize in Literature.",
    options: ["Alice Munro", "Doris Lessing", "Herta Muller", "Elfriede Jelinek"],
    answer: 1
  },
  {
    id: 119,
    question: "Consider the following statements: 1. Government of India has recently upgraded the National Industrial Classification from NIC-1987 to NIC-2008. 2. NIC is an essential statistical standard for developing and maintaining comparable database according to economic activities. Which of the statements given above is/are correct?",
    options: ["1 only", "2 only", "Both land 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 120,
    question: "Consider the following statements about 'Project Mausam': 1. The Project was launched in June 2014 by the Ministry of External Affairs. 2. At the macro level, the project aims to reconnect and re-establish communications between countries of the Indian Ocean world... Which of the statements given above is/are correct",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 1
  }
    ]
  },
  {
    id: 2, title: "Mock Test 2", topic: "Mix Questions",
    gradient: "from-orange-500 via-red-500 to-rose-600",
    questions: [
      {
    id: 1,
    question: "Extant species are",
    options: ["Loss of species due to extinction of another species", "Those which are not extinct", "Threatened species", "Species undergoing mass extinctions."],
    answer: 1
  },
  {
    id: 2,
    question: "Match the items in List 1 with those in List II and select the correct answer from the codes given below:\nList I Ecosystem Services (Type):\nA. Supporting\nB. Provisioning\nC. Regulating\nD. Cultural\nList II Ecosystem service benefits:\n1. Recreational and aesthetic\n2. Adjusting climate, floods, water quality\n3. Soil formation, nutrient cycling\n4. Food, clean water, timber",
    options: ["1234", "2413", "3421", "4321"],
    answer: 2
  },
  {
    id: 3,
    question: "The rich biodiversity of India is under severe threat due to:\n1. Habitat destruction\n2. Degradation\n3. Fragmentation\n4. Overexploitation",
    options: ["1,2,3", "2,3,4", "1,3,4", "1,2, 3, 4"],
    answer: 3
  },
  {
    id: 4,
    question: "Asia's largest inland saltwater lagoon as well as world's largest breeding place for colonies of flamingoes, white-bellied sea eagles, jacanas and herons is",
    options: ["Bhittar kanika Wild Life Sanctuary", "Ranganathittu Wild Life Sanctuary", "Thattekad Bird Sanctuary", "Chilka Lake Bird Sanctuary"],
    answer: 3
  },
  {
    id: 5,
    question: "Which one of the following is involved for desalination of sea water?",
    options: ["Reverse osmosis", "Simple osmosis", "Use of sodium aluminium silicate as zeolite", "Use of ion selective electrodes"],
    answer: 0
  },
  {
    id: 6,
    question: "Which one of the following properties changes with valency?",
    options: ["Atomic weight", "Equivalent weight", "Molecular weight", "Density"],
    answer: 1
  },
  {
    id: 7,
    question: "Which one of the following is used as a mordant in dyeing and tanning industry?",
    options: ["Magnesium oxide", "Magnesium carbonate", "Magnesium chloride", "Magnesium sulphate"],
    answer: 3
  },
  {
    id: 8,
    question: "Which one among the following has been producing/can produce light by a chemical change?",
    options: ["Sun", "Moon", "Electric bulb", "Lightning and thunder"],
    answer: 0
  },
  {
    id: 9,
    question: "Which one among the following substances evolves heat when dissolved in water?",
    options: ["Potassium nitrate", "Sodium chloride", "Glucose", "Calcium oxide"],
    answer: 3
  },
  {
    id: 10,
    question: "The macro nutrients provided by inorganic fertilizer are",
    options: ["carbon, iron and boron", "magnesium, manganese and sulphur", "magnesium, zinc and iron", "nitrogen, phosphorus and potassium"],
    answer: 3
  },
  {
    id: 11,
    question: "Which one among the following gases readily combines with the haemoglobin of the blood?",
    options: ["Methane", "Nitrogen dioxide", "Carbon monoxide", "Sulphur dioxide"],
    answer: 2
  },
  {
    id: 12,
    question: "Iron sheet kept in moist air covered with rust. Rust is",
    options: ["an element", "a compound", "a mixture of iron and dust", "a mixture of iron, oxygen and water"],
    answer: 1
  },
  {
    id: 13,
    question: "Which of the following is not correct about Baking Soda?",
    options: ["It is used in soda acid fire extinguisher", "It is added for faster cooking.", "It is a corrosive base", "It neutralizes excess acid in the stomach"],
    answer: 2
  },
  {
    id: 14,
    question: "Catenation is the process of",
    options: ["formation of cations", "deposition of cations", "formation of long chains of identical atoms", "formation of covalent bonds"],
    answer: 2
  },
  {
    id: 15,
    question: "Cocaine is isolated from",
    options: ["opium", "cocoa", "cumin", "pepper"],
    answer: 1
  },
  {
    id: 16,
    question: "The state of hybridization of each carbon in the structure CH2=CH-CH=CH2 is",
    options: ["sp", "sp3", "sp2", "sp2d"],
    answer: 2
  },
  {
    id: 17,
    question: "A ray of light is incident on a plane mirror at an angle 30° with the normal at the point of incidence. The ray will be deviated from its incidence direction by what angle?",
    options: ["30°", "60°", "120°", "None of these"],
    answer: 2
  },
  {
    id: 18,
    question: "Which one of the following is not result of surface tension?",
    options: ["Vapour formation above the liquid surface", "Convex shape of liquid meniscus", "Liquid rising in a capillary", "Spherical shape of mercury fallen on the floor"],
    answer: 0
  },
  {
    id: 19,
    question: "Why are inner lining of hot water geysers made up of copper?",
    options: ["Copper has low heat capacity", "Copper has high electrical conductivity", "Copper does not react with steam", "Copper is good conductor of both heat and electricity"],
    answer: 2
  },
  {
    id: 20,
    question: "A liquid is kept in a regular cylindrical vessel upto a certain height. If this vessel is replaced by another cylindrical vessel having half the area of cross-section of the bottom, the pressure on the bottom will",
    options: ["remain unaffected", "be reduced to half the earlier pressure", "be increased to twice the earlier pressure", "be reduced to one-fourth the earlier pressure"],
    answer: 0
  },
  {
    id: 21,
    question: "Which type/types of pen uses/use capillary action in addition to gravity for flow of ink?",
    options: ["Fountain pen", "Ballpoint pen", "Gel pen", "Both ballpoint and gel pens"],
    answer: 0
  },
  {
    id: 22,
    question: "When an incandescent electric bulb glows",
    options: ["the electric energy is completely converted into light", "the electric energy is partly converted into light energy and partly into heat energy", "the light energy is converted into electric energy", "the electric energy is converted into magnetic energy"],
    answer: 1
  },
  {
    id: 23,
    question: "In an observation, a-particles, b-particles and g-rays have same energies. Their penetrating power in a given medium in increasing order will be",
    options: ["a, b, g", "b, g, a", "a, g, b", "b, a, g"],
    answer: 0
  },
  {
    id: 24,
    question: "As a metal brick, thrown into a deep lake, sinks deeper and deeper, the buoyant force acting on it",
    options: ["Increases", "Decreases", "Vanishes at a particular depth", "Remains constant"],
    answer: 3
  },
  {
    id: 25,
    question: "A neon sign emits red light which comes from",
    options: ["A red hot filament inside the glass tubing", "A luminous gas at low pressure", "A luminous red liquid", "The oxidation of neon"],
    answer: 1
  },
  {
    id: 26,
    question: "Which of the following is/are units of length?\n1. Nanometre\n2. Light year\n3. Astronomical Unit\n4. Parsec",
    options: ["Only 1", "1 and 2", "1,2, and 3", "All the four"],
    answer: 3
  },
  {
    id: 27,
    question: "Cobalt-60 is commonly used in radiation therapy because it emits",
    options: ["Alpha rays", "Beta rays", "Gamma rays", "X-rays"],
    answer: 2
  },
  {
    id: 28,
    question: "Cryogenic engines find applications in",
    options: ["Sub-marine propulsion", "Frost-free refrigerators", "Rocket technology", "Superconductivity"],
    answer: 2
  },
  {
    id: 29,
    question: "Who was the President of India at the time of proclamation of emergency in the year 1976?",
    options: ["V.V Giri", "Giani Zail Singh", "Fakhr-ud-din Ali Ahmad", "Shankar Dayal Sharma"],
    answer: 2
  },
  {
    id: 30,
    question: "Consider the following statements\n1. Ministry of Parliamentary Affairs constitute Consultative Committees of Members of both the Houses of Parliament.\n2. The main purpose of these Committees are to provide a forum for formal discussions between the Government and Members of Parliament on polices and programmes of the Government.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 31,
    question: "Department of Official Language (Raj Bhasha Vibhag) comes under which one of the following Ministries?",
    options: ["Ministry of Culture", "Ministry of Home Affairs", "Ministry of Human Resource Development", "Ministry of Information and Broadcasting"],
    answer: 1
  },
  {
    id: 32,
    question: "The Sachar Committee Report pertains to",
    options: ["Indian federalism", "Economic development of backward regions", "Indian Muslims", "OBC's"],
    answer: 2
  },
  {
    id: 33,
    question: "If the Prime Minister is a member of the Rajya Sabha",
    options: ["He/she has to get elected to the Lok Sabha within 6 months", "He/she can declare the government's policies only in the Rajya Sabha", "He/she cannot take part in the voting when a vote of no confidence is under consideration", "He/she cannot take part in the budget deliberation in the Lok Sabha"],
    answer: 2
  },
  {
    id: 34,
    question: "What is the minimum mandate of a democratic government? (Based on the given passage)",
    options: ["Respond to ongoing priorities in public criticism and threats to survival by decisive public action", "Respond to demands of middle class pressure groups on an urgent basis", "Preempt social agitations by enacting sensitive laws", "Attend to severity threats that threaten national sovereignty"],
    answer: 0
  },
  {
    id: 35,
    question: "Despite being a Republican State, India is a member of the Commonwealth of Nations whose head is the British Monarch. This is because",
    options: ["this membership does not affect the sovereign nature of the Indian Republic", "this membership only shows that the British ruled over India", "members of the association are sovereign and independent", "it is a symbol of the unity among the members of the association"],
    answer: 0
  },
  {
    id: 36,
    question: "Which of the following statements with respect to the judiciary in India is/are correct?\n1. Unlike in the United States, India has not provided for a double system of courts.\n2. Under the Constitution of India, there is a single integrated system of courts for the Union as well as the states.\n3. The organisation of the subordinate judiciary varies slightly from state to state.",
    options: ["Only 1", "1 and 2", "2 and 3", "All of these"],
    answer: 3
  },
  {
    id: 37,
    question: "With regard to the powers of the Rajya Sabha, which one among the following statements is not correct?",
    options: ["A money bill cannot be introduced in the Rajya Sabha", "The Rajya Sabha has no power either to reject or amend a money bill", "The Rajya Sabha cannot discuss the Annual Financial Statement", "The Rajya Sabha has no power to vote on the Demands for Grants"],
    answer: 2
  },
  {
    id: 38,
    question: "The Rights to Information means and includes\n1. Inspection of documents.\n2. Taking out files from office to any place desired by the applicant.\n3. Taking photograph of files.\n4. Obtaining information in tapes.",
    options: ["1 and 3", "1, 2 and 3", "2 and 4", "All of these"],
    answer: 0
  },
  {
    id: 39,
    question: "Consider the following statements\n1. The Anti-Defection Law bans an elected member from voting against the explicit mandate of his/her party.\n2. The Anti-Defection provisions do not apply if onethird of the members of a party disobey the mandate of the party and constitute themselves as a separate party.\nWhich of the statement(s) given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 40,
    question: "Match the following\nList I (Commission/Committee)\nA. Sachar Committee\nB. Srikrishna Commission\nC. Ranganath Misra Commission\nD. Nanavati Commission\nList II (Mandate)\n1. Anti-Sikh Riots, 1984\n2. Socio-economic and educational conditions of Muslims in india\n3. Bombay Communal Riots 1992\n4. Linguistic and religious minorities in India\nCodes: A B C D",
    options: ["2 3 4 1", "2 4 3 1", "1 4 3 2", "1 3 4 2"],
    answer: 0
  },
  {
    id: 41,
    question: "Which of the following principles is/are taken into consideration by the Speaker while recognising a parliamentary party or group?\n1. An association of members who have an organisation both inside and outside the House\n2. An association of members who shall have at least one-third of the total number of members of the House\n3. An association of members who have a distinct programme of parliamentary work",
    options: ["1, 2 and 3", "Only 1", "1 and 3", "2 and 3"],
    answer: 2
  },
  {
    id: 42,
    question: "Which among the following about the Rangarajan Panel Report on poverty estimation is/ are correct?\n1. The report states that three out of ten people in India are poor\n2. The report endorsed the Tendulkar committee suggestion on determining poverty line in India",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 43,
    question: "The National Human Rights Commission is a :",
    options: ["Constitutional body", "Extra-constitutional body", "Statutory body", "The result of Cabinet's resolution"],
    answer: 2
  },
  {
    id: 44,
    question: "The following is the head who looks after the welfare of the Persons with Disabilities:",
    options: ["Commissioner", "Director", "Director-General", "Chief Commissioner"],
    answer: 3
  },
  {
    id: 45,
    question: "Consider the following Enzymes and protein can be corelated with each other in the following ways\n1. All proteins are enzyme.\n2. All enzymes are protein.\n3. All enzymes are not protein.\n4. All proteins are not enzyme.\nWhich of the above are correct?",
    options: ["1 and 3", "2 and 4", "1, 2 and 3", "2, 3 and 4"],
    answer: 1
  },
  {
    id: 46,
    question: "Which of the following plants is not capable of manufacturing its own food?",
    options: ["Algae", "Mushroom", "Carrot", "Cabbage"],
    answer: 1
  },
  {
    id: 47,
    question: "Which one of the following is considered as the drug of last resort for human beings?",
    options: ["Penicillin", "Tetracycline", "Chloramphenicol", "Streptomycin"],
    answer: 2
  },
  {
    id: 48,
    question: "Primary source of vitamin-D for human beings is",
    options: ["citrus fruits", "green vegetables", "yeast", "sun"],
    answer: 3
  },
  {
    id: 49,
    question: "Which one of the following is not biodegradable?",
    options: ["Woollen mat", "Silver foil", "Leather bag", "Jute basket"],
    answer: 1
  },
  {
    id: 50,
    question: "What is the most conspicuous salient feature of people with 'Progeria'?",
    options: ["More hair on body", "Less immunity to opportunistic infections", "Faster rate of ageing", "Surfer from infertility"],
    answer: 2
  },
  {
    id: 51,
    question: "Which one among the following animal tissues transport hormones and heat and maintains water balance?",
    options: ["Connective tissue", "Muscular tissue", "Blood", "Nervous tissue"],
    answer: 2
  },
  {
    id: 52,
    question: "Which one among the following group of items contain only biodegradable items?",
    options: ["Wood, Grass, Plastic", "Wood, Grass, Leather", "Fruit peels, Lime juice, China clay cup", "Lime juice, Grass, Polystyrene cup"],
    answer: 1
  },
  {
    id: 53,
    question: "The pH of human blood is normally around",
    options: ["4.5-5.5", "5.5-6.5", "7.5-8.0", "8.5-9.0"],
    answer: 2
  },
  {
    id: 54,
    question: "Two strands of DNA are held together by",
    options: ["hydrogen bonds", "covalent bonds", "electrostatic force", "Van der Waals' forces"],
    answer: 0
  },
  {
    id: 55,
    question: "Which of the following statements is/are correct?\n1. Coronary artery supplies blood to heart muscles.\n2. Pulmonary vein supplies blood to lungs.\n3. Hepatic artery supplies blood to kidneys.\n4. Renal vein supplies blood to kidneys.",
    options: ["1, 2 and 3", "1 and 4 only", "2 and 4", "1, 3 and 4"],
    answer: 1
  },
  {
    id: 56,
    question: "Which one of the following vitamins is abundant in guava fruits?",
    options: ["Vitamin-A", "Vitamin-B12", "Vitamin-C", "Vitamin-D"],
    answer: 2
  },
  {
    id: 57,
    question: "By which one of the following years does the 11th Five Year Plan aim at achieving 10% rural tele-density in India from the present 1.9%?",
    options: ["2009", "2010", "2011", "2012"],
    answer: 1
  },
  {
    id: 58,
    question: "Which of the following statements is/are correct?\n1. If a country is experiencing increase in its per capita GDP, its GDP must necessarily be growing.\n2. If a country is experiencing negative inflation its GDP must be decreasing.",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 59,
    question: "Which of the following institutions was/were asked by the Government of India to provide official estimates of black (unaccounted) money held by Indians, both in India and abroad?\n1. National Institute of Public Finance and Policy.\n2. National Council of Applied Economic Research.\n3. National Institute of Financial Management.",
    options: ["Only 1", "1 and 2", "2 and 3", "All of these"],
    answer: 3
  },
  {
    id: 60,
    question: "The effect of a government surplus upon the equilibrium level of NNP [Net National Product] is substantially the same as",
    options: ["an increase in investment", "an increase in consumption", "an increase in saving", "a decrease in saving"],
    answer: 2
  },
  {
    id: 61,
    question: "Which of the following statements is/are true?\n1. If increase in demand and supply are of equal magnitude, the price will remain unchanged, but the equilibrium quantity will increase.\n2. If increase in demand is of greater magnitude than increase in supply, both equilibrium price and equilibrium quantity will increase.\n3. If increase in supply is of greater magnitude than increase in demand, equilibrium price will fall but equilibrium quantity will increase.",
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    answer: 3
  },
  {
    id: 62,
    question: "Consider the following statements in respect of the Comptroller and Auditor General (CAG):\n1. CAG is appointed by the President of India and can be removed only on grounds and procedure similar to those of a Supreme Court Judge\n2. The form in which accounts of the centre and states are to be kept is prescribed by CAG.\n3. Reports on the accounts of the states are submitted to the President who shall cause these to be placed before the Parliament.",
    options: ["1, 2 and 3", "1 and 2", "2 and 3", "1 and 3"],
    answer: 0
  },
  {
    id: 63,
    question: "Which of the following is not one of the features of the Special Economic Zones (SEZ) being set up for promoting exports?",
    options: ["The SEZ area will be treated as foreign territory for trade operations, duties and tariff.", "No license is required for import into the zone.", "Foreign workers will be allowed free entry without visa restrictions.", "There will be no routine examination by customs authorities of import-export cargo."],
    answer: 2
  },
  {
    id: 64,
    question: "Consider the following statements in relation to the National Investment Fund (NIF) 2006:",
    options: ["will consist of proceeds from disinvestment of government equity in PSUs.", "It would be maintained outside the Consolidated Fund of India.", "The Fund will be used to finance selected social sector schemes.", "Some portion of the Fund will also be utilized for investment in loss making PSUs."],
    answer: 3
  },
  {
    id: 65,
    question: "Reducing infant mortality helps control the growth of population by:",
    options: ["controlling repeated child birth to compensate for the mortality", "protecting the health of the mother", "increasing the gap between two births", "preventing the tendency to choose the sex of the prenatal child"],
    answer: 0
  },
  {
    id: 66,
    question: "Indian poverty is said to be predominantly rural. Yet the problem of urban poverty appears to have reached unmanageable proportions. The paradox is explained by:\nI. greater visibility of urban poverty\nII. migration of rural population to urban areas\nIII. seasonality of agricultural operations\nIV. the cycle of drought and floods",
    options: ["I above", "I & II", "I & IV", "1 and 3"],
    answer: 1
  },
  {
    id: 67,
    question: "Which of the following factors was primarily responsible for the delay in implementing the recommendations of the Disinvestment Commission?",
    options: ["Resistance from PSU employees", "Prolonged bearish sentiments in the stock market", "Differences among the coalition partners in government", "Delay in obtaining Parliamentary approval"],
    answer: 2
  },
  {
    id: 68,
    question: "Insider Trading is an offence under Indian laws. Who among the following will not, in the normal circumstances, beat focused of insider trading?",
    options: ["A financial journalist covering a company", "A director of the company", "An auditor of the company", "An employee of the company"],
    answer: 0
  },
  {
    id: 69,
    question: "In which one of the following cities, was the East India Association founded by Dadabhai Naoroji in 1866?",
    options: ["Paris", "London", "New York", "Tokyo"],
    answer: 1
  },
  {
    id: 70,
    question: "In which of the following years was the first Railway line between Bombay and Thane laid?",
    options: ["1853", "1854", "1856", "1858"],
    answer: 0
  },
  {
    id: 71,
    question: "The Doctrines of Non-Violence and Civil Disobedience' associated with Mahatma Gandhi were influenced by the works of",
    options: ["Churchill-Irwin-Tolstoy", "Ruskin-Tolstoy-Thoreau", "Thoreau-Humen-Shaw", "Cripps-Tolstov-Howes"],
    answer: 1
  },
  {
    id: 72,
    question: "Which one of the following inscriptions mentions Pulakesin II's military success against Harshavardhana?",
    options: ["Allahabad Pillar inscription", "Aihole inscription", "Damodarpur Copperplate inscription", "Bilsad inscription"],
    answer: 1
  },
  {
    id: 73,
    question: "Consider the following paragraph He was seriously injured in police lathi charge in Lahore during demonstrations against Simon Commission, for which he subsequently died in November, 1928. Later on, the British officer who was responsible for the lathi charge on him, was shot dead by Bhagat Singh and Rajguru.\nThe revolutionary referred to in the above paragraph is",
    options: ["Pandit Govind Ballabh Pant", "Lala Lajpat Rai", "Mangal Singh", "Motilal Nehru"],
    answer: 1
  },
  {
    id: 74,
    question: "Consider the following statements about Dr Ram Manohar Lohia\n1. He believed the Satyagraha without constructive work is like a sentence without a verb.\n2. He wrote his PhD thesis paper on the topic of Salt Satyagraha, focusing on Mahatma Gandhi's socioeconomic theory.\n3. He recognised that caste, more than class, was the huge stumbling block to India's progress.\nWhich of the statements give above is/are correct?",
    options: ["Only 1", "2 and 3", "1 and 3", "All of these"],
    answer: 3
  },
  {
    id: 75,
    question: "In addition to Macaulay's Minutes on Education, another landmark draft is also attributed to him. Identify the draft from the following.",
    options: ["Draft of Indian Penal Code", "Draft of Indian Forest Policy", "Draft of the Zamindari Abolition Act", "Draft of the Maritime Trade Policy"],
    answer: 0
  },
  {
    id: 76,
    question: "Which of the following was/were reason/reasons for the success of European trading companies in South India, during the 17th century?\n1. The presence of the Mughals in the South was not as much as in the North.\n2. The Vijayanagara kingdom had been overthrown in the late 16th century.\n3. The South had many small and weak states.",
    options: ["1, 2 and 3", "1 and 2", "2 and 3", "Only 1"],
    answer: 0
  },
  {
    id: 77,
    question: "Which of the statements given below about the Champaran Satyagraha is/are correct?\n1. It was related to Indigo plantations.\n2. It started because the European planters oppressed the Zamindars.",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 78,
    question: "Which one among the following statements is correct?",
    options: ["The Revolt of 1857 was not supported by the Nizam of Hyderabad", "Dinabandhu Mitra was the author of the book, Unhappy India", "The Sindhias of Gwalior gave shelter to the Rani of Jhansi", "Mangal Pandey led the Sepoys March to Delhi"],
    answer: 0
  },
  {
    id: 79,
    question: "Which one among the following statements is not true of the jajmani system?",
    options: ["It was a non-market exchange system", "It was practised in many villages and regions during the pre-colonial period", "It was introduced under pressure from the colonial regime", "It was incorporated into wider networks of exchange through which agricultural products and other goods circulated"],
    answer: 2
  },
  {
    id: 80,
    question: "Statement I: The Permanent Zamindari Settlement of land created a new class of landlords. Statement II: The new class of landlords became strong political allies of the British and were interested in the continuance of British dominion.",
    options: ["Both the statements are true and Statement II is the correct explanation of Statement I", "Both the statements are true, but Statement II is not the correct explanation of Statement I", "Statement I is true, but Statement II is false", "Statement I is false, but Statement II is true"],
    answer: 0
  },
  {
    id: 81,
    question: "Statement I: The economy of India in the 19th century came to a state of ruin under English East India Company. Statement II: English East India Company's acquisition of Diwani right led to the miseries of the peasants and those associated with the traditional handicrafts industry of India.",
    options: ["Both the statements are true and Statement II is the correct explanation of Statement I", "Both the statements are true, but Statement II is not the correct explanation of Statement I.", "Statement I is true, but Statement II is false.", "Statement I is false, but Statement II is true."],
    answer: 0
  },
  {
    id: 82,
    question: "Which one of the following statements about Rig Veda is not correct?",
    options: ["Deities were worshipped through prayer and sacrificial rituals", "The Gods are presented as powerful, who could be made to intervene in the world of men via the performance of sacrifices", "The Gods were supposed to partake of the offerings as they were consumed by the fire", "The sacrifices were performed in the temples"],
    answer: 3
  },
  {
    id: 83,
    question: "The Ghadar party, formed in the USA, was determined to start a revolt in India. Which among the following provinces did the party choose to begin its armed revolt?",
    options: ["Punjab", "Bengal", "United Provinces", "Bihar"],
    answer: 0
  },
  {
    id: 84,
    question: "Which of the following characteristics about the state of Travancore in 18th century Kerala is/are correct?\n1. Travancore was ruled by Marthanda Varma from 1729 to 1758.\n2. Travancore built a strong army and defeated the Dutch in 1741.\n3. Travancore was an important centre of learning.",
    options: ["1 and 2 only", "2 only", "1, 2 and 3", "1 only"],
    answer: 2
  },
  {
    id: 85,
    question: "Which one of the following places is famous for production of railways coaches?",
    options: ["Nasik", "Kapurthala", "Kanpur", "Kochi"],
    answer: 1
  },
  {
    id: 86,
    question: "In which one of the following islands of India is an active volcano found?",
    options: ["Car Nicobar Island", "Nancowry Island", "Barren Island", "Maya Bunder Island"],
    answer: 2
  },
  {
    id: 87,
    question: "High spring tides occur at new Moon and full Moon because the",
    options: ["Moon and Earth are at right angles", "Sun and Moon are at right angles", "Sun, Earth and the Moon are in straight line", "Sun and Earth are at right angles"],
    answer: 2
  },
  {
    id: 88,
    question: "Which continent of the world does not have a desert?",
    options: ["Australia", "Europe", "Asia", "North America"],
    answer: 1
  },
  {
    id: 89,
    question: "The jet streams are",
    options: ["wind systems with a pronounced seasonal reverse at a direction", "winds blowing from the subtropical highpressure belts towards the subpolar", "narrow meandering bands of swift winds which blow in the midlatitudes near the tropopause and encircle the globe", "winds blowing from the subpolar lowpressure belts towards the subtropical highpressure belts"],
    answer: 2
  },
  {
    id: 90,
    question: "Consider the following places of Kashmir region (1) Sri Nagar (2) Gilgit (3) Kargil (4) Banihal. Arrange the above place from North to South using the code given below",
    options: ["1, 2, 3, 4", "4, 3, 2, 1", "2, 3, 4, 1", "2, 1, 3, 4"],
    answer: 2
  },
  {
    id: 91,
    question: "Match the following List I (Region) with List II (Characteristic Vegetation)\nA. Selvas - 1. Mosses and Lichens\nB. Savanas - 2. Epiphytes\nC. Tundra - 3. Tropophytes\nD. Monsoon lands - 4. Grasses and trees",
    options: ["3 1 4 2", "3 4 1 2", "2 4 1 3", "2 1 4 3"],
    answer: 2
  },
  {
    id: 92,
    question: "The Earth revolves around the Sun in an elliptical path and the Sun is located at one focus of the ellipse. Imagine a situation in which the Earth goes around the Sun on a circular path. Which one among the following would result in under that situation?",
    options: ["It would not make and difference", "Difference between seasons will be reduced", "The earth would become very hot", "The Earth would become very cold"],
    answer: 1
  },
  {
    id: 93,
    question: "Which of the following statements regarding red soils of India is/are correct?\n1. The colour of the soil is red due to ferric oxide content.\n2. Red soils are rich in lime, humous and potash.\n3. They are porous and have friable structure.",
    options: ["Only 1", "1 and 3", "2 and 3", "1, 2 and 3"],
    answer: 1
  },
  {
    id: 94,
    question: "Renewable energy can be obtained from",
    options: ["Fossils", "Radioactive elements", "Biomass", "Natural gas"],
    answer: 2
  },
  {
    id: 95,
    question: "Logically, what does a continually rising air pressure indicate?",
    options: ["Advent of unsettled and cloudy weather", "Advent of a cyclone", "Fine and settled weather", "Fire and unsettled weather"],
    answer: 2
  },
  {
    id: 96,
    question: "The riverbank is weakest where the river turns. This is because water",
    options: ["gets concentrated on the inner bank of the turn, making it denser", "effectively bounces off the outer bank as it turns exerting an extra pressure on the bank", "flows faster as it turns", "reacts more effectively with the bank at a turn"],
    answer: 1
  },
  {
    id: 97,
    question: "Statement I: Tsunami is small in open ocean yet may be over 30 m high when it reaches a coastline. Statement II: Tsunamis have long wavelength and they travel across the open ocean at high speed. As they approach shore, the wavelength decreases and the wave height increases.",
    options: ["Both the statement I are individually true and statement II is correct explanation of statement I", "Both the statements are individually true but Statement II is not correct explanation of stamen I", "Statement I is true but statement II false.", "Statement I is false but statement II is true."],
    answer: 0
  },
  {
    id: 98,
    question: "The Karewas of Kashmir refers to which among the following types of deposits?",
    options: ["Aeolian and glacial", "Fluvial", "Lacustrine", "Volcanic"],
    answer: 2
  },
  {
    id: 99,
    question: "'Global Dimming' means",
    options: ["gradual increase of the temperature of ionosphere", "gradual loss of biodiversity hot spots", "gradual reduction in the amount of global direct irradiance at the Earth surface", "gradual increase in the melting of ice in polar regions"],
    answer: 2
  },
  {
    id: 100,
    question: "Satellite having the same orbital period as the period of rotation of the Earth about its ouwn axis is known as",
    options: ["polar satellite", "stationary satellite", "geostationary satellite", "INSAT"],
    answer: 2
  },
  {
    id: 101,
    question: "Which one of the following is depositional landform?",
    options: ["Stalagmite", "Lapis", "Sinkhole", "Cave"],
    answer: 0
  },
  {
    id: 102,
    question: "Match List I with List II and select the correct answer using the code given below the Lists:\nList I (Phenomenon) List II (Date)\nA. Summer solstice - 1. 21st June\nB. Winter solstice - 2. 22nd December\nC. Vernal Equinox - 3. 23rd September\nD. Autumnal Equinox - 4. 21st March",
    options: ["1 4 2 3", "1 2 4 3", "3 2 4 1", "3 4 2 1"],
    answer: 1
  },
  {
    id: 103,
    question: "Billy Doctxove, a member of the Elite Panel of ICC umpires belongs to which one of the following countries?",
    options: ["South Africa", "West Indies", "Australia", "New Zealand"],
    answer: 1
  },
  {
    id: 104,
    question: "Who among the following is the first man (after Bjorn Borg in 1990) to win the French Open and Wimbledon Singles Title back-to-back?",
    options: ["Rafael Nadal", "Roger Rederer", "John McEnroe", "Daniel Nestor"],
    answer: 0
  },
  {
    id: 105,
    question: "Which one of the following committees was constituted by Ministry of Human Resource Development Government of India, as per the direction of the Supreme Court of India to frame guidelines on student union election in colleges/ universities?",
    options: ["Moily Committee", "Lyngdoh Committee", "Sachar Committee", "Ganguly Committee"],
    answer: 1
  },
  {
    id: 106,
    question: "The acronym of which one of the following missile is perceived as the confluence of the two nations (India and Russia) represented by two rivers?",
    options: ["Astra", "Akash", "Prithvi", "BrahMos"],
    answer: 3
  },
  {
    id: 107,
    question: "The equipment SONAR is used to determine the",
    options: ["depth of the seabed", "intensity of an earthquake", "cruising altitude of an aircraft", "speed of a moving object"],
    answer: 0
  },
  {
    id: 108,
    question: "AVAHAN'-the Indian segment of Bill and Melinda Gates Foundation (BMGF) is engaged in the prevention of",
    options: ["dengue", "polio", "HIV/AIDS", "filariasis"],
    answer: 2
  },
  {
    id: 109,
    question: "Which one of the following is the solitary aircraft carrier of the Indian Navy that turns 50 in 2009, and has the distinction of being the oldest floating airfield in service?",
    options: ["INS Viraat", "INS Trishul", "INS Godavari", "INS Vikramaditya"],
    answer: 0
  },
  {
    id: 110,
    question: "Consider the following passage about a folk dance form of India. This dance is performed solo or in group of 3 or 4 females essentially on the occasion of worship of Goddess Manasa. As per mythology, Behula had to dance before the Goddess Manasa to get back her husband's (Lakhindar) life. The dancers while dancing leave their hair open. Another striking moment of this dance is dancing with Daa (sharp weapon used for sacrifice)and rotating of dancers' head in rapid circular motion, with open tresses. Which one of the following dance form is described above?",
    options: ["Padayani dance", "Deodhani dance", "Bagurumba dance", "Gaur dance"],
    answer: 1
  },
  {
    id: 111,
    question: "Mahatma Gandhi Rural Employment Guarantee Act makes a paradigm shift from the previous wage employment programmes by",
    options: ["focusing on all-round development of the rural people.", "providing wage employment in rural areas", "providing a statutory guarantee of wage employment.", "augmenting food security through wage employment in rural areas"],
    answer: 2
  },
  {
    id: 112,
    question: "The term used to describe the process by which an outsider, immigrant or subordinate group becomes indistinguishably integrated into the dominant host society, is knwon as",
    options: ["Accommodation", "Cultural imperialism", "Acculturation", "Adaptation"],
    answer: 2
  },
  {
    id: 113,
    question: "Consider the following information and identify from the code given below the legendary Hollywood actress who is also remembered as a champion for a number of charitable causes, notably the fight against AIDS. She appeared is more than 50 films and won three Oscars including one for her performance in 'Butterfield 8' and another for 'Who's Afraid of Virginia Woolf?' The Londonborn actress was a star at age 12, a bride and a divorcee at 18, a screen goddess at 19 and a widow at 26.",
    options: ["Ingrid Bergman", "Elizabeth Taylor", "Katharine Hepburn", "Nicole Kidman"],
    answer: 1
  },
  {
    id: 114,
    question: "Match the following\nList I (books) List II (Author)\nA. Bharathipura - 1. Kavery Nambisan\nB. A Street in Srinagar - 2. Shehan Karunatilaka\nC. Chinaman - 3. Chandrakanta\nD. The Story that must not be told - 4. UR Ananthamurthy",
    options: ["4 2 3 1", "1 2 3 4", "4 3 2 1", "1 3 2 4"],
    answer: 2
  },
  {
    id: 115,
    question: "The Treaty on Integrated Development of Mahakali River was signed between India and",
    options: ["Pakistan", "Nepal", "Bhutan", "Bangladesh"],
    answer: 1
  },
  {
    id: 116,
    question: "Consider the following statements about Malala Yousafzai\n1. In November, 2012, she was awarded with the Bravery Award by the World Peace and Prosperity Foundation.\n2. The United Nations declared 10th November as 'Malala Day' in honour of her contribution in the field of girls' education.\nWhich of the statement(s) given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 117,
    question: "Which one among the following was added in the year 2012 in the list of world heritage sites of the UNESCO?",
    options: ["Western Ghats", "Agra Fort", "Ajanta Caves", "Meenakshi Temple"],
    answer: 0
  },
  {
    id: 118,
    question: "Consider the following statements regarding Indian Ocean Rim Association\n1. The 13th Council of Ministers meeting of the Association was held in November 2013 in Perth.\n2. India was elected Chair of the Association from 2013 to 2015.\n3. There are twenty member nations in the Association.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "1 and 3", "All of these"],
    answer: 3
  },
  {
    id: 119,
    question: "Indian Navy commissioned its first Advanced Light Helicopter Squadron at Kochi in November 2013. What is the name of the helicopter?",
    options: ["Chetak", "Dhruv", "Rudra", "Cheetah"],
    answer: 1
  },
  {
    id: 120,
    question: "Consider the following statements about world's first Modern Slavery Bill, published in June 2014 by the British House of Commons:\n1. This is the first of its kind bill in Europe which specifically addresses slavery and trafficking in the 21st century.\n2. The Bill fixes the maximum sentence available for the most serious offenders up to 14 years.\nWhich of the statements given above is/are correct",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  }
    ]
  },
  {
    id: 3, title: "Mock Test 3", topic: "Mix Questions",
    gradient: "from-red-500 via-rose-500 to-pink-600",
    questions: [
      {
    id: 1,
    question: "The overfishing and destruction of the Great Banks the destruction of salmon runs on rivers having been dammed and the devastation of sturgeon fishery on the Columbia river in the northwest United States exemplify:",
    options: ["Resources depletion", "Overfishing and overpopulation", "Over population in companion animals", "Tragedy of the commons."],
    answer: 3
  },
  {
    id: 2,
    question: "A new pain killer stronger than morphine was found in the venom of:",
    options: ["Horse-shoe crab", "Krait", "Cone-snail", "Scorpion"],
    answer: 2
  },
  {
    id: 3,
    question: "Consider the following statements: 1. Eutrophication disrupts natural functioning of the ecosystem bringing about negative environmental effects. 2. Enhanced growth of the-phytoplankton and algal blooms leads to lack of oxygen in the water body resulting in severe reduction in fish and other animal populations. Which of the above statements are correct?",
    options: ["1, 2", "1 only", "2 only", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 4,
    question: "Consider the following statements: 1. Indian ministry of Environment and Forests proposes a 300 crore Cheetah Reproduction Project to translocate this exotic African species from Namibia to Palpur-Kuna Sanctuary in MP. 2. As per the proposal each cheetah will cost Rs 2 crore when total budget for Project tiger is only 80 crores for 600 National Parks and Sanctuaries. 3. Other countries are spending huge amounts to protect foreign species introduced in their habitats like European rabbits in Australia and Indian Tahr in South Africa. 4. India has taken a questionable decision to introduce cheetah, an alien exotic species, into its biosphere -a proposition shunned by Wildlife experts. Which of the above statements are correct?",
    options: ["1,2", "1,2,3", "1,2,4", "1,2,3,4"],
    answer: 2
  },
  {
    id: 5,
    question: "Consider the following statements: 1. Nitric acid is used in the production of fertilizers. 2. Sulphuric acid is used in the production of explosives. Which of the statements given above is/are correct?",
    options: ["Only1", "Only2", "Both1 and2", "Neither1 nor2"],
    answer: 2
  },
  {
    id: 6,
    question: "Which one of the following is the secondary source of light in a fluorescent lamp?",
    options: ["Neon gas", "Argon gas", "Mercury vapour", "Fluorescent coating"],
    answer: 3
  },
  {
    id: 7,
    question: "Which among the following elements is abundant on the lunar surface and holds the potential to put an end to the energy crisis of the earth?",
    options: ["Helium-l", "Helium-II", "Helium-III", "Helium-IV"],
    answer: 2
  },
  {
    id: 8,
    question: "The law enforcement agencies use a chemical test to approximate a person's blood alcohol level. The person undergoing the test blows into the mouthpiece of a bag containing sodium dichromate solution in acidic medium. A chemical reaction with ethanol changes the colour of the solution from",
    options: ["orange to green", "yellow to orange", "orange to colourless", "colourless to orange"],
    answer: 0
  },
  {
    id: 9,
    question: "Sodium thiosulphate (Na2S2O3) solution is used in photography to",
    options: ["remove reduced silver", "reduce silver bromide (AgBr) grain to silver", "remove undecomposed AgBr as a soluble silver thiosulphate complex", "convert the metallic silver to silver salt"],
    answer: 2
  },
  {
    id: 10,
    question: "Which one among the following polymers is used for making bulletproof material?",
    options: ["Polyvinyl chloride", "Polystyrene", "Polyethylene", "Polyamide"],
    answer: 2
  },
  {
    id: 11,
    question: "Food cans are coated with tin but not with zinc because",
    options: ["zinc is costlier than tin", "zinc has a higher melting point than tin", "zinc is more reactive than tin", "tin is more reactive than zinc"],
    answer: 2
  },
  {
    id: 12,
    question: "Which of the following statements is/are correct? 1. Amnion contains fluid. 2. Ultrasound scan can detect the sex of an embryo. Select the correct answer using the codes given below",
    options: ["Only1", "Only2", "Both1 and2", "Neither1 nor2"],
    answer: 2
  },
  {
    id: 13,
    question: "Electricity is produced through dry cell from",
    options: ["chemical energy", "thermal energy", "mechanical energy", "nuclear energy"],
    answer: 0
  },
  {
    id: 14,
    question: "Soap forms a colloidal solution in water and removes the greasy matter by",
    options: ["absorption", "emulsification", "electrolysis", "electrophoresis"],
    answer: 3
  },
  {
    id: 15,
    question: "Different chromatographic techniques are used to separate 1) all sorts of mixtures 2) only volatile components 3) only solid components 4) only isomers. The correct term(s) is/are",
    options: ["1 only", "1,4 only", "2,3 only", "3,4 only"],
    answer: 0
  },
  {
    id: 16,
    question: "A. Zeroth law of thermodynamics states that thermodynamic equilibrium is an equivalence relation. B. First law of thermodynamics deals with the conservation of energy. Select the correct option:",
    options: ["A is true", "B is true", "A B both are true", "A B both are false"],
    answer: 2
  },
  {
    id: 17,
    question: "Which one of the following common devices works on the basis of the principle of mutual induction?",
    options: ["Tubelight", "Transformer", "Photodiode", "LED"],
    answer: 1
  },
  {
    id: 18,
    question: "A diffraction pattern is obtained using a beam of red light. Which one among the following will be the outcome, if the red light is replaced by blue light?",
    options: ["Bands disappear", "Diffraction pattern becomes broader and further apart", "Diffraction pattern becomes narrower and crowded together", "No change"],
    answer: 0
  },
  {
    id: 19,
    question: "Viewfinders, used in automobiles to locate the position of the vehicles behind, are made of",
    options: ["plane mirror", "concave mirror", "convex mirror", "parabolic mirror"],
    answer: 2
  },
  {
    id: 20,
    question: "The best colours for a sun umbrella will be",
    options: ["black on top and red on inside", "black on top and white on inside", "red on top and black on inside", "white on top and black on inside"],
    answer: 3
  },
  {
    id: 21,
    question: "The main source of energy in sun is",
    options: ["nuclear fusion", "nuclear fission", "chemical reaction", "mechanical energy"],
    answer: 0
  },
  {
    id: 22,
    question: "The upper and lower portions in common type of bi-focal lenses are respectively",
    options: ["concave and convex", "convex and concave", "both concave of different focal lengths", "both convex of different focal lengths"],
    answer: 0
  },
  {
    id: 23,
    question: "Two pieces of conductor of same material and of equal length are connected in series with a cell. One of the two pieces has cross-sectional area double that of the other. Which one of the following statements is correct in this regard?",
    options: ["The thicker one will allow stronger current to pass through it.", "The thinner one would allow stronger current to pass through it.", "Same amount of electric current would pass through both the pieces producing more heat in the thicker one.", "Same amount of electric current would pass through both the pieces producing more heat in the thinner one."],
    answer: 0
  },
  {
    id: 24,
    question: "A stone tied at the end of a string is whirled in a circular orbit. If the length of the string and the velocity of the stone are both doubled, the tension in the string",
    options: ["Is also doubled", "Becomes four times", "Is halved", "Remains unchanged"],
    answer: 3
  },
  {
    id: 25,
    question: "The failure of light to travel strictly in a straight line is known as",
    options: ["Dispersion", "Polarization", "Refraction", "Diffraction"],
    answer: 3
  },
  {
    id: 26,
    question: "The working principle of a washing machine is:",
    options: ["Capillarity", "Centrifugation", "Decantation", "Diffusion"],
    answer: 1
  },
  {
    id: 27,
    question: "Consider the following statements: 1. The apparent weight of a body floating in a liquid is zero. 2. The weight of the liquid displaced by the immersed part of the body equals its weight. Which of the above statements is/are true?",
    options: ["Both 1 and 2", "Neither 1 nor 2", "1 only", "2 only"],
    answer: 0
  },
  {
    id: 28,
    question: "Which of the following units of land area measurement are prevalent in India? 1) Bigha 2) Kanal 3) Kila or keela 4) Katha Which of the above answers is/are correct?",
    options: ["1 and 2 only", "1 and 3 only", "1, 2 and 3 only", "All four"],
    answer: 3
  },
  {
    id: 29,
    question: "Who of the following constitutes a Finance Commission for a State in India?",
    options: ["The President of India", "The Governor of the State", "The Union Finance Minister", "The Union Cabinet"],
    answer: 1
  },
  {
    id: 30,
    question: "Assertion a) An award made by a Lok Adalat is deemed be a decree of a Civil Court. Reason (R) Award of Lok Adalat is final and binding on all parties, and no appeal lies against thereto before any court",
    options: ["Bath A and R are true and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"],
    answer: 1
  },
  {
    id: 31,
    question: "In which one of the following Ministries the census organisation has been functioning on a permanent footing since 1961?",
    options: ["Health and Family Welfare", "Home Affairs", "Social Justice and Empowerment", "Human Resource Development"],
    answer: 1
  },
  {
    id: 32,
    question: "The quorum for Joint Sitting of the Indian Parliament is",
    options: ["One-twelfth of the total number of members of the House", "One-sixth of the total numbers of members of the House", "One-tenth of the total number of members of the House", "Two-third of the total number of members of the House"],
    answer: 2
  },
  {
    id: 33,
    question: "Which one of the following is a human right as well as a Fundamental Rights under the Constitution of India?",
    options: ["Right to Information", "Right to Education", "Right to Work", "Right to Housing"],
    answer: 1
  },
  {
    id: 34,
    question: "Formal or procedural democracy does not by any means guarantee",
    options: ["political and civil rights", "constitutionalism", "the rule of law", "absence of caste discrimination"],
    answer: 2
  },
  {
    id: 35,
    question: "Which of the following statements regarding writ of certiorari is/are correct? 1. There should be court, tribunal or an officer having legal authority to determine the questions of deciding Fundamental Rights with a duty to act judicially. 2. Write of certiorari is available during the tendency of proceedings before a subordinate court.",
    options: ["Only 1", "1 and 2", "2 and 3", "All of the above"],
    answer: 1
  },
  {
    id: 36,
    question: "Which of the following statements is/are correct? Under the provisions of Article 200 of the Constitution of India the Governor of a state may 1. Withhold his assent to a Bill passed by the state legislature. 2. Reserve the Bill passed by the state legislature for consideration of the President. 3. Return the Bill, other than a money Bill, for reconsideration of the legislature.",
    options: ["1, 2 and 3", "Only 1", "1 and 3", "2 and 3"],
    answer: 3
  },
  {
    id: 37,
    question: "The Constitution of India is republican because it",
    options: ["provides for an elected Parliament", "provides for adult franchise", "contains a bill of rights", "has no hereditary elements"],
    answer: 0
  },
  {
    id: 38,
    question: "Which one among the following is not a recommendation of the Sarkaria Commission on the appointment of the Governor in a state?",
    options: ["He/She must not have participated in active politics at least for sometime before his/her appointment as Governor", "The Chief Justice of the Supreme Court may be consulted by the President in selecting a Governor", "The Governor's term of office of five years should not be disturbed except very rarely", "The Governor should not be the native of the state"],
    answer: 1
  },
  {
    id: 39,
    question: "Which one among the following statements is not correct?",
    options: ["The right conferred by Article 32 cannot be suspended except by virtue of Article 359 (1) of the Constitution of India", "The enforcement of Articles 20 and 21 cannot be suspended", "Punishments can be prescribed by a State Legislation for offences under Part III of the Constitution of India", "The Fundamental Rights can be abrogated by law made by the Parliament with regard to members of the forces charged with the maintenance of public order"],
    answer: 2
  },
  {
    id: 40,
    question: "The subject matter of an adjournment motion in the Parliament 1. must be directly related to the conduct of the Union Government. 2. may involve failure of the Government of India to perform its duties in accordance with the Constitution. Select the correct answer using the codes given below",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 1
  },
  {
    id: 41,
    question: "Which of the following statements are correct regarding Joint Session of the Houses of the Parliament in India? 1. It is an enabling provision, empowering the President to take steps for resolving deadlock between the two Houses. 2. It is not obligatory upon the President to summon the Houses to meet in a join sitting. 3. It is being notified by the President. 4. It is frequently resorted to establish the supremacy of the Lok Sabha.",
    options: ["1 and 2", "1, 2 and 3", "2 and 3", "3 and 4"],
    answer: 1
  },
  {
    id: 42,
    question: "Which of the following is not true of Article 32 of the Indian Constitution?",
    options: ["It gives the Supreme Court and the High Courts the power to issue writs for the enforcement of Fundamental Rights.", "It is included in Part III of the Indian Constitution and is therefore itself a Fundamental Right.", "Dr. Ambedkar called it the very soul of the Indian Constitution'.", "An aggrieved person has no right to complain under Article 32 where a Fundamental Right has not been violated."],
    answer: 3
  },
  {
    id: 43,
    question: "Which of the following committee overviews the welfare of the Schedule Castes and Scheduled Tribes:",
    options: ["Parliamentary Committee", "Judicial Committee", "Lok Sabha Committee", "Rajya Sabha Committee"],
    answer: 0
  },
  {
    id: 44,
    question: "Which of the following article provides for the election of the Speaker and Deputy Speaker of the Lok Sabha?",
    options: ["Art 95", "Art 85", "Art 90", "Art 93"],
    answer: 3
  },
  {
    id: 45,
    question: "Which one of the following glands in the human body stores iodine?",
    options: ["Parathyroid", "Thyroid", "Pituitary", "Adrenal"],
    answer: 1
  },
  {
    id: 46,
    question: "Cloves, used as a spice, are derived from which of the following plant parts?",
    options: ["Seeds", "Fruits", "Flower buds", "Young leaves"],
    answer: 2
  },
  {
    id: 47,
    question: "By using which one of the following techniques, is DNA fingerprinting done?",
    options: ["ELISA", "RIA", "Northern Blotting", "Southern Blotting"],
    answer: 3
  },
  {
    id: 48,
    question: "Bryophytes are photosynthetic but do not have vascular tissue and true roots. This feature enables them to resemble with which of the following?",
    options: ["Fungi", "Algae", "Pteridophytes", "Angiosperms"],
    answer: 1
  },
  {
    id: 49,
    question: "Which one of the following is not a feature of eutrophic lakes?",
    options: ["Blooms are frequent in eutrophic lakes", "Plant nutrient flux is high", "Primary productivity is low", "Dominated by blue green algae"],
    answer: 2
  },
  {
    id: 50,
    question: "Which one among the following plants cannot be multiplied by cuttings?",
    options: ["Rose", "Bryophyllum", "Banana", "Marigold"],
    answer: 2
  },
  {
    id: 51,
    question: "Cattle are capable of digesting cellulose present in the grass and/or fodder that they eat. This ability is attributed to the",
    options: ["presence of cellulose degrading bacteria in the rumen", "production of cellulose by the cattle rumen", "acids present in the rumen", "prolonged retention of cellulose in the rumen"],
    answer: 0
  },
  {
    id: 52,
    question: "Dog bite can cause rabies. Which among the following other animals can also cause rabies?",
    options: ["Donkey", "Bat", "Horse", "Crocodile"],
    answer: 1
  },
  {
    id: 53,
    question: "Which one among the following vitamins is necessary for blood clotting?",
    options: ["Vitamin A", "Vitamin D", "Vitamin K", "Vitamin C"],
    answer: 2
  },
  {
    id: 54,
    question: "Which one among the following groups of items contains only biodegradable items?",
    options: ["Paper, grass, glass", "Wood, flower, iron-scrap", "Sewage, plastic, leather", "Cow-dung, paddy-husk, vegetable wastes"],
    answer: 3
  },
  {
    id: 55,
    question: "Which of the following parts are found in both plant and animal cells?",
    options: ["Cell membrane, Chloroplast, Vacuole", "Cell wall, Nucleus, Vacuole", "Cell membrane, Cytoplasm, Nucleus", "Cell wall, Chloroplast, Cytoplasm"],
    answer: 2
  },
  {
    id: 56,
    question: "What does sphygmomanometer measure?",
    options: ["Blood pressure", "Velocity of fluids", "Temperature", "Curvature of spherical surfaces"],
    answer: 0
  },
  {
    id: 57,
    question: "The acronym SRO, being used in the capital market for various market participants, stands for which one of the following?",
    options: ["Self regulatory Organisations", "Small Revenue Operators", "Securities Roll-back Operators", "Securities Regulatory Organisations"],
    answer: 0
  },
  {
    id: 58,
    question: "Match the following List I (Five Year Plan) List II (Emphasis)\nA. First - 1. Food security and women empowerment\nB. Second - 2. Heavy industries\nC. Fifth - 3. Agriculture and community development\nD. Ninth - 4. Removal of poverty",
    options: ["1 2 4 3", "1 4 2 3", "3 2 4 1", "3 4 2 1"],
    answer: 2
  },
  {
    id: 59,
    question: "Which one among the following is a fixed cost to a manufacturing firm in the short run?",
    options: ["Insurance on buildings", "Overtime payment to worker", "Cost of energy", "Cost of raw materials"],
    answer: 0
  },
  {
    id: 60,
    question: "The Government of India and Reserve Bank of India have decided to introduce 1 billion pieces of 10 notes in polymer/ plastic on a field trial basis. Which of the following is/ are the objectives behind this move? 1. Increase of the lifetime of the notes. 2. Combating counterfeiting. 3. Reducing the cost of minting of currency.",
    options: ["1 and 2", "Only 2", "Only 3", "All of the above"],
    answer: 0
  },
  {
    id: 61,
    question: "Consider the following statements relating to the World Bank: 1. The World Bank was established in 1946, which is headquartered in New York. 2. The World Bank Group has set for itself the goal to end extreme poverty from the World by 2030. 3. The World Bank is a vital source of financial and technical assistance to developing countries around the world. It Is not a bank in the ordinary sense but a unique partnership to reduce poverty and support development. 4. The World Bank Group comprises five institutions managed by their member countries in order to promote shared prosperity by fostering the income growth of the bottom 40% for every country. Which of the statements given above are correct?",
    options: ["1, 2 and 3", "2, 3 and 4", "1, 3 and 4", "2 and 4 only"],
    answer: 1
  },
  {
    id: 62,
    question: "Demand for a commodity refers to",
    options: ["Desire for that commodity", "Need for that commodity", "Quantity demanded of that commodity", "Quantity demanded at certain price during any particular period of time"],
    answer: 3
  },
  {
    id: 63,
    question: "The Government has undertaken grading and standardization of various agricultural products through the:",
    options: ["Directorate of Marketing and Inspection", "Food Corporation of India", "Indian Standards Institution", "Central Statistical Organisation"],
    answer: 1
  },
  {
    id: 64,
    question: "Which of the following is not one of the deficit financing methods in India?",
    options: ["Borrowing from RBI", "Borrowing from commercial banks", "Borrowing from IMF", "Printing new currency"],
    answer: 2
  },
  {
    id: 65,
    question: "Which among the following is not one of the important gold mines in the country?",
    options: ["Kolar", "Hospet", "Ramgiri", "Hutti"],
    answer: 1
  },
  {
    id: 66,
    question: "The Kew Economic Policy (1991) was launched in the background of the following economic indicators: I. India's foreign exchange reserves had fallen to US$ 1 billion. II. The fall of the Soviet Union had deprived India of almost a quarter of its export market. III. There was negative growth in real GDP. IV. Indian rupee had to be devalued by 45 percent.",
    options: ["all 4", "only l", "I and II only", "I, II and III"],
    answer: 3
  },
  {
    id: 67,
    question: "The Indian institution that has filed more patents than all individual patents put together in India is:",
    options: ["CSIR", "ICAR", "AIIMS", "DRDO"],
    answer: 0
  },
  {
    id: 68,
    question: "Consider the following statements with regard to Planning Commission (PC) and Finance Commission (FC). Which of these statements is not true?",
    options: ["Both FC and PC are institutions for the transfer of resources from centre to the states.", "While PC is a permanent body, FC is constituted every five years.", "Awards given by both are binding on the Central Government.", "FC awards non-plan resources while PC allocates plan resources"],
    answer: 2
  },
  {
    id: 69,
    question: "The Sun Temple of Konark was built by Narasimhadeva I. To which dynasty did he belong to?",
    options: ["Somavamsi dynasty", "Imperial Ganga dynasty", "Suryavansi Gajapti dynasty", "Bhoi dynasty"],
    answer: 1
  },
  {
    id: 70,
    question: "Separate electorates for Muslims in India were introduced by which one of the following Acts?",
    options: ["Government of India Act of 1909", "Indian Councils Act of 1892", "Rowlatt Act of 1919", "Government of India Act of 1935"],
    answer: 0
  },
  {
    id: 71,
    question: "What is the correct sequence of the following events? 1. Rowlatt Act 2. Gandhi-Irwin Pact 3. Morley-Minto Reforms 4. Illbert Bill",
    options: ["1, 2, 4, 3", "3, 4, 1, 2", "4, 1, 3, 2", "4, 3, 1, 2"],
    answer: 3
  },
  {
    id: 72,
    question: "Consider the following statements relating to Sher Shah 1. During Sher Shah's region, the village Panchayat and Zamindars were not allowed to deal with civil and criminal cases at the local level. 2. Sher Shah set-up army cantonments in different parts of the empire and a strong garrison was posted in each of them. Which of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 1
  },
  {
    id: 73,
    question: "October 26, 1947 is an important date in the Indian history, because of",
    options: ["Maharaja Hari Singh's signing on Instrument of Accession", "ceasefire with Pakistan", "merger of Sind", "declaration of war over India by Pakistan"],
    answer: 0
  },
  {
    id: 74,
    question: "Consider the following statements relating to Indigo Revolt 1. The Indigo Revolt is particularly memorable for the role played by the intelligentsia to uphold the cause of the movement. 2. After the revolt, the colonial authorities set-up the Indigo Commission to enquire into the grievances of the Indigo cultivators. Which of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 75,
    question: "Which one among the following was part of Gandhi-Irwin Agreement of 1931?",
    options: ["Stern action against policemen guilty of brutal assault on Satyagrahis", "Nehru to represent Congress at the Round Table Conference of 1931", "Deletion of communal question from the agenda of the conference", "Release of political prisoners excepting those guilty of arson and violence"],
    answer: 3
  },
  {
    id: 76,
    question: "Which among the following was the most immediate factor for the spread of Swadeshi and boycott of foreign goods during the first decade of the last century?",
    options: ["Curzon's design to curtail the sphere of local self government", "Curzon's attempt to control the universities", "Curzon's partition of Bengal", "Curzon's plan to curb the growing popularity of the Indian National Congress"],
    answer: 2
  },
  {
    id: 77,
    question: "Who among the following Chinese travellers visited the Kingdoms of Harsrhavardhana and Kumar Bhaskar Varma?",
    options: ["I-Tsing", "Fa-Hien", "Hiuen Tsang", "Sun Shuyun"],
    answer: 2
  },
  {
    id: 78,
    question: "Which one among the following correctly describes Gandhiji's attitude towards the Swarajist leaders?",
    options: ["He was not opposed to their entry into council", "He had full trust in their bona fides and considered them most valued and respected leaders", "He was not in favour of maintaining warm personal relations with them", "He was neutral to government's offensive against the Swarajists and did not defend them"],
    answer: 1
  },
  {
    id: 79,
    question: "Statement I: Mahavira initially joined a group of ascetics called Nirgranthas. Statement II: The sect was founded 200 years earlier by Parsva.",
    options: ["Both the statements are true and Statement II is the correct explanation of Statement I", "Both the statements are true, but Statement II is not the correct explanation of Statement 1", "Statement I is true, but Statement II is false", "Statement I is false, but Statement II is true"],
    answer: 1
  },
  {
    id: 80,
    question: "The Mansabdari system of the Mughals was a complex system. Its efficient functioning depended upon 1. the practice of offering the title of Mansabdar' to military personnel only. 2. proper functioning of the dagh (branding) system. 3. proper functioning of the jagirdari system.",
    options: ["Only 1", "1 and 3", "2 and 3", "All of these"],
    answer: 2
  },
  {
    id: 81,
    question: "Which one among the following events was associated with American War of Independence?",
    options: ["Tennis Court Oath", "Boston Tea Party", "Fall of Bastille", "Reign of Terror"],
    answer: 1
  },
  {
    id: 82,
    question: "Who among the following was not associated with the activities of the Theosophical Society?",
    options: ["Madame HP Blavatsky", "Mr A O Hume", "Col H S Olcott", "Mrs Annie Besant"],
    answer: 1
  },
  {
    id: 83,
    question: "Statement I: The twelfth century witnessed the emergence of a new movement in Karnataka led by a Brah mana named Basavanna. Statement II: The Lingayats worshipped Shiva in his manifestation as a Linga.",
    options: ["Both the statements are individually true and Statement II is the correct explanation of Statement I", "Both the statements are individually true but statement II is not the correct explanation of Statement I", "Statement I is true but Statement II is false", "Statement I is false but Statement II is true"],
    answer: 1
  },
  {
    id: 84,
    question: "Match List I with List II and select the correct answer using the code given below the Lists: List I(Editor) - List II (Journal/ Newspaper)\nA. S.A. Dange- 1. Labour-Kisan Gazette\nB. Muzaffar Ahmed - 2. Inquilab\nC. Ghulam Hussain - 3. Navayug\nD. M. Singaravelu - 4. The Socialist",
    options: ["A-4; B-3; C-2; D-1", "A-4; B-2; C-3; D-1", "A-1; B-2; C-3; D-4", "A-1; B-3; C-2; D-4"],
    answer: 0
  },
  {
    id: 85,
    question: "Which one of the following states is the largest producer of black pepper in India?",
    options: ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh"],
    answer: 1
  },
  {
    id: 86,
    question: "Which one of the following States of India is the largest producer of lignite coal?",
    options: ["Maharashtra", "Gujarat", "Madhya Pradesh", "Tamil Nadu"],
    answer: 3
  },
  {
    id: 87,
    question: "Assertiona): Physiological density is preferable to arithmetic density as an index of population density. Reason (R) Physiological density is based on arable land while arithmetic density is based on total area.",
    options: ["Both A and R are individually true and R is the correct explanation of A.", "Both A and R are individually true and R is the correct explanation of A.", "A is true but R is false", "A is false but R is true."],
    answer: 3
  },
  {
    id: 88,
    question: "Which water body separates Australia from New Zealand?",
    options: ["Cook Straits", "Megallan", "Tasman Sea", "Great Barrier Reef"],
    answer: 2
  },
  {
    id: 89,
    question: "Match the following List I List II (River) (Source)\nA. Ganga - 1. Amarkantak\nB. Son - 2. Gaumukh\nC. Godavari - 3. Mahabaleshwar\nD. Krishna - 4. Trimbakeshwer",
    options: ["1245", "2134", "4312", "2143"],
    answer: 3
  },
  {
    id: 90,
    question: "Which is the correct arrangement of the following rivers from North to South?",
    options: ["Godavari, Penner, Cauveri, Periyar", "Penner, Godavari, Periyar, Cauveri", "Godavari, Cauveri, Penner, Periyar", "Cauveri, Godavari, Periyar, Penner"],
    answer: 0
  },
  {
    id: 91,
    question: "Which one of the following countries does not have a border with China?",
    options: ["Myanmar", "Afghanistan", "Thailand", "Kazakhstan"],
    answer: 2
  },
  {
    id: 92,
    question: "What is the characteristic feature of Narmada Valley?",
    options: ["Volcanic origin", "Structural origin", "Glacial origin", "Aeolian origin"],
    answer: 1
  },
  {
    id: 93,
    question: "Why South-East Asia has the largest concentration of peasant population at the global scale?",
    options: ["The area is dominated by shifting cultivation", "due to favourable terrain character", "Intensive subsistence farming is practiced in the region", "The region has favourable and healthier climate"],
    answer: 1
  },
  {
    id: 94,
    question: "The thermal equator is found",
    options: ["at the equator", "South of the geographical equator", "North of the geographical equator", "at the tropic of cancer"],
    answer: 2
  },
  {
    id: 95,
    question: "Consider the following statements 1. Ozone is mostly found in the stratosphere. 2. Ozone layer lies 25 to 30 km above the surface of the Earth. 3. Ozone absorbs ultraviolet radiation from the Sun. 4. Ozone layer has no significance for life on the Earth. Which of the statements given above is/are correct?",
    options: ["1 and 2", "1 and 3", "2 and 3", "3 and 4"],
    answer: 1
  },
  {
    id: 96,
    question: "Lack of atmosphere around the Moon is due to",
    options: ["low escape velocity of air molecule and low gravitational attraction", "high escape velocity of air molecule and low gravitational attraction", "low gravitational attraction only", "high escape velocity of air molecule only"],
    answer: 0
  },
  {
    id: 97,
    question: "Farmers are requested to mix lime with soil while farming their fields. This is because",
    options: ["lime is very helpful in maintaining the water content in the soil", "lime decreases the acidity of soil", "lime decreases the basicity of soil", "high concentration of lime is necessary for the plant growth"],
    answer: 1
  },
  {
    id: 98,
    question: "The waves that help scientists to understand the internal structure of the Earth are",
    options: ["primary waves", "secondary waves", "surface waves", "longitudinal waves"],
    answer: 1
  },
  {
    id: 99,
    question: "The planetary winds that blow from the sub-tropical high pressure belts to the equator are known as",
    options: ["westerlies", "doldrums", "polar winds", "trade winds"],
    answer: 3
  },
  {
    id: 100,
    question: "Which of the following are true of matrilineal societies? 1. Newly married couple stays with the woman's parents. 2. As per the rules of inheritance, the property passes from mother to daughter. 3. Women play a dominant role in the family. 4. Examples of matrilineal societies are those of the Khasi and Jaintia tribes of Meghalaya. Select the correct answer using the codes given below",
    options: ["1, 2, 3 and 4", "1 and 3", "2 and 4", "1, 2 and 4"],
    answer: 1
  },
  {
    id: 101,
    question: "The humidity of air measured in percentage is called",
    options: ["absolute humidity", "specific humidity", "relative humidity", "all of these"],
    answer: 2
  },
  {
    id: 102,
    question: "The vegetation type characterised by (i) a large expanse of grassland with scattered trees and shrubs, (ii) lying between tropical rain forest and tropical steppes and deserts and (iii) flat-topped trees, is called",
    options: ["mid-latitude broad-leaf mixed forest", "temperate rain forest", "tropical savanna", "mid-latitude grassland"],
    answer: 2
  },
  {
    id: 103,
    question: "Meghnad Saha is known for his contribution in which one of the following fields?",
    options: ["Physics", "Medical Science", "Environmental Science", "History"],
    answer: 0
  },
  {
    id: 104,
    question: "Which one of the following pairs is not correct matched? Person Bank",
    options: ["OP Bhatt: SBI", "KV Kamath: ICICI", "Aditya Puri: HDFC", "Vikram Pandit: IDBI"],
    answer: 3
  },
  {
    id: 105,
    question: "What is the correct chronological order of conferring Bharat Ratna to the following? 1. MS Subbalakshmi 2. Professor Amartya Sen 3. Dr APJ Abdul Kalam 4. Sushri Lata Dinanath Mangeshkar Select the correct answer using the codes given below",
    options: ["1, 2, 3, 4", "3, 1, 2, 4", "2, 1, 4, 3", "4, 3, 1, 2"],
    answer: 1
  },
  {
    id: 106,
    question: "What is the common first digit of the number of the Superfast and Shatabdi trains regardless of zones presently running in India?",
    options: ["0", "1", "2", "3"],
    answer: 2
  },
  {
    id: 107,
    question: "Venkatraman Ramakrishnan has been jointly awarded the 2009 Nobel Prize in Chemistry for his contributions in",
    options: ["identifying the molecular ruler in ribosomal assembly which ensures error-free synthesis of protein in cells", "synthesising a group of life-saving antibiotics", "the work on green fluorescent protein of jellyfish", "successfully crystallising the large subunits of ribosome in cells"],
    answer: 3
  },
  {
    id: 108,
    question: "Consider the following statements about the Queen's Baton Relay 1. The helix shape of the Baton for the 2010 Commonwealth Games, created out of aluminium, is coated with a graded and layered soil pattern in black, yellow and red to represent the diversity of Commonwealth nations 2. This relay traditionally begins with a commencement ceremony at Buckingham Palace, London, during which, the Queen entrusts the Baton containing her message to the athletes to the relay for the 1998 Games in Kuala Lumpur. Which of the statements given above is/are correct?",
    options: ["1, 2 and 3", "2 and 3", "Only 2", "1 and 3"],
    answer: 1
  },
  {
    id: 109,
    question: "An underwater meeting held recently has drawn attention world over. The meeting was held by",
    options: ["some Somali pirates to make a new strategy for capturing ships for ransom", "some environmental scientists for promoting awareness for saving water", "some environmental activists for promoting awareness against air pollution", "the Cabinet of a country to highlight the threat of rising sea level for the country"],
    answer: 3
  },
  {
    id: 110,
    question: "Which of the following statement is not correct regarding the Armed Forces (Special Powers) Act?",
    options: ["It gives army officers acting under the Act legal immunity for their action", "The Act confers armed forces special powers in operations against the Naxals", "There has been widespread agitation against the Act", "Justice (Retd.) BP Jeevan Reddy Committee was constituted to review the Act"],
    answer: 1
  },
  {
    id: 111,
    question: "Why is Switzerland unable to join European Union (EU) till date (2010) despite its government's persistent effort to do so?",
    options: ["Few EU countries like France and Germany are opposed to Switzerland's joining the Union", "The Swiss people continue to vote against joining the EU as they do not want to lose Switzerland's sovereignty", "EU rejected Switzerland's application as Swiss Government did not agree to use Euro as currency", "All of the above"],
    answer: 1
  },
  {
    id: 112,
    question: "In the case of the nuclear disaster which of the following options for cooling the nuclear reactors may be adopted? 1. Pumping of water to the reactors. 2. Use of boric acid. 3. Taking out the fuel rods and keeping them in a cooling pond. Select the correct answer using the codes given below",
    options: ["Only 3", "1 and 2", "2 and 3", "All of these"],
    answer: 1
  },
  {
    id: 113,
    question: "The year 2011 was the centenary year for which one among the following policymaking bodies of the Government of India in scientific research and development?",
    options: ["ISRO", "ICAR", "ICMR", "CSIR"],
    answer: 2
  },
  {
    id: 114,
    question: "Which among the following countries has decided to give grant of U$ 1 billon for reconstruction of Nalanda University?",
    options: ["USA", "China", "UK", "Japan"],
    answer: 1
  },
  {
    id: 115,
    question: "The year 2002 Code of Conduct related to territorial and maritime dispute in the South China sea was signed between China and",
    options: ["Philippines", "Vietnam", "United States of America", "ASEAN"],
    answer: 3
  },
  {
    id: 116,
    question: "Which one among the following countries initiated the process of Fourth Wave of Democratic Transition?",
    options: ["Libya", "Afghanistan", "Tunisia", "Morocco"],
    answer: 2
  },
  {
    id: 117,
    question: "Which one among the following regarding G-20 is not correct?",
    options: ["A group of developed countries", "An integral part of the United Nations", "Outside the World Bank and IMF", "An offshoot of G-7"],
    answer: 0
  },
  {
    id: 118,
    question: "VS Ramadevi, was the Governor of Karnataka and Himachal Pradesh. What was more specific about her? She was the",
    options: ["Governor of the two States simultaneously", "only female Chief Election Commissioner of India", "only female Indian High Commissioner to United Kingdom", "Governor of Reserve Bank of India"],
    answer: 1
  },
  {
    id: 119,
    question: "Union Government granted Navaratna status to 1. Engineers India Ltd. 2. Coal India Ltd. 3. India Trade Promotion Organization 4. National Buildings Construction Corporation Ltd. Select the correct answer using the code given below:",
    options: ["1, 2, 3 and 4", "2 and 3 only", "1 and 4 only", "1, 2 and 3 only"],
    answer: 2
  },
  {
    id: 120,
    question: "Which of the following is/are the objective(s) of National AYUSH Mission, approved by the Union Cabinet recently? 1. Improvement of AYUSH education through enhancement in the number of upgraded educational institutions. 2. Better access to AYUSH services through increase in the AYUSH hospitals and dispensaries, availability of drugs and manpower. 3. Providing sustained availability of quality raw material for AYUSH system of medicine. Select the correct answer using the code giver below:",
    options: ["1, 2 and 3", "2 and 3 only", "1 only", "1 and 2 only"],
    answer: 0
  }
     ]
  },
  {
    id: 4, title: "Mock Test 4", topic: "Mix Questions",
    gradient: "from-rose-500 via-pink-500 to-red-600",
    questions: [
      {
    id: 1,
    question: "Which of the following is not a biodiversity hotspot?",
    options: ["Succulent Karoo", "Wallacea", "Cerrado", "Antigua"],
    answer: 3
  },
  {
    id: 2,
    question: "Treatment for divers suffering from decompression sickness comes from:",
    options: ["Sharks", "Cetaceans", "Polar bears", "Cobra venom"],
    answer: 1
  },
  {
    id: 3,
    question: "10-20% of the worlds dry lands that have been degraded include:\n1. savannahs\n2. tempearte forest\n3. shrublands\n4. decidous grasslands",
    options: ["1,2", "1,3", "1,2,4", "2,3,4"],
    answer: 1
  },
  {
    id: 4,
    question: "Amphibians are facing unprecedented decline the world over. This has been attributed to\n1. Considerable increase in amphibian predators\n2. loss of habitat\n3. fungal infections\n4. global climate change\nThe correct response is:",
    options: ["1 only", "2,4", "1,3,4", "3,4"],
    answer: 3
  },
  {
    id: 5,
    question: "An alpha-particle consists of which of the following?",
    options: ["2 protons and 2 neutrons", "1 proton and 1 electron", "2 protons and 4 neutrons", "1 proton and 1 neutron"],
    answer: 0
  },
  {
    id: 6,
    question: "Which one of the following is used in the preparation of antiseptic solution?",
    options: ["Potassium nitrate", "Iodine", "Iodine chloride", "Potassium chloride"],
    answer: 1
  },
  {
    id: 7,
    question: "The light emitted by firefly is due to",
    options: ["a radioactive substance", "chemiluminiscence process", "a photoelectric process", "burning of phosphorus"],
    answer: 1
  },
  {
    id: 8,
    question: "Statement I: During the setting of cement, the structure has to be cooled by spraying water.\nStatement II: The constituents of cement undergo hydration during setting of cement and it is an exothermic reaction.",
    options: ["Both the statements are individually true and Statement II is the correct explanation of Statement I.", "Both the statements are individually true but Statement II is not the correct explanation of Statement I.", "Statement I is true, but Statement II is false.", "Statement I is false, but Statement II is true."],
    answer: 0
  },
  {
    id: 9,
    question: "Match List I with List II and select the correct answer using the codes given below the lists.\nList I (Acid)\nA. Lactic acid\nB. Tartaric acid\nC. Oxalic acid\nD. Citric acid\nList II (Source)\n1 Tamarind\n2 Orange\n3 Tomato\n4 Sour curd",
    options: ["2314", "2134", "4312", "4132"],
    answer: 3
  },
  {
    id: 10,
    question: "Which one of the following reactions is the main cause of the energy radiation from the Sun?",
    options: ["Fusion reaction", "Fission reaction", "Chemical reaction", "Diffusion reaction"],
    answer: 0
  },
  {
    id: 11,
    question: "Which one among the following metals is used in fireworks to make a brilliant white light?",
    options: ["Sodium", "Magnesium", "Aluminium", "Silver"],
    answer: 1
  },
  {
    id: 12,
    question: "Which of the following are the two main constituents of granite?",
    options: ["Iron and silica", "Iron and silver", "Silica and aluminium", "Iron oxide and potassium"],
    answer: 2
  },
  {
    id: 13,
    question: "Statement I: During indigestion, milk of magnesia is taken to get rid of pain in the stomach.\nStatement II: Milk of magnesia is a base and it neutralizes the excess acid in the stomach.",
    options: ["Both the statements are individually true and Statement II is the correct explanation of Statement I.", "Both the statements are individually true but Statement II is not the correct explanation of Statement I.", "Statement I is true, but Statement II is false.", "Statement I is false, but Statement II is true."],
    answer: 0
  },
  {
    id: 14,
    question: "The bio molecules that contribute to the genetic material of cells are",
    options: ["nucleic acids", "proteins", "lipids", "carbohydrates"],
    answer: 0
  },
  {
    id: 15,
    question: "Compound having phenyl propanoid origin is called",
    options: ["an alkaloid", "a terpene", "a lignin", "a flavonoid"],
    answer: 2
  },
  {
    id: 16,
    question: "Most glasses contain about 71% by weight of",
    options: ["silicon dioxide", "carbon dioxide", "sulphur dioxide", "calcium carbonate"],
    answer: 0
  },
  {
    id: 17,
    question: "Bar is a unit of which one of the following?",
    options: ["Force", "Energy", "Pressure", "Frequency"],
    answer: 2
  },
  {
    id: 18,
    question: "Consider the following statements\n1. Clear sky appears blue due to poor scattering of blue wavelength of visible light.\n2. Red part of light shows more scattering than blue light in the atmosphere.\n3. In the absence of atmosphere, there would be no scattering of light and sky will look black.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "1 and 2", "Only 3", "All of these"],
    answer: 2
  },
  {
    id: 19,
    question: "In scuba-diving, while ascending towards the water surface, there is a danger of bursting the lungs. It is because of",
    options: ["Archimedes' principle", "Boyle's law", "Gay-Lussac's law of combining volumes", "Graham's law of diffusion"],
    answer: 1
  },
  {
    id: 20,
    question: "Two identical piano wires have same fundamental frequency when kept under the same tension. What will happen if tension of one of the wire is slightly increased and both the wires are made to vibrate simultaneously?",
    options: ["Noise", "Beats", "Resonance", "Non-linear effects"],
    answer: 2
  },
  {
    id: 21,
    question: "The gas used in a refrigerator is",
    options: ["cooled down on flowing", "heated up on flowing", "cooled down when compressed", "cooled down when expanded"],
    answer: 3
  },
  {
    id: 22,
    question: "Two layers of a cloth of equal thickness provide warmer covering than a single layer of cloth with double the thickness. Why?",
    options: ["Because of the air encapsulated between two layers", "Since effective thickness of two layers is more", "Fabric of the cloth plays the role", "Weaving of the cloth plays the role"],
    answer: 0
  },
  {
    id: 23,
    question: "In respect of the difference of the gravitational force from electric and magnetic forces, which one of the following statements is true?",
    options: ["Gravitational force is stronger than the other two.", "Gravitational force is attractive only, whereas the electric and the magnetic forces are attractive as well as repulsive.", "Gravitational force has a very short range.", "Gravitational force is a long range force, while the other two are short range forces."],
    answer: 1
  },
  {
    id: 24,
    question: "Given below are two statements, one labeled as Assertion a) and the other labeled as Reason (R):\nAssertion a): When heat is supplied continuously to a substance, its temperature does not rise continuously.\nReason (R): During change of state, the temperature of a substance remains constant.\nIn the context of the above two statements, which one of the following is correct?",
    options: ["Both A and R are true and R is the correct explanation of A.", "Both A and R are true but R is not the correct explanation of A.", "A is true but R is false.", "A is false but R is true."],
    answer: 0
  },
  {
    id: 25,
    question: "In a stable nucleus the electrostatic force between protons",
    options: ["Is equal to the nuclear force between them", "Is stronger than the nuclear force", "Is weaker than the nuclear force", "Does not exist"],
    answer: 2
  },
  {
    id: 26,
    question: "A tumbler, filled to the brim with water, has an ice cube floating in it. A part of the floating ice cube is above the surface of the water. What happens when the cube starts melting?",
    options: ["Water starts spilling over.", "Water level remains the same.", "Water level starts falling.", "Water level first falls and then rises."],
    answer: 1
  },
  {
    id: 27,
    question: "Consider the following statements: An ordinary light bulb has a rather short life because the\n1. Filament wire is not uniform\n2. Bulb cannot be evacuated completely\n3. Wires supporting the filament melt at high temperatures\nWhich of the above statements are correct?",
    options: ["1 and 3", "2 and 3", "1 and 2", "1,2 and 3"],
    answer: 2
  },
  {
    id: 28,
    question: "A barrel of crude oil is equal to:\n1) 42 U.S. gallon\n2) 159 liter\n3) 100 liter\n4) 25 U.S. gallon\nWhich of the above is/are correct?",
    options: ["Only 1", "Only 2", "1 and 2 only", "3 and 4 only"],
    answer: 2
  },
  {
    id: 29,
    question: "Assertion a) The number of the Members of the Union Public Service Commission is preserved in the Constitution of India.\nReason (R) The Union Public Service Commission was constituted under the provisions in the Constitution of India.",
    options: ["Bath A and R are true and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"],
    answer: 3
  },
  {
    id: 30,
    question: "Match the following List I (Schedule in the Constitution of India) List II (Subject)\nA. Tenth Schedule -1. Languages\nB. Eighth Schedule -2. Provisions as to disqualification on the grounds of defection\nC. First Schedule -3. Validation of certain Acts and Regulations\nD. Ninth Schedule -4. The States",
    options: ["4321", "2143", "4123", "2341"],
    answer: 1
  },
  {
    id: 31,
    question: "Consider the following statements\n1. The Ministries Departments of the Union Government are created by the Prime Minister.\n2. The Cabinet Secretary is the Ex-officio Chairman of the Civil Services Board.\nWhich of the statement given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 1
  },
  {
    id: 32,
    question: "Which of the following would be construed as a reasonable restriction of the right to freedom'?",
    options: ["When the state disallows a candidate from securing votes in the name of religion", "When the state disallows citizens from forming a club out of State funds that denies access to women", "When the Government of Nagaland disallows temporary residents to buy immovable property in Nagaland.", "All of the above"],
    answer: 3
  },
  {
    id: 33,
    question: "Consider the following statements with respect to the Comptroller and Auditor General of India\n1. He shall only be removed from office in like manner and on the ground as a Judge of the Supreme Court.\n2. He shall not be eligible for further office either under the Government of India or under the Government of any State after he has ceased to hold his office.\nWhich of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 34,
    question: "Zero Hour in the Indian Parliament starts at",
    options: ["first hour of the sitting", "last hour of the sitting", "12:00 noon", "no fixed timings"],
    answer: 2
  },
  {
    id: 35,
    question: "Which one among the following is not true of the Planning Commission?",
    options: ["It is an advisory body and makes recommendations to the Cabinet", "It is responsible for the execution of development programmes and plans", "It is responsible for formulation of a plan for the most effective and balanced utilization of the country's resources", "It indicates the factors which tend to retard economic development"],
    answer: 1
  },
  {
    id: 36,
    question: "With reference to the conduct of government business in the Parliament of India, the term 'closure' refers to",
    options: ["suspension of debate at the terminafan of a day's sitting of the Parliament", "a rule of legislative procedure under which further debate on a motion can be hatted", "the termination of a Parliamentary session", "refusal on the part of tie Government to have the opposition look at important documents"],
    answer: 0
  },
  {
    id: 37,
    question: "Which one among the following statements is not correct?",
    options: ["The word 'socialist' in the Preamble of the Constitution of India read with Article 39 would enable the court to uphold the constitutionality of nationalisation laws", "Article 14, would enable the court to strike down astatute which failed to achieve the socialist goal to the fullest extent", "Article 25, would enable the court to ensure freedom guaranteed under that Article", "amendment of First Schedule and Fourth Schedule"],
    answer: 3
  },
  {
    id: 38,
    question: "Which among the following provisions of the Constitution of India is/are fulfilled by the National Social Assistance Programme launched by the Government of India?\n1. Fundamental Rights\n2. Fundamental Duties\n3. Directive Principles of State Policy",
    options: ["1 and 2", "1 and 3", "Only 3", "All of these"],
    answer: 2
  },
  {
    id: 39,
    question: "Which one among the following committees of the Parliament of India has no members of the Rajya Sabha?",
    options: ["Public Accounts Committee", "Estimates Committee", "Public Undertakings Committee", "Departmentally Related Standing Committee on Finance"],
    answer: 1
  },
  {
    id: 40,
    question: "In the SR Bommai vs Union of India case, which one among the following features of the Constitution of India was upheld by the Supreme Court as a basic structure?",
    options: ["Liberalism", "Secularism", "Dignity of the human person", "Freedom of religion"],
    answer: 1
  },
  {
    id: 41,
    question: "There are provisions in the Constitution of India which empower the Parliament to modify or annual the operation of certain provisions of the Constitution without actually amending them. They include\n1. any law made under Article 2\n2. any law made under Article 3\n3. amendment of First Schedule and Fourth Schedule",
    options: ["1 and 2", "2 and 3", "1, 2 and 3", "None of these"],
    answer: 0
  },
  {
    id: 42,
    question: "In which of the following cases did the Supreme Court rule that Constitutional Amendments were also laws under Article 13 of the Constitution of India, which could be declared void for being inconsistent with Fundamental Rights?",
    options: ["Keshavanand Bharati Case", "Golaknath Case", "Minerva Mills Case", "Maneka Gandhi Case"],
    answer: 0
  },
  {
    id: 43,
    question: "One of the following does not deal with atrocities on women",
    options: ["Bodhisattva Gautam Subra Chakroborty (1996)", "Chairman Railway Board Chandrima Das (2000)", "Maneka Gandhi Union of India (1978)", "Visakha State of Rajasthan (1997)"],
    answer: 2
  },
  {
    id: 44,
    question: "Consider the following statements: In India, a Metropolitan Planning Committee\n1. Is constituted under the provisions of the Constitution of India\n2. Prepares the draft development plans for metropolitan area\n3. Has the sole responsibility for implementing Government sponsored schemes in the metropolitan area\nWhich of the statements given above is/are correct?",
    options: ["1 and 2 only", "2 only", "1 and 3 only", "1,2 and 3"],
    answer: 0
  },
  {
    id: 45,
    question: "Which one of the following is not a constituent of biogas?",
    options: ["Methane", "Carbon dioxide", "Hydrogen", "Nitrogen dioxide"],
    answer: 3
  },
  {
    id: 46,
    question: "Which of the following gases is released from rice fields in the most prominent quantities?",
    options: ["Carbon dioxide", "Methane", "Carbon monoxide", "Sulphur dioxide"],
    answer: 1
  },
  {
    id: 47,
    question: "In normal adult human, what is the rate of heart beat per minute?",
    options: ["72-80", "70-75", "80-97", "82-87"],
    answer: 0
  },
  {
    id: 48,
    question: "Wavelengths of which of the following colour of the visible spectrum of light are maximally absorbed by green plants?",
    options: ["Green and Yeilow", "Red and Blue", "Green and Red", "Blue and Yellow"],
    answer: 1
  },
  {
    id: 49,
    question: "Which one of the following is considered normal blood pressure in man?",
    options: ["120/80 mm water", "120/80 mm blood", "120/80 mm mercury", "120/80 mm air"],
    answer: 2
  },
  {
    id: 50,
    question: "If excess fertilizer is applied to a plant without water, the plant will",
    options: ["be stunted in growth", "develop modifications", "die due to plasmolysis", "remain unaffected"],
    answer: 2
  },
  {
    id: 51,
    question: "Human body's main organ of balance is located in",
    options: ["inner part of ear", "middle part of ear", "front part of brain", "top part of vertebral column"],
    answer: 0
  },
  {
    id: 52,
    question: "White blood cells act",
    options: ["as a defence against infection", "as source of energy", "as a clotting agent", "as a medium for oxygen transport from lungs to tissues"],
    answer: 0
  },
  {
    id: 53,
    question: "Which one among the following will be absorbed fastest through the wall of digestive system?",
    options: ["Black coffee as a hot beverage", "DDT taken as a poison", "Raw alcohol taken as a drink", "Ice-cream as a desert"],
    answer: 2
  },
  {
    id: 54,
    question: "Vaseline was applied to both surfaces of the leaves of a plant. Which of the following process/ processes would be affected?\n1. Photosynthesis\n2. Respiration\n3. Transpiration",
    options: ["1, 2 and 3", "2 and 4", "3 and 4", "Only 4"],
    answer: 0
  },
  {
    id: 55,
    question: "Which one among the following is the generic name of the causal organism of Elephantiasis?",
    options: ["Filaria", "Microfilaria", "Wuchereria bancrofti", "Culex pipiens"],
    answer: 2
  },
  {
    id: 56,
    question: "Which one of the following is not an insect borne disease?",
    options: ["Beri-beri", "Kala-azar", "Malaria", "Plague"],
    answer: 0
  },
  {
    id: 57,
    question: "A recent survey (by Bloomberg) shows that the USA has fallen behind emerging markets in Brazil, China and India as the preferred place to invest. Why is it so?\n1. Unstable economic situation of the USA which the global investors feel not likely to improve in the near future.\n2. Global investors are finding Brazil, China and India to be actually more amenable to foreign investment.",
    options: ["Only 1", "only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 58,
    question: "Which one of the following causes the chikungunia disease?",
    options: ["Bacteria", "Helminthic worm", "Protozoan", "Virus"],
    answer: 3
  },
  {
    id: 59,
    question: "The average fixed cost curve will always be",
    options: ["a rectangular hyperbola", "a downward sloping convex to the origin curve", "a downward sloping straight line", "a U-shaped curve"],
    answer: 0
  },
  {
    id: 60,
    question: "'Inclusive growth' is a phrase used in India's",
    options: ["9th Plan", "10th Plan", "11th Plan", "12th Plan"],
    answer: 2
  },
  {
    id: 61,
    question: "Which one among the following is not a source of tax revenue for the Central Government in India?",
    options: ["Income tax", "Customs duties", "Service tax", "Motor Vehicle tax"],
    answer: 3
  },
  {
    id: 62,
    question: "The objective of agricultural price policy is:",
    options: ["to ensure that the producer gets a remunerative price", "to maintain a reasonable terms of trade between agricultural and nonagricultural sectors", "to protect the nonproducing consumer", "all of these"],
    answer: 3
  },
  {
    id: 63,
    question: "Which of the following functions is not performed by the Reserve Bank of India?",
    options: ["It acts as banker to central and state governments under agreements signed with them.", "It issues currency and coins of all denominations.", "It handles the borrowing programme of state governments.", "It maintains orderly conditions in the foreign exchange market."],
    answer: 1
  },
  {
    id: 64,
    question: "Private sector cannot be expected to invest in public goods because:",
    options: ["the returns on public goods are not attractive", "the problem of non-exclusion", "cost recovery is not adequate", "for direct return on investment"],
    answer: 1
  },
  {
    id: 65,
    question: "Government has recently allowed 100 percent Foreign Direct Investment (FDI) in many strategic sectors. Which of the following sectors has not been opened up?",
    options: ["Space", "Refinery", "ecommerce", "Power"],
    answer: 0
  },
  {
    id: 66,
    question: "Which of the following is not part of the second generation of economic reforms identified by the government?",
    options: ["Public Sector reform", "Legal systems reforms", "Oil sector reforms", "Reform of government and public institutions"],
    answer: 2
  },
  {
    id: 67,
    question: "During the 19th Century, British investment in India was confined mostly to:",
    options: ["core and infrastructure sector", "plantation sector", "agribusiness sector", "textiles"],
    answer: 0
  },
  {
    id: 68,
    question: "The spread of black money is a major threat to the economic stability of the country. Among the following which may not be a reason for the spread of black money?",
    options: ["increasing defence expenditure", "Shortage and black marketing in the 1950s and 1960s", "The regime of economic controls which prevailed before liberalization", "Manipulation of import export transactions"],
    answer: 0
  },
  {
    id: 69,
    question: "The Musalman', the handwritten daily newspaper in circulation since 1927, is published from which one of the following places?",
    options: ["Chennai", "Hyderabad", "Mysore", "Lucknow"],
    answer: 3
  },
  {
    id: 70,
    question: "Who among the following was thrice elected President of the Indian National Congress?",
    options: ["Dadabhai Naoroji", "Surendranath Banerjee", "Gopal Krishna Gokhl", "Shankaran Nair"],
    answer: 0
  },
  {
    id: 71,
    question: "Match the following List I(Person) - List II (Satyagraha)\nA. Raj Kumar Shukla- 1. Kheda Satyagraha\nB. Ambalal Sarabhai - 2. Ahmedabad Mill Strike\nC. Indulal Yagnik - 3. Bardoli Satyagraha\nD. Vallabhbhai Patel - 4. Champaran Satyagraha",
    options: ["3124", "4123", "4213", "3214"],
    answer: 2
  },
  {
    id: 72,
    question: "After the death of Raja Rammohan Roy, the Brahmo Samaj split into two sections; the Brahmo Samaj of India and the Adi Brahmo Samaj. Who were the leaders of the two sections, respectively?",
    options: ["Keshab Chandra Sen and Debendranath Tagore", "Radhakanta Deb and Debendranath Tagore", "Keshab Chandra Sen and Radhakanta Deb", "Debendranath Tagore and Radhakanta Deb"],
    answer: 0
  },
  {
    id: 73,
    question: "The Russian revolutionaries derived their ideology from the doctrines of",
    options: ["Lenin and Stalin", "Marx and Lenin", "Marx and Engels", "Lenin and Engels"],
    answer: 2
  },
  {
    id: 74,
    question: "To which among the following the residuary powers were conferred by the federation established by the act of 1935?",
    options: ["Federal legislature", "Provincial legislatures", "Governor-General", "Provincial Governors"],
    answer: 2
  },
  {
    id: 75,
    question: "Which of the following statements about Fourth Anglo Mysore War are correct?\n1. The Madras Council suggested a policy of rigorous and intense attack on Mysore.\n2. Lord Wellesley tried to revive the triple alliance.\n3. Tipu sent emissaries to Arabia, Versailles, Mauritius and Kabul enlisting support against the English.\n4. The war was of a very short duration though decisive.",
    options: ["2, 3 and 4", "1, 3 and 4", "2 and 4", "1 and 3"],
    answer: 0
  },
  {
    id: 76,
    question: "The earliest Buddhist literature which deal with the stories of the various birth of Buddha are",
    options: ["Vinaya pitakas", "Sutta pitakas", "Abhidamma pitakas", "Jatakas"],
    answer: 3
  },
  {
    id: 77,
    question: "Match the following List 1- List ||\nA. Iyothere Thass - 1. Satyashodhak Samaj\nB. Jyotiba Phule - 2. Dravida Kazhagam\nC. John Rathinam - 3. Self Respect Movement\nD. EV Ramaswami Naickar - 4. Dravida Mahajana Sabha",
    options: ["4213", "3124", "4123", "3214"],
    answer: 2
  },
  {
    id: 78,
    question: "The Dhamma propagated by Ashoka was",
    options: ["the tenets of Buddhism", "a mixture of the philosophies of Ajivikas and Charvakas", "a system of morals consistent with the tenets of most of the sects of the time", "the religious policy of the state"],
    answer: 0
  },
  {
    id: 79,
    question: "Several nationalist leaders in India wrote commentaries on the Bhagvad Geeta to argue the case for an ethical foundation to Indian nationalism, who among the following is an exception to it?",
    options: ["Sri Aurobindo", "Mahatma Gandhi", "Bal Gangadhar Tilak", "Ram Manohar Lohia"],
    answer: 2
  },
  {
    id: 80,
    question: "In the Gupta age, Varahamihira wrote the famous book, Brihat Samhita'. It was a treatise on",
    options: ["astronomy", "statecraft", "ayurvedic system of medicine.", "economics"],
    answer: 0
  },
  {
    id: 81,
    question: "Which one among the following was the primary reason behind the failure of the Young Bengal Movement in Bengal?",
    options: ["It did not appeal to educated people", "Its economic programme was not popular", "It was too radical", "It did not have good leaders"],
    answer: 2
  },
  {
    id: 82,
    question: "Consider the following statements about Syed Ahmed Khan, the founder of Muhammadan Anglo-Oriental College, Aligarh\n1. He was a staunch supporter of Indian National Congress.\n2. Muhammadan Anglo-Oriental College was set-up with the objective of promoting learning of Islamic education among the Muslims.",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 3
  },
  {
    id: 83,
    question: "Which of the four linguistic regions in South India remained unaffected by the Non Cooperation Movement (1921-22)?",
    options: ["Kerala", "Tamil Nadu", "Andhra Pradesh", "Karnataka"],
    answer: 3
  },
  {
    id: 84,
    question: "Which of the following features of the State of Arcot in 18th century South India are correct?\n1. The founders of the dynasty that ruled Arcot were Daud Khan Panni and Sa'adatullah Khan.\n2. Arcot became the site of a protracted struggle between the English and Dutch East India Companies from the 1740s.\n3. Decentralization was a key feature of the State of Arcot in the 18th century.\n4. The other major State to emerge in South India at this time was Mysore.",
    options: ["1 and 2 only", "1, 2 and 4", "3 and 4 only", "2 and 4 only"],
    answer: 1
  },
  {
    id: 85,
    question: "In which of the following State is Kakrapar Nuclear Power Station located?",
    options: ["Karnataka", "Tamil Nadu", "Maharashtra", "Gujarat"],
    answer: 3
  },
  {
    id: 86,
    question: "Match the following List I (Pass) List II (State)\nA. Zoji La Pass - 1. Sikkim\nB. Bara Lacha Pass - 2. Uttarakhand\nC. Jelep La Pass - 3. Himachal Preadesh\nD. Niti Pass - 4. Jammu and Kashmir",
    options: ["4132", "2314", "4312", "2134"],
    answer: 2
  },
  {
    id: 87,
    question: "Which of the following factors is/are responsible for high concentration of jute mills in the Hugli basin?\n1. Nearness to coal fields.\n2. Convenient dry climate for spinning and weaving.",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 1
  },
  {
    id: 88,
    question: "Israel has common borders with",
    options: ["Lebanon, Syria, Jordan and Egypt", "Turkey, Syria, Jordan and Yemen", "Lebanon, Syria, Turkey and Jordan", "Cyprus, Turkey, Jorden and Egypt"],
    answer: 0
  },
  {
    id: 89,
    question: "If the movement of the Earth's crust or a major climatic change makes an old stream young, it is called",
    options: ["consequent stream", "rejuvenation", "subsequent stream", "aggradation"],
    answer: 1
  },
  {
    id: 90,
    question: "If the earth did not have an atmosphere, temperature extremes between day and night would",
    options: ["increase", "decrease", "stay the same", "fluctuate rapidly"],
    answer: 0
  },
  {
    id: 91,
    question: "Which one of the following mountain ranges separates Europe from Asia?",
    options: ["Apenine", "Black Forest", "Ural", "Sulaiman"],
    answer: 2
  },
  {
    id: 92,
    question: "Wind is often found to blow in a hot summer day due to",
    options: ["conduction of heat between air and soil on the Earth", "radiation from the soil", "convection current of air", "None of the above"],
    answer: 0
  },
  {
    id: 93,
    question: "Why do Fold Mountains have enormous thickness of sedimentary rocks?",
    options: ["Due to deposition of sediments in a valley for millions of years", "Due to accumulation of sediments in a geosyncline", "The plains were folded into mountains", "The sediments were folded into recumbent and nappe folds"],
    answer: 1
  },
  {
    id: 94,
    question: "Which of the following statements regarding ozone layer within the atmosphere is/are correct?\n1. It absorbs most of the ultraviolet radiation found in the Sun's rays.\n2. Chlorofluorocarbons are serious threat to the ozone layer.",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 95,
    question: "The country that shares longest border with India is",
    options: ["China", "Bangladesh", "Nepal", "Pakistan"],
    answer: 1
  },
  {
    id: 96,
    question: "Which one among the following sequences of water bodies, from lower to higher salinity concentration, is correct?",
    options: ["Gulf of California-Baltic Sea-Red Sea-Arctic sea", "Baltic Sea-Arctic Sea-Gulf of California-Red Sea", "Red Sea-Gulf of California-Arctic Sea-Baltic Sea", "Arctic Sea-Gulf of California-Baltic Sea-Red Sea"],
    answer: 1
  },
  {
    id: 97,
    question: "Consider the following diagram North Pole Horse Latitude A Polar High Pressure Belts South Pole In the diagram given above, what does A denote?",
    options: ["Doldrums", "Trade winds", "Westerlies", "Easterlies"],
    answer: 0
  },
  {
    id: 98,
    question: "Which one among the following is called terrestrial planet?",
    options: ["Mercury", "Jupiter", "Saturn", "Uranus"],
    answer: 0
  },
  {
    id: 99,
    question: "Nearly 30% of the solar radiations return back to the space without contributing anything to the Earth's surface temperature. This amount of radiation is known as",
    options: ["Black body", "tropopause", "Earth's albedo", "mesopause"],
    answer: 2
  },
  {
    id: 100,
    question: "Which one among the following states does not form part of the Narmada basin?",
    options: ["Madhya Pradesh", "Gujrat", "Rajasthan", "Maharashtra"],
    answer: 2
  },
  {
    id: 101,
    question: "Match the following List I List II (Industrial production) (Place of production)\nA. Brassware 1. Kanchipuram\nB. Silk Sarees 2. Lucknow\nC. Chikkan Embroidery 3. Muradabad\nD. Sports Goods 4. Jalandhar",
    options: ["3124", "3214", "4213", "4123"],
    answer: 0
  },
  {
    id: 102,
    question: "A typical black hole is always specified by",
    options: ["a (curvature) singularity", "a horizon", "either a (curvature) singularity or a horizon", "a charge"],
    answer: 2
  },
  {
    id: 103,
    question: "Which one of the following pairs is not correctly matched?",
    options: ["Hindalco Industries: Novelis", "Tata Steel: Corus Group", "Jet Airways: Air Sahara", "Kingfisher Airlines: MDLR Airlines"],
    answer: 3
  },
  {
    id: 104,
    question: "Match the following List | (Player) List II (Sport)\nA. Gagan Narang - 1. Archery\nB. Akhil Kumar - 2. Swimming\nC. Mangal Singh - 3. Boxing\nD. Virdhawal Khade - 4. Rifle Shooting",
    options: ["4132", "2314", "4312", "2134"],
    answer: 2
  },
  {
    id: 105,
    question: "Which one of the following is a medium range surface to air missile?",
    options: ["Trishul", "Nag", "Prithvi", "Akash"],
    answer: 2
  },
  {
    id: 106,
    question: "Nearly 30% of the solar radiations return back to the space without contributing anything to the Earth's surface temperature. This amount of radiation is known as",
    options: ["Black body", "tropopause", "Earth's albedo", "mesopause"],
    answer: 2
  },
  {
    id: 107,
    question: "Bluetooth technology allows",
    options: ["wireless communications between equipments", "signal transmission on mobile phones only", "landline to mobile phone communication", "satellite television communication"],
    answer: 2
  },
  {
    id: 108,
    question: "Consider the following paragraph and identify the person referred to therein using the code given below She joined the diplomatic corps in 1949 and became the first woman diplomat of India. She was the Ambassador to Hungary, Ghana and the Netherlands.",
    options: ["CB Muthamma", "Nirupama Rao", "Chokila Iyar", "Meira Kumar"],
    answer: 0
  },
  {
    id: 109,
    question: "Which one of the following is the central theme of the Chipko Movement, started by Sunderlal Bahuguna in 1973?",
    options: ["Conservation of river water", "Protection of birds", "Protection of cheetahs", "Conservation of forests"],
    answer: 3
  },
  {
    id: 110,
    question: "Which one of the following dams is constructed across Krishna River?",
    options: ["Ukai Dam", "Krishna Sagar Dam", "Srisailam Dam", "Mettur Dam"],
    answer: 2
  },
  {
    id: 111,
    question: "Most of the communication satellites today are placed in a geostationary orbit. In order to stay over the same spot on the Earth, a geostationary satellite has to be directly above the",
    options: ["Tropic of Cancer", "Either North or South Pole", "Equator", "Tropic of Capricorn"],
    answer: 2
  },
  {
    id: 112,
    question: "Which among the following is/are example/examples of youth unrest in India?\n1. Naxalite movement\n2. Anti-foreigners movement in Asom\n3. Anti-Mandal Commission agitation",
    options: ["1,2 and 3", "2 and 3", "Only 2", "Only 3"],
    answer: 1
  },
  {
    id: 113,
    question: "Consider the following statements\n1. National Cadet Corps (NCC) is a preindependence organisation.\n2. The motto of NCC is Unity and Discipline.",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 1
  },
  {
    id: 114,
    question: "Which one of the following states has seen a series of strong public protests against the Armed Forces Special Powers Act in force in that state?",
    options: ["Nagaland", "Manipur", "Jammu and Kashmir", "Jharkhand"],
    answer: 2
  },
  {
    id: 115,
    question: "INS Vikramaditya, scheduled for induction into the Indian Navy soon, is the name given to",
    options: ["an aircraft carrier", "a nuclear submarine", "an amphibious assault vessel", "a stealth ship"],
    answer: 0
  },
  {
    id: 116,
    question: "What is the name of the strait where 'Adams bridge' is situated?",
    options: ["Bering Strait", "Cook Strait", "Palk Strait", "Taiwan Strait"],
    answer: 2
  },
  {
    id: 117,
    question: "Consider the following statements\n1. Rafael Nadal won Men's Singles French Open Tennis Tournament-2013, defeating Spanish compatriot David Ferrer.\n2. This is Nadal's maiden French Open title.",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 118,
    question: "Which one of the following is a programme that converts high level language to machine language?",
    options: ["Linker", "Assembler", "Interpreter", "Compiler"],
    answer: 3
  },
  {
    id: 119,
    question: "Which of the following statements about Marrakesh Treaty is/ are correct?\n1. The main goal of the treaty is to create a set of mandatory limitations and exceptions for the benefits of the blind and visually impaired.\n2. India has ratified the treaty.\n3. The treaty has come into force from July 2014.",
    options: ["1 only", "1 and 2 only", "2 only", "1, 2 and 3"],
    answer: 1
  },
  {
    id: 120,
    question: "Which of the following statements with regard to the proposed Asian Infrastructure Investment Bank is/are correct?\n1. India is one of the founding members of the Bank.\n2. The Bank is to be headquartered in Shanghai.",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  }
    ]
  },
  {
    id: 5, title: "Mock Test 5", topic: "Mix Questions",
    gradient: "from-emerald-500 via-green-500 to-teal-600",
    questions: [
      { id: 1, q: "Which one of the following statements about the Speaker of Lok Sabha is not correct?", opts: ["He shall vacate his office if he ceases to be a member of the House of the People.", "He may, at any time, resign by writing his resignation to the President of India.", "He may be removed from his office by a resolution of the House of the People passed by majority of all the then members of the House.", "While the office of the Speaker is vacant, the duties of the office shall be performed by the Deputy Speaker."], ans: 1 },
  { id: 2, q: "The writ of certiorari is issued by a superior court to", opts: ["an inferior court to stop further proceedings in a particular case", "an inferior court to transfer the record of proceedings in a case for review", "an officer to show his/her right to hold a particular office", "a public authority to produce a person detained by it before the court within 24 hours"], ans: 1 },
  { id: 3, q: "Who was the head of the commission constituted in 1953 for state reorganisation on the linguistic basis?", opts: ["Fazl Ali", "Jawahar Lal Nehru", "Lal Bahadur Shastri", "Pattabhi Sitaramayya"], ans: 0 },
  { id: 4, q: "Which of these features is inspired by the government of India Act 1935? 1) Office of the Governor 2) Public Service Commission 3) Emergency provision 4) Directive Principles of State Policy", opts: ["Only 1 and 4", "Only 2", "Only 1", "Only 1, 2 and 3"], ans: 3 },
  { id: 5, q: "In Part-IVA of the Constitution of India, which one of the following is not mentioned as a duty of every citizen of India?", opts: ["To render national service when called upon to do so", "To renounce practices derogatory to the dignity of women", "To value and preserve a unitary national culture", "To develop the spirit of inquiry and reform"], ans: 2 },
  { id: 6, q: "Which one of the following writs means 'you may have the body'?", opts: ["Habeas Corpus", "Mandamus", "Certiorari", "Quo Warranto"], ans: 0 },
  { id: 7, q: "Directive Principles of State Policy (DPSPs) provides for which of the following one: 1) The goals and objective that a society should adopt. 2) The rights that individuals should enjoy apart from the Fundamental Rights. 3) The policies that the government should adopt.", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], ans: 3 },
  { id: 8, q: "Who among the following is not a founding member of All India Trade Union Congress?", opts: ["Annie Besant", "Lala Lajpat Rai", "Joseph Baptista", "Diwan Chaman Lall"], ans: 0 },
  { id: 9, q: "Which of the following task performed by Election Commission of India? 1) To prepare electoral rolls. 2) Conduct of election to the office of the President and Vice- President of India. 3) Disqualify a Member of Parliament after the elections.", opts: ["1 only", "1 and 2 only", "2 only", "1, 2 and 3"], ans: 1 },
  { id: 10, q: "Which of the following statements regarding subordinate courts are correct? (1) They function at district and lower levels. (2) The pattern and designation of subordinate courts vary marginally from state to state. (3) They are administratively under the control of State Governments, and High Courts have a negligible role in it.", opts: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"], ans: 0 },
  { id: 11, q: "Which among the following is/are incorrect about the legislative council and Rajya Sabha? 1) Article 80 deals with the provisions of the Rajya Sabha. 2) Article 169 deals with provisions of creation/ abolition of the legislative council in the state. 3) Both MLCs and Rajya Sabha MPs can vote in the election for the President.", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "3 only"], ans: 3 },
  { id: 12, q: "Match the following: A) Vigilance commission B) Census commission C) Finance commission D) National Statical commission with 1) Unbiased data 2) Resources sharing 3) Home affairs 4) Corruption", opts: ["A1 B2 C3 D4", "A4 B3 C2 D1", "A1 B2 C4 D3", "A3 B2 C1 D4"], ans: 1 },
  { id: 13, q: "The provisions for the distribution of power between the Centre and the States is derived from which of the following sources?", opts: ["Minto-Morley Reforms, 1909", "Montague-Chelmsford Act, 1919", "Government of India Act, 1935", "Indian Independence Act, 1947"], ans: 2 },
  { id: 14, q: "Which of the following statements regarding Money bill and Rajya Sabha is not correct?", opts: ["As per the provisions of article 109 of the Constitution, the Rajya Sabha has limited powers with respect to Money Bills.", "Rajya Sabha must return the money bill to the Lok Sabha within a period of 15 days from the date of its receipt, with or without recommendations.", "Money Bill and Finance bill can only be introduced in the Lok Sabha.", "If the Lok Sabha does not accept any of the recommendations of the Rajya Sabha, the Money Bill is deemed to have been passed."], ans: 1 },
  { id: 15, q: "Consider the following statement with regard to Twenty-fourth Amendment: 1) It amended article 368 2) According to it, Assent of the President is not required for a constitutional amendment.", opts: ["Only 1 is correct", "Only 2 is correct", "Both are correct", "None is correct"], ans: 0 },
  { id: 16, q: "Consider the following statements regarding Motion and Resolution: 1) All resolutions come from motions, but not all motions can be resolutions. 2) Resolutions are proposals with the aim of making the members deliberated on the issue. 3) A Resolution can be put forward verbally, whereas a Motion is written.", opts: ["1 only", "2 only", "1 and 2", "2 and 3"], ans: 0 },
  { id: 17, q: "Which of the following statement is not true about the National Party in India?", opts: ["The status of National Party is reviewed every 6 years.", "National People's Party of Meghalaya is a National Party", "National party can have a maximum of forty Star campaigners.", "National parties are allotted a reserved symbol."], ans: 0 },
  { id: 18, q: "Consider the following statement with regard to the 42nd constitutional amendment 1976: 1) Socialist, secular and Integrity words are added. 2) fundamental duties were added.", opts: ["Only 1 is correct", "Only 2 is correct", "Both are correct", "None is correct"], ans: 2 },
  { id: 19, q: "Which among the following Articles is related to the President's Special Address?", opts: ["Article 84", "Article 75", "Article 86", "Article 87"], ans: 3 },
  { id: 20, q: "Consider the following statements: 1) Article 24 forbids employment of children below 14. 2) Article 24 provides certain restriction on 'Freedom of Religion.' 3) The Indian Constitution allows propagation of religion.", opts: ["1 only", "1 and 3 only", "2 and 3 only", "All of the above"], ans: 1 },
  { id: 21, q: "With regard to National Emergency, which of the following statements are incorrect: 1) State council of ministers stand dismissed 2) President makes laws for the state 3) There is a maximum period prescribed 4) It can be revoked by the Lok Sabha", opts: ["1, 2 and 3 only", "4 only", "2 and 4 only", "All of the above"], ans: 0 },
  { id: 22, q: "Consider the following reasons for the decline of Budhhism in India: 1) Sectarian conflicts 2) Loss in public/royal support 3) Central Asia invasions", opts: ["1, 2 and 3", "1 and 2", "Only 1", "1 and 3"], ans: 0 },
  { id: 23, q: "Who among the following renounced his knighthood in protest for Jallianwala Bagh massacre?", opts: ["Rabindranath Tagore", "Gopal Krishna Gokhale", "Dadabhai Naoroji", "Bhagat Singh"], ans: 0 },
  { id: 24, q: "1) The first President of Congress Socialist Party was Acharya Narendra Deva. 2) Moti Lal Nehru, attended the Congress of Oppressed Nationalities at Brussels (1927).", opts: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"], ans: 0 },
  { id: 25, q: "Who among the following was/were the founder Ghadar Party? 1) Lala Har Dayal 2) Sohan Singh Bhakna 3) Mohammed Barkatullah 4) Bhagwan Singh", opts: ["Only 1 and 2", "Only 1, 2 and 3", "Only 2, 3 and 4", "All of the above"], ans: 0 },
  { id: 26, q: "Consider the following statements about Rash Bihari Bose: 1. Worked as head clerk at FRI Dehradun. 2. Involved in Hardinge assassination attempt, IIL, INA. 3. Honoured with Rising Sun in 1943.", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], ans: 3 },
  { id: 27, q: "Consider the following statements about the Doctrine of Lapse: 1. Satara was the first state annexed. 2. Queen of Jhansi spearheaded revolt of 1857 in opposition.", opts: ["1 only", "2 only", "1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 28, q: "Match List I (Literature) with List II (writer): a. Malavikagnimitram b. Prakrit Pangalam c. Panchatantra d. Prithviraj Vijay", opts: ["a-3, b-1, c-2, d-4", "a-4, b-3, c-2, d-1", "a-2, b-1, c-4, d-3", "a-4, b-2, c-3, d-1"], ans: 2 },
  { id: 29, q: "Which of the following statements are correct regarding Vijayanagara Empire: 1) Women were not given high position. 2) Child marriage, polygamy and sati were absent.", opts: ["1 only", "2 only", "1 and 2 only", "Neither of the two"], ans: 3 },
  { id: 30, q: "Who among the following was not part of the Kanpur Bolshevik Conspiracy?", opts: ["S.A Dange", "M.N. Roy", "S V Ghate", "Singaravelu Chettiar"], ans: 2 },
  { id: 31, q: "With reference to Chisthi Silsilah: 1) Limited geographical reach 2) Main centre near Ajmer 3) Sheikh Shihabuddin Suhrawardi was famous Sufi.", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "3 only"], ans: 2 },
  { id: 32, q: "With reference to the Mughals: 1. Referred to as Timurids. 2. Founded by Babur, related to Chengiz Khan through his father.", opts: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"], ans: 0 },
  { id: 33, q: "1) Ramakrishna Paramahamsa laid foundation of Ramakrishna Math. 2) Recognised oneness of all religions. 3) Swami Vivekanand advocated simple living without technology.", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], ans: 0 },
  { id: 34, q: "Which among the following statements is incorrect regarding the Indian Council Act of 1892?", opts: ["In this Act, out of a total of 24 members, 6 were Indians.", "The Act has given the right to ask questions related to the budget.", "The Act has increased the number of non-official members.", "Legislative Councils empowered to make new laws."], ans: 0 },
  { id: 35, q: "Wood's Despatch (1854): I. Educated in English/native. II. Private schools granted aids. III. Women's education not emphasised. IV. Universities set up.", opts: ["I, II and III", "II, III, and IV", "I, II and IV", "I, III, and IV"], ans: 2 },
  { id: 36, q: "Mahmud Ghaznavi: 1) Invaded 17 times (1001-1027). 2) Invaded to annex territory.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 1 },
  { id: 37, q: "Which was the first capital of Satvahana dynasty?", opts: ["Nagarjunakonda", "Vijayanagara", "Amaravati", "Pratisthana"], ans: 3 },
  { id: 38, q: "Swarajists and No changers: 1. Council entry = Swarajists 2. Defeat Public Safety Bill = Swarajists 3. Motilal/CR Das = No changers 4. Khadi/Charkha = No changers.", opts: ["1, 2 and 3", "1, 2 and 4", "2, 3 and 4", "All are correct"], ans: 1 },
  { id: 39, q: "Revolutionary activities: 1) Withdrawal of NCM led to revival. 2) HRA was a revolutionary group.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 40, q: "Mauryan Empire: 1. Admin structure influenced by Achaemenid rulers. 2. Ashoka's Greek/Aramaic inscriptions in Kandahar.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 41, q: "Which is the second largest river basin of India?", opts: ["Ganga basin", "Godavari basin", "Krishna basin", "Mahanadi basin"], ans: 1 },
  { id: 42, q: "Cyclones: 1) Clockwise in Northern, counterclockwise in Southern. 2) Western coast more severely affected.", opts: ["1 only", "2 only", "1 and 2", "Neither of the two"], ans: 3 },
  { id: 43, q: "Which one of the following is not related to wind erosion?", opts: ["Wind gap", "Zeugen", "Dreikanter", "Demoiselle"], ans: 0 },
  { id: 44, q: "Match Discontinuities: I. Mohorivic II. Repiti III. Gutenberg IV. Lehmann with Layers.", opts: ["3-4-1-2", "3-2-1-4", "4-1-2-3", "1-4-3-2"], ans: 2 },
  { id: 45, q: "Which of the following is not a type of Metamorphic Rock mineral?", opts: ["feldspars", "Garnet", "Staurolite", "Epidote"], ans: 0 },
  { id: 46, q: "Match Lakes with States: a. Kaliveli b. Khajjiar c. Khecheopalri d. Vembanad", opts: ["a-2, b-1, c-3, d-4", "a-2, b-3, c-1, d-4", "a-4, b-1, c-3, d-2", "a-4, b-3, c-1, d-2"], ans: 3 },
  { id: 47, q: "Europa is a moon of which of the following planets?", opts: ["Jupiter", "Saturn", "Neptune", "Mars"], ans: 0 },
  { id: 48, q: "Cause of 'Sheet-Flood' in western Rajasthan: 1) Scanty rainfall 2) Sudden high-intensity rain 3) Loose sandy soil", opts: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"], ans: 2 },
  { id: 49, q: "Weathering: 1) Physical disintegration only. 2) Differs in climatic conditions.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 1 },
  { id: 50, q: "Mekong river: 1) Rises in Tibetan Plateau 2) Delta in Southern Cambodia.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 51, q: "Committees: 1) Alagh 2) Lakdawala 3) Tendulkar 4) Rangarajan", opts: ["1 and 2 only", "2, 3 and 4 only", "1, 2 and 3 only", "All of the above"], ans: 3 },
  { id: 52, q: "When was the Sarvodaya plan first published?", opts: ["1950", "1948", "1975", "1981"], ans: 0 },
  { id: 53, q: "1) India's NS and EW extent numerically equal in degrees. 2) Standard Meridian passes through Mirzapur.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 54, q: "Perfect competition: 1) Buyers/sellers find each other at no cost. 2) No one affects prices.", opts: ["1 Only", "2 Only", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 55, q: "Match National Parks: A) Indravati B) Mollem C) Kalesar D) Betla", opts: ["A-4 B-3 C-2 D-1", "A-4 B-2 C-3 D-1", "A-4 B-1 C-3 D-2", "A-3 B-4 C-2 D-1"], ans: 0 },
  { id: 56, q: "The term Corona of the sun refers to:", opts: ["Bright dark spots present on the Sun", "bright ring-like image present on the Chromosphere", "the outermost part of the Sun's atmosphere", "The diamond ring formed during the eclipse"], ans: 2 },
  { id: 57, q: "CRR: 1) Except Co-op banks required. 2) Banks not paid interest. 3) RBI imposes penalty. 4) Independent of financial size.", opts: ["1, 2 and 4 only", "1, 2 and 3 only", "2, 3 only", "2, 3 and 4 only"], ans: 3 },
  { id: 58, q: "Montreux Record: 1) Register of wetlands with ecological changes. 2) Part of Ramsar List. 3) No wetlands in India included.", opts: ["1 & 2 only", "2 only", "1 & 3 only", "2 & 3 only"], ans: 0 },
  { id: 59, q: "Essential Commodities Act: 1) Only agricultural 2) Govt fix price/stock limits.", opts: ["1 only", "2 only", "Both 1 & 2", "Neither 1 nor 2"], ans: 2 },
  { id: 60, q: "Diseases: 1) Minamata (mercury) 2) Blue baby (cadmium) 3) Pneumoconiosis (coal dust)", opts: ["1 only", "2 and 3 only", "1 and 2 only", "1 and 3 only"], ans: 3 },
  { id: 61, q: "1) Vertical movements due to met/gravitational effects. 2) Met effects = surge, gravitational = tide.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 62, q: "Match soils with states: 1) Red 2) Black 3) Alluvial 4) Desert", opts: ["1-b, 2-c, 3-a, 4-d", "1-a, 2-b, 3-c, 4-d", "1-b, 2-a, 3-c, 4-d", "1-b, 2-a, 3-d, 4-c"], ans: 0 },
  { id: 63, q: "Which of the following plant species is known as 'the Queen of Himalayan Flowers'?", opts: ["Blue poppy", "Blue Himalayan anemone", "Yellow Himalayan Flax", "Drumstick primrose"], ans: 0 },
  { id: 64, q: "Rashtriya Vayoshri Yojana: 1) Assisted-living devices. 2) Only BPL. 3) Financed through Senior Citizens' Welfare Fund.", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], ans: 3 },
  { id: 65, q: "Match Schemes with Ministries: 1) Stand up India 2) NFSM 3) PMEGP 4) PMJDY", opts: ["Only 1", "1 and 2", "3 and 4", "1, 2, 3 and 4"], ans: 2 },
  { id: 66, q: "Revenue/capital receipts: 1) Capital receipts only non-debt. 2) Revenue receipts do not lead to claim. 3) Loans from RBI form crucial part.", opts: ["1 only", "2 only", "2 and 3 only", "1, 2 and 3"], ans: 2 },
  { id: 67, q: "1) GNP = GDP + factor income 2) NNP = GNP - depreciation 3) Real GDP calculated at prevailing prices 4) Base year comparison.", opts: ["only 2", "only 1 and 2", "only 2 and 3", "all 1, 2, 3 and 4"], ans: 0 },
  { id: 68, q: "Which organisation launched a Report on India's Gig and Platform Economy?", opts: ["Economic Advisory Council", "Minister of Finance", "NITI AAYOG", "None of the above"], ans: 2 },
  { id: 69, q: "Assertion (A): Economic development includes changes social/cultural. Reason (R): Defined as process where real national/per capita income increases.", opts: ["Both (A) and (R) true, (R) correct explanation", "Both true, (R) not correct explanation", "(A) is true, (R) is false", "(A) is false, (R) is true"], ans: 2 },
  { id: 70, q: "Kempegowda International Awards winners: 1) Prakash Padukone 2) NR Narayana Murthy 3) SM Krishna 4) Kichcha Sudeep", opts: ["1 and 2 Only", "1, 2, and 3 Only", "2, 3, and 4 Only", "1, 3, and 4 Only"], ans: 1 },
  { id: 71, q: "Which three new countries awarded membership status by ICC (July 2022)?", opts: ["New Guinea, Mali, Etihiopia", "Côte D'Ivoire, Cambodia, Uzbekistan", "Cambodia, Kazakhstan, Uzbekistan", "Kazakhstan, Côte D'Ivoire, Cambodia"], ans: 1 },
  { id: 72, q: "Who won the Tour De France 2022 title?", opts: ["Jonas Vingegaard", "Diego Costa", "Tadej Pogacar", "Egan Bernal"], ans: 0 },
  { id: 73, q: "India held a maritime partnership exercise (MPX) with which country?", opts: ["South Korea", "Japan", "Seychelles", "Philippines"], ans: 1 },
  { id: 74, q: "Unemployment which occurs when workers move from one job to another is known as", opts: ["Seasonal unemployment", "Cyclic unemployment", "Frictional unemployment", "Technological unemployment"], ans: 2 },
  { id: 75, q: "FCI: 1) Statutory body under Consumer Affairs. 2) Set up in 1965.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 76, q: "Which is false about Bhajan Sopori?", opts: ["Belonged to Sufiyana Gharana", "Received Padma Shri in 2005", "Received Sangeet Natak Academy Award in 1992", "Saint of Santoor"], ans: 1 },
  { id: 77, q: "RTGS: 1) DNS basis, settles in batches. 2) Primarily for large value transactions.", opts: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"], ans: 1 },
  { id: 78, q: "Nyaya Mitra Scheme is related to?", opts: ["15-20 years old pending cases HC/Sub", "10-15 years old pending cases SC/District", "05-10 years old pending cases SC/HC", "10-15 years old pending cases HC/Subordinate"], ans: 3 },
  { id: 79, q: "David Trimble has passed away. Related to which field?", opts: ["Economist", "Politician", "Writer", "Physicist"], ans: 1 },
  { id: 80, q: "JJM scheme: 1. Launched 2019. 2. Goa, Telangana... achieved 100%. 3. Tap connections by 2024 to old households.", opts: ["1&2only", "2&3 only", "1,2&3", "1&3 only"], ans: 2 },
  { id: 81, q: "Which country decided to quit the ISS after 2024?", opts: ["The USA", "Russia", "South Korea", "Japan"], ans: 1 },
  { id: 82, q: "What is LOFAR (Low Frequency Array)?", opts: ["World's most powerful radio antenna", "NASA space technology", "Satellite arrangement", "Wireless communication technology"], ans: 0 },
  { id: 83, q: "In which city is headquarters of Asian Development Bank located?", opts: ["Manila", "Singapore", "Bangkok", "Jakarta"], ans: 0 },
  { id: 84, q: "Which of the following festivals is celebrated in Uttarakhand?", opts: ["Vishu", "Phool Dei", "Dol jatra", "Nuakhai"], ans: 1 },
  { id: 85, q: "Fouaad Mirza is an Indian", opts: ["golfer", "boxer", "cricketer", "equestrian"], ans: 3 },
  { id: 86, q: "Traditionally, the dhrupad style of singing was performed with which type of musical instrument?", opts: ["Dholak", "Table", "Tanpura", "Sitar"], ans: 2 },
  { id: 87, q: "World Trade and Development Report is published by which organization?", opts: ["International Monetary Fund", "World Trade Organization", "World Bank", "UNCTAD"], ans: 3 },
  { id: 88, q: "Which of the following is a book by Vikram Seth?", opts: ["The Ocean of Churn", "River of Smoke", "Riot At Misri Mandi", "The Mistress of Spices"], ans: 2 },
  { id: 89, q: "Which of the following wetland site is located in Odisha?", opts: ["Rudrasagar Lake", "Deepor Beel", "Bhitarkanika Mangroves", "Bhoj Wetland"], ans: 2 },
  { id: 90, q: "A body is falling freely under gravity in vacuum. Which remains constant?", opts: ["Potential energy", "Kinetic energy", "Total linear momentum", "Total mechanical energy"], ans: 3 },
  { id: 91, q: "Which solution does not conduct electricity?", opts: ["Sugar solution", "vinegar solution", "Lemon juice solution", "Caustic soda solution"], ans: 0 },
  { id: 92, q: "Loudness of sound can be determined by", opts: ["Amplitude of vibration", "Ratio of amplitude and frequency", "Frequency of vibration", "Product of amplitude and frequency"], ans: 0 },
  { id: 93, q: "Which of the following place experience the least force of gravity?", opts: ["Equator", "Poles", "A point between equator and a pole", "None"], ans: 0 },
  { id: 94, q: "Which of the following magnetic material gets slightly repelled by the magnetic field?", opts: ["Ferromagnetic material", "Diamagnetic material", "Paramagnetic material", "Conducting material"], ans: 1 },
  { id: 95, q: "If a glass prism is placed in the contact of sunlight, which of the following rays will be refracted the least?", opts: ["Red", "Blue", "Green", "Yellow"], ans: 0 },
  { id: 96, q: "In which medium light travels fastest?", opts: ["Glass", "Air", "Diamond", "Vacuum"], ans: 3 },
  { id: 97, q: "All are false regarding how a sound wave differs from a light wave except:", opts: ["Cannot diffract while a light wave can", "Is Produced by an oscillating object while a light wave isn't", "Cannot travel through a vacuum", "Exhibit a variety of frequencies while light wave has a single frequency."], ans: 2 },
  { id: 98, q: "If an object having mass of 1 kg is subjected to a force of 1 N it moves with", opts: ["a speed of 1 m/s", "a speed of 1 km/s", "an acceleration of 10 m/s^2", "an acceleration of 1 m/s^2"], ans: 3 },
  { id: 99, q: "A body is falling freely under the action of gravity alone in vacuum. Which remains constant?", opts: ["Potential energy", "Kinetic energy", "Total liner momentum", "Total mechanical energy"], ans: 3 },
  { id: 100, q: "Which of the following plays vital role in photosynthesis?", opts: ["Chloroplast", "Centrosome", "Tonoplast", "Nematoblast"], ans: 0 },
  { id: 101, q: "Which of the following disease is non-communicable?", opts: ["Cholera", "Chicken-pox", "Tuberculosis", "Arthritis"], ans: 3 },
  { id: 102, q: "Which of the following part of the plant participate in sexual reproduction-", opts: ["Leaf", "Root", "Flower", "Stem"], ans: 2 },
  { id: 103, q: "Seed formation without fertilization is the process of", opts: ["Germination", "Apomixis", "Sporulation", "Budding"], ans: 1 },
  { id: 104, q: "The condition of flower with both androecium and gynoecium are known as", opts: ["Stamen", "Bisexual flowers", "Pistil", "Unisexual flower"], ans: 1 },
  { id: 105, q: "Blood group statements: 1. A donates to A, AB. 2. AB donates to A, B, AB, O. 3. O donates to any. 4. O receives from any.", opts: ["1, 2, 3 and 4", "1 and 2 only", "3 and 4 only", "1 and 3 only"], ans: 3 },
  { id: 106, q: "Which one among the following statements is not correct?", opts: ["Pulses are rich in proteins", "Milk is a rich source of Vitamin A", "Cereals are very poor source of carbohydrates", "Vegetables are rich source of minerals"], ans: 2 },
  { id: 107, q: "Which one among the following statements is correct?", opts: ["Prokaryotic cells possess nucleus.", "Cell membrane is present both in plant and animal cells.", "Mitochondria and chloroplasts are not found in eukaryotic cells.", "Ribosomes are present in eukaryotic cells only."], ans: 1 },
  { id: 108, q: "Which one of the following diseases in humans can spread through air?", opts: ["Dengue", "Tuberculosis", "HIV-AIDS", "Goitre"], ans: 1 },
  { id: 109, q: "The meristem which occurs between mature tissues is known as", opts: ["Intercalary", "Primary", "Lateral", "Apical"], ans: 0 },
  { id: 110, q: "Match Polymers and Uses: 1. Bakelite 2. Polythene 3. Teflon 4. Melamine", opts: ["1-b 2-c 3-a 4-d", "1-b 2-c 3-d 4-a", "1-a 2-b 3-c 4-d", "1-c 2-d 3-a 4-b"], ans: 1 },
  { id: 111, q: "A chemical compound becomes hard on mixing with water. Used in surgery to maintain joints. Name the compound.", opts: ["Baking soda", "Washing soda", "Sodium hydroxide", "Plaster of Paris"], ans: 3 },
  { id: 112, q: "Why melting and boiling points of hydrocarbons change with increase in molar mass?", opts: ["Intermolecular forces", "Intramolecular forces", "Van der walls forces", "Covalent bonding"], ans: 0 },
  { id: 113, q: "Naphthalene balls disappear with time without leaving any residue because of", opts: ["Sublimation", "Evaporation", "Diffusion", "None of the above"], ans: 0 },
  { id: 114, q: "When an iron nail dipped into the copper sulphate solution, then its colour changes due to", opts: ["Decomposition reaction", "Precipitation reaction", "Displacement reaction", "Combination reaction"], ans: 2 },
  { id: 115, q: "The most electronegative element among the following is", opts: ["sodium", "bromine", "fluorine", "oxygen"], ans: 2 },
  { id: 116, q: "Which poisonous gas can be prepared from chlorine gas?", opts: ["Phosgene gas", "Chloropicrin gas", "Both", "None of these"], ans: 2 },
  { id: 117, q: "What was an important drawback in Mendeleev's periodic table?", opts: ["Position of carbon", "Position of noble gases", "Position of isotopes", "None of these"], ans: 2 },
  { id: 118, q: "Which colour of ash is formed during the burning of a magnesium ribbon in the presence of air?", opts: ["Black", "White", "Yellow", "Pink"], ans: 1 },
  { id: 119, q: "Which of the following processes is used most often in the dairy industry?", opts: ["Centrifugal separation", "Sedimentation theory", "Crystal growth", "All of these"], ans: 0 },
  { id: 120, q: "Arrange the following historical events in chronological order: I. Non-Cooperation Movement II. Civil Disobedience Movement III. Chauri-Chaura", opts: ["I, II, III", "I, III, II", "II, I, III", "III, II, I"], ans: 1 }
     ]
  },
  {
    id: 6, title: "Mock Test 6", topic: "Mix Questions",
    gradient: "from-blue-500 via-cyan-400 to-teal-400",
    questions: [
      { id: 1, q: "Article 338B in the Indian Constitution provides for which among the following bodies?", opts: ["National Commission for Backward Classes", "National Commission for Scheduled Tribes", "National Commission for Scheduled Castes", "Both B and C"], ans: 0 },
  { id: 2, q: "Arrange the following states of India in the order of their Legislative Assembly's strength (i.e. from largest to lowest). 1) Madhya Pradesh 2) Gujarat 3) Rajasthan 4) Karnataka", opts: ["1, 2, 3, 4", "1, 4, 3, 2", "4, 1, 3, 2", "4, 3, 1, 2"], ans: 1 },
  { id: 3, q: "Consider the following statements regarding Third Judges Case: 1) The Third Judges case was a Presidential reference in the year 1998. 2) As per the judgement by this case, Chief Justice won't be the only one as a part of the 'consultation' process.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 4, q: "Which among the following is/are correct with respect to the objectives of the Curative Petition?", opts: ["It avoids miscarriage of justice.", "It prevents abuse of process.", "Both A & B", "Neither A nor B"], ans: 2 },
  { id: 5, q: "Which among the following Articles deals with the separation of the Judiciary from the executive?", opts: ["Article 45", "Article 48", "Article 49", "Article 50"], ans: 3 },
  { id: 6, q: "Consider the following statements regarding Positive and Negative Liberty: 1) Positive liberty is the absence of obstacles, barriers or constraints. 2) Negative liberty is an important attribute of a Socialist state.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 3 },
  { id: 7, q: "The word Justice in the Preamble embraces how many type(s) of forms?", opts: ["1", "2", "3", "4"], ans: 2 },
  { id: 8, q: "Which among the following is/are fundamental rights available to both Indian citizens & foreigners except enemy aliens? 1) Article 27 2) Article 28 3) Article 29 4) Article 30", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "3 and 4 only"], ans: 0 },
  { id: 9, q: "Article 22 grants which of the following protections to persons who are detained under a preventive detention law: 1) Right to be produced before a magistrate within 24 hours 2) Right to be informed of the grounds of arrest 3) The detention of a person cannot exceed three months unless an advisory board reports sufficient cause for extended detention", opts: ["1 and 2 only", "2 only", "3 only", "1 and 3 only"], ans: 2 },
  { id: 10, q: "Which of the following statement is/are correct about National Emergency? 1) Proclamation of external Emergency include the ground of war or external aggression. 2) The President can declare a national emergency only after the actual occurrence of war in country. 3) The President can invoke a national emergency only after receiving a written recommendation from the Cabinet.", opts: ["3 only", "2 and 3 only", "1 and 3 only", "1 and 2 only"], ans: 2 },
  { id: 11, q: "Consider the following statements: 1) The National Commission for SCs and STs have been formed under articles 338 and 338-A respectively. 2) The conditions of service and tenure of office of the members of commissions are determined by the Parliament.", opts: ["1 only", "2 only", "1 and 2", "Neither of the two"], ans: 0 },
  { id: 12, q: "Which among the following statements is correct?", opts: ["Adjournment: It only terminates a sitting and not a session of the House. It is done by the president of India.", "Prorogation: It terminates a session of the House. It is done by the presiding officer of the House.", "Adjournment sine die: It terminates a sitting of the House for an indefinite period", "All of the above"], ans: 2 },
  { id: 13, q: "'Prorogation' of a house of the state legislature is when the house is adjourned sine die. Who among the following is/are competent authority to declare prorogation of a house of the state legislature? 1) Speaker of the legislative assembly 2) Chairman of the legislative council 3) The Governor", opts: ["Only 1", "Only 1 and 2", "Only 1 and 3", "All of the above"], ans: 3 },
  { id: 14, q: "Which of the following list of expenditure is/are Non-Votable by the Parliament of India? 1) Pension, Salaries and allowances of the judges of the High Court. 2) Salaries and allowances of the Speaker of Lok Sabha and the Chairman of the Rajya Sabha. 3) Administrative expenses of the Union Public Service Commission. 4) Salary, allowances and pension of the Attorney General of India.", opts: ["1 and 2 only", "3 and 1 only", "2 and 3 only", "2, 3 and 4 only"], ans: 2 },
  { id: 15, q: "Consider the following statements about \"Advocate-General for the State\": 1) He shall hold office during the pleasure of the Governor. 2) He shall receive such remuneration as the State Legislature may determine.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 0 },
  { id: 16, q: "Consider the following statements with reference to Indian Political System: 1) The Speaker of Lok Sabha summons a joint sitting of both the Houses of Parliament. 2) President can make regulations for the peace, progress and good government of the Delhi, Chandigarh, Andaman and Nicobar Islands, Lakshadweep, Dadra and Nagar Haveli and Daman and Diu.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 3 },
  { id: 17, q: "With reference to the Financial Powers of the President consider the following statements: 1) Money bills can be introduced in the Parliament only on the prior recommendation of the President. 2) No demand for a grant can be made except on the recommendation of the President.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 18, q: "Consider the following statements regarding removal of Vice President: 1) There is no ground has been mentioned in the Constitution for his removal. 2) The resolution for removal can be introduced in either house. 3) The office of the President and the Vice President can be combined in one person after removal. Which of the above statements is/are incorrect?", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "3 only"], ans: 1 },
  { id: 19, q: "Chairman of State public Service Commission (SPSE) is appointed by:", opts: ["Appointment committee of the cabinet", "President", "The chief minister of state", "Governor"], ans: 3 },
  { id: 20, q: "Which of the following persons has been appointed as the MD and CEO of National Stock Exchange of India?", opts: ["Ashish Kumar Chauhan", "Ranjan Desai", "Chitra Ramakrishna", "Ravi Narain"], ans: 0 },
  { id: 21, q: "Recently, which of the following ports of India has become the first major port of the country to become 100% Landlord port?", opts: ["Jawaharlal Nehru Port", "Kandla Port", "Mormugao Port", "Tuticorin Port"], ans: 0 },
  { id: 22, q: "Recently the Government launched an app called 'Repos Pay'. This app is used for which of the following things?", opts: ["To get the information regarding Repo Rate Change by the RBI on app", "To repurchase the Government Bonds on app", "To order a Mobile Electric Charging Vehicle on app", "To position a restaurant nearby and Pay online on app"], ans: 2 },
  { id: 23, q: "Which of the following Indian Armed forces has organised the seminar called \"SWAVLAMBAN\" 2022?", opts: ["Indian Army", "Indian Air Force", "Indian Navy", "Indian Coast Guard"], ans: 2 },
  { id: 24, q: "Recently, Which among the following nations has become a full time member of the Shanghai Cooperation Organisation (SCO)?", opts: ["Iran", "Iraq", "Mongolia", "Nepal"], ans: 0 },
  { id: 25, q: "Recently, the Central Government formed a committee on Minimum Support Price. Who among the following persons chaired the committee?", opts: ["Sanjiv Agrawal", "Rakesh Asthana", "Ramesh Chand", "Sanjay Agrawal"], ans: 3 },
  { id: 26, q: "Which of the following states topped the India Innovation Index 2022 released by the NITI AAYOG?", opts: ["Maharashtra", "Manipur", "Kerala", "Karnataka"], ans: 3 },
  { id: 27, q: "Which of the following co-indicator is not a part of Human Development Index?", opts: ["Education", "Life expectancy at births", "Per capita income", "Unemployment & Poverty"], ans: 3 },
  { id: 28, q: "Who coined the word 'Laisser-faire'?", opts: ["Adam Smith", "Francois Quesnay", "Ferdinand Galiavi", "Milton Friedman"], ans: 1 },
  { id: 29, q: "Which among the following is a correct statement regarding the difference between Slow down and Recession?", opts: ["An economic recession signifies a drop in the GDP, while a slowdown is merely a decline in the growth rate of the GDP.", "Recession reduces an individual's actual income while the slowdown is drop in the growth of that income.", "A slowdown usually precedes a recession but does not necessarily lead to recession.", "All the above are correct"], ans: 3 },
  { id: 30, q: "The Bureau of Indian Standards (BIS) formulates standards for which of the following sectors: 1) Water Resources 2) Mechanical Engineering 3) Medical Equipment 4) Textiles 5) Transport Engineering", opts: ["Only 2, 3 and 4", "Only 1, 2, 3 and 4", "Only 2, 3, 4 and 5", "1, 2, 3, 4 and 5"], ans: 3 },
  { id: 31, q: "Which among the following incorrectly explains Quinary and Quinary activities?", opts: ["Quaternary activities are a part of the tertiary sector. Quinary activities are gold collar and top-level profession.", "Quaternary activities are information-based. Quinary activities are human resource-based.", "Quinary activities, unlike quaternary activities, are tied to the resources.", "Quinary activities are affected by the environment they function in, but this is not the case, as observed in quaternary activities."], ans: 2 },
  { id: 32, q: "Consider the following statements regarding One Sun One World One Grid (OSOWOG) project: 1. It's aiming to provide energy to 140 countries through a common grid. 2. It has been developed under the UNEP technical assistance programme. 3. The functional first phase to the pool of renewable resources in Africa.", opts: ["1 and 2", "Only 2", "2 and 3", "1, 2 and 3"], ans: 1 },
  { id: 33, q: "Consider the following statement about Food web? 1. An organism of higher trophic level has access to more members of a lower trophic level. 2. It has no effect on the adaptability and competitiveness of organisms.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 0 },
  { id: 34, q: "The 'State of Climate Services Report' is released by:", opts: ["United Nations Environment Programme (UNEP)", "UN Framework Convention on Climate Change (UNFCCC)", "UNESCO", "World Meteorological Organization"], ans: 3 },
  { id: 35, q: "Assertion (A): Snow Leopard has been considered as vulnerable according to IUCN. Reasoning (R): Population size of Snow Leopard has been estimated to number fewer than 10,000 mature individuals.", opts: ["Both A and R are true and R is the correct explanation of A.", "Both A and R are true but R is not the correct explanation of A.", "A is true but R is false.", "A is false but R is true."], ans: 0 },
  { id: 36, q: "Census of India classifies Urban Centres into six classes. Consider the following statements: 1) Cities having population size between one to five million are called metropolitan cities. 2) More than 60% of urban population in India lives in Tier-I towns having population of more than 1 lakh. 3) Delhi is the largest urban agglomeration of India as per Census 2011", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], ans: 0 },
  { id: 37, q: "Consider the following statements: 1) On the surface of the earth, the vertical tide-generating forces are more significant than the horizontal forces in generating the tidal bulges. 2) The funnel-shaped bays greatly change the tidal magnitudes.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 1 },
  { id: 38, q: "Diastrophism does not include:", opts: ["Weathering", "Formation of mountains", "Earthquakes", "None of the above"], ans: 0 },
  { id: 39, q: "With reference to the Easterly Jet Stream, consider the following statements: 1) It is responsible for the burst of the Monsoon in India. 2) It sets in along 14° North latitude during Summer months.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 40, q: "Consider the following statements: 1) There are no east flowing rivers in Kerala 2) There are no west flowing rivers in Madhya Pradesh", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 3 },
  { id: 41, q: "Given below are some differences between tropical and extra tropical cyclones: 1) Extra tropical cyclones cover a larger area and can originate over the land and sea. Whereas the tropical cyclones originate only over the seas. 2) The wind velocity in an Extra tropical cyclone is much higher and it is more destructive than tropical cyclone. 3) The extra tropical cyclones move from west to east but tropical cyclones, move from east to west.", opts: ["1 only", "1 and 2", "1 and 3", "1, 2 and 3"], ans: 2 },
  { id: 42, q: "Condensation is influenced by the volume of air, temperature, pressure and humidity. But the most favourable condition for condensation is when:", opts: ["The temperature of the air is reduced to dew point with its volume remaining constant", "Both the volume and the temperature are reduced", "Moisture is added to the air through evaporation", "All of the above"], ans: 0 },
  { id: 43, q: "Assertion (A): We do not experience strong upward winds. Reason (R): The vertical pressure gradient force is much lesser than that of the horizontal pressure gradient.", opts: ["A is correct with R correctly explaining it.", "A is correct but R does not explains it", "A is correct, R is incorrect.", "A is incorrect, R is correct."], ans: 2 },
  { id: 44, q: "W.r.t the resources of India, taking into consideration the petroleum or Crude oil, pick the correct code: 1) The first source of Petroleum in India was Brahmaputra Valley. 2) In India, the oil bearing belt runs from the extreme north east of Assam to the eastern border of Brahmaputra and Surma Valley.", opts: ["1 only", "2 only", "Both", "None"], ans: 2 },
  { id: 45, q: "Consider the following: 1) A galaxy starts to form by accumulation of helium gas in the form of a very large cloud. 2) Such a cloud is known commonly as nebula. 3) Eventually, growing nebula develops localised clumps of gas, giving rise to formation of stars.", opts: ["1 and 2", "2 and 3", "1 and 3", "1, 2 and 3"], ans: 1 },
  { id: 46, q: "Which of the following is/are incorrect? 1) The point where the energy is released is called the focus of an earthquake. 2) The point on the surface, nearest to the focus, is called hypocenter.", opts: ["1 only", "2 only", "Both", "None"], ans: 1 },
  { id: 47, q: "Which of the following can be concluded to be the factors related with density of population? 1) Climate 2) Land suitable for agriculture 3) High mountains 4) Mineral resources 5) Industrial potential 6) Extremes of heat and cold 7) Transport network", opts: ["1, 2, 4 and 5", "1, 2, 3, 6 and 7", "1, 2, 4, 5 and 7", "1, 2, 3, 4, 5, 6 and 7"], ans: 3 },
  { id: 48, q: "Which of the following pairs are correctly matched with respect to the population growth trends in India? 1) 1901-1921-Period of stagnant growth of population. 2) 1921-1951-Period of population explosion. 3) 1951-1981-Period of steady population growth.", opts: ["1 only", "1 and 2", "2 and 3", "All are correct"], ans: 0 },
  { id: 49, q: "Which of the following days is celebrated as the Nelson Mandela International day?", opts: ["21st July", "18th July", "22nd July", "17th July"], ans: 1 },
  { id: 50, q: "Consider the following statements regarding Central Public Works Department (CPWD): 1) It comes under the Ministry of Road Transport & highways. 2) Its vision is to create and maintain a sustainable and inclusive built environment within the available resources while ensuring world class quality.", opts: ["1 Only", "2 Only", "Both 1 & 2", "Neither 1 & 2"], ans: 1 },
  { id: 51, q: "Consider the following statement: I. Recently, Two west African nations Gabon and Togo joined the Commonwealth II. Originally formed in 1949, Eight nations were part of the commonwealth.", opts: ["Only I", "Only II", "Both I and II", "Neither I nor II"], ans: 2 },
  { id: 52, q: "Recently, which of the following Indian bowlers become the fastest to take 150 One Day International (ODI) Wickets?", opts: ["Ajit Agarkar", "Mohammed Shami", "Jasprit Bumrah", "Bhuvneshwar Kumar"], ans: 1 },
  { id: 53, q: "Recently, Luis Echeverria Alvarez passed away. He was a former president of which of the following countries?", opts: ["Colombia", "Uruguay", "Spain", "Mexico"], ans: 3 },
  { id: 54, q: "The Nuclear Command Authority is headed by?", opts: ["President", "Prime Minister", "Defence Minister", "Cabinet Secretary"], ans: 1 },
  { id: 55, q: "Consider the following: 1) It is an ancient folk dance of Tamil Nadu. 2) performed in praise of the rain goddess Mariamman. 3) The performers balance a water pot on their head. These above statements are about which folk dance:", opts: ["Bharatnatyam", "Garba", "Karakattam", "Misra Raas"], ans: 2 },
  { id: 56, q: "Which among the following Ramsar Sites is not correctly matched with their respective location?", opts: ["Chilika lake: Odisha", "Keoladeo National Park: Rajasthan", "Sambhar Lake: Rajasthan", "Deepor Beel: Andhra Pradesh"], ans: 3 },
  { id: 57, q: "India successfully test-fired nuclear-capable ballistic missile Agni-5. What is the strike range of Agni-5?", opts: ["2,000 Km", "1,000 Km", "5,000 Km", "4,000 Km"], ans: 2 },
  { id: 58, q: "Who was the first woman musician to get Bharat Ratna Award?", opts: ["Girja Devi", "M.S. Subbulakshmi", "Vijayalakshmi Pandit", "Shashikala Dani"], ans: 1 },
  { id: 59, q: "The Permanent Secretariat to Coordinate the SAARC Program's Implementation is headquartered at", opts: ["Colombo", "Beijing", "Dhaka", "Kathmandu"], ans: 3 },
  { id: 60, q: "Choose the following statements which are undertaken by HRA under the leadership of Chandra Shekhar Azad and Bhagat Singh. 1. Bhagat Singh, Chandra Shekhar Azad and Rajguru shot dead Saunders. 2. Bhagat Singh helped establish the Punjab Naujawan Bharat Sabha.", opts: ["Only 1", "Both 1 and 2", "Only 2", "None of the above"], ans: 1 },
  { id: 61, q: "Match the following newspapers with their founders: (i) Mirat-ul-Akbar - (a) Annie Besant (ii) Indian Mirror - (b) Devendra Nath Tagore (iii) New India - (c) Raja Ram Mohan Roy (iv) Young India - (d) M. K Gandhi", opts: ["(i)-c, (ii)-b, (iii)-a, (iv)-d", "(i)-b, (ii)-c, (iii)-a, (iv)-d", "(i)-c, (ii)-b, (iii)-d, (iv)-a", "(i)-b, (ii)-c, (iii)-d, (iv)-a"], ans: 0 },
  { id: 62, q: "Tabaqat-e-Nasiri was written by:", opts: ["Minhaj-us-Siraj", "Firdausi", "Badauni", "Amir Khusro"], ans: 0 },
  { id: 63, q: "Which of the following statements about Alladi Krishnaswami Ayyar, as a drafting member of the Constitution of India, are correct? 1) He favoured the role of the Supreme Court in taking important decisions related to the interpretation of the Constitution. 2) He felt that the Supreme Court had to draw the line between liberty and social control. 3) He believed in the dominance of the executive over the judiciary. 4) He favoured a dictatorial form of governance.", opts: ["1 and 2 only", "1, 2 and 3", "3 and 4", "1, 2 and 4"], ans: 0 },
  { id: 64, q: "Statement I: The passing of the Coercive Acts made reconciliation between Britain and her American colonies virtually impossible. Statement II: The British Parliament, having issued the Stamp Act in 1765, repealed it later.", opts: ["Both statements are individually true and Statement II is the correct explanation of Statement I", "Both statements are individually true but Statement II is not the correct explanation of Statement I", "Statement I is true but Statement II is false", "Statement I is false but Statement II is true"], ans: 1 },
  { id: 65, q: "Which one of the following pairs is NOT correctly matched? A. Rishabhanath - Ashtapad B. Vasupujya - Sammedashikhar C. Neminath - Urjayanta D. Mahavira - Pavapuri", opts: ["A", "B", "C", "D"], ans: 1 },
  { id: 66, q: "Consider the following statements regarding Indus Valley Civilization: 1. Cities were generally divided into two or more parts. The portion to the East was larger, and the portion to the West was smaller. 2. There was a caste system in the Indus Valley Civilization. 3. Cities such as the Kalibangan and Lothal had fire altars, where sacrifices may have been performed.", opts: ["1 only", "2 only", "3 only", "1 and 3 only"], ans: 2 },
  { id: 67, q: "Consider column I (includes Poets) matched with column II (includes Historical texts): A. Banabhatta - Kumarapalacharita B. Vakpati - Harshacharita C. Bilhana - Vikramankadevacharita D. Jayasimha - Gaudavaho. Which is correctly matched?", opts: ["A", "B", "C", "D"], ans: 2 },
  { id: 68, q: "Consider the following given statements with respect to the growth of Sufism in India: 1. By the eleventh century, Sufism was evolved into a well-developed movement with a body of literature on the Quranic studies and Sufi practices. 2. The Sufis sought an interpretation of the Qur'an on the basis of their personal experience. 3. Institutionally, the Sufis began to organized communities around the hospice or Khanqah.", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "All are correct"], ans: 3 },
  { id: 69, q: "Consider the following statements regarding the Vijayanagara Period: 1. The warfares during that period were dependent upon effective cavalry and the import of horses from Arabia and Central Asia. 2. Britishers from 1498, who arrived on the west coast of the subcontinent. 3. The rulers of Vijayanagara, who called themselves as 'Rayas, built on these traditions.", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "All are correct"], ans: 2 },
  { id: 70, q: "Consider the following statements regarding the Peasants conditions during the Mughal period: 1. The peasants who owned the land were known as Mansabdar. 2. The peasant who didn't have his own ploughs and bullocks often tilled the land of the zamindars. 3. In the Mughal period, a peasant was able to possess his land as long as he was able to pay the land revenue, and he could also sell his land.", opts: ["1 only", "2 & 3 only", "2 only", "1 and 3 only"], ans: 1 },
  { id: 71, q: "Consider the following statements regarding Mughal time: 1. Kamran Mirza was given the title of Khan-i-Khanan during the reign of Humayun. 2. It was Akbar who saw the sea for the first time in the year 1582.", opts: ["1 only", "2 only", "Both are correct", "Both are incorrect"], ans: 3 },
  { id: 72, q: "Who among the following given ruler was the last Afghan ruler who was defeated and got executed by a Mughal ruler?", opts: ["Munaim Khan", "Mirza Khan", "Daud Khan", "Bahadur Shah"], ans: 2 },
  { id: 73, q: "Consider the following statements regarding the Indian Factories Act during the period of British rule: 1. The first Indian Factory Act was introduced in 1891. 2. In the second Indian Factory Act, working hours for women were fixed at eleven-hour per day. 3. Children would get four holidays in a month in the First Indian Factory Act.", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "All are correct"], ans: 1 },
  { id: 74, q: "Consider the following statements regarding the Economic Impact of the British rule in the country: 1. The first Jute mill was started in Kolkata in the year 1855. 2. The first textile mill was begun in Bombay by Cowasjee Nanabhoy in the year 1853.", opts: ["1 only", "2 only", "Both are correct", "Both are incorrect"], ans: 1 },
  { id: 75, q: "Consider the following statements regarding the \"Tebhaga Movement\": 1) It was a Tenants movement of Bengal. 2) Floyd Commission had earlier submitted a report in favour of the Tenants.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 76, q: "Which of the following proposals were introduced in the Wood's Despatch (1854)? I. Indians were to be educated in English and their native language. II. Affiliated private schools could be granted aids. III. Education of women should not be emphasised. IV. Universities of Madras, Calcutta and Bombay were set up", opts: ["I, II and III", "II, III, and IV", "I, II and IV", "I, III, and IV"], ans: 2 },
  { id: 77, q: "Choose the correct one:", opts: ["Amrita Bazar Patrika -Kolkata", "Times of India - Lahore", "The Hindu - New Delhi", "Voice of India - Punjab"], ans: 0 },
  { id: 78, q: "Train to Pakistan as a historical novel published in 1956 which recounts the partition of India was written by", opts: ["Bal K Gupta's", "Khushamat Singh", "Khushwant Singh", "Toba Tek Singh"], ans: 2 },
  { id: 79, q: "\"Haoladars & Gantidars\" during colonial India were?", opts: ["Revenue collectors appointed by the British", "Local warlords in Princely states", "Wealthy peasants of Bengal", "Officials appointed for maintaining law and order."], ans: 2 },
  { id: 80, q: "Which among the following given statements about the Battle of Talikota is incorrect?", opts: ["The battle of Talikota was fought between the Sultanates of Deccan and the Vijaynagar kingdom on January 26 1565 AD.", "During the time of the Battle of Talikota, Sadasiva Raya was the ruler of the Vijaynagar kingdom.", "As a result of the battle, the Kingdom of Mysore, Nayakas of Vellore, Nayakas of Keladi in Shimoga declared their Independence from Vijayanagar.", "Vijayanagar had a very large number of cavalry as compared with the Delhi Sultanates."], ans: 3 },
  { id: 81, q: "Consider the following statements - I) All the schools highlight that the philosophy must have a positive impact on life of human. II) All the schools agree that the philosophy should help man in realizing the main ends of human life: the Purusharthas, Kama, Artha, Moksha and Dharma.", opts: ["I only", "II only", "Both I and II", "Neither I nor II"], ans: 2 },
  { id: 82, q: "Beveridge curve shows relationship between-", opts: ["Unemployment and inflation", "Average tax rate and total tax revenue", "Income inequality and wealth distribution", "Unemployment and job vacancy rate"], ans: 3 },
  { id: 83, q: "Assertion (A): The government faces a tough time tackling the bottleneck inflation. Reason (R): The situation is due to deficiencies existing in the economy such as supply bottleneck and inefficient distribution.", opts: ["Both (A) and (R) are true and (R) is correct explanation of (A)", "Both (A) and (R) are true, but (R) is not correct explanation of (A)", "(A) is true, but (R) is false", "(A) is false, but (R) is true"], ans: 0 },
  { id: 84, q: "A high balance of payments deficit may lead to: 1) Flight of capital from domestic economy 2) Rise in the value of domestic currency 3) Fall in credit ratings of sovereign bonds of country 4) Decline in forex reserves", opts: ["1, 2 and 3 only", "2, 3 and 4 only", "1, 3 and 4 only", "1, 2, 3 and 4"], ans: 2 },
  { id: 85, q: "A perfectly inelastic demand is one when:", opts: ["there is a change produced in the demand of a product with a constant price.", "there is no change produced in the demand of a product with a change in its price.", "there is frequent change in its price.", "there is frequent change in the demand."], ans: 1 },
  { id: 86, q: "The term 'Net National Product' (NNP) refers to-", opts: ["Gross Domestic Product (GDP) + Depreciation", "Gross Domestic Product (GDP) - Depreciation", "Gross National Product (GNP) + Depreciation", "Gross National Product (GNP) - Depreciation"], ans: 3 },
  { id: 87, q: "What is the time duration between two meetings of Monetary Policy Committee (MPC) in present time?", opts: ["15 days", "1 month", "2 months", "3 months"], ans: 2 },
  { id: 88, q: "Which economist has given the income method to calculate GDP of a country?", opts: ["Simon Kuznets", "John Maynard Keynes", "Kenneth Arrow", "Nicola Acocella"], ans: 0 },
  { id: 89, q: "The Geographical Indication tag is registered for the initial period of how many years?", opts: ["5 years", "8 years", "10 years", "12 years"], ans: 2 },
  { id: 90, q: "In the phenomenon of dispersion of light, the light wave of shortest wavelength is", opts: ["Accelerated and refracted the most", "Slowed down and refracted the most", "Accelerated and refracted the least", "Slowed down and refracted the least"], ans: 1 },
  { id: 91, q: "Newton's laws of motion do not hold good for objects", opts: ["At rest", "Moving slowly", "Moving with high velocity", "Movement with velocity comparable to velocity of light"], ans: 3 },
  { id: 92, q: "Which one of the following is an object with such a strong gravitational field that even light cannot escape from its surface?", opts: ["Neutron star", "White dwarf", "Black hole", "Supernova star"], ans: 2 },
  { id: 93, q: "Which of the following causes adiabatic temperature changes in atmosphere?", opts: ["Deflection and advection", "Latent heat of condensation", "Expansion and compression of the air", "Partial absorption of solar radiation by the atmosphere"], ans: 2 },
  { id: 94, q: "When a light ray enters into the glass medium from water at an angle of incidence 0°, what would be the angle of refraction?", opts: ["90°", "45°", "0°", "The ray will not enter at all"], ans: 2 },
  { id: 95, q: "Light travels in a straight line. This statement does hold if the medium of travel for light is", opts: ["of variable refractive index", "made up of slabs of different refractive indices", "homogeneous and transparent", "inhomogeneous and transparent"], ans: 2 },
  { id: 96, q: "A car undergoes a uniform circular motion. The acceleration of the car is", opts: ["zero", "a non-zero constant", "a non-zero but not a constant", "None of the above"], ans: 2 },
  { id: 97, q: "If the speed of a moving magnet inside a coil increases, the electric current in the coil", opts: ["increase", "decreases", "reverses", "remains the same"], ans: 0 },
  { id: 98, q: "What will be the gravitational potential of a body at an infinite distance from the earth centre", opts: ["0", "A negative value", "A positive value", "Cannot be defined"], ans: 0 },
  { id: 99, q: "How many elements are there in the 5th period of the modern periodic table?", opts: ["2", "8", "18", "3"], ans: 2 },
  { id: 100, q: "Which of the following is an amorphous solid?", opts: ["Graphite (C)", "Quartz glass (SiO2)", "Chrome alum", "Silicon carbide (SiC)"], ans: 1 },
  { id: 101, q: "Which of the following are the postulates of Dalton Atomic Theory?", opts: ["Matters are composed of very tiny particles called atoms.", "Atoms consist of a big positively-charged sphere studded with negatively charged electrons", "Atoms are indivisible.", "Both A and C"], ans: 3 },
  { id: 102, q: "______ is used in electric heating elements?", opts: ["Chromium", "Nichrome", "Steel", "Bronze"], ans: 1 },
  { id: 103, q: "Red phosphous is used in the manufacture of safety matches. This is due to the fact that", opts: ["it shows phosphorescence", "at ordinary temperature, it is less reactive than other varieties of phosphorus", "it cannot be converted to white phosphorus", "it does not react with halogen on heating"], ans: 1 },
  { id: 104, q: "What type of polymer Bakelite is?", opts: ["Thermosetting polymer", "Thermoplastic polymer", "Fiber", "Elastomer"], ans: 0 },
  { id: 105, q: "Sodium metal should be stored in", opts: ["Alcohol", "Kerosene oil", "Water", "Hydrochloric acid"], ans: 1 },
  { id: 106, q: "Which of the following is the chemical formula of the Plaster of Paris?", opts: ["CaSO4", "CaSO4", "CaSO4 ½ H2O", "CaSO4.2H2O"], ans: 2 },
  { id: 107, q: "Which of the given statements is not true about Lewis base?", opts: ["It has an electron pair that is not involved in bonding.", "It can donate that lone pair.", "NH3 is a Lewis base.", "It has an empty orbital to accept a lone pair."], ans: 3 },
  { id: 108, q: "Which of the following is the primary requirement for the manufacturing of soaps?", opts: ["Vegetable oil", "Alkali", "Both (a) and (b)", "None of these"], ans: 2 },
  { id: 109, q: "In the human digestive system, the process of digestion starts in", opts: ["Oesophagus", "Buccal cavity", "Duodenum", "Stomach"], ans: 1 },
  { id: 110, q: "Which one among the following animal tissues transports hormones and maintains heat and water balance?", opts: ["Connective tissue", "Muscular tissue", "Blood", "Nervous tissue"], ans: 2 },
  { id: 111, q: "Which of the following blood cell contain hemoglobin?", opts: ["Plasma", "WBCS", "RBCS", "All of the above"], ans: 2 },
  { id: 112, q: "Primary source of vitamin D for human beings is", opts: ["Citrus fruit", "Green vegetables", "Yeast", "Sun"], ans: 3 },
  { id: 113, q: "Which one of the following pairs is not correctly matched? (Vitamin) - (Deficiency)", opts: ["Vitamin D - Sterility", "Thiamine - Beri - Beri", "Niacin - Pellagra", "Vitamin A - Night Blindness"], ans: 0 },
  { id: 114, q: "In which one of the following types of connective tissues in animals does fat get stored?", opts: ["Adipocyte", "Chondrocyte", "Osteocyte", "Reticulocyte"], ans: 0 },
  { id: 115, q: "Which one of the following tissues is responsible for increase of girth in the stem of a plant?", opts: ["Tracheid", "Pericycle", "Intercalary meristem", "Lateral meristem"], ans: 3 },
  { id: 116, q: "Name the term in which the undigested food reaches into the large intestine.", opts: ["Absoption", "Assimilation", "Digestion", "Defecation"], ans: 3 },
  { id: 117, q: "Hormone secreting structure produced after ovulation is-", opts: ["Corpus Albicans", "Corpus Spongiosum", "Corpus Luteum", "Corpus Callosum"], ans: 2 },
  { id: 118, q: "Which of the following parts are found in both plant and animals cell?", opts: ["Cell membrane, Cholroplast, Vacuole", "Cell wall, Nucleus, Vacuole", "Cell membrane, Cytoplasm, Nucleus", "Cell wall, Chloroplast, Cytoplasm"], ans: 2 },
  { id: 119, q: "Arrange the following monument in correct chronological order in which they were built- 1. Fatehpur Sikri 2. Tughlaquabad Fort 3. Golden Temple 4. Qutab Minar", opts: ["1, 3, 4, 2", "3, 1, 2, 4", "4, 2, 1, 3", "4, 2, 3, 1"], ans: 2 },
  { id: 120, q: "What is the cause of \"Greenhouse effect\"?", opts: ["Infrared rays", "Ultraviolet rays", "X-rays", "Radio-waves"], ans: 0 }
    ]
  },
  {
    id: 7, title: "Mock Test 7", topic: "Mix Questions",
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    questions: [
    { id: 1, q: "Which one of the following is a cold ocean current?", opts: ["Brazilian Current", "Gulf Stream", "North Equatorial Current", "California Current"], ans: 3 },
  { id: 2, q: "India's territorial limit extends towards the sea up to", opts: ["10 nautical miles", "12 nautical miles", "14 nautical miles", "15 nautical miles"], ans: 1 },
  { id: 3, q: "Which of the following statements about the Pradhan Mantri Gram Sadak Yojana are correct? 1. It is part of Government of India's poverty reduction strategy. 2. It is a centrally sponsored scheme for rural development 3. It provides connectivity in rural areas.", opts: ["1, 2 and 3", "1 and 3 only", "2 and 3 only", "1 and 2 only"], ans: 0 },
  { id: 4, q: "Which one of the following statements about the DDU-GKY is not correct?", opts: ["It is a skill training programme.", "It is for rural youth from poor families.", "Its objective is placement in wage employment.", "It relies entirely on skill training by Government agencies."], ans: 3 },
  { id: 5, q: "Mission Indradhanush aims at", opts: ["reducing child deaths due to pneumonia", "reducing the impact of rotavirus", "elimination of maternal tetanus.", "full immunisation of children"], ans: 3 },
  { id: 6, q: "The Saubhagya Scheme aims at universal", opts: ["LPG connection", "household electrification", "primary school education", "public health insurance"], ans: 1 },
  { id: 7, q: "NIDHI is an umbrella scheme for the promotion of", opts: ["young and aspiring innovators.", "scientific research.", "primary health care.", "primary education in rural areas."], ans: 0 },
  { id: 8, q: "KIRAN (Knowledge Involvement in Research Advancement through Nurturing) is an initiative to provide opportunities to women scientists who", opts: ["had a break in their career due to family reasons.", "are pursuing innovative research in life sciences.", "have collaborative projects with labs in foreign countries", "have leadingedge projects in Nano-Science and Technology."], ans: 0 },
  { id: 9, q: "The Amara-Nayaka system was a major political innovation of which Indian imperial rulers?", opts: ["Cholas", "Chalukyas", "Guptas", "Vijayanagara"], ans: 3 },
  { id: 10, q: "Which Maratha statesman signed the Treaty of Bassein on December 31, 1802?", opts: ["Bajirao II", "Vithuji Holkar", "Daulat Rao Sindhia", "Madhava Rao Narayan"], ans: 0 },
  { id: 11, q: "Which on of the following statements about the Act V of 1843 relating to Slavery in India is correct?", opts: ["It gave the masters the right to willfully keep their slaves ties to their estates.", "It denied the masters the use of Courts to assert their claims on slaves.", "The law Courts and masters worked jointly in resolving the cases of desertion.", "The slaves became the owners of the land."], ans: 1 },
  { id: 12, q: "In 1911, who among the following introduced a bill in the Imperial Legislative Council for introduction of compulsory and free primary education in India?", opts: ["DadabhaiNaoroji", "Bal Gangadhar Tilak", "Sir Harcourt Butler", "Gopal Krishna Gokhale"], ans: 3 },
  { id: 13, q: "Who among the following founded the Bhil Seva Mandal in 1922?", opts: ["Dayaram Gidumal", "GurusadayDutt", "Dhondo Keshav Karve", "AmritlalVithaldas Thakkar"], ans: 3 },
  { id: 14, q: "Which one of the following statements about the Gandhi-Irwin Pack of 1931 is correct?", opts: ["The Government would not release those prisoners who had been non-violent.", "The Government would not release those prisoners who had indulged in the peaceful picketing of liquor and foreign cloth shops.", "The Congress did not agree to the suspension of the Civil Disobedience Movement.", "The Congress agreed to take part in the Second Round Table Conference."], ans: 3 },
  { id: 15, q: "The percentage by which the money the borrower pays back exceeds the money that was borrowed is called as", opts: ["Bank rate", "Nominal interest rate", "Real interest rate", "Terms of credit"], ans: 1 },
  { id: 16, q: "The asset or assets that a borrower pledges in order to guarantee repayment of a loan is called as", opts: ["Cheque", "Collateral", "Guarantee card", "Bond"], ans: 1 },
  { id: 17, q: "The increase in private investment spending induced by the increase in Government spending is known as", opts: ["Crowding in", "Deficit financing", "Crowding out", "Pumping out"], ans: 0 },
  { id: 18, q: "The situation in an economy which is growing slowly along with rapid inflation (rising price level) is called", opts: ["Stagnation", "Deflation", "Stagflation", "Recession"], ans: 2 },
  { id: 19, q: "The mismatch in the regional or occupational pattern of job vacancies and the pattern of worker availability results in", opts: ["Structural unemployment", "Disguised unemployment", "Altered unemployment", "Cyclical unemployment"], ans: 0 },
  { id: 20, q: "Which one of the following statements is not correct?", opts: ["Real GDP is calculated by valuing outputs of different years at common prices.", "Potential GDP is the real GDP that the economy would produce if its resources were fully employed.", "Nominal GDP is calculated by valuing outputs of different years at constant prices.", "Real GDP per capita is the ratio of real GDP divided by population."], ans: 2 },
  { id: 21, q: "Which one of the following approaches of human development was initially proposed by the International Labor Organisation (ILO) and emphasized on health, education, food, water supply, sanitation and housing?", opts: ["Welfare approach", "Basic needs approach", "Income approach", "Capability approach"], ans: 1 },
  { id: 22, q: "Milpa and Ladang are different names for", opts: ["shifting cultivation.", "mixed farming.", "truck farming.", "plantation agriculture"], ans: 0 },
  { id: 23, q: "Who among the following said that Democracy means a system of 'Government by Consent'?", opts: ["John Locke", "J.S. Mill", "Jeremy Bentham", "J.J. Rousseau"], ans: 0 },
  { id: 24, q: "'Legal Positivism' theory was developed by", opts: ["T.H. Green", "Thomas Hobbes", "John Austin", "Patrick Devlin"], ans: 2 },
  { id: 25, q: "Equality before the law or equal protection of the laws within the territory of India is guaranteed under which one of the following Articles of the Constitution of India?", opts: ["Article 14", "Article 15", "Article 16", "Article 22"], ans: 0 },
  { id: 26, q: "Which of the following statements regarding the 'casting vote' in the Parliament is/are correct? 1. It is cast by the speaker or a person acting as such 2. It is cast in addition to voting in the first instance. 3. It is cast in the case of equality of votes. 4. It is always cast to maintain the status quo.", opts: ["1, 2 and 3 only", "1 and 3 only", "2 and 4 only", "3 only"], ans: 1 },
  { id: 27, q: "National Disaster Management Authority is headed by", opts: ["the Prime Minister.", "the Home Minister.", "the President.", "the Health Minister."], ans: 0 },
  { id: 28, q: "When was the monopoly of China trade lost by East India Company?", opts: ["1813", "1833", "1838", "1860"], ans: 1 },
  { id: 29, q: "Which one of the following statements about the British Indian Medical Service (IMS) is not correct?", opts: ["IMS began in 1764", "It recruited health professionals by means of a competitive examination.", "Indians were never admitted to IMS.", "The IMS was at first meant to look after the troops."], ans: 2 },
  { id: 30, q: "Which one of the following statements with regard to ryotwari settlement is not correct?", opts: ["In southern and western India, the ryotwari settlement was adopted.", "Ryotwari was in principle a direct contract between the ryot and the state.", "It means a tax contract valid for usually 30 years.", "In principle, it strengthened the former elite, the zamindars and weakened the peasantry."], ans: 3 },
  { id: 31, q: "A motion of no-confidence is moved against", opts: ["an individual Minister.", "the Council of Ministers.", "the Prime Minister.", "a political party."], ans: 1 },
  { id: 32, q: "Which one of the following statements about the Vice-President of India is not correct?", opts: ["He is not eligible for re-election.", "He must not be less than 35 years of age.", "He is elected by members of an electoral college consisting of members of both Houses of Parliament.", "His term of office is five years."], ans: 0 },
  { id: 33, q: "Which among the following fundamental rights is/are available to non-citizens? 1. Freedom of speech 2. Protection against self-incrimination 3. Freedom of conscience 4. Non-discrimination in employment", opts: ["1, 2 and 3 only", "1, 3 and 4 only", "2 and 3 only", "2 only"], ans: 2 },
  { id: 34, q: "Which one of the following statements about the composition of the Parliament is not correct?", opts: ["Representatives of the states in Rajya Sabha are elected directly by the people.", "Representatives from Union Territories in Lok Sabha are chosen by direct elections.", "Rajya Sabha has 12 nominated members.", "Lok Sabha has seats reserved for SCs and STs."], ans: 0 },
  { id: 35, q: "Which one of the following is not a correct description of the Union Cabinet?", opts: ["It is part of the Parliament.", "It is responsible to the Parliament.", "It remains in power till it enjoys the confidence of the Parliament.", "A person from outside the Parliament can never be appointed a member of the Cabinet."], ans: 3 },
  { id: 36, q: "Which of the following statements is/are correct? 1. The election to the Panchayat are conducted by the State Election Commission. 2. The State Election Commissioner is appointed by the Chief Election Commissioner of India. 3. The State Legislatures have the power to make laws on all matters relating to Panchayat elections.", opts: ["2 only", "1 and 2 only", "1, 2 and 3", "1 and 3 only"], ans: 3 },
  { id: 37, q: "Which of the following statements about the Panchayati Raj System are correct? 1. All seats in a Panchayat are filled by persons chosen by direct election. 2. The 'Gram Sabha' consists of persons registered in the village electoral rolls. 3. The Chairperson of a Panchayat is elected in accordance with a law passed by each state. 4. All states in India have a three-tier system of Panchayats.", opts: ["1 and 4 only", "1, 2 and 3 only", "2 and 3 only", "2, 3 and 4 only"], ans: 1 },
  { id: 38, q: "Which one of the following units is not a part of All India Radio's Transcription and Programme Exchange Service?", opts: ["Central Archives", "Sound Archives", "Advanced Research Unit", "Transcription Unit"], ans: 2 },
  { id: 39, q: "Which of the following is/are social security scheme(s)? 1. Atal Pension Yojana 2. Pradhan Mantri Jeevan JyotiBima Yojana 3. Pradhan Mantri Suraksha Bima Yojana", opts: ["1 only", "2 and 3 only", "1, 2 and 3", "1 and 3 only"], ans: 2 },
  { id: 40, q: "Match List I with List II: (A) Cyclones (B) Hurricanes (C) Typhoons (D) Willy-willies WITH 1. Western Australia 2. South China Sea 3. Indian Ocean 4. Atlantic Ocean", opts: ["a-3 b-2 c-4 d-1", "a-3 b-4 c-2 d-1", "a-1 b-4 c-2 d-3", "a-1 b-2 c-4 d-3"], ans: 1 },
  { id: 41, q: "Which one of the following longitudes is the standard meridian of India?", opts: ["83° 30' E", "82° 30' E", "82° 30' W", "83° 30' W"], ans: 1 },
  { id: 42, q: "Which one of the following water bodies separates the Andaman and the Nicobar Islands?", opts: ["Gulf of Mannar", "Ten Degree Channel", "Eleven Degree Channel", "Palk Strait"], ans: 1 },
  { id: 43, q: "Which one of the following is the largest linguistic group of India?", opts: ["Sino-Tibetan", "Austric", "Indo-Aryan", "Dravidian"], ans: 2 },
  { id: 44, q: "Which of the following statements with regard to the creation of a new state or alteration of boundaries of states is/are correct? 1. An amendment has to be moved in the Parliament under Article 368. 2. Ratification by one-half of the states is necessary. 3. The legislation can be passed by a simple majority of both Houses of Parliament.", opts: ["1 and 3 only", "2 only", "3 only", "2 and 3 only"], ans: 2 },
  { id: 45, q: "Which mega public sector undertaking is designated with 'Navratna' status?", opts: ["Indian Oil Corporation Limited", "Gas Authority of India Limited", "Bharat Petroleum Corporation Limited", "Bharat Electronics Limited"], ans: 3 },
  { id: 46, q: "Who among the following founded the Marathi newspaper 'Kesari'?", opts: ["Lokmanya Tilak", "Vallabhbhai Patel", "Lala Lajpat Rai", "Mahatma Gandhi"], ans: 0 },
  { id: 47, q: "M.M Punchhi Commission on Centre-State Relations had recommended the disposal of a bill reserved for the consideration of the Union Executive within", opts: ["four months.", "six months.", "eight months.", "five months."], ans: 1 },
  { id: 48, q: "Who among the following was the Chairman of the National Commission for Review of the Working of the Constitution (2000)?", opts: ["Justice M.N. Venkatachaliah", "Justice J.S. Verma", "Justice Ranganath Mishra", "Justice Y.K. Sabharwal"], ans: 0 },
  { id: 49, q: "Which one of the following scholars of Akbar's court translated Bhaskaracharya's Lilavati into Persian?", opts: ["AbulFazl", "Faizi", "FathullahShirazi", "Ataullah Rashidi"], ans: 1 },
  { id: 50, q: "Match List I (Author) with List II (Poetical work): (A) Brindavan Das (B) Krishnadas Kaviraj (C) Mukundaram Chakravarti (D) Rameshwar Bhattacharya WITH 1. Shiva sankirttan 2. Chandimangal 3. Chaitanya charitamrita 4. Chaitanya mangal", opts: ["a-4 b-2 c-3 d-1", "a-4 b-3 c-2 d-1", "a-1 b-3 c-2 d-4", "a-1 b-2 c-3 d-4"], ans: 1 },
  { id: 51, q: "Growing of two or more crops simultaneously on the same filed in a definite pattern is known as", opts: ["mixed cropping", "inter cropping", "mixed farming", "hybrid farming"], ans: 1 },
  { id: 52, q: "The Kaleshwaram Lift Irrigation System, which was in the news recently, is constructed in", opts: ["Kerala", "Gujarat", "Telangana", "Maharashtra"], ans: 2 },
  { id: 53, q: "In the year 2020 which one of the following tiger reserves of India was declared by UNESCO as a Biosphere Reserve?", opts: ["Panna Tiger Reserve", "Namdapha Tiger Reserve", "Dudhwa Tiger Reserve", "Pench Tiger Reserve"], ans: 0 },
  { id: 54, q: "Which one of the following ships was involved in 'Mission Sagar-II'?", opts: ["INSA Shakti", "INS Vikramaditya", "INS Kesari", "INSA Airavat"], ans: 3 },
  { id: 55, q: "Peninsula Shield Force is a military arm of", opts: ["Organization of Islamic Cooperation", "Organization of the Petroleum Exporting Countries", "Gulf Cooperation Council", "Arab League"], ans: 2 },
  { id: 56, q: "'CARAT Bangladesh 2020' was a joint naval exercise between Bangladesh and", opts: ["India", "USA", "Japan", "Thailand"], ans: 1 },
  { id: 57, q: "The Luhri Hydro-Electric Power Project is being constructed on the river", opts: ["Satluj", "Beas", "Ravi", "Chenab"], ans: 0 },
  { id: 58, q: "Hollywood actor Sir Sean Connery, who died recently, was popularly known for the portrayal of the role.", opts: ["Rocky", "Captain Jack Sparrow", "Terminator", "James Bond"], ans: 3 },
  { id: 59, q: "The first phase of Exercise Malabar, 2020 was conducted at", opts: ["Port Blair", "Mumbai", "Visakhapatnam", "Kochi"], ans: 2 },
  { id: 60, q: "Which one of the following is not a member of the Quad group of nations?", opts: ["France", "USA", "Australia", "Japan"], ans: 0 },
  { id: 61, q: "Which one of the following is correct about 'Pinaka'?", opts: ["It is a multi-barrel system.", "It is a type of battle tank.", "It is an advanced submarine.", "It is an indigenously developed drone system."], ans: 0 },
  { id: 62, q: "Osmosis is the process of movement of water molecules from its", opts: ["higher concentration to its lower concentration through a cell wall.", "lower concentration to its higher concentration through a fully permeable membrane.", "higher concentration to its lower concentration through a fully permeable membrane.", "higher concentration to its lower concentration through a semi-permeable membrane."], ans: 3 },
  { id: 63, q: "Which of the following cell organelles have their own DNA and Ribosomes?", opts: ["Golgi body and Endoplasmic Reticulum", "Mitochondria and Plastids", "Lysosome and Golgi body", "Vacuole and Plastids"], ans: 1 },
  { id: 64, q: "A student was doing an experiment on increasing the cell division among plants. She asked her supervisor to suggest the specific plant hormone for the same. Which plant hormone would you suggest?", opts: ["Abscisic acid", "Gibberellins", "Cytokinin", "Auxin"], ans: 2 },
  { id: 65, q: "A child receives a tall beautiful plant as a birthday gift from his father with a quiz. The father asked her how she would verify whether this tall plant was the progeny of both the tall parents or one tall and one short parent plant. She could verify this through.", opts: ["cross-pollination", "self-pollination", "tissue culture", "negative propagation"], ans: 1 },
  { id: 66, q: "Cell wall is not present in cells of", opts: ["Bacteria", "Plants", "Fungi", "Humans"], ans: 3 },
  { id: 67, q: "Which one of the following is the structure of a cardiac muscle cell?", opts: ["Cylindrical, Unbranched and Multinucleated", "Spinal shaped, Unbranched and Uninucleate", "Spinal shaped, Branched, and Uninucleate", "Cylindrical, Branched, and Uninucleate"], ans: 3 },
  { id: 68, q: "Which one among the following is a free-living animal?", opts: ["Liver fluke", "Wuchereria", "Plasmodium", "Planaria"], ans: 3 },
  { id: 69, q: "'Sleeping sickness' is caused by?", opts: ["Trypanosoma", "Leishmania", "Plasmodium", "Paramecium"], ans: 0 },
  { id: 70, q: "An antibiotic is not useful against of virus whereas a vaccine is. Which one of the following is the most appropriate reason for this?", opts: ["An antibiotic can break RNA only, whereas a virus has DNA", "An antibiotic is a carbohydrate in its chemical nature, whereas a vaccine is a protein that works well to kill a virus.", "Only a vaccine can break the genetic material of a virus.", "A virus does not use biochemical pathways that can be blocked by an antibiotic. But a vaccine can boost an immune system to fight the virus."], ans: 3 },
  { id: 71, q: "Aluminum is manufactured from", opts: ["Copper ore", "Bauxite ore", "Mica ore", "Manganese ore"], ans: 1 },
  { id: 72, q: "A solution contains 20 g of solute in 180 g of solvent. If the solvent is water, what is the concentration of the solution in terms of mass by mass percentage?", opts: ["11.1%", "22.2%", "10%", "20%"], ans: 2 },
  { id: 73, q: "Which one of the following metals is kept immersed in Kerosene oil to protect it and to prevent accidental fire?", opts: ["Calcium", "Sodium", "Vanadium", "Magnesium"], ans: 1 },
  { id: 74, q: "Which one of the followings do silver articles reach with, that makes the silver articles black?", opts: ["Sulfur", "Oxygen", "Carbon dioxide", "Phosphorus"], ans: 0 },
  { id: 75, q: "When we heat lead nitrate [Pb(NO3)2] in a boiling tube, we observe the emission of brown fumes. Which one of the followings is the brown gas?", opts: ["NO", "N2O", "N2O2", "NO2"], ans: 3 },
  { id: 76, q: "Calcium oxide reacts vigorously with water to produce slaked lime whose solution is used for white-washing walls. This slaked lime reacts with component (A) in the air to form a thin layer of component (B) to give a shiny finish. What are the components (A) and (B)?", opts: ["A-O2; B-CaCO3", "A-CO2; B-Ca(OH)2", "A-O2; B-Ca(OH)2", "A-CO2; B-CaCO3"], ans: 3 },
  { id: 77, q: "Which one of the followings serum compounds is used for softening hard water?", opts: ["Na2CO3", "NaHCO3", "NaOH", "Na2SO4"], ans: 0 },
  { id: 78, q: "Which one of the followings is used in soda-acid fire extinguishers?", opts: ["Sodium chloride", "Sodium hydrogen carbonate", "Calcium hydroxide", "Acetic acid"], ans: 1 },
  { id: 79, q: "Which one of the followings naturally occurring acids is found in abundance in tomatoes?", opts: ["Acetic acid", "Citric acid", "Oxalic acid", "Tartaric acid"], ans: 2 },
  { id: 80, q: "Which of the following statements about 'fission' is correct? 1) It is related to the creation of new individuals by means of cell division in a unicellular organism 2) It is related to the transformation of heavier nuclei into smaller nuclei 3) It is related to the creation of heavier nuclei by means of combining two higher nuclei", opts: ["1 only", "2 only", "1 and 2 only", "1 and 3 only"], ans: 2 },
  { id: 81, q: "Which one of the following metals has both malleability and ductility properties?", opts: ["Na", "Au", "Ce", "He"], ans: 1 },
  { id: 82, q: "Which one of the following elements are a non-metal but is lustrous?", opts: ["Carbon", "Silicon", "Germanium", "Iodine"], ans: 3 },
  { id: 83, q: "The Size of particles being studied in nanotechnology is about", opts: ["1Å-10 nm", "1-100 nm", "1-50 μ", "1 mm 10 mm"], ans: 1 },
  { id: 84, q: "The weight of an object is due to", opts: ["the net force acting on it", "the total of all forces acting on it irrespective of their directions.", "the force that it exerts on the ground", "its inert property"], ans: 2 },
  { id: 85, q: "The direction of acceleration in uniform circular motion is along the", opts: ["direction of motion", "tangent to the circle at the point of observation", "direction of velocity", "direction perpendicular to velocity"], ans: 3 },
  { id: 86, q: "How many internal reflections of light take place in the formation of primary rainbow?", opts: ["0", "1", "2", "More than 2"], ans: 1 },
  { id: 87, q: "Which one of the following laws of electromagnetism does not give the direction of magnetic field?", opts: ["Right hand thumb rule", "Fleming's left-hand rule", "Fleming's right-hand rule", "Faraday's law of electromagnetic induction"], ans: 3 },
  { id: 88, q: "Who amongst the following is pioneer in discovering the heating effect of electric current?", opts: ["Isaac Newton", "Galileo Galilei", "James P. Joule", "J.J. Thomson"], ans: 2 },
  { id: 89, q: "A non-spherical shining spoon can generally be considered as a", opts: ["Spherical mirror", "Parabolic mirror", "Plane mirror", "Lens"], ans: 1 },
  { id: 90, q: "Which one of the following is an electric conductor?", opts: ["A plastic sheet", "Distilled water", "Human body", "A wooden thin sheet"], ans: 2 },
  { id: 91, q: "We are given three copper wires of different lengths and different areas of cross-section. Which one of the following would have highest resistivity?", opts: ["Copper wire of 50 cm length and 1 mm diameter", "Copper wire of 23 cm length and 0.5 mm diameter", "Copper wire of 10 cm length and 2.0 mm diameter", "All the wires would have same resistivity"], ans: 3 },
  { id: 92, q: "Which one of the following British firms was taken over by Soorajmull-Nagarmull group?", opts: ["McLeod", "Octavius Steel", "Davenport", "Andrew Yule"], ans: 0 },
  { id: 93, q: "Francois Bernier was physician to", opts: ["Prince Murad", "Princess Jahanara", "Emperor Shah Jahan", "Prince Dara Shikoh"], ans: 3 },
  { id: 94, q: "Exchange rates state the value of one currency in terms of other currencies. Which one of the following statements with respect to the exchange rate of currency is correct?", opts: ["Floating exchange rates are rates in which the Governments interfere by buying or selling their currencies.", "Fixed exchange rates are rates set by Government decisions and maintained by Government actions.", "Under the Bretton Woods System, the exchange rates are floated in terms of rise or fall in price of gold.", "Under the classical gold standard, the exchange rates are fixed in terms of price of dollar."], ans: 1 },
  { id: 95, q: "The excess of total expenditure of Government over its total receipts, excluding borrowings, is known as", opts: ["Primary deficit", "Fiscal deficit", "Current deficit", "Capital deficit"], ans: 1 },
  { id: 96, q: "The situation where the equilibrium level of real GDP falls short of potential GDP is known as", opts: ["Recessionary gap", "Inflationary gap", "Demand-side inflation", "Supply-side inflation"], ans: 0 },
  { id: 97, q: "Which one of the following is not a function of money?", opts: ["Acts as an intermediate in the exchange process", "Acts as a store of value", "Used as the unit of account", "Used for regulating consumption"], ans: 3 },
  { id: 98, q: "Which one of the following sea ports gained significance for handling iron-ore exports to Japan?", opts: ["Kandla", "Ennore", "Kochi", "Mormugao"], ans: 3 },
  { id: 99, q: "Arabica, Robusta and Liberica are varieties of", opts: ["Coffee", "Tea", "Sugarcane", "Cotton"], ans: 0 },
  { id: 100, q: "Identify the type of soil on the basis of the given characteristics: 1) They are rich in lime, iron, magnesia and alumina. 2) They are generally clayey, deep and impermeable. 3) They are mainly found in Maharashtra, Madhya Pradesh and Gujarat.", opts: ["Laterite soil", "Red and yellow soil", "Saline soil", "Black soil"], ans: 3 },
  { id: 101, q: "Which one of the following painters was not associated with Humayun?", opts: ["Mir Sayyid Ali", "MaulanaDostMusawir", "Maulana Yusuf", "Bihzad"], ans: 3 },
  { id: 102, q: "Who among the following socialist activists persuaded Gandhiji not to restrict the salt march protest to men alone?", opts: ["Kamaladevi Chattopadhyay", "Sarojini Naidu", "MatanginiHazra", "Mithuben Petit"], ans: 0 },
  { id: 103, q: "Who among the following was popularly known as 'Lokahitwadi'?", opts: ["Gopal Hari Deshmukh", "Mahadev Govind Ranade", "Gopal Krishna Gokhale", "Jyotiba Phule"], ans: 0 },
  { id: 104, q: "Alluvial soils vary in nature from sandy loam to clay. They are generally", opts: ["poor in potash and rich in phosphorus.", "poor in both potash and phosphorus.", "rich in both potash and phosphorus.", "rich in potash and poor in phosphorus,"], ans: 3 },
  { id: 105, q: "Which one of the following statements about primary waves of earthquakes is not correct?", opts: ["They are similar to sound waves.", "They can travel only through solid materials.", "They travel through gaseous, liquid and solid materials.", "They move faster and are the first to arrive at the surface."], ans: 1 },
  { id: 106, q: "Ozone layer, which absorbs the ultra-violet radiation, is found in which one of the following layers of the atmosphere?", opts: ["Ionosphere", "Troposphere", "Mesosphere", "Stratosphere"], ans: 3 },
  { id: 107, q: "Which one of the following is a type of igneous rock?", opts: ["Marble", "Halite", "Granite", "Shale"], ans: 2 },
  { id: 108, q: "Identify the crop on the basis of the following characteristics: 1) It is a kharif crop. 2) Aus, Aman and Boro are its three different growing periods in an agricultural year. 3) About one-fourth of the total cropped area of India is under its cultivation.", opts: ["Wheat", "Rice", "Pulses", "Cotton"], ans: 1 },
  { id: 109, q: "Which one among the following was eliminated by the 44th Amendment Act of the Parliament?", opts: ["Right against Exploitation", "Right to Constitutional Remedies", "Right to Property", "Right to Education"], ans: 2 },
  { id: 110, q: "Which one among the following motions cannot be made while introducing an ordinary Bill in the Parliament?", opts: ["That the Bill be taken into consideration", "That the Bill be circulated for the purpose of eliciting public opinion", "That the Bill be referred to a Select Committee", "That the Bill be referred to a Joint Committee of the House without the concurrence of the other House"], ans: 3 },
  { id: 111, q: "Article 231 of the Constitution of India grants power to establish a common High Court for two or more states to", opts: ["the Parliament.", "the Supreme Court.", "the President of India.", "the Union Cabinet."], ans: 0 },
  { id: 112, q: "Which one of the following is not an objective of NITI Aayog?", opts: ["It provides a critical direction and strategic input for development process.", "It functions as a 'think tank' in providing key elements of policy.", "It monitors and evaluates implementation of the programmes.", "It offers a platform for resolution of inter-state conflicts as provider of 'first and last resort'."], ans: 3 },
  { id: 113, q: "Which one among the following is not a feature of centralization?", opts: ["National unity", "Uniformity", "Prosperity", "Liberty"], ans: 3 },
  { id: 114, q: "Who founded the Central Hindu College at Benaras which was later developed into Benaras Hindu University?", opts: ["Madan Mohan Malaviya", "Annie Besant", "Ishwar Chandra Vidyasagar", "Madame H.P. Blavatsky"], ans: 1 },
  { id: 115, q: "In 1943, young leaders in which one of the following districts of Maharashtra set up a parallel Government (pratisarhar) with volunteer corps (seva dals) and village units (tufan dals)?", opts: ["Pune", "Nasik", "Nagpur", "Satara"], ans: 3 },
  { id: 116, q: "Which of the following statements about the Sanyasi and Faqir disturbances/rebellions are correct? 1) Governor-General Warren Hastings faced the persistent Sanyasi and Faqir disturbances in Bengal and Bihar. 2) There were a number of Shaivite Naga Sanyasis who formed into armed bands. 3) Majnu Shah, who led bands into Bengal from 1771, was their prominent leader.", opts: ["1 and 2 only", "1, 2 and 3", "2 and 3 only", "1 and 3 only"], ans: 1 },
  { id: 117, q: "Chronologically arrange the following treaties/conventions signed between the Marathas and the British (starting with the earliest): 1) Treaty of Salbai 2) Treaty of Purandar 3) Convention of Wadgaon 4) Treaty of Surat", opts: ["4-2-3-1", "4-3-2-1", "1-3-2-4", "1-2-3-4"], ans: 0 },
  { id: 118, q: "Which one of the following statements about the Coriolis force is not correct?", opts: ["It is maximum at the Poles.", "It is absent at the Equator.", "It deflects the wind to the right direction in the southern hemisphere.", "It deflects the wind to the right direction in the northern hemisphere."], ans: 2 },
  { id: 119, q: "When the rivers discharge their waters from all directions into a lake or depression, the pattern is known as", opts: ["Trellis", "Dendritic", "Radial", "Centripetal"], ans: 3 },
  { id: 120, q: "Which one of the following tributaries of river Indus feeds the canal system of the Bhakra Nangal Project?", opts: ["Chenab", "Satluj", "Ravi", "Jhelum"], ans: 1 }
    ]
  },
  {
    id: 8, title: "Mock Test 8", topic: "Mix Questions",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    questions: [
      { id: 1, q: "Which one of the following constitutional authorities inquires and decides in case of doubts and disputes arising out of election of the President and Vice President Of India?", opts: ["The Supreme Court of India", "The Election Commission of India", "The Parliamentary Committee", "The High Court of Delhi"], ans: 0 },
  { id: 2, q: "Which one of the following statements is not correct regarding the Office of the Vice President of India?", opts: ["The vice President is elected by an electoral college consisting of the elected members of both the Houses of the Parliament.", "The vice President is elected in accordance with the system of proportional representation by means of single transferable vote.", "The Vice President shall not be a member of either House of the Parliament or of a House of the Legislature of any State.", "The Vice President of India shall be ex officio Chairman of the Council of States and shall not hold any office of profit."], ans: 0 },
  { id: 3, q: "Which one of the following statements relating to the Directive Principles of State Policy is not correct?", opts: ["The provisions contained in part IV of the Constitution of India shall not be enforceable by any Court.", "The Directive Principle of State policy are fundamental in the governance of the country.", "It shall be the duty of the State to apply the Directive Principle in making laws.", "The Directive Principle are directed in making India an advanced capitalist country of the world."], ans: 3 },
  { id: 4, q: "Which one of the following statements relating to cultural and educational rights in India is not correct?", opts: ["Every section of the citizens has the right to conserve its language, script or culture.", "No citizen shall be denied admission into any educational institution maintained by the State or receiving aid out of State funds on grounds of religion, race or language", "The state shall, in granting aid to educational institutions, discriminate against any educational institution on the ground that it is under the management of a majority community.", "all minorities whether based on religion or language, shall have the right to establish and administer educational institutions of their choice."], ans: 2 },
  { id: 5, q: "Which of the following statements is/are correct regarding the Preamble of the Indian Constitution? 1) The Preamble by itself is not enforceable in a Court of Law. 2) The preamble states the objectives which the Constitution seeks to establish and promote. 3) The Preamble indicates the source from which the Constitution derives its authority.", opts: ["1, 2 and 3", "1 and 2 only", "1 and 3 only", "2 only"], ans: 0 },
  { id: 6, q: "The Ryotwari experiment in land revenue was started by", opts: ["Henry Dundas", "Alexander Reed", "David Ricardo", "Mountstuart Elphinstone"], ans: 1 },
  { id: 7, q: "Which one of the following statements about the justice Party is not correct?", opts: ["It clamoured for the same kind of separate communal representation for the Non-Brahmins as had been granted to the Muslims by the Morley- Minto Reforms.", "It was patronized mainly by richer landowning and urban middle class Non- Brahmins.", "It succeeded in getting the provision for 28 reserved seats for the Non-Brahmins in the Montagu-Chelmsford Reforms.", "It supported the call given by the Congress to boycott elections in 1920"], ans: 3 },
  { id: 8, q: "Which one of the following statements about the All India Depressed Classes Association is not correct?", opts: ["The All India Depressed Classes Association was formed in Nagpur with M. C. Rajah as its first elected President.", "The All India Depressed Classes Association was not attended by Dr. B. R. Ambedkar in 1926", "Ambedkar resigned from the All India Depressed Classes Association and formed his own All India Depressed Classes Congress in 1930.", "The All India Depressed Classes association favoured Ambedkar's demand for separate electorate for the depressed classes."], ans: 3 },
  { id: 9, q: "Statement I: The Poona Pact provided for 151 reserved seats for the scheduled castes to be elected by a joint, not separate, electorate. Statement II: Dr. B. R. Ambedkar withdrew from active politics for almost a decade when the Communal Award was revoked.", opts: ["Both the statements are individually true and Statement II is the correct explanation of Statement I", "Both the statements are individually true but Statement II is not the correct explanation of Statement I", "Statement I is true but Statement II is false", "Statement I is false but Statement II is true"], ans: 2 },
  { id: 10, q: "Statement I: The passing of the Coercive Acts made reconciliation between Britain and her American colonies virtually impossible. Statement II: The British Parliament, having issued the Stamp Act in 1765, repealed it later.", opts: ["Both the statements are individually true and Statement II is the correct explanation of Statement I", "Both the statements are individually true but Statement II is not the correct explanation of Statement I", "Statement I is true but Statement II is false", "Statement I is false but Statement II is true"], ans: 1 },
  { id: 11, q: "Who among the following is the President of Republic of the Union of Myanmar?", opts: ["Aung San Suu Kyi", "Htin Kyaw", "Myint Swe", "Henry Van Thio"], ans: 1 },
  { id: 12, q: "In which one of the following cities are the Summer Olympics, 2020 going to be held?", opts: ["London", "Paris", "Tokyo", "Moscow"], ans: 2 },
  { id: 13, q: "BREXIT refers to the Great Britain leaving which one of the following?", opts: ["International Monetary Fund", "Commonwealth", "World Trade Organization", "European Union"], ans: 3 },
  { id: 14, q: "Which one of the following sectors is not affected by the changes made in the Foreign Direct Investment Policy in June 2016?", opts: ["Multi-brand retailing", "Defence", "Private security agencies", "Manufacturing of small arms and ammunitions covered under the Arms Act, 1959"], ans: 0 },
  { id: 15, q: "The Indian Navy in October 2016 commissioned the highly maneuverable fast attack craft INS Tihayu. INS Tihayu would be based in", opts: ["Kochi", "Panaji", "Visakhapatnam", "Mumbai"], ans: 2 },
  { id: 16, q: "Which one of the following statements is correct in relation to the Indian Air Force?", opts: ["It has bases in many friendly countries.", "It does not carry out joint exercises with any country.", "It has a separate Maintenance Command.", "No officer has ever been elevated to the rank of Marshal of the Indian Air Force."], ans: 2 },
  { id: 17, q: "The rank of Captain of the Indian Navy is equivalent to which one of the following?", opts: ["Captain of the Indian Army", "Group Captain in the Indian Air Force", "Lieutenant Colonel of the Indian Army", "Wing Commander of the Indian Air Force"], ans: 1 },
  { id: 18, q: "Amartya Sen was awarded the Nobel Prize for his contribution to", opts: ["Monetary Economics", "Welfare Economics", "Environmental Economics", "Development Economics"], ans: 1 },
  { id: 19, q: "Goods and Services Tax likely to be levied in India is not a", opts: ["gross value tax", "value-added tax", "consumption tax", "destination-based tax"], ans: 0 },
  { id: 20, q: "The Most Favoured Nation (MFN) Clause under WTO regime is based on the principle of", opts: ["non-discrimination between nations", "discrimination between nations", "differential treatment between locals and foreigners", "uniform tariff across commodities"], ans: 0 },
  { id: 21, q: "Which one of the following indices is now used by the Reserve Bank of India to measure the rate of inflation in India?", opts: ["NASDAQ Index", "BSE Index", "Consumer Price Index", "Wholesale Price Index"], ans: 2 },
  { id: 22, q: "Which one of the following intellectual property rights is protected without making any registration?", opts: ["Copyright", "Patent", "Industrial design", "Trademark"], ans: 0 },
  { id: 23, q: "Which one of the following statements relating to protection against arrest and detention of individuals under Article 22 is not correct?", opts: ["No person who is arrested shall be detained in custody without being informed of the grounds for such arrest.", "No person shall be denied the right to consult, and be defended by, a legal practitioner of his/her choice.", "Every person who is arrested and detained in custody shall be produced before the nearest magistrate within a period of one week of such arrest.", "The right to protection against is not available to a person in jail pursuant to a judicial order."], ans: 2 },
  { id: 24, q: "Which one of the following statements regarding freedom to manage religious affairs as per the Constitution of India is not correct?", opts: ["Every religious denomination shall have the right to manage its own affairs in matters of religion except some minor communities.", "Every religion or any section thereof shall have the right to own and acquire movable and Immovable property.", "Every religious community has the right to establish and maintain institutions for religious and charitable purpose.", "Every community has the right to manage its own affairs in matters of religion."], ans: 0 },
  { id: 25, q: "Which of the following statements is/are correct regarding Right to Education in India? 1) Free and compulsory education should be provided to all children of the age of six to fourteen years. 2) The imperative of the provision of the Right to Education Act, 2009 is that schools must have qualified teachers and basic infrastructure. 3) There should be quality education without any discrimination on the ground of economic, social and cultural background.", opts: ["1, 2 and 3", "1 and 2 only", "1 and 3 only", "3 only"], ans: 0 },
  { id: 26, q: "Which of the following statements regarding Article 21 of the Constitution of India is/are correct? 1) Article 21 is violated when the under-trial prisoners are detained under judicial custody for an indefinite period. 2) Right to life is one of the basic human rights and not even the State has the authority to violate that right. 3) Under Article 21, the right of a woman to make reproductive choices is not a dimension of personal liberty.", opts: ["1, 2 and 3", "1 and 2 only", "1 and 3 only", "2 only"], ans: 1 },
  { id: 27, q: "Which of the following statements relating to the powers of the President of India is/are correct? 1) The executive power of the Union shall be vested in the President. 2) The executive power shall be exercised by the President only through officers subordinate to him. 3) The supreme command of the defence forces of the Union shall be vested in the President.", opts: ["1, 2 and 3", "1 and 2 only", "1 and 3 only", "3 only"], ans: 2 },
  { id: 28, q: "Which country signed a Memorandum of Understanding with India for promoting the production of Pigeon peas/Tur and other pulses in July 2016?", opts: ["South Africa", "Syria", "Egypt", "Mozambique"], ans: 3 },
  { id: 29, q: "The 8th BRICS summit 2016 was held in", opts: ["Brazil", "China", "India", "South Africa"], ans: 2 },
  { id: 30, q: "Which of the following statements are correct about 'Saakshar Bharat' scheme? 1) It is a centrally sponsored scheme which was launched during the Eleventh Five-year Plan. 2) The scheme applies to women in particular and disadvantaged groups in general. 3) The scheme applies to persons above the age of 10 years. 4) The scheme is anchored with Panchayati raj Institutions and Local self-Government.", opts: ["1, 2 and 3", "2, 3 and 4", "1, 2 and 4", "1, 3 and 4"], ans: 2 },
  { id: 31, q: "The Twelfth Five-year Plan focused on inclusive growth. Which of the following were considered as challenges for inclusiveness? 1) Poverty 2) Group inequality 3) Regional imbalance 4) Unemployment", opts: ["1, 3 and 4 only", "1, 2, 3 and 4", "1, 2 and 4 only", "2 and 3 only"], ans: 1 },
  { id: 32, q: "Alexander Kerensky was", opts: ["the head of the Provisional Government in Russia before the October Revolution", "a close confidant of Lenin, with whose help the Czar was dethroned", "the head of the Czar's army", "an advisor of Joseph Stalin"], ans: 0 },
  { id: 33, q: "George Washington was made the commander in chief of the American forces", opts: ["in December 1773, after the Boston tea party", "at the First Continental Congress in September 1774", "at the Second Continental Congress in 1775", "by the Continental Congress at the Declaration of Independence on 4th July, 1776"], ans: 2 },
  { id: 34, q: "During the mid 19th century Industrial Revolution, the average life span of workers in Manchester was", opts: ["17 years", "30 years", "55 years", "62 years"], ans: 0 },
  { id: 35, q: "The fact that the planets move around the Sun, not in circles but in ellipses, was first demonstrated by", opts: ["Galileo", "Martin Luther", "Johannes Kepler", "Copernicus"], ans: 2 },
  { id: 36, q: "Who among the following is the author of the book, A comparison between Woman and Men?", opts: ["Pandita Ramabai", "Sarojini Naidu", "Tarabai Shinde", "Rameshwari Nehru"], ans: 2 },
  { id: 37, q: "Which of the following statements about the social base of the Arya Samaj in British India is/are correct? 1) It was located mainly in Punjab and western Uttar Pradesh. 2) It mainly comprised the trading castes. 3) It was much more limited than that of the Brahmo Samaj.", opts: ["1 and 2 only", "2 and 3 only", "1 only", "1, 2 and 3"], ans: 0 },
  { id: 38, q: "In the elections to the provincial legislatures in 1937 in British India 1) only about 10 to 12 percent of the population had the right to vote 2) the untouchables had no right to vote 3) the Congress won an absolute majority in five out of eleven provinces 4) the Muslim League won more than 80 percent of the seats reserved for Muslims", opts: ["1, 3 and 4", "1 and 4 only", "1 and 3 only", "2, 3 and 4"], ans: 2 },
  { id: 39, q: "Consider the following statements about the Salt March : 1) The Salt March was deliberately ignored by the European media. 2) The Salt March was widely covered by the American and European press. 3) The Salt March was the first nationalist activity in which women participated in large numbers. 4) The Salt March impressed upon the British the urgent need to devolve more power to Indians.", opts: ["1, 2 and 4", "2, 3 and 4", "3 and 4 only", "2 and 3 only"], ans: 1 },
  { id: 40, q: "Match List-I with List-Il and select the correct answer using the code given below the Lists: A) Rowlatt Act B) Salt March C) Chauri Chaura Incident D) Second Round Table Conference WITH 1) 1922 2) 1931 3) 1930 4) 1919", opts: ["A-4 B-3 C-1 D-2", "A-3 B-1 C-4 D-2", "A-4 B-3 C-2 D-1", "A-3 B-4 C-2 D-1"], ans: 0 },
  { id: 41, q: "The Headquarters of the Southern Naval Command of the Indian Navy is located at which one of the following places?", opts: ["Karwar", "Kochi", "Thiruvananthapuram", "Chennai"], ans: 1 },
  { id: 42, q: "Which one of the following is a Peacetime Gallantry Award?", opts: ["Shaurya Chakra", "Vir Chakra", "Yudh Seva Medal", "Param Vir Chakra"], ans: 0 },
  { id: 43, q: "Which one of the following is not an Inter-Services establishment?", opts: ["Officers Training Academy", "National Defence Academy", "National Defence College", "Armed Forces Medical College"], ans: 0 },
  { id: 44, q: "In the year 2016, the Government of India announced a `6,000 crore special package for the textile and apparel sector to 1) create one crore jobs within three years 2) create jobs equally for men and women 3) provide tax and production incentives for the entrepreneurs", opts: ["1 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], ans: 2 },
  { id: 45, q: "Which of the following statements is/are correct? 1) In June 2016, the LIGO group of scientists announced the detection of a second set of gravitational waves. 2) Gravitational waves were generated due to merger of two black holes at about 1.4 billion light-years distant. 3) Gravitational waves were inserted due to collision of two white dwarf stars at about 1.4 billion light- years distant.", opts: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"], ans: 1 },
  { id: 46, q: "Consider the following statement about a famous football player: \"He was diagnosed with a growth hormone deficiency during his childhood but went on to win three European Golden Shoes in his career'. Who is that player?", opts: ["Andres Iniesta", "Lionel Messi", "Cristiano Ronaldo", "Zinedine Zidane"], ans: 1 },
  { id: 47, q: "Hindustan Aeronautics Limited handed over the first two indigenously designed and manufactured light combat aircrafts to the Indian Air Force in 2016. What is the name of these new combat aircrafts?", opts: ["Marut", "Garud", "Tejas", "Pushpak"], ans: 2 },
  { id: 48, q: "Which of the following statements about Bitcoin is/are correct? 1) It is a decentralized virtual currency. 2) It is generated through complex computer software systems. 3) The Reserve Bank of India recognized it as a legal tender in January 2016.", opts: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"], ans: 1 },
  { id: 49, q: "Which of the following statements about the Trans-Pacific Partnership (TPP) is /are correct? 1) The TPP was signed by 12 Pacific Rim nations in the year 2015. 2) The TPP is likely to be a game-changer in global trade as member countries account for about 40 percent of global GDP. 3) India is a founder member of TPP.", opts: ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 only"], ans: 1 },
  { id: 50, q: "The 7.6% growth rate registered by Indian economy during the year 2015-16 is based on", opts: ["Gross National Product at market prices", "Gross Value Added at constant prices", "Gross Domestic Product at market prices", "Gross Domestic Product at constant prices"], ans: 3 },
  { id: 51, q: "TRIPS Agreement pertains to", opts: ["International tariff regime", "Intellectual property protection", "International practices on trade facilitation", "International taxation of property"], ans: 1 },
  { id: 52, q: "Which one of the following is not a component of Revenue Receipts of the Union Government?", opts: ["Corporate tax receipts", "Dividends and profits", "Disinvestment receipts", "Interest receipts"], ans: 2 },
  { id: 53, q: "Which of the following are the powers of the Supreme Court of India? 1) Original jurisdiction in a dispute between the Government of India and one or more States. 2) The power to hear appeals from the High Courts 3) Passing decrees and orders for doing justice in any matter before it 4) Render advice to the President of India in matters of law", opts: ["1, 2, 3 and 4", "1, 2 and 3 only", "1 and 2 only", "3 and 4 only"], ans: 0 },
  { id: 54, q: "Which of the following statements regarding Indian federal system is/are correct? 1) All States have equal representation in the Rajya Sabha. 2) Consent of a State is not required for altering its boundaries. 3) There is no dual citizenship in India.", opts: ["1, 2 and 3", "2 and 3 only", "1 and 3 only", "2 only"], ans: 1 },
  { id: 55, q: "Which of the following statements with regard to Panchyats in India are correct? 1) Seats in a Panchayat are filled by direct election from the territorial constituencies in the Panchayat area. 2) The Gram Sabha is the body of persons registered in the electoral rolls relating to a village within the Panchayat area. 3) The Panchayats work on the principle of constitutional autonomy. 4) The State Legislature may be law endow the Panchayats with the power and authority to enable them to function.", opts: ["1, 2 and 3", "2, 3 and 4", "1, 2 and 4", "1 and 4 only"], ans: 2 },
  { id: 56, q: "Who among the following won a Gold medal for India in Men's Javelin Throw event at the 2016 Rio Paralympic Games?", opts: ["Rinku Hooda", "Devendra Jhajharia", "Sundar Singh Gurjar", "Mariyappan Thangavelu"], ans: 1 },
  { id: 57, q: "Arrange the following Commissions chronologically on the basis of their date of setting : 1) The Second Administrative Reforms Commission 2) The Eleventh Finance Commission 3) Punchhi Commission 4) Sarkaria Commission", opts: ["4, 2, 1, 3", "4, 3, 2, 1", "3, 2, 4, 1", "3, 4, 1, 2"], ans: 0 },
  { id: 58, q: "To be eligible to contest election under the Haryana Panchayati Raj (Amendment) Act, 2015, a candidate should 1) have a functional toilet at home 2) have payment slips of power bills 3) not be a cooperative loan defaulter 4) have studied minimum matriculation irrespective of category.", opts: ["1, 2 and 3 only", "1, 2 and 4 only", "1, 2, 3 and 4", "3 and 4 only"], ans: 0 },
  { id: 59, q: "Which of the following statements with regard to the speech of Mahatma Gandhi at the opening of the Banaras Hindu University are correct? 1) he charged the Indian elite with a lack of concern for the laboring poor. 2) He asserted that our salvation can come only through the farmers. 3) He highlighted the plight of the untouchables. 4) He promised to take up the cause of the mill owners of Ahmedabad.", opts: ["1, 2, 3 and 4", "1 and 2 only", "1, 2 and 3 only", "3 and 4 only"], ans: 1 },
  { id: 60, q: "Which of the following statements about the Shiromani Gurudwara Prabandhak Committee (SGPC) are correct? 1) It began as the political wing of the Singh Sabhas in the late 19th century. 2) It was formed in 1920 as part of the upcoming Akali movement. 3) It was founded to reclaim control of the Sikh shrines from the government manipulated loyalist committees. 4) It formed the Akali Dal to coordinate groups (Jathas) to reclaim control of the shrines.", opts: ["1, 3 and 4", "2, 3 and 4", "2 and 4 only", "2 and 3 only"], ans: 1 },
  { id: 61, q: "What was/were the formative influence(s) on the philosophy of Mahatma Gandhi? 1) Gandhiji was influenced by the 18th century Pranami sect that advocated the unity of faiths. 2) Gandhiji was influenced by the theosophists. 3) Gandhiji was an admirer of the writings of Romantics like Wordworth.", opts: ["1 and 2 only", "2 and 3 only", "1, 2 and 3", "1 only"], ans: 2 },
  { id: 62, q: "Consider the following statements about the different meanings of 'Swaraj' as articulated by Mahatma Gandhi: 1) Swaraj is intimately linked with Ahimsa (non-violence) and Satyagraha (adherence to truth). 2) Swaraj has two senses-one political and one beyond the realm of politics. 3) Swaraj is something that requires time and patience to acquire. 4) With determination, Swaraj could be obtained easily and quickly.", opts: ["1 only", "1 and 2 only", "3 and 4", "1, 2 and 3"], ans: 3 },
  { id: 63, q: "Consider the following statements about the Second Five-Year Plan: 1) It was drafted under the leadership of K. N. Raj 2) It proposed that industries like electricity, railways, steel, machineries and communication could be developed in the public sector. 3) The drafters found balancing industry and agriculture very difficult. 4) The drafters found balancing industry and agriculture really easy.", opts: ["1 only", "1 and 2", "2 and 3", "3 and 4"], ans: 2 },
  { id: 64, q: "Which of the following statements about the Ilbert Bill (1883) is/are correct? 1) It proposed to grant limited criminal jurisdiction to native officials. 2) It proposed to grant complete civil and criminal jurisdiction to native officials. 3) The proposed Bill generated opposition from England's European subjects in India. 4) In spite of opposition to the Bill, it was passed without any modifications.", opts: ["1 and 2", "2 only", "1 and 3", "3 and 4"], ans: 2 },
  { id: 65, q: "Which one of the following statements is not correct in respect of the South Asian Association for Regional Cooperation (SAARC)?", opts: ["Its Headquarters is located in Kathmandu.", "China is the only country with an Observer status in SAARC.", "The first SAARC Summit was held in Dhaka.", "The Eighteenth SAARC Summit was held in Nepal."], ans: 1 },
  { id: 66, q: "India signed an agreement in 2016 to develop a strategic port in one of its neighbouring countries. What is the name of the port?", opts: ["Chabahar", "Gwadar", "Hambantota", "Mongla"], ans: 0 },
  { id: 67, q: "India became a member of which one of the following in 2016?", opts: ["Non-Proliferation Treaty", "Missile Technology Control Regime", "Nuclear Suppliers Group", "Wassenaar Arrangement"], ans: 1 },
  { id: 68, q: "How many medals were won by India in 2016 Summer Olympics?", opts: ["One silver and one Bronze", "Two Gold", "Two Bronze", "None"], ans: 0 },
  { id: 69, q: "The sensitive information leaked in August 2016 concerns which one of the following defence platforms of India?", opts: ["Fifty Generation Fighter Aircraft", "Combat Helicopters", "Submarines", "Unmanned Aerial Vehicles"], ans: 2 },
  { id: 70, q: "Which one of the following statements is correct in relation to the GST Bill passed by the Rajya Sabha in August 2016?", opts: ["It will replace all central taxes, duties, etc, only by a single tax.", "It will subsume central as well as State taxes, duties, etc.", "GST will be levied on alcoholic liquor for human consumption at a uniform rate of 25 percent.", "Petroleum and petroleum products shall not be subject to the levy of GST."], ans: 1 },
  { id: 71, q: "Which one of the following statements is not correct?", opts: ["Pavo cristatus is the national bird of India.", "Nelumbo nucifera gaertn is the national flower of India.", "Ficus benghalensis is the national tree of India.", "Mangifera indica is the national animal of India."], ans: 3 },
  { id: 72, q: "Which one of the following ports is located on estuary?", opts: ["Kandala", "Marmagao", "Kolkata-Haldia", "Tuticorin"], ans: 1 },
  { id: 73, q: "'Rand/ZAR' is the currency of", opts: ["Burundi", "Libya", "Sudan", "South Africa"], ans: 3 },
  { id: 74, q: "Which one of the following about sugar industry of Peninsular India is not correct?", opts: ["High yield per hectare of sugarcane", "Higher sucrose content", "Long crushing season", "Most of the mills in the Peninsula are located mainly along the east coast"], ans: 3 },
  { id: 75, q: "The Gulf Stream is a poleword flowing current in the Atlantic Ocean. Which one of the following statements with regard to this is not correct?", opts: ["It is similar to the Kuroshio current in the North Pacific Ocean.", "It transports warm, tropical water towards polar region.", "This current is a major factor in weather along the east coast of the USA.", "The warm water of the Gulf Stream sustains the coral reefs of West Pacific Coast."], ans: 3 },
  { id: 76, q: "Which one of the following statements with regard to Jet stream, an upper level tropospheric wave, is not correct?", opts: ["It is narrow band of high-velocity wind.", "It follows the wave path near the tropopause at elevations of 12 KM or Above 12 KM.", "Jet streams are typically continuous over long distances.", "In summer, the polar front jet achieves its maximum force."], ans: 3 },
  { id: 77, q: "The molecular mass of sulphuric acid is 98.If 49 g of the acid is dissolved in water to make one litre of solution, what will be the strength of the acid?", opts: ["Two normal", "One normal", "0.5 normal", "Four normal"], ans: 1 },
  { id: 78, q: "Which one of the following statements is not correct?", opts: ["The cathode rays originate from cathode and proceed towards the anode in a cathode-ray discharge tube.", "The television picture tubes are nothing but cathode ray tubes.", "The cathode rays themselves are not visible.", "The characteristics of cathode rays depend upon the nature of the gas present in the cathode-ray tube."], ans: 3 },
  { id: 79, q: "The chemical properties of an element depend upon", opts: ["the number of isotopes of the element", "the mass number of the element", "the total number of neutrons in the element", "the number of electrons in the outermost shell of the element"], ans: 3 },
  { id: 80, q: "What is the maximum number of states of matter?", opts: ["Three", "Four", "Five", "Variable"], ans: 2 },
  { id: 81, q: "Which one of the following with regard to Aridisol, one of the soil orders, is not correct?", opts: ["Lack of water for plants during most part of the years", "High organic matter", "Large accumulation of carbonates at depth", "Absundance of deep wide cracks"], ans: 1 },
  { id: 82, q: "Which of the following statements with regard to cloudburst is/are correct? 1) It is defined as sudden localizedvery heavy downpour with cloud thunder and lightning. 2) It mostly occurs in the hilly areas. 3) It results into very high intensity of rainfall, i.e., 250 mm-300 mm in a couple of hours. 4) It occurs only during daytime.", opts: ["1, 2 and 3", "1, 3 and 4", "2 and 3 only", "2 only"], ans: 0 },
  { id: 83, q: "Tsunami waves are the undersea occurrence of earthquake exceeding 7.5 on Richter scale. Which one of the following statements regarding this is not correct?", opts: ["It often generates strong waves", "The pacific coasts are most vulnerable to Tsunami waves.", "Tsunami waves are also called high-energy tidal waves or seismic sea waves.", "Tsunami is a Latin word."], ans: 3 },
  { id: 84, q: "Tropical evergreen rain forest biome provides optimum environmental conditions for the growth of plants and animals. Which one among the following statements regarding this is not correct?", opts: ["It has heavy rainfall and high temperature throughout the year.", "This biome is also called mega-thermal biome.", "The evergreen rain forest biome extended between 10° N and 10° S latitudes.", "The maximum development of this biome has taken place in central and southern California, and north-western coastal lands of Africa."], ans: 3 },
  { id: 85, q: "Which one of the following statements with regard to the winter solstice is correct?", opts: ["The South Pole experiences 24 hours of darkness.", "It occurs on June 21.", "The North Pole experiences 24 hours of darkness.", "The Sun is at aphelion."], ans: 2 },
  { id: 86, q: "Which of the following statements with regard to the Mediterraneam agriculture is/are correct? 1) The Mediterranean agriculture is highly specialized commercial agriculture. 2) It is intensive subsistence agriculture dominated by wet paddy cultivation. 3) It is a primitive subsistence agriculture. 4) Viticulture is a speciality of the Mediterranean region.", opts: ["1 only", "2 and 3", "1 and 4 only", "1, 3 and 4"], ans: 2 },
  { id: 87, q: "Which one of the following statements with regard to the Indian Railways is not correct?", opts: ["The Indian rail networks have been developed throughout the Konkan coast.", "There is very low density of railway lines in the Himalayan region.", "The north Indian plain has a dense network of railway.", "At present, India has the largest railway network in the world."], ans: 3 },
  { id: 88, q: "Which one of the following is not a biosphere reserve of India?", opts: ["Agasthyamalai", "Nokrek", "Great Nicobar", "Great Himalayan"], ans: 3 },
  { id: 89, q: "With regard to 'Project Tiger', which one of the following statements is not correct?", opts: ["It was launched in India in the year 1973.", "The objective of the project is to preserve the habitats and tigers therein as natural heritage.", "The project emphasized to ensure viable population of tigers in India.", "There are no tiger reserves in north-eastern part of India."], ans: 3 },
  { id: 90, q: "The optical phenomenon that is primarily responsible for the observation of rainbow on a rainy day is", opts: ["diffraction", "interference", "dispersion", "reflection"], ans: 2 },
  { id: 91, q: "A photon of X-ray has energy of 1 keV. A photon of visible radiation has energy of 3 eV. In this context, which one of the following statements is not correct?", opts: ["The wavelength of X-ray photon is less than the wavelength of visible radiation photon.", "Both the photons have different energies.", "The speeds of both the photons in vacuum are different", "The frequency of X-ray photon is higher than the frequency of visible radiation photon."], ans: 2 },
  { id: 92, q: "A parallel-plate capacitor of capacitance C1 is made using two gold plates. Another parallel-plate capacitor of capacitance C2 is made using two aluminium plates with same plate separation, and all the four plates are of same area. If ρg and ρa are respectively the electrical resistivities of gold and aluminium, then which one of the following relations is correct?", opts: ["C1 > C2", "C2 > C1", "C1 ρa = C2 ρg", "C1 = C2"], ans: 3 },
  { id: 93, q: "A copper wire of radius r and length l has a resistance of R. A second copper wire with radius 2r and length l is taken and the two wires are joined in a parallel combination. The resultant resistance of the parallel combination of the two wires will be", opts: ["5 R", "5/4 R", "4/5 R", "R/5"], ans: 3 },
  { id: 94, q: "Consider the electromagnetic radiations having wavelengths 200 nm, 500 nm and 1000 nm. Which wavelength (s) of the following can make visual sensation to a human eye?", opts: ["200 nm and 500 nm", "500 nm and 1000 nm", "500 nm only", "200 nm and 1000 nm"], ans: 2 },
  { id: 95, q: "The plant growth regulators are small, simple molecules of diverse chemical composition. They are:", opts: ["carbohydrates, fats and proteins", "indole compounds, adenine derivatives, carotenoids and terpenes", "fatty acids, glucose and vitamins", "vitamin C, vitamin D and glucose"], ans: 1 },
  { id: 96, q: "The mammalian heart is myogenic and it is regulated by nerves. The heartbeat originates from", opts: ["sinoatrial node", "QRS wave", "T wave", "hepatic portal system"], ans: 0 },
  { id: 97, q: "Kwashiorkor disease in children is caused by", opts: ["sufficient carbohydrates but less fats in diet", "Deficient proteins in diet", "sufficient vitamins but deficient fats in diet", "sufficient fats but deficient vitamins in diet"], ans: 1 },
  { id: 98, q: "Which one of the following statements with regard to volcanoes is not correct?", opts: ["Stratovolcanoes produce lava flows that initially follow valleys but are highly resistant to erosion.", "The surrounding areas can remain highlands, lava ridges or mesas.", "Hawaiian shield volcanoes are eroded by steams that form deeply carved valleys with steeply sloping heads.", "The system of streams on a dissected volcano cone is not a radial drainage pattern."], ans: 3 },
  { id: 99, q: "Which one of the following is the correct sequence of occurrences of rivers from Chennai to Kolkata when travelled by road (shortest distance)?", opts: ["Krishna, Kaveri, Godavari, Mahanadi, Subarnarekha", "Krishna, Periyar, Godavari, Mahanadi, Subarnarekha", "Penneru, Krishna, Godavari, Mahanadi, Subarnarekha", "Penneru, Mahanadi, Subarnarekha, Godavari, Krishna"], ans: 2 },
  { id: 100, q: "The ratio of gross cropped area to the net sown area is called", opts: ["cropping intensity", "intensity of crop rotation", "crop productivity", "cropping diversity"], ans: 0 },
  { id: 101, q: "In which one of the following States is Loktak Lake situated?", opts: ["Sikkim", "Himachal Pradesh", "Manipur", "Meghalaya"], ans: 2 },
  { id: 102, q: "Which one of the following statements is correct? For the purpose of Census 2011", opts: ["a person aged seven and above who can both read and write with understanding in any language is treated as a literate", "a person aged eight and above who can both read and write with understanding in any language is treated as a literate", "a person aged nine and above who can both read and write with understanding in any language is treated as a literate", "a person aged ten and above who can both read and write with understanding in any language is treated as a literate."], ans: 0 },
  { id: 103, q: "What is the number of atoms in 46 g of sodium-23 ( N = Avogadro constant)?", opts: ["N/2", "N", "2 N", "23 N"], ans: 2 },
  { id: 104, q: "'Plum Pudding Model' for an atom was proposed by", opts: ["Antoine Lavoisier", "Robert Boyle", "Ernest Rutherford", "J. J. Thomson"], ans: 3 },
  { id: 105, q: "There are two elements-calcium (atomic number 20) and argon (atomic number 18). The mass number of both the elements is 40. They are therefore known as", opts: ["isotones", "isochores", "isobars", "isotopes"], ans: 2 },
  { id: 106, q: "Which one of the following is the most characteristic property of an element?", opts: ["Density", "Boiling point", "Mass number", "Atomic number"], ans: 3 },
  { id: 107, q: "The pH value of a sample of multiple-distilled water is", opts: ["zero", "14", "very near to zero", "very near to seven"], ans: 3 },
  { id: 108, q: "Which one of the following is a physical change?", opts: ["Burning of coal", "Burning of wood", "Heating of a platinum crucible", "Heating of potassium chlorate"], ans: 2 },
  { id: 109, q: "For which one of the following does the centre of mass lie outside the body?", opts: ["A fountain pen", "A cricket ball", "A ring", "A book"], ans: 2 },
  { id: 110, q: "A parallel-plate capacitor, with air in between the plates, has capacitance C. Now the space between the two plates of the capacitor is filled with a dielectric of dielectric constant 7. Then the value of the capacitance will become", opts: ["C", "C/7", "7C", "14C"], ans: 2 },
  { id: 111, q: "Which one of the following is not a semiconductor?", opts: ["Silicon", "Germanium", "Quartz", "Gallium arsenide"], ans: 2 },
  { id: 112, q: "Suppose voltage V is applied across a resistance R. The power dissipated in the resistance is P. Now the same voltage V is applied across a parallel combination of three equal resistors each of resistance R. Then the power dissipated in the second case will be", opts: ["P", "3P", "P/3", "2P/3"], ans: 1 },
  { id: 113, q: "When a piece of pure silicon is doped with aluminium, then", opts: ["the conductivity of the doped silicon piece will remain the same", "the doped silicon piece will become n-type", "the doped silicon piece will become p-type", "the resistivity of the doped silicon piece will increase"], ans: 2 },
  { id: 114, q: "Bleeding of gums, falling of teeth, fragile bones and delayed wound healing occur due to the deficiency of which one of the following vitamins?", opts: ["Vitamin C", "Vitamin K", "Vitamin D", "Vitamin B"], ans: 0 },
  { id: 115, q: "Syngamy results information of", opts: ["Haploid Zygote", "Diploid Zygote", "Non Motile Male Gametes", "Motile Male Gametes"], ans: 1 },
  { id: 116, q: "Most viruses that infect plants possess", opts: ["single-stranded DNA", "single-stranded RNA", "double-stranded DNA and RNA", "double-stranded RNA only"], ans: 1 },
  { id: 117, q: "In human body, the cell growth and differentiation are highly controlled and regulated, but in cancer cells", opts: ["there is breakdown of these regulatory mechanisms leading to formation of benign and malignant tumors", "controlled cell division and over-production of genetic material occur", "RNA is mutated and produced in less amount", "DNA is mutated and produced in less amount"], ans: 0 },
  { id: 118, q: "AIDS is caused by the Human Immunodeficiency Virus (HIV). The transmission of HIV infection generally occurs through", opts: ["eating contaminated food and water", "transfusion of contaminated blood and blood products", "inhaling polluted air", "shaking hand with infected person"], ans: 1 },
  { id: 119, q: "The process of copying genetic information from one strand of DNA into RNA is termed as", opts: ["Translation", "Transcription", "Replication", "Mutation"], ans: 1 },
  { id: 120, q: "Polynucleotide chain of DNA contains", opts: ["a nitrogenous base, deoxyribose sugar and phosphate group", "a nitrogenous base, ribose sugar and phosphate group", "deoxyribose sugar, ribose sugar and phosphate group", "a nitrogenous base and phosphate group only"], ans: 0 }
     ]
  },
  {
    id: 9, title: "Mock Test 9", topic: "Mix Questions",
    gradient: "from-pink-400 via-purple-500 to-indigo-600",
    questions: [
      { id: 1, q: "Which organization was started at the Haridwar Kumbh Mela in 1915?", opts: ["Sanatan Dharma Sabha", "Dev Samaj", "Brahmin Sabha", "Hindu Mahasabha"], ans: 3 },
  { id: 2, q: "Who took over the 'Eka Movement' started by the Congress in Awadh during 1921-1922?", opts: ["Bhagwan Ahir", "Madari Pasi", "Baba Ramchandra", "Shah Naeem Ata"], ans: 1 },
  { id: 3, q: "The tagline 'Invaluable Treasures of Incredible India' is associated with the logo for", opts: ["Archaeological Survey of India", "India Tourism Development Corporation", "Geological Survey of India", "Geographical Indications (GI) of India"], ans: 3 },
  { id: 4, q: "The Central Water Commission has recently entered into a collaborative agreement with which one of the following entities for flood forecasting?", opts: ["Skymet", "Google", "MetService", "AccuWeather"], ans: 1 },
  { id: 5, q: "Name the Indian cricketer who is not inducted to the ICC Cricket Hall of Fame (till July 2018).", opts: ["Rahul Dravid", "Sunil Gavaskar", "Sachin Tendulkar", "Anil Kumble"], ans: 2 },
  { id: 6, q: "Under the PRASAD Tourism Scheme, which one of the following has not been identified as a religious site for development?", opts: ["Ajmer (Rajasthan)", "Haridwar (Uttarkhand)", "Somnath (Gujarat)", "Velankanni (Tamil Nadu)"], ans: 1 },
  { id: 7, q: "SWAYAM is", opts: ["a network that aims to tap the talent pool of scientists and entrepreneurs towards global excellence", "a Massive Open Online Courses (MOOCs) initiative on a national platform", "an empowerment scheme for advancing the participation of girls in education", "a scheme that supports differently abled children to pursue technical education"], ans: 1 },
  { id: 8, q: "Which one of the following is correct about 'Aaykar Setu'?", opts: ["It is a mechanism for achieving excellence in public sector delivery related to GST.", "With the use of a mobile app, it facilitates online payment of taxes.", "It is a communication strategy designed to collect information and build a database of tax defaulters.", "It enables electronic filing and processing of import and export declarations."], ans: 1 },
  { id: 9, q: "According to the updated World Bank data for 2017, India is the sixth biggest economy of the world (in terms of GDP). Which one of the following is not ahead of India?", opts: ["Japan", "UK", "France", "Germany"], ans: 2 },
  { id: 10, q: "Ace athlete Neeraj Chopra is an accomplished player in", opts: ["Hammer throw", "Javelin throw", "Shot put throw", "Discus throw"], ans: 1 },
  { id: 11, q: "Which one of the following statements regarding the Human Rights Council is not correct?", opts: ["It is an inter-governmental body within the United Nations system made up of all members of the UN.", "It is responsible for the promotion and protection of all human rights around the globe.", "It replaced the former United Nations Commission on Human Rights.", "It is made up of 47 UN Member States which are elected by the UN General Assembly."], ans: 0 },
  { id: 12, q: "Which one of the following statements regarding the Universal Declaration of Human Rights is not correct?", opts: ["The UN General Assembly adopted the Human Rights Charter on 10th December, 1948.", "Some of the provisions of the Fundamental Rights enshrined in the Constitution of India are similar to the provisions of the Universal Declaration of Human Rights.", "The Right of Property is not a part of the Universal Declaration of Human Rights.", "India is a signatory to the Universal Declaration of Human Rights."], ans: 2 },
  { id: 13, q: "Which one of the following regarding the ordinance-making power of the Governor is not correct?", opts: ["It is not a discretionary power.", "The Governor may withdraw the ordinance anytime.", "The ordinance power can be exercised when the Legislature is not in session.", "The aid and advice of ministers is not required for declaring the ordinance."], ans: 3 },
  { id: 14, q: "Which one of the following is not considered a part of the Legislature of States?", opts: ["The Governor", "The Legislative Assembly", "The Legislative Council", "The Chief Minister"], ans: 3 },
  { id: 15, q: "Which one of the following is not among the duties of the Chief Minister?", opts: ["To communicate to the Governor of the State all decisionos of the Council of Ministers relating to the administration of the affairs of the State and proposals for legislation", "To furnish information relating to the administration of the State and proposals for legislation as the Governor may call for", "To communicate to the President all decisions of the Council of Ministers relating to the administration of the State in the monthly report", "To submit for the consideration of the Council of Ministers any matter on which a decision has been taken by a Minister but has not been considered by the Council, if the Governor so requires"], ans: 2 },
  { id: 16, q: "Which one of the following criteria is not required to be qualified for appointment as Judge of the Supreme Court?", opts: ["At least five years as a Judge of a High Court", "At least ten year as an Advocate of a High Court", "In the opinion of the President, a distinguished Jurist", "At least twenty years as a Sub-Judicial Magistrate"], ans: 3 },
  { id: 17, q: "Which one of the following is not under the powers and functions of the Election Commission of India?", opts: ["Superintendence, direction and control of the preparation of electoral rolls", "Conduct of elections to the Parliament and to the Legislature of each State", "Conduct of election to the office of the President and the Vice President", "Appointment of the Regional Commissioners to assist the Election Commission in the performance of the functions conferred on the Commission"], ans: 3 },
  { id: 18, q: "Which one of the following regarding the procedure and conduct of business in the Parliament is not correct?", opts: ["To discuss State matters", "To discuss issues of the use of police force in suppressing the Scheduled Caste and Scheduled Tribe Communities", "To discuss issues in dealing with violent disturbances in an undertaking under the control of the Union Government", "To discuss issues for putting down the demands of the industrial labour"], ans: 1 },
  { id: 19, q: "Which one of the following is not related to the powers of the Governor?", opts: ["Diplomatic and military powers", "Power to appoint Advocate General", "Summoning, proroguing and dissolving State Legislature", "Power to grant pardons, reprieves, respites or remission of punishments"], ans: 0 },
  { id: 20, q: "The audit reports of the Comptroller and Auditor General of India relating to the accounts of the Union shall be submitted to", opts: ["the President", "the Speaker of the Lok Sabha", "the Prime Minister", "the Vice President"], ans: 0 },
  { id: 21, q: "Who has the power the annulment or suspension of Acts and Resolutions of the Autonomous District and Regional Councils?", opts: ["The Governor", "The President", "The Chief Minister of the State", "The Prime Minister"], ans: 0 },
  { id: 22, q: "Who among the following shall cause the accounts of the Autonomous District and Regional Council Funds to be audited?", opts: ["The Comptroller and Auditor General of India", "The Chartered Accountant empanelled by the Government of India", "The State Government Auditors", "Any Chartered Accountant"], ans: 0 },
  { id: 23, q: "Which one of the following regarding the tenure of the elected members of the Autonomous District Council is correct?", opts: ["Five years from the date of election", "Five years from the date appointed for the first meeting of the Council after the election", "Six years from the date of administration of Oath", "Six years from the date of election"], ans: 1 },
  { id: 24, q: "The elected President of the All India Kisan Sabha, which met in Vijayawada (1944), was", opts: ["Sahajananda Saraswati", "Vinoba Bhave", "Achyut Rao Patwardhan", "Narendra Dev"], ans: 0 },
  { id: 25, q: "Which political party formally accepted the Cabinet Mission Plan on 6th June, 1946, which had rejected the demand for a sovereign Pakistan?", opts: ["The Hindu Mahasabha", "The Congress", "The Muslim League", "The Unionist Party"], ans: 2 },
  { id: 26, q: "Subhas Chandra Bose started the 'Azad Hiind Radio' in which one of the following countries?", opts: ["Japan", "Austria", "Germany", "Malaysia"], ans: 2 },
  { id: 27, q: "Tea growing of the Chinese tea plants in India in the 19th century was made possible by", opts: ["Joseph Banks", "James Cook", "Robert Fortune", "Robert Owen"], ans: 2 },
  { id: 28, q: "The Economic historian, who has used the data collected by Buchanan-Hamilton to support the thesis of deindustrialization in the 19th century India, is", opts: ["Tirthankar Roy", "Amiya Kumar Bagchi", "Sabyasachi Bhattacharya", "Irfan Habib"], ans: 1 },
  { id: 29, q: "The College of Fort William was established by which one of the following Governor-Generals?", opts: ["Warren Hastings", "Lord Cornwallis", "Richard Wellesley", "William Bentinck"], ans: 2 },
  { id: 30, q: "'Mission Satyanishtha', a programme on ethics in public governance, was launched recently by the", opts: ["Indian Railways", "Central Bureau of Investigation", "Supreme Court", "Enforcement Directorate"], ans: 0 },
  { id: 31, q: "Which one of the following is the official mascot of Tokyo 2020 Olympic Games?", opts: ["Soohorang", "Vinicius de Moraes", "The Hare, the Polar Bear and the Leopard", "Miraitowa"], ans: 3 },
  { id: 32, q: "Which one of the following manufacturers is engaged in upgradation of the Swedish 155-mm Bofors Howitzer under the project 'Dhanush'?", opts: ["Bharat Electronic Limited", "Ordnance Factory Board", "Bharat Dynamics Limited", "Mishra Dhatu Nigam"], ans: 1 },
  { id: 33, q: "What is India's first Indigenous Aircraft Carrier (IAC) called?", opts: ["Vikrant", "Virat", "Vaibhav", "Varaha"], ans: 0 },
  { id: 34, q: "The two defence industrial corridors announced by the Finance Minister in his 2018 Budget speech are coming up in which of the following States?", opts: ["Odisha and West Bengal", "Punjab and Haryana", "Gujarat and Maharashtra", "Uttar Pradesh and Tamil Nadu"], ans: 3 },
  { id: 35, q: "In which one of the following States was 'DEFEXPO 2018' held in April 2018?", opts: ["Goa", "Karnataka", "Tamil Nadu", "Andhra Pradesh"], ans: 2 },
  { id: 36, q: "Which one of the following Schedules to the Constitution of India provides for setting up of Autonomous District Councils?", opts: ["Third Schedule", "Fourth Schedule", "Fifth Schedule", "Sixth Schedule"], ans: 3 },
  { id: 37, q: "Provisions of which one of the following Articles of the Constitution of India apply to the State of Jammu and kashmir?", opts: ["Article 238", "Article 370", "Article 371", "Article 371G"], ans: 1 },
  { id: 38, q: "Which one of the following Articles of the Constitution of India deals with the special provision with respect to the State of Assam?", opts: ["Article 371A", "Article 371B", "Article 371C", "Article 371D"], ans: 1 },
  { id: 39, q: "Which of the following statements is/are correct regarding the duties of the Governor? 1) As the constitutional head of the State, the duties of the Governor do not become a subject of questions or discussion in the Parliament. 2) Where the Governor takes a decision independently of his Council of Ministers or where he acts as the Chief Executive of the State under President's rule, his actions are subject to scrutiny by the Parliament.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 1 },
  { id: 40, q: "According to the French traveller Tavernier, the majority of houses in Varanasi during the 17th century were made of", opts: ["brick and mud", "stone and thatch", "wood and stone", "brick and stone"], ans: 0 },
  { id: 41, q: "Who was the first Nawab Wazir of Awadh in the 18th century?", opts: ["Nawab Safdarjung", "Nawab Saadat Ali Khan", "Nawab Shuja-ud-Daula", "Nawab Saadat khan"], ans: 1 },
  { id: 42, q: "The aristocrat Muqarrab khan was a great favourite of which Mughal Emperor?", opts: ["Akbar", "Jahangir", "Farrukhsiyar", "Shah Alam"], ans: 1 },
  { id: 43, q: "The important source for Akbar's reign, Tarikh-i-Akbari was written by which one of the following Persian language scholars?", opts: ["Arif Qandahari", "Bayazid Bayat", "Abdul Qadir Badauni", "Nizamuddin Ahmad"], ans: 0 },
  { id: 44, q: "The class of Amar Nayakas in Vijayanagara is a reference to which of the following?", opts: ["Village Chieftains", "Senior Civil Servants", "Tributary Chiefs", "Military Commanders"], ans: 3 },
  { id: 45, q: "Who among the following European travellers never returned to Europe and settled down in India?", opts: ["Duarte Barbosa", "Manucci", "Tavernier", "Bernier"], ans: 1 },
  { id: 46, q: "Directions: The following four (4) items consist of two statements, Statement I and Statement II. Examine these two statements carefully and select the correct answer using the code given below. Statement I: Agriculture in India still accounts for a substantial share in total employment. Statement II: There has been no decline in volatility of agricultural growth in India.", opts: ["Both the statements are individually true and Statement II is the correct explanation of Statement I", "Both the statements are individually true but Statement II is not the correct explanation of Statement I", "Statement I is true but Statement II is false", "Statement I is false but Statement II is true"], ans: 2 },
  { id: 47, q: "Directions: The following four (4) items consist of two statements, Statement I and Statement II. Examine these two statements carefully and select the correct answer using the code given below. Statement I: Private investments in research have severely lagged public investments in India. Statement II: Universities play a relatively small role in the research activities of the country.", opts: ["Both the statements are individually true and Statement II is the correct explanation of Statement I", "Both the statements are individually true but Statement II is not the correct explanation of Statement I", "Statement I is true but Statement II is false", "Statement I is false but Statement II is true"], ans: 1 },
  { id: 48, q: "Directions: The following four (4) items consist of two statements, Statement I and Statement II. Examine these two statements carefully and select the correct answer using the code given below. Statement I: There has been a sharp decline in savings rate in Indian economy between 2007-2008 to 2015-2016. Statement II: There has been a fall in household and public savings.", opts: ["Both the statements are individually true and Statement II is the correct explanation of Statement I", "Both the statements are individually true but Statement II is not the correct explanation of Statement I", "Statement I is true but Statement II is false", "Statement I is false but Statement II is true"], ans: 0 },
  { id: 49, q: "Directions: The following four (4) items consist of two statements, Statement I and Statement II. Examine these two statements carefully and select the correct answer using the code given below. Statement I: The overall fiscal deficit of the States in India during 2017-2018 stayed above the FRBM threshold level of 3 percent for the third successive year. Statement II: Special Category States had run up a higher level of fiscal deficit in 2017-2018 compared to 2016-2017.", opts: ["Both the statements are individually true and Statement II is the correct explanation of Statement I", "Both the statements are individually true but Statement II is not the correct explanation of Statement I", "Statement I is true but Statement II is false", "Statement I is false but Statement II is true"], ans: 1 },
  { id: 50, q: "With regard to the cabinet decision in July 2018, the percentage increase in Minimum Support Price (MSP) is maximum in which one of the following crops?", opts: ["Jowar (Hybrid)", "Bajra", "Maize", "Soya bean"], ans: 0 },
  { id: 51, q: "Who among the following is the Convener of the 'Task Force' set up in November 2017 by the Government of India to review the Income-tax Act and draft a new direct tax law?", opts: ["Girish Ahuja", "Mukesh Patel", "Arbind Modi", "Mansi Kedia"], ans: 2 },
  { id: 52, q: "The acronym 'CAATSA' refers to a piece of legislation enacted by which one of the following countries?", opts: ["United Kingdom", "United States of America", "Russia", "India"], ans: 1 },
  { id: 53, q: "The policy on strategic partnerships in defence was approved by the Ministry of Defence in May 2017. Which of the following is not among the four segments identified by the Ministry for acquisition through the strategic partnership route?", opts: ["Artillery guns", "Fighter aircraft and helicopters", "Submarines", "Armoured fighting vehicles and main battle tanks"], ans: 0 },
  { id: 54, q: "As per the extant policy, Foreign Direct Investment is permitted in the defence sector under the automatic route up to which one of the following limits?", opts: ["26 percent", "74 percent", "51 percent", "49 percent"], ans: 3 },
  { id: 55, q: "'Tejas' is the name of which one of the following?", opts: ["Main battle tank", "Nuclear submarine", "Light combat aircraft", "Aircraft carrier"], ans: 2 },
  { id: 56, q: "Who is the Chairman of the Defence Plannig Committee set up in April 2018?", opts: ["The Prime Minister", "The National Security Advisor", "The Defence Minister", "The Chief of the Army Staff"], ans: 1 },
  { id: 57, q: "The 2+2 Bilateral Dialogue was held in September 2018 between", opts: ["External Affairs and Defence Ministers of India with their US counterparts", "Finance and Defence Ministers of India with their Russian counterparts", "Home and Defence Ministers of India and their counterparts in Pakistan", "External Affairs and Defence Ministers of India with their counterparts in Pakistan"], ans: 0 },
  { id: 58, q: "Which of the following statements relating to the historic Objectives Resolution, which was adopted by the Constituent Assembly, is/are correct? 1) The Objectives Resolution inspired the shaping of the Constitution through all its subsequent stages. 2) It was not just a resolution, but a declaration, a firm resolve and a pledge. 3) It provided the underlying philosophy of our Constitution.", opts: ["1 and 2 only", "1 only", "1, 2 and 3", "2 and 3 only"], ans: 2 },
  { id: 59, q: "Which of the following statements relating to the Indian Councils Act, 1861 is/are correct? 1) The Act introduced a grain of popular element by including non-official members in the Governor-General's Executive Council. 2) The members were nominated and their functions were confined exclusively to consideration of legislative proposals placed before it by the Governor-General. 3) The Governor-General did not have effective legislative power.", opts: ["1 and 2 only", "2 and 3 only", "1, 2 and 3", "1 only"], ans: 0 },
  { id: 60, q: "Which of the following statements relating to the Government of India Act, 1858 is/are correct? 1) The British Crown assumed sovereignty over India from the East India Company. 2) The British Parliament enacted the first statute for the governance of India under the direct rule of the British. 3) This Act was dominated by the principle of absolute imperial control without any popular participation in the administration of the country.", opts: ["1 and 2 only", "2 only", "1, 2 and 3", "1 and 3 only"], ans: 2 },
  { id: 61, q: "In the first century AD, Which among the following was not a major item of Indian exports to Rome?", opts: ["Pepper", "Spikenard", "Tortoiseshell", "Nutmeg"], ans: 2 },
  { id: 62, q: "The dialogue on Varna between king Avantiputta and Kachchana a disciple of Buddha appears in Which one of the following Buddhist texts?", opts: ["Majjhima Nikaya", "Samyutta Nikaya", "Anguttara Nikaya", "Ambattha Sutta"], ans: 0 },
  { id: 63, q: "According to the Manusmriti, women can acquire wealth through which of the following means?", opts: ["Purchase", "Investment", "Token of affection", "Inheritance"], ans: 2 },
  { id: 64, q: "According to the Tamil Sangam texts who among the following were the large landowners?", opts: ["Gahapatis", "Uzhavars", "Adimais", "Vellalars"], ans: 3 },
  { id: 65, q: "The story Gandatindu Jataka was written in which language?", opts: ["Sanskrit", "Telugu", "Tamil", "pali"], ans: 3 },
  { id: 66, q: "The Harappan site at Kot Diji is close to Which one of the following major sites of that civilization?", opts: ["Harappa", "Mohenjo-daro", "Lothal", "Kalibangan"], ans: 1 },
  { id: 67, q: "The natural rate of unemployment hypothesis was advocated by", opts: ["Milton Friedman", "A W Phillips", "J M Keynes", "R G Lipsey"], ans: 0 },
  { id: 68, q: "The Fourteenth Finance Commission assigned different weights to the following parameters for distribution of tax proceeds to the States: 1) Income distance 2) Population 3) Demographic changes 4) Area. Arrange the aforesaid parameters in descending order in terms of their weights.", opts: ["1-2-3-4", "1-2-4-3", "1-3-2-4", "4-3-2-1"], ans: 1 },
  { id: 69, q: "According to the World Bank's Doing Business Report, 2018 India's ranking has improved in 2018 as compared to 2017 in which of the following areas? 1) Paying taxes 2) Resolving insolvency 3) Starting a business 4) Getting electricity", opts: ["1 only", "1 and 2 only", "1, 2 and 3", "2, 3 and 4"], ans: 3 },
  { id: 70, q: "According to the latest Reserve Bank of India study on State finances capital spending is maximum on", opts: ["rural development", "water supply and sanitation", "urban development", "education"], ans: 3 },
  { id: 71, q: "Which one among the following passes links Lhasa with Ladakh?", opts: ["Lanak La", "Burzil", "Babusar", "Khyber"], ans: 0 },
  { id: 72, q: "Which one among the following Union Territories of India shares the shortest length of National Highways?", opts: ["Chandigarh", "Delhi", "Daman and Diu", "Dadra and Nagar Haveli"], ans: 0 },
  { id: 73, q: "Match List - I with List - II (Major Dam and State) A. Cheruthoni Dam - 1. Madhya Pradesh B. Indira Sagar Dam - 2. Tamil Nadu C. Krishnarajasagar Dam - 3. Karnataka D. Mettur Dam - 4. Kerala", opts: ["A-2 B-1 C-3 D-4", "A-2 B-3 C-1 D-4", "A-4 B-3 C-1 D-2", "A-4 B-1 C-3 D-2"], ans: 3 },
  { id: 74, q: "Which one among the following is not a tributary of river Luni?", opts: ["Khari", "Sukri", "Jawai", "Banas"], ans: 3 },
  { id: 75, q: "The headquarters of Metro Railway Zone is located in", opts: ["New Delhi", "Mumbai", "Kolkata", "Chennai"], ans: 2 },
  { id: 76, q: "Khasi language is included in", opts: ["Munda Branch of Austro-Asiatic sub-family", "Mon- Khmer branch of Austro- Asiatic sub-family", "North Assam branch of Sino-Tibetan family", "Assam - Myanmari branch of Sino-Tibetan family"], ans: 1 },
  { id: 77, q: "Which one of the following is a west-flowing river?", opts: ["Mahanadi", "Godavari", "Krishna", "Narmada"], ans: 3 },
  { id: 78, q: "Which one of the following was not a part of the strategies followed by the Government of India to increase food gain production in India immediately after Independence?", opts: ["Intensification of cropping over already cultivated land", "Increasing cultivable area by bringing cultivable and fallow land under plough", "Using high-yielding varieties (HYV) seeds", "Switching over from cash crops to food crops"], ans: 2 },
  { id: 79, q: "Which of the following statements with regard to the land-use situation in India is/are correct? 1) There has been a tremendous decline in area under forest in recent years. 2) The rate of increase in land use in recent years is the highest in case of area under non-agricultural use. 3) Land use such as barren and wasteland, area under pastures and tree crops have experienced decline in recent years.", opts: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"], ans: 2 },
  { id: 80, q: "Match List - I with List - II (Classification of Town and Example) A. Industrial Town - 1. Vishakhapatnam B. Transport Town - 2. Bhilai C. Mining Town - 3. Singrauli D. Garrison Cantonment Town - 4. Ambala", opts: ["A-2 B-1 C-3 D-4", "A-2 B-3 C-1 D-4", "A-4 B-3 C-1 D-2", "A-4 B-1 C-3 D-2"], ans: 0 },
  { id: 81, q: "The Eight Degree Channel separates Which of the following?", opts: ["India from Sri Lanka", "Lakshadweep from Maldives", "Andaman from Nicobar Islands", "Indira Point from Indonesia"], ans: 1 },
  { id: 82, q: "South Arcot and Ramanathapuram receive over 50 percent of their annual rainfall from Which one of the following?", opts: ["South-west monsoon", "North-east monsoon", "Bay of Bengal branch of summer monsoon", "Western disturbances"], ans: 1 },
  { id: 83, q: "Which one of the following places does not fall on leeward slope?", opts: ["Pune", "Bengaluru", "Leh", "Mangaluru"], ans: 3 },
  { id: 84, q: "Which one of the following is the correct ascending sequence of States with regard to percentage of urban population (2011)?", opts: ["Tamil Nadu- Mizoram- Goa- Maharashtra", "Goa- Mizoram- Maharashtra- Kerala", "Maharashtra- Kerala- Mizoram- Goa", "Mizoram- Goa- Maharashtra-Kerala"], ans: 2 },
  { id: 85, q: "Which one of the following statements explains higher mutation rate and faster evolution found in RNA virus?", opts: ["RNA is relatively unstable compared to DNA", "Virus can multiply only within the living cell of a host.", "Metabolic processes are absent in virus.", "Virus can remain latent for a long period."], ans: 0 },
  { id: 86, q: "Which one of the following is the special type of milk produced by a lactating mother, essential for the development of immune response of newborn baby in human?", opts: ["Breast milk produced after a month of childbirth", "Transitional milk", "Colostrum", "Mineralized milk"], ans: 2 },
  { id: 87, q: "Which of the following roles is /are played by epididymis vas deferens, seminal vesicles and prostate in male reproductive system of human?", opts: ["Spermatogenesis and maturation of sperms", "Maturation and motility of sperms", "Spermatogenesis and motility of sperms", "Motility of sperms only"], ans: 1 },
  { id: 88, q: "Which one of the following features is an indication for modification of stem of a plant?", opts: ["Presence of 'eye' on potato", "'Scale' found in onion", "'Tendril' found in pea", "Hair present in carrot"], ans: 0 },
  { id: 89, q: "In which of the following, heat loss is primarily not due to convection?", opts: ["Boiling water", "Land and sea breeze", "Circulation of air around blast furnace", "Heating of glass surface of a bulb due to current in filament"], ans: 3 },
  { id: 90, q: "Which one of the following can extinguish fire more quickly?", opts: ["Cold water", "Boiling water", "Hot water", "Ice"], ans: 1 },
  { id: 91, q: "A circuit has a fuse having a rating of 5 A, What is the maximum number of 100 W-220 V bulbs that can be safely connected in parallel in the circuit?", opts: ["20", "15", "11", "10"], ans: 2 },
  { id: 92, q: "The direction of magnetic field at any location on the earth's surface is commonly specified in terms of", opts: ["field declination", "field inclination", "both field declination and field inclination", "horizontal component of the field"], ans: 2 },
  { id: 93, q: "When a convex lens produces a real image of an object, the minimum distance between the object and image is equal to", opts: ["the focal length of the convex lens", "twice the focal length of the convex lens", "four times the focal length of the covex lens", "one half of the focal length of the convex lens"], ans: 2 },
  { id: 94, q: "In Which one of the following reactions, the maximum quantity of H2 gas is produced by the decomposition of 1 g of the compound by H2O/O2", opts: ["CH4 + H2O -> CO + 3H2", "CO + H2O -> CO2 + H2", "CH4 + 1/2 O2 -> CO + 2H2", "C12H26 + 6O2 -> 12CO + 12H2"], ans: 0 },
  { id: 95, q: "Which one of the following is not true for the form of carbon known as a diamond?", opts: ["It is harder than graphite.", "It contains the same percentage of carbon as graphite.", "It is a better electric conductor than graphite.", "It has different carbon to carbon distance in all directions."], ans: 2 },
  { id: 96, q: "Which one of the following nitrogen oxides has the highest oxidation state of nitrogen?", opts: ["NO", "NO2", "N2O", "N2O5"], ans: 3 },
  { id: 97, q: "The equivalent weight of Ba(OH)2 is given, atomic weight of Ba is 137.3", opts: ["85.7", "137.3", "154.3", "171.3"], ans: 0 },
  { id: 98, q: "Which one of the following States has more than two major ports?", opts: ["Maharashtra", "West Bengal", "Odisha", "Tamil Nadu"], ans: 3 },
  { id: 99, q: "As per Census 2011, the concentration of Scheduled caste population (going by percentage of Scheduled Caste population to total population of the state) is the highest in the state of", opts: ["Uttar Pradesh", "Himachal Pradesh", "Punjab", "West Bengal"], ans: 2 },
  { id: 100, q: "Which one of the following statements with regard to growth of coral reefs is not correct?", opts: ["Coral can grow abundantly in fresh-water.", "It requires warm water between 23C-25C.", "It requires shallow saltwater, not deeper than 50 metres.", "It requires plenty of sunlight to aid photosynthesis."], ans: 0 },
  { id: 101, q: "The rate of population growth during 2001-2011 decade declined over the previous decade (1991-2001) in all of the following States, except", opts: ["Tamil Nadu", "Kerala", "Goa", "Andhra Pradesh"], ans: 0 },
  { id: 102, q: "Which one of the following is the correct ascending sequence of States in terms of their population density as per Census 2011?", opts: ["Arunachal Pradesh-Sikkim-Mizoram-Himachal Pradesh", "Arunachal Pradesh- Mizoram-Sikkim-Himachal Pradesh", "Mizoram-Arunachal Pradesh-Himachal Pradesh-Sikkim", "Arunachal Pradesh- Himachal Pradesh-Sikkim-Mizoram"], ans: 1 },
  { id: 103, q: "What is the visible portion of the electromagnetic spectrum called?", opts: ["Infrared", "Radiowave", "Microwave", "Light"], ans: 3 },
  { id: 104, q: "Which one of the following agents does not contribute to propagation of plants through seed dispersal?", opts: ["Wind", "Fungus", "Animal", "Water"], ans: 1 },
  { id: 105, q: "If the xylem of a plant is mechanically blocked, which of the following functions of the plant will be affected?", opts: ["Transport of water only", "Transport of water and solutes", "Transport of solutes only", "Transport of gases"], ans: 1 },
  { id: 106, q: "In Which one of the following physiological processes, excess water escapes in the form of droplets from a plant?", opts: ["Transpiration", "Guttation", "Secretion", "Excretion"], ans: 1 },
  { id: 107, q: "Which one of the following denote a 'true fruit?", opts: ["When only the thalamus of the flower grows and develops into a fruit", "When only the receptacle of the flower develops into a fruit", "When fruit originates only from the calyx of a flower", "When only the ovary of the flower grows into a fruit"], ans: 3 },
  { id: 108, q: "Which of the following is not a primary function of a green leaf?", opts: ["Manufacture of food", "Interchange of gases", "Evaporation of water", "Conduction of food and water"], ans: 3 },
  { id: 109, q: "Which of the following is /are the main absorbing organ/organs of plants?", opts: ["Root only", "Leaf only", "Root and leaf", "Root, leaf and bark"], ans: 0 },
  { id: 110, q: "Which one of the following does not convert electrical energy into light energy?", opts: ["A candle", "A light-emitting diode", "A laser", "A television set"], ans: 0 },
  { id: 111, q: "Two persons are holding a rope of negligible mass horizontally. A 20 kg mass is attached to the rope at the midpoint; as a result the rope deviates from the horizontal direction. The tension required to completely straighten the rope is (g=10 m/s2)", opts: ["200 N", "20 N", "10 N", "infinitely large"], ans: 3 },
  { id: 112, q: "The position vector of a particle is r=2t^2 x + 3t y + 4 z Then the instantaneous velocity and acceleration respectively lie", opts: ["on xy-plane and along z-direction", "on yz-plane and along x-direction", "on yz-plane and along y-direction", "on xy-plane and along x-direction"], ans: 3 },
  { id: 113, q: "If two miscible liquids of same volume but different densities P1 and P2 are mixed, then the density of the mixture is given by", opts: ["(P1+P2)/2", "2P1P2/(P1+P2)", "2P1P2/(P1-P2)", "P1P2/(P1+P2)"], ans: 0 },
  { id: 114, q: "A particle moves with uniform acceleration along a straight line from rest. The percentage increase in displacement during sixth second compared to that in fifth second is about", opts: ["11%", "22%", "33%", "44%"], ans: 1 },
  { id: 115, q: "Which of the following is the general formula for saturated hydrocarbons?", opts: ["CnH2n+2", "CnH2n-2", "CnH2n+1", "CnH2n-1"], ans: 0 },
  { id: 116, q: "The compound C7H7NO2 has", opts: ["17 atoms in a molecule of the compound", "equal molecules of C and H by mass", "twice the mass of oxygen atoms compared to nitrogen atoms", "twice the mass of nitrogen atoms compared to hydrogen atoms"], ans: 3 },
  { id: 117, q: "Which of the following characteristics is common to hydrogen, nitrogen, oxygen and carbon dioxide?", opts: ["They are all diatomic", "They are all gases at room temperature.", "They are all coloured.", "They all have same reactivity."], ans: 1 },
  { id: 118, q: "Reaction between which of the following two reactants will produce hydrogen gas?", opts: ["Magnesium and hydrochloric acid", "Copper and dilute nitric acid", "Calcium carbonate and hydrochloric acid", "Zinc and nitric acid"], ans: 0 },
  { id: 119, q: "How many moles of CO can be obtained by reacting 2.0 mole of CH4 with 2.0 mole of O2 according to the equation given below? CH4 + 1/2O2 -> CO + 2H2", opts: ["2.0", "0.5", "2.5", "4.0"], ans: 0 },
  { id: 120, q: "Two reactants in a flask at room temperature are producing bubbles of a gas that turn limewater milky. The reactants could be", opts: ["zinc and hydrochloric acid", "magnesium carbonate and hydrochloric acid", "methane and oxygen", "copper and dilute hydrochloric acid"], ans: 1 }
    ]
  },
  {
    id: 10, title: "Mock Test 10", topic: "Mix Questions",
    gradient: "from-sky-400 via-blue-500 to-indigo-600",
    questions: [
  { id: 1, q: "Which state has the largest monazite reserves with high thorium content?", opts: ["Odisha", "Kerala", "Andhra Pradesh", "Maharashtra"], ans: 2 },
  { id: 2, q: "Which of the following Delhi Sultan was called 'Prince of Moneyers'?", opts: ["Alauddin Khalji", "Firoz Shah Tughlaq", "Muhammad Bin Tughlaq", "Khizr Khan"], ans: 2 },
  { id: 3, q: "With reference to the Satavahana Rulers which of the following statement/s is/are true? 1). The Satavahana kings were the nurtures of Prakrit language. 2). Public aspect of the arts got more encouragement during the Satavahana period.", opts: ["Only 1", "Both 1 and 2", "Only 2", "Neither 1 nor 2"], ans: 1 },
  { id: 4, q: "Al-Beruni lived at the time of which among the following?", opts: ["Muhammad Ghazni", "Alauddin Khilji", "Ferozshah Tughlaq", "Muhammad Ghori"], ans: 0 },
  { id: 5, q: "Annie Besant became the first-ever woman President of the INC in which year?", opts: ["1916", "1917", "1918", "1919"], ans: 1 },
  { id: 6, q: "Which one of the following provisions was not made in the Charter Act, 1833-", opts: ["The trading activities of the company were to be abolished", "The designation of the supreme authority was to be changed as the Governor-General of India-in-council.", "All law-making powers to be conferred on Governor-General-in-Council.", "An Indian was to be appointed as a law member of the Council"], ans: 3 },
  { id: 7, q: "Which among the given Wars/Battles with the leaders who fought that particular Battles is/are correctly matched: 1. Second Battle of Panipat - Bairam Khan and Hemu 2. Battle of Khanwa - Sher Shah and Rajputs 3. Battle of Sammel - Babar and Rana Sanga", opts: ["1 only", "2 only", "3 only", "1 and 3 only"], ans: 0 },
  { id: 8, q: "Which of the following is incorrect about the Wood's Despatch -", opts: ["At the primary education, vernacular languages were to be promoted.", "It recommended English to be the medium of instruction in higher studies.", "The Wood's despatch is considered to be the Magna Carta of English Education in India.", "It didn't encourage women education in India."], ans: 3 },
  { id: 9, q: "'Ringelmann scale' is used to measure density of", opts: ["Smoke", "Polluted water", "Fog", "Noise"], ans: 0 },
  { id: 10, q: "Who among the following known as 'Deshpran'?", opts: ["Birendranath Sasmal", "Matangini Hazra", "Senapati Bapat", "Kanaiyalal Maneklal Munshi"], ans: 0 },
  { id: 11, q: "Rearrange the following princely states in order of their annexation during doctrine of lapse. 1) Satara 2) Nagpur 3) Jaitpur 4) Tore", opts: ["1-2-3-4", "1-3-2-4", "3-2-4-1", "4-3-2-1"], ans: 1 },
  { id: 12, q: "Which among the following rulers of Delhi Sultanate was the first one to introduce the Iqta System?", opts: ["Balban", "Aibak", "Mohammad Ghauri", "Alauddin Khilji"], ans: 2 },
  { id: 13, q: "Consider the following: 1) Nyaya 2) Mimamsa 3) Vedanta. Which of the given above is/are belongs to Astika philosophical traditions?", opts: ["1 only", "2 and 3", "1 and 3", "1, 2 and 3"], ans: 3 },
  { id: 14, q: "Consider the following statements regarding Mathura School of Art: 1). The stone used in the Mathura school of arts was Grey sandstone. 2). The sculptures in the Mathura school were of Buddha and Bodhisattvas.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 1 },
  { id: 15, q: "Which of the following statements is/are correct regarding Benaras session (1905) of Congress? 1) Moderates wanted to extend the Boycott and Swadeshi Movement to regions outside Bengal. 2) The Extremists favored constitutional methods to protest against the partition of Bengal.", opts: ["1 only", "2 only", "Neither 1 nor 2", "Both 1 and 2"], ans: 2 },
  { id: 16, q: "The concept of 'carbon credit' originated from", opts: ["Earth Summit, Rio-de-Janeiro", "Kyoto protocol", "Montreal Protocol", "G-8 Summit, Heiligendam"], ans: 1 },
  { id: 17, q: "Who among the following was moderate leaders? 1). R.C. Dutt 2). Lala Lajpat Rai 3). Bal Gangadhar Tilak", opts: ["1 only", "2 only", "3 only", "None of the above"], ans: 0 },
  { id: 18, q: "Identify the Ocean current from the given statements. 1. It is a cold, wide current which flows northwards along the west coast of southern Africa. 2. It is a branch of the West Wind Drift of the Southern Hemisphere.", opts: ["Benguela current", "Agulhas current", "Humboldt current", "Kuroshio current"], ans: 0 },
  { id: 19, q: "Consider the following statements. 1). Great Indian Bustard is categorised as 'Critically endangered' species by IUCN. 2). It has been identified as one of the species for the recovery programme under the Integrated Development of Wildlife Habitats. 3). Kutch Bustard sanctuary is also known as Lala-Parjan sanctuary. Which of the above statements is/are correct?", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2, 3"], ans: 3 },
  { id: 20, q: "Every country calculates its own Standard meridian as the angular distance from that of the Greenwich meridian. If it is 12 noon at GMT then what is the time on Indian Standard Time?", opts: ["6:00 A.M", "5:30 A.M", "5:00 P.M", "5:30 P.M"], ans: 3 },
  { id: 21, q: "Consider the following statements. 1) Central Government plan 'Visionary Perspective Plan 2020-2030, is related to the conservation of avian diversity and habitats. 2) In this plan, the central government has protected the species found naturally found in India only. 3) In this plan a comprehensive strategy for conservation of bird habitats in select 'important bird and biodiversity areas' outside the protected area. Which of the above statements are correct?", opts: ["1 and 2", "2 and 3", "1 and 3", "1, 2 and 3"], ans: 2 },
  { id: 22, q: "Some changes were brought in the Indian army after the revolt of 1857. Which among the following is not one of those changes?", opts: ["Organisation of Indian army on the divide and rule policy.", "Fixation of proportion of Europeans to Indians as one to three in Bengal army.", "Using the Indian branch of army as army of occupation.", "Strict European monopoly over artillery, tanks and armed corps."], ans: 1 },
  { id: 23, q: "Consider the following statements regarding indoor air pollution. 1) According to the The Air (Prevention and Control of Pollution) Act, 1981, the level of indoor pollutants are 10 times higher than outdoor levels. 2) Pradhan Mantri Ujjwala Yojana and Unnat Chulha Abhiyan were launched by the central government to save the people from indoor air pollution. Which of the above statements is/are correct?", opts: ["Only 1", "Only 2", "1 and 2 both", "Neither 1 nor 2"], ans: 1 },
  { id: 24, q: "Consider the following statements regarding the Organic Farming. 1). Methane emissions emitted in Organic Farming are higher than those in conventional production system. 2). Biological pest control, mixed cropping and the fostering of insect predators are encouraged in the organic farming. Which of the statements given above is/are correct?", opts: ["1 only", "2 only", "Both 1 & 2", "Neither 1 nor 2"], ans: 1 },
  { id: 25, q: "Consider the following pairs regarding the uprising and their leaders: 1) Santhal uprising: Sido and Kahnu 2) Ahom revolt: Gomdhar Konwar 3) Khasi uprising: Tirath Singh. Which of the above pairs is/are correctly matched?", opts: ["All are correctly paired", "1 and 2 only", "1 only", "2 and 3 only"], ans: 0 },
  { id: 26, q: "Match List I with List II and select the correct answer: List-I (Ocean current) a) Guinea current b) Oyashio current c) Canaries current d) Kuroshio current.", opts: ["a-4 b-3 c-1 d-2", "a-2 b-3 c-1 d-4", "a-2 b-1 c-3 d-4", "a-4 b-1 c-3 d-2"], ans: 1 },
  { id: 27, q: "Which of the following statement is not true about the French Revolution?", opts: ["France had seized vast areas of islands in North America in the 18th century.", "Louis XVI was the king of France when the revolution took place", "Putting huge armies and fighting wars brought the state into bankruptcy", "Marie Antoinette, the wife of Louis XVI, was worried about 'State Bankruptcy' and she started to reduce extravagant of the State."], ans: 3 },
  { id: 28, q: "Which of the following statements is/are correct regarding Mughal empire? 1) They referred to themselves as Timurids, as descendants of the Turkish ruler Timur on the maternal side. 2) Babur declared the war against Rana Sanga to be a jihad and adopted the title of Ghazi after the victory.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 1 },
  { id: 29, q: "Consider the following statements about the Anglo-Mysore war: 1) First Anglo Mysore war ended with the Treaty of Madras. 2) In the Second Anglo Mysore war, Haider Ali was helped by the Portuguese. 3) Cornwallis led the British army during the Third Anglo Mysore war. 4) After defeat of Tipu Sultan, the Mysore state was ruled directly by the British.", opts: ["1 and 3 Only", "2 and 3 Only", "1, 2, and 4 Only", "1, 2, 3, and 4"], ans: 0 },
  { id: 30, q: "Which of the following is the Sl unit of magnetic flux?", opts: ["Weber", "Tesla", "Newton-Meter", "Newton-second"], ans: 0 },
  { id: 31, q: "Which of the following is not a Vector Quantity?", opts: ["Force", "Velocity", "Displacement", "Volume"], ans: 3 },
  { id: 32, q: "What is the total charge of an electric dipole?", opts: ["-10", "+1", "10", "0"], ans: 3 },
  { id: 33, q: "What does LED stand for?", opts: ["Light Emitting Decoder", "Light Emitting Diode", "Light Energy Device", "Light Efficient Device"], ans: 1 },
  { id: 34, q: "Ultrasonic sounds are the sounds which have frequencies", opts: ["Higher than 40 kHz", "Higher than 20 kHz", "Higher than 50 kHz", "Higher than 30 kHz"], ans: 1 },
  { id: 35, q: "In which medium does sound travel faster?", opts: ["Gas", "Vacuum", "Solid", "Liquid"], ans: 2 },
  { id: 36, q: "Which of the following is the basic Sl unit of thermodynamic temperature?", opts: ["Kelvin", "Mole", "Metre", "Candela"], ans: 0 },
  { id: 37, q: "What are the factors that affect the centripetal force?", opts: ["The mass of the object increases.", "The speed of the object increases.", "The radius of the circle in which it is travelling decreases.", "All of the above"], ans: 3 },
  { id: 38, q: "If the speed of an object moving along a straight line keeps changing, its motion is said to be", opts: ["Uniform", "Periodic", "Circular", "Non-uniform"], ans: 3 },
  { id: 39, q: "Penetrating power of which of following particles is minimum?", opts: ["Alpha particle", "Beta particle", "Gamma particle", "Neutron Radiation"], ans: 0 },
  { id: 40, q: "Galvanization is the process of applying a protective coating to steel or iron.", opts: ["Aluminium", "zinc", "Bronze", "None of the above"], ans: 1 },
  { id: 41, q: "Which of the following is the good way to prevent metal corrosion?", opts: ["Painting", "Anodizing", "Plating", "All of the above"], ans: 3 },
  { id: 42, q: "Which amongst the following is not a Cation?", opts: ["Aluminium ion", "Copper ion", "Sulphate ion", "Zinc ion"], ans: 2 },
  { id: 43, q: "Oxide of which of the following will turn red litmus blue?", opts: ["Magnesium", "Phosphorus", "Sulphur", "Carbon"], ans: 0 },
  { id: 44, q: "Which among the following is the correct expression for the ideal gas equation?", opts: ["pV=nRT", "V=1/P", "pT=nVR", "pR=nVT"], ans: 0 },
  { id: 45, q: "The metal used to recover copper from a solution of copper sulphate is", opts: ["Sodium", "Silver", "Mercury", "Iron"], ans: 3 },
  { id: 46, q: "What happens when sulphur dioxide is reacted with water?", opts: ["Sulphur trioxide is formed", "Sulphur is formed", "Sulphurous acid is formed", "None of these"], ans: 2 },
  { id: 47, q: "Which of the following is a synthetic polymer?", opts: ["Cellulose", "Starch", "Teflon", "Cellulose acetate"], ans: 2 },
  { id: 48, q: "Which method is used for the purification of Camphor?", opts: ["Sublimation", "Evaporation", "Distillation", "None of these"], ans: 0 },
  { id: 49, q: "A balloon filled with helium rises in the air because", opts: ["air exerts an upward force on the balloon", "the balloon is weightless", "helium is less dense than air", "helium pushes down on the air below the balloon"], ans: 2 },
  { id: 50, q: "The male sex accessory ducts include vasa efferentia, epididymis, vas deferens and", opts: ["Cervix", "Rete Testis", "Glands", "Seminiferous"], ans: 1 },
  { id: 51, q: "Which of the following organelle is known as Store house of the cell?", opts: ["Mitochondria", "Golgi apparatus", "Endoplasmic Reticulum", "Vacuoles"], ans: 3 },
  { id: 52, q: "Thyroid Stimulating hormone is secreted by which gland?", opts: ["Pituitary", "Pancreas", "Thyroid", "None of above"], ans: 0 },
  { id: 53, q: "The width of the stem mainly increases due to which tissue?", opts: ["Apical meristem", "Lateral meristem", "Xylem", "Phloem"], ans: 1 },
  { id: 54, q: "Parenchyma is known as aerenchyma when it has _____ in it.", opts: ["Chlorophyll", "Air Spaces", "Chloroplast", "Leucoplast"], ans: 1 },
  { id: 55, q: "Pteridophytes are classified in which types of plants?", opts: ["Vascular plants", "Non Vascular plants", "Flowering plants", "Both A & C"], ans: 0 },
  { id: 56, q: "Pneumonia is a bacterial disease caused by the type of bacteria called", opts: ["Bacilli", "Cocci", "Sprilli", "Vibrio"], ans: 0 },
  { id: 57, q: "Which of the following does not hold true for Animal belonging to Phylum Chordate?", opts: ["Notochord present", "Pharynx perforated by gill slits.", "Heart is dorsal (if present)", "A post-anal part (tail) is present"], ans: 2 },
  { id: 58, q: "Which amongst the following does lipase break down:", opts: ["Carbohydrates", "Fats", "Amino Acids", "All of these"], ans: 1 },
  { id: 59, q: "Without the presence of which of these, pepsin enzyme is inactive in the stomach?", opts: ["Acetic Acid", "Hydrochloric Acid", "Sulphuric Acid", "None of these"], ans: 1 },
  { id: 60, q: "Consider the following statements: 1) The 91st Amendment of the Indian Constitution limits the size of the Council of Ministers at 10% of the total membership of the Lok Sabha. 2) The 91st Amendment Act came in the year 2003.", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 1 },
  { id: 61, q: "Which one of the following statements about the composition of the Parliament is not correct?", opts: ["Representatives of the states in Rajya Sabha are elected directly by the people.", "Representatives from Union Territories in Lok Sabha are chosen by direct elections.", "Rajya Sabha has 12 nominated members.", "Lok Sabha has seats reserved for SCs and STS."], ans: 0 },
  { id: 62, q: "Which of the following statement is incorrect about the Appropriation bill?", opts: ["It is also known as the supply bill and spending bill.", "The expenditure of government funds is authorized by it.", "It is placed before the Lok Sabha only.", "Both B and C"], ans: 2 },
  { id: 63, q: "Which among the following is/are the powers of the Rajya Sabha Chairman? 1) Maintenance of Order in the House. 2) Powers relating to Bills passed in Lok Sabha. 3) Role in the deliberations of the House.", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], ans: 2 },
  { id: 64, q: "With reference to features of \"Democracy\", consider the following statements: 1) Only leaders elected by people should rule the country. 2) People have the freedom to express views, freedom to organise and freedom to protest.", opts: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"], ans: 2 },
  { id: 65, q: "Which among the following statements is correct?", opts: ["An Administrative Tribunal is bound by the rules of evidence & procedure.", "The Administrative Tribunals are completely in the hands of the Executive with respect to tenure and terms & conditions of services.", "An Administrative Tribunal can decide on the vires of legislation.", "All of the above"], ans: 1 },
  { id: 66, q: "The executive power relating to concurrent subjects remain with", opts: ["The States", "The Centre", "The Constitution", "The President"], ans: 0 },
  { id: 67, q: "Consider the following given statements regarding the President's Rule: 1) A No-Confidence Vote in the legislative Assembly, which leads to a loss of majority is one of the reasons for President's rule imposition. 2) The 42nd Amendment to the Constitution in 1978 brought in some constraints on the imposition of the President's Rule beyond a period of one year.", opts: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 and 2"], ans: 0 },
  { id: 68, q: "Which among the following subjects and the corresponding list is/are correctly matched? 1) Trade Unions - Union List 2) Forest - Concurrent List 3) Betting & Gambling - State List", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "All of the above"], ans: 1 },
  { id: 69, q: "Under the provisions of which Article, a joint sitting of the Lok Sabha and the Rajya Sabha can be called by the President?", opts: ["93", "105", "108", "116"], ans: 2 },
  { id: 70, q: "Assertion (A): India has a Parliamentary form of Government. Reason (R): The Council of Ministers headed by the Prime Minister is the Head of the State.", opts: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not a correct explanation of A", "A is true but R is false.", "A is false but R is true"], ans: 2 },
  { id: 71, q: "Which among the given tribes is/are correctly matched with respect to the state/UTs in India it belongs to? 1) Dongria Khond tribe - Kerala 2) Kadar tribe - Andaman & Nicobar 3) Jarawa tribe - Odisha", opts: ["1 only", "2 only", "3 only", "None of the above"], ans: 3 },
  { id: 72, q: "Who among the following appoints the Chairman of the Estimate Committee?", opts: ["President of India", "Chairman of Rajya Sabha", "Chief Justice of India", "Speaker of Lok Sabha"], ans: 3 },
  { id: 73, q: "Which of the following Constitutional Amendment ended the provision of representation of the Anglo-Indian community in Lok Sabha and in the Legislative Assemblies of the States by nomination?", opts: ["100th Constitutional Amendment Act", "86th Constitutional Amendment Act", "95th Constitutional Amendment Act", "104th Constitutional Amendment Act"], ans: 3 },
  { id: 74, q: "Where are the Bermuda Islands located?", opts: ["Caribbean Sea", "North Atlantic Ocean", "Gulf of Mexico", "Mediterranean Sea"], ans: 1 },
  { id: 75, q: "Jet stream blows in which layer of the atmosphere?", opts: ["Upper troposphere", "Mesosphere", "Ionosphere", "Exosphere"], ans: 0 },
  { id: 76, q: "Consider the following statements regarding Sea - Floor Spreading. 1). The phenomenon of sea floor spreading was put forward by H. Harry Hess, an American geologist. 2). Sea-Floor spreading failed to explain why the sediments at the central parts of the oceanic ridges are relatively thin. 3). The Sea-floor spreading successfully proved the drifting of continents as propounded by Alfred Wegener.", opts: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "All are correct"], ans: 2 },
  { id: 77, q: "Assertion (A): The sea around Iceland doesn't freeze and the weather is at high temperature when compared to any other place all over the world on the same latitude. Reason (R): Iceland's climate is influenced by the Gulf Stream which is a warm ocean current.", opts: ["Both A & R are individually true, and R is the correct explanation of A", "Both A & R are individually true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], ans: 0 },
  { id: 78, q: "Consider the following statements about Smog: 1) Smog is the most common example of air pollution that occurs in many cities throughout the world. 2) Classical Smog occurs in a warm, dry and sunny climate. 3) The common components of photochemical Smog are ozone, nitric oxide, acrolein, formaldehyde and peroxyacetyl nitrate (PAN). 4) Photochemical Smog is also known as Reducing Smog.", opts: ["1 and 2 only", "1, 3 and 4 only", "1 and 3 only", "1, 2 and 4 only"], ans: 2 },
  { id: 79, q: "Which among the following given statements regarding the Union Public Service Commission (UPSC) is correct?", opts: ["The first Public Service Commission established on October 1, 1927, under the chairmanship of Sir Ross Barker.", "The Chairman and the other members of Union Public Service Commission shall be appointed by the Prime Minister of India.", "Functions performed by UPSC are mentioned in Article 320.", "Article 321 describes the expenses of the UPSC."], ans: 2 },
  { id: 80, q: "Consider the following statements regarding Union Public Service Commission (UPSC): 1) Composition and strength of UPSC is determined by the Parliament. 2) Members of UPSC must be someone who has at least twenty years of administrative experience under the government of India. 3) The Constitution authorises the Supreme Court to determine the conditions of service of the chairman. Which of the statements given above is/are not correct?", opts: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"], ans: 3 },
  { id: 81, q: "The National Commission for Scheduled Castes and Scheduled Tribes was bifurcated into the National Commission for Scheduled Castes and Scheduled Tribes in", opts: ["1986", "2008", "2004", "1992"], ans: 2 },
  { id: 82, q: "In which of the following judgements, the Supreme Court brought in the IXth Schedule under Judicial review?", opts: ["I.C Golak Nath & Ors. Vs State of Punjab", "Kesavananda Bharati Vs State of Kerala", "I.R. Coelho Vs State of Tamil Nadu &Ors.", "None of the above"], ans: 2 },
  { id: 83, q: "Who is the Guardian of the Indian Constitution -", opts: ["The President", "Parliament", "Supreme Court", "None of the Above"], ans: 2 },
  { id: 84, q: "Which among the following is not a feature of the Indian Constitution?", opts: ["Strong Centre", "Individual responsibility of Ministers", "Independent Judiciary", "All India Services"], ans: 1 },
  { id: 85, q: "Consider the following given statements regarding the UNFCCC (United Nations Framework Convention on Climate Change)? 1. UNFCCC secretariat is located in Bonn, Germany. 2. It was adopted in the year 1992. Which among the following above statements is/are incorrect?", opts: ["1 only", "2 only", "Both are correct", "Both are incorrect"], ans: 2 },
  { id: 86, q: "Consider the following statements: 1. Tropical Dry Deciduous forest have a closed but uneven canopy. 2. Mean temperature for the Tropical Thorn forest is 25 to 30°C. Which among the following above statements is/are correct?", opts: ["1 only", "2 only", "Both are correct", "Both are incorrect"], ans: 2 },
  { id: 87, q: "Which among the following given statements regarding the Committee on Public Undertakings is correct?", opts: ["President has the authority to appoint the Chairman of the Committee.", "The committee is concerned with any technical matters of PSUs as there are many technical experts as members of the committee.", "Out of a total of 22 members, 5 members are elected from the Rajya Sabha.", "The principle of PR (Proportional Representation) by means of STV (Single Transferable Vote) is used for electing the members of the committee."], ans: 3 },
  { id: 88, q: "Which of the following report is published by the World Economic Forum?", opts: ["Global Competitiveness Report", "World Economic Outlook", "World Development Report", "None of the above"], ans: 0 },
  { id: 89, q: "Which of the following new elements are added by UNESCO into its coveted list of \"intangible heritage\"? 1) Chidaoba 2) Hurling 3) As-samer", opts: ["1 only", "2 only", "1, 2 and 3", "3 only"], ans: 2 },
  { id: 90, q: "Which of the following is not a component of Reserve Money (MO)?", opts: ["Currency with Public", "Cash Reserve of the bank held with themselves", "Other deposits with RBI", "Post Office saving deposit"], ans: 3 },
  { id: 91, q: "Consider the following statement regarding the Prime Minister's Special Scholarship Scheme- 1) The Prime Minister's Special Scholarship Scheme has been extended by the Central Government for another three years for the students of Jammu and Kashmir and Ladakh. 2) The Prime Minister's Special Scholarship Scheme (PMSSS) was launched in 2011 by the Congress-led UPA government to provide funding to 5,000 meritorious students every year. Which of the statements given above is/are correct?", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 1 },
  { id: 92, q: "Which is an example of a direct tax?", opts: ["Sales tax", "Income tax", "Excise tax", "Value-added tax"], ans: 1 },
  { id: 93, q: "Disguised Unemployment generally means: 1) Large number of people remain unemployed 2) Alternative employment is not available 3) Marginal Productivity of labour is zero 4) Productivity of workers is low", opts: ["1 and 4 only", "1 and 3 only", "2 only", "3 only"], ans: 3 },
  { id: 94, q: "Stagflation is defined as", opts: ["Low inflation, Low growth, Low unemployment", "High inflation, Low growth, High unemployment", "High inflation, High growth, High unemployment", "Low inflation, High growth, Low unemployment"], ans: 1 },
  { id: 95, q: "Who has released the recently discussed \"World of Work\" report in news?", opts: ["World Bank", "World Economic Forum", "Organization for Economic Cooperation and Development", "International Labor Organization"], ans: 3 },
  { id: 96, q: "NABARD's headquarter is located in which city of India?", opts: ["Delhi", "Kolkata", "Mumbai", "Bengaluru"], ans: 2 },
  { id: 97, q: "Which of the following best explains the stated broad vision and aspirations of the Twelfth Five Year Plan (2012-2017)?", opts: ["Faster, Sustainable and More Inclusive Growth", "Modernisation of Industries and Strengthening Infrastructure.", "Enhancing Agricultural and Rural Incomes", "Checking Inflation and Strengthening non-economic variables like Nutritional Requirements, Health and Family Planning"], ans: 0 },
  { id: 98, q: "With what purpose has the 'Build Back Better World' initiative been launched?", opts: ["For the peace of the Russia-Ukraine War", "Addressing the infrastructure investment deficit in G-7 countries", "Addressing the infrastructure investment deficit in developing and low-income countries", "Improving infrastructure in IMF member countries"], ans: 2 },
  { id: 99, q: "Which of the following represents the correct order of countries in terms of their volume of trade with India?", opts: ["United States>China>United Arab Emirates", "China>United Arab Emirates>United States", "United Arab Emirates>United States>China", "Saudi Arabia>United States>China"], ans: 0 },
  { id: 100, q: "Which mobile application has been announced for the maintenance of health records under Ayushman Bharat Digital Mission?", opts: ["ABHA", "HealthVault", "MTBC PHR", "myPHR"], ans: 0 },
  { id: 101, q: "Consider the following about the Gross National Product: 1) GNP is the market value of the Final products that are produced by residents of a country both inside and outside the country's territory. 2) During the calculation of GNP, the imports are not taken into consideration. 3) In the case of India, GNP is lesser than GDP. Which of the above statements is/are correct?", opts: ["1 only", "1 and 3 only", "2 only", "2 and 3 only"], ans: 1 },
  { id: 102, q: "If the value of GDP Deflator is less than 1, then it suggests:", opts: ["a rise in prices of commodities", "a decrease in the prices of commodities", "neither rise nor decrease in prices of commodities", "a decline in GDP growth rate"], ans: 1 },
  { id: 103, q: "Which of the following Committees are committees of parliament? 1) Public Accounts Committee 2) Estimates Committee 3) Committee on public undertakings.", opts: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"], ans: 3 },
  { id: 104, q: "Which of the following states have the largest 'Onshore Crude Oil' production site?", opts: ["Rajasthan", "Gujarat", "Tamil Nadu", "Andhra Pradesh"], ans: 0 },
  { id: 105, q: "Which of the following about Khijadiya Bird Sanctuary is/are correct? 1. It is recently declared as a Ramsar Site (wetlands of international importance) 2. It is located in Uttar Pradesh", opts: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], ans: 0 },
  { id: 106, q: "Exercise SAMPRITI-X Joint military training exercise was conducted between India and which of the following country?", opts: ["Nepal", "Bangladesh", "Thailand", "Myanmar"], ans: 1 },
  { id: 107, q: "Recently, World Environment Day was celebrated on 5th June. Its theme in this year 2022 is-", opts: ["Only One Earth", "Environmental Protection", "Habitable Earth", "Environment is ours"], ans: 0 },
  { id: 108, q: "Who among the following has not won Nobel prize?", opts: ["Jawahar Lal Nehru", "Kailash Satyarthi", "H. G. Khorana", "Mother Teresa"], ans: 0 },
  { id: 109, q: "With respect to the Gini Coefficient, which of the following statements is not correct:", opts: ["It indicates inequality in an economy", "A 'zero' Gini coefficient indicates a situation of perfect equality", "A 'one' Gini coefficient indicates a situation of perfect inequality", "Richer the country, more the Gini coefficient"], ans: 3 },
  { id: 110, q: "Which of the following state has organized the fourth edition of Shirui Lily Festival 2022?", opts: ["Jammu and Kashmir", "Kerala", "Himachal Pradesh", "Manipur"], ans: 3 },
  { id: 111, q: "Which of the following is NOT correct regarding Personal Income?", opts: ["It is the amount of money that households are left with after deducting all the taxes.", "Personal Income is more than Disposable income", "There has been a continuous growth in the personal Income in India in the past decade.", "Transfer Payments are taken into consideration for Personal calculating income."], ans: 0 },
  { id: 112, q: "Which of the following committee addressed issues related to the Armed Forces Special Powers Act (AFSPA) or recommended repeal of the AFSPA Act? 1) Justice Verma Committee 2) BP Jeevan Reddy Committee 3) NK Singh Committee 4) Second Administrative Reforms Commission", opts: ["Only 1, 2 and 3", "Only 1,3 and 4", "Only 1,2 and 4", "1,2,3 and 4"], ans: 2 },
   { id: 113, q: "When a piece of pure silicon is doped with aluminium, then", opts: ["the conductivity of the doped silicon piece will remain the same", "the doped silicon piece will become n-type", "the doped silicon piece will become p-type", "the resistivity of the doped silicon piece will increase"], ans: 2 },
  { id: 114, q: "Bleeding of gums, falling of teeth, fragile bones and delayed wound healing occur due to the deficiency of which one of the following vitamins?", opts: ["Vitamin C", "Vitamin K", "Vitamin D", "Vitamin B"], ans: 0 },
  { id: 115, q: "Syngamy results information of", opts: ["Haploid Zygote", "Diploid Zygote", "Non Motile Male Gametes", "Motile Male Gametes"], ans: 1 },
  { id: 116, q: "Most viruses that infect plants possess", opts: ["single-stranded DNA", "single-stranded RNA", "double-stranded DNA and RNA", "double-stranded RNA only"], ans: 1 },
  { id: 117, q: "In human body, the cell growth and differentiation are highly controlled and regulated, but in cancer cells", opts: ["there is breakdown of these regulatory mechanisms leading to formation of benign and malignant tumors", "controlled cell division and over-production of genetic material occur", "RNA is mutated and produced in less amount", "DNA is mutated and produced in less amount"], ans: 0 },
  { id: 118, q: "AIDS is caused by the Human Immunodeficiency Virus (HIV). The transmission of HIV infection generally occurs through", opts: ["eating contaminated food and water", "transfusion of contaminated blood and blood products", "inhaling polluted air", "shaking hand with infected person"], ans: 1 },
  { id: 119, q: "The process of copying genetic information from one strand of DNA into RNA is termed as", opts: ["Translation", "Transcription", "Replication", "Mutation"], ans: 1 },
  { id: 120, q: "Polynucleotide chain of DNA contains", opts: ["a nitrogenous base, deoxyribose sugar and phosphate group", "a nitrogenous base, ribose sugar and phosphate group", "deoxyribose sugar, ribose sugar and phosphate group", "a nitrogenous base and phosphate group only"], ans: 0 }
    ]
  },
  
];

const EXAM_DURATION_SECONDS = 120 * 60; // 120 mins

export default function CDSGKMockTest() {
  const [view, setView] = useState("list");
  const [activeTest, setActiveTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION_SECONDS);
  const [attempted, setAttempted] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cds_gk_attempted") || "{}"); }
    catch { return {}; }
  });
  const timerRef = useRef(null);

  // Normalize test data so component can accept either
  // { question, options, answer } or { q, opts, ans } shapes
  const normalizeTest = (t) => {
    if (!t) return t;
    const qs = Array.isArray(t.questions) ? t.questions.map(q => ({
      id: q.id,
      q: q.q ?? q.question ?? "",
      opts: q.opts ?? q.options ?? [],
      ans: typeof q.ans !== 'undefined' ? q.ans : (typeof q.answer !== 'undefined' ? q.answer : null)
    })) : [];
    return { ...t, questions: qs };
  };

  // Timer Logic
  useEffect(() => {
    if (view !== "test") return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); submitTest(); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [view]);

  const startTest = (test) => {
    const normalized = normalizeTest(test);
    setActiveTest(normalized);
    setAnswers({});
    setFlagged({});
    setCurrentQ(0);
    setTimeLeft(EXAM_DURATION_SECONDS);
    window.history.pushState({ cdsGkView: "test", testId: test.id }, "");
    setView("test");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitTest = useCallback(() => {
    clearInterval(timerRef.current);
    if (!activeTest) return;
    const updated = { ...attempted, [activeTest.id]: answers };
    setAttempted(updated);
    try { localStorage.setItem("cds_gk_attempted", JSON.stringify(updated)); } catch (e) { }
    window.history.pushState({ cdsGkView: "result", testId: activeTest.id }, "");
    setView("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTest, attempted, answers]);

  const reviewTest = (test) => {
    setActiveTest(normalizeTest(test));
    setAnswers(attempted[test.id] && typeof attempted[test.id] === 'object' ? attempted[test.id] : {});
    window.history.pushState({ cdsGkView: "result", testId: test.id }, "");
    setView("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // History state management
  useEffect(() => {
    window.history.replaceState({ cdsGkView: "list" }, "");
    const handlePopState = (e) => {
      if (e.state && e.state.cdsGkView !== undefined) {
        const newView = e.state.cdsGkView;
        if (newView === "list") {
          clearInterval(timerRef.current);
          setView("list");
        } else if (newView === "test" && e.state.testId) {
          setView("test");
        } else if (newView === "result") {
          setView("result");
        } else {
          setView("list");
        }
      } else {
        clearInterval(timerRef.current);
        setView("list");
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const formatTime = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h > 0 ? h + ":" : ""}${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const getScore = () => {
    if (!activeTest) return { correct: 0, wrong: 0, unattempted: 0, score: "0.00" };
    let correct = 0, wrong = 0;
    activeTest.questions.forEach(q => {
      if (answers[q.id] === undefined) return;
      if (answers[q.id] === q.ans) correct++;
      else wrong++;
    });
    const unattempted = activeTest.questions.length - correct - wrong;
    const score = Math.max(0, correct * 0.83 - wrong * 0.27).toFixed(2);
    return { correct, wrong, unattempted, score };
  };

  // ======================== LIST VIEW ========================
  if (view === "list") {
    return (
      <div className="relative min-h-screen px-4 pt-24 pb-16 font-sans
        bg-slate-50 dark:bg-[#060913] text-slate-900 dark:text-gray-200
        overflow-hidden transition-colors duration-500">

        {/* High-fidelity Technical Background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-50 dark:opacity-20
          bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)]
          dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)]
          bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)]"
        />

        {/* Deep ambient glows */}
        <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-yellow-400/20 dark:bg-yellow-500/10 rounded-full blur-[140px] pointer-events-none transition-colors duration-500" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-500/20 dark:bg-red-600/10 rounded-full blur-[140px] pointer-events-none transition-colors duration-500" />

        {/* Header */}
        <div className="relative z-10 text-center mb-16 mt-6 max-w-4xl mx-auto flex flex-col items-center">

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full mb-8
            bg-white dark:bg-slate-900/80 
            border border-slate-200 dark:border-slate-800/50 
            backdrop-blur-md shadow-sm dark:shadow-2xl transition-colors duration-500"
          >
            <FaStar className="text-orange-500 dark:text-orange-400 text-sm" />
            <span className="text-slate-800 dark:text-white text-xs font-black tracking-[0.25em] uppercase">
              CDS General Knowledge
            </span>
            <FaGlobe className="text-red-600 dark:text-red-500 text-sm" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-tight mb-6
            bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600
            dark:from-yellow-400 dark:via-orange-400 dark:to-red-400
            bg-clip-text text-transparent sm:whitespace-nowrap drop-shadow-sm"
          >
            Mock Test Series.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-600 dark:text-slate-400 text-lg sm:text-xl font-medium max-w-2xl leading-relaxed mb-6"
          >
            Assess your preparation with 10 full-length mock tests designed precisely on the latest CDS exam pattern.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm font-bold tracking-wide uppercase"
          >
            <span className="px-4 py-2 bg-emerald-100 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 text-emerald-700 dark:text-emerald-400 rounded-xl shadow-sm">+0.83 Correct</span>
            <span className="px-4 py-2 bg-rose-100 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800/50 text-rose-700 dark:text-rose-400 rounded-xl shadow-sm">−0.27 Wrong</span>
            <span className="px-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl shadow-sm">120 Minutes</span>
          </motion.div>
        </div>

        {/* Test Grid (Premium Bento Style) */}
        <div className="relative z-10 max-w-[85rem] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {ALL_TESTS.slice(0, 10).map((test, index) => {
              const done = !!attempted[test.id];
              return (
                <motion.div
                  key={test.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4) }}
                  className="group cursor-pointer relative h-full flex"
                  onClick={() => startTest(test)}
                >
                  {/* Outer glowing border wrapper - uses the specific card gradient */}
                  <div className={`p-[3px] w-full rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-lg
                    bg-gradient-to-br ${test.gradient} 
                    transition-all duration-500 hover:shadow-[0_0_2rem_-0.5rem] group-hover:-translate-y-2`}
                  >

                    {/* Inner Card (Adapts seamlessly from Light to Dark) */}
                    <div className="bg-white/95 dark:bg-[#0a0a0c] backdrop-blur-xl h-full rounded-[calc(2rem-3px)] p-6 flex flex-col relative overflow-hidden transition-colors">

                      {/* Ambient Inner Glow based on the card's specific gradient */}
                      <div className={`absolute -right-16 -top-16 w-48 h-48 rounded-full bg-gradient-to-br ${test.gradient} opacity-[0.08] dark:opacity-20 blur-[40px] transition-opacity duration-500 group-hover:opacity-[0.15] dark:group-hover:opacity-40`} />

                      {/* Header Row */}
                      <div className="flex justify-between items-start mb-6 relative z-10">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black shadow-inner
                          bg-slate-50 dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 text-slate-800 dark:text-white">
                          <span className={`bg-gradient-to-br ${test.gradient} bg-clip-text text-transparent`}>
                            {String(test.id).padStart(2, "0")}
                          </span>
                        </div>
                        {done && (
                          <div className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 shadow-sm">
                            <FaCheckCircle className="text-[10px]" /> <span className="text-[10px] font-black uppercase tracking-wider">Attempted</span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="mb-6 relative z-10 flex-grow">
                        <h3 className="text-slate-900 dark:text-white font-black text-xl leading-tight mb-2 tracking-tight">
                          {test.title}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-snug line-clamp-2">
                          {test.topic}
                        </p>
                      </div>

                      {/* Action Button */}
                      <div className="mt-auto relative z-10 flex gap-2">
                        {done ? (
                          <>
                            <button
                              onClick={(e) => { e.stopPropagation(); reviewTest(test); }}
                              className="flex-1 py-3.5 rounded-xl font-black text-[10px] sm:text-xs tracking-widest uppercase flex items-center justify-center transition-all duration-300 bg-slate-100 text-slate-500 dark:bg-zinc-900 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-800"
                            >
                              Review Score
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); startTest(test); }}
                              className={`flex-1 py-3.5 rounded-xl font-black text-[10px] sm:text-xs tracking-widest uppercase flex items-center justify-center transition-all duration-300 bg-gradient-to-r ${test.gradient} text-white shadow-md hover:shadow-xl hover:scale-[1.02] border border-white/20`}
                            >
                              Re-attempt
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={(e) => { e.stopPropagation(); startTest(test); }}
                            className={`w-full py-3.5 rounded-xl font-black text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300 bg-gradient-to-r ${test.gradient} text-white shadow-xl hover:scale-[1.02] border border-white/20`}
                          >
                            Start Mock
                          </button>
                        )}
                      </div>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ======================== TEST VIEW ========================
  if (view === "test" && activeTest) {
    const q = activeTest.questions[currentQ];
    const totalQ = activeTest.questions.length;
    const answeredCount = Object.keys(answers).length;
    const flaggedCount = Object.keys(flagged).filter(k => flagged[k]).length;
    const isLowTime = timeLeft < 300;

    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#050505] font-sans transition-colors duration-500 flex flex-col relative pt-24">

        {/* Deep Immersive Core for Dark Mode */}
        <div className="fixed inset-0 z-0 pointer-events-none opacity-0 dark:opacity-100
          bg-[radial-gradient(circle_at_center,rgba(30,20,10,1)_0%,rgba(5,5,5,1)_100%)] transition-opacity duration-500" />

        {/* Cyber Grid Background */}
        <div className="fixed inset-0 z-0 pointer-events-none opacity-40 dark:opacity-[0.15]
          bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)]
          dark:bg-[linear-gradient(to_right,#6b7280_1px,transparent_1px),linear-gradient(to_bottom,#6b7280_1px,transparent_1px)]
          bg-[size:32px_32px]"
        />

        {/* Floating Top Bar */}
        <div className="sticky top-24 z-30 mx-auto w-full max-w-7xl px-4">
          <div className="bg-white/80 dark:bg-[#0a0a0c]/80 backdrop-blur-xl border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-lg px-5 py-3 flex items-center justify-between transition-colors">

            <div className="flex items-center gap-4 min-w-0">
              <div className={`hidden sm:flex w-10 h-10 rounded-xl bg-gradient-to-br ${activeTest.gradient} items-center justify-center text-white shadow-md`}>
                <FaGlobe className="text-lg" />
              </div>
              <div className="min-w-0">
                <p className="font-black text-slate-900 dark:text-white text-base truncate tracking-tight">
                  {activeTest.title}
                </p>
                <p className="text-xs text-slate-500 dark:text-zinc-400 truncate">{activeTest.topic}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="hidden md:flex items-center gap-3 text-xs uppercase font-bold tracking-wider">
                <span className="text-slate-500 dark:text-zinc-400"><span className="text-orange-500">{answeredCount}</span> Ans</span>
                <span className="text-slate-300 dark:text-zinc-700">|</span>
                <span className="text-slate-500 dark:text-zinc-400"><span className="text-red-400">{flaggedCount}</span> Flag</span>
                <span className="text-slate-300 dark:text-zinc-700">|</span>
                <span className="text-slate-500 dark:text-zinc-400"><span className="text-slate-800 dark:text-slate-200">{totalQ - answeredCount}</span> Left</span>
              </div>

              <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-black text-sm tracking-widest shadow-md transition-colors
                  ${isLowTime ? "bg-red-500 text-white animate-pulse shadow-red-500/30" : "bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-white border border-slate-200 dark:border-zinc-700"}`}>
                <FaClock className="text-xs" /> {formatTime(timeLeft)}
              </div>

              <button onClick={submitTest}
                className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black uppercase text-xs tracking-widest shadow hover:-translate-y-0.5 transition-transform">
                Submit
              </button>
            </div>

          </div>
        </div>

        {/* Main Interface */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 py-8 flex flex-col lg:flex-row gap-8 flex-grow">

          {/* Left: Question Panel */}
          <div className="flex-1 min-w-0 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-[#0a0a0c] rounded-[2rem] shadow-xl border border-slate-200 dark:border-zinc-800 overflow-hidden flex flex-col transition-colors"
              >
                {/* Q Header & Progress */}
                <div className="bg-slate-50 dark:bg-zinc-900/50 p-6 flex flex-col gap-4 border-b border-slate-100 dark:border-zinc-800">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-zinc-400 font-bold text-xs uppercase tracking-widest">
                      Question {String(currentQ + 1).padStart(2, '0')} of {totalQ}
                    </span>
                    <button
                      onClick={() => setFlagged(f => ({ ...f, [q.id]: !f[q.id] }))}
                      className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition
                        ${flagged[q.id]
                          ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800"
                          : "bg-white dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 border border-slate-200 dark:border-zinc-700 hover:bg-slate-50 dark:hover:bg-zinc-700"}`}>
                      <FaFlag className="text-xs" /> {flagged[q.id] ? "Flagged" : "Flag"}
                    </button>
                  </div>
                  <div className="h-1.5 bg-slate-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${activeTest.gradient} transition-all duration-500 ease-out`}
                      style={{ width: `${((currentQ + 1) / totalQ) * 100}%` }} />
                  </div>
                </div>

                {/* Q Body */}
                <div className="p-6 lg:p-8 flex flex-col">
                  <h2 className="text-slate-900 dark:text-white font-black text-xl sm:text-2xl leading-relaxed mb-6 tracking-tight">
                    {q.q}
                  </h2>

                  <div className="grid gap-3 lg:gap-4 mb-2">
                    {q.opts.map((opt, idx) => {
                      const selected = answers[q.id] === idx;
                      return (
                        <motion.button
                          key={idx}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setAnswers(a => ({ ...a, [q.id]: idx }))}
                          className={`w-full cursor-pointer text-left px-6 py-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all duration-200 flex items-center group
                            ${selected
                              ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 shadow-md"
                              : "border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#0a0a0c] text-slate-700 dark:text-slate-300 hover:border-orange-300 dark:hover:border-orange-700 hover:bg-slate-50 dark:hover:bg-zinc-900"
                            }`}
                        >
                          <div className={`w-8 h-8 rounded-xl mr-4 flex items-center justify-center text-xs font-black transition-colors
                            ${selected
                              ? "bg-orange-500 text-white shadow-sm"
                              : "bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 group-hover:bg-slate-200 dark:group-hover:bg-zinc-700"}`}>
                            {String.fromCharCode(65 + idx)}
                          </div>
                          {opt}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Q Footer Nav */}
                <div className="p-6 bg-slate-50 dark:bg-zinc-900/50 border-t border-slate-100 dark:border-zinc-800 flex justify-between items-center">
                  <button
                    onClick={() => setCurrentQ(q => Math.max(0, q - 1))}
                    disabled={currentQ === 0}
                    className="px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest text-slate-600 dark:text-zinc-400 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-zinc-700 transition">
                    Previous
                  </button>

                  {answers[q.id] !== undefined && (
                    <button
                      onClick={() => setAnswers(a => { const n = { ...a }; delete n[q.id]; return n; })}
                      className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition">
                      Clear
                    </button>
                  )}

                  <button
                    onClick={() => setCurrentQ(q => Math.max(totalQ - 1, q + 1))}
                    disabled={currentQ === totalQ - 1}
                    className="px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest bg-orange-600 text-white disabled:opacity-30 shadow hover:-translate-y-0.5 transition">
                    Next
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Question Palette Bento */}
          <div className="lg:w-80 shrink-0">
            <div className="bg-white/90 dark:bg-[#0a0a0c]/90 backdrop-blur-xl rounded-[2rem] shadow-xl border border-slate-200 dark:border-zinc-800 p-6 sticky top-28 transition-colors">
              <h3 className="font-black text-slate-900 dark:text-white text-base tracking-tight mb-5">
                Question Grid
              </h3>

              {/* Legend */}
              <div className="flex flex-wrap gap-3 mb-6 text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-orange-500 rounded-sm" /> Current</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-emerald-500 rounded-sm" /> Ans</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-red-500 rounded-sm" /> Flag</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-slate-200 dark:bg-zinc-800 rounded-sm" /> Skip</span>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-5 gap-2.5">
                {activeTest.questions.map((qItem, idx) => {
                  const isCurrent = idx === currentQ;
                  const isAnswered = answers[qItem.id] !== undefined;
                  const isFlagged = flagged[qItem.id];

                  // Priority: Current > Flagged > Answered > Unvisited
                  let styleClass = "bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-700 border border-transparent";

                  if (isCurrent) {
                    styleClass = "bg-orange-500 text-white shadow-md shadow-orange-500/30 scale-110 z-10";
                  } else if (isFlagged) {
                    styleClass = "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-300 dark:border-red-700";
                  } else if (isAnswered) {
                    styleClass = "bg-emerald-500 text-white shadow-sm";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => setCurrentQ(idx)}
                      className={`w-full aspect-square rounded-xl text-xs font-black transition-all duration-200 flex items-center justify-center ${styleClass}`}>
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ======================== RESULT VIEW ========================
  if (view === "result" && activeTest) {
    const { correct, wrong, unattempted, score } = getScore();
    const total = activeTest.questions.length;
    const pct = ((correct / total) * 100).toFixed(1);

    // CDS specific grading feeling
    const grade = correct >= 20 ? "Excellent" : correct >= 15 ? "Good" : correct >= 10 ? "Average" : "Needs Work";
    const gradeColor = correct >= 20 ? "text-emerald-500" : correct >= 15 ? "text-orange-500" : correct >= 10 ? "text-yellow-500" : "text-red-500";
    const gradeBg = correct >= 20 ? "bg-emerald-500/10" : correct >= 15 ? "bg-orange-500/10" : correct >= 10 ? "bg-yellow-500/10" : "bg-red-500/10";

    return (
      <div className="relative min-h-screen px-4 py-16 font-sans
        bg-slate-50 dark:bg-[#050505] text-slate-900 dark:text-gray-200
        overflow-hidden transition-colors duration-500">

        {/* Background Mesh */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-20 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)]" />

        {/* Dynamic Glow based on Test's Gradient */}
        <div className={`absolute -top-20 left-1/4 w-[400px] h-[400px] bg-gradient-to-br ${activeTest.gradient} opacity-20 dark:opacity-10 rounded-full blur-[140px] pointer-events-none`} />

        <div className="relative z-10 max-w-4xl mx-auto">

          {/* Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }}
              className={`inline-flex w-24 h-24 bg-gradient-to-br ${activeTest.gradient} rounded-full items-center justify-center shadow-xl mb-6`}
            >
              <FaTrophy className="text-white text-4xl" />
            </motion.div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-3">
              Performance Report
            </h1>
            <p className="text-slate-500 dark:text-zinc-400 font-medium text-lg">{activeTest.title} — {activeTest.topic}</p>
          </div>

          {/* Score Card Bento */}
          <div className="bg-white/80 dark:bg-[#0a0a0c]/80 backdrop-blur-xl rounded-[2rem] shadow-xl border border-slate-200 dark:border-zinc-800 p-8 mb-8 transition-colors">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center mb-8">
              {[
                { label: "Net Score", value: score, color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800" },
                { label: "Correct", value: correct, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800" },
                { label: "Wrong", value: wrong, color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800" },
                { label: "Skipped", value: unattempted, color: "text-slate-600 dark:text-zinc-400", bg: "bg-slate-100 dark:bg-zinc-800/50 border border-slate-200 dark:border-zinc-700" },
              ].map(({ label, value, color, bg }) => (
                <div key={label} className={`${bg} rounded-2xl p-6 shadow-sm`}>
                  <p className={`text-4xl font-black ${color} mb-1`}>{value}</p>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-bold">{label}</p>
                </div>
              ))}
            </div>

            {/* Metrics */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-slate-200 dark:border-zinc-800">
              <div className="text-center flex-1">
                <p className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-bold mb-2">Accuracy</p>
                <p className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">{pct}%</p>
              </div>
              <div className={`text-center flex-1 p-4 rounded-2xl border ${gradeBg} border-transparent`}>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-bold mb-2">Remark</p>
                <p className={`text-3xl font-black ${gradeColor} tracking-tight`}>{grade}</p>
              </div>
              <div className="text-center flex-1">
                <p className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-bold mb-2">Total Qs</p>
                <p className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">{total}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button onClick={() => startTest(activeTest)}
              className={`flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs
                bg-gradient-to-r ${activeTest.gradient} text-white shadow-lg hover:-translate-y-1 transition-transform`}>
              <FaRedo /> Reattempt Module
            </button>
            <button onClick={() => setView("list")}
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs
                bg-white dark:bg-[#0a0a0c] text-slate-800 dark:text-white shadow-lg hover:-translate-y-1 transition-transform border border-slate-200 dark:border-zinc-800">
              <FaHome /> Back to Dashboard
            </button>
          </div>

          {/* Detailed Review */}
          <div className="bg-white/80 dark:bg-[#0a0a0c]/80 backdrop-blur-xl rounded-[2rem] shadow-xl border border-slate-200 dark:border-zinc-800 p-8 transition-colors">
            <h2 className="font-black tracking-tight text-slate-900 dark:text-white text-2xl mb-8">Detailed Review</h2>

            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-4 custom-scroll">
              {activeTest.questions.map((q, idx) => {
                const userAns = answers[q.id];
                const isCorrect = userAns === q.ans;
                const isSkipped = userAns === undefined;

                let borderStyle = "border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800/50";
                if (isCorrect) borderStyle = "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/10";
                if (!isCorrect && !isSkipped) borderStyle = "border-red-500 bg-red-50 dark:bg-red-900/10";

                return (
                  <div key={q.id} className={`p-6 rounded-2xl border-l-4 ${borderStyle} transition-colors`}>
                    <p className="font-bold text-slate-900 dark:text-slate-100 text-base mb-4 leading-relaxed tracking-tight">
                      <span className="text-slate-400 dark:text-zinc-500 mr-2">{String(idx + 1).padStart(2, '0')}.</span>
                      {q.q}
                    </p>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm">
                      <div className={`px-4 py-2 rounded-xl font-bold
                        ${isSkipped ? "bg-slate-200 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                          : isCorrect ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                            : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"}`}>
                        {isSkipped ? "Skipped" : `Your Answer: ${q.opts[userAns]}`}
                      </div>

                      {!isCorrect && (
                        <div className="px-4 py-2 rounded-xl font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400">
                          Correct: {q.opts[q.ans]}
                        </div>
                      )}

                      <div className={`ml-auto px-4 py-2 rounded-xl font-black font-mono
                         ${isSkipped ? "text-slate-500 dark:text-zinc-500" : isCorrect ? "text-emerald-500" : "text-red-500"}`}>
                        {isSkipped ? "0.00" : isCorrect ? "+0.83" : "-0.27"}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    );
  }

  return null;
}