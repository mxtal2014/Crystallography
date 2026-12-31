/* ==========================================================================
   Crystallography — Bilingual Content Store (EN / 繁體中文)
   ========================================================================== */

(function () {
  "use strict";

  const CITE_IUCR_DICT = '<a href="https://dictionary.iucr.org/" target="_blank" rel="noopener noreferrer">IUCr Online Dictionary of Crystallography</a>';
  const CITE_IUCR_PAMP = '<a href="https://www.iucr.org/what-we-do/education/pamphlets" target="_blank" rel="noopener noreferrer">IUCr Teaching Pamphlets</a>';
  const CITE_PDB101 = '<a href="https://pdb101.rcsb.org/learn/guide-to-understanding-pdb-data/contents" target="_blank" rel="noopener noreferrer">RCSB PDB-101 Guide to Understanding PDB Data</a>';
  const CITE_BILBAO = '<a href="https://cryst.ehu.es/" target="_blank" rel="noopener noreferrer">Bilbao Crystallographic Server</a>';
  const CITE_COD = '<a href="https://www.crystallography.net/cod/" target="_blank" rel="noopener noreferrer">Crystallography Open Database (COD)</a>';
  const CITE_CCDC = '<a href="https://www.ccdc.cam.ac.uk/community/education-and-outreach/" target="_blank" rel="noopener noreferrer">CCDC Education &amp; Outreach</a>';

  const STRINGS = {
    en: {
      siteTitle: "Crystallography",
      siteSubtitle: "Beginner to Advanced · Interactive Guide",
      navBeginner: "Beginner",
      navIntermediate: "Intermediate",
      navAdvanced: "Advanced",
      navContact: "Message",
      navCitations: "Citations",
      tocTitle: "Curriculum",
      level1Label: "Level 1 · Beginner",
      level2Label: "Level 2 · Intermediate",
      level3Label: "Level 3 · Advanced",
      resourcesLabel: "Resources",
      ch11Toc: "1.1 What Is a Crystal?",
      nobelToc: "1.1b Nobel Prizes in X-ray Diffraction",
      ch12Toc: "1.2 Crystal Systems & Bravais Lattices",
      ch13Toc: "1.3 Miller Indices & Planes",
      ch21Toc: "2.1 Point Groups & Symmetry",
      ch22Toc: "2.2 Space Groups & Screw/Glide",
      ch23Toc: "2.3 X-rays, Laue & Bragg's Law",
      ch24Toc: "2.4 Sources, Goniometers & Detectors",
      ch25Toc: "2.5 Synchrotron, Mapping & Extreme XRD",
      ch26Toc: "2.6 Neutron & Laue Diffraction",
      ch27Toc: "2.7 Crystallographic Databases",
      ch31Toc: "3.1 Reciprocal Lattice & Ewald Sphere",
      ch32Toc: "3.2 Structure Factor & Fourier Density",
      ch33Toc: "3.3 The Phase Problem & Refinement",
      ch34Toc: "3.4 Errors, Pitfalls & Validation",
      ch35Toc: "3.5 Twinning & Modulated Structures",
      quizToc: "Self-Check Quiz",
      contactToc: "Private Message",
      citationsToc: "Non-Profit Citations & Links",

      heroKicker: "Open Bilingual Scientific Atlas · EN / 繁體中文",
      lblSiteViews: "Views",
      lblUniqueVisitors: "Visitors",
      heroTitle: "Crystallography: From Atomic Lattices to Fourier Phase Reconstruction",
      heroLead: "Explore how symmetry, X-ray diffraction, and Fourier mathematics reveal the 3D atomic architecture of minerals, small molecules, and proteins. Manipulate 3D unit cells, Miller planes, Bragg wavefronts, and the Ewald sphere directly in your browser.",
      heroWelcomeNote: "<strong>About This Website:</strong> This open, bilingual (English / Traditional Chinese) educational reference is designed to cultivate a rigorous intuition for crystallography—from fundamental atomic lattices and symmetry to modern synchrotron, XFEL, and AI-assisted phasing methods—through original exposition and interactive simulations. Should you identify an error, wish to request an additional topic, or offer suggestions for improvement, please <a href=\"#contact-owner\">submit a private message to the editor →</a>.",
      heroStartBtn: "Start from Beginner",
      heroLabBtn: "Jump to Interactive 3D Labs",
      level1Tag: "01 / BEGINNER",
      level2Tag: "02 / INTERMEDIATE",
      level3Tag: "03 / ADVANCED",
      track1Title: "Lattices & Planes",
      track1Desc: "Unit cells, 7 crystal systems, 14 Bravais lattices, and (hkl) Miller indices.",
      track2Title: "Symmetry & Diffraction",
      track2Desc: "32 point groups, 230 space groups, systematic absences, and Bragg's Law.",
      track3Title: "Reciprocal Space & Phases",
      track3Desc: "Ewald sphere, structure factors F(hkl), Fourier electron density, and solving the phase problem.",

      level1BannerTag: "LEVEL 1 · BEGINNER FOUNDATIONS",
      level1BannerTitle: "Real Space: Periodicity, Unit Cells & Crystal Planes",
      level1BannerDesc: "Learn what makes a solid crystalline and how a tiny repeating box defines an entire macroscopic crystal.",
      level2BannerTag: "LEVEL 2 · INTERMEDIATE CORE",
      level2BannerTitle: "Symmetry Groups & X-Ray Diffraction",
      level2BannerDesc: "Discover the strict mathematical rules of crystal symmetry and how X-rays scatter from atomic planes.",
      level3BannerTag: "LEVEL 3 · ADVANCED CRYSTALLOGRAPHY",
      level3BannerTitle: "Reciprocal Space, Structure Factors & The Phase Problem",
      level3BannerDesc: "Connect diffraction spots to 3D electron density via Fourier transforms and understand how crystallographers recover lost phases.",

      ch11Title: "1.1 What Is a Crystal?",
      ch11Body: `
        <p>In everyday life we recognize crystals—quartz, table salt (NaCl), diamond, snowflakes—by their flat, shimmering faces. At the atomic scale, however, the defining property of a <strong>crystal</strong> is <em>long-range periodic order</em>. Unlike glasses or liquids (amorphous solids), where atoms sit at irregular distances, a crystal repeats the same atomic arrangement endlessly in three dimensions.</p>
        <div class="eq-box">Crystal Structure = Bravais Lattice (periodic grid) + Motif / Basis (atoms at each point)</div>
        <h4>Key Concepts for Beginners</h4>
        <ul>
          <li><strong>Lattice:</strong> An infinite, purely mathematical 3D array of points where every point has the exact same surroundings. A lattice vector is written <code>R = n₁a + n₂b + n₃c</code> for integers <code>n₁, n₂, n₃</code>.</li>
          <li><strong>Motif / Basis:</strong> One or more atoms, ions, or entire protein molecules placed identically at every lattice point.</li>
          <li><strong>Unit Cell:</strong> The smallest parallelepiped box defined by basis vectors <strong>a, b, c</strong> and angles <strong>α, β, γ</strong> that tiles all of 3D space by pure translation without gaps or overlaps.</li>
        </ul>
        <div class="callout"><strong>Note on Quasicrystals:</strong> Since 1992, the IUCr defines a crystal more broadly as any solid having an essentially discrete diffraction diagram—encompassing <em>quasicrystals</em> that possess long-range order without translational periodicity.</div>
        <h4>Why Is Crystallography Important?</h4>
        <p>Crystallography is the foundational microscope of modern chemistry, physics, materials science, earth science, and structural biology (accounting for more than <strong>25 Nobel Prizes</strong>). Because atomic structure dictates physical, chemical, and biological properties, crystallography allows us to:</p>
        <ul>
          <li><strong>Design Medicines &amp; Decode Life:</strong> Reveal the 3D active sites of enzymes, viruses, DNA double helix, and ribosomes for structure-based drug discovery.</li>
          <li><strong>Engineer Advanced Materials:</strong> Map atomic pathways in lithium-ion battery cathodes, solar perovskites, semiconductors, metal-organic frameworks (MOFs), and alloys.</li>
          <li><strong>Verify Absolute Molecular Identity:</strong> Provide unambiguous 3D bond lengths, angles, polymorphism, and absolute stereochemistry (chirality) of newly synthesized molecules.</li>
        </ul>
        <div class="cite-inline"><strong>Sources:</strong> Definitions follow the ${CITE_IUCR_DICT} ("Crystal", "Lattice") and ${CITE_IUCR_PAMP}.</div>
      `,
      diagLattice: "Lattice (Pure Translation)",
      diagMotif: "Motif (Basis Atoms)",
      diagCrystal: "Crystal Structure (Unit cell dashed)",
      fig11Caption: `Original interactive SVG schematic illustrating <em>Crystal = Lattice + Motif</em>. Concept aligned with ${CITE_IUCR_DICT}.`,
      lab1aTitle: "States of Matter: Gas, Liquid, Amorphous Solid & Crystalline Solid",
      statesTableHtml: `
        <table class="data-table">
          <thead><tr><th>Property</th><th>Gas</th><th>Liquid</th><th>Solid (Amorphous)</th><th>Solid (Crystalline)</th></tr></thead>
          <tbody>
            <tr><td>Atomic Order</td><td>None (random, rapid motion)</td><td>Short-range only</td><td>Short-range only (frozen disorder)</td><td><strong>Long-range 3D periodic</strong></td></tr>
            <tr><td>Shape &amp; Volume</td><td>Neither fixed</td><td>Fixed volume, variable shape</td><td>Fixed shape &amp; volume</td><td>Fixed shape &amp; volume</td></tr>
            <tr><td>Compressibility / Diffusion</td><td>Very high / very fast</td><td>Low / moderate</td><td>Very low / negligible</td><td>Very low / negligible</td></tr>
            <tr><td>Melting Behavior</td><td>—</td><td>—</td><td>Gradual softening (<em>T<sub>g</sub></em>)</td><td>Sharp melting point (<em>T<sub>m</sub></em>)</td></tr>
            <tr><td>Physical Properties</td><td>Isotropic</td><td>Isotropic</td><td>Usually isotropic</td><td>Often <strong>anisotropic</strong> (direction-dependent)</td></tr>
            <tr><td>X-ray Diffraction</td><td>Continuous drop-off</td><td>Broad diffuse halos</td><td>Broad diffuse humps</td><td><strong>Sharp discrete Bragg spots / rings</strong></td></tr>
          </tbody>
        </table>`,
      lab1bTitle: "Crystal vs. Quasicrystal: Real-Space Order & Diffraction Symmetry",
      qcReadout: "<strong>Key Difference:</strong> A conventional <em>crystal</em> has <strong>translational periodicity</strong> and obeys the Crystallographic Restriction Theorem (only 1, 2, 3, 4, 6-fold rotations). A <em>quasicrystal</em> (discovered by Dan Shechtman, 2011 Nobel Prize) has <strong>long-range orientational order without translational periodicity</strong>—yet still produces sharp, discrete diffraction peaks with forbidden <strong>5-fold / 10-fold</strong> rotational symmetry!",
      nobelTitle: "Nobel Prizes in X-ray Diffraction & Crystallography",
      nobelBody: `
        <p>X-ray diffraction and crystallography underpin more than two dozen Nobel Prizes across Physics, Chemistry, and Physiology or Medicine—from discovering X-rays to decoding DNA, ribosomes, quasicrystals, and AI protein prediction:</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Year</th><th>Field</th><th>Laureate(s)</th><th>Breakthrough Contribution</th></tr></thead>
            <tbody>
              <tr><td><strong>1901</strong></td><td>Physics</td><td>Wilhelm Conrad Röntgen</td><td>Discovery of X-rays</td></tr>
              <tr><td><strong>1914</strong></td><td>Physics</td><td>Max von Laue</td><td>Discovery of X-ray diffraction by crystals</td></tr>
              <tr><td><strong>1915</strong></td><td>Physics</td><td>William Henry Bragg &amp; William Lawrence Bragg</td><td>Analysis of crystal structure via X-rays (Bragg's Law)</td></tr>
              <tr><td><strong>1936</strong></td><td>Chemistry</td><td>Peter Debye</td><td>Molecular structures via dipole moments &amp; X-ray/electron diffraction in gases</td></tr>
              <tr><td><strong>1962</strong></td><td>Medicine</td><td>Francis Crick, James Watson &amp; Maurice Wilkins</td><td>DNA double-helix structure (crucial X-ray fiber data incl. Rosalind Franklin)</td></tr>
              <tr><td><strong>1962</strong></td><td>Chemistry</td><td>Max Perutz &amp; John Kendrew</td><td>First 3D structures of globular proteins (hemoglobin &amp; myoglobin)</td></tr>
              <tr><td><strong>1964</strong></td><td>Chemistry</td><td>Dorothy Crowfoot Hodgkin</td><td>X-ray structures of biochemical molecules (penicillin, vitamin B₁₂, insulin)</td></tr>
              <tr><td><strong>1976</strong></td><td>Chemistry</td><td>William N. Lipscomb</td><td>Structure of boranes via X-ray crystallography</td></tr>
              <tr><td><strong>1982</strong></td><td>Chemistry</td><td>Aaron Klug</td><td>Crystallographic electron microscopy &amp; nucleic acid–protein complexes</td></tr>
              <tr><td><strong>1985</strong></td><td>Chemistry</td><td>Herbert A. Hauptman &amp; Jerome Karle</td><td>Direct methods solving the crystallographic phase problem</td></tr>
              <tr><td><strong>1988</strong></td><td>Chemistry</td><td>Johann Deisenhofer, Robert Huber &amp; Hartmut Michel</td><td>3D structure of a photosynthetic reaction centre</td></tr>
              <tr><td><strong>1997</strong></td><td>Chemistry</td><td>Paul D. Boyer, John E. Walker &amp; Jens C. Skou</td><td>Mechanism of ATP synthesis (F₁-ATPase crystal structure by Walker)</td></tr>
              <tr><td><strong>2003</strong></td><td>Chemistry</td><td>Peter Agre &amp; Roderick MacKinnon</td><td>Membrane channels (K⁺ ion channel X-ray structure by MacKinnon)</td></tr>
              <tr><td><strong>2006</strong></td><td>Chemistry</td><td>Roger D. Kornberg</td><td>Molecular basis of eukaryotic transcription (RNA polymerase II crystals)</td></tr>
              <tr><td><strong>2009</strong></td><td>Chemistry</td><td>Venkatraman Ramakrishnan, Thomas A. Steitz &amp; Ada E. Yonath</td><td>Atomic structure and function of the ribosome</td></tr>
              <tr><td><strong>2011</strong></td><td>Chemistry</td><td>Dan Shechtman</td><td>Discovery of quasicrystals (discrete 5-/10-fold diffraction)</td></tr>
              <tr><td><strong>2012</strong></td><td>Chemistry</td><td>Robert J. Lefkowitz &amp; Brian K. Kobilka</td><td>Studies of G-protein-coupled receptors (GPCR crystal structures)</td></tr>
              <tr><td><strong>2024</strong></td><td>Chemistry</td><td>David Baker, Demis Hassabis &amp; John Jumper</td><td>Computational protein design &amp; AlphaFold prediction (built on wwPDB crystal data)</td></tr>
            </tbody>
          </table>
        </div>
        <div class="cite-inline"><strong>Sources:</strong> <a href="https://www.iucr.org/" target="_blank" rel="noopener noreferrer">International Union of Crystallography (IUCr)</a> &amp; <a href="https://www.nobelprize.org/" target="_blank" rel="noopener noreferrer">NobelPrize.org</a>.</div>
      `,

      ch12Title: "1.2 The 7 Crystal Systems & 14 Bravais Lattices",
      ch12Body: `
        <p>Every 3D unit cell is characterized by six lattice parameters: three edge lengths (<strong>a, b, c</strong>) and three interaxial angles (<strong>α</strong> between b–c, <strong>β</strong> between a–c, and <strong>γ</strong> between a–b). Depending on the minimum rotational symmetry present in the crystal, all crystals fall into <strong>7 Crystal Systems</strong>.</p>
        <p>In 1848, Auguste Bravais proved that adding centering points—body-centered (<strong>I</strong>), face-centered (<strong>F</strong>), or base-centered (<strong>C</strong>)—yields exactly <strong>14 distinct Bravais lattices</strong> in 3D space. Other combinations (like face-centered tetragonal) reduce mathematically to one of the 14 standard cells.</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Crystal System</th><th>Axial &amp; Angular Constraints</th><th>Bravais Centerings</th><th>Minimum Symmetry</th></tr></thead>
            <tbody>
              <tr><td>Cubic</td><td>a = b = c; α = β = γ = 90°</td><td>P, I, F</td><td>Four 3-fold axes</td></tr>
              <tr><td>Tetragonal</td><td>a = b ≠ c; α = β = γ = 90°</td><td>P, I</td><td>One 4-fold (or 4̄) axis</td></tr>
              <tr><td>Orthorhombic</td><td>a ≠ b ≠ c; α = β = γ = 90°</td><td>P, I, F, C</td><td>Three ⊥ 2-fold / m</td></tr>
              <tr><td>Hexagonal</td><td>a = b ≠ c; α = β = 90°, γ = 120°</td><td>P</td><td>One 6-fold (or 6̄) axis</td></tr>
              <tr><td>Trigonal</td><td>a = b = c; α = β = γ ≠ 90° (R)</td><td>R (or P in hex)</td><td>One 3-fold axis</td></tr>
              <tr><td>Monoclinic</td><td>a ≠ b ≠ c; α = γ = 90°, β ≠ 90°</td><td>P, C</td><td>One 2-fold axis or m</td></tr>
              <tr><td>Triclinic</td><td>a ≠ b ≠ c; α ≠ β ≠ γ</td><td>P</td><td>1 or 1̄ only</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout"><strong>General Rules for Defining the Unit Cell &amp; Ordering Parameters:</strong>
          <ul>
            <li><strong>Two Golden Rules — Smallest Volume &amp; Highest Symmetry:</strong> Always choose the unit cell with the <strong>highest symmetry</strong> consistent with the lattice (showing all symmetry elements cleanly), and among cells sharing that highest symmetry, choose the one with the <strong>smallest possible volume</strong>. <em>Note:</em> A centered conventional cell (<em>I, F, C, R<sub>hex</sub></em>) has 2–4× the volume of a primitive cell, yet is preferred because it displays the full lattice symmetry and simpler 90°/120° axes!</li>
            <li><strong>Right-handed axes:</strong> Basis vectors <strong>a, b, c</strong> follow the right-hand rule (<strong>a × b · c &gt; 0</strong>), with interaxial angles ordered opposite their axes: <strong>α</strong> (b–c), <strong>β</strong> (a–c), <strong>γ</strong> (a–b).</li>
            <li><strong>Standard parameter order:</strong> Always choose the smallest cell reflecting the highest lattice symmetry. In <em>Triclinic</em> (Niggli reduced cell): <code>a ≤ b ≤ c</code> with all angles either acute or obtuse (Type I/II). In <em>Monoclinic</em>: unique symmetry axis is <strong>b</strong> (<code>α = γ = 90°, β ≥ 90°</code>). In <em>Orthorhombic</em>: non-standard cells are often sorted <code>a &lt; b &lt; c</code> unless space-group symmetry fixes the axis order (e.g., <code>Pna2₁</code> places 2₁ along <strong>c</strong>). In <em>Tetragonal/Hexagonal</em>: unique 4- or 6-fold axis is always <strong>c</strong> (<code>a = b ≠ c</code>).</li>
          </ul>
        </div>
        <div class="callout"><strong>Trigonal (R) vs. Hexagonal (H) Relationship (Explore in Lab 1.2!):</strong> A rhombohedral lattice has <code>aᵣ = bᵣ = cᵣ, αᵣ = βᵣ = γᵣ ≠ 90°</code> (<code>Z = 1</code>). Because working with 90°/120° axes is much easier, crystallographers routinely convert it into a <strong>triple hexagonal cell (H, obverse setting)</strong> with <code>Z = 3</code> (additional centering points at <code>(2/3, 1/3, 1/3)</code> and <code>(1/3, 2/3, 2/3)</code>):
          <br><code>aₕ = 2 aᵣ sin(αᵣ / 2)</code>, &nbsp; <code>cₕ = aᵣ √[3(1 + 2 cos αᵣ)]</code>, &nbsp; <code>Vₕ = 3 Vᵣ</code>.
          <br>Conversely: <code>aᵣ = (1/3)√(3aₕ² + cₕ²)</code>, &nbsp; <code>cos αᵣ = (cₕ² − 1.5aₕ²) / (cₕ² + 3aₕ²)</code>.
        </div>
      `,

      lab1Title: "3D Crystal System, Bravais Lattice & Trigonal/Hexagonal Converter",
      lblTrigonalSetting: "Trigonal Axes Setting (R ↔ H)",
      optTrigRH: "R ↔ H 3D Nested Transition (Same Lattice: 1V ↔ 3V)",
      optTrigR: "Rhombohedral Primitive (R) — aᵣ, αᵣ (1V, Z=1)",
      optTrigH: "Hexagonal Triple Cell (H, obverse) — aₕ, cₕ (3V, Z=3)",
      lblRhBlend: "R ↔ H Framing Transition",
      btnAnimRh: "Animate R ↔ H Transition",
      rhLegR: "Rhombohedral Primitive (R, 1V, Z=1)",
      rhLegH: "Hexagonal Triple (H, obverse, 3V, Z=3)",
      rhLegInt: "2 Internal Points",
      lblTrigToHex: "Equivalent Hexagonal Triple Cell (H)",
      lblHexToTrig: "Equivalent Rhombohedral Primitive Cell (R)",
      btnResetView: "Reset View",
      labDragHint: "Drag to rotate 3D cell",
      lblCrystalSystem: "Crystal System",
      lblCentering: "Bravais Centering",
      lblSystem: "System",
      lblCellVol: "Cell Volume V",
      lblLatPts: "Lattice Points / Cell (Z)",
      lblConstraints: "Constraints",
      sys_cubic: "Cubic",
      sys_tetragonal: "Tetragonal",
      sys_orthorhombic: "Orthorhombic",
      sys_hexagonal: "Hexagonal",
      sys_trigonal: "Trigonal (Rhombohedral)",
      sys_monoclinic: "Monoclinic",
      sys_triclinic: "Triclinic",
      cen_P: "P — Primitive (1 pt)",
      cen_I: "I — Body-Centered (2 pts)",
      cen_F: "F — Face-Centered (4 pts)",
      cen_C: "C — Base-Centered (2 pts)",
      cen_R: "R — Rhombohedral (1 pt)",
      con_cubic: "a = b = c, α = β = γ = 90°",
      con_tetragonal: "a = b ≠ c, α = β = γ = 90°",
      con_orthorhombic: "a ≠ b ≠ c, α = β = γ = 90°",
      con_hexagonal: "a = b ≠ c, α = β = 90°, γ = 120°",
      con_trigonal: "a = b = c, α = β = γ ≠ 90°",
      con_monoclinic: "a ≠ b ≠ c, α = γ = 90°, β ≠ 90°",
      con_triclinic: "No symmetry constraints",
      lab1Citation: `Reference: Classification of the 7 crystal systems &amp; 14 Bravais lattices per ${CITE_IUCR_DICT} &amp; ${CITE_CCDC}.`,

      ch13Title: "1.3 Miller Indices (hkl) & Crystal Planes",
      ch13Body: `
        <p>Crystals split along flat atomic planes and reflect X-rays off families of parallel planes. To name any plane uniquely, we use <strong>Miller indices <code>(hkl)</code></strong>:</p>
        <ol>
          <li>Find the fractional intercepts <code>(p, q, r)</code> where the plane crosses the crystal axes <strong>a, b, c</strong> (use <code>∞</code> if parallel to an axis).</li>
          <li>Take the reciprocals: <code>(1/p, 1/q, 1/r)</code>. (Since <code>1/∞ = 0</code>, parallel axes yield zero!)</li>
          <li>Clear fractions to obtain the smallest integers <code>(hkl)</code>. Negative intercepts are written with an overbar, e.g., <code>(1<span class="miller-bar">1</span>1)</code>.</li>
        </ol>
        <div class="eq-box">Orthorhombic/Cubic Interplanar Spacing:  1 / d²(hkl) = h²/a² + k²/b² + l²/c²</div>
        <p>Notice the fundamental reciprocal rule: <strong>larger Miller indices mean smaller interplanar spacing <code>d(hkl)</code></strong>—the unit cell is sliced into finer, more closely packed planes.</p>
      `,
      lab2Title: "3D Miller Index (hkl) Plane Visualizer",
      lblMillerCell: "Crystal System / Unit Cell",
      lblMillerPlane: "Miller Plane",
      lblIntercepts: "Axis Intercepts",
      lblDSpacing: "Interplanar Spacing",
      millerInvalid: "(000) is not a valid crystal plane — set at least one non-zero index.",
      lab2Citation: `Reference: Miller index conventions per ${CITE_IUCR_DICT} ("Miller indices").`,
      lab2bTitle: "Hexagonal Bravais-Miller Notation & Converter: (hkl) ↔ (hkil) and [UVW] ↔ [uvtw]",
      tabHexPlane: "Planes: (hkl) ↔ (hkil)",
      tabHexDir: "Directions: [UVW] ↔ [uvtw]",
      lab2bFormulas: `
        <div class="lab-legend-row">
          <strong>Notation summary:</strong> Round parentheses <code>(hkl) ↔ (hkil)</code> denote <strong>lattice planes</strong>, whereas square brackets <code>[UVW] ↔ [uvtw]</code> denote <strong>crystallographic directions</strong>. The redundant basal axis <strong>a₃</strong> lies at 120° to both <strong>a₁</strong> and <strong>a₂</strong> so that symmetry-equivalent families exhibit identical index permutations.
        </div>
        <div class="lab-legend-row">
          <strong>Planes:</strong> <code>i = −(h + k)</code> &nbsp;|&nbsp; Omit <code>i</code> for inverse conversion: <code>(hkil) → (hkl)</code>
        </div>
        <div class="lab-legend-row">
          <strong>Directions (3 → 4):</strong> <code>u = (2U − V)/3</code>, <code>v = (2V − U)/3</code>, <code>t = −(u + v) = −(U + V)/3</code>, <code>w = W</code> (reduced to lowest integers)
          &nbsp;|&nbsp; <strong>(4 → 3):</strong> <code>U = u − t</code>, <code>V = v − t</code>, <code>W = w</code>
        </div>`,
      lab2bCitation: `Reference: Bravais-Miller hexagonal indexing conventions per ${CITE_IUCR_DICT}.`,

      ch21Title: "2.1 Point Groups & Crystallographic Symmetry",
      ch21Body: `
        <p>A <strong>symmetry operation</strong> maps a crystal onto itself. When at least one point remains fixed, the operations form a <strong>Point Group</strong>. The crystallographic point symmetry operations in Hermann–Mauguin notation are:</p>
        <ul>
          <li><strong>Proper rotation axes (<code>1, 2, 3, 4, 6</code>):</strong> Rotation by <code>360°/n</code>.</li>
          <li><strong>Mirror plane (<code>m</code>) &amp; Inversion center (<code>1̄</code>):</strong> Handedness-reversing operations (a chiral molecule like an L-amino acid cannot crystallize with <code>m</code> or <code>1̄</code>!).</li>
          <li><strong>Rotoinversion axes (<code>2̄ = m, 3̄, 4̄, 6̄</code>):</strong> Rotation by <code>360°/n</code> followed by inversion through the origin.</li>
        </ul>
        <div class="callout"><strong>Crystallographic Restriction Theorem:</strong> Why are <code>5</code>-fold, <code>7</code>-fold, and higher rotations absent from periodic lattices? Because a 2D/3D lattice requires <code>2 cos(2π/n)</code> to be an integer—which holds only for <code>n = 1, 2, 3, 4, 6</code>. Combining these yields exactly <strong>32 Crystallographic Point Groups</strong>.</div>
      `,
      lab3Title: "Point Symmetry & The Forbidden 5-Fold Axis",
      labClickHint: "Click or drag on canvas to move the chiral motif",
      lblRotOrder: "Rotation Axis (n-fold)",
      lblMirrorToggle: "Add Mirror Planes (m)",
      lblTilingToggle: "Show Lattice Tiling Compatibility",
      lblPointGroup2D: "2D Point Group",
      lblAsymCopies: "equivalent motifs",
      sym5Forbidden: "Forbidden in periodic crystals! Pentagons leave gaps — only allowed in quasicrystals.",
      symAllowed: "Allowed crystallographic rotation! Seamlessly tiles 2D/3D periodic space.",
      lab3Citation: `Reference: Crystallographic restriction &amp; 32 point groups documented in ${CITE_IUCR_PAMP} and ${CITE_BILBAO}.`,

      ch22Title: "2.2 Space Groups, Screw Axes & Glide Planes",
      ch22Body: `
        <p>When point symmetry combines with the translational periodicity of the 14 Bravais lattices, two new microscopic symmetry elements appear—neither exists in isolated molecules:</p>
        <ul>
          <li><strong>Screw axes (<code>n_p</code>, e.g. <code>2₁, 3₁, 4₂, 6₃</code>):</strong> Rotate by <code>360°/n</code> AND translate by fraction <code>p/n</code> along the axis.</li>
          <li><strong>Glide planes (<code>a, b, c, n, d</code>):</strong> Reflect across a mirror plane AND translate parallel to the plane by half a lattice vector (or diagonal <code>n/d</code>).</li>
        </ul>
        <p>Combining the 32 point groups with all 14 Bravais lattices and translational elements produces exactly <strong>230 3D Space Groups</strong> (cataloged in the <em>International Tables for Crystallography, Volume A</em>). Biological chiral macromolecules (proteins, DNA) lack mirrors and inversion centers, restricting them to the <strong>65 Sohncke space groups</strong> (such as <code>P2₁2₁2₁</code> or <code>P2₁</code>).</p>
        <h4>Mathematical Formulation of Screw Axes &amp; Glide Planes (Seitz Operator {R | t})</h4>
        <p>Every crystallographic space-group operation maps fractional atomic coordinates <strong>r</strong> = (<em>x, y, z</em>)<sup>T</sup> via an affine transformation:</p>
        <div class="eq-box">
          <span class="math-line"><strong>r′ = R r + t</strong> &nbsp;&nbsp;(Seitz notation: <strong>{R | t}</strong>, where det(<strong>R</strong>) = +1 proper, −1 improper)</span>
          <span class="math-line"><strong>Screw axis n<sub>p</sub> (∥ c):</strong> &nbsp; <strong>r′ = R<sub>z</sub>(2π/n) r + (0, 0, p/n)<sup>T</sup></strong> &nbsp;&nbsp; [Applying <em>n</em> times gives pure translation (0, 0, <em>p</em>)]</span>
          <span class="math-line"><strong>Glide plane g = {M | t<sub>g</sub>} (reflect + translate):</strong> &nbsp; <strong>r′ = M<sub>⊥</sub> r + t<sub>g</sub></strong> &nbsp;&nbsp; [<strong>M<sub>⊥</sub></strong> = mirror reflection; <strong>t<sub>g</sub></strong> = ½ lattice vector (or diagonal <em>n/d</em>)]</span>
        </div>
        <p>Explicitly, for a glide plane perpendicular to <strong>b</strong> (where mirror reflection is <strong>M<sub>b</sub></strong> = diag(1, −1, 1), mapping (<em>x, y, z</em>) → (<em>x, −y, z</em>)), each of the five glide types adds a specific in-plane translation <strong>t<sub>g</sub></strong>:</p>
        <div class="eq-box">
          <span class="math-line"><strong>a-glide (⊥ b):</strong> &nbsp; r′ = M<sub>b</sub>r + (1/2, 0, 0)<sup>T</sup> = (x + 1/2, −y, z) &nbsp;&nbsp;⇒&nbsp; g² = T(<strong>a</strong>)</span>
          <span class="math-line"><strong>b-glide (⊥ c):</strong> &nbsp; r′ = M<sub>c</sub>r + (0, 1/2, 0)<sup>T</sup> = (x, y + 1/2, −z) &nbsp;&nbsp;⇒&nbsp; g² = T(<strong>b</strong>)</span>
          <span class="math-line"><strong>c-glide (⊥ b):</strong> &nbsp; r′ = M<sub>b</sub>r + (0, 0, 1/2)<sup>T</sup> = (x, −y, z + 1/2) &nbsp;&nbsp;⇒&nbsp; g² = T(<strong>c</strong>)</span>
          <span class="math-line"><strong>n-glide (⊥ b, diagonal):</strong> &nbsp; r′ = M<sub>b</sub>r + (1/2, 0, 1/2)<sup>T</sup> = (x + 1/2, −y, z + 1/2) &nbsp;&nbsp;⇒&nbsp; g² = T(<strong>a + c</strong>)</span>
          <span class="math-line"><strong>d-glide (⊥ b, diamond, F/I cell):</strong> &nbsp; r′ = M<sub>b</sub>r + (1/4, 0, 1/4)<sup>T</sup> = (x + 1/4, −y, z + 1/4) &nbsp;&nbsp;⇒&nbsp; g² = T((<strong>a + c</strong>)/2)</span>
        </div>
        <p><em>Note:</em> General axial glides use <strong>a</strong>/2, <strong>b</strong>/2, or <strong>c</strong>/2; <strong>n</strong>-glides translate by half a face diagonal (<strong>a+b</strong>)/2, (<strong>b+c</strong>)/2, (<strong>a+c</strong>)/2 (or body diagonal (<strong>a+b+c</strong>)/2 in cubic/tetragonal); <strong>d</strong>-glides translate by a quarter diagonal (<strong>a±c</strong>)/4, etc., and occur only in centered (<strong>F</strong> or <strong>I</strong>) lattices where g² equals a lattice centering vector!</p>
        <h4>Mathematical Origin of Systematic Absences (Lab 2.2 &amp; Lab 3.2C)</h4>
        <p>When a crystal contains a symmetry translation vector <strong>t</strong> = <code>(u, v, w)</code>, every atom at <code>(x_j, y_j, z_j)</code> has a partner at <code>R·r_j + t</code>. Summing their waves in the structure factor <code>F(hkl) = Σ f_j exp[2πi(h·r_j)]</code> introduces an interference multiplier <code>[1 + exp(2πi(h·t + …))]</code>:</p>
        <ul>
          <li><strong>Lattice Centering (Integral Absences):</strong>
            <br>• <em>I</em>-centering <code>t = (1/2, 1/2, 1/2)</code>: <code>F(hkl) ∝ [1 + exp(πi(h+k+l))]</code> → <code>F = 0</code> when <code>h + k + l = 2n + 1</code> (odd).
            <br>• <em>F</em>-centering <code>(1/2,1/2,0), (1/2,0,1/2), (0,1/2,1/2)</code>: <code>F ∝ 1 + (−1)^(h+k) + (−1)^(h+l) + (−1)^(k+l)</code> → non-zero <strong>only</strong> when <code>h, k, l</code> are all even or all odd.
            <br>• <em>C</em>-centering <code>(1/2, 1/2, 0)</code>: <code>F ∝ [1 + (−1)^(h+k)]</code> → absent when <code>h + k = odd</code>.</li>
          <li><strong>Screw Axes (1D Serial Absences along the axis):</strong> A <code>n_p</code> screw along <strong>c</strong> transforms <code>(x,y,z) → R_n(x,y) + (0, 0, z + p/n)</code>. For axial reflections <code>(00l)</code> where <code>h=k=0</code>, the rotation acts trivially and the phase factor sums to <code>Σ_{m=0}^{n-1} exp(2πi · m · l · p / n)</code> → non-zero <strong>only</strong> when <code>l · p / n ∈ ℤ</code> (e.g., <code>2₁</code> or <code>4₂</code> along <strong>c</strong> require <code>00l: l = 2n</code>; <code>4₁</code> requires <code>l = 4n</code>; <code>3₁/3₂</code> require <code>l = 3n</code>; <code>6₃</code> requires <code>l = 2n</code>).</li>
          <li><strong>Glide Planes (2D Zonal Absences):</strong> A glide plane perpendicular to <strong>b</strong> sends <code>(x, y, z) → (x + u, −y, z + w)</code>. In the zone <code>(h0l)</code> where <code>k = 0</code>, the <code>−y</code> term vanishes and pairs interfere via <code>[1 + exp(2πi(hu + lw))]</code>:
            <br>• <em>a</em>-glide <code>(u=1/2, w=0)</code>: <code>h0l</code> absent for <code>h = odd</code> (<code>h = 2n</code> present).
            <br>• <em>c</em>-glide <code>(u=0, w=1/2)</code>: <code>h0l</code> absent for <code>l = odd</code>.
            <br>• <em>n</em>-glide <code>(u=1/2, w=1/2)</code>: <code>h0l</code> absent for <code>h + l = odd</code>.
            <br>• <em>d</em>-glide <code>(u=1/4, w=1/4)</code>: <code>h0l</code> absent unless <code>h + l = 4n</code> (with centered lattice).</li>
        </ul>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Symmetry Element</th><th>Reflection Class</th><th>Condition for Reflection Present</th><th>Systematic Absence Condition</th></tr>
            </thead>
            <tbody>
              <tr><td><em>P</em> (Primitive)</td><td>hkl</td><td>All integers</td><td>None</td></tr>
              <tr><td><em>I</em> (Body-centered)</td><td>hkl</td><td>h + k + l = 2n</td><td>h + k + l = 2n + 1 (odd)</td></tr>
              <tr><td><em>F</em> (Face-centered)</td><td>hkl</td><td>h, k, l all even or all odd</td><td>Mixed even/odd parity</td></tr>
              <tr><td><em>C</em> / <em>A</em> / <em>B</em> (Base-centered)</td><td>hkl</td><td>h+k=2n (C), k+l=2n (A), h+l=2n (B)</td><td>h+k=odd (C), k+l=odd (A), h+l=odd (B)</td></tr>
              <tr><td><em>R</em> (Rhombohedral, hex axes obverse)</td><td>hkl</td><td>−h + k + l = 3n</td><td>−h + k + l ≠ 3n</td></tr>
              <tr><td>2₁ screw ∥ b (or 4₂ ∥ c)</td><td>0k0 (or 00l)</td><td>k = 2n (or l = 2n)</td><td>k = odd (or l = odd)</td></tr>
              <tr><td>3₁, 3₂ screw ∥ c (or 6₂, 6₄ ∥ c)</td><td>00l</td><td>l = 3n</td><td>l ≠ 3n</td></tr>
              <tr><td>4₁, 4₃ screw ∥ c</td><td>00l</td><td>l = 4n</td><td>l ≠ 4n</td></tr>
              <tr><td>6₁, 6₅ screw ∥ c</td><td>00l</td><td>l = 6n</td><td>l ≠ 6n</td></tr>
              <tr><td>6₃ screw ∥ c</td><td>00l</td><td>l = 2n</td><td>l = odd</td></tr>
              <tr><td><em>a</em>-glide ⊥ b (shift a/2)</td><td>h0l</td><td>h = 2n</td><td>h = odd</td></tr>
              <tr><td><em>b</em>-glide ⊥ c (shift b/2)</td><td>hk0</td><td>k = 2n</td><td>k = odd</td></tr>
              <tr><td><em>c</em>-glide ⊥ b (shift c/2)</td><td>h0l</td><td>l = 2n</td><td>l = odd</td></tr>
              <tr><td><em>n</em>-glide ⊥ b (shift (a+c)/2)</td><td>h0l</td><td>h + l = 2n</td><td>h + l = odd</td></tr>
              <tr><td><em>d</em>-glide ⊥ b (shift (a±c)/4, F/I cell)</td><td>h0l</td><td>h + l = 4n (and h,l even for F)</td><td>h + l ≠ 4n</td></tr>
            </tbody>
          </table>
        </div>
        <div class="cite-inline"><strong>Sources:</strong> Space group tables and symmetry operations are freely queryable on the ${CITE_BILBAO} and explained in ${CITE_PDB101}; see the Textbook References section for full derivations.</div>
      `,
      lab3bTitle: "3D Screw Axes & Glide Planes Visualizer",
      btnAnimateOp: "Animate Operation",
      lblSymElement: "Space-Group Symmetry Element",
      lblOpProgress: "Operation Step",
      optSg21: "Screw Axis 2₁ (along c: 180° + c/2)",
      optSg31: "Screw Axis 3₁ (along c: +120° + c/3)",
      optSg32: "Screw Axis 3₂ (along c: +240° + c/3, left-handed)",
      optSg41: "Screw Axis 4₁ (along c: 90° + c/4)",
      optSg42: "Screw Axis 4₂ (along c: 90° + c/2)",
      optSg63: "Screw Axis 6₃ (along c: 60° + c/2)",
      optSgGa: "Glide Plane a ⊥ b (mirror + a/2)",
      optSgGc: "Glide Plane c ⊥ b (mirror + c/2)",
      optSgGn: "Diagonal Glide n ⊥ b (mirror + (a+c)/2)",
      optSgGd: "Diamond Glide d ⊥ b (mirror + (a+c)/4)",
      lblCoordRule: "Coordinate Transform",
      lblExtinction: "Systematic Absence",
      sgHandChiral: "Preserves handedness (chiral — allowed in proteins)",
      sgHandInvert: "Inverts handedness (L → R enantiomorph)",
      lab3bCitation: `Reference: Screw/glide coordinate rules &amp; extinctions per ${CITE_BILBAO} &amp; ${CITE_IUCR_DICT}.`,

      ch23Title: "2.3 X-rays, Laue Equations & Bragg's Law",
      ch23Body: `
        <p>Why do we use X-rays (<code>λ ≈ 0.5–2.5 Å</code>) instead of visible light (<code>4000–7000 Å</code>) to see atoms? Because diffraction requires the probe wavelength to be comparable to interatomic bond lengths (<code>~1–3 Å</code>). Photon energy <code>E</code> and wavelength <code>λ</code> are inversely linked by the Planck–Einstein relation:</p>
        <div class="eq-box">X-ray Energy:   E (keV) = hc / λ ≈ 12.3984 / λ (Å)    [Cu Kα: 1.5418 Å (8.04 keV), Mo Kα: 0.7107 Å (17.45 keV)]</div>
        <h4>From 1D/3D Laue Equations to Bragg's Law</h4>
        <p>Starting from a 1D row of scatterers and generalizing to 3D basis vectors <strong>a, b, c</strong>, constructive interference occurs simultaneously only when all three <strong>Laue Equations</strong> hold for integers <code>h, k, l</code> (where <strong>S₀, S</strong> are unit vectors along the incident and diffracted beams):</p>
        <div class="eq-box">Laue Equations:   a·(S − S₀) = hλ,    b·(S − S₀) = kλ,    c·(S − S₀) = lλ</div>
        <p>W. H. Bragg and W. L. Bragg showed that these vector conditions are mathematically equivalent to specular reflection off parallel crystal planes spaced by <code>d</code>, where the extra path length is <code>2d sinθ</code>:</p>
        <div class="eq-box">Bragg's Law:   nλ = 2d sinθ   (n = 1, 2, 3, …)   |   Quadratic Form (orthorhombic):   sin²θ = (λ²/4)(h²/a² + k²/b² + l²/c²)</div>
        <p>Rearranging gives the resolution limit: since <code>sinθ ≤ 1</code>, the finest atomic detail observable at wavelength <code>λ</code> is <code>d_min = λ / 2</code>.</p>
      `,
      lab4Title: "Bragg's Law & Wave Interference Simulator",
      btnSnapBragg: "Snap to n=1 Peak",
      lblXraySource: "X-ray Source / Energy (5–50 keV)",
      lblXrayEnergy: "Energy E (keV)",
      optBraggSync: "Synchrotron: 1.0000 Å (12.40 keV)",
      optBraggHigh: "High-Energy Synchrotron: 0.3542 Å (35.00 keV)",
      optBraggCustom: "Custom",
      braggPast90: "θ > 90° mirrors 180°−θ past backscattering",
      lblTwoTheta: "Scattering Angle",
      braggConstructive: "CONSTRUCTIVE BRAGG PEAK",
      braggDestructive: "DESTRUCTIVE INTERFERENCE (No peak)",
      braggOffPeak: "Off-Bragg angle — waves partially cancel",
      lab4Citation: `Reference: Bragg diffraction physics &amp; X-ray sources per ${CITE_IUCR_PAMP} &amp; ${CITE_PDB101}.`,

      ch24Title: "2.4 Experimental Instruments: Sources, Goniometers, Detectors & Mounting",
      ch24Body: `
        <h4>1. Evolution of X-ray Sources</h4>
        <ul>
          <li><strong>Sealed X-ray Tube:</strong> Electrons strike a stationary water-cooled Cu (8.04 keV) or Mo (17.45 keV) anode. Simple and reliable, though brightness is limited by anode melting.</li>
          <li><strong>Rotating Anode:</strong> Spinning a metal cylinder distributes heat over a larger area, boosting flux ~5–10× for home macromolecular and challenging small-molecule labs.</li>
          <li><strong>Microfocus &amp; Metal-Jet (Liquid-Metal Jet):</strong> Tightly focused electron beams onto solid micro-targets or a molten Ga/In/Sn alloy jet push laboratory brilliance to near-synchrotron levels without melting the anode.</li>
          <li><strong>Synchrotron Storage Ring (3rd- &amp; 4th-Generation Undulators):</strong> Relativistic electrons passing through periodic magnetic <em>undulators</em> emit highly collimated, wavelength-tunable X-rays (<code>5–50+ keV</code>). Third-generation rings (e.g., original ESRF, APS, SPring-8) reach peak brilliance around <code>10¹⁹–10²⁰</code>, while fourth-generation diffraction-limited storage rings (MBA lattices such as MAX IV, ESRF-EBS, and APS-U) reach <code>10²¹–10²²</code> photons s⁻¹ mm⁻² mrad⁻² (0.1% BW)⁻¹.</li>
          <li><strong>X-ray Free-Electron Laser (XFEL):</strong> Linear-accelerator-driven SASE emission produces coherent femtosecond pulses with peak brilliance of <code>10³²–10³³</code> photons s⁻¹ mm⁻² mrad⁻² (0.1% BW)⁻¹ (e.g., LCLS, European XFEL), approximately <code>10¹⁰–10¹¹×</code> higher than 4th-generation storage rings, enabling room-temperature serial femtosecond crystallography ("diffraction before destruction").</li>
        </ul>
        <h4>2. Goniometers (Crystal &amp; Detector Positioning)</h4>
        <ul>
          <li><strong>Eulerian Cradle Goniometer (4-Circle: χ, φ, ω, 2θ):</strong> Classic full-circle or open-cradle geometry (e.g., Huber / Enraf-Nonius CAD4) mounting the φ-spindle on a large vertical χ-arc; offers complete access to reciprocal space, though the χ-ring can shadow large area detectors or collide with cryo-streams.</li>
          <li><strong>Kappa (κ) Goniometer:</strong> Replaces the bulky χ-circle with an angled <code>50°</code> κ-arm, freeing open space for close area detectors, microscopes, and cryostreams while maintaining multi-axis orientation control.</li>
          <li><strong>Single-Axis (φ/ω) Spindle:</strong> Standard at high-flux synchrotrons with fast shutterless area detectors—minimal sphere-of-confusion error for micron-sized crystals.</li>
          <li><strong>Powder Goniometers:</strong> <em>Bragg–Brentano</em> (<code>θ/2θ</code> reflection flat-plate) and <em>Debye–Scherrer</em> (transmission capillary) geometries.</li>
        </ul>
        <h4>3. Detectors: From Point Counters to Hybrid-Pixel Arrays</h4>
        <ul>
          <li><strong>Historical:</strong> Photographic film (Weissenberg/precession cameras) → single-point scintillation / proportional counters (measuring one reflection at a time!).</li>
          <li><strong>Intermediate 2D Area Detectors:</strong> Image plates (photostimulable phosphor) and Charge-Coupled Devices (CCD) coupled via fiber-optic tapers, cutting data collection from days to hours.</li>
          <li><strong>Modern CMOS &amp; Hybrid-Pixel Photon-Counting (HPC) Detectors:</strong> Direct X-ray-to-charge sensors (e.g., <strong>Pilatus</strong>, <strong>Eiger</strong>) with <strong>zero readout noise</strong>, microsecond dead-time, and shutterless continuous collection in minutes.</li>
          <li><strong>Charge-Integrating Hybrid-Pixel Detectors (JUNGFRAU):</strong> Developed at PSI, the <strong>JUNGFRAU detector</strong> dynamically switches pixel gain (3 gain stages per pixel), combining single-photon sensitivity with extreme dynamic range (up to <code>10⁴</code> photons/pixel/pulse)—essential for ultra-bright XFEL pulses and high-flux synchrotron diffraction without saturation.</li>
        </ul>
        <h4>4. Sample Mounting Methods (Old vs. Modern)</h4>
        <ul>
          <li><strong>Classical Room-Temp:</strong> Gluing crystals to fine glass fibers or sealing air-sensitive samples inside thin-walled Lindemann glass capillaries.</li>
          <li><strong>Modern Cryo-Mounting:</strong> Scooping crystals into low-background nylon or lithographic polymer loops (MiTeGen) with cryoprotectant/paratone oil and flash-cooling in a <code>100 K</code> nitrogen stream.</li>
          <li><strong>High-Pressure &amp; Powder:</strong> Diamond anvil cells (DAC) for GPa studies; spinning borosilicate capillaries or zero-background Si wafers for PXRD.</li>
        </ul>
        <div class="cite-inline"><strong>Sources:</strong> ${CITE_IUCR_PAMP}; ${CITE_PDB101}; ${CITE_IUCR_DICT}.</div>
      `,
      lab3cTitle: "Beginner's Instrument Visual Guide: Sources, Goniometers, Detectors & Mounting",
      tabInstSources: "X-ray Sources (Brilliance)",
      tabInstGoni: "Goniometers",
      tabInstDet: "Detectors",
      tabInstMount: "Sample Mounting",
      instNote_sources: "<strong>Spectral brilliance across generations (photons s⁻¹ mm⁻² mrad⁻² [0.1% BW]⁻¹):</strong> Laboratory sealed tubes (<code>~10⁸</code>) → rotating anodes (<code>~10¹⁰</code>) → liquid-metal jets (<code>~10¹²</code>) → 3rd-gen synchrotron undulators (<code>~10²⁰</code>, e.g., APS/SPring-8) → 4th-gen MBA undulators (<code>~10²²</code>, e.g., ESRF-EBS, MAX IV, APS-U) → XFEL peak brilliance (<code>~10³³</code>, e.g., LCLS, European XFEL).",
      instNote_goniometers: "<strong>Positioning geometry:</strong> The classical <em>Eulerian cradle</em> provides full four-circle access, though its χ-ring can shadow large area detectors. The <em>Kappa (κ ≈ 50°)</em> geometry clears space for close detector distances, while a <em>single-axis (φ/ω)</em> spindle minimizes the sphere of confusion for micrometric synchrotron beams.",
      instNote_detectors: "<strong>Evolution of X-ray detectors:</strong> Point counters recorded a single reflection sequentially. CCD area detectors captured 2D frames but introduced readout noise. Modern <em>hybrid-pixel photon-counting detectors</em> (Pilatus, Eiger) eliminate readout noise, whereas charge-integrating <em>JUNGFRAU</em> arrays switch dynamically across three gain stages per pixel to accommodate high-intensity XFEL pulses.",
      instNote_mounting: "<strong>Specimen mounting methods:</strong> Room-temperature glass fibers and Lindemann capillaries have largely been superseded by flash-cooled <em>100 K cryo-loops</em> that mitigate radiation damage and atomic thermal displacement. High-pressure studies confine the sample inside a hydrostatic <em>diamond anvil cell (DAC)</em>.",
      lab3cCitation: `References: ESRF-EBS, MAX IV, APS-U, and LCLS facility parameters; ${CITE_IUCR_PAMP}; ${CITE_PDB101}; and PSI detector documentation.`,

      ch25Title: "2.5 Synchrotron Sources, Micro-XRD Mapping & Extreme / Time-Resolved Crystallography",
      ch25Body: `
        <h4>In-House Laboratory vs. Synchrotron X-Ray Sources</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Criterion</th><th>In-House Lab (Tube / Metal-Jet)</th><th>Synchrotron Beamline (3rd / 4th Gen)</th></tr></thead>
            <tbody>
              <tr><td>Access &amp; Cost</td><td>Continuous institutional access; low per-sample cost</td><td>Peer-reviewed beamtime proposals; on-site or remote shifts</td></tr>
              <tr><td>Flux &amp; Beam Size</td><td>Moderate flux; ~50–300 μm beam</td><td>10⁴–10⁶× higher flux; micro/nanobeams (1–20 μm)</td></tr>
              <tr><td>Wavelength Flexibility</td><td>Fixed characteristic lines (Cu Kα 8.04 keV, Mo Kα 17.45 keV)</td><td>Continuously tunable (5–50+ keV) for SAD/MAD &amp; low absorption</td></tr>
              <tr><td>Single-Crystal (SCXRD)</td><td>Routine crystals (&gt;50 μm); absolute configuration (Cu Kα)</td><td>Microcrystals (&lt;10 μm), macromolecules, MOFs, DAC high-pressure</td></tr>
              <tr><td>Powder (PXRD)</td><td>Phase identification and Rietveld refinement (0.05–0.1° FWHM)</td><td>Ultra-high angular resolution (&lt;0.005° FWHM) for <em>ab initio</em> indexing, PDF &amp; ms <em>in situ</em> kinetics</td></tr>
            </tbody>
          </table>
        </div>
        <h4>Core Applications of Single-Crystal and Powder Diffraction</h4>
        <ul>
          <li><strong>Single-Crystal XRD (SCXRD):</strong> Determination of 3D atomic coordinates, bond geometries, absolute configuration (Flack parameter) of chiral pharmaceuticals, organometallic intermediates, MOF host–guest frameworks, and macromolecular ligand complexes.</li>
          <li><strong>Powder XRD (PXRD):</strong> Phase identification (matching against ICDD PDF-5+ and COD), quantitative phase analysis via Rietveld refinement, pharmaceutical polymorph and salt screening, <em>operando</em> electrode transitions, crystallite size/microstrain analysis, and mineralogical characterization.</li>
        </ul>
        <h4>Experiments Requiring (or Greatly Benefiting from) Synchrotron Radiation</h4>
        <p>Whereas laboratory diffractometers remain well suited to routine screening and crystal characterization, the following methodologies rely on the high brilliance, micro-focusing, elevated photon energy, and continuous tunability of third- and fourth-generation undulator beamlines:</p>
        <ul>
          <li><strong>Micro- &amp; Nano-Crystallography (&lt;10 μm):</strong> Weakly diffracting needles or plates of proteins, MOFs, zeolites, and APIs yield complete datasets within seconds under focused microbeams (1–20 μm).</li>
          <li><strong>Tunable-Energy Anomalous Phasing (SAD / MAD):</strong> Tuning photon energy across K- or L-absorption edges (Se, Fe, Zn, Br, or native S) breaks Friedel's law to determine macromolecular phases directly.</li>
          <li><strong>Ultra-High-Resolution PXRD &amp; Total-Scattering PDF:</strong> Capillary measurements reach <code>FWHM &lt; 0.005°</code> for <em>ab initio</em> powder solution, while high-energy radiation (60–100 keV) enables Pair Distribution Function (PDF) studies of disordered and nanostructured materials.</li>
          <li><strong><em>Operando</em> / <em>In Situ</em> Kinetics (ms–s):</strong> Millisecond area-detector framing captures battery charge–discharge transitions, heterogeneous catalysis at elevated temperature, gas adsorption in MOFs, and crystallization pathways in real time.</li>
          <li><strong>Resonant X-Ray Scattering (RXS) &amp; Charge-Density Studies:</strong> Element-selective orbital/oxidation-state ordering and ultra-high-resolution (<code>d &lt; 0.45 Å</code>) bonding-electron density mapping.</li>
          <li><strong>High-Throughput Fragment Screening:</strong> Automated cryogenic sample changers collect hundreds to thousands of protein–ligand datasets per day for structure-based drug discovery.</li>
          <li><strong>Spatially Resolved Structure Mapping (e.g., Flexible Crystals &amp; Wafers):</strong> A micro-/nanofocused beam traverses a specimen perpendicularly (into the viewing plane, ⊗) and raster-scans horizontally from one edge to the other, quantifying continuous variations in unit-cell parameters, Poisson contraction/expansion, lattice tilt, and elastic strain across <strong>flexible crystals</strong>, optoelectronic films, and electrodes (see <strong>Lab 2.5</strong>).</li>
        </ul>
        <h4>Industrial Applications of Synchrotron SCXRD</h4>
        <ul>
          <li><strong>Pharmaceuticals &amp; Biotechnology:</strong> Structure determination of microcrystalline APIs, polymorph and cocrystal screening, absolute stereochemistry verification for regulatory submissions, and automated fragment-based lead discovery.</li>
          <li><strong>Petrochemicals, Catalysis &amp; Porous Materials:</strong> Atomic-scale resolution of industrial zeolites, MOFs, and heterogeneous catalysts, including <em>operando</em> mapping of active sites and guest adsorption.</li>
          <li><strong>Energy &amp; Battery Materials:</strong> High-energy micro-SCXRD of individual cathode/solid-electrolyte grains and perovskite solar-cell crystallites to track phase transitions, defect migration, and local strain.</li>
          <li><strong>Semiconductors, OLEDs &amp; Flexible Electronics:</strong> Mapping unit-cell deformation, twinning, and elastic strain across <strong>flexible organic crystals</strong>, optoelectronic devices, and strained semiconductor heterostructures.</li>
          <li><strong>Aerospace, Metallurgy &amp; Fine Chemicals:</strong> Characterization of micron-scale inclusions, intermetallic precipitates, specialty pigments, and agrochemical actives beyond the flux limit of laboratory tubes.</li>
        </ul>
        <h4>Extreme-Condition &amp; Time-Resolved Crystallography (Integrated from Former §3.6)</h4>
        <p>Modern beamlines and XFEL facilities extend single-crystal diffraction well beyond static ambient or 100 K states, probing matter under gigapascal pressure, optical excitation, ultrafast dynamics, and radiation-sensitive nanocrystalline streams:</p>
        <ul>
          <li><strong>High-Pressure Crystallography (Diamond Anvil Cell, DAC):</strong> A crystal is enclosed in a metal gasket containing a hydrostatic pressure medium (e.g., Ne, He, or 4:1 methanol–ethanol) between opposing diamond culets, reaching <strong>1–100+ GPa</strong>. Pressure is calibrated <em>in situ</em> via the <strong>ruby R₁ fluorescence shift</strong> (Mao et al., 1986): <code>P(GPa) = (1904 / 7.665)[(λ / 694.25)<sup>7.665</sup> − 1]</code>. High-energy X-rays (≥20–50 keV) penetrate the diamonds and compress the reciprocal-space cone through the narrow DAC aperture, substantially increasing completeness.</li>
          <li><strong>Photocrystallography:</strong> Continuous UV/visible illumination at cryogenic temperature populates metastable photo-induced states (e.g., linkage isomers, spin-crossover complexes, and solid-state [2+2] cycloadditions). Light-minus-dark <strong>photodifference maps</strong> (<code>Δρ = F<sub>light</sub> − F<sub>dark</sub></code>) reveal the geometry of excited-state fractions directly.</li>
          <li><strong>Pump–Probe (Time-Resolved) Crystallography:</strong> An optical laser <strong>pump</strong> pulse initiates a reaction at <code>t = 0</code>, followed by a synchronized X-ray <strong>probe</strong> pulse after a precisely controlled <strong>time delay</strong> <code>Δt</code> (femtoseconds at XFELs to milliseconds at synchrotrons). Sequential delay slices reconstruct transient structural intermediates and catalytic mechanisms.</li>
          <li><strong>Serial Crystallography (SFX / SSX):</strong> Thousands of hydrated micro-/nanocrystals are delivered continuously across the beam via a liquid jet, viscous LCP injector, or fixed-target chip, yielding individual still frames in random orientations. At XFELs, femtosecond pulses realize <em>"diffraction before destruction,"</em> enabling room-temperature, low-damage structures from sub-micron crystals.</li>
        </ul>
        <div class="callout"><strong>XFEL vs. Synchrotron:</strong> When fragile sub-micron nanocrystals suffer severe radiation damage or chemical dynamics occur on the femtosecond timescale (<code>10⁻¹⁵ s</code>), an <strong>X-ray Free-Electron Laser (XFEL)</strong> provides the required peak brilliance and ultrashort pulse duration.</div>
        <div class="cite-inline"><strong>Sources:</strong> Mao et al. (1986) <em>J. Geophys. Res.</em> 91:4673; ${CITE_IUCR_PAMP}; ${CITE_COD}; and ${CITE_PDB101}.</div>
      `,
      lab3dTitle: "Synchrotron Micro-XRD Mapping & Extreme / Time-Resolved Crystallography Lab",
      tabFrMap: "Micro-XRD Mapping",
      lblMapPos: "Beam Position Across Width (Outer → Inner)",
      lblMapBend: "Flexible Crystal Curvature",
      lab3dLegend: `
        <div class="lab-legend-row">
          <strong>Physical interpretation:</strong> A micro-focused synchrotron X-ray beam enters perpendicular to the figure (<strong>⊗, into the page</strong>) and translates continuously back and forth across a curved <strong>flexible crystal</strong> from the <strong>outer convex face (tension)</strong> through the <strong>neutral axis</strong> to the <strong>inner concave face (compression)</strong>. The adjacent cross-sectional motif illustrates the <em>continuous</em> lattice deformation (interlayer spacing elongation/compression and lateral Poisson response) measured at the exact instantaneous beam position.
        </div>`,
      lab3dCitation: `References: Synchrotron micro-diffraction strain mapping, Mao (1986) ruby R₁ pressure scale, ${CITE_IUCR_PAMP}, and XFEL serial crystallography resources.`,
      tabFrDac: "High-Pressure (DAC)",
      tabFrPhoto: "Photocrystallography",
      tabFrPump: "Pump–Probe (TR)",
      tabFrSerial: "Serial (SFX / SSX)",
      lblDacP: "Pressure P (GPa)",
      lblPhotoLed: "UV / Visible LED Illumination ON",
      lblPhotoConv: "Excited-State Conversion (%)",
      lblPumpDt: "Pump–Probe Time Delay Δt",
      lblSerialRate: "Jet Hit Rate (%)",
      btnSerialReset: "Reset Collected Frames",
      frLegend_dac: `<strong>High-Pressure DAC:</strong> Hydrostatic compression shifts the ruby R₁ fluorescence line to longer wavelength according to Mao et al. (1986). Higher-energy X-rays (≥20–50 keV) improve reciprocal-space completeness through the diamond anvil cell aperture.`,
      frLegend_photo: `<strong>Photocrystallography:</strong> Continuous optical excitation at cryogenic temperature generates a steady-state excited population. Difference Fourier maps (<code>Δρ = F<sub>light</sub> − F<sub>dark</sub></code>) locate the photo-induced geometry.`,
      frLegend_pump: `<strong>Pump–Probe Time Delay (Δt):</strong> An optical pump pulse triggers the structural transition at <code>t = 0</code>; delaying the X-ray probe pulse by <code>Δt</code> samples transient intermediates sequentially across fs–ms timescales.`,
      frLegend_serial: `<strong>Serial Crystallography (SFX / SSX):</strong> Random-orientation still diffraction snapshots are indexed and merged from continuously delivered microcrystals, minimizing cumulative dose via "diffraction before destruction."`,

      ch26Title: "2.6 Neutron Diffraction & Laue (White / Pink Beam) Diffraction",
      ch26Body: `
        <h4>1. Neutron Diffraction vs. X-Ray Diffraction</h4>
        <p>While X-rays scatter off <strong>electron clouds</strong> (scattering amplitude <em>f</em> increases monotonically with atomic number <em>Z</em> and decays at high sinθ/λ), <strong>neutrons</strong> scatter mainly off <strong>atomic nuclei</strong> via the strong nuclear force—and off unpaired electron magnetic moments via their spin dipole!</p>
        <div class="eq-box">
          <span class="math-line">Thermal Neutron de Broglie Wavelength: &nbsp; <strong>λ (Å) = h / (m<sub>n</sub> v) = 0.286 / √E (eV)</strong> &nbsp;&nbsp;[λ ≈ 1.8 Å at E ≈ 25 meV]</span>
          <span class="math-line">Nuclear Structure Factor: &nbsp; <strong>F<sub>N</sub>(hkl) = Σ b<sub>c,j</sub> exp[2πi(h·r<sub>j</sub>)] exp[−B<sub>j</sub>(sinθ/λ)²]</strong></span>
        </div>
        <ul>
          <li><strong>Isotope &amp; Light-Atom Sensitivity (H / D):</strong> Coherent scattering length <em>b<sub>c</sub></em> varies irregularly with nucleus &amp; isotope (NIST values): <code>¹H = −3.74 fm</code>, <code>²H (D) = +6.67 fm</code>, <code>C = +6.65 fm</code>, <code>N = +9.36 fm</code>, <code>O = +5.80 fm</code>, <code>Fe = +9.45 fm</code>. Deuteration eliminates H's huge incoherent background and makes H/D atoms as visible as C, N, or O—vital for hydrogen bonding, protonation states in enzymes, and battery Li⁺/O²⁻ ordering!</li>
          <li><strong>Constant Form Factor vs. Angle:</strong> Because nuclei (~10⁻⁵ Å) are point-like compared to λ (~1 Å), <em>b<sub>c</sub></em> does <em>not</em> fall off with sinθ/λ, giving sharp high-resolution data.</li>
          <li><strong>Magnetic Structures:</strong> Neutrons carry spin ½ and magnetic moment μ<sub>n</sub>, directly probing antiferromagnetic, ferromagnetic, and spin-spiral ordering via magnetic Bragg peaks.</li>
        </ul>
        <h4>2. Laue Diffraction (White Beam &amp; Pink Beam)</h4>
        <p>In standard monochromatic crystallography, a single Ewald sphere of radius <code>1/λ</code> catches almost no reflections at rest—so the crystal must rotate. In <strong>Laue diffraction</strong>, a stationary crystal is illuminated by a <strong>polychromatic beam</strong>:</p>
        <ul>
          <li><strong>White Beam (broad spectrum, e.g. 0.4–2.5 Å):</strong> Generates a thick Ewald <em>shell</em> between radii <code>1/λ<sub>max</sub></code> and <code>1/λ<sub>min</sub></code>. Hundreds of reflections satisfy Bragg's law simultaneously in a single exposure! Used for crystal orientation (back-reflection Laue), ultrafast time-resolved snapshots, and neutron TOF/Laue instruments.</li>
          <li><strong>Pink Beam (narrow bandpass, ΔE/E ≈ 1–10%):</strong> Offered at high-flux synchrotron undulator beamlines. It dramatically increases photon flux (~10–100× over monochromatic) and captures more partial/full reflections per shot without the severe spot overlap and harmonic superposition (<code>nλ = d·2sinθ</code>) of broad white beams—ideal for <strong>time-resolved</strong> and <strong>serial crystallography</strong>.</li>
        </ul>
        <div class="cite-inline"><strong>Sources:</strong> NIST Center for Neutron Research (NCNR) scattering lengths table; ${CITE_IUCR_PAMP} ("Neutron diffraction" &amp; "Laue method").</div>
      `,
      lab4bTitle: "Neutron vs. X-Ray Scattering & Laue White/Pink Beam Lab",
      btnToggleAnim: "Pause / Play",
      tabNlLaue: "Laue (White / Pink Beam)",
      tabNlNeutron: "X-Ray vs. Neutron Scattering",
      lblLaueBeam: "Beam Spectrum",
      optLaueWhite: "White Beam (Broad 0.4–2.5 Å, polychromatic)",
      optLauePink: "Pink Beam (ΔE/E ≈ 5%, narrow bandpass)",
      optLaueMono: "Monochromatic (single λ = 1.0 Å)",
      lblLaueGeom: "Geometry",
      optLaueTrans: "Transmission Laue (Detector behind crystal)",
      optLaueBack: "Back-Reflection Laue (Crystal orientation)",
      lblNeutronProbe: "Highlight Probe",
      optNlBoth: "Compare Both (X-ray f vs. Neutron b_c)",
      optNlIso: "Isotope Contrast: ¹H (−3.74 fm) vs. ²H / D (+6.67 fm)",
      optNlMag: "Magnetic Scattering (Unpaired Electron Spins)",
      nlLaueWhiteNote: "Broad white beam illuminates a thick Ewald shell — many (hkl) spots satisfy Bragg's law simultaneously on a stationary crystal, each at its own λ (colored ray).",
      nlLauePinkNote: "Pink beam (ΔE/E ≈ 5%) delivers ~50× higher flux than monochromatic with minimal spot overlap — ideal for pump–probe & serial crystallography!",
      nlLaueMonoNote: "Monochromatic single λ = 1.0 Å hits very few planes when stationary — the crystal must rotate to sweep reciprocal points across the thin Ewald sphere.",
      nlNeutronBothNote: "X-ray f(0)=Z grows linearly (H barely visible next to Fe/Pb), whereas neutron b_c depends on nuclear structure—¹H is negative (−3.74 fm) and ²H/D (+6.67 fm) rivals Carbon!",
      nlNeutronIsoNote: "H/D contrast variation: ¹H has negative b_c (−3.74 fm, 180° phase shift, inverted density) while ²H/D has positive b_c (+6.67 fm). Deuteration dramatically boosts H visibility.",
      nlNeutronMagNote: "Magnetic neutron scattering: Neutron spin-½ couples to unpaired electron spins (e.g. Fe³⁺/Mn²⁺), revealing antiferromagnetic superlattice peaks invisible to X-rays.",
      lab4bLegend: `
        <div class="lab-legend-row">
          <strong>Symbols:</strong>
          <span><code>f(0) = Z</code> = X-ray atomic scattering factor at θ=0 [electrons, <strong>e⁻</strong>] (scales linearly with atomic number)</span>
          <span><code>b<sub>c</sub></code> = Neutron bound coherent scattering length [femtometers, <strong>fm</strong>] (nuclear, varies irregularly &amp; can be negative!)</span>
          <span><code>λ</code> = wavelength [Å]</span>
          <span><code>a<sub>chem</sub> / a<sub>mag</sub></code> = chemical vs. magnetic unit cell</span>
        </div>
        <div class="lab-legend-row">
          <strong>Colors &amp; Lines:</strong>
          <span><i class="leg-swatch" style="background:#2563eb;"></i>X-ray <code>f(0)=Z</code> / monochromatic ray</span>
          <span><i class="leg-swatch" style="background:#059669;"></i>Neutron <code>b<sub>c</sub> &gt; 0</code> (in-phase)</span>
          <span><i class="leg-swatch" style="background:#e11d48;"></i>Neutron <code>b<sub>c</sub> &lt; 0</code> (e.g. <strong>¹H = −3.74 fm</strong>, 180° phase flip!)</span>
          <span><i class="leg-swatch" style="background:#ec4899;"></i>Pink beam (ΔE/E ≈ 5%)</span>
          <span><i class="leg-swatch" style="background:linear-gradient(90deg,#6366f1,#10b981,#f59e0b);"></i>White beam (0.45–2.40 Å)</span>
          <span><i class="leg-dot" style="border:2px solid #f59e0b;background:transparent;"></i>Harmonic overlap ring (λ &amp; λ/2 hitting same pixel)</span>
        </div>`,
      lab4bCitation: `Reference: NIST NCNR coherent scattering lengths (H, D, C, N, O, Fe) &amp; ${CITE_IUCR_PAMP}.`,

      ch27Title: "2.7 Crystallographic Databases: Powder & Single-Crystal",
      ch27Body: `
        <p>Before solving or publishing a structure, crystallographers always search global databases to check whether a compound or mineral is already known, verify unit cells, and identify phases in powder mixtures. Here are the authoritative <strong>single-crystal (SCXRD)</strong> and <strong>powder (PXRD)</strong> repositories:</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Database</th><th>Domain / Materials</th><th>Type</th><th>Access</th><th>Format</th></tr>
            </thead>
            <tbody>
              <tr><td><strong><a href="https://www.ccdc.cam.ac.uk/" target="_blank" rel="noopener noreferrer">CSD (CCDC)</a></strong></td><td>Small molecules, organic, organometallic, MOFs (&gt;1.3M entries)</td><td>SCXRD</td><td><span class="db-badge db-sub">Sub</span> Free individual CIF download</td><td><code>.cif</code></td></tr>
              <tr><td><strong><a href="https://www.crystallography.net/cod/" target="_blank" rel="noopener noreferrer">COD</a></strong></td><td>Organic, inorganic, organometallic &amp; minerals</td><td>SCXRD / calc PXRD</td><td><span class="db-badge db-open">Open</span> Free</td><td><code>.cif</code></td></tr>
              <tr><td><strong><a href="https://icsd.products.fiz-karlsruhe.de/" target="_blank" rel="noopener noreferrer">ICSD</a></strong></td><td>Inorganic crystals, ceramics, oxides, minerals (FIZ Karlsruhe)</td><td>SCXRD / PXRD</td><td><span class="db-badge db-sub">Sub</span></td><td><code>.cif</code></td></tr>
              <tr><td><strong><a href="https://www.icdd.com/pdf-5/" target="_blank" rel="noopener noreferrer">ICDD PDF-5+</a></strong></td><td>Comprehensive phase ID (inorganic + organic, &gt;1.1M patterns, formerly JCPDS)</td><td>PXRD</td><td><span class="db-badge db-sub">Sub</span></td><td>PDF / XML</td></tr>
              <tr><td><strong><a href="https://www.rruff.net/amcsd" target="_blank" rel="noopener noreferrer">AMCSD</a></strong></td><td>Peer-reviewed minerals (MSA &amp; MAC)</td><td>SCXRD / PXRD</td><td><span class="db-badge db-open">Open</span> Free</td><td><code>.cif</code> / <code>.amc</code></td></tr>
              <tr><td><strong><a href="https://rruff.net/" target="_blank" rel="noopener noreferrer">RRUFF</a></strong></td><td>Verified minerals: XRD + Raman/IR + chemistry</td><td>PXRD / SCXRD</td><td><span class="db-badge db-open">Open</span> Free</td><td><code>.xy</code> / <code>.cif</code></td></tr>
              <tr><td><strong><a href="https://www.wwpdb.org/" target="_blank" rel="noopener noreferrer">wwPDB</a></strong> (RCSB, PDBe, PDBj)</td><td>Proteins, DNA, RNA, macromolecular complexes</td><td>SCXRD / Cryo-EM / NMR</td><td><span class="db-badge db-open">Open</span> Free</td><td><code>.mmcif</code> / <code>.pdb</code></td></tr>
              <tr><td><strong><a href="https://next-gen.materialsproject.org/" target="_blank" rel="noopener noreferrer">Materials Project</a></strong></td><td>DFT-computed inorganic crystal structures &amp; properties</td><td>Computed SCXRD</td><td><span class="db-badge db-open">Open</span> Free</td><td><code>.cif</code> / JSON</td></tr>
              <tr><td><strong>Pearson's Crystal Data / <a href="https://asm.mpds.io/#start" target="_blank" rel="noopener noreferrer">ASM MPDS</a></strong></td><td>Metals, alloys &amp; intermetallics — <em>Starting 2025, available online via ASM International as the crystal structure part of the <a href="https://asm.mpds.io/#start" target="_blank" rel="noopener noreferrer">ASM Materials Platform for Data Science</a>.</em></td><td>SCXRD / PXRD</td><td><span class="db-badge db-sub">Sub</span></td><td><code>.cif</code></td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout"><strong>Practical Workflow:</strong> Check unit cell parameters in <strong>CSD</strong> or <strong>COD</strong> immediately after screening a new crystal to avoid accidentally re-collecting a known starting material or salt! For powder phase ID, match peak positions (2θ / <em>d</em>-spacing) and relative intensities against <strong>ICDD PDF-5+</strong>, <strong>COD</strong>, or <strong>RRUFF</strong>.</div>
      `,

      ch31Title: "3.1 Reciprocal Lattice & The Ewald Sphere",
      ch31Body: `
        <p>To analyze all 3D crystal planes simultaneously, Paul Ewald introduced the <strong>Reciprocal Lattice</strong>. Every set of real-space planes <code>(hkl)</code> with spacing <code>d(hkl)</code> becomes a single point <code>G(hkl) = ha* + kb* + lc*</code> in reciprocal space, with length <code>|G| = 1 / d(hkl)</code> perpendicular to the planes:</p>
        <div class="eq-box">a* = (b × c) / V,   b* = (c × a) / V,   c* = (a × b) / V   (where V = a · (b × c))</div>
        <p>Draw a sphere of radius <code>1/λ</code> (the <strong>Ewald Sphere</strong>) ending at the reciprocal origin <code>O*(000)</code>. The crystal sits at the sphere's center <code>C</code>. Whenever rotating the crystal brings a reciprocal lattice point <code>(hkl)</code> onto the surface of the Ewald sphere, <code>|k₁ − k₀| = |G|</code> holds—producing a Bragg reflection in direction <code>k₁</code>!</p>
        <p><strong>Systematic Absences:</strong> Centered lattices (<code>I, F, C</code>), screw axes, and glide planes cause destructive interference at specific indices (e.g. <code>I</code>-centered cells have zero intensity whenever <code>h + k + l = odd</code>), allowing crystallographers to identify the space group directly from missing spots!</p>
        <h4>Experimental Data Collection &amp; Reduction</h4>
        <ul>
          <li><strong>Crystal Selection &amp; Cryo-Mounting:</strong> A single crystal (typically <code>0.05–0.3 mm</code>) free of cracks and twinning under a polarized microscope is mounted on a nylon loop and flash-cooled in a <code>100 K</code> N₂ stream to reduce thermal motion and radiation damage.</li>
          <li><strong>Area Detectors &amp; Integration:</strong> Modern CCD/CMOS/hybrid-pixel detectors rotate the crystal (<code>ω/φ</code> scans) through the Ewald sphere and integrate spot intensities <code>I_raw(hkl)</code>.</li>
          <li><strong>Lorentz–Polarization (Lp) &amp; Absorption Corrections:</strong> Measured intensities must be corrected for crystal transit speed across the Ewald sphere (Lorentz factor), partial polarization of scattered X-rays, and specimen absorption (<code>exp(−μt)</code>, especially critical with heavy elements and soft Cu Kα radiation).</li>
        </ul>
      `,
      lab5aTitle: "Ewald Sphere, Pink Beam & Systematic Extinction Simulator",
      btnToggleSpin: "Auto-Rotate Crystal",
      lblCrystalRot: "Crystal Angle ω (°)",
      lblEwaldBeamMode: "Beam Mode (Monochromatic / Pink / White)",
      optEwaldMono: "Monochromatic (ΔE/E ≈ 0.1%, sharp sphere)",
      optEwaldPink: "Pink Beam (ΔE/E = 5%, thin bandpass shell)",
      optEwaldWhite: "White / Laue Beam (Broad bandpass shell)",
      lblBandwidth: "X-ray Bandwidth ΔE/E (%)",
      lblExtinctionRule: "Lattice Centering Extinctions",
      lblEwaldR: "Ewald Radius 1/λ",
      lblActiveSpots: "Active Reflections in Ewald Shell",
      lblNoneOnSphere: "None at this ω — rotate crystal or widen bandwidth!",
      lab5aCitation: `Reference: Ewald sphere, pink-beam bandpass &amp; reflection conditions per ${CITE_IUCR_DICT} &amp; ${CITE_BILBAO}.`,

      ch32Title: "3.2 Structure Factor F(hkl), Fourier Transform & Electron Density",
      ch32Body: `
        <p>X-rays scatter off continuous electron clouds, not point nuclei. Why does Fourier analysis connect diffraction to 3D structure? Because a crystal's electron density <code>ρ(x, y, z)</code> is <strong>strictly periodic</strong> in all three dimensions (<code>ρ(r + R) = ρ(r)</code> for any lattice vector <strong>R</strong>). Just as any 1D periodic signal can be built by summing sine and cosine waves (<strong>Fourier Synthesis</strong>), a 3D crystal's electron density is built by summing 3D plane waves whose spatial frequencies are exactly the discrete reciprocal lattice points <code>(hkl)</code>!</p>
        <p>Each wave's amplitude <code>|F(hkl)|</code> and phase shift <code>φ(hkl)</code> form the complex <strong>Structure Factor <code>F(hkl)</code></strong> (Fourier Transform of one unit cell):</p>
        <div class="eq-box">F(hkl) = ∫<sub>cell</sub> ρ(r) exp[2πi(h·r)] dV = Σ<sub>j=1..N</sub> f<sub>j</sub> · exp[2πi(hx<sub>j</sub> + ky<sub>j</sub> + lz<sub>j</sub>)] · exp[−B<sub>j</sub>(sinθ/λ)²] = |F(hkl)| e<sup>iφ(hkl)</sup></div>
        <p>Here <code>f<sub>j</sub></code> is the atomic scattering factor (proportional to atomic number <code>Z</code> at <code>θ=0</code>), <code>(x<sub>j</sub>, y<sub>j</sub>, z<sub>j</sub>)</code> are fractional coordinates, and <code>B<sub>j</sub></code> is the Debye–Waller thermal vibration factor. Taking the <strong>3D Inverse Fourier Transform (Fourier Synthesis)</strong> adds these waves back together to reconstruct real-space electron density:</p>
        <div class="eq-box">ρ(x, y, z) = (1/V) Σ<sub>h,k,l</sub> |F(hkl)| · cos[2π(hx + ky + lz) − φ(hkl)]</div>
        <p>In <strong>Lab 3.2A</strong> below, toggle <em>Show Individual Cosine Waves</em> to watch how adding harmonic waves (Fourier synthesis) builds sharp atomic peaks—and in <strong>Lab 3.2C</strong>, calculate exact complex <code>F(hkl)</code> vectors for classic crystals like NaCl, Diamond, CsCl, and Ruby!</p>
      `,
      lab5bTitle: "1D Fourier Synthesis & The Phase Problem",
      lblPhaseMode: "Fourier Reconstruction Mode",
      lblResolution: "Max Order h_max",
      lblBfactor: "Thermal B-factor",
      lblShowFourierWaves: "Show Individual Cosine Waves (Fourier Synthesis)",
      "fourierNote_true": "<span class='stat-ok'>Exact synthesis:</span> Both heavy atom (S, x=0.25) and light atom (O, x=0.62) resolve cleanly. Increase h_max to sharpen peaks!",
      "fourierNote_zero-phase": "<span class='stat-bad'>Phases set to 0:</span> Amplitudes are 100% accurate, yet a fake giant peak appears at x=0 and true atoms vanish!",
      "fourierNote_random-phase": "<span class='stat-bad'>Random phases:</span> True structure is completely lost in noise, proving amplitudes alone cannot locate atoms.",
      "fourierNote_unit-amp": "<span class='stat-ok'>Phase dominance!</span> Even when all amplitudes |F(h)| are replaced by a flat constant, the true phases φ(h) still place both atoms at x=0.25 and x=0.62!",
      lab5bLegend: `
        <div class="lab-legend-row">
          <strong>Symbols:</strong>
          <span><code>ρ(x)</code> = 1D electron density</span>
          <span><code>|F(h)|</code> = structure factor amplitude (measured via intensity <code>I ∝ |F|²</code>)</span>
          <span><code>φ(h)</code> = wave phase angle (lost in experiment!)</span>
          <span><code>h<sub>max</sub></code> = resolution cutoff (higher = sharper peaks)</span>
          <span><code>B</code> = Debye–Waller thermal vibration damping</span>
        </div>
        <div class="lab-legend-row">
          <strong>Colors &amp; Lines:</strong>
          <span><i class="leg-swatch" style="background:#1d4ed8;"></i>Solid blue = accurate/phase-preserved ρ(x)</span>
          <span><i class="leg-swatch" style="background:#e11d48;"></i>Solid red = corrupted ρ(x) (lost/random phase)</span>
          <span><i class="leg-swatch" style="border-top:2px dashed #64748b;height:0;"></i>Dashed gray = true reference ρ(x)</span>
          <span><i class="leg-swatch" style="border-top:2px dashed #d97706;height:0;"></i>Amber vertical lines = true atom positions (S, O)</span>
          <span><i class="leg-swatch" style="background:linear-gradient(90deg,#0ea5e9,#10b981,#a855f7,#f59e0b);"></i>Thin colored curves = individual cosine harmonics (h=1..5)</span>
        </div>`,
      lab5bCitation: `Reference: Fourier synthesis &amp; phase dominance inspired by ${CITE_PDB101}, ${CITE_IUCR_PAMP}, and <a href="http://www.ysbl.york.ac.uk/~cowtan/fourier/fourier.html" target="_blank" rel="noopener noreferrer">Kevin Cowtan's Book of Fourier Transforms</a>.`,

      lab5b2dTitle: "2D Fourier Transform & Cross-Phasing Visualizer (|F(hk)| vs. φ(hk))",
      btnFftResSweep: "Animate Resolution Cutoff",
      tabFftTrueA: "True A (|F_A|, φ_A)",
      tabFftTrueB: "True B (|F_B|, φ_B)",
      tabFftMixAB: "Mix: |F_A| + φ_B (B Wins!)",
      tabFftMixBA: "Mix: |F_B| + φ_A (A Wins!)",
      tabFftZero: "Zero Phase (|F_A|, φ=0)",
      fftLblA: "Object A: Ring + Dot",
      fftLblB: "Object B: Asymmetric Cross",
      fftLblSpec: "Active |F(hk)| (Log Amp)",
      fftLblRecon: "Inverse FT ρ(x,y)",
      lblFftRes: "Resolution Cutoff (h,k max)",
      fftNote_trueA: "<span class='stat-ok'>Exact A:</span> True |F_A| + true φ_A reproduces Object A cleanly. Lower the resolution cutoff slider to see blurring &amp; truncation ripples!",
      fftNote_trueB: "<span class='stat-ok'>Exact B:</span> True |F_B| + true φ_B reproduces Object B cleanly.",
      fftNote_mixAB: "<span class='stat-ok'>Phase dominance in 2D!</span> Using amplitudes from <strong>A</strong> with phases from <strong>B</strong> produces the shape of <strong>B</strong>—proving phases dictate where density lies!",
      fftNote_mixBA: "<span class='stat-ok'>Phase dominance in 2D!</span> Using amplitudes from <strong>B</strong> with phases from <strong>A</strong> produces the shape of <strong>A</strong>!",
      fftNote_zeroPhi: "<span class='stat-bad'>Phases lost (φ = 0):</span> All intensity concentrates into a bright fake blob at the origin—the real object completely vanishes!",
      lab5b2dLegend: `
        <div class="lab-legend-row">
          <strong>Panels &amp; Symbols:</strong>
          <span><strong>Object A / B:</strong> original 2D real-space electron density <code>ρ(x,y)</code></span>
          <span><strong>|F(hk)| (Log Amp):</strong> centered 2D Fourier spectrum magnitude (white = strong reflection, black = weak/zero, dashed box = resolution cutoff)</span>
          <span><strong>Inverse FT ρ(x,y):</strong> reconstructed real-space density from active <code>|F|</code> + <code>φ</code></span>
        </div>`,
      lab5b2dCitation: `Original pure-JS 64×64 2D FFT demonstration inspired by <a href="http://www.ysbl.york.ac.uk/~cowtan/fourier/fourier.html" target="_blank" rel="noopener noreferrer">Kevin Cowtan's Book of Fourier Transforms (YSBL, Univ. of York)</a>.`,

      btnSfFit: "Fit",
      btnSfReset: "1×",

      lab5cTitle: "Structure Factor F(hkl) Calculator & Argand Phase Lab",
      sfDiagramHint: "Complex Argand plane: atomic scattering vectors summed head-to-tail into F(hkl)",
      lblSfCrystal: "Crystal Example",
      optSfNaCl: "NaCl (Rock Salt, Fm3̄m)",
      optSfDiamond: "Diamond / Si (Fd3̄m)",
      optSfCsCl: "CsCl (Pm3̄m)",
      optSfRuby: "Ruby / Corundum (α-Al₂O₃:Cr³⁺, R3̄c hex)",
      optSfRutile: "Rutile TiO₂ (P4₂/mnm)",
      sfAbsent: "SYSTEMATICALLY ABSENT (F = 0)",
      sfObserved: "ALLOWED REFLECTION",
      sfRuleNaCl: "NaCl (Fm3̄m): All-odd (111) gives 4|f(Na) − f(Cl)| (weak); all-even (200) gives 4(f(Na) + f(Cl)) (strong); mixed parity = 0.",
      sfRuleDiamond: "Diamond (Fd3̄m): F-centered plus (1/4,1/4,1/4) shift! Notice (200) is forbidden (h+k+l = 4n+2), whereas (111) & (220) are strong.",
      sfRuleCsCl: "CsCl (Pm3̄m): Primitive cubic—no F/I absences! Odd h+k+l like (100) gives f_Cs − f(Cl) ≠ 0; even gives f_Cs + f(Cl).",
      sfRuleRuby: "Ruby α-Al₂O₃ (R3̄c hex): Obverse R-centering requires −h+k+l = 3n, and c-glide requires (h0l): l = 2n (so (006) allowed, (003) & (100) absent).",
      sfRuleRutile: "Rutile TiO₂ (P4₂/mnm): 4₂ screw & n-glide cause absences like (100) where h+l = odd on (h0l) / (0kl).",
      lab5cCitation: `Reference: Structure factor examples &amp; Argand diagrams per ${CITE_IUCR_PAMP} &amp; ${CITE_IUCR_DICT}.`,

      ch33Title: "3.3 Solving the Phase Problem & Structure Refinement",
      ch33Body: `
        <p>In a diffraction experiment, X-ray detectors record intensities <code>I(hkl) ∝ |F(hkl)|²</code>. While we know the amplitudes <code>|F(hkl)|</code>, the phase angles <code>φ(hkl)</code>—which carry most of the structural information, as Labs 3.2A &amp; 3.2B demonstrate—are completely lost! This is the famous <strong>Phase Problem</strong> (reviewed in Taylor, <em>Acta Cryst.</em> <strong>D59</strong>, 1881–1890, 2003).</p>
        <h4>Classical &amp; Modern Methods to Recover Phases</h4>
        <ul>
          <li><strong>Direct Methods (Small Molecules):</strong> Exploits positivity (<code>ρ ≥ 0</code>) and atomicity via probability relations (Sayre's equation, triplet invariants) to deduce phases mathematically—winning Karle &amp; Hauptman the 1985 Nobel Prize.</li>
          <li><strong>Patterson Function:</strong> Fourier transform of <code>|F(hkl)|²</code> with zero phase yields a map of <em>interatomic vectors</em> (<code>u = r_i − r_j</code>), ideal for locating heavy atoms (<code>Fe, Hg, Se, Pt</code>).</li>
          <li><strong>Isomorphous Replacement &amp; Anomalous Scattering (MIR / SAD / MAD):</strong> Uses heavy-atom derivatives or tunable synchrotron X-rays near an absorption edge (breaking Friedel's Law) to triangulate protein phases via Harker phase circles.</li>
          <li><strong>Molecular Replacement (MR):</strong> Borrows phases from a homologous protein structure (or predicted <strong>AlphaFold</strong> model!) and rotates/translates it inside the new unit cell.</li>
          <li><strong>Charge Flipping (Oszlányi &amp; Sütő, <em>Acta Cryst.</em> A64, 123–134, 2008):</strong> A model-independent dual-space iterative algorithm requiring no space-group assumptions—alternates flipping weak/negative real-space density (<code>ρ &lt; δ → −ρ</code>) with enforcing measured reciprocal-space amplitudes <code>|F_obs|</code> until crisp atomic peaks emerge. Widely used in small-molecule, inorganic, powder, and modulated-structure phasing (e.g., <code>SUPERFLIP</code>).</li>
          <li><strong>Structure Expansion &amp; Density Modification:</strong> Starts from a small partial fragment (e.g., heavy-atom substructure, 10–30% core, or α-helix), computes difference/2F<sub>o</sub>−F<sub>c</sub> maps, adds newly visible atoms iteratively, and applies solvent flattening/histogram matching to grow phases out to the complete structure (e.g., <code>SHELXT</code>, <code>ARP/wARP</code>, <code>Buccaneer</code>).</li>
          <li><strong>AI / Deep-Learning Phasing (PhAI — Larsen, Rekis &amp; Madsen, <em>Science</em> 385, 522–528, 2024):</strong> Modern neural networks trained on millions of crystal structures map measured diffraction amplitudes <code>|F(hkl)|</code> directly to predicted phases <code>φ(hkl)</code> and electron density maps—solving structures even from sparse or incomplete datasets where classical direct methods struggle!</li>
        </ul>
        <h4>Model Refinement &amp; Quality Indicators</h4>
        <p>Once an initial atomic model is built into the electron density map, atomic coordinates and anisotropic displacement parameters (<code>U_ij</code>) are optimized by <strong>full-matrix least-squares refinement</strong> against <code>F²</code> (minimizing <code>Σ w(F_o² − F_c²)²</code>). Quality metrics include:</p>
        <ul>
          <li><strong>Residual Factors <code>R₁</code> &amp; <code>wR₂</code>:</strong> Small-molecule structures typically reach <code>R₁ &lt; 0.05</code> (proteins <code>~0.18–0.24</code>), cross-validated by <code>R_free</code> on held-out reflections.</li>
          <li><strong>Goodness-of-Fit (GooF, <code>S</code>):</strong> Approaches <code>1.0</code> when weighting schemes match true experimental errors.</li>
          <li><strong>Difference Fourier Map (<code>Δρ = F_o − F_c</code>):</strong> Reveals missing atoms (such as hydrogen atoms, typically <code>0.2–0.8 e/Å³</code>) or misplaced heavy atoms.</li>
        </ul>
        <div class="callout"><strong>Modern Frontiers:</strong> Today, X-ray crystallography is complemented by <strong>Cryo-EM</strong> (single-particle electron microscopy without crystals), <strong>MicroED</strong> (electron diffraction of nanocrystals), and <strong>XFEL</strong> (femtosecond X-ray free-electron lasers that outrun radiation damage).</div>
        <div class="cite-inline"><strong>Sources:</strong> Taylor (2003) <em>Acta Cryst.</em> <strong>D59</strong>, 1881–1890; Oszlányi &amp; Sütő (2008) <em>Acta Cryst.</em> <strong>A64</strong>, 123–134; Larsen, Rekis &amp; Madsen (2024) <em>Science</em> <strong>385</strong>, 522–528; ${CITE_PDB101}; ${CITE_COD}; ${CITE_CCDC}.</div>
      `,
      lab5dTitle: "Animated Guide: The Phase Problem & Modern Phasing Methods",
      tabPhProblem: "Phase Problem",
      tabPhDirect: "Direct Methods",
      tabPhPatterson: "Patterson",
      tabPhFlip: "Charge Flipping",
      tabPhSad: "SAD/MAD & MR",
      tabPhExpand: "Structure Expansion",
      tabPhAi: "AI / Deep Learning (PhAI)",
      phNote_problem: "<strong>The Phase Problem:</strong> Detectors capture intensity <code>I(hkl) ∝ |F|²</code> at ~10¹⁸ Hz, erasing the complex phase angle <code>φ(hkl)</code> needed for inverse Fourier reconstruction.",
      phNote_direct: "<strong>Direct Methods:</strong> Positivity (<code>ρ ≥ 0</code>) and discrete atomicity link normalized structure factors <code>E(h)</code> through probabilistic triplet invariants: <code>φ(h) ≈ φ(k) + φ(h−k)</code>.",
      phNote_patterson: "<strong>Patterson Method:</strong> Transforming <code>|F|²</code> with <code>φ = 0</code> yields peaks at all interatomic vectors <code>u = r_i − r_j</code>. Heavy-atom cross-vectors scale as <code>Z_i · Z_j</code>, towering over light-atom noise.",
      phNote_flip: "<strong>Charge Flipping (Oszlányi &amp; Sütő, 2008):</strong> Repeats an FFT loop: replace calculated <code>|F_c|</code> with measured <code>|F_obs|</code> (keeping <code>φ</code>), inverse FFT, flip density below threshold (<code>ρ &lt; δ → −ρ</code>), forward FFT—converging rapidly with zero space-group bias!",
      phNote_sad: "<strong>SAD / MAD &amp; MR (Taylor, 2003):</strong> Anomalous dispersion (<code>f′ + if″</code>) splits Bijvoet pairs to intersect Harker phase circles and pin down <code>φ</code>; alternatively, Molecular Replacement aligns a known/AlphaFold homolog.",
      phNote_expand: "<strong>Structure Expansion:</strong> Starts from a tiny partial core or heavy atoms, iteratively computes <code>2F_o − F_c</code> / <code>Δρ</code> maps, adds newly revealed peaks, and refines phases outward until the whole molecule resolves.",
      phNote_ai: "<strong>AI / Deep Learning Phasing (PhAI, Larsen et al., 2024):</strong> A neural network trained on millions of synthetic crystal structures predicts phases <code>φ(hkl)</code> directly from measured amplitudes <code>|F(hkl)|</code>, working even with sparse/incomplete datasets!",
      lab5dCitation: `References: G. L. Taylor, <em>Acta Cryst.</em> (2003) <strong>D59</strong>, 1881–1890; G. Oszlányi &amp; A. Sütő, <em>Acta Cryst.</em> (2008) <strong>A64</strong>, 123–134; A. S. Larsen, T. Rekis &amp; A. Ø. Madsen, <em>Science</em> <strong>385</strong>, 522–528 (2024).`,

      ch34Title: "3.4 Practical Crystallography: Errors, Pitfalls & Validation",
      ch34Body: `
        <p>Even with modern automated software, real crystal structures often present subtle traps. Every crystallographer should check for these common errors and pitfalls before publishing:</p>
        <ul>
          <li><strong>Wrong Space Group / Missed Symmetry:</strong> Choosing a lower-symmetry subgroup (e.g. solving in <code>P1</code> or <code>Cc</code> instead of centrosymmetric <code>C2/c</code>) causes extreme parameter correlations, unstable bond lengths, and false polarity. Always verify symmetry with tools like <code>PLATON / ADDSYM</code>.</li>
          <li><strong>Crystal Twinning:</strong> Two or more crystal domains intergrow in a fixed orientation relationship (merohedral or non-merohedral twinning). Unrecognized twinning causes R-factors to stall around <code>15–25%</code> and mimics extra symmetry!</li>
          <li><strong>Disorder &amp; Solvent Modeling:</strong> Flexible alkyl chains, anions (e.g. <code>PF₆⁻</code>, <code>BF₄⁻</code>), or co-crystallized solvent molecules often occupy multiple orientations, producing elongated thermal ellipsoids and requiring split-site occupancy refinement.</li>
          <li><strong>Wrong Atom Assignment:</strong> Mistaking <code>N</code> for <code>O</code> or <code>C</code> makes the isotropic displacement parameter <code>U_iso</code> anomalously small (assigned atom too light) or anomalously large (assigned atom too heavy).</li>
          <li><strong>CIF Validation &amp; Publication Quality Requirements (IUCr / CCDC <code>checkCIF</code> &amp; wwPDB):</strong>
            <ul>
              <li><em>Small Molecules (IUCr / CCDC checkCIF):</em> Requires <strong>completeness ≥ 98–99%</strong> up to <code>sinθ_max / λ ≥ 0.60 Å⁻¹</code> (d ≤ 0.84 Å; for Cu Kα <code>2θ ≥ 135.4°</code>, for Mo Kα <code>2θ ≥ 50.5°</code>), high data-to-parameter ratio (&gt;10:1), low <code>R₁</code> (&lt; 0.05–0.07) &amp; <code>wR₂</code>, Goodness-of-Fit <code>S ≈ 1.0</code>, clean difference map (<code>|Δρ_max| &lt; 1 e/Å³</code>), Flack parameter <code>x ≈ 0.0 ± 0.05</code> for chiral crystals, and <strong>zero unexplained Level A/B alerts</strong> in IUCr <code>checkCIF</code> before CCDC deposition.</li>
              <li><em>Proteins &amp; Macromolecules (wwPDB Validation):</em> Evaluated on resolution, overall/outer-shell completeness (&gt;95%), <code>CC₁/₂</code> (&gt;0.3–0.5 in outer shell), <code>R_work</code> / <code>R_free</code> gap (&lt; 0.05), realistic bond-length/angle RMSD, minimal Ramachandran outliers (&lt; 0.5%), low MolProbity clashscore, and well-behaved B-factors.</li>
            </ul>
          </li>
        </ul>
        <div class="cite-inline"><strong>Sources:</strong> Open validation guides via ${CITE_COD}, ${CITE_IUCR_PAMP}, and the standard textbook references below.</div>
      `,

      ch35Title: "3.5 Special Topics: Twinning & Commensurate / Incommensurate Structures",
      ch35Body: `
        <h4>1. Crystal Twinning</h4>
        <p>A <strong>twin</strong> consists of two or more intergrown domains of the same crystal species related by a definite symmetry operation (the <strong>twin law</strong>) not belonging to the crystal's own point group. In reciprocal space, the diffraction pattern is the weighted sum of domain intensities (for twin fraction <code>α</code>, SHELXL <code>BASF</code>):</p>
        <div class="eq-box">I<sub>obs</sub>(h) = (1 − α) |F(h)|² + α |F(R<sub>twin</sub> h)|² &nbsp;&nbsp;&nbsp;(0 ≤ α ≤ 0.5)</div>
        <ul>
          <li><strong>Merohedral Twinning:</strong> Reciprocal lattices of both domains overlap <em>exact-on-exact</em> (common in high-symmetry tetragonal, trigonal, hexagonal, cubic crystals). Spots look completely single—yet R-factors stall (~15–25%) and diffraction symmetry appears artificially too high!</li>
          <li><strong>Pseudo-merohedral Twinning:</strong> Lattice geometry mimics higher symmetry (e.g. monoclinic with <code>β ≈ 90°</code>), causing slight spot splitting at high 2θ.</li>
          <li><strong>Non-merohedral Twinning:</strong> Distinct domains tilted by an arbitrary angle; reciprocal lattices overlap only partially (e.g. cracked/grown-together plates), requiring multi-domain indexing (HKLF 5 format).</li>
        </ul>
        <h4>2. Commensurate vs. Incommensurate Modulated Structures</h4>
        <p>Real crystals can develop periodic atomic displacements <code>u(n) = A sin(2π q·n + φ)</code> (or occupational waves) superimposed on a basic average lattice. This generates weak <strong>satellite reflections</strong> flanking each main Bragg reflection <strong>H</strong>:</p>
        <div class="eq-box"><strong>G = h a* + k b* + l c* + m q</strong> &nbsp;&nbsp;&nbsp;(<em>m</em> = 0 main reflection; <em>m</em> = ±1, ±2, … satellite reflections)</div>
        <ul>
          <li><strong>Commensurate Modulation (Rational q):</strong> When <code>q = p/r</code> is a simple fraction (e.g. <code>q = 1/2</code> or <code>1/3</code>), the modulation locks into register with the host lattice every <em>r</em> unit cells—forming a true 3D periodic <strong>superstructure</strong> (supercell = <em>r × a</em>).</li>
          <li><strong>Incommensurate Modulation (Irrational q):</strong> When <code>q</code> is irrational (e.g. <code>1/φ ≈ 0.618</code>), the wave never repeats in 3D! Yet diffraction remains sharp and discrete—crystallographers describe these aperiodic crystals cleanly in <strong>(3+1)D superspace</strong>.</li>
        </ul>
        <div class="cite-inline"><strong>Sources:</strong> ${CITE_IUCR_DICT} ("Twin", "Incommensurate structure") &amp; ${CITE_BILBAO} superspace resources.</div>
      `,
      lab6aTitle: "Twinning & Commensurate / Incommensurate Modulation Lab",
      tabSpTwin: "Crystal Twinning",
      tabSpMod: "Commensurate vs. Incommensurate",
      lblTwinType: "Twinning Type",
      optTwinMero: "Merohedral (Exact overlap of reciprocal lattices)",
      optTwinPseudo: "Pseudo-merohedral (Slight spot splitting)",
      optTwinNonMero: "Non-merohedral (Tilted distinct twin domains)",
      lblTwinFrac: "Twin Fraction α (BASF)",
      lblTwinAngle: "Domain Misorientation (°)",
      lblModPreset: "Modulation Vector q",
      optModHalf: "Commensurate: q = 1/2 (2× supercell)",
      optModThird: "Commensurate: q = 1/3 (3× supercell)",
      optModGolden: "Incommensurate: q = 1/φ ≈ 0.618 (aperiodic!)",
      optModSqrt2: "Incommensurate: q = √2 − 1 ≈ 0.414 (aperiodic!)",
      lblModQ: "q (in units of a*)",
      lblModAmp: "Modulation Amplitude A",
      lab6aCitation: `Reference: Twinning &amp; (3+1)D modulated superspace per ${CITE_IUCR_DICT} &amp; ${CITE_BILBAO}.`,

      quizTitle: "Self-Check Quiz (100-Question Bank per Level)",
      quizIntro: "Ten questions are drawn randomly from a 100-question bank at each level. Select \"Next Random 10\" to generate a new assessment set; each explanation cites its corresponding textbook section.",
      quizTabBeginner: "Beginner (100 bank)",
      quizTabIntermediate: "Intermediate (100 bank)",
      quizTabAdvanced: "Advanced (100 bank)",
      quizRefreshBtn: "↻ Next Random 10",
      quizResetBtn: "Reset Set",
      quizBankMetaFmt: "Showing {shown} random questions · Bank: {total} · Seen in cycle: {seen}/{total}",
      contactTitle: "Leave a Private Message",
      contactIntro: "Have a question or suggestion? Send a private message to the site owner. Your email is used solely to send you an automated reply notification—the owner's contact details remain completely private.",
      btnOwnerInbox: "Owner Inbox",
      lblReaderName: "Your Name",
      lblReaderEmail: "Your Email (for reply notification)",
      lblMsgTopic: "Topic / Chapter",
      lblMsgBody: "Private Message",
      btnSendMsg: "Send Private Message",
      msgPrivacyNote: "🔒 Stored privately on the server. Not visible to other readers.",
      ownerModalTitle: "Owner Private Inbox & Auto-Reply",
      ownerLoginDesc: "Sign in with your server owner password to view reader messages and send private replies (which automatically email a notification to the reader without exposing your contact info).",
      lblOwnerPass: "Owner Password",
      btnOwnerSignIn: "Sign In",
      btnRefreshInbox: "Refresh",
      btnOwnerLogout: "Sign Out",
      msgSentOk: "Your private message was received! You will receive an email notification when the owner replies.",
      msgErrLocal: "Backend server not detected (you are viewing static files directly). Run `python server.py` locally to enable private message storage and email notifications.",
      msgErrGeneric: "Unable to send message right now. Please check your input or server status.",
      inboxCountLabel: "Total private messages:",
      inboxEmpty: "No reader messages yet.",
      lblReplyPlaceholder: "Write your private reply (an email notification will automatically be sent to the reader)...",
      btnSendReply: "Send Reply & Notify Reader",
      lblRepliedBadge: "Replied",
      lblNotifiedBadge: "Email Sent",
      lblLocalPreviewBadge: "Local Preview (Configure SMTP/Resend for live email)",
      citationsTitle: "Citations, Non-Profit Educational Sources & Further Reading",
      citationsBody: `
        <p>All interactive simulations and vector diagrams on this website were built locally using HTML5 Canvas and SVG. All definitions, crystallographic conventions, and educational content are cross-referenced with the following authoritative <strong>non-profit</strong> scientific and educational websites:</p>
        <ul>
          <li><strong>International Union of Crystallography (IUCr) — Teaching Pamphlets:</strong> Peer-reviewed introductory booklets covering lattices, symmetry, reciprocal space, and diffraction. <a href="https://www.iucr.org/what-we-do/education/pamphlets" target="_blank" rel="noopener noreferrer">https://www.iucr.org/what-we-do/education/pamphlets</a></li>
          <li><strong>IUCr Online Dictionary of Crystallography:</strong> Standard definitions of crystal, lattice, Miller indices, Ewald sphere, and space groups. <a href="https://dictionary.iucr.org/" target="_blank" rel="noopener noreferrer">https://dictionary.iucr.org/</a></li>
          <li><strong>RCSB Protein Data Bank — PDB-101 Guide to Understanding PDB Data:</strong> Non-profit structural biology guide to X-ray crystallography, structure factors, phases, and R-factors. <a href="https://pdb101.rcsb.org/learn/guide-to-understanding-pdb-data/contents" target="_blank" rel="noopener noreferrer">https://pdb101.rcsb.org/learn/guide-to-understanding-pdb-data/contents</a></li>
          <li><strong>Bilbao Crystallographic Server:</strong> Open academic server maintained by the University of the Basque Country for the 230 space groups and symmetry tables. <a href="https://cryst.ehu.es/" target="_blank" rel="noopener noreferrer">https://cryst.ehu.es/</a></li>
          <li><strong>Crystallography Open Database (COD):</strong> Open-access collection of small-molecule and inorganic crystal structures (CIF files). <a href="https://www.crystallography.net/cod/" target="_blank" rel="noopener noreferrer">https://www.crystallography.net/cod/</a></li>
          <li><strong>Cambridge Crystallographic Data Centre (CCDC) — Education &amp; Outreach:</strong> Non-profit educational teaching materials and 3D structural chemistry modules. <a href="https://www.ccdc.cam.ac.uk/community/education-and-outreach/" target="_blank" rel="noopener noreferrer">https://www.ccdc.cam.ac.uk/community/education-and-outreach/</a></li>
          <li><strong>American Mineralogist Crystal Structure Database (AMCSD):</strong> Peer-reviewed mineral crystal structures (MSA &amp; MAC). <a href="https://www.rruff.net/amcsd" target="_blank" rel="noopener noreferrer">https://www.rruff.net/amcsd</a> (<a href="https://rruff.info/about/about_general.php" target="_blank" rel="noopener noreferrer">about</a>)</li>
          <li><strong>ASM Materials Platform for Data Science (Pearson's Crystal Data):</strong> Starting 2025, Pearson's Crystal Data is available as an online version through ASM International as the crystal structure part of MPDS. <a href="https://asm.mpds.io/#start" target="_blank" rel="noopener noreferrer">https://asm.mpds.io/#start</a></li>
          <li><strong>Kevin Cowtan's Book of Fourier Transforms (YSBL, Univ. of York):</strong> Classic interactive pictorial guide to 2D Fourier transforms and phase dominance. <a href="http://www.ysbl.york.ac.uk/~cowtan/fourier/fourier.html" target="_blank" rel="noopener noreferrer">http://www.ysbl.york.ac.uk/~cowtan/fourier/fourier.html</a></li>
          <li><strong>Key Phasing Literature:</strong> G. L. Taylor, <em>Acta Cryst.</em> (2003) <strong>D59</strong>, 1881–1890 (<a href="https://doi.org/10.1107/S0907444903017815" target="_blank" rel="noopener noreferrer">DOI</a>); G. Oszlányi &amp; A. Sütő, <em>Acta Cryst.</em> (2008) <strong>A64</strong>, 123–134 (<a href="https://doi.org/10.1107/S0108767307046028" target="_blank" rel="noopener noreferrer">DOI</a>); A. S. Larsen, T. Rekis &amp; A. Ø. Madsen, <em>Science</em> <strong>385</strong>, 522–528 (2024).</li>
        </ul>
        <h4>Top 5 Classic Crystallography Textbook References</h4>
        <p><em>All prose, equations, and interactive simulations on this site are original educational works created independently without reproducing copyrighted text or figures.</em></p>
        <ol>
          <li><strong>Carmelo Giacovazzo et al.</strong>, <em>Fundamentals of Crystallography</em> (3rd ed., Oxford University Press / IUCr, 2011) — comprehensive mathematical reference covering symmetry, diffraction theory, reciprocal space, phasing, and modulated/macromolecular structures.</li>
          <li><strong>Werner Massa</strong>, <em>Crystal Structure Determination</em> (2nd ed., Springer, 2004, trans. Robert O. Gould) — practical step-by-step guide to unit cell reduction, space groups, data collection/reduction, refinement, and pitfalls.</li>
          <li><strong>George H. Stout &amp; Lyle H. Jensen</strong>, <em>X-Ray Structure Determination: A Practical Guide</em> (2nd ed., Wiley, 1989) — classic treatment of crystal geometry, Fourier transforms, Patterson/direct methods, and error analysis.</li>
          <li><strong>Christopher Hammond</strong>, <em>The Basics of Crystallography and Diffraction</em> (4th ed., Oxford University Press / IUCr, 2015) — clear introduction to lattices, symmetry, reciprocal space, and diffraction for materials science and physics.</li>
          <li><strong>William Clegg</strong>, <em>X-Ray Crystallography</em> (2nd ed., Oxford Chemistry Primers, Oxford University Press, 2015) — concise modern overview of single-crystal X-ray diffraction and structure validation.</li>
        </ol>
      `,
      optMillerCubic: "Cubic (a=b=c=4.0 Å, 90°)",
      optMillerTetra: "Tetragonal (a=b=4.0, c=5.6 Å, 90°)",
      optMillerOrtho: "Orthorhombic (a=3.5, b=4.5, c=5.5 Å, 90°)",
      optMillerHex: "Hexagonal (a=b=4.0, c=5.6 Å, γ=120°)",
      optMillerTrig: "Trigonal R (a=b=c=4.4 Å, α=β=γ=75°)",
      optMillerMono: "Monoclinic (a=4.6, b=3.8, c=5.2 Å, β=106°)",
      optMillerTri: "Triclinic (a=3.8, b=4.5, c=5.3 Å, 80°/105°/112°)",
      optSym1: "1 (Identity)",
      optSym2: "2 (2-fold / 180°)",
      optSym3: "3 (3-fold / 120°)",
      optSym4: "4 (4-fold / 90°)",
      optSym5: "5 (5-fold / 72° — Forbidden in periodic lattices!)",
      optSym6: "6 (6-fold / 60°)",
      optBraggCustom: "Custom",
      optEwaldP: "Primitive (P) — All (hk0) allowed",
      optEwaldI: "Body-Centered (I) — h+k = even only",
      optEwaldF: "Face-Centered (F) — h, k same parity",
      optFTrue: "True |F(h)| + True Phases φ(h) (Exact Crystal)",
      optFZero: "True |F(h)| + Zero Phases φ=0 (Phase Lost!)",
      optFRand: "True |F(h)| + Random Phases (Noise!)",
      optFUnit: "Uniform |F(h)|=1 + True Phases (Peaks Survive!)",
      footerText: `Crystallography · Bilingual Open Educational Resource (EN / 繁體中文) · Citations linked to non-profit scientific repositories`
    },

    /* ======================================================================
       TRADITIONAL CHINESE (繁體中文)
       ====================================================================== */
    "zh-Hant": {
      siteTitle: "晶體學",
      siteSubtitle: "從入門到進階 · 互動式雙語教材",
      navBeginner: "初學入門",
      navIntermediate: "進階核心",
      navAdvanced: "高階專題",
      navContact: "私訊提問",
      navCitations: "引用來源",
      tocTitle: "課程目錄",
      level1Label: "第一階段 · 初學入門",
      level2Label: "第二階段 · 進階核心",
      level3Label: "第三階段 · 高階專題",
      resourcesLabel: "學習資源",
      ch11Toc: "1.1 什麼是晶體？",
      nobelToc: "1.1b X 射線繞射諾貝爾獎年表",
      ch12Toc: "1.2 七大晶系與十四種布拉菲晶格",
      ch13Toc: "1.3 密勒指數與晶面",
      ch21Toc: "2.1 點群與晶體對稱性",
      ch22Toc: "2.2 空間群、螺旋軸與滑移面",
      ch23Toc: "2.3 X射線、勞厄方程式與布拉格定律",
      ch24Toc: "2.4 實驗儀器：光源、測角儀與偵測器",
      ch25Toc: "2.5 同步輻射、微米測繪與極端條件 XRD",
      ch26Toc: "2.6 中子繞射與勞厄（白光/粉紅光）繞射",
      ch27Toc: "2.7 晶體學資料庫（粉末與單晶）",
      ch31Toc: "3.1 倒晶格與埃瓦爾德球",
      ch32Toc: "3.2 結構因子與電子密度",
      ch33Toc: "3.3 相位問題（相角問題）與結構精修",
      ch34Toc: "3.4 實務錯誤、陷阱與驗證",
      ch35Toc: "3.5 孿晶與調制結構（公度/非公度）",
      quizToc: "互動自我測驗",
      contactToc: "私訊網站作者",
      citationsToc: "非營利引用與參考連結",

      heroKicker: "開放雙語科學 · EN / 繁體中文",
      lblSiteViews: "瀏覽人次",
      lblUniqueVisitors: "訪客數",
      heroTitle: "晶體學：從原子晶格到傅立葉相位重建",
      heroLead: "探索對稱性、X射線繞射與傅立葉數學如何揭示礦物、小分子與蛋白質的三維原子結構。直接在瀏覽器中操作 3D 晶胞、密勒晶面、布拉格波前與埃瓦爾德球。",
      heroWelcomeNote: "<strong>關於本網站：</strong>本網站為開放式雙語（英文／繁體中文）晶體學教育資源，旨在透過原創學理闡述與即時互動模擬，協助學生、研究人員與科學讀者建立從基礎原子晶格、對稱理論至現代同步輻射、自由電子雷射與人工智慧解相位之嚴謹概念。若您發現任何疏誤、欲建議增補主題或提出改進意見，歡迎<a href=\"#contact-owner\">傳送私訊給編者 →</a>。",
      heroStartBtn: "從初學階段開始",
      heroLabBtn: "前往 3D 互動實驗室",
      level1Tag: "01 / 初學入門",
      level2Tag: "02 / 進階核心",
      level3Tag: "03 / 高階專題",
      track1Title: "晶格與晶面",
      track1Desc: "晶胞參數、七大晶系、十四種布拉菲晶格，以及 (hkl) 密勒指數。",
      track2Title: "對稱性與繞射",
      track2Desc: "32 種點群、230 種空間群、系統消光與布拉格定律。",
      track3Title: "倒易空間與相位",
      track3Desc: "埃瓦爾德球、結構因子 F(hkl)、電子密度圖與破解相位問題。",

      level1BannerTag: "第一階段 · 初學入門基礎",
      level1BannerTitle: "實空間：週期性、晶胞與晶面",
      level1BannerDesc: "認識晶體的本質，了解一個微小的重複盒子如何決定整顆宏觀晶體的幾何形態。",
      level2BannerTag: "第二階段 · 進階核心理論",
      level2BannerTitle: "對稱群理論與 X 射線繞射",
      level2BannerDesc: "掌握晶體對稱的嚴格數學限制，以及 X 射線如何在原子平面上產生建設性干涉。",
      level3BannerTag: "第三階段 · 高階晶體學",
      level3BannerTitle: "倒易空間、結構因子與相位問題",
      level3BannerDesc: "透過傅立葉變換連結繞射斑點與三維電子密度，理解科學家如何找回遺失的相位。",

      ch11Title: "1.1 什麼是晶體？",
      ch11Body: `
        <p>日常生活中我們常見石英、食鹽（NaCl）、鑽石與雪花那平坦閃亮的晶面；然而在原子尺度下，<strong>晶體（Crystal）</strong>最核心的定義是<em>長程週期性有序排列</em>。不同於原子位置雜亂的玻璃或液體（非晶體 / 非晶質），晶體將相同的原子團在三維空間中無限重複排列。</p>
        <div class="eq-box">晶體結構 (Crystal Structure) = 布拉菲晶格 (Lattice) + 基元 (Motif / Basis)</div>
        <h4>初學者核心概念</h4>
        <ul>
          <li><strong>晶格 (Lattice)：</strong>由純數學點構成的無限三維陣列，每個點的周圍環境完全相同。晶格平移向量可寫為 <code>R = n₁a + n₂b + n₃c</code>（<code>n₁, n₂, n₃</code> 為整數）。</li>
          <li><strong>基元 (Motif / Basis)：</strong>放置在每一個晶格點上的原子、離子或整個蛋白質分子。</li>
          <li><strong>晶胞 (Unit Cell)：</strong>由三個基向量 <strong>a, b, c</strong> 與夾角 <strong>α, β, γ</strong> 構成的最小平行六面體，能透過純平移無縫隙、不重疊地填滿整個三維空間。</li>
        </ul>
        <div class="callout"><strong>關於準晶體 (Quasicrystals)：</strong>自 1992 年起，國際晶體學聯合會（IUCr）將晶體定義擴展為「能產生離散繞射圖譜的固體」，因此也納入了具備長程有序卻無平移週期性的<em>準晶體（準晶）</em>。</div>
        <h4>為什麼晶體學如此重要？</h4>
        <p>晶體學是現代化學、物理學、材料科學、地球科學與結構生物學的基石（已催生超過 <strong>25 座諾貝爾獎</strong>）。由於三維原子結構直接決定物質的物理、化學與生物功能，晶體學使我們能夠：</p>
        <ul>
          <li><strong>藥物設計與解碼生命：</strong>解析酵素活性中心、病毒、DNA 雙螺旋與核糖體的三維結構，實現結構導向藥物設計。</li>
          <li><strong>研發先進材料：</strong>精準掌握鋰電池正極材料、鈣鈦礦太陽能電池、半導體、金屬有機框架（MOF）與合金中的原子通道。</li>
          <li><strong>確立絕對分子組態：</strong>提供新合成化學分子無可爭議的鍵長、鍵角、多晶型（Polymorphism）與絕對立體構型（手性）。</li>
        </ul>
        <div class="cite-inline"><strong>參考來源：</strong>定義依循 ${CITE_IUCR_DICT}（"Crystal", "Lattice"）與 ${CITE_IUCR_PAMP}。</div>
      `,
      diagLattice: "晶格 (純平移陣列)",
      diagMotif: "基元 (原子/分子)",
      diagCrystal: "晶體結構 (虛線為晶胞)",
      fig11Caption: `原創互動式 SVG 示意圖：<em>晶體 = 晶格 + 基元</em>。概念對齊 ${CITE_IUCR_DICT}。`,
      lab1aTitle: "物質四態比較動畫：氣體、液體、非晶質固體與晶體固體",
      statesTableHtml: `
        <table class="data-table">
          <thead><tr><th>物理 / 化學性質</th><th>氣體 (Gas)</th><th>液體 (Liquid)</th><th>固體（非晶質）</th><th>固體（晶體）</th></tr></thead>
          <tbody>
            <tr><td>原子排列有序度</td><td>完全無序、高速運動</td><td>僅短程有序</td><td>僅短程有序（凍結無序）</td><td><strong>三維長程週期性有序</strong></td></tr>
            <tr><td>形狀與體積</td><td>皆不固定</td><td>體積固定、形狀不固定</td><td>形狀與體積皆固定</td><td>形狀與體積皆固定</td></tr>
            <tr><td>可壓縮性 / 擴散性</td><td>極高 / 極快</td><td>低 / 中等</td><td>極低 / 極慢</td><td>極低 / 極慢</td></tr>
            <tr><td>熔化行為</td><td>—</td><td>—</td><td>漸進軟化（玻璃轉移溫度 <em>T<sub>g</sub></em>）</td><td>具銳利固定熔點（<em>T<sub>m</sub></em>）</td></tr>
            <tr><td>巨觀物理性質</td><td>等向性</td><td>等向性</td><td>通常為等向性</td><td>常具<strong>非等向性</strong>（隨方向不同）</td></tr>
            <tr><td>X 射線繞射圖譜</td><td>連續衰減背景</td><td>寬廣漫散光暈</td><td>寬緩漫散波包</td><td><strong>銳利離散布拉格斑點 / 繞射環</strong></td></tr>
          </tbody>
        </table>`,
      lab1bTitle: "晶體 vs. 準晶體動畫：實空間排列與繞射對稱性比較",
      qcReadout: "<strong>核心差異：</strong>傳統<em>晶體</em>具有嚴格的<strong>平移週期性</strong>，受限於晶體學限制定理（僅允許 1、2、3、4、6 重旋轉軸）。而<em>準晶體</em>（謝赫特曼發現，獲 2011 年諾貝爾化學獎）雖<strong>無平移週期性卻具長程取向有序</strong>，因此仍會產生銳利離散的繞射斑點，並能展現傳統晶體禁止的 <strong>5 重 / 10 重</strong>對稱！",
      nobelTitle: "X 射線繞射與晶體學諾貝爾獎年表",
      nobelBody: `
        <p>X 射線繞射與晶體學已橫跨物理、化學與生理醫學領域催生超過二十座諾貝爾獎，從 X 射線的發現一路推動 DNA、核糖體、準晶體與 AI 蛋白質預測等重大突破：</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>年份</th><th>獎項</th><th>得主</th><th>關鍵突破貢獻</th></tr></thead>
            <tbody>
              <tr><td><strong>1901</strong></td><td>物理</td><td>威廉·倫琴 (W. C. Röntgen)</td><td>發現 X 射線</td></tr>
              <tr><td><strong>1914</strong></td><td>物理</td><td>馬克斯·勞厄 (Max von Laue)</td><td>發現晶體對 X 射線產生繞射</td></tr>
              <tr><td><strong>1915</strong></td><td>物理</td><td>布拉格父子 (W. H. &amp; W. L. Bragg)</td><td>提出布拉格定律並以 X 射線解析晶體結構</td></tr>
              <tr><td><strong>1936</strong></td><td>化學</td><td>彼得·德拜 (Peter Debye)</td><td>以偶極矩及氣體 X 光/電子繞射研究分子結構</td></tr>
              <tr><td><strong>1962</strong></td><td>生醫</td><td>克里克、華生、威爾金斯</td><td>發現 DNA 雙螺旋結構（關鍵 X 光繞射照片源自富蘭克林與威爾金斯）</td></tr>
              <tr><td><strong>1962</strong></td><td>化學</td><td>佩魯茨、肯德魯</td><td>首度解析球狀蛋白質三維結構（血紅素與肌紅素）</td></tr>
              <tr><td><strong>1964</strong></td><td>化學</td><td>桃樂絲·霍奇金 (Dorothy Hodgkin)</td><td>以 X 射線解析盤尼西林、維生素 B₁₂ 等重要生化分子</td></tr>
              <tr><td><strong>1976</strong></td><td>化學</td><td>威廉·利普斯科姆 (W. N. Lipscomb)</td><td>解析硼烷晶體結構並闡明化學鍵理論</td></tr>
              <tr><td><strong>1982</strong></td><td>化學</td><td>亞倫·克魯格 (Aaron Klug)</td><td>發展晶體學電子顯微術並解析核酸–蛋白複合體</td></tr>
              <tr><td><strong>1985</strong></td><td>化學</td><td>豪普特曼、卡爾</td><td>發展直接法破解晶體學相位問題</td></tr>
              <tr><td><strong>1988</strong></td><td>化學</td><td>戴森霍費爾、胡貝爾、米歇爾</td><td>解析光合作用反應中心三維晶體結構</td></tr>
              <tr><td><strong>1997</strong></td><td>化學</td><td>博耶、沃克、斯科</td><td>闡明 ATP 合成酶機制（沃克解析 F₁-ATPase 晶體結構）</td></tr>
              <tr><td><strong>2003</strong></td><td>化學</td><td>阿格雷、麥金農</td><td>發現細胞膜水通道與離子通道（麥金農解析鉀離子通道結構）</td></tr>
              <tr><td><strong>2006</strong></td><td>化學</td><td>羅傑·科恩伯格 (Roger Kornberg)</td><td>解析真核細胞轉錄酵素 RNA 聚合酶 II 晶體結構</td></tr>
              <tr><td><strong>2009</strong></td><td>化學</td><td>拉馬克里希南、史泰茲、尤納斯</td><td>解析核糖體（Ribosome）原子結構與功能</td></tr>
              <tr><td><strong>2011</strong></td><td>化學</td><td>丹·謝赫特曼 (Dan Shechtman)</td><td>發現準晶體（無平移週期但具五重離散繞射）</td></tr>
              <tr><td><strong>2012</strong></td><td>化學</td><td>萊夫科維茨、科比爾卡</td><td>研究 G 蛋白偶聯受體（GPCR 晶體結構）</td></tr>
              <tr><td><strong>2024</strong></td><td>化學</td><td>貝克、哈薩比斯、江珀</td><td>計算蛋白質設計與 AlphaFold 預測（立基於數十年 wwPDB 晶體結構資料）</td></tr>
            </tbody>
          </table>
        </div>
        <div class="cite-inline"><strong>參考來源：</strong><a href="https://www.iucr.org/" target="_blank" rel="noopener noreferrer">國際晶體學聯合會 (IUCr)</a> 與 <a href="https://www.nobelprize.org/" target="_blank" rel="noopener noreferrer">NobelPrize.org</a>。</div>
      `,

      ch12Title: "1.2 七大晶系與十四種布拉菲晶格",
      ch12Body: `
        <p>每個三維晶胞都由六個晶格參數描述：三個邊長（<strong>a, b, c</strong>）與三個夾角（b–c 間為 <strong>α</strong>、a–c 間為 <strong>β</strong>、a–b 間為 <strong>γ</strong>）。依據晶體所具有的最低旋轉對稱性，所有晶體可歸納為<strong>七大晶系（7 Crystal Systems）</strong>。</p>
        <p>1848 年，法國物理學家布拉菲（Auguste Bravais）證明，在晶胞中加入體心（<strong>I</strong>）、面心（<strong>F</strong>）或底心（<strong>C</strong>）格點後，三維空間中不多不少正好存在 <strong>14 種布拉菲晶格（Bravais Lattices）</strong>；其餘組合皆可在數學上等價簡化為這 14 種之一。</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>晶系</th><th>邊長與夾角限制</th><th>布拉菲型式</th><th>最低必要對稱性</th></tr></thead>
            <tbody>
              <tr><td>立方晶系 / 等軸晶系 (Cubic)</td><td>a = b = c; α = β = γ = 90°</td><td>P, I, F</td><td>四個 3 重旋轉軸</td></tr>
              <tr><td>四方晶系 / 正方晶系 (Tetragonal)</td><td>a = b ≠ c; α = β = γ = 90°</td><td>P, I</td><td>一個 4 重（或 4̄）軸</td></tr>
              <tr><td>正交晶系 / 斜方晶系 (Orthorhombic)</td><td>a ≠ b ≠ c; α = β = γ = 90°</td><td>P, I, F, C</td><td>三個正交 2 重軸 / 鏡面</td></tr>
              <tr><td>六方晶系 (Hexagonal)</td><td>a = b ≠ c; α = β = 90°, γ = 120°</td><td>P</td><td>一個 6 重（或 6̄）軸</td></tr>
              <tr><td>三方晶系 / 菱方晶系 (Trigonal)</td><td>a = b = c; α = β = γ ≠ 90° (R)</td><td>R（或六方P）</td><td>一個 3 重旋轉軸</td></tr>
              <tr><td>單斜晶系 (Monoclinic)</td><td>a ≠ b ≠ c; α = γ = 90°, β ≠ 90°</td><td>P, C</td><td>一個 2 重軸或鏡面 m</td></tr>
              <tr><td>三斜晶系 (Triclinic)</td><td>a ≠ b ≠ c; α ≠ β ≠ γ</td><td>P</td><td>僅 1 或 1̄</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout"><strong>定義晶胞的一般通則與晶胞參數排序慣例：</strong>
          <ul>
            <li><strong>兩大黃金準則 — 最高對稱性與最小體積：</strong>選取晶胞時，必須先選擇能完整展現晶格<strong>最高對稱性</strong>的晶胞；而在符合相同最高對稱性的候選晶胞中，選擇<strong>體積最小</strong>者。<em>補充說明：</em>慣用帶心晶胞（<em>I, F, C, R<sub>hex</sub></em>）雖為初級晶胞體積的 2–4 倍，卻因能清晰呈現完整對稱性及 90°/120° 簡潔晶軸而被優先採用！</li>
            <li><strong>右手坐標系：</strong>三個基向量 <strong>a, b, c</strong> 須滿足右手定則（<strong>a × b · c &gt; 0</strong>），夾角對應於對邊：<strong>α</strong>（b–c）、<strong>β</strong>（a–c）、<strong>γ</strong>（a–b）。</li>
            <li><strong>參數排序標準：</strong>選取能展現最高對稱性的最小晶胞。<em>三斜晶系</em>（Niggli 約化晶胞）依 <code>a ≤ b ≤ c</code> 排序，並使三角同為銳角或同為鈍角；<em>單斜晶系</em>以唯一對稱軸為 <strong>b</strong> 軸（<code>α = γ = 90°, β ≥ 90°</code>）；<em>正交晶系</em>常依 <code>a &lt; b &lt; c</code> 排序（除非空間群對稱固定軸向，如 <code>Pna2₁</code> 將 2₁ 軸定於 <strong>c</strong> 軸）；<em>四方/六方晶系</em>則固定以 4 重或 6 重旋轉軸為 <strong>c</strong> 軸（<code>a = b ≠ c</code>）。</li>
          </ul>
        </div>
        <div class="callout"><strong>三方晶系 (R) 與六方晶系 (H) 的關係與換算（可於 Lab 1.2 實作！）：</strong>原始菱方晶胞滿足 <code>aᵣ = bᵣ = cᵣ, αᵣ = βᵣ = γᵣ ≠ 90°</code>（<code>Z = 1</code>）。因 90°/120° 坐標軸更易於計算與繪圖，晶體學家常將其轉換為三倍體積的<strong>六方晶胞（H，obverse 設定）</strong>（<code>Z = 3</code>，額外格點位於 <code>(2/3, 1/3, 1/3)</code> 與 <code>(1/3, 2/3, 2/3)</code>）：
          <br><code>aₕ = 2 aᵣ sin(αᵣ / 2)</code>， &nbsp; <code>cₕ = aᵣ √[3(1 + 2 cos αᵣ)]</code>， &nbsp; <code>Vₕ = 3 Vᵣ</code>。
          <br>反向換算：<code>aᵣ = (1/3)√(3aₕ² + cₕ²)</code>， &nbsp; <code>cos αᵣ = (cₕ² − 1.5aₕ²) / (cₕ² + 3aₕ²)</code>。
        </div>
      `,

      lab1Title: "3D 七大晶系、布拉菲晶格與三方/六方換算器",
      lblTrigonalSetting: "三方晶系晶軸設定 (R ↔ H)",
      optTrigRH: "R ↔ H 3D 嵌套轉換（同一點陣：1V ↔ 3V）",
      optTrigR: "菱方初級晶胞 (R) — aᵣ, αᵣ (1V, Z=1)",
      optTrigH: "六方三倍晶胞 (H, obverse) — aₕ, cₕ (3V, Z=3)",
      lblRhBlend: "R ↔ H 框法過渡切換",
      btnAnimRh: "動畫演示 R ↔ H 轉換",
      rhLegR: "菱方初級晶胞 (R, 1V, Z=1)",
      rhLegH: "六方三倍晶胞 (H, obverse, 3V, Z=3)",
      rhLegInt: "2 個內部格點",
      lblTrigToHex: "對應之六方三倍晶胞 (H)",
      lblHexToTrig: "對應之菱方初級晶胞 (R)",
      btnResetView: "重設視角",
      labDragHint: "拖曳滑鼠可旋轉 3D 晶胞",
      lblCrystalSystem: "晶系選擇",
      lblCentering: "布拉菲帶心型式",
      lblSystem: "晶系",
      lblCellVol: "晶胞體積 V",
      lblLatPts: "每晶胞格點數 (Z)",
      lblConstraints: "幾何限制",
      sys_cubic: "立方晶系 (Cubic)",
      sys_tetragonal: "四方晶系 (Tetragonal)",
      sys_orthorhombic: "正交晶系 (Orthorhombic)",
      sys_hexagonal: "六方晶系 (Hexagonal)",
      sys_trigonal: "三方/菱方晶系 (Trigonal)",
      sys_monoclinic: "單斜晶系 (Monoclinic)",
      sys_triclinic: "三斜晶系 (Triclinic)",
      cen_P: "P — 簡單晶格 (1 個格點)",
      cen_I: "I — 體心晶格 (2 個格點)",
      cen_F: "F — 面心晶格 (4 個格點)",
      cen_C: "C — 底心晶格 (2 個格點)",
      cen_R: "R — 菱方晶格 (1 個格點)",
      con_cubic: "a = b = c, α = β = γ = 90°",
      con_tetragonal: "a = b ≠ c, α = β = γ = 90°",
      con_orthorhombic: "a ≠ b ≠ c, α = β = γ = 90°",
      con_hexagonal: "a = b ≠ c, α = β = 90°, γ = 120°",
      con_trigonal: "a = b = c, α = β = γ ≠ 90°",
      con_monoclinic: "a ≠ b ≠ c, α = γ = 90°, β ≠ 90°",
      con_triclinic: "無對稱性幾何限制",
      lab1Citation: `參考來源：七大晶系與十四種布拉菲晶格分類依據 ${CITE_IUCR_DICT} 與 ${CITE_CCDC}。`,

      ch13Title: "1.3 密勒指數 (hkl) 與晶面",
      ch13Body: `
        <p>晶體常沿著平坦的原子面劈裂，X 射線也從一組組平行的原子面發生繞射。為了唯一標記任意晶面族，我們使用<strong>密勒指數（Miller Indices，又稱米勒指數）<code>(hkl)</code></strong>：</p>
        <ol>
          <li>找出晶面在晶軸 <strong>a, b, c</strong> 上的分數截距 <code>(p, q, r)</code>（若平行某軸則截距為 <code>∞</code>）。</li>
          <li>取倒數：<code>(1/p, 1/q, 1/r)</code>（因為 <code>1/∞ = 0</code>，平行的軸對應指數為 0）。</li>
          <li>通分化為最小整數比 <code>(hkl)</code>；負截距會在數字上方加一橫線表示，例如 <code>(1<span class="miller-bar">1</span>1)</code>。</li>
        </ol>
        <div class="eq-box">正交/立方晶系晶面間距公式： 1 / d²(hkl) = h²/a² + k²/b² + l²/c²</div>
        <p>請留意核心的「倒數直覺」：<strong>密勒指數越大，晶面間距 <code>d(hkl)</code> 越小</strong>——代表晶胞被切得越細密！</p>
      `,
      lab2Title: "3D 密勒指數 (hkl) 晶面視覺化器",
      lblMillerCell: "晶系 / 晶胞形狀",
      lblMillerPlane: "密勒晶面",
      lblIntercepts: "晶軸截距",
      lblDSpacing: "晶面間距",
      millerInvalid: "(000) 不是有效的晶面，請至少設定一個非零指數。",
      lab2Citation: `參考來源：密勒指數定義依循 ${CITE_IUCR_DICT} ("Miller indices")。`,
      lab2bTitle: "六方晶系布拉菲-密勒四指數圖解與轉換器：(hkl) ↔ (hkil) 及 [UVW] ↔ [uvtw]",
      tabHexPlane: "晶面：(hkl) ↔ (hkil)",
      tabHexDir: "晶向：[UVW] ↔ [uvtw]",
      lab2bFormulas: `
        <div class="lab-legend-row">
          <strong>記號說明：</strong>圓括號 <code>(hkl) ↔ (hkil)</code> 代表<strong>晶面</strong>，方括號 <code>[UVW] ↔ [uvtw]</code> 代表<strong>晶向</strong>。冗餘第三基軸 <strong>a₃</strong> 與 <strong>a₁, a₂</strong> 互呈 120°，使對稱等價晶面族與晶向族具有一致的指數排列形式。
        </div>
        <div class="lab-legend-row">
          <strong>晶面轉換：</strong><code>i = −(h + k)</code> &nbsp;|&nbsp; 反向轉換略去 <code>i</code>：<code>(hkil) → (hkl)</code>
        </div>
        <div class="lab-legend-row">
          <strong>晶向轉換 (3 → 4)：</strong><code>u = (2U − V)/3</code>、<code>v = (2V − U)/3</code>、<code>t = −(u + v) = −(U + V)/3</code>、<code>w = W</code>（通分化最小整數）
          &nbsp;|&nbsp; <strong>(4 → 3)：</strong><code>U = u − t</code>、<code>V = v − t</code>、<code>W = w</code>
        </div>`,
      lab2bCitation: `參考來源：六方晶系布拉菲-密勒指數定義依循 ${CITE_IUCR_DICT}。`,

      ch21Title: "2.1 點群與晶體對稱性",
      ch21Body: `
        <p><strong>對稱操作（Symmetry Operation）</strong>是指讓晶體在空間移動後與自身完全重合的幾何變換。若變換過程中至少有一點保持不動，所有操作的集合即構成<strong>點群（Point Group）</strong>。赫爾曼–莫甘記號（Hermann–Mauguin notation，又稱國際記號）包含：</p>
        <ul>
          <li><strong>純旋轉軸 (<code>1, 2, 3, 4, 6</code>)：</strong>繞軸旋轉 <code>360°/n</code>。</li>
          <li><strong>鏡面 (<code>m</code>) 與反演中心 (<code>1̄</code>)：</strong>會反轉手性（Chirality）的操作（因此只含 L 型胺基酸的蛋白質晶體絕不會有 <code>m</code> 或 <code>1̄</code>！）。</li>
          <li><strong>旋轉反演軸 (<code>2̄ = m, 3̄, 4̄, 6̄</code>)：</strong>旋轉 <code>360°/n</code> 後再對原點做中心反演。</li>
        </ul>
        <div class="callout"><strong>晶體學限制定理（Crystallographic Restriction Theorem）：</strong>為何週期性晶體中沒有 5 重、7 重或更高重旋轉軸？因為要兼顧平移晶格週期性，必須滿足 <code>2 cos(2π/n)</code> 為整數，僅 <code>n = 1, 2, 3, 4, 6</code> 有解！組合後共得 <strong>32 種晶體學點群</strong>。</div>
      `,
      lab3Title: "點對稱操作與「被禁止的五重旋轉軸」",
      labClickHint: "在畫布上點擊或拖曳可移動手性基元",
      lblRotOrder: "旋轉軸次數 (n 重軸)",
      lblMirrorToggle: "加入鏡面對稱 (m)",
      lblTilingToggle: "顯示週期性晶格密鋪相容性",
      lblPointGroup2D: "二維點群",
      lblAsymCopies: "個等價基元",
      sym5Forbidden: "週期性晶體中禁止出現！正五邊形密鋪會留下縫隙——僅能出現於準晶體。",
      symAllowed: "允許的晶體學旋轉軸！可無縫密鋪二維/三維週期性空間。",
      lab3Citation: `參考來源：晶體學限制定理與 32 點群詳見 ${CITE_IUCR_PAMP} 與 ${CITE_BILBAO}。`,

      ch22Title: "2.2 空間群、螺旋軸與滑移面",
      ch22Body: `
        <p>當點群對稱與 14 種布拉菲晶格的平移週期性結合時，會誕生兩種在單一孤立分子中不存在的微觀對稱元素：</p>
        <ul>
          <li><strong>螺旋軸 (Screw Axes, <code>n_p</code>，如 <code>2₁, 3₁, 4₂, 6₃</code>)：</strong>繞軸旋轉 <code>360°/n</code> 的同時，沿軸平移 <code>p/n</code> 個晶胞週期。</li>
          <li><strong>滑移面 (Glide Planes, <code>a, b, c, n, d</code>)：</strong>經鏡面反映（反射）的同時，平行該鏡面平移半個晶格向量（或對角線 <code>n/d</code>）。</li>
        </ul>
        <p>將 32 種點群與 14 種布拉菲晶格及平移對稱元素結合，三維空間中恰好共有 <strong>230 種空間群（Space Groups）</strong>（收錄於《國際晶體學表》A 卷）。具有手性的生物大分子（蛋白質、DNA）不含鏡面與反演中心，因此僅能結晶於其中的 <strong>65 種手性空間群（Sohncke 空間群）</strong>（例如常見的 <code>P2₁2₁2₁</code> 或 <code>P2₁</code>）。</p>
        <h4>螺旋軸與滑移面的數學矩陣與向量公式（塞茲算符 {R | t}）</h4>
        <p>任何空間群微觀對稱操作皆可將分數坐標 <strong>r</strong> = (<em>x, y, z</em>)<sup>T</sup> 透過仿射變換表達如下：</p>
        <div class="eq-box">
          <span class="math-line"><strong>r′ = R r + t</strong> &nbsp;&nbsp;（塞茲記號：<strong>{R | t}</strong>，det(<strong>R</strong>) = +1 保持手性，−1 反轉手性）</span>
          <span class="math-line"><strong>螺旋軸 n<sub>p</sub>（∥ c）：</strong> &nbsp; <strong>r′ = R<sub>z</sub>(2π/n) r + (0, 0, p/n)<sup>T</sup></strong> &nbsp;&nbsp;［重複操作 <em>n</em> 次後等價於純平移 (0, 0, <em>p</em>)］</span>
          <span class="math-line"><strong>滑移面 g = {M | t<sub>g</sub>}（鏡面反射 + 平移）：</strong> &nbsp; <strong>r′ = M<sub>⊥</sub> r + t<sub>g</sub></strong> &nbsp;&nbsp;［<strong>M<sub>⊥</sub></strong> 為鏡面反射矩陣；<strong>t<sub>g</sub></strong> 為 ½ 晶格向量（或對角 <em>n/d</em>）］</span>
        </div>
        <p>以垂直 <strong>b</strong> 軸的滑移面為例（鏡面反射矩陣 <strong>M<sub>b</sub></strong> = diag(1, −1, 1)，將 (<em>x, y, z</em>) → (<em>x, −y, z</em>)），五種滑移面 (<em>a, b, c, n, d</em>) 分別疊加對應的面內平移向量 <strong>t<sub>g</sub></strong>：</p>
        <div class="eq-box">
          <span class="math-line"><strong>a 滑移面 (⊥ b)：</strong> &nbsp; r′ = M<sub>b</sub>r + (1/2, 0, 0)<sup>T</sup> = (x + 1/2, −y, z) &nbsp;&nbsp;⇒&nbsp; g² = T(<strong>a</strong>)</span>
          <span class="math-line"><strong>b 滑移面 (⊥ c)：</strong> &nbsp; r′ = M<sub>c</sub>r + (0, 1/2, 0)<sup>T</sup> = (x, y + 1/2, −z) &nbsp;&nbsp;⇒&nbsp; g² = T(<strong>b</strong>)</span>
          <span class="math-line"><strong>c 滑移面 (⊥ b)：</strong> &nbsp; r′ = M<sub>b</sub>r + (0, 0, 1/2)<sup>T</sup> = (x, −y, z + 1/2) &nbsp;&nbsp;⇒&nbsp; g² = T(<strong>c</strong>)</span>
          <span class="math-line"><strong>n 對角滑移面 (⊥ b)：</strong> &nbsp; r′ = M<sub>b</sub>r + (1/2, 0, 1/2)<sup>T</sup> = (x + 1/2, −y, z + 1/2) &nbsp;&nbsp;⇒&nbsp; g² = T(<strong>a + c</strong>)</span>
          <span class="math-line"><strong>d 金剛石滑移面 (⊥ b，限 F/I 帶心晶格)：</strong> &nbsp; r′ = M<sub>b</sub>r + (1/4, 0, 1/4)<sup>T</sup> = (x + 1/4, −y, z + 1/4) &nbsp;&nbsp;⇒&nbsp; g² = T((<strong>a + c</strong>)/2)</span>
        </div>
        <p><em>補充說明：</em>一般軸向滑移平移 <strong>a</strong>/2、<strong>b</strong>/2 或 <strong>c</strong>/2；<strong>n</strong> 滑移平移半條面對角線 (<strong>a+b</strong>)/2、(<strong>b+c</strong>)/2、(<strong>a+c</strong>)/2（立方/四方中亦含體對角線 (<strong>a+b+c</strong>)/2）；<strong>d</strong> 滑移平移四分之一對角線 (<strong>a±c</strong>)/4 等，且僅存在於帶心晶格（<strong>F</strong> 或 <strong>I</strong>），使其操作兩次（g²）恰等於該晶格的帶心平移向量！</p>
        <h4>系統消光的數學推導與公式（對照 Lab 2.2 與 Lab 3.2C）</h4>
        <p>當空間群對稱操作包含平移向量 <strong>t</strong> = <code>(u, v, w)</code> 時，晶胞內每個原子 <code>(x_j, y_j, z_j)</code> 皆會伴隨對稱等價原子 <code>R·r_j + t</code>。將兩者代入結構因子 <code>F(hkl) = Σ f_j exp[2πi(h·r_j)]</code>，會產生相位干涉倍乘項 <code>[1 + exp(2πi(h·t + …))]</code>：</p>
        <ul>
          <li><strong>晶格帶心消光（全域消光 Integral Absences）：</strong>
            <br>• <em>I</em> 體心晶格 <code>t = (1/2, 1/2, 1/2)</code>：<code>F(hkl) ∝ [1 + exp(πi(h+k+l))]</code> → 凡 <code>h + k + l = 2n + 1</code>（奇數）時 <code>F = 0</code>。
            <br>• <em>F</em> 面心晶格 <code>(1/2,1/2,0), (1/2,0,1/2), (0,1/2,1/2)</code>：<code>F ∝ 1 + (−1)^(h+k) + (−1)^(h+l) + (−1)^(k+l)</code> → <strong>唯有</strong> <code>h, k, l</code> 全為偶數或全為奇數時非零。
            <br>• <em>C</em> 底心晶格 <code>(1/2, 1/2, 0)</code>：<code>F ∝ [1 + (−1)^(h+k)]</code> → <code>h + k = 奇數</code>時消光。</li>
          <li><strong>螺旋軸消光（沿軸向 1D 系統消光 Serial Absences）：</strong>沿 <strong>c</strong> 軸的 <code>n_p</code> 螺旋軸將 <code>(x,y,z) → R_n(x,y) + (0, 0, z + p/n)</code>。針對軸向繞射點 <code>(00l)</code>（<code>h=k=0</code>），旋轉部分無相位差，總和為 <code>Σ_{m=0}^{n-1} exp(2πi · m · l · p / n)</code> → <strong>唯有</strong> <code>l · p / n ∈ ℤ</code> 時非零（例如沿 <strong>c</strong> 軸的 <code>2₁</code> 或 <code>4₂</code> 要求 <code>00l: l = 2n</code>；<code>4₁</code> 要求 <code>l = 4n</code>；<code>3₁/3₂</code> 要求 <code>l = 3n</code>；<code>6₃</code> 要求 <code>l = 2n</code>）。</li>
          <li><strong>滑移面消光（2D 晶帶消光 Zonal Absences）：</strong>垂直 <strong>b</strong> 軸的滑移面將 <code>(x, y, z) → (x + u, −y, z + w)</code>。在 <code>(h0l)</code> 晶帶（<code>k = 0</code>）上，<code>−y</code> 項消失，成對原子以 <code>[1 + exp(2πi(hu + lw))]</code> 干涉：
            <br>• <em>a</em> 滑移面 <code>(u=1/2, w=0)</code>：<code>h0l</code> 凡 <code>h = 奇數</code>消光（僅 <code>h = 2n</code> 出現）。
            <br>• <em>c</em> 滑移面 <code>(u=0, w=1/2)</code>：<code>h0l</code> 凡 <code>l = 奇數</code>消光。
            <br>• <em>n</em> 對角滑移面 <code>(u=1/2, w=1/2)</code>：<code>h0l</code> 凡 <code>h + l = 奇數</code>消光。
            <br>• <em>d</em> 金剛石滑移面 <code>(u=1/4, w=1/4)</code>：<code>h0l</code> 須滿足 <code>h + l = 4n</code>（並搭配帶心晶格）。</li>
        </ul>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>對稱元素</th><th>繞射點類別</th><th>出現條件 (Present)</th><th>系統消光條件 (Absent)</th></tr>
            </thead>
            <tbody>
              <tr><td><em>P</em>（簡單晶格）</td><td>hkl</td><td>所有整數</td><td>無消光</td></tr>
              <tr><td><em>I</em>（體心晶格）</td><td>hkl</td><td>h + k + l = 2n</td><td>h + k + l = 2n + 1（奇數）</td></tr>
              <tr><td><em>F</em>（面心晶格）</td><td>hkl</td><td>h, k, l 全偶數或全奇數</td><td>奇偶性混雜</td></tr>
              <tr><td><em>C</em> / <em>A</em> / <em>B</em>（底心晶格）</td><td>hkl</td><td>h+k=2n (C), k+l=2n (A), h+l=2n (B)</td><td>h+k=奇數 (C), k+l=奇數 (A), h+l=奇數 (B)</td></tr>
              <tr><td><em>R</em>（菱方晶格，六方軸 obverse）</td><td>hkl</td><td>−h + k + l = 3n</td><td>−h + k + l ≠ 3n</td></tr>
              <tr><td>2₁ 螺旋軸 ∥ b（或 4₂ ∥ c）</td><td>0k0（或 00l）</td><td>k = 2n（或 l = 2n）</td><td>k = 奇數（或 l = 奇數）</td></tr>
              <tr><td>3₁, 3₂ 螺旋軸 ∥ c（或 6₂, 6₄ ∥ c）</td><td>00l</td><td>l = 3n</td><td>l ≠ 3n</td></tr>
              <tr><td>4₁, 4₃ 螺旋軸 ∥ c</td><td>00l</td><td>l = 4n</td><td>l ≠ 4n</td></tr>
              <tr><td>6₁, 6₅ 螺旋軸 ∥ c</td><td>00l</td><td>l = 6n</td><td>l ≠ 6n</td></tr>
              <tr><td>6₃ 螺旋軸 ∥ c</td><td>00l</td><td>l = 2n</td><td>l = 奇數</td></tr>
              <tr><td><em>a</em> 滑移面 ⊥ b（平移 a/2）</td><td>h0l</td><td>h = 2n</td><td>h = 奇數</td></tr>
              <tr><td><em>b</em> 滑移面 ⊥ c（平移 b/2）</td><td>hk0</td><td>k = 2n</td><td>k = 奇數</td></tr>
              <tr><td><em>c</em> 滑移面 ⊥ b（平移 c/2）</td><td>h0l</td><td>l = 2n</td><td>l = 奇數</td></tr>
              <tr><td><em>n</em> 對角滑移面 ⊥ b（平移 (a+c)/2）</td><td>h0l</td><td>h + l = 2n</td><td>h + l = 奇數</td></tr>
              <tr><td><em>d</em> 金剛石滑移面 ⊥ b（平移 (a±c)/4，F/I 晶格）</td><td>h0l</td><td>h + l = 4n（F 晶格亦須 h,l 同偶）</td><td>h + l ≠ 4n</td></tr>
            </tbody>
          </table>
        </div>
        <div class="cite-inline"><strong>參考來源：</strong>230 種空間群資料可於非營利平台 ${CITE_BILBAO} 免費查詢，生物晶體學介紹見 ${CITE_PDB101}；詳細推導請見文末五大教科書參考書目。</div>
      `,
      lab3bTitle: "3D 螺旋軸與滑移面互動視覺化器",
      btnAnimateOp: "動畫演示對稱操作",
      lblSymElement: "空間群微觀對稱元素",
      lblOpProgress: "操作進度",
      optSg21: "螺旋軸 2₁（沿 c 軸：旋轉 180° + 平移 c/2）",
      optSg31: "螺旋軸 3₁（沿 c 軸：旋轉 +120° + 平移 c/3）",
      optSg32: "螺旋軸 3₂（沿 c 軸：旋轉 +240° + 平移 c/3，左手螺旋）",
      optSg41: "螺旋軸 4₁（沿 c 軸：旋轉 90° + 平移 c/4）",
      optSg42: "螺旋軸 4₂（沿 c 軸：旋轉 90° + 平移 c/2）",
      optSg63: "螺旋軸 6₃（沿 c 軸：旋轉 60° + 平移 c/2）",
      optSgGa: "滑移面 a ⊥ b（鏡射 + 沿 a 平移 a/2）",
      optSgGc: "滑移面 c ⊥ b（鏡射 + 沿 c 平移 c/2）",
      optSgGn: "對角滑移面 n ⊥ b（鏡射 + 平移 (a+c)/2）",
      optSgGd: "金剛石滑移面 d ⊥ b（鏡射 + 平移 (a+c)/4）",
      lblCoordRule: "分數坐標變換規則",
      lblExtinction: "對應系統消光條件",
      sgHandChiral: "保留手性（Chiral — 蛋白質等生物手性分子可存在）",
      sgHandInvert: "反轉手性（鏡像異構體 L → R）",
      lab3bCitation: `參考來源：坐標變換與系統消光規則依據 ${CITE_BILBAO} 與 ${CITE_IUCR_DICT}。`,

      ch23Title: "2.3 X射線、勞厄方程式與布拉格定律",
      ch23Body: `
        <p>為何觀測原子必須使用 X 射線（<code>λ ≈ 0.5–2.5 Å</code>）而非可見光（<code>4000–7000 Å</code>）？因為繞射效應要求入射波波長必須與原子鍵長（<code>~1–3 Å</code>）相當。光子能量 <code>E</code>（keV）與波長 <code>λ</code>（Å）滿足普朗克–愛因斯坦轉換關係：</p>
        <div class="eq-box">X 射線能量換算：  E (keV) = hc / λ ≈ 12.3984 / λ (Å)   [Cu Kα: 1.5418 Å (8.04 keV)，Mo Kα: 0.7107 Å (17.45 keV)]</div>
        <h4>從一維/三維勞厄方程式到布拉格定律</h4>
        <p>從一維點陣散射出發推廣至三維晶軸向量 <strong>a, b, c</strong>，只有當三條<strong>勞厄方程式（Laue Equations）</strong>對整數 <code>h, k, l</code> 同時成立時，散射波（方向單位向量 <strong>S₀, S</strong>）才會發生三維建設性干涉（相長干涉）：</p>
        <div class="eq-box">勞厄方程式：  a·(S − S₀) = hλ,    b·(S − S₀) = kλ,    c·(S − S₀) = lλ</div>
        <p>布拉格父子證明上述向量條件等價於平行晶面（間距為 <code>d</code>）的鏡面反射，第二層光線多走 <code>2d sinθ</code> 的光程：</p>
        <div class="eq-box">布拉格定律：  nλ = 2d sinθ  (n = 1, 2, 3, …)   |   平方二次式（正交晶系）： sin²θ = (λ²/4)(h²/a² + k²/b² + l²/c²)</div>
        <p>由此可見解析度極限：因為 <code>sinθ ≤ 1</code>，波長 <code>λ</code> 所能解析的最細微晶面間距為 <code>d_min = λ / 2</code>。</p>
      `,
      lab4Title: "布拉格定律與波干涉即時模擬器",
      btnSnapBragg: "對齊 n=1 繞射峰",
      lblXraySource: "X 射線光源 / 能量 (5–50 keV)",
      lblXrayEnergy: "光子能量 E (keV)",
      optBraggSync: "同步輻射：1.0000 Å (12.40 keV)",
      optBraggHigh: "高能同步輻射：0.3542 Å (35.00 keV)",
      optBraggCustom: "自訂能量",
      braggPast90: "θ > 90° 已超過背向散射，對稱於 180°−θ",
      lblTwoTheta: "繞射散射角",
      braggConstructive: "建設性干涉（相長干涉）— 出現布拉格繞射峰",
      braggDestructive: "破壞性干涉（相消干涉）— 兩波完全抵銷",
      braggOffPeak: "非布拉格角 — 波形部分相消",
      lab4Citation: `參考來源：布拉格繞射幾何與靶材波長參考 ${CITE_IUCR_PAMP} 與 ${CITE_PDB101}。`,

      ch24Title: "2.4 實驗儀器演進：X 射線光源、測角儀、偵測器與樣品架設",
      ch24Body: `
        <h4>1. X 射線光源的演進與應用</h4>
        <ul>
          <li><strong>封閉式 X 光管 (Sealed Tube)：</strong>電子束撞擊固定水冷銅靶（8.04 keV）或鉬靶（17.45 keV）。結構穩定、維護成本低，但輝度受限於靶材熔點散熱。</li>
          <li><strong>旋轉陽極靶 (Rotating Anode)：</strong>高速旋轉金屬陽極分散熱負載，通量提升約 5–10 倍，常用於實驗室蛋白質與微小晶體繞射。</li>
          <li><strong>微焦斑與液態金屬射流光源 (Microfocus &amp; Metal-Jet)：</strong>將電子束聚焦於微米靶或熔融 Ga/In/Sn 液態金屬射流，不熔靶即可逼近小型同步輻射輝度。</li>
          <li><strong>同步輻射儲存環（第三代與第四代聚頻磁鐵）：</strong>相對論性電子束通過週期性磁場之<em>聚頻磁鐵（Undulator）</em>，產生高準直度且能量連續可調（<code>5–50+ keV</code>）之 X 射線。第三代儲存環（如早期 ESRF、APS、SPring-8）峰值輝度約 <code>10¹⁹–10²⁰</code>；第四代繞射極限儲存環（採用多彎曲消色差 MBA 磁格，如 MAX IV、ESRF-EBS、APS-U）則達 <code>10²¹–10²²</code> photons s⁻¹ mm⁻² mrad⁻² (0.1% BW)⁻¹。</li>
          <li><strong>X 射線自由電子雷射 (XFEL)：</strong>由線性加速器驅動 SASE 產生飛秒級相干脈衝，峰值輝度達 <code>10³²–10³³</code> photons s⁻¹ mm⁻² mrad⁻² (0.1% BW)⁻¹（如 LCLS、European XFEL），約較第四代儲存環高出 <code>10¹⁰–10¹¹</code> 倍，實現室溫序列飛秒晶體學（「破壞前繞射」）。</li>
        </ul>
        <h4>2. 測角儀設計 (Goniometer)</h4>
        <ul>
          <li><strong>歐拉環測角儀 (Eulerian Cradle Goniometer，四圓 χ, φ, ω, 2θ)：</strong>經典全圓弧或半圓弧搖籃設計（如 Huber / Enraf-Nonius CAD4），將 φ 軸架設於垂直 χ 圓環上，可達倒易空間各方位，但大型 χ 圓環容易遮擋二維偵測器或與低溫氮氣流碰撞。</li>
          <li><strong>Kappa (κ) 測角儀：</strong>以傾斜 <code>50°</code> 的 κ 臂取代大型 χ 環，釋出開闊空間讓面偵測器、顯微鏡與低溫裝置近距離配置，同時保有完整多軸精確定位。</li>
          <li><strong>單軸 (φ/ω) 主軸測角儀：</strong>高通量同步輻射光束線搭配無快門快速面偵測器的標準配置，將微米級晶體的機械偏心誤差（Sphere of confusion）降至最低。</li>
          <li><strong>粉末繞射測角儀：</strong>包含反射式平板 <em>Bragg–Brentano</em>（<code>θ/2θ</code>）與穿透式毛細管 <em>Debye–Scherrer</em> 幾何。</li>
        </ul>
        <h4>3. 偵測器：從單點計數器到混合像素陣列</h4>
        <ul>
          <li><strong>早期設計：</strong>X 光底片（Weissenberg / 旋進相機）→ 單點閃爍或正比計數器（一次只能量測一個繞射點，耗時數週）。</li>
          <li><strong>過渡期面偵測器：</strong>影像板（Image Plate）與光纖錐耦合 CCD 偵測器，將收資料時間從數天縮短至數小時。</li>
          <li><strong>現代 CMOS 與混合像素光子計數偵測器 (HPC，如 Pilatus / Eiger)：</strong>直接將 X 射線光子轉為數位計數，具備<strong>零讀取雜訊</strong>與微秒級死時間，可在數分鐘內完成無快門連續掃描。</li>
          <li><strong>電荷積分型混合像素偵測器 (JUNGFRAU detector)：</strong>由瑞士保羅謝勒研究所（PSI）研發，具備逐像素自動三段增益切換功能，兼顧單光子靈敏度與超高動態範圍（每像素單脈衝最高可達 <code>10⁴</code> 光子不飽和），已成為 XFEL 飛秒脈衝與超高通量同步輻射繞射的指標性偵測器。</li>
        </ul>
        <h4>4. 樣品架設方式（傳統 vs. 現代技術）</h4>
        <ul>
          <li><strong>傳統室溫架設：</strong>將晶體黏於極細玻璃纖維尖端，或將對空氣敏感之晶體封入薄壁 Lindemann 玻璃毛細管中。</li>
          <li><strong>現代低溫急凍架設 (Cryo-Mounting)：</strong>以低背景尼龍環或微影聚合物環（MiTeGen）搭配抗凍劑/石蠟油撈取晶體，於 <code>100 K</code> 液氮冷氣流中急速冷凍。</li>
          <li><strong>高壓與粉末樣品：</strong>極端高壓研究使用金剛石對頂砧（DAC）；粉末繞射則使用旋轉硼矽酸鹽毛細管或零背景矽晶圓樣品盤。</li>
        </ul>
        <div class="cite-inline"><strong>參考來源：</strong>${CITE_IUCR_PAMP}；${CITE_PDB101}；${CITE_IUCR_DICT}。</div>
      `,
      lab3cTitle: "初學者儀器演進圖解：X 射線光源、測角儀、偵測器與樣品架設",
      tabInstSources: "X 射線光源（輝度圖表）",
      tabInstGoni: "測角儀結構",
      tabInstDet: "偵測器演進",
      tabInstMount: "樣品架設方式",
      instNote_sources: "<strong>各世代光源光譜輝度比較（photons s⁻¹ mm⁻² mrad⁻² [0.1% BW]⁻¹）：</strong>封閉式 X 光管（<code>~10⁸</code>）→ 旋轉陽極靶（<code>~10¹⁰</code>）→ 液態金屬射流（<code>~10¹²</code>）→ 第三代同步輻射聚頻磁鐵（<code>~10²⁰</code>，如 APS、SPring-8）→ 第四代 MBA 同步輻射聚頻磁鐵（<code>~10²²</code>，如 ESRF-EBS、MAX IV、APS-U）→ XFEL 峰值輝度（<code>~10³³</code>，如 LCLS、European XFEL）。",
      instNote_goniometers: "<strong>定位機構權衡：</strong>經典<em>歐拉環測角儀</em>具完整四圓自由度，惟大型 χ 圓環可能遮蔽二維偵測器；<em>Kappa（κ ≈ 50°）</em>架構可釋出近距離偵測空間；<em>單軸（φ/ω）</em>主軸則為同步輻射微米光束提供最小機械偏心誤差。",
      instNote_detectors: "<strong>偵測器演進：</strong>單點計數器逐點掃描繞射峰；CCD 面偵測器可擷取二維影像但具讀取雜訊；現代<em>混合像素光子計數偵測器</em>（Pilatus、Eiger）消除讀取雜訊，而電荷積分型 <em>JUNGFRAU</em> 更支援逐像素三段自動增益切換以因應高強度 XFEL 脈衝。",
      instNote_mounting: "<strong>樣品架設演進：</strong>傳統室溫玻璃纖維與毛細管多已由低背景 <em>100 K 低溫環</em>取代，以降低輻射損傷與熱位移模糊；極端高壓研究則將樣品封裝於靜水壓<em>金剛石對頂砧（DAC）</em>中。",
      lab3cCitation: `參考來源：ESRF-EBS、MAX IV、APS-U 與 LCLS 設施規格；${CITE_IUCR_PAMP}、${CITE_PDB101} 與 PSI 偵測器文件。`,

      ch25Title: "2.5 同步輻射光源、微米 XRD 測繪與極端條件／時間解析晶體學",
      ch25Body: `
        <h4>實驗室光源與同步輻射光源比較</h4>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>比較項目</th><th>實驗室光源（X 光管 / 金屬射流）</th><th>同步輻射光束線（第三／第四代）</th></tr></thead>
            <tbody>
              <tr><td>取得性與成本</td><td>校內全天候可用、單次成本低</td><td>須經同儕審查競爭光束線時段</td></tr>
              <tr><td>通量與光束大小</td><td>通量中等；光束約 50–300 μm</td><td>高出 10⁴–10⁶ 倍；可聚焦至微米/奈米光束（1–20 μm）</td></tr>
              <tr><td>波長調變能力</td><td>固定靶材譜線（Cu Kα 8.04 keV, Mo Kα 17.45 keV）</td><td>能量連續可調（5–50+ keV），支援 SAD/MAD 與低吸收高能繞射</td></tr>
              <tr><td>單晶繞射 (SCXRD)</td><td>常規晶體（&gt;50 μm）與銅靶絕對組態測定</td><td>微晶（&lt;10 μm）、大分子、MOF 與高壓 DAC 實驗</td></tr>
              <tr><td>粉末繞射 (PXRD)</td><td>晶相鑑定與 Rietveld 精修（FWHM ~0.05–0.1°）</td><td>超高角解析度（&lt;0.005°），適用從頭指標化、PDF 與毫秒級臨場動力學</td></tr>
            </tbody>
          </table>
        </div>
        <h4>單晶與粉末繞射之核心應用</h4>
        <ul>
          <li><strong>單晶 X 射線繞射 (SCXRD)：</strong>測定三維原子坐標、鍵長/鍵角、手性藥物絕對構型（Flack 參數）、有機金屬中間體、MOF 主客體孔道及蛋白質–配體複合結構。</li>
          <li><strong>粉末 X 射線繞射 (PXRD)：</strong>晶相鑑定（比對 ICDD PDF-5+ 與 COD）、Rietveld 定量相分析、藥物多晶型與鹽類篩選、<em>臨場 (operando)</em> 電極相變、晶粒尺寸/微應變分析與礦物學鑑定。</li>
        </ul>
        <h4>高度仰賴同步輻射光源之現代 X 射線實驗</h4>
        <p>實驗室儀器適合常規篩選與晶體品質檢核，但下列前沿方法高度依賴第三、四代聚頻磁鐵光束線之超高輝度、微米聚焦、高能量與連續可調波長：</p>
        <ul>
          <li><strong>微米與奈米晶體繞射 (&lt;10 μm)：</strong>微小蛋白質、MOF、沸石與藥物晶體於實驗室光束下散射極弱，經微米/奈米聚焦光束（1–20 μm）可於數秒內取得完整數據。</li>
          <li><strong>可調能量反常散射解相位 (SAD / MAD)：</strong>將光子能量調至 Se、Fe、Zn、Br 或原生 S 的吸收邊緣，打破弗里德爾定律直接求解蛋白質相位。</li>
          <li><strong>超高角解析度粉末繞射與 PDF 全散射：</strong>毛細管 PXRD 可達 <code>FWHM &lt; 0.005°</code> 進行未知粉末從頭解結構；高能光束（60–100 keV）支援非晶態與奈米材料對分佈函數 (PDF) 分析。</li>
          <li><strong><em>臨場 (Operando / In Situ)</em> 毫秒級動力學：</strong>即時追蹤鋰電池充放電相變、高溫催化反應、MOF 氣體吸附與成核結晶路徑。</li>
          <li><strong>共振 X 射線散射 (RXS) 與電荷密度分析：</strong>元素選擇性氧化態/軌域有序性測定，以及 <code>d &lt; 0.45 Å</code> 超高解析度價電子密度分析。</li>
          <li><strong>高通量自動化藥物片段篩選：</strong>機械手臂一天可收測數百至數千組蛋白質–配體晶體，加速結構導向藥物設計。</li>
          <li><strong>空間解析結構測繪（柔性晶體與元件）：</strong>以微米/奈米聚焦同步輻射光束垂直穿透樣品（射入圖面 ⊗），由一側連續橫向掃描至另一側，定量繪製<strong>柔性晶體</strong>、光電薄膜與電極中的晶胞連續變形、帕松效應、晶格傾斜與彈性應變梯度（詳見 <strong>Lab 2.5</strong>）。</li>
        </ul>
        <h4>同步輻射單晶繞射 (SCXRD) 之工業界應用</h4>
        <ul>
          <li><strong>製藥與生技產業：</strong>微晶原料藥（API）結構測定、多晶型與共晶篩選、新藥法規所需之絕對立體組態驗證，以及自動化蛋白質–配體片段篩選。</li>
          <li><strong>石化、催化與多孔材料：</strong>解析工業沸石、MOF 與異相觸媒單晶，<em>臨場 (operando)</em> 掌握活性中心與客體分子吸附機制。</li>
          <li><strong>能源與電池材料：</strong>高能微米 SCXRD 追蹤單一正極/固態電解質晶粒與鈣鈦礦晶體於操作中的相變、缺陷遷移與局部應變。</li>
          <li><strong>半導體、OLED 與柔性電子：</strong>測繪<strong>柔性有機晶體</strong>、光電元件與應變半導體異質結構中之晶胞變形、孿晶與彈性應變。</li>
          <li><strong>航太、冶金與精密化工：</strong>鑑定實驗室光源無法解析的微米級夾雜物、金屬間析出相、特用顏料與農化活性分子。</li>
        </ul>
        <h4>極端條件與時間解析晶體學（整併自原 §3.6）</h4>
        <p>現代同步輻射與 XFEL 光束線將單晶繞射拓展至靜態常壓或 100 K 以外的領域，直接觀測極端高壓、光照激發、超快反應與微晶流體的動態結構：</p>
        <ul>
          <li><strong>高壓晶體學（金剛石對頂砧 DAC）：</strong>將微小晶體置於充滿靜水壓傳壓介質（如 Ne、He 或 4:1 甲醇–乙醇）的金屬墊片孔內，以雙鑽石頂砧加壓至 <strong>1–100+ GPa</strong>。壓力可藉由<strong>紅寶石 R₁ 螢光位移公式</strong>（Mao et al., 1986）臨場標定：<code>P(GPa) = (1904 / 7.665)[(λ / 694.25)<sup>7.665</sup> − 1]</code>。搭配高能 X 射線（≥20–50 keV）可穿透鑽石並壓縮倒易空間繞射錐，顯著提升 DAC 狹窄視窗內之資料完整度。</li>
          <li><strong>光激晶體學 (Photocrystallography)：</strong>於低溫下以 UV/可見光持續照射，使樣品產生亞穩激發態（如配位異構、自旋交叉、固態 [2+2] 環加成）。透過亮暗態相減之<strong>光差值電子密度圖</strong>（<code>Δρ = F<sub>light</sub> − F<sub>dark</sub></code>），可直接判定激發態分子的三維構型。</li>
          <li><strong>幫浦–探測時間解析晶體學 (Pump–Probe / TR)：</strong>以超短雷射<strong>幫浦脈衝</strong>於 <code>t = 0</code> 觸發反應，再於精準延遲之<strong>幫浦–探測時間延遲（Pump–Probe Time Delay）</strong><code>Δt</code>（XFEL 飛秒至同步輻射毫秒）射入 X 射線<strong>探測脈衝</strong>擷取繞射影像，逐步重建瞬態中間體與催化機制。</li>
          <li><strong>序列晶體學 (SFX / SSX)：</strong>透過液體射流、黏稠 LCP 噴嘴或固定晶片陣列，將成千上萬顆水合微晶/奈米晶連續送入光束，每次命中記錄一張隨機取向快照並指標化合併。搭配 XFEL 飛秒脈衝實現<em>「破壞前繞射」</em>，可於室溫下取得低輻射損傷之亞微米晶體結構。</li>
        </ul>
        <div class="callout"><strong>XFEL 與同步輻射之互補：</strong>當脆弱次微米奈米晶受到顯著輻射損傷，或反應動力學落於飛秒尺度（<code>10⁻¹⁵ s</code>）時，須仰賴 <strong>X 射線自由電子雷射（XFEL）</strong>提供極高寫瞬峰值輝度與超短脈衝寬度。</div>
        <div class="cite-inline"><strong>參考來源：</strong>Mao et al. (1986) <em>J. Geophys. Res.</em> 91:4673；${CITE_IUCR_PAMP}、${CITE_COD} 與 ${CITE_PDB101}。</div>
      `,
      lab3dTitle: "同步輻射微米 XRD 結構測繪與極端條件／時間解析晶體學實驗室",
      tabFrMap: "微米 XRD 結構測繪",
      lblMapPos: "光束橫向掃描位置（外側 → 內側）",
      lblMapBend: "柔性晶體彎曲曲率",
      lab3dLegend: `
        <div class="lab-legend-row">
          <strong>物理說明：</strong>微米聚焦同步輻射 X 光束垂直射入圖面（<strong>⊗，射入紙面</strong>），於彎曲之<strong>柔性晶體</strong>左側<strong>外弧凸面（拉應力）</strong>、中央<strong>中性軸</strong>至右側<strong>內弧凹面（壓應力）</strong>之間來回連續掃描。右側即時截面晶胞以原創層狀雙體堆積示意，隨光束位置<em>連續</em>呈現層間距伸縮與橫向帕松效應變化。
        </div>`,
      lab3dCitation: `參考來源：同步輻射微米繞射應變測繪、Mao (1986) 紅寶石 R₁ 壓力標定公式、${CITE_IUCR_PAMP} 與 XFEL 序列晶體學資源。`,
      tabFrDac: "高壓 (DAC)",
      tabFrPhoto: "光激晶體學",
      tabFrPump: "幫浦–探測 (TR)",
      tabFrSerial: "序列晶體學 (SFX/SSX)",
      lblDacP: "壓力 P (GPa)",
      lblPhotoLed: "UV / 可見光 LED 照射開啟",
      lblPhotoConv: "激發態轉換率 (%)",
      lblPumpDt: "幫浦–探測時間延遲 Δt",
      lblSerialRate: "射流命中率 (%)",
      btnSerialReset: "重設累積影像數",
      frLegend_dac: `<strong>高壓金剛石對頂砧 (DAC)：</strong>靜水壓壓縮會使紅寶石 R₁ 螢光線依 Mao et al. (1986) 公式向長波長位移。使用高能 X 射線（≥20–50 keV）可提升 DAC 視窗內之倒易空間完整度。`,
      frLegend_photo: `<strong>光激晶體學：</strong>低溫下持續光照使樣品維持穩定激發態比例，藉由差值傅立葉圖（<code>Δρ = F<sub>light</sub> − F<sub>dark</sub></code>）可定位光誘導之結構變化。`,
      frLegend_pump: `<strong>幫浦–探測時間延遲 (Δt)：</strong>光學幫浦脈衝於 <code>t = 0</code> 觸發結構轉變，藉由調整 X 射線探測脈衝之延遲時間 <code>Δt</code> 可於飛秒至毫秒尺度連續取樣反應中間態。`,
      frLegend_serial: `<strong>序列晶體學 (SFX / SSX)：</strong>從連續輸送的微晶流體中擷取大量隨機取向靜態繞射快照並合併，透過「破壞前繞射」大幅降低累積輻射劑量。`,

      ch26Title: "2.6 中子繞射與勞厄（白光 / 粉紅光）繞射",
      ch26Body: `
        <h4>1. 中子繞射 vs. X 射線繞射</h4>
        <p>X 射線主要由<strong>電子雲</strong>散射（散射因子 <em>f</em> 隨原子序 <em>Z</em> 單調上升，且隨 sinθ/λ 增大而衰減）；而<strong>中子</strong>則主要透過強核力由<strong>原子核</strong>散射，並透過中子自旋與未成對電子的磁矩產生磁散射！</p>
        <div class="eq-box">
          <span class="math-line">熱中子德布羅意波長： &nbsp; <strong>λ (Å) = h / (m<sub>n</sub> v) = 0.286 / √E (eV)</strong> &nbsp;&nbsp;［E ≈ 25 meV 時 λ ≈ 1.8 Å］</span>
          <span class="math-line">中子核散射結構因子： &nbsp; <strong>F<sub>N</sub>(hkl) = Σ b<sub>c,j</sub> exp[2πi(h·r<sub>j</sub>)] exp[−B<sub>j</sub>(sinθ/λ)²]</strong></span>
        </div>
        <ul>
          <li><strong>同位素與輕元素（H / D）高靈敏度：</strong>相干散射長度 <em>b<sub>c</sub></em> 隨核種呈非單調變化（NIST 數據）：<code>¹H = −3.74 fm</code>、<code>²H (D) = +6.67 fm</code>、<code>C = +6.65 fm</code>、<code>N = +9.36 fm</code>、<code>O = +5.80 fm</code>、<code>Fe = +9.45 fm</code>。透過氘代（Deuteration）可大幅降低 ¹H 的非相干背景雜訊，讓氫原子與 C、N、O 同樣清晰可見——極適合研究氫鍵網路、酵素質子化狀態與電池 Li⁺/O²⁻ 有序性！</li>
          <li><strong>散射強度不隨角度衰減：</strong>原子核（~10⁻⁵ Å）遠小於中子波長（~1 Å），故 <em>b<sub>c</sub></em> 不隨 sinθ/λ 下降，能提供銳利的高角度繞射數據。</li>
          <li><strong>磁結構探測：</strong>中子具自旋 ½ 與磁矩，可直接測定鐵磁、反鐵磁與螺旋磁有序所產生的磁繞射峰。</li>
        </ul>
        <h4>2. 勞厄繞射（白光 White Beam 與粉紅光 Pink Beam）</h4>
        <p>傳統單色光晶體學中，單一埃瓦爾德球面（半徑 <code>1/λ</code>）在晶體靜止時幾乎碰不到任何倒易格點，因此必須持續旋轉晶體。而在<strong>勞厄繞射（Laue Diffraction）</strong>中，以<strong>連續多波長光束</strong>照射靜止晶體：</p>
        <ul>
          <li><strong>白光光束（White Beam，寬頻如 0.4–2.5 Å）：</strong>在半徑 <code>1/λ<sub>max</sub></code> 與 <code>1/λ<sub>min</sub></code> 之間形成厚實的埃瓦爾德<em>球殼</em>，單次曝光即可同時激發數百個不同波長的繞射點！常用於背向反射定向晶體、飛秒/皮秒時間解析快照與飛行時間（TOF）中子勞厄實驗。</li>
          <li><strong>粉紅光光束（Pink Beam，窄頻寬 ΔE/E ≈ 1–10%）：</strong>高通量同步輻射聚頻磁鐵光束線的利器！相比單色光通量暴增 10–100 倍，同時避免寬白光嚴重的斑點重疊與高階諧波重疊（<code>nλ = 2d sinθ</code>），已成為<strong>時間解析</strong>與<strong>序列晶體學</strong>的主流光源。</li>
        </ul>
        <div class="cite-inline"><strong>參考來源：</strong>NIST 中子研究中心（NCNR）散射長度表；${CITE_IUCR_PAMP}（"Neutron diffraction" 與 "Laue method"）。</div>
      `,
      lab4bTitle: "中子 vs. X 射線散射與勞厄白光 / 粉紅光實驗室",
      btnToggleAnim: "暫停 / 播放",
      tabNlLaue: "勞厄繞射（白光 / 粉紅光）",
      tabNlNeutron: "X 射線 vs. 中子散射比較",
      lblLaueBeam: "光束頻譜模式",
      optLaueWhite: "白光光束（寬頻 0.4–2.5 Å，多波長）",
      optLauePink: "粉紅光（ΔE/E ≈ 5%，窄頻寬）",
      optLaueMono: "單色光（單一波長 λ = 1.0 Å）",
      lblLaueGeom: "幾何配置",
      optLaueTrans: "穿透式勞厄（偵測器位於晶體後方）",
      optLaueBack: "背向反射勞厄（單晶取向定位）",
      lblNeutronProbe: "重點比較項目",
      optNlBoth: "綜合比較（X 射線 f vs. 中子 b_c）",
      optNlIso: "同位素對比：¹H (−3.74 fm) vs. ²H / D (+6.67 fm)",
      optNlMag: "磁散射（未成對電子自旋有序）",
      nlLaueWhiteNote: "寬頻白光形成厚實埃瓦爾德球殼，靜止晶體即可同時讓大量晶面以各自對應波長 λ（彩色光束）滿足布拉格定律！",
      nlLauePinkNote: "粉紅光（ΔE/E ≈ 5%）通量較單色光高數十倍，且斑點重疊極低——是幫浦-探測與序列晶體學的最佳選擇！",
      nlLaueMonoNote: "單色光（λ = 1.0 Å）於晶體靜止時極少激發繞射，必須旋轉晶體才能掃掠倒易格點通過薄薄的埃瓦爾德球面。",
      nlNeutronBothNote: "X 射線 f(0)=Z 隨原子序線性增加（氫在重元素旁幾乎隱形）；中子 b_c 卻不規則分布，¹H 為負值（−3.74 fm），氘 ²H/D（+6.67 fm）幾乎與碳相當！",
      nlNeutronIsoNote: "同位素襯度調變：¹H 為 −3.74 fm（相位差 180°，呈負密度峰），²H/D 為 +6.67 fm（正密度峰）。氘代可讓蛋白質氫鍵一覽無遺。",
      nlNeutronMagNote: "磁中子繞射：中子自旋 ½ 會與未成對電子磁矩（如 Fe³⁺/Mn²⁺）作用，可直接觀測 X 射線無法偵測的反鐵磁超晶格繞射峰。",
      lab4bLegend: `
        <div class="lab-legend-row">
          <strong>數學符號定義：</strong>
          <span><code>f(0) = Z</code> = X 射線原子散射因子 [電子數 <strong>e⁻</strong>]（隨原子序線性增加）</span>
          <span><code>b<sub>c</sub></code> = 中子相干散射長度 [飛米 <strong>fm</strong>]（原子核散射，非單調分布且可為負值！）</span>
          <span><code>λ</code> = 波長 [Å]</span>
          <span><code>a<sub>chem</sub> / a<sub>mag</sub></code> = 化學晶胞 vs. 磁晶胞週期</span>
        </div>
        <div class="lab-legend-row">
          <strong>顏色與線條說明：</strong>
          <span><i class="leg-swatch" style="background:#2563eb;"></i>X 射線 <code>f(0)=Z</code> / 單色光束</span>
          <span><i class="leg-swatch" style="background:#059669;"></i>中子 <code>b<sub>c</sub> &gt; 0</code>（同相散射）</span>
          <span><i class="leg-swatch" style="background:#e11d48;"></i>中子 <code>b<sub>c</sub> &lt; 0</code>（如 <strong>¹H = −3.74 fm</strong>，相位反轉 180°！）</span>
          <span><i class="leg-swatch" style="background:#ec4899;"></i>粉紅光 (ΔE/E ≈ 5%)</span>
          <span><i class="leg-swatch" style="background:linear-gradient(90deg,#6366f1,#10b981,#f59e0b);"></i>白光光譜 (0.45–2.40 Å)</span>
          <span><i class="leg-dot" style="border:2px solid #f59e0b;background:transparent;"></i>橙色外環 = 諧波重疊點（λ 與 λ/2 同點重疊）</span>
        </div>`,
      lab4bCitation: `參考來源：NIST NCNR 相干散射長度數據（H, D, C, N, O, Fe）與 ${CITE_IUCR_PAMP}。`,

      ch27Title: "2.7 晶體學資料庫：粉末與單晶結構庫總覽",
      ch27Body: `
        <p>在進行解結構或發表論文前，晶體學家都會先檢索全球資料庫以確認化合物或礦物是否已被報導、比對晶胞參數，或對粉末混合物進行晶相鑑定。以下整理最具公信力的<strong>單晶（SCXRD）</strong>與<strong>粉末（PXRD）</strong>資料庫：</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>資料庫名稱</th><th>涵蓋領域與材料</th><th>類型</th><th>取用方式</th><th>檔案格式</th></tr>
            </thead>
            <tbody>
              <tr><td><strong><a href="https://www.ccdc.cam.ac.uk/" target="_blank" rel="noopener noreferrer">CSD (CCDC)</a></strong></td><td>小分子、有機、有機金屬、MOF（&gt;130 萬筆）</td><td>單晶 SCXRD</td><td><span class="db-badge db-sub">訂閱</span> 單筆 CIF 免費下載</td><td><code>.cif</code></td></tr>
              <tr><td><strong><a href="https://www.crystallography.net/cod/" target="_blank" rel="noopener noreferrer">COD</a></strong></td><td>有機、無機、有機金屬與礦物</td><td>SCXRD / 計算 PXRD</td><td><span class="db-badge db-open">開放</span> 免費</td><td><code>.cif</code></td></tr>
              <tr><td><strong><a href="https://icsd.products.fiz-karlsruhe.de/" target="_blank" rel="noopener noreferrer">ICSD</a></strong></td><td>無機晶體、陶瓷、氧化物與礦物（FIZ Karlsruhe）</td><td>SCXRD / PXRD</td><td><span class="db-badge db-sub">訂閱</span></td><td><code>.cif</code></td></tr>
              <tr><td><strong><a href="https://www.icdd.com/pdf-5/" target="_blank" rel="noopener noreferrer">ICDD PDF-5+</a></strong></td><td>最權威粉末晶相鑑定庫（無機＋有機 &gt;110 萬筆，原 JCPDS）</td><td>粉末 PXRD</td><td><span class="db-badge db-sub">訂閱</span></td><td>PDF / XML</td></tr>
              <tr><td><strong><a href="https://www.rruff.net/amcsd" target="_blank" rel="noopener noreferrer">AMCSD</a></strong></td><td>美國礦物學家晶體結構資料庫（MSA 與 MAC 維護）</td><td>SCXRD / PXRD</td><td><span class="db-badge db-open">開放</span> 免費</td><td><code>.cif</code> / <code>.amc</code></td></tr>
              <tr><td><strong><a href="https://rruff.net/" target="_blank" rel="noopener noreferrer">RRUFF</a></strong></td><td>經認證礦物資料庫：XRD＋拉曼/紅外光譜＋成分</td><td>PXRD / SCXRD</td><td><span class="db-badge db-open">開放</span> 免費</td><td><code>.xy</code> / <code>.cif</code></td></tr>
              <tr><td><strong><a href="https://www.wwpdb.org/" target="_blank" rel="noopener noreferrer">wwPDB</a></strong> (RCSB, PDBe, PDBj)</td><td>蛋白質、DNA、RNA 與大分子複合體</td><td>SCXRD / Cryo-EM / NMR</td><td><span class="db-badge db-open">開放</span> 免費</td><td><code>.mmcif</code> / <code>.pdb</code></td></tr>
              <tr><td><strong><a href="https://next-gen.materialsproject.org/" target="_blank" rel="noopener noreferrer">Materials Project</a></strong></td><td>第一原理 DFT 計算無機晶體與物性資料庫</td><td>理論 SCXRD</td><td><span class="db-badge db-open">開放</span> 免費</td><td><code>.cif</code> / JSON</td></tr>
              <tr><td><strong>Pearson's Crystal Data / <a href="https://asm.mpds.io/#start" target="_blank" rel="noopener noreferrer">ASM MPDS</a></strong></td><td>金屬、合金與金屬間化合物 — <em>自 2025 年起透過 ASM International 以線上版提供，作為 <a href="https://asm.mpds.io/#start" target="_blank" rel="noopener noreferrer">ASM Materials Platform for Data Science</a> 之晶體結構資料庫。</em></td><td>SCXRD / PXRD</td><td><span class="db-badge db-sub">訂閱</span></td><td><code>.cif</code></td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout"><strong>實務建議：</strong>拿到新單晶測完晶胞後，應立刻於 <strong>CSD</strong> 或 <strong>COD</strong> 比對晶胞參數，避免重複收測已知起始物或鹽類！粉末繞射晶相鑑定則將繞射峰位置（2θ / <em>d</em> 值）與相對強度對照 <strong>ICDD PDF-5+</strong>、<strong>COD</strong> 或 <strong>RRUFF</strong>。</div>
      `,

      ch31Title: "3.1 倒晶格與埃瓦爾德球",
      ch31Body: `
        <p>為了同時分析晶體中所有三維晶面，德國物理學家保羅·彼得·埃瓦爾德（Paul Peter Ewald）引入了<strong>倒晶格（Reciprocal Lattice）</strong>。實空間中的每一組晶面 <code>(hkl)</code> 都在倒易空間中化為一個單一向量點 <code>G(hkl) = ha* + kb* + lc*</code>，其方向垂直於該晶面，長度為 <code>|G| = 1 / d(hkl)</code>：</p>
        <div class="eq-box">a* = (b × c) / V,   b* = (c × a) / V,   c* = (a × b) / V   (其中 V = a · (b × c))</div>
        <p>以晶體位置 <code>C</code> 為球心、<code>1/λ</code> 為半徑畫出<strong>埃瓦爾德球（Ewald's Sphere，又稱厄瓦爾德球）</strong>，使球面通過倒易原點 <code>O*(000)</code>。當旋轉晶體使某個倒易格點 <code>(hkl)</code> 剛好落在球面上時，動量守恆條件 <code>|k₁ − k₀| = |G|</code> 成立，便會沿 <code>k₁</code> 方向射出一道布拉格繞射束！</p>
        <p><strong>系統消光（Systematic Absences / 選擇定則）：</strong>帶心晶格（<code>I, F, C</code>）、螺旋軸與滑移面會讓特定指數的繞射點完全破壞性干涉相消（例如體心 <code>I</code> 晶格凡是 <code>h + k + l = 奇數</code> 時強度為零）。這正是晶體學家判定空間群的黃金線索！</p>
        <h4>實驗數據收集與數據約化</h4>
        <ul>
          <li><strong>選晶與低溫裝樣：</strong>在偏光顯微鏡下挑選無裂痕、無孿晶的單晶（約 <code>0.05–0.3 mm</code>），置於尼龍環並在 <code>100 K</code> 液氮冷氣流下急速冷凍，以大幅抑制熱振動與輻射損傷。</li>
          <li><strong>面偵測器與積分：</strong>現代 CCD / CMOS / 混合像素偵測器隨晶體旋轉（<code>ω/φ</code> 掃描）連續擷取繞射影像，並積分出原始強度 <code>I_raw(hkl)</code>。</li>
          <li><strong>勞倫茲–偏振（Lp）與吸收修正：</strong>原始強度必須修正各繞射點通過埃瓦爾德球面的速度差異（Lorentz 因子）、X 射線偏振衰減，以及晶體自身對 X 射線的吸收（<code>exp(−μt)</code>，含重原子或使用軟 X 射線 Cu Kα 時尤為關鍵）。</li>
        </ul>
      `,
      lab5aTitle: "埃瓦爾德球、粉紅光頻寬與系統消光模擬器",
      btnToggleSpin: "自動旋轉晶體",
      lblCrystalRot: "晶體轉角 ω (°)",
      lblEwaldBeamMode: "光束模式（單色光 / 粉紅光 / 白光）",
      optEwaldMono: "單色光（ΔE/E ≈ 0.1%，銳利單球面）",
      optEwaldPink: "粉紅光（ΔE/E = 5%，窄頻寬球殼）",
      optEwaldWhite: "白光 / 勞厄光束（寬頻寬球殼）",
      lblBandwidth: "X 射線頻寬 ΔE/E (%)",
      lblExtinctionRule: "晶格帶心消光規則",
      lblEwaldR: "埃瓦爾德球半徑 1/λ",
      lblActiveSpots: "球殼內即時繞射點",
      lblNoneOnSphere: "目前 ω 角無點落於球殼內 — 請旋轉晶體或加寬頻寬！",
      lab5aCitation: `參考來源：埃瓦爾德球、粉紅光頻寬與消光條件依據 ${CITE_IUCR_DICT} 與 ${CITE_BILBAO}。`,

      ch32Title: "3.2 結構因子 F(hkl)、傅立葉變換與電子密度",
      ch32Body: `
        <p>X 射線實際上是被連續分布的電子雲散射，而非點狀原子核。為何傅立葉數學能連結繞射圖譜與三維晶體結構？因為晶體的電子密度 <code>ρ(x, y, z)</code> 在三維空間具有<strong>嚴格週期性</strong>（對任意晶格向量 <strong>R</strong> 皆滿足 <code>ρ(r + R) = ρ(r)</code>）。正如任何一維週期函數都可透過疊加正弦與餘弦波來合成（<strong>傅立葉合成 Fourier Synthesis</strong>），三維晶體的電子密度也是由無數個空間頻率恰好落在離散倒晶格 <code>(hkl)</code> 上的平面波疊加而成！</p>
        <p>每一道諧波的振幅 <code>|F(hkl)|</code> 與相位偏移 <code>φ(hkl)</code> 即構成複數<strong>結構因子 <code>F(hkl)</code></strong>（單一晶胞電子密度的傅立葉變換）：</p>
        <div class="eq-box">F(hkl) = ∫<sub>cell</sub> ρ(r) exp[2πi(h·r)] dV = Σ<sub>j=1..N</sub> f<sub>j</sub> · exp[2πi(hx<sub>j</sub> + ky<sub>j</sub> + lz<sub>j</sub>)] · exp[−B<sub>j</sub>(sinθ/λ)²] = |F(hkl)| e<sup>iφ(hkl)</sup></div>
        <p>其中 <code>f<sub>j</sub></code> 為原子散射因子（在 <code>θ=0</code> 時等於原子序 <code>Z</code>），<code>(x<sub>j</sub>, y<sub>j</sub>, z<sub>j</sub>)</code> 為分數坐標，<code>B<sub>j</sub></code> 為德拜-沃勒因子（Debye–Waller factor，又稱溫度因子）。執行<strong>三維逆傅立葉變換（傅立葉合成）</strong>，將各繞射階數的餘弦波重新相加，便能重建實空間電子密度：</p>
        <div class="eq-box">ρ(x, y, z) = (1/V) Σ<sub>h,k,l</sub> |F(hkl)| · cos[2π(hx + ky + lz) − φ(hkl)]</div>
        <p>在下方的 <strong>Lab 3.2A</strong> 中，勾選「顯示各階餘弦分波」即可直觀看見各個諧波如何合成銳利的原子峰；並可在 <strong>Lab 3.2C</strong> 親自計算 NaCl、鑽石、CsCl 與紅寶石（Ruby）的複數結構因子向量！</p>
      `,
      lab5bTitle: "一維傅立葉合成與「相位問題」實驗",
      lblPhaseMode: "傅立葉重建模式",
      lblResolution: "最大繞射階數 h_max",
      lblBfactor: "熱振動 B 因子",
      lblShowFourierWaves: "顯示各階餘弦分波（傅立葉合成疊加）",
      "fourierNote_true": "<span class='stat-ok'>完整精確重建：</span>重原子（S, x=0.25）與輕原子（O, x=0.62）皆清晰呈現。調高 h_max 可使峰形更銳利！",
      "fourierNote_zero-phase": "<span class='stat-bad'>相位歸零 (φ=0)：</span>振幅 100% 精準，卻在 x=0 出現假巨峰，真實原子位置完全消失！",
      "fourierNote_random-phase": "<span class='stat-bad'>隨機相位：</span>電子密度完全淪為雜訊，證明僅靠繞射強度無法定位原子。",
      "fourierNote_unit-amp": "<span class='stat-ok'>相位主導效應！</span>即使把所有振幅 |F(h)| 都強行設為常數，只要保留真實相位 φ(h)，兩個原子仍精準出現在 x=0.25 與 x=0.62！",
      lab5bLegend: `
        <div class="lab-legend-row">
          <strong>數學符號定義：</strong>
          <span><code>ρ(x)</code> = 一維電子密度</span>
          <span><code>|F(h)|</code> = 結構因子振幅（由繞射強度 <code>I ∝ |F|²</code> 測得）</span>
          <span><code>φ(h)</code> = 波相位角（實驗中遺失！）</span>
          <span><code>h<sub>max</sub></code> = 繞射解析度上限（越大峰越銳利）</span>
          <span><code>B</code> = 德拜-沃勒熱振動衰減因子</span>
        </div>
        <div class="lab-legend-row">
          <strong>顏色與線條說明：</strong>
          <span><i class="leg-swatch" style="background:#1d4ed8;"></i>藍色實線 = 正確/保留相位之 ρ(x)</span>
          <span><i class="leg-swatch" style="background:#e11d48;"></i>紅色實線 = 相位歸零/隨機後失真之 ρ(x)</span>
          <span><i class="leg-swatch" style="border-top:2px dashed #64748b;height:0;"></i>灰色虛線 = 真實參考電子密度</span>
          <span><i class="leg-swatch" style="border-top:2px dashed #d97706;height:0;"></i>琥珀色直線 = 真實原子位置 (S, O)</span>
          <span><i class="leg-swatch" style="background:linear-gradient(90deg,#0ea5e9,#10b981,#a855f7,#f59e0b);"></i>彩色細線 = 各階餘弦分波 (h=1..5)</span>
        </div>`,
      lab5bCitation: `參考來源：傅立葉合成與相位主導示範靈感源自 ${CITE_PDB101}、${CITE_IUCR_PAMP} 與 <a href="http://www.ysbl.york.ac.uk/~cowtan/fourier/fourier.html" target="_blank" rel="noopener noreferrer">Kevin Cowtan 傅立葉變換圖解</a>。`,

      lab5b2dTitle: "二維傅立葉變換與交叉相位實驗室（|F(hk)| vs. φ(hk)）",
      btnFftResSweep: "動畫掃描解析度上限",
      tabFftTrueA: "真實 A (|F_A|, φ_A)",
      tabFftTrueB: "真實 B (|F_B|, φ_B)",
      tabFftMixAB: "混合：|F_A| + φ_B（B 勝出！）",
      tabFftMixBA: "混合：|F_B| + φ_A（A 勝出！）",
      tabFftZero: "相位歸零 (|F_A|, φ=0)",
      fftLblA: "物體 A：圓環＋原點",
      fftLblB: "物體 B：非對稱十字",
      fftLblSpec: "目前 |F(hk)|（對數振幅譜）",
      fftLblRecon: "逆傅立葉重建 ρ(x,y)",
      lblFftRes: "解析度截斷上限 (h,k max)",
      fftNote_trueA: "<span class='stat-ok'>完整重建 A：</span>真實 |F_A| 搭配真實 φ_A 精準還原物體 A。拖曳解析度滑桿可觀察模糊與截斷波紋！",
      fftNote_trueB: "<span class='stat-ok'>完整重建 B：</span>真實 |F_B| 搭配真實 φ_B 精準還原物體 B。",
      fftNote_mixAB: "<span class='stat-ok'>二維相位主導效應！</span>將 <strong>A</strong> 的振幅與 <strong>B</strong> 的相位混合後，重建結果清楚呈現出 <strong>B</strong> 的輪廓——證明相位決定原子位置！",
      fftNote_mixBA: "<span class='stat-ok'>二維相位主導效應！</span>將 <strong>B</strong> 的振幅與 <strong>A</strong> 的相位混合後，重建結果清楚呈現出 <strong>A</strong> 的輪廓！",
      fftNote_zeroPhi: "<span class='stat-bad'>相位遺失 (φ = 0)：</span>所有能量塌縮在原點形成假亮斑，真實物體形狀完全消失！",
      lab5b2dLegend: `
        <div class="lab-legend-row">
          <strong>各視窗與符號說明：</strong>
          <span><strong>Object A / B：</strong>原始二維實空間電子密度 <code>ρ(x,y)</code></span>
          <span><strong>|F(hk)|：</strong>置中對數振幅譜（白＝強繞射，黑＝弱/零，琥珀虛框＝解析度上限）</span>
          <span><strong>Inverse FT ρ(x,y)：</strong>由目前選用之 <code>|F|</code> 與 <code>φ</code> 經逆變換還原的實空間密度</span>
        </div>`,
      lab5b2dCitation: `原創純 JS 64×64 二維 FFT 即時運算示範，靈感啟發自 <a href="http://www.ysbl.york.ac.uk/~cowtan/fourier/fourier.html" target="_blank" rel="noopener noreferrer">Kevin Cowtan's Book of Fourier Transforms（約克大學 YSBL）</a>。`,

      btnSfFit: "自動適中",
      btnSfReset: "1×",

      lab5cTitle: "結構因子 F(hkl) 計算器與阿爾岡複數平面實驗室",
      sfDiagramHint: "複數平面 (Argand diagram)：將各原子散射向量首尾相接，合成總結構因子 F(hkl)",
      lblSfCrystal: "代表性晶體範例",
      optSfNaCl: "氯化鈉 NaCl (岩鹽, Fm3̄m)",
      optSfDiamond: "鑽石 / 矽 Diamond / Si (Fd3̄m)",
      optSfCsCl: "氯化銫 CsCl (Pm3̄m)",
      optSfRuby: "紅寶石 / 剛玉 Ruby (α-Al₂O₃:Cr³⁺, R3̄c 六方)",
      optSfRutile: "金紅石 TiO₂ (P4₂/mnm)",
      sfAbsent: "系統消光（F = 0，無繞射點）",
      sfObserved: "允許繞射點",
      sfRuleNaCl: "NaCl (Fm3̄m)：全奇數 (111) 得 4|f(Na) − f(Cl)|（弱峰）；全偶數 (200) 得 4(f(Na) + f(Cl))（強峰）；奇偶混合則完全消光。",
      sfRuleDiamond: "鑽石 (Fd3̄m)：F 面心加上 (1/4,1/4,1/4) 雙原子基元！故 (200) 消光（h+k+l = 4n+2），(111) 與 (220) 則強烈繞射。",
      sfRuleCsCl: "CsCl (Pm3̄m)：簡單立方晶格，無面心/體心消光！h+k+l 為奇數如 (100) 得 f_Cs − f(Cl) ≠ 0；偶數得 f_Cs + f(Cl)。",
      sfRuleRuby: "紅寶石 α-Al₂O₃ (R3̄c 六方)：R 帶心要求 −h+k+l = 3n，且 c 滑移面要求 (h0l): l = 2n（故 (006) 出現，(003) 與 (100) 消光）。",
      sfRuleRutile: "金紅石 TiO₂ (P4₂/mnm)：4₂ 螺旋軸與 n 滑移面導致 (h0l) / (0kl) 在 h+l = 奇數時消光（如 (100)）。",
      lab5cCitation: `參考來源：結構因子範例與複數向量合成依據 ${CITE_IUCR_PAMP} 與 ${CITE_IUCR_DICT}。`,

      ch33Title: "3.3 破解相位問題（相角問題）與結構精修",
      ch33Body: `
        <p>X 射線偵測器只能記錄繞射強度 <code>I(hkl) ∝ |F(hkl)|²</code>。我們能直接量到振幅 <code>|F(hkl)|</code>，但決定原子位置的關鍵相位角 <code>φ(hkl)</code> 卻在測量瞬間完全遺失——這就是著名的<strong>相位問題（Phase Problem，又稱相角問題）</strong>（見 Lab 3.2A 與 3.2B 示範，以及 Taylor, <em>Acta Cryst.</em> <strong>D59</strong>, 1881–1890, 2003）。</p>
        <h4>經典與現代解相位方法</h4>
        <ul>
          <li><strong>直接法 (Direct Methods，適用小分子)：</strong>利用電子密度恆正（<code>ρ ≥ 0</code>）與原子離散性推導三元組相位機率關係（Sayre 方程式），獲頒 1985 年諾貝爾化學獎。</li>
          <li><strong>帕特森函數 (Patterson Function)：</strong>以 <code>|F(hkl)|²</code> 直接做無相位傅立葉變換，得到<em>原子間向量圖</em>（<code>u = r_i − r_j</code>），極適合定位重原子（如 Fe, Hg, Se, Pt）。</li>
          <li><strong>同晶置換法與反常散射法 (MIR / SAD / MAD)：</strong>利用重原子衍生物或同步輻射吸收邊緣打破弗里德爾定律，透過哈克相位圓交點三角定位蛋白質相位。</li>
          <li><strong>分子置換法 (Molecular Replacement, MR)：</strong>借用 PDB 同源結構或 <strong>AlphaFold</strong> 預測模型進行旋轉與平移搜尋以估算初始相位。</li>
          <li><strong>電荷翻轉法 (Charge Flipping — Oszlányi &amp; Sütő, <em>Acta Cryst.</em> A64, 123–134, 2008)：</strong>不需預設空間群的雙空間疊代演算法！反覆在實空間翻轉低於門檻之電子密度（<code>ρ &lt; δ → −ρ</code>），並在倒易空間強制置換為實測振幅 <code>|F_obs|</code>，廣泛用於小分子、無機、粉末與調制結構（如 <code>SUPERFLIP</code>）。</li>
          <li><strong>結構擴展法 (Structure Expansion)：</strong>先由極小片段（如重原子子結構或部分 α 螺旋）計算初始相位與 <code>2F<sub>o</sub>−F<sub>c</sub></code> / <code>Δρ</code> 圖，逐輪補齊新浮現的原子並結合溶劑平坦化，逐步擴展還原整顆分子（如 <code>SHELXT</code>、<code>ARP/wARP</code>）。</li>
          <li><strong>AI 深度學習解相位 (PhAI — Larsen, Rekis &amp; Madsen, <em>Science</em> 385, 522–528, 2024)：</strong>以數百萬組晶體結構訓練的神經網路，直接將實測繞射振幅 <code>|F(hkl)|</code> 映射預測為相位 <code>φ(hkl)</code> 與電子密度圖，甚至能在傳統方法失敗的稀疏或不完整數據下成功解結構！</li>
        </ul>
        <h4>模型精修與品質指標</h4>
        <p>在電子密度圖中建構初始原子模型後，以<strong>全矩陣最小平方法（Full-Matrix Least Squares）</strong>對 <code>F²</code> 進行精修（極小化 <code>Σ w(F_o² − F_c²)²</code>），同時優化原子坐標與非等向性位移參數（<code>U_ij</code>）。核心驗證指標包含：</p>
        <ul>
          <li><strong>R 因子（可信度因子）<code>R₁</code> 與 <code>wR₂</code>：</strong>小分子結構通常收斂至 <code>R₁ &lt; 0.05</code>（蛋白質約 <code>0.18–0.24</code>），並以未參與精修的 <code>R_free</code> 交叉驗證。</li>
          <li><strong>擬合優度（Goodness-of-Fit, <code>S</code>）：</strong>當權重函數合理反映實驗誤差時，<code>S</code> 趨近於 <code>1.0</code>。</li>
          <li><strong>差值傅立葉圖（<code>Δρ = F_o − F_c</code>）：</strong>能顯現遺漏的輕原子（如氫原子約 <code>0.2–0.8 e/Å³</code>）或錯置的重原子。</li>
        </ul>
        <div class="callout"><strong>當代前沿技術：</strong>今日 X 射線晶體學正與<strong>冷凍電鏡（Cryo-EM）</strong>（免結晶單顆粒成像）、<strong>微晶電子繞射（MicroED）</strong>以及飛秒級<strong>X 射線自由電子雷射（XFEL）</strong>並肩推進結構科學的極限。</div>
        <div class="cite-inline"><strong>參考來源：</strong>Taylor (2003) <em>Acta Cryst.</em> <strong>D59</strong>, 1881–1890；Oszlányi &amp; Sütő (2008) <em>Acta Cryst.</em> <strong>A64</strong>, 123–134；Larsen, Rekis &amp; Madsen (2024) <em>Science</em> <strong>385</strong>, 522–528；${CITE_PDB101}；${CITE_COD}；${CITE_CCDC}。</div>
      `,
      lab5dTitle: "動畫圖解：相位問題與經典 / 現代解相位方法",
      tabPhProblem: "相位問題",
      tabPhDirect: "直接法",
      tabPhPatterson: "帕特森法",
      tabPhFlip: "電荷翻轉法",
      tabPhSad: "SAD/MAD 與 MR",
      tabPhExpand: "結構擴展法",
      tabPhAi: "AI 深度學習 (PhAI)",
      phNote_problem: "<strong>相位問題：</strong>偵測器於 ~10¹⁸ Hz 下只能記錄繞射強度 <code>I ∝ |F|²</code>，導致重建電子密度所需的複數相位角 <code>φ(hkl)</code> 瞬間遺失。",
      phNote_direct: "<strong>直接法：</strong>利用密度非負（<code>ρ ≥ 0</code>）與原子離散性，透過三元組相位關係 <code>φ(h) ≈ φ(k) + φ(h−k)</code> 直接推導歸一化結構因子 <code>E(h)</code> 相位。",
      phNote_patterson: "<strong>帕特森法：</strong>以 <code>|F|²</code> 且 <code>φ = 0</code> 做變換產生所有原子間向量 <code>u = r_i − r_j</code>；重原子峰高正比於 <code>Z_i · Z_j</code>，遠高於輕原子雜訊。",
      phNote_flip: "<strong>電荷翻轉法（Oszlányi &amp; Sütő, 2008）：</strong>無需預設空間群的雙空間迴圈：實測振幅置換 <code>|F_obs|</code> → 逆變換 → 將低於門檻之密度翻號（<code>ρ &lt; δ → −ρ</code>）→ 正變換疊代收斂！",
      phNote_sad: "<strong>SAD / MAD 與分子置換（Taylor, 2003）：</strong>反常散射項（<code>f′ + if″</code>）分裂 Bijvoet 對使哈克相位圓相交求解 <code>φ</code>；或借用同源/AlphaFold 模型對齊。",
      phNote_expand: "<strong>結構擴展法：</strong>從微小片段或重原子出發，反覆計算 <code>2F_o − F_c</code> / <code>Δρ</code> 圖並補上新原子峰、改善相位，逐步擴展還原完整結構。",
      phNote_ai: "<strong>AI 深度學習解相位（PhAI, Larsen et al., 2024）：</strong>以百萬級晶體結構訓練的神經網路直接從 <code>|F(hkl)|</code> 預測相位 <code>φ(hkl)</code>，即使數據稀疏或不完整仍能重建結構！",
      lab5dCitation: `參考文獻：G. L. Taylor, <em>Acta Cryst.</em> (2003) <strong>D59</strong>, 1881–1890；G. Oszlányi &amp; A. Sütő, <em>Acta Cryst.</em> (2008) <strong>A64</strong>, 123–134；A. S. Larsen, T. Rekis &amp; A. Ø. Madsen, <em>Science</em> <strong>385</strong>, 522–528 (2024)。`,

      ch34Title: "3.4 實務晶體學：常見錯誤、陷阱與結構驗證",
      ch34Body: `
        <p>即使有自動化解結構軟體輔助，真實晶體樣品仍常隱藏棘手的陷阱。發表結構前務必逐一排查下列常見錯誤與驗證重點：</p>
        <ul>
          <li><strong>空間群誤判 / 遺漏對稱性：</strong>若誤選對稱性過低的子群（例如把中心對稱的 <code>C2/c</code> 當成 <code>P1</code> 或 <code>Cc</code> 來解），會導致嚴重參數相關、鍵長扭曲與假極性。務必使用 <code>PLATON / ADDSYM</code> 檢查潛在對稱性。</li>
          <li><strong>孿晶現象（Crystal Twinning，又稱雙晶）：</strong>兩個以上的同種單晶體按一定結晶學規律非平行連生（如全對稱孿晶 Merohedral 或非全對稱孿晶）。未處理孿晶會讓 R 因子卡在 <code>15–25%</code>，甚至製造出看似更高對稱性的假象。</li>
          <li><strong>無序排列與溶劑模擬：</strong>柔性烷基鏈、陰離子（如 <code>PF₆⁻</code>、<code>BF₄⁻</code>）或共結晶溶劑常呈現多重佔位無序，會拉長熱橢球，必須拆分位置並精修佔據率。</li>
          <li><strong>原子種類誤判：</strong>若把 <code>N</code> 錯當成 <code>O</code> 或 <code>C</code>，該原子的位移參數 <code>U_iso</code> 會出現異常偏小（電子數設太少）或異常偏大（電子數設太多）的警訊。</li>
          <li><strong>CIF 驗證與國際期刊發表資料品質要求（IUCr / CCDC <code>checkCIF</code> 與 wwPDB）：</strong>
            <ul>
              <li><em>小分子晶體學（IUCr / CCDC checkCIF）：</em>須達到高角度資料<strong>完整度 (Completeness) ≥ 98–99%</strong>（至 <code>sinθ_max / λ ≥ 0.60 Å⁻¹</code>，即 d ≤ 0.84 Å；Cu Kα 須達 <code>2θ ≥ 135.4°</code>，Mo Kα 須達 <code>2θ ≥ 50.5°</code>）、資料數/參數比 &gt; 10:1、殘差因子 <code>R₁ &lt; 0.05–0.07</code>、<code>wR₂</code> 合理、擬合優度 <code>S ≈ 1.0</code>、差值電子密度殘峰平緩（<code>|Δρ_max| &lt; 1 e/Å³</code>）、手性晶體 Flack 參數趨近 <code>0.0 ± 0.05</code>，並於上傳 CCDC 前在 IUCr <code>checkCIF</code> 消除所有無正當理由的 <strong>Level A / B 警報</strong>。</li>
              <li><em>蛋白質大分子晶體學（wwPDB 驗證報告）：</em>重點檢核最高解析度、整體與最外層解析度完整度（&gt;95%）、訊雜相關係數 <code>CC₁/₂</code>（最外層常須 &gt; 0.3–0.5）、<code>R_work</code> 與 <code>R_free</code> 差距（&lt; 0.05）、鍵長/鍵角幾何標準差、拉氏圖（Ramachandran）離群比例（&lt; 0.5%）、MolProbity 原子碰撞分數（clashscore）以及合理的 B 因子分布。</li>
            </ul>
          </li>
        </ul>
        <div class="cite-inline"><strong>參考來源：</strong>開放驗證資源見 ${CITE_COD}、${CITE_IUCR_PAMP} 與文末五大教科書參考書目。</div>
      `,

      ch35Title: "3.5 進階專題：孿晶與公度 / 非公度調制結構",
      ch35Body: `
        <h4>1. 孿晶現象 (Crystal Twinning)</h4>
        <p><strong>孿晶（雙晶）</strong>由兩個以上同種單晶域依特定對稱操作（<strong>孿晶律 Twin Law</strong>，且不屬於該晶體自身的點群）共生而成。倒易空間中的觀測強度為各晶域依比例（孿晶分率 <code>α</code>，SHELXL <code>BASF</code>）加權疊加：</p>
        <div class="eq-box">I<sub>obs</sub>(h) = (1 − α) |F(h)|² + α |F(R<sub>twin</sub> h)|² &nbsp;&nbsp;&nbsp;(0 ≤ α ≤ 0.5)</div>
        <ul>
          <li><strong>全對稱孿晶 (Merohedral Twinning)：</strong>兩晶域的倒易格點<em>完全重合</em>（常見於四方、三方、六方、立方晶系）。外觀看起來像單一完美斑點，卻會讓 R 因子卡在 15–25%，且繞射對稱性看起來過高！</li>
          <li><strong>擬全對稱孿晶 (Pseudo-merohedral Twinning)：</strong>晶格幾何近似高對稱性（例如單斜晶系 <code>β ≈ 90°</code>），高角度斑點出現輕微劈裂。</li>
          <li><strong>非全對稱孿晶 (Non-merohedral Twinning)：</strong>不同晶域以任意角度傾斜連生，倒易格點僅部分重合，需進行多晶域指標化（HKLF 5 格式精修）。</li>
        </ul>
        <h4>2. 公度調制 vs. 非公度調制結構 (Commensurate / Incommensurate)</h4>
        <p>晶體在基本平均晶格上可能疊加週期性的原子位移波 <code>u(n) = A sin(2π q·n + φ)</code>（或佔據率調制波），進而在每個主繞射點 <strong>H</strong> 兩側產生微弱的<strong>衛星峰（Satellite Reflections）</strong>：</p>
        <div class="eq-box"><strong>G = h a* + k b* + l c* + m q</strong> &nbsp;&nbsp;&nbsp;（<em>m</em> = 0 為主峰；<em>m</em> = ±1, ±2, … 為衛星峰）</div>
        <ul>
          <li><strong>公度調制 (Commensurate，有理數 q)：</strong>當調制波向量 <code>q = p/r</code> 為簡單分數（例如 <code>1/2</code> 或 <code>1/3</code>），位移波每 <em>r</em> 個晶胞即與主晶格重合，形成真正具三維平移週期性的<strong>超結構（Superstructure，超晶胞 = r × a）</strong>。</li>
          <li><strong>非公度調制 (Incommensurate，無理數 q)：</strong>當 <code>q</code> 為無理數（如黃金比例倒數 <code>1/φ ≈ 0.618</code>），三維空間中永遠不會精準重複！然而繞射仍銳利離散，須以<strong>(3+1) 維超空間群（Superspace）</strong>描述。</li>
        </ul>
        <div class="cite-inline"><strong>參考來源：</strong>${CITE_IUCR_DICT}（"Twin", "Incommensurate structure"）與 ${CITE_BILBAO} 超空間群資源。</div>
      `,
      lab6aTitle: "孿晶與公度 / 非公度調制結構實驗室",
      tabSpTwin: "孿晶模擬 (Twinning)",
      tabSpMod: "公度 vs. 非公度調制",
      lblTwinType: "孿晶類型",
      optTwinMero: "全對稱孿晶（倒易格點完全重合）",
      optTwinPseudo: "擬全對稱孿晶（斑點輕微劈裂）",
      optTwinNonMero: "非全對稱孿晶（晶域明顯傾斜分離）",
      lblTwinFrac: "孿晶分率 α (BASF)",
      lblTwinAngle: "晶域夾角 (°)",
      lblModPreset: "調制波向量 q 預設",
      optModHalf: "公度調制：q = 1/2（2× 超晶胞）",
      optModThird: "公度調制：q = 1/3（3× 超晶胞）",
      optModGolden: "非公度調制：q = 1/φ ≈ 0.618（非週期！）",
      optModSqrt2: "非公度調制：q = √2 − 1 ≈ 0.414（非週期！）",
      lblModQ: "q（以 a* 為單位）",
      lblModAmp: "調制振幅 A",
      lab6aCitation: `參考來源：孿晶與 (3+1)D 超空間調制結構依據 ${CITE_IUCR_DICT} 與 ${CITE_BILBAO}。`,

      quizTitle: "互動自我測驗（每階段 100 題題庫 · 每次隨機 10 題）",
      quizIntro: "各階段皆自 100 題題庫隨機抽取 10 題；點擊「換一組隨機 10 題」可更新練習題組，每題詳解均標註對應之教材章節。",
      quizTabBeginner: "初學入門 (100題庫)",
      quizTabIntermediate: "進階核心 (100題庫)",
      quizTabAdvanced: "高階專題 (100題庫)",
      quizRefreshBtn: "↻ 換一組隨機 10 題",
      quizResetBtn: "重設本組作答",
      quizBankMetaFmt: "目前顯示 {shown} 題隨機題目 · 題庫共 {total} 題 · 本輪已練習：{seen}/{total}",
      contactTitle: "傳送私人訊息給網站作者",
      contactIntro: "有問題或教學建議嗎？歡迎留下私訊與您的電子郵件。作者回覆後系統會自動寄送通知信給您，同時全程保護作者的私人聯絡方式不外洩。",
      btnOwnerInbox: "作者信箱管理",
      lblReaderName: "您的稱呼",
      lblReaderEmail: "您的電子郵件（用於接收回覆通知）",
      lblMsgTopic: "主題 / 相關章節",
      lblMsgBody: "私人訊息內容",
      btnSendMsg: "傳送私人訊息",
      msgPrivacyNote: "🔒 訊息僅私密儲存於伺服器，其他讀者無法瀏覽。",
      ownerModalTitle: "作者私人收件匣與自動回覆通知",
      ownerLoginDesc: "請輸入伺服器管理密碼以瀏覽讀者私訊並進行回覆（送出回覆時系統會自動寄發通知信給讀者，不會公開您的私人信箱）。",
      lblOwnerPass: "管理員密碼",
      btnOwnerSignIn: "登入",
      btnRefreshInbox: "重新整理",
      btnOwnerLogout: "登出",
      msgSentOk: "已收到您的私人訊息！作者回覆後，系統將自動寄發通知信至您的信箱。",
      msgErrLocal: "偵測不到後端伺服器（目前為純靜態檔案模式）。請在本機執行 `python server.py` 以啟用私訊儲存與自動郵件通知功能。",
      msgErrGeneric: "暫時無法傳送訊息，請確認欄位填寫正確或伺服器狀態。",
      inboxCountLabel: "讀者私訊總數：",
      inboxEmpty: "目前尚無讀者私訊。",
      lblReplyPlaceholder: "輸入您的回覆內容（送出後將自動寄送通知信給該讀者）...",
      btnSendReply: "送出回覆並通知讀者",
      lblRepliedBadge: "已回覆",
      lblNotifiedBadge: "已寄出郵件通知",
      lblLocalPreviewBadge: "本機預覽模式（設定 SMTP / Resend 後即可真實寄信）",
      citationsTitle: "引用聲明、非營利教育資源與延伸閱讀",
      citationsBody: `
        <p>本網站所有的互動式 3D/2D 模擬與向量圖表皆由 HTML5 Canvas 與 SVG 於本地端即時繪製。所有定義、晶體學規範與教學內容皆嚴謹對照並引用以下具公信力之<strong>非營利</strong>科學與教育網站，專有名詞亦對齊中文維基百科條目：</p>
        <ul>
          <li><strong>國際晶體學聯合會（IUCr）教學手冊 (Teaching Pamphlets)：</strong>經同儕審查的免費教學手冊，涵蓋晶格、對稱性、倒易空間與繞射理論。<a href="https://www.iucr.org/what-we-do/education/pamphlets" target="_blank" rel="noopener noreferrer">https://www.iucr.org/what-we-do/education/pamphlets</a></li>
          <li><strong>IUCr 線上晶體學辭典 (Online Dictionary of Crystallography)：</strong>晶體、晶格、密勒指數、埃瓦爾德球與空間群的標準權威定義。<a href="https://dictionary.iucr.org/" target="_blank" rel="noopener noreferrer">https://dictionary.iucr.org/</a></li>
          <li><strong>RCSB 蛋白質資料庫 — PDB-101 結構資料導讀指南：</strong>非營利結構生物學教育網站，深入介紹 X 射線繞射、結構因子、相位與 R 因子。<a href="https://pdb101.rcsb.org/learn/guide-to-understanding-pdb-data/contents" target="_blank" rel="noopener noreferrer">https://pdb101.rcsb.org/learn/guide-to-understanding-pdb-data/contents</a></li>
          <li><strong>畢爾包晶體學伺服器 (Bilbao Crystallographic Server)：</strong>巴斯克大學維護的開放學術伺服器，提供完整 230 種空間群與對稱表。<a href="https://cryst.ehu.es/" target="_blank" rel="noopener noreferrer">https://cryst.ehu.es/</a></li>
          <li><strong>開放晶體學資料庫 (Crystallography Open Database, COD)：</strong>完全開放獲取的小分子與無機晶體結構 CIF 資料庫。<a href="https://www.crystallography.net/cod/" target="_blank" rel="noopener noreferrer">https://www.crystallography.net/cod/</a></li>
          <li><strong>劍橋晶體學資料中心 (CCDC) 教育與推廣資源：</strong>非營利結構化學教材與三維晶體教學資源。<a href="https://www.ccdc.cam.ac.uk/community/education-and-outreach/" target="_blank" rel="noopener noreferrer">https://www.ccdc.cam.ac.uk/community/education-and-outreach/</a></li>
          <li><strong>美國礦物學家晶體結構資料庫 (AMCSD)：</strong>經同儕審查的礦物晶體結構（MSA 與 MAC）。<a href="https://www.rruff.net/amcsd" target="_blank" rel="noopener noreferrer">https://www.rruff.net/amcsd</a>（<a href="https://rruff.info/about/about_general.php" target="_blank" rel="noopener noreferrer">簡介</a>）</li>
          <li><strong>ASM Materials Platform for Data Science（Pearson's Crystal Data）：</strong>自 2025 年起，Pearson's Crystal Data 透過 ASM International 以線上版提供，作為 MPDS 的晶體結構部分。<a href="https://asm.mpds.io/#start" target="_blank" rel="noopener noreferrer">https://asm.mpds.io/#start</a></li>
          <li><strong>Kevin Cowtan 傅立葉變換圖解（約克大學 YSBL）：</strong>以生動二維影像示範振幅、相位與傅立葉逆變換的經典教材。<a href="http://www.ysbl.york.ac.uk/~cowtan/fourier/fourier.html" target="_blank" rel="noopener noreferrer">http://www.ysbl.york.ac.uk/~cowtan/fourier/fourier.html</a></li>
          <li><strong>核心解相位參考文獻：</strong>G. L. Taylor, <em>Acta Cryst.</em> (2003) <strong>D59</strong>, 1881–1890（<a href="https://doi.org/10.1107/S0907444903017815" target="_blank" rel="noopener noreferrer">DOI</a>）；G. Oszlányi &amp; A. Sütő, <em>Acta Cryst.</em> (2008) <strong>A64</strong>, 123–134（<a href="https://doi.org/10.1107/S0108767307046028" target="_blank" rel="noopener noreferrer">DOI</a>）；A. S. Larsen, T. Rekis &amp; A. Ø. Madsen, <em>Science</em> <strong>385</strong>, 522–528 (2024)。</li>
        </ul>
        <h4>五大經典晶體學教科書參考書目</h4>
        <p><em>本網站所有文字、公式與互動式動畫均為獨立編寫之原創教學內容，未複製任何受版權保護之圖文。</em></p>
        <ol>
          <li><strong>Carmelo Giacovazzo et al.</strong>, <em>Fundamentals of Crystallography</em>（第 3 版，Oxford University Press / IUCr, 2011）— 最權威的數學與理論綜合參考書，涵蓋對稱性、繞射理論、倒易空間、解相位與調制/大分子結構。</li>
          <li><strong>Werner Massa</strong>, <em>Crystal Structure Determination</em>（第 2 版，Springer, 2004，Robert O. Gould 英譯）— 實務導向教材，介紹約化晶胞、空間群、數據收集與約化、最小平方精修與常見錯誤。</li>
          <li><strong>George H. Stout &amp; Lyle H. Jensen</strong>, <em>X-Ray Structure Determination: A Practical Guide</em>（第 2 版，Wiley, 1989）— 經典單晶結構解析指引，詳述晶體幾何、傅立葉變換、帕特森/直接法與誤差分析。</li>
          <li><strong>Christopher Hammond</strong>, <em>The Basics of Crystallography and Diffraction</em>（第 4 版，Oxford University Press / IUCr, 2015）— 物理與材料科學經典入門書，深入淺出闡述晶格、對稱性、倒易空間與繞射。</li>
          <li><strong>William Clegg</strong>, <em>X-Ray Crystallography</em>（第 2 版，Oxford Chemistry Primers, Oxford University Press, 2015）— 簡明扼要的現代單晶 X 射線繞射與結構驗證導論。</li>
        </ol>
      `,
      optMillerCubic: "立方晶胞 (a=b=c=4.0 Å, 90°)",
      optMillerTetra: "四方晶胞 (a=b=4.0, c=5.6 Å, 90°)",
      optMillerOrtho: "正交晶胞 (a=3.5, b=4.5, c=5.5 Å, 90°)",
      optMillerHex: "六方晶胞 (a=b=4.0, c=5.6 Å, γ=120°)",
      optMillerTrig: "三方/菱方晶胞 R (a=b=c=4.4 Å, α=β=γ=75°)",
      optMillerMono: "單斜晶胞 (a=4.6, b=3.8, c=5.2 Å, β=106°)",
      optMillerTri: "三斜晶胞 (a=3.8, b=4.5, c=5.3 Å, 80°/105°/112°)",
      optSym1: "1 (恆等軸 / 360°)",
      optSym2: "2 (二重軸 / 180°)",
      optSym3: "3 (三重軸 / 120°)",
      optSym4: "4 (四重軸 / 90°)",
      optSym5: "5 (五重軸 / 72° — 週期性晶格禁止！)",
      optSym6: "6 (六重軸 / 60°)",
      optBraggHigh: "高能同步輻射：0.3542 Å (35.00 keV)",
      optBraggCustom: "自訂能量",
      optEwaldP: "簡單晶格 (P) — 允許所有 (hk0)",
      optEwaldI: "體心晶格 (I) — 僅允許 h+k 為偶數",
      optEwaldF: "面心晶格 (F) — h, k 奇偶性須相同",
      optFTrue: "真實 |F(h)| + 真實相位 φ(h)（精確晶體）",
      optFZero: "真實 |F(h)| + 相位歸零 φ=0（相位遺失！）",
      optFRand: "真實 |F(h)| + 隨機相位（結構淹沒於雜訊）",
      optFUnit: "均勻振幅 |F(h)|=1 + 真實相位（原子峰依然存在！）",
      footerText: `晶體學 Crystallography · 中英雙語開放教育資源 · 內容引用與連結均標註非營利學術來源`
    }
  };

  let currentLang = "en";

  window.CRYSTAL_I18N = {
    getLang() { return currentLang; },
    t(key) {
      return (STRINGS[currentLang] && STRINGS[currentLang][key]) || STRINGS.en[key] || "";
    },
    getQuizzes(level) {
      const bank = window.CRYSTAL_QUIZZES || {};
      const byLang = bank[currentLang] || bank.en || {};
      return byLang[level] || [];
    },
    setLang(lang) {
      const targetLang = STRINGS[lang] ? lang : "en";
      currentLang = targetLang;
      document.documentElement.lang = targetLang;
      localStorage.setItem("crystal_lang", targetLang);

      document.querySelectorAll("[data-i18n]").forEach(el => {
        const val = this.t(el.getAttribute("data-i18n"));
        if (val) el.textContent = val;
      });
      document.querySelectorAll("[data-i18n-html]").forEach(el => {
        const val = this.t(el.getAttribute("data-i18n-html"));
        if (val) el.innerHTML = val;
      });
      document.querySelectorAll("[data-i18n-svg]").forEach(el => {
        const val = this.t(el.getAttribute("data-i18n-svg"));
        if (val) el.textContent = val;
      });

      document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === targetLang);
      });

      if (window.CRYSTAL_LABS) window.CRYSTAL_LABS.refreshLanguage();
      if (window.renderQuizzes) window.renderQuizzes();
    }
  };
})();
