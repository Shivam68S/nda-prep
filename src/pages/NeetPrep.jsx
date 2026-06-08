import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ═══════════════════════════════════════════════════════════════════════════
//  ✏️  DEVELOPER CONFIG — ADD ALL YOUR RESOURCES HERE (NEET MEDICAL PORTAL)
//  This is the ONLY section you need to edit to add PDFs, videos, and questions.
// ═══════════════════════════════════════════════════════════════════════════

// ─── CHAPTER LISTS (CLASS-WISE) ─────────────────────────────────────────────
const CHAPTERS_11 = {
  physics: [
    "Physical World & Measurement", "Unit and Dimensions", "Vector and Scalar Quantities", "Kinematics", "Projectile Motion", "Laws of Motion", "Newton's Laws of Motion",
    "Work, Energy & Power", "Circular Motion","Collision","Center of Mass", "Rotational Motion", "Gravitation",
    "Properties of Bulk Matter", "Mechanical Properties of Solids", "Mechanical Properties of Fluids", "Mechanical Properties of Solids & Fluids","Kinetic Theory of Gases & Thermodynamics","Thermal Properties of Matter", "Thermodynamics", "Kinetic Theory of Gases",
    "Oscillations & Waves", "Oscillations", "Waves",
  ],
  chemistry: [
    "Some Basic Concepts of Chemistry", "Basic Concepts of Chemistry", "Structure of Atom", "Classification of Elements", "Periodic Classification of Elements",
    "Chemical Bonding", "States of Matter", "Thermodynamics","p-Block Elements",
    "Equilibrium","Chemical Equilibrium","Ionic Equilibrium", "Redox Reactions", "Hydrogen", "s-Block Elements",
    "IUPAC Nomenclature", "Isomerism", "Organic Chemistry – Basic Principles", "General Organic Chemistry", "Hydrocarbons",
  ],
  biology: [
    "The Living World", "Biological Classification", "Plant Kingdom", "Animal Kingdom",
    "Morphology of Flowering Plants", "Anatomy of Flowering Plants", "Structural Organisation in Animals",
    "Cell: The Unit of Life", "Cell Structure and Function", "Biomolecules", "Cell Cycle and Cell Division",
    "Transport in Plants", "Mineral Nutrition", "Photosynthesis in Higher Plants",
    "Respiration in Plants", "Plant Growth and Development",
    "Digestion and Absorption", "Breathing and Exchange of Gases", "Body Fluids and Circulation",
    "Excretory Products and their Elimination", "Locomotion and Movement",
    "Neural Control and Coordination", "Chemical Coordination and Integration",
    "Human Physiology",
  ],
};

const CHAPTERS_12 = {
  physics: [
    "Electrostatics", "Electric Charge and Field","Capacitance", "Electric Potential and Capacitance", "Current Electricity",
    "Magnetic Effects of Current", "Magnetism and Matter", "Electromagnetic Induction", "Alternating Current",
    "Electromagnetic Waves", "Ray Optics", "Wave Optics",
    "Dual Nature of Matter", "Atoms & Nuclei","Atoms", "Nuclei", "Modern Physics", "Semiconductor",
  ],

  chemistry: [
    "Solutions", "Electrochemistry", "Chemical Kinetics",
    "Surface Chemistry", "d & f Block Elements", "Coordination Compounds",
    "Haloalkanes & Haloarenes", "Alcohols, Phenols & Ethers",
    "Aldehydes, Ketones & Carboxylic Acids", "Amines", "Biomolecules & Polymers", "Biomolecules", "Polymers", "Salt Analysis",
  ],
  biology: [
    "Reproduction in Organisms", "Sexual Reproduction in Flowering Plants", "Human Reproduction", "Reproductive Health",
    "Principles of Inheritance and Variation", "Molecular Basis of Inheritance", "Evolution", "Genetics and Evolution",
    "Human Health and Disease", "Strategies for Enhancement in Food Production", "Microbes in Human Welfare",
    "Biotechnology: Principles and Processes", "Biotechnology and its Applications",
    "Organisms and Populations", "Ecosystem", "Biodiversity and Conservation", "Environmental Issues"
  ],
};

const CHAPTERS = {
  physics: [...CHAPTERS_11.physics, ...CHAPTERS_12.physics],
  chemistry: [...CHAPTERS_11.chemistry, ...CHAPTERS_12.chemistry],
  biology: [...CHAPTERS_11.biology, ...CHAPTERS_12.biology],
};

const getChapters = (cls) => cls === "11" ? CHAPTERS_11 : CHAPTERS_12;

// ═══════════════════════════════════════════════════════════════════════════
//  ✏️  RESOURCES — REPLACE null WITH YOUR ACTUAL URLs / CONTENT
// ═══════════════════════════════════════════════════════════════════════════

const RESOURCES = {

  // ── 1. NOTES PDFs ──────────────────────────────────────────────────────
  //  Developer: Add PDF URL for each chapter, e.g. "/pdfs/Physics_Kinematics.pdf"
  notes: {
    physics: {
      "Unit and Dimensions": "https://drive.google.com/file/d/1kF7ISmafzYeaG1FlcqrP_EWscJ_XHL2N/view?usp=drive_link",
      "Vector and Scalar Quantities": "https://drive.google.com/file/d/1a0bGypCFmKXka3ZLy2SAsnOj9s1_fmiJ/view?usp=drive_link",
      "Kinematics": "https://drive.google.com/file/d/1Y65u8_H6Ki3mEyCJhAP90q3Jy9yUehBX/view?usp=drive_link",
      "Projectile Motion": "https://drive.google.com/file/d/18AmnNT-ldxWa7PRg7iWPWJNuq0vBO-MA/view?usp=drive_link",
      "Newton's Laws of Motion": "https://drive.google.com/file/d/1QYK1vhYlSYAi6NwfdTXJGYcAglhncWf8/view?usp=drive_link",
      "Work, Energy & Power": "https://drive.google.com/file/d/1JptgoZ0VwslP3VH_M-VoirQJspUtNsV-/view?usp=drive_link",
      "Circular Motion": "https://drive.google.com/file/d/1zVU59BRpBd_X_-CGsfAxrnEpw7cs-Ycb/view?usp=drive_link",
      "Collision": "https://drive.google.com/file/d/1eas0dJXkS2T1QJkefGSlNhAztAFwFm79/view?usp=drive_link",
      "Rotational Motion": "https://drive.google.com/file/d/1iZWK9gaq7XUmY87TpBqzANr2Y6Zvb246/view?usp=drive_link",
      "Gravitation": "https://drive.google.com/file/d/1fSxcMuXfhwRekxPLWY53Byt8bqrw7CIp/view?usp=drive_link",
      "Mechanical Properties of Solids": "https://drive.google.com/file/d/1bLes2lAoS-zA44NMfgPDIGKH15P_RIDB/view?usp=drive_link",
      "Mechanical Properties of Fluids": "https://drive.google.com/file/d/1tLeJtwurbLhWsoj8F5_D2R6Cbe9IvFG0/view?usp=drive_link",
      "Thermal Properties of Matter": "https://drive.google.com/file/d/1juxx-0z17EPe3FM2JmR8_fySqxJYdX7S/view?usp=drive_link",
      "Thermodynamics": "https://drive.google.com/file/d/133p6P-R3EvRErgFgVBYCGJkWwuYhIpem/view?usp=drive_link",
      "Kinetic Theory of Gases": "https://drive.google.com/file/d/1aFY7IAkb304NDD-g6I761fTjF67O4Tx7/view?usp=drive_link",
      "Oscillations": "https://drive.google.com/file/d/1BQJdrZ1koee_r8iuKMDiv1yjEGSBEGF2/view?usp=drive_link",
      "Waves": "https://drive.google.com/file/d/1NMK3iNd9g93m299by1MG1B2vnQi4u_RA/view?usp=drive_link",
      "Electrostatics": "https://drive.google.com/file/d/1pv8ThJUupu_zHeWEMM7I9cKZip-UPci6/view?usp=drive_link",
      "Capacitance": "https://drive.google.com/file/d/1e8Ae5sQ9dJY0v7uBhDRaowSBx5NSNleB/view?usp=drive_link",
      "Current Electricity": "https://drive.google.com/file/d/1r14g0hmpwrvmiTtEwdtFKA69p7ZxGoT3/view?usp=drive_link",
      "Magnetic Effects of Current": "https://drive.google.com/file/d/168lWvJdBBI0K4wQ3r4XmVt2lDo55RoTp/view?usp=drive_link",
      "Magnetism and Matter": "https://drive.google.com/file/d/1zzeb04JOuufYyE-Lan923sGXiBVs1aWN/view?usp=drive_link",
      "Electromagnetic Induction": "https://drive.google.com/file/d/1JZeCtT3c60boJ6MR1BrWUmm3aguVN8p5/view?usp=drive_link",
      "Alternating Current": "https://drive.google.com/file/d/19a7YevIyicTNhDJEwHcZoppub3YBMl0u/view?usp=drive_link",
      "Electromagnetic Waves": "https://drive.google.com/file/d/1en0RUF389mEKBuujJXsQpCKMuojYfbRS/view?usp=drive_link",
      "Ray Optics": "https://drive.google.com/file/d/1Knq_JYgywGFyDlgZLH_mRfN9RKjAfk6G/view?usp=drive_link",
      "Wave Optics": "https://drive.google.com/file/d/1qjUNYTDCQ40_RGRBXlGgsCc8eTROI5Z_/view?usp=drive_link",
      "Modern Physics": "https://drive.google.com/file/d/12cGpdhPTOgOCpcNFKMIgi1c_hXst3aWZ/view?usp=drive_link",
      "Semiconductor": "https://drive.google.com/file/d/1-Re9nGbAKGyV6sOXn0TKqtMW-sIl90M2/view?usp=drive_link",
    },
    chemistry: {
      "Basic Concepts of Chemistry":           "https://drive.google.com/file/d/1lZ73_mltw0jzAjV7Axr-ogqtpc6KOD-L/view?usp=drive_link",
      "Structure of Atom":                     "https://drive.google.com/file/d/1IsXETG2GXcSoI3fDTus0en4EUEeEPlwz/view?usp=drive_link",
      "Periodic Classification of Elements":   "https://drive.google.com/file/d/1RsOXDYItR1zXQ63bFhWTvxglqOdQLKHV/view?usp=drive_link",
      "Chemical Bonding":                      "https://drive.google.com/file/d/1t7mYdbjqmiFDvRAoV4xWOY_3N_rLhoYB/view?usp=drive_link",
      "States of Matter":                      "https://drive.google.com/file/d/1zXYXz3oEBXfSVAGnkwtfyBhDWCBypDtq/view?usp=drive_link",
      "Thermodynamics":                        "https://drive.google.com/file/d/1Kkz1gubqD9tj_Sj6fzL-Qr69ZaEvJTZB/view?usp=drive_link",
      "Equilibrium":                           "https://drive.google.com/file/d/1kk-ozykkhBjdu2EioD_aUh0cOfBQOekp/view?usp=drive_link",
      "Redox Reactions":                       "https://drive.google.com/file/d/1JadABikgEmZS2yFBVOt0djti330KWJ0l/view?usp=drive_link",
      "Hydrogen":                              "https://drive.google.com/file/d/1vE1SdEMWARVHR8G2sihr2KfszS5vGm1y/view?usp=drive_link",
      "s-Block Elements":                      "https://drive.google.com/file/d/1iTodSZyyIXrX0t1l9Gh8QVhIFmwS2p5t/view?usp=drive_link",
      "p-Block Elements":                      "https://drive.google.com/file/d/1_VygSJWZyQo85iFbxOxAc33CNRPse0yg/view?usp=drive_link",
      "IUPAC Nomenclature" :                   "https://drive.google.com/file/d/1IVcuMNITQVunE7ZyCr_Bf0kiNZF0ELOl/view?usp=drive_link",
      "Isomerism" :                            "https://drive.google.com/file/d/1_9-uTr9g6nsLMGuJkxagizYfYhltmRpa/view?usp=drive_link",
      "General Organic Chemistry":             "https://drive.google.com/file/d/17VWr3iwvmTyAkaKyWdYLTWZKmEw82oTf/view?usp=drive_link",
      "Hydrocarbons":                          "https://drive.google.com/file/d/1x4VXwqbHY8AJhLqChU7okMC5JIgOVjN2/view?usp=drive_link",
      "Solutions":                             "https://drive.google.com/file/d/18Xp-SDRF_0O5R3AEJ3hBeITCi8gjaWFk/view?usp=drive_link",
      "Electrochemistry":                      "https://drive.google.com/file/d/1hwUl-AfUogyZeyoDkfsRLJv-1RJILEts/view?usp=drive_link",
      "Chemical Kinetics":                     "https://drive.google.com/file/d/1_x07jycgM6NBw-5alhtIN1NQKfU5bwB7/view?usp=drive_link",
      "Surface Chemistry":                     "https://drive.google.com/file/d/1EE2zIfJCwutkbXWPk3RpKt021A_kL27q/view?usp=drive_link",
      "d & f Block Elements":                  "https://drive.google.com/file/d/1wys_IXDASBVW_jIPMh_BjwTeAgdz1Nz0/view?usp=drive_link",
      "Coordination Compounds":                "https://drive.google.com/file/d/1rTCPQGHsfLuP8kbq9ROSrbUZ-vgvynpy/view?usp=drive_link",
      "Haloalkanes & Haloarenes":              "https://drive.google.com/file/d/1fhsIwqK5R4Svzowe_UAh51MrsXaBY5dN/view?usp=drive_link",
      "Alcohols, Phenols & Ethers":            "https://drive.google.com/file/d/1pYxAa2EW0kaXP70Dpw8RCbGqq5mg2kp_/view?usp=drive_link",
      "Aldehydes, Ketones & Carboxylic Acids": "https://drive.google.com/file/d/1sYu6mtuerQyFfyEJnqVZ0h-NnBiQTXhQ/view?usp=drive_link",
      "Amines":                                "https://drive.google.com/file/d/1MdwV_3P7E9yh-LmDH1r-LNNbck95Jc_h/view?usp=drive_link",
      "Biomolecules":                          "https://drive.google.com/file/d/1Pw9Xr-O89ZiDyPTvVqILuRP6gTxVTPV5/view?usp=drive_link",
      "Polymers":                              "https://drive.google.com/file/d/135I8xOexetX_Qy_rnCCby9_aa6R2wGUP/view?usp=drive_link",
    },
    biology: {
      "Biological Classification": "https://drive.google.com/file/d/1q6epGCrkvceZLg7hvO5f1X8D0dBGi2GE/view?usp=drive_link",
      "Plant Kingdom": "https://drive.google.com/file/d/1YotbE_4YJJJi1h-uWXCdQDzOceYm-kWo/view?usp=drive_link",
      "Animal Kingdom": "https://drive.google.com/file/d/1UddGmmhR3J4UQWJvw_hNAsf5vTRDGQG_/view?usp=drive_link",
      "Morphology of Flowering Plants": "https://drive.google.com/file/d/1Koq2Igce3UJXGVhDRwZqcW74kNxoI820/view?usp=drive_link",
      "Anatomy of Flowering Plants": "https://drive.google.com/file/d/1YHMfaby7edR7gnJdXNqGY0_3xSjcj4aj/view?usp=drive_link",
      "Structural Organisation in Animals": "https://drive.google.com/file/d/1LOcdPmky49w3QmtttC_8E0ppL8WCbS8u/view?usp=drive_link",
      "Cell Structure and Function": "https://drive.google.com/file/d/1R8ngVVpA6hvwp0Ok8qKPjtKgQgiRCnmL/view?usp=drive_link",
      "Biomolecules": "https://drive.google.com/file/d/19dAgFB6Y8QhOJ-rA_OPar4JQDQV-4BAq/view?usp=drive_link",
      "Cell Cycle and Cell Division": "https://drive.google.com/file/d/1KOK-uYf78kNI4eDCEz4k_5mUtZXcHooV/view?usp=drive_link",
      "Transport in Plants": "https://drive.google.com/file/d/1HfUpPfEBBFlSsCmdrZ8E58evwF3AFEhv/view?usp=drive_link",
      "Mineral Nutrition": "https://drive.google.com/file/d/1DL75ETJgONwkUiNZUU4MudL0aFGe08Rp/view?usp=drive_link",
      "Photosynthesis in Higher Plants": "https://drive.google.com/file/d/1P-1-4lMAryQy7Om4IK_SgDglWFqk0cyR/view?usp=drive_link",
      "Respiration in Plants": "https://drive.google.com/file/d/1TR6M_739Y9ih7pHhjSFtkPjR-6Vqf98R/view?usp=drive_link",
      "Plant Growth and Development": "https://drive.google.com/file/d/1vM9kgnf4FIE8cqQe31qgUYhj8s3-PiFV/view?usp=drive_link",
      "Digestion and Absorption": "https://drive.google.com/file/d/1FQ8mbNgI_-RN3j4tNvNNXxu9tc7Cq2Kr/view?usp=drive_link",
      "Breathing and Exchange of Gases": "https://drive.google.com/file/d/17EIDSnHaGfEguXQYmq8k04siXpSn10_9/view?usp=drive_link",
      "Body Fluids and Circulation": "https://drive.google.com/file/d/18yE3LVvtckuFmsC-K4txg0vHE1Bzza3P/view?usp=drive_link",
      "Excretory Products and their Elimination": "https://drive.google.com/file/d/1nnP7pjVT6bEwIB9AL179k3bubsvi0PKE/view?usp=drive_link",
      "Locomotion and Movement": "https://drive.google.com/file/d/1i9ulYPryq82yR5BkO9Let5E78_DeE5XQ/view?usp=drive_link",
      "Neural Control and Coordination": "https://drive.google.com/file/d/1zUBNH2hT3GEBtPoP2qSkYLFSQYsZ9Gon/view?usp=drive_link",
      "Chemical Coordination and Integration": "https://drive.google.com/file/d/15HDBQW1-fUdkzbVQPsPIQmAViHctbzrK/view?usp=drive_link",
      "Reproduction in Organisms": "https://drive.google.com/file/d/1Yw_7BD86lieYxuwqExUwOyoJ_meaHbkb/view?usp=drive_link",
      "Sexual Reproduction in Flowering Plants": "https://drive.google.com/file/d/1g5U-EPPfvvr-bhQyt4HMlVEMhXUE9jU7/view?usp=drive_link",
      "Human Reproduction": "https://drive.google.com/file/d/14VNEdTtjaFkVDWGt5zibTu_2CaaY6KYE/view?usp=drive_link",
      "Reproductive Health": "https://drive.google.com/file/d/1y3XA-04cjxvy2jVIXEoUoM6hmZk23WiC/view?usp=drive_link",
      "Principles of Inheritance and Variation": "https://drive.google.com/file/d/1qbyjqQdEGna5sEdr2D4Uvctu_fAQfHfC/view?usp=drive_link",
      "Molecular Basis of Inheritance": "https://drive.google.com/file/d/1T3Qf2hUa_9pe7WBWOLgCMl4qqUx7BbCt/view?usp=drive_link",
      "Evolution": "https://drive.google.com/file/d/1egm39tzor2FWcB-Dt_ODzVFJXIo-oKkM/view?usp=drive_link",
      "Genetics and Evolution": "https://drive.google.com/file/d/164uName7sSiO32982ADEoDoji1t2WDF4/view?usp=drive_link",
      "Human Health and Disease": "https://drive.google.com/file/d/1ecno7enyNqlQE23oHmltoj1SqVJpQMut/view?usp=drive_link",
      "Microbes in Human Welfare": "https://drive.google.com/file/d/1UaGd2521I2oxfnTYxMPWmjt3NFEZ2EmU/view?usp=drive_link",
      "Biotechnology: Principles and Processes": "https://drive.google.com/file/d/1KXsRxWWj71-gw4NNumgOxWM0hCsnzYd-/view?usp=drive_link",
      "Biotechnology and its Applications": "https://drive.google.com/file/d/125lYTCcl0zYddY085Qq_ZfRo8Abwny7B/view?usp=drive_link",
      "Ecosystem": "https://drive.google.com/file/d/1egm39tzor2FWcB-Dt_ODzVFJXIo-oKkM/view?usp=drive_link",

    },
  },

  pyqs: {
    physics: {
      "Unit and Dimensions": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/1-units-and-measurements/886514",
      "Kinematics": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/1-units-and-measurements/886228",
      "Projectile Motion": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/2-motion-in-a-straight-line/886227",
      "Newton's Laws of Motion": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/3-motion-in-a-plane/886226",
      "Work, Energy & Power": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/4-laws-of-motion/886225",
      "Rotational Motion": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/5-work-energy-and-power/886224",
      "Gravitation": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/6-system-of-particles-and-rotational-motion/886223",
      "Mechanical Properties of Solids": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/7-gravitation/886222",
      "Mechanical Properties of Fluids": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/8-mechanical-properties-of-solids/886221",
      "Thermal Properties of Matter": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/9-mechanical-properties-of-fluids/886220",
      "Thermodynamics": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/10-thermal-properties-of-matter/886219",
      "Kinetic Theory of Gases": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/11-thermodynamics/886218",
      "Oscillations": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/12-kinetic-theory/886217",
      "Waves": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/13-oscillations/886216",
      "Electric Charges and Fields": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/14-waves/886215",
      "Electric Potential and Capacitance": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/15-electric-charges-and-fields/886214",
      "Current Electricity": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/16-electrostatic-potential-and-capacitance/886213",
      "Magnetic Effects of Current": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/17-current-electricity/886212",
      "Magnetism and Matter": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/18-moving-charges-and-magnetism/886211",
      "Electromagnetic Induction": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/19-magnetism-and-matter/886210",
      "Alternating Current": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/20-electromagnetic-induction/886209",
      "Electromagnetic Waves": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/21-alternating-current-ac/886208",
      "Ray Optics": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/22-electromagnetic-waves/886207",
      "Wave Optics": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/24-wave-optics/886206",
      "Atom" : "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/26-atoms/886204",
      "Nuclei" : "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/27-nuclei/886203",
      "Semiconductor": "https://www.selfstudys.com/books/neet-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/28-semiconductor-electronics/886202",
    },
    chemistry: {
     "Basic Concepts of Chemistry" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/1-some-basic-concepts-in-chemistry/886515",
      "Structure of Atom" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/1-some-basic-concepts-in-chemistry/886257",
      "Periodic Classification of Elements" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/12-surface-chemistry/886245",
      "Chemical Bonding" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/2-atomic-structure/886256",
      "States of Matter" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/4-chemical-thermodynamics/886253",
      "Thermodynamics" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/thermodynamics-class-11/428496",
      "Chemical Equilibrium" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/7-solutions/886250",
      "Ionic Equilibrium" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/8-chemical-equilibrium/886249",
      "Redox Reactions" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/redox-reactions-class-11/428494",
      "Hydrogen" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/14-general-principles-and-processes-of-isolation-of-metals/886243",
      "s-Block Elements" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/15-hydrogen/886242",
      "P-Block Elements" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/16-s-block-elements/886241",
      "IUPAC Nomenclature" : "https://www.scribd.com/document/727990495/16th-Mar-IUPAC-Nomenclature-Top-50-NEET-Questions-Last-20-years",
      "Isomerism" : "https://www.scribd.com/document/799122475/4-Isomerism-Chemistry-NEET-Work-Sheet",
      "General Organic Chemistry" : "https://www.scribd.com/document/722407948/Organic-Chemistry-36-y-Pyqs",
      "Hydrocarbons" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/22-hydrocarbons/886236",
      "Solutions" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/6-solid-state/886251",
      "Electrochemistry" : "https://www.scribd.com/document/788340573/23-Electrochemistry-Chemistry-Neet-Work-Sheet",
      "Chemical Kinetics" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/10-redox-reactions-and-electrochemistry/886247",
      "d & f Block Elements" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/17-p-block-elements/886240",
      "Coordination Compounds" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/18-d-and-f-block-elements/886239",
      "Haloalkanes & Haloarenes" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/haloalkanes-and-haloarenes/1115881",
      "Alcohols, Phenols & Ethers" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/alcohols-phenols-and-ethers/1115882",
      "Aldehydes, Ketones & Carboxylic Acids" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/aldehydes-ketones-and-carboxylic/1115883",
      "Amines" : "https://www.scribd.com/document/743824770/Amines-Past-NEET-papers",
      "Biomolecules" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/1000/chapter-wise/biology/biomolecules-pdf/120959",
      "Polymers" : "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/29-polymers/428473",
    },
    biology: {
      "Biological Classification": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/2-biological-classification/886295",
      "Plant Kingdom": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/3-plant-kingdom/886294",
      "Animal Kingdom": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/4-animal-kingdom/886293",
      "Morphology of Flowering Plants": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/5-morphology-of-flowering-plants/886292",
      "Anatomy of Flowering Plants": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/6-anatomy-of-flowering-plants/886291",
      "Structural Organisation in Animals": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/7-structural-organisation-in-animals/886290",
      "Cell: The Unit of Life": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/8-cell-the-unit-of-life/886289",
      "Cell Cycle and Cell Division": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/8-cell-the-unit-of-life/886289",
      "Transport in Plants": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/11-transport-in-plants/886286",
      "Mineral Nutrition": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/12-mineral-nutrition/886285",
      "Biomolecules": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/9-biomolecules/886288",
      "Photosynthesis in Higher Plants": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/13-photosynthesis/886284",
      "Respiration in Plants": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/14-respiration-in-plants/886283",
      "Plant Growth and Development": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/15-plant-growth-and-development/886282",
      "Digestion and Absorption": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/16-digestion-and-absorption/886281",
      "Breathing and Exchange of Gases": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/17-breathing-and-exchange-of-gases/886280",
      "Body Fluids and Circulation": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/18-body-fluids-and-circulation/886279",
      "Excretory Products and their Elimination": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/19-excretory-products-and-their-elimination/886278",
      "Locomotion and Movement": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/20-locomotion-and-movement/886277",
      "Neural Control and Coordination": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/21-neural-control-and-coordination/886276",
      "Chemical Coordination and Integration": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/22-chemical-coordination-and-integration/886275",
      "Reproduction in Organisms": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/23-reproduction-in-organisms/886274",
      "Sexual Reproduction in Flowering Plants": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/24-sexual-reproduction-in-flowering-plants/886273",
      "Human Reproduction": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/25-human-reproduction/886272",
      "Reproductive Health": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/26-reproductive-health/886271",
      "Principles of Inheritance and Variation": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/27-principles-of-inheritance-and-variation/886270",
      "Molecular Basis of Inheritance": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/28-molecular-basis-of-inheritance/886269",
      "Evolution": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/29-evolution/886268",
      "Human Health and Disease": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/30-human-health-and-diseases/886267",
      "Strategies for Enhancement in Food Production": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/31-strategies-for-enhancement-in-food-production/886266",
      "Microbes in Human Welfare": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/32-microbes-in-human-walfare/886265",
      "Biotechnology: Principles and Processes": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/33-biotechnology-principles-and-processes/886264",
      "Biotechnology and its Applications": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/34-biotechnology-and-its-applications/886263",
      "Organisms and Populations": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/35-organisms-and-population/886262",
      "Ecosystem": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/36-ecosystem/886261",
      "Biodiversity and Conservation": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/37-biodiversity-and-its-conservation/886260",
      "Environmental Issues": "https://www.selfstudys.com/advance-pdf-viewer/neet-previous-year-paper/english/chapter-wise/biology-chapter-wise-pyp/38-environmental-issues/886259",

    },
  },

  // ── 3. ONE SHOT VIDEOS ────────────────────────────────────────────────
  //  Developer: Add YouTube URLs for each chapter
  oneshot: {
    physics: {
      "Unit and Dimensions": "https://www.youtube.com/live/TRr1V8TQr_0?si=oC1XI8TElmuCuVQL",
      "Vector and Scalar Quantities": "https://www.youtube.com/live/XRm7BxCPgkQ?si=BKclE_STR7mjf0NE",
      "Kinematics": "https://www.youtube.com/live/l0Is0odX8NE?si=K0W4OAOJlnIZEyQB",
      "Projectile Motion": "https://www.youtube.com/live/LFCEwdfUubI?si=j_LUa8RSE9p6r1g6",
      "Newton's Laws of Motion": "https://www.youtube.com/live/lCZbjs6_UZk?si=Fy1IgY7zyxAiWi9e",
      "Work, Energy & Power": "https://www.youtube.com/live/OvgeC6FnvZY?si=XFtmWAP9ajY1ENzj",
      "Circular Motion": "https://www.youtube.com/live/ZQI1veD_Ui0?si=pnsoeQ9CFLGYIWFI",
      "Center of Mass": "https://www.youtube.com/live/f-A3d4Yf6OA?si=QzJXIf0qxxgmVL_c",
      "Rotational Motion": "https://www.youtube.com/live/FA-Z1c4eohM?si=s5TJ0k-GKvDOc80G",
      "Gravitation": "https://www.youtube.com/live/S4kuINtRPxo?si=fBavBKKH09JqYI_z",
      "Mechanical Properties of Solids & Fluids": "https://www.youtube.com/live/cXiGHR6yR4o?si=Pl-EBVl6z4ab560S",
      "Thermal Properties of Matter": "https://www.youtube.com/live/OWUoAnU2F4E?si=QzPvSL34TE_y-3lS",
      "Kinetic Theory of Gases & Thermodynamics": "https://www.youtube.com/live/Hv4OiOb_fXU?si=vRT9wpmpMBmm1fF6",
      "Oscillations": "https://www.youtube.com/live/nIfg52gW-2Y?si=qH5fTvfmnAd8QNOi",
      "Waves": "https://www.youtube.com/live/Dg2_7Ej2YVk?si=Nm8Hj1ER2Xu0VzTH",
      "Electric Charge and Field": "https://www.youtube.com/live/r7bxq7keBpo?si=xHHShR7t912_3Tb4",
      "Electric Potential and Capacitance": "https://www.youtube.com/live/W3XdrIcyU8E?si=cHnVlpzoTNOF98X-",
      "Current Electricity": "https://youtu.be/30zx6GKG-xk?si=7jzoGW7Bo7FHBvoO",
      "Magnetic Effects of Current": "https://youtu.be/vbpWeNwjGZY?si=94q869hyTg_x1r27",
      "Magnetism and Matter": "https://youtu.be/Grc2asN_xpk?si=vy9J5HPeLFmqLw7M",
      "Electromagnetic Induction": "https://youtu.be/j8V8ke5uQeg?si=mbhxBGJGqGdzyEhi",
      "Alternating Current": "https://youtu.be/ZHAatA7i0Tk?si=KACP_bYW8O24uGBy",
      "Electromagnetic Waves": "https://youtu.be/ZHAatA7i0Tk?si=7JVXanWy2AQ-Tuxv",
      "Ray Optics": "https://www.youtube.com/live/Ta6nCaTdhBM?si=xgF9jGGUth82fkNA",
      "Wave Optics": "https://www.youtube.com/live/-AsGWByk30s?si=j6hDIk77HPOGbbqb",
      "Dual Nature of Matter": "https://youtu.be/DA_QBYon_sM?si=k09kCeuC_xHsWakK",
      "Atoms & Nuclei": "https://www.youtube.com/live/tdNz09V6Jhg?si=U3Wm7sDhFNULIuXv",
      "Semiconductor": "https://youtu.be/-4X9On6Weuc?si=9uKNsLJIIFkHtYXg",
    },
    chemistry: {
      "Basic Concepts of Chemistry": "https://www.youtube.com/live/CFZPI-cTV1s?si=Z3I_DcvZn4UA7wKB",
      "Structure of Atom": "https://www.youtube.com/live/Gko11YmTZL0?si=6fTDydyn-qln-ZrW",
      "Periodic Classification of Elements": "https://www.youtube.com/live/888QmOUMrDE?si=HVsk7u2bD7AFvX2R",
      "Chemical Bonding": "https://www.youtube.com/live/7dY8KOfPro0?si=FmFpOiAoH_grlQDP",
      "Thermodynamics": "https://www.youtube.com/live/Kr4ijuj6llM?si=Uut-TjFtG4IjcuUB",
      "Chemical Equilibrium": "https://www.youtube.com/live/YpclpYZU9Ks?si=fkxCuF5de5QLJaRR",
      "Ionic Equilibrium": "https://www.youtube.com/live/glL_vCk6Ys8?si=ac2lPaQN-LwbSO51",
      "Redox Reactions & Surface Chemistry": "https://youtu.be/mmpAtd6z2u4?si=ulrORzvfPpzmO8rk",
      "IUPAC Nomenclature": "https://www.youtube.com/live/SDolHieq6nU?si=Ha6bJKJ7nLdLdXux",
      "Isomerism": "https://www.youtube.com/live/OM97SXsit1w?si=MgDTBa6gtmEiBISV",
      "General Organic Chemistry": "https://www.youtube.com/live/pAnisF90YQU?si=h3gKSB6aOkUrDxHB",
      "Hydrocarbons": "https://www.youtube.com/live/-Hb9dfeIvr8?si=RtJuxBbVzX5tBX46",
      "Solutions": "https://www.youtube.com/live/LNBQgqi2p4c?si=eBnKxLMU3rKMpK4s",
      "Electrochemistry": "https://www.youtube.com/live/SXO6tT-94J8?si=BLTbG4Q4kF0m18HY",
      "Chemical Kinetics": "https://www.youtube.com/live/vNl85HO6Qi0?si=2Ts9lbu2cK7MfcKM",
      "p-Block Elements": "https://www.youtube.com/live/nG-SUyZAiGc?si=6I7Gt0LkW6Wh-0Ul",
      "d & f Block Elements": "https://youtu.be/wuDVHWTVnjg?si=006U5A4dwwXLaXUL",
      "Coordination Compounds": "https://www.youtube.com/live/lDSm5XgsuPY?si=W3zyM9-hrAnZT8Gm",
      "Haloalkanes & Haloarenes": "https://www.youtube.com/live/K1Wky5onOEM?si=bLkzRzzcuLk0y4CV",
      "Alcohols, Phenols & Ethers": "https://www.youtube.com/live/zoTnxlTlVXc?si=HCvhRdyaXuU8v01i",
      "Aldehydes, Ketones & Carboxylic Acids": "https://www.youtube.com/live/_FEorQ9tQcc?si=Fv0IiDw8dRBHWwY_",
      "Amines": "https://www.youtube.com/live/Toy1XLnfdX8?si=9b5cHIAKLKb9n6Ur",
      "Biomolecules": "https://youtu.be/CN0CV_U3htc?si=6PPsir6XWE6fuy-o",
      "Salt Analysis": "https://www.youtube.com/live/fnRjIZs8UAA?si=XvK0lWNUbulNXhDp",
    },
    biology: {
      "Biological Classification": "https://www.youtube.com/live/W-85AKQ51Vg?si=vQE5PplU5MBiYXRs",
      "Plant Kingdom": "https://www.youtube.com/live/vde2AZxr6Cw?si=opEb6MplsgkVd-6J",
      "Animal Kingdom": "https://youtu.be/HEJvUY3l8eY?si=i3rjVtp8URdcxpp5",
      "Morphology of Flowering Plants": "https://www.youtube.com/live/75CsrOPRXVM?si=abVvTEODZlc4Fx2S",
      "Anatomy of Flowering Plants": "https://www.youtube.com/live/NmwR6lweffc?si=d9adyVD60br9nabg",
      "Structural Organisation in Animals": "https://www.youtube.com/live/hlQh29qCZ9U?si=ygL0CzuJPLMMOgti",
      "Cell: The Unit of Life": "https://www.youtube.com/live/UnlG0wCuXx0?si=Ap4dCEWQtTbXlVJm",
      "Cell Cycle and Cell Division": "https://www.youtube.com/live/HflKdigHpvI?si=87Td-pUKsY2sHOky",
      "Photosynthesis in Higher Plants": "https://www.youtube.com/live/axI_jcIzE0U?si=cRU-lt8FriCQXavs",
      "Respiration in Plants": "https://www.youtube.com/live/TPkkSJvkwQU?si=d8s_hVZ4wqxZV3up",
      "Breathing and Exchange of Gases": "https://www.youtube.com/live/z18WRZm7FtA?si=jZJ3Qw0aYB6refyX",
      "Body Fluids and Circulation": "https://www.youtube.com/live/Q25SLcqe2_g?si=10zcBrGjUP12EzmZ",
      "Excretory Products and their Elimination": "https://www.youtube.com/live/G-g8yle8FMk?si=39YA60riZrKsCpoN",
      "Locomotion and Movement": "https://www.youtube.com/live/Q5jluBG-yoM?si=MR-sOMchLT0hfExo",
      "Neural Control and Coordination": "https://www.youtube.com/live/2lfBwN6YnYQ?si=3sGY3bZlJv-LejMy",
      "Chemical Coordination and Integration": "https://www.youtube.com/live/RMV7fzGc98Y?si=z3NAjDEXkGDqctuG",
      "Human Physiology": "https://www.youtube.com/live/8qMEmWjt7zg?si=pQZ9_kq-idn261jH",
      "Sexual Reproduction in Flowering Plants": "https://www.youtube.com/live/vtuYmW-ahyc?si=IfH1AuDbRrYSABnN",
      "Human Reproduction": "https://www.youtube.com/live/Zwan2QAAbAo?si=LLRR4_8FZmMsTRVY",
      "Reproductive Health": "https://www.youtube.com/live/LDOBcSv3KqY?si=iuRRhpEnS4uP-Sot",
      "Principles of Inheritance and Variation": "https://youtu.be/yylN99wlIYU?si=W0BvkM3s-nf0hKUg",
      "Molecular Basis of Inheritance": "https://youtu.be/bptWgjQ_jFA?si=leiq7W9jLgsJJJrq",
      "Evolution": "https://www.youtube.com/live/fzvvIJDMn3Y?si=W5s4rFP-GNbFTGdE",
      "Genetics and Evolution": "https://www.youtube.com/live/vuN3HucVlg0?si=BZKvQATyqKSA0fe3",
      "Human Health and Disease": "https://www.youtube.com/live/qAfP64kuUu8?si=-xrdf2HZRKTOiJ0d",
      "Microbes in Human Welfare": "https://www.youtube.com/live/Tv4lRVWyVcI?si=uMvCPfdbZO4JX-Kb",
      "Biotechnology: Principles and Processes": "https://www.youtube.com/live/e-11dG8-AL4?si=LTp65bwpbU3aeeBp",
      "Biotechnology and its Applications": "https://www.youtube.com/live/ys2UlRQTU1A?si=9vPj4RNKGxbwClbv",
      "Organisms and Populations": "https://www.youtube.com/live/8b9kIBmNT34?si=z0AXdLMxykL0AT6q",
      "Ecosystem": "https://www.youtube.com/live/WQN1hPgfvwk?si=gwfBKa4eOPs4-Vcq",
      "Biodiversity and Conservation": "https://www.youtube.com/live/pPKXSOhOmi8?si=FrjVgvNA7rvL4MBs",
      "Biomolecules": "https://www.youtube.com/live/gaG3kXEj1d4?si=MfINYrJWiz7BRAvU",
    },
  },

  practiceQuestions: {
    physics: {
      "Unit and Dimensions": "https://drive.google.com/file/d/1NzTnP2qzrMQNEHQlFo4-0kVv_eErskRW/view?usp=drive_link",
      "Vector and Scalar Quantities": "https://drive.google.com/file/d/1OpZPhJDmSHbNCbaePhiW_tNPXhZgthC-/view?usp=drive_link",
      "Kinematics": "https://drive.google.com/file/d/18e_vmKEwJVTCMcsNcPsAEiYZpzVZip7c/view?usp=drive_link",
      "Projectile Motion": "https://drive.google.com/file/d/10gYLx-lqNzoWUdd_0gEVEKup9HkA7blG/view?usp=drive_link",
      "Newton's Laws of Motion": "https://drive.google.com/file/d/1MUawUyG_0KDzfNAn6NmG8oJH5jDADPLc/view?usp=drive_link",
      "Work, Energy & Power": "https://drive.google.com/file/d/1EpLo5nOYwlY6J3l4PjDCLZ5pMUrRmGPN/view?usp=drive_link",
      "Circular Motion": "https://drive.google.com/file/d/1Ix9-eGqGp6iRy03A9OMPepNQPUY7LrUL/view?usp=drive_link",
      "Center of Mass": "https://drive.google.com/file/d/1YL3sP07s9oqKD5iDsgrdvAMmNp0J5ghT/view?usp=drive_link",
      "Rotational Motion": "https://drive.google.com/file/d/167nwbodfrktDyqpBk-aG1mzpyh-V_EZL/view?usp=drive_link",
      "Gravitation": "https://drive.google.com/file/d/1Z7Yv_2QOYAfhk1i6cA4QzZs5UI5bnWzl/view?usp=drive_link",
      "Mechanical Properties of Solids": "https://drive.google.com/file/d/14nP1nCO9VDmVyKS9rVIjgvL80OxYLRLv/view?usp=drive_link",
      "Mechanical Properties of Fluids": "https://drive.google.com/file/d/1KSvpDvGCAEoxn_fEpr_5MOtU927k7AR7/view?usp=drive_link",
      "Thermal Properties of Matter": "https://drive.google.com/file/d/1dtL74k0aIDZV90HLn7NoDgY30wWgfuMx/view?usp=drive_link",
      "Kinetic Theory of Gases": "https://drive.google.com/file/d/1ZXp4jAmva7zuy0WLUZTJW71Tso4hA4ki/view?usp=drive_link",
      "Thermodynamics": "https://drive.google.com/file/d/1MXGCUfpCjIYcng8e5s8rd8v-gIQqxal_/view?usp=drive_link",
      "Oscillations": "https://drive.google.com/file/d/1DuA-3cUzTh9J6A4tQZuWvYzgOD8pAZ4q/view?usp=drive_link",
      "Waves": "https://drive.google.com/file/d/13fw-4l9xTF-cZE7ZerXA-YQmetjtHSAC/view?usp=drive_link",
      "Electric Charge and Field": "https://drive.google.com/file/d/1yTB5BudOu5quRZ5GJIr_5IZHf_wc8Di1/view?usp=drive_link",
      "Electric Potential and Capacitance": "https://drive.google.com/file/d/1jhZVaKYzPouJt_tge-BYvf-avOeRFRvq/view?usp=drive_link",
      "Capacitance": "https://drive.google.com/file/d/1gtjt0MNz3Pnd44I-_M-Jj18ozpk2lC4f/view?usp=drive_link",
      "Current Electricity": "https://drive.google.com/file/d/176c9180HMqwnRnhO-5-c1hkdz2RxnULt/view?usp=drive_link",
      "Magnetic Effects of Current": "https://drive.google.com/file/d/10Z2Z9AjOj6Qjdq30if5YZ1j7OWU7NUHN/view?usp=drive_link",
      "Magnetism and Matter": "https://drive.google.com/file/d/1UZKYNG86xbobMI79_eITEIkQ94VdYlfn/view?usp=drive_link",
      "Electromagnetic Induction": "https://drive.google.com/file/d/1PtaHpa2bOM6oAKGjVi6x2iFjqE6K4p2J/view?usp=drive_link",
      "Alternating Current": "https://drive.google.com/file/d/1IguktWTE7ONXpNGmTaDxuzu6H5EIrTKN/view?usp=drive_link",
      "Electromagnetic Waves": "https://drive.google.com/file/d/1oSYbV9AG8NTHC8Ef37O7HL-rjY2z0HaZ/view?usp=drive_link",
      "Ray Optics": "https://drive.google.com/file/d/1_vTHzDEtf-dmbpIjbJ_Yh-32LN6IlzXk/view?usp=drive_link",
      "Wave Optics": "https://drive.google.com/file/d/196Ww7RihwHZ3RAmfFT3-67uBYxXPfOX8/view?usp=drive_link",
      "Dual Nature of Matter": "https://drive.google.com/file/d/1PHoIEGcrGJXOW7XL0qwdVz18VEj3haVR/view?usp=drive_link",
      "Atoms": "https://drive.google.com/file/d/1nFhKTJDd9uyF1XYqGluzFrrTlTzZ94sQ/view?usp=drive_link",
      "Nuclei": "https://drive.google.com/file/d/1QnSTV2Whkf7pTJ5T0ByxX-e3NZUu7vRV/view?usp=drive_link",
      "Semiconductor": "https://drive.google.com/file/d/1-86hQaO8JxAOmayHAICN0aXGREBv1J8u/view?usp=drive_link",
    },
    chemistry: {
      "Basic Concepts of Chemistry": "https://drive.google.com/file/d/1GR8iAzgtKJ61DKGCWSB-nMj6hu5dchWp/view?usp=drive_link",
      "Structure of Atom": "https://drive.google.com/file/d/14SchOnpMwmrSHg4DrhCYmq9wKdLkyi0U/view?usp=drive_link",
      "Periodic Classification of Elements": "https://drive.google.com/file/d/1vB8JOY4NgLRKnY3pRaqmjf2NzN1V19g3/view?usp=drive_link",
      "Chemical Bonding": "https://drive.google.com/file/d/1UDR8Rc6Ap1DXmEhxLBqVJJpx5yQXPanF/view?usp=drive_link",
      "Thermodynamics": "https://drive.google.com/file/d/1R1JGR5PcdDqSw1u8srASBzNXb6X_CG7t/view?usp=drive_link",
      "Chemical Equilibrium": "https://drive.google.com/file/d/1wV106NKf65otnQTr7m81U22V_jmBZmxA/view?usp=drive_link",
      "Ionic Equilibrium": "https://drive.google.com/file/d/1BI1Iqu72stPvD6cyTDQ5uLDtr3tOtmNj/view?usp=drive_link",
      "Redox Reactions": "https://drive.google.com/file/d/1rWDu9R4cqXTNBqM1aT43hrfAKi0rsxQp/view?usp=drive_link",
      "Surface Chemistry": "https://drive.google.com/file/d/1b-0ItR7WBR44uAyZ49Mga1ARv9WQ5Xzg/view?usp=drive_link",
      "IUPAC Nomenclature": "https://drive.google.com/file/d/1WMbTaKRBMqFeG1w9KsQOgv7OZi5CGhTJ/view?usp=drive_link",
      "Isomerism": "https://drive.google.com/file/d/1MGYUbmzYrivFLvkJx2Zijft93REZEz3l/view?usp=drive_link",
      "General Organic Chemistry": "https://drive.google.com/file/d/1x6frBH2zgVlkdFCjQ8tE0CruClLLrqSZ/view?usp=drive_link",
      "Hydrocarbons": "https://drive.google.com/file/d/1rPeRsWfutHGhNVqzAUDpQ7-xrcRGM89h/view?usp=drive_link",
      "Solutions": "https://drive.google.com/file/d/1dUwgilSPmsN_dbaDxhVjilhB3xjMOCjO/view?usp=drive_link",
      "Electrochemistry": "https://drive.google.com/file/d/1cthZSAhFsyFFocG5cDSMDyb2-NGi609r/view?usp=drive_link",
      "Chemical Kinetics": "https://drive.google.com/file/d/1qyVxwHR_grTT9fFK5Lj2io2nb8wlGKN0/view?usp=drive_link",
      "p-Block Elements": "https://drive.google.com/file/d/1F1pLfKndwQYVPerx9HRrPB7SLje2fVHy/view?usp=drive_link",
      "d & f Block Elements": "https://drive.google.com/file/d/1t-6G6gWvA76ar8eUIwOuI0M5TzNJzpCC/view?usp=drive_link",
      "Coordination Compounds": "https://drive.google.com/file/d/1O7OlHjVkxLD7cXwdHO4bek4GnKgSvWAy/view?usp=drive_link",
      "Haloalkanes & Haloarenes": "https://drive.google.com/file/d/1HpcGE-tzaJxI4kZcWR69bq_sy9tfwp0S/view?usp=drive_link",
      "Alcohols, Phenols & Ethers": "https://drive.google.com/file/d/1Or4UrSg8Mw-ClJ4zvW1IXQtwF-Hina4s/view?usp=drive_link",
      "Aldehydes, Ketones & Carboxylic Acids": "https://drive.google.com/file/d/1IY21SdaDJhvCmdj47NJtmLiedhE8zbMx/view?usp=drive_link",
      "Amines": "https://drive.google.com/file/d/1a8r8JwwLXVP_yOppDA0Q0lqLxSkWHxDB/view?usp=drive_link",
      "Biomolecules": "https://drive.google.com/file/d/1TDhhaAiBtxrQuexUWQBtt3miS8fl7ted/view?usp=drive_link",
      "Salt Analysis": "https://drive.google.com/file/d/1k-0OgplpG8ChLLEM55mwKJPAqPiWjEtK/view?usp=drive_link",
    },
    biology: {
      "Biological Classification": "https://drive.google.com/file/d/1bMNzXMkFI6vmf-dIJRbcWXcWilptmf3N/view?usp=drive_link",
      "Plant Kingdom": "https://drive.google.com/file/d/1TuAkvbgm6Gk3MyLKuYsxpdsOyTAXTdQ0/view?usp=drive_link",
      "Animal Kingdom": "https://drive.google.com/file/d/12W0lPxsg8xb79Qgg5qG6JEHxolziacpZ/view?usp=drive_link",
      "Morphology of Flowering Plants": "https://drive.google.com/file/d/1mhdMYcZcILWoMtxiCt8l3CH-3WHF4FuY/view?usp=drive_link",
      "Anatomy of Flowering Plants": "https://drive.google.com/file/d/1NAfEtgcOXD8KoujhCWiIP8HxDf9X2TkX/view?usp=drive_link",
      "Structural Organisation in Animals": "https://drive.google.com/file/d/17XOthw7cnTFazUdYsuGTFSeEJBDUQX3F/view?usp=drive_link",
      "Cell: The Unit of Life": "https://drive.google.com/file/d/1lWQ-T_jIerfUMxY62OcMQmIgwZ8vqS_m/view?usp=drive_link",
      "Cell Cycle and Cell Division": "https://drive.google.com/file/d/14H8V3S-2aYToWB5FuisNwmeHNJUR5iJ8/view?usp=drive_link",
      "Photosynthesis in Higher Plants": "https://drive.google.com/file/d/14Vy3RlRLArTKY9Vr1AE_S-yOwiDvjuD1/view?usp=drive_link",
      "Respiration in Plants": "https://drive.google.com/file/d/13QfT4z79FTjqUNQ-FLGso2bTGetAzC8D/view?usp=drive_link",
      "Breathing and Exchange of Gases": "https://drive.google.com/file/d/1aevwtgHLIkJPsH_wm7O0nAEkhNwPkggD/view?usp=drive_link",
      "Body Fluids and Circulation": "https://drive.google.com/file/d/1mAwK-uqUWwVN7aaUzrMxPEYvFNPWzYq0/view?usp=drive_link",
      "Excretory Products and their Elimination": "https://drive.google.com/file/d/1i3r860lBMxm6dGOTk2dcUZvYq7eUra0O/view?usp=drive_link",
      "Locomotion and Movement": "https://drive.google.com/file/d/1eVzOODF3bnyoW8kAQ8LM7dfzgnPLnaYj/view?usp=drive_link",
      "Neural Control and Coordination": "https://drive.google.com/file/d/1QLIZf43KzkwybFLABEiuizO6jbFkL9en/view?usp=drive_link",
      "Chemical Coordination and Integration": "https://drive.google.com/file/d/1Fo4hpXm6Wvp4HeyNAIpE6leSAt9Ka4bF/view?usp=drive_link",
      "Sexual Reproduction in Flowering Plants": "https://drive.google.com/file/d/1Wi4bjNKnnn6NNx7qexYskMlLA0ZNE2tv/view?usp=drive_link",
      "Human Reproduction": "https://drive.google.com/file/d/19TwKqen8-ASinkzQJeqz-PgKBukGi9Fh/view?usp=drive_link",
      "Biomolecules": "https://drive.google.com/file/d/1LxrV1zoNyhwmjkFQeiJPiuX6YGkg6z9S/view?usp=drive_link",
      "Reproductive Health": "https://drive.google.com/file/d/1qz5DmKtiUpRn9jVsA-Ll6ZCLwDDoPqNN/view?usp=drive_link",
      "Principles of Inheritance and Variation": "https://drive.google.com/file/d/149vrRv7ZhnIHQyvwFkpwpnr1_881awOP/view?usp=drive_link",
      "Molecular Basis of Inheritance": "https://drive.google.com/file/d/1N6LXx62_cETSpXL891Cpr5BAhZ4rVSv-/view?usp=drive_link",
      "Evolution": "https://drive.google.com/file/d/1HZ7VvVEMiaEsHOUu7c61uEhjnV2w2vM6/view?usp=drive_link",
      "Human Health and Disease": "https://drive.google.com/file/d/1y4zPvinUJgnm636ev4uFvzhogzgTcvLz/view?usp=drive_link",
      "Microbes in Human Welfare": "https://drive.google.com/file/d/1C0g61yAQP5Iq_AUe7n1D1Z5g8jr6tj-_/view?usp=drive_link",
      "Biotechnology: Principles and Processes": "https://drive.google.com/file/d/1pRcNJgNuBorz1fAKRqmiLsTyWR4JngNN/view?usp=drive_link",
      "Biotechnology and its Applications": "https://drive.google.com/file/d/10ejmL26r7Q77vPFH3IIjVZo4cZuIcHav/view?usp=drive_link",
      "Organisms and Populations": "https://drive.google.com/file/d/1WAoIQYrLOQD85VCIWP3YwQcSZmWIuxP0/view?usp=drive_link",
      "Biodiversity and Conservation": "https://drive.google.com/file/d/1uMG0PDFjYFHW2tOcIST5D_Ny4HTeSofO/view?usp=drive_link",
    },
  },

  // ── 5. MOCK TESTS (PDF-based) ─────────────────────────────────────────
  //  Developer: Add pdfUrl for each mock test
  mockTests: [
    { title: "NEET Full Mock Test 1", pdfUrl: "https://drive.google.com/file/d/1j_PiC-6y86RgTGb9LRht9pHa5saiECyS/view?usp=drive_link" },
    { title: "NEET Full Mock Test 2", pdfUrl: "https://drive.google.com/file/d/12xi7PRQ4P68p5DZ-OiwGiLr9Y9716IER/view?usp=drive_link" },
    { title: "NEET Full Mock Test 3", pdfUrl: "https://drive.google.com/file/d/1BMfBFQCxPNWvYCpEufSHS_Jh29bFGECo/view?usp=drive_link" },
    { title: "NEET Full Mock Test 4", pdfUrl: "https://drive.google.com/file/d/1lcSix8JhORVy9o-PVDELs5opD_WSPhb6/view?usp=drive_link" },
    { title: "NEET Full Mock Test 5", pdfUrl: "https://drive.google.com/file/d/1IyQ8whGyATTE9m6bZwmcH8P619nU-IlV/view?usp=drive_link" },
    { title: "NEET Full Mock Test 6", pdfUrl: "https://drive.google.com/file/d/1kNoRNX99pf9lqUvN3Mcw0P9nIBzVjFT9/view?usp=drive_link" },
    { title: "NEET Full Mock Test 7", pdfUrl: "https://drive.google.com/file/d/1kyn3xB3TPLdrrsIeJVTbWTBIWWnEEx8G/view?usp=drive_link" },
    { title: "NEET Full Mock Test 8", pdfUrl: "https://drive.google.com/file/d/1d8PFVJKHOtwUZwTUqoesdKOYqeYkSMKt/view?usp=drive_link" },
    { title: "NEET Full Mock Test 9", pdfUrl: "https://drive.google.com/file/d/1WsUF3UFdHc2dtSSK50XThHfIMKNMemL7/view?usp=drive_link" },
    { title: "NEET Full Mock Test 10", pdfUrl: "https://drive.google.com/file/d/1nQ-O6NeykoHStnquswyg9YqUR6amf_TH/view?usp=drive_link" },
    { title: "NEET Full Mock Test 11", pdfUrl: "https://drive.google.com/file/d/1-OjNveGrZ9DDBWD-Uvx2gwxor7N3YBWW/view?usp=drive_link" },
    { title: "NEET Full Mock Test 12", pdfUrl: "https://drive.google.com/file/d/1EmvVxdGj8C2tdSKaYEXCQJOlzRxVoS1s/view?usp=drive_link" },
    { title: "NEET Full Mock Test 13", pdfUrl: "https://drive.google.com/file/d/1StjmG5w2sdIfrnGBryxUQZ4zr07AG3-e/view?usp=drive_link" },
    { title: "NEET Full Mock Test 14", pdfUrl: "https://drive.google.com/file/d/1IuQWVnN1xyZa4xAWXSk0szNrcqdkcfH4/view?usp=drive_link" },
    { title: "NEET Full Mock Test 15", pdfUrl: "https://drive.google.com/file/d/1fI5G-Naot32Gw5P3m_IQEspCuJXyMzbm/view?usp=drive_link" },
  ],

  // ── 6. BOOK REFERENCES ────────────────────────────────────────────────
  //  Developer: Add pdfUrl for each book
  books: {
    physics: [
      { title: "DC PANDAY VOL-1", author: "DC Pandey", desc: "Best for practice and speed building. ",              pdfUrl: "https://www.scribd.com/document/738843071/Dc-Pandey-Objective-Neet-Volume-1", color: "from-blue-600 to-indigo-600" },
      { title: "DC PANDAY VOL-2", author: "DC Pandey", desc: "Best for practice and speed building.",               pdfUrl: "https://www.scribd.com/document/703087778/DC-Pandey-Volume-2-Cropped", color: "from-indigo-600 to-violet-600" },
      { title: "NCERT Xtract ", author: "Disha", desc: "Massive question bank with detailed solutions.",            pdfUrl: "https://drive.google.com/file/d/12AwoOFVuarN8WJsYBdEyxZIcUPzgPyQX/view?usp=drive_link", color: "from-violet-600 to-purple-600" },
      { title : "NEET in 45 Days (Physics)", author: "Pradeep", desc: "Comprehensive coverage of all NEET topics.", pdfUrl: "https://drive.google.com/file/d/1OrsI2TM7LgIAO2B6MhXzJc0fZCI8LTxs/view?usp=drive_link", color: "from-purple-600 to-pink-600" },
      { title: "Physics Capsule", author: "MTG", desc: "Concise notes for last-minute revision.",                   pdfUrl: "https://drive.google.com/file/d/1rQfxyfQhKO3ynozHobXhLSSCmrLFPFML/view?usp=drive_link", color: "from-pink-600 to-red-600" },
      { title: "Physics Race", author: "MTG", desc: "High-quality MCQs for practice.",                              pdfUrl: "https://drive.google.com/file/d/1HNwFOWMdZlnP68iiMSA8hM7-Oba-Rjlk/view?usp=drive_link", color: "from-red-600 to-orange-600" },
    ],
    chemistry: [
      { title: "Allen Module", author: "MTG", desc: "Line-by-line MCQs extracted from NCERT.",                                                  pdfUrl: "https://drive.google.com/file/d/1Q68z_QRIrsHzxEm_hKdP5vD2_RYZEQQx/view?usp=drive_link", color: "from-teal-600 to-cyan-600" },
      { title: "MS Chouhan – Elementary Organic Chemistry", author: "MS Chouhan", desc: "Perfect for mastering NEET-level organic mechanisms.", pdfUrl: "https://www.scribd.com/document/982071190/MS-Chauhan-Neet", color: "from-cyan-600 to-blue-600" },
      { title : "NEET in 45 Days (chemistry)", author: "Pradeep", desc: "Comprehensive coverage of all NEET topics.",                           pdfUrl: "https://drive.google.com/file/d/1iwHFfPDo9VVvFQlDyFOIsHnoswbPGp7V/view?usp=drive_link", color: "from-purple-600 to-pink-600" },
      { title: "All Name Reaction",                                            desc: "conceptual problems.",                         pdfUrl: "https://drive.google.com/file/d/1eO_HAlrKGpaOy9iw450ZpNE6sLvKHPud/view?usp=drive_link", color: "from-emerald-600 to-teal-600" },

    ],
    biology: [
      { title: "Botany Capsule", author: "MTG", desc: "The ultimate MCQ practice book for Biology.",                pdfUrl: "https://drive.google.com/file/d/1AokdO-mhA_NUGBMKQ0HjXnXhAkzHy4KZ/view?usp=drive_link", color: "from-emerald-600 to-teal-500" },
      { title: "Zoology Capsule", author: "Trueman", desc: "For detailed understanding of complex concepts.",       pdfUrl: "https://drive.google.com/file/d/19cpVe6SSo-MTFd1y2vFnO_CLBipZitli/view?usp=drive_link", color: "from-teal-500 to-cyan-500" },
      { title: "Momentum Booster", author: "NCERT", desc: "Direct source for 90% of NEET Biology questions.",       pdfUrl: "https://drive.google.com/file/d/1jzaeHcuB4Vjh0BH-2SYKtYsTW9a4pQDs/view?usp=drive_link", color: "from-green-500 to-emerald-600" },
      { title : "NEET in 45 Days (biology)", author: "Pradeep", desc: "Comprehensive coverage of all NEET topics.", pdfUrl: "https://drive.google.com/file/d/1cCZk3pJQsHlOjw9fcR5Lmg7rmPNySTvz/view?usp=drive_link", color: "from-purple-600 to-pink-600" },
    ],
  },
};

// ─── PER-RESOURCE CHAPTER LISTS (derived from RESOURCES keys) ────────────
const getResourceChapters = (resourceObj, subj, cls) => {
  if (!resourceObj || !resourceObj[subj]) return [];
  const allKeys = Object.keys(resourceObj[subj]);
  if (!cls) return allKeys;
  const classChapters = (cls === "11" ? CHAPTERS_11 : CHAPTERS_12)[subj] || [];
  const classSet = new Set(classChapters);
  const matched = classChapters.filter(ch => allKeys.includes(ch));
  const extras = allKeys.filter(ch => !classSet.has(ch)
    && !(cls === "11" ? CHAPTERS_12 : CHAPTERS_11)[subj]?.includes(ch));
  return [...matched, ...extras];
};

// ═══════════════════════════════════════════════════════════════════════════
//  ⬇  NOTHING BELOW THIS LINE NEEDS TO BE CHANGED FOR ADDING RESOURCES  ⬇
// ═══════════════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════════════
//  UI META & SETTINGS (Apple Glass Theme - NEET Edition)
// ═══════════════════════════════════════════════════════════════════════════

const SUBJECT_META = {
  physics: { label: "Physics", icon: "⚛", color: "#0A84FF", bg: "rgba(10,132,255,0.1)", darkBg: "rgba(10,132,255,0.15)", darkColor: "#5E5CE6" },
  chemistry: { label: "Chemistry", icon: "🧪", color: "#5E5CE6", bg: "rgba(94,92,230,0.1)", darkBg: "rgba(94,92,230,0.15)", darkColor: "#BF5AF2" },
  biology: { label: "Biology", icon: "🧬", color: "#30D158", bg: "rgba(48,209,88,0.1)", darkBg: "rgba(48,209,88,0.15)", darkColor: "#32D74B" },
};

const CLASS_META = [
  { key: "11", label: "Class 11", icon: "📘", desc: "Build your core medical foundation.", color: "#0A84FF" },
  { key: "12", label: "Class 12", icon: "📗", desc: "Master advanced topics for Board + NEET.", color: "#30D158" },
];

const FEATURES = [
  { key: "notes", icon: "📋", label: "Notes", desc: "Chapter-wise PDFs by developer", color: "#0A84FF", darkColor: "#64D2FF" },
  { key: "pyqs", icon: "📝", label: "PYQs", desc: "Chapter-wise PYQ PDFs", color: "#30D158", darkColor: "#32D74B" },
  { key: "oneshot", icon: "▶", label: "One Shot Videos", desc: "YouTube quick revision links", color: "#FF3B30", darkColor: "#FF453A" },
  { key: "practice", icon: "✏️", label: "Practice Questions", desc: "Chapter-wise practice questions", color: "#8B5CF6", darkColor: "#A78BFA" },
  { key: "mock", icon: "🏆", label: "Mock Tests", desc: "15 full-length NEET mocks (PDFs)", color: "#FF9500", darkColor: "#FF9F0A" },
  { key: "books", icon: "📚", label: "Book References", desc: "Top NEET books with PDFs", color: "#32ADE6", darkColor: "#64D2FF" },
];

const T = {
  card: (d) => d ? "rgba(10, 15, 30, 0.45)" : "rgba(255, 255, 255, 0.7)",
  solidBorder: (d) => d ? "rgba(255, 255, 255, 0.3)" : "rgba(0, 0, 0, 0.2)",
  shadow: (d) => d ? "0 24px 48px -12px rgba(0,0,0,0.8)" : "0 24px 48px -12px rgba(0,0,0,0.1)",
  primary: (d) => d ? "#FFFFFF" : "#1C1C1E",
  secondary: (d) => d ? "#EBEBF5" : "#3A3A3C",
  muted: (d) => d ? "#8E8E93" : "#8E8E93",
  rowBg: (d) => d ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.5)",
  rowHover: (d) => d ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0.9)",
};

// ═══════════════════════════════════════════════════════════════════════════
//  PREMIUM DEEP SEA & APPLE GLASS BACKGROUND
// ═══════════════════════════════════════════════════════════════════════════

const LEAF_EMOJIS = ["🍃", "🌿", "🍀", "🌱", "☘", "🍂"];

function FloatingLeaves({ isDark }) {
  const [leaves] = useState(() =>
    Array.from({ length: 22 }, () => ({
      id: Math.random(),
      emoji: LEAF_EMOJIS[Math.floor(Math.random() * LEAF_EMOJIS.length)],
      size: Math.random() * 18 + 14,
      left: Math.random() * 100,
      duration: Math.random() * 18 + 12,
      delay: Math.random() * 25,
      sway: Math.random() * 4 + 3,
      spin: Math.random() * 8 + 6,
      opacity: isDark ? Math.random() * 0.35 + 0.15 : Math.random() * 0.25 + 0.1,
    }))
  );

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3, overflow: "hidden" }}>
      {leaves.map((l) => (
        <div
          key={l.id}
          style={{
            position: "absolute",
            left: `${l.left}%`,
            top: "-8%",
            fontSize: l.size,
            opacity: l.opacity,
            filter: isDark ? `drop-shadow(0 0 6px rgba(48,209,88,0.4))` : "none",
            animation: `leafFall ${l.duration}s linear ${l.delay}s infinite, leafSway ${l.sway}s ease-in-out infinite, leafSpin ${l.spin}s linear infinite`,
            willChange: "transform",
          }}
        >
          {l.emoji}
        </div>
      ))}
    </div>
  );
}

function AppleGlassBackground({ isDark }) {
  const noiseUrl = `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E`;
  const bgMain = isDark ? "#020813" : "#F5F5F7";
  const deepSeaOverlay = "radial-gradient(circle at 50% 10%, rgba(6,78,59,0.2) 0%, transparent 80%)";

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: -1, overflow: "hidden", background: bgMain, transition: "background 0.5s" }}>
      {isDark && <div style={{ position: "absolute", inset: 0, background: deepSeaOverlay }} />}
      {/* Aurora Orbs — pure CSS animation for performance */}
      <div style={{ position: "absolute", top: "-20%", left: "-10%", width: "70vw", height: "70vw", background: isDark ? "radial-gradient(circle, rgba(48,209,88,0.15) 0%, transparent 70%)" : "radial-gradient(circle, rgba(48,209,88,0.08) 0%, transparent 70%)", filter: "blur(60px)", borderRadius: "50%", animation: "orbDrift1 20s linear infinite", willChange: "transform" }} />
      <div style={{ position: "absolute", bottom: "-10%", right: "-10%", width: "60vw", height: "60vw", background: isDark ? "radial-gradient(circle, rgba(10,132,255,0.15) 0%, transparent 70%)" : "radial-gradient(circle, rgba(10,132,255,0.08) 0%, transparent 70%)", filter: "blur(60px)", borderRadius: "50%", animation: "orbDrift2 25s linear infinite", willChange: "transform" }} />

      {/* Render floating leaves in both Dark & Light Mode */}
      <FloatingLeaves isDark={isDark} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url("${noiseUrl}")`, opacity: isDark ? 0.04 : 0.03, pointerEvents: "none", mixBlendMode: "overlay", zIndex: 2 }} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  SHARED UI COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════

// BackBtn removed — browser back gesture handles navigation

function PageTitle({ title, sub, isDark }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} style={{ marginBottom: 40 }}>
      <h1 style={{ fontSize: "clamp(2.5rem,5vw,3.8rem)", fontWeight: 800, color: T.primary(isDark), marginBottom: 8, letterSpacing: "-0.04em" }}>
        {title}
      </h1>
      {sub && <p style={{ color: T.secondary(isDark), fontSize: 18, fontWeight: 500 }}>{sub}</p>}
    </motion.div>
  );
}

function ChapterRow({ ch, i, isDark, right, onClick, color = "#0A84FF" }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} whileTap={{ scale: 0.98 }}
      style={{
        display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", borderRadius: 20,
        border: `2px solid ${hov ? color : T.solidBorder(isDark)}`, background: hov ? T.rowHover(isDark) : T.rowBg(isDark),
        backdropFilter: "blur(40px) saturate(180%)", cursor: "pointer", marginBottom: 12, minHeight: 74,
        transform: hov ? "translateX(6px)" : "none", transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
        boxShadow: hov ? `0 8px 30px ${color}44, inset 0 0 15px ${color}22` : "none"
      }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, flex: 1 }}>
        <span style={{ minWidth: 42, height: 42, borderRadius: 14, background: color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16 }}>{i + 1}</span>
        <span style={{ fontWeight: 600, fontSize: 17, color: T.primary(isDark), lineHeight: 1.4 }}>{ch}</span>
      </div>
      {right && <span style={{ marginLeft: 16, fontWeight: 800, fontSize: 15, color: hov ? color : T.primary(isDark), whiteSpace: "nowrap" }}>{right}</span>}
    </motion.div>
  );
}

function AnimatedCard({ children, color, isDark, onClick, delay = 0 }) {
  const [ripples, setRipples] = useState([]);
  const [hov, setHov] = useState(false);
  const cardRef = useRef(null);

  const handlePointerDown = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples((prev) => [...prev, { id: Date.now(), x, y }]);
    setTimeout(() => { onClick(); setRipples([]); }, 350);
  };

  return (
    <motion.div ref={cardRef} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02 }} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onPointerDown={handlePointerDown}
      style={{ position: "relative", cursor: "pointer", borderRadius: "2rem" }}>
      <div style={{
        padding: "clamp(32px, 4vw, 48px)", height: "100%", background: T.card(isDark), border: `2px solid ${hov ? color : T.solidBorder(isDark)}`,
        borderRadius: "2rem", overflow: "hidden", backdropFilter: "blur(40px) saturate(180%)",
        boxShadow: hov ? `0 15px 40px ${color}55, inset 0 0 25px ${color}33` : T.shadow(isDark), transition: "border-color 0.4s ease, box-shadow 0.4s ease", position: "relative", zIndex: 1
      }}>
        <AnimatePresence>
          {ripples.map((r) => (
            <motion.div key={r.id} initial={{ scale: 0, opacity: 1 }} animate={{ scale: 6, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ position: "absolute", top: r.y - 100, left: r.x - 100, width: 200, height: 200, borderRadius: "50%", background: color, boxShadow: `0 0 60px 30px ${color}`, zIndex: 0, pointerEvents: "none" }} />
          ))}
        </AnimatePresence>
        <div style={{ position: "relative", zIndex: 2 }}>{children(hov)}</div>
      </div>
    </motion.div>
  );
}

// ─── MockTestCard: shows PDF download option (like JEE) ──────────────────
function MockTestCard({ mt, i, isDark, onClick }) {
  const [hov, setHov] = useState(false);
  const color = "#FF9500";
  const hasPdf = !!mt.pdfUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * .03, duration: .5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: .96 }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={onClick}
      style={{
        cursor: "pointer",
        padding: "32px 24px",
        borderRadius: 28,
        background: T.card(isDark),
        border: `2px solid ${hov ? color : T.solidBorder(isDark)}`,
        backdropFilter: "blur(40px) saturate(180%)",
        boxShadow: hov ? `0 15px 40px ${color}55, inset 0 0 25px ${color}33` : T.shadow(isDark),
        position: "relative",
        transition: "all 0.3s ease",
      }}
    >
      {/* PDF availability badge — top-left pill */}
      <div style={{
        position: "absolute",
        top: 20,
        left: 20,
        padding: "4px 12px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 800,
        letterSpacing: "0.05em",
        background: hasPdf ? "rgba(48,209,88,0.15)" : "rgba(142,142,147,0.15)",
        border: `1.5px solid ${hasPdf ? "#30D158" : "#8E8E93"}`,
        color: hasPdf ? "#30D158" : "#8E8E93",
      }}>
        {hasPdf ? "PDF Available" : "PDF Missing"}
      </div>

      <div style={{ fontSize: 48, marginBottom: 16, marginTop: 28 }}>🏆</div>
      <div style={{ fontWeight: 800, fontSize: 20, color: T.primary(isDark), marginBottom: 8, letterSpacing: "-0.02em" }}>{mt.title}</div>

      <div style={{ fontSize: 13, color: T.muted(isDark), marginBottom: 20, fontWeight: 500 }}>
        200 Q · 200 min · Full Syllabus
      </div>

      <div style={{ fontSize: 15, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".12em", color: hov ? color : (hasPdf ? "#30D158" : "#0A84FF") }}>
        {hasPdf ? "Open PDF →" : "Not yet added"}
      </div>
    </motion.div>
  );
}

function BookCard({ b, i, isDark, onClick }) {
  const [hov, setHov] = useState(false);
  const color = "#32ADE6";
  return (
    <motion.div initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .1, duration: .65 }}
      whileHover={{ y: -10, scale: 1.02 }} whileTap={{ scale: .97 }} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onClick={onClick}
      style={{ cursor: "pointer", borderRadius: "2rem", overflow: "hidden", background: T.card(isDark), border: `2px solid ${hov ? color : T.solidBorder(isDark)}`, backdropFilter: "blur(40px) saturate(180%)", boxShadow: hov ? `0 15px 40px ${color}55, inset 0 0 25px ${color}33` : T.shadow(isDark), transition: "all 0.3s ease" }}>
      <div className={`bg-gradient-to-br ${b.color}`} style={{ padding: "40px 32px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -20, fontSize: "9rem", opacity: .15, color: "#fff", pointerEvents: "none" }}>📚</div>
        <div style={{ fontSize: 52, marginBottom: 16 }}>📚</div>
        <div style={{ fontWeight: 800, fontSize: 22, color: "#fff", lineHeight: 1.4, letterSpacing: "-0.02em" }}>{b.title}</div>
      </div>
      <div style={{ padding: "28px 32px" }}>
        <p style={{ fontSize: 16, color: T.primary(isDark), lineHeight: 1.6, marginBottom: 24, fontWeight: 500 }}>{b.desc}</p>
        <div style={{ fontSize: 15, fontWeight: 800, color: hov ? color : (b.pdfUrl ? "#30D158" : T.muted(isDark)) }}>
          {b.pdfUrl ? "⬇ Open PDF Book →" : "🔒 PDF not yet added"}
        </div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════════════════════════════════════

export default function NEETPrep() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => {
    const ob = new MutationObserver(() => setIsDark(document.documentElement.classList.contains("dark")));
    ob.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => ob.disconnect();
  }, []);

  const [page, setPage] = useState("home");
  const [cls, setCls] = useState(null);
  const [subject, setSubject] = useState(null);
  const [feature, setFeature] = useState(null);

  // Apply state from a history entry
  const applyState = (state) => {
    if (!state) return;
    setPage(state.page || "home");
    setCls(state.cls ?? null);
    setSubject(state.subject ?? null);
    setFeature(state.feature ?? null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Replace initial history entry on mount and handle popstate robustly
  useEffect(() => {
    const initialState = { page: "home", cls: null, subject: null, feature: null };
    window.history.replaceState(initialState, document.title || "");
    const onPop = (e) => {
      const state = e.state || window.history.state || initialState;
      applyState(state);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const nav = (p, extra = {}) => {
    const newState = { page: p, cls, subject, feature, ...extra };
    setPage(p);
    if (extra.cls !== undefined) setCls(extra.cls);
    if (extra.subject !== undefined) setSubject(extra.subject);
    if (extra.feature !== undefined) setFeature(extra.feature);

    // Normalize and compare states to avoid pushing duplicate history entries
    const normalize = (s) => ({
      page: s?.page || "home",
      cls: s?.cls ?? null,
      subject: s?.subject ?? null,
      feature: s?.feature ?? null,
    });

    const prev = normalize(window.history.state);
    const curr = normalize(newState);

    const same = prev.page === curr.page && prev.cls === curr.cls && prev.subject === curr.subject && prev.feature === curr.feature;

    if (same) {
      // Update the current history entry without creating duplicates
      window.history.replaceState(newState, document.title || "");
    } else {
      // Push a fresh history entry so back gestures work
      window.history.pushState(newState, document.title || "");
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sm = subject ? SUBJECT_META[subject] : null;
  const sColor = sm ? (isDark ? sm.darkColor : sm.color) : "#0A84FF";

  const wrap = { maxWidth: 1280, margin: "0 auto", padding: "24px 32px 100px" };

  // Apple Glass Fonts & Base resets + GPU-accelerated leaf keyframes
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    html, body { 
      font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      min-height: 100vh;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    button, a { font-family: inherit; outline: none; }
    @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.85); } }
    @keyframes leafFall {
      0%   { transform: translateY(0); }
      100% { transform: translateY(120vh); }
    }
    @keyframes leafSway {
      0%, 100% { margin-left: -20px; }
      50%      { margin-left: 20px; }
    }
    @keyframes leafSpin {
      0%   { rotate: 0deg; }
      25%  { rotate: 15deg; }
      50%  { rotate: -10deg; }
      75%  { rotate: 20deg; }
      100% { rotate: 360deg; }
    }
    @keyframes orbDrift1 {
      0%, 100% { transform: translate(-10%, -10%); }
      33%      { transform: translate(10%, 20%); }
      66%      { transform: translate(-10%, -10%); }
    }
    @keyframes orbDrift2 {
      0%, 100% { transform: translate(10%, 10%); }
      33%      { transform: translate(-15%, -20%); }
      66%      { transform: translate(10%, 10%); }
    }
  `;

  return (
    <div style={{ minHeight: "100vh", color: T.primary(isDark), position: "relative" }}>
      <style>{css}</style>

      <AppleGlassBackground isDark={isDark} />

      <div style={{ position: "relative", zIndex: 10 }}>
        <div style={{ paddingTop: 0 }}>
          <AnimatePresence mode="wait">

            {/* HOME — Class selector */}
            {page === "home" && (
              <motion.div key="home" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: .5 }} style={wrap}>
                <div style={{ textAlign: "center", paddingTop: 10, paddingBottom: 80 }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 40, padding: "10px 24px", borderRadius: 999, background: isDark ? "rgba(48,209,88,0.15)" : "rgba(48,209,88,0.1)", border: `2px solid ${isDark ? "rgba(48,209,88,0.4)" : "rgba(48,209,88,0.2)"}`, color: isDark ? "#32D74B" : "#30D158", fontSize: 15, fontWeight: 800, letterSpacing: "0.05em" }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#30D158", animation: "pulse 2s infinite", display: "inline-block", boxShadow: "0 0 10px #30D158" }} />
                    NEET Medical Portal
                  </div>
                  
                  <div style={{ marginBottom: 40 }}>
                    <div style={{ display: "inline-block", padding: "14px 28px", background: isDark ? "rgba(255, 149, 0, 0.15)" : "rgba(255, 149, 0, 0.1)", border: `1.5px solid ${isDark ? "rgba(255, 149, 0, 0.4)" : "rgba(255, 149, 0, 0.5)"}`, borderRadius: 16 }}>
                      <p style={{ color: isDark ? "#FF9F0A" : "#D35400", fontSize: "1.2rem", fontWeight: 700, margin: 0, letterSpacing: "0.3px" }}>
                      ⚠️ This page provides revision material for NEET and not for full preparation.
                      </p>
                    </div>
                  </div>
                  <h1 style={{ fontSize: "clamp(3.5rem,8vw,6.5rem)", fontWeight: 800, color: T.primary(isDark), letterSpacing: "-0.05em", lineHeight: 1.1, marginBottom: 24 }}>
                    Select Your{" "}
                    <span
                      style={{
                        backgroundImage: "linear-gradient(135deg, #0A84FF, #30D158)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        display: "inline-block",
                        paddingRight: "0.12em",
                      }}
                    >
                      Class
                    </span>
                  </h1>
                  <p style={{ color: T.secondary(isDark), fontSize: 20, maxWidth: 600, margin: "0 auto", lineHeight: 1.6, fontWeight: 500 }}>
                    Choose your class to access Premium Biology, Physics, and Chemistry resources.
                  </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 40, maxWidth: 1000, margin: "0 auto" }}>
                  {CLASS_META.map((c, i) => (
                    <AnimatedCard key={c.key} color={c.color} isDark={isDark} delay={i * 0.15} onClick={() => nav("subjects", { cls: c.key })}>
                      {(hov) => (
                        <>
                          <div style={{ fontSize: 72, marginBottom: 32 }}>{c.icon}</div>
                          <h2 style={{ fontSize: 36, fontWeight: 800, color: T.primary(isDark), marginBottom: 16, letterSpacing: "-0.03em" }}>{c.label}</h2>
                          <p style={{ color: T.secondary(isDark), fontSize: 18, marginBottom: 40, lineHeight: 1.6, fontWeight: 500 }}>{c.desc}</p>
                          <div style={{ display: "inline-flex", padding: "12px 24px", borderRadius: 999, background: c.color + "22", border: `2px solid ${c.color}55`, color: c.color, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                            3 Subjects →
                          </div>
                        </>
                      )}
                    </AnimatedCard>
                  ))}
                </div>
              </motion.div>
            )}

            {/* SUBJECTS */}
            {page === "subjects" && (
              <motion.div key="subjects" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: .4 }} style={wrap}>

                <PageTitle title={`NEET — ${CLASS_META.find(c => c.key === cls)?.label}`} sub="Select a subject to access all premium resources" isDark={isDark} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 32 }}>
                  {["physics", "chemistry", "biology"].map((s, i) => {
                    const m = SUBJECT_META[s]; const sc = isDark ? m.darkColor : m.color; const sb = isDark ? m.darkBg : m.bg;
                    return (
                      <AnimatedCard key={s} color={sc} isDark={isDark} delay={i * 0.1} onClick={() => nav("feature", { subject: s })}>
                        {(hov) => (
                          <>
                            <div style={{ position: "absolute", right: -20, top: -20, fontSize: "9rem", opacity: isDark ? .04 : .03, pointerEvents: "none" }}>{m.icon}</div>
                            <div style={{ width: 80, height: 80, borderRadius: 24, background: sb, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: sc, fontWeight: 800, marginBottom: 32 }}>{m.icon}</div>
                            <h3 style={{ fontSize: 32, fontWeight: 800, color: T.primary(isDark), marginBottom: 16, letterSpacing: "-0.03em" }}>{m.label}</h3>
                            <p style={{ color: T.secondary(isDark), fontSize: 17, marginBottom: 32, fontWeight: 500 }}>{getChapters(cls)[s]?.length || 0} chapters · {FEATURES.length} premium features</p>
                            <div style={{ fontSize: 15, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.15em", color: sc }}>Open Subject →</div>
                          </>
                        )}
                      </AnimatedCard>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* FEATURE SELECTOR */}
            {page === "feature" && sm && (
              <motion.div key="feature" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: .4 }} style={wrap}>

                <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 48, padding: "24px 32px", borderRadius: 28, background: T.card(isDark), border: `2px solid ${T.solidBorder(isDark)}`, backdropFilter: "blur(40px) saturate(180%)", width: "fit-content", boxShadow: T.shadow(isDark) }}>
                  <span style={{ fontSize: 48 }}>{sm.icon}</span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 28, color: T.primary(isDark), letterSpacing: "-0.02em" }}>{sm.label} Options</div>
                    <div style={{ fontSize: 16, color: T.secondary(isDark), marginTop: 6, fontWeight: 500 }}>{getChapters(cls)[subject]?.length || 0} chapters · {CLASS_META.find(c => c.key === cls)?.label}</div>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 32 }}>
                  {FEATURES.map((f, i) => (
                    <AnimatedCard key={f.key} color={isDark ? f.darkColor : f.color} isDark={isDark} delay={i * 0.08}
                      onClick={() => {
                        if (f.key === "mock") nav("mock");
                        else nav(`feat-${f.key}`, { feature: f.key });
                      }}>
                      {(hov) => (
                        <>
                          <div style={{ position: "absolute", right: -15, top: -15, fontSize: "8rem", lineHeight: 1, opacity: isDark ? 0.05 : 0.03, pointerEvents: "none", transform: hov ? "scale(1.15)" : "scale(1)", transition: "transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)" }}>{f.icon}</div>
                          <div style={{ fontSize: 64, marginBottom: 32 }}>{f.icon}</div>
                          <h3 style={{ fontWeight: 800, fontSize: 26, color: isDark ? f.darkColor : f.color, marginBottom: 16, letterSpacing: "-0.03em" }}>{f.label}</h3>
                          <p style={{ fontSize: 17, color: T.secondary(isDark), lineHeight: 1.6, marginBottom: 32, fontWeight: 500 }}>{f.desc}</p>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.15em", color: isDark ? f.darkColor : f.color }}>
                            Explore <span style={{ transition: "transform .3s", display: "inline-block", transform: hov ? "translateX(8px)" : "none" }}>→</span>
                          </div>
                        </>
                      )}
                    </AnimatedCard>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 1. NOTES & PDFs */}
            {page === "feat-notes" && sm && (
              <motion.div key="notes" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={wrap}>

                <PageTitle title="Notes & PDFs" sub={`${sm.label} · Tap a chapter to open your notes`} isDark={isDark} />
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {getResourceChapters(RESOURCES.notes, subject, cls).map((ch, i) => {
                    const url = RESOURCES.notes[subject][ch];
                    return <ChapterRow key={ch} ch={ch} i={i} isDark={isDark} color={sColor}
                      right={url ? "⬇ Open PDF" : "🔒"}
                      onClick={() => { if (url) window.open(url, "_blank"); else alert(`"${ch}" notes PDF not yet added.\nDeveloper: RESOURCES.notes["${subject}"]["${ch}"] = "your-url"`); }} />;
                  })}
                </div>
              </motion.div>
            )}

            {/* 2. PYQs (Chapter-wise, NO year selection) */}
            {page === "feat-pyqs" && sm && (
              <motion.div key="pyqs-chapters" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={wrap}>

                <PageTitle title="Previous Year Questions" sub={`${sm.label} · Chapter-wise PYQ PDFs`} isDark={isDark} />
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {getResourceChapters(RESOURCES.pyqs, subject, cls).map((ch, i) => {
                    const url = RESOURCES.pyqs[subject]?.[ch] || null;
                    return <ChapterRow key={ch} ch={ch} i={i} isDark={isDark} color="#30D158"
                      right={url ? "⬇ Open PDF" : "🔒"}
                      onClick={() => { if (url) window.open(url, "_blank"); else alert(`PYQ not yet added for "${ch}".\nDeveloper: RESOURCES.pyqs["${subject}"]["${ch}"] = "your-url"`); }} />;
                  })}
                </div>
              </motion.div>
            )}

            {/* 3. ONE SHOT VIDEOS */}
            {page === "feat-oneshot" && sm && (
              <motion.div key="oneshot" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={wrap}>

                <PageTitle title="One Shot Videos" sub={`${sm.label} · Chapter-wise YouTube links`} isDark={isDark} />
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {getResourceChapters(RESOURCES.oneshot, subject, cls).map((ch, i) => {
                    const url = RESOURCES.oneshot[subject][ch];
                    return <ChapterRow key={ch} ch={ch} i={i} isDark={isDark} color="#FF3B30"
                      right={url ? "▶ Watch Video" : "🔒"}
                      onClick={() => { if (url) window.open(url, "_blank"); else alert(`One-shot not yet added for "${ch}".\nDeveloper: RESOURCES.oneshot["${subject}"]["${ch}"] = "https://youtube.com/..."`); }} />;
                  })}
                </div>
              </motion.div>
            )}

            {/* 4. PRACTICE QUESTIONS */}
            {page === "feat-practice" && sm && (
              <motion.div key="practice" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={wrap}>

                <PageTitle title="Practice Questions" sub={`${sm.label} · Tap a chapter to open practice question PDF`} isDark={isDark} />
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {getResourceChapters(RESOURCES.practiceQuestions, subject, cls).map((ch, i) => {
                    const url = RESOURCES.practiceQuestions[subject][ch];
                    return <ChapterRow key={ch} ch={ch} i={i} isDark={isDark} color="#8B5CF6"
                      right={url ? "⬇ Open PDF" : "🔒"}
                      onClick={() => { if (url) window.open(url, "_blank"); else alert(`Practice PDF not yet added for "${ch}".\nDeveloper: RESOURCES.practiceQuestions["${subject}"]["${ch}"] = "your-pdf-url"`); }} />;
                  })}
                </div>
              </motion.div>
            )}

            {/* 5. MOCK TESTS (PDF-based) */}
            {page === "mock" && (
              <motion.div key="mock" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={wrap}>

                <PageTitle title="Full Mock Tests" sub="15 NEET-pattern full-length tests · PDFs" isDark={isDark} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 32 }}>
                  {RESOURCES.mockTests.map((mt, i) => (
                    <MockTestCard key={i} mt={mt} i={i} isDark={isDark} onClick={() => { if (mt.pdfUrl) window.open(mt.pdfUrl, "_blank"); else alert(`PDF not yet added for "${mt.title}".\nDeveloper: Add pdfUrl for this test in RESOURCES.mockTests array.`); }} />
                  ))}
                </div>
              </motion.div>
            )}

            {/* 6. BOOK REFERENCES */}
            {page === "feat-books" && sm && (
              <motion.div key="books" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={wrap}>

                <PageTitle title="Book References" sub={`${sm.label} · Recommended books for medical prep`} isDark={isDark} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 32 }}>
                  {RESOURCES.books[subject].map((b, i) => (
                    <BookCard key={i} b={b} i={i} isDark={isDark} onClick={() => { if (b.pdfUrl) window.open(b.pdfUrl, "_blank"); else alert(`PDF not yet added for "${b.title}".\nDeveloper: RESOURCES.books["${subject}"][${i}].pdfUrl = "your-url"`); }} />
                  ))}
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}