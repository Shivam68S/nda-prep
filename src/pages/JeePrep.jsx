import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ═══════════════════════════════════════════════════════════════════════════
//  ✏️  DEVELOPER CONFIG — ADD ALL YOUR RESOURCES HERE
//  This is the ONLY section you need to edit to add PDFs, videos, and questions.
// ═══════════════════════════════════════════════════════════════════════════

// ─── (PYQ_YEARS removed — PYQs are now chapter-based, not year-based) ────────

// ─── CHAPTER LISTS (CLASS-WISE) ─────────────────────────────────────────────
const CHAPTERS_11 = {
  physics: [
    "Basic Mathematical Tool", "Unit and Dimensions","Vector and Scalar Quantities","Kinematics","Motion","Projectile Motion", "Newton's Laws of Motion",
    "Work, Energy & Power", "Circular Motion","Collision", "Center of Mass","Rotational Motion", "Gravitation",
    "Mechanical Properties of Solids","Mechanical Properties of Fluids","Mechanical Properties of Solids & Fluids", "Thermal Properties of Matter","Thermodynamics","Kinetic Theory of Gases", "Kinetic Theory of Gases & Thermodynamics",
    "Oscillations","Waves",
  ],
  chemistry: [
    "Basic Concepts of Chemistry", "Structure of Atom", "Periodic Classification of Elements",
    "Chemical Bonding", "States of Matter", "Thermodynamics",
    "Equilibrium","Chemical Equilibrium","Ionic Equilibrium","Redox Reactions", "Hydrogen", "s-Block Elements",
    "p-Block Elements","IUPAC Nomenclature","Isomerism", "General Organic Chemistry", "Hydrocarbons",
  ],
  maths: [
    "Sets", "Trigonometry","Complex Numbers","Quadratic Equations", 
    "Permutations & Combinations", "Binomial Theorem",
    "Sequences & Series", "Straight Lines & Pair of Lines", "Circle","Parabola","Ellipse","Hyperbola",
    "Conic Sections", "Statistics",
  ],
};

const CHAPTERS_12 = {
  physics: [
    "Electric Field and Charges","Electrical Potential","Electrical Potential and Capacitance", "Electrostatics","Capacitance","Electrostatics & Capacitance", "Current Electricity",
    "Magnetic Effects of Current", "Electromagnetic Induction","Magnetism and Matter", "Alternating Current",
    "Electromagnetic Waves", "Ray Optics", "Wave Optics",
    "Dual Nature of Matter", "Atoms", "Nuclei","Atoms & Nuclei","Modern Physics", "Semiconductor",
  ],
  chemistry: [
    "Solutions", "Electrochemistry", "Chemical Kinetics",
    "Surface Chemistry", "d & f Block Elements", "Coordination Compounds",
    "Haloalkanes & Haloarenes", "Alcohols, Phenols & Ethers",
    "Aldehydes, Ketones & Carboxylic Acids", "Amines", "Biomolecules","Polymers","Salt Analysis",
  ],
  maths: [
    "Relations & Functions", "Matrices", "Determinants",
    "Inverse Trigonometric Functions",
    "Limits, Continuity & Differentiability",
    "Differentiation", "Applications of Derivatives", "Integrals","Indefinite Integrals","Definite Integrals",
    "Applications of Integrals", "Differential Equations", "Vector Algebra",
    "Three Dimensional Geometry", "Probability",
  ],
};

// Combined list (used for RESOURCES data structure)
const CHAPTERS = {
  physics: [...CHAPTERS_11.physics, ...CHAPTERS_12.physics],
  chemistry: [...CHAPTERS_11.chemistry, ...CHAPTERS_12.chemistry],
  maths: [...CHAPTERS_11.maths, ...CHAPTERS_12.maths],
};

// Helper to get chapters for a specific class
const getChapters = (cls) => cls === "11" ? CHAPTERS_11 : CHAPTERS_12;




// ═══════════════════════════════════════════════════════════════════════════
//  ✏️  RESOURCES — REPLACE null WITH YOUR ACTUAL URLs / CONTENT
// ═══════════════════════════════════════════════════════════════════════════

const RESOURCES = {

  // ── 1. NOTES PDFs ──────────────────────────────────────────────────────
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
      "Basic Concepts of Chemistry": "https://drive.google.com/file/d/1lZ73_mltw0jzAjV7Axr-ogqtpc6KOD-L/view?usp=drive_link",
      "Structure of Atom": "https://drive.google.com/file/d/1IsXETG2GXcSoI3fDTus0en4EUEeEPlwz/view?usp=drive_link",
      "Periodic Classification of Elements": "https://drive.google.com/file/d/1RsOXDYItR1zXQ63bFhWTvxglqOdQLKHV/view?usp=drive_link",
      "Chemical Bonding": "https://drive.google.com/file/d/1t7mYdbjqmiFDvRAoV4xWOY_3N_rLhoYB/view?usp=drive_link",
      "States of Matter": "https://drive.google.com/file/d/1zXYXz3oEBXfSVAGnkwtfyBhDWCBypDtq/view?usp=drive_link",
      "Thermodynamics": "https://drive.google.com/file/d/1Kkz1gubqD9tj_Sj6fzL-Qr69ZaEvJTZB/view?usp=drive_link",
      "Equilibrium": "https://drive.google.com/file/d/1kk-ozykkhBjdu2EioD_aUh0cOfBQOekp/view?usp=drive_link",
      "Redox Reactions": "https://drive.google.com/file/d/1JadABikgEmZS2yFBVOt0djti330KWJ0l/view?usp=drive_link",
      "Hydrogen": "https://drive.google.com/file/d/1vE1SdEMWARVHR8G2sihr2KfszS5vGm1y/view?usp=drive_link",
      "s-Block Elements": "https://drive.google.com/file/d/1iTodSZyyIXrX0t1l9Gh8QVhIFmwS2p5t/view?usp=drive_link",
      "p-Block Elements": "https://drive.google.com/file/d/1_VygSJWZyQo85iFbxOxAc33CNRPse0yg/view?usp=drive_link",
      "IUPAC Nomenclature" : "https://drive.google.com/file/d/146s0-XYHq-uIF2PD_5JqDsa2BdQOUYk6/view?usp=drive_link",
      "Isomerism" : "https://drive.google.com/file/d/1_9-uTr9g6nsLMGuJkxagizYfYhltmRpa/view?usp=drive_link",
      "General Organic Chemistry": "https://drive.google.com/file/d/17VWr3iwvmTyAkaKyWdYLTWZKmEw82oTf/view?usp=drive_link",
      "Hydrocarbons": "https://drive.google.com/file/d/1x4VXwqbHY8AJhLqChU7okMC5JIgOVjN2/view?usp=drive_link",
      "Solutions": "https://drive.google.com/file/d/18Xp-SDRF_0O5R3AEJ3hBeITCi8gjaWFk/view?usp=drive_link",
      "Electrochemistry": "https://drive.google.com/file/d/1hwUl-AfUogyZeyoDkfsRLJv-1RJILEts/view?usp=drive_link",
      "Chemical Kinetics": "https://drive.google.com/file/d/1_x07jycgM6NBw-5alhtIN1NQKfU5bwB7/view?usp=drive_link",
      "Surface Chemistry": "https://drive.google.com/file/d/1EE2zIfJCwutkbXWPk3RpKt021A_kL27q/view?usp=drive_link",
      "d & f Block Elements": "https://drive.google.com/file/d/1wys_IXDASBVW_jIPMh_BjwTeAgdz1Nz0/view?usp=drive_link",
      "Coordination Compounds": "https://drive.google.com/file/d/1rTCPQGHsfLuP8kbq9ROSrbUZ-vgvynpy/view?usp=drive_link",
      "Haloalkanes & Haloarenes": "https://drive.google.com/file/d/1fhsIwqK5R4Svzowe_UAh51MrsXaBY5dN/view?usp=drive_link",
      "Alcohols, Phenols & Ethers": "https://drive.google.com/file/d/1pYxAa2EW0kaXP70Dpw8RCbGqq5mg2kp_/view?usp=drive_link",
      "Aldehydes, Ketones & Carboxylic Acids": "https://drive.google.com/file/d/1sYu6mtuerQyFfyEJnqVZ0h-NnBiQTXhQ/view?usp=drive_link",
      "Amines": "https://drive.google.com/file/d/1MdwV_3P7E9yh-LmDH1r-LNNbck95Jc_h/view?usp=drive_link",
      "Biomolecules": "https://drive.google.com/file/d/1Pw9Xr-O89ZiDyPTvVqILuRP6gTxVTPV5/view?usp=drive_link",
      "Polymers": "https://drive.google.com/file/d/135I8xOexetX_Qy_rnCCby9_aa6R2wGUP/view?usp=drive_link",
    },
    maths: {
      "Sets": "https://drive.google.com/file/d/1FI96jfFNlBwrB0dHLUXcdKv0HrnbWZOa/view?usp=drive_link",
      "Relations & Functions": "https://drive.google.com/file/d/10toQcjSyzypZQc4NRhJFqTB5CST70pDZ/view?usp=drive_link",
      "Trigonometry": "https://drive.google.com/file/d/1aqyuRPRZERCRDRdd5VFdRbSGB2udhwHq/view?usp=drive_link",
      "Complex Numbers": "https://drive.google.com/file/d/1SWWytJYGHSUNKh6lHSy2AvOLE7rgWtvj/view?usp=drive_link",
      "Quadratic Equations": "https://drive.google.com/file/d/1dggQcT4J4y0Mu_VKSJOSX55_biof7N4E/view?usp=drive_link",
      "Matrices": "https://drive.google.com/file/d/1Aj97oCZ5-hbG1hCPx722j9gW4xtuBNiF/view?usp=drive_link",
      "Determinants": "https://drive.google.com/file/d/1DD3no6KyGDpeMJzpIMByn974Z88mIDjn/view?usp=drive_link",
      "Permutations & Combinations": "https://drive.google.com/file/d/1i6jzqiS1ykymDremuf_A8o3spdFCLAcX/view?usp=drive_link",
      "Binomial Theorem": "https://drive.google.com/file/d/1_5a9JfjAHuVRBlXXnwPKF3AY7xj4M06s/view?usp=drive_link",
      "Sequences & Series": "https://drive.google.com/file/d/1tTMB-_kJZJzQa15QqV_aeXdu45Ec7SnU/view?usp=drive_link",
      "Straight Lines & Pair of Lines": "https://drive.google.com/file/d/1Be4AQZoqsuz81pMVWl75e9eW8rMlkjTs/view?usp=drive_link",
      "Circle": "https://drive.google.com/file/d/1ftA-3e_roR3rOMOKFkpC_iZdgsca5urD/view?usp=drive_link",
      "Parabola": "https://drive.google.com/file/d/1ndz1mqgOXcQPyuApGianUM7bJiaspodj/view?usp=drive_link",
      "Ellipse": "https://drive.google.com/file/d/172oSuWg8JQkWhembkf0qVcXoIUSpiM0n/view?usp=drive_link",
      "Hyperbola": "https://drive.google.com/file/d/1Nxt4OmdCXHJojXWSYScjZD4TrCibSjkB/view?usp=drive_link",
      "Inverse Trigonometric Functions": "https://drive.google.com/file/d/1r58YhXfrI9psIiTHPTANX8y91jZH9GXw/view?usp=drive_link",
      "Limits, Continuity & Differentiability": "https://drive.google.com/file/d/1EGwBWyCnJuT2JIv8Q7xu_9V86VR0EO_I/view?usp=drive_link",
      "Differentiation": "https://drive.google.com/file/d/16Fv8Z5Ulyu_M2yodX-KRYxhavtRVX_f5/view?usp=drive_link",
      "Applications of Derivatives": "https://drive.google.com/file/d/1fJ98SKjIIkX9EnfZYvBWE4ikR1DpKL1k/view?usp=drive_link",
      "Indefinite Integrals": "https://drive.google.com/file/d/1Ou-XnCwWw5Zv9Q5bDx5vWVN7u6O1HmXB/view?usp=drive_link",
      "Definite Integrals": "https://drive.google.com/file/d/1dQUYZin3onvngew1XmbWNg-gYNhlBv8D/view?usp=drive_link",
      "Applications of Integrals": "https://drive.google.com/file/d/1csXIkOp2HMLJzNilwdMRJUk_Yp3uNLLN/view?usp=drive_link",
      "Differential Equations": "https://drive.google.com/file/d/1wWzBxhFoRzUNfJmp4lfLIrALszXqVy22/view?usp=drive_link",
      "Vector Algebra": "https://drive.google.com/file/d/1XVGHLMflWf2xl-BTqMz8mtxR5Jax9UQM/view?usp=drive_link",
      "Three Dimensional Geometry": "https://drive.google.com/file/d/1-oBY7LEfbj8-HMZW21MW6N16c8EObzhL/view?usp=drive_link",
      "Probability": "https://drive.google.com/file/d/1eyU0_umBViaWQQWBRzBvnVSmIxUUpIAT/view?usp=drive_link",
      "Statistics": "https://drive.google.com/file/d/15auacbv6ntdJHbqUd94zuiVUSl9AQY2d/view?usp=drive_link",
    },
  },

  pyqs: {
    physics: {
      "Unit and Dimensions": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/1-physical-world-units-and-measurements/896205",
      "Motion": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/2-motion/896204",
      "Projectile Motion": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/3-motion-in-a-plane/428557",
      "Newton's Laws of Motion": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/3-laws-of-motion/896203",
      "Work, Energy & Power": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/4-work-energy-and-power/896202",
      "Rotational Motion": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/5-system-of-particles-and-rotational-motion/896201",
      "Gravitation": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/6-gravitation/896200",
      "Mechanical Properties of Solids & Fluids": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/26-properties-of-solids-and-liquids/1114595",
      "Thermal Properties of Matter": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/9-thermal-properties-of-matter/896197",
      "Kinetic Theory of Gases": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/11-kinetic-theory/896195",
      "Thermodynamics": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/10-thermodynamics/896196",
      "Oscillations": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/12-oscillations/896194",
      "Waves": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/13-waves/896193",
      "Electric Field and Charges": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/14-electric-charges-and-fields/896192",
      "Electrostatics & Capacitance": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/15-electrostatic-potential-and-capacitance/896191",
      "Current Electricity": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/16-current-electricity/896190",
      "Magnetic Effects of Current": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/17-moving-charges-and-magnetism/896189",
      "Electromagnetic Induction": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/27-electromagnetic-induction/1114596",
      "Magnetism and Matter": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/18-magnetism-and-matter/896188",
      "Alternating Current": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/28-alternating-currents/1114597",
      "Electromagnetic Waves": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/20-electromagnetic-waves/896186",
      "Ray Optics": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/29-ray-optics-and-optical-instruments/1114598",
      "Wave Optics": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/21-ray-wave-optics/896185",
      "Dual Nature of Matter": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/22-dual-nature-of-radiation-and-matter/896184",
      "Atoms & Nuclei": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/23-atoms-and-nuclei/896183",
      "Semiconductor": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/physics-chapter-wise-pyp/24-semiconductor-electronics-materials-devices-simple-circuits/896182",
    },
    chemistry: {
      "Basic Concepts of Chemistry": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/1somebasicconceptsofchemistry-iHBPpUt93u/897157",
      "Structure of Atom": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/2structureofatom-ftWYdn5mrD/897156",
      "Periodic Classification of Elements": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/3classificationofelementsandperiodicityinproperties-ydJGtwwdzT/897155",
      "Chemical Bonding": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/4chemicalbondingandmolecularstructure-5jze8UXTgd/897154",
      "States of Matter": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/5statesofmatter-WPiv0zUO54/897153",
      "Thermodynamics": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/6thermodynamics-2uQNmeBtPp/897152",
      "Equilibrium": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/7equilibrium-LdtWQM7G3s/897151",
      "Redox Reactions": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/8redoxreactions-9w31n0x9bM/897150",
      "Hydrogen": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/9hydrogen-yFaeq4RcSS/897149",
      "s-Block Elements": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/10thes-blockelements-3tZastt7NM/897134",
      "p-Block Elements": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/11thep-blockelementsgroup-13and14-f4fAtlmaEJ/897133",
      "General Organic Chemistry": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/12organicchemistry-somebasicprinciplestechniques-A1NonHjRLp/897132",
      "Hydrocarbons": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/13hydrocarbons-DbSQXvMafq/897131",
      "Solutions": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/16solutions-POlo5MHjmo/897128",
      "Electrochemistry": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/17electrochemistry-qtIJr794xB/897127",
      "Chemical Kinetics": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/18chemicalkinetics-ewLAZtv1Oo/897126",
      "d & f Block Elements": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/21thed-andf-blockelements-0XmtIU2kTk/897123",
      "Coordination Compounds": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/22co-ordinationcompounds-ldc151sN8A/897122",
      "Haloalkanes & Haloarenes": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/24alcoholsphenolsandethers-O3cIDvVhOE/897121",
      "Alcohols, Phenols & Ethers": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/24alcoholsphenolsandethers-qIsyfLqnVY/897120",
      "Aldehydes, Ketones & Carboxylic Acids": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/25aldehydesketonesandcarboxylicacids-uMCO4QtEdX/897119",
      "Amines": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/26amines-x8dptKVJAN/897118",
      "Biomolecules": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/27biomolecules-nqBRKLyH1j/897117",
      "Polymers": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/chemistry-chapter-wise-pyp/28polymers-ImigJ4eLxb/897116",
    },
    maths: {
      "Sets": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/1-sets/896000",
      "Trigonometry": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/3-trigonometric-functions/895998",
      "Complex Numbers": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/5-complex-numbers-quadratric-equations/895996",
      "Quadratic Equations": "https://www.scribd.com/document/632930761/2-Quadratic-equation-JEE-Main-pdf",
      "Permutations & Combinations": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/7-permutations-and-combinations/895994",
      "Binomial Theorem": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/8-binomial-theorem/895993",
      "Sequences & Series": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/9-sequences-and-series/895992",
      "Straight Lines & Pair of Lines": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/10-straight-lines-pair-of-straight-lines/895991",
      "Conic Sections": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/11-coordinate-geometry/895990",
      "Statistics": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/14-statistics/895987",
      "Relations & Functions": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/2-relations-and-functions/895999",
      "Matrices": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/16-matrices/895985",
      "Determinants": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/18-determinants/895983",
      "Inverse Trigonometric Functions": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/17-inverse-trigonometric-functions/895984",
      "Limits, Continuity & Differentiability": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/19-continuity-and-differentiability/895982",
      "Applications of Derivatives": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/20-applications-of-derivatives/895981",
      "Integrals": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/21-integrals/895980",
      "Applications of Integrals": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/22-applications-of-integrals/895979",
      "Differential Equations": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/23-differential-equations/895978",
      "Vector Algebra": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/24-vector-algebra/895977",
      "Three Dimensional Geometry": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/25-three-dimensional-geometry/895976",
      "Probability": "https://www.selfstudys.com/books/jee-previous-year-paper/english/chapter-wise/mathematics-chapter-wise-pyp/15-probability/895986",
    },
  },

  oneshot: {
    physics: {
      "Basic Mathematical Tool": "https://www.youtube.com/live/2i0p2tidN88?si=t_LKR8rFRKbUZqER",
      "Kinematics": "https://www.youtube.com/live/v-kDOGM3214?si=JpFYGVnlzP0uRzbx",
      "Projectile Motion": "https://www.youtube.com/live/U-tlb7_vnhM?si=E8eXYSkw76dzSuwl",
      "Newton's Laws of Motion": "https://www.youtube.com/live/mE8w2uxm6XY?si=oI_525pcb1MTqofu",
      "Work, Energy & Power": "https://www.youtube.com/live/PAlXOkn_Pa8?si=XRs6HLeaZsrx5kXr",
      "Circular Motion": "https://www.youtube.com/live/nsSeTLT3UF8?si=wlbAMpOLmfstgMJF",
      "Center of Mass": "https://youtu.be/AfPD-sHayb0?si=oXpcsT3KnnVv11rX",
      "Rotational Motion": "https://www.youtube.com/live/cjoRcywyRv0?si=7XPqS3Qx7Ovpgj1E",
      "Gravitation": "https://youtu.be/wE0xrUuJLnk?si=iv2w9gWozRVotGmG",
      "Mechanical Properties of Solids": "https://www.youtube.com/live/FCByCwnj_J0?si=Dxn2W58mJwZFo0a1",
      "Mechanical Properties of Fluids": "https://www.youtube.com/live/8_KVbLZlCjM?si=3BGzvryZPkVsd5vg",
      "Thermal Properties of Matter": "https://www.youtube.com/live/UYfR15GpKIs?si=_g-1xaOFsdy4UmKQ",
      "Kinetic Theory of Gases & Thermodynamics": "https://www.youtube.com/live/fBqJdix2NjE?si=me9hARGWMfcZMJ1n",
      "Oscillations": "https://youtu.be/bv8qBsHK9bM?si=SkIY4c31BvM7FYmF",
      "Waves": "https://www.youtube.com/live/G58QS4soCuQ?si=iAYereh6mja4y6HB",
      "Electric Field and Charges": "https://www.youtube.com/live/mpFEnSQpJ9Q?si=3FsmXl3cw25BPptW",
      "Electrical Potential": "https://www.youtube.com/live/sGb3VLDvNRU?si=HnWla44IAzNFV0U0",
      "Capacitance": "https://www.youtube.com/live/EJJGEpGFzQs?si=GfNQnjWHGV1x7x75",
      "Current Electricity": "https://www.youtube.com/live/qkay_HDfz4Q?si=XLfgoBpoRAT2LoMC",
      "Magnetic Effects of Current": "https://www.youtube.com/live/I4kB3onwjpw?si=CRH55F6bejkdIo67",
      "Electromagnetic Induction": "https://www.youtube.com/live/_WXExQ4E-po?si=qhDUA6-79wUXyWxi",
      "Alternating Current": "https://www.youtube.com/live/FImh-a0673s?si=T9e87_xf2VxC7wEB",
      "Electromagnetic Waves": "https://youtu.be/1nTFrbJ8Jhg?si=e7uIMKebZ--P9tIv",
      "Ray Optics": "https://www.youtube.com/live/72T8RfBU0ME?si=zWhpTSRUl3_sEbKw",
      "Wave Optics": "https://www.youtube.com/live/k8IyQgwDdUk?si=KT47IJhOlM6IAhT-",
      "Modern Physics": "https://www.youtube.com/live/V76QPpoWVwA?si=XFnUOLrq7GYGEux-",
      "Semiconductor": "https://youtu.be/5h5ANJnVe08?si=A8VsSxV0N7rB12W7",
    },
    chemistry: {
      "Basic Concepts of Chemistry": "https://www.youtube.com/live/CAb8YZKLoac?si=cdp_1GLE9NT21ira",
      "Structure of Atom": "https://www.youtube.com/live/7OkNy8vhDaw?si=UPkfBmCNe8KxNzSy",
      "Periodic Classification of Elements": "https://www.youtube.com/live/20Yt_P7TBVg?si=wBrks3431q6GdiC7",
      "Chemical Bonding": "https://www.youtube.com/live/z2-EeL9Qvf4?si=GnTxI3Oiyz2V-y7i",
      "Thermodynamics": "https://www.youtube.com/live/NwCmoh7Vd9g?si=6FpwSOYneb3RA19W",
      "Chemical Equilibrium": "https://www.youtube.com/live/BceSksiNLD4?si=BhbeLXyIkiXZQE1q",
      "Ionic Equilibrium": "https://www.youtube.com/live/1W-UvePUAKo?si=vVplpG6plntcwN-i",
      "Redox Reactions": "https://www.youtube.com/live/8oypjDXAXZc?si=UCjofmKcdfdE1PL5",
      "p-Block Elements": "https://www.youtube.com/live/qzFtiCIf9Ck?si=_MnjMwNRvMDirB2C",
      "IUPAC Nomenclature": "https://www.youtube.com/live/MOq0t9wBaXc?si=TDznre8S0ZU8mk0v",
      "Isomerism": "https://www.youtube.com/live/ajG-4UVkdeE?si=Nt4imf0R5T4ovYvB",
      "General Organic Chemistry": "https://www.youtube.com/live/wA3qYrCoydE?si=-56DoFN4zE0_8t_Z",
      "Hydrocarbons": "https://www.youtube.com/live/gUCTJ7oVhLg?si=3csr9vSfgeqsurGG",
      "Solutions": "https://www.youtube.com/live/f6ENSghG7T4?si=F671SGqvD9LKM6j5",
      "Electrochemistry": "https://www.youtube.com/live/GplPceRaMi0?si=J8uqEtCmE1ypWZSG",
      "Chemical Kinetics": "https://www.youtube.com/live/kwPNxC9AgZA?si=-0RXLcztxMAMVCGS",
      "d & f Block Elements": "https://www.youtube.com/live/WM1OQOM3QW0?si=FgnTmpaY5MGxlnd7",
      "Coordination Compounds": "https://www.youtube.com/live/78AbMcGOdYo?si=26DycRaN2jge4jTh",
      "Haloalkanes & Haloarenes": "https://www.youtube.com/live/9EGXs98Encw?si=3geEJpptOavAgv48",
      "Alcohols, Phenols & Ethers": "https://www.youtube.com/live/RzzabEhT_Sw?si=1iYNpQMn48yP4_ll",
      "Aldehydes, Ketones & Carboxylic Acids": "https://www.youtube.com/live/1wP3hVr7JEQ?si=gfFo2BE8m5YvSoe0",
      "Amines": "https://youtu.be/z-E_koEXP8k?si=9CiMgdvAMvx7xeBk",
      "Biomolecules": "https://www.youtube.com/live/LcVNwEWJtyI?si=AcxOUrKQRLy0CV3z",
      "Salt Analysis": "https://youtu.be/ZU9S86LKBRY?si=6xX04TiGKHZroTS3",
    },
    maths: {
      "Sets": "https://youtu.be/4Ueyba595R0?si=_CVM1GRn-1UCSIVR",
      "Relations & Functions": "https://www.youtube.com/live/Qs0wRt70mC4?si=Ou88WIMgUgtVnFQF",
      "Trigonometry": "https://youtu.be/Nb7mjbGt0n4?si=omZF3sfFgyISGFsD",
      "Complex Numbers": "https://youtu.be/o8T4ZG08q8g?si=EbR8Za7grkxtSr8s",
      "Quadratic Equations": "https://www.youtube.com/live/yejWh3kni-o?si=rrNdLe-bGITXCrjZ",
      "Matrices": "https://www.youtube.com/live/2YFQIFQmPmw?si=lhsys8IXxdsRLYEb",
      "Determinants": "https://www.youtube.com/live/uhq_WUNlvh8?si=pIvigcnA50cflqs0",
      "Permutations & Combinations": "https://youtu.be/UoJh42eQU8I?si=aSaFThzS6--dDKHz",
      "Binomial Theorem": "https://www.youtube.com/live/YiY0Z5sQ47U?si=R12kmekf14CX6VM9",
      "Sequences & Series": "https://www.youtube.com/live/zOdUhsMydtM?si=WN5ITl7J140BXv48",
      "Straight Lines & Pair of Lines": "https://www.youtube.com/live/gZ735nqr9FI?si=oPx2QErguLgPR5MD",
      "Circle": "https://www.youtube.com/live/6JA8YchdQaQ?si=ExAW51MSxk-JoUrR",
      "Parabola": "https://www.youtube.com/live/hIeh8YyqgO0?si=JXQgk7v9j7z8lDm9",
      "Ellipse": "https://youtu.be/claYb6CfGP4?si=x_Vp_nVw6lakvKdV",
      "Hyperbola": "https://youtu.be/QS6vOMlhvsc?si=tRO6zAgE-hL2K67j",
      "Limits, Continuity & Differentiability": "https://www.youtube.com/live/81v0t4OG6Wc?si=IIFI-j1l9DlhfpcK",
      "Differentiation": "https://www.youtube.com/live/3JMzZR2TvhA?si=EwR3-JemiZWHG-57",
      "Applications of Derivatives": "https://youtu.be/jOVcucQLv38?si=S3r8ZzaAe5HdYZfc",
      "Indefinite Integrals": "https://www.youtube.com/live/UwRAUIeoCtI?si=xE79ytZy0MiIZ7MU",
      "Definite Integrals": "https://www.youtube.com/live/UwRAUIeoCtI?si=zX4cY6Iwf5pZA1QO",
      "Applications of Integrals": "https://www.youtube.com/live/x0vMQRKTmQ0?si=x8V-GesKChs0QY1U",
      "Differential Equations": "https://youtu.be/Kqmq47WOvdU?si=bUozJeYi7gYqNY2K",
      "Vector Algebra": "https://www.youtube.com/live/FsTlbTQyuJ0?si=aqIY_zF-sPruZN44",
      "Three Dimensional Geometry": "https://www.youtube.com/live/t_RMMkiYj4g?si=gJhTdGUwu9u_Yqu0",
      "Probability": "https://www.youtube.com/live/3OFuYbk-BV4?si=JvZC9f3G_VuX30GJ",
      "Statistics": "https://youtu.be/M0wE7kH_ojk?si=1GFrPLHx2T6ZmB3R",
      "Inverse Trigonometric Functions": "https://www.youtube.com/live/rdWRwY2kEXI?si=75i-kMHrxJaA0Yq9",
    },
  },

  books: {
    physics: [
      { title: "H.C. Verma – VOL-1",   author: "H.C. Verma", desc: "Best for mechanics, thermodynamics and waves.",         pdfUrl: "https://drive.google.com/file/d/1jvngZayalR_Zh1nwpixKn9KLLNzdt7Ao/view?usp=drive_link", color: "from-blue-600 to-indigo-600" },
      { title: "H.C. Verma – VOL-2",   author: "H.C. Verma", desc: "Best for electromagnetism, optics and modern physics.", pdfUrl: "https://drive.google.com/file/d/1Yv94v_X0Lo2p1T4cahVaddg0WqCZMNeO/view?usp=drive_link", color: "from-indigo-600 to-violet-600" },
      { title: "SKC Physics Class-11", author: "SKC",        desc: "Problem-focused with JEE-level.",                       pdfUrl: "https://drive.google.com/file/d/14BzpnuCBm8x0vgHlFtUx8z8RxXez2QxV/view?usp=drive_link", color: "from-indigo-600 to-violet-600" },
      { title: "SKC Physics Class-12", author: "SKC",        desc: "Problem-focused with JEE-level.",                       pdfUrl: "https://drive.google.com/file/d/1tQgUibKzLkN6zBISn2TNWL17RHxe_MHR/view?usp=drive_link", color: "from-violet-600 to-purple-600" },
      { title: "JEE Physics ",                               desc: "conceptual problems.",                                  pdfUrl: "https://drive.google.com/file/d/1wFikdrrnaJawdlQpOiqVl2min0-ytWvz/view?usp=drive_link", color: "from-violet-600 to-purple-600" },
      { title: "Physics HandBook",                           desc: "conceptual problems.",                                  pdfUrl: "https://drive.google.com/file/d/1FGQIq4HcYx57nxZAUZLg7OUVg4zbLlIy/view?usp=drive_link", color: "from-violet-600 to-purple-600" },
      { title: "Rank Test-Series",                           desc: "Challenging problems for deep understanding.",          pdfUrl: "https://drive.google.com/file/d/1ya1PUYTSqE4OgoNREkMUAmZYrtJ026Sc/view?usp=drive_link", color: "from-blue-600 to-indigo-600" },
    ],
    chemistry: [
      { title: "Himanshu Panday-Organic Chemistry", author: "Himanshu Panday", desc: "Comprehensive organic chemistry for JEE.",     pdfUrl: "https://drive.google.com/file/d/1Tc_Xyk2p-tW2reODzAwVNInvsvAQ7k_2/view?usp=drive_link", color: "from-emerald-600 to-teal-600" },
      { title: "JEE Chemistry",                                                desc: "Advanced calculus problem book.",              pdfUrl: "https://drive.google.com/file/d/1rdOGzzUd_-9xZ8Q_Tx2Ovf6DNKRGnAKK/view?usp=drive_link", color: "from-fuchsia-600 to-violet-600" },
      { title: "Chemistry HandBook",                                           desc: "conceptual problems.",                         pdfUrl: "https://drive.google.com/file/d/1NV1NieE1PEl7o9oXj_POIqtIWQFKz3Ht/view?usp=drive_link", color: "from-fuchsia-600 to-violet-600" },
      { title: "All Name Reaction",                                            desc: "conceptual problems.",                         pdfUrl: "https://drive.google.com/file/d/1eO_HAlrKGpaOy9iw450ZpNE6sLvKHPud/view?usp=drive_link", color: "from-emerald-600 to-teal-600" },
      { title: "Rank Test-Series",                                             desc: "Challenging problems for deep understanding.", pdfUrl: "https://drive.google.com/file/d/1ya1PUYTSqE4OgoNREkMUAmZYrtJ026Sc/view?usp=drive_link", color: "from-blue-600 to-indigo-600" },
    
    ],
    maths: [
      { title: "Calculus Core", desc: "extensive exercises for JEE.",                     pdfUrl: "https://drive.google.com/file/d/1hHg9jsHaWlYymN5NRI-he72yOzOtD0WE/view?usp=drive_link", color: "from-rose-600 to-pink-600" },
      { title: "Black Book", desc: "Comprehensive coverage of all topics.",               pdfUrl: "https://drive.google.com/file/d/11kimmH6gPCWBV65oJbFNwN9y6rMwcDCO/view?usp=drive_link", color: "from-pink-600 to-fuchsia-600" },
      { title: "JEE Mathematics", desc: "Advanced calculus problem book.",                pdfUrl: "https://drive.google.com/file/d/1eyQYK0YYD0-JoHz9Tj91h24pn-0qyVit/view?usp=drive_link", color: "from-fuchsia-600 to-violet-600" },
      { title: "Mathematics HandBook", desc: "conceptual problems.",                      pdfUrl: "https://drive.google.com/file/d/13CXZii2oUGw_ZXWYeb5ODpzMwTWVaABB/view?usp=drive_link", color: "from-fuchsia-600 to-violet-600" },
       { title: "Rank Test-Series", desc: "Challenging problems for deep understanding.", pdfUrl: "https://drive.google.com/file/d/1ya1PUYTSqE4OgoNREkMUAmZYrtJ026Sc/view?usp=drive_link", color: "from-blue-600 to-indigo-600" },
    ],
  },

  // ── Mock Tests: Add PDF URLs here ──────────────
  // ✏️  Developers can upload their mock test PDFs here.
  mockTests: [
    { title: "JEE Full Mock Test 1", pdfUrl: "https://drive.google.com/file/d/1Orog2YQDk_IvhNGATSbnlF28vr7IMf90/view?usp=drive_link" },
    { title: "JEE Full Mock Test 2", pdfUrl: "https://drive.google.com/file/d/11ImnwHrjTJtRqJmZkZZcpFOQTuXz209h/view?usp=drive_link" },
    { title: "JEE Full Mock Test 3", pdfUrl: "https://drive.google.com/file/d/1Bl8yhgWHofmjxZjsEDh5ep-cBIRFl8yB/view?usp=drive_link" },
    { title: "JEE Full Mock Test 4", pdfUrl: "https://drive.google.com/file/d/19DebRnYo28O_Gv7z9nSoYDkwATJ-cAYQ/view?usp=drive_link" },
    { title: "JEE Full Mock Test 5", pdfUrl: "https://drive.google.com/file/d/1KldcM6wMmpT-QDX4wQ4uiylKX7GuZpmy/view?usp=drive_link" },
    { title: "JEE Full Mock Test 6", pdfUrl: "https://drive.google.com/file/d/1bz0rZj2Jnm2Ru7ovOZXGO_m_47ieSsGU/view?usp=drive_link" },
    { title: "JEE Full Mock Test 7", pdfUrl: "https://drive.google.com/file/d/1xowZ9fQjI1WeCjdqCrpEVhd34scnaTTf/view?usp=drive_link" },
    { title: "JEE Full Mock Test 8", pdfUrl: "https://drive.google.com/file/d/1vCymiFLtC1pN-qldLx5cvP2g1kv9O8p-/view?usp=drive_link" },
    { title: "JEE Full Mock Test 9", pdfUrl: "https://drive.google.com/file/d/14z_pmTBw-5Zvhh6E2V56YaQoMvSigGaE/view?usp=drive_link" },
    { title: "JEE Full Mock Test 10", pdfUrl: "https://drive.google.com/file/d/11GvF6GnYQKnSJT50olK-TAfd-lVrBt_k/view?usp=drive_link" },
    { title: "JEE Full Mock Test 11", pdfUrl: "https://drive.google.com/file/d/1LjcD5s23BYPtikC9AJ0bP8rtigF8EHdy/view?usp=drive_link" },
    { title: "JEE Full Mock Test 12", pdfUrl: "https://drive.google.com/file/d/1YkIVvG3LPoRe5K8rVmTNowVVVk0vHHa-/view?usp=drive_link" },
    { title: "JEE Full Mock Test 13", pdfUrl: "https://drive.google.com/file/d/1J5WfdErbt0n-qhHWOlHV-l8NTjDFUiUJ/view?usp=drive_link" },
    { title: "JEE Full Mock Test 14", pdfUrl: "https://drive.google.com/file/d/1NBcwo-JphjFkt0REP6eJBUZkxKUlPxEo/view?usp=drive_link" },
    { title: "JEE Full Mock Test 15", pdfUrl: "https://drive.google.com/file/d/1xQwm4q7AQpyRK4P8fPLRQqcoRGvILR0H/view?usp=drive_link" },
  ],

  practiceQuestions: {
    physics:{
      "Unit and Dimensions": "https://drive.google.com/file/d/1VYVzRPa2tgoKRbp-lt8pxQuV5wvWKOWy/view?usp=drive_link",
      "Motion": "https://drive.google.com/file/d/1h42Y85hBROcpcAsOavALP6agaAKoDz1D/view?usp=drive_link",
      "Projectile Motion": "https://drive.google.com/file/d/18Jqcdxht6JB5o_w0quvYHFikm_kMU12j/view?usp=drive_link",
      "Newton's Laws of Motion": "https://drive.google.com/file/d/1pPoVJqfc6okeY_XHSDm-BdYQ7-HHIIkL/view?usp=drive_link",
      "Work, Energy & Power": "https://drive.google.com/file/d/1LhccEWP8KANsbgzskVR8kB07ohpxeP4j/view?usp=drive_link",
      "Center of Mass": "https://drive.google.com/file/d/18LJTN0CPbe9CZmi0zB5oFFGlddEiCNSY/view?usp=drive_link",
      "Rotational Motion": "https://drive.google.com/file/d/1aKmihd0JMxSd-KVcvia_arsfLrqr_Uia/view?usp=drive_link",
      "Gravitation": "https://drive.google.com/file/d/1M1bUvpyc1MHmt79xxkoFNoslU5TbBkjY/view?usp=drive_link/pdfs/Gravitation3.pdf",
      "Mechanical Properties of Solids": "https://drive.google.com/file/d/1NdfTJ0rp2ohBJYdJJbPeR8RnMOQjl3Wz/view?usp=drive_link",
      "Mechanical Properties of Fluids": "https://drive.google.com/file/d/1_CQ-170eEcDtATa-6tzTahZUzTMGQw1S/view?usp=drive_link",
      "Thermal Properties of Matter": "https://drive.google.com/file/d/14ZDvxfgiD1h549Znpc2fnqaHEd63IZoG/view?usp=drive_link",
      "Thermodynamics": "https://drive.google.com/file/d/1Cg2zwI3PMUNNbdQujkyvfQbntIvWusbG/view?usp=drive_link",
      "Kinetic Theory of Gases": "https://drive.google.com/file/d/1qYRnbZg5JefkTxReGNOKbsC5512tkPYn/view?usp=drive_link",
      "Oscillations": "https://drive.google.com/file/d/1npbHhB-clw3iiPlKU9qdD8j_HZ1UYKNS/view?usp=drive_link",
      "Waves": "https://drive.google.com/file/d/1ocO9kIcxBki2gw5_oLiC8xDHRJdWibuR/view?usp=drive_link",
      "Electric Field and Charges": "https://drive.google.com/file/d/1cvTt2YHone0lDWi_xziIdb9VL5k12sqf/view?usp=drive_link",
      "Electrical Potential and Capacitance": "https://drive.google.com/file/d/1OWHGLeRJMBqens6svTIwII2W7O5Ir4q6/view?usp=drive_link",
      "Current Electricity": "https://drive.google.com/file/d/1fqOrfYyIy45fe2wIkw98KGUPXMLqzew1/view?usp=drive_link",
      "Magnetic Effects of Current": "https://drive.google.com/file/d/15vp3-hTuTmEnJ9cdXt-_Pn4jBpORS4nP/view?usp=drive_link",
      "Magnetism and Matter": "https://drive.google.com/file/d/1CM3w2oJvNHbiMTSoXKY8Feeb_3MCNroN/view?usp=drive_link",
      "Electromagnetic Induction": "https://drive.google.com/file/d/1KRORbaD0ipXEg_q_AOQuYANbHdesr8Yo/view?usp=drive_link",
      "Alternating Current": "https://drive.google.com/file/d/16ybzOhXLKM6dmMNW5LSt_xm-76sElSMr/view?usp=drive_link",
      "Electromagnetic Waves": "https://drive.google.com/file/d/1Ck2SRK8fN1wCWPnm_X0hMs9i1qBVYe1G/view?usp=drive_link",
      "Ray Optics": "https://drive.google.com/file/d/1Z897dUXcKSfI44YDbI_RcQsUPy8iKuiJ/view?usp=drive_link",
      "Wave Optics": "https://drive.google.com/file/d/1UDqAssKyn6fPQtlsrQ7YBYx4iLQRGB4S/view?usp=drive_link",
      "Dual Nature of Matter": "https://drive.google.com/file/d/1u3jNzKAHceaX7YBXXQoL-zvJuxP9fVa7/view?usp=drive_link",
      "Atoms": "https://drive.google.com/file/d/1dOpw1KSkPvyBlPb208VSoN0KgCtBKHaL/view?usp=drive_link",
      "Nuclei": "https://drive.google.com/file/d/1jYpIxm3xixtCmq77QxT2HpCdQQZjKGLo/view?usp=drive_link",
      "Semiconductor": "https://drive.google.com/file/d/1xO3iqPfJ-LM3pi3sTkxFj_DpsDX65eNp/view?usp=drive_link",
    },
    chemistry: {
      "Basic Concepts of Chemistry": "https://drive.google.com/file/d/1xsX0yeUrNHvQZyMx1Ge8W9lV7wwF1TYf/view?usp=drive_link",
      "Structure of Atom": "https://drive.google.com/file/d/1Y48YiBavyl3gZWMOnxBAMsDcFEGpj60B/view?usp=drive_link",
      "Periodic Classification of Elements": "https://drive.google.com/file/d/1p-cJFond73Sm8_PQ-CYqq6ad2rjw6vMs/view?usp=drive_link",
      "Chemical Bonding": "https://drive.google.com/file/d/1WMwVx4eucETau31l-bWd7Nlg0vhl8_E4/view?usp=drive_link",
      "Thermodynamics": "https://drive.google.com/file/d/1JTshWqtVI58-ZL_fGVNSPjTlF6i2_Ov9/view?usp=drive_link",
      "Equilibrium": "https://drive.google.com/file/d/1vixm8L-sYyL8-ajONqjPPY0DaqlkjILQ/view?usp=drive_link",
      "Redox Reactions": "https://drive.google.com/file/d/1yrcXbVEQDmhP96N_9UXoz0OfQsnZt5TQ/view?usp=drive_link",
      "p-Block Elements": "https://drive.google.com/file/d/1V1fIVmcv-TDkXbuU2eZMHApm6Jtfiax4/view?usp=drive_link",
      "IUPAC Nomenclature": "https://drive.google.com/file/d/10CwIu2aWaKHNrzZd3Xz7An2C7rgigEpA/view?usp=drive_link",
      "Isomerism": "https://drive.google.com/file/d/14SaJLJUtMER7xbtKJmluEHUZAE6qX0OB/view?usp=drive_link",
      "General Organic Chemistry": "https://drive.google.com/file/d/1QJCyj6CiiilRccevXttfZv5HuCP1bDnx/view?usp=drive_link",
      "Hydrocarbons": "https://drive.google.com/file/d/17M13J6pOBRQm_xXVOe0eWNIdx4aRsKSm/view?usp=drive_link",
      "Solutions": "https://drive.google.com/file/d/1sMAE5AXJDbEZWs-RL6dC4yY9imvoJDyY/view?usp=drive_link",
      "Electrochemistry": "https://drive.google.com/file/d/1UtRIFmLIRZXtfYovEbLu10WrJOIa6ysj/view?usp=drive_link",
      "Chemical Kinetics": "https://drive.google.com/file/d/19dj7rHfn5MYO-R2fyDAuJlFYEkE4_PSV/view?usp=drive_link",
      "d & f Block Elements": "https://drive.google.com/file/d/1jofvjUBUAA1COQl_ckdiDVrZn5u9A7_t/view?usp=drive_link",
      "Coordination Compounds": "https://drive.google.com/file/d/15OHFqjfr6WPLy1X4En1P9i8_AZToUXQq/view?usp=drive_link",
      "Haloalkanes & Haloarenes": "https://drive.google.com/file/d/1TskL0JMaaJgosW2QWLwCtHbctHtIr2n9/view?usp=drive_link",
      "Alcohols, Phenols & Ethers": "https://drive.google.com/file/d/1nSuRIDIJG4z9qH-uBIUkj9OlIYhLIggi/view?usp=drive_link",
      "Aldehydes, Ketones & Carboxylic Acids": "https://drive.google.com/file/d/1bZ8CzJGMHA6Tq7BtcklKu9iD69wJSzPX/view?usp=drive_link",
      "Amines": "https://drive.google.com/file/d/194uGmopoEOT2zqur_6078SeYV65BnkeA/view?usp=drive_link",
      "Biomolecules": "https://drive.google.com/file/d/1bsAyYfhQYv31vpEn2rZgdwq3-iBeL3Q2/view?usp=drive_link",
    },
    maths: {
      "Sets": "https://drive.google.com/file/d/1BfiV_0OgzZQ0lTClJ2op2yT9d1Ki_BD_/view?usp=drive_link",
      "Relations & Functions": "https://drive.google.com/file/d/1F8poy05eH5EXYoEnbPpQfXKTPTQDeAXC/view?usp=drive_link",
      "Trigonometry": "https://drive.google.com/file/d/1Yi_o5MGREt6d_laVw26hRTDaELFtC118/view?usp=drive_link",
      "Complex Numbers": "https://drive.google.com/file/d/1ZlCc19QyPurYl730uFrRIi4K_m3Aldhk/view?usp=drive_link",
      "Quadratic Equations": "https://drive.google.com/file/d/1vHElr6lcySC1pyFro3JriUwUsOgGxlhu/view?usp=drive_link",
      "Permutations & Combinations": "https://drive.google.com/file/d/1UtD0mF-V9myDT5GGNmO2MQu5Gzjl1wx9/view?usp=drive_link",
      "Binomial Theorem": "https://drive.google.com/file/d/1N1iUBvuaAIpnFekhmYwaBZZTTqT9Gpx0/view?usp=drive_link",
      "Sequences & Series": "https://drive.google.com/file/d/1pqm15rF8ptBVHmHoD_Qo2rRwxCpNnHAV/view?usp=drive_link",
      "Straight Lines & Pair of Lines": "https://drive.google.com/file/d/17nUk_aYotvoMlFli8Yc7-xb6x76xVl8U/view?usp=drive_link",
      "Circle": "https://drive.google.com/file/d/1J_rtobEPmJ1v16s3qAwHBUmVdrz4XiDK/view?usp=drive_link",
      "Parabola": "https://drive.google.com/file/d/1HssTsithC4mavIy3-B2koMnyAhXE7SZt/view?usp=drive_link",
      "Ellipse": "https://drive.google.com/file/d/1tRdemn9sgiJIizrmVc8e8OUXdf4g5Qqj/view?usp=drive_link",
      "Hyperbola": "https://drive.google.com/file/d/1QgUxkyJdtltAJRRHsUz0bZWgs6cD1AaC/view?usp=drive_link",
      "Inverse Trigonometric Functions": "https://drive.google.com/file/d/1AdBbdu5ZZyXHLPcLMayh21y5oSkxYVBx/view?usp=drive_link",
      "Matrices": "https://drive.google.com/file/d/1D2ZBSAcUUTNrpFjk0Z59xgJjjqX3blw4/view?usp=drive_link",
      "Determinants": "https://drive.google.com/file/d/1DpqmK_dPf2BtNT4qQ6C6Ks3pYcc681YE/view?usp=drive_link",
      "Limits, Continuity & Differentiability": "https://drive.google.com/file/d/1mgMSP0wzsu9yinKEY4fftngx3ZtHlm20/view?usp=drive_link",
      "Differentiation": "https://drive.google.com/file/d/132EtdfjAeBbK6xmqii9MsFC--d-qNkwe/view?usp=drive_link",
      "Applications of Derivatives": "https://drive.google.com/file/d/16npFRW3Pd0dDv-ICkeO29lmPnD1EYc_n/view?usp=drive_link",
      "Indefinite Integrals": "https://drive.google.com/file/d/1TrJ4hDoNIkoyLf7KxiKnSBDFIEec_mJ6/view?usp=drive_link",
      "Definite Integrals": "https://drive.google.com/file/d/1DkPdzEZYZKRuTX5PpeDxcHLSgmVnE04j/view?usp=drive_link",
      "Applications of Integrals": "https://drive.google.com/file/d/1T8lnB--Ul-glskDxhKofllvG2J7otpli/view?usp=drive_link",
      "Differential Equations": "https://drive.google.com/file/d/1svVbhin6d8ocbIKkkbGcVZMWeyayMAET/view?usp=drive_link",
      "Vector Algebra": "https://drive.google.com/file/d/1cUjIW_j8QITl4akHFhMwQHPOxOeNJvgt/view?usp=drive_link",
      "Three Dimensional Geometry": "https://drive.google.com/file/d/1U5Gl1Js5jVL83TcNwcSuSqBLqsrrJiQp/view?usp=drive_link",
      "Statistics": "https://drive.google.com/file/d/18v1iqDiYPZeaJV8Sx53VvbT1gHomKt1c/view?usp=drive_link",
      "Probability": "https://drive.google.com/file/d/1PFF96jcY1lSZie512xHwD6PYSXlSFG01/view?usp=drive_link",
    },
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

const getPYQChapters = (subj, cls) => {
  return getResourceChapters(RESOURCES.pyqs, subj, cls);
};

// ═══════════════════════════════════════════════════════════════════════════
//  ⬇  NOTHING BELOW THIS LINE NEEDS TO BE CHANGED FOR ADDING RESOURCES  ⬇
// ═══════════════════════════════════════════════════════════════════════════

const SUBJECT_META = {
  physics: { label: "Physics", icon: "⚛", color: "#0A84FF", bg: "rgba(10,132,255,0.1)", darkBg: "rgba(10,132,255,0.15)", darkColor: "#5E5CE6" },
  chemistry: { label: "Chemistry", icon: "🧪", color: "#5E5CE6", bg: "rgba(94,92,230,0.1)", darkBg: "rgba(94,92,230,0.15)", darkColor: "#BF5AF2" },
  maths: { label: "Maths", icon: "∑", color: "#FF2D55", bg: "rgba(255,45,85,0.1)", darkBg: "rgba(255,45,85,0.15)", darkColor: "#FF375F" },
};

const CLASS_META = [
  { key: "11", label: "Class 11", icon: "📘", desc: "Build your core conceptual foundation.", color: "#0A84FF" },
  { key: "12", label: "Class 12", icon: "📗", desc: "Master advanced topics for Board + JEE.", color: "#30D158" },
];

const FEATURES = [
  { key: "notes", icon: "📋", label: "Notes", desc: "Chapter-wise PDFs by developer", color: "#0A84FF", darkColor: "#64D2FF" },
  { key: "pyqs", icon: "📝", label: "PYQs", desc: "Chapter-wise PYQ PDFs", color: "#30D158", darkColor: "#32D74B" },
  { key: "oneshot", icon: "▶", label: "One Shot Videos", desc: "YouTube quick revision links", color: "#FF3B30", darkColor: "#FF453A" },
  { key: "practice", icon: "✏️", label: "Practice Questions", desc: "Chapter-wise practice questions", color: "#8B5CF6", darkColor: "#A78BFA" },
  { key: "mock", icon: "🏆", label: "Mock Tests", desc: "15 full-length JEE mocks", color: "#FF9500", darkColor: "#FF9F0A" },
  { key: "books", icon: "📚", label: "Book References", desc: "Top JEE books with PDFs", color: "#32ADE6", darkColor: "#64D2FF" },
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

function FloatingBubbles({ isDark }) {
  const [bubbles] = useState(() =>
    Array.from({ length: 30 }, () => ({
      id: Math.random(),
      size: Math.random() * 28 + 8,
      left: Math.random() * 100,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 20,
      sway: Math.random() * 3 + 2,
      opacity: Math.random() * 0.5 + 0.15,
    }))
  );
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3, overflow: "hidden" }}>
      {bubbles.map((b) => (
        <div key={b.id} style={{ position: "absolute", left: `${b.left}%`, bottom: "-5%", width: b.size, height: b.size, borderRadius: "50%", border: isDark ? `1.5px solid rgba(120,200,255,${b.opacity + 0.3})` : `1.5px solid rgba(10,132,255,${b.opacity + 0.15})`, background: isDark ? `linear-gradient(135deg, rgba(100,210,255,${b.opacity * 0.6}), rgba(94,92,230,${b.opacity * 0.25}))` : `linear-gradient(135deg, rgba(10,132,255,${b.opacity * 0.35}), rgba(94,92,230,${b.opacity * 0.15}))`, boxShadow: isDark ? `inset 2px 2px 6px rgba(120,200,255,${b.opacity * 0.8}), 0 0 ${b.size * 0.6}px rgba(100,210,255,${b.opacity * 0.35})` : `inset 2px 2px 6px rgba(10,132,255,${b.opacity * 0.4})`, animation: `bubbleRise ${b.duration}s linear ${b.delay}s infinite, bubbleSway ${b.sway}s ease-in-out infinite`, willChange: "transform" }} />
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
      <div style={{ position: "absolute", top: "-20%", left: "-10%", width: "70vw", height: "70vw", background: isDark ? "radial-gradient(circle, rgba(10,132,255,0.15) 0%, transparent 70%)" : "radial-gradient(circle, rgba(10,132,255,0.08) 0%, transparent 70%)", filter: "blur(60px)", borderRadius: "50%", animation: "orbDrift1 20s linear infinite", willChange: "transform" }} />
      <div style={{ position: "absolute", bottom: "-10%", right: "-10%", width: "60vw", height: "60vw", background: isDark ? "radial-gradient(circle, rgba(94,92,230,0.15) 0%, transparent 70%)" : "radial-gradient(circle, rgba(94,92,230,0.08) 0%, transparent 70%)", filter: "blur(60px)", borderRadius: "50%", animation: "orbDrift2 25s linear infinite", willChange: "transform" }} />
      <FloatingBubbles isDark={isDark} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url("${noiseUrl}")`, opacity: isDark ? 0.04 : 0.03, pointerEvents: "none", mixBlendMode: "overlay", zIndex: 2 }} />
    </div>
  );
}

function PageTitle({ title, sub, isDark }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} style={{ marginBottom: 40 }}>
      <h1 style={{ fontSize: "clamp(2.5rem,5vw,3.8rem)", fontWeight: 800, color: T.primary(isDark), marginBottom: 8, letterSpacing: "-0.04em" }}>{title}</h1>
      {sub && <p style={{ color: T.secondary(isDark), fontSize: 18, fontWeight: 500 }}>{sub}</p>}
    </motion.div>
  );
}

function ChapterRow({ ch, i, isDark, right, onClick, color = "#0A84FF" }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} whileTap={{ scale: 0.98 }}
      style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", borderRadius: 20, border: `2px solid ${hov ? color : T.solidBorder(isDark)}`, background: hov ? T.rowHover(isDark) : T.rowBg(isDark), backdropFilter: "blur(40px) saturate(180%)", cursor: "pointer", marginBottom: 12, minHeight: 74, transform: hov ? "translateX(6px)" : "none", transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)", boxShadow: hov ? `0 8px 30px ${color}44, inset 0 0 15px ${color}22` : "none" }}>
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
    <motion.div ref={cardRef} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -8, scale: 1.02 }} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onPointerDown={handlePointerDown} style={{ position: "relative", cursor: "pointer", borderRadius: "2rem" }}>
      <div style={{ padding: "clamp(32px, 4vw, 48px)", height: "100%", background: T.card(isDark), border: `2px solid ${hov ? color : T.solidBorder(isDark)}`, borderRadius: "2rem", overflow: "hidden", backdropFilter: "blur(40px) saturate(180%)", boxShadow: hov ? `0 15px 40px ${color}55, inset 0 0 25px ${color}33` : T.shadow(isDark), transition: "border-color 0.4s ease, box-shadow 0.4s ease", position: "relative", zIndex: 1 }}>
        <AnimatePresence>
          {ripples.map((r) => (
            <motion.div key={r.id} initial={{ scale: 0, opacity: 1 }} animate={{ scale: 6, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} style={{ position: "absolute", top: r.y - 100, left: r.x - 100, width: 200, height: 200, borderRadius: "50%", background: color, boxShadow: `0 0 60px 30px ${color}`, zIndex: 0, pointerEvents: "none" }} />
          ))}
        </AnimatePresence>
        <div style={{ position: "relative", zIndex: 2 }}>{children(hov)}</div>
      </div>
    </motion.div>
  );
}

// ─── MockTestCard: shows PDF download option ────────────────────────────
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
        75 Q · 3 Hours · Full Syllabus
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
    <motion.div initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .1, duration: .65 }} whileHover={{ y: -10, scale: 1.02 }} whileTap={{ scale: .97 }} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onClick={onClick}
      style={{ cursor: "pointer", borderRadius: "2rem", overflow: "hidden", background: T.card(isDark), border: `2px solid ${hov ? color : T.solidBorder(isDark)}`, backdropFilter: "blur(40px) saturate(180%)", boxShadow: hov ? `0 15px 40px ${color}55, inset 0 0 25px ${color}33` : T.shadow(isDark), transition: "all 0.3s ease" }}>
      <div className={`bg-gradient-to-br ${b.color}`} style={{ padding: "40px 32px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -20, fontSize: "9rem", opacity: .15, color: "#fff", pointerEvents: "none" }}>📚</div>
        <div style={{ fontSize: 52, marginBottom: 16 }}>📚</div>
        <div style={{ fontWeight: 800, fontSize: 22, color: "#fff", lineHeight: 1.4, letterSpacing: "-0.02em" }}>{b.title}</div>
      </div>
      <div style={{ padding: "28px 32px" }}>
        <p style={{ fontSize: 16, color: T.primary(isDark), lineHeight: 1.6, marginBottom: 24, fontWeight: 500 }}>{b.desc}</p>
        <div style={{ fontSize: 15, fontWeight: 800, color: hov ? color : (b.pdfUrl ? "#30D158" : T.muted(isDark)) }}>{b.pdfUrl ? "⬇ Open PDF Book →" : "🔒 PDF not yet added"}</div>
      </div>
    </motion.div>
  );
}

export default function JEEPrep() {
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
  const [chapter, setChapter] = useState(null);
  const [year, setYear] = useState(null);
  const [mockId, setMockId] = useState(null);


  const [completedTests, setCompletedTests] = useState(() => { try { return JSON.parse(localStorage.getItem("jee-tests") || "[]"); } catch { return []; } });

  const applyState = (state) => {
    if (!state) return;
    setPage(state.page || "home");
    setCls(state.cls ?? null);
    setSubject(state.subject ?? null);
    setFeature(state.feature ?? null);
    setChapter(state.chapter ?? null);
    setYear(state.year ?? null);
    setMockId(state.mockId ?? null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.history.replaceState({ page: "home" }, "");
    const onPop = (e) => { if (e.state) applyState(e.state); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const nav = (p, extra = {}) => {
    const newState = { page: p, cls, subject, feature, chapter, year, mockId, ...extra };
    setPage(p);
    if (extra.cls !== undefined) setCls(extra.cls);
    if (extra.subject !== undefined) setSubject(extra.subject);
    if (extra.feature !== undefined) setFeature(extra.feature);
    if (extra.chapter !== undefined) setChapter(extra.chapter);
    if (extra.year !== undefined) setYear(extra.year);
    if (extra.mockId !== undefined) setMockId(extra.mockId);
    window.history.pushState(newState, "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  const completeTest = (s, c) => { const k = `${s}::${c}`; const n = [...completedTests, k]; setCompletedTests(n); try { localStorage.setItem("jee-tests", JSON.stringify(n)); } catch { } nav("subtest-chapters", { subject: s }); };

  const sm = subject ? SUBJECT_META[subject] : null;
  const sColor = sm ? (isDark ? sm.darkColor : sm.color) : "#0A84FF";
  const wrap = { maxWidth: 1280, margin: "0 auto", padding: "24px 32px 100px" };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    html, body { font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif; min-height: 100vh; overflow-x: hidden; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
    button, a { font-family: inherit; outline: none; }
    @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.85); } }
    @keyframes bubbleRise { 0% { transform: translateY(0); } 100% { transform: translateY(-120vh); } }
    @keyframes bubbleSway { 0%, 100% { margin-left: -10px; } 50% { margin-left: 10px; } }
    @keyframes orbDrift1 { 0%, 100% { transform: translate(-10%, -10%); } 33% { transform: translate(10%, 20%); } 66% { transform: translate(-10%, -10%); } }
    @keyframes orbDrift2 { 0%, 100% { transform: translate(10%, 10%); } 33% { transform: translate(-15%, -20%); } 66% { transform: translate(10%, 10%); } }
  `;

  return (
    <div style={{ minHeight: "100vh", color: T.primary(isDark), position: "relative" }}>
      <style>{css}</style>
      <AppleGlassBackground isDark={isDark} />
      <div style={{ position: "relative", zIndex: 10 }}>
        <div style={{ paddingTop: 0 }}>
          <AnimatePresence mode="wait">

            {page === "home" && (
              <motion.div key="home" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: .5 }} style={wrap}>
                <div style={{ textAlign: "center", paddingTop: 10, paddingBottom: 80 }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 40, padding: "10px 24px", borderRadius: 999, background: isDark ? "rgba(10,132,255,0.15)" : "rgba(10,132,255,0.1)", border: `2px solid ${isDark ? "rgba(10,132,255,0.4)" : "rgba(10,132,255,0.2)"}`, color: isDark ? "#64D2FF" : "#0A84FF", fontSize: 15, fontWeight: 800, letterSpacing: "0.05em" }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#0A84FF", animation: "pulse 2s infinite", display: "inline-block", boxShadow: "0 0 10px #0A84FF" }} />
                    JEE Preparation Portal
                  </div>
                    <div style={{ marginBottom: 40 }}>
                    <div style={{ display: "inline-block", padding: "14px 28px", background: isDark ? "rgba(255, 149, 0, 0.15)" : "rgba(255, 149, 0, 0.1)", border: `1.5px solid ${isDark ? "rgba(255, 149, 0, 0.4)" : "rgba(255, 149, 0, 0.5)"}`, borderRadius: 16 }}>
                      <p style={{ color: isDark ? "#FF9F0A" : "#D35400", fontSize: "1.2rem", fontWeight: 700, margin: 0, letterSpacing: "0.3px" }}>
                        ⚠️ This page provides revision material for JEE and not for full preparation.
                      </p>
                    </div>
                  </div>
                  <h1 style={{ fontSize: "clamp(3.5rem,8vw,6.5rem)", fontWeight: 800, color: T.primary(isDark), letterSpacing: "-0.02em", lineHeight: 1.12, marginBottom: 24, padding: "0 8px", overflowWrap: "normal", whiteSpace: "normal" }}>
                    Select Your{" "}
                    <span style={{ display: "inline-block", padding: "0 6px", backgroundImage: "linear-gradient(135deg, #0A84FF, #BF5AF2, #FF2D55)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Class</span>
                  </h1>
                  <p style={{ color: T.secondary(isDark), fontSize: 20, maxWidth: 600, margin: "0 auto", lineHeight: 1.6, fontWeight: 500 }}>
                    Choose your class to access Premium Physics, Chemistry, and Mathematics resources.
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
                          <div style={{ display: "inline-flex", padding: "12px 24px", borderRadius: 999, background: c.color + "22", border: `2px solid ${c.color}55`, color: c.color, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase" }}>3 Subjects →</div>
                        </>
                      )}
                    </AnimatedCard>
                  ))}
                </div>
              </motion.div>
            )}

            {page === "subjects" && (
              <motion.div key="subjects" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: .4 }} style={wrap}>
                <PageTitle title={`JEE — ${CLASS_META.find(c => c.key === cls)?.label}`} sub="Select a subject to access all premium resources" isDark={isDark} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 32 }}>
                  {["physics", "chemistry", "maths"].map((s, i) => {
                    const m = SUBJECT_META[s]; const sc = isDark ? m.darkColor : m.color; const sb = isDark ? m.darkBg : m.bg;
                    return (
                      <AnimatedCard key={s} color={sc} isDark={isDark} delay={i * 0.1} onClick={() => nav("feature", { subject: s })}>
                        {(hov) => (
                          <>
                            <div style={{ position: "absolute", right: -20, top: -20, fontSize: "9rem", opacity: isDark ? .04 : .03, pointerEvents: "none" }}>{m.icon}</div>
                            <div style={{ width: 80, height: 80, borderRadius: 24, background: sb, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: sc, fontWeight: 800, marginBottom: 32 }}>{m.icon}</div>
                            <h3 style={{ fontSize: 32, fontWeight: 800, color: T.primary(isDark), marginBottom: 16, letterSpacing: "-0.03em" }}>{m.label}</h3>
                            <p style={{ color: T.secondary(isDark), fontSize: 17, marginBottom: 32, fontWeight: 500 }}>{getChapters(cls)[s].length} chapters · {FEATURES.length} premium features</p>
                            <div style={{ fontSize: 15, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.15em", color: sc }}>Open Subject →</div>
                          </>
                        )}
                      </AnimatedCard>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {page === "feature" && sm && (
              <motion.div key="feature" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: .4 }} style={wrap}>
                <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 48, padding: "24px 32px", borderRadius: 28, background: T.card(isDark), border: `2px solid ${T.solidBorder(isDark)}`, backdropFilter: "blur(40px) saturate(180%)", width: "fit-content", boxShadow: T.shadow(isDark) }}>
                  <span style={{ fontSize: 48 }}>{sm.icon}</span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 28, color: T.primary(isDark), letterSpacing: "-0.02em" }}>{sm.label} Options</div>
                    <div style={{ fontSize: 16, color: T.secondary(isDark), marginTop: 6, fontWeight: 500 }}>{getChapters(cls)[subject].length} chapters · {CLASS_META.find(c => c.key === cls)?.label}</div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 32 }}>
                  {FEATURES.map((f, i) => (
                    <AnimatedCard key={f.key} color={isDark ? f.darkColor : f.color} isDark={isDark} delay={i * 0.08}
                      onClick={() => {
                        if (f.key === "mock") nav("mock");
                        else if (f.key === "subtest") nav("subtest-select");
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

            {page === "feat-pyqs" && sm && (
              <motion.div key="pyqs-chapters" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={wrap}>
                <PageTitle title="Previous Year Questions" sub={`${sm.label} · ${CLASS_META.find(c => c.key === cls)?.label} · Chapter-wise PYQ PDFs`} isDark={isDark} />
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {getPYQChapters(subject, cls).map((ch, i) => {
                    const url = RESOURCES.pyqs[subject]?.[ch] || null;
                    return <ChapterRow key={ch} ch={ch} i={i} isDark={isDark} color="#30D158"
                      right="⬇ Open PDF"
                      onClick={() => { if (url) window.open(url, "_blank"); }} />;
                  })}
                </div>
              </motion.div>
            )}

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

            {page === "mock" && (
              <motion.div key="mock" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={wrap}>
                <PageTitle title="Full Mock Tests" sub="15 JEE-pattern full-length tests · PDFs" isDark={isDark} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 32 }}>
                  {RESOURCES.mockTests.map((mt, i) => (
                    <MockTestCard key={i} mt={mt} i={i} isDark={isDark} onClick={() => { if (mt.pdfUrl) window.open(mt.pdfUrl, "_blank"); else alert(`PDF not yet added for "${mt.title}".\nDeveloper: Add pdfUrl for this test in RESOURCES.mockTests array.`); }} />
                  ))}
                </div>
              </motion.div>
            )}

            {page === "subtest-select" && sm && (
              <motion.div key="subtest-select" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={wrap}>
                <PageTitle title="Subject Wise Tests" sub="Select a subject to view chapter tests" isDark={isDark} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 32, maxWidth: 1000 }}>
                  {["physics", "chemistry", "maths"].map((s, i) => {
                    const m = SUBJECT_META[s]; const sc = isDark ? m.darkColor : m.color; const sb = isDark ? m.darkBg : m.bg;
                    return (
                      <AnimatedCard key={s} color={sc} isDark={isDark} delay={i * 0.1} onClick={() => nav("subtest-chapters", { subject: s })}>
                        {(hov) => (
                          <>
                            <div style={{ width: 80, height: 80, borderRadius: 24, background: sb, color: sc, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, marginBottom: 24 }}>{m.icon}</div>
                            <div style={{ fontWeight: 800, fontSize: 26, color: T.primary(isDark), marginBottom: 12, letterSpacing: "-0.03em" }}>{m.label}</div>
                            <div style={{ fontSize: 16, color: T.secondary(isDark), fontWeight: 500 }}>{getChapters(cls)[s].length} chapter tests</div>
                          </>
                        )}
                      </AnimatedCard>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {page === "subtest-chapters" && (
              <motion.div key="subtest-chapters" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={wrap}>
                <PageTitle title={`${SUBJECT_META[subject]?.label} Tests`} sub="25 questions · 1:25 hrs · JEE pattern" isDark={isDark} />
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {getChapters(cls)[subject].map((ch, i) => {
                    const done = completedTests.includes(`${subject}::${ch}`);
                    return <ChapterRow key={ch} ch={ch} i={i} isDark={isDark} color={sColor} right={done ? "✅ Retry Test →" : "Start Test →"} onClick={() => nav("subtest-take", { chapter: ch })} />;
                  })}
                </div>
              </motion.div>
            )}

            {page === "subtest-take" && chapter && (
              <motion.div key="subtest-take" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={wrap}>
                <ChapterTestView subject={subject} chapter={chapter} isDark={isDark} onBack={() => nav("subtest-chapters")} onComplete={completeTest} />
              </motion.div>
            )}

            {page === "feat-books" && sm && (
              <motion.div key="books" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={wrap}>
                <PageTitle title="Book References" sub={`${sm.label} · Recommended books for advanced prep`} isDark={isDark} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 32 }}>
                  {RESOURCES.books[subject].map((b, i) => (
                    <BookCard key={i} b={b} i={i} isDark={isDark}
                      onClick={() => { if (b.pdfUrl) window.open(b.pdfUrl, "_blank"); else alert(`PDF not yet added for "${b.title}".\nDeveloper: RESOURCES.books["${subject}"][${i}].pdfUrl = "your-url"`); }} />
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