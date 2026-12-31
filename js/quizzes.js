/* ==========================================================================
   Crystallography — 300-Question Bilingual Self-Check Bank
   (100 per Level × EN / 繁體中文; includes textbook section citations)
   ========================================================================== */

(function () {
  "use strict";

  window.CRYSTAL_QUIZZES = {
  "en": {
    "beginner": [
      {
        "q": "1. What is the defining microscopic property of a crystal compared to glass?",
        "opts": [
          "Shiny flat faces only",
          "Long-range 3D periodic atomic order",
          "High melting point",
          "Electrical conductivity"
        ],
        "ans": 1,
        "exp": "A crystal has long-range periodic order in 3D, whereas glass is amorphous with only short-range order.",
        "sec": "1.1"
      },
      {
        "q": "2. In crystallography, 'Crystal Structure' equals:",
        "opts": [
          "Unit Cell − Symmetry",
          "Bravais Lattice + Motif (Basis)",
          "Miller Index × Wavelength",
          "Space Group + Density"
        ],
        "ans": 1,
        "exp": "A crystal is built by placing an identical atomic motif/basis at every point of a periodic Bravais lattice.",
        "sec": "1.3"
      },
      {
        "q": "3. How many independent lattice parameters define a general 3D unit cell?",
        "opts": [
          "3 (a, b, c)",
          "4 (a, b, c, α)",
          "6 (a, b, c, α, β, γ)",
          "9 (3 vectors × 3 axes)"
        ],
        "ans": 2,
        "exp": "A general triclinic unit cell needs 3 edge lengths (a, b, c) and 3 interaxial angles (α, β, γ).",
        "sec": "1.2"
      },
      {
        "q": "4. Between which two crystal axes does the angle α lie?",
        "opts": [
          "a and b",
          "a and c",
          "b and c",
          "a and the body diagonal"
        ],
        "ans": 2,
        "exp": "By convention, α lies between b and c, β between a and c, and γ between a and b.",
        "sec": "1.2"
      },
      {
        "q": "5. How many Crystal Systems exist in 3D crystallography?",
        "opts": [
          "5",
          "7",
          "14",
          "32"
        ],
        "ans": 1,
        "exp": "There are 7 crystal systems: Cubic, Tetragonal, Orthorhombic, Hexagonal, Trigonal, Monoclinic, and Triclinic.",
        "sec": "2.1"
      },
      {
        "q": "6. How many distinct Bravais lattices exist in 3D space?",
        "opts": [
          "7",
          "12",
          "14",
          "230"
        ],
        "ans": 2,
        "exp": "Auguste Bravais proved there are exactly 14 distinct 3D Bravais lattices across the 7 crystal systems.",
        "sec": "2.2"
      },
      {
        "q": "7. Which unit cell has a = b = c and α = β = γ = 90°?",
        "opts": [
          "Tetragonal",
          "Orthorhombic",
          "Cubic",
          "Rhombohedral"
        ],
        "ans": 2,
        "exp": "Equal edge lengths and all 90° angles define the Cubic crystal system.",
        "sec": "1.2"
      },
      {
        "q": "8. Which centering type has lattice points at all 8 corners plus 1 at the very center of the cell?",
        "opts": [
          "P (Primitive)",
          "I (Body-Centered)",
          "F (Face-Centered)",
          "C (Base-Centered)"
        ],
        "ans": 1,
        "exp": "I stands for Innenzentriert (body-centered), giving 8×(1/8) + 1 = 2 lattice points per unit cell.",
        "sec": "1.2"
      },
      {
        "q": "9. How many lattice points belong to a single Face-Centered (F) unit cell?",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 3,
        "exp": "8 corners × (1/8) + 6 face centers × (1/2) = 1 + 3 = 4 lattice points per cell.",
        "sec": "1.2"
      },
      {
        "q": "10. What are the angles of a Hexagonal unit cell?",
        "opts": [
          "α = β = γ = 90°",
          "α = β = 90°, γ = 120°",
          "α = β = γ = 60°",
          "α = γ = 90°, β ≠ 90°"
        ],
        "ans": 1,
        "exp": "A hexagonal cell has a = b ≠ c with α = β = 90° and γ = 120°.",
        "sec": "1.2"
      },
      {
        "q": "11. Which crystal system has NO symmetry restrictions on a, b, c or α, β, γ?",
        "opts": [
          "Monoclinic",
          "Orthorhombic",
          "Triclinic",
          "Trigonal"
        ],
        "ans": 2,
        "exp": "Triclinic crystals have only 1 or 1̄ point symmetry, imposing no equality or 90° constraints.",
        "sec": "1.2"
      },
      {
        "q": "12. In a Monoclinic cell (unique axis b), which angle is generally NOT 90°?",
        "opts": [
          "α",
          "β",
          "γ",
          "All three are 120°"
        ],
        "ans": 1,
        "exp": "In the standard monoclinic b-unique setting, α = γ = 90° while β ≠ 90°.",
        "sec": "1.2"
      },
      {
        "q": "13. A crystal plane intersects the axes at (1, ∞, 1). What is its Miller index (hkl)?",
        "opts": [
          "(111)",
          "(101)",
          "(010)",
          "(201)"
        ],
        "ans": 1,
        "exp": "Taking reciprocals of (1, ∞, 1) gives (1/1, 1/∞, 1/1) = (101).",
        "sec": "1.3"
      },
      {
        "q": "14. What is the Miller index of a plane that intersects a at 1/2, is parallel to b, and intersects c at 1?",
        "opts": [
          "(102)",
          "(201)",
          "(121)",
          "(211)"
        ],
        "ans": 1,
        "exp": "Reciprocals of (1/2, ∞, 1) yield (2, 0, 1).",
        "sec": "1.3"
      },
      {
        "q": "15. If a Miller index contains a zero, such as (110), what does the 0 mean for the c-axis?",
        "opts": [
          "The plane passes through c=0 only",
          "The plane is parallel to the c-axis",
          "The c-axis is zero length",
          "The plane is perpendicular to c"
        ],
        "ans": 1,
        "exp": "An intercept at infinity (parallel to the axis) gives 1/∞ = 0 in the Miller index.",
        "sec": "1.3"
      },
      {
        "q": "16. How is a negative intercept along the b-axis written in Miller notation?",
        "opts": [
          "(1-11)",
          "(1, -1, 1)",
          "(11̄1) with an overbar",
          "(1*11)"
        ],
        "ans": 2,
        "exp": "Crystallographers place a bar above negative indices, e.g., (11̄1).",
        "sec": "1.3"
      },
      {
        "q": "17. For a cubic crystal with a = 4.0 Å, what is the interplanar spacing d(200) compared to d(100)?",
        "opts": [
          "Twice as large (8.0 Å)",
          "Equal (4.0 Å)",
          "Half as large (2.0 Å)",
          "One quarter (1.0 Å)"
        ],
        "ans": 2,
        "exp": "d(hkl) = a / √(h²+k²+l²), so d(200) = 4.0 / 2 = 2.0 Å. Higher Miller indices mean finer spacing.",
        "sec": "1.3"
      },
      {
        "q": "18. What does the notation [110] (square brackets) represent vs. (110) (parentheses)?",
        "opts": [
          "[110] is a plane, (110) is a direction",
          "[110] is a lattice direction, (110) is a crystal plane",
          "They mean the same thing",
          "[110] is a space group"
        ],
        "ans": 1,
        "exp": "Parentheses (hkl) denote a plane; square brackets [uvw] denote a real-space direction vector.",
        "sec": "2.2"
      },
      {
        "q": "19. What is the difference between a Primitive (P) cell and a Centered (I, F, C) conventional cell?",
        "opts": [
          "Primitive cells contain 1 lattice point; centered cells contain 2 or 4",
          "Centered cells have no atoms",
          "Primitive cells must be cubic",
          "Centered cells cannot tile space"
        ],
        "ans": 0,
        "exp": "A primitive cell contains exactly 1 lattice point per cell, whereas conventional centered cells hold 2 (I, C) or 4 (F) to display full symmetry.",
        "sec": "1.2"
      },
      {
        "q": "20. Why did the IUCr broaden the definition of 'crystal' in 1992?",
        "opts": [
          "To exclude proteins",
          "To include quasicrystals that show discrete diffraction without translational periodicity",
          "To include liquids",
          "To merge Cubic and Tetragonal systems"
        ],
        "ans": 1,
        "exp": "Quasicrystals lack 3D translational periodicity yet produce sharp, discrete diffraction patterns (even with 5-fold or 10-fold symmetry).",
        "sec": "2.3"
      },
      {
        "q": "21. Which unit cell parameter lies between the crystal axes a and c?",
        "opts": [
          "α",
          "β",
          "γ",
          "V"
        ],
        "ans": 1,
        "exp": "By convention, α lies between b–c, β between a–c, and γ between a–b.",
        "sec": "1.2"
      },
      {
        "q": "22. Which unit cell parameter lies between the crystal axes a and b?",
        "opts": [
          "α",
          "β",
          "γ",
          "d"
        ],
        "ans": 2,
        "exp": "Angle γ is the interaxial angle between a and b.",
        "sec": "1.2"
      },
      {
        "q": "23. What does a 'right-handed' coordinate system satisfy for basis vectors a, b, c?",
        "opts": [
          "a × b · c < 0",
          "a × b · c > 0",
          "a · b = 0 always",
          "a = b = c"
        ],
        "ans": 1,
        "exp": "A right-handed crystallographic basis requires a positive triple scalar product (a × b · c > 0).",
        "sec": "1.1"
      },
      {
        "q": "24. How many lattice points belong to a single Primitive (P) unit cell?",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 0,
        "exp": "Each of the 8 corners is shared by 8 neighboring cells: 8 × (1/8) = 1 lattice point.",
        "sec": "1.2"
      },
      {
        "q": "25. How many lattice points belong to a single Base-Centered (C) unit cell?",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 1,
        "exp": "8 corners × (1/8) + 2 opposite ab-face centers × (1/2) = 1 + 1 = 2 lattice points.",
        "sec": "1.2"
      },
      {
        "q": "26. In a C-centered unit cell, which face contains the extra centering lattice point?",
        "opts": [
          "bc face",
          "ac face",
          "ab face",
          "Body center"
        ],
        "ans": 2,
        "exp": "A-, B-, and C-centering place extra points at the centers of the bc, ac, and ab faces respectively.",
        "sec": "1.2"
      },
      {
        "q": "27. What is the formula for the volume of an orthorhombic (or cubic/tetragonal) unit cell?",
        "opts": [
          "a + b + c",
          "a × b × c",
          "a² + b² + c²",
          "(abc)/2"
        ],
        "ans": 1,
        "exp": "When α = β = γ = 90°, the parallelepiped is a rectangular box with volume V = abc.",
        "sec": "1.2"
      },
      {
        "q": "28. Which crystal system has a = b ≠ c and α = β = γ = 90°?",
        "opts": [
          "Cubic",
          "Tetragonal",
          "Orthorhombic",
          "Hexagonal"
        ],
        "ans": 1,
        "exp": "A square prism (two equal edges, one distinct, all 90°) defines the Tetragonal system.",
        "sec": "1.2"
      },
      {
        "q": "29. Which crystal system has a ≠ b ≠ c and α = β = γ = 90°?",
        "opts": [
          "Orthorhombic",
          "Tetragonal",
          "Monoclinic",
          "Triclinic"
        ],
        "ans": 0,
        "exp": "Three unequal mutually perpendicular axes define the Orthorhombic system.",
        "sec": "1.2"
      },
      {
        "q": "30. How many Bravais lattices exist within the Orthorhombic crystal system?",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 3,
        "exp": "Orthorhombic is the only system with all four centerings: P, C (or A/B), I, and F.",
        "sec": "1.2"
      },
      {
        "q": "31. How many Bravais lattices belong to the Cubic crystal system?",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 2,
        "exp": "The Cubic system contains P (simple cubic), I (BCC), and F (FCC).",
        "sec": "1.2"
      },
      {
        "q": "32. How many Bravais lattices belong to the Tetragonal crystal system?",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 1,
        "exp": "Only P and I exist; face-centered tetragonal (F) reduces to a smaller I-centered cell.",
        "sec": "2.1"
      },
      {
        "q": "33. Why is there no 'face-centered tetragonal (F)' in the list of 14 Bravais lattices?",
        "opts": [
          "It violates Bragg's law",
          "It can be re-indexed as a smaller body-centered tetragonal (I) cell",
          "Tetragonal atoms repel each other",
          "It has 5-fold symmetry"
        ],
        "ans": 1,
        "exp": "Rotating the a and b axes by 45° converts a face-centered tetragonal cell into a body-centered tetragonal cell of half the volume.",
        "sec": "2.3"
      },
      {
        "q": "34. Which crystal system has a = b = c and α = β = γ ≠ 90° in its primitive setting?",
        "opts": [
          "Cubic",
          "Hexagonal",
          "Trigonal (Rhombohedral)",
          "Monoclinic"
        ],
        "ans": 2,
        "exp": "A rhombohedral primitive (R) cell has equal edge lengths and three equal non-90° angles.",
        "sec": "1.2"
      },
      {
        "q": "35. When converting a rhombohedral primitive cell (R) to its obverse hexagonal triple cell (H), what is the volume ratio Vₕ / Vᵣ?",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 2,
        "exp": "The conventional hexagonal triple cell (H) contains 3 lattice points (Z = 3), so Vₕ = 3 Vᵣ.",
        "sec": "1.2"
      },
      {
        "q": "36. What are the fractional coordinates of the two internal lattice points in an obverse hexagonal R-centered triple cell?",
        "opts": [
          "(1/2, 1/2, 0) and (0, 1/2, 1/2)",
          "(2/3, 1/3, 1/3) and (1/3, 2/3, 2/3)",
          "(1/4, 1/4, 1/4) and (3/4, 3/4, 3/4)",
          "(1/2, 1/2, 1/2) only"
        ],
        "ans": 1,
        "exp": "In the standard obverse setting, the R-centering translations are (0,0,0), (2/3,1/3,1/3), and (1/3,2/3,2/3).",
        "sec": "1.2"
      },
      {
        "q": "37. Which formula gives the hexagonal edge aₕ from rhombohedral parameters aᵣ and αᵣ?",
        "opts": [
          "aₕ = 2 aᵣ sin(αᵣ / 2)",
          "aₕ = aᵣ cos(αᵣ)",
          "aₕ = 3 aᵣ",
          "aₕ = aᵣ / 2"
        ],
        "ans": 0,
        "exp": "Because aₕ = aᵣ − bᵣ and |aᵣ| = |bᵣ| with angle αᵣ between them, |aᵣ − bᵣ| = 2 aᵣ sin(αᵣ/2).",
        "sec": "1.2"
      },
      {
        "q": "38. In the Niggli reduced cell convention for a triclinic crystal, how are the edge lengths ordered?",
        "opts": [
          "c ≤ b ≤ a",
          "a ≤ b ≤ c",
          "b ≤ a ≤ c",
          "No order is preferred"
        ],
        "ans": 1,
        "exp": "Standard reduced triclinic cells order edge lengths a ≤ b ≤ c with all angles acute (Type I) or all obtuse (Type II).",
        "sec": "1.2"
      },
      {
        "q": "39. In a tetragonal or hexagonal crystal, which axis is always chosen as the unique 4-fold or 6-fold axis?",
        "opts": [
          "a",
          "b",
          "c",
          "Any diagonal"
        ],
        "ans": 2,
        "exp": "By international convention, the unique high-symmetry axis of tetragonal, hexagonal, and trigonal cells is c.",
        "sec": "1.2"
      },
      {
        "q": "40. In the standard monoclinic setting (b-unique), the angle β is conventionally chosen to be:",
        "opts": [
          "≤ 90°",
          "≥ 90°",
          "Exactly 60°",
          "Exactly 120°"
        ],
        "ans": 1,
        "exp": "Standard monoclinic cells choose the obtuse angle β ≥ 90° (with α = γ = 90°).",
        "sec": "1.2"
      },
      {
        "q": "41. What is the common rock-salt (NaCl) Bravais lattice centering?",
        "opts": [
          "P",
          "I",
          "F",
          "C"
        ],
        "ans": 2,
        "exp": "NaCl crystallizes in the face-centered cubic (F) lattice (space group Fm3̄m).",
        "sec": "2.2"
      },
      {
        "q": "42. How many formula units (Z) of NaCl are inside one conventional cubic unit cell?",
        "opts": [
          "1",
          "2",
          "4",
          "8"
        ],
        "ans": 2,
        "exp": "A conventional NaCl cell holds 4 Na⁺ ions and 4 Cl⁻ ions (Z = 4).",
        "sec": "1.2"
      },
      {
        "q": "43. Which crystal structure has Cs⁺ at (0,0,0) and Cl⁻ at (1/2,1/2,1/2)?",
        "opts": [
          "Diamond",
          "CsCl (Primitive Cubic P)",
          "FCC Copper",
          "Hexagonal Ice"
        ],
        "ans": 1,
        "exp": "Because the two ions are chemically different, CsCl is Primitive (P), NOT body-centered (I).",
        "sec": "1.2"
      },
      {
        "q": "44. Why is CsCl classified as Primitive (P) rather than Body-Centered (I)?",
        "opts": [
          "It has no corners",
          "The atom at (1/2,1/2,1/2) is Cl⁻, not identical to Cs⁺ at (0,0,0)",
          "Its angles are 120°",
          "It is amorphous"
        ],
        "ans": 1,
        "exp": "A Bravais lattice requires every lattice point to have identical atomic surroundings.",
        "sec": "1.2"
      },
      {
        "q": "45. What is the Miller index of a plane parallel to both b and c that intersects a at 1?",
        "opts": [
          "(001)",
          "(010)",
          "(100)",
          "(111)"
        ],
        "ans": 2,
        "exp": "Intercepts (1, ∞, ∞) yield reciprocals (1, 0, 0).",
        "sec": "1.3"
      },
      {
        "q": "46. What is the Miller index of a plane parallel to a and b that intersects c at 1?",
        "opts": [
          "(100)",
          "(010)",
          "(001)",
          "(110)"
        ],
        "ans": 2,
        "exp": "Intercepts (∞, ∞, 1) give reciprocals (0, 0, 1).",
        "sec": "1.3"
      },
      {
        "q": "47. A plane has axial intercepts (1/3, 1/2, ∞). What is its Miller index (hkl)?",
        "opts": [
          "(320)",
          "(230)",
          "(123)",
          "(302)"
        ],
        "ans": 0,
        "exp": "Taking reciprocals of (1/3, 1/2, ∞) gives (3, 2, 0).",
        "sec": "2.2"
      },
      {
        "q": "48. A plane has axial intercepts (2, 2, 1). After taking reciprocals and clearing fractions, what is (hkl)?",
        "opts": [
          "(221)",
          "(112)",
          "(122)",
          "(211)"
        ],
        "ans": 1,
        "exp": "Reciprocals are (1/2, 1/2, 1); multiplying by 2 yields the smallest integers (112).",
        "sec": "1.3"
      },
      {
        "q": "49. A plane has axial intercepts (2, 3, ∞). What is its Miller index?",
        "opts": [
          "(230)",
          "(320)",
          "(630)",
          "(110)"
        ],
        "ans": 1,
        "exp": "Reciprocals (1/2, 1/3, 0) × 6 = (3, 2, 0).",
        "sec": "2.2"
      },
      {
        "q": "50. What does curly braces notation {100} represent in a cubic crystal?",
        "opts": [
          "A single plane",
          "The entire symmetry-equivalent family of planes: (100), (010), (001), etc.",
          "A lattice vector",
          "A unit cell volume"
        ],
        "ans": 1,
        "exp": "Curly braces {hkl} denote all planes equivalent by the crystal's point-group symmetry.",
        "sec": "1.3"
      },
      {
        "q": "51. What does angle-bracket notation ⟨111⟩ represent in crystallography?",
        "opts": [
          "A family of symmetry-equivalent directions",
          "A single plane",
          "A Bragg angle",
          "A space group"
        ],
        "ans": 0,
        "exp": "⟨uvw⟩ denotes all directions symmetrically equivalent to [uvw], while [uvw] is one specific direction.",
        "sec": "2.3"
      },
      {
        "q": "52. In a cubic crystal with a = 3.0 Å, what is d(111)?",
        "opts": [
          "3.0 Å",
          "√3 ≈ 1.732 Å",
          "1.0 Å",
          "3√3 Å"
        ],
        "ans": 1,
        "exp": "d(111) = a / √(1²+1²+1²) = 3.0 / √3 = √3 ≈ 1.732 Å.",
        "sec": "2.1"
      },
      {
        "q": "53. For a cubic crystal with a = 5.0 Å, which plane has the LARGEST interplanar spacing d?",
        "opts": [
          "(100)",
          "(110)",
          "(111)",
          "(222)"
        ],
        "ans": 0,
        "exp": "Smaller h²+k²+l² gives larger d: (100) has 1, (110) has 2, (111) has 3, (222) has 12.",
        "sec": "1.3"
      },
      {
        "q": "54. What is the interplanar spacing d(220) in a cubic crystal with a = 4.0 Å?",
        "opts": [
          "2.83 Å",
          "2.00 Å",
          "1.41 Å",
          "1.00 Å"
        ],
        "ans": 2,
        "exp": "d(220) = 4.0 / √(4+4+0) = 4.0 / √8 = √2 ≈ 1.414 Å.",
        "sec": "1.2"
      },
      {
        "q": "55. How many Bravais-Miller indices (hkil) are used to label planes in a hexagonal crystal?",
        "opts": [
          "2",
          "3",
          "4 (with i = −(h+k))",
          "6"
        ],
        "ans": 2,
        "exp": "Hexagonal 4-index notation uses three coplanar axes a₁, a₂, a₃ at 120° plus c, obeying h + k + i = 0.",
        "sec": "1.3"
      },
      {
        "q": "56. In hexagonal Bravais-Miller notation (10i0), what is the value of i?",
        "opts": [
          "0",
          "1",
          "−1 (1̄)",
          "2"
        ],
        "ans": 2,
        "exp": "Since h + k + i = 0, i = −(1 + 0) = −1, written (101̄0).",
        "sec": "1.3"
      },
      {
        "q": "57. What unit of length is most commonly used in crystallography for bond lengths and unit cells?",
        "opts": [
          "Meter (m)",
          "Millimeter (mm)",
          "Angstrom (Å = 10⁻¹⁰ m)",
          "Micrometer (μm)"
        ],
        "ans": 2,
        "exp": "1 Å = 0.1 nm = 100 pm, matching typical covalent bond lengths (~1.2–1.6 Å).",
        "sec": "1.2"
      },
      {
        "q": "58. How many nanometers equal 1 Angstrom (1 Å)?",
        "opts": [
          "0.01 nm",
          "0.1 nm",
          "1 nm",
          "10 nm"
        ],
        "ans": 1,
        "exp": "1 Å = 10⁻¹⁰ m = 0.1 nm = 100 pm.",
        "sec": "1.2"
      },
      {
        "q": "59. What is a typical C–C single covalent bond length in an organic crystal?",
        "opts": [
          "0.15 Å",
          "1.54 Å",
          "15.4 Å",
          "154 Å"
        ],
        "ans": 1,
        "exp": "Standard sp³ C–C single bonds are ~1.54 Å long (aromatic C–C ≈ 1.39 Å).",
        "sec": "1.2"
      },
      {
        "q": "60. What is the typical size range of a single crystal suitable for laboratory SCXRD?",
        "opts": [
          "1–5 nm",
          "0.05–0.3 mm (50–300 μm)",
          "5–10 cm",
          "1 m"
        ],
        "ans": 1,
        "exp": "Standard lab diffractometers work best with single crystals roughly 50–300 μm across.",
        "sec": "2.3"
      },
      {
        "q": "61. What does 'polymorphism' mean in solid-state chemistry and pharmaceuticals?",
        "opts": [
          "Two different elements mixing",
          "The same chemical compound crystallizing in more than one distinct crystal packing",
          "A liquid turning into gas",
          "Loss of crystal faces"
        ],
        "ans": 1,
        "exp": "Polymorphs share identical chemical formulas (e.g., diamond & graphite, or drug forms) but differ in crystal structure and properties like solubility.",
        "sec": "2.5"
      },
      {
        "q": "62. What is the difference between a 'single crystal' and a 'polycrystalline powder'?",
        "opts": [
          "Single crystal has one continuous lattice orientation; powder has millions of randomly oriented tiny crystallites",
          "Powder is always amorphous",
          "Single crystal has no atoms",
          "Powder cannot diffract X-rays"
        ],
        "ans": 0,
        "exp": "Polycrystalline powders produce concentric Debye–Scherrer diffraction rings rather than isolated spots.",
        "sec": "2.3"
      },
      {
        "q": "63. What kind of material is ordinary window glass in terms of atomic order?",
        "opts": [
          "Cubic single crystal",
          "Amorphous solid (short-range order only)",
          "Quasicrystal",
          "Hexagonal powder"
        ],
        "ans": 1,
        "exp": "Glass lacks long-range periodic order and produces broad diffuse humps rather than sharp Bragg peaks.",
        "sec": "2.3"
      },
      {
        "q": "64. Approximately how many Nobel Prizes have been awarded for work directly using or advancing crystallography?",
        "opts": [
          "2",
          "5",
          "Over 25",
          "Zero"
        ],
        "ans": 2,
        "exp": "Crystallography is linked to more than 25 Nobel Prizes, including the Braggs, Watson/Crick/Wilkins, Hodgkin, Perutz/Kendrew, and Karle/Hauptman.",
        "sec": "1.1b"
      },
      {
        "q": "65. Who discovered that X-rays diffract from crystals in 1912?",
        "opts": [
          "Isaac Newton",
          "Max von Laue (with Friedrich & Knipping)",
          "Albert Einstein",
          "Dmitri Mendeleev"
        ],
        "ans": 1,
        "exp": "Max von Laue won the 1914 Nobel Prize in Physics for discovering X-ray diffraction by crystals.",
        "sec": "1.1b"
      },
      {
        "q": "66. Who derived the simple reflection equation nλ = 2d sinθ in 1913?",
        "opts": [
          "William Henry & William Lawrence Bragg",
          "Marie Curie",
          "Niels Bohr",
          "Erwin Schrödinger"
        ],
        "ans": 0,
        "exp": "Father and son W. H. and W. L. Bragg received the 1915 Nobel Prize in Physics for Bragg's Law and crystal analysis.",
        "sec": "1.1b"
      },
      {
        "q": "67. In what year did Dorothy Crowfoot Hodgkin win the Nobel Prize for X-ray crystallography of biomolecules?",
        "opts": [
          "1915",
          "1964",
          "1992",
          "2020"
        ],
        "ans": 1,
        "exp": "Dorothy Hodgkin won the 1964 Nobel Prize in Chemistry after solving penicillin, vitamin B12, and later insulin.",
        "sec": "1.1b"
      },
      {
        "q": "68. Which famous diffraction photograph ('Photo 51') helped reveal the DNA double helix?",
        "opts": [
          "Rosalind Franklin & Raymond Gosling's X-ray fiber pattern",
          "A telescope photo",
          "A neutron beam image",
          "A glass X-ray"
        ],
        "ans": 0,
        "exp": "Photo 51's characteristic X-shaped pattern indicated a helical geometry for DNA.",
        "sec": "2.6"
      },
      {
        "q": "69. How do gas, liquid, amorphous solid, and crystalline solid differ in atomic order?",
        "opts": [
          "All four have long-range periodic order",
          "Gas/liquid lack fixed positions (short-range only in liquid), amorphous solids are rigid without long-range order, and crystals exhibit long-range 3D periodic order",
          "Only liquids have fixed atomic positions",
          "Amorphous solids show sharp discrete Bragg peaks"
        ],
        "ans": 1,
        "exp": "Crystalline solids are uniquely characterized by both mechanical rigidity and long-range three-dimensional translational periodicity.",
        "sec": "1.1"
      },
      {
        "q": "70. Which two fundamental criteria govern the selection of a conventional unit cell?",
        "opts": [
          "Largest possible volume and lowest symmetry",
          "Highest symmetry consistent with the lattice and smallest volume satisfying that symmetry",
          "Arbitrary edge lengths and equal angles of 120°",
          "Always containing exactly one atom regardless of centering"
        ],
        "ans": 1,
        "exp": "By crystallographic convention, a unit cell is chosen to display the highest possible symmetry while having the smallest volume compatible with that symmetry.",
        "sec": "1.2"
      },
      {
        "q": "71. What does the standard crystallography file extension '.cif' stand for?",
        "opts": [
          "Crystal Image File",
          "Crystallographic Information File",
          "Carbon Index Format",
          "Charge Integration Factor"
        ],
        "ans": 1,
        "exp": "CIF is the IUCr-standardized text format for archiving crystal structures, cells, and metadata.",
        "sec": "2.7"
      },
      {
        "q": "72. What is the purpose of 'polarizing light microscopy' before mounting a crystal?",
        "opts": [
          "To measure electron density",
          "To verify single-crystallinity (clean extinction) and spot cracks or twinning",
          "To freeze the crystal",
          "To dissolve the sample"
        ],
        "ans": 1,
        "exp": "Under crossed polarizers, an anisotropic single crystal extinguishes uniformly every 90° of rotation.",
        "sec": "3.5"
      },
      {
        "q": "73. Why are single crystals typically cooled to ~100 K during modern X-ray data collection?",
        "opts": [
          "To melt the solvent",
          "To reduce atomic thermal vibration and slow radiation damage",
          "To increase X-ray wavelength",
          "To turn them amorphous"
        ],
        "ans": 1,
        "exp": "Flash-cooling in a 100 K nitrogen stream sharpens high-angle diffraction and extends crystal lifetime.",
        "sec": "3.4"
      },
      {
        "q": "74. What is the name of the tiny flexible loop commonly used to mount crystals for cryo-diffraction?",
        "opts": [
          "Glass prism",
          "Nylon or polymer cryo-loop (e.g., MiTeGen)",
          "Steel bolt",
          "Copper wire coil"
        ],
        "ans": 1,
        "exp": "Low-background polymer or nylon loops minimize unwanted scattering around the crystal.",
        "sec": "2.4"
      },
      {
        "q": "75. Which database is the open-access repository for small-molecule and mineral CIF files?",
        "opts": [
          "COD (Crystallography Open Database)",
          "Netflix",
          "PubMed Only",
          "Wikipedia"
        ],
        "ans": 0,
        "exp": "COD provides free, open-access CIF files of organic, inorganic, metal-organic, and mineral structures.",
        "sec": "2.7"
      },
      {
        "q": "76. Which global open database stores 3D structures of proteins, DNA, and RNA?",
        "opts": [
          "CSD",
          "wwPDB (RCSB PDB / PDBe / PDBj)",
          "ICDD PDF-5+",
          "RRUFF"
        ],
        "ans": 1,
        "exp": "The Worldwide Protein Data Bank (wwPDB) archives biological macromolecular structures.",
        "sec": "2.7"
      },
      {
        "q": "77. Which mineral database combines verified XRD patterns with Raman and IR spectra?",
        "opts": [
          "RRUFF",
          "wwPDB",
          "BMRB",
          "EMDB"
        ],
        "ans": 0,
        "exp": "The RRUFF project pairs verified mineral chemistry with Raman/IR spectroscopy and X-ray diffraction.",
        "sec": "2.7"
      },
      {
        "q": "78. What is the 'asymmetric unit' of a crystal?",
        "opts": [
          "The entire macroscopic crystal",
          "The smallest symmetry-independent part that generates the whole unit cell when symmetry is applied",
          "An empty vacuum corner",
          "The detector pixel"
        ],
        "ans": 1,
        "exp": "Applying the space group's symmetry operations to the asymmetric unit builds the entire unit cell.",
        "sec": "2.4"
      },
      {
        "q": "79. What does 'Z' mean in a crystallographic table (e.g., Z = 4)?",
        "opts": [
          "Atomic number of Zinc",
          "Number of formula units per unit cell",
          "Number of detectors",
          "Bragg reflection order"
        ],
        "ans": 1,
        "exp": "Z counts how many chemical formula units occupy one unit cell.",
        "sec": "2.4"
      },
      {
        "q": "80. If a compound forms a crystal with a = b = c = 10 Å (cubic), what is its unit cell volume?",
        "opts": [
          "30 Å³",
          "100 Å³",
          "1000 Å³",
          "10000 Å³"
        ],
        "ans": 2,
        "exp": "V = a³ = 10 × 10 × 10 = 1000 Å³.",
        "sec": "1.2"
      },
      {
        "q": "81. What is the difference between 'anisotropic' and 'isotropic' behavior in crystals?",
        "opts": [
          "Anisotropic properties depend on crystallographic direction; isotropic are identical in all directions",
          "They mean the same thing",
          "Only liquids are anisotropic",
          "Isotropic crystals have no atoms"
        ],
        "ans": 0,
        "exp": "Because crystal packing varies with direction, refractive index, thermal expansion, and hardness are often anisotropic.",
        "sec": "1.1"
      },
      {
        "q": "82. In everyday ice (Ice Ih), which crystal system do snowflakes naturally reflect?",
        "opts": [
          "Cubic",
          "Hexagonal (6-fold symmetry)",
          "Triclinic",
          "Monoclinic"
        ],
        "ans": 1,
        "exp": "Hexagonal hydrogen-bonded rings of H₂O give snowflakes their iconic 6-pointed symmetry.",
        "sec": "1.2"
      },
      {
        "q": "83. Which crystallographic notation is officially recommended by the IUCr dictionary for four-index hexagonal planes and directions?",
        "opts": [
          "Bravais-Miller notation: (hkil) for planes and [uvtw] for directions",
          "Cartesian coordinates (x, y, z) only",
          "Polar notation (r, θ, φ)",
          "Seitz notation {R|t}"
        ],
        "ans": 0,
        "exp": "The IUCr dictionary designates four-index hexagonal indexing (with i = −(h+k) or t = −(u+v)) as Bravais-Miller notation.",
        "sec": "1.3"
      },
      {
        "q": "84. Which mineral famously exhibits double refraction (birefringence) in a Trigonal/Rhombohedral habit?",
        "opts": [
          "Calcite (CaCO₃)",
          "Diamond",
          "Table salt",
          "Glass"
        ],
        "ans": 0,
        "exp": "Calcite belongs to the trigonal space group R3̄c and splits unpolarized light into two rays.",
        "sec": "2.2"
      },
      {
        "q": "85. What is 'packing efficiency' in a simple cubic (P) crystal of identical touching spheres?",
        "opts": [
          "~52.4%",
          "~68.0%",
          "~74.0%",
          "100%"
        ],
        "ans": 0,
        "exp": "Simple cubic (P) packs π/6 ≈ 52.4%; BCC (I) packs 68.0%; FCC (F) and HCP pack 74.0%.",
        "sec": "1.2"
      },
      {
        "q": "86. What is the packing efficiency of identical touching spheres in an FCC (Face-Centered Cubic) crystal?",
        "opts": [
          "52.4%",
          "68.0%",
          "74.0%",
          "90.0%"
        ],
        "ans": 2,
        "exp": "FCC and HCP achieve the maximum possible close-packing density of π/(3√2) ≈ 74.05%.",
        "sec": "1.2"
      },
      {
        "q": "87. What is the coordination number of an atom in a simple Body-Centered Cubic (BCC) metal like α-Fe?",
        "opts": [
          "4",
          "6",
          "8",
          "12"
        ],
        "ans": 2,
        "exp": "Each atom in BCC touches 8 nearest neighbors located at the cube corners around it.",
        "sec": "1.2"
      },
      {
        "q": "88. What is the coordination number of an atom in an FCC metal like Copper (Cu) or Gold (Au)?",
        "opts": [
          "4",
          "6",
          "8",
          "12"
        ],
        "ans": 3,
        "exp": "Close-packed FCC and HCP metals have 12 equidistant nearest neighbors.",
        "sec": "1.2"
      },
      {
        "q": "89. What does a 'space-filling' (or CPK) vs. 'ball-and-stick' model show in crystal visualization?",
        "opts": [
          "Ball-and-stick highlights bond geometry; space-filling reflects van der Waals / ionic radii",
          "They are identical",
          "Space-filling removes all atoms",
          "Ball-and-stick hides bonds"
        ],
        "ans": 0,
        "exp": "Both styles are complementary: ball-and-stick reveals connectivity, while space-filling reveals steric bulk.",
        "sec": "1.2"
      },
      {
        "q": "90. What is 'thermal motion' represented by in ORTEP crystal structure plots?",
        "opts": [
          "Random colors",
          "Anisotropic displacement ellipsoids (typically at 50% probability)",
          "X-ray beam widths",
          "Miller planes"
        ],
        "ans": 1,
        "exp": "Ellipsoids show the direction and magnitude of each atom's thermal vibration around its mean position.",
        "sec": "1.3"
      },
      {
        "q": "91. Which type of solid produces sharp, discrete diffraction spots with 5-fold symmetry?",
        "opts": [
          "Glass",
          "Liquid",
          "Quasicrystal",
          "Simple cubic metal"
        ],
        "ans": 2,
        "exp": "Dan Shechtman discovered icosahedral quasicrystals (2011 Nobel Prize in Chemistry).",
        "sec": "1.1b"
      },
      {
        "q": "92. Why do crystals often cleave cleanly along flat surfaces?",
        "opts": [
          "Because of gravity",
          "Because certain (hkl) planes have lower surface energy / weaker interplanar bonding",
          "Because X-rays cut them",
          "Because they are hollow"
        ],
        "ans": 1,
        "exp": "Cleavage planes like mica (001) or calcite {101̄1} break across the weakest chemical bonds.",
        "sec": "2.3"
      },
      {
        "q": "93. What are the two fundamental physical quantities carried by every X-ray diffraction wave?",
        "opts": [
          "Color and mass",
          "Amplitude |F| and phase φ",
          "Temperature and volume",
          "Spin and charge"
        ],
        "ans": 1,
        "exp": "Reconstructing electron density requires both the measured amplitude and the lost phase angle.",
        "sec": "3.3"
      },
      {
        "q": "94. Which X-ray energy roughly corresponds to a wavelength of λ = 1.000 Å?",
        "opts": [
          "1.24 keV",
          "12.40 keV",
          "124.0 keV",
          "0.124 keV"
        ],
        "ans": 1,
        "exp": "Using E(keV) ≈ 12.3984 / λ(Å), λ = 1.000 Å gives E ≈ 12.40 keV.",
        "sec": "2.3"
      },
      {
        "q": "95. If X-ray energy increases from 10 keV to 20 keV, what happens to the wavelength λ?",
        "opts": [
          "It doubles",
          "It is cut in half",
          "It stays the same",
          "It becomes zero"
        ],
        "ans": 1,
        "exp": "Because E = hc/λ, energy and wavelength are inversely proportional.",
        "sec": "2.3"
      },
      {
        "q": "96. In diffraction, the detector records the 'scattering angle' between the direct beam and diffracted beam. What is this angle called?",
        "opts": [
          "θ",
          "2θ",
          "ω",
          "φ"
        ],
        "ans": 1,
        "exp": "If planes sit at Bragg angle θ to the incident beam, the diffracted beam deviates by 2θ.",
        "sec": "2.4"
      },
      {
        "q": "97. Which instrument component rotates the crystal accurately in 3D space during diffraction?",
        "opts": [
          "Goniometer",
          "Thermometer",
          "Barometer",
          "Magnetometer"
        ],
        "ans": 0,
        "exp": "Goniometers (single-axis, Eulerian cradle, or Kappa) orient the crystal relative to the X-ray beam.",
        "sec": "2.4"
      },
      {
        "q": "98. What protects the X-ray detector directly behind the transmitted direct beam?",
        "opts": [
          "Beamstop",
          "Glass lens",
          "Paper filter",
          "Magnet"
        ],
        "ans": 0,
        "exp": "A tiny lead/tungsten beamstop blocks the intense direct beam so it doesn't saturate or damage the detector.",
        "sec": "2.4"
      },
      {
        "q": "99. Which crystal defect causes a single sample to look like two intergrown crystals sharing a geometric rule?",
        "opts": [
          "Twinning",
          "Sublimation",
          "Melting",
          "Fluorescence"
        ],
        "ans": 0,
        "exp": "Twinning occurs when two or more domains intergrow according to a twin law.",
        "sec": "3.5"
      },
      {
        "q": "100. Why do researchers sometimes choose 'neutron diffraction' instead of X-ray diffraction?",
        "opts": [
          "To locate light atoms like H/D and probe magnetic ordering",
          "Because neutrons are cheaper than LEDs",
          "Because X-rays cannot hit cubic cells",
          "To avoid mathematics"
        ],
        "ans": 0,
        "exp": "Neutrons scatter from nuclei (making H/D strongly visible) and from unpaired electron spins.",
        "sec": "2.6"
      }
    ],
    "intermediate": [
      {
        "q": "1. What is a 'Point Group' in crystallography?",
        "opts": [
          "All translations in a crystal",
          "Symmetry operations that leave at least one point fixed",
          "A cluster of 5 atoms",
          "A single unit cell corner"
        ],
        "ans": 1,
        "exp": "Point group operations (rotations, mirrors, inversion, rotoinversion) leave at least one origin point fixed.",
        "sec": "3.3"
      },
      {
        "q": "2. Which proper rotation orders n are allowed in 3D periodic crystals?",
        "opts": [
          "1, 2, 3, 4, 5, 6",
          "1, 2, 3, 4, 6",
          "2, 4, 6, 8",
          "All integers n ≥ 1"
        ],
        "ans": 1,
        "exp": "By the Crystallographic Restriction Theorem, only n = 1, 2, 3, 4, 6 satisfy 2 cos(2π/n) ∈ ℤ.",
        "sec": "2.1"
      },
      {
        "q": "3. Why is a 5-fold rotation axis forbidden in periodic crystals?",
        "opts": [
          "5-fold symmetry breaks Newton's laws",
          "Regular pentagons cannot tile a plane without gaps or overlaps",
          "Atoms cannot form 5 bonds",
          "5-fold axes require a = b = c = 0"
        ],
        "ans": 1,
        "exp": "2 cos(72°) ≈ 0.618 is not an integer; geometrically, pentagons leave gaps when attempting periodic tiling.",
        "sec": "2.1"
      },
      {
        "q": "4. How many crystallographic 3D Point Groups exist?",
        "opts": [
          "14",
          "32",
          "65",
          "230"
        ],
        "ans": 1,
        "exp": "Combining crystallographic proper rotations, mirrors, and rotoinversions yields exactly 32 crystallographic point groups.",
        "sec": "3.3"
      },
      {
        "q": "5. What does the rotoinversion symbol 2̄ represent?",
        "opts": [
          "A 4-fold axis",
          "A mirror plane m",
          "A 2₁ screw axis",
          "An inversion center 1̄"
        ],
        "ans": 1,
        "exp": "Rotating by 180° around an axis and inverting through the origin is geometrically identical to reflecting across a mirror plane perpendicular to that axis (2̄ ≡ m).",
        "sec": "3.3"
      },
      {
        "q": "6. Why can a pure L-amino acid protein NEVER crystallize with a mirror plane (m) or inversion center (1̄)?",
        "opts": [
          "Proteins are too large",
          "m and 1̄ convert left-handed (L) molecules into right-handed (D) molecules",
          "Proteins absorb X-rays",
          "Mirror planes only exist in cubic cells"
        ],
        "ans": 1,
        "exp": "Improper operations (m, 1̄, glide planes) invert chirality. Since natural proteins only contain L-amino acids, they are restricted to the 65 Sohncke space groups.",
        "sec": "3.3"
      },
      {
        "q": "7. What does a 2₁ screw axis do?",
        "opts": [
          "Rotates 90° and reflects",
          "Rotates 180° and translates by 1/2 a unit cell along the axis",
          "Translates by 1/4 only",
          "Inverts through two points"
        ],
        "ans": 1,
        "exp": "An n_p screw axis rotates by 360°/n and translates by p/n along the rotation axis: 2₁ rotates 180° + shifts 1/2.",
        "sec": "2.2"
      },
      {
        "q": "8. What is a 'glide plane' (e.g., a, b, c, or n)?",
        "opts": [
          "A plane where crystals slide when heated",
          "Mirror reflection combined with translation parallel to the plane",
          "A face with zero atoms",
          "A type of X-ray detector"
        ],
        "ans": 1,
        "exp": "A glide plane reflects across a plane and translates parallel to it by half a lattice vector (or half diagonal for n).",
        "sec": "3.3"
      },
      {
        "q": "9. How many 3D crystallographic Space Groups exist in total?",
        "opts": [
          "32",
          "65",
          "140",
          "230"
        ],
        "ans": 3,
        "exp": "Combining the 14 Bravais lattices with 32 point groups and screw/glide translations yields 230 space groups.",
        "sec": "2.2"
      },
      {
        "q": "10. How many chiral (Sohncke) space groups are accessible to biological macromolecules like proteins?",
        "opts": [
          "14",
          "32",
          "65",
          "230"
        ],
        "ans": 2,
        "exp": "Out of the 230 space groups, 65 contain only proper rotations and screw axes (no mirrors, inversion, or glides).",
        "sec": "3.3"
      },
      {
        "q": "11. Why are X-rays (λ ≈ 0.5–2.5 Å) required to resolve atomic structures instead of visible light?",
        "opts": [
          "Visible light melts crystals",
          "Diffraction requires wavelength comparable to interatomic bond distances (~1–3 Å)",
          "X-rays travel faster than light",
          "Visible light has too much energy"
        ],
        "ans": 1,
        "exp": "Diffraction limits resolution to ~λ/2; visible light (~5000 Å) cannot resolve 1–2 Å atomic separations.",
        "sec": "2.3"
      },
      {
        "q": "12. In Bragg's Law (nλ = 2d sinθ), what does the term 2d sinθ physically represent?",
        "opts": [
          "The crystal thickness",
          "The optical path difference between rays reflected from adjacent planes",
          "The photon energy",
          "The unit cell volume"
        ],
        "ans": 1,
        "exp": "The lower ray travels an extra distance d sinθ going in plus d sinθ coming out, totaling 2d sinθ.",
        "sec": "2.3"
      },
      {
        "q": "13. If an X-ray beam hits planes at Bragg angle θ = 15°, what is the total deflection angle 2θ relative to the direct beam?",
        "opts": [
          "7.5°",
          "15°",
          "30°",
          "60°"
        ],
        "ans": 2,
        "exp": "The angle between incident and diffracted beams is always 2θ = 2 × 15° = 30°.",
        "sec": "2.3"
      },
      {
        "q": "14. Using Cu Kα radiation (λ = 1.54 Å), what is the theoretical minimum d-spacing observable (sinθ ≤ 1)?",
        "opts": [
          "0.77 Å",
          "1.54 Å",
          "3.08 Å",
          "0.38 Å"
        ],
        "ans": 0,
        "exp": "From 2d sinθ = λ, d_min = λ / (2 × 1) = 1.54 / 2 = 0.77 Å.",
        "sec": "2.3"
      },
      {
        "q": "15. Keeping d fixed, what happens to the Bragg angle θ if you switch from Cu Kα (1.54 Å) to shorter-wavelength Mo Kα (0.71 Å)?",
        "opts": [
          "θ increases",
          "θ decreases (diffraction pattern compresses inward)",
          "θ stays identical",
          "Diffraction disappears"
        ],
        "ans": 1,
        "exp": "Since sinθ = nλ/(2d), shorter λ gives smaller sinθ and smaller diffraction angles 2θ.",
        "sec": "2.3"
      },
      {
        "q": "16. What is the typical wavelength of standard laboratory Cu Kα X-rays?",
        "opts": [
          "0.154 Å",
          "0.7107 Å",
          "1.5418 Å",
          "15.4 Å"
        ],
        "ans": 2,
        "exp": "Cu Kα is ~1.5418 Å; Mo Kα is ~0.7107 Å.",
        "sec": "2.3"
      },
      {
        "q": "17. What characterizes a Body-Centered (I) lattice in its X-ray diffraction pattern?",
        "opts": [
          "Only h=0 spots appear",
          "Reflections with h + k + l = odd are systematically absent",
          "All spots have equal intensity",
          "Only hexagonal spots appear"
        ],
        "ans": 1,
        "exp": "Waves from (0,0,0) and (1/2,1/2,1/2) differ by phase π(h+k+l), canceling completely when h+k+l is odd.",
        "sec": "2.3"
      },
      {
        "q": "18. Which reflection condition defines a Face-Centered (F) lattice?",
        "opts": [
          "h + k + l = even",
          "h, k, l must be either all even or all odd (unmixed parity)",
          "l = 3n",
          "h = 0 only"
        ],
        "ans": 1,
        "exp": "For an F lattice, mixed even/odd indices interfere destructively; only all-even or all-odd (hkl) survive.",
        "sec": "2.3"
      },
      {
        "q": "19. What diagnostic reflection pattern reveals a 2₁ screw axis along the b-axis?",
        "opts": [
          "All (hkl) with h+k odd are absent",
          "Along axial reflections (0k0), only k = even are present",
          "Only (000) is present",
          "All reflections are doubled"
        ],
        "ans": 1,
        "exp": "A 2₁ screw along b causes systematic absences for (0k0) when k is odd, leaving only k = 2n.",
        "sec": "2.2"
      },
      {
        "q": "20. In the space group symbol P2₁/c, what does '/c' denote?",
        "opts": [
          "Cubic system",
          "A c-glide plane perpendicular to the 2₁ screw axis (b)",
          "A C-centered lattice",
          "Copper radiation"
        ],
        "ans": 1,
        "exp": "The slash indicates a plane perpendicular to the 2₁ axis: 'c' is a glide plane shifting by c/2.",
        "sec": "2.2"
      },
      {
        "q": "21. In Seitz notation {R | t}, what does the matrix R represent and what does t represent?",
        "opts": [
          "R is a point operation (rotation/mirror/inversion); t is a translation vector",
          "R is wavelength; t is time",
          "R is R-factor; t is temperature",
          "R is radius; t is thickness"
        ],
        "ans": 0,
        "exp": "A space-group operation transforms fractional coordinates via r′ = Rr + t.",
        "sec": "3.3"
      },
      {
        "q": "22. For a mirror plane perpendicular to the b-axis (m ⊥ b), how does (x, y, z) transform?",
        "opts": [
          "(−x, y, z)",
          "(x, −y, z)",
          "(x, y, −z)",
          "(−x, −y, −z)"
        ],
        "ans": 1,
        "exp": "Reflecting across the ac-plane flips only the y coordinate: M_b = diag(1, −1, 1).",
        "sec": "3.3"
      },
      {
        "q": "23. What is the coordinate transformation of an a-glide plane perpendicular to b (a ⊥ b)?",
        "opts": [
          "(x + 1/2, −y, z)",
          "(x, −y, z + 1/2)",
          "(x + 1/2, −y, z + 1/2)",
          "(x + 1/4, −y, z + 1/4)"
        ],
        "ans": 0,
        "exp": "a-glide ⊥ b reflects across the ac-plane (y → −y) and translates by a/2 (+1/2 along x).",
        "sec": "2.2"
      },
      {
        "q": "24. What is the coordinate transformation of a c-glide plane perpendicular to b (c ⊥ b)?",
        "opts": [
          "(x + 1/2, −y, z)",
          "(x, −y, z + 1/2)",
          "(x, y + 1/2, −z)",
          "(−x, y, z + 1/2)"
        ],
        "ans": 1,
        "exp": "c-glide ⊥ b applies M_b (y → −y) plus translation (0, 0, 1/2).",
        "sec": "2.2"
      },
      {
        "q": "25. What is the coordinate transformation of a diagonal n-glide plane perpendicular to b?",
        "opts": [
          "(x + 1/2, −y, z)",
          "(x, −y, z + 1/2)",
          "(x + 1/2, −y, z + 1/2)",
          "(x + 1/4, −y, z + 1/4)"
        ],
        "ans": 2,
        "exp": "An n-glide reflects across the plane and shifts by half a face diagonal: (a + c)/2.",
        "sec": "2.2"
      },
      {
        "q": "26. What happens when you apply a diamond d-glide plane (⊥ b, shift (a+c)/4) twice?",
        "opts": [
          "Identity (0,0,0)",
          "Translation by (1/2, 0, 1/2) — a face-centering vector!",
          "Inversion",
          "Rotation by 90°"
        ],
        "ans": 1,
        "exp": "Applying (x+1/4, −y, z+1/4) twice gives (x+1/2, y, z+1/2), which is why d-glides only occur in centered (F or I) lattices.",
        "sec": "2.2"
      },
      {
        "q": "27. Which lattice centerings allow a diamond d-glide plane?",
        "opts": [
          "P only",
          "F and I centered lattices",
          "C only",
          "All 14 lattices"
        ],
        "ans": 1,
        "exp": "Because g² equals a quarter-×-2 = half-diagonal translation, d-glides appear only in F- or I-centered lattices (e.g., Fd3̄m, Fddd, I4₁/amd).",
        "sec": "2.2"
      },
      {
        "q": "28. What zonal systematic absence is caused by an a-glide plane perpendicular to b?",
        "opts": [
          "h0l: h = odd absent (h = 2n present)",
          "h0l: l = odd absent",
          "0k0: k = odd absent",
          "hkl: h+k+l = odd absent"
        ],
        "ans": 0,
        "exp": "In zone (h0l) where k=0, the phase factor is 1 + exp(iπh), canceling when h is odd.",
        "sec": "2.2"
      },
      {
        "q": "29. What zonal systematic absence is caused by a c-glide plane perpendicular to b?",
        "opts": [
          "h0l: h = odd absent",
          "h0l: l = odd absent (l = 2n present)",
          "hk0: k = odd absent",
          "00l: l = 4n only"
        ],
        "ans": 1,
        "exp": "In zone (h0l), phase factor 1 + exp(iπl) cancels for odd l.",
        "sec": "2.2"
      },
      {
        "q": "30. What zonal systematic absence is caused by an n-glide plane perpendicular to b?",
        "opts": [
          "h0l: h + l = odd absent (h + l = 2n present)",
          "h0l: h = odd absent",
          "0kl: k = odd absent",
          "hkl: all odd absent"
        ],
        "ans": 0,
        "exp": "In zone (h0l), phase factor 1 + exp(iπ(h+l)) cancels whenever h+l is odd.",
        "sec": "2.2"
      },
      {
        "q": "31. What systematic absence characterizes a b-glide plane perpendicular to c?",
        "opts": [
          "hk0: k = odd absent (k = 2n present)",
          "h0l: h = odd absent",
          "0kl: l = odd absent",
          "00l: l = odd absent"
        ],
        "ans": 0,
        "exp": "b-glide ⊥ c shifts by b/2, causing (hk0) reflections with k odd to vanish.",
        "sec": "2.2"
      },
      {
        "q": "32. What rotation and translation define a 4₂ screw axis along c?",
        "opts": [
          "90° rotation + c/2 translation",
          "180° rotation + c/4 translation",
          "90° rotation + c/4 translation",
          "60° rotation + c/2 translation"
        ],
        "ans": 0,
        "exp": "An n_p screw axis always rotates by 360°/n and translates by p/n: 4₂ = 90° + 2c/4 = 90° + c/2.",
        "sec": "2.2"
      },
      {
        "q": "33. What axial reflection condition (00l) is produced by a 4₁ (or 4₃) screw axis along c?",
        "opts": [
          "l = 2n",
          "l = 3n",
          "l = 4n",
          "l = 6n"
        ],
        "ans": 2,
        "exp": "Only every 4th reflection along (00l) survives for 4₁ and 4₃ screws.",
        "sec": "2.2"
      },
      {
        "q": "34. What axial reflection condition (00l) is produced by a 4₂ screw axis along c?",
        "opts": [
          "l = 2n",
          "l = 3n",
          "l = 4n",
          "No extinction"
        ],
        "ans": 0,
        "exp": "Since 4₂ shifts by 2/4 = 1/2 along c, its (00l) extinction matches 2₁: l = 2n present.",
        "sec": "2.2"
      },
      {
        "q": "35. Which pair of screw axes are enantiomorphic (left-handed vs. right-handed mirror twins)?",
        "opts": [
          "4₁ and 4₃ (and 3₁ and 3₂, 6₁ and 6₅)",
          "2₁ and 2₁",
          "4₂ and 6₃",
          "2₁ and m"
        ],
        "ans": 0,
        "exp": "Screw axes n_p and n_{n-p} have opposite handedness and produce identical systematic absences.",
        "sec": "3.3"
      },
      {
        "q": "36. What systematic absence condition arises from a 3₁ or 3₂ screw axis along c?",
        "opts": [
          "00l: l = 2n",
          "00l: l = 3n",
          "00l: l = 4n",
          "hk0: h+k = 3n"
        ],
        "ans": 1,
        "exp": "Both 3₁ and 3₂ produce 00l: l = 3n present (cannot be distinguished from absences alone.).",
        "sec": "2.2"
      },
      {
        "q": "37. What is the reflection condition for an obverse rhombohedral (R) lattice indexed on hexagonal axes?",
        "opts": [
          "h + k + l = 2n",
          "−h + k + l = 3n",
          "h + l = 2n",
          "k = 2n"
        ],
        "ans": 1,
        "exp": "Centering points (2/3, 1/3, 1/3) and (1/3, 2/3, 2/3) cancel unless −h + k + l = 3n.",
        "sec": "2.2"
      },
      {
        "q": "38. What is the systematic absence condition for a C-centered lattice?",
        "opts": [
          "h + k = odd absent",
          "k + l = odd absent",
          "h + l = odd absent",
          "h + k + l = odd absent"
        ],
        "ans": 0,
        "exp": "C-centering places an extra point at (1/2, 1/2, 0), giving 1 + (−1)^(h+k) = 0 when h+k is odd.",
        "sec": "2.2"
      },
      {
        "q": "39. What does the 'space group symbol' P2₁2₁2₁ tell you?",
        "opts": [
          "Primitive orthorhombic cell with three mutually perpendicular 2₁ screw axes",
          "Cubic cell with 3 mirrors",
          "Triclinic cell",
          "Face-centered cell"
        ],
        "ans": 0,
        "exp": "P2₁2₁2₁ is the most common space group for proteins (Sohncke chiral group #19).",
        "sec": "3.3"
      },
      {
        "q": "40. In the space group symbol P2₁/n, what symmetry is perpendicular to the unique 2₁ screw axis?",
        "opts": [
          "An n-glide plane",
          "A mirror plane",
          "A 4-fold axis",
          "A C-centering"
        ],
        "ans": 0,
        "exp": "P2₁/n is an alternative monoclinic setting of P2₁/c (space group #14) with an n-glide ⊥ b.",
        "sec": "3.3"
      },
      {
        "q": "41. Which is the single most populated space group in the Cambridge Structural Database (CSD) for small organic molecules?",
        "opts": [
          "P2₁/c (and P2₁/n)",
          "P1",
          "Fd3̄m",
          "Pm3̄m"
        ],
        "ans": 0,
        "exp": "Centrosymmetric monoclinic P2₁/c (#14) accounts for roughly 35% of all organic small-molecule structures.",
        "sec": "2.7"
      },
      {
        "q": "42. What is a 'Laue class' (or Laue group)?",
        "opts": [
          "The 11 centrosymmetric point groups obtained by adding an inversion center (1̄) to the 32 point groups",
          "The 7 crystal systems",
          "A laser wavelength",
          "A type of powder detector"
        ],
        "ans": 0,
        "exp": "Because of Friedel's Law, normal X-ray diffraction symmetry always appears centrosymmetric—producing 11 Laue classes.",
        "sec": "3.2"
      },
      {
        "q": "43. How many distinct Laue classes exist in 3D crystallography?",
        "opts": [
          "7",
          "11",
          "14",
          "32"
        ],
        "ans": 1,
        "exp": "There are exactly 11 crystallographic Laue classes (e.g., 1̄, 2/m, mmm, 4/m, 4/mmm, 3̄, 3̄m, 6/m, 6/mmm, m3̄, m3̄m).",
        "sec": "2.1"
      },
      {
        "q": "44. Which point symmetry operation is equivalent to rotoinversion 1̄?",
        "opts": [
          "Mirror reflection m",
          "Inversion center through the origin",
          "2-fold rotation",
          "Identity"
        ],
        "ans": 1,
        "exp": "1̄ sends (x, y, z) → (−x, −y, −z), which is pure inversion.",
        "sec": "3.3"
      },
      {
        "q": "45. Which point group symbol denotes a centrosymmetric crystal?",
        "opts": [
          "P2₁",
          "222",
          "m3̄m",
          "4mm"
        ],
        "ans": 2,
        "exp": "A crystal is centrosymmetric if its point group contains 1̄ (e.g., m3̄m, 2/m, mmm).",
        "sec": "2.2"
      },
      {
        "q": "46. Why can a crystal NOT exhibit piezoelectricity or second-harmonic generation (SHG) if it is centrosymmetric?",
        "opts": [
          "It absorbs all electricity",
          "Inversion symmetry cancels out any net polar dipole or even-order nonlinear response",
          "It has no electrons",
          "It is too cold"
        ],
        "ans": 1,
        "exp": "Polar/NLO properties require non-centrosymmetric space groups.",
        "sec": "2.2"
      },
      {
        "q": "47. Which three vectors appear in the 3D Laue equations a·(S−S₀) = hλ, b·(S−S₀) = kλ, c·(S−S₀) = lλ?",
        "opts": [
          "Incident unit vector S₀, scattered unit vector S, and lattice vectors a, b, c",
          "Thermal factors",
          "Crystal density",
          "Detector pixels"
        ],
        "ans": 0,
        "exp": "All three dot-product conditions must be satisfied simultaneously for 3D constructive interference.",
        "sec": "2.4"
      },
      {
        "q": "48. What is the weighted-average wavelength of laboratory Mo Kα radiation?",
        "opts": [
          "0.5609 Å",
          "0.7107 Å",
          "1.5418 Å",
          "2.29 Å"
        ],
        "ans": 1,
        "exp": "Mo Kα ≈ 0.7107 Å (17.45 keV), ideal for routine small-molecule structures and heavy-atom compounds.",
        "sec": "2.3"
      },
      {
        "q": "49. What is the weighted-average wavelength and energy of laboratory Ag Kα radiation?",
        "opts": [
          "0.5609 Å (22.10 keV)",
          "0.7107 Å (17.45 keV)",
          "1.5418 Å (8.04 keV)",
          "1.0000 Å (12.40 keV)"
        ],
        "ans": 0,
        "exp": "Ag Kα₁ = 0.5594 Å (22.16 keV), Kα₂ = 0.5638 Å (21.99 keV); weighted average Kα = 0.5609 Å (22.10 keV).",
        "sec": "2.3"
      },
      {
        "q": "50. Why is Cu Kα radiation often preferred over Mo Kα for determining the absolute configuration of light-atom organic molecules?",
        "opts": [
          "Cu Kα gives stronger anomalous dispersion (f″) for O, N, and C atoms",
          "Cu Kα has higher energy",
          "Cu Kα has zero absorption",
          "Mo Kα cannot diffract organic crystals"
        ],
        "ans": 0,
        "exp": "Longer-wavelength Cu Kα (1.5418 Å) yields measurable Bijvoet differences even for light atoms (O, N, S), improving Flack parameter accuracy.",
        "sec": "3.3"
      },
      {
        "q": "51. What is the minimum 2θ angle required with Mo Kα (0.7107 Å) to reach the IUCr resolution limit sinθ/λ = 0.60 Å⁻¹?",
        "opts": [
          "25.2°",
          "50.5°",
          "90.0°",
          "135.4°"
        ],
        "ans": 1,
        "exp": "sinθ = 0.60 × 0.7107 = 0.4264 ⇒ θ ≈ 25.24° ⇒ 2θ ≈ 50.5°.",
        "sec": "2.3"
      },
      {
        "q": "52. What is the minimum 2θ angle required with Cu Kα (1.5418 Å) to reach the IUCr resolution limit sinθ/λ = 0.60 Å⁻¹?",
        "opts": [
          "50.5°",
          "90.0°",
          "135.4°",
          "180.0°"
        ],
        "ans": 2,
        "exp": "sinθ = 0.60 × 1.5418 = 0.9251 ⇒ θ ≈ 67.68° ⇒ 2θ ≈ 135.4°.",
        "sec": "2.3"
      },
      {
        "q": "53. In an X-ray lab, what is the main advantage of a rotating-anode or liquid-metal-jet source over a sealed tube?",
        "opts": [
          "Much higher brilliance/flux because heat is dissipated away from the electron beam impact spot",
          "Wider wavelength",
          "No power required",
          "Works with visible light"
        ],
        "ans": 0,
        "exp": "Moving the target metal (rotating cylinder or molten Ga/In/Sn jet) prevents melting at high beam power.",
        "sec": "2.4"
      },
      {
        "q": "54. What key mechanical advantage does a Kappa (κ) goniometer have over a classic Eulerian Cradle?",
        "opts": [
          "Replaces the bulky χ-circle with an angled ~50° arm, freeing open space for close area detectors and cryostreams",
          "It cannot rotate φ",
          "It only works for gases",
          "It removes the X-ray beam"
        ],
        "ans": 0,
        "exp": "Open κ-geometry minimizes shadowing and collision risks with modern area detectors and cooling nozzles.",
        "sec": "2.4"
      },
      {
        "q": "55. What makes hybrid-pixel photon-counting detectors (like Pilatus and Eiger) superior to older CCDs?",
        "opts": [
          "Direct X-ray photon counting with virtually zero readout noise and fast shutterless operation",
          "They use photographic paper",
          "They only measure one spot per week",
          "They require wet darkrooms"
        ],
        "ans": 0,
        "exp": "HPC detectors convert each X-ray photon straight into a digital count with microsecond dead-time.",
        "sec": "2.4"
      },
      {
        "q": "56. What special innovation distinguishes the JUNGFRAU charge-integrating hybrid-pixel detector developed at PSI?",
        "opts": [
          "Dynamic per-pixel 3-stage gain switching, handling both single photons and intense XFEL pulses without saturation",
          "Magnetic levitation",
          "Only detects neutrons",
          "Uses photographic film"
        ],
        "ans": 0,
        "exp": "JUNGFRAU automatically adapts gain per pixel per frame, reaching ~10⁴ photons/pixel/pulse dynamic range.",
        "sec": "2.6"
      },
      {
        "q": "57. What is Bragg–Brentano geometry in powder X-ray diffraction?",
        "opts": [
          "A reflection flat-plate θ/2θ parafocusing powder geometry",
          "A transmission capillary geometry",
          "A neutron TOF tube",
          "A single-crystal cryo-loop"
        ],
        "ans": 0,
        "exp": "Bragg–Brentano uses a flat sample in reflection; Debye–Scherrer uses a spinning capillary in transmission.",
        "sec": "2.6"
      },
      {
        "q": "58. Which database is the flagship commercial powder diffraction file for phase ID with over 1.1 million patterns?",
        "opts": [
          "ICDD PDF-5+ (formerly JCPDS)",
          "wwPDB",
          "BMRB",
          "PubChem"
        ],
        "ans": 0,
        "exp": "ICDD PDF-5+ consolidates inorganic and organic powder patterns for qualitative and quantitative phase ID.",
        "sec": "2.7"
      },
      {
        "q": "59. Which property makes 'pink beam' (ΔE/E ≈ 1–10%) so useful at synchrotrons?",
        "opts": [
          "Much higher photon flux than monochromatic with far less spot overlap than broad white beam",
          "It removes all Bragg peaks",
          "It works at room temperature without detectors",
          "It only diffracts glass"
        ],
        "ans": 0,
        "exp": "Pink beam balances high throughput (10–100× flux) with manageable spot crowding for serial and time-resolved XRD.",
        "sec": "2.6"
      },
      {
        "q": "60. In neutron diffraction, what is the bound coherent scattering length b_c of natural Hydrogen (¹H) vs. Deuterium (²H / D)?",
        "opts": [
          "¹H = −3.74 fm, ²H/D = +6.67 fm",
          "Both are +1.0 fm",
          "Both are +26.0 fm",
          "¹H = 0, ²H = 0"
        ],
        "ans": 0,
        "exp": "NIST NCNR values: ¹H has negative b_c (−3.739 fm) while D has positive b_c (+6.671 fm), comparable to C (+6.646 fm).",
        "sec": "2.6"
      },
      {
        "q": "61. Why do crystallographers frequently deuterate (replace ¹H with ²H) protein or crystal samples for neutron diffraction?",
        "opts": [
          "To make H visible as strong positive peaks and eliminate ¹H's large incoherent background scattering",
          "To dissolve the crystal",
          "To double the X-ray flux",
          "To remove carbon atoms"
        ],
        "ans": 0,
        "exp": "¹H has an enormous incoherent scattering cross-section (~80 barns) and negative b_c; D has low incoherent background and b_c = +6.67 fm.",
        "sec": "2.6"
      },
      {
        "q": "62. Why does the neutron scattering length b_c NOT decrease with increasing sinθ/λ like X-ray f(θ)?",
        "opts": [
          "Because the atomic nucleus (~10⁻⁵ Å) is essentially a point scatterer compared to λ (~1 Å)",
          "Because neutrons move slower than sound",
          "Because neutrons have no mass",
          "Because electrons block high angles"
        ],
        "ans": 0,
        "exp": "Unlike finite ~1 Å electron clouds, nuclear sizes are ~10⁵× smaller than thermal neutron wavelengths.",
        "sec": "2.6"
      },
      {
        "q": "63. What is the approximate de Broglie wavelength of a thermal neutron with kinetic energy E = 25 meV?",
        "opts": [
          "0.01 Å",
          "1.8 Å",
          "50 Å",
          "500 Å"
        ],
        "ans": 1,
        "exp": "λ(Å) = 0.286 / √E(eV) = 0.286 / √0.025 ≈ 1.81 Å — ideal for atomic diffraction.",
        "sec": "2.6"
      },
      {
        "q": "64. Which unique physical property of a crystal can neutron diffraction probe directly that conventional X-ray diffraction cannot?",
        "opts": [
          "Long-range magnetic spin ordering (ferromagnetism / antiferromagnetism)",
          "Crystal color",
          "Unit cell volume",
          "Melting point"
        ],
        "ans": 0,
        "exp": "Neutrons possess spin-1/2 and a magnetic dipole moment that interacts with unpaired electrons.",
        "sec": "2.6"
      },
      {
        "q": "65. In back-reflection Laue diffraction, what is the primary everyday laboratory application?",
        "opts": [
          "Determining the exact crystallographic orientation of a large single crystal wafer or boule",
          "Measuring protein mass",
          "Detecting glass",
          "Melting metals"
        ],
        "ans": 0,
        "exp": "Back-reflection Laue maps symmetry zones on a stationary crystal to cut wafers along (100), (110), or (111).",
        "sec": "2.6"
      },
      {
        "q": "66. What problem is known as 'harmonic overlap' in broad white-beam Laue diffraction?",
        "opts": [
          "Reflections (hkl), (2h,2k,2l), etc. at wavelengths λ, λ/2, … land on the exact same detector pixel",
          "The detector overheats",
          "The crystal turns into powder",
          "All peaks vanish"
        ],
        "ans": 0,
        "exp": "Because (hkl) at λ and (2h,2k,2l) at λ/2 satisfy the same Bragg angle θ, their intensities superimpose.",
        "sec": "2.6"
      },
      {
        "q": "67. In powder XRD, what does the 'Rietveld refinement' method do?",
        "opts": [
          "Fits the entire calculated powder profile against the observed pattern by least squares to refine crystal structure and phase fractions",
          "Only counts the highest peak",
          "Solves the phase problem for proteins",
          "Measures optical refraction"
        ],
        "ans": 0,
        "exp": "Hugo Rietveld's full-pattern method extracts atomic coordinates, unit cells, and quantitative phase wt% from overlapping powder peaks.",
        "sec": "3.3"
      },
      {
        "q": "68. According to the Scherrer equation, what happens to powder XRD diffraction peaks as crystallite size gets smaller (nanocrystals)?",
        "opts": [
          "Peaks become broader",
          "Peaks become infinitely sharp",
          "Peaks disappear to zero",
          "Peaks split into 10 peaks"
        ],
        "ans": 0,
        "exp": "Peak FWHM β ∝ λ / (L cosθ); smaller crystallite size L produces broader diffraction peaks.",
        "sec": "2.3"
      },
      {
        "q": "69. Which database specifically archives peer-reviewed mineral crystal structures maintained by MSA and MAC?",
        "opts": [
          "AMCSD (American Mineralogist Crystal Structure Database)",
          "CSD",
          "wwPDB",
          "BMRB"
        ],
        "ans": 0,
        "exp": "AMCSD provides free CIFs of peer-reviewed mineral structures from major mineralogy journals.",
        "sec": "2.7"
      },
      {
        "q": "70. Which database is primarily dedicated to inorganic crystal structures (oxides, ceramics, salts, minerals) managed by FIZ Karlsruhe?",
        "opts": [
          "ICSD (Inorganic Crystal Structure Database)",
          "wwPDB",
          "CSD",
          "PubMed"
        ],
        "ans": 0,
        "exp": "ICSD is the authoritative curated repository of inorganic crystal structures.",
        "sec": "2.7"
      },
      {
        "q": "71. Which database is run by the CCDC and holds over 1.3 million small-molecule organic and organometallic crystal structures?",
        "opts": [
          "CSD (Cambridge Structural Database)",
          "ICSD",
          "wwPDB",
          "RRUFF"
        ],
        "ans": 0,
        "exp": "The CSD is the central global archive for organic and metal-organic small molecules.",
        "sec": "2.7"
      },
      {
        "q": "72. Starting in 2025, through which online platform is Pearson's Crystal Data (metals, alloys, and intermetallics) provided?",
        "opts": [
          "RCSB Protein Data Bank",
          "ASM Materials Platform for Data Science (ASM MPDS)",
          "Google Scholar",
          "RRUFF Raman archive"
        ],
        "ans": 1,
        "exp": "Starting in 2025, Pearson's Crystal Data is made available online through ASM International as the crystal structure component of the ASM Materials Platform for Data Science (MPDS).",
        "sec": "2.7"
      },
      {
        "q": "73. What correction accounts for the varying speed with which reciprocal lattice points sweep through the Ewald sphere?",
        "opts": [
          "Lorentz factor",
          "Absorption factor",
          "Fluorescence yield",
          "R-free"
        ],
        "ans": 0,
        "exp": "The Lorentz factor corrects geometric dwell time on the Ewald sphere during crystal rotation.",
        "sec": "3.1"
      },
      {
        "q": "74. What causes 'polarization correction' to be applied to measured X-ray diffraction intensities?",
        "opts": [
          "Unpolarized X-rays become partially polarized upon scattering by electrons (factor ½(1+cos²2θ))",
          "Crystal twinning",
          "Magnetic spins",
          "Cold nitrogen gas"
        ],
        "ans": 0,
        "exp": "Thomson scattering attenuates the component vibrating in the scattering plane by cos²2θ.",
        "sec": "3.5"
      },
      {
        "q": "75. When is X-ray absorption correction (exp(−μt)) MOST critical?",
        "opts": [
          "When using long-wavelength Cu Kα on crystals containing heavy elements (e.g., Au, Pt, I, Pb)",
          "When measuring H₂ gas",
          "For pure carbon at 50 keV",
          "Absorption never occurs"
        ],
        "ans": 0,
        "exp": "Linear absorption coefficient μ increases sharply with atomic number Z (~Z⁴) and wavelength λ (~λ³).",
        "sec": "3.1"
      },
      {
        "q": "76. Approximately what spectral peak brilliance (in photons s⁻¹ mm⁻² mrad⁻² [0.1% BW]⁻¹) is achieved by 3rd- vs. 4th-generation (MBA) synchrotron undulator sources?",
        "opts": [
          "~10⁸ (3rd-gen) vs. ~10¹⁰ (4th-gen)",
          "~10¹² (3rd-gen) vs. ~10¹⁴ (4th-gen)",
          "~10¹⁹–10²⁰ (3rd-gen) vs. ~10²¹–10²² (4th-gen)",
          "~10³³ for both storage rings"
        ],
        "ans": 2,
        "exp": "Third-generation undulator rings achieve ~10¹⁹–10²⁰, while fourth-generation multi-bend achromat (MBA) diffraction-limited rings (e.g., MAX IV, ESRF-EBS, APS-U) reach ~10²¹–10²² photons s⁻¹ mm⁻² mrad⁻² (0.1% BW)⁻¹. Peak brilliance of ~10³²–10³³ belongs to XFELs.",
        "sec": "2.4"
      },
      {
        "q": "77. Which industrial application specifically benefits from synchrotron single-crystal XRD (SCXRD) over laboratory diffractometers?",
        "opts": [
          "Measuring bulk melting points with a capillary thermometer",
          "Structure determination of microcrystalline APIs, operando catalyst/zeolite active sites, and high-throughput fragment screening",
          "Optical color grading of gemstones by eye",
          "Determining solution pH without crystals"
        ],
        "ans": 1,
        "exp": "Industrial sectors (pharmaceuticals, petrochemicals, energy/batteries, semiconductors, and flexible electronics) use synchrotron SCXRD for micron-scale single crystals, operando studies, strain mapping, and automated fragment-based drug discovery.",
        "sec": "2.5"
      },
      {
        "q": "78. What does 'multiplicity' (or redundancy) measure in a diffraction dataset?",
        "opts": [
          "Average number of times each symmetry-equivalent reflection was independently measured",
          "Number of atoms in the crystal",
          "Number of colors in the beam",
          "Unit cell volume"
        ],
        "ans": 0,
        "exp": "Higher redundancy (e.g., 5–10×) improves signal-to-noise, absorption correction, and outlier rejection.",
        "sec": "3.4"
      },
      {
        "q": "79. What does 'R_int' (or R_merge) quantify during data reduction?",
        "opts": [
          "Internal agreement among symmetry-equivalent reflection intensities",
          "Bond length error",
          "Crystal mass",
          "Radiation energy"
        ],
        "ans": 0,
        "exp": "Low R_int (typically < 0.05–0.08 for small molecules) indicates good data quality and correctly chosen Laue symmetry.",
        "sec": "3.4"
      },
      {
        "q": "80. What does a 'unit cell's completeness' of 99.2% signify?",
        "opts": [
          "99.2% of all theoretically observable unique reflections up to the resolution cutoff were measured",
          "99.2% of the crystal melted",
          "99.2% of atoms are carbon",
          "99.2% error"
        ],
        "ans": 0,
        "exp": "IUCr checkCIF expects ≥98–99% completeness up to sinθ/λ ≥ 0.60 Å⁻¹ for small-molecule publications.",
        "sec": "3.4"
      },
      {
        "q": "81. In Bragg's Law, if you measure n = 2 (second-order reflection) off (100) planes spaced by d, it is geometrically identical to n = 1 off which planes?",
        "opts": [
          "(200) spaced by d/2",
          "(110)",
          "(111)",
          "(001)"
        ],
        "ans": 0,
        "exp": "2λ = 2d sinθ is equivalent to 1λ = 2(d/2) sinθ, which is the first-order reflection from (200) planes.",
        "sec": "2.3"
      },
      {
        "q": "82. What happens to the diffraction pattern on a flat detector if you move the detector CLOSER to the crystal?",
        "opts": [
          "Higher 2θ angles fit on the detector (higher resolution), but spots appear closer together",
          "Spots spread infinitely apart",
          "Wavelength changes",
          "Crystal rotates faster"
        ],
        "ans": 0,
        "exp": "Closer crystal-to-detector distance increases the solid angle intercepted, capturing finer d-spacings.",
        "sec": "2.4"
      },
      {
        "q": "83. Why do protein crystallographers with huge unit cells (a > 150 Å) often place the detector farther back?",
        "opts": [
          "To spatially separate densely packed diffraction spots and prevent overlap",
          "To melt the ice ring",
          "To reduce X-ray energy",
          "To shrink the cell"
        ],
        "ans": 0,
        "exp": "Large real-space cells yield tiny reciprocal spacings (a* = 1/a), requiring longer detector distances to resolve adjacent spots.",
        "sec": "3.4"
      },
      {
        "q": "84. What causes unwanted concentric 'ice rings' in cryo-crystallography diffraction images?",
        "opts": [
          "Inadequate cryoprotection causing water to freeze into polycrystalline hexagonal ice",
          "Twinning of the protein",
          "X-ray tube aging",
          "High pressure"
        ],
        "ans": 0,
        "exp": "Ice rings appear at characteristic d-spacings like ~3.90, 3.67, 3.44, and 2.25 Å if water crystallizes during cooling.",
        "sec": "3.4"
      },
      {
        "q": "85. What is 'vitreous' (amorphous) ice in cryo-mounting?",
        "opts": [
          "Glass-like non-crystalline water formed by rapid flash-cooling, giving no sharp ice rings",
          "Diamond",
          "Boiling water",
          "Single-crystal ice"
        ],
        "ans": 0,
        "exp": "Flash-cooling with cryoprotectants traps water in a glass-like state to preserve crystal order without ice rings.",
        "sec": "3.4"
      },
      {
        "q": "86. How many proper (chiral) point groups exist in 3D crystallography (out of 32)?",
        "opts": [
          "11",
          "14",
          "21",
          "32"
        ],
        "ans": 0,
        "exp": "There are 11 pure-rotation (enantiomorphic/chiral) point groups: 1, 2, 222, 4, 422, 3, 32, 6, 622, 23, 432.",
        "sec": "2.1"
      },
      {
        "q": "87. Which point group operation is equivalent to a 4-fold rotoinversion axis 4̄?",
        "opts": [
          "Rotate 90° then invert through the origin",
          "Mirror plane only",
          "Rotate 180°",
          "Translate 1/4"
        ],
        "ans": 0,
        "exp": "4̄ combines a 90° rotation with origin inversion; it is distinct from both 4 and 4/m.",
        "sec": "3.3"
      },
      {
        "q": "88. In Hermann–Mauguin notation, what does '4/m' mean?",
        "opts": [
          "A mirror plane perpendicular to a 4-fold rotation axis",
          "A 4-fold axis inside a mirror plane",
          "A 4₁ screw axis",
          "Four mirrors"
        ],
        "ans": 0,
        "exp": "The slash '/' always denotes a mirror or glide plane perpendicular to the preceding rotation/screw axis.",
        "sec": "3.3"
      },
      {
        "q": "89. Which crystal system requires AT LEAST four 3-fold rotation axes?",
        "opts": [
          "Trigonal",
          "Hexagonal",
          "Cubic",
          "Tetragonal"
        ],
        "ans": 2,
        "exp": "A single 3-fold axis means Trigonal; four 3-fold axes along the cube body diagonals define Cubic.",
        "sec": "1.2"
      },
      {
        "q": "90. Can a crystal belong to the Cubic system if a = b = c and α = β = γ = 90° by sheer accident, without four 3-fold axes?",
        "opts": [
          "No — symmetry defines the crystal system, not accidental unit-cell metrics",
          "Yes, always",
          "Only on Mondays",
          "Only for gases"
        ],
        "ans": 0,
        "exp": "Crystal systems are strictly classified by symmetry (point group), never merely by metric equality.",
        "sec": "2.1"
      },
      {
        "q": "91. What is 'Friedel's Law' mathematically?",
        "opts": [
          "I(h, k, l) = I(−h, −k, −l) in the absence of anomalous scattering",
          "I(h,k,l) = 0",
          "nλ = 2d sinθ",
          "Vₕ = 3Vᵣ"
        ],
        "ans": 0,
        "exp": "When atomic scattering factors are purely real, F(−h) = F*(h), so |F(−h)|² = |F(h)|².",
        "sec": "3.3"
      },
      {
        "q": "92. What are 'Bijvoet pairs' (Friedel mates) used for?",
        "opts": [
          "Determining absolute configuration (chirality / Flack parameter) and SAD/MAD phasing when anomalous scattering is present",
          "Increasing unit cell volume",
          "Measuring pressure",
          "Cooling the detector"
        ],
        "ans": 0,
        "exp": "When X-ray energy is near an absorption edge, f = f₀ + f′ + if″ breaks Friedel's Law so I(h) ≠ I(−h).",
        "sec": "3.3"
      },
      {
        "q": "93. In a hexagonal unit cell, what is the relation between γ and the plane spacing d(100) vs. d(010)?",
        "opts": [
          "d(100) = d(010) = a √3 / 2",
          "d(100) = 2a",
          "d(100) = a/2",
          "They are unequal"
        ],
        "ans": 0,
        "exp": "Because a = b and γ = 120°, sin(120°) = √3/2, giving d(100) = d(010) = a sin(120°) = 0.866a.",
        "sec": "1.3"
      },
      {
        "q": "94. Why is the reciprocal-space lattice of a hexagonal lattice also hexagonal?",
        "opts": [
          "It is rotated by 30° around c* relative to real space, with γ* = 60° (or 120°)",
          "It turns cubic",
          "It becomes 1D",
          "It vanishes"
        ],
        "ans": 0,
        "exp": "a* is perpendicular to b and c, rotating the ab-axes by 30° in reciprocal space.",
        "sec": "3.1"
      },
      {
        "q": "95. What does the 'quadratic form of Bragg's law' for an orthorhombic crystal express?",
        "opts": [
          "sin²θ = (λ²/4)(h²/a² + k²/b² + l²/c²)",
          "sinθ = λ + d",
          "E = mc²",
          "F = ma"
        ],
        "ans": 0,
        "exp": "Squaring sinθ = λ/(2d) and substituting 1/d² = h²/a² + k²/b² + l²/c² yields the linear indexing formula.",
        "sec": "2.3"
      },
      {
        "q": "96. In X-ray generation, what is 'Bremsstrahlung' radiation?",
        "opts": [
          "Continuous white X-ray spectrum produced by rapid deceleration of electrons hitting the target",
          "A single sharp Kα line",
          "Infrared heat",
          "Neutron decay"
        ],
        "ans": 0,
        "exp": "Sharp characteristic lines (Kα, Kβ) sit on top of the continuous Bremsstrahlung background.",
        "sec": "2.6"
      },
      {
        "q": "97. What filter or monochromator removes the unwanted Kβ line in a laboratory X-ray tube?",
        "opts": [
          "A Ni foil for Cu Kα (or graphite/curved multilayer mirror monochromator)",
          "Plain water",
          "Aluminum foil",
          "Cardboard"
        ],
        "ans": 0,
        "exp": "Ni has its K-absorption edge right between Cu Kα and Cu Kβ, selectively absorbing Kβ.",
        "sec": "3.3"
      },
      {
        "q": "98. What is the 'sphere of confusion' of a diffractometer goniometer?",
        "opts": [
          "The tiny mechanical wobble volume traced by the crystal center as all goniometer axes rotate",
          "The Ewald sphere",
          "The limiting sphere",
          "The unit cell"
        ],
        "ans": 0,
        "exp": "Micro-focus synchrotron beamlines require ultra-small spheres of confusion (<1–5 μm) to keep tiny crystals centered in the beam.",
        "sec": "3.1"
      },
      {
        "q": "99. What is a 'crystal system' with a unique 2-fold axis or mirror plane (and no higher axes)?",
        "opts": [
          "Monoclinic",
          "Triclinic",
          "Orthorhombic",
          "Trigonal"
        ],
        "ans": 0,
        "exp": "One 2-fold axis (or m) defines the Monoclinic system (unique axis b by standard convention).",
        "sec": "3.3"
      },
      {
        "q": "100. What is the term for comparing experimental powder XRD peak positions against a database to identify unknown solid phases?",
        "opts": [
          "Phase identification (search–match)",
          "Molecular replacement",
          "Direct methods",
          "Anomalous phasing"
        ],
        "ans": 0,
        "exp": "Search–match compares d-spacings and relative intensities against ICDD PDF-5+, COD, or RRUFF.",
        "sec": "3.3"
      }
    ],
    "advanced": [
      {
        "q": "1. How is the reciprocal lattice vector G(hkl) related to real-space planes (hkl)?",
        "opts": [
          "Parallel to the planes with length d(hkl)",
          "Perpendicular to the (hkl) planes with length 1/d(hkl)",
          "Always along the a-axis",
          "Equal to V × d(hkl)"
        ],
        "ans": 1,
        "exp": "Every reciprocal lattice vector G(hkl) = ha* + kb* + lc* is normal to the (hkl) plane family and has magnitude 1/d(hkl).",
        "sec": "3.1"
      },
      {
        "q": "2. What are the units of a reciprocal lattice vector a*?",
        "opts": [
          "Å",
          "Å²",
          "Å⁻¹ (inverse Angstroms)",
          "Radians"
        ],
        "ans": 2,
        "exp": "Since a* = (b × c) / V, its dimensions are length² / length³ = length⁻¹ (Å⁻¹).",
        "sec": "3.1"
      },
      {
        "q": "3. If a crystal has a VERY large unit cell edge (like a protein with a = 200 Å), how do its diffraction spots appear?",
        "opts": [
          "Very far apart",
          "Very closely spaced in reciprocal space (small a* = 1/200 Å⁻¹)",
          "Only at high angles",
          "As a continuous ring"
        ],
        "ans": 1,
        "exp": "Real and reciprocal spaces are inversely related: large unit cells produce densely packed diffraction spots.",
        "sec": "3.1"
      },
      {
        "q": "4. In the Ewald sphere construction, what is the radius of the sphere?",
        "opts": [
          "λ",
          "2λ",
          "1 / λ",
          "d(hkl)"
        ],
        "ans": 2,
        "exp": "Because elastic scattering preserves |k₀| = |k₁| = 1/λ, the Ewald sphere has radius 1/λ.",
        "sec": "3.1"
      },
      {
        "q": "5. When does a Bragg diffraction beam occur in the Ewald sphere picture?",
        "opts": [
          "When the crystal melts",
          "When a reciprocal lattice point lies right on the surface of the Ewald sphere",
          "When the reciprocal origin moves to infinity",
          "Only when ω = 0°"
        ],
        "ans": 1,
        "exp": "When a node (hkl) intersects the Ewald sphere, k₁ − k₀ = G(hkl) is satisfied and a diffracted beam flashes out.",
        "sec": "3.1"
      },
      {
        "q": "6. Why must a single crystal be rotated during an X-ray diffraction experiment?",
        "opts": [
          "To cool the crystal",
          "To sweep reciprocal lattice points through the surface of the Ewald sphere",
          "To increase X-ray wavelength",
          "To remove air scattering"
        ],
        "ans": 1,
        "exp": "At a single fixed angle, almost no reciprocal lattice points sit exactly on the thin Ewald sphere surface.",
        "sec": "3.1"
      },
      {
        "q": "7. What is the 'Limiting Sphere' in reciprocal space?",
        "opts": [
          "A sphere of radius 2/λ centered at O* containing all reflections observable at wavelength λ",
          "The crystal sample holder",
          "The sphere of radius λ/2 in real space",
          "The beamstop shadow"
        ],
        "ans": 0,
        "exp": "As the crystal rotates in all orientations, the Ewald sphere of radius 1/λ sweeps out a limiting sphere of radius 2/λ.",
        "sec": "3.1"
      },
      {
        "q": "8. What is the physical meaning of the atomic scattering factor f(j)?",
        "opts": [
          "Nuclear mass of atom j",
          "Scattering amplitude of atom j's electron cloud relative to a single free electron",
          "Thermal vibration speed",
          "Bond length"
        ],
        "ans": 1,
        "exp": "f(j) measures how strongly atom j scatters X-rays; at θ = 0, f(j) equals the atomic number Z.",
        "sec": "3.2"
      },
      {
        "q": "9. Why does the atomic scattering factor f(j) decrease as sinθ / λ increases?",
        "opts": [
          "X-rays lose energy",
          "The finite size of the electron cloud causes partial destructive interference at higher angles",
          "Nuclei absorb high-angle beams",
          "Bragg's law fails at high θ"
        ],
        "ans": 1,
        "exp": "Because electrons are spread over ~1 Å rather than a point, waves from different parts of the cloud fall out of phase at high sinθ/λ.",
        "sec": "3.2"
      },
      {
        "q": "10. What does a large Debye–Waller thermal B-factor indicate for an atom?",
        "opts": [
          "High atomic number",
          "Large thermal vibration or static disorder, damping high-resolution reflections",
          "A covalent double bond",
          "Zero occupancy"
        ],
        "ans": 1,
        "exp": "exp(−B(sinθ/λ)²) rapidly attenuates high-angle reflections when atoms vibrate strongly or are disordered.",
        "sec": "3.4"
      },
      {
        "q": "11. Mathematically, how are the structure factors F(hkl) and electron density ρ(x,y,z) related?",
        "opts": [
          "By a simple dot product",
          "They are 3D Fourier transforms of each other",
          "By Snell's Law",
          "By logarithmic differentiation"
        ],
        "ans": 1,
        "exp": "F(hkl) is the forward Fourier transform of ρ(x,y,z), and ρ(x,y,z) is the inverse Fourier transform of F(hkl).",
        "sec": "3.2"
      },
      {
        "q": "12. What is the value of the structure factor F(000)?",
        "opts": [
          "Always zero",
          "The total number of electrons in the unit cell",
          "The unit cell volume",
          "The phase angle"
        ],
        "ans": 1,
        "exp": "At h=k=l=0, exp(2πi·0) = 1, so F(000) = Σ Z_j = total electrons in the unit cell.",
        "sec": "3.2"
      },
      {
        "q": "13. Why can X-ray detectors NOT directly record the phase φ(hkl)?",
        "opts": [
          "Phases travel slower than light",
          "Detectors measure time-averaged intensity I ∝ |F|², destroying wave phase information",
          "X-rays have no phase",
          "Crystals scramble phases randomly"
        ],
        "ans": 1,
        "exp": "At ~10¹⁸ Hz X-ray frequencies, detectors only count photon flux (proportional to |F|²), losing the complex phase angle φ.",
        "sec": "3.3"
      },
      {
        "q": "14. As demonstrated in Lab 3.2A, if you combine uniform amplitudes |F|=1 with TRUE phases φ(hkl), what happens to the electron density map?",
        "opts": [
          "Only noise appears",
          "Atoms still appear near their true positions (phase dominance!)",
          "All peaks shift to x=0",
          "Density becomes negative everywhere"
        ],
        "ans": 1,
        "exp": "Phases encode *where* electron density peaks lie; amplitudes only modulate peak heights.",
        "sec": "3.3"
      },
      {
        "q": "15. What does a Patterson map (Fourier synthesis using |F(hkl)|² and φ = 0) display?",
        "opts": [
          "True atomic positions directly",
          "A map of interatomic vectors (u = r_i − r_j) between pairs of atoms",
          "Only hydrogen atoms",
          "Magnetic spin directions"
        ],
        "ans": 1,
        "exp": "By the convolution theorem, transforming |F|² yields the autocorrelation of ρ, peaking at vectors connecting pairs of atoms.",
        "sec": "3.3"
      },
      {
        "q": "16. What physical assumptions allow 'Direct Methods' to solve small-molecule phases mathematically?",
        "opts": [
          "ρ(x,y,z) ≥ 0 everywhere and electron density is concentrated in discrete atoms",
          "All molecules are planar",
          "All atoms are Carbon",
          "The crystal is amorphous"
        ],
        "ans": 0,
        "exp": "Positivity and atomicity create statistical triplet phase relationships (e.g., Sayre's equation) exploited by Karle & Hauptman.",
        "sec": "3.3"
      },
      {
        "q": "17. What is 'Friedel's Law' in normal non-anomalous X-ray diffraction?",
        "opts": [
          "|F(hkl)| = |F(h̄k̄l̄)| (centrosymmetric diffraction intensities)",
          "nλ = 2d sinθ",
          "R < 0.05",
          "I(hkl) = 0 for odd indices"
        ],
        "ans": 0,
        "exp": "When scattering factors f(j) are real, |F(hkl)| = |F(−h,−k,−l)|; anomalous scattering (SAD/MAD) breaks this to yield phase info.",
        "sec": "3.3"
      },
      {
        "q": "18. Which phasing method is used when a homologous protein structure already exists in the Protein Data Bank (PDB)?",
        "opts": [
          "Direct Methods",
          "Molecular Replacement (MR)",
          "Powder diffraction",
          "Laue back-reflection"
        ],
        "ans": 1,
        "exp": "Molecular Replacement searches for the orientation and position of the known homolog in the new unit cell to borrow initial phases.",
        "sec": "3.3"
      },
      {
        "q": "19. Why is R_free calculated on ~5–10% of reflections excluded from refinement?",
        "opts": [
          "To save computer time",
          "To detect overfitting of the atomic model to noise in the data",
          "Because detectors fail on 5% of spots",
          "To measure crystal color"
        ],
        "ans": 1,
        "exp": "R_work can be artificially lowered by overfitting parameters; R_free acts as an unbiased cross-validation check.",
        "sec": "3.3"
      },
      {
        "q": "20. What unique advantage does an XFEL (X-ray Free-Electron Laser) offer for fragile protein nanocrystals?",
        "opts": [
          "Infinite wavelength",
          "'Diffraction before destruction' using femtosecond pulses that record data before radiation damage occurs",
          "No need for Fourier transforms",
          "Works only with visible light"
        ],
        "ans": 1,
        "exp": "Femtosecond XFEL pulses scatter off the crystal in ~10–50 fs before Coulomb explosion destroys the sample.",
        "sec": "3.4"
      },
      {
        "q": "21. In 3D reciprocal space, what is the volume V* of the reciprocal unit cell in terms of the real-space volume V?",
        "opts": [
          "V* = V",
          "V* = 1 / V",
          "V* = V²",
          "V* = 2π V"
        ],
        "ans": 1,
        "exp": "By definition a* = (b×c)/V etc., so a*·(b*×c*) = 1/V.",
        "sec": "3.1"
      },
      {
        "q": "22. What is the fundamental orthogonality relation between real-space vectors a_i and reciprocal vectors a*_j (crystallographic convention)?",
        "opts": [
          "a_i · a*_j = δ_ij (1 if i=j, 0 if i≠j)",
          "a_i · a*_j = 2π δ_ij",
          "a_i · a*_j = 0 always",
          "a_i · a*_j = V"
        ],
        "ans": 0,
        "exp": "In crystallography (unlike condensed-matter 2π convention), a·a* = b·b* = c·c* = 1, and cross dot products = 0.",
        "sec": "3.1"
      },
      {
        "q": "23. In a triclinic crystal, does a* have to be parallel to the real-space axis a?",
        "opts": [
          "No — a* is perpendicular to the bc plane, not parallel to a",
          "Yes, always parallel",
          "Only when a=10 Å",
          "Only in powder mode"
        ],
        "ans": 0,
        "exp": "Only in orthogonal systems (cubic, tetragonal, orthorhombic) is a* parallel to a.",
        "sec": "3.1"
      },
      {
        "q": "24. In a 'pink beam' Ewald construction with energy bandwidth ΔE/E = 5%, the sharp Ewald sphere becomes:",
        "opts": [
          "A thick bandpass shell bounded by inner radius 1/λ_max (E_min) and outer radius 1/λ_min (E_max)",
          "A single flat line",
          "A single point",
          "Invisible"
        ],
        "ans": 0,
        "exp": "Every reciprocal lattice point falling inside the shell satisfies Bragg's law simultaneously at some energy inside the bandpass.",
        "sec": "3.1"
      },
      {
        "q": "25. If you widen the X-ray bandwidth ΔE/E from 0.1% (monochromatic) to 30% (white/Laue) on a stationary crystal, what happens to the number of active spots?",
        "opts": [
          "It drops to zero",
          "It increases dramatically because the Ewald shell volume grows",
          "It stays constant",
          "The crystal turns cubic"
        ],
        "ans": 1,
        "exp": "A broader energy bandpass sweeps a thicker shell through reciprocal space without rotating the crystal.",
        "sec": "3.1"
      },
      {
        "q": "26. For an NaCl (Fm3̄m, Z=4) crystal, what is the structure factor F(200)?",
        "opts": [
          "0",
          "4(f(Na) + f(Cl)) — strong!",
          "4(f(Na) − f(Cl)) — weak!",
          "f(Na) + f(Cl)"
        ],
        "ans": 1,
        "exp": "For all-even (200), Na⁺ and Cl⁻ scatter completely in phase: F = 4(f(Na) + f(Cl)).",
        "sec": "3.2"
      },
      {
        "q": "27. For an NaCl (Fm3̄m) crystal, what is the structure factor F(111)?",
        "opts": [
          "0",
          "4(f(Na) + f(Cl))",
          "4(f(Na) − f(Cl)) — weak!",
          "8 f(Na)"
        ],
        "ans": 2,
        "exp": "For all-odd (111), Cl⁻ at (1/2,0,0) scatters 180° out of phase with Na⁺, giving 4(f(Na) − f(Cl)).",
        "sec": "3.2"
      },
      {
        "q": "28. For KCl (same Fm3̄m structure as NaCl), why do all-odd reflections like (111) almost COMPLETELY disappear?",
        "opts": [
          "Because K⁺ and Cl⁻ are isoelectronic (both have 18 e⁻), so f(K) ≈ f(Cl) and F(111) ≈ 0!",
          "Because KCl is a gas",
          "Because KCl melts at 100 K",
          "Because Cl absorbs everything"
        ],
        "ans": 0,
        "exp": "Since both K⁺ and Cl⁻ have 18 electrons, KCl mimics a smaller simple cubic lattice of half the edge.",
        "sec": "2.4"
      },
      {
        "q": "29. For Diamond or Silicon (Fd3̄m), why is the (200) reflection systematically absent even though it is allowed by F-centering?",
        "opts": [
          "The extra basis atom at (1/4,1/4,1/4) adds [1 + exp(iπ(h+k+l)/2)], which is 0 when h+k+l = 4n+2",
          "Diamond has no electrons",
          "Only odd reflections exist",
          "It is a powder effect"
        ],
        "ans": 0,
        "exp": "In diamond cubic, (200) has h+k+l = 2 (mod 4), giving exact destructive interference from the tetrahedral motif.",
        "sec": "2.3"
      },
      {
        "q": "30. In a diamond (Fd3̄m) crystal, which of the following reflections IS allowed and strong?",
        "opts": [
          "(100)",
          "(200)",
          "(222)",
          "(220)"
        ],
        "ans": 3,
        "exp": "(220) is all-even with h+k+l = 4 (4n), giving F(220) = 8 f_C.",
        "sec": "2.2"
      },
      {
        "q": "31. What is an 'Argand diagram' used for in crystallography?",
        "opts": [
          "Plotting individual atomic scattering vectors head-to-tail in the complex plane (Re vs. Im) to sum F(hkl)",
          "Measuring crystal hardness",
          "Plotting powder 2θ",
          "Showing thermal vibration"
        ],
        "ans": 0,
        "exp": "The resultant vector from origin to tip has length |F(hkl)| and angle φ(hkl).",
        "sec": "3.2"
      },
      {
        "q": "32. In a CENTROSYMMETRIC crystal (origin placed at the inversion center 1̄), what values can the phase φ(hkl) take?",
        "opts": [
          "Any angle 0–360°",
          "Only 0° or 180° (i.e. +|F| or −|F|, purely real!)",
          "Only 90°",
          "Always 45°"
        ],
        "ans": 1,
        "exp": "Every atom at r has an identical partner at −r, so e^{2πih·r} + e^{-2πih·r} = 2 cos(2πh·r) — zero imaginary part.",
        "sec": "2.1"
      },
      {
        "q": "33. Why is solving the phase problem mathematically harder for non-centrosymmetric crystals than centrosymmetric ones?",
        "opts": [
          "Because phases φ(hkl) can be any continuous angle 0–360°, not just a binary ± sign",
          "They have no unit cell",
          "They have no atoms",
          "Bragg's law fails"
        ],
        "ans": 0,
        "exp": "Non-centrosymmetric crystals require determining continuous phase angles across 0–2π.",
        "sec": "3.3"
      },
      {
        "q": "34. What is a 'quasi-normalized structure factor' E(hkl) used in Direct Methods?",
        "opts": [
          "F(hkl) rescaled to remove angle-dependent falloff of f(θ) and thermal B-factors, mimicking point atoms",
          "Photon energy in keV",
          "Detector noise",
          "Absorption factor"
        ],
        "ans": 0,
        "exp": "E-values represent sharpened point-atom scattering, making probabilistic phase relationships much stronger.",
        "sec": "3.3"
      },
      {
        "q": "35. What does the 'Sayre equation' state in Direct Methods?",
        "opts": [
          "For equal resolved atoms, F(h) is proportional to the convolution Σ_k F(k) F(h − k)",
          "nλ = 2d sinθ",
          "V = abc",
          "R_free < 0.05"
        ],
        "ans": 0,
        "exp": "Squaring a positive atomistic density ρ² ≈ ρ produces the convolution relation underlying triplet invariants.",
        "sec": "3.3"
      },
      {
        "q": "36. In a Patterson map, where does the highest peak ALWAYS appear?",
        "opts": [
          "At the origin (0, 0, 0), with height Σ Z_j²",
          "At (1/2, 1/2, 1/2)",
          "At (1/4, 1/4, 1/4)",
          "Randomly"
        ],
        "ans": 0,
        "exp": "Every atom's self-vector r_j − r_j = 0 piles up at the origin of the Patterson map.",
        "sec": "3.3"
      },
      {
        "q": "37. Why is the Patterson heavy-atom method especially effective when one heavy atom (e.g., Pt, Z=78) sits among light C/O atoms?",
        "opts": [
          "Because Patterson peak heights scale as Z_i × Z_j, making the Pt–Pt vector tower far above C–C peaks",
          "Because C atoms do not scatter",
          "Because Pt absorbs noise",
          "Because Pt has zero phase"
        ],
        "ans": 0,
        "exp": "For Pt–Pt (78² = 6084) vs. C–C (6² = 36), the heavy-atom cross-vector is ~170× stronger.",
        "sec": "3.3"
      },
      {
        "q": "38. What are 'Harker sections' (or lines) in a Patterson map?",
        "opts": [
          "Specific planes/lines containing vectors between symmetry-related copies of the same atom",
          "Detector blind spots",
          "Ice rings",
          "Twin boundaries"
        ],
        "ans": 0,
        "exp": "For example, a 2₁ screw axis along b maps (x,y,z) → (−x, y+1/2, −z), placing self-vectors on the Harker section y = 1/2.",
        "sec": "3.3"
      },
      {
        "q": "39. What is the key difference between SAD and MAD phasing in protein crystallography?",
        "opts": [
          "SAD collects at a single anomalous wavelength; MAD collects at 2–3 wavelengths around an absorption edge (peak, inflection, remote)",
          "SAD uses neutrons",
          "MAD uses visible light",
          "They require no heavy atoms"
        ],
        "ans": 0,
        "exp": "Modern synchrotron brilliance and high redundancy make SAD (e.g., Se-SAD or native S-SAD) widely preferred to reduce radiation damage.",
        "sec": "3.3"
      },
      {
        "q": "40. What is a 'charge-flipping' algorithm (e.g., SUPERFLIP) used for in modern small-molecule phasing?",
        "opts": [
          "An iterative dual-space phasing method that flips negative electron density pixels to positive",
          "Flipping the crystal upside down",
          "Measuring charge of the detector",
          "Computing powder size"
        ],
        "ans": 0,
        "exp": "Charge flipping alternates real-space modification (flipping ρ < δ) and reciprocal-space amplitude replacement (|F_obs|).",
        "sec": "3.3"
      },
      {
        "q": "41. What does a 'shelxl' refinement against F² optimize?",
        "opts": [
          "Minimizes the weighted residual Σ w (F_o² − F_c²)² across all reflections including weak/negative I",
          "Maximizes R₁",
          "Deletes all heavy atoms",
          "Sets all phases to zero"
        ],
        "ans": 0,
        "exp": "Refining against F² avoids biasing or discarding weak reflections where measured I may be slightly negative.",
        "sec": "3.3"
      },
      {
        "q": "42. What is the formula for the conventional residual factor R₁?",
        "opts": [
          "R₁ = Σ ||F_o| − |F_c|| / Σ |F_o|",
          "R₁ = Σ |F_o| / Σ |F_c|",
          "R₁ = F_o² − F_c²",
          "R₁ = 1 − λ"
        ],
        "ans": 0,
        "exp": "R₁ measures the fractional discrepancy between observed and calculated structure-factor amplitudes.",
        "sec": "3.3"
      },
      {
        "q": "43. For a typical well-refined small-molecule crystal structure, what is considered a healthy GooF (S) value?",
        "opts": [
          "~0.01",
          "~1.0",
          "~10.0",
          "~100"
        ],
        "ans": 1,
        "exp": "A Goodness-of-Fit S close to 1.0 indicates the weighting scheme properly reflects experimental variance.",
        "sec": "3.3"
      },
      {
        "q": "44. In macromolecular crystallography, what does a large gap (R_free − R_work > 0.07–0.10) typically warn of?",
        "opts": [
          "Overfitting (too many parameters or incorrect modeling of noise)",
          "Perfect accuracy",
          "Too little water",
          "Too high symmetry"
        ],
        "ans": 0,
        "exp": "A healthy refined protein typically keeps R_free − R_work ≤ 0.04–0.05.",
        "sec": "3.3"
      },
      {
        "q": "45. What does CC₁/₂ measure in modern macromolecular data processing (Karplus & Diederichs)?",
        "opts": [
          "Pearson correlation coefficient between two random half-datasets, defining true signal cutoff",
          "Carbon-carbon bond length",
          "Unit cell volume",
          "Cryo temperature"
        ],
        "ans": 0,
        "exp": "CC₁/₂ replaces legacy I/σ(I) cutoffs to include weak yet informative outer-shell reflections (often CC₁/₂ > 0.3).",
        "sec": "3.4"
      },
      {
        "q": "46. What does a 'Ramachandran plot' validate in protein crystal structures?",
        "opts": [
          "Backbone dihedral angles (φ, ψ) to ensure sterically allowed conformations",
          "Detector noise",
          "X-ray wavelength",
          "Crystal twinning"
        ],
        "ans": 0,
        "exp": "Healthy protein structures typically have >95–98% favored residues and <0.5% Ramachandran outliers.",
        "sec": "3.4"
      },
      {
        "q": "47. What is an 'alert A' in IUCr checkCIF validation?",
        "opts": [
          "A severe data/model problem requiring fixing or strong editorial justification before publication",
          "A congratulatory message",
          "A font warning",
          "An optional color"
        ],
        "ans": 0,
        "exp": "Publications in Acta Cryst. and major chemistry journals expect zero unexplained Level A/B checkCIF alerts.",
        "sec": "3.4"
      },
      {
        "q": "48. In a difference Fourier map (Δρ = F_o − F_c), what does a strong POSITIVE peak (+4 e/Å³) indicate?",
        "opts": [
          "Missing electron density — an unmodeled atom or an atom assigned too light (e.g., C instead of N/O)",
          "An extra atom that shouldn't be there",
          "Perfect refinement",
          "Wrong wavelength"
        ],
        "ans": 0,
        "exp": "Positive peaks = missing electrons; negative holes = too many modeled electrons.",
        "sec": "3.3"
      },
      {
        "q": "49. If a nitrogen atom (N, Z=7) is mistakenly refined as carbon (C, Z=6), how does its thermal parameter U_iso behave?",
        "opts": [
          "U_iso becomes anomalously SMALL (tries to concentrate electrons tightly)",
          "U_iso becomes huge",
          "U_iso becomes negative infinity",
          "No change"
        ],
        "ans": 0,
        "exp": "The refinement shrinks U_iso to artificially boost peak density at the atom center to compensate for too few assigned electrons.",
        "sec": "3.3"
      },
      {
        "q": "50. What is the Flack parameter x expected for a pure enantiomer whose absolute configuration is CORRECTLY modeled?",
        "opts": [
          "x ≈ 0.0 (with small s.u., e.g. ±0.02)",
          "x ≈ 1.0",
          "x ≈ 0.5",
          "x ≈ 10.0"
        ],
        "ans": 0,
        "exp": "x ≈ 0 confirms correct absolute structure; x ≈ 1 means the model should be inverted; x ≈ 0.5 indicates inversion twinning.",
        "sec": "3.3"
      },
      {
        "q": "51. What does a Flack parameter of x ≈ 0.50 in a chiral crystal often indicate?",
        "opts": [
          "A racemic / inversion twin (equal amounts of both hands)",
          "A perfectly pure enantiomer",
          "No atoms present",
          "Cubic symmetry"
        ],
        "ans": 0,
        "exp": "Inversion twinning mixes +r and −r domains in equal 50:50 proportion, averaging Bijvoet differences to zero.",
        "sec": "3.3"
      },
      {
        "q": "52. In 'merohedral twinning', how are the reciprocal lattices of the two twin domains arranged?",
        "opts": [
          "They overlap exactly on top of one another (identical spot positions)",
          "They are separated by 45°",
          "They form continuous rings",
          "One is completely invisible"
        ],
        "ans": 0,
        "exp": "Merohedral twinning mixes intensities I_obs = (1−α)I₁ + αI₂ while spots look single.",
        "sec": "3.5"
      },
      {
        "q": "53. What SHELXL refinement format is used for non-merohedral twinning where domains only partially overlap?",
        "opts": [
          "HKLF 5",
          "PDB only",
          "JPG",
          "TXT"
        ],
        "ans": 0,
        "exp": "HKLF 5 tags each reflection with the domain ID(s) contributing to its intensity.",
        "sec": "3.5"
      },
      {
        "q": "54. What does the twin fraction parameter 'BASF' (α) range between for a two-domain twin?",
        "opts": [
          "0 ≤ α ≤ 0.5",
          "0 ≤ α ≤ 10",
          "−1 ≤ α ≤ 1",
          "1 ≤ α ≤ 2"
        ],
        "ans": 0,
        "exp": "By convention the minor domain fraction is α ≤ 0.5 (α = 0.5 is a perfect 50:50 twin).",
        "sec": "3.5"
      },
      {
        "q": "55. What does an intensity statistics ratio ⟨|E² − 1|⟩ ≈ 0.968 indicate vs. ≈ 0.736?",
        "opts": [
          "0.968 = centrosymmetric; 0.736 = non-centrosymmetric (lower values suggest twinning!)",
          "0.968 = gas; 0.736 = liquid",
          "They measure wavelength",
          "They measure temperature"
        ],
        "ans": 0,
        "exp": "Unrecognized twinning drives ⟨|E²−1|⟩ BELOW 0.736 (hypercentric is above 1).",
        "sec": "3.5"
      },
      {
        "q": "56. In a modulated crystal, the reflection vector is written G = ha* + kb* + lc* + mq. What are reflections with m ≠ 0 called?",
        "opts": [
          "Satellite reflections",
          "Ice rings",
          "Beamstop shadows",
          "Powder lines"
        ],
        "ans": 0,
        "exp": "Displacive or occupational modulation waves produce weaker satellite peaks flanking each main Bragg spot (m=0).",
        "sec": "3.4"
      },
      {
        "q": "57. What distinguishes a 'commensurate' modulation from an 'incommensurate' modulation?",
        "opts": [
          "Commensurate q is a rational fraction (forming a finite supercell); incommensurate q is irrational (aperiodic in 3D, requiring (3+1)D superspace)",
          "Commensurate has no atoms",
          "Incommensurate is always liquid",
          "They are identical"
        ],
        "ans": 0,
        "exp": "Rational q = p/r locks with the host lattice every r cells; irrational q (like 1/φ) never repeats in 3D.",
        "sec": "3.5"
      },
      {
        "q": "58. How many dimensions are needed to restore full periodicity to a 1D-modulated incommensurate crystal?",
        "opts": [
          "(3+1)D superspace",
          "2D flat plane",
          "1D line",
          "10D"
        ],
        "ans": 0,
        "exp": "Adding one internal phase coordinate x₄ turns the aperiodic 3D crystal into a periodic (3+1)D structure.",
        "sec": "3.5"
      },
      {
        "q": "59. In a Diamond Anvil Cell (DAC) high-pressure experiment, what fills the gasket hole around the crystal to maintain hydrostatic pressure?",
        "opts": [
          "A pressure-transmitting medium (e.g., Ne, He, or 4:1 methanol–ethanol)",
          "Dry sand",
          "Lead shot",
          "Air only"
        ],
        "ans": 0,
        "exp": "Hydrostatic fluids prevent uniaxial shear stresses that would crack the single crystal.",
        "sec": "2.5"
      },
      {
        "q": "60. How is pressure P (in GPa) commonly measured in situ inside a Diamond Anvil Cell?",
        "opts": [
          "By measuring the redshift of the ruby R₁ fluorescence line (Mao 1986 formula)",
          "With a glass thermometer",
          "By listening to the gasket",
          "By weighing the cell"
        ],
        "ans": 0,
        "exp": "Mao et al. (1986): P(GPa) = (1904/7.665)[(λ/694.25)^7.665 − 1].",
        "sec": "3.3"
      },
      {
        "q": "61. At ambient pressure (0 GPa, room temp), what is the reference wavelength λ₀ of the ruby R₁ fluorescence line?",
        "opts": [
          "400.0 nm",
          "532.0 nm",
          "694.25 nm",
          "1064 nm"
        ],
        "ans": 2,
        "exp": "Ruby R₁ sits at ~694.25 nm at ambient pressure and shifts upward (~0.365 nm/GPa initially) under compression.",
        "sec": "3.3"
      },
      {
        "q": "62. Why are high-energy X-rays (≥20–40 keV) strongly preferred for high-pressure DAC crystallography?",
        "opts": [
          "Shorter λ compresses the diffraction cone through the narrow steel DAC opening, dramatically increasing completeness",
          "They warm up the ruby",
          "They dissolve the diamond",
          "They eliminate all Bragg peaks"
        ],
        "ans": 0,
        "exp": "DAC steel bodies restrict 2θ access; high-energy short-λ X-rays pack more reciprocal space inside the fixed aperture.",
        "sec": "3.4"
      },
      {
        "q": "63. What is a 'photodifference map' in photocrystallography?",
        "opts": [
          "Δρ = F_light − F_dark Fourier map revealing the light-induced excited/metastable state geometry",
          "A photograph of the lab",
          "A map of dark current",
          "A glass spectrum"
        ],
        "ans": 0,
        "exp": "Subtracting dark from illuminated data cancels the unchanged matrix and isolates moved atoms.",
        "sec": "3.2"
      },
      {
        "q": "64. In time-resolved Pump–Probe crystallography, what physical quantity does the 'Pump–Probe Time Delay Δt' represent?",
        "opts": [
          "The total sample exposure time in hours",
          "The elapsed interval between the reaction-initiating optical pump pulse (t = 0) and the diffracting X-ray probe pulse",
          "The time required to cool the crystal from 300 K to 100 K",
          "The detector readout dead-time between scans"
        ],
        "ans": 1,
        "exp": "Sampling successive Pump–Probe Time Delays Δt (from femtoseconds at XFELs to milliseconds at synchrotrons) captures transient intermediates sequentially across a chemical reaction.",
        "sec": "2.5"
      },
      {
        "q": "65. What does SFX stand for in XFEL crystallography?",
        "opts": [
          "Serial Femtosecond Crystallography",
          "Single Frequency X-ray",
          "Static Fast X-ray",
          "Standard Fourier Extension"
        ],
        "ans": 0,
        "exp": "SFX uses femtosecond XFEL pulses on streams of thousands of tiny crystals to capture damage-free room-temp structures.",
        "sec": "3.2"
      },
      {
        "q": "66. Why must serial crystallography (SFX / SSX) index and merge thousands of separate still diffraction images?",
        "opts": [
          "Because each random-orientation microcrystal only records a single thin slice of partial reflections before leaving or being destroyed",
          "To waste hard disk space",
          "To change the wavelength",
          "Because one frame has no spots"
        ],
        "ans": 0,
        "exp": "Merging partial intensities from thousands of random crystal orientations builds a complete, high-redundancy 3D dataset.",
        "sec": "3.4"
      },
      {
        "q": "67. What is 'MicroED' (Microcrystal Electron Diffraction)?",
        "opts": [
          "Using a cryo-TEM electron beam to collect 3D single-crystal diffraction from sub-micron nanocrystals",
          "Optical microscopy",
          "Powder Raman",
          "Infrared heating"
        ],
        "ans": 0,
        "exp": "Electrons interact ~10⁴× more strongly with matter than X-rays, enabling atomic structures from crystals too small even for synchrotrons.",
        "sec": "3.3"
      },
      {
        "q": "68. How does single-particle 'Cryo-EM' differ fundamentally from X-ray crystallography?",
        "opts": [
          "Cryo-EM directly images individual molecules without requiring crystals and preserves phase information in the images",
          "Cryo-EM uses visible light",
          "Cryo-EM only works on salt",
          "Cryo-EM requires giant crystals"
        ],
        "ans": 0,
        "exp": "Because Cryo-EM forms real-space images with electron lenses, there is no phase problem—though very small molecules (<50 kDa) remain challenging.",
        "sec": "3.3"
      },
      {
        "q": "69. When a micro-focused X-ray beam scans continuously across a curved flexible crystal (outer convex face → neutral axis → inner concave face), how does the unit cell deform due to bending and the Poisson effect?",
        "opts": [
          "The unit cell stays strictly rigid and unchanged across the entire width",
          "Outer convex face elongates along the bent axis and contracts laterally; inner concave face compresses along the bent axis and expands laterally",
          "Both faces elongate identically along all three axes",
          "The crystal converts instantaneously into an amorphous glass"
        ],
        "ans": 1,
        "exp": "Elastic bending induces a continuous strain gradient from tension on the outer convex side (+Δb, lateral Poisson contraction −Δa) through zero strain at the neutral axis to compression on the inner concave side (−Δb, lateral Poisson expansion +Δa).",
        "sec": "2.5"
      },
      {
        "q": "70. What is 'radiation damage' in macromolecular X-ray crystallography?",
        "opts": [
          "Photoelectrons generate free radicals that break disulfide bonds, decarboxylate Glu/Asp, and degrade high-resolution spots",
          "Heating the detector",
          "Turning protein into diamond",
          "Changing wavelength"
        ],
        "ans": 0,
        "exp": "Cryo-cooling (100 K) slows radical diffusion, while SFX outruns radiation damage entirely with femtosecond pulses.",
        "sec": "3.4"
      },
      {
        "q": "71. What does the 'Debye–Waller factor' exp(−B(sinθ/λ)²) become in terms of isotropic mean-square displacement ⟨u²⟩?",
        "opts": [
          "B = 8π² ⟨u²⟩",
          "B = ⟨u²⟩",
          "B = 2π ⟨u²⟩",
          "B = 1 / ⟨u²⟩"
        ],
        "ans": 0,
        "exp": "For an atom with U_iso = 0.025 Å², B = 8π²(0.025) ≈ 1.97 Å².",
        "sec": "1.1"
      },
      {
        "q": "72. Which correction factor accounts for 'anomalous dispersion' in the atomic scattering factor?",
        "opts": [
          "f(θ, λ) = f₀(θ) + f′(λ) + i f″(λ)",
          "f = Z + 1",
          "f = B × λ",
          "f = sinθ"
        ],
        "ans": 0,
        "exp": "f′ and f″ become significant near an atom's X-ray absorption edge; the imaginary term i f″ breaks Friedel's Law.",
        "sec": "3.3"
      },
      {
        "q": "73. What is the 'Fourier truncation ripple' (series termination error) seen in electron density maps?",
        "opts": [
          "Oscillating ripples around heavy atoms caused by cutting off the Fourier sum at a finite resolution h_max",
          "Twinning",
          "Absorption",
          "A faulty laser"
        ],
        "ans": 0,
        "exp": "Higher resolution (larger h_max) suppresses truncation ripples and sharpens atomic peaks (try h_max in Lab 3.2A.).",
        "sec": "3.5"
      },
      {
        "q": "74. What is 'density modification' (e.g., solvent flattening) in protein phasing?",
        "opts": [
          "Iteratively setting the disordered solvent region to a flat constant density to improve noisy initial phases",
          "Deleting the protein",
          "Cooling the crystal",
          "Changing space group"
        ],
        "ans": 0,
        "exp": "Flattening solvent noise and averaging non-crystallographic symmetry (NCS) dramatically sharpens electron density maps.",
        "sec": "3.3"
      },
      {
        "q": "75. What is the 'non-crystallographic symmetry (NCS)' in a protein unit cell?",
        "opts": [
          "Local symmetry (e.g., a homodimer's 2-fold) relating identical subunits inside the asymmetric unit",
          "A 5-fold lattice",
          "A twin law",
          "An ice ring"
        ],
        "ans": 0,
        "exp": "Unlike space-group symmetry, NCS does not apply to the entire infinite crystal lattice—yet helps average maps.",
        "sec": "3.4"
      },
      {
        "q": "76. Why do crystallographers check 'PLATON / ADDSYM' before submitting a structure to CCDC?",
        "opts": [
          "To detect any missed higher symmetry or overlooked inversion center (wrong space group)",
          "To measure melting point",
          "To grow bigger crystals",
          "To generate Raman spectra"
        ],
        "ans": 0,
        "exp": "ADDSYM catches common subgroup mistakes like refining C2/c data in Cc or P2₁/c in P2₁.",
        "sec": "3.4"
      },
      {
        "q": "77. What does 'PLATON / SQUEEZE' (or Olex2 solvent mask) handle?",
        "opts": [
          "Heavily disordered solvent molecules in large voids that cannot be modeled as discrete atoms",
          "Hard diamond crystals",
          "Space group determination",
          "Absolute configuration"
        ],
        "ans": 0,
        "exp": "SQUEEZE integrates diffuse void electron density into F_c using Babinet's principle, clearly documented in the CIF.",
        "sec": "3.4"
      },
      {
        "q": "78. What is 'riding model' refinement for hydrogen atoms in small-molecule crystallography?",
        "opts": [
          "H atoms are placed in idealized calculated geometries and constrained to move with their parent atom",
          "H atoms are removed completely",
          "H atoms float freely in space",
          "H atoms are replaced by Fe"
        ],
        "ans": 0,
        "exp": "Because H has only 1 electron, free refinement is unstable in XRD; riding models preserve realistic bond lengths unless high-res neutron/XRD data allow free refinement.",
        "sec": "3.3"
      },
      {
        "q": "79. Which structural feature is measured by a 'bond valence sum (BVS)' calculation in inorganic crystals?",
        "opts": [
          "Checks oxidation states of cations/anions from observed bond lengths",
          "Measures unit cell volume",
          "Computes R_free",
          "Counts twin domains"
        ],
        "ans": 0,
        "exp": "BVS helps confirm e.g. Fe²⁺ vs. Fe³⁺ or locate missing protons (OH⁻ vs. O²⁻) in oxides and minerals.",
        "sec": "3.3"
      },
      {
        "q": "80. What is the 'PDF' (Pair Distribution Function, G(r)) technique in total scattering?",
        "opts": [
          "Fourier transform of both Bragg and diffuse scattering yielding a histogram of real-space interatomic distances even for nanomaterials/glasses",
          "A portable document format",
          "A powder density filter",
          "A space-group table"
        ],
        "ans": 0,
        "exp": "Total scattering PDF bridges crystalline and amorphous science, revealing local atomic structure.",
        "sec": "3.2"
      },
      {
        "q": "81. How does 'Structure Expansion' recover phases for an unknown macromolecular or small-molecule crystal?",
        "opts": [
          "By setting all structure factor amplitudes to zero",
          "By iteratively adding newly revealed electron-density peaks and applying density modification starting from a small partial fragment",
          "By heating the crystal above its melting point",
          "By discarding all high-resolution reflections"
        ],
        "ans": 1,
        "exp": "Structure expansion grows an initial partial model (e.g., heavy atoms or a short fragment) iteratively via 2Fo − Fc / Δρ maps and density modification until the complete structure is resolved.",
        "sec": "3.3"
      },
      {
        "q": "82. What breakthrough does the deep-learning method PhAI (Larsen, Rekis & Madsen, Science 2024) introduce to crystallography?",
        "opts": [
          "It eliminates the need for X-ray diffraction entirely",
          "It predicts crystallographic phases φ(hkl) directly from measured diffraction amplitudes |F(hkl)| using neural networks trained on millions of structures",
          "It replaces all goniometers with magnets",
          "It converts powders automatically into large single crystals"
        ],
        "ans": 1,
        "exp": "PhAI demonstrates that deep neural networks trained on extensive crystal structure databases can infer phases directly from diffraction amplitudes, solving structures even from sparse or challenging datasets.",
        "sec": "3.3"
      },
      {
        "q": "83. In protein crystallography, what is a 'PDB ID' (e.g., 1CRN, 4HHB)?",
        "opts": [
          "A unique 4-character identifier in the wwPDB archive for a deposited macromolecular structure",
          "A detector serial number",
          "A space group",
          "An energy value"
        ],
        "ans": 0,
        "exp": "Every deposited protein or nucleic acid structure receives a unique PDB ID (transitioning to extended 8-character codes as the archive grows).",
        "sec": "2.7"
      },
      {
        "q": "84. What happens to the Ewald sphere radius if you jump from Cu Kα (8.04 keV) to a high-energy synchrotron (40 keV)?",
        "opts": [
          "It expands by ~5× (from 0.65 Å⁻¹ to 3.23 Å⁻¹), making the sphere surface much flatter and opening vast reciprocal space",
          "It shrinks to zero",
          "It stays identical",
          "It turns negative"
        ],
        "ans": 0,
        "exp": "Because R = 1/λ ∝ E, a 5× higher energy creates a 5× larger Ewald sphere and 5× smaller d_min.",
        "sec": "3.1"
      },
      {
        "q": "85. What is the resolution limit d_min for 50 keV high-energy synchrotron X-rays (sinθ ≤ 1)?",
        "opts": [
          "~0.124 Å",
          "~0.77 Å",
          "~1.54 Å",
          "~5.0 Å"
        ],
        "ans": 0,
        "exp": "λ = 12.3984 / 50 = 0.2480 Å ⇒ d_min = λ/2 ≈ 0.124 Å.",
        "sec": "2.5"
      },
      {
        "q": "86. What is the 'diffraction limit' of a 5 keV soft X-ray beam (λ ≈ 2.48 Å)?",
        "opts": [
          "d_min ≈ 1.24 Å",
          "d_min ≈ 0.12 Å",
          "d_min ≈ 0.50 Å",
          "d_min ≈ 5.0 Å"
        ],
        "ans": 0,
        "exp": "λ = 12.3984 / 5 = 2.480 Å ⇒ d_min = λ/2 ≈ 1.24 Å.",
        "sec": "2.3"
      },
      {
        "q": "87. In a hexagonal ruby (α-Al₂O₃, R3̄c) crystal, why is (003) systematically absent while (006) is strong?",
        "opts": [
          "Obverse R-centering allows both (l=3n), but the c-glide plane requires (h0l): l = 2n — eliminating (003)!",
          "Ruby has no aluminum",
          "Only odd l exist",
          "Ruby is amorphous"
        ],
        "ans": 0,
        "exp": "Combining −h+k+l = 3n (R-centering) and l = 2n (c-glide) gives l = 6n along (00l).",
        "sec": "2.2"
      },
      {
        "q": "88. In a crystal with space group P2₁2₁2₁, which axial reflections are systematically absent?",
        "opts": [
          "h00 (h odd), 0k0 (k odd), and 00l (l odd)",
          "All hkl with h+k+l odd",
          "None",
          "Only (111)"
        ],
        "ans": 0,
        "exp": "Three orthogonal 2₁ screw axes extinguish odd indices along all three reciprocal axes.",
        "sec": "2.2"
      },
      {
        "q": "89. For a primitive body-centered cubic (bcc) lattice of identical atoms (e.g., α-Fe), what is the value of F(111)?",
        "opts": [
          "0 (systematically absent)",
          "2 f_Fe",
          "4 f_Fe",
          "f_Fe"
        ],
        "ans": 0,
        "exp": "For (111), h + k + l = 3 (odd), so 1 + exp(3πi) = 1 − 1 = 0.",
        "sec": "1.2"
      },
      {
        "q": "90. For a primitive face-centered cubic (fcc) metal (e.g., Cu), which is the LOWEST-angle allowed reflection?",
        "opts": [
          "(100)",
          "(110)",
          "(111)",
          "(200)"
        ],
        "ans": 2,
        "exp": "Mixed parity (100) and (110) are absent; (111) is all-odd and has the largest d-spacing (smallest 2θ).",
        "sec": "2.3"
      },
      {
        "q": "91. What is the mathematical relationship between electron density ρ(x,y,z) and the Patterson function P(u,v,w)?",
        "opts": [
          "P(u,v,w) is the autocorrelation (self-convolution) of ρ(x,y,z)",
          "P = 1/ρ",
          "P = dρ/dx",
          "P = ρ²"
        ],
        "ans": 0,
        "exp": "By the Convolution Theorem, FT⁻¹[|F|²] = FT⁻¹[F · F*] = ρ(r) ∗ ρ(−r).",
        "sec": "3.3"
      },
      {
        "q": "92. What physical law gives the X-ray scattering amplitude of a SINGLE free electron?",
        "opts": [
          "Thomson scattering formula",
          "Snell's law",
          "Ohm's law",
          "Ideal gas law"
        ],
        "ans": 0,
        "exp": "Atomic scattering factors f(j) are normalized relative to the Thomson scattering of one free electron.",
        "sec": "3.2"
      },
      {
        "q": "93. What is 'Compton scattering' in an X-ray diffraction experiment?",
        "opts": [
          "Inelastic incoherent scattering that loses energy and adds only a broad background",
          "Sharp constructive Bragg peaks",
          "Resonant magnetic scattering",
          "Zero-angle transmission"
        ],
        "ans": 0,
        "exp": "Compton-scattered photons shift slightly longer in wavelength and do not contribute to Bragg peaks.",
        "sec": "2.6"
      },
      {
        "q": "94. Why is 'anomalous scattering' (SAD/MAD) possible only at synchrotrons for arbitrary elements?",
        "opts": [
          "Because synchrotrons provide continuously tunable X-ray energies that match any element's absorption edge",
          "Because labs have no electricity",
          "Because Cu Kα matches every edge",
          "Because synchrotrons emit neutrons"
        ],
        "ans": 0,
        "exp": "Lab tubes have fixed energies (Cu, Mo, Ag), while synchrotrons tune smoothly across 5–50+ keV.",
        "sec": "3.3"
      },
      {
        "q": "95. In structure factor computation, what does F(000) equal for a unit cell of 4 NaCl formula units (Na⁺:10 e⁻, Cl⁻:18 e⁻)?",
        "opts": [
          "28",
          "56",
          "112",
          "0"
        ],
        "ans": 2,
        "exp": "F(000) = Z × (Z_Na + Z_Cl) = 4 × (11 + 17) = 112 electrons.",
        "sec": "3.2"
      },
      {
        "q": "96. In X-ray crystallography, what causes the 'phase problem' experimentally?",
        "opts": [
          "X-ray wave oscillation (~10¹⁸ Hz) is far too fast for electronic detectors, which only integrate intensity I ∝ |F|²",
          "X-rays have no wavelength",
          "Crystals absorb phases",
          "Gravity bends phases"
        ],
        "ans": 0,
        "exp": "Squaring the complex wave |F e^{iφ}|² = |F|² completely erases the phase angle φ.",
        "sec": "3.3"
      },
      {
        "q": "97. If a Fourier electron density map is computed with 100% TRUE phases φ(hkl) and ALL amplitudes set to 1, what happens?",
        "opts": [
          "Atomic peaks still appear accurately at their true positions (phase dominance!)",
          "Pure random noise",
          "All atoms vanish",
          "One peak appears at x=0"
        ],
        "ans": 0,
        "exp": "Lab 3.2A vividly demonstrates that phases encode peak locations while amplitudes mostly adjust peak heights.",
        "sec": "3.3"
      },
      {
        "q": "98. What is 'direct-space phasing' (e.g., simulated annealing) often used for in powder XRD?",
        "opts": [
          "Moving a known molecular fragment inside the unit cell to match observed powder peak intensities when peaks overlap",
          "Replacing detectors",
          "Cooling the sample",
          "Calculating Bragg's law"
        ],
        "ans": 0,
        "exp": "Simulated annealing / parallel tempering avoids extracting overlapping intensities separately in PXRD.",
        "sec": "2.4"
      },
      {
        "q": "99. What is 'serial synchrotron crystallography (SSX)' vs. 'SFX'?",
        "opts": [
          "SSX runs at a synchrotron using millisecond/microsecond pulses or pink beam; SFX runs at an XFEL using femtosecond pulses",
          "SSX uses sound",
          "SFX uses optical light",
          "They are unrelated"
        ],
        "ans": 0,
        "exp": "SSX brings room-temperature low-dose serial crystallography to accessible synchrotron beamlines.",
        "sec": "2.5"
      },
      {
        "q": "100. In '2Fo − Fc' electron density maps used during protein model building, why is 2Fo − Fc preferred over plain Fo?",
        "opts": [
          "It reduces model bias from Fc while maintaining positive density at both correctly modeled and missing atoms",
          "It doubles the resolution",
          "It removes all proteins",
          "It sets phases to zero"
        ],
        "ans": 0,
        "exp": "2Fo − Fc = Fo + (Fo − Fc), simultaneously emphasizing true features and showing unmodeled density.",
        "sec": "3.3"
      }
    ]
  },
  "zh-Hant": {
    "beginner": [
      {
        "q": "1. 與玻璃相比，晶體在微觀尺度上最核心的定義特徵為何？",
        "opts": [
          "僅有平坦閃亮的外觀",
          "三維空間中的長程週期性原子有序排列",
          "必定具備高熔點",
          "必定能導電"
        ],
        "ans": 1,
        "exp": "晶體具有長程三維週期性有序排列；玻璃則為非晶體（非晶質），僅有短程有序。",
        "sec": "1.1"
      },
      {
        "q": "2. 在晶體學中，「晶體結構 (Crystal Structure)」等於：",
        "opts": [
          "晶胞 − 對稱性",
          "布拉菲晶格 + 基元 (Motif / Basis)",
          "米勒指數 × 波長",
          "空間群 + 密度"
        ],
        "ans": 1,
        "exp": "將相同的原子或分子基元放置在每一個週期性的布拉菲晶格點上，即構成完整晶體結構。",
        "sec": "1.3"
      },
      {
        "q": "3. 描述一個最一般（無對稱限制）的三維晶胞，需要幾個獨立晶格參數？",
        "opts": [
          "3 個 (a, b, c)",
          "4 個 (a, b, c, α)",
          "6 個 (a, b, c, α, β, γ)",
          "9 個"
        ],
        "ans": 2,
        "exp": "一般三斜晶胞需要三個邊長 (a, b, c) 與三個晶軸夾角 (α, β, γ) 共 6 個參數。",
        "sec": "1.2"
      },
      {
        "q": "4. 依國際慣例，晶胞夾角 α 位於哪兩條晶軸之間？",
        "opts": [
          "a 與 b 之間",
          "a 與 c 之間",
          "b 與 c 之間",
          "a 與體對角線之間"
        ],
        "ans": 2,
        "exp": "慣例上 α 為 b 與 c 之夾角，β 為 a 與 c 之夾角，γ 為 a 與 b 之夾角。",
        "sec": "1.2"
      },
      {
        "q": "5. 三維晶體學中共有幾大「晶系 (Crystal Systems)」？",
        "opts": [
          "5",
          "7",
          "14",
          "32"
        ],
        "ans": 1,
        "exp": "共有七大晶系：立方、四方、正交（斜方）、六方、三方、單斜與三斜晶系。",
        "sec": "2.1"
      },
      {
        "q": "6. 三維空間中總共存在幾種不同的「布拉菲晶格 (Bravais Lattices)」？",
        "opts": [
          "7",
          "12",
          "14",
          "230"
        ],
        "ans": 2,
        "exp": "布拉菲於 1848 年證明三維空間中不多不少正好有 14 種布拉菲晶格。",
        "sec": "2.2"
      },
      {
        "q": "7. 哪一種晶系的晶胞滿足 a = b = c 且 α = β = γ = 90°？",
        "opts": [
          "四方晶系",
          "正交晶系",
          "立方晶系",
          "菱方晶系"
        ],
        "ans": 2,
        "exp": "三邊相等且三夾角皆為 90° 即為立方晶系（Cubic）。",
        "sec": "1.2"
      },
      {
        "q": "8. 哪一種帶心型式在 8 個頂點之外，還在晶胞正中央有一個格點？",
        "opts": [
          "P (簡單晶格)",
          "I (體心晶格)",
          "F (面心晶格)",
          "C (底心晶格)"
        ],
        "ans": 1,
        "exp": "I 代表體心（Innenzentriert），每個晶胞含 8×(1/8) + 1 = 2 個格點。",
        "sec": "1.2"
      },
      {
        "q": "9. 一個面心晶格（F）晶胞總共擁有幾個有效格點？",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 3,
        "exp": "8 個頂點各占 1/8（共 1 個），加上 6 個面心各占 1/2（共 3 個），總計 4 個格點。",
        "sec": "1.2"
      },
      {
        "q": "10. 六方晶系（Hexagonal）標準晶胞的三個夾角為何？",
        "opts": [
          "α = β = γ = 90°",
          "α = β = 90°, γ = 120°",
          "α = β = γ = 60°",
          "α = γ = 90°, β ≠ 90°"
        ],
        "ans": 1,
        "exp": "六方晶胞滿足 a = b ≠ c，且 α = β = 90°、γ = 120°。",
        "sec": "1.2"
      },
      {
        "q": "11. 哪一個晶系對邊長 (a, b, c) 與夾角 (α, β, γ) 沒有任何對稱性限制？",
        "opts": [
          "單斜晶系",
          "正交晶系",
          "三斜晶系",
          "三方晶系"
        ],
        "ans": 2,
        "exp": "三斜晶系僅有 1 或 1̄ 對稱，因此不強制任何邊長相等或夾角為 90°。",
        "sec": "1.2"
      },
      {
        "q": "12. 在單斜晶系（標準 b 軸唯一設定）中，哪一個夾角通常不等於 90°？",
        "opts": [
          "α",
          "β",
          "γ",
          "三者皆為 120°"
        ],
        "ans": 1,
        "exp": "標準單斜晶系設定為 α = γ = 90°，而 β ≠ 90°。",
        "sec": "1.2"
      },
      {
        "q": "13. 若某晶面與三軸的截距為 (1, ∞, 1)，其密勒指數 (hkl) 為何？",
        "opts": [
          "(111)",
          "(101)",
          "(010)",
          "(201)"
        ],
        "ans": 1,
        "exp": "將 (1, ∞, 1) 取倒數即得 (1/1, 1/∞, 1/1) = (101)。",
        "sec": "1.3"
      },
      {
        "q": "14. 若某晶面在 a 軸截距為 1/2、平行 b 軸、在 c 軸截距為 1，其密勒指數為何？",
        "opts": [
          "(102)",
          "(201)",
          "(121)",
          "(211)"
        ],
        "ans": 1,
        "exp": "將截距 (1/2, ∞, 1) 取倒數即得 (2, 0, 1)。",
        "sec": "1.3"
      },
      {
        "q": "15. 在密勒指數 (110) 中，最後一位數字 0 代表該晶面與 c 軸的關係為何？",
        "opts": [
          "晶面僅通過 c=0",
          "晶面與 c 軸平行（截距無窮大）",
          "c 軸長度為零",
          "晶面垂直於 c 軸"
        ],
        "ans": 1,
        "exp": "平行某晶軸意味著截距為 ∞，取倒數 1/∞ = 0。",
        "sec": "1.3"
      },
      {
        "q": "16. 在密勒指數記號中，若某晶面在 b 軸截距為 −1，應如何書寫？",
        "opts": [
          "(1-11)",
          "(1, -1, 1)",
          "(11̄1)（於數字上方加一橫線）",
          "(1*11)"
        ],
        "ans": 2,
        "exp": "晶體學慣例在負指數上方加上橫線（overbar），記為 (11̄1)。",
        "sec": "1.3"
      },
      {
        "q": "17. 對於 a = 4.0 Å 的立方晶體，(200) 晶面間距 d(200) 與 d(100) 相比為何？",
        "opts": [
          "兩倍大 (8.0 Å)",
          "相等 (4.0 Å)",
          "一半大 (2.0 Å)",
          "四分之一 (1.0 Å)"
        ],
        "ans": 2,
        "exp": "d(hkl) = a / √(h²+k²+l²)，故 d(200) = 4.0 / 2 = 2.0 Å。密勒指數越大，晶面間距越小。",
        "sec": "1.3"
      },
      {
        "q": "18. 記號 [110]（方括號）與 (110)（圓括號）在晶體學中有何差別？",
        "opts": [
          "[110] 是晶面，(110) 是方向",
          "[110] 代表晶格方向向量，(110) 代表晶面",
          "兩者完全相同",
          "[110] 是空間群"
        ],
        "ans": 1,
        "exp": "圓括號 (hkl) 表示晶面族；方括號 [uvw] 表示實空間中的晶向向量。",
        "sec": "2.2"
      },
      {
        "q": "19. 初級/簡單晶胞 (P) 與慣用帶心晶胞 (I, F, C) 的核心差異為何？",
        "opts": [
          "簡單晶胞含 1 個格點；帶心晶胞含 2 或 4 個格點",
          "帶心晶胞不含原子",
          "簡單晶胞必為立方體",
          "帶心晶胞無法密鋪空間"
        ],
        "ans": 0,
        "exp": "簡單晶胞體積最小且僅含 1 個格點；慣用帶心晶胞含 2 或 4 個格點，以完整展現晶系對稱性。",
        "sec": "1.2"
      },
      {
        "q": "20. 為何國際晶體學聯合會（IUCr）於 1992 年拓寬了「晶體」的定義？",
        "opts": [
          "為了排除蛋白質",
          "為了納入無平移週期性卻能產生離散繞射圖譜的「準晶體（準晶）」",
          "為了把液體算作晶體",
          "為了合併立方與四方晶系"
        ],
        "ans": 1,
        "exp": "準晶體雖不具三維平移週期性，卻具有長程有序並能產生銳利的離散繞射斑點（甚至包含五重或十重對稱）。",
        "sec": "2.3"
      },
      {
        "q": "21. 依國際慣例，夾角 β 位於哪兩條晶軸之間？答案中的對應關係何者正確？",
        "opts": [
          "a 與 b 之間",
          "a 與 c 之間",
          "b 與 c 之間",
          "a 與體對角線之間"
        ],
        "ans": 1,
        "exp": "慣例上 α 為 b–c 夾角，β 為 a–c 夾角，γ 為 a–b 夾角。",
        "sec": "1.2"
      },
      {
        "q": "22. 依國際慣例，晶胞夾角 γ 位於哪兩條晶軸之間？",
        "opts": [
          "b 與 c 之間",
          "a 與 c 之間",
          "a 與 b 之間",
          "平行於 c 軸"
        ],
        "ans": 2,
        "exp": "慣例上夾角 γ 位於晶軸 a 與 b 之間。",
        "sec": "1.2"
      },
      {
        "q": "23. 右手晶體坐標系的基向量 a, b, c 必須滿足哪一項條件？",
        "opts": [
          "a × b · c < 0",
          "a × b · c > 0",
          "a · b 恆等於 0",
          "a = b = c"
        ],
        "ans": 1,
        "exp": "右手定則要求三重積 (a × b · c) 大於 0，以確保晶胞體積為正。",
        "sec": "1.1"
      },
      {
        "q": "24. 一個簡單（初級）晶胞 (P) 總共擁有幾個有效格點？",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 0,
        "exp": "8 個頂點各占 1/8，合計 8 × (1/8) = 1 個格點。",
        "sec": "1.2"
      },
      {
        "q": "25. 一個底心晶胞 (C) 總共擁有幾個有效格點？",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 1,
        "exp": "8 個頂點各占 1/8（共 1 個）加上上下兩面心各占 1/2（共 1 個），總計 2 個格點。",
        "sec": "1.2"
      },
      {
        "q": "26. 在 C 帶心（底心）晶胞中，額外的格點位於哪一對面上？",
        "opts": [
          "bc 面",
          "ac 面",
          "ab 面",
          "晶胞體中心"
        ],
        "ans": 2,
        "exp": "A、B、C 帶心分別對應 bc 面、ac 面與 ab 面的面心。",
        "sec": "1.2"
      },
      {
        "q": "27. 當 α = β = γ = 90°（立方/四方/正交晶系）時，晶胞體積 V 為何？",
        "opts": [
          "a + b + c",
          "a × b × c",
          "a² + b² + c²",
          "(abc)/2"
        ],
        "ans": 1,
        "exp": "三軸兩兩正交時，晶胞為長方體，體積即為 V = abc。",
        "sec": "1.2"
      },
      {
        "q": "28. 哪一個晶系滿足 a = b ≠ c 且 α = β = γ = 90°？",
        "opts": [
          "立方晶系",
          "四方晶系",
          "正交晶系",
          "六方晶系"
        ],
        "ans": 1,
        "exp": "底面為正方形、三夾角皆 90° 且高度不同者為四方晶系（Tetragonal）。",
        "sec": "1.2"
      },
      {
        "q": "29. 哪一個晶系滿足 a ≠ b ≠ c 且 α = β = γ = 90°？",
        "opts": [
          "正交晶系",
          "四方晶系",
          "單斜晶系",
          "三斜晶系"
        ],
        "ans": 0,
        "exp": "三邊不等長但三夾角皆為 90° 為正交晶系（斜方晶系）。",
        "sec": "1.2"
      },
      {
        "q": "30. 正交晶系總共包含幾種布拉菲晶格？",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 3,
        "exp": "正交晶系擁有 P、C（或 A/B）、I、F 全部四種帶心型式。",
        "sec": "1.2"
      },
      {
        "q": "31. 立方晶系包含幾種布拉菲晶格？",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 2,
        "exp": "立方晶系包含簡單立方 (P)、體心立方 (I) 與面心立方 (F) 共 3 種。",
        "sec": "1.2"
      },
      {
        "q": "32. 四方晶系包含幾種布拉菲晶格？",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 1,
        "exp": "四方晶系僅有 P 與 I 兩種；面心四方在數學上可約化為更小的體心四方 (I)。",
        "sec": "2.1"
      },
      {
        "q": "33. 為何 14 種布拉菲晶格中沒有「面心四方 (F)」晶格？",
        "opts": [
          "違反布拉格定律",
          "旋轉 45° 後可重新定義為體積減半的體心四方 (I) 晶胞",
          "原子彼此排斥",
          "具有五重對稱"
        ],
        "ans": 1,
        "exp": "將底面 a, b 軸旋轉 45° 即得到體積更小的體心四方 (I) 晶胞，兩者點陣完全相同。",
        "sec": "2.3"
      },
      {
        "q": "34. 哪一個晶系的初級晶胞滿足 a = b = c 且 α = β = γ ≠ 90°？",
        "opts": [
          "立方晶系",
          "六方晶系",
          "三方（菱方）晶系",
          "單斜晶系"
        ],
        "ans": 2,
        "exp": "菱方初級晶胞 (R) 具有三邊相等且三夾角相等但非 90° 的幾何特徵。",
        "sec": "1.2"
      },
      {
        "q": "35. 將菱方初級晶胞 (R) 換算為六方三倍晶胞 (H, obverse) 時，體積比 Vₕ / Vᵣ 為何？",
        "opts": [
          "1",
          "2",
          "3",
          "4"
        ],
        "ans": 2,
        "exp": "六方三倍晶胞 (H) 含有 3 個格點 (Z = 3)，因此體積恆為菱方初級晶胞的 3 倍 (Vₕ = 3 Vᵣ)。",
        "sec": "1.2"
      },
      {
        "q": "36. 在標準 obverse 設定的六方三倍晶胞 (H) 中，兩個內部格點的分數坐標為何？",
        "opts": [
          "(1/2, 1/2, 0) 與 (0, 1/2, 1/2)",
          "(2/3, 1/3, 1/3) 與 (1/3, 2/3, 2/3)",
          "(1/4, 1/4, 1/4) 與 (3/4, 3/4, 3/4)",
          "僅有 (1/2, 1/2, 1/2)"
        ],
        "ans": 1,
        "exp": "標準 obverse 設定的三個格點為 (0,0,0)、(2/3,1/3,1/3) 與 (1/3,2/3,2/3)。",
        "sec": "1.2"
      },
      {
        "q": "37. 已知菱方晶胞參數 aᵣ 與 αᵣ，六方晶胞邊長 aₕ 的換算公式為何？",
        "opts": [
          "aₕ = 2 aᵣ sin(αᵣ / 2)",
          "aₕ = aᵣ cos(αᵣ)",
          "aₕ = 3 aᵣ",
          "aₕ = aᵣ / 2"
        ],
        "ans": 0,
        "exp": "由向量差 aₕ = aᵣ − bᵣ 可得 |aₕ| = 2 aᵣ sin(αᵣ / 2)。",
        "sec": "1.2"
      },
      {
        "q": "38. 在三斜晶系的 Niggli 約化晶胞慣例中，三個邊長通常如何排序？",
        "opts": [
          "c ≤ b ≤ a",
          "a ≤ b ≤ c",
          "b ≤ a ≤ c",
          "完全無排序慣例"
        ],
        "ans": 1,
        "exp": "標準三斜約化晶胞依 a ≤ b ≤ c 排序，並使 α, β, γ 同為銳角或同為鈍角。",
        "sec": "1.2"
      },
      {
        "q": "39. 在四方與六方晶系中，唯一的 4 重或 6 重旋轉軸依慣例固定設為哪一條軸？",
        "opts": [
          "a 軸",
          "b 軸",
          "c 軸",
          "任一對角線"
        ],
        "ans": 2,
        "exp": "國際慣例將四方、六方與三方晶系的唯一主對稱軸固定設為 c 軸。",
        "sec": "1.2"
      },
      {
        "q": "40. 在標準單斜晶系（b 軸唯一設定）中，非直角的 β 角依慣例選取範圍為何？",
        "opts": [
          "≤ 90°",
          "≥ 90°",
          "恰好 60°",
          "恰好 120°"
        ],
        "ans": 1,
        "exp": "標準單斜晶系慣例選擇鈍角 β ≥ 90°（且 α = γ = 90°）。",
        "sec": "1.2"
      },
      {
        "q": "41. 食鹽（NaCl，岩鹽結構）屬於哪一種布拉菲晶格帶心型式？",
        "opts": [
          "P（簡單）",
          "I（體心）",
          "F（面心）",
          "C（底心）"
        ],
        "ans": 2,
        "exp": "NaCl 屬面心立方晶格 (F)，空間群為 Fm3̄m。",
        "sec": "2.2"
      },
      {
        "q": "42. 一個慣用立方 NaCl 晶胞中包含幾個 NaCl 化學式單位 (Z)？",
        "opts": [
          "1",
          "2",
          "4",
          "8"
        ],
        "ans": 2,
        "exp": "每個 NaCl 慣用晶胞含 4 個 Na⁺ 與 4 個 Cl⁻，故 Z = 4。",
        "sec": "1.2"
      },
      {
        "q": "43. Cs⁺ 位於 (0,0,0)、Cl⁻ 位於 (1/2,1/2,1/2) 的晶體屬於哪一種布拉菲晶格？",
        "opts": [
          "鑽石結構",
          "CsCl（簡單立方 P）",
          "面心立方銅",
          "六方冰"
        ],
        "ans": 1,
        "exp": "因為中心與頂點的離子種類不同，環境不等價，故 CsCl 為簡單立方 (P)，不是體心 (I)。",
        "sec": "1.2"
      },
      {
        "q": "44. 為何 CsCl 被分類為簡單立方 (P) 而非體心立方 (I)？",
        "opts": [
          "沒有頂點",
          "(1/2,1/2,1/2) 為 Cl⁻，與頂點 Cs⁺ 化學環境不同",
          "夾角為 120°",
          "屬於非晶質"
        ],
        "ans": 1,
        "exp": "布拉菲晶格要求所有格點的周圍原子環境完全相同，CsCl 頂點與中心離子不同，故非 I 晶格。",
        "sec": "1.2"
      },
      {
        "q": "45. 平行於 b 與 c 軸且在 a 軸截距為 1 的晶面，其密勒指數為何？",
        "opts": [
          "(001)",
          "(010)",
          "(100)",
          "(111)"
        ],
        "ans": 2,
        "exp": "截距 (1, ∞, ∞) 取倒數得 (1, 0, 0)。",
        "sec": "1.3"
      },
      {
        "q": "46. 平行於 a 與 b 軸且在 c 軸截距為 1 的晶面，其密勒指數為何？",
        "opts": [
          "(100)",
          "(010)",
          "(001)",
          "(110)"
        ],
        "ans": 2,
        "exp": "截距 (∞, ∞, 1) 取倒數即為 (001)。",
        "sec": "1.3"
      },
      {
        "q": "47. 某晶面在三軸截距為 (1/3, 1/2, ∞)，其密勒指數 (hkl) 為何？",
        "opts": [
          "(320)",
          "(230)",
          "(123)",
          "(302)"
        ],
        "ans": 0,
        "exp": "截距取倒數得 (1/(1/3), 1/(1/2), 1/∞) = (320)。",
        "sec": "2.2"
      },
      {
        "q": "48. 某晶面截距為 (2, 2, 1)，取倒數並化為最小整數後的密勒指數為何？",
        "opts": [
          "(221)",
          "(112)",
          "(122)",
          "(211)"
        ],
        "ans": 1,
        "exp": "倒數為 (1/2, 1/2, 1)，同乘 2 化簡為最小整數 (112)。",
        "sec": "1.3"
      },
      {
        "q": "49. 某晶面截距為 (2, 3, ∞)，其密勒指數為何？",
        "opts": [
          "(230)",
          "(320)",
          "(630)",
          "(110)"
        ],
        "ans": 1,
        "exp": "倒數 (1/2, 1/3, 0) 同乘 6 得 (320)。",
        "sec": "2.2"
      },
      {
        "q": "50. 在立方晶系中，大括號記號 {100} 代表什麼意義？",
        "opts": [
          "單一晶面",
          "由對稱性產生的所有等價晶面族（如 (100), (010), (001) 等）",
          "晶格方向向量",
          "晶胞體積"
        ],
        "ans": 1,
        "exp": "大括號 {hkl} 代表對稱等價的一整組晶面族。",
        "sec": "1.3"
      },
      {
        "q": "51. 晶體學中尖括號記號 ⟨111⟩ 代表什麼？",
        "opts": [
          "對稱等價的一組晶向族",
          "單一晶面",
          "布拉格角",
          "空間群"
        ],
        "ans": 0,
        "exp": "尖括號 ⟨uvw⟩ 表示對稱等價的晶向族，方括號 [uvw] 則指單一特定方向。",
        "sec": "2.3"
      },
      {
        "q": "52. 對於邊長 a = 3.0 Å 的立方晶體，晶面間距 d(111) 為何？",
        "opts": [
          "3.0 Å",
          "√3 ≈ 1.732 Å",
          "1.0 Å",
          "3√3 Å"
        ],
        "ans": 1,
        "exp": "由 d = a / √(h²+k²+l²) 可得 d(111) = 3.0 / √3 ≈ 1.732 Å。",
        "sec": "2.1"
      },
      {
        "q": "53. 在 a = 5.0 Å 的立方晶體中，哪一組晶面的晶面間距 d 最大？",
        "opts": [
          "(100)",
          "(110)",
          "(111)",
          "(222)"
        ],
        "ans": 0,
        "exp": "h²+k²+l² 越小則間距 d 越大，(100) 的平方和為 1 為最小，故間距最大。",
        "sec": "1.3"
      },
      {
        "q": "54. 立方晶體 a = 4.0 Å 時，d(220) 的數值約為多少？",
        "opts": [
          "2.83 Å",
          "2.00 Å",
          "1.41 Å",
          "1.00 Å"
        ],
        "ans": 2,
        "exp": "d(220) = 4.0 / √(4+4+0) = 4.0 / √8 ≈ 1.414 Å。",
        "sec": "1.2"
      },
      {
        "q": "55. 六方晶系常用的布拉菲-密勒四指數記號 (hkil) 中，第三位 i 滿足何種關係？",
        "opts": [
          "共 2 位",
          "共 3 位",
          "共 4 位，且 i = −(h + k)",
          "共 6 位"
        ],
        "ans": 2,
        "exp": "六方四指數法滿足 h + k + i = 0，使對稱等價晶面一目了然。",
        "sec": "1.3"
      },
      {
        "q": "56. 在六方布拉菲-密勒指數 (10i0) 中，i 的數值為何？",
        "opts": [
          "0",
          "1",
          "−1 (1̄)",
          "2"
        ],
        "ans": 2,
        "exp": "依規則 h + k + i = 0，故 i = −(1+0) = −1，記為 (101̄0)。",
        "sec": "1.3"
      },
      {
        "q": "57. 晶體學描述原子鍵長與晶胞邊長最常用的長度單位為何？",
        "opts": [
          "公尺 (m)",
          "毫米 (mm)",
          "埃 (Å = 10⁻¹⁰ m)",
          "微米 (μm)"
        ],
        "ans": 2,
        "exp": "1 Å = 0.1 nm，恰與典型化學鍵長 (~1.2–1.6 Å) 尺度相符。",
        "sec": "1.2"
      },
      {
        "q": "58. 1 埃 (1 Å) 等於多少奈米 (nm)？",
        "opts": [
          "0.01 nm",
          "0.1 nm",
          "1 nm",
          "10 nm"
        ],
        "ans": 1,
        "exp": "1 Å = 10⁻¹⁰ 公尺 = 0.1 nm = 100 pm。",
        "sec": "1.2"
      },
      {
        "q": "59. 有機晶體中典型的碳–碳單鍵 (C–C) 鍵長約為多少？",
        "opts": [
          "0.15 Å",
          "1.54 Å",
          "15.4 Å",
          "154 Å"
        ],
        "ans": 1,
        "exp": "典型 sp³ C–C 單鍵鍵長約為 1.54 Å（芳香環 C–C 約 1.39 Å）。",
        "sec": "1.2"
      },
      {
        "q": "60. 適合一般實驗室單晶 X 射線繞射儀 (SCXRD) 測量的單晶尺寸範圍為何？",
        "opts": [
          "1–5 nm",
          "0.05–0.3 mm (50–300 μm)",
          "5–10 cm",
          "1 m"
        ],
        "ans": 1,
        "exp": "一般實驗室儀器最適合數十至數百微米（約 0.05–0.3 mm）的單晶樣品。",
        "sec": "2.3"
      },
      {
        "q": "61. 固態化學與製藥學中的「多晶型 (Polymorphism)」是指什麼現象？",
        "opts": [
          "兩種不同元素混合",
          "同一種化學物質以兩種以上不同的晶體堆積結構結晶",
          "液體變為氣體",
          "晶面消失"
        ],
        "ans": 1,
        "exp": "多晶型具相同化學式但晶體排列不同，會顯著影響藥物溶解度與穩定性（如鑽石與石墨）。",
        "sec": "2.5"
      },
      {
        "q": "62. 「單晶」與「多晶粉末」在微觀結構上的主要差異為何？",
        "opts": [
          "單晶具單一連續晶格取向；粉末由無數隨機取向的微小晶粒組成",
          "粉末必定是非晶質",
          "單晶不含原子",
          "粉末無法產生 X 射線繞射"
        ],
        "ans": 0,
        "exp": "粉末樣品因包含隨機取向的微晶，其繞射圖譜呈現同心圓環而非分立斑點。",
        "sec": "2.3"
      },
      {
        "q": "63. 普通窗戶玻璃在原子排列上屬於哪一種固體？",
        "opts": [
          "立方單晶",
          "非晶質固體（僅短程有序）",
          "準晶體",
          "六方粉末"
        ],
        "ans": 1,
        "exp": "玻璃缺乏長程週期性，繞射圖僅呈現寬緩漫散包而非銳利布拉格峰。",
        "sec": "2.3"
      },
      {
        "q": "64. 迄今為止，與晶體學直接相關或仰賴晶體學重大突破的諾貝爾獎大約超過幾座？",
        "opts": [
          "2 座",
          "5 座",
          "超過 25 座",
          "0 座"
        ],
        "ans": 2,
        "exp": "晶體學催生超過 25 座諾貝爾獎，涵蓋布拉格父子、DNA 雙螺旋、維生素 B12 與核糖體等里程碑。",
        "sec": "1.1b"
      },
      {
        "q": "65. 1912 年是哪位科學家（與團隊）首度發現晶體能對 X 射線產生繞射？",
        "opts": [
          "牛頓",
          "勞厄 (Max von Laue，與 Friedrich、Knipping)",
          "愛因斯坦",
          "門得列夫"
        ],
        "ans": 1,
        "exp": "勞厄於 1912 年證實晶體可視為三維繞射光柵，並於 1914 年獲諾貝爾物理獎。",
        "sec": "1.1b"
      },
      {
        "q": "66. 1913 年提出簡潔公式 nλ = 2d sinθ 的是哪兩位科學家？",
        "opts": [
          "布拉格父子 (W. H. & W. L. Bragg)",
          "居里夫人",
          "波耳",
          "薛丁格"
        ],
        "ans": 0,
        "exp": "布拉格父子因 X 射線繞射分析晶體結構獲頒 1915 年諾貝爾物理獎。",
        "sec": "1.1b"
      },
      {
        "q": "67. 桃樂絲·霍奇金 (Dorothy Hodgkin) 因利用 X 射線晶體學解析盤尼西林與維生素 B12 結構於哪一年獲得諾貝爾獎？",
        "opts": [
          "1915",
          "1964",
          "1992",
          "2020"
        ],
        "ans": 1,
        "exp": "霍奇金於 1964 年獨得諾貝爾化學獎，是結構生物學的先驅。",
        "sec": "1.1b"
      },
      {
        "q": "68. 哪一張著名的 X 射線繞射照片協助揭示了 DNA 雙螺旋結構？",
        "opts": [
          "羅莎琳·富蘭克林與葛斯林拍攝的「51 號照片」",
          "天文望遠鏡照片",
          "中子影像",
          "玻璃漫散圖"
        ],
        "ans": 0,
        "exp": "51 號照片典型的「X 形」交叉條紋直接揭示了 DNA 的螺旋結構。",
        "sec": "2.6"
      },
      {
        "q": "69. 氣體、液體、非晶態固體與晶體固體在原子排列上有何差異？",
        "opts": [
          "四者皆具有長程週期性排列",
          "氣體與液體無固定位置（液體僅有短程有序），非晶態固體具剛性但無長程週期性，晶體則同時具剛性與三維長程週期性",
          "唯有液體具有固定原子位置",
          "非晶態固體會產生銳利離散之布拉格繞射峰"
        ],
        "ans": 1,
        "exp": "晶體固體之核心微觀特徵在於同時具備剛性結構與三維長程平移週期性。",
        "sec": "1.1"
      },
      {
        "q": "70. 選取標準晶胞（conventional unit cell）時應遵循哪兩項基本原則？",
        "opts": [
          "最大體積與最低對稱性",
          "在符合晶格最高對稱性的前提下，選取體積最小之晶胞",
          "任意邊長且所有夾角均為 120°",
          "不論帶心類型皆須只含一顆原子"
        ],
        "ans": 1,
        "exp": "依據國際晶體學慣例，標準晶胞應展現晶格所容許之最高對稱性，並於該對稱條件下選取最小體積。",
        "sec": "1.2"
      },
      {
        "q": "71. 晶體學標準檔案副檔名「.cif」代表什麼？",
        "opts": [
          "晶體影像檔",
          "晶體學資訊檔 (Crystallographic Information File)",
          "碳指數格式",
          "電荷積分因子"
        ],
        "ans": 1,
        "exp": "CIF 是 IUCr 制定的國際通用文字格式，用來保存晶胞、原子坐標與實驗資訊。",
        "sec": "2.7"
      },
      {
        "q": "72. 在裝載單晶進行 X 射線繞射前，為何常用「偏光顯微鏡」檢查晶體？",
        "opts": [
          "直接量測電子密度",
          "檢驗單晶性（均勻消光）並排除裂痕與孿晶",
          "冷凍晶體",
          "溶解樣品"
        ],
        "ans": 1,
        "exp": "正交偏光下，優良的非等向性單晶每旋轉 90° 會整體均勻消光。",
        "sec": "3.5"
      },
      {
        "q": "73. 現代單晶繞射實驗為何常將晶體冷卻至約 100 K？",
        "opts": [
          "為了熔化溶劑",
          "為了降低原子熱振動並減緩輻射損傷",
          "為了增加 X 射線波長",
          "為了變成非晶體"
        ],
        "ans": 1,
        "exp": "100 K 低溫氮氣流可大幅減少熱運動模糊並延長晶體抗輻射壽命。",
        "sec": "3.4"
      },
      {
        "q": "74. 現代低溫單晶架設最常使用的微細樣品環稱為何？",
        "opts": [
          "玻璃稜鏡",
          "尼龍或聚合物低溫環（如 MiTeGen）",
          "鋼製螺栓",
          "銅線圈"
        ],
        "ans": 1,
        "exp": "低背景尼龍環與微影聚合物環可大幅減少環本身造成的背景散射。",
        "sec": "2.4"
      },
      {
        "q": "75. 哪一個資料庫是完全開放免費獲取小分子與礦物 CIF 結構檔的國際庫？",
        "opts": [
          "COD（開放晶體學資料庫）",
          "Netflix",
          "僅 PubMed",
          "維基百科"
        ],
        "ans": 0,
        "exp": "COD (Crystallography Open Database) 免費開放下載數十萬筆有機、無機與礦物 CIF。",
        "sec": "2.7"
      },
      {
        "q": "76. 哪一個全球開放資料庫專門儲存蛋白質、DNA 與 RNA 的三維結構？",
        "opts": [
          "CSD",
          "wwPDB（RCSB PDB / PDBe / PDBj）",
          "ICDD PDF-5+",
          "RRUFF"
        ],
        "ans": 1,
        "exp": "wwPDB 是全球生物大分子（蛋白質、核酸）三維結構的統一開放資料庫。",
        "sec": "2.7"
      },
      {
        "q": "77. 哪一個免費礦物資料庫同時整合了經認證的 XRD 圖譜、拉曼與紅外光譜？",
        "opts": [
          "RRUFF",
          "wwPDB",
          "BMRB",
          "EMDB"
        ],
        "ans": 0,
        "exp": "RRUFF 資料庫同時收錄礦物化學成分、XRD 結構與拉曼/紅外光譜指紋。",
        "sec": "2.7"
      },
      {
        "q": "78. 什麼是晶體中的「不對稱單位 (Asymmetric Unit)」？",
        "opts": [
          "整顆宏觀晶體",
          "晶胞中獨立無重複的最小部分，套用空間群對稱操作後可填滿整個晶胞",
          "真空角落",
          "偵測器像素"
        ],
        "ans": 1,
        "exp": "將不對稱單位經由空間群對稱操作複製後，即可生成完整的晶胞內容。",
        "sec": "2.4"
      },
      {
        "q": "79. 在晶體學參數表中「Z = 4」通常代表什麼意義？",
        "opts": [
          "鋅的原子序",
          "每個晶胞內所含的化學式單位數",
          "偵測器數量",
          "布拉格繞射階數"
        ],
        "ans": 1,
        "exp": "Z 代表單一晶胞內包含的化學式單位（或分子）數量。",
        "sec": "2.4"
      },
      {
        "q": "80. 若某立方晶體的晶胞邊長 a = 10 Å，其晶胞體積 V 為何？",
        "opts": [
          "30 Å³",
          "100 Å³",
          "1000 Å³",
          "10000 Å³"
        ],
        "ans": 2,
        "exp": "立方體積 V = a³ = 10³ = 1000 Å³。",
        "sec": "1.2"
      },
      {
        "q": "81. 晶體的「非等向性 (Anisotropic)」與「等向性 (Isotropic)」有何差異？",
        "opts": [
          "非等向性性質隨晶軸方向而異；等向性在所有方向完全相同",
          "兩者意義完全相同",
          "只有液體具非等向性",
          "等向性晶體不含原子"
        ],
        "ans": 0,
        "exp": "由於不同晶向原子排列密度不同，折射率、導熱性與硬度常具方向依賴性（非等向性）。",
        "sec": "1.1"
      },
      {
        "q": "82. 日常生活中常見的普通冰（Ice Ih）與雪花的六角星形，反映哪一個晶系的對稱性？",
        "opts": [
          "立方晶系",
          "六方晶系（6 重對稱）",
          "三斜晶系",
          "單斜晶系"
        ],
        "ans": 1,
        "exp": "水分子氫鍵形成的六元環堆疊使雪花展現經典六方對稱。",
        "sec": "1.2"
      },
      {
        "q": "83. 依據國際晶體學聯合會（IUCr）辭典，六方晶系四指數晶面與晶向之標準名稱為何？",
        "opts": [
          "布拉菲-密勒記號（Bravais-Miller notation）：晶面 (hkil) 與晶向 [uvtw]",
          "僅使用笛卡兒坐標 (x, y, z)",
          "球面極坐標 (r, θ, φ)",
          "塞茨記號 {R|t}"
        ],
        "ans": 0,
        "exp": "IUCr 辭典將含有冗餘軸指數 i = −(h+k) 或 t = −(u+v) 之六方四指數系統正式定名為布拉菲-密勒（Bravais-Miller）記號。",
        "sec": "1.3"
      },
      {
        "q": "84. 哪一種三方/菱方晶系礦物以強烈的雙折射（複折射）光學現象聞名？",
        "opts": [
          "方解石 (CaCO₃)",
          "鑽石",
          "食鹽",
          "玻璃"
        ],
        "ans": 0,
        "exp": "方解石屬三方晶系 (R3̄c)，會將一束光分裂為兩束折射光。",
        "sec": "2.2"
      },
      {
        "q": "85. 相同硬球構成的簡單立方 (P) 晶體，其空間堆積效率（填充率）約為多少？",
        "opts": [
          "約 52.4%",
          "約 68.0%",
          "約 74.0%",
          "100%"
        ],
        "ans": 0,
        "exp": "簡單立方 (P) 為 π/6 ≈ 52.4%；體心 (I) 為 68.0%；面心 (F) 則達最高 74.0%。",
        "sec": "1.2"
      },
      {
        "q": "86. 相同硬球構成的面心立方 (FCC) 晶體，其最密堆積效率約為多少？",
        "opts": [
          "52.4%",
          "68.0%",
          "74.0%",
          "90.0%"
        ],
        "ans": 2,
        "exp": "面心立方 (FCC) 與六方最密堆積 (HCP) 達三維等球最密堆積上限約 74.05%。",
        "sec": "1.2"
      },
      {
        "q": "87. 體心立方 (BCC) 金屬（如室溫 α-鐵）中每個原子的最近鄰配位數為何？",
        "opts": [
          "4",
          "6",
          "8",
          "12"
        ],
        "ans": 2,
        "exp": "體心位置的原子等距接觸周圍 8 個頂點原子，配位數為 8。",
        "sec": "1.2"
      },
      {
        "q": "88. 面心立方 (FCC) 金屬（如銅、金）中每個原子的最近鄰配位數為何？",
        "opts": [
          "4",
          "6",
          "8",
          "12"
        ],
        "ans": 3,
        "exp": "最密堆積 FCC 與 HCP 晶體中每個原子各有 12 個最近鄰原子。",
        "sec": "1.2"
      },
      {
        "q": "89. 晶體視覺化中，「球棍模型」與「空間填充模型」各強調什麼？",
        "opts": [
          "球棍模型突顯化學鍵與幾何角；空間填充模型反映凡得瓦/離子半徑大小",
          "兩者完全相同",
          "空間填充隱藏原子",
          "球棍模型隱藏化學鍵"
        ],
        "ans": 0,
        "exp": "球棍模型便於判讀鍵角與連接，空間填充模型則能呈現分子立體阻礙與堆積。",
        "sec": "1.2"
      },
      {
        "q": "90. ORTEP 晶體結構圖中的「熱橢球（位移橢球）」代表什麼物理意義？",
        "opts": [
          "隨機裝飾顏色",
          "原子繞平均位置做熱振動的方向與幅度（常繪為 50% 機率輪廓）",
          "X 光束寬度",
          "密勒晶面"
        ],
        "ans": 1,
        "exp": "非等向性位移橢球視覺化原子在三維各方向的熱振動與可能的無序跡象。",
        "sec": "1.3"
      },
      {
        "q": "91. 哪一類固體能產生銳利離散的繞射斑點，甚至展現五重或十重旋轉對稱？",
        "opts": [
          "玻璃",
          "液體",
          "準晶體（準晶）",
          "簡單立方金屬"
        ],
        "ans": 2,
        "exp": "謝赫特曼因發現具五重對稱的準晶體獲頒 2011 年諾貝爾化學獎。",
        "sec": "1.1b"
      },
      {
        "q": "92. 為何許多晶體（如雲母、方解石）會沿著特定平坦方向整齊劈裂（解理）？",
        "opts": [
          "因重力拉扯",
          "因特定 (hkl) 晶面之間的鍵結最弱、表面能最低",
          "因 X 光切割",
          "因內部中空"
        ],
        "ans": 1,
        "exp": "雲母 (001) 等解理面正是層間作用力最弱的晶面族。",
        "sec": "2.3"
      },
      {
        "q": "93. 每一道 X 射線繞射波同時攜帶哪兩項決定晶體結構的核心資訊？",
        "opts": [
          "顏色與質量",
          "振幅 |F| 與相位角 φ",
          "溫度與體積",
          "自旋與電荷"
        ],
        "ans": 1,
        "exp": "重建三維電子密度必須同時具備繞射振幅 |F| 與相位角 φ。",
        "sec": "3.3"
      },
      {
        "q": "94. 波長 λ = 1.000 Å 的 X 射線大約對應多少光子能量？",
        "opts": [
          "1.24 keV",
          "12.40 keV",
          "124.0 keV",
          "0.124 keV"
        ],
        "ans": 1,
        "exp": "依公式 E(keV) ≈ 12.3984 / λ(Å)，λ = 1.000 Å 約為 12.40 keV。",
        "sec": "2.3"
      },
      {
        "q": "95. 若將 X 射線光子能量從 10 keV 提高至 20 keV，其波長 λ 會如何變化？",
        "opts": [
          "變為兩倍",
          "減半",
          "維持不變",
          "歸零"
        ],
        "ans": 1,
        "exp": "由 E = hc/λ 可知能量與波長成反比，能量加倍則波長減半。",
        "sec": "2.3"
      },
      {
        "q": "96. 繞射實驗中，偵測器所量測之「直射光束」與「繞射光束」之間的夾角稱為什麼？",
        "opts": [
          "θ",
          "2θ",
          "ω",
          "φ"
        ],
        "ans": 1,
        "exp": "晶面與入射光夾角為 θ，故繞射光相對於直射光偏折 2θ。",
        "sec": "2.4"
      },
      {
        "q": "97. 單晶繞射儀中負責精準旋轉與定位晶體取向的機械裝置稱為何？",
        "opts": [
          "測角儀 (Goniometer)",
          "溫度計",
          "氣壓計",
          "磁力計"
        ],
        "ans": 0,
        "exp": "測角儀（如歐拉環、Kappa 或單軸主軸）精確控制晶體在三維空間的角度。",
        "sec": "2.4"
      },
      {
        "q": "98. 在繞射實驗中，用來擋住強烈直射 X 射線以避免損壞偵測器的小金屬檔板稱為何？",
        "opts": [
          "光束擋塊 (Beamstop)",
          "玻璃透鏡",
          "濾紙",
          "磁鐵"
        ],
        "ans": 0,
        "exp": "鉛或鎢製的 Beamstop 專門阻擋未繞射的強烈直射光束。",
        "sec": "2.4"
      },
      {
        "q": "99. 兩個以上同種晶域依特定幾何規律共生於同一樣品中，稱為什麼現象？",
        "opts": [
          "孿晶（雙晶）",
          "昇華",
          "熔化",
          "螢光"
        ],
        "ans": 0,
        "exp": "孿晶 (Twinning) 是晶體學常見現象，會影響對稱性判定與 R 因子。",
        "sec": "3.5"
      },
      {
        "q": "100. 研究人員有時選擇「中子繞射」取代 X 射線繞射的最主要優勢為何？",
        "opts": [
          "能精準定位氫/氘 (H/D) 等輕原子並探測磁性結構",
          "中子源比 LED 便宜",
          "X 光無法打中立方晶體",
          "不需使用數學"
        ],
        "ans": 0,
        "exp": "中子由原子核散射（可清晰辨識 H/D）且具自旋可探測磁結構。",
        "sec": "2.6"
      }
    ],
    "intermediate": [
      {
        "q": "1. 在晶體學中，什麼是「點群 (Point Group)」？",
        "opts": [
          "晶體中的所有平移操作",
          "讓晶體至少有一點保持不動的所有對稱操作集合",
          "五個原子構成的團簇",
          "晶胞的一個頂點"
        ],
        "ans": 1,
        "exp": "點群操作（旋轉、鏡面、中心反演、旋轉反演）至少會讓原點保持固定不動。",
        "sec": "3.3"
      },
      {
        "q": "2. 在三維週期性晶體中，允許出現哪些純旋轉對稱軸 n？",
        "opts": [
          "1, 2, 3, 4, 5, 6",
          "1, 2, 3, 4, 6",
          "2, 4, 6, 8",
          "任意整數 n ≥ 1"
        ],
        "ans": 1,
        "exp": "依據晶體學限制定理，唯有 n = 1, 2, 3, 4, 6 滿足 2 cos(2π/n) 為整數。",
        "sec": "2.1"
      },
      {
        "q": "3. 為何週期性晶體絕對不可能存在「五重旋轉對稱軸」？",
        "opts": [
          "五重軸違反牛頓定律",
          "正五邊形無法在無縫隙、不重疊的情況下密鋪週期性平面",
          "原子無法形成五個化學鍵",
          "五重軸要求晶胞體積為零"
        ],
        "ans": 1,
        "exp": "2 cos(72°) ≈ 0.618 不是整數；幾何上正五邊形密鋪必會留下縫隙，與平移週期性不相容。",
        "sec": "2.1"
      },
      {
        "q": "4. 三維晶體學中總共有幾種「晶體學點群」？",
        "opts": [
          "14",
          "32",
          "65",
          "230"
        ],
        "ans": 1,
        "exp": "將晶體學允許的旋轉軸、鏡面與反演組合，不多不少共構成 32 種晶體學點群。",
        "sec": "3.3"
      },
      {
        "q": "5. 旋轉反演軸記號 2̄ 等價於哪一種對稱操作？",
        "opts": [
          "4 重旋轉軸",
          "鏡面 m（垂直於該軸）",
          "2₁ 螺旋軸",
          "反演中心 1̄"
        ],
        "ans": 1,
        "exp": "繞軸旋轉 180° 再做中心反演，其幾何效果與通過垂直該軸的鏡面反映（反射）完全相同（2̄ ≡ m）。",
        "sec": "3.3"
      },
      {
        "q": "6. 為何天然 L 型胺基酸構成的蛋白質晶體，絕不可能具有鏡面 (m) 或反演中心 (1̄)？",
        "opts": [
          "蛋白質分子量太大",
          "m 與 1̄ 會將左手性 (L) 分子反轉成右手性 (D) 分子",
          "蛋白質會吸收所有 X 射線",
          "鏡面只存在於立方晶系"
        ],
        "ans": 1,
        "exp": "鏡面、反演中心與滑移面都會反轉手性；純 L 型生物大分子只能結晶於不含這些操作的 65 種手性空間群（Sohncke 空間群）。",
        "sec": "3.3"
      },
      {
        "q": "7. 2₁ 螺旋軸（Screw Axis）執行什麼操作？",
        "opts": [
          "旋轉 90° 並鏡射",
          "繞軸旋轉 180° 的同時，沿軸平移 1/2 個晶胞週期",
          "僅平移 1/4 週期",
          "對兩點做反演"
        ],
        "ans": 1,
        "exp": "n_p 螺旋軸代表旋轉 360°/n 並沿軸平移 p/n 個週期，故 2₁ 為旋轉 180° + 平移 1/2。",
        "sec": "2.2"
      },
      {
        "q": "8. 什麼是「滑移面 (Glide Plane)」（如 a, b, c 或 n）？",
        "opts": [
          "晶體受熱滑動的平面",
          "鏡面反射並同時平行該平面平移半個晶格向量",
          "不含任何原子的平面",
          "X 光偵測器表面"
        ],
        "ans": 1,
        "exp": "滑移面結合了鏡面反射與平行鏡面的平移（例如 c 滑移平移 c/2，n 滑移沿對角線平移）。",
        "sec": "3.3"
      },
      {
        "q": "9. 三維空間中總共有幾種「空間群 (Space Groups)」？",
        "opts": [
          "32",
          "65",
          "140",
          "230"
        ],
        "ans": 3,
        "exp": "結合 14 種布拉菲晶格、32 種點群及螺旋軸/滑移面，三維空間共有 230 種空間群。",
        "sec": "2.2"
      },
      {
        "q": "10. 230 種空間群中，有多少種屬於手性生物大分子可用的 Sohncke 空間群？",
        "opts": [
          "14",
          "32",
          "65",
          "230"
        ],
        "ans": 2,
        "exp": "共有 65 種空間群僅包含純旋轉軸與螺旋軸（不含鏡面、反演中心與滑移面）。",
        "sec": "3.3"
      },
      {
        "q": "11. 為何測定原子結構必須使用 X 光（λ ≈ 0.5–2.5 Å）而非可見光？",
        "opts": [
          "可見光會熔化晶體",
          "繞射解析度受限於波長，必須與原子鍵長（~1–3 Å）相當",
          "X 光跑得比光快",
          "可見光能量太高"
        ],
        "ans": 1,
        "exp": "繞射所能分辨的極限約為 λ/2；可見光波長（~5000 Å）遠大於原子間距。",
        "sec": "2.3"
      },
      {
        "q": "12. 在布拉格定律 nλ = 2d sinθ 中，2d sinθ 的物理意義為何？",
        "opts": [
          "晶體的總厚度",
          "相鄰兩層平行晶面反射光線之間的光程差",
          "X 光光子的能量",
          "晶胞體積"
        ],
        "ans": 1,
        "exp": "入射與反射至第二層晶面的光線分別多走 d sinθ，總光程差為 2d sinθ。",
        "sec": "2.3"
      },
      {
        "q": "13. 若 X 光以布拉格角 θ = 15° 入射晶面，則繞射光束相對於直射光束的總偏折角（散射角 2θ）為何？",
        "opts": [
          "7.5°",
          "15°",
          "30°",
          "60°"
        ],
        "ans": 2,
        "exp": "入射線與繞射線之間的夾角恆為 2θ = 2 × 15° = 30°。",
        "sec": "2.3"
      },
      {
        "q": "14. 使用 Cu Kα X 光（λ = 1.54 Å）時，理論上可觀測到的最小晶面間距 d_min 為何（sinθ ≤ 1）？",
        "opts": [
          "0.77 Å",
          "1.54 Å",
          "3.08 Å",
          "0.38 Å"
        ],
        "ans": 0,
        "exp": "由 2d sinθ = λ 可得最小晶面間距 d_min = λ / 2 = 1.54 / 2 = 0.77 Å。",
        "sec": "2.3"
      },
      {
        "q": "15. 在固定晶面間距 d 下，若從 Cu Kα (1.54 Å) 改用波長更短的 Mo Kα (0.71 Å)，布拉格角 θ 會如何變化？",
        "opts": [
          "θ 變大",
          "θ 變小（繞射圖樣向中心收縮）",
          "θ 不變",
          "繞射完全消失"
        ],
        "ans": 1,
        "exp": "由 sinθ = nλ/(2d) 可知，波長 λ 越短，繞射角 θ 越小。",
        "sec": "2.3"
      },
      {
        "q": "16. 實驗室常見銅靶 Cu Kα X 光的標準波長約為多少？",
        "opts": [
          "0.154 Å",
          "0.7107 Å",
          "1.5418 Å",
          "15.4 Å"
        ],
        "ans": 2,
        "exp": "Cu Kα 約為 1.5418 Å；鉬靶 Mo Kα 約為 0.7107 Å。",
        "sec": "2.3"
      },
      {
        "q": "17. 體心晶格 (I) 在繞射圖譜中會造成哪種「系統消光（選擇定則）」？",
        "opts": [
          "僅 h=0 有繞射點",
          "凡是 h + k + l = 奇數 的繞射點皆消光（強度為零）",
          "所有斑點強度相等",
          "只出現六角形斑點"
        ],
        "ans": 1,
        "exp": "(0,0,0) 與 (1/2,1/2,1/2) 散射波的相位差為 π(h+k+l)，當 h+k+l 為奇數時完全產生破壞性干涉（相消干涉）。",
        "sec": "2.3"
      },
      {
        "q": "18. 面心晶格 (F) 的繞射出現條件為何？",
        "opts": [
          "h + k + l = 偶數",
          "h, k, l 必須同為偶數或同為奇數（奇偶性一致）",
          "僅 l = 3n",
          "僅 h = 0"
        ],
        "ans": 1,
        "exp": "面心晶格若 h, k, l 奇偶性混雜會完全抵消，唯有全偶或全奇才會出現繞射峰。",
        "sec": "2.3"
      },
      {
        "q": "19. 沿著 b 軸的 2₁ 螺旋軸會在繞射數據中留下什麼特徵消光訊號？",
        "opts": [
          "h+k 為奇數全消光",
          "在軸向繞射 (0k0) 中，僅 k = 偶數 出現（k 為奇數消光）",
          "只有 (000) 出現",
          "所有斑點分裂成雙點"
        ],
        "ans": 1,
        "exp": "沿 b 軸的 2₁ 螺旋軸使 (0k0) 軸向繞射在 k 為奇數時系統性消光。",
        "sec": "2.2"
      },
      {
        "q": "20. 空間群符號 P2₁/c 中的「/c」代表什麼意義？",
        "opts": [
          "立方晶系",
          "有一個垂直於 2₁ 螺旋軸的 c 滑移面",
          "底心 C 晶格",
          "使用銅靶 X 光"
        ],
        "ans": 1,
        "exp": "斜線「/」表示該平面垂直於前面的對稱軸，c 代表沿 c 軸平移 c/2 的滑移面。",
        "sec": "2.2"
      },
      {
        "q": "21. 在塞茲算符 {R | t} 中，矩陣 R 與向量 t 分別代表什麼？",
        "opts": [
          "R 為旋轉/鏡射/反演矩陣；t 為平移向量",
          "R 為波長；t 為時間",
          "R 為 R 因子；t 為溫度",
          "R 為半徑；t 為厚度"
        ],
        "ans": 0,
        "exp": "空間群操作寫為 r′ = Rr + t，將點群操作與平移結合。",
        "sec": "3.3"
      },
      {
        "q": "22. 垂直於 b 軸的鏡面 (m ⊥ b) 會將分數坐標 (x, y, z) 變換為何？",
        "opts": [
          "(−x, y, z)",
          "(x, −y, z)",
          "(x, y, −z)",
          "(−x, −y, −z)"
        ],
        "ans": 1,
        "exp": "垂直 b 軸的鏡面反射矩陣為 diag(1, −1, 1)，僅翻轉 y 坐標正負號。",
        "sec": "3.3"
      },
      {
        "q": "23. 垂直 b 軸的 a 滑移面 (a ⊥ b) 其坐標變換公式為何？",
        "opts": [
          "(x + 1/2, −y, z)",
          "(x, −y, z + 1/2)",
          "(x + 1/2, −y, z + 1/2)",
          "(x + 1/4, −y, z + 1/4)"
        ],
        "ans": 0,
        "exp": "先對 b 軸鏡射 (y → −y)，再沿 a 軸平移半個晶格向量 (x → x + 1/2)。",
        "sec": "2.2"
      },
      {
        "q": "24. 垂直 b 軸的 c 滑移面 (c ⊥ b) 其坐標變換公式為何？",
        "opts": [
          "(x + 1/2, −y, z)",
          "(x, −y, z + 1/2)",
          "(x, y + 1/2, −z)",
          "(−x, y, z + 1/2)"
        ],
        "ans": 1,
        "exp": "鏡射 y → −y 並沿 c 軸平移 c/2 (z → z + 1/2)。",
        "sec": "2.2"
      },
      {
        "q": "25. 垂直 b 軸的對角滑移面 n (n ⊥ b) 其坐標變換公式為何？",
        "opts": [
          "(x + 1/2, −y, z)",
          "(x, −y, z + 1/2)",
          "(x + 1/2, −y, z + 1/2)",
          "(x + 1/4, −y, z + 1/4)"
        ],
        "ans": 2,
        "exp": "n 滑移面結合鏡射 y → −y 與半面對角線平移 (a + c)/2。",
        "sec": "2.2"
      },
      {
        "q": "26. 將垂直 b 軸的金剛石滑移面 d（平移 (a+c)/4）連續操作兩次，結果等價於什麼？",
        "opts": [
          "恆等操作 (0,0,0)",
          "純平移 (1/2, 0, 1/2)（恰為 F/I 帶心平移向量！）",
          "中心反演",
          "旋轉 90°"
        ],
        "ans": 1,
        "exp": "兩次 d 滑移合成 (x+1/2, y, z+1/2)，因此 d 滑移面僅能存在於帶心晶格（F 或 I）中。",
        "sec": "2.2"
      },
      {
        "q": "27. 金剛石滑移面 (d-glide) 僅能出現於哪類帶心晶格中？",
        "opts": [
          "僅簡單晶格 P",
          "面心 F 與體心 I 帶心晶格",
          "僅底心 C",
          "全部 14 種晶格"
        ],
        "ans": 1,
        "exp": "因兩次 d 滑移產生半對角線平移，需與 F 或 I 帶心向量匹配（如 Fd3̄m、I4₁/amd）。",
        "sec": "2.2"
      },
      {
        "q": "28. 垂直 b 軸的 a 滑移面會在哪一類繞射點造成系統消光？",
        "opts": [
          "h0l：h = 奇數消光（僅 h = 2n 出現）",
          "h0l：l = 奇數消光",
          "0k0：k = 奇數消光",
          "hkl：h+k+l = 奇數消光"
        ],
        "ans": 0,
        "exp": "在 k=0 晶帶 (h0l) 上，干涉項 1 + (−1)^h 在 h 為奇數時為零。",
        "sec": "2.2"
      },
      {
        "q": "29. 垂直 b 軸的 c 滑移面會在 (h0l) 晶帶造成何種消光條件？",
        "opts": [
          "h0l：h = 奇數消光",
          "h0l：l = 奇數消光（僅 l = 2n 出現）",
          "hk0：k = 奇數消光",
          "00l：僅 l = 4n"
        ],
        "ans": 1,
        "exp": "c 滑移使 (h0l) 晶帶出現干涉因子 1 + (−1)^l，l 為奇數時消光。",
        "sec": "2.2"
      },
      {
        "q": "30. 垂直 b 軸的對角滑移面 n 會在 (h0l) 晶帶造成何種系統消光？",
        "opts": [
          "h0l：h + l = 奇數消光（僅 h + l = 2n 出現）",
          "h0l：h = 奇數消光",
          "0kl：k = 奇數消光",
          "hkl：全奇數消光"
        ],
        "ans": 0,
        "exp": "干涉項 1 + (−1)^(h+l) 於 h+l 為奇數時完全相消。",
        "sec": "2.2"
      },
      {
        "q": "31. 垂直 c 軸的 b 滑移面會在 (hk0) 晶帶造成何種消光？",
        "opts": [
          "hk0：k = 奇數消光（僅 k = 2n 出現）",
          "h0l：h = 奇數消光",
          "0kl：l = 奇數消光",
          "00l：l = 奇數消光"
        ],
        "ans": 0,
        "exp": "沿 b 平移 b/2 的 b 滑移面在 l=0 晶帶 (hk0) 產生 1 + (−1)^k，k 為奇數時消光。",
        "sec": "2.2"
      },
      {
        "q": "32. 沿 c 軸的 4₂ 螺旋軸定義為何種旋轉與平移的組合？",
        "opts": [
          "旋轉 90° + 平移 c/2",
          "旋轉 180° + 平移 c/4",
          "旋轉 90° + 平移 c/4",
          "旋轉 60° + 平移 c/2"
        ],
        "ans": 0,
        "exp": "n_p 螺旋軸固定旋轉 360°/n 並平移 p/n，故 4₂ 為旋轉 90° + 平移 c/2。",
        "sec": "2.2"
      },
      {
        "q": "33. 沿 c 軸的 4₁（或 4₃）螺旋軸會在軸向繞射 (00l) 造成何種出現條件？",
        "opts": [
          "l = 2n",
          "l = 3n",
          "l = 4n",
          "l = 6n"
        ],
        "ans": 2,
        "exp": "4₁ 與 4₃ 螺旋軸的 1/4 平移使僅有 l = 4n 的 (00l) 繞射點出現。",
        "sec": "2.2"
      },
      {
        "q": "34. 沿 c 軸的 4₂ 螺旋軸在軸向繞射 (00l) 產生的出現條件為何？",
        "opts": [
          "l = 2n",
          "l = 3n",
          "l = 4n",
          "無消光"
        ],
        "ans": 0,
        "exp": "4₂ 的平移分量為 2/4 = 1/2，因此僅消去奇數 l，與 2₁ 同為 l = 2n 出現。",
        "sec": "2.2"
      },
      {
        "q": "35. 以下哪一組螺旋軸互為左右手鏡像對映體（Enantiomorphic pair）？",
        "opts": [
          "4₁ 與 4₃（以及 3₁ 與 3₂、6₁ 與 6₅）",
          "2₁ 與 2₁",
          "4₂ 與 6₃",
          "2₁ 與 m"
        ],
        "ans": 0,
        "exp": "n_p 與 n_{n-p} 旋向相反，且產生的系統消光完全相同。",
        "sec": "3.3"
      },
      {
        "q": "36. 沿 c 軸的 3₁ 或 3₂ 螺旋軸會產生哪種系統消光出現條件？",
        "opts": [
          "00l：l = 2n",
          "00l：l = 3n",
          "00l：l = 4n",
          "hk0：h+k = 3n"
        ],
        "ans": 1,
        "exp": "3₁ 與 3₂ 皆僅允許 00l 中 l = 3n 出現（單憑消光無法區分左右旋）。",
        "sec": "2.2"
      },
      {
        "q": "37. 採用六方軸 obverse 設定的三方菱方晶格 (R)，其全域繞射出現條件為何？",
        "opts": [
          "h + k + l = 2n",
          "−h + k + l = 3n",
          "h + l = 2n",
          "k = 2n"
        ],
        "ans": 1,
        "exp": "(2/3,1/3,1/3) 與 (1/3,2/3,2/3) 兩格點使唯有 −h + k + l = 3n 才出現繞射。",
        "sec": "2.2"
      },
      {
        "q": "38. 底心晶格 (C) 的系統消光條件為何？",
        "opts": [
          "h + k = 奇數消光",
          "k + l = 奇數消光",
          "h + l = 奇數消光",
          "h + k + l = 奇數消光"
        ],
        "ans": 0,
        "exp": "C 帶心點位於 (1/2,1/2,0)，干涉項 1+(−1)^(h+k) 於 h+k 為奇數時歸零。",
        "sec": "2.2"
      },
      {
        "q": "39. 空間群記號 P2₁2₁2₁ 代表什麼結構？",
        "opts": [
          "簡單正交晶胞，含三條兩兩正交的 2₁ 螺旋軸",
          "含三個鏡面的立方晶胞",
          "三斜晶胞",
          "面心晶胞"
        ],
        "ans": 0,
        "exp": "P2₁2₁2₁（編號 19）是蛋白質晶體中最常見的 Sohncke 手性空間群。",
        "sec": "3.3"
      },
      {
        "q": "40. 在空間群記號 P2₁/n 中，垂直於唯一 2₁ 螺旋軸的是哪一種對稱元素？",
        "opts": [
          "n 對角滑移面",
          "鏡面 m",
          "4 重軸",
          "C 帶心"
        ],
        "ans": 0,
        "exp": "P2₁/n 是常見單斜空間群 P2₁/c（編號 14）的另一組標準軸向設定，垂直 b 軸為 n 滑移面。",
        "sec": "3.3"
      },
      {
        "q": "41. 在劍橋結構資料庫 (CSD) 小分子有機晶體中，出現比例最高的空間群為何？",
        "opts": [
          "P2₁/c（含 P2₁/n）",
          "P1",
          "Fd3̄m",
          "Pm3̄m"
        ],
        "ans": 0,
        "exp": "中心對稱的單斜空間群 P2₁/c（編號 14）占所有小分子結構約三分之一以上。",
        "sec": "2.7"
      },
      {
        "q": "42. 什麼是晶體學中的「勞厄群 (Laue Class / Group)」？",
        "opts": [
          "將 32 個點群各加上反演中心 (1̄) 後得到的 11 個中心對稱點群",
          "七大晶系",
          "雷射波長",
          "粉末偵測器類型"
        ],
        "ans": 0,
        "exp": "由於弗里德爾定律，一般無反常散射繞射圖具有中心對稱性，因此呈現 11 種勞厄對稱群。",
        "sec": "3.2"
      },
      {
        "q": "43. 三維晶體學中總共有幾種「勞厄群」？",
        "opts": [
          "7",
          "11",
          "14",
          "32"
        ],
        "ans": 1,
        "exp": "共有 11 種勞厄群（1̄、2/m、mmm、4/m、4/mmm、3̄、3̄m、6/m、6/mmm、m3̄、m3̄m）。",
        "sec": "2.1"
      },
      {
        "q": "44. 旋轉反演軸 1̄ 等價於哪一種對稱操作？",
        "opts": [
          "鏡面反射 m",
          "通過原點的反演中心",
          "2 重旋轉",
          "恆等操作"
        ],
        "ans": 1,
        "exp": "1̄ 將 (x,y,z) 映至 (−x,−y,−z)，即純中心反演。",
        "sec": "3.3"
      },
      {
        "q": "45. 以下哪一個點群符號代表具有中心對稱性（含反演中心）？",
        "opts": [
          "2₁",
          "222",
          "m3̄m",
          "4mm"
        ],
        "ans": 2,
        "exp": "點群 m3̄m（以及 1̄、2/m、mmm 等）含有反演中心，屬中心對稱晶體。",
        "sec": "2.2"
      },
      {
        "q": "46. 為何中心對稱晶體無法展現壓電效應或二次諧波產生 (SHG)？",
        "opts": [
          "會吸收所有電流",
          "反演對稱性會使任何淨極性偶極矩與偶階非線性響應相互抵銷",
          "沒有電子",
          "溫度太低"
        ],
        "ans": 1,
        "exp": "壓電與 SHG 必須發生於缺乏反演中心的非中心對稱空間群中。",
        "sec": "2.2"
      },
      {
        "q": "47. 三維勞厄方程式 a·(S−S₀)=hλ、b·(S−S₀)=kλ、c·(S−S₀)=lλ 中的 S₀ 與 S 代表什麼？",
        "opts": [
          "入射方向單位向量 S₀ 與散射方向單位向量 S",
          "熱振動因子",
          "晶體密度",
          "偵測器像素"
        ],
        "ans": 0,
        "exp": "三條勞厄方程式必須同時成立，才會產生三維建設性干涉。",
        "sec": "2.4"
      },
      {
        "q": "48. 實驗室鉬靶 Mo Kα X 射線的加權平均波長約為多少？",
        "opts": [
          "0.5609 Å",
          "0.7107 Å",
          "1.5418 Å",
          "2.29 Å"
        ],
        "ans": 1,
        "exp": "Mo Kα 約為 0.7107 Å（17.45 keV），非常適合小分子與含重原子晶體。",
        "sec": "2.3"
      },
      {
        "q": "49. 實驗室銀靶 Ag Kα X 射線的加權平均波長與能量約為多少？",
        "opts": [
          "0.5609 Å (22.10 keV)",
          "0.7107 Å (17.45 keV)",
          "1.5418 Å (8.04 keV)",
          "1.0000 Å (12.40 keV)"
        ],
        "ans": 0,
        "exp": "Ag Kα₁ 為 0.5594 Å (22.16 keV)，Kα₂ 為 0.5638 Å；加權平均為 0.5609 Å (22.10 keV)。",
        "sec": "2.3"
      },
      {
        "q": "50. 為何測定純輕元素（C, H, N, O）手性有機分子的絕對組態時，常優先選用 Cu Kα 而非 Mo Kα？",
        "opts": [
          "Cu Kα 對 O、N、C 原子能產生較明顯的反常散射 (f″) 訊號",
          "Cu Kα 能量較高",
          "Cu Kα 零吸收",
          "Mo Kα 無法繞射有機晶體"
        ],
        "ans": 0,
        "exp": "波長較長的 Cu Kα 能放大輕原子 Bijvoet 差異，提升 Flack 參數的可靠度。",
        "sec": "3.3"
      },
      {
        "q": "51. 使用 Mo Kα (0.7107 Å) 時，達到 IUCr 解析度標準 sinθ/λ = 0.60 Å⁻¹ 所需的最低 2θ 角約為何？",
        "opts": [
          "25.2°",
          "50.5°",
          "90.0°",
          "135.4°"
        ],
        "ans": 1,
        "exp": "由 sinθ = 0.60 × 0.7107 得 θ ≈ 25.24°，故 2θ ≈ 50.5°。",
        "sec": "2.3"
      },
      {
        "q": "52. 使用 Cu Kα (1.5418 Å) 時，達到 IUCr 標準 sinθ/λ = 0.60 Å⁻¹ 所需的最低 2θ 角約為何？",
        "opts": [
          "50.5°",
          "90.0°",
          "135.4°",
          "180.0°"
        ],
        "ans": 2,
        "exp": "由 sinθ = 0.60 × 1.5418 得 θ ≈ 67.68°，故 2θ ≈ 135.4°。",
        "sec": "2.3"
      },
      {
        "q": "53. 實驗室旋轉陽極靶或液態金屬射流 (Metal-Jet) 光源相較傳統封閉式 X 光管的主要優勢為何？",
        "opts": [
          "靶材移動可迅速散熱，大幅提升 X 射線輝度與通量",
          "波長更寬",
          "不需電力",
          "使用可見光"
        ],
        "ans": 0,
        "exp": "高速旋轉陽極或熔融金屬射流避免了局部靶面熔毀，通量可提升數倍至數十倍。",
        "sec": "2.4"
      },
      {
        "q": "54. Kappa (κ) 測角儀相較傳統歐拉環搖籃 (Eulerian Cradle) 的主要機械優勢為何？",
        "opts": [
          "以傾斜約 50° 的 κ 臂取代龐大 χ 圓環，釋出開闊空間供面偵測器與低溫吹嘴靠近",
          "無法旋轉 φ 軸",
          "只能測氣體",
          "不需要 X 射線"
        ],
        "ans": 0,
        "exp": "開放式 κ 幾何大幅減少大型 χ 環對偵測器的遮擋與碰撞風險。",
        "sec": "2.4"
      },
      {
        "q": "55. 現代混合像素光子計數偵測器（如 Pilatus、Eiger）優於舊式 CCD 的核心特性為何？",
        "opts": [
          "直接光子計數，幾乎零讀取雜訊且支援高速無快門連續收集",
          "使用傳統底片",
          "每週只能測一點",
          "需在暗房沖洗"
        ],
        "ans": 0,
        "exp": "混合像素陣列直接將 X 射線轉為數位脈衝，具備極高靈敏度與動態範圍。",
        "sec": "2.4"
      },
      {
        "q": "56. 瑞士 PSI 研發的 JUNGFRAU 電荷積分型混合像素偵測器有何突破性設計？",
        "opts": [
          "逐像素自動三段增益切換，兼顧單光子靈敏度與超高通量 XFEL 脈衝不飽和",
          "磁浮設計",
          "只能偵測中子",
          "使用感光底片"
        ],
        "ans": 0,
        "exp": "動態三段增益讓 JUNGFRAU 同時勝任微弱高角度繞射與極亮 XFEL 脈衝。",
        "sec": "2.6"
      },
      {
        "q": "57. 粉末 X 射線繞射中的 Bragg–Brentano 幾何屬於哪一種配置？",
        "opts": [
          "反射式平板 θ/2θ 準聚焦幾何",
          "穿透式毛細管幾何",
          "中子飛行時間管",
          "單晶低溫環"
        ],
        "ans": 0,
        "exp": "Bragg–Brentano 為反射式平板幾何；Debye–Scherrer 則為穿透式毛細管幾何。",
        "sec": "2.6"
      },
      {
        "q": "58. 哪一個資料庫是收錄超過 110 萬筆無機與有機繞射圖譜的權威粉末晶相鑑定資料庫？",
        "opts": [
          "ICDD PDF-5+（原 JCPDS）",
          "wwPDB",
          "BMRB",
          "PubChem"
        ],
        "ans": 0,
        "exp": "ICDD PDF-5+ 整合龐大實驗與計算粉末繞射圖譜，廣泛應用於物相鑑定。",
        "sec": "2.7"
      },
      {
        "q": "59. 同步輻射「粉紅光光束（ΔE/E ≈ 1–10%）」相較單色光與寬頻白光的關鍵優勢為何？",
        "opts": [
          "通量較單色光高出數十倍，同時避免寬白光嚴重的斑點重疊",
          "消除所有布拉格峰",
          "無需偵測器",
          "只繞射玻璃"
        ],
        "ans": 0,
        "exp": "粉紅光兼顧高通量與低斑點重疊，非常適合序列與時間解析晶體學。",
        "sec": "2.6"
      },
      {
        "q": "60. 依據 NIST 數據，中子繞射中天然氫 (¹H) 與氘 (²H / D) 的相干散射長度 b_c 分別為何？",
        "opts": [
          "¹H = −3.74 fm，²H/D = +6.67 fm",
          "兩者皆為 +1.0 fm",
          "兩者皆為 +26.0 fm",
          "兩者皆為 0"
        ],
        "ans": 0,
        "exp": "¹H 為負值（相位反轉），²H/D 則為正值且大小幾乎與碳 (+6.65 fm) 相當。",
        "sec": "2.6"
      },
      {
        "q": "61. 進行中子繞射實驗前，為何研究人員常將蛋白質或有機晶體「氘代」（以 ²H/D 取代 ¹H）？",
        "opts": [
          "讓氫原子呈現清晰正峰，並大幅消除 ¹H 強烈的非相干背景雜訊",
          "為了溶解晶體",
          "為了讓 X 光通量加倍",
          "為了移除碳原子"
        ],
        "ans": 0,
        "exp": "¹H 的非相干散射背景極強且 b_c 為負；氘代後背景劇降且 D 訊號銳利清晰。",
        "sec": "2.6"
      },
      {
        "q": "62. 為何中子核散射長度 b_c 不像 X 射線原子散射因子那樣隨 sinθ/λ 增大而衰減？",
        "opts": [
          "因為原子核 (~10⁻⁵ Å) 遠小於中子波長 (~1 Å)，可視為點散射體",
          "因中子速度低於音速",
          "因中子沒有質量",
          "因電子擋住高角度"
        ],
        "ans": 0,
        "exp": "電子雲尺度與 X 射線波長相當會產生角衰減，而原子核遠小於中子波長故無衰減。",
        "sec": "2.6"
      },
      {
        "q": "63. 動能 E ≈ 25 meV 的熱中子，其德布羅意波長 λ 約為多少？",
        "opts": [
          "0.01 Å",
          "1.8 Å",
          "50 Å",
          "500 Å"
        ],
        "ans": 1,
        "exp": "由 λ(Å) = 0.286 / √E(eV) 計算，25 meV 熱中子波長約為 1.8 Å。",
        "sec": "2.6"
      },
      {
        "q": "64. 中子繞射能直接探測哪一種傳統 X 射線繞射幾乎無法分辨的晶體性質？",
        "opts": [
          "長程磁自旋有序排列（鐵磁 / 反鐵磁）",
          "晶體顏色",
          "晶胞體積",
          "熔點"
        ],
        "ans": 0,
        "exp": "中子攜帶自旋 ½ 與磁矩，可與未成對電子磁矩作用並產生磁繞射峰。",
        "sec": "2.6"
      },
      {
        "q": "65. 背向反射勞厄繞射 (Back-Reflection Laue) 在一般實驗室最經典的應用為何？",
        "opts": [
          "快速精準判定大型單晶晶圓或晶錠的結晶學取向",
          "測量蛋白質分子量",
          "偵測玻璃",
          "熔化金屬"
        ],
        "ans": 0,
        "exp": "背向反射勞厄圖可直接判讀對稱晶帶，協助精準切割特定晶面晶圓。",
        "sec": "2.6"
      },
      {
        "q": "66. 寬頻白光勞厄繞射中常見的「諧波重疊 (Harmonic Overlap)」問題是指什麼？",
        "opts": [
          "(hkl) 於 λ 與 (2h,2k,2l) 於 λ/2 等多階繞射恰好落在偵測器同一位置重疊",
          "偵測器過熱",
          "晶體化為粉末",
          "所有繞射峰消失"
        ],
        "ans": 0,
        "exp": "由於 nλ = 2d sinθ 同角度可對應多種波長整數倍指標，能量分辨或粉紅光可減輕此問題。",
        "sec": "2.6"
      },
      {
        "q": "67. 粉末繞射中的「里特維德精修 (Rietveld Refinement)」主要功能為何？",
        "opts": [
          "以最小平方法擬合整條計算粉末繞射譜與實測譜，精修晶體結構與各相含量",
          "只讀取最高峰",
          "專門解蛋白質相位",
          "測量折射率"
        ],
        "ans": 0,
        "exp": "Rietveld 全譜擬合法可有效解決粉末峰重疊問題，並精確求得晶相百分比。",
        "sec": "3.3"
      },
      {
        "q": "68. 依據謝樂方程式 (Scherrer Equation)，當粉末晶粒尺寸縮小至奈米尺度時，繞射峰會如何變化？",
        "opts": [
          "繞射峰明顯寬化",
          "變得無限銳利",
          "完全消失",
          "分裂為十個峰"
        ],
        "ans": 0,
        "exp": "峰寬 β 反比於晶粒尺寸 L，因此奈米晶粒會呈現顯著寬化的繞射峰。",
        "sec": "2.3"
      },
      {
        "q": "69. 哪一個免費開放資料庫由美國礦物學會 (MSA) 與加拿大礦物學會 (MAC) 共同維護？",
        "opts": [
          "AMCSD（美國礦物學家晶體結構資料庫）",
          "CSD",
          "wwPDB",
          "BMRB"
        ],
        "ans": 0,
        "exp": "AMCSD 專門收錄經同儕審查發表的礦物晶體結構。",
        "sec": "2.7"
      },
      {
        "q": "70. 哪一個資料庫由德國 FIZ Karlsruhe 維護，專門收錄無機晶體、氧化物與陶瓷結構？",
        "opts": [
          "ICSD（無機晶體結構資料庫）",
          "wwPDB",
          "CSD",
          "PubMed"
        ],
        "ans": 0,
        "exp": "ICSD 是全球最具權威性的無機晶體結構資料庫。",
        "sec": "2.7"
      },
      {
        "q": "71. 哪一個資料庫由劍橋晶體學資料中心 (CCDC) 營運，收錄超過 130 萬筆有機與有機金屬小分子結構？",
        "opts": [
          "CSD（劍橋結構資料庫）",
          "ICSD",
          "wwPDB",
          "RRUFF"
        ],
        "ans": 0,
        "exp": "CSD 是小分子有機與金屬有機晶體學最重要的全球資料庫。",
        "sec": "2.7"
      },
      {
        "q": "72. 自 2025 年起，Pearson's Crystal Data（金屬、合金與金屬間化合物資料庫）透過哪個線上平台提供？",
        "opts": [
          "RCSB 蛋白質資料庫",
          "ASM Materials Platform for Data Science (ASM MPDS)",
          "Google 學術搜尋",
          "RRUFF 拉曼光譜資料庫"
        ],
        "ans": 1,
        "exp": "自 2025 年起，Pearson's Crystal Data 由 ASM International 納入 ASM Materials Platform for Data Science (MPDS) 以線上形式提供。",
        "sec": "2.7"
      },
      {
        "q": "73. 修正不同倒易格點掃過埃瓦爾德球面「時間快慢差異」的數據約化修正稱為何？",
        "opts": [
          "勞倫茲因子 (Lorentz factor)",
          "吸收修正",
          "螢光產率",
          "R_free"
        ],
        "ans": 0,
        "exp": "勞倫茲因子校正各繞射點穿越埃瓦爾德球面的幾何停留時間差異。",
        "sec": "3.1"
      },
      {
        "q": "74. 為何必須對原始 X 射線繞射強度進行「偏振修正 (Polarization Correction)」？",
        "opts": [
          "非偏振 X 射線經電子散射後會產生部分偏振（強度因子 ½(1+cos²2θ)）",
          "因為晶體孿晶",
          "因為磁自旋",
          "因為液氮冷氣"
        ],
        "ans": 0,
        "exp": "湯姆森散射使散射面內的電場分量衰減 cos²2θ，因此必須進行幾何修正。",
        "sec": "3.5"
      },
      {
        "q": "75. 在何種實驗條件下，X 射線的「吸收修正 (exp(−μt))」最為關鍵？",
        "opts": [
          "使用長波長 Cu Kα 測量含重元素（如 Au, Pt, I, Pb）的晶體時",
          "測量氫氣時",
          "50 keV 測純碳時",
          "X 光永遠不會被吸收"
        ],
        "ans": 0,
        "exp": "吸收係數 μ 大約正比於 Z⁴ 與 λ³，因此長波長搭配重元素最易產生嚴重吸收誤差。",
        "sec": "3.1"
      },
      {
        "q": "76. 第三代與第四代（MBA 繞射極限）同步輻射聚頻磁鐵光源之峰值輝度（photons s⁻¹ mm⁻² mrad⁻² [0.1% BW]⁻¹）各約為多少數量級？",
        "opts": [
          "第三代 ~10⁸、第四代 ~10¹⁰",
          "第三代 ~10¹²、第四代 ~10¹⁴",
          "第三代 ~10¹⁹–10²⁰、第四代 ~10²¹–10²²",
          "兩者皆約 ~10³³"
        ],
        "ans": 2,
        "exp": "第三代聚頻磁鐵儲存環約達 10¹⁹–10²⁰；第四代多彎曲消色差（MBA）儲存環（如 MAX IV、ESRF-EBS、APS-U）則躍升至 10²¹–10²²。10³²–10³³ 屬自由電子雷射 XFEL 之峰值輝度。",
        "sec": "2.4"
      },
      {
        "q": "77. 下列何項工業界應用特別仰賴同步輻射單晶繞射（SCXRD），而非一般實驗室儀器？",
        "opts": [
          "以毛細管溫度計測量塊材熔點",
          "微晶原料藥（API）結構測定、工業觸媒／沸石臨場活性中心分析與高通量藥物片段篩選",
          "以肉眼進行寶石色澤分級",
          "無須晶體直接量測溶液 pH 值"
        ],
        "ans": 1,
        "exp": "製藥、石化、能源電池、半導體與柔性電子等產業常利用同步輻射 SCXRD 解決微米級弱繞射晶體、臨場相變、局部應變測繪及高通量藥物篩選問題。",
        "sec": "2.5"
      },
      {
        "q": "78. 繞射數據統計中的「多重度 / 冗餘度 (Multiplicity / Redundancy)」代表什麼？",
        "opts": [
          "每個對稱等價繞射點平均被獨立重複量測的次數",
          "晶胞原子數",
          "光束顏色數",
          "晶胞體積"
        ],
        "ans": 0,
        "exp": "高冗餘度有助於提高訊雜比、改善吸收修正並剔除異常離群點。",
        "sec": "3.4"
      },
      {
        "q": "79. 數據約化階段的指標「R_int（或 R_merge）」主要評估什麼？",
        "opts": [
          "對稱等價繞射點之間實測強度的一致性",
          "鍵長誤差",
          "晶體質量",
          "X 射線能量"
        ],
        "ans": 0,
        "exp": "較低的 R_int 代表數據重複性佳且所選勞厄對稱群正確。",
        "sec": "3.4"
      },
      {
        "q": "80. 繞射數據的「完整度 (Completeness) 99.2%」代表什麼意義？",
        "opts": [
          "在指定解析度範圍內，理論應測之獨立繞射點有 99.2% 已成功收集到",
          "晶體熔化了 99.2%",
          "99.2% 是碳原子",
          "誤差為 99.2%"
        ],
        "ans": 0,
        "exp": "IUCr checkCIF 要求小分子發表數據在 sinθ/λ ≥ 0.60 Å⁻¹ 前完整度應達 98–99% 以上。",
        "sec": "3.4"
      },
      {
        "q": "81. 在布拉格定律中，晶面 (100) 的二階繞射 (n=2) 在幾何上等價於哪一組晶面的一階繞射 (n=1)？",
        "opts": [
          "間距為 d/2 的 (200) 晶面",
          "(110)",
          "(111)",
          "(001)"
        ],
        "ans": 0,
        "exp": "2λ = 2d sinθ 數學上等同於 λ = 2(d/2) sinθ，即 (200) 晶面的一階繞射。",
        "sec": "2.3"
      },
      {
        "q": "82. 在固定波長下，將平面偵測器移得「更靠近晶體」會產生什麼結果？",
        "opts": [
          "能收到更高 2θ 角（更高解析度）的繞射點，但斑點彼此間隔變密",
          "斑點間隔無限拉大",
          "波長改變",
          "晶體轉得更快"
        ],
        "ans": 0,
        "exp": "偵測器距離越近涵蓋角度越大，可提升最高解析度，但大晶胞易造成斑點擁擠。",
        "sec": "2.4"
      },
      {
        "q": "83. 擁有超大晶胞（如 a > 150 Å）的蛋白質晶體學家為何常將偵測器拉遠？",
        "opts": [
          "為了在空間上拉開密集的繞射斑點，避免斑點重疊",
          "為了熔化冰環",
          "為了降低能量",
          "為了縮小晶胞"
        ],
        "ans": 0,
        "exp": "大晶胞對應極小的倒易間距 a*，拉遠偵測器距離才能清楚分離相鄰繞射點。",
        "sec": "3.4"
      },
      {
        "q": "84. 低溫晶體繞射影像中常見的干擾同心圓環「冰環 (Ice Rings)」是如何形成的？",
        "opts": [
          "抗凍保護不足，導致水份在降溫時結成多晶六方冰",
          "蛋白質孿晶",
          "X 光管老化",
          "高壓造成"
        ],
        "ans": 0,
        "exp": "若未形成無定形玻璃態冰，多晶冰會在約 3.90、3.67、2.25 Å 處出現銳利圓環。",
        "sec": "3.4"
      },
      {
        "q": "85. 低溫冷凍晶體所追求的「玻璃態冰 (Vitreous Ice)」是指什麼？",
        "opts": [
          "快速急凍形成似玻璃的非晶態水，不會產生尖銳干擾冰環",
          "鑽石",
          "沸水",
          "單晶冰"
        ],
        "ans": 0,
        "exp": "配合抗凍劑急速冷卻可鎖定水分子形成無序玻璃態，避免冰晶破壞樣品。",
        "sec": "3.4"
      },
      {
        "q": "86. 在 32 種三維晶體學點群中，有多少種僅含純旋轉操作（手性點群）？",
        "opts": [
          "11",
          "14",
          "21",
          "32"
        ],
        "ans": 0,
        "exp": "共有 11 種純旋轉手性點群：1, 2, 222, 4, 422, 3, 32, 6, 622, 23, 432。",
        "sec": "2.1"
      },
      {
        "q": "87. 四重旋轉反演軸 4̄ 的定義操作為何？",
        "opts": [
          "繞軸旋轉 90° 後再通過原點做中心反演",
          "單純鏡面",
          "旋轉 180°",
          "平移 1/4"
        ],
        "ans": 0,
        "exp": "4̄ 結合 90° 旋轉與中心反演，無法簡化為純鏡面或純旋轉。",
        "sec": "3.3"
      },
      {
        "q": "88. 在赫爾曼–莫甘記號中，「4/m」代表什麼幾何關係？",
        "opts": [
          "一個垂直於 4 重旋轉軸的鏡面",
          "包含 4 重軸的鏡面",
          "4₁ 螺旋軸",
          "四個鏡面"
        ],
        "ans": 0,
        "exp": "斜線「/」表示後面的鏡面或滑移面垂直於前面的旋轉軸或螺旋軸。",
        "sec": "3.3"
      },
      {
        "q": "89. 哪一個晶系要求晶體至少具備「四條」3 重旋轉軸？",
        "opts": [
          "三方晶系",
          "六方晶系",
          "立方晶系",
          "四方晶系"
        ],
        "ans": 2,
        "exp": "僅一條 3 重軸為三方晶系；沿立方體四條體對角線具備四條 3 重軸才是立方晶系。",
        "sec": "1.2"
      },
      {
        "q": "90. 若某晶體因巧合而滿足 a = b = c 且 α = β = γ = 90°，但缺乏四條 3 重軸，它是否屬於立方晶系？",
        "opts": [
          "否 — 晶系嚴格由對稱性（點群）決定，而非僅看偶然的邊長角度",
          "是，必定屬於立方",
          "只有氣體可以",
          "無需對稱性"
        ],
        "ans": 0,
        "exp": "晶系定義取決於內在對稱性（最小必要旋轉對稱），而非偶然相等的晶胞參數。",
        "sec": "2.1"
      },
      {
        "q": "91. 在沒有反常散射的情況下，弗里德爾定律 (Friedel's Law) 的數學表達為何？",
        "opts": [
          "I(h, k, l) = I(−h, −k, −l)",
          "I(h,k,l) = 0",
          "nλ = 2d sinθ",
          "Vₕ = 3Vᵣ"
        ],
        "ans": 0,
        "exp": "當散射因子為實數時，F(−h) 為 F(h) 之共軛複數，故兩者強度相等。",
        "sec": "3.3"
      },
      {
        "q": "92. 當存在反常散射時，破壞弗里德爾定律的「比弗特對 (Bijvoet Pairs)」主要用來做什麼？",
        "opts": [
          "判定手性絕對組態（Flack 參數）及進行 SAD/MAD 解相位",
          "增加晶胞體積",
          "測量壓力",
          "冷卻偵測器"
        ],
        "ans": 0,
        "exp": "吸收邊緣附近的虛部反常散射項 if″ 造成 I(h) ≠ I(−h)，可用於定手性與解相位。",
        "sec": "3.3"
      },
      {
        "q": "93. 在六方晶胞（a = b, γ = 120°）中，晶面間距 d(100) 與 d(010) 的數值為何？",
        "opts": [
          "d(100) = d(010) = a √3 / 2",
          "d(100) = 2a",
          "d(100) = a/2",
          "兩者不相等"
        ],
        "ans": 0,
        "exp": "因 γ = 120°，垂直間距 d(100) = a sin(120°) = a√3/2 ≈ 0.866a。",
        "sec": "1.3"
      },
      {
        "q": "94. 六方晶格的倒易點陣呈現什麼幾何特徵？",
        "opts": [
          "仍為六方對稱，且相對實空間繞 c 軸旋轉 30°",
          "變成正方立方",
          "化為一維",
          "消失"
        ],
        "ans": 0,
        "exp": "由於 a* ⊥ b 且 b* ⊥ a，六方倒易格點仍具六重對稱但偏轉 30°。",
        "sec": "3.1"
      },
      {
        "q": "95. 正交晶系中「布拉格定律的二次式 (Quadratic Form)」為何？",
        "opts": [
          "sin²θ = (λ²/4)(h²/a² + k²/b² + l²/c²)",
          "sinθ = λ + d",
          "E = mc²",
          "F = ma"
        ],
        "ans": 0,
        "exp": "將 sinθ = λ/(2d) 平方並代入正交晶面間距公式即得。",
        "sec": "2.3"
      },
      {
        "q": "96. X 射線管中「制動輻射 (Bremsstrahlung)」產生的是哪一種光譜？",
        "opts": [
          "高速電子撞擊靶材減速時發出的連續寬頻白色 X 射線背景",
          "單一銳利 Kα 譜線",
          "紅外線熱輻射",
          "中子衰變"
        ],
        "ans": 0,
        "exp": "電子急劇煞車產生連續制動輻射，其上再疊加特定能量的 Kα/Kβ 特徵譜線。",
        "sec": "2.6"
      },
      {
        "q": "97. 在實驗室銅靶 (Cu) X 射線管中，常用哪種金屬箔或元件濾除不需要的 Cu Kβ 譜線？",
        "opts": [
          "鎳箔 (Ni filter，或石墨/多層膜單色器)",
          "清水",
          "鋁箔",
          "厚紙板"
        ],
        "ans": 0,
        "exp": "鎳的 K 吸收邊緣恰位於 Cu Kα 與 Kβ 之間，能選擇性強烈吸收 Kβ。",
        "sec": "3.3"
      },
      {
        "q": "98. 測角儀機械精度指標中的「混淆球 (Sphere of Confusion)」是什麼？",
        "opts": [
          "旋轉各測角軸時，晶體中心因機械誤差偏離理想交點的微小空間範圍",
          "埃瓦爾德球",
          "極限球",
          "晶胞"
        ],
        "ans": 0,
        "exp": "微米光束線要求混淆球小於數微米，以免旋轉時微晶脫離 X 光束。",
        "sec": "3.1"
      },
      {
        "q": "99. 僅具一條 2 重旋轉軸（或單一鏡面 m）且無更高對稱軸的晶體屬於哪一個晶系？",
        "opts": [
          "單斜晶系",
          "三斜晶系",
          "正交晶系",
          "三方晶系"
        ],
        "ans": 0,
        "exp": "單一 2 重軸或鏡面是單斜晶系（Monoclinic）的定義特徵。",
        "sec": "3.3"
      },
      {
        "q": "100. 將實測粉末 XRD 的繞射峰位置與強度比對資料庫以辨認未知物質成分的過程稱為何？",
        "opts": [
          "晶相鑑定（Search–Match 比對）",
          "分子置換法",
          "直接法",
          "反常散射法"
        ],
        "ans": 0,
        "exp": "比對 d 值與相對強度與 ICDD PDF-5+、COD 或 RRUFF 可快速確認晶相。",
        "sec": "3.3"
      }
    ],
    "advanced": [
      {
        "q": "1. 倒易點陣向量 G(hkl) 與實空間晶面 (hkl) 之間有何幾何關係？",
        "opts": [
          "平行於晶面，長度為 d(hkl)",
          "垂直於 (hkl) 晶面族，長度為 1/d(hkl)",
          "永遠平行於 a 軸",
          "等於 V × d(hkl)"
        ],
        "ans": 1,
        "exp": "每個倒易向量 G(hkl) = ha* + kb* + lc* 皆垂直於對應的 (hkl) 晶面，且大小為 |G| = 1/d(hkl)。",
        "sec": "3.1"
      },
      {
        "q": "2. 倒易基向量 a* 的物理單位為何？",
        "opts": [
          "Å",
          "Å²",
          "Å⁻¹（埃的倒數）",
          "弳度"
        ],
        "ans": 2,
        "exp": "由 a* = (b × c)/V 可知其因次為 長度² / 長度³ = 長度⁻¹ (Å⁻¹)。",
        "sec": "3.1"
      },
      {
        "q": "3. 若晶體晶胞非常巨大（如蛋白質晶胞 a = 200 Å），其繞射斑點分布會如何？",
        "opts": [
          "斑點間距非常稀疏",
          "在倒易空間中排列得非常緊密（因為 a* = 1/200 Å⁻¹ 很小）",
          "只出現在超高角度",
          "形成連續光環"
        ],
        "ans": 1,
        "exp": "實空間與倒易空間成倒數關係：晶胞越大，倒易點陣的格點越密集。",
        "sec": "3.1"
      },
      {
        "q": "4. 在埃瓦爾德球（Ewald's Sphere）幾何構造中，球體的半徑為何？",
        "opts": [
          "λ",
          "2λ",
          "1 / λ",
          "d(hkl)"
        ],
        "ans": 2,
        "exp": "彈性散射保持波向量大小 |k₀| = |k₁| = 1/λ，故埃瓦爾德球半徑為 1/λ。",
        "sec": "3.1"
      },
      {
        "q": "5. 在埃瓦爾德球圖景中，何時會產生一道布拉格繞射光束？",
        "opts": [
          "當晶體熔化時",
          "當某個倒易點陣格點剛好落在埃瓦爾德球面上時",
          "當倒易原點移至無窮遠時",
          "僅在 ω = 0° 時"
        ],
        "ans": 1,
        "exp": "當格點 (hkl) 接觸球面時，恰滿足 k₁ − k₀ = G(hkl)，即沿 k₁ 方向產生繞射。",
        "sec": "3.1"
      },
      {
        "q": "6. 為何單晶 X 射線繞射實驗中必須持續旋轉晶體？",
        "opts": [
          "為了替晶體降溫",
          "為了讓不同的倒易格點依序掃過並接觸埃瓦爾德球面",
          "為了增加 X 射線波長",
          "為了消除空氣散射"
        ],
        "ans": 1,
        "exp": "在單一靜止角度下，極少有倒易格點剛好落在薄薄的埃瓦爾德球面上，必須靠旋轉收集完整數據。",
        "sec": "3.1"
      },
      {
        "q": "7. 什麼是倒易空間中的「極限球 (Limiting Sphere)」？",
        "opts": [
          "以 O* 為球心、半徑為 2/λ 的球體，囊括該波長下所有理論可測繞射點",
          "晶體樣品夾具",
          "實空間中半徑 λ/2 的球",
          "直射光束擋板陰影"
        ],
        "ans": 0,
        "exp": "晶體全方向旋轉時，半徑 1/λ 的埃瓦爾德球掃掠出的最大包絡範圍即為半徑 2/λ 的極限球。",
        "sec": "3.1"
      },
      {
        "q": "8. 原子散射因子 f(j) 的物理意義為何？",
        "opts": [
          "原子核質量",
          "該原子電子雲相對於單一自由電子的 X 射線散射振幅",
          "原子熱振動速率",
          "共價鍵長"
        ],
        "ans": 1,
        "exp": "f(j) 描述原子電子雲的散射能力；在散射角 θ = 0 時，f(j) 等於該原子的原子序 Z。",
        "sec": "3.2"
      },
      {
        "q": "9. 為何原子散射因子 f(j) 會隨著 sinθ / λ 增大而明顯衰減？",
        "opts": [
          "X 射線失去能量",
          "電子雲具空間分布尺吋（~1 Å），大角度散射時各處電子散射波產生部分破壞性干涉（相消干涉）",
          "原子核吸收高角度光束",
          "高角度下布拉格定律失效"
        ],
        "ans": 1,
        "exp": "原子電子並非單一點電荷，大角度散射時電子雲不同位置的波產生相位差而部分抵銷。",
        "sec": "3.2"
      },
      {
        "q": "10. 若某原子的德拜-沃勒因子（Debye–Waller factor）B 很大，代表什麼現象？",
        "opts": [
          "原子序很高",
          "該原子熱運動劇烈或具靜態無序，會大幅削弱高角度（高解析度）繞射強度",
          "形成雙鍵",
          "佔據率為零"
        ],
        "ans": 1,
        "exp": "衰減項 exp(−B(sinθ/λ)²) 在高解析度處急速下降，使高角度繞射變弱。",
        "sec": "3.4"
      },
      {
        "q": "11. 數學上，結構因子 F(hkl) 與三維電子密度 ρ(x,y,z) 是什麼關係？",
        "opts": [
          "簡單的內積",
          "互為三維傅立葉變換（Fourier Transform）與逆變換",
          "司乃耳定律關係",
          "對數微分關係"
        ],
        "ans": 1,
        "exp": "F(hkl) 是電子密度 ρ 的傅立葉變換，而 ρ(x,y,z) 則是所有 F(hkl) 的逆傅立葉變換。",
        "sec": "3.2"
      },
      {
        "q": "12. 零級結構因子 F(000) 的數值恆等於什麼？",
        "opts": [
          "永遠為零",
          "整個晶胞內所含的總電子數",
          "晶胞體積",
          "平均相位角"
        ],
        "ans": 1,
        "exp": "當 h=k=l=0 時，exp(0) = 1，因此 F(000) = Σ Z_j 即為晶胞總電子數。",
        "sec": "3.2"
      },
      {
        "q": "13. 為何 X 射線偵測器（探測器）無法直接量測結構因子的相位角 φ(hkl)？",
        "opts": [
          "相位傳播速度比光慢",
          "偵測器只能量測時間平均後的繞射強度 I ∝ |F|²，複數相位角在平方時消逝",
          "X 射線沒有相位",
          "晶體會隨機打亂相位"
        ],
        "ans": 1,
        "exp": "X 射線頻率高達 ~10¹⁸ Hz，偵測器僅能計數光子通量（正比於振幅平方 |F|²），從而遺失相位 φ。",
        "sec": "3.3"
      },
      {
        "q": "14. 如實驗室 5B 所示，若將所有振幅強行設為常數 |F|=1，但保留「真實相位 φ(hkl)」，電子密度圖會如何？",
        "opts": [
          "只剩下雜訊",
          "原子峰依然清晰出現在正確的真實位置附近（相位主導效應）",
          "所有峰都跑到 x=0",
          "整張圖變成負值"
        ],
        "ans": 1,
        "exp": "相位決定了電子密度峰的位置（結構骨架），振幅主要微調峰的高度，這就是相位遠比振幅關鍵的原因。",
        "sec": "3.3"
      },
      {
        "q": "15. 帕特森圖（Patterson Map，以 |F(hkl)|² 且 φ = 0 做傅立葉合成）呈現的是什麼？",
        "opts": [
          "直接顯示真實原子坐標",
          "晶胞內任兩原子之間的「原子間向量圖」（帕特森向量 u = r_i − r_j）",
          "僅顯示氫原子",
          "磁矩方向"
        ],
        "ans": 1,
        "exp": "根據傅立葉卷積定理（自我褶積函數），對 |F|² 做變換會得到電子密度的自相關函數，峰值對應原子間向量。",
        "sec": "3.3"
      },
      {
        "q": "16. 小分子「直接法 (Direct Methods)」能用數學推導出相位，依賴哪兩項核心物理假設？",
        "opts": [
          "電子密度恆正（ρ ≥ 0）且集中於離散的原子峰（原子性）",
          "所有分子皆為平面",
          "分子只含碳原子",
          "晶體為非晶體"
        ],
        "ans": 0,
        "exp": "電子密度非負與原子離散性在結構因子之間建立起機率性的三元組相位關係（如 Sayre 方程式）。",
        "sec": "3.3"
      },
      {
        "q": "17. 在無反常散射的一般情況下，「弗里德爾定律 (Friedel's Law)」指出什麼？",
        "opts": [
          "|F(hkl)| = |F(h̄k̄l̄)|（繞射強度具有中心對稱性）",
          "nλ = 2d sinθ",
          "R < 0.05",
          "奇數指標強度為零"
        ],
        "ans": 0,
        "exp": "當原子散射因子為實數時，一對反演對稱點 (hkl) 與 (−h,−k,−l) 強度相等；反常散射法 (SAD/MAD) 則打破此定律以解相位。",
        "sec": "3.3"
      },
      {
        "q": "18. 當蛋白質資料庫 (PDB) 中已有已知的同源蛋白結構時，最常用哪種方法來獲取新晶體的初始相位？",
        "opts": [
          "直接法",
          "分子置換法 (Molecular Replacement, MR)",
          "粉末繞射法",
          "勞厄法"
        ],
        "ans": 1,
        "exp": "分子置換法將已知同源模型在未知晶胞中做旋轉與平移搜尋，藉以估算初始相位。",
        "sec": "3.3"
      },
      {
        "q": "19. 精修蛋白質結構時，為何要保留約 5–10% 的繞射點不參與精修，用來計算 R_free？",
        "opts": [
          "為了節省電腦運算時間",
          "作為交叉驗證指標，防止原子模型對雜訊「過度擬合 (Overfitting)」",
          "因為偵測器壞掉 5%",
          "為了測量晶體顏色"
        ],
        "ans": 1,
        "exp": "過度增加參數會人為壓低 R_work，而獨立未參與擬合的 R_free 能客觀檢驗模型是否真正改善。",
        "sec": "3.3"
      },
      {
        "q": "20. X 射線自由電子雷射（XFEL）對於極易受輻射損傷的蛋白質奈米微晶有何革命性優勢？",
        "opts": [
          "波長無限長",
          "「破壞前繞射」：飛秒級超短脈衝在晶體因庫侖爆炸毀損前即完成繞射紀錄",
          "不需要傅立葉變換",
          "只使用可見光"
        ],
        "ans": 1,
        "exp": "數十飛秒的超強 XFEL 脈衝可在原子來得及位移破壞前，搶先擷取完整的近無損傷繞射訊號。",
        "sec": "3.4"
      },
      {
        "q": "21. 在三維倒易空間中，倒易晶胞體積 V* 與實空間晶胞體積 V 的關係為何？",
        "opts": [
          "V* = V",
          "V* = 1 / V",
          "V* = V²",
          "V* = 2π V"
        ],
        "ans": 1,
        "exp": "由倒易基向量定義可得 V* = a*·(b*×c*) = 1/V。",
        "sec": "3.1"
      },
      {
        "q": "22. 晶體學慣例中（不含 2π），實空間基向量 a_i 與倒易基向量 a*_j 滿足何種正交關係？",
        "opts": [
          "a_i · a*_j = δ_ij（i=j 時為 1，i≠j 時為 0）",
          "a_i · a*_j = 2π δ_ij",
          "恆為 0",
          "等於 V"
        ],
        "ans": 0,
        "exp": "晶體學定義 a·a* = b·b* = c·c* = 1，其餘交叉內積皆為 0。",
        "sec": "3.1"
      },
      {
        "q": "23. 在三斜晶系中，倒易向量 a* 是否必然平行於實空間晶軸 a？",
        "opts": [
          "否 — a* 恆垂直於 bc 平面，通常不平行於 a 軸",
          "是，永遠平行",
          "僅 a=10 Å 時平行",
          "僅粉末模式平行"
        ],
        "ans": 0,
        "exp": "唯有在正交角晶系（立方、四方、正交）中 a* 才會平行於 a。",
        "sec": "3.1"
      },
      {
        "q": "24. 在頻寬 ΔE/E = 5% 的粉紅光埃瓦爾德構造中，原本單薄的埃瓦爾德球面會變成什麼？",
        "opts": [
          "由內球半徑 1/λ_max 與外球半徑 1/λ_min 夾出的「頻寬球殼」",
          "一條直線",
          "單一點",
          "完全消失"
        ],
        "ans": 0,
        "exp": "落在該球殼內的每一顆倒易格點皆會同時以各自對應能量滿足布拉格定律。",
        "sec": "3.1"
      },
      {
        "q": "25. 在靜止晶體上將 X 射線頻寬 ΔE/E 由 0.1% 放寬至 30% 時，同時激發的繞射點數會如何變化？",
        "opts": [
          "降至零",
          "大幅增加（因為埃瓦爾德球殼體積變厚）",
          "完全不變",
          "晶體變為立方"
        ],
        "ans": 1,
        "exp": "球殼越厚，同時落於其內的倒易格點越多，單次曝光即可收到大量繞射點。",
        "sec": "3.1"
      },
      {
        "q": "26. 對於岩鹽 NaCl (Fm3̄m, Z=4) 晶體，結構因子 F(200) 為何？",
        "opts": [
          "0",
          "4(f(Na) + f(Cl))（強峰）",
          "4(f(Na) − f(Cl))（弱峰）",
          "f(Na) + f(Cl)"
        ],
        "ans": 1,
        "exp": "(200) 全為偶數指標，Na⁺ 與 Cl⁻ 散射波完全同相疊加，得 4(f(Na) + f(Cl))。",
        "sec": "3.2"
      },
      {
        "q": "27. 對於 NaCl (Fm3̄m) 晶體，結構因子 F(111) 為何？",
        "opts": [
          "0",
          "4(f(Na) + f(Cl))",
          "4(f(Na) − f(Cl))（弱峰）",
          "8 f(Na)"
        ],
        "ans": 2,
        "exp": "(111) 全為奇數指標，Na⁺ 與 Cl⁻ 反相干涉，強度取決於散射能力之差 4|f(Na) − f(Cl)|。",
        "sec": "3.2"
      },
      {
        "q": "28. 與 NaCl 同屬岩鹽結構的 KCl，為何全奇數繞射峰（如 (111)）幾乎完全消失？",
        "opts": [
          "因為 K⁺ 與 Cl⁻ 皆為 18 電子的等電子體，f(K) ≈ f(Cl) 導致 F(111) ≈ 0！",
          "因 KCl 是氣體",
          "因 KCl 熔點 100 K",
          "因氯吸收所有光"
        ],
        "ans": 0,
        "exp": "等電子離子使 X 光幾乎無法區分 K⁺ 與 Cl⁻，看似邊長減半的簡單立方晶格。",
        "sec": "2.4"
      },
      {
        "q": "29. 鑽石或矽 (Fd3̄m) 屬於面心立方，為何 (200) 滿足 F 帶心條件卻仍然系統性消光？",
        "opts": [
          "因 (1/4,1/4,1/4) 的第二個基元原子引入 [1+exp(iπ(h+k+l)/2)]，在 h+k+l=4n+2 時歸零",
          "鑽石沒電子",
          "只允許奇數指標",
          "粉末效應"
        ],
        "ans": 0,
        "exp": "雙原子基元與 d 滑移面共同使 (200)（h+k+l = 2）發生完全破壞性干涉。",
        "sec": "2.3"
      },
      {
        "q": "30. 在鑽石 (Fd3̄m) 晶體中，下列哪一個繞射峰是允許且強烈的？",
        "opts": [
          "(100)",
          "(200)",
          "(222)",
          "(220)"
        ],
        "ans": 3,
        "exp": "(220) 為全偶且 h+k+l = 4 = 4n，所有 8 個碳原子同相疊加，F(220) = 8 f_C。",
        "sec": "2.2"
      },
      {
        "q": "31. 晶體學中的「阿爾岡圖 (Argand Diagram)」用來做什麼？",
        "opts": [
          "在複數平面（實部 vs. 虛部）將各原子散射向量首尾相接，視覺化合成結構因子 F(hkl)",
          "測硬度",
          "畫粉末圖",
          "顯示熱振動"
        ],
        "ans": 0,
        "exp": "由原點連至終點的合向量長度即振幅 |F(hkl)|，夾角即相位 φ(hkl)。",
        "sec": "3.2"
      },
      {
        "q": "32. 在原點置於反演中心的「中心對稱晶體」中，結構因子相位角 φ(hkl) 僅能取哪些值？",
        "opts": [
          "0°–360° 任意角度",
          "僅 0° 或 180°（純實數，只差正負號 ±|F|）",
          "僅 90°",
          "恆為 45°"
        ],
        "ans": 1,
        "exp": "對稱成對原子 r 與 −r 使虛部完全抵消，結構因子化為純實數，簡化了相位搜尋。",
        "sec": "2.1"
      },
      {
        "q": "33. 為何非中心對稱晶體的相位問題比中心對稱晶體更難解決？",
        "opts": [
          "因為相位角 φ(hkl) 可為 0°–360° 連續任意值，而不只是二元正負號 (±)",
          "沒有晶胞",
          "沒有原子",
          "布拉格定律失效"
        ],
        "ans": 0,
        "exp": "非中心對稱晶體的結構因子為一般複數，需精確求出連續相角。",
        "sec": "3.3"
      },
      {
        "q": "34. 直接法 (Direct Methods) 所使用的「歸一化結構因子 E(hkl)」有何用途？",
        "opts": [
          "除去原子散射因子隨角度衰減與熱運動因子 B，等效於銳利的點原子散射",
          "光子能量 (keV)",
          "偵測器雜訊",
          "吸收因子"
        ],
        "ans": 0,
        "exp": "歸一化 E 值消除了熱模糊與電子雲體積效應，凸顯三元組相位機率關係。",
        "sec": "3.3"
      },
      {
        "q": "35. 直接法基礎「賽爾方程式 (Sayre Equation)」描述何種數學關係？",
        "opts": [
          "對於等原子離散密度，F(h) 正比於結構因子的褶積 Σ_k F(k) F(h − k)",
          "nλ = 2d sinθ",
          "V = abc",
          "R_free < 0.05"
        ],
        "ans": 0,
        "exp": "由於 ρ² 與 ρ 峰位相同，傅立葉卷積將不同繞射點的相位連結起來。",
        "sec": "3.3"
      },
      {
        "q": "36. 在帕特森圖 (Patterson Map) 中，最強的最高峰必然出現在哪裡？",
        "opts": [
          "原點 (0, 0, 0)，高度正比於 Σ Z_j²",
          "(1/2, 1/2, 1/2)",
          "(1/4, 1/4, 1/4)",
          "隨機位置"
        ],
        "ans": 0,
        "exp": "每個原子與自身的零向量 (r_j − r_j = 0) 皆疊加於原點處。",
        "sec": "3.3"
      },
      {
        "q": "37. 當輕原子中存在單一重原子（如 Pt, Z=78）時，為何帕特森重原子法極為有效？",
        "opts": [
          "因帕特森峰高正比於 Z_i × Z_j，Pt–Pt 向量峰遠高於 C–C 峰",
          "因碳不散射",
          "因鉑吸收雜訊",
          "因鉑無相位"
        ],
        "ans": 0,
        "exp": "78² / 6² ≈ 170 倍的強烈對比讓重原子向量在帕特森圖中一眼就能鎖定。",
        "sec": "3.3"
      },
      {
        "q": "38. 帕特森圖中的「哈克截面 (Harker Section)」或哈克線是指什麼？",
        "opts": [
          "對稱等價原子之間連線向量集中出現的特定平面或直線",
          "偵測器死角",
          "冰環",
          "孿晶邊界"
        ],
        "ans": 0,
        "exp": "例如沿 b 軸的 2₁ 螺旋軸會使對稱原子差向量落在 y = 1/2 的哈克截面上，便於直接反推坐標。",
        "sec": "3.3"
      },
      {
        "q": "39. 蛋白質晶體學中的單波長反常散射 (SAD) 與多波長反常散射 (MAD) 有何差別？",
        "opts": [
          "SAD 僅在單一吸收峰波長收測；MAD 則在吸收邊緣附近收測 2–3 個波長（峰、轉折、遠端）",
          "SAD 用中子",
          "MAD 用可見光",
          "兩者皆不需反常散射原子"
        ],
        "ans": 0,
        "exp": "現代高通量與低雜訊偵測器讓單波長 SAD 成為兼顧低輻射損傷的主流解相位法。",
        "sec": "3.3"
      },
      {
        "q": "40. 現代小分子結構求解常用的「電荷翻轉法 (Charge Flipping，如 SUPERFLIP)」其核心原理為何？",
        "opts": [
          "在實空間與倒易空間交替疊代，將負值電子密度翻轉為正值以逐步收斂出正確相位",
          "把晶體倒過來放",
          "測偵測器電荷",
          "算晶粒大小"
        ],
        "ans": 0,
        "exp": "電荷翻轉法毋需預設空間群對稱，極適合複雜無機物與調制結構。",
        "sec": "3.3"
      },
      {
        "q": "41. 以 SHELXL 對 F² 進行全矩陣最小平方精修時，目標函式為何？",
        "opts": [
          "極小化加權殘差平方和 Σ w(F_o² − F_c²)²（可完整保留微弱或負強度資料）",
          "最大化 R₁",
          "刪除重原子",
          "將相位歸零"
        ],
        "ans": 0,
        "exp": "對 F² 精修毋需丟棄因雜訊偏負的弱繞射點，統計上更無偏誤。",
        "sec": "3.3"
      },
      {
        "q": "42. 晶體學最常用的殘差因子（可信度因子）R₁ 的定義公式為何？",
        "opts": [
          "R₁ = Σ ||F_o| − |F_c|| / Σ |F_o|",
          "R₁ = Σ |F_o| / Σ |F_c|",
          "R₁ = F_o² − F_c²",
          "R₁ = 1 − λ"
        ],
        "ans": 0,
        "exp": "R₁ 衡量實測振幅 |F_o| 與模型計算振幅 |F_c| 之間的平均相對偏差。",
        "sec": "3.3"
      },
      {
        "q": "43. 一份品質良好且權重設定合理的小分子晶體結構精修，其擬合優度 (GooF, S) 應趨近於多少？",
        "opts": [
          "約 0.01",
          "約 1.0",
          "約 10.0",
          "約 100"
        ],
        "ans": 1,
        "exp": "S ≈ 1.0 代表誤差權重與實驗實際統計偏差相吻合。",
        "sec": "3.3"
      },
      {
        "q": "44. 在蛋白質結構精修中，若 R_free 與 R_work 差距過大（> 0.07–0.10），通常警示什麼問題？",
        "opts": [
          "模型過度擬合 (Overfitting) 或對雜訊誤建模",
          "模型完美無缺",
          "水分子太少",
          "對稱性太高"
        ],
        "ans": 0,
        "exp": "健康的蛋白質模型通常保持 R_free − R_work ≤ 0.04–0.05。",
        "sec": "3.3"
      },
      {
        "q": "45. 現代蛋白質數據處理指標「CC₁/₂」量測的是什麼？",
        "opts": [
          "隨機拆分兩半數據集之間的皮爾森相關係數，用來客觀決定高解析度截斷",
          "碳碳鍵長",
          "晶胞體積",
          "冷凍溫度"
        ],
        "ans": 0,
        "exp": "CC₁/₂ 能有效挽救高解析度處微弱但仍具真實訊號的繞射數據。",
        "sec": "3.4"
      },
      {
        "q": "46. 蛋白質晶體結構驗證中的「拉氏圖 (Ramachandran Plot)」主要檢查什麼？",
        "opts": [
          "胜肽主鏈二面角 (φ, ψ) 是否落在立體允許的合理構象區域",
          "偵測器雜訊",
          "X 光波長",
          "孿晶"
        ],
        "ans": 0,
        "exp": "高品質蛋白結構通常有 >95% 胺基酸落於最有利區域且離群值 <0.5%。",
        "sec": "3.4"
      },
      {
        "q": "47. 在 IUCr checkCIF 驗證報告中，「Level A Alert」代表什麼？",
        "opts": [
          "嚴重數據或模型問題，發表前必須修正或提出極具說服力的書面說明",
          "恭賀通過",
          "字型警告",
          "配色建議"
        ],
        "ans": 0,
        "exp": "國際期刊要求上傳 CCDC 前應消除或妥善解釋所有 Level A 與 Level B 警報。",
        "sec": "3.4"
      },
      {
        "q": "48. 在差值電子密度圖 (Δρ = F_o − F_c) 中，出現明顯的正峰值 (+4 e/Å³) 通常代表什麼？",
        "opts": [
          "該處遺漏原子，或指認的元素過輕（電子數少於真實原子）",
          "多放了不存在的原子",
          "精修完美",
          "波長設錯"
        ],
        "ans": 0,
        "exp": "正殘峰代表「缺少電子」，負殘洞代表「放了過多電子」。",
        "sec": "3.3"
      },
      {
        "q": "49. 若精修時誤將氮原子 (N, Z=7) 當成碳原子 (C, Z=6)，該原子的熱位移參數 U_iso 會出現何種異常？",
        "opts": [
          "異常偏小（試圖壓縮電子雲以提高中心峰密度）",
          "異常偏大",
          "變成負無窮大",
          "毫無變化"
        ],
        "ans": 0,
        "exp": "指認元素太輕 → U_iso 異常偏小；指認太重 → U_iso 異常偏大。",
        "sec": "3.3"
      },
      {
        "q": "50. 當手性單晶的絕對組態模型「完全正確」時，Flack 參數 x 應趨近於多少？",
        "opts": [
          "x ≈ 0.0（且標準誤差小）",
          "x ≈ 1.0",
          "x ≈ 0.5",
          "x ≈ 10.0"
        ],
        "ans": 0,
        "exp": "x ≈ 0 代表絕對構型正確；x ≈ 1 應將結構反演；x ≈ 0.5 則顯示可能為反演孿晶。",
        "sec": "3.3"
      },
      {
        "q": "51. 手性晶體精修得到的 Flack 參數若約為 x ≈ 0.50，常暗示什麼現象？",
        "opts": [
          "反演孿晶（左右手晶域約各占 50%）",
          "純單一對映體",
          "不含原子",
          "立方對稱"
        ],
        "ans": 0,
        "exp": "50:50 反演孿晶會使 Bijvoet 強度差平均歸零，x 趨近 0.5。",
        "sec": "3.3"
      },
      {
        "q": "52. 在「全對稱孿晶 (Merohedral Twinning)」中，兩個孿晶域的倒易點陣呈現什麼幾何關係？",
        "opts": [
          "格點完全精準重合（看起來像單一斑點）",
          "傾斜 45°",
          "形成連續圓環",
          "完全不可見"
        ],
        "ans": 0,
        "exp": "全對稱孿晶斑點完全重疊，觀測強度為 I_obs = (1−α)I₁ + αI₂，常讓 R 因子卡關。",
        "sec": "3.5"
      },
      {
        "q": "53. 針對晶域僅部分重合的「非全對稱孿晶」，SHELXL 使用哪一種反射檔格式精修？",
        "opts": [
          "HKLF 5",
          "僅 PDB",
          "JPG",
          "TXT"
        ],
        "ans": 0,
        "exp": "HKLF 5 格式會在每筆繞射資料中標註貢獻該強度的晶域編號。",
        "sec": "3.5"
      },
      {
        "q": "54. 兩晶域孿晶的孿晶分率參數 BASF (α) 其物理範圍為何？",
        "opts": [
          "0 ≤ α ≤ 0.5",
          "0 ≤ α ≤ 10",
          "−1 ≤ α ≤ 1",
          "1 ≤ α ≤ 2"
        ],
        "ans": 0,
        "exp": "α = 0 表示無孿晶；α = 0.5 表示兩晶域等量共生。",
        "sec": "3.5"
      },
      {
        "q": "55. 歸一化強度統計值 ⟨|E² − 1|⟩ ≈ 0.968 與 ≈ 0.736 分別對應什麼對稱性？",
        "opts": [
          "0.968 為中心對稱；0.736 為非中心對稱（更低則常暗示存在孿晶！）",
          "氣體 vs. 液體",
          "波長指標",
          "溫度指標"
        ],
        "ans": 0,
        "exp": "未處理的孿晶會使強度分布變窄，⟨|E² − 1|⟩ 明顯低於理論值。",
        "sec": "3.5"
      },
      {
        "q": "56. 在調制結構中，繞射向量寫為 G = ha* + kb* + lc* + mq，則 m ≠ 0 的繞射點稱為何？",
        "opts": [
          "衛星峰 (Satellite Reflections)",
          "冰環",
          "擋板陰影",
          "粉末線"
        ],
        "ans": 0,
        "exp": "原子位移或佔據率週期調制會在主峰 (m=0) 兩側衍生較弱的衛星峰。",
        "sec": "3.4"
      },
      {
        "q": "57. 「公度調制 (Commensurate)」與「非公度調制 (Incommensurate)」的本質差異為何？",
        "opts": [
          "公度 q 為有理數（形成有限倍數超晶胞）；非公度 q 為無理數（三維非週期，需 (3+1)D 超空間群描述）",
          "公度沒有原子",
          "非公度必為液體",
          "兩者完全相同"
        ],
        "ans": 0,
        "exp": "無理數調制波永遠不會與主晶格精準重合，但仍具銳利離散繞射。",
        "sec": "3.5"
      },
      {
        "q": "58. 要恢復一維非公度調制晶體的完整平移週期性，需要將其嵌入幾維空間？",
        "opts": [
          "(3+1) 維超空間 (Superspace)",
          "2 維平面",
          "1 維直線",
          "10 維"
        ],
        "ans": 0,
        "exp": "加入一個額外的內部相位維度即可讓非公度結構在 (3+1) 維中嚴格週期化。",
        "sec": "3.5"
      },
      {
        "q": "59. 高壓金剛石對頂砧 (DAC) 的金屬墊片孔中，除了晶體還須填入什麼以維持靜水壓？",
        "opts": [
          "傳壓介質（如氦、氖或 4:1 甲醇–乙醇混合液）",
          "乾沙",
          "鉛粒",
          "純空氣"
        ],
        "ans": 0,
        "exp": "靜水壓介質可防止單軸剪應力壓碎脆弱的單晶樣品。",
        "sec": "2.5"
      },
      {
        "q": "60. 高壓金剛石對頂砧 (DAC) 實驗中，通常如何臨場精確標定內部壓力 P (GPa)？",
        "opts": [
          "量測紅寶石 R₁ 螢光光譜紅移（Mao 1986 公式）",
          "使用水銀溫度計",
          "聽金屬聲音",
          "秤重"
        ],
        "ans": 0,
        "exp": "微量紅寶石球的 R₁ 螢光峰隨壓力增加呈規律紅移，公式為 (1904/7.665)[(λ/694.25)^7.665−1]。",
        "sec": "3.3"
      },
      {
        "q": "61. 在常壓室溫下，紅寶石 R₁ 螢光標定線的基準波長 λ₀ 約為多少？",
        "opts": [
          "400.0 nm",
          "532.0 nm",
          "694.25 nm",
          "1064 nm"
        ],
        "ans": 2,
        "exp": "常壓基準波長約 694.25 nm，加壓後初斜率約為 +0.365 nm/GPa。",
        "sec": "3.3"
      },
      {
        "q": "62. 為何高壓 DAC 單晶繞射實驗極度偏好高能同步輻射 X 射線（≥20–40 keV）？",
        "opts": [
          "波長更短可將更多繞射點壓縮進有限的 DAC 金屬視窗張角內，大幅提高資料完整度",
          "加熱紅寶石",
          "溶解鑽石",
          "消除布拉格峰"
        ],
        "ans": 0,
        "exp": "DAC 本體會遮擋大角度繞射，高能短波長能把完整倒易空間塞進狹窄開口。",
        "sec": "3.4"
      },
      {
        "q": "63. 光激晶體學中的「光差值電子密度圖 (Photodifference Map)」是指什麼？",
        "opts": [
          "以 Δρ = F_light − F_dark 合成的電子密度圖，直接突顯光激發亞穩態的原子位移",
          "實驗室照片",
          "暗電流圖",
          "玻璃光譜"
        ],
        "ans": 0,
        "exp": "亮暗態相減可消去未變動的骨架，精準捕捉 5–100% 轉換率的光異構態。",
        "sec": "3.2"
      },
      {
        "q": "64. 在時間解析幫浦–探測晶體學中，「幫浦–探測時間延遲（Pump–Probe Time Delay）Δt」代表何種物理量？",
        "opts": [
          "樣品總曝光小時數",
          "觸發反應之光學幫浦脈衝（t = 0）與隨後執行繞射之 X 射線探測脈衝之間的時間間隔",
          "晶體由 300 K 降至 100 K 所需冷卻時間",
          "偵測器兩次掃描間之讀取死時間"
        ],
        "ans": 1,
        "exp": "藉由序列設定不同的幫浦–探測時間延遲 Δt（從 XFEL 飛秒至同步輻射毫秒），即可連續重建化學反應與催化過程中的瞬態中間體結構。",
        "sec": "2.5"
      },
      {
        "q": "65. XFEL 晶體學中的縮寫「SFX」代表什麼？",
        "opts": [
          "序列飛秒晶體學 (Serial Femtosecond Crystallography)",
          "單頻 X 射線",
          "靜態快速 X 光",
          "標準傅立葉擴充"
        ],
        "ans": 0,
        "exp": "SFX 利用飛秒脈衝連續照射微晶流，於輻射損傷前完成繞射。",
        "sec": "3.2"
      },
      {
        "q": "66. 為何序列晶體學 (SFX / SSX) 必須指標化並合併成千上萬張獨立的靜態快照影像？",
        "opts": [
          "因每顆隨機取向微晶在飛離或破壞前僅能記錄單一切面的部分繞射點",
          "為了浪費硬碟空間",
          "為了改變波長",
          "因單張沒有斑點"
        ],
        "ans": 0,
        "exp": "彙整大量隨機取向的部分繞射強度後，才能還原完整且高冗餘的三維倒易空間。",
        "sec": "3.4"
      },
      {
        "q": "67. 什麼是「微晶電子繞射 (MicroED)」？",
        "opts": [
          "利用冷凍穿透式電鏡電子束對次微米奈米晶體收集三維單晶繞射數據",
          "光學顯微鏡",
          "粉末拉曼",
          "紅外加熱"
        ],
        "ans": 0,
        "exp": "電子與物質交互作用比 X 光強數萬倍，能解析連同步輻射都嫌太小的奈米晶體。",
        "sec": "3.3"
      },
      {
        "q": "68. 單顆粒冷凍電子顯微鏡 (Cryo-EM) 與 X 射線晶體學最本質的差異為何？",
        "opts": [
          "Cryo-EM 不需培養晶體且直接成像保留了相位資訊",
          "Cryo-EM 使用可見光",
          "只適用於食鹽",
          "需要巨型單晶"
        ],
        "ans": 0,
        "exp": "電子透鏡可直接成實空間影像而不遺失相位，極適合大型難以結晶的蛋白質複合體。",
        "sec": "3.3"
      },
      {
        "q": "69. 當微米聚焦 X 射線束橫向連續掃描彎曲之柔性晶體（外弧凸面 → 中性軸 → 內弧凹面）時，晶胞會因彎曲與帕松效應產生何種連續變形？",
        "opts": [
          "整個寬度內晶胞皆完全剛性不變",
          "外弧凸面沿彎曲方向拉長且橫向收縮；內弧凹面沿彎曲方向壓縮且橫向膨脹",
          "內外兩側沿三軸均產生相同之伸長量",
          "晶體立即轉變為非晶態玻璃"
        ],
        "ans": 1,
        "exp": "彈性彎曲在橫截面上建立連續應變梯度：外弧凸面受拉應力（+Δb，橫向帕松收縮 −Δa），經中性軸（應變為零）平滑過渡至內弧凹面受壓應力（−Δb，橫向帕松膨脹 +Δa）。",
        "sec": "2.5"
      },
      {
        "q": "70. 蛋白質 X 射線晶體學中的「輻射損傷」通常會造成什麼微觀後果？",
        "opts": [
          "光電子產生自由基，切斷雙硫鍵、使酸性胺基酸脫羧並讓高解析度斑點衰減",
          "偵測器加熱",
          "蛋白變鑽石",
          "波長改變"
        ],
        "ans": 0,
        "exp": "100 K 急凍可減緩自由基擴散，而飛秒 XFEL 則能在損傷發生前搶先完成繞射。",
        "sec": "3.4"
      },
      {
        "q": "71. 德拜-沃勒溫度因子 B 與原子各向同性均方位移 ⟨u²⟩ (= U_iso) 的換算公式為何？",
        "opts": [
          "B = 8π² ⟨u²⟩",
          "B = ⟨u²⟩",
          "B = 2π ⟨u²⟩",
          "B = 1 / ⟨u²⟩"
        ],
        "ans": 0,
        "exp": "B = 8π² U_iso，例如小分子中 U_iso = 0.025 Å² 約對應 B ≈ 2.0 Å²。",
        "sec": "1.1"
      },
      {
        "q": "72. 計入「反常散射效應」後的複數原子散射因子應寫為何種形式？",
        "opts": [
          "f(θ, λ) = f₀(θ) + f′(λ) + i f″(λ)",
          "f = Z + 1",
          "f = B × λ",
          "f = sinθ"
        ],
        "ans": 0,
        "exp": "吸收邊緣附近的實部修正 f′ 與虛部 f″ 會破壞弗里德爾定律。",
        "sec": "3.3"
      },
      {
        "q": "73. 電子密度圖中重原子周圍出現的「截斷波紋 (Series Termination Ripples)」起因為何？",
        "opts": [
          "傅立葉級數合成在有限解析度 h_max 處截斷所造成的振盪偽影",
          "孿晶",
          "吸收",
          "雷射故障"
        ],
        "ans": 0,
        "exp": "提高實驗解析度（增加 h_max）即可大幅抑制截斷波紋並使原子峰更銳利。",
        "sec": "3.5"
      },
      {
        "q": "74. 蛋白質解相位中的「密度修正（如溶劑平坦化 Solvent Flattening）」原理為何？",
        "opts": [
          "將無序溶劑區電子密度設為平坦常數再反傅立葉變換，反覆改善嘈雜的初始相位",
          "刪除蛋白質",
          "冷卻晶體",
          "改變空間群"
        ],
        "ans": 0,
        "exp": "利用物理先驗限制（溶劑區密度均勻、蛋白質區非負）可顯著提升相位品質。",
        "sec": "3.3"
      },
      {
        "q": "75. 蛋白質晶胞中的「非晶體學對稱性 (NCS)」是指什麼？",
        "opts": [
          "不對稱單位內多個相同蛋白質次單元之間的局部對稱關係（如雙體局部二重軸）",
          "五重晶格",
          "孿晶律",
          "冰環"
        ],
        "ans": 0,
        "exp": "NCS 僅成立於局部蛋白質分子間，可用於密度平均修正以大幅提高電子密度清晰度。",
        "sec": "3.4"
      },
      {
        "q": "76. 發表小分子結構上傳 CCDC 前，為何務必執行「PLATON / ADDSYM」檢查？",
        "opts": [
          "偵測是否遺漏更高對稱性或反演中心（避免空間群降級誤判）",
          "測熔點",
          "養大晶體",
          "產出拉曼光譜"
        ],
        "ans": 0,
        "exp": "ADDSYM 能有效捕捉誤把 C2/c 解成 Cc 或把中心對稱誤解為非中心對稱的錯誤。",
        "sec": "3.4"
      },
      {
        "q": "77. 「PLATON / SQUEEZE」（或 Olex2 溶劑遮罩）工具主要用於處理什麼問題？",
        "opts": [
          "大型孔洞內高度無序、無法逐一建立離散原子的溶劑電子密度",
          "硬質鑽石",
          "空間群判斷",
          "絕對組態"
        ],
        "ans": 0,
        "exp": "SQUEEZE 以遮罩法扣除孔洞中無序溶劑的貢獻，必須於 CIF 中完整記錄說明。",
        "sec": "3.4"
      },
      {
        "q": "78. 小分子精修中處理氫原子的「騎乘模型 (Riding Model)」是什麼意思？",
        "opts": [
          "將氫原子放置於理想幾何位置，並綁定隨所連接母原子同步移動",
          "完全刪除氫原子",
          "讓氫原子自由飄移",
          "以鐵取代氫"
        ],
        "ans": 0,
        "exp": "因氫原子僅含 1 個電子，X 光訊號極弱，騎乘模型可維持合理的鍵長與鍵角幾何。",
        "sec": "3.3"
      },
      {
        "q": "79. 無機晶體學中常使用的「鍵價和 (Bond Valence Sum, BVS)」計算可用來驗證什麼？",
        "opts": [
          "由實測鍵長推算並檢驗陽/陰離子的氧化態（如 Fe²⁺ vs. Fe³⁺）",
          "測晶胞體積",
          "算 R_free",
          "算孿晶域數"
        ],
        "ans": 0,
        "exp": "BVS 是驗證過渡金屬價態與判定氧/氫氧根質子化狀態的利器。",
        "sec": "3.3"
      },
      {
        "q": "80. 全散射技術中的「對分佈函數 (Pair Distribution Function, PDF, G(r))」是什麼？",
        "opts": [
          "同時對布拉格峰與漫散射做傅立葉變換，獲得材料實空間原子間距分佈（適用奈米晶與非晶態）",
          "PDF 文件檔",
          "粉末過濾器",
          "空間群表"
        ],
        "ans": 0,
        "exp": "PDF 突破長程週期限制，能精準解析非晶體、奈米顆粒與局部無序結構。",
        "sec": "3.2"
      },
      {
        "q": "81. 「結構擴展法（Structure Expansion）」如何從頭或由部分資訊還原未知晶體結構之相位？",
        "opts": [
          "將所有結構因子振幅強制歸零",
          "自微小局部片段（如重原子子結構）出發，反覆疊代計算 2Fo − Fc／Δρ 圖並結合密度修飾，逐步補齊新浮現的原子",
          "將晶體加熱至熔點以上",
          "捨棄所有高解析度繞射點"
        ],
        "ans": 1,
        "exp": "結構擴展法從初始局部核心模型出發，透過反覆計算差值電子密度圖與溶劑平坦化／密度修飾，逐步擴展並收斂至完整結構。",
        "sec": "3.3"
      },
      {
        "q": "82. 深度學習解相位方法 PhAI（Larsen, Rekis & Madsen, Science 2024）為晶體學帶來何項突破？",
        "opts": [
          "完全取代 X 射線繞射實驗",
          "以百萬級晶體結構訓練神經網路，直接由實測繞射振幅 |F(hkl)| 預測相位角 φ(hkl)",
          "以磁鐵完全取代測角儀",
          "自動將粉末轉化為大型單晶"
        ],
        "ans": 1,
        "exp": "PhAI 證實經大量晶體結構訓練之神經網路能直接從繞射振幅推斷相位，在稀疏或傳統方法困難的數據上亦具強大求解能力。",
        "sec": "3.3"
      },
      {
        "q": "83. 蛋白質晶體學中的「PDB ID」（如 1CRN、4HHB）是指什麼？",
        "opts": [
          "全球 wwPDB 資料庫中用來唯一識別每筆生物大分子結構的 4 碼代碼",
          "偵測器序號",
          "空間群",
          "能量值"
        ],
        "ans": 0,
        "exp": "每個發表的蛋白質/核酸結構皆有專屬 PDB ID，供全球研究者免費下載檢視。",
        "sec": "2.7"
      },
      {
        "q": "84. 若將 X 射線能量由 Cu Kα (8.04 keV) 提升至高能同步輻射 40 keV，埃瓦爾德球半徑會如何變化？",
        "opts": [
          "擴大約 5 倍（0.65 Å⁻¹ → 3.23 Å⁻¹），球面變得更平坦且涵蓋極大倒易空間",
          "縮小歸零",
          "維持不變",
          "變為負值"
        ],
        "ans": 0,
        "exp": "埃瓦爾德球半徑 1/λ 正比於能量 E，能量高 5 倍則球半徑大 5 倍、極限解析度細 5 倍。",
        "sec": "3.1"
      },
      {
        "q": "85. 使用 50 keV 高能同步輻射 X 射線時，理論上的極限晶面間距 d_min (sinθ ≤ 1) 約為何？",
        "opts": [
          "約 0.124 Å",
          "約 0.77 Å",
          "約 1.54 Å",
          "約 5.0 Å"
        ],
        "ans": 0,
        "exp": "λ = 12.3984 / 50 ≈ 0.248 Å，故 d_min = λ / 2 ≈ 0.124 Å。",
        "sec": "2.5"
      },
      {
        "q": "86. 使用 5 keV 軟 X 射線 (λ ≈ 2.48 Å) 時，理論上可達之最小晶面間距 d_min 約為何？",
        "opts": [
          "d_min ≈ 1.24 Å",
          "d_min ≈ 0.12 Å",
          "d_min ≈ 0.50 Å",
          "d_min ≈ 5.0 Å"
        ],
        "ans": 0,
        "exp": "d_min = λ / 2 = 2.48 / 2 ≈ 1.24 Å。",
        "sec": "2.3"
      },
      {
        "q": "87. 在六方設定的紅寶石 (α-Al₂O₃, R3̄c) 中，為何 (003) 系統性消光而 (006) 卻強烈出現？",
        "opts": [
          "兩者皆符合 R 帶心 (l=3n)，但 c 滑移面進一步要求 (h0l): l=2n，因而消去了 (003)！",
          "紅寶石不含鋁",
          "只允許奇數 l",
          "紅寶石是非晶質"
        ],
        "ans": 0,
        "exp": "R 帶心 (l=3n) 與 c 滑移面 (l=2n) 共同決定沿 (00l) 僅允許 l = 6n 出現。",
        "sec": "2.2"
      },
      {
        "q": "88. 在蛋白質最常見的 P2₁2₁2₁ 空間群中，會出現哪些軸向系統消光？",
        "opts": [
          "h00 (h 奇數)、0k0 (k 奇數) 與 00l (l 奇數) 皆消光",
          "所有 h+k+l 奇數消光",
          "完全無消光",
          "僅 (111) 消光"
        ],
        "ans": 0,
        "exp": "三條互相垂直的 2₁ 螺旋軸分別在三條軸向繞射線上消去所有奇數指標。",
        "sec": "2.2"
      },
      {
        "q": "89. 對於單一元素體心立方晶體（如 α-Fe），其結構因子 F(111) 為何？",
        "opts": [
          "0（系統消光）",
          "2 f_Fe",
          "4 f_Fe",
          "f_Fe"
        ],
        "ans": 0,
        "exp": "h + k + l = 3 為奇數，因此 1 + (−1)³ = 0，完全相消。",
        "sec": "1.2"
      },
      {
        "q": "90. 對於面心立方金屬（如銅 Cu），哪一個是繞射角 2θ 最小的允許繞射峰？",
        "opts": [
          "(100)",
          "(110)",
          "(111)",
          "(200)"
        ],
        "ans": 2,
        "exp": "(100) 與 (110) 奇偶混雜皆消光，(111) 全奇且 d 值最大、繞射角 2θ 最小。",
        "sec": "2.3"
      },
      {
        "q": "91. 電子密度 ρ(x,y,z) 與帕特森函數 P(u,v,w) 之間是什麼數學關係？",
        "opts": [
          "P(u,v,w) 為電子密度 ρ(x,y,z) 的自相關函數（自我摺積）",
          "P = 1/ρ",
          "P = dρ/dx",
          "P = ρ²"
        ],
        "ans": 0,
        "exp": "依據卷積定理，對 |F|² = F·F* 做逆傅立葉變換即得電子密度之自我摺積。",
        "sec": "3.3"
      },
      {
        "q": "92. 描述「單一自由電子」彈性散射 X 射線振幅的基礎物理機制稱為何？",
        "opts": [
          "湯姆森散射 (Thomson Scattering)",
          "司乃耳定律",
          "歐姆定律",
          "理想氣體方程式"
        ],
        "ans": 0,
        "exp": "原子散射因子 f(j) 即是原子電子雲相對於單一自由電子湯姆森散射的倍數。",
        "sec": "3.2"
      },
      {
        "q": "93. X 射線繞射實驗中的「康普頓散射 (Compton Scattering)」對繞射圖譜有什麼影響？",
        "opts": [
          "屬非彈性非相干散射，光子損失能量並只貢獻寬廣的背景雜訊",
          "形成銳利布拉格峰",
          "共振磁散射",
          "零角穿透"
        ],
        "ans": 0,
        "exp": "康普頓散射波長變長且相位不相干，只會墊高背景而不會產生布拉格峰。",
        "sec": "2.6"
      },
      {
        "q": "94. 為何能針對任意元素進行反常散射 (SAD/MAD) 實驗主要仰賴同步輻射光源？",
        "opts": [
          "因同步輻射能量連續可調，能精準對齊目標元素的吸收邊緣能量",
          "實驗室沒電",
          "銅靶能對齊所有元素",
          "同步輻射發出中子"
        ],
        "ans": 0,
        "exp": "同步輻射可精確調諧波長跨越特定原子（如 Se、Fe、Zn）的吸收邊緣。",
        "sec": "3.3"
      },
      {
        "q": "95. 一個含 Z = 4 個 NaCl（共 4 Na⁺ 與 4 Cl⁻）的晶胞，其零級結構因子 F(000) 為何？",
        "opts": [
          "28",
          "56",
          "112",
          "0"
        ],
        "ans": 2,
        "exp": "F(000) = 晶胞總電子數 = 4 × (10 + 18) = 112（中性計算 4×(11+17)=112）。",
        "sec": "3.2"
      },
      {
        "q": "96. 從實驗物理角度來看，造成「相位問題」的根本原因為何？",
        "opts": [
          "X 射線頻率高達 ~10¹⁸ Hz，偵測器只能量測時間平均強度 I ∝ |F|²，平方時相位遺失",
          "X 射線沒波長",
          "晶體吸收相位",
          "重力扭曲相位"
        ],
        "ans": 0,
        "exp": "複數波幅取絕對值平方後，相位因子 e^{iφ} 資訊完全消失。",
        "sec": "3.3"
      },
      {
        "q": "97. 若以 100%「真實相位 φ(hkl)」搭配「所有振幅強設為 1」進行傅立葉合成，結果會如何？",
        "opts": [
          "原子峰仍準確出現在真實位置附近（相位主導效應！）",
          "完全隨機雜訊",
          "原子全消失",
          "只在 x=0 出現一峰"
        ],
        "ans": 0,
        "exp": "相位主導原子峰的位置資訊，這正是解相位成為晶體學核心的原因。",
        "sec": "3.3"
      },
      {
        "q": "98. 粉末 XRD 解結構常使用的「實空間法（如模擬退火 Simulated Annealing）」如何運作？",
        "opts": [
          "直接在晶胞內移動與旋轉已知分子構型，比對並最佳化擬合實測粉末強度",
          "更換偵測器",
          "冷卻樣品",
          "算布拉格定律"
        ],
        "ans": 0,
        "exp": "實空間全域最佳化可繞過粉末峰嚴重重疊的限制，直接求解分子有機晶體。",
        "sec": "2.4"
      },
      {
        "q": "99. 「序列同步輻射晶體學 (SSX)」與「序列飛秒晶體學 (SFX)」的主要區別為何？",
        "opts": [
          "SSX 在同步輻射光源（常搭配微秒/毫秒脈衝或粉紅光）進行；SFX 在自由電子雷射 XFEL（飛秒脈衝）進行",
          "SSX 用聲波",
          "SFX 用可見光",
          "毫無關聯"
        ],
        "ans": 0,
        "exp": "兩者皆採微晶流收集大量靜態快照，SSX 讓常溫序列晶體學更普及。",
        "sec": "2.5"
      },
      {
        "q": "100. 蛋白質建模常用的「2Fo − Fc」電子密度圖，為何優於單純的 Fo 圖？",
        "opts": [
          "在減弱計算模型 Fc 偏差的同時，兼顧已建模原子與遺漏原子的正電子密度顯示",
          "解析度加倍",
          "移除所有蛋白質",
          "把相位歸零"
        ],
        "ans": 0,
        "exp": "2Fo − Fc 等同於 Fo + (Fo − Fc)，是結構生物學最標準的參考電子密度圖。",
        "sec": "3.3"
      }
    ]
  }
};
})();
