import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCheckCircle, FaClock,
  FaTrophy, FaRedo, FaHome, FaShieldAlt,
  FaStar, FaFlag, FaArrowRight
} from "react-icons/fa";

// ============================================================
// MOCK TEST DATA — Developer can edit questions here freely
// Added unique vibrant gradients for every single card
// ============================================================
const GRADIENTS = [
  "from-pink-500 via-rose-500 to-red-600",
  "from-blue-500 via-cyan-400 to-teal-400",
  "from-emerald-500 via-green-500 to-lime-500",
  "from-amber-400 via-orange-500 to-red-500",
  "from-violet-500 via-purple-500 to-fuchsia-500",
  "from-sky-400 via-blue-500 to-indigo-600",
  "from-fuchsia-500 via-pink-500 to-rose-400",
  "from-teal-400 via-emerald-500 to-green-600",
  "from-yellow-400 via-amber-500 to-orange-500",
  "from-indigo-400 via-purple-500 to-pink-500",
  "from-cyan-500 via-blue-500 to-indigo-500",
  "from-rose-400 via-red-500 to-pink-600",
  "from-lime-400 via-green-500 to-emerald-600",
  "from-purple-500 via-fuchsia-600 to-pink-600",
  "from-orange-400 via-red-500 to-rose-600",
  "from-sky-500 via-indigo-500 to-violet-500",
  "from-teal-500 via-cyan-600 to-blue-600",
  "from-pink-400 via-purple-500 to-indigo-600",
  "from-yellow-500 via-orange-500 to-red-600",
  "from-cyan-400 via-sky-500 to-blue-600"
];

const RAW_ENGLISH_TESTS = [
  {
    id: 1, title: "Mock Test 1", topic: "Spotting Errors",
    questions: [
      { id:1, q:"He (A) / is working (B) / since morning (C) / No error (D)", opts:["He","is working","since morning","No error"], ans:1 },
      { id:2, q:"She (A) / as well as her friends (B) / were present (C) / No error (D)", opts:["She","as well as her friends","were present","No error"], ans:2 },
      { id:3, q:"Neither the students (A) / nor the teacher (B) / were ready (C) / No error (D)", opts:["Neither the students","nor the teacher","were ready","No error"], ans:2 },
      { id:4, q:"He is (A) / one of the boys (B) / who has passed (C) / No error (D)", opts:["He is","one of the boys","who has passed","No error"], ans:2 },
      { id:5, q:"The news (A) / are very (B) / disturbing (C) / No error (D)", opts:["The news","are very","disturbing","No error"], ans:1 },
      { id:6, q:"I have (A) / visited Paris (B) / last year (C) / No error (D)", opts:["I have","visited Paris","last year","No error"], ans:0 },
      { id:7, q:"Ram and Shyam (A) / is going (B) / to the market (C) / No error (D)", opts:["Ram and Shyam","is going","to the market","No error"], ans:1 },
      { id:8, q:"Each of the students (A) / have submitted (B) / their assignments (C) / No error (D)", opts:["Each of the students","have submitted","their assignments","No error"], ans:1 },
      { id:9, q:"The committee (A) / have decided (B) / to meet tomorrow (C) / No error (D)", opts:["The committee","have decided","to meet tomorrow","No error"], ans:3 },
      { id:10, q:"He was (A) / too tired (B) / to not sleep (C) / No error (D)", opts:["He was","too tired","to not sleep","No error"], ans:2 },
      { id:11, q:"Both Mohan (A) / as well as Sohan (B) / passed the exam (C) / No error (D)", opts:["Both Mohan","as well as Sohan","passed the exam","No error"], ans:1 },
      { id:12, q:"He is (A) / the most tallest (B) / boy in class (C) / No error (D)", opts:["He is","the most tallest","boy in class","No error"], ans:1 },
      { id:13, q:"I prefer (A) / tea than (B) / coffee (C) / No error (D)", opts:["I prefer","tea than","coffee","No error"], ans:1 },
      { id:14, q:"It is me (A) / who is (B) / responsible (C) / No error (D)", opts:["It is me","who is","responsible","No error"], ans:0 },
      { id:15, q:"The scenery (A) / of Kashmir (B) / are beautiful (C) / No error (D)", opts:["The scenery","of Kashmir","are beautiful","No error"], ans:2 },
      { id:16, q:"He does not (A) / know to swim (B) / or to drive (C) / No error (D)", opts:["He does not","know to swim","or to drive","No error"], ans:1 },
      { id:17, q:"Being a rainy day (A) / we stayed (B) / indoors (C) / No error (D)", opts:["Being a rainy day","we stayed","indoors","No error"], ans:0 },
      { id:18, q:"He said that (A) / he will come (B) / the next day (C) / No error (D)", opts:["He said that","he will come","the next day","No error"], ans:1 },
      { id:19, q:"The police (A) / has arrested (B) / the thief (C) / No error (D)", opts:["The police","has arrested","the thief","No error"], ans:1 },
      { id:20, q:"He is working (A) / in this office (B) / since 2010 (C) / No error (D)", opts:["He is working","in this office","since 2010","No error"], ans:0 },
      { id:21, q:"The number of (A) / candidates appearing (B) / for the exam are large (C) / No error (D)", opts:["The number of","candidates appearing","for the exam are large","No error"], ans:2 },
      { id:22, q:"My brother (A) / is taller (B) / than me (C) / No error (D)", opts:["My brother","is taller","than me","No error"], ans:3 },
      { id:23, q:"She sang (A) / beautiful (B) / at the concert (C) / No error (D)", opts:["She sang","beautiful","at the concert","No error"], ans:1 },
      { id:24, q:"Every boy and girl (A) / were asked (B) / to participate (C) / No error (D)", opts:["Every boy and girl","were asked","to participate","No error"], ans:1 },
      { id:25, q:"He gave me (A) / a very good advise (B) / on this matter (C) / No error (D)", opts:["He gave me","a very good advise","on this matter","No error"], ans:1 },
    ]
  },
  {
    id: 2, title: "Mock Test 2", topic: "Sentence Improvement",
    questions: [
      { id:1, q:"Improve: 'He is too weak to carry this box.'", opts:["very weak to carry","so weak to carry","quite weak to carry","No improvement"], ans:3 },
      { id:2, q:"Improve: 'She is knowing the answer.'", opts:["She knew the answer.","She knows the answer.","She had known the answer.","No improvement"], ans:1 },
      { id:3, q:"Improve: 'I am living here since 2010.'", opts:["I was living","I have been living","I had been living","No improvement"], ans:1 },
      { id:4, q:"Improve: 'Unless you do not work hard, you will fail.'", opts:["Unless you work hard","If you do not work hard","Though you do not work hard","No improvement"], ans:0 },
      { id:5, q:"Improve: 'The thief was hanged by neck.'", opts:["hanged by the neck","hung by neck","hung by the neck","No improvement"], ans:0 },
      { id:6, q:"Improve: 'No sooner did he see the police, he ran away.'", opts:["than he ran away","when he ran away","so he ran away","No improvement"], ans:0 },
      { id:7, q:"Improve: 'He as well as his friends are going.'", opts:["is going","were going","had gone","No improvement"], ans:0 },
      { id:8, q:"Improve: 'The boy looked sad when he failed.'", opts:["looked sadly","looked sadder","looks sad","No improvement"], ans:3 },
      { id:9, q:"Improve: 'She is more prettier than her sister.'", opts:["more pretty","prettier","most pretty","No improvement"], ans:1 },
      { id:10, q:"Improve: 'I have met him yesterday.'", opts:["I met him","I had met him","I will meet him","No improvement"], ans:0 },
      { id:11, q:"Improve: 'He told to me the secret.'", opts:["He told me the secret.","He said me the secret.","He told the secret to me.","No improvement"], ans:0 },
      { id:12, q:"Improve: 'The train has arrived before I reached the station.'", opts:["had arrived","was arriving","arrives","No improvement"], ans:0 },
      { id:13, q:"Improve: 'You must be careful lest you may fall.'", opts:["lest you should fall","lest you might fall","lest you fall","No improvement"], ans:0 },
      { id:14, q:"Improve: 'She is married with a doctor.'", opts:["married by","married to","married for","No improvement"], ans:1 },
      { id:15, q:"Improve: 'He is a university lecturer but hardly earns anything.'", opts:["yet hardly","however hardly","but hard","No improvement"], ans:3 },
      { id:16, q:"Improve: 'Scarcely had he arrived when it began to rain.'", opts:["before it began","than it began","after it began","No improvement"], ans:3 },
      { id:17, q:"Improve: 'I saw him going away quickly.'", opts:["hurriedly","swift","fast","No improvement"], ans:3 },
      { id:18, q:"Improve: 'He is not only intelligent but also works hard.'", opts:["but hard-working also","but also hardworking","but also a hard worker","No improvement"], ans:2 },
      { id:19, q:"Improve: 'He succeeded due to his hard working.'", opts:["hard work","working hard","hardworking","No improvement"], ans:0 },
      { id:20, q:"Improve: 'It was him who broke the window.'", opts:["It was he","It is him","It was his","No improvement"], ans:0 },
      { id:21, q:"Improve: 'Neither she nor I are present.'", opts:["am present","was present","were present","No improvement"], ans:0 },
      { id:22, q:"Improve: 'He is the most best player in the team.'", opts:["most better","best","better","No improvement"], ans:1 },
      { id:23, q:"Improve: 'The manager along with his assistants were present.'", opts:["was present","have been present","are present","No improvement"], ans:0 },
      { id:24, q:"Improve: 'She does not take any interest into studies.'", opts:["in studies","for studies","on studies","No improvement"], ans:0 },
      { id:25, q:"Improve: 'He had better to leave now.'", opts:["better leave","better leaving","better left","No improvement"], ans:0 },
    ]
  },
  {
    id: 3, title: "Mock Test 3", topic: "Synonyms & Antonyms",
    questions: [
      { id:1, q:"Synonym of BENEVOLENT:", opts:["Cruel","Kind","Lazy","Rude"], ans:1 },
      { id:2, q:"Synonym of ELUCIDATE:", opts:["Confuse","Explain","Ignore","Obstruct"], ans:1 },
      { id:3, q:"Antonym of VIGILANT:", opts:["Alert","Cautious","Careless","Watchful"], ans:2 },
      { id:4, q:"Synonym of TACITURN:", opts:["Talkative","Reserved","Loud","Expressive"], ans:1 },
      { id:5, q:"Antonym of EXORBITANT:", opts:["Excessive","Reasonable","Costly","Overpriced"], ans:1 },
      { id:6, q:"Synonym of ABHOR:", opts:["Love","Adore","Detest","Like"], ans:2 },
      { id:7, q:"Antonym of VERBOSE:", opts:["Wordy","Concise","Lengthy","Detailed"], ans:1 },
      { id:8, q:"Synonym of IMPETUOUS:", opts:["Cautious","Rash","Careful","Thoughtful"], ans:1 },
      { id:9, q:"Antonym of COVERT:", opts:["Hidden","Secret","Overt","Concealed"], ans:2 },
      { id:10, q:"Synonym of LOQUACIOUS:", opts:["Silent","Garrulous","Shy","Quiet"], ans:1 },
      { id:11, q:"Antonym of INDIGENOUS:", opts:["Native","Local","Foreign","Original"], ans:2 },
      { id:12, q:"Synonym of PROFICIENT:", opts:["Incompetent","Skilled","Lazy","Amateur"], ans:1 },
      { id:13, q:"Antonym of TURBULENT:", opts:["Stormy","Rough","Calm","Violent"], ans:2 },
      { id:14, q:"Synonym of OBSTINATE:", opts:["Flexible","Stubborn","Yielding","Compliant"], ans:1 },
      { id:15, q:"Antonym of FRUGAL:", opts:["Thrifty","Economical","Wasteful","Careful"], ans:2 },
      { id:16, q:"Synonym of MAGNANIMOUS:", opts:["Mean","Generous","Selfish","Petty"], ans:1 },
      { id:17, q:"Antonym of GREGARIOUS:", opts:["Sociable","Friendly","Solitary","Outgoing"], ans:2 },
      { id:18, q:"Synonym of EPHEMERAL:", opts:["Permanent","Transient","Eternal","Lasting"], ans:1 },
      { id:19, q:"Antonym of OSTENTATIOUS:", opts:["Showy","Modest","Flashy","Pretentious"], ans:1 },
      { id:20, q:"Synonym of ACRIMONY:", opts:["Sweetness","Bitterness","Kindness","Calmness"], ans:1 },
      { id:21, q:"Antonym of LUCID:", opts:["Clear","Obscure","Transparent","Simple"], ans:1 },
      { id:22, q:"Synonym of PERNICIOUS:", opts:["Harmless","Beneficial","Harmful","Safe"], ans:2 },
      { id:23, q:"Antonym of DILIGENT:", opts:["Hardworking","Lazy","Sincere","Dedicated"], ans:1 },
      { id:24, q:"Synonym of ALACRITY:", opts:["Laziness","Eagerness","Reluctance","Slowness"], ans:1 },
      { id:25, q:"Antonym of AMICABLE:", opts:["Friendly","Hostile","Pleasant","Cordial"], ans:1 },
    ]
  },
  {
    id: 4, title: "Mock Test 4", topic: "Fill in the Blanks",
    questions: [
      { id:1, q:"She _____ to the market every day.", opts:["go","goes","gone","going"], ans:1 },
      { id:2, q:"The jury _____ divided in their opinion.", opts:["was","were","is","are"], ans:1 },
      { id:3, q:"He is _____ honest man.", opts:["a","an","the","no article"], ans:1 },
      { id:4, q:"I _____ here since Monday.", opts:["am","was","have been","had been"], ans:2 },
      { id:5, q:"She is good _____ painting.", opts:["in","at","on","for"], ans:1 },
      { id:6, q:"The police _____ looking for the thief.", opts:["is","are","was","were"], ans:1 },
      { id:7, q:"He congratulated me _____ my success.", opts:["for","on","about","at"], ans:1 },
      { id:8, q:"No sooner did he arrive _____ it started raining.", opts:["than","when","then","as"], ans:0 },
      { id:9, q:"Neither the principal nor the teachers _____ to blame.", opts:["is","are","was","were"], ans:1 },
      { id:10, q:"He died _____ cholera.", opts:["from","of","by","with"], ans:1 },
      { id:11, q:"The book consists _____ ten chapters.", opts:["of","with","in","for"], ans:0 },
      { id:12, q:"He is _____ European.", opts:["a","an","the","no article"], ans:0 },
      { id:13, q:"I prefer tea _____ coffee.", opts:["than","over","to","from"], ans:2 },
      { id:14, q:"She was _____ in the examination.", opts:["succeed","succeeded","successful","success"], ans:2 },
      { id:15, q:"He is addicted _____ smoking.", opts:["with","to","for","at"], ans:1 },
      { id:16, q:"The cattle _____ grazing in the field.", opts:["is","was","are","has"], ans:2 },
      { id:17, q:"He is one of those boys who _____ very hard.", opts:["work","works","worked","working"], ans:0 },
      { id:18, q:"She agreed _____ my proposal.", opts:["with","to","for","on"], ans:1 },
      { id:19, q:"We should abstain _____ bad habits.", opts:["for","from","at","with"], ans:1 },
      { id:20, q:"The rich should sympathise _____ the poor.", opts:["for","at","with","about"], ans:2 },
      { id:21, q:"I am looking forward _____ meeting you.", opts:["for","to","at","of"], ans:1 },
      { id:22, q:"He was absorbed _____ his work.", opts:["in","with","at","for"], ans:0 },
      { id:23, q:"The audience _____ large in number.", opts:["were","was","is","are"], ans:0 },
      { id:24, q:"She has _____ her homework.", opts:["done","did","do","does"], ans:0 },
      { id:25, q:"He is junior _____ me by two years.", opts:["than","to","from","of"], ans:1 },
    ]
  },
  {
    id: 5, title: "Mock Test 5", topic: "Idioms & Phrases",
    questions: [
      { id:1, q:"'A blessing in disguise' means:", opts:["A real blessing","Something good in a bad situation","A curse","Bad luck"], ans:1 },
      { id:2, q:"'Bite the bullet' means:", opts:["Endure pain bravely","Run away","Relax","Enjoy"], ans:0 },
      { id:3, q:"'Beat around the bush' means:", opts:["Talk directly","Avoid the main topic","Run fast","Enjoy life"], ans:1 },
      { id:4, q:"'Break a leg' means:", opts:["Good luck","Break something","Dance","Run"], ans:0 },
      { id:5, q:"'Costs an arm and a leg' means:", opts:["Very cheap","Very expensive","Free","Moderate"], ans:1 },
      { id:6, q:"'Hit the nail on the head' means:", opts:["Say exactly the right thing","Miss the point","Fail","Succeed accidentally"], ans:0 },
      { id:7, q:"'Under the weather' means:", opts:["Feeling sick","Happy","Excited","Outdoors"], ans:0 },
      { id:8, q:"'Piece of cake' means:", opts:["Very hard task","Very easy task","Boring task","Expensive task"], ans:1 },
      { id:9, q:"'Let the cat out of the bag' means:", opts:["Keep a secret","Reveal a secret","Find a cat","Ignore news"], ans:1 },
      { id:10, q:"'Once in a blue moon' means:", opts:["Very rarely","Very often","Every month","At night"], ans:0 },
      { id:11, q:"'Spill the beans' means:", opts:["Reveal a secret","Hide facts","Cook beans","Stay quiet"], ans:0 },
      { id:12, q:"'Pull someone's leg' means:", opts:["Joke with someone","Pull physically","Break leg","Help"], ans:0 },
      { id:13, q:"'Barking up the wrong tree' means:", opts:["Looking in the wrong place","Barking at a dog","Running fast","Looking correctly"], ans:0 },
      { id:14, q:"'Bite the dust' means:", opts:["Fail or die","Clean dust","Win a fight","Bite hard"], ans:0 },
      { id:15, q:"'Break the ice' means:", opts:["Start a conversation","Break ice block","Cause trouble","Freeze"], ans:0 },
      { id:16, q:"'Cut corners' means:", opts:["Do something quickly but poorly","Cut edges","Turn corner","Run fast"], ans:0 },
      { id:17, q:"'Hit the sack' means:", opts:["Go to sleep","Hit a bag","Work hard","Exercise"], ans:0 },
      { id:18, q:"'Kill two birds with one stone' means:", opts:["Achieve two goals at once","Kill birds","Throw stones","Fail twice"], ans:0 },
      { id:19, q:"'Let sleeping dogs lie' means:", opts:["Avoid past trouble","Let dogs sleep","Wake someone up","Cause trouble"], ans:0 },
      { id:20, q:"'On the fence' means:", opts:["Undecided","On a fence","Decided","Happy"], ans:0 },
      { id:21, q:"'Burning the midnight oil' means:", opts:["Working late at night","Burning an oil lamp","Waking early","Sleeping late"], ans:0 },
      { id:22, q:"'Raining cats and dogs' means:", opts:["Raining heavily","Raining with animals","Light drizzle","Sunny day"], ans:0 },
      { id:23, q:"'The ball is in your court' means:", opts:["It is your decision now","Playing ball","Running a court","Waiting"], ans:0 },
      { id:24, q:"'Bite off more than you can chew' means:", opts:["Take on more than you can handle","Eat too much","Be greedy for food","Work hard"], ans:0 },
      { id:25, q:"'A penny for your thoughts' means:", opts:["Asking for money","Asking what someone is thinking","Giving money","Sharing ideas"], ans:1 },
    ]
  },
  {
    id: 6, title: "Mock Test 6", topic: "One Word Substitution",
    questions: [
      { id:1, q:"One who loves books:", opts:["Bibliophile","Bibliophobe","Bibliomania","Biblioklept"], ans:0 },
      { id:2, q:"One who hates women:", opts:["Misanthrope","Misogynist","Misogamist","Misandrist"], ans:1 },
      { id:3, q:"One who knows many languages:", opts:["Polyglot","Bilingual","Monolingual","Linguist"], ans:0 },
      { id:4, q:"Science of coins:", opts:["Numismatics","Philately","Numismatology","Coinage"], ans:0 },
      { id:5, q:"Fear of water:", opts:["Hydrophobia","Xenophobia","Acrophobia","Claustrophobia"], ans:0 },
      { id:6, q:"One who believes in God:", opts:["Theist","Atheist","Agnostic","Deist"], ans:0 },
      { id:7, q:"One who does not believe in God:", opts:["Atheist","Theist","Agnostic","Deist"], ans:0 },
      { id:8, q:"Study of birds:", opts:["Ornithology","Entomology","Zoology","Botany"], ans:0 },
      { id:9, q:"One who walks in sleep:", opts:["Somniloquist","Somnambulist","Insomniac","Narcoleptic"], ans:1 },
      { id:10, q:"One who eats both plants and animals:", opts:["Omnivore","Herbivore","Carnivore","Insectivore"], ans:0 },
      { id:11, q:"Fear of heights:", opts:["Acrophobia","Claustrophobia","Agoraphobia","Hydrophobia"], ans:0 },
      { id:12, q:"One who looks on the bright side:", opts:["Optimist","Pessimist","Realist","Idealist"], ans:0 },
      { id:13, q:"One who looks on the dark side:", opts:["Pessimist","Optimist","Cynic","Realist"], ans:0 },
      { id:14, q:"Art of beautiful handwriting:", opts:["Calligraphy","Typography","Stenography","Lithography"], ans:0 },
      { id:15, q:"Science of heredity:", opts:["Genetics","Eugenics","Hereditary","Evolution"], ans:0 },
      { id:16, q:"Fear of crowds:", opts:["Agoraphobia","Claustrophobia","Xenophobia","Sociophobia"], ans:0 },
      { id:17, q:"One who is all-powerful:", opts:["Omnipotent","Omniscient","Omnipresent","Infinite"], ans:0 },
      { id:18, q:"Science of earthquakes:", opts:["Seismology","Geology","Volcanology","Tectonics"], ans:0 },
      { id:19, q:"One who repairs clocks:", opts:["Horologist","Jeweller","Mechanic","Electrician"], ans:0 },
      { id:20, q:"One who hates mankind:", opts:["Misanthrope","Misogynist","Philanthropist","Hermit"], ans:0 },
      { id:21, q:"Story of one's life written by oneself:", opts:["Autobiography","Biography","Memoir","Diary"], ans:0 },
      { id:22, q:"Science of the universe:", opts:["Astronomy","Cosmology","Astrophysics","Cosmography"], ans:1 },
      { id:23, q:"One who speaks many languages:", opts:["Polyglot","Bilingual","Multilingual","Linguist"], ans:0 },
      { id:24, q:"One who lives on flesh:", opts:["Carnivore","Herbivore","Omnivore","Insectivore"], ans:0 },
      { id:25, q:"Place where animals are kept:", opts:["Zoo","Aviary","Aquarium","Sanctuary"], ans:0 },
    ]
  },
  {
    id: 7, title: "Mock Test 7", topic: "Active & Passive Voice",
    questions: [
      { id:1, q:"Active: 'She writes a letter.' Passive:", opts:["A letter is written by her.","A letter was written by her.","A letter has been written by her.","A letter will be written by her."], ans:0 },
      { id:2, q:"Active: 'They are playing cricket.' Passive:", opts:["Cricket is being played by them.","Cricket was being played by them.","Cricket has been played by them.","Cricket is played by them."], ans:0 },
      { id:3, q:"Active: 'He has eaten the food.' Passive:", opts:["The food has been eaten by him.","The food was eaten by him.","The food is eaten by him.","The food had been eaten by him."], ans:0 },
      { id:4, q:"Passive: 'The book was written by him.' Active:", opts:["He wrote the book.","He writes the book.","He had written the book.","He has written the book."], ans:0 },
      { id:5, q:"Active: 'Open the door.' Passive:", opts:["Let the door be opened.","The door is opened.","The door was opened.","Door be opened."], ans:0 },
      { id:6, q:"Active: 'He will finish the work.' Passive:", opts:["The work will be finished by him.","The work is finished by him.","The work was finished by him.","The work has been finished by him."], ans:0 },
      { id:7, q:"Active: 'Who broke the window?' Passive:", opts:["By whom was the window broken?","Who was the window broken by?","Was the window broken by whom?","The window was broken by whom?"], ans:0 },
      { id:8, q:"Passive: 'Let the work be done.' Active:", opts:["Do the work.","Let them do the work.","Work should be done.","The work has been done."], ans:1 },
      { id:9, q:"Active: 'They had completed the project.' Passive:", opts:["The project had been completed by them.","The project was completed by them.","The project has been completed by them.","The project will be completed by them."], ans:0 },
      { id:10, q:"Active: 'She is singing a song.' Passive:", opts:["A song is being sung by her.","A song was being sung by her.","A song has been sung by her.","A song is sung by her."], ans:0 },
      { id:11, q:"Passive to Active: 'A mistake was made by him.'", opts:["He made a mistake.","He makes a mistake.","He had made a mistake.","He has made a mistake."], ans:0 },
      { id:12, q:"Active: 'Do it now.' Passive:", opts:["Let it be done now.","It is done now.","It was done now.","It should be done."], ans:0 },
      { id:13, q:"Active: 'She teaches English.' Passive:", opts:["English is taught by her.","English was taught by her.","English has been taught by her.","English will be taught by her."], ans:0 },
      { id:14, q:"Active: 'I saw him.' Passive:", opts:["He was seen by me.","He is seen by me.","He has been seen by me.","He had been seen by me."], ans:0 },
      { id:15, q:"Active: 'He is reading the book.' Passive:", opts:["The book is being read by him.","The book was read by him.","The book is read by him.","The book has been read by him."], ans:0 },
      { id:16, q:"Active: 'They will build a bridge.' Passive:", opts:["A bridge will be built by them.","A bridge is built by them.","A bridge was built by them.","A bridge has been built by them."], ans:0 },
      { id:17, q:"Active: 'She has written a poem.' Passive:", opts:["A poem has been written by her.","A poem was written by her.","A poem is written by her.","A poem will be written by her."], ans:0 },
      { id:18, q:"Passive: 'He was bitten by a dog.' Active:", opts:["A dog bit him.","A dog bites him.","A dog has bitten him.","A dog will bite him."], ans:0 },
      { id:19, q:"Active: 'The teacher punished the student.' Passive:", opts:["The student was punished by the teacher.","The student is punished by the teacher.","The student has been punished by teacher.","The student had been punished by teacher."], ans:0 },
      { id:20, q:"Active: 'Please help me.' Passive:", opts:["You are requested to help me.","Help me please.","You are asked for helping.","I am helped by you."], ans:0 },
      { id:21, q:"Active: 'Who has done this?' Passive:", opts:["By whom has this been done?","Who has done this?","This was done by whom?","By whom this has been done?"], ans:0 },
      { id:22, q:"Passive: 'The letter is written by me.' Active:", opts:["I write the letter.","I am writing the letter.","I wrote the letter.","I have written the letter."], ans:0 },
      { id:23, q:"Active: 'She bought a dress.' Passive:", opts:["A dress was bought by her.","A dress is bought by her.","A dress has been bought by her.","A dress will be bought by her."], ans:0 },
      { id:24, q:"Active: 'They are making a film.' Passive:", opts:["A film is being made by them.","A film was being made by them.","A film has been made by them.","A film will be made by them."], ans:0 },
      { id:25, q:"Passive: 'The cake was eaten by the children.' Active:", opts:["The children ate the cake.","The children eat the cake.","The children have eaten the cake.","The children had eaten the cake."], ans:0 },
    ]
  },
  {
    id: 8, title: "Mock Test 8", topic: "Direct & Indirect Speech",
    questions: [
      { id:1, q:"'I am happy,' she said. Indirect:", opts:["She said that she is happy.","She said that she was happy.","She said that she has been happy.","She says that she was happy."], ans:1 },
      { id:2, q:"'Do you know him?' he asked me. Indirect:", opts:["He asked me if I knew him.","He asked me that did I know him.","He asked me if I know him.","He asked me whether I had known him."], ans:0 },
      { id:3, q:"He said, 'I will come tomorrow.' Indirect:", opts:["He said that he would come the next day.","He said that he will come tomorrow.","He said that he came the next day.","He told that he would come the next day."], ans:0 },
      { id:4, q:"'Don't make noise,' the teacher said. Indirect:", opts:["The teacher told not to make noise.","The teacher asked them not to make noise.","The teacher told that don't make noise.","The teacher ordered that noise not to be made."], ans:1 },
      { id:5, q:"'What are you doing?' she asked. Indirect:", opts:["She asked what I was doing.","She asked what was I doing.","She asked what I am doing.","She asked what had I been doing."], ans:0 },
      { id:6, q:"He said, 'I was reading.' Indirect:", opts:["He said that he had been reading.","He said that he was reading.","He said that he had read.","He said he is reading."], ans:0 },
      { id:7, q:"'Have you done your work?' he asked. Indirect:", opts:["He asked if I had done my work.","He asked if I have done my work.","He asked that had I done my work.","He asked whether I did my work."], ans:0 },
      { id:8, q:"She said, 'I go to school daily.' Indirect:", opts:["She said that she goes to school daily.","She said that she went to school daily.","She says that she goes to school daily.","She said that she had gone to school daily."], ans:1 },
      { id:9, q:"'Please help me,' he said. Indirect:", opts:["He requested to help him.","He said to please help him.","He requested them to help him.","He told to help him."], ans:2 },
      { id:10, q:"'Bravo! You have done well,' he said. Indirect:", opts:["He exclaimed that he had done well.","He said bravo and that he had done well.","He praised him saying that he had done well.","He exclaimed with joy that he had done well."], ans:3 },
      { id:11, q:"He said, 'I can swim.' Indirect:", opts:["He said that he could swim.","He said that he can swim.","He told that he could swim.","He said that he was able to swim."], ans:0 },
      { id:12, q:"'Where do you live?' she asked. Indirect:", opts:["She asked where I lived.","She asked where did I live.","She asked where I live.","She asked where had I lived."], ans:0 },
      { id:13, q:"He said, 'I may come.' Indirect:", opts:["He said that he might come.","He said that he may come.","He said that he could come.","He said that he shall come."], ans:0 },
      { id:14, q:"'Shut the door,' he said. Indirect:", opts:["He told to shut the door.","He ordered to shut the door.","He told him to shut the door.","He commanded him to shut the door."], ans:2 },
      { id:15, q:"She said, 'I will be there.' Indirect:", opts:["She said that she would be there.","She said that she will be there.","She said that she had been there.","She told that she would be there."], ans:0 },
      { id:16, q:"He asked, 'Are you coming?' Indirect:", opts:["He asked if I was coming.","He asked if I am coming.","He asked whether I come.","He asked that was I coming."], ans:0 },
      { id:17, q:"'I have finished,' she said. Indirect:", opts:["She said that she had finished.","She said that she finished.","She said that she has finished.","She told that she finishes."], ans:0 },
      { id:18, q:"He said, 'It rained yesterday.' Indirect:", opts:["He said that it had rained the previous day.","He said that it rained the day before.","He said that it had rained the day before.","He said that it rains yesterday."], ans:2 },
      { id:19, q:"'What is your name?' he asked. Indirect:", opts:["He asked what my name was.","He asked what was my name.","He asked what is my name.","He asked about my name."], ans:0 },
      { id:20, q:"'Let us go,' he said. Indirect:", opts:["He proposed that they should go.","He said let us go.","He told that they go.","He suggested that they go."], ans:0 },
      { id:21, q:"She said, 'I saw him.' Indirect:", opts:["She said that she had seen him.","She said that she saw him.","She said that she has seen him.","She told that she had seen him."], ans:0 },
      { id:22, q:"'Hurrah! We won!' he said. Indirect:", opts:["He exclaimed with joy that they had won.","He said hurrah they won.","He exclaimed that they won.","He said with joy that they win."], ans:0 },
      { id:23, q:"He said, 'I must go.' Indirect:", opts:["He said that he had to go.","He said that he must go.","He told that he must go.","He said that he should go."], ans:0 },
      { id:24, q:"She asked, 'Can you help me?' Indirect:", opts:["She asked if I could help her.","She asked whether I can help her.","She asked if I helped her.","She asked that could I help her."], ans:0 },
      { id:25, q:"'Don't touch it,' he said to me. Indirect:", opts:["He told me not to touch it.","He said to me not to touch it.","He warned me not to touch it.","He told me that I should not touch it."], ans:0 },
    ]
  },
  {
    id: 9, title: "Mock Test 9", topic: "Tenses",
    questions: [
      { id:1, q:"She _____ the work since morning. (Present Perfect Continuous)", opts:["is doing","has been doing","was doing","had been doing"], ans:1 },
      { id:2, q:"By the time he arrived, she _____ already left.", opts:["had","has","have","was"], ans:0 },
      { id:3, q:"I _____ to London next week. (Future Simple)", opts:["go","went","will go","am going"], ans:2 },
      { id:4, q:"He _____ cricket when it rained. (Past Continuous)", opts:["plays","played","was playing","had played"], ans:2 },
      { id:5, q:"They _____ here for five years now. (Present Perfect)", opts:["lived","have lived","are living","was living"], ans:1 },
      { id:6, q:"She _____ a letter when I visited her. (Past Continuous)", opts:["writes","wrote","was writing","had written"], ans:2 },
      { id:7, q:"I _____ him since last year. (Present Perfect)", opts:["knew","know","have known","had known"], ans:2 },
      { id:8, q:"The movie _____ by the time we arrived. (Past Perfect)", opts:["finished","has finished","had finished","was finishing"], ans:2 },
      { id:9, q:"She _____ daily. (Simple Present)", opts:["walks","walk","is walking","has walked"], ans:0 },
      { id:10, q:"He _____ since morning. (Present Perfect Continuous)", opts:["sleeps","slept","has been sleeping","was sleeping"], ans:2 },
      { id:11, q:"They _____ when we arrived. (Past Perfect Continuous)", opts:["work","had been working","have worked","worked"], ans:1 },
      { id:12, q:"The train _____ when I reach the station. (Future Perfect)", opts:["will have left","will leave","had left","is leaving"], ans:0 },
      { id:13, q:"He _____ in this company for 10 years. (Present Perfect)", opts:["works","worked","has worked","had worked"], ans:2 },
      { id:14, q:"I _____ him tomorrow. (Simple Future)", opts:["meet","met","will meet","have met"], ans:2 },
      { id:15, q:"She _____ before I called. (Past Perfect)", opts:["left","leaves","had left","has left"], ans:2 },
      { id:16, q:"By next year, I _____ my degree. (Future Perfect)", opts:["will have completed","will complete","have completed","complete"], ans:0 },
      { id:17, q:"They _____ football every day. (Simple Present)", opts:["play","plays","is playing","has played"], ans:0 },
      { id:18, q:"He _____ when I entered. (Past Continuous)", opts:["sleeps","was sleeping","slept","has slept"], ans:1 },
      { id:19, q:"I _____ this song before. (Present Perfect Negative)", opts:["never heard","have never heard","had never heard","never hear"], ans:1 },
      { id:20, q:"She _____ for an hour. (Present Perfect Continuous)", opts:["cried","has cried","has been crying","had been crying"], ans:2 },
      { id:21, q:"He has already written the letter. (Correct form)", opts:["has/written","had/written","is/writing","has/wrote"], ans:0 },
      { id:22, q:"They _____ studying all night. (Past Perfect Continuous)", opts:["had been studying","were studying","have been studying","studied"], ans:0 },
      { id:23, q:"I _____ a doctor when I grow up. (Simple Future)", opts:["become","became","will become","am becoming"], ans:2 },
      { id:24, q:"She _____ the piano since childhood. (Present Perfect Continuous)", opts:["plays","has been playing","played","had played"], ans:1 },
      { id:25, q:"By tomorrow, he _____ the book. (Future Perfect)", opts:["will have finished","will finish","finishes","has finished"], ans:0 },
    ]
  },
  {
    id: 10, title: "Mock Test 10", topic: "Articles & Prepositions",
    questions: [
      { id:1, q:"_____ Himalayas are in the north.", opts:["A","An","The","No article"], ans:2 },
      { id:2, q:"He is _____ honest man.", opts:["a","an","the","no article"], ans:1 },
      { id:3, q:"She plays _____ piano.", opts:["a","an","the","no article"], ans:2 },
      { id:4, q:"_____ gold is a precious metal.", opts:["A","An","The","No article"], ans:3 },
      { id:5, q:"He is _____ European.", opts:["a","an","the","no article"], ans:0 },
      { id:6, q:"He died _____ cancer.", opts:["from","of","by","with"], ans:1 },
      { id:7, q:"She is good _____ English.", opts:["in","at","on","for"], ans:1 },
      { id:8, q:"I agree _____ you.", opts:["with","to","on","about"], ans:0 },
      { id:9, q:"She is married _____ a doctor.", opts:["with","to","by","for"], ans:1 },
      { id:10, q:"He apologised _____ his mistake.", opts:["for","about","at","to"], ans:0 },
      { id:11, q:"I am proud _____ you.", opts:["of","for","about","at"], ans:0 },
      { id:12, q:"He is afraid _____ dogs.", opts:["of","from","with","at"], ans:0 },
      { id:13, q:"She insisted _____ going.", opts:["on","for","at","in"], ans:0 },
      { id:14, q:"He is fond _____ music.", opts:["of","with","for","about"], ans:0 },
      { id:15, q:"I believe _____ God.", opts:["in","at","on","to"], ans:0 },
      { id:16, q:"She is angry _____ me.", opts:["with","at","on","for"], ans:1 },
      { id:17, q:"He succeeded _____ his effort.", opts:["by","in","through","with"], ans:1 },
      { id:18, q:"She has a taste _____ art.", opts:["for","in","of","at"], ans:2 },
      { id:19, q:"He was born _____ Monday.", opts:["in","at","on","by"], ans:2 },
      { id:20, q:"I am looking forward _____ seeing you.", opts:["to","for","at","about"], ans:0 },
      { id:21, q:"She is capable _____ doing this.", opts:["for","of","in","about"], ans:1 },
      { id:22, q:"He is familiar _____ the place.", opts:["to","with","of","in"], ans:1 },
      { id:23, q:"She suffers _____ asthma.", opts:["from","with","of","by"], ans:0 },
      { id:24, q:"He is responsible _____ the delay.", opts:["for","of","about","at"], ans:0 },
      { id:25, q:"He was jealous _____ his brother.", opts:["of","from","at","about"], ans:0 },
    ]
  },
  {
    id: 11, title: "Mock Test 11", topic: "Vocabulary — Word Meanings",
    questions: [
      { id:1, q:"GARRULOUS means:", opts:["Silent","Talkative","Shy","Humble"], ans:1 },
      { id:2, q:"MENDACIOUS means:", opts:["Truthful","Lying","Brave","Lazy"], ans:1 },
      { id:3, q:"PERFIDIOUS means:", opts:["Loyal","Treacherous","Honest","Kind"], ans:1 },
      { id:4, q:"SYCOPHANT means:", opts:["Flatterer","Critic","Leader","Enemy"], ans:0 },
      { id:5, q:"RECALCITRANT means:", opts:["Obedient","Defiant","Cooperative","Humble"], ans:1 },
      { id:6, q:"DIFFIDENT means:", opts:["Confident","Shy/Timid","Brave","Bold"], ans:1 },
      { id:7, q:"INCORRIGIBLE means:", opts:["Reformable","Unreformable","Honest","Obedient"], ans:1 },
      { id:8, q:"QUERULOUS means:", opts:["Cheerful","Complaining","Silent","Brave"], ans:1 },
      { id:9, q:"BELLICOSE means:", opts:["Peaceful","Warlike","Timid","Friendly"], ans:1 },
      { id:10, q:"SANGUINE means:", opts:["Pessimistic","Optimistic","Sad","Angry"], ans:1 },
      { id:11, q:"OBDURATE means:", opts:["Flexible","Stubborn","Soft","Kind"], ans:1 },
      { id:12, q:"VOCIFEROUS means:", opts:["Quiet","Loud/Clamorous","Shy","Timid"], ans:1 },
      { id:13, q:"PETULANT means:", opts:["Cheerful","Irritable","Calm","Happy"], ans:1 },
      { id:14, q:"INSOLENT means:", opts:["Polite","Rude","Shy","Kind"], ans:1 },
      { id:15, q:"TRUCULENT means:", opts:["Peaceable","Aggressive","Gentle","Shy"], ans:1 },
      { id:16, q:"PENITENT means:", opts:["Regretful","Happy","Proud","Angry"], ans:0 },
      { id:17, q:"IMPUDENT means:", opts:["Respectful","Cheeky/Rude","Shy","Kind"], ans:1 },
      { id:18, q:"SULLEN means:", opts:["Cheerful","Morose","Excited","Talkative"], ans:1 },
      { id:19, q:"ZEALOT means:", opts:["Fanatic","Atheist","Leader","Poet"], ans:0 },
      { id:20, q:"LOQUACIOUS means:", opts:["Silent","Talkative","Shy","Reserved"], ans:1 },
      { id:21, q:"SANCTIMONIOUS means:", opts:["Humble","Self-righteous","Kind","Honest"], ans:1 },
      { id:22, q:"VACILLATE means:", opts:["Be firm","Waver","Decide","Proceed"], ans:1 },
      { id:23, q:"EQUIVOCAL means:", opts:["Clear","Ambiguous","Simple","Direct"], ans:1 },
      { id:24, q:"PERSPICACIOUS means:", opts:["Unwise","Shrewd/Perceptive","Lazy","Careless"], ans:1 },
      { id:25, q:"RECONDITE means:", opts:["Well-known","Obscure/Complex","Simple","Famous"], ans:1 },
    ]
  },
  {
    id: 12, title: "Mock Test 12", topic: "Modals & Grammar",
    questions: [
      { id:1, q:"'You _____ obey your parents.' (obligation)", opts:["should","must","can","will"], ans:1 },
      { id:2, q:"'If it rains, I _____ stay home.' (real condition)", opts:["will","would","shall","should"], ans:0 },
      { id:3, q:"'She _____ speak five languages.' (ability)", opts:["may","might","can","must"], ans:2 },
      { id:4, q:"'You _____ smoke here.' (prohibition)", opts:["mustn't","shouldn't","can't","won't"], ans:0 },
      { id:5, q:"'He _____ be at home now.' (possibility)", opts:["can","may","might","must"], ans:2 },
      { id:6, q:"'If I were rich, I _____ travel the world.' (hypothetical)", opts:["will","would","can","could"], ans:1 },
      { id:7, q:"'You _____ see a doctor.' (advice)", opts:["must","should","shall","will"], ans:1 },
      { id:8, q:"'He _____ be ill; he looks pale.' (deduction)", opts:["must","should","can","may"], ans:0 },
      { id:9, q:"'I _____ rather stay than go.' (preference)", opts:["would","will","should","shall"], ans:0 },
      { id:10, q:"'_____ I come in?' (polite request)", opts:["Can","May","Shall","Would"], ans:1 },
      { id:11, q:"'She _____ be sleeping now.' (probability)", opts:["must","may","can","will"], ans:1 },
      { id:12, q:"'He _____ have left early.' (past possibility)", opts:["may","might","must","would"], ans:1 },
      { id:13, q:"'If I study hard, I _____ pass.' (likely result)", opts:["will","would","shall","should"], ans:0 },
      { id:14, q:"'You _____ do this right now.' (no obligation)", opts:["need not","must not","cannot","should not"], ans:0 },
      { id:15, q:"'I wish I _____ fly.' (wish)", opts:["could","can","would","should"], ans:0 },
      { id:16, q:"'He _____ have done it.' (past ability)", opts:["could","can","would","should"], ans:0 },
      { id:17, q:"Correct sentence:", opts:["She have gone to school.","She has gone to school.","She had go to school yesterday.","She goes to school yesterday."], ans:1 },
      { id:18, q:"Correct comparative: 'Ram is the _____ of the two brothers.'", opts:["tallest","more tall","taller","most tall"], ans:2 },
      { id:19, q:"Correct: 'He is not only intelligent _____ hardworking.'", opts:["but also","but as well","as well as","and also"], ans:0 },
      { id:20, q:"Fill: 'We should refrain _____ using bad language.'", opts:["for","from","at","with"], ans:1 },
      { id:21, q:"Spot error: 'The teacher, as well as students, are present.'", opts:["is present","was present","have been present","No error"], ans:0 },
      { id:22, q:"Correct sentence:", opts:["He has been to Paris last year.","He went to Paris last year.","He has gone to Paris last year.","He had been going to Paris last year."], ans:1 },
      { id:23, q:"Fill: 'She is _____ honour to her family.'", opts:["a","an","the","no article"], ans:1 },
      { id:24, q:"Identify: future perfect tense", opts:["She will have finished by then.","She will finish by then.","She finishes by then.","She will be finishing by then."], ans:0 },
      { id:25, q:"Correct: 'He is good _____ heart.'", opts:["in","at","of","by"], ans:0 },
    ]
  },
  {
    id: 13, title: "Mock Test 13", topic: "Comprehension — Inference I",
    questions: [
      { id:1, q:"'Prolific' most nearly means:", opts:["Lazy","Productive","Quiet","Harmful"], ans:1 },
      { id:2, q:"'Ardent' most nearly means:", opts:["Passionate","Cold","Lazy","Slow"], ans:0 },
      { id:3, q:"'Skeptical' most nearly means:", opts:["Trusting","Doubtful","Happy","Sad"], ans:1 },
      { id:4, q:"'Tenacious' most nearly means:", opts:["Stubborn/Persistent","Weak","Careless","Short"], ans:0 },
      { id:5, q:"'Benevolent' most nearly means:", opts:["Kind/Generous","Cruel","Lazy","Proud"], ans:0 },
      { id:6, q:"'Eloquent' most nearly means:", opts:["Articulate","Silent","Confused","Angry"], ans:0 },
      { id:7, q:"'Frugal' most nearly means:", opts:["Wasteful","Thrifty","Rich","Proud"], ans:1 },
      { id:8, q:"'Inquisitive' most nearly means:", opts:["Curious","Disinterested","Lazy","Angry"], ans:0 },
      { id:9, q:"'Serene' most nearly means:", opts:["Calm","Angry","Loud","Sad"], ans:0 },
      { id:10, q:"'Audacious' most nearly means:", opts:["Bold/Daring","Timid","Lazy","Cautious"], ans:0 },
      { id:11, q:"'Prudent' most nearly means:", opts:["Wise/Careful","Foolish","Rash","Careless"], ans:0 },
      { id:12, q:"'Lethargic' most nearly means:", opts:["Energetic","Sluggish","Fast","Happy"], ans:1 },
      { id:13, q:"'Exuberant' most nearly means:", opts:["Enthusiastic","Dull","Sad","Quiet"], ans:0 },
      { id:14, q:"'Candid' most nearly means:", opts:["Honest/Frank","Deceptive","Shy","Rude"], ans:0 },
      { id:15, q:"'Aloof' most nearly means:", opts:["Distant/Detached","Friendly","Warm","Caring"], ans:0 },
      { id:16, q:"'Zealous' most nearly means:", opts:["Enthusiastic","Lazy","Sad","Quiet"], ans:0 },
      { id:17, q:"'Ambivalent' most nearly means:", opts:["Having mixed feelings","Certain","Happy","Angry"], ans:0 },
      { id:18, q:"'Vivacious' most nearly means:", opts:["Lively","Dull","Lazy","Quiet"], ans:0 },
      { id:19, q:"'Stoic' most nearly means:", opts:["Enduring/Unemotional","Emotional","Expressive","Weak"], ans:0 },
      { id:20, q:"'Gregarious' most nearly means:", opts:["Sociable","Reserved","Quiet","Shy"], ans:0 },
      { id:21, q:"'Pompous' most nearly means:", opts:["Arrogant","Humble","Shy","Kind"], ans:0 },
      { id:22, q:"'Wary' most nearly means:", opts:["Cautious","Reckless","Careless","Bold"], ans:0 },
      { id:23, q:"'Magnanimous' most nearly means:", opts:["Generous","Mean","Selfish","Proud"], ans:0 },
      { id:24, q:"'Nonchalant' most nearly means:", opts:["Indifferent/Casual","Worried","Excited","Angry"], ans:0 },
      { id:25, q:"'Fastidious' most nearly means:", opts:["Very particular","Careless","Lazy","Easy-going"], ans:0 },
    ]
  },
  {
    id: 14, title: "Mock Test 14", topic: "Comprehension — Inference II",
    questions: [
      { id:1, q:"If a passage says 'He was taciturn at the meeting,' it means he:", opts:["Spoke a lot","Was quiet/reserved","Was angry","Was happy"], ans:1 },
      { id:2, q:"'The project was shelved.' This means:", opts:["Completed successfully","Postponed/cancelled","Still ongoing","Presented well"], ans:1 },
      { id:3, q:"'He was at his wit's end.' This means:", opts:["Had lots of ideas","Was confused/exhausted","Was happy","Had given up"], ans:1 },
      { id:4, q:"'She bit the bullet.' This means:", opts:["Gave up","Endured pain bravely","Ran away","Smiled"], ans:1 },
      { id:5, q:"'He turned over a new leaf.' This means:", opts:["Changed habits for the better","Turned pages","Ran away","Was lazy"], ans:0 },
      { id:6, q:"'They buried the hatchet.' This means:", opts:["Made peace","Started a fight","Hid a weapon","Argued more"], ans:0 },
      { id:7, q:"'He is skating on thin ice.' He is:", opts:["In a safe situation","In a risky situation","On ice","Skating well"], ans:1 },
      { id:8, q:"'She took it with a pinch of salt.' She:", opts:["Trusted it fully","Was skeptical","Was excited","Was angry"], ans:1 },
      { id:9, q:"'He was over the moon.' He was:", opts:["Very happy","Very sad","On the moon","Surprised"], ans:0 },
      { id:10, q:"'They called it a day.' They:", opts:["Ended their work for the day","Disagreed","Left the meeting","Called someone"], ans:0 },
      { id:11, q:"'The meeting was a red herring.' It was:", opts:["Very important","A distraction/irrelevant","A summary","Helpful"], ans:1 },
      { id:12, q:"'She stole the show.' She:", opts:["Made an error","Performed brilliantly","Stole something","Was shy"], ans:1 },
      { id:13, q:"'He was in hot water.' He was:", opts:["In trouble","Very comfortable","In hot weather","Cooking"], ans:0 },
      { id:14, q:"'She went the extra mile.' She:", opts:["Made minimal effort","Made extra effort","Walked far","Stopped working"], ans:1 },
      { id:15, q:"'The plan went south.' The plan:", opts:["Succeeded","Failed/went wrong","Was cancelled","Was approved"], ans:1 },
      { id:16, q:"'He took the bull by the horns.' He:", opts:["Faced the problem boldly","Was scared","Avoided it","Was confused"], ans:0 },
      { id:17, q:"'She was on the fence.' She was:", opts:["Undecided","Had decided","Was confident","Was happy"], ans:0 },
      { id:18, q:"'He pulled strings.' He:", opts:["Used influence/connections","Played a string instrument","Was a musician","Was honest"], ans:0 },
      { id:19, q:"'The idea took off.' The idea:", opts:["Was rejected","Became popular/successful","Was ignored","Was cancelled"], ans:1 },
      { id:20, q:"'He spilled the beans.' He:", opts:["Revealed a secret","Spilled a drink","Told a joke","Kept quiet"], ans:0 },
      { id:21, q:"'Lethal weapon' means:", opts:["Harmless weapon","Deadly weapon","Blunt weapon","Safe weapon"], ans:1 },
      { id:22, q:"'Cogent argument' means:", opts:["Weak argument","Convincing argument","Funny argument","Long argument"], ans:1 },
      { id:23, q:"'He has acumen for business.' Acumen means:", opts:["Lack of skill","Keen insight/skill","Laziness","Sadness"], ans:1 },
      { id:24, q:"'The decision was irrevocable.' This means:", opts:["It could be changed","It could not be changed","It was wrong","It was right"], ans:1 },
      { id:25, q:"'An ephemeral moment' means:", opts:["A permanent moment","A fleeting/brief moment","An eternal moment","A lasting moment"], ans:1 },
    ]
  },
  {
    id: 15, title: "Mock Test 15", topic: "Narration & Voice",
    questions: [
      { id:1, q:"Identify: 'The letter was posted by him.'", opts:["Active Voice","Passive Voice","Direct Speech","Indirect Speech"], ans:1 },
      { id:2, q:"Identify: 'She is baking a cake.'", opts:["Active Voice","Passive Voice","Direct Speech","Indirect Speech"], ans:0 },
      { id:3, q:"Change voice: 'People speak English everywhere.'", opts:["English is spoken everywhere.","English was spoken everywhere.","English had been spoken everywhere.","English is being spoken everywhere."], ans:0 },
      { id:4, q:"Change voice: 'The police arrested the criminal.'", opts:["The criminal was arrested by police.","The criminal is arrested by police.","The criminal has been arrested by police.","The criminal had been arrested by police."], ans:0 },
      { id:5, q:"Change narration: He said, 'I am tired.'", opts:["He said that he was tired.","He said that he is tired.","He said that he has been tired.","He says that he was tired."], ans:0 },
      { id:6, q:"Change narration: She said, 'I will help you.'", opts:["She said that she would help me.","She said that she will help me.","She said that she helped me.","She said that she had helped me."], ans:0 },
      { id:7, q:"Identify tense: 'They have been working since morning.'", opts:["Simple Present","Present Perfect","Present Perfect Continuous","Past Continuous"], ans:2 },
      { id:8, q:"Change narration: 'Come in,' she said.", opts:["She told to come in.","She invited to come in.","She asked to come in.","She commanded to come in."], ans:2 },
      { id:9, q:"Change voice: 'He teaches us grammar.'", opts:["We are taught grammar by him.","We have been taught grammar by him.","Grammar is taught to us by him.","Grammar is being taught by him."], ans:2 },
      { id:10, q:"Change narration: He said, 'I went there.'", opts:["He said that he had gone there.","He said that he went there.","He said that he was going there.","He told that he had gone there."], ans:0 },
      { id:11, q:"Change voice: 'Someone has stolen my wallet.'", opts:["My wallet has been stolen.","My wallet was stolen.","My wallet is being stolen.","Someone stole my wallet."], ans:0 },
      { id:12, q:"Change narration: 'What is your name?' she asked.", opts:["She asked what my name was.","She asked what is my name.","She asked about my name.","She inquired about my name."], ans:0 },
      { id:13, q:"Change voice: 'The manager signed the letter.'", opts:["The letter was signed by the manager.","The letter is signed by manager.","The letter had been signed by manager.","The letter has been signed by manager."], ans:0 },
      { id:14, q:"Change narration: 'Do not make noise,' teacher said.", opts:["Teacher told not to make noise.","Teacher forbade from making noise.","Teacher asked them not to make noise.","Teacher ordered that they don't make noise."], ans:2 },
      { id:15, q:"Change voice: 'They are renovating the office.'", opts:["The office is being renovated by them.","The office was renovated by them.","The office has been renovated by them.","The office will be renovated by them."], ans:0 },
      { id:16, q:"Identify tense: 'He had eaten before she came.'", opts:["Simple Past","Present Perfect","Past Perfect","Past Continuous"], ans:2 },
      { id:17, q:"Identify: 'He told me not to go there.'", opts:["Direct Speech","Indirect Speech","Active Voice","Passive Voice"], ans:1 },
      { id:18, q:"Change voice: 'She has written a letter.'", opts:["A letter has been written by her.","A letter was written by her.","A letter is written by her.","A letter will be written by her."], ans:0 },
      { id:19, q:"Change narration: He said, 'I can drive.'", opts:["He said that he could drive.","He said that he can drive.","He told that he could drive.","He said he is driving."], ans:0 },
      { id:20, q:"Identify tense: 'I will have finished by then.'", opts:["Simple Future","Future Perfect","Future Continuous","Present Perfect"], ans:1 },
      { id:21, q:"Change voice: 'Children love sweets.'", opts:["Sweets are loved by children.","Sweets were loved by children.","Sweets have been loved by children.","Sweets will be loved by children."], ans:0 },
      { id:22, q:"Identify voice: 'Are you being helped?'", opts:["Active Voice","Passive Voice","Both","Interrogative passive"], ans:3 },
      { id:23, q:"Change narration: He said, 'I was playing.'", opts:["He said that he had been playing.","He said that he was playing.","He said that he had played.","He said he is playing."], ans:0 },
      { id:24, q:"Change voice: 'She will complete the work.'", opts:["The work will be completed by her.","The work will completed by her.","The work is completed by her.","The work was completed by her."], ans:0 },
      { id:25, q:"Identify: 'By whom was this done?'", opts:["Active Voice","Passive Interrogative","Direct Speech","Indirect Speech"], ans:1 },
    ]
  },
  {
    id: 16, title: "Mock Test 16", topic: "Cloze Test",
    questions: [
      { id:1, q:"Although he was tired, he _____ working.", opts:["stopped","kept","ceased","quit"], ans:1 },
      { id:2, q:"The committee _____ unable to reach a decision.", opts:["was","were","has been","had been"], ans:0 },
      { id:3, q:"She was so _____ that everyone liked her.", opts:["charming","ugly","boring","shy"], ans:0 },
      { id:4, q:"He has been _____ here for five years.", opts:["living","live","lived","lives"], ans:0 },
      { id:5, q:"No sooner did he leave _____ it started raining.", opts:["than","when","then","as"], ans:0 },
      { id:6, q:"The book _____ on the table since morning.", opts:["has been lying","is lying","was lying","lay"], ans:0 },
      { id:7, q:"He is the kind of person _____ never gives up.", opts:["who","which","whose","whom"], ans:0 },
      { id:8, q:"They reached home safe and _____.", opts:["sound","sounds","sounding","soundly"], ans:3 },
      { id:9, q:"He was _____ of his achievement.", opts:["proud","shame","afraid","jealous"], ans:0 },
      { id:10, q:"She could _____ speak after the shock.", opts:["hardly","mostly","easily","freely"], ans:0 },
      { id:11, q:"The news _____ received with joy.", opts:["was","were","is","had"], ans:0 },
      { id:12, q:"He not only sings _____ also dances.", opts:["but","or","and","yet"], ans:0 },
      { id:13, q:"The sooner you start, the _____ you finish.", opts:["sooner","faster","quicker","earlier"], ans:0 },
      { id:14, q:"She is _____ than her sister.", opts:["taller","tall","tallest","much tall"], ans:0 },
      { id:15, q:"He was _____ to tears by the story.", opts:["moved","brought","reduced","provoked"], ans:0 },
      { id:16, q:"I am looking forward _____ meeting you.", opts:["to","for","at","of"], ans:0 },
      { id:17, q:"He was _____ with praise by his teacher.", opts:["loaded","showered","covered","filled"], ans:1 },
      { id:18, q:"The thief was caught _____ the act.", opts:["in","on","at","by"], ans:0 },
      { id:19, q:"It is no _____ crying over spilt milk.", opts:["use","good","point","need"], ans:0 },
      { id:20, q:"He is neither tall _____ short.", opts:["nor","or","and","but"], ans:0 },
      { id:21, q:"The harder you work, _____ you succeed.", opts:["more the","the more","most","much more"], ans:1 },
      { id:22, q:"She is as _____ as a fox.", opts:["clever","dull","sharp","slow"], ans:0 },
      { id:23, q:"He _____ not have done this.", opts:["should","could","would","might"], ans:0 },
      { id:24, q:"She is _____ to singing since childhood.", opts:["used","devoted","addicted","accustomed"], ans:3 },
      { id:25, q:"I prefer _____ at home to going out.", opts:["staying","stay","to stay","stayed"], ans:0 },
    ]
  },
  {
    id: 17, title: "Mock Test 17", topic: "Ordering of Sentences",
    questions: [
      { id:1, q:"Correct sentence from: always/he/late/comes", opts:["He always comes late.","He comes always late.","Always he comes late.","He late always comes."], ans:0 },
      { id:2, q:"Correct sentence:", opts:["She have gone to school.","She has gone to school.","She had go to school yesterday.","She goes to school yesterday."], ans:1 },
      { id:3, q:"Correct: 'No sooner did he arrive _____ it rained.'", opts:["than","when","then","while"], ans:0 },
      { id:4, q:"Correct sentence:", opts:["Despite of the rain, he went out.","Despite the rain, he went out.","Despite of rain, he went out.","Despite from the rain, he went out."], ans:1 },
      { id:5, q:"Correct sentence:", opts:["He is more cleverer than his brother.","He is cleverer than his brother.","He is more clever from his brother.","He is much clever than his brother."], ans:1 },
      { id:6, q:"Correct passive: 'She will complete the work.'", opts:["The work will be completed by her.","The work will completed by her.","The work is completed by her.","The work was completed by her."], ans:0 },
      { id:7, q:"Correct reported speech: 'Come here,' he said to me.", opts:["He told me to come there.","He said to come here.","He told to me come there.","He said that come here."], ans:0 },
      { id:8, q:"Correct: 'He had better _____ now.'", opts:["to leave","leave","leaving","left"], ans:1 },
      { id:9, q:"Correct comparative: 'Ram is the _____ of the two brothers.'", opts:["tallest","more tall","taller","most tall"], ans:2 },
      { id:10, q:"Correct sentence:", opts:["Scarcely had he arrived than it rained.","Scarcely had he arrived when it rained.","Scarcely he had arrived when it rained.","Scarcely had he arrived as it rained."], ans:1 },
      { id:11, q:"Correct: 'Unless you don't work hard, you fail.'", opts:["Unless you work hard, you will fail.","Unless you don't fail, work hard.","If you don't work hard, you won't fail.","No error"], ans:0 },
      { id:12, q:"Correct indirect speech: 'I am happy,' she said.", opts:["She said that she was happy.","She said that she is happy.","She said that she has been happy.","She says that she was happy."], ans:0 },
      { id:13, q:"Correct: 'He is not only intelligent _____ hardworking.'", opts:["but also","but as well","as well as","and also"], ans:0 },
      { id:14, q:"Correct: 'She is _____ honour to her family.'", opts:["a","an","the","no article"], ans:1 },
      { id:15, q:"Correct: 'She is married _____ a doctor.'", opts:["with","to","by","for"], ans:1 },
      { id:16, q:"Correct: 'I have a black big dog.' OR 'I have a big black dog.'", opts:["I have a black big dog.","I have a big black dog.","Both are correct.","Neither is correct."], ans:1 },
      { id:17, q:"Correct: 'I prefer _____ at home to going out.'", opts:["staying","stay","to stay","stayed"], ans:0 },
      { id:18, q:"Correct reported speech: He said, 'I will come tomorrow.'", opts:["He said that he would come the next day.","He said that he will come tomorrow.","He told that he comes the next day.","He says that he would come the next day."], ans:0 },
      { id:19, q:"Correct: 'He as well as his friends _____ going.'", opts:["is","are","were","had gone"], ans:0 },
      { id:20, q:"Correct: 'She is good _____ English.'", opts:["in","at","on","for"], ans:1 },
      { id:21, q:"Correct: 'He congratulated her _____ winning.'", opts:["for","on","about","at"], ans:1 },
      { id:22, q:"Correct: 'Each of the students _____ submitted assignments.'", opts:["have","has","had","is"], ans:1 },
      { id:23, q:"Correct: 'I am confident _____ passing the exam.'", opts:["about","of","in","for"], ans:1 },
      { id:24, q:"Correct: 'He is jealous _____ his friend's success.'", opts:["about","at","of","with"], ans:2 },
      { id:25, q:"Correct: 'Both Mohan _____ Sohan passed.'", opts:["as well as","and","or","but"], ans:1 },
    ]
  },
  {
    id: 18, title: "Mock Test 18", topic: "Mixed Grammar II",
    questions: [
      { id:1, q:"Spot error: 'She don't know the answer.'", opts:["She doesn't know the answer.","She not know the answer.","She didn't knew the answer.","No error"], ans:0 },
      { id:2, q:"Spot error: 'He is more stronger than me.'", opts:["He is stronger than me.","He is more strong than me.","He is much stronger than me.","No error"], ans:0 },
      { id:3, q:"Spot error: 'Every boy and girl were asked to participate.'", opts:["Every boy and girl was asked to participate.","Every boy and girl are asked to participate.","Every boy and girl have been asked to participate.","No error"], ans:0 },
      { id:4, q:"Spot error: 'The police has arrested the thief.'", opts:["The police have arrested the thief.","The police was arrested the thief.","The police are arrested the thief.","No error"], ans:0 },
      { id:5, q:"Spot error: 'Both Mohan as well as Sohan passed.'", opts:["Both Mohan and Sohan passed.","Both Mohan or Sohan passed.","Mohan as well as Sohan passed.","No error"], ans:2 },
      { id:6, q:"Improve: 'She is more prettier than her sister.'", opts:["more pretty","prettier","most pretty","No improvement"], ans:1 },
      { id:7, q:"Improve: 'He is the most best player.'", opts:["most better","best","better","No improvement"], ans:1 },
      { id:8, q:"Improve: 'I prefer tea than coffee.'", opts:["I prefer tea over coffee.","I prefer tea to coffee.","I prefer tea from coffee.","No improvement"], ans:1 },
      { id:9, q:"Improve: 'She is married with a doctor.'", opts:["married by","married to","married for","No improvement"], ans:1 },
      { id:10, q:"Fill: 'He _____ since morning.' (Present Perfect Continuous)", opts:["sleeps","slept","has been sleeping","was sleeping"], ans:2 },
      { id:11, q:"Fill: 'By tomorrow, he _____ the book.' (Future Perfect)", opts:["will have finished","will finish","finishes","has finished"], ans:0 },
      { id:12, q:"Fill: 'They _____ here for five years.' (Present Perfect)", opts:["lived","have lived","are living","was living"], ans:1 },
      { id:13, q:"Fill: 'I _____ him since last year.' (Present Perfect)", opts:["knew","know","have known","had known"], ans:2 },
      { id:14, q:"Fill: 'The movie _____ by the time we arrived.' (Past Perfect)", opts:["finished","has finished","had finished","was finishing"], ans:2 },
      { id:15, q:"Fill: 'No sooner did he arrive _____ it started raining.'", opts:["than","when","then","as"], ans:0 },
      { id:16, q:"Idiom: 'Cost an arm and a leg' means:", opts:["Very cheap","Very expensive","For free","Moderate price"], ans:1 },
      { id:17, q:"Idiom: 'Once in a blue moon' means:", opts:["Very rarely","Very often","Every month","At night"], ans:0 },
      { id:18, q:"Idiom: 'Hit the nail on the head' means:", opts:["Say exactly the right thing","Miss the point","Fail","Succeed accidentally"], ans:0 },
      { id:19, q:"One word for 'Fear of fire':", opts:["Pyrophobia","Hydrophobia","Xenophobia","Acrophobia"], ans:0 },
      { id:20, q:"One word for 'One who walks in sleep':", opts:["Somniloquist","Somnambulist","Insomniac","Narcoleptic"], ans:1 },
      { id:21, q:"Synonym of PRUDENT:", opts:["Wise","Foolish","Rash","Lazy"], ans:0 },
      { id:22, q:"Antonym of VERBOSE:", opts:["Concise","Wordy","Silent","Simple"], ans:0 },
      { id:23, q:"Synonym of ALACRITY:", opts:["Laziness","Eagerness","Reluctance","Slowness"], ans:1 },
      { id:24, q:"Antonym of TURBULENT:", opts:["Stormy","Rough","Calm","Violent"], ans:2 },
      { id:25, q:"Synonym of OBSTINATE:", opts:["Flexible","Stubborn","Yielding","Compliant"], ans:1 },
    ]
  },
  {
    id: 19, title: "Mock Test 19", topic: "Reading Comprehension",
    questions: [
      { id:1, q:"If a person is described as 'parsimonious', they are:", opts:["Very generous","Very stingy","Very brave","Very intelligent"], ans:1 },
      { id:2, q:"'The speaker was verbose.' This means:", opts:["He spoke too little","He spoke too much","He spoke clearly","He spoke softly"], ans:1 },
      { id:3, q:"'She has acumen for business.' Acumen means:", opts:["Lack of skill","Keen insight/skill","Laziness","Sadness"], ans:1 },
      { id:4, q:"'He was reticent at the meeting.' Reticent means:", opts:["Talkative","Reserved/quiet","Aggressive","Happy"], ans:1 },
      { id:5, q:"'The debacle was complete.' Debacle means:", opts:["Great success","Utter disaster","Achievement","Celebration"], ans:1 },
      { id:6, q:"'Her benign nature won friends.' Benign means:", opts:["Harmful","Gentle/kind","Aggressive","Selfish"], ans:1 },
      { id:7, q:"'He was nonchalant.' This means he was:", opts:["Worried","Indifferent/unconcerned","Excited","Angry"], ans:1 },
      { id:8, q:"'The author was prolific.' Prolific means:", opts:["Lazy","Highly productive","Average","New"], ans:1 },
      { id:9, q:"'An arduous task' means:", opts:["An easy task","A difficult task","A short task","A pleasant task"], ans:1 },
      { id:10, q:"'Plausible reason' means:", opts:["Believable reason","Impossible reason","Strange reason","Funny reason"], ans:0 },
      { id:11, q:"'His statement was ambiguous.' This means:", opts:["His statement was clear","His statement was vague","His statement was simple","His statement was direct"], ans:1 },
      { id:12, q:"'She was pragmatic.' This means:", opts:["She was idealistic","She was practical","She was emotional","She was theoretical"], ans:1 },
      { id:13, q:"'He was obdurate.' This means:", opts:["He was flexible","He was stubborn","He was soft","He was kind"], ans:1 },
      { id:14, q:"'She was gregarious.' This means:", opts:["She was reserved","She was sociable","She was quiet","She was shy"], ans:1 },
      { id:15, q:"'He was garrulous.' This means:", opts:["He was silent","He was very talkative","He was shy","He was humble"], ans:1 },
      { id:16, q:"'The work was meticulous.' This means:", opts:["The work was careless","The work was very thorough","The work was fast","The work was lazy"], ans:1 },
      { id:17, q:"'An acrimonious debate' means:", opts:["A sweet debate","A bitter/angry debate","A short debate","A quiet debate"], ans:1 },
      { id:18, q:"'He was sanguine about the outcome.' Sanguine means:", opts:["Pessimistic","Optimistic","Sad","Angry"], ans:1 },
      { id:19, q:"'She was diffident.' This means:", opts:["She was confident","She was shy/timid","She was brave","She was bold"], ans:1 },
      { id:20, q:"'He was loquacious at the party.' Loquacious means:", opts:["Silent","Very talkative","Shy","Reserved"], ans:1 },
      { id:21, q:"'The evidence was incontrovertible.' This means:", opts:["The evidence was weak","The evidence was undeniable","The evidence was missing","The evidence was old"], ans:1 },
      { id:22, q:"'He was tenacious.' This means:", opts:["He gave up easily","He was persistent","He was careless","He was short"], ans:1 },
      { id:23, q:"'She was audacious.' This means:", opts:["She was timid","She was bold/daring","She was lazy","She was cautious"], ans:1 },
      { id:24, q:"'The decision was ephemeral.' This means:", opts:["The decision was permanent","The decision was short-lived","The decision was eternal","The decision was lasting"], ans:1 },
      { id:25, q:"'He was magnanimous.' This means:", opts:["He was mean","He was generous","He was selfish","He was proud"], ans:1 },
    ]
  },
  {
    id: 20, title: "Mock Test 20", topic: "Full Length Mixed CDS English",
    questions: [
      {
    id: 1,
    question: "Find out the proper sequence of the given sentences.\nS1: Another significant change in the past five years have been the global resurgence of ethnic and religious aspirations.\nS6: This phenomenon is evident not only in Africa and Asia but also in Europe, notably in Italy and Spain\nP: No less than 15 new States have emerged in that region since 1990.\nQ: This manifests itself in many different ways.\nR: Another manifestation is the growth of ethnicity or regionalism as catalyst for new political parties.\nS: One is the new' nationalism that is thriving in the wake of the break up of the Soviet Empire.\nWhich one of the following is the correct sequence?",
    options: ["QSPR", "PRQS", "PSQR", "QRPS"],
    answer: 0
  },
  {
    id: 2,
    question: "Find out the proper sequence of the given sentences.\nS1: There was a check-post for passing vehicles at a village called Gobindapur, a short distance from where the road to Dhanbad branched off from the Grand Trunk Road.\nS6: He asked me more than once if I was sure that the man had noted the number down.\nP: When I came sufficiently near, he moved back and the barrier was lifted.\nQ: I slowed down and found a man coming forward with pencil and book in hand.\nR: I told uncle that the man had taken down the number of the car, adding that it was a routine practice.\nS: As I approached it, I saw the barrier coming down slowly.\nWhich one of the following is the correct sequence?",
    options: ["RQPS", "QRPS", "SQPR", "RSPQ"],
    answer: 2
  },
  {
    id: 3,
    question: "Find out the proper sequence of the given sentences.\nS1: Newton was perhaps the greatest scientist that ever lived.\nS6: Newton went home and worked quietly by himself for about 18 months.\nP: But when he was only 22, a terrible Plague epidemic swept over England.\nQ: He was the son of a Lincolnshire farmer, and was born in 1642.\nR: Therefore the universities were closed.\nS: He went to Cambridge to study mathematics when he was 19.\nThe proper sequence should be",
    options: ["SPRQ", "QPSR", "SQPR", "QSPR"],
    answer: 3
  },
  {
    id: 4,
    question: "Find out the proper sequence of the given sentences.\nS1: Convention has a necessary part to playing the life of everyone.\nS6: Their purpose, however, is always the same. It is necessary and useful for this reason.\nP: Of course, there is nothing absolute about conventions.\nQ: They vary from country to country, from age to age.\nR: In all social affairs it prescribes more or less generally accepted rules of behavior.\nS: The proper sequence should be",
    options: ["SQRP", "PQSR", "RPSQ", "SPQR"],
    answer: 3
  },
  {
    id: 5,
    question: "Find out the proper sequence of the given sentences.\nS1: There was a legend among out people that the island had once been covered with tall trees.\nS6: Tamai angrily went down, down to another world; so people die today because he did.\nP: This was a long time ago, at the beginning of the world when Tumid and Murat ruled.\nQ: Tamai wished people to die.\nR: The two gods quarreled about many things.\nS: Mukai did not.\nThe proper sequence should be:",
    options: ["PRQS", "PSRQ", "SPRQ", "SQPR"],
    answer: 0
  },
  {
    id: 6,
    question: "Find out the proper sequence of the given sentences.\nS1: It was in 264 B. C. that the great struggle between Rome and Carthage, the Punic Wars began.\nS6: But the Romans, with extraordinary energy, set themselves to out build the Carthagains.\nP: It gradually developed into a struggle forth possession of Sicily.\nQ: The advantage of the sea was at first with the Carthagains.\nR: The First Punic War began in that year about the pirates of Messina.\nS: They had great fighting ships of what was hitherto an unheard-of size.\nThe proper sequence should be:",
    options: ["RQSP", "RPQS", "PRSQ", "QSPR"],
    answer: 0
  },
  {
    id: 7,
    question: "Find out the proper sequence of the given sentences.\nS6: Thus we see that forests in a region often make the climate cooler.\nP: Much of the rain that falls beneath the trees dissolves plant food in the soil.\nQ: This gives to the air over the forests coolness which is felt by balloonists and aviators three thousand feet above the earth.\nR: The plants absorb all the food and much of the water, but the rest of the water is breathed out through the leaves into the air.\nS: This is taken up by the roots of plants and carried upward to the leaves.\nThe proper sequence should be",
    options: ["QSRP", "PSRQ", "RSPQ", "SQPR"],
    answer: 3
  },
  {
    id: 8,
    question: "Find out the proper sequence of the given sentences.\nS1: Rutherford was the son of a Scot's emigrant to New Zealand.\nS6: Life was hard, but it was adventurous.\nP: They had 12 children, of whom Rutherford was the fourth.\nQ: His father established the first flax mill in South Island.\nR: He was brought up in a real frontier atmosphere and it entered into the nature of the man.\nS: His mother was the first woman school teacher in New Zealand.\nThe proper sequence should be:",
    options: ["PRQS", "QSRP", "QRSP", "QSPR"],
    answer: 1
  },
  {
    id: 9,
    question: "Find out the proper sequence of the given sentences.\nS1: Forests have an influence on the climate of a region.\nS6: No hunting is permitted in such reserved areas.\nP: There are special forest zones set aside for wildlife in various countries.\nQ: Indiscriminate killing by hunters has been the abuse of this drastic fall in their numbers.\nR: Today they are a relatively rare species.\nS: If the species survives at all, it will be only in national parks.\nThe proper sequence should be:",
    options: ["RSQP", "SQRP", "RQSP", "SRPQ"],
    answer: 1
  },
  {
    id: 10,
    question: "Find out the proper sequence of the given sentences.\nS1: The wise men laughed at Galileo for presuming to differ from the great Aristotle.\nS6: Both struck the ground together, as head asserted that they would.\nP: He them climbed to the top, carrying with him a ten pound shot and a one-pound shot.\nQ: So one morning he took some students and teachers to the base of the famous Leaning Tower.\nR: Balancing them on the edge of the tower, he let them fall together.\nS: But Galileo said he could prove his statement.\nThe proper sequence should be",
    options: ["SQPR", "QPSR", "PRSQ", "RSQP"],
    answer: 0
  },
  {
    id: 11,
    question: "Find out the proper sequence of the given sentences.\nS1: The five-year plans are meant for the nation's economic development.\nS6: The most important is, certainly, failure on the family planning front.\nP: What are the reasons for it?\nQ: One way of measuring a nation's development is by finding out how much progress there has been in the fight against poverty.\nR: The reasons are many.\nS: In India, every five-year plan ends with more people coming under the poverty line.\nThe correct sequence should be:",
    options: ["RPQS", "QSPR", "PRSQ", "SQRP"],
    answer: 2
  },
  {
    id: 12,
    question: "Find out the proper sequence of the given sentences.\nS1: There are several tribes in East Africa.\nS6: All the other tribes were afraid of them because of their skill in war.\nP: The Masais were famous fighters.\nQ: They used to raid the neighbouring tribes and carry away their cattle.\nR: They lived on the wide plains in Southern Kenya and Northern Tanzania.\nS: But the most famous among them is the Masai tribe.\nThe proper sequence should be",
    options: ["SPRQ", "PRQS", "RQSP", "QRPS"],
    answer: 0
  },
  {
    id: 13,
    question: "Find out the proper sequence of the given sentences.\nS1: When a light passenger plane flew off course sometime ago, it crashed in the mountains and its pilot was killed.\nS6: When it grew dark, she turned a suitcase into a bed and put the children Inside it, covering them with all the clothes she could find.\nP: Snow lay thick on the ground.\nQ: It was the middle of winter.\nR: The woman knew that nearest village was miles away.\nS: The only passengers, a young woman and her two baby daughters, were unhurt.\nThe correct sequence should be:",
    options: ["PQRS", "QPRS", "SQPR", "RSPQ"],
    answer: 2
  },
  {
    id: 14,
    question: "Find out the proper sequence of the given sentences.\nS1: The fox and the crane remained friends for a long time.\nS6: The fox put down its head in shame and went away.\nP: She served the dishes in a beaker to the fox. The fox could not eat It because the beaker was very high.\nQ: The crane could not eat the dishes because of Its long beak. The next day it was the turn off the crane to host the lunch for the fox.\nR: But the fox wanted to show that he was cleverer than the crane.\nS: So one day he invited the crane for dinner and served the dishes on a plate.\nThe correct sequence should be:",
    options: ["PQRS", "QSRP", "RSQP", "PSQR"],
    answer: 2
  },
  {
    id: 15,
    question: "Find out the proper sequence of the given sentences.\nS1. The landscape\nP. with Nature displaying\nQ. here is awesome\nR. that are seldom\nS. a range of delights\nS6. seen together",
    options: ["PSRQ", "QPSR", "RSQP", "SQPR"],
    answer: 1
  },
  {
    id: 16,
    question: "Find out the proper sequence of the given sentences.\nS1: The tiny bacterial plants that live in the soil help to prepare food for the plants we cultivate.\nS6: They do not need sunlight as do most plants.\nP: The farmer works very hard to make the soil favorable.\nQ: But these soil bacteria are very necessary and helpful.\nR: There are millions of bacteria in a cubic inch of fertile soil.\nS: Some kinds of bacteria are harmful.",
    options: ["SQPR", "QSPR", "RPSQ", "PRQS"],
    answer: 2
  },
  {
    id: 17,
    question: "Find out the proper sequence of the given sentences.\nS1: A man should give the same care to himself that he gives to his car.\nS6: Man should realize that most worry and fatigue can be prevented.\nP: And sooner or later there comes a complete break down.\nQ: Everyday tens of thousands of men are trying to work when their bodies and minds are in need of repair work.\nR: For worry pulls down the mind and fatigue pulls down the body.\nS: He does not try to drive his car when there is something wrong with it, he has to put it in order.",
    options: ["PSRQ", "QPSR", "RSQP", "SQPR"],
    answer: 3
  },
  {
    id: 18,
    question: "Find out the proper sequence of the given sentences.\nS1: Freedom is first of all a personal matter.\nS6: Nature, moreover, binds the arbitrary limits of mind and body we are not free to do whatever effort, what is beyond our capacity.\nP: A man who will not submit to the discipline of his chosen occupation is not free to be a great surgeon, an engineer, or a golfer or an executive.\nQ: Life imposes a drastic discipline on all living things, including human beings.\nR: We are free to eat poison or jump off a tall building, but not to escape the consequences.\nS: We are bound by the laws of cause and effect.",
    options: ["QRSP", "RSPQ", "PQRS", "SRQP"],
    answer: 3
  },
  {
    id: 19,
    question: "Find out the proper sequence of the given sentences.\nS1: She was an old woman with a large purse that had everything in it.\nS6: He tried to snatch her purse.\nP: It was about eleven O'clock at night.\nQ: It had a long strap.\nR: She carried it slung across her shoulder.\nS: A boy ran up behind her.",
    options: ["PQRS", "SQRP", "QRPS", "SRQP"],
    answer: 2
  },
  {
    id: 20,
    question: "Find out the proper sequence of the given sentences.\nS1: I think the essence of wisdom is emancipation as far as possible, from the tyranny of the here and the now.\nS6: It is this approach towards impartiality that constitutes growth in wisdom.\nP: If any one could, he would hardly be able To remain alive.\nQ: But it is possible to make a continual approach towards impartiality.\nR: No one can view the world with complete impartiality.\nS: This is of course a matter of degree.",
    options: ["QRSP", "RQPS", "SRPQ", "PRSQ"],
    answer: 2
  },
  {
    id: 21,
    question: "Find the most opposite word in meaning. The evidence against the accused is conclusive.",
    options: ["powerful", "indecisive", "exclusive", "partial"],
    answer: 1
  },
  {
    id: 22,
    question: "Find the most opposite word in meaning. BARREN",
    options: ["Wet", "Rich", "Fertile", "Exception"],
    answer: 2
  },
  {
    id: 23,
    question: "Find the most opposite word in meaning. Popular fiction in a sense has enriched world literature.",
    options: ["devalued", "undervalued", "depreciated", "impoverished"],
    answer: 3
  },
  {
    id: 24,
    question: "Find the most opposite word in meaning. IMPERIOUS",
    options: ["Characterless", "Impermanent", "Imperfect", "Submissive"],
    answer: 3
  },
  {
    id: 25,
    question: "Find the most opposite word in meaning. I find his view repugnant.",
    options: ["amiable", "repulsive", "amoral", "apolitical"],
    answer: 0
  },
  {
    id: 26,
    question: "Find the most similar word in meaning. HOSTILITY",
    options: ["Illness", "Enmity", "Disturbance", "Derogatory"],
    answer: 1
  },
  {
    id: 27,
    question: "Find the most similar word in meaning. CONSENSUS",
    options: ["Awareness", "General agreement", "Careful observation", "Praiseworthy"],
    answer: 1
  },
  {
    id: 28,
    question: "Find the most similar word in meaning. The spectators looked at the batsman in amazement when he hit sixer after sixer.",
    options: ["shock", "wonder", "surprise", "suspicion"],
    answer: 1
  },
  {
    id: 29,
    question: "Find the most similar word in meaning. EXPLICIT",
    options: ["Immediate", "Plainly stated", "Marked", "Revealing the secret"],
    answer: 1
  },
  {
    id: 30,
    question: "Find the most similar word in meaning. The eyewitness testimony was incontrovertible.",
    options: ["disputable", "debatable", "unacceptable", "unquestionable"],
    answer: 3
  },
  {
    id: 31,
    question: "Find the grammatical error in the sentence if any. There would have been (a)/ a disaster (b)/ and for your prompt action (c)/ No error(d)",
    options: ["There would have been", "a disaster", "and for your prompt action", "No error"],
    answer: 2
  },
  {
    id: 32,
    question: "Find the grammatical error in the sentence if any. A lot of money (a)/ were spent (b)/ on the common wealth games (c)/ No error (d)",
    options: ["A lot of money", "were spent", "on the common wealth games", "No error"],
    answer: 1
  },
  {
    id: 33,
    question: "Find the grammatical error in the sentence if any. His father would (a)/ rather die than (b)/ to beg from door to door (c)/ No error (d)",
    options: ["His father would", "rather die than", "to beg from door to door", "No error"],
    answer: 2
  },
  {
    id: 34,
    question: "Find the grammatical error in the sentence if any. Much harassed (a)/ he left hostel (b)/ bag and baggage (c)/ No error (d)",
    options: ["Much harassed", "he left hostel", "bag and baggage", "No error"],
    answer: 0
  },
  {
    id: 35,
    question: "Find the grammatical error in the sentence if any. The wise father told him (a)/ that the mangoes had gone bad as they were (b) /in contact with the one rotten mango c) / No error (d)",
    options: ["The wise father told him", "that the mangoes had gone bad as they were", "in contact with the one rotten mango", "No error"],
    answer: 2
  },
  {
    id: 36,
    question: "Find the grammatical error in the sentence if any. I shall have to (a)/ withdraw from my savings (b)/to buy a new car (c)/ No error(d)",
    options: ["I shall have to", "withdraw from my savings", "to buy a new car", "No error"],
    answer: 1
  },
  {
    id: 37,
    question: "Find the grammatical error in the sentence if any. No sooner did the rabbit(a)/come out of the bush (b)/ when the hunter killed it (c)/No error (d)",
    options: ["No sooner did the rabbit", "come out of the bush", "when the hunter killed it", "No error"],
    answer: 2
  },
  {
    id: 38,
    question: "Find the grammatical error in the sentence if any. Many a man (a)/ have come to India from Bangladesh (b)/to live here permanently (c)/ No error (d)",
    options: ["Many a man", "have come to India from Bangladesh", "to live here permanently", "No error"],
    answer: 1
  },
  {
    id: 39,
    question: "Find the grammatical error in the sentence if any. Due to inflation (a)/ the cost of living (b)/ escalated in the last one year (c)/ No error (d)",
    options: ["Due to inflation", "the cost of living", "escalated in the last one year", "No error"],
    answer: 2
  },
  {
    id: 40,
    question: "Find the grammatical error in the sentence if any. (a)among the youthful of today (b)very important and active hobby (c)influence of the internet (d) No Error",
    options: ["among the youthful of today", "very important and active hobby", "influence of the internet", "No Error"],
    answer: 0
  },
  {
    id: 41,
    question: "Find the grammatical error in the sentence if any. There is only one cure (a)/ to the evils which newly (b)/ acquired freedom produces and that cure is freedom (c)/ No error (d)",
    options: ["There is only one cure", "to the evils which newly", "acquired freedom produces and that cure is freedom", "No error"],
    answer: 1
  },
  {
    id: 42,
    question: "Find the grammatical error in the sentence if any. Do not write him of (a)/ as I feel he still has the fire (b)/ shouldering in him (c)/No error (d)",
    options: ["Do not write him of", "as I feel he still has the fire", "shouldering in him", "No error"],
    answer: 0
  },
  {
    id: 43,
    question: "Find the grammatical error in the sentence if any. Hearing these strange noises above the thought at once occurred to me that thieves had entered the house.",
    options: ["Hearing these strange noises above", "the thought at once occurred to me", "that thieves had entered the house", "No error"],
    answer: 3
  },
  {
    id: 44,
    question: "Find the grammatical error in the sentence if any. The ruins of the spillway are a vital clue to The epic struggle that unfold as generations of Khmer engineers cope with a water system that grew complex and unruly.",
    options: ["coped with a water system that grew complex and unruly", "to the epic struggle that unfold as generations of Khmer engineers", "The ruins of the spillway are a vital clue", "No error"],
    answer: 1
  },
  {
    id: 45,
    question: "Find the grammatical error in the sentence if any. This is John's book on the table.",
    options: ["No error", "John s book", "on the table", "This is"],
    answer: 1
  },
  {
    id: 46,
    question: "Find the grammatical error in the sentence if any. It Is not good to breed over past failure.",
    options: ["to breed over", "It Is not good", "No error", "past failure"],
    answer: 0
  },
  {
    id: 47,
    question: "Find the grammatical error in the sentence if any. (a) to one another (b) Let us vie (c) in doing good (d) No error",
    options: ["to one another", "Let us vie", "in doing good", "No error"],
    answer: 0
  },
  {
    id: 48,
    question: "Find the grammatical error in the sentence if any. (a) In twenty wrecks (b) five lives were (c) fortunately lost (d) No error",
    options: ["In twenty wrecks", "five lives were", "fortunately lost", "No error"],
    answer: 3
  },
  {
    id: 49,
    question: "Find the grammatical error in the sentence if any. Rakesh found the newspaper very dull.",
    options: ["very dull", "Rakesh founds", "No Error", "the newspaper"],
    answer: 1
  },
  {
    id: 50,
    question: "Find the grammatical error in the sentence if any. The fight for liberation (a)/ brings out the best and (b)/ a noblest quality in mankind(c)/ No error (d)",
    options: ["The fight for liberation", "brings out the best and", "a noblest quality in mankind", "No error"],
    answer: 2
  },
  {
    id: 51,
    question: "A school of psychology argues that \nP: is one of the manifestations of impulse control disorder, a condition in which \nQ: an act harmful oneself or others \nR: motorcycling - like gambling or skydiving \nS: an individual cannot resist the impulse or temptation to perform \nWhich one of the following is the correct sequence?",
    options: ["R-P-S-Q", "Q-S-P-R", "R-S-P-Q", "Q-P-S-R"],
    answer: 0
  },
  {
    id: 52,
    question: "With all the crime and sleaze \nP: I am not sure how many parents will be able to \nQ: how many will have to courage to satisfy the child's uncomfortable queries \nR: that dominates the front page of the News papers today \nS: read out the headlines their children, and if they do so \nWhich one of the following is the correct sequence?",
    options: ["R-Q-S-P", "S-P-R-Q", "R-P-S-Q", "S-Q-R-P"],
    answer: 0
  },
  {
    id: 53,
    question: "The journalist (P)/ saw (Q)/ countless number of the dead (R)/ driving across the field of battle (S). Which one of the following is the correct sequence?",
    options: ["P-Q-R-S", "Q-P-S-R", "P-Q-S-R", "Q-P-R-S"],
    answer: 2
  },
  {
    id: 54,
    question: "William Shakespeare in his lifetime (P)/ the great English dramatist (Q)/ wrote thirty-five plays (R)/ and several poems (S). The correct sequence should be:",
    options: ["P-Q-R-S", "R-S-P-Q", "Q-S-R-P", "Q-P-R-S"],
    answer: 3
  },
  {
    id: 55,
    question: "In this world (P) a man has (Q) it is possible that the best friend (R) may turn against him (S). The correct sequence should be:",
    options: ["Q-P-R-S", "P-Q-R-S", "R-Q-P-S", "Q-R-S-P"],
    answer: 2
  },
  {
    id: 56,
    question: "(P) the rain did not prevent (Q) from being played (R) to a finish (S) the match. The correct sequence should be:",
    options: ["PQRS", "PSQR", "PSRQ", "SQPR"],
    answer: 1
  },
  {
    id: 57,
    question: "the child burned down (P) the house (Q) by playing (R) with matches (S). The correct sequence should be:",
    options: ["RSPQ", "QSPR", "RPSQ", "QPSR"],
    answer: 0
  },
  {
    id: 58,
    question: "You have been writing to me often About \nP: getting a first prize in sports etc. \nQ: but my daughter \nR: distinguishing in a fancy dress show, or \nS: such achievements make me apprehensive of your educational progress. \nWhich one of the following is the correct sequence?",
    options: ["QPRS", "RSQP", "QSRP", "RPQS"],
    answer: 3
  },
  {
    id: 59,
    question: "Here \nP: another supposed discovery of 29-inch Footprints \nQ: claim to have found in Kerala \nR: we go again with yet \nS: which a group of amateur anthropologists \nWhich one of the following is the correct sequence?",
    options: ["R-Q-S-P", "S-P-R-Q", "R-P-S-Q", "S-Q-R-P"],
    answer: 2
  },
  {
    id: 60,
    question: "Among \nP: the soldier's mindset from fighting \nQ: the doctrine's other directives is the need to reorient \nR: namely terrorists hiding among civilians \nS: the enemy to fighting his own people \nWhich one of the following is the correct sequence?",
    options: ["R-P-S-Q", "S-Q-R-P", "R-Q-S-P", "S-P-R-Q"],
    answer: 1
  },
  {
    id: 61,
    question: "Improve the bold part in the sentence if required. A group of fish is swimming in the pond.",
    options: ["swarm", "collection", "school", "No improvement"],
    answer: 2
  },
  {
    id: 62,
    question: "Improve the bold part in the sentence if required. I have never been hearing from him since he left for America.",
    options: ["have never heard", "have never been hearing", "was never heard", "No improvement"],
    answer: 0
  },
  {
    id: 63,
    question: "Improve the bold part in the sentence if required. The visitors arrived at a lucky moment.",
    options: ["an opportunistic", "an opportunity", "an opportune", "No improvement"],
    answer: 2
  },
  {
    id: 64,
    question: "Improve the bold part in the sentence if required. It was raining so heavily yesterday that I could not move out for my usual walk.",
    options: ["1 could not go out for my usual walk", "I could not go to my usual walk", "I could not move for my usual walk", "No improvement"],
    answer: 0
  },
  {
    id: 65,
    question: "Improve the bold part in the sentence if required. One cannot be indifferent to ones health, cant one.",
    options: ["can't be?", "can one ?", "isn't it?", "No improvement"],
    answer: 1
  },
  {
    id: 66,
    question: "Improve the bold part in the sentence if required. The concert will start when the conductor comes.",
    options: ["when the conductor arrives", "when the curtain has been raising", "when the audience will arrive", "No improvement"],
    answer: 0
  },
  {
    id: 67,
    question: "Improve the bold part in the sentence if required. The Portsmouth Summer Art Festival is the only place in New Hampshire where we are fortunately see such diverse tales all in one place.",
    options: ["we are able to fortunately see", "we are fortunate to see", "we are fortunate to seeing", "No improvement"],
    answer: 1
  },
  {
    id: 68,
    question: "Improve the bold part in the sentence if required. Will buy the house provided it is quite sound.",
    options: ["unless", "whether", "until", "No Improvement"],
    answer: 3
  },
  {
    id: 69,
    question: "Improve the bold part in the sentence if required. If you are a cricket fan, make sure you are witness the grand opening ceremony today.",
    options: ["you witnessed", "you witnessing", "you witness", "No improvement"],
    answer: 2
  },
  {
    id: 70,
    question: "Improve the bold part in the sentence if required. Why should you be despaired of your success of your undertaking?",
    options: ["you despair of the success of your Undertaking", "you despair of success of undertaking", "you be despaired of the success of your Undertaking", "No improvement"],
    answer: 2
  },
  {
    id: 71,
    question: "Improve the bold part in the sentence if required. Renukaavailed herself of all the leave to her credit.",
    options: ["availed of", "availed", "availed to", "No improvement"],
    answer: 3
  },
  {
    id: 72,
    question: "Improve the bold part in the sentence if required. Both himself and his relations will be invited.",
    options: ["you", "she", "he", "No improvement"],
    answer: 2
  },
  {
    id: 73,
    question: "Improve the bold part in the sentence if required. The university asked him to return back the funds allotted for the project.",
    options: ["No improvement", "to bring back the funds", "to settle the funds", "to return the funds"],
    answer: 3
  },
  {
    id: 74,
    question: "Improve the bold part in the sentence if required. This news is too good to be true.",
    options: ["cannot be true", "so good that it should be true", "No improvement", "so good that it cannot be true"],
    answer: 3
  },
  {
    id: 75,
    question: "Improve the bold part in the sentence if required. The world is being faced with a crisis.",
    options: ["confronted", "in front of", "No Improvement", "facing"],
    answer: 3
  },
  {
    id: 76,
    question: "Improve the bold part in the sentence if required. The two thieves distributed the loot between themselves.",
    options: ["with themselves", "amongst themselves", "among themselves", "No improvement"],
    answer: 0
  },
  {
    id: 77,
    question: "Improve the bold part in the sentence if required. If you want to catch the first flight you may leave now.",
    options: ["must", "ought to", "No improvement", "could"],
    answer: 0
  },
  {
    id: 78,
    question: "Improve the bold part in the sentence if required. Where are you coming from?",
    options: ["No improvement", "do you come from", "were you from", "you are coming from"],
    answer: 0
  },
  {
    id: 79,
    question: "Improve the bold part in the sentence if required. Listen attention to what I say.",
    options: ["attentively", "attend", "attenprovement", "No improvement"],
    answer: 0
  },
  {
    id: 80,
    question: "Improve the bold part in the sentence if required. The medicine must be take by you.",
    options: ["takes", "taken", "taking", "No improvement"],
    answer: 0
  },
  {
    id: 81,
    question: "Directions: Read the passage carefully and choose the best answer.\nDeriving your authority from the government, your position would secure the respect and consideration of everyone, especially in a service where official rank carries so much weight. This would secure to you every attention and comfort on your way and there, together with a complete submission to your orders. I know these things are a matter of indifference to you except so far as they may further the great objects you have in view, but they are of importance in themselves, and of every importance to those who have a right to take an interest in your personal position and comfort.\nThe above passage most probably is a part of a",
    options: ["speech", "official communication", "written report", "personal letter"],
    answer: 3
  },
  {
    id: 82,
    question: "The writer's attitude towards the person addressed is characterised by",
    options: ["officiousness", "flattery", "humility", "arrogance"],
    answer: 0
  },
  {
    id: 83,
    question: "The person addressed is most likely a",
    options: ["social worker", "government servant", "commercial agent", "foreign dignitary"],
    answer: 1
  },
  {
    id: 84,
    question: "The writer is asking his reader to accept",
    options: ["great objects", "a respected position", "an official rank", "a significant assignment"],
    answer: 2
  },
  {
    id: 85,
    question: "The great objects in the passage means",
    options: ["Significant items", "Noble goals", "Precious merchandise", "Objects of praise"],
    answer: 0
  },
  {
    id: 86,
    question: "Directions: Read the passage carefully and choose the best answer.\nWhile I stood drinking in he beauty of this placid scene I became conscious of an alteration. In a moment the sole porter emerged from his midday nap, operated a signal that clanked noisily into position, and then ambled slowly towards me for my return-half ticket, whilst I remarked that his red amiable face and easygoing gait were in perfect harmony with the tranquil surroundings. A wisp of smoke on the horizon with a dark snake crawling beneath it announced the approach of the train. As it drew nearer, the deep silence of the place was gradually displaced by a creaking of brakes and a hissing of steam. Save for myself, no one entered the train and no one alighted. The porter with leisurely expertness, trundled a couple of milk churns on board, the door was slammed, the guard signaled to The driver, and we moved off, leaving the small station once more to its drowsy silence.\nThe meaning of drowsy is",
    options: ["Untidy", "Sleepy", "Freezing", "Drugged"],
    answer: 1
  },
  {
    id: 87,
    question: "The central idea of the passage is",
    options: ["Leisure and Peace", "Hurry and Noise", "Activity", "The Porter"],
    answer: 0
  },
  {
    id: 88,
    question: "Who had a midday nap?",
    options: ["The author", "The passenger", "The Stationmaster", "The porter"],
    answer: 3
  },
  {
    id: 89,
    question: "Who/what does first break the silence of the station?",
    options: ["The train", "The porter", "The passenger", "Milk churns"],
    answer: 1
  },
  {
    id: 90,
    question: "What does the author suggest by the word placid?",
    options: ["The scene was filled with noise of the train", "The place was filled with lively humanity", "The place was quite and lonely", "The horizon looked smoke laden"],
    answer: 2
  },
  {
    id: 91,
    question: "Directions: Read the passage carefully and choose the best answer.\nIt happened one day, about noon, going towards my boat, I was exceedingly surprised with the print of a man's naked Font the .chore. which was veto plain to be seen in the sand. I stood like one thunder-struck, or as if I had seen an apparition. I listened, I looked round me, I could hear nothing, nor see anything. I went up the shore, and down the shore, but it was all one; I could see no other impression but that one. I went to it again to see if there were any more, and to observe if it might not be my fancy; but there was no room for that, for there was exactly the very print of a foot toes, heel and every part of a foot.\nThe passage is full of short simple sentences. Their purpose is to",
    options: ["facilitate easy understanding", "give a plain narration", "convey breathless excitement", "imply the inability of the author to write in a better way"],
    answer: 2
  },
  {
    id: 92,
    question: "Which one of these expressions best brings out the effect of the foot-print on the author?",
    options: ["Seen an apparition", "Stood like one thunder-struck", "Went up the shore", "Looked round himself"],
    answer: 0
  },
  {
    id: 93,
    question: "How does the author convince himself that the foot-print is a real one?",
    options: ["By finding the person who made it", "By being told about it by a witness", "By thinking about it for some time", "By examining it carefully and noticing its details"],
    answer: 3
  },
  {
    id: 94,
    question: "Which one of the following words best describes the emotion evoked by the footprint in the author?",
    options: ["Curiosity", "Indifference", "Fear", "Surprise"],
    answer: 3
  },
  {
    id: 95,
    question: "On finding the foot-print on the shore, what did the author do?",
    options: ["Did not pay much attention to it", "Observed it with curiosity", "Began to investigate its origin", "Ran away in fear"],
    answer: 2
  },
  {
    id: 96,
    question: "Which one of the following best describes the man's reaction to his problem? (Based on the next passage context)",
    options: ["The man is extremely upset to find the shirt burnt and frantically tries to repair the damage", "The hole in the shirt and the wife's anticipated nagging are minor problems, the greater one is that the man cannot find a needle", "Neither the shirt hole nor the nagging nor the lack of a needle is of great consequence", "The man is terrified of his wife and dreads her discovering the burnt shirt"],
    answer: 2
  },
  {
    id: 97,
    question: "Directions: Read the passage carefully.\nHe dropped off to sleep. The cigarette slipped out of his mouth and burnt a great black hole in his only shirt. The smart of the burn awoke him, and he got up, cursing under his breath, and fumbled in the dark for a needle in order to sew up the hole. Otherwise his wife would see it in the morning and would hag away aw at him for a couple of hours. But he could not find a needle. He fell asleep again.\nThe man wanted to sew the hole because",
    options: ["he wanted to avoid being scolded by his wife", "he had nothing else to do", "he had no other shirt", "he wanted to sleep again"],
    answer: 0
  },
  {
    id: 98,
    question: "The man got up to search for a needle Because",
    options: ["his wife would be very upset", "the cigarette had damaged his only shirt", "he wanted to mend the shirt", "the burn-hole was huge and black"],
    answer: 2
  },
  {
    id: 99,
    question: "The man woke up in the dark because",
    options: ["The cigarette had burnt his favorite shirt", "The cigarette had burnt his only shirt", "The cigarette had to be lit again", "The cigarette had burnt him"],
    answer: 3
  },
  {
    id: 100,
    question: "The cigarette fell out of the man's mouth Because",
    options: ["He fell off his stool", "He was surprised to see that it had made a hole in is shirt", "He fell asleep while smoking", "He fumbled in the dark for a needle"],
    answer: 2
  },
  {
    id: 101,
    question: "Directions: Read the passage carefully.\nAh! whatever could be said was said. All held him guilty. Even his own mother who claimed to understand him the best. All had betrayed him in his hour of need. Yet, there he was, still with a sparkling hope and knew that the truth must prevail. In the cold, dark and damp cell he never for a moment lost faith in God and goodness and was waiting anxiously for an angle to come, plead non guilty for him and free him of his miseries.\nThree of the following statements indicate that he had a sparkling hope. Which statement does not?",
    options: ["He had never lost faith in God.", "He was sure there was goodness.", "He could have evidence in his favor.", "He knew that the truth must prevail."],
    answer: 2
  },
  {
    id: 102,
    question: "Whatever others said about him, he",
    options: ["Betrayed no one.", "Thought over the problem.", "Never lost faith in goodness.", "Raised his voice against injustice."],
    answer: 2
  },
  {
    id: 103,
    question: "In the dark dungeon he always waited for",
    options: ["His mother.", "The jailer.", "The verdict freeing him of his miseries.", "The angle to come and plead for him."],
    answer: 3
  },
  {
    id: 104,
    question: "The truth must prevail means",
    options: ["He was true", "Angle will reveal truth", "Truth always wins in the end", "We must plead for the truth"],
    answer: 2
  },
  {
    id: 105,
    question: "Directions: Read the passage carefully.\nOnce while travelling by the local bus, I got a seat beside a very strange man. He seemed interested in every passenger aboard. He would stare at a person, scribble some odd mathematical notations on his long notebook and then move on to the next. Being quite interested in what he was doing I asked him what all those notations meant and then came the starling reply. He saw a man's face not as a single unit but as thousands of squares put together. He was in fact a statistical expert and a budding artist learning the art of graphics.\nThe man was scribbling down",
    options: ["The figures of co-passengers", "The details of thousands of squares put together", "Some mathematical formulae and calculations", "Some mathematical signs"],
    answer: 3
  },
  {
    id: 106,
    question: "The man caught author's attention because",
    options: ["He was sitting next to him.", "He was staring at every person in the bus.", "He would stare at every person and then scribble down some mathematical notation.", "He was budding artist learning the art of graphics."],
    answer: 2
  },
  {
    id: 107,
    question: "The author found that man's reply quite startling because",
    options: ["A statistical expert cannot be a budding Scientist", "A budding artist cannot be a statistical Expert", "Graphics is still a rare art form and he was learning in while travelling in a bus", "They fact that a man's face can be analyzed as thousands of squares|| was a strange concept."],
    answer: 3
  },
  {
    id: 108,
    question: "Directions: Read the passage carefully.\nWith the inevitable growth of specialization I see the universities facing two great dangers. First, it is very easy to get so involved in the technical details of education that the object of education is lost. And secondly, in an effort to condition a university to the needs of its students and to the needs of the state it may lose its power to make or mould those students into responsible men, capable of thinking for themselves and capable of expressing the results of their thoughts to there.\nThe author calls growth of specialization 'inevitable'. Which one of the following statements is likely to be the most correct reason for this inevitability?",
    options: ["Universities give grants only to do specialized work in different disciplines", "The professors and researchers in universities are competent only for specialized work", "Specialization helps economic growth of the nation.", "In an age of science and technology specialization becomes necessary"],
    answer: 3
  },
  {
    id: 109,
    question: "Which one of the following statements most correctly suggests the central theme of the passage?",
    options: ["The aim of education is specialization", "The aim of education is to mould the youth to work for the state", "The aim of education is to make the youth capable of independent thought and expression", "The aim of education is to enable the youth to each a comfortable living"],
    answer: 2
  },
  {
    id: 110,
    question: "Which one of the following statements most correctly suggests the warning implied in the passage?",
    options: ["University education should not be concerned with technical details.", "Universities should not subordinate themselves to the interests of the state.", "Universities should be concerned only with the needs of students.", "Universities should not go in for any specialization."],
    answer: 0
  },
  {
    id: 111,
    question: "Directions: Read the passage carefully.\nOne December night, a family had gathered around their fireside and piled it high with wood gathered from mountain streams and ruins of great trees that had come falling down the mountain sides. The fire roared and brightened the room with its light. The faces of the father and mother had a quiet gladness' the children laughed; the oldest daughter was the picture of happiness at seventeen' and the aged grandmother who sat sewing in the warmest place was the picture of happiness grown old.\nThe firewood had been",
    options: ["brought", "stolen", "collected", "found"],
    answer: 2
  },
  {
    id: 112,
    question: "The parents looked",
    options: ["serene", "cheerful", "gloomy", "dull"],
    answer: 1
  },
  {
    id: 113,
    question: "The oldest daughter looked",
    options: ["stupid", "glad", "intelligent", "mournful"],
    answer: 1
  },
  {
    id: 114,
    question: "Directions: Read the passage carefully.\nThe unpleasant feeling passed and she glanced guardedly up at him. He was walking unmarked in moonlight, innocent of her reaction to him. She felt then this thought had come to her before that there might be more to him than she had imagined. She felt ashamed she had never thanked him for the help he had given her father.\nShe glanced at him when",
    options: ["He walked alone and unnoticed in Moonlight", "She was sure that she was not being Noticed", "Her reactions did not have any effect on Him", "The unpleasant feeling passed"],
    answer: 3
  },
  {
    id: 115,
    question: "Her unpleasant feeling passed when",
    options: ["He did not take any notice of her", "The moonlight was beautiful", "She realized her sense of shame", "She looked carefully at him"],
    answer: 2
  },
  {
    id: 116,
    question: "Fill the blank with an appropriate word. 'My India' by Corbett deals ___ the author's familiarity with and love of India",
    options: ["in", "of", "at", "with"],
    answer: 3
  },
  {
    id: 117,
    question: "Fill the blank with an appropriate word. The Prime Minister insisted ___ fuel prices in the Cabinet meeting",
    options: ["to raise", "on raising", "in raising", "at raising"],
    answer: 1
  },
  {
    id: 118,
    question: "Fill the blank with an appropriate word. You will not be allowed to enter ___ at the city airport early",
    options: ["if", "unless", "when", "but"],
    answer: 1
  },
  {
    id: 119,
    question: "Fill the blank with an appropriate word. A trader was ___ on Thursday for carrying gold jewellery worth over 1 crore",
    options: ["hindered", "detained", "retained", "blocked"],
    answer: 1
  },
  {
    id: 120,
    question: "Fill the blank with an appropriate word. The principal has given his ___ to the match",
    options: ["except", "ascent", "refuse", "assent"],
    answer: 3
  }
    ]
  },
  {
    id: 21, title: "Mock Test 21", topic: "Full Length Mixed CDS English",
    questions: [
      {
    id: 1,
    question: "Find out the proper sequence of the given sentences.\nS1: Eighteen years ago, Germany became whole and free again after forty years of cruel partition.\nS6: On October 3, 1990, reunification was ceremoniously enacted.\nP: But on November 9, 1989, the Berlin Wall was miraculously breached.\nQ: Within ten months after the Wall came down, Germany had regained its nationalunity.\nR: Not many contemporaries had expected this to happen, or to happen within the span of their lifetime.\nS: The Cold War was suddenly over, the Iron Curtain collapsed, communism melted away.\nWhich one of the following is the correct sequence?",
    options: ["PRSQ", "RPQS", "RPSQ", "PRQS"],
    answer: 2
  },
  {
    id: 2,
    question: "Find out the proper sequence of the given sentences.\nS1: The ancestors of whales, it is said, lived on land, for they still have slight traces of hind-legs.\nS6: He has flippers on his sides to keep him balanced and layers of fat or oil under the skin which furnish heat and make the huge body light and buoyant.\nP: But ages ago, whales changed their home moving from the land to the sea.\nQ: He is shaped like a submarine boat, with a tail turned into a power paddle.\nR: The whale is suited to live in water.\nS: They are warm-blooded animals, and feed their babies as land mammals do.\nWhich one of the following is the correct sequence?",
    options: ["PRSQ", "SPRQ", "RQPS", "QPRS"],
    answer: 1
  },
  {
    id: 3,
    question: "Find out the proper sequence of the given sentences.\nS1: Poverty is a God's curse.\nS6: Is not poverty a God's boon!\nP: These persons get themselves enrolled as poor persons and get all the benefits of poverty.\nQ: It is not necessary for a person to be actually, poor for getting enrolled because it can be easily managed.\nR: It may be true for a few but to many it is just its opposite.\nS: Such persons consider it to be a source of enjoying life without earning enjoyment.\nThe proper sequence should be",
    options: ["RQPS", "QRSP", "RSPQ", "SRQP"],
    answer: 1
  },
  {
    id: 4,
    question: "Find out the proper sequence of the given sentences.\nS1: No one can seriously pretend to remain unaffected by advertisement.\nS6: Though they seem so varied all these advertisements have one thing in common: they make strong appeals to our emotions.\nP: Even in the sanctity of our living rooms advertisers pounce upon their helpless victims as they tune into their favorite radio or television programmers.\nQ: It is impossible to turn a blind eye to the solicitous overtures to buy this or that article that fill our streets, newspapers and magazines.\nR: Most often they bank upon our sense of fear for not doing or possessing this or that for our youth, beauty, health and security.\nS: No matter how hard we resist, clever little tunes and catch-phrases seep into our subconscious mind and stay there.\nThe proper sequence should be",
    options: ["PQSR", "QRPS", "RPSQ", "SQPR"],
    answer: 1
  },
  {
    id: 5,
    question: "Find out the proper sequence of the given sentences.\nS1: To a foreign learner, English pronunciation presents the greatest difficulty.\nS6: But a knowledge of Phonetics will help a great deal in learning correct English pronunciation.\nP: Words are spelt in one way and pronounced in another\nQ: For instance 'u' has different pronunciations in 'but', 'put', 'build' and 'bury'.\nR: The English language is notoriously unphonetic.\nS: The same letters give different sounds in different words.\nThe proper sequence should be",
    options: ["QRPS", "RQSP", "QRSP", "RPSQ"],
    answer: 1
  },
  {
    id: 6,
    question: "Find out the proper sequence of the given sentences.\nS1: Albert Edward did very well.\nS6: He then appointed a manager to take care of it.\nP: He started looking for a place to open the new shop.\nQ: He started his shop with a great enthusiasm.\nR: He did so well that he began to think of opening another shop.\nS: One fine morning he found it on a nearby street.\nThe proper sequence should be",
    options: ["PQRS", "RSPQ", "RPSQ", "PSRQ"],
    answer: 3
  },
  {
    id: 7,
    question: "Find out the proper sequence of the given sentences.\nS1: Isaac possessed a wonderful faculty of acquiring knowledge by the simplest means.\nS6: Thus, even in his boyish sports, he was continually searching out the secrets of Philosophy\nP: Yet nothing could be more simple.\nQ: You will never guess how the boy could compel that unseen wonder, the wind to tell him the measure of its strength.\nR: For instance, what methods do you suppose he took to find out the strength of the wind?\nS: He jumped against the wind and by the length of the jump he could calculate the force of the wind.\nThe proper sequence should be:",
    options: ["PQRS", "QRSP", "RQPS", "PSQR"],
    answer: 2
  },
  {
    id: 8,
    question: "Find out the proper sequence of the given sentences.\nS1: Man's growth from barbarism to civilization is supposed to be the theme of history.\nS6: In many ways, therefore, man has not made very great progress.\nP: Strong countries attack and oppress weaker ones.\nQ: But it is difficult to believe this ideal has been reached.\nR: There is ample evidence of barbarism even today.\nS: Individuals too exploit their fellows.\nThe correct sequence should be:",
    options: ["PRSQ", "QSPR", "QRSP", "RPSQ"],
    answer: 0
  },
  {
    id: 9,
    question: "Find out the proper sequence of the given sentences.\nS1: Over-eating is one of the most wasteful practices among those who can afford it.\nS6: The evening meal should be light and should be taken three or four hours before going to bed.\nP: It is largely wasted.\nQ: A heavy meal at night before retiring is the fashion with many.\nR: While sleeping, this food is converted into excess fat and thus makes a person fat and ungainly.\nS: Three to five hours are needed to digest the food.\nThe proper sequence should be:",
    options: ["PQSR", "QPSR", "QSRP", "SRQP"],
    answer: 2
  },
  {
    id: 10,
    question: "Find out the proper sequence of the given sentences.\nS1: The earth was initially very hot and without an atmosphere.\nS6: But it contained a lot of other gases that are poisonous to us.\nP: Because it contained no oxygen.\nQ: The atmosphere came from the emission of gases from the rocks.\nR: In the course of time it cooled and acquired an atmosphere.\nS: This early atmosphere was not one in which we could have survived.\nThe proper sequence should be",
    options: ["RPSQ", "PSRQ", "SPQR", "QRPS"],
    answer: 0
  },
  {
    id: 11,
    question: "Find out the proper sequence of the given sentences.\nS1: The woman who lives a normal life is able to check the swelling conceit and egotism of her men folk simply because her outlook is so different.\nS6: And both ranges of interest make her what only fools deny her to be, namely, essentially practical; her eye is steadily fixed on the concrete thing, and she mistrusts that chasing of the wild goose which is one of the chief pastimes and delights of man.\nP: She is primarily concerned with little ordinary things, the minutiae of talk and behavior for example, on the one hand, and with very big ones, the colossal elementary facts of life, such as birth, mating and death on the other.\nQ: The first are personal and particular;\nR: whereas the second, those enormous facts about life which women are never allowed to lose sight of, are, of course, universal, meaning just as much in the Fiji Islands as they do here.\nS: Her interests are at once narrower and wider than those of men. It is more personal and yet more impersonal.\nThe proper sequence should be:",
    options: ["PQSR", "PRSQ", "SPQR", "SRPQ"],
    answer: 3
  },
  {
    id: 12,
    question: "Find out the proper sequence of the given sentences.\nS1: I had my eye especially on the long jump.\nS6: He turned out to be a German named Luz Long.\nP: Everyone expected me to win that Olympic event hands down.\nQ: I was in for a surprise.\nR: When the time came for the long jump trials, I was startled to see a tall boy hitting the pit at almost 26 feet on his practice leaps.\nS: A year before I had set the world record of 26 feet 3 inches.\nThe proper sequence should be",
    options: ["PQRS", "PSQR", "PRSQ", "SRPQ"],
    answer: 1
  },
  {
    id: 13,
    question: "Find out the proper sequence of the given sentences.\nS1. The lead story\nP. at 4 AM\nQ. in tonight's news\nR. concerns the fire\nS. which engulfed the Columbia College\nS6. this morning.",
    options: ["RSPQ", "QRSP", "QRPS", "RPSQ"],
    answer: 1
  },
  {
    id: 14,
    question: "Directions: In these questions, the first and last sentence of the passage are numbered S1 and S6. The rest of the passage is split into four parts and named P,Q,R,S. These four parts are not given in proper order.\nS1. There are examinations at school which a pupil can pass by cramming the texts.\nS6. Thus, reading, reflection and experience are the three stages in gaining spiritual knowledge.\nP. But for spiritual knowledge mere memory of holy texts will be of no use in passing the tests.\nQ. One can score in them by the power of memory.\nR. A competent guru alone can provide the necessary guidance to an earnest disciple.\nS. What the text says has to be reflected upon and experienced by the speaker.",
    options: ["SRPQ", "RSQP", "PRSQ", "QPSR"],
    answer: 3
  },
  {
    id: 15,
    question: "Find out the proper sequence of the given sentences.\nS1. Smoke billowed up between the plants.\nS6. Most people bore the shock bravely.\nP. Passengers were told to be ready to quit the ship.\nQ. The rising gale fanned the shouldering fire. Everyone now knew there was a fire on board.\nR. Flames broke out here and there.\nS. And sooner or later there comes a complete break down.",
    options: ["SRQP", "QPSR", "RSPQ", "QSRP"],
    answer: 3
  },
  {
    id: 16,
    question: "Find out the proper sequence of the given sentences.\nS1. My uncle Martin went to live in a hamlet.\nS6. The parrot did not like to speak.\nP. But it was a very lazy parrot.\nQ. So martin bought a parrot.\nR. Martin's neighbour told him that he must buy a parrot.\nS. Every home there had a parrot as a custom.",
    options: ["RSQP", "SRPQ", "PQSR", "QPSR"],
    answer: 0
  },
  {
    id: 17,
    question: "Find out the proper sequence of the given sentences.\nS1. In our home everyone drinks milk at least once a day.\nS6. Probably he needs more milk than we.\nP. All these we owe to our milkman\nQ. We, the children get milk twice a day.\nR. He says, he is 18, but he is not sure.\nS. We also eat curd, and enjoy buttermilk.",
    options: ["SRPQ", "QSPR", "PRQS", "PSRQ"],
    answer: 1
  },
  {
    id: 18,
    question: "Find out the proper sequence of the given sentences.\nS1. The student came late to the school.\nS6. It was a bad day for him.\nP. He went home weeping.\nQ. The watchman didn't allow him inside the school.\nR. The boy was waiting outside for some time.\nS. He then decided to go home.",
    options: ["QSPR", "QSRP", "QRSP", "QPSR"],
    answer: 2
  },
  {
    id: 19,
    question: "Find out the proper sequence of the given sentences.\nS1. There was a lamp hanging on the wall.\nS6. Then he put more Jewels inside his shirt on top of the lamp.\nP. Then he picked a lot of jewels off the trees in the garden.\nQ. He put the lamp inside his shirt.\nR. He put them in his pockets.\nS. Alladdin climbed a ladder and took down the lamp,",
    options: ["PRQS", "RSPQ", "SQPR", "QSRP"],
    answer: 2
  },
  {
    id: 20,
    question: "Find out the proper sequence of the given sentences.\nS1. But at that moment I glanced round at the crowd that had followed me.\nS6. They did not like me, but with the magical rifle in my hands, I was momentarily worth watching\nP. It was an immense crowd, two thousand at the least and growing every minute.\nQ. They were watching me as they would watch a conjurer about to perform a trick.\nR. I looked at the sea of yellow faces above the garish clothes, faces all happy and excited over this bit of fun, all certain that the elephant was going to be shot.\nS. It blocked the road for a long distance on either side.",
    options: ["RPQS", "QSRP", "SRPQ", "PSRQ"],
    answer: 3
  },
  {
    id: 21,
    question: "Find the most opposite word in meaning. The evidence against the accused is conclusive.",
    options: ["powerful", "indecisive", "exclusive", "partial"],
    answer: 1
  },
  {
    id: 22,
    question: "Find the most opposite word in meaning. BARREN",
    options: ["Wet", "Rich", "Fertile", "Exception"],
    answer: 2
  },
  {
    id: 23,
    question: "Find the most opposite word in meaning. Popular fiction in a sense has enriched world literature.",
    options: ["devalued", "undervalued", "depreciated", "impoverished"],
    answer: 3
  },
  {
    id: 24,
    question: "Find the most opposite word in meaning. IMPERIOUS",
    options: ["Characterless", "Impermanent", "Imperfect", "Submissive"],
    answer: 3
  },
  {
    id: 25,
    question: "Find the most opposite word in meaning. I find his view repugnant.",
    options: ["amiable", "repulsive", "amoral", "apolitical"],
    answer: 0
  },
  {
    id: 26,
    question: "Find the most similar word in meaning. HOSTILITY",
    options: ["Illness", "Enmity", "Disturbance", "Derogatory"],
    answer: 1
  },
  {
    id: 27,
    question: "Find the most similar word in meaning. CONSENSUS",
    options: ["Awareness", "General agreement", "Careful observation", "Praiseworthy"],
    answer: 1
  },
  {
    id: 28,
    question: "Find the most similar word in meaning. The spectators looked at the batsman in amazement when he hit sixer after sixer.",
    options: ["shock", "wonder", "surprise", "suspicion"],
    answer: 1
  },
  {
    id: 29,
    question: "Find the most similar word in meaning. EXPLICIT",
    options: ["Immediate", "Plainly stated", "Marked", "Revealing the secret"],
    answer: 1
  },
  {
    id: 30,
    question: "Find the most similar word in meaning. The eyewitness testimony was incontrovertible.",
    options: ["disputable", "debatable", "unacceptable", "unquestionable"],
    answer: 3
  },
  {
    id: 31,
    question: "Find the grammatical error in the sentence if any. Eighty-five thousand rupees (a)/ is a large sum of money (b)/ to earn in a month (c)/ No error (d)",
    options: ["Eighty-five thousand rupees", "is a large sum of money", "to earn in a month", "No error"],
    answer: 3
  },
  {
    id: 32,
    question: "Find the grammatical error in the sentence if any. You will come (a)/ to my party tomorrow (b)/ isn't it (c)/ no error (d)",
    options: ["You will come", "to my party tomorrow", "Isn't it", "No error"],
    answer: 2
  },
  {
    id: 33,
    question: "Find the grammatical error in the sentence if any. He is guilty (a)/ for killing (b)/ an innocent bird (c)/ No error (d)",
    options: ["He is guilty", "for killing", "an innocent bird", "No error"],
    answer: 1
  },
  {
    id: 34,
    question: "Find the grammatical error in the sentence if any. The young man (a)/ was surprised (b)/perhaps a shade scandalized (c)/ No error (d)",
    options: ["The young man", "was surprised", "perhaps a shade scandalized", "No error"],
    answer: 3
  },
  {
    id: 35,
    question: "Find the grammatical error in the sentence if any. The box of eggs (a)/ are lying (b)/ on the table (c)/ No error (d)",
    options: ["The box of eggs", "are lying", "on the table", "No error"],
    answer: 1
  },
  {
    id: 36,
    question: "Find the grammatical error in the sentence if any. The whole block of flats (a)/ including two shops were (b)/destroyed in fire (c) / No error (d)",
    options: ["The whole block of flats", "including two shops were", "destroyed in fire", "No error"],
    answer: 1
  },
  {
    id: 37,
    question: "Find the grammatical error in the sentence if any. Shakespeare has written(a)/ many plays (b)/as well as some poetries (c)/ No error (d)",
    options: ["Shakespeare has written", "many plays", "as well as some poetries", "No error"],
    answer: 2
  },
  {
    id: 38,
    question: "Find the grammatical error in the sentence if any. Our football team (a) / comprises of (b) / eleven skilled players (c)/ No error (d)",
    options: ["Our football team", "comprises of", "eleven skilled players", "No error"],
    answer: 1
  },
  {
    id: 39,
    question: "Find the grammatical error in the sentence if any. Just as (a)/ I was entering the room (b) / the family was going for a party (c)/ No error (d)",
    options: ["Just as", "I was entering the room", "the family was going for a party", "No error"],
    answer: 2
  },
  {
    id: 40,
    question: "Find the grammatical error in the sentence if any. A person who sticks to one thing (a) is sure to succeed in the end (b) in spite of Initial difficulties (c) No Error (d)",
    options: ["A person who sticks to one thing", "is sure to succeed in the end", "in spite of Initial difficulties", "No Error"],
    answer: 3
  },
  {
    id: 41,
    question: "Find the grammatical error in the sentence if any. the beautiful young girl (a)/ jumped in the river (b)/ in state of depression (c)/ No error (d)",
    options: ["the beautiful young girl", "jumped in the river", "in state of depression", "No error"],
    answer: 1
  },
  {
    id: 42,
    question: "Find the grammatical error in the sentence if any. He flew (a)/ over extensively(b)/ the Pacific last winter(c)/ No error (d)",
    options: ["He flew", "over extensively", "the Pacific last winter", "No error"],
    answer: 1
  },
  {
    id: 43,
    question: "Find the grammatical error in the sentence if any. The poor man saves the money(a)/ but then he began to worry(b) / that thieves might take it away(c)/ No error (d)",
    options: ["The poor man saves the money", "but then he began to worry", "that thieves might take it away", "No error"],
    answer: 0
  },
  {
    id: 44,
    question: "Find the grammatical error in the sentence if any. Everyone were happy (a) / to hear (b) / about his success (c) / No error (d)",
    options: ["Everyone were happy", "to hear", "about his success", "No error"],
    answer: 0
  },
  {
    id: 45,
    question: "Find the grammatical error in the sentence if any. Bobby learnt the (a) / alphabets at the (b) / age of two (c) / No error (d)",
    options: ["No error", "age of two", "Bobby learnt the", "alphabets at the"],
    answer: 3
  },
  {
    id: 46,
    question: "Find the grammatical error in the sentence if any. Things in Nature only to appear again die a temporary death.",
    options: ["only to appear again", "die a temporary death", "Things in Nature", "No error"],
    answer: 1
  },
  {
    id: 47,
    question: "Find the grammatical error in the sentence if any. (a) The article suggests that when a person is under un-usual stress(b)you should be especially careful(c)to eat a well-balanced diet(d)No error",
    options: ["The article suggests that when a person is under un- usual stress", "you should be especially careful", "to eat a well-balanced diet", "No error"],
    answer: 1
  },
  {
    id: 48,
    question: "Find the grammatical error in the sentence if any. Do you think you could lend me a good pairs of glouse to wear to the wedding?",
    options: ["Do you think you could lend me", "to wear to the wedding ?", "a good pairs of grouse", "No error"],
    answer: 2
  },
  {
    id: 49,
    question: "Find the grammatical error in the sentence if any. The door should be keep closed",
    options: ["keep closed", "No Error", "should be", "The door"],
    answer: 0
  },
  {
    id: 50,
    question: "Find the grammatical error in the sentence if any. The baby was (a)/ clinging with her (b)/ mother in fear (c)/ No error (d)",
    options: ["The baby was", "clinging with her", "mother in fear", "No error"],
    answer: 1
  },
  {
    id: 51,
    question: "With six of its neighbours\nP: there is a renewed warning for India\nQ: and safeguard its own strategic interests\nR: ranking high on global roster of failed States\nS: to reassess its policy towards them\nWhich one of the following is the correct sequence?",
    options: ["QPSR", "PQRS", "PRQS", "RPSQ"],
    answer: 3
  },
  {
    id: 52,
    question: "I bow my head\nP: world of reality\nQ: writers and artists, through their lmagination\nR: transform the details of the\nS: in reverence to our ancestors\nWhich one of the following is the correct sequence?",
    options: ["SPQR", "QRPS", "QPSR", "SRQP"],
    answer: 1
  },
  {
    id: 53,
    question: "Jane planned (P)/ some stamps (Q)/ to buy (R)/ this afternoon. (S)\nWhich one of the following is the correct sequence?",
    options: ["PRQS", "PSQR", "QRPS", "QSPR"],
    answer: 0
  },
  {
    id: 54,
    question: "Whenever I am with an old friend of mine (P)/ in New Delhi (Q)/ to have dinner(R)/ I always try (S).\nThe correct sequence should be",
    options: ["S-Q-P-R", "Q-S-R-P", "R-P-S-Q", "P-R-Q-S"],
    answer: 1
  },
  {
    id: 55,
    question: "In the Middle Ages, there was little progress/(P) either intellectual or social/(Q)with the result that/(R) teaching became the exclusive prerogative of the church/(S).\nWhich one of the following is the correct sequence?",
    options: ["PQRS", "SRPQ", "PRSQ", "QPRS"],
    answer: 1
  },
  {
    id: 56,
    question: "It has been like (P) inheriting some money (Q) and afterwards (R) marrying for love (S) through the wife\nThe correct sequence should be",
    options: ["RQPS", "PSQR", "SPQR", "PQSR"],
    answer: 0
  },
  {
    id: 57,
    question: "In his innocence (P) I believed (Q) of the charge (R) and aquittal (S)\nThe correct sequence should be",
    options: ["SQRP", "QPSR", "PRSQ", "RPQS"],
    answer: 1
  },
  {
    id: 58,
    question: "The Secretary announced that\nP: to find an answer to these questions\nQ: in an attempt\nR: a national workshop on technical training had been organized\nS: by the Confederation of Engineering Industry\nWhich one of the following is the correct sequence?",
    options: ["P-R-S-Q", "R-P-Q-S", "P-R-Q-S", "R-P-S-Q"],
    answer: 2
  },
  {
    id: 59,
    question: "Creative\nP: for their sense of the beautiful in\nQ: nature and for their foresight in investing\nR: manifestations of nature with a religious\nS: significance\nWhich one of the following is the correct sequence?",
    options: ["Q-R-S-P", "S-P-Q-R", "Q-P-S-R", "S-R-Q-P"],
    answer: 1
  },
  {
    id: 60,
    question: "Indeed,\nP: on how to nurture young talent at the grassroots Level\nQ: as the powerhouse of women's hockey\nR: is an instructive lesson for Indian hockey Bosses\nS: the non-descript town's emergence\nWhich one of the following is the correct sequence?",
    options: ["Q-S-R-P", "S-Q-P-R", "S-Q-R-P", "Q-S-P-R"],
    answer: 2
  },
  {
    id: 61,
    question: "Improve the underlined part in the sentence if required.\nYour dress is the same like mine.",
    options: ["the same as", "as same as", "similar like", "No improvement"],
    answer: 0
  },
  {
    id: 62,
    question: "Improve the underlined part in the sentence if required.\nThe camera I bought recently is not convenient.",
    options: ["easy to use", "hard to use", "difficult to use", "No improvement"],
    answer: 0
  },
  {
    id: 63,
    question: "Improve the underlined part in the sentence if required.\nThe government can see scarcely any valid reason to launch an inquiry.",
    options: ["cannot scarcely see any valid reason", "can see any valid reason scarcely", "can scarcely see any valid reason", "No improvement"],
    answer: 2
  },
  {
    id: 64,
    question: "Improve the underlined part in the sentence if required.\nThere is an error in grammar in this sentence.",
    options: ["a written error", "a grammatical error", "a grammar error", "No improvement"],
    answer: 1
  },
  {
    id: 65,
    question: "Improve the underlined part in the sentence if required.\nThe mother with her children were expected.",
    options: ["was", "will", "have", "No improvement"],
    answer: 0
  },
  {
    id: 66,
    question: "Improve the underlined part in the sentence if required.\nThe air conditioner has made ceiling fans a little redundant in today's world.",
    options: ["superfluous", "extinct", "obsolete", "No improvement"],
    answer: 2
  },
  {
    id: 67,
    question: "Improve the underlined part in the sentence if required.\nHe speaks not only English but Hindi as well.",
    options: ["as well as Hindi", "Hindi too", "also Hindi", "No improvement"],
    answer: 2
  },
  {
    id: 68,
    question: "Improve the underlined part in the sentence if required.\nIt was fortunate that the time bomb had burst only after the crowd had dispersed.",
    options: ["exploded", "No Improvement", "blown up", "erupted"],
    answer: 0
  },
  {
    id: 69,
    question: "Improve the underlined part in the sentence if required.\nGauri was waiting for Hema and I.",
    options: ["Gauri was waiting for Hema and me", "Gauri were waiting for Hema and me", "Gauri were waiting for Hema and I", "No improvement"],
    answer: 0
  },
  {
    id: 70,
    question: "Improve the underlined part in the sentence if required.\nAs Rees was going to town in the High Street a savage dog attacked him and bit him.",
    options: ["going to town a savage dog attacked him and bit him in the High Street", "in the High Street a savage dog attacked him and bit him in the town", "going to town in the High Street a savage dog bit him and attacked him", "No improvement"],
    answer: 0
  },
  {
    id: 71,
    question: "Improve the underlined part in the sentence if required.\nOne of my friends are going to Mumbai tomorrow.",
    options: ["will", "is", "has been", "No improvement"],
    answer: 1
  },
  {
    id: 72,
    question: "Improve the underlined part in the sentence if required.\nAs I am suffering from fever so grant me leave for two days.",
    options: ["and grant me", "please grant me", "grant myself", "No improvement"],
    answer: 1
  },
  {
    id: 73,
    question: "Improve the underlined part in the sentence if required.\nHe learnt the lesson with great care.",
    options: ["carefully", "carelessly", "with care", "No improvement"],
    answer: 0
  },
  {
    id: 74,
    question: "Improve the underlined part in the sentence if Required.\nThe notorious criminal went to the police to go to prison.",
    options: ["submitted to the police", "surrendered himself before the police", "No improvement", "gave himself up for the police"],
    answer: 1
  },
  {
    id: 75,
    question: "Improve the underlined part in the sentence if required.\nYou must endure what you cannot cure.",
    options: ["accept", "suffer", "prevail", "No Improvement"],
    answer: 3
  },
  {
    id: 76,
    question: "Improve the underlined part in the sentence if Required.\nThe equipment were faulty.",
    options: ["equipment were", "equipments are", "equipment was", "No improvement"],
    answer: 2
  },
  {
    id: 77,
    question: "Manor is so credible that he immediately believed my story.",
    options: ["No improvement", "credulous", "innocent", "creditable"],
    answer: 1
  },
  {
    id: 78,
    question: "Improve the underlined part in the sentence if required.\nJournalism and medicine would be two of his career options.",
    options: ["No improvement", "will be", "could be", "might be"],
    answer: 3
  },
  {
    id: 79,
    question: "Improve the underlined part in the sentence if required.\nMy sister does not know whether tomorrow can be a holiday for her.",
    options: ["whether tomorrow is a holiday to her", "whether tomorrow will be a holiday for her", "No improvement", "whether tomorrow is a holiday for her."],
    answer: 3
  },
  {
    id: 80,
    question: "Improve the underlined part in the sentence if required.\nThe Sutlej has changed its path.",
    options: ["journey", "course", "line", "No improvement"],
    answer: 1
  },
  {
    id: 81,
    question: "Directions: Read the passage carefully and choose the best answer.\nThen we are faced with a choice ... what does 'then' refer to?",
    options: ["When automation takes over many aspects of human life", "The present state of civilization", "The past stage of civilization", "After having provided the basic essentials of life"],
    answer: 3
  },
  {
    id: 82,
    question: "What does the passage suggest about the use of technology?",
    options: ["It creates new and essential needs for Mankind", "It is opposed to the basic essentials of life", "It is complementary to a raised standard of living", "It is responsible for man's love of comfort and happiness"],
    answer: 2
  },
  {
    id: 83,
    question: "What does increased use of technology imply?",
    options: ["An advanced stage in human civilization", "A backward step in human culture", "Unnecessary comfort and happiness for Mankind", "Man's zest for more and more work"],
    answer: 1
  },
  {
    id: 84,
    question: "What does the author suggest?",
    options: ["Man will gradually rise above his present stage in civilization.", "Man will gradually settle down to the same stage with fewer hours of work.", "Man will gradually raise his standard of living by working longer hours.", "Man will gradually earn a given standard of living with the help of technology."],
    answer: 1
  },
  {
    id: 85,
    question: "What is the central point that the passage emphasizes? (From 'ideas are explosive' passage)",
    options: ["It is unnecessary to define dangerous ideas", "Dangerous ideas are born out of the enjoyment of freedom", "A well-governed state is unaffected by dangerous ideas", "Dangerous ideas originate from man's preoccupation with politics"],
    answer: 1
  },
  {
    id: 86,
    question: "From a close study of the passage, which one of the following statementsemerges most clearly?",
    options: ["The author is against the exercise of political freedom", "He is indifferent to dangerous and explosive ideas", "He welcomes violence as a method to change governments", "He warns that violence is the outcome of popular dissatisfaction with the government"],
    answer: 3
  },
  {
    id: 87,
    question: "The author says, We cling eagerly to out accustomed ways. Which one of the following statements may be considered as the assumption of the author?",
    options: ["We are afraid of social changes", "Mankind is averse to any disorder", "We have developed inertia that makes us incapable of social action", "There is an all round lack of initiative in the society"],
    answer: 2
  },
  {
    id: 88,
    question: "Which of the following statements may most correctly bring out the significance of the opinion of Burke quoted in the passage?",
    options: ["Burke advocated violence against injustice", "Burke's opinion coincides with the author's opinion on explosive and dangerous ideas", "Burke hated any popular uprising", "Burke had no belief in political liberty"],
    answer: 0
  },
  {
    id: 89,
    question: "Who is a typical unhappy man?",
    options: ["One who has been deprived of normal satisfaction in youth", "One who finds life unbearable and attempts suicide", "One who does not mind momentary Unhappiness", "One who seeks every form of satisfaction"],
    answer: 0
  },
  {
    id: 90,
    question: "One sided direction refers to the pursuit of which one of the following?",
    options: ["Drinking and forgetfulness", "The satisfaction one had been deprived of", "Activities leading to happiness", "Every form of psychological satisfaction"],
    answer: 2
  },
  {
    id: 91,
    question: "Which one of the following is the correct statement? Drinking helps the unhappy only to",
    options: ["forget their dissatisfaction", "get sublime happiness", "get the motivational needs fulfilled", "concentrate harder"],
    answer: 0
  },
  {
    id: 92,
    question: "What does becoming less alive imply?",
    options: ["Neglect of health", "Decline in moral values", "Living in a make believe world", "Leading a sedentary way of living"],
    answer: 2
  },
  {
    id: 93,
    question: "Which one of the following is the correct statement? According to the writer we must",
    options: ["ignore an offence if it is nice", "forgive people if they bring us nice Presents", "forgive pretty offenders", "not punish each and every offence"],
    answer: 3
  },
  {
    id: 94,
    question: "Which one of the following is the correct statement? We must",
    options: ["be blind if we want to forgive others", "be blind to the faults of our friends", "be indifferent to what others do", "overlook certain things"],
    answer: 3
  },
  {
    id: 95,
    question: "Which one of the following is the correct statement? In ancient times people were",
    options: ["ordered to lose their tempers", "told that it was not good to have an unforgiving temper", "permitted to lose their tempers and not forgive their enemies", "advised to forgive each and every offence committed by both friends and foes"],
    answer: 2
  },
  {
    id: 96,
    question: "What is the underlying tone of the passage?",
    options: ["We must be forgiving in general.", "We must forgive our friends.", "There is no limit whatsoever to our duty to forgive.", "We must always punish the wrong doer."],
    answer: 0
  },
  {
    id: 97,
    question: "What is the Continent in the context of the passage?",
    options: ["An island", "Africa", "The countryside", "Europe"],
    answer: 3
  },
  {
    id: 98,
    question: "What does the author mean by 'buck up'?",
    options: ["Buckle yourself up", "Stand up", "Cheer up", "Shut up"],
    answer: 2
  },
  {
    id: 99,
    question: "Why was the Indian friend plunged in despair?",
    options: ["He was hopeless.", "He experienced racial discrimination.", "He would never be so happy again.", "He had spent lot of money."],
    answer: 0
  },
  {
    id: 100,
    question: "What does But in me the Englishman came out strong imply?",
    options: ["He was a strong Englishman", "He had the typical English character", "The Englishman went out of him", "He started following Indian traditions"],
    answer: 1
  },
  {
    id: 101,
    question: "What is the author's intention in the passage?",
    options: ["To contrast the Indian character with the English character", "To show that an Indian is sorrowful", "To ridicule the Indian traditions", "To praise the Englishman"],
    answer: 0
  },
  {
    id: 102,
    question: "What does the author mean by 'appallingly'?",
    options: ["He is making an appeal to the leaders of the masses", "In disconcertingly large numbers", "Very interesting", "Unpredictably"],
    answer: 1
  },
  {
    id: 103,
    question: "Which one of the following is the correct statement? According to the writer Nazi solution is",
    options: ["the easiest solution", "the readiest solution", "the national solution", "the Hitler an solution"],
    answer: 3
  },
  {
    id: 104,
    question: "Which one of the following is the correct statement? The author thinks that the other solution is much less thrilling because it is",
    options: ["dull", "not based on love", "based on tolerance", "lacking in adventure"],
    answer: 1
  },
  {
    id: 105,
    question: "Which one of the following is the correct statement? The author prefers the second solution because",
    options: ["He likes it.", "He is not a Nazi.", "He is essentially being a democrat.", "There is no other way."],
    answer: 2
  },
  {
    id: 106,
    question: "What does 'Nature' in the passage mean?",
    options: ["Countryside covered with plants and trees", "Physical power that created the world", "Inherent things that determine character", "Practical study of plants and animals"],
    answer: 0
  },
  {
    id: 107,
    question: "Which one of the following is the correct statement? According to the passage",
    options: ["Beauty is only skin-deep.", "Everything is beautiful in its natural state.", "There is beauty in Nature.", "Nature is a moray teacher."],
    answer: 2
  },
  {
    id: 108,
    question: "What does the writer suggest?",
    options: ["We should not modernize, so that Nature can be preserved.", "While modernizing we should be careful not to destroy Nature completely.", "All Nature has been destroyed by modern living.", "Carving out Natural reserves will hamper the growth of industries."],
    answer: 1
  },
  {
    id: 109,
    question: "What does 'struggle' in the passage mean?",
    options: ["Man's struggle to exist in the world.", "Man's struggle to save Nature.", "Man's struggle to catch up with modern trends.", "Man's struggle to conserve oxygen."],
    answer: 1
  },
  {
    id: 110,
    question: "Why a beautiful landscape will fill us with 'infinite satisfaction'?",
    options: ["We love beauty.", "It is full of green vegetation.", "It will ensure our future existence.", "It will show our command over Nature."],
    answer: 2
  },
  {
    id: 111,
    question: "The author seems to think that others",
    options: ["Feel happy when we slip back to our old ways.", "Do not really want us to improve ourselves.", "Are ready to tease and laugh at our attempts.", "Might embarrass us by praising our attempts."],
    answer: 2
  },
  {
    id: 112,
    question: "The author says that most of us fail in our attempts at self improvement because",
    options: ["We set too high goals for ourselves.", "We do not have the persistence of mind.", "Our nature is such that we cannot become perfect.", "Certain imperfections have become a part and parcel of our lives."],
    answer: 1
  },
  {
    id: 113,
    question: "The author seems to imply that many are inveterate smokers because.",
    options: ["We want to be so perfect that we include some items regularly.", "We have been so regularly doing certain things that they have become monotonous.", "In spite of repeated failures, we still would like to try one more time.", "Some favourite actions if repeated often could become monotonous."],
    answer: 2
  },
  {
    id: 114,
    question: "The phrase formidable lists of do's and don'ts means that",
    options: ["The bad points of our character are Formidable", "The list is so long that it is frightening.", "The things that need to be included is frightening.", "The realisation that we are so imperfect is frightening."],
    answer: 1
  },
  {
    id: 115,
    question: "The phrase formidable lists of do's and don'ts means that",
    options: ["The bad points of our character are formidable", "The list is so long that it is frightening.", "The things that need to be included is frightening", "The realisation that we are so imperfect is frightening."],
    answer: 1
  },
  {
    id: 116,
    question: "Fill the blank with an appropriate word.\nAll is not well ___ the automobile sector",
    options: ["down", "in", "to", "of"],
    answer: 3
  },
  {
    id: 117,
    question: "Fill the blank with an appropriate word.\nThe statue ___ a global symbol of Freedom",
    options: ["stands", "stands for", "as", "stands against"],
    answer: 2
  },
  {
    id: 118,
    question: "Fill the blank with an appropriate word.\nThe more he remonstrated ___ referee the worse the situation became",
    options: ["with", "for", "at", "to"],
    answer: 0
  },
  {
    id: 119,
    question: "Fill the blank with an appropriate word.\nShe ___ college late that day",
    options: ["was reaching", "reaching", "is reached", "reached"],
    answer: 3
  },
  {
    id: 120,
    question: "Fill the blank with an appropriate word.\nThat car is throwing ___ a lot of smoke",
    options: ["out", "up", "away", "in"],
    answer: 0
  },
]
  },
  {
    id: 22, title: "Mock Test 22", topic: "Full Length Mixed CDS English",
    questions: [
      {
    id: 1,
    question: "Find out the proper sequence of the given sentences.\nS1: Eighteen years ago, Germany became whole and free again after forty years of cruel partition.\nS6: On October 3, 1990, reunification was ceremoniously enacted.\nP: But on November 9, 1989, the Berlin Wall was miraculously breached.\nQ: Within ten months after the Wall came down, Germany had regained its national unity.\nR: Not many contemporaries had expected this to happen, or to happen within the span of their lifetime.\nS: The Cold War was suddenly over, the Iron Curtain collapsed, communism melted away.\nWhich one of the following is the correct sequence?",
    options: ["PRSQ", "RPQS", "RPSQ", "PRQS"],
    answer: 2
  },
  {
    id: 2,
    question: "Find out the proper sequence of the given sentences.\nS1: The ancestors of whales, it is said, lived on land, for they still have slight traces of hind-legs.\nS6: He has flippers on his sides to keep him balanced and layers of fat or oil under the skin which furnish heat and make the huge body light and buoyant.\nP: But ages ago, whales changed their home moving from the land to the sea.\nQ: He is shaped like a submarine boat, with a tail turned into a power paddle.\nR: The whale is suited to live in water.\nS: They are warm-blooded animals, and feed their babies as land mammals do.\nWhich one of the following is the correct sequence?",
    options: ["PRSQ", "SPRQ", "RQPS", "QPRS"],
    answer: 1
  },
  {
    id: 3,
    question: "Find out the proper sequence of the given sentences.\nS1: Poverty is a God's curse.\nS6: Is not poverty a God's boon!\nP: These persons get themselves enrolled as poor persons and get all the benefits of poverty.\nQ: It is not necessary for a person to be actually, poor for getting enrolled because it can be easily managed.\nR: It may be true for a few but to many it is just its opposite.\nS: Such persons consider it to be a source of enjoying life without earning enjoyment.\nThe proper sequence should be",
    options: ["RQPS", "QRSP", "RSPQ", "SRQP"],
    answer: 1
  },
  {
    id: 4,
    question: "Find out the proper sequence of the given sentences.\nS1: No one can seriously pretend to remain unaffected by advertisement.\nS6: Though they seem so varied all these advertisements have one thing in common: they make strong appeals to our emotions.\nP: Even in the sanctity of our living rooms advertisers pounce upon their helpless victims as they tune into their favorite radio or television programmers.\nQ: It is impossible to turn a blind eye to the solicitous overtures to buy this or that article that fill our streets, newspapers and magazines.\nR: Most often they bank upon our sense of fear for not doing or possessing this or that for our youth, beauty, health and security.\nS: No matter how hard we resist, clever little tunes and catch-phrases seep into our subconscious mind and stay there.\nThe proper sequence should be",
    options: ["PQSR", "QRPS", "RPSQ", "SQPR"],
    answer: 1
  },
  {
    id: 5,
    question: "Find out the proper sequence of the given sentences.\nS1: To a foreign learner, English pronunciation presents the greatest difficulty.\nS6: But a knowledge of Phonetics will help a great deal in learning correct English pronunciation.\nP: Words are spelt in one way and pronounced in another\nQ: For instance u' has different pronunciations in but', put', build' and bury'.\nR: The English language is notoriously unphonetic.\nS: The same letters give different sounds in different words.\nThe proper sequence should be",
    options: ["QRPS", "RQSP", "QRSP", "RPSQ"],
    answer: 1
  },
  {
    id: 6,
    question: "Find out the proper sequence of the given sentences.\nS1: Albert Edward did very well.\nS6: He then appointed a manager to take care of it.\nP: He started looking for a place to open the new shop.\nQ: He started his shop with a great enthusiasm.\nR: He did so well that he began to think of opening another shop.\nS: One fine morning he found it on a nearby street.\nThe proper sequence should be",
    options: ["PQRS", "RSPQ", "RPSQ", "PSRQ"],
    answer: 3
  },
  {
    id: 7,
    question: "Find out the proper sequence of the given sentences.\nS1: Isaac possessed a wonderful faculty of acquiring knowledge by the simplest means.\nS6: Thus, even in his boyish sports, he was continually searching out the secrets of Philosophy\nP: Yet nothing could be more simple.\nQ: You will never guess how the boy could compel that unseen wonder, the wind to tell him the measure of its strength.\nR: For instance, what methods do you suppose he took to find out the strength of the wind?\nS: He jumped against the wind and by the length of the jump he could calculate the force of the wind.\nThe proper sequence should be:",
    options: ["PQRS", "QRSP", "RQPS", "PSQR"],
    answer: 2
  },
  {
    id: 8,
    question: "Find out the proper sequence of the given sentences.\nS1: Man's growth from barbarism to civilization is supposed to be the theme of history.\nS6: In many ways, therefore, man has not made very great progress.\nP: Strong countries attack and oppress weaker ones.\nQ: But it is difficult to believe this ideal has been reached.\nR: There is ample evidence of barbarism even today.\nS: Individuals too exploit their fellows.\nThe correct sequence should be:",
    options: ["PRSQ", "QSPR", "QRSP", "RPSQ"],
    answer: 0
  },
  {
    id: 9,
    question: "Find out the proper sequence of the given sentences.\nS1: Over-eating is one of the most wasteful practices among those who can afford it.\nS6: The evening meal should be light and should be taken three or four hours before going to bed.\nP: It is largely wasted.\nQ: A heavy meal at night before retiring is the fashion with many.\nR: While sleeping, this food is converted into excess fat and thus makes a person fat and ungainly.\nS: Three to five hours are needed to digest the food.\nThe proper sequence should be:",
    options: ["PQSR", "QPSR", "QSRP", "SRQP"],
    answer: 2
  },
  {
    id: 10,
    question: "Find out the proper sequence of the given sentences.\nS1: The earth was initially very hot and without an atmosphere.\nS6: But it contained a lot of other gases that are poisonous to us.\nP: Because it contained no oxygen.\nQ: The atmosphere came from the emission of gases from the rocks.\nR: In the course of time it cooled and acquired an atmosphere.\nS: This early atmosphere was not one in which we could have survived.\nThe proper sequence should be",
    options: ["RPSQ", "PSRQ", "SPQR", "QRPS"],
    answer: 0
  },
  {
    id: 11,
    question: "Find out the proper sequence of the given sentences.\nS1: The woman who lives a normal life is able to check the swelling conceit and egotism of her men folk simply because her outlook is so different.\nS6: And both ranges of interest make her what only fools deny her to be, namely, essentially practical; her eye is steadily fixed on the concrete thing, and she mistrusts that chasing of the wild goose which is one of the chief pastimes and delights of man.\nP: She is primarily concerned with little ordinary things, the minutiae of talk and behavior for example, on the one hand, and with very big ones, the colossal elementary facts of life, such as birth, mating and death on the other..\nQ: The first are personal and particular;\nR: whereas the second, those enormous facts about life which women are never allowed to lose sight of, are, of course, universal, meaning just as much in the Fiji Islands as they do here.\nS: Her interests are at once narrower and wider than those of men. It is more personal and yet more impersonal.\nThe proper sequence should be:",
    options: ["PQSR", "PRSQ", "SPQR", "SRPQ"],
    answer: 3
  },
  {
    id: 12,
    question: "Find out the proper sequence of the given sentences.\nS1: I had my eye especially on the long jump.\nS6: He turned out to be a German named Luz Long.\nP: Everyone expected me to win that Olympic event hands down.\nQ: I was in for a surprise.\nR: When the time came for the long jump trials, I was startled to see a tall boy hitting the pit at almost 26 feet on his practice leaps.\nS: A year before I had set the world record of 26 feet 3 inches.\nThe proper sequence should be",
    options: ["PQRS", "PSQR", "PRSQ", "SRPQ"],
    answer: 1
  },
  {
    id: 13,
    question: "Find out the proper sequence of the given sentences.\nS1. The lead story\nP. at 4 AM\nQ. in tonight's news\nR. concerns the fire\nS. which engulfed the Columbia College\nS6. this morning.",
    options: ["RSPQ", "QRSP", "QRPS", "RPSQ"],
    answer: 1
  },
  {
    id: 14,
    question: "Directions: In these questions, the first and last sentence of the passage are numbered S1 and S6. The rest of the passage is split into four parts and named P,Q,R,S. These four parts are not given in proper order.\nRead the sentences and find out which of\nS1. There are examinations at school which a pupil can pass by cramming the texts.\nS6. Thus, reading, reflection and experience are the three stages in gaining spiritual knowledge.\nP. But for spiritual knowledge mere memory of holy texts will be of no use in passing the tests.\nQ. One can score in them by the power of memory.\nR. A competent guru alone can provide the necessary guidance to an earnest disciple.\nS. What the text says has to be reflected upon and experienced by the speaker.",
    options: ["SRPQ", "RSQP", "PRSQ", "QPSR"],
    answer: 3
  },
  {
    id: 15,
    question: "Find out the proper sequence of the given sentences.\nS1. Smoke billowed up between the plants.\nS6. Most people bore the shock bravely.\nP. Passengers were told to be, ready to quit the ship.\nQ. The rising gale fanned the shouldering fire. Everyone now knew there was a fire on board.\nR. Flames broke out here and there.\nS. And sooner or later there comes a complete break down.",
    options: ["SRQP", "QPSR", "RSPQ", "QSRP"],
    answer: 3
  },
  {
    id: 16,
    question: "Find out the proper sequence of the given sentences.\nS1. My uncle Martin went to live in a hamlet.\nS6. The parrot did not like to speak.\nP. But it was a very lazy parrot.\nQ. So martin bought a parrot.\nR. Martin' neighbour told him that he must buy a parrot.\nS. Every home there had a parrot as acustom.",
    options: ["RSQP", "SRPQ", "PQSR", "QPSR"],
    answer: 0
  },
  {
    id: 17,
    question: "Find out the proper sequence of the given sentences.\nS1. In our home everyone drinks milk at least once a day.\nS6. Probably he needs more milk than we.\nP. All these we owe to our milkman\nQ. We, the children get milk twice a day.\nR. He says, he is 18, but he is not sure.\nS. We also eat curd, and enjoy buttermilk.",
    options: ["SRPQ", "QSPR", "PRQS", "PSRQ"],
    answer: 1
  },
  {
    id: 18,
    question: "Find out the proper sequence of the given sentences.\nS1. The student came late to the school.\nS6. It was a bad day for him.\nP. He went home weeping.\nQ. The watchman didn't allow him inside the school.\nR. The boy was waiting outside for some time.\nS. He then decided to go home.",
    options: ["QSPR", "QSRP", "QRSP", "QPSR"],
    answer: 2
  },
  {
    id: 19,
    question: "Find out the proper sequence of the given sentences.\nS1. There was a lamp hanging on the wall.\nS6. Then he put more Jewels inside his shirt on top of the lamp.\nP. Then he picked a lot of jewels off the trees in the garden.\nQ. He put the lamp inside his shirt.\nR. He put them in his pockets.\nS. Alladdin climbed a ladder and took down the lamp,",
    options: ["PRQS", "RSPQ", "SQPR", "QSRP"],
    answer: 2
  },
  {
    id: 20,
    question: "Find out the proper sequence of the given sentences.\nS1. But at that moment I glanced round at the crowd that had followed me.\nS6. They did not like me, but with the magical rifle in my hands, I was momentarily worth watching\nP. It was an immense crowd, two thousand at the least and growing every minute.\nQ. They were watching me as they would watch a conjurer about to perform a trick.\nR. I looked at the sea of yellow faces above the garish clothes, faces all happy and excited over this bit of fun, all certain that the elephant was going to be shot.\nS. It blocked the road for a long distance on either side.",
    options: ["RPQS", "QSRP", "SRPQ", "PSRQ"],
    answer: 3
  },
  {
    id: 21,
    question: "Find the most opposite word in meaning. It was a baseless rumour that triggered riots and arson at an unprecedented scale throughout the country.",
    options: ["choked", "tapered off", "diluted", "ignited"],
    answer: 1
  },
  {
    id: 22,
    question: "Find the most opposite word in meaning. CONCEAL",
    options: ["Reveal", "Show off", "Describe", "Explain"],
    answer: 0
  },
  {
    id: 23,
    question: "Find the most opposite word in meaning. Her manner has always been hostile to him.",
    options: ["sincere", "friendly", "fair", "good"],
    answer: 1
  },
  {
    id: 24,
    question: "Find the most opposite word in meaning. MARVELLOUS",
    options: ["Awful", "Mechanical", "Meaningless", "Unsentimental"],
    answer: 0
  },
  {
    id: 25,
    question: "Find the most opposite word in meaning. FRESH",
    options: ["laden", "soft", "sour", "stale"],
    answer: 3
  },
  {
    id: 26,
    question: "Find the most similar word in meaning. INDIFFERENT",
    options: ["Dissimilar", "Various", "Interference", "Unconcerned"],
    answer: 3
  },
  {
    id: 27,
    question: "Find the most similar word in meaning. UNCEREMONIOUS",
    options: ["Impolite", "Informal", "Incomplete", "Irregular"],
    answer: 0
  },
  {
    id: 28,
    question: "Find the most similar word in meaning. Very few of our batsmen have any real consistency.",
    options: ["constancy", "competence", "permanence", "uniformity"],
    answer: 3
  },
  {
    id: 29,
    question: "Find the most similar word in meaning. SUFFICIENT",
    options: ["Adequate", "Full", "Complete", "Frugal"],
    answer: 0
  },
  {
    id: 30,
    question: "Find the most similar word in meaning. His forthright behaviour shows that he is honest but he seems rude to some people.",
    options: ["courteous", "straightforward", "tactful", "correct"],
    answer: 1
  },
  {
    id: 31,
    question: "Find the grammatical error in the sentence if any. Eighty-five thousand rupees (a)/ is a large sum of money (b)/ to earn in a month (c)/ No error (d)",
    options: ["Eighty-five thousand rupees", "is a large sum of money", "to earn in a month", "No error"],
    answer: 3
  },
  {
    id: 32,
    question: "Find the grammatical error in the sentence if any. You will come (a)/ to my party tomorrow (b)/ isn't it (c)/ no error (d)",
    options: ["You will come", "to my party tomorrow", "Isn't it", "No error"],
    answer: 2
  },
  {
    id: 33,
    question: "Find the grammatical error in the sentence if any. He is guilty (a)/ for killing (b)/ an innocent bird (c)/ No error (d)",
    options: ["He is guilty", "for killing", "an innocent bird", "No error"],
    answer: 1
  },
  {
    id: 34,
    question: "Find the grammatical error in the sentence if any. The young man (a)/ was surprised (b)/perhaps a shade scandalized (c)/ No error (d)",
    options: ["The young man", "was surprised", "perhaps a shade scandalized", "No error"],
    answer: 3
  },
  {
    id: 35,
    question: "Find the grammatical error in the sentence if any. The box of eggs (a)/ are lying (b)/ on the table (c)/ No error (d)",
    options: ["The box of eggs", "are lying", "on the table", "No error"],
    answer: 1
  },
  {
    id: 36,
    question: "Find the grammatical error in the sentence if any. The whole block of flats (a)/ including two shops were (b)/destroyed in fire (c) / No error (d)",
    options: ["The whole block of flats", "including two shops were", "destroyed in fire", "No error"],
    answer: 1
  },
  {
    id: 37,
    question: "Find the grammatical error in the sentence if any. Shakespeare has written(a)/ many plays (b)/as well as some poetries (c)/ No error (d)",
    options: ["Shakespeare has written", "many plays", "as well as some poetries", "No error"],
    answer: 2
  },
  {
    id: 38,
    question: "Find the grammatical error in the sentence if any. Our football team (a) / comprises of (b) / eleven skilled players (c)/ No error (d)",
    options: ["Our football team", "comprises of", "eleven skilled players", "No error"],
    answer: 1
  },
  {
    id: 39,
    question: "Find the grammatical error in the sentence if any. Just as (a)/ I was entering the room (b) / the family was going for a party (c)/ No error (d)",
    options: ["Just as", "I was entering the room", "the family was going for a party", "No error"],
    answer: 2
  },
  {
    id: 40,
    question: "Find the grammatical error in the sentence if any. A person who sticks to one thing(b)is sure to succeed in the end(c)in spite of Initial difficulties(d)No Error",
    options: ["A person who sticks to one thing", "is sure to succeed in the end", "in spite of Initial difficulties", "No Error"],
    answer: 3
  },
  {
    id: 41,
    question: "Find the grammatical error in the sentence if any. the beautiful young girl (a)/ jumped in the river (b)/ in state of depression (c)/ No error (d)",
    options: ["the beautiful young girl", "jumped in the river", "in state of depression", "No error"],
    answer: 1
  },
  {
    id: 42,
    question: "Find the grammatical error in the sentence if any. He flew (a)/ over extensively(b)/ the Pacific last winter(c)/ No error (d)",
    options: ["He flew", "over extensively", "the Pacific last winter", "No error"],
    answer: 1
  },
  {
    id: 43,
    question: "Find the grammatical error in the sentence if any. The poor man saves the money(a)/ but then he began to worry(b) / that thieves might take it away(c)/ No error (d)",
    options: ["The poor man saves the money", "but then he began to worry", "that thieves might take it away", "No error"],
    answer: 0
  },
  {
    id: 44,
    question: "Find the grammatical error in the sentence if any. Everyone were happy (a) / to hear (b) / about his success (c) / No error (d)",
    options: ["Everyone were happy", "to hear", "about his success", "No error"],
    answer: 0
  },
  {
    id: 45,
    question: "Find the grammatical error in the sentence if any. Bobby learnt the (a) / alphabets at the (b) / age of two (c) / No error (d)",
    options: ["No error", "age of two", "Bobby learnt the", "alphabets at the"],
    answer: 3
  },
  {
    id: 46,
    question: "Find the grammatical error in the sentence if any. Things in Nature only to appear again die a temporary death",
    options: ["only to appear again", "die a temporary death", "Things in Nature", "No error"],
    answer: 1
  },
  {
    id: 47,
    question: "Find the grammatical error in the sentence if any. (a) The article suggests that when a person is under un-usual stress(b)you should be especially careful(c)to eat a well-balanced diet(d)No error",
    options: ["The article suggests that when a person is under un- usual stress", "you should be especially careful", "to eat a well-balanced diet", "No error"],
    answer: 1
  },
  {
    id: 48,
    question: "Find the grammatical error in the sentence if any. Do you think you could lend me a good pairs of glouse to wear to the wedding?",
    options: ["Do you think you could lend me", "to wear to the wedding ?", "a good pairs of grouse", "No error"],
    answer: 2
  },
  {
    id: 49,
    question: "Find the grammatical error in the sentence if any. The door should be keep closed",
    options: ["keep closed", "No Error", "should be", "The door"],
    answer: 0
  },
  {
    id: 50,
    question: "Find the grammatical error in the sentence if any. The baby was (a)/ clinging with her (b)/ mother in fear (c)/ No error (d)",
    options: ["The baby was", "clinging with her", "mother in fear", "No error"],
    answer: 1
  },
  {
    id: 51,
    question: "With six of its neighbours\nP: there is a renewed warning for India\nQ: and safeguard its own strategic interests\nR: ranking high on global roster of failed States\nS: to reassess its policy towards them\nWhich one of the following is the correct sequence?",
    options: ["P-R-S-Q", "R-P-Q-S", "P-R-Q-S", "R-P-S-Q"],
    answer: 3
  },
  {
    id: 52,
    question: "I bow my head\nP: for their sense of the beautiful in\nQ: nature and for their foresight in investing\nR: manifestations of nature with a religious\nS: in reverence to our ancestors\nWhich one of the following is the correct sequence?",
    options: ["S-P-R-Q", "Q-R-P-S", "Q-P-S-R", "S-R-Q-P"],
    answer: 1
  },
  {
    id: 53,
    question: "Jane planned (P)/ some stamps (Q)/ to buy (R)/ this afternoon. (S)\nWhich one of the following is the correct sequence?",
    options: ["PRQS", "PSQR", "QRPS", "QSPR"],
    answer: 0
  },
  {
    id: 54,
    question: "Whenever I am with an old friend of mine (P)/ in New Delhi (Q)/ to have dinner(R)/ I always try (S).\nThe correct sequence should be",
    options: ["S-Q-P-R", "Q-S-R-P", "R-P-S-Q", "P-R-Q-S"],
    answer: 1
  },
  {
    id: 55,
    question: "In the Middle Ages, there was little progress/(P) either intellectual or social/(Q)with the result that/(R) teaching became the exclusive prerogative of the church/(S).\nWhich one of the following is the correct sequence?",
    options: ["PQRS", "SRPQ", "PRSQ", "QPRS"],
    answer: 1
  },
  {
    id: 56,
    question: "It has been like (P) inheriting some money (Q) and afterwards (R) marrying for love (S) through the wife\nThe correct sequence should be",
    options: ["RQPS", "PSQR", "SPQR", "PQSR"],
    answer: 0
  },
  {
    id: 57,
    question: "In his innocence (P) I believed (Q) of the charge (R) and aquittal (S)\nThe correct sequence should be",
    options: ["SQRP", "QPSR", "PRSQ", "RPQS"],
    answer: 1
  },
  {
    id: 58,
    question: "The Secretary announced that\nP: to find an answer to these questions\nQ: in an attempt\nR: a national workshop on technical training had been organized\nS: by the Confederation of Engineering Industry\nWhich one of the following is the correct sequence?",
    options: ["P-R-S-Q", "R-P-Q-S", "P-R-Q-S", "R-P-S-Q"],
    answer: 2
  },
  {
    id: 59,
    question: "Creative\nP: world of reality\nQ: writers and artists, through their lmagination\nR: transform the details of the\nS: into the world of art\nWhich one of the following is the correct sequence?",
    options: ["Q-R-S-P", "S-P-Q-R", "S-R-P-Q", "Q-P-R-S"],
    answer: 1
  },
  {
    id: 60,
    question: "Indeed,\nP: on how to nurture young talent at the grassroots Level\nQ: as the powerhouse of women's hockey\nR: is an instructive lesson for Indian hockey Bosses\nS: the non-descript town's emergence\nWhich one of the following is the correct sequence?",
    options: ["Q-S-R-P", "S-Q-P-R", "S-Q-R-P", "Q-S-P-R"],
    answer: 2
  },
  {
    id: 61,
    question: "Improve the underlined part in the sentence if required.\nYour dress is the same like mine.",
    options: ["the same as", "as same as", "similar like", "No improvement"],
    answer: 0
  },
  {
    id: 62,
    question: "Improve the underlined part in the sentence if required.\nThe camera I bought recently is not convenient.",
    options: ["easy to use", "hard to use", "difficult to use", "No improvement"],
    answer: 0
  },
  {
    id: 63,
    question: "Improve the underlined part in the sentence if required.\nThe government can see scarcely any valid reason to launch an inquiry.",
    options: ["cannot scarcely see any valid reason", "can see any valid reason scarcely", "can scarcely see any valid reason", "No improvement"],
    answer: 2
  },
  {
    id: 64,
    question: "Improve the underlined part in the sentence if required.\nThere is an error in grammar in this sentence.",
    options: ["a written error", "a grammatical error", "a grammar error", "No improvement"],
    answer: 1
  },
  {
    id: 65,
    question: "Improve the underlined part in the sentence if required.\nThe mother with her children were expected.",
    options: ["was", "will", "have", "No improvement"],
    answer: 0
  },
  {
    id: 66,
    question: "Improve the underlined part in the sentence if required.\nThe air conditioner has made ceiling fans a little redundant in today's world.",
    options: ["superfluous", "extinct", "obsolete", "No improvement"],
    answer: 1
  },
  {
    id: 67,
    question: "Improve the underlined part in the sentence if required.\nHe speaks not only English but Hindi as well.",
    options: ["as well as Hindi", "Hindi too", "also Hindi", "No improvement"],
    answer: 2
  },
  {
    id: 68,
    question: "Improve the underlined part in the sentence if required.\nIt was fortunate that the time bomb had burst only after the crowd had dispersed.",
    options: ["exploded", "No Improvement", "blown up", "erupted"],
    answer: 0
  },
  {
    id: 69,
    question: "Improve the underlined part in the sentence if required.\nGauri was waiting for Hema and I.",
    options: ["Gauri was waiting for Hema and me", "Gauri were waiting for Hema and me", "Gauri were waiting for Hema and I", "No improvement"],
    answer: 0
  },
  {
    id: 70,
    question: "Improve the underlined part in the sentence if required.\nAs Rees was going to town in the High Street a savage dog attacked him and bit him.",
    options: ["going to town a savage dog attacked him and bit him in the High Street", "in the High Street a savage dog attacked him and bit him in the town", "going to town in the High Street a savage dog bit him and attacked him", "No improvement"],
    answer: 0
  },
  {
    id: 71,
    question: "Improve the underlined part in the sentence if required.\nOne of my friends are going to Mumbai tomorrow.",
    options: ["will", "is", "has been", "No improvement"],
    answer: 1
  },
  {
    id: 72,
    question: "Improve the underlined part in the sentence if required.\nAs I am suffering from fever so grant me leave for two days.",
    options: ["and grant me", "please grant me", "grant myself", "No improvement"],
    answer: 1
  },
  {
    id: 73,
    question: "Improve the underlined part in the sentence if required.\nHe learnt the lesson with great care.",
    options: ["carefully", "carelessly", "with care", "No improvement"],
    answer: 0
  },
  {
    id: 74,
    question: "Improve the underlined part in the sentence if Required.\nThe notorious criminal went to the police togo to prison.",
    options: ["submitted to the police", "surrendered himself before the police", "No improvement", "gave himself up for the police"],
    answer: 1
  },
  {
    id: 75,
    question: "Improve the underlined part in the sentence if required.\nYou must endure what you cannot cure.",
    options: ["accept", "suffer", "prevail", "No Improvement"],
    answer: 3
  },
  {
    id: 76,
    question: "Improve the underlined part in the sentence if Required.\nThe equipment were faulty.",
    options: ["equipment were", "equipments are", "equipment was", "No improvement"],
    answer: 2
  },
  {
    id: 77,
    question: "Improve the underlined part in the sentence if required.\nManor is so credible that he immediately believed my story.",
    options: ["No improvement", "credulous", "innocent", "creditable"],
    answer: 1
  },
  {
    id: 78,
    question: "Improve the underlined part in the sentence if required.\nJournalism and medicine would be two of his career options.",
    options: ["No improvement", "will be", "could be", "might be"],
    answer: 3
  },
  {
    id: 79,
    question: "Improve the underlined part in the sentence if required.\nMy sister does not know whether tomorrow can be a holiday for her.",
    options: ["whether tomorrow is a holiday to her", "whether tomorrow will be a holiday for her", "No improvement", "whether tomorrow is a holiday for her."],
    answer: 3
  },
  {
    id: 80,
    question: "Improve the underlined part in the sentence if required.\nThe Sutlej has changed its path.",
    options: ["journey", "course", "line", "No improvement"],
    answer: 1
  },
  {
    id: 81,
    question: "Directions: Read the passage carefully and choose the best answer to each question out of the four alternatives.\nThen we are faced with a choice ... what does 'then' refer to?",
    options: ["When automation takes over many aspects of human life", "The present state of civilization", "The past stage of civilization", "After having provided the basic essentials of life"],
    answer: 3
  },
  {
    id: 82,
    question: "What does the passage suggest about the use of technology?",
    options: ["It creates new and essential needs for Mankind", "It is opposed to the basic essentials of life", "It is complementary to a raised standard of living", "It is responsible for man's love of comfort and happiness"],
    answer: 2
  },
  {
    id: 83,
    question: "What does increased use of technology imply?",
    options: ["An advanced stage in human civilization", "A backward step in human culture", "Unnecessary comfort and happiness for Mankind", "Man's zest for more and more work"],
    answer: 0
  },
  {
    id: 84,
    question: "What does the author suggest?",
    options: ["Man will gradually rise above his present stage in civilization.", "Man will gradually settle down to the same stage with fewer hours of work.", "Man will gradually raise his standard of living by working longer hours.", "Man will gradually earn a given standard of living with the help of technology."],
    answer: 1
  },
  {
    id: 85,
    question: "What is the central point that the passage emphasizes?",
    options: ["It is unnecessary to define dangerous ideas", "Dangerous ideas are born out of the enjoyment of freedom", "A well-governed state is unaffected by dangerous ideas", "Dangerous ideas originate from man's preoccupation with politics"],
    answer: 1
  },
  {
    id: 86,
    question: "From a close study of the passage, which one of the following statementsemerges most clearly?",
    options: ["The author is against the exercise of political freedom", "He is indifferent to dangerous and explosive ideas", "He welcomes violence as a method to change governments", "He warns that violence is the outcome of popular dissatisfaction with the government"],
    answer: 3
  },
  {
    id: 87,
    question: "The author says, We cling eagerly to out accustomed ways. Which one of the following statements may be considered as the assumption of the author?",
    options: ["We are afraid of social changes", "Mankind is averse to any disorder", "We have developed inertia that makes us incapable of social action", "There is an all round lack of initiative in the society"],
    answer: 2
  },
  {
    id: 88,
    question: "Which of the following statements may most correctly bring out the significance of the opinion of Burke quoted in the passage?",
    options: ["Burke advocated violence against injustice", "Burke's opinion coincides with the author's opinion on explosive and dangerous ideas", "Burke hated any popular uprising", "Burke had no belief in political liberty"],
    answer: 0
  },
  {
    id: 89,
    question: "Who is a typical unhappy man?",
    options: ["One who has been deprived of normal satisfaction in youth", "One who finds life unbearable and attempts suicide", "One who does not mind momentary Unhappiness", "One who seeks every form of satisfaction"],
    answer: 0
  },
  {
    id: 90,
    question: "One sided direction refers to the pursuit of which one of the following?",
    options: ["Drinking and forgetfulness", "The satisfaction one had been deprived of", "Activities leading to happiness", "Every form of psychological satisfaction"],
    answer: 2
  },
  {
    id: 91,
    question: "Which one of the following is the correct statement? Drinking helps the unhappy only to",
    options: ["forget their dissatisfaction", "get sublime happiness", "get the motivational needs fulfilled", "concentrate harder"],
    answer: 0
  },
  {
    id: 92,
    question: "What does becoming less alive imply?",
    options: ["Neglect of health", "Decline in moral values", "Living in a make believe world", "Leading a sedentary way of living"],
    answer: 2
  },
  {
    id: 93,
    question: "Which one of the following is the correct statement? According to the writer we must",
    options: ["ignore an offence if it is nice", "forgive people if they bring us nice Presents", "forgive pretty offenders", "not punish each and every offence"],
    answer: 3
  },
  {
    id: 94,
    question: "Which one of the following is the correct statement? We must",
    options: ["be blind if we want to forgive others", "be blind to the faults of our friends", "be indifferent to what others do", "overlook certain things"],
    answer: 3
  },
  {
    id: 95,
    question: "Which one of the following is the correct statement? In ancient times people were",
    options: ["ordered to lose their tempers", "told that it was not good to have an unforgiving temper", "permitted to lose their tempers and not forgive their enemies", "advised to forgive each and every offence committed by both friends and foes"],
    answer: 2
  },
  {
    id: 96,
    question: "What is the underlying tone of the passage?",
    options: ["We must be forgiving in general.", "We must forgive our friends.", "There is no limit whatsoever to our duty to forgive.", "We must always punish the wrong doer."],
    answer: 0
  },
  {
    id: 97,
    question: "What is the Continent in the context of the passage?",
    options: ["An island", "Africa", "The countryside", "Europe"],
    answer: 3
  },
  {
    id: 98,
    question: "What does the author mean by 'buck up'?",
    options: ["Buckle yourself up", "Stand up", "Cheer up", "Shut up"],
    answer: 2
  },
  {
    id: 99,
    question: "Why was the Indian friend plunged in despair?",
    options: ["He was hopeless.", "He experienced racial discrimination.", "He would never be so happy again.", "He had spent lot of money."],
    answer: 0
  },
  {
    id: 100,
    question: "What does But in me the Englishman came out strong imply?",
    options: ["He was a strong Englishman", "He had the typical English character", "The Englishman went out of him", "He started following Indian traditions"],
    answer: 1
  },
  {
    id: 101,
    question: "What is the author's intention in the passage?",
    options: ["To contrast the Indian character with the English character", "To show that an Indian is sorrowful", "To ridicule the Indian traditions", "To praise the Englishman"],
    answer: 0
  },
  {
    id: 102,
    question: "What does the author mean by 'appallingly'?",
    options: ["He is making an appeal to the leaders of the masses", "In disconcertingly large numbers", "Very interesting", "Unpredictably"],
    answer: 1
  },
  {
    id: 103,
    question: "Which one of the following is the correct statement? According to the writer Nazi solution is",
    options: ["the easiest solution", "the readiest solution", "the national solution", "the Hitler an solution"],
    answer: 3
  },
  {
    id: 104,
    question: "Which one of the following is the correct statement? The author thinks that the other solution is much less thrilling because it is",
    options: ["dull", "not based on love", "based on tolerance", "lacking in adventure"],
    answer: 1
  },
  {
    id: 105,
    question: "Which one of the following is the correct statement? The author prefers the second solution because",
    options: ["He likes it.", "He is not a Nazi.", "He is essentially being a democrat.", "There is no other way."],
    answer: 2
  },
  {
    id: 106,
    question: "What does 'Nature' in the passage mean?",
    options: ["Countryside covered with plants and trees", "Physical power that created the world", "Inherent things that determine character", "Practical study of plants and animals"],
    answer: 0
  },
  {
    id: 107,
    question: "Which one of the following is the correct statement? According to the passage",
    options: ["Beauty is only skin-deep.", "Everything is beautiful in its natural state.", "There is beauty in Nature.", "Nature is a moray teacher."],
    answer: 2
  },
  {
    id: 108,
    question: "What does the writer suggest?",
    options: ["We should not modernize, so that Nature can be preserved.", "While modernizing we should be careful not to destroy Nature completely.", "All Nature has been destroyed by modern living.", "Carving out Natural reserves will hamper the growth of industries."],
    answer: 1
  },
  {
    id: 109,
    question: "What does 'struggle' in the passage mean?",
    options: ["Man's struggle to exist in the world.", "Man's struggle to save Nature.", "Man's struggle to catch up with modern trends.", "Man's struggle to conserve oxygen."],
    answer: 1
  },
  {
    id: 110,
    question: "Why a beautiful landscape will fill us with 'infinite satisfaction'?",
    options: ["We love beauty.", "It is full of green vegetation.", "It will ensure our future existence.", "It will show our command over Nature."],
    answer: 2
  },
  {
    id: 111,
    question: "The author seems to think that others",
    options: ["Feel happy when we slip back to our old ways.", "Do not really want us to improve ourselves.", "Are ready to tease and laugh at our attempts.", "Might embarrass us by praising our attempts."],
    answer: 2
  },
  {
    id: 112,
    question: "The author says that most of us fail in our attempts at self improvement because",
    options: ["We set too high goals for ourselves.", "We do not have the persistence of mind.", "Our nature is such that we cannot become perfect.", "Certain imperfections have become a part and parcel of our lives."],
    answer: 1
  },
  {
    id: 113,
    question: "The author seems to imply that many are inveterate smokers because.",
    options: ["We want to be so perfect that we include some items regularly.", "We have been so regularly doing certain things that they have become monotonous.", "In spite of repeated failures, we still would like to try one more time.", "Some favourite actions if repeated often could become monotonous."],
    answer: 2
  },
  {
    id: 114,
    question: "The phrase formidable lists of do's and don'ts means that",
    options: ["The bad points of our character are Formidable", "The list is so long that it is frightening.", "The things that need to be included is frightening.", "The realisation that we are so imperfect is frightening."],
    answer: 1
  },
  {
    id: 115,
    question: "The phrase formidable lists of do's and don'ts means that",
    options: ["The bad points of our character are formidable", "The list is so long that it is frightening.", "The things that need to be included is frightening", "The realisation that we are so imperfect is frightening."],
    answer: 1
  },
  {
    id: 116,
    question: "Fill the blank with an appropriate word. All is not well ___ the automobile sector",
    options: ["down", "in", "to", "of"],
    answer: 3
  },
  {
    id: 117,
    question: "Fill the blank with an appropriate word. The statue ___ a global symbol of Freedom",
    options: ["stands", "stands for", "as", "stands against"],
    answer: 2
  },
  {
    id: 118,
    question: "Fill the blank with an appropriate word. The more he remonstrated ___ referee the worse the situation became",
    options: ["with", "for", "at", "to"],
    answer: 0
  },
  {
    id: 119,
    question: "Fill the blank with an appropriate word. She ___ college late that day",
    options: ["was reaching", "reaching", "is reached", "reached"],
    answer: 3
  },
  {
    id: 120,
    question: "Fill the blank with an appropriate word. That car is throwing ___ a lot of smoke",
    options: ["out", "up", "away", "in"],
    answer: 0
  }
    ]
  },

  {
    id: 23, title: "Mock Test 23", topic: "Full Length Mixed CDS English",
    questions: [
      {
    id: 1,
    question: "Find out the proper sequence of the given sentences.\nS1: A hundred metres further along the trail Mahesh and Rohini stopped short.\nS6: But now mother bear-perhaps the same grizzly bear could be just over the ridge obscured by the bushes.\nP: They had shouted and waved and watched through binoculars as the mother bear reared up and roared at them.\nQ: Two bear cubs were playing in the creek gully about 20 metres to their right.\nR: They had enjoyed the roaring of the mother bear as a distance of a kilo metre and half separated them.\nS: The day before, they had seen a mother bear and two cubs.",
    options: ["SQRP", "PQRS", "QRSP", "RSQP"],
    answer: 1
  },
  {
    id: 2,
    question: "Find out the proper sequence of the given sentences.\nS1: One day I went into the water off the coast of Africa.\nS6: I hurled at him the rubber fins.\nP: I sighted a shark at short distance from me.\nQ: He launched towards me as hard and swift as a missile.\nR: I was floating at a shallow depth, without making a movement.\nS: Every muscle of my body tensed.",
    options: ["PSQR", "SQRP", "RPSQ", "PQSR"],
    answer: 2
  },
  {
    id: 3,
    question: "Find out the proper sequence of the given sentences.\nS1: Louis Pasteur had a very busy and interesting life.\nS6: He was always very proud of being able to help his country in this way.\nP: Among the people whom Pasteur was able to help were brewers, breeders of silk worms and cow keepers, all of whom were trying to carry on important industries.\nQ: He worked hard in his laboratory with test tubes and all kinds of experiments.\nR: He was working to help people who were suffering in some special way from disease.\nS: He not only made some exciting discoveries about germs but he was able to use his discoveries in very practical ways.",
    options: ["SQRP", "PQRS", "QRSP", "RSQP"],
    answer: 3
  },
  {
    id: 4,
    question: "Find out the proper sequence of the given sentences.\nS1: Everybody thinks that this is the age of reason.\nS6: Obviously we must re examine the view that this is the age of reason.\nP: Reason takes a back seat at such times.\nQ: The ordinary events of life seem to support this view.\nR: We must therefore avoid the development of such situations.\nS: But the behaviour of people in crises makes us doubt this.",
    options: ["RPSQ", "QSPR", "RSPQ", "QPSR"],
    answer: 3
  },
  {
    id: 5,
    question: "Find out the proper sequence of the given sentences.\nS1: It follows that we should enable all individuals to live a full, free, rich life.\nS6: This does not mean the regimentation of the individual.\nP: We talk often of a socialistic pattern of society.\nQ: We must help to bring up the buried treasure in each individual without breaking any of it.\nR: That is why we have universal education as a target in our Constitution.\nS: For this, certain minimum cultural and economic conditions must be provided.",
    options: ["QSRP", "PRSQ", "RQPS", "SQRP"],
    answer: 3
  },
  {
    id: 6,
    question: "Find out the proper sequence of the given sentences.\nS1: There is still another important characteristic of living things.\nS6: And abrupt changes occur too, which are called mutations.\nP: One generation is not a perfect copy of the preceding generation.\nQ: Plants and animals are not exactly like their parents.\nR: That attribute is the capacity to evolve.\nS: There is a continual realignment of inherited characteristics.",
    options: ["PSQR", "RQPS", "QSRP", "RSPQ"],
    answer: 2
  },
  {
    id: 7,
    question: "Find out the proper sequence of the given sentences.\nS1: Jagdish was tired after the long walk through the thick jungle.\nS6: Here, to his satisfaction, he found that there were hardly any mosquitoes.\nP: As night fell he came to a swampy place near a lake, where he decided to camp.\nQ: At last, in despair, he sprang into the branches of a nearby tree and climbed to the top.\nR: But the place was so full of mosquitoes that he found it impossible to sleep.\nS: He spread a blanket on the ground and stretched himself out on it.",
    options: ["PSRQ", "PRSQ", "PSQR", "PQRS"],
    answer: 0
  },
  {
    id: 8,
    question: "Find out the proper sequence of the given sentences.\nS1: The authorities decided to streamline the procedure for admitting students to the new course.\nS6: The selection was made from this list in the order of priority.\nP: Those who performed badly at the interview were eliminated.\nQ: The candidates were first required to take written test.\nR: A list of successful candidates at the written test was prepared in the ascending order of total marks.\nS: The top fifty among those who qualified were called for an interview.",
    options: ["QRSP", "PRSQ", "SRQP", "RSQP"],
    answer: 0
  },
  {
    id: 9,
    question: "Find out the proper sequence of the given sentences.\nS1: Science has turned the world into one unit.\nS6: Practically every part of the world has friendly or hostile relationship with every other part.\nP: Now a days such pleasing illusions are impossible to have.\nQ: Since that time they have been coming closer to each other.\nR: Before the 16th century, America and the far East were almost unrelated to Europe.\nS: Augusta in Rome and Han Emperor in China simultaneously imagined themselves masters of the world.",
    options: ["PQRS", "RSQP", "SRPQ", "RQSP"],
    answer: 1
  },
  {
    id: 10,
    question: "Find out the proper sequence of the given sentences.\nS1: In 1739, Nadir Shah, the mighty king of Iran, invaded India.\nS6: Another trophy he took with him was the Peacock Throne built by Shahjahan.\nP: After a stay of two months, Nadir Shah went back to Iran.\nQ: He defeated the Mughal army in the battle at Karmal.\nR: He took with him immense wealth as well as the Koh-I-Noor diamond.\nS: This was followed by the cruel massacre and reckless plunder of Delhi.",
    options: ["QSPR", "RQPS", "PRQS", "SPRQ"],
    answer: 0
  },
  {
    id: 11,
    question: "Find out the proper sequence of the given sentences.\nS1: There were no finger prints anywhere.\nS6: These conclusions made the detectives think that it was a fake theft.\nP: First of all it was impossible even for a child to enter through the hole in the roof.\nQ: When the investigators tried to reconstruct the crime, they came up against facts.\nR: Moreover, when the detectives tried to push a silver vase, it was found to be double the size of the hole.\nS: Again, the size of the hole was examined by the experts who said that nothing had been passed through it.",
    options: ["PQRS", "QPRS", "SQRP", "QRSP"],
    answer: 2
  },
  {
    id: 12,
    question: "Find out the proper sequence of the given sentences.\nS1: The crowd swelled round the thief.\nS6: They were followed by the crowd which left the thief alone.\nP: Suddenly he whipped out a knife from under his shirt.\nQ: The thief stood quiet, his head hung in shame.\nR: The two young men holding him were scared by the sight of the shining knife.\nS: They took to their heels.",
    options: ["QPRS", "SQPR", "SPQR", "RQSP"],
    answer: 0
  },
  {
    id: 13,
    question: "Find out the proper sequence of the given sentences.\nS1: We have pleasure\nS6: both days inclusive\nP: a double room with bath\nQ: for five days from September 4 to September 8,\nR: that we have reserved\nS: in informing you",
    options: ["RQPS", "SRPQ", "RPSQ", "PQSR"],
    answer: 1
  },
  {
    id: 14,
    question: "Find out the proper sequence of the given sentences.\nS1: India's uniqueness lies in its unity in diversity.\nS6: And India is poised for success in all fields.\nP: So the problems of India should, not be viewed in isolation.\nQ: Because of this factor, there are problems here and there at times.\nR: India is a multi religious, multicultural and multilingual country.\nS: But even small countries with monolithic society have more problems.",
    options: ["PSRQ", "QSPR", "SRQP", "RQSP"],
    answer: 1
  },
  {
    id: 15,
    question: "Find out the proper sequence of the given sentences.\nS1: In China there is no man in the moon.\nS6: The birthday marks the end of the harvest when debts are meant to be settled.\nP: They are exchanged between friends while children receive toy pagodas made of clay\nQ: These cakes are circular to symbolize the full moon.\nR: Instead, there is a toad in the moon as well as moon rabbits and a goddess.\nS: All these appear as decorations on moon cakes, baked to celebrate the moon's birthday in September.",
    options: ["RQPS", "RPQS", "RSQP", "RPSQ"],
    answer: 2
  },
  {
    id: 16,
    question: "Find out the proper sequence of the given sentences.\nS1: Judo champ, Tamura doesn't look or act tough.\nS6: Tamura has become a national idol in Japan.\nP: At 4 feet 9, Tamura is the shortest woman in the lightweight class (106 pounds).\nQ: Fans know her affectionately as Yawarachaii after a spunky cartoon character.\nR: She wears a lucky pink ribbon and at 20, still grins like a care, free teen and gushes about ice-cream.\nS: No wonder the Japanese go wild when she tosses opponents, many of whom tower over her.",
    options: ["PQRS", "SRPQ", "SRQP", "QPRS"],
    answer: 1
  },
  {
    id: 17,
    question: "Find out the proper sequence of the given sentences.\nS1: Mr. Ramaswamy is a very strict man.\nS6: But he wants his children to lead a simple life.\nP: He earns nearly three thousand rupees month.\nQ: He also believes that it is foolish to waste one's time or money. He is not a poor man.\nS: He believes that life means work only.",
    options: ["PSQR", "SQRP", "RQPS", "SRQP"],
    answer: 1
  },
  {
    id: 18,
    question: "Find out the proper sequence of the given sentences.\nS1: Ramahi is a student of medicine.\nS6: This addiction has been increasing day by day, and has started affecting his work.\nP: The hopes of millions of cancer patients and doctors rest on his research.\nQ: But, of late he has become a drug addict\nR: He is doing research in cancer.\nS: He has already done very useful work in this field, and is hopeful of finding a solution to this disease.",
    options: ["QPSR", "RSPQ", "SRPQ", "RSQP"],
    answer: 1
  },
  {
    id: 19,
    question: "Find out the proper sequence of the given sentences.\nS1: Paucity of funds\nS6: journals and equipment.\nP: universities cannot make\nQ: essentials like books.\nR: sufficient expenditure on\nS: ordains that the",
    options: ["QPRS", "SPRQ", "PQRS", "QSRP"],
    answer: 1
  },
  {
    id: 20,
    question: "Find out the proper sequence of the given sentences.\nS1: Education in India had a glorious beginning.\nS6: As the Britishers left we had a complexity of opinions regarding English\nP: But after the British rule, it faced many changes.\nQ: It went on for centuries with the same glory.\nR: English as the medium of instruction hada very great response.\nS: One of the changes was the introduction of English as the medium of instruction.",
    options: ["PQRS", "QPSR", "PQSR", "SRPQ"],
    answer: 1
  },
  {
    id: 21,
    question: "Find the most opposite word in meaning. He fell foul of me when I asked him to apologies to his teacher.",
    options: ["quarreled with me", "attacked me", "made friends with me", "showed appreciation for me"],
    answer: 2
  },
  {
    id: 22,
    question: "Find the most opposite word in meaning. PROVOKE",
    options: ["Attract", "Convince", "Gratify", "Pacify"],
    answer: 3
  },
  {
    id: 23,
    question: "Find the most opposite word in meaning. COLOSSAL",
    options: ["Fragile", "Small", "Colorful", "Impressive"],
    answer: 1
  },
  {
    id: 24,
    question: "Find the most opposite word in meaning. UNGAINLY",
    options: ["Quick", "Short", "Awkward", "Graceful"],
    answer: 3
  },
  {
    id: 25,
    question: "Find the most opposite word in meaning. TIMID",
    options: ["bold", "bashful", "nervous", "soft"],
    answer: 0
  },
  {
    id: 26,
    question: "Find the most similar word in meaning. WEARY",
    options: ["Careless", "Shivering", "Troubled", "Weak"],
    answer: 3
  },
  {
    id: 27,
    question: "Find the most similar word in meaning. Valiant Vicky used to boast of his bravery to his beloved wife.",
    options: ["cry", "abuse", "hate", "brag"],
    answer: 3
  },
  {
    id: 28,
    question: "Find the most similar word in meaning. PROHIBIT",
    options: ["Forbid", "Forfeit", "Forsake", "Forbear"],
    answer: 0
  },
  {
    id: 29,
    question: "Find the most similar word in meaning. He gave an evocative rendering of his recent poems.",
    options: ["thrilling", "enchanting", "emotional", "incantatory"],
    answer: 1
  },
  {
    id: 30,
    question: "Find the most similar word in meaning. INDOLENT",
    options: ["Cautious", "Lazy", "Unintelligent", "Stubborn"],
    answer: 1
  },
  {
    id: 31,
    question: "Find the grammatical error in the sentence if any. I had asked him (a) how he could go out (b) if it started raining (c) No error (d)",
    options: ["I had asked him", "how he could go out", "if it started raining", "No error"],
    answer: 0
  },
  {
    id: 32,
    question: "Find the grammatical error in the sentence if any. Mango the most unique fruit (a) is available in India (b) in plenty (c) No error (d)",
    options: ["Mango the most unique fruit", "is available in India", "in plenty", "No error"],
    answer: 2
  },
  {
    id: 33,
    question: "Find the grammatical error in the sentence if any. He has promised (a) to pay me the whole amount (b) in cheque with the stipulated time (c) No error (d)",
    options: ["He has promised", "to pay me the whole amount", "in cheque with the stipulated time", "No error"],
    answer: 2
  },
  {
    id: 34,
    question: "Find the grammatical error in the sentence if any. The college library is (a) not only equipped with (b) very good books but also with the latest journals (c) No error (d)",
    options: ["The college library is", "not only equipped with", "very good books but also with the latest Journals", "No error"],
    answer: 0
  },
  {
    id: 35,
    question: "Find the grammatical error in the sentence if any. The dress that the (a) girl wore was (b) more attractive than the other girls (c) No error (d)",
    options: ["The dress that the", "girl wore was", "more attractive than the other girls", "No error"],
    answer: 2
  },
  {
    id: 36,
    question: "Find the grammatical error in the sentence if any. He was (a) a learnt man among lords (b) and a lord among learned men (c) No error (d)",
    options: ["He was", "a learnt man among lords", "and a lord among learned men", "No error"],
    answer: 1
  },
  {
    id: 37,
    question: "Find the grammatical error in the sentence if any. I worked (a) as medical representative (b) for eight months (c)No error (d)",
    options: ["I worked", "as medical representative", "for eight months", "No error"],
    answer: 0
  },
  {
    id: 38,
    question: "Find the grammatical error in the sentence if any. Headmaster (a) has instructed (b) the teachers to follow the rules of the school (c) No error (d)",
    options: ["Headmaster", "has instructed", "the teachers to follow the rules of the school", "No error"],
    answer: 0
  },
  {
    id: 39,
    question: "Find the grammatical error in the sentence if any. (a) Neither he (b) or his Wife (c) has arrived (d) No Error",
    options: ["Neither he", "or his Wife", "has arrived", "No Error"],
    answer: 1
  },
  {
    id: 40,
    question: "Find the grammatical error in the sentence if any. (a) problem of violence (b) help eradicate (c) the only affective tool (d) No Error",
    options: ["problem of violence", "help eradicate", "the only affective tool", "No Error"],
    answer: 0
  },
  {
    id: 41,
    question: "Find the grammatical error in the sentence if any. I saw (a) two deer's (b) in the woods (c) No error (d)",
    options: ["I saw", "two deer's", "in the woods", "No error"],
    answer: 1
  },
  {
    id: 42,
    question: "Find the grammatical error in the sentence if any. Three-fourths of the men (a) has gone (b) to war (c) No error (d)",
    options: ["Three-fourths of the men", "has gone", "to war", "No error"],
    answer: 0
  },
  {
    id: 43,
    question: "Find the grammatical error in the sentence if any. He couldn't but help (a) shed tears at the plight of the villagers (b) rendered homeless by a devastating cyclone(c) No error (d)",
    options: ["He couldn't but help", "shed tears at the plight of the villagers", "rendered homeless by a devastating Cyclone", "No error"],
    answer: 0
  },
  {
    id: 44,
    question: "Find the grammatical error in the sentence if any. Professor Lal teaches (a) both history as well as literature (b) in each semester (c) No error (d)",
    options: ["Professor Lal teaches", "both history as well as literature", "in each semester", "No error"],
    answer: 3
  },
  {
    id: 45,
    question: "Find the grammatical error in the sentence if any. Just outside my house (a) are a playground (b) for school boys and girls (c) No error (d)",
    options: ["Just outside my house", "are a playground", "for school boys and girls", "No error"],
    answer: 2
  },
  {
    id: 46,
    question: "Find the grammatical error in the sentence if any. Being a very cold (a) I could not go out (b) for a morning walk (c). No error (d)",
    options: ["Being a very cold", "I could not go out", "for a morning walk", "No error"],
    answer: 2
  },
  {
    id: 47,
    question: "Find the grammatical error in the sentence if any. The old curtains were torn (a) and they flapped (b) in the light breeze (c) No error (d)",
    options: ["The old curtains were torn", "and they flapped", "in the light breeze", "No error"],
    answer: 3
  },
  {
    id: 48,
    question: "Find the grammatical error in the sentence if any. We received (a) much help (b) from the neighbours. (c) No error (d)",
    options: ["We received", "much help", "from the Neighbors", "No error"],
    answer: 1
  },
  {
    id: 49,
    question: "Find the grammatical error in the sentence if any. The people gathered (a) at the funeral (b) to pay respect (c) No error (d)",
    options: ["The people gathered", "at the funeral", "to pay respect", "No error"],
    answer: 1
  },
  {
    id: 50,
    question: "Find the grammatical error in the sentence if any. What delicious (a) flavor these mangoes (b) have (c) No error (d)",
    options: ["What delicious", "flavor these mangoes", "have", "No error"],
    answer: 1
  },
  {
    id: 51,
    question: "Keeping\nP: farmers to smoke their fields during\nQ: in view the prevailing weather conditions\nR: agricultural experts have advised\nS: the night to protect vegetables from cold\nWhich one of the following is the correct sequence?",
    options: ["S-R-P-Q", "Q-P-R-S", "S-P-R-Q", "Q-R-P-S"],
    answer: 3
  },
  {
    id: 52,
    question: "As things stand,\nP: but a majority still does not have access To English\nQ: linguistic edge they are equipped with\nR: after globally because of the\nS: Indian professionals are much sought\nWhich one of the following is the correct sequence?",
    options: ["R-S-P-Q", "S-R-Q-P", "R-S-Q-P", "S-R-P-Q"],
    answer: 1
  },
  {
    id: 53,
    question: "Although\nP: of non-owner managers came to be widely appreciated\nQ: political freedom from the British masters\nR: came to us in 1947 it was not until\nS: well into the following decade that the role\nWhich one of the following is the correct sequence?",
    options: ["S-P-Q-R", "Q-R-S-P", "S-R-Q-P", "Q-P-S-R"],
    answer: 1
  },
  {
    id: 54,
    question: "It is a pity that (P) by offering a handsome dowry (Q) a number of parents think that (R) they will be able to ensure the happiness of their daughters (S)\nThe correct sequence should be",
    options: ["S-Q-R-P", "P-R-S-Q", "P-S-R-Q", "P-R-Q-S"],
    answer: 1
  },
  {
    id: 55,
    question: "The people decided they were going (P) how much (Q) to spend (R) on the construction of the school building (S)\nThe correct sequence should be",
    options: ["Q-P-R-S", "P-Q-R-S", "P-R-Q-S", "S-Q-P-R"],
    answer: 0
  },
  {
    id: 56,
    question: "We want every country (P) or a foreign policy (Q) to have a population policy (R) as it has an economic policy(S)\nWhich one of the following is the correct sequence?",
    options: ["PQRS", "QRSP", "PRSQ", "RQPS"],
    answer: 2
  },
  {
    id: 57,
    question: "a pressure cooker (P) fits tightly on the top (Q) consists of a very strong vessel (R)made of an aluminum alloy with a lid that (S)\nThe correct sequence should be",
    options: ["PRSQ", "RSPQ", "QSPR", "PQSR"],
    answer: 0
  },
  {
    id: 58,
    question: "At the end of the morning exercise, the soldiers (P) to get ready to leave (Q) were asked (R) for an unknown destination (S)\nThe correct sequence should be",
    options: ["PQRS", "RSPQ", "SRQP", "PRQS"],
    answer: 3
  },
  {
    id: 59,
    question: "From my plane flying over Namibia\nP: stretching 320 kilometers away\nQ: a shore of pink and silver sand\nR: looked down at a haunting sight\nS: edged by a line of smoking surf\nWhich one of the following is the correct sequence?",
    options: ["PSRQ", "RQSP", "SRQP", "RSQP"],
    answer: 1
  },
  {
    id: 60,
    question: "The bigoted\nP: reality that additional hands also mean additional mouths to feed, clothe and house\nQ: in order to augment their incomes, plead for more children, ignoring the resultant\nR: not only to the national interests but also to those families which\nS: belief the more, the merrier - has done immense harm.\nWhich one of the following is the correct sequence?",
    options: ["S-Q-R-P", "P-R-Q-S", "S-R-Q-P", "P-Q-R-S"],
    answer: 2
  },
  {
    id: 61,
    question: "Improve the bold part in the sentence if required.\nWe did not see this movie yet.",
    options: ["never seen", "have not seen", "never have seen", "No improvement"],
    answer: 1
  },
  {
    id: 62,
    question: "Improve the bold part in the sentence if required.\nI met him in the way.",
    options: ["on the way", "at the way", "during the way", "No improvement"],
    answer: 0
  },
  {
    id: 63,
    question: "Improve the bold part in the sentence if required.\nOne of her friends had just got down from the bus.",
    options: ["alighted from", "arrived in", "landed from", "No improvement"],
    answer: 0
  },
  {
    id: 64,
    question: "Improve the bold part in the sentence if required.\nThe report highlights a number of instance of injustice.",
    options: ["highlight a number of instances of injustice", "highlights a numbers of instances of injustice", "highlights a number of instances of injustice", "No improvement"],
    answer: 2
  },
  {
    id: 65,
    question: "Improve the bold part in the sentence if required.\nHaving completion of the course, the students left college.",
    options: ["On completion of", "In order to complete", "Down the completion", "No improvement"],
    answer: 0
  },
  {
    id: 66,
    question: "Improve the bold part in the sentence if required.\nBecause that there were heavy rains the lake was flooded.",
    options: ["Because of the", "As there were", "Since there was", "No improvement"],
    answer: 0
  },
  {
    id: 67,
    question: "Improve the bold part in the sentence if required.\nThe most important part in life is to be humble.",
    options: ["appearance", "No Improvement", "aspect", "entity"],
    answer: 2
  },
  {
    id: 68,
    question: "Improve the bold part in the sentence if required.\nWe have been retracing our steps to the log cabin ten minutes ago.",
    options: ["will be retracing", "have to retrace", "had to retrace", "No Improvement"],
    answer: 3
  },
  {
    id: 69,
    question: "Improve the bold part in the sentence if required.\nGranting that he has a very great Influence, he cannot injure us.",
    options: ["Having great influence", "He may have great influence so", "Because of his great influence", "No Improvement"],
    answer: 2
  },
  {
    id: 70,
    question: "Improve the bold part in the sentence if required.\nI can't think of anybody whom to invite.",
    options: ["anybody whom I should Invite", "anybody to invite", "anybody who should be invited", "No Improvement"],
    answer: 0
  },
  {
    id: 71,
    question: "Improve the bold part in the sentence if required.\nThe office is soon to be closed.",
    options: ["just to", "about to", "immediately to", "No improvement"],
    answer: 1
  },
  {
    id: 72,
    question: "Improve the bold part in the sentence if required.\nThe train is running late time.",
    options: ["after", "behind", "off", "No improvement"],
    answer: 1
  },
  {
    id: 73,
    question: "Improve the bold part in the sentence if required.\nHe did not give me some books.",
    options: ["more", "any", "much", "No improvement"],
    answer: 3
  },
  {
    id: 74,
    question: "Improve the bold part in the sentence if required.\nThe glass figurine that was being shown in the store window appealed to me.",
    options: ["No improvement", "that was on display", "that was exhibited", "that was advertised"],
    answer: 1
  },
  {
    id: 75,
    question: "Improve the bold part in the sentence if required.\nThe practice of starving the children in order to cure diarrhea also aggravates the situation.",
    options: ["starving child", "No improvement", "starve children", "starving children"],
    answer: 2
  },
  {
    id: 76,
    question: "Improve the bold part in the sentence if required.\nMr. Bharath was a professor whom all students respected.",
    options: ["looked up to", "looked up", "No improvement", "looked over"],
    answer: 2
  },
  {
    id: 77,
    question: "Improve the bold part in the sentence if required.\nShe is the lady who will inaugurate the exhibition.",
    options: ["declare the exhibition open", "start the exhibition", "begin the exhibition", "No improvement"],
    answer: 3
  },
  {
    id: 78,
    question: "Improve the bold part in the sentence if required.\nThis matter admits no excuse.",
    options: ["admits for", "No improvement", "admits of", "admits to"],
    answer: 2
  },
  {
    id: 79,
    question: "Improve the bold part in the sentence if required.\nThe Louvre, a museum known to everyone In the world, is in Paris.",
    options: ["a world-renowned museum", "a globally known museum", "a world-famous museum", "No improvement"],
    answer: 2
  },
  {
    id: 80,
    question: "Improve the bold part in the sentence if required.\nA greedy man always hankers after money.",
    options: ["wanted", "greed's after", "No Improvement", "runs after"],
    answer: 2
  },
  {
    id: 81,
    question: "Directions: Read the passage carefully and choose the best answer to each question out of the four alternatives.\nDeriving your authority from the government, your position would secure the respect and consideration of everyone, especially in a service where official rank carries so much weight. This would secure to you every attention and comfort on your way and there, together with a complete submission to your orders. I know these things are matter of indifference to you except so far as they may further the great objects you have in view, but they are of importance in themselves, and of every importance to those who have a right to take an interest in your personal position and comfort.\nThe above passage most probably is a part of a",
    options: ["speech", "official communication", "written report", "personal letter"],
    answer: 2
  },
  {
    id: 82,
    question: "The writer's attitude towards the person addressed is characterized by",
    options: ["officiousness", "flattery", "humility", "arrogance"],
    answer: 1
  },
  {
    id: 83,
    question: "The person addressed is most likely a",
    options: ["social worker", "government servant", "commercial agent", "foreign dignitary"],
    answer: 0
  },
  {
    id: 84,
    question: "The writer is asking his reader to accept",
    options: ["great objects", "a respected position", "an official rank", "a significant assignment"],
    answer: 1
  },
  {
    id: 85,
    question: "The great objects' in the passage means",
    options: ["Significant items", "Noble goals", "Precious merchandise", "Objects of praise"],
    answer: 1
  },
  {
    id: 86,
    question: "Directions: You have one brief passage with live questions. Read the passage carefully and choose the best answer to each question out of the four alternatives.\nMost people who bother with the matter at all would admit that the English language is in a bad way but it is generally assumed that we cannot by conscious action do anything about it. Our civilization is decadent and our language so the argument runs must inevitably share in the general collapse. It follows that any struggle against the abuse of language is a sentimental archaism like preferring cartels to electric light or handsome cabs to aeroplanes. Underneath this lies the half-conscious belief that language is a natural growth and not an instrument which we shape for our own purposes. Now it is clear that the decline of a language must ultimately have political and economic causes It is not simply due to the bad influence of this or that individual writer. But an effect can become a cause reinforcing the original cause and producing the same effect in an intensified form and so on indefinitely. A man may take to drink because he feels himself to be a failure and then fails all the more completely because he drinks. It is rather the same thing that is happening to the English language It becomes ugly and inaccurate because our thoughts are foolish but the slovenliness of our language makes it easier for us to have foolish thoughts. The point is that the process is reversible. Modern English especially written English is full of bad habits which spread by imitation and which can be avoided if one is willing to take the necessary trouble. If one gets rid of these habits one can think more clearly and to think clearly is a necessary first step towards political regeneration so that the fight against bad English is not frivolous and is not the exclusive concern of professional writers.\nMany people believe that nothing can be done about the English language because",
    options: ["bad habits spread by imitation.", "we live in a decadent civilization.", "there are too many bad writers.", "people are too lazy to change their bad habits."],
    answer: 2
  },
  {
    id: 87,
    question: "The author believes that",
    options: ["it's now too late to do anything about the problem.", "language is a natural growth and cannot be shaped for our own purposes.", "the decline in the language can be stopped.", "the process of an increasingly bad language cannot be stopped."],
    answer: 3
  },
  {
    id: 88,
    question: "The author believes that the first stage towards the political regeneration of the language would be",
    options: ["taking the necessary trouble to avoid bad Habits", "avoiding being frivolous about it", "clear thinking.", "for professional writers to help."],
    answer: 0
  },
  {
    id: 89,
    question: "The author believes that",
    options: ["English is becoming ugly.", "bad language habits are inevitable.", "our thoughts are becoming uglier because we are making the language uglier", "our civilization is decadent so nothing can be done to stop the decline of the language."],
    answer: 2
  },
  {
    id: 90,
    question: "What causes bad language in the end?",
    options: ["The bad influence of individual writers.", "The imitation of bad language habits.", "Political and economic causes.", "An assumption that nothing can be done about it."],
    answer: 1
  },
  {
    id: 91,
    question: "CHOOSE THE BEST ANSWER TO EACH QUESTION OUT OF THE FOUR ALTERNATIVES.\nTwo hundred years after Malthus predicted that population growth would overtake food production by a margin of 256 to 9 the simple fact is that food production had always been ahead of the population growth. Malthus doomsday prediction simply did not come true due to two major reasons first population did not grow geometrically and birth rates in all Western countries fell during the 20th Century resulting In-very slow population growth. Over the past quarter century birth rates have been falling in the developing countries too. Second modern agricultural practices and better irrigation have resulted in tremendous growth in food production in almost all parts of the globe with the notable exception of sub-Saharan Africa Therefore at the global level the Malthusian doomsday never befell on us. India s population grew by about two and a half times in the past 45 years -from 361 million in 1951 to an estimated 916 million in But during the same period India s food grain production grew by nearly four times From 51 million tones in 1951 to 191 million tonnes in As a result the per capita food grain availability in India has gone up considerably since the independence. That is the Malthusian prediction has not come true even in India.\nIn the developing countries the birth rate is",
    options: ["increasing.", "doubling", "falling.", "static."],
    answer: 2
  },
  {
    id: 92,
    question: "India's food production from 1951 to 1995 grew has grown about",
    options: ["five times.", "four times.", "three times.", "two times."],
    answer: 1
  },
  {
    id: 93,
    question: "The food production had always been of population growth.",
    options: ["slow", "ahead", "adequate", "stagnant"],
    answer: 2
  },
  {
    id: 94,
    question: "Malthus doomsday prediction did not come true due to two major reasons. They are",
    options: ["rapid growth In population and Industrial development.", "very slow growth in population and modern agricultural practices and better irrigation.", "increase in per capita income and economic progress.", "better facilities in Health and Hygiene."],
    answer: 3
  },
  {
    id: 95,
    question: "In the past forty five years India s population has grown about",
    options: ["five times.", "four times.", "three times.", "two and a half times"],
    answer: 3
  },
  {
    id: 96,
    question: "Directions: Read the passage carefully and choose the best answer to each question out of the four alternatives.\nOne of the most serious problems confronting our country is that of a fast growing population. In fact, it is at the root of many other problems. At the moment, thanks to planning we are able produce food and cloth sufficient for our people and even in some excess. But if the population continues to grow at this rate, it will not be long before the surplus turns into a bare minimum and even a deficit. The position in regard to accommodation is even now far from satisfactory in spite of our efforts.\nIt is at the root of many other problems means that",
    options: ["it is found along with many other Problems", "it is caused by many other problems", "it gives rise to many other problems", "it is buried under many other problems"],
    answer: 1
  },
  {
    id: 97,
    question: "The present satisfactory position in regard to food and cloth is due to",
    options: ["the fact that the population has been Controlled", "our good luck", "good rainfall", "our economic planning"],
    answer: 2
  },
  {
    id: 98,
    question: "If the population of India continues to increase at this rate, the situation in regard to food and cloth",
    options: ["is likely to remain the same", "is likely to become less satisfactory", "is likely to improve", "is likely to vary up and down"],
    answer: 2
  },
  {
    id: 99,
    question: "The situation in respect of accommodation",
    options: ["is less than satisfactory", "is quite satisfactory", "is improving rapidly", "is the result of total neglect"],
    answer: 2
  },
  {
    id: 100,
    question: "At present Indians have",
    options: ["more provision for cloth than accommodation", "more provision for accommodation than Cloth", "abundance of cloth and accommodation", "scarcity of cloth and accommodation"],
    answer: 0
  },
  {
    id: 101,
    question: "Directions: you have one brief passage with live questions. read the passage carefully and choose the best answer to each question out of the four alternatives.\nThe beauty of the Japanese landscape is that it conveys philosophical messages through each feature. The pose of curving pathways rather han straight lines for instance. This feature springs from the belief that only evil travels in straight lines good forces tend to wander. Then odd numbers of plants or trees are used in these gardens because these numbers are considered auspicious. Even the plants used are symbolic For example the Cyprus represents longevity and the bamboo symbolizes abundance says Sadhana Roy Choudhary. In Japan nature is said to be so closely intertwined with human life that parents actually plant a sapling in their garden when a child is born In the family letting the growth of the child coincide with the growth of the plant.\nThey prefer curving pathways because",
    options: ["they are inauspicious.", "they can walk easily.", "they stumble over straight ones.", "good spirits walk on them."],
    answer: 2
  },
  {
    id: 102,
    question: "Abundance means",
    options: ["long life.", "happiness.", "plenty.", "permanent."],
    answer: 1
  },
  {
    id: 103,
    question: "The Japanese parents plant a sapling at the time of I birth of a child because",
    options: ["it is auspicious to plant a sapling.", "it is closely associated with the growth of the child.", "it gives longevity to the child.", "it gives happiness to the child."],
    answer: 1
  },
  {
    id: 104,
    question: "According to the passage the Japanese are",
    options: ["superstitious.", "philosophical.", "lovers of nature.", "lovers of numerology."],
    answer: 2
  },
  {
    id: 105,
    question: "The Japanese pathways tend to be",
    options: ["symbolic.", "beautiful", "curved.", "straight"],
    answer: 0
  },
  {
    id: 106,
    question: "Faith in progress is deep within our culture. We have been taught to believe that our lives are better than the lives of those who came before us. The ideology of modern economics suggests that material progress has yielded enhanced satisfaction and well-being. But much of our confidence about our own wellbeing comes from the assumption that our lives are easier than those of earlier generations. The lives of the so-called primitive peoples are thought to be harsh their existence dominated by the incessant quest for food. In fact primitives did very little work. By contemporary standards we d have to judge them very lazy. The key to understanding why these stone-age people failed to act like us - increasing their work effort to get more things-is that they had limited desires. In the race between wanting and having they had kept their wanting lowland in this way ensured their own kind of satisfaction. They were materially poor by contemporary standards but in at least one dimension-time-we have to count\nWhat is the basis for progress and growth according to the writer ?",
    options: ["Faith in progress is deep-rooted in our culture.", "We have been taught that progress in Necessary", "Material progress has given us strength.", "We have assumed to progress."],
    answer: 1
  },
  {
    id: 107,
    question: "What does the writer attribute to modern economics?",
    options: ["That our lives are easier than before.", "The progress is a natural process.", "That material progress leads to higher satisfaction and well-being.", "That it forces us to assume progress."],
    answer: 0
  },
  {
    id: 108,
    question: "What is the writer s image of the primitive people?",
    options: ["Their life was harsh.", "They did no work.", "They were lazy.", "Search for food was their primary focus in life"],
    answer: 1
  },
  {
    id: 109,
    question: "What is the key to understanding the primitive people s behaviour according to the passage?",
    options: ["They had no desires", "They had everything they needed.", "They had limited desires", "They kept their wants high."],
    answer: 2
  },
  {
    id: 110,
    question: "How does the writer appreciate the primitives ?",
    options: ["They have a low degree of wants.", "They are the masters of their time owing to their contentedness.", "They are materially poor.", "They are highly satisfied"],
    answer: 0
  },
  {
    id: 111,
    question: "Directions: you have one brief passage with live questions. read the passage carefully and choose the best answer to each question out of the four alternatives.\nSpeech is a great blessing but it can also be a great curse for while it helps us to make our intentions and desires known to our fellows it can also if we use it carelessly make our attitudes completely misunderstood. A slip of the tongue the use of an unusual word or of an ambiguous word may create an enemy where we have hoped to win a friend. Again different classes of people use different vocabularies and the ordinary speech of an educated man may strike an uneducated listener as showing pride unwillingly we may use a word which bears a different meaning to our listeners from what it does to men of our own class. Thus speech is not a gift to use lightly without thought but one which demands careful handling. Only a fool will express himself alike to all.\nSpeech is a great blessing",
    options: ["if we use it indiscriminately.", "if we use it carefully.", "if we use it to please others.", "if we use it to play one against the other."],
    answer: 3
  },
  {
    id: 112,
    question: "Speech can also be a great curse",
    options: ["if we express ourselves alike to all.", "if we adopt different vocabularies to different classes of people.", "if we always try to please every one with it.", "if we always try to win friends with it."],
    answer: 0
  },
  {
    id: 113,
    question: "A slip of the tongue means",
    options: ["biting the tongue while speaking.", "telling lies to defend oneself.", "using words carelessly.", "incurring loss of profit in hasty bargain."],
    answer: 2
  },
  {
    id: 114,
    question: "The passage reveals that",
    options: ["the use of ambiguous and unusual words brings us friends.", "careless use of words creates enemies.", "careful use of words may bring us profit but not friends.", "speech always reflects ones attitudes."],
    answer: 0
  },
  {
    id: 115,
    question: "A fool will express himself alike to all kinds and conditions of the men because",
    options: ["he wants to play with people.", "he wants to deceive every one.", "he wants to amuse every one", "he lacks the power of discrimination in the use of words."],
    answer: 1
  },
  {
    id: 116,
    question: "Fill the blank with an appropriate word. The Information and Communication Technology has ___ age and employs very highly paid technocrats",
    options: ["come upon", "come out of", "come through", "come of"],
    answer: 3
  },
  {
    id: 117,
    question: "Fill the blank with an appropriate word.\nSlow and steady ___ the race",
    options: ["is winning", "wins", "will win", "win"],
    answer: 1
  },
  {
    id: 118,
    question: "Fill the blank with an appropriate word.\nNone of the guests ate much at the party because the food looked ___",
    options: ["unapproachable", "unauthorized", "unceremonious", "unappetizing"],
    answer: 3
  },
  {
    id: 119,
    question: "Fill the blank with an appropriate word.\nIndia was a prosperous country ___ the reign of King Ashoka",
    options: ["between", "from", "while", "during"],
    answer: 3
  },
  {
    id: 120,
    question: "Fill the blank with an appropriate word.\nThe archer missed the ___ by an inch",
    options: ["score", "point", "blow", "aim"],
    answer: 3
  }
    ]
  },
  {
    id: 24, title: "Mock Test 24", topic: "Full Length Mixed CDS English",
    questions: [
      {
    id: 1,
    question: "Find out the proper sequence of the given sentences.\nS1: There are a number of bad habits which poor readers adopt.\nS6: Young children and very poor readers often point with a finger at each word in turn.\nP: Of course, there must be vigorous mental activity.\nQ: But extra body movements, such as pointing with the fingers or moving the lips do not help reading.\nR: In efficient reading, the muscles of the e should make the only external movement.\nS: Most of these involve using extra body movement in the reading process.",
    options: ["SRPQ", "PQSR", "PRSQ", "SQPR"],
    answer: 3
  },
  {
    id: 2,
    question: "Find out the proper sequence of the given sentences.\nS1: Gopal worked as a labourer at the building site\nS6: He unscrewed the lid and found a valuable collection of old silver in it.\nP: But Gopal made a bid and he got the box.\nQ: There was no key to it and it seemed useless but Gopal took it home.\nR: Once while returning from his work Gopal stopped at an auction sale.\nS: No one seemed to want a rough old box when it was put up for sale.",
    options: ["SPRQ", "SRPQ", "RSPQ", "RPQR"],
    answer: 2
  },
  {
    id: 3,
    question: "Find out the proper sequence of the given sentences.\nS1: Belur is 35 km. from Hassan.\nS6: They depict young women - musicians and dancers - in various poses.\nP: Seen from afar, the star-shaped temple, characteristically Hoysala, is not very impressive.\nQ: It stands in a courtyard surrounded by a rectangular wall.\nR: But closer it is dazzling and marvellous and the entire exterior is decorated with sculptures, the loveliest being the panels right and left of the main door.\nS: Chennakesava Temple is dedicated to Vishnu.",
    options: ["QRSP", "SRPQ", "SPQR", "SQPR"],
    answer: 1
  },
  {
    id: 4,
    question: "Find out the proper sequence of the given sentences.\nS1: A great part of Arabia is desert.\nS6: Such place is called an oasis.\nP: The sand is so hot that you cannot walk over it with your bare feet in the day time.\nQ: These springs are few and far apart, but wherever there is one, green grass very soon covers the ground all around it.\nR: Here there is nothing but sand and rock.\nS: Here and there is the desert are springs of water that come from deep down under the ground.",
    options: ["PSRQ", "RSQP", "RPSQ", "PQSR"],
    answer: 2
  },
  {
    id: 5,
    question: "Find out the proper sequence of the given sentences.\nS1: There was something about the smile of Mr. Acton, when he came over to Sharma's table, which betokened disaster.\nS6: Specially, since Mr. Acton was not known to smile too much, being a morose, old Sahib, hard-working and conscientious.\nP: The fact that Mr. Acton should come over to his table at all, fawn upon him and say what he had said was, of course, most flattering.\nQ: For, very rarely did the head of the firm condescend to move down the corridor, where the Indian staff of Henry King and Co., worked.\nR: But that smile on Mr. Acton's face!\nS: But as the Sahib had only said, -Mr. Sharma, I have brought something for you specially from London, you must come into...",
    options: ["SPRQ", "SRPQ", "RSPQ", "RPQR"],
    answer: 1
  },
  {
    id: 6,
    question: "Find out the proper sequence of the given sentences.\nS1: I passed all the other courses that I took at my university.\nS6: This used to enrage my instructor.\nP: I never once saw a cell through a microscope.\nQ: This was because all botany students had to spend several hours a week looking through microscopes at plant cells.\nR: I could never see through a microscope.\nS: But I could never pass botany.",
    options: ["RQSP", "QPSR", "RSPQ", "PQSR"],
    answer: 0
  },
  {
    id: 7,
    question: "Find out the proper sequence of the given sentences.\nS1: Life is a gift of God to man.\nS6: Oh Lord! What fools we mortals are?\nP: The other is time.\nQ: What an invaluable gift?\nR: Every morning He fills 24 hours in wallets of each of us and never asks questions.\nS: Irrespective of these gifts, we grumble.",
    options: ["PQRS", "PRQS", "QRPS", "RSPQ"],
    answer: 1
  },
  {
    id: 8,
    question: "Find out the proper sequence of the given sentences.\nS1: The lion used to be very widely distributed in Africa and Asia.\nS6: No hunting is permitted in such reserved areas.\nP: There are special forest zones set aside for wildlife in various countries.\nQ: Indiscriminate killing by hunters has been the cause of this drastic fall in their numbers.\nR: Today they are a relatively rare species.\nS: If the species survives at all, it will be only in national parks.",
    options: ["QSPR", "RSPQ", "SRPQ", "RQSP"],
    answer: 3
  },
  {
    id: 9,
    question: "Find out the proper sequence of the given sentences.\nS1: Why do birds migrate in spite of the heavy loss of life on the way?\nS6: The migration of birds thus is a fascinating study, indeed.\nP: But birds also migrate during summer.\nQ: Primarily they migrate during the summer.\nR: Also they cannot endure the summer heat.\nS: And the main reason now is not hunger but availability of the nesting sites.",
    options: ["QPSR", "PQRS", "RSPQ", "QRPS"],
    answer: 3
  },
  {
    id: 10,
    question: "Find out the proper sequence of the given sentences.\nS1: When Madhv opened the living room, an extraordinary sight met her eyes.\nS6: Hurrying upstairs, she went to her dressing table but to her relief found that the man had taken only an imitation diamond necklace.\nP: She soon returned home in a police car with two policemen.\nQ: A strange man was fast asleep man armchair.\nR: Madhu left the house immediately and went to the police station.\nS: But it was now too late, the man had disappeared.",
    options: ["RPQS", "QRPS", "PQRS", "SQRP"],
    answer: 1
  },
  {
    id: 11,
    question: "Find out the proper sequence of the given sentences.\nS1: What soda-water is composed of you may see for yourself if you watch your glass as it stands on the table after you have slaked your first thirst.\nS6: 'Carbonic acid' is the old name for it, but it is more correct to name it, when it is out of the water, 'Carbon dioxide'.\nP: The liquid is plain water, as you will find out if you are too slow about drinking.\nQ: You will see that it is separating into two different things, liquid and a gas.\nR: The gas is so heavy that you can fairly drink it from the glass, and it has, as you know, a tingle- tangle taste.\nS: The other is a heavy, sour and invisible gas that slips up through the water in little bubbles and collects in the empty half of the glass.",
    options: ["QRSP", "PRQS", "QPSR", "RSPQ"],
    answer: 2
  },
  {
    id: 12,
    question: "Find out the proper sequence of the given sentences.\nS1: The bus stopped.\nS6: Then his eyes rested with cold malice on the dog.\nP: The conductor came in and took the fares.\nQ: A woman and a man got in together.\nR: The young woman was carrying a pet dog.\nS: They took their seats.",
    options: ["PQRS", "QSRP", "QPSR", "QSPR"],
    answer: 3
  },
  {
    id: 13,
    question: "Find out the proper sequence of the given sentences.\nS1: In less than a week\nS6: a major disaster\nP: the processor controlled exchange\nQ: have restored the functioning of\nR: which had suffered\nS: the telecommunication people",
    options: ["PRSQ", "SRPQ", "PQSR", "SQPR"],
    answer: 3
  },
  {
    id: 14,
    question: "Find out the proper sequence of the given sentences.\nS1. No one can deny that peasant forms the backbone of the nation.\nS6. We should grant him the social status he deserves.\nP. Hence he is the most useful member of the society.\nQ. Yet this fellow is exploited by the rich.\nR. He grows food for the whole country.\nS. It is our duty to improve his lot.",
    options: ["RPQS", "PQRS", "QPRS", "RQ P S"],
    answer: 0
  },
  {
    id: 15,
    question: "Find out the proper sequence of the given sentences.\nS1. It is far better to live for a short while\nS6. in gossiping and playing.\nP. contribution to the world\nQ. and make some significant\nR. that is just idled away\nS. than spend a long life",
    options: ["PSQR", "SQPR", "QPSR", "RQPS"],
    answer: 2
  },
  {
    id: 16,
    question: "Find out the proper sequence of the given sentences.\nS1. Hailstones consist of many onion like layers of ice.\nS6. That is how hailstones are formed.\nP. The process continues until the hailstone is too heavy to be lifted and then it drops to the earth.\nQ. In certain weather conditions small ice crystals drop to form a crystal.\nR. Some of the moisture freezes on to the crystals forming another layer.\nS. Updrafts carry the hailstones and when it drops another layer is formed.",
    options: ["QPRS", "QPSR", "QRSP", "QSRP"],
    answer: 0
  },
  {
    id: 17,
    question: "Find out the proper sequence of the given sentences.\nS1. One of his greatest successes was to improve\nS6. as often.\nP. the water supply.\nQ. The lepers could obtain it for filling a vessel at a mountain stream.\nR. They carried it to the village on their sore covered shoulders.\nS. They had to go some distance to wash their clothes.",
    options: ["RQSP", "SQPR", "QSRP", "SQRP"],
    answer: 0
  },
  {
    id: 18,
    question: "Find out the proper sequence of the given sentences.\nS1 Superstition and\nS6. foretell the future.\nP. the supposed powers\nQ. thrive on\nR. magical practices\nS. of dreams to",
    options: ["SPQR", "PSQR", "RSQP", "RQPS"],
    answer: 3
  },
  {
    id: 19,
    question: "Find out the proper sequence of the given sentences.\nS1. Gopal and Sheila felt very bored one evening.\nS6. But Sheila wanted to return home.\nP. Gopal wanted to stay on for the next show.\nQ. So they decided to go to the cinema.\nR. They reached the theatre in time for the interval.\nS. On the way there was a traffic jam.",
    options: ["RQSP", "SQPR", "QSRP", "SQRP"],
    answer: 2
  },
  {
    id: 20,
    question: "Find out the proper sequence of the given sentences.\nS1. There are many roads into the world of books, but the way of fiction is probably the most common.\nS6 Mankind's delight in stories is as timeless and universal as the art of the story teller.\nP. Then too the appeal of the story, whether told as poem, play, history, biography, or novel is primitive and Strong.\nQ. The reason is plain.\nR. They are to us what epic poetry was to the Greeks and Romans, what the stage was to the Elizabethans.\nS. The novel and the short story come closer to the experience of the modem reader than any other form of contemporary writing.",
    options: ["QSRP", "SRPQ", "RSQF", "PRSQ"],
    answer: 0
  },
  {
    id: 21,
    question: "Find the most opposite word in meaning.\nHe fell foul of me when I asked him to apologies to his teacher.",
    options: ["quarreled with me", "attacked me", "made friends with me", "showed appreciation for me"],
    answer: 0
  },
  {
    id: 22,
    question: "Find the most opposite word in meaning.\nPROVOKE",
    options: ["Attract", "Convince", "Gratify", "Pacify"],
    answer: 2
  },
  {
    id: 23,
    question: "Find the most opposite word in meaning.\nCOLOSSAL",
    options: ["Fragile", "Small", "Colorful", "Impressive"],
    answer: 1
  },
  {
    id: 24,
    question: "Find the most opposite word in meaning.\nUNGAINLY",
    options: ["Quick", "Short", "Awkward", "Graceful"],
    answer: 0
  },
  {
    id: 25,
    question: "Find the most opposite word in meaning.\nTIMID",
    options: ["bold", "bashful", "nervous", "soft"],
    answer: 0
  },
  {
    id: 26,
    question: "Find the most similar word in meaning.\nCONDEMN",
    options: ["Censure", "Despair", "Kill", "Hit"],
    answer: 0
  },
  {
    id: 27,
    question: "Find the most similar word in meaning.\nTREASON",
    options: ["Absurdity", "Disloyalty", "Dishonesty", "Deception"],
    answer: 1
  },
  {
    id: 28,
    question: "Find the most similar word in meaning.\nHe has an electrifying presence.",
    options: ["attractive", "fearsome", "exciting", "disturbing"],
    answer: 2
  },
  {
    id: 29,
    question: "Find the most similar word in meaning.\nREPRESS",
    options: ["Express", "Impress", "Curb", "Confuse"],
    answer: 1
  },
  {
    id: 30,
    question: "Find the most similar word in meaning.\nThe minister's speech was comprehensive and was greatly appreciated.",
    options: ["praiseworthy", "full of fine words", "covering all aspects", "understandable"],
    answer: 1
  },
  {
    id: 31,
    question: "Find the grammatical error in the sentence if any.\nHis voice shook with emotion (a)/ and it was so funny to hear him (b)/ that all we longed to laugh and to cry (c)/ No error (d)",
    options: ["His voice shook with emotion", "and it was so funny to hear him", "that all we longed to laugh and to cry", "No error"],
    answer: 2
  },
  {
    id: 32,
    question: "Find the grammatical error in the sentence if any.\nThe old man was (a)/ overwhelmed for joy at (b)/ the success of his only son (c)/ No error (d)",
    options: ["The old man was", "overwhelmed for joy at", "the success of his only son", "No error"],
    answer: 1
  },
  {
    id: 33,
    question: "Find the grammatical error in the sentence if any.\nI have just come (a)/ to know that Mr. Ray one of my favorite(b)/ teachers died with cancer recently (c)/ No error (d)",
    options: ["I have just come", "to know that Mr. Ray one of my favorite", "teachers died with cancer recently", "No error"],
    answer: 2
  },
  {
    id: 34,
    question: "Find the grammatical error in the sentence if any.\nEvery boy and every girl (a)/ were given (b)/ a packet of sweets (c)/ No error (d)",
    options: ["Every boy and every girl", "were given", "a packet of sweets", "No error"],
    answer: 1
  },
  {
    id: 35,
    question: "Find the grammatical error in the sentence if any.\nIn his book (a)/ Churchill describes (b) / that historical first meeting with Roosevelt (c)/ No error (d)",
    options: ["In his book", "Churchill describes", "that historical first meeting with Roosevelt", "No error"],
    answer: 2
  },
  {
    id: 36,
    question: "Find the grammatical error in the sentence if any.\nThe new device (a)/ aims at eliminating (b)/ the risk of short - circuiting (c) / No error (d)",
    options: ["The new device", "aims at eliminating", "the risk of short - circuiting", "No error"],
    answer: 2
  },
  {
    id: 37,
    question: "Find the grammatical error in the sentence if any.\nNeither of the girls (a)/ were willing to (b) / accept the proposal (c)/ No error (d)",
    options: ["Neither of the girls", "were willing to", "accept the proposal", "No error"],
    answer: 1
  },
  {
    id: 38,
    question: "Find the grammatical error in the sentence if any.\nKnowledge and wisdom makes(a)/ an individual truly complete(b)/and self assured (c)/No error (d)",
    options: ["Knowledge and wisdom makes", "an individual truly complete", "and self-assured", "No error"],
    answer: 0
  },
  {
    id: 39,
    question: "Find the grammatical error in the sentence if any.\nThe arm was so badly injured(a)/ that he must have (b)/ it amputated (c)/No error (d)",
    options: ["The arm was so badly injured", "that he must have", "it amputated", "No error"],
    answer: 1
  },
  {
    id: 40,
    question: "Find the grammatical error in the tense if any.\n(a)No Error/(b)What makes people angry(c)/or tense is actually a mystery(d)/which is difficult to explain",
    options: ["No Error", "What makes people angry", "or tense is actually a mystery", "which is difficult to explain"],
    answer: 1
  },
  {
    id: 41,
    question: "Find the grammatical error in the sentence if any.\nThe tree (a)/ is losing (b)/ its leaves (c) No error (d)",
    options: ["The tree", "is losing", "its leaves", "No error"],
    answer: 3
  },
  {
    id: 42,
    question: "Find the grammatical error in the sentence if any.\nA five-men (a)/ enquiry committee was appointed (b)/ to look into the matter (c)/ No error (d)",
    options: ["A five-men", "enquiry committee was appointed", "to look into the matter", "No error"],
    answer: 0
  },
  {
    id: 43,
    question: "Find the grammatical error in the sentence if any.\nHe advised me (a)/ to join (b)/ the computer course later in the year (c)/ No error (d)",
    options: ["He advice me", "to join", "the computer course later in the year", "No error"],
    answer: 0
  },
  {
    id: 44,
    question: "Find the grammatical error in the sentence if any.\nThe lions kill the animals and eat his meat",
    options: ["The lions", "and eat his meat", "kill the animals", "No error"],
    answer: 1
  },
  {
    id: 45,
    question: "Find the grammatical error in the sentence if any.\nThe sum and substance of this poem is as Follows",
    options: ["of this poem", "No error", "The sum and substance", "Is as follows"],
    answer: 1
  },
  {
    id: 46,
    question: "Find the grammatical error in the sentence if any.\nIt is not advisable to take heavy luggage's while on travelling these days",
    options: ["No error", "to take heavy luggage's", "It is not advisable", "while on travelling these days"],
    answer: 1
  },
  {
    id: 47,
    question: "Find the grammatical error in the sentence if any.\nThe PhD degree was confide on him in the convocation",
    options: ["The Ph D degree", "him in the convocation", "was confide on", "No error"],
    answer: 2
  },
  {
    id: 48,
    question: "Find the grammatical error in the sentence if any.\n(a) of the survey were/(b) The results /(c) fairly disappointing/(d)No error",
    options: ["of the survey were", "The results", "fairly disappointing", "No error"],
    answer: 2
  },
  {
    id: 49,
    question: "Find the grammatical error in the sentence if any.\n(a) declared a lay off on his mill/ (b) When the workers threatened to /(c) go on a strike the mill owner /(d) No error",
    options: ["declared a lay off on his mill", "When the workers threatened to", "go on a strike the mill owner", "No error"],
    answer: 2
  },
  {
    id: 50,
    question: "Find the grammatical error in the sentence if any.\nScientist now hope that cloning can successfully be conduct in human beings in the near future",
    options: ["No error", "can successfully be con ducted in", "human beings in the near future", "Scientist now hope that cloning"],
    answer: 3
  },
  {
    id: 51,
    question: "Faced with the\nP: traditional culture in the pre-independence India\nQ: challenge of the intrusion of colonial culture and ideology\nR: developed during the nineteenth century\nS: at attempt to reinvigorate traditional institutions and realize the potential of\nWhich one of the following is the correct sequence?",
    options: ["P-R-Q-S", "Q-S-P-R", "P-S-Q-R", "Q-R-P-S"],
    answer: 1
  },
  {
    id: 52,
    question: "Markets, cities, civilization\nP: on the verge of globalization; poised to\nQ: the slow ascent to where he is today, poised\nR: it is in this order that primitive man made\nS: achieve universal prosperity and Abundance.\nWhich one of the following is the correct sequence?",
    options: ["R-Q-P-S", "P-S-R-Q", "R-S-P-Q", "P-Q-R-S"],
    answer: 0
  },
  {
    id: 53,
    question: "Her mother/ when she was (P)/ hardly four years old (Q)/ began to teach to Neha (R)/ English. (S)\nWhich one of the following is the correct sequence?",
    options: ["Q-S-P-R", "S-Q-R-P", "RSPQ", "SRQP"],
    answer: 2
  },
  {
    id: 54,
    question: "I don't know (P)/must have thought (Q)/ what people sitting next to me (R)/ but I came away (S).\nThe correct sequence should be",
    options: ["R-S-Q-P", "R-Q-S-P", "P-Q-R-S", "P-R-Q-S"],
    answer: 3
  },
  {
    id: 55,
    question: "A scientist has shown that when anyone holds/(P) a burning cigarette/(Q) near their leaves/(R) plants react with fear/(S).\nWhich one of the following is the correct sequence?",
    options: ["PQRS", "QRSP", "SPQR.", "PQSR"],
    answer: 2
  },
  {
    id: 56,
    question: "His mother (P) when he was hungry (Q) last evening (R) could not feed (S) the baby.\nThe correct sequence should be",
    options: ["RSPQ", "PQRS", "SPQR", "QPRS"],
    answer: 0
  },
  {
    id: 57,
    question: "My little sister in school (P) instead of reading books (Q) who was quite intelligent (R) played with dolls (S).\nThe correct sequence should be",
    options: ["PRSQ", "RSPQ", "QPSR", "PRQS"],
    answer: 1
  },
  {
    id: 58,
    question: "Technology transfer\nP: from one country to another\nQ: either through a government policy\nR: or via private channels of communications\nS: implies the transfer of technical knowledge\nWhich one of the following is the correct sequence?",
    options: ["SPRQ", "PSQR", "SPQR", "PSRQ"],
    answer: 1
  },
  {
    id: 59,
    question: "Thus\nP: against the state through the courts\nQ: of one's privacy against arbitrary intrusion by the police\nR: the court emphasized that the security\nS: is basic to a free society and enforceable\nWhich one of the following is the correct sequence?",
    options: ["P-Q-S-R", "R-S-Q-P", "P-S-Q-R", "R-Q-S-P"],
    answer: 3
  },
  {
    id: 60,
    question: "With pressure\nP: to submit a report on the retreat of glaciers in Uttaranchal and also its impact\nQ: mounting from every corner\nR: a committee comprising scientists, geologists and technical experts\nS: the state government has finally constituted\nWhich one of the following is the correct sequence?",
    options: ["RSQP", "SRPQ", "RSPQ", "SRQP"],
    answer: 2
  },
  {
    id: 61,
    question: "Improve the underlined part in the sentence if required.\nThe speaker got confused, and started to contradict himself.",
    options: ["oppose himself", "argue against", "reject", "No improvement"],
    answer: 3
  },
  {
    id: 62,
    question: "Improve the underlined part in the sentence if required.\nYou are a mechanic, aren't you?",
    options: ["wasn't", "Isn't", "are", "No improvement"],
    answer: 3
  },
  {
    id: 63,
    question: "Improve the underlined part in the sentence if required.\nHenry is taking John on tea.",
    options: ["taking john on tea", "taking John at tea", "taking John to tea", "No improvement"],
    answer: 3
  },
  {
    id: 64,
    question: "Improve the underlined part in the sentence if required.\nHe denied that he had not forged my signature.",
    options: ["would not forge", "did not forge", "had forged", "No improvement"],
    answer: 2
  },
  {
    id: 65,
    question: "Improve the underlined part in the sentence if required.\nSohna is pleased at the news yesterday.",
    options: ["has been pleased", "was pleased", "had been pleased", "No Improvement"],
    answer: 2
  },
  {
    id: 66,
    question: "Improve the underlined part in the sentence if required.\nYou ought to do your homework, oughtn't you?",
    options: ["shouldn't", "mustn't", "ought", "No improvement"],
    answer: 3
  },
  {
    id: 67,
    question: "Improve the underlined part in the sentence if required.\nHis intense desire brought about his downfall.",
    options: ["His intense desire", "His powerful desire", "his desire for power", "his fatal desire"],
    answer: 1
  },
  {
    id: 68,
    question: "Improve the underlined part in the sentence if required.\nThe amount multiplies over a period of time.",
    options: ["with in", "in", "by", "No Improvement"],
    answer: 3
  },
  {
    id: 69,
    question: "Improve the part in the sentence if required.\nThe doctor made no farther comment to justify his action.",
    options: ["made no farther commandments", "made no further comments", "made no further commitments", "No improvement"],
    answer: 1
  },
  {
    id: 70,
    question: "Improve the underlined part in the sentence if required.\nSomething is pretty here that Vineeta can wear to the party.",
    options: ["Something here is pretty", "Something is here pretty", "Here is something pretty", "No improvement"],
    answer: 2
  },
  {
    id: 71,
    question: "Improve the underlined part in the sentence if required.\nI want you to clearly understand that excuses will not do.",
    options: ["you clearly to understand", "to clearly understand you", "you to understand clearly", "No improvement"],
    answer: 2
  },
  {
    id: 72,
    question: "Improve the underlined part in the sentence if required.\nA mans life is divided to four stages.",
    options: ["into", "as", "of", "No improvement"],
    answer: 0
  },
  {
    id: 73,
    question: "Improve the underlined part in the sentence if required.\nNo one cared for the boy after his father died.",
    options: ["cared for the boy since his father died", "No improvement", "took the boy for care after his fathers death", "took care of the boy after his father died"],
    answer: 3
  },
  {
    id: 74,
    question: "Improve the underlined part in the sentence if required.\nIf he has time he will telephone.",
    options: ["could", "might", "would", "No improvement"],
    answer: 3
  },
  {
    id: 75,
    question: "Improve the underlined part in the sentence if required.\nHe does not laugh, nor he smiles.",
    options: ["nor he does smile", "neither he does smile", "nor does he, smile", "No Improvement"],
    answer: 2
  },
  {
    id: 76,
    question: "Improve the underlined part in the sentence if required.\nPlants cannot grow without sunshine.",
    options: ["No improvement", "Plants can thrive in the sun.", "Plants cannot grow on a cloudy day.", "Plants do not live in darkness."],
    answer: 0
  },
  {
    id: 77,
    question: "Improve the underlined part in the sentence if required.\nThomas Care fall the gunman killing two persons near the Texas A & M University, asked forgiveness for shooting the officers.",
    options: ["who killed", "who has killed", "who had killed", "No improvement"],
    answer: 3
  },
  {
    id: 78,
    question: "Improve the underlined part in the sentence if required.\nNo economist can accurately foresee whether tax will go up or down.",
    options: ["expect", "anticipate", "obviate", "No improvement"],
    answer: 1
  },
  {
    id: 79,
    question: "Improve the underlined part in the sentence if required.\nHonesty is more superior than riches.",
    options: ["far superior than", "more superior to", "superior to", "No improvement"],
    answer: 3
  },
  {
    id: 80,
    question: "Improve the underlined part in the sentence if required.\nShe is willing to help you.",
    options: ["willful", "willingly", "willfully", "No improvement"],
    answer: 3
  },
  {
    id: 81,
    question: "Directions: Read the passage carefully and choose the best answer.\nWhat one wonders is the lowest common denominator of Indian culture today... The lowest common denominator of the Indian culture today is",
    options: ["Hema Malini", "songs of Vividh Bharati", "Masala Dosa", "synthetic fiber"],
    answer: 3
  },
  {
    id: 82,
    question: "The synthetic fiber has.",
    options: ["always been popular in India.", "become popular during the last twenty years.", "never been popular in India.", "been as popular as other kinds of fiber."],
    answer: 1
  },
  {
    id: 83,
    question: "The latest symbol of modernity for the rural people is",
    options: ["the bicycle.", "the wristwatch.", "the transistor.", "the synthetic cloth."],
    answer: 3
  },
  {
    id: 84,
    question: "The term Neo-rich means",
    options: ["the aristocracy.", "the industrialists.", "the newly rich people.", "the common people."],
    answer: 2
  },
  {
    id: 85,
    question: "The tone of the passage is",
    options: ["tragic", "ironic", "somber", "satiric"],
    answer: 2
  },
  {
    id: 86,
    question: "Directions: Read the passage carefully.\nWhat did the speaker and Mr. Albert West do every evening?",
    options: ["Went walking and met at the restaurant for eating.", "After eating met at the restaurant to go for walking.", "Met in the restaurant and went out walking after dinner.", "Had dinner and walked in the restaurant."],
    answer: 2
  },
  {
    id: 87,
    question: "Why did the speaker not come to the restaurant?",
    options: ["He wanted to contact all his friends.", "He had decided to diet in order to lose Weight", "He did not want to meet Mr. Albert and was avoiding him.", "He was taking care of plague patients."],
    answer: 3
  },
  {
    id: 88,
    question: "Mr. Albert West was",
    options: ["considering to become a partner of the printing press.", "a partner in a small printing press.", "a partner in a large printing press.", "concerned about printing."],
    answer: 1
  },
  {
    id: 89,
    question: "Why did Mr. Albert West knock at the speaker's house?",
    options: ["To go out walking with the speaker", "To make him a partner in the printing press.", "To avoid contact with friends.", "Because he was worried that something had happened to the speaker."],
    answer: 3
  },
  {
    id: 90,
    question: "Why was Mr. West uneasy?",
    options: ["Because he could not find the speaker in the restaurant.", "He was concerned about the printing press.", "He had eaten something in the restaurant.", "He was avoiding his friends."],
    answer: 0
  },
  {
    id: 91,
    question: "Directions: Read the passage carefully.\nThe technological system of tomorrow will be marked by",
    options: ["dehumanization.", "perfection.", "automation.", "unpredictability."],
    answer: 2
  },
  {
    id: 92,
    question: "The future man according to this passage must be",
    options: ["most adaptative and intelligent.", "most capable of dealing with the changing reality.", "more concerned with the present than the future.", "trained and obedient."],
    answer: 1
  },
  {
    id: 93,
    question: "Near-instantaneous communications may be regarded as a symbol of",
    options: ["anatomization.", "mischronization.", "desynchronization.", "synchronization."],
    answer: 3
  },
  {
    id: 94,
    question: "If a person believes that the price of bread is mechanical submission to authority he is",
    options: ["a believer in devotion to duty", "a believer in taking things for granted.", "a believer in doing what he is told right or wrong.", "a believer in the honesty of machines."],
    answer: 2
  },
  {
    id: 95,
    question: "The type of society which the author has mentioned makes a plea for",
    options: ["a mind assimilative of modern scientific Ideas.", "a mind with firm principles of life.", "a critical mind having insight into future.", "a mind well-versed in cultural heritage"],
    answer: 1
  },
  {
    id: 96,
    question: "Directions: Read the passage carefully.\nWhy is it that science cannot express friendship with a formula?",
    options: ["Science and friendship cannot co-exist.", "It is abstract term which cannot be grappled by science.", "Friendship is beyond science's mastery.", "Friendship is unknown to scientists."],
    answer: 2
  },
  {
    id: 97,
    question: "The word -magic refers to",
    options: ["evening dusk.", "the sunrise.", "solar and lunar eclipse.", "setting of the sun with all its beauty."],
    answer: 3
  },
  {
    id: 98,
    question: "Which of the following are beyond science's reach according to the passage?",
    options: ["love and laughter pain and loneliness.", "derivation of a formula.", "complexity of time and tide.", "work of the mind."],
    answer: 0
  },
  {
    id: 99,
    question: "The verb flock refers to",
    options: ["tourists in Britain", "local people.", "large number of foreign tourists visiting", "Indian tourists."],
    answer: 3
  },
  {
    id: 100,
    question: "Why according to the author do tourists prefer to visit hallowed homes of play wrights writers and poets rather than visiting the habitation of eminent scientists?",
    options: ["The houses of playwright and writers are well-decorated and are full of splendour", "Science cannot explain human emotions. Hence people have a soft corner for those who produce a splendid display of emotions in their work.", "Scientists are loathsome.", "Houses of scientists are untidy and not well- pre-served."],
    answer: 0
  },
  {
    id: 101,
    question: "Directions: Read the passage carefully.\nThe main source of animal oil is",
    options: ["fish.", "Whale.", "sea weeds.", "plants."],
    answer: 1
  },
  {
    id: 102,
    question: "Vegetable oil is mainly used for",
    options: ["eating.", "cooking.", "frying.", "lubricating."],
    answer: 1
  },
  {
    id: 103,
    question: "The ___ of fish yields nourishing oil",
    options: ["liver", "stomach", "eyes", "head"],
    answer: 0
  },
  {
    id: 104,
    question: "The thick protective covering of fat on a whale is called a",
    options: ["skin.", "cells.", "blubber.", "fins."],
    answer: 2
  },
  {
    id: 105,
    question: "___ are made from vegetable animal products and the oils of certain flowers.",
    options: ["Perfumes", "Cosmetics", "Cooking medium", "Soaps"],
    answer: 3
  },
  {
    id: 106,
    question: "Directions: Read the passage carefully.\nModern medicine is primarily concerned with",
    options: ["promotion of good health.", "people suffering from imaginary illnesses.", "people suffering from real illnesses.", "increased efficiency in work"],
    answer: 0
  },
  {
    id: 107,
    question: "A healthy man should be concerned with",
    options: ["his work which good health makes possible.", "looking after his health.", "his health which makes work possible.", "talking about health."],
    answer: 0
  },
  {
    id: 108,
    question: "Talking about health all the time makes people",
    options: ["always suffer from imaginary illnesses.", "sometimes suffer from imaginary illnesses.", "rarely suffer from imaginary Illnesses", "often suffer from imaginary illnesses."],
    answer: 3
  },
  {
    id: 109,
    question: "The passage suggests that",
    options: ["health is an end in itself.", "health is a blessing.", "health is only a means to an end.", "we should not talk about health."],
    answer: 0
  },
  {
    id: 110,
    question: "The passage tells us",
    options: ["how medicines should be manufactured.", "what a healthy man should or should not do.", "what the television programmers should be about.", "how best to imagine illnesses"],
    answer: 1
  },
  {
    id: 111,
    question: "Directions: Read the passage carefully.\nUltimately all these are gone with the wind.\" The above sentence shows that the writer.",
    options: ["enjoys the prevailing situation.", "regrets our ignoring the alms of true education.", "is quite satisfactory about the syllabus.", "makes fun of teachers and their students"],
    answer: 3
  },
  {
    id: 112,
    question: "The passage emphasizes the need for.",
    options: ["making dance and music compulsory in schools.", "making examinations an enjoyable experience.", "seeking easy questions in the examinations.", "warning examiners Who harass students in the examinations."],
    answer: 0
  },
  {
    id: 113,
    question: "The writer is dissatisfied with the examiners because they test students.",
    options: ["memory.", "originality.", "aptitude.", "creativity."],
    answer: 2
  },
  {
    id: 114,
    question: "The writer's intention to compare the topic of discussion with that of dance and music is to.",
    options: ["show how students of dance and music enjoy not only learning but also examinations.", "popularize dance and music among all children.", "congratulate teachers who take good care of their students", "prove that dance and music alone can bring peace to us."],
    answer: 0
  },
  {
    id: 115,
    question: "According to the passage the objectives of education should be.",
    options: ["to teach dance music and drama to students in schools and colleges.", "to reduce teacher-pupil ratio.", "not to test bookish rote memory", "to encourage originality and problem-solving ability."],
    answer: 3
  },
  {
    id: 116,
    question: "Fill the blank with an appropriate word.\nMany premier educational institutions come forward to have a ___ with flourishing Industries.",
    options: ["tie-up", "tie-in", "tie-on", "tie-down"],
    answer: 0
  },
  {
    id: 117,
    question: "Fill the blank with an appropriate word.\nA child is the future of a family ___ nation.",
    options: ["as a", "like a", "as well as of a", "just as"],
    answer: 2
  },
  {
    id: 118,
    question: "Fill the blank with an appropriate word.\nOur teacher encouraged ___ setting the poem to music.",
    options: ["he", "he's", "his", "him"],
    answer: 2
  },
  {
    id: 119,
    question: "Fill the blank with an appropriate word.\nThe Sun ___ brightly.",
    options: ["shone", "shining", "shine", "is shine"],
    answer: 0
  },
  {
    id: 120,
    question: "Fill the blank with an appropriate word.\nLeila said the new restaurant was nothing to write about She thought it was ___",
    options: ["just average", "really terrible", "splendid", "excellent"],
    answer: 0
  }
    ]
  },
];

const ALL_TESTS = RAW_ENGLISH_TESTS.map((test, index) => ({
  ...test,
  // Normalize question objects so the UI can rely on consistent keys
  questions: (test.questions || []).map(q => ({
    id: q.id ?? q.qid ?? q.Qid ?? null,
    q: q.q ?? q.question ?? q.text ?? "",
    opts: q.opts ?? q.options ?? q.choices ?? [],
    ans: q.ans ?? q.answer ?? q.correct ?? 0,
  })),
  gradient: GRADIENTS[index % GRADIENTS.length]
}));

// CDS English: 60 minutes for 25 questions
const EXAM_DURATION_SECONDS = 60 * 60;

export default function CDSEnglishMockTest() {
  const navigate = useNavigate();
  const [view, setView] = useState("list"); 
  const [activeTest, setActiveTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION_SECONDS);
  const [attempted, setAttempted] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cds_english_attempted") || "{}"); }
    catch { return {}; }
  });
  const timerRef = useRef(null);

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
    setActiveTest(test);
    setAnswers({});
    setFlagged({});
    setCurrentQ(0);
    setTimeLeft(test.id >= 20 && test.id <= 24 ? 120 * 60 : 60 * 60);
    window.history.pushState({ cdsEnglishView: "test", testId: test.id }, "");
    setView("test");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitTest = useCallback(() => {
    clearInterval(timerRef.current);
    if (!activeTest) return;
    const updated = { ...attempted, [activeTest.id]: answers };
    setAttempted(updated);
    localStorage.setItem("cds_english_attempted", JSON.stringify(updated));
    window.history.pushState({ cdsEnglishView: "result", testId: activeTest.id }, "");
    setView("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTest, attempted, answers]);

  const reviewTest = (test) => {
    setActiveTest(test);
    setAnswers(attempted[test.id] && typeof attempted[test.id] === 'object' ? attempted[test.id] : {});
    window.history.pushState({ cdsEnglishView: "result", testId: test.id }, "");
    setView("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // History state management
  useEffect(() => {
    window.history.replaceState({ cdsEnglishView: "list" }, "");
    const handlePopState = (e) => {
      if (e.state && e.state.cdsEnglishView !== undefined) {
        const newView = e.state.cdsEnglishView;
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
    if (!activeTest) return { correct: 0, wrong: 0, unattempted: 0, score: 0 };
    let correct = 0, wrong = 0;
    activeTest.questions.forEach(q => {
      if (answers[q.id] === undefined) return;
      if (answers[q.id] === q.ans) correct++;
      else wrong++;
    });
    const unattempted = activeTest.questions.length - correct - wrong;
    const score = correct * 0.83 - wrong * 0.27;
    return { correct, wrong, unattempted, score: Math.max(0, score).toFixed(2) };
  };

  // ======================== LIST VIEW ========================
  if (view === "list") {
    return (
      <div className="relative min-h-screen px-4 pt-24 pb-16 font-sans
        bg-slate-50 dark:bg-[#050505] text-slate-900 dark:text-gray-200
        overflow-hidden transition-colors duration-500">

        {/* High-fidelity Technical Background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-50 dark:opacity-20
          bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)]
          dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)]
          bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)]" 
        />
        
        {/* Deep ambient glows */}
        <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-cyan-400/20 dark:bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none transition-colors duration-500" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 dark:bg-pink-600/10 rounded-full blur-[140px] pointer-events-none transition-colors duration-500" />

        {/* Dark mode state is maintained behind the scenes */}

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
            <FaStar className="text-pink-500 dark:text-pink-400 text-sm" />
            <span className="text-slate-800 dark:text-white text-xs font-black tracking-[0.25em] uppercase">
              CDS English
            </span>
            <FaShieldAlt className="text-purple-600 dark:text-purple-500 text-sm" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-tight mb-6
            bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600
            dark:from-purple-300 dark:via-pink-400 dark:to-rose-400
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
            Assess your preparation with 20 full-length mock tests designed precisely on the latest CDS English pattern.
          </motion.p>

          <motion.div 
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
             className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm font-bold tracking-wide uppercase"
          >
            <span className="px-4 py-2 bg-emerald-100 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 text-emerald-700 dark:text-emerald-400 rounded-xl shadow-sm">+0.83 Correct</span>
            <span className="px-4 py-2 bg-rose-100 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800/50 text-rose-700 dark:text-rose-400 rounded-xl shadow-sm">−0.27 Wrong</span>
            <span className="px-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl shadow-sm">60 Minutes</span>
          </motion.div>
        </div>

        {/* Test Grid (Premium Bento Style) */}
        <div className="relative z-10 max-w-[85rem] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {ALL_TESTS.map((test, index) => {
              const done = !!attempted[test.id];
              return (
                <motion.div
                  key={test.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4) }}
                  className="group relative h-full flex"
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
                              className="flex-1 py-3.5 rounded-xl font-black text-[10px] sm:text-xs tracking-widest uppercase flex items-center justify-center transition-all duration-300 bg-slate-100 text-slate-500 dark:bg-zinc-900 dark:text-zinc-400 border-2 border-slate-200 dark:border-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-800"
                            >
                              Review Score
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); startTest(test); }}
                              className={`flex-1 py-3.5 rounded-xl font-black text-[10px] sm:text-xs tracking-widest uppercase flex items-center justify-center transition-all duration-300 bg-gradient-to-r ${test.gradient} text-white shadow-md hover:shadow-xl hover:scale-[1.02] border-2 border-white/20`}
                            >
                              Re-attempt
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={(e) => { e.stopPropagation(); startTest(test); }}
                            className={`w-full py-3.5 rounded-xl font-black text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300 bg-gradient-to-r ${test.gradient} text-white shadow-xl hover:scale-[1.02] border-2 border-white/20`}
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
          bg-[radial-gradient(circle_at_center,rgba(20,20,30,1)_0%,rgba(5,5,5,1)_100%)] transition-opacity duration-500" />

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
                   <FaShieldAlt className="text-lg" />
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
                  <span className="text-slate-500 dark:text-zinc-400"><span className="text-pink-500">{answeredCount}</span> Ans</span>
                  <span className="text-slate-300 dark:text-zinc-700">|</span>
                  <span className="text-slate-500 dark:text-zinc-400"><span className="text-orange-400">{flaggedCount}</span> Flag</span>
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
                          ? "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800" 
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
                              ? "border-pink-500 bg-pink-50 dark:bg-pink-900/20 text-pink-700 dark:text-pink-300 shadow-md"
                              : "border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#0a0a0c] text-slate-700 dark:text-slate-300 hover:border-pink-300 dark:hover:border-pink-700 hover:bg-slate-50 dark:hover:bg-zinc-900"
                            }`}
                        >
                          <div className={`w-8 h-8 rounded-xl mr-4 flex items-center justify-center text-xs font-black transition-colors
                            ${selected 
                                ? "bg-pink-500 text-white shadow-sm" 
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
                    className="px-8 py-3 rounded-xl font-bold text-xs uppercase tracking-widest bg-pink-600 text-white disabled:opacity-30 shadow hover:-translate-y-0.5 transition">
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
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-pink-500 rounded-sm" /> Current</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-emerald-500 rounded-sm" /> Ans</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-orange-400 rounded-sm" /> Flag</span>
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
                     styleClass = "bg-pink-600 text-white shadow-md shadow-pink-500/30 scale-110 z-10";
                  } else if (isFlagged) {
                     styleClass = "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 border border-orange-300 dark:border-orange-700";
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
    const gradeColor = correct >= 20 ? "text-emerald-500" : correct >= 15 ? "text-cyan-500" : correct >= 10 ? "text-orange-500" : "text-rose-500";
    const gradeBg = correct >= 20 ? "bg-emerald-500/10" : correct >= 15 ? "bg-cyan-500/10" : correct >= 10 ? "bg-orange-500/10" : "bg-rose-500/10";

    return (
      <div className="relative min-h-screen px-4 pt-24 pb-16 font-sans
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
                { label: "Net Score", value: score, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800" },
                { label: "Correct", value: correct, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800" },
                { label: "Wrong", value: wrong, color: "text-rose-600 dark:text-rose-400", bg: "bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-800" },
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
                if (!isCorrect && !isSkipped) borderStyle = "border-rose-500 bg-rose-50 dark:bg-rose-900/10";

                return (
                  <div key={q.id} className={`p-6 rounded-2xl border-l-4 ${borderStyle} transition-colors`}>
                    <p className="font-bold text-slate-900 dark:text-slate-100 text-base mb-4 leading-relaxed tracking-tight">
                      <span className="text-slate-400 dark:text-zinc-500 mr-2">{String(idx + 1).padStart(2,'0')}.</span>
                      {q.q}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm">
                      <div className={`px-4 py-2 rounded-xl font-bold
                        ${isSkipped ? "bg-slate-200 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                          : isCorrect ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                            : "bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400"}`}>
                        {isSkipped ? "Skipped" : `Your Answer: ${q.opts[userAns]}`}
                      </div>
                      
                      {!isCorrect && (
                        <div className="px-4 py-2 rounded-xl font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400">
                          Correct: {q.opts[q.ans]}
                        </div>
                      )}

                      <div className={`ml-auto px-4 py-2 rounded-xl font-black font-mono
                         ${isSkipped ? "text-slate-500 dark:text-zinc-500" : isCorrect ? "text-emerald-500" : "text-rose-500"}`}>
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