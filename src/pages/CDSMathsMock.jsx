import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCheckCircle, FaClock,
  FaTrophy, FaRedo, FaHome, FaShieldAlt,
  FaStar, FaFlag, FaArrowRight
} from "react-icons/fa";

// ============================================================
// MOCK TEST DATA
// Added unique vibrant gradients for every single card
// ============================================================
const MOCK_TESTS = [
  {
    id: 1,
    title: "Mock Test 1",
    topic: "Mix Questions",
    gradient: "from-pink-500 via-rose-500 to-red-600",
    questions: [
      {
    id: 1,
    question: "A real number M is squared to give the value N. What is the minimum value of (M+N)?",
    options: ["-0.25", "-0.50", "0", "0.25"],
    answer: 0
  },
  {
    id: 2,
    question: "What is the sum of all 3-digit numbers that give a remainder of 5 when they are divided by 50?",
    options: ["9005", "9540", "9600", "9640"],
    answer: 1
  },
  {
    id: 3,
    question: "If the average of 64, 69, 72, 75, x lies between 62 and 76 (excluding 62 and 76), then what is the number of possible integer values of x ?",
    options: ["68", "69", "70", "71"],
    answer: 1
  },
  {
    id: 4,
    question: "Let x, y, z be variables such that (x+y+z)=k where k is a constant. If (x+z-y)×(x-z+y) is proportional to yz, then (y+z-x) is proportional to:",
    options: ["x", "y", "yz", "xz"],
    answer: 0
  },
  {
    id: 5,
    question: "Let p be the remainder when 7^84 is divided by 342 and q be the remainder when 7^84 is divided by 344. What is (p-q) equal to?",
    options: ["0", "1", "2", "6"],
    answer: 0
  },
  {
    id: 6,
    question: "N is the smallest 5-digit number which when divided by 2, 2^2, 2^3, 2^4, ..., 2^n leaves a remainder 1. What is the value of n?",
    options: ["12", "13", "14", "15"],
    answer: 2
  },
  {
    id: 7,
    question: "What is the minimum value of p for which 1/532900 + p^2/266450 + p^4/523900 is an integer?",
    options: ["729", "243", "27", "1"],
    answer: 0
  },
  {
    id: 8,
    question: "If a and β are the roots of the equation x + a + b = abx / (ab + ax + bx) then what is (aβ + a + β) equal to ?",
    options: ["ab+a+b", "ab-a-b", "a+b-ab", "-(ab+a+b)"],
    answer: 3
  },
  {
    id: 9,
    question: "Consider a 2-digit number N. Let P be the product of the digits of the number. If P is added to square of the digit in the tens place of N, we get 84. If P is added to the square of the digit in the unit place of N, we get 60. What is the value of P+N?",
    options: ["100", "110", "115", "120"],
    answer: 1
  },
  {
    id: 10,
    question: "A mixture of 100 L contains kerosene and turpentine oil in the ratio 3:2. What is the minimum quantity of kerosene in litres (whole number) that should be mixed in the mixture so that the resulting mixture has 20% of kerosene?",
    options: ["10 L", "20 L", "25 L", "Not possible"],
    answer: 3
  },
  {
    id: 11,
    question: "A lamp is kept on a vertical pole. The height of the top of the lamp above the ground is 5√3/2 m. The perpendicular distances of the bottom of the pole from two adjacent walls meeting perpendicularly are 0.7 m and 2.4 m. What is the distance of the top of the lamp from the corner point of the walls on the ground?",
    options: ["3 m", "5 m", "6 m", "7 m"],
    answer: 0
  },
  {
    id: 12,
    question: "C is the centre of a circle of radius 20 cm. AB is a chord of length 32 cm. E is a point on AB such that CE = 13 cm. What is AE × EB equal to ?",
    options: ["231 square cm", "256 square cm", "272 square cm", "297 square cm"],
    answer: 0
  },
  {
    id: 13,
    question: "The inside of a bowl is part of a sphere. When water is put into the bowl to a depth d, the water surface becomes a circle of radius 2d. What is the radius of the sphere?",
    options: ["2.5d", "2.75d", "3d", "3.25d"],
    answer: 0
  },
  {
    id: 14,
    question: "In a triangle ABC, AB = 2 cm, BC = 4 cm and AC = 3 cm. The bisector of angle A meets BC at D and the bisector of angle B meets AD at E. What is AE: ED equal to ?",
    options: ["5:4", "5:3", "4:3", "3:2"],
    answer: 0
  },
  {
    id: 15,
    question: "In a triangle ABC, the bisector of angle A cuts BC at D. If AB+AC = 10 cm and BD:DC = 3:1 then what is the length of AC?",
    options: ["2.5 cm", "6 cm", "7.5 cm", "8 cm"],
    answer: 0
  },
  {
    id: 16,
    question: "In a triangle ABC, AB+BC=7.1 cm, BC+CA=12.1 cm and CA+AB=7.2 cm. What is the area of the triangle?",
    options: ["3 square cm", "32 square cm", "33 square cm", "3.3 square cm"],
    answer: 3
  },
  {
    id: 17,
    question: "The adjacent sides of a parallelogram are 10 cm and 8 cm and the angle between them is 150°. What is the area of the parallelogram?",
    options: ["40√3 square cm", "40 square cm", "20√3 square cm", "20 square cm"],
    answer: 1
  },
  {
    id: 18,
    question: "The measure of an angle formed by the bisectors of the angles A and C of the triangle ABC is 130°. What is the measure of the angle B?",
    options: ["65°", "75°", "80°", "85°"],
    answer: 2
  },
  {
    id: 19,
    question: "What is log_10(2000) + log_10(400) + 4 log_10(25) + 5 log_10(20) equal to ?",
    options: ["10", "16", "18", "20"],
    answer: 2
  },
  {
    id: 20,
    question: "If log_10(100001 - 4^x) / (5 - x) = 1. then what is x equal to?",
    options: ["0", "1", "10", "100"],
    answer: 0
  },
  {
    id: 21,
    question: "If 2sin^4(α) + 2cos^4(α) - 1 = 0 where 0 ≤ α < π/2 then what is sin 2α + cos 2α equal to?",
    options: ["0", "1", "(√3+1)/2", "(√3-1)/2"],
    answer: 1
  },
  {
    id: 22,
    question: "Consider the following: I. 1-sin^6(α) = cos^2(α)(cos^4(α)-3cos^2(α)+3). II. cos^8(α)-sin^8(α) = 2sin^2(α)(1-cos^4(α)+sin^2(α)cos^2(α)). Which of the above is/are identities?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 23,
    question: "If p = 1/(cosec θ + cot θ) and q = cosec θ then what is p^2 - 2pq equal to ?",
    options: ["-1", "0", "1", "2"],
    answer: 0
  },
  {
    id: 24,
    question: "Consider the following statements: I. (cosec a - sec a) is always positive in the first quadrant. II. (tan a - cot a) is always negative in the first quadrant. Which of the statements given above is/are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 3
  },
  {
    id: 25,
    question: "A tower subtends an angle 60° at a point A on the same level as the foot of the tower. B is a point vertically above A and AB=h. The angle of depression of the foot of the tower, measured from B is 30°. What is the height of the tower?",
    options: ["2h", "2.5h", "3h", "3.5h"],
    answer: 2
  },
  {
    id: 26,
    question: "What is sin θ / (1 - cot θ) + cos θ / (1 - tan θ) (θ ≠ π/4) equal to?",
    options: ["sin θ + cos θ", "sin θ - cos θ", "cos θ - sin θ", "-(sin θ + cos θ)"],
    answer: 0
  },
  {
    id: 27,
    question: "The length of an arc of a circle of radius 4 cm is π cm. What is the magnitude of the angle subtended by the arc at the centre?",
    options: ["π", "π/2", "π/3", "π/4"],
    answer: 3
  },
  {
    id: 28,
    question: "If cot^2(θ) - 3√3 cot(θ) + 6 = 0, where π/6 ≤ θ < π/2 then what is a value of sin θ + cos 2θ?",
    options: ["0", "1", "√3", "1+√2"],
    answer: 1
  },
  {
    id: 29,
    question: "Which of the following equations is/are possible? I. sin^2(θ) = (x+y)^2 / 4xy where x, y are positive unequal real quantities. II. sin θ + cos θ = x + 1/x where x is a positive real quantity.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 3
  },
  {
    id: 30,
    question: "If m^2(sin θ - 1) + n^2(sin θ + 1) = 0, where 0 < θ < π/2, then what is (m^2+n^2)cos θ - (m^2-n^2)cot θ equal to ?",
    options: ["4mn", "2mn", "1", "0"],
    answer: 3
  },
  {
    id: 31,
    question: "If sin α + cos α = √2, where 0 < α < π/2 then what is sin^3(α) - cos^3(α) equal to ?",
    options: ["1", "1/2", "1/4", "0"],
    answer: 3
  },
  {
    id: 32,
    question: "What is (1 + cot α - cosec α)(1 + tan α + sec α) equal to ?",
    options: ["1/2", "1", "2", "4"],
    answer: 2
  },
  {
    id: 33,
    question: "If tan θ = (sin α - cos α) / (sin α + cos α) where θ and α are acute angles, then what is √2 sin θ equal to ?",
    options: ["sin α - cos α", "sin α + cos α", "cos α - sin α", "±(sin α - cos α)"],
    answer: 0
  },
  {
    id: 34,
    question: "For how many values of a does the expression (sin α + 2)(sin α + 4)(sin α - 2)(sin α - 4) become zero?",
    options: ["No value", "One", "Two", "Four"],
    answer: 0
  },
  {
    id: 35,
    question: "What is the value of x, where 0 ≤ x < 30°, satisfying tan 3x tan 6x = 1 ?",
    options: ["0°", "10°", "12°", "15°"],
    answer: 1
  },
  {
    id: 36,
    question: "What is (a-b)^2/((b-c)(c-a)) + (b-c)^2/((c-a)(a-b)) + (c-a)^2/((a-b)(b-c)) - 3 equal to, where a ≠ b ≠ c?",
    options: ["0", "3", "a+b+c", "3(a-b)(b-c)(c-a)"],
    answer: 0
  },
  {
    id: 37,
    question: "Given that (100×99×98×...×3×2×1)/100^n is an integer. What is the largest value of n for which this is true?",
    options: ["20", "21", "24", "None of the above"],
    answer: 3
  },
  {
    id: 38,
    question: "A man starting from a place P went x metre (x>120 m) East before turning South. He went 40 m straight before turning to West. He went 60 m to reach a place Q. From Q he went 200 m North and reached a place R. If PR=200 m, then what is x equal to ?",
    options: ["150 m", "180 m", "200 m", "240 m"],
    answer: 1
  },
  {
    id: 39,
    question: "If x^2+y^2+z^2=3, where x, y and z are integers, then how many values can (xy+yz+zx) have?",
    options: ["One", "Two", "Three", "Four"],
    answer: 1
  },
  {
    id: 40,
    question: "If x, y, z are real numbers such that x+y+z=10 and xy+yz+zx=18, then what is the value of x^3+y^3+z^3-3xyz?",
    options: ["400", "440", "460", "500"],
    answer: 2
  },
  {
    id: 41,
    question: "What is √(17 - 4√15) + √(8 - 2√15) equal to ?",
    options: ["√3", "2√3", "2(√5 - √3)", "2(√5 + √3)"],
    answer: 0
  },
  {
    id: 42,
    question: "What is the maximum value of the sum of the numbers 36, 33, 30, 27, 24, ... ?",
    options: ["240", "237", "234", "231"],
    answer: 2
  },
  {
    id: 43,
    question: "There are two natural numbers m and n (m>n). When m is divided by 12, it leaves a remainder 4. When n is divided by 12, it leaves a remainder 6. Which of the following statements is/are correct? I. The remainder when (m+n) is divided by 12 is 10. II. The remainder when (m-n) is divided by 12 is 10.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 44,
    question: "If (x+y):(y+z):(z+x) = 3:5:6 and x+y+z=14, then what is x^2+y^2+z^2 equal to?",
    options: ["81", "84", "87", "90"],
    answer: 1
  },
  {
    id: 45,
    question: "The ratio of sum of two numbers to their difference is 5: 1. What is the ratio of the sum of their squares to the difference of their squares?",
    options: ["13:5", "25:1", "9:4", "16:1"],
    answer: 0
  },
  {
    id: 46,
    question: "Travelling at 3/5th of his usual speed, a man is late by 20 minutes. What is the usual time if he travels with his usual speed?",
    options: ["25 minutes", "30 minutes", "32 minutes", "35 minutes"],
    answer: 1
  },
  {
    id: 47,
    question: "What is the remainder when 2^P - 1 is divided by p, where p>5 is a prime number?",
    options: ["0", "1", "2", "3"],
    answer: 1
  },
  {
    id: 48,
    question: "What is the number of factors of 24^3 - 16^3 - 8^3?",
    options: ["33", "30", "28", "24"],
    answer: 0
  },
  {
    id: 49,
    question: "What is the least number of complete years in which a sum of money put out at 20% compound interest (compounded annually) will be more than doubled?",
    options: ["2", "3", "4", "5"],
    answer: 2
  },
  {
    id: 50,
    question: "A train of certain length takes time t to pass completely through a station of length x. The same train with same speed takes time 2t to pass completely through another station of length y. What is the time taken by the train to pass completely through a station of length (x+y)?",
    options: ["(2yt+xt)/(y-x)", "(yt+xt)/(y-x)", "(3yt-xt)/(2y-x)", "(2yt-xt)/(y-x)"],
    answer: 3
  },
  {
    id: 51,
    question: "A frustum of a right cone has a top of diameter 2k, bottom of diameter 2.5k and height k. What is the whole surface area of the frustum ?",
    options: ["39πk²/8", "41πk²/8", "43πk²/8", "45πk²/8"],
    answer: 0
  },
  {
    id: 52,
    question: "What is the volume of the frustum?",
    options: ["61πk³/48", "59πk³/48", "57πk³/48", "53πk³/48"],
    answer: 0
  },
  {
    id: 53,
    question: "ABC is a triangle right-angled at B. The perimeter of the triangle is 24 cm and the difference between the sum of the perpendicular sides and the hypotenuse is 4 cm. What is the area of the triangle ABC?",
    options: ["18 square cm", "24 square cm", "36 square cm", "48 square cm"],
    answer: 1
  },
  {
    id: 54,
    question: "A circle is inscribed in the triangle (from the previous question). What is its radius?",
    options: ["1 cm", "1.5 cm", "2 cm", "2.5 cm"],
    answer: 2
  },
  {
    id: 55,
    question: "A circle M of radius 8 cm touches externally with another circle N of radius 16 cm. Let P, Q be the points where the common tangent touches the circles M and N respectively. What is the length of the common tangent PQ?",
    options: ["16 cm", "16√2 cm", "24 cm", "24√2 cm"],
    answer: 1
  },
  {
    id: 56,
    question: "If U, V are the centres of the circles M and N respectively, then what is the area of the quadrilateral formed by the points P, Q, V and U?",
    options: ["192√2 square cm", "192 square cm", "96√2 square cm", "96 square cm"],
    answer: 0
  },
  {
    id: 57,
    question: "The perimeter of a triangle ABC is 105 cm. The altitudes AD, BE and CF are in the ratio 3:5:6. What is AB: BC: CA equal to ?",
    options: ["10:6:5", "5:10:6", "6:5:3", "3:5:6"],
    answer: 1
  },
  {
    id: 58,
    question: "What is the approximate area of the triangle ABC from the previous question?",
    options: ["175 square cm", "190 square cm", "205 square cm", "285 square cm"],
    answer: 3
  },
  {
    id: 59,
    question: "A pot is made from a hollow sphere of inner radius 20 cm by cutting its upper portion horizontally. The height of the pot is 30 cm. What is the inner radius of the circular opening of the pot so formed?",
    options: ["10√2 cm", "15 cm", "10√3 cm", "12 cm"],
    answer: 2
  },
  {
    id: 60,
    question: "What is the angle made by the line joining the centre of the sphere and any point on the rim of the circular opening with a vertical line passing through the centre?",
    options: ["π/3", "π/4", "π/6", "π/12"],
    answer: 0
  },
  {
    id: 61,
    question: "A hall is of length l, breadth b and height h. The maximum distance between any two points (say P and Q) inside the hall is 14 m, whereas the maximum distance between two points (say P and R) on the floor is 6√5 m. What is h equal to ?",
    options: ["3.5 m", "4 m", "4.5 m", "5 m"],
    answer: 1
  },
  {
    id: 62,
    question: "If a is the angle between the line joining P and Q, and the line joining P and R, then what is cos a equal to?",
    options: ["2√5/7", "3√5/7", "1/3", "2/3"],
    answer: 1
  },
  {
    id: 63,
    question: "The sides of an open box are 0.5 cm thick and bottom is 1 cm thick. The internal length, breadth and depth are respectively 14 cm, 10 cm and 8 cm. It is completely filled with water. If the material weighs 2000 kg per cubic metre, then what is the weight of the material used in the construction of the box?",
    options: ["360 gm", "365 gm", "720 gm", "730 gm"],
    answer: 3
  },
  {
    id: 64,
    question: "If water weighs 1000 kg per cubic metre, then what is the weight of the box with water?",
    options: ["1.850 kg", "1.900 kg", "2.050 kg", "2.100 kg"],
    answer: 0
  },
  {
    id: 65,
    question: "ABC is a triangle right-angled at A. Further, AB=8 cm, BC=10 cm. D is the point on BC such that AD is perpendicular to BC. What is AD equal to ?",
    options: ["4.8 cm", "5.0 cm", "5.2 cm", "5.4 cm"],
    answer: 0
  },
  {
    id: 66,
    question: "What is ratio of area of triangle ADC to area of triangle ADB?",
    options: ["7:15", "9:16", "2:3", "3:4"],
    answer: 1
  },
  {
    id: 67,
    question: "The annual rainfall at a place is 40 cm. The weight of water is 1 metric tonne per cubic meter. What is the volume of rainfall in cubic meter per hectare?",
    options: ["40", "400", "4000", "40000"],
    answer: 2
  },
  {
    id: 68,
    question: "What is the weight of water (in metric tonnes) of annual rainfall falling there on a hectare of land?",
    options: ["40", "400", "4000", "40000"],
    answer: 2
  },
  {
    id: 69,
    question: "The angle at the vertex of a conical body is 120°. What is the ratio of the radius of the conical body to its slant height ?",
    options: ["1:2", "√3:1", "√3:2", "√2:1"],
    answer: 2
  },
  {
    id: 70,
    question: "If the sum of slant height, height and radius is (9+3√3) cm, then what is the volume of the cone?",
    options: ["27 cubic cm", "18√3π cubic cm", "24 cubic cm", "27√3π cubic cm"],
    answer: 0
  },
  {
    id: 71,
    question: "A person sells article X for 34,500 and makes a profit of 15%. He sells article Y at a loss of 10%. He neither loses nor gains on the whole because of these two transactions. What is the selling price of article Y?",
    options: ["₹40,000", "₹40,500", "₹41,000", "₹51,500"],
    answer: 1
  },
  {
    id: 72,
    question: "100 quintals is what percent of 10 metric tonnes?",
    options: ["1%", "10%", "100%", "1000%"],
    answer: 2
  },
  {
    id: 73,
    question: "A circle is inscribed in an equilateral triangle. The radius of the circle is 2 cm. What is the area of the triangle?",
    options: ["12√3 square cm", "12 square cm", "9√3 square cm", "9 square cm"],
    answer: 0
  },
  {
    id: 74,
    question: "The sides of a triangle are k, 1.5k and 2.25k. What is the sum of the squares of its medians?",
    options: ["359k²/64", "379k²/64", "389k²/64", "399k²/64"],
    answer: 3
  },
  {
    id: 75,
    question: "If 2s = a+b+c, then what is s(s-a)(s-b)(s-c)[1/(s-a) + 1/(s-b) + 1/(s-c) - 1/s] equal to ?",
    options: ["abc", "2abc", "4abc", "ab+bc+ca"],
    answer: 0
  },
  {
    id: 76,
    question: "How much will 10,000 amount to in one year's time at 4% rate of interest per annum if the interest is compounded once in every three months? (take approximate value)",
    options: ["₹10,406", "₹10,416", "₹10,426", "₹10,436"],
    answer: 0
  },
  {
    id: 77,
    question: "If p = 0.0999... (0.09 with bar on 9), then what is the value of 70p² + 43p - 5?",
    options: ["-1", "0", "1", "10"],
    answer: 1
  },
  {
    id: 78,
    question: "What is the remainder when 2^101 is divided by 101?",
    options: ["1", "2", "5", "7"],
    answer: 1
  },
  {
    id: 79,
    question: "If p (≠0) and q (≠0) are the roots of the equation x² + px + q = 0, then what is p² + q² equal to?",
    options: ["2", "3", "4", "5"],
    answer: 3
  },
  {
    id: 80,
    question: "The equations x² + px + q = 0 and x² + qx + p = 0 (p ≠ q) have a common root. What is the value of (p+q)?",
    options: ["-1", "0", "1", "2"],
    answer: 0
  },
  {
    id: 81,
    question: "If x²-5x+4 is a factor of x⁴-px²+q, then what are the values of p and q respectively?",
    options: ["17, 16", "16, 17", "15, 16", "16, 15"],
    answer: 0
  },
  {
    id: 82,
    question: "If two quadratic equations px²+px+4=0 and x²+qx+q=0 have a common root 2, then what is p+q equal to?",
    options: ["-3", "-2", "0", "3"],
    answer: 1
  },
  {
    id: 83,
    question: "What is the HCF of the polynomials x⁸+x⁴+1 and x⁴+x²+1?",
    options: ["1", "x⁴-x²+1", "x⁴+x²+1", "x⁴-x²-1"],
    answer: 2
  },
  {
    id: 84,
    question: "An arc AB of a circle subtends an angle x radian at the centre O. If the area of the sector AOB is equal to half of the square of length of arc AB, then what is x equal to ?",
    options: ["1/4", "1/2", "1", "2"],
    answer: 2
  },
  {
    id: 85,
    question: "Consider the following statements in respect of prime numbers p and q: I. Their LCM is always an odd number. II. Sum of their LCM and HCF is always an even number. Which of the statements given above is/are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 3
  },
  {
    id: 86,
    question: "The frequency distribution of 205 observations on X is given below: X=3(f), 5(f+2), 6(f-3), 7(f+6). What is the value of f?",
    options: ["50", "60", "70", "80"],
    answer: 0
  },
  {
    id: 87,
    question: "What is the median of the frequency distribution from the previous question?",
    options: ["3", "5", "6", "It cannot be determined from the given data"],
    answer: 2
  },
  {
    id: 88,
    question: "What is the mode of the frequency distribution?",
    options: ["5", "6", "7", "It cannot be determined from the given data"],
    answer: 2
  },
  {
    id: 89,
    question: "What is the most appropriate graphical representation of the given frequency distribution of X?",
    options: ["Bar diagram", "Histogram", "Frequency polygon", "Pie Chart"],
    answer: 0
  },
  {
    id: 90,
    question: "What is the mean of the frequency distribution?",
    options: ["3.29", "4.29", "5.29", "6.29"],
    answer: 2
  },
  {
    id: 91,
    question: "The frequency distribution of marks obtained by students in an English examination is given below: Below 40 (50), Below 50 (125), Below 60 (210), Below 70 (315), Below 80 (350). What is the number of students who scored between 60 and 70 marks?",
    options: ["105", "110", "205", "210"],
    answer: 0
  },
  {
    id: 92,
    question: "What is the number of students who scored more than 50 marks?",
    options: ["100", "125", "200", "225"],
    answer: 3
  },
  {
    id: 93,
    question: "Circulation figures (in thousands) of different newspapers (A, B, C, D, E) for five years are given. In which of the given years was the circulation of the newspaper D close to its average circulation over all the years?",
    options: ["2020 and 2021", "2022 and 2023", "2022 only", "2020 only"],
    answer: 0
  },
  {
    id: 94,
    question: "In which of the years from 2019 to 2022 was the circulation of the newspaper D close to the average circulation of all the newspapers in that year?",
    options: ["2019", "2020", "2021", "2022"],
    answer: 3
  },
  {
    id: 95,
    question: "How many cases are there in which average of the circulation for an individual newspaper was more than the average of the circulation of all the newspapers?",
    options: ["One", "Two", "Three", "Four"],
    answer: 1
  },
  {
    id: 96,
    question: "Study the Pie Charts (Houses and Population). On an average, how many persons live in every pucca house?",
    options: ["8", "8.54", "9.54", "7.54"],
    answer: 2
  },
  {
    id: 97,
    question: "If 5000 more Kutcha houses are built, then what will be approximate change in angle for Kutcha houses in Pie Chart-I?",
    options: ["11°", "13°", "15°", "23°"],
    answer: 1
  },
  {
    id: 98,
    question: "If 300 families from the 'Houseless' category shift into Kutcha houses, what will be the average number of families in every Kutcha house? (Based on the charts)",
    options: ["15", "13.9", "12.9", "10.5"],
    answer: 1
  },
  {
    id: 99,
    question: "Marks obtained by 60 students in a test (Max Marks-100) are given. What is the percentage (approximate) of students getting marks higher than or equal to 60 but less than 80?",
    options: ["25.0", "26.7", "28.3", "30.0"],
    answer: 1
  },
  {
    id: 100,
    question: "The arithmetic mean of 100 observations was 50. Later on, it was found that two observations were misread as 82 and 6 instead of 182 and 56. What is the value of the corrected mean?",
    options: ["50.1", "51.5", "52.3", "53.4"],
    answer: 1
  }
    ],
  },
  {
    id: 2,
    title: "Mock Test 2",
    topic: "Mix Questions",
    gradient: "from-blue-500 via-cyan-400 to-teal-400",
    questions: [
      {
    id: 1,
    question: "If x^2 - 20 = \\sqrt{20 + \\sqrt{20 + \\sqrt{20 + \\dots}}} infinite terms, then what is x equal to?",
    options: ["4", "5", "\\sqrt{5}", "2\\sqrt{5}"],
    answer: 1
  },
  {
    id: 2,
    question: "If (a+b)/(b+c) = (c+d)/(d+a) where a \\neq c, then which one of the following is correct?",
    options: ["a+b=c+d", "a+c=b+d", "a-b-c+d=0", "a+b+c+d=0"],
    answer: 3
  },
  {
    id: 3,
    question: "If (a^3+b^3) is proportional to (a^2-b^2), then (a^2-ab+b^2) is proportional to",
    options: ["(a-b)", "(a+b)", "(a+ab+b)", "(a^3-b^3)"],
    answer: 0
  },
  {
    id: 4,
    question: "If \\frac{\\sqrt{x+20}+\\sqrt{x-1}}{\\sqrt{x+20}-\\sqrt{x-1}} = \\frac{7}{3} then what is the value of \\sqrt{(x+20)(x-1)}?",
    options: ["8", "9", "10", "12"],
    answer: 2
  },
  {
    id: 5,
    question: "What is the HCF of (x^8-y^8) and (x^7-y^7+x^5y^2-x^2y^5)?",
    options: ["(x^2+y^2)", "(x^2-y^2)", "(x^3-y^3-x^2y+xy^2)", "(x^3-y^3+x^2y-xy^2)"],
    answer: 2
  },
  {
    id: 6,
    question: "If the sum of the squares of the roots of the equation x^2-14x+k=0 is 100, then what is the value of k?",
    options: ["42", "48", "52", "56"],
    answer: 1
  },
  {
    id: 7,
    question: "If (x+k) is the HCF of x^2+px+q and x^2+qx+p, where p \\neq q, then what is the value of k?",
    options: ["-1", "0", "1/2", "1"],
    answer: 0
  },
  {
    id: 8,
    question: "If three times the greater of two numbers is divided by the smaller number, the quotient will be 6 and the remainder will be 6. If five times the smaller number is divided by the greater number, the quotient will be 2 and the remainder will be 3. What is the difference between the numbers?",
    options: ["8", "9", "10", "12"],
    answer: 1
  },
  {
    id: 9,
    question: "Consider the following statements: 1. (ab+bc+ca) is a factor of a^2(b-c)^3+b^2(c-a)^3+c^2(a-b)^3. 2. (a+b+c) is a factor of a^2(b-c)^3+b^2(c-a)^3+c^2(a-b)^3. Which of the statements given above is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 10,
    question: "What is \\frac{1}{x(x-y)(x-z)} + \\frac{1}{y(y-z)(y-x)} + \\frac{1}{z(z-x)(z-y)} equal to?",
    options: ["0", "1", "\\frac{1}{xyz}", "-\\frac{1}{xyz}"],
    answer: 2
  },
  {
    id: 11,
    question: "Consider the following statements: 1. x^4(y-z)+y^4(z-x)+z^4(x-y) is positive if x>y>z. 2. x^4(y-z)+y^4(z-x)+z^4(x-y) is negative if x<y<z. Which of the above statements is/are correct?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 12,
    question: "What is \\frac{x^6-24x^4+144x^2}{(x^2+4\\sqrt{3}x+12)(x-2\\sqrt{3})^2} equal to?",
    options: ["x^2", "x^2-2", "x^2+2\\sqrt{3}", "x^2-2\\sqrt{3}"],
    answer: 0
  },
  {
    id: 13,
    question: "X and Y can do a piece of work in 45 days and 40 days respectively. They begin to work together, but X leaves after n days and then Y completes the remaining work in 23 days. What is n equal to?",
    options: ["8", "9", "10", "12"],
    answer: 1
  },
  {
    id: 14,
    question: "480 persons working 10 hours per day complete one-fourth of a work in 10 days. How many additional persons are to be employed in order to complete the remaining work in 20 days, working 8 hours per day?",
    options: ["400", "420", "480", "500"],
    answer: 1
  },
  {
    id: 15,
    question: "12 women and 16 men can do a piece of work in 5 days. 13 women and 24 men can do it in 4 days. How long will 25 women and 50 men take to do it?",
    options: ["1 day", "2 days", "3 days", "4 days"],
    answer: 1
  },
  {
    id: 16,
    question: "There are two stations X and Y, 1320 km apart. A train starts from station X at 6 a.m. and moves at an average speed of 60 km/hr. At 2 p.m. another train starts from Y towards X and moves at an average speed of 80 km/hr. When do they meet?",
    options: ["6 p.m.", "7 p.m.", "8 p.m.", "9 p.m."],
    answer: 2
  },
  {
    id: 17,
    question: "Two glasses of equal volume are filled with a mixture of alcohol and water in the ratio 3:2 and 4:1, respectively. These glasses are emptied into a third glass. What is the ratio of alcohol and water in the third glass?",
    options: ["5:4", "7:2", "7:3", "7:4"],
    answer: 2
  },
  {
    id: 18,
    question: "If x is the HCF and y is the LCM of 3/5, 6/25, 9/20, 27/50, then which one of the following is correct?",
    options: ["y=90x", "y=180x", "y=270x", "y=360x"],
    answer: 3
  },
  {
    id: 19,
    question: "There are two natural numbers x and y, where x>y. When x is divided by 6, it leaves the remainder 2 and; when y is divided by 6, it leaves the remainder 3. What is the remainder when (x-y) is divided by 6?",
    options: ["1", "3", "5", "Remainder cannot be determined"],
    answer: 2
  },
  {
    id: 20,
    question: "The value of a 2-digit number is 5 times the sum of the digits. What is the product of the digits?",
    options: ["15", "18", "20", "27"],
    answer: 2
  },
  {
    id: 21,
    question: "Consider the number N = 12^6 \\times 3^8 \\times 5^3. Which of the following statements is/are correct? 1. The number of odd factors of N is 60. 2. The number of even factors of N is 720.",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 22,
    question: "If \\frac{\\log_{10} a}{b-c} = \\frac{\\log_{10} b}{c-a} = \\frac{\\log_{10} c}{a-b}, (a \\neq b \\neq c), then what is the value of abc?",
    options: ["-1", "0", "1", "3"],
    answer: 2
  },
  {
    id: 23,
    question: "What is the angle between the hour hand and the minute hand of a clock when the clock shows 4 hours 40 minutes?",
    options: ["80°", "100°", "120°", "220°"],
    answer: 1
  },
  {
    id: 24,
    question: "If \\log_{10}[995 + \\sqrt{x^2-12x+60}] = 3, then what is the sum of the roots of the equation?",
    options: ["12", "11", "10", "9"],
    answer: 0
  },
  {
    id: 25,
    question: "How many of the following values of x would satisfy the equation qx^2-2px+q=0? 1. \\frac{\\sqrt{p+q}+\\sqrt{p-q}}{\\sqrt{p+q}-\\sqrt{p-q}} 2. \\frac{p+\\sqrt{p^2-q^2}}{q} 3. \\frac{\\sqrt{p+q}}{\\sqrt{p-q}} (where p>q)",
    options: ["Only one value", "Only two values", "All three values", "None"],
    answer: 1
  },
  {
    id: 26,
    question: "Let p(x)=x^4+x^2+1 and q(x)=x^4-2x^3+3x^2-2x+1. If GCD of p(x) and q(x) is x^2-x+1, then what is their LCM?",
    options: ["(x^2+x+1)(x^2-x+1)^2", "(x^4+x^2+1)^2(x^2-x+1)", "(x^4+x^2+1)(x^2+x+1)^2", "(x^4+x^2+1)(x^2-x+1)^2"],
    answer: 0
  },
  {
    id: 27,
    question: "Consider the question and two statements given below: A 2-digit number is added to the number formed by reversing the digits of the 2-digit number. Question: What is the 2-digit number? Statement-1: The sum is divisible by 9. Statement-2: The sum is divisible by 2. Which one of the following is correct?",
    options: ["Statement-1 alone is sufficient", "Statement-2 alone is sufficient", "Both Statement-1 and Statement-2 are sufficient", "Both Statement-1 and Statement-2 are not sufficient"],
    answer: 2
  },
  {
    id: 28,
    question: "Consider the question and two statements given below: LCM of two numbers x and y is 481 where x>y. Question: What is the value of (3x-2y)? Statement-1: y>1. Statement-2: HCF of x and y is 1. Which one of the following is correct?",
    options: ["Statement-1 alone is sufficient", "Statement-2 alone is sufficient", "Both Statement-1 and Statement-2 are sufficient", "Both Statement-1 and Statement-2 are not sufficient"],
    answer: 0
  },
  {
    id: 29,
    question: "Consider the question and two statements given below: Question: Is (x^n+y^n) divisible by (x+y)? Statement-1: n is a natural number. Statement-2: n is an even natural number. Which one of the following is correct?",
    options: ["Statement-1 alone is sufficient", "Statement-2 alone is sufficient", "Both Statement-1 and Statement-2 are sufficient", "Both Statement-1 and Statement-2 are not sufficient"],
    answer: 1
  },
  {
    id: 30,
    question: "Let x and y be two real numbers. Question: Is xy>0 ? Statement-1: x^8 y^9 < 0. Statement-2: x^9 y^{10} < 0. Which one of the following is correct?",
    options: ["Statement-1 alone is sufficient", "Statement-2 alone is sufficient", "Both Statement-1 and Statement-2 are sufficient", "Both Statement-1 and Statement-2 are not sufficient"],
    answer: 2
  },
  {
    id: 31,
    question: "If a=3b, 4b=5c, 6c=7d, then what is (d+a)/(d-a) equal to?",
    options: ["27/43", "43/27", "-27/43", "-43/27"],
    answer: 3
  },
  {
    id: 32,
    question: "What are the values of k for which the polynomial (k-3)x^2-kx-1 has no real linear factors?",
    options: ["k < -6", "-6 < k < 2", "2 < k < 6", "k > 6"],
    answer: 1
  },
  {
    id: 33,
    question: "If bc+cd=2bd and a+c=2b, then which one of the following is correct?",
    options: ["ab-cd=0", "ac-bd=0", "ad-bc=0", "ad+bc=0"],
    answer: 2
  },
  {
    id: 34,
    question: "In a flight of 2800 km, an aircraft was slowed down due to bad weather. Its average speed for the trip was reduced by 100 km/hr and time of flight increased by 30 minutes. What was the original average speed of the aircraft?",
    options: ["700 km/hr", "750 km/hr", "800 km/hr", "900 km/hr"],
    answer: 2
  },
  {
    id: 35,
    question: "If x=b+c, y=c+a, z=a+b, then what is (x+y+z)^3-24xyz equal to?",
    options: ["a^3+b^3+c^3", "2(a^3+b^3+c^3)", "8(a^3+b^3+c^3)", "None of the above"],
    answer: 2
  },
  {
    id: 36,
    question: "A person X starts from a place A and another person Y starts simultaneously from another place B which is d km away from A. They walk in the same direction. X walks at an average speed of u km/hr and Y walks at an average speed of v km/hr. How far will X have walked before he overtakes Y?",
    options: ["ud/(u-v)", "vd/(u-v)", "(ud-vd)/(u-v)", "(ud+vd)/(u+v)"],
    answer: 0
  },
  {
    id: 37,
    question: "If p is the difference between a number and its reciprocal and q is the difference between the square of the same number and the square of its reciprocal, then what is p^4+4p^2 equal to?",
    options: ["4q", "8q", "4q^2", "q^2"],
    answer: 3
  },
  {
    id: 38,
    question: "If x=2+2^{1/2}, then what is the value of x^4+16x^{-4}?",
    options: ["152", "144", "136", "132"],
    answer: 2
  },
  {
    id: 39,
    question: "X takes 3 hours longer than Y to walk 30 km. If X doubles his speed, he takes 2 hours less than Y. What is the speed of Y?",
    options: ["3 km/hr", "4 km/hr", "4 2/7 km/hr", "4 3/7 km/hr"],
    answer: 2
  },
  {
    id: 40,
    question: "If C is the compound interest on ₹10,000 for one year at 4% per annum when compounded quarterly, then which one of the following is correct?",
    options: ["C < 100", "100 < C < 200", "200 < C < 400", "C > 400"],
    answer: 3
  },
  {
    id: 41,
    question: "Consider the equation 6x^2-25x+6/x^2+25/x+12=0. What is one of the possible values of x - 1/x?",
    options: ["1/2", "3/2", "2", "5/2"],
    answer: 1
  },
  {
    id: 42,
    question: "Consider the equation 6x^2-25x+6/x^2+25/x+12=0. What is one of the possible values of x^2 + 1/x^2?",
    options: ["6", "62/9", "8", "82/9"],
    answer: 3
  },
  {
    id: 43,
    question: "A triangle ABC with sides AB=15 cm, BC=9 cm, CA=12 cm is inscribed in a circle. What is cos^2 A + cos^2 B + cos^2 C equal to?",
    options: ["3/4", "1", "5/4", "2"],
    answer: 1
  },
  {
    id: 44,
    question: "A triangle ABC with sides AB=15 cm, BC=9 cm, CA=12 cm is inscribed in a circle. What is sin^2 A + sin^2 B + sin^2 C equal to?",
    options: ["2", "5/4", "1", "3/4"],
    answer: 0
  },
  {
    id: 45,
    question: "A triangle ABC with sides AB=15 cm, BC=9 cm, CA=12 cm is inscribed in a circle. What is the radius of the circle?",
    options: ["4.5 cm", "6 cm", "7.5 cm", "15 cm"],
    answer: 2
  },
  {
    id: 46,
    question: "The angle of elevation of a cloud at C from a point (P), H metres above the surface of a lake is 30°. The height of the cloud from the surface of the lake is 2H metres. Let \\theta be the angle of depression of the reflection of the cloud in the lake from the point P. What is the value of \\theta?",
    options: ["30°", "45°", "60°", "Cannot be determined due to insufficient data"],
    answer: 2
  },
  {
    id: 47,
    question: "From the previous question data, what is PC equal to?",
    options: ["H metres", "\\sqrt{2}H metres", "\\sqrt{3}H metres", "2H metres"],
    answer: 3
  },
  {
    id: 48,
    question: "A frequency distribution table is given. X: 0, 1, 2, 3, 4, 5. f: 46, p, q, 25, 10, 5. Total frequency is 200 and mean of the distribution is 1.46. What is the value of p?",
    options: ["70", "72", "76", "78"],
    answer: 2
  },
  {
    id: 49,
    question: "From the previous question data, what is the value of q?",
    options: ["32", "34", "36", "38"],
    answer: 3
  },
  {
    id: 50,
    question: "From the previous question data, what is the median of the distribution?",
    options: ["1", "2", "3", "4"],
    answer: 0
  },
  {
    id: 51,
    question: "If \\tan \\theta = \\frac{\\sqrt{q^2-p^2}}{p}; 0 < \\theta < 90°, then what is \\sec \\theta + \\cos \\theta + 2 equal to?",
    options: ["(p^2+q^2)/pq", "(p+q)^2/pq", "(p+q)^2/2pq", "(p-q)^2/pq"],
    answer: 1
  },
  {
    id: 52,
    question: "If 11 \\sin \\theta + 60 \\cos \\theta = 61; 0 < \\theta < 90°, then what is the value of \\sqrt{660(\\tan \\theta + \\cot \\theta)}?",
    options: ["61", "61\\sqrt{2}", "122", "122\\sqrt{2}"],
    answer: 0
  },
  {
    id: 53,
    question: "What is the diameter of a circle inscribed in a regular polygon of 15 sides with side length unity?",
    options: ["0.5 \\cot 12°", "\\cot 12°", "0.5 \\tan 12°", "\\tan 12°"],
    answer: 1
  },
  {
    id: 54,
    question: "If x = \\frac{1+\\sin \\theta}{\\cos \\theta}, then what is \\frac{\\tan \\theta + \\sec \\theta - 1}{\\tan \\theta - \\sec \\theta + 1} equal to?",
    options: ["-x", "x", "2x", "x/2"],
    answer: 1
  },
  {
    id: 55,
    question: "Consider the following: 1. \\frac{\\tan \\theta + \\sin \\theta}{\\tan \\theta - \\sin \\theta} = \\frac{\\sec \\theta + 1}{\\sec \\theta - 1}. 2. \\frac{\\cos^2 \\theta - \\sin^2 \\theta}{\\cos^2 \\theta + \\sin^2 \\theta} = \\frac{2 \\tan \\theta}{\\tan^2 \\theta + 1}. Which of the above is/are identities?",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 56,
    question: "If \\frac{\\sin \\theta + \\cos \\theta}{\\sin \\theta - \\cos \\theta} = 5, then what is the value of \\frac{2 \\sin \\theta + 3 \\cos \\theta}{3 \\sin \\theta - 2 \\cos \\theta}?",
    options: ["8/5", "2", "12/5", "3"],
    answer: 1
  },
  {
    id: 57,
    question: "If \\frac{1}{\\csc \\theta - \\cot \\theta} - \\frac{1}{\\sin \\theta} = x, then what is \\frac{1}{\\csc \\theta + \\cot \\theta} - \\frac{1}{\\sin \\theta} equal to?",
    options: ["-x", "x", "1/x", "-1/x"],
    answer: 0
  },
  {
    id: 58,
    question: "What is 2 \\sin^6 \\theta + 2 \\cos^6 \\theta - 3 \\sin^4 \\theta - 3 \\cos^4 \\theta equal to?",
    options: ["-1", "0", "1", "2"],
    answer: 0
  },
  {
    id: 59,
    question: "What is the minimum value of 3600 \\sec^2 \\theta + 121 \\csc^2 \\theta, where 0 < \\theta < 90°?",
    options: ["1320", "2401", "3721", "5041"],
    answer: 3
  },
  {
    id: 60,
    question: "What is \\sqrt{ \\left(\\frac{1+\\sin \\theta}{\\cos \\theta}\\right)^2 + \\left(\\frac{\\cos \\theta}{1+\\sin \\theta}\\right)^2 - 2 } equal to?",
    options: ["\\tan \\theta", "\\cot \\theta", "2 \\tan \\theta", "2 \\cot \\theta"],
    answer: 2
  },
  {
    id: 61,
    question: "If x is the harmonic mean between y and z, then which one of the following is correct?",
    options: ["xy+xz-yz=0", "xy+xz-2yz=0", "xy+xz+yz=0", "xy+xz-4yz=0"],
    answer: 1
  },
  {
    id: 62,
    question: "What is the median of all possible factors of 120?",
    options: ["10", "11", "12", "13.5"],
    answer: 1
  },
  {
    id: 63,
    question: "The sum of deviations of a set of n values measured from 50 is -10 and the sum of deviations of the values measured from 46 is 70. What is the mean of the values?",
    options: ["48.5", "49.0", "49.5", "50.0"],
    answer: 2
  },
  {
    id: 64,
    question: "Consider the table of 4 schools. School I: 60 students, avg 60. School II: 50 students, avg 80. School III: 50 students, avg 40. School IV: x students, avg 50. If the average marks of all four schools are 58, how many students appeared from School-IV?",
    options: ["38", "40", "42", "44"],
    answer: 1
  },
  {
    id: 65,
    question: "The data of different natural numbers 4, 7, 10, 14, 2x+3, 2x+5, 22, 23, 30, 50 are in ascending order. How many possible values are there for the median of the data for various values of x?",
    options: ["Only one value", "Only two values", "Only three values", "Five values"],
    answer: 3
  },
  {
    id: 66,
    question: "If M is the mean of the first 100 even natural numbers, then what is the mean of the first 100 odd natural numbers?",
    options: ["M-1", "M", "M+1", "M+2"],
    answer: 0
  },
  {
    id: 67,
    question: "Mean marks of 50 students were found to be 78.4. But later it was detected that 95 was misread as 59 and 25 was misread as 52. What is the difference between correct mean and incorrect mean?",
    options: ["0.04", "0.08", "0.12", "0.18"],
    answer: 3
  },
  {
    id: 68,
    question: "In a triangle ABC, \\angle A = 2\\theta, \\angle B = \\angle C = 4\\theta and \\theta satisfies 4\\sin^2\\theta + 2\\sin\\theta - 1 = 0. What is the ratio of BC to AB?",
    options: ["\\sqrt{5}-1", "(\\sqrt{5}-1)/2", "(\\sqrt{5}-1)/4", "2(\\sqrt{5}-1)"],
    answer: 1
  },
  {
    id: 69,
    question: "A circle is inscribed in a triangle ABC. It touches the sides BC, CA, AB at D, E, F respectively. What is \\angle EDF equal to?",
    options: ["90°-A", "90°-(B+C)/2", "90°-2A", "90°-(A/2)"],
    answer: 3
  },
  {
    id: 70,
    question: "The length of a room is 21/16 times its breadth and breadth is 4/3 times its height. If H is the height of the room and L is the longest rod that can be placed in the room, then which one of the following is correct?",
    options: ["12L=29H", "9L=25H", "7L=23H", "5L=13H"],
    answer: 0
  },
  {
    id: 71,
    question: "A conical vessel of radius 12 cm and height 16 cm is filled with water. A sphere is lowered into water and its size is such that it touches the sides of the vessel and it is just immersed. What is the radius of the sphere?",
    options: ["5 cm", "6 cm", "6.5 cm", "7 cm"],
    answer: 1
  },
  {
    id: 72,
    question: "From the previous question, how much water will remain in the vessel after the overflow?",
    options: ["288 \\pi mL", "360 \\pi mL", "480 \\pi mL", "500 \\pi mL"],
    answer: 2
  },
  {
    id: 73,
    question: "From the previous question, what is the ratio of lateral surface area of the vessel to the surface area of the sphere?",
    options: ["4/3", "3/2", "5/3", "2"],
    answer: 2
  },
  {
    id: 74,
    question: "A chord of length l of a circle makes an angle 90° at the centre of the circle. What is the area of the minor segment?",
    options: ["\\frac{l^2}{2}(\\pi - \\frac{1}{2})", "\\frac{l^2}{4}(\\pi - \\frac{1}{2})", "\\frac{l^2}{4}(\\frac{\\pi}{2} - 1)", "\\frac{l^2}{2}(\\frac{\\pi}{2} - \\frac{1}{2})"],
    answer: 2
  },
  {
    id: 75,
    question: "From the previous question, what is the area of the major segment?",
    options: ["\\frac{l^2}{4}(\\frac{3\\pi}{2} + 1)", "\\frac{l^2}{4}(\\frac{3\\pi}{2} - 1)", "\\frac{l^2}{2}(\\frac{3\\pi}{2} + 1)", "\\frac{l^2}{2}(\\frac{3\\pi}{2} - 1)"],
    answer: 0
  },
  {
    id: 76,
    question: "Triangle ABC is right-angled at A and AD is perpendicular to BC. If BD = 7.5 cm and DC = 10 cm, then what is AD equal to?",
    options: ["5 cm", "5\\sqrt{2} cm", "5\\sqrt{3} cm", "10 cm"],
    answer: 2
  },
  {
    id: 77,
    question: "The perpendicular AD on the base BC of a triangle ABC intersects BC at D so that DB = 3 CD. Which one of the following is correct?",
    options: ["2(AB+AC)(AB-AC)=BC^2", "3(AB+AC)(AB-AC)=2BC^2", "4(AB+AC)(AB-AC)=3BC^2", "5(AB+AC)(AB-AC)=4BC^2"],
    answer: 0
  },
  {
    id: 78,
    question: "Triangle ABC is right-angled at C and AC = \\sqrt{3} BC. What is \\angle ABC equal to?",
    options: ["30°", "45°", "60°", "75°"],
    answer: 2
  },
  {
    id: 79,
    question: "In a triangle ABC, \\angle A = 60°. What is AB^2 + AC^2 - BC^2 equal to?",
    options: ["AB.AC", "AB.BC", "AC.BC", "2 AB.AC"],
    answer: 0
  },
  {
    id: 80,
    question: "The diameter of a sphere made of copper is 3 cm. The sphere is melted and recast into a wire. If the length of the wire is half metre, then what is the diameter of the wire?",
    options: ["0.3 cm", "0.45 cm", "0.6 cm", "0.75 cm"],
    answer: 2
  },
  {
    id: 81,
    question: "The height of a cone is 30 cm. A small cone is cut off at the top by a plane parallel to its base. If its volume is 1/27 of the volume of the given cone, then what is the height of the frustum of the cone?",
    options: ["10 cm", "12 cm", "18 cm", "20 cm"],
    answer: 3
  },
  {
    id: 82,
    question: "A rectangular metal sheet is of length 24 cm and breadth 18 cm. From each of its corners a square of side x cm is cut off and an open box is made of the remaining sheet. If the volume of the box is 640 cubic cm, then what is the value of x?",
    options: ["2", "3", "4", "6"],
    answer: 2
  },
  {
    id: 83,
    question: "Let x, y, z be the length, breadth, height of a cuboid. If its volume is 400 cubic cm and total surface area is 340 square cm, then what is x^{-1}+y^{-1}+z^{-1} equal to?",
    options: ["17/20", "17/40", "7/10", "9/10"],
    answer: 1
  },
  {
    id: 84,
    question: "Two parallel sides of a trapezium are 29 cm and 21 cm. Non-parallel sides are equal and each is of length 8.5 cm. What is the area of the trapezium?",
    options: ["187.5 square cm", "227.5 square cm", "375 square cm", "455 square cm"],
    answer: 0
  },
  {
    id: 85,
    question: "A square copper plate of side 16 cm weighs 128 gm. A circular disc of diameter 14 cm is cut off from the plate. What is the weight of the remaining part? (Take \\pi = 22/7)",
    options: ["48 gm", "49 gm", "50 gm", "51 gm"],
    answer: 3
  },
  {
    id: 86,
    question: "The area of a rhombus is 96 square cm and one of its diagonals is of length 12 cm. What is the perimeter of the rhombus?",
    options: ["36 cm", "40 cm", "44 cm", "48 cm"],
    answer: 1
  },
  {
    id: 87,
    question: "A right-angled triangle ABC is inscribed in a circle of radius 10 cm. The altitude drawn to the hypotenuse AC is of length 8 cm. If AB=x cm and BC=y cm, then what is the value of xy?",
    options: ["60", "80", "120", "160"],
    answer: 3
  },
  {
    id: 88,
    question: "Two circles touch externally. The sum of their areas is 89\\pi square cm and the distance between their centres is 13 cm. What is the difference in their radii?",
    options: ["2 cm", "2.5 cm", "3 cm", "3.5 cm"],
    answer: 2
  },
  {
    id: 89,
    question: "A square and a rectangle have same perimeter. They differ in areas by 1 square cm. The length of the rectangle exceeds its breadth by",
    options: ["1 cm", "2 cm", "3 cm", "4 cm"],
    answer: 1
  },
  {
    id: 90,
    question: "Two rectangles are of same area equal to 480 square cm. They differ in lengths by 6 cm and breadths by 4 cm. What is the difference in their perimeters?",
    options: ["2 cm", "4 cm", "6 cm", "10 cm"],
    answer: 1
  },
  {
    id: 91,
    question: "A closed box is built of wood of uniform thickness. Its external dimensions are 12 cm, 10 cm and 8 cm. If the inner surface area is 376 square cm, then what is the thickness of the wood?",
    options: ["0.5 cm", "1 cm", "1.5 cm", "2 cm"],
    answer: 1
  },
  {
    id: 92,
    question: "X, Y and Z are three equilateral triangles. The sum of the areas of X and Y is equal to the area of Z. If the side lengths of X and Y are 6 cm and 8 cm respectively, then what is the side length of Z?",
    options: ["9 cm", "9.5 cm", "10 cm", "10.5 cm"],
    answer: 2
  },
  {
    id: 93,
    question: "What is the time taken by a person to cover one round of a circular park of diameter 210 m if he walks at a speed of 6 km/hr? (Take \\pi = 22/7)",
    options: ["6.6 minutes", "5.5 minutes", "4.4 minutes", "3.3 minutes"],
    answer: 0
  },
  {
    id: 94,
    question: "In an equilateral triangle of side 2\\sqrt{3} cm, a circle is inscribed touching the sides. What is the area of the remaining portion of the triangle?",
    options: ["(2\\sqrt{3}-\\pi) sq cm", "(3\\sqrt{3}-\\pi) sq cm", "(4\\sqrt{3}-2\\pi) sq cm", "(4\\sqrt{3}-\\pi) sq cm"],
    answer: 1
  },
  {
    id: 95,
    question: "A triangle has side lengths x cm, x+13 cm and x+26 cm. If its area is 126 square cm, then what is the value of x?",
    options: ["18", "17", "16", "15"],
    answer: 3
  },
  {
    id: 96,
    question: "ABCD is a parallelogram. A circle through A, B and C intersects CD (produced) at E. Which of the following is/are correct? 1. AE=AD 2. CD=DE",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 97,
    question: "Consider the following statements: 1. In an equilateral triangle, the centroid and centre of circumcircle coincide. 2. Angle bisectors of a cyclic quadrilateral form another cyclic quadrilateral. 3. Every cyclic parallelogram is a rectangle. Which of the statements given above are correct?",
    options: ["Only 1 and 2", "Only 2 and 3", "Only 1 and 3", "1, 2 and 3"],
    answer: 3
  },
  {
    id: 98,
    question: "ABCD is a trapezium in which AB is parallel to DC. The vertices A, B, C and D pass through a circle. Which of the following are correct? 1. AD=BC 2. \\angle A + \\angle C = 180° 3. \\angle A + \\angle D = 180°",
    options: ["Only 1 and 2", "Only 2 and 3", "Only 1 and 3", "1, 2 and 3"],
    answer: 3
  },
  {
    id: 99,
    question: "ABCD is a cyclic quadrilateral. AB and DC when produced, meet in E. Which of the following statements is/are correct? 1. \\Delta EBC is similar to \\Delta EAD. 2. \\angle CBE + \\angle DAE = 180°.",
    options: ["Only 1", "Only 2", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 100,
    question: "In a triangle ABC, DE is a line segment which intersects AB at D and AC at E such that DE is parallel to BC. The line segment divides the triangle in two parts of equal area. What is BD/AB equal to?",
    options: ["(\\sqrt{2}-1)/2", "(\\sqrt{2}-1)/\\sqrt{2}", "(\\sqrt{3}-1)/\\sqrt{3}", "\\sqrt{2}"],
    answer: 1
  }
    ],
  },
  {
    id: 3,
    title: "Mock Test 3",
    topic: "Mix Questions",
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    questions: [
  {
    id: 1,
    question: "If a:b:c:d = \\sqrt{4}:\\sqrt{3}:\\sqrt{2}:\\sqrt{1}, then what is the value of \\frac{(-a^2+b^2+c^2+d^2)}{(a^2-b^2+c^2-d^2)}?",
    options: ["1", "2", "3", "6"],
    answer: 0
  },
  {
    id: 2,
    question: "The speeds of four cars are 2u, 3u, 4u and xu and the time taken by them to cover the same distance is xt, 4t, 3t and 2t respectively, where x, u, t are real numbers. What is the value of x?",
    options: ["8", "6", "5", "2"],
    answer: 1
  },
  {
    id: 3,
    question: "If m:n = 1:2 and p:q = 3:4 then what is (2m+4p):(n+3q) equal to?",
    options: ["1:1", "1:3", "2:1", "2:3"],
    answer: 0
  },
  {
    id: 4,
    question: "If the rate of interest is 5%, then what would be the difference between compound interest and simple interest received on ₹10,000 (each) after 3 years from now?",
    options: ["₹ 175.25", "₹ 152.25", "₹ 76.25", "₹ 24.25"],
    answer: 2
  },
  {
    id: 5,
    question: "A person bought a book at 3/4th of its listed price and sold it at 50% more than its listed price. What is the percentage of gain in the transaction?",
    options: ["20%", "40%", "75%", "100%"],
    answer: 3
  },
  {
    id: 6,
    question: "If the difference between the interior and exterior angles of a regular polygon is 144°, then what is the number of sides of the polygon?",
    options: ["12", "16", "18", "20"],
    answer: 3
  },
  {
    id: 7,
    question: "If the sum and product of the roots of a quadratic equation are 2 and -100 respectively, then which one of the following is correct?",
    options: ["There are infinitely many such equations having different roots.", "There is only one such equation which is x²+2x-100=0.", "There is only one such equation which is x²-2x-100=0.", "There is no such equation."],
    answer: 2
  },
  {
    id: 8,
    question: "If 2 is a zero of the polynomial p(x) = x³+3x²-6x-a, then what is the sum of the squares of the other zeros of the polynomial?",
    options: ["10", "17", "21", "37"],
    answer: 1
  },
  {
    id: 9,
    question: "If t = cos 79°, then what is cosec 79°(1 - cos 79°) equal to?",
    options: ["\\sqrt{\\frac{1+t}{1-t}}", "\\frac{t}{\\sqrt{1-t^2}}", "\\frac{\\sqrt{1-t^2}}{t}", "\\sqrt{\\frac{1-t}{1+t}}"],
    answer: 3
  },
  {
    id: 10,
    question: "Suppose p(x) = x⁴+a₃x³+a₂x²+a₁x+a₀ and q(x) = x⁴+b₃x³+b₂x²+b₁x+b₀ are the polynomials. If α, β, γ, δ are zeros of p(x) and α, β, γ, λ are zeros of q(x), then what is \\frac{p(x)-q(x)}{(x-\\alpha)(x-\\beta)(x-\\gamma)} equal to?",
    options: ["-\\lambda+\\delta", "\\lambda-\\delta", "\\lambda+\\delta", "-\\lambda-\\delta"],
    answer: 1
  },
  {
    id: 11,
    question: "If the equation x cos θ = x² + p has a real solution for every θ where 0 ≤ θ ≤ π/4, then which one of the following is correct?",
    options: ["p = 1/8", "p ≤ 1/8", "p ≥ 1/8", "p ≤ 1/4"],
    answer: 1
  },
  {
    id: 12,
    question: "What is the difference between the greatest value and the least value of cos²θ + 3 sin²θ + 2?",
    options: ["4", "3", "2", "1"],
    answer: 2
  },
  {
    id: 13,
    question: "ABC is a right-angled triangle, right-angled at B such that AB = 6 cm and BC = 8 cm. What is the perimeter of the square inscribed in the triangle ABC with maximum area?",
    options: ["24/7 cm", "96/7 cm", "24 cm", "32 cm"],
    answer: 1
  },
  {
    id: 14,
    question: "What is the greatest value of k for which 2x² - 4x + k = 0 has real roots?",
    options: ["1", "2", "3", "4"],
    answer: 1
  },
  {
    id: 15,
    question: "Consider the following data: 110, 41, 43, 95, 127, 99, 61, 92, 71, 93, 110, 36. If 93 is replaced by 94, then consider the following statements: 1. The difference between new median and old median is 1. 2. The difference between new mean and old mean is less than 0.1. 3. The difference between new mode and old mode is zero. Which of the statements given above are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 0
  },
  {
    id: 16,
    question: "What is the digit at the 100th place of number (225)⁴⁰?",
    options: ["6", "5", "4", "2"],
    answer: 0
  },
  {
    id: 17,
    question: "If a, b, c, d are natural numbers, then how many possible remainders are there when 1ᵃ + 2ᵇ + 3ᶜ + 4ᵈ is divided by 10?",
    options: ["3", "4", "5", "6"],
    answer: 1
  },
  {
    id: 18,
    question: "If n is a natural number, then what is the sum of all distinct remainders of 4ⁿ + 6ⁿ + 9ⁿ + 11ⁿ when divided by 10 for various values of n?",
    options: ["3", "4", "6", "7"],
    answer: 1
  },
  {
    id: 19,
    question: "When the number (12345678910111213 ... 99100) is divided by 16, what will be the remainder?",
    options: ["15", "12", "4", "3"],
    answer: 1
  },
  {
    id: 20,
    question: "A, B, C, D can complete a work in 3, 6, 9, 12 hours respectively. Further, only one person can work at a time in each hour and nobody can work for two consecutive hours. It is not necessary to engage all. What is the minimum number of hours that they will take to finish the work?",
    options: ["36/25", "12/5", "4", "2"],
    answer: 0
  },
  {
    id: 21,
    question: "If p = \\sqrt[3]{a+\\sqrt{a^2+b^3}} + \\sqrt[3]{a-\\sqrt{a^2+b^3}}, then what is p³ + 3bp equal to?",
    options: ["-2a", "a", "2a", "3a"],
    answer: 2
  },
  {
    id: 22,
    question: "A plank of wood 4.25 m long and 3.4 m wide is to be cut into square pieces of equal size. How many square pieces of largest size can be cut from the plank, if no wastage is allowed?",
    options: ["45", "90", "400", "500"],
    answer: 3
  },
  {
    id: 23,
    question: "What is the HCF of x⁴ - 13x²y² - 300y⁴, x³ - 4x²y - 4xy² - 5y³ and x³ - 125y³?",
    options: ["x - 5y", "x + 5y", "x² + 5xy + 25y²", "1"],
    answer: 0
  },
  {
    id: 24,
    question: "If HCF of 768 and x⁶y² is 32xy for natural numbers x ≥ 2, y ≥ 2, then what is the value of (x + y)?",
    options: ["5", "7", "9", "11"],
    answer: 0
  },
  {
    id: 25,
    question: "What is the smallest natural number n such that (n+1) × n × (n-1) × (n-2) × ... 3 × 2 × 1 is divisible by 910?",
    options: ["91", "90", "13", "12"],
    answer: 3
  },
  {
    id: 26,
    question: "The expression 555⁷⁷⁷ + 777⁵⁵⁵ is divisible by which of the following? 1. 2, 2. 3, 3. 37. Select the correct answer using the code given below:",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3
  },
  {
    id: 27,
    question: "Consider the following statements: 1. If (3m³+2m²+5m+n)/m is not an integer, where m and n are integers, then n is not divisible by m. 2. 5(8ᵐ) + 2³ᵐ is divisible by 48 for all whole numbers m. Which of the statements given above is/are correct?",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 28,
    question: "The sum of two positive numbers is 40. If the GM of these two numbers is lower than their AM by 20%, then what is the difference between the two numbers?",
    options: ["12", "18", "24", "28"],
    answer: 2
  },
  {
    id: 29,
    question: "50 men can complete a work in 40 days. They begin the work together but a batch of 5 men left after each period of 10 days. What is the time to complete the work?",
    options: ["45 days", "50 days", "55 days", "60 days"],
    answer: 1
  },
  {
    id: 30,
    question: "If x = \\frac{1}{2+\\frac{3}{4+\\frac{5}{6+\\frac{7}{8+\\frac{9}{10}}}}}, then which one of the following is correct?",
    options: ["0 < x < 0.5", "x = 0.5", "0.5 < x < 1.0", "x > 1.0"],
    answer: 2
  },
  {
    id: 31,
    question: "A bottle contains spirit and water in the ratio 1:4 and another identical bottle contains spirit and water in the ratio 4:1. In what ratio should the mixtures in the two bottles be mixed to get a new mixture in which the ratio of spirit to water is 1:3?",
    options: ["5:1", "6:1", "10:1", "11:1"],
    answer: 3
  },
  {
    id: 32,
    question: "If 3 sin θ + 5 cos θ = 5, then what is the value of 5 sin θ - 3 cos θ?",
    options: ["-3", "-2", "5", "8"],
    answer: 0
  },
  {
    id: 33,
    question: "Consider the following in respect of the polynomial x⁴ᵏ + x⁴ᵏ⁺² + x⁴ᵏ⁺⁴ + x⁴ᵏ⁺⁶: 1. The remainder is zero when the polynomial is divided by x² + 1. 2. The remainder is zero when the polynomial is divided by x⁴ + 1. Which of the statements given above is/are correct?",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 34,
    question: "What is the minimum value of \\frac{\\sin^2 A + 5 \\sin A + 1}{\\sin A} for 0 < A ≤ π/2?",
    options: ["3", "5", "7", "9"],
    answer: 2
  },
  {
    id: 35,
    question: "What is \\frac{3}{1^2 \\times 2^2} + \\frac{5}{2^2 \\times 3^2} + \\frac{7}{3^2 \\times 4^2} + ... equal to?",
    options: ["1", "4", "7", "9"],
    answer: 0
  },
  {
    id: 36,
    question: "If \\frac{1}{a+\\frac{1}{b+\\frac{1}{c+\\frac{1}{d+\\frac{1}{e}}}}} = \\frac{421}{972}, then what is the value of a × b × c × d × e?",
    options: ["720", "480", "360", "60"],
    answer: 0
  },
  {
    id: 37,
    question: "A cube whose edge is 14 cm long has on each of its faces a circle of 7 cm radius painted yellow. What is the total area of unpainted surface? (Take π = 22/7)",
    options: ["126 square cm", "189 square cm", "252 square cm", "315 square cm"],
    answer: 2
  },
  {
    id: 38,
    question: "From a circular metal plate of radius 7 cm and thickness 0.16 mm, a sector is cut off containing an angle 150°. The remaining piece is moulded into a spherical bead of radius r. What is the value of r in cm?",
    options: ["0.35", "0.7", "1.05", "1.4"],
    answer: 1
  },
  {
    id: 39,
    question: "The chord AB of a circle with centre at O is 2√3 times the height of the minor segment. If P is the area of the sector OAB and Q is the area of the minor segment of the circle, then what is the approximate value of P/Q? (Take √3 = 1.7 and π = 3.14)",
    options: ["1.4", "1.7", "2.2", "2.6"],
    answer: 2
  },
  {
    id: 40,
    question: "What is the area of the region between two concentric circles, if the length of a chord of the outer circle touching the inner circle at a particular point of its circumference is 14 cm? (Take π = 22/7)",
    options: ["154 square cm", "144 square cm", "132 square cm", "Cannot be determined due to insufficient data"],
    answer: 0
  },
  {
    id: 41,
    question: "In a right-angled triangle ABC, AB = 15 cm, BC = 20 cm and AC = 25 cm. Further, BP is the perpendicular on AC. What is the difference in the area of triangles PAB and PCB?",
    options: ["40 square cm", "42 square cm", "45 square cm", "48 square cm"],
    answer: 1
  },
  {
    id: 42,
    question: "Let the positive numbers a₁, a₂, a₃, ...., a₃ₙ be in GP. If P is the GM of a₁, a₂, a₃, ...., aₙ and Q is the GM of aₙ₊₁, aₙ₊₂, aₙ₊₃, ...., a₃ₙ, then what is the GM of 3n numbers?",
    options: ["P²Q", "PQ²", "\\sqrt{PQ}", "P^{1/3}Q^{2/3}"],
    answer: 3
  },
  {
    id: 43,
    question: "The cost price of y articles is equal to selling price of z articles. If y:z = 5:4, what is the profit percentage?",
    options: ["20%", "25%", "30%", "40%"],
    answer: 1
  },
  {
    id: 44,
    question: "A sum of money invested at simple interest triples itself in 8 years and becomes n times in 20 years. What is the value of n?",
    options: ["5", "6", "7.5", "9"],
    answer: 1
  },
  {
    id: 45,
    question: "If the work done by x men in (x+1) days is equal to the work done by (x+5) men in (x-2) days, then what is the value of x?",
    options: ["5", "6", "7", "8"],
    answer: 0
  },
  {
    id: 46,
    question: "If (a+b):(b+c):(c+a) = 5:7:6, then what is the value of (a-b+c):(a+b-c)?",
    options: ["1:1", "2:3", "3:1", "4:3"],
    answer: 0
  },
  {
    id: 47,
    question: "Let x be the compound interest at the end of 3 years on a sum of 1000 at the rate of 10% compounded annually and y be the simple interest at the end of 3 years on a sum of 1000 at the annual rate of 11%. What is the difference between x and y?",
    options: ["₹ 16", "₹ 15", "₹ 5", "₹ 1"],
    answer: 3
  },
  {
    id: 48,
    question: "In a quadrilateral ABCD, AB = 6 cm, BC = 18 cm, CD = 6 cm and DA = 10 cm. If the diagonal BD = x, then which one of the following is correct?",
    options: ["8 < x < 12", "12 < x < 16", "16 < x < 18", "18 < x < 20"],
    answer: 0
  },
  {
    id: 49,
    question: "In a quarter circle of radius R, a circle of radius r is inscribed. What is the ratio of R to r?",
    options: ["(\\sqrt{2}+1):1", "(\\sqrt{3}+1):1", "3:2", "5:4"],
    answer: 0
  },
  {
    id: 50,
    question: "In a quadrilateral ABCD, AB = BC and CD = DA; AC and BD are diagonals such that AC = 6 cm and BD = 12 cm. What is the area of the quadrilateral?",
    options: ["24 square cm", "30 square cm", "36 square cm", "40 square cm"],
    answer: 2
  },
  {
    id: 51,
    question: "If tan(3A) = cot(A-22°), where 3A is an acute angle, then what is the value of A?",
    options: ["25°", "27°", "28°", "30°"],
    answer: 2
  },
  {
    id: 52,
    question: "If \\frac{\\sin \\theta-\\cos \\theta+1}{\\sin \\theta+\\cos \\theta-1}=p \\sec \\theta+q \\tan \\theta, where 0 < θ < π/2 then what is p+q equal to?",
    options: ["0", "1", "2", "4"],
    answer: 2
  },
  {
    id: 53,
    question: "The angles of elevation of the top of a tower from two points A and B at a distance of x m and (x+5) m from the base of the tower of height 6 m and in the same straight line with it are complementary. What is the value of x?",
    options: ["4 m", "5 m", "6 m", "9 m"],
    answer: 0
  },
  {
    id: 54,
    question: "Consider the following statements: 1. In a triangle ABC, if \\sin A+\\sin B+\\sin C=\\frac{3\\sqrt{3}}{2}, then the triangle can be equilateral. 2. In a triangle ABC, if \\cos A+\\cos B+\\cos C=\\frac{3}{2}, then the triangle can be equilateral. Which of the statements given above is/are correct?",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 55,
    question: "Two trains A and B leave Delhi for Hyderabad at 7:00 a.m. and 7:50 a.m. on the same day and travel at 80 kmph and 100 kmph respectively. After how many kilometers from Delhi will the two trains be together?",
    options: ["200/3 km", "100 km", "400/3 km", "1000/3 km"],
    answer: 3
  },
  {
    id: 56,
    question: "The length, breadth and height of a cuboid are increased by 10%, 20% and 50% respectively. What is the percentage increase in volume of the cuboid?",
    options: ["100%", "99%", "98%", "50%"],
    answer: 2
  },
  {
    id: 57,
    question: "₹9400 is distributed among P, Q, R in such a way that if ₹93, ₹24, ₹55 are deducted from their respective shares, then they have money in the ratio 3:4:5. What is the share of P?",
    options: ["₹ 2307", "₹ 2376", "₹ 2508", "₹ 2896"],
    answer: 0
  },
  {
    id: 58,
    question: "If P² varies as R and Q² varies as R, (P ≠ Q), then which of the following are correct? 1. P²+Q² varies as R. 2. PQ varies as R. 3. P²-Q² varies as R. Select the correct answer using the code given below:",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3
  },
  {
    id: 59,
    question: "p number of men can finish a piece of work in q days. If there are 50% more men, then the work will be finished 12 days earlier. What is the value of q?",
    options: ["48", "40", "36", "Cannot be determined due to insufficient data"],
    answer: 2
  },
  {
    id: 60,
    question: "What is the minimum value of (\\frac{a^2+3a+1}{a})(\\frac{b^2+3b+1}{b}) for a, b > 0?",
    options: ["1", "9", "16", "25"],
    answer: 3
  },
  {
    id: 61,
    question: "Let a, b, c and d be positive integers. Question: Which one of a, b, c, d is closest to the product abcd? Statement-I: a > b > c. Statement-II: c is not the smallest.",
    options: ["Statement I alone", "Statement II alone", "Both I and II", "Neither I nor II"],
    answer: 3
  },
  {
    id: 62,
    question: "Let mn = k, where m and n are prime numbers and k is an even number. Question: What is the value of mn-n+1? Statement-I: m > n. Statement-II: One of the numbers is 2.",
    options: ["Statement I alone", "Statement II alone", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 63,
    question: "If p is a positive integer, then Question: what is the remainder when pⁿ is divided by p+1? Statement-I: n is even. Statement-II: p is even.",
    options: ["Statement I alone", "Statement II alone", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 64,
    question: "Question: Is xy positive ? Statement-I: x = \\sqrt[3]{-0.19683}. Statement-II: y = \\sqrt[3]{x}.",
    options: ["Statement I alone", "Statement II alone", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 65,
    question: "Let a, b and c be the sides of a triangle ABC. Question: Is the triangle equilateral? Statement-I: a² + b² + c² = (ab + bc + ca). Statement-II: 3a² + 3b² + 4c² = 2ab + 4bc + 4ca.",
    options: ["Statement I alone", "Statement II alone", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 66,
    question: "Area of a rectangle with length x and breadth y is P and area of a parallelogram (which is strictly not a rectangle) with adjacent sides of length x and y is Q. Question: Is P > Q? Statement-I: x:y = 2:1. Statement-II: The angle between the two adjacent sides of the parallelogram is 60°.",
    options: ["Statement I alone", "Statement II alone", "Both I and II", "Neither I nor II"],
    answer: 3
  },
  {
    id: 67,
    question: "A circle touches all the four sides AB, BC, CD, DA of a quadrilateral ABCD. Question: What is the perimeter of the quadrilateral? Statement-I: AB + DC = 10 cm. Statement-II: AD + BC = 10 cm.",
    options: ["Statement I alone", "Statement II alone", "Both I and II", "Neither I nor II"],
    answer: 1
  },
  {
    id: 68,
    question: "Question: What is the ratio of the lengths of diagonals of a rhombus ? Statement-I: One diagonal of the rhombus is equal to its side. Statement-II: The longer diagonal of the rhombus is equal to \\sqrt{3} times its side.",
    options: ["Statement I alone", "Statement II alone", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 69,
    question: "The chord of a circle of radius R touches at a point on the circumference of a concentric circle of radius r. The length of the chord is 24 units. Question: What are the values of r and R? Statement-I: r is an integer. Statement-II: R is an integer.",
    options: ["Statement I alone", "Statement II alone", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 70,
    question: "P, Q, R, S are the mid-points of sides AB, BC, CD, DA respectively of a quadrilateral ABCD. Question: What is the difference in the area of the quadrilateral ABCD and the area of the quadrilateral PQRS? Statement-I: Area of the quadrilateral ABCD is 100 square unit. Statement-II: Area of the quadrilateral PQRS is 50 square unit.",
    options: ["Statement I alone", "Statement II alone", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 71,
    question: "If P is the area of the smallest sector and Q is the area of the largest sector, then what is P+Q equal to?",
    options: ["88/3 square cm", "77/3 square cm", "149/6 square cm", "616/9 square cm"],
    answer: 0
  },
  {
    id: 72,
    question: "If p is the perimeter of the smallest sector, then what is the value of 9p?",
    options: ["142 cm", "148 cm", "156 cm", "221 cm"],
    answer: 1
  },
  {
    id: 73,
    question: "How far from station Q will the two trains meet?",
    options: ["104 km", "144 km", "156 km", "504 km"],
    answer: 3
  },
  {
    id: 74,
    question: "At what time will the two trains meet?",
    options: ["5:28 a.m.", "5:44 a.m.", "4:56 a.m.", "6:24 a.m."],
    answer: 1
  },
  {
    id: 75,
    question: "If the lengths of the two trains A and B are 400 m and 500 m respectively, then what is the time taken by them to cross each other?",
    options: ["21.6 seconds", "18.2 seconds", "17.4 seconds", "15.4 seconds"],
    answer: 0
  },
  {
    id: 76,
    question: "What is the area of the square?",
    options: ["512/17 square cm", "625/13 square cm", "1024/17 square cm", "1296/13 square cm"],
    answer: 3
  },
  {
    id: 77,
    question: "What is tan α + tan β equal to?",
    options: ["13/16", "15/16", "17/16", "17/4"],
    answer: 2
  },
  {
    id: 78,
    question: "What is the area of triangle CDE?",
    options: ["416/17 square cm", "312/13 square cm", "208/17 square cm", "156/13 square cm"],
    answer: 1
  },
  {
    id: 79,
    question: "What is the area of the shaded region?",
    options: ["38.5 square cm", "48 square cm", "52.5 square cm", "66.5 square cm"],
    answer: 0
  },
  {
    id: 80,
    question: "What is the ratio of the area of the shaded region to the area of the non-shaded region?",
    options: ["19/25", "18/25", "17/25", "16/25"],
    answer: 0
  },
  {
    id: 81,
    question: "What is the length of MN?",
    options: ["3/8 cm", "5/8 cm", "9/8 cm", "15/8 cm"],
    answer: 3
  },
  {
    id: 82,
    question: "What is the ratio of the area of the quadrilateral PQNM to the area of the quadrilateral RSNM?",
    options: ["200/117", "212/117", "275/117", "250/117"],
    answer: 3
  },
  {
    id: 83,
    question: "If the people coming from a particular State belonging to S are 15% and 24,000 in number, then what is the total number of migrating people belonging to the age group B?",
    options: ["1.2 lac", "1.25 lac", "1.30 lac", "1.50 lac"],
    answer: 0
  },
  {
    id: 84,
    question: "What is the maximum of differences between the number of people coming from different groups P, Q, R and S?",
    options: ["1.6 lac", "1.8 lac", "2.4 lac", "2.6 lac"],
    answer: 2
  },
  {
    id: 85,
    question: "What is the difference between number of people coming from R having age group A and those coming from Q having age group D?",
    options: ["6,000", "8,000", "12,000", "18,000"],
    answer: 1
  },
  {
    id: 86,
    question: "What is the area of the overlapping region?",
    options: ["8/5 square cm", "5/4 square cm", "4/5 square cm", "3/4 square cm"],
    answer: 0
  },
  {
    id: 87,
    question: "What is the area of the non-overlapping region?",
    options: ["3/4 square cm", "11/4 square cm", "3/2 square cm", "5/4 square cm"],
    answer: 1
  },
  {
    id: 88,
    question: "What is AB+BC equal to ?",
    options: ["10 cm", "12 cm", "13 cm", "14 cm"],
    answer: 3
  },
  {
    id: 89,
    question: "What is the radius of the circle with centre at O₁?",
    options: ["4-\\sqrt{5}", "1+\\sqrt{5}", "2+\\sqrt{5}", "3-\\sqrt{5}"],
    answer: 3
  },
  {
    id: 90,
    question: "What is the radius of the circle with centre at O₂?",
    options: ["5-\\sqrt{10}", "1+2\\sqrt{5}", "(22-4\\sqrt{10})/9", "(22-2\\sqrt{10})/9"],
    answer: 2
  },
  {
    id: 91,
    question: "What is the area of triangle EOF?",
    options: ["12.5\\sqrt{3} square cm", "6.25\\sqrt{3} square cm", "12.5 square cm", "6.25 square cm"],
    answer: 1
  },
  {
    id: 92,
    question: "What is the area of trapezium AEFB?",
    options: ["30 square cm", "25 square cm", "20 square cm", "18.75 square cm"],
    answer: 3
  },
  {
    id: 93,
    question: "What is the area of the shaded region ?",
    options: ["14.75 square cm", "14.25 square cm", "7.225 square cm", "7.625 square cm"],
    answer: 2
  },
  {
    id: 94,
    question: "What is the length of the side of the triangle ABC?",
    options: ["2\\sqrt{3} unit", "4\\sqrt{3} unit", "6\\sqrt{3} unit", "8\\sqrt{3} unit"],
    answer: 2
  },
  {
    id: 95,
    question: "What is the area of the shaded region?",
    options: ["6(\\pi+\\sqrt{3}) square unit", "3(\\pi+2\\sqrt{3}) square unit", "1.5(3\\pi+8\\sqrt{3}) square unit", "6(\\pi+2\\sqrt{3}) square unit"],
    answer: 2
  },
  {
    id: 96,
    question: "What is the sum of the areas of the two circles ?",
    options: ["17 square unit", "16.75 square unit", "16.5 square unit", "16.25 square unit"],
    answer: 3
  },
  {
    id: 97,
    question: "Which one of the following is correct in respect of angle θ?",
    options: ["0 < \\theta < 30°", "30° < \\theta < 45°", "45° < \\theta < 60°", "60° < \\theta < 90°"],
    answer: 2
  },
  {
    id: 98,
    question: "What is the area of the shaded region?",
    options: ["(240-10\\pi-\\pi\\theta)/24 square unit", "(240-6\\pi-\\pi\\theta)/24 square unit", "(120-12\\pi-\\pi\\theta)/24 square unit", "(240-12\\pi-\\pi\\theta)/24 square unit"],
    answer: 1
  },
  {
    id: 99,
    question: "What is the ratio of the area of the shaded region to that of the non-shaded region?",
    options: ["2:7", "2:5", "3:5", "5:8"],
    answer: 2
  },
  {
    id: 100,
    question: "What is the perimeter of the shaded region?",
    options: ["24 cm", "18 cm", "15 cm", "12 cm"],
    answer: 0
  }
    ],
  },
  {
    id: 4,
    title: "Mock Test 4",
    topic: "Mix Questions",
    gradient: "from-amber-400 via-orange-500 to-red-500",
    questions: [
      {
    id: 1,
    question: "If a²-bc=α, b²-ac=β, c²-ab=γ, then what is (aα+bβ+cγ)/((a+b+c)(α+β+γ)) equal to?",
    options: ["a+b-c", "a-b+c", "-a+b+c", "1"],
    answer: 3
  },
  {
    id: 2,
    question: "If (x-1)³ is a factor of x⁴+αx³+βx²+γx-1, then the other factor will be:",
    options: ["x+1", "x-3", "x+2", "x"],
    answer: 0
  },
  {
    id: 3,
    question: "A 2-digit number is such that the sum of the number and the number obtained by reversing the order of the digits of the number is 55. Further, the difference of the given number and the number obtained by reversing the order of the digits of the number is 45. What is the product of the digits?",
    options: ["5", "2", "1", "0"],
    answer: 3
  },
  {
    id: 4,
    question: "If A and B can finish a work in 10 days, B and C can finish the same work in 12 days, C and A can finish the same work in 15 days; then in how many days can A, B and C together finish half of the work?",
    options: ["8 days", "5 days", "4 days", "3 days"],
    answer: 2
  },
  {
    id: 5,
    question: "A person borrowed ₹ 10,000 at 12% rate of interest per annum compounded quarterly for a period of 9 months. What is the interest paid by him to settle his account after 9 months?",
    options: ["₹ 927.27", "₹ 947.47", "₹ 967.67", "₹ 987.87"],
    answer: 0
  },
  {
    id: 6,
    question: "For what relation between a and b is the equation sin θ = (a+b)/(2√(ab)) possible?",
    options: ["a=b", "a≤b", "a≥b", "a>b"],
    answer: 0
  },
  {
    id: 7,
    question: "Three persons A, B and C together can do a piece of work in 36 days. A and B together can do five times as much work as C alone; B and C together can do as much work as A alone. If A and C together can do n times as much work as B alone, then what is the value of n?",
    options: ["1.5", "2", "2.5", "3"],
    answer: 1
  },
  {
    id: 8,
    question: "If 2a/3 = 4b/5 = 3c/4, then what is the value of (18/a)√(a²+c²-b²)?",
    options: ["3√5", "√355", "√375", "3√15"],
    answer: 1
  },
  {
    id: 9,
    question: "The sum of deviations of n numbers from 10 and 20 are a, b respectively. If b/a = -4, then what is the mean of these n numbers?",
    options: ["12", "14", "16", "18"],
    answer: 0
  },
  {
    id: 10,
    question: "If the median of observations 12, 1, 8, 54, 61, 28, 45, 35, 21, 17 is M, then what is the value of 2M+5?",
    options: ["12", "28", "52", "54"],
    answer: 3
  },
  {
    id: 11,
    question: "How many real roots does the equation √(x+9) = x-3 have?",
    options: ["Only one", "Only two", "Only three", "None"],
    answer: 0
  },
  {
    id: 12,
    question: "If x = 97 + 56√3, then what is the value of ⁴√x + 1/⁴√x?",
    options: ["7", "6", "5", "4"],
    answer: 3
  },
  {
    id: 13,
    question: "Let L be the LCM and H be the HCF of two given numbers. L and H are in the ratio 3:2. If the sum of the two numbers is 45, then what is the product of the numbers?",
    options: ["243", "486", "504", "Cannot be determined due to insufficient data"],
    answer: 1
  },
  {
    id: 14,
    question: "A man walks at an average speed of 3 km/hr from his home and reaches office 40 minutes early. If he walks at an average speed of 2 km/hr he would reach office 40 minutes late. What is the distance between his home and office?",
    options: ["6 km", "8 km", "10 km", "12 km"],
    answer: 1
  },
  {
    id: 15,
    question: "If 3^(x-1) + 3^(3-x) = 6, then what is 2^(x-1) + 2^(3-x) equal to?",
    options: ["4", "3", "2", "1"],
    answer: 0
  },
  {
    id: 16,
    question: "If x(a-b+ab/(a-b)) = y(a+b-ab/(a+b)) and x+y = 2a³, then what is x-y equal to?",
    options: ["-2b³", "-2ab³", "2b³", "2ab³"],
    answer: 0
  },
  {
    id: 17,
    question: "Which one of the following is a factor of 3√3x³ + 2√2y³ - 18xy + 6√6?",
    options: ["√3x + √2y - √3", "√3x + √2y - √6", "3x² + 2y² - √18x - √12y - √6xy + 6", "3x² + 2y² + √18x + √12y - √6xy + 6"],
    answer: 2
  },
  {
    id: 18,
    question: "What is number of digits in the expansion of 125¹⁰⁰? (Given log10 2 = 0.301)",
    options: ["69", "70", "209", "210"],
    answer: 3
  },
  {
    id: 19,
    question: "What is the HCF of acx³+bcx²+adx²+acdx+bdx+bcd and adx³+acx²+bdx²+bcx+acdx+bcd if HCF (c,d)=1, c ≠ d?",
    options: ["bx+c", "cx+d", "ax+d", "ax+b"],
    answer: 3
  },
  {
    id: 20,
    question: "If xⁿ-pyⁿ+qzⁿ is divisible by x²+abyz-bzx-axy then what is p/aⁿ - q/bⁿ equal to?",
    options: ["-1", "0", "1", "2"],
    answer: 3
  },
  {
    id: 21,
    question: "Consider the following statements: 1. If (a+b) is directly proportional to (a-b) then (a²+b²) is directly proportional to ab. 2. If a is directly proportional to b, then (a²-b²) is directly proportional to ab. Which of the statements given above is/are correct?",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 22,
    question: "If (3a+6b+c+2d) × (3a-6b-c+2d) = (3a-6b+c-2d) × (3a+6b-c-2d), then which one of the following is correct?",
    options: ["ab=cd", "ac=bd", "ad=bc", "ad+bc=0"],
    answer: 2
  },
  {
    id: 23,
    question: "If 3 sin θ + 5 cos θ = 5 then what is the value of 5 sin θ - 3 cos θ equal to?",
    options: ["5", "-3", "-2", "0"],
    answer: 1
  },
  {
    id: 24,
    question: "The combined age of a man and his wife is 6 times the combined age of their children. Two years ago their combined age was 10 times the combined age of their children; and six years later their combined age will be 3 times the combined age of their children. How many children do they have if each child is at least 2 years old?",
    options: ["2", "3", "4", "5"],
    answer: 1
  },
  {
    id: 25,
    question: "What is 3(sin x - cos x)⁴ + 6(sin x + cos x)² + 4(sin x)⁶ + 4(cos x)⁶ equal to?",
    options: ["9", "11", "13", "15"],
    answer: 2
  },
  {
    id: 26,
    question: "What is the value of sin θ + cos θ if θ satisfies the equation cot²θ - (√3+1)cot θ + √3 = 0; 0 < θ < π/4?",
    options: ["√2", "2", "(√3+1)/2", "(√3-1)/2"],
    answer: 2
  },
  {
    id: 27,
    question: "Which one of the following is a value of θ, if θ satisfies the equation tan 2θ tan 4θ - 1 = 0; 0 < θ < π/2?",
    options: ["π/12", "π/15", "π/6", "π/5"],
    answer: 0
  },
  {
    id: 28,
    question: "If tan x = (sin θ + cos θ)/(sin θ - cos θ), π/4 < θ < π/2, then what is √2 sin x equal to?",
    options: ["sin θ + cos θ", "sin θ - cos θ", "(sin θ + cos θ)/2", "(sin θ - cos θ)/2"],
    answer: 0
  },
  {
    id: 29,
    question: "How many values of θ will satisfy the equation (sin²θ - 4 sin θ + 3)(4 - cos²θ + 4 sin θ) = 0, where 0 < θ < π/2?",
    options: ["None", "Only one", "Only two", "Only three"],
    answer: 0
  },
  {
    id: 30,
    question: "If x sin³θ + y cos³θ = sin θ cos θ and x sin θ - y cos θ = 0, for every θ ∈ (0, π/2), then what is x² + y² equal to?",
    options: ["0", "1", "2", "3"],
    answer: 1
  },
  {
    id: 31,
    question: "A flagstaff stands on the top of a vertical tower. The angle of elevation of the top of the flagstaff from a certain place on the same horizontal level with the base of the tower is found to be α. Advancing a distance d towards the tower in the same horizontal plane, the angle of elevation of the top of the flagstaff is observed to be β and that of the top of the tower is observed to be γ. Let H be the height of the top of the flagstaff from the base of the tower and h be the height of the tower. Which one of the following is correct?",
    options: ["H tan γ - h tan β = 0", "h tan γ - H tan β = 0", "H tan γ - h tan α = 0", "h tan γ - H tan α = 0"],
    answer: 1
  },
  {
    id: 32,
    question: "A flagstaff stands on the top of a vertical tower. The angle of elevation of the top of the flagstaff from a certain place on the same horizontal level with the base of the tower is found to be α. Advancing a distance d towards the tower in the same horizontal plane, the angle of elevation of the top of the flagstaff is observed to be β and that of the top of the tower is observed to be γ. Let H be the height of the top of the flagstaff from the base of the tower and h be the height of the tower. Which one of the following is correct?",
    options: ["d = H(cot α - cot β)/2", "d = H(tan α - tan β)/2", "d = H(cot α - cot β)", "d = H(tan α - tan β)"],
    answer: 2
  },
  {
    id: 33,
    question: "AB is a straight road leading to the foot P of a tower of height h. Q is at distance x from P and R is at a distance y from Q (R is farther from P than Q; R, Q are on the same side). The angle of elevation of the top of the tower at Q is twice of that at R. Which one of the following is correct?",
    options: ["x = y", "x < y", "x > y", "Cannot be concluded due to insufficient data"],
    answer: 1
  },
  {
    id: 34,
    question: "AB is a straight road leading to the foot P of a tower of height h. Q is at distance x from P and R is at a distance y from Q (R is farther from P than Q; R, Q are on the same side). The angle of elevation of the top of the tower at Q is twice of that at R. Which one of the following is correct?",
    options: ["h² = x² - y²", "h² = x² + y²", "h² = 2(y² - x²)", "h² = y² - x²"],
    answer: 3
  },
  {
    id: 35,
    question: "Two parallel chords AB and CD of a circle are of lengths 60 cm and 80 cm respectively. They are on the same side of the centre O and 10 cm apart. What is the diameter of the circle?",
    options: ["120 cm", "110 cm", "100 cm", "90 cm"],
    answer: 2
  },
  {
    id: 36,
    question: "Two parallel chords AB and CD of a circle are of lengths 60 cm and 80 cm respectively. They are on the same side of the centre O and 10 cm apart. If the chord AB subtends an angle α and chord CD subtends an angle β at the centre O, then what is the value of tan(β/2) - tan(α/2)?",
    options: ["3/4", "5/12", "1/2", "7/12"],
    answer: 3
  },
  {
    id: 37,
    question: "Let p = x⁴ - y²z², q = y⁴ - z²x², r = z⁴ - x²y². What is px² + qy² + rz² equal to?",
    options: ["(x² + y² + z²)(p + q + r)", "-(x² + y² + z²)(p + q + r)", "(y² + z² - x²)(r - q - p)", "(x² + y² - z²)(p - q - r)"],
    answer: 0
  },
  {
    id: 38,
    question: "Let p = x⁴ - y²z², q = y⁴ - z²x², r = z⁴ - x²y². What is x²(px² + qy² + rz²) + qr - p² equal to?",
    options: ["0", "1", "p + q + r", "x² + y² + z²"],
    answer: 0
  },
  {
    id: 39,
    question: "A right conical cap just covers two spheres placed one above the other on a table such that it touches both the spheres. Let r be the radius of the smaller sphere and R be the radius of the bigger sphere. Let 2θ be the vertical angle of the cone. What is the height of the cone?",
    options: ["2r²/(R-r)", "2R²/(R-r)", "2(r²+R²)/(R-r)", "(r²+R²)/(R-r)"],
    answer: 1
  },
  {
    id: 40,
    question: "A right conical cap just covers two spheres placed one above the other on a table such that it touches both the spheres. Let r be the radius of the smaller sphere and R be the radius of the bigger sphere. Let 2θ be the vertical angle of the cone. What is the radius of the base of the cone?",
    options: ["2r²tanθ/(R-r)", "2R²tanθ/(R-r)", "2(r²+R²)tanθ/(R-r)", "(r²+R²)tanθ/(R-r)"],
    answer: 1
  },
  {
    id: 41,
    question: "A line segment AB is bisected at C and semi-circles S₁, S₂ and S₃ are drawn respectively on AB, AC and CB as diameters such that they all lie on same side of AB. A circle S is drawn touching internally S₁ and externally S₂ and S₃. If r is the radius of S and R is the radius of S₂, then which one of the following is correct?",
    options: ["R = 3r", "R = 2r", "3R = 4r", "2R = 3r"],
    answer: 3
  },
  {
    id: 42,
    question: "A line segment AB is bisected at C and semi-circles S₁, S₂ and S₃ are drawn respectively on AB, AC and CB as diameters such that they all lie on same side of AB. A circle S is drawn touching internally S₁ and externally S₂ and S₃. If m is the area of the circle S and n is the area of semi-circle S₁, then which one of the following is correct?",
    options: ["9m = 2n", "9m = 4n", "3m = 2n", "7m = 3n"],
    answer: 0
  },
  {
    id: 43,
    question: "Let (x-a)(x-b)/((x-ma)(x-mb)) = (x+a)(x+b)/((x+ma)(x+mb)); m, a, b > 0. What is (x²+ab)/(x²+m²ab) equal to?",
    options: ["-1/m²", "1/m²", "2/m", "1/m"],
    answer: 3
  },
  {
    id: 44,
    question: "Let (x-a)(x-b)/((x-ma)(x-mb)) = (x+a)(x+b)/((x+ma)(x+mb)); m, a, b > 0. What is x equal to?",
    options: ["±√(mab)", "±√(ab)", "±√(2mab)", "±√(2ab)"],
    answer: 0
  },
  {
    id: 45,
    question: "The total monthly electricity bill for a house consists of the sum of two parts, one part is proportional to number of rooms and the other part is proportional to number of units consumed. ₹ 400 is the monthly electricity bill for a house with 8 rooms and consuming 240 units and ₹ 320 is the monthly electricity bill for a house with 6 rooms and consuming 200 units. What is the monthly electricity bill for a house with m rooms and consuming n units?",
    options: ["₹(40m + n)", "₹(20m + n)", "₹(40m + n)/2", "₹(30m + n)/2"],
    answer: 1
  },
  {
    id: 46,
    question: "The total monthly electricity bill for a house consists of the sum of two parts, one part is proportional to number of rooms and the other part is proportional to number of units consumed. ₹ 400 is the monthly electricity bill for a house with 8 rooms and consuming 240 units and ₹ 320 is the monthly electricity bill for a house with 6 rooms and consuming 200 units. What is the monthly electricity bill for a house with 7 rooms consuming 300 units?",
    options: ["₹ 500", "₹ 440", "₹ 340", "₹ 300"],
    answer: 1
  },
  {
    id: 47,
    question: "A grouped frequency distribution is given below: 2050-2550 (5 workers), 2550-3050 (10 workers), 3050-3550 (k workers), 3550-4050 (8 workers), 4050-4550 (2 workers), 4550-5050 (10 workers). If average weekly wages earned by a worker is ₹ 3,520, then what is the value of k?",
    options: ["10", "12", "15", "20"],
    answer: 2
  },
  {
    id: 48,
    question: "A grouped frequency distribution is given below: 2050-2550 (5 workers), 2550-3050 (10 workers), 3050-3550 (15 workers), 3550-4050 (8 workers), 4050-4550 (2 workers), 4550-5050 (10 workers). What is the median (approximate value) of the distribution?",
    options: ["₹ 3,263", "₹ 3,383", "₹ 3,413", "₹ 3,483"],
    answer: 1
  },
  {
    id: 49,
    question: "A quadratic equation is given by (a+b+c)x² - (2a+2b)x + (a+b-c) = 0; where a, b and c are real and distinct. What are the roots of the equation?",
    options: ["1, (a+b-c)/(a+b+c)", "1, (a-b+c)/(a+b+c)", "-1, (-a-b+c)/(a+b+c)", "-1, (a+b-c)/(a+b+c)"],
    answer: 0
  },
  {
    id: 50,
    question: "A quadratic equation is given by (a+b+c)x² - (2a+2b)x + (a+b-c) = 0; where a, b and c are real and distinct. Consider the following statements: 1. One of the roots of the equation is always less than 1 if a, b and c are all positive. 2. One of the roots of the equation is always negative if a, b and c are all negative. Which of the statements given above is/are correct?",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 0
  },
  {
    id: 51,
    question: "What is the radius of the sphere passing through the corners of the cuboid with edges 8 cm, 12 cm and 24 cm?",
    options: ["10.5 cm", "14 cm", "21 cm", "28 cm"],
    answer: 1
  },
  {
    id: 52,
    question: "A lamp shade is in the shape of a part of a cone and its top and bottom ends are circles whose circumferences are respectively 30 cm and 40 cm. The perpendicular distance between the ends is 6 cm. If the cone were to be completed, then how far would its vertex be from the top end?",
    options: ["20 cm", "18 cm", "12 cm", "9 cm"],
    answer: 1
  },
  {
    id: 53,
    question: "A sum of money at 20% rate of compound interest per annum becomes more than 100 times in n years. What is the least value of n? (Use log10 2 = 0.301, log10 3 = 0.477)",
    options: ["23", "24", "25", "26"],
    answer: 3
  },
  {
    id: 54,
    question: "The corners of an equilateral triangular plate were cut in such a manner that it forms a regular hexagonal plate. What is the ratio of the area of the triangular plate to the area of the hexagonal plate?",
    options: ["2:1", "3:2", "4:3", "5:3"],
    answer: 1
  },
  {
    id: 55,
    question: "Two equal arcs of different circles C1 and C2 subtend angles of 60° and 75° respectively, at the centres. What is the ratio of the radius of C1 to the radius of C2?",
    options: ["4:5", "5:4", "1:1", "3:2"],
    answer: 1
  },
  {
    id: 56,
    question: "ABC is a triangle with sides AB = 41 cm, BC = 28 cm and CA = 15 cm. If D, E and F are the mid-points of AB, BC and CA respectively, then what is the area of the triangle DEF?",
    options: ["63 square cm", "45 square cm", "31.5 square cm", "22.5 square cm"],
    answer: 2
  },
  {
    id: 57,
    question: "A triangle has sides 13 cm, 14 cm and 15 cm long. What is the length of the smallest altitude of the triangle?",
    options: ["11 cm", "11.2 cm", "12 cm", "12.2 cm"],
    answer: 1
  },
  {
    id: 58,
    question: "The circumference of a circle exceeds the diameter by 16.8 cm. What is the diameter of the circle? (Take π = 22/7)",
    options: ["6.24 cm", "6.42 cm", "7.64 cm", "7.84 cm"],
    answer: 3
  },
  {
    id: 59,
    question: "The hypotenuse AC of a right-angled ABC is 3√5 cm. If AB is doubled and BC is tripled such that ABC remains a right-angled triangle, the hypotenuse becomes 15 cm. What is AB + BC equal to?",
    options: ["10 cm", "9 cm", "2√5 cm", "8 cm"],
    answer: 1
  },
  {
    id: 60,
    question: "What is the area of the region between two concentric circles if the chord of the outer circle of length 14 cm is a tangent of the inner circle? (Take π = 22/7)",
    options: ["125 square cm", "132 square cm", "144 square cm", "154 square cm"],
    answer: 3
  },
  {
    id: 61,
    question: "A pendulum swings through an angle of 9° and its end describes an arc of length 14.3 cm. What is the length of the pendulum? (Take π = 22/7)",
    options: ["88 cm", "91 cm", "95 cm", "98 cm"],
    answer: 1
  },
  {
    id: 62,
    question: "The arch of a bridge is in the form of an arc of a circle. If the span of the bridge is 40 m and height in the middle is 8 m, then what is the radius of curvature of the bridge?",
    options: ["25 m", "27 m", "29 m", "31 m"],
    answer: 2
  },
  {
    id: 63,
    question: "If a, b and c are the sides of a right-angled triangle, where a > b > c, then what is the value of the expression (a+b+c)(a+b-c)(a-b+c)(a-b-c)?",
    options: ["4b²c²", "-4b²c²", "-2a²b²", "-4a²b²"],
    answer: 1
  },
  {
    id: 64,
    question: "The cube root of x varies inversely as the square root of y. x = 8 when y = 3. What is the value of x when y = ∛3?",
    options: ["18", "21", "24", "27"],
    answer: 2
  },
  {
    id: 65,
    question: "Three solid lead spheres of diameters 6 cm, 8 cm and 10 cm are melted together and recast as a solid sphere. What is the percentage diminution of the surface area as compared to the sum of the surface areas of the three spheres?",
    options: ["25%", "26%", "27%", "28%"],
    answer: 3
  },
  {
    id: 66,
    question: "A solid sphere of radius 3 cm is melted to form a hollow cylinder of height 4 cm and external diameter 10 cm. What is the thickness of the cylinder?",
    options: ["0.42 cm", "0.46 cm", "0.50 cm", "1.00 cm"],
    answer: 3
  },
  {
    id: 67,
    question: "Three glasses P, Q and R have capacities in the ratio 1:2:3. All these glasses are completely filled with mixtures of milk and water. The ratio of milk to water in P is 1:2, in Q it is 2:3 and in R it is 3:1. If the content of all three glasses are put into a bigger container, what will be the ratio of milk to water in the container?",
    options: ["203: 117", "203: 157", "172: 91", "165: 88"],
    answer: 1
  },
  {
    id: 68,
    question: "What is the LCM of x⁴+x²y²+y⁴, x³+y³, x³-y³?",
    options: ["(x²-y²)(x⁴+x²y²+y⁴)²", "(x²-y²)(x⁴+2x²y²+y⁴)", "(x⁶-y⁶)", "(x⁶+y⁶)"],
    answer: 2
  },
  {
    id: 69,
    question: "What is (x²-y²-z²-2yz)/(x²+y²-z²+2xy) + (x²-y²-z²-2yz)/(x²-y²+z²-2xz) equal to?",
    options: ["x/(x+y-z)", "(y+z)/(x+y-z)", "2x/(x+y-z)", "(2y+2z)/(x+y-z)"],
    answer: 2
  },
  {
    id: 70,
    question: "If tan A + cot A = 2, where 0 < A < 90°, then what is the value of tan²A + tan³A + tan⁴A + ... + tanⁿA?",
    options: ["1", "n-2", "n-1", "n"],
    answer: 2
  },
  {
    id: 71,
    question: "Which of the following is/are identity/identities? 1. (sin³θ+cos³θ)/(sin θ+cos θ) + sin θ cos θ = 1; 2. 1-sin⁶θ = cos²θ(cos⁴θ+3sin²θ). Select the correct answer using the code given below:",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 72,
    question: "If 7 sin⁴θ + 9 cos⁴θ + 42 sin²θ = 16, 0 < θ < π/2, then what is tan θ equal to?",
    options: ["1", "√2", "√3", "1/√3"],
    answer: 3
  },
  {
    id: 73,
    question: "An isosceles triangle has its base length 2a and its height is h. On each side of the triangle a square is drawn external to the triangle. What is the area of the figure thus formed?",
    options: ["6a² + 2h² + 2ah", "6a² + 2h² + ah", "4a² + 2h² + ah", "6a² + h² + ah"],
    answer: 0
  },
  {
    id: 74,
    question: "If p = a²/((b-a)(c-a)), q = b²/((c-b)(a-b)), r = c²/((a-c)(b-c)), then what is (p+q+r)² equal to?",
    options: ["9", "4", "1", "0"],
    answer: 2
  },
  {
    id: 75,
    question: "Which one of the following is a factor of a²-b²-c²+2bc+a+b-c?",
    options: ["a+b+c+1", "a-b-c+1", "a+b+c-1", "a-b+c+1"],
    answer: 3
  },
  {
    id: 76,
    question: "Let α and β be the roots of the equation 1/(x+a+b) = 1/x + 1/a + 1/b; a ≠ 0, b ≠ 0, x ≠ 0. Which one of the following is a quadratic equation whose roots are α² and β²?",
    options: ["x²+(a²+b²)x+a²b²=0", "x²-(a²+b²)x+a²b²=0", "x²-(a²+b²)x-a²b²=0", "x²+(a²+b²)x-a²b²=0"],
    answer: 1
  },
  {
    id: 77,
    question: "If x = 6/(7 - 6/(7 - 6/(7 - x))); x > 1, then what is the value of x² - 3x + 2 equal to?",
    options: ["0", "1", "18", "20"],
    answer: 3
  },
  {
    id: 78,
    question: "A train completely overtakes two persons, walking in the same direction with speeds 3 km/hr and 4 km/hr in 9 seconds and 75/8 seconds respectively. What is the length of the train?",
    options: ["60 m", "62.5 m", "55 m", "67.5 m"],
    answer: 1
  },
  {
    id: 79,
    question: "A person bought an article and sold it at a profit of 20%. Had he bought it at 20% less, what would have been the profit percentage if the selling price had been the same?",
    options: ["25%", "40%", "50%", "60%"],
    answer: 2
  },
  {
    id: 80,
    question: "If 2s = a+b+c, then what is s²+(s-a)(s-b)+(s-b)(s-c)+(s-c)(s-a) equal to?",
    options: ["(a+b+c)²", "ab+bc+ca", "2(ab+bc+ca)", "3(ab+bc+ca)"],
    answer: 1
  },
  {
    id: 81,
    question: "A sphere of radius 5 cm is dropped in a right circular cylindrical vessel partly filled with water. The radius of the cylindrical vessel is 10 cm. If the sphere is completely submerged in water, by how much will the level of water rise in the cylindrical vessel?",
    options: ["5/3 cm", "5/2 cm", "1 cm", "5/6 cm"],
    answer: 0
  },
  {
    id: 82,
    question: "Consider the following statements: 1. The angle in a sector greater than a semi-circle is less than a right angle. 2. If two sides of a pair of opposite sides of a cyclic quadrilateral are equal, then its diagonals are also equal. Which of the statements given above is/are correct?",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 83,
    question: "If a, b, c, x, y, z are real numbers such that (a+b+c)² - 3(ab+bc+ca) + 3(x²+y²+z²) = 0, then which one of the following is correct?",
    options: ["a=b=c, x=y=z ≠ 0", "a=b=c=0, x=y=z=1", "a=b=c, x=y=z=0", "a ≠ b ≠ c, x=y=z=0"],
    answer: 2
  },
  {
    id: 84,
    question: "In a triangle ABC, angle B = 90° and p is the length of the perpendicular from B to AC. If BC = 10 cm and AC = 12 cm, then what is the value of p?",
    options: ["5√11 / 3", "10√11 / 3", "40 / √61", "12/25"],
    answer: 0
  },
  {
    id: 85,
    question: "The mean of p, q, r, s and t is 280. If the mean of p, r and t is 240, what is the mean of q and s?",
    options: ["310", "320", "330", "340"],
    answer: 3
  },
  {
    id: 86,
    question: "A, B, C, D, E, F and G are cousins. D is thrice as old as A. Further, C is as many years younger to B, as G to E and E to D. The average age of D and G is 16 years; the average age of A and E is 11 years; the average age of B and C is also 11 years. B and C have equal weight. A's weight is 10 kg less than that of B; D is 4 kg heavier than E; E is 4 kg heavier than F; F is 4 kg heavier than G. Further, D has age-weight ratio of 9: 20, where age is in years and weight in kg; A has age-weight ratio of 2: 5. Moreover, none of them is more than 40 kg. What is D's age (in years)?",
    options: ["15", "16", "17", "18"],
    answer: 3
  },
  {
    id: 87,
    question: "What is the average age (in years) of B, C, D, E and G? (Refer to cousins data)",
    options: ["12", "13", "14", "15"],
    answer: 2
  },
  {
    id: 88,
    question: "What is the difference between the weights (in kg) of G and C? (Refer to cousins data)",
    options: ["4", "3", "2", "1"],
    answer: 0
  },
  {
    id: 89,
    question: "What is the average weight (in kg) of A, B, C, D, E, F and G? (Refer to cousins data)",
    options: ["201/7", "197/7", "30", "32"],
    answer: 0
  },
  {
    id: 90,
    question: "Consider the following statements: 1. The age of F cannot be determined due to insufficient data. 2. The average weight of D and F is equal to weight of E. 3. The weight difference is maximum for D and A. Which of the statements given above are correct? (Refer to cousins data)",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3
  },
  {
    id: 91,
    question: "Question: Is m > n if m, n are real numbers? Statement-I: m = (1-p)(p²+p+1) and n = (p+1)(p²-p+1). Statement-II: m = pn.",
    options: ["(a) Answered by one statement alone", "(b) Answered by either statement alone", "(c) Answered by both together", "(d) Cannot be answered"],
    answer: 0
  },
  {
    id: 92,
    question: "Question: What is the other root of the quadratic equation with real coefficients if one of the roots is (-4-√10)/2 ? Statement-I: The product of the roots is -3/2(3+√10). Statement-II: The sum of roots of quadratic equation is -1.",
    options: ["(a) Answered by one statement alone", "(b) Answered by either statement alone", "(c) Answered by both together", "(d) Cannot be answered"],
    answer: 1
  },
  {
    id: 93,
    question: "Question: What is the 3-digit number which is divisible by 10? Statement-I: If the digits in hundred's place and ten's place of the number are interchanged, the resulting number is diminished by 180. Statement-II: If the digit in hundred's place is halved and digit in ten's place and unit place of the number are interchanged, the resulting number is diminished by 336.",
    options: ["(a) Answered by one statement alone", "(b) Answered by either statement alone", "(c) Answered by both together", "(d) Cannot be answered"],
    answer: 2
  },
  {
    id: 94,
    question: "Question: Are x, y, z equal, where x, y, z are real numbers? Statement-I: x²+y²+z²-xy-yz-zx = 0. Statement-II: x³+y³+z³-3xyz = 0.",
    options: ["(a) Answered by one statement alone", "(b) Answered by either statement alone", "(c) Answered by both together", "(d) Cannot be answered"],
    answer: 0
  },
  {
    id: 95,
    question: "Question: What is the ratio x:y:z equal to if x, y, z ≠ 0? Statement-I: (x+z)/y = z/x. Statement-II: (z-y)/x = x/z.",
    options: ["(a) Answered by one statement alone", "(b) Answered by either statement alone", "(c) Answered by both together", "(d) Cannot be answered"],
    answer: 2
  },
  {
    id: 96,
    question: "Question: What is the sum of two natural numbers? Statement-I: LCM of the two numbers is 144. Statement-II: One of the numbers is 72.",
    options: ["(a) Answered by one statement alone", "(b) Answered by either statement alone", "(c) Answered by both together", "(d) Cannot be answered"],
    answer: 3
  },
  {
    id: 97,
    question: "Question: Is average of the largest and the smallest of 4 given numbers greater than the average of the 4 numbers? Statement-I: The difference between the largest and the second largest numbers is less than the difference between the second smallest and the smallest of the numbers. Statement-II: The difference between the largest and the smallest numbers is greater than the difference between the second largest and the second smallest of the numbers.",
    options: ["(a) Answered by one statement alone", "(b) Answered by either statement alone", "(c) Answered by both together", "(d) Cannot be answered"],
    answer: 0
  },
  {
    id: 98,
    question: "Question: Is (a-b+c) > (a+b-c), where a, b and c are real numbers? Statement-I: b is negative. Statement-II: c is negative.",
    options: ["(a) Answered by one statement alone", "(b) Answered by either statement alone", "(c) Answered by both together", "(d) Cannot be answered"],
    answer: 3
  },
  {
    id: 99,
    question: "Question: What is the cost of 15 pens, 21 pencils and 18 note books? Statement-I: The cost of 7 pens, 6 pencils and 5 note books is ₹ 200. Statement-II: The cost of 3 pens, 8 pencils and 7 note books is ₹ 210.",
    options: ["(a) Answered by one statement alone", "(b) Answered by either statement alone", "(c) Answered by both together", "(d) Cannot be answered"],
    answer: 2
  },
  {
    id: 100,
    question: "Question: What is the area of the triangle inscribed in a semi-circle with the diameter as the base? Statement-I: The diameter of semi-circle is 20 cm. Statement-II: Two shorter sides of the triangle are 12 cm and 16 cm.",
    options: ["(a) Answered by one statement alone", "(b) Answered by either statement alone", "(c) Answered by both together", "(d) Cannot be answered"],
    answer: 1
  }
    ],
  },
  {
    id: 5,
    title: "Mock Test 5",
    topic: "Mix Questions",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    questions: [
      {
    id: 1,
    question: "If p+q+r=0, then what is z^(p²/qr) × z^(q²/rp) × z^(r²/pq) equal to?",
    options: ["1", "z", "z²", "z³"],
    answer: 3
  },
  {
    id: 2,
    question: "What is the value of k for which (k²-5k+4)x² + (k²-3k-4)x + (k²-4k)=0 is an identity?",
    options: ["-2", "-1", "1", "4"],
    answer: 3
  },
  {
    id: 3,
    question: "If a²/(b²+c²) = b²/(c²+a²) = c²/(a²+b²), then what is the value of a⁴+b⁴+c⁴ equal to?",
    options: ["a²b² + b²c² + c²a²", "2(a²b² + b²c² + c²a²)", "3(a²b² + b²c² + c²a²)", "4(a²b² + b²c² + c²a²)"],
    answer: 0
  },
  {
    id: 4,
    question: "If 1/x = 1/p + 1/q, then what is [pq/(p²-q²)] × [(x+p)/(x-p) - (x+q)/(x-q)] equal to?",
    options: ["-2", "-1", "1", "2"],
    answer: 3
  },
  {
    id: 5,
    question: "Let P = 5⁵ × 15¹⁵ × 25²⁵ × 35³⁵ and Q = 10¹⁰ × 20²⁰ × 30³⁰ × 40⁴⁰. What is the number of consecutive zeros at the end of the sum (P+Q)?",
    options: ["100", "65", "50", "Zero"],
    answer: 3
  },
  {
    id: 6,
    question: "If (x-5) is the HCF of x²-x-p and x²-qx-10, then what is the value of (p+q)?",
    options: ["-23", "-17", "17", "23"],
    answer: 3
  },
  {
    id: 7,
    question: "The LCM and HCF of two polynomials p(x) and q(x) are (x+a)(x³-a³) and (x²-ax+a²), respectively. If p(x) = x⁴+a²x²+a⁴, then what is q(x) equal to?",
    options: ["x⁴-2a²x²+a⁴", "x⁴+2a²x²+a⁴", "x²-a²", "x⁴-a²x²+a⁴"],
    answer: 2
  },
  {
    id: 8,
    question: "Which of the following expressions can divide both the polynomials x³+2x²-5x+2 and x³+4x²+x-6 exactly? I. x-1, II. x+1, III. x+2",
    options: ["I and II only", "II and III only", "I and III only", "I only"],
    answer: 3
  },
  {
    id: 9,
    question: "Eight men and 24 women can finish a piece of work in one day while 12 men and 18 women can also finish it in one day. What is the time taken by 24 men and 72 women to finish the work?",
    options: ["1/3 of a day", "2/3 of a day", "3 days", "9/2 days"],
    answer: 0
  },
  {
    id: 10,
    question: "For what integral value of k, the system of equations kx-5y+6=0 and 4(k-1)y-12x+3=0 has no solution?",
    options: ["4", "3", "1", "No such value exists"],
    answer: 3
  },
  {
    id: 11,
    question: "Seven times a two-digit positive number is equal to four times the number obtained by reversing the order of the digits. How many such two-digit numbers are there?",
    options: ["1", "4", "6", "8"],
    answer: 1
  },
  {
    id: 12,
    question: "In what duration of time will ₹3300 become ₹3399 at 12% per annum interest compounded quarterly?",
    options: ["3 months", "6 months", "9 months", "1 year"],
    answer: 0
  },
  {
    id: 13,
    question: "If x varies directly as y, then which of the following is/are correct? I. (x²+y²) varies directly as y². II. (x³/y⁴) varies directly as y.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 14,
    question: "X can do a piece of work in 4 days and Y can do the same piece of work in 6 days. Which of the following statements is/are correct? I. If X and Y work alternately starting with X, then the work will be finished on the fifth day. II. If X and Y work alternately starting with Y, then the work will be finished in less than 5 days.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 15,
    question: "12 men working 8 hours a day can completely build a wall of length 100 m, breadth 20 cm and height 5 m in 10 days. How many days will 16 men working 10 hours a day require to build a wall of length 200 m, breadth 60 cm and height 5 m?",
    options: ["18", "24", "27", "36"],
    answer: 3
  },
  {
    id: 16,
    question: "A train P starts from station X for station Y and another train Q starts from station Y for station X at the same time. After passing each other, P takes 4 hours to reach Y and Q takes 1 hour to reach X. If the average speed of P is 60 km/h then what is the average speed of Q?",
    options: ["72 km/h", "80 km/h", "96 km/h", "120 km/h"],
    answer: 3
  },
  {
    id: 17,
    question: "Without stoppages, a train travels at an average speed of 60 km/h and with stoppages it covers the same distance at an average speed of 48 km/h. How many minutes per hour does the train stop?",
    options: ["10 minutes", "12 minutes", "15 minutes", "20 minutes"],
    answer: 1
  },
  {
    id: 18,
    question: "A person goes downstream at x km/h and upstream at y km/h by the same boat. What is the ratio of speed of boat in still water to speed of water?",
    options: ["x/y", "y/x", "(x+y)/(x-y)", "(x-y)/(x+y)"],
    answer: 2
  },
  {
    id: 19,
    question: "Let Q = x²+bx+c. If the sum of the roots is equal to product of the roots of the equation Q=0, then which of the following statements is/are correct? I. Q can be a perfect square. II. Q is positive for all real values of x.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 20,
    question: "The ratio of the present age of X to that of Y is 4: 5. k (less than 10) years ago, this ratio was 1:2. How many values of k are possible if the ages are expressed in complete years?",
    options: ["1", "2", "3", "More than 3"],
    answer: 2
  },
  {
    id: 21,
    question: "27²⁷ - 9⁴⁰ - 3⁷⁹ is divisible by how many natural numbers less than 10?",
    options: ["1", "2", "3", "4 (More than 3)"],
    answer: 3
  },
  {
    id: 22,
    question: "If the HCF of p and q (p>q) is G, then which of the following statements is/are correct? I. HCF of p and (p+q) is G. II. HCF of p, (p-q) is G.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 23,
    question: "The HCF and LCM of two numbers p and q are 44 and 4620 respectively. When p is divided by 55, the quotient is 4 and remainder is 0. What is the value of q?",
    options: ["770", "924", "1155", "2310"],
    answer: 1
  },
  {
    id: 24,
    question: "Let N be the greatest number that will divide 600, 631 and 724, leaving the same remainder. What is the value of N?",
    options: ["41", "37", "33", "31"],
    answer: 3
  },
  {
    id: 25,
    question: "What is the LCM of 3.6, 0.009, 0.27?",
    options: ["5.4", "10.8", "16.2", "21.6"],
    answer: 0
  },
  {
    id: 26,
    question: "What is the greatest possible speed at which a person can walk 13.3 km and 20.9 km so that the time (in hours) required in each case is a whole number?",
    options: ["1.7 km/h", "1.9 km/h", "2.1 km/h", "2.3 km/h"],
    answer: 1
  },
  {
    id: 27,
    question: "What is the sum of all the divisors of 256?",
    options: ["511", "510", "256", "255"],
    answer: 0
  },
  {
    id: 28,
    question: "Consider the following statements: I. Two consecutive natural numbers are always co-prime. II. If m and n are relatively prime, then m×n is always even. Which of the statements given above is/are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 29,
    question: "If log₁₀(80)=p, log₁₀(45)=q and log₁₀(216)=r then what is log₁₀(384) equal to?",
    options: ["p+q+r", "p-q+r", "p-q-r", "p+q-r"],
    answer: 1
  },
  {
    id: 30,
    question: "What is the digit in the unit place of the number 1¹ × 3³ × 5⁵ × 7⁷ × 9⁹?",
    options: ["1", "3", "5", "7"],
    answer: 2
  },
  {
    id: 31,
    question: "Let P = N², where N is an odd integer. What is the remainder when P is divided by 8?",
    options: ["1", "3", "5", "Cannot be determined due to insufficient data"],
    answer: 0
  },
  {
    id: 32,
    question: "A reduction of 10% in the price of sugar enables a person to buy 6.2 kg more for ₹2790. What is the reduced price per kilogram?",
    options: ["₹50", "₹48", "₹45", "₹42"],
    answer: 2
  },
  {
    id: 33,
    question: "A single discount which is equivalent to a series of discounts p%, p/2%, p/4% is 31.6%. What is the value of p?",
    options: ["24%", "20%", "18%", "16%"],
    answer: 1
  },
  {
    id: 34,
    question: "A locomotive engine can go 40 km/hr. Its speed gets reduced by a quantity that varies directly as the square root of the number of wagons attached. It is known that its speed becomes 16 km/hr if 36 wagons are attached. What is the smallest number of wagons with which the engine is unable to move?",
    options: ["100", "81", "64", "49"],
    answer: 0
  },
  {
    id: 35,
    question: "Two numbers P and Q are such that P:Q = x:y. If 1 is added to both the numbers, the ratio becomes 7:10. If 3 is added to both the numbers, the ratio becomes 3:4. What is (x+y):(x-y) equal to?",
    options: ["-5", "-3", "3", "Cannot be determined due to insufficient data"],
    answer: 0
  },
  {
    id: 36,
    question: "ABC is a triangle right-angled at C. A semicircle is drawn on AB as diameter. Let P be any point on AC produced such that AP=AB=10 cm. Further, B and P are joined. If BC=8 cm, then what is BP equal to?",
    options: ["4√5 cm", "9 cm", "10 cm", "5√5 cm"],
    answer: 0
  },
  {
    id: 37,
    question: "All possible groups of 3 distinct numbers from among A, B, C, D and E are formed. If the aggregate of sums of numbers of each group is 120, then what is the arithmetic mean of A, B, C, D and E?",
    options: ["4", "5", "10", "20"],
    answer: 0
  },
  {
    id: 38,
    question: "The arithmetic mean of 100 observations is 50. If 10 is added to each observation then what will be the new arithmetic mean?",
    options: ["50", "55", "60", "65"],
    answer: 2
  },
  {
    id: 39,
    question: "The sum of the deviations of a set of n numbers x₁, x₂, x₃ ..., xₙ measured from 15 is -90 and the sum of the deviations of the same numbers measured from -3 is 54. What is the arithmetic mean?",
    options: ["3.25", "3.50", "3.75", "4.25"],
    answer: 2
  },
  {
    id: 40,
    question: "The numbers 59, 53, 51, 43, 36, (8x+1), (x²+1), 13, 12, 9, 7, 3 are written in descending order and their median is 25. What is/are the values of x?",
    options: ["-12 only", "4 only", "-12, 4", "12, -4"],
    answer: 2
  },
  {
    id: 41,
    question: "If cosθ/(1-sinθ) + cosθ/(1+sinθ) = 4, then which one of the following is a value of (tan²θ + cot²θ)?",
    options: ["5/3", "10/3", "4", "5"],
    answer: 1
  },
  {
    id: 42,
    question: "For 0<θ<π/2, consider the following: I. (tan⁴θ+tan⁶θ)(cot⁴θ+cot⁶θ) = sec²θ csc²θ. II. (tanθ+sinθ)/(tanθ-sinθ) = cot²θ(secθ+1)². Which of the above is/are identities?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 43,
    question: "If 3 sinθ + 4 cosθ = 5 then what is a value of 4 tanθ + 3 cotθ?",
    options: ["7", "8", "9", "10"],
    answer: 0
  },
  {
    id: 44,
    question: "At a point on level ground, the tangent of the angle of elevation of the top of a tower is found to be 5/6. On walking 70 m towards the tower, the tangent of the angle of elevation of the top of the tower is found to be 9/8. What is the height of the tower?",
    options: ["225 m", "270 m", "300 m", "330 m"],
    answer: 0
  },
  {
    id: 45,
    question: "Two persons are on diametrically opposite sides of a tower. They measure the angles of elevation of the top of the tower as 30° and 60° respectively. If the height of the tower is 100 m, what is the approximate distance between the two persons?",
    options: ["220 m", "225 m", "230 m", "235 m"],
    answer: 2
  },
  {
    id: 46,
    question: "In a cyclic quadrilateral ABCD, the diagonal AC bisects the angle C. Which of the following statements is/are correct? I. ∠ABD = ∠ADB. II. The diagonal BD is parallel to the tangent of the circle at A.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 47,
    question: "Let x be the length of a diagonal of a face of a cube and y be the length of a diagonal of the cube. If x+y = (5+2√6) units, then what is the total surface area of the cube?",
    options: ["6(x+y)", "6xy", "3(x+y)", "3xy"],
    answer: 0
  },
  {
    id: 48,
    question: "ABC is a triangle in which AB=AC and D is any point on BC. Which of the following statements is/are correct? I. AB² - AD² = CD × BD. II. BC² + BD² - DC² = 2BD × BC.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 49,
    question: "ABC is a triangle right-angled at B with sides BC=a, CA=b and AB=c. Let p be the length of the perpendicular from B to AC. Which of the following statements is/are correct? I. p = ac / √(a²+c²). II. pb = ac.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 50,
    question: "ABC is an equilateral triangle. Let PQRS be a square inscribed in it such that P is on AB and Q is on AC. Which of the following is/are correct? I. AP:PB = 4:3. II. √3 AB = (2+√3)PQ.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 1
  },
  {
    id: 51,
    question: "The perimeter of a right-angled isosceles triangle is 20 units. If α is the area of the triangle, then",
    options: ["15 < α < 16", "16 < α < 17", "17 < α < 18", "18 < α < 19"],
    answer: 2
  },
  {
    id: 52,
    question: "Let O be the centre of a circle. Let A, B and C lie on the circle such that ∠ABC = 153°. What is the value of ∠AOC?",
    options: ["54°", "52°", "39°", "27°"],
    answer: 0
  },
  {
    id: 53,
    question: "In a quadrilateral ABCD, the diagonals intersect at O. Let the area of the triangle ABD be p. If AO:OC = m:n, then what is the area of the triangle BCD?",
    options: ["np/m", "mp/n", "n²p/m²", "m²p/n²"],
    answer: 0
  },
  {
    id: 54,
    question: "Let ABCD be a parallelogram and E be the midpoint of BC. The diagonal BD and line segment AE intersects at F. If BF=2.4 cm, then what is BD equal to?",
    options: ["6.0 cm", "6.4 cm", "7.2 cm", "8.4 cm"],
    answer: 2
  },
  {
    id: 55,
    question: "ABC is a triangle right-angled at C. Let P be the midpoint of BC. If AP = 4√13 cm and AB = 20 cm, then what is the perimeter of the triangle ABC?",
    options: ["40 cm", "48 cm", "50 cm", "60 cm"],
    answer: 1
  },
  {
    id: 56,
    question: "ABC is a triangle right-angled at B. Points M and N trisect BC. If AM = 6 cm and AN = 9 cm, then what is AC equal to?",
    options: ["4√39 cm", "2√39 cm", "24 cm", "20 cm"],
    answer: 1
  },
  {
    id: 57,
    question: "ABC is a triangle right-angled at B. If AC = (p+q)/2 and BC = (p-q)/2, then which of the following statements is/are correct? I. The value of AB is equal to the geometric mean of p and q. II. The perimeter of the triangle is p(q+1).",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 58,
    question: "A sphere of diameter 14 cm is dropped into a cylindrical vessel partly filled with water. The radius of the vessel is 14 cm. If the sphere is completely submerged in water, then how much will the level of water rise?",
    options: ["7/3 cm", "8/3 cm", "14/3 cm", "16/3 cm"],
    answer: 0
  },
  {
    id: 59,
    question: "ABCD is a quadrilateral with sides AB=9 cm, BC=40 cm, CD=28 cm and DA=15 cm and one of the diagonals AC=41 cm. Which of the following statements is/are correct? I. The vertices A, B, C and D of the quadrilateral lie on a circle. II. The area of triangle ACD is 126 cm².",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 1
  },
  {
    id: 60,
    question: "The minute hand of a clock is 15 cm long and sweeps an area of 15π cm² on the dial of the clock. How much angle does it describe during this period?",
    options: ["12°", "18°", "24°", "30°"],
    answer: 2
  },
  {
    id: 61,
    question: "The diameter of a copper solid sphere is 6 cm. The sphere is melted and recast into a wire. If the diameter of the wire is 0.5 cm, then what is the length of the wire?",
    options: ["5.24 m", "5.36 m", "5.76 m", "5.96 m"],
    answer: 2
  },
  {
    id: 62,
    question: "A square and a rectangle have the same perimeter p and their areas differ by q units. What is the square of the difference between the length and breadth of the rectangle?",
    options: ["1.5q", "2q", "2.5q", "4q"],
    answer: 3
  },
  {
    id: 63,
    question: "A triangle PQR is inscribed in a circle with its centre at O. A tangent PT is drawn at P such that ∠QPT=36°. What is ∠POQ equal to?",
    options: ["36°", "54°", "72°", "108°"],
    answer: 2
  },
  {
    id: 64,
    question: "ABCD is a cyclic quadrilateral. AB and DC are produced to meet at P. Which of the following statements is/are correct? I. ΔPAD is similar to ΔPBC. II. ∠PAD + ∠PDA = ∠PBC + ∠PCB.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 65,
    question: "Let O be the centre of a circle. Let the chords AB=10 cm and CD=24 cm be two parallel chords of the circle. The two chords are on opposite side of the centre and the distance between them is 17 cm. Let P be the midpoint of AB and Q be the midpoint of CD. Further, the points O and A, the points O and C, the points A and C are joined. Which of the statements given below is/are correct? I. Area of triangle OAP is equal to area of triangle OCQ. II. Area of triangle OAC is equal to 102 cm².",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 66,
    question: "A metallic sheet of rectangular shape is 48 cm × 36 cm. From each corner a square of side x cm is cut off and an open box is made of the remaining sheet. If the box holds 5.12 litre of water, then what is the value of x?",
    options: ["6 cm", "7.5 cm", "8 cm", "8.5 cm"],
    answer: 2
  },
  {
    id: 67,
    question: "Two triangles ABC right-angled at A and DBC right-angled at D are drawn such that AC and DB intersect at P. If AP=x, PC=y and BP=z, then what is (AC+BD) equal to?",
    options: ["(xy+yz+zx)/z", "(xy+yz+zx+z²)/z", "(xy+yz+zx+y²)/y", "(xy+yz+zx+x²)/x"],
    answer: 3
  },
  {
    id: 68,
    question: "In a triangle ABC, AB=18 cm, BC=22 cm and AC=15 cm. The bisector of ∠BAC intersects BC at D. What is (BD × DC) equal to?",
    options: ["121 cm²", "120 cm²", "117 cm²", "96 cm²"],
    answer: 1
  },
  {
    id: 69,
    question: "The volume of a cube is 8 cm³ and is equal to the volume of a cuboid of length x, breadth y and height z, where x, y and z are natural numbers (x > y > z). Let n be the number of such cuboids with different dimensions. What is the value of n?",
    options: ["1", "2", "3", "More than 3"],
    answer: 0
  },
  {
    id: 70,
    question: "Let x, y, z (all prime) be the length, breadth and height respectively of a cuboid with x > y > z. The volume of the cuboid is 30k³ cubic units, where k is a natural number. What is the total surface area of the cuboid?",
    options: ["60 square units", "62 square units", "64 square units", "Cannot be determined due to insufficient data"],
    answer: 1
  },
  {
    id: 71,
    question: "A circle is inscribed in the equilateral triangle Δ. What is the radius of the circle? Statement-I: Area of Δ is equal to 16√3 cm². Statement-II: Perimeter of Δ is 24 cm.",
    options: ["The Question can be answered by using one of the statements alone, but cannot be answered using the other statement alone", "The Question can be answered by using either Statement alone", "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone", "The Question cannot be answered even by using both the Statements together"],
    answer: 1
  },
  {
    id: 72,
    question: "ABCD is a quadrilateral in which AD = BC. What is ∠ABC + ∠ADC equal to? Statement-I: AB is parallel to DC. Statement-II: AD is not parallel to BC.",
    options: ["The Question can be answered by using one of the statements alone, but cannot be answered using the other statement alone", "The Question can be answered by using either Statement alone", "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone", "The Question cannot be answered even by using both the Statements together"],
    answer: 0
  },
  {
    id: 73,
    question: "ABCD is a quadrilateral such that AC bisects ∠A and ∠C. Is AB/DC equal to AD/BC? Statement-I: AB is parallel to DC. Statement-II: AD is parallel to BC.",
    options: ["The Question can be answered by using one of the statements alone, but cannot be answered using the other statement alone", "The Question can be answered by using either Statement alone", "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone", "The Question can be answered even without using both the Statements"],
    answer: 3
  },
  {
    id: 74,
    question: "P, Q, R and S are respectively the mid-points of sides AB, BC, CD, DA of a rhombus ABCD. These points are joined to form a quadrilateral PQRS. Is the quadrilateral cyclic? Statement-I: ∠ABC = 120°. Statement-II: ∠BCD = 60°.",
    options: ["The Question can be answered by using one of the statements alone, but cannot be answered using the other statement alone", "The Question can be answered by using either Statement alone", "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone", "The Question can be answered even without using both the Statements"],
    answer: 3
  },
  {
    id: 75,
    question: "Two circles with radii p, q (p>q) in cm touch externally, where p, q are natural numbers and each greater than 1. What is the value of (p-q)? Statement-I: The sum of their areas is 130π cm². Statement-II: The distance between the centres of the two circles is 14 cm.",
    options: ["The Question can be answered by using one of the statements alone, but cannot be answered using the other statement alone", "The Question can be answered by using either Statement alone", "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone", "The Question cannot be answered even by using both the Statements together"],
    answer: 2
  },
  {
    id: 76,
    question: "Is rⁿ less than 1, where r is a real number and n is a natural number? Statement-I: 0 < r² < 1. Statement-II: 0 < r³ < 2.",
    options: ["The Question can be answered by using one of the statements alone, but cannot be answered using the other statement alone", "The Question can be answered by using either Statement alone", "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone", "The Question cannot be answered even by using both the Statements together"],
    answer: 0
  },
  {
    id: 77,
    question: "Is (p²+q²) always composite number, where p and q are different prime numbers? Statement-I: (p-q) is an odd integer. Statement-II: (p+q) is an odd integer.",
    options: ["The Question can be answered by using one of the statements alone, but cannot be answered using the other statement alone", "The Question can be answered by using either Statement alone", "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone", "The Question cannot be answered even by using both the Statements together"],
    answer: 1
  },
  {
    id: 78,
    question: "Is (0.5)ⁿ + (0.5)⁻ⁿ always greater than 2, where n is an integer? Statement-I: n is an even integer. Statement-II: n is negative.",
    options: ["The Question can be answered by using one of the statements alone, but cannot be answered using the other statement alone", "The Question can be answered by using either Statement alone", "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone", "The Question can be answered even without using both the Statements"],
    answer: 1
  },
  {
    id: 79,
    question: "LCM of three numbers p, q and r (p>q>r>0) is 30 and their HCF is 5. What is the product of the three numbers? Statement-I: p=15. Statement-II: q=10.",
    options: ["The Question can be answered by using one of the statements alone, but cannot be answered using the other statement alone", "The Question can be answered by using either Statement alone", "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone", "The Question can be answered even without using both the Statements"],
    answer: 0
  },
  {
    id: 80,
    question: "Let XYZ be a 3-digit number and the difference between XYZ and ZYX is equal to PQR. Is (P+R) equal to Q? Statement-I: P=3. Statement-II: R=6.",
    options: ["The Question can be answered by using one of the statements alone, but cannot be answered using the other statement alone", "The Question can be answered by using either Statement alone", "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone", "The Question can be answered even without using both the Statements"],
    answer: 3
  },
  {
    id: 81,
    question: "If x⁴+px³+qx²+x+6 is divisible by x²-x-6, what is the value of p?",
    options: ["-2", "-1", "1", "2"],
    answer: 1
  },
  {
    id: 82,
    question: "If x⁴+px³+qx²+x+6 is divisible by x²-x-6, what is the value of q?",
    options: ["-7", "-5", "-3", "-1"],
    answer: 0
  },
  {
    id: 83,
    question: "If 16(x⁴ + 1/x⁴) - 257 = 0, what is (x² + 1/x²) equal to?",
    options: ["25/16", "21/16", "19/4", "17/4"],
    answer: 3
  },
  {
    id: 84,
    question: "If 16(x⁴ + 1/x⁴) - 257 = 0, what is (x³ + 1/x³) equal to?",
    options: ["65/8", "63/8", "61/8", "59/8"],
    answer: 0
  },
  {
    id: 85,
    question: "Let x = (√6+√5)/(√6-√5) and y = (√6-√5)/(√6+√5). What is (x²-y²) equal to?",
    options: ["22√30", "44√30", "66√30", "88√30"],
    answer: 3
  },
  {
    id: 86,
    question: "Let x = (√6+√5)/(√6-√5) and y = (√6-√5)/(√6+√5). What is (x²-xy+y²) equal to?",
    options: ["487", "483", "481", "480"],
    answer: 2
  },
  {
    id: 87,
    question: "X is an alloy of copper and zinc. Y is an alloy containing 80% of copper, 4% of zinc and 16% of tin. A fused mass of X and Y is found to contain 74% of copper, 16% of zinc and 10% of tin. What is the percentage of copper in X?",
    options: ["60%", "64%", "66%", "70%"],
    answer: 1
  },
  {
    id: 88,
    question: "X is an alloy of copper and zinc. Y is an alloy containing 80% of copper, 4% of zinc and 16% of tin. A fused mass of X and Y is found to contain 74% of copper, 16% of zinc and 10% of tin. What is the percentage of zinc in X?",
    options: ["40%", "36%", "34%", "30%"],
    answer: 1
  },
  {
    id: 89,
    question: "A person borrows a sum of ₹16,000 on simple interest at the beginning of a year. After 4 months, ₹24,000 more is borrowed at a rate of interest double the previous one. At the end of the year, the total interest on both the loans is ₹4800. What is the initial rate of interest per annum?",
    options: ["8%", "10%", "12%", "16%"],
    answer: 1
  },
  {
    id: 90,
    question: "A person borrows a sum of ₹16,000 on simple interest at the beginning of a year. After 4 months, ₹24,000 more is borrowed at a rate of interest double the previous one. At the end of the year, the total interest on both the loans is ₹4800. What is the ratio of the interest on the first loan to the interest on the second loan?",
    options: ["1:2", "2:3", "3:4", "4:5"],
    answer: 0
  },
  {
    id: 91,
    question: "Let 12(tanθ + cotθ) = 25 where 45° < θ < 90°. What is a value of (sinθ - cosθ)?",
    options: ["-1/5", "-2/5", "1/5", "2/5"],
    answer: 2
  },
  {
    id: 92,
    question: "Let 12(tanθ + cotθ) = 25 where 45° < θ < 90°. What is a value of (cosecθ + secθ)?",
    options: ["4", "35/12", "25/12", "2"],
    answer: 1
  },
  {
    id: 93,
    question: "If cosecθ - sinθ = p³ and secθ - cosθ = q³, what is tanθ equal to?",
    options: ["p/q", "q/p", "pq", "√(pq)"],
    answer: 1
  },
  {
    id: 94,
    question: "If cosecθ - sinθ = p³ and secθ - cosθ = q³, what is p⁴q² + p²q⁴ equal to?",
    options: ["-2", "-1", "0", "1"],
    answer: 3
  },
  {
    id: 95,
    question: "If p sin²α + q cos²α = m and p cos²β + q sin²β = n, what is tan²α equal to?",
    options: ["(m-q)/(p-m)", "(m-p)/(q-m)", "(m-q)/(m-p)", "(m-p)/(m-q)"],
    answer: 0
  },
  {
    id: 96,
    question: "If p sin²α + q cos²α = m and p cos²β + q sin²β = n, what is cot²β equal to?",
    options: ["(n-q)/(p-n)", "(n-p)/(q-n)", "(n-p)/(n-q)", "(n-q)/(n-p)"],
    answer: 0
  },
  {
    id: 97,
    question: "If p + q cotθ = 3 cosecθ and q - p cotθ = 2 cosecθ, what is p² + q² equal to?",
    options: ["5", "7", "10", "13"],
    answer: 3
  },
  {
    id: 98,
    question: "If p + q cotθ = 3 cosecθ and q - p cotθ = 2 cosecθ, what is tanθ equal to?",
    options: ["(3p+2q)/(3q-2p)", "(2q-3p)/(3q+2p)", "(3q+2p)/(2q-3p)", "(3q-2p)/(2q+3p)"],
    answer: 0
  },
  {
    id: 99,
    question: "If p = sinθ/(1+cosθ+sinθ) and q = (1+sinθ)/(1+sinθ-cosθ), which one of the following is correct?",
    options: ["p-q=0", "2pq-1=0", "pq-2=0", "pq-1=0"],
    answer: 1
  },
  {
    id: 100,
    question: "If p = sinθ/(1+cosθ+sinθ) and q = (1+sinθ)/(1+sinθ-cosθ), what is (p+1/q)(q+1/p) equal to?",
    options: ["1/2", "17/4", "9/2", "21/4"],
    answer: 2
  }
    ],
  },
];

const generateTest = (id, title, topic, gradient, baseQuestions) => ({
  id, title, topic, gradient, questions: baseQuestions,
});

const EXTRA_TESTS = [
  generateTest(6, "Mock Test 6", "Mix Questions", "from-sky-400 via-blue-500 to-indigo-600", [
  {
    id: 1,
    question: "If x-3 is the factor of x² + px + 9 and x² + qx + 27 then the value of p² + q² will be:",
    options: ["178", "179", "180", "183"],
    answer: 2
  },
  {
    id: 2,
    question: "If x + 1/x = 3, then the value of x⁵ + 1/x⁵ will be:",
    options: ["121", "123", "125", "216"],
    answer: 1
  },
  {
    id: 3,
    question: "A trader gives successive discounts of 30%, 20% and 25% respectively. What is the overall discount?",
    options: ["75%", "52.5%", "58%", "62.5%"],
    answer: 2
  },
  {
    id: 4,
    question: "If the cost price of 200 articles is equal to the selling price of 120 articles. What is the profit percentage?",
    options: ["62 1/2%", "66 2/3%", "75%", "72 1/2%"],
    answer: 1
  },
  {
    id: 5,
    question: "What is the square root of 35 + 8√6?",
    options: ["2√2 + 3√3", "2√3 + 3√2", "2√2 + 2√3", "3√2 + 3√3"],
    answer: 0
  },
  {
    id: 6,
    question: "What is the arithmetic mean of the first 20 prime numbers?",
    options: ["30.25", "30.95", "31.25", "31.95"],
    answer: 3
  },
  {
    id: 7,
    question: "If ab + bc + ca = 0, the value of 1/(a²-bc) + 1/(b²-ac) + 1/(c²-ab) will be:",
    options: ["0", "1", "3", "a+b+c"],
    answer: 0
  },
  {
    id: 8,
    question: "If p = 202, then the value of p³ - 6p² + 12p + 1 will be:",
    options: ["8000000", "8000005", "8000008", "8000009"],
    answer: 3
  },
  {
    id: 9,
    question: "In a triangle ABC, sides are 10, 13 and 5. D is the mid-point of BC. Find the length of AD if AC=10, AB=13, BC=10.",
    options: ["10√2", "11√2", "12√2", "13√2"],
    answer: 2
  },
  {
    id: 10,
    question: "If the medians of a triangle are 6cm, 8cm and 10 cm respectively, then the area of the triangle will be:",
    options: ["24 cm²", "28 cm²", "32 cm²", "64 cm²"],
    answer: 2
  },
  {
    id: 11,
    question: "If 7 cos²θ + 3 sin²θ = 4, where 0 < θ < π/2, then the value of 3 tan²θ + 4 sin²θ - 9 will be:",
    options: ["1", "2", "3", "4"],
    answer: 2
  },
  {
    id: 12,
    question: "There are two regular polygons with number of sides equals to (n-1) and (n-2). Their exterior angles differ by 6°. Then the value of n will be:",
    options: ["11", "12", "13", "14"],
    answer: 2
  },
  {
    id: 13,
    question: "In a right triangle ABC right angled at B, AB=8 cm, BC=12 cm, then the length of the maximum square BDEF inscribed in it will be:",
    options: ["4.8 cm", "5 cm", "5.4 cm", "5.5 cm"],
    answer: 0
  },
  {
    id: 14,
    question: "In a right triangle ABC, AB=15 cm, BC=8 cm, ∠ABC=90°. Then the in-radius of the circle will be:",
    options: ["2.5 cm", "3 cm", "3.5 cm", "4.5 cm"],
    answer: 1
  },
  {
    id: 15,
    question: "Product of maximum and minimum value of y = 2 cos 2θ + 7 sin²θ + 1 will be:",
    options: ["12", "15", "18", "21"],
    answer: 2
  },
  {
    id: 16,
    question: "In a ΔABC, AB+BC=31 cm, AB+CA=23 cm and BC-CA=8 cm, then the perimeter of the triangle is:",
    options: ["31 cm", "25 cm", "46 cm", "None of these"],
    answer: 3
  },
  {
    id: 17,
    question: "If 2x - 1/(3x) = 4, then the value of 27x³ - 1/(8x³) will be:",
    options: ["287", "239", "241", "243"],
    answer: 3
  },
  {
    id: 18,
    question: "A box has 200 blue balls, 50 red balls, 150 black balls. 50% of blue balls and 50% of red balls are taken away, then the percentage of black balls present is:",
    options: ["52 6/11%", "54 6/11%", "45 5/11%", "45 6/11%"],
    answer: 1
  },
  {
    id: 19,
    question: "If p and q are the H.C.F and L.C.M of two numbers 3k and 4k. Then the value of the p³ + q³ will be:",
    options: ["1729 k³", "81 k³", "91 k³", "101 k³"],
    answer: 0
  },
  {
    id: 20,
    question: "The value of 1/20 + 1/30 + 1/42 + 1/56 + 1/72 + 1/90 + 1/110 will be:",
    options: ["3/22", "7/22", "3/44", "7/44"],
    answer: 3
  },
  {
    id: 21,
    question: "How many numbers are there from 400 to 800, which are divisible by 4?",
    options: ["100", "101", "102", "99"],
    answer: 1
  },
  {
    id: 22,
    question: "3 men and 4 women can do a piece of work in 20 days while 5 men and 3 women can do a piece of work in 16 days. If a woman gets ₹200 per day, what does a man get per day?",
    options: ["160", "240", "280", "320"],
    answer: 3
  },
  {
    id: 23,
    question: "If x² + 2(k-4)x + 2k = 0 has real and equal roots, then the value of k will be:",
    options: ["2, 6", "3, 6", "2, 8", "3, 8"],
    answer: 2
  },
  {
    id: 24,
    question: "L.C.M of two numbers is 120 and H.C.F is 10. The sum of the two numbers can be:",
    options: ["70, 120", "70, 130", "70, 80", "70, 140"],
    answer: 1
  },
  {
    id: 25,
    question: "The volume of a right circular cone of height 9 cm is 48π cm³. Its lateral height will be:",
    options: ["√51 cm", "√63 cm", "√77 cm", "√97 cm"],
    answer: 3
  },
  {
    id: 26,
    question: "A, B and C can do a piece of work in 16, 32 and 48 days respectively. They all start working together. A works continuously till the end, B leaves 1 day before completion and C leaves 2 days before completion. In how many days will the work finish?",
    options: ["8 8/11 days", "9 4/11 days", "8 4/11 days", "9 8/11 days"],
    answer: 1
  },
  {
    id: 27,
    question: "If α and β are the roots of the equation x² + 4x + 1 = 0, then the value of α³ + β³ will be:",
    options: ["-52", "-62", "-72", "-82"],
    answer: 0
  },
  {
    id: 28,
    question: "If the radius of a sphere is increased by 5%, by what percent will its surface area increase?",
    options: ["10.25%", "9.25%", "11.25%", "8.25%"],
    answer: 0
  },
  {
    id: 29,
    question: "PM, QN and RS are the angle bisectors of ∠P, ∠Q and ∠R respectively. If ∠P = 58°, ∠Q = 66°, then the value of ∠QIR + ∠PIR will be (I is incenter):",
    options: ["236°", "242°", "214°", "304°"],
    answer: 1
  },
  {
    id: 30,
    question: "ABC is an equilateral triangle and OD=3 cm is the inradius. The area of the region outside the incircle but inside the triangle will be:",
    options: ["(27√3 - 9π) cm²", "(12π + 9√3) cm²", "(6π/4 + 18√3) cm²", "(6π/4 - 18√3) cm²"],
    answer: 0
  },
  {
    id: 31,
    question: "A spherical balloon of radius r subtends an angle α at the eye of an observer. The centre of the balloon makes an angle β at the eye. The height of the centre of the balloon is:",
    options: ["r sin β sin(α/2)", "r sin β cosec(α/2)", "r sin α cosec(β/α)", "r sin α sin(β/α)"],
    answer: 1
  },
  {
    id: 32,
    question: "Two numbers, when divided by 17 leave remainder 13 and 11 respectively. If the sum of these numbers is divided by 17, then the remainder will be:",
    options: ["2", "3", "5", "7"],
    answer: 3
  },
  {
    id: 33,
    question: "If x + 1/x = 3, the value of x⁵ + 1/x⁵ will be:",
    options: ["243", "183", "153", "123"],
    answer: 3
  },
  {
    id: 34,
    question: "If x = sin² 5° + sin² 6° + sin² 7° + ... + sin² 85°, then the value of x + 3/2 will be:",
    options: ["41", "41 1/2", "42", "42 1/2"],
    answer: 2
  },
  {
    id: 35,
    question: "If the six-digit number 363pqr is exactly divisible by 7, 11 and 13, then what is the value of (p² + q²) / r²?",
    options: ["5", "10", "12", "36"],
    answer: 0
  },
  {
    id: 36,
    question: "The average of 9 numbers is 30. If the average of the first 5 numbers is 25 and the average of the last 3 numbers is 35, then the 6th number will be:",
    options: ["50", "45", "42", "40"],
    answer: 3
  },
  {
    id: 37,
    question: "The value of 1/(1 + √2 + √3) + 1/(1 - √2 + √3) will be equal to:",
    options: ["0", "1", "√2", "1/√2"],
    answer: 1
  },
  {
    id: 38,
    question: "If a:b = 2:3 and b:c = 4:5, then the value of a² : abc : 8c² will be:",
    options: ["8 : 180 : 225", "4 : 90 : 225", "16 : 135 : 225", "9 : 16 : 225"],
    answer: 0
  },
  {
    id: 39,
    question: "The value of log_2 16 + log_3 27 + log_5 125 will be:",
    options: ["7", "8", "9", "10"],
    answer: 2
  },
  {
    id: 40,
    question: "The average marks obtained by 120 students is 30. The average marks of passed students is 40 and failed students is 10. The ratio of 30% of passed students to 70% of failed students is:",
    options: ["6:7", "4:7", "3:7", "2:7"],
    answer: 0
  },
  {
    id: 41,
    question: "If (a-5)² + (b-7)² + (c-9)² + (d+4)² = 0, then a² - b² + c² - d² will be:",
    options: ["41", "141", "47", "147"],
    answer: 0
  },
  {
    id: 42,
    question: "A boat covers 70 km Downstream in 2 hr while 60 km Upstream in 4 hr. The speed of the stream will be:",
    options: ["10 km/hr", "6 km/hr", "4 km/hr", "7.5 km/hr"],
    answer: 0
  },
  {
    id: 43,
    question: "A right circular cone is separated into 3 solids of volumes V₁, V₂, and V₃ by two planes parallel to the base which trisect the height. Then V₁ : V₂ : V₃ will be:",
    options: ["1:2:3", "1:4:9", "1:7:19", "1:8:27"],
    answer: 2
  },
  {
    id: 44,
    question: "If 7 sec θ - 8 tan θ = 9, then the value of 7 tan θ - 8 sec θ will be:",
    options: ["± √6", "± 2√6", "± 3√6", "± 4√6"],
    answer: 3
  },
  {
    id: 45,
    question: "If ∠ABO = 18° and ∠ACO = 16° where O is the circumcentre of ΔABC, then the measure of ∠BAC will be:",
    options: ["34°", "36°", "32°", "68°"],
    answer: 0
  },
  {
    id: 46,
    question: "AD and BE are the medians of a triangle and G is the Centroid. If they cut each other at right angles with GD=6 cm and GE=2 cm, then the length of AB will be:",
    options: ["3√30", "4√30", "5√30", "6√30"],
    answer: 1
  },
  {
    id: 47,
    question: "P is the point of contact of the incircle and the hypotenuse AC of a right-angled triangle ABC. If AP = 5 cm and PC = 7 cm, then the area of ΔABC will be:",
    options: ["35 cm²", "12 cm²", "35/2 cm²", "144 cm²"],
    answer: 0
  },
  {
    id: 48,
    question: "The least value of 6 tan²θ + 54 cot²θ + 18 will be:",
    options: ["78", "24", "54", "60"],
    answer: 2
  },
  {
    id: 49,
    question: "The value of (cot 54° / tan 36°) + (tan 20° / cot 70°) will be:",
    options: ["1", "2", "3", "None of these"],
    answer: 1
  },
  {
    id: 50,
    question: "If (2 + 3√2) / (3 - 2√2) = a + b√2, then the value of a² + b² will be:",
    options: ["431", "457", "479", "493"],
    answer: 2
  },
  {
    id: 51,
    question: "If the G.M and A.M of two numbers are 45 and 75, then what is the ratio of their H.M to 6?",
    options: ["2:9", "5:9", "9:2", "9:5"],
    answer: 2
  },
  {
    id: 52,
    question: "Three sides of a triangle are (x+5), (2x+2) and (3x-1). If the perimeter of the triangle is (7x-1), then the ratio of the smallest side to the longest side will be:",
    options: ["3:7", "4:5", "3:4", "3:5"],
    answer: 3
  },
  {
    id: 53,
    question: "If sin 5A = cos(A + 54°), then the value of A will be:",
    options: ["3°", "6°", "9°", "12°"],
    answer: 1
  },
  {
    id: 54,
    question: "If sin θ + cosec θ = k, then the value of sin²θ + cosec²θ will be:",
    options: ["1 - k²", "2 - k²", "3 - k²", "k² - 2"],
    answer: 3
  },
  {
    id: 55,
    question: "If sin θ · cos θ = 1/4, then the value of sin⁶θ + cos⁶θ + sin⁴θ + cos⁴θ will be:",
    options: ["25/16", "27/16", "23/16", "29/16"],
    answer: 1
  },
  {
    id: 56,
    question: "In a triangle ABC, if (1/4)∠A + (1/5)∠B + (1/4)∠C = 43°, then the value of ∠B will be:",
    options: ["40°", "45°", "50°", "55°"],
    answer: 0
  },
  {
    id: 57,
    question: "What is the unit's place digit of the number (30)³⁰³⁰?",
    options: ["1", "3", "7", "0"],
    answer: 3
  },
  {
    id: 58,
    question: "A square is drawn inside a semicircle of radius 10cm. If the square has maximum area, then the area will be:",
    options: ["50 cm²", "60 cm²", "70 cm²", "80 cm²"],
    answer: 3
  },
  {
    id: 59,
    question: "If a number is successively divided by 7, 4 and 3, it leaves remainders 5, 3 and 2 respectively. If the order of divisors is reversed, then the new remainders will be:",
    options: ["1, 3, 4", "1, 3, 5", "1, 3, 6", "1, 3, 7"],
    answer: 0
  },
  {
    id: 60,
    question: "If x=665, y=666 and z=669 then the value of x³ + y³ + z³ - 3xyz will be:",
    options: ["20,000", "22,500", "25,000", "27,500"],
    answer: 1
  },
  {
    id: 61,
    question: "A train P starts from Dehradun at 5:00 pm and reaches Haridwar at 6:00 pm. Another train Q starts from Haridwar at 5:00 pm and reaches Dehradun at 6:30 pm. At what time will both trains meet each other?",
    options: ["5:24 pm", "5:36 pm", "5:48 pm", "5:55 pm"],
    answer: 1
  },
  {
    id: 62,
    question: "The height of a triangle is increased by 40% and base is increased by 10%, then the area of the triangle will increase by:",
    options: ["50%", "52%", "54%", "55%"],
    answer: 2
  },
  {
    id: 63,
    question: "Four circles of diameter 10 cm each are bound together by a rubber band. The length of the band stretched on the circumference is:",
    options: ["(40 + 10π) cm", "(40 + 4π) cm", "(40 + π) cm", "40π cm"],
    answer: 0
  },
  {
    id: 64,
    question: "If x² + 1 = 2x, then the value of (x⁴ + 1/x²) / (x² - 3x + 1) will be:",
    options: ["-2", "-1", "0", "1"],
    answer: 0
  },
  {
    id: 65,
    question: "The least number which when divided by 16, 18, 20 and 25 leaves 4 as a remainder in each case but when divided by 7 leaves no remainder is:",
    options: ["17002", "17004", "18002", "18004"],
    answer: 3
  },
  {
    id: 66,
    question: "The value of (0.62̅ + 0.74̅) will be:",
    options: ["1.37̅", "1.36", "1.35̅", "1.34"],
    answer: 0
  },
  {
    id: 67,
    question: "If tan 18A = cot 2A and tan 2B = cot 4B where 0 < A, B < 90°, then the value of tan 15A + cot 3B will be:",
    options: ["1/2", "0", "1", "2"],
    answer: 3
  },
  {
    id: 68,
    question: "The value of tan 3° tan 13° tan 23° tan 30° tan 67° tan 77° tan 87° will be:",
    options: ["0", "1", "1/√3", "√3"],
    answer: 2
  },
  {
    id: 69,
    question: "If 2a + 1/(3a) = 4 then the value of 9a² - 1/(4a²) will be:",
    options: ["-1/4", "-3/4", "-5/4", "-7/4"],
    answer: 1
  },
  {
    id: 70,
    question: "If (x-a)(x-b) = 1 and a - b + 10 = 0, then the value of (x-a)³ - 1/(x-a)³ will be:",
    options: ["970", "1000", "1030", "1060"],
    answer: 2
  },
  {
    id: 71,
    question: "The value of √(sin⁴x + 4 cos²x) + √(cos⁴x + 4 sin²x) will be:",
    options: ["cos 2x", "sin 2x", "0", "3"],
    answer: 3
  },
  {
    id: 72,
    question: "The value of log_a(x) * log_b(x) * log_c(x) will be:",
    options: ["1", "9/10", "10/9", "log abc"],
    answer: 0
  },
  {
    id: 73,
    question: "If (x² - x + 1) / (x² + x + 1) = 5/7 then the value of x + 1/x will be:",
    options: ["6", "6 1/2", "6 3/7", "6 5/7"],
    answer: 0
  },
  {
    id: 74,
    question: "If sin A / sin B = √3 / 2 and cos A / cos B = √5 / 2 where 0° < A, B < 90°, then the value of tan A + tan B will be:",
    options: ["(√3 + √5) / √5", "(√3 - √5) / √5", "(√3 + √5) / √3", "(√3 - √5) / √3"],
    answer: 2
  },
  {
    id: 75,
    question: "If tan θ + cot θ = √2, then the value of sin θ + cos θ will be:",
    options: ["√(1 - √2)", "√(1 + √2)", "√(1 + 2√2)", "√(1 - 2√2)"],
    answer: 1
  },
  {
    id: 76,
    question: "If x² - 6x + 1 = 0 then the value of (x⁸ + x⁶ + x⁴ + x²) / (x⁷ + x³) will be:",
    options: ["1", "3", "6", "9"],
    answer: 2
  },
  {
    id: 77,
    question: "What is the percentage of marks of B?",
    options: ["75%", "77.5%", "80%", "82.5%"],
    answer: 2
  },
  {
    id: 78,
    question: "What is the ratio of marks obtained by B in mathematics to the marks obtained by D in english?",
    options: ["27:16", "27:14", "27:17", "None of these"],
    answer: 0
  },
  {
    id: 79,
    question: "Who has secured the highest percentage of marks?",
    options: ["D", "C", "B", "A"],
    answer: 2
  },
  {
    id: 80,
    question: "B's percentage is how much more than A's percentage?",
    options: ["21%", "21.5%", "22%", "22.5%"],
    answer: 1
  },
  {
    id: 81,
    question: "If 1 / (³√4 + ³√2 + 1) = a³√4 + b³√2 + c, then the value of 2a + 3b + 4c will be:",
    options: ["-4", "-3", "-2", "-1"],
    answer: 1
  },
  {
    id: 82,
    question: "If 8p³ + 36p² + 54p - 316 = 0, then the value of p⁴ + 3p³ + 5p² will be:",
    options: ["60", "45", "15", "105"],
    answer: 3
  },
  {
    id: 83,
    question: "Three circles of radius 3 cm, 4 cm and 9 cm touch each other externally, then the area of the triangle formed by joining the centres will be:",
    options: ["6√3 cm²", "12√3 cm²", "18√3 cm²", "24√3 cm²"],
    answer: 2
  },
  {
    id: 84,
    question: "If a right circular cone is separated into solids of volumes V₁, V₂ and V₃ by two planes parallel to base which trisect the altitude, then V₁ : V₂ : V₃ will be:",
    options: ["1:2:3", "1:4:9", "1:8:27", "1:7:19"],
    answer: 3
  },
  {
    id: 85,
    question: "If 7 sec θ - 8 tan θ = 9, then the value of 7 tan θ - 8 sec θ will be:",
    options: ["±√6", "±2√6", "±3√6", "±4√6"],
    answer: 3
  },
  {
    id: 86,
    question: "The value of sin²(7.5°) + sin²(82.5°) + tan²(2°) - sec²(2°) will be:",
    options: ["1", "2", "0", "3"],
    answer: 2
  },
  {
    id: 87,
    question: "If xᵐ is multiplied by xⁿ and the product is 1, then the value of m/n is:",
    options: ["0", "1", "-1", "x"],
    answer: 2
  },
  {
    id: 88,
    question: "A man increases his speed to 8/5 times of his original speed and reaches his destination 18 minutes before the time. The usual time taken is:",
    options: ["90 minute", "36 minute", "42 minute", "48 minute"],
    answer: 3
  },
  {
    id: 89,
    question: "The median of the observations 2, 9, 15, 3, 7, 13, 6, 11, 5, 16 will be:",
    options: ["7.2", "7.6", "7.8", "8"],
    answer: 3
  },
  {
    id: 90,
    question: "A, B and C start a business with initial amounts in the ratio of 1/2 : 1/3 : 1/4 for 7 months, 5 months and x months respectively. If their profit is in the ratio of 21:10:15. Then the value of x will be:",
    options: ["6", "8", "10", "12"],
    answer: 2
  },
  {
    id: 91,
    question: "Mode of a given observation is:",
    options: ["most repeated number in the data.", "most accurate number of the data.", "always lies between mean and median.", "always greater than mean and median."],
    answer: 0
  },
  {
    id: 92,
    question: "The ratio of incomes of A and B is 2:3 and the ratio of their expenditures is 5: 9. If both A and B save ₹4500, then the sum of income of A to the expenditure of B is:",
    options: ["25500", "24500", "23500", "22500"],
    answer: 0
  },
  {
    id: 93,
    question: "Harmonic mean of the observation 1/2, 1/3, 1/4, ... 1/15 will be?",
    options: ["2/15", "1/17", "2/17", "7/17"],
    answer: 2
  },
  {
    id: 94,
    question: "The value of (sin x - cos x + 1) / (sin x + cos x - 1) will be:",
    options: ["sec x + tan x", "sec x - tan x", "cosec x + cot x", "cosec x - cot x"],
    answer: 0
  },
  {
    id: 95,
    question: "If a polygon has 10 sides, then the total number of diagonals will be:",
    options: ["35", "30", "25", "20"],
    answer: 0
  },
  {
    id: 96,
    question: "A container contains a mixture of two liquids P and Q in the ratio of 7:5. When 9 litre of mixture is drawn off and the container is filled with Q, then the ratio of P and Q becomes 7: 9, then container P has how many litre initially of P?",
    options: ["18", "21", "28", "16"],
    answer: 1
  },
  {
    id: 97,
    question: "A Sum of ₹10,500 is lent out in three parts in such a way interest on one part at 20% for 5 years, on second part at 30% for 4 years and on third part at 25% for 6 years are equal. What is the sum of first and third part?",
    options: ["₹5600", "₹6300", "₹7000", "₹7700"],
    answer: 3
  },
  {
    id: 98,
    question: "A merchant has 1380 kg of sugar he sells one part of it at 4.5% profit and rest part at 27.5% profit. If he gains 25% on whole transaction. The quantity he sold at 4.5% profit is:",
    options: ["100 kg", "125 kg", "150 kg", "175 kg"],
    answer: 2
  },
  {
    id: 99,
    question: "A man purchases 12 pen for ₹27 and sells 8 pen for ₹25. Then his profit/loss percentage will be:",
    options: ["profit 36.66%", "loss 36.66%", "profit 38.88%", "loss 38.88%"],
    answer: 2
  },
  {
    id: 100,
    question: "For a sum of ₹500 the difference between the C.I and S.I for 3 years is ₹64. The rate of interest will be:",
    options: ["20%", "15%", "10%", "12.5%"],
    answer: 0
  }
  ]),
  generateTest(7, "Mock Test 7", "Mix Questions", "from-fuchsia-500 via-pink-500 to-rose-400", [
  {
    id: 1,
    question: "By adding x to 1254934, the resulting number becomes divisible by 11, while adding y to 1254934 makes the resulting number divisible by 3. Which one of the following is the set of values for x and y?",
    options: ["x=1, y=1", "x=1, y=-1", "x=-1, y=1", "x=-1, y=-1"],
    answer: 1
  },
  {
    id: 2,
    question: "If the numbers q, q+2 and q+6 are all prime, then what can be the value of 3q + 9?",
    options: ["Only 18", "Only 42", "Only 60", "Both b and c"],
    answer: 3
  },
  {
    id: 3,
    question: "What is the sum of all prime numbers between 100 and 120?",
    options: ["652", "650", "644", "533"],
    answer: 3
  },
  {
    id: 4,
    question: "The angles of a triangle are in AP and the greatest angle is double the least. What is the ratio of angles in the radian measure?",
    options: ["2:3:4", "1:2:3", "3:3:6", "4:5:7"],
    answer: 0
  },
  {
    id: 5,
    question: "What is the last digit in the expansion of 3^{4798}?",
    options: ["1", "3", "7", "9"],
    answer: 3
  },
  {
    id: 6,
    question: "If three sides of a right angled triangle are integers in their lowest form, then one of its sides is always divisible by",
    options: ["6", "5", "7", "None of these"],
    answer: 1
  },
  {
    id: 7,
    question: "How many numbers between -11 and 11 are multiples of 2 or 3?",
    options: ["11", "14", "15", "None of these"],
    answer: 2
  },
  {
    id: 8,
    question: "What is the harmonic mean of 10, 20, 25, 40 and 50?",
    options: ["25", "30", "26.1", "21.3"],
    answer: 3
  },
  {
    id: 9,
    question: "If k is a positive integer, then every square integer is of the form",
    options: ["only 4k", "4k or 4k+3", "4k+1 or 4k+3", "4k or 4k+1"],
    answer: 3
  },
  {
    id: 10,
    question: "If N²-33, N²-31 and N²-29 are prime numbers, then what is the number of possible values of N, where N is an integer?",
    options: ["1", "2", "6", "None of these"],
    answer: 2
  },
  {
    id: 11,
    question: "The difference between the squares of two consecutive odd integers is always divisible by",
    options: ["3", "7", "8", "16"],
    answer: 2
  },
  {
    id: 12,
    question: "What is the remainder obtained when 1421 x 1423 x 1425 is divided by 12?",
    options: ["1", "2", "3", "4"],
    answer: 2
  },
  {
    id: 13,
    question: "What is the HCF of (x² + bx - x - b) and [x² + x(a - 1) - a]?",
    options: ["x+b", "x+a", "x+1", "x-1"],
    answer: 3
  },
  {
    id: 14,
    question: "Consider those numbers between 300 and 400 such that when each number is divided by 6, 9 and 12, it leaves 4 as remainder in each case. What is the sum of the numbers?",
    options: ["692", "764", "1080", "1092"],
    answer: 0
  },
  {
    id: 15,
    question: "The product of two numbers is 6912 and their GCD is 24. What is their LCM?",
    options: ["280", "286", "288", "296"],
    answer: 2
  },
  {
    id: 16,
    question: "For any integer n, what is HCF (22n+7, 33n+10) equal to?",
    options: ["n", "1", "11", "None of these"],
    answer: 1
  },
  {
    id: 17,
    question: "Consider the following statements: I. 1/22 cannot be written as a terminating decimal. II. 2/15 can be written as a terminating decimal. III. 1/16 can be written as a terminating decimal. Which of the statements given above is/are correct?",
    options: ["Only I", "Only II", "Only I and III", "II and III"],
    answer: 2
  },
  {
    id: 18,
    question: "What is the square root of 9 + 2√14?",
    options: ["1+2√2", "√2+√7", "√3+√6", "√2+√5"],
    answer: 1
  },
  {
    id: 19,
    question: "If √(1 + 93/196) = 1 + x/14, then what does x equal to?",
    options: ["0", "1", "2", "3"],
    answer: 3
  },
  {
    id: 20,
    question: "If the radius of the base and the height of a right circular cone are increased by 20%, then what is the approximate percentage increase in volume?",
    options: ["60%", "68%", "73%", "75%"],
    answer: 2
  },
  {
    id: 21,
    question: "An employee is required to contribute 10% of his payment to General Provident Fund. If he gets Rs 13500 as net pay in a month, then what is the monthly General Provident Fund contribution (assuming no other deductions)?",
    options: ["1215", "1350", "1500", "1650"],
    answer: 2
  },
  {
    id: 22,
    question: "x varies inversely as the square of y in such a way that, if x=1, then y=6. If y=3 then what is the value of x?",
    options: ["1/3", "1/2", "2", "4"],
    answer: 3
  },
  {
    id: 23,
    question: "10 years ago, Ram was 5 times as old as Sham but 20 years later from now he will be only twice as old as Sham. How many years old is Sham?",
    options: ["20 years", "30 years", "40 years", "50 years"],
    answer: 0
  },
  {
    id: 24,
    question: "Three numbers are in the ratio 3: 2: 5 and the sum of their squares is 1862. What are the three numbers?",
    options: ["18, 12, 30", "24, 16, 40", "15, 10, 25", "21, 14, 35"],
    answer: 3
  },
  {
    id: 25,
    question: "If x:y = 7:5, then what is the value of (5x - 2y) : (3x + 2y)?",
    options: ["5/4", "6/5", "25/31", "31/42"],
    answer: 2
  },
  {
    id: 26,
    question: "A milkman claims to sell milk at its cost price only, but he is making a profit of 20% since he has mixed some amount of water in the milk. What is the percentage of milk in the mixture?",
    options: ["80%", "250/3%", "75%", "200/3%"],
    answer: 1
  },
  {
    id: 27,
    question: "Out of 250 observations, the first 100 observations have mean 5 and the average of the remaining 150 observations is 25/3. What is the average of the whole group of observations?",
    options: ["6", "7", "8", "9"],
    answer: 1
  },
  {
    id: 28,
    question: "The compound interest on a sum for 2 years is Rs 832 and the simple interest on the same sum at the same rate for the same period is Rs 800. What is the rate of interest?",
    options: ["6%", "8%", "10%", "12%"],
    answer: 1
  },
  {
    id: 29,
    question: "What is the compound interest on Rs 1600 at 25% per annum of 2 years compounded annually?",
    options: ["Rs 700", "Rs 750", "Rs 800", "Rs 900"],
    answer: 3
  },
  {
    id: 30,
    question: "A man buys 4 tables and 5 chairs for Rs 1000. If he sells the tables at 10% profit and chairs 20% profit, he earns a profit of Rs 120. What is the cost of one table?",
    options: ["Rs 200", "Rs 220", "Rs 240", "Rs 260"],
    answer: 0
  },
  {
    id: 31,
    question: "One sari was purchased for Rs 564 after getting a discount of 6% and another sari was purchased for Rs 396 after getting a discount of 1%. Taking both the items as a single transaction, what is the percentage of discount?",
    options: ["3.5", "4", "7", "7.5"],
    answer: 1
  },
  {
    id: 32,
    question: "A cloth store is offering buy 3, get 1 free. What is the net percentage discount being offered by the store?",
    options: ["20%", "25%", "30%", "100/3%"],
    answer: 1
  },
  {
    id: 33,
    question: "A train crosses a telegraph post in 8s and a bridge 200 m long in 24 s. What is the length of the train?",
    options: ["100 m", "120 m", "140 m", "160 m"],
    answer: 0
  },
  {
    id: 34,
    question: "Two trains of lengths 100 m and 150 m are travelling in opposite directions at speeds of 75 km/h and 50 km/h, respectively. What is the time taken by them to cross each other?",
    options: ["7.4 s", "7.2 s", "7 s", "6.8 s"],
    answer: 1
  },
  {
    id: 35,
    question: "A person travels a certain distance at 3 km/h and reaches 15 min late. If he travels at 4 km/h, he reaches 15 min earlier. The distance he has to travel is",
    options: ["4.5 km", "6 km", "7.2 km", "12 km"],
    answer: 3
  },
  {
    id: 36,
    question: "A car travels the first one-third of a certain distance with a speed of 10 km/hr, the next one-third distance with a speed of 20 km/hr and the last one-third distance with a speed of 60 km/hr. The average speed of the car for the whole journey is",
    options: ["18 km/hr", "24 km/hr", "30 km/hr", "36 km/hr"],
    answer: 0
  },
  {
    id: 37,
    question: "Ram can do a piece of work in 6 days and Shyam can finish the same work in 12 days. How much work will be finished, if both work together for 2 days?",
    options: ["One-fourth of the work", "One-third of the work", "Half of the work", "Whole of the work"],
    answer: 2
  },
  {
    id: 38,
    question: "Four taps can individually fill a cistern of water in 1h, 2h, 3h and 6h, respectively. If all the four taps are opened simultaneously, the cistern can be filled in how many minutes?",
    options: ["20", "30", "35", "40"],
    answer: 1
  },
  {
    id: 39,
    question: "18 men can earn Rs 360 in 5 days. How much money will 15 men earn in 9 days?",
    options: ["Rs 600", "Rs 540", "Rs 480", "Rs 360"],
    answer: 1
  },
  {
    id: 40,
    question: "A and B can do a piece of work in 10 h. B and C can do it in 15 h, while A and C take 12 h to complete the work. B independently can complete the work in",
    options: ["12h", "16h", "20h", "24h"],
    answer: 3
  },
  {
    id: 41,
    question: "If x+y+z=0 then what is (x+y)(y+z)(z+x) equal to?",
    options: ["-xyz", "x² + y² + z²", "x³ + y³ + z³ + 3xyz", "xyz"],
    answer: 0
  },
  {
    id: 42,
    question: "If x² - 11x + a and x² - 14x + 2a have a common factor, then what are the values of a?",
    options: ["0, 7", "5, 20", "0, 24", "1, 3"],
    answer: 2
  },
  {
    id: 43,
    question: "Which one of the following statements is correct?",
    options: ["Remainder theorem is a special case of factor theorem", "Factor theorem is a special case of remainder theorem", "Factor theorem and remainder theorem are two independent results", "None of the above"],
    answer: 1
  },
  {
    id: 44,
    question: "What is the remainder when (x¹¹ + 1) is divided by (x + 1)?",
    options: ["0", "2", "11", "12"],
    answer: 0
  },
  {
    id: 45,
    question: "If the expression x³ + 3x² + 4x + k has a factor x + 5 then what is the value of k?",
    options: ["-70", "70", "48", "-48"],
    answer: 1
  },
  {
    id: 46,
    question: "If (49)² - (25)² = 37x, then what is x equal to?",
    options: ["64", "74", "48", "42"],
    answer: 2
  },
  {
    id: 47,
    question: "If a set A contains 60 elements and another set B contains 70 elements and there are 50 elements in common, then how many elements does A U B contain?",
    options: ["130", "100", "80", "70"],
    answer: 2
  },
  {
    id: 48,
    question: "If sec θ > 0 and 2 sec²θ + sec θ - 6 = 0. Then, what is the value of cosec θ?",
    options: ["√5", "3/√5", "2/√5", "2/√3"],
    answer: 2
  },
  {
    id: 49,
    question: "If 2x² cos 60° - 4 cot² 45° - 2 tan 60° = 0, then what is the value of x?",
    options: ["2", "3", "√3 - 1", "√3 + 1"],
    answer: 3
  },
  {
    id: 50,
    question: "Which one of the following is correct?",
    options: ["tan x > 1, 45° < x < 90°", "sin x > 1/2, 0° < x < 30°", "cos x > 1/2, 60° < x < 90°", "sin x = cos x for some value of x, 30° < x < 45°"],
    answer: 0
  },
  {
    id: 51,
    question: "If sin(x + 54°) = cos x, where 0 < x, x + 54° < 90°, then what is the value of x?",
    options: ["54°", "36°", "27°", "18°"],
    answer: 3
  },
  {
    id: 52,
    question: "If tan²y cosec²x - 1 = tan²y, then which one of the following is correct?",
    options: ["x - y = 0", "x = 2y", "y = 2x", "x - y = 1°"],
    answer: 0
  },
  {
    id: 53,
    question: "If x + (1/x) = 2 cos α, then what is the value of x² + (1/x²)?",
    options: ["4 cos²α", "4 cos²α - 1", "2 cos²α - 2 sin²α", "cos²α - sin²α"],
    answer: 2
  },
  {
    id: 54,
    question: "If cot θ = 2xy / (x² - y²), then what is cos θ equal to?",
    options: ["(x² - y²) / (x² + y²)", "(x² + y²) / (x² - y²)", "2xy / (x² + y²)", "2xy / √(x² + y²)"],
    answer: 2
  },
  {
    id: 55,
    question: "In a Δ ABC, ∠ABC = 90°, ∠ACB = 30°. What is the length of AC if AB = 5 cm?",
    options: ["10 cm", "5 cm", "5√2 cm", "5√3 cm"],
    answer: 0
  },
  {
    id: 56,
    question: "Two sides of an acute angle triangle are 6 cm and 2 cm, respectively. Which one of the following represents the correct range of the third side in cm?",
    options: ["(4, 8)", "(4, 2√10)", "(4√2, 8)", "None of these"],
    answer: 1
  },
  {
    id: 57,
    question: "A unit radian is approximately equal to",
    options: ["57° 17' 43''", "57° 16' 22''", "57° 17' 47''", "57° 17' 49''"],
    answer: 1
  },
  {
    id: 58,
    question: "Consider the following statements: I. There is only one value of x in the first quadrant that satisfies sin x + cos x = 2. II. There is only one value of x in the first quadrant that satisfies sin x - cos x = 0. Which of the statements above is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 1
  },
  {
    id: 59,
    question: "A round balloon of unit radius subtends an angle of 90° at the eye of an observer standing at a point, say A. What is the distance of the centre of the balloon from the point A?",
    options: ["1/2", "√2", "2", "2"],
    answer: 1
  },
  {
    id: 60,
    question: "Two poles of heights 6 m and 11 m stand vertically upright on a plane ground. If the distance between their feet is 12 m, what is the distance between their tops?",
    options: ["11 m", "12 m", "13 m", "14 m"],
    answer: 2
  },
  {
    id: 61,
    question: "From a rectangular sheet of cardboard of size 5 cm × 2 cm, the greatest possible circle is cut-off. What is the area of the remaining part?",
    options: ["(25 - π) cm²", "(10 - π) cm²", "(4 - π) cm²", "(10 - 2π) cm²"],
    answer: 1
  },
  {
    id: 62,
    question: "What is the radius of the circle inscribed in a triangle having side lengths 35 cm, 44 cm and 75 cm?",
    options: ["3 cm", "4 cm", "5 cm", "6 cm"],
    answer: 3
  },
  {
    id: 63,
    question: "If the area of a ΔABC is equal to area of square of side length 6 cm, then what is the length of the altitude of AB, where AB = 9 cm?",
    options: ["18 cm", "14 cm", "12 cm", "8 cm"],
    answer: 3
  },
  {
    id: 64,
    question: "Consider the following statements: I. Area of a segment of a circle is less than area of its corresponding sector. II. Distance travelled by a circular wheel of diameter 2d cm in one revolution is greater than 6d cm. Which of the above statements is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 65,
    question: "The area of an isosceles triangle ABC with AB = AC and altitude AD = 3 cm is 12 sq cm. What is its perimeter?",
    options: ["18 cm", "16 cm", "14 cm", "12 cm"],
    answer: 0
  },
  {
    id: 66,
    question: "Consider an equilateral triangle of a side of unit length. A new equilateral triangle is formed by joining the mid-points of one, then a third equilateral triangle is formed by joining the mid-points of second. The process is continued. The perimeter of all triangles, thus formed is",
    options: ["2 units", "3 units", "6 units", "Infinity"],
    answer: 2
  },
  {
    id: 67,
    question: "The total surface area of a cone, whose generator is equal to the radius R of its base, is S. If A is the area of a circle of radius 2R, then which one of the following is correct?",
    options: ["A = S", "A = 2S", "A = S/2", "A = 4S"],
    answer: 1
  },
  {
    id: 68,
    question: "If the number of square centimeters on the surface area of a sphere is three times the number of cubic centimeters in its volume, then what is its diameter?",
    options: ["1 cm", "2 cm", "3 cm", "6 cm"],
    answer: 1
  },
  {
    id: 69,
    question: "A solid metallic cube of edge 4 cm is melted and recast into solid cubes of edge 1 cm. If x is the surface area of the melted cube and y is the total surface area of all the cubes recast, then what is x:y?",
    options: ["2:1", "1:2", "1:4", "4:1"],
    answer: 2
  },
  {
    id: 70,
    question: "If a sphere of radius 10 cm is intersected by a plane at a distance 8 cm from its centre, what is the radius of the curve of intersection of the plane and the sphere?",
    options: ["8 cm", "6 cm", "5 cm", "4 cm"],
    answer: 1
  },
  {
    id: 71,
    question: "A hemispherical bowl of internal radius 20 cm contains sauce. The sauce is to be filled in conical shaped bottles of radius 5 cm and height 8 cm. What is the number of bottles required?",
    options: ["100", "90", "80", "75"],
    answer: 2
  },
  {
    id: 72,
    question: "A figure is formed by revolving a rectangular sheet of dimensions 7 cm × 4 cm about its length. What is the volume of the figure, thus formed?",
    options: ["352 cu cm", "296 cu cm", "176 cu cm", "616 cu cm"],
    answer: 0
  },
  {
    id: 73,
    question: "The material of a solid cone is converted into the shape of a solid cylinder of equal radius. If the height of the cylinder is 5 cm, what is the height of the cone?",
    options: ["15 cm", "20 cm", "25 cm", "30 cm"],
    answer: 0
  },
  {
    id: 74,
    question: "What will be the cost to plaster the inner surface of a well 14 m deep and 4 m in diameter at the rate of Rs 25 per sq m?",
    options: ["Rs 4000", "Rs 4200", "Rs 4400", "Rs 5400"],
    answer: 2
  },
  {
    id: 75,
    question: "A right circular metal cone (solid) is 8 cm high and the radius is 2 cm. It is melted and recast into a sphere. What is the radius of the sphere?",
    options: ["2 cm", "3 cm", "4 cm", "5 cm"],
    answer: 0
  },
  {
    id: 76,
    question: "The height of a cylinder is 15 cm. The lateral surface area is 660 sq cm. Its volume is",
    options: ["1155 cu cm", "1215 cu cm", "1230 cu cm", "2310 cu cm"],
    answer: 3
  },
  {
    id: 77,
    question: "What is the whole surface area of a cone of base radius 7 cm and height 24 cm?",
    options: ["654 sq cm", "704 sq cm", "724 sq cm", "964 sq cm"],
    answer: 1
  },
  {
    id: 78,
    question: "What is the volume of the double cone so formed? (Based on a right-angled triangle revolved about its hypotenuse)",
    options: ["3124 cm³", "3424 cm³", "3768 cm³", "3924 cm³"],
    answer: 2
  },
  {
    id: 79,
    question: "The radius of a sphere is equal to the radius of the base of a right circular cone, and the volume of the sphere is double the volume of the cone. The ratio of the height of the cone to the radius of its base is",
    options: ["2:1", "1:2", "2:3", "3:2"],
    answer: 0
  },
  {
    id: 80,
    question: "Consider the following statements. Two lines intersected by a transversal are parallel, if: I. the pairs of corresponding angles are equal. II. the interior angles on the same side of the transversal are supplementary. Which of the statements given above is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 81,
    question: "Consider the following statements: I. The locus of points which are equidistant from two parallel lines is a line parallel to both of them and drawn mid-way between them. II. The perpendicular distances of any point on this locus line from two original parallel lines are equal. Further, no point outside this locus line has this property. Which of the above statements is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 82,
    question: "Consider the following statements. A triangle can be constructed if its: I. two sides and the included angles are given. II. three angles are given. III. two angles and the included side are given. Which of the statements given above are correct?",
    options: ["I and II", "I and III", "II and III", "All of these"],
    answer: 3
  },
  {
    id: 83,
    question: "Consider the following statements: I. Congruent triangles are similar. II. Similar triangles are congruent. III. If the hypotenuse and a side of one right triangle are equal to the hypotenuse and a side of another right triangle respectively, then the two right triangles are congruent. Which of the statement given above is/are correct?",
    options: ["Only I", "Only II", "Both II and III", "Both I and III"],
    answer: 3
  },
  {
    id: 84,
    question: "Which one among the following is not correct?",
    options: ["Two congruent triangles are necessarily similar", "All equiangular triangles are similar", "Two isosceles right triangles are similar", "All isosceles triangles are similar"],
    answer: 3
  },
  {
    id: 85,
    question: "Consider the following statements: I. The perpendicular bisector of a chord of a circle does not pass through the centre of the circle. II. The angle in a semi-circle is a right angle. Which of the statements given above is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 1
  },
  {
    id: 86,
    question: "In a cricket match, the first 5 batsmen of a team scored runs: 30, 40, 50, 30 and 40. If these data represent a four-sided figure with 50 as its one of the diagonals, then what does second diagonal represent?",
    options: ["30 runs", "40 runs", "50 runs", "70 runs"],
    answer: 2
  },
  {
    id: 87,
    question: "If two parallel lines are cut by two distinct transversals, then the quadrilateral formed by the four lines is always a",
    options: ["square", "parallelogram", "rhombus", "trapezium"],
    answer: 3
  },
  {
    id: 88,
    question: "How many equilateral triangles can be formed by joining any three vertices of a cube?",
    options: ["0", "4", "8", "None of these"],
    answer: 2
  },
  {
    id: 89,
    question: "In a given figure, C and D are points on the semi-circle described on AB as diameter. If ∠ABD = 75° and ∠BAC = 35° then what is the ∠BDC?",
    options: ["130°", "110°", "90°", "100°"],
    answer: 0
  },
  {
    id: 90,
    question: "What is the number of tangents that can be drawn to a circle from a point on the circle?",
    options: ["0", "1", "2", "3"],
    answer: 1
  },
  {
    id: 91,
    question: "In a given figure, AD is a straight line, OP is perpendicular to AD and O is the centre of both circles. If OA = 20 cm, OB = 15 cm and OP = 12 cm, then what is AB equal to?",
    options: ["7 cm", "8 cm", "10 cm", "12 cm"],
    answer: 0
  },
  {
    id: 92,
    question: "In a given figure, two secants intersect outside a circle at A. If AP = 3 cm, PB = 5 cm, AQ = 2 cm and QC = x, then what is the value of x?",
    options: ["6 cm", "8 cm", "10 cm", "12 cm"],
    answer: 2
  },
  {
    id: 93,
    question: "ABCD is a quadrilateral, the sides of which touch a circle. Which one of the following is correct?",
    options: ["AB + AD = CB + CD", "AB : CD = AD : BC", "AB + CD = AD + BC", "AB : AD = CB : CD"],
    answer: 2
  },
  {
    id: 94,
    question: "ABC is an equilateral triangle inscribed in a circle with AB = 5 cm. Let the bisector of the angle A meet BC in X and the circle in Y. What is the value of AX.AY?",
    options: ["16 cm²", "20 cm²", "25 cm²", "30 cm²"],
    answer: 2
  },
  {
    id: 95,
    question: "The locus of the mid-points of all equal chords in a circle is",
    options: ["The circumference of the circle concentric with the given circle and having radius equal to the length of the chords.", "The circumference of the circle concentric with the given circle and having radius equal to the distance of the chords from the centre.", "The circumference of the circle concentric with the given circle and having radius equal to half of the radius of the given circle.", "The circumference of the circle concentric with the given circle and having radius equal to half of the distance of the chords from the centre."],
    answer: 1
  },
  {
    id: 96,
    question: "If the angle between the radii of a circle is 130°, then the angle between the tangents at the ends of the radii is",
    options: ["90°", "70°", "50°", "40°"],
    answer: 2
  },
  {
    id: 97,
    question: "Which one of the following statements is not correct with reference to a histogram?",
    options: ["Frequency curve is obtained by joining the mid points of the top of the adjacent rectangles with smooth curves", "Histogram is drawn for continuous data", "The height of the bar is proportional to the frequency of that class", "Mode of the distribution can be obtained from the histogram"],
    answer: 2
  },
  {
    id: 98,
    question: "Consider the following pairs of numbers: I. (8, 12) II. (9, 11) III. (6, 24). Which pairs of number have the same harmonic means?",
    options: ["I and II", "II and III", "I and III", "I, II and III"],
    answer: 2
  },
  {
    id: 99,
    question: "The arithmetic mean of 100 numbers was computed as 89.05. It was later found that two numbers 92 and 83 have been misread as 192 and 33, respectively. What is the correct arithmetic mean of the numbers?",
    options: ["88.55", "87.55", "89.55", "Cannot be determined"],
    answer: 0
  },
  {
    id: 100,
    question: "Which one of the following relations for the numbers 10, 7, 8, 5, 6, 8, 5, 8 and 6 is correct?",
    options: ["Mean = Median", "Mean = Mode", "Mean > Median", "Mean > Mode"],
    answer: 0
  }

  ]),
  generateTest(8, "Mock Test 8", "Mix Questions", "from-teal-400 via-emerald-500 to-green-600", [
    {
    id: 1,
    question: "A ten-digit number is divisible by 4 as well as by 5. What could be the possible digit at the ten's place in the given number?",
    options: ["0, 1, 2, 4 or 6", "1, 2, 4, 6 or 8", "2, 3, 4, 6 or 8", "0, 2, 4, 6 or 8"],
    answer: 3
  },
  {
    id: 2,
    question: "let p denote the product 2, 3, 5, 59, 61 of all primes from 2 to 61. Consider the sequence p+n (2 ≤ n ≤ 59). What is the number of primes in this sequence (where n is a natural number)?",
    options: ["0", "16", "17", "58"],
    answer: 0
  },
  {
    id: 3,
    question: "What is the sum of positive integers less than 100 which leave a remainder 1 when divided by 3 and leave a remainder 2 when divided by 4?",
    options: ["416", "620", "1250", "1314"],
    answer: 0
  },
  {
    id: 4,
    question: "What least value must be given to *, so that the number 84705*2 is divisible by 9?",
    options: ["0", "1", "2", "3"],
    answer: 1
  },
  {
    id: 5,
    question: "If k is any even positive integer, then (k² + 2k) is",
    options: ["divisible by 24", "divisible by 8 but may not be divisible by 24", "divisible by 4 but may not be divisible by 8", "divisible by 2 but may not be divisible by 4"],
    answer: 1
  },
  {
    id: 6,
    question: "What is the number of prime factors of 30030?",
    options: ["4", "5", "6", "None of these"],
    answer: 2
  },
  {
    id: 7,
    question: "What number should be added to 231228 to make it exactly divisible by 33?",
    options: ["1", "2", "3", "4"],
    answer: 2
  },
  {
    id: 8,
    question: "The two digit number, which when divided by sum of the digit and product of the digits, respectively. The remainder is same and the difference of quotients is one, the number digit is",
    options: ["14", "23", "32", "41"],
    answer: 2
  },
  {
    id: 9,
    question: "19⁵ + 21⁵ is divisible by",
    options: ["Only 10", "Only 20", "Both 10 and 20", "Neither 10 nor 20"],
    answer: 2
  },
  {
    id: 10,
    question: "Consider all those two-digits positive integers less than 50, which when divided by 4 yield unity as remainder. What is their sum?",
    options: ["310", "314", "218", "323"],
    answer: 0
  },
  {
    id: 11,
    question: "What is the maximum value of m if the number N = 35 × 45 × 55 × 60 × 124 × 75 is divisible by 5^m?",
    options: ["4", "5", "6", "7"],
    answer: 2
  },
  {
    id: 12,
    question: "What is the remainder when 4⁹⁶ is divided by 6?",
    options: ["4", "3", "2", "1"],
    answer: 0
  },
  {
    id: 13,
    question: "If the HCF of (x² + x - 12) and (2x² - kx - 9) is (x - k), then what is the value of k?",
    options: ["-3", "3", "-4", "4"],
    answer: 1
  },
  {
    id: 14,
    question: "What is the smallest positive integer which when divided by 4, 5, 8 and 9 leaves remainder 3, 4, 7 and 8, respectively?",
    options: ["119", "319", "359", "719"],
    answer: 2
  },
  {
    id: 15,
    question: "The sum of two numbers is 232 and their HCF is 29. What is the number of such pairs of numbers satisfying the above condition?",
    options: ["One", "Two", "Four", "None of these"],
    answer: 1
  },
  {
    id: 16,
    question: "For any integers 'a' and 'b' with HCF (a,b)=1, what is HCF (a + b, ab) equal to?",
    options: ["It is always 1", "It is always 2", "Either 1 or 2", "None of these"],
    answer: 2
  },
  {
    id: 17,
    question: "Which one is the largest among the following?",
    options: ["0.725", "0.7255...", "0.72525...", "0.725725..."],
    answer: 3
  },
  {
    id: 18,
    question: "Which is the largest number among √2, ∛3, ⁶√6 and ¹²√12?",
    options: ["√2", "∛3", "⁶√6", "(4)^(1/4)"],
    answer: 1
  },
  {
    id: 19,
    question: "What is the value of 1/(1+√2) + 1/(√2+√3) + .... + 1/(√15+√16)?",
    options: ["0", "1", "2", "3"],
    answer: 3
  },
  {
    id: 20,
    question: "10% of the inhabitants of a certain city left that city. Later on 10% of the remaining inhabitants of that city again left the city. What is the remaining percentage of population of that city?",
    options: ["80%", "80.4%", "80.6%", "81%"],
    answer: 3
  },
  {
    id: 21,
    question: "A man losses 20% of his money. After spending 25% of the remaining, he has Rs 480 left. What is the amount of money he originally had?",
    options: ["Rs 600", "Rs 720", "Rs 800", "Rs 840"],
    answer: 2
  },
  {
    id: 22,
    question: "6 years hence a father's age will be three times his son's age and three years ago father was nine times as old as his son. What is the present age of father?",
    options: ["48 years", "42 years", "36 years", "30 years"],
    answer: 3
  },
  {
    id: 23,
    question: "The sum of the age of a father and the age of a son is 75 years. If the product of their ages before 5 years was 750, then what is the present age of the father?",
    options: ["60 years", "55 years", "52 years", "50 years"],
    answer: 1
  },
  {
    id: 24,
    question: "In a class, the number of boys is more than the number of girls by 12% of the total students. What is the ratio of number of boys to that of girls?",
    options: ["11:14", "14:11", "28:25", "25:28"],
    answer: 1
  },
  {
    id: 25,
    question: "Two numbers are in the ratio 2: 3. If 9 is added to each number, they will be in the ratio 3: 4. What is the product of the two numbers?",
    options: ["360", "480", "486", "512"],
    answer: 2
  },
  {
    id: 26,
    question: "16 litres of a mixture contains milk and water in the ratio 5:3. If 4 litres of milk is added to this mixture, the ratio of milk to water in the new mixture would be",
    options: ["2:1", "7:3", "4:3", "8:3"],
    answer: 1
  },
  {
    id: 27,
    question: "The mean weight of 150 students in a class is 60 kg. The mean weight of boys is 70 kg and that of girls is 55 kg, what is the number of boys in the class?",
    options: ["50", "60", "75", "100"],
    answer: 0
  },
  {
    id: 28,
    question: "If the rate of interest is 10% per annum and is compound half-yearly, then the principle of Rs 400 in 3/2 years will amount to",
    options: ["Rs 463.00", "Rs 463.05", "Rs 463.15", "Rs 463.20"],
    answer: 1
  },
  {
    id: 29,
    question: "A sum of money becomes 3 times in 5 years. In how many years will the same sum become 6 times at the same rate of simple interest?",
    options: ["15 years", "12.5 years", "10 years", "7.5 years"],
    answer: 1
  },
  {
    id: 30,
    question: "In respect of a bill of Rs 10000, what is the difference between a discount of 40% and two successive discounts of 36% and 4%?",
    options: ["Rs 0", "Rs 144", "Rs 256", "Rs 400"],
    answer: 1
  },
  {
    id: 31,
    question: "A man bought a number of oranges at 3 for a rupee and an equal number at 2 for a rupee. At what price per dozen should he sell them to make a profit of 20%?",
    options: ["Rs 4", "Rs 5", "Rs 6", "Rs 7"],
    answer: 2
  },
  {
    id: 32,
    question: "Two lots of onions with equal quantity, one costing Rs 10 per kg and the other costing Rs 15 per kg, are mixed together and whole lot is sold at Rs 15 per kg. What is the profit or loss?",
    options: ["10% loss", "10% profit", "20% profit", "20% loss"],
    answer: 2
  },
  {
    id: 33,
    question: "A train 110 m long is running with a speed of 60 km/h. What is the time in which it will pass a man who starts from the engine running at the speed of 6 km/h in the direction opposite to that of the train?",
    options: ["5 s", "6 s", "10 s", "15 s"],
    answer: 1
  },
  {
    id: 34,
    question: "A motorboat takes 2 h to travel a distance of 9 km down the current and it takes 6 h to travel the same distance against the current. What is the speed of the boat in still water (in km/hr)?",
    options: ["3", "2", "1.5", "1"],
    answer: 0
  },
  {
    id: 35,
    question: "A sailor sails a distance of 48 km along the flow of a river in 8 h. If it takes 12 h return the same distance, then the speed of the flow of the river is",
    options: ["0.5 km/h", "1 km/h", "1.5 km/h", "2 km/h"],
    answer: 1
  },
  {
    id: 36,
    question: "In a flight of 600 km, an aircraft was slowed down due to bad weather. Its average speed for the trip was reduced by 200 km/hr and the time of flight increased by 30 minutes. The duration of the flight is",
    options: ["1 hour", "2 hours", "3 hours", "4 hours"],
    answer: 0
  },
  {
    id: 37,
    question: "If one man or two women or three boys can do a piece of work in 55 days, then one man, one woman and one boy will do it how many days?",
    options: ["20 days", "30 days", "40 days", "50 days"],
    answer: 1
  },
  {
    id: 38,
    question: "X completes a job in 2 days and Y completes it in 3 days and Z takes 4 days to complete it. If they work together and get Rs 3900 for the job, then how much amount does Y get?",
    options: ["Rs 1800", "Rs 1200", "Rs 900", "Rs 800"],
    answer: 1
  },
  {
    id: 39,
    question: "20 workers working for 5 h per day complete a work in 10 days. If 25 workers are employed to work 10 h per day, what is the time required to complete the work?",
    options: ["4 days", "5 days", "6 days", "8 days"],
    answer: 0
  },
  {
    id: 40,
    question: "There are two taps A and B to fill up a water tank. The tank can be filled in 40 min, if both taps are on. The same tank can be filled in 60 min, if tap A alone is on. How much time will tap B alone take, to fill up the same tank?",
    options: ["64 min", "80 min", "96 min", "120 min"],
    answer: 3
  },
  {
    id: 41,
    question: "A stock of food is enough for 240 men for 48 days. How long will the same stock last for 160 men?",
    options: ["54 days", "60 days", "64 days", "72 days"],
    answer: 3
  },
  {
    id: 42,
    question: "If (a+b=3), then what is the value of (a³+b³+9ab)?",
    options: ["18", "27", "81", "Cannot be determined"],
    answer: 1
  },
  {
    id: 43,
    question: "Which one of the following is a factor of 2x³ - 3x² - 11x + 6?",
    options: ["x+1", "x-1", "x+2", "x-2"],
    answer: 2
  },
  {
    id: 44,
    question: "If x(x+y+z)=9, y(x+y+z)=16 and z(x+y+z)=144, then what is x equal to?",
    options: ["9/5", "9/7", "9/13", "16/13"],
    answer: 2
  },
  {
    id: 45,
    question: "If (x-3) is a factor of (x²+4px-11p), then what is the value of p?",
    options: ["-9", "-3", "-1", "1"],
    answer: 0
  },
  {
    id: 46,
    question: "If (x+k) is the common factor of x²+ax+b and x²+cx+d, then what is k equal to?",
    options: ["(d-b)/(c-a)", "(d-b)/(a-c)", "(d+b)/(c+a)", "(d-b)/(c+a)"],
    answer: 0
  },
  {
    id: 47,
    question: "Let x ∈ {2, 3, 4} and y ∈ {4, 6, 9, 10}. If A be the set of all order pairs (x, y) such that x is a factor of y. Then, how many elements does the set A contain?",
    options: ["12", "10", "7", "6"],
    answer: 3
  },
  {
    id: 48,
    question: "Under which one of the following conditions is the trigonometrical identity sin x / (1+cos x) = (1-cos x) / sin x true?",
    options: ["x is not a multiple of 360°", "x is not an odd multiple of 180°", "x is not a multiple of 180°", "None of the above"],
    answer: 2
  },
  {
    id: 49,
    question: "Which one of the following statements is true in respect of the expression sin 31° + sin 32°?",
    options: ["Its value is 0", "Its value is 1", "Its value is less than 1", "Its value is greater than 1"],
    answer: 3
  },
  {
    id: 50,
    question: "What is the expression: (sin⁴x - cos⁴x + 1)cosec²x equal to?",
    options: ["1", "2", "0", "-1"],
    answer: 1
  },
  {
    id: 51,
    question: "If clock started at noon, then what is the angle turned by hour hand at 3:45 pm?",
    options: ["67.5º", "97.5º", "112.5º", "142.5º"],
    answer: 2
  },
  {
    id: 52,
    question: "If cos x / (1+cosec x) + cos x / (cosec x - 1) = 2, then which one of the following is one of the values of x?",
    options: ["π/2", "π/3", "π/4", "π/6"],
    answer: 2
  },
  {
    id: 53,
    question: "If cot θ = 8/15, then what is the value of √((1-cos θ)/(1+cos θ)) where θ is a positive acute angle?",
    options: ["1/5", "2/5", "3/5", "4/5"],
    answer: 2
  },
  {
    id: 54,
    question: "For what value of θ is (sin θ + cosec θ) = 2.5, where 0 < θ < 90°?",
    options: ["30°", "45°", "60°", "90°"],
    answer: 0
  },
  {
    id: 55,
    question: "If 0 ≤ θ ≤ π/2 and cos θ + √3 sin θ = 2 then what is the value of θ?",
    options: ["π/3", "π/4", "π/6", "π/2"],
    answer: 0
  },
  {
    id: 56,
    question: "What is cot 15º cot 20º cot 70º cot 75º equal to?",
    options: ["-1", "0", "1", "2"],
    answer: 2
  },
  {
    id: 57,
    question: "How many degrees are there in an angle which equals two-third of its complement?",
    options: ["36º", "45º", "48°", "60º"],
    answer: 0
  },
  {
    id: 58,
    question: "If x lies in the first quadrant and cos x = 5/13, what is the value of tan x - cot x?",
    options: ["-139/60", "139/60", "119/60", "None of these"],
    answer: 2
  },
  {
    id: 59,
    question: "The angle of elevation and angle of depression both are measured with",
    options: ["the vertical only", "the horizontal line only", "both horizontal and vertical", "None of the above"],
    answer: 1
  },
  {
    id: 60,
    question: "The angle of elevation of the tip of a tower from a point on the ground is 45º. Moving 21 m directly towards the base of the tower, the angle of elevation changes to 60º. What is the height of the tower, to the nearest meter?",
    options: ["48 m", "49 m", "50 m", "51 m"],
    answer: 2
  },
  {
    id: 61,
    question: "A chord AB of a circle of radius 20 cm makes a right angle at the centre of the circle. What is the area of the minor segment in cm²? (take p=3.14)",
    options: ["31.4 cm²", "57 cm²", "62.8 cm²", "114 cm²"],
    answer: 3
  },
  {
    id: 62,
    question: "A rectangular area of 6 sq m is to be painted on a 3m x 4m board leaving a border of uniform width on all sides. What should be the width of the border?",
    options: ["0.25 m", "0.5 m", "1 m", "3 m"],
    answer: 1
  },
  {
    id: 63,
    question: "If a lawn 30 m long and 16 m wide is surrounded by a path 2 m wide, then what is the area of the path?",
    options: ["200 m²", "280 m²", "300 m²", "320 m²"],
    answer: 0
  },
  {
    id: 64,
    question: "The perimeter of a rectangle is 82 m and its area is 400 sq m. What is the breadth of the rectangle?",
    options: ["18 m", "16 m", "14 m", "12 m"],
    answer: 1
  },
  {
    id: 65,
    question: "A hospital room is to accommodate 56 patients. It should be done in such a way that every patient gets 2.2 m² of floor and 8.8 m³ of space. If the length of the room is 14 m, then breadth and the height of the room are respectively",
    options: ["8.8 m, 4 m", "8.4 m, 4.2 m", "8 m, 4 m", "7.8 m, 4.2 m"],
    answer: 0
  },
  {
    id: 66,
    question: "A rectangle of maximum area is drawn inside a circle of diameter 5 cm. What is the maximum area of such a rectangle?",
    options: ["25 cm²", "12 cm²", "12.5 cm²", "None of these"],
    answer: 2
  },
  {
    id: 67,
    question: "An iron block is in the form of a cylinder of 1.5 m diameter and 3.5 m length. The block is to be rolled into the form of a bar, having a square section of side 5 cm. What will be the length of the bar?",
    options: ["2375 m", "2475 m", "2575 m", "2600 m"],
    answer: 1
  },
  {
    id: 68,
    question: "The ratio of the surface areas of two hemispheres is 4: 1. What is the ratio of their volumes?",
    options: ["8:1", "4:1", "3:1", "2:1"],
    answer: 0
  },
  {
    id: 69,
    question: "What is the total surface area of a one-side open cubical box of outer side of length 5 cm and thickness 0.5 cm?",
    options: ["125 sq cm", "214 sq cm", "180 sq cm", "None of these"],
    answer: 3
  },
  {
    id: 70,
    question: "A cylindrical can of internal diameter 24 cm contains water. A solid sphere of radius 6 cm is completely immersed in water in the cylinder. The water level increases by",
    options: ["0.25 cm", "0.5 cm", "2 cm", "3 cm"],
    answer: 2
  },
  {
    id: 71,
    question: "Smaller lead shots are to be prepared by using the material of a spherical lead shot of radius 1 cm. Some possibilities are listed in the statements given below: I. The material is just sufficient to prepare 8 shots each of radius 0.5 cm. II. A shot of radius 0.75 cm and a second shot of radius 0.8 cm can be prepared from the available material. Which of the above statements is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 72,
    question: "A solid cylinder of height 9 m has its curved surface area equal to one-third of the total surface area. What is the radius of the base?",
    options: ["9 m", "18 m", "27 m", "30 m"],
    answer: 1
  },
  {
    id: 73,
    question: "The surface area of a sphere is 616 sq cm. If its radius is changed so that the area gets reduced by 75%, then the radius becomes",
    options: ["1.6 cm", "2.3 cm", "2.5 cm", "3.5 cm"],
    answer: 3
  },
  {
    id: 74,
    question: "The total surface area of a cube is 150 sq cm. What is its volume?",
    options: ["64 cu cm", "81 cu cm", "125 cu cm", "160 cu cm"],
    answer: 2
  },
  {
    id: 75,
    question: "The volume of a cube is numerically equal to sum of its edges. What is the total surface area in square units?",
    options: ["12", "36", "72", "144"],
    answer: 2
  },
  {
    id: 76,
    question: "From a solid wooden right circular cylinder, a right circular cone whose radius and height are same as the radius and height of the cylinder, respectively is curved out. What is the ratio of the volume of the utilized wood to that of the wasted wood?",
    options: ["1:2", "2:1", "2:3", "1:3"],
    answer: 1
  },
  {
    id: 77,
    question: "A tent is in the form of a right circular cylinder surmounted by a cone. The diameter of the cylinder is 24 m. The height of the cylindrical portion is 11 m, while the vertex of the cone is 16 m above the ground. What is the area of the curved surface for conical portion?",
    options: ["3434/9 sq m", "3431/8 sq m", "3432/7 sq m", "3234/7 sq m"],
    answer: 2
  },
  {
    id: 78,
    question: "What is the surface area of the double cone so formed?",
    options: ["1101.2 cm²", "1111.4 cm²", "1310.4 cm²", "1318.8 cm²"],
    answer: 3
  },
  {
    id: 79,
    question: "Water flows through a cylindrical pipe of internal diameter 7 cm at the rate of 5 m/s. The time, in minutes, the pipe would take to fill an empty rectangular tank 4m x 3m x 2.31m is",
    options: ["28", "24", "20", "12"],
    answer: 1
  },
  {
    id: 80,
    question: "Let AB and AC be two rays intersecting at A. If D, E be the points lying on AB, AC respectively and P be the point such that P divides the line DE such that PD: PE = AD: AE. Then, what is the locus of the point P?",
    options: ["The angle bisector of angle A", "The angle trisect or of angle A", "The perpendicular bisector of angle A", "None of the above"],
    answer: 0
  },
  {
    id: 81,
    question: "If the arms of one angle are respectively parallel to the arms of another angle, then the two angles are",
    options: ["neither equal nor supplementary", "not equal but supplementary", "equal but not supplementary", "either equal or supplementary"],
    answer: 1
  },
  {
    id: 82,
    question: "AB, EF and CD are parallel lines. If EG = 5 cm, GC = 10 cm, AB = 15 cm and DC = 18 cm, then what is the value of AC?",
    options: ["20 cm", "24 cm", "25 cm", "28 cm"],
    answer: 0
  },
  {
    id: 83,
    question: "Consider the following statements: I. If two triangles are equiangular, then they are similar. II. If two triangles have equal area, then they are similar. Which of the statements given above is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 84,
    question: "Consider the following statement in respect of an equilateral triangle ABC. I. There is a point P inside the triangle ABC such that each of its sides subtends an angle of 120º at P. II. There is a point P inside the triangle ABC such that the ∆PBC is obtuse angled and A is the orthocenter of triangle PBC. Which of the above statements is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 85,
    question: "If triangles ABC and DEF are similar such that 2AB = DE and BC = 8 cm, then what is EF equal to?",
    options: ["16 cm", "12 cm", "10 cm", "8 cm"],
    answer: 0
  },
  {
    id: 86,
    question: "In a triangle ABC, AD is perpendicular of BC and BE is perpendicular to AC. Which of the following is correct?",
    options: ["CE x CB = CA x CD", "CE x CA = CD x CB", "AD x BD = AE x BE", "AB x AC = AD x BE"],
    answer: 2
  },
  {
    id: 87,
    question: "The in circle of a quadrilateral of perimeter 2p has radius r. What is the area of the quadrilateral?",
    options: ["p(r+1)", "2pr", "pr", "None of these"],
    answer: 2
  },
  {
    id: 88,
    question: "ABCD is a trapezium with parallel sides AB=2 cm and DC=3 cm. E and F are the mid-points of the non parallel sides. The ratio of area of ABFE to area of EFCD is",
    options: ["9:10", "8:9", "11:9", "9:11"],
    answer: 2
  },
  {
    id: 89,
    question: "If each interior angle of a regular polygon is 135° then the number of diagonals of the polygon is equal to",
    options: ["54", "48", "20", "18"],
    answer: 2
  },
  {
    id: 90,
    question: "In the figure given above, the ∠AOC is 100°, where O is the centre of the circle. What is the ∠ABC?",
    options: ["100°", "80°", "120°", "130°"],
    answer: 3
  },
  {
    id: 91,
    question: "In the figure given above, O is the centre of the circle. What is ∠AOC?",
    options: ["160°", "150°", "120°", "100°"],
    answer: 3
  },
  {
    id: 92,
    question: "In the figure given above, O is the centre of a circle circumscribing a quadrilateral ABCD. If AB = BC and ∠BAC = 40°, then what is ∠ADC equal to?",
    options: ["50°", "60°", "70°", "80°"],
    answer: 3
  },
  {
    id: 93,
    question: "The diameter of two circles are 18 cm and 8 cm. The distance between their centres is 13 cm. What is the number of common tangents?",
    options: ["1", "2", "3", "None of these"],
    answer: 2
  },
  {
    id: 94,
    question: "Two unequal circle are touching each other externally at P, APB and CPD are two secants cutting the circles at A, B, C and D. Which one of the following is correct?",
    options: ["ACBD is parallelogram", "ACBD is a trapezium", "ACBD is a rhombus", "None of the above"],
    answer: 3
  },
  {
    id: 95,
    question: "Consider a circle with centre at O and radius r. Points A and B lie on its circumference and a point M lies outside of it such that M, A and O lie on the same straight line. Then, the ratio of MA to MB is",
    options: ["equal to 1", "equal to r", "greater than 1", "less than 1"],
    answer: 3
  },
  {
    id: 96,
    question: "Out of two concentric circles, the diameter of the outer circle is 26 cm and the chord MN of length 24cm is tangent to the inner circle. The radius of the inner circle is",
    options: ["5 cm", "6 cm", "8 cm", "10 cm"],
    answer: 0
  },
  {
    id: 97,
    question: "Assume that population densities of 5 major states of India are given. Which one of the following diagrams is suitable to represent the data?",
    options: ["Single bar diagram", "Percentage bar diagram", "Pie diagram", "Since population density is a ratio, it cannot be represented by any diagram"],
    answer: 2
  },
  {
    id: 98,
    question: "What is the weighted mean of first 10 natural numbers whose weights are equal to the corresponding number?",
    options: ["7", "5.5", "5", "4.5"],
    answer: 0
  },
  {
    id: 99,
    question: "Consider the following statements in respect of a histogram: I. The histogram consists of vertical rectangular bars with a common base such that there is no gap between consecutive bars. II. The height of the rectangle is determined by the frequency of the class it represents. Which of the statements given above is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 100,
    question: "The mean of 100 values is 45. If 15 is added to each of the first forty values and 5 is subtracted from each of the remaining sixty values, the new mean becomes",
    options: ["45", "48", "51", "55"],
    answer: 1
  }
  ]),
  generateTest(9, "Mock Test 9", "Mix Questions", "from-yellow-400 via-amber-500 to-orange-500", [
    {
    id: 1,
    question: "Which one of the following numbers is a composite number?",
    options: ["589", "571", "569", "563"],
    answer: 0
  },
  {
    id: 2,
    question: "One dividing 4996 by a certain number, the quotient is 62 and the remainder is 36. What is the divisor?",
    options: ["80", "85", "90", "95"],
    answer: 0
  },
  {
    id: 3,
    question: "If we divide a positive integer by another positive integer, what is the resulting number?",
    options: ["It is always a natural number", "It is always an integer", "It is a rational number", "It is an irrational number"],
    answer: 2
  },
  {
    id: 4,
    question: "The remainder on dividing given integers a and b by 7 are, respectively 5 and 4. What is the remainder when a b is divided by 7?",
    options: ["3", "4", "5", "6"],
    answer: 3
  },
  {
    id: 5,
    question: "The product of a rational number and an irrational number is",
    options: ["a natural number", "an irrational number", "a composite number", "a rational number"],
    answer: 1
  },
  {
    id: 6,
    question: "The largest integer that divides product of any four consecutive integers is",
    options: ["4", "6", "12", "24"],
    answer: 3
  },
  {
    id: 7,
    question: "The pair of numbers which are relatively prime to each other is",
    options: ["(68, 85)", "(65, 91)", "(92, 85)", "(102, 153)"],
    answer: 2
  },
  {
    id: 8,
    question: "If N, (N+2) and (N+4) are prime number, then the number of possible solutions for N are",
    options: ["1", "2", "3", "None of these"],
    answer: 0
  },
  {
    id: 9,
    question: "Consider the following statements: I. To obtain prime numbers less than 121, we have to reject all the multiples of 2, 3, 5 and 7. II. Every composite number less than 121 is divisible by a prime number. Which of the statements given above is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 10,
    question: "What is the remainder when 4^1012 is divided by 7?",
    options: ["1", "2", "3", "4"],
    answer: 3
  },
  {
    id: 11,
    question: "A light was seen regularly at an interval of 13 seconds. It was seen for the first time at 1 hour 54 minutes 50 seconds (a.m.) and the last time at 3 hours 17 minutes 49 seconds (a.m.). How many times was the light seen?",
    options: ["375", "378", "383", "384"],
    answer: 3
  },
  {
    id: 12,
    question: "A person has four iron bars whose lengths are 24 m, 36 m, 48 m and 72 m respectively. This person wants to cut pieces of same length from each of four bars. What is the least number of total pieces if he is to cut without any wastage?",
    options: ["10", "15", "20", "25"],
    answer: 1
  },
  {
    id: 13,
    question: "21 mango trees, 42 apple trees and 56 orange trees have to be planted in rows such that each row contains the same number of trees of one variety only. What is the minimum number of rows in which the above trees may be planted?",
    options: ["3", "15", "17", "20"],
    answer: 2
  },
  {
    id: 14,
    question: "What is the sum of the digits of the least number which when divided by 52, leaves 33 as remainder, when divided by 78 leaves 59 and when divided by 117, leaves 98 as remainder?",
    options: ["17", "18", "19", "21"],
    answer: 0
  },
  {
    id: 15,
    question: "What is the greatest number that divides 13850 and 17030 and leaves a remainder 17?",
    options: ["477", "159", "107", "87"],
    answer: 1
  },
  {
    id: 16,
    question: "The LCM of two intergers is 1237. What is their HCF?",
    options: ["37", "19", "1", "Cannot be determined"],
    answer: 2
  },
  {
    id: 17,
    question: "What is 27^1.2 * 5.5^2.6 * 2^0.6 equal to? (Based on original text options)",
    options: ["121.57", "121.75", "121.75", "None of these"],
    answer: 3
  },
  {
    id: 18,
    question: "What is/are the real value(s) of (256)^0.16 × (16)^0.18 ?",
    options: ["Only -4", "Only 4", "4, -4", "2, -2"],
    answer: 1
  },
  {
    id: 19,
    question: "If 27 × (81)^(2n+3) = 0, then what is m equal to ?",
    options: ["2n+5", "5n+6", "8n+3", "8n+15"],
    answer: 3
  },
  {
    id: 20,
    question: "A person spends 30% of monthly salary on rent, 25% on food, 20% on children's education and 12% on electricity and the balance of Rs 1040 on the remaining items. What is the monthly salary of the person?",
    options: ["8000", "9000", "9600", "10600"],
    answer: 0
  },
  {
    id: 21,
    question: "The price of an article is 25. After two successive cuts by the same percentage, the price becomes Rs 20.25. If each time the cut was x%, then",
    options: ["x=9", "x=10", "x=11", "x=11.5"],
    answer: 1
  },
  {
    id: 22,
    question: "The age of a mother, before two years, was eight times the age of their daughter. After 1 year, mother's age will be five times the daughter's age. After how many years from now the mother's age will become three times the daughter's age?",
    options: ["6 years", "8 years", "10 years", "12 years"],
    answer: 1
  },
  {
    id: 23,
    question: "If the ratio of x to y is 25 times the ratio of y to x, then what is the ratio of x to y?",
    options: ["1:5", "5:1", "25:1", "1:25"],
    answer: 1
  },
  {
    id: 24,
    question: "A certain amount of money has be divided between two persons P and Q in the ratio 3: 5. But it was divided in the ratio 2: 3 and thereby Q loses Rs 10. What was the amount?",
    options: ["Rs 250", "Rs 300", "Rs 350", "Rs 400"],
    answer: 3
  },
  {
    id: 25,
    question: "A milkman bought 15 kg of milk and mixed 3 kg of water in it. If the price per kg of the mixture becomes Rs 22, what is cost price of the milk per kg?",
    options: ["Rs 28.00", "Rs 26.40", "Rs 24.00", "Rs 22.00"],
    answer: 2
  },
  {
    id: 26,
    question: "How much tea at Rs 9 per kg must be mixed with 100 kg of superior tea at Rs 13.50 per kg to give an average price of Rs 11 per kg?",
    options: ["85 kg", "120 kg", "125 kg", "130 kg"],
    answer: 2
  },
  {
    id: 27,
    question: "If the average of A and B is 30, the average of C and D is 20, then which of the following is/are correct? I. The average of B and C must be greater than 25. II. The average of A and D must be less than 25.",
    options: ["Only I", "Only II", "Either I or II", "Neither I nor II"],
    answer: 3
  },
  {
    id: 28,
    question: "The simple interest on a certain sum of money for 3 years at 8% per annum is half the compound interest on Rs 4000 for 2 years at 10% per annum. What is the sum placed on simple interest?",
    options: ["Rs 1550", "Rs 1650", "Rs 1750", "Rs 2000"],
    answer: 2
  },
  {
    id: 29,
    question: "The difference between compound interest and simple interest for 2 yr at the rate of 10% over principal amount of Rs X is Rs 10. What is the value of X?",
    options: ["Rs 100", "Rs 1000", "Rs 500", "Rs 5000"],
    answer: 1
  },
  {
    id: 30,
    question: "Successive discounts of 25/2% and 15/2% are given on the marked price of a cupboard. If the customer pays Rs 2590, then what is the marked price?",
    options: ["Rs 3108", "Rs 3148", "Rs 3200", "Rs 3600"],
    answer: 2
  },
  {
    id: 31,
    question: "The marked price of a machine is Rs 18000. By selling it at a discount of 20%, the loss is 4%. What is the cost price of the machine?",
    options: ["Rs 10000", "Rs 12000", "Rs 14000", "Rs 15000"],
    answer: 3
  },
  {
    id: 32,
    question: "A trader marks 10% higher than the cost price. He then gives a discount of 10% on the marked price. In this kind of sales how much per cent does the trader gain or loss?",
    options: ["5% gain", "2% gain", "1% loss", "3% loss"],
    answer: 2
  },
  {
    id: 33,
    question: "A shopkeeper sells his articles at their cost price but uses a faulty balance which reads 1000g for 800g. What is his actual profit percentage?",
    options: ["25%", "20%", "40%", "30%"],
    answer: 0
  },
  {
    id: 34,
    question: "A boy walks from his house to school at 2.5 km/h and arrives 12 min late. The next day he walks at 4 km/h and reaches the school 15 min earlier. What is the distance from his house to school?",
    options: ["2 km", "2.5 km", "3 km", "3.5 km"],
    answer: 2
  },
  {
    id: 35,
    question: "A man can walk uphill at the rate of 2.5 km/h and downhill at the rate of 3.25 km/h. If the total time required to walk a certain distance up the hill and return to the starting position is 4 h 36 min, what is the distance he walked up the hill?",
    options: ["3.5 km", "4.5 km", "5.5 km", "6.5 km"],
    answer: 3
  },
  {
    id: 36,
    question: "A train running at the speed of 72 km/h goes past a pole in 15 s. What is the length of the train?",
    options: ["150 m", "200 m", "300 m", "350 m"],
    answer: 2
  },
  {
    id: 37,
    question: "A runs 5/3 times as fast as B. If A gives B a start of 80 m, how far must the winning post from the starting point be so that A and B might reach it at the same time?",
    options: ["200 m", "300 m", "270 m", "160 m"],
    answer: 0
  },
  {
    id: 38,
    question: "Two taps can fill a tub in 5 min and 7 min respectively. A pipe can empty it in 3 min. If all the three are kept open simultaneously, when will the tub be full?",
    options: ["60 min", "85 min", "90 min", "105 min"],
    answer: 3
  },
  {
    id: 39,
    question: "Consider the following statements: I. If 18 men can earn Rs 1440 in 5 days, then 10 men can earn Rs 1280 in 6 days. II. If 16 men can earn Rs 1120 in 7 days, then 21 men can earn Rs 800 in 4 days. Which of the above statements is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 3
  },
  {
    id: 40,
    question: "4 goats or 6 sheeps can graze a field in 50 days. 2 goats and 9 sheeps can graze the field in",
    options: ["100 days", "75 days", "50 days", "25 days"],
    answer: 3
  },
  {
    id: 41,
    question: "76 ladies complete a job in 33 days. Due to some reason some ladies did not join the work and therefore, it was completed in 44 days. The number of ladies who did not report for the work is",
    options: ["17", "18", "19", "20"],
    answer: 2
  },
  {
    id: 42,
    question: "If (5x² + 14x + 2)² - (4x² - 5x + 7)² is divided by (x² + x + 1), what is the remainder?",
    options: ["-1", "0", "1", "2"],
    answer: 1
  },
  {
    id: 43,
    question: "Suppose p • q = 2p + 2q - pq, where p, q are natural numbers. If 8 • x = 4 then what is the value of x?",
    options: ["1", "2", "3", "4"],
    answer: 1
  },
  {
    id: 44,
    question: "The shadow of a pole 6 m high is 15 m long and at the same time the shadow of a tree is 25 m long. What is the height of the tree?",
    options: ["21 m", "10 m", "35 m", "None of these"],
    answer: 1
  },
  {
    id: 45,
    question: "What is the value of 3 × 0.3 × 0.03 × 0.003 × 30?",
    options: ["(0.09)³", "(0.009)³", "(0.0009)³", "None of these"],
    answer: 1
  },
  {
    id: 46,
    question: "What is the remainder when (1235 × 4523 × 2451) is divided by 12?",
    options: ["1", "3", "5", "7"],
    answer: 1
  },
  {
    id: 47,
    question: "In a school there are 30 teachers who teach Mathematics or Physics. Of these teachers, 20 teach Mathematics and 15 teach Physics, 5 teach both Mathematics and Physics. The number of teachers teaching only Mathematics is",
    options: ["5", "10", "15", "20"],
    answer: 2
  },
  {
    id: 48,
    question: "If sec θ = 13/5 then what is the value of (2 sin θ - 3 cos θ) / (4 sin θ - 9 cos θ)?",
    options: ["1", "2", "3", "4"],
    answer: 2
  },
  {
    id: 49,
    question: "Which one of the following is correct?",
    options: ["sin 35° > cos 55°", "cos 61° > 1/2", "sin 32° > 1/2", "tan 44° > 1"],
    answer: 2
  },
  {
    id: 50,
    question: "What is the value of cot²θ - (1/sin²θ)?",
    options: ["1/2", "-1", "-1/2", "3/2"],
    answer: 1
  },
  {
    id: 51,
    question: "If x cos 60° + y cos 0° = 3 and x sin 30° - y cot 45° = 2 then what is the value of x?",
    options: ["-1", "0", "1", "2"],
    answer: 3
  },
  {
    id: 52,
    question: "If (cos x / cos y) = n and (sin x / sin y) = m, then (m² - n²) sin²y is equal to",
    options: ["1 - n²", "1 + n²", "m²", "n²"],
    answer: 0
  },
  {
    id: 53,
    question: "(cos θ / (1 - sin θ)) - (cos θ / (1 + sin θ)) = 2 is satisfied by which one of the following values of θ?",
    options: ["π/2", "π/3", "π/4", "π/6"],
    answer: 2
  },
  {
    id: 54,
    question: "What is the angle subtended at the centre of a circle of radius 8 m after traversing 4π m along its circumference?",
    options: ["π/3", "π/2", "2π/3", "3π/4"],
    answer: 1
  },
  {
    id: 55,
    question: "ABC is a right triangle with right angle at A. If the value of tan B = 1/√3, then for any real k the length of the hypotenuse is of the form",
    options: ["3k", "2k", "5k", "9k"],
    answer: 1
  },
  {
    id: 56,
    question: "What is (sin⁶θ - cos⁶θ) / (sin²θ - cos²θ) equal to?",
    options: ["sin⁴θ - cos⁴θ", "1 - sin²θ cos²θ", "1 + sin²θ cos²θ", "1 - 3 sin²θ cos²θ"],
    answer: 1
  },
  {
    id: 57,
    question: "If A = π/6 and B = π/3, then which of the following is/are correct? I. sin A + sin B = cos A + cos B II. tan A + tan B = cot A + cot B",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 58,
    question: "If 3 sin x + 5 cos x = 5 then what is the value of (3 cos x - 5 sin x)?",
    options: ["0", "2", "3", "5"],
    answer: 2
  },
  {
    id: 59,
    question: "The angle of elevation of the top of an unfinished pillar at a point 150 m from its base is 30º. If the angle of elevation at the same point is to be 45º, then the pillar has to be raised to a height of how many metres?",
    options: ["59.4 m", "61.4 m", "62.4 m", "63.4 m"],
    answer: 3
  },
  {
    id: 60,
    question: "A ladder 20 m long is placed against a wall, so that the foot of the ladder is 10 m from the wall. The angle of inclination of the ladder to the horizontal will be",
    options: ["30°", "45°", "60°", "75°"],
    answer: 2
  },
  {
    id: 61,
    question: "From a rectangular metal sheet of sides 25 cm and 20 cm, a circular sheet as large as possible is cut-off. What is the area of the remaining sheet?",
    options: ["186 cm²", "144 cm²", "93 cm²", "72 cm²"],
    answer: 0
  },
  {
    id: 62,
    question: "If a wire of length 36 cm is bent in the form of a semi-circle, then what is the radius of the semi-circle?",
    options: ["9 cm", "8 cm", "7 cm", "6 cm"],
    answer: 2
  },
  {
    id: 63,
    question: "A grassy field has the shape of an equilateral triangle of side 6 m. A horse is tied to one of its vertices with a rope of length 4.2 m. The percentage of the total area of the field which is available for grazing is best approximated by",
    options: ["50%", "55%", "59%", "62%"],
    answer: 2
  },
  {
    id: 64,
    question: "If the circumferences of two circles are in the ratio 2: 3, then what is the ratio of their areas?",
    options: ["2:3", "4:9", "1:3", "8:27"],
    answer: 1
  },
  {
    id: 65,
    question: "What is the area between a square of side 10 cm and two inverted semi-circular, cross-sections each of radius 5 cm inscribed in the square?",
    options: ["17.5 cm²", "18.5 cm²", "20.5 cm²", "21.5 cm²"],
    answer: 0
  },
  {
    id: 66,
    question: "The sides of a triangular field are 41 m, 40 m and 9 m. The number of rose beds that can be prepared in the field if each rose bed, on an average, needs 900 square cm space, is",
    options: ["2000", "1800", "900", "800"],
    answer: 0
  },
  {
    id: 67,
    question: "From a wooden cylindrical block, whose diameter is equal to its height, a sphere of maximum possible volume is carved out. What is the ratio of the volume of the utilised wood to that of the wasted wood?",
    options: ["2:1", "1:2", "2:3", "3:2"],
    answer: 0
  },
  {
    id: 68,
    question: "A hollow cylindrical iron pipe of length 1.4 m has base radius 2.5 cm and thickness of the metal is 1 cm. What is the volume of the iron used in the pipe?",
    options: ["2640 cu cm", "2604 cu cm", "2460 cu cm", "None of these"],
    answer: 0
  },
  {
    id: 69,
    question: "A cylindrical vessel of base radius 14 cm is filled with water to some height. If a rectangular solid of dimensions 22 cm × 7 cm × 5 cm is immersed in it, what is the rise in water level?",
    options: ["0.5 cm", "1.0 cm", "1.25 cm", "1.5 cm"],
    answer: 2
  },
  {
    id: 70,
    question: "How many litres of water (approximately) can a hemispherical container of radius 21 cm hold?",
    options: ["19.4 L", "38.8 L", "194 L", "388 L"],
    answer: 0
  },
  {
    id: 71,
    question: "A cylinder having base of circumference 60 cm is rolling without sliding at a rate of 5 rounds per second. How much distance will the cylinder roll in 5 s?",
    options: ["15 m", "1.5 m", "7.5 m", "3 m"],
    answer: 0
  },
  {
    id: 72,
    question: "What is the height of the cone? (Question is likely missing context in the original doc)",
    options: ["9 cm", "12 cm", "13.5 cm", "18 cm"],
    answer: 0
  },
  {
    id: 73,
    question: "If the diameter of a sphere is doubled, then how does its surface area change?",
    options: ["It increases two times", "It increases three times", "It increases four times", "It increases eight times"],
    answer: 2
  },
  {
    id: 74,
    question: "A cardboard sheet in the form of a circular sector of radius 30 cm and central angle 144º is folded to make a cone. What is the radius of the cone?",
    options: ["12 cm", "18 cm", "21 cm", "None of these"],
    answer: 0
  },
  {
    id: 75,
    question: "What is the height of a solid cylinder of radius 5 cm and total surface area is 660 sq cm?",
    options: ["10 cm", "12 cm", "15 cm", "16 cm"],
    answer: 3
  },
  {
    id: 76,
    question: "If the ratio of the diameters of two spheres is 3: 5, then what is the ratio of their surface areas?",
    options: ["9:25", "9:10", "3:5", "27: 125"],
    answer: 0
  },
  {
    id: 77,
    question: "If the heights and the areas of the base of a right circular cone and a pyramid with square base are the same, then they have",
    options: ["same volume and same surface area", "same surface area but different volumes", "same volume but different surface areas", "different volumes and different surface areas"],
    answer: 2
  },
  {
    id: 78,
    question: "If 64 identical small spheres are made out of big sphere of diameter 8 cm, then what is surface area of each small sphere?",
    options: ["p cm²", "2p cm²", "4p cm²", "8p cm²"],
    answer: 2
  },
  {
    id: 79,
    question: "If the side of a cube is increased by 100%, then by what percentage is the surface area of the cube increased?",
    options: ["150%", "200%", "300%", "400%"],
    answer: 2
  },
  {
    id: 80,
    question: "If three metallic spheres of radii 6 cm, 8 cm and 10 cm are melted to form a single sphere, then the diameter of the new sphere will be",
    options: ["12 cm", "24 cm", "30 cm", "36 cm"],
    answer: 0
  },
  {
    id: 81,
    question: "The line segments AB and CD intersect at O, OF is the internal bisector of obtuse ANGLEBOC and OE is the internal bisector of acute ANGLEAOC. If ANGLEBOC = 130º what is the measure of ANGLEFOE?",
    options: ["90º", "110º", "115º", "120º"],
    answer: 0
  },
  {
    id: 82,
    question: "A triangle ABC is permitted to move around when its vertex A is fixed. What is the locus of the circumcenter?",
    options: ["A straight-line", "A circle", "A point", "A curve other than a circle"],
    answer: 1
  },
  {
    id: 83,
    question: "The sides of a triangle are 50 m, 40 m and 30 m. What is the length of the altitude of the vertex opposite to the side 50 m long?",
    options: ["22 m", "24 m", "25 m", "26 m"],
    answer: 1
  },
  {
    id: 84,
    question: "In a triangle, if sum of two angles is equal to the third angle (considering the interior angles only), then the triangle is",
    options: ["right angled", "acute angled", "equilateral", "obtuse angled"],
    answer: 0
  },
  {
    id: 85,
    question: "Consider the following statements I. If G is the centroid of DABC, then GA=GB=GC. II. If H is the orthocentre of DABC, then HA=HB=HC Which of the statements given above is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 1
  },
  {
    id: 86,
    question: "If AD is the internal angular bisector of triangle ABC with AB=3 cm and AC=1 cm then what is BD: BC equal to?",
    options: ["1:3", "1:4", "2:3", "3:4"],
    answer: 3
  },
  {
    id: 87,
    question: "Which one of the following figures has only one line of symmetry?",
    options: ["Rhombus", "Rectangle", "Isosceles trapezium", "Parallelogram"],
    answer: 2
  },
  {
    id: 88,
    question: "The area of a rectangle lies between 40 cm² and 45 cm². If one of the sides is 5 cm, then its diagonal lies between",
    options: ["8 cm and 10 cm", "9 cm and 11 cm", "10 cm and 12 cm", "11 cm and 13 cm"],
    answer: 1
  },
  {
    id: 89,
    question: "If a star figure is formed by elongating the sides of a regular pentagon, then the measure of each angle at the angular points of the star figure is",
    options: ["36°", "35°", "32°", "30°"],
    answer: 0
  },
  {
    id: 90,
    question: "If two circles C1 and C2 have three points in common, then which of the following is correct?",
    options: ["C1 and C2 are concentric", "C1 and C2 are the same circle", "C1 and C2 have different centres", "None of the above"],
    answer: 1
  },
  {
    id: 91,
    question: "In the figure given above, a circle is inscribed in a quadrilateral ABCD. Given that, BC=38cm, QB=27cm, DC=25cm and AD is perpendicular to DC. What is the radius of the circle?",
    options: ["11 cm", "14 cm", "15 cm", "16 cm"],
    answer: 1
  },
  {
    id: 92,
    question: "In the figure given above, angle AOB = 46°, AC and OB intersect each other at right angles. What is the measure of angle OBC (where, O is the centre of the circle)?",
    options: ["44°", "46°", "67°", "78.5°"],
    answer: 2
  },
  {
    id: 93,
    question: "In the figure given below, if angle BAD = 60°, angle ADC = 105° then what is angle DPC equal to?",
    options: ["40°", "45°", "50°", "60°"],
    answer: 1
  },
  {
    id: 94,
    question: "A bicycle is running straight towards North. What is the locus of the centre of the front wheel of the bicycle whose diameter is d?",
    options: ["A line parallel to the path of the wheel of the bicycle at a height d cm", "A line parallel to the path of the wheel of the bicycle at a height d/2 cm", "A circle of radius d/2 cm", "A circle of radius d cm"],
    answer: 1
  },
  {
    id: 95,
    question: "The diameter of a circle with centre at C is 50 cm. CP is a radial segment of the circle. AB is a chord perpendicular to CP and passes through P. CP produced intersects the circle at D. If DP=18 cm, then what is the length of AB?",
    options: ["24 cm", "32 cm", "40 cm", "48 cm"],
    answer: 3
  },
  {
    id: 96,
    question: "The following observation have been arranged in ascending order: 29, 32, 48, 52, x, x + 3, 71, 75, 80, 92. If the median of data is 61.5, then what is the value of x?",
    options: ["54", "60", "62", "56"],
    answer: 1
  },
  {
    id: 97,
    question: "The arithmetic mean of a set of 10 numbers is 20. If each number is first multiplied by 2 and then increased by 5, then what is the mean of new numbers?",
    options: ["20", "25", "40", "45"],
    answer: 3
  },
  {
    id: 98,
    question: "What is the median of the ages of minor children?",
    options: ["3 years", "5 years", "7 years", "Cannot be determined"],
    answer: 1
  },
  {
    id: 99,
    question: "Two following characteristics relate to the persons participating in athletic events: I. height of the person. II. colour of the eye of the person. III. number of times a person correctly hits a target in ten attempts. Which of the following in respect of the above is correct?",
    options: ["I is a continuous variable, II is not a variable and III is a discrete variable", "I is a continuous variable, II and III are discrete variables", "I and III are discrete variables and II is not a variable", "I, II and III all are discrete variables"],
    answer: 0
  },
  {
    id: 100,
    question: "There are 45 male and 15 female employees in an office. If the mean salary of the 60 employees is Rs 4800 and the mean salary of the male employees is Rs 5000, then the mean salary of the female employees is",
    options: ["Rs 4200", "Rs 4500", "Rs 5600", "Rs 6000"],
    answer: 0
  }
  ]),
  generateTest(10, "Mock Test 10", "Mix Questions", "from-indigo-400 via-purple-500 to-pink-500", [
    {
    id: 1,
    question: "If x and y denote respectively, the area and the sum of the length of diagonals of a rectangle with length 1 unit and breadth 1/2 unit, then which one on the following is correct?",
    options: ["x and y are rational", "x is irrational and y is rational", "x is rational and y is irrational", "x and y are both irrational"],
    answer: 1
  },
  {
    id: 2,
    question: "A number, when divided by 987, gives a remainder. When the same number is divided by 21, what is the remainder?",
    options: ["21", "19", "17", "15"],
    answer: 2
  },
  {
    id: 3,
    question: "Consider the following statements: A number a1, a2, a3, a4, a5 is divisible by 9, if I. a1+a2+a3+a4+a5 is divisible by 9. II. a1-a2+a3-a4+a5 is divisible by 9. Which of the above statements is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 4,
    question: "Which one of the following numbers is not a square of any natural numbers?",
    options: ["5041", "9852", "1936", "6241"],
    answer: 1
  },
  {
    id: 5,
    question: "The number 2784936 is divisible by which one of the following numbers?",
    options: ["86", "87", "88", "89"],
    answer: 2
  },
  {
    id: 6,
    question: "Which one of the following is a prime number?",
    options: ["161", "171", "173", "221"],
    answer: 2
  },
  {
    id: 7,
    question: "If the sum of an integer and its reciprocal is 10/3, then the integer is equal to",
    options: ["3", "6", "12", "13"],
    answer: 0
  },
  {
    id: 8,
    question: "Consider the following statements: 1. There exists only one prime number p such that (17p+1) is a square. 2. If x is the product of 10 consecutive prime numbers starting from 2, then (x+1) is also a prime number. Which of the above statements is/are correct?",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 1
  },
  {
    id: 9,
    question: "If n is a whole number greater than 1, then n²(n² -1) is always divisible by",
    options: ["12", "24", "48", "60"],
    answer: 0
  },
  {
    id: 10,
    question: "p, q and r are prime numbers such that p < q < r < 13. In how many cases would (p+q+r) also be a prime number?",
    options: ["1", "2", "3", "None of these"],
    answer: 1
  },
  {
    id: 11,
    question: "Consider the following statements: 1. There exists only one prime number p such that (17p+1) is a square. 2. If x is the product of 10 consecutive prime numbers starting from 2, then (x+1) is also a prime number. Which of the above statements is/are correct?",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: 2
  },
  {
    id: 12,
    question: "LCM of two numbers is 16 times their HCF. The sum of LCM and HCF is 850. If one number is 50, then what is the other number?",
    options: ["800", "1200", "1600", "2400"],
    answer: 0
  },
  {
    id: 13,
    question: "If the HCF of x³-27 and x⁴+4x²+12x+k is a quadratic polynomial, then what is the value of k?",
    options: ["27", "9", "3", "-3"],
    answer: 1
  },
  {
    id: 14,
    question: "What is the least number of square tiles required to pave the floor of a room 9 m 99 cm long and 4 m 7 cm broad?",
    options: ["247", "277", "297", "307"],
    answer: 2
  },
  {
    id: 15,
    question: "The product of HCF and LCM of 18 and 15 is",
    options: ["120", "150", "175", "270"],
    answer: 3
  },
  {
    id: 16,
    question: "The HCF of two natural numbers m and n is 24 and their product is 552. How many sets of values of m and n are possible?",
    options: ["1", "2", "4", "No set of m and n is possible satisfying the given conditions"],
    answer: 3
  },
  {
    id: 17,
    question: "What is the value of 0.007 × 17.83 × 310.0202?",
    options: ["327.86638", "327.86683", "32.786638", "38.74"],
    answer: 1
  },
  {
    id: 18,
    question: "Assertion (A): √(5041/6889) is rational. Reason (R): The square root of a rational number is always rational.",
    options: ["A and R are correct and R is correct explanation of A", "A and R are correct but R is not correct explanation of A", "A is correct but R is wrong", "A is wrong but R is correct"],
    answer: 2
  },
  {
    id: 19,
    question: "The number √(0.0001) is",
    options: ["a rational number less than 0.01", "a rational number", "an irrational number", "neither a rational number nor an irrational number"],
    answer: 1
  },
  {
    id: 20,
    question: "If the height of a cone is increased by 50%, then what is the percentage increase in the volume of the cone?",
    options: ["100/3%", "40%", "50%", "200/3%"],
    answer: 2
  },
  {
    id: 21,
    question: "38L of milk was poured into a tub and the tub was found to be 5% empty. To completely fill the tub, what amount of additional milk must be poured?",
    options: ["1 L", "2 L", "3 L", "4 L"],
    answer: 1
  },
  {
    id: 22,
    question: "X, Y and Z had taken a dinner together. The cost of the meal of Z was 20% more than that of Y and the cost of the meal of X was 5/6 as much as the cost of the meal of Z. If Y paid Rs100, then what was the total amount that all the three of them had paid?",
    options: ["Rs 285", "Rs 300", "Rs 355", "None of these"],
    answer: 3
  },
  {
    id: 23,
    question: "A bag contains 50 paise, Rs 1 and Rs 2 coins in the ratio 2: 3: 4. If the total amount is Rs 240, what is the total number of coins?",
    options: ["90", "150", "180", "200"],
    answer: 2
  },
  {
    id: 24,
    question: "The wages of labourers in a factory has increased in the ratio 22: 25 and their number decreased in the ratio 3: 2. What was the original wages bill of the factory, if the present bill is Rs 5000?",
    options: ["Rs 4000", "Rs 6000", "Rs 8000", "None of these"],
    answer: 3
  },
  {
    id: 25,
    question: "Two vessels are full of milk with milk-water ratio 1: 3 and 3: 5 respectively. If both are mixed in the ratio 3: 2, what is the ratio of milk and water in the new mixture?",
    options: ["4:15", "3:7", "6:7", "None of these"],
    answer: 3
  },
  {
    id: 26,
    question: "If A: B = 2:3, B: C = 5:7 and C: D = 3:10, then what is A: D equal to?",
    options: ["1:7", "2:7", "1:5", "5:1"],
    answer: 0
  },
  {
    id: 27,
    question: "A person invested part of Rs 45000 at 4% and the rest at 6%. If his annual income from both are equal, then what is the average rate of interest?",
    options: ["4.6%", "4.8%", "5.0%", "5.2%"],
    answer: 1
  },
  {
    id: 28,
    question: "Ram had Rs 2 lakh, part of which he lent at 15% per annum and rest at 12% per annum. Yearly interest accrued was Rs 27600. How much did he lent at 15%?",
    options: ["Rs 120000", "Rs 100000", "Rs 80000", "Rs 60000"],
    answer: 0
  },
  {
    id: 29,
    question: "What is the least number of years in which a sum of money at 20% compound interest will be more than doubled?",
    options: ["7", "6", "5", "4"],
    answer: 3
  },
  {
    id: 30,
    question: "The difference between compound interest and simple interest at the same rate of interest R per cent per annum on Rs 15,000 for 2 years is Rs 96. What is the value of R?",
    options: ["8", "10", "12", "Cannot be determined due to insufficient data"],
    answer: 0
  },
  {
    id: 31,
    question: "What the seller marked the printed price of a watch purchased at Rs 380, so that giving 5% discount, there is 25% profit?",
    options: ["Rs 400", "Rs 450", "Rs 500", "Rs 600"],
    answer: 0
  },
  {
    id: 32,
    question: "The cost of two articles are in the ratio 3: 5. If there is 30% loss on the first article and 20% gain on the second article, what is overall percentage of loss or gain?",
    options: ["2.25% gain", "5.25% loss", "2% loss", "None of these"],
    answer: 3
  },
  {
    id: 33,
    question: "A scooterist completes a certain journey in 10 h. He covers half the distance at 30 km/h and the rest at 70 km/h. What is total distance of the journey?",
    options: ["210 km", "400 km", "420 km", "500 km"],
    answer: 2
  },
  {
    id: 34,
    question: "Two men P and Q start from a place walking at 5 km/h and 6.5 km/h, respectively. What is the time they will take to be 92 km apart, if they walk in opposite directions?",
    options: ["2 h", "4 h", "6 h", "8 h"],
    answer: 3
  },
  {
    id: 35,
    question: "A car travels along the four sides of a square at speeds v, 2v, 3v and 4v, respectively. If u is the average speed of the car in its travel around the square, then which one of the following is correct?",
    options: ["u = 2.25 v", "u = 3 v", "v < u < 2 v", "3 v < u < 4 v"],
    answer: 2
  },
  {
    id: 36,
    question: "A train takes 10 s to cross a pole and 20 s to cross a platform of length 200 m. What is the length of the train?",
    options: ["50 m", "100 m", "150 m", "200 m"],
    answer: 3
  },
  {
    id: 37,
    question: "A person can do a job as fast as his two sons working together. If one son does the job in 6 days and the other in 12 days, how many days does it take the father to do the job?",
    options: ["9 days", "6 days", "4 days", "3 days"],
    answer: 2
  },
  {
    id: 38,
    question: "The mess charges for 35 students for 24 days in Rs 6300. In how many days will the mess charges be Rs 3375 for 25 students?",
    options: ["12", "15", "18", "21"],
    answer: 2
  },
  {
    id: 39,
    question: "A can do a piece of work in 4 days and B can complete the same work in 12 days. What is the number of days required to do the same work together?",
    options: ["2 days", "3 days", "4 days", "5 days"],
    answer: 1
  },
  {
    id: 40,
    question: "X can complete a job in 12 days. If X and Y work together, they can complete the job in 20/3 days. Y alone can complete the job in",
    options: ["10 days", "12 days", "15 days", "18 days"],
    answer: 2
  },
  {
    id: 41,
    question: "Pipe A can fill a tank in 3 h but there is a leakage also, due to which it takes 3.5 h for the tank to be filled. How much time will the leakage take in emptying the tank, if the tank is filled initially?",
    options: ["21 h", "20 h", "18 h", "10.5 h"],
    answer: 0
  },
  {
    id: 42,
    question: "If (ab-b+1=0) and (bc-c+1=0), then what is (a-ac) equal to?",
    options: ["-1", "0", "1", "2"],
    answer: 2
  },
  {
    id: 43,
    question: "When (x³-2x²+px-q) is divided by (x²-2x-3), the remainder is (x-6). What are the values of p, q respectively?",
    options: ["-2, -6", "2, -6", "-2, 6", "2, 6"],
    answer: 2
  },
  {
    id: 44,
    question: "If the expression (px³+x²-2x-q) is divisible by (x-1) and (x+1) what are the values of p and q, respectively?",
    options: ["2, -1", "-2, 1", "-2, -1", "2, 1"],
    answer: 3
  },
  {
    id: 45,
    question: "What is the value of k which will make the expression 4x²+12x+k a perfect square?",
    options: ["5", "7", "8", "9"],
    answer: 3
  },
  {
    id: 46,
    question: "If A={1,2,3,4}, then what is the number of subsets of A with atleast three elements?",
    options: ["3", "4", "5", "10"],
    answer: 2
  },
  {
    id: 47,
    question: "In a class of 110 students, x students take both Mathematics and Statistics, 2x+20 students take Mathematics and 2x+30 students take Statistics. There are no students who take neither Mathematics nor Statistics. What is x equal to?",
    options: ["15", "20", "25", "30"],
    answer: 1
  },
  {
    id: 48,
    question: "What is the value of the expression: cos²(π/8) + 4 cos²(π/4) - sec(π/3) + 5 tan²(π/3) + sin²(π/8)?",
    options: ["8", "10", "16", "18"],
    answer: 2
  },
  {
    id: 49,
    question: "The smallest side of a right-angled triangle has length 2 cm. The tangent of one acute angle is 3/4. What is the hypotenuse of the triangle?",
    options: ["5 cm", "2.5 cm", "1.25 cm", "10/3 cm"],
    answer: 3
  },
  {
    id: 50,
    question: "If cos A = 5/13 then what is the value of (sin A - cot A) / (2 tan A)?",
    options: ["395/3644", "395/3844", "395/3744", "385/3744"],
    answer: 2
  },
  {
    id: 51,
    question: "What is log(tan 1º) + log(tan 2º) + log(tan 3º) + ... + log(tan 89º) equal to?",
    options: ["0", "1", "2", "-1"],
    answer: 0
  },
  {
    id: 52,
    question: "P = tan²x + cot²x, then which one of the following is correct?",
    options: ["p ≤ 2", "p ≥ 2", "p < 2", "p > 2"],
    answer: 1
  },
  {
    id: 53,
    question: "If 0 < x < 45º and 45º < y < 90º then which one of the following is correct?",
    options: ["sin x = sin y", "sin x < sin y", "sin x > sin y", "sin x ≤ sin y"],
    answer: 1
  },
  {
    id: 54,
    question: "Which one of the following is correct?",
    options: ["There is only one θ with 0º < θ < 90º such that sin θ = a, where a is a real number.", "There is more than one θ with 0º < θ < 90º such that sin θ = a, where a is a real number.", "There is no θ with 0º < θ < 90º such that sin θ = a, where a is a real number.", "There are exactly two θs with 0º < θ < 90º such that sin θ = a, where a is a real number."],
    answer: 0
  },
  {
    id: 55,
    question: "If a in an acute angle and sin α = √((x-1)/2x), then what is tan α equal to?",
    options: ["√((x-1)/(x+1))", "√((x+1)/(x-1))", "√(x²-1)", "√(x²+1)"],
    answer: 0
  },
  {
    id: 56,
    question: "If tan A = (1 - cos B) / sin B, then what is (2 tan A) / (1 - tan² A) equal to?",
    options: ["tan(B/2)", "2 tan B", "tan B", "4 tan B"],
    answer: 2
  },
  {
    id: 57,
    question: "Consider the following: I. sin²(1º) + cos²(1º) = 1. II. sec²(33º) - cot²(57º) = cosec²(37º) - tan²(53º). Which of the above statements is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 58,
    question: "What is the value of sec(90-θ) * sin θ * sec 45º?",
    options: ["1", "√3", "√2", "2"],
    answer: 2
  },
  {
    id: 59,
    question: "A man is watching from the top of a tower a boat speeding away from the tower. The boat makes an angle of depression of 45º with the man's eye when at a distance of 60 m from the bottom of tower. After 5 s, the angle of depression becomes 30º. What is the approximate speed of the boat assuming that it is running in still water?",
    options: ["31.5 km/h", "36.5 km/h", "38.5 km/h", "40.5 km/h"],
    answer: 0
  },
  {
    id: 60,
    question: "The angles of elevation of the top of a tower from two points P and Q at distances m² and n² respectively, from the base and in the same straight line with it are complementary. The height of the tower is",
    options: ["(mn)^(1/2)", "mn^(1/2)", "m^(1/2)n", "mn"],
    answer: 3
  },
  {
    id: 61,
    question: "A wire is in the form of a circle of radius 42 cm. If it is bent into a square, then what is the side of the square?",
    options: ["66 cm", "42 cm", "36 cm", "33 cm"],
    answer: 0
  },
  {
    id: 62,
    question: "The perimeter of a triangular field is 240 m. If two of its sides are 78 m and 50 m, then what is the length of the perpendicular on the side of length 50 m from the opposite vertex?",
    options: ["43 m", "52.2 m", "67.2 m", "70 m"],
    answer: 2
  },
  {
    id: 63,
    question: "In the triangle ABC, the base BC is trisected at D and E. The line through D, parallel to AB, meets AC at F and the line through E parallel to AC meets AB at G. If EG and DF intersect at H, then what is the ratio of the sum of the area of parallelogram AGHF and the area of the triangle DHE to the area of the triangle ABC?",
    options: ["1/2", "1/3", "1/4", "1/6"],
    answer: 1
  },
  {
    id: 64,
    question: "The area of a square inscribed in a circle of radius 8 cm is",
    options: ["32 sq cm", "64 sq cm", "128 sq cm", "256 sq cm"],
    answer: 2
  },
  {
    id: 65,
    question: "One side of a parallelogram is 8.06 cm and its perpendicular distance from opposite side is 2.08 cm. What is the approximate area of the parallelogram?",
    options: ["12.56 cm²", "14.56 cm²", "16.76 cm²", "22.56 cm²"],
    answer: 2
  },
  {
    id: 66,
    question: "If the diagonals of a rhombus are 4.8 cm and 1.4 cm, then what is the perimeter of the rhombus?",
    options: ["5 cm", "10 cm", "12 cm", "20 cm"],
    answer: 1
  },
  {
    id: 67,
    question: "Four equal-sized maximum circular plates are cut off from a square paper sheet of area 784 square cm. The circumference of each plate is",
    options: ["11 cm", "22 cm", "33 cm", "44 cm"],
    answer: 3
  },
  {
    id: 68,
    question: "The diameters of two right circular cones are equal. If their slant heights are in the ratio 3: 2, then what is the ratio of their curved surface areas?",
    options: ["9:4", "4:9", "3:2", "2:3"],
    answer: 2
  },
  {
    id: 69,
    question: "If C1 is a right circular cone with base radius r1 cm and height h1 cm and C2 is a right circular cylinder with base radius r2 cm and height h2 cm and if r1 : r2 = 1: n (where, n is a positive integer) and their volumes are equal, then which one of the following is correct?",
    options: ["h1 = 3n h2", "h1 = 3n² h2", "h1 = 3 h2", "h1 = n² h2"],
    answer: 1
  },
  {
    id: 70,
    question: "The diameter of the Moon is approximately one fourth of that of the Earth. What is the (approximate) ratio of the volume of the Moon to that of Earth?",
    options: ["1/16", "1/32", "1/48", "1/64"],
    answer: 3
  },
  {
    id: 71,
    question: "The ratio of volumes of two cones is 4: 5 and the ratio of the radii of their bases is 2: 3. What is the ratio of their vertical heights?",
    options: ["5:6", "6:5", "9:5", "5:9"],
    answer: 2
  },
  {
    id: 72,
    question: "The length, breadth and height of a rectangular parallelepiped are in ratio 6: 3: 1. If the surface area of a cube is equal to the surface area of this parallelepiped, then what is the ratio of the volume of the cube to the volume of the parallelepiped?",
    options: ["1:1", "5:4", "7:5", "3:2"],
    answer: 3
  },
  {
    id: 73,
    question: "The outer and inner diameters of a circular pipe are 6 cm and 4 cm, respectively. If its length is 10 cm, then what is the total surface area in sq cm?",
    options: ["35 pi", "110 pi", "150 pi", "None of these"],
    answer: 1
  },
  {
    id: 74,
    question: "The radii of two cylinders are in the ratio 2: 3 and their curved surface areas are in the ratio 5: 3. What is the ratio of their volumes?",
    options: ["20:27", "10:9", "9:10", "27: 20"],
    answer: 1
  },
  {
    id: 75,
    question: "What are the dimensions (length, breadth and height, respectively) of a cuboid with volume 720 cu cm, surface area 484 sq cm and the area of the base 72 sq cm?",
    options: ["9, 8 and 10 cm", "12, 6 and 10 cm", "18, 4 and 10 cm", "30, 2 and 12 cm"],
    answer: 0
  },
  {
    id: 76,
    question: "What is the quantity of cloth required to roll up to form a right circular tent whose base is of radius 12 m and height 5 m?",
    options: ["40 pi sq m", "60 pi sq m", "78 pi sq m", "156 pi sq m"],
    answer: 3
  },
  {
    id: 77,
    question: "If the total surface area of a cube is 6 sq units, then what is the volume of the cube?",
    options: ["1 cu unit", "2 cu units", "4 cu units", "6 cu units"],
    answer: 0
  },
  {
    id: 78,
    question: "The volume of a hollow cube is 216 x³. What surface area of the largest sphere which be enclosed in it?",
    options: ["18 pi x²", "27 pi x²", "36 pi x²", "72 pi x²"],
    answer: 2
  },
  {
    id: 79,
    question: "The diameter of a metallic sphere is 6 cm. The sphere is melted and drawn into a wire of uniform circular cross-section. If the length of the wire is 36m, then what is its radius equal to?",
    options: ["0.1 cm", "0.01 cm", "0.0001 cm", "1.0 cm"],
    answer: 0
  },
  {
    id: 80,
    question: "Consider the following statements If two parallel lines are intersected by a transversal, then 1. each pair of corresponding angles are equal. II. each pair of alternate are unequal. Which of the statements given above is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 0
  },
  {
    id: 81,
    question: "Let A and B be two points. What is the locus of the point P such that triangle APB = 90º",
    options: ["The line AB itself", "The point P itself", "The circumference of the circle with AB as diameter", "The line perpendicular to AB and bisecting AB"],
    answer: 2
  },
  {
    id: 82,
    question: "BAC is triangle with angle A = 90º. From A, a perpendicular AD is drawn on BC. Which one of the following is correct?",
    options: ["Only triangle ABC ~ triangle DAC", "Only triangle DAC ~ triangle DBA", "Only triangle ABC ~ triangle DBA ~ triangle DAC", "Only triangle ABC ~ triangle DAB"],
    answer: 2
  },
  {
    id: 83,
    question: "If the medians of two equilateral triangles are in the ratio 3: 2, then what is the ratio of their sides?",
    options: ["1:1", "2:3", "3:2", "4:9"],
    answer: 2
  },
  {
    id: 84,
    question: "The centroid of a triangle ABC is 8 cm from the vertex A. What is the length of the median of the triangle through A?",
    options: ["20 cm", "16 cm", "12 cm", "10 cm"],
    answer: 2
  },
  {
    id: 85,
    question: "The side AC of a triangle ABC is produced to D such that BC = CD. If angle ACB is 70º then what is angle ADB equal to?",
    options: ["35º", "45º", "70º", "110º"],
    answer: 1
  },
  {
    id: 86,
    question: "Consider the following statements in respect of an equilateral triangle: 1. The altitudes are congruent. 2. The three medians are congruent. 3. The centroid bisects the altitude. Which of the above statements are correct?",
    options: ["1 and 2", "2 and 3", "1 and 3", "1, 2 and 3"],
    answer: 0
  },
  {
    id: 87,
    question: "Consider the following statements in respect of a quadrilateral. 1. The line segments joining the mid-points of the two pairs of opposite sides bisect each other at the point of intersection. II. The area of the quadrilateral formed by joining the midpoints of the four adjacent sides is half of the total area of the quadrilateral. Which of the statements given above is/are correct?",
    options: ["Only I", "Only II", "Both I and II", "Neither I nor II"],
    answer: 2
  },
  {
    id: 88,
    question: "A piece of land is in the form of a parallelogram and the perimeter of the land is 86m. The length of one side exceeds the other by 13 m and one of the diagonals is 41m. What is the area of the parallelogram?",
    options: ["63 m²", "96 m²", "126 m²", "252 m²"],
    answer: 3
  },
  {
    id: 89,
    question: "The diagonals of a trapezium are at right angles, and the slant sides, if produced, form an equilateral triangle with the greater of the two parallel sides. If the area of the trapezium is 16 square cm, then the distance between the parallel sides is",
    options: ["2 cm", "4 cm", "8 cm", "Cannot be determined due to insufficient data"],
    answer: 1
  },
  {
    id: 90,
    question: "In the figure given above, what is angle BYX equal to?",
    options: ["85º", "50º", "45º", "90º"],
    answer: 0
  },
  {
    id: 91,
    question: "A, B, C and D are four distinct points on a circle whose centre is at O. If angle OBD - angle CDB = angle ODB, then what is angle CBD equal to?",
    options: ["45º", "60º", "120º", "135º"],
    answer: 1
  },
  {
    id: 92,
    question: "What is the number of circles passing through a given pair of points?",
    options: ["One", "Two", "More than two, but finite", "Infinitely many"],
    answer: 3
  },
  {
    id: 93,
    question: "In the given figure, A and B are end points of diameter of a circle with centres at P and C is a point on the circumference of the circle such that angle ABC = 35º then what is angle PCA?",
    options: ["25º", "30º", "35º", "55º"],
    answer: 3
  },
  {
    id: 94,
    question: "AC is the diameter of the circum circle of the cyclic quadrilateral ABCD. If angle BDC = 42º, then what is angle ACB equal to?",
    options: ["42º", "45º", "48º", "58º"],
    answer: 2
  },
  {
    id: 95,
    question: "ABC is an equilateral triangle inscribed in a circle. D is any point on the arc BC. What is angle ADB equal to?",
    options: ["90º", "60º", "45º", "None of the above"],
    answer: 1
  },
  {
    id: 96,
    question: "The cumulative frequency curve of a frequency distribution with 6 classes and total frequency 60 is a straight line. Consider the following statements: 1. The first and the last classes have a frequency of 10 each. II. Both the middle classes have a total frequency of 30. III. The frequency distribution does not have a mode. Which of the above statements are correct?",
    options: ["I and II", "I and III", "II and III", "I, II and III"],
    answer: 1
  },
  {
    id: 97,
    question: "The mean of 25 observations is 36. The mean of first 13 observations is 32 and that of last 13 observations is 39. What is the value of 13th observation?",
    options: ["20", "23", "32", "40"],
    answer: 1
  },
  {
    id: 98,
    question: "With the help of histogram one can prepare",
    options: ["frequency polygon", "frequency curve", "frequency distribution", "All of the above"],
    answer: 3
  },
  {
    id: 99,
    question: "Which one among the following statements is not correct?",
    options: ["For size of readymade garments, mode is the best suitable measure", "For average rate of increase when the rate of population growth is given, geometric mean is best suitable", "For average rate of speed when different distances are covered by different rates of speed, harmonic mean is best suitable", "For average level of intelligence of students in a class, arithmetic mean is the best suitable"],
    answer: 3
  },
  {
    id: 100,
    question: "Which of the following are the examples of discrete variables? 1. Number of errors per page in a book. II. Height of individuals measured in centimetre. III. Waiting time to failure of electric bulbs. IV. Number of leaves on branches of a tree.",
    options: ["Only I", "I and IV", "III and IV", "II and IV"],
    answer: 1
  }
  ]),

];

const ALL_TESTS = [...MOCK_TESTS, ...EXTRA_TESTS].slice(0, 10);
const EXAM_DURATION_SECONDS = 120 * 60; // 120 mins (2 hours)

export default function CDSMathMockTest() {
  const [view, setView] = useState("list"); 
  const [activeTest, setActiveTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION_SECONDS);
  const [attempted, setAttempted] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cds_math_attempted") || "{}"); }
    catch { return {}; }
  });
  const timerRef = useRef(null);

  // Convert simple LaTeX-like tokens in question/option strings to readable symbols
  const formatMath = (text) => {
    if (typeof text !== "string") return text;
    let s = text;
    // fractions -> (num)/(den)
    s = s.replace(/\\frac{([^{}]+)}{([^{}]+)}/g, '($1)/($2)');
    // square roots -> √(...)
    s = s.replace(/\\sqrt{([^{}]+)}/g, '√($1)');
    // remove \left / \right (use normal parentheses)
    s = s.replace(/\\left/g, '');
    s = s.replace(/\\right/g, '');
    // ellipsis
    s = s.replace(/\\dots/g, '…');
    // common greek letters
    s = s.replace(/\\theta/g, 'θ');
    s = s.replace(/\\lambda/g, 'λ');
    s = s.replace(/\\delta/g, 'δ');
    s = s.replace(/\\Delta/g, 'Δ');
    // degree symbol / word
    s = s.replace(/\\degree/g, '°');
    s = s.replace(/\bdegree\b/g, '°');
    // angle word -> angle symbol
    s = s.replace(/\bangle\b/g, '∠');
    // remove other leading backslashes from common commands (e.g., \tan -> tan)
    s = s.replace(/\\([a-zA-Z]+)/g, '$1');
    return s;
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
    setActiveTest(test);
    setAnswers({});
    setFlagged({});
    setCurrentQ(0);
    setTimeLeft(EXAM_DURATION_SECONDS);
    window.history.pushState({ cdsMathView: "test", testId: test.id }, "");
    setView("test");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitTest = useCallback(() => {
    clearInterval(timerRef.current);
    if (!activeTest) return;
    const updated = { ...attempted, [activeTest.id]: answers };
    setAttempted(updated);
    localStorage.setItem("cds_math_attempted", JSON.stringify(updated));
    window.history.pushState({ cdsMathView: "result", testId: activeTest.id }, "");
    setView("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTest, attempted, answers]);

  const reviewTest = (test) => {
    setActiveTest(test);
    setAnswers(attempted[test.id] && typeof attempted[test.id] === 'object' ? attempted[test.id] : {});
    window.history.pushState({ cdsMathView: "result", testId: test.id }, "");
    setView("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // History state management
  useEffect(() => {
    window.history.replaceState({ cdsMathView: "list" }, "");
    const handlePopState = (e) => {
      if (e.state && e.state.cdsMathView !== undefined) {
        const newView = e.state.cdsMathView;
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
      if (answers[q.id] === q.answer) correct++;
      else wrong++;
    });
    const unattempted = activeTest.questions.length - correct - wrong;
    const score = correct - wrong * 0.33;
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
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/20 dark:bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none transition-colors duration-500" />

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
            <FaStar className="text-cyan-500 dark:text-cyan-400 text-sm" />
            <span className="text-slate-800 dark:text-white text-xs font-black tracking-[0.25em] uppercase">
              CDS Mathematics
            </span>
            <FaShieldAlt className="text-blue-600 dark:text-blue-500 text-sm" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-tight mb-6
            bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600
            dark:from-cyan-300 dark:via-blue-400 dark:to-indigo-400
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
            <span className="px-4 py-2 bg-emerald-100 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 text-emerald-700 dark:text-emerald-400 rounded-xl shadow-sm">+1 Correct</span>
            <span className="px-4 py-2 bg-rose-100 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800/50 text-rose-700 dark:text-rose-400 rounded-xl shadow-sm">−0.33 Wrong</span>
            <span className="px-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl shadow-sm">120 Minutes</span>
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
                  onClick={() => { (done ? reviewTest : startTest)(test); }}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); (done ? reviewTest : startTest)(test); } }}
                  role="button"
                  tabIndex={0}
                  className="group relative h-full flex cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500"
                >
                  {/* Outer glowing border wrapper - uses the specific card gradient */}
                  <div className={`p-[3px] w-full rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-lg
                    bg-gradient-to-br ${test.gradient} 
                    transition-all duration-500 hover:shadow-[0_0_2rem_-0.5rem] group-hover:-translate-y-2`}
                  >
                    
                    {/* Inner Card (Adapts seamlessly from Light to Dark) */}
                    <div className="bg-white/95 dark:bg-[#0a0a0c] backdrop-blur-xl h-full rounded-[calc(2rem-3px)] p-4 sm:p-6 flex flex-col relative overflow-hidden transition-colors min-h-0">
                      
                      {/* Ambient Inner Glow based on the card's specific gradient */}
                      <div className={`absolute -right-12 -top-12 sm:-right-16 sm:-top-16 w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br ${test.gradient} opacity-[0.08] dark:opacity-20 blur-[28px] sm:blur-[40px] transition-opacity duration-500 group-hover:opacity-[0.15] dark:group-hover:opacity-40`} />

                      {/* Header Row */}
                      <div className="flex justify-between items-start mb-6 relative z-10">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center text-base sm:text-lg font-black shadow-inner bg-slate-50 dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 text-slate-800 dark:text-white">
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
                          {formatMath(test.title)}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-snug line-clamp-2">
                          {formatMath(test.topic)}
                        </p>
                      </div>

                      {/* Action Button */}
                      <div className="mt-auto relative z-10 flex gap-2">
                        {done ? (
                          <>
                            <button
                              onClick={(e) => { e.stopPropagation(); reviewTest(test); }}
                                className="flex-1 py-2.5 sm:py-3.5 rounded-xl font-black text-[10px] sm:text-xs tracking-widest uppercase flex items-center justify-center transition-all duration-300 bg-slate-100 text-slate-500 dark:bg-zinc-900 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-800"
                            >
                              Review Score
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); startTest(test); }}
                                className={`flex-1 py-2.5 sm:py-3.5 rounded-xl font-black text-[10px] sm:text-xs tracking-widest uppercase flex items-center justify-center transition-all duration-300 bg-gradient-to-r ${test.gradient} text-white shadow-md hover:shadow-xl hover:scale-[1.02] border border-white/20`}
                            >
                              Re-attempt
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={(e) => { e.stopPropagation(); startTest(test); }}
                            className={`w-full py-2.5 sm:py-3.5 rounded-xl font-black text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300 bg-gradient-to-r ${test.gradient} text-white shadow-xl hover:scale-[1.02] border border-white/20`}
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
                    {formatMath(activeTest.title)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 truncate">{formatMath(activeTest.topic)}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="hidden md:flex items-center gap-3 text-xs uppercase font-bold tracking-wider">
                  <span className="text-slate-500 dark:text-zinc-400"><span className="text-blue-500">{answeredCount}</span> Ans</span>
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
                  className="px-3 sm:px-6 py-2 sm:py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black uppercase text-xs tracking-widest shadow hover:-translate-y-0.5 transition-transform">
                  Submit
                </button>
              </div>

           </div>
        </div>

        {/* Main Interface */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 py-8 flex flex-col lg:flex-row gap-8 flex-grow">

          {/* Left: Question Panel */}
          <div className="flex-1 min-w-0 min-h-0 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-[#0a0a0c] rounded-[2rem] shadow-xl border border-slate-200 dark:border-zinc-800 overflow-hidden flex flex-col transition-colors min-h-0"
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
                <div className="p-6 pb-4 flex flex-col">
                  <h2 className="text-slate-900 dark:text-white font-black text-xl sm:text-2xl leading-tight mb-4 tracking-tight">
                    {formatMath(q.question)}
                  </h2>
                  <div className="grid gap-2 mt-3">
                    {q.options.map((opt, idx) => {
                      const selected = answers[q.id] === idx;
                      return (
                        <motion.button
                          key={idx}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setAnswers(a => ({ ...a, [q.id]: idx }))}
                          className={`w-full cursor-pointer text-left px-4 sm:px-5 py-3 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all duration-200 flex items-center group
                            ${selected
                              ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 shadow-md"
                              : "border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#0a0a0c] text-slate-700 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-slate-50 dark:hover:bg-zinc-900"
                            }`}
                        >
                          <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-xl mr-2 sm:mr-3 flex items-center justify-center text-xs font-black transition-colors
                            ${selected 
                                ? "bg-blue-500 text-white shadow-sm" 
                                : "bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 group-hover:bg-slate-200 dark:group-hover:bg-zinc-700"}`}>
                            {String.fromCharCode(65 + idx)}
                          </div>
                          {formatMath(opt)}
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
                    className="px-3 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-xs uppercase tracking-widest text-slate-600 dark:text-zinc-400 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-zinc-700 transition">
                    Previous
                  </button>

                  {answers[q.id] !== undefined && (
                    <button
                      onClick={() => setAnswers(a => { const n = { ...a }; delete n[q.id]; return n; })}
                      className="px-3 sm:px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition">
                      Clear
                    </button>
                  )}

                  <button
                    onClick={() => setCurrentQ(q => Math.max(totalQ - 1, q + 1))}
                    disabled={currentQ === totalQ - 1}
                    className="px-4 sm:px-8 py-2 sm:py-3 rounded-xl font-bold text-xs uppercase tracking-widest bg-blue-600 text-white disabled:opacity-30 shadow hover:-translate-y-0.5 transition">
                    Next
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Question Palette Bento */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="bg-white/90 dark:bg-[#0a0a0c]/90 backdrop-blur-xl rounded-[2rem] shadow-xl border border-slate-200 dark:border-zinc-800 p-4 sm:p-6 lg:sticky lg:top-28 transition-colors overflow-auto max-h-[calc(100vh-12rem)] lg:max-h-none">
              <h3 className="font-black text-slate-900 dark:text-white text-base tracking-tight mb-5">
                Question Grid
              </h3>

              {/* Legend */}
              <div className="flex flex-wrap gap-3 mb-6 text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-blue-500 rounded-sm" /> Current</span>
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
                     styleClass = "bg-blue-600 text-white shadow-md shadow-blue-500/30 scale-110 z-10";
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
            <p className="text-slate-500 dark:text-zinc-400 font-medium text-lg">{formatMath(activeTest.title)} — {formatMath(activeTest.topic)}</p>
          </div>

          {/* Score Card Bento */}
          <div className="bg-white/80 dark:bg-[#0a0a0c]/80 backdrop-blur-xl rounded-[2rem] shadow-xl border border-slate-200 dark:border-zinc-800 p-8 mb-8 transition-colors">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center mb-8">
              {[
                { label: "Net Score", value: score, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800" },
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
                const isCorrect = userAns === q.answer;
                const isSkipped = userAns === undefined;
                
                let borderStyle = "border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800/50";
                if (isCorrect) borderStyle = "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/10";
                if (!isCorrect && !isSkipped) borderStyle = "border-rose-500 bg-rose-50 dark:bg-rose-900/10";

                return (
                  <div key={q.id} className={`p-6 rounded-2xl border-l-4 ${borderStyle} transition-colors`}>
                      <p className="font-bold text-slate-900 dark:text-slate-100 text-base mb-4 leading-relaxed tracking-tight">
                      <span className="text-slate-400 dark:text-zinc-500 mr-2">{String(idx + 1).padStart(2,'0')}.</span>
                      {formatMath(q.question)}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm">
                        <div className={`px-4 py-2 rounded-xl font-bold
                        ${isSkipped ? "bg-slate-200 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                          : isCorrect ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                            : "bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400"}`}>
                        {isSkipped ? "Skipped" : `Your Answer: ${formatMath(q.options[userAns])}`}
                      </div>
                      
                      {!isCorrect && (
                        <div className="px-4 py-2 rounded-xl font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400">
                          Correct: {formatMath(q.options[q.answer])}
                        </div>
                      )}

                      <div className={`ml-auto px-4 py-2 rounded-xl font-black font-mono
                         ${isSkipped ? "text-slate-500 dark:text-zinc-500" : isCorrect ? "text-emerald-500" : "text-rose-500"}`}>
                        {isSkipped ? "0.00" : isCorrect ? "+1.00" : "-0.33"}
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