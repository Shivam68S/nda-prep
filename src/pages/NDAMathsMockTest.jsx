import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const QUESTION_BANK_1 = [
  { q: "Let S be a set of all distinct numbers of the form p/q where p, q ∈ {1, 2, 3, 4, 5, 6}. What is the cardinality of the set S?", options: ["A) 21", "B) 23", "C) 36", "D) 32"], correct: 1, topic: "Algebra", year: "2016-II" },
  { q: "If c > 0 and 4a + c < 2b, then ax² − bx + c = 0 has a root in which one of the following intervals?", options: ["A) (0, 2)", "B) (2, 3)", "C) (3, 4)", "D) (-2, 0)"], correct: 3, topic: "Algebra", year: "2016-II" },
  { q: "If A = {x ∈ R; x² + 6x − 7 < 0} and B = {x ∈ R; x² + 9x + 14 > 0}, which of the following is/are correct?\n1. A ∩ B = {x ∈ R; −2 < x < 1}\n2. A\\B = {x ∈ R; −7 < x < −2}", options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"], correct: 2, topic: "Algebra", year: "2016-II" },
  { q: "What is ω¹⁰⁰ + ω²⁰⁰ + ω³⁰⁰ equal to, where ω is the cube root of unity?", options: ["A) 1", "B) 3ω", "C) 3ω²", "D) 0"], correct: 3, topic: "Algebra", year: "2016-II" },
  { q: "If Re((z−1)/(z+1)) = 0, where z = x + iy is a complex number, then which one of the following is correct?", options: ["A) z = 1 + i", "B) |z| = 2", "C) z = 1 − i", "D) |z| = 1"], correct: 3, topic: "Algebra", year: "2016-II" },
  { q: "Out of 15 points in a plane, n points are in the same straight line. 445 triangles can be formed by joining these points. What is the value of n?", options: ["A) 3", "B) 4", "C) 5", "D) 6"], correct: 2, topic: "Algebra", year: "2016-II" },
  { q: "If z = (√3/2 + i/2)¹⁰⁷ + (√3/2 − i/2)¹⁰⁷, then what is the imaginary part of z equal to?", options: ["A) 0", "B) 1/2", "C) √3/2", "D) 1"], correct: 0, topic: "Algebra", year: "2016-II" },
  { q: "If both the roots of the equation x² − 2kx + k² − 4 = 0 lie between −3 and 5, then which one of the following is correct?", options: ["A) −2 < k < 2", "B) −5 < k < 3", "C) 3 < k < 5", "D) −1 < k < 3"], correct: 3, topic: "Algebra", year: "2016-II" },
  { q: "What is the number of distinct solutions of the equation z² + |z| = 0 (where z is a complex number)?", options: ["A) One", "B) Two", "C) Three", "D) Five"], correct: 1, topic: "Algebra", year: "2016-II" },
  { q: "How many geometric progressions is/are possible containing 27, 8 and 12 as three of its/their terms?", options: ["A) One", "B) Two", "C) Four", "D) Infinitely many"], correct: 3, topic: "Algebra", year: "2016-II" },
  { q: "Let R be a relation from A = {1, 2, 3, 4} to B = {1, 3, 5} such that R = {(a, b): a < b, where a ∈ A and b ∈ B}. What is RoR⁻¹ equal to?", options: ["A) {(1,3),(1,5),(2,3),(2,5),(3,5),(4,5)}", "B) {(3,1),(5,1),(3,2),(5,2),(5,3),(5,4)}", "C) {(3,3),(3,5),(5,3),(5,5)}", "D) {(3,3),(3,4),(4,3),(4,5)}"], correct: 2, topic: "Algebra", year: "2016-II" },
  { q: "A five-digit number divisible by 3 is to be formed using the digits 0, 1, 2, 3, 4 without repetition of digits. What is the number of ways this can be done?", options: ["A) 96", "B) 48", "C) 32", "D) No number can be formed"], correct: 0, topic: "Algebra", year: "2016-II" },
  { q: "What is ⁴⁷C₄ + ⁵¹C₃ + Σ(j=2 to 5) ⁵²⁻ʲC₃ equal to?", options: ["A) ⁵²C₄", "B) ⁵¹C₅", "C) ⁵³C₄", "D) ⁵²C₅"], correct: 0, topic: "Algebra", year: "2016-II" },
  { q: "Let a, x, y, z, b be in AP where x + y + z = 15. Let a, p, q, r, b be in HP where p⁻¹ + q⁻¹ + r⁻¹ = 5/3. What is the value of ab?", options: ["A) 10", "B) 9", "C) 8", "D) 6"], correct: 1, topic: "Algebra", year: "2016-II" },
  { q: "(Continued from Q14) What is the value of xyz?", options: ["A) 120", "B) 105", "C) 90", "D) Cannot be determined"], correct: 1, topic: "Algebra", year: "2016-II" },
  { q: "(Continued from Q14) What is the value of pqr?", options: ["A) 35/3", "B) 81/35", "C) 35/13", "D) Cannot be determined"], correct: 2, topic: "Algebra", year: "2016-II" },
  { q: "The sixth term of an AP is 2 and its common difference is greater than 1. What is the first term so that the product of the first, fourth and fifth terms is greatest?", options: ["A) -4", "B) -6", "C) -8", "D) -10"], correct: 1, topic: "Algebra", year: "2016-II" },
  { q: "What is the common difference of the AP so that the product of the first, fourth and fifth terms is greatest?", options: ["A) 8/9", "B) 9/8", "C) 2", "D) 11/9"], correct: 0, topic: "Algebra", year: "2016-II" },
  { q: "How many possible values can n have? (Interior angles of a polygon of n sides are in AP. Smallest angle is 120° and common difference is 5°.)", options: ["A) One", "B) Two", "C) Three", "D) Infinitely many"], correct: 0, topic: "Algebra", year: "2016-II" },
  { q: "What is the largest interior angle of the polygon?", options: ["A) 160° only", "B) 195° only", "C) Either 160° or 195°", "D) Neither 160° nor 195°"], correct: 0, topic: "Algebra", year: "2016-II" },
  { q: "If x^(ln x) · y^(ln xz) · z^(ln xz) = y^(4 ln y) for any x > 1, y > 1 and z > 1, which one of the following is correct?", options: ["A) ln y is the GM of ln x, ln x, ln z and ln z", "B) ln y is the AM of ln x, ln x and ln z", "C) ln y is the HM of ln x, ln x and ln z", "D) ln y is the AM of ln x, ln x, ln z and ln z"], correct: 1, topic: "Algebra", year: "2016-II" },
  { q: "If the number 235 in decimal system is converted into binary system, what is the resulting number?", options: ["A) (11110011)₂", "B) (11101011)₂", "C) (11110101)₂", "D) (11011011)₂"], correct: 1, topic: "Algebra", year: "2016-II" },
  { q: "Under what condition does 23x²+ax+b=0 have real roots?", options: ["A) a² < 1/2", "B) a² > 1", "C) a² ≤ 1/2", "D) a² ≥ 1/2"], correct: 3, topic: "Algebra", year: "2016-II" },
  { q: "Under what condition is 1/a² + 1/b² < 1?", options: ["A) a² < 1/2", "B) a² > 1/2", "C) a² > 1", "D) a² ∈ (1/3, 1/2) Only"], correct: 1, topic: "Algebra", year: "2016-II" },
  { q: "What is √((1+ω²)/(1+ω)) equal to, where ω is the cube root of unity?", options: ["A) 1", "B) ω", "C) ω²", "D) iω, where i = √(−1)"], correct: 1, topic: "Algebra", year: "2016-II" },
  { q: "In an examination, 70% passed in Physics, 80% in Chemistry, 75% in Mathematics and 85% in Biology, and x% failed in all four. What is the minimum value of x?", options: ["A) 10", "B) 12", "C) 15", "D) None of the above"], correct: 3, topic: "Statistics & Probability", year: "2016-II" },
  { q: "What is the number of odd integers between 1000 and 9999 with no digit repeated?", options: ["A) 2100", "B) 2120", "C) 2240", "D) 3331"], correct: 2, topic: "Algebra", year: "2016-II" },
  { q: "What is the greatest value of the positive integer n satisfying 1 + 1/2 + 1/4 + … + 1/2^(n-1) < 2 − 1/1000?", options: ["A) 8", "B) 9", "C) 10", "D) 11"], correct: 2, topic: "Algebra", year: "2016-II" },
  { q: "2x² + 3x − α = 0 has roots −2 and β; x² − 3mx + 2m² = 0 has both roots positive (α > 0, β > 0). What is the value of α?", options: ["A) 1/2", "B) 1", "C) 2", "D) 4"], correct: 2, topic: "Algebra", year: "2016-II" },
  { q: "If β, 2, 2m are in GP, then what is the value of αβ√m?", options: ["A) 1", "B) 2", "C) 4", "D) 6"], correct: 0, topic: "Algebra", year: "2016-II" },
  { q: "Let z be a complex number satisfying |(z−1)/(z−i)| = 1 and |z/(z−2)| = 3/2. What is |z| equal to?", options: ["A) 6", "B) 12", "C) 18", "D) 36"], correct: 0, topic: "Algebra", year: "2016-I" },
  { q: "What is |(z+6)/(z+ε)| equal to?", options: ["A) 3", "B) 2", "C) 1", "D) 0"], correct: 1, topic: "Algebra", year: "2016-I" },
  { q: "What is the binary equivalent of the decimal number 0.3125?", options: ["A) 0.0111", "B) 0.1010", "C) 0.0101", "D) 0.1101"], correct: 2, topic: "Algebra", year: "2016-I" },
  { q: "Let R be a relation on N defined by 'nRm ⟺ n is a factor of m'. Which one of the following is correct?", options: ["A) R is reflexive, symmetric but not transitive", "B) R is transitive, symmetric but not reflexive", "C) R is reflexive, transitive but not symmetric", "D) R is an equivalence relation"], correct: 2, topic: "Algebra", year: "2016-I" },
  { q: "What is the number of four-digit decimal numbers (<1) in which no digit is repeated?", options: ["A) 3024", "B) 4536", "C) 5040", "D) None of these"], correct: 1, topic: "Algebra", year: "2016-I" },
  { q: "If log_a(ab) = x, then what is log_b(ab) equal to?", options: ["A) 1/x", "B) x/(x+1)", "C) x/(1-x)", "D) x/(x-1)"], correct: 3, topic: "Algebra", year: "2016-I" },
  { q: "What is (1000000001)₂ − (0.0101)₂ equal to?", options: ["A) (512.6775)₁₀", "B) (512.6875)₁₀", "C) (512.6975)₁₀", "D) (512.0909)₁₀"], correct: 1, topic: "Algebra", year: "2015-II" },
  { q: "Let X be the set of all persons in a city. xcy if Y is at least 5 years older than x. Which one of the following is correct?", options: ["A) The relation is an equivalence relation on X", "B) The relation is transitive but neither reflexive nor symmetric", "C) The relation is reflexive but neither symmetric nor transitive", "D) The relation is symmetric but neither reflexive nor transitive"], correct: 1, topic: "Algebra", year: "2015-I" },
  { q: "Consider (x² + 2)² + 8x² = 6x(x² + 2):\n1. All the roots of the equation are complex.\n2. The sum of all the roots of the equation is 6.", options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"], correct: 1, topic: "Algebra", year: "2015-I" },
  { q: "One student makes mistake in constant term and gets roots 8, 2. Another makes mistake in first degree term and gets roots −9, −1. The correct equation is:", options: ["A) x² − 10x + 9 = 0", "B) x² − 10x + 16 = 0", "C) x² − 10x + 16 = 0", "D) x² − 8x − 9 = 0"], correct: 0, topic: "Algebra", year: "2015-I" },
  { q: "In a class of 60 students, 45 like music, 50 like dancing, 5 like neither. The number who like both music and dancing is:", options: ["A) 35", "B) 40", "C) 50", "D) 55"], correct: 1, topic: "Statistics & Probability", year: "2015-I" },
  { q: "If log₁₀(2), log₁₀(2ˣ − 1) and log₁₀(2ˣ + 1) are three consecutive terms of an A.P., then the value of x is:", options: ["A) 1", "B) log₂5", "C) log₅2", "D) log₁₀5"], correct: 1, topic: "Algebra", year: "2015-I" },
  { q: "aRb where a, b ∈ Z if (a−b) is divisible by 5.\n1. R partitions Z into five equivalent classes.\n2. Any two equivalent classes are either equal or disjoint.\nWhich statement(s) is/are correct?", options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"], correct: 2, topic: "Algebra", year: "2015-I" },
  { q: "What is the sum of the series 0.5 + 0.55 + 0.555 + ... to n terms?", options: ["A) 5/9 [n − 2/9(1 − 1/10ⁿ)]", "B) 1/9 [5 − 2/3(1 − 1/10ⁿ)]", "C) 5/9 [n − 1/3(1 − 1/10ⁿ)]", "D) 5/9 [n − 2/9(1 + 1/10ⁿ)]"], correct: 0, topic: "Algebra", year: "2015-I" },
  { q: "If 1, ω, ω² are the cube roots of unity, then the value of (1+ω)(1+ω²)(1+ω⁴)(1+ω⁸) is:", options: ["A) -1", "B) 0", "C) 1", "D) 2"], correct: 2, topic: "Algebra", year: "2015-I" },
  { q: "Let A = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}. The number of subsets of A containing exactly two elements is:", options: ["A) 20", "B) 40", "C) 45", "D) 90"], correct: 2, topic: "Algebra", year: "2015-I" },
  { q: "The decimal number (127.25)₁₀ when converted to binary takes the form:", options: ["A) (1111111.11)₂", "B) (1111110.01)₂", "C) (1110111.11)₂", "D) (1111111.01)₂"], correct: 3, topic: "Algebra", year: "2015-I" },
  { q: "(x³ − 1) can be factorized as ___, where ω is one of the cube roots of unity.", options: ["A) (x−1)(x−ω)(x+ω²)", "B) (x−1)(x−ω)(x−ω²)", "C) (x−1)(x+ω)(x+ω²)", "D) (x+1)(x+ω)(x−ω²)"], correct: 1, topic: "Algebra", year: "2015-I" },
  { q: "(11101011)₂ is converted to decimal system, then the resulting number is:", options: ["A) 235", "B) 175", "C) 160", "D) 126"], correct: 0, topic: "Algebra", year: "2015-I" },
  { q: "Let A = {x, y, z} and B = {p, q, r, s}. What is the number of distinct relations from B to A?", options: ["A) 4096", "B) 4094", "C) 128", "D) 126"], correct: 0, topic: "Algebra", year: "2015-I" },
  { q: "If 2p + 3q = 18 and 4p² + 4pq − 3q² − 36 = 0, then what is (2p+q) equal to?", options: ["A) 6", "B) 7", "C) 10", "D) 20"], correct: 2, topic: "Algebra", year: "2015-I" },
  { q: "For each non-zero real number x, f(x) = x/|x|. The range of f is:", options: ["A) A null set", "B) A set consisting of only one element", "C) A set consisting of only two elements", "D) A set consisting of infinitely many elements"], correct: 2, topic: "Algebra", year: "2015-I" },
  { q: "Consider:\n1. f(x) = [x] is discontinuous at x=n, n ∈ Z.\n2. f(x) = cot x is discontinuous at x = nπ, n ∈ Z.\nWhich is/are correct?", options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"], correct: 2, topic: "Differential Calculus", year: "2015-I" },
  { q: "If A ⊂ B, then which one of the following is not correct?", options: ["A) (A ∩ B̄) = 0", "B) P(A/B) = P(A)/P(B)", "C) P(B/A) = P(B)/P(A)", "D) P(A/(AUB)) = P(A)/P(B)"], correct: 2, topic: "Statistics & Probability", year: "2015-I" },
  { q: "If A and B are two events such that P(A∩B) = 1/4 and P(Ā) = 1/3, then what is P(B) equal to?", options: ["A) 1/2", "B) 2/3", "C) 1/4", "D) 3/8"], correct: 1, topic: "Statistics & Probability", year: "2015-I" },
  { q: "Let X be the set of all citizens of India. Elements x, y are related if the difference of their age is 5 years. Which one is correct?", options: ["A) The relation is an equivalence relation on X", "B) The relation is symmetric but neither reflexive nor transitive", "C) The relation is reflexive but neither symmetric nor transitive", "D) The relation is transitive but neither symmetric nor reflexive"], correct: 1, topic: "Algebra", year: "2015-I" },
  { q: "A = {u,v,w,x,y,z}, B = {p,q,r,s}. Which of the following relations from A to B are NOT functions?\n1. {(u,p),(v,p),(w,p),(x,q),(y,q),(z,q)}\n2. {(u,p),(v,q),(w,r),(x,s),(y,s),(z,s)}\n3. {(u,s),(v,r),(w,q),(u,q),(v,p),(z,q)}\n4. {(u,q),(v,p),(w,s),(x,r),(y,q),(z,s)}", options: ["A) 1 and 2", "B) 1 and 4", "C) 2 and 3", "D) 3 and 4"], correct: 2, topic: "Algebra", year: "2014-I" },
  { q: "If α and β are roots of ax² + bx + c = 0, where a ≠ 0, then (aα + b)(aβ + b) is equal to:", options: ["A) ab", "B) bc", "C) ca", "D) abc"], correct: 2, topic: "Algebra", year: "2014-I" },
  { q: "S is the set of all integers. 'aRb if ab ≥ 0 where a, b ∈ S'. Then R is:", options: ["A) Reflexive but neither symmetric nor transitive", "B) Reflexive, symmetric but not transitive", "C) An equivalence relation", "D) Symmetric but neither reflexive nor transitive"], correct: 2, topic: "Algebra", year: "2014-I" },
  { q: "The roots of 2a²x² − 2abx + b²=0 when a < 0 and b > 0 are:", options: ["A) Sometimes complex", "B) Always irrational", "C) Always complex", "D) Always real"], correct: 2, topic: "Algebra", year: "2014-I" },
  { q: "What is the sum of the two numbers (11110)₂ and (1010)₂?", options: ["A) (100000)₂", "B) (110000)₂", "C) (101100)₂", "D) (111010)₂"], correct: 0, topic: "Algebra", year: "2014-I" },
  { q: "If P and Q are two complex numbers, the modulus of the quotient of P and Q is:", options: ["A) Greater than the quotient of their moduli", "B) Less than the quotient of their moduli", "C) Less than or equal to the quotient of their moduli", "D) Equal to the quotient of their moduli"], correct: 3, topic: "Algebra", year: "2014-I" },
  { q: "Let z = x + iy where i = √(−1). If |2z − 1| = |z − 2|, then the point z describes:", options: ["A) A circle", "B) An ellipse", "C) A hyperbola", "D) A parabola"], correct: 0, topic: "Algebra", year: "2014-I" },
  { q: "The sum of an infinite GP is x, |r| < 1, first term is 2. Which one of the following is correct?", options: ["A) -1 < x < 1", "B) -∞ < x < 1", "C) 1 < x < ∞", "D) None of these"], correct: 2, topic: "Algebra", year: "2014-I" },
  { q: "The sum of the series formed by sequences 3, √3, 1 ... up to infinity is:", options: ["A) 3√3(√3+1)/2", "B) 3√3(√3−1)/2", "C) 3(√3+1)/2", "D) 3(√3−1)/2"], correct: 0, topic: "Algebra", year: "2014-I" },
  { q: "If |z + z̄| = |z − z̄|, then the locus of z is:", options: ["A) A pair of straight lines", "B) A line", "C) A set of four straight lines", "D) A circle"], correct: 0, topic: "Algebra", year: "2014-I" },
  { q: "The number 251 in decimal system is expressed in binary system by:", options: ["A) 11110111", "B) 11111011", "C) 11111101", "D) 11111110"], correct: 1, topic: "Algebra", year: "2014-I" },
  { q: "What is the argument of the complex number (1+i)(2+i)/(3−i), where i = √(−1)?", options: ["A) 0", "B) π/2", "C) -π/4", "D) π/4"], correct: 3, topic: "Algebra", year: "2014-I" },
  { q: "In a survey of 25 students: 15 took Maths, 12 Physics, 11 Chemistry, 5 Maths & Chemistry, 9 Maths & Physics, 4 Physics & Chemistry, 3 all three. The number who took only Physics is:", options: ["A) 2", "B) 3", "C) 5", "D) 6"], correct: 0, topic: "Statistics & Probability", year: "2014-I" },
  { q: "(Continued) The number of students who took only two subjects is:", options: ["A) 7", "B) 8", "C) 9", "D) 10"], correct: 2, topic: "Statistics & Probability", year: "2014-I" },
  { q: "In the expansion of (x³ − 1/x)ⁿ where n is a positive integer, sum of coefficients of x³ and x¹⁵ is 0. What is n equal to?", options: ["A) 5", "B) 10", "C) 15", "D) None of these"], correct: 2, topic: "Algebra", year: "2014-I" },
  { q: "(Continued of previous question) What is the value of the independent term?", options: ["A) 5005", "B) 7200", "C) -5005", "D) -7200"], correct: 2, topic: "Algebra", year: "2014-I" },
  { q: "(Continued of previous question) What is the sum of the coefficients of the two middle terms?", options: ["A) 0", "B) 1", "C) -1", "D) None of these"], correct: 0, topic: "Algebra", year: "2014-I" },
  { q: "C(n,r) : C(n, r+1) : C(n, r+2) = 2:3. What is n equal to?", options: ["A) 11", "B) 12", "C) 13", "D) 14"], correct: 3, topic: "Algebra", year: "2014-I" },
  { q: "(Continued of previous question) What is r equal to?", options: ["A) 2", "B) 3", "C) 4", "D) 5"], correct: 2, topic: "Algebra", year: "2014-I" },
  { q: "(Continued of previous question) What is P(n, r) : C(n, r) equal to?", options: ["A) 6", "B) 24", "C) 120", "D) 720"], correct: 1, topic: "Algebra", year: "2014-I" },
  { q: "What is the positive square root of 7 + 4√3?", options: ["A) √3 − 1", "B) √3 + 1", "C) √3 − 2", "D) √3 + 2"], correct: 3, topic: "Algebra", year: "2013-II" },
  { q: "If A = {1,2}, B = {2,3} and C = {3,4}, then what is the cardinality of (A × B) ∩ (A × C)?", options: ["A) 8", "B) 6", "C) 2", "D) 1"], correct: 2, topic: "Algebra", year: "2013-II" },
  { q: "If α, β are roots of x² + x + 2 = 0, then (α¹⁰ + β¹⁰)/(α⁻¹⁰ + β⁻¹⁰) equals:", options: ["A) 4096", "B) 2048", "C) 1024", "D) 512"], correct: 2, topic: "Algebra", year: "2013-II" },
  { q: "If a and b are rational and b is not a perfect square, the quadratic equation with rational coefficients whose one root is 3a + √b is:", options: ["A) x² − 6ax + 9a² − b = 0", "B) 3ax² + x − √b = 0", "C) x² + 3ax + √b = 0", "D) √bx² + x − 3a = 0"], correct: 0, topic: "Algebra", year: "2013-II" },
  { q: "If A is a finite set having n elements, then the number of relations which can be defined in A is:", options: ["A) 2ⁿ", "B) n²", "C) 2^(n²)", "D) nⁿ"], correct: 2, topic: "Algebra", year: "2013-II" },
  { q: "If the positive integers a, b, c, d are in AP, then abc, abd, bcd are in:", options: ["A) HP", "B) AP", "C) GP", "D) None of these"], correct: 0, topic: "Algebra", year: "2013-II" },
  { q: "Which one of the following is an example of a non-empty set?", options: ["A) Set of all even prime numbers", "B) {x : x² − 2 = 0 and x is rational}", "C) {x : x is a natural number, x < 8 and simultaneously x > 12}", "D) {x : x is a point common to any two parallel lines}"], correct: 0, topic: "Algebra", year: "2013-I" },
  { q: "What is the range of the function f(x) = |x|/x, x ≠ 0?", options: ["A) Set of all real numbers", "B) Set of all integers", "C) {-1, 1}", "D) {-1, 0, 1}"], correct: 2, topic: "Algebra", year: "2013-I" },
  { q: "The binary representation of the decimal number 45 is:", options: ["A) 110011", "B) 101010", "C) 1101101", "D) 101101"], correct: 3, topic: "Algebra", year: "2013-I" },
  { q: "If d is degrees, m is minutes and s is seconds, then the value of (s−m)/(m−d) is:", options: ["A) 1", "B) 60", "C) 1/60", "D) None of these"], correct: 2, topic: "Trigonometry", year: "2013-I" },
  { q: "In a state with population 75×10⁶: 45% Hindi, 22% English, 18% Sanskrit, 12% Hindi+English, 8% English+Sanskrit, 10% Hindi+Sanskrit, 5% all three. Number who know NONE of these languages:", options: ["A) 3×10⁶", "B) 4×10⁶", "C) 3×10⁷", "D) 4×10⁷"], correct: 2, topic: "Statistics & Probability", year: "2013-I" },
  { q: "(Continued of previous question) Number who know Hindi only:", options: ["A) 21×10⁶", "B) 25×10⁶", "C) 28×10⁶", "D) 3×10⁷"], correct: 0, topic: "Statistics & Probability", year: "2013-I" },
  { q: "(Continued of previous question) Number who know Sanskrit only:", options: ["A) 5×10⁶", "B) 45×10⁵", "C) 4×10⁶", "D) None of the above"], correct: 3, topic: "Statistics & Probability", year: "2013-I" },
  { q: "(Continued of previous question) Number who know English only:", options: ["A) 5×10⁶", "B) 45×10⁶", "C) 4×10⁶", "D) None of the above"], correct: 3, topic: "Statistics & Probability", year: "2013-I" },
  { q: "(Continued of previous question) Number who know only one language:", options: ["A) 3×10⁶", "B) 4×10⁶", "C) 3×10⁷", "D) 4×10⁷"], correct: 2, topic: "Statistics & Probability", year: "2013-I" },
  { q: "(Continued of previous question) Number who know only two languages:", options: ["A) 11.25×10⁵", "B) 11.25×10⁶", "C) 12×10⁵", "D) 12.5×10⁵"], correct: 1, topic: "Statistics & Probability", year: "2013-I" },
  { q: "Which one of the following is a null set?", options: ["A) {0}", "B) {{}}", "C) {}", "D) {x | x² + 1 = 0, x ∈ R}"], correct: 3, topic: "Algebra", year: "2013-I" },
  { q: "If A = {x, y}, B = {2, 3}, C = {3, 4}, then what is the number of elements in A × (B ∪ C)?", options: ["A) 2", "B) 4", "C) 6", "D) 8"], correct: 2, topic: "Algebra", year: "2013-I" },
  { q: "What is the value of log_x(x) · log_y(y) · log_z(z³)?", options: ["A) 10", "B) 20", "C) 30", "D) 60"], correct: 2, topic: "Algebra", year: "2013-I" },
  { q: "If A is a relation on a set R, then which one of the following is correct?", options: ["A) R ⊂ A", "B) A ⊂ R", "C) A ⊂ (R × R)", "D) R ⊂ (A × A)"], correct: 2, topic: "Algebra", year: "2013-I" },
];

// ─── MOCK TEST 2 — ADD YOUR QUESTIONS HERE ───────────────────────────────────
// Replace / add to the sample questions below. Follow the exact format:
//   { q: "...", options: ["A) ...", "B) ...", "C) ...", "D) ..."], correct: N, topic: "...", year: "..." },
// ═══════════════════════════════════════════════════════════════════════════════
//  QUESTION BANK 3 — TARA/NDA-NA/Mathematics/03
//  All 120 Questions extracted directly from the PDF
//  correct: 0=A  1=B  2=C  3=D
//
//  HOW TO USE IN YOUR MAIN FILE:
//  1. Paste this array into NDAMathsMock.jsx after QUESTION_BANK_2
//  2. Add to QUESTION_BANKS map:  3: QUESTION_BANK_3
//  3. Done — Mock Test 3 will load all these questions automatically
// ═══════════════════════════════════════════════════════════════════════════════

const QUESTION_BANK_2 = [

  // ── Q1 ── STATICS / VECTORS ───────────────────────────────────────────────
  {
    q: "The resultant of P and Q is R. If P is reversed, Q remaining the same, the resultant becomes R′. If R is perpendicular to R′, then",
    options: [
      "A) 2P = Q",
      "B) P = Q",
      "C) P = 2Q",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q2 ──
  {
    q: "ABC is an equilateral triangle. E and F are the middle-points of the sides CA and AB respectively. Forces of magnitudes 4N, PN, 2N, PN and QN act at a point along the lines BC, BE, CA, CF and AB respectively. If the system is in equilibrium, then",
    options: [
      "A) P = 2√3 N, Q = 6N",
      "B) P = 6N, Q = 2√3 N",
      "C) P = √3 N, Q = 6N",
      "D) P = 2√3 N, Q = 3N"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q3 ──
  {
    q: "A uniform rod of weight W rests with its ends in contact with two smooth planes, inclined at angles α and β respectively to the horizon, and intersecting in a horizontal line. The inclination θ of the rod to the vertical is given by",
    options: [
      "A) 2cot θ = cot β − cot α",
      "B) tan θ = (2 tan α tan β)/(tan α − tan β)",
      "C) cot θ = sin(α − β)/(2 sin α sin β)",
      "D) All of these"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q4 ──
  {
    q: "Three forces P, Q and R acting along IA, IB and IC, where I is the incentre of △ABC, are in equilibrium. Then P : Q : R =",
    options: [
      "A) cosec(A/2) : cosec(B/2) : cosec(C/2)",
      "B) sec(A/2) : sec(B/2) : sec(C/2)",
      "C) sin(A/2) : sin(B/2) : sin(C/2)",
      "D) cos(A/2) : cos(B/2) : cos(C/2)"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q5 ──
  {
    q: "What will be that force when applied along any inclined plane that will stop 10 kilogram weight? It is given that force, reaction of plane and weight of body are in arithmetic series.",
    options: [
      "A) 4 kg-wt",
      "B) 6 kg-wt",
      "C) 8 kg-wt",
      "D) 7 kg-wt"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q6 ──
  {
    q: "Forces P, 3P, 2P and 5P act along the sides AB, BC, CD and DA of the square ABCD. If the resultant meets AD produced at the point E, then AD : DE is",
    options: [
      "A) 1 : 2",
      "B) 1 : 3",
      "C) 1 : 4",
      "D) 1 : 5"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q7 ──
  {
    q: "A rigid wire, without weight, in the form of the arc of a circle subtending an angle α at its centre and having two weights P and Q at its extremities rests with its convexity downwards upon a horizontal plane. If θ be the inclination to the vertical of the radius to the end at which P is suspended, then tan θ =",
    options: [
      "A) (Q sin α)/(P + Q cos α)",
      "B) (P sin α)/(Q + P cos α)",
      "C) (Q cos α)/(P + Q sin α)",
      "D) (P cos α)/(Q + P sin α)"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q8 ── MATRICES & DETERMINANTS ────────────────────────────────────────
  {
    q: "The value of the determinant |x+1  x+2  x+4 ; x+3  x+5  x+8 ; x+7  x+10  x+14| =",
    options: [
      "A) 2",
      "B) −2",
      "C) x² − 2",
      "D) None of these"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-3"
  },

  // ── Q9 ──
  {
    q: "The value of the determinant |1  a  b ; −a  1  c ; −b  −c  1| =",
    options: [
      "A) 1 + a² + b² + c²",
      "B) 1 − a² + b² + c²",
      "C) 1 + a² + b² − c²",
      "D) 1 + a² − b² + c²"
    ],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-3"
  },

  // ── Q10 ──
  {
    q: "If the system of equations x + 2y − 3z = 1, (k+3)z = 3, (2k+1)x + z = 0 is inconsistent, then the value of k is",
    options: [
      "A) −3",
      "B) 1/2",
      "C) 0",
      "D) 2"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-3"
  },

  // ── Q11 ──
  {
    q: "If A = [i, 0 ; 0, −i] and B = [0, i ; i, 0], where i = √(−1), then the correct relation is",
    options: [
      "A) A + B = O",
      "B) A² = B²",
      "C) A − B = O",
      "D) A² + B² = O"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-3"
  },

  // ── Q12 ──
  {
    q: "If the matrix [1, 3, λ+2 ; 2, 4, 8 ; 3, 5, 10] is singular, then λ =",
    options: [
      "A) −2",
      "B) 4",
      "C) 2",
      "D) −4"
    ],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-3"
  },

  // ── Q13 ── RELATIONS & SETS ───────────────────────────────────────────────
  {
    q: "If R ⊂ A × B and S ⊂ B × C be two relations, then (SoR)⁻¹ =",
    options: [
      "A) S⁻¹ oR⁻¹",
      "B) R⁻¹ oS⁻¹",
      "C) SoR",
      "D) RoS"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q14 ──
  {
    q: "If R be a relation < from A = {1, 2, 3, 4} to B = {1, 3, 5} i.e., (a, b) ∈ R ⟺ a < b, then RoR⁻¹ is",
    options: [
      "A) {(1,3),(1,5),(2,3),(2,5),(3,5),(4,5)}",
      "B) {(3,1),(5,1),(3,2),(5,2),(5,3),(5,4)}",
      "C) {(3,3),(3,5),(5,3),(5,5)}",
      "D) {(3,3),(3,4),(4,5)}"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q15 ──
  {
    q: "A relation from P to Q is",
    options: [
      "A) A universal set of P × Q",
      "B) P × Q",
      "C) An equivalent set of P × Q",
      "D) A subset of P × Q"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q16 ──
  {
    q: "If A and B are disjoint, then n(A ∪ B) is equal to",
    options: [
      "A) n(A)",
      "B) n(B)",
      "C) n(A) + n(B)",
      "D) n(A) · n(B)"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q17 ──
  {
    q: "If A and B are not disjoint sets, then n(A ∪ B) is equal to",
    options: [
      "A) n(A) + n(B)",
      "B) n(A) + n(B) − n(A ∩ B)",
      "C) n(A) + n(B) + n(A ∩ B)",
      "D) n(A) · n(B)"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q18 ──
  {
    q: "In a battle 70% of the combatants lost one eye, 80% an ear, 75% an arm, 85% a leg, x% lost all the four limbs. The minimum value of x is",
    options: [
      "A) 10",
      "B) 12",
      "C) 15",
      "D) None of these"
    ],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-3"
  },

  // ── Q19 ──
  {
    q: "Out of 800 boys in a school, 224 played cricket, 240 played hockey and 336 played basketball. 64 played both basketball and hockey; 80 played cricket and basketball; 40 played cricket and hockey; 24 played all three games. The number of boys who did not play any game is",
    options: [
      "A) 128",
      "B) 216",
      "C) 240",
      "D) 160"
    ],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-3"
  },

  // ── Q20 ──
  {
    q: "A survey shows that 63% of the Americans like cheese whereas 76% like apples. If x% of the Americans like both cheese and apples, then",
    options: [
      "A) x = 39",
      "B) x = 63",
      "C) 39 ≤ x ≤ 63",
      "D) None of these"
    ],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-3"
  },

  // ── Q21 ── ALGEBRA — QUADRATICS ───────────────────────────────────────────
  {
    q: "If the product of the roots of the equation 2x² + 6x + α² + 1 = 0 is −α, then the value of α will be",
    options: [
      "A) −1",
      "B) 1",
      "C) 2",
      "D) −2"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q22 ──
  {
    q: "If √(3x² − 7x − 30) + √(2x² − 7x − 5) = x + 5, then x is equal to",
    options: [
      "A) 2",
      "B) 3",
      "C) 6",
      "D) 5"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q23 ──
  {
    q: "The value of 2 + 1/(2 + 1/(2 + ... ∞)) is",
    options: [
      "A) 1 − √2",
      "B) 1 + √2",
      "C) 1 ± √2",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q24 ──
  {
    q: "The roots of the equation 2^(x+2) · 7^(x/(x−1)) = 9 are given by",
    options: [
      "A) 1 − log₂3, 2",
      "B) log₂(2/3), 1",
      "C) 2, −2",
      "D) −2, 1 − (log 3/log 2)"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q25 ──
  {
    q: "Let α and β be the roots of the equation x² + x + 1 = 0. The equation whose roots are α¹⁹ and β⁷ is",
    options: [
      "A) x² − x − 1 = 0",
      "B) x² − x + 1 = 0",
      "C) x² + x − 1 = 0",
      "D) x² + x + 1 = 0"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q26 ──
  {
    q: "If α and β are roots of ax² + 2bx + c = 0, then √(α/β) + √(β/α) is equal to",
    options: [
      "A) 2b/ac",
      "B) 2b/√(ac)",
      "C) −2b/√(ac)",
      "D) −b/√2"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q27 ──
  {
    q: "The quadratic equation with real coefficients whose one root is 7 + 5i will be",
    options: [
      "A) x² − 14x + 74 = 0",
      "B) x² + 14x + 74 = 0",
      "C) x² − 14x − 74 = 0",
      "D) x² + 14x − 74 = 0"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q28 ──
  {
    q: "If the roots of the equation 1/(x+p) + 1/(x+q) = 1/r are equal in magnitude but opposite in sign, then the product of the roots will be",
    options: [
      "A) (p² + q²)/2",
      "B) −(p² + q²)/2",
      "C) (p² − q²)/2",
      "D) −(p² − q²)/2"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q29 ──
  {
    q: "If the roots of the equation ax² + bx + c = 0 are reciprocal to each other, then",
    options: [
      "A) a − c = 0",
      "B) b − c = 0",
      "C) a + c = 0",
      "D) b + c = 0"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q30 ── SEQUENCES AP/GP/HP ─────────────────────────────────────────────
  {
    q: "If the (m+1)th, (n+1)th and (r+1)th terms of an AP are in GP and m, n, r are in HP, then the value of the ratio of the common difference to the first term of the AP is",
    options: [
      "A) −2/n",
      "B) 2/n",
      "C) −n/2",
      "D) n/2"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q31 ──
  {
    q: "If GM = 18 and AM = 27, then HM is",
    options: [
      "A) 1/18",
      "B) 1/12",
      "C) 12",
      "D) 9√6"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q32 ──
  {
    q: "If the AM is twice the GM of the numbers a and b, then a : b will be",
    options: [
      "A) (2 − √3)/(2 + √3)",
      "B) (2 + √3)/(2 − √3)",
      "C) (√3 − 2)/(√3 + 2)",
      "D) (√3 + 2)/(√3 − 2)"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q33 ── INVERSE TRIGONOMETRY ───────────────────────────────────────────
  {
    q: "[sin(tan⁻¹(3/4))]² =",
    options: [
      "A) 3/5",
      "B) 3/5",
      "C) 9/25",
      "D) 25/9"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q34 ──
  {
    q: "The principal value of sin⁻¹(sin(5π/3)) is",
    options: [
      "A) 5π/3",
      "B) −5π/3",
      "C) −π/3",
      "D) 4π/3"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q35 ──
  {
    q: "The value of x which satisfies the equation tan⁻¹ x = sin⁻¹(3/√10) is",
    options: [
      "A) 3",
      "B) −3",
      "C) 1/3",
      "D) −1/3"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q36 ── HEIGHTS & DISTANCES ────────────────────────────────────────────
  {
    q: "From an aeroplane vertically over a straight horizontal road, the angles of depression of two consecutive milestones on opposite sides of the aeroplane are observed to be α and β. The height in miles of the aeroplane above the road is",
    options: [
      "A) (tan α · tan β)/(cot α + cot β)",
      "B) (tan α · tan β)/(tan α + tan β)",
      "C) (tan α · tan β)/(cot α + cot β)",
      "D) (tan α + tan β)/(tan α · tan β)"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q37 ──
  {
    q: "A balloon is observed simultaneously from three points A, B and C on a straight road directly under it. The angular elevation at B is twice and at C is thrice that at A. If AB = 200 m and BC = 100 m, then the height of the balloon is",
    options: [
      "A) 50 metres",
      "B) 50√3 metres",
      "C) 50√2 metres",
      "D) None of these"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q38 ── PROPERTIES OF TRIANGLES ───────────────────────────────────────
  {
    q: "In △ABC, a²(cos²B − cos²C) + b²(cos²C − cos²A) + c²(cos²A − cos²B) =",
    options: [
      "A) 0",
      "B) 1",
      "C) a² + b² + c²",
      "D) 2(a² + b² + c²)"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q39 ──
  {
    q: "In triangle ABC, [1 + cos(A − B)cos C] / [1 + cos(A − C)cos B] =",
    options: [
      "A) (a − b)/(a − c)",
      "B) (a + b)/(a + c)",
      "C) (a² − b²)/(a² − c²)",
      "D) (a² + b²)/(a² + c²)"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q40 ──
  {
    q: "In △ABC, cos((B−C)/2) / sin(A/2) =",
    options: [
      "A) a/(b + c)",
      "B) (b + c)/a",
      "C) a/(b − c)",
      "D) (b − c)/a"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q41 ──
  {
    q: "(cos10° + sin10°) / (cos10° − sin10°) =",
    options: [
      "A) tan55°",
      "B) cot55°",
      "C) −tan35°",
      "D) −cot35°"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q42 ──
  {
    q: "If cos P = 1/7 and cos Q = 13/14, where P and Q are both acute angles, then the value of P − Q is",
    options: [
      "A) 30°",
      "B) 60°",
      "C) 45°",
      "D) 75°"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q43 ──
  {
    q: "sec50° + tan50° is equal to",
    options: [
      "A) tan20° + tan50°",
      "B) 2tan20° + tan50°",
      "C) tan20° + 2tan50°",
      "D) 2tan20° + 2tan50°"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q44 ──
  {
    q: "If tan α = (1 + 2^(−x))⁻¹ and tan β = (1 + 2^(x+1))⁻¹, then α + β equals",
    options: [
      "A) π/6",
      "B) π/4",
      "C) π/3",
      "D) π/2"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q45 ──
  {
    q: "The sum S = sin θ + sin 2θ + ... + sin nθ equals",
    options: [
      "A) sin((n+1)θ/2) · sin(nθ/2) / sin(θ/2)",
      "B) cos((n+1)θ/2) · sin(nθ/2) / sin(θ/2)",
      "C) sin((n+1)θ/2) · cos(nθ/2) / sin(θ/2)",
      "D) cos((n+1)θ/2) · cos(nθ/2) / sin(θ/2)"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q46 ──
  {
    q: "The value of cot70° + 4cos70° is",
    options: [
      "A) 1/√3",
      "B) √3",
      "C) 2√3",
      "D) 1/2"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q47 ──
  {
    q: "The expression 2cos(2π/13) · cos(9π/13) + cos(3π/13) + cos(5π/13) is equal to",
    options: [
      "A) −1",
      "B) 0",
      "C) 1",
      "D) None of these"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q48 ──
  {
    q: "If sin θ = 12/13, (0 < θ < π/2) and cos φ = −3/5, (π < φ < 3π/2), then sin(θ + φ) will be",
    options: [
      "A) −56/61",
      "B) −56/65",
      "C) 1/65",
      "D) −56"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-3"
  },

  // ── Q49 ── DIFFERENTIAL CALCULUS — LIMITS ─────────────────────────────────
  {
    q: "If f(r) = πr², then lim(h→0) [f(r+h) − f(r)] / h =",
    options: [
      "A) πr²",
      "B) 2πr",
      "C) 2π",
      "D) 2πr²"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q50 ──
  {
    q: "lim(x→0) x·log(sin x) =",
    options: [
      "A) −1",
      "B) log_e 1",
      "C) 1",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q51 ── PERIODICITY ────────────────────────────────────────────────────
  {
    q: "The period of f(x) = x − [x], if it is periodic, is",
    options: [
      "A) f(x) is not periodic",
      "B) 1/2",
      "C) 1",
      "D) 2"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q52 ──
  {
    q: "If f(x) is a periodic function with period T, then f(ax + b) where a > 0 is periodic with period",
    options: [
      "A) T/b",
      "B) aT",
      "C) bT",
      "D) T/a"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q53 ── CONTINUITY ─────────────────────────────────────────────────────
  {
    q: "The function f(x) = {x + 2, 1 ≤ x ≤ 2 ; 4, x = 2 ; 3x − 2, x > 2} is continuous at",
    options: [
      "A) x = 2 only",
      "B) x ≤ 2",
      "C) x ≥ 2",
      "D) None of these"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q54 ──
  {
    q: "If the function f(x) = {5x − 4, 0 < x ≤ 1 ; 4x² + 3bx, 1 < x < 2} is continuous at every point of its domain, then the value of b is",
    options: [
      "A) −1",
      "B) 0",
      "C) 1",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q55 ──
  {
    q: "Let f(x) = {1, ∀x < 0 ; 1 + sin x, 0 ≤ x ≤ π/2}. Then what is the value of f′(x) at x = 0?",
    options: [
      "A) 1",
      "B) −1",
      "C) ∞",
      "D) Does not exist"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q56 ── CIRCLES ────────────────────────────────────────────────────────
  {
    q: "If the lines x + y = 6 and x + 2y = 4 be diameters of the circle whose diameter is 20, then the equation of the circle is",
    options: [
      "A) x² + y² − 16x + 4y − 32 = 0",
      "B) x² + y² + 16x + 4y − 32 = 0",
      "C) x² + y² + 16x + 4y + 32 = 0",
      "D) x² + y² + 16x − 4y + 32 = 0"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q57 ──
  {
    q: "The number of circles touching the lines x = 0, y = a and y = b is",
    options: [
      "A) One",
      "B) Two",
      "C) Four",
      "D) Infinite"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q58 ── PARABOLA ───────────────────────────────────────────────────────
  {
    q: "The length of the latus rectum of the parabola x² − 4x − 8y + 12 = 0 is",
    options: [
      "A) 4",
      "B) 6",
      "C) 8",
      "D) 10"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q59 ──
  {
    q: "The focus of the parabola y = 2x² + x is",
    options: [
      "A) (0, 0)",
      "B) (1/2, 1/4)",
      "C) (−1/4, 0)",
      "D) (−1/4, 1/8)"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q60 ── ELLIPSE ────────────────────────────────────────────────────────
  {
    q: "The centre of the ellipse (x + y − 2)²/9 + (x − y)²/16 = 1 is",
    options: [
      "A) (0, 0)",
      "B) (1, 1)",
      "C) (1, 0)",
      "D) (0, 1)"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q61 ──
  {
    q: "The equation of an ellipse whose focus is (−1, 1), directrix is x − y + 3 = 0 and eccentricity is 1/2, is given by",
    options: [
      "A) 7x² + 2xy + 7y² + 10x − 10y + 7 = 0",
      "B) 7x² − 2xy + 7y² − 10x + 10y + 7 = 0",
      "C) 7x² − 2xy + 7y² − 10x − 10y − 7 = 0",
      "D) 7x² − 2xy + 7y² + 10x + 10y − 7 = 0"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q62 ── HYPERBOLA ──────────────────────────────────────────────────────
  {
    q: "The point of contact of the line y = x − 1 with 3x² − 4y² = 12 is",
    options: [
      "A) (4, 3)",
      "B) (3, 4)",
      "C) (4, −3)",
      "D) None of these"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q63 ──
  {
    q: "If the straight line x cos α + y sin α = p is a tangent to the hyperbola x²/a² − y²/b² = 1, then",
    options: [
      "A) a² cos²α + b² sin²α = p²",
      "B) a² cos²α − b² sin²α = p²",
      "C) a² sin²α + b² cos²α = p²",
      "D) a² sin²α − b² cos²α = p²"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q64 ── MATHEMATICAL INDUCTION ────────────────────────────────────────
  {
    q: "Let P(n) be a statement and let P(n) ⟹ P(n+1) for all natural numbers n, then P(n) is true",
    options: [
      "A) For all n",
      "B) For all n > 1",
      "C) For all n > m, m being a fixed positive integer",
      "D) Nothing can be said"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q65 ── BINOMIAL THEOREM ───────────────────────────────────────────────
  {
    q: "(1 + x)ⁿ − nx − 1 is divisible by (where n ∈ N)",
    options: [
      "A) 2x",
      "B) x²",
      "C) 2x³",
      "D) All of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q66 ── DIFFERENTIATION ────────────────────────────────────────────────
  {
    q: "d/dx √(sec²x + cosec²x) =",
    options: [
      "A) 4 cosec 2x · cot 2x",
      "B) −4 cosec 2x · cot 2x",
      "C) −4 cosec x · cot 2x",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q67 ──
  {
    q: "d/dx [(sec x + tan x)/(sec x − tan x)] =",
    options: [
      "A) 2cos x/(1 − sin x)²",
      "B) cos x/(1 − sin x)²",
      "C) 2cos x/(1 − sin x)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q68 ──
  {
    q: "d/dx [x³ tan²(x/2)] =",
    options: [
      "A) x³ tan(x/2) · sec²(x/2) + 3x tan²(x/2)",
      "B) x³ tan(x/2) · sec²(x/2) + 3x² tan²(x/2)",
      "C) x³ tan²(x/2) · sec²(x/2) + 3x² tan²(x/2)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q69 ──
  {
    q: "If y = x^(sin x), then dy/dx =",
    options: [
      "A) (x cos x · log x + sin x)/x · x^(sin x)",
      "B) y[x cos x · log x + cos x] / x",
      "C) y[x sin x · log x + cos x]",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q70 ──
  {
    q: "d/dx {(sin x)^x} =",
    options: [
      "A) (sin x)^x [x cos x/sin x + log sin x]",
      "B) (sin x)^x [x cos x/sin x + log sin x] · (sin x)^x",
      "C) (sin x)^x [x sin x/sin x + log sin x] · (sin x)^x",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q71 ──
  {
    q: "If u = x² + y² and x = s + 3t, y = 2s − t, then d²u/ds² =",
    options: [
      "A) 12",
      "B) 32",
      "C) 36",
      "D) 10"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q72 ──
  {
    q: "dⁿ/dxⁿ (log x) =",
    options: [
      "A) (n−1)!/xⁿ",
      "B) n!/xⁿ",
      "C) (n−2)!/xⁿ",
      "D) (−1)^(n−1) · (n−1)!/xⁿ"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q73 ── MEAN VALUE THEOREMS ────────────────────────────────────────────
  {
    q: "In [0, 1] Lagrange's mean value theorem is NOT applicable to",
    options: [
      "A) f(x) = {(1/2 − x), x < 1/2 ; (1/2 − x)², x ≥ 1/2}",
      "B) f(x) = {sin x / x, x ≠ 0 ; 1, x = 0}",
      "C) f(x) = x|x|",
      "D) f(x) = |x|"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q74 ──
  {
    q: "If f(x) = x³ − 6ax² + 5x satisfies the conditions of Lagrange's mean value theorem for [1, 2] and the tangent to y = f(x) at x = 7/4 is parallel to the chord joining x = 1 and x = 2, then the value of a is",
    options: [
      "A) 35/16",
      "B) 35/48",
      "C) 7/16",
      "D) 5/16"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q75 ──
  {
    q: "Let f(x) = {x^α · ln x, x > 0 ; 0, x = 0}. Rolle's theorem is applicable to f for x ∈ [0, 1] if α =",
    options: [
      "A) −2",
      "B) −1",
      "C) 0",
      "D) 1/2"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-3"
  },

  // ── Q76 ── COMPLEX NUMBERS ────────────────────────────────────────────────
  {
    q: "If a = cosα + i sinα, b = cosβ + i sinβ, c = cosγ + i sinγ and b/c + c/a + a/b = 1, then cos(β−γ) + cos(γ−α) + cos(α−β) is equal to",
    options: [
      "A) 3/2",
      "B) −3/2",
      "C) 0",
      "D) 1"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q77 ──
  {
    q: "If (1+i)(1+2i)(1+3i)···(1+ni) = a + ib, then 2·5·10···(1+n²) is equal to",
    options: [
      "A) a² − b²",
      "B) a² + b²",
      "C) √(a² + b²)",
      "D) √(a² − b²)"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q78 ──
  {
    q: "If z is a complex number, then the minimum value of |z| + |z − 1| is",
    options: [
      "A) 1",
      "B) 0",
      "C) 1/2",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q79 ──
  {
    q: "For any two complex numbers z₁ and z₂ and any real numbers a and b; |az₁ − bz₂|² + |bz₁ + az₂|² =",
    options: [
      "A) (a + b)(|z₁| + |z₂|)",
      "B) (a² + b²)(|z₁|² + |z₂|²)",
      "C) (a² + b²)(|z₁|² − |z₂|²)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q80 ── COMBINATORICS ──────────────────────────────────────────────────
  {
    q: "If Sₙ = Σ(r=0 to n) 1/ⁿCᵣ and tₙ = Σ(r=0 to n) r/ⁿCᵣ, then tₙ/Sₙ is equal to",
    options: [
      "A) (2n−1)/2",
      "B) (1/2)n − 1",
      "C) n − 1",
      "D) n/2"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q81 ──
  {
    q: "When 2³⁰¹ is divided by 5, the least positive remainder is",
    options: [
      "A) 4",
      "B) 8",
      "C) 2",
      "D) 6"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q82 ──
  {
    q: "Out of 5 apples, 10 mangoes and 15 oranges, any 15 fruits are distributed among two persons. The total number of ways of distribution is",
    options: [
      "A) 66",
      "B) 36",
      "C) 60",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q83 ──
  {
    q: "The value of ⁵⁰C₄ + Σ(r=1 to 6) ⁵⁶⁻ʳC₃ is",
    options: [
      "A) ⁵⁶C₃",
      "B) ⁵⁶C₄",
      "C) ⁵⁵C₄",
      "D) ⁵⁵C₃"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-3"
  },

  // ── Q84 ── PAIR OF STRAIGHT LINES ────────────────────────────────────────
  {
    q: "The figure formed by the lines x² + 4xy + y² = 0 and x − y = 4 is",
    options: [
      "A) A right-angled triangle",
      "B) An isosceles triangle",
      "C) An equilateral triangle",
      "D) None of these"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q85 ──
  {
    q: "The equation x² − 3xy + λy² + 3x − 5y + 2 = 0 when λ is a real number, represents a pair of straight lines. If θ is the angle between the lines, then cosec²θ =",
    options: [
      "A) 3",
      "B) 9",
      "C) 10",
      "D) 100"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q86 ── STRAIGHT LINES & LOCUS ─────────────────────────────────────────
  {
    q: "The centroid of a triangle is (2, 7) and two of its vertices are (4, 8) and (−2, 6). The third vertex is",
    options: [
      "A) (0, 0)",
      "B) (4, 7)",
      "C) (7, 4)",
      "D) (7, 7)"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q87 ──
  {
    q: "The points (1, 1), (0, sec²θ), (cosec²θ, 0) are collinear for",
    options: [
      "A) θ = nπ/2",
      "B) θ ≠ nπ/2",
      "C) θ = nπ",
      "D) None of these"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q88 ──
  {
    q: "The ends of a rod of length l move on two mutually perpendicular lines. The locus of the point on the rod which divides it in the ratio 1 : 2 is",
    options: [
      "A) 36x² + 9y² = 4l²",
      "B) 36x² + 9y² = l²",
      "C) 9x² + 36y² = 4l²",
      "D) None of these"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q89 ──
  {
    q: "Two fixed points are A(a, 0) and B(−a, 0). If ∠A − ∠B = θ, then the locus of point C of triangle ABC will be",
    options: [
      "A) x² + y² + 2xy tan θ = a²",
      "B) x² − y² + 2xy tan θ = a²",
      "C) x² + y² + 2xy cot θ = a²",
      "D) x² − y² + 2xy cot θ = a²"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q90 ──
  {
    q: "Let A(2, −3) and B(−2, 1) be vertices of a triangle ABC. If the centroid of this triangle moves on the line 2x + 3y = 1, then the locus of the vertex C is the line",
    options: [
      "A) 3x − 2y = 3",
      "B) 2x − 3y = 7",
      "C) 3x + 2y = 5",
      "D) 2x + 3y = 9"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q91 ──
  {
    q: "The number of integral values of m, for which the x-coordinate of the point of intersection of the lines 3x + 4y = 9 and y = mx + 1 is also an integer, is",
    options: [
      "A) 2",
      "B) 0",
      "C) 4",
      "D) 1"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-3"
  },

  // ── Q92 ── INTEGRAL CALCULUS ──────────────────────────────────────────────
  {
    q: "∫ (1 + cos²x)/sin²x dx =",
    options: [
      "A) −cot x − 2x + c",
      "B) −2 cot x − 2x + c",
      "C) −2 cot x − x + c",
      "D) −2 cot x + x + c"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-3"
  },

  // ── Q93 ──
  {
    q: "∫ sin⁻¹(cos x) dx =",
    options: [
      "A) πx/2",
      "B) πx²/2",
      "C) (πx − x²)/2",
      "D) (πx + x²)/2"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-3"
  },

  // ── Q94 ──
  {
    q: "The value of ∫₀^π |sin³θ| dθ is",
    options: [
      "A) 0",
      "B) 3/8",
      "C) 4/3",
      "D) π"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-3"
  },

  // ── Q95 ──
  {
    q: "∫₀¹ sin[2 tan⁻¹√((1+x)/(1−x))] dx =",
    options: [
      "A) π/6",
      "B) π/4",
      "C) π/2",
      "D) π"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-3"
  },

  // ── Q96 ──
  {
    q: "Area bounded by the curve y = log x, x-axis and the ordinates x = 1, x = 2 is",
    options: [
      "A) log 4 sq. unit",
      "B) (log 4 + 1) sq. unit",
      "C) (log 4 − 1) sq. unit",
      "D) None of these"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-3"
  },

  // ── Q97 ── DIFFERENTIAL EQUATIONS ────────────────────────────────────────
  {
    q: "The solution of the differential equation (1 + x²) dy/dx = x is",
    options: [
      "A) y = tan⁻¹x + c",
      "B) y = −tan⁻¹x + c",
      "C) y = (1/2) log_e(1 + x²) + c",
      "D) y = −(1/2) log_e(1 + x²) + c"
    ],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-3"
  },

  // ── Q98 ──
  {
    q: "The solution of the differential equation dy/dx = eˣ + cos x + x + tan x is",
    options: [
      "A) y = eˣ + sin x + x²/2 + log cos x + c",
      "B) y = eˣ + sin x + x²/2 + log sec x + c",
      "C) y = eˣ − sin x + x²/2 + log cos x + c",
      "D) y = eˣ − sin x + x²/2 + log sec x + c"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-3"
  },

  // ── Q99 ──
  {
    q: "The solution of the differential equation dy/dx + sin²y = 0 is",
    options: [
      "A) y + 2cos y = c",
      "B) y − 2sin y = c",
      "C) x = cot y + c",
      "D) y = cot x + c"
    ],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-3"
  },

  // ── Q100 ──
  {
    q: "The solution of the differential equation (sin x + cos x)dy + (cos x − sin x)dx = 0 is",
    options: [
      "A) eˣ(sin x + cos x) + c = 0",
      "B) eʸ(sin x + cos x) = c",
      "C) eʸ(cos x − sin x) = c",
      "D) eˣ(sin x − cos x) = c"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-3"
  },

  // ── Q101 ──
  {
    q: "The order and degree of the differential equation y = x(dy/dx) + √(a²(dy/dx)² + b²) are",
    options: [
      "A) 1, 2",
      "B) 2, 1",
      "C) 1, 1",
      "D) 2, 2"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-3"
  },

  // ── Q102 ──
  {
    q: "The order of the differential equation of a family of curves represented by an equation containing four arbitrary constants will be",
    options: [
      "A) 2",
      "B) 4",
      "C) 6",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-3"
  },

  // ── Q103 ── PROBABILITY ───────────────────────────────────────────────────
  {
    q: "If P(A) = 0.65, P(B) = 0.15, then P(Ā) + P(B̄) =",
    options: [
      "A) 1.5",
      "B) 1.2",
      "C) 0.8",
      "D) None of these"
    ],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-3"
  },

  // ── Q104 ──
  {
    q: "For any two independent events E₁ and E₂, P{(E₁ ∪ E₂) ∩ (Ē₁ ∩ Ē₂)} is",
    options: [
      "A) < 1/4",
      "B) > 1/4",
      "C) ≥ 1/2",
      "D) None of these"
    ],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-3"
  },

  // ── Q105 ──
  {
    q: "For independent events A₁, A₂, ..., Aₙ, P(Aᵢ) = 1/(i+1) for i = 1, 2, ..., n. Then the probability that none of the events will occur is",
    options: [
      "A) n/(n+1)",
      "B) (n−1)/(n+1)",
      "C) 1/(n+1)",
      "D) None of these"
    ],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-3"
  },

  // ── Q106 ──
  {
    q: "8 coins are tossed simultaneously. The probability of getting at least 6 heads is",
    options: [
      "A) 57/64",
      "B) 229/256",
      "C) 7/64",
      "D) 37/256"
    ],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-3"
  },

  // ── Q107 ──
  {
    q: "In a box containing 100 eggs, 10 eggs are rotten. The probability that out of a sample of 5 eggs none is rotten if the sampling is with replacement is",
    options: [
      "A) (1/10)⁵",
      "B) (1/5)⁵",
      "C) (9/5)⁵",
      "D) (9/10)⁵"
    ],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-3"
  },

  // ── Q108 ──
  {
    q: "If the probability that a student is not a swimmer is 1/5, then the probability that out of 5 students exactly one is a swimmer is",
    options: [
      "A) ⁵C₁ · (4/5)⁴ · (1/5)",
      "B) ⁵C₁ · (4/5) · (1/5)⁴",
      "C) (4/5) · (1/5)⁴",
      "D) None of these"
    ],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-3"
  },

  // ── Q109 ── 3D GEOMETRY & VECTORS ────────────────────────────────────────
  {
    q: "The angle between two diagonals of a cube will be",
    options: [
      "A) sin⁻¹(1/3)",
      "B) cos⁻¹(1/3)",
      "C) Variable",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q110 ──
  {
    q: "The equations of the line passing through the point (1, 2, −4) and perpendicular to the two lines (x−8)/3 = (y+19)/(−16) = (z−10)/7 and (x−15)/3 = (y−29)/8 = (z−5)/(−5) will be",
    options: [
      "A) (x−1)/2 = (y−2)/3 = (z+4)/6",
      "B) (x−1)/(−2) = (y−2)/3 = (z+4)/8",
      "C) (x−1)/3 = (y−2)/2 = (z+4)/8",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q111 ──
  {
    q: "If three mutually perpendicular lines have direction cosines (l₁, m₁, n₁), (l₂, m₂, n₂) and (l₃, m₃, n₃), then the line having direction cosines l₁+l₂+l₃, m₁+m₂+m₃ and n₁+n₂+n₃ makes an angle of __ with each other",
    options: [
      "A) 0°",
      "B) 30°",
      "C) 60°",
      "D) 90°"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q112 ──
  {
    q: "The straight lines whose direction cosines are given by al + bm + cn = 0 and fmn + gnl + hlm = 0 are perpendicular if",
    options: [
      "A) f/a + g/b + h/c = 0",
      "B) √(f/a) + √(g/b) + √(h/c) = 0",
      "C) √(af) = √(bg) = √(ch)",
      "D) √(a/f) = √(b/g) = √(c/h)"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q113 ──
  {
    q: "If the straight lines x = 1 + s, y = −3 − λs, z = 1 + λs and x = t/2, y = 1 + t, z = 2 − t, with parameters s and t respectively, are co-planar, then λ equals",
    options: [
      "A) 0",
      "B) −1",
      "C) −1/2",
      "D) −2"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q114 ──
  {
    q: "The co-ordinates of the foot of perpendicular drawn from point P(1, 0, 3) to the join of points A(4, 7, 1) and B(3, 5, 3) is",
    options: [
      "A) (5, 7, 1)",
      "B) (5/3, 7/3, 17/3)",
      "C) (2/3, 5/3, 7/3)",
      "D) (5/3, 2/3, 7/3)"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q115 ──
  {
    q: "Let a = 2i − j + k, b = i + 2j − k and c = i + j − 2k. A vector in the plane of b and c whose projection on a is of magnitude √(2/3) is",
    options: [
      "A) 2i + 3j − 3k",
      "B) 2i + 3j + 3k",
      "C) −2i − j + 5k",
      "D) 2i + j + 5k"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q116 ──
  {
    q: "A vector a has components 2p and 1 with respect to a rectangular Cartesian system. The system is rotated through a certain angle about the origin in the anticlockwise sense. If a has components p+1 and 1 with respect to the new system, then",
    options: [
      "A) p = 0",
      "B) p = 1 or p = −1/3",
      "C) p = −1 or p = 1/3",
      "D) p = 1 or p = −1"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q117 ──
  {
    q: "If u = 2i + 2j − k and v = 6i − 3j + 2k, then a unit vector perpendicular to both u and v is",
    options: [
      "A) i − 10j − 18k",
      "B) (1/√17)(i/5 − 2j − 18k/5)",
      "C) (1/√473)(7i − 10j − 18k)",
      "D) None of these"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q118 ──
  {
    q: "If a = 2i + k, b = i + j + k and c = 4i − 3j + 7k. If d × b = c × b and d · a = 0, then d will be",
    options: [
      "A) i + 8j + 2k",
      "B) i − 8j + 2k",
      "C) −i + 8j − k",
      "D) −i − 8j + 2k"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q119 ──
  {
    q: "If a × r = b + λa and a · r = 3, where a = 2i + j − k and b = −i − 2j + k, then r and λ are equal to",
    options: [
      "A) r = (7/6)i + (2/3)j, λ = 6/5",
      "B) r = (7/6)i + (2/3)j, λ = 5/6",
      "C) r = (6/7)i + (2/3)j, λ = 6/5",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

  // ── Q120 ──
  {
    q: "Let the vectors a, b, c and d be such that (a × b) × (c × d) = 0. Let P₁ and P₂ be planes determined by pair of vectors a, b and c, d respectively. Then the angle between P₁ and P₂ is",
    options: [
      "A) 0°",
      "B) π/4",
      "C) π/3",
      "D) π/2"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-3"
  },

];

const QUESTION_BANK_3 = [

  // ── Q1 ── SETS ────────────────────────────────────────────────────────────
  {
    q: "The set of intelligent students in a class is",
    options: [
      "A) A null set",
      "B) A singleton set",
      "C) A finite set",
      "D) Not a well defined collection"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q2 ──
  {
    q: "Which of the following is the empty set?",
    options: [
      "A) {x : x is a real number and x² − 1 = 0}",
      "B) {x : x is a real number and x² + 1 = 0}",
      "C) {x : x is a real number and x² − 9 = 0}",
      "D) {x : x is a real number and x² = x + 2}"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q3 ──
  {
    q: "The set A = {x : x ∈ R, x² = 16 and 2x = 6} equals",
    options: [
      "A) φ",
      "B) {14, 3, 4}",
      "C) {3}",
      "D) {4}"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q4 ──
  {
    q: "If a set A has n elements, then the total number of subsets of A is",
    options: [
      "A) n",
      "B) n²",
      "C) 2ⁿ",
      "D) 2n"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q5 ──
  {
    q: "The number of proper subsets of the set {1, 2, 3} is",
    options: [
      "A) 8",
      "B) 7",
      "C) 6",
      "D) 5"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q6 ── RELATIONS ───────────────────────────────────────────────────────
  {
    q: "The relation R = {(1,1),(2,2),(3,3),(1,2),(2,3),(1,3)} on set A = {1,2,3} is",
    options: [
      "A) Reflexive but not symmetric",
      "B) Reflexive but not transitive",
      "C) Symmetric and Transitive",
      "D) Neither symmetric nor transitive"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q7 ── VENN DIAGRAMS ───────────────────────────────────────────────────
  {
    q: "The shaded region in the given Venn diagram (A with shading outside B∪C) is",
    options: [
      "A) A ∩ (B ∪ C)",
      "B) A ∪ (B ∩ C)",
      "C) A ∩ (B − C)",
      "D) A − (B ∪ C)"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q8 ──
  {
    q: "Let P = {(x,y) | x² + y² = 1, x, y ∈ R}. Then P is",
    options: [
      "A) Reflexive",
      "B) Symmetric",
      "C) Transitive",
      "D) Anti-symmetric"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q9 ──
  {
    q: "Let R be an equivalence relation on a finite set A having n elements. Then the number of ordered pairs in R is",
    options: [
      "A) Less than n",
      "B) Greater than or equal to n",
      "C) Less than or equal to n",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q10 ──
  {
    q: "For real numbers x and y, we write xRy ⟺ x − y + √2 is an irrational number. Then the relation R is",
    options: [
      "A) Reflexive",
      "B) Symmetric",
      "C) Transitive",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q11 ── ALGEBRA ────────────────────────────────────────────────────────
  {
    q: "If x² + y² = 25, xy = 12, then x =",
    options: [
      "A) {3, 4}",
      "B) {3, −3}",
      "C) {3, 4, −3, −4}",
      "D) {−3, −3}"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q12 ──
  {
    q: "The solution set of the equation x^(log₁₀(1−x)²) = 9 is",
    options: [
      "A) {−2, 4}",
      "B) {4}",
      "C) {0, −2, 4}",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q13 ──
  {
    q: "Let one root of ax² + bx + c = 0, where a, b, c are integers, be 3 + √5, then the other root is",
    options: [
      "A) 3 − √5",
      "B) 3",
      "C) √5",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q14 ──
  {
    q: "The number of real solutions of the equation |x|² − 3|x| + 2 = 0 are",
    options: [
      "A) 1",
      "B) 2",
      "C) 3",
      "D) 4"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q15 ──
  {
    q: "The number of real roots of the equation e^(sin x) − e^(−sin x) − 4 = 0 are",
    options: [
      "A) 1",
      "B) 2",
      "C) Infinite",
      "D) None"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q16 ──
  {
    q: "If the sum of the roots of the equation ax² + bx + c = 0 be equal to the sum of their squares, then",
    options: [
      "A) a(a + b) = 2bc",
      "B) c(a + c) = 2ab",
      "C) b(a + b) = 2ac",
      "D) b(a + b) = ac"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q17 ──
  {
    q: "If the roots of the equation α/(x−α) + β/(x−β) = 1 are equal in magnitude but opposite in sign, then α + β =",
    options: [
      "A) 0",
      "B) 1",
      "C) 2",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q18 ──
  {
    q: "If α, β be the roots of the equation x² − 2x + 3 = 0, then the equation whose roots are 1/α² and 1/β² is",
    options: [
      "A) x² + 2x + 1 = 0",
      "B) 9x² + 2x + 1 = 0",
      "C) 9x² − 2x + 1 = 0",
      "D) 9x² + 2x − 1 = 0"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q19 ──
  {
    q: "If α, β are the roots of x² + px + 1 = 0 and γ, δ are the roots of x² + qx + 1 = 0, then q² − p² =",
    options: [
      "A) (α − γ)(β − γ)(α + δ)(β + δ)",
      "B) (α + γ)(β + γ)(α − δ)(β + δ)",
      "C) (α + γ)(β + γ)(α + δ)(β + δ)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q20 ──
  {
    q: "If α, β be the roots of x² − px + q = 0 and α′, β′ be the roots of x² − p′x + q′ = 0, then the value of (α − α′)² + (β − α′)² + (α − β′)² + (β − β′)² is",
    options: [
      "A) 2{p² − 2q + p′² − 2q′ − pp′}",
      "B) 2{p² − 2q + p′² − 2q′ − qq′}",
      "C) 2{p² − 2q − p′² − 2q′ − pp′}",
      "D) 2{p² − 2q − p′² − 2q′ − qq′}"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q21 ──
  {
    q: "If two roots of the equation x³ − 3x + 2 = 0 are same, then the roots will be",
    options: [
      "A) 2, 2, 3",
      "B) 1, 1, −2",
      "C) −2, 3, 3",
      "D) −2, −2, 1"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q22 ──
  {
    q: "If a, b, c are real and x³ − 3b²x + 2c³ is divisible by x − a and x − b, then",
    options: [
      "A) a = −b = −c",
      "B) a = 2b = 2c",
      "C) a = b = c, a = −2b = −2c",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q23 ── COMPLEX NUMBERS ────────────────────────────────────────────────
  {
    q: "If z = x + iy, z^(1/3) = a − ib, and x/a − y/b = k(a² − b²), then the value of k equals",
    options: [
      "A) 2",
      "B) 4",
      "C) 6",
      "D) 1"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q24 ──
  {
    q: "If (c + i)/(c − i) = a + ib, where a, b, c are real, then a² + b² =",
    options: [
      "A) 1",
      "B) −1",
      "C) c²",
      "D) −c²"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q25 ──
  {
    q: "If the conjugate of (x + iy)(1 − 2i) be 1 + i, then",
    options: [
      "A) x = 1/5",
      "B) y = 3/5",
      "C) x + iy = (1 − i)/(1 − 2i)",
      "D) x − iy = (1 − i)/(1 + 2i)"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q26 ── BINOMIAL THEOREM ───────────────────────────────────────────────
  {
    q: "The coefficient of xⁿ in the expansion of (1 + x + x² + ...)^(−n) is",
    options: [
      "A) 1",
      "B) (−1)ⁿ",
      "C) n",
      "D) n + 1"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q27 ──
  {
    q: "For all positive integral values of n, 3^(2n) − 2n + 1 is divisible by",
    options: [
      "A) 2",
      "B) 4",
      "C) 8",
      "D) 12"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q28 ── PERMUTATIONS & COMBINATIONS ────────────────────────────────────
  {
    q: "The number of ways to sit 3 men and 2 women in a bus such that the total number of seated men and women on each side is 3",
    options: [
      "A) 5!",
      "B) ⁶C₅ × 5!",
      "C) 6! × ⁶P₅",
      "D) 5! × ⁶C₅"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q29 ── SEQUENCES & SERIES ─────────────────────────────────────────────
  {
    q: "If aₘ denotes the mth term of an AP, then aₘ =",
    options: [
      "A) 2/(aₘ₊ₖ + aₘ₋ₖ)",
      "B) (aₘ₊ₖ + aₘ₋ₖ)/2",
      "C) (aₘ₊ₖ − aₘ₋ₖ)/2",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q30 ──
  {
    q: "Let Tᵣ be the rth term of an AP for r = 1, 2, 3, ... If for some positive integers m, n we have Tₘ = 1/n and Tₙ = 1/m, then Tₘₙ equals",
    options: [
      "A) 1/mn",
      "B) 1/m + 1/n",
      "C) 1",
      "D) 0"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-1"
  },

  // ── Q31 ── ANALYTICAL GEOMETRY ────────────────────────────────────────────
  {
    q: "The equation of the lines represented by the equation x² − 5xy + 6y² = 0 are",
    options: [
      "A) y + 2x = 0, y − 3x = 0",
      "B) y − 2x = 0, y − 3x = 0",
      "C) y + 2x = 0, y + 3x = 0",
      "D) None of these"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q32 ──
  {
    q: "If the vertices of a triangle are A(1, 4), B(3, 0) and C(2, 1), then the length of the median passing through C is",
    options: [
      "A) 1",
      "B) 2",
      "C) √2",
      "D) √3"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q33 ──
  {
    q: "Three vertices of a parallelogram taken in order are (−1, −6), (2, −5) and (7, 2). The fourth vertex is",
    options: [
      "A) (1, 4)",
      "B) (4, 1)",
      "C) (1, 1)",
      "D) (4, 4)"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q34 ──
  {
    q: "P and Q are points on the line joining A(−2, 5) and B(3, 1) such that AP = PQ = QB. Then the midpoint of PQ is",
    options: [
      "A) (1/2, 3)",
      "B) (−1/2, 4)",
      "C) (2, 3)",
      "D) (1, 4)"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q35 ──
  {
    q: "The points of trisection of the line segment joining the points (3, −2) and (−3, −4) are",
    options: [
      "A) (3/2, −5/2), (−3/2, −13/4)",
      "B) (−3/2, 5/2), (3/2, 13/4)",
      "C) (1, −8/3), (−1, −10/3)",
      "D) None of these"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q36 ──
  {
    q: "The equation of a line through the intersection of lines x = 0 and y = 0 and through the point (2, 2), is",
    options: [
      "A) y = x − 1",
      "B) y = −x",
      "C) y = x",
      "D) y = −x + 2"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q37 ──
  {
    q: "Equation of a line through the origin and perpendicular to the line joining (a, 0) and (−a, 0), is",
    options: [
      "A) y = 0",
      "B) x = 0",
      "C) x = −a",
      "D) y = −a"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q38 ── CIRCLES ────────────────────────────────────────────────────────
  {
    q: "The equation of circle passing through (4, 5) and having the centre at (2, 2), is",
    options: [
      "A) x² + y² + 4x + 4y − 5 = 0",
      "B) x² + y² − 4x − 4y − 5 = 0",
      "C) x² + y² − 4x = 13",
      "D) x² + y² − 4x − 4y + 5 = 0"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q39 ──
  {
    q: "A circle touches x-axis and cuts off a chord of length 2l from y-axis. The locus of the centre of the circle is",
    options: [
      "A) A straight line",
      "B) A circle",
      "C) An ellipse",
      "D) A hyperbola"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q40 ── PARABOLA ───────────────────────────────────────────────────────
  {
    q: "The equation of parabola whose vertex and focus are (0, 4) and (0, 2) respectively, is",
    options: [
      "A) y² − 8x = 32",
      "B) y² + 8x = 32",
      "C) x² + 8y = 32",
      "D) x² − 8y = 32"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q41 ── ELLIPSE ────────────────────────────────────────────────────────
  {
    q: "P is any point on the ellipse 9x² + 36y² = 324, whose foci are S and S′. Then SP + S′P equals",
    options: [
      "A) 3",
      "B) 12",
      "C) 36",
      "D) 324"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q42 ──
  {
    q: "The equation x² − 16xy − 11y² − 12x + 6y + 21 = 0 represents",
    options: [
      "A) Parabola",
      "B) Ellipse",
      "C) Hyperbola",
      "D) Two straight lines"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-1"
  },

  // ── Q43 ── TRIGONOMETRY ───────────────────────────────────────────────────
  {
    q: "If 2y cos θ = x sin θ and 2x sec θ − y cosec θ = 3, then x² + 4y² =",
    options: [
      "A) 4",
      "B) −4",
      "C) ±4",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-1"
  },

  // ── Q44 ──
  {
    q: "If tan A + cot A = 4, then tan⁴A + cot⁴A is equal to",
    options: [
      "A) 110",
      "B) 191",
      "C) 80",
      "D) 194"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-1"
  },

  // ── Q45 ──
  {
    q: "If x = sec φ − tan φ, y = cosec φ + cot φ, then",
    options: [
      "A) x = (y + 1)/(y − 1)",
      "B) x = (y − 1)/(y + 1)",
      "C) y = (1 − x)/(1 + x)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-1"
  },

  // ── Q46 ──
  {
    q: "The value of a cos θ + b sin θ lies between",
    options: [
      "A) a − b and a + b",
      "B) a and b",
      "C) −(a² + b²) and (a² + b²)",
      "D) −√(a² + b²) and √(a² + b²)"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-1"
  },

  // ── Q47 ──
  {
    q: "The maximum value of 3cos θ − 4sin θ is",
    options: [
      "A) 3",
      "B) 4",
      "C) 5",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-1"
  },

  // ── Q48 ──
  {
    q: "Minimum value of 5sin²θ + 4cos²θ is",
    options: [
      "A) 1",
      "B) 2",
      "C) 3",
      "D) 4"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-1"
  },

  // ── Q49 ──
  {
    q: "The maximum value of cos²(π/3 − x) − cos²(π/3 + x) is",
    options: [
      "A) −√3/2",
      "B) 1/2",
      "C) √3/2",
      "D) 3/2"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-1"
  },

  // ── Q50 ──
  {
    q: "tan²θ + cot²θ is",
    options: [
      "A) ≥ 2",
      "B) ≤ 2",
      "C) ≥ −2",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-1"
  },

  // ── Q51 ── TRIGONOMETRIC EQUATIONS ────────────────────────────────────────
  {
    q: "If 4sin⁴x + cos⁴x = 1, then x =",
    options: [
      "A) nπ",
      "B) nπ ± sin⁻¹(2/5)",
      "C) nπ + π/6",
      "D) None of these"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-1"
  },

  // ── Q52 ──
  {
    q: "If cos3x + sin(2x − 7π/6) = −2, then x = (where k ∈ Z)",
    options: [
      "A) π/3(6k + 1)",
      "B) π/3(6k − 1)",
      "C) π/3(2k + 1)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-1"
  },

  // ── Q53 ──
  {
    q: "A ladder 5 metres long leans against a vertical wall. The bottom of the ladder is 3 metres from the wall. If the bottom of the ladder is pulled 1 metre farther from the wall, how much does the top of the ladder slide down the wall?",
    options: [
      "A) 1 m",
      "B) 7 m",
      "C) 2 m",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-1"
  },

  // ── Q54 ── FUNCTIONS ──────────────────────────────────────────────────────
  {
    q: "Domain and range of f(x) = |x − 3|/(x − 3) are respectively",
    options: [
      "A) R, [−1, 1]",
      "B) R − {3}, {1, −1}",
      "C) R⁺, R",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q55 ──
  {
    q: "If in greatest integer function, the domain is a set of real numbers, then range will be set of",
    options: [
      "A) Real numbers",
      "B) Rational numbers",
      "C) Imaginary numbers",
      "D) Integers"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q56 ── LIMITS ─────────────────────────────────────────────────────────
  {
    q: "If f(a) = 2, f′(a) = 1, g(a) = −1, g′(a) = 2, then lim(x→a) [g(x)f(a) − g(a)f(x)] / (x − a) =",
    options: [
      "A) 3",
      "B) 5",
      "C) 0",
      "D) −3"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q57 ──
  {
    q: "lim(x→α) (sin x − sin α)/(x − α) =",
    options: [
      "A) 0",
      "B) 1",
      "C) sin α",
      "D) cos α"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q58 ── CONTINUITY & DIFFERENTIABILITY ─────────────────────────────────
  {
    q: "The function f(x) = sin|x| is",
    options: [
      "A) Continuous for all x",
      "B) Continuous only at certain points",
      "C) Differentiable at all points",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q59 ──
  {
    q: "If f(x) = {ax² + b, x ≤ 0 ; x², x > 0} possesses derivative at x = 0, then",
    options: [
      "A) a = 0, b = 0",
      "B) a > 0, b = 0",
      "C) a ∈ R, b = 0",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q60 ──
  {
    q: "The set of all those points where the function f(x) = x/(1 + |x|) is differentiable, is",
    options: [
      "A) (−∞, ∞)",
      "B) [0, ∞]",
      "C) (−∞, 0) ∪ (0, ∞)",
      "D) (0, ∞)"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q61 ── DIFFERENTIATION ────────────────────────────────────────────────
  {
    q: "If y = sin(√(sin x + cos x)), then dy/dx =",
    options: [
      "A) (1/2) · (cos√(sin x + cos x)) / √(sin x + cos x)",
      "B) (cos√(sin x + cos x)) / √(sin x + cos x)",
      "C) (1/2) · (cos√(sin x + cos x)) / √(sin x + cos x) · (cos x − sin x)",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q62 ──
  {
    q: "If y = sin((1 + x²)/(1 − x²)), then dy/dx =",
    options: [
      "A) (4x/(1 − x²)) · cos((1 + x²)/(1 − x²))",
      "B) (x/(1 − x²)²) · cos((1 + x²)/(1 − x²))",
      "C) (x/(1 − x²)) · cos((1 + x²)/(1 − x²))",
      "D) (4x/(1 − x²)²) · cos((1 + x²)/(1 − x²))"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q63 ──
  {
    q: "If y = √((1 + tan x)/(1 − tan x)), then dy/dx =",
    options: [
      "A) (1/2)√((1 − tan x)/(1 + tan x)) · sec²(π/4 + x)",
      "B) √((1 − tan x)/(1 + tan x)) · sec²(π/4 + x)",
      "C) (1/2)√((1 − tan x)/(1 + tan x)) · sec(π/4 + x)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q64 ──
  {
    q: "The triangle formed by the tangent to the curve f(x) = x² + bx − b at the point (1, 1) and the coordinate axes lies in the first quadrant. If its area is 2, then the value of b is",
    options: [
      "A) −1",
      "B) 3",
      "C) −3",
      "D) 1"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q65 ──
  {
    q: "The line 2x + √6·y = 2 is a tangent to the curve x² − 2y² = 4. The point of contact is",
    options: [
      "A) (4, −√6)",
      "B) (7, −2√6)",
      "C) (2, 3)",
      "D) (√6, 1)"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q66 ──
  {
    q: "The function (e^(2x) − 1)/(e^(2x) + 1) is",
    options: [
      "A) Increasing",
      "B) Decreasing",
      "C) Even",
      "D) Odd"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q67 ──
  {
    q: "Let f(x) = ∫ eˣ(x − 1)(x − 2) dx. Then f decreases in the interval",
    options: [
      "A) (−∞, −2)",
      "B) (−2, −1)",
      "C) (1, 2)",
      "D) (2, +∞)"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q68 ── MEAN VALUE THEOREMS ────────────────────────────────────────────
  {
    q: "If for f(x) = 2x − x², Lagrange's theorem satisfies in [0, 1], then the value of c ∈ [0, 1] is",
    options: [
      "A) c = 0",
      "B) c = 1/2",
      "C) c = 1/4",
      "D) c = 1"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q69 ──
  {
    q: "If the function f(x) = ax³ + bx² + 11x − 6 satisfies the conditions of Rolle's theorem for the interval [1, 3] and f′(2 + 1/√3) = 0, then the values of a and b are respectively",
    options: [
      "A) 1, −6",
      "B) −2, 1",
      "C) −1, 1/2",
      "D) −1, 6"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q70 ──
  {
    q: "If z = y + f(v), where v = x/y, then v(∂z/∂x) + (∂z/∂y) is",
    options: [
      "A) −1",
      "B) 1",
      "C) 0",
      "D) 2"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-1"
  },

  // ── Q71 ── INTEGRAL CALCULUS ──────────────────────────────────────────────
  {
    q: "The value of ∫ 1/(x − 5)² dx is",
    options: [
      "A) 1/(x − 5) + c",
      "B) −1/(x − 5) + c",
      "C) 2/(x − 5)³ + c",
      "D) −2(x − 5)³ + c"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-1"
  },

  // ── Q72 ──
  {
    q: "If ∫f(x) dx = f(x), then ∫[f(x)]² dx is",
    options: [
      "A) (1/2)[f(x)]²",
      "B) [f(x)]³",
      "C) [f(x)]³/3",
      "D) [f(x)]²"
    ],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-1"
  },

  // ── Q73 ──
  {
    q: "If for non-zero x, af(x) + bf(1/x) = 1/x − 5, where a ≠ b, then ∫₁² f(x) dx =",
    options: [
      "A) (1/(a² + b²))[a·log2 − 5a + 7b/2]",
      "B) (1/(a² − b²))[a·log2 − 5a + 7b/2]",
      "C) (1/(a² − b²))[a·log2 − 5a − 7b/2]",
      "D) (1/(a² + b²))[a·log2 − 5a − 7b/2]"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-1"
  },

  // ── Q74 ──
  {
    q: "If Iₙ = ∫₀^(π/4) tanⁿθ dθ, then I₈ + I₆ equals",
    options: [
      "A) 1/4",
      "B) 1/5",
      "C) 1/6",
      "D) 1/7"
    ],
    correct: 3,
    topic: "Integral Calculus",
    year: "NDA-1"
  },

  // ── Q75 ──
  {
    q: "If the area bounded by y = ax² and x = ay², a > 0, is 1, then a =",
    options: [
      "A) 1",
      "B) 1/√3",
      "C) 1/3",
      "D) None of these"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-1"
  },

  // ── Q76 ── DIFFERENTIAL EQUATIONS ────────────────────────────────────────
  {
    q: "The solution of the differential equation x·dy/dx = y(log y − log x + 1) is",
    options: [
      "A) y = xe^(cx)",
      "B) y + xe^(cx) = 0",
      "C) y + eˣ = 0",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-1"
  },

  // ── Q77 ──
  {
    q: "The solution of the differential equation dy/dx = y/x + φ(y/x)/φ′(y/x) is",
    options: [
      "A) φ(y/x) = kx",
      "B) xφ(y/x) = k",
      "C) φ(y/x) = ky",
      "D) yφ(y/x) = k"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-1"
  },

  // ── Q78 ──
  {
    q: "The general solution of y²dx + (x² − xy + y²)dy = 0 is",
    options: [
      "A) tan⁻¹(x/y) + log y + c = 0",
      "B) 2tan⁻¹(x/y) + log x + c = 0",
      "C) log(y + √(x² + y²)) + log y + c = 0",
      "D) sinh⁻¹(x/y) + log y + c = 0"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-1"
  },

  // ── Q79 ──
  {
    q: "The solution of the equation dy/dx = 1/(x + y + 1) is",
    options: [
      "A) x = ceʸ − y − 2",
      "B) y = x + ceʸ − 2",
      "C) x + ceʸ − y − 2 = 0",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-1"
  },

  // ── Q80 ──
  {
    q: "The solution of the given differential equation dy/dx + 2xy = y is",
    options: [
      "A) y = ce^(x − x²)",
      "B) y = ce^(x² − x)",
      "C) y = ce^x",
      "D) y = ce^(−x²)"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-1"
  },

  // ── Q81 ── PROBABILITY ────────────────────────────────────────────────────
  {
    q: "Let A and B be two events such that P(A ∪ B) = 1/6, P(A ∩ B) = 1/4 and P(Ā) = 1/4, where Ā stands for complement of event A. Then events A and B are",
    options: [
      "A) Independent but not equally likely",
      "B) Mutually exclusive and independent",
      "C) Equally likely and mutually exclusive",
      "D) Equally likely but not independent"
    ],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-1"
  },

  // ── Q82 ──
  {
    q: "Let S be a set containing n elements and we select 2 subsets A and B of S at random. Then the probability that A ∪ B = S and A ∩ B = φ is",
    options: [
      "A) 2ⁿ",
      "B) n²",
      "C) 1/n",
      "D) 1/2ⁿ"
    ],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-1"
  },

  // ── Q83 ──
  {
    q: "Let A and B be two events and P(A) = 0.3, P(B) = 0.4, P(A ∩ B′) = 0.5, then P(A ∪ B) is",
    options: [
      "A) 0.5",
      "B) 0.8",
      "C) 1",
      "D) 0.1"
    ],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-1"
  },

  // ── Q84 ──
  {
    q: "If A and B are events such that P(A ∪ B) = 3/4, P(A ∩ B) = 1/4, P(Ā) = 2/3, then P(Ā ∩ B) is",
    options: [
      "A) 5/12",
      "B) 3/8",
      "C) 5/8",
      "D) 1/4"
    ],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-1"
  },

  // ── Q85 ──
  {
    q: "A random variable X has the probability distribution:\nX:    1     2     3     4     5     6     7     8\nP(X): 0.15  0.23  0.12  0.10  0.20  0.08  0.07  0.05\nFor the events E = {X is prime number} and F = {X < 4}, the probability P(E ∪ F) is",
    options: [
      "A) 0.50",
      "B) 0.77",
      "C) 0.35",
      "D) 0.87"
    ],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-1"
  },

  // ── Q86 ── VECTOR ALGEBRA ─────────────────────────────────────────────────
  {
    q: "[(a + b) × (b + c)] · [(b + c) × (c + a)] · [(c + a) × (a + b)] =",
    options: [
      "A) [a b c]²",
      "B) [a b c]³",
      "C) [a b c]⁴",
      "D) None of these"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q87 ──
  {
    q: "Unit vectors a, b and c are coplanar. A unit vector d is perpendicular to them. If (a × b) × (c × d) = (1/6)i − (1/3)j + (1/3)k and the angle between a and b is 30°, then c is",
    options: [
      "A) (i − 2j + 2k)/3",
      "B) (2i + j − k)/3",
      "C) (−i + 2j − 2k)/3",
      "D) (−i + 2j + k)/3"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q88 ──
  {
    q: "The radius of the circular section of the sphere |r| = 5 by the plane r·(i + j + k) = 3√3 is",
    options: [
      "A) 1",
      "B) 2",
      "C) 3",
      "D) 4"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q89 ──
  {
    q: "If x is parallel to y and z where x = 2i + j + αk, y = αi + k and z = 5i − j, then α is equal to",
    options: [
      "A) ±√5",
      "B) ±√6",
      "C) ±√7",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q90 ──
  {
    q: "The vector c directed along the internal bisector of the angle between the vectors a = 7i − 4j − 4k and b = −2i − j + 2k with |c| = 5√6, is",
    options: [
      "A) (5/3)(i − 7j + 2k)",
      "B) (5/3)(5i + 5j + 2k)",
      "C) (5/3)(i + 7j + 2k)",
      "D) (5/3)(−5i + 5j + 2k)"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q91 ──
  {
    q: "The distance of the point B(i + 2j + 3k) from the line which is passing through A(4i + 2j + 2k) and which is parallel to the vector C = 2i + 3j + 6k is",
    options: [
      "A) 10",
      "B) √10",
      "C) 100",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q92 ──
  {
    q: "Let a, b, c are three non-coplanar vectors such that r₁ = a − b + c, r₂ = b + c − a, r₃ = c + a + b, r = 2a − 3b + 4c. If r = λ₁r₁ + λ₂r₂ + λ₃r₃, then",
    options: [
      "A) λ₁ = 7",
      "B) λ₁ + λ₃ = 3",
      "C) λ₁ + λ₂ + λ₃ = 4",
      "D) λ₃ + λ₂ = 2"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q93 ──
  {
    q: "Let a = 2i + j + k, b = i + 2j − k and a unit vector c be coplanar. If c is perpendicular to a, then c =",
    options: [
      "A) (1/√2)(−j + k)",
      "B) (1/√3)(−i − j − k)",
      "C) (1/√5)(i − 2j)",
      "D) (1/√3)(i − j − k)"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q94 ──
  {
    q: "Let p, q, r be three mutually perpendicular vectors of the same magnitude. If a vector x satisfies the equation p × {(x − q) × p} + q × {(x − r) × q} + r × {(x − p) × r} = 0, then x is given by",
    options: [
      "A) (1/2)(p + q − 2r)",
      "B) (1/2)(p + q + r)",
      "C) (1/3)(p + q + r)",
      "D) (1/3)(2p + q − r)"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q95 ──
  {
    q: "The point of intersection of r × a = b × a and r × b = a × b, where a = i + j and b = 2i − k is",
    options: [
      "A) 3i + j − k",
      "B) 3i − k",
      "C) 3i + 2j + k",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q96 ── 3D GEOMETRY ────────────────────────────────────────────────────
  {
    q: "The direction cosines of a line segment AB are −2/√17, 3/√17, −2/√17. If AB = √17 and the coordinates of A are (3, −6, 10), then the co-ordinates of B are",
    options: [
      "A) (1, −2, 4)",
      "B) (2, 5, 8)",
      "C) (−1, 3, −8)",
      "D) (1, −3, 8)"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q97 ──
  {
    q: "The projection of any line on coordinate axes be respectively 3, 4, 5 then its length is",
    options: [
      "A) 12",
      "B) 50",
      "C) 5√2",
      "D) None of these"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q98 ──
  {
    q: "If centroid of the tetrahedron OABC, where A, B, C are given by (a, 2, 3), (1, b, 2) and (2, 1, c) respectively be (1, 2, −1), then distance of P(a, b, c) from origin is equal to",
    options: [
      "A) √107",
      "B) √14",
      "C) √107/14",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q99 ──
  {
    q: "If P ≡ (0, 1, 0), Q ≡ (0, 0, 1), then projection of PQ on the plane x + y + z = 3 is",
    options: [
      "A) √3",
      "B) 3",
      "C) √2",
      "D) 2"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q100 ──
  {
    q: "The points A(4, 5, 1), B(0, −1, −1), C(3, 9, 4) and D(−4, 4, 4) are",
    options: [
      "A) Collinear",
      "B) Coplanar",
      "C) Non-coplanar",
      "D) Non-collinear and non-coplanar"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q101 ──
  {
    q: "If the lines (x−1)/2 = (y+1)/3 = (z−1)/4 and (x−3)/1 = (y−k)/1 = z/1 intersect, then k =",
    options: [
      "A) 2/9",
      "B) 9/2",
      "C) 0",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q102 ──
  {
    q: "A variable plane at a constant distance p from origin meets the co-ordinate axes in A, B, C. Through these points planes are drawn parallel to co-ordinate planes. Then locus of the point of intersection is",
    options: [
      "A) 1/x² + 1/y² + 1/z² = 1/p²",
      "B) x² + y² + z² = p²",
      "C) x + y + z = p",
      "D) 1/x + 1/y + 1/z = p"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q103 ──
  {
    q: "The value of k such that (x − 4)/1 = (y − 2)/1 = (z − k)/2 lies in the plane 2x − 4y + z = 7, is",
    options: [
      "A) 7",
      "B) −7",
      "C) No real value",
      "D) 4"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q104 ──
  {
    q: "The shortest distance from the plane 12x + 4y + 3z = 327 to the sphere x² + y² + z² + 4x − 2y − 6z = 155 is",
    options: [
      "A) 26",
      "B) 11(4/13)",
      "C) 13",
      "D) 39"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-1"
  },

  // ── Q105 ── STATICS / MECHANICS ───────────────────────────────────────────
  {
    q: "If the line of action of the resultant of two forces P and Q divides the angle between them in the ratio 1 : 2, then the magnitude of the resultant is",
    options: [
      "A) (P² + Q²)/P",
      "B) (P² + Q²)/Q",
      "C) (P² − Q²)/P",
      "D) (P² − Q²)/Q"
    ],
    correct: 1,
    topic: "Others",
    year: "NDA-1"
  },

  // ── Q106 ──
  {
    q: "P and Q are like parallel forces. If P is moved parallel to itself through a distance x, then the resultant of P and Q moves through a distance",
    options: [
      "A) Px/(P + Q)",
      "B) Px/(P − Q)",
      "C) Px/(P + 2Q)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-1"
  },

  // ── Q107 ──
  {
    q: "At what height from the base of a vertical pillar, a string of length 6 metres be tied, so that a man sitting on the ground and pulling the other end of the string has to apply minimum force to overturn the pillar?",
    options: [
      "A) 1.5 metres",
      "B) 3√2 metres",
      "C) 3√3 metres",
      "D) 4√2 metres"
    ],
    correct: 2,
    topic: "Others",
    year: "NDA-1"
  },

  // ── Q108 ──
  {
    q: "Two smooth beads A and B, free to move on a vertical smooth circular wire, are connected by a string. Weights W₁, W₂ and W are suspended from A, B and a point C of the string respectively. In equilibrium, A and B are in a horizontal line. If ∠BAC = α and ∠ABC = β, then the ratio tan α : tan β is",
    options: [
      "A) (W − W₁ + W₂)/(W + W₁ − W₂)",
      "B) (W + W₁ − W₂)/(W − W₁ + W₂)",
      "C) (W + W₁ + W₂)/(W + W₁ − W₂)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Others",
    year: "NDA-1"
  },

  // ── Q109 ──
  {
    q: "A beam whose centre of gravity divides it into two portions a and b, is placed inside a smooth horizontal sphere. If θ be its inclination to the horizon in the position of equilibrium and 2α be the angle subtended by the beam at the centre of the sphere, then",
    options: [
      "A) tan θ = (b − a)(b + a) tan α",
      "B) tan θ = ((b − a)/(b + a)) tan α",
      "C) tan θ = ((b + a)/(b − a)) tan α",
      "D) tan θ = 1/((b − a)(b + a)) tan α"
    ],
    correct: 1,
    topic: "Others",
    year: "NDA-1"
  },

  // ── Q110 ──
  {
    q: "A block of mass 2 kg slides down a rough inclined plane starting from rest at the top. If the inclination of the plane to the horizontal is θ with tan θ = 4/5, the coefficient of friction is 0.3 and g = 9.8 m/sec². The velocity of the block when it reaches the bottom is",
    options: [
      "A) 6.3",
      "B) 5.2",
      "C) 7",
      "D) 8.1"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-1"
  },

  // ── Q111 ──
  {
    q: "The resultant of two forces P and Q is R. If Q is doubled, R is doubled and if Q is reversed, R is again doubled. If the ratio P² : Q² : R² = 2 : 3 : x, then x is equal to",
    options: [
      "A) 5",
      "B) 4",
      "C) 3",
      "D) 2"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-1"
  },

  // ── Q112 ── MATRICES & DETERMINANTS ──────────────────────────────────────
  {
    q: "If A = |1 1 1; a b c; a² b² c²|, B = |1 1 1; a² b² c²; a³ b³ c³|, C = |a b c; a² b² c²; a³ b³ c³|, then which relation is correct",
    options: [
      "A) A = B",
      "B) A = C",
      "C) B = C",
      "D) None of these"
    ],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-1"
  },

  // ── Q113 ──
  {
    q: "If A₁, B₁, C₁ are respectively the co-factors of the elements a₁, b₁, c₁ of the determinant Δ = |a₁ b₁ c₁; a₂ b₂ c₂; a₃ b₃ c₃|, then |B₂ C₂; B₃ C₃| =",
    options: [
      "A) a₁Δ",
      "B) a₁a₃Δ",
      "C) (a₁ + b₁)Δ",
      "D) None of these"
    ],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-1"
  },

  // ── Q114 ──
  {
    q: "Let A = [aᵢⱼ]ₙₓₙ be a square matrix and let cᵢⱼ be cofactor of aᵢⱼ in A. If C = [cᵢⱼ], then",
    options: [
      "A) |C| = |A|",
      "B) |C| = |A|^(n−1)",
      "C) |C| = |A|^(n−2)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-1"
  },

  // ── Q115 ──
  {
    q: "The value of |log₂512  log₄3; log₃8  log₄9| × |log₂3  log₈3; log₃4  log₃4| =",
    options: [
      "A) 7",
      "B) 10",
      "C) 13",
      "D) 17"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-1"
  },

  // ── Q116 ──
  {
    q: "If A is a symmetric matrix, then matrix M′AM is",
    options: [
      "A) Symmetric",
      "B) Skew-symmetric",
      "C) Hermitian",
      "D) Skew-Hermitian"
    ],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-1"
  },

  // ── Q117 ──
  {
    q: "An orthogonal matrix is",
    options: [
      "A) [cos α, 2sin α; −2sin α, cos α]",
      "B) [cos α, sin α; −sin α, cos α]",
      "C) [cos α, sin α; sin α, cos α]",
      "D) [1, 1; 1, 1]"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-1"
  },

  // ── Q118 ──
  {
    q: "If A = [a, c; d, b], then A⁻¹ =",
    options: [
      "A) (1/(ab − cd))[b, −a; −d, c]",
      "B) (1/(ad − bc))[b, −c; −d, a]",
      "C) (1/(ab − cd))[b, d; c, a]",
      "D) None of these"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-1"
  },

  // ── Q119 ──
  {
    q: "The inverse of the matrix [1, 0, 0; 0, 1, 0; 0, 0, 1] is",
    options: [
      "A) [0, 0, 1; 0, 1, 0; 1, 0, 0]",
      "B) [1, 0, 0; 0, 1, 0; 0, 0, 1]",
      "C) [1, 0, 0; 0, 0, 1; 0, 1, 0]",
      "D) [0, 1, 0; 0, 0, 1; 1, 0, 0]"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-1"
  },

  // ── Q120 ──
  {
    q: "The inverse of [2, −3; −4, 2] is",
    options: [
      "A) (−1/8)[2, 3; 4, 2]",
      "B) (−1/8)[3, 2; 2, 4]",
      "C) (1/8)[2, 3; 4, 2]",
      "D) (1/8)[3, 2; 2, 4]"
    ],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-1"
  },

];

const QUESTION_BANK_4 = [

  // ── Q1 ── STATICS / FORCES ────────────────────────────────────────────────
  {
    q: "The resultant of two forces 3P and 2P is R. If the first force is doubled, the resultant is also doubled. The angle between the forces is",
    options: [
      "A) π/3",
      "B) 2π/3",
      "C) π/6",
      "D) 5π/6"
    ],
    correct: 1,
    topic: "Others",
    year: "NDA-2"
  },

  // ── Q2 ──
  {
    q: "The resultant of two forces P and Q is of magnitude P. If the force P is doubled, Q remaining unaltered, the new resultant will be",
    options: [
      "A) Along P",
      "B) Along Q",
      "C) At 60° to Q",
      "D) At right angle to Q"
    ],
    correct: 3,
    topic: "Others",
    year: "NDA-2"
  },

  // ── Q3 ──
  {
    q: "P, Q, R are the points on the sides BC, CA, AB of the triangle ABC such that BP:PC = CQ:QA = AR:RB = m:n. If Δ denotes the area of △ABC, then the forces AP, BQ, CR reduce to a couple whose moment is",
    options: [
      "A) 2(m+n)Δ/(m−n)",
      "B) 2(n−m)Δ/(n+m)",
      "C) 2(m² − n²)Δ",
      "D) 2(m² + n²)Δ"
    ],
    correct: 1,
    topic: "Others",
    year: "NDA-2"
  },

  // ── Q4 ──
  {
    q: "If the resultant of forces P, Q, R acting along the sides BC, CA, AB of a △ABC passes through its circumcentre, then",
    options: [
      "A) P sin A + Q sin B + R sin C = 0",
      "B) P cos A + Q cos B + R cos C = 0",
      "C) P sec A + Q sec B + R sec C = 0",
      "D) P tan A + Q tan B + R tan C = 0"
    ],
    correct: 1,
    topic: "Others",
    year: "NDA-2"
  },

  // ── Q5 ──
  {
    q: "A system of five forces whose directions and non-zero magnitudes can be chosen arbitrarily, will never be in equilibrium if n of the forces are concurrent, where",
    options: [
      "A) n = 2",
      "B) n = 3",
      "C) n = 4",
      "D) n = 5"
    ],
    correct: 3,
    topic: "Others",
    year: "NDA-2"
  },

  // ── Q6 ──
  {
    q: "The minimum force required to move a body of weight W placed on a rough horizontal plane surface is",
    options: [
      "A) W sin λ",
      "B) W cos λ",
      "C) W tan λ",
      "D) W cot λ"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-2"
  },

  // ── Q7 ──
  {
    q: "A body of weight 4 kg is kept in a plane inclined at an angle of 30° to the horizontal. It is in limiting equilibrium. The coefficient of friction is then equal to",
    options: [
      "A) 1/√3",
      "B) √3",
      "C) 1/(4√3)",
      "D) √3/4"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-2"
  },

  // ── Q8 ── MATRICES & DETERMINANTS ─────────────────────────────────────────
  {
    q: "If A = [2, 2; a, b] and A² = O, then (a, b) =",
    options: [
      "A) (−2, −2)",
      "B) (2, −2)",
      "C) (−2, 2)",
      "D) (2, 2)"
    ],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-2"
  },

  // ── Q9 ──
  {
    q: "If [m  n][m; n] = [25] and m < n, then (m, n) =",
    options: [
      "A) (2, 3)",
      "B) (3, 4)",
      "C) (4, 3)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-2"
  },

  // ── Q10 ──
  {
    q: "The determinant |1  1  1; a  b  c; a³  b³  c³| =",
    options: [
      "A) a³ + b³ + c³ − 3abc",
      "B) a³ + b³ + c³ + 3abc",
      "C) (a + b + c)(a − b)(b − c)(c − a)",
      "D) None of these"
    ],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-2"
  },

  // ── Q11 ── RELATIONS ──────────────────────────────────────────────────────
  {
    q: "With reference to a universal set, the inclusion of a subset in another, is a relation, which is",
    options: [
      "A) Symmetric only",
      "B) Equivalence relation",
      "C) Reflexive only",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q12 ──
  {
    q: "Let R be a relation on the set N of natural numbers defined by nRm ⟺ n is a factor of m (i.e., n|m). Then R is",
    options: [
      "A) Reflexive and symmetric",
      "B) Transitive and symmetric",
      "C) Equivalence",
      "D) Reflexive, transitive but not symmetric"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q13 ──
  {
    q: "Let R and S be two non-void relations on a set A. Which of the following statements is false?",
    options: [
      "A) R and S are transitive ⟹ R ∪ S is transitive",
      "B) R and S are transitive ⟹ R ∩ S is transitive",
      "C) R and S are symmetric ⟹ R ∪ S is symmetric",
      "D) R and S are reflexive ⟹ R ∩ S is reflexive"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q14 ──
  {
    q: "Let a relation R be defined by R = {(4,5);(1,4);(4,6);(7,6);(3,7)} then R⁻¹ oR is",
    options: [
      "A) {(1,1),(4,4),(4,7),(7,4),(7,7),(3,3)}",
      "B) {(1,1),(4,4),(7,7),(3,3)}",
      "C) {(1,5),(1,6),(3,6)}",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q15 ──
  {
    q: "Let R be a relation on the set N defined by {(x, y) | x, y ∈ N, 2x + y = 41}. Then R is",
    options: [
      "A) Reflexive",
      "B) Symmetric",
      "C) Transitive",
      "D) None of these"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q16 ── SETS ───────────────────────────────────────────────────────────
  {
    q: "In a class of 55 students, 23 study Mathematics, 24 Physics, 19 Chemistry, 12 Mathematics and Physics, 9 Mathematics and Chemistry, 7 Physics and Chemistry and 4 all three. The number of students who have taken exactly one subject is",
    options: [
      "A) 6",
      "B) 9",
      "C) 7",
      "D) All of these"
    ],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-2"
  },

  // ── Q17 ──
  {
    q: "If A, B and C are any three sets, then A × (B ∪ C) is equal to",
    options: [
      "A) (A × B) ∪ (A × C)",
      "B) (A ∪ B) × (A ∪ C)",
      "C) (A × B) ∩ (A × C)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q18 ──
  {
    q: "If A, B and C are any three sets, then A − (B ∪ C) is equal to",
    options: [
      "A) (A − B) ∪ (A − C)",
      "B) (A − B) ∩ (A − C)",
      "C) (A − B) ∪ C",
      "D) (A − B) ∩ C"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q19 ── QUADRATICS ─────────────────────────────────────────────────────
  {
    q: "In a triangle ABC the value of ∠A is given by 5cos A + 3 = 0, then the equation whose roots are sin A and tan A will be",
    options: [
      "A) 15x² − 8x + 16 = 0",
      "B) 15x² + 8x − 16 = 0",
      "C) 15x² − 8√2·x + 16 = 0",
      "D) 15x² − 8x − 16 = 0"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q20 ──
  {
    q: "If one root of the equation ax² + bx + c = 0 is the square of the other, then a(c − b)³ = cX, where X is",
    options: [
      "A) a³ + b³",
      "B) (a − b)³",
      "C) a³ − b³",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q21 ──
  {
    q: "If 8, 2 are the roots of x² + ax + β = 0 and 3, 3 are the roots of x² + αx + b = 0, then the roots of x² + ax + b = 0 are",
    options: [
      "A) 8, −1",
      "B) −9, 2",
      "C) −8, −2",
      "D) 9, 1"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q22 ──
  {
    q: "The set of values of x which satisfy 5x + 2 < 3x + 8 and (x+2)/(x−1) < 4, is",
    options: [
      "A) (2, 3)",
      "B) (−∞, 1) ∪ (2, 3)",
      "C) (−∞, 1)",
      "D) (1, 3)"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q23 ──
  {
    q: "If α, β are the roots of x² − ax + b = 0 and if Vₙ = αⁿ + βⁿ, then",
    options: [
      "A) Vₙ₊₁ = aVₙ + bVₙ₋₁",
      "B) Vₙ₊₁ = aVₙ + aVₙ₋₁",
      "C) Vₙ₊₁ = aVₙ − bVₙ₋₁",
      "D) Vₙ₊₁ = aVₙ₋₁ − bVₙ"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q24 ──
  {
    q: "The value of c for which |α² − β²| = 7/4, where α and β are the roots of 2x² + 7x + c = 0, is",
    options: [
      "A) 4",
      "B) 0",
      "C) 6",
      "D) 2"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q25 ──
  {
    q: "For what value of λ the sum of squares of the roots of x² + (2 + λ)x − (1/2)(1 + λ) = 0 is minimum?",
    options: [
      "A) 3/2",
      "B) 1",
      "C) 1/2",
      "D) 11/4"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q26 ──
  {
    q: "The product of all real roots of the equation x² − |x| − 6 = 0 is",
    options: [
      "A) −9",
      "B) 6",
      "C) 9",
      "D) 36"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q27 ──
  {
    q: "For the equation 3x² + px + 3 = 0, p > 0, if one of the roots is square of the other, then p is equal to",
    options: [
      "A) 1/3",
      "B) 1",
      "C) 3",
      "D) 2/3"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q28 ── SEQUENCES & MEANS ──────────────────────────────────────────────
  {
    q: "If A₁, A₂; G₁, G₂ and H₁, H₂ be AMs, GMs and HMs between two quantities, then the value of G₁G₂/(H₁H₂) is",
    options: [
      "A) (A₁ + A₂)/(H₁ + H₂)",
      "B) (A₁ − A₂)/(H₁ + H₂)",
      "C) (A₁ + A₂)/(H₁ − H₂)",
      "D) (A₁ − A₂)/(H₁ − H₂)"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q29 ──
  {
    q: "The harmonic mean of two numbers is 4 and the arithmetic and geometric means satisfy the relation 2A + G² = 27. The numbers are",
    options: [
      "A) 6, 3",
      "B) 5, 4",
      "C) 5, −2.5",
      "D) −3, 1"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q30 ──
  {
    q: "If the AM of two numbers is greater than GM of the numbers by 2 and the ratio of the numbers is 4:1, then the numbers are",
    options: [
      "A) 4, 1",
      "B) 12, 3",
      "C) 16, 4",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q31 ── COMPLEX NUMBERS ────────────────────────────────────────────────
  {
    q: "If 2z₁/3z₂ is a purely imaginary number, then |z₁ − z₂|/|z₁ + z₂| =",
    options: [
      "A) 3/2",
      "B) 1",
      "C) 2/3",
      "D) 4/9"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q32 ──
  {
    q: "If z₁ and z₂ are any two complex numbers, then |z₁ + z₂|² + |z₁ − z₂|² is equal to",
    options: [
      "A) 2|z₁|²|z₂|²",
      "B) 2|z₁|² + 2|z₂|²",
      "C) |z₁|² + |z₂|²",
      "D) 2|z₁||z₂|"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q33 ──
  {
    q: "If z is a complex number such that (z − 1)/(z + 1) is purely imaginary, then",
    options: [
      "A) |z| = 0",
      "B) |z| = 1",
      "C) |z| > 1",
      "D) |z| < 1"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q34 ──
  {
    q: "If z is a complex number, then which of the following is not true?",
    options: [
      "A) |z²| = |z|²",
      "B) |z²| = |z̄|²",
      "C) z = z̄",
      "D) z̄² = z̄²"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q35 ── BINOMIAL THEOREM ───────────────────────────────────────────────
  {
    q: "If the coefficient of the 4th term in the expansion of (a + b)ⁿ is 56, then n is",
    options: [
      "A) 12",
      "B) 10",
      "C) 8",
      "D) 6"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q36 ──
  {
    q: "The coefficient of x¹⁰⁰ in the expansion of Σ(j=0 to 200) (1 + x)ʲ is",
    options: [
      "A) C(200, 100)",
      "B) C(201, 102)",
      "C) C(200, 101)",
      "D) C(201, 100)"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q37 ──
  {
    q: "For 2 ≤ r ≤ n, C(n, r) + 2C(n, r−1) + C(n, r−2) is equal to",
    options: [
      "A) C(n+1, r−1)",
      "B) 2C(n+1, r+1)",
      "C) 2C(n+2, r)",
      "D) C(n+2, r)"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q38 ──
  {
    q: "The number of positive integral solutions of abc = 30 is",
    options: [
      "A) 30",
      "B) 27",
      "C) 8",
      "D) None of these"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-2"
  },

  // ── Q39 ── STRAIGHT LINES ─────────────────────────────────────────────────
  {
    q: "The points A(1, 3) and C(5, 1) are the opposite vertices of a rectangle. The equation of line passing through other two vertices and of gradient 2, is",
    options: [
      "A) 2x + y − 8 = 0",
      "B) 2x − y − 4 = 0",
      "C) 2x − y + 4 = 0",
      "D) 2x + y + 7 = 0"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q40 ──
  {
    q: "The intercept cut off from y-axis is twice that from x-axis by the line and line passes through (1, 2). Then its equation is",
    options: [
      "A) 2x + y = 4",
      "B) 2x + y + 4 = 0",
      "C) 2x − y = 4",
      "D) 2x − y + 4 = 0"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q41 ──
  {
    q: "The extremities of a diagonal of a parallelogram are the points (3, 4) and (−6, 5). If third vertex is (−2, 1), then the fourth vertex is",
    options: [
      "A) (1, 0)",
      "B) (−1, 0)",
      "C) (1, 1)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q42 ──
  {
    q: "(0, −1) and (0, 3) are two opposite vertices of a square. The other two vertices are",
    options: [
      "A) (0, 1), (0, −3)",
      "B) (3, −1), (0, 0)",
      "C) (2, 1), (−2, 1)",
      "D) (2, 2), (1, 1)"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q43 ──
  {
    q: "If A(3, 5), B(−5, −4), C(7, 10) are the vertices of a parallelogram, taken in order, then the coordinates of the fourth vertex are",
    options: [
      "A) (10, 19)",
      "B) (15, 10)",
      "C) (19, 10)",
      "D) (19, 15)"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q44 ──
  {
    q: "If the point (a, a) is placed in between the lines |x + y| = 4, then",
    options: [
      "A) |a| = 2",
      "B) |a| = 3",
      "C) |a| < 2",
      "D) |a| < 3"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q45 ──
  {
    q: "The equation of the locus of foot of perpendiculars drawn from the origin to the line passing through a fixed point (a, b), is",
    options: [
      "A) x² + y² − ax − by = 0",
      "B) x² + y² + ax + by = 0",
      "C) 2x² + 2y² − ax − by = 0",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q46 ──
  {
    q: "The area bounded by the angle bisectors of the lines x² − y² + 2y = 1 and the line x + y = 3, is",
    options: [
      "A) 2",
      "B) 3",
      "C) 4",
      "D) 6"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q47 ── TRIGONOMETRY ───────────────────────────────────────────────────
  {
    q: "If p = 2sin θ/(1 + cos θ + sin θ) and q = cos θ/(1 + sin θ), then",
    options: [
      "A) pq = 1",
      "B) q/p = 1",
      "C) q − p = 1",
      "D) q + p = 1"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q48 ──
  {
    q: "If tan θ + sin θ = m and tan θ − sin θ = n, then",
    options: [
      "A) m² − n² = 4mn",
      "B) m² + n² = 4mn",
      "C) m² − n² = m² + n²",
      "D) m² − n² = 4√(mn)"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q49 ──
  {
    q: "If tan θ = a/b, then sin θ/cos⁸θ + cos θ/sin⁸θ =",
    options: [
      "A) ±(a²+b²)⁴/(√(a²+b²)) · (a/b⁸ + b/a⁸)",
      "B) ±(a²+b²)⁴/(√(a²+b²)) · (a/b⁸ − b/a⁸)",
      "C) ±(a²−b²)⁴/(√(a²+b²)) · (a/b⁸ + b/a⁸)",
      "D) ±(a²−b²)⁴/(√(a²−b²)) · (a/b⁸ − b/a⁸)"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q50 ──
  {
    q: "If a cos θ + b sin θ = m and a sin θ − b cos θ = n, then a² + b² =",
    options: [
      "A) m + n",
      "B) m² − n²",
      "C) m² + n²",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q51 ──
  {
    q: "If sin 2θ + sin 2φ = 1/2 and cos 2θ + cos 2φ = 3/2, then cos²(θ − φ) =",
    options: [
      "A) 3/8",
      "B) 5/8",
      "C) 3/4",
      "D) 5/4"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q52 ──
  {
    q: "cos2(θ + φ) − 4cos(θ + φ)sinθ·sinφ + 2sin²φ =",
    options: [
      "A) cos 2θ",
      "B) cos 3θ",
      "C) sin 2θ",
      "D) sin 3θ"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q53 ──
  {
    q: "Which of the following number(s) is/are rational?",
    options: [
      "A) sin15°",
      "B) cos15°",
      "C) sin15°·cos15°",
      "D) sin15°·cos75°"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q54 ──
  {
    q: "cos15° =",
    options: [
      "A) √((1 + cos30°)/2)",
      "B) √((1 − cos30°)/2)",
      "C) ±√((1 + cos30°)/2)",
      "D) ±√((1 − cos30°)/2)"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q55 ──
  {
    q: "If sin A + cos A = √2, then cos²A =",
    options: [
      "A) 1/4",
      "B) 1/2",
      "C) 1/√2",
      "D) 3/2"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q56 ── INVERSE TRIGONOMETRY ───────────────────────────────────────────
  {
    q: "cos⁻¹(√(1 − x)) + sin⁻¹(√(1 − x)) =",
    options: [
      "A) π",
      "B) π/2",
      "C) 1",
      "D) 0"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q57 ──
  {
    q: "cos[2cos⁻¹(1/5) + sin⁻¹(1/5)] =",
    options: [
      "A) 2√6/5",
      "B) −2√6/5",
      "C) 1/5",
      "D) −1/5"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q58 ── TRIGONOMETRIC EQUATIONS ────────────────────────────────────────
  {
    q: "If 2cos²x + 3sinx − 3 = 0, 0 ≤ x ≤ 180°, then x =",
    options: [
      "A) 30°, 90°, 150°",
      "B) 60°, 120°, 180°",
      "C) 0°, 30°, 150°",
      "D) 45°, 90°, 135°"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q59 ──
  {
    q: "The equation sin x + cos x = 2 has",
    options: [
      "A) One solution",
      "B) Two solutions",
      "C) Infinite number of solutions",
      "D) No solutions"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q60 ── PROPERTIES OF TRIANGLES ────────────────────────────────────────
  {
    q: "In a triangle ABC, a = 4, b = 3, ∠A = 60°. Then c is the root of the equation",
    options: [
      "A) c² − 3c − 7 = 0",
      "B) c² + 3c + 7 = 0",
      "C) c² − 3c + 7 = 0",
      "D) c² + 3c − 7 = 0"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q61 ──
  {
    q: "If a = 2, b = 3, c = 5 in △ABC, then C =",
    options: [
      "A) π/6",
      "B) π/3",
      "C) π/2",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q62 ── HEIGHTS & DISTANCES ────────────────────────────────────────────
  {
    q: "A ladder rests against a wall making an angle α with the horizontal. The foot of the ladder is pulled away from the wall through a distance x, so that it slides a distance y down the wall making an angle β with the horizontal. The correct relation is",
    options: [
      "A) x = y tan((α + β)/2)",
      "B) y = x tan((α + β)/2)",
      "C) x = y tan(α + β)",
      "D) y = x tan(α + β)"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q63 ──
  {
    q: "The shadow of a tower is found to be 60 metres shorter when the sun's altitude changes from 30° to 60°. The height of the tower from the ground is approximately equal to",
    options: [
      "A) 62 m",
      "B) 301 m",
      "C) 101 m",
      "D) 52 m"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-2"
  },

  // ── Q64 ── FUNCTIONS ──────────────────────────────────────────────────────
  {
    q: "If the domain of function f(x) = x² − 6x + 7 is (−∞, ∞), then the range of function is",
    options: [
      "A) (−∞, ∞)",
      "B) [−2, ∞)",
      "C) (−2, 3)",
      "D) (−∞, −2)"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q65 ── LIMITS ─────────────────────────────────────────────────────────
  {
    q: "lim(n→∞) [(1³ + 2³ + 3³ + ... + n³)/n⁴] =",
    options: [
      "A) 1/2",
      "B) 1/3",
      "C) 1/4",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q66 ──
  {
    q: "lim(x→0) y²/x = ......., where y² = ax + bx² + cx³",
    options: [
      "A) 0",
      "B) 1",
      "C) a",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q67 ── CONTINUITY ─────────────────────────────────────────────────────
  {
    q: "If f(x) = {(√(1+kx) − √(1−kx))/x, for −1 ≤ x < 0 ; 2x² + 3x − 2, for 0 ≤ x ≤ 1} is continuous at x = 0, then k =",
    options: [
      "A) −4",
      "B) −3",
      "C) −2",
      "D) −1"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q68 ──
  {
    q: "The function f(x) = (1 − sinx + cosx)/(1 + sinx + cosx) is not defined at x = π. The value of f(π), so that f(x) is continuous at x = π, is",
    options: [
      "A) −1/2",
      "B) 1/2",
      "C) −1",
      "D) 1"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q69 ──
  {
    q: "Let f be differentiable for all x. If f(1) = −2 and f′(x) ≥ 2 for x ∈ [1, 6], then",
    options: [
      "A) f(6) < 5",
      "B) f(6) = 5",
      "C) f(6) ≥ 8",
      "D) f(6) < 8"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q70 ── DIFFERENTIABILITY ──────────────────────────────────────────────
  {
    q: "f(x) = ||x| − 1| is not differentiable at",
    options: [
      "A) 0",
      "B) ±1, 0",
      "C) 1",
      "D) ±1"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q71 ── CIRCLES ────────────────────────────────────────────────────────
  {
    q: "The radius of a circle which touches y-axis at (0, 3) and cuts intercept of 8 units with x-axis, is",
    options: [
      "A) 3",
      "B) 2",
      "C) 5",
      "D) 8"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q72 ──
  {
    q: "A point P moves in such a way that the ratio of its distance from two coplanar points is always a fixed number (≠ 1). Then its locus is",
    options: [
      "A) Straight line",
      "B) Circle",
      "C) Parabola",
      "D) A pair of straight lines"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q73 ── PARABOLA ───────────────────────────────────────────────────────
  {
    q: "The point of intersection of the latus rectum and axis of the parabola y² + 4x + 2y − 8 = 0 is",
    options: [
      "A) (5/4, −1)",
      "B) (9/4, −1)",
      "C) (7/2, 5/2)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q74 ──
  {
    q: "The point of contact of the tangent 18x − 6y + 1 = 0 to the parabola y² = 2x is",
    options: [
      "A) (−1/18, −1/3)",
      "B) (−1/18, 1/3)",
      "C) (1/18, −1/3)",
      "D) (1/18, 1/3)"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q75 ── ELLIPSE ────────────────────────────────────────────────────────
  {
    q: "The position of the point (4, −3) with respect to the ellipse 2x² + 5y² = 20 is",
    options: [
      "A) Outside the ellipse",
      "B) On the ellipse",
      "C) On the major axis",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q76 ──
  {
    q: "The equation of the tangent to the ellipse x² + 16y² = 16 making an angle of 60° with x-axis is",
    options: [
      "A) √3x + y + 7 = 0",
      "B) √3x − y − 7 = 0",
      "C) √3x − y ± 7 = 0",
      "D) None of these"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q77 ── HYPERBOLA ──────────────────────────────────────────────────────
  {
    q: "What will be the equation of that chord of hyperbola 25x² − 16y² = 400, whose mid point is (5, 3)?",
    options: [
      "A) 115x − 117y = 17",
      "B) 125x − 48y = 481",
      "C) 127x + 33y = 341",
      "D) 15x + 121y = 105"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q78 ──
  {
    q: "The value of m, for which the line y = mx + 25√3/3, is a normal to the conic x²/16 − y²/9 = 1, is",
    options: [
      "A) √3",
      "B) −2/√3",
      "C) −√3/2",
      "D) 1"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-2"
  },

  // ── Q79 ── DIFFERENTIATION ────────────────────────────────────────────────
  {
    q: "If y = (eˣ log x)/x², then dy/dx =",
    options: [
      "A) eˣ[1 + (x−2)log x]/x³",
      "B) eˣ[1 − (x−2)log x]/x⁴",
      "C) eˣ[1 − (x−2)log x]/x³",
      "D) eˣ[1 + (x−2)log x]/x³"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q80 ──
  {
    q: "If y = (e^(2x) cos x)/(x sin x), then dy/dx =",
    options: [
      "A) (e^(2x)[(2x−1)cot x − x cosec²x])/x²",
      "B) (e^(2x)[(2x+1)cot x − x cosec²x])/x²",
      "C) (e^(2x)[(2x−1)cot x + x cosec²x])/x²",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q81 ──
  {
    q: "d/dx {e^(−ax²) log(sin x)} =",
    options: [
      "A) e^(−ax²)(cot x + 2ax log sin x)",
      "B) e^(−ax²)(cot x + ax log sin x)",
      "C) e^(−ax²)(cot x − 2ax log sin x)",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q82 ── APPLICATIONS OF DERIVATIVES ────────────────────────────────────
  {
    q: "The radius of the cylinder of maximum volume, which can be inscribed in a sphere of radius R is",
    options: [
      "A) (2/3)R",
      "B) √(2/3)·R",
      "C) (3/4)R",
      "D) √(3/4)·R"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q83 ──
  {
    q: "The distance travelled s (in metre) by a particle in t seconds is given by s = t³ + 2t² + t. The speed of the particle after 1 second will be",
    options: [
      "A) 8 cm/sec",
      "B) 6 cm/sec",
      "C) 2 cm/sec",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q84 ──
  {
    q: "If y = 4x − 5 is tangent to the curve y² = px³ + q at (2, 3), then",
    options: [
      "A) p = 2, q = −7",
      "B) p = −2, q = 7",
      "C) p = −2, q = −7",
      "D) p = 2, q = 7"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q85 ──
  {
    q: "At what points of the curve y = (2/3)x³ + (1/2)x², tangent makes equal angle with axis?",
    options: [
      "A) (1/2, 5/24) and (−1, −1/6)",
      "B) (1/2, 4/9) and (−1, 0)",
      "C) (1/3, 1/7) and (−3, 1/2)",
      "D) (1/3, 4/47) and (−1, −1/3)"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q86 ──
  {
    q: "d/dx [tan⁻¹((√(1+x²) + √(1−x²))/(√(1+x²) − √(1−x²)))] =",
    options: [
      "A) −x/√(1−x⁴)",
      "B) x/√(1−x⁴)",
      "C) −1/(2√(1−x⁴))",
      "D) 1/(2√(1−x⁴))"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q87 ──
  {
    q: "If √(1−x⁶) + √(1−y⁶) = a³(x³ − y³), then dy/dx =",
    options: [
      "A) (x²/y²)√((1−y⁶)/(1−x⁶))",
      "B) (y²/x²)√((1−y⁶)/(1−x⁶))",
      "C) (x²/y²)√((1−y⁶)/(1−x⁶))",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q88 ──
  {
    q: "If y = sec⁻¹(2x/(1+x²)) + sin⁻¹((x−1)/(x+1)), then dy/dx is equal to",
    options: [
      "A) 1",
      "B) (x−1)/(x+1)",
      "C) Does not exist",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-2"
  },

  // ── Q89 ── INTEGRAL CALCULUS ──────────────────────────────────────────────
  {
    q: "∫√(x/(a³ − x³)) dx =",
    options: [
      "A) sin⁻¹(x/a)^(3/2) + c",
      "B) (2/3)sin⁻¹(x/a)^(3/2) + c",
      "C) (3/2)sin⁻¹(x/a)^(3/2) + c",
      "D) (3/2)sin⁻¹(x/a)^(2/3) + c"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-2"
  },

  // ── Q90 ──
  {
    q: "∫ 1/(x cos²(1 + log x)) dx =",
    options: [
      "A) tan(1 + log x) + c",
      "B) cot(1 + log x) + c",
      "C) −tan(1 + log x) + c",
      "D) −cot(1 + log x) + c"
    ],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-2"
  },

  // ── Q91 ──
  {
    q: "∫ 1/(x²√(1+x²)) dx =",
    options: [
      "A) −√(1+x²)/x + c",
      "B) √(1+x²)/x + c",
      "C) −√(1−x²)/x + c",
      "D) −√(x²−1)/x + c"
    ],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-2"
  },

  // ── Q92 ──
  {
    q: "∫ 1/((x²−1)√(x²+1)) dx =",
    options: [
      "A) (1/(2√2)) log|(√(1+x²) + x√2)/(√(1+x²) − x√2)| + c",
      "B) (1/(2√2)) log|(√(1+x²) − √2)/(√(1+x²) + √2)| + c",
      "C) (1/(2√2)) log|(√(1+x²) − x√2)/(√(1+x²) + x√2)| + c",
      "D) None of these"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-2"
  },

  // ── Q93 ──
  {
    q: "If 2f(x) − 3f(1/x) = x, then ∫₁² f(x) dx is equal to",
    options: [
      "A) (3/5) ln 2",
      "B) (−3/5)(1 + ln 2)",
      "C) (−3/5) ln 2",
      "D) None of these"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-2"
  },

  // ── Q94 ──
  {
    q: "If ∫ₐᵇ x³ dx = 0 and ∫ₐᵇ x² dx = 2/3, then the values of a and b will be respectively",
    options: [
      "A) 1, 1",
      "B) −1, −1",
      "C) −1, 1",
      "D) 1, −1"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-2"
  },

  // ── Q95 ──
  {
    q: "The sine and cosine curves intersect infinitely many times giving bounded regions of equal areas. The area of one such region is",
    options: [
      "A) √2",
      "B) 2√2",
      "C) 3√2",
      "D) 4√2"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-2"
  },

  // ── Q96 ── DIFFERENTIAL EQUATIONS ────────────────────────────────────────
  {
    q: "The rate of increase of bacteria in a certain culture is proportional to the number present. If it doubles in 5 hours then in 25 hours, its number would be",
    options: [
      "A) 8 times the original",
      "B) 16 times the original",
      "C) 32 times the original",
      "D) 64 times the original"
    ],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-2"
  },

  // ── Q97 ──
  {
    q: "The solution of d²y/dx² = cos x − sin x is",
    options: [
      "A) y = −cos x + sin x + c₁x + c₂",
      "B) y = −cos x − sin x + c₁x + c₂",
      "C) y = cos x − sin x + c₁x² + c₂x",
      "D) y = cos x + sin x + c₁x² + c₂x"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-2"
  },

  // ── Q98 ──
  {
    q: "The solution of the differential equation x⁴(dy/dx) + x³y + cosec(xy) = 0 is equal to",
    options: [
      "A) 2cos(xy) + x⁻² = c",
      "B) 2cos(xy) + y⁻² = c",
      "C) 2sin(xy) + x⁻² = c",
      "D) 2sin(xy) + y⁻² = c"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-2"
  },

  // ── Q99 ──
  {
    q: "The solution of the equation x²(d²y/dx²) = ln x, when x = 1, y = 0 and dy/dx = −1 is",
    options: [
      "A) (1/2)(ln x)² + ln x",
      "B) (1/2)(ln x)² − ln x",
      "C) −(1/2)(ln x)² + ln x",
      "D) −(1/2)(ln x)² − ln x"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-2"
  },

  // ── Q100 ──
  {
    q: "If y cos x + x cos y = π, then y″(0) is",
    options: [
      "A) 1",
      "B) π",
      "C) 0",
      "D) −π"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-2"
  },

  // ── Q101 ── PROBABILITY ───────────────────────────────────────────────────
  {
    q: "The chances of throwing a total of 3 or 5 or 11 with two dice is",
    options: [
      "A) 5/36",
      "B) 1/9",
      "C) 2/9",
      "D) 19/36"
    ],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-2"
  },

  // ── Q102 ──
  {
    q: "A six-faced die is so biased that it is twice as likely to show an even number as an odd number when thrown. It is thrown twice. The probability that the sum of two numbers thrown is even, is",
    options: [
      "A) 1/12",
      "B) 1/6",
      "C) 1/3",
      "D) 2/3"
    ],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-2"
  },

  // ── Q103 ──
  {
    q: "The chance of India winning toss is 3/4. If it wins the toss, its chance of victory is 4/5, otherwise it is only 1/2. Then chance of India's victory is",
    options: [
      "A) 1/5",
      "B) 3/5",
      "C) 3/40",
      "D) 29/40"
    ],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-2"
  },

  // ── Q104 ──
  {
    q: "For two events A and B, if P(A) = P(A/B) = 1/4 and P(B/A) = 1/2, then",
    options: [
      "A) A and B are independent",
      "B) P(A′/B) = 3/4",
      "C) P(B′/A′) = 1/2",
      "D) All of the above"
    ],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-2"
  },

  // ── Q105 ──
  {
    q: "A biased die is tossed and respective probabilities for faces 1,2,3,4,5,6 are 0.1, 0.24, 0.19, 0.18, 0.15, 0.14. If an even face has turned up, then the probability that it is face 2 or face 4, is",
    options: [
      "A) 0.25",
      "B) 0.42",
      "C) 0.75",
      "D) 0.9"
    ],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-2"
  },

  // ── Q106 ── VECTOR ALGEBRA ────────────────────────────────────────────────
  {
    q: "If a = i + j + k, a·b = 1 and a × b = j − k, then b =",
    options: [
      "A) i",
      "B) i − j + k",
      "C) 2j − k",
      "D) 2i"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q107 ──
  {
    q: "The position vectors of the vertices of a quadrilateral ABCD are a, b, c and d respectively. Area of the quadrilateral formed by joining the middle points of its sides is",
    options: [
      "A) (1/4)|a×b + b×d + d×a|",
      "B) (1/4)|b×c + c×d + a×d + b×a|",
      "C) (1/4)|a×b + b×c + c×d + d×a|",
      "D) (1/4)|b×c + c×d + d×b|"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q108 ──
  {
    q: "The moment about the point M(−2, 4, −6) of the force represented in magnitude and position by AB where A(1, 2, −3) and B(3, −4, 2) is",
    options: [
      "A) 8i − 9j − 14k",
      "B) 2i − 6j + 5k",
      "C) −3i + 2j − 3k",
      "D) −5i + 8j − 8k"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q109 ──
  {
    q: "If the vectors ai + j + k, i + bj + k and i + j + ck (a ≠ b ≠ c ≠ 1) are coplanar, then the value of 1/(1−a) + 1/(1−b) + 1/(1−c) =",
    options: [
      "A) −1",
      "B) −1/2",
      "C) 1/2",
      "D) 1"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q110 ──
  {
    q: "If α(a × b) + β(b × c) + γ(c × a) = 0 and at least one of the numbers α, β and γ is non-zero, then the vectors a, b and c are",
    options: [
      "A) Perpendicular",
      "B) Parallel",
      "C) Coplanar",
      "D) None of these"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q111 ──
  {
    q: "The volume of the tetrahedron, whose vertices are given by the vectors −i + j + k, i − j + k and i + j − k with reference to the fourth vertex as origin, is",
    options: [
      "A) 5/3 cubic unit",
      "B) 2/3 cubic unit",
      "C) 3/5 cubic unit",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q112 ──
  {
    q: "Let a = i − j, b = j − k, c = k − i. If d̂ is a unit vector such that a·d̂ = 0 = [b c d̂], then d̂ is equal to",
    options: [
      "A) ±(i + j − k)/√3",
      "B) ±(i + j + k)/√3",
      "C) ±(i + j − 2k)/√6",
      "D) ±k"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q113 ──
  {
    q: "The value of a so that the volume of parallelopiped formed by i + aj + k, j + ak and ai + k becomes minimum is",
    options: [
      "A) −3",
      "B) 3",
      "C) 1/√3",
      "D) √3"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q114 ──
  {
    q: "If b and c are any two non-collinear unit vectors and a is any vector, then (a·b)b + (a·c)c + a·(b×c)/|b×c| (b×c) =",
    options: [
      "A) a",
      "B) b",
      "C) c",
      "D) 0"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q115 ── 3D GEOMETRY ───────────────────────────────────────────────────
  {
    q: "Two systems of rectangular axes have the same origin. If a plane cuts them at distances a, b, c and a′, b′, c′ from the origin, then",
    options: [
      "A) 1/a² + 1/b² + 1/c² + 1/a′² + 1/b′² + 1/c′² = 0",
      "B) 1/a² + 1/b² − 1/c² + 1/a′² + 1/b′² − 1/c′² = 0",
      "C) 1/a² − 1/b² − 1/c² + 1/a′² − 1/b′² − 1/c′² = 0",
      "D) 1/a² + 1/b² + 1/c² − 1/a′² − 1/b′² − 1/c′² = 0"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q116 ──
  {
    q: "If 4x + 4y − kz = 0 is the equation of the plane through the origin that contains the line (x−1)/2 = (y+1)/3 = z/4, then k =",
    options: [
      "A) 1",
      "B) 3",
      "C) 5",
      "D) 7"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q117 ──
  {
    q: "The distance of the point (1, −2, 3) from the plane x − y + z = 5 measured parallel to the line x/2 = y/3 = z/(−6), is",
    options: [
      "A) 1",
      "B) 6/7",
      "C) 7/6",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q118 ──
  {
    q: "The distance of the point of intersection of the line (x−3)/1 = (y−4)/2 = (z−5)/2 and the plane x + y + z = 17 from the point (3, 4, 5) is given by",
    options: [
      "A) 3",
      "B) 3/2",
      "C) √3",
      "D) None of these"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q119 ──
  {
    q: "The lines (x−a+d)/(α−δ) = (y−a)/α = (z−a−d)/(α+δ) and (x−b+c)/(β−γ) = (y−b)/β = (z−b−c)/(β+γ) are coplanar and then equation to the plane in which they lie, is",
    options: [
      "A) x + y + z = 0",
      "B) x − y + z = 0",
      "C) x − 2y + z = 0",
      "D) x + y − 2z = 0"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

  // ── Q120 ──
  {
    q: "The line (x−3)/2 = (y−4)/3 = (z−5)/4 lies in the plane 4x + 4y − kz − d = 0. The values of k and d are",
    options: [
      "A) 4, 8",
      "B) −5, −3",
      "C) 5, 3",
      "D) −4, −8"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-2"
  },

];

const QUESTION_BANK_5 = [

  // ── Q1 ── CONICS ──────────────────────────────────────────────────────────
  {
    q: "The centre of the conic represented by the equation 2x² − 72xy + 23y² − 4x − 28y − 48 = 0 is",
    options: [
      "A) (11/15, 2/25)",
      "B) (2/25, 11/25)",
      "C) (11/15, −2/25)",
      "D) (−11/25, −2/25)"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q2 ──
  {
    q: "The centre of 14x² − 4xy + 11y² − 44x − 58y + 71 = 0 is",
    options: [
      "A) (2, 3)",
      "B) (2, −3)",
      "C) (−2, 3)",
      "D) (−2, −3)"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q3 ──
  {
    q: "The equation of the conic with focus at (1, −1), directrix along x − y + 1 = 0 and with eccentricity √2 is",
    options: [
      "A) x² − y² = 1",
      "B) xy = 1",
      "C) 2xy − 4x + 4y + 1 = 0",
      "D) 2xy + 4x − 4y − 1 = 0"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q4 ──
  {
    q: "If a point (x, y) ≡ (tan θ + sin θ, tan θ − sin θ), then locus of (x, y) is",
    options: [
      "A) (x²y)^(2/3) + (xy²)^(2/3) = 1",
      "B) x² − y² = 4xy",
      "C) (x² − y²)² = 16xy",
      "D) x² − y² = 6xy"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q5 ──
  {
    q: "Equation √((x−2)² + y²) + √((x+2)² + y²) = 4 represents",
    options: [
      "A) Parabola",
      "B) Ellipse",
      "C) Circle",
      "D) Pair of straight lines"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q6 ──
  {
    q: "Angle of intersection of the curves r = sin θ + cos θ and r = 2 sin θ is equal to",
    options: [
      "A) π/2",
      "B) π/3",
      "C) π/4",
      "D) None of these"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q7 ── QUADRATICS ──────────────────────────────────────────────────────
  {
    q: "If a < b < c < d, then the roots of the equation (x−a)(x−c) + 2(x−b)(x−d) = 0 are",
    options: [
      "A) Real and distinct",
      "B) Real and equal",
      "C) Imaginary",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q8 ──
  {
    q: "If the roots of the equation qx² + px + q = 0 where p, q are real, be complex, then the roots of the equation x² − 4qx + p² = 0 are",
    options: [
      "A) Real and unequal",
      "B) Real and equal",
      "C) Imaginary",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q9 ──
  {
    q: "The values of a for which (a²−1)x² + 2(a−1)x + 2 is positive for any x are",
    options: [
      "A) a ≥ 1",
      "B) a ≤ 1",
      "C) a > −3",
      "D) a < −3 or a > 1"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q10 ──
  {
    q: "If the roots of equation (x² − bx)/(ax − c) = (m−1)/(m+1) are equal but opposite in sign, then the value of m will be",
    options: [
      "A) (a−b)/(a+b)",
      "B) (b−a)/(a+b)",
      "C) (a+b)/(a−b)",
      "D) (b+a)/(b−a)"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q11 ──
  {
    q: "The coefficient of x in the equation x² + px + q = 0 was taken as 17 in place of 13, its roots were found to be −2 and −15. The roots of the original equation are",
    options: [
      "A) 3, 10",
      "B) −3, −10",
      "C) −5, −18",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q12 ──
  {
    q: "If one root of the equation ax² + bx + c = 0 be n times the other root, then",
    options: [
      "A) na² = bc(n+1)²",
      "B) nb² = ac(n+1)²",
      "C) nc² = ab(n+1)²",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q13 ──
  {
    q: "If one root of the quadratic equation ax² + bx + c = 0 is equal to the nth power of the other root, then the value of (acⁿ)^(1/(n+1)) + (aⁿc)^(1/(n+1)) =",
    options: [
      "A) b",
      "B) −b",
      "C) b^(1/(n+1))",
      "D) −b^(1/(n+1))"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q14 ──
  {
    q: "If sin α, cos α are the roots of the equation ax² + bx + c = 0, then",
    options: [
      "A) a² − b² + 2ac = 0",
      "B) (a − c)² = b² + c²",
      "C) a² + b² − 2ac = 0",
      "D) a² + b² + 2ac = 0"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q15 ──
  {
    q: "If both the roots of the quadratic equation x² − 2kx + k² + k − 5 = 0 are less than 5, then k lies in the interval",
    options: [
      "A) (−∞, 4)",
      "B) [4, 5]",
      "C) (5, 6]",
      "D) (6, ∞)"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q16 ── SEQUENCES GP ───────────────────────────────────────────────────
  {
    q: "If n geometric means between a and b be G₁, G₂, ..., Gₙ and a geometric mean be G, then the true relation is",
    options: [
      "A) G₁·G₂·...·Gₙ = G",
      "B) G₁·G₂·...·Gₙ = G^(1/n)",
      "C) G₁·G₂·...·Gₙ = Gⁿ",
      "D) G₁·G₂·...·Gₙ = G^(2/n)"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q17 ──
  {
    q: "α, β are the roots of x² − 3x + a = 0 and γ, δ are the roots of x² − 12x + b = 0. If α, β, γ, δ form an increasing GP, then (a, b) =",
    options: [
      "A) (3, 12)",
      "B) (12, 3)",
      "C) (2, 32)",
      "D) (4, 16)"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q18 ── RECURRING DECIMALS ─────────────────────────────────────────────
  {
    q: "2.35̄7̄ =",
    options: [
      "A) 2355/1001",
      "B) 2370/997",
      "C) 2355/999",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q19 ── TRIGONOMETRY ───────────────────────────────────────────────────
  {
    q: "If tan x = 2b/(a−c) (a ≠ c), y = a cos²x + 2b sin x cos x + c sin²x and z = a sin²x − 2b sin x cos x + c cos²x, then",
    options: [
      "A) y = z",
      "B) y + z = a + c",
      "C) y − z = a + c",
      "D) y − z = (a−c)² + 4b²"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q20 ──
  {
    q: "If cosec θ = (p+q)/(p−q), then cot(π/4 + θ/2) =",
    options: [
      "A) √(p/q)",
      "B) √(q/p)",
      "C) √(pq)",
      "D) pq"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q21 ──
  {
    q: "If a sin²x + b cos²x = c, b sin²y + a cos²y = d and a tan x = b tan y, then a²/b² is equal to",
    options: [
      "A) (b−c)(d−b) / (a−d)(c−a)",
      "B) (a−d)(c−a) / (b−c)(d−b)",
      "C) (d−a)(c−a) / (b−c)(d−b)",
      "D) (a−c)(a−d) / (b−c)(b−d)"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q22 ──
  {
    q: "((cos A + cos B)/(sin A − sin B))ⁿ + ((sin A + sin B)/(cos A − cos B))ⁿ (n even or odd) =",
    options: [
      "A) 2 tanⁿ((A−B)/2)",
      "B) 2 cotⁿ((A−B)/2)",
      "C) 0",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q23 ──
  {
    q: "If sin α = 1/√5 and sin β = 3/5, then β − α lies in the interval",
    options: [
      "A) [0, π/4]",
      "B) [π/2, 3π/4]",
      "C) [3π/4, π]",
      "D) [π, 5π/4]"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q24 ──
  {
    q: "If 2 sec 2α = tan β + cot β, then one of the values of α + β is",
    options: [
      "A) π/4",
      "B) π/2",
      "C) π",
      "D) 2π"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q25 ──
  {
    q: "If x/cos θ = y/cos(θ − 2π/3) = z/cos(θ + 2π/3), then x + y + z =",
    options: [
      "A) 1",
      "B) 0",
      "C) −1",
      "D) None of these"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q26 ── INVERSE TRIG ───────────────────────────────────────────────────
  {
    q: "The principal value of sin⁻¹(−√3/2) is",
    options: [
      "A) −2π/3",
      "B) −π/3",
      "C) 4π/3",
      "D) 5π/3"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q27 ──
  {
    q: "cot[cos⁻¹(7/25)] =",
    options: [
      "A) 25/24",
      "B) 25/7",
      "C) 24/25",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q28 ──
  {
    q: "If π/2 ≤ x ≤ 3π/2, then sin⁻¹(sin x) is equal to",
    options: [
      "A) x",
      "B) −x",
      "C) π + x",
      "D) π − x"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q29 ── HEIGHTS & DISTANCES ────────────────────────────────────────────
  {
    q: "The angle of elevation of the top of a tower from the top of a house is 60° and the angle of depression of its base is 30°. If the horizontal distance between the house and the tower be 12 m, then the height of the tower is",
    options: [
      "A) 48√3 m",
      "B) 16√3 m",
      "C) 24√3 m",
      "D) 16/√3 m"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q30 ──
  {
    q: "A man whose eye level is 1.5 metres above the ground observes the angle of elevation of a tower to be 60°. If the distance of the man from the tower be 10 metres, the height of the tower is",
    options: [
      "A) (1.5 + 10√3) m",
      "B) 10√3 m",
      "C) (1.5 + 10/√3) m",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q31 ── TRIGONOMETRIC EQUATIONS ────────────────────────────────────────
  {
    q: "The general solution of the trigonometric equation tan θ = cot α is",
    options: [
      "A) θ = nπ + π/2 − α",
      "B) θ = nπ − π/2 + α",
      "C) θ = nπ + π/2 + α",
      "D) θ = nπ − π/2 − α"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q32 ──
  {
    q: "The solution of the equation sec θ − cosec θ = 4/3 is",
    options: [
      "A) (1/2)[nπ + (−1)ⁿ sin⁻¹(3/4)]",
      "B) nπ + (−1)ⁿ sin⁻¹(3/4)",
      "C) (nπ/2) + (−1)ⁿ sin⁻¹(3/4)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q33 ──
  {
    q: "If cos pθ = cos qθ, p ≠ q, then",
    options: [
      "A) θ = 2nπ",
      "B) θ = 2nπ/(p ± q)",
      "C) θ = nπ/(p + q)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-5"
  },

  // ── Q34 ── DIFFERENTIATION ────────────────────────────────────────────────
  {
    q: "If y = tan⁻¹(4x/(1+5x²)) + tan⁻¹((2+3x)/(3−2x)), then dy/dx =",
    options: [
      "A) 1/(1+25x²) + 2/(1+x²)",
      "B) 5/(1+25x²) + 2/(1+x²)",
      "C) 5/(1+25x²)",
      "D) 1/(1+25x²)"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q35 ──
  {
    q: "d/dx [log₇(log₇ x)] =",
    options: [
      "A) 1/(x logₑ x)",
      "B) logₑ 7/(x logₑ x)",
      "C) log₇ e/(x logₑ x)",
      "D) log₇ e/(x log₇ x)"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q36 ──
  {
    q: "If f(x) = √(1 + cos²(x²)), then f′(√π/2) is",
    options: [
      "A) √(π/6)",
      "B) −√(π/6)",
      "C) 1/√6",
      "D) π/√6"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q37 ── STATICS ────────────────────────────────────────────────────────
  {
    q: "ABCD is a rectangle such that AB = CD = a and BC = DA = b. Forces P, P act along AD and CB, and forces Q, Q act along AB and CD. The perpendicular distance between the resultant of forces P, Q at A and the resultant of forces P, Q at C is",
    options: [
      "A) (Pa + Qb)/√(P² + Q²)",
      "B) (Pa − Qb)/√(P² + Q²)",
      "C) (Pb + Qa)/√(P² + Q²)",
      "D) (Pb − Qa)/√(P² + Q²)"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-5"
  },

  // ── Q38 ──
  {
    q: "A horizontal rod of length 5m and weight 4N is suspended at the ends by two strings. The weights of 8N, 12N, 16N and 20N are placed on the rod at distances 1m, 2m, 3m and 4m from one end. The tension in the strings are",
    options: [
      "A) 26N, 34N",
      "B) 20N, 30N",
      "C) 10N, 40N",
      "D) None of these"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-5"
  },

  // ── Q39 ──
  {
    q: "Two equal heavy rods of weight W and length 2a are freely hinged together and placed symmetrically over a smooth fixed sphere of radius r. The inclination θ of each rod to the horizontal is given by",
    options: [
      "A) r tan θ sec²θ = a",
      "B) r(tan³θ + tan θ) = a",
      "C) r sin θ = a cos³θ",
      "D) None of these"
    ],
    correct: 1,
    topic: "Others",
    year: "NDA-5"
  },

  // ── Q40 ──
  {
    q: "A uniform rod AB movable about a hinge at A rests with one end in contact with a smooth wall. If α be the inclination of the rod to the horizontal, then reaction at the hinge is",
    options: [
      "A) (W/2)√(3 + cosec²α)",
      "B) (W/2)√(3 + sin²α)",
      "C) W√(3 + cosec²α)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-5"
  },

  // ── Q41 ──
  {
    q: "Forces of magnitudes 3, P, 5, 10 and Q Newton act respectively along sides AB, BC, CD, AD and diagonal CA of a rectangle ABCD, where AB = 4m and BC = 3m. If the resultant is a single force along the other diagonal BD, then P, Q and the resultant are",
    options: [
      "A) 4, 10(5/12), 12(11/12)",
      "B) 5, 6, 7",
      "C) 3(1/2), 8, 9(1/2)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-5"
  },

  // ── Q42 ──
  {
    q: "The foot of a uniform ladder is on rough horizontal ground and the top rests against a smooth vertical wall. The weight of the ladder is 400 unit. A man weighing 800 unit stands on the ladder at one quarter of its length from the bottom. If the inclination of the ladder to the horizontal is 30°, the reaction at the wall is",
    options: [
      "A) 0",
      "B) 1200√3",
      "C) 800√3",
      "D) 400√3"
    ],
    correct: 3,
    topic: "Others",
    year: "NDA-5"
  },

  // ── Q43 ──
  {
    q: "A ladder, 10 metre long, rests with one end against a smooth vertical wall and the other end on the ground which is rough; the coefficient of friction being 1/2. The foot of the ladder being 2 metre from the wall. A man whose weight is 4 times that of the ladder can ascend before it begins to slip a distance (in metre), is",
    options: [
      "A) (3/4)(10√6 − 1)",
      "B) (5/4)(10√6 − 1)",
      "C) (2/3)(5√2 − 1)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-5"
  },

  // ── Q44 ── CIRCLES ────────────────────────────────────────────────────────
  {
    q: "The line L passes through the points of intersection of the circles x² + y² = 25 and x² + y² − 8x + 7 = 0. The length of perpendicular from centre of second circle onto the line L, is",
    options: [
      "A) 4",
      "B) 3",
      "C) 1",
      "D) 0"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q45 ──
  {
    q: "If a circle passes through the point (a, b) and cuts the circle x² + y² = 4 orthogonally, then locus of its centre is",
    options: [
      "A) 2ax − 2by − (a² + b² + 4) = 0",
      "B) 2ax + 2by − (a² + b² + 4) = 0",
      "C) 2ax − 2by + (a² + b² + 4) = 0",
      "D) 2ax + 2by + (a² + b² + 4) = 0"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q46 ── FUNCTIONS ──────────────────────────────────────────────────────
  {
    q: "If f : [0, ∞) → [0, ∞) and f(x) = x/(1+x), then f is",
    options: [
      "A) One-one and onto",
      "B) One-one but not onto",
      "C) Onto but not one-one",
      "D) Neither one-one nor onto"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q47 ──
  {
    q: "If f: R → S defined by f(x) = sin x − √3 cos x + 1 is onto, then the interval of S is",
    options: [
      "A) [−1, 3]",
      "B) [1, 1]",
      "C) [0, 1]",
      "D) [0, −1]"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q48 ── LIMITS ─────────────────────────────────────────────────────────
  {
    q: "lim(x→0) (tan x − sin x)/x³ =",
    options: [
      "A) 1/2",
      "B) −1/2",
      "C) 2/3",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q49 ──
  {
    q: "lim(x→0) (1 − cos x)/x =",
    options: [
      "A) 0",
      "B) 1/2",
      "C) 1/3",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q50 ── CONTINUITY ─────────────────────────────────────────────────────
  {
    q: "If the function f(x) = {1 + sin(πx/2), for −∞ < x ≤ 1 ; ax + b, for 1 < x < 3 ; 6tan(πx/12), for 3 ≤ x < 6} is continuous in the interval (−∞, 6), then the values of a and b are respectively",
    options: [
      "A) 0, 2",
      "B) 1, 1",
      "C) 2, 0",
      "D) 2, 1"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q51 ──
  {
    q: "If f(x) = {x + 2, −1 < x < 3 ; 5, x = 3 ; 8 − x, x > 3}, then at x = 3, f′(x)",
    options: [
      "A) 1",
      "B) −1",
      "C) 0",
      "D) Does not exist"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q52 ──
  {
    q: "If f(x) = {x, 0 ≤ x ≤ 1 ; 2x−1, 1 < x}, then",
    options: [
      "A) f is discontinuous at x = 1",
      "B) f is differentiable at x = 1",
      "C) f is continuous but not differentiable at x = 1",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q53 ── COMPLEX NUMBERS ────────────────────────────────────────────────
  {
    q: "For positive integers n₁, n₂ the value of the expression (1+i)^n₁ + (1+i³)^n₁ + (1+i⁵)^n₂ + (1+i⁷)^n₂ where i = √(−1) is a real number if and only if",
    options: [
      "A) n₁ = n₂ + 1",
      "B) n₁ = n₂ − 1",
      "C) n₁ = n₂",
      "D) n₁ > 0, n₂ > 0"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q54 ──
  {
    q: "Given that the equation z² + (p+iq)z + r + is = 0, where p, q, r, s are real and non-zero has a real root, then",
    options: [
      "A) pqr = r² + p²s",
      "B) prs = q² + r²p",
      "C) qrs = p² + s²q",
      "D) pqs = s² + q²r"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q55 ──
  {
    q: "If x = −5 + 2√(−4), then the value of the expression x⁴ + 9x³ + 35x² − x + 4 is",
    options: [
      "A) 160",
      "B) −160",
      "C) 60",
      "D) −60"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q56 ──
  {
    q: "If √3 + i = (a + ib)(c + id), then tan⁻¹(b/a) + tan⁻¹(d/c) has the value",
    options: [
      "A) π/3 + 2nπ, n ∈ I",
      "B) nπ + π/6, n ∈ I",
      "C) nπ + π/3, n ∈ I",
      "D) 2nπ − π/3, n ∈ I"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q57 ── BINOMIAL THEOREM ───────────────────────────────────────────────
  {
    q: "If the coefficient of (2r+4)th and (r−2)th terms in the expansion of (1+x)^18 are equal, then r =",
    options: [
      "A) 12",
      "B) 10",
      "C) 8",
      "D) 6"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q58 ──
  {
    q: "The middle term in the expansion of (1+x)^(2n) is",
    options: [
      "A) 1·3·5···(5n−1)/n! · xⁿ",
      "B) 2·4·6···2n/(n!) · x^(2n+1)",
      "C) 1·3·5···(2n−1)/n! · xⁿ",
      "D) 1·3·5···(2n−1)/n! · 2ⁿxⁿ"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q59 ── PERMUTATIONS & COMBINATIONS ────────────────────────────────────
  {
    q: "The number of words which can be made out of the letters of the word MOBILE when consonants always occupy odd places is",
    options: [
      "A) 20",
      "B) 36",
      "C) 30",
      "D) 720"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q60 ──
  {
    q: "How many numbers greater than 24000 can be formed by using digits 1, 2, 3, 4, 5 when no digit is repeated?",
    options: [
      "A) 36",
      "B) 60",
      "C) 84",
      "D) 120"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q61 ── MATRICES & DETERMINANTS ────────────────────────────────────────
  {
    q: "The determinant |a²  b²  c²; (a+1)²  (b+1)²  (c+1)²; (a−1)²  (b−1)²  (c−1)²| =",
    options: [
      "A) 4|a  b  c; a²  b²  c²; 1  1  1|",
      "B) 3|a  b  c; a²  b²  c²; 1  1  1|",
      "C) 2|a  b  c; a²  b²  c²; 1  1  1|",
      "D) None of these"
    ],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-5"
  },

  // ── Q62 ──
  {
    q: "The determinant |11  12  13; 12  13  14; 13  14  15| =",
    options: [
      "A) 1",
      "B) 0",
      "C) −1",
      "D) 67"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-5"
  },

  // ── Q63 ──
  {
    q: "The determinant |x  4  y+z; y  4  z+x; z  4  x+y| =",
    options: [
      "A) 4",
      "B) x + y + z",
      "C) xyz",
      "D) 0"
    ],
    correct: 3,
    topic: "Matrices & Determinants",
    year: "NDA-5"
  },

  // ── Q64 ──
  {
    q: "If U = [2  −3  4], X = [0  2  3], V = [3; 2; 1] and Y = [2; 2; 4], then UV + XY =",
    options: [
      "A) 20",
      "B) [−20]",
      "C) −20",
      "D) [20]"
    ],
    correct: 3,
    topic: "Matrices & Determinants",
    year: "NDA-5"
  },

  // ── Q65 ──
  {
    q: "If A = [0, i; −i, 0], then the value of A^40 is",
    options: [
      "A) [0, 1; 1, 0]",
      "B) [1, 0; 0, 1]",
      "C) [1, 1; 0, 0]",
      "D) [−1, 1; 0, −1]"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-5"
  },

  // ── Q66 ── SETS & RELATIONS ───────────────────────────────────────────────
  {
    q: "If (1, 3), (2, 5) and (3, 3) are three elements of A × B and the total number of elements in A × B is 6, then the remaining elements of A × B are",
    options: [
      "A) (1, 5); (2, 3); (3, 5)",
      "B) (5, 1); (3, 2); (5, 3)",
      "C) (1, 5); (2, 3); (5, 3)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q67 ──
  {
    q: "A = {1, 2, 3} and B = {3, 8}, then (A ∪ B) × (A ∩ B) is",
    options: [
      "A) {(3,1),(3,2),(3,3),(3,8)}",
      "B) {(1,3),(2,3),(3,3),(8,3)}",
      "C) {(1,2),(2,2),(3,3),(8,8)}",
      "D) {(8,3),(8,2),(8,1),(8,8)}"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q68 ──
  {
    q: "If A = {2, 3, 5}, B = {2, 5, 6}, then (A − B) × (A ∩ B) is",
    options: [
      "A) {(3,2),(3,3),(3,5)}",
      "B) {(3,2),(3,5),(3,6)}",
      "C) {(3,2),(3,5)}",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q69 ──
  {
    q: "In a class of 30 pupils, 12 take needle work, 16 take physics and 18 take history. If all the 30 students take at least one subject and no one takes all three, then the number of pupils taking 2 subjects is",
    options: [
      "A) 16",
      "B) 6",
      "C) 8",
      "D) 20"
    ],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-5"
  },

  // ── Q70 ──
  {
    q: "If n(A) = 4, n(B) = 3, n(A × B × C) = 24, then n(C) =",
    options: [
      "A) 288",
      "B) 1",
      "C) 12",
      "D) 17"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q71 ──
  {
    q: "A relation R is defined from {2, 3, 4, 5} to {3, 6, 7, 10} by xRy ⟺ x is relatively prime to y. Then domain of R is",
    options: [
      "A) {2, 3, 5}",
      "B) {3, 5}",
      "C) {2, 3, 4}",
      "D) {2, 3, 4, 5}"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q72 ──
  {
    q: "Let R be a relation on N defined by x + 2y = 8. The domain of R is",
    options: [
      "A) {2, 4, 8}",
      "B) {2, 4, 6, 8}",
      "C) {2, 4, 6}",
      "D) {1, 2, 3, 4}"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q73 ──
  {
    q: "If R = {(x, y) | x, y ∈ Z, x² + y² ≤ 4} is a relation in Z, then domain of R is",
    options: [
      "A) {0, 1, 2}",
      "B) {0, −1, −2}",
      "C) {−2, −1, 0, 1, 2}",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-5"
  },

  // ── Q74 ── DIFFERENTIATION ────────────────────────────────────────────────
  {
    q: "If y = x² + x^(log x), then dy/dx =",
    options: [
      "A) (x² + log x · x^(log x))/x",
      "B) x² + log x · x^(log x)",
      "C) (2(x² + log x · x^(log x)))/x",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q75 ──
  {
    q: "If y = x² + 1/(x² + 1/(x² + ... ∞)), then dy/dx =",
    options: [
      "A) 2xy/(2y − x²)",
      "B) xy/(y + x²)",
      "C) xy/(y − x²)",
      "D) 2xy/(2 + x²/y)"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q76 ── APPLICATIONS OF DERIVATIVES ────────────────────────────────────
  {
    q: "If f(x) = x + 1/x, x > 0, then its greatest value is",
    options: [
      "A) −2",
      "B) 0",
      "C) 3",
      "D) None of these"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q77 ──
  {
    q: "The perimeter of a sector is p. The area of the sector is maximum when its radius is",
    options: [
      "A) √p",
      "B) 1/√p",
      "C) p/2",
      "D) p/4"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q78 ──
  {
    q: "If y = a log x + bx² + x has its extremum value at x = 1 and x = 2, then (a, b) =",
    options: [
      "A) (1, 1/2)",
      "B) (1/2, 2)",
      "C) (2, −1/2)",
      "D) (−2/3, −1/6)"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q79 ──
  {
    q: "In (−4, 4) the function f(x) = ∫₋₁₀ˣ (t⁴ − 4)e^(−4t) dt has",
    options: [
      "A) No extrema",
      "B) One extremum",
      "C) Two extrema",
      "D) Four extrema"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q80 ──
  {
    q: "On [1, e] the greatest value of x² log x is",
    options: [
      "A) e²",
      "B) (1/e) log(1/√e)",
      "C) e² log√e",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-5"
  },

  // ── Q81 ── COORDINATE GEOMETRY ────────────────────────────────────────────
  {
    q: "The following points A(2a, 4a), B(2a, 6a) and C(2a + √3·a, 5a), (a > 0) are the vertices of",
    options: [
      "A) An acute-angled triangle",
      "B) A right-angled triangle",
      "C) An isosceles triangle",
      "D) None of these"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q82 ──
  {
    q: "If the coordinates of the vertices of a triangle be (1, a), (2, b) and (c²/2, 3), then the centroid of the triangle",
    options: [
      "A) Lies at the origin",
      "B) Cannot lie on x-axis",
      "C) Cannot lie on y-axis",
      "D) None of these"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q83 ──
  {
    q: "If the vertices of a triangle be (0, 0), (6, 0) and (6, 8), then its incentre will be",
    options: [
      "A) (2, 1)",
      "B) (1, 2)",
      "C) (4, 2)",
      "D) (2, 4)"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q84 ──
  {
    q: "If the middle points of the sides of a triangle be (−2, 3), (4, −3) and (4, 5), then the centroid of the triangle is",
    options: [
      "A) (5/3, 2)",
      "B) (5/6, 1)",
      "C) (2, 5/3)",
      "D) (1, 5/6)"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q85 ──
  {
    q: "If the vertices P, Q, R of a triangle PQR are rational points, which of the following points of the triangle PQR is (are) always rational point(s)?",
    options: [
      "A) Centroid",
      "B) Incentre",
      "C) Circumcentre",
      "D) Orthocentre"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q86 ──
  {
    q: "The medians AD and BE of a triangle with vertices A(0, b), B(0, 0) and C(a, 0) are perpendicular to each other, if",
    options: [
      "A) a = √2·b",
      "B) a = −√2·b",
      "C) Both (a) and (b)",
      "D) None of these"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q87 ──
  {
    q: "Let PS be the median of the triangle with vertices P(2, 2), Q(6, −1) and R(7, 3). The equation of the line passing through (1, −1) and parallel to PS is",
    options: [
      "A) 2x − 9y − 7 = 0",
      "B) 2x − 9y − 11 = 0",
      "C) 2x + 9y − 11 = 0",
      "D) 2x + 9y + 7 = 0"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q88 ──
  {
    q: "The equation of straight line passing through (−a, 0) and making the triangle with axes of area T is",
    options: [
      "A) 2Tx + a²y + 2aT = 0",
      "B) 2Tx − a²y + 2aT = 0",
      "C) 2Tx − a²y − 2aT = 0",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-5"
  },

  // ── Q89 ── INTEGRAL CALCULUS ──────────────────────────────────────────────
  {
    q: "∫ x⁵/√(1+x³) dx =",
    options: [
      "A) (2/9)(1+x³)^(3/2) + c",
      "B) (2/9)(1+x³)^(3/2) + (2/3)(1+x³)^(1/2) + c",
      "C) (2/9)(1+x³)^(3/2) − (2/3)(1+x³)^(1/2) + c",
      "D) None of these"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-5"
  },

  // ── Q90 ──
  {
    q: "∫ dx/(sin x − cos x + √2) equals",
    options: [
      "A) −(1/√2) tan(x/2 + π/8) + c",
      "B) (1/√2) tan(x/2 + π/8) + c",
      "C) (1/√2) cot(x/2 + π/8) + c",
      "D) −(1/√2) cot(x/2 + π/8) + c"
    ],
    correct: 3,
    topic: "Integral Calculus",
    year: "NDA-5"
  },

  // ── Q91 ── DIFFERENTIAL EQUATIONS ────────────────────────────────────────
  {
    q: "If integrating factor of x(1−x²)dy + (2x²y − y − ax³)dx = 0 is e^(∫Pdx), then P is equal to",
    options: [
      "A) (2x² − ax³)/(x(1−x²))",
      "B) (2x² − 1)",
      "C) (2x² − 1)/ax³",
      "D) (2x² − 1)/(x(1−x²))"
    ],
    correct: 3,
    topic: "Differential Equations",
    year: "NDA-5"
  },

  // ── Q92 ──
  {
    q: "A solution of the differential equation (dy/dx)² − x(dy/dx) + y = 0 is",
    options: [
      "A) y = 2",
      "B) y = 2x",
      "C) y = 2x − 4",
      "D) y = 2x² − 4"
    ],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-5"
  },

  // ── Q93 ──
  {
    q: "The slope of the tangent at (x, y) to a curve passing through (1, π/4) is given by y/x − cos²(y/x), then the equation of the curve is",
    options: [
      "A) y = tan⁻¹[log(e/x)]",
      "B) y = x tan⁻¹[log(x/e)]",
      "C) y = x tan⁻¹[log(e/x)]",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-5"
  },

  // ── Q94 ──
  {
    q: "The equation of family of curves for which the length of the normal is equal to the radius vector is",
    options: [
      "A) y² ± x² = k",
      "B) y ± x = k",
      "C) y² = kx",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-5"
  },

  // ── Q95 ──
  {
    q: "A continuously differentiable function φ(x) in (0, π) satisfying y′ = 1 + y², y(0) = 0 = y(π) is",
    options: [
      "A) tan x",
      "B) x(x − π)",
      "C) (x − π)(1 − eˣ)",
      "D) Not possible"
    ],
    correct: 3,
    topic: "Differential Equations",
    year: "NDA-5"
  },

  // ── Q96 ──
  {
    q: "The solution of the differential equation √(a+x)(dy/dx) + xy = 0 is",
    options: [
      "A) y = Ae^(−2/3(2a−x)√(x+a))",
      "B) y = Ae^(−2/3(a−x)√(x+a))",
      "C) y = Ae^(2/3(2a+x)√(x+a))",
      "D) y = Ae^(−2/3(2a−x)√(x+a))"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-5"
  },

  // ── Q97 ── VECTORS ────────────────────────────────────────────────────────
  {
    q: "If a, b, c are three non-coplanar vectors, then the vector equation r = (1−p−q)a + pb + qc represents a",
    options: [
      "A) Straight line",
      "B) Plane",
      "C) Plane passing through the origin",
      "D) Sphere"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q98 ──
  {
    q: "The vector equation of the line joining the points i − 2j + k and −2j + 3k is",
    options: [
      "A) r = t(i + j + k)",
      "B) r = t₁(i − 2j + k) + t₂(3k − 2j)",
      "C) r = (i − 2j + k) + t(2k − i)",
      "D) r = t(2k − i)"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q99 ──
  {
    q: "The spheres r² + 2u₁·r + 2d₁ = 0 and r² + 2u₂·r + 2d₂ = 0 cut orthogonally, if",
    options: [
      "A) u₁·u₂ = 0",
      "B) u₁ + u₂ = 0",
      "C) u₁·u₂ = d₁ + d₂",
      "D) (u₁ − u₂)·(u₁ + u₂) = d₁² + d₂²"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q100 ──
  {
    q: "A tetrahedron has vertices at O(0,0,0), A(1,2,1), B(2,1,3) and C(−1,1,2). Then the angle between the faces OAB and ABC will be",
    options: [
      "A) cos⁻¹(19/35)",
      "B) cos⁻¹(17/31)",
      "C) 30°",
      "D) 90°"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q101 ──
  {
    q: "Three forces of magnitudes 1, 2, 3 dynes meet in a point and act along diagonals of three adjacent faces of a cube. The resultant force is",
    options: [
      "A) √114 dyne",
      "B) 6 dyne",
      "C) 5 dyne",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q102 ──
  {
    q: "The vectors b and c are in the direction of north-east and north-west respectively and |b| = |c| = 4. The magnitude and direction of the vector d = c − b, are",
    options: [
      "A) 4√2, towards north",
      "B) 4√2, towards west",
      "C) 4, towards east",
      "D) 4, towards south"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q103 ──
  {
    q: "If a, b and c are unit vectors, then |a − b|² + |b − c|² + |c − a|² does not exceed",
    options: [
      "A) 4",
      "B) 9",
      "C) 8",
      "D) 6"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q104 ──
  {
    q: "The vectors AB = 3i + 5j + 4k and AC = 5i − 5j + 2k are the sides of a triangle ABC. The length of the median through A is",
    options: [
      "A) √13 unit",
      "B) 2√5 unit",
      "C) 5 unit",
      "D) √10 unit"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q105 ──
  {
    q: "Let the value of p = (x + 4y)a + (2x + y + 1)b and q = (y − 2x + 2)a + (2x − 3y − 1)b, where a and b are non-collinear vectors. If 3p = 2q, then the value of x and y will be",
    options: [
      "A) −1, 2",
      "B) 2, −1",
      "C) 1, 2",
      "D) 2, 1"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q106 ── INTEGRAL CALCULUS ─────────────────────────────────────────────
  {
    q: "If ∫₀^(t²) xf(x) dx = (2/5)t⁵, t > 0, then f(4/25) =",
    options: [
      "A) 2/5",
      "B) 5/2",
      "C) −2/5",
      "D) None of these"
    ],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-5"
  },

  // ── Q107 ──
  {
    q: "For which of the following values of m, the area of the region bounded by the curve y = x − x² and the line y = mx equals 9/2?",
    options: [
      "A) −4",
      "B) −2",
      "C) 2",
      "D) 4"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-5"
  },

  // ── Q108 ──
  {
    q: "Area enclosed between the curve y²(2a − x) = x³ and line x = 2a above x-axis is",
    options: [
      "A) πa²",
      "B) (3π/2)a²",
      "C) 2πa²",
      "D) 3πa²"
    ],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-5"
  },

  // ── Q109 ── PROBABILITY ───────────────────────────────────────────────────
  {
    q: "If A and B are two independent events, then P(A/B) =",
    options: [
      "A) 0",
      "B) 1",
      "C) P(A)",
      "D) P(B)"
    ],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-5"
  },

  // ── Q110 ──
  {
    q: "If E and F are independent events such that 0 < P(E) < 1 and 0 < P(F) < 1, then",
    options: [
      "A) E and Fᶜ (the complement of F) are independent",
      "B) Eᶜ and Fᶜ are independent",
      "C) P(E/F) + P(Eᶜ/Fᶜ) = 1",
      "D) All of the above"
    ],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-5"
  },

  // ── Q111 ──
  {
    q: "If 4P(A) = 6P(B) = 10P(A ∩ B) = 1, then P(B/A) =",
    options: [
      "A) 2/5",
      "B) 3/5",
      "C) 7/10",
      "D) 19/60"
    ],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-5"
  },

  // ── Q112 ──
  {
    q: "For a biased die, probabilities for faces 1,2,3,4,5,6 to turn up are 0.2, 0.22, 0.11, 0.25, 0.05, 0.17. The die is tossed and you are told that either face 4 or face 5 has turned up. The probability that it is face 4 is",
    options: [
      "A) 1/6",
      "B) 1/4",
      "C) 5/6",
      "D) None of these"
    ],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-5"
  },

  // ── Q113 ──
  {
    q: "If the mean and variance of a binomial variate X are 2 and 1 respectively, then the probability that X takes a value greater than 1, is",
    options: [
      "A) 2/3",
      "B) 4/5",
      "C) 7/8",
      "D) 15/16"
    ],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-5"
  },

  // ── Q114 ──
  {
    q: "At least number of times a fair coin must be tossed so that the probability of getting at least one head is at least 0.8, is",
    options: [
      "A) 7",
      "B) 6",
      "C) 5",
      "D) None of these"
    ],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-5"
  },

  // ── Q115 ── 3D GEOMETRY ───────────────────────────────────────────────────
  {
    q: "A square ABCD of diagonal 2a is folded along the diagonal AC so that the planes DAC and BAC are at right angle. The shortest distance between DC and AB is",
    options: [
      "A) √2·a",
      "B) 2a/√3",
      "C) 2a/√5",
      "D) (√3/2)·a"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q116 ──
  {
    q: "A line with direction cosines proportional to 2, 1, 2 meets each of the lines x = y + a = z and x + a = 2y = 2z. The co-ordinates of each of the points of intersection are given by",
    options: [
      "A) (2a, a, 3a), (2a, a, a)",
      "B) (3a, 2a, 3a), (a, a, a)",
      "C) (3a, 2a, 3a), (a, a, 2a)",
      "D) (3a, 3a, 3a), (a, a, a)"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q117 ──
  {
    q: "The equation of the planes passing through the line of intersection of the planes 3x − y − 4z = 0 and x + 3y + 6 = 0 whose distance from the origin is 1, are",
    options: [
      "A) x − 2y − 2z + 3 = 0, 2x + y − 2z + 3 = 0",
      "B) x − 2y + 2z − 3 = 0, 2x + y + 2z + 3 = 0",
      "C) x + 2y − 2z + 3 = 0, 2x − y − 2z + 3 = 0",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q118 ──
  {
    q: "The co-ordinates of the points A and B are (2, 3, 4) and (−2, 5, −4) respectively. If a point P moves so that PA² − PB² = k where k is a constant, then the locus of P is",
    options: [
      "A) A line",
      "B) A plane",
      "C) A sphere",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q119 ──
  {
    q: "The equation of the plane passing through the points (1, −3, −2) and perpendicular to planes x + 2y + 2z = 5 and 3x + 3y + 2z = 8, is",
    options: [
      "A) 2x − 4y + 3z − 8 = 0",
      "B) 2x + 4y − 3z + 8 = 0",
      "C) 2x + 4y + 3z + 8 = 0",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

  // ── Q120 ──
  {
    q: "The equation of the plane through the intersection of the planes x + 2y + 3z − 4 = 0 and 4x + 3y + 2z − 1 = 0 and passing through the origin will be",
    options: [
      "A) x + y + z = 0",
      "B) 17x + 14y + 11z = 0",
      "C) 7x + 4y + z = 0",
      "D) 17x + 14y + z = 0"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-5"
  },

];


const QUESTION_BANK_6 = [

  // ── Q1 ── DIFFERENTIATION ─────────────────────────────────────────────────
  {
    q: "d/dx [tan⁻¹((cos x − sin x)/(cos x + sin x))] =",
    options: [
      "A) 1/(2(1 + x²))",
      "B) 1/(1 + x²)",
      "C) 1",
      "D) −1"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q2 ──
  {
    q: "If y = (x/2)√(a² + x²) + (a²/2)log(x + √(x² + a²)), then dy/dx =",
    options: [
      "A) √(x² + a²)",
      "B) 1/√(x² + a²)",
      "C) 2√(x² + a²)",
      "D) 2/√(x² + a²)"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q3 ──
  {
    q: "If y = cot⁻¹(cos 2x)^(1/2), then the value of dy/dx at x = π/6 will be",
    options: [
      "A) (2/3)^(1/2)",
      "B) (1/3)^(1/2)",
      "C) (3)^(1/2)",
      "D) (6)^(1/2)"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q4 ──
  {
    q: "If f(x + y) = f(x)·f(y) for all x and y and f(5) = 2, f′(0) = 3, then f′(5) will be",
    options: [
      "A) 2",
      "B) 4",
      "C) 6",
      "D) 8"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q5 ──
  {
    q: "If xe^(xy) = y + sin²x, then at x = 0, dy/dx =",
    options: [
      "A) −1",
      "B) −2",
      "C) 1",
      "D) 2"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q6 ──
  {
    q: "If u(x, y) = y log x + x log y, then uₓuᵧ − uₓ log x − uᵧ log y + log x log y =",
    options: [
      "A) 0",
      "B) −1",
      "C) 1",
      "D) 2"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q7 ──
  {
    q: "If y = f((2x−1)/(x²+1)) and f′(x) = sin x², then dy/dx =",
    options: [
      "A) (6x²−2x+2)/(x²+1)² · sin((2x−1)/(x²+1))²",
      "B) (6x²−2x+2)/(x²+1)² · sin²((2x−1)/(x²+1))",
      "C) (−2x²+2x+2)/(x²+1)² · sin²((2x−1)/(x²+1))",
      "D) (−2x²+2x+2)/(x²+1)² · sin((2x−1)/(x²+1))²"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q8 ── PARABOLA ────────────────────────────────────────────────────────
  {
    q: "The focal distance of a point on the parabola y² = 16x whose ordinate is twice the abscissa, is",
    options: [
      "A) 6",
      "B) 8",
      "C) 10",
      "D) 12"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q9 ──
  {
    q: "The co-ordinates of the extremities of the latus rectum of the parabola 5y² = 4x are",
    options: [
      "A) (1/5, 2/5), (−1/5, 2/5)",
      "B) (1/5, 2/5), (1/5, −2/5)",
      "C) (1/5, 4/5), (1/5, −4/5)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q10 ── ELLIPSE ────────────────────────────────────────────────────────
  {
    q: "The distance between the foci of the ellipse 3x² + 4y² = 48 is",
    options: [
      "A) 2",
      "B) 4",
      "C) 6",
      "D) 8"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q11 ──
  {
    q: "The equation of the ellipse whose vertices are (±5, 0) and foci are (±4, 0) is",
    options: [
      "A) 9x² + 25y² = 225",
      "B) 25x² + 9y² = 225",
      "C) 3x² + 4y² = 192",
      "D) None of these"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q12 ── HYPERBOLA ──────────────────────────────────────────────────────
  {
    q: "If the length of the transverse and conjugate axes of a hyperbola be 8 and 6 respectively, then the difference of focal distances of any point of the hyperbola will be",
    options: [
      "A) 8",
      "B) 6",
      "C) 14",
      "D) 2"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q13 ──
  {
    q: "If (0, ±4) and (0, ±2) be the foci and vertices of a hyperbola, then its equation is",
    options: [
      "A) x²/4 − y²/12 = 1",
      "B) x²/12 − y²/4 = 1",
      "C) y²/4 − x²/12 = 1",
      "D) y²/12 − x²/4 = 1"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q14 ── BINOMIAL THEOREM ───────────────────────────────────────────────
  {
    q: "The value of C(30,0)·C(30,10) − C(30,1)·C(30,11) + C(30,2)·C(30,12) − ... + C(30,20)·C(30,30) =",
    options: [
      "A) ⁶⁰C₂₀",
      "B) ³⁰C₁₀",
      "C) ⁶⁰C₃₀",
      "D) ⁴⁰C₃₀"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q15 ──
  {
    q: "Middle term in the expansion of (1 + 3x + 3x² + x³)⁶ is",
    options: [
      "A) 4th",
      "B) 3rd",
      "C) 10th",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q16 ── SETS & RELATIONS ───────────────────────────────────────────────
  {
    q: "Let A = {a, b, c} and B = {1, 2}. Consider a relation R defined from set A to set B. Then R is equal to set",
    options: [
      "A) A",
      "B) B",
      "C) A × B",
      "D) B × A"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q17 ──
  {
    q: "Let n(A) = n. Then the number of all relations on A is",
    options: [
      "A) 2ⁿ",
      "B) 2^(n!)",
      "C) 2^(n²)",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q18 ──
  {
    q: "If R is a relation from a finite set A having m elements to a finite set B having n elements, then the number of relations from A to B is",
    options: [
      "A) 2^(mn)",
      "B) 2^(mn) − 1",
      "C) 2mn",
      "D) mⁿ"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q19 ──
  {
    q: "Let R be a reflexive relation on a finite set A having n-elements, and let there be m ordered pairs in R. Then",
    options: [
      "A) m ≥ n",
      "B) m ≤ n",
      "C) m = n",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q20 ──
  {
    q: "The relation R defined on the set A = {1, 2, 3, 4, 5} by R = {(x, y) : |x² − y²| < 16} is given by",
    options: [
      "A) {(1,1),(2,1),(3,1),(4,1),(2,3)}",
      "B) {(2,2),(3,2),(4,2),(2,4)}",
      "C) {(3,3),(3,4),(5,4),(4,3),(3,1)}",
      "D) None of these"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q21 ──
  {
    q: "If the set A has p elements, B has q elements, then the number of elements in A × B is",
    options: [
      "A) p + q",
      "B) p + q + 1",
      "C) pq",
      "D) 2p"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q22 ──
  {
    q: "If A = {a,b}, B = {c,d}, C = {d,e}, then {(a,c),(a,d),(a,e),(b,c),(b,d),(b,e)} is equal to",
    options: [
      "A) A ∩ (B ∪ C)",
      "B) A ∪ (B ∩ C)",
      "C) A × (B ∪ C)",
      "D) A × (B ∩ C)"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q23 ──
  {
    q: "If P, Q and R are subsets of a set A, then R × (Pᶜ ∪ Qᶜ)ᶜ =",
    options: [
      "A) (R × P) ∩ (R × Q)",
      "B) (R × Q) ∩ (R × P)",
      "C) (R × P) ∪ (R × Q)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q24 ── PERMUTATIONS & COMBINATIONS ────────────────────────────────────
  {
    q: "The total number of different combinations of one or more letters which can be made from the letters of the word 'MISSISSIPPI' is",
    options: [
      "A) 150",
      "B) 148",
      "C) 149",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q25 ──
  {
    q: "A person goes in for an examination in which there are four papers with a maximum of m marks from each paper. The number of ways in which one can get 2m marks is",
    options: [
      "A) ²ᵐ⁺³C₃",
      "B) (1/3)(m+1)(2m² + 4m + 1)",
      "C) (1/3)(m+1)(2m² + 4m + 3)",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q26 ── QUADRATICS ─────────────────────────────────────────────────────
  {
    q: "If α, β be the roots of x² + px + q = 0 and α+h, β+h are the roots of x² + rx + s = 0, then",
    options: [
      "A) p/r = q/s",
      "B) 2h = (p/q + r/s)",
      "C) p² − 4q = r² − 4s",
      "D) pr² = qs²"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q27 ──
  {
    q: "If x² + px + q = 0 is the quadratic equation whose roots are a − 2 and b − 2 where a and b are the roots of x² − 3x + 1 = 0, then",
    options: [
      "A) p = 1, q = 5",
      "B) p = 1, q = −5",
      "C) p = −1, q = 1",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q28 ──
  {
    q: "The value of a for which one root of the quadratic equation (a²−5a+3)x² + (3a−1)x + 2 = 0 is twice as large as the other, is",
    options: [
      "A) 2/3",
      "B) −2/3",
      "C) 1/3",
      "D) −1/3"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q29 ──
  {
    q: "If a, b, c are in GP, then the equations ax² + 2bx + c = 0 and dx² + 2ex + f = 0 have a common root if d/a, e/b, f/c are in",
    options: [
      "A) A.P.",
      "B) G.P.",
      "C) H.P.",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q30 ──
  {
    q: "The value of a for which the equations x² − 3x + a = 0 and x² + ax − 3 = 0 have a common root is",
    options: [
      "A) 3",
      "B) 1",
      "C) −2",
      "D) 2"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q31 ──
  {
    q: "If (x + 1) is a factor of x⁴ − (p+3)x³ + (3p−5)x² + (2p−7)x + 6, then p =",
    options: [
      "A) 4",
      "B) 2",
      "C) 1",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q32 ──
  {
    q: "The roots of the equation 4x⁴ − 24x³ + 57x² + 18x − 45 = 0, if one of them is 3 + i√6, are",
    options: [
      "A) 3 − i√6, ±√(3/2)",
      "B) 3 − i√6, ±3/√2",
      "C) 3 − i√6, ±√3/2",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q33 ──
  {
    q: "The values of a for which 2x² − 2(2a+1)x + a(a+1) = 0 may have one root less than a and other root greater than a are given by",
    options: [
      "A) 1 > a > 0",
      "B) −1 < a < 0",
      "C) a ≥ 0",
      "D) a > 0 or a < −1"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q34 ──
  {
    q: "Let a, b, c be real numbers with a ≠ 0. If α is a root of a²x² + bx + c = 0, β is a root of a²x² − bx − c = 0 and 0 < α < β, then the equation a²x² + 2bx + 2c = 0 has a root γ that always satisfies",
    options: [
      "A) γ = (α + β)/2",
      "B) γ = α + β/2",
      "C) γ = α",
      "D) α < γ < β"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q35 ── DIFFERENTIAL EQUATIONS ────────────────────────────────────────
  {
    q: "The solution of the differential equation x(d²y/dx²) = 1, given that y = 1, dy/dx = 0 when x = 1, is",
    options: [
      "A) y = x log x + x + 2",
      "B) y = x log x − x + 2",
      "C) y = x log x + x",
      "D) y = x log x − x"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-6"
  },

  // ── Q36 ──
  {
    q: "The solution of the differential equation d²y/dx² = −1/x² is",
    options: [
      "A) y = log x + c₁x + c₂",
      "B) y = −log x + c₁x + c₂",
      "C) y = −1/x + c₁x + c₂",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-6"
  },

  // ── Q37 ──
  {
    q: "The solution of the differential equation cos²x(d²y/dx²) = 1 is",
    options: [
      "A) y = log cos x + cx",
      "B) y = log sec x + c₁x + c₂",
      "C) y = log sec x − c₁x + c₂",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-6"
  },

  // ── Q38 ──
  {
    q: "The solution of d²y/dx² = sec²x + xe^x is",
    options: [
      "A) y = log(sec x) + (x−2)eˣ + c₁x + c₂",
      "B) y = log(sec x) + (x+2)eˣ + c₁x + c₂",
      "C) y = log(sec x) − (x+2)eˣ + c₁x + c₂",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-6"
  },

  // ── Q39 ──
  {
    q: "If d²y/dx² = 0, then",
    options: [
      "A) y = ax + b",
      "B) y² = ax + b",
      "C) y = log x",
      "D) y = eˣ + c"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-6"
  },

  // ── Q40 ──
  {
    q: "If d²y/dx² + sin x = 0, then solution of the differential equation is",
    options: [
      "A) sin x + c₁x + c₂",
      "B) cos x + c₁x + c₂",
      "C) tan x + c₁x + c₂",
      "D) log sin x + c₁x + c₂"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-6"
  },

  // ── Q41 ── VECTOR ALGEBRA ─────────────────────────────────────────────────
  {
    q: "If P and Q be the middle points of the sides BC and CD of the parallelogram ABCD, then AP⃗ + AQ⃗ =",
    options: [
      "A) AC⃗",
      "B) (1/2)AC⃗",
      "C) (2/3)AC⃗",
      "D) (3/2)AC⃗"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q42 ──
  {
    q: "P is a point on the side BC of the △ABC and Q is a point such that PQ⃗ is the resultant of AP⃗, PB⃗, PC⃗. Then ABQC is a",
    options: [
      "A) Square",
      "B) Rectangle",
      "C) Parallelogram",
      "D) Trapezium"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q43 ──
  {
    q: "In the figure, a vector x satisfies the equation x − w = v. Then x =",
    options: [
      "A) 2a + b + c",
      "B) a + 2b + c",
      "C) a + b + 2c",
      "D) a + b + c"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q44 ──
  {
    q: "A vector coplanar with the non-collinear vectors a and b is",
    options: [
      "A) a × b",
      "B) a + b",
      "C) a · b",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q45 ──
  {
    q: "If ABCD is a parallelogram, AB⃗ = 2i + 4j − 5k and AD⃗ = i + 2j + 3k, then the unit vector in the direction of BD⃗ is",
    options: [
      "A) (1/√69)(i + 2j − 8k)",
      "B) (1/69)(i + 2j − 8k)",
      "C) (1/√69)(−i − 2j + 8k)",
      "D) (1/√69)(−i + 2j + 8k)"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q46 ──
  {
    q: "a, b, c are three vectors, such that a + b + c = 0, |a| = 1, |b| = 2, |c| = 3, then a·b + b·c + c·a is equal to",
    options: [
      "A) 0",
      "B) −7",
      "C) 7",
      "D) 1"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q47 ──
  {
    q: "A unit vector which is coplanar to vector i + j + 2k and i + 2j + k and perpendicular to i + j + k, is",
    options: [
      "A) (i − j)/√2",
      "B) ±(j − k)/√2",
      "C) (k − i)/√2",
      "D) (i + j + k)/√3"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q48 ──
  {
    q: "If |a| = 3, |b| = 4 then a value of λ for which a + λb is perpendicular to a − λb is",
    options: [
      "A) 9/16",
      "B) 3/4",
      "C) 3/2",
      "D) 4/3"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q49 ──
  {
    q: "a, b and c are three vectors with magnitude |a| = 4, |b| = 4, |c| = 2 and such that a is perpendicular to (b + c), b is perpendicular to (c + a) and c is perpendicular to (a + b). It follows that |a + b + c| is equal to",
    options: [
      "A) 9",
      "B) 6",
      "C) 5",
      "D) 4"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q50 ── PROBABILITY ────────────────────────────────────────────────────
  {
    q: "A rifleman is firing at a distant target and has only 10% chance of hitting it. The minimum number of rounds he must fire in order to have 50% chance of hitting it at least once is",
    options: [
      "A) 7",
      "B) 8",
      "C) 9",
      "D) 6"
    ],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-6"
  },

  // ── Q51 ──
  {
    q: "If the integers m and n are chosen at random between 1 and 100, then the probability that a number of the form 7ᵐ + 7ⁿ is divisible by 5 equals",
    options: [
      "A) 1/4",
      "B) 1/7",
      "C) 1/8",
      "D) 1/49"
    ],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-6"
  },

  // ── Q52 ──
  {
    q: "There are four machines and it is known that exactly two of them are faulty. They are tested, one by one, in a random order till both the faulty machines are identified. Then the probability that only two tests are needed is",
    options: [
      "A) 1/3",
      "B) 1/6",
      "C) 1/2",
      "D) 1/4"
    ],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-6"
  },

  // ── Q53 ──
  {
    q: "Two persons A and B take turns in throwing a pair of dice. The first person to throw 9 from both dice will be awarded the prize. If A throws first, then the probability that B wins the game is",
    options: [
      "A) 9/17",
      "B) 8/17",
      "C) 8/9",
      "D) 1/9"
    ],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-6"
  },

  // ── Q54 ──
  {
    q: "In four schools B₁, B₂, B₃, B₄ the percentage of girl students is 12, 20, 13, 17 respectively. From a school selected at random, one student is picked up at random and it is found that the student is a girl. The probability that the school selected is B₂ is",
    options: [
      "A) 6/31",
      "B) 10/31",
      "C) 13/62",
      "D) 17/62"
    ],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-6"
  },

  // ── Q55 ──
  {
    q: "Probability that a student will succeed in IIT entrance test is 0.2 and that he will succeed in Roorkee entrance test is 0.5. If the probability that he will be successful at both places is 0.3, then the probability that he does not succeed at both the places is",
    options: [
      "A) 0.4",
      "B) 0.3",
      "C) 0.2",
      "D) 0.6"
    ],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-6"
  },

  // ── Q56 ── 3D GEOMETRY ────────────────────────────────────────────────────
  {
    q: "If x co-ordinate of a point P of line joining the points Q(2, 2, 1) and R(5, 2, −2) is 4, then the z-coordinate of P is",
    options: [
      "A) −2",
      "B) −1",
      "C) 1",
      "D) 2"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q57 ──
  {
    q: "The points A(5, −1, 1), B(7, 4, 7), C(1, −6, 10) and D(−1, 3, 4) are vertices of a",
    options: [
      "A) Square",
      "B) Rhombus",
      "C) Rectangle",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q58 ──
  {
    q: "The distance of the point (2, 3, 4) from the line 1 − x = y/2 = (1/3)(1 + z) is",
    options: [
      "A) (1/7)√35",
      "B) (4/7)√35",
      "C) (2/7)√35",
      "D) (3/7)√35"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q59 ──
  {
    q: "The angle between the straight lines (x−2)/2 = (y−1)/5 = (z+3)/(−3) and (x+1)/(−1) = (y−4)/8 = (z−5)/4 is",
    options: [
      "A) cos⁻¹(13/(9√38))",
      "B) cos⁻¹(26/(9√38))",
      "C) cos⁻¹(4/√38)",
      "D) cos⁻¹(2√2/√19)"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q60 ──
  {
    q: "The distance of the plane 6x − 3y + 2z − 14 = 0 from the origin is",
    options: [
      "A) 2",
      "B) 1",
      "C) 14",
      "D) 8"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q61 ──
  {
    q: "The value of aa′ + bb′ + cc′ being negative, the origin will lie in the acute angle between the planes ax + by + cz + d = 0 and a′x + b′y + c′z + d′ = 0, if",
    options: [
      "A) a = a′ = 0",
      "B) d and d′ are of same sign",
      "C) d and d′ are of opposite sign",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-6"
  },

  // ── Q62 ── COMPLEX NUMBERS ────────────────────────────────────────────────
  {
    q: "If a = cos(2π/7) + i sin(2π/7), then the quadratic equation whose roots are α = a + a² + a⁴ and β = a³ + a⁵ + a⁶ is",
    options: [
      "A) x² − x + 2 = 0",
      "B) x² + x − 2 = 0",
      "C) x² − x − 2 = 0",
      "D) x² + x + 2 = 0"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q63 ──
  {
    q: "Let z₁ and z₂ be nth roots of unity which are ends of a line segment that subtend a right angle at the origin. Then n must be of the form",
    options: [
      "A) 4k + 1",
      "B) 4k + 2",
      "C) 4k + 3",
      "D) 4k"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q64 ──
  {
    q: "Let ω be an imaginary cube root of unity then the value of 2(ω+1)(ω²+1) + 3(2ω+1)(2ω²+1) + ... + (n+1)(nω+1)(nω²+1) is",
    options: [
      "A) [n(n+1)/2]² + n",
      "B) [n(n+1)/2]²",
      "C) [n(n+1)/2]² − n",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q65 ──
  {
    q: "ω is an imaginary cube root of unity. If (1 + ω²)ᵐ = (1 + ω⁴)ᵐ, then least positive integral value of m is",
    options: [
      "A) 6",
      "B) 5",
      "C) 4",
      "D) 3"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q66 ── SEQUENCES & SERIES ─────────────────────────────────────────────
  {
    q: "If aˣ = bʸ = cᶻ and a, b, c are in GP, then x, y, z are in",
    options: [
      "A) A.P.",
      "B) G.P.",
      "C) H.P.",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q67 ──
  {
    q: "If G₁ and G₂ are two geometric means and A the arithmetic mean inserted between two numbers, then the value of G₁²/G₂ + G₂²/G₁ is",
    options: [
      "A) A/2",
      "B) A",
      "C) 2A",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q68 ──
  {
    q: "If log(x + z) + log(x + z − 2y) = 2log(x − z), then x, y, z are in",
    options: [
      "A) H.P.",
      "B) G.P.",
      "C) A.P.",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q69 ── HEIGHTS & DISTANCES ────────────────────────────────────────────
  {
    q: "20 metre high flag pole is fixed on a 80 metre high pillar, 50 metre away from it, on a point on the base of pillar the flag pole makes an angle α, then the value of tan α is",
    options: [
      "A) 2/11",
      "B) 2/21",
      "C) 21/2",
      "D) 21/4"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q70 ──
  {
    q: "A tower subtends angles α, 2α, 3α respectively at points A, B and C all lying on a horizontal line through the foot of the tower. Then AB/BC =",
    options: [
      "A) sin 3α/sin 2α",
      "B) 1 + 2cos 2α",
      "C) 2 + cos 3α",
      "D) sin 2α/sin α"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q71 ── TRIGONOMETRIC EQUATIONS ────────────────────────────────────────
  {
    q: "The equation sin x + sin y + sin z = −3 for 0 ≤ x ≤ 2π, 0 ≤ y ≤ 2π, 0 ≤ z ≤ 2π, has",
    options: [
      "A) One solution",
      "B) Two sets of solutions",
      "C) Four sets of solutions",
      "D) No solution"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q72 ──
  {
    q: "If sin 2θ = cos θ, 0 < θ < π, then the possible values of θ are",
    options: [
      "A) 90°, 60°, 30°",
      "B) 90°, 150°, 60°",
      "C) 90°, 45°, 150°",
      "D) 90°, 30°, 150°"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q73 ──
  {
    q: "If 2sin²θ = 3cos θ, where 0 ≤ θ ≤ 2π, then θ =",
    options: [
      "A) π/6, 7π/6",
      "B) π/3, 5π/3",
      "C) π/3, 7π/3",
      "D) None of these"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q74 ──
  {
    q: "If cos 6θ + cos 4θ + cos 2θ + 1 = 0, where 0° < θ < 180°, then θ =",
    options: [
      "A) 30°, 45°",
      "B) 45°, 90°",
      "C) 135°, 150°",
      "D) 30°, 45°, 90°, 135°, 150°"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q75 ──
  {
    q: "Values of θ (0° < θ < 360°) satisfying cosec θ + 2 = 0 are",
    options: [
      "A) 210°, 300°",
      "B) 240°, 300°",
      "C) 210°, 240°",
      "D) 210°, 330°"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q76 ── PROPERTIES OF TRIANGLES ────────────────────────────────────────
  {
    q: "In a △ABC, b = 2, C = 60°, c = √6, then a =",
    options: [
      "A) √3 − 1",
      "B) √3",
      "C) √3 + 1",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q77 ──
  {
    q: "In a △ABC, a = 5, b = 4 and cos(A − B) = 31/32, then side c is equal to",
    options: [
      "A) 6",
      "B) 7",
      "C) 9",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q78 ──
  {
    q: "In a △ABC, if A = 30°, b = 2, c = √3 + 1, then (C − B)/2 =",
    options: [
      "A) 15°",
      "B) 30°",
      "C) 45°",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q79 ──
  {
    q: "The smallest angle of the triangle whose sides are 6 + √12, √48, √24 is",
    options: [
      "A) π/3",
      "B) π/4",
      "C) π/6",
      "D) None of these"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q80 ──
  {
    q: "If A = 30°, c = 7√3 and C = 90° in △ABC, then a =",
    options: [
      "A) 7√3",
      "B) 7√3/2",
      "C) 7/2",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q81 ── APPLICATIONS OF DERIVATIVES ────────────────────────────────────
  {
    q: "The maximum value of exp(2 + √3 cos x + sin x) is",
    options: [
      "A) exp(2)",
      "B) exp(2 − √3)",
      "C) exp(4)",
      "D) 1"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q82 ──
  {
    q: "If the function f(x) = 2x³ − 9ax² + 12a²x + 1, where a > 0 attains its maximum and minimum at p and q respectively such that p² = q, then a equals",
    options: [
      "A) 3",
      "B) 1",
      "C) 2",
      "D) 1/2"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q83 ──
  {
    q: "The function f(x) = ln(π + x)/ln(e + x) is",
    options: [
      "A) Increasing on [0, ∞)",
      "B) Decreasing on [0, ∞)",
      "C) Decreasing on [0, π/e) and increasing on [π/e, ∞)",
      "D) Increasing on [0, π/e) and decreasing on [π/e, ∞)"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q84 ── CIRCLES ────────────────────────────────────────────────────────
  {
    q: "The equation to a circle whose centre lies at the point (−2, 1) and which touches the line 3x − 2y − 6 = 0 at (4, 3), is",
    options: [
      "A) x² + y² + 4x − 2y − 35 = 0",
      "B) x² + y² − 4x + 2y + 35 = 0",
      "C) x² + y² + 4x + 2y + 35 = 0",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q85 ──
  {
    q: "The equation of a circle passing through the point (4, 5) and having the centre at (2, 2) is",
    options: [
      "A) x² + y² + 4x + 4y − 5 = 0",
      "B) x² + y² − 4x − 4y − 5 = 0",
      "C) x² + y² − 4x = 13",
      "D) x² + y² − 4x − 4y + 5 = 0"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q86 ── STATICS ────────────────────────────────────────────────────────
  {
    q: "Two forces P and Q acting parallel to the length and base of an inclined plane respectively would each of them singly support a weight W on the plane, then 1/P² − 1/Q² =",
    options: [
      "A) 1/W²",
      "B) 2/W²",
      "C) 3/W²",
      "D) None of these"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-6"
  },

  // ── Q87 ──
  {
    q: "A string ABC has its extremities tied to two fixed points A and B in the same horizontal line. If a weight W is knotted at a given point C, then the tension in the portion CA is (where a, b, c are the sides and Δ is the area of triangle ABC)",
    options: [
      "A) Wb(a² + b² + c²)/(4cΔ)",
      "B) Wb(b² + c² − a²)/(4cΔ)",
      "C) Wb(c² + a² − b²)/(4cΔ)",
      "D) Wb(a² + b² − c²)/(4cΔ)"
    ],
    correct: 2,
    topic: "Others",
    year: "NDA-6"
  },

  // ── Q88 ──
  {
    q: "The resultant of three equal like parallel forces acting at the vertices of a triangle act at its",
    options: [
      "A) Incentre",
      "B) Circumcentre",
      "C) Orthocentre",
      "D) Centroid"
    ],
    correct: 3,
    topic: "Others",
    year: "NDA-6"
  },

  // ── Q89 ──
  {
    q: "If the forces acting along the sides of a triangle, taken in order, are equivalent to a couple, then the forces are",
    options: [
      "A) Equal",
      "B) Proportional to sides of triangle",
      "C) In equilibrium",
      "D) In arithmetic progression"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-6"
  },

  // ── Q90 ──
  {
    q: "If two like parallel forces of P/Q Newton and Q/P Newton have a resultant of 2 Newton, then",
    options: [
      "A) P = Q",
      "B) P = 2Q",
      "C) 2P = Q",
      "D) None of these"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-6"
  },

  // ── Q91 ──
  {
    q: "A force of 35 kg is required to pull a block of wood weighing 140 kg on a rough horizontal surface. The coefficient of friction is",
    options: [
      "A) 1",
      "B) 0",
      "C) 4",
      "D) 1/4"
    ],
    correct: 3,
    topic: "Others",
    year: "NDA-6"
  },

  // ── Q92 ──
  {
    q: "A uniform ladder rests in limiting equilibrium, its lower end on a rough horizontal plane and its upper end against a smooth vertical wall. If θ is the angle of inclination of the ladder to the vertical wall and μ is the coefficient of friction, then tan θ is equal to",
    options: [
      "A) μ",
      "B) 2μ",
      "C) 3μ/2",
      "D) μ + 1"
    ],
    correct: 1,
    topic: "Others",
    year: "NDA-6"
  },

  // ── Q93 ── INVERSE TRIG ───────────────────────────────────────────────────
  {
    q: "sin{sin⁻¹(1/2) + cos⁻¹(1/2)} =",
    options: [
      "A) 0",
      "B) −1",
      "C) 2",
      "D) 1"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q94 ──
  {
    q: "sin⁻¹(4/5) + 2tan⁻¹(1/3) =",
    options: [
      "A) π/2",
      "B) π/3",
      "C) π/4",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q95 ──
  {
    q: "sin⁻¹ x + cos⁻¹ x is equal to",
    options: [
      "A) π/4",
      "B) π/2",
      "C) −1",
      "D) 1"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-6"
  },

  // ── Q96 ── FUNCTIONS ──────────────────────────────────────────────────────
  {
    q: "The range of f(x) = cos 2x − sin 2x contains the set",
    options: [
      "A) [2, 4]",
      "B) [−1, 1]",
      "C) [−2, 2]",
      "D) [−4, 4]"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q97 ──
  {
    q: "Range of the function 1/(2 − sin 3x) is",
    options: [
      "A) [1, 3]",
      "B) [1/3, 1]",
      "C) (1, 3)",
      "D) (1/3, 1)"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-6"
  },

  // ── Q98 ── LIMITS ─────────────────────────────────────────────────────────
  {
    q: "lim(x→0) (3 sin x − sin 3x)/x³ =",
    options: [
      "A) 4",
      "B) −4",
      "C) 1/4",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q99 ──
  {
    q: "lim(x→0) x³/sin²x =",
    options: [
      "A) 0",
      "B) 1/3",
      "C) 3",
      "D) 1/2"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q100 ──
  {
    q: "Which of the following statements is true?",
    options: [
      "A) A continuous function is an increasing function",
      "B) An increasing function is continuous",
      "C) A continuous function is differentiable",
      "D) A differentiable function is continuous"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q101 ──
  {
    q: "The function f(x) = (2x² + 7)/(x³ + 3x² − x − 3) is discontinuous for",
    options: [
      "A) x = 1 only",
      "B) x = 1 and x = −1 only",
      "C) x = 1, x = −1, x = −3 only",
      "D) x = 1, x = −1, x = −3 and other values of x"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q102 ──
  {
    q: "Let f(x) = {xᵖ sin(1/x), x ≠ 0 ; 0, x = 0}, then f(x) is continuous but not differentiable at x = 0 if",
    options: [
      "A) 0 < p ≤ 1",
      "B) 1 ≤ p < ∞",
      "C) −∞ < p < 0",
      "D) p = 0"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-6"
  },

  // ── Q103 ── STRAIGHT LINES ────────────────────────────────────────────────
  {
    q: "A line 4x + y = 1 passes through the point A(2, −7) and meets the line BC whose equation is 3x − 4y + 1 = 0 at the point B. The equation to the line AC so that AB = AC, is",
    options: [
      "A) 52x + 89y + 519 = 0",
      "B) 52x + 89y − 519 = 0",
      "C) 89x + 52y + 519 = 0",
      "D) 89x + 52y − 519 = 0"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q104 ──
  {
    q: "In what direction a line be drawn through the point (1, 2) so that its point of intersection with the line x + y = 4 is at a distance √6/3 from the given point?",
    options: [
      "A) 30°",
      "B) 45°",
      "C) 60°",
      "D) 75°"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q105 ──
  {
    q: "If straight lines ax + by + p = 0 and x cos α + y sin α − p = 0 include an angle π/4 between them and meet the straight line x sin α − y cos α = 0 in the same point, then the value of a² + b² is equal to",
    options: [
      "A) 1",
      "B) 2",
      "C) 3",
      "D) 4"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q106 ── MATRICES & DETERMINANTS ──────────────────────────────────────
  {
    q: "In a skew symmetric matrix, the diagonal elements are all",
    options: [
      "A) Different from each other",
      "B) Zero",
      "C) One",
      "D) None of these"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-6"
  },

  // ── Q107 ──
  {
    q: "If M = [1, 2; 2, 3] and M² − λM − I₂ = 0, then λ =",
    options: [
      "A) −2",
      "B) 2",
      "C) −4",
      "D) 4"
    ],
    correct: 3,
    topic: "Matrices & Determinants",
    year: "NDA-6"
  },

  // ── Q108 ──
  {
    q: "If A = [cos α, −sin α; sin α, cos α] and B = [cos β, −sin β; sin β, cos β], then the correct relation is",
    options: [
      "A) A² = B²",
      "B) A + B = B + A",
      "C) AB = BA",
      "D) None of these"
    ],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-6"
  },

  // ── Q109 ──
  {
    q: "The values of x in the following determinant equation |a+x, a−x, a−x; a−x, a+x, a−x; a−x, a−x, a+x| = 0 are",
    options: [
      "A) x = 0, x = 4a",
      "B) x = 0, x = a",
      "C) x = 0, x = 2a",
      "D) x = 0, x = 3a"
    ],
    correct: 3,
    topic: "Matrices & Determinants",
    year: "NDA-6"
  },

  // ── Q110 ──
  {
    q: "If |x−1, 3, 0; 2, x−3, 4; 3, 5, 6| = 0, then x =",
    options: [
      "A) 0",
      "B) 2",
      "C) 3",
      "D) 1"
    ],
    correct: 3,
    topic: "Matrices & Determinants",
    year: "NDA-6"
  },

  // ── Q111 ── LOCUS ─────────────────────────────────────────────────────────
  {
    q: "The locus of a point whose difference of distance from points (3, 0) and (−3, 0) is 4, is",
    options: [
      "A) x²/4 − y²/5 = 1",
      "B) x²/5 − y²/4 = 1",
      "C) x²/2 − y²/3 = 1",
      "D) x²/3 − y²/2 = 1"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q112 ──
  {
    q: "Locus of centroid of the triangle whose vertices are (a cos t, a sin t), (b sin t, −b cos t) and (1, 0), where t is a parameter, is",
    options: [
      "A) (3x − 1)² + (3y)² = a² − b²",
      "B) (3x − 1)² + (3y)² = a² + b²",
      "C) (3x + 1)² + (3y)² = a² + b²",
      "D) (3x + 1)² + (3y)² = a² − b²"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q113 ──
  {
    q: "If the distance of any point P from the point A(a+b, a−b) and B(a−b, a+b) are equal, then the locus of P is",
    options: [
      "A) x − y = 0",
      "B) ax + by = 0",
      "C) bx − ay = 0",
      "D) x + y = 0"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q114 ──
  {
    q: "What is the equation of the locus of a point which moves such that 4 times its distance from the x-axis is the square of its distance from the origin?",
    options: [
      "A) x² + y² − 4y = 0",
      "B) x² + y² − 4|y| = 0",
      "C) x² + y² − 4x = 0",
      "D) x² + y² − 4|x| = 0"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q115 ──
  {
    q: "Let P be the point (1, 0) and Q a point of the locus y² = 8x. The locus of mid point of PQ is",
    options: [
      "A) x² + 4y + 2 = 0",
      "B) x² − 4y + 2 = 0",
      "C) y² − 4x + 2 = 0",
      "D) y² + 4x + 2 = 0"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-6"
  },

  // ── Q116 ── INTEGRAL CALCULUS ─────────────────────────────────────────────
  {
    q: "The value of ∫ x³/√(1 + x⁴) dx is",
    options: [
      "A) (1 + x⁴)^(1/2) + c",
      "B) −(1 + x⁴)^(1/2) + c",
      "C) (1/2)(1 + x⁴)^(1/2) + c",
      "D) −(1/2)(1 + x⁴)^(1/2) + c"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-6"
  },

  // ── Q117 ──
  {
    q: "What is the value of the integral I = ∫ dx/((1 + eˣ)(1 + e⁻ˣ))?",
    options: [
      "A) −1/(1 + eˣ)",
      "B) eˣ/(1 + eˣ)",
      "C) 1/(1 + eˣ)",
      "D) None of these"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-6"
  },

  // ── Q118 ──
  {
    q: "The area bounded by the curves y = |x| − 1 and y = −|x| + 1 is",
    options: [
      "A) 1",
      "B) 2",
      "C) 2√2",
      "D) 4"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-6"
  },

  // ── Q119 ──
  {
    q: "The volume of spherical cap of height h cut off from a sphere of radius a is equal to",
    options: [
      "A) (π/3)h²(3a − h)",
      "B) π(a − h)(2a² − h² − ah)",
      "C) (4π/3)h³",
      "D) None of these"
    ],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-6"
  },

  // ── Q120 ──
  {
    q: "∫₋π^π 2x(1 + sin x)/(1 + cos²x) dx is",
    options: [
      "A) π²/4",
      "B) π²",
      "C) 0",
      "D) π/2"
    ],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-6"
  },

];

const QUESTION_BANK_7 = [

  // ── Q1 ── SETS ────────────────────────────────────────────────────────────
  {
    q: "Given the sets A = {1,2,3}, B = {3,4}, C = {4,5,6}, then A ∪ (B ∩ C) is",
    options: ["A) {3}", "B) {1,2,3,4}", "C) {1,2,4,5}", "D) {1,2,3,4,5,6}"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If A and B are any two sets, then A ∪ (A ∩ B) is equal to",
    options: ["A) A", "B) B", "C) Aᶜ", "D) Bᶜ"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If A and B are two given sets, then A ∩ (A ∩ B)ᶜ is equal to",
    options: ["A) A", "B) B", "C) ϕ", "D) A ∩ Bᶜ"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If the sets A and B are defined as A = {(x,y): y = 1/x, 0 ≠ x ∈ R} and B = {(x,y): y = −x, x ∈ R}, then",
    options: ["A) A ∩ B = A", "B) A ∩ B = B", "C) A ∩ B = ϕ", "D) None of these"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "Let A = [x : x ∈ R, |x| < 1]; B = [x : x ∈ R, |x−1| ≥ 1] and A ∪ B = R − D, then the set D is",
    options: ["A) [x : 1 < x ≤ 2]", "B) [x : 1 ≤ x < 2]", "C) [x : 1 ≤ x ≤ 2]", "D) None of these"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-7"
  },

  // ── Q6 ── RELATIONS ───────────────────────────────────────────────────────
  {
    q: "Let R be a reflexive relation on a set A and I be the identity relation on A. Then",
    options: ["A) R ⊂ I", "B) I ⊂ R", "C) R = I", "D) None of these"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "Let A = {1,2,3,4} and R = {(1,1),(2,2),(3,3),(4,4),(1,2),(2,1),(3,1),(1,3)}. Then R is",
    options: ["A) Reflexive", "B) Symmetric", "C) Transitive", "D) An equivalence relation"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "An integer m is said to be related to another integer n if m is a multiple of n. Then the relation is",
    options: [
      "A) Reflexive and symmetric",
      "B) Reflexive and transitive",
      "C) Symmetric and transitive",
      "D) Equivalence relation"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-7"
  },

  // ── Q9 ── BINOMIAL THEOREM ────────────────────────────────────────────────
  {
    q: "If the coefficient of x⁷ in (ax² + 1/(bx))¹¹ is equal to the coefficient of x⁻⁷ in (ax − 1/(bx²))¹¹, then ab =",
    options: ["A) 1", "B) 1/2", "C) 2", "D) 3"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If the coefficient of x in the expansion of (x² + k/x)⁵ is 270, then k =",
    options: ["A) 1", "B) 2", "C) 3", "D) 4"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-7"
  },

  // ── Q11 ── DIFFERENTIATION ────────────────────────────────────────────────
  {
    q: "d/dx [tan⁻¹(cos x/(1 + sin x))] =",
    options: ["A) −1/2", "B) 1/2", "C) −1", "D) 1"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "d/dx [cos(1 − x²)²] =",
    options: [
      "A) −2x(1−x²)sin(1−x²)²",
      "B) −4x(1−x²)sin(1−x²)²",
      "C) 4x(1−x²)sin(1−x²)²",
      "D) −2(1−x²)sin(1−x²)²"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "d/dx [x² sin(1/x)] =",
    options: [
      "A) cos(1/x) + 2x sin(1/x)",
      "B) 2x sin(1/x) − cos(1/x)",
      "C) cos(1/x) − 2x sin(1/x)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "If y = cos(sin x²), then at x = √(π/2), dy/dx =",
    options: ["A) −2", "B) 2", "C) −2√(π/2)", "D) 0"],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "If y = sin⁻¹(x√(1−x) + √x·√(1−x²)), then dy/dx =",
    options: [
      "A) −2x/√(1−x²) + 1/(2√(x−x²))",
      "B) −1/√(1−x²) − 1/(2√(x−x²))",
      "C) 1/√(1−x²) + 1/(2√(x−x²))",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "If x³ + 8xy + y³ = 64, then dy/dx =",
    options: [
      "A) −(3x² + 8y)/(8x + 3y²)",
      "B) (3x² + 8y)/(8x + 3y²)",
      "C) (3x + 8y²)/(8x² + 3y)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "If ax² + 2hxy + by² + 2gx + 2fy + c = 0, then dy/dx =",
    options: [
      "A) −(ax + hy + g)/(hx + by + f)",
      "B) (ax + hy + g)/(hx − by + f)",
      "C) (ax − hy − g)/(hx − by − f)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-7"
  },

  // ── Q18 ── INVERSE TRIGONOMETRY ───────────────────────────────────────────
  {
    q: "cos⁻¹(cos(7π/6)) =",
    options: ["A) 7π/6", "B) 5π/6", "C) π/6", "D) None of these"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "The value of sin cot⁻¹(tan cos⁻¹ x) is equal to",
    options: ["A) x", "B) π/2", "C) 1", "D) None of these"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "sin⁻¹(√x/(√(x+a))) is equal to",
    options: [
      "A) cos⁻¹(√(x/a))",
      "B) cosec⁻¹(√(x/a))",
      "C) tan⁻¹(√(x/a))",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-7"
  },

  // ── Q21 ── TRIGONOMETRY ───────────────────────────────────────────────────
  {
    q: "If tan θ = −4/3, then sin θ =",
    options: [
      "A) −4/5 but not 4/5",
      "B) −4/5 or 4/5",
      "C) 4/5 but not −4/5",
      "D) None of these"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "If sin θ = −1/√2 and tan θ = 1, then θ lies in which quadrant?",
    options: ["A) First", "B) Second", "C) Third", "D) Fourth"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "If sin θ = −4/5 and θ lies in the third quadrant, then cos(θ/2) =",
    options: ["A) 1/√5", "B) −1/√5", "C) √(2/5)", "D) −√(2/5)"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "If sin(α − β) = 1/2 and cos(α + β) = 1/2, where α and β are positive acute angles, then",
    options: [
      "A) α = 45°, β = 15°",
      "B) α = 15°, β = 45°",
      "C) α = 60°, β = 15°",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "If tan θ = −1/√10 and θ lies in the fourth quadrant, then cos θ =",
    options: ["A) 1/√11", "B) −1/√11", "C) √(10/11)", "D) −√(10/11)"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "If x + y + z = 180°, then cos 2x + cos 2y − cos 2z is equal to",
    options: [
      "A) 4 sin x · sin y · sin z",
      "B) 1 − 4 sin x · sin y · cos z",
      "C) 4 sin x · sin y · sin z − 1",
      "D) cos A · cos B · cos C"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "If α + β + γ = 2π, then",
    options: [
      "A) tan(α/2) + tan(β/2) + tan(γ/2) = tan(α/2)·tan(β/2)·tan(γ/2)",
      "B) tan(α/2)·tan(β/2) + tan(β/2)·tan(γ/2) + tan(γ/2)·tan(α/2) = 1",
      "C) tan(α/2) + tan(β/2) + tan(γ/2) = −tan(α/2)·tan(β/2)·tan(γ/2)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "If A + B + C = π, then cos 2A + cos 2B + cos 2C =",
    options: [
      "A) 1 + 4 cos A cos B sin C",
      "B) −1 + 4 sin A sin B cos C",
      "C) −1 − 4 cos A cos B cos C",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "If A + B + C = 180°, then (sin 2A + sin 2B + sin 2C)/(cos A + cos B + cos C − 1) =",
    options: [
      "A) 8 sin(A/2) sin(B/2) sin(C/2)",
      "B) 8 cos(A/2) cos(B/2) cos(C/2)",
      "C) 8 sin(A/2) cos(B/2) cos(C/2)",
      "D) 8 cos(A/2) sin(B/2) sin(C/2)"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "A, B, C are the angles of a triangle, then sin²A + sin²B + sin²C − 2cos A cos B cos C =",
    options: ["A) 1", "B) 2", "C) 3", "D) 4"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-7"
  },

  // ── Q31 ── STATICS ────────────────────────────────────────────────────────
  {
    q: "Forces of 1, 2 units act along the lines x = 0 and y = 0. The equation of the line of action of the resultant is",
    options: ["A) y − 2x = 0", "B) 2y − x = 0", "C) y + x = 0", "D) y − x = 0"],
    correct: 1,
    topic: "Others",
    year: "NDA-7"
  },
  {
    q: "If N is resolved in two components such that first is twice of other, the components are",
    options: [
      "A) 5N, 5√2·N",
      "B) 10N, 10√2·N",
      "C) N/√5, 2N/√5",
      "D) None of these"
    ],
    correct: 2,
    topic: "Others",
    year: "NDA-7"
  },
  {
    q: "O is the circumcentre of △ABC. If the forces P, Q and R acting along OA, OB and OC are in equilibrium then P : Q : R is",
    options: [
      "A) sin A : sin B : sin C",
      "B) cos A : cos B : cos C",
      "C) a cos A : b cos B : c cos C",
      "D) a sec A : b sec B : c sec C"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-7"
  },
  {
    q: "Three forces P, Q and R acting on a particle are in equilibrium. If the angle between P and Q is double the angle between P and R, then P is equal to",
    options: [
      "A) (Q² + R²)/R",
      "B) (Q² − R²)/Q",
      "C) (Q² − R²)/R",
      "D) (Q² + R²)/Q"
    ],
    correct: 2,
    topic: "Others",
    year: "NDA-7"
  },
  {
    q: "Three forces P, Q, R are acting at a point in a plane. The angle between P, Q and Q, R are 150° and 120° respectively, then for equilibrium; forces P, Q, R are in the ratio",
    options: ["A) 1 : 2 : 3", "B) 1 : 2 : √3", "C) 3 : 2 : 1", "D) √3 : 2 : 1"],
    correct: 3,
    topic: "Others",
    year: "NDA-7"
  },
  {
    q: "A couple is of moment G and the force forming the couple is P. If P is turned through a right angle, the moment is H. If instead, the forces P are turned an angle α, then the moment of couple becomes",
    options: [
      "A) G sin α − H cos α",
      "B) H cos α + G sin α",
      "C) G cos α + H sin α",
      "D) H sin α − G cos α"
    ],
    correct: 2,
    topic: "Others",
    year: "NDA-7"
  },
  {
    q: "The resultant of the forces 4, 3, 4 and 3 unit acting along the lines AB, BC, CD and DA of a square ABCD of side a respectively is",
    options: [
      "A) A force 5√2 through the centre of the square",
      "B) A couple of moment 7a",
      "C) A null force",
      "D) None of these"
    ],
    correct: 1,
    topic: "Others",
    year: "NDA-7"
  },

  // ── Q38 ── MVT / ROLLE'S THEOREM ──────────────────────────────────────────
  {
    q: "For which interval, the function (x² − 3x)/(x − 1) satisfies all the conditions of Rolle's theorem?",
    options: ["A) [0, 3]", "B) [−3, 0]", "C) [1.5, 3]", "D) For no interval"],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "For the function f(x) = eˣ, a = 0, b = 1, the value of c in mean value theorem will be",
    options: ["A) log x", "B) log(e − 1)", "C) 0", "D) 1"],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "Rolle's theorem is not applicable to the function f(x) = |x| defined on [−1, 1] because",
    options: [
      "A) f is not continuous on [−1, 1]",
      "B) f is not differentiable on (−1, 1)",
      "C) f(−1) ≠ f(1)",
      "D) f(−1) = f(1) ≠ 0"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-7"
  },

  // ── Q41 ── 3D GEOMETRY ────────────────────────────────────────────────────
  {
    q: "The direction cosines of a line equally inclined to three mutually perpendicular lines having direction cosines as l₁,m₁,n₁; l₂,m₂,n₂ and l₃,m₃,n₃ are",
    options: [
      "A) l₁+l₂+l₃, m₁+m₂+m₃, n₁+n₂+n₃",
      "B) (l₁+l₂+l₃)/√3, (m₁+m₂+m₃)/√3, (n₁+n₂+n₃)/√3",
      "C) (l₁+l₂+l₃)/3, (m₁+m₂+m₃)/3, (n₁+n₂+n₃)/3",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "A point (x, y, z) moves parallel to x-axis. Which of the three variables x, y, z remain fixed?",
    options: ["A) x", "B) y and z", "C) x and y", "D) z and x"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "If the direction cosines of a line are (1/c, 1/c, 1/c), then",
    options: ["A) c > 0", "B) c = ±√3", "C) 0 < c < 1", "D) c > 2"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "The plane XOZ divides the join of (1, −1, 5) and (2, 3, 4) in the ratio λ : 1, then λ is",
    options: ["A) −3", "B) 3", "C) −1/3", "D) 1/3"],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "The co-ordinates of a point P are (3, 12, 4) with respect to origin O, then the direction cosines of OP are",
    options: [
      "A) 3, 12, 4",
      "B) 1/4, 1/3, 1/2",
      "C) 3/√13, 1/√13, 2/√13",
      "D) 3/13, 12/13, 4/13"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "If the planes x + 2y + kz = 0 and 2x + y − 2z = 0 are at right angles, then the value of k is",
    options: ["A) −1/2", "B) 1/2", "C) −2", "D) 2"],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-7"
  },

  // ── Q47 ── COMPLEX NUMBERS ────────────────────────────────────────────────
  {
    q: "If z₁, z₂, z₃ be three non-zero complex numbers, such that z₂ ≠ z₁, a = |z₁|, b = |z₂| and c = |z₃| and |a b c; b c a; c a b| = 0, then arg(z₃/z₂) is equal to",
    options: [
      "A) arg((z₂ − z₁)/(z₃ − z₁))²",
      "B) arg((z₂ − z₁)/(z₃ − z₁))",
      "C) arg((z₃ − z₁)/(z₂ − z₁))²",
      "D) arg((z₃ − z₁)/(z₂ − z₁))"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "Let z and w be two non-zero complex numbers such that |z| = |w| and arg z + arg w = π. Then z is equal to",
    options: ["A) w", "B) −w", "C) w̄", "D) −w̄"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If |z − 25i| ≤ 15, then |max amp(z) − min amp(z)| =",
    options: [
      "A) cos⁻¹(3/5)",
      "B) π − 2cos⁻¹(3/5)",
      "C) π/2 + cos⁻¹(3/5)",
      "D) sin⁻¹(3/5) − cos⁻¹(3/5)"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If z₁, z₂ and z₃, z₄ are two pairs of conjugate complex numbers, then arg(z₁/z₄) + arg(z₂/z₃) equals",
    options: ["A) 0", "B) π/2", "C) 3π/2", "D) π"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-7"
  },

  // ── Q51 ── DIFFERENTIAL EQUATIONS ────────────────────────────────────────
  {
    q: "The differential equation of the family of parabolas with focus at the origin and the x-axis as axis is",
    options: [
      "A) y(dy/dx)² + 4x(dy/dx) = 4y",
      "B) −y(dy/dx)² = 2x(dy/dx) − y",
      "C) y(dy/dx)² + y = 2xy(dy/dx)",
      "D) y(dy/dx)² + 2xy(dy/dx) + y = 0"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-7"
  },
  {
    q: "The differential equation of the family of curves for which the length of the normal is equal to a constant k, is given by",
    options: [
      "A) y²(dy/dx) = k² − y²",
      "B) y(dy/dx)² = k² − y²",
      "C) y(dy/dx)² = k² + y²",
      "D) y(dy/dx)² = k² + y²"
    ],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-7"
  },
  {
    q: "The solution of the differential equation y − x(dy/dx) = a(y² + dy/dx) is",
    options: [
      "A) y = c(x + a)(1 + ay)",
      "B) y = c(x + a)(1 − ay)",
      "C) y = c(x − a)(1 + ay)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-7"
  },
  {
    q: "A particle moves in a straight line with a velocity given by dx/dt = x + 1 (x is the distance described). The time taken by a particle to traverse a distance of 99 metres is",
    options: [
      "A) log₁₀ e",
      "B) 2 logₑ 10",
      "C) 2 log₁₀ e",
      "D) (1/2) log₁₀ e"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-7"
  },
  {
    q: "Solution of differential equation x dy − y dx = 0 represents",
    options: [
      "A) Rectangular hyperbola",
      "B) Straight line passing through origin",
      "C) Parabola whose vertex is at origin",
      "D) Circle whose centre is at origin"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-7"
  },
  {
    q: "Integral curve satisfying y′ = (x² + y²)/(x² − y²), y(1) = 2 has the slope at the point (1, 0) of the curve, equal to",
    options: ["A) −5/3", "B) −1", "C) 1", "D) 5/3"],
    correct: 3,
    topic: "Differential Equations",
    year: "NDA-7"
  },

  // ── Q57 ── PERMUTATIONS & COMBINATIONS ────────────────────────────────────
  {
    q: "How many numbers between 5000 and 10,000 can be formed using the digits 1, 2, 3, 4, 5, 6, 7, 8, 9, each digit appearing not more than once?",
    options: [
      "A) 5 × ⁸P₃",
      "B) 5 × ⁸C₃",
      "C) 5! × ⁸P₃",
      "D) 5! × ⁸C₃"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If x, y and r are positive integers, then ˣCᵣ + ˣCᵣ₋₁·ʸC₁ + ˣCᵣ₋₂·ʸC₂ + ... + ʸCᵣ =",
    options: [
      "A) x! y!/r!",
      "B) (x + y)!/r!",
      "C) ˣ⁺ʸCᵣ",
      "D) ˣʸCᵣ"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-7"
  },

  // ── Q59 ── HEIGHTS & DISTANCES ────────────────────────────────────────────
  {
    q: "If the angle of elevation of the top of a tower at a distance 500 m from its foot is 30°, then height of the tower is",
    options: ["A) 1/√3", "B) 500/√3", "C) √3", "D) 1/500"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "For a man, the angle of elevation of the highest point of the temple situated east of him is 60°. On walking 240 metres to north, the angle of elevation is reduced to 30°. Then the height of the temple is",
    options: ["A) 60√6 m", "B) 60 m", "C) 50√3 m", "D) 30√6 m"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-7"
  },

  // ── Q61 ── INTEGRAL CALCULUS ──────────────────────────────────────────────
  {
    q: "∫ dx/(1 − sin x) =",
    options: [
      "A) x + cos x + c",
      "B) 1 + sin x + c",
      "C) sec x − tan x + c",
      "D) sec x + tan x + c"
    ],
    correct: 3,
    topic: "Integral Calculus",
    year: "NDA-7"
  },
  {
    q: "If ∫(sin 2x − cos 2x) dx = (1/√2) sin(2x − a) + b, then",
    options: [
      "A) a = π/4, b = 0",
      "B) a = −π/4, b = 0",
      "C) a = 5π/4, b = any constant",
      "D) a = −5π/4, b = any constant"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-7"
  },
  {
    q: "The area in the first quadrant between x² + y² = π² and y = sin x is",
    options: [
      "A) (π³ − 8)/4",
      "B) π³/4",
      "C) (π³ − 16)/4",
      "D) (π³ − 8)/2"
    ],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-7"
  },
  {
    q: "The area bounded by the curves y² − x = 0 and y − x² = 0 is",
    options: ["A) 7/3", "B) 1/3", "C) 5/3", "D) 1"],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-7"
  },
  {
    q: "If ∫₋₁⁴ f(x) dx = 4 and ∫₂⁴ (3 − f(x)) dx = 7, then the value of ∫₋₁² f(x) dx is",
    options: ["A) 2", "B) −3", "C) −5", "D) None of these"],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-7"
  },

  // ── Q66 ── PARABOLA ───────────────────────────────────────────────────────
  {
    q: "The directrix of the parabola x² − 4x − 8y + 12 = 0 is",
    options: ["A) x = 1", "B) y = 0", "C) x = −1", "D) y = −1"],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },
  {
    q: "The equation of the parabola with focus (0, 0) and directrix x + y = 4 is",
    options: [
      "A) x² + y² − 2xy + 8x + 8y − 16 = 0",
      "B) x² + y² − 2xy + 8x + 8y = 0",
      "C) x² + y² + 8x + 8y − 16 = 0",
      "D) x² − y² + 8x + 8y − 16 = 0"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },

  // ── Q68 ── ELLIPSE ────────────────────────────────────────────────────────
  {
    q: "The eccentricity of the curve represented by the equation x² + 2y² − 2x + 3y + 2 = 0 is",
    options: ["A) 0", "B) 1/2", "C) 1/√2", "D) √2"],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },
  {
    q: "For the ellipse 25x² + 9y² − 150x − 90y + 225 = 0 the eccentricity e =",
    options: ["A) 2/5", "B) 3/5", "C) 4/5", "D) 1/5"],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },

  // ── Q70 ── HYPERBOLA ──────────────────────────────────────────────────────
  {
    q: "The equation of the tangent parallel to y − x + 5 = 0 drawn to x²/3 − y²/2 = 1 is",
    options: [
      "A) x − y + 1 = 0",
      "B) x − y + 2 = 0",
      "C) x − y − 1 = 0",
      "D) x − y − 2 = 0"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },
  {
    q: "Let E be the ellipse x²/9 + y²/4 = 1 and C be the circle x² + y² = 9. Let P = (1, 2) and Q = (2, 1). Then",
    options: [
      "A) Q lies inside C but outside E",
      "B) Q lies outside both C and E",
      "C) P lies inside both C and E",
      "D) P lies inside C but outside E"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },

  // ── Q72 ── ALGEBRA ────────────────────────────────────────────────────────
  {
    q: "If α, β, γ are roots of equation x³ + ax² + bx + c = 0, then α⁻¹ + β⁻¹ + γ⁻¹ =",
    options: ["A) a/c", "B) −b/c", "C) b/a", "D) c/a"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If 2x/(2x² + 5x + 2) > 1/(x + 1), then",
    options: [
      "A) −2 > x > −1",
      "B) −2 ≥ x ≥ −1",
      "C) −2 < x < −1",
      "D) −2 < x ≤ −1"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If a < 0 then the inequality ax² − 2x + 4 > 0 has the solution represented by",
    options: [
      "A) (1 + √(1−4a))/a > x > (1 − √(1−4a))/a",
      "B) x < (1 − √(1−4a))/a",
      "C) x < 2",
      "D) 2 > x > (1 + √(1−4a))/a"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "The two roots of an equation x³ − 9x² + 14x + 24 = 0 are in the ratio 3 : 2. The roots will be",
    options: ["A) 6, 4, −1", "B) 6, 4, 1", "C) −6, 4, 1", "D) −6, −4, 1"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If x = √(1 + √(1 + √(1 + ... to infinity))), then x =",
    options: [
      "A) (1 + √5)/2",
      "B) (1 − √5)/2",
      "C) (1 ± √5)/2",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "For the equation |x²| + |x| − 6 = 0, the roots are",
    options: [
      "A) One and only one real number",
      "B) Real with sum one",
      "C) Real with sum zero",
      "D) Real with product zero"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If ax² + bx + c = 0, then x =",
    options: [
      "A) (b ± √(b²−4ac))/(2a)",
      "B) (−b ± √(b²−ac))/(2a)",
      "C) 2c/(−b ± √(b²−4ac))",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If the equations 2x² + 3x + 5λ = 0 and x² + 2x + 3λ = 0 have a common root, then λ =",
    options: ["A) 0", "B) −1", "C) 0, 1", "D) 2, −1"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If the equation x² + λx + μ = 0 has equal roots and one root of the equation x² + λx − 12 = 0 is 2, then (λ, μ) =",
    options: ["A) (4, 4)", "B) (−4, 4)", "C) (4, −4)", "D) (−4, −4)"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-7"
  },

  // ── Q81 ── SEQUENCES & SERIES ─────────────────────────────────────────────
  {
    q: "If 1 + cos α + cos²α + ... ∞ = 2 − √2, then α (0 < α < π) is",
    options: ["A) π/8", "B) π/6", "C) π/4", "D) 3π/4"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "The first term of an infinite geometric progression is x and its sum is 5. Then",
    options: [
      "A) 0 ≤ x ≤ 10",
      "B) 0 < x < 10",
      "C) −10 < x < 0",
      "D) x > 10"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-7"
  },
  {
    q: "If a, b, c are in H.P., then the value of (1/b + 1/c − 1/a)(1/c + 1/a − 1/b) is",
    options: [
      "A) 2/(bc) + 1/b²",
      "B) 3/(c²) + 2/(ca)",
      "C) 3/b² − 2/(ab)",
      "D) None of these"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-7"
  },

  // ── Q84 ── CIRCLES ────────────────────────────────────────────────────────
  {
    q: "If the length of tangent drawn from the point (5, 3) to the circle x² + y² + 2x + ky + 17 = 0 be 7, then k =",
    options: ["A) 4", "B) −4", "C) −6", "D) 13/2"],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },
  {
    q: "The line lx + my + n = 0 will be a tangent to the circle x² + y² = a² iff",
    options: [
      "A) n²(l² + m²) = a²",
      "B) a²(l² + m²) = n²",
      "C) n(l + m) = a",
      "D) a(l + m) = n"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },

  // ── Q86 ── VECTOR ALGEBRA ─────────────────────────────────────────────────
  {
    q: "If a and b are P.V. of two points A and B and C divides AB in ratio 2 : 1, then P.V. of C is",
    options: [
      "A) (a + 2b)/3",
      "B) (2a + b)/3",
      "C) (a + 2)/3",
      "D) (a + b)/2"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "If A, B, C are the vertices of a triangle whose position vectors are a, b, c and G is the centroid of △ABC, then GA⃗ + GB⃗ + GC⃗ is",
    options: ["A) 0", "B) A + B + C", "C) (a + b + c)/3", "D) (a + b − c)/3"],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "If O is origin and C is the mid point of A(2, −1) and B(−4, 3). Then value of OC⃗ is",
    options: ["A) i + j", "B) i − j", "C) −i + j", "D) −i − j"],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "If ABCDEF is a regular hexagon, then AD⃗ + EB⃗ + FC⃗ =",
    options: ["A) 0", "B) 2AB⃗", "C) 3AB⃗", "D) 4AB⃗"],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "If position vectors of a point A is a + 2b and a divides AB in the ratio 2 : 3, then the position vector of B is",
    options: ["A) 2a − b", "B) b − 2a", "C) a − 3b", "D) b"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "If a and b are two non-zero vectors, then the component of b along a is",
    options: [
      "A) (a·b)a/(b·b)",
      "B) (a·b)b/(a·a)",
      "C) (a·b)b/(a·b)",
      "D) (a·b)a/(a·a)"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "A vector of magnitude 14 lies in the xy-plane and makes an angle of 60° with x-axis. The components of the vector in the direction of x-axis and y-axis are",
    options: [
      "A) 7, 7√3",
      "B) 7√3, 7",
      "C) 14√3, 14/√3",
      "D) 14/√3, 14√3"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "If a = 4i + 6j and b = 3j + 4k, then the component of a along b is",
    options: [
      "A) (18/(10√3))(3j + 4k)",
      "B) (18/25)(3j + 4k)",
      "C) (18/√3)(3j + 4k)",
      "D) (3j + 4k)"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-7"
  },
  {
    q: "Let b = 3j + 4k, a = i + j and let b₁ and b₂ be component vectors of b parallel and perpendicular to a. If b₁ = (3/2)i + (3/2)j, then b₂ =",
    options: [
      "A) (3/2)i + (3/2)j + 4k",
      "B) −(3/2)i + (3/2)j + 4k",
      "C) −(3/2)i + (3/2)j",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-7"
  },

  // ── Q95 ── PROBABILITY ────────────────────────────────────────────────────
  {
    q: "A letter is known to have come either from LONDON or CLIFTON; on the postmark only the two consecutive letters ON are legible. The probability that it came from LONDON is",
    options: ["A) 5/17", "B) 12/17", "C) 17/30", "D) 3/5"],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-7"
  },
  {
    q: "Let 0 < P(A) < 1, 0 < P(B) < 1 and P(A ∪ B) = P(A) + P(B) − P(A)P(B). Then",
    options: [
      "A) P(B/A) = P(B) − P(A)",
      "B) P(Aᶜ ∪ Bᶜ) = P(Aᶜ) + P(Bᶜ)",
      "C) P(A ∪ B)ᶜ = P(Aᶜ)P(Bᶜ)",
      "D) P(A/B) = P(A)"
    ],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-7"
  },
  {
    q: "For a biased die, probabilities for faces 1,2,3,4,5,6 are 0.1, 0.32, 0.21, 0.15, 0.05, 0.17. The die is tossed and either face 1 or 2 has turned up. Then the probability that it is face 1, is",
    options: ["A) 5/21", "B) 5/22", "C) 4/21", "D) None of these"],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-7"
  },
  {
    q: "In a certain town, 40% of the people have brown hair, 25% have brown eyes and 15% have both. If a person selected has brown hair, the probability that he also has brown eyes is",
    options: ["A) 1/5", "B) 3/8", "C) 1/3", "D) 2/3"],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-7"
  },
  {
    q: "There are 3 bags containing 2W&3B; 4W&1B; 3W&7B balls. A ball drawn randomly is black. Then the probability that it was drawn from the bag containing the most black balls is",
    options: ["A) 7/15", "B) 5/19", "C) 3/4", "D) None of these"],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-7"
  },
  {
    q: "In an entrance test there are 4 possible answers to each question of which one is correct. The probability that a student knows the answer is 90%. If he gets the correct answer, the probability that he was guessing is",
    options: ["A) 37/40", "B) 1/37", "C) 36/37", "D) 1/9"],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-7"
  },

  // ── Q101 ── INVERSE TRIG / FUNCTIONS ──────────────────────────────────────
  {
    q: "The interval for which sin⁻¹√x + cos⁻¹√x = π/2 holds",
    options: ["A) [0, ∞)", "B) [0, 3]", "C) [0, 1]", "D) [0, 2]"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-7"
  },
  {
    q: "Function sin⁻¹√x is defined in the interval",
    options: ["A) (−1, 1)", "B) [0, 1]", "C) [−1, 0]", "D) (−1, 2)"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-7"
  },

  // ── Q103 ── LIMITS ────────────────────────────────────────────────────────
  {
    q: "lim(x→0) (e^(x²) − cos x)/x² =",
    options: ["A) 3/2", "B) −1/2", "C) 1", "D) None of these"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "lim(x→0) [log(a+x) − log a]/x + k·lim(x→e) [log x − 1]/(x − e) = 1, then",
    options: [
      "A) k = e(1 − 1/a)",
      "B) k = e(1 + a)",
      "C) k = e(2 − a)",
      "D) The equality is not possible"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "Which of the following is not true?",
    options: [
      "A) Every differentiable function is continuous",
      "B) If derivative of a function is zero at all points, then the function is constant",
      "C) If a function has maximum or minima at a point, then the function is differentiable at that point and its derivative is zero",
      "D) If a function is constant, then its derivative is zero at all points"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "For the function f(x) = {(e^(1/x) − 1)/(e^(1/x) + 1), x ≠ 0; 0, x = 0}, which of the following is correct?",
    options: [
      "A) lim(x→0) f(x) does not exist",
      "B) f(x) is continuous at x = 0",
      "C) lim(x→0) f(x) = 1",
      "D) lim(x→0) f(x) exists but f(x) is not continuous at x = 0"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-7"
  },
  {
    q: "The function f is defined by f(x) = 2x − 1 if x > 2, f(x) = k if x = 2 and x² − 1 if x < 2 is continuous, then the value of k is equal to",
    options: ["A) 2", "B) 3", "C) 4", "D) −3"],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-7"
  },

  // ── Q108 ── STRAIGHT LINES ────────────────────────────────────────────────
  {
    q: "A ray of light coming from the point (1, 2) is reflected at a point A on the x-axis and then passes through the point (5, 3). The coordinates of the point A are",
    options: ["A) (13/5, 0)", "B) (5/13, 0)", "C) (−7, 0)", "D) None of these"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },
  {
    q: "If the co-ordinates of the middle point of the portion of a line intercepted between coordinate axes is (3, 2), then the equation of the line will be",
    options: [
      "A) 2x + 3y = 12",
      "B) 3x + 2y = 12",
      "C) 4x − 3y = 6",
      "D) 5x − 2y = 10"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },
  {
    q: "A line through A(−5, −4) meets the lines x + 3y + 2 = 0, 2x + y + 4 = 0 and x − y − 5 = 0 at B, C and D respectively. If (15/AB)² + (10/AC)² = (6/AD)², then the equation of the line is",
    options: [
      "A) 2x + 3y + 22 = 0",
      "B) 5x − 4y + 7 = 0",
      "C) 3x − 2y + 3 = 0",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },

  // ── Q111 ── MATRICES & DETERMINANTS ──────────────────────────────────────
  {
    q: "If Dₚ = |p, 15, 8; p², 35, 9; p³, 25, 10|, then D₁ + D₂ + D₃ + D₄ + D₅ =",
    options: ["A) 0", "B) 25", "C) 625", "D) None of these"],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-7"
  },
  {
    q: "The value of |a, a+b, a+2b; a+2b, a, a+b; a+b, a+2b, a| is equal to",
    options: [
      "A) 9a²(a + b)",
      "B) 9b²(a + b)",
      "C) a²(a + b)",
      "D) b²(a + b)"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-7"
  },
  {
    q: "If a, b, c are different and |a, a², a³−1; b, b², b³−1; c, c², c³−1| = 0, then",
    options: [
      "A) a + b + c = 0",
      "B) abc = 1",
      "C) a + b + c = 1",
      "D) ab + bc + ca = 0"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-7"
  },
  {
    q: "The identity element in the group M = {[x,x;x,x] | x ∈ R, x ≠ 0} with respect to matrix multiplication is",
    options: [
      "A) [1,1;1,1]",
      "B) (1/2)[1,1;1,1]",
      "C) [0,1;1,0]",
      "D) [1,0;0,1]"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-7"
  },
  {
    q: "If A = [1,0;1,1] and I = [1,0;0,1], then which one of the following holds for all n ≥ 1 (by mathematical induction)?",
    options: [
      "A) Aⁿ = nA − (n−1)I",
      "B) Aⁿ = 2ⁿ⁻¹A + (n−1)I",
      "C) Aⁿ = nA + (n−1)I",
      "D) Aⁿ = 2ⁿ⁻¹A − (n−1)I"
    ],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-7"
  },

  // ── Q116 ── COORDINATE GEOMETRY / LOCUS ───────────────────────────────────
  {
    q: "The new coordinates of a point (4, 5), when the origin is shifted to the point (1, −2) are",
    options: ["A) (5, 3)", "B) (3, 5)", "C) (3, 7)", "D) None of these"],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },
  {
    q: "Without changing the direction of coordinate axes, origin is transferred to (h, k), so that the linear terms in the equation x² + y² − 4x + 6y − 7 = 0 are eliminated. Then the point (h, k) is",
    options: ["A) (3, 2)", "B) (−3, 2)", "C) (2, −3)", "D) None of these"],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },
  {
    q: "The equation of the locus of a point whose distance from (a, 0) is equal to its distance from y-axis, is",
    options: [
      "A) y² = 2ax − a²",
      "B) y² − 2ax + a² = 0",
      "C) y² + 2ax + a² = 0",
      "D) y² = 2ax + a²"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },
  {
    q: "Two points A and B have coordinates (1, 0) and (−1, 0) respectively and Q is a point which satisfies the relation AQ − BQ = ±1. The locus of Q is",
    options: [
      "A) 12x² + 4y² = 3",
      "B) 12x² − 4y² = 3",
      "C) 12x² − 4y² + 3 = 0",
      "D) 12x² + 4y² + 3 = 0"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },
  {
    q: "The locus of a point P which moves in such a way that the segment OP, where O is the origin, has slope √3 is",
    options: [
      "A) x − √3·y = 0",
      "B) x + √3·y = 0",
      "C) √3·x + y = 0",
      "D) √3·x − y = 0"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-7"
  },

];


const QUESTION_BANK_8 = [

  // ── Q1 ── PROBABILITY ─────────────────────────────────────────────────────
  {
    q: "Two coins are tossed. Let A be the event that the first coin shows head and B be the event that the second coin shows a tail. Two events A and B are",
    options: ["A) Mutually exclusive", "B) Dependent", "C) Independent and mutually exclusive", "D) None of these"],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-8"
  },
  {
    q: "If P(A₁ ∪ A₂) = 1 − P(A₁ᶜ)P(A₂ᶜ) where c stands for complement, then the events A₁ and A₂ are",
    options: ["A) Mutually exclusive", "B) Independent", "C) Equally likely", "D) None of these"],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-8"
  },
  {
    q: "Two fair dice are tossed. Let A be the event that the first die shows an even number and B be the event that the second die shows an odd number. The two events A and B are",
    options: ["A) Mutually exclusive", "B) Independent and mutually exclusive", "C) Dependent", "D) None of these"],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-8"
  },
  {
    q: "In a box of 10 electric bulbs, two are defective. Two bulbs are selected at random one after the other from the box. The first bulb after selection being put back in the box before making the second selection. The probability that both the bulbs are without defect is",
    options: ["A) 9/25", "B) 16/25", "C) 4/5", "D) 8/25"],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-8"
  },
  {
    q: "A fair coin is tossed n times. If the probability that head occurs 6 times is equal to the probability that head occurs 8 times, then n is equal to",
    options: ["A) 15", "B) 14", "C) 12", "D) 7"],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-8"
  },
  {
    q: "If A and B are two events such that P(A) = 3/8, P(B) = 5/8 and P(A ∪ B) = 3/4, then P(A/B) =",
    options: ["A) 2/5", "B) 2/3", "C) 3/5", "D) None of these"],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-8"
  },

  // ── Q7 ── VECTOR ALGEBRA ──────────────────────────────────────────────────
  {
    q: "If a, b, c are mutually perpendicular unit vectors, then |a + b + c| =",
    options: ["A) √3", "B) 3", "C) 1", "D) 0"],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "If |a| + |b| = |c| and a + b = c, then the angle between a and b is",
    options: ["A) π/2", "B) π", "C) 0", "D) None of these"],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "If a has magnitude 5 and points north-east and vector b has magnitude 5 and points north-west, then |a − b| =",
    options: ["A) 25", "B) 5", "C) 7√3", "D) 5√2"],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "If θ be the angle between the unit vectors a and b, then cos(θ/2) =",
    options: [
      "A) (1/2)|a − b|",
      "B) (1/2)|a + b|",
      "C) |a − b|/|a + b|",
      "D) |a + b|/|a − b|"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "Which of the following is not a property of vectors?",
    options: [
      "A) u × v = v × u",
      "B) u · v = v · u",
      "C) (u × v)² = u² · v² − (u · v)²",
      "D) u² = |u|²"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "The number of vectors of unit length perpendicular to vectors a = (1,1,0) and b = (0,1,1) is",
    options: ["A) Three", "B) One", "C) Two", "D) Infinite"],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "If a = (1,−1,1) and c = (−1,−1,0), then the vector b satisfying a × b = c and a · b = 1 is",
    options: ["A) (1,0,0)", "B) (0,0,1)", "C) (0,−1,0)", "D) None of these"],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "If a × b = b × c ≠ 0, where a, b and c are coplanar vectors, then for some scalar k",
    options: ["A) a + c = kb", "B) a + b = kc", "C) b + c = ka", "D) None of these"],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "If a ≠ 0, b ≠ 0, c ≠ 0, then true statement is",
    options: [
      "A) a × (b + c) = (c + b) × a",
      "B) a · (b + c) = −(b + c) · a",
      "C) a × (b − c) = (c − b) × a",
      "D) a · (b − c) = (c − b) · a"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-8"
  },

  // ── Q16 ── 3D GEOMETRY ────────────────────────────────────────────────────
  {
    q: "The line (x+3)/3 = (y−2)/(−2) = (z+1)/1 and the plane 4x + 5y + 3z − 5 = 0 intersect at a point",
    options: ["A) (3,1,−2)", "B) (3,−2,1)", "C) (2,−1,3)", "D) (−1,−2,−3)"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "If line (x−x₁)/l = (y−y₁)/m = (z−z₁)/n is parallel to the plane ax + by + cz + d = 0, then",
    options: [
      "A) a/l = b/m = c/n",
      "B) al + bm + cn = 0",
      "C) a/l + b/m + c/n = 0",
      "D) None of these"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "The equation of plane through the line of intersection of planes ax + by + cz + d = 0, a′x + b′y + c′z + d′ = 0 and parallel to the line y = 0, z = 0 is",
    options: [
      "A) (ab′−a′b)x + (bc′−b′c)y + (ad′−a′d) = 0",
      "B) (ab′−a′b)x + (bc′−b′c)y + (ad′−a′d)z = 0",
      "C) (ab′−a′b)y + (ac′−a′c)z + (ad′−a′d) = 0",
      "D) None of these"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "The equation of the plane which bisects the line joining (2,3,4) and (6,7,8) is",
    options: [
      "A) x + y + z − 15 = 0",
      "B) x − y + z − 15 = 0",
      "C) x − y − z − 15 = 0",
      "D) x + y + z + 15 = 0"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "The line (x−2)/3 = (y−3)/4 = (z−4)/5 is parallel to the plane",
    options: [
      "A) 2x + 3y + 4z = 29",
      "B) 3x + 4y − 5z = 10",
      "C) 3x + 4y + 5z = 38",
      "D) x + y + z = 0"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-8"
  },
  {
    q: "The distance between the line (x−1)/3 = (y−2)/(−2) = (z−1)/2 and the plane 2x + 2y − z − 6 = 0 is",
    options: ["A) 9", "B) 1", "C) 2", "D) 3"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-8"
  },

  // ── Q22 ── SETS ───────────────────────────────────────────────────────────
  {
    q: "A class has 175 students. Mathematics 100, Physics 70, Chemistry 40; Maths & Physics 30, Maths & Chemistry 28, Physics & Chemistry 23; all three 18. How many students have offered Mathematics alone?",
    options: ["A) 35", "B) 48", "C) 60", "D) 22"],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-8"
  },
  {
    q: "Consider: (1) A − B = A − (A ∩ B), (2) A = (A ∩ B) ∪ (A − B), (3) A − (B ∪ C) = (A − B) ∪ (A − C). Which of these is/are correct?",
    options: ["A) 1 and 3", "B) 2 only", "C) 2 and 3", "D) 1 and 2"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "If two sets A and B are having 99 elements in common, then the number of elements common to each of the sets A × B and B × A are",
    options: ["A) 2⁹⁹", "B) 99²", "C) 100", "D) 18"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "Given n(U) = 20, n(A) = 12, n(B) = 9, n(A ∩ B) = 4, where U is the universal set, then n((A ∪ B)ᶜ) =",
    options: ["A) 17", "B) 9", "C) 11", "D) 3"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-8"
  },

  // ── Q26 ── RELATIONS ──────────────────────────────────────────────────────
  {
    q: "Let A = {1,2,3,4} and R = {(2,2),(3,3),(4,4),(1,2)} be a relation on A. Then R is",
    options: ["A) Reflexive", "B) Symmetric", "C) Transitive", "D) None of these"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "The void relation on a set A is",
    options: [
      "A) Reflexive",
      "B) Symmetric and transitive",
      "C) Reflexive and symmetric",
      "D) Reflexive and transitive"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "Let R₁ be a relation defined by R₁ = {(a,b) | a ≥ b, a, b ∈ R}. Then R₁ is",
    options: [
      "A) An equivalence relation on R",
      "B) Reflexive, transitive but not symmetric",
      "C) Symmetric, transitive but not reflexive",
      "D) Neither transitive nor reflexive but symmetric"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "Which one of the following relations on R is an equivalence relation?",
    options: [
      "A) aR₁b ⟺ |a| = |b|",
      "B) aR₂b ⟺ a ≥ b",
      "C) aR₃b ⟺ a divides b",
      "D) aR₄b ⟺ a < b"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-8"
  },

  // ── Q30 ── APPLICATIONS OF DERIVATIVES ────────────────────────────────────
  {
    q: "N characters of information are held on magnetic tape, in batches of x characters each; the batch processing time is α + βx² seconds. The optimal value of x for fast processing is",
    options: ["A) √(α/β)", "B) √(β/α)", "C) √(α/β)", "D) √(β/α)"],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "On the interval [0,1], the function x²⁵(1−x)⁷⁵ takes its maximum value at the point",
    options: ["A) 0", "B) 1/2", "C) 1/3", "D) 1/4"],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "The function f(x) = ∫₋₁ˣ t(eᵗ−1)(t−1)(t−2)³(t−3)⁵ dt has a local minimum at x =",
    options: ["A) 0", "B) 1", "C) 2", "D) 3"],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-8"
  },

  // ── Q33 ── INVERSE TRIGONOMETRY ───────────────────────────────────────────
  {
    q: "sin[cot⁻¹(cos(tan⁻¹ x))] =",
    options: [
      "A) x/√(x²+2)",
      "B) x/√(x²+1)",
      "C) 1/√(x²+2)",
      "D) √((x²+1)/(x²+2))"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-8"
  },
  {
    q: "If sin(cot⁻¹(x+1)) = cos(tan⁻¹ x), then x =",
    options: ["A) −1/2", "B) 1/2", "C) 0", "D) 9/4"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-8"
  },
  {
    q: "cos⁻¹(4/5) + tan⁻¹(3/5) =",
    options: [
      "A) tan⁻¹(27/11)",
      "B) sin⁻¹(11/27)",
      "C) cos⁻¹(11/27)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-8"
  },

  // ── Q36 ── COMPLEX NUMBERS ────────────────────────────────────────────────
  {
    q: "If x + 1/x = 2cos α, then xⁿ + 1/xⁿ =",
    options: ["A) 2ⁿ cos α", "B) 2ⁿ cos nα", "C) 2i sin nα", "D) 2 cos nα"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "If cos θ = (1/2)(x + 1/x), then (1/2)(x² + 1/x²) =",
    options: ["A) sin 2θ", "B) cos 2θ", "C) tan 2θ", "D) sec 2θ"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-8"
  },

  // ── Q38 ──
  {
    q: "The value of e^(log₁₀tan1° + log₁₀tan2° + ... + log₁₀tan89°) is",
    options: ["A) 0", "B) e", "C) 1/e", "D) None of these"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-8"
  },

  // ── Q39 ── TRIGONOMETRY ───────────────────────────────────────────────────
  {
    q: "cot x − tan x =",
    options: ["A) cot 2x", "B) 2cot²x", "C) 2 cot 2x", "D) cot²2x"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-8"
  },
  {
    q: "(1 + sin A − cos A)/(1 + sin A + cos A) =",
    options: ["A) sin(A/2)", "B) cos(A/2)", "C) tan(A/2)", "D) cot(A/2)"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-8"
  },
  {
    q: "If A + B + C = π (A, B, C > 0) and the angle C is obtuse then",
    options: ["A) tan A tan B > 1", "B) tan A tan B < 1", "C) tan A tan B = 1", "D) None of these"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-8"
  },
  {
    q: "If A, B, C are acute positive angles such that A + B + C = π and cot A cot B cot C = K, then",
    options: ["A) K ≤ 1/(3√3)", "B) K ≥ 1/(3√3)", "C) K < 1/9", "D) K > 1/3"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-8"
  },
  {
    q: "If A + B + C = 3π/2, then cos 2A + cos 2B + cos 2C =",
    options: [
      "A) 1 − 4cos A cos B cos C",
      "B) 4 sin A sin B sin C",
      "C) 1 + 2cos A cos B cos C",
      "D) 1 − 4 sin A sin B sin C"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-8"
  },
  {
    q: "Maximum value of f(x) = sin x + cos x is",
    options: ["A) 1", "B) 2", "C) 1/√2", "D) √2"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-8"
  },
  {
    q: "In the graph of the function √3 sin x + cos x the maximum distance of a point from x-axis is",
    options: ["A) 4", "B) 2", "C) 1", "D) √3"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-8"
  },

  // ── Q46 ── DIFFERENTIATION ────────────────────────────────────────────────
  {
    q: "d/dx (eˣ log sin 2x) =",
    options: [
      "A) eˣ(log sin 2x + 2cot 2x)",
      "B) eˣ(log cos 2x + 2cot 2x)",
      "C) eˣ(log cos 2x + cot 2x)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "d/dx [tan⁻¹(4√x/(1−4x))] =",
    options: [
      "A) 1/(√x(1+4x))",
      "B) 2/(√x(1+4x))",
      "C) 4/(√x(1+4x))",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "If y = sin[cos(sin x)], then dy/dx =",
    options: [
      "A) −cos[cos(sin x)] sin(cos x) · cos x",
      "B) −cos[cos(sin x)] sin(sin x) · cos x",
      "C) cos[cos(sin x)] sin(cos x) · cos x",
      "D) cos[cos(sin x)] sin(sin x) · cos x"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "If y = sec⁻¹((√x+1)/(√x−1)) + sin⁻¹((√x−1)/(√x+1)), then dy/dx =",
    options: ["A) 0", "B) 1/(√x+1)", "C) 1", "D) None of these"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "d/dx [sin⁻¹(3x − 4x³)] =",
    options: [
      "A) 3/√(1−x²)",
      "B) −3/√(1−x²)",
      "C) 1/√(1−x²)",
      "D) −1/√(1−x²)"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "If y = e^(x + e^(x + e^(x+...∞))), then dy/dx =",
    options: ["A) y/(1−y)", "B) 1/(1−y)", "C) y/(1+y)", "D) y/(y−1)"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "If xʸ = e^(x−y), then dy/dx =",
    options: [
      "A) log x · [log(ex)]⁻²",
      "B) log x · [log(ex)]²",
      "C) log x · (log x)²",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-8"
  },

  // ── Q53 ── STATICS ────────────────────────────────────────────────────────
  {
    q: "If two forces P and Q act on such an angle that their resultant force R is equal to force P, then if P is doubled the angle between new resultant force and Q will be",
    options: ["A) 30°", "B) 60°", "C) 45°", "D) 90°"],
    correct: 3,
    topic: "Others",
    year: "NDA-8"
  },
  {
    q: "A bead of weight W can slide on a smooth circular wire in a vertical plane. The bead is attached by a light thread to the highest point of the wire, and in equilibrium the thread is taut. The tension of the thread and the reaction of the wire on the bead, if the length of the string equals the radius of the wire, are",
    options: ["A) W, 2W", "B) W, W", "C) W, 3W", "D) None of these"],
    correct: 0,
    topic: "Others",
    year: "NDA-8"
  },
  {
    q: "The resultant of two forces P and Q is R. If the direction of P is reversed keeping the direction Q same, the resultant remains unaltered. The angle between P and Q is",
    options: ["A) 90°", "B) 60°", "C) 45°", "D) 30°"],
    correct: 0,
    topic: "Others",
    year: "NDA-8"
  },
  {
    q: "A solid cone of semi-vertical angle θ is placed on a rough inclined plane. If the inclination of the plane is increased slowly and μ < 4 tan θ, then",
    options: [
      "A) Cone will slide down before toppling",
      "B) Cone will topple before sliding down",
      "C) Cone will slide and topple simultaneously",
      "D) Cone will rest in limiting equilibrium"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-8"
  },
  {
    q: "A circular cylinder of radius r and height h rests on a rough horizontal plane. A gradually increasing horizontal force is applied through the centre of the upper end. If the coefficient of friction is μ, the cylinder will topple before sliding, if",
    options: ["A) r < μh", "B) r ≥ μh", "C) r ≥ 2μh", "D) r = 2μh"],
    correct: 1,
    topic: "Others",
    year: "NDA-8"
  },
  {
    q: "A uniform beam AB of weight W stands with end B on a horizontal floor and end A against a vertical wall inclined at 45° to the vertical in limiting equilibrium. If the two points of contact are equally rough, then the coefficient of friction at each of them is",
    options: ["A) √2 − 1", "B) 1/√2", "C) 1/√3", "D) None of these"],
    correct: 0,
    topic: "Others",
    year: "NDA-8"
  },
  {
    q: "A body is pulled up an inclined rough plane. Let λ be the angle of friction. The required force is least when it makes an angle kλ with the inclined plane, where k =",
    options: ["A) 1/3", "B) 1/2", "C) 1", "D) 2"],
    correct: 2,
    topic: "Others",
    year: "NDA-8"
  },

  // ── Q60 ── DIFFERENTIAL EQUATIONS ────────────────────────────────────────
  {
    q: "Which of the following differential equations has the same order and degree?",
    options: [
      "A) d⁴y/dx⁴ + 8(dy/dx)⁶ + 5y = eˣ",
      "B) 5(d³y/dx³)⁴ + 8(1 + dy/dx)² + 5y = x⁸",
      "C) [1 + (dy/dx)³]^(2/3) = 4d³y/dx³",
      "D) y = x²(dy/dx) + √(1 + (dy/dx)²)"
    ],
    correct: 3,
    topic: "Differential Equations",
    year: "NDA-8"
  },
  {
    q: "y = 4 sin 3x is a solution of the differential equation",
    options: [
      "A) dy/dx + 8y = 0",
      "B) dy/dx − 8y = 0",
      "C) d²y/dx² + 9y = 0",
      "D) d²y/dx² − 9y = 0"
    ],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-8"
  },
  {
    q: "The differential equation of all the lines in the xy-plane is",
    options: [
      "A) dy/dx − x = 0",
      "B) d²y/dx² − x(dy/dx) = 0",
      "C) d²y/dx² = 0",
      "D) d²y/dx² + x = 0"
    ],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-8"
  },
  {
    q: "The solution of the differential equation x cos y dy = (xe^x log x + e^x) dx is",
    options: [
      "A) sin y = (1/x)eˣ + c",
      "B) sin y + eˣ log x + c = 0",
      "C) sin y = eˣ log x + c",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-8"
  },
  {
    q: "The solution of the equation dy/dx = e^(x−y) + x²e^(−y) is",
    options: [
      "A) eʸ = eˣ + x³/3 + c",
      "B) eʸ = eˣ + 2x + c",
      "C) eʸ = eˣ + x³ + c",
      "D) y = eˣ + c"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-8"
  },
  {
    q: "The solution of the differential equation dy/dx + (1+x²)/x = 0 is",
    options: [
      "A) y = −(1/2)tan⁻¹x + c",
      "B) y + log x + x²/2 + c = 0",
      "C) y = (1/2)tan⁻¹x + c",
      "D) y − log x − x²/2 = c"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-8"
  },

  // ── Q66 ── ALGEBRA ────────────────────────────────────────────────────────
  {
    q: "The value of 2ⁿ{1·3·5···(2n−3)(2n−1)} is",
    options: ["A) (2n)!/n!", "B) (2n)!/2ⁿ", "C) n!/(2n)!", "D) None of these"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "A question paper is divided into two parts A and B and each part contains 5 questions. The number of ways in which a candidate can answer 6 questions selecting at least two questions from each part is",
    options: ["A) 80", "B) 100", "C) 200", "D) None of these"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-8"
  },

  // ── Q68 ── INTEGRAL CALCULUS ──────────────────────────────────────────────
  {
    q: "The value of ∫₀^(π/2) sin x/(1 + cos²x) dx is",
    options: ["A) π/2", "B) π/4", "C) π/3", "D) π/6"],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-8"
  },
  {
    q: "The value of ∫₁² log x dx is",
    options: ["A) log 2/e", "B) log 4", "C) log 4/e", "D) log 2"],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-8"
  },
  {
    q: "The area enclosed by the parabola y² = 4ax and the straight line y = 2ax, is",
    options: ["A) a²/3 sq. unit", "B) 1/(3a²) sq. unit", "C) 1/(3a) sq. unit", "D) 2/(3a) sq. unit"],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-8"
  },

  // ── Q71 ── CONICS ─────────────────────────────────────────────────────────
  {
    q: "If x² + 6x + 20y − 51 = 0, then axis of parabola is",
    options: ["A) x + 3 = 0", "B) x − 3 = 0", "C) x = 1", "D) x + 1 = 0"],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "The equation of the tangent to the parabola y = x² − x at the point where x = 1, is",
    options: ["A) y = −x − 1", "B) y = −x + 1", "C) y = x + 1", "D) y = x − 1"],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "The eccentricity of the conic 4x² + 16y² − 24x − 3y = 1 is",
    options: ["A) √3/2", "B) 1/2", "C) √3/4", "D) √3"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "If the line y = 2x + c be a tangent to the ellipse x²/8 + y²/4 = 1, then c =",
    options: ["A) ±4", "B) ±6", "C) ±1", "D) ±8"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "The equation of the normal to the hyperbola x²/16 − y²/9 = 1 at the point (8, 3√3) is",
    options: ["A) √3x + 2y = 25", "B) x + y = 25", "C) y + 2x = 25", "D) 2x + √3y = 25"],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "The equation of the normal at the point (6, 4) on the hyperbola x²/9 − y²/16 = 3, is",
    options: ["A) 3x + 8y = 50", "B) 3x − 8y = 50", "C) 8x + 3y = 50", "D) 8x − 3y = 50"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },

  // ── Q77 ── HEIGHTS & DISTANCES ────────────────────────────────────────────
  {
    q: "The angle of elevation of the top of a tower at a point on the ground is 30°. If on walking 20 metres toward the tower, the angle of elevation becomes 60°, then the height of the tower is",
    options: ["A) 10 metre", "B) 10/√3 metre", "C) 10√3 metre", "D) None of these"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-8"
  },
  {
    q: "The angle of elevation of a tower at a point distant d metres from its base is 30°. If the tower is 20 metres high, then the value of d is",
    options: ["A) 10√3 m", "B) 20/√3 m", "C) 20√3 m", "D) 10 m"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-8"
  },

  // ── Q79 ── INTEGRAL CALCULUS ──────────────────────────────────────────────
  {
    q: "∫ sec⁴x tan x dx =",
    options: [
      "A) (1/4)sec⁴x + c",
      "B) 4sec⁴x + c",
      "C) sec³x/3 + c",
      "D) 3sec³x + c"
    ],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-8"
  },
  {
    q: "∫ e^(−x) cosec²(2e^(−x) + 5) dx =",
    options: [
      "A) (1/2)cot(2e^(−x)+5) + c",
      "B) −(1/2)cot(2e^(−x)+5) + c",
      "C) 2cot(2e^(−x)+5) + c",
      "D) −2cot(2e^(−x)+5) + c"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-8"
  },

  // ── Q81 ── QUADRATICS ─────────────────────────────────────────────────────
  {
    q: "The value of k for which the equation (k−2)x² + 8x + k + 4 = 0 has both real, distinct and negative roots is",
    options: ["A) 0", "B) 2", "C) 3", "D) −4"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "If k ∈ (−∞,−2) ∪ (2,∞), then the roots of the equation x² + 2kx + 4 = 0 are",
    options: ["A) Complex", "B) Real and unequal", "C) Real and equal", "D) One real and one imaginary"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "If the equation (m−n)x² + (n−l)x + l−m = 0 has equal roots, then l, m and n satisfy",
    options: ["A) 2l = m + n", "B) 2m = n + l", "C) m = n + l", "D) l = m + n"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "The least integer k which makes the roots of the equation x² + 5x + k = 0 imaginary is",
    options: ["A) 4", "B) 5", "C) 6", "D) 7"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "The roots of 4x² + 6px + 1 = 0 are equal, then the value of p is",
    options: ["A) 4/5", "B) 1/3", "C) 2/3", "D) 4/3"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "The value of k for which one of the roots of x² − x + 3k = 0 is double of one of the roots of x² − x + k = 0 is",
    options: ["A) 1", "B) −2", "C) 2", "D) None of these"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "Let α, β be the roots of x² − x + p = 0 and γ, δ be the roots of x² − 4x + q = 0. If α, β, γ, δ are in G.P., then integral values of p, q are respectively",
    options: ["A) −2, −32", "B) −2, 3", "C) −6, 3", "D) −6, −32"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "If AM of the roots of a quadratic equation is 8/5 and AM of their reciprocals is 8/7, then the equation is",
    options: [
      "A) 5x² − 16x + 7 = 0",
      "B) 7x² − 16x + 5 = 0",
      "C) 7x² − 16x + 8 = 0",
      "D) 3x² − 12x + 7 = 0"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "If 1−i is a root of the equation x² − ax + b = 0, then b =",
    options: ["A) −2", "B) −1", "C) 1", "D) 2"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-8"
  },

  // ── Q90 ── SEQUENCES & SERIES ─────────────────────────────────────────────
  {
    q: "If a₁,a₂,a₃,...,a₂₄ are in AP and a₁+a₅+a₁₀+a₁₅+a₂₀+a₂₄ = 225, then a₁+a₂+...+a₂₄ =",
    options: ["A) 909", "B) 75", "C) 750", "D) 900"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "If the roots of the equation x³ − 12x² + 39x − 28 = 0 are in AP, then their common difference will be",
    options: ["A) ±1", "B) ±2", "C) ±3", "D) ±4"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "If the first term of a G.P. a₁,a₂,a₃,... is unity such that 4a₂ + 5a₃ is least, then the common ratio of G.P. is",
    options: ["A) −2/5", "B) −3/5", "C) 2/5", "D) None of these"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-8"
  },

  // ── Q93 ── STRAIGHT LINES ─────────────────────────────────────────────────
  {
    q: "The angle between the lines joining the points of intersection of line y = 3x + 2 and the curve x² + 2xy + 3y² + 4x + 8y − 11 = 0 to the origin, is",
    options: [
      "A) tan⁻¹(3/(2√2))",
      "B) tan⁻¹(2√2/3)",
      "C) tan⁻¹(√3)",
      "D) tan⁻¹(2√2)"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "If the lines ax² + 2hxy + by² = 0 represents the adjacent sides of a parallelogram, then the equation of second diagonal if one is lx + my = 1, will be",
    options: [
      "A) (am + hl)x = (bl + hm)y",
      "B) (am − hl)x = (bl − hm)y",
      "C) (am − hl)x = (bl + hm)y",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "If the pair of lines ax² + 2(a+b)xy + by² = 0 lie along diameters of a circle and divide the circle into four sectors such that the area of one of the sectors is thrice the area of another sector then",
    options: [
      "A) 3a² + 10ab + 3b² = 0",
      "B) 3a² + 2ab + 3b² = 0",
      "C) 3a² − 10ab + 3b² = 0",
      "D) 3a² − 2ab + 3b² = 0"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "The distance of the point (b cos θ, b sin θ) from origin is",
    options: ["A) b cot θ", "B) b", "C) b tan θ", "D) b√2"],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "The distance of the middle point of the line joining the points (a sin θ, 0) and (0, a cos θ) from the origin is",
    options: ["A) a/2", "B) (1/2)a(sin θ + cos θ)", "C) a(sin θ + cos θ)", "D) a"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "The line 3x + 2y = 24 meets y-axis at A and x-axis at B. The perpendicular bisector of AB meets the line through (0,−1) parallel to x-axis at C. The area of triangle ABC is",
    options: ["A) 182 sq. units", "B) 91 sq. units", "C) 48 sq. units", "D) None of these"],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "A pair of straight lines drawn through the origin form with the line 2x + 3y = 6 an isosceles right angled triangle. The lines and the area of the triangle formed is",
    options: [
      "A) x − 5y = 0; 5x + y = 0; Δ = 36/13",
      "B) 3x − y = 0; x + 3y = 0; Δ = 12/17",
      "C) 5x − y = 0; x + 5y = 0; Δ = 13/5",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "The diagonals of a parallelogram PQRS are along the lines x + 3y = 4 and 6x − 2y = 7. Then PQRS must be a",
    options: ["A) Rectangle", "B) Square", "C) Cyclic quadrilateral", "D) Rhombus"],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },

  // ── Q101 ── COMPLEX NUMBERS / TRIGONOMETRY ────────────────────────────────
  {
    q: "If cos α + cos β + cos γ = sin α + sin β + sin γ = 0, then cos 3α + cos 3β + cos 3γ equals to",
    options: ["A) 0", "B) cos(α+β+γ)", "C) 3cos(α+β+γ)", "D) 3sin(α+β+γ)"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-8"
  },
  {
    q: "If zᵣ = cos(rα/n²) + i sin(rα/n²), where r = 1,2,...,n, then lim(n→∞) z₁z₂z₃...zₙ is equal to",
    options: [
      "A) cos α + i sin α",
      "B) cos(α/2) + i sin(α/2)",
      "C) e^(iα/2)",
      "D) ∛(e^(iα))"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "If the cube roots of unity be 1, ω, ω², then the roots of the equation (x−1)³ + 8 = 0 are",
    options: [
      "A) −1, 1+2ω, 1+2ω²",
      "B) −1, 1−2ω, 1−2ω²",
      "C) −1, −1, −1",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "If 1, ω, ω², ..., ωⁿ⁻¹ are the n nth roots of unity, then (1−ω)(1−ω²)···(1−ωⁿ⁻¹) equals",
    options: ["A) 0", "B) 1", "C) n", "D) n²"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-8"
  },

  // ── Q105 ── CONTINUITY & DIFFERENTIABILITY ─────────────────────────────────
  {
    q: "At the point x = 1, the given function f(x) = {x³−1, 1 < x < ∞; x−1, −∞ < x ≤ 1} is",
    options: [
      "A) Continuous and differentiable",
      "B) Continuous and not differentiable",
      "C) Discontinuous and differentiable",
      "D) Discontinuous and not differentiable"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "Which of the following function is even function?",
    options: [
      "A) f(x) = (aˣ+1)/(aˣ−1)",
      "B) f(x) = x((aˣ−1)/(aˣ+1))",
      "C) f(x) = (aˣ−a^(−x))/(aˣ+a^(−x))",
      "D) f(x) = sin x"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "If f(x) = log((1+x)/(1−x)), then f(x) is",
    options: [
      "A) Even function",
      "B) f(x₁)f(x₂) = f(x₁+x₂)",
      "C) f(x₁)/f(x₂) = f(x₁−x₂)",
      "D) Odd function"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "lim(x→a) (x^(−1) − a^(−1))/(x − a) =",
    options: ["A) 1/a", "B) −1/a", "C) 1/a²", "D) −1/a²"],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "lim(x→∞) ((x+2)/(x+1))^(x+3) is",
    options: ["A) 1", "B) e", "C) 2e", "D) 3e"],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "The function f(x) = {(x² + e^(1/(2−x)))⁻¹, x ≠ 2; k, x = 2} is continuous from right at x = 2, then k is equal to",
    options: ["A) 0", "B) 1/4", "C) −1/4", "D) None of these"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-8"
  },
  {
    q: "For the function f(x) = (logₑ(1+x) − logₑ(1−x))/x to be continuous at x = 0, the value of f(0) should be",
    options: ["A) −1", "B) 0", "C) −2", "D) 2"],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-8"
  },

  // ── Q112 ── CIRCLES / STRAIGHT LINES ──────────────────────────────────────
  {
    q: "Let L₁ be a straight line passing through the origin and L₂ be the straight line x + y = 1. If the intercepts made by the circle x² + y² − x + 3y = 0 on L₁ and L₂ are equal, then which of the following equations can represent L₁?",
    options: ["A) x + y = 0", "B) x − y = 0", "C) x + 7y = 0", "D) x − 7y = 0"],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },
  {
    q: "The area of the triangle formed by joining the origin to the points of intersection of the line x√5 + 2y = 3√5 and circle x² + y² = 10 is",
    options: ["A) 3", "B) 4", "C) 5", "D) 6"],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-8"
  },

  // ── Q114 ── BINOMIAL THEOREM ──────────────────────────────────────────────
  {
    q: "The sum of the coefficients in the expansion of (x+y)ⁿ is 4096. The greatest coefficient in the expansion is",
    options: ["A) 1024", "B) 924", "C) 824", "D) 724"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-8"
  },
  {
    q: "If the sum of the coefficients in the expansion of (αx² − 2x + 1)³⁵ is equal to the sum of the coefficients in the expansion of (x − αy)³⁵, then α =",
    options: ["A) 0", "B) 1", "C) May be any real number", "D) No such value exists"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-8"
  },

  // ── Q116 ── MATRICES & DETERMINANTS ──────────────────────────────────────
  {
    q: "In a △ABC, if |1,a,b; 1,c,a; 1,b,c| = 0, then sin²A + sin²B + sin²C =",
    options: ["A) 9/4", "B) 4/9", "C) 1", "D) 3√3"],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-8"
  },
  {
    q: "For positive numbers x, y and z the numerical value of the determinant |1, logₓy, logₓz; logᵧx, 1, logᵧz; log_z x, log_z y, 1| is",
    options: ["A) 0", "B) 1", "C) logₑ(xyz)", "D) None of these"],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-8"
  },
  {
    q: "l, m, n are the pth, qth and rth terms of a G.P., all positive, then |log l, p, 1; log m, q, 1; log n, r, 1| equals",
    options: ["A) −1", "B) 2", "C) 1", "D) 0"],
    correct: 3,
    topic: "Matrices & Determinants",
    year: "NDA-8"
  },
  {
    q: "If xᵃyᵇ = eᵐ, xᶜyᵈ = eⁿ, Δ₁ = |m,b; n,d|, Δ₂ = |a,m; c,n| and Δ₃ = |a,b; c,d|, then the values of x and y are respectively",
    options: [
      "A) e^(Δ₁/Δ₃) and e^(Δ₂/Δ₃)",
      "B) e^(Δ₂/Δ₁) and e^(Δ₃/Δ₁)",
      "C) log(Δ₁/Δ₃) and log(Δ₂/Δ₃)",
      "D) e^(Δ₁/Δ₃) and e^(Δ₂/Δ₃)"
    ],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-8"
  },
  {
    q: "If a, b, c be positive and not all equal, then the value of the determinant |a,b,c; b,c,a; c,a,b| is",
    options: ["A) −ve", "B) +ve", "C) Depends on a,b,c", "D) None of these"],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-8"
  },

];

// ═══════════════════════════════════════════════════════════════════════════════
//  QUESTION BANK — TARA/NDA-NA/Mathematics/09
//  All 120 Questions extracted directly from the PDF
//  correct: 0=A  1=B  2=C  3=D
// ═══════════════════════════════════════════════════════════════════════════════

const QUESTION_BANK_9 = [

  // ── Q1 ── STATICS / FRICTION ──────────────────────────────────────────────
  {
    q: "A rough plane is inclined at an angle α to the horizon. A body is just to slide due to its own weight. The angle of friction would be",
    options: ["A) tan⁻¹α", "B) α", "C) tan α", "D) 2α"],
    correct: 1,
    topic: "Others",
    year: "NDA-9"
  },
  {
    q: "A particle is resting on a rough inclined plane with inclination α. The angle of friction is λ. The particle will be at rest if and only if",
    options: ["A) α > λ", "B) α ≥ λ", "C) α ≤ λ", "D) α < λ"],
    correct: 2,
    topic: "Others",
    year: "NDA-9"
  },
  {
    q: "The relation between the coefficient of friction (μ) and the angle of friction (λ) is given by",
    options: ["A) μ = cos λ", "B) μ = sin λ", "C) μ = tan λ", "D) μ = cot λ"],
    correct: 2,
    topic: "Others",
    year: "NDA-9"
  },
  {
    q: "A rough inclined plane has its angle of inclination equal to 45° and μ = 0.5. The magnitude of the least force in kg wt, parallel to the plane required to move a body of 4 kg up the plane is",
    options: ["A) 3√2", "B) 2√2", "C) √2", "D) 1/√2"],
    correct: 0,
    topic: "Others",
    year: "NDA-9"
  },
  {
    q: "A body of weight W rests on a rough plane whose coefficient of friction is μ (= tan λ) which is inclined at an angle α with the horizon. The least force required to pull the body up the plane is",
    options: [
      "A) 2W sin(α + λ)",
      "B) W sin(α + λ)",
      "C) W sin(α − λ)",
      "D) 2W sin(α − λ)"
    ],
    correct: 1,
    topic: "Others",
    year: "NDA-9"
  },

  // ── Q6 ── CENTRE OF GRAVITY ───────────────────────────────────────────────
  {
    q: "A body consists of a solid cylinder with radius a and height a together with a solid hemisphere of radius a placed on the base of the cylinder. The centre of gravity of the complete body is",
    options: [
      "A) Inside the cylinder",
      "B) Inside the hemisphere",
      "C) On the interface between the two",
      "D) Outside both"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-9"
  },
  {
    q: "The centre of gravity G of three particles of equal mass placed at the three vertices of a right angled isosceles triangle whose hypotenuse is equal to 8 cm is on the median through A such that AG is",
    options: ["A) 4/3", "B) 5/3", "C) 8/3", "D) 10/3"],
    correct: 2,
    topic: "Others",
    year: "NDA-9"
  },

  // ── Q8 ── MATRICES & DETERMINANTS ─────────────────────────────────────────
  {
    q: "If A = [i, 0; 0, i/2] (i = √(−1)), then A⁻¹ =",
    options: [
      "A) [i, 0; 0, i/2]",
      "B) [−i, 0; 0, −2i]",
      "C) [i, 0; 0, 2i]",
      "D) [0, i; 2i, 0]"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-9"
  },
  {
    q: "If A is a non-singular matrix, then A(adj A) =",
    options: ["A) A", "B) I", "C) |A|I", "D) |A|²I"],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-9"
  },
  {
    q: "The element of second row and third column in the inverse of [1,2,1; 2,1,0; −1,0,1] is",
    options: ["A) −2", "B) −1", "C) 1", "D) 2"],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-9"
  },
  {
    q: "The determinant |1+i, 1−i, i; 1−i, i, 1+i; i, 1+i, 1−i| =",
    options: ["A) −4 − 7i", "B) 4 + 7i", "C) 3 + 7i", "D) 7 + 4i"],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-9"
  },
  {
    q: "If |x+1, 3, 5; 2, x+2, 5; 2, 3, x+4| = 0, then x =",
    options: ["A) 1, 9", "B) −1, 9", "C) −1, −9", "D) 1, −9"],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-9"
  },

  // ── Q13 ── SETS ───────────────────────────────────────────────────────────
  {
    q: "Let S = {0, 1, 5, 4, 7}. Then the total number of subsets of S is",
    options: ["A) 64", "B) 32", "C) 40", "D) 20"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "The number of non-empty subsets of the set {1, 2, 3, 4} is",
    options: ["A) 15", "B) 14", "C) 16", "D) 17"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "The smallest set A such that A ∪ {1, 2} = {1, 2, 3, 5, 9} is",
    options: ["A) {2, 3, 5}", "B) {3, 5, 9}", "C) {1, 2, 5, 9}", "D) None of these"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-9"
  },

  // ── Q16 ── RELATIONS ──────────────────────────────────────────────────────
  {
    q: "Let R = {(a, a)} be a relation on a set A. Then R is",
    options: [
      "A) Symmetric",
      "B) Antisymmetric",
      "C) Symmetric and antisymmetric",
      "D) Neither symmetric nor anti-symmetric"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "The relation 'is subset of' on the power set P(A) of a set A is",
    options: ["A) Symmetric", "B) Anti-symmetric", "C) Equivalency relation", "D) None of these"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "The relation R defined on a set A is antisymmetric if (a,b) ∈ R ⟹ (b,a) ∈ R for",
    options: [
      "A) Every (a, b) ∈ R",
      "B) No (a, b) ∈ R",
      "C) No (a, b), a ≠ b, ∈ R",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "In the set A = {1, 2, 3, 4, 5}, a relation R is defined by R = {(x, y) | x, y ∈ A and x < y}. Then R is",
    options: ["A) Reflexive", "B) Symmetric", "C) Transitive", "D) None of these"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "Let A be the non-void set of the children in a family. The relation 'x is a brother of y' on A is",
    options: ["A) Reflexive", "B) Symmetric", "C) Transitive", "D) None of these"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-9"
  },

  // ── Q21 ── FUNCTIONS ──────────────────────────────────────────────────────
  {
    q: "The graph of the function y = f(x) is symmetrical about the line x = 2, then",
    options: [
      "A) f(x) = −f(−x)",
      "B) f(2 + x) = f(2 − x)",
      "C) f(x) = f(−x)",
      "D) f(x + 2) = f(x − 2)"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "If f(x) = (x+1)/(x−1) = 1/y, then f(y) =",
    options: ["A) x", "B) x + 1", "C) x − 1", "D) 1 − x"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-9"
  },

  // ── Q23 ── LIMITS ─────────────────────────────────────────────────────────
  {
    q: "lim(x→0) (e^(sin x) − 1)/x =",
    options: ["A) 1", "B) e", "C) 1/e", "D) None of these"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "lim(x→∞) √x(√(x+5) − √x) =",
    options: ["A) 5", "B) 3", "C) 5/2", "D) 3/2"],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-9"
  },

  // ── Q25 ── CONTINUITY & DIFFERENTIABILITY ─────────────────────────────────
  {
    q: "The value of m for which the function f(x) = {mx², x ≤ 1; 2x, x > 1} is differentiable at x = 1, is",
    options: ["A) 0", "B) 1", "C) 2", "D) Does not exist"],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "If f(x) = {sin 2x/(5x), when x ≠ 0; k, when x = 0} is continuous at x = 0, then the value of k will be",
    options: ["A) 1", "B) 2/5", "C) −2/5", "D) None of these"],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "If f(x) = {1 + x², when 0 ≤ x ≤ 1; 1 − x, when x > 1}, then",
    options: [
      "A) lim(x→1⁺) f(x) ≠ 0",
      "B) lim(x→1⁻) f(x) ≠ 2",
      "C) f(x) is discontinuous at x = 1",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-9"
  },

  // ── Q28 ── APPLICATIONS OF DERIVATIVES ────────────────────────────────────
  {
    q: "The point(s) on the curve y³ + 3x² = 12y where the tangent is vertical (parallel to y-axis), is (are)",
    options: [
      "A) (±4/√3, −2)",
      "B) (±√11/3, 1)",
      "C) (0, 0)",
      "D) (±4/√3, 2)"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "Let f(x) = ∫₀ˣ (cos t)/t dt, x > 0, then f(x) has",
    options: [
      "A) Maxima when n = −2, −4, −6,...",
      "B) Maxima when n = −1, −3, −5,...",
      "C) Minima when n = 0, 2, 4,...",
      "D) Minima when n = 1, 3, 5,..."
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "If f(x) = x² + 2bx + 2c² and g(x) = −x² − 2cx + b² such that min f(x) > max g(x), then the relation between b and c is",
    options: [
      "A) No real value of b and c",
      "B) 0 < c < b√2",
      "C) |c| < |b|√2",
      "D) |c| > |b|√2"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-9"
  },

  // ── Q31 ── CIRCLES ────────────────────────────────────────────────────────
  {
    q: "The intercept on the line y = x by the circle x² + y² − 2x = 0 is AB. Equation of the circle with AB as a diameter is",
    options: [
      "A) x² + y² − x − y = 0",
      "B) x² + y² − 2x − y = 0",
      "C) x² + y² − x + y = 0",
      "D) x² + y² + x − y = 0"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "If θ is the angle subtended at P(x₁, y₁) by the circle S = x² + y² + 2gx + 2fy + c = 0, then",
    options: [
      "A) cot θ = √s₁/√(g² + f² − c)",
      "B) cot(θ/2) = √s₁/√(g² + f² − c)",
      "C) tan θ = 2√(g² + f² − c)/√s₁",
      "D) None of these"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },

  // ── Q33 ── CONICS ─────────────────────────────────────────────────────────
  {
    q: "The equation of the parabola whose vertex and focus lie on the x-axis at distance a and a′ from the origin, is",
    options: [
      "A) y² = 4(a′ − a)(x − a)",
      "B) y² = 4(a′ − a)(x + a)",
      "C) y² = 4(a′ + a)(x − a)",
      "D) y² = 4(a′ + a)(x + a)"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "The focus of the parabola y² + 4y − 4x = 0 is",
    options: ["A) (0, 2)", "B) (1, 2)", "C) (2, 0)", "D) (2, 1)"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "The foci of 16x² + 25y² = 400 are",
    options: ["A) (±3, 0)", "B) (0, ±3)", "C) (3, −3)", "D) (−3, 3)"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "Eccentricity of the ellipse 9x² + 25y² = 225 is",
    options: ["A) 3/5", "B) 4/5", "C) 9/25", "D) √34/5"],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "The equation of the directrices of the conic x² + 2x − y² + 5 = 0 are",
    options: ["A) x = ±1", "B) y = ±2", "C) y = ±√2", "D) x = ±√3"],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "Foci of the hyperbola x²/16 − (y−2)²/9 = 1 are",
    options: [
      "A) (5, 2), (−5, 2)",
      "B) (5, 2), (5, −2)",
      "C) (5, 2), (−5, −2)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },

  // ── Q39 ── INTEGRAL CALCULUS ──────────────────────────────────────────────
  {
    q: "∫ (x² + x − 6)/((x−2)(x−1)) dx =",
    options: [
      "A) x + 2log(x−1) + c",
      "B) 2x + 2log(x−1) + c",
      "C) x + 4log(1−x) + c",
      "D) x + 4log(x−1) + c"
    ],
    correct: 3,
    topic: "Integral Calculus",
    year: "NDA-9"
  },
  {
    q: "∫ dx/(4cos³2x − 3cos2x) =",
    options: [
      "A) (1/3)log|sec 6x + tan 6x| + c",
      "B) (1/6)log|sec 6x + tan 6x| + c",
      "C) log|sec 6x + tan 6x| + c",
      "D) None of these"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-9"
  },

  // ── Q41 ── DIFFERENTIATION (PARAMETRIC) ───────────────────────────────────
  {
    q: "If cos x = 1/√(1+t²) and sin y = t/√(1+t²), then dy/dx =",
    options: ["A) −1", "B) (1−t)/(1+t²)", "C) 1/(1+t²)", "D) 1"],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "If x = a(cos θ + θ sin θ), y = a(sin θ − θ cos θ), then dy/dx =",
    options: ["A) cos θ", "B) tan θ", "C) sec θ", "D) cosec θ"],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "If x = a cos⁴θ, y = a sin⁴θ, then dy/dx at θ = 3π/4 is",
    options: ["A) −1", "B) 1", "C) −a²", "D) a²"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "If x = sin⁻¹(3t − 4t³) and y = cos⁻¹√(1−t²), then dy/dx is equal to",
    options: ["A) 1/2", "B) 2/5", "C) 3/2", "D) 1/3"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "If x = a(t − 1/t), y = a(t + 1/t), then dy/dx =",
    options: ["A) y/x", "B) −y/x", "C) x/y", "D) −x/y"],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "If x = sin t cos 2t and y = cos t sin 2t, then at t = π/4, the value of dy/dx is equal to",
    options: ["A) −2", "B) 2", "C) 1/2", "D) −1/2"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-9"
  },
  {
    q: "If ln(x + y) = 2xy, then y′(0) =",
    options: ["A) 1", "B) −1", "C) 2", "D) 0"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-9"
  },

  // ── Q48 ── SEQUENCES / INEQUALITIES ───────────────────────────────────────
  {
    q: "If a, b, c, d are positive real numbers such that a + b + c + d = 2, then M = (a+b)(c+d) satisfies the relation",
    options: ["A) 0 < M ≤ 1", "B) 1 ≤ M ≤ 2", "C) 2 ≤ M ≤ 3", "D) 3 ≤ M ≤ 4"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "Suppose a, b, c are in AP and a², b², c² are in GP. If a < b < c and a + b + c = 3/2, then the value of a is",
    options: ["A) 1/(2√2)", "B) 1/(2√3)", "C) 1/2 − 1/√3", "D) 1/2 − 1/√2"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "nth term of the series 1 + 4/5 + 7/5² + 10/5³ + ... will be",
    options: [
      "A) (3n+1)/5^(n−1)",
      "B) (3n−1)/5ⁿ",
      "C) (3n−2)/5^(n−1)",
      "D) (3n+2)/5^(n−1)"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-9"
  },

  // ── Q51 ── COMPLEX NUMBERS ────────────────────────────────────────────────
  {
    q: "Suppose z₁, z₂, z₃ are the vertices of an equilateral triangle inscribed in the circle |z| = 2. If z₁ = 1 + i√3, then values of z₃ and z₂ are respectively",
    options: [
      "A) −2, 1 − i√3",
      "B) 2, 1 + i√3",
      "C) 1 + i√3, −2",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "If the complex numbers z₁, z₂ and the origin form an equilateral triangle, then z₁² + z₂² =",
    options: ["A) z₁z₂", "B) z₁z̄₂", "C) z̄₂z₁", "D) |z₁|² + |z₂|²"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "If at least one value of the complex number z = x + iy satisfies the condition |z + √2| = a² − 3a + 2 and the inequality |z + i√2| < a², then",
    options: ["A) a > 2", "B) a = 2", "C) a < 2", "D) None of these"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "If z, iz and z + iz are the vertices of a triangle whose area is 2 units, then the value of |z| is",
    options: ["A) −2", "B) 2", "C) 4", "D) 8"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-9"
  },

  // ── Q55 ── 3D GEOMETRY ────────────────────────────────────────────────────
  {
    q: "The number of straight lines that are equally inclined to the three dimensional co-ordinate axes, is",
    options: ["A) 2", "B) 4", "C) 6", "D) 8"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "The equation of the plane passing through the line (x−1)/5 = (y+2)/6 = (z−3)/4 and the point (4, 3, 7) is",
    options: [
      "A) 4x + 8y + 7z = 41",
      "B) 4x − 8y + 7z = 41",
      "C) 4x − 8y − 7z = 41",
      "D) 4x − 8y + 7z = 39"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "A plane which passes through the point (3, 2, 0) and the line (x−3)/1 = (y−6)/5 = (z−4)/4 is",
    options: [
      "A) x − y + z = 1",
      "B) x + y + z = 5",
      "C) x + 2y − z = 0",
      "D) 2x − y + z = 5"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "The ratio in which the line joining the points (2, 4, 5) and (3, 5, −4) is divided by the yz-plane is",
    options: ["A) 2 : 3", "B) 3 : 2", "C) −2 : 3", "D) 4 : −3"],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "The angle between the line x/2 = y/3 = z/4 and the plane 3x + 2y − 3z = 4 is",
    options: [
      "A) 45°",
      "B) 0°",
      "C) cos⁻¹(24/√(29·22))",
      "D) 90°"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "The line joining the points (3, 5, −7) and (−2, 1, 8) meets the yz-plane at point",
    options: [
      "A) (0, 13/5, 2)",
      "B) (2, 0, 13/5)",
      "C) (0, 2, 13/5)",
      "D) (2, 2, 0)"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-9"
  },

  // ── Q61 ── TRIGONOMETRY ───────────────────────────────────────────────────
  {
    q: "The circular wire of diameter 10 cm is cut and placed along the circumference of a circle of diameter 1 metre. The angle subtended by the wire at the centre of the circle is equal to",
    options: ["A) π/4 radian", "B) π/3 radian", "C) π/5 radian", "D) π/10 radian"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "The value of sin²5° + sin²10° + sin²15° + ... + sin²85° + sin²90° is equal to",
    options: ["A) 7", "B) 8", "C) 9", "D) 9½"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "If 3π/4 < α < π, then √(cosec²α + 2cot α) is equal to",
    options: [
      "A) 1 + cot α",
      "B) 1 − cot α",
      "C) −1 − cot α",
      "D) −1 + cot α"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "If a cos³α + 3a cosα sin²α = m and a sin³α + 3a cos²α sinα = n, then (m+n)^(2/3) + (m−n)^(2/3) is equal to",
    options: ["A) 2a²", "B) 2a^(1/3)", "C) 2a^(2/3)", "D) 2a³"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "If cos(θ − α) = a, sin(θ + β) = b, then cos²(α − β) + 2ab sin(α − β) is equal to",
    options: ["A) 4a²b²", "B) a² − b²", "C) a² + b²", "D) −a²b²"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "If sin A = n sin B, then (n−1)/(n+1) · tan((A+B)/2) =",
    options: [
      "A) sin((A−B)/2)",
      "B) tan((A−B)/2)",
      "C) cot((A−B)/2)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "If 2cos θ = x + 1/x, then x³ + 1/x³ =",
    options: ["A) cos 3θ", "B) 2cos 3θ", "C) (1/2)cos 3θ", "D) (1/3)cos 3θ"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "If sin x + cosec x = 2, then sinⁿx + cosecⁿx is equal to",
    options: ["A) 2", "B) 2ⁿ", "C) 2^(n−1)", "D) 2^(n−2)"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "If tan θ = (sin α − cos α)/(sin α + cos α), then sin α + cos α and sin α − cos α must be equal to",
    options: [
      "A) √2 cosθ, √2 sinθ",
      "B) √2 sinθ, √2 cosθ",
      "C) √2 sinθ, √2 sinθ",
      "D) √2 cosθ, √2 cosθ"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "If cos⁶α + sin⁶α + K sin²2α = 1, then K =",
    options: ["A) 4/3", "B) 3/4", "C) 1/2", "D) 2"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-9"
  },

  // ── Q71 ── ALGEBRA / INEQUALITIES ─────────────────────────────────────────
  {
    q: "The number of real values of x for which the equality |3x² + 12x + 6| = 5x + 16 holds good is",
    options: ["A) 4", "B) 3", "C) 2", "D) 1"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "If x is real and satisfies x + 2 > √(x + 4), then",
    options: ["A) x < −2", "B) x > 0", "C) −3 < x < 0", "D) −3 < x < 4"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "The complete solution of the inequation x² − 4x < 12 is",
    options: ["A) x < −2 or x > 6", "B) −6 < x < 2", "C) 2 < x < 6", "D) −2 < x < 6"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "The number of roots of the equation log(−2x) = 2log(x+1) are",
    options: ["A) 3", "B) 2", "C) 1", "D) None of these"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "The set of all real numbers x for which x² − |x + 2| + x > 0, is",
    options: [
      "A) (−∞, −2) ∪ (2, ∞)",
      "B) (−∞, −√2) ∪ (√2, ∞)",
      "C) (−∞, −1) ∪ (1, ∞)",
      "D) (√2, ∞)"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "If x² + 2ax + 10 − 3a > 0 for all x ∈ R, then",
    options: ["A) −5 < a < 2", "B) a < −5", "C) a > 5", "D) 2 < a < 5"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "The roots of the equation x⁴ − 4x³ + 6x² − 4x + 1 = 0 are",
    options: ["A) 1, 1, 1, 1", "B) 2, 2, 2, 2", "C) 3, 1, 3, 1", "D) 1, 2, 1, 2"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "If the roots of the equation 8x³ − 14x² + 7x − 1 = 0 are in GP, then the roots are",
    options: ["A) 1, 1/2, 1/4", "B) 2, 4, 8", "C) 3, 6, 12", "D) None of these"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "If the sum of the two roots of the equation 4x³ + 16x² − 9x − 36 = 0 is zero, then the roots are",
    options: [
      "A) 1, 2, −2",
      "B) −2, 2/3, −2/3",
      "C) −3, 3/2, −3/2",
      "D) −4, 3/2, −3/2"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-9"
  },

  // ── Q80 ── DIFFERENTIAL EQUATIONS ────────────────────────────────────────
  {
    q: "d³y/dx³ + 2[1 + d²y/dx²] = 1 has degree and order as",
    options: ["A) 1, 3", "B) 2, 3", "C) 3, 2", "D) 3, 1"],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-9"
  },
  {
    q: "The differential equation whose solution is y = c₁ cos ax + c₂ sin ax (where c₁, c₂ are arbitrary constants) is",
    options: [
      "A) d²y/dx² + y² = 0",
      "B) d²y/dx² + a²y = 0",
      "C) d²y/dx² + ay² = 0",
      "D) d²y/dx² − a²y = 0"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-9"
  },
  {
    q: "The differential equation for the line y = mx + c (where c is arbitrary constant) is",
    options: [
      "A) dy/dx = m",
      "B) dy/dx + m = 0",
      "C) dy/dx = 0",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-9"
  },
  {
    q: "The general solution of x²(dy/dx) = 2 is",
    options: [
      "A) y = c + 2/x",
      "B) y = c − 2/x",
      "C) y = 2cx",
      "D) y = c − 3/x²"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-9"
  },
  {
    q: "The solution of dy/dx = x log x is",
    options: [
      "A) y = x² log x − x²/2 + c",
      "B) y = (x²/2) log x − x² + c",
      "C) y = (1/2)x² + (1/2)x² log x + c",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-9"
  },
  {
    q: "The solution of the differential equation dy/dx = 1 + x + y + xy is",
    options: [
      "A) log(1 + y) = x + x²/2 + c",
      "B) (1 + y)² = x + x²/2 + c",
      "C) log(1 + y) = log(1 + x) + c",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-9"
  },

  // ── Q86 ── INVERSE TRIGONOMETRY ───────────────────────────────────────────
  {
    q: "The greatest and the least value of (sin⁻¹x)³ + (cos⁻¹x)³ are",
    options: [
      "A) −π/2, π/2",
      "B) −π³/8, π³/8",
      "C) 7π³/8, π³/32",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "If a < 1/32, then the number of solutions of (sin⁻¹x)³ + (cos⁻¹x)³ = aπ³ is",
    options: ["A) 0", "B) 1", "C) 2", "D) Infinite"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "If k ≤ sin⁻¹x + cos⁻¹x + tan⁻¹x ≤ K, then",
    options: [
      "A) k = 0, K = π",
      "B) k = 0, K = π/2",
      "C) k = π/2, K = π",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-9"
  },

  // ── Q89 ── HEIGHTS & DISTANCES ────────────────────────────────────────────
  {
    q: "The angle of elevation of the top of a pillar at any point A on the ground is 15°. On walking 40 metres towards the pillar, the angle becomes 30°. The height of the pillar is",
    options: [
      "A) 40 metres",
      "B) 20 metres",
      "C) 20√3 metres",
      "D) (40/3)√3 metres"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-9"
  },
  {
    q: "The top of a hill observed from the top and bottom of a building of height h is at the angle of elevation p and q respectively. The height of the hills is",
    options: [
      "A) h cot q/(cot q − cot p)",
      "B) h cot p/(cot p − cot q)",
      "C) h tan p/(tan p − tan q)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-9"
  },

  // ── Q91 ── BINOMIAL THEOREM ───────────────────────────────────────────────
  {
    q: "In the expansion of (5^(1/2) + 7^(1/8))^1024, the number of integral terms is",
    options: ["A) 128", "B) 129", "C) 130", "D) 131"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "The number of terms which are free from radical signs in the expansion of (y^(1/5) + x^(1/10))^55 is",
    options: ["A) 5", "B) 6", "C) 7", "D) None of these"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "In a certain test there are n questions. In the test 2^(n-i) students gave wrong answers to at least i questions, where i = 1, 2, ..., n. If the total number of wrong answers given is 2047, then n is equal to",
    options: ["A) 10", "B) 11", "C) 12", "D) 13"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-9"
  },
  {
    q: "The number of times the digit 3 will be written when listing the integers from 1 to 1000 is",
    options: ["A) 269", "B) 300", "C) 271", "D) 302"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-9"
  },

  // ── Q95 ── PROBABILITY & STATISTICS ──────────────────────────────────────
  {
    q: "The binomial distribution for which mean = 6 and variance = 2, is",
    options: [
      "A) (2/3 + 1/3)⁶",
      "B) (2/3 + 1/3)⁹",
      "C) (1/3 + 2/3)⁶",
      "D) (1/3 + 2/3)⁹"
    ],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-9"
  },
  {
    q: "Six boys and six girls sit in a row. What is the probability that the boys and girls sit alternately?",
    options: ["A) 1/462", "B) 1/924", "C) 1/2", "D) None of these"],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-9"
  },
  {
    q: "Cards are drawn one by one at random from a well shuffled full pack of 52 cards until two aces are obtained for the first time. If N is the number of cards required, then P{N = n}, where 2 ≤ n ≤ 50, is",
    options: [
      "A) (n−1)(52−n)(51−n)/(50·49·17·13)",
      "B) 2(n−1)(52−n)(51−n)/(50·49·17·13)",
      "C) 3(n−1)(52−n)(51−n)/(50·49·17·13)",
      "D) 4(n−1)(52−n)(51−n)/(50·49·17·13)"
    ],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-9"
  },
  {
    q: "Let X be a set containing n elements. If two subsets A and B of X are picked at random, the probability that A and B have the same number of elements, is",
    options: [
      "A) ²ⁿCₙ/2²ⁿ",
      "B) 1/²ⁿCₙ",
      "C) 1·3·5···(2n−1)/2ⁿ",
      "D) 3ⁿ/4ⁿ"
    ],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-9"
  },
  {
    q: "If three dice are thrown simultaneously, then the probability of getting a score of 7 is",
    options: ["A) 5/216", "B) 1/6", "C) 5/72", "D) None of these"],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-9"
  },
  {
    q: "Seven white balls and three black balls are randomly placed in a row. The probability that no two black balls are placed adjacently equals",
    options: ["A) 1/2", "B) 7/15", "C) 2/15", "D) 1/3"],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-9"
  },

  // ── Q101 ── VECTOR ALGEBRA ────────────────────────────────────────────────
  {
    q: "a × (b × c) is equal to",
    options: [
      "A) (a·c)b − (a·a)b",
      "B) (a·c)a − (b·c)a",
      "C) (a·c)b − (a·b)c",
      "D) (a·b)c − (a·c)b"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "If a × b = c, b × c = a and a, b, c be moduli of the vectors a, b, c respectively, then",
    options: ["A) a = 1, b = c", "B) c = 1, a = 1", "C) b = 2, c = 2a", "D) b = 1, c = a"],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "If a = 3i − j + 2k, b = 2i + j − k and c = i − 2j + 2k, then (a × b) × c is equal to",
    options: [
      "A) 24i + 7j − 5k",
      "B) 7i − 24j + 5k",
      "C) 12i + 3j − 5k",
      "D) i + j − 7k"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "i × (j × k) =",
    options: ["A) 1", "B) 0", "C) −1", "D) None of these"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "If three unit vectors a, b, c are such that a × (b × c) = b/2, then the vector a makes with b and c respectively the angles",
    options: ["A) 40°, 80°", "B) 45°, 45°", "C) 30°, 60°", "D) 90°, 60°"],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "The locus of a point equidistant from two given points a and b is given by",
    options: [
      "A) [r − (1/2)(a+b)]·(a−b) = 0",
      "B) [r − (1/2)(a−b)]·(a+b) = 0",
      "C) [r − (1/2)(a+b)]·(a+b) = 0",
      "D) [r − (1/2)(a−b)]·(a−b) = 0"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "If the non-zero vectors a and b are perpendicular to each other, then the solution of the equation r × a = b is given by",
    options: [
      "A) r = xa + (1/(a·a))(a × b)",
      "B) r = xb − (1/(b·b))(a × b)",
      "C) r = xa × b",
      "D) r = xb × a"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "If r be position vector of any point on a sphere and a, b are respectively position vectors of the extremities of a diameter, then",
    options: [
      "A) r·(a − b) = 0",
      "B) r·(r − a) = 0",
      "C) (r + a)·(r + b) = 0",
      "D) (r − a)·(r − b) = 0"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-9"
  },
  {
    q: "Angle between the line r = (i + 2j − k) + λ(i − j + k) and the normal to the plane r·(2i − j + k) = 4 is",
    options: [
      "A) sin⁻¹(2√2/3)",
      "B) cos⁻¹(2√2/3)",
      "C) tan⁻¹(2√2/3)",
      "D) cot⁻¹(2√2/3)"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-9"
  },

  // ── Q110 ── INTEGRAL CALCULUS ─────────────────────────────────────────────
  {
    q: "∫₀^π x dx/(1 + sin x) is equal to",
    options: ["A) −π", "B) π/2", "C) π", "D) None of these"],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-9"
  },
  {
    q: "The value of ∫₂³ |1 − x²| dx is",
    options: ["A) 1/3", "B) 14/3", "C) 7/3", "D) 28/3"],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-9"
  },
  {
    q: "If f(x) = |x − 1|, then ∫₀² f(x) dx is",
    options: ["A) 1", "B) 0", "C) 2", "D) −2"],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-9"
  },

  // ── Q113 ── PAIR OF STRAIGHT LINES ───────────────────────────────────────
  {
    q: "The lines represented by the equation ax²(b−c) − xy(ab−bc) + cy²(a−b) = 0 are",
    options: [
      "A) a(b−c)x − c(a−b)y = 0, x + y = 0",
      "B) x + y = 0, x − y = 0",
      "C) a(b−c)x − c(a−b)y = 0, x − y = 0",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "If the equation ax² + 2hxy + by² = 0 represents two lines y = m₁x and y = m₂x, then",
    options: [
      "A) m₁ + m₂ = −2h/b and m₁m₂ = a/b",
      "B) m₁ + m₂ = 2h/b and m₁m₂ = −a/b",
      "C) m₁ + m₂ = 2h/b and m₁m₂ = a/b",
      "D) m₁ + m₂ = 2h/b and m₁m₂ = −ab"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "The nature of straight lines represented by the equation 4x² + 12xy + 9y² = 0 is",
    options: [
      "A) Real and coincident",
      "B) Real and different",
      "C) Imaginary and different",
      "D) None of the above"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },

  // ── Q116 ── COORDINATE GEOMETRY ───────────────────────────────────────────
  {
    q: "The three points (−2, 2), (8, −2) and (−4, −3) are the vertices of",
    options: [
      "A) An isosceles triangle",
      "B) An equilateral triangle",
      "C) A right angled triangle",
      "D) None of these"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "The points (a/√3, a), (2a/√3, 2a) and (a/√3, 3a) are the vertices of",
    options: [
      "A) An equilateral triangle",
      "B) An isosceles triangle",
      "C) A right angled triangle",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "The area enclosed within the curve |x| + |y| = 1 is",
    options: ["A) √2", "B) 1", "C) √3", "D) 2"],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "The area of triangle formed by the lines x = 0, y = 0 and x/a + y/b = 1, is",
    options: ["A) ab", "B) ab/2", "C) 2ab", "D) ab/3"],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },
  {
    q: "A line L passes through the points (1, 1) and (2, 0) and another line L′ passes through (1/2, 0) and perpendicular to L. Then the area of the triangle formed by the lines L, L′ and y-axis, is",
    options: ["A) 15/8", "B) 25/4", "C) 25/8", "D) 25/16"],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-9"
  },

];

// ═══════════════════════════════════════════════════════════════════════════════
//  QUESTION BANK — TARA/NDA-NA/Mathematics/10
//  All 120 Questions extracted directly from the PDF
//  correct: 0=A  1=B  2=C  3=D
// ═══════════════════════════════════════════════════════════════════════════════

const QUESTION_BANK_10 = [

  // ── Q1 ── INVERSE TRIGONOMETRY ────────────────────────────────────────────
  {
    q: "cot⁻¹[√((1−sin x + √(1+sin x))/(√(1−sin x) − √(1+sin x)))] =",
    options: ["A) π − x", "B) 2π − x", "C) x/2", "D) π − x/2"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "The principal value of sin⁻¹[sin(2π/3)] is",
    options: ["A) −2π/3", "B) 2π/3", "C) 4π/3", "D) None of these"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "If θ = tan⁻¹a, φ = tan⁻¹b and ab = −1, then θ − φ =",
    options: ["A) 0", "B) π/4", "C) π/2", "D) None of these"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-10"
  },

  // ── Q4 ── PROPERTIES OF TRIANGLES ────────────────────────────────────────
  {
    q: "If the sides of triangle are 13, 14, 15, then the radius of its incircle is",
    options: ["A) 67/8", "B) 65/4", "C) 4", "D) 24"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "The inradius of the triangle whose sides are 3, 5, 6, is",
    options: ["A) √(8/7)", "B) √8", "C) √7", "D) √(7/8)"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-10"
  },

  // ── Q6 ── COMPLEX NUMBERS ─────────────────────────────────────────────────
  {
    q: "Let z, w be complex numbers such that z̄ + iw̄ = 0 and arg zw = π. Then arg z equals",
    options: ["A) 5π/4", "B) π/2", "C) 3π/4", "D) π/4"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "If (1+x)ⁿ = C₀ + C₁x + C₂x² + ... + Cₙxⁿ, then the value of C₀ − C₂ + C₄ − C₆ + ... is",
    options: [
      "A) 2ⁿ",
      "B) 2ⁿ cos(nπ/2)",
      "C) 2ⁿ sin(nπ/2)",
      "D) 2^(n/2) cos(nπ/4)"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "If x = cos θ + i sin θ and y = cos φ + i sin φ, then x^m y^n + x^(−m) y^(−n) is equal to",
    options: [
      "A) cos(mθ + nφ)",
      "B) cos(mθ − nφ)",
      "C) 2cos(mθ + nφ)",
      "D) 2cos(mθ − nφ)"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "The value of Σ(r=1 to 8) [sin(2rπ/9) + i cos(2rπ/9)] is",
    options: ["A) −1", "B) 1", "C) i", "D) −i"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "If T₀, T₁, T₂, ..., Tₙ represent the terms in the expansion of (x+a)ⁿ, then (T₀ − T₂ + T₄ − ...)² + (T₁ − T₃ + T₅ − ...)² =",
    options: [
      "A) (x² + a²)",
      "B) (x² + a²)ⁿ",
      "C) (x² + a²)^(1/n)",
      "D) (x² + a²)^(−1/n)"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-10"
  },

  // ── Q11 ── PERMUTATIONS & COMBINATIONS ────────────────────────────────────
  {
    q: "For every positive integer n, 2ⁿ < n! when",
    options: ["A) n < 4", "B) n ≥ 4", "C) n < 3", "D) None of these"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "m men and n women are to be seated in a row so that no two women sit together. If m > n, then the number of ways in which they can be seated is",
    options: [
      "A) m!(m+1)!/((m−n+1)!)",
      "B) m!(m−1)!/((m−n+1)!)",
      "C) (m−1)!(m+1)!/((m−n+1)!)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "A five digit number divisible by 3 has to be formed using the numerals 0, 1, 2, 3, 4 and 5 without repetition. The total number of ways in which this can be done is",
    options: ["A) 216", "B) 240", "C) 600", "D) 3125"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-10"
  },

  // ── Q14 ── CIRCLES ────────────────────────────────────────────────────────
  {
    q: "The centre of the circle passing through (0,0) and (1,0) and touching the circle x² + y² = 9 is",
    options: [
      "A) (1/2, 1/2)",
      "B) (1/2, −√2)",
      "C) (3/2, 1/2)",
      "D) (1/2, 3/2)"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },
  {
    q: "If (mᵢ, 1/mᵢ), i = 1,2,3,4 are con-cyclic points, then the value of m₁·m₂·m₃·m₄ is",
    options: ["A) 1", "B) −1", "C) 0", "D) None of these"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },

  // ── Q16 ── PARABOLA ───────────────────────────────────────────────────────
  {
    q: "The equation of the parabola with its vertex at the origin, axis on the y-axis and passing through the point (6, −3) is",
    options: ["A) y² = 12x + 6", "B) x² = 12y", "C) x² = −12y", "D) y² = −12x + 6"],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },
  {
    q: "Focus and directrix of the parabola x² = −8ay are",
    options: [
      "A) (0, −2a) and y = 2a",
      "B) (0, 2a) and y = −2a",
      "C) (2a, 0) and x = −2a",
      "D) (−2a, 0) and x = 2a"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },

  // ── Q18 ── HYPERBOLA / CONICS ─────────────────────────────────────────────
  {
    q: "A hyperbola passes through the points (3, 2) and (−17, 12) and has its centre at origin and transverse axis along x-axis. The length of its transverse axis is",
    options: ["A) 2", "B) 4", "C) 6", "D) None of these"],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },
  {
    q: "The locus of the point of intersection of the lines √3x − y − 4√3k = 0 and √3kx + ky − 4√3 = 0 for different values of k is",
    options: ["A) Circle", "B) Parabola", "C) Hyperbola", "D) Ellipse"],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },
  {
    q: "If the centre, one of the foci and semi-major axis of an ellipse be (0,0), (0,3) and 5 then its equation is",
    options: [
      "A) x²/16 + y²/25 = 1",
      "B) x²/25 + y²/16 = 1",
      "C) x²/9 + y²/25 = 1",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },
  {
    q: "The equation of the ellipse whose one of the vertices is (0, 7) and the corresponding directrix is y = 12, is",
    options: [
      "A) 95x² + 144y² = 4655",
      "B) 144x² + 95y² = 4655",
      "C) 95x² + 144y² = 13680",
      "D) None of these"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },

  // ── Q22 ── DIFFERENTIATION ────────────────────────────────────────────────
  {
    q: "The derivative of tan⁻¹((√(1+x²) − 1)/x) with respect to tan⁻¹((2x√(1−x²))/(1−2x²)) at x = 0, is",
    options: ["A) 1/8", "B) 1/4", "C) 1/2", "D) 1"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "If y² = p(x) is a polynomial of degree three, then 2 d/dx[y³·d²y/dx²] =",
    options: [
      "A) p‴(x) + p′(x)",
      "B) p″(x)·p‴(x)",
      "C) p(x)·p‴(x)",
      "D) Constant"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "Let f(x) and g(x) be two functions having finite non-zero 3rd order derivatives f‴(x) and g‴(x) for all x ∈ R. If f(x)g(x) = 1 for all x ∈ R, then f‴/f′ − g‴/g′ is equal to",
    options: [
      "A) 3(f″/g − g″/f)",
      "B) 3(f″/f − g″/g)",
      "C) 3(g″/g − f″/f)",
      "D) 3(f″/g − g″/f)"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "If Iₙ = dⁿ/dxⁿ(xⁿ log x), then Iₙ − nIₙ₋₁ =",
    options: ["A) n", "B) n−1", "C) n!", "D) (n−1)!"],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "If x = sin t and y = sin pt, then the value of (1−x²)(d²y/dx²) − x(dy/dx) + p²y is equal to",
    options: ["A) 0", "B) 1", "C) −1", "D) 2"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "Let f:(0,+∞) → R and F(x) = ∫₀ˣ f(t) dt. If F(x²) = x²(1+x), then f(4) equals",
    options: ["A) 5/4", "B) 7", "C) 4", "D) 2"],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "The volume of a spherical balloon is increasing at the rate of 40 cubic centimetre per minute. The rate of change of the surface of the balloon at the instant when its radius is 8 centimetre, is",
    options: ["A) 5/2 sq cm/min", "B) 5 sq cm/min", "C) 10 sq cm/min", "D) 20 sq cm/min"],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-10"
  },

  // ── Q29 ── INTEGRAL CALCULUS ──────────────────────────────────────────────
  {
    q: "If ∫ dx/(1 + sin x) = tan(x/2 + a) + b, then",
    options: [
      "A) a = π/4, b = 3",
      "B) a = −π/4, b = 3",
      "C) a = π/4, b = arbitrary constant",
      "D) a = −π/4, b = arbitrary constant"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-10"
  },
  {
    q: "∫ dx/(sin x + cos x) =",
    options: [
      "A) log tan(π/8 + x/2) + c",
      "B) log tan(π/8 − x/2) + c",
      "C) (1/√2) log tan(π/8 + x/2) + c",
      "D) None of these"
    ],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-10"
  },

  // ── Q31 ── COORDINATE GEOMETRY ────────────────────────────────────────────
  {
    q: "The locus of P such that area of △PAB = 12 sq. units, where A(2, 3) and B(−4, 5) is",
    options: [
      "A) (x + 3y − 1)(x + 3y − 23) = 0",
      "B) (x + 3y + 1)(x + 3y − 23) = 0",
      "C) (3x + y − 1)(3x + y − 23) = 0",
      "D) (3x + y + 1)(3x + y + 23) = 0"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },
  {
    q: "The position of a moving point in the XY-plane at time t is given by ((u cos α)t, (u sin α)t − (1/2)gt²) where u, α, g are constants. The locus of the moving point is",
    options: ["A) A circle", "B) A parabola", "C) An ellipse", "D) None of these"],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },
  {
    q: "If A(cos α, sin α), B(sin α, −cos α), C(1, 2) are the vertices of △ABC, then as α varies, the locus of its centroid is",
    options: [
      "A) x² + y² − 2x − 4y + 1 = 0",
      "B) 3(x² + y²) − 2x − 4y + 1 = 0",
      "C) x² + y² − 2x − 4y + 3 = 0",
      "D) None of these"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },
  {
    q: "The equations of two equal sides of an isosceles triangle are 7x − y + 3 = 0 and x + y − 3 = 0 and the third side passes through the point (1, −10). The equation of the third side is",
    options: [
      "A) x − 3y − 31 = 0 but not 3x + y + 7 = 0",
      "B) 3x + y + 7 = 0 but not x − 3y − 31 = 0",
      "C) 3x + y + 7 = 0 or x − 3y − 31 = 0",
      "D) Neither 3x + y + 7 nor x − 3y − 31 = 0"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },
  {
    q: "The graph of the function cos x·cos(x+2) − cos²(x+1) is",
    options: [
      "A) A straight line passing through (0, −sin²1) with slope 2",
      "B) A straight line passing through (0, 0)",
      "C) A parabola with vertex (1, −sin²1)",
      "D) A straight line passing through the point (π/2, −sin²1) and parallel to the x-axis"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "If the equation of base of an equilateral triangle is 2x − y = 1 and the vertex is (−1, 2), then the length of the side of the triangle is",
    options: ["A) √(20/3)", "B) 2/√15", "C) √(8/15)", "D) √(15/2)"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },

  // ── Q37 ── TRIGONOMETRIC EQUATIONS ────────────────────────────────────────
  {
    q: "The general value of θ satisfying the equation 2sin²θ − 3sinθ − 2 = 0 is",
    options: [
      "A) nπ + (−1)ⁿ π/6",
      "B) nπ + (−1)ⁿ π/2",
      "C) nπ + (−1)ⁿ 5π/6",
      "D) nπ + (−1)ⁿ 7π/6"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "The general solution of the equation (√3−1)sinθ + (√3+1)cosθ = 2 is",
    options: [
      "A) 2nπ ± π/4 + π/12",
      "B) nπ + (−1)ⁿ π/4 + π/12",
      "C) 2nπ ± π/4 − π/12",
      "D) nπ + (−1)ⁿ π/4 − π/12"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "The general solution of tan 3x = 1 is",
    options: [
      "A) nπ + π/4",
      "B) nπ/3 + π/12",
      "C) nπ",
      "D) nπ ± π/4"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "The general solution of sin²θ sec θ + √3 tan θ = 0 is",
    options: [
      "A) θ = nπ + (−1)^(n+1) π/3, θ = nπ, n ∈ Z",
      "B) θ = nπ, n ∈ Z",
      "C) θ = nπ + (−1)^(n+1) π/3, n ∈ Z",
      "D) θ = nπ/2, n ∈ Z"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-10"
  },

  // ── Q41 ── HEIGHTS & DISTANCES ────────────────────────────────────────────
  {
    q: "A person standing on the bank of a river finds that the angle of elevation of the top of a tower on the opposite bank is 45°. Then which of the following statements is correct?",
    options: [
      "A) Breadth of the river is twice the height of the tower",
      "B) Breadth of the river and the height of the tower are the same",
      "C) Breadth of the river is half of the height of the tower",
      "D) None of the above"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "AB is a vertical pole resting at the end A on the level ground. P is a point on the level ground such that AP = 3 AB. If C is the mid-point of AB and CB subtends an angle β at P, the value of tan β is",
    options: ["A) 18/19", "B) 3/19", "C) 1/6", "D) None of these"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-10"
  },

  // ── Q43 ── SEQUENCES & SERIES ─────────────────────────────────────────────
  {
    q: "If a₁, a₂, ..., aₙ are in AP with common difference d, then the sum sin d(cosec a₁·cosec a₂ + cosec a₂·cosec a₃ + ... + cosec aₙ₋₁·cosec aₙ) =",
    options: [
      "A) sec a₁ − sec aₙ",
      "B) cot a₁ − cot aₙ",
      "C) tan a₁ − tan aₙ",
      "D) cosec a₁ − cosec aₙ"
    ],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "If the sum of the series 2 + 5 + 8 + 11 + ... is 60100, then the number of terms are",
    options: ["A) 100", "B) 200", "C) 150", "D) 250"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "The sum of all natural numbers between 1 and 100 which are multiples of 3 is",
    options: ["A) 1680", "B) 1683", "C) 1681", "D) 1682"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-10"
  },

  // ── Q46 ── PAIR OF STRAIGHT LINES ─────────────────────────────────────────
  {
    q: "If one of the lines of the pair ax² + 2hxy + by² = 0 bisects the angle between positive directions of the axes, then a, b, h satisfy the relation",
    options: ["A) a + b = 2|h|", "B) a + b = −2h", "C) a − b = 2|h|", "D) (a−b)² = 4h²"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },
  {
    q: "The lines joining the origin to the points of intersection of the line y = mx + c and the circle x² + y² = a² will be mutually perpendicular, if",
    options: [
      "A) a²(m²+1) = c²",
      "B) a²(m²−1) = c²",
      "C) a²(m²+1) = 2c²",
      "D) a²(m²−1) = 2c²"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-10"
  },

  // ── Q48 ── INTEGRAL CALCULUS ──────────────────────────────────────────────
  {
    q: "Given that ∫₀^∞ x² dx/((x²+a²)(x²+b²)(x²+c²)) = π/(2(a+b)(b+c)(c+a)), then the value of ∫₀^∞ x² dx/((x²+4)(x²+9)) is",
    options: ["A) π/60", "B) π/20", "C) π/40", "D) π/80"],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-10"
  },
  {
    q: "If I(m,n) = ∫₀¹ tᵐ(1+t)ⁿ dt, then the expression for I(m,n) in terms of I(m+1, n−1) is",
    options: [
      "A) 2ⁿ/(m+1) − n/(m+1)·I(m+1, n−1)",
      "B) n/(m+1)·I(m+1, n−1)",
      "C) 2ⁿ/(m+1) + n/(m+1)·I(m+1, n−1)",
      "D) m/(m+1)·I(m+1, n−1)"
    ],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-10"
  },
  {
    q: "lim(n→∞) (1+2⁴+3⁴+...+n⁴)/n⁵ − lim(n→∞) (1+2³+3³+...+n³)/n⁵ =",
    options: ["A) 1/30", "B) Zero", "C) 1/4", "D) 1/5"],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-10"
  },

  // ── Q51 ── STATICS ────────────────────────────────────────────────────────
  {
    q: "The greatest and least magnitude of the resultant of two forces of constant magnitude are F and G. When the forces act an angle 2α, the resultant in magnitude is equal to",
    options: [
      "A) √(F²cos²α + G²sin²α)",
      "B) √(F²sinα + G²cos²α)",
      "C) √(F² + G²)",
      "D) √(F² − G²)"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-10"
  },
  {
    q: "A horizontal force F is applied to a small object P of mass m on a smooth plane inclined to the horizon at an angle θ. If F is just enough to keep P in equilibrium, then F =",
    options: [
      "A) mg cos²θ",
      "B) mg sin²θ",
      "C) mg cos θ",
      "D) mg tan θ"
    ],
    correct: 3,
    topic: "Others",
    year: "NDA-10"
  },
  {
    q: "If the position of the resultant of two like parallel forces P and Q is unaltered, when the positions of P and Q are interchanged, then",
    options: ["A) P = Q", "B) P = 2Q", "C) 2P = Q", "D) None of these"],
    correct: 0,
    topic: "Others",
    year: "NDA-10"
  },
  {
    q: "Three parallel forces P, Q, R act at three points A, B, C of a rod at distances of 2m, 8m and 6m respectively from one end. If the rod be in equilibrium, then P : Q : R =",
    options: ["A) 1 : 2 : 3", "B) 2 : 3 : 1", "C) 3 : 2 : 1", "D) None of these"],
    correct: 3,
    topic: "Others",
    year: "NDA-10"
  },
  {
    q: "The resultant of two like parallel forces is 12N. The distance between the forces is 18m. If one of the forces is 4N, then the distance of the resultant from the smaller force is",
    options: ["A) 4m", "B) 8m", "C) 12m", "D) None of these"],
    correct: 2,
    topic: "Others",
    year: "NDA-10"
  },
  {
    q: "A heavy uniform rod, 15cm long, is suspended from a fixed point by strings fastened to its ends, their lengths being 9 and 12 cm. If θ be the angle at which the rod is inclined to the vertical, then sin θ =",
    options: ["A) 4/5", "B) 8/9", "C) 19/20", "D) 24/25"],
    correct: 3,
    topic: "Others",
    year: "NDA-10"
  },
  {
    q: "A light string of length l is fastened to two points A and B at the same level at a distance a apart. A ring of weight W slides on the string, and a horizontal force P is applied such that the ring is in equilibrium vertically below B. The tension in the string is equal to",
    options: [
      "A) aW/l",
      "B) laW",
      "C) W(l²+a²)/(2l²)",
      "D) 2W(l²+a²)/(2a²)"
    ],
    correct: 0,
    topic: "Others",
    year: "NDA-10"
  },

  // ── Q58 ── DIFFERENTIATION ────────────────────────────────────────────────
  {
    q: "If y = (√(a+x) − √(a−x))/(√(a+x) + √(a−x)), then dy/dx =",
    options: [
      "A) ay/(x√(a²−x²))",
      "B) ay/√(a²−x²)",
      "C) ay/(x√(x²−a²))",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "If y = (x cot³x)^(3/2), then dy/dx =",
    options: [
      "A) (3/2)(x cot³x)^(1/2)[cot³x − 3x cot²x cosec²x]",
      "B) (3/2)(x cot³x)^(1/2)[cot²x − 3x cot²x cosec²x]",
      "C) (3/2)(x cot³x)^(1/3)[cot³x − 3x cosec²x]",
      "D) (3/2)(x cot³x)^(3/2)[cot³x − 3x cosec²x]"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "d/dx {cos(sin x²)} =",
    options: [
      "A) sin(sin x²)·cos x²·2x",
      "B) −sin(sin x²)·cos x²·2x",
      "C) −sin(sin x²)·cos x·2x",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-10"
  },

  // ── Q61 ── MATRICES ───────────────────────────────────────────────────────
  {
    q: "If A = [cos α, sin α; −sin α, cos α], then A² =",
    options: [
      "A) [sin 2α, cos 2α; cos 2α, sin 2α]",
      "B) [cos 2α, −sin 2α; sin 2α, cos 2α]",
      "C) [cos 2α, sin 2α; −sin 2α, cos 2α]",
      "D) [−cos 2α, sin 2α; −sin 2α, −cos 2α]"
    ],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-10"
  },
  {
    q: "If A = [1,2,3; −2,3,1; 3,1,2] and I is a unit matrix of 3rd order, then (A² + 9I) equals",
    options: ["A) 2A", "B) 4A", "C) 6A", "D) None of these"],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-10"
  },
  {
    q: "If A = [1, tan(θ/2); −tan(θ/2), 1] and AB = I, then B =",
    options: [
      "A) cos²(θ/2)·A",
      "B) cos²(θ/2)·Aᵀ",
      "C) cos²(θ/2)·I",
      "D) None of these"
    ],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-10"
  },
  {
    q: "If A = [4,2; −1,1] and I is the identity matrix of order 2, then (A−2I)(A−3I) =",
    options: ["A) I", "B) O", "C) [1,0; 0,0]", "D) [0,0; 0,1]"],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-10"
  },
  {
    q: "If A = [1,2,1; 0,1,−1; 3,−1,1], then",
    options: [
      "A) A³ − 3A² + A − 9I₃ = O",
      "B) A³ + 3A² + A + 9I₃ = O",
      "C) A³ − 3A² − A + 9I₃ = O",
      "D) A³ + 3A² − A + 9I₃ = O"
    ],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-10"
  },

  // ── Q66 ── SETS ───────────────────────────────────────────────────────────
  {
    q: "If A and B are two sets then (A−B) ∪ (B−A) ∪ (A∩B) is equal to",
    options: ["A) A ∪ B", "B) A ∩ B", "C) A", "D) B′"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "Let A and B be two sets then (A ∪ B)′ ∪ (A′ ∩ B) is equal to",
    options: ["A) A′", "B) A", "C) B′", "D) None of these"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "Let U be the universal set and A ∪ B ∪ C = U. Then {(A−B) ∪ (B−C) ∪ (C−A)}′ is equal to",
    options: ["A) A ∪ B ∪ C", "B) A ∪ (B ∩ C)", "C) A ∩ B ∩ C", "D) A ∩ (B ∪ C)"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "If n(A) = 3, n(B) = 6 and A ⊆ B. Then the number of elements in A ∪ B is equal to",
    options: ["A) 3", "B) 9", "C) 6", "D) None of these"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "Let A and B be two sets such that n(A) = 0.16, n(B) = 0.14, n(A ∪ B) = 0.25. Then n(A ∩ B) is equal to",
    options: ["A) 0.3", "B) 0.5", "C) 0.05", "D) None of these"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-10"
  },

  // ── Q71 ── RELATIONS ──────────────────────────────────────────────────────
  {
    q: "R is a relation over the set of real numbers and it is given by nm ≥ 0. Then R is",
    options: [
      "A) Symmetric and transitive",
      "B) Reflexive and symmetric",
      "C) A partial order relation",
      "D) An equivalence relation"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "In order that a relation R defined on a non-empty set A is an equivalence relation, it is sufficient, if R",
    options: [
      "A) Is reflexive",
      "B) Is symmetric",
      "C) Is transitive",
      "D) Possesses all the above three properties"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "The relation 'congruence modulo m' is",
    options: [
      "A) Reflexive only",
      "B) Transitive only",
      "C) Symmetric only",
      "D) An equivalence relation"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-10"
  },

  // ── Q74 ── FUNCTIONS & DOMAIN ─────────────────────────────────────────────
  {
    q: "Domain of the function √(log|(5x − x²)/6|) is",
    options: ["A) (2, 3)", "B) [2, 3]", "C) [1, 2]", "D) [1, 3]"],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "Domain of the function √(2−x) − 1/√(9−x²) is",
    options: ["A) (−3, 1)", "B) [−3, 1]", "C) (−3, 2]", "D) [−3, 1)"],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-10"
  },

  // ── Q76 ── LIMITS ─────────────────────────────────────────────────────────
  {
    q: "lim(θ→0) (1 − cos θ)/θ² =",
    options: ["A) 1", "B) 2", "C) 1/2", "D) 1/4"],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "lim(θ→0) (sin 3θ − sin θ)/sin θ =",
    options: ["A) 1", "B) 2", "C) 1/3", "D) 3/2"],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "If f(x) = {(1−(x))/(1+x), x ≠ −1; 1, x = −1}, then the value of f(|2k|) will be (where [ ] shows the greatest integer function)",
    options: [
      "A) Continuous at x = −1",
      "B) Continuous at x = 0",
      "C) Discontinuous at x = 1/2",
      "D) All of these"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "Function f(x) = (1 − cos 4x)/(8x²), where x ≠ 0 and f(x) = k where x = 0 is a continuous function at x = 0, then the value of k will be",
    options: ["A) k = 0", "B) k = 1", "C) k = −1", "D) None of these"],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-10"
  },
  {
    q: "The function f(x) = {e^(2x) − 1, x ≤ 0; ax + bx² − 1, x > 0} is continuous and differentiable for",
    options: [
      "A) a = 1, b = 2",
      "B) a = 2, b = 4",
      "C) a = 2, any b",
      "D) Any a, b = 4"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-10"
  },

  // ── Q81 ── QUADRATICS ─────────────────────────────────────────────────────
  {
    q: "If α ≠ β but α² = 5α − 3 and β² = 5β − 3, then the equation whose roots are α/β and β/α is",
    options: [
      "A) 3x² − 25x + 3 = 0",
      "B) x² + 5x − 3 = 0",
      "C) x² − 5x + 3 = 0",
      "D) 3x² − 19x + 3 = 0"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "Difference between the corresponding roots of x² + ax + b = 0 and x² + bx + a = 0 is same and a ≠ b, then",
    options: ["A) a + b + 4 = 0", "B) a + b − 4 = 0", "C) a − b − 4 = 0", "D) a − b + 4 = 0"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "Product of real roots of the equation t²x² + |x| + 9 = 0",
    options: [
      "A) Is always positive",
      "B) Is always negative",
      "C) Does not exist",
      "D) None of these"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "If the roots of the equation 12x² − mx + 5 = 0 are in the ratio 2 : 3, then m =",
    options: ["A) 5√10", "B) 3√10", "C) 2√10", "D) None of these"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "If one root of the equation x² + px + q = 0 is 2 + √3, then values of p and q are",
    options: ["A) −4, 1", "B) 4, −1", "C) 2, √3", "D) −2, −√3"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "The condition that one root of the equation ax² + bx + c = 0 is three times the other is",
    options: ["A) b² = 8ac", "B) 3b² + 16ac = 0", "C) 3b² = 16ac", "D) b² + 3ac = 0"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "The equation whose roots are reciprocal of the roots of the equation 3x² − 20x + 17 = 0 is",
    options: [
      "A) 3x² + 20x + 17 = 0",
      "B) 17x² − 20x + 3 = 0",
      "C) 17x² + 20x + 3 = 0",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "If α, β are the roots of the equation x² + 2x + 4 = 0, then 1/α³ + 1/β³ is equal to",
    options: ["A) −1/2", "B) 1/2", "C) 32", "D) 1/4"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-10"
  },
  {
    q: "The equation of the smallest degree with real coefficients having 1 + i as one of the roots is",
    options: [
      "A) x² + x + 1 = 0",
      "B) x² − 2x + 2 = 0",
      "C) x² + 2x + 2 = 0",
      "D) x² + 2x − 2 = 0"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-10"
  },

  // ── Q90 ── DIFFERENTIAL EQUATIONS ────────────────────────────────────────
  {
    q: "The order of the differential equation whose solution is x² + y² + gx + fy + c = 0, is",
    options: ["A) 1", "B) 2", "C) 3", "D) 4"],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-10"
  },
  {
    q: "The order of the differential equation of all circles of radius r, having centre on y-axis and passing through the origin is",
    options: ["A) 1", "B) 2", "C) 3", "D) 4"],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-10"
  },
  {
    q: "The order of the differential equation whose solution is y = a cos x + b sin x + ce^(−x) is",
    options: ["A) 3", "B) 2", "C) 1", "D) None of these"],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-10"
  },
  {
    q: "The differential equation of all circles of radius a is of order",
    options: ["A) 2", "B) 3", "C) 4", "D) None of these"],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-10"
  },
  {
    q: "The differential equation of all circles in the first quadrant which touch the coordinate axes is of order",
    options: ["A) 1", "B) 2", "C) 3", "D) None of these"],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-10"
  },
  {
    q: "Order and degree of differential equation d²y/dx² = {y + (dy/dx)²}^(1/4) are",
    options: ["A) 4 and 2", "B) 1 and 2", "C) 1 and 4", "D) 2 and 4"],
    correct: 3,
    topic: "Differential Equations",
    year: "NDA-10"
  },

  // ── Q96 ── VECTOR ALGEBRA ─────────────────────────────────────────────────
  {
    q: "If the position vectors of the points A, B, C be a, b, 3a − 2b respectively, then the points A, B, C are",
    options: [
      "A) Collinear",
      "B) Non-collinear",
      "C) Form a right angled triangle",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "If a, b, c are non-collinear vectors such that for some scalars x, y, z, xa + yb + zc = 0, then",
    options: [
      "A) x = 0, y = 0, z = 0",
      "B) x ≠ 0, y ≠ 0, z = 0",
      "C) x = 0, y ≠ 0, z ≠ 0",
      "D) x ≠ 0, y ≠ 0, z ≠ 0"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "The vectors 3i + j − 5k and ai + bj − 15k are collinear, if",
    options: ["A) a = 3, b = 1", "B) a = 9, b = 1", "C) a = 3, b = 3", "D) a = 9, b = 3"],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "The points with position vectors 60i + 3j, 40i − 8j, ai − 52j are collinear, if a =",
    options: ["A) −40", "B) 40", "C) 20", "D) None of these"],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "If O be the origin and the position vector of A be 4i + 5j, then a unit vector parallel to OA is",
    options: [
      "A) 4/√41 · i",
      "B) 5/√41 · i",
      "C) (1/√41)(4i + 5j)",
      "D) (1/√41)(4i − 5j)"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "If the position vectors of the points A and B be 2i + 3j − k and −2i + 3j + 4k, then the line AB is parallel to",
    options: ["A) xy-plane", "B) yz-plane", "C) zx-plane", "D) None of these"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "The points with position vectors 10i + 3j, 12i − 5j and ai + 11j are collinear, if a =",
    options: ["A) −8", "B) 4", "C) 8", "D) 12"],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "Three points whose position vectors are a + b, a − b and a + kb will be collinear, if the value of k is",
    options: [
      "A) Zero",
      "B) Only negative real number",
      "C) Only positive real number",
      "D) Every real number"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "If the position vectors of A, B, C, D are 2i + j, i − 3j, 3i + 2j and i + λj respectively and AB ∥ CD, then λ will be",
    options: ["A) −8", "B) −6", "C) 8", "D) 6"],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-10"
  },

  // ── Q105 ── 3D GEOMETRY ───────────────────────────────────────────────────
  {
    q: "The co-ordinates of the point where the line (x−6)/(−1) = (y+1)/0 = (z+3)/4 meets the plane x + y − z = 3 are",
    options: ["A) (2, 1, 0)", "B) (7, −1, −7)", "C) (1, 2, −6)", "D) (5, −1, 1)"],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "If a plane passes through the point (1,1,1) and is perpendicular to the line (x−1)/3 = (y−1)/0 = (z−1)/4, then its perpendicular distance from the origin is",
    options: ["A) 3/4", "B) 4/3", "C) 7/5", "D) 1"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "The angle between the line (x−1)/2 = (y−2)/1 = (z+3)/(−2) and the plane x + y + 4 = 0, is",
    options: ["A) 0°", "B) 30°", "C) 45°", "D) 90°"],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "The equation of the plane containing the line (x+1)/(−3) = (y−3)/2 = (z+2)/1 and the point (0, 7, −7) is",
    options: [
      "A) x + y + z = 1",
      "B) x + y + z = 2",
      "C) x + y + z = 0",
      "D) None of these"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "The xy-plane divides the line joining the points (−1, 3, 4) and (2, −5, 6)",
    options: [
      "A) Internally in the ratio 2 : 3",
      "B) Internally in the ratio 3 : 2",
      "C) Externally in the ratio 2 : 3",
      "D) Externally in the ratio 3 : 2"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-10"
  },
  {
    q: "Under what condition does a straight line (x−x₀)/l = (y−y₀)/m = (z−z₀)/n is parallel to the xy-plane?",
    options: ["A) l = 0", "B) m = 0", "C) n = 0", "D) l = 0, m = 0"],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-10"
  },

  // ── Q111 ── PROBABILITY ───────────────────────────────────────────────────
  {
    q: "If P(A) = 1/2, P(B) = 1/3 and P(A ∩ B) = 7/12, then the value of P(A′ ∩ B′) is",
    options: ["A) 7/12", "B) 3/4", "C) 1/4", "D) 1/6"],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-10"
  },
  {
    q: "In a city 20% persons read English newspaper, 40% read Hindi newspaper and 5% read both newspapers. The percentage of non-readers of either paper is",
    options: ["A) 60%", "B) 35%", "C) 25%", "D) 45%"],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-10"
  },
  {
    q: "The probability that at least one of A and B occurs is 0.6. If A and B occur simultaneously with probability 0.3, then P(A′) + P(B′) =",
    options: ["A) 0.9", "B) 1.15", "C) 1.1", "D) 1.2"],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-10"
  },
  {
    q: "The probability that a man will be alive in 20 years is 3/5 and the probability that his wife will be alive in 20 years is 2/3. Then the probability that at least one will be alive in 20 years, is",
    options: ["A) 13/15", "B) 7/15", "C) 4/15", "D) None of these"],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-10"
  },
  {
    q: "Given two mutually exclusive events A and B such that P(A) = 0.45 and P(B) = 0.35, then P(A or B) =",
    options: ["A) 0.1", "B) 0.25", "C) 0.15", "D) 0.8"],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-10"
  },
  {
    q: "If A and B are any two events, then P(A ∪ B) =",
    options: [
      "A) P(A) + P(B)",
      "B) P(A) + P(B) + P(A ∩ B)",
      "C) P(A) + P(B) − P(A ∩ B)",
      "D) P(A)·P(B)"
    ],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-10"
  },

  // ── Q117 ── TRIGONOMETRY / DETERMINANTS ──────────────────────────────────
  {
    q: "The value of θ lying between 0 and π/2 and satisfying the equation |1+sin²θ, cos²θ, 4sin4θ; sin²θ, 1+cos²θ, 4sin4θ; sin²θ, cos²θ, 1+4sin4θ| = 0",
    options: ["A) 7π/24 or 11π/24", "B) 5π/24", "C) π/24", "D) None of these"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "If cot(α + β) = 0, then sin(α + 2β) =",
    options: ["A) sin α", "B) cos α", "C) sin β", "D) cos 2β"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "If n is any integer, then the general solution of the equation cos x − sin x = 1/√2 is",
    options: [
      "A) x = 2nπ − π/12 or x = 2nπ + 7π/12",
      "B) x = nπ ± π/12",
      "C) x = 2nπ + π/12 or x = 2nπ − 7π/12",
      "D) x = nπ + π/12 or x = nπ − 7π/12"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-10"
  },
  {
    q: "The general solution of sin x − cos x = √2, for any integer n is",
    options: [
      "A) nπ",
      "B) 2nπ + 3π/4",
      "C) 2nπ",
      "D) (2n+1)π"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-10"
  },

];


const QUESTION_BANK_11 = [

  // ── Q1 ── INVERSE TRIGONOMETRY ────────────────────────────────────────────
  {
    q: "If cos⁻¹(1/x) = θ, then tan θ =",
    options: ["A) 1/√(x²−1)", "B) √(x²+1)", "C) √(1−x²)", "D) √(x²−1)"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "sin(cot⁻¹ x) =",
    options: ["A) √(1+x²)", "B) x", "C) (1+x²)^(−3/2)", "D) (1+x²)^(−1/2)"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "cos(sin⁻¹(5/13)) =",
    options: ["A) 12/13", "B) −12/13", "C) 5/12", "D) None of these"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-4"
  },

  // ── Q4 ── HEIGHTS & DISTANCES ────────────────────────────────────────────
  {
    q: "The angle of elevation of the top of a tower from a point A due south of the tower is α and from a point B due east of the tower is β. If AB = d, then the height of the tower is",
    options: [
      "A) d/√(tan²α − tan²β)",
      "B) d/√(tan²α + tan²β)",
      "C) d/√(cot²α + cot²β)",
      "D) d/√(cot²α − cot²β)"
    ],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "A person standing on the bank of a river observes that the angle subtended by a tree on the opposite bank is 60°. When he retires 40 metres from the bank, he finds the angle to be 30°. The breadth of the river is",
    options: ["A) 20 m", "B) 40 m", "C) 30 m", "D) 60 m"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-4"
  },

  // ── Q6 ── FUNCTIONS ───────────────────────────────────────────────────────
  {
    q: "If f(x) = x/(x−1), then f(a)/f(a+1) =",
    options: [
      "A) f(−a)",
      "B) f(1/a)",
      "C) f(a²)",
      "D) f(−a/(a−1))"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "If f(x) = cos(log x), then f(x²)f(y²) − (1/2)[f(x²/y²) + f(x²y²)] has the value",
    options: ["A) −2", "B) −1", "C) 1/2", "D) None of these"],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "If f(x) = {x, when 0 ≤ x ≤ 1; 2−x, when 1 < x ≤ 2}, then lim(x→1) f(x) =",
    options: ["A) 1", "B) 2", "C) 0", "D) Does not exist"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-4"
  },

  // ── Q9 ── LIMITS ──────────────────────────────────────────────────────────
  {
    q: "lim(x→1) log x/(x−1) =",
    options: ["A) 1", "B) −1", "C) 0", "D) ∞"],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "If f(x) = {(x²−4x+3)/(x²−1), for x ≠ 1; 2, for x = 1}, then",
    options: [
      "A) lim(x→1⁺) f(x) = 2",
      "B) lim(x→1⁻) f(x) = 3",
      "C) f(x) is discontinuous at x = 1",
      "D) None of these"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "Let [x] denotes the greatest integer less than or equal to x. If f(x) = [x sin πx], then f(x) is",
    options: [
      "A) Continuous at x = 0",
      "B) Continuous in (−1, 0)",
      "C) Differentiable in (−1, 1)",
      "D) All the above"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "The function defined by f(x) = {|x−3|, x ≥ 1; (1/4)x² − (3/2)x + 13/4, x < 1} is",
    options: [
      "A) Continuous at x = 1",
      "B) Continuous at x = 3",
      "C) Differentiable at x = 1",
      "D) All the above"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-4"
  },

  // ── Q13 ── COMPLEX NUMBERS ────────────────────────────────────────────────
  {
    q: "The maximum distance from the origin of coordinates to the point z satisfying the equation |z + 1/z| = a is",
    options: [
      "A) (1/2)(√(a²+1) + a)",
      "B) (1/2)(√(a²+2) + a)",
      "C) (1/2)(√(a²+4) + a)",
      "D) None of these"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "Find the complex number z satisfying the equations |z−12|/|z−8i| = 5/3, |z−4|/|z−8| = 1",
    options: ["A) 6", "B) 6 ± 8i", "C) 6 + 8i, 6 + 17i", "D) None of these"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "If z₁, z₂, z₃ are complex numbers such that |z₁| = |z₂| = |z₃| = 1 and |1/z₁ + 1/z₂ + 1/z₃| = 1, then |z₁ + z₂ + z₃| is",
    options: ["A) Equal to 1", "B) Less than 1", "C) Greater than 3", "D) Equal to 3"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "If z₁ = 10 + 6i, z₂ = 4 + 6i and z is a complex number such that amp((z−z₁)/(z−z₂)) = π/4, then the value of |z − 7 − 9i| is equal to",
    options: ["A) √2", "B) 2√2", "C) 3√2", "D) 2√3"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-4"
  },

  // ── Q17 ── BINOMIAL THEOREM ───────────────────────────────────────────────
  {
    q: "The term independent of y in the expansion of (y^(−1/6) − y^(1/3))⁹ is",
    options: ["A) 84", "B) 8.4", "C) 0.84", "D) −84"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "The coefficient of the term independent of x in the expansion of (1 + x + 2x³)(3x²/2 − 1/(3x))⁹ is",
    options: ["A) 1/3", "B) 19/54", "C) 17/54", "D) 1/4"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "In a train five seats are vacant, then in how many ways can three passengers sit?",
    options: ["A) 20", "B) 30", "C) 10", "D) 60"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "The product of any r consecutive natural numbers is always divisible by",
    options: ["A) r!", "B) r²", "C) rⁿ", "D) None of these"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-4"
  },

  // ── Q21 ── CIRCLES ────────────────────────────────────────────────────────
  {
    q: "Centre of circle (x−x₁)(x−x₂) + (y−y₁)(y−y₂) = 0 is",
    options: [
      "A) ((x₁+y₁)/2, (x₂+y₂)/2)",
      "B) ((x₁−y₁)/2, (x₂−y₂)/2)",
      "C) ((x₁+x₂)/2, (y₁+y₂)/2)",
      "D) ((x₁−x₂)/2, (y₁−y₂)/2)"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "ABC is a triangle in which angle C is a right angle. If the coordinates of A and B be (−3, 4) and (3, −4) respectively, then the equation of the circumcircle of triangle ABC is",
    options: [
      "A) x² + y² − 6x + 8y = 0",
      "B) x² + y² = 25",
      "C) x² + y² − 3x + 4y + 5 = 0",
      "D) None of these"
    ],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "Vertex of the parabola y² + 2y + x = 0 lies in the quadrant",
    options: ["A) First", "B) Second", "C) Third", "D) Fourth"],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "The equation x² − 2xy + y² + 3x + 2 = 0 represents",
    options: ["A) A parabola", "B) An ellipse", "C) A hyperbola", "D) A circle"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "For the ellipse 3x² + 4y² = 12, the length of latus rectum is",
    options: ["A) 2/3", "B) 3", "C) 8/3", "D) 3/2"],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "For the ellipse x²/64 + y²/28 = 1, the eccentricity is",
    options: ["A) 3/4", "B) 4/3", "C) 2/√7", "D) 1/3"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "The length of transverse axis of the parabola 3x² − 4y² = 32 is",
    options: ["A) 8√2/√3", "B) 16√2/√3", "C) 3/32", "D) 64/3"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "The directrix of the hyperbola is x²/9 − y²/4 = 1",
    options: ["A) x = 9/√13", "B) y = 9/√13", "C) x = 6/√13", "D) y = 6/√13"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },

  // ── Q29 ── DIFFERENTIATION (PARAMETRIC) ───────────────────────────────────
  {
    q: "If x = 3at/(1+t³), y = 3at²/(1+t³), then dy/dx =",
    options: [
      "A) t(2+t³)/(1−2t³)",
      "B) t(2−t³)/(1−2t³)",
      "C) t(2+t³)/(1+2t³)",
      "D) t(2−t³)/(1+2t³)"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "If x = t + 1/t, y = t − 1/t, then d²y/dx² is equal to",
    options: [
      "A) −4t(t²−1)⁻²",
      "B) −4t³(t²−1)⁻³",
      "C) (t²+1)(t²−1)⁻¹",
      "D) −4t²(t²−1)⁻²"
    ],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "If x = t², y = t³, then d²y/dx² =",
    options: ["A) 3/2", "B) 3/(4t)", "C) 3/(2t)", "D) 3t/2"],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "If x = a sin θ and y = b cos θ, then d²y/dx² is",
    options: [
      "A) (a/b²)sec²θ",
      "B) (−b/a)sec²θ",
      "C) (b/a²)sec³θ",
      "D) (−b/a²)sec³θ"
    ],
    correct: 3,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "Let y = t¹⁰ + 1 and x = t⁸ + 1, then d²y/dx² is",
    options: ["A) 5t/2", "B) 20t⁸", "C) 5/(16t⁶)", "D) None of these"],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "If 3 sin(xy) + 4 cos(xy) = 5, then dy/dx =",
    options: [
      "A) −y/x",
      "B) (3cos(xy) + 4sin(xy))/(3sin(xy) − 4cos(xy))",
      "C) (4cos(xy) + 3sin(xy))/(3cos(xy) − 4sin(xy))",
      "D) None of these"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "If x²e^y + 2xye^x + 13 = 0, then dy/dx =",
    options: [
      "A) (2xe^(y−x) + 2y(x+1))/(x(xe^(y−x) + 2))",
      "B) (2xe^(x−y) + 2y(x+1))/(x(xe^(y−x) + 2))",
      "C) −(2xe^(y−x) + 2y(x+1))/(x(xe^(y−x) + 2))",
      "D) None of these"
    ],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-4"
  },

  // ── Q36 ── STATICS ────────────────────────────────────────────────────────
  {
    q: "If A, B, C are three forces in equilibrium acting at a point and if 60°, 150° and 150° respectively denote the angles between A and B, B and C and C and A, then the forces are in proportion of",
    options: ["A) √3 : 1 : 1", "B) 1 : 1 : √3", "C) 1 : √3 : 1", "D) 1 : 2.5 : 2.5"],
    correct: 1,
    topic: "Others",
    year: "NDA-4"
  },
  {
    q: "If the angle α between two forces of equal magnitude is reduced to α − π/3, then the magnitude of their resultant becomes √3 times of the earlier one. The angle α is",
    options: ["A) π/2", "B) 2π/3", "C) π/4", "D) 4π/5"],
    correct: 0,
    topic: "Others",
    year: "NDA-4"
  },
  {
    q: "The resultant of two forces P and Q is R. If one of the forces is reversed in direction, the resultant becomes R′, then",
    options: [
      "A) R′² = P² + Q² + 2PQ cos α",
      "B) R′² = P² − Q² − 2PQ cos α",
      "C) R′² + R² = 2(P² + Q²)",
      "D) R′² + R² = 2(P² − Q²)"
    ],
    correct: 2,
    topic: "Others",
    year: "NDA-4"
  },
  {
    q: "Forces proportional to AB, BC and 2CA act along the sides of triangle ABC in order. Their resultant represented in magnitude and direction is",
    options: ["A) CA⃗", "B) AC⃗", "C) BC⃗", "D) CB⃗"],
    correct: 3,
    topic: "Others",
    year: "NDA-4"
  },
  {
    q: "ABCD is a parallelogram. A particle P is attracted towards A and C by forces proportional to PA and PC respectively and repelled from B and D by forces proportional to PB and PD. The resultant of these forces is",
    options: ["A) 2PA⃗", "B) 2PB⃗", "C) 2PC⃗", "D) None of these"],
    correct: 3,
    topic: "Others",
    year: "NDA-4"
  },
  {
    q: "A particle is acted upon by three forces P, Q and R. It cannot be in equilibrium, if P : Q : R =",
    options: ["A) 1 : 3 : 5", "B) 3 : 5 : 7", "C) 5 : 7 : 9", "D) 7 : 9 : 11"],
    correct: 0,
    topic: "Others",
    year: "NDA-4"
  },
  {
    q: "Forces of 7N, 5N and 3N acting on a particle are in equilibrium. The angle between the pair of forces 5 and 3 is",
    options: ["A) 30°", "B) 60°", "C) 90°", "D) 120°"],
    correct: 3,
    topic: "Others",
    year: "NDA-4"
  },

  // ── Q43 ── MATRICES ───────────────────────────────────────────────────────
  {
    q: "If A = [cos α, −sin α; sin α, cos α] and B = [cos β, −sin β; sin β, cos β], then the correct relation is",
    options: ["A) A² = B²", "B) A + B = B + A", "C) AB = BA", "D) None of these"],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-4"
  },
  {
    q: "If A = [1,0,1; 0,1,1; 1,0,0], then A is",
    options: ["A) Symmetric", "B) Skew-symmetric", "C) Non-singular", "D) Singular"],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-4"
  },
  {
    q: "If A = [1,0,0; 0,1,0; a,b,−1], then A² =",
    options: ["A) Unit matrix", "B) Null matrix", "C) A", "D) −A"],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-4"
  },
  {
    q: "The roots of the equation |1+x, 1, 1; 1, 1+x, 1; 1, 1, 1+x| = 0 are",
    options: ["A) 0, −3", "B) 0, 0, −3", "C) 0, 0, 0, −3", "D) None of these"],
    correct: 1,
    topic: "Matrices & Determinants",
    year: "NDA-4"
  },
  {
    q: "One of the roots of the given equation |x+a, b, c; b, x+c, a; c, a, x+b| = 0 is",
    options: ["A) −(a+b)", "B) −(b+c)", "C) −a", "D) −(a+b+c)"],
    correct: 3,
    topic: "Matrices & Determinants",
    year: "NDA-4"
  },

  // ── Q48 ── SEQUENCES & SERIES ─────────────────────────────────────────────
  {
    q: "If three geometric means be inserted between 2 and 32, then the third geometric mean will be",
    options: ["A) 8", "B) 4", "C) 16", "D) 12"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "If five GM's are inserted between 486 and 2/3, then fourth GM will be",
    options: ["A) 4", "B) 6", "C) 12", "D) −6"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "The GM of roots of the equation x² − 18x + 9 = 0 is",
    options: ["A) 3", "B) 4", "C) 2", "D) 1"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-4"
  },

  // ── Q51 ── RELATIONS ──────────────────────────────────────────────────────
  {
    q: "Let R = {(3,3),(6,6),(9,9),(12,12),(6,12),(3,9),(3,12),(3,6)} be a relation on the set A = {3,6,9,12}. The relation is",
    options: [
      "A) An equivalence relation",
      "B) Reflexive and symmetric only",
      "C) Reflexive and transitive only",
      "D) Reflexive only"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "x² = xy is a relation which is",
    options: ["A) Symmetric", "B) Reflexive", "C) Transitive", "D) None of these"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "Let R = {(1,3),(4,2),(2,4),(2,3),(3,1)} be a relation on the set A = {1,2,3,4}. The relation R is",
    options: ["A) Reflexive", "B) Transitive", "C) Not symmetric", "D) A function"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "The number of reflexive relations of a set with four elements is equal to",
    options: ["A) 2¹⁶", "B) 2¹²", "C) 2⁸", "D) 2⁴"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "Let S be the set of all real numbers. Then the relation R = {(a, b) : 1 + ab > 0} on S is",
    options: [
      "A) Reflexive and symmetric but not transitive",
      "B) Reflexive and transitive but not symmetric",
      "C) Symmetric, transitive but not reflexive",
      "D) Reflexive, transitive and symmetric"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "If A is the set of even natural numbers less than 8 and B is the set of prime numbers less than 7, then the number of relations from A to B is",
    options: ["A) 2⁹", "B) 9²", "C) 3²", "D) 2^(9−1)"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-4"
  },

  // ── Q57 ── SETS ───────────────────────────────────────────────────────────
  {
    q: "Of the members of three athletic teams in a school 21 are in the cricket team, 26 are in the hockey team and 29 are in the football team. Among them, 14 play hockey and cricket, 15 play hockey and football, and 12 play football and cricket. Eight play all the three games. The total number of members in the three athletic teams is",
    options: ["A) 43", "B) 76", "C) 49", "D) None of these"],
    correct: 0,
    topic: "Statistics & Probability",
    year: "NDA-4"
  },
  {
    q: "In a class of 100 students, 55 students have passed in Mathematics and 67 students have passed in Physics. Then the number of students who have passed in Physics only is",
    options: ["A) 22", "B) 33", "C) 10", "D) 45"],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-4"
  },

  // ── Q59 ── QUADRATICS ─────────────────────────────────────────────────────
  {
    q: "If l, m, n are real and l ≠ m, then the roots of the equation (l−m)x² − 5(l+m)x − 2(l−m) = 0 are",
    options: ["A) Complex", "B) Real and distinct", "C) Real and equal", "D) None of these"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "If the roots of the equation x² − 8x + (a²−6a) = 0 are real, then",
    options: ["A) −2 < a < 8", "B) 2 < a < 8", "C) −2 ≤ a ≤ 8", "D) 2 ≤ a ≤ 8"],
    correct: 3,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "The roots of the equation x² + 2√3·x + 3 = 0 are",
    options: [
      "A) Real and unequal",
      "B) Rational and equal",
      "C) Irrational and equal",
      "D) Irrational and unequal"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "The roots of the quadratic equation (a+b−2c)x² − (2a−b−c)x + (a−2b+c) = 0 are",
    options: [
      "A) a+b+c and a−b+c",
      "B) 1/2 and a−2b+c",
      "C) a−2b+c and 1/(a+b−x)",
      "D) None of these"
    ],
    correct: 1,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "If α, β are the roots of ax² + bx + c = 0, then the equation whose roots are 2+α, 2+β is",
    options: [
      "A) ax² + x(4a−b) + 4a−2b+c = 0",
      "B) ax² + x(4a−b) + 4a+2b+c = 0",
      "C) ax² + x(b−4a) + 4a+2b+c = 0",
      "D) ax² + x(b−4a) + 4a−2b+c = 0"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "If the ratio of the roots of x² + bx + c = 0 and x² + qx + r = 0 be the same, then",
    options: ["A) r²c = b²q", "B) r²b = c²q", "C) rb² = cq²", "D) rc² = bq²"],
    correct: 1,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "If one root of x² − x − k = 0 is square of the other, then k =",
    options: ["A) 2 ± √3", "B) 3 ± √2", "C) 2 ± √5", "D) 5 ± √2"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "If S is a set of P(x) is polynomial of degree ≤ 2 such that P(0) = 0, P(1) = 1, P′(x) > 0 ∀x ∈ (0,1), then",
    options: [
      "A) S = ∅",
      "B) S = {ax + (1−a)x²: a ∈ (0, ∞)}",
      "C) S = {ax + (1−a)x²: a ∈ R}",
      "D) S = {ax + (1−a)x²: a ∈ (0, 2)}"
    ],
    correct: 3,
    topic: "Algebra",
    year: "NDA-4"
  },
  {
    q: "If α and β, α and γ, α and δ are the roots of the equations ax² + 2bx + c = 0, 2bx² + cx + a = 0 and cx² + ax + 2b = 0 respectively, where a, b and c are positive real numbers, then α + α² =",
    options: ["A) −1", "B) 0", "C) abc", "D) a + 2b + c"],
    correct: 0,
    topic: "Algebra",
    year: "NDA-4"
  },

  // ── Q68 ── APPLICATIONS OF DERIVATIVES ────────────────────────────────────
  {
    q: "If ST and SN are the lengths of the subtangent and the subnormal at the point θ = π/2 on the curve x = a(θ + sin θ), y = a(1 − cos θ), a ≠ 1, then",
    options: ["A) ST = SN", "B) ST = 2SN", "C) ST² = aSN³", "D) ST³ = aSN"],
    correct: 2,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "The equation of the tangent to the curve x = 2cos³θ and y = 3sin³θ at the point θ = π/4 is",
    options: [
      "A) 2x + 3y = 3√2",
      "B) 2x − 3y = 3√2",
      "C) 3x + 2y = 3√2",
      "D) 3x − 2y = 3√2"
    ],
    correct: 0,
    topic: "Differential Calculus",
    year: "NDA-4"
  },
  {
    q: "The curve given by x + y = e^(xy) has a tangent parallel to the y-axis at the point",
    options: ["A) (0, 1)", "B) (1, 0)", "C) (1, 1)", "D) (−1, −1)"],
    correct: 1,
    topic: "Differential Calculus",
    year: "NDA-4"
  },

  // ── Q71 ── TRIGONOMETRY ───────────────────────────────────────────────────
  {
    q: "sin 15° + cos 105° =",
    options: [
      "A) 0",
      "B) 2 sin 15°",
      "C) cos 15° + sin 15°",
      "D) sin 15° − cos 15°"
    ],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "The value cos 105° + sin 105° is",
    options: ["A) 1/2", "B) 1", "C) √2", "D) 1/√2"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "The value of cos y·cos(π/2 − x) − cos(π/2 − y)·cos x + sin y·cos(π/2 − x) + cos x·sin(π/2 − y) is zero, if",
    options: ["A) x = 0", "B) y = 0", "C) x = y", "D) x = nπ − π/4 + y, n ∈ I"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "sin(π/10)·sin(3π/10) =",
    options: ["A) 1/2", "B) −1/2", "C) 1/4", "D) 1"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "If x sin 45°·cos² 60° = tan² 60°·cosec 30°/(sec 45°·cot² 30°), then x =",
    options: ["A) 2", "B) 4", "C) 8", "D) 16"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "1 + cos 2x + cos 4x + cos 6x =",
    options: [
      "A) 2cos x·cos 2x·cos 3x",
      "B) 4sin x·cos 2x·cos 3x",
      "C) 4cos x·cos 2x·cos 3x",
      "D) None of these"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "If (sin A − sin C)/(cos C − cos A) = cot B, then A, B, C are in",
    options: ["A) A.P.", "B) G.P.", "C) H.P.", "D) None of these"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "cos(2π/15)·cos(4π/15)·cos(8π/15)·cos(16π/15) =",
    options: ["A) 1/2", "B) 1/4", "C) 1/8", "D) 1/16"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "The value of cos²(π/12) + cos²(π/4) + cos²(5π/12) is",
    options: ["A) 3/2", "B) 2/3", "C) (3+√3)/2", "D) 2/(3+√3)"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-4"
  },
  {
    q: "The value of sin(π/16)·sin(3π/16)·sin(5π/16)·sin(7π/16) is",
    options: ["A) 1/16", "B) √2/16", "C) 1/8", "D) √2/8"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-4"
  },

  // ── Q81 ── COORDINATE GEOMETRY ────────────────────────────────────────────
  {
    q: "Point of intersection of the diagonals of square is at origin and coordinate axes are drawn along the diagonals. If the side is of length a, then one which is not the vertex of square is",
    options: [
      "A) (a√2, 0)",
      "B) (0, a/√2)",
      "C) (a/√2, 0)",
      "D) (−a/√2, 0)"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "ABC is an isosceles triangle. If the coordinates of the base are B(1, 3) and C(−2, 7), the coordinates of vertex A can be",
    options: ["A) (1, 6)", "B) (−1/2, 5)", "C) (5/6, 6)", "D) None of these"],
    correct: 1,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "If A(at², 2at), B(a/t², −2a/t) and C(a, 0), then 2a is equal to",
    options: [
      "A) A.M. of CA and CB",
      "B) G.M. of CA and CB",
      "C) H.M. of CA and CB",
      "D) None of these"
    ],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "If coordinates of the points A and B are (2, 4) and (4, 2) respectively and point M is such that A−M−B also AB = 3AM, then the coordinates of M are",
    options: [
      "A) (8/3, 10/3)",
      "B) (10/3, 14/4)",
      "C) (10/3, 6/3)",
      "D) (13/4, 10/4)"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "The point of trisection of the line joining the points (0, 3) and (6, −3) are",
    options: [
      "A) (2, 0) and (4, −1)",
      "B) (2, 1) and (4, 1)",
      "C) (3, 1) and (4, 1)",
      "D) (2, 1) and (4, −1)"
    ],
    correct: 3,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "The sides AB, BC, CD and DA of a quadrilateral are x + 2y = 3, x = 1, x − 3y = 4, 5x + y + 12 = 0 respectively. The angle between diagonals AC and BD is",
    options: ["A) 45°", "B) 60°", "C) 90°", "D) 30°"],
    correct: 2,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "Given vertices A(1,1), B(4,−2) and C(5,5) of a triangle, then the equation of the perpendicular dropped from C to the interior bisector of the angle A is",
    options: ["A) y − 5 = 0", "B) x − 5 = 0", "C) y + 5 = 0", "D) x + 5 = 0"],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },
  {
    q: "If the straight line through the point P(3, 4) makes an angle π/6 with the x-axis and meets the line 12x + 5y + 10 = 0 at Q, then the length PQ is",
    options: [
      "A) 132/(12√3 + 5)",
      "B) 132/(12√3 − 5)",
      "C) 132/(5√3 + 12)",
      "D) 132/(5√3 − 12)"
    ],
    correct: 0,
    topic: "Analytical Geometry",
    year: "NDA-4"
  },

  // ── Q89 ── INTEGRAL CALCULUS ──────────────────────────────────────────────
  {
    q: "If ∫ (2x+3)/((x−1)(x²+1)) dx = logₑ{(x−1)²(x²+1)^(5/a)} − (1/2)tan⁻¹x + A, where A is any arbitrary constant, then the value of a is",
    options: ["A) 5/4", "B) −5/3", "C) −5/6", "D) −5/4"],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-4"
  },
  {
    q: "If ∫ (2x²+1)/((x²−4)(x²−1)) dx = log[(x+1)/(x−1)]ᵃ · [(x−2)/(x+2)]ᵇ + C, then the values of a and b are respectively",
    options: ["A) 1/2, 3/4", "B) −1, 3/2", "C) 1, 3/2", "D) −1/2, 3/4"],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-4"
  },
  {
    q: "The area bounded by the curves y = ln x, y = ln|x|, y = |ln x| and y = |ln|x|| is",
    options: ["A) 4 sq. unit", "B) 6 sq. unit", "C) 10 sq. unit", "D) None of these"],
    correct: 0,
    topic: "Integral Calculus",
    year: "NDA-4"
  },
  {
    q: "∫₀^π sin(n + 1/2)x/sin x dx, (n ∈ N) equals",
    options: ["A) nπ", "B) (2n+1)π/2", "C) π", "D) 0"],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-4"
  },
  {
    q: "If ∫₀¹ e^(x²)(x − α) dx = 0, then",
    options: ["A) 1 < α < 2", "B) α < 0", "C) 0 < α < 1", "D) None of these"],
    correct: 2,
    topic: "Integral Calculus",
    year: "NDA-4"
  },

  // ── Q94 ── DIFFERENTIAL EQUATIONS ────────────────────────────────────────
  {
    q: "The degree of the differential equation 3(d²y/dx²) = {1 + (dy/dx)²}^(3/2) is",
    options: ["A) 1", "B) 2", "C) 3", "D) 6"],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-4"
  },
  {
    q: "The differential equation representing the family of curves y² = 2c(x + √c), where c is a positive parameter, is of",
    options: ["A) Order 1", "B) Order 2", "C) Degree 3", "D) Degree 4"],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-4"
  },
  {
    q: "The order of the differential equation whose general solution is given by y = C₁e^(2x+C₂) + sin(x + C₃) − 4e^(C₄+x) is",
    options: ["A) 5", "B) 4", "C) 3", "D) 2"],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-4"
  },
  {
    q: "The order and degree of the differential equation (1 + 3dy/dx)^(2/3) = 4d³y/dx³ are",
    options: ["A) 1, 2/3", "B) 3, 1", "C) 3, 3", "D) 1, 2"],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-4"
  },
  {
    q: "The degree of the differential equation d²y/dx² + 3(dy/dx)² = x² log(d²y/dx²) is",
    options: ["A) 1", "B) 2", "C) 3", "D) None of these"],
    correct: 3,
    topic: "Differential Equations",
    year: "NDA-4"
  },
  {
    q: "The differential equation of the family of curves y = Ae^(3x) + Be^(5x), where A and B are arbitrary constants, is",
    options: [
      "A) d²y/dx² + 8(dy/dx) + 15y = 0",
      "B) d²y/dx² − 8(dy/dx) + 15y = 0",
      "C) d²y/dx² − (dy/dx) + y = 0",
      "D) None of these"
    ],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-4"
  },

  // ── Q100 ── PROBABILITY ───────────────────────────────────────────────────
  {
    q: "The probabilities that a student passes in Mathematics, Physics and Chemistry are m, p and c respectively. On these subjects, the student has a 75% chance of passing in at least one, a 50% chance of passing in at least two and a 40% chance of passing in exactly two. Which of the following relations are true?",
    options: [
      "A) p + m + c = 19/20",
      "B) p + m + c = 27/20",
      "C) pmc = 1/10",
      "D) pmc = 1/4"
    ],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-4"
  },
  {
    q: "One bag contains 5 white and 4 black balls. Another bag contains 7 white and 9 black balls. A ball is transferred from the first bag to the second and then a ball is drawn from second. The probability that the ball is white, is",
    options: ["A) 8/17", "B) 40/153", "C) 5/9", "D) 4/9"],
    correct: 1,
    topic: "Statistics & Probability",
    year: "NDA-4"
  },
  {
    q: "Two numbers are selected at random from the numbers 1, 2, ..., n. The probability that the difference between the first and second is not less than m (where 0 < m < n), is",
    options: [
      "A) (n−m)(n−m+1)/(n−1)",
      "B) (n−m)(n−m+1)/(2n)",
      "C) (n−m)(n−m−1)/(2n(n−1))",
      "D) (n−m)(n−m+1)/(2n(n−1))"
    ],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-4"
  },
  {
    q: "Three groups A, B, C are competing for positions on the Board of Directors of a company. The probabilities of their winning are 0.5, 0.3, 0.2 respectively. If group A wins, the probability of introducing a new product is 0.7 and the corresponding probabilities for group B and C are 0.6 and 0.5 respectively. The probability that the new product will be introduced, is",
    options: ["A) 0.18", "B) 0.35", "C) 0.10", "D) 0.63"],
    correct: 3,
    topic: "Statistics & Probability",
    year: "NDA-4"
  },
  {
    q: "Consider two events A and B such that P(A) = 1/4, P(B/A) = 1/2, P(A/B) = 1/4. For each of the following statements: I. P(Aᶜ/Bᶜ) = 3/4, II. A and B are mutually exclusive, III. P(A/B) + P(A/Bᶜ) = 1, which is true?",
    options: ["A) I only", "B) I and II", "C) I and III", "D) II and III"],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-4"
  },
  {
    q: "A purse contains 4 copper coins and 3 silver coins, the second purse contains 6 copper coins and 2 silver coins. If a coin is drawn out of any purse, then the probability that it is a copper coin is",
    options: ["A) 4/7", "B) 3/4", "C) 37/56", "D) None of these"],
    correct: 2,
    topic: "Statistics & Probability",
    year: "NDA-4"
  },

  // ── Q106 ── VECTOR ALGEBRA ─────────────────────────────────────────────────
  {
    q: "The points D, E, F divide BC, CA and AB of the triangle ABC in the ratio 1:4, 3:2 and 3:7 respectively and the point K divides AB in the ratio 1:3, then (AD⃗ + BE⃗ + CF⃗) : CK⃗ is equal to",
    options: ["A) 1 : 1", "B) 2 : 5", "C) 5 : 2", "D) None of these"],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "If two vertices of a triangle are i − j and j + k, then the third vertex can be",
    options: ["A) i + k", "B) i − 2j − k", "C) i − k", "D) 2i − j", "(e) All the above"],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "If a of magnitude 50 is collinear with the vector b = 6i − 8j − (15/2)k, and makes an acute angle with the positive direction of z-axis, then the vector a is equal to",
    options: [
      "A) 24i + 32j + 30k",
      "B) −24i + 32j + 30k",
      "C) 16i − 16j + 15k",
      "D) 12i − 16j + 30k"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "If three non-zero vectors are a = a₁i + a₂j + a₃k, b = b₁i + b₂j + b₃k and c = c₁i + c₂j + c₃k. If c is the unit vector perpendicular to the vectors a and b and the angle between a and b is π/6, then |a₁,a₂,a₃; b₁,b₂,b₃; c₁,c₂,c₃|² is equal to",
    options: [
      "A) 0",
      "B) 3(Σa₁²)(Σb₁²)(Σc₁²)/4",
      "C) 1",
      "D) (Σa₁²)(Σb₁²)/4"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "Let the unit vectors a and b be perpendicular and the unit vector c be inclined at an angle θ to both a and b. If c = αa + βb + γ(a × b), then",
    options: [
      "A) α = β = cos θ, γ² = −cos 2θ",
      "B) α = β = cos θ, γ² = cos 2θ",
      "C) α = cos θ, β = sin θ, γ² = cos 2θ",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "The vector a + b bisects the angle between the vectors a and b, if",
    options: [
      "A) |a| = |b|",
      "B) |a| = |b| or angle between a and b is zero",
      "C) |a| = m|b|",
      "D) None of these"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "The points O, A, B, C, D are such that OA⃗ = a, OB⃗ = b, OC⃗ = 2a + 3b and OD⃗ = a − 2b. If |a| = 3|b|, then the angle between BD⃗ and AC⃗ is",
    options: ["A) π/3", "B) π/4", "C) π/6", "D) None of these"],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "If A⃗ = i + 2j + 3k, B⃗ = −i + 2j + k and C⃗ = 3i + j, then the value of t such that A⃗ + tB⃗ is at right angle to vector C⃗, is",
    options: ["A) 2", "B) 4", "C) 5", "D) 6"],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "Let b = 4i + 3j and c be two vectors perpendicular to each other in the xy-plane. All vectors in the same plane having projections 1 and 2 along b and c respectively, are given by",
    options: [
      "A) 2i − j, −(2/5)i + (11/5)j",
      "B) 2i + j, −(2/5)i + (11/5)j",
      "C) 2i + j, (2/5)i − (11/5)j",
      "D) 2i − j, (2/5)i + (11/5)j"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-4"
  },

  // ── Q115 ── 3D GEOMETRY ───────────────────────────────────────────────────
  {
    q: "The radius of the circle in which the sphere x² + y² + z² + 2x − 2y − 4z − 19 = 0 is cut by the plane x + 2y + 2z + 7 = 0 is",
    options: ["A) 1", "B) 2", "C) 3", "D) 4"],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "The equation of motion of a rocket are: x = 2t, y = −4t, z = 4t where the time t is given in seconds, and the co-ordinates of a moving point in kilometers. What is the path of the rocket? At what distance will be the rocket be from the starting point O(0,0,0) in 10 seconds?",
    options: [
      "A) Straight line, 60 km",
      "B) Straight line, 30 km",
      "C) Parabola, 60 km",
      "D) Ellipse, 60 km"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "The plane lx + my = 0 is rotated an angle α about its line of intersection with the plane z = 0, then the equation to the plane in its new position is",
    options: [
      "A) lx + my ± z√(l² + m²) tan α = 0",
      "B) lx − my ± z√(l² + m²) tan α = 0",
      "C) lx + my ± z√(l² + m²) cos α = 0",
      "D) lx − my ± z√(l² + m²) cos α = 0"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "The distance between two points P and Q is d and the length of their projections of PQ on the coordinate planes are d₁, d₂, d₃. Then d₁² + d₂² + d₃² = kd² where k is",
    options: ["A) 1", "B) 5", "C) 3", "D) 2"],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "If P₁ and P₂ are the lengths of the perpendiculars from the points (2,3,4) and (1,1,4) respectively from the plane 3x − 6y + 2z + 11 = 0, then P₁ and P₂ are the roots of the equation",
    options: [
      "A) P² − 23P + 7 = 0",
      "B) 7P² − 23P + 16 = 0",
      "C) P² − 17P + 16 = 0",
      "D) P² − 16P + 7 = 0"
    ],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-4"
  },
  {
    q: "The edge of a cube is of length a. Then the shortest distance between the diagonal of a cube and an edge skew to it is",
    options: ["A) a√2", "B) a", "C) √2/a", "D) a/√2"],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-4"
  },

];

const QUESTION_BANK_12 = [
  // Q1
  {
    q: "The value of (i^2024 + i^2023 + i^2025 + i^2026) / (i^1024 + i^1023 + i^1025) − 1 is",
    options: ["A) 0", "B) 1", "C) -1", "D) None of these"],
    correct: 2,
    topic: "Complex Numbers",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q2
  {
    q: "If the numbers 3, 6, 7, 10, x, 15, 19, 20, 25, 28 are in ascending order and their median is 13, then the value of x is",
    options: ["A) 32", "B) 11", "C) 22", "D) 17"],
    correct: 3,
    topic: "Statistics",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q3
  {
    q: "If A = {a, b, c} and R = {(a,a), (a,b), (b,c), (b,b), (c,c), (a,c)} is a binary relation on A, then which one of the following is correct?",
    options: [
      "A) R is reflexive and symmetric, but not transitive",
      "B) R is reflexive and transitive, but not symmetric",
      "C) R is reflexive, but neither symmetric nor transitive",
      "D) R is reflexive, symmetric and transitive"
    ],
    correct: 1,
    topic: "Relations & Functions",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q4
  {
    q: "The difference between mean and variance of a binomial distribution is 1 and the difference of their squares is 11. Find the distribution.",
    options: [
      "A) (5/6 + 1/6)^36",
      "B) (1/6 + 3/6)^36",
      "C) (5/6 + 3)^36",
      "D) (2/6 + 1/3)^36"
    ],
    correct: 0,
    topic: "Probability & Stats",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q5
  {
    q: "If the angles of elevation of the top of a tower from three collinear points A, B and C on a line leading to the foot of the tower are 30°, 45° and 60° respectively, then the ratio AB:BC is",
    options: ["A) 1:3", "B) √3:1", "C) 3:1", "D) 1:√3"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q6
  {
    q: "The solution of the differential equation (x^2 y + y) dx = (x − x y^2) dy is",
    options: [
      "A) log(x/y) − x^2/2 − y^2/2 + c = 0",
      "B) log(x/y) + x^2/2 + y^2/2 + c = 0",
      "C) log(x/y) + x^2/2 − y^2/2 + c = 0",
      "D) log(x/y) − x^2/2 + y^2/2 + c = 0"
    ],
    correct: 2,
    topic: "Differential Equations",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q7
  {
    q: "If α and β are the roots of the equation 2x(2x + 1) = 1, then β is equal to",
    options: [
      "A) 2α(α + 1)",
      "B) 2α(α − 1)",
      "C) −2α(α + 1)",
      "D) 2α^2"
    ],
    correct: 0,
    topic: "Algebra",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q8
  {
    q: "Let a₁, a₂, a₃, …, a₁₀ are in G.P with a₅₁ = 25 and ∑(i = 1 to 101) aᵢ = 150. Then the value of ∑(i = 1 to 101) (1/aᵢ) equals",
    options: ["A) 5", "B) 6/25", "C) 1/25", "D) 1/125"],
    correct: 2,
    topic: "Sequences & Series",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q9
  {
    q: "The number of solutions of the equation |x − 1| = 2x + 1 is",
    options: ["A) −2", "B) 1", "C) 0", "D) −1"],
    correct: 2,
    topic: "Algebra",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q10
  {
    q: "If two of the three feet of normals drawn from a point to the parabola y^2 = 4x are (1,2) and (1,−2), then the third foot is",
    options: ["A) (1,1)", "B) (0,1)", "C) (−1,−1)", "D) (0,0)"],
    correct: 3,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q11
  {
    q: "The regression coefficients of a bivariate distribution are −0.81 and −0.36. Then the correlation coefficient of the distribution is",
    options: ["A) 0.38", "B) −0.54", "C) 0.54", "D) −0.38"],
    correct: 1,
    topic: "Probability & Stats",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q12
  {
    q: "It is given that x = 1, the function f(x) = x^4 − 62x^2 + a x + 9 attains its maximum in the interval [0,2]. Find the value of a.",
    options: ["A) 120", "B) 130", "C) 212", "D) 145"],
    correct: 1,
    topic: "Calculus",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q13
  {
    q: "A, B and C are three points in a coordinate plane. The coordinates of A are (−1,2). Point B lies in the 3rd quadrant and is at a distance of 4 units from point A. The coordinates of C are (2,−2). The area of triangle ABC is",
    options: [
      "A) 5 sq units",
      "B) 6 sq units",
      "C) 10 sq units",
      "D) 8 sq units"
    ],
    correct: 3,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q14
  {
    q: "The term independent of x in the binomial expansion of (2/x^2 − √x)^10 is",
    options: ["A) 180", "B) 120", "C) 90", "D) 72"],
    correct: 1,
    topic: "Binomial Theorem",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q15
  {
    q: "Let A(x,y) be the point on the ellipse 16x^2 + 25y^2 = 400. If B(3,0) and C(−3,0) are two points, then AB + AC equals",
    options: ["A) −10", "B) 10", "C) 20", "D) −20"],
    correct: 2,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q16
  {
    q: "Find the value of p for which the curves x^2 = 9p(9 − y) and x^2 = p(y + 1) cut each other at right angles.",
    options: ["A) 3", "B) 4", "C) 5", "D) 6"],
    correct: 2,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q17
  {
    q: "For the matrix [[1,2,4],[2,m,7],[−2,4,3]] to be non-singular, which of the following is true?",
    options: ["A) m = 10", "B) m = −20", "C) m ≠ −20", "D) m ≠ −30"],
    correct: 2,
    topic: "Matrices & Determinants",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q18
  {
    q: "If z = 1 + i, then the multiplicative inverse of z^2 is (i = √−1)",
    options: ["A) 2i", "B) 1 − i", "C) −i/2", "D) 1/2"],
    correct: 2,
    topic: "Complex Numbers",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q19
  {
    q: "If θ = 18°, then the value of 4 sin^2 θ + 2 sin θ is",
    options: ["A) −1", "B) 1", "C) 0", "D) 2"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q20
  {
    q: "Find the length of latus rectum of hyperbola x^2 − 2y^2 = 4.",
    options: ["A) −1", "B) 1", "C) 0", "D) 2"],
    correct: 3,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },


  // Q21
  {
    q: "In binary system the decimal number 0.3 can be expressed as",
    options: [
      "A) (0.01001 …)_2",
      "B) (0.10110 …)_2",
      "C) (0.11001 …)_2",
      "D) (0.10101 …)_2"
    ],
    correct: 0,
    topic: "Binary & Number System",
    year: "NDA-Math-Test-Apr-2024"
  },

  // Q22
  {
    q: "If x and y are positive and xy > 1, then tan⁻¹x + tan⁻¹y is equal to",
    options: [
      "A) tan⁻¹((x + y)/(1 − xy))",
      "B) π + tan⁻¹((x + y)/(1 − xy))",
      "C) π − tan⁻¹((x + y)/(1 − xy))",
      "D) tan⁻¹((x − y)/(1 + xy))"
    ],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-Math-Test-Apr-2024"
  },

  // Q23
  {
    q: "What is the number of ways of arranging the letters of the word ‘BANANA’ so that no two N’s appear together?",
    options: ["A) 40", "B) 60", "C) 80", "D) 100"],
    correct: 1,
    topic: "Permutation & Combination",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q24
  {
    q: "cot(π/4 − 2 cot⁻¹3) is",
    options: ["A) 1", "B) 7", "C) −1", "D) None of these"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q25
  {
    q: "If z = 1 + i tan x where π < x < 3π/2 then |z| is equal to",
    options: ["A) −sec x", "B) sec x", "C) cosec x", "D) None of these"],
    correct: 1,
    topic: "Complex Numbers",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q26
  {
    q: "The equation x² − 4x + 29 = 0 has one root 2 + 5i. What is the other root? (i = √−1)",
    options: ["A) 2", "B) 5", "C) 2 + 5i", "D) 2 − 5i"],
    correct: 3,
    topic: "Complex Numbers",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q27
  {
    q: "The curve 3y² = 2ax² + 6b passes through the point P(3, −1) and the gradient of the curve at P is −1. Find the values of a and b.",
    options: ["A) 2, −1", "B) 1/2, −1", "C) 1/3, −2", "D) 1/4, −3"],
    correct: 0,
    topic: "Calculus",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q28
  {
    q: "A pole being broken by the wind, the top struck the ground at an angle of 30° and at a distance of 8 m from the foot of the pole. Find the whole height of the pole.",
    options: ["A) 8√2", "B) 8√3", "C) 5√3", "D) 5√2"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q29
  {
    q: "What is the mean of the numbers obtained on throwing a die having written 1 on three faces, 2 on two faces and 5 on one face?",
    options: ["A) 2", "B) 5", "C) 8", "D) 3"],
    correct: 3,
    topic: "Statistics",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q30
  {
    q: "Mean of 100 observations is 50. If two observations 29 and 31 were recorded incorrectly as 92 and 13, then the correct mean is",
    options: ["A) 39.55", "B) 49.55", "C) 59.55", "D) 69.55"],
    correct: 1,
    topic: "Statistics",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q31
  {
    q: "In a G.P., the sum of the first and last term is 66, the product of second and second last is 128 and the sum of all terms is 126. If an increasing GP is considered then the number of terms in GP is",
    options: ["A) 9", "B) 8", "C) 12", "D) 6"],
    correct: 0,
    topic: "Sequences & Series",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q32
  {
    q: "In the same G.P., if a decreasing GP is considered then the sum of infinite terms is",
    options: ["A) 64", "B) 128", "C) 256", "D) 729"],
    correct: 0,
    topic: "Sequences & Series",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q33
  {
    q: "In any case, the difference of least and greatest term of that G.P. is",
    options: ["A) 78", "B) 126", "C) 128", "D) None of these"],
    correct: 0,
    topic: "Sequences & Series",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q34
  {
    q: "From the given Venn diagram of Yoga types A, B and C with P(C) = 0.44, find the value of x.",
    options: ["A) 0.23", "B) 0.25", "C) 0.26", "D) None of these"],
    correct: 2,
    topic: "Probability & Stats",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q35
  {
    q: "From the same Venn diagram of Yoga types A, B and C, find the value of y.",
    options: ["A) 0.05", "B) 0.38", "C) 0.25", "D) 0.15"],
    correct: 3,
    topic: "Probability & Stats",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q36
  {
    q: "If (0.2)^x = 2 and log₁₀2 = 0.3010, then the value of x to the nearest tenth is",
    options: ["A) −10.0", "B) −0.5", "C) −0.4", "D) −0.2"],
    correct: 0,
    topic: "Logarithms",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q37
  {
    q: "The value of cos(½ cos⁻¹(1/8)) is equal to",
    options: ["A) 3/4", "B) −3/4", "C) 1/16", "D) 1/4"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q38
  {
    q: "If the equation λx² + (2λ − 3)y² − 4x − 1 = 0 represents a circle, then its radius is",
    options: ["A) √11/3", "B) √13/3", "C) 1/3", "D) √7/3"],
    correct: 1,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q39
  {
    q: "If 3 tan⁻¹x + cot⁻¹x = π, then x equals",
    options: ["A) 1", "B) −1", "C) 1/√3", "D) √3"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q40
  {
    q: "∑(k = 0 to 20) (20Ck)² is equal to",
    options: ["A) 40C21", "B) 40C19", "C) 40C20", "D) 40C21"],
    correct: 2,
    topic: "Binomial Theorem",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q41
  {
    q: "How many numbers greater than 1000000 can be formed using the digits 1, 2, 0, 2, 4, 2, 4?",
    options: ["A) 180", "B) 60", "C) 120", "D) 360"],
    correct: 0,
    topic: "Permutation & Combination",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q42
  {
    q: "Differential equation of the family of curves represented by x²y = a e^x is",
    options: [
      "A) x²y'' + 4xy' + (2 + x²)y = 0",
      "B) x²y'' + 4xy' + (2 − x²)y = 0",
      "C) x²y'' + 4xy' − (2 + x²)y = 0",
      "D) x²y'' + 4xy' + (2 + x²)y = 0"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q43
  {
    q: "If 2 + 3i is one of the roots of 2x³ − 9x² + kx − 13 = 0 where k ∈ R, then the real root of this equation",
    options: [
      "A) Exists and is equal to −1/2",
      "B) Exists and is equal to 1/2",
      "C) Exists and is equal to 1",
      "D) Does not exist"
    ],
    correct: 2,
    topic: "Algebra",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q44
  {
    q: "If A is a non-singular square matrix of order 3 such that |adj A| = 225, find the value(s) of |A|.",
    options: ["A) 15, −15", "B) 11, −11", "C) 12, −12", "D) None of these"],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q45
  {
    q: "If x + 1/x = 2, the principal value of sin⁻¹x is",
    options: ["A) π/4", "B) π/2", "C) π", "D) 3π/2"],
    correct: 1,
    topic: "Inverse Trigonometric Functions",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q46
  {
    q: "If ω is a cube root of unity, the value of (1 + ω) + (1 + ω²)² + (1 − ω³)³ is",
    options: ["A) ω", "B) 2ω", "C) 0", "D) −2ω²"],
    correct: 2,
    topic: "Complex Numbers",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q47
  {
    q: "The number of ways in which 10 candidates A1, A2, …, A10 can be ranked so that A1 is always above A2 is",
    options: ["A) 11!", "B) 5!", "C) 10!", "D) 10!/2"],
    correct: 3,
    topic: "Permutation & Combination",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q48
  {
    q: "If A = {x ∈ R : x² − 8x + 15 = 0} then the number of reflexive relations that can be defined on A is",
    options: ["A) 2", "B) 4", "C) 6", "D) 9"],
    correct: 3,
    topic: "Relations & Functions",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q49
  {
    q: "Three dice are thrown. What is the probability that the same number will appear on each of them?",
    options: ["A) 1/6", "B) 1/18", "C) 1/24", "D) 1/36"],
    correct: 1,
    topic: "Probability",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q50
  {
    q: "Which of the following is the empty set?",
    options: [
      "A) {x : x is real and x² − 1 = 0}",
      "B) {x : x is real and x² + 1 = 0}",
      "C) {x : x is real and x² − 9 = 0}",
      "D) {x : x is real and x² = x + 2}"
    ],
    correct: 1,
    topic: "Sets",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q51
  {
    q: "If f: R → R is defined by f(x) = 2x + |x|, then f(3x) − f(−x) − 4x equals",
    options: ["A) f(x)", "B) −f(x)", "C) f(−x)", "D) 2f(x)"],
    correct: 0,
    topic: "Functions",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q52
  {
    q: "If the circumcenter of an acute-angled triangle lies at the origin and the centroid is the midpoint of the line joining (a² + 1, a² + 1) and (2a, −2a), then the orthocenter is",
    options: [
      "A) (3(a − 1)²/2, (a − 1)²/2)",
      "B) (3(a − 1)²/2, 3(a + 1)²/2)",
      "C) ((a + 1)²/2, (a − 1)²/2)",
      "D) (3(a + 1)²/2, 3(a − 1)²/2)"
    ],
    correct: 3,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q53
  {
    q: "Convert the decimal number (33.625)₁₀ into binary form.",
    options: [
      "A) (1001.00101)₂",
      "B) (1000.00101)₂",
      "C) (100001.101)₂",
      "D) (1100001.10)₂"
    ],
    correct: 2,
    topic: "Binary & Number System",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q54
  {
    q: "Let A = {p, q, r, s} and B = {1, 2, 3}. Which of the following relations from A to B is NOT a function?",
    options: [
      "A) R₁ = {(p,1), (q,2), (r,1), (s,2)}",
      "B) R₂ = {(p,1), (q,2), (r,1), (s,1)}",
      "C) R₃ = {(p,1), (q,2), (r,2), (r,2)}",
      "D) R₄ = {(p,2), (q,3), (r,2), (s,2)}"
    ],
    correct: 2,
    topic: "Relations & Functions",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q55
  {
    q: "If the adjoint of a matrix P is [[1,4,4],[2,1,7],[1,1,3]], then the possible values of det(P) are",
    options: ["A) 2, −2", "B) 3, −1", "C) 2, 0", "D) 0, −3"],
    correct: 0,
    topic: "Matrices & Determinants",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q56
  {
    q: "The complex number (1 + 2i)/(1 − i) lies in which quadrant of the complex plane?",
    options: ["A) First", "B) Second", "C) Third", "D) Fourth"],
    correct: 0,
    topic: "Complex Numbers",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q57
  {
    q: "If tan²θ = (1 − a²)/(1 + a²) then the value of (cosθ − sinθ)/(cosθ + sinθ) + (cosθ + sinθ)/(cosθ − sinθ) is",
    options: ["A) 1/(1 + a²)", "B) 1/a²", "C) 1/(1 − a²)", "D) 2/a²"],
    correct: 3,
    topic: "Trigonometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q58
  {
    q: "The solution of differential equation (x² + 2yx²) dy = (3xy² + 2y²) dx is",
    options: [
      "A) log(x³/y²) − 2/x + 1/y + c = 0",
      "B) log(x³/y³) − 2/x + 1/y + c = 0",
      "C) log(x³/y²) − 2/x − 1/y + c = 0",
      "D) log(x³/y²) + 2/x + 1/y + c = 0"
    ],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q59
  {
    q: "The function f(x) = |x| − x³ is",
    options: ["A) Odd", "B) Even", "C) Neither odd nor even", "D) Periodic"],
    correct: 2,
    topic: "Functions",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q60
  {
    q: "Find the degree of the differential equation d²y/dx² + √(d⁵y/dx⁵) − 25 = 2x.",
    options: ["A) 5", "B) 1", "C) 2", "D) 1/2"],
    correct: 1,
    topic: "Differential Equations",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q61
  {
    q: "In the expansion of (1 + x)²⁵, what is the sum of the coefficients of all even powers of x?",
    options: ["A) 2²⁵", "B) 2¹³", "C) 2²⁴", "D) None of these"],
    correct: 2,
    topic: "Binomial Theorem",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q62
  {
    q: "The value of cosec165° − sec165° is",
    options: ["A) 2√3", "B) 2√5", "C) 2√2", "D) 2√6"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q63
  {
    q: "Which one of the following is equal to (nC1 · 6nC6)/(7nP7)?",
    options: [
      "A) [6·(6nP6)] / [7·(7n−1P6)]",
      "B) (6nP6)/(7n−1P6)",
      "C) (nP6)/(n−1P6)",
      "D) (6nP6)/(7nP7)"
    ],
    correct: 1,
    topic: "Permutation & Combination",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q64
  {
    q: "If P = tan⁻¹[x/√(1 − x²)] + sec⁻¹[1/√(1 − x²)], then dP/dx equals",
    options: [
      "A) −2/√(1 − x²)",
      "B) 2/√(1 − x²)",
      "C) 2/√(1 + x²)",
      "D) −2/√(1 + x²)"
    ],
    correct: 1,
    topic: "Differentiation",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q65
  {
    q: "The value of sin420°·cos390° + cos(−300°)·sin(−330°) is",
    options: ["A) 0", "B) 1", "C) 2", "D) −1"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q66
  {
    q: "If vectors 3î − 4ĵ − 2k̂ and 2î + 9ĵ − 6k̂ represent the diagonals of a rhombus, then the length of the side of the rhombus is",
    options: ["A) √144/3", "B) √114/2", "C) √114/4", "D) √114"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q67
  {
    q: "In a survey of 25 students, 15 took Mathematics, 12 Physics, 11 Chemistry, 5 took Mathematics and Chemistry, 9 took Mathematics and Physics, 4 took Physics and Chemistry and 3 took all three. The number of students who took Mathematics and Physics only is",
    options: ["A) 4", "B) 3", "C) 6", "D) 9"],
    correct: 2,
    topic: "Sets & Probability",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q68
  {
    q: "The radius of the circle with polar equation r² − 8r(√3 cosθ + sinθ) + 15 = 0 is",
    options: ["A) 8", "B) 7", "C) 6", "D) 5"],
    correct: 3,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q69
  {
    q: "Let f(x) = x³/3 + x²/2 + ax + b, ∀x ∈ R. The least value of a for which f(x) is injective is",
    options: ["A) 1/4", "B) 1", "C) 1/2", "D) 1/8"],
    correct: 0,
    topic: "Calculus / Functions",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q70
  {
    q: "If a = −1 then f(x) = x³/3 + x²/2 + ax + b is",
    options: ["A) Bijective", "B) Many one onto", "C) One one and into", "D) Many one and into"],
    correct: 1,
    topic: "Functions",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q71
  {
    q: "The function f(x) above is invertible if a belongs to",
    options: [
      "A) [1/4, ∞)",
      "B) [1/8, ∞)",
      "C) (−∞, 1/4]",
      "D) (−∞, 1/8]"
    ],
    correct: 0,
    topic: "Functions",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q72
  {
    q: "An urn contains 9 balls: 3 red, 4 blue and 2 green. Three balls are drawn at random without replacement. The probability that the three balls have different colours is",
    options: ["A) 1/4", "B) 3/8", "C) 2/7", "D) 3/7"],
    correct: 3,
    topic: "Probability",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q73
  {
    q: "Find the difference between the greatest and least value of f(x) = sin²x − x on [−π/2, π/2].",
    options: ["A) 5π", "B) 3π", "C) π", "D) 2π"],
    correct: 3,
    topic: "Calculus",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q74
  {
    q: "If a³ + b³ + c³ = mabc and | a b c; c a b; b c a | = 0, then m equals",
    options: ["A) 1", "B) 3", "C) 0", "D) −1"],
    correct: 1,
    topic: "Determinants",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q75
  {
    q: "If xᵃyᵇ = x yᵖ^(a−b), then dy/dx equals",
    options: [
      "A) (b − 1)x / ((a − 1)y)",
      "B) −(b − 1)x / ((a − 1)y)",
      "C) −(b − 1)y / ((a − 1)x)",
      "D) (b − 1)y / ((a − 1)x)"
    ],
    correct: 3,
    topic: "Differentiation",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q76
  {
    q: "If M = [[1,1],[1,1]], then M³⁰ equals",
    options: ["A) 2²⁷ M", "B) 2²⁹ M", "C) 2²⁸ M", "D) 2³⁰ M"],
    correct: 2,
    topic: "Matrices",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q77
  {
    q: "Given vectors a⃗ + b⃗ + c⃗ = 0 with |a| = 3, |b| = 5, |c| = 7, the value of a⃗·b⃗ + b⃗·c⃗ + c⃗·a⃗ is",
    options: ["A) 83/3", "B) −83/2", "C) 83/2", "D) −83/3"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q78
  {
    q: "With the same data as in Q77, the angle between a⃗ and b⃗ is",
    options: ["A) −π/3", "B) π/3", "C) π/6", "D) π/2"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q79
  {
    q: "If x²/(α + 3) + y²/(2 − α) = 1 represents a hyperbola, then α lies in",
    options: [
      "A) (−∞, 3) ∪ (2, ∞)",
      "B) (−∞, −3) ∪ (2, ∞)",
      "C) (−∞, −3) ∪ (−2, ∞)",
      "D) (−∞, 3) ∪ (−2, ∞)"
    ],
    correct: 1,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q80
  {
    q: "For the data X: 3,4,5,8,7,9,2 and Y: 4,7,8,7,6,3,1, the covariance between X and Y is",
    options: ["A) 1.46", "B) 1.66", "C) 1.56", "D) 1.76"],
    correct: 2,
    topic: "Statistics",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q81
  {
    q: "For lines L₁: (x+1)/3 = (y+2)/1 = (z+1)/2 and L₂: (x−2)/1 = (y+2)/2 = (z−3)/3, the shortest distance between L₁ and L₂ is",
    options: [
      "A) 17/(5√3)",
      "B) 12/(5√3)",
      "C) 16/(5√3)",
      "D) None of these"
    ],
    correct: 1,
    topic: "3D Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q82
  {
    q: "The distance of point (1,1,1) from the plane passing through (−1, −2, −1) whose normal is perpendicular to L₁ and L₂ above is",
    options: [
      "A) 16/√70",
      "B) 16/√75",
      "C) 13/√70",
      "D) 13/√75"
    ],
    correct: 2,
    topic: "3D Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q83
  {
    q: "Let A = {1,2,3,4,5,6,7,8,9,10}. The number of subsets of A containing exactly two elements is",
    options: ["A) 20", "B) 40", "C) 45", "D) 90"],
    correct: 2,
    topic: "Combinatorics",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q84
  {
    q: "Find the mean deviation about median for the data: xᵢ: 5,7,9,10,12,15 with frequencies fᵢ: 8,6,2,2,2,6.",
    options: ["A) 4.23", "B) 3.23", "C) 3.43", "D) 3.33"],
    correct: 3,
    topic: "Statistics",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q85
  {
    q: "Consider plane x + y − z = 1 and point A(1,2,−3). A line L has equation x = 1 + 3r, y = 2 − r, z = 3 + 4r. The coordinate of point B on L such that AB is parallel to the plane is",
    options: [
      "A) (10, −1, −15)",
      "B) (−5, 4, −5)",
      "C) (4, 1, 7)",
      "D) (−8, 5, −9)"
    ],
    correct: 2,
    topic: "3D Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q86
  {
    q: "The equation of the plane containing the line L and the point A above is",
    options: [
      "A) x − 3y + 5 = 0",
      "B) x + 3y − 7 = 0",
      "C) 3x − y − 1 = 0",
      "D) 3x + y − 5 = 0"
    ],
    correct: 0,
    topic: "3D Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q87
  {
    q: "For observations 13, 8, 14, 9, 18, 13, 17, 14, 8, 13, 11 with median x, if 11 is replaced by 17 so the new median is y, then √(xy) equals",
    options: ["A) 15", "B) 13", "C) 11", "D) 17"],
    correct: 1,
    topic: "Statistics",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q88
  {
    q: "Find the value of the determinant | 6  −4  1; 3i  3  2; 20  1  i | in the form x + i y.",
    options: ["A) i − 96", "B) 21i + 100", "C) 2i + 10", "D) 22i + 20"],
    correct: 1,
    topic: "Complex Numbers / Determinants",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q89
  {
    q: "For the conic xy − 3y − 4x + 7 = 0, the equation of the conjugate axis of the corresponding hyperbola is",
    options: [
      "A) y − 4 = 0",
      "B) x + y = 7",
      "C) x + y = −7",
      "D) x − 3 = 0"
    ],
    correct: 3,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q90
  {
    q: "For the same conic xy − 3y − 4x + 7 = 0, the eccentricity is",
    options: ["A) √5", "B) √3", "C) √2", "D) None"],
    correct: 1,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q91
  {
    q: "If two tangents are drawn from point (α, β) to the parabola y² = 4x such that the slope of one tangent is double of the other, then α equals",
    options: [
      "A) (2/9)β",
      "B) (2/9)β²",
      "C) 2β²/9",
      "D) (√2/9)β"
    ],
    correct: 2,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q92
  {
    q: "The value of ∫₁² f(3 − x) dx − ∫₁² f(x) dx is",
    options: ["A) 1", "B) 0", "C) −1", "D) None"],
    correct: 1,
    topic: "Integration",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q93
  {
    q: "lim(x→3−) x / [x], where [.] denotes the greatest integer function, is equal to",
    options: ["A) 2", "B) 1", "C) 1.5", "D) Does not exist"],
    correct: 0,
    topic: "Limits",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q94
  {
    q: "A vector of magnitude 2 which is perpendicular to both vectors 2î − ĵ + 2k̂ and 4î − ĵ + 3k̂ is",
    options: [
      "A) −(2/3)î − (4/3)ĵ + (4/3)k̂",
      "B) −(2/3)î + (4/3)ĵ + (4/3)k̂",
      "C) −(2/3)î + (4/3)ĵ − (4/3)k̂",
      "D) −(2/3)î − (4/3)ĵ − (4/3)k̂"
    ],
    correct: 2,
    topic: "Vector Algebra",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q95
  {
    q: "If the intercept made on the line y = mx by lines y = 2 and y = 6 is less than 5, then the range of values of m is",
    options: [
      "A) (−∞, −4/3) ∪ (4/3, ∞)",
      "B) (−4/3, 4/3)",
      "C) (−3/4, 4/3)",
      "D) None"
    ],
    correct: 1,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q96
  {
    q: "The area bounded by the ellipse x²/25 + y²/16 = 1 is",
    options: ["A) 20π sq units", "B) 10π sq units", "C) 5π sq units", "D) π sq units"],
    correct: 0,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q97
  {
    q: "Evaluate ∫ (4 sinx + 5 cosx)/(5 sinx + 4 cosx) dx.",
    options: [
      "A) (40/41)x − (9/41)log|5 sinx + 4 cosx| + C",
      "B) (40/41)x + (9/41)log|5 sinx + 4 cosx| + C",
      "C) (41/40)x + (9/41)log|5 sinx + 4 cosx| + C",
      "D) (40/41)x − (41/9)log|5 sinx + 4 cosx| + C"
    ],
    correct: 0,
    topic: "Integration",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q98
  {
    q: "The intercepts made on the axes by the plane which bisects at right angles the line joining (1,2,3) and (−3,4,5) are",
    options: [
      "A) (−9/2, 9, 9)",
      "B) (9/2, 9, 9)",
      "C) (9/2, −9, 9)",
      "D) (−9/2, −9, 9)"
    ],
    correct: 3,
    topic: "3D Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q99
  {
    q: "A function f: R → R satisfies f(x + y) = f(x)f(y), ∀x, y ∈ R, f(x) ≠ 0. Suppose f is differentiable at x = 0 and f'(0) = 2. Then f'(x) is",
    options: ["A) 2f(x)", "B) −2f(x)", "C) f(x)", "D) −f(x)"],
    correct: 0,
    topic: "Differentiation",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q100
  {
    q: "Evaluate ∫ cotx / √(sinx) dx.",
    options: [
      "A) −2/√(sinx) + C",
      "B) −2√(sinx) + C",
      "C) −1/√(sinx) + C",
      "D) None"
    ],
    correct: 0,
    topic: "Integration",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q101
  {
    q: "The value of parameter a such that the area bounded by y = a²x² + ax + 1, coordinate axes and the line x = 1 attains its least value is",
    options: ["A) −1/4", "B) −1/2", "C) −3/4", "D) −1"],
    correct: 0,
    topic: "Calculus",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q102
  {
    q: "For the function f(x) = 1/(x² − 3|x| + 2), which of the following is correct?",
    options: [
      "A) f(x) has a missing point type (removable) discontinuity",
      "B) f(x) is continuous ∀x ∈ R",
      "C) f(x) has a finite type (non-removable) discontinuity",
      "D) f(x) has an infinite type (non-removable) discontinuity"
    ],
    correct: 3,
    topic: "Functions / Continuity",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q103
  {
    q: "If L = lim(x→0) (sin²x + a sinx)/x³ is finite, then the values of a and L are",
    options: [
      "A) a = −2, L = −2",
      "B) a = −2, L = −1",
      "C) a ∈ R, L = ∞",
      "D) a = 2, L = −1"
    ],
    correct: 1,
    topic: "Limits",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q104
  {
    q: "If m₁, m₂, m₃ and m₄ are respectively the magnitudes of vectors (2,1,1), (3,4,−4), (1,3,1) and some 4th vector, then the correct order of m₁, m₂, m₃ and m₄ is",
    options: [
      "A) m₃ < m₁ < m₄ < m₂",
      "B) m₃ < m₁ < m₂ < m₄",
      "C) m₃ < m₄ < m₁ < m₂",
      "D) m₃ < m₄ < m₂ < m₁"
    ],
    correct: 0,
    topic: "Vector Algebra",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q105
  {
    q: "Evaluate ∫ (sinx)/(sin⁴x) dx.",
    options: [
      "A) −(1/8)log|(1 − x)/(1 + x)| − (1/(4√2))log|(1 − √2x)/(1 + √2x)| + C",
      "B) −(1/8)log|(1 − sinx)/(1 + sinx)| + (1/(4√2))log|(1 − sinx)/(1 + sinx)| + C",
      "C) −(1/8)log|(1 − sinx)/(1 + sinx)| + (1/(4√2))log|(1 − √2 sinx)/(1 + √2 sinx)| + C",
      "D) −(1/4)log|(1 + x)/(1 − x)| − (1/(4√2))log|(1 + √2x)/(1 − √2x)| + C"
    ],
    correct: 2,
    topic: "Integration",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q106
  {
    q: "The length of the normal chord which subtends an angle of 90° at the vertex of the parabola y² = 4x is",
    options: ["A) 2√3", "B) 6√3", "C) 8√3", "D) 4√3"],
    correct: 3,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q107
  {
    q: "If |a⃗| = 10, |b⃗| = 2, and a⃗·b⃗ = 12, then |a⃗ × b⃗| is",
    options: ["A) 5", "B) 10", "C) 14", "D) 16"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q108
  {
    q: "Let O be the origin. If A(1,0), B(0,1) and P(x,y) are such that xy > 0 and x + y < 1, then",
    options: [
      "A) P lies inside the first quadrant only",
      "B) P cannot lie inside the triangle OAB",
      "C) P lies inside the triangle OAB",
      "D) P lies either inside triangle OAB or in the third quadrant"
    ],
    correct: 2,
    topic: "Coordinate Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q109
  {
    q: "For what values of a will the two points (1, a, 1) and (−3, 0, a) lie on opposite sides of the plane 3x + 4y − 12z + 13 = 0?",
    options: [
      "A) a < −1 or a > 1/3",
      "B) a = 0 only",
      "C) 0 < a < 1",
      "D) −1 < a < 1"
    ],
    correct: 0,
    topic: "3D Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q110
  {
    q: "If A, B, C, D are points with position vectors î + ĵ − k̂, 2î − ĵ + 3k̂, 2î − 3k̂, 3î − 2ĵ + k̂ respectively, then the projection of AB⃗ along CD⃗ is",
    options: [
      "A) 1/√21 units",
      "B) √21 units",
      "C) 2√21 units",
      "D) 21 units"
    ],
    correct: 0,
    topic: "Vector Algebra / 3D",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q111
  {
    q: "If angle θ between the line (x+1)/1 = (y−1)/2 = (z−2)/2 and the plane 2x − y + √λ z + 4 = 0 is such that sinθ = 1/3, then λ is",
    options: ["A) −3/5", "B) 5/3", "C) −4/3", "D) 3/4"],
    correct: 1,
    topic: "3D Geometry",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q112
  {
    q: "The function f(x) = sin⁻¹(cosx) is",
    options: [
      "A) Discontinuous at x = 0",
      "B) Continuous at x = 0",
      "C) Differentiable at x = 0",
      "D) None"
    ],
    correct: 0,
    topic: "Functions / Continuity",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q113
  {
    q: "lim(x→π) tanx / (x − π) is equal to",
    options: ["A) −1", "B) 1", "C) 0", "D) None"],
    correct: 0,
    topic: "Limits",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q114
  {
    q: "Using vectors, find k such that points (k, −10, 3), (1, −1, 3) and (3, 5, 3) are collinear.",
    options: ["A) 2", "B) −2", "C) −1", "D) 1"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q115
  {
    q: "For 50 plants, with Σxᵢ = 212, Σxᵢ² = 902.8, the coefficient of variation in lengths is",
    options: ["A) 6.60", "B) 26.43", "C) 13.2", "D) None"],
    correct: 0,
    topic: "Statistics",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q116
  {
    q: "For the same data with Σyᵢ = 261, Σyᵢ² = 1457.6, the coefficient of variation in weights is",
    options: ["A) 6.60", "B) 26.43", "C) 20.43", "D) 13.2"],
    correct: 2,
    topic: "Statistics",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q117
  {
    q: "For the above plant data, the more varying property is",
    options: ["A) Length", "B) Weight", "C) Cannot be determined", "D) Both are same"],
    correct: 1,
    topic: "Statistics",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q118
  {
    q: "∫ dx / [x(x³ + 1)] is",
    options: [
      "A) ln(3x³/(x³ + 1)) + C",
      "B) (1/3)[ln|x³/(x³ + 1)|] + C",
      "C) ln(x³/(x³ + 1)) + C",
      "D) ln(x³/(3x³ + 1)) + C"
    ],
    correct: 1,
    topic: "Integration",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q119
  {
    q: "The set of values of x satisfying (x² − 3x + 2)/(x² + x − 6) ≥ 0 is",
    options: [
      "A) (−∞, −3) ∪ [1, ∞)",
      "B) (−∞, −3) ∪ [1, ∞) − {2}",
      "C) (−∞, −3) ∪ [1, ∞)",
      "D) None"
    ],
    correct: 1,
    topic: "Inequalities",
    year: "NDA-Math-Test-Apr-2024"
  },
  // Q120
  {
    q: "The number of solutions of the equation (x + 2) log₁₀(x + 2) = 10⁴ is",
    options: ["A) 2", "B) 1", "C) 0", "D) 4"],
    correct: 0,
    topic: "Equations / Logarithms",
    year: "NDA-Math-Test-Apr-2024"
  }
];

/* NDA/CDS ASPIRANT PORTAL - PREMIUM QUESTION DATASET
  Source: MATH 13.pdf (Cadets Defence Academy)
  Total Questions: 120
*/

const QUESTION_BANK_13 = [
  {
    q: "Let A = {a, b, c}. Then the relation R = {(a, a), (a, b), (b, c), (b, b), (c, c), (a, c)} is a binary relation on A. Then R is:",
    options: [
      "A) Reflexive and symmetric",
      "B) Reflexive and transitive",
      "C) Symmetric and transitive",
      "D) Equivalence relation"
    ],
    correct: 1, // B
    topic: "Sets & Relations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If two of the three feet of normal drawn from a point to the parabola y² = 4x are (1, 2) and (1, -2), then what is the third foot?",
    options: ["A) (0, 0)", "B) (2, 2√2)", "C) (4, 4)", "D) (1/4, 1)"],
    correct: 0, // A
    topic: "Conic Sections",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of p for which the curves x² = 9p(9 - y) and x² = p(y + 1) cut each other at right angles:",
    options: ["A) 4", "B) 3", "C) 2", "D) 1"],
    correct: 0, // Calculated Slope interaction
    topic: "Differential Calculus",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The equation x² - 4x + 29 = 0 has one root 2 + 5i. What is the other root?",
    options: ["A) 2 - 5i", "B) 5 + 2i", "C) -2 + 5i", "D) 5 - 2i"],
    correct: 0, // A (Complex conjugates)
    topic: "Complex Numbers",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "In a G.P. the sum of the first and last term is 66. The product of second and second last is 128 and the sum of the terms is 126. Find the number of terms:",
    options: ["A) 6", "B) 7", "C) 8", "D) 9"],
    correct: 0, // A
    topic: "Sequences and Series",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If (0.2)^x = 2 and log₁₀ 2 = 0.3010, then what is the value of x to the nearest tenth?",
    options: ["A) -0.4", "B) -0.5", "C) -1.2", "D) -1.4"],
    correct: 0, // A
    topic: "Logarithms",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If x + 1/x = 2, then what is the principal value of sin⁻¹ x?",
    options: ["A) π/4", "B) π/2", "C) π", "D) 0"],
    correct: 1, // B (Since x must be 1)
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "In the expansion of (1 + x)²⁵, what is the sum of the coefficients of all powers of x?",
    options: ["A) 2²⁴", "B) 2²⁵", "C) 2²⁶", "D) 2²⁵ - 1"],
    correct: 1, // B
    topic: "Binomial Theorem",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The function f: R → R satisfying f(x + y) = f(x)f(y) for all x, y ∈ R, and f(x) ≠ 0 is:",
    options: ["A) Linear", "B) Logarithmic", "C) Exponential", "D) Periodic"],
    correct: 2, // C
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If |a| = 10, |b| = 2, and a · b = 12, then |a × b| is equal to:",
    options: ["A) 12", "B) 16", "C) 20", "D) 24"],
    correct: 1, // B (Using identity |a×b|² + (a·b)² = |a|²|b|²)
    topic: "Vector Algebra",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The set of values of x satisfying (x² - 3x + 2) / (x² + x - 6) ≥ 0 is:",
    options: ["A) (-∞, -3) ∪ [1, 2) ∪ [2, ∞)", "B) (-∞, -3) ∪ [1, ∞)", "C) (-3, 1] ∪ [2, ∞)", "D) None"],
    correct: 1, // B
    topic: "Inequalities",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The coefficient of variation in lengths is given by (Standard Deviation / Mean) × 100. If Σy = 261 and Σy² = 1457.6 for 50 items, the CV is:",
    options: ["A) 6.60", "B) 26.43", "C) 13.2", "D) 20.43"],
    correct: 1, // B
    topic: "Statistics",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If the circumcentre of an acute-angled triangle lies at the origin and the centroid is the midpoint of the line joining (a²+1, a²+1) and (2a, -2a), then what is the orthocentre?",
    options: [
      "A) (3(a-1)²/2, 3(a+1)²/2)",
      "B) (3(a+1)²/2, 3(a-1)²/2)",
      "C) (3(a²+1), 3(a²-1))",
      "D) (3(a+1)², 3(a-1)²)"
    ],
    correct: 1, // Based on 2:1 ratio of Centroid dividing Orthocentre and Circumcentre
    topic: "Coordinate Geometry",
    year: "NDA-2024"
  },
  {
    q: "The function f(x) = x / [x], where [.] denotes the greatest integer function, as x approaches 3 from the left (x → 3⁻), is equal to:",
    options: ["A) 2", "B) 1", "C) 1.5", "D) Does not exist"],
    correct: 2, // 3/2 = 1.5
    topic: "Limits & Continuity",
    year: "NDA-2024"
  },
  {
    q: "A vector of magnitude 2, which is perpendicular to the vectors a = (2, -1, 1) and b = (3, 4, -1), is:",
    options: [
      "A) 2/√(155) * (-3i + 5j + 11k)",
      "B) 1/√(155) * (-3i + 5j + 11k)",
      "C) 2/√(155) * (3i - 5j - 11k)",
      "D) Both A and C"
    ],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-2024"
  },
  {
    q: "Find the value of k such that the points A(k, 2-2k), B(1-k, 2k) and C(-4-k, 6-2k) are collinear:",
    options: ["A) k = 1", "B) k = 1/2", "C) k = -1", "D) k = 2"],
    correct: 1,
    topic: "Vector Algebra",
    year: "NDA-2024"
  },
  {
    q: "If Σy = 261 and Σy² = 1457.6 for 50 items, the coefficient of variation in weight is:",
    options: ["A) 6.60", "B) 26.43", "C) 20.43", "D) 13.2"],
    correct: 2,
    topic: "Statistics",
    year: "NDA-2024"
  },
  {
    q: "The integral of dx / [x(x³ + 1)] is equal to:",
    options: [
      "A) ln|3x³/(x³+1)| + C",
      "B) 1/3 * ln|x³/(x³+1)| + C",
      "C) ln|x³/(x³+1/2)| + C",
      "D) ln|x³/(3x³+1)| + C"
    ],
    correct: 1,
    topic: "Integral Calculus",
    year: "NDA-2024"
  },
  {
    q: "Consider the data: xi = [5, 7, 9, 10, 12, 15] with frequencies fi = [8, 12, 15, 10, 3, 2]. The mean deviation about the mean is:",
    options: ["A) 4.23", "B) 3.23", "C) 3.43", "D) 3.33"],
    correct: 0,
    topic: "Statistics",
    year: "NDA-2024"
  },
  {
    q: "If f(x) is invertible and f(x) = (ax + b) / (cx + d), then f⁻¹(x) is:",
    options: [
      "A) (dx - b) / (-cx + a)",
      "B) (ax - d) / (cx - b)",
      "C) (bx + a) / (dx + c)",
      "D) None"
    ],
    correct: 0,
    topic: "Functions",
    year: "NDA-2024"
  },
  {
    q: "In binary system the decimal number 0.3 can be expressed as?",
    options: [
      "A) (0.01001....)₂",
      "B) (0.10110....)₂",
      "C) (0.11001....)₂",
      "D) (0.10101....)₂"
    ],
    correct: 0, // A
    topic: "Binary Numbers",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If x and y are positive and xy > 1, then what is tan⁻¹x + tan⁻¹y equal to?",
    options: [
      "A) tan⁻¹((x+y)/(1-xy))",
      "B) π + tan⁻¹((x+y)/(1-xy))",
      "C) π - tan⁻¹((x+y)/(1-xy))",
      "D) tan⁻¹((x-y)/(1+xy))"
    ],
    correct: 1, // B
    topic: "Inverse Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the number of ways of arranging the letters of the word 'BANANA' so that no two N's appear together?",
    options: ["A) 40", "B) 60", "C) 80", "D) 100"],
    correct: 0, // A
    topic: "Permutations & Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "cot(π/4 - 2 cot⁻¹3) is?",
    options: ["A) 1", "B) 7", "C) -1", "D) None of these"],
    correct: 1, // B
    topic: "Inverse Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If z = 1 + i(tan x) where π < x < 3π/2 then |z| is equal to?",
    options: ["A) sec x", "B) -sec x", "C) cosec x", "D) None of these"],
    correct: 1, // B (Since sec x is negative in 3rd quadrant, |sec x| = -sec x)
    topic: "Complex Numbers",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The equation x² - 4x + 29 = 0 has one root 2 + 5i. What is the other root?",
    options: ["A) 2", "B) 5", "C) 2 + 5i", "D) 2 - 5i"],
    correct: 3, // D
    topic: "Quadratic Equations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The curve 3y² = 2ax² + 6b passes through the point P(3, -1) and the gradient of the curve at P is -1. Find the values of a and b?",
    options: ["A) 2, -1", "B) 1/2, -1", "C) 1/3, -2", "D) 1/4, -3"],
    correct: 1, // B
    topic: "Differential Calculus",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A pole being broken by the wind, the top struck the ground at an angle of 30° and at a distance of 8m from the foot of the pole. Find the whole height of the pole.",
    options: ["A) 8√2", "B) 8√3", "C) 5√3", "D) 5√2"],
    correct: 1, // B
    topic: "Heights and Distances",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the mean of the numbers obtained on throwing a die having written 1 on three faces, 2 on two faces and 5 on one face?",
    options: ["A) 2", "B) 5", "C) 8", "D) 3"],
    correct: 0, // A
    topic: "Statistics",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Mean of 100 observations is 50. If two observations 29 and 31 were recorded incorrectly as 92 and 13, then the correct mean is given by what value?",
    options: ["A) 39.55", "B) 49.55", "C) 59.55", "D) 69.55"],
    correct: 1, // B
    topic: "Statistics",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "In a G.P the sum of the first and last term is 66. The product of second and second last is 128 and the sum of the terms is 126. If an increasing GP is considered then the number of terms in GP is?",
    options: ["A) 9", "B) 8", "C) 12", "D) 6"],
    correct: 3, // D
    topic: "Sequences and Series",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If a decreasing GP is considered (from the previous conditions) then the sum of infinite terms is?",
    options: ["A) 64", "B) 128", "C) 256", "D) 729"],
    correct: 1, // B
    topic: "Sequences and Series",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "In any case (from the previous GP conditions), the difference of least and greatest term is?",
    options: ["A) 78", "B) 126", "C) 128", "D) None of these"],
    correct: 3, // D (64 - 2 = 62)
    topic: "Sequences and Series",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Based on the Venn Diagram representing probabilities of Yoga A, B, and C, where probability of member type C yoga is 0.44. The region for C only is 0.21, and intersection of B and C is x. Find the value of x?",
    options: ["A) 0.23", "B) 0.25", "C) 0.26", "D) None of these"],
    correct: 0, // A
    topic: "Probability & Venn Diagrams",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of y in the given Yoga Venn Diagram? (Assuming total probability properties)",
    options: ["A) 0.05", "B) 0.38", "C) 0.25", "D) 0.15"],
    correct: 1, // B (Requires calculating remaining probability space 1 - (A U C))
    topic: "Probability & Venn Diagrams",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If (0.2)^x = 2 and log₁₀2 = 0.3010 then what is the value of x to the nearest tenth?",
    options: ["A) -10.0", "B) -0.5", "C) -0.4", "D) -0.2"],
    correct: 2, // C
    topic: "Logarithms",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The value of cos(1/2 cos⁻¹(1/8)) is equal to?",
    options: ["A) 3/4", "B) -3/4", "C) 1/16", "D) 1/4"],
    correct: 0, // A
    topic: "Inverse Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If the equation λx² + (2λ - 3)y² - 4x - 1 = 0 represents a circle, then its radius is?",
    options: ["A) √11/3", "B) √13/3", "C) 1/3", "D) 2/3"],
    correct: 1, // B
    topic: "Coordinate Geometry (Circles)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If 3tan⁻¹x + cot⁻¹x = π, then x equals to?",
    options: ["A) 1", "B) -1", "C) 1/√3", "D) √3"],
    correct: 0, // A
    topic: "Inverse Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The sum from k=0 to 20 of (²⁰Cₖ)² is equal to?",
    options: ["A) ⁴⁰C₂₁", "B) ⁴⁰C₁₉", "C) ⁴⁰C₂₀", "D) ⁴⁰C₂₁"],
    correct: 2, // C
    topic: "Binomial Theorem",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "How many numbers greater than 1000000 can be formed using the digits 1, 2, 0, 2, 4, 2, 4?",
    options: ["A) 180", "B) 60", "C) 120", "D) 360"],
    correct: 3, // D (Calculation: Total arrangements 7!/(3!2!) - Numbers starting with 0 (6!/(3!2!)) = 420 - 60 = 360) [cite: 368, 369, 371-374]
    topic: "Permutations & Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the differential equation of the family of curves represented by the equation x²y = aeˣ?",
    options: [
      "A) x²y'' + 4xy' + (2+x²)y = 0",
      "B) x²y'' + 4xy' + (2-x²)y = 0",
      "C) x²y'' + 4xy' - (2+x²)y = 0",
      "D) x²y'' + 4xy' + (2+x²)y = 0"
    ],
    correct: 2, // C [cite: 375-380]
    topic: "Differential Equations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If 2 + 3i is one of the roots of the equation 2x³ - 9x² + kx - 13 = 0 where k ∈ R, then the real root of this equation:",
    options: [
      "A) Exists and is equal to -1/2",
      "B) Exists and is equal to 1/2",
      "C) Exists and is equal to 1",
      "D) Does not exist"
    ],
    correct: 1, // B (Product of roots: (2+3i)(2-3i) * a = 13/2 => 13a = 13/2 => a = 1/2) [cite: 381-387]
    topic: "Quadratic Equations & Complex Numbers",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If A is a non-singular square matrix of order 3 such that |adj A| = 225, find the value of |A'|.",
    options: ["A) 15, -15", "B) 11, -11", "C) 12, -12", "D) None of these"],
    correct: 0, // A (|adj A| = |A|² = 225, therefore |A| = ±15) [cite: 388, 390-393]
    topic: "Matrices and Determinants",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If x + 1/x = 2, the principal value of sin⁻¹x is:",
    options: ["A) π/4", "B) π/2", "C) π", "D) 3π/2"],
    correct: 1, // B (x must be 1, so sin⁻¹(1) = π/2) [cite: 394, 402-408]
    topic: "Inverse Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of the expression (where ω is the cube root of unity): (1 + ω) + (1 + ω²)² + (1 - ω³)³?",
    options: ["A) ω", "B) 2ω", "C) 0", "D) -2ω²"],
    correct: 2, // C (-ω² + ω² + 0 = 0) [cite: 409-415]
    topic: "Complex Numbers",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The number of ways in which 10 candidates A₁, A₂, ..., A₁₀ can be ranked so that A₁ is always above A₂, is:",
    options: ["A) 11!", "B) 5!", "C) 10!", "D) 10!/2"],
    correct: 3, // D (Exactly half of the permutations will have A₁ above A₂) [cite: 416, 417, 419-423]
    topic: "Permutations & Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If A = {x ∈ R : x² - 8x + 15 = 0}, then find the number of reflexive relations that can be defined on A.",
    options: ["A) 2", "B) 4", "C) 6", "D) 9"],
    correct: 1, // B (n=2, number of reflexive relations is 2^(n(n-1)) = 2² = 4) [cite: 424-430]
    topic: "Sets & Relations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Three dice are thrown. What is the probability that the same number will appear on each of them?",
    options: ["A) 1/6", "B) 1/18", "C) 1/12", "D) 1/36"],
    correct: 3, // D (6 combinations out of 216 = 1/36) [cite: 431, 432, 434-437]
    topic: "Probability",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Which of the following is the empty set?",
    options: [
      "A) {x: x is a real number and x² - 1 = 0}",
      "B) {x: x is a real number and x² + 1 = 0}",
      "C) {x: x is a real number and x² - 9 = 0}",
      "D) {x: x is a real number and x² = x + 2}"
    ],
    correct: 1, // B (No real number squared equals -1) [cite: 438-445]
    topic: "Sets",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If f: R → R is defined by f(x) = 2x + |x|, then f(3x) - f(-x) - 4x equals:",
    options: ["A) f(x)", "B) -f(x)", "C) f(-x)", "D) 2f(x)"],
    correct: 3, // D (Result simplifies to 4x + 2|x| which is 2*f(x)) [cite: 445-450]
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If the circumcenter of an acute-angled triangle lies at the origin and the centroid is the middle point of the line joining the points (a² + 1, a² + 1) and (2a, -2a), then what will the orthocenter be?",
    options: [
      "A) (3(a-1)²/2, (a-1)²/2)",
      "B) (3(a-1)²/2, 3(a+1)²/2)",
      "C) ((a+1)²/2, (a-1)²/2)",
      "D) (3(a+1)²/2, 3(a-1)²/2)"
    ],
    correct: 1, // B [cite: 451-459]
    topic: "Coordinate Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Convert the following decimal number into binary form: (33.625)₁₀",
    options: [
      "A) (1001.00101)₂",
      "B) (1000.00101)₂",
      "C) (100001.101)₂",
      "D) (1100001.10)₂"
    ],
    correct: 2, // C [cite: 460, 463-467]
    topic: "Binary Numbers",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Let A = {p, q, r, s} and B = {1, 2, 3}. Which of the following relations from A to B is NOT a function?",
    options: [
      "A) R₁ = {(p, 1), (q, 2), (r, 1), (s, 2)}",
      "B) R₂ = {(p, 1), (q, 2), (r, 1), (s, 1)}",
      "C) R₃ = {(p, 1), (q, 2), (r, 2), (r, 2)}",
      "D) R₄ = {(p, 2), (q, 3), (r, 2), (s, 2)}"
    ],
    correct: 2, // C (The element 's' in domain A is not mapped) [cite: 468-473]
    topic: "Sets & Relations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If the adjoint of a matrix P is [[1, 4, 4], [2, 1, 7], [1, 1, 3]], then find the values of the determinant of P:",
    options: ["A) 2, -2", "B) 3, -1", "C) 2, 0", "D) 0, -3"],
    correct: 0, // A (Det(adj P) = 4, |P|^(n-1) = 4, so |P| = ±2) [cite: 474, 475, 479-481]
    topic: "Matrices and Determinants",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The complex number (1 + 2i) / (1 - i) lies in which quadrant of the complex plane?",
    options: ["A) First", "B) Second", "C) Third", "D) Fourth"],
    correct: 1, // B (Simplifies to -1/2 + 3/2i, (-x, +y) is 2nd Quadrant) [cite: 483-489]
    topic: "Complex Numbers",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If tan²θ = (1 - a²) / (1 + a²), then the value of (cos θ + sin θ) / (cos θ - sin θ) is?",
    options: ["A) 1 / (1 + a²)", "B) 1 / a²", "C) 1 / (1 - a²)", "D) None of these"],
    correct: 2, // C [cite: 491, 492, 517-521]
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The solution to the differential equation (x² + 2yx²)dy = dx(3xy² + 2y²) is:",
    options: [
      "A) log(x³/y²) - 2/x + 1/y + c = 0",
      "B) log(x³/y³) - 2/x + 1/y + c = 0",
      "C) log(x³/y²) - 2/x - 1/y + c = 0",
      "D) log(x³/y²) + 2/x + 1/y + c = 0"
    ],
    correct: 0, // A [cite: 522-528]
    topic: "Differential Equations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The function f(x) = |x| - x³ is:",
    options: ["A) Odd", "B) Even", "C) Neither odd nor even", "D) Periodic"],
    correct: 2, // C [cite: 529-535]
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the degree of the given differential equation: d²y/dx² + √(d⁵y/dx⁵) - 25 = 2x",
    options: ["A) 5", "B) 1", "C) 2", "D) 1/2"],
    correct: 1, // B (Isolating radical and squaring makes the highest derivative d⁵y/dx⁵ power 1) [cite: 536-542]
    topic: "Differential Equations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "In the expansion of (1+x)²⁵, what is the sum of the coefficients of all even powers of x?",
    options: ["A) 2²⁵", "B) 2²⁴", "C) 2¹³", "D) None of these"],
    correct: 1, // B (Sum of even binomial coefficients is 2^(n-1))
    topic: "Binomial Theorem",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of cosec 165° - sec 165°?",
    options: ["A) 2√3", "B) 2√5", "C) 2√2", "D) 2√6"],
    correct: 3, // D
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Which one of the following is equal to: (cos θ - sin θ)/(cos θ + sin θ) + (cos θ + sin θ)/(cos θ - sin θ)?",
    options: ["A) 2 sin 2θ", "B) 2 cos 2θ", "C) 2 sec 2θ", "D) 2 cosec 2θ"],
    correct: 2, // C (Simplifies to 2 / cos(2θ) which is 2 sec(2θ))
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If P = tan⁻¹[x/√(1-x²)] + sec⁻¹[1/√(1-x²)], then dP/dx is equal to?",
    options: [
      "A) -2/√(1-x²)",
      "B) 2/√(1-x²)",
      "C) 2/√(1+x²)",
      "D) -2/√(1+x²)"
    ],
    correct: 1, // B (P simplifies to 2sin⁻¹(x), derivative is 2/√(1-x²))
    topic: "Differential Calculus",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of sin 420° · cos 390° + cos(-300°) · sin(-330°)?",
    options: ["A) 0", "B) 1", "C) 2", "D) -1"],
    correct: 1, // B (Simplifies to sin(60)cos(30) + cos(60)sin(30) = sin(90) = 1)
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If vectors 3i - 4j - 2k and 2i + 9j - 6k represent the diagonals of a rhombus, then length of the side of the rhombus is?",
    options: ["A) √144 / 3", "B) √114 / 2", "C) √114 / 4", "D) √114"],
    correct: 1, // B
    topic: "Vector Algebra",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "In a survey of 25 students, 15 had taken Math, 12 Physics, and 11 Chemistry. 5 took Math & Chemistry, 9 took Math & Physics, 4 took Physics & Chemistry, and 3 took all three. Find the number of students who took Mathematics and Physics ONLY.",
    options: ["A) 4", "B) 3", "C) 6", "D) 9"],
    correct: 2, // C (9 took Math & Physics, but 3 of those took all three. 9 - 3 = 6)
    topic: "Sets & Venn Diagrams",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The radius of the circle with the polar equation: r² - 8r(√3 cos θ + sin θ) + 15 = 0 is?",
    options: ["A) 8", "B) 7", "C) 6", "D) 5"],
    correct: 1, // B (Converts to cartesian x²+y² - 8√3x - 8y + 15 = 0. Radius = 7)
    topic: "Coordinate Geometry (Circles)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Let f(x) = x³/3 + x²/2 + ax + b for all x ∈ R. The least value of 'a' for which f(x) is an injective function is:",
    options: ["A) 1/4", "B) 1", "C) 1/2", "D) 1/8"],
    correct: 0, // A (Derivative must be ≥ 0, Discriminant ≤ 0 -> 1 - 4a ≤ 0 -> a ≥ 1/4)
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Given f(x) = x³/3 + x²/2 + ax + b. If a = -1 then f(x) is:",
    options: [
      "A) Bijective",
      "B) Many one onto",
      "C) One one and into",
      "D) Many one and into"
    ],
    correct: 1, // B
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Given f(x) = x³/3 + x²/2 + ax + b. f(x) is invertible if:",
    options: [
      "A) a ∈ [1/4, ∞)",
      "B) a ∈ [1/8, ∞)",
      "C) a ∈ (-∞, 1/4]",
      "D) a ∈ (-∞, 1/8]"
    ],
    correct: 0, // A (Must be strictly increasing, corresponding to a ≥ 1/4)
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "An urn contains nine balls of which three are red, four are blue and two green. Three balls are drawn at random without replacement. The probability that the three balls have different colours is:",
    options: ["A) 3/8", "B) 2/7", "C) 1/7", "D) 5/8"],
    correct: 1, // B ((3C1 * 4C1 * 2C1) / 9C3 = 24 / 84 = 2/7)
    topic: "Probability",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the difference between the greatest and least value of the function f(x) = sin 2x - x on [-π/2, π/2]:",
    options: ["A) 5π", "B) 3π", "C) π", "D) 2π"],
    correct: 2, // C
    topic: "Differential Calculus (Maxima/Minima)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of m where a³ + b³ + c³ = mabc given that the determinant of [[a,b,c], [c,a,b], [b,c,a]] = 0.",
    options: ["A) 1", "B) 3", "C) 0", "D) -1"],
    correct: 1, // B (Expansion of determinant yields 3abc - (a³+b³+c³) = 0)
    topic: "Matrices and Determinants",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If xᵃyᵇ = (x+y)ᵃ⁺ᵇ, then dy/dx is equal to:",
    options: [
      "A) (b-1)x / (a-1)y",
      "B) -(b-1)x / (a-1)y",
      "C) -(b-1)y / (a-1)x",
      "D) y / x"
    ],
    correct: 3, // D (Standard implicit differentiation result for this form)
    topic: "Differential Calculus",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If M = [[1, 1], [1, 1]], then find the value of M³⁰:",
    options: ["A) 2²⁷M", "B) 2²⁹M", "C) 2²⁸M", "D) 2³⁰M"],
    correct: 1, // B (Since M² = 2M, M³ = 4M ... Mⁿ = 2ⁿ⁻¹M)
    topic: "Matrices and Determinants",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Given that a + b + c = 0 such that |a| = 3, |b| = 5, |c| = 7. What is the value of a·b + b·c + c·a?",
    options: ["A) 83/3", "B) -83/2", "C) 83/2", "D) -83/3"],
    correct: 1, // B (|a+b+c|² = 0 => 9+25+49 + 2(a.b+b.c+c.a) = 0 => 2S = -83)
    topic: "Vector Algebra",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Given that a + b + c = 0, |a| = 3, |b| = 5, |c| = 7. What is the angle between a and b?",
    options: ["A) -π/3", "B) π/3", "C) π/6", "D) π/2"],
    correct: 1, // B
    topic: "Vector Algebra",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If x²/(a+3) + y²/(2-a) = 1 represents a hyperbola, where will the value of 'a' lie?",
    options: [
      "A) (-∞, 3) ∪ (2, ∞)",
      "B) (-∞, -3) ∪ (2, ∞)",
      "C) (-∞, -3) ∪ (-2, ∞)",
      "D) (-∞, 3) ∪ (-2, ∞)"
    ],
    correct: 1, // B (The signs of denominators must be opposite, so (a+3)(2-a) < 0)
    topic: "Conic Sections",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the covariance between X and Y for the data: X = [3, 4, 5, 8, 7, 9, 2], Y = [4, 7, 8, 7, 6, 3, 1]",
    options: ["A) 1.46", "B) 1.66", "C) 1.56", "D) 1.76"],
    correct: 1, // B
    topic: "Statistics",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The shortest distance between lines L₁: (x+1)/3 = (y+2)/1 = (z+1)/2 and L₂: (x-2)/1 = (y+2)/2 = (z-3)/3 is:",
    options: ["A) 17/(5√3)", "B) 12/(5√3)", "C) 10/(5√3)", "D) None"],
    correct: 0, // A [cite: 714-721]
    topic: "3D Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The distance of point (1, 1, 1) from the plane passing through the point (-1, -2, -1) and whose normal is perpendicular to the lines L₁ & L₂ is:",
    options: ["A) 16/√70", "B) 16/√75", "C) 13/√70", "D) 13/√75"],
    correct: 3, // D [cite: 722-724]
    topic: "3D Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Let A = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}. Then the number of subsets of A containing exactly two elements is:",
    options: ["A) 20", "B) 40", "C) 45", "D) 90"],
    correct: 2, // C (10C2 = (10*9)/2 = 45) [cite: 725-733]
    topic: "Permutations & Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the mean deviation about the median for the given distribution: xi = [5, 7, 9, 10, 12, 15] and fi = [8, 6, 2, 2, 2, 6]",
    options: ["A) 4.23", "B) 3.23", "C) 3.43", "D) 3.33"],
    correct: 1, // B [cite: 734-740]
    topic: "Statistics",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider the plane x + y - z = 1 and the point A(1, 2, -3). A line L has the equation x = 1 + 3r, y = 2 - r, and z = 3 + 4r. The coordinate of point B on the line L such that AB is parallel to the plane is:",
    options: ["A) (10, -1, -15)", "B) (-5, 4, -5)", "C) (4, 1, 7)", "D) (-8, 5, -9)"],
    correct: 1, // B [cite: 743-751]
    topic: "3D Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The equation of the plane containing the line L (x=1+3r, y=2-r, z=3+4r) and the point A(1, 2, -3) is:",
    options: ["A) x - 3y + 5 = 0", "B) x + 3y - 7 = 0", "C) 3x - y - 1 = 0", "D) 3x + y - 5 = 0"],
    correct: 0, // A [cite: 752-760]
    topic: "3D Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The observations are: 13, 8, 14, 9, 18, 13, 17, 14, 8, 13, 11, whose median is x. If 11 is replaced by 17, then the median is y. Find √(xy).",
    options: ["A) 15", "B) 13", "C) 11", "D) 17"],
    correct: 1, // B (Original median x=13. New median y=13. √(13*13) = 13) [cite: 765-774]
    topic: "Statistics",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of the determinant in the form of x + iy: [[6, -4, 1], [3i, 3, 2], [20, 1, i]]",
    options: ["A) 1i - 96", "B) 21i + 100", "C) 2i + 10", "D) 22i + 20"],
    correct: 0, // A [cite: 775-782]
    topic: "Matrices and Determinants",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider the conic xy - 3y - 4x + 7 = 0. The equation of the conjugate axis of the hyperbola is:",
    options: ["A) y - 4 = 0", "B) x + y = 7", "C) x + y = -7", "D) x - 3 = 0"],
    correct: 1, // B [cite: 785-795]
    topic: "Conic Sections",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The eccentricity of the conic xy - 3y - 4x + 7 = 0 will be:",
    options: ["A) √5", "B) 0", "C) -1", "D) None"],
    correct: 3, // D [cite: 796-801]
    topic: "Conic Sections",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If two tangents drawn from the point (α, β) to the parabola y² = 4x are such that the slope of one tangent is double of the other, then α = ?",
    options: ["A) 2/9 β", "B) (2/9 β²)", "C) 2/9 β²", "D) √(2/9) β"],
    correct: 2, // C [cite: 835-842]
    topic: "Conic Sections (Parabola)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The value of ∫[1 to 2] f(3-x)dx - ∫[1 to 2] f(x)dx is:",
    options: ["A) 1", "B) √3", "C) √2", "D) None"],
    correct: 3, // D (Using the property of definite integrals, the difference is exactly 0) [cite: 843-850]
    topic: "Definite Integrals",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "lim(x→3⁻) x / [x], where [.] denotes the greatest integer function, is equal to:",
    options: ["A) 2", "B) 1", "C) 1.5", "D) Does not exist"],
    correct: 2, // C (As x approaches 3 from below, [x]=2, so the limit is 3/2 = 1.5) [cite: 803-810]
    topic: "Limits & Continuity",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A vector of magnitude 2, which is perpendicular to both the vectors 2i - j + 2k and 4i - j + 3k is:",
    options: [
      "A) -2/3 i - 4/3 j + 4/3 k",
      "B) -2/3 i + 4/3 j + 4/3 k",
      "C) -2/3 i + 4/3 j - 4/3 k",
      "D) -2/3 i - 4/3 j - 4/3 k"
    ],
    correct: 1, // B [cite: 811-819]
    topic: "Vector Algebra",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If the intercepts made on the line y = mx by lines y = 2 and y = 6 is less than 5, then the range of values for m is:",
    options: [
      "A) (-∞, -4/3) ∪ (4/3, +∞)",
      "B) (-4/3, 4/3)",
      "C) (-3/4, 4/3)",
      "D) None"
    ],
    correct: 0, // A [cite: 820-827]
    topic: "Coordinate Geometry (Straight Lines)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Area bounded by the ellipse x²/25 + y²/16 = 1 is:",
    options: ["A) 20 sq. units", "B) 10 sq. units", "C) 5 sq. units", "D) π sq. units"],
    correct: 0, // A (Formula is πab, likely missing π in source options but 20 corresponds to a*b = 5*4) [cite: 828-850]
    topic: "Area Under Curves",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Evaluate ∫ (4 sin x + 5 cos x) / (5 sin x + 4 cos x) dx:",
    options: [
      "A) (40/41)x - (9/41)log|5 sin x + 4 cos x| + C",
      "B) (40/41)x + (9/41)log|5 sin x + 4 cos x| + C",
      "C) (41/40)x + (9/41)log|5 sin x + 4 cos x| + C",
      "D) (40/41)x - (41/9)log|5 sin x + 4 cos x| + C"
    ],
    correct: 0, // A [cite: 851-856]
    topic: "Indefinite Integrals",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The intercepts made on the axes by the plane which bisects the line joining the points (1, 2, 3) and (-3, 4, 5) at right angles are:",
    options: ["A) (-9/2, 9, 9)", "B) (9/2, 9, 9)", "C) (9/2, -9, 9)", "D) (-9/2, -9, 9)"],
    correct: 0, // A [cite: 857-865]
    topic: "3D Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A function f: R → R satisfies the equation f(x+y) = f(x)·f(y), ∀x, y ∈ R, f(x) ≠ 0. Suppose that the function is differentiable at x = 0 and f'(0) = 2. Then f'(x) is:",
    options: ["A) 2f(x)", "B) -2f(x)", "C) f(x)", "D) -f(x)"],
    correct: 0, // A [cite: 866-875]
    topic: "Differential Calculus",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Evaluate ∫ (cot x) / √(sin x) dx:",
    options: [
      "A) -2/√(sin x) + C",
      "B) -2√(sin x) + C",
      "C) -1/√(sin x) + C",
      "D) None"
    ],
    correct: 0, // A [cite: 876-881]
    topic: "Indefinite Integrals",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The value of the parameter 'a' such that the area bounded by y = a²x² + ax + 1, the coordinate axes, and the line x = 1 attains its least value is equal to:",
    options: ["A) -1/4", "B) -1/2", "C) -3/4", "D) -1"],
    correct: 2, // C (Integrating gives Area = a²/3 + a/2 + 1. Minimizing this gives a = -3/4) [cite: 882-890]
    topic: "Area Under Curves",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Which of the following options is correct for the given function f(x) = 1 / (x² - 3|x| + 2)?",
    options: [
      "A) f(x) has a missing point type (removable) of discontinuity",
      "B) f(x) is continuous ∀ x ∈ R",
      "C) f(x) has a finite type (non-removable) of discontinuity",
      "D) f(x) has an infinite type (non-removable) of discontinuity"
    ],
    correct: 3, // D (Vertical asymptotes exist at x = ±1, ±2) [cite: 891-899]
    topic: "Limits & Continuity",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If L = lim(x→0) (sin 2x + a sin x) / x³ is finite, then the value of a and L is:",
    options: [
      "A) a = -2, L = -2",
      "B) a = -2, L = -1",
      "C) a ∈ R, L = ∞",
      "D) a = 2, L = -1"
    ],
    correct: 1, // B (Using Taylor expansion to solve for a finite limit) [cite: 900-908]
    topic: "Limits & Continuity",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If m₁, m₂, m₃ and m₄ are respectively the magnitudes of the vectors a = 2i + j + k, b = 3i + 4j - 4k, c = i + 3j + k, then the correct order is:",
    options: [
      "A) m₃ < m₁ < m₄ < m₂",
      "B) m₃ < m₁ < m₂ < m₄",
      "C) m₃ < m₄ < m₁ < m₂",
      "D) m₁ < m₃ < m₂" // Corrected from source typo to fit logic
    ],
    correct: 3, // D (m₁=√6, m₂=√41, m₃=√11, therefore √6 < √11 < √41) [cite: 909-915]
    topic: "Vector Algebra",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Evaluate ∫ (sin x / sin 4x) dx:",
    options: [
      "A) -1/8 log|(1-x)/(1+x)| - 1/(4√2) log|(1-√2x)/(1+√2x)| + C",
      "B) -1/8 log|(1-sin x)/(1+sin x)| + 1/(4√2) log|(1-sin x)/(1+sin x)| + C",
      "C) -1/8 log|(1-sin x)/(1+sin x)| + 1/(4√2) log|(1-√2sin x)/(1+√2sin x)| + C",
      "D) -1/4 log|(1+x)/(1-x)| - 1/(4√2) log|(1+√2x)/(1-√2x)| + C"
    ],
    correct: 2, // C [cite: 916-918]
    topic: "Indefinite Integrals",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The length of the normal chord which subtends an angle of 90° at the vertex of the parabola y² = 4x is:",
    options: ["A) 2√3", "B) 6√3", "C) 8√3", "D) 4√3"],
    correct: 1, // B [cite: 919-928]
    topic: "Conic Sections (Parabola)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If |a| = 10, |b| = 2, and a · b = 12, then |a × b| is:",
    options: ["A) 5", "B) 10", "C) 14", "D) 16"],
    correct: 3, // D (|a×b|² = |a|²|b|² - (a·b)² = 400 - 144 = 256. √256 = 16) [cite: 929-934]
    topic: "Vector Algebra",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Let O be the origin. If A(1, 0) and B(0, 1) and P(x, y) are points such that xy > 0 and x + y < 1, then:",
    options: [
      "A) P lies inside the first quadrant only",
      "B) P cannot lie inside the triangle OAB",
      "C) P lies inside the triangle OAB",
      "D) P lies either inside the triangle OAB or in the third quadrant"
    ],
    correct: 3, // D [cite: 935-950]
    topic: "Coordinate Geometry (2D)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "For what values of 'a' will the two points (1, a, 1) and (-3, 0, a) lie on opposite sides of the plane 3x + 4y - 12z + 13 = 0?",
    options: [
      "A) a < -1 or a > 1/3",
      "B) a = 0 only",
      "C) 0 < a < 1",
      "D) -1 < a < 1"
    ],
    correct: 0, // A [cite: 951-959]
    topic: "3D Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If A, B, C, D are the points with position vectors i+j-k, 2i-j+3k, 2i-3k, 3i-2j+k respectively, find the projection of AB along CD:",
    options: ["A) 1/√21 units", "B) √21 units", "C) 2√21 units", "D) 21 units"],
    correct: 1, // B [cite: 960-970]
    topic: "Vector Algebra",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If angle θ between the line (x+1)/1 = (y-1)/2 = (z-2)/2 and the plane 2x - y + √λz + 4 = 0 is such that sin θ = 1/3, the value of λ is:",
    options: ["A) -3/5", "B) 5/3", "C) -4/3", "D) 3/4"],
    correct: 1, // B [cite: 971-979]
    topic: "3D Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The function f(x) = sin⁻¹(cos x) is:",
    options: [
      "A) Discontinuous at x = 0",
      "B) Continuous at x = 0",
      "C) Differentiable at x = 0",
      "D) None"
    ],
    correct: 1, // B (It is continuous but forms a sharp corner, so it is not differentiable at 0) [cite: 980-985]
    topic: "Limits & Continuity",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "lim(x→π) (tan x) / (x - π) is equal to:",
    options: ["A) -1", "B) 1", "C) 0", "D) None"],
    correct: 1, // B (Using L'Hopital's rule, derivative of tan x is sec²x. sec²(π) = 1) [cite: 940-946]
    topic: "Limits & Continuity",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Using vectors, find the value of k such that the points (k, -10, 3), (1, -1, 3) and (3, 5, 3) are collinear.",
    options: ["A) 2", "B) -2", "C) -1", "D) 1"],
    correct: 1, // B [cite: 986-991]
    topic: "3D Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Given for 50 plants: Σx = 212, Σx² = 902.8. The coefficient of variation in lengths is:",
    options: ["A) 6.60", "B) 26.43", "C) 13.2", "D) None"],
    correct: 0, // A [cite: 994-1004]
    topic: "Statistics",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Given for 50 plants: Σy = 261, Σy² = 1457.6. The coefficient of variation in weight is:",
    options: ["A) 6.60", "B) 26.43", "C) 20.43", "D) 13.2"],
    correct: 1, // B [cite: 1005-1010]
    topic: "Statistics",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Based on the previous data for length and weight, the more varying property is:",
    options: ["A) Length", "B) Weight", "C) Cannot be determined", "D) Both are same"],
    correct: 1, // B (Weight has a higher CV of 26.43 compared to Length's 6.60) [cite: 1011-1015]
    topic: "Statistics",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "∫ dx / [x(x³ + 1)] is:",
    options: [
      "A) ln(3x³ / (x³+1)) + C",
      "B) 1/3 [ln|x³ / (x³+1)|] + C",
      "C) ln(x³ / (x³+1/2)) + C",
      "D) ln(x³ / (3x³+1)) + C"
    ],
    correct: 1, // B [cite: 1016-1020]
    topic: "Indefinite Integrals",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The set of values of x satisfying (x² - 3x + 2) / (x² + x - 6) ≥ 0 is:",
    options: [
      "A) (-∞, -3) ∪ [1, ∞)",
      "B) (-∞, -3) ∪ [1, ∞) - {2}",
      "C) (100, -3) ∪ [1, ∞)", // Note: "100" in option C is exactly as printed in the source PDF typo
      "D) None"
    ],
    correct: 1, // B (Excludes 2 because it makes the denominator zero) [cite: 1021-1027]
    topic: "Inequalities",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The number of solutions of the equation (x + 2)^(log₁₀(x + 2)) = 10⁴ is:",
    options: ["A) 2", "B) 1", "C) 0", "D) 4"],
    correct: 0, // A (Taking log base 10 on both sides yields a quadratic with 2 valid roots) [cite: 1028-1034]
    topic: "Logarithms",
    year: "NDA-2024 (Mock)"
  }

];

const QUESTION_BANK_14 = [
  {
    q: "How many 5-digit telephone numbers can be constructed using the digits 0 to 9, if each number starts with 67 and no digit appears more than once?",
    options: [
      "A) 180",
      "B) 336",
      "C) 320",
      "D) 360"
    ],
    correct: 1, // B
    topic: "Permutations and Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The number of ways in which 10 candidates A₁, A₂... A₁₀ can be ranked so that A₁ is always above A₂, is?",
    options: [
      "A) 11!",
      "B) 5!",
      "C) 10!",
      "D) 10!/2"
    ],
    correct: 3, // D
    topic: "Permutations and Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the sum of coefficients in the expansion of (x+3)⁵?",
    options: [
      "A) 128",
      "B) 1024",
      "C) 512",
      "D) 256"
    ],
    correct: 1, // B (Substitute x=1 -> 4^5)
    topic: "Binomial Theorem",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Let f(x) = x/3 + 3/x, x ∈ R - {0}, then f(x) is increasing on?",
    options: [
      "A) (-∞, -3)",
      "B) (-∞, -3) ∪ (3, ∞)",
      "C) (3, ∞)",
      "D) (-3, 0) ∪ (0, 3)"
    ],
    correct: 1, // B
    topic: "Application of Derivatives",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If a variable tangent to the curve x²y = c³ makes intercepts a, b on X and Y-axes respectively, then the value of a²b is?",
    options: [
      "A) 27c³",
      "B) (4/27)c³",
      "C) (27/4)c³",
      "D) (4/9)c³"
    ],
    correct: 2, // C
    topic: "Application of Derivatives",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The maximum value of the function f(x) = x³ + 2x² - 4x + 6 exists at?",
    options: [
      "A) x = -2",
      "B) x = 1",
      "C) x = 2",
      "D) x = -1"
    ],
    correct: 0, // A
    topic: "Maxima and Minima",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the domain of the function f(x) = log((x-1)/(x+1))? (Interpreted from missing operators)",
    options: [
      "A) (-1, 1)",
      "B) (-1, ∞)",
      "C) (-∞, 1)",
      "D) (-∞, -1) ∪ (1, ∞)"
    ],
    correct: 3, // D (Based on log properties > 0)
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(x) = cos[π²]x + cos[-π²]x, where [x] stands for the greatest integer function then f(-π/2) is?",
    options: [
      "A) -2",
      "B) -1",
      "C) 1",
      "D) 2"
    ],
    correct: 1, // B (cos(9x) + cos(-10x))
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider the function f(x) = {x², x>2 ; 3x-2, x≤2}. Which one of the following statements is correct?",
    options: [
      "A) f(x) is derivable but not continuous at x=2",
      "B) f(x) is continuous but not derivable at x=2",
      "C) f(x) is neither continuous nor derivable at x≠2",
      "D) f(x) is continuous as well as derivable at x=2"
    ],
    correct: 1, // B
    topic: "Limits and Continuity",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The function f(x) = x cosec x is?",
    options: [
      "A) Continuous for all values of x",
      "B) Discontinuous everywhere",
      "C) Continuous for all x = nπ where n is an integer",
      "D) Continuous for all x except x = nπ, where n is an integer"
    ],
    correct: 3, // D
    topic: "Limits and Continuity",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The locus of the points of trisection of the double ordinates of a parabola is a?",
    options: [
      "A) Parabola",
      "B) Straight line",
      "C) Circle",
      "D) Pair of lines"
    ],
    correct: 0, // A
    topic: "Conic Sections (Parabola)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If O is origin and R is a variable point on y² = 4x then find the equation of the locus of the mid-point of the line segment OR.",
    options: [
      "A) x² = -2y",
      "B) x² = 2y",
      "C) y² = 2x",
      "D) y² = -2x"
    ],
    correct: 2, // C
    topic: "Conic Sections (Parabola)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Which one of the following two different vectors are anti-parallel?",
    options: [
      "A) a = i - 2j - 2k and b = 3i - 6j - 5k",
      "B) a = 3i - 2j - 2k and b = -i + 6j - 5k",
      "C) a = i - 2j - 2k and b = 3i - 6j + 5k",
      "D) a = i - 2j - 2k and b = -3i + 6j + 6k"
    ],
    correct: 3, // D
    topic: "Vector Algebra",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider the function f(x) = sgn(x² - (m-3)x + m). If y = f(x) has exactly three points of discontinuity in (1,2) then the set of values of m is?",
    options: [
      "A) (9, ∞)",
      "B) (-∞, 1)",
      "C) (5, 7)",
      "D) None of these"
    ],
    correct: 0, // A
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If y = f(x) has exactly two points of discontinuity in (1,2) then the set of integral values of m is?",
    options: [
      "A) (10, ∞)",
      "B) (-∞, 1)",
      "C) Ø",
      "D) None of these"
    ],
    correct: 2, // C
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The interior angle of a regular polygon measures 150°. Then the number of diagonals of the polygon will be?",
    options: [
      "A) 52",
      "B) 54",
      "C) 50",
      "D) 56"
    ],
    correct: 1, // B (Sides = 12, Diagonals = 12(12-3)/2 = 54)
    topic: "Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A four digit number is formed with the help of the digits 1,2,3,4,5,6,7 in all possible ways. Find how many ways these are divisible by 25.",
    options: [
      "A) 45",
      "B) 40",
      "C) 55",
      "D) 60"
    ],
    correct: 1, // B (Must end in 25 or 75)
    topic: "Permutations and Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "All letters of the word 'EAMCOT' are arranged. The number of such arrangements in which no two vowels are adjacent to each other will be?",
    options: [
      "A) 360",
      "B) 144",
      "C) 72",
      "D) 54"
    ],
    correct: 1, // B (3! * 4P3 = 144)
    topic: "Permutations and Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A man X has 7 friends (4 ladies, 3 men). His wife Y has 7 friends (3 ladies, 4 men). Assume X and Y have no common friends. Then the total number of ways in which X and Y together can throw a party inviting 3 ladies and 3 men so that 3 friends of each of X and Y are in this party is?",
    options: [
      "A) 484",
      "B) 485",
      "C) 468",
      "D) 469"
    ],
    correct: 1, // B
    topic: "Permutations and Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The set S = {1, 2, 3... 12} to be partitioned into three sets A, B, C of equal size such that A ∪ B ∪ C = S and A ∩ B = B ∩ C = A ∩ C = Ø. The number of ways to partition S is?",
    options: [
      "A) 12! / (3!(4!)³)",
      "B) 12! / (3!(3!)³)",
      "C) 12! / (4!)³",
      "D) 12! / (3!)³"
    ],
    correct: 0, // A
    topic: "Permutations and Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of r if: P(10, r+1) : P(11, r) = 30 : 11 [cite: 1267, 1268]",
    options: [
      "A) 8",
      "B) 16",
      "C) 9",
      "D) 5"
    ],
    correct: 3, // D (Calculation yields (11-r)(10-r) = 30, so r = 5) [cite: 1269-1272]
    topic: "Permutations and Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider a hyperbola xy = 4 and a line y + 2x = 4. O is the centre of the hyperbola. Tangent at any point P of hyperbola intersects the coordinate axes at A and B. The locus of the midpoint of AB is: [cite: 1274-1276]",
    options: [
      "A) An ellipse with eccentricity 1/√2",
      "B) An ellipse with eccentricity 1/√3",
      "C) A hyperbola with eccentricity √2",
      "D) A circle"
    ],
    correct: 2, // C (The locus of the midpoint of intercepts of a tangent to xy=c² is also a rectangular hyperbola xy=c²) [cite: 1277-1282]
    topic: "Conic Sections (Hyperbola)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The shortest distance between the line y + 2x = 4 and hyperbola xy = 4 is? [cite: 1285]",
    options: [
      "A) 8√2 / √5",
      "B) 4(√2 - 1) / √5",
      "C) 2√2 / √5",
      "D) 4(√2 + 1) / √5"
    ],
    correct: 1, // B (Using tangent parallel to line and perpendicular distance formula) [cite: 1286-1288]
    topic: "Conic Sections",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If m parallel lines in a plane are intersected by a family of n parallel lines, find the number of parallelograms formed. [cite: 1289, 1290]",
    options: [
      "A) 2m(m-1)2n(n-1) / 4",
      "B) m(m-1)n(n-1) / 4",
      "C) m(m-1)n(n-1) / 2",
      "D) m(m-1)²n(n-1) / 5"
    ],
    correct: 1, // B (Choosing 2 lines from m and 2 lines from n: mC2 * nC2) [cite: 1291-1295]
    topic: "Permutations and Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Write the following set in roster form: F = {x : x⁴ - 5x² + 6 = 0, x ∈ R} [cite: 1296, 1297]",
    options: [
      "A) {√2, -√2, √3, -√3}",
      "B) {√2, -√2, -√3, -√3}",
      "C) {√2, -2√2, -√3, -2√3}",
      "D) {2√2, -3√2, 4√3, -√3}"
    ],
    correct: 0, // A (Roots of quadratic in x²) [cite: 1297-1299]
    topic: "Sets",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A differential function satisfies the differential equation f(x) = ∫[0 to x] (f(t)cos t - cos(t-x)) dt. Which of the following is correct? [cite: 1300-1302]",
    options: [
      "A) dy/dx - y cos x = -cos x",
      "B) dy/dx + y cos x = -cos x",
      "C) dy/dx - y cos x = sin x",
      "D) dy/dx + y cos x = -x sin x"
    ],
    correct: 0, // A (Differentiating under the integral sign using Leibnitz Rule) [cite: 1303-1305]
    topic: "Differential Equations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Referring to the function f(x) from the previous question, which of the following is NOT true? [cite: 1306, 1307]",
    options: [
      "A) f'(0) = 1",
      "B) f''(π/2) = e",
      "C) f'(0) = -1",
      "D) None of these"
    ],
    correct: 0, // A (Solving DE gives f(x) = 1 - e^(sin x), where f'(0) = -1, making statement A false) [cite: 1308-1311]
    topic: "Differential Equations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If n(U)=80, n(P)=40, n(Q)=28, n(P ∩ Q)=12 and n(P ∩ R)=10, R ⊂ P and R is disjoint with Q, then find the value of n((Q ∪ R)'). [cite: 1312, 1313]",
    options: [
      "A) 35",
      "B) 55",
      "C) 30",
      "D) 42"
    ],
    correct: 3, // D (Calculation: 80 - (28 + 10 - 0) = 42) [cite: 1314-1317]
    topic: "Sets",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If R is the set of all real numbers, what does the Cartesian product R × R represent? [cite: 1318]",
    options: [
      "A) Set of all points in XY plane except (0,0)",
      "B) Set of all points in XY plane",
      "C) Set of all points in XYZ plane except (0,0)",
      "D) Set of all points in XYZ plane"
    ],
    correct: 1, // B [cite: 1319-1323]
    topic: "Sets & Relations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What will be the domain of function f(x) = 3/(4-x²) + log₁₀(x³-x)? [cite: 1324-1327]",
    options: [
      "A) (-1, 0) ∪ (1, ∞)",
      "B) (-1, 0) ∪ [1, 2) ∪ (2, ∞)",
      "C) (-1, 0) ∪ (1, 2)",
      "D) (-1, 0) ∪ (1, 2) ∪ (2, ∞)"
    ],
    correct: 3, // D (Conditions: 4-x² ≠ 0 and x³-x > 0) [cite: 1328-1332]
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A ray of light comes along the line L=0 and strikes the plane P=0 at B. A(2, 1, 6) is a point on the line L=0 whose image about P=0 is A'. It is given that L: (x-2)/3 = (y-1)/4 = (z-6)/5 and P: x + y - 2z = 3. Coordinates of A' are: [cite: 1333-1337]",
    options: [
      "A) (6, 5, 2)",
      "B) (6, 5, -2)",
      "C) (6, -5, 2)",
      "D) None of these"
    ],
    correct: 1, // B (Using 3D image formula of a point on a plane) [cite: 1338-1341]
    topic: "3D Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Based on the previous data, the coordinates of B are: [cite: 1342]",
    options: [
      "A) (5, 10, 6)",
      "B) (10, 15, 11)",
      "C) (-10, -15, -14)",
      "D) None of these"
    ],
    correct: 2, // C (Finding intersection point of Line L and Plane P) [cite: 1343-1346]
    topic: "3D Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Based on the previous data, if L₁=0 is the reflected ray, then its equation is? [cite: 1347, 1348]",
    options: [
      "A) (x+10)/4 = (y+15)/4 = (z+14)/3",
      "B) (x+10)/3 = (y+15)/5 = (z+14)/5",
      "C) (x+10)/4 = (y+15)/5 = (z+14)/3",
      "D) None of these"
    ],
    correct: 2, // C (Line passes through A' and B) [cite: 1349-1352]
    topic: "3D Geometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Convert the radian measure 4 into degree measure: [cite: 1353, 1354]",
    options: [
      "A) -(229)° 5' 27''",
      "B) (229)° 5' 27''",
      "C) -(221)° 6' 27''",
      "D) None of these"
    ],
    correct: 1, // B (Multiply by 180/π) [cite: 1355-1358]
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of 3[sin⁴(3π/2 - α) + sin⁴(3π + α)] - 2[sin⁶(π/2 + α) + sin⁶(5π - α)] [cite: 1359, 1360]",
    options: [
      "A) 2",
      "B) 1",
      "C) 3",
      "D) -1"
    ],
    correct: 1, // B (Simplifies to 3(cos⁴α + sin⁴α) - 2(cos⁶α + sin⁶α) = 1) [cite: 1361-1364]
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Solve: [sin(θ+φ) - 2sin θ + sin(θ-φ)] / [cos(θ+φ) - 2cos θ + cos(θ-φ)] [cite: 1365, 1370]",
    options: [
      "A) 1",
      "B) cot θ",
      "C) tan θ",
      "D) 0"
    ],
    correct: 2, // C (Sum to product formulas yield tan θ) [cite: 1366-1371]
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of sin(π/8) [sin(π/8) + sin(3π/8) + sin(5π/8) + ... + sin(25π/8)] / sin(π/8) [cite: 1372]",
    options: [
      "A) (√2 + 1) / 2",
      "B) (√2 + 1) / (2√2)",
      "C) (√2 + 1) / √2",
      "D) 1"
    ],
    correct: 0, // A (Standard arithmetic progression in Sine series) [cite: 1373-1377]
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of sin(11¼°) [cite: 1378, 1379]",
    options: [
      "A) √(2+√(2+√2)) / 2",
      "B) √(2-√(2+√2)) / 2",
      "C) √(2-√2) / 2",
      "D) √(2+√2) / 2"
    ],
    correct: 1, // B (Derived from half angle formula of cos 22.5°) [cite: 1380-1387]
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of the expression: (1 - 4 sin 10° sin 70°) / (2 sin 10°) [cite: 1388-1391]",
    options: [
      "A) 1",
      "B) -1",
      "C) 0",
      "D) sin 10°"
    ],
    correct: 0, // A (Applying product to sum transforms numerator exactly into denominator) [cite: 1392-1395]
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "cos²x + 7 = a(2 - sin x) can have real solutions for: [cite: 1399, 1400]",
    options: [
      "A) All values of a",
      "B) a ∈ [2, 6]",
      "C) a ∈ (-∞, 2)",
      "D) a ∈ (0, ∞)"
    ],
    correct: 1, // B (Factoring the quadratic into (sin x - 2)(sin x + 4 - a) = 0 restricts 'a' based on sin boundaries) [cite: 1401-1404]
    topic: "Trigonometry / Quadratic Equations",
    year: "NDA-2024 (Mock)"
  },

  {
    q: "The most general solution of the equation sec x - 1 = (√2 - 1)tan x is:",
    options: [
      "A) nπ + π/8",
      "B) 2nπ + π/4",
      "C) 2nπ",
      "D) None of these"
    ],
    correct: 1, // B (Converts to half-angle tan(x/2), giving x/2 = nπ + π/8) [cite: 1405-1411]
    topic: "Trigonometric Equations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "In an A.P., if the ratio of the sum of m terms to n terms is Sₘ / Sₙ = m² / n² (where m ≠ n), then the ratio of the mth term to the nth term (aₘ / aₙ) is:",
    options: [
      "A) (2m-1) / (2n-1)",
      "B) (2n-1) / (2m-1)",
      "C) (1-2m) / (2n-1)",
      "D) None of these"
    ],
    correct: 0, // A (Standard property of A.P.: replace m with 2m-1 and n with 2n-1) [cite: 1420-1433]
    topic: "Sequences and Series (A.P.)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If all terms of an A.P. are natural numbers and the ratio of the sum of the first seven terms to the first eleven terms is 6:11. If the seventh term lies between 130 and 140, then the common difference is:",
    options: [
      "A) 7",
      "B) 8",
      "C) 9",
      "D) None"
    ],
    correct: 2, // C (S₇/S₁₁ = 6/11 simplifies to a = 9d. 7th term is a+6d = 15d. 130 < 15d < 140 means d=9) [cite: 1434-1442]
    topic: "Sequences and Series (A.P.)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the complex number Z such that Z = i(Z̅)² and Im(Z) < 0.",
    options: [
      "A) -√3/2 + 1/2 i",
      "B) √3/2 + 1/2 i",
      "C) -i",
      "D) 1 - i"
    ],
    correct: 0, // A [cite: 1443-1449]
    topic: "Complex Numbers",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A complex number Z has modulus 3 such that (Z+t)/(Z-t) (where t ∈ R) is a purely imaginary number. Then a value of t can be:",
    options: [
      "A) 3",
      "B) 9",
      "C) √3",
      "D) 1/3"
    ],
    correct: 0, // A (If (Z+t)/(Z-t) is purely imaginary, the angle is 90°, so |Z| = |t|. Since |Z|=3, |t|=3) [cite: 1450-1457]
    topic: "Complex Numbers",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the product of Z₁Z₂, given Z₁ = 6(cos 70° + i sin 70°) and Z₂ = 2(cos 155° + i sin 155°).",
    options: [
      "A) 6√2 + i6√2",
      "B) 6√2 - i6√2",
      "C) -6√2 - i6√2",
      "D) -4√2 - i4√2"
    ],
    correct: 2, // C (Product of moduli = 12, sum of arguments = 225°. 12(cos 225° + i sin 225°) = -6√2 - i6√2) [cite: 1501-1506]
    topic: "Complex Numbers",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If ω is the complex cube root of unity, then the value of sin{((ω¹⁰ + ω²³)π) - π/6} is:",
    options: [
      "A) 1/√2",
      "B) -1/√2",
      "C) -1/2",
      "D) 1/2"
    ],
    correct: 3, // D (ω¹⁰ = ω, ω²³ = ω². ω+ω² = -1. sin(-π - π/6) = sin(-7π/6) = 1/2) [cite: 1459-1470]
    topic: "Complex Numbers",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If x₁ and x₂ are the roots of the equation x² - x + 1 = 0, then find the value of x₁²⁰⁰⁰ + x₂²⁰⁰⁰:",
    options: [
      "A) 0",
      "B) -1",
      "C) (1+√3i)/2",
      "D) (-1-√3i)/2"
    ],
    correct: 1, // B (Roots are -ω and -ω². (-ω)²⁰⁰⁰ + (-ω²)²⁰⁰⁰ = ω² + ω = -1) [cite: 1471-1483]
    topic: "Complex Numbers & Quadratic Equations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Determine all values of x for which (x² - 5x + 5)^(x² - 2x - 48) = 1:",
    options: [
      "A) -3, 1, 6, 8",
      "B) -6, 1, 4, 2",
      "C) -6, 1, 4, 8",
      "D) -3, 1, 3, 8"
    ],
    correct: 2, // C (Cases: Base=1, Exponent=0, Base=-1 with even exponent. Yields 1, 4, 8, -6) [cite: 1484-1491]
    topic: "Logarithms and Exponents",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "B takes 16 days less than A to do a piece of work. If both working together can do it in 15 days, in how many days will B alone complete the work?",
    options: [
      "A) 24",
      "B) 2",
      "C) 3",
      "D) 3/2"
    ],
    correct: 0, // A (1/A + 1/(A-16) = 1/15. Solving quadratic gives A=40, so B = 24) [cite: 1492-1500]
    topic: "Time and Work",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "For what value of p does 6 lie between the roots of the equation x² + 2(p-3)x + 9 = 0?",
    options: [
      "A) (-∞, -3/4)",
      "B) [-3/4, ∞)",
      "C) (-∞, 3/4)",
      "D) None of these"
    ],
    correct: 0, // A (f(6) < 0 => 36 + 12(p-3) + 9 < 0 => 12p < -9 => p < -3/4) [cite: 1511-1520]
    topic: "Quadratic Equations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The number of integer values of α for which the inequality x² - 2(4α-1)x + 15α² > (2α+7) is true for all x ∈ R is:",
    options: [
      "A) 0",
      "B) 1",
      "C) 2",
      "D) 3"
    ],
    correct: 1, // B (Discriminant < 0 simplifies to α² - 6α + 8 < 0 -> 2 < α < 4. Only integer is 3) [cite: 1522-1529]
    topic: "Quadratic Inequalities",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Let p, q be the roots of x² - 2x + A = 0; and r, s be the roots of x² - 18x + B = 0. If p < q < r < s are in A.P., then the value of (A+B) is:",
    options: [
      "A) 80",
      "B) 77",
      "C) 75",
      "D) 74"
    ],
    correct: 3, // D (Using A.P properties, roots are -1, 3, 7, 11. A = -1*3 = -3. B = 7*11 = 77. A+B = 74) [cite: 1530-1540]
    topic: "Quadratic Equations & Progressions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider the following statements:\n1. If the nth term of a sequence is 2n³ + 3n² - 4, then its second order difference must be in A.P.\n2. If the nth term of a polynomial is of degree m, then the mth order difference is constant.\nWhich of the statements is/are correct?",
    options: [
      "A) Both 1 and 2",
      "B) Only 1",
      "C) Only 2",
      "D) Neither 1 nor 2"
    ],
    correct: 0, // A [cite: 1541-1551]
    topic: "Sequences and Series",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If three positive unequal quantities a, b, c are in H.P. then:",
    options: [
      "A) aⁿ + bⁿ > 2cⁿ",
      "B) aⁿ + cⁿ > 2bⁿ",
      "C) aⁿ + cⁿ > bⁿ",
      "D) bⁿ + cⁿ > 2aⁿ"
    ],
    correct: 1, // B (Since GM > HM, and using power mean inequality) [cite: 1552-1559]
    topic: "Inequalities and Progressions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The lengths of three unequal edges of a rectangular solid block are in G.P. The volume & total surface area of the block are 216 cm³ and 252 cm² respectively. Find the length of the longest edge of the block.",
    options: [
      "A) 12",
      "B) 11",
      "C) 13",
      "D) 14"
    ],
    correct: 0, // A (Edges are 3, 6, 12. Volume = 216, TSA = 252. Longest is 12) [cite: 1560-1568]
    topic: "Sequences and Series (G.P.)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A number consists of three digits in G.P. The sum of the right hand and left hand digits exceeds twice the middle digit by 1, and the sum of the left hand and middle digits is two-thirds of the sum of the middle and right hand digits. Find the number.",
    options: [
      "A) 460",
      "B) 467",
      "C) 469",
      "D) 468"
    ],
    correct: 2, // C (r = 3/2. Digits must be a, a(3/2), a(9/4). For integers, a=4. Digits are 4, 6, 9) [cite: 1569-1576]
    topic: "Sequences and Series (G.P.)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the sum of the infinite series: Σ(from n=1 to ∞) (-1)ⁿ⁻¹(n/5ⁿ)",
    options: [
      "A) 5/12",
      "B) 5/24",
      "C) 5/36",
      "D) 5/16"
    ],
    correct: 2, // C (Arithmetico-Geometric Progression. Sum = 5/36) [cite: 1577-1581]
    topic: "Sequences and Series",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If 1/1⁴ + 1/2⁴ + 1/3⁴ + ... ∞ = π⁴/90, then the value of 1/1⁴ + 1/3⁴ + 1/5⁴ + ... ∞ is:",
    options: [
      "A) π⁴/96",
      "B) π⁴/45",
      "C) 89π⁴/90",
      "D) None"
    ],
    correct: 0, // A (Sum of odd terms = Total sum - Sum of even terms = S - S/16 = 15S/16 = π⁴/96) [cite: 1582-1589]
    topic: "Sequences and Series",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Let S₁, S₂, S₃... be squares such that for each n ≥ 1 the length of the side of Sₙ equals the length of the diagonal of Sₙ₊₁. If the length of the side of S₁ is 10 cm, then for which of the following least values of n is the area of Sₙ less than 1 cm²?",
    options: [
      "A) 8",
      "B) 7",
      "C) 9",
      "D) 11"
    ],
    correct: 0, // A (Area halves each step. 100 / 2^(n-1) < 1 implies 2^(n-1) > 100. Smallest integer is n=8) [cite: 1590-1599]
    topic: "Sequences and Series",
    year: "NDA-2024 (Mock)"
  },

  {
    q: "Consider the following statements:\n1. Number of distinct terms in the expansion (1+x)¹⁰ + (1-x)¹⁰ is 22.\n2. No. of terms in the expansion (1+x)ⁿ is n+1 ∀ n ∈ N.\nWhich of the following statements is/are correct?",
    options: [
      "A) Both 1 and 2",
      "B) Only 2",
      "C) Neither 1 nor 2",
      "D) Only 1"
    ],
    correct: 1, // B (Statement 1 is false: the odd powers cancel out, leaving exactly 6 distinct terms. Statement 2 is true.) [cite: 1600-1612]
    topic: "Binomial Theorem",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If the coefficients of x⁷ and x⁸ in the expansion of (2 + x/3)ⁿ are equal, then the value of n is equal to:",
    options: [
      "A) 55",
      "B) 22",
      "C) 20",
      "D) 10"
    ],
    correct: 0, // A (Equating nC7 * 2^(n-7) * (1/3)⁷ = nC8 * 2^(n-8) * (1/3)⁸ yields n=55) [cite: 1613-1626]
    topic: "Binomial Theorem",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "In the binomial expansion of (a-b)⁵, if the sum of the 2nd and 3rd term is zero, then find the value of (a+b)/b.",
    options: [
      "A) 1",
      "B) 2",
      "C) 3",
      "D) 5"
    ],
    correct: 2, // C (T₂ + T₃ = -5a⁴b + 10a³b² = 0 => a = 2b. Substituting a=2b into (a+b)/b gives 3) [cite: 1627-1635]
    topic: "Binomial Theorem",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A coin is tossed n times. What is the number of all possible events?",
    options: [
      "A) 2^(2ⁿ)",
      "B) 2²ⁿ",
      "C) 2³ⁿ",
      "D) 2⁴ⁿ"
    ],
    correct: 0, // A (The sample space has 2ⁿ outcomes. The number of events is the number of subsets, which is 2^(2ⁿ)) [cite: 1636-1644]
    topic: "Probability",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The probability of an event A occurring is 0.5 and of B is 0.3. If A and B are mutually exclusive events, then find the probability of neither A nor B occurring.",
    options: [
      "A) 0.8",
      "B) 0.15",
      "C) 0.2",
      "D) 0.5"
    ],
    correct: 2, // C (1 - (0.5 + 0.3) = 0.2) [cite: 1645-1649]
    topic: "Probability",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If A and B are two events such that P(A ∪ B) ≥ 3/4 and 1/8 ≤ P(A ∩ B) ≤ 3/8, then:",
    options: [
      "A) P(A) + P(B) ≤ 7/8",
      "B) P(A) - P(B) = 7/8",
      "C) P(A) + P(B) ≥ 7/8",
      "D) None of these"
    ],
    correct: 2, // C (P(A)+P(B) = P(A∪B) + P(A∩B). Minimum sum is 3/4 + 1/8 = 7/8) [cite: 1650-1657]
    topic: "Probability",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A husband and wife appear in an interview for two vacancies in the same post. The probability of husband's selection is 1/4 and that of wife's selection is 1/3. What is the probability that only one of them will be selected?",
    options: [
      "A) 3/4",
      "B) 5/12",
      "C) 7/12",
      "D) 1/2"
    ],
    correct: 1, // B (P(H)P(W') + P(H')P(W) = (1/4)(2/3) + (3/4)(1/3) = 5/12) [cite: 1658-1667]
    topic: "Probability",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "An experiment has 10 equally likely outcomes. Let A and B be two non-empty events of the experiment. If A consists of 4 outcomes, the number of outcomes that B must have so that A and B are independent is:",
    options: [
      "A) 2, 4 or 8",
      "B) 3, 6 or 9",
      "C) 4 or 8",
      "D) 5 or 10"
    ],
    correct: 3, // D (P(A∩B) = P(A)P(B) = (4/10)*(x/10) = 4x/100 = x/25. For this to be an integer out of 10, x must be a multiple of 5) [cite: 1668-1677]
    topic: "Probability",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider the function f(x) = k(x + sin x) + k. For what value of k is the given function f(x) strictly increasing?",
    options: [
      "A) k > 0",
      "B) k < 1",
      "C) k < 0",
      "D) k > 1"
    ],
    correct: 0, // A (Derivative f'(x) = k(1+cos x). Since 1+cos x ≥ 0, k must be > 0) [cite: 1679-1691]
    topic: "Application of Derivatives",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If k = 2 in the function f(x) = k(x + sin x) + k, then the maximum value of its first derivative f'(x) is?",
    options: [
      "A) 0",
      "B) 1",
      "C) 4", // Note: Source options are OCR artifacts, deduced mathematical maximum is 4. (2*(1+1))
      "D) 2"
    ],
    correct: 2, // C (f'(x) = 2(1+cos x). Max value of cos x is 1. Therefore 2(1+1) = 4) [cite: 1692-1697]
    topic: "Maxima and Minima",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the probability of throwing at most 2 sixes in 6 throws of a single die.",
    options: [
      "A) (35/18)(5/6)⁴",
      "B) (5/6)⁴",
      "C) (70/36)(5/6)⁴",
      "D) (70/36)"
    ],
    correct: 0, // A (Binomial distribution sum of P(X=0)+P(X=1)+P(X=2) yields (35/18)*(5/6)⁴) [cite: 1698-1701]
    topic: "Probability Distribution",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If [2x  3] * [[1, 2], [-3, 0]] * [x, 3]^T = 0, find the values of x.",
    options: [
      "A) 2, -3/2",
      "B) 0, -3/2",
      "C) 1, -3/2",
      "D) 0, -3/5"
    ],
    correct: 1, // B (Matrix multiplication simplifies to 2x² + 3x = 0, so x = 0, -3/2) [cite: 1702-1708]
    topic: "Matrices",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If A = [[1, 2, x], [3, -1, 2]] and B = [y, x, 1]^T be such that AB = [6, 8]^T, then:",
    options: [
      "A) y = 2x",
      "B) y = -2x",
      "C) y = x",
      "D) y = -x"
    ],
    correct: 0, // A (Equations: 3x+y=6 and -x+3y=6. Solving yields x=6/5, y=12/5, hence y=2x) [cite: 1709-1722]
    topic: "Matrices",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of the determinant of [[y+z, z, y], [z, z+x, x], [y, x, x+y]].",
    options: [
      "A) xyz",
      "B) 4y",
      "C) 4xy",
      "D) 4xyz"
    ],
    correct: 3, // D (Standard determinant identity expansion equals 4xyz) [cite: 1723-1728]
    topic: "Determinants",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If p, q, r are 3 real numbers satisfying the matrix equation [p, q, r] * [[3, 4, 1], [3, 2, 3], [2, 0, 2]] = [3, 0, 1], then 2p + q - r equals:",
    options: [
      "A) -1",
      "B) -3",
      "C) 4",
      "D) 2"
    ],
    correct: 1, // B (System of equations yields p=1, q=-2, r=3. Therefore 2(1) - 2 - 3 = -3) [cite: 1729-1737]
    topic: "Matrices",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the maximum value of the determinant of [[1, 1, 1], [1, 1+sin x, 1], [1, 1, 1+cos x]].",
    options: [
      "A) 1/2",
      "B) 1/5",
      "C) 1",
      "D) 2"
    ],
    correct: 0, // A (Determinant simplifies to sin x * cos x = (sin 2x)/2. Maximum value is 1/2) [cite: 1738-1745]
    topic: "Determinants & Maxima",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If A is an 3x3 invertible matrix, state which statement is correct:\n1. For any scalar (non-zero), kA is invertible.\n2. (kA)⁻¹ = (1/k)A⁻¹",
    options: [
      "A) Both 1 and 2 are correct",
      "B) Only 1 is correct",
      "C) Only 2 is correct",
      "D) Both are wrong"
    ],
    correct: 0, // A (Basic properties of scalar multiplication with inverse matrices) [cite: 1746-1756]
    topic: "Matrices",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the values of x and y if the matrix [[x+3y, y], [7-x, 4]] = [[4, -1], [0, 4]].",
    options: [
      "A) 7, 1",
      "B) 7, -1",
      "C) 1, -7",
      "D) -1, 7"
    ],
    correct: 1, // B (By comparing elements: y = -1, and 7-x = 0 => x=7. Checking x+3y: 7-3 = 4. Correct.) [cite: 1757-1768]
    topic: "Matrices",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the matrix X, if X + [[2, 5], [3, -1]] = [[3, 4], [2, 0]].",
    options: [
      "A) [[2, -1], [-1, 2]]",
      "B) [[1, -1], [-1, 1]]",
      "C) [[2, 0], [0, 2]]",
      "D) [[1, 0], [0, 1]]"
    ],
    correct: 1, // B (Matrix subtraction: 3-2=1, 4-5=-1, 2-3=-1, 0-(-1)=1) [cite: 1769-1777]
    topic: "Matrices",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find x if [x, -5, -1] * [[1, 0, 2], [0, 2, 1], [2, 0, 3]] * [x, 4, 1]^T = 0.",
    options: [
      "A) ±4√3",
      "B) 4√3",
      "C) -4√3",
      "D) None of these"
    ],
    correct: 0, // A (Expanding the product gives the quadratic x² - 48 = 0. Therefore x = ±√48 = ±4√3) [cite: 1778-1784]
    topic: "Matrices",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What will be the value of a if (a, 2a) lies inside the triangle A(0,2), B(2,0) and C(4,4)?",
    options: [
      "A) a ∈ (2/3, 1)", // From the mathematical bounds (2/3 < a < 4/3), option A is the only valid subset.
      "B) a ∈ (1/3, 2/3)",
      "C) a ∈ (1/3, 1)",
      "D) None"
    ],
    correct: 0, // A [cite: 1785-1792]
    topic: "Coordinate Geometry (Triangles)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The angle made with the x-axis by the perpendicular from (0,0) to the line 2x + 3y + 5 = 0, and the length of that perpendicular are:",
    options: [
      "A) tan α = -3/2 and p = 5/√13",
      "B) tan α = 3/2 and p = 5/√13",
      "C) tan α = 5/2 and p = 5/√13",
      "D) tan α = -3/2 and p = 78/√13"
    ],
    correct: 1, // B (Normal form of line yields p = 5/√13 and tan α = -3/-2 = 3/2) [cite: 1793-1804]
    topic: "Straight Lines",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Two lines 2x - 3y = 1 and x + 2y + 3 = 0 divide the x-y plane into four compartments. If line y = mx + 3 is concurrent with them, find m.",
    options: [
      "A) m = 2",
      "B) m = -2",
      "C) m = 5",
      "D) m = 4"
    ],
    correct: 3, // D (Intersection of first two lines is (-1, -1). Plugging into y=mx+3 yields m=4) [cite: 1805-1814]
    topic: "Straight Lines",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A line has a slope of m and a y-intercept of 4. The distance between the origin and the line is equal to:",
    options: [
      "A) 4 / √(m² - 1)",
      "B) √(1 - m²)",
      "C) 4 / √(m² + 1)",
      "D) 4m / √(m² - 1)"
    ],
    correct: 2, // C (Line is y = mx + 4 => mx - y + 4 = 0. Perpendicular distance = |4| / √(m² + 1)) [cite: 1815-1822]
    topic: "Straight Lines",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A random variable X has the following probability distribution: P(X=1,2,3,4,5,6,7) = k, 2k, 2k, 3k, k², 2k², 7k²+k. The value of k is:",
    options: [
      "A) 2/10",
      "B) -1",
      "C) 1/20",
      "D) 1/10"
    ],
    correct: 3, // D (Summing all probabilities to 1 yields 10k² + 9k - 1 = 0, so k = 1/10) [cite: 1824-1830]
    topic: "Probability Distribution",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Using the same probability distribution, determine the value of P(0 < X < 3):",
    options: [
      "A) 3/10",
      "B) -1",
      "C) 2/10",
      "D) 6/10"
    ],
    correct: 0, // A (P(1) + P(2) = k + 2k = 3k = 3(1/10) = 3/10) [cite: 1831-1836]
    topic: "Probability Distribution",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the locus of a point which is equidistant from the point (m+n, n-m) and the point (m-n, n+m)?",
    options: [
      "A) mx = ny",
      "B) nx = -my",
      "C) nx = my",
      "D) mx = -ny"
    ],
    correct: 2, // C (Expanding the distance formula and canceling squares leaves nx = my) [cite: 1837-1845]
    topic: "Coordinate Geometry (Locus)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Let the equation of a circle be x² + y² = a². If h² + k² - a² < 0 then the line hx + ky = a² is the:",
    options: [
      "A) Polar line of the point (h, k) with respect to the circle",
      "B) Polar line of the point (0,0) with respect to the circle",
      "C) Equation of tangent to the circle from the point (h, k)",
      "D) None"
    ],
    correct: 0, // A (By definition of a polar line from an interior point) [cite: 1846-1850]
    topic: "Coordinate Geometry (Circles)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the point where the two circles x² + y² - 10x + 4y - 20 = 0 and x² + y² + 14x - 6y + 22 = 0 touch each other:",
    options: [
      "A) (-19/13, -9/13)",
      "B) (-19/13, 9/13)",
      "C) (19/13, -9/13)",
      "D) (-19/13, -9/13)"
    ],
    correct: 1, // B (Divides the line connecting centers (5,-2) and (-7,3) in ratio of radii 7:6) [cite: 1851-1862]
    topic: "Coordinate Geometry (Circles)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If x² + 2xy + y³ = 42 then dy/dx is equal to:",
    options: [
      "A) -2(x+y) / (2x+3y²)",
      "B) -(2x+3y²) / 2(x+3y)",
      "C) -2(x+y) / (2x²+3y)",
      "D) 2(x²+y²) / (2x+3y²)"
    ],
    correct: 0, // A (Implicit differentiation: 2x + 2y + 2xy' + 3y²y' = 0) [cite: 1863-1868]
    topic: "Differential Calculus",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If xʸ yˣ = e^(x²) then dy/dx at x=1 is equal to:",
    options: [
      "A) e(1-e)",
      "B) e² - 1",
      "C) (1-e)/(1+e)",
      "D) (1+e)/(1-e)"
    ],
    correct: 0, // A (Taking natural log and differentiating implicitly at x=1, y=e) [cite: 1869-1877]
    topic: "Differential Calculus",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(x) = √(x² + 9) then lim(x→4) [f(x) - f(4)] / (x - 4) has the value:",
    options: [
      "A) 5/4",
      "B) -5/4",
      "C) 4/5",
      "D) None"
    ],
    correct: 2, // C (This is the definition of the derivative f'(4). f'(x) = x/√(x²+9). At x=4, it's 4/5) [cite: 1878-1911]
    topic: "Limits and Derivatives",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If f is an odd function and lim(x→0) f(x) exists, then lim(x→0) f(x) is equal to:",
    options: [
      "A) 0",
      "B) -1",
      "C) 1",
      "D) Does not exist"
    ],
    correct: 0, // A (For an odd function, f(-x) = -f(x). Limit must be 0) [cite: 1912-1919]
    topic: "Limits & Continuity",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "lim(x→π/6) [3 sin x - √3 cos x] / [6x - π] equals:",
    options: [
      "A) √3",
      "B) 1/√3",
      "C) -√3",
      "D) -1/√3"
    ],
    correct: 1, // B (Applying L'Hopital's rule yields (3 cos x + √3 sin x)/6 at π/6) [cite: 1920-1923]
    topic: "Limits & Continuity",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "lim(x→1) [x + x² + x³ + ... + xⁿ - n] / [x - 1] is:",
    options: [
      "A) n",
      "B) (n+1)/2",
      "C) n(n+1)/2",
      "D) n(n-1)/2"
    ],
    correct: 2, // C (L'Hopital's rule gives 1 + 2 + 3 + ... + n) [cite: 1924-1929]
    topic: "Limits & Continuity",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "lim(x→0) [x(2ˣ - 1)] / [1 - cos x] is:",
    options: [
      "A) log 2",
      "B) 2 log 2",
      "C) 1/2 log 2",
      "D) None"
    ],
    correct: 1, // B (Using standard limits x²/2 for denom and x ln 2 for num) [cite: 1879-1883]
    topic: "Limits & Continuity",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(a)=2, f'(a)=1, g(a)=-1, g'(a)=2 then find lim(x→a) [g(x)f(a) - g(a)f(x)] / [x - a]:",
    options: [
      "A) 5",
      "B) 4",
      "C) 2",
      "D) 3"
    ],
    correct: 0, // A (L'Hopital's rule evaluates to g'(a)f(a) - g(a)f'(a) = 4 - (-1) = 5) [cite: 1884-1891]
    topic: "Limits and Derivatives",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If y = x is tangent to the parabola y = ax² + c, and a = 2, then the value of c is:",
    options: [
      "A) 1",
      "B) -1/2",
      "C) 1/8",
      "D) None"
    ],
    correct: 2, // C (Discriminant of 2x² - x + c = 0 must be 0. So 1 - 8c = 0 => c = 1/8) [cite: 1892-1904]
    topic: "Application of Derivatives (Tangents)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If y = x is tangent to the parabola y = ax² + c and (1, 1) is the point of contact, then 'a' is:",
    options: [
      "A) 1/2",
      "B) 1/3",
      "C) 1/4", // Reconstructed logical sequence for options
      "D) 1"
    ],
    correct: 0, // A (Slope y'=2ax. At x=1, slope must be 1 => 2a(1)=1 => a=1/2) [cite: 1930-1936]
    topic: "Application of Derivatives (Tangents)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If y = x is tangent to the parabola y = ax² + c and c = 2, then the point of contact is:",
    options: [
      "A) (3,3)",
      "B) (2,2)",
      "C) (6,6)",
      "D) (4,4)"
    ],
    correct: 3, // D (Using discriminant on ax² - x + 2 = 0 gives a=1/8. Vertex/contact point x = -(-1)/(2a) = 4) [cite: 1937-1942]
    topic: "Application of Derivatives (Tangents)",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "The lengths of the perpendiculars from the points (m², 2m), (mm', m+m') and (m'², 2m') to the line x + y + 1 = 0 are in:",
    options: [
      "A) GP",
      "B) AP",
      "C) HP",
      "D) None"
    ],
    correct: 0, // A (Distances are proportional to (m+1)², (m+1)(m'+1), and (m'+1)². Hence they form a Geometric Progression) [cite: 1943-1951]
    topic: "Straight Lines",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "For non-zero values of sin x and cos x, if |sin x| + |cos x| = |sin x + cos x|, which of the following statements is/are correct?",
    options: [
      "A) x lies in the second Quadrant only",
      "B) x lies in the first Quadrant only",
      "C) x lies in the first or third Quadrant",
      "D) Both (A) and (C)"
    ],
    correct: 2, // C (The equality holds when sin x and cos x have the same sign) [cite: 1952-1961]
    topic: "Trigonometry",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If a, b and c are the greatest values of ¹⁹Cₚ, ²⁰Cₚ and ²¹Cᵣ respectively, then:",
    options: [
      "A) a/10 = b/11 = c/42",
      "B) a/11 = b/22 = c/21",
      "C) a/10 = b/11 = c/21",
      "D) a/11 = b/22 = c/42"
    ],
    correct: 3, // D (a=¹⁹C₉, b=²⁰C₁₀, c=²¹C₁₀. Ratios establish a/11 = b/22 = c/42) [cite: 1968-1973]
    topic: "Binomial Coefficients",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A box contains two white, three black and four red balls. In how many ways can three balls be drawn from the box, if at least one black ball is to be included in the draw?",
    options: [
      "A) 63",
      "B) 62",
      "C) 64",
      "D) 61"
    ],
    correct: 2, // C (Total ways ⁹C₃ - Ways with no black balls ⁶C₃ = 84 - 20 = 64) [cite: 1974-1981]
    topic: "Permutations and Combinations",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If A and B are two events such that P(A) = 2/5, P(B) = 3/5 and P(A ∪ B) = 4/5, then what is the probability of occurrence of A, if event B has already happened?",
    options: [
      "A) 1/2",
      "B) 1/3",
      "C) 1/3", // Corrected visual OCR mapping
      "D) 2/3"
    ],
    correct: 2, // C (P(A∩B) = 1/5. P(A|B) = (1/5)/(3/5) = 1/3) [cite: 1983-1989]
    topic: "Probability",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If the foot of perpendicular from the origin to a straight line is at (3, -4), then the equation of the line is:",
    options: [
      "A) 3x - 4y = 25",
      "B) -3x + 4y = 25",
      "C) -3x - 4y = 25",
      "D) 3x + 4y = 30"
    ],
    correct: 0, // A (Slope of normal is -4/3, line slope is 3/4. Line passing through (3,-4) yields 3x - 4y = 25) [cite: 1990-1996]
    topic: "Straight Lines",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If n(U)=50, n(A)=24, n(B)=30 where U is the universal set, the greatest and least value of n(A ∩ B) respectively are:",
    options: [
      "A) (24, 4)",
      "B) (4, 50)",
      "C) (54, 24)",
      "D) None"
    ],
    correct: 0, // A (Max is min(n(A), n(B)) = 24. Min is max(0, 24+30-50) = 4) [cite: 1997-2003]
    topic: "Sets",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If X and Y are subsets of a universal set U and X ⊂ Y, then which of the following is true?",
    options: [
      "A) Y ⊂ X",
      "B) Y ∩ X = Y",
      "C) X ∩ Y = X",
      "D) None"
    ],
    correct: 2, // C [cite: 2004-2013]
    topic: "Sets",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If a straight line y - x = 2 divides the region x² + y² ≤ 4 into two parts, then the area of the smaller part will be:",
    options: [
      "A) (2π - 3) sq. units",
      "B) (π - 2) sq. units",
      "C) (π + 2) sq. units",
      "D) (2π + 3) sq. units"
    ],
    correct: 1, // B (Line intersects circle at (0,2) and (-2,0). Quarter circle area minus triangle area = π - 2) [cite: 2014-2021]
    topic: "Area Under Curves",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Based on the previous question, the area of the greater part will be:",
    options: [
      "A) (2π + 3) sq. units",
      "B) (3π - 2) sq. units",
      "C) (3π + 2) sq. units",
      "D) (2π - 3) sq. units"
    ],
    correct: 2, // C (Total circle area 4π minus (π - 2) = 3π + 2) [cite: 2022-2030]
    topic: "Area Under Curves",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What will be the domain of the function f(x) = (cos⁻¹x) / [x]?",
    options: [
      "A) [-1, 0) ∪ {1}",
      "B) [-1, 1]",
      "C) [-1, 1)",
      "D) None"
    ],
    correct: 0, // A (cos⁻¹ limits to [-1,1]. [x] denominator excludes interval [0, 1)) [cite: 2031-2041]
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(x) is an even function and f'(x) exists, then f'(e) + f'(-e) is equal to:",
    options: [
      "A) 0",
      "B) >0",
      "C) ≥0",
      "D) <0"
    ],
    correct: 0, // A (Derivative of an even function is an odd function, so f'(x) = -f'(-x)) [cite: 2042-2050]
    topic: "Differential Calculus",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What will be the type of function when an even function is multiplied by an odd function?",
    options: [
      "A) Even function",
      "B) Odd function",
      "C) Neither even nor odd",
      "D) Cannot say"
    ],
    correct: 1, // B [cite: 2051-2057]
    topic: "Functions",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A ladder, 20ft long, leans against a vertical wall. It reaches 20ft below the top of a flagpole. From the foot of the ladder, the angle of elevation to the flag is 60°. What is the height of the flagpole?",
    options: [
      "A) 60m",
      "B) 5m",
      "C) 15m",
      "D) 30m"
    ],
    correct: 3, // D (Using trigonometric heights formula: height works out to 30) [cite: 2058-2068]
    topic: "Heights and Distances",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the height of a cloud observed from a point 10 meters above a lake, where the angle of elevation is 30° and the angle of depression to its reflection is 45°? (Corrected angles for physics viability)",
    options: [
      "A) 10(2 - √3)m",
      "B) 10(1 + √3)m",
      "C) 10(1 - √3)m",
      "D) 10(2 + √3)m"
    ],
    correct: 3, // D (H = h(tan β + tan α)/(tan β - tan α) where h=10, α=30, β=45) [cite: 2069-2075]
    topic: "Heights and Distances",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "A red die and a black die are rolled. Find the probability that the sum of their scores is divisible by 5.",
    options: [
      "A) 7/36",
      "B) 3/6",
      "C) 5/6",
      "D) 1/3"
    ],
    correct: 0, // A (Sums of 5 and 10 have 4 and 3 favorable combinations respectively. Total 7/36) [cite: 2085-2092]
    topic: "Probability",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of ∫[-1 to 1] (|x| / x) dx:",
    options: [
      "A) 4",
      "B) 1",
      "C) 0",
      "D) None"
    ],
    correct: 2, // C (The function is odd, making the definite integral symmetric around 0) [cite: 2093-2097]
    topic: "Definite Integrals",
    year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of ∫[0 to π/2] cos⁴x dx:",
    options: [
      "A) 3π/6",
      "B) 3π/16",
      "C) 5π/16",
      "D) 3π/10"
    ],
    correct: 1, // B (Using Wallis' integral formula: (3/4)*(1/2)*(π/2) = 3π/16) [cite: 2098-2104]
    topic: "Definite Integrals",
    year: "NDA-2024 (Mock)"
  }

];

const QUESTION_BANK_15 = [

  {
    q: "How many 5-digit telephone numbers can be constructed using the digits 0 to 9, if each number starts with 67 and no digit appears more than once?",
    options: ["A) 180", "B) 336", "C) 320", "D) 360"],
    correct: 1,
    topic: "Permutations and Combinations",
    year: "NDA-2024"
  },
  {
    q: "The number of ways in which 10 candidates A₁, A₂... A₁₀ can be ranked so that A₁ is always above A₂, is?",
    options: ["A) 11!", "B) 5!", "C) 10!", "D) 10!/2"],
    correct: 3,
    topic: "Permutations and Combinations",
    year: "NDA-2024"
  },
  {
    q: "What is the sum of coefficients in the expansion of (x+3)⁵?",
    options: ["A) 128", "B) 1024", "C) 512", "D) 256"],
    correct: 1,
    topic: "Binomial Theorem",
    year: "NDA-2024"
  },
  {
    q: "Let f(x) = x/3 + 3/x, x ∈ R - {0} then f(x) is increasing on?",
    options: ["A) (-∞, -3)", "B) (-∞, -3) ∪ (3, ∞)", "C) (3, ∞)", "D) (-3, 0) ∪ (0, 3)"],
    correct: 1,
    topic: "Application of Derivatives",
    year: "NDA-2024"
  },
  {
    q: "If a variable tangent to the curve x²y = c³ makes intercepts a, b on X and Y-axes respectively, then the value of a²b is?",
    options: ["A) 27c³", "B) (4/27)c³", "C) (27/4)c³", "D) (4/9)c³"],
    correct: 2,
    topic: "Application of Derivatives",
    year: "NDA-2024"
  },
  {
    q: "The maximum value of the function f(x) = x³ + 2x² - 4x + 6 exists at?",
    options: ["A) x = -2", "B) x = 1", "C) x = 2", "D) x = -1"],
    correct: 0,
    topic: "Maxima and Minima",
    year: "NDA-2024"
  },
  {
    q: "What is the domain of the function f(x) = (x-1)/(x+1)?",
    options: ["A) (-1, 1)", "B) (-1, ∞)", "C) (-∞, 1)", "D) (-∞, -1) ∪ (-1, ∞)"],
    correct: 3,
    topic: "Functions",
    year: "NDA-2024"
  },
  {
    q: "If f(x) = cos[π²]x + cos[-π²]x, where [x] stands for the greatest integer function then f(-π/2) is?",
    options: ["A) -2", "B) -1", "C) 1", "D) 2"],
    correct: 1,
    topic: "Functions",
    year: "NDA-2024"
  },
  {
    q: "Consider f(x) = x² for x>2 and 3x-2 for x≤2. Which one of the following is correct?",
    options: ["A) Derivable but not continuous at x=2", "B) Continuous but not derivable at x=2", "C) Neither continuous nor derivable", "D) Continuous as well as derivable"],
    correct: 1,
    topic: "Limits and Continuity",
    year: "NDA-2024"
  },
  {
    q: "The function f(x) = x cosec x is?",
    options: ["A) Continuous for all x", "B) Discontinuous everywhere", "C) Continuous for all x = nπ", "D) Continuous for all x except x = nπ"],
    correct: 3,
    topic: "Limits and Continuity",
    year: "NDA-2024"
  },
  {
    q: "The locus of the points of trisection of the double ordinates of a parabola is a?",
    options: ["A) Parabola", "B) Straight line", "C) Circle", "D) Pair of lines"],
    correct: 0,
    topic: "Conic Sections (Parabola)",
    year: "NDA-2024"
  },
  {
    q: "If O is origin and R is a variable point on y² = 4x then find the equation of the locus of the mid-point of the line segment OR.",
    options: ["A) x² = -2y", "B) x² = 2y", "C) y² = 2x", "D) y² = -2x"],
    correct: 2,
    topic: "Conic Sections (Parabola)",
    year: "NDA-2024"
  },
  {
    q: "Which one of the following two different vectors are anti-parallel?",
    options: ["A) a = i - 2j - 2k, b = 3i - 6j - 5k", "B) a = 3i - 2j - 2k, b = -i + 6j - 5k", "C) a = i - 2j - 2k, b = 3i - 6j + 5k", "D) a = i - 2j - 2k, b = -3i + 6j + 6k"],
    correct: 3,
    topic: "Vector Algebra",
    year: "NDA-2024"
  },
  {
    q: "Consider f(x) = sgn(x² - (m-3)x + m). If y = f(x) has exactly three points of discontinuity in (1,2) then the set of values of m is?",
    options: ["A) (9, ∞)", "B) (-∞, 1)", "C) (5, 7)", "D) None of these"],
    correct: 0,
    topic: "Functions",
    year: "NDA-2024"
  },
  {
    q: "If y = f(x) has exactly two points of discontinuity in (1,2) then the set of integral values of m is?",
    options: ["A) (10, ∞)", "B) (-∞, 1)", "C) Ø", "D) None of these"],
    correct: 2,
    topic: "Functions",
    year: "NDA-2024"
  },
  {
    q: "The interior angle of a regular polygon measures 150°. Then the number of diagonals of the polygon will be?",
    options: ["A) 52", "B) 54", "C) 50", "D) 56"],
    correct: 1,
    topic: "Geometry",
    year: "NDA-2024"
  },
  {
    q: "A four digit number is formed with the help of digits 1,2,3,4,5,6,7. Find how many ways these are divisible by 25.",
    options: ["A) 45", "B) 40", "C) 55", "D) 60"],
    correct: 1,
    topic: "Permutations and Combinations",
    year: "NDA-2024"
  },
  {
    q: "All letters of the word 'EAMCOT' are arranged. The number of such arrangements in which no two vowels are adjacent to each other will be?",
    options: ["A) 360", "B) 144", "C) 72", "D) 54"],
    correct: 1,
    topic: "Permutations and Combinations",
    year: "NDA-2024"
  },
  {
    q: "Man X has 7 friends (4 ladies, 3 men). Wife Y has 7 friends (3 ladies, 4 men). Total ways to throw a party inviting 3 ladies and 3 men so that 3 friends of each are invited?",
    options: ["A) 484", "B) 485", "C) 468", "D) 469"],
    correct: 1,
    topic: "Permutations and Combinations",
    year: "NDA-2024"
  },
  {
    q: "The set S = {1, 2, ... 12} to be partitioned into three sets A, B, C of equal size such that A∪B∪C=S and intersections are empty. Ways to partition S?",
    options: ["A) 12! / (3!(4!)³)", "B) 12! / (3!(3!)³)", "C) 12! / (4!)³", "D) 12! / (3!)³"],
    correct: 0,
    topic: "Permutations and Combinations",
    year: "NDA-2024"
  },
  {
    q: "Find the value of r if: P(10, r+1) : P(11, r) = 30 : 11",
    options: ["A) 8", "B) 16", "C) 9", "D) 5"],
    correct: 3,
    topic: "Permutations and Combinations",
    year: "NDA-2024"
  },
  {
    q: "Consider a hyperbola xy = 4 and a line y + 2x = 4. Tangent at any point P intersects coordinate axes at A and B. The locus of the midpoint of AB is:",
    options: ["A) Ellipse, e=1/√2", "B) Ellipse, e=1/√3", "C) Hyperbola, e=√2", "D) A circle"],
    correct: 2,
    topic: "Conic Sections",
    year: "NDA-2024"
  },
  {
    q: "The shortest distance between the line y + 2x = 4 and hyperbola xy = 4 is?",
    options: ["A) 8√2 / √5", "B) 4(√2 - 1) / √5", "C) 2√2 / √5", "D) 4(√2 + 1) / √5"],
    correct: 1,
    topic: "Coordinate Geometry",
    year: "NDA-2024"
  },
  {
    q: "If m parallel lines in a plane are intersected by n parallel lines, the number of parallelograms formed is:",
    options: ["A) 2m(m-1)2n(n-1)/4", "B) m(m-1)n(n-1)/4", "C) m(m-1)n(n-1)/2", "D) m(m-1)²n(n-1)/5"],
    correct: 1,
    topic: "Permutations and Combinations",
    year: "NDA-2024"
  },
  {
    q: "Write the set in roster form: F = {x : x⁴ - 5x² + 6 = 0, x ∈ R}",
    options: ["A) {√2, -√2, √3, -√3}", "B) {√2, -√2, -√3, -√3}", "C) {√2, -2√2, -√3, -2√3}", "D) {2√2, -3√2, 4√3, -√3}"],
    correct: 0,
    topic: "Sets",
    year: "NDA-2024"
  },
  {
    q: "A differential function satisfies f(x) = ∫(0 to x) (f(t)cos t - cos(t-x)) dt. Which is correct?",
    options: ["A) dy/dx - y cos x = -cos x", "B) dy/dx + y cos x = -cos x", "C) dy/dx - y cos x = sin x", "D) dy/dx + y cos x = -x sin x"],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-2024"
  },
  {
    q: "Regarding the function from the previous question, which is NOT true?",
    options: ["A) f'(0) = 1", "B) f''(π/2) = e", "C) f'(0) = -1", "D) None of these"],
    correct: 0,
    topic: "Differential Equations",
    year: "NDA-2024"
  },
  {
    q: "If n(U)=80, n(P)=40, n(Q)=28, n(P∩Q)=12, n(P∩R)=10, R⊂P and R is disjoint with Q, find n((Q∪R)').",
    options: ["A) 35", "B) 55", "C) 30", "D) 42"],
    correct: 3,
    topic: "Sets",
    year: "NDA-2024"
  },
  {
    q: "If R is the set of all real numbers, what does R × R represent?",
    options: ["A) Points in XY plane except (0,0)", "B) Set of all points in XY plane", "C) Points in XYZ plane except (0,0)", "D) Set of all points in XYZ plane"],
    correct: 1,
    topic: "Sets & Relations",
    year: "NDA-2024"
  },
  {
    q: "What will be the domain of function f(x) = 3/(4-x²) + log₁₀(x³-x)?",
    options: ["A) (-1, 0) ∪ (1, ∞)", "B) (-1, 0) ∪ [1, 2) ∪ (2, ∞)", "C) (-1, 0) ∪ (1, 2)", "D) (-1, 0) ∪ (1, 2) ∪ (2, ∞)"],
    correct: 3,
    topic: "Functions",
    year: "NDA-2024"
  },
  {
    q: "A ray L: (x-2)/3 = (y-1)/4 = (z-6)/5 strikes P: x+y-2z=3 at B. A(2,1,6) is a point on L whose image about P is A'. Coordinates of A' are?",
    options: ["A) (6, 5, 2)", "B) (6, 5, -2)", "C) (6, -5, 2)", "D) None"],
    correct: 1,
    topic: "3D Geometry",
    year: "NDA-2024"
  },
  {
    q: "From previous, coordinates of B are?",
    options: ["A) (5, 10, 6)", "B) (10, 15, 11)", "C) (-10, -15, -14)", "D) None"],
    correct: 2,
    topic: "3D Geometry",
    year: "NDA-2024"
  },
  {
    q: "If L₁=0 is the reflected ray, then its equation is?",
    options: ["A) (x+10)/4 = (y+15)/4 = (z+14)/3", "B) (x+10)/3 = (y+15)/5 = (z+14)/5", "C) (x+10)/4 = (y+15)/5 = (z+14)/3", "D) None"],
    correct: 2,
    topic: "3D Geometry",
    year: "NDA-2024"
  },
  {
    q: "Convert the radian measure 4 into degree measure:",
    options: ["A) -229° 5' 27\"", "B) 229° 5' 27\"", "C) -221° 6' 27\"", "D) None"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-2024"
  },
  {
    q: "Find value of 3[sin⁴(3π/2 - α) + sin⁴(3π + α)] - 2[sin⁶(π/2 + α) + sin⁶(5π - α)]",
    options: ["A) 2", "B) 1", "C) 3", "D) -1"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-2024"
  },
  {
    q: "Solve: [sin(θ+φ) - 2sin θ + sin(θ-φ)] / [cos(θ+φ) - 2cos θ + cos(θ-φ)]",
    options: ["A) 1", "B) cot θ", "C) tan θ", "D) 0"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-2024"
  },
  {
    q: "Find the value of [sin(π/8) + sin(3π/8) + ... + sin(25π/8)]",
    options: ["A) (√2 + 1) / 2", "B) (√2 + 1) / 2√2", "C) (√2 + 1) / √2", "D) 1"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-2024"
  },
  {
    q: "Find the value of sin(11.25°)",
    options: ["A) √(2+√(2+√2)) / 2", "B) √(2-√(2+√2)) / 2", "C) √(2-√2) / 2", "D) √(2+√2) / 2"],
    correct: 1,
    topic: "Trigonometry",
    year: "NDA-2024"
  },
  {
    q: "Find the value of the expression: (1 - 4 sin 10° sin 70°) / (2 sin 10°)",
    options: ["A) 1", "B) -1", "C) 0", "D) sin 10°"],
    correct: 0,
    topic: "Trigonometry",
    year: "NDA-2024"
  },
  {
    q: "cos²x + 7 = a(2 - sin x) can have real solutions for:",
    options: ["A) All values of a", "B) a ∈ [2, 6]", "C) a ∈ (-∞, 2)", "D) a ∈ (0, ∞)"],
    correct: 1,
    topic: "Trigonometric Equations",
    year: "NDA-2024"
  },
  {
    q: "The most general solution of sec x - 1 = (√2 - 1)tan x is:",
    options: ["A) nπ + π/8", "B) 2nπ + π/4", "C) 2nπ", "D) None"],
    correct: 1,
    topic: "Trigonometric Equations",
    year: "NDA-2024"
  },
  {
    q: "In an A.P., if sum of m terms to n terms is Sₘ/Sₙ = m²/n², then aₘ/aₙ is:",
    options: ["A) (2m-1) / (2n-1)", "B) (2n-1) / (2m-1)", "C) (1-2m) / (2n-1)", "D) None"],
    correct: 0,
    topic: "Sequences and Series",
    year: "NDA-2024"
  },
  {
    q: "If terms of A.P. are natural numbers, S₇/S₁₁ = 6:11, and 7th term is between 130 and 140, the common difference is:",
    options: ["A) 7", "B) 8", "C) 9", "D) None"],
    correct: 2,
    topic: "Sequences and Series",
    year: "NDA-2024"
  },
  {
    q: "Find the complex number Z such that Z = i(Z̅)² and Im(Z) < 0.",
    options: ["A) -√3/2 + 1/2 i", "B) √3/2 + 1/2 i", "C) -i", "D) 1 - i"],
    correct: 0,
    topic: "Complex Numbers",
    year: "NDA-2024"
  },
  {
    q: "A complex number Z has modulus 3. If (Z+t)/(Z-t) is purely imaginary (t ∈ R), a value of t can be:",
    options: ["A) 3", "B) 9", "C) √3", "D) 1/3"],
    correct: 0,
    topic: "Complex Numbers",
    year: "NDA-2024"
  },
  {
    q: "Find product Z₁Z₂, given Z₁ = 6(cos 70° + i sin 70°) and Z₂ = 2(cos 155° + i sin 155°).",
    options: ["A) 6√2 + i6√2", "B) 6√2 - i6√2", "C) -6√2 - i6√2", "D) -4√2 - i4√2"],
    correct: 2,
    topic: "Complex Numbers",
    year: "NDA-2024"
  },
  {
    q: "If ω is cube root of unity, value of sin{((ω¹⁰ + ω²³)π) - π/6} is:",
    options: ["A) 1/√2", "B) -1/√2", "C) -1/2", "D) 1/2"],
    correct: 3,
    topic: "Complex Numbers",
    year: "NDA-2024"
  },
  {
    q: "If x₁, x₂ are roots of x² - x + 1 = 0, find x₁²⁰⁰⁰ + x₂²⁰⁰⁰:",
    options: ["A) 0", "B) -1", "C) (1+√3i)/2", "D) (-1-√3i)/2"],
    correct: 1,
    topic: "Quadratic Equations",
    year: "NDA-2024"
  },
  {
    q: "Determine values of x for which (x² - 5x + 5)^(x² - 2x - 48) = 1:",
    options: ["A) -3, 1, 6, 8", "B) -6, 1, 4, 2", "C) -6, 1, 4, 8", "D) -3, 1, 3, 8"],
    correct: 2,
    topic: "Logarithms & Exponents",
    year: "NDA-2024"
  },
  {
    q: "B takes 16 days less than A to work. Working together they do it in 15 days. How many days for B alone?",
    options: ["A) 24", "B) 2", "C) 3", "D) 3/2"],
    correct: 0,
    topic: "Time and Work",
    year: "NDA-2024"
  },
  {
    q: "For what value of p does 6 lie between roots of x² + 2(p-3)x + 9 = 0?",
    options: ["A) (-∞, -3/4)", "B) [-3/4, ∞)", "C) (-∞, 3/4)", "D) None"],
    correct: 0,
    topic: "Quadratic Equations",
    year: "NDA-2024"
  },
  {
    q: "Number of integer values of α for which x² - 2(4α-1)x + 15α² > (2α+7) ∀ x ∈ R:",
    options: ["A) 0", "B) 1", "C) 2", "D) 3"],
    correct: 1,
    topic: "Quadratic Inequalities",
    year: "NDA-2024"
  },
  {
    q: "p,q are roots of x²-2x+A=0; r,s are roots of x²-18x+B=0. If p<q<r<s are in AP, then (A+B) is:",
    options: ["A) 80", "B) 77", "C) 75", "D) 74"],
    correct: 3,
    topic: "Quadratic Equations",
    year: "NDA-2024"
  },
  {
    q: "Statement 1: nth term of AP 2n³+3n²-4, 2nd order diff is AP. Statement 2: nth term of poly degree m, mth order diff is constant.",
    options: ["A) Both 1 and 2", "B) Only 1", "C) Only 2", "D) Neither"],
    correct: 0,
    topic: "Sequences and Series",
    year: "NDA-2024"
  },
  {
    q: "If three positive unequal quantities a, b, c are in H.P. then:",
    options: ["A) aⁿ + bⁿ > 2cⁿ", "B) aⁿ + cⁿ > 2bⁿ", "C) aⁿ + cⁿ > bⁿ", "D) bⁿ + cⁿ > 2aⁿ"],
    correct: 1,
    topic: "Sequences and Series",
    year: "NDA-2024"
  },
  {
    q: "Edges of solid block are in G.P. Vol = 216, TSA = 252. Length of longest edge is:",
    options: ["A) 12", "B) 11", "C) 13", "D) 14"],
    correct: 0,
    topic: "Sequences and Series",
    year: "NDA-2024"
  },
  {
    q: "Three digits in GP. Sum of right & left exceeds twice middle by 1. Sum of left & middle is 2/3 sum of middle & right. Number is?",
    options: ["A) 460", "B) 467", "C) 469", "D) 468"],
    correct: 2,
    topic: "Sequences and Series",
    year: "NDA-2024"
  },
  {
    q: "Find sum of infinite series: Σ (-1)ⁿ⁻¹(n/5ⁿ)",
    options: ["A) 5/12", "B) 5/24", "C) 5/36", "D) 5/16"],
    correct: 2,
    topic: "Sequences and Series",
    year: "NDA-2024"
  },
  {
    q: "If 1/1⁴ + 1/2⁴ + ... = π⁴/90, then 1/1⁴ + 1/3⁴ + 1/5⁴ ... is:",
    options: ["A) π⁴/96", "B) π⁴/45", "C) 89π⁴/90", "D) None"],
    correct: 0,
    topic: "Sequences and Series",
    year: "NDA-2024"
  },
  {
    q: "Squares Sₙ where side of Sₙ = diagonal of Sₙ₊₁. If side S₁ = 10, least n for area Sₙ < 1cm²?",
    options: ["A) 8", "B) 7", "C) 9", "D) 11"],
    correct: 0,
    topic: "Sequences and Series",
    year: "NDA-2024"
  },
  {
    q: "1: Distinct terms in (1+x)¹⁰ + (1-x)¹⁰ is 22. 2: Terms in (1+x)ⁿ is n+1.",
    options: ["A) Both 1 and 2", "B) Only 2", "C) Neither 1 nor 2", "D) Only 1"],
    correct: 1,
    topic: "Binomial Theorem",
    year: "NDA-2024"
  },
  {
    q: "If coefficients of x⁷ and x⁸ in (2 + x/3)ⁿ are equal, value of n is:",
    options: ["A) 55", "B) 22", "C) 20", "D) 10"],
    correct: 0,
    topic: "Binomial Theorem",
    year: "NDA-2024"
  },
  {
    q: "In binomial expansion of (a-b)⁵, if sum of 2nd and 3rd term is zero, find (a+b)/b.",
    options: ["A) 1", "B) 2", "C) 3", "D) 5"],
    correct: 2,
    topic: "Binomial Theorem",
    year: "NDA-2024"
  },
  {
    q: "A coin is tossed n times. Number of all possible events is:",
    options: ["A) 2^(2ⁿ)", "B) 2²ⁿ", "C) 2³ⁿ", "D) 2⁴ⁿ"],
    correct: 0,
    topic: "Probability",
    year: "NDA-2024"
  },
  {
    q: "P(A)=0.5, P(B)=0.3. A and B mutually exclusive. Probability of neither A nor B:",
    options: ["A) 0.8", "B) 0.15", "C) 0.2", "D) 0.5"],
    correct: 2,
    topic: "Probability",
    year: "NDA-2024"
  },
  {
    q: "P(A∪B) ≥ 3/4 and 1/8 ≤ P(A∩B) ≤ 3/8, then:",
    options: ["A) P(A)+P(B) ≤ 7/8", "B) P(A)-P(B) = 7/8", "C) P(A)+P(B) ≥ 7/8", "D) None"],
    correct: 2,
    topic: "Probability",
    year: "NDA-2024"
  },
  {
    q: "Husband prob = 1/4, Wife prob = 1/3. Probability ONLY one selected:",
    options: ["A) 3/4", "B) 5/12", "C) 7/12", "D) 1/2"],
    correct: 1,
    topic: "Probability",
    year: "NDA-2024"
  },
  {
    q: "Experiment has 10 outcomes. A has 4. For A and B to be independent, outcomes of B must be:",
    options: ["A) 2, 4 or 8", "B) 3, 6 or 9", "C) 4 or 8", "D) 5 or 10"],
    correct: 3,
    topic: "Probability",
    year: "NDA-2024"
  },
  {
    q: "f(x) = k(x + sin x) + k. For what k is f(x) strictly increasing?",
    options: ["A) k > 0", "B) k < 1", "C) k < 0", "D) k > 1"],
    correct: 0,
    topic: "Application of Derivatives",
    year: "NDA-2024"
  },
  {
    q: "If k=2 in f(x) = k(x + sin x) + k, maximum value of f'(x) is?",
    options: ["A) 0", "B) 1", "C) 4", "D) 2"],
    correct: 2,
    topic: "Maxima and Minima",
    year: "NDA-2024"
  },
  {
    q: "Probability of throwing utmost 2 sixes in 6 throws of a single die:",
    options: ["A) (35/18)(5/6)⁴", "B) (5/6)⁴", "C) (70/36)(5/6)⁴", "D) 70/36"],
    correct: 0,
    topic: "Probability Distribution",
    year: "NDA-2024"
  },
  {
    q: "If [2x 3] * [[1, 2], [-3, 0]] * [x, 3]^T = 0, find x.",
    options: ["A) 2, -3/2", "B) 0, -3/2", "C) 1, -3/2", "D) 0, -3/5"],
    correct: 1,
    topic: "Matrices",
    year: "NDA-2024"
  },
  {
    q: "If A = [[1, 2, x], [3, -1, 2]] and B = [y, x, 1]^T such that AB = [6, 8]^T, then:",
    options: ["A) y = 2x", "B) y = -2x", "C) y = x", "D) y = -x"],
    correct: 0,
    topic: "Matrices",
    year: "NDA-2024"
  },
  {
    q: "Find the determinant of [[y+z, z, y], [z, z+x, x], [y, x, x+y]]",
    options: ["A) xyz", "B) 4y", "C) 4xy", "D) 4xyz"],
    correct: 3,
    topic: "Determinants",
    year: "NDA-2024"
  },
  {
    q: "If p,q,r satisfy [p, q, r] * [[3, 4, 1], [3, 2, 3], [2, 0, 2]] = [3, 0, 1], then 2p+q-r is:",
    options: ["A) -1", "B) -3", "C) 4", "D) 2"],
    correct: 1,
    topic: "Matrices",
    year: "NDA-2024"
  },
  {
    q: "Maximum value of determinant of [[1, 1, 1], [1, 1+sin x, 1], [1, 1, 1+cos x]]",
    options: ["A) 1/2", "B) 1/5", "C) 1", "D) 2"],
    correct: 0,
    topic: "Determinants",
    year: "NDA-2024"
  },
  {
    q: "If A is 3x3 invertible: 1. kA is invertible 2. (kA)⁻¹ = (1/k)A⁻¹",
    options: ["A) Both 1 and 2", "B) Only 1", "C) Only 2", "D) Both wrong"],
    correct: 0,
    topic: "Matrices",
    year: "NDA-2024"
  },
  {
    q: "Find x, y if [[x+3y, y], [7-x, 4]] = [[4, -1], [0, 4]]",
    options: ["A) 7, 1", "B) 7, -1", "C) 1, -7", "D) -1, 7"],
    correct: 1,
    topic: "Matrices",
    year: "NDA-2024"
  },
  {
    q: "Find X if X + [[2, 5], [3, -1]] = [[3, 4], [2, 0]]",
    options: ["A) [[2, -1], [-1, 2]]", "B) [[1, -1], [-1, 1]]", "C) [[2, 0], [0, 2]]", "D) [[1, 0], [0, 1]]"],
    correct: 1,
    topic: "Matrices",
    year: "NDA-2024"
  },
  {
    q: "Find x if [x, -5, -1] * [[1, 0, 2], [0, 2, 1], [2, 0, 3]] * [x, 4, 1]^T = 0",
    options: ["A) ±4√3", "B) 4√3", "C) -4√3", "D) None"],
    correct: 0,
    topic: "Matrices",
    year: "NDA-2024"
  },
  {
    q: "Value of a if (a, 2a) lies inside triangle A(0,2), B(2,0), C(4,4)?",
    options: ["A) a ∈ (2/3, 1)", "B) a ∈ (1/3, 2/3)", "C) a ∈ (1/3, 1)", "D) None"],
    correct: 0,
    topic: "Coordinate Geometry",
    year: "NDA-2024"
  },
  {
    q: "Angle perpendicular with x-axis and length of perp from (0,0) to 2x+3y+5=0:",
    options: ["A) tan α=-3/2, p=5/√13", "B) tan α=3/2, p=5/√13", "C) tan α=5/2, p=5/√13", "D) tan α=-3/2, p=78/√13"],
    correct: 1,
    topic: "Straight Lines",
    year: "NDA-2024"
  },
  {
    q: "Lines 2x-3y=1 and x+2y+3=0 divide plane. If y=mx+3 is concurrent, find m.",
    options: ["A) m=2", "B) m=-2", "C) m=5", "D) m=4"],
    correct: 3,
    topic: "Straight Lines",
    year: "NDA-2024"
  },
  {
    q: "Line has slope m, y-intercept 4. Distance between origin and line is:",
    options: ["A) 4/√(m²-1)", "B) √(1-m²)", "C) 4/√(m²+1)", "D) 4m/√(m²-1)"],
    correct: 2,
    topic: "Straight Lines",
    year: "NDA-2024"
  },
  {
    q: "Random variable X probabilities: k, 2k, 2k, 3k, k², 2k², 7k²+k. Value of k:",
    options: ["A) 2/10", "B) -1", "C) 1/20", "D) 1/10"],
    correct: 3,
    topic: "Probability",
    year: "NDA-2024"
  },
  {
    q: "Using previous distribution, P(0 < X < 3) is:",
    options: ["A) 3/10", "B) -1", "C) 2/10", "D) 6/10"],
    correct: 0,
    topic: "Probability",
    year: "NDA-2024"
  },
  {
    q: "Locus of point equidistant from (m+n, n-m) and (m-n, n+m):",
    options: ["A) mx = ny", "B) nx = -my", "C) nx = my", "D) mx = -ny"],
    correct: 2,
    topic: "Coordinate Geometry",
    year: "NDA-2024"
  },
  {
    q: "Circle x²+y²=a², h²+k²-a²<0. Line hx+ky=a² is:",
    options: ["A) Polar line of (h,k)", "B) Polar line of (0,0)", "C) Tangent from (h,k)", "D) None"],
    correct: 0,
    topic: "Circles",
    year: "NDA-2024"
  },
  {
    q: "Point where circles x²+y²-10x+4y-20=0 and x²+y²+14x-6y+22=0 touch:",
    options: ["A) (-19/13, -9/13)", "B) (-19/13, 9/13)", "C) (19/13, -9/13)", "D) (-19/13, -9/13)"],
    correct: 1,
    topic: "Circles",
    year: "NDA-2024"
  },
  {
    q: "If x² + 2xy + y³ = 42 then dy/dx is:",
    options: ["A) -2(x+y)/(2x+3y²)", "B) -(2x+3y²)/(2x+3y)", "C) -2(x+y)/(2x²+3y)", "D) 2(x²+y²)/(2x+3y²)"],
    correct: 0,
    topic: "Calculus",
    year: "NDA-2024"
  },
  {
    q: "If xʸyˣ = e^(x²), dy/dx at x=1 is:",
    options: ["A) e(1-e)", "B) e²-1", "C) (1-e)/(1+e)", "D) (1+e)/(1-e)"],
    correct: 0,
    topic: "Calculus",
    year: "NDA-2024"
  },
  {
    q: "If f(x) = √(x²+9), lim(x→4) [f(x)-f(4)]/(x-4) is:",
    options: ["A) 5/4", "B) -5/4", "C) 4/5", "D) None"],
    correct: 2,
    topic: "Limits",
    year: "NDA-2024"
  },
  {
    q: "If f is an odd function and lim(x→0) f(x) exists, it equals:",
    options: ["A) 0", "B) -1", "C) 1", "D) Does not exist"],
    correct: 0,
    topic: "Limits",
    year: "NDA-2024"
  },
  {
    q: "lim(x→π/6) [3sin x - √3cos x] / [6x - π] equals:",
    options: ["A) √3", "B) 1/√3", "C) -√3", "D) -1/√3"],
    correct: 1,
    topic: "Limits",
    year: "NDA-2024"
  },
  {
    q: "lim(x→1) [x + x² + ... + xⁿ - n] / [x-1] is:",
    options: ["A) n", "B) (n+1)/2", "C) n(n+1)/2", "D) n(n-1)/2"],
    correct: 2,
    topic: "Limits",
    year: "NDA-2024"
  },
  {
    q: "lim(x→0) [x(2ˣ - 1)] / [1 - cos x] is:",
    options: ["A) log 2", "B) 2 log 2", "C) 1/2 log 2", "D) None"],
    correct: 1,
    topic: "Limits",
    year: "NDA-2024"
  },
  {
    q: "If f(a)=2, f'(a)=1, g(a)=-1, g'(a)=2, find lim(x→a) [g(x)f(a) - g(a)f(x)] / [x-a]:",
    options: ["A) 5", "B) 4", "C) 2", "D) 3"],
    correct: 0,
    topic: "Limits",
    year: "NDA-2024"
  },
  {
    q: "If y=x is tangent to y=ax²+c and a=2, then c is:",
    options: ["A) 1", "B) -1/2", "C) 1/8", "D) None"],
    correct: 2,
    topic: "Tangents",
    year: "NDA-2024"
  },
  {
    q: "If y=x is tangent to y=ax²+c and (1,1) is contact point, then a is:",
    options: ["A) 1/2", "B) 1/3", "C) 1/4", "D) 1"],
    correct: 0,
    topic: "Tangents",
    year: "NDA-2024"
  },
  {
    q: "If y=x is tangent to y=ax²+c and c=2, contact point is:",
    options: ["A) (3,3)", "B) (2,2)", "C) (6,6)", "D) (4,4)"],
    correct: 3,
    topic: "Tangents",
    year: "NDA-2024"
  },
  {
    q: "Lengths of perpendiculars from (m², 2m), (mm', m+m'), (m'², 2m') to x+y+1=0 are in:",
    options: ["A) GP", "B) AP", "C) HP", "D) None"],
    correct: 0,
    topic: "Straight Lines",
    year: "NDA-2024"
  },
  {
    q: "If |sin x| + |cos x| = |sin x + cos x| for non-zero values, x lies in:",
    options: ["A) 2nd Quadrant", "B) 1st Quadrant", "C) 1st or 3rd Quadrant", "D) Both A and C"],
    correct: 2,
    topic: "Trigonometry",
    year: "NDA-2024"
  },
  {
    q: "Solution to inequality y - 5[x] - 2 < 0 (Assumed bounded integer form):",
    options: ["A) x ∈ [-2, 2)", "B) x ∈ ∅", "C) x ∈ (-2, 2)", "D) x ∈ [-2, ∞)"],
    correct: 1,
    topic: "Inequalities",
    year: "NDA-2024"
  },
  {
    q: "If a, b, c are greatest values of ¹⁹Cₚ, ²⁰Cₚ, ²¹Cᵣ, then:",
    options: ["A) a/10=b/11=c/42", "B) a/11=b/22=c/21", "C) a/10=b/11=c/21", "D) a/11=b/22=c/42"],
    correct: 3,
    topic: "Combinatorics",
    year: "NDA-2024"
  },
  {
    q: "Box has 2 white, 3 black, 4 red balls. Draw 3 with at least 1 black ball:",
    options: ["A) 63", "B) 62", "C) 64", "D) 61"],
    correct: 2,
    topic: "Combinatorics",
    year: "NDA-2024"
  },
  {
    q: "P(A)=2/5, P(B)=3/5, P(A∪B)=4/5. P(A occurs | B has happened):",
    options: ["A) 1/2", "B) 1/3", "C) 1/3", "D) 2/3"],
    correct: 2,
    topic: "Probability",
    year: "NDA-2024"
  },
  {
    q: "Foot of perpendicular from origin to line is (3, -4). Line equation:",
    options: ["A) 3x - 4y = 25", "B) -3x + 4y = 25", "C) -3x - 4y = 25", "D) 3x + 4y = 30"],
    correct: 0,
    topic: "Straight Lines",
    year: "NDA-2024"
  },
  {
    q: "n(U)=50, n(A)=24, n(B)=30. Greatest and least value of n(A∩B):",
    options: ["A) (24, 4)", "B) (4, 50)", "C) (54, 24)", "D) None"],
    correct: 0,
    topic: "Sets",
    year: "NDA-2024"
  },
  {
    q: "If X and Y are subsets of U and X ⊂ Y, which is true?",
    options: ["A) Y ⊂ X", "B) Y ∩ X = Y", "C) X ∩ Y = X", "D) None"],
    correct: 2,
    topic: "Sets",
    year: "NDA-2024"
  },
  {
    q: "If y-x=2 divides x²+y²≤4, area of smaller part is:",
    options: ["A) (2π-3)", "B) (π-2)", "C) (π+2)", "D) (2π+3)"],
    correct: 1,
    topic: "Area under curves",
    year: "NDA-2024"
  },
  {
    q: "Area of the greater part from previous question is:",
    options: ["A) (2π+3)", "B) (3π-2)", "C) (3π+2)", "D) (2π-3)"],
    correct: 2,
    topic: "Area under curves",
    year: "NDA-2024"
  },
  {
    q: "Domain of f(x) = (cos⁻¹x) / [x]:",
    options: ["A) [-1, 0) ∪ {1}", "B) [-1, 1]", "C) [-1, 1)", "D) None"],
    correct: 0,
    topic: "Functions",
    year: "NDA-2024"
  },
  {
    q: "If f(x) is even and f'(x) exists, f'(e) + f'(-e) is:",
    options: ["A) 0", "B) >0", "C) ≥0", "D) <0"],
    correct: 0,
    topic: "Calculus",
    year: "NDA-2024"
  },
  {
    q: "Type of function when even is multiplied by odd:",
    options: ["A) Even", "B) Odd", "C) Neither", "D) Cannot say"],
    correct: 1,
    topic: "Functions",
    year: "NDA-2024"
  },
  {
    q: "20ft ladder leans on wall 20ft below flagpole. Elevation from foot is 60°. Flagpole height?",
    options: ["A) 60m", "B) 5m", "C) 15m", "D) 30m"],
    correct: 3,
    topic: "Heights and Distances",
    year: "NDA-2024"
  },
  {
    q: "Cloud height 10m above lake, elevation 45°, depression to reflection 30°:",
    options: ["A) 10(2-√3)m", "B) 10(1+√3)m", "C) 10(1-√3)m", "D) 10(2+√3)m"],
    correct: 3,
    topic: "Heights and Distances",
    year: "NDA-2024"
  },
  {
    q: "Random variable X distribution... P(0 < X < 3) (Repeated Context)?",
    options: ["A) (1/10, 3/10)", "B) (7/10, 3/10)", "C) (1/10, 3)", "D) None"],
    correct: 0,
    topic: "Probability",
    year: "NDA-2024"
  },
  {
    q: "Red die and black die rolled. Probability sum is divisible by 5:",
    options: ["A) 7/36", "B) 3/6", "C) 5/6", "D) 1/3"],
    correct: 0,
    topic: "Probability",
    year: "NDA-2024"
  },
  {
    q: "Evaluate ∫[-1 to 1] (|x| / x) dx:",
    options: ["A) 4", "B) 1", "C) 0", "D) None"],
    correct: 2,
    topic: "Definite Integrals",
    year: "NDA-2024"
  },
  {
    q: "Evaluate ∫[0 to π/2] cos⁴x dx:",
    options: ["A) 3π/6", "B) 3π/16", "C) 5π/16", "D) 3π/10"],
    correct: 1,
    topic: "Definite Integrals",
    year: "NDA-2024"
  }
];

const QUESTION_BANK_16 = [
  // ----- PART 1 (Q1 - Q40) -----
  {
    q: "If tan θ − cot θ = m and tan θ + cot θ = n then the value of (sin θ − n cos θ) / (sin θ − m cos θ) is?",
    options: ["A) 1", "B) -1", "C) 0", "D) 2"],
    correct: 1, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If sin(θ + α) = a and sin(θ + β) = b then the value of cos 2(α − β) − 4ab cos(α − β) is?",
    options: ["A) 2a² − 2b² − 1", "B) 1 − 2a² − 2b²", "C) 1 − a² − b²", "D) a² − b² − 1"],
    correct: 1, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If 2 sin x − 2√3 cos x − √3 tan x + 3 = 0 on [0, 2π] then the solution for x will be?",
    options: ["A) 5π/6, 2π/3, 11π/6, 4π/3", "B) π/6, π/3, π/6, 2π/3", "C) π/6, π/3, 11π/6, 4π/3", "D) None of these"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If cot⁻¹(−cot(5x)) = tan⁻¹(cot x) for 0 < x < π/12, then x is?",
    options: ["A) π/12", "B) π/5", "C) π/6", "D) None of these"],
    correct: 0, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "The angle of elevation of the sun, when the length of the shadow of a tree is √3 times the height of the tree is?",
    options: ["A) 30°", "B) 60°", "C) 45°", "D) 15°"],
    correct: 0, topic: "Heights and Distances", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let S be an equivalence relation on a finite set A having n elements. Then the number of ordered pairs in S is?",
    options: ["A) Less than n", "B) Less than or equal to n", "C) Greater than or equal to n", "D) None of these"],
    correct: 2, topic: "Sets & Relations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let S be the set of all real numbers. Then the relation R = {(x,y) : 1 + xy > 0} on S is?",
    options: ["A) Reflexive and symmetric but not transitive", "B) Reflexive and transitive but not symmetric", "C) Symmetric, transitive but not reflexive", "D) Reflexive, transitive and symmetric"],
    correct: 0, topic: "Sets & Relations", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the pth, qth and rth terms of an A.P. are a, b and c respectively, then the value of (q−r)a + (r−p)b + (p−q)c is?",
    options: ["A) 1", "B) 2", "C) -1", "D) 0"],
    correct: 3, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If x, y, z are in G.P and aˣ = bʸ = cᶻ, then the correct relation is?",
    options: ["A) log_c a = log_a b", "B) log_b a = log_b b", "C) log_a b = log_c b", "D) log_b a = log_c b"],
    correct: 3, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a, b, c are in H.P then a/(b+c), b/(c+a), c/(a+b) will be in?",
    options: ["A) A.P", "B) G.P", "C) H.P", "D) None of these"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a₁, a₂, a₃, a₄, a₅ are in H.P, then a₁a₂ + a₂a₃ + a₃a₄ + a₄a₅ is equal to?",
    options: ["A) 2a₁a₅", "B) 3a₁a₅", "C) 4a₁a₅", "D) 6a₁a₅"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If (a+ib)⁵ = (x+iy) then (b+ia)⁵ is equal to?",
    options: ["A) y+ix", "B) x-iy", "C) y-ix", "D) -iy-x"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "If Z = 1 + i(tan x) where π < x < 3π/2 then |z| is equal to?",
    options: ["A) -sec x", "B) sec x", "C) cosec x", "D) None of these"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "The equation z² = z̅ has (where z = x + iy)?",
    options: ["A) No solution", "B) Two solutions", "C) Four solutions", "D) Infinite number of solutions"],
    correct: 2, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "If |z₁ + z₂|² = |z₁|² + |z₂|² then (z₁/z₂) is?",
    options: ["A) Zero or purely imaginary", "B) Purely imaginary", "C) Purely real", "D) None of these"],
    correct: 1, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the area of the triangle on the complex plane formed by the points z, iz, and z+iz is 50 then |z| is?",
    options: ["A) 1", "B) 10", "C) 100", "D) 5"],
    correct: 1, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "(1+ω)(1+ω²)(1+ω⁴)(1+ω⁸)... to 2n factors will be?",
    options: ["A) 0", "B) 1", "C) ω", "D) 2"],
    correct: 1, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let α and β be two roots of the equation x² − 64x + 256 = 0, then the value of (α³/β⁵)^(1/8) + (β³/α⁵)^(1/8) is?",
    options: ["A) 3", "B) 2", "C) 1", "D) 0"],
    correct: 1, topic: "Quadratic Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a class test, the sum of Shefali's marks in Mathematics and English is 30. If she got 2 marks more in math and 3 less in English, the product would be 210. Her marks are?",
    options: ["A) (13,17)", "B) (3,27)", "C) (13,7)", "D) (23,7)"],
    correct: 0, topic: "Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of (1+i)⁵ + (1-i)⁵ where i = √(-1)?",
    options: ["A) -8", "B) 8", "C) 8i", "D) -8i"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a meeting 5 persons are present, the number of handshakes if each person shakes hands with every other is?",
    options: ["A) 10", "B) 90", "C) 120", "D) None of these"],
    correct: 0, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the number of signals that can be sent by 6 flags of different colours taking one or more at a time?",
    options: ["A) 21", "B) 63", "C) 720", "D) 1956"],
    correct: 3, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Statement 1: Ways to form 4-digit numbers divisible by 4 using {1,2,3,4,5,6,7} is 200. Statement 2: A number is divisible by 4 if units place is divisible by 4. Which is correct?",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 0, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the area A₁ between the line y = 4, curve y² = 2x and y-axis.",
    options: ["A) 32", "B) 32/3", "C) 35/3", "D) None of these"],
    correct: 1, topic: "Area Under Curves", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the area A₂ between the line x = 8, curve y² = 2x and below x-axis.",
    options: ["A) 62/3", "B) 61/3", "C) None of these", "D) 64/3"],
    correct: 3, topic: "Area Under Curves", year: "NDA-2024 (Mock)"
  },
  {
    q: "The ratio between A₂ and A₁ (from previous questions) is?",
    options: ["A) 2:1", "B) 1:2", "C) 1:1", "D) None of these"],
    correct: 0, topic: "Area Under Curves", year: "NDA-2024 (Mock)"
  },
  {
    q: "In the expansion of (x³ − 1/x²)ⁿ, the sum of the coefficients of x⁵ and x¹⁰ is 0. What is n equal to?",
    options: ["A) 5", "B) 10", "C) 15", "D) None of these"],
    correct: 2, topic: "Binomial Theorem", year: "NDA-2024 (Mock)"
  },
  {
    q: "Given that C(n,r) : C(n,r+1) = 1:2 and C(n,r+1) : C(n,r+2) = 2:3. What is n equal to?",
    options: ["A) 11", "B) 12", "C) 13", "D) 14"],
    correct: 3, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A and B are square matrices such that A²⁰⁰⁶ = 0 and AB = A + B, then det(B) is equal to?",
    options: ["A) -1", "B) 0", "C) 1", "D) None of these"],
    correct: 1, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A = [[1, -2, -3], [2, 1, -2], [3, 2, 1]] then which of the following is correct?",
    options: ["A) A is symmetric matrix", "B) A is anti-symmetric matrix", "C) A is singular matrix", "D) A is non-singular matrix"],
    correct: 3, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A = [[p, q], [-q, p]] and B = [[r, s], [-s, r]] then?",
    options: ["A) AB = BA", "B) AB ≠ BA", "C) AB = -BA", "D) None of these"],
    correct: 0, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A is a 3x3 invertible matrix, then which is correct? I: For any non-zero scalar k, kA is invertible. II: (kA)⁻¹ = (1/k)A⁻¹.",
    options: ["A) Both I and II are correct", "B) Only I is correct", "C) Only II is correct", "D) Both are wrong"],
    correct: 0, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A and B are 3x3 non-singular matrices such that AA' = A'A and B = A⁻¹A', then BB' is equal to?",
    options: ["A) I + B", "B) I", "C) B⁻¹", "D) (B-I)'"],
    correct: 1, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "The area bounded by the curve y = 2x|x|, x-axis and the coordinates x = -1 and x = 1 is given by?",
    options: ["A) 1", "B) 2", "C) 4/3", "D) 2/3"],
    correct: 2, topic: "Area Under Curves", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a, b, c are non-zero real numbers, then the inverse of the diagonal matrix A = diag(a, b, c) is?",
    options: ["A) diag(a⁻¹, b⁻¹, c⁻¹)", "B) (1/abc) diag(a⁻¹, b⁻¹, c⁻¹)", "C) (1/abc) I", "D) None of these"],
    correct: 0, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A = [[1, 2, 3], [2, 3, 1], [3, 1, 2]] then adj(adj A) is?",
    options: ["A) Matrix multiplied by det(A)", "B) A transpose", "C) det(A)^(n-2) * A => 18 * A", "D) None of these"],
    correct: 2, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A + B + C = 0, find the determinant value containing cos A, cos B, cos C in symmetric blocks.",
    options: ["A) 0", "B) 5", "C) 2", "D) 3"],
    correct: 0, topic: "Determinants", year: "NDA-2024 (Mock)"
  },
  {
    q: "Statement 1: For a singular matrix A, AB = AC implies B = C. Statement 2: If |A| = 0 then A⁻¹ does not exist.",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 1, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let A and B be two symmetric matrices. Statement 1: A(BA) and (AB)A are symmetric. Statement 2: AB is symmetric if multiplication is commutative.",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 2, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a ≠ p, b ≠ q, c ≠ r and determinant [[p, b, c], [a, q, c], [a, b, r]] = 0, then p/(p-a) + q/(q-b) + r/(r-c) is?",
    options: ["A) 3", "B) 1", "C) 2", "D) 5"],
    correct: 2, topic: "Determinants", year: "NDA-2024 (Mock)"
  },

  // ----- PART 2 (Q41 - Q80) -----
  {
    q: "Consider lim(x→0) (4 + sin(2x) + a sin x + b cos x)/x² exists. The value of a is:",
    options: ["A) -2", "B) 4", "C) 5", "D) None"],
    correct: 0, topic: "Limits and Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "The value of b (from previous limit question) is:",
    options: ["A) -2", "B) -4", "C) 3", "D) None"],
    correct: 1, topic: "Limits and Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "The value of the limit itself is:",
    options: ["A) 4", "B) 5", "C) 2", "D) None"],
    correct: 2, topic: "Limits and Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the domain of the function f(x) = x / √(1 - (x-1)²)?",
    options: ["A) (0, 1)", "B) [-1, 1]", "C) (0, 2)", "D) [0, 2]"],
    correct: 2, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Solution of equation √(x² - x - 110) is:",
    options: ["A) (-∞, -10] U [11, ∞)", "B) (-∞, -11] U [-10, ∞)", "C) (-∞, 10] U [-11, ∞)", "D) (-∞, 10] U [11, ∞)"],
    correct: 0, topic: "Algebra & Inequalities", year: "NDA-2024 (Mock)"
  },
  {
    q: "For real numbers x and y, xRy <=> x - y + √2 is an irrational number. Then, the relation R is:",
    options: ["A) Reflective", "B) Symmetric", "C) Transitive", "D) None of these"],
    correct: 0, topic: "Sets & Relations", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f: R → R, g: R → R and g(x) = x + 3 and f(g(x)) = (x + 3)², then what is the value of f(-3)?",
    options: ["A) -9", "B) 0", "C) 9", "D) 3"],
    correct: 2, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Which of the following functions defined from R to R are one-one?",
    options: ["A) f(x) = |x|", "B) f(x) = cos x", "C) f(x) = e^x", "D) f(x) = x²"],
    correct: 2, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let A be a set containing 10 distinct elements. The total number of distinct functions from A to A is:",
    options: ["A) 10!", "B) 10^10", "C) 2^10", "D) 2^10 - 1"],
    correct: 1, topic: "Sets & Relations", year: "NDA-2024 (Mock)"
  },
  {
    q: "The inverse of y = 5^(log x) is:",
    options: ["A) y^(1/log 5)", "B) x log 5", "C) 1 / (x^(log 5))", "D) x^(log 5)"],
    correct: 0, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "lim(x→0) sin(π sin²(tan(sin x))) / x² is equal to:",
    options: ["A) 0", "B) 1/2", "C) π", "D) None of these"],
    correct: 3, topic: "Limits", year: "NDA-2024 (Mock)"
  },
  {
    q: "Function f(x) = -1 (when x < -1), -x (when -1 ≤ x ≤ 1), 1 (when x > 1) is continuous:",
    options: ["A) Only at x = 1", "B) Only at x = -1", "C) At both x = 1 and x = -1", "D) Neither at x = 1 nor at x = -1"],
    correct: 3, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: I. x+x² is continuous at x=0. II. x+cos(1/x) is discontinuous at x=0. III. x²+cos(1/x) is continuous at x=0. Which are correct?",
    options: ["A) I and II only", "B) II and III only", "C) I and III only", "D) I, II and III"],
    correct: 0, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider f(x) = [x], x ∈ (-1,1) where [.] is G.I.F: I. Its derivative is 0 at x=0.5. II. It is continuous at x=0. Which is/are correct?",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 0, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(x) = ax² + b (x < -1) and bx² + ax + 4 (x ≥ -1) is continuous everywhere, then the value of a is:",
    options: ["A) 1", "B) 2", "C) 4", "D) None of these"],
    correct: 1, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "Based on the previous continuity condition (and assuming differentiability at x = -1), the value of b is:",
    options: ["A) 2", "B) 4", "C) 3", "D) None"],
    correct: 2, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the approximate change in surface area of a cube with side x cm caused by increasing the side by 10%.",
    options: ["A) 0.12x² cm²", "B) 1.02x² cm²", "C) 1.2x² cm²", "D) None"],
    correct: 2, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of (log₂₇ 9)(log₁₆ 64) / log₄ √2 ?",
    options: ["A) 1", "B) 2", "C) 4", "D) 8"],
    correct: 2, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "Velocity of telegraphic communication is v = x² ln(1/x) where x is displacement. For maximum velocity x equals to?",
    options: ["A) e^(1/2)", "B) e^(-1/2)", "C) (2e)^(-1)", "D) 2e^(-1/2)"],
    correct: 1, topic: "Maxima and Minima", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let f(x) = x/3 + 3/x, x ∈ R - {0} then f(x) is increasing on:",
    options: ["A) (-∞, -3)", "B) (-∞, -3) U (3, ∞)", "C) (3, ∞)", "D) (-3, 0) U (0, 3)"],
    correct: 1, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "Given Mean x=65, y=67; SD x=5, y=2.5; Correlation r=0.8. The equation of line of regression of y on x is:",
    options: ["A) y - 67 = (2/5)(x - 65)", "B) y - 67 = (1/5)(x - 65)", "C) x - 65 = (2/5)(y - 67)", "D) x - 65 = (1/5)(y - 67)"],
    correct: 0, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "The equation of line of regression of x on y is:",
    options: ["A) x - 65 = (4/5)(y - 67)", "B) x - 67 = (4/5)(y - 65)", "C) x - 65 = (8/5)(y - 67)", "D) x - 67 = (8/5)(y - 65)"],
    correct: 2, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Angle between the both lines of regression is:",
    options: ["A) tan⁻¹(1.8)", "B) tan⁻¹(0.9)", "C) tan⁻¹(0.8)", "D) tan⁻¹(1.6)"],
    correct: 3, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Evaluate ∫[0 to π/2] √cot x / (√tan x + √cot x) dx",
    options: ["A) 3π/4", "B) π/2", "C) π/4", "D) None"],
    correct: 2, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫ dx / sec²(tan⁻¹ x) equal to?",
    options: ["A) sin⁻¹ x + c", "B) tan⁻¹ x + c", "C) sec⁻¹ x + c", "D) cos⁻¹ x + c"],
    correct: 1, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫ dx / (sec x + tan x) equal to?",
    options: ["A) ln(sec x) + ln|sec x + tan x| + c", "B) ln(sec x) - ln|sec x + tan x| + c", "C) sec x tan x - ln|sec x - tan x| + c", "D) ln|sec x + tan x| - ln|sec x| + c"],
    correct: 3, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫ dx / (x(xⁿ + 1)) equal to?",
    options: ["A) (1/n) ln(xⁿ / (xⁿ+1)) + c", "B) ln((xⁿ+1) / xⁿ) + c", "C) ln(xⁿ / (xⁿ+1)) + c", "D) (1/n) ln((xⁿ+1) / xⁿ) + c"],
    correct: 0, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫ dx / (2x² - 2x + 1) equal to?",
    options: ["A) tan⁻¹(2x - 1) / 2", "B) 2 tan⁻¹(2x - 1) + c", "C) tan⁻¹(2x + 1) / 2", "D) tan⁻¹(2x - 1) + c"],
    correct: 3, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "The value of ∫ eˣ / (eˣ + e⁻ˣ) dx is:",
    options: ["A) (1/2) ln(e⁻²ˣ + 1) + c", "B) ln(e²ˣ + 1) + c", "C) (1/2) ln(e²ˣ + 1) + c", "D) ln(e⁻²ˣ + 1) + c"],
    correct: 2, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the degree of the differential equation (1 + dy/dx)⁵ = (d²y/dx²)² ?",
    options: ["A) 1", "B) 2", "C) 4", "D) 8"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "The solution of the differential equation x²(dy/dx) = x² + xy + y² is:",
    options: ["A) tan⁻¹(y/x) + log x = c", "B) tan⁻¹(y/x) = log x + c", "C) tan⁻¹(y/x) = log x + c (Duplicate Option)", "D) tan⁻¹(x/y) = log y + c"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the equation of a curve passing through (1, π/4) if the slope of the tangent at any point P(x,y) is y/x - cos²(y/x):",
    options: ["A) tan(2y/x) = -2 log|x| + 1", "B) tan(y/x) = -log|x| + 1", "C) tan(4y/x) = -4 log|x| + 1", "D) tan(y/x) = -2 log|3x| + 2"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the particular solution of y eʸ dx = (y³ + 2x eʸ) dy given x=0 when y=1:",
    options: ["A) 2x = 4y²(e⁻¹ - e⁻²ʸ)", "B) x = y²(e⁻¹ - e⁻ʸ)", "C) x = 2y²(5e⁻¹ - 3e - 3y)", "D) 7x = 3y²(4e⁻¹ - 7e⁻ʸ)"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "The points A(7,3) and C(0,-4) are two opposite vertices of rhombus ABCD, then the equation of the diagonal BD is:",
    options: ["A) x + y - 3 = 0", "B) x + y + 3 = 0", "C) x + y + 5 = 0", "D) x - y - 3 = 0"],
    correct: 0, topic: "Coordinate Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the equation of a straight line with slope -2 and which intersects X-axis at a distance of 3 units to the left of origin:",
    options: ["A) 2x + y + 6 = 0", "B) 2x + 2y + 6 = 0", "C) 2y + x + 6 = 0", "D) 2x + y + 2 = 0"],
    correct: 0, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a, b, c are in HP, then (a-b)/(b-c) is equal to:",
    options: ["A) a/c", "B) b/c", "C) c/a", "D) None of these"],
    correct: 0, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If one end of the diameter of the circle x² + y² - 4x - 6y + 11 = 0 is (3,4) then find the coordinates of the other end of the diameter:",
    options: ["A) (1,2)", "B) (2,1)", "C) (2,6)", "D) (2,9)"],
    correct: 0, topic: "Circles", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider circles x² + y² - 2x - 2y = 0 and x² + y² = 1. I. Radius of first is twice the second. II. Both pass through origin. Which is/are correct?",
    options: ["A) II only", "B) I only", "C) Both I and II", "D) Neither I nor II"],
    correct: 3, topic: "Circles", year: "NDA-2024 (Mock)"
  },
  {
    q: "How many tangents are parallel to x-axis for the curve y = x² - 4x + 3 ?",
    options: ["A) 1", "B) 2", "C) 3", "D) No tangent is parallel"],
    correct: 0, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of parabola whose vertex is at (0,0) and focus is at (0, -2)?",
    options: ["A) y² + 8x = 0", "B) y² - 8x = 0", "C) x² + 8y = 0", "D) x² - 8y = 0"],
    correct: 2, topic: "Conic Sections (Parabola)", year: "NDA-2024 (Mock)"
  },

  // ----- PART 3 (Q81 - Q120) -----
  {
    q: "What are the equations of the directrices of the ellipse 25x² + 16y² = 400 ?",
    options: ["A) 3x ± 25 = 0", "B) 3y ± 25 = 0", "C) x ± 15 = 0", "D) y ± 25 = 0"],
    correct: 1, topic: "Conic Sections (Ellipse)", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the hyperbola whose directrix is 2x+y=1, focus (1,2) and eccentricity √3 ?",
    options: ["A) 2x² - 7y² + 12xy - 2x + 14y - 22 = 0", "B) x² - y² + 12xy - 2x + 14y - 22 = 0", "C) 7x² - 2y² + 12xy - 2x + 14y - 22 = 0", "D) 2x² - 7y² + 2xy - 2x + 14y - 22 = 0"],
    correct: 2, topic: "Conic Sections (Hyperbola)", year: "NDA-2024 (Mock)"
  },
  {
    q: "A unit vector of the vector joining the points P(2,3,0) and Q(-1,-2,-4) directed from P to Q is:",
    options: ["A) (1/5√2)(-3i - 5j + 4k)", "B) (1/√2)(-3i - 5j - 4k)", "C) (1/5√2)(-3i - 5j - 4k)", "D) None"],
    correct: 2, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider three vectors p=i+j+k, q=2i+4j-k, r=i+j+3k denoting position vectors of non-collinear points. Equation of plane containing them is:",
    options: ["A) 2x - 3y + 1 = 0", "B) x - 3y + 2z = 0", "C) 3x - y + z - 3 = 0", "D) None (3x-y-2=0 natively)"],
    correct: 3, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "The point at which the line joining the points (2, -3, 1) and (3, -4, -5) intersects the plane 2x + y + z = 7 is:",
    options: ["A) (1, 1, 4)", "B) (1, -2, 7)", "C) (-1, 2, 7)", "D) (2, 1, 2)"],
    correct: 1, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Cartesian equation of the line passing through vector i+2j+k in direction of 3i-2j+3k is:",
    options: ["A) (x-1)/3 = (2-y)/2 = (z-1)/3", "B) (x-1)/3 = (y-2)/2 = (z-1)/3", "C) (x-1)/1 = (2-y)/-2 = (z-1)/3", "D) (x+1)/1 = (y+2)/-2 = (z+1)/3"],
    correct: 0, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the equation of locus which is at 5 units distance from the point A(3,-2):",
    options: ["A) x² + y² + 6x - 4y - 12 = 0", "B) x² + y² - 6x + 4y - 12 = 0", "C) x² + y² + 6x - 4y + 12 = 0", "D) x² + y² - 6x - 4y - 12 = 0"],
    correct: 1, topic: "Coordinate Geometry (Circles)", year: "NDA-2024 (Mock)"
  },
  {
    q: "If sin⁻¹x + sin⁻¹y + sin⁻¹z = 3π/2 when -1 ≤ x, y, z ≤ 1, then the value of x²⁰⁰⁰ + y²⁰⁰¹ + z²⁰⁰² is:",
    options: ["A) 1", "B) 2", "C) 3", "D) None"],
    correct: 2, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Using previous condition, the value of x⁴ + y⁴ + z⁴ - 4x²y²z² + 4xyz is:",
    options: ["A) 3", "B) x²z² + y²x²", "C) x³y³", "D) None"],
    correct: 0, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Using previous properties (sin⁻¹x + sin⁻¹y = π condition implies z=-1 context locally), value of (sin⁻¹x + sin⁻¹y) is:",
    options: ["A) xyz", "B) -z", "C) x² + y²", "D) None (π natively)"],
    correct: 3, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "For any two vectors a and b, we always have:",
    options: ["A) |a·b| ≤ |a||b|", "B) |a·b| ≥ |a||b|", "C) |a·b| < |a||b|", "D) None"],
    correct: 0, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "If |a×b| = |a·b|, then acute angle between a and b is:",
    options: ["A) π/3", "B) π/2", "C) π/4", "D) 0"],
    correct: 2, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a = 2i-2j-3k, b = 2i-j+k and c = i+3j-k, then a·(b×c) is equal to:",
    options: ["A) 28", "B) -31", "C) 30", "D) -30"],
    correct: 1, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a = i-j-k, b = 2i-j+k and c = i+2j-2k, then a×(b×c) is equal to:",
    options: ["A) 5j - 5k", "B) 5j + 5k", "C) -5j + 5k", "D) -5j - 5k"],
    correct: 2, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let V = 2i+j-k and W = i+3k. If U is a unit vector, then maximum value of scalar triple product [U V W] is:",
    options: ["A) √39", "B) √59", "C) √51", "D) 36"],
    correct: 1, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "Variance of 20 observations is 5. If each observation is multiplied by 3, the new variance is:",
    options: ["A) 5", "B) 15", "C) 45", "D) 100"],
    correct: 2, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "If r = 0.8 and b_xy = 0.32, then what will be the value of b_yx ?",
    options: ["A) 2", "B) 1", "C) -1", "D) 0.64"],
    correct: 0, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "A die is tossed twice. What is the probability of getting a sum of 10?",
    options: ["A) 1/12", "B) 1/6", "C) 3/12", "D) None"],
    correct: 0, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "X is random odd from {1..7}, Y is random even from {1..7}. Z=X+Y. Probability Z is product of 2 primes is:",
    options: ["A) 0", "B) 1/2", "C) 1/4", "D) None"],
    correct: 3, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Bag B1: 2 red, 3 blue. B2: 4 red, 3 blue. B3: 1 red, 4 blue. Bag chosen randomly, candy picked is red. Prob it came from B2 is:",
    options: ["A) 21/41", "B) 20/41", "C) 23/41", "D) 22/41"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let A and B be events: P(A)=1/3, P(B)=1/6, P(A∩B)=1/12. Then P(B|A) is:",
    options: ["A) 1/4", "B) 3/8", "C) 1/2", "D) None"],
    correct: 0, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Lot of 12 items, 4 defective. 3 drawn one after another. Prob all 3 are non-defective:",
    options: ["A) 11/55", "B) 14/55", "C) 12/55", "D) None"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Coefficients a, b, c of ax²+bx+c=0 obtained by throwing dice 3 times. Prob equation has equal roots is:",
    options: ["A) 1/72", "B) 5/216", "C) 1/36", "D) 1/54"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Students X and Y. P(X qualifies) = 0.05, P(Y qualifies) = 0.10. P(both qualify) = 0.02. Prob ONLY one qualifies is:",
    options: ["A) 0.15", "B) 0.14", "C) 0.12", "D) 0.11"],
    correct: 3, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Binomial distribution: occurrence & non-occurrence equally likely, mean is 8. Number of trials required is:",
    options: ["A) 15", "B) 16", "C) 10", "D) 6"],
    correct: 1, topic: "Probability Distribution", year: "NDA-2024 (Mock)"
  },
  {
    q: "Probability that two randomly selected subsets of {1, 2, 3, 4, 5} have exactly two elements in their intersection is:",
    options: ["A) 65/2⁸", "B) 135/2⁹", "C) 135/2¹⁰", "D) 35/2⁷"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If tan⁻¹ 2, tan⁻¹ 3 are two angles of a triangle, the third angle is:",
    options: ["A) tan⁻¹ 2", "B) tan⁻¹ 4", "C) π/4", "D) π/3"],
    correct: 2, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Set of values of 'x' satisfying (2^(x+2) - 2^(x+3) - 2^(x+4) > 5^(x) - 5^(x+2)) is:",
    options: ["A) (0, ∞)", "B) R", "C) (-2, 2)", "D) (-∞, 0)"],
    correct: 3, topic: "Exponents & Inequalities", year: "NDA-2024 (Mock)"
  },
  {
    q: "If log_a (ab) = x then log_b (ab) is:",
    options: ["A) (x+1)/x", "B) (x-1)/x", "C) x/(x+1)", "D) x/(x-1)"],
    correct: 3, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of √3 cosec 20° - sec 20° ?",
    options: ["A) 1/4", "B) 4", "C) 2", "D) 1"],
    correct: 1, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let sin(A+B)=1 and sin(A-B)=1/2, where A, B ∈ [0, π/2]. What is tan(A+2B)·tan(2A+B) equal to?",
    options: ["A) -1", "B) 0", "C) 1", "D) 2"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Set X: all points within/on x² + y² = 1. Set Y: all points inside/on rectangle x=0, x=1, y=-1, y=1. What is X U Y?",
    options: ["A) {(x, y): x²+y²≤1 or -1≤x≤1 and -1≤y≤1}", "B) {(x, y): x²+y²≤1 or 0≤x≤1 and -1≤y≤1}", "C) {(x, y): x²+y²≤1 and x>0}", "D) None"],
    correct: 1, topic: "Sets & Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of X ∩ Y (from previous context)?",
    options: ["A) {(x,y): x²+y²≤1 and x≥0}", "B) {(x, y): x²+y²≤1 and x>0}", "C) {(x, y): x²+y²≤1 and x<0}", "D) None"],
    correct: 0, topic: "Sets & Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of: (1011)₂ - (0110)₂",
    options: ["A) (101001)₂", "B) (0101)₂", "C) (10101)₂", "D) None"],
    correct: 1, topic: "Binary Arithmetic", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the derivative of x√(a²-x²) + a² sin⁻¹(x/a)?",
    options: ["A) √(a²-x²)", "B) 2√(a²-x²)", "C) √(x²-a²)", "D) 2√(x²-a²)"],
    correct: 1, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the derivative of |x-1| at x=2 ?",
    options: ["A) -1", "B) 0", "C) 1", "D) Derivative does not exist"],
    correct: 2, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "The derivative of ln(x + sin x) with respect to (x + cos x) is:",
    options: ["A) (1+cos x) / ((x+sin x)(1-sin x))", "B) (x+sin x)(1+sin x)", "C) (1-cos x) / ((x-sin x)(1+cos x))", "D) (1+cos x) / ((x-sin x)(1-cos x))"],
    correct: 0, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "Mean X=5, Y=20. SD Y=3. Cov(x,y)=36. Regression equation of X on Y is:",
    options: ["A) X = 4Y - 15", "B) X = 4Y + 4", "C) X = Y + 4", "D) X = 4Y - 75"],
    correct: 3, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "If x is any real number, then x² / (1+x⁴) belongs to which interval?",
    options: ["A) (0, 1)", "B) (0, 1/2]", "C) (0, 1/2)", "D) [0, 1]"],
    correct: 1, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Calculate mean, median, mode for: Goals [0,1,2,3,4,5], Matches [2,4,7,6,8,3]",
    options: ["A) Mean=2, Median=6, Mode=4", "B) Mean=2.77, Median=3, Mode=4", "C) Mean=2.63, Median=3, Mode=4", "D) Mean=4, Median=2, Mode=6"],
    correct: 1, topic: "Statistics", year: "NDA-2024 (Mock)"
  }
];

const QUESTION_BANK_17 = [

  {
    q: "If tan θ − cot θ = m and tan θ + cot θ = n then the value of (sin θ − n cos θ) / (sin θ − m cos θ) is?",
    options: ["A) 1", "B) -1", "C) 0", "D) 2"],
    correct: 1, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If sin(θ + α) = a and sin(θ + β) = b then the value of cos 2(α − β) − 4ab cos(α − β) is?",
    options: ["A) 2a² − 2b² − 1", "B) 1 − 2a² − 2b²", "C) 1 − a² − b²", "D) a² − b² − 1"],
    correct: 1, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If 2 sin x − 2√3 cos x − √3 tan x + 3 = 0 on [0, 2π] then the solution for x will be?",
    options: ["A) 5π/6, 2π/3, 11π/6, 4π/3", "B) π/6, π/3, π/6, 2π/3", "C) π/6, π/3, 11π/6, 4π/3", "D) None of these"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If cot⁻¹(−cot(5x)) = tan⁻¹(cot x) for 0 < x < π/12, then x is?",
    options: ["A) π/12", "B) π/5", "C) π/6", "D) None of these"],
    correct: 0, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "The angle of elevation of the sun, when the length of the shadow of a tree is √3 times the height of the tree is?",
    options: ["A) 30°", "B) 60°", "C) 45°", "D) 15°"],
    correct: 0, topic: "Heights and Distances", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let S be an equivalence relation on a finite set A having n elements. Then the number of ordered pairs in S is?",
    options: ["A) Less than n", "B) Less than or equal to n", "C) Greater than or equal to n", "D) None of these"],
    correct: 2, topic: "Sets & Relations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let S be the set of all real numbers. Then the relation R = {(x,y) : 1 + xy > 0} on S is?",
    options: ["A) Reflexive and symmetric but not transitive", "B) Reflexive and transitive but not symmetric", "C) Symmetric, transitive but not reflexive", "D) Reflexive, transitive and symmetric"],
    correct: 0, topic: "Sets & Relations", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the pth, qth and rth terms of an A.P. are a, b and c respectively, then the value of (q−r)a + (r−p)b + (p−q)c is?",
    options: ["A) 1", "B) 2", "C) -1", "D) 0"],
    correct: 3, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If x, y, z are in G.P and aˣ = bʸ = cᶻ, then the correct relation is?",
    options: ["A) log_c a = log_a b", "B) log_b a = log_b b", "C) log_a b = log_c b", "D) log_b a = log_c b"],
    correct: 3, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a, b, c are in H.P then a/(b+c), b/(c+a), c/(a+b) will be in?",
    options: ["A) A.P", "B) G.P", "C) H.P", "D) None of these"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a₁, a₂, a₃, a₄, a₅ are in H.P, then a₁a₂ + a₂a₃ + a₃a₄ + a₄a₅ is equal to?",
    options: ["A) 2a₁a₅", "B) 3a₁a₅", "C) 4a₁a₅", "D) 6a₁a₅"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If (a+ib)⁵ = (x+iy) then (b+ia)⁵ is equal to?",
    options: ["A) y+ix", "B) x-iy", "C) y-ix", "D) -iy-x"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "If Z = 1 + i(tan x) where π < x < 3π/2 then |z| is equal to?",
    options: ["A) -sec x", "B) sec x", "C) cosec x", "D) None of these"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "The equation z² = z̅ has (where z = x + iy)?",
    options: ["A) No solution", "B) Two solutions", "C) Four solutions", "D) Infinite number of solutions"],
    correct: 2, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "If |z₁ + z₂|² = |z₁|² + |z₂|² then (z₁/z₂) is?",
    options: ["A) Zero or purely imaginary", "B) Purely imaginary", "C) Purely real", "D) None of these"],
    correct: 1, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the area of the triangle on the complex plane formed by the points z, iz, and z+iz is 50 then |z| is?",
    options: ["A) 1", "B) 10", "C) 100", "D) 5"],
    correct: 1, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "(1+ω)(1+ω²)(1+ω⁴)(1+ω⁸)... to 2n factors will be?",
    options: ["A) 0", "B) 1", "C) ω", "D) 2"],
    correct: 1, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let α and β be two roots of the equation x² − 64x + 256 = 0, then the value of (α³/β⁵)^(1/8) + (β³/α⁵)^(1/8) is?",
    options: ["A) 3", "B) 2", "C) 1", "D) 0"],
    correct: 1, topic: "Quadratic Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a class test, the sum of Shefali's marks in Mathematics and English is 30. If she got 2 marks more in math and 3 less in English, the product would be 210. Her marks are?",
    options: ["A) (13,17)", "B) (3,27)", "C) (13,7)", "D) (23,7)"],
    correct: 0, topic: "Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of (1+i)⁵ + (1-i)⁵ where i = √(-1)?",
    options: ["A) -8", "B) 8", "C) 8i", "D) -8i"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a meeting 5 persons are present, the number of handshakes if each person shakes hands with every other is?",
    options: ["A) 10", "B) 90", "C) 120", "D) None of these"],
    correct: 0, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the number of signals that can be sent by 6 flags of different colours taking one or more at a time?",
    options: ["A) 21", "B) 63", "C) 720", "D) 1956"],
    correct: 3, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Statement 1: Ways to form 4-digit numbers divisible by 4 using {1,2,3,4,5,6,7} is 200. Statement 2: A number is divisible by 4 if units place is divisible by 4. Which is correct?",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 0, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the area A₁ between the line y = 4, curve y² = 2x and y-axis.",
    options: ["A) 32", "B) 32/3", "C) 35/3", "D) None of these"],
    correct: 1, topic: "Area Under Curves", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the area A₂ between the line x = 8, curve y² = 2x and below x-axis.",
    options: ["A) 62/3", "B) 61/3", "C) None of these", "D) 64/3"],
    correct: 3, topic: "Area Under Curves", year: "NDA-2024 (Mock)"
  },
  {
    q: "The ratio between A₂ and A₁ (from previous questions) is?",
    options: ["A) 2:1", "B) 1:2", "C) 1:1", "D) None of these"],
    correct: 0, topic: "Area Under Curves", year: "NDA-2024 (Mock)"
  },
  {
    q: "In the expansion of (x³ − 1/x²)ⁿ, the sum of the coefficients of x⁵ and x¹⁰ is 0. What is n equal to?",
    options: ["A) 5", "B) 10", "C) 15", "D) None of these"],
    correct: 2, topic: "Binomial Theorem", year: "NDA-2024 (Mock)"
  },
  {
    q: "Given that C(n,r) : C(n,r+1) = 1:2 and C(n,r+1) : C(n,r+2) = 2:3. What is n equal to?",
    options: ["A) 11", "B) 12", "C) 13", "D) 14"],
    correct: 3, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A and B are square matrices such that A²⁰⁰⁶ = 0 and AB = A + B, then det(B) is equal to?",
    options: ["A) -1", "B) 0", "C) 1", "D) None of these"],
    correct: 1, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A = [[1, -2, -3], [2, 1, -2], [3, 2, 1]] then which of the following is correct?",
    options: ["A) A is symmetric matrix", "B) A is anti-symmetric matrix", "C) A is singular matrix", "D) A is non-singular matrix"],
    correct: 3, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A = [[p, q], [-q, p]] and B = [[r, s], [-s, r]] then?",
    options: ["A) AB = BA", "B) AB ≠ BA", "C) AB = -BA", "D) None of these"],
    correct: 0, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A is a 3x3 invertible matrix, then which is correct? I: For any non-zero scalar k, kA is invertible. II: (kA)⁻¹ = (1/k)A⁻¹.",
    options: ["A) Both I and II are correct", "B) Only I is correct", "C) Only II is correct", "D) Both are wrong"],
    correct: 0, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A and B are 3x3 non-singular matrices such that AA' = A'A and B = A⁻¹A', then BB' is equal to?",
    options: ["A) I + B", "B) I", "C) B⁻¹", "D) (B-I)'"],
    correct: 1, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "The area bounded by the curve y = 2x|x|, x-axis and the coordinates x = -1 and x = 1 is given by?",
    options: ["A) 1", "B) 2", "C) 4/3", "D) 2/3"],
    correct: 2, topic: "Area Under Curves", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a, b, c are non-zero real numbers, then the inverse of the diagonal matrix A = diag(a, b, c) is?",
    options: ["A) diag(a⁻¹, b⁻¹, c⁻¹)", "B) (1/abc) diag(a⁻¹, b⁻¹, c⁻¹)", "C) (1/abc) I", "D) None of these"],
    correct: 0, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A = [[1, 2, 3], [2, 3, 1], [3, 1, 2]] then adj(adj A) is?",
    options: ["A) Matrix multiplied by det(A)", "B) A transpose", "C) det(A)^(n-2) * A => 18 * A", "D) None of these"],
    correct: 2, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A + B + C = 0, find the determinant value containing cos A, cos B, cos C in symmetric blocks.",
    options: ["A) 0", "B) 5", "C) 2", "D) 3"],
    correct: 0, topic: "Determinants", year: "NDA-2024 (Mock)"
  },
  {
    q: "Statement 1: For a singular matrix A, AB = AC implies B = C. Statement 2: If |A| = 0 then A⁻¹ does not exist.",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 1, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let A and B be two symmetric matrices. Statement 1: A(BA) and (AB)A are symmetric. Statement 2: AB is symmetric if multiplication is commutative.",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 2, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a ≠ p, b ≠ q, c ≠ r and determinant [[p, b, c], [a, q, c], [a, b, r]] = 0, then p/(p-a) + q/(q-b) + r/(r-c) is?",
    options: ["A) 3", "B) 1", "C) 2", "D) 5"],
    correct: 2, topic: "Determinants", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider lim(x→0) (4 + sin(2x) + a sin x + b cos x)/x² exists. The value of a is:",
    options: ["A) -2", "B) 4", "C) 5", "D) None"],
    correct: 0, topic: "Limits and Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "The value of b (from previous limit question) is:",
    options: ["A) -2", "B) -4", "C) 3", "D) None"],
    correct: 1, topic: "Limits and Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "The value of the limit itself is:",
    options: ["A) 4", "B) 5", "C) 2", "D) None"],
    correct: 2, topic: "Limits and Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the domain of the function f(x) = x / √(1 - (x-1)²)?",
    options: ["A) (0, 1)", "B) [-1, 1]", "C) (0, 2)", "D) [0, 2]"],
    correct: 2, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Solution of equation √(x² - x - 110) is:",
    options: ["A) (-∞, -10] U [11, ∞)", "B) (-∞, -11] U [-10, ∞)", "C) (-∞, 10] U [-11, ∞)", "D) (-∞, 10] U [11, ∞)"],
    correct: 0, topic: "Algebra & Inequalities", year: "NDA-2024 (Mock)"
  },
  {
    q: "For real numbers x and y, xRy <=> x - y + √2 is an irrational number. Then, the relation R is:",
    options: ["A) Reflective", "B) Symmetric", "C) Transitive", "D) None of these"],
    correct: 0, topic: "Sets & Relations", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f: R → R, g: R → R and g(x) = x + 3 and f(g(x)) = (x + 3)², then what is the value of f(-3)?",
    options: ["A) -9", "B) 0", "C) 9", "D) 3"],
    correct: 2, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Which of the following functions defined from R to R are one-one?",
    options: ["A) f(x) = |x|", "B) f(x) = cos x", "C) f(x) = e^x", "D) f(x) = x²"],
    correct: 2, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let A be a set containing 10 distinct elements. The total number of distinct functions from A to A is:",
    options: ["A) 10!", "B) 10^10", "C) 2^10", "D) 2^10 - 1"],
    correct: 1, topic: "Sets & Relations", year: "NDA-2024 (Mock)"
  },
  {
    q: "The inverse of y = 5^(log x) is:",
    options: ["A) y^(1/log 5)", "B) x log 5", "C) 1 / (x^(log 5))", "D) x^(log 5)"],
    correct: 0, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "lim(x→0) sin(π sin²(tan(sin x))) / x² is equal to:",
    options: ["A) 0", "B) 1/2", "C) π", "D) None of these"],
    correct: 3, topic: "Limits", year: "NDA-2024 (Mock)"
  },
  {
    q: "Function f(x) = -1 (when x < -1), -x (when -1 ≤ x ≤ 1), 1 (when x > 1) is continuous:",
    options: ["A) Only at x = 1", "B) Only at x = -1", "C) At both x = 1 and x = -1", "D) Neither at x = 1 nor at x = -1"],
    correct: 3, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: I. x+x² is continuous at x=0. II. x+cos(1/x) is discontinuous at x=0. III. x²+cos(1/x) is continuous at x=0. Which are correct?",
    options: ["A) I and II only", "B) II and III only", "C) I and III only", "D) I, II and III"],
    correct: 0, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider f(x) = [x], x ∈ (-1,1) where [.] is G.I.F: I. Its derivative is 0 at x=0.5. II. It is continuous at x=0. Which is/are correct?",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 0, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(x) = ax² + b (x < -1) and bx² + ax + 4 (x ≥ -1) is continuous everywhere, then the value of a is:",
    options: ["A) 1", "B) 2", "C) 4", "D) None of these"],
    correct: 1, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "Based on the previous continuity condition (and assuming differentiability at x = -1), the value of b is:",
    options: ["A) 2", "B) 4", "C) 3", "D) None"],
    correct: 2, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the approximate change in surface area of a cube with side x cm caused by increasing the side by 10%.",
    options: ["A) 0.12x² cm²", "B) 1.02x² cm²", "C) 1.2x² cm²", "D) None"],
    correct: 2, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of (log₂₇ 9)(log₁₆ 64) / log₄ √2 ?",
    options: ["A) 1", "B) 2", "C) 4", "D) 8"],
    correct: 2, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "Velocity of telegraphic communication is v = x² ln(1/x) where x is displacement. For maximum velocity x equals to?",
    options: ["A) e^(1/2)", "B) e^(-1/2)", "C) (2e)^(-1)", "D) 2e^(-1/2)"],
    correct: 1, topic: "Maxima and Minima", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let f(x) = x/3 + 3/x, x ∈ R - {0} then f(x) is increasing on:",
    options: ["A) (-∞, -3)", "B) (-∞, -3) U (3, ∞)", "C) (3, ∞)", "D) (-3, 0) U (0, 3)"],
    correct: 1, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "Given Mean x=65, y=67; SD x=5, y=2.5; Correlation r=0.8. The equation of line of regression of y on x is:",
    options: ["A) y - 67 = (2/5)(x - 65)", "B) y - 67 = (1/5)(x - 65)", "C) x - 65 = (2/5)(y - 67)", "D) x - 65 = (1/5)(y - 67)"],
    correct: 0, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "The equation of line of regression of x on y is:",
    options: ["A) x - 65 = (4/5)(y - 67)", "B) x - 67 = (4/5)(y - 65)", "C) x - 65 = (8/5)(y - 67)", "D) x - 67 = (8/5)(y - 65)"],
    correct: 2, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Angle between the both lines of regression is:",
    options: ["A) tan⁻¹(1.8)", "B) tan⁻¹(0.9)", "C) tan⁻¹(0.8)", "D) tan⁻¹(1.6)"],
    correct: 3, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Evaluate ∫[0 to π/2] √cot x / (√tan x + √cot x) dx",
    options: ["A) 3π/4", "B) π/2", "C) π/4", "D) None"],
    correct: 2, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫ dx / sec²(tan⁻¹ x) equal to?",
    options: ["A) sin⁻¹ x + c", "B) tan⁻¹ x + c", "C) sec⁻¹ x + c", "D) cos⁻¹ x + c"],
    correct: 1, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫ dx / (sec x + tan x) equal to?",
    options: ["A) ln(sec x) + ln|sec x + tan x| + c", "B) ln(sec x) - ln|sec x + tan x| + c", "C) sec x tan x - ln|sec x - tan x| + c", "D) ln|sec x + tan x| - ln|sec x| + c"],
    correct: 3, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫ dx / (x(xⁿ + 1)) equal to?",
    options: ["A) (1/n) ln(xⁿ / (xⁿ+1)) + c", "B) ln((xⁿ+1) / xⁿ) + c", "C) ln(xⁿ / (xⁿ+1)) + c", "D) (1/n) ln((xⁿ+1) / xⁿ) + c"],
    correct: 0, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫ dx / (2x² - 2x + 1) equal to?",
    options: ["A) tan⁻¹(2x - 1) / 2", "B) 2 tan⁻¹(2x - 1) + c", "C) tan⁻¹(2x + 1) / 2", "D) tan⁻¹(2x - 1) + c"],
    correct: 3, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "The value of ∫ eˣ / (eˣ + e⁻ˣ) dx is:",
    options: ["A) (1/2) ln(e⁻²ˣ + 1) + c", "B) ln(e²ˣ + 1) + c", "C) (1/2) ln(e²ˣ + 1) + c", "D) ln(e⁻²ˣ + 1) + c"],
    correct: 2, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the degree of the differential equation (1 + dy/dx)⁵ = (d²y/dx²)² ?",
    options: ["A) 1", "B) 2", "C) 4", "D) 8"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "The solution of the differential equation x²(dy/dx) = x² + xy + y² is:",
    options: ["A) tan⁻¹(y/x) + log x = c", "B) tan⁻¹(y/x) = log x + c", "C) tan⁻¹(y/x) = log x + c (Duplicate Option)", "D) tan⁻¹(x/y) = log y + c"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the equation of a curve passing through (1, π/4) if the slope of the tangent at any point P(x,y) is y/x - cos²(y/x):",
    options: ["A) tan(2y/x) = -2 log|x| + 1", "B) tan(y/x) = -log|x| + 1", "C) tan(4y/x) = -4 log|x| + 1", "D) tan(y/x) = -2 log|3x| + 2"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the particular solution of y eʸ dx = (y³ + 2x eʸ) dy given x=0 when y=1:",
    options: ["A) 2x = 4y²(e⁻¹ - e⁻²ʸ)", "B) x = y²(e⁻¹ - e⁻ʸ)", "C) x = 2y²(5e⁻¹ - 3e - 3y)", "D) 7x = 3y²(4e⁻¹ - 7e⁻ʸ)"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "The points A(7,3) and C(0,-4) are two opposite vertices of rhombus ABCD, then the equation of the diagonal BD is:",
    options: ["A) x + y - 3 = 0", "B) x + y + 3 = 0", "C) x + y + 5 = 0", "D) x - y - 3 = 0"],
    correct: 0, topic: "Coordinate Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the equation of a straight line with slope -2 and which intersects X-axis at a distance of 3 units to the left of origin:",
    options: ["A) 2x + y + 6 = 0", "B) 2x + 2y + 6 = 0", "C) 2y + x + 6 = 0", "D) 2x + y + 2 = 0"],
    correct: 0, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a, b, c are in HP, then (a-b)/(b-c) is equal to:",
    options: ["A) a/c", "B) b/c", "C) c/a", "D) None of these"],
    correct: 0, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If one end of the diameter of the circle x² + y² - 4x - 6y + 11 = 0 is (3,4) then find the coordinates of the other end of the diameter:",
    options: ["A) (1,2)", "B) (2,1)", "C) (2,6)", "D) (2,9)"],
    correct: 0, topic: "Circles", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider circles x² + y² - 2x - 2y = 0 and x² + y² = 1. I. Radius of first is twice the second. II. Both pass through origin. Which is/are correct?",
    options: ["A) II only", "B) I only", "C) Both I and II", "D) Neither I nor II"],
    correct: 3, topic: "Circles", year: "NDA-2024 (Mock)"
  },
  {
    q: "How many tangents are parallel to x-axis for the curve y = x² - 4x + 3 ?",
    options: ["A) 1", "B) 2", "C) 3", "D) No tangent is parallel"],
    correct: 0, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of parabola whose vertex is at (0,0) and focus is at (0, -2)?",
    options: ["A) y² + 8x = 0", "B) y² - 8x = 0", "C) x² + 8y = 0", "D) x² - 8y = 0"],
    correct: 2, topic: "Conic Sections (Parabola)", year: "NDA-2024 (Mock)"
  },
  {
    q: "What are the equations of the directrices of the ellipse 25x² + 16y² = 400 ?",
    options: ["A) 3x ± 25 = 0", "B) 3y ± 25 = 0", "C) x ± 15 = 0", "D) y ± 25 = 0"],
    correct: 1, topic: "Conic Sections (Ellipse)", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the hyperbola whose directrix is 2x+y=1, focus (1,2) and eccentricity √3 ?",
    options: ["A) 2x² - 7y² + 12xy - 2x + 14y - 22 = 0", "B) x² - y² + 12xy - 2x + 14y - 22 = 0", "C) 7x² - 2y² + 12xy - 2x + 14y - 22 = 0", "D) 2x² - 7y² + 2xy - 2x + 14y - 22 = 0"],
    correct: 2, topic: "Conic Sections (Hyperbola)", year: "NDA-2024 (Mock)"
  },
  {
    q: "A unit vector of the vector joining the points P(2,3,0) and Q(-1,-2,-4) directed from P to Q is:",
    options: ["A) (1/5√2)(-3i - 5j + 4k)", "B) (1/√2)(-3i - 5j - 4k)", "C) (1/5√2)(-3i - 5j - 4k)", "D) None"],
    correct: 2, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider three vectors p=i+j+k, q=2i+4j-k, r=i+j+3k denoting position vectors of non-collinear points. Equation of plane containing them is:",
    options: ["A) 2x - 3y + 1 = 0", "B) x - 3y + 2z = 0", "C) 3x - y + z - 3 = 0", "D) None (3x-y-2=0 natively)"],
    correct: 3, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "The point at which the line joining the points (2, -3, 1) and (3, -4, -5) intersects the plane 2x + y + z = 7 is:",
    options: ["A) (1, 1, 4)", "B) (1, -2, 7)", "C) (-1, 2, 7)", "D) (2, 1, 2)"],
    correct: 1, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Cartesian equation of the line passing through vector i+2j+k in direction of 3i-2j+3k is:",
    options: ["A) (x-1)/3 = (2-y)/2 = (z-1)/3", "B) (x-1)/3 = (y-2)/2 = (z-1)/3", "C) (x-1)/1 = (2-y)/-2 = (z-1)/3", "D) (x+1)/1 = (y+2)/-2 = (z+1)/3"],
    correct: 0, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the equation of locus which is at 5 units distance from the point A(3,-2):",
    options: ["A) x² + y² + 6x - 4y - 12 = 0", "B) x² + y² - 6x + 4y - 12 = 0", "C) x² + y² + 6x - 4y + 12 = 0", "D) x² + y² - 6x - 4y - 12 = 0"],
    correct: 1, topic: "Coordinate Geometry (Circles)", year: "NDA-2024 (Mock)"
  },
  {
    q: "If sin⁻¹x + sin⁻¹y + sin⁻¹z = 3π/2 when -1 ≤ x, y, z ≤ 1, then the value of x²⁰⁰⁰ + y²⁰⁰¹ + z²⁰⁰² is:",
    options: ["A) 1", "B) 2", "C) 3", "D) None"],
    correct: 2, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Using previous condition, the value of x⁴ + y⁴ + z⁴ - 4x²y²z² + 4xyz is:",
    options: ["A) 3", "B) x²z² + y²x²", "C) x³y³", "D) None"],
    correct: 0, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Using previous properties (sin⁻¹x + sin⁻¹y = π condition implies z=-1 context locally), value of (sin⁻¹x + sin⁻¹y) is:",
    options: ["A) xyz", "B) -z", "C) x² + y²", "D) None (π natively)"],
    correct: 3, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "For any two vectors a and b, we always have:",
    options: ["A) |a·b| ≤ |a||b|", "B) |a·b| ≥ |a||b|", "C) |a·b| < |a||b|", "D) None"],
    correct: 0, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "If |a×b| = |a·b|, then acute angle between a and b is:",
    options: ["A) π/3", "B) π/2", "C) π/4", "D) 0"],
    correct: 2, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a = 2i-2j-3k, b = 2i-j+k and c = i+3j-k, then a·(b×c) is equal to:",
    options: ["A) 28", "B) -31", "C) 30", "D) -30"],
    correct: 1, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a = i-j-k, b = 2i-j+k and c = i+2j-2k, then a×(b×c) is equal to:",
    options: ["A) 5j - 5k", "B) 5j + 5k", "C) -5j + 5k", "D) -5j - 5k"],
    correct: 2, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let V = 2i+j-k and W = i+3k. If U is a unit vector, then maximum value of scalar triple product [U V W] is:",
    options: ["A) √39", "B) √59", "C) √51", "D) 36"],
    correct: 1, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "Variance of 20 observations is 5. If each observation is multiplied by 3, the new variance is:",
    options: ["A) 5", "B) 15", "C) 45", "D) 100"],
    correct: 2, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "If r = 0.8 and b_xy = 0.32, then what will be the value of b_yx ?",
    options: ["A) 2", "B) 1", "C) -1", "D) 0.64"],
    correct: 0, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "A die is tossed twice. What is the probability of getting a sum of 10?",
    options: ["A) 1/12", "B) 1/6", "C) 3/12", "D) None"],
    correct: 0, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "X is random odd from {1..7}, Y is random even from {1..7}. Z=X+Y. Probability Z is product of 2 primes is:",
    options: ["A) 0", "B) 1/2", "C) 1/4", "D) None"],
    correct: 3, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Bag B1: 2 red, 3 blue. B2: 4 red, 3 blue. B3: 1 red, 4 blue. Bag chosen randomly, candy picked is red. Prob it came from B2 is:",
    options: ["A) 21/41", "B) 20/41", "C) 23/41", "D) 22/41"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let A and B be events: P(A)=1/3, P(B)=1/6, P(A∩B)=1/12. Then P(B|A) is:",
    options: ["A) 1/4", "B) 3/8", "C) 1/2", "D) None"],
    correct: 0, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Lot of 12 items, 4 defective. 3 drawn one after another. Prob all 3 are non-defective:",
    options: ["A) 11/55", "B) 14/55", "C) 12/55", "D) None"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Coefficients a, b, c of ax²+bx+c=0 obtained by throwing dice 3 times. Prob equation has equal roots is:",
    options: ["A) 1/72", "B) 5/216", "C) 1/36", "D) 1/54"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Students X and Y. P(X qualifies) = 0.05, P(Y qualifies) = 0.10. P(both qualify) = 0.02. Prob ONLY one qualifies is:",
    options: ["A) 0.15", "B) 0.14", "C) 0.12", "D) 0.11"],
    correct: 3, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Binomial distribution: occurrence & non-occurrence equally likely, mean is 8. Number of trials required is:",
    options: ["A) 15", "B) 16", "C) 10", "D) 6"],
    correct: 1, topic: "Probability Distribution", year: "NDA-2024 (Mock)"
  },
  {
    q: "Probability that two randomly selected subsets of {1, 2, 3, 4, 5} have exactly two elements in their intersection is:",
    options: ["A) 65/2⁸", "B) 135/2⁹", "C) 135/2¹⁰", "D) 35/2⁷"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If tan⁻¹ 2, tan⁻¹ 3 are two angles of a triangle, the third angle is:",
    options: ["A) tan⁻¹ 2", "B) tan⁻¹ 4", "C) π/4", "D) π/3"],
    correct: 2, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Set of values of 'x' satisfying (2^(x+2) - 2^(x+3) - 2^(x+4) > 5^(x) - 5^(x+2)) is:",
    options: ["A) (0, ∞)", "B) R", "C) (-2, 2)", "D) (-∞, 0)"],
    correct: 3, topic: "Exponents & Inequalities", year: "NDA-2024 (Mock)"
  },
  {
    q: "If log_a (ab) = x then log_b (ab) is:",
    options: ["A) (x+1)/x", "B) (x-1)/x", "C) x/(x+1)", "D) x/(x-1)"],
    correct: 3, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of √3 cosec 20° - sec 20° ?",
    options: ["A) 1/4", "B) 4", "C) 2", "D) 1"],
    correct: 1, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let sin(A+B)=1 and sin(A-B)=1/2, where A, B ∈ [0, π/2]. What is tan(A+2B)·tan(2A+B) equal to?",
    options: ["A) -1", "B) 0", "C) 1", "D) 2"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Set X: all points within/on x² + y² = 1. Set Y: all points inside/on rectangle x=0, x=1, y=-1, y=1. What is X U Y?",
    options: ["A) {(x, y): x²+y²≤1 or -1≤x≤1 and -1≤y≤1}", "B) {(x, y): x²+y²≤1 or 0≤x≤1 and -1≤y≤1}", "C) {(x, y): x²+y²≤1 and x>0}", "D) None"],
    correct: 1, topic: "Sets & Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of X ∩ Y (from previous context)?",
    options: ["A) {(x,y): x²+y²≤1 and x≥0}", "B) {(x, y): x²+y²≤1 and x>0}", "C) {(x, y): x²+y²≤1 and x<0}", "D) None"],
    correct: 0, topic: "Sets & Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Find the value of: (1011)₂ - (0110)₂",
    options: ["A) (101001)₂", "B) (0101)₂", "C) (10101)₂", "D) None"],
    correct: 1, topic: "Binary Arithmetic", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the derivative of x√(a²-x²) + a² sin⁻¹(x/a)?",
    options: ["A) √(a²-x²)", "B) 2√(a²-x²)", "C) √(x²-a²)", "D) 2√(x²-a²)"],
    correct: 1, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the derivative of |x-1| at x=2 ?",
    options: ["A) -1", "B) 0", "C) 1", "D) Derivative does not exist"],
    correct: 2, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "The derivative of ln(x + sin x) with respect to (x + cos x) is:",
    options: ["A) (1+cos x) / ((x+sin x)(1-sin x))", "B) (x+sin x)(1+sin x)", "C) (1-cos x) / ((x-sin x)(1+cos x))", "D) (1+cos x) / ((x-sin x)(1-cos x))"],
    correct: 0, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "Mean X=5, Y=20. SD Y=3. Cov(x,y)=36. Regression equation of X on Y is:",
    options: ["A) X = 4Y - 15", "B) X = 4Y + 4", "C) X = Y + 4", "D) X = 4Y - 75"],
    correct: 3, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "If x is any real number, then x² / (1+x⁴) belongs to which interval?",
    options: ["A) (0, 1)", "B) (0, 1/2]", "C) (0, 1/2)", "D) [0, 1]"],
    correct: 1, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Calculate mean, median, mode for: Goals [0,1,2,3,4,5], Matches [2,4,7,6,8,3]",
    options: ["A) Mean=2, Median=6, Mode=4", "B) Mean=2.77, Median=3, Mode=4", "C) Mean=2.63, Median=3, Mode=4", "D) Mean=4, Median=2, Mode=6"],
    correct: 1, topic: "Statistics", year: "NDA-2024 (Mock)"
  }
];
const QUESTION_BANK_18 = [
  {
    q: "If x = 1 - y + y² - y³ + ... up to infinite terms, where |y| < 1 then which one of the following is correct?",
    options: ["A) x = 1 / (1 + y)", "B) x = 1 / (1 - y)", "C) x = y / (1 + y)", "D) x = y / (1 - y)"],
    correct: 0, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If x + log₁₅(1 + 3ˣ) = x log₁₅5 + log₁₅12, where x is an integer, then what is x equal to?",
    options: ["A) -3", "B) 2", "C) 1", "D) 3"],
    correct: 2, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "If n = (2017)! then what is 1/log₂n + 1/log₃n + 1/log₄n + ... + 1/log₂₀₁₇n equal to?",
    options: ["A) 0", "B) 1/n", "C) n/2", "D) 1"],
    correct: 3, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "If x, x-y and x+y are the angles of a triangle (not an equilateral triangle) such that tan(x-y), tan x and tan(x+y) are in GP, then what is x equal to?",
    options: ["A) π/4", "B) π/3", "C) π/6", "D) π/2"],
    correct: 1, topic: "Trigonometry & Progressions", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the plane passing through the points (-2, 6, -6), (-3, 10, -9) and (-5, 0, -6)?",
    options: ["A) 2x - y - 2z = 2", "B) 2x + y + 3z = 3", "C) x + y + z = 63", "D) x - y - z = 3"],
    correct: 0, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫ dx / (2ˣ - 1) equal to?",
    options: ["A) ln(2ˣ - 1) + c", "B) ln(1 - 2⁻ˣ) / ln 2 + c", "C) ln(2⁻ˣ - 1) / (2 ln 2) + c", "D) ln(1 + 2⁻ˣ) / ln 2 + c"],
    correct: 1, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a test in Mathematics, 20% of the students obtained 'first class'. If the data are represented by a Pie-Chart, what is the central angle corresponding to 'first class'?",
    options: ["A) 20°", "B) 36°", "C) 72°", "D) 144°"],
    correct: 2, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "The mean and standard deviation of a set of values are 5 and 2 respectively. If 5 is added to each value, then what is the coefficient of variation for the new set of values?",
    options: ["A) 10", "B) 20", "C) 40", "D) 70"],
    correct: 1, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. P(A' ∪ B) = P(A') + P(B) - P(A' ∩ B) | 2. P(A ∩ B') = P(B) - P(A ∩ B) | 3. P(A ∩ B) = P(B)P(A|B). Which of the above statements are correct?",
    options: ["A) 1 and 2 only", "B) 1 and 3 only", "C) 2 and 3 only", "D) 1, 2 and 3"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the correlation coefficient between x and y is 0.6, covariance is 27 and variance of y is 25, then what is the variance of x?",
    options: ["A) 9/5", "B) 81/25", "C) 9", "D) 81"],
    correct: 3, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. P(A occurs but not B) = P(A) - P(B) if B ⊂ A | 2. P(A alone or B alone) = P(A) + P(B) - P(A ∩ B) | 3. P(A ∪ B) = P(A) + P(B) if A and B are mutually exclusive. Which are correct?",
    options: ["A) 1 only", "B) 1 and 3 only", "C) 2 and 3 only", "D) 1 and 2 only"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "A committee of three has to be chosen from a group of 4 men and 5 women. If the selection is random, what is the probability that exactly two members are men?",
    options: ["A) 5/14", "B) 1/21", "C) 3/14", "D) 8/21"],
    correct: 0, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If n ∈ N, then 121ⁿ - 25ⁿ + 1900ⁿ - (-4)ⁿ is divisible by which one of the following?",
    options: ["A) 1904", "B) 2000", "C) 2002", "D) 2006"],
    correct: 1, topic: "Binomial Theorem", year: "NDA-2024 (Mock)"
  },
  {
    q: "In the expansion of (1 + x)⁴³, if the coefficients of (2r + 1)th and (r + 2)th terms are equal, then what is the value of r (r ≠ 1)?",
    options: ["A) 5", "B) 14", "C) 21", "D) 22"],
    correct: 1, topic: "Binomial Theorem", year: "NDA-2024 (Mock)"
  },
  {
    q: "If sin α + sin β = 0 = cos α + cos β, where 0 < β < α < 2π then which one of the following is correct?",
    options: ["A) α = π - β", "B) α = π + β", "C) α = 2π - β", "D) 2α = π + 2β"],
    correct: 1, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is lim(x→0) (tan x) / (sin 2x) equal to?",
    options: ["A) 1/2", "B) 1", "C) 2", "D) Limit does not exist"],
    correct: 0, topic: "Limits", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is lim(h→0) (√(2x + 3h) - √(2x)) / (2h) equal to?",
    options: ["A) 1 / (2√(2x))", "B) 3 / √(2x)", "C) 3 / (2√(2x))", "D) 3 / (4√(2x))"],
    correct: 3, topic: "Limits", year: "NDA-2024 (Mock)"
  },
  {
    q: "A box has ten chits numbered 0, 1, ..., 9. First, one chit is drawn at random and kept aside. From the remaining, a second chit is drawn. What is the probability that the second chit drawn is '9'?",
    options: ["A) 1/10", "B) 1/9", "C) 1/90", "D) None of the above"],
    correct: 0, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "One bag contains 3 white and 2 black balls, another bag contains 5 white and 3 black balls. If a bag is chosen at random and a ball is drawn, what is the chance that it is white?",
    options: ["A) 3/8", "B) 49/80", "C) 8/13", "D) 1/2"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(x) = (x² - 9) / (x² - 2x - 3), x ≠ 3 is continuous at x = 3, then which one of the following is correct?",
    options: ["A) f(3) = 0", "B) f(3) = 1.5", "C) f(3) = 3", "D) f(3) = -1.5"],
    correct: 1, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫[1 to e] x ln x dx equal to?",
    options: ["A) (e² + 1)/4", "B) (e² + 1)/2", "C) (e² - 1)/4", "D) (e² - 1)/2"],
    correct: 0, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let A and B be subsets of X and C = (A ∩ B') ∪ (A' ∩ B). What is C equal to?",
    options: ["A) (A ∪ B') - (A ∩ B')", "B) (A' ∪ B) - (A' ∩ B)", "C) (A ∪ B) - (A ∩ B)", "D) (A' ∪ B') - (A' - B')"],
    correct: 2, topic: "Sets", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a class, 54 students are good in Hindi only, 63 in Mathematics only and 41 in English only. 18 are good in both Hindi and Math. 10 are good in all three. What is the number of students good in either Hindi or Mathematics but not in English?",
    options: ["A) 99", "B) 107", "C) 125", "D) 130"],
    correct: 2, topic: "Sets & Venn Diagrams", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the number of students who are good in Hindi and Mathematics but not in English?",
    options: ["A) 18", "B) 12", "C) 10", "D) 8"],
    correct: 3, topic: "Sets & Venn Diagrams", year: "NDA-2024 (Mock)"
  },
  {
    q: "How many numbers between 100 and 1000 can be formed with the digits 5, 6, 7, 8, 9 if the repetition of digits is not allowed?",
    options: ["A) 3⁵", "B) 5³", "C) 120", "D) 60"],
    correct: 3, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "The maximum value of sin(x + π/5) + cos(x + π/5), where x ∈ (0, π/2) is attained at:",
    options: ["A) π/20", "B) π/15", "C) π/10", "D) π/5"],
    correct: 0, topic: "Maxima and Minima", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the distance between the points which divide the line segment joining (4, 3) and (5, 7) internally and externally in the ratio 2:3?",
    options: ["A) (12√17)/5", "B) (13√17)/5", "C) √17/5", "D) (6√17)/5"],
    correct: 0, topic: "Coordinate Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Two fair dice are rolled. What is the probability of getting a sum of 7?",
    options: ["A) 1/36", "B) 1/6", "C) 7/12", "D) 5/12"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A and B are two events such that 2P(A) = 3P(B) where 0 < P(A) < P(B) < 1, then which one of the following is correct?",
    options: ["A) P(A|B) < P(B|A) < P(A ∩ B)", "B) P(A ∩ B) < P(B|A) < P(A|B)", "C) P(B|A) < P(A|B) < P(A ∩ B)", "D) P(A ∩ B) < P(A|B) < P(B|A)"],
    correct: 3, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If ∫[a to b] x³ dx = 0 and ∫[a to b] x² dx = 2/3, then what are the values of a and b respectively?",
    options: ["A) -1, 1", "B) 1, 1", "C) 0, 0", "D) 2, -2"],
    correct: 0, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫[0 to 1] x(1 - x)⁹ dx equal to?",
    options: ["A) 1/110", "B) 1/132", "C) 1/148", "D) 1/240"],
    correct: 0, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the ellipse whose vertices are (±5, 0) and foci are at (±4, 0)?",
    options: ["A) x²/25 + y²/9 = 1", "B) x²/16 + y²/9 = 1", "C) x²/25 + y²/16 = 1", "D) x²/9 + y²/25 = 1"],
    correct: 0, topic: "Conic Sections", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the straight line passing through the point (2, 3) and making an intercept on the positive y-axis equal to twice its intercept on the positive x-axis?",
    options: ["A) 2x + y = 5", "B) 2x + y = 7", "C) x + 2y = 7", "D) 2x - y = 1"],
    correct: 1, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the area of the region bounded by the parabolas y² = 6(x - 1) and y² = 3x?",
    options: ["A) √6/3", "B) 2√6/3", "C) 4√6/3", "D) 5√6/3"],
    correct: 2, topic: "Area Under Curves", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫[0 to π] eˣ sin x dx equal to?",
    options: ["A) (e^π + 1)/π²", "B) (e^π + 1)/2", "C) e^π + 1", "D) (e^π + 1)/4"],
    correct: 1, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the principal argument of (-1 - i), where i = √(-1)?",
    options: ["A) π/4", "B) -π/4", "C) -3π/4", "D) 3π/4"],
    correct: 2, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let α and β be real numbers and z be a complex number. If z² + αz + β = 0 has two distinct non-real roots with Re(z) = 1, then it is necessary that:",
    options: ["A) β ∈ (-1, 0)", "B) |β| = 1", "C) β ∈ (1, ∞)", "D) β ∈ (0, 1)"],
    correct: 2, topic: "Quadratic Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "A survey of 850 students yields that 680 like music and 215 like dance. What is the least number of students who like both?",
    options: ["A) 40", "B) 45", "C) 50", "D) 55"],
    correct: 1, topic: "Sets & Venn Diagrams", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the sum of all two-digit numbers which when divided by 3 leave 2 as the remainder?",
    options: ["A) 1565", "B) 1585", "C) 1635", "D) 1655"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A is a 2x3 matrix and AB is a 2x5 matrix then B must be a:",
    options: ["A) 3x5 matrix", "B) 5x3 matrix", "C) 3x2 matrix", "D) 5x2 matrix"],
    correct: 0, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "Suppose cos A is given. If only one value of cos(A/2) is possible, then A must be:",
    options: ["A) An odd multiple of 90°", "B) A multiple of 90°", "C) An odd multiple of 180°", "D) A multiple of 180°"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If cos α + cos β + cos γ = 0, where 0 < α, β, γ ≤ π/2, then what is the value of sin α + sin β + sin γ?",
    options: ["A) 0", "B) 3", "C) (5√2)/2", "D) (3√2)/2"],
    correct: 1, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "A train covers the first 5 km at 30 km/hr and the next 15 km at 45 km/hr. What is the average speed of the train?",
    options: ["A) 35 km/hr", "B) 37.5 km/hr", "C) 39.5 km/hr", "D) 40 km/hr"],
    correct: 3, topic: "Basic Mathematics", year: "NDA-2024 (Mock)"
  },
  {
    q: "The standard deviation σ of the first N natural numbers can be obtained using which one of the following formulae?",
    options: ["A) σ = (N² - 1)/12", "B) σ = √((N² - 1)/12)", "C) σ = √((N - 1)/12)", "D) σ = √((N² - 1)/6N)"],
    correct: 1, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "If sin(x + y)/sin(x - y) = (a + b)/(a - b), then what is tan x / tan y equal to?",
    options: ["A) (a + b)/(a - b)", "B) b/a", "C) (a - b)/(a + b)", "D) a/b"],
    correct: 3, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the angle between the straight lines (m² - mn)y = (mn + n²)x + n³ and (mn + m²)y = (mn - n²)x + m³, where m > n?",
    options: ["A) tan⁻¹(2mn/(m²+n²))", "B) tan⁻¹(4m²n²/(m⁴-n⁴))", "C) tan⁻¹(4m²n²/(m⁴+n⁴))", "D) 45°"],
    correct: 1, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a + 2b + 3c = 0 and a×b + b×c + c×a = λ(b×c), then what is the value of λ?",
    options: ["A) 2", "B) 3", "C) 4", "D) 6"],
    correct: 3, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the vectors k and A are parallel to each other, then what is k(k×A) equal to?",
    options: ["A) k²A", "B) 0", "C) -k²A", "D) A"],
    correct: 1, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. Sum of deviations from mean is always zero. 2. Sum of absolute deviations is minimum when taken around median. Which are correct?",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 2, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the median of the numbers 4.6, 0, 9.3, -4.8, 7.6, 2.3, 12.7, 3.5, 8.2, 6.1, 3.9, 5.2?",
    options: ["A) 3.8", "B) 4.9", "C) 5.7", "D) 6.0"],
    correct: 1, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Three sides of a trapezium are each equal to 6 cm. Let α ∈ (0, π/2) be the angle between a pair of adjacent sides. If the area is maximum, what is α equal to?",
    options: ["A) π/4", "B) π/3", "C) π/6", "D) π/2"],
    correct: 1, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the area of the trapezium is maximum, what is the length of the fourth side?",
    options: ["A) 8 cm", "B) 9 cm", "C) 10 cm", "D) 12 cm"],
    correct: 3, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the maximum area of the trapezium?",
    options: ["A) 36√3 cm²", "B) 30√3 cm²", "C) 27√3 cm²", "D) 24√3 cm²"],
    correct: 2, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "If x, 3/2, z are in AP; x, 3, z are in GP; then which one of the following will be in HP?",
    options: ["A) x, 6, z", "B) x, 4, z", "C) x, 2, z", "D) x, 1, z"],
    correct: 0, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of the sum Σ(n=2 to 11) (iⁿ + iⁿ⁺¹), where i = √(-1)?",
    options: ["A) i", "B) 2i", "C) -2i", "D) 1 + i"],
    correct: 2, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is 1/log₂N + 1/log₃N + ... + 1/log₁₀₀N equal to (N ≠ 1)?",
    options: ["A) 1/log₁₀₀!N", "B) 1/log₉₉!N", "C) 99/log₁₀₀!N", "D) 99/log₉₉!N"],
    correct: 0, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "The modulus-amplitude form of √3 + i, where i = √(-1) is:",
    options: ["A) 2(cos(π/3) + i sin(π/3))", "B) 2(cos(π/6) + i sin(π/6))", "C) 4(cos(π/3) + i sin(π/3))", "D) 4(cos(π/6) + i sin(π/6))"],
    correct: 1, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "The number of non-zero integral solutions of the equation |1 - 2xi|ˣ = 5ˣ is:",
    options: ["A) Zero (No solution)", "B) One", "C) Two", "D) Three"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the ratio of AM to GM of two positive numbers a and b is 5:3, then a:b is equal to:",
    options: ["A) 3:5", "B) 2:9", "C) 9:1", "D) 5:3"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "A sphere of constant radius r through the origin intersects the coordinate axes in A, B and C. What is the locus of the centroid of the triangle ABC?",
    options: ["A) x² + y² + z² = r²", "B) x² + y² + z² = 4r²", "C) 9(x² + y² + z²) = 4r²", "D) 3(x² + y² + z²) = 2r²"],
    correct: 2, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "The coordinates of the vertices P, Q and R of a triangle PQR are (1,-1,1), (3,-2,2) and (0,2,6). If ∠RQP = θ then what is ∠PRQ equal to?",
    options: ["A) 30° + θ", "B) 45° - θ", "C) 60° - θ", "D) 90° - θ"],
    correct: 3, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫[0 to √2] [x²] dx equal to (where [.] is the greatest integer function)?",
    options: ["A) √2 - 1", "B) 1 - √2", "C) 2(√2 - 1)", "D) √3 - 1"],
    correct: 0, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the maximum value of 16 sin θ - 12 sin² θ?",
    options: ["A) 3/4", "B) 4/3", "C) 16/3", "D) 4"],
    correct: 2, topic: "Maxima and Minima", year: "NDA-2024 (Mock)"
  },
  {
    q: "The probabilities that a student will solve Question A and Question B are 0.4 and 0.5 respectively. What is the probability that he solves at least one of the two questions?",
    options: ["A) 0.6", "B) 0.7", "C) 0.8", "D) 0.9"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let x̄ be the mean of x₁, x₂, ..., xₙ. If xᵢ = a + cyᵢ for some constants a and c, then what will be the mean of yᵢ?",
    options: ["A) a + c x̄", "B) a - (1/c) x̄", "C) (1/c) x̄ - a", "D) (x̄ - a)/c"],
    correct: 3, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "The order and degree of the differential equation y⁴ = 4a(x - a), where 'a' is an arbitrary constant, are respectively:",
    options: ["A) 1, 2", "B) 2, 1", "C) 2, 2", "D) 1, 1"],
    correct: 0, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of ∫[-π/4 to π/4] (sin x - tan x) dx?",
    options: ["A) -1/√2 + ln(1/√2)", "B) 1/√2", "C) 0", "D) √2"],
    correct: 2, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f: R → S defined by f(x) = 4 sin x - 3 cos x + 1 is onto, then what is S equal to?",
    options: ["A) [-5, 5]", "B) (-5, 5)", "C) (-4, 6)", "D) [-4, 6]"],
    correct: 3, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "For f to be a function, what is the domain of f, if f(x) = 1/√( |x| - x ) ?",
    options: ["A) (-∞, 0)", "B) (0, ∞)", "C) (-∞, ∞)", "D) (-∞, 0]"],
    correct: 0, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "The equation of the line, when the portion of it intercepted between the axes is divided by the point (2, 3) in the ratio of 3:2, is:",
    options: ["A) Either x+y=4 or 9x+y=12", "B) Either x+y=5 or 4x+9y=30", "C) Either x+y=4 or x+9y=12", "D) Either x+y=5 or 9x+4y=30"],
    correct: 3, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the distance between the straight lines 3x + 4y = 9 and 6x + 8y = 15 ?",
    options: ["A) 3/10", "B) 6/5", "C) 3/5", "D) 1/10"],
    correct: 0, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is tan⁻¹(1/4) + tan⁻¹(3/5) equal to?",
    options: ["A) π/4", "B) π/2", "C) π/3", "D) π/6"],
    correct: 0, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "A spherical balloon of radius r subtends an angle α at the eye of an observer, while the angle of elevation of its centre is β. What is the height of the centre of the balloon?",
    options: ["A) r sin β / sin(α/2)", "B) r sin β / sin(α/4)", "C) r sin(β/2) / sin α", "D) r sin α / sin(β/2)"],
    correct: 0, topic: "Heights and Distances", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the coefficients of aᵐ and aⁿ in the expansion of (1+a)ᵐ⁺ⁿ are α and β, then which one of the following is correct?",
    options: ["A) α = 2β", "B) α = β", "C) α = (m+n)β", "D) 2α = β"],
    correct: 1, topic: "Binomial Theorem", year: "NDA-2024 (Mock)"
  },
  {
    q: "How many four-digit numbers divisible by 10 can be formed using 1, 5, 0, 6, 7 without repetition of digits?",
    options: ["A) 24", "B) 36", "C) 44", "D) 64"],
    correct: 0, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider the function f(x) = x² ln|x| (x ≠ 0) and 0 (x = 0). What is f'(0) equal to?",
    options: ["A) 0", "B) 1", "C) -1", "D) It does not exist"],
    correct: 0, topic: "Limits and Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the solution of the differential equation x dy - y dx = 0 ?",
    options: ["A) xy = c", "B) y = cx", "C) x + y = c", "D) x - y = c"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What are the order and degree, respectively, of the differential equation (d³y/dx³)² = y⁴ + (dy/dx)⁵ ?",
    options: ["A) 4, 5", "B) 2, 3", "C) 3, 2", "D) 5, 4"],
    correct: 2, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a Binomial distribution, the mean is three times its variance. What is the probability of exactly 3 successes out of 5 trials?",
    options: ["A) 80/243", "B) 40/243", "C) 20/243", "D) 10/243"],
    correct: 1, topic: "Probability Distribution", year: "NDA-2024 (Mock)"
  },
  {
    q: "Which one of the following is correct in respect of the function f: R → R⁺ defined as f(x) = |x+1|?",
    options: ["A) f(x²) = [f(x)]²", "B) f(|x|) = |f(x)|", "C) f(x+y) = f(x) + f(y)", "D) None of the above"],
    correct: 3, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Suppose f: R → R is defined by f(x) = x² / (1 + x²). What is the range of the function?",
    options: ["A) [0, 1)", "B) [0, 1]", "C) (0, 1)", "D) (-1, 1)"],
    correct: 0, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "If 4x - 5y + 33 = 0 and 20x - 9y = 107 are two lines of regression, then what are the values of x̄ and ȳ respectively?",
    options: ["A) 12 and 18", "B) 18 and 12", "C) 13 and 17", "D) 17 and 13"],
    correct: 2, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. Mean is independent of change in scale and origin. 2. Variance is independent of change in origin but not in scale. Which are correct?",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 1, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Which one of the following differential equations has a periodic solution? (where μ > 0)",
    options: ["A) d²x/dt² + μx = 0", "B) d²x/dt² - μx = 0", "C) x dx/dt + μt = 0", "D) dx/dt + μt = 0"],
    correct: 0, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the period of the function f(x) = sin x ?",
    options: ["A) π/4", "B) π/2", "C) π", "D) 2π"],
    correct: 3, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. Length p from origin to ax+by=c satisfies p² = c²/(a²+b²). 2. Length p from origin to x/a + y/b = 1 satisfies 1/p² = 1/a² + 1/b². 3. Length p from origin to y=mx+c satisfies 1/p² = (1+m²)/c². Which are correct?",
    options: ["A) 1, 2 and 3", "B) 1 only", "C) 1 and 2 only", "D) 2 only"],
    correct: 0, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let coordinates of A, B, C be (1,8,4), (0,-11,4) and (2,-3,1). What are the coordinates of D which is the foot of the perpendicular from A on BC?",
    options: ["A) (3, 4, -2)", "B) (4, -2, 5)", "C) (4, 5, -2)", "D) (2, 4, 5)"],
    correct: 2, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the number of triangles that can be formed by choosing the vertices from a set of 12 points in a plane, seven of which lie on the same straight line?",
    options: ["A) 185", "B) 175", "C) 115", "D) 105"],
    correct: 0, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is C(n, r) + 2C(n, r-1) + C(n, r-2) equal to?",
    options: ["A) C(n+1, r)", "B) C(n-1, r+1)", "C) C(n, r+1)", "D) C(n+2, r)"],
    correct: 3, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let [x] denote the greatest integer function. What is the number of solutions of the equation x² - 4x + [x] = 0 in the interval [0, 2]?",
    options: ["A) Zero", "B) One", "C) Two", "D) Three"],
    correct: 1, topic: "Functions & Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the number of non-zero terms in the expansion of (1 + 2√3x)¹¹ + (1 - 2√3x)¹¹ (after simplification)?",
    options: ["A) 4", "B) 5", "C) 6", "D) 11"],
    correct: 2, topic: "Binomial Theorem", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the greatest integer among the following by which the number 5⁵ + 7⁵ is divisible?",
    options: ["A) 6", "B) 8", "C) 11", "D) 12"],
    correct: 3, topic: "Number Theory", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation to the sphere whose centre is at (-2, 3, 4) and radius is 6 units?",
    options: ["A) x² + y² + z² + 4x - 6y - 8z = 7", "B) x² + y² + z² + 6x - 4y - 8z = 7", "C) x² + y² + z² + 4x - 6y - 8z = 4", "D) x² + y² + z² + 4x + 6y + 8z = 4"],
    correct: 0, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a and b are vectors such that |a| = 2, |b| = 7 and a × b = 3i + 2j + 6k, then what is the acute angle between a and b?",
    options: ["A) 30°", "B) 45°", "C) 60°", "D) 90°"],
    correct: 0, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. If correlation coefficient r_xy = 0, two lines of regression are parallel. 2. If r_xy = +1, two lines of regression are perpendicular. Which are correct?",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 3, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a triangle ABC if a=2, b=3 and sin A = 2/3 then what is angle B equal to?",
    options: ["A) π/4", "B) π/3", "C) π/6", "D) π/2"],
    correct: 3, topic: "Properties of Triangles", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the principal value of sin⁻¹(sin(2π/3))?",
    options: ["A) π/4", "B) π/2", "C) π/3", "D) 2π/3"],
    correct: 2, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is (sin 5x - sin 3x) / (cos 5x + cos 3x) equal to?",
    options: ["A) sin x", "B) cos x", "C) tan x", "D) cot x"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is sin 105° + cos 105° equal to?",
    options: ["A) sin 50°", "B) cos 50°", "C) 1/√2", "D) 0"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If α and β are different complex numbers with |α| = 1, then what is |(α - β)/(1 - αβ̅)| equal to?",
    options: ["A) β", "B) 2", "C) 1", "D) 0"],
    correct: 2, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "The equation |1 - x| + x² = 5 has:",
    options: ["A) A rational root and an irrational root", "B) Two rational roots", "C) Two irrational roots", "D) No real roots"],
    correct: 0, topic: "Algebra & Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "The binary number expression of the decimal number 31 is:",
    options: ["A) 1111", "B) 10111", "C) 11011", "D) 11111"],
    correct: 3, topic: "Binary Arithmetic", year: "NDA-2024 (Mock)"
  },
  {
    q: "If sin x = 1/√5, sin y = 1/√10, where 0 < x < π/2, 0 < y < π/2, then what is (x + y) equal to?",
    options: ["A) π", "B) π/2", "C) π/4", "D) 0"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "The perpendiculars that fall from any point of the straight line 2x + 11y = 5 upon the two straight lines 24x + 7y = 20 and 4x - 3y = 2 are:",
    options: ["A) 12 and 4 respectively", "B) 11 and 5 respectively", "C) Equal to each other", "D) Not equal to each other"],
    correct: 2, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a flag-staff of 6 m height placed on the top of a tower throws a shadow of 2√3 m along the ground, then what is the angle that the sun makes with the ground?",
    options: ["A) 60°", "B) 45°", "C) 30°", "D) 15°"],
    correct: 0, topic: "Heights and Distances", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the straight line cutting off an intercept 2 from the negative direction of y-axis and inclined at 30° with the positive direction of x-axis?",
    options: ["A) x - 2√3y - 3√2 = 0", "B) x + 2√3y - 3√2 = 0", "C) x + √3y - 2√3 = 0", "D) x - √3y - 2√3 = 0"],
    correct: 3, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "If y = e^(x²) sin 2x, then what is dy/dx at x = π equal to?",
    options: ["A) (1 + π)e^(π²)", "B) 2π e^(π²)", "C) 2e^(π²)", "D) e^(π²)"],
    correct: 2, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the solution of (1 + 2x)dy - (1 - 2y)dx = 0?",
    options: ["A) x - y - 2xy = c", "B) y - x - 2xy = c", "C) y + x - 2xy = c", "D) x + y + 2xy = c"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let p and q be the position vectors of points P and Q. R and S divide PQ internally and externally in the ratio 2:3. If OR and OS are perpendicular, then:",
    options: ["A) 9p² = 4q²", "B) 4p² = 9q²", "C) 9p = 4q", "D) 4p = 9q"],
    correct: 0, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(x) = |x| + |x| + |x - 1|, then which one of the following is correct?",
    options: ["A) f(x) is continuous at x=0 and x=1", "B) f(x) is continuous at x=0 but not at x=1", "C) f(x) is continuous at x=1 but not at x=0", "D) f(x) is neither continuous at x=0 nor at x=1"],
    correct: 0, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "If 0 < a < 1, the value of log₁₀a is negative. This is justified by:",
    options: ["A) Negative power of 10 is less than 1", "B) Negative power of 10 is between 0 and 1", "C) Negative power of 10 is positive", "D) Negative power of 10 is negative"],
    correct: 1, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "The third term of a GP is 3. What is the product of the first five terms?",
    options: ["A) 216", "B) 226", "C) 243", "D) Cannot be determined"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the inverse of the matrix A = [[cos θ, sin θ, 0], [-sin θ, cos θ, 0], [0, 0, 1]]?",
    options: ["A) A", "B) [[cos θ, 0, -sin θ], [0, 1, 0], [sin θ, 0, cos θ]]", "C) [[1, 0, 0], [1, cos θ, -sin θ], [0, sin θ, cos θ]]", "D) [[cos θ, -sin θ, 0], [sin θ, cos θ, 0], [0, 0, 1]]"],
    correct: 3, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the derivative of the function f(x) = e^(tan x) + ln(sec x) - e^(ln x) at x = π/4?",
    options: ["A) e/2", "B) e", "C) 2e", "D) 4e"],
    correct: 2, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(x) is an even function, where f(x) ≠ 0, then which one of the following is correct?",
    options: ["A) f'(x) is an even function", "B) f'(x) is an odd function", "C) f'(x) may be an even or odd function", "D) f'(x) is a constant function"],
    correct: 1, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "ABC is a triangle inscribed in a circle with centre O. Let α = ∠BAC, where 45° < α < 90°. Let β = ∠BOC. Which one is correct?",
    options: ["A) cos β = (1 - tan²α)/(1 + tan²α)", "B) cos β = (1 + tan²α)/(1 - tan²α)", "C) cos β = (2 tan α)/(1 + tan²α)", "D) sin β = 2 sin²α"],
    correct: 0, topic: "Geometry & Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the line passing through the point of intersection of the lines x + 2y - 3 = 0 and 2x - y + 5 = 0 and parallel to the line y - x + 10 = 0?",
    options: ["A) 7x - 7y + 18 = 0", "B) 5x - 7y + 18 = 0", "C) 5x - 5y + 18 = 0", "D) x - y + 5 = 0"],
    correct: 2, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the moment about the point i + 2j - k of a force represented by 3i + k acting through the point 2i - j + 3k?",
    options: ["A) -3i + 11j + 9k", "B) 3i + 2j + 9k", "C) 3i + 4j + 9k", "D) i + j + k"],
    correct: 0, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is i¹⁰⁰ + i¹⁰⁰¹ + i¹⁰⁰² + i¹⁰⁰³ equal to (where i = √(-1))?",
    options: ["A) 0", "B) i", "C) -i", "D) 1"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A = [[1, 2], [2, 3]] and A² - kA - I₂ = 0 where I₂ is the 2x2 identity matrix, then what is the value of k?",
    options: ["A) 4", "B) -4", "C) 8", "D) -8"],
    correct: 0, topic: "Matrices", year: "NDA-2024 (Mock)"
  }
];

const QUESTION_BANK_19 = [

  {
    q: "If x = 1 - y + y² - y³ + ... up to infinite terms, where |y| < 1 then which one of the following is correct?",
    options: ["A) x = 1 / (1 + y)", "B) x = 1 / (1 - y)", "C) x = y / (1 + y)", "D) x = y / (1 - y)"],
    correct: 0, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If x + log₁₅(1 + 3ˣ) = x log₁₅5 + log₁₅12, where x is an integer, then what is x equal to?",
    options: ["A) -3", "B) 2", "C) 1", "D) 3"],
    correct: 2, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "If n = (2017)! then what is 1/log₂n + 1/log₃n + 1/log₄n + ... + 1/log₂₀₁₇n equal to?",
    options: ["A) 0", "B) 1/n", "C) n/2", "D) 1"],
    correct: 3, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "If x, x-y and x+y are the angles of a triangle (not an equilateral triangle) such that tan(x-y), tan x and tan(x+y) are in GP, then what is x equal to?",
    options: ["A) π/4", "B) π/3", "C) π/6", "D) π/2"],
    correct: 1, topic: "Trigonometry & Progressions", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the plane passing through the points (-2, 6, -6), (-3, 10, -9) and (-5, 0, -6)?",
    options: ["A) 2x - y - 2z = 2", "B) 2x + y + 3z = 3", "C) x + y + z = 63", "D) x - y - z = 3"],
    correct: 0, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫ dx / (2ˣ - 1) equal to?",
    options: ["A) ln(2ˣ - 1) + c", "B) ln(1 - 2⁻ˣ) / ln 2 + c", "C) ln(2⁻ˣ - 1) / (2 ln 2) + c", "D) ln(1 + 2⁻ˣ) / ln 2 + c"],
    correct: 1, topic: "Indefinite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a test in Mathematics, 20% of the students obtained 'first class'. If the data are represented by a Pie-Chart, what is the central angle corresponding to 'first class'?",
    options: ["A) 20°", "B) 36°", "C) 72°", "D) 144°"],
    correct: 2, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "The mean and standard deviation of a set of values are 5 and 2 respectively. If 5 is added to each value, then what is the coefficient of variation for the new set of values?",
    options: ["A) 10", "B) 20", "C) 40", "D) 70"],
    correct: 1, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. P(A' ∪ B) = P(A') + P(B) - P(A' ∩ B) | 2. P(A ∩ B') = P(B) - P(A ∩ B) | 3. P(A ∩ B) = P(B)P(A|B). Which of the above statements are correct?",
    options: ["A) 1 and 2 only", "B) 1 and 3 only", "C) 2 and 3 only", "D) 1, 2 and 3"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the correlation coefficient between x and y is 0.6, covariance is 27 and variance of y is 25, then what is the variance of x?",
    options: ["A) 9/5", "B) 81/25", "C) 9", "D) 81"],
    correct: 3, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. P(A occurs but not B) = P(A) - P(B) if B ⊂ A | 2. P(A alone or B alone) = P(A) + P(B) - P(A ∩ B) | 3. P(A ∪ B) = P(A) + P(B) if A and B are mutually exclusive. Which are correct?",
    options: ["A) 1 only", "B) 1 and 3 only", "C) 2 and 3 only", "D) 1 and 2 only"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "A committee of three has to be chosen from a group of 4 men and 5 women. If the selection is random, what is the probability that exactly two members are men?",
    options: ["A) 5/14", "B) 1/21", "C) 3/14", "D) 8/21"],
    correct: 0, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If n ∈ N, then 121ⁿ - 25ⁿ + 1900ⁿ - (-4)ⁿ is divisible by which one of the following?",
    options: ["A) 1904", "B) 2000", "C) 2002", "D) 2006"],
    correct: 1, topic: "Binomial Theorem", year: "NDA-2024 (Mock)"
  },
  {
    q: "In the expansion of (1 + x)⁴³, if the coefficients of (2r + 1)th and (r + 2)th terms are equal, then what is the value of r (r ≠ 1)?",
    options: ["A) 5", "B) 14", "C) 21", "D) 22"],
    correct: 1, topic: "Binomial Theorem", year: "NDA-2024 (Mock)"
  },
  {
    q: "If sin α + sin β = 0 = cos α + cos β, where 0 < β < α < 2π then which one of the following is correct?",
    options: ["A) α = π - β", "B) α = π + β", "C) α = 2π - β", "D) 2α = π + 2β"],
    correct: 1, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is lim(x→0) (tan x) / (sin 2x) equal to?",
    options: ["A) 1/2", "B) 1", "C) 2", "D) Limit does not exist"],
    correct: 0, topic: "Limits", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is lim(h→0) (√(2x + 3h) - √(2x)) / (2h) equal to?",
    options: ["A) 1 / (2√(2x))", "B) 3 / √(2x)", "C) 3 / (2√(2x))", "D) 3 / (4√(2x))"],
    correct: 3, topic: "Limits", year: "NDA-2024 (Mock)"
  },
  {
    q: "A box has ten chits numbered 0, 1, ..., 9. First, one chit is drawn at random and kept aside. From the remaining, a second chit is drawn. What is the probability that the second chit drawn is '9'?",
    options: ["A) 1/10", "B) 1/9", "C) 1/90", "D) None of the above"],
    correct: 0, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "One bag contains 3 white and 2 black balls, another bag contains 5 white and 3 black balls. If a bag is chosen at random and a ball is drawn, what is the chance that it is white?",
    options: ["A) 3/8", "B) 49/80", "C) 8/13", "D) 1/2"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(x) = (x² - 9) / (x² - 2x - 3), x ≠ 3 is continuous at x = 3, then which one of the following is correct?",
    options: ["A) f(3) = 0", "B) f(3) = 1.5", "C) f(3) = 3", "D) f(3) = -1.5"],
    correct: 1, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫[1 to e] x ln x dx equal to?",
    options: ["A) (e² + 1)/4", "B) (e² + 1)/2", "C) (e² - 1)/4", "D) (e² - 1)/2"],
    correct: 0, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let A and B be subsets of X and C = (A ∩ B') ∪ (A' ∩ B). What is C equal to?",
    options: ["A) (A ∪ B') - (A ∩ B')", "B) (A' ∪ B) - (A' ∩ B)", "C) (A ∪ B) - (A ∩ B)", "D) (A' ∪ B') - (A' - B')"],
    correct: 2, topic: "Sets", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a class, 54 students are good in Hindi only, 63 in Mathematics only and 41 in English only. 18 are good in both Hindi and Math. 10 are good in all three. What is the number of students good in either Hindi or Mathematics but not in English?",
    options: ["A) 99", "B) 107", "C) 125", "D) 130"],
    correct: 2, topic: "Sets & Venn Diagrams", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the number of students who are good in Hindi and Mathematics but not in English?",
    options: ["A) 18", "B) 12", "C) 10", "D) 8"],
    correct: 3, topic: "Sets & Venn Diagrams", year: "NDA-2024 (Mock)"
  },
  {
    q: "How many numbers between 100 and 1000 can be formed with the digits 5, 6, 7, 8, 9 if the repetition of digits is not allowed?",
    options: ["A) 3⁵", "B) 5³", "C) 120", "D) 60"],
    correct: 3, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "The maximum value of sin(x + π/5) + cos(x + π/5), where x ∈ (0, π/2) is attained at:",
    options: ["A) π/20", "B) π/15", "C) π/10", "D) π/5"],
    correct: 0, topic: "Maxima and Minima", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the distance between the points which divide the line segment joining (4, 3) and (5, 7) internally and externally in the ratio 2:3?",
    options: ["A) (12√17)/5", "B) (13√17)/5", "C) √17/5", "D) (6√17)/5"],
    correct: 0, topic: "Coordinate Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "Two fair dice are rolled. What is the probability of getting a sum of 7?",
    options: ["A) 1/36", "B) 1/6", "C) 7/12", "D) 5/12"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A and B are two events such that 2P(A) = 3P(B) where 0 < P(A) < P(B) < 1, then which one of the following is correct?",
    options: ["A) P(A|B) < P(B|A) < P(A ∩ B)", "B) P(A ∩ B) < P(B|A) < P(A|B)", "C) P(B|A) < P(A|B) < P(A ∩ B)", "D) P(A ∩ B) < P(A|B) < P(B|A)"],
    correct: 3, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "If ∫[a to b] x³ dx = 0 and ∫[a to b] x² dx = 2/3, then what are the values of a and b respectively?",
    options: ["A) -1, 1", "B) 1, 1", "C) 0, 0", "D) 2, -2"],
    correct: 0, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫[0 to 1] x(1 - x)⁹ dx equal to?",
    options: ["A) 1/110", "B) 1/132", "C) 1/148", "D) 1/240"],
    correct: 0, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the ellipse whose vertices are (±5, 0) and foci are at (±4, 0)?",
    options: ["A) x²/25 + y²/9 = 1", "B) x²/16 + y²/9 = 1", "C) x²/25 + y²/16 = 1", "D) x²/9 + y²/25 = 1"],
    correct: 0, topic: "Conic Sections", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the straight line passing through the point (2, 3) and making an intercept on the positive y-axis equal to twice its intercept on the positive x-axis?",
    options: ["A) 2x + y = 5", "B) 2x + y = 7", "C) x + 2y = 7", "D) 2x - y = 1"],
    correct: 1, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the area of the region bounded by the parabolas y² = 6(x - 1) and y² = 3x?",
    options: ["A) √6/3", "B) 2√6/3", "C) 4√6/3", "D) 5√6/3"],
    correct: 2, topic: "Area Under Curves", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫[0 to π] eˣ sin x dx equal to?",
    options: ["A) (e^π + 1)/π²", "B) (e^π + 1)/2", "C) e^π + 1", "D) (e^π + 1)/4"],
    correct: 1, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the principal argument of (-1 - i), where i = √(-1)?",
    options: ["A) π/4", "B) -π/4", "C) -3π/4", "D) 3π/4"],
    correct: 2, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let α and β be real numbers and z be a complex number. If z² + αz + β = 0 has two distinct non-real roots with Re(z) = 1, then it is necessary that:",
    options: ["A) β ∈ (-1, 0)", "B) |β| = 1", "C) β ∈ (1, ∞)", "D) β ∈ (0, 1)"],
    correct: 2, topic: "Quadratic Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "A survey of 850 students yields that 680 like music and 215 like dance. What is the least number of students who like both?",
    options: ["A) 40", "B) 45", "C) 50", "D) 55"],
    correct: 1, topic: "Sets & Venn Diagrams", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the sum of all two-digit numbers which when divided by 3 leave 2 as the remainder?",
    options: ["A) 1565", "B) 1585", "C) 1635", "D) 1655"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A is a 2x3 matrix and AB is a 2x5 matrix then B must be a:",
    options: ["A) 3x5 matrix", "B) 5x3 matrix", "C) 3x2 matrix", "D) 5x2 matrix"],
    correct: 0, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "Suppose cos A is given. If only one value of cos(A/2) is possible, then A must be:",
    options: ["A) An odd multiple of 90°", "B) A multiple of 90°", "C) An odd multiple of 180°", "D) A multiple of 180°"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If cos α + cos β + cos γ = 0, where 0 < α, β, γ ≤ π/2, then what is the value of sin α + sin β + sin γ?",
    options: ["A) 0", "B) 3", "C) (5√2)/2", "D) (3√2)/2"],
    correct: 1, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "A train covers the first 5 km at 30 km/hr and the next 15 km at 45 km/hr. What is the average speed of the train?",
    options: ["A) 35 km/hr", "B) 37.5 km/hr", "C) 39.5 km/hr", "D) 40 km/hr"],
    correct: 3, topic: "Basic Mathematics", year: "NDA-2024 (Mock)"
  },
  {
    q: "The standard deviation σ of the first N natural numbers can be obtained using which one of the following formulae?",
    options: ["A) σ = (N² - 1)/12", "B) σ = √((N² - 1)/12)", "C) σ = √((N - 1)/12)", "D) σ = √((N² - 1)/6N)"],
    correct: 1, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "If sin(x + y)/sin(x - y) = (a + b)/(a - b), then what is tan x / tan y equal to?",
    options: ["A) (a + b)/(a - b)", "B) b/a", "C) (a - b)/(a + b)", "D) a/b"],
    correct: 3, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the angle between the straight lines (m² - mn)y = (mn + n²)x + n³ and (mn + m²)y = (mn - n²)x + m³, where m > n?",
    options: ["A) tan⁻¹(2mn/(m²+n²))", "B) tan⁻¹(4m²n²/(m⁴-n⁴))", "C) tan⁻¹(4m²n²/(m⁴+n⁴))", "D) 45°"],
    correct: 1, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a + 2b + 3c = 0 and a×b + b×c + c×a = λ(b×c), then what is the value of λ?",
    options: ["A) 2", "B) 3", "C) 4", "D) 6"],
    correct: 3, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the vectors k and A are parallel to each other, then what is k(k×A) equal to?",
    options: ["A) k²A", "B) 0", "C) -k²A", "D) A"],
    correct: 1, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. Sum of deviations from mean is always zero. 2. Sum of absolute deviations is minimum when taken around median. Which are correct?",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 2, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the median of the numbers 4.6, 0, 9.3, -4.8, 7.6, 2.3, 12.7, 3.5, 8.2, 6.1, 3.9, 5.2?",
    options: ["A) 3.8", "B) 4.9", "C) 5.7", "D) 6.0"],
    correct: 1, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Three sides of a trapezium are each equal to 6 cm. Let α ∈ (0, π/2) be the angle between a pair of adjacent sides. If the area is maximum, what is α equal to?",
    options: ["A) π/4", "B) π/3", "C) π/6", "D) π/2"],
    correct: 1, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the area of the trapezium is maximum, what is the length of the fourth side?",
    options: ["A) 8 cm", "B) 9 cm", "C) 10 cm", "D) 12 cm"],
    correct: 3, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the maximum area of the trapezium?",
    options: ["A) 36√3 cm²", "B) 30√3 cm²", "C) 27√3 cm²", "D) 24√3 cm²"],
    correct: 2, topic: "Application of Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "If x, 3/2, z are in AP; x, 3, z are in GP; then which one of the following will be in HP?",
    options: ["A) x, 6, z", "B) x, 4, z", "C) x, 2, z", "D) x, 1, z"],
    correct: 0, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of the sum Σ(n=2 to 11) (iⁿ + iⁿ⁺¹), where i = √(-1)?",
    options: ["A) i", "B) 2i", "C) -2i", "D) 1 + i"],
    correct: 2, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is 1/log₂N + 1/log₃N + ... + 1/log₁₀₀N equal to (N ≠ 1)?",
    options: ["A) 1/log₁₀₀!N", "B) 1/log₉₉!N", "C) 99/log₁₀₀!N", "D) 99/log₉₉!N"],
    correct: 0, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "The modulus-amplitude form of √3 + i, where i = √(-1) is:",
    options: ["A) 2(cos(π/3) + i sin(π/3))", "B) 2(cos(π/6) + i sin(π/6))", "C) 4(cos(π/3) + i sin(π/3))", "D) 4(cos(π/6) + i sin(π/6))"],
    correct: 1, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "The number of non-zero integral solutions of the equation |1 - 2xi|ˣ = 5ˣ is:",
    options: ["A) Zero (No solution)", "B) One", "C) Two", "D) Three"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the ratio of AM to GM of two positive numbers a and b is 5:3, then a:b is equal to:",
    options: ["A) 3:5", "B) 2:9", "C) 9:1", "D) 5:3"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "A sphere of constant radius r through the origin intersects the coordinate axes in A, B and C. What is the locus of the centroid of the triangle ABC?",
    options: ["A) x² + y² + z² = r²", "B) x² + y² + z² = 4r²", "C) 9(x² + y² + z²) = 4r²", "D) 3(x² + y² + z²) = 2r²"],
    correct: 2, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "The coordinates of the vertices P, Q and R of a triangle PQR are (1,-1,1), (3,-2,2) and (0,2,6). If ∠RQP = θ then what is ∠PRQ equal to?",
    options: ["A) 30° + θ", "B) 45° - θ", "C) 60° - θ", "D) 90° - θ"],
    correct: 3, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is ∫[0 to √2] [x²] dx equal to (where [.] is the greatest integer function)?",
    options: ["A) √2 - 1", "B) 1 - √2", "C) 2(√2 - 1)", "D) √3 - 1"],
    correct: 0, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the maximum value of 16 sin θ - 12 sin² θ?",
    options: ["A) 3/4", "B) 4/3", "C) 16/3", "D) 4"],
    correct: 2, topic: "Maxima and Minima", year: "NDA-2024 (Mock)"
  },
  {
    q: "The probabilities that a student will solve Question A and Question B are 0.4 and 0.5 respectively. What is the probability that he solves at least one of the two questions?",
    options: ["A) 0.6", "B) 0.7", "C) 0.8", "D) 0.9"],
    correct: 1, topic: "Probability", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let x̄ be the mean of x₁, x₂, ..., xₙ. If xᵢ = a + cyᵢ for some constants a and c, then what will be the mean of yᵢ?",
    options: ["A) a + c x̄", "B) a - (1/c) x̄", "C) (1/c) x̄ - a", "D) (x̄ - a)/c"],
    correct: 3, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "The order and degree of the differential equation y⁴ = 4a(x - a), where 'a' is an arbitrary constant, are respectively:",
    options: ["A) 1, 2", "B) 2, 1", "C) 2, 2", "D) 1, 1"],
    correct: 0, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the value of ∫[-π/4 to π/4] (sin x - tan x) dx?",
    options: ["A) -1/√2 + ln(1/√2)", "B) 1/√2", "C) 0", "D) √2"],
    correct: 2, topic: "Definite Integrals", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f: R → S defined by f(x) = 4 sin x - 3 cos x + 1 is onto, then what is S equal to?",
    options: ["A) [-5, 5]", "B) (-5, 5)", "C) (-4, 6)", "D) [-4, 6]"],
    correct: 3, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "For f to be a function, what is the domain of f, if f(x) = 1/√( |x| - x ) ?",
    options: ["A) (-∞, 0)", "B) (0, ∞)", "C) (-∞, ∞)", "D) (-∞, 0]"],
    correct: 0, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "The equation of the line, when the portion of it intercepted between the axes is divided by the point (2, 3) in the ratio of 3:2, is:",
    options: ["A) Either x+y=4 or 9x+y=12", "B) Either x+y=5 or 4x+9y=30", "C) Either x+y=4 or x+9y=12", "D) Either x+y=5 or 9x+4y=30"],
    correct: 3, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the distance between the straight lines 3x + 4y = 9 and 6x + 8y = 15 ?",
    options: ["A) 3/10", "B) 6/5", "C) 3/5", "D) 1/10"],
    correct: 0, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is tan⁻¹(1/4) + tan⁻¹(3/5) equal to?",
    options: ["A) π/4", "B) π/2", "C) π/3", "D) π/6"],
    correct: 0, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "A spherical balloon of radius r subtends an angle α at the eye of an observer, while the angle of elevation of its centre is β. What is the height of the centre of the balloon?",
    options: ["A) r sin β / sin(α/2)", "B) r sin β / sin(α/4)", "C) r sin(β/2) / sin α", "D) r sin α / sin(β/2)"],
    correct: 0, topic: "Heights and Distances", year: "NDA-2024 (Mock)"
  },
  {
    q: "If the coefficients of aᵐ and aⁿ in the expansion of (1+a)ᵐ⁺ⁿ are α and β, then which one of the following is correct?",
    options: ["A) α = 2β", "B) α = β", "C) α = (m+n)β", "D) 2α = β"],
    correct: 1, topic: "Binomial Theorem", year: "NDA-2024 (Mock)"
  },
  {
    q: "How many four-digit numbers divisible by 10 can be formed using 1, 5, 0, 6, 7 without repetition of digits?",
    options: ["A) 24", "B) 36", "C) 44", "D) 64"],
    correct: 0, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider the function f(x) = x² ln|x| (x ≠ 0) and 0 (x = 0). What is f'(0) equal to?",
    options: ["A) 0", "B) 1", "C) -1", "D) It does not exist"],
    correct: 0, topic: "Limits and Derivatives", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the solution of the differential equation x dy - y dx = 0 ?",
    options: ["A) xy = c", "B) y = cx", "C) x + y = c", "D) x - y = c"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What are the order and degree, respectively, of the differential equation (d³y/dx³)² = y⁴ + (dy/dx)⁵ ?",
    options: ["A) 4, 5", "B) 2, 3", "C) 3, 2", "D) 5, 4"],
    correct: 2, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a Binomial distribution, the mean is three times its variance. What is the probability of exactly 3 successes out of 5 trials?",
    options: ["A) 80/243", "B) 40/243", "C) 20/243", "D) 10/243"],
    correct: 1, topic: "Probability Distribution", year: "NDA-2024 (Mock)"
  },
  {
    q: "Which one of the following is correct in respect of the function f: R → R⁺ defined as f(x) = |x+1|?",
    options: ["A) f(x²) = [f(x)]²", "B) f(|x|) = |f(x)|", "C) f(x+y) = f(x) + f(y)", "D) None of the above"],
    correct: 3, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Suppose f: R → R is defined by f(x) = x² / (1 + x²). What is the range of the function?",
    options: ["A) [0, 1)", "B) [0, 1]", "C) (0, 1)", "D) (-1, 1)"],
    correct: 0, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "If 4x - 5y + 33 = 0 and 20x - 9y = 107 are two lines of regression, then what are the values of x̄ and ȳ respectively?",
    options: ["A) 12 and 18", "B) 18 and 12", "C) 13 and 17", "D) 17 and 13"],
    correct: 2, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. Mean is independent of change in scale and origin. 2. Variance is independent of change in origin but not in scale. Which are correct?",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 1, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "Which one of the following differential equations has a periodic solution? (where μ > 0)",
    options: ["A) d²x/dt² + μx = 0", "B) d²x/dt² - μx = 0", "C) x dx/dt + μt = 0", "D) dx/dt + μt = 0"],
    correct: 0, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the period of the function f(x) = sin x ?",
    options: ["A) π/4", "B) π/2", "C) π", "D) 2π"],
    correct: 3, topic: "Functions", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. Length p from origin to ax+by=c satisfies p² = c²/(a²+b²). 2. Length p from origin to x/a + y/b = 1 satisfies 1/p² = 1/a² + 1/b². 3. Length p from origin to y=mx+c satisfies 1/p² = (1+m²)/c². Which are correct?",
    options: ["A) 1, 2 and 3", "B) 1 only", "C) 1 and 2 only", "D) 2 only"],
    correct: 0, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let coordinates of A, B, C be (1,8,4), (0,-11,4) and (2,-3,1). What are the coordinates of D which is the foot of the perpendicular from A on BC?",
    options: ["A) (3, 4, -2)", "B) (4, -2, 5)", "C) (4, 5, -2)", "D) (2, 4, 5)"],
    correct: 2, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the number of triangles that can be formed by choosing the vertices from a set of 12 points in a plane, seven of which lie on the same straight line?",
    options: ["A) 185", "B) 175", "C) 115", "D) 105"],
    correct: 0, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is C(n, r) + 2C(n, r-1) + C(n, r-2) equal to?",
    options: ["A) C(n+1, r)", "B) C(n-1, r+1)", "C) C(n, r+1)", "D) C(n+2, r)"],
    correct: 3, topic: "Permutations & Combinations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let [x] denote the greatest integer function. What is the number of solutions of the equation x² - 4x + [x] = 0 in the interval [0, 2]?",
    options: ["A) Zero", "B) One", "C) Two", "D) Three"],
    correct: 1, topic: "Functions & Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the number of non-zero terms in the expansion of (1 + 2√3x)¹¹ + (1 - 2√3x)¹¹ (after simplification)?",
    options: ["A) 4", "B) 5", "C) 6", "D) 11"],
    correct: 2, topic: "Binomial Theorem", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the greatest integer among the following by which the number 5⁵ + 7⁵ is divisible?",
    options: ["A) 6", "B) 8", "C) 11", "D) 12"],
    correct: 3, topic: "Number Theory", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation to the sphere whose centre is at (-2, 3, 4) and radius is 6 units?",
    options: ["A) x² + y² + z² + 4x - 6y - 8z = 7", "B) x² + y² + z² + 6x - 4y - 8z = 7", "C) x² + y² + z² + 4x - 6y - 8z = 4", "D) x² + y² + z² + 4x + 6y + 8z = 4"],
    correct: 0, topic: "3D Geometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a and b are vectors such that |a| = 2, |b| = 7 and a × b = 3i + 2j + 6k, then what is the acute angle between a and b?",
    options: ["A) 30°", "B) 45°", "C) 60°", "D) 90°"],
    correct: 0, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "Consider: 1. If correlation coefficient r_xy = 0, two lines of regression are parallel. 2. If r_xy = +1, two lines of regression are perpendicular. Which are correct?",
    options: ["A) 1 only", "B) 2 only", "C) Both 1 and 2", "D) Neither 1 nor 2"],
    correct: 3, topic: "Statistics", year: "NDA-2024 (Mock)"
  },
  {
    q: "In a triangle ABC if a=2, b=3 and sin A = 2/3 then what is angle B equal to?",
    options: ["A) π/4", "B) π/3", "C) π/6", "D) π/2"],
    correct: 3, topic: "Properties of Triangles", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the principal value of sin⁻¹(sin(2π/3))?",
    options: ["A) π/4", "B) π/2", "C) π/3", "D) 2π/3"],
    correct: 2, topic: "Inverse Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is (sin 5x - sin 3x) / (cos 5x + cos 3x) equal to?",
    options: ["A) sin x", "B) cos x", "C) tan x", "D) cot x"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is sin 105° + cos 105° equal to?",
    options: ["A) sin 50°", "B) cos 50°", "C) 1/√2", "D) 0"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "If α and β are different complex numbers with |α| = 1, then what is |(α - β)/(1 - αβ̅)| equal to?",
    options: ["A) β", "B) 2", "C) 1", "D) 0"],
    correct: 2, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "The equation |1 - x| + x² = 5 has:",
    options: ["A) A rational root and an irrational root", "B) Two rational roots", "C) Two irrational roots", "D) No real roots"],
    correct: 0, topic: "Algebra & Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "The binary number expression of the decimal number 31 is:",
    options: ["A) 1111", "B) 10111", "C) 11011", "D) 11111"],
    correct: 3, topic: "Binary Arithmetic", year: "NDA-2024 (Mock)"
  },
  {
    q: "If sin x = 1/√5, sin y = 1/√10, where 0 < x < π/2, 0 < y < π/2, then what is (x + y) equal to?",
    options: ["A) π", "B) π/2", "C) π/4", "D) 0"],
    correct: 2, topic: "Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "The perpendiculars that fall from any point of the straight line 2x + 11y = 5 upon the two straight lines 24x + 7y = 20 and 4x - 3y = 2 are:",
    options: ["A) 12 and 4 respectively", "B) 11 and 5 respectively", "C) Equal to each other", "D) Not equal to each other"],
    correct: 2, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "If a flag-staff of 6 m height placed on the top of a tower throws a shadow of 2√3 m along the ground, then what is the angle that the sun makes with the ground?",
    options: ["A) 60°", "B) 45°", "C) 30°", "D) 15°"],
    correct: 0, topic: "Heights and Distances", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the straight line cutting off an intercept 2 from the negative direction of y-axis and inclined at 30° with the positive direction of x-axis?",
    options: ["A) x - 2√3y - 3√2 = 0", "B) x + 2√3y - 3√2 = 0", "C) x + √3y - 2√3 = 0", "D) x - √3y - 2√3 = 0"],
    correct: 3, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "If y = e^(x²) sin 2x, then what is dy/dx at x = π equal to?",
    options: ["A) (1 + π)e^(π²)", "B) 2π e^(π²)", "C) 2e^(π²)", "D) e^(π²)"],
    correct: 2, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the solution of (1 + 2x)dy - (1 - 2y)dx = 0?",
    options: ["A) x - y - 2xy = c", "B) y - x - 2xy = c", "C) y + x - 2xy = c", "D) x + y + 2xy = c"],
    correct: 1, topic: "Differential Equations", year: "NDA-2024 (Mock)"
  },
  {
    q: "Let p and q be the position vectors of points P and Q. R and S divide PQ internally and externally in the ratio 2:3. If OR and OS are perpendicular, then:",
    options: ["A) 9p² = 4q²", "B) 4p² = 9q²", "C) 9p = 4q", "D) 4p = 9q"],
    correct: 0, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(x) = |x| + |x| + |x - 1|, then which one of the following is correct?",
    options: ["A) f(x) is continuous at x=0 and x=1", "B) f(x) is continuous at x=0 but not at x=1", "C) f(x) is continuous at x=1 but not at x=0", "D) f(x) is neither continuous at x=0 nor at x=1"],
    correct: 0, topic: "Limits and Continuity", year: "NDA-2024 (Mock)"
  },
  {
    q: "If 0 < a < 1, the value of log₁₀a is negative. This is justified by:",
    options: ["A) Negative power of 10 is less than 1", "B) Negative power of 10 is between 0 and 1", "C) Negative power of 10 is positive", "D) Negative power of 10 is negative"],
    correct: 1, topic: "Logarithms", year: "NDA-2024 (Mock)"
  },
  {
    q: "The third term of a GP is 3. What is the product of the first five terms?",
    options: ["A) 216", "B) 226", "C) 243", "D) Cannot be determined"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the inverse of the matrix A = [[cos θ, sin θ, 0], [-sin θ, cos θ, 0], [0, 0, 1]]?",
    options: ["A) A", "B) [[cos θ, 0, -sin θ], [0, 1, 0], [sin θ, 0, cos θ]]", "C) [[1, 0, 0], [1, cos θ, -sin θ], [0, sin θ, cos θ]]", "D) [[cos θ, -sin θ, 0], [sin θ, cos θ, 0], [0, 0, 1]]"],
    correct: 3, topic: "Matrices", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the derivative of the function f(x) = e^(tan x) + ln(sec x) - e^(ln x) at x = π/4?",
    options: ["A) e/2", "B) e", "C) 2e", "D) 4e"],
    correct: 2, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "If f(x) is an even function, where f(x) ≠ 0, then which one of the following is correct?",
    options: ["A) f'(x) is an even function", "B) f'(x) is an odd function", "C) f'(x) may be an even or odd function", "D) f'(x) is a constant function"],
    correct: 1, topic: "Differential Calculus", year: "NDA-2024 (Mock)"
  },
  {
    q: "ABC is a triangle inscribed in a circle with centre O. Let α = ∠BAC, where 45° < α < 90°. Let β = ∠BOC. Which one is correct?",
    options: ["A) cos β = (1 - tan²α)/(1 + tan²α)", "B) cos β = (1 + tan²α)/(1 - tan²α)", "C) cos β = (2 tan α)/(1 + tan²α)", "D) sin β = 2 sin²α"],
    correct: 0, topic: "Geometry & Trigonometry", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the equation of the line passing through the point of intersection of the lines x + 2y - 3 = 0 and 2x - y + 5 = 0 and parallel to the line y - x + 10 = 0?",
    options: ["A) 7x - 7y + 18 = 0", "B) 5x - 7y + 18 = 0", "C) 5x - 5y + 18 = 0", "D) x - y + 5 = 0"],
    correct: 2, topic: "Straight Lines", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is the moment about the point i + 2j - k of a force represented by 3i + k acting through the point 2i - j + 3k?",
    options: ["A) -3i + 11j + 9k", "B) 3i + 2j + 9k", "C) 3i + 4j + 9k", "D) i + j + k"],
    correct: 0, topic: "Vector Algebra", year: "NDA-2024 (Mock)"
  },
  {
    q: "What is i¹⁰⁰ + i¹⁰⁰¹ + i¹⁰⁰² + i¹⁰⁰³ equal to (where i = √(-1))?",
    options: ["A) 0", "B) i", "C) -i", "D) 1"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2024 (Mock)"
  },
  {
    q: "If A = [[1, 2], [2, 3]] and A² - kA - I₂ = 0 where I₂ is the 2x2 identity matrix, then what is the value of k?",
    options: ["A) 4", "B) -4", "C) 8", "D) -8"],
    correct: 0, topic: "Matrices", year: "NDA-2024 (Mock)"
  }
];
const QUESTION_BANK_20 = [

  {
    q: "1. A survey shows that 63% of Indians like milk and 76% like butter. If x% of the Indians like both milk and butter, then find the value of x.",
    options: ["A) 38 ≤ x ≤ 64", "B) 39 ≤ x ≤ 63", "C) 37 ≤ x ≤ 63", "D) None of these"],
    correct: 1, topic: "Sets & Venn Diagrams", year: "NDA-2023 (Mock)"
  },
  {
    q: "2. If A={a,b,c}, then what is the number of proper subset of A?",
    options: ["A) 5", "B) 6", "C) 7", "D) 8"],
    correct: 2, topic: "Sets", year: "NDA-2023 (Mock)"
  },
  {
    q: "3. In a survey of 100 students... English only 18, English but not Hindi 23, English and Sanskrit 8, English 26, Sanskrit 48, Sanskrit and Hindi 8, no language 24. How many students were studying Hindi and English? / How many studying Hindi?",
    options: ["A) (i) 3, (ii) 18", "B) (i) 18, (ii) 3", "C) (i) 18, (ii) 18", "D) (i) 3, (ii) 3"],
    correct: 0, topic: "Sets & Venn Diagrams", year: "NDA-2023 (Mock)"
  },
  {
    q: "4. The equation z(z̄) + a(z̅) + (a̅)z + b = 0, b ∈ R represents a circle if:",
    options: ["A) |a|² > b", "B) |a|² < b", "C) |a|² = b", "D) None of these"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2023 (Mock)"
  },
  {
    q: "5. The locus of z satisfying the inequality log₁/₃|z+1| > log₁/₃|z-1| is:",
    options: ["A) R(z) < 0", "B) R(z) > 0", "C) I(z) < 0", "D) I(z) > 0"],
    correct: 0, topic: "Complex Numbers", year: "NDA-2023 (Mock)"
  },
  {
    q: "6. For any two complex numbers z₁, z₂ and c, d ∈ R, |cz₁ + dz₂|² + |dz₁ - cz₂|² is equal to:",
    options: ["A) (c²-d²)(|z₁|²+|z₂|²)", "B) (c²+d²)(|z₁|²-|z₂|²)", "C) (c²+d²)(|z₁|²+|z₂|²)", "D) None of these"],
    correct: 2, topic: "Complex Numbers", year: "NDA-2023 (Mock)"
  },
  {
    q: "7. If φ is a null set, then which one of the following is correct?",
    options: ["A) φ = 0", "B) φ = {}", "C) φ = {0}", "D) φ = {φ}"],
    correct: 1, topic: "Sets", year: "NDA-2023 (Mock)"
  },
  {
    q: "8. The function f(x) = e^(-|x|) is:",
    options: ["A) Continuous and differentiable everywhere", "B) Not continuous at x=0", "C) Continuous everywhere but not differentiable at x=0", "D) None of the above"],
    correct: 2, topic: "Limits & Continuity", year: "NDA-2023 (Mock)"
  },
  {
    q: "9. If f(x) = x² + 2x + 7 then find f'(3).",
    options: ["A) 6", "B) 7", "C) 8", "D) 9"],
    correct: 2, topic: "Differential Calculus", year: "NDA-2023 (Mock)"
  },
  {
    q: "10. Domain of the function f(x) = 1 / √(x - |x|) is:",
    options: ["A) (0, ∞)", "B) (-∞, 0)", "C) φ (Null set)", "D) None of these"],
    correct: 2, topic: "Functions", year: "NDA-2023 (Mock)"
  },
  {
    q: "11. Find the radian measures corresponding to the following degree measure 5° 37' 30\".",
    options: ["A) (π/16)ᶜ", "B) (π/8)ᶜ", "C) (π/32)ᶜ", "D) None of these"],
    correct: 2, topic: "Trigonometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "12. Find the angle traced by the hours hand and minute hand in a clock at half past four (4:30).",
    options: ["A) (π/3)ᶜ", "B) (π/2)ᶜ", "C) (π/4)ᶜ", "D) None of these"],
    correct: 2, topic: "Geometry & Angles", year: "NDA-2023 (Mock)"
  },
  {
    q: "13. The value of a for which the sum of the squares of the roots of the equation x² - (a-2)x - a - 1 = 0 assumes the least value is:",
    options: ["A) 0", "B) 1", "C) 2", "D) 3"],
    correct: 1, topic: "Quadratic Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "14. The equation ax² + bx + c = 0 has both roots positive only when:",
    options: ["A) a, b and c are of same sign", "B) a and c are of same sign and sign of b is opposite to it", "C) b and c are of the same sign and the sign of a opposite to it", "D) None of the above"],
    correct: 1, topic: "Quadratic Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "15. The roots of ax² + bx + c = 0 will be reciprocal to each other, if:",
    options: ["A) a = 1/c", "B) a = c", "C) b = ac", "D) a = b"],
    correct: 1, topic: "Quadratic Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "16. Consider Δ = determinant of [[a²+2a, 2a+1, 1], [2a+1, a+b, 1], [3, 3, 1]]. When a=1, then Δ is:",
    options: ["A) = 0", "B) > 0", "C) < 0", "D) None of these"],
    correct: 0, topic: "Determinants", year: "NDA-2023 (Mock)"
  },
  {
    q: "17. Consider the same determinant Δ. When a > 1 then Δ is:",
    options: ["A) = 0", "B) > 0", "C) < 0", "D) None of these"],
    correct: 1, topic: "Determinants", year: "NDA-2023 (Mock)"
  },
  {
    q: "18. Evaluate ∫[0 to π/2] √(sin x) / (√(sin x) + √(cos x)) dx",
    options: ["A) π", "B) π/2", "C) π/4", "D) 1"],
    correct: 2, topic: "Definite Integrals", year: "NDA-2023 (Mock)"
  },
  {
    q: "19. The differential equation y dx - 2x dy = 0 represents:",
    options: ["A) A family of parabolas", "B) A family of ellipses", "C) A family of circles", "D) A family of straight lines"],
    correct: 0, topic: "Differential Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "20. i·(j×k) + j·(k×i) + k·(i×j) is equal to:",
    options: ["A) 0", "B) 1", "C) 2", "D) 3"],
    correct: 3, topic: "Vector Algebra", year: "NDA-2023 (Mock)"
  },
  {
    q: "21. The points 2i-j+k, i-3j-5k and 3i-4j-4k are:",
    options: ["A) Collinear", "B) Vertices of an isosceles triangle", "C) Vertices of a right angle triangle", "D) None of the above"],
    correct: 2, topic: "Vector Algebra", year: "NDA-2023 (Mock)"
  },
  {
    q: "22. The straight lines x+2y+3=0, 2x+3y+1=0 and 3x+y+λ=0 are concurrent, if λ is equal to:",
    options: ["A) 10", "B) 14", "C) -12", "D) -16"],
    correct: 0, topic: "Straight Lines", year: "NDA-2023 (Mock)"
  },
  {
    q: "23. A particle is acted upon by forces: 3i-7k, 2i+3j+5k, -5i+4j-3k. In which plane does it move?",
    options: ["A) xy - plane", "B) yz - plane", "C) zx - plane", "D) None of these"],
    correct: 1, topic: "Vector Algebra", year: "NDA-2023 (Mock)"
  },
  {
    q: "24. If a and b are even integers, then what is the value of ∫[0 to π] sin(ax) sin(bx) dx, if a ≠ b?",
    options: ["A) 0", "B) a+b", "C) 1/(a-b)", "D) None of these"],
    correct: 0, topic: "Definite Integrals", year: "NDA-2023 (Mock)"
  },
  {
    q: "25. Which one of the following is correct?",
    options: ["A) A ∪ (B-C) = A ∩ (B ∩ C')", "B) A - (B ∪ C) = (A ∩ B') ∩ C'", "C) A - (B ∩ C) = (A ∩ B') ∩ C", "D) A ∩ (B-C) = (A ∩ B) ∩ C"],
    correct: 1, topic: "Sets", year: "NDA-2023 (Mock)"
  },
  {
    q: "26. If x = (a+1)⁶ and y = (a-1)⁶, then the number of terms in x - y is:",
    options: ["A) 1", "B) 2", "C) 3", "D) 4"],
    correct: 2, topic: "Binomial Theorem", year: "NDA-2023 (Mock)"
  },
  {
    q: "27. Find the value of x - y (from previous question) if a = √2.",
    options: ["A) 198", "B) 140√2", "C) 280", "D) None of these"],
    correct: 1, topic: "Binomial Theorem", year: "NDA-2023 (Mock)"
  },
  {
    q: "28. In ΔABC, a=5, b=4 and cos(A-B) = 31/32. Find the value of cos C.",
    options: ["A) 6/7", "B) 1/8", "C) 3/4", "D) None of these"],
    correct: 1, topic: "Properties of Triangles", year: "NDA-2023 (Mock)"
  },
  {
    q: "29. In ΔABC, a=5, b=4 and cos(A-B) = 31/32. Find the value of side c.",
    options: ["A) 2", "B) 6", "C) 10", "D) 12"],
    correct: 1, topic: "Properties of Triangles", year: "NDA-2023 (Mock)"
  },
  {
    q: "30. ΔABC (from previous questions) is:",
    options: ["A) an equilateral triangle", "B) an isosceles triangle", "C) a right angled triangle", "D) None of these"],
    correct: 1, topic: "Properties of Triangles", year: "NDA-2023 (Mock)"
  },
  {
    q: "31. The derivative of y = a^(x log_a(sin x)) is equal to:",
    options: ["A) log sin x + x tan x", "B) log sin x + x cot x", "C) y log(sin x) · e^(x cot x)", "D) y (log sin x + x cot x)"],
    correct: 3, topic: "Differential Calculus", year: "NDA-2023 (Mock)"
  },
  {
    q: "32. What is the arithmetic mean of the series: ⁿC₀, ⁿC₁, ⁿC₂, ..., ⁿCₙ?",
    options: ["A) 2ⁿ / n", "B) 2ⁿ / (n+1)", "C) 2ⁿ⁺¹ / (n+1)", "D) 2ⁿ⁺¹ / n"],
    correct: 1, topic: "Statistics & Binomial", year: "NDA-2023 (Mock)"
  },
  {
    q: "33. If E and F are independent events, then what is the value of P(E ∩ F)?",
    options: ["A) P(E) + P(F)", "B) 0", "C) P(E) · P(F)", "D) P(E) - P(F)"],
    correct: 2, topic: "Probability", year: "NDA-2023 (Mock)"
  },
  {
    q: "34. ∫ cos²x dx is equal to:",
    options: ["A) (1/3)cos³x + C", "B) -sin 2x + C", "C) x/2 + (1/4)sin 2x + C", "D) None of these"],
    correct: 2, topic: "Indefinite Integrals", year: "NDA-2023 (Mock)"
  },
  {
    q: "35. ∫ cos x / cos(x+α) dx is equal to:",
    options: ["A) sin x + sin α · cot x + C", "B) log cos(x+α) + C", "C) x cos α + sin α · log|cos(x+α)| + C", "D) None of these"],
    correct: 2, topic: "Indefinite Integrals", year: "NDA-2023 (Mock)"
  },
  {
    q: "36. What is the value of 8 / (8 / (8 / 8...))?",
    options: ["A) 8", "B) 7", "C) 6", "D) None of these"],
    correct: 0, topic: "Algebra", year: "NDA-2023 (Mock)"
  },
  {
    q: "37. If sin⁻¹(x) - cos⁻¹(x) = π/6, then what is the value of x?",
    options: ["A) x = -1/2", "B) x = 1", "C) x = 1/2", "D) x = √3 / 2"],
    correct: 3, topic: "Inverse Trigonometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "38. Consider two circles S₁ ≡ x² + y² = 4 and S₂ ≡ x² + y² - 6x - 8y = 24 with centres C₁ and C₂ and radii r₁ and r₂ respectively. Which of the following is true?",
    options: ["A) r₁ > r₂", "B) r₁ < r₂", "C) r₁ = r₂", "D) None of these"],
    correct: 1, topic: "Circles", year: "NDA-2023 (Mock)"
  },
  {
    q: "39. Find C₁C₂ (distance between centres of S₁ and S₂).",
    options: ["A) 2", "B) 3", "C) 4", "D) 5"],
    correct: 3, topic: "Circles", year: "NDA-2023 (Mock)"
  },
  {
    q: "40. Find the number of common tangents drawn to S₁ and S₂.",
    options: ["A) 0", "B) 1", "C) 3", "D) 4"],
    correct: 1, topic: "Circles", year: "NDA-2023 (Mock)"
  },
  {
    q: "41. What is the value of (cos 10° - sin 10°) / (cos 10° + sin 10°)?",
    options: ["A) 1/√2", "B) 1", "C) tan 35°", "D) tan 10°"],
    correct: 2, topic: "Trigonometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "42. What is the value of sin(5π/12)?",
    options: ["A) (√3 + 1)/2", "B) (√6 + √2)/4", "C) (√3 + √2)/4", "D) (√6 + 1)/2"],
    correct: 1, topic: "Trigonometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "43. If 10^(log₁₀|x|) = 2, what is the value of x?",
    options: ["A) 2 only", "B) -2 only", "C) 2 or -2", "D) -1 or 1"],
    correct: 2, topic: "Logarithms", year: "NDA-2023 (Mock)"
  },
  {
    q: "44. Evaluate ∫[-π to π] (tan x) / x² dx.",
    options: ["A) 1", "B) 0", "C) π", "D) -2"],
    correct: 1, topic: "Definite Integrals", year: "NDA-2023 (Mock)"
  },
  {
    q: "45. If x = f(t), y = g(t) such that d²y/dx² = 0, which one of the following is correct?",
    options: ["A) d²x/dt² = d²y/dt²", "B) d²x/dt² + d²y/dt² = 0", "C) (dx/dt)·(d²y/dt²) = (dy/dt)·(d²x/dt²)", "D) (dx/dt)·(d²y/dt²) + (dy/dt)·(d²x/dt²) = 0"],
    correct: 2, topic: "Differential Calculus", year: "NDA-2023 (Mock)"
  },
  {
    q: "46. If cos 4A = -1/2, how many values does cos A have?",
    options: ["A) 8", "B) 6", "C) 4", "D) 2"],
    correct: 2, topic: "Trigonometric Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "47. What is the type of matrix [[cos θ, sin θ], [-sin θ, cos θ]]?",
    options: ["A) Skew-symmetric", "B) Symmetric", "C) Orthogonal", "D) None of these"],
    correct: 2, topic: "Matrices", year: "NDA-2023 (Mock)"
  },
  {
    q: "48. A portion of a 30 m long tree is broken by storm and the top stuck up the ground making an angle of 30° with the ground level. The height of the tree where it is broken is:",
    options: ["A) 30√3 m", "B) 10 m", "C) 20√3 m", "D) 60 m"],
    correct: 1, topic: "Heights and Distances", year: "NDA-2023 (Mock)"
  },
  {
    q: "49. If the height of a pole is 4√3 m and length of its shadow is 4 m, then the angle of elevation is:",
    options: ["A) 30°", "B) 45°", "C) 60°", "D) 120°"],
    correct: 2, topic: "Heights and Distances", year: "NDA-2023 (Mock)"
  },
  {
    q: "50. The value of 2 tan⁻¹(1/3) is:",
    options: ["A) tan⁻¹(3/4)", "B) tan⁻¹(3/2)", "C) tan⁻¹(4/3)", "D) None of these"],
    correct: 0, topic: "Inverse Trigonometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "51. The HM between a/(1-ab) and a/(1+ab) is:",
    options: ["A) a / √(1-a²b²)", "B) a / (1-a²b²)", "C) a", "D) 1 / (1-a²b²)"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2023 (Mock)"
  },
  {
    q: "52. The first term of a GP whose second term is 2 and sum to infinity is 8 will be:",
    options: ["A) 4", "B) 1", "C) 3", "D) 5"],
    correct: 0, topic: "Sequences and Series", year: "NDA-2023 (Mock)"
  },
  {
    q: "53. The sum of 1 + 3 + 5 + 7 + ... to n terms is:",
    options: ["A) (n+1)²", "B) (2n)²", "C) n²", "D) (n-1)²"],
    correct: 2, topic: "Sequences and Series", year: "NDA-2023 (Mock)"
  },
  {
    q: "54. The third term of a GP is 4, so the product of the first five terms is:",
    options: ["A) (4)⁵", "B) (4)³", "C) (4)⁴", "D) None of these"],
    correct: 0, topic: "Sequences and Series", year: "NDA-2023 (Mock)"
  },
  {
    q: "55. The polar of focus of a parabola is:",
    options: ["A) X-axis", "B) Directrix", "C) Y-axis", "D) None of these"],
    correct: 1, topic: "Conic Sections (Parabola)", year: "NDA-2023 (Mock)"
  },
  {
    q: "56. Which of the following points lies on a parabola x² = 4ay?",
    options: ["A) (at², 2at)", "B) (2at, at)", "C) (2at², at)", "D) (2at, at²)"],
    correct: 3, topic: "Conic Sections (Parabola)", year: "NDA-2023 (Mock)"
  },
  {
    q: "57. Find the equation of parabola whose focus is at (-1,-2) and the directrix is the line x - 2y + 3 = 0.",
    options: ["A) x² + y² + 4xy + 32y + 16 = 0", "B) 4x² + y² + 4xy + 4x + 32y + 16 = 0", "C) 6x² + y² + 4xy - 4x + 32y + 16 = 0", "D) None of the above"],
    correct: 1, topic: "Conic Sections (Parabola)", year: "NDA-2023 (Mock)"
  },
  {
    q: "58. The population of four towns A, B, C and D as on 2000 are: 589.2, 419, 12184, 1644. What is the most appropriate diagram to represent the above data?",
    options: ["A) Pie chart", "B) Bar chart", "C) Histogram", "D) None of these"],
    correct: 1, topic: "Statistics", year: "NDA-2023 (Mock)"
  },
  {
    q: "59. Evaluate lim(x→0) (sin x) / x",
    options: ["A) 1", "B) 0", "C) -1", "D) None of these"],
    correct: 0, topic: "Limits", year: "NDA-2023 (Mock)"
  },
  {
    q: "60. Evaluate lim(x→∞) (sin x) / x",
    options: ["A) 1", "B) 0", "C) 2", "D) None of these"],
    correct: 1, topic: "Limits", year: "NDA-2023 (Mock)"
  },
  {
    q: "61. Two dice are thrown simultaneously. Find the probability of getting a total of at least 10.",
    options: ["A) 1/4", "B) 1/5", "C) 1/3", "D) 1/6"],
    correct: 3, topic: "Probability", year: "NDA-2023 (Mock)"
  },
  {
    q: "62. What is the probability that in a group of 2 people both will have the same birthday, assuming 365 days in a year and no one has a birthday on 29 Feb?",
    options: ["A) 1/366", "B) 1/365", "C) 2/365", "D) None of these"],
    correct: 1, topic: "Probability", year: "NDA-2023 (Mock)"
  },
  {
    q: "63. Let a, b, c be real numbers with a ≠ 0 and let α, β be the roots of ax² + bx + c = 0. Find the roots of the equation a³x² + abcx + c³ = 0.",
    options: ["A) α²β, β²α", "B) α, β²", "C) α²β, βα", "D) α³β, β³α"],
    correct: 0, topic: "Quadratic Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "64. If α = sin θ, β = cos θ then:",
    options: ["A) (a-c)² = b²-c²", "B) (a-c)² = b²+c²", "C) (a+c)² = b²-c²", "D) (a+c)² = b²+c²"],
    correct: 2, topic: "Quadratic Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "65. Find the equation whose roots are 1/(aα+b) and 1/(aβ+b).",
    options: ["A) cax² - bx + 1 = 0", "B) cax² + bx + 1 = 0", "C) cax² + bx - 1 = 0", "D) None of these"],
    correct: 0, topic: "Quadratic Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "66. If A = [[3, 2], [1, 4]], then what is A(adj A) equal to?",
    options: ["A) [[0, 10], [10, 0]]", "B) [[10, 1], [1, 10]]", "C) [[10, 0], [0, 10]]", "D) [[1, 0], [0, 1]]"],
    correct: 2, topic: "Matrices", year: "NDA-2023 (Mock)"
  },
  {
    q: "67. If 2ˣ + 2ʸ = 2^(x+y), then dy/dx is equal to:",
    options: ["A) (2^(x-y) - 2ˣ) / (-2ʸ)", "B) (2ˣ + 2ʸ) / (2ˣ - 2ʸ)", "C) (2ˣ + 2ʸ) / (1 + 2^(x+y))", "D) 2^(x-y) * (2ʸ - 1) / (1 - 2ˣ)"],
    correct: 3, topic: "Differential Calculus", year: "NDA-2023 (Mock)"
  },
  {
    q: "68. What is the angle between the planes 2x - y + z = 6 and x + y + 2z = 3?",
    options: ["A) π/4", "B) π/3", "C) π/2", "D) 90°"],
    correct: 1, topic: "3D Geometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "69. What is the binary equivalent of decimal number (0.8125)₁₀?",
    options: ["A) (0.1101)₂", "B) (0.1111)₂", "C) (0.1001)₂", "D) (0.1011)₂"],
    correct: 0, topic: "Binary Arithmetic", year: "NDA-2023 (Mock)"
  },
  {
    q: "70. If ω is a complex cube root of unity and 1 + ωⁿ + ω²ⁿ = 0, then n is equal to:",
    options: ["A) 3", "B) 5", "C) 6", "D) 9"],
    correct: 1, topic: "Complex Numbers", year: "NDA-2023 (Mock)"
  },
  {
    q: "71. If x + 1/x = 2, what is the principal value of sin⁻¹x?",
    options: ["A) 30°", "B) 45°", "C) 60°", "D) 90°"],
    correct: 3, topic: "Inverse Trigonometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "72. If f(x) = log((1-x)/(1+x)), what is the value of f(a) + f(b)?",
    options: ["A) f(a+b)", "B) f((a+b)/(1+ab))", "C) f((a-b)/(1+ab))", "D) f(a-b)"],
    correct: 1, topic: "Functions", year: "NDA-2023 (Mock)"
  },
  {
    q: "73. Two vertices of a triangle are (2,5) and (-6,3). If its centroid is (2,-1), find the third vertex.",
    options: ["A) (10, 11)", "B) (10, -11)", "C) (11, 10)", "D) (11, -10)"],
    correct: 1, topic: "Coordinate Geometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "74. What is the value of k, so that the line through (3, k) and (2, 7) is parallel to the line through (-1, 4) and (0, 6)?",
    options: ["A) k = 7", "B) k = 9", "C) k = 10", "D) None of these"],
    correct: 1, topic: "Straight Lines", year: "NDA-2023 (Mock)"
  },
  {
    q: "75. If A+B = [[5, 2], [0, 9]] and A-B = [[3, 6], [0, -1]], what is the value of AB?",
    options: ["A) [[4, -4], [0, 20]]", "B) [[0, 4], [4, -4]]", "C) [[0, 20], [4, 12]]", "D) [[4, 12], [0, 20]]"],
    correct: 0, topic: "Matrices", year: "NDA-2023 (Mock)"
  },
  {
    q: "76. If A and B are two events such that P(A ∪ B) = 5/6, P(A ∩ B) = 1/3, P(B') = 1/2, then which one of the following is not correct?",
    options: ["A) A and B are dependent", "B) A and B are independent", "C) A and B' are independent", "D) A' and B are independent"],
    correct: 0, topic: "Probability", year: "NDA-2023 (Mock)"
  },
  {
    q: "77. If 3^(x-1) + 3^(x+1) = 30, then what is the value of 3^(x+2) + 3^x?",
    options: ["A) 30", "B) 60", "C) 81", "D) 90"],
    correct: 3, topic: "Exponents", year: "NDA-2023 (Mock)"
  },
  {
    q: "78. Consider two lines L₁: (x+4)/1 = (y-3)/2 = (z+2)/3 and L₂: x/3 = (y-1)/-2 = z/1. The DC's of L₁ is:",
    options: ["A) <1/√14, 2/√14, 3/√14>", "B) <-1/√14, -2/√14, 3/√14>", "C) <1/√14, 2/√14, 1/√14>", "D) None of these"],
    correct: 0, topic: "3D Geometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "79. The angle between L₁ and L₂ is:",
    options: ["A) cos⁻¹(1/7)", "B) cos⁻¹(7)", "C) cos⁻¹(2/7)", "D) cos⁻¹(1/14)"],
    correct: 2, topic: "3D Geometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "80. If x + y = 12, then what is the maximum value of xy?",
    options: ["A) 25", "B) 36", "C) 49", "D) 64"],
    correct: 1, topic: "Maxima and Minima", year: "NDA-2023 (Mock)"
  },
  {
    q: "81. If 3 tan θ + 4 = 0 where π/2 < θ < π, then what is the value of 2 cot θ - 5 cos θ + sin θ?",
    options: ["A) 23/10", "B) 7/10", "C) 37/10", "D) -53/10"],
    correct: 0, topic: "Trigonometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "82. Let A and B be two matrices of n×n order. Let A be non-singular and B be singular, then: 1. AB is singular. 2. AB is non-singular. 3. A⁻¹B is singular. 4. A⁻¹B is non-singular. Which is/are correct?",
    options: ["A) 1 and 3", "B) 2 and 4", "C) Only 1", "D) None of these"],
    correct: 0, topic: "Matrices", year: "NDA-2023 (Mock)"
  },
  {
    q: "83. Consider: For non-empty sets A, B, C: 1. A - (B - C) = (A - B) ∪ C. 2. A - (B ∪ C) = (A - B) - C. Which is correct?",
    options: ["A) Only 1", "B) Only 2", "C) Both 1 and 2", "D) None of these"],
    correct: 1, topic: "Sets", year: "NDA-2023 (Mock)"
  },
  {
    q: "84. What is the solution of the differential equation dy/dx = y / (x + 2y³)?",
    options: ["A) y(1-xy) = Cx", "B) y³ - x = Cy", "C) x(1-xy) = Cy", "D) None of these"],
    correct: 1, topic: "Differential Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "85. What is the degree of the differential equation (d²y/dx²) = (y + (dy/dx)²)^(1/4)?",
    options: ["A) 1", "B) 2", "C) 3", "D) 4"],
    correct: 3, topic: "Differential Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "86. What is the value of sin⁻¹(sin(2π/3))?",
    options: ["A) -π/3", "B) 2π/3", "C) π/3", "D) -2π/3"],
    correct: 2, topic: "Inverse Trigonometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "87. If x = cos t, y = sin t, then d²y/dx² is equal to:",
    options: ["A) y⁻³", "B) y³", "C) -y⁻³", "D) -y³"],
    correct: 2, topic: "Differential Calculus", year: "NDA-2023 (Mock)"
  },
  {
    q: "88. What does the solution of the differential equation x dy - y dx = 0 represent?",
    options: ["A) Rectangular hyperbola", "B) Circle with centre at (0,0)", "C) Parabola with vertex at (0,0)", "D) Straight lines through origin"],
    correct: 3, topic: "Differential Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "89. If cos 20° - sin 20° = k, then what is the value of sin 40°?",
    options: ["A) 1 - k²", "B) 1 + k²", "C) k²", "D) k² - 1"],
    correct: 0, topic: "Trigonometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "90. Consider the curve y = √(9 - 2x²) and the point (x₁, y₁) at which the ordinate and abscissa are equal. Find the value of (x₁, y₁).",
    options: ["A) (√3, 3)", "B) (3, √3)", "C) (3, 3)", "D) (√3, √3)"],
    correct: 3, topic: "Coordinate Geometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "91. Find the equation of tangent at (x₁, y₁) (from previous question).",
    options: ["A) 2x + y - 3√3 = 0", "B) 2x + y + 3√3 = 0", "C) 2x - y - 3√3 = 0", "D) None of these"],
    correct: 0, topic: "Application of Derivatives", year: "NDA-2023 (Mock)"
  },
  {
    q: "92. Find the equation of normal at (x₁, y₁).",
    options: ["A) x + 2y + √3 = 0", "B) x - 2y + √3 = 0", "C) 2x + y + √3 = 0", "D) None of these"],
    correct: 1, topic: "Application of Derivatives", year: "NDA-2023 (Mock)"
  },
  {
    q: "93. If the vectors i - 2xj - 3yk and i + 3xj + 2yk are orthogonal to each other, then what is the locus of the point (x, y)?",
    options: ["A) Circle", "B) Ellipse", "C) Parabola", "D) Hyperbola"],
    correct: 1, topic: "Coordinate Geometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "94. Let α be the angle which the vector A = 2i - j + 2k makes with the z-axis, then what is the value of sin α?",
    options: ["A) 2/3", "B) 1/3", "C) √5/3", "D) √5/9"],
    correct: 2, topic: "Vector Algebra", year: "NDA-2023 (Mock)"
  },
  {
    q: "95. If f(x) = log(x - √(1+x²)), then what is ∫ f''(x) dx equal to?",
    options: ["A) -1/√(1+x²) + C", "B) -√(1+x²) + C", "C) log(x - √(1+x²)) + C", "D) None of these"],
    correct: 0, topic: "Calculus", year: "NDA-2023 (Mock)"
  },
  {
    q: "96. If (log₃x)² + log₃x < 2 then which one of the following is correct?",
    options: ["A) 0 < x < 1/9", "B) 1/9 < x < 3", "C) 3 < x < 8", "D) 1/9 ≤ x < 3"],
    correct: 1, topic: "Logarithms & Inequalities", year: "NDA-2023 (Mock)"
  },
  {
    q: "97. What is the number of digits in the number 8¹⁵? (Given log₁₀2 ≈ 0.3010)",
    options: ["A) 15", "B) 14", "C) 13", "D) None of these"],
    correct: 1, topic: "Logarithms", year: "NDA-2023 (Mock)"
  },
  {
    q: "98. Check the points (2, 4) and (8, 12) on the same or opposite side of the line 6x - 8y = 16.",
    options: ["A) Same side", "B) Opposite side", "C) Vertical side", "D) None of these"],
    correct: 0, topic: "Straight Lines", year: "NDA-2023 (Mock)"
  },
  {
    q: "99. A committee of five members is to be made from 4 gentlemen and 6 ladies. Find the number of ways in which committee can be formed if gentlemen are in majority.",
    options: ["A) 60", "B) 66", "C) 120", "D) 126"],
    correct: 1, topic: "Permutations & Combinations", year: "NDA-2023 (Mock)"
  },
  {
    q: "100. Find the number of ways if ladies are in majority.",
    options: ["A) 60", "B) 66", "C) 120", "D) 186"],
    correct: 3, topic: "Permutations & Combinations", year: "NDA-2023 (Mock)"
  },
  {
    q: "101. Find the number of ways if exactly 3 ladies are chosen.",
    options: ["A) 120", "B) 126", "C) 60", "D) 40"],
    correct: 0, topic: "Permutations & Combinations", year: "NDA-2023 (Mock)"
  },
  {
    q: "102. Solve the equation 3 cos²x - 10 cos x + 3 = 0.",
    options: ["A) nπ + cos⁻¹(1/3)", "B) 2nπ + cos⁻¹(1/3)", "C) 2nπ ± cos⁻¹(1/3)", "D) None of these"],
    correct: 2, topic: "Trigonometric Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "103. Find the middle term in the expansion of (3x - x³/6)⁹.",
    options: ["A) 189/8 x¹⁷, -21/16 x¹⁹", "B) -189/8 x¹⁷, -21/16 x¹⁹", "C) -189/8 x¹⁷, 21/16 x¹⁹", "D) None of these"],
    correct: 2, topic: "Binomial Theorem", year: "NDA-2023 (Mock)"
  },
  {
    q: "104. If the correlation between two variables is perfect, then the value of coefficient of correlation is:",
    options: ["A) 0", "B) 1", "C) -1", "D) ±1"],
    correct: 3, topic: "Statistics", year: "NDA-2023 (Mock)"
  },
  {
    q: "105. The number of real roots of the equation e^(sin x) - e^(-sin x) - 4 = 0 are:",
    options: ["A) 2", "B) 1", "C) Infinite", "D) None of these (0)"],
    correct: 3, topic: "Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "106. If x and y are independent variables, then what is the value of regression coefficient of y on x?",
    options: ["A) 1", "B) -1", "C) 0", "D) ∞"],
    correct: 2, topic: "Statistics", year: "NDA-2023 (Mock)"
  },
  {
    q: "107. What is the value of X, if (1010)₂ × (111)₂ = (X)₁₀?",
    options: ["A) 80", "B) 60", "C) 70", "D) 75"],
    correct: 2, topic: "Binary Arithmetic", year: "NDA-2023 (Mock)"
  },
  {
    q: "108. What are the coordinates of the point of intersection of the line y = mx + 1/m and the curve y² = 4x?",
    options: ["A) (1/m², 2/m²)", "B) (1/m, -2/m)", "C) (1/m², 2/m)", "D) None of these"],
    correct: 2, topic: "Coordinate Geometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "109. If tan pθ - tan qθ = 0, then the values of θ form a series in:",
    options: ["A) GP", "B) HP", "C) AP", "D) None of these"],
    correct: 2, topic: "Trigonometric Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "110. Consider symmetric matrices A and B: 1. AB is symmetric. 2. A+B is symmetric. 3. AB+BA is symmetric. 4. ABBA is symmetric. Which are correct?",
    options: ["A) 1 and 2", "B) 2 and 3", "C) 2, 3 and 4", "D) 3 and 4"],
    correct: 2, topic: "Matrices", year: "NDA-2023 (Mock)"
  },
  {
    q: "111. What is the value of 1/(2 sin 10°) - 2 sin 70°?",
    options: ["A) 1", "B) -1", "C) 0", "D) 2"],
    correct: 0, topic: "Trigonometry", year: "NDA-2023 (Mock)"
  },
  {
    q: "112. If f(x) = sin²(x²), then f'(x) is equal to:",
    options: ["A) 4 sin(x²) cos(x²)", "B) 4x sin(x²) cos(x²)", "C) 4 sin(x²) cos x²", "D) None of these"],
    correct: 1, topic: "Differential Calculus", year: "NDA-2023 (Mock)"
  },
  {
    q: "113. If the sides of a triangle are 13 cm, 14 cm and 15 cm then the area of its incircle is:",
    options: ["A) (36 π) cm²", "B) (25 π) cm²", "C) (16 π) cm²", "D) None of these"],
    correct: 2, topic: "Properties of Triangles", year: "NDA-2023 (Mock)"
  },
  {
    q: "114. If the angle of depression and elevation of the top of a tower of height h from the top and bottom of a second tower are x° and y° then the height of the second tower is:",
    options: ["A) h(1 + tan x° cot y°)", "B) h(1 + tan y° cot x°)", "C) h(tan x° + tan y°)", "D) None of the above"],
    correct: 0, topic: "Heights and Distances", year: "NDA-2023 (Mock)"
  },
  {
    q: "115. If A is a non-singular square matrix, then adj(adj A) is equal to:",
    options: ["A) |A|^(n-1) A", "B) |A|^(n-2) A", "C) |A|^n A", "D) None of these"],
    correct: 1, topic: "Matrices", year: "NDA-2023 (Mock)"
  },
  {
    q: "116. The value of the determinant |[[1!, 2!, 3!], [2!, 3!, 4!], [3!, 4!, 5!]]| is:",
    options: ["A) 2!", "B) 3!", "C) 4!", "D) 5!"],
    correct: 3, topic: "Determinants", year: "NDA-2023 (Mock)"
  },
  {
    q: "117. If y = A e^(mx) + B e^(-mx), then d²y/dx² is equal to:",
    options: ["A) n²y", "B) m²", "C) m²y", "D) n²"],
    correct: 2, topic: "Differential Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "118. Find the integrating factor of the differential equation sec x (dy/dx) = y + sin x.",
    options: ["A) e^(sin x)", "B) e^(-sin x)", "C) e^(cos x)", "D) e^(-cos x)"],
    correct: 1, topic: "Differential Equations", year: "NDA-2023 (Mock)"
  },
  {
    q: "119. In how many ways can 9 books be arranged on a shelf so that a particular pair of books shall never be together?",
    options: ["A) 7 × 8!", "B) 8 × 8!", "C) 8!", "D) None of these"],
    correct: 0, topic: "Permutations & Combinations", year: "NDA-2023 (Mock)"
  },
  {
    q: "120. If X = {4,5,6} and Y = {0,1} and f: X → Y defined by f = {(4,1), (5,1), (6,0)}, then f is:",
    options: ["A) One-one, into", "B) One-one, onto", "C) Many-one, into", "D) Many-one, onto"],
    correct: 3, topic: "Functions & Relations", year: "NDA-2023 (Mock)"
  }
];

const QUESTION_BANKS = {
  1: QUESTION_BANK_1,
  2: QUESTION_BANK_2,
  3: QUESTION_BANK_3,
  4: QUESTION_BANK_4,
  5: QUESTION_BANK_5,
  6: QUESTION_BANK_6,
  7: QUESTION_BANK_7,
  8: QUESTION_BANK_8,
  9: QUESTION_BANK_9,
  10: QUESTION_BANK_10,
  11: QUESTION_BANK_11,
  12: QUESTION_BANK_12,
  13: QUESTION_BANK_13,
  14: QUESTION_BANK_14,
  15: QUESTION_BANK_15,
  16: QUESTION_BANK_16,
  17: QUESTION_BANK_17,
  18: QUESTION_BANK_18,
  19: QUESTION_BANK_19,
  20: QUESTION_BANK_20,
};

// ═══════════════════════════════════════════════════════════════════════════════
//  SECTIONS
// ═══════════════════════════════════════════════════════════════════════════════
const SECTIONS = [
  "Algebra", "Matrices & Determinants", "Trigonometry", "Analytical Geometry",
  "Differential Calculus", "Integral Calculus", "Differential Equations",
  "Vector Algebra", "Statistics & Probability", "Others",
];

// ═══════════════════════════════════════════════════════════════════════════════
//  BUILD MOCK TESTS — picks the right bank per test ID, pads to 120 questions
// ═══════════════════════════════════════════════════════════════════════════════
const buildQuestions = (testId) => {
  const bank = QUESTION_BANKS[testId] || QUESTION_BANK_1;
  return bank.map(q => ({ ...q }));
};

const MOCK_TESTS = Array.from({ length: 20 }, (_, i) => {
  const id = i + 1;
  const bank = QUESTION_BANKS[id] || QUESTION_BANK_1;
  return {
    id,
    title: `NDA Mathematics Mock Test – ${id}`,
    serial: `NDA/MATH/${String(id).padStart(2, "0")}`,
    duration: 150,
    totalQ: 120,
    sections: SECTIONS,
    questions: [
      ...buildQuestions(id),
      ...Array.from({ length: Math.max(0, 120 - bank.length) }, (_, j) => ({
        q: `[Mock ${id}] Q${bank.length + j + 1}: Placeholder — replace with your question.`,
        options: ["A) Option one", "B) Option two", "C) Option three", "D) Option four"],
        correct: null,
        topic: SECTIONS[j % SECTIONS.length],
        year: "",
      })),
    ],
  };
});

// ═══════════════════════════════════════════════════════════════════════════════
//  DESIGN TOKENS  (unchanged from original)
// ═══════════════════════════════════════════════════════════════════════════════
const C = {
  TEAL: "#0ABFBC", TEAL_D: "#07A0A0", INDIGO: "#6C63FF", INDIGO_D: "#5148E8",
  CORAL: "#FF6B6B", CORAL_D: "#E85555", EMERALD: "#10D48E", EMERALD_D: "#0CB87A",
  AMBER: "#F7B731", AMBER_D: "#E0A020", SAPPHIRE: "#3B8BEB",
  pageBg: d => d ? `radial-gradient(ellipse 65% 55% at 10% 5%,rgba(108,99,255,.10) 0%,transparent 55%),radial-gradient(ellipse 50% 45% at 90% 95%,rgba(10,191,188,.08) 0%,transparent 55%),#060810` : `radial-gradient(ellipse 65% 55% at 10% 5%,rgba(108,99,255,.07) 0%,transparent 55%),radial-gradient(ellipse 50% 45% at 90% 95%,rgba(10,191,188,.06) 0%,transparent 55%),#ECEEF5`,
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
  "Algebra": "#6C63FF", "Matrices & Determinants": "#FF6B6B", "Trigonometry": "#0ABFBC",
  "Analytical Geometry": "#F7B731", "Differential Calculus": "#3B8BEB",
  "Integral Calculus": "#10D48E", "Differential Equations": "#EC4899",
  "Vector Algebra": "#F97316", "Statistics & Probability": "#A78BFA", "Others": "#7A8BB0",
};

const CARD_GRADIENTS = [
  ["#0ABFBC", "#6C63FF"], ["#FF6B6B", "#F7B731"], ["#6C63FF", "#0ABFBC"],
  ["#10D48E", "#3B8BEB"], ["#F7B731", "#FF6B6B"], ["#3B8BEB", "#10D48E"], ["#EC4899", "#6C63FF"],
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Fira+Code:wght@400;500;600&family=Playfair+Display:ital,wght@0,700;0,900;1,600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{min-height:100vh;overflow-x:hidden;}
button,input,select{font-family:'Plus Jakarta Sans',sans-serif;}
.def-bg{background-image:radial-gradient(rgba(108,99,255,.18) 1px,transparent 1px),radial-gradient(rgba(10,191,188,.10) 1px,transparent 1px);background-size:38px 38px,76px 76px;background-position:0 0,19px 19px;}
.mono{font-family:'Fira Code',monospace;}.jakarta{font-family:'Plus Jakarta Sans',sans-serif;}.serif{font-family:'Playfair Display',serif;}
.scroll-y{overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(108,99,255,.35) transparent;}
.scroll-y::-webkit-scrollbar{width:4px;}.scroll-y::-webkit-scrollbar-thumb{background:rgba(108,99,255,.35);border-radius:2px;}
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

const fmt = s => { const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60; return `${h > 0 ? String(h).padStart(2, "0") + ":" : ""}${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`; };
const calcScore = (questions, answers) => { let correct = 0, wrong = 0, skipped = 0; questions.forEach((q, i) => { if (answers[i] === undefined || answers[i] === null) skipped++; else if (answers[i] === q.correct) correct++; else wrong++; }); return { correct, wrong, skipped, score: Math.round((correct * 2.5 - wrong * 0.833) * 100) / 100 }; };

function PrismBar({ variant = "default" }) {
  const bars = { default: "linear-gradient(90deg,#0ABFBC,#6C63FF,#FF6B6B,#10D48E)", teal: "linear-gradient(90deg,#07A0A0,#0ABFBC,#3B8BEB)", indigo: "linear-gradient(90deg,#5148E8,#6C63FF,#FF6B6B)", coral: "linear-gradient(90deg,#E85555,#FF6B6B,#F7B731)", emerald: "linear-gradient(90deg,#0CB87A,#10D48E,#0ABFBC)" };
  return <div style={{ height: 3, background: bars[variant] || bars.default, flexShrink: 0 }} />;
}
function SectionLabel({ text, color = C.TEAL }) {
  return (<div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}><div style={{ width: 3, height: 18, background: color, borderRadius: 2, flexShrink: 0, boxShadow: `0 0 10px ${color}99` }} /><span className="jakarta" style={{ fontWeight: 700, fontSize: 11.5, letterSpacing: ".2em", textTransform: "uppercase", color }}>{text}</span></div>);
}
function Chip({ label, color = C.TEAL }) {
  return <span className="jakarta" style={{ padding: "3px 12px", borderRadius: 7, background: `${color}15`, border: `1px solid ${color}40`, fontSize: 11.5, fontWeight: 600, letterSpacing: ".06em", color }}>{label}</span>;
}
function StatTile({ label, val, color, isDark }) {
  return (<div style={{ padding: "14px 12px", textAlign: "center", borderRadius: 12, background: C.cardBg(isDark), backdropFilter: "blur(14px)", border: `1px solid ${C.cardBdr(isDark)}`, position: "relative", overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 110%,${color}1A,transparent 65%)`, pointerEvents: "none" }} /><div className="mono" style={{ fontSize: 22, color, lineHeight: 1, marginBottom: 4 }}>{val}</div><div className="jakarta" style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: C.secondary(isDark) }}>{label}</div></div>);
}

function MockListPage({ isDark, onSelect, attempted }) {
  const [search, setSearch] = useState("");
  const filtered = MOCK_TESTS.filter(mt => mt.title.toLowerCase().includes(search.toLowerCase()) || mt.serial.includes(search));
  return (
    <div className="float-up">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 12, marginBottom: 22 }}>
        {[{ label: "Total Tests", val: 20, color: C.INDIGO }, { label: "Attempted", val: attempted.length, color: C.EMERALD }, { label: "Remaining", val: 20 - attempted.length, color: C.CORAL }, { label: "Qs / Test", val: 120, color: C.TEAL }, { label: "Duration", val: "150 m", color: C.SAPPHIRE }, { label: "Max Marks", val: 300, color: C.AMBER }].map(s => <StatTile key={s.label} {...s} isDark={isDark} />)}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22, padding: "13px 20px", borderRadius: 10, background: `linear-gradient(90deg,${C.coralDim(isDark)},${C.indigoDim(isDark)},${C.tealDim(isDark)})`, border: `1px solid ${C.indigoBdr(isDark)}` }}>
        <span style={{ fontSize: 18 }}>📋</span>
        <span className="jakarta" style={{ fontSize: 13, color: C.secondary(isDark), lineHeight: 1.5 }}><strong style={{ color: C.CORAL }}>Marking:</strong>&nbsp;<span style={{ color: C.EMERALD }}>+2.5 correct</span>&nbsp;·&nbsp;<span style={{ color: C.CORAL }}>−0.833 incorrect</span>&nbsp;·&nbsp;0 unattempted&nbsp;&nbsp;|&nbsp;&nbsp;<strong style={{ color: C.TEAL }}>Total 300 Marks · 120 Questions · 150 Min</strong></span>
      </div>
      <div style={{ position: "relative", marginBottom: 24 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by title or serial number…" style={{ width: "100%", padding: "11px 16px 11px 42px", borderRadius: 10, border: `1px solid ${C.cardBdr(isDark)}`, background: C.cardBg(isDark), backdropFilter: "blur(14px)", color: C.primary(isDark), fontSize: 14, outline: "none", transition: "border .2s" }} onFocus={e => e.target.style.borderColor = C.indigoBdr(isDark)} onBlur={e => e.target.style.borderColor = C.cardBdr(isDark)} />
        <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: C.muted(isDark), pointerEvents: "none" }}>🔍</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))", gap: 18 }}>
        {filtered.map((mt, idx) => {
          const done = attempted.includes(mt.id);
          const [from, to] = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];
          return (
            <motion.div key={mt.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * .022, duration: .44, ease: [.22, 1, .36, 1] }} whileHover={{ y: -5, scale: 1.012 }} whileTap={{ scale: .976 }} onClick={() => onSelect(mt.id)} style={{ cursor: "pointer", borderRadius: 14, overflow: "hidden", background: C.cardBg(isDark), backdropFilter: "blur(18px)", border: `1px solid ${done ? `${C.EMERALD}44` : C.cardBdr(isDark)}`, boxShadow: done ? `0 0 0 1px ${C.EMERALD}22,${C.shadow(isDark)}` : C.shadow(isDark), transition: "box-shadow .2s" }}>
              <div style={{ height: 3, background: `linear-gradient(90deg,${from},${to})` }} />
              <div style={{ padding: "18px 20px 17px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <span className="mono" style={{ fontSize: 10.5, color: from, letterSpacing: ".1em" }}>{mt.serial}</span>
                  {done && <span className="jakarta badge-glow" style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 9px", borderRadius: 20, fontSize: 10.5, fontWeight: 700, letterSpacing: ".08em", background: `${C.EMERALD}18`, border: `1px solid ${C.EMERALD}44`, color: C.EMERALD }}>✓ DONE</span>}
                </div>
                <h3 className="jakarta" style={{ fontWeight: 700, fontSize: 16.5, color: C.primary(isDark), lineHeight: 1.28, marginBottom: 13 }}>{mt.title}</h3>
                <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 14 }}>
                  <Chip label={`${mt.totalQ} Qs`} color={C.INDIGO} /><Chip label={`${mt.duration} Min`} color={C.TEAL} /><Chip label="300 Marks" color={C.AMBER} />
                </div>
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 14 }}>
                  {mt.sections.slice(0, 5).map(s => <span key={s} className="jakarta" style={{ padding: "2px 8px", borderRadius: 5, fontSize: 10.5, fontWeight: 500, color: TOPIC_HUE[s] || C.secondary(isDark), background: `${TOPIC_HUE[s] || C.INDIGO}14`, border: `1px solid ${TOPIC_HUE[s] || C.INDIGO}28` }}>{s}</span>)}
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

function IntroPage({ mt, isDark, onStart, onBack }) {
  const cBg = C.cardBg(isDark), cBdr = C.cardBdr(isDark);
  return (
    <div className="scale-in" style={{ maxWidth: 760, margin: "0 auto" }}>
      <button onClick={onBack} className="jakarta" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "9px 18px", borderRadius: 9, border: `1px solid ${cBdr}`, background: cBg, backdropFilter: "blur(12px)", cursor: "pointer", marginBottom: 24, fontWeight: 700, fontSize: 13, letterSpacing: ".08em", color: C.TEAL, transition: "all .2s" }} onMouseEnter={e => e.currentTarget.style.borderColor = C.tealBdr(isDark)} onMouseLeave={e => e.currentTarget.style.borderColor = cBdr}>← ALL TESTS</button>
      <div style={{ borderRadius: 16, overflow: "hidden", background: cBg, border: `1px solid ${cBdr}`, backdropFilter: "blur(22px)", boxShadow: C.shadow(isDark) }}>
        <PrismBar />
        <div style={{ padding: "34px 38px" }}>
          <div className="mono" style={{ fontSize: 11, color: C.CORAL, letterSpacing: ".18em", marginBottom: 10 }}>{mt.serial}</div>
          <h2 className="serif" style={{ fontWeight: 700, fontSize: "clamp(1.5rem,3vw,2.1rem)", color: C.primary(isDark), lineHeight: 1.2, marginBottom: 28, fontStyle: "italic" }}>{mt.title}</h2>
          <div style={{ height: 1, background: `linear-gradient(90deg,transparent,${C.indigoBdr(isDark)},transparent)`, marginBottom: 26 }} />
          <SectionLabel text="Examination Details" color={C.TEAL} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(155px,1fr))", gap: 13, marginBottom: 30 }}>
            {[{ label: "Total Questions", val: "120", col: C.INDIGO }, { label: "Duration", val: "2 Hrs 30 Min", col: C.TEAL }, { label: "Maximum Marks", val: "300", col: C.EMERALD }, { label: "Correct Answer", val: "+2.5", col: C.EMERALD }, { label: "Incorrect Answer", val: "−0.833", col: C.CORAL }, { label: "Unattempted", val: "0", col: C.secondary(isDark) }].map(item => (
              <div key={item.label} style={{ padding: "14px 15px", borderRadius: 11, background: isDark ? "rgba(255,255,255,.04)" : "rgba(20,30,80,.03)", border: `1px solid ${item.col}2A`, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${item.col},transparent)` }} />
                <div className="mono" style={{ fontSize: 19, color: item.col, marginBottom: 4 }}>{item.val}</div>
                <div className="jakarta" style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: C.secondary(isDark) }}>{item.label}</div>
              </div>
            ))}
          </div>
          <SectionLabel text="Marking Scheme" color={C.CORAL} />
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 30 }}>
            {[{ txt: "Correct", pts: "+2.5", col: C.EMERALD }, { txt: "Incorrect", pts: "−0.833", col: C.CORAL }, { txt: "Unattempted", pts: "0", col: C.muted(isDark) }].map(m => (
              <div key={m.txt} style={{ flex: "1 1 140px", padding: "16px", borderRadius: 11, background: `${m.col}12`, border: `1px solid ${m.col}33`, textAlign: "center" }}>
                <div className="mono" style={{ fontSize: 26, color: m.col, marginBottom: 4 }}>{m.pts}</div>
                <div className="jakarta" style={{ fontSize: 11.5, fontWeight: 600, color: C.secondary(isDark), letterSpacing: ".1em", textTransform: "uppercase" }}>{m.txt}</div>
              </div>
            ))}
          </div>
          <SectionLabel text="Topics Covered" color={C.INDIGO} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 30 }}>
            {mt.sections.map(s => <span key={s} className="jakarta" style={{ padding: "4px 13px", borderRadius: 7, background: `${TOPIC_HUE[s] || C.INDIGO}14`, border: `1px solid ${TOPIC_HUE[s] || C.INDIGO}30`, fontSize: 12.5, color: TOPIC_HUE[s] || C.INDIGO, fontWeight: 500 }}>{s}</span>)}
          </div>
          <SectionLabel text="Instructions" color={C.INDIGO} />
          <ul style={{ paddingLeft: 0, listStyle: "none", marginBottom: 34 }}>
            {["Read each question carefully before selecting your answer.", "Navigate between questions using the palette or Prev/Next buttons.", "Blue questions on the palette = marked for review.", "Negative marking: −0.833 per wrong answer. Attempt wisely.", "Timer auto-submits the paper when 150 minutes expire.", "Complete topic-wise analysis is shown immediately after submission."].map((ins, i) => (
              <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "9px 0", borderBottom: `1px solid ${C.navBdr(isDark)}` }}>
                <span className="mono" style={{ color: C.INDIGO, fontSize: 12.5, flexShrink: 0, marginTop: 2 }}>{String(i + 1).padStart(2, "0")}.</span>
                <span className="jakarta" style={{ fontSize: 13.5, color: C.secondary(isDark), lineHeight: 1.6 }}>{ins}</span>
              </li>
            ))}
          </ul>
          <motion.button whileHover={{ scale: 1.025 }} whileTap={{ scale: .97 }} onClick={onStart} className="jakarta" style={{ width: "100%", padding: "17px", borderRadius: 11, border: "none", cursor: "pointer", background: "linear-gradient(135deg,#0ABFBC,#6C63FF,#FF6B6B)", fontWeight: 800, fontSize: 17, letterSpacing: ".14em", textTransform: "uppercase", color: "#fff", boxShadow: "0 10px 38px rgba(108,99,255,.45)" }}>COMMENCE TEST →</motion.button>
        </div>
      </div>
    </div>
  );
}

function ExamPage({ mt, isDark, onSubmit }) {
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState(new Set());
  const [curQ, setCurQ] = useState(0);
  const [time, setTime] = useState(mt.duration * 60);
  const [flash, setFlash] = useState(false);
  const [palette, setPalette] = useState(true);
  const [confirm, setConfirm] = useState(false);
  const questions = mt.questions;
  useEffect(() => { const t = setInterval(() => setTime(s => { if (s <= 1) { clearInterval(t); onSubmit(answers); return 0; } return s - 1; }), 1000); return () => clearInterval(t); }, []);
  const pick = (qi, oi) => { setAnswers(a => ({ ...a, [qi]: oi })); setFlash(true); setTimeout(() => setFlash(false), 180); };
  const toggleMark = () => setMarked(m => { const n = new Set(m); n.has(curQ) ? n.delete(curQ) : n.add(curQ); return n; });
  const getState = qi => { if (qi === curQ) return "current"; if (answers[qi] !== undefined) return "answered"; if (marked.has(qi)) return "marked"; return "empty"; };
  const q = questions[curQ];
  const topicC = TOPIC_HUE[q?.topic] || C.INDIGO;
  const answered = Object.keys(answers).length;
  const remaining = questions.length - answered;
  const timeWarn = time < 300, timeCrit = time < 60;
  const cBg = C.cardBg(isDark), cBdr = C.cardBdr(isDark);
  return (
    <div>
      <div style={{ position: "sticky", top: 0, zIndex: 80, background: isDark ? "rgba(6,8,16,.97)" : "rgba(236,238,245,.97)", backdropFilter: "blur(18px)", borderBottom: `1px solid ${C.navBdr(isDark)}`, padding: "10px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div>
          <div className="jakarta" style={{ fontWeight: 700, fontSize: 14.5, color: C.primary(isDark) }}>{mt.serial} · <span style={{ color: C.INDIGO }}>Q{curQ + 1}</span>/{questions.length}</div>
          <span className="mono" style={{ fontSize: 10, color: topicC }}>{q?.topic}{q?.year ? ` · ${q.year}` : ""}</span>
        </div>
        <div style={{ flex: 1, maxWidth: 290 }}>
          <div style={{ height: 6, borderRadius: 3, overflow: "hidden", background: isDark ? "rgba(255,255,255,.07)" : "rgba(20,30,80,.07)" }}>
            <motion.div animate={{ width: `${(answered / questions.length) * 100}%` }} transition={{ duration: .4 }} style={{ height: "100%", borderRadius: 3, background: "linear-gradient(90deg,#0ABFBC,#6C63FF,#FF6B6B)" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
            <span className="jakarta" style={{ fontSize: 10.5, color: C.muted(isDark) }}>{answered} answered</span>
            <span className="jakarta" style={{ fontSize: 10.5, color: C.muted(isDark) }}>{remaining} left</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 15px", borderRadius: 9, border: `1px solid ${timeCrit ? `${C.CORAL}66` : timeWarn ? `${C.AMBER}66` : C.indigoBdr(isDark)}`, background: timeCrit ? `${C.CORAL}14` : timeWarn ? `${C.AMBER}10` : C.indigoDim(isDark), transition: "all .3s" }}>
          <span style={{ fontSize: 13 }}>{timeCrit ? "⚠" : "⏱"}</span>
          <span className={`mono${timeCrit ? " timer-warn" : ""}`} style={{ fontSize: 20, fontWeight: 600, color: timeCrit ? C.CORAL : timeWarn ? C.AMBER : C.INDIGO }}>{fmt(time)}</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setPalette(p => !p)} className="jakarta" style={{ padding: "8px 13px", borderRadius: 8, cursor: "pointer", background: C.indigoDim(isDark), border: `1px solid ${C.indigoBdr(isDark)}`, fontWeight: 700, fontSize: 12.5, color: C.INDIGO }}>{palette ? "HIDE" : "PALETTE"}</button>
          <button onClick={() => setConfirm(true)} className="jakarta" style={{ padding: "8px 13px", borderRadius: 8, cursor: "pointer", background: C.coralDim(isDark), border: `1px solid ${C.coralBdr(isDark)}`, fontWeight: 700, fontSize: 12.5, color: C.CORAL }}>SUBMIT</button>
        </div>
      </div>
      <div style={{ display: "grid", gap: 16, padding: "18px 0", gridTemplateColumns: palette ? "1fr 268px" : "1fr", alignItems: "start" }}>
        <div style={{ borderRadius: 14, background: cBg, border: `1px solid ${cBdr}`, backdropFilter: "blur(18px)", overflow: "hidden" }}>
          <div style={{ height: 3, background: `linear-gradient(90deg,${topicC},${topicC}55,transparent)` }} />
          <div style={{ padding: "26px 30px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
              <div className="mono" style={{ width: 36, height: 36, borderRadius: 9, flexShrink: 0, background: C.indigoDim(isDark), border: `1.5px solid ${C.indigoBdr(isDark)}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, color: C.INDIGO }}>{curQ + 1}</div>
              <span style={{ padding: "3px 11px", borderRadius: 20, fontSize: 11.5, fontWeight: 700, fontFamily: "'Plus Jakarta Sans',sans-serif", letterSpacing: ".07em", background: `${topicC}18`, border: `1px solid ${topicC}44`, color: topicC }}>{q?.topic}</span>
              {q?.year && <span className="jakarta" style={{ padding: "3px 9px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: `${C.AMBER}14`, border: `1px solid ${C.AMBER}44`, color: C.AMBER }}>{q.year}</span>}
              {marked.has(curQ) && <span className="jakarta" style={{ padding: "3px 9px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: `${C.SAPPHIRE}18`, border: `1px solid ${C.SAPPHIRE}44`, color: C.SAPPHIRE }}>★ MARKED</span>}
            </div>
            <p className="serif" style={{ fontSize: "clamp(15px,2vw,17.5px)", color: C.primary(isDark), lineHeight: 1.85, marginBottom: 26, fontWeight: 400, whiteSpace: "pre-line" }}>{q?.q}</p>
            <div style={{ display: "grid", gap: 10 }}>
              {q?.options.map((opt, oi) => {
                const sel = answers[curQ] === oi;
                const optC = [C.CORAL, C.INDIGO, C.TEAL, C.EMERALD][oi];
                return (
                  <motion.div key={oi} whileHover={{ x: 4 }} whileTap={{ scale: .99 }} className={flash && sel ? "option-pop" : ""} onClick={() => pick(curQ, oi)} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 18px", borderRadius: 11, cursor: "pointer", border: `1.5px solid ${sel ? optC : cBdr}`, background: sel ? (isDark ? `${optC}1C` : `${optC}0E`) : C.rowBg(isDark), transition: "all .14s", position: "relative", overflow: "hidden" }}>
                    {sel && <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 0% 50%,${optC}16,transparent 60%)`, pointerEvents: "none" }} />}
                    <div className="jakarta" style={{ width: 30, height: 30, borderRadius: 8, flexShrink: 0, border: `1.5px solid ${sel ? optC : C.muted(isDark)}`, background: sel ? optC : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: sel ? "#fff" : C.muted(isDark), transition: "all .14s" }}>{["A", "B", "C", "D"][oi]}</div>
                    <span className="jakarta" style={{ fontSize: 14.5, color: C.primary(isDark), fontWeight: sel ? 600 : 400, lineHeight: 1.45 }}>{opt}</span>
                  </motion.div>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24, flexWrap: "wrap" }}>
              <button onClick={toggleMark} className="jakarta" style={{ padding: "9px 16px", borderRadius: 9, cursor: "pointer", background: marked.has(curQ) ? `${C.SAPPHIRE}14` : "transparent", border: `1.5px solid ${marked.has(curQ) ? `${C.SAPPHIRE}55` : cBdr}`, fontWeight: 700, fontSize: 12.5, color: marked.has(curQ) ? C.SAPPHIRE : C.secondary(isDark), transition: "all .14s" }}>{marked.has(curQ) ? "★ UNMARK" : "☆ MARK"}</button>
              <div style={{ flex: 1 }} />
              {curQ > 0 && <button onClick={() => setCurQ(c => c - 1)} className="jakarta" style={{ padding: "9px 20px", borderRadius: 9, cursor: "pointer", border: `1.5px solid ${cBdr}`, background: "transparent", fontWeight: 700, fontSize: 14, color: C.secondary(isDark) }}>← PREV</button>}
              {curQ < questions.length - 1 && <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }} onClick={() => setCurQ(c => c + 1)} className="jakarta" style={{ padding: "9px 22px", borderRadius: 9, cursor: "pointer", border: "none", background: "linear-gradient(135deg,#6C63FF,#0ABFBC)", fontWeight: 700, fontSize: 14, color: "#fff", boxShadow: "0 4px 18px rgba(108,99,255,.40)" }}>NEXT →</motion.button>}
            </div>
          </div>
        </div>
        {palette && (
          <div style={{ borderRadius: 14, background: cBg, border: `1px solid ${cBdr}`, backdropFilter: "blur(18px)", padding: 16, position: "sticky", top: 72, maxHeight: "calc(100vh - 100px)" }} className="scroll-y">
            <div className="jakarta" style={{ fontWeight: 700, fontSize: 11.5, letterSpacing: ".14em", textTransform: "uppercase", color: C.INDIGO, marginBottom: 12, paddingBottom: 10, borderBottom: `1px solid ${C.navBdr(isDark)}` }}>Question Palette</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 12 }}>
              {[{ c: C.CORAL, l: "Current" }, { c: C.EMERALD, l: "Answered" }, { c: C.INDIGO, l: "Marked" }, { c: isDark ? "rgba(255,255,255,.07)" : "rgba(20,30,80,.06)", l: "Not visited" }].map(({ c, l }) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 11.5, color: C.secondary(isDark) }}><div style={{ width: 10, height: 10, borderRadius: 3, background: c, flexShrink: 0 }} />{l}</div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 4 }}>
              {questions.map((_, qi) => {
                const s = getState(qi);
                return (<motion.button key={qi} whileHover={{ scale: 1.12 }} whileTap={{ scale: .9 }} onClick={() => setCurQ(qi)} className="mono" style={{ width: "100%", aspectRatio: "1", borderRadius: 7, border: "none", cursor: "pointer", fontSize: 9.5, fontWeight: 600, background: C.palBtn(isDark, s), color: C.palTxt(isDark, s), outline: qi === curQ ? `2px solid ${C.INDIGO}` : "none", outlineOffset: 1, transition: "outline .1s" }}>{qi + 1}</motion.button>);
              })}
            </div>
            <div style={{ marginTop: 14, padding: "12px 13px", borderRadius: 10, background: C.indigoDim(isDark), border: `1px solid ${C.indigoBdr(isDark)}` }}>
              {[{ label: "Answered", val: answered, col: C.EMERALD }, { label: "Marked", val: marked.size, col: C.SAPPHIRE }, { label: "Skipped", val: remaining, col: C.secondary(isDark) }].map(s => (
                <div key={s.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, fontWeight: 600, color: C.secondary(isDark) }}><span>{s.label}</span><span className="mono" style={{ color: s.col }}>{s.val}</span></div>
              ))}
            </div>
          </div>
        )}
      </div>
      <AnimatePresence>
        {confirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,.72)", backdropFilter: "blur(9px)", padding: 24 }}>
            <motion.div initial={{ scale: .86, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: .9, opacity: 0 }} transition={{ duration: .26, ease: [.22, 1, .36, 1] }} style={{ maxWidth: 460, width: "100%", borderRadius: 16, background: cBg, border: `1px solid ${C.indigoBdr(isDark)}`, overflow: "hidden", boxShadow: "0 28px 72px rgba(0,0,0,.75)" }}>
              <PrismBar />
              <div style={{ padding: "30px 34px" }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>⚠</div>
                <h3 className="jakarta" style={{ fontWeight: 800, fontSize: 22, color: C.primary(isDark), marginBottom: 10 }}>Confirm Submission</h3>
                <p className="jakarta" style={{ fontSize: 14, color: C.secondary(isDark), lineHeight: 1.7, marginBottom: 26 }}><strong style={{ color: C.EMERALD }}>{answered} answered</strong> · <strong style={{ color: C.CORAL }}>{remaining} unattempted</strong>. This action cannot be undone.</p>
                <div style={{ display: "flex", gap: 12 }}>
                  <button onClick={() => setConfirm(false)} className="jakarta" style={{ flex: 1, padding: "12px", borderRadius: 10, cursor: "pointer", border: `1.5px solid ${cBdr}`, background: "transparent", fontWeight: 700, fontSize: 14, color: C.secondary(isDark) }}>CANCEL</button>
                  <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: .97 }} onClick={() => { setConfirm(false); onSubmit(answers); }} className="jakarta" style={{ flex: 1, padding: "12px", borderRadius: 10, cursor: "pointer", border: "none", background: "linear-gradient(135deg,#FF6B6B,#6C63FF)", fontWeight: 700, fontSize: 14, color: "#fff", boxShadow: "0 6px 22px rgba(108,99,255,.45)" }}>SUBMIT TEST</motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ResultPage({ mt, answers, isDark, onRetake, onBack }) {
  const questions = mt.questions;
  const { correct, wrong, skipped, score } = calcScore(questions, answers);
  const total = questions.length, maxScore = total * 2.5;
  const pct = Math.max(0, Math.round((score / maxScore) * 100));
  const rank = score >= 240 ? "Distinction" : score >= 180 ? "First Class" : score >= 120 ? "Qualifying" : "Below Cutoff";
  const rankCol = score >= 240 ? C.TEAL : score >= 180 ? C.EMERALD : score >= 120 ? C.SAPPHIRE : C.CORAL;
  const topicMap = {};
  questions.forEach((q, i) => { const t = q.topic || "Others"; if (!topicMap[t]) topicMap[t] = { total: 0, correct: 0, wrong: 0 }; topicMap[t].total++; if (answers[i] === q.correct) topicMap[t].correct++; else if (answers[i] !== undefined) topicMap[t].wrong++; });
  const [review, setReview] = useState(false);
  const [revQ, setRevQ] = useState(0);
  const cBg = C.cardBg(isDark), cBdr = C.cardBdr(isDark);
  if (review) {
    const q = questions[revQ];
    const userAns = answers[revQ];
    const isOk = userAns === q?.correct;
    return (
      <div className="float-up" style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22, flexWrap: "wrap" }}>
          <button onClick={() => setReview(false)} className="jakarta" style={{ padding: "9px 18px", borderRadius: 9, border: `1px solid ${cBdr}`, background: cBg, backdropFilter: "blur(12px)", cursor: "pointer", fontWeight: 700, fontSize: 13, color: C.TEAL }}>← RESULT</button>
          <div style={{ display: "flex", gap: 7, marginLeft: "auto" }}>
            {revQ > 0 && <button onClick={() => setRevQ(r => r - 1)} className="jakarta" style={{ padding: "7px 14px", borderRadius: 8, border: `1px solid ${cBdr}`, background: "transparent", cursor: "pointer", fontWeight: 700, fontSize: 13, color: C.secondary(isDark) }}>← PREV</button>}
            {revQ < total - 1 && <button onClick={() => setRevQ(r => r + 1)} className="jakarta" style={{ padding: "7px 14px", borderRadius: 8, border: "none", background: "linear-gradient(135deg,#6C63FF,#0ABFBC)", cursor: "pointer", fontWeight: 700, fontSize: 13, color: "#fff" }}>NEXT →</button>}
          </div>
        </div>
        <div style={{ borderRadius: 14, background: cBg, border: `1px solid ${cBdr}`, backdropFilter: "blur(18px)", overflow: "hidden" }}>
          <div style={{ height: 3, background: `linear-gradient(90deg,${isOk ? C.EMERALD : userAns !== undefined ? C.CORAL : C.muted(isDark)},transparent)` }} />
          <div style={{ padding: "24px 30px" }}>
            <div className="jakarta" style={{ fontWeight: 700, fontSize: 14.5, color: C.primary(isDark), marginBottom: 20 }}>Q{revQ + 1}/{total}<span style={{ marginLeft: 12, fontSize: 12.5, color: C.secondary(isDark) }}>({q?.topic}{q?.year ? ` · ${q.year}` : ""})</span></div>
            <p className="serif" style={{ fontSize: 16.5, color: C.primary(isDark), lineHeight: 1.82, marginBottom: 24, whiteSpace: "pre-line" }}>{q?.q}</p>
            <div style={{ display: "grid", gap: 9 }}>
              {q?.options.map((opt, oi) => {
                const isC = oi === q.correct, isU = oi === userAns;
                let bg = "transparent", bdr = cBdr, col = C.primary(isDark);
                if (isC) { bg = `${C.EMERALD}14`; bdr = `${C.EMERALD}55`; col = C.EMERALD; }
                else if (isU && !isC) { bg = `${C.CORAL}14`; bdr = `${C.CORAL}44`; col = C.CORAL; }
                return (
                  <div key={oi} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 10, border: `1.5px solid ${bdr}`, background: bg }}>
                    <div className="jakarta" style={{ width: 28, height: 28, borderRadius: 7, flexShrink: 0, border: `1.5px solid ${bdr}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12.5, fontWeight: 700, color: col }}>{["A", "B", "C", "D"][oi]}{isC ? " ✓" : ""}{isU && !isC ? " ✗" : ""}</div>
                    <span className="jakarta" style={{ fontSize: 14, color: C.primary(isDark) }}>{opt}</span>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 16 }}>
              {userAns === undefined ? <Chip label="NOT ATTEMPTED" color={C.muted(isDark)} /> : isOk ? <Chip label="✓ CORRECT (+2.5)" color={C.EMERALD} /> : <Chip label="✗ INCORRECT (−0.833)" color={C.CORAL} />}
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="float-up" style={{ maxWidth: 900, margin: "0 auto" }}>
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
              <button onClick={onRetake} className="jakarta" style={{ padding: "10px 20px", borderRadius: 9, cursor: "pointer", border: `1.5px solid ${C.indigoBdr(isDark)}`, background: C.indigoDim(isDark), fontWeight: 700, fontSize: 13.5, color: C.INDIGO }}>RETAKE</button>
              <button onClick={onBack} className="jakarta" style={{ padding: "10px 20px", borderRadius: 9, cursor: "pointer", border: `1.5px solid ${cBdr}`, background: "transparent", fontWeight: 700, fontSize: 13.5, color: C.secondary(isDark) }}>← TESTS</button>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 12, marginBottom: 20 }}>
        {[{ label: "Correct", val: correct, color: C.EMERALD }, { label: "Wrong", val: wrong, color: C.CORAL }, { label: "Skipped", val: skipped, color: C.muted(isDark) }, { label: "Accuracy", val: `${correct + wrong ? Math.round(correct / (correct + wrong) * 100) : 0}%`, color: C.SAPPHIRE }, { label: "Attempted", val: `${correct + wrong}/${total}`, color: C.INDIGO }].map(s => <StatTile key={s.label} {...s} isDark={isDark} />)}
      </div>
      <div style={{ borderRadius: 14, background: cBg, border: `1px solid ${cBdr}`, backdropFilter: "blur(16px)", padding: "22px 26px", marginBottom: 20 }}>
        <SectionLabel text="Topic-wise Analysis" color={C.INDIGO} />
        {Object.entries(topicMap).map(([topic, data]) => {
          const tPct = data.total ? Math.round(data.correct / data.total * 100) : 0;
          const tc = tPct >= 70 ? C.EMERALD : tPct >= 40 ? C.AMBER : C.CORAL;
          const topC = TOPIC_HUE[topic] || C.INDIGO;
          return (
            <div key={topic} style={{ display: "grid", gridTemplateColumns: "170px 1fr 65px 48px", alignItems: "center", gap: 14, padding: "9px 0", borderBottom: `1px solid ${C.navBdr(isDark)}` }}>
              <div><div className="jakarta" style={{ fontSize: 13, color: C.primary(isDark), fontWeight: 500, marginBottom: 1 }}>{topic}</div><div className="mono" style={{ fontSize: 9.5, color: topC, letterSpacing: ".08em" }}>{data.correct}/{data.total}</div></div>
              <div style={{ height: 6, borderRadius: 3, overflow: "hidden", background: isDark ? "rgba(255,255,255,.07)" : "rgba(20,30,80,.06)" }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${tPct}%` }} transition={{ duration: .8, ease: [.22, 1, .36, 1] }} style={{ height: "100%", background: tc, borderRadius: 3 }} />
              </div>
              <div className="mono" style={{ fontSize: 11.5, color: C.secondary(isDark), textAlign: "right" }}>{data.correct}/{data.total}</div>
              <div className="jakarta" style={{ fontSize: 12.5, fontWeight: 700, color: tc, textAlign: "right" }}>{tPct}%</div>
            </div>
          );
        })}
      </div>
      <motion.button whileHover={{ scale: 1.012 }} whileTap={{ scale: .98 }} onClick={() => { setReview(true); setRevQ(0); }} className="jakarta" style={{ width: "100%", padding: "15px", borderRadius: 11, cursor: "pointer", border: `1.5px solid ${C.indigoBdr(isDark)}`, background: C.indigoDim(isDark), fontWeight: 700, fontSize: 16, letterSpacing: ".1em", textTransform: "uppercase", color: C.INDIGO }}>📋 &nbsp;REVIEW ALL ANSWERS</motion.button>
    </div>
  );
}

export default function NDAMathsMock() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => { const ob = new MutationObserver(() => setIsDark(document.documentElement.classList.contains("dark"))); ob.observe(document.documentElement, { attributeFilter: ["class"] }); return () => ob.disconnect(); }, []);
  const [attempted, setAttempted] = useState(() => { try { return JSON.parse(localStorage.getItem("nda-math-mocks") || "[]"); } catch { return []; } });
  const [phase, setPhase] = useState("list");
  const [activeId, setActiveId] = useState(null);
  const [lastAnswers, setLastAnswers] = useState({});
  const activeMock = activeId ? MOCK_TESTS.find(m => m.id === activeId) : null;

  // Navigate to a phase and push browser history so back gesture works
  const nav = (p, id) => {
    window.history.pushState({ ndaPhase: p, ndaId: id !== undefined ? id : activeId }, "");
    setPhase(p); if (id !== undefined) setActiveId(id); window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Listen for browser/device back gesture (popstate)
  useEffect(() => {
    window.history.replaceState({ ndaPhase: "list" }, "");
    const handlePopState = (e) => {
      if (e.state && e.state.ndaPhase !== undefined) {
        setPhase(e.state.ndaPhase);
        if (e.state.ndaId !== undefined) setActiveId(e.state.ndaId);
      } else {
        setPhase("list");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const submitExam = useCallback(answers => { setLastAnswers(answers); const n = [...new Set([...attempted, activeId])]; setAttempted(n); try { localStorage.setItem("nda-math-mocks", JSON.stringify(n)); } catch { } nav("result"); }, [activeId, attempted]);
  const Orbs = () => (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle,rgba(108,99,255,.08) 0%,transparent 70%)", top: -130, left: -130, filter: "blur(50px)" }} />
      <div style={{ position: "absolute", width: 460, height: 460, borderRadius: "50%", background: "radial-gradient(circle,rgba(10,191,188,.07) 0%,transparent 70%)", bottom: -100, right: -100, filter: "blur(50px)" }} />
      <div style={{ position: "absolute", width: 340, height: 340, borderRadius: "50%", background: "radial-gradient(circle,rgba(255,107,107,.05) 0%,transparent 70%)", top: "45%", right: "8%", filter: "blur(60px)" }} />
    </div>
  );
  return (
    <div className="def-bg" style={{ minHeight: "100vh", background: C.pageBg(isDark), color: C.primary(isDark), fontFamily: "'Plus Jakarta Sans',sans-serif", transition: "background .4s,color .3s", position: "relative" }}>
      <style>{CSS}</style>
      <Orbs />

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: `calc(var(--app-header-height, 64px) + 16px) 26px 80px`, position: "relative", zIndex: 1 }}>
        {phase === "list" && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26, flexWrap: "wrap", gap: 14 }}>
            <div>
              <h2 className="jakarta" style={{ fontWeight: 800, fontSize: "clamp(1.2rem,3vw,1.75rem)", color: C.primary(isDark), margin: 0 }}>Select a <span className="shimmer">Mathematics Mock Test</span></h2>
              <p className="jakarta" style={{ fontSize: 13.5, color: C.secondary(isDark), marginTop: 5 }}>20 full-length tests · NDA pattern · 120 questions · 150 minutes</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 18px", borderRadius: 10, background: `linear-gradient(90deg,${C.emeraldDim(isDark)},${C.tealDim(isDark)})`, border: `1px solid ${C.emeraldBdr(isDark)}` }}>
              <span style={{ fontSize: 16 }}>⭐</span>
              <span className="jakarta" style={{ fontWeight: 700, fontSize: 14.5, letterSpacing: ".05em", color: C.EMERALD }}>{attempted.length} / 20 Completed</span>
            </div>
          </div>
        )}
        <AnimatePresence mode="wait">
          {phase === "list" && (<motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }}><MockListPage isDark={isDark} onSelect={id => nav("intro", id)} attempted={attempted} /></motion.div>)}
          {phase === "intro" && activeMock && (<motion.div key="intro" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: .34, ease: [.22, 1, .36, 1] }}><IntroPage mt={activeMock} isDark={isDark} onStart={() => nav("exam")} onBack={() => window.history.back()} /></motion.div>)}
          {phase === "exam" && activeMock && (<motion.div key="exam" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .28 }}><ExamPage mt={activeMock} isDark={isDark} onSubmit={submitExam} /></motion.div>)}
          {phase === "result" && activeMock && (<motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .34, ease: [.22, 1, .36, 1] }}><ResultPage mt={activeMock} answers={lastAnswers} isDark={isDark} onRetake={() => nav("intro")} onBack={() => window.history.back()} /></motion.div>)}
        </AnimatePresence>
      </main>
    </div>
  );
}