import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════════════════════════
//  ✏️  DEVELOPER GUIDE — HOW TO ADD YOUR LINKS
// ═══════════════════════════════════════════════════════════════════
//
//  ALL your content lives in ONE place: the CONTENT object below.
//  Find your subject → find your chapter → paste the URL.
//
//  STRUCTURE PER CHAPTER:
//  ─────────────────────
//  "Chapter Name": {
//    notes:   "Google Drive / PDF link",   ← Study Notes PDF
//    video:   "YouTube link",              ← Video Lecture
//    qp:      "YouTube link",              ← Question Practice video
//    ncert:   "YouTube link",              ← NCERT Back Exercise video
//    pyq: {                                ← Past Year Questions (by year)
//      2025: "PDF link",
//      2024: "PDF link",
//      2023: "PDF link",
//      // ... add more years as needed
//    },
//  },
//
//  RULES:
//  • Leave a field as null if you haven't uploaded it yet.
//    The app will show a "Soon" badge automatically.
//  • You don't need to fill every field — just the ones you have.
//  • Physics, Chemistry, Mathematics, English Core appear in
//    multiple streams automatically — fill them ONCE here.
//
//  EXAMPLE (fully filled chapter):
//  "Electric Charges and Fields": {
//    notes:  "https://drive.google.com/file/d/YOUR_ID/view",
//    video:  "https://youtu.be/i_yT6CpUOTk",
//    qp:     "https://youtu.be/QUESTION_PRACTICE_LINK",
//    ncert:  "https://youtu.be/NCERT_EXERCISE_LINK",
//    pyq: {
//      2025: "https://drive.google.com/file/d/PYQ_2025/view",
//      2024: "https://drive.google.com/file/d/PYQ_2024/view",
//    },
//  },
//
// ═══════════════════════════════════════════════════════════════════

const CONTENT = {

  // ──────────────────────────────────────────────────────────────────
  // ⚡ PHYSICS  (used in: PCM + PCB)
  // ──────────────────────────────────────────────────────────────────
  Physics: {
    "Electric Charges and Fields": {
      notes: "https://drive.google.com/file/d/1Qs3cVqea_jkZYoSYaQrlB8n1b17xpbJ6/view?usp=drive_link",
      video: "https://youtu.be/i_yT6CpUOTk?si=mU4Nfm0BIeZ2n6Vm",
      qp: "https://youtu.be/UbKkRycrISQ?si=cxfuR_8HU_ehP0WN",
      ncert: "https://youtu.be/QXldH_EGu8Q?si=bbledteWaLkXDikt",
      pyq: "https://drive.google.com/file/d/1IVs41ehAFz02VXbxN5lPwzrIZSo9xHoU/view?usp=drive_link",
    },
    "Electrostatic Potential and Capacitance": {
      notes: "https://drive.google.com/file/d/1jABO-PAB1w7RPtlT7CEov94UxPHG7PVB/view?usp=drive_link",
      video: "https://www.youtube.com/live/2tG-hx2JHr8?si=uyO0crNeVBMo-uPZ",
      qp: "https://youtu.be/jzdouU12we4?si=HVNgLau7WdXy86-x",
      ncert: "https://youtu.be/1-PciaQbg_I?si=wzuvyjIvpnbxSvao",
      pyq: "https://drive.google.com/file/d/16pTeTWtsXPi45jhFcxJfxfi6qVEQhqC3/view?usp=drive_link",
    },
    "Current Electricity": {
      notes: "https://drive.google.com/file/d/15p-uKHSYK1aSLh1S8BspiEfGlyOU42di/view?usp=drive_link",
      video: "https://youtu.be/ANz7YYAZzrM?si=2xHVwKjxIU3onkU9",
      qp: "https://youtu.be/aET0vN9sZQA?si=XtFYh7MDupGSf38K",
      ncert: "https://youtu.be/sblvDcG78WA?si=IlJV1FibkvGz3e4y",
      pyq: "https://drive.google.com/file/d/1ESQ9WE51w0fmPIohXBb4Y5_sWrtr7Kd6/view?usp=drive_link",
    },
    "Moving Charges and Magnetism": {
      notes: "https://drive.google.com/file/d/19IGcBpLYEKue68y5dBGk3dX6UW8NQguf/view?usp=drive_link",
      video: "https://www.youtube.com/live/lYqCUYI9D7Y?si=1RBhaTfeZr-M1MYj",
      qp: "https://youtu.be/8dscvqm_ma0?si=Ae4_7Hb8eKjUOu1a",
      ncert: "https://youtu.be/10yAw0h_Z2w?si=nu6xFkzXf1grvg_4",
      pyq: "https://drive.google.com/file/d/1ahwGTbtwqqQNP67f9ihQeLDMdgxmF-xU/view?usp=drive_link",
    },
    "Magnetism and Matter": {
      notes: "https://drive.google.com/file/d/13ethD0y_DdRPLgcpBw_VgDjWEgJPpJnx/view?usp=drive_link",
      video: "https://www.youtube.com/live/lWbUXCr3FOk?si=8AKqNQwOcAZ6JRSK",
      qp: "https://youtu.be/hjQnSBMiCuY?si=JZ7lMjWH6ntXwb3d",
      ncert: "https://youtu.be/JcT5MYP7EWQ?si=o7SnFPlnDdik8HLs",
      pyq: "https://drive.google.com/file/d/1kgfRPTuaHKEJuVzggXQI5r2iHYCfn_Jc/view?usp=drive_link",
    },
    "Electromagnetic Induction": {
      notes: "https://drive.google.com/file/d/1GAhpEqWKILr1anbFL5FQ40K7P8pk5OpR/view?usp=drive_link",
      video: "https://www.youtube.com/live/GaLQhuyaUNg?si=mDidcWLlOSanmc0U",
      qp: "https://youtu.be/sL1xU_ASP5Y?si=tGvkmQ2VwnpaBZcm",
      ncert: "https://youtu.be/uU9TQ0i9Xk8?si=rAmGsV3VwQhiKpJ5",
      pyq: "https://drive.google.com/file/d/1gkarMAwdgmV5E_bqlGRHSNwPAKrcgJDB/view?usp=drive_link",
    },
    "Alternating Current": {
      notes: "https://drive.google.com/file/d/1_JzalTntKUOVEMdyBUifUE-YA8D2yjI_/view?usp=drive_link",
      video: "https://youtu.be/jZeRVBO0ymI?si=I8NUcWvg0YxmIDiM",
      qp: "https://youtu.be/FAuO8E2sUNM?si=t7R5dr2N9iMM6qoc",
      ncert: "https://youtu.be/AdxPGtEkQPI?si=-83KE8ncFs3QnFFx",
      pyq: "https://drive.google.com/file/d/1FQEs1IWAateb8Yqh_iYhB8w2BLkGNFWy/view?usp=drive_link",
    },
    "Electromagnetic Waves": {
      notes: "https://drive.google.com/file/d/1UM6BHlJmeTXhj-n37EZsfi_Y4q3L5w4N/view?usp=drive_link",
      video: "https://www.youtube.com/live/NsO6M28xPTs?si=nmfJ7le6wqtvseaY",
      qp: "https://youtu.be/bEJmAsaAii8?si=2TPztjWxno2HBzcP",
      ncert: "https://youtu.be/O9Iv-fgg15E?si=Ebu2mvnbJre29SxD",
      pyq: "https://drive.google.com/file/d/16DVZOUpCFEoiV4Q76AKpdswCQosLeWaS/view?usp=drive_link",
    },
    "Ray Optics and Optical Instruments": {
      notes: "https://drive.google.com/file/d/1-GkNoqvETMnxkbWFK-oxqDVCA_ZAEXsP/view?usp=drive_link",
      video: "https://youtu.be/ovfNP_TqolM?si=W1WB3oYVkmj6MS2f",
      qp: "https://youtu.be/ZLfuBGYIQrs?si=AYS7wcA7a41cnAcB",
      ncert: "https://youtu.be/-Q-CFTjg-og?si=fT0EqsqK1nO1FC80",
      pyq: "https://drive.google.com/file/d/1PzLO97m6Q8WABXvuPsQHIAnITwX2aHw7/view?usp=drive_link",
    },
    "Wave Optics": {
      notes: "https://drive.google.com/file/d/1hJMijN4eKjzum6eOU71YcV9mRRF2HPWt/view?usp=drive_link",
      video: "https://youtu.be/2gumHdFXums?si=Wvt8hLuC0CYhT4V1",
      qp: "https://youtu.be/wdTwVWyoUW0?si=pSi0UFT7beBhUKPl",
      ncert: "https://youtu.be/ZftZBSdWdNk?si=_Q96HotKSB-Ltic0",
      pyq: "https://drive.google.com/file/d/1wqFMdeKSVWF7wg0Ihszw23FEBnZxVeFm/view?usp=drive_link",
    },
    "Dual Nature of Radiation and Matter": {
      notes: "https://drive.google.com/file/d/1sX8DKjE7Ud26CvuiE0t4qcLNOSOjNIzh/view?usp=drive_link",
      video: "https://www.youtube.com/live/7naR68Z6xEs?si=GuDNO6erZn_lHKiM",
      qp: "https://youtu.be/-w_Pvpl0tdQ?si=qEmq3IbWConTAtXq",
      ncert: "https://youtu.be/dtYh4srPTTQ?si=mMssyy_ifIQ5OZyO",
      pyq: "https://drive.google.com/file/d/1XhqQW754_-vwEgs0m8K3Fjyrd_JMXrkq/view?usp=drive_link",
    },
    "Atoms": {
      notes: "https://drive.google.com/file/d/1JCSvU9RcyE2TM16btp9ZsVUbgk5Q2Mk1/view?usp=drive_link",
      video: "https://youtu.be/6M4N7dRcCOo?si=LSTuTU3mP-WZ6IQ_",
      qp: "https://youtu.be/8o-8s9SZa6Y?si=uKLDirZknqWiejdl",
      ncert: "https://youtu.be/-scHvEuwzhY?si=QYkJNKewUQE9vJw8",
      pyq: "https://drive.google.com/file/d/1Km-r-qul2VtGa-N6MJ3p3c4ppqc6YuVZ/view?usp=drive_link",
    },
    "Nuclei": {
      notes: "https://drive.google.com/file/d/1wlIP37rX_i4cGichyBU7zhN-cSbLFjy5/view?usp=drive_link",
      video: "https://youtu.be/4Em2hpaBB3k?si=ygJAZZ3OlFzoD-AO",
      qp: "https://youtu.be/h4EU_FMMtO4?si=zboPDYNe7N2oemve",
      ncert: "https://youtu.be/c3ytycHocQ8?si=X2CHtolOdJSBgPtG",
      pyq: "/pdfs/nuclei-pyq.pdf",
      only: ["notes", "video", "qp", "ncert"]
    },
    "Semiconductor Electronics": {
      notes: "https://drive.google.com/file/d/1Va8g1RKXKeBsGAwY7LbDUzS1Po3fnu8Q/view?usp=drive_link",
      video: "https://youtu.be/03PgdzPn-XE?si=fUmFGC3SDUrwFDlX",
      qp: "https://youtu.be/OlZRjefXNWo?si=uPERIQ27vHMu8_UF",
      ncert: "https://youtu.be/IKZ3g93OMME?si=gFIpF2OWDZBYxcNu",
      pyq: "https://drive.google.com/file/d/14vXPoYLfA-U4D23G6WRTJlw0cQkunSOF/view?usp=drive_link",
    },
    "COMPLETE PHYSICS REVISION": {
        video: "https://youtube.com/playlist?list=PLF7C-DWw7CnPH8cT8MyeVuHdCUaiY-bc6&si=KHfHnfUyASc06L8n",
        only: ["videos"],
    },
    "Physics Question Practice": {
        qp: "https://youtube.com/playlist?list=PLF7C-DWw7CnMQrmNGz3KJt-9rYbeHgPAw&si=DuUMTD_80Og7S20v",
        only: ["qpvideos"],
    },
    "Conceptual Question Practice": {
      qp: "https://www.youtube.com/live/t8mBpzCVROk?si=fdxy-zQXXmkfhI3H",
      only: ["qpvideos"],
    },
    "Complete Physics Marathon":{
      video: "https://youtu.be/vfdLaWsXhQc?si=G_3koJq7dKz5vGV7",
      only: ["videos"],
    },
    "Deriavtion Practice": {
     video: "https://youtube.com/playlist?list=PLF7C-DWw7CnN9TSgMyTNjVc4KJxSwsx_c&si=W8pwLXB8TAxKeAch",
     only : ["videos"],
    },
    "PYQs Practice": {
      qp: "https://youtu.be/aPD4H5nAZyI?si=7xXV_NT2xE7braOF",
      only: ["qpvideos"],
    },
    "Full Derivation Marathon": {
      video: "https://youtu.be/TxhnxXYuiMo?si=1XXpqZKd4GDTfIbD",
      only: ["videos"],
    },
    "NCERT Marathon ": {
      video: "https://youtu.be/nLxtdFdulRM?si=lfTY4nRR7Xerj6E0",
      only: ["videos"],
    },
    "NCERT SOLUTION MARATHON": {
      qp : "https://youtu.be/XvMPdwnsh6A?si=y_3j3d2VOkRVFqA5",
      only: ["qpvideos"],
  },
  "Chapter Wise PYQs": {
      qp: "https://youtube.com/playlist?list=PLF7C-DWw7CnN0CaVEMXz60uIYzboP5-RW&si=zCxjYWka7AnVfyII",
      only: ["qpvideos"],
  },

},

  // ──────────────────────────────────────────────────────────────────
  // 🧪 CHEMISTRY  (used in: PCM + PCB)
  // ──────────────────────────────────────────────────────────────────
  Chemistry: {
    "Solutions": {
      notes: "https://drive.google.com/file/d/1LprPmipE2mX_IjOEHhYmlyG7_G0rzAjm/view?usp=drive_link",
      video: "https://www.youtube.com/live/3VVSOY_iQX8?si=v3448P0SR6AuIdoq",
      qp: "https://youtu.be/x6T7-RivWXY?si=ESX0uUA2g2xdEZz2",
      ncert: "https://youtu.be/25JnBe5aegM?si=lVUzzGpVWdVHLX7N",
      pyq: {},
    },
    "Electrochemistry": {
      notes: "https://drive.google.com/file/d/1YmsdPz_x8_Oz6MZk0vdhgLlozau5qIxG/view?usp=drive_link",
      video: "https://www.youtube.com/live/94Gq-VdBoAY?si=Jnzl6uK_q7hap-az",
      qp: "https://youtu.be/4xKc2TYD_a8?si=FpgnO95wyDVUH_RT",
      ncert: "https://youtube.com/playlist?list=PLFOZ-AyrgopBVjKOm1xTYUJvQzMMfS74m&si=kFFd4WBC1NrxjmQk",
      pyq: {},
    },
    "Chemical Kinetics": {
      notes: "https://drive.google.com/file/d/1MYeP2yTS_VpoHYikRU0ldNKS7VABHVFi/view?usp=drive_link",
      video: "https://www.youtube.com/live/XI2eLUjOt5Q?si=lDfPlr3jA4_owjgG",
      qp: "https://youtu.be/niI0GIuN61o?si=zG7UXXGjLJvjKBjW",
      ncert: "https://youtu.be/0Jgrse02GUM?si=mihm8rILJH2cjy7w",
      pyq: {},
    },
    "The d and f Block Elements": {
      notes: "https://drive.google.com/file/d/1cKmNGgmpCHq-WEdlntd-Z2ZwlGpBl5v6/view?usp=drive_link",
      video: "https://youtu.be/Dj2UQIqlETs?si=rCCwivusP0Y09dxv",
      qp: "https://youtu.be/Mu1kj7mgByQ?si=wLEtRScR4AQjjKBv",
      ncert: "https://youtu.be/sFPHj2XZppA?si=j6UpyNZ9rYFGQvPR",
      pyq: {},
    },
    "Coordination Compounds": {
      notes: "https://drive.google.com/file/d/1RYXNQGxL6c9HNxjU8BctktZ296cMu6Jc/view?usp=drive_link",
      video: "https://youtu.be/7m-EuK4HyFo?si=rbprEaTwIp-fGGSd",
      qp: "https://youtu.be/3nHiVuACM4w?si=BD2-T-F_nzL77pAC",
      ncert: "https://youtu.be/731RubmnCdQ?si=38yoNkAibu4_-cmN",
      pyq: {},
    },
    "Haloalkanes and Haloarenes": {
      notes: "https://drive.google.com/file/d/1NfgcKCIx6T7SgoURuNwTbCXr8ajMleFj/view?usp=drive_link",
      video: "https://www.youtube.com/live/2GT9GM7k9_k?si=P2mx0XUticZTmKL6",
      qp: "https://youtu.be/fI-A7Vt0ibM?si=NV1yIrT-2cO0aypT",
      ncert: "https://youtu.be/R0SB5I4iyaY?si=Yag14k-jkdV6lfHy",
      pyq: {},
    },
    "Alcohols, Phenols and Ethers": {
      notes: "https://drive.google.com/file/d/1O0CWdExPMHaiwSlIkhLWdY34H4fZkDLx/view?usp=drive_link",
      video: "https://www.youtube.com/live/p5m6oUmk2DE?si=wP6eQ9tsDgxoGZwI",
      qp: "https://youtu.be/RsnvdhC9j9I?si=2TcYvrxlGHN3x350",
      ncert: "https://youtu.be/v7w7GCmF5mI?si=FyYA-maHR-KDjvmV",
      pyq: {},
    },
    "Aldehydes, Ketones and Carboxylic Acids": {
      notes: "https://drive.google.com/file/d/1jJ3GsbEZzT9IKYOGHInpK5-TqdQJFcIp/view?usp=drive_link",
      video: "https://www.youtube.com/live/uxZlQlbrvmw?si=Fk2RUEYi21QkIbOY",
      qp: "https://youtu.be/uBqBHrYiiZw?si=R0mJDunNwKXu610x",
      ncert: "https://youtu.be/7-lyiHptB5s?si=tfDreHm3vzm84WbQ",
      pyq: {},
    },
    "Amines": {
      notes: "https://drive.google.com/file/d/1XLLVxvSAxawl1a492-pZ4756E4T8UsiL/view?usp=drive_link",
      video: "https://www.youtube.com/live/_ICiy7jCaCQ?si=vQ6F0trYFx3f48Hu",
      qp: "https://youtu.be/MaRBToGFfW4?si=WOdKGd_GArdqyhqS",
      ncert: "https://youtu.be/gftQPmy2U5s?si=r1Kn0pp1UdXmjd1G",
      pyq: {},
    },
    "Biomolecules": {
      notes: "https://drive.google.com/file/d/1_RJWmG70MmternYyZLDIv1_xYwlM4sUm/view?usp=drive_link",
      video: "https://www.youtube.com/live/neCiz1bHXGQ?si=Ap067SbzsdgpJRrs",
      qp: "https://youtu.be/ao4qiViUt50?si=2663GDGwnjCJF78A",
      ncert: "https://youtu.be/AYQQk7NqDkE?si=QsmAp55mMnHIu21l",
      pyq: {},
    },
    "Complete Physical Chemistry": {
      video: "https://www.youtube.com/live/_cAHMcLF-OQ?si=xYC3PejkLuRXk4Xh",
      only: ["videos"],
    },
    "Complete Inorganic Chemistry": {
      video: "https://www.youtube.com/live/Vm0-EWyOp04?si=kgSMULfSMs9BLSca",
      only: ["videos"],
    },
    "Complete Organic Chemistry": {
      video: "https://www.youtube.com/live/Tu0p2MJmlp8?si=zb-f2gHl-GEIsDWw",
      only: ["videos"],
    },
    "Complete Name Reactions(ORGANIC CHEMISTRY)": {
      video: "https://youtu.be/Grdpm4K9KPE?si=MSIiwxoRsrdxb_XX",
      only: ["videos"],
    },
    "CHEMISTRY FORMULA SHEET": {
      video: "https://youtu.be/OEof0TIfDxk?si=6k2Gy9YuFEtJw1TJ",
      only: ["videos"],
    },
    "PYQs Question Practice": {
     video: "https://youtube.com/playlist?list=PLPsaj0rTW2JOq6mnf-2q_E7evhGi4WTDI&si=YfG_ZPfc8HNdIEFM",
     only: ["videos"],
    },
    "Imporant Questions": {
      qp: "https://www.youtube.com/live/di26aBrXZ6E?si=ZxwXCmNuVJtV-zwT",
      only: ["qpvideos"],
    },
    "Distinguish Test": {
      video : "https://youtu.be/GfyaRx8S0Uw?si=c8PnbwBiuP85mOlp",
      only: ["videos"],
    },
    "Important Graphs in Chemistry": {
      video: "https://youtu.be/Ievr9X1DinM?si=uK8uzohfj-j2TMjL",
      only: ["videos"],
    },
    "D and F Block Important part-1": {
      video: "https://youtu.be/a4hSnXafvo0?si=9iVIo_pMGtjQR_jG",
      only: ["videos"],
    },
    "D and F Block Important part-2": {
      video: "https://youtu.be/z4tduYYgCTw?si=2CKRs7gwgqMhu8WG",
      only: ["videos"]
    },
    "Important + PYQs Questions " : {
      qp: "https://youtube.com/playlist?list=PLs1xEpY_1xnwT8USnR1_4tVM0v9ZPODau&si=KLF-zzdBsp6y8_-X",
      only: ["qpvideos"],
    },
    "TOP 100 PYQs": {
      qp : "https://youtu.be/sibikIKd-zg?si=2OIZKWyZD-8MRZ9w",
      only: ["qpvideos"],
    },
    // ── Year-wise PYQs (add YouTube links below) ──
    "_pyqYears": {
      2014: "https://youtu.be/3UNysoVVUJE?si=hJDSuxM3v8R4ApSf",
      2015: "https://youtu.be/eExo3NK6po4?si=AG3jx-eFMXhHvj5I",
      2016: "https://youtu.be/nbaHKb_gHsE?si=jZ9AFE4DWOkxS73C",
      2017: "https://youtu.be/hZaAjBry9WI?si=xe7BwKfrOApZoCd4",
      2018: "https://youtu.be/cfh9JrP9DrA?si=7jIO48SfjzhYur9V",
      2019: "https://youtu.be/mpHePI32DcI?si=FRrXwUb2me2w_lkd",
      2020: "https://youtu.be/8jM09F2_6Ec?si=XRCpJEM5SAHyCDIW",
      2021: "https://youtu.be/Xsqi26BGGvQ?si=NEmxJcYklFySdN8u",
      2022: "https://youtu.be/KfM6MXvHd2A?si=YrOoP6IuLTOwhD7G",
      2023: "https://youtu.be/p7PyJH8pA3E?si=WUFl7Jj9FDCWNxKt",
      2024: "https://youtu.be/ZuyOF1n7YVk?si=IBcn_w5V-0gYRYtL",
      only: ["_pyqOnly"],
    },
  },

  // ──────────────────────────────────────────────────────────────────
  // 📐 MATHEMATICS  (used in: PCM + COMMERCE)
  // ──────────────────────────────────────────────────────────────────
  Mathematics: {
    "Relations and Functions": {
      notes: "https://drive.google.com/file/d/1GsJoucqxTD3Y3J9gN1lnBZZvtEqLZ0X0/view?usp=drive_link",
      video: "https://www.youtube.com/live/wBKtfzrJLds?si=jJpGnT22FvLNKO4i",
      qp: "https://www.youtube.com/live/U9BcEqmyq38?si=UN_WWBkCcxWGL2VD",
      ncert: "https://youtu.be/BHMZNcpagkY?si=-TrwP2-zKIkKJhEI",
      pyq: "https://www.youtube.com/live/8O_UbbwuVDQ?si=0G6oxlTYIAJ59lNE",
    },
    "Inverse Trigonometric Functions": {
      notes: "https://drive.google.com/file/d/1sVMkUm4XL0oSh-OxYnZrCKQTVwO94_Wy/view?usp=drive_link",
      video: "https://www.youtube.com/live/-l367FAlQxI?si=IQJK_7EyRINfO7oT",
      qp: "https://www.youtube.com/live/mst_Jg6qRy4?si=sqdHRqMj9z1tdqxn",
      ncert: "https://youtu.be/xKbNhQrZ_VI?si=uVpdlG72gL8eZam6",
      pyq: "https://www.youtube.com/live/CBq8ztLjpqY?si=dzjGnKUgk-vrIE04",
    },
    "Matrices": {
      notes: "https://drive.google.com/file/d/1l8Ls-QVeKBLzIlZ-U7bwk4tHKZ5l9c4E/view?usp=drive_link",
      video: "https://youtu.be/2zHpum8F5RA?si=0QuTBUnJMS9o_HYL",
      qp: "https://youtu.be/__J9X7fYWCk?si=EgNqstG6yQy14niP",
      ncert: "https://youtu.be/9-fD9bip7yA?si=wmQkzapX8lAqThXC",
      pyq: "https://www.youtube.com/live/sVYCXx019nM?si=4iGIy0mOpWlAy9Nx",
    },
    "Determinants": {
      notes: "https://drive.google.com/file/d/1vuykkkXROpsMUkOm6i2BJqfoc50Et1kX/view?usp=drive_link",
      video: "https://youtu.be/pafeee3O6u8?si=VwjgjoX1DZyq3k_z",
      qp: "https://www.youtube.com/live/4NXZLirYgwQ?si=UODJJd_0_iyUaywG",
      ncert: "https://youtu.be/3BjBUmflGGc?si=ZJuGCD85ONvFdGZo",
      pyq: "https://www.youtube.com/live/NyQaO3AZ2-o?si=tNE9N8U-vyo3K8s2",
    },
    "Continuity and Differentiability": {
      notes: "https://drive.google.com/file/d/1Cnoo09vrDU2wlKEHZZFS8DGrYH1hSlJl/view?usp=drive_link",
      video: "https://www.youtube.com/live/SUG00SexJHA?si=0tPfDUfN5UytYEsR",
      qp: "https://www.youtube.com/live/rGE-3jNQMqE?si=NdZ1BoTynF233R95",
      ncert: "https://youtu.be/6Z08YFqQpsY?si=TgXxk1oD2p3fRQlQ",
      pyq: "https://www.youtube.com/live/vhEfNiHwxm4?si=_6QFv7ZeqtzZCc0Y",
    },
    "Application of Derivatives": {
      notes: "https://drive.google.com/file/d/12NmUYxN1oThXJduzoIWvYLutvp_9K6FJ/view?usp=drive_link",
      video: "https://www.youtube.com/live/TR6opZTqKGM?si=TOQ6CoxKLe318-7Y",
      qp: "https://www.youtube.com/live/Ax0sOCLxLbY?si=gy1u6_V9vfwLECoQ",
      ncert: "https://youtu.be/-zZR55wAa-I?si=4RHe4wnoyQxxcbv8",
      pyq: "https://www.youtube.com/live/i9LfdPVESd4?si=m49qKcEXFKpLCrRH",
    },
    "Integrals": {
      notes: "https://drive.google.com/file/d/1lM4cOnhyJlC96CXOrGtRmwJUQQyV4wnV/view?usp=drive_link",
      video: "https://www.youtube.com/live/A66Yodj_DUM?si=ApeXENgqrKH1S3la",
      qp: "https://www.youtube.com/live/tyv-c9emapY?si=qsc4R7YtyjRc4uqc",
      ncert: "https://youtu.be/C6ilv9nAqPo?si=R0xlMOtG4MEZlxf0",
      pyq: "https://www.youtube.com/live/aXu6JjrmJRo?si=kmQz1gDgY7hIqDxs",
    },
    "DEFINITE INTEGRALS": { 
      qp: "https://www.youtube.com/live/tXZAgjcZoA8?si=ixvtFi95orhnc7mO",
      only : ["qpvideos"],
    },
    "Application of Integrals": {
      notes: "https://drive.google.com/file/d/1zTkvVmk_1eqjq3Yid8RhIrQIyNpqkz-W/view?usp=drive_link",
      video: "https://www.youtube.com/live/ml4fbeSa4n4?si=OcE9ngx2ZvfsevYE",
      qp: "https://www.youtube.com/live/73x-hI0q3Oo?si=IjT5UfY3fknxW9_4",
      ncert: "https://youtu.be/TeaTs8RwaaI?si=AQG2irdSjd6MQ8Bf",
      pyq: "https://www.youtube.com/live/i9LfdPVESd4?si=4UWttCAYSlaXruMv",
    },
    "Differential Equations": {
      notes: "https://drive.google.com/file/d/1cYdXeUzKAuPOXMvDEgTVZkwp4U4wT4gK/view?usp=drive_link",
      video: "https://www.youtube.com/live/eIWyfpXQn2Q?si=KoD6_O4sbOf0UfSB",
      qp: "https://www.youtube.com/live/50-nJ7KS6b0?si=cMakcKk2j-6EkUNG",
      ncert: "https://youtu.be/OuyVqUDBMFw?si=l1f-Nd-W1u9C0Yvp",
      pyq: "https://www.youtube.com/live/bRy47BeDC3s?si=hyzDWI-X47Si5yD7",
    },
    "Vector Algebra": {
      notes: "https://drive.google.com/file/d/1tcXqsDrvFPiMwY6EgrB2EzOU3p6d2osR/view?usp=drive_link",
      video: "https://www.youtube.com/live/U9hygs2gz7o?si=wf5eWA-UHVw2Flj1",
      qp: "https://www.youtube.com/live/MGLNsRbra1M?si=EUc_PTf0hr1KQRUh",
      ncert: "https://youtu.be/sZ-g9UwEZpo?si=lwzX0FkUR7DEWotc",
      pyq: "https://www.youtube.com/live/t-AzBO4GUY4?si=wHcYXXD7RGy_IoVn",
    },
    "Three Dimensional Geometry": {
      notes: "https://drive.google.com/file/d/1Qt2RGOoQnbfN0msLn-cp78R1LIjRCTsx/view?usp=drive_link",
      video: "https://www.youtube.com/live/muwJPe_lSqM?si=QSUtpA2-oD-TL36O",
      qp: "https://www.youtube.com/live/ST_HH5qIEKQ?si=TYIva7V73_hnUM1J",
      ncert: "https://youtu.be/OiN1mtPW9SM?si=rXWuHUEvr3UTVnWr",
      pyq: "https://www.youtube.com/live/M0pf5D1nUnI?si=XsmkVw5S90G3tlxZ",
    },
    "Linear Programming": {
      notes: "https://drive.google.com/file/d/1ryxEpU-vEwnmnycf2-bUc2qxqnejqfBA/view?usp=drive_link",
      video: "https://www.youtube.com/live/43XwDLPNE4o?si=dYoGH08yzywUBH0g",
      qp: "https://youtu.be/PpyQkoiRL_Q?si=9BgB0oPW9fxnbI8j",
      ncert: "https://youtu.be/zKqixCcKXC8?si=dAywtu1GJCtEs-3L",
      pyq: "https://youtu.be/rFT_hpkU_Vs?si=yFu7uVY5pnK3VljI",
    },
    "Probability": {
      notes: "https://drive.google.com/file/d/1JwlVvG2mbYqFB0UWfKpvaeGzwH_VD3b9/view?usp=drive_link",
      video: "https://youtu.be/_YJr2t_1NTU?si=kyLrI5vRaW4sblPW",
      qp: "https://www.youtube.com/live/_-bwoO6ayvk?si=DFy3deHguR1XRb-o",
      ncert: "https://youtu.be/jEKSxk3N8Mk?si=Vzp4XjDmGyI-HGa4",
      pyq: "https://www.youtube.com/live/gR5z1AfLT1M?si=lI0U63bhBKwks5jg",
    },
    "Expected Question -1": {
      qp : "https://www.youtube.com/live/eGzwhjYsQuI?si=deXy7LXK3VUK4p59",
      only: ["qpvideos"],
    },
    "Expected Question -2": {
      qp : "https://www.youtube.com/live/rU7w4lPRwyQ?si=6QnEIX64RPcJfC8M",
      only: ["qpvideos"],
    },
    "50 MCQs Practice": {
      qp : "https://www.youtube.com/live/ZPABSzHb9bk?si=n43E6JyzUlEt1iKf",
      only: ["qpvideos"],
    },
    "Integration Practice": {
      qp : "https://www.youtube.com/live/KxkngUnT8Ws?si=fgC25NX6SAJ8vq2E",
      only: ["qpvideos"],
    },
    "50 Expected Questions Practice": {
      qp : "https://www.youtube.com/live/9vYSyvT9ogg?si=a4e-q3qmQKtl5kZY",
      only: ["qpvideos"],
    },
    "BOOK Part -1 (MIQ+PYQs)": {
      qp : "https://www.youtube.com/live/BPiCpXpT7Yo?si=8QxIy6UpTJTH0pj8",
      only: ["qpvideos"],
    },
      "BOOK Part -2 (MIQ+PYQs)": {
      qp : "https://www.youtube.com/live/lNya0U0TMqs?si=xzvQivFV18wpxDjD",
      only: ["qpvideos"],
    },
    "case study practice -1": {
      qp : "https://www.youtube.com/live/kPpMAeFtS1o?si=F0XB9cATPnsdwl9p",
      only: ["qpvideos"],
    },
    " case study practice -2": {
      qp : "https://www.youtube.com/live/tt2jjvASZyU?si=c2M7HJbnAeDL1l44",
      only: ["qpvideos"],
    },
    "All Examples of Mathematics": {
      ncert: "https://youtube.com/playlist?list=PL8VYq471tmyIzvojV_Mqka2t_G4x9e1NN&si=fvkmQMmyF_a2ks0u",
      only: ["ncertv"],
    },
    "MATHEMATICS CH-1 NCERT SOLUTIONS": {
      ncert: "https://youtube.com/playlist?list=PL8VYq471tmyJXIiRvxjBAjjpsGHkTxRLz&si=y0a7gIVoiEt28aWO",
      only: ["ncertv"],
    },
      "MATHEMATICS CH-2 NCERT SOLUTIONS": {
      ncert: "https://youtube.com/playlist?list=PL8VYq471tmyLcbsjEHqsKiMiBd0AIQ-ht&si=3D_9raE7sqVU3AMQ",
      only: ["ncertv"],
    },
      "MATHEMATICS CH-3 NCERT SOLUTIONS": {
      ncert: "https://youtube.com/playlist?list=PL8VYq471tmyJ69b5uh3lAbS0h5LVqPjFY&si=B_A0UZhc_Jp7BG3Q",
      only: ["ncertv"],
    },
      "MATHEMATICS CH-4 NCERT SOLUTIONS": {
      ncert: "https://youtube.com/playlist?list=PL8VYq471tmyIdNNbxrCC7uCpYhT1gsBnY&si=0hgOzQ1sXMf9RTOl",
      only: ["ncertv"],
    },
      "MATHEMATICS CH-5 NCERT SOLUTIONS": {
      ncert: "https://youtube.com/playlist?list=PL8VYq471tmyJt41IZAtlQiRgESor6Qyeu&si=8kbvZgMHiQluMnxd",
      only: ["ncertv"],
    },
      "MATHEMATICS CH-6 NCERT SOLUTIONS": {
      ncert: "https://youtube.com/playlist?list=PL8VYq471tmyK9a6IKg06pM-fHk_8gK9Ip&si=5cWNGFETXLeFs93z",
      only: ["ncertv"],
    },
      "MATHEMATICS CH-7 NCERT SOLUTIONS": {
      ncert: "https://www.youtube.com/playlist?list=PL8VYq471tmyLqWVELV0RO1-amCAxageMg",
      only: ["ncertv"],
    },
      "MATHEMATICS CH-8 NCERT SOLUTIONS": {
      ncert: "https://www.youtube.com/playlist?list=PL8VYq471tmyLx3xx4VZmGUXZ9YWfsrVqT  ",
      only: ["ncertvideos"],
    },
    "MATHEMATICS CH-9 NCERT SOLUTIONS": {
      ncert: "https://www.youtube.com/playlist?list=PL8VYq471tmyL0ENf3u-Q-bjeRe0kMT6io",
      only: ["ncertv"],
        },
   "MATHEMATICS CH-10 NCERT SOLUTIONS": {
      ncert: "https://www.youtube.com/playlist?list=PL8VYq471tmyLipkateu7Mlsiu7DFEterB",
      only: ["ncertv"],
    },
    "MATHEMATICS CH-11 NCERT SOLUTIONS": {
      ncert: "https://www.youtube.com/playlist?list=PL8VYq471tmyLipkateu7Mlsiu7DFEterB",
      only: ["ncertv"],
    },
    "MATHEMATICS CH-12 NCERT SOLUTIONS": {
      ncert: "https://www.youtube.com/playlist?list=PL8VYq471tmyIFS4Q-adpnWxHxbrbNp5Fu",
      only: ["ncertv"],
    },
    "MATHEMATICS CH-13 NCERT SOLUTIONS": {
      ncert: "https://www.youtube.com/@nexaclasses",
      only: ["ncertv"],
    },
    "Most-Important-Topics": {
      notes: "/pdfs/most-important-topics-mathematics.pdf",
      only: ["notes"],
    },
  },
  // ──────────────────────────────────────────────────────────────────
  // 🧬 BIOLOGY  (used in: PCB)
  // ──────────────────────────────────────────────────────────────────
  Biology: {
    "Sexual Reproduction in Flowering Plants": {
      notes: "https://drive.google.com/file/d/1ebllgJVix_dmxmeweoIkhSOX7vKeFFlT/view?usp=drive_link",
      video: "https://www.youtube.com/live/bJyyUSEH_ao?si=zjGHF6ctngeF-H92",
      pyq: "https://youtu.be/XUOssNVcqec?si=BQhmznE1-rWa8s5C",
      ncert: "https://youtu.be/I_H2G_jdyiE?si=eGNMUV218otSdgh3",
      qp: "https://www.youtube.com/live/hiq06G3BaqY?si=_MInTyI9HvJvDsnb",
    },
    "Human Reproduction": {
      notes: "https://drive.google.com/file/d/1mp_7zBI55jVTKOhTpc3xFtl-1Qo8EknE/view?usp=drive_link",
      video: "https://www.youtube.com/live/zZ05EByJ9ts?si=SifmkAFVYW3YxOjk",
      pyq: "https://youtu.be/yMNGTzP9Huc?si=TJ_d5M09xyY1xFnh",
      ncert: "https://youtu.be/v2yDQAi8uVM?si=Vt6CthGi-vvRxiqn",
      qp: "https://www.youtube.com/live/sZXIlEDmOQY?si=2csxLetyIg1I8-F1",
    },
    "Reproductive Health": {
      notes: "https://drive.google.com/file/d/1QcCEDTN_g7p79K-pwsBMJ6Scux9cmOd-/view?usp=drive_link",
      video: "https://www.youtube.com/live/V1Y6R7ZZhOs?si=P9Q9moobsgQ7r9ca",
      pyq: "https://youtu.be/dyBZsUFxX0A?si=oTyN621ir-zjOKVe",
      ncert: "https://youtu.be/LyCJ7TgZKbk?si=i_oUJI-Q_93UHrGq",
      qp: "https://www.youtube.com/live/qLR3Wf_2z54?si=tzhI1eVM3yH2QzBf",
    },
    "Principles of Inheritance and Variation": {
      notes: "https://drive.google.com/file/d/1mWvpYkg1b5SwDwz3n7tfYhhMcEHPSEb-/view?usp=drive_link",
      video: "https://www.youtube.com/live/6azOeLIJT20?si=mWWmPuBB1dvx0zJK",
      pyq: "https://youtu.be/3byF8rNNpkg?si=1aeAMT8oU33lhBQ7",
      ncert: "https://youtu.be/xjI5wNrzc1c?si=7X_zOEnKeVv19C3m",
      qp: "https://www.youtube.com/live/9Yu0kcIHR-c?si=zdLpTj8w_1rN5Cbl",
    },
    "Molecular Basis of Inheritance": {
      notes: "https://drive.google.com/file/d/1sREnDFexj-1dlqMZEMWiIikGH0jD9Aou/view?usp=drive_link",
      video: "https://www.youtube.com/live/zhgxP1r7Ndk?si=10sOXrES9wWS3USt",
      pyq: "https://youtu.be/aWoP2wl9svI?si=lxAoh3JCVw_QaGzq",
      ncert: "https://youtu.be/qPYDA1XcpG8?si=pT49Cx789fyP6aQ9",
      qp: "https://www.youtube.com/live/4lVPTHq0IUw?si=wnf4ygTMf-y3Jxsd",
    },
    "Evolution": {
      notes: "https://drive.google.com/file/d/1TDSj0AFJ92HhVUlBMsRscDxk0cU_y8tu/view?usp=drive_link",
      video: "https://www.youtube.com/live/1UnEXcWpbaQ?si=uOqKrEUgpvBOnJUC",
      pyq: "https://youtu.be/Sefqv7rqB0g?si=rZjqsnXjfbt_If94",
      ncert: "https://youtu.be/tEprqPjHHHM?si=UT0WPckUVi7ia5Et",
      qp: "https://www.youtube.com/live/GFD3tGuU6Q8?si=j1Y4pEPaL-rh86xz",
    },
    "Human Health and Disease": {
      notes: "https://drive.google.com/file/d/16b-CPOB_DoR7WnJxdXXPV4WrtniNgiDN/view?usp=drive_link",
      video: "https://www.youtube.com/live/F8TPIH30tAQ?si=slC5RKd0OpwketH-",
      pyq: "https://youtu.be/RpmDrHvwMgM?si=BJ-fG8T08WwVYZOf",
      ncert: "https://youtu.be/xlMs5Ep9F34?si=RSaDWZppEmSbQxl6",
      qp: "https://www.youtube.com/live/_BjSWvntnBA?si=Lr5YZRjgIqxeDaBD",
    },
    "Microbes in Human Welfare": {
      notes: "https://drive.google.com/file/d/17nG6HkVoFOXPTgzfbzQPRgv-5IZWK_f9/view?usp=drive_link",
      video: "https://www.youtube.com/live/Z0P6lgBxEY8?si=FDsa9oSxhdLDjjwS",
      pyq: "https://youtu.be/8n2YU_AE-9g?si=EWH8R59WMzTTgba5",
      ncert: "https://youtu.be/LXI1W_5d7gs?si=RfxgFiM9is9km_4X",
      qp: "https://www.youtube.com/live/17rx7uJYnxk?si=HkKRof_Vpn0ApdY1",
    },
    "Biotechnology – Principles and Processes": {
      notes: "https://drive.google.com/file/d/1CT2bMujpJ3wypLRZ2HlC7bPRFv1vDRCL/view?usp=drive_link",
      video: "https://www.youtube.com/live/9Vkj16S_30A?si=dfRDeUz4_1Yn21Qc",
      pyq: "https://youtu.be/7LB6qxIesH8?si=bvpyQEpXwibFn42W",
      ncert: "https://youtu.be/3QZNoQZ6-cs?si=iig2Gelo53bsbTLW",
      qp: "https://www.youtube.com/live/6L-A2O0kgzA?si=IjfCRg6Kgv5NQI36",
    },
    "Biotechnology and its Applications": {
      notes: "https://drive.google.com/file/d/1LMna4k67T7ndAhpkyCWJTJzV3doeopIL/view?usp=drive_link",
      video: "https://www.youtube.com/live/ZVEEGaM7Hp0?si=SwuznzEQfSPvoIoR",
      pyq: "https://youtu.be/PNiUUTNUl70?si=IsEYvRzQBkeThnc_",
      ncert: "https://youtu.be/VJgrg3bjwAY?si=nJe11i6NeDY6N7M9",
      qp: "https://www.youtube.com/live/7M7uf6DHLBc?si=UA5uCLVb9eszc_W4",
    },
    "Organisms and Populations": {
      notes: "https://drive.google.com/file/d/1GGvEObZyqLwp0H_OSY9MdGW6e6Kpnv3y/view?usp=drive_link",
      video: "https://www.youtube.com/live/umdgi6r1sq4?si=fy94lXEnX-1m6tk0",
      pyq: "https://youtu.be/d7pcPYa8ctU?si=OHgiTtx4teEEQkSq",
      ncert: "https://youtu.be/ypPSJ8YM_Ss?si=f8h6XufX1AjrZWSa",
      qp: "https://www.youtube.com/live/sXWhZDIL5b0?si=CTPxlf0cMOB_Bsxa",
    },
    "Ecosystem": {
      notes: "https://drive.google.com/file/d/18Al-61V5sCtx2VpRkNdePqkP1bol23L6/view?usp=drive_link",
      video: "https://www.youtube.com/live/ia7IEW1FQ50?si=jS9y2zj_jCiYsw3M",
      pyq: "https://youtu.be/eZjVyilNI54?si=TD0imf0xlF7gNnce",
      ncert: "https://youtu.be/Gtn6l-J-QL0?si=tggPhI1KWqMIXTRg",
      qp: "https://www.youtube.com/live/lrPxGdZE-yI?si=WTBbdXK9TnLyHal2",
    },
    "Biodiversity and Conservation": {
      notes: "https://drive.google.com/file/d/1Qyw3NasdokRJBKMBhD0T8dgWLAndEThd/view?usp=drive_link",
      video: "https://www.youtube.com/live/bOFLd6EZy4g?si=1xG-joFGp2XxPjlq",
      pyq: "https://youtu.be/kbhrf-ZfABQ?si=X_agz5BjsgOyZHIw",
      ncert: "https://youtu.be/ANYiGVWS0G8?si=T0jDYY880cz_k-C9",
      qp: "https://www.youtube.com/live/E1YM5TUdHhs?si=wGNmnde9V25tmSQm",
    },
    "Important Questions Practice -1": {
      qp: "https://www.youtube.com/live/3AYHabXWx3c?si=Ll1lRCkZn4E8t7oF",
      only: ["qpvideos"],
    },
    "Important Questions Practice -2": {
      qp: "https://youtu.be/cQJJzWytXkU?si=TRuzukhJu-hAc0DY",
      only: ["qpvideos"],
  },
},

  // ──────────────────────────────────────────────────────────────────
  // 🏃 PHYSICAL EDUCATION  (used in: PCM + PCB + COMMERCE + ARTS)
  // ──────────────────────────────────────────────────────────────────
  "Physical Education": {
    "Management of Sports Events":               { notes: "https://drive.google.com/file/d/1pt6qL868Na_kkJkYTUMNVsUh_85qd1ls/view?usp=drive_link", video: "https://youtu.be/2-ctUq0Dqd0?si=iseXU9x1IDRJJRCX", qp: "https://www.youtube.com/live/3i2ZxwwBM6A?si=Nx4uA2QkE1g3NRRk", pyq: "https://drive.google.com/file/d/1aJ5dNgBs1xeR7DkW6MIY39QuI86BTcKZ/view?usp=drive_link" },
    "How to Draw Fixtures":                      { video: "https://youtu.be/Lakrx5dXGdY?si=-Z_lYQFuE5vzP52n", only: ["videos"] },
    "Childhood and Woman in Sports":             { notes: "https://drive.google.com/file/d/1jVvGzFSfTdDt8pAQ5_fJRy3R2-0Dw6SO/view?usp=drive_link", video: "https://youtu.be/xnIROTdRR3M?si=Y3Bb587dAU5Q2khn", qp: "https://www.youtube.com/live/lpHI3Wek0Bw?si=BhGIswvvcm_5LMf7", pyq: "https://drive.google.com/file/d/1xEx6bAGEAQULcvGyGHMTKckIo-iK0w5q/view?usp=drive_link" },
    "Yoga and Lifestyle":                        { notes: "https://drive.google.com/file/d/1oF2iLVuCKWoYwzIxAeM-gddifACXN-QC/view?usp=drive_link", video: "https://youtu.be/SFRbZaPdxyQ?si=crb3N2T1WF8Nq5_o", qp: "https://www.youtube.com/live/A61k-VrXRRc?si=G3kD_41HA108kwZP", pyq: "https://drive.google.com/file/d/1AWgWHrtmh6w9VCJ11KC20vH6B9cQ01dd/view?usp=drive_link" },
    "Asanas tricks":                             { video: "https://youtu.be/VZrdB0WaEsk?si=pgi-oxTYyaZCDEe6", only: ["videos"] },
    "Physical Education and Sports for CWSN":    { notes: "https://drive.google.com/file/d/13QYmM3mu306rVF0bZ8_f1lw7tROzbQ5h/view?usp=drive_link", video: "https://youtu.be/nJ7N9G_uBmA?si=XSe8ea6Zp0X0gWDj", qp: "https://www.youtube.com/live/QortN7BXqFI?si=xn37DsEF0g0tEi_0", pyq: "https://drive.google.com/file/d/1jPzWlvYuV4cE0EI2m9Pgt8VDf_H3gCuK/view?usp=drive_link" },
    "Sports and Nutrition":                      { notes: "https://drive.google.com/file/d/109pg4rwnl8hltkU7wHwbde27xdMK_maK/view?usp=drive_link", video: "https://youtu.be/M9qXRLKUqqg?si=2c4Ni1Qr3CLQYfZH", qp: "https://www.youtube.com/live/oyaPRy8kNhE?si=B-p_RiNLG9eUbA8L", pyq: "https://drive.google.com/file/d/1dcdUkbQ2RYvwr5k_9rjB2DDvSV58kL62/view?usp=drive_link" },
    "Test, Measurement and Evaluation":          { notes: "https://drive.google.com/file/d/1mIxmJc9GM2JAJwCGMRplFtXP7hgTlfNs/view?usp=drive_link", video: "https://youtu.be/VAeZwwcmyYo?si=1RIbGfQg5OLTWx23", qp: "https://www.youtube.com/live/LnVAYVNhSHE?si=5ch2dA3WxmJcmLXE", pyq: "https://drive.google.com/file/d/1ZbzCO_rYxjhZPNH1ER2nesX3_Cs9QSVW/view?usp=drive_link" },
    "Physiology and Injuries in Sports":         { notes: "https://drive.google.com/file/d/1GYs4aWILpXZ_evItm34Sr6KNNVmnZ8uD/view?usp=drive_link", video: "https://youtu.be/37W_rzWjW8M?si=H2kTz3u1WfuBlOP2", qp: "https://www.youtube.com/live/Gre1LekORoI?si=dFSd0AwxcJtmVKe2", pyq: "https://drive.google.com/file/d/1BJxv2uuO12XDfMg6_iPYQnReKOkhRdKp/view?usp=drive_link" },
    "Biomechanics and Sports":                   { notes: "https://drive.google.com/file/d/1GUGbhLiqkot_1FO9zkFO6Gli1VGdLDtm/view?usp=drive_link", video: "https://youtu.be/AOlhB8in5Z8?si=sJCST7mQn2kVcchm", qp: "https://www.youtube.com/live/wCXC18nVbZI?si=8HdRM8aQ7qqWn3Qz", pyq: "https://drive.google.com/file/d/1cU3inBKmgpX3ITEFqjKN8y3jNUuTbnsL/view?usp=drive_link" },
    "Psychology and Sports":                     { notes: "https://drive.google.com/file/d/1MeC9LupjZSm69PsBKgL11YoRhqRCdnan/view?usp=drive_link", video: "https://youtu.be/13e-sMhxf9k?si=cdGqDowlgjllVhlG", qp: "https://www.youtube.com/live/vA72fSKnsTs?si=HlOw6gUEu14T_N-x", pyq: "https://drive.google.com/file/d/1vuzes9tygpkZSsWLwcDQJoPQw_uGwx1z/view?usp=drive_link" },
    "Training in Sports":                        { notes: "https://drive.google.com/file/d/1KzO23D0pz3NDZ-XfhWm_qIy_G3p_-qFL/view?usp=drive_link", video: "https://youtu.be/fMIBtQ9WLUI?si=8KJN_MRi44wvoYRE", qp: "https://www.youtube.com/live/KYtDf9ObH8Q?si=j4n0isRqPId4wo_A", pyq: "https://drive.google.com/file/d/1WI2HdyOsEN3TPWJlGWeq_rcrJx8PIs08/view?usp=drive_link" },
    "Complete Physical Education Revision":      { video: "https://youtu.be/7r3I6l_azOQ?si=gGcYJXJcVT2OardK", only: ["videos"] },
    "Important Diagrams in Physical Education":  { video: "https://youtu.be/MAyVYY4AH_8?si=DSw-YQ6LHCINL7qY", only: ["videos"] },
    "100 EXPECTED QUESTIONS IN PHYSICAL EDUCATION": {
      qp: "https://youtu.be/d0ko_Q8gobs?si=teiNSVfU32K5U2eq",
      only: ["qpvideos"],
    },
  },

  // ──────────────────────────────────────────────────────────────────
  // 📝 ENGLISH CORE  (used in: PCM + PCB + COMMERCE + ARTS)
  // ──────────────────────────────────────────────────────────────────
  "English Core": {
    "The Last Lesson":                    { video: "https://youtu.be/-Fg8FgQY3_s?si=0tn58Lz45UzvkfgL" },
    "Lost Spring":                        { video: "https://youtu.be/yRXlL2hog4o?si=lnVQ7CLOTOV-LrJT" },
    "Deep Water":                         { video: "https://youtu.be/aovIogkMVzY?si=iBqFGjYEbF6dsH-U" },
    "The Rattrap":                        { video: "https://youtu.be/LSJGQKInU-g?si=ZT5MSR44LzG9IpIr" },
    "Indigo":                             { video: "https://youtu.be/Ttg_gmJoHeE?si=rR2qmaExBX9s2p7_" },
    "Poets and Pancakes":                 { video: "https://youtu.be/Sx3AsVyV6EM?si=FoFaxDsLQ5O8ySk7" },
    "The Interview":                      { video: "https://youtu.be/2arTYsLFKz4?si=Ln0HFux-FeKT6cj-" },
    "Going Places":                       { video: "https://youtu.be/wK7bu5YTRgM?si=aUqvaErQYi3idcpp" },
    "My Mother at Sixty-six":             { video: "https://youtu.be/P59o-P-51ZU?si=J_0y64vaCsw903go" },
    "Keeping Quiet":                      { video: "https://youtu.be/IR7TPBs-clo?si=nlTM2lvYCPb7yzOv" },
    "A Thing of Beauty":                  { video: "https://youtu.be/AF3RhK-dWh8?si=EFctqUHOHSy5LSil" },
    "A Roadside Stand":                   { video: "https://youtu.be/wb83yxsci68?si=BIrAeUZ4yYMQCwNB" },
    "Aunt Jennifer's Tigers":             { video: "https://youtu.be/G4UE2EfXP-o?si=pNroSYXJkBJk8wrz" },
    "The Third Level":                    { video: "https://youtu.be/UAYdy-eDWjk?si=PQuzmPlpMcJrK2-p" },
    "The Tiger King":                     { video: "https://youtu.be/CPU-EF2dgG8?si=zGlayxCpSzjDmny1" },
    "Journey to the End of the Earth":    { video: "https://youtu.be/tFbVG5QZQDQ?si=RaaWCvyhGCsbikP7" },
    "The Enemy":                          { video: "https://youtu.be/osCC4HRiy6Q?si=eu5qOSsXZrkcbmTB" },
    "On the Face of It":                  { video: "https://youtu.be/m9wkPx__Luw?si=z7I_uPUIoWGMCP4Z" },
    "Memories of Childhood":              { video: "https://youtu.be/JwA06gqoV8k?si=ze_01eOWkxhDqCP9" },
    "Flamingo (ALL CHAPTER REVISION)": {
      video: "https://youtu.be/XGSu4pP0cZk?si=wzSNpD9qUnmi6Q0P",
      only: ["videos"],
    },
      "VISTAS (ALL CHAPTER REVISION)": {
      video: "https://www.youtube.com/live/vUBHPt3kUmA?si=dKskrUP2GjK-WpKJ",
      only: ["videos"],
    },
    // ── Year-wise PYQs (add YouTube links below) ──
    "_pyqYears": {
      2014: "https://youtu.be/_gQpsLo3UOQ?si=F44dvxaxmX-psfdS",
      2015: "https://youtu.be/F4HSQ0-jysw?si=jshrDma9GbKp_M6z",
      2016: "https://youtu.be/BXHch72EbRU?si=PAtNHmq6HbhHxiP0",
      2017: "https://youtu.be/MZ6pBWFAW-4?si=V3KEERkDyZHUpyLN",
      2018: "https://youtu.be/3OOTHuQxl_Y?si=hytMjmFCBtUL7J70",
      2019: "https://youtu.be/LRZg02RMurE?si=9jkv-4V-N4loUe3r",
      2020: "https://youtu.be/qsEvJjCU7Ts?si=-cNmHyiudHcYhwir",
      2021: "https://youtu.be/rS87hiOfzgI?si=pr3bCN7gdFV_pt1_",
      2022: "https://youtu.be/p1zDSiiQz4c?si=iOfs2jB4LU_p6_VA",
      2023: "https://youtu.be/H8vzxCgr8qg?si=pYutnaAt6C4BkAXA",
      2024: "https://www.youtube.com/live/O5w_kiUzuQk?si=I7NckNuNjBXjvgkQ",
      only: ["_pyqOnly"],
    },
  },

  // ──────────────────────────────────────────────────────────────────
  // 💼 BUSINESS STUDIES  (used in: COMMERCE)
  // ──────────────────────────────────────────────────────────────────
  "Business Studies": {
    "Principles of Management":              { notes: "https://drive.google.com/file/d/1TYEu67MQbPwGvUGa2inKSP43ozUvppzV/view?usp=drive_link",  video: "https://youtu.be/pw0lzbGjpJ4?si=I3pMd0_cuKZ-Jj9L" },
    "Business Environment":                  { notes: "https://drive.google.com/file/d/1farloCaEiUZp5Eb04gB6rCszqtGL8vnA/view?usp=drive_link",      video: "https://youtu.be/-U7yGvZFgaw?si=g7cUcogavte7YWON" },
    "Planning":                              { notes: "https://drive.google.com/file/d/1QstfkT79Dgq6Pv-21SD50qkL6QZXiEuw/view?usp=drive_link",                  video: "https://youtu.be/WLHHUTKlBEs?si=7deHMcO3SQDurS0u" },
    "Organising":                            { notes: "https://drive.google.com/file/d/1FvZLhI0eQ6KVlRLXaPfR_kaVoLZJ7Wtx/view?usp=drive_link",                video: "https://youtu.be/U4Vl5yt6EqE?si=ukHVlCMEFFqfcOH3" },
    "Staffing":                              { notes: "https://drive.google.com/file/d/1fkK8rpQkrOGGZ01Nio5lnt63yYCQYpCu/view?usp=drive_link",                  video: "https://youtu.be/sHwVN1qjr1A?si=JT1SrSAmVUnLasn9" },
    "Directing":                             { notes: "https://drive.google.com/file/d/1uMQbFjW77xQ1dvcjdAJOpNk9ZUs-Jl-8/view?usp=drive_link",                 video: "https://youtu.be/UiWzKjypu1k?si=4mKjBWywqAViQ52g" },
    "Controlling":                           { notes: "https://drive.google.com/file/d/1g1xRK_zaZMu-vT3v2umqnEsATig9feBx/view?usp=drive_link",               video: "https://youtu.be/KS2Q1koTdxs?si=ftC2a79OTsOJkrR_" },
    "Financial Management":                  { notes: "https://drive.google.com/file/d/14Zbr3imEWTQSOcYBnDrlYWjivlUv-IG7/view?usp=drive_link",      video: "https://youtu.be/n_adci-plI0?si=ivI2-7RA57bk3o9L" },
    "Financial Markets":                     { notes: "https://drive.google.com/file/d/14nn_HktA9XMnyC9vOzEK1_n8sVSBXFmw/view?usp=drive_link",         video: "https://youtu.be/9MBQiVsy-9Q?si=yTomeWEVWoLf8oFi" },
    "Marketing Management":                  { notes: "https://drive.google.com/file/d/1XgPJNVGCevpALfuo8wlOpCObMDp7kxVn/view?usp=drive_link",      video: "https://youtu.be/8SGG8gtxAgQ?si=Jce7Bplky7Sipbvk" },
    "Consumer Protection":                   { notes: "https://drive.google.com/file/d/1CWPDY4YHUqnZs7a88oLqDq1jChFNIHxI/view?usp=drive_link",       video: "https://youtu.be/8457MJBvbv4?si=r9LNjIKvKpXaeJ5O" },
    " All in One Revision": { 
      video: "https://youtube.com/playlist?list=PLVLoWQFkZbhXC-_7weYixjSQrsqlUv3GP&si=lzp_rD0LtBYxK8co",
      only: ["videos"],
    },
  },

  // ──────────────────────────────────────────────────────────────────
  // 🧾 ACCOUNTANCY  (used in: COMMERCE)
  // ──────────────────────────────────────────────────────────────────
  Accountancy: {
    "Accounting for Partnership Firms – Fundamentals":               { notes: "https://drive.google.com/file/d/1QE95G_2RlNcZfr9rhNasDSw77r0uSloB/view?usp=drive_link",                            video: "https://www.youtube.com/live/aorIvpoHYG4?si=84amICrB6cLSYnGG" },
    "Reconstitution of Partnership – Admission of a Partner":        { notes: "https://drive.google.com/file/d/112YZgEWKJ1IO6b5NjbPQrOZ0tmq_2H4q/view?usp=drive_link",        video: "https://www.youtube.com/live/Pv5limSZCCc?si=uHFMDxJqeFrIXmzj" },
    "Reconstitution of Partnership – Retirement/Death of a Partner": { notes: "https://drive.google.com/file/d/1PikhrpbSFyQ3nbexPQBNxfewglp2DTNg/view?usp=drive_link", video: "https://www.youtube.com/live/U-8T7nYpAT4?si=dTRMn8WLL0I_HwBi" },
    "Dissolution of Partnership Firm":                               { notes: "https://drive.google.com/file/d/1BH30l0bZ0hS6zGuzWBQQ4VPo7dVemgNR/view?usp=drive_link",                             video: "https://www.youtube.com/live/UbhFqRUoIUc?si=qsVOyjCbuJJeXr5q" },
    "Accounting for Share Capital":                                  { notes: "https://drive.google.com/file/d/13v2Btp-SZrMFOf-T_DHqWy-pywe1i_az/view?usp=drive_link",                                video: "https://www.youtube.com/live/jVxRYLIiCeg?si=Fmi5nsCsrOtZmwnR" },
    "Issue and Redemption of Debentures":                            { notes: "https://drive.google.com/file/d/1aQhEgkEHs2NKOUGnAVmindupwzaNxYtx/view?usp=drive_link",                          video: "https://www.youtube.com/live/jVxRYLIiCeg?si=_0Q9lAQ6205SB7KZ" },
    "Financial Statements of a Company":                             { notes: "https://drive.google.com/file/d/1aFrvBIeNxBGJD4F6CF_aW2m31AO9Wb1P/view?usp=drive_link",                           video: "https://www.youtube.com/live/LZBr3ALm5Pg?si=8WwDS8w47du2hVUj" },
    "Analysis of Financial Statements":                              { notes: "https://drive.google.com/file/d/1h7dVqwzQLvLVcYoanG9X5QijhQnfAL8O/view?usp=drive_link",                            video: "https://www.youtube.com/live/LZBr3ALm5Pg?si=9WOJHVEEKViZ9ddW" },
    "Accounting Ratios":                                             { notes: "https://drive.google.com/file/d/1cU6j-X3b0BqZB5k2Fue1m1_uEJnSoe30/view?usp=drive_link",                                           video: "https://www.youtube.com/live/LB302TBlz6I?si=M437xNJZWkda327B" },
    "Cash Flow Statement":                                           { notes: "https://drive.google.com/file/d/18pKZ90SIqvSU3e67Ig23pPWvpIlSGd6P/view?usp=drive_link",                                         video: "https://www.youtube.com/live/C80cP1OBSLA?si=gMxdF_bXaY6PSgbO" },
  },

  // ──────────────────────────────────────────────────────────────────
  // 📈 ECONOMICS  (used in: COMMERCE)
  // ──────────────────────────────────────────────────────────────────
  Economics: {
    "Introduction to macroeconomics":                         { notes: "https://drive.google.com/file/d/16U4_HMZ586-qjGZCN1XBSNnY9trUoCk9/view?usp=drive_link",        video: "https://youtu.be/jTbbaBazcXw?si=L1qJ_NgLou4NJ3yu", },
    "National Income Accounting":                             { notes: "https://drive.google.com/file/d/1kpsR9fGaj0Ttx3tRwss1gIauswKHT-UZ/view?usp=drive_link",            video: "https://youtu.be/d58QXVB-YGg?si=MrRLuam0lWNNydkR", },
    "National Income Accounting (NUMERICALS)":                { video: "https://www.youtube.com/live/jD7XLR4Q1Uw?si=JA8e7AT-gcst69Jy", only: ["video"] },
    "Money and Banking":                                      { notes: "https://drive.google.com/file/d/1Y56g7zJb93Wi6o71qR4KFH02m9qAIbEH/view?usp=drive_link",                      video: "https://youtu.be/nSuRqiF0wRw?si=ZrGu4KATtbPvRq0v", },
    "Determination of Income and Employment":                 { notes: "https://drive.google.com/file/d/1UK-eqNovrA52l1SC_aQGxpwgpjmt36du/view?usp=drive_link", video: "https://youtu.be/UsvjLGaMSTQ?si=vtEHNQzjI-rbQbud", },
    "Determination of Income and Employment (NUMERICALS)":    { video: "https://www.youtube.com/live/CjMDdeBWhkU?si=fuWUfBenQIJh9Sym", only: ["video"] },
    "Government Budget and the Economy":                      { notes: "https://drive.google.com/file/d/11pgtjv00XQjeBOZgX2JgQq-VBXYyu1tP/view?usp=drive_link",      video: "https://youtu.be/Jr_rj574Z4Y?si=6_0-eTeKBZlWSJm2", },
    "Balance of Payments":                                    { notes: "https://drive.google.com/file/d/1-yFmPQ1GzIyTxanooSX5CixBk8M-3LpF/view?usp=drive_link",                    video: "https://youtu.be/126qVhu4HQ0?si=4JrqYLijxjZoPq0I", },
    "Indian Economy on the Eve of Independence":              { notes: "https://drive.google.com/file/d/1yHjHOotg8OgwZHvW4zZAZckfDFtuTRAe/view?usp=drive_link", video: "https://youtu.be/U2PeeXc_Ado?si=8EzjHMZFfgCMu5Nk", },
    "Indian Economy 1950-1990":                               { notes: "https://drive.google.com/file/d/1a4MLIxZLg9W1X6IS_1Xf34mqFTTPjLD_/view?usp=drive_link",                  video: "https://youtu.be/apcJr30Hxz0?si=rJnYGydzcaVYzGkc", },
    "Economic Reforms Since 1991":                            { notes: "https://drive.google.com/file/d/1bZPgQf2bVNOBFkzjx77Z2vbV2LylhIoH/view?usp=drive_link",                video: "https://youtu.be/_GkpjNB4FVo?si=2rTmmMp92WBcsTq7", },
    "Current Challenges Facing the Indian Economy":           { notes: "https://drive.google.com/file/d/10s58ryOKNEf4t8tg1yaYSa6ximcxpP_1/view?usp=drive_link", video: "https://youtube.com/playlist?list=PLFOZ-AyrgopBxgMPJfCEjkUOXVMMwKRSn&si=R_d5krRX4k5G-opK", },
    "Development Experience of India":                        { notes: "https://drive.google.com/file/d/1wp_BRSvQw8fwG_I157HtsUH1qmfbQMK2/view?usp=drive_link", video: "https://youtu.be/FCRi2V0awTA?si=2uQVievAEsruee7n", },
  },

  // ──────────────────────────────────────────────────────────────────
  // 🏛️ HISTORY  (used in: ARTS)
  // ──────────────────────────────────────────────────────────────────
  History: {
    "Bricks, Beads and Bones":                           { notes: "https://drive.google.com/file/d/1XG_IBEQgw4ZqwmRP-F0ud20jr6OGRHMv/view?usp=drive_link", video: "https://www.youtube.com/live/tvhfXeT2O3I?si=tQpHELMWATguwegZ" },
    "Kings, Farmers and Towns":                          { notes: "https://drive.google.com/file/d/1dKcxWr1xeJE6LuICvAihulIGKU37P2jg/view?usp=drive_link", video: "https://www.youtube.com/live/aJyyXLDanDo?si=oyGj-VSwfROR61CZ" },
    "Kinship, Caste and Class":                          { notes: "https://drive.google.com/file/d/1AwHShnIRFdLzNIfxKAvEG4uktC7HHD2h/view?usp=drive_link", video: "https://www.youtube.com/live/53X_9u1rTc0?si=OsjFsOMyQHxmCeOp" },
    "Thinkers, Beliefs and Buildings":                   { notes: "https://drive.google.com/file/d/1QHkh7pKYyisnUvngcfSOZipsAL59r6nZ/view?usp=drive_link", video: "https://www.youtube.com/live/dTVb1FqKcN8?si=Jx4AezwS8WkB2nxv" },
    "Through the Eyes of Travellers":                    { notes: "https://drive.google.com/file/d/1E-U9EOtZPUWwpD3JRoHl24fYCy5TwQdn/view?usp=drive_link", video: "https://www.youtube.com/live/ZKXhn1oiqic?si=clx8F4AJyDk7RBhS" },
    "Bhakti-Sufi Traditions":                            { notes: "https://drive.google.com/file/d/1Q1XPVdKNUCTjMxoBfMs88XCuV7EB9ptx/view?usp=drive_link", video: "https://www.youtube.com/live/4lAEF9hlZhQ?si=V9uZEDFFy-eA0Gvf" },
    "An Imperial Capital – Vijayanagara":                { notes: "https://drive.google.com/file/d/1eUBpOvT_ByK9lgPpf582uqBswmBKNecs/view?usp=drive_link", video: "https://www.youtube.com/live/XYk8qxH1D4Q?si=tYD1pw3a54ZipfOQ" },
    "Peasants, Zamindars and the State":                 { notes: "https://drive.google.com/file/d/17ePJ8_Zp-OVjuudYZtKBUebd5uTaMFD1/view?usp=drive_link", video: "https://www.youtube.com/live/PZtAxPK-9Vo?si=alClfxg9cEkEpOer" },
    "Colonialism and the Countryside":                   { notes: "https://drive.google.com/file/d/14sPq5d9ngWXbOyjcHoEKz6d8Tb_Hm0TY/view?usp=drive_link", video: "https://www.youtube.com/live/pwK-pwMtko4?si=G8QRoBUKZa1NftdC" },
    "Rebels and the Raj":                                { notes: "https://drive.google.com/file/d/1qDqNuXxv86nyaJuLUsv6YDIB4htGaGuW/view?usp=drive_link", video: "https://www.youtube.com/live/dc9lREwAgTc?si=lIFsEFJwbWvy7MIZ" },
    "Mahatma Gandhi and the Nationalist Movement":       { notes: "https://drive.google.com/file/d/1muvr_1C5Mx2Cz25eWIn_LvZb7-fXfnks/view?usp=drive_link", video: "https://www.youtube.com/live/WEXecA77Amk?si=PECkpDIoaFqsxz4w" },
    "Framing the Constitution":                          { notes: "https://drive.google.com/file/d/1n2nVOUw1s3d4EOAV2KJ5jyUgUtrMOQ7Z/view?usp=drive_link", video: "https://www.youtube.com/live/Duf6KjrXqGI?si=fdKLRlbui1mx32BU=" },
  },

  // ──────────────────────────────────────────────────────────────────
  // 🌍 GEOGRAPHY  (used in: ARTS)
  // ──────────────────────────────────────────────────────────────────
  Geography: {
    "Human Geography – Nature and Scope":                         { notes: "https://drive.google.com/file/d/1HgMj3YdK9tGn4cWT4Y_jbUXdw1fizxlt/view?usp=drive_link",   video: "https://www.youtube.com/live/w9uD7Ar5nOk?si=gw2bgUWkxDOlOg1i", qp: null, ncert: null, pyq: {} },
    "The World Population":                                       { notes: "https://drive.google.com/file/d/1MLlVbmtkyboEis970WTGNWhBeZS0ZuBe/view?usp=drive_link",               video: "https://www.youtube.com/live/LX8rxULzMso?si=eSswocM0R0WzEQBv", qp: null, ncert: null, pyq: {} },
    "Human Development":                                          { notes: "https://drive.google.com/file/d/1rDNPjgThcgeDFwxauTyJTlsRiU4k_zMk/view?usp=drive_link",                  video: "https://www.youtube.com/live/98rpOThILGs?si=T6TSLsJ5hJK5Idb1", qp: null, ncert: null, pyq: {} },
    "Primary Activities":                                         { notes: "https://drive.google.com/file/d/1usTwT-DNs9sHmwUP_dQfrv9QVSEYbnqT/view?usp=drive_link",                 video: "https://www.youtube.com/live/T0ngHlwaWpg?si=62aj6iAgviAHJXCK", qp: null, ncert: null, pyq: {} },
    "Secondary Activities":                                       { notes: "https://drive.google.com/file/d/1KXys3nSBP_YmlDMLFfr0bk3Zk2qMFvwj/view?usp=drive_link",               video: "https://www.youtube.com/live/JkptvC0iqrg?si=g_uuayxjYr48YJR3", qp: null, ncert: null, pyq: {} },
    "Tertiary and Quaternary Activities":                         { notes: "https://drive.google.com/file/d/1khWkDruSflpjHCzil69GLytvobNEVZM2/view?usp=drive_link", video: "https://www.youtube.com/live/jR-93lI74_s?si=NnN4mUoFiITH-QGt", qp: null, ncert: null, pyq: {} },
    "Transport and Communication":                                { notes: "https://drive.google.com/file/d/12BYY1ZGLUH3ADCdQMvW6sHON2DdlMijX/view?usp=drive_link",        video: "https://www.youtube.com/live/QLYJmeciwoA?si=L1WaQJFWSBOn49bi", qp: null, ncert: null, pyq: {} },
    "International Trade":                                        { notes: "https://drive.google.com/file/d/1czY-e6j02twzT7w6EwGgGgphKP7NDOSZ/view?usp=drive_link",                video: "https://www.youtube.com/live/rdzMvFw6ULY?si=oTcXby_BFXKTNxnk", qp: null, ncert: null, pyq: {} },
    "Human Settlements":                                          { notes: "https://drive.google.com/file/d/1PPu4RUNPn7hxUj7bD9nP38AlAeGraVkJ/view?usp=drive_link",                  video: "https://www.youtube.com/live/xlpOteCJjVE?si=Nv5gDnZYnE7Odmo0", qp: null, ncert: null, pyq: {} },
    "Population – Distribution, Density, Growth and Composition": { notes: "https://drive.google.com/file/d/1XFMhKKTn_HrCKxDSvgNlyghvn7_rZAYH/view?usp=drive_link", video: "https://www.youtube.com/live/75CpOVxQg3A?si=q1OP9k2-Lr8UDxhh", qp: null, ncert: null, pyq: {} },
    "Land Resources and Agriculture":                             { notes: "https://drive.google.com/file/d/1T8MCSXwp1T3DIpdw7o49N9YtUKKt9Hd-/view?usp=drive_link",     video: "https://www.youtube.com/live/jg341vp4otc?si=_d9OeAHkXTrqYpKx", qp: null, ncert: null, pyq: {} },
    "Water Resources":                                            { notes: "https://drive.google.com/file/d/1mYdvDvMFvmmMTo4-f0xh16fX6tX0OQOI/view?usp=drive_link",                    video: "https://www.youtube.com/live/JD2olBX6HGM?si=qLic5fCi2nM26bKE", qp: null, ncert: null, pyq: {} },
    "Mineral and Energy Resources":                               { notes: "https://drive.google.com/file/d/1mMfNhlZnncSe40SS3jWfYEThOMcVaAoF/view?usp=drive_link",       video: "https://www.youtube.com/live/BFzgLMKz3h0?si=LOy9YeddefE_V3uL", qp: null, ncert: null, pyq: {} },
    "Planning and Sustainable Development":                       { notes: "https://drive.google.com/file/d/1vWmXr4G4jKb7Bd61g-j_IO0RGZzZezbB/view?usp=drive_link",        video: "https://www.youtube.com/live/yUM7RvzrUz4?si=rOc0RqaD5WbUG1in", qp: null, ncert: null, pyq: {} },
    "Geographical Perspective on Selected Issues":                { notes: "https://drive.google.com/file/d/1_KKOaGm_C2-LFF0H9eBplnl8znTSum_z/view?usp=drive_link", video: "https://www.youtube.com/live/ZVaUssFBZEY?si=w8Wxq8VqS7XOjMC2", qp: null, ncert: null, pyq: {} },
  },

  // ──────────────────────────────────────────────────────────────────
  // ⚖️ POLITICAL SCIENCE  (used in: ARTS)
  // ──────────────────────────────────────────────────────────────────
  "Political Science": {
    "Challenges of Nation-Building":                 { notes: "https://drive.google.com/file/d/10h5anuo_5WewX4Cz5q1uH8wRTH0IkVya/view?usp=drive_link", video: "https://www.youtube.com/live/QbimSZe-1zM?si=mcteOjgdbKCsTuKk", qp: null, ncert: null, pyq: {} },
    "Era of One-Party Dominance":                    { notes: "https://drive.google.com/file/d/1vdjfRGG3K_N2IO9gb3_E-ujcNuzJVspu/view?usp=drive_link", video: "https://www.youtube.com/live/adPAuGmQnms?si=hfXI9z3egtXaWp8e", qp: null, ncert: null, pyq: {} },
    "Politics of Planned Development":               { notes: "https://drive.google.com/file/d/1lfAdOqitVpAyiJZXMNPb_Edu-Zt83Siy/view?usp=drive_link", video: "https://www.youtube.com/live/AlEnwPyS81w?si=GP4lsQRRmblrwCsj", qp: null, ncert: null, pyq: {} },
    "India's External Relations":                    { notes: "https://drive.google.com/file/d/1XxPGLl18Jk7y27JCkIYj0-H36CgQHIwM/view?usp=drive_link", video: "https://www.youtube.com/live/jxgfinx8o6A?si=8aINjYsQs03IyWAv", qp: null, ncert: null, pyq: {} },
    "Challenges to the Congress System":             { notes: "https://drive.google.com/file/d/1E8vgacptDdLt_Ja0kx3SErQ6ushP_N-4/view?usp=drive_link", video: "https://www.youtube.com/live/P0E85IILzV4?si=9HRK98PXa8thvZPz", qp: null, ncert: null, pyq: {} },
    "Crisis of the Democratic Order":                { notes: "https://drive.google.com/file/d/1OZKWC6vH3yzlqnS88oVCWBkWyoOOwljU/view?usp=drive_link", video: "https://www.youtube.com/live/gz39kRss2Y0?si=vDcCMa3UkbLdc2SI", qp: null, ncert: null, pyq: {} },
    "Regional Aspirations":                          { notes: "https://drive.google.com/file/d/1bRFq9QPGY5EJsdXLEMtxx4390RBKAtz5/view?usp=drive_link", video: "https://www.youtube.com/live/bdsr0sZ5jQ0?si=bz2z6CT9ZNLBCkV0", qp: null, ncert: null, pyq: {} },
    "Recent Developments in Indian Politics":        { notes: "https://drive.google.com/file/d/1SWfx6egTrRGu_rIl0GMl5vWFGfEimGvU/view?usp=drive_link", video: "https://www.youtube.com/live/h9SFpS8FDN4?si=1xdb6E246QNZb7_2", qp: null, ncert: null, pyq: {} },
    "The End of Bipolarity":                         { notes: "https://drive.google.com/file/d/1_jRYyaoBLCvWJqOjwIriaWBLn7SyCUNy/view?usp=drive_link", video: "https://www.youtube.com/live/wwI9MUkPvuE?si=EJ37BXvrtNU6G0RN", qp: null, ncert: null, pyq: {} },
    "Contemporary Centers of Power":                 { notes: "https://drive.google.com/file/d/1OZx0MYHltxEaPTFsRJ7Bj3tqv_mVSV56/view?usp=drive_link", video: "https://www.youtube.com/live/YCM-tMf5yck?si=Hecu8xSYJUGDKpig", qp: null, ncert: null, pyq: {} },
    "International Organisations":                   { notes: "https://drive.google.com/file/d/14gDLhJzmeRz5Qd7n1kAsdw0GFLu2Y9CH/view?usp=drive_link", video: "https://www.youtube.com/live/FN_gOE9E_zk?si=iFVGnXIA_AIq7cTG", qp: null, ncert: null, pyq: {} },
    "Contemporary South Asia":                       { notes: "https://drive.google.com/file/d/1_vawhl6KYIlIZpTVdp_bQ7kY1dnEkU6a/view?usp=drive_link", video: "https://www.youtube.com/live/HYzg_ygiDyI?si=oMZ9DwmvEI5N36-E", qp: null, ncert: null, pyq: {} },
    "Security in the Contemporary World":            { notes: "https://drive.google.com/file/d/1cnzV_9amO5w8aKAQIFQjO7qkoeBPvipp/view?usp=drive_link", video: "https://www.youtube.com/live/BrFjxTSnAEg?si=XJH5Gb3bObVCS7z_", qp: null, ncert: null, pyq: {} },
    "Environment and Natural Resources":             { notes: "https://drive.google.com/file/d/1d4wjqMjb1hXoaZbTiGFXHNubVpVngXtX/view?usp=drive_link", video: "https://www.youtube.com/live/YZt5E-wqy3U?si=g_GRZUCSWSgmg_MJ", qp: null, ncert: null, pyq: {} },
  },

  // ──────────────────────────────────────────────────────────────────
  // 👥 SOCIOLOGY  (used in: ARTS)
  // ──────────────────────────────────────────────────────────────────
  Sociology: {
    "Complete Sociology PlayList ":             { video: "https://youtube.com/playlist?list=PLVLoWQFkZbhWIQPule0WqYd31prGXLana&si=UnuBgeAGylJCvOSN", only: ["videos"] },
  },
  Psychology:{
    "Complete Psychology PlayList ":             { video: "https://youtube.com/playlist?list=PLVLoWQFkZbhXOGREUvTDsMJIgqBcAxnvn&si=1DTQiNL_MqlEcWsl", only: ["videos"] },
  },

};

// ══════════════════════════════════════════════════════════════════
//  📚 BOOK REFERENCES  — replace null with PDF links
// ══════════════════════════════════════════════════════════════════
const BOOK_REFS = {
  // ── PHYSICS ──
  Physics: [
    { title: "THE CATALYST PHYSICS",             icon: "⚡",   pdf: "https://drive.google.com/file/d/1m_HaesgYtVCaHIbLzvehfF2M7tqVhM7u/view?usp=drive_link" },
    { title: "Arihant NCERT Examplar Physics",   icon: "⚡",   pdf: "https://drive.google.com/file/d/1swEnNQmhSFP9dtTLZIJNbBNVMdjpSmUU/view?usp=drive_link" },
    { title: "Formula BookLet ",                 icon: "⚡",   pdf: "https://drive.google.com/file/d/1uJ5FMuJb-XlUXeDd3_vHXgTvwOAi9HQP/view?usp=drive_link" },
  ],
  // ── CHEMISTRY ──
  Chemistry: [
    { title: "THE CATALYST CHEMISTRY",           icon: "🧪", pdf: "https://drive.google.com/file/d/1GXDbDjZ9MD_0kM1qJi8wTUDi0iGAKNOe/view?usp=drive_link" },
    { title: "Arihant NCERT Examplar Chemistry", icon: "🧪", pdf: "https://drive.google.com/file/d/1ugH7n_A8-olPf9gYl92oJxA5ajdjtpat/view?usp=drive_link" },
    { title: "Formula BookLet",                  icon: "🧪", pdf: "https://drive.google.com/file/d/1ZgarDsUcrzKrq05KJ6Xi1dgbvUw5oLG6/view?usp=drive_link" },
    { title: "All Name Reaction",                icon: "🧪", pdf: "https://drive.google.com/file/d/1eO_HAlrKGpaOy9iw450ZpNE6sLvKHPud/view?usp=drive_link" },
  ],
  // ── MATHEMATICS ──
  Mathematics: [
    { title: "THE CATALYST MATHEMATICS",       icon: "📐",  pdf: "https://drive.google.com/file/d/17Jc40u6NjChTWx4eihx2838FCudKuT7Z/view?usp=drive_link" },
    { title: "Formula BookLet",                icon: "📐",  pdf: "https://drive.google.com/file/d/1NdtXWutt8-GCQ5Frw52A_WzxfgqEcG7f/view?usp=drive_link" },
    { title: "RD SHARMA MATHEMATICS VOL. 1",   icon: "📐",  pdf: "https://www.scribd.com/document/530968092/RD-Sharma-XII-Vol-1-Fixed" },
    { title: "RD SHARMA MATHEMATICS VOL. 2",   icon: "📐",  pdf: "https://drive.google.com/file/d/1rCoLUL4sJGZeOKelZT5tVfiOPySC0zrc/view?usp=drive_link" },

  ],
  // ── BIOLOGY ──
  Biology: [
    { title: "Arihant NCERT Examplar BIOLOGY", icon: "🧬", pdf: "https://drive.google.com/file/d/1Wly2JuVrX6arqoPSQBtLKkVUz3WFJ_gK/view?usp=drive_link" },
    { title: "Sample Question Papers",         icon: "🧬", pdf: "https://drive.google.com/file/d/1oJtP1_ur13xekXk3S4NkAgRB00FIN8Lb/view?usp=drive_link" },
    { title: "Repeated Questions",             icon: "🧬", pdf: "https://drive.google.com/file/d/1KctGyEJFK4e3Q5r-juNWFw6mZ6Z8c_wn/view?usp=drive_link" },
  ],
  // ── BUSINESS STUDIES ──
  "Business Studies": [
    { title: "Poonam Gandhi ",               icon: "💼", pdf: "https://drive.google.com/file/d/1G0BDTfSUlbFKrV2IcAF8--A13KRrz8Eq/view?usp=drive_link" },
    { title: "PW Text Book",                 icon: "💼", pdf: "https://drive.google.com/file/d/1Legyv62sFDpnmcUnH-VR6KkO7G0gBNMp/view?usp=drive_link" },
    { title: "Subhash Dey Part-A",           icon: "💼", pdf: "https://drive.google.com/file/d/1AqnWK9pBqte3D3kX6idLsDbih37hXg_v/view?usp=drive_link" },
    { title: "Subhash Dey Part-B",           icon: "💼", pdf: "https://drive.google.com/file/d/13IOfw-3AuBUa3_jNKaPi5kjz_cvnC_pp/view?usp=drive_link" },
    { title: "Gaurav Jain BUSINESS STUDIES", icon: "💼", pdf: "https://drive.google.com/file/d/1cBHIoHEEbowAmcau33N7Z8_i6NzrDeXm/view?usp=drive_link"  }
  ],
  // ── ACCOUNTANCY ──
  Accountancy: [
    { title: "PW Text Book",            icon: "🧾", pdf: "https://drive.google.com/file/d/1UJyd4f7EyWxlSfcyREGuYuThbAs9KBpj/view?usp=drive_link" },
  ],
  // ── PHYSICAL EDUCATION ──
  "Physical Education": [
    { title: "Physical Education Book",   icon: "🏃", pdf: "https://drive.google.com/file/d/1S26qfne4IsZwjvSsJ9a5XSTwG2Rh7g2-/view?usp=drive_link" },
  ],
};

// ═══════════════════════════════════════════════════════════════════
//  INTERNAL — Chapter list derived from CONTENT (no need to edit)
// ═══════════════════════════════════════════════════════════════════
const ALL_CHAPTERS = Object.fromEntries(
  Object.entries(CONTENT).map(([sub, chaps]) => [sub, Object.keys(chaps)])
);
// Legacy alias (used where no feature filtering is needed)
const CHAPTERS = ALL_CHAPTERS;

// Returns chapters filtered by the `only` restriction.
// Chapters without an `only` array are always included (main chapters).
// Chapters WITH an `only` array are included only if `feature` is listed.
const getChaptersForFeature = (subject, feature) => {
  const allChaps = ALL_CHAPTERS[subject] || [];
  return allChaps.filter(ch => {
    const entry = CONTENT[subject]?.[ch];
    if (!entry || !entry.only) return true;   // main chapter → always show
    return entry.only.includes(feature);       // restricted → show only if matched
  });
};

// ── STREAM → SUBJECTS mapping ───────────────────────────────────────
const STREAMS = {
  PCM: {
    label: "PCM", fullName: "Physics · Chemistry · Mathematics · Physical Education · English Core",
    icon: "⚛️", color: "#6c63ff", light: "#ede9ff",
    gradient: "linear-gradient(135deg,#6c63ff,#a29bfe)",
    subjects: ["Physics","Chemistry","Mathematics","Physical Education","English Core"],
    featureSet: "full",
  },
  PCB: {
    label: "PCB", fullName: "Physics · Chemistry · Biology · Physical Education · English Core",
    icon: "🧬", color: "#00b894", light: "#e0fff5",
    gradient: "linear-gradient(135deg,#00b894,#55efc4)",
    subjects: ["Physics","Chemistry","Biology","Physical Education","English Core"],
    featureSet: "full",
  },
  COMMERCE: {
    label: "Commerce", fullName: "Business · Accounts · Economics · Mathematics · Physical Education · English Core",
    icon: "📊", color: "#e17055", light: "#fff0ec",
    gradient: "linear-gradient(135deg,#e17055,#fd79a8)",
    subjects: ["Business Studies","Accountancy","Economics","Mathematics","Physical Education","English Core"],
    featureSet: "commerce",
  },
  ARTS: {
    label: "Arts / Humanities", fullName: "History · Geography · Political Science · Sociology · Psychology · English Core · Physical Education",
    icon: "🎨", color: "#fdcb6e", light: "#fff9ec",
    gradient: "linear-gradient(135deg,#fdcb6e,#e17055)",
    subjects: ["History","Geography","Political Science","Sociology","Psychology","English Core","Physical Education"],
    featureSet: "arts",
  },
};

// ── SUBJECT META ─────────────────────────────────────────────────────
const SUBJECT_META = {
  Physics:             { icon:"⚡", color:"#6c63ff" },
  Chemistry:           { icon:"🧪", color:"#e17055" },
  Mathematics:         { icon:"📐", color:"#00b894" },
  Biology:             { icon:"🧬", color:"#00cec9" },
  "Physical Education":{ icon:"🏃", color:"#fd79a8" },
  "Business Studies":  { icon:"💼", color:"#e17055" },
  Accountancy:         { icon:"🧾", color:"#6c63ff" },
  Economics:           { icon:"📈", color:"#00b894" },
  History:             { icon:"🏛️", color:"#e17055" },
  Geography:           { icon:"🌍", color:"#00b894" },
  "Political Science": { icon:"⚖️", color:"#6c63ff" },
  Sociology:           { icon:"👥", color:"#fdcb6e" },
  Psychology:          { icon:"🧠", color:"#a29bfe" },
  "English Core":      { icon:"📝", color:"#fd79a8" },
};

// ═══════════════════════════════════════════════════════════════════
//  LINK HELPERS — read from CONTENT
// ═══════════════════════════════════════════════════════════════════
const getLink = (subject, chapter, feature) => {
  const ch = CONTENT[subject]?.[chapter];
  if (!ch) return null;
  if (feature === "notes")    return ch.notes;
  if (feature === "videos")   return ch.video;
  if (feature === "qpvideos") return ch.qp;
  if (feature === "ncertv")   return ch.ncert;
  return null;
};

// For PYQs: returns the link — handles both a direct string URL
// and an object keyed by year (picks the most recent year).
const getPyqLink = (subject, chapter) => {
  const pyq = CONTENT[subject]?.[chapter]?.pyq;
  if (!pyq) return null;
  // Direct string URL (e.g. "/pdfs/chapter-pyq.pdf")
  if (typeof pyq === "string") return pyq;
  // Object keyed by year — pick most recent
  const years = Object.keys(pyq).map(Number).sort((a,b) => b - a);
  for (const y of years) {
    if (pyq[y]) return pyq[y];
  }
  return null;
};

// ═══════════════════════════════════════════════════════════════════
//  GLOBAL CSS — theme-aware (isDark)
// ═══════════════════════════════════════════════════════════════════

const getCSS = (isDark) => `
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;800&family=Nunito:wght@400;600;700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Nunito',sans-serif;background:${isDark ? '#0b0e1a' : '#f5f0ff'};min-height:100vh;overflow-x:hidden;transition:background .4s}

.aurora{position:fixed;inset:0;z-index:0;overflow:hidden;background:${isDark ? '#0d1025' : '#f8f5ff'};transition:background .4s}
.aurora-blob{position:absolute;border-radius:50%;filter:blur(80px);opacity:${isDark ? '.25' : '.55'};animation:drift 14s ease-in-out infinite alternate}
.ab1{width:600px;height:600px;background:radial-gradient(${isDark ? '#3b348a,#2d2780' : '#c4b5fd,#818cf8'});top:-100px;left:-100px;animation-duration:12s}
.ab2{width:500px;height:500px;background:radial-gradient(${isDark ? '#0e6e5e,#0a5a4c' : '#6ee7b7,#34d399'});bottom:-80px;right:-80px;animation-duration:16s;animation-delay:-4s}
.ab3{width:400px;height:400px;background:radial-gradient(${isDark ? '#6e2040,#5a1a35' : '#fda4af,#fb7185'});top:40%;left:30%;animation-duration:10s;animation-delay:-7s}
.ab4{width:350px;height:350px;background:radial-gradient(${isDark ? '#6e5010,#5a420a' : '#fcd34d,#f97316'});bottom:20%;left:10%;animation-duration:18s;animation-delay:-2s}
@keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(60px,40px) scale(1.15)}}

.wrap{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:clamp(72px, 12vw, 96px) 24px 100px}
@media(max-width:768px){.wrap{max-width:100%;padding:clamp(72px, 12vw, 96px) 20px 80px}}
@media(max-width:480px){.wrap{padding:clamp(72px, 12vw, 96px) 16px 60px}}

.hero{text-align:center;padding:24px 0 48px}
@media(max-width:768px){.hero{padding:20px 0 40px}}
@media(max-width:480px){.hero{padding:16px 0 32px}}
.hero-badge{display:inline-block;background:${isDark ? 'rgba(30,28,60,.7)' : 'rgba(255,255,255,.7)'};border:1.5px solid ${isDark ? 'rgba(108,99,255,.35)' : 'rgba(108,99,255,.25)'};border-radius:50px;padding:6px 18px;font-size:.8rem;font-weight:600;color:${isDark ? '#a29bfe' : '#6c63ff'};letter-spacing:1.5px;text-transform:uppercase;margin-bottom:18px;backdrop-filter:blur(8px);font-family:'Nunito',sans-serif}
.hero-title{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:clamp(1.9rem,12vw,5.5rem);line-height:1;word-break:break-word;overflow-wrap:break-word;max-width:100%;margin-bottom:14px}
.hero-title .line1{display:block;background:linear-gradient(135deg,#6c63ff 0%,#ec4899 50%,#f97316 100%);background-size:200%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gradMove 5s ease infinite}
@keyframes gradMove{0%,100%{background-position:0%}50%{background-position:100%}}
.hero-sub{font-size:1.05rem;color:${isDark ? '#9b97b0' : '#64748b'};max-width:480px;margin:0 auto}

.stream-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:28px;margin-bottom:40px}
@media(max-width:768px){.stream-grid{grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}}
@media(max-width:480px){.stream-grid{grid-template-columns:1fr;gap:16px}}
.stream-card{background:${isDark ? 'rgba(22,27,45,.75)' : 'rgba(255,255,255,.75)'};backdrop-filter:blur(18px);border:1.5px solid ${isDark ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.9)'};border-radius:24px;padding:40px 32px;cursor:pointer;position:relative;overflow:hidden;min-height:280px;transition:transform .28s cubic-bezier(.34,1.56,.64,1),box-shadow .28s;box-shadow:${isDark ? '0 4px 24px rgba(0,0,0,.25)' : '0 4px 24px rgba(0,0,0,.07)'};display:flex;flex-direction:column;align-items:center;justify-content:center}
@media(max-width:768px){.stream-card{padding:32px 24px;min-height:240px}}
@media(max-width:480px){.stream-card{padding:28px 20px;min-height:200px}}
.stream-card::after{content:'';position:absolute;inset:0;border-radius:24px;background:var(--grad);opacity:0;transition:opacity .3s;z-index:0}
.stream-card:hover{transform:translateY(-10px) scale(1.025);box-shadow:${isDark ? '0 24px 56px rgba(0,0,0,.4)' : '0 24px 56px rgba(0,0,0,.15)'}}
.stream-card:hover::after{opacity:${isDark ? '.15' : '.09'}}
.sc-inner{position:relative;z-index:1}
.sc-icon{width:60px;height:60px;border-radius:18px;background:var(--grad);display:flex;align-items:center;justify-content:center;font-size:1.8rem;margin-bottom:18px;box-shadow:0 6px 20px var(--glow)}
.sc-label{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:1.5rem;color:${isDark ? '#e8e6f0' : '#1a1a2e'};margin-bottom:6px}
.sc-full{font-size:.88rem;color:${isDark ? '#9b97b0' : '#64748b'};line-height:1.4}
.sc-arrow{position:absolute;top:24px;right:24px;font-size:1.3rem;opacity:.25;transition:opacity .2s,transform .2s;color:${isDark ? '#e8e6f0' : 'inherit'}}
.stream-card:hover .sc-arrow{opacity:.9;transform:translateX(4px)}

.back-btn{display:inline-flex;align-items:center;gap:8px;background:${isDark ? 'rgba(22,27,45,.8)' : 'rgba(255,255,255,.8)'};border:1.5px solid ${isDark ? 'rgba(108,99,255,.3)' : 'rgba(108,99,255,.2)'};border-radius:50px;padding:9px 22px;cursor:pointer;font-family:'Nunito',sans-serif;font-size:.92rem;font-weight:600;color:${isDark ? '#a29bfe' : '#6c63ff'};transition:all .2s;margin-bottom:30px;backdrop-filter:blur(8px);box-shadow:${isDark ? '0 2px 12px rgba(0,0,0,.25)' : '0 2px 12px rgba(0,0,0,.08)'}}
.back-btn:hover{background:#6c63ff;color:#fff;transform:translateX(-3px);box-shadow:0 6px 20px rgba(108,99,255,.35)}

.sec-head{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:2rem;color:${isDark ? '#e8e6f0' : '#1a1a2e'};margin-bottom:4px;margin-top:24px}
@media(max-width:768px){.sec-head{font-size:1.8rem}}
@media(max-width:480px){.sec-head{font-size:1.5rem}}
.sec-sub{font-size:.95rem;color:${isDark ? '#9b97b0' : '#64748b'};margin-bottom:24px}
@media(max-width:768px){.sec-sub{font-size:.9rem;margin-bottom:20px}}
@media(max-width:480px){.sec-sub{font-size:.85rem;margin-bottom:16px}}

.subj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:24px}
@media(max-width:768px){.subj-grid{grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}}
@media(max-width:480px){.subj-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}}
.subj-card{background:${isDark ? 'rgba(22,27,45,.75)' : 'rgba(255,255,255,.82)'};backdrop-filter:blur(14px);border:1.5px solid ${isDark ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.95)'};border-radius:20px;padding:38px 26px;cursor:pointer;text-align:center;transition:transform .25s cubic-bezier(.34,1.56,.64,1),box-shadow .25s;box-shadow:${isDark ? '0 3px 16px rgba(0,0,0,.25)' : '0 3px 16px rgba(0,0,0,.07)'};min-height:240px;display:flex;flex-direction:column;align-items:center;justify-content:center}
@media(max-width:480px){.subj-card{padding:28px 18px;min-height:200px}}
.subj-card:hover{transform:translateY(-8px);box-shadow:${isDark ? '0 18px 40px rgba(0,0,0,.35)' : '0 18px 40px rgba(0,0,0,.13)'},0 0 0 2px var(--sc)}
.subj-icon{font-size:3rem;margin-bottom:16px}
.subj-name{font-family:'Baloo 2',sans-serif;font-weight:700;font-size:1.1rem;color:${isDark ? '#e8e6f0' : '#1a1a2e'};line-height:1.4}
@media(max-width:480px){.subj-name{font-size:0.95rem}}

.feat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:24px}
@media(max-width:768px){.feat-grid{grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}}
@media(max-width:480px){.feat-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}}
.feat-card{background:${isDark ? 'rgba(22,27,45,.75)' : 'rgba(255,255,255,.82)'};backdrop-filter:blur(14px);border:1.5px solid ${isDark ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.95)'};border-radius:20px;padding:36px 26px 32px;cursor:pointer;transition:transform .25s cubic-bezier(.34,1.56,.64,1),box-shadow .25s;box-shadow:${isDark ? '0 3px 16px rgba(0,0,0,.25)' : '0 3px 16px rgba(0,0,0,.07)'};position:relative;overflow:hidden;min-height:240px;display:flex;flex-direction:column;align-items:center;justify-content:center}
@media(max-width:480px){.feat-card{padding:26px 18px 22px;min-height:200px}}
.feat-card::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:var(--fc-grad);border-radius:20px 20px 0 0}
.feat-card:hover{transform:translateY(-8px);box-shadow:${isDark ? '0 20px 44px rgba(0,0,0,.35)' : '0 20px 44px rgba(0,0,0,.14)'},0 0 0 2px var(--fc-c)}
.fc-icon{font-size:2.8rem;margin-bottom:16px}
.fc-label{font-family:'Baloo 2',sans-serif;font-weight:700;font-size:1.1rem;color:${isDark ? '#e8e6f0' : '#1a1a2e'};margin-bottom:8px;line-height:1.3}
.fc-desc{font-size:.9rem;color:${isDark ? '#7a778f' : '#94a3b8'};line-height:1.5}
@media(max-width:480px){.fc-icon{font-size:2.2rem}.fc-label{font-size:0.95rem}.fc-desc{font-size:.8rem}}

.ch-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;margin-top:20px}
@media(max-width:768px){.ch-list{grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}}
@media(max-width:480px){.ch-list{grid-template-columns:1fr;gap:10px}}
.ch-item{background:${isDark ? 'rgba(22,27,45,.7)' : 'rgba(255,255,255,.85)'};backdrop-filter:blur(10px);border:1.5px solid ${isDark ? 'rgba(255,255,255,.06)' : 'transparent'};border-radius:14px;padding:18px 20px;cursor:pointer;display:flex;align-items:center;gap:15px;min-height:70px;transition:all .2s;box-shadow:${isDark ? '0 2px 10px rgba(0,0,0,.2)' : '0 2px 10px rgba(0,0,0,.06)'}}
@media(max-width:480px){.ch-item{padding:14px 16px;gap:12px;min-height:60px;flex-wrap:wrap}}
.ch-item:hover{transform:translateX(5px);border-color:var(--cc);box-shadow:${isDark ? '0 6px 22px rgba(0,0,0,.3)' : '0 6px 22px rgba(0,0,0,.11)'}}
.ch-num{width:40px;height:40px;border-radius:50%;background:var(--cc);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.9rem;color:#fff;flex-shrink:0}
@media(max-width:480px){.ch-num{width:32px;height:32px;font-size:.8rem}}
.ch-name{font-weight:600;font-size:.95rem;color:${isDark ? '#e8e6f0' : '#1a1a2e'};flex:1}
@media(max-width:480px){.ch-name{font-size:.85rem}}
.ch-badge{font-size:.75rem;padding:4px 12px;border-radius:50px;background:${isDark ? 'rgba(255,255,255,.06)' : '#f1f5f9'};color:${isDark ? '#7a778f' : '#94a3b8'};white-space:nowrap;flex-shrink:0}
.ch-badge.live{background:var(--cb-bg);color:var(--cc)}

.year-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:16px}
@media(max-width:480px){.year-grid{grid-template-columns:repeat(2,1fr);gap:12px}}
.year-card{background:${isDark ? 'rgba(22,27,45,.75)' : 'rgba(255,255,255,.88)'};border-radius:16px;padding:26px 12px;cursor:pointer;text-align:center;border:1.5px solid ${isDark ? 'rgba(255,255,255,.06)' : 'transparent'};transition:all .22s;box-shadow:${isDark ? '0 3px 12px rgba(0,0,0,.2)' : '0 3px 12px rgba(0,0,0,.07)'};min-height:140px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.year-card:hover{transform:translateY(-6px);border-color:var(--cc);box-shadow:${isDark ? '0 12px 32px rgba(0,0,0,.35)' : '0 12px 32px rgba(0,0,0,.14)'}}
.year-num{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:1.8rem;color:var(--cc)}
.year-lbl{font-size:.8rem;color:${isDark ? '#7a778f' : '#94a3b8'};margin-top:5px}

.book-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:24px}
@media(max-width:768px){.book-grid{grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}}
@media(max-width:480px){.book-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}}
.book-card{background:${isDark ? 'rgba(22,27,45,.75)' : 'rgba(255,255,255,.88)'};border-radius:18px;padding:40px 24px 34px;cursor:pointer;text-align:center;border:1.5px solid ${isDark ? 'rgba(255,255,255,.06)' : 'transparent'};transition:all .22s;box-shadow:${isDark ? '0 3px 14px rgba(0,0,0,.2)' : '0 3px 14px rgba(0,0,0,.07)'};min-height:280px;display:flex;flex-direction:column;align-items:center;justify-content:center}
@media(max-width:480px){.book-card{padding:28px 16px 24px;min-height:240px}}
.book-card:hover{transform:translateY(-8px);border-color:var(--cc);box-shadow:${isDark ? '0 14px 36px rgba(0,0,0,.35)' : '0 14px 36px rgba(0,0,0,.13)'}}
.book-icon{font-size:3.5rem;margin-bottom:18px}
.book-title{font-family:'Baloo 2',sans-serif;font-weight:700;font-size:1.05rem;color:${isDark ? '#e8e6f0' : '#1a1a2e'};line-height:1.4}
.book-avail{font-size:.9rem;margin-top:12px}
@media(max-width:480px){.book-icon{font-size:2.6rem;margin-bottom:12px}.book-title{font-size:0.95rem}.book-avail{font-size:.8rem}}

.stream-band{display:flex;align-items:center;gap:14px;background:${isDark ? 'rgba(22,27,45,.7)' : 'rgba(255,255,255,.7)'};backdrop-filter:blur(12px);border:1.5px solid ${isDark ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.9)'};border-radius:18px;padding:18px 24px;margin-bottom:32px;box-shadow:${isDark ? '0 3px 16px rgba(0,0,0,.2)' : '0 3px 16px rgba(0,0,0,.07)'}}
@media(max-width:480px){.stream-band{padding:14px 16px;gap:10px}}
.band-icon{font-size:2.2rem;width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:var(--grad);box-shadow:0 4px 14px var(--glow);flex-shrink:0}
.band-name{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:1.4rem;color:${isDark ? '#e8e6f0' : '#1a1a2e'}}
.band-full{font-size:.9rem;color:${isDark ? '#9b97b0' : '#64748b'};font-weight:600}

.breadcrumb{display:flex;align-items:center;gap:8px;font-size:.83rem;color:${isDark ? '#7a778f' : '#94a3b8'};margin-bottom:24px;flex-wrap:wrap}
@media(max-width:480px){.breadcrumb{font-size:.75rem;margin-bottom:16px;gap:6px}}
.bc-link{cursor:pointer;color:${isDark ? '#a29bfe' : '#6c63ff'};font-weight:600;transition:opacity .15s}.bc-link:hover{opacity:.7}
.bc-sep{opacity:.4}
.bc-current{color:${isDark ? '#e8e6f0' : '#1a1a2e'};font-weight:600}

.fade{animation:fadeUp .35s ease both}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}

.subj-pill{display:inline-flex;align-items:center;gap:7px;padding:8px 20px;border-radius:50px;color:#fff;font-family:'Baloo 2',sans-serif;font-weight:700;font-size:1rem;margin-bottom:20px}
@media(max-width:480px){.subj-pill{font-size:.9rem;padding:6px 16px;margin-bottom:16px}}
`;

// ═══════════════════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════════════════
function openPdf(url) {
  if (url) window.open(url, "_blank");
  else alert("PDF not yet uploaded. Check back soon!");
}
function openYT(url) {
  if (url) window.open(url, "_blank");
  else alert("Video not yet added. Check back soon!");
}

// ═══════════════════════════════════════════════════════════════════
//  FEATURE CONFIGS
// ═══════════════════════════════════════════════════════════════════
const FEAT_FULL = [
  { id:"notes",    icon:"📚", label:"Study Notes",         desc:"Chapter-wise PDF notes",          grad:"linear-gradient(135deg,#6c63ff,#a78bfa)", color:"#6c63ff" },
  { id:"pyqs",     icon:"📝", label:"PYQs",                desc:"Chapter wise Repeted questions",       grad:"linear-gradient(135deg,#00b894,#6ee7b7)", color:"#00b894" },
  { id:"videos",   icon:"🎬", label:"Video Lectures",      desc:"Chapter-wise YouTube videos",      grad:"linear-gradient(135deg,#e17055,#fb7185)", color:"#e17055" },
  { id:"qpvideos", icon:"🧩", label:"Question Practice",   desc:"Solved questions on YouTube",      grad:"linear-gradient(135deg,#f97316,#fcd34d)", color:"#f97316" },
  { id:"ncertv",   icon:"📖", label:"NCERT Back Exercise", desc:"Exercise solution videos",         grad:"linear-gradient(135deg,#0ea5e9,#38bdf8)", color:"#0ea5e9" },
  { id:"books",    icon:"🗂️", label:"Book Reference",      desc:"Textbook PDFs",                    grad:"linear-gradient(135deg,#8b5cf6,#d946ef)", color:"#8b5cf6" },
];
const FEAT_COMMERCE = FEAT_FULL.filter(f => ["notes","pyqs","videos","books"].includes(f.id));
const FEAT_ENGLISH  = FEAT_FULL.filter(f => ["videos","pyqs"].includes(f.id));

// ═══════════════════════════════════════════════════════════════════
//  COMPONENTS
// ═══════════════════════════════════════════════════════════════════

function Breadcrumb({ crumbs }) {
  return (
    <div className="breadcrumb">
      {crumbs.map((c, i) => (
        <span key={i}>
          {i > 0 && <span className="bc-sep">›</span>}
          {c.onClick
            ? <span className="bc-link" onClick={c.onClick}>{c.label}</span>
            : <span className="bc-current">{c.label}</span>}
        </span>
      ))}
    </div>
  );
}

function ChapterListPage({ subject, feature, breadcrumbs }) {
  const col = SUBJECT_META[subject]?.color || "#6c63ff";
  const chList = getChaptersForFeature(subject, feature);
  const isVideo = ["videos","qpvideos","ncertv"].includes(feature);
  const featLabels = { notes:"📄 Notes", videos:"▶ YouTube", qpvideos:"▶ YouTube", ncertv:"▶ YouTube" };

  return (
    <div className="fade">
      <Breadcrumb crumbs={breadcrumbs}/>
      <div className="subj-pill" style={{ background:col }}>{SUBJECT_META[subject]?.icon} {subject}</div>
      <div className="ch-list" style={{ "--cc":col, "--cb-bg":col+"22" }}>
        {chList.map((ch, i) => {
          const link = getLink(subject, ch, feature);
          return (
            <div key={ch} className="ch-item" style={{ "--cc":col }}
              onClick={() => isVideo ? openYT(link) : openPdf(link)}>
              <div className="ch-num">{i+1}</div>
              <span className="ch-name">{ch}</span>
              <span className={`ch-badge${link?" live":""}`} style={link?{"--cc":col,"--cb-bg":col+"22"}:{}}>
                {link ? featLabels[feature] : "Soon"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PYQChaptersPage({ subject, breadcrumbs }) {
  const col = SUBJECT_META[subject]?.color || "#6c63ff";

  // ── Year-wise PYQ subjects (English Core, Chemistry, etc.) ──
  const yearWiseSubjects = ["English Core", "Chemistry"];
  if (yearWiseSubjects.includes(subject)) {
    const pyqYears = CONTENT[subject]?.["_pyqYears"] || {};
    const years = Object.keys(pyqYears).filter(k => k !== "only").map(Number).sort((a, b) => b - a);
    return (
      <div className="fade">
        <Breadcrumb crumbs={breadcrumbs}/>
        <div className="subj-pill" style={{ background:col }}>{SUBJECT_META[subject]?.icon} {subject} — Past Year Papers</div>
        <p style={{ color:"#94a3b8", marginBottom:"20px", fontSize:".95rem" }}>Year-wise past year questions — click to watch on YouTube</p>
        <div className="year-grid" style={{ "--cc":col }}>
          {years.map(yr => {
            const link = pyqYears[yr];
            return (
              <div key={yr} className="year-card" style={{ "--cc":col }}
                onClick={() => openYT(link)}>
                <div className="year-num">{yr}</div>
                <div className="year-lbl">{link ? "▶ Watch" : "Coming soon"}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Other subjects: chapter-wise PYQs (original behaviour) ──
  const chList = getChaptersForFeature(subject, "pyqs");
  return (
    <div className="fade">
      <Breadcrumb crumbs={breadcrumbs}/>
      <div className="subj-pill" style={{ background:col }}>{SUBJECT_META[subject]?.icon} {subject} — Past Year Papers</div>
      <p style={{ color:"#94a3b8", marginBottom:"20px", fontSize:".95rem" }}>Chapter-wise past year questions</p>
      <div className="ch-list" style={{ "--cc":col, "--cb-bg":col+"22" }}>
        {chList.map((ch, i) => {
          const pdf = getPyqLink(subject, ch);
          return (
            <div key={ch} className="ch-item" style={{ "--cc":col }} onClick={() => openPdf(pdf)}>
              <div className="ch-num">{i+1}</div>
              <span className="ch-name">{ch}</span>
              <span className={`ch-badge${pdf?" live":""}`} style={pdf?{"--cc":col,"--cb-bg":col+"22"}:{}}>
                {pdf ? "📄 PyQ" : "Soon"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BooksPage({ subject, col, breadcrumbs }) {
  const books = BOOK_REFS[subject] || [];
  const subCol = SUBJECT_META[subject]?.color || col;
  return (
    <div className="fade">
      <Breadcrumb crumbs={breadcrumbs}/>
      <div className="subj-pill" style={{ background:subCol }}>{SUBJECT_META[subject]?.icon} {subject} — Books</div>
      <h2 className="sec-head">🗂️ Book References</h2>
      <p className="sec-sub">Click any book to open its PDF.</p>
      <div className="book-grid" style={{ "--cc":subCol }}>
        {books.map((b, i) => (
          <div key={i} className="book-card" style={{ "--cc":subCol }} onClick={() => openPdf(b.pdf)}>
            <div className="book-icon">{b.icon}</div>
            <div className="book-title">{b.title}</div>
            <div className="book-avail" style={{ color: b.pdf ? "#00b894" : "#94a3b8" }}>
              {b.pdf ? "📄 Open PDF" : "Coming soon"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturesPage({ streamKey, subject, onSelectFeature, breadcrumbs }) {
  const stream = STREAMS[streamKey];
  const col = SUBJECT_META[subject]?.color || stream.color;
  const COMMERCE_NO_PYQ = ["Business Studies","Accountancy","Economics"];
  const COMMERCE_NO_BOOKS = ["Economics"];
  const ARTS_LIMITED = ["History","Geography","Political Science","Sociology","Psychology"];
  const SOCIOLOGY_PSYCHOLOGY = ["Sociology","Psychology"];
  // Arts subjects: exclude 'books' from feature list for these subjects
  const FEAT_ARTS_LIMITED = FEAT_FULL.filter(f => ["notes","videos"].includes(f.id));
  // Sociology & Psychology: previously notes were removed; also remove 'books' so only videos remain
  const FEAT_ARTS_LIMITED_NO_NOTES = FEAT_FULL.filter(f => ["videos"].includes(f.id));
  const feats = subject === "English Core" ? FEAT_ENGLISH
              : subject === "Physical Education" ? FEAT_FULL.filter(f => f.id !== "ncertv")
              : subject === "Mathematics" ? FEAT_FULL
              : SOCIOLOGY_PSYCHOLOGY.includes(subject) ? FEAT_ARTS_LIMITED_NO_NOTES
              : ARTS_LIMITED.includes(subject) ? FEAT_ARTS_LIMITED
              : COMMERCE_NO_PYQ.includes(subject) ? (COMMERCE_NO_BOOKS.includes(subject)
                ? FEAT_COMMERCE.filter(f => f.id !== "pyqs" && f.id !== "books")
                : FEAT_COMMERCE.filter(f => f.id !== "pyqs"))
              : stream.featureSet === "commerce" ? FEAT_COMMERCE
              : FEAT_FULL;
  return (
    <div className="fade">
      <Breadcrumb crumbs={breadcrumbs}/>
      <div className="subj-pill" style={{ background:col }}>{SUBJECT_META[subject]?.icon} {subject}</div>
      <div className="feat-grid">
        {feats.map((f) => (
          <div key={f.id} className="feat-card" style={{ "--fc-grad":f.grad, "--fc-c":f.color }}
            onClick={() => onSelectFeature(f.id)}>
            <div className="fc-icon">{f.icon}</div>
            <div className="fc-label">{f.label}</div>
            <div className="fc-desc">{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SubjectsPage({ streamKey, onSelectSubject, breadcrumbs }) {
  const stream = STREAMS[streamKey];
  return (
    <div className="fade">
      <Breadcrumb crumbs={breadcrumbs}/>
      <div className="stream-band" style={{ "--grad":stream.gradient, "--glow":stream.color+"55" }}>
        <div className="band-icon">{stream.icon}</div>
        <div><div className="band-name">{stream.label}</div><div className="band-full">{stream.fullName}</div></div>
      </div>
      <h2 className="sec-head">Choose a Subject</h2>
      <p className="sec-sub">Select the subject you want to study.</p>
      <div className="subj-grid">
        {stream.subjects.map(s => (
          <div key={s} className="subj-card" style={{ "--sc":SUBJECT_META[s]?.color||"#6c63ff" }}
            onClick={() => onSelectSubject(s)}>
            <div className="subj-icon">{SUBJECT_META[s]?.icon}</div>
            <div className="subj-name">{s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Home({ onSelect }) {
  return (
    <div className="fade">
      <div className="hero">
        <div className="hero-badge">CBSE Board 2026–27</div>
        <h1 className="hero-title">
          <span className="line1">Class XII </span>
        </h1>
        <p className="hero-sub">Pick your stream to access notes, videos, PYQs and more.</p>
      </div>
      <div className="stream-grid">
        {Object.entries(STREAMS).map(([key, s], i) => (
          <div key={key} className="stream-card"
            style={{ "--grad":s.gradient, "--glow":s.color+"55", animationDelay:`${i*.07}s` }}
            onClick={() => onSelect(key)}>
            <div className="sc-arrow">→</div>
            <div className="sc-inner">
              <div className="sc-icon">{s.icon}</div>
              <div className="sc-label">{s.label}</div>
              <div className="sc-full">{s.fullName}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  ROOT
// ═══════════════════════════════════════════════════════════════════

export default function Class12() {
  const [nav, setNav] = useState({ page:"home" });
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains("dark"));

  useEffect(() => {
    const ob = new MutationObserver(() => setIsDark(document.documentElement.classList.contains("dark")));
    ob.observe(document.documentElement, { attributeFilter:["class"] });
    return () => ob.disconnect();
  }, []);

  useEffect(() => {
    const el = document.createElement("style");
    el.setAttribute("data-c12-theme", "");
    el.textContent = getCSS(isDark);
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, [isDark]);

  const go = (patch) => {
    const next = { ...nav, ...patch };
    window.history.pushState({ c12Nav: next }, "");
    setNav(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.history.replaceState({ c12Nav:{ page:"home" } }, "");
    const handlePop = (e) => setNav(e.state?.c12Nav || { page:"home" });
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  const goBack = () => window.history.back();
  const stream = nav.streamKey ? STREAMS[nav.streamKey] : null;

  const renderPage = () => {
    if (nav.page === "home") {
      return <Home onSelect={k => go({ page:"subjects", streamKey:k })}/>;
    }

    if (nav.page === "subjects") {
      return (
        <SubjectsPage
          streamKey={nav.streamKey}
          breadcrumbs={[{ label:"Home", onClick:goBack }, { label:stream.label }]}
          onSelectSubject={s => go({ page:"features", subject:s })}
        />
      );
    }

    if (nav.page === "features") {
      return (
        <FeaturesPage
          streamKey={nav.streamKey}
          subject={nav.subject}
          breadcrumbs={[
            { label:"Home", onClick:() => window.history.go(-2) },
            { label:stream.label, onClick:goBack },
            { label:nav.subject },
          ]}
          onSelectFeature={f => {
            if (f === "books") go({ page:"books" });
            else if (f === "pyqs") go({ page:"pyqs-chapters" });
            else go({ page:"chapters", feature:f });
          }}
        />
      );
    }

    if (nav.page === "chapters") {
      const featName = { notes:"Study Notes", videos:"Video Lectures", qpvideos:"Question Practice", ncertv:"NCERT Back Exercise" }[nav.feature];
      return (
        <ChapterListPage
          subject={nav.subject}
          feature={nav.feature}
          breadcrumbs={[
            { label:"Home", onClick:() => window.history.go(-3) },
            { label:stream.label, onClick:() => window.history.go(-2) },
            { label:nav.subject, onClick:goBack },
            { label:featName },
          ]}
        />
      );
    }

    if (nav.page === "pyqs-chapters") {
      return (
        <PYQChaptersPage
          subject={nav.subject}
          breadcrumbs={[
            { label:"Home", onClick:() => window.history.go(-3) },
            { label:stream.label, onClick:() => window.history.go(-2) },
            { label:nav.subject, onClick:goBack },
            { label:"PYQs" },
          ]}
        />
      );
    }

    if (nav.page === "books") {
      return (
        <BooksPage
          subject={nav.subject}
          col={stream.color}
          breadcrumbs={[
            { label:"Home", onClick:() => window.history.go(-3) },
            { label:stream.label, onClick:() => window.history.go(-2) },
            { label:nav.subject, onClick:goBack },
            { label:"Book Reference" },
          ]}
        />
      );
    }
  };

  return (
    <>
      <div className="aurora">
        <div className="aurora-blob ab1"/>
        <div className="aurora-blob ab2"/>
        <div className="aurora-blob ab3"/>
        <div className="aurora-blob ab4"/>
      </div>
      <div className="wrap">{renderPage()}</div>
    </>
  );
}