import { title } from "framer-motion/client";
import { useState, useEffect } from "react";

// ── DATA ────────────────────────────────────────────────────────────────────

const SUBJECTS = ["Mathematics", "Science", "Social Science"];

const CHAPTERS = {
  Mathematics: [
    "Real Numbers", "Polynomials", "Pair of Linear Equations in Two Variables",
    "Quadratic Equations", "Arithmetic Progressions", "Triangles",
    "Coordinate Geometry", "Introduction to Trigonometry",
    "Some Applications of Trigonometry", "Circles",
    "Areas Related to Circles", "Surface Areas and Volumes",
    "Statistics", "Probability","Complete Mathematics","Case Study Practice -1",
    "Case Study Practice -2","Case Study Practice -3",
  ],
  Science: [
    "Chemical Reactions and Equations", "Acids, Bases and Salts",
    "Metals and Non-metals", "Carbon and its Compounds",
    "Life Processes", "Control and Coordination",
    "How do Organisms Reproduce?", "Heredity",
    "Light – Reflection and Refraction", "Human Eye and Colourful World",
    "Electricity", "Magnetic Effects of Electric Current",
    "Complete Science -1","Complete Science -2","Biology Important Questions",
    "Physics Important Questions","Chemistry Important Questions","All Reactions in Chemistry",
    "Physics Numerical Problems -1","Physics Numerical Problems -2","Case Study Practice","Biology Case Studies","Physics Case Studies","Chemistry Case Studies",
  ],
  "Social Science": [
    "The Rise of Nationalism in Europe", "Nationalism in India",
    "The Making of a Global World",
    "Print Culture and the Modern World", "Resources and Development",
    "Forest and Wildlife Resources", "Water Resources",
    "Agriculture", "Minerals and Energy Resources",
    "Manufacturing Industries",
    "Power Sharing", "Federalism",
    "Gender, Religion and Caste", "Political Parties",
    "Outcomes of Democracy", "Development",
    "Sectors of the Indian Economy", "Money and Credit",
    "Globalisation and the Indian Economy","Complete MAP Work ","Complete Geography Lecture ",
    "Complete Civics Lecture ","Complete History Lecture ","Complete Economics Lecture ","Question Discussion","Case Study Practice",
  ],
};

const PYQ_YEARS = [2016,2017,2018,2019,2020,2021,2022,2023,2024,2025];

// ── DEVELOPER-EDITABLE LINKS ────────────────────────────────────────────────
// Replace null with actual URLs/PDF paths

const NOTE_PDFS = {
  Mathematics: {
    "Real Numbers": "https://drive.google.com/file/d/1d226CtvRheuN2jNAsXhPFShrTqMeRrko/view?usp=drive_link",
    "Polynomials": "https://drive.google.com/file/d/1JuFgPGcLiktmFa7zHXuXmcX6tCFn8k7B/view?usp=drive_link",
    "Pair of Linear Equations in Two Variables": "https://drive.google.com/file/d/11Qzcyju5H6lg_Z1Y6EITga5z3YFRIIx1/view?usp=drive_link",
    "Quadratic Equations": "https://drive.google.com/file/d/1m2pdohkVR-6u7fa-xd83Q_8KNxeLRjWq/view?usp=drive_link",
    "Arithmetic Progressions": "https://drive.google.com/file/d/1q30cSp3PhAfF07rM_OINaPN6hhBUJWjH/view?usp=drive_link",
    "Triangles": "https://drive.google.com/file/d/1RwNvYw7vBEe90Sts4VMFrNaswQMPo4TE/view?usp=drive_link",
    "Coordinate Geometry": "https://drive.google.com/file/d/1YL9Cr1yygwXgJXvShxMyUPCgLJZlgJRG/view?usp=drive_link",
    "Introduction to Trigonometry": "https://drive.google.com/file/d/1DNfjCDdzhm4clpdmWdB5FsCl5Ha3L9Dt/view?usp=drive_link",
    "Some Applications of Trigonometry": "https://drive.google.com/file/d/1TbHgZd_PvBBfW-YtYOBji5CGch9WmonS/view?usp=drive_link",
    "Circles": "https://drive.google.com/file/d/110eFkkBJjAt6IR88fXqeCVaKg_4G341a/view?usp=drive_link",
    "Areas Related to Circles": "https://drive.google.com/file/d/1ju0nMNclthay10_cFWp6WHt0Wnbm-PYY/view?usp=drive_link",
    "Surface Areas and Volumes": "https://drive.google.com/file/d/1sngmr0SqAdCXtyio4xSPlUxOYnGWI6I-/view?usp=drive_link",
    "Statistics": "https://drive.google.com/file/d/1FeOzreNBGSJk97ttsoWB6CrgqLs_6r8Y/view?usp=drive_link",
    "Probability": "https://drive.google.com/file/d/1dlLBUNXcBu1aUKXBzRnrRBWu9J5pwCQV/view?usp=drive_link",
  },
  Science: {
    "Chemical Reactions and Equations": "https://drive.google.com/file/d/1ecKbatyTDEccRL_RBVV8o5wz2h8G_3Uj/view?usp=drive_link",
    "Acids, Bases and Salts": "https://drive.google.com/file/d/1GKb0nq5EfoB26cv38O1NPLJUKG8Xv83c/view?usp=drive_link",
    "Metals and Non-metals": "https://drive.google.com/file/d/1a151WJJ9_z-qCxosvZzZQSFsAy2umLjZ/view?usp=drive_link",
    "Carbon and its Compounds": "https://drive.google.com/file/d/1AIeyURyivLbGFCV0RuXdWo56ZxbGHGcJ/view?usp=drive_link",
    "Life Processes": "https://drive.google.com/file/d/1fdiZczXr4DUOsPpHIWCUzMCvbpSBHtl3/view?usp=drive_link",
    "Control and Coordination": "https://drive.google.com/file/d/1krMQSfaLVTOmav7jNZfUl4NbgduVQmV8/view?usp=drive_link",
    "How do Organisms Reproduce?": "https://drive.google.com/file/d/1qNQvAn7df8yyF7FSoQRyNBhCCn44mm_f/view?usp=drive_link",
    "Heredity": "https://drive.google.com/file/d/1k9uSqAGxIxLBkBy8n4Th-SpHtZNbq0IV/view?usp=drive_link",
    "Light – Reflection and Refraction": "https://drive.google.com/file/d/14o5_C4Lv0-019B1w0Dn-YabutUorifrj/view?usp=drive_link",
    "Human Eye and Colourful World": "https://drive.google.com/file/d/1gNG010MAdsbOJH1RoTW7xRA2GGufpZ8M/view?usp=drive_link",
    "Electricity": "https://drive.google.com/file/d/1xOVbda08zYTKC7CTC9VoO6akr-rvD_yT/view?usp=drive_link",
    "Magnetic Effects of Electric Current": "https://drive.google.com/file/d/1vl9A6cRuwBOzlOZu4GA8TCS7UxEwcgYy/view?usp=drive_link",
  },
  "Social Science": {
    "The Rise of Nationalism in Europe": "https://drive.google.com/file/d/1mADhRNMpeSJ2bWRW_Y3WZTg6cN4b1Jav/view?usp=drive_link",
    "Nationalism in India": "https://drive.google.com/file/d/14Bmisxes4VvKmJLZJCeyQ-6vH97NR9gB/view?usp=drive_link",
    "The Making of a Global World": "https://drive.google.com/file/d/1-TItBTsclpXLHkxkYNqf8SNkwjSZsD6Z/view?usp=drive_link",
    "Print Culture and the Modern World": "https://drive.google.com/file/d/1jpP2ghe7VzCD1Ok5Rd5APDpIIWy2o3be/view?usp=drive_link",
    "Resources and Development": "https://drive.google.com/file/d/1AN-2Ls1GfqiMhpH_3mZ6-4EgAklg4JXU/view?usp=drive_link",
    "Forest and Wildlife Resources": "https://drive.google.com/file/d/1dOzj7yrnoxBbKdRE9jEuewSfylfI25rj/view?usp=drive_link",
    "Water Resources": "https://drive.google.com/file/d/1r1jHs3rt--VFDsqylLpdrjiVOhEcKRUg/view?usp=drive_link",
    "Agriculture": "https://drive.google.com/file/d/1F5FQaAUSa8FnAMPW9JBSav5ZGXzu7w9E/view?usp=drive_link",
    "Minerals and Energy Resources": "https://drive.google.com/file/d/1E1DSjA-aOAcBcXkHEKp2DPRem3TbQTBL/view?usp=drive_link",
    "Manufacturing Industries": "https://drive.google.com/file/d/1h57gX-HnheH3wDEhr63tX7VJXIvmphTy/view?usp=drive_link",
    "Power Sharing": "https://drive.google.com/file/d/1W4YAEar_Aeedok4dohQ2GCXp-5QSdf9c/view?usp=drive_link",
    "Federalism": "https://drive.google.com/file/d/1lq-l1CBcIkN6g04Yb1U2n8p55aKx1hIh/view?usp=drive_link",
    "Gender, Religion and Caste": "https://drive.google.com/file/d/1Ut5SVQ4DpUPfzHLrIDeCSFB1Y67y3zPF/view?usp=drive_link",
    "Political Parties": "https://drive.google.com/file/d/1X5v5X5X5X5X5X5X5X5X5X5X5X5X5X5X/view?usp=drive_linkhttps://drive.google.com/file/d/1RnvNRRYzlV2YkCMTAphHiYK9GNVsxluG/view?usp=drive_link",
    "Outcomes of Democracy": "https://drive.google.com/file/d/1LjxGRxhRXAzd68inFMJig_kIH3eeXoNL/view?usp=drive_link",
    "Development": "https://drive.google.com/file/d/1Q9Csx2qx-cruE4mP7zi9D5LphuyTeLTy/view?usp=drive_link",
    "Sectors of the Indian Economy": "https://drive.google.com/file/d/1iUypg8i0hn9Q6_fvZLeOomp_ReaPyg7y/view?usp=drive_link",
    "Money and Credit": "https://drive.google.com/file/d/1gaZV-mxRwuNhb5cWTDI6ZQwMmnycz9Oa/view?usp=drive_link",
    "Globalisation and the Indian Economy": "https://drive.google.com/file/d/15jFaVuqG9L7ZSA_83N6ndGUpK566ZUPt/view?usp=drive_link",
  },
};

const VIDEO_LINKS = {
  Mathematics: {
    "Real Numbers": "https://youtu.be/MX1iSpb4tRE?si=qlj0AbXjt8mnevQF",
    "Polynomials": "https://youtu.be/kiegUjhq8Ao?si=cC_3s2YhgEHA_BW_",
    "Pair of Linear Equations in Two Variables": "https://youtu.be/uz1yjvlu-RU?si=HJHY1YhMYTPc4wyu",
    "Quadratic Equations": "https://youtu.be/hayFtYnAB-Q?si=Kc_BYtt9Y3dAFny7",
    "Arithmetic Progressions": "https://youtu.be/vsGPaLIAW10?si=MSS2ZhSain2Irczr",
    "Triangles": "https://youtu.be/nxo1ItY3oTo?si=qmQyZ7gx15EPxlSa",
    "Coordinate Geometry": "https://youtu.be/TXDyGK_GdNM?si=bRba8sjc9rqOuk7B",
    "Introduction to Trigonometry": "https://youtu.be/wdaBwIv7Jso?si=U1T5XXNyiCrNTWob",
    "Some Applications of Trigonometry": "https://youtu.be/otABxL0TP6U?si=FyqVcUMxSh-I_CcE",
    "Circles": "https://youtu.be/dazX40Ct7J0?si=eOSzf2X_2eEQVFdv",
    "Areas Related to Circles": "https://youtu.be/usf6lf_3DnU?si=bv_R5JwrEoGo7wlt",
    "Surface Areas and Volumes": "https://youtu.be/9-__HOYREi8?si=m9LHMPDq4Z_7q29t",
    "Statistics": "https://youtu.be/BPRM1J8QCb8?si=rMH2PyQaDz_L9xkr",
    "Probability": "https://youtu.be/u1A7OvCJgIM?si=Sp0LovgQAZOTeIzE",
    "Complete Mathematics": "https://youtu.be/9n2sXoQh8j0?si=7l3qj5a9mN8u2b6e",
    "Case Study Practice -1": "https://youtu.be/jmoD2jJGRvY?si=0Uae0Ex2mgWiXeWK",
    "Case Study Practice -2": "https://youtu.be/olwJyCMjn0c?si=GuwkLpfeDj_Yf4NV",
    "Case Study Practice -3": "https://youtube.com/playlist?list=PLVLoWQFkZbhW-eyk1xKl1BWq235Uh1pua&si=kO6POW3Qp5F-58N_",
  },
  Science: {
    "Chemical Reactions and Equations": "https://www.youtube.com/live/AFtaBg9A3BU?si=oZrrh1soq9FjSeQb",
    "Acids, Bases and Salts": "https://youtu.be/yht-XYeCMnY?si=h5QPbzHP71-9LC41",
    "Metals and Non-metals": "https://www.youtube.com/live/_4vQ878cV4g?si=Ui5aEi4bqGL-wuiI",
    "Carbon and its Compounds": "https://www.youtube.com/live/AFtaBg9A3BU?si=o2jrKD0vONY1BZGZ",
    "Life Processes": "https://www.youtube.com/live/gvGFHb5_S3M?si=bpoQFY_4KaobLwaB",
    "Control and Coordination": "https://www.youtube.com/live/MBHAlq3XnFE?si=5f-rk4Puf7Ag4Z-Z",
    "How do Organisms Reproduce?": "https://www.youtube.com/live/NgRziHacZLc?si=0WmJJ3dqAK8iGbMD",
    "Heredity": "https://www.youtube.com/live/mdkTQfzs0v0?si=fcm-G1SY_U01ac8y",
    "Light – Reflection and Refraction": "https://youtu.be/q00yFn5WOaI?si=Xy_sUyNkG9ZH2hc3",
    "Human Eye and Colourful World": "https://youtu.be/C2QvDb-3m1k?si=7LXgf9HbUO02xoHT",
    "Electricity": "https://youtu.be/3jAz3HyCdTM?si=92vxWFfU3GUZbE0J",
    "Magnetic Effects of Electric Current": "https://youtu.be/z7ogObcNhSw?si=veVucaKKE-Tbd9PF",
    "Complete Science -1": "https://www.youtube.com/live/HPphkPll7Wg?si=AmvQFI6yOXJ5riYM",
    "Complete Science -2": "https://www.youtube.com/live/ejwqK34ztg0?si=o_isMAy9gZzlFMNH",
    "Biology Important Questions": "https://www.youtube.com/live/wZtE5ET_BYc?si=UiPGIKX-TYqjIUPQ",
    "Physics Important Questions": "https://www.youtube.com/live/YMdRfA_UKQU?si=uFPiAwiaioLqwV81",
    "Chemistry Important Questions": "https://youtu.be/LhVMa6fGvx0?si=EbWnVPruW7xKg46w",
    "All Reactions in Chemistry": "https://youtu.be/7uAaRsEB8gQ?si=lcf4DKUZSFvb6YRF",
    "Physics Numerical Problems -1": "https://www.youtube.com/live/bK_bCea98j0?si=hH1TcHI_mlTAEGr3",
    "Physics Numerical Problems -2": "https://youtu.be/i4XSpa_mzWk?si=ORClO1bynEi_t31g",
    "Case Study Practice": "https://youtube.com/playlist?list=PLp4SeraS9xXjJRZ4SJWQhR_MfHdS3LJ8U&si=mbBpGMhIFUTMkGaR",
    "Biology Case Studies": "https://youtu.be/531nQdoJMbo?si=GZNeRHGi1-UudxbB",
    "Physics Case Studies": "https://www.youtube.com/live/Bw1aIbBurBA?si=8j4rg3NmYs8DYsXE",
    "Chemistry Case Studies": "https://youtube.com/playlist?list=PLFOZ-AyrgopCQwyeRe7SNH2RHtOJOB-KE&si=AVXRVGKSt8hZBrol",
  },
  "Social Science": {
    "The Rise of Nationalism in Europe": "https://www.youtube.com/live/JXeryAV8JNE?si=M_0ci8P8kWK4eaoy",
    "Nationalism in India": "https://www.youtube.com/live/exByrWPeYvk?si=GsQ468yCDpkvi7Jb",
    "The Making of a Global World": "https://youtu.be/QXHtptFKVm8?si=qAQaOwCzjCKYyPxS",
    "Print Culture and the Modern World": "https://youtu.be/UWBwLodPMwg?si=xpCJI8-EXN0Jf_N-",
    "Resources and Development": "https://www.youtube.com/live/sUHHh9bcM74?si=suomoxajnYY0Xk5K",
    "Forest and Wildlife Resources": "https://www.youtube.com/live/GqLBGoMkEVA?si=wJ2yI0kUU9ek_Ssg",
    "Water Resources": "https://www.youtube.com/live/xOyDX8nAc_o?si=GFFNilMNYdBwia0h",
    "Agriculture": "https://youtu.be/q0R-WDKp8N8?si=wF8VK08GruYHnuBA",
    "Minerals and Energy Resources": "https://youtu.be/zaiju4KFOPg?si=5pBvzyuTzH0xLASR",
    "Manufacturing Industries": "https://youtu.be/NTcr_rYHiSE?si=XIEGOzvSSeJU75zS",
    "Power Sharing": "https://www.youtube.com/live/FngG6lgrNrk?si=myegBmCnWvRbn4ez",
    "Federalism": "https://www.youtube.com/live/K5lK3zq5cAc?si=Znokx-JAXruhV5i0",
    "Gender, Religion and Caste": "https://www.youtube.com/live/VGC5hMiR8j8?si=pPatarxne0HyqrRN",
    "Political Parties": "https://youtu.be/rCNNEZFLwtM?si=5Gz3cIv2jrSzHfxf",
    "Outcomes of Democracy": "https://youtu.be/JVBWKBYsvH4?si=TrCAGPd92Nygxxjj",
    "Development": "https://www.youtube.com/live/mRf-YyeB56U?si=X8NDeP1KMzYIYjC9",
    "Sectors of the Indian Economy": "https://www.youtube.com/live/y7QdyRP-jwQ?si=Wrot7ZiEzNP03t3N",
    "Money and Credit": "https://youtu.be/V6LPuBEXCfE?si=a8ZJ5yEYaKp0TUfZ",
    "Globalisation and the Indian Economy": "https://youtu.be/8kiUJ65f8iQ?si=kbY0EFPDuDiPyFNU",
    "Complete MAP Work ": "https://youtu.be/fIjCWgurUjs?si=UyR-6GrVUKxHqDCj", 
    "Complete Geography Lecture ": "https://www.youtube.com/live/urjvnst0i5Q?si=WRBwQqPKYiBcQNJb",
    "Complete Civics Lecture ": "https://www.youtube.com/live/LIOn6n4_3Pk?si=a6M_Z7DFkFi8VBTB",
    "Complete History Lecture ": "https://www.youtube.com/live/3ICHskf_RmU?si=7rj0_NrfMA6Woern",
    "Complete Economics Lecture ": "https://www.youtube.com/live/2ZfXqz7F7nk?si=EIEhalzhUbVCh5n4",
    "Question Discussion": "https://www.youtube.com/live/ucu3RXA7JQw?si=zE0d3BesT2z7LTJS",
    "Case Study Practice": "https://www.youtube.com/live/G12wYU3kg08?si=2o2OEt2f3HvHkUrY",
  },
};

const PYQ_PDFS = {
  Mathematics: {
    2016: "https://drive.google.com/file/d/1iTi5wLLHexH88X5m0KaS3u5-HQDXYV_S/view?usp=drive_link",
    2017: "https://drive.google.com/file/d/1LrlrZFSMyEHrzh1mnHgaVKHShsD8A2u9/view?usp=drive_link",
    2018: "https://drive.google.com/file/d/1KBvxP4sVPCUTdxwUGOfzg8x_2pk3o2j5/view?usp=drive_link",
    2019: "https://drive.google.com/file/d/1ClFge7-rTC9sxRNcfmCfcwPECmG1KFiv/view?usp=drive_link",
    2020: "https://drive.google.com/file/d/1qqdggCFY8-eFM7zLs8kXdrsuFA7jsvCy/view?usp=drive_link",
    2021: "https://drive.google.com/file/d/1KZts2fdOXaaz0jhVXIj4JZ5hGcquwaTB/view?usp=drive_link",
    2022: "https://drive.google.com/file/d/1p_AvxiBy88vIFbmdHJdr0Qna9NOb6jNQ/view?usp=drive_link",
    2023: "https://drive.google.com/file/d/1hpr2iwzFeGEz5kGhfvCq3u5jcmGgrhld/view?usp=drive_link",
    2024: "https://drive.google.com/file/d/1oF7RXiiWx4EjsrD4wiBq2MkyW4Hbl0an/view?usp=drive_link",
    2025: "https://drive.google.com/file/d/1nUzR107k-ozQmGq_QV_xqyMGTsI_kSV9/view?usp=drive_link",
  },
  Science: {
    2016: "https://drive.google.com/file/d/1St95P1VBbcz-m6EPhFi2d4gjZ0jDEOz_/view?usp=drive_link",
    2017: "https://drive.google.com/file/d/1WZpgG_jnQygbs2IvZ1pHKxivcL_uWqEN/view?usp=drive_link",
    2018: "https://drive.google.com/file/d/1MIVPuXqmWk23sQ5QMpTKXubB9yXCK2bY/view?usp=drive_link",
    2019: "https://drive.google.com/file/d/1nfs2D_oty_GoUGOd9PyM4IngiEpqEEzI/view?usp=drive_link",
    2020: "https://drive.google.com/file/d/1fk_tIuXOd-xFwczhyOv31YEtU8UAKmxf/view?usp=drive_link",
    2021: "https://drive.google.com/file/d/1PcBzi8Was6tnVr-SgwIte4nKl6fSgt_r/view?usp=drive_link",
    2022: "https://drive.google.com/file/d/1fwXeX8mz99qjib6jpYBLxoE_2ku0Si5d/view?usp=drive_link",
    2023: "https://drive.google.com/file/d/1GrjZOm2aGHL9wFpeOeCuV-dzyw-nCe6G/view?usp=drive_link",
    2024: "https://drive.google.com/file/d/1UHpwlg-DnaXd9wBXRewfso8BzV6Q7J9L/view?usp=drive_link",
    2025: "https://drive.google.com/file/d/1Wj5NDybkKrKYWdjVLMzaVVcjf_tRuFC7/view?usp=drive_link",
  },
  "Social Science": {
    2016: "https://drive.google.com/file/d/1xSiv3dqHo_yNlBfyM0Qoig7cOGOxsPKQ/view?usp=drive_link",
    2017: "https://drive.google.com/file/d/1jAJKEpNNVo9yfTbvUrts9RoOTF_Ir6WJ/view?usp=drive_link",
    2018: "https://drive.google.com/file/d/1UhVUz5XLpZijGmv0tkMro8HPvQ7yx0mA/view?usp=drive_link",
    2019: "https://drive.google.com/file/d/1BB0_w8C_4lsd9MH54F9rHPLnuPi6f4PI/view?usp=drive_link",
    2020: "https://drive.google.com/file/d/1OFdZMd2FDCUQ_hWUxn0kxW9xEyuAuDys/view?usp=drive_link",
    2021: "https://drive.google.com/file/d/1cTjH2o-uSaDBj1lKVHR0OlF8nHxbbAqN/view?usp=drive_link",
    2022: "https://drive.google.com/file/d/1Fr6HC6AyEMP6B5qKLQISCVIaawrq77Ay/view?usp=drive_link",
    2023: "https://drive.google.com/file/d/15tGq51CeZ7ztlmwOAfZh0EfutgbOyLM6/view?usp=drive_link",
    2024: "https://drive.google.com/file/d/1IaDIj-0-Ui2H1dS8ZItvmD2Iopxnu4CC/view?usp=drive_link",
    2025: "https://drive.google.com/file/d/1nd9iuphJQghhjvQYW1xXA-WBBZ4BT-uJ/view?usp=drive_link",
  },
};

const BOOK_REFS = [
  { title:"NCERT Mathematics",              subject:"Mathematics", cover:"📐", pdf:"https://ncert.nic.in/textbook/pdf/jemh1ps.pdf" },
  { title:"RD Sharma",subject:"Mathematics",cover:"📚", pdf:"https://drive.google.com/file/d/1y6CUPe7PWCwpPwCJKxUlrGQW07dpq6Ry/view?usp=drive_link" },
  { title:"NCERT Exampler Mathematics",     subject:"Mathematics",     cover:"🔬", pdf:"https://drive.google.com/file/d/1KcdkQd2t3Dfz7bIevftcXikrANtLAdXc/view?usp=drive_link" },
  { title: "PW Mathematics by Ritik Sir",   subject:"Mathematics", cover:"📏", pdf:"https://drive.google.com/file/d/1qrWrJ81wgstSY5Qq0Fbiu4NMgD_0G6Ci/view?usp=drive_link" },
  { title:"PW Mathematics Question Bank (STANDARD)", subject:"Mathematics",cover:"📊",pdf:"https://drive.google.com/file/d/14MUwDHqRdwJbEDbMqRyALcohj_BK4XEQ/view?usp=drive_link" },
  { title:"Self Study Evergreen Science",   subject:"Science",cover:"🌍",pdf:"https://drive.google.com/file/d/1nUs7MDkbKEdazLgit3ofNbN6p8NR-iGz/view?usp=drive_link" },
  { title:"Science Question Bank",              subject:"Science", cover:"🔬", pdf:"https://drive.google.com/file/d/1F2yYC7Agm0DmVH0QD6aA18Afcf9Ltita/view?usp=drive_link" },
  { title:"Self Study Evergreen SST ",      subject:"Social Science",cover:"🏺",pdf: "https://online.fliphtml5.com/vawgb/iser/" },
];

// ── STYLES (theme-aware via CSS custom properties) ──────────────────────────

const getGlobalCSS = (isDark) => `
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;800&family=Nunito:wght@400;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --coral:   #ff6b6b;
  --mint:    #4ecdc4;
  --violet:  #a29bfe;
  --amber:   #ffd93d;
  --sky:     #74b9ff;
  --lime:    #55efc4;
  --pink:    #fd79a8;
  --bg:      ${isDark ? "#0b0e1a" : "#f0f4ff"};
  --card:    ${isDark ? "rgba(22,27,45,0.85)" : "rgba(255,255,255,0.78)"};
  --radius:  20px;
  --shadow:  ${isDark ? "0 8px 32px rgba(0,0,0,0.35)" : "0 8px 32px rgba(100,60,200,0.13)"};
  --text-primary:   ${isDark ? "#e8e6f0" : "#2d3436"};
  --text-secondary: ${isDark ? "#9b97b0" : "#636e72"};
  --text-accent:    ${isDark ? "#a29bfe" : "#6c63ff"};
  --border-color:   ${isDark ? "rgba(255,255,255,0.08)" : "#e0e0e0"};
  --badge-bg:       ${isDark ? "rgba(255,255,255,0.06)" : "#f0f0f0"};
  --badge-color:    ${isDark ? "#8a85a0" : "#888"};
  --chapter-bg:     ${isDark ? "rgba(22,27,45,0.7)" : "rgba(255,255,255,0.85)"};
  --year-bg:        ${isDark ? "rgba(22,27,45,0.75)" : "rgba(255,255,255,0.9)"};
  --book-bg:        ${isDark ? "rgba(22,27,45,0.8)" : "rgba(255,255,255,0.88)"};
  --pyq-bg:         ${isDark ? "rgba(22,27,45,0.8)" : "rgba(255,255,255,0.88)"};
}

body { font-family:'Nunito',sans-serif; background:var(--bg); min-height:100vh; }

/* ── mesh background ── */
.c10-mesh-bg {
  position:fixed; inset:0; z-index:0; overflow:hidden;
  background: ${isDark
    ? "linear-gradient(135deg,#0b0e1a 0%,#141833 40%,#1a1040 70%,#0b0e1a 100%)"
    : "linear-gradient(135deg,#e0ecff 0%,#fce4ff 40%,#fff3e0 70%,#e0fff4 100%)"};
  transition:background .4s ease;
}
.c10-mesh-bg::before {
  content:''; position:absolute; inset:0;
  background: ${isDark
    ? `radial-gradient(ellipse 60% 50% at 20% 20%,rgba(108,99,255,.18) 0%,transparent 70%),
       radial-gradient(ellipse 50% 60% at 80% 70%,rgba(78,205,196,.12) 0%,transparent 70%),
       radial-gradient(ellipse 40% 40% at 50% 50%,rgba(253,121,168,.08) 0%,transparent 70%)`
    : `radial-gradient(ellipse 60% 50% at 20% 20%,rgba(162,155,254,.35) 0%,transparent 70%),
       radial-gradient(ellipse 50% 60% at 80% 70%,rgba(78,205,196,.30) 0%,transparent 70%),
       radial-gradient(ellipse 40% 40% at 50% 50%,rgba(253,121,168,.20) 0%,transparent 70%)`};
  animation: c10meshShift 10s ease-in-out infinite alternate;
}
@keyframes c10meshShift {
  from { transform:scale(1) rotate(0deg); }
  to   { transform:scale(1.08) rotate(3deg); }
}

/* ── animated heading ── */
.c10-hero-title span {
  display:inline-block;
  animation: c10letterPop .5s cubic-bezier(.34,1.56,.64,1) both;
}
@keyframes c10letterPop {
  from { opacity:0; transform:translateY(40px) scale(.7); }
  to   { opacity:1; transform:translateY(0) scale(1); }
}
.c10-hero-title .c10-glow-text {
  font-family:'Baloo 2',cursive; font-weight:800;
  font-size:clamp(1.9rem, 7.5vw, 5.5rem);
  line-height: 1.0;
  word-break: break-word;
  overflow-wrap: break-word;
  max-width: 100%;
  color:${isDark ? "#ffffff" : "#1a1a1a"};
  filter:drop-shadow(0 0 18px ${isDark ? "rgba(255,255,255,.15)" : "rgba(0,0,0,.1)"});
}
@keyframes c10gradShift {
  0%  { background-position:0% 50%;   }
  50% { background-position:100% 50%; }
  100%{ background-position:0% 50%;   }
}

/* ── heading subtitle ── */
.c10-hub-subtitle {
  font-family:'Baloo 2',cursive;
  font-size:clamp(1.2rem,3vw,1.7rem);
  font-weight:700;
  letter-spacing:3px;
  margin-top:8px;
  background:${isDark
    ? "linear-gradient(90deg,#a29bfe,#74b9ff,#55efc4)"
    : "linear-gradient(90deg,#6c63ff,#a29bfe,#4ecdc4)"};
  background-size:200% 200%;
  -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  background-clip:text;
  animation:c10gradShift 5s ease infinite;
  filter:drop-shadow(0 0 10px ${isDark ? "rgba(162,155,254,.4)" : "rgba(108,99,255,.3)"});
}

/* ── main card grid ── */
.c10-card-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:28px; }

.c10-feature-card {
  background:var(--card);
  backdrop-filter:blur(18px);
  border-radius:var(--radius);
  padding:40px 30px 34px;
  cursor:pointer;
  border:2px solid ${isDark ? "rgba(255,255,255,0.06)" : "transparent"};
  position:relative; overflow:hidden;
  transition:transform .25s,box-shadow .25s,border-color .25s;
  box-shadow: var(--shadow);
}
.c10-feature-card::before {
  content:''; position:absolute; inset:-2px; border-radius:calc(var(--radius)+2px);
  background:var(--glow-grad);
  z-index:-1; opacity:0;
  transition:opacity .3s;
  filter:blur(6px);
}
.c10-feature-card:hover { transform:translateY(-8px) scale(1.025); }
.c10-feature-card:hover::before { opacity:1; }
.c10-feature-card:hover { box-shadow:0 18px 48px ${isDark ? "rgba(108,99,255,.35)" : "rgba(108,99,255,.22)"}, var(--glow-shadow); }

.c10-card-icon { font-size:3.4rem; margin-bottom:16px; display:block; }
.c10-card-title {
  font-family:'Baloo 2',cursive; font-weight:700;
  font-size:1.5rem; color:var(--text-primary);
  margin-bottom:8px;
}
.c10-card-desc { font-size:1rem; color:var(--text-secondary); line-height:1.6; }

/* ── back button ── */
.c10-back-btn {
  display:inline-flex; align-items:center; gap:8px;
  background:${isDark ? "rgba(22,27,45,0.8)" : "white"};
  border:2px solid var(--border-color); border-radius:50px;
  padding:10px 22px; cursor:pointer; font-family:'Nunito',sans-serif;
  font-size:1rem; font-weight:700; color:var(--text-accent);
  transition:all .2s; margin-bottom:28px;
  box-shadow:${isDark ? "0 2px 10px rgba(0,0,0,.25)" : "0 2px 10px rgba(0,0,0,.08)"};
}
.c10-back-btn:hover {
  background:#6c63ff; color:white; border-color:#6c63ff; transform:translateX(-3px);
}

/* ── subject tabs ── */
.c10-subject-tabs { display:flex; flex-wrap:wrap; gap:10px; margin-bottom:24px; }
.c10-sub-tab {
  padding:10px 22px; border-radius:50px; border:2px solid;
  cursor:pointer; font-family:'Nunito',sans-serif; font-weight:700;
  font-size:.95rem; transition:all .2s;
  background:${isDark ? "rgba(22,27,45,0.6)" : "transparent"};
}
.c10-sub-tab.active { color:white; }

/* ── chapter list ── */
.c10-chapter-list { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:16px; }
.c10-chapter-item {
  background:var(--chapter-bg);
  backdrop-filter:blur(10px);
  border-radius:14px; padding:18px 22px;
  cursor:pointer; border:2px solid ${isDark ? "rgba(255,255,255,0.05)" : "transparent"};
  display:flex; align-items:center; gap:12px;
  transition:all .2s;
  box-shadow:${isDark ? "0 3px 12px rgba(0,0,0,.25)" : "0 3px 12px rgba(0,0,0,.07)"};
}
.c10-chapter-item:hover {
  transform:translateX(4px);
  border-color:var(--accent);
  box-shadow:${isDark ? "0 6px 20px rgba(108,99,255,.25)" : "0 6px 20px rgba(108,99,255,.15)"};
}
.c10-chapter-num {
  width:36px; height:36px; border-radius:50%; display:flex;
  align-items:center; justify-content:center;
  font-weight:800; font-size:.9rem; color:white; flex-shrink:0;
}
.c10-chapter-name { font-weight:600; font-size:1rem; color:var(--text-primary); }
.c10-chapter-badge {
  margin-left:auto; font-size:.78rem; padding:4px 12px;
  border-radius:50px; background:var(--badge-bg); color:var(--badge-color); white-space:nowrap;
}
.c10-no-pdf { color:${isDark ? "#5a5577" : "#b2bec3"}; font-style:italic; font-size:.82rem; }

/* ── year grid ── */
.c10-year-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(140px,1fr)); gap:16px; }
.c10-year-card {
  background:var(--year-bg); border-radius:14px; padding:22px 14px;
  cursor:pointer; text-align:center; border:2px solid ${isDark ? "rgba(255,255,255,0.05)" : "transparent"};
  transition:all .22s; box-shadow:${isDark ? "0 3px 12px rgba(0,0,0,.25)" : "0 3px 12px rgba(0,0,0,.07)"};
}
.c10-year-card:hover { transform:translateY(-4px); border-color:var(--accent); box-shadow:${isDark ? "0 10px 28px rgba(108,99,255,.3)" : "0 10px 28px rgba(108,99,255,.18)"}; }
.c10-year-num { font-family:'Baloo 2',cursive; font-weight:800; font-size:1.6rem; }
.c10-year-label { font-size:.82rem; color:var(--badge-color); margin-top:4px; }

/* ── book grid ── */
.c10-book-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:20px; }
.c10-book-card {
  background:var(--book-bg);
  border-radius:18px; padding:28px 20px 24px;
  cursor:pointer; border:2px solid ${isDark ? "rgba(255,255,255,0.05)" : "transparent"};
  text-align:center; transition:all .22s;
  box-shadow:${isDark ? "0 3px 14px rgba(0,0,0,.3)" : "0 3px 14px rgba(0,0,0,.08)"};
}
.c10-book-card:hover { transform:translateY(-6px); border-color:var(--accent); box-shadow:${isDark ? "0 14px 32px rgba(108,99,255,.3)" : "0 14px 32px rgba(108,99,255,.18)"}; }
.c10-book-cover { font-size:3.4rem; margin-bottom:14px; }
.c10-book-title { font-family:'Baloo 2',cursive; font-weight:700; font-size:1.1rem; color:var(--text-primary); }
.c10-book-sub { font-size:.85rem; color:var(--text-secondary); margin-top:4px; }

/* ── page wrapper ── */
.c10-page-wrap { position:relative; z-index:1; max-width:1100px; margin:0 auto; padding:clamp(72px, 12vw, 96px) 20px 80px; }

/* ── section heading ── */
.c10-section-head {
  font-family:'Baloo 2',cursive; font-weight:800; font-size:2rem;
  margin-bottom:8px; color:var(--text-primary);
}
.c10-section-sub { color:var(--text-secondary); margin-bottom:24px; font-size:1rem; }

/* ── subject state display ── */
.c10-subject-label {
  display:inline-flex; align-items:center; gap:8px;
  font-family:'Baloo 2',cursive; font-weight:700; font-size:1.15rem;
  padding:8px 18px; border-radius:50px; margin-bottom:18px; color:white;
}

/* entry animation */
.c10-fade-in { animation:c10fadeUp .4s ease both; }
@keyframes c10fadeUp {
  from { opacity:0; transform:translateY(24px); }
  to   { opacity:1; transform:translateY(0); }
}

/* pyq subject cards */
.c10-pyq-sub-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(240px,1fr)); gap:20px; margin-bottom:28px; }
.c10-pyq-sub-card {
  background:var(--pyq-bg); border-radius:18px; padding:28px 20px;
  cursor:pointer; border:2px solid ${isDark ? "rgba(255,255,255,0.05)" : "transparent"}; text-align:center;
  transition:all .22s; box-shadow:${isDark ? "0 3px 14px rgba(0,0,0,.3)" : "0 3px 14px rgba(0,0,0,.08)"};
}
.c10-pyq-sub-card:hover { transform:translateY(-5px); border-color:var(--accent); }
.c10-pyq-sub-icon { font-size:2.8rem; margin-bottom:12px; }
.c10-pyq-sub-name { font-family:'Baloo 2',cursive; font-weight:700; font-size:1.15rem; color:var(--text-primary); }

/* ══════════════════════════════════════════════════════════════════════════
   RESPONSIVE — tablet (≤1024px)
   ══════════════════════════════════════════════════════════════════════════ */
@media (max-width:1024px) {
  .c10-page-wrap { padding:clamp(72px, 12vw, 96px) 16px 60px; }
  .c10-card-grid { grid-template-columns:repeat(2,1fr); gap:20px; }
  .c10-feature-card { padding:32px 24px 28px; }
  .c10-chapter-list { grid-template-columns:repeat(auto-fill,minmax(240px,1fr)); }
  .c10-book-grid { grid-template-columns:repeat(auto-fill,minmax(180px,1fr)); gap:16px; }
  .c10-pyq-sub-grid { grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:16px; }
}

/* ══════════════════════════════════════════════════════════════════════════
   RESPONSIVE — small tablet / large phone (≤768px)
   ══════════════════════════════════════════════════════════════════════════ */
@media (max-width:768px) {
  .c10-page-wrap { padding:clamp(72px, 12vw, 96px) 14px 50px; }
  .c10-card-grid { grid-template-columns:repeat(2,1fr); gap:14px; }
  .c10-feature-card { padding:24px 18px 22px; border-radius:16px; }
  .c10-card-title { font-size:1.2rem; }
  .c10-card-desc { font-size:.88rem; }
  .c10-section-head { font-size:1.6rem; }
  .c10-section-sub { font-size:.9rem; }
  .c10-chapter-list { grid-template-columns:1fr; gap:12px; }
  .c10-chapter-item { padding:14px 16px; }
  .c10-chapter-num { width:32px; height:32px; font-size:.8rem; }
  .c10-chapter-name { font-size:.9rem; }
  .c10-year-grid { grid-template-columns:repeat(auto-fill,minmax(110px,1fr)); gap:12px; }
  .c10-year-card { padding:16px 10px; }
  .c10-year-num { font-size:1.3rem; }
  .c10-book-grid { grid-template-columns:repeat(2,1fr); gap:14px; }
  .c10-book-card { padding:20px 14px 18px; border-radius:14px; }
  .c10-book-cover { font-size:2.8rem; margin-bottom:10px; }
  .c10-book-title { font-size:1rem; }
  .c10-pyq-sub-grid { grid-template-columns:1fr 1fr 1fr; gap:12px; }
  .c10-pyq-sub-card { padding:20px 12px; border-radius:14px; }
  .c10-pyq-sub-icon { font-size:2.2rem; margin-bottom:8px; }
  .c10-pyq-sub-name { font-size:1rem; }
  .c10-subject-tabs { gap:8px; }
  .c10-sub-tab { padding:8px 16px; font-size:.85rem; }
  .c10-subject-label { font-size:1rem; padding:6px 14px; }
  .c10-back-btn { padding:8px 18px; font-size:.9rem; margin-bottom:20px; }
  .c10-hub-subtitle { letter-spacing:2px; }
}

/* ══════════════════════════════════════════════════════════════════════════
   RESPONSIVE — mobile (≤480px)
   ══════════════════════════════════════════════════════════════════════════ */
@media (max-width:480px) {
  .c10-page-wrap { padding:clamp(72px, 12vw, 96px) 10px 40px; }
  .c10-card-grid { grid-template-columns:1fr 1fr; gap:10px; }
  .c10-feature-card { padding:18px 14px 16px; border-radius:14px; }
  .c10-card-title { font-size:1rem; margin-bottom:4px; }
  .c10-card-desc { font-size:.8rem; line-height:1.4; }
  .c10-hero-title .c10-glow-text { font-size:clamp(1.9rem,10vw,3rem); }
  .c10-hub-subtitle { font-size:clamp(.9rem,3vw,1.1rem); letter-spacing:1.5px; margin-top:4px; }
  .c10-section-head { font-size:1.35rem; }
  .c10-section-sub { font-size:.85rem; margin-bottom:16px; }
  .c10-chapter-list { grid-template-columns:1fr; gap:10px; }
  .c10-chapter-item { padding:12px 14px; gap:10px; border-radius:12px; }
  .c10-chapter-num { width:28px; height:28px; font-size:.75rem; }
  .c10-chapter-name { font-size:.85rem; }
  .c10-chapter-badge { font-size:.7rem; padding:3px 8px; }
  .c10-year-grid { grid-template-columns:repeat(3,1fr); gap:10px; }
  .c10-year-card { padding:14px 8px; border-radius:12px; }
  .c10-year-num { font-size:1.15rem; }
  .c10-year-label { font-size:.72rem; }
  .c10-book-grid { grid-template-columns:1fr 1fr; gap:10px; }
  .c10-book-card { padding:16px 10px 14px; border-radius:12px; }
  .c10-book-cover { font-size:2.4rem; margin-bottom:8px; }
  .c10-book-title { font-size:.9rem; }
  .c10-book-sub { font-size:.75rem; }
  .c10-pyq-sub-grid { grid-template-columns:1fr; gap:10px; }
  .c10-pyq-sub-card { padding:16px 12px; border-radius:12px; }
  .c10-pyq-sub-icon { font-size:2rem; margin-bottom:6px; }
  .c10-pyq-sub-name { font-size:.95rem; }
  .c10-subject-tabs { gap:6px; margin-bottom:16px; }
  .c10-sub-tab { padding:6px 12px; font-size:.8rem; }
  .c10-subject-label { font-size:.9rem; padding:5px 12px; margin-bottom:12px; }
  .c10-back-btn { padding:6px 14px; font-size:.85rem; margin-bottom:16px; }
}

/* ══════════════════════════════════════════════════════════════════════════
   RESPONSIVE — very small phone (≤360px)
   ══════════════════════════════════════════════════════════════════════════ */
@media (max-width:360px) {
  .c10-page-wrap { padding:clamp(72px, 12vw, 96px) 8px 32px; }
  .c10-card-grid { grid-template-columns:1fr; gap:10px; }
  .c10-feature-card { padding:16px 12px 14px; }
  .c10-hero-title .c10-glow-text { font-size:1.8rem; }
  .c10-hub-subtitle { font-size:.85rem; letter-spacing:1px; }
  .c10-year-grid { grid-template-columns:repeat(2,1fr); }
  .c10-book-grid { grid-template-columns:1fr; }
}
`;

const CARD_CONFIG = [
  { id:"notes",   label:"Study Notes",    icon:"📚", desc:"Chapter-wise notes for all subjects.",       grad:"linear-gradient(135deg,#a29bfe,#6c63ff)", glow:"0 0 30px rgba(108,99,255,.55)", shadow:"rgba(108,99,255,.45)" },
  { id:"videos",  label:"Video Lectures", icon:"🎬", desc:"YouTube video links chapter by chapter.",    grad:"linear-gradient(135deg,#ff6b6b,#ee5a24)", glow:"0 0 30px rgba(255,107,107,.55)", shadow:"rgba(255,107,107,.45)" },
  { id:"pyqs",    label:"PYQs",           icon:"📝", desc:"Year-wise past papers from 2016–2025.",      grad:"linear-gradient(135deg,#4ecdc4,#00b894)", glow:"0 0 30px rgba(78,205,196,.55)", shadow:"rgba(78,205,196,.45)" },
  { id:"books",   label:"Book References",icon:"📖", desc:"NCERT textbook PDFs for all subjects.",      grad:"linear-gradient(135deg,#ffd93d,#e17055)", glow:"0 0 30px rgba(255,217,61,.55)", shadow:"rgba(255,217,61,.45)" },
];

const SUBJECT_COLORS = {
  Mathematics:    { bg:"#6c63ff", light:"#ede9ff", accent:"#6c63ff" },
  Science:        { bg:"#00b894", light:"#e0fff5", accent:"#00b894" },
  "Social Science":{ bg:"#e17055", light:"#fff0ec", accent:"#e17055" },
};

// Dark-aware subject colors
const SUBJECT_COLORS_DARK = {
  Mathematics:    { bg:"#7c74ff", light:"rgba(108,99,255,0.15)", accent:"#7c74ff" },
  Science:        { bg:"#00d4a4", light:"rgba(0,184,148,0.15)", accent:"#00d4a4" },
  "Social Science":{ bg:"#f0826d", light:"rgba(225,112,85,0.15)", accent:"#f0826d" },
};

// ── HELPERS ──────────────────────────────────────────────────────────────────

function openPdf(url) {
  if (url) { window.open(url, "_blank"); }
  else { alert("PDF not yet added by the developer. Stay tuned!"); }
}
function openVideo(url) {
  if (url) { window.open(url, "_blank"); }
  else { alert("Video link not yet added by the developer. Stay tuned!"); }
}

// ── COMPONENTS ───────────────────────────────────────────────────────────────

function AnimatedTitle() {
  const text = "CLASS 10";
  return (
    <div className="c10-hero-title" style={{ textAlign:"center", marginBottom:12 }}>
      <div className="c10-glow-text">
        {text.split("").map((ch, i) => (
          <span key={i} style={{ animationDelay:`${i*0.07}s` }}>{ch === " " ? "\u00A0" : ch}</span>
        ))}
      </div>
      <div className="c10-hub-subtitle">
        BOARD PREPARATION HUB
      </div>
    </div>
  );
}

function BackBtn({ onClick }) {
  return <button className="c10-back-btn" onClick={onClick}>← Back</button>;
}

function SubjectTabs({ active, onChange, isDark }) {
  const colors = ["#6c63ff","#00b894","#e17055"];
  const darkColors = ["#7c74ff","#00d4a4","#f0826d"];
  const palette = isDark ? darkColors : colors;
  return (
    <div className="c10-subject-tabs">
      {SUBJECTS.map((s,i) => (
        <button key={s} className={`c10-sub-tab${active===s?" active":""}`}
          style={{ borderColor:palette[i], background:active===s?palette[i]:"transparent", color:active===s?"white":palette[i] }}
          onClick={()=>onChange(s)}>
          {s}
        </button>
      ))}
    </div>
  );
}

// ── NOTES PAGE ────────────────────────────────────────────────────────────────

function NotesPage({ onBack, isDark }) {
  const [subject, setSubject] = useState("Mathematics");
  const col = isDark ? SUBJECT_COLORS_DARK[subject] : SUBJECT_COLORS[subject];
  return (
    <div className="c10-fade-in">
      <BackBtn onClick={onBack}/>
      <h2 className="c10-section-head">📚 Study Notes</h2>
      <p className="c10-section-sub">Click any chapter to open its PDF notes.</p>
      <SubjectTabs active={subject} onChange={setSubject} isDark={isDark}/>
      <div className="c10-subject-label" style={{ background:col.bg }}>
        {subject === "Mathematics" ? "📐" : subject === "Science" ? "🔬" : "🌍"} {subject}
      </div>
      <div className="c10-chapter-list">
        {Object.keys(NOTE_PDFS[subject] || {}).map((ch, i) => {
          const hasPdf = !!NOTE_PDFS[subject][ch];
          return (
            <div key={ch} className="c10-chapter-item" style={{"--accent":col.accent}} onClick={()=>openPdf(NOTE_PDFS[subject][ch])}>
              <div className="c10-chapter-num" style={{ background:col.bg }}>{i+1}</div>
              <span className="c10-chapter-name">{ch}</span>
              {hasPdf
                ? <span className="c10-chapter-badge" style={{ background:col.light, color:col.bg }}>PDF ↗</span>
                : <span className="c10-chapter-badge c10-no-pdf">Coming soon</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── VIDEOS PAGE ───────────────────────────────────────────────────────────────

function VideosPage({ onBack, isDark }) {
  const [subject, setSubject] = useState("Mathematics");
  const col = isDark ? SUBJECT_COLORS_DARK[subject] : SUBJECT_COLORS[subject];
  return (
    <div className="c10-fade-in">
      <BackBtn onClick={onBack}/>
      <h2 className="c10-section-head">🎬 Video Lectures</h2>
      <p className="c10-section-sub">Click any chapter to watch the YouTube lecture.</p>
      <SubjectTabs active={subject} onChange={setSubject} isDark={isDark}/>
      <div className="c10-subject-label" style={{ background:col.bg }}>
        {subject === "Mathematics" ? "📐" : subject === "Science" ? "🔬" : "🌍"} {subject}
      </div>
      <div className="c10-chapter-list">
        {Object.keys(VIDEO_LINKS[subject] || {}).map((ch, i) => {
          const hasVideo = !!VIDEO_LINKS[subject][ch];
          return (
            <div key={ch} className="c10-chapter-item" style={{"--accent":col.accent}} onClick={()=>openVideo(VIDEO_LINKS[subject][ch])}>
              <div className="c10-chapter-num" style={{ background:col.bg }}>{i+1}</div>
              <span className="c10-chapter-name">{ch}</span>
              {hasVideo
                ? <span className="c10-chapter-badge" style={{ background:isDark?"rgba(225,112,85,0.15)":"#ffe8e8", color:isDark?"#f0826d":"#e17055" }}>▶ YouTube</span>
                : <span className="c10-chapter-badge c10-no-pdf">Coming soon</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── PYQs PAGE ─────────────────────────────────────────────────────────────────

function PYQsPage({ onBack, isDark }) {
  const [subject, setSubject] = useState(null);
  const colMap = isDark ? SUBJECT_COLORS_DARK : SUBJECT_COLORS;
  const col = subject ? colMap[subject] : null;

  // Select a subject and push history so back gesture returns to subject list
  const selectSubject = (s) => {
    window.history.pushState({ c10Page: "pyqs", pyqSubject: s }, "");
    setSubject(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Go back from year-list to subject-list
  const goBackToSubjects = () => {
    window.history.back();
  };

  // Listen for popstate to handle back gesture within PYQs
  useEffect(() => {
    const handlePopState = (e) => {
      if (e.state && e.state.c10Page === "pyqs") {
        setSubject(e.state.pyqSubject || null);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  if (!subject) {
    const icons = { Mathematics:"📐", Science:"🔬", "Social Science":"🌍" };
    const colors = Object.values(colMap);
    return (
      <div className="c10-fade-in">
        <BackBtn onClick={onBack}/>
        <h2 className="c10-section-head">📝 Past Year Questions</h2>
        <p className="c10-section-sub">Select a subject to see year-wise PYQs (2015–2025).</p>
        <div className="c10-pyq-sub-grid">
          {SUBJECTS.map((s,i)=>(
            <div key={s} className="c10-pyq-sub-card" style={{"--accent":colors[i].accent}} onClick={()=>selectSubject(s)}>
              <div className="c10-pyq-sub-icon">{icons[s]}</div>
              <div className="c10-pyq-sub-name">{s}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="c10-fade-in">
      <BackBtn onClick={goBackToSubjects}/>
      <h2 className="c10-section-head">📝 {subject} — PYQs</h2>
      <p className="c10-section-sub">Click a year to open that year's question paper PDF.</p>
      <div className="c10-year-grid">
        {PYQ_YEARS.map(y=>{
          const hasPdf = !!PYQ_PDFS[subject][y];
          return (
            <div key={y} className="c10-year-card" style={{"--accent":col.accent}} onClick={()=>openPdf(PYQ_PDFS[subject][y])}>
              <div className="c10-year-num" style={{ color:col.bg }}>{y}</div>
              <div className="c10-year-label">{hasPdf ? "📄 Open PDF" : "Coming soon"}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── BOOKS PAGE ────────────────────────────────────────────────────────────────

function BooksPage({ onBack, isDark }) {
  const colMap = isDark ? SUBJECT_COLORS_DARK : SUBJECT_COLORS;
  return (
    <div className="c10-fade-in">
      <BackBtn onClick={onBack}/>
      <h2 className="c10-section-head">📖 Book References</h2>
      <p className="c10-section-sub">Click any book to open its PDF.</p>
      <div className="c10-book-grid">
        {BOOK_REFS.map((b,i)=>{
          const col = colMap[b.subject];
          return (
            <div key={i} className="c10-book-card" style={{"--accent":col.accent}} onClick={()=>openPdf(b.pdf)}>
              <div className="c10-book-cover">{b.cover}</div>
              <div className="c10-book-title">{b.title}</div>
              <div className="c10-book-sub">{b.subject}</div>
              <div style={{ marginTop:12, fontSize:".85rem", color:b.pdf ? (isDark?"#00d4a4":"#00b894") : (isDark?"#5a5577":"#b2bec3") }}>
                {b.pdf ? "📄 Open PDF" : "Coming soon"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── HOME ──────────────────────────────────────────────────────────────────────

function Home({ onSelect, isDark }) {
  return (
    <div className="c10-fade-in" style={{ textAlign:"center" }}>
      <AnimatedTitle/>
      <p style={{ color: isDark ? "#9b97b0" : "#636e72", marginBottom:48, fontSize:"1.1rem" }}>
        Everything you need to ace your Class 10 Boards — all in one place.
      </p>
      <div className="c10-card-grid">
        {CARD_CONFIG.map((c, i) => (
          <div key={c.id} className="c10-feature-card"
            style={{ "--glow-grad":c.grad, "--glow-shadow":`0 0 28px ${c.shadow}`, animationDelay:`${i*.08}s` }}
            onClick={() => onSelect(c.id)}>
            <div style={{ width:64, height:64, borderRadius:18, background:c.grad, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"2rem", marginBottom:18, boxShadow:`0 4px 20px ${c.shadow}` }}>
              {c.icon}
            </div>
            <div className="c10-card-title">{c.label}</div>
            <div className="c10-card-desc">{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────

export default function Class10() {
  const [page, setPage] = useState("home");
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains("dark"));

  // Navigate to a sub-page and push browser history entry
  const navigateTo = (newPage) => {
    window.history.pushState({ c10Page: newPage }, "");
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Go back (used by the Back button in the UI)
  const goBack = () => {
    window.history.back();
  };

  // Listen for browser/device back gesture (popstate)
  useEffect(() => {
    // Replace current history entry with the home state so we have a baseline
    window.history.replaceState({ c10Page: "home" }, "");

    const handlePopState = (e) => {
      if (e.state && e.state.c10Page !== undefined) {
        setPage(e.state.c10Page);
      } else {
        setPage("home");
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const ob = new MutationObserver(() => setIsDark(document.documentElement.classList.contains("dark")));
    ob.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => ob.disconnect();
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.setAttribute("data-c10-theme", "");
    style.textContent = getGlobalCSS(isDark);
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, [isDark]);

  const renderPage = () => {
    switch(page) {
      case "notes":  return <NotesPage  onBack={goBack} isDark={isDark}/>;
      case "videos": return <VideosPage onBack={goBack} isDark={isDark}/>;
      case "pyqs":   return <PYQsPage   onBack={goBack} isDark={isDark}/>;
      case "books":  return <BooksPage  onBack={goBack} isDark={isDark}/>;
      default:       return <Home onSelect={navigateTo} isDark={isDark}/>;
    }
  };

  return (
    <>
      <div className="c10-mesh-bg"/>
      <div className="c10-page-wrap">
        {renderPage()}
      </div>
    </>
  );
}