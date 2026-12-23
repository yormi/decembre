// ─── RECIPE_HISTORY — retired recipe snapshots, audit trail ─────────────
//
// Append-only log of retired recipes. When a stored recipe constant is
// replaced (a sidedress dose changed, a foliar product swapped, fertigation
// values re-locked at a new agronomist recommendation, etc.), capture the
// OLD version here BEFORE editing the live const.
//
// Entry shape (current):
//   {
//     retired:      'YYYY-MM-DD',
//     recipe:       'name of retired recipe / change',
//     summary:      'one-line FR description (~60 chars) — used as table label',
//     reason:       'brief why',
//     replacedBy:   'pointer to new (optional)',
//     fullSnapshot: {
//       fertigation: { T1: {...}, ..., T5: {...} },             // mirror STORED_RECIPE.tomato.fertigation verbatim — hand-stored current values (Haifa-heritage; PA Taillon recommendation is the FP target, not STORED)
//       sidedress:   { T1: {...}, ..., T5: {...} },             // mirror STORED_RECIPE.tomato.sidedress verbatim
//       foliaire:    { masterVol, backpacks, area, A: [...] },  // mirror STORED_RECIPE.tomato.foliaire verbatim
//     },
//     snapshot:     { ... }   // legacy partial — kept for retro-compat only
//   }
//
// TRIGGER (when to add an entry): edits to any of the three STORED recipe
// channels — STORED_RECIPE.tomato.fertigation, STORED_RECIPE.tomato.sidedress,
// or STORED_RECIPE.tomato.foliaire. Plant-need / model inputs (RECIPE_INPUTS,
// TOMATO_FRUIT_EXPORT, BIOMASS_DEMAND, lettuce-side constants) are NOT
// triggers — edit them freely without retiring.
//
// SNAPSHOT (what to capture): the COMPLETE applied recipe across all 3
// channels — fertigation, sidedress, foliaire. Fertigation is a hand-stored
// CONSTANT (STORED_RECIPE.tomato.fertigation) holding the team's current
// weighed values (Haifa-heritage at kSulfate / mgSulfate; PA Taillon's
// recommendation anchors the FP target, not STORED), so the snapshot reads
// it directly via structuredClone rather than re-running a computation. The
// OUTPUT (the actual K₂SO₄ / MgSO₄ / oligos doses Jordane weighs) is what
// was applied at that date and must be reproducible from the audit trail.
//
// FUTURE MAINTAINERS: before editing STORED_RECIPE.tomato.{fertigation,
// sidedress, foliaire}, capture the live state into `fullSnapshot`. Use
// `captureCurrentSnapshot()` from the browser console:
//   copy(JSON.stringify(captureCurrentSnapshot(), null, 2))
// The audit trail must reproduce what was applied at that date.
//
// Legacy entries (the four below from 2026-05-06/07) lack `fullSnapshot` —
// only the retired recipe was captured at the time. The page renders these
// with a "Snapshot partiel" label. Do not backfill — those moments have passed.
//
// This feeds the history card at the bottom of the admin Nutrition page (page slug 'nutriment').
// It also serves as the team-visible audit trail for organic certification.
const RECIPE_HISTORY = [
  {
    retired: '2026-09-26',
    recipe: 'STORED_RECIPE.nursery.fertigation',
    summary: 'Gypse 0,14 → 0,20 g/L — la fertigation seule couvre 100 % du Ca',
    reason: 'Le crédit Ca du terreau OM2 (640 mg/plateau sur 5 sem, 29 % du besoin) repose sur un placeholder coupé de moitié — Berger ne publie rien. Le Ca est le point faible connu (brûlure de pointe). Gypse monté pour que la fertigation couvre seule le besoin 5 semaines (2 240 mg/plateau) à crédit terreau nul : 0,20 g/L → ~2 320 mg (104 %). CE prédite 0,84 → 0,89 (plafond 1,0) ; stock A au 1:10 = 2,0 g/L, sous la solubilité 2,4 g/L. Gypse Ecocert CAN/CGSB-32.311. Décision Guillaume.',
    replacedBy: 'STORED_RECIPE.nursery.fertigation — gypse 0,20 g/L ; autres lignes inchangées.',
    fullSnapshot: {
      nursery: { Gypsum: 0.14, Ocean_15_1_1: 0.29, AcadiePoisson: 0.39, KSulfate: 0.29, MgSulfate: 0.058, IronSulfate: 0.015, MicroStock: 0.1 },
    },
  },
  {
    retired: '2026-08-25',
    recipe: 'STORED_RECIPE.nursery.fertigation',
    summary: 'Semis rééquilibré — kelp retiré, K/Ca/Mg + stock micros ajoutés, 5 arrosages/sem à 2 L/plateau',
    reason: 'Bilan 5 semaines à la cible 50 g (working files/nursery-5wk-balance.md) : la recette poisson-dominante livrait N/P en surplus mais K −65 %, Ca −42 %, Mg −24 %, micros quasi absents, avec Na:Ca ≈ 70:1 au seau. Rééquilibrage : doses N/P résolues à l\'exact sur le besoin résiduel (crédits front-load conservateurs — farine 75 %, charge OM2 50 %) ; K/Mg par sels miniers ; Ca en gypse au seau ; kelp retiré (source Na dominante pour 2-18 % des micros) remplacé par bouteille stock Mn/Zn/Cu/Solubor. Volume corrigé à 2 L/plateau (l\'opérateur observe que 120 mL/pot dégoutte au sol — ~62 mL/pot est le volume retenu), ce qui impose 5 seaux/sem sous le plafond CE 1,0 (seau prédit 0,84). K₂SO₄, MgSO₄, gypse, FeSO₄ Ecocert CAN/CGSB-32.311 ; MnSO₄/ZnSO₄/CuSO₄/Solubor permis avec conditions (carence documentée : tissu août + bilan). Décision Guillaume.',
    replacedBy: 'STORED_RECIPE.nursery.fertigation — Ocean 0,29 g/L, poisson 0,39 mL/L, K₂SO₄ 0,29 g/L, gypse 0,14 g/L, MgSO₄ 0,058 g/L, FeSO₄ 0,015 g/L, stock micros 0,1 mL/L.',
    fullSnapshot: {
      nursery: { Ocean_15_1_1: 2.0, AcadiePoisson: 1.5, AcadieKelp: 1.0, IronSulfate: 0.015 },
    },
  },
  {
    retired: '2026-08-23',
    recipe: 'STORED_RECIPE.lettuce.fertigation',
    summary: 'ZnSO₄ réintroduit en cuve laitue — 8 g/sem (essai drip généreux, 3× la dose pré-coupe)',
    reason: 'La coupe du 2026-07-11 (Mg/Fe/Mn/Zn/Cu retirés sur le pari « le sol resupplie à pH 6,5 ») a perdu sur le Zn : panel d\'août — tissu Zn sous le plancher, SME Zn 0,01 mg/L, aucun apport Zn d\'aucun canal depuis la coupe. Même essai que la tomate du même jour : dose généreuse 3× l\'ancienne (2,7 → 8 g ZnSO₄/sem, bloc 136,8 m²) parce que l\'efficacité canal 0,75 n\'a jamais été mesurée et que la fixation calcaire semble plus dure pour Zn que pour Mn (Mn/Fe tenus sans dose). Coût CE nul (~8 g vs 400 g K₂SO₄). Arbitrage au prochain panel : feuille remonte → drip viable ; SME toujours 0,01 → canal mort, bascule foliaire. Caveat : rotation laitue ~6 sem — le SME sera la moitié la plus informative. ZnSO₄ Ecocert CAN/CGSB-32.311. Décision Guillaume.',
    replacedBy: 'STORED_RECIPE.lettuce.fertigation — K₂SO₄ 400 g + Solubore 1,3 g + ZnSO₄ 8 g par cuve hebdo.',
    fullSnapshot: {
      lettuce: { Potassium: 400, Bore: 1.3 },
    },
  },
  {
    retired: '2026-08-23',
    recipe: 'STORED_RECIPE.tomato.fertigation',
    summary: 'MnSO₄ coupé à 0 (le sol couvre le Mn à pH 6,5) ; ZnSO₄ triplé (essai drip généreux)',
    reason: 'Deux suites du correctif de livraison du même jour (aucun Mn/Zn livré du 2026-07-11 au 2026-08-23). (1) Fertigation Mn : le tissu Mn d\'août a tenu sans aucun apport (élevé 132 ppm en mai sous foliaire, toujours suffisant en août à livraison zéro) — à pH 6,5 la voie sol couvre le Mn seule, la dose drip du 2026-07-11 (demande pleine à efficacité 0,75) nourrissait un besoin que le sol comble déjà ; coupée à 0. Tripwire : tissu Mn qui glisse vers le plancher → réintroduire la ligne. (2) Fertigation Zn : dose triplée par rapport au 2026-07-11 (1,5-6,5 → 5-20 g, arrondis balance). L\'efficacité canal 0,75 est une lecture de courbe jamais mesurée, et le SME Zn 0,01 mg/L suggère une fixation calcaire plus dure pour Zn que pour Mn ; avec une feuille déjà déficiente (tissu août divisé par 2), une dose généreuse répare la feuille ET teste le canal avec marge : feuille remonte → drip viable ; SME toujours 0,01 à 3× → canal mort, bascule foliaire assumée. Toxicité négligeable (~18 mg Zn/m²/sem à T5). Seule ligne nouvelle en cuve — essai mono-variable au prochain SME + tissu. MnSO₄ et ZnSO₄ Ecocert CAN/CGSB-32.311. Décision Guillaume.',
    replacedBy: 'STORED_RECIPE.tomato.fertigation mnSulfate = 0 tous stades ; znSulfate T1 5 / T2 8 / T3 12 / T4 15 / T5 20 g (3× le 2026-07-11, arrondis balance).',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 0, kSulfate: 406,  mnSulfate: 3,  znSulfate: 1.5, borax: 10, naMolybdate: 0.5 },
        T2: { mgSulfate: 0, kSulfate: 544,  mnSulfate: 6,  znSulfate: 2.5, borax: 10, naMolybdate: 0.5 },
        T3: { mgSulfate: 0, kSulfate: 989,  mnSulfate: 8,  znSulfate: 4,   borax: 10, naMolybdate: 0.5 },
        T4: { mgSulfate: 0, kSulfate: 819,  mnSulfate: 9,  znSulfate: 5,   borax: 10, naMolybdate: 0.5 },
        T5: { mgSulfate: 0, kSulfate: 1100, mnSulfate: 12, znSulfate: 6.5, borax: 10, naMolybdate: 0.5 },
      },
      sidedress: {
        T1: { actisol_g: 0, farine_g:  84  },
        T2: { actisol_g: 0, farine_g:  267 },
        T3: { actisol_g: 0, farine_g:  695 },
        T4: { actisol_g: 0, farine_g: 1125 },
        T5: { actisol_g: 0, farine_g: 2000 },
      },
      foliaire: { masterVol: 15, backpacks: 1, area: '383 m²', A: [], B: [] },
    },
  },
  {
    retired: '2026-08-23',
    recipe: 'STORED_RECIPE.tomato.fertigation — correctif de livraison Mn/Zn',
    summary: 'Mn/Zn stockés depuis le 2026-07-11 jamais affichés à l\'opérateur → jamais pesés (2026-07-11 → 2026-08-23)',
    reason: 'La page fertigation opérateur ne rendait que 4 produits (K, Mg, Solubore, Molybdène) : les lignes MnSO₄ et ZnSO₄ ajoutées au STORED le 2026-07-11 (retrait des sprays A+B) n\'ont jamais paru sur la fiche de pesée — donc très probablement jamais été mises en cuve. Le tissu d\'août (Mn tenu, Zn divisé par 2, SME Zn 0,01 mg/L) se lit donc SANS apport Zn d\'aucun canal depuis le 2026-07-11 : le verdict « le Zn fertigé se fait fixer par le sol » n\'a jamais été testé, tandis que le maintien du Mn sans dose confirme que la voie sol s\'est ouverte pour Mn à pH 6,5. Correctif : la page rend désormais toutes les lignes du STORED (Mn/Zn inclus, doses < 10 g affichées à la décimale). Aucune valeur de recette ne change. Produits inchangés côté cert : MnSO₄ et ZnSO₄ Ecocert CAN/CGSB-32.311.',
    replacedBy: 'Page opérateur corrigée (rend toutes les lignes du STORED). Doses Mn/Zn révisées le même jour à la lumière du gap — voir l\'entrée du 2026-08-23 « MnSO₄ coupé à 0 ; ZnSO₄ triplé ».',
    fullSnapshot: {
      // Telle qu'appliquée (rendu opérateur) entre le 2026-08-02 et le
      // correctif — Mn/Zn effectifs 0.
      fertigation: {
        T1: { mgSulfate: 0, kSulfate: 406,  mnSulfate: 0, znSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T2: { mgSulfate: 0, kSulfate: 544,  mnSulfate: 0, znSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T3: { mgSulfate: 0, kSulfate: 989,  mnSulfate: 0, znSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T4: { mgSulfate: 0, kSulfate: 819,  mnSulfate: 0, znSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T5: { mgSulfate: 0, kSulfate: 1100, mnSulfate: 0, znSulfate: 0, borax: 10, naMolybdate: 0.5 },
      },
    },
  },
  {
    retired: '2026-08-02',
    recipe: 'STORED_RECIPE.tomato.fertigation',
    summary: 'K₂SO₄ remis au plancher d\'intensité 20 % (0 g → 406-1100 g/sem selon stade)',
    reason: 'La coupe K₂SO₄ → 0 du 2026-06-05 traitait le K comme une question de quantité de pool (banque Mehlich-3 1059 ppm, 4× la bande 200-250) et négligeait l\'axe intensité : le K n\'arrive à la racine que par diffusion, donc un pool plein n\'empêche pas la coquille d\'épuisement autour des racines aux pointes de demande. Le plancher d\'intensité (domain/soil-maintenance.md § Intensity floor) impose un minimum de 20 % du prélèvement hebdomadaire quel que soit l\'état du pool. Les valeurs stockées sont désormais alignées sur computeStageRecipe(stade) — plus de dérive modèle↔bidon sur K. Le plancher porte sur le prélèvement TOTAL, sans crédit compost ni sidedress : ces canaux solides à libération lente ajoutent de la masse au lit, pas de la concentration dans la solution du goutteur, donc ils ne peuvent pas se substituer au plancher de diffusion. Certitude du 20 % assumée faible (bande admise 10-25 %) : la SME dimensionnera le plancher précisément quand la mesure K solution sera disponible. Décision Guillaume.',
    replacedBy: 'STORED_RECIPE.tomato.fertigation kSulfate = computeStageRecipe(stade).kSulfate (T1 406 / T2 544 / T3 989 / T4 819 / T5 1100 g/sem, bloc 382,9 m²) ; T5 arrondi 1107 → 1100 pour la balance (écart 0,6 %)',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 0, kSulfate: 0, mnSulfate: 3,  znSulfate: 1.5, borax: 10, naMolybdate: 0.5 },
        T2: { mgSulfate: 0, kSulfate: 0, mnSulfate: 6,  znSulfate: 2.5, borax: 10, naMolybdate: 0.5 },
        T3: { mgSulfate: 0, kSulfate: 0, mnSulfate: 8,  znSulfate: 4,   borax: 10, naMolybdate: 0.5 },
        T4: { mgSulfate: 0, kSulfate: 0, mnSulfate: 9,  znSulfate: 5,   borax: 10, naMolybdate: 0.5 },
        T5: { mgSulfate: 0, kSulfate: 0, mnSulfate: 12, znSulfate: 6.5, borax: 10, naMolybdate: 0.5 },
      },
      sidedress: {
        T1: { actisol_g: 0, farine_g:  84  },
        T2: { actisol_g: 0, farine_g:  267 },
        T3: { actisol_g: 0, farine_g:  695 },
        T4: { actisol_g: 0, farine_g: 1125 },
        T5: { actisol_g: 0, farine_g: 2000 },
      },
      foliaire: { masterVol: 15, backpacks: 1, area: '383 m²', A: [], B: [] },
    },
  },
  {
    retired: '2026-07-18',
    recipe: 'STORED_RECIPE.tomato.sidedress',
    summary: 'Actisol retiré du sidedress tomate (tous stades) — farine de plumes seule',
    reason: 'L\'Actisol 5-3-2 était déjà gated à 0 au T5 (ca-aware-product-gate, sol Ca-saturé) ; sa contribution N/P/K aux stades T1-T4 est retirée pour simplifier le canal en farine-de-plumes-seule. Le Ca du sol est en large surplus (Mehlich-3 Ca ~11 000 kg/ha) donc l\'apport granulaire Actisol n\'est pas requis. Décision Guillaume.',
    replacedBy: 'STORED_RECIPE.tomato.sidedress = farine de plumes seule (actisol_g retiré)',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 0, kSulfate: 0, mnSulfate: 3,  znSulfate: 1.5, borax: 10, naMolybdate: 0.5 },
        T2: { mgSulfate: 0, kSulfate: 0, mnSulfate: 6,  znSulfate: 2.5, borax: 10, naMolybdate: 0.5 },
        T3: { mgSulfate: 0, kSulfate: 0, mnSulfate: 8,  znSulfate: 4,   borax: 10, naMolybdate: 0.5 },
        T4: { mgSulfate: 0, kSulfate: 0, mnSulfate: 9,  znSulfate: 5,   borax: 10, naMolybdate: 0.5 },
        T5: { mgSulfate: 0, kSulfate: 0, mnSulfate: 12, znSulfate: 6.5, borax: 10, naMolybdate: 0.5 },
      },
      sidedress: {
        T1: { actisol_g: 57,  farine_g:  84  },
        T2: { actisol_g: 180, farine_g:  267 },
        T3: { actisol_g: 467, farine_g:  695 },
        T4: { actisol_g: 755, farine_g: 1125 },
        T5: { actisol_g: 0,   farine_g: 2000 },
      },
      foliaire: { masterVol: 15, backpacks: 1, area: '383 m²', A: [], B: [] },
    },
  },
  {
    retired: '2026-07-12',
    recipe: 'STORED_RECIPE.lettuce.fertigation',
    summary: 'Bore fertigation laitue Solubore 0,7 → 1,3 g (rendement relevé)',
    reason: 'Le bore est le seul micronutriment que la cuve laitue doit remplacer 1:1 avec l\'export (sol B sous le seuil de détection → cuve seule source). La cible de rendement passe de ~100 kg/sem sur le bloc à ~180 kg/sem (80 kg/planche toutes les 2 semaines sur 4,5 planches) ; l\'export de bore monte au prorata (~1,5 mg B/kg frais), donc la dose Solubore suit linéairement 0,7 → 1,3 g/sem. Le potassium reste à 400 g (plafond salin, pas l\'export : le remplacement plein ~840 g ajoute ~+1 mS/cm sur culture salée — surveiller le tissu K, appoint par apport au sol). Solubore vérifié Ecocert CAN/CGSB-32.311. Décision Guillaume.',
    replacedBy: 'STORED_RECIPE.lettuce.fertigation — K₂SO₄ 400 g + Solubore 1,3 g par cuve hebdo (bloc Salanova 136,8 m²).',
    fullSnapshot: {
      lettuce: { Potassium: 400, Bore: 0.7 },
    },
  },
  {
    retired: '2026-07-11',
    recipe: 'STORED_RECIPE.lettuce.fertigation',
    summary: 'Cuve laitue réduite à B + K (7 produits → 2), azote en front-load',
    reason: 'À pH planche redescendu à 6,4 le verrouillage racinaire est levé : le sol resupplie Mg/Fe/Mn/Zn/Cu assez vite (banques Mehlich profondes, carences = lockout et non stock) — ces 5 produits, en entretien seul, sont retirés de la cuve. Le potassium passe de 200 à 400 g de K₂SO₄ : remplacement partiel CE-safe (~+0,5 mS/cm sur culture salée ; remplacement plein ~840 g retenu) pour ralentir l\'épuisement de la banque K (645 kg/ha, ~48 sem) — surveiller le tissu K. Le bore passe de 6 g Borax (15 % B) à 0,7 g Solubore (20,5 % B) : le Borax sur-dosait ~4-8× la sortie hebdomadaire (~150 mg B) ; produit basculé vers Solubore (sans Na). L\'azote quitte la cuve — front-load pré-plant (luzerne + actisol + farine de plumes). Tous produits Ecocert CAN/CGSB-32.311. Décision Guillaume.',
    replacedBy: 'STORED_RECIPE.lettuce.fertigation — K₂SO₄ 400 g + Solubore 0,7 g (Mg/Fe/Mn/Zn/Cu retirés ; N en front-load).',
    fullSnapshot: {
      lettuce: { Potassium: 200, Magnésium: 50, Fer: 15, Manganèse: 5, Zinc: 2.7, Bore: 6, Cuivre: 1 },
    },
  },
  {
    retired: '2026-07-11',
    recipe: 'STORED_RECIPE.tomato.foliaire + STORED_RECIPE.tomato.fertigation',
    summary: 'pH beds 6,5 : sprays A+B retirés, oligos Fe/Mn/Zn rendus au fertigation',
    reason: 'Le pH des planches est redescendu à 6,5 en moyenne (mesure EC 1:1 par poids au compteur liquide, 9 juillet 2026, moyenne des 7 planches, étendue 6,1-6,8 ; cible 6,0-6,5). À 6,5 le verrouillage racinaire des sulfates cationiques est levé (courbe sulfate-metal : efficacité canal 0,10 à pH 7,4 → 0,75 à pH 6,5) — le canal foliaire n\'est plus le seul moyen de livrer Fe/Mn/Zn. Spray A (MnSO₄ 18 g + ZnSO₄ 22 g + FeSO₄·7H₂O 90 g + acide citrique 65 g / 15 L) et spray B (CaCl₂·2H₂O 100 g / 15 L) retirés. Mn/Zn rendus au fertigation à la demande pleine de la plante (aucun rabais de crédit-sol appliqué, décision Guillaume) : dose livrée = demande à efficacité 0,75, soit à T5 Mn 12 g / Zn 6,5 g par cuve maître (382,9 m²), ramp par stade. Fe NON fertigé : le sol le couvre à 6,5 (banque Mehlich 310 ppm, SME 0,86 ppm → ~86 % en mass-flow, tissu suff 80 ppm) et le FeSO₄ s\'oxyde dans la cuve maître 5 jours (Fe²⁺→Fe³⁺, colmatage goutteurs) — Fe routé passif (canal sol). Fallback documenté : FeSO₄ granulaire en sidedress (Ecocert, contrairement aux chélates EDDHA/EDTA interdits) si un tissu futur montre une carence Fe. Acide citrique abandonné (c\'était un anti-tache pour le fer foliaire sur fruit, sans objet au niveau racinaire). Spray B abandonné sans remplacement : Ca sol déjà en surplus (Ca-saturé calcaire), le Ca en fertigation est sans effet (Ca xylème-mobile, transpiration-limité) ; le rôle défense (botrytis / chancre par pontage Ca-pectate) cesse — surveiller BER + chancre de tige. Panel tissulaire T5 (22 mai 2026) : Mn 132 ppm élevé, Zn 56 suff, Fe 80 suff — aucune carence, marge pour la transition. Produits inchangés côté cert : FeSO₄·7H₂O, MnSO₄, ZnSO₄ tous Ecocert CAN/CGSB-32.311. Modèle ré-ancré pH 7,4 → 6,5. Déclencheur pour finaliser les doses : prochaine lecture SME Berger à 6,5 (les micros verrouillés remontent en solution — s\'attendre à réduire ou annuler le drip Fe/Mn/Zn).',
    replacedBy: 'STORED_RECIPE.tomato.fertigation avec oligos cationiques Mn/Zn rendus (par cuve maître, ramp T1→T5) — Mn : 3/6/8/9/12 g · Zn : 1,5/2,5/4/5/6,5 g (K/Mg toujours 0, Solubore 10 g, NaMolybdate 0,5 g inchangés ; Fe passif au sol, non fertigé). STORED_RECIPE.tomato.foliaire retiré (plus de spray hebdomadaire).',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T2: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T3: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T4: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T5: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
      },
      sidedress: {
        T1: { actisol_g: 57,  farine_g:   84 },
        T2: { actisol_g: 180, farine_g:  267 },
        T3: { actisol_g: 467, farine_g:  695 },
        T4: { actisol_g: 755, farine_g: 1125 },
        T5: { actisol_g: 0,   farine_g: 2000 },
      },
      foliaire: {
        masterVol: 15, backpacks: 1, area: '383 m²',
        A: [
          { name: 'MnSO₄ (31.5% Mn)', master: '18 g' },
          { name: 'ZnSO₄ (35.5% Zn)', master: '22 g' },
          { name: 'FeSO₄·7H₂O (20% Fe)', master: '90 g' },
          { name: 'Acide citrique', master: '65 g' },
        ],
        B: [
          { name: 'CaCl₂·2H₂O', master: '100 g' },
        ],
      },
    },
  },
  {
    retired: '2026-06-20',
    recipe: 'STORED_RECIPE.nursery.fertigation',
    summary: 'Recette semis re-dérivée anti-sel (poisson 13 → 1,5 mL/L, Océan ajouté)',
    reason: 'La recette pépinière salait les semis (leachate 5,1-5,6 mS/cm, tissu Na 3166, tip-burn, plants bloqués ~16 g) : l\'apport poisson (~2,0 mS/cm) se concentrait en cellule sans drainage. Re-dérivée pour le contrôle du sel (cible plug ~20 g, 1 apport/sem) : le N de poisson et le sel étant couplés, abaisser la cible plug à 20 g divise la demande N par deux et fait passer l\'apport sous la bande sûre. Poisson 13 → 1,5 mL/L, Océan 15-1-1 ajouté à 2 g/L (source N efficace), algues 2 → 1 mL/L, sulfate de fer inchangé (15 mg/L, ~3 ppm Fe, disponible en tourbe acide). CE cuve 2,0 → 0,85 mS/cm. Tous Ecocert CAN/CGSB-32.311. Lessivage 30-50 % par apport (protocole salt-flush). Décision Guillaume.',
    replacedBy: 'STORED_RECIPE.nursery.fertigation — Océan 2 g/L + poisson 1,5 mL/L + algues 1 mL/L + sulfate de fer 0,015 g/L (≈ par chaudière de 94 L : Eau 94 L · Océan 188 g · Poisson 141 mL · Algue 94 mL · Fer 1,4 g).',
    fullSnapshot: {
      nursery: { Ocean_15_1_1: 0, AcadiePoisson: 13, AcadieKelp: 2, IronSulfate: 0.015 },
    },
  },
  {
    retired: '2026-06-20',
    recipe: 'STORED_RECIPE.tomato.foliaire.A',
    summary: 'Acide citrique 65 g ajouté au spray A (chélation 1:1 du fer)',
    reason: 'Le spray A laissait des taches noires sur les fruits, qu\'il fallait laver avant la vente. Les taches sont des dépôts d\'oxyde ferrique : le FeSO₄·7H₂O (90 g, 0,6 %) sèche sur la peau du fruit, le Fe²⁺ s\'oxyde en Fe³⁺ et précipite en oxyde noir soudé à la cuticule. Le fruit ne tire aucun bénéfice du spray (cible = cuticule foliaire) ; tout dépôt sur fruit est pure perte à laver. Le fer reste sur le canal foliaire à dessein (pH sol ~7,4 verrouille le fer racinaire ; les chélates de fer synthétiques (EDTA/EDDHA) sont interdits CAN/CGSB-32.311). Solution : acide citrique 65 g / 15 L ≈ 1:1 molaire avec les 0,32 mol de fer. Le citrate, non volatil, reste dans le film séché et garde le fer oxydé sous forme de citrate ferrique soluble au lieu d\'un oxyde noir insoluble ; il abaisse aussi le pH cuve (cible 4,5-5,5) et améliore l\'absorption cuticulaire. Bande de tolérance 35-95 g ; CE cuve cible 4-6 mS/cm, plafond brûlure ~10. Acide citrique alimentaire validé Ecocert (issu de fermentation, CAN/CGSB-32.311) — produit fournisseur à confirmer avant achat. Décision Guillaume sur lecture spécialiste (mécanisme oxyde ferrique).',
    replacedBy: 'STORED_RECIPE.tomato.foliaire.A avec acide citrique 65 g (tous mélanges) — Mn 18 g + Zn 22 g + Fe 90 g + acide citrique 65 g (spray B CaCl₂ inchangé). Calibrer pH (4,5-5,5) et CE (4-6 mS/cm) au compteur sur un sac à dos ; ajuster la dose si taches Mn persistent (vers 95 g) ou si CE dépasse le plafond.',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T2: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T3: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T4: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T5: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
      },
      sidedress: {
        T1: { actisol_g: 57,  farine_g:   84 },
        T2: { actisol_g: 180, farine_g:  267 },
        T3: { actisol_g: 467, farine_g:  695 },
        T4: { actisol_g: 755, farine_g: 1125 },
        T5: { actisol_g: 0,   farine_g: 2000 },
      },
      foliaire: {
        masterVol: 15, backpacks: 1, area: '383 m²',
        A: [
          { name: 'MnSO₄ (31.5% Mn)', master: '18 g', note: 'réduit 22→18 g 2026-06-03 — ~60% demande, cap toxicité sans yucca' },
          { name: 'ZnSO₄ (35.5% Zn)', master: '22 g' },
          { name: 'FeSO₄·7H₂O (20% Fe)', master: '90 g', note: 'augmenté 80→90 g 2026-06-03 — ~95% demande (cuticule contourne lockout sol)' },
        ],
        B: [
          { name: 'CaCl₂·2H₂O', master: '100 g', note: 'Ecocert vérifié ; 2×/semaine ; sans surfactant — coverage cuticulaire ~0.15 ; bypass Ca racinaire pour défense botrytis' },
        ],
      },
    },
  },
  {
    retired: '2026-06-05',
    recipe: 'STORED_RECIPE.tomato.foliaire.A',
    summary: 'CuSO₄ retiré du foliaire (2 g → 0) — feed nutritif redondant',
    reason: 'Le cuivre foliaire était appliqué comme apport nutritif, pas comme fongicide. Le tissu lit un Cu élevé (résidu de pulvérisation probable — le Cu se lie à la cuticule et résiste au lavage labo) et le Cu sol est normal : aucune carence à nourrir. Le cuivre a la fenêtre suffisance→toxicité la plus étroite des micros et charge le sol de façon permanente (suivi par la certification organique CAN/CGSB-32.311), donc un feed sans carence a un ROI négatif. La demande en Cu est minuscule et le sol (Cu normal) couvre l\'absorption racinaire de base — arrêter le supplément ne crée pas de carence à court terme ; toute carence éventuelle apparaîtrait lentement sur la nouvelle croissance (semaines d\'avance) et se corrigerait par une petite dose ponctuelle, pas un feed permanent. Décision Guillaume sur lecture spécialiste (tissu Cu élevé + Cu sol normal).',
    replacedBy: 'STORED_RECIPE.tomato.foliaire.A sans ligne CuSO₄ — Mn + Zn + Fe seuls (spray B CaCl₂ inchangé). Surveiller la nouvelle croissance ; ré-évaluer au prochain test tissulaire.',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T2: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T3: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T4: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
        T5: { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 },
      },
      sidedress: {
        T1: { actisol_g: 57,  farine_g:   84 },
        T2: { actisol_g: 180, farine_g:  267 },
        T3: { actisol_g: 467, farine_g:  695 },
        T4: { actisol_g: 755, farine_g: 1125 },
        T5: { actisol_g: 0,   farine_g: 2000 },
      },
      foliaire: {
        masterVol: 15, backpacks: 1, area: '383 m²',
        A: [
          { name: 'MnSO₄ (31.5% Mn)', master: '18 g', note: 'réduit 22→18 g 2026-06-03 — ~60% demande, cap toxicité sans yucca' },
          { name: 'ZnSO₄ (35.5% Zn)', master: '22 g' },
          { name: 'CuSO₄ (25% Cu)', master: '2 g', note: 'réduit 4→2 g 2026-05-05 — toxicité Cu observée (taches noires) sans yucca, local pooling concentre ~150-200 ppm Cu effective' },
          { name: 'FeSO₄·7H₂O (20% Fe)', master: '90 g', note: 'augmenté 80→90 g 2026-06-03 — ~95% demande (cuticule contourne lockout sol)' },
        ],
        B: [
          { name: 'CaCl₂·2H₂O', master: '100 g', note: 'Ecocert vérifié ; 2×/semaine ; sans surfactant — coverage cuticulaire ~0.15 ; bypass Ca racinaire pour défense botrytis' },
        ],
      },
    },
  },
  {
    retired: '2026-06-05',
    recipe: 'STORED_RECIPE.tomato.fertigation',
    summary: 'K₂SO₄ + MgSO₄ coupés à 0 tous stades (canal fertigation porte B + Mo seuls)',
    reason: 'Surplus confirmé sur les deux pools. SME 2026-06-04 (solution sol, pool immédiatement disponible) : K 301,7 ppm (≥ plafond 300), Mg 158,4 ppm (~1,6× plafond 100), CE 3,96 mmhos/cm (au-dessus du plafond 3,5). Mehlich-3 2026-04-10 (réserve échangeable) : K 7,3 % de saturation de la CEC (cible 3-5 %), Mg 18,3 % (cible 10-15 %), CEC 33 meq/100g — banque pluri-saisonnière. Aucun risque d\'approvisionnement : la plante a déjà plus de K/Mg qu\'elle n\'en absorbe. La coupe est CORRECTIVE — K₂SO₄ et MgSO₄ chargent la CE (cations + sulfate ; le sulfate solution est déjà à 1787 ppm) qui dépasse le plafond et bride l\'absorption d\'eau/nutriments. Complémentaire à la campagne soufre (Tiger ajoute du sulfate en s\'oxydant → couper les sels sulfatés fait de la place). Décline lentement (mois, pas semaines) : la CEC recharge la solution + l\'acidification déplace des cations en solution. Reprise d\'une dose d\'entretien seulement quand un SME ultérieur montre K/Mg revenus en milieu de gamme ET CE < 3,5. Décision Guillaume sur lecture spécialiste des deux analyses de sol.',
    replacedBy: 'STORED_RECIPE.tomato.fertigation.{T1..T5} = { mgSulfate: 0, kSulfate: 0, borax: 10, naMolybdate: 0.5 } — canal fertigation = bore (Solubore 10 g) + molybdène (0,5 g) seuls.',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 276,  kSulfate: 410,  borax: 10, naMolybdate: 0.5 },
        T2: { mgSulfate: 873,  kSulfate: 1297, borax: 10, naMolybdate: 0.5 },
        T3: { mgSulfate: 723,  kSulfate: 1689, borax: 10, naMolybdate: 0.5 },
        T4: { mgSulfate: 1171, kSulfate: 2929, borax: 10, naMolybdate: 0.5 },
        T5: { mgSulfate: 1000, kSulfate: 5500, borax: 10, naMolybdate: 0.5 },
      },
      sidedress: {
        T1: { actisol_g: 57,  farine_g:   84 },
        T2: { actisol_g: 180, farine_g:  267 },
        T3: { actisol_g: 467, farine_g:  695 },
        T4: { actisol_g: 755, farine_g: 1125 },
        T5: { actisol_g: 0,   farine_g: 2000 },
      },
      foliaire: {
        masterVol: 15, backpacks: 1, area: '383 m²',
        A: [
          { name: 'MnSO₄ (31.5% Mn)', master: '18 g', note: 'réduit 22→18 g 2026-06-03 — ~60% demande, cap toxicité sans yucca' },
          { name: 'ZnSO₄ (35.5% Zn)', master: '22 g' },
          { name: 'CuSO₄ (25% Cu)', master: '2 g', note: 'réduit 4→2 g 2026-05-05 — toxicité Cu observée (taches noires) sans yucca, local pooling concentre ~150-200 ppm Cu effective' },
          { name: 'FeSO₄·7H₂O (20% Fe)', master: '90 g', note: 'augmenté 80→90 g 2026-06-03 — ~95% demande (cuticule contourne lockout sol)' },
        ],
        B: [
          { name: 'CaCl₂·2H₂O', master: '100 g', note: 'Ecocert vérifié ; 2×/semaine ; sans surfactant — coverage cuticulaire ~0.15 ; bypass Ca racinaire pour défense botrytis' },
        ],
      },
    },
  },
  {
    retired: '2026-06-04',
    recipe: 'STORED_RECIPE.tomato.{fertigation, foliaire}',
    summary: 'Molybdène déplacé foliaire → fertigation (NaMolybdate 1 g foliaire → 0,5 g fertigation tous stades)',
    reason: 'Correction de canal pour le molybdène. Mo avait été retiré du fertigation avec les oligos cationiques (2026-06-03) — mais Mo ne suit PAS la règle de verrouillage pH : le molybdate (MoO₄²⁻, anionique) devient PLUS disponible quand le pH monte, donc à pH sol 7,4 l\'absorption racinaire est élevée (efficacité canal 1.00), comme le bore. Il rejoint donc le bore sur le canal systémique fertigation (micros non-verrouillés = B + Mo ; foliaire = cations Fe/Mn/Zn/Cu qui ont besoin du contournement cuticulaire). Dose : foliaire portait 1 g (rembourré pour la perte de coverage ~30 % sans yucca) ; sur fertigation à ~100 % d\'efficacité, 0,5 g (cible FP, ~100 % demande) suffit. (1) FERTIGATION T1-T5 : ajout NaMolybdate 0,5 g tous stades. (2) FOLIAIRE spray A : ligne Molybdate de sodium retirée. Cert : même NaMolybdate déjà en usage, Ecocert — simple changement de canal, aucun produit nouveau. Mg/K/B, reste foliaire, sidedress inchangés.',
    replacedBy: 'STORED_RECIPE.tomato.fertigation.{T1..T5} = { mgSulfate, kSulfate, borax: 10, naMolybdate: 0.5 } ; STORED_RECIPE.tomato.foliaire.A sans ligne Molybdate (Mn 18 g, Zn 22 g, Cu 2 g, Fe 90 g).',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 276,  kSulfate: 410,  borax: 10 },
        T2: { mgSulfate: 873,  kSulfate: 1297, borax: 10 },
        T3: { mgSulfate: 723,  kSulfate: 1689, borax: 10 },
        T4: { mgSulfate: 1171, kSulfate: 2929, borax: 10 },
        T5: { mgSulfate: 1000, kSulfate: 5500, borax: 10 },
      },
      sidedress: {
        T1: { actisol_g: 57,  farine_g:   84 },
        T2: { actisol_g: 180, farine_g:  267 },
        T3: { actisol_g: 467, farine_g:  695 },
        T4: { actisol_g: 755, farine_g: 1125 },
        T5: { actisol_g: 0,   farine_g: 2000 },
      },
      foliaire: {
        masterVol: 15, backpacks: 1, area: '383 m²',
        A: [
          { name: 'MnSO₄ (31.5% Mn)', master: '18 g', note: 'réduit 22→18 g 2026-06-03 — ~60% demande, cap toxicité sans yucca' },
          { name: 'ZnSO₄ (35.5% Zn)', master: '22 g' },
          { name: 'CuSO₄ (25% Cu)', master: '2 g', note: 'réduit 4→2 g 2026-05-05 — toxicité Cu observée (taches noires) sans yucca, local pooling concentre ~150-200 ppm Cu effective' },
          { name: 'Molybdate de sodium (39.6% Mo)', master: '1 g' },
          { name: 'FeSO₄·7H₂O (20% Fe)', master: '90 g', note: 'augmenté 80→90 g 2026-06-03 — ~95% demande (cuticule contourne lockout sol)' },
        ],
        B: [
          { name: 'CaCl₂·2H₂O', master: '100 g', note: 'Ecocert vérifié ; 2×/semaine ; sans surfactant — coverage cuticulaire ~0.15 ; bypass Ca racinaire pour défense botrytis' },
        ],
      },
    },
  },
  {
    retired: '2026-06-03',
    recipe: 'STORED_RECIPE.tomato.fertigation',
    summary: 'Bore fertigation Solubore 9 → 10 g tous stades',
    reason: 'Bump de bore décidé par Guillaume (appétit-risque opérateur). Tissu B au panel 2026-05-23 = 57 ppm, « suff » (plancher 31, plafond 150) — non limitant ; le 9 g (~107 % demande) tenait déjà le tissu stable. Le passage à 10 g (~119 % demande) reste loin du plafond 150 et sans enjeu cert (Solubore vérifié Ecocert 2026-05-08), mais sur-réplénit légèrement l\'offtake : surveiller le prochain panel pour dérive à la hausse (le bore s\'accumule, peu mobile, lent à lessiver). Mono-canal conservé (foliaire sans bore). Mg/K, foliaire, sidedress inchangés.',
    replacedBy: 'STORED_RECIPE.tomato.fertigation.{T1..T5} = { mgSulfate, kSulfate, borax: 10 } (Solubore 10 g).',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 276,  kSulfate: 410,  borax: 9 },
        T2: { mgSulfate: 873,  kSulfate: 1297, borax: 9 },
        T3: { mgSulfate: 723,  kSulfate: 1689, borax: 9 },
        T4: { mgSulfate: 1171, kSulfate: 2929, borax: 9 },
        T5: { mgSulfate: 1000, kSulfate: 5500, borax: 9 },
      },
      sidedress: {
        T1: { actisol_g: 57,  farine_g:   84 },
        T2: { actisol_g: 180, farine_g:  267 },
        T3: { actisol_g: 467, farine_g:  695 },
        T4: { actisol_g: 755, farine_g: 1125 },
        T5: { actisol_g: 0,   farine_g: 2000 },
      },
      foliaire: {
        masterVol: 15, backpacks: 1, area: '383 m²',
        A: [
          { name: 'MnSO₄ (31.5% Mn)', master: '18 g', note: 'réduit 22→18 g 2026-06-03 — ~60% demande, cap toxicité sans yucca' },
          { name: 'ZnSO₄ (35.5% Zn)', master: '22 g' },
          { name: 'CuSO₄ (25% Cu)', master: '2 g', note: 'réduit 4→2 g 2026-05-05 — toxicité Cu observée (taches noires) sans yucca, local pooling concentre ~150-200 ppm Cu effective' },
          { name: 'Molybdate de sodium (39.6% Mo)', master: '1 g' },
          { name: 'FeSO₄·7H₂O (20% Fe)', master: '90 g', note: 'augmenté 80→90 g 2026-06-03 — ~95% demande (cuticule contourne lockout sol)' },
        ],
        B: [
          { name: 'CaCl₂·2H₂O', master: '100 g', note: 'Ecocert vérifié ; 2×/semaine ; sans surfactant — coverage cuticulaire ~0.15 ; bypass Ca racinaire pour défense botrytis' },
        ],
      },
    },
  },
  {
    retired: '2026-06-03',
    recipe: 'STORED_RECIPE.tomato.{fertigation, foliaire}',
    summary: 'Bore mono-canal : fertigation Solubore 11→9 g tous stades ; bore foliaire retiré (Solubore 7 g → 0)',
    reason: 'Réconciliation du bore sur un seul canal. Le bore était livré en double — fertigation 11 g Solubore (~131 % de la demande) ET foliaire 7 g Solubore (~50 %), soit ~180 % cumulé. Pour un nutriment à fenêtre déficience→toxicité étroite, ce surplus n\'a aucun bénéfice agronomique. (1) FERTIGATION T1-T5 : Solubore 11 → 9 g sur tous les stades — retour au dosage validé Ecocert (2026-05-08) à ~107 % de la demande T5. Le 11 g était un report de l\'ère borax (bump cicatrisation lésions 2026-05-28, alors borax 11.3 % B = ~72 % demande) qui sur-dose maintenant que le produit est Solubore (20.5 % B). (2) FOLIAIRE spray A : bore retiré entièrement (Solubore 7 g → 0). La fertigation porte le bore : borate non-ionique, efficacité canal 1.00 (non verrouillé à pH 7,4, comme le molybdate), livraison systémique par le xylème — ce qui corrige l\'immobilité phloémienne du bore foliaire. Le bore foliaire était le canal redondant et inférieur (immobile, cap brûlure, coverage 30 % sans yucca). Net : bore sur fertigation seule à ~107 % au lieu de ~180 % bi-canal. Cert : Solubore vérifié Ecocert (2026-05-08) ; aucun produit nouveau. Mg/K, oligos foliaires restants, sidedress inchangés.',
    replacedBy: 'STORED_RECIPE.tomato.fertigation.{T1..T5} = { mgSulfate, kSulfate, borax: 9 } (Solubore 9 g) ; STORED_RECIPE.tomato.foliaire.A sans ligne Solubore (Mn 18 g, Zn 22 g, Cu 2 g, Mo 1 g, Fe 90 g).',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 276,  kSulfate: 410,  borax: 11 },
        T2: { mgSulfate: 873,  kSulfate: 1297, borax: 11 },
        T3: { mgSulfate: 723,  kSulfate: 1689, borax: 11 },
        T4: { mgSulfate: 1171, kSulfate: 2929, borax: 11 },
        T5: { mgSulfate: 1000, kSulfate: 5500, borax: 11 },
      },
      sidedress: {
        T1: { actisol_g: 57,  farine_g:   84 },
        T2: { actisol_g: 180, farine_g:  267 },
        T3: { actisol_g: 467, farine_g:  695 },
        T4: { actisol_g: 755, farine_g: 1125 },
        T5: { actisol_g: 0,   farine_g: 2000 },
      },
      foliaire: {
        masterVol: 15, backpacks: 1, area: '383 m²',
        A: [
          { name: 'MnSO₄ (31.5% Mn)', master: '18 g', note: 'réduit 22→18 g 2026-06-03 — ~60% demande, cap toxicité sans yucca' },
          { name: 'ZnSO₄ (35.5% Zn)', master: '22 g' },
          { name: 'Solubore (20.5% B)', master: '7 g' },
          { name: 'CuSO₄ (25% Cu)', master: '2 g', note: 'réduit 4→2 g 2026-05-05 — toxicité Cu observée (taches noires) sans yucca, local pooling concentre ~150-200 ppm Cu effective' },
          { name: 'Molybdate de sodium (39.6% Mo)', master: '1 g' },
          { name: 'FeSO₄·7H₂O (20% Fe)', master: '90 g', note: 'augmenté 80→90 g 2026-06-03 — ~95% demande (cuticule contourne lockout sol)' },
        ],
        B: [
          { name: 'CaCl₂·2H₂O', master: '100 g', note: 'Ecocert vérifié ; 2×/semaine ; sans surfactant — coverage cuticulaire ~0.15 ; bypass Ca racinaire pour défense botrytis' },
        ],
      },
    },
  },
  {
    retired: '2026-06-03',
    recipe: 'STORED_RECIPE.tomato.{fertigation, foliaire}',
    summary: 'Fertigation dépouillée K+Mg+B seul (oligos cationiques + Mo retirés, B→11 g Solubore tous stades) ; foliaire Mn 22→18 g, Fe 80→90 g',
    reason: 'Alignement du canal fertigation sur la stratégie pH-lockout. (1) FERTIGATION T1-T5 : retrait de Fe / Zn / Mn / Cu (oligos cationiques) et Mo du canal fertigation — à pH sol ~7,4 ces cations sont verrouillés en racinaire (inefficaces), ils sont livrés en foliaire où l\'absorption cuticulaire contourne le lockout. Bore conservé comme seul oligo fertigation et porté à 11 g sur tous les stades (T1-T4 : 9 → 11 g ; T5 inchangé à 11) ; produit basculé de borax (borate de sodium) vers Solubore (acide borique non-ionique, 100 % efficace à pH 7,4, sans apport de Na). Mg et K inchangés sur tous les stades. NB clé de données : la valeur B reste sous la clé `borax` (le rendu drift la libelle déjà « Solubore ») — renommer la clé en `solubore` est un suivi lane-codeur. (2) FOLIAIRE spray A : MnSO₄ 22 → 18 g (~60 % demande, cap toxicité sans yucca) ; FeSO₄·7H₂O 80 → 90 g (~95 % demande). Bore reste 2-canaux (foliaire Solubore 7 g conservé EN PLUS du fertigation — choix opérateur). Cert : Solubore vérifié Ecocert (2026-05-08) ; retraits de produits sans enjeu cert. Sidedress inchangé.',
    replacedBy: 'STORED_RECIPE.tomato.fertigation.{T1..T5} = { mgSulfate, kSulfate, borax: 11 } (Fe/Zn/Mn/Cu/Mo retirés ; borax = Solubore 11 g) ; STORED_RECIPE.tomato.foliaire.A : MnSO₄ 18 g, FeSO₄·7H₂O 90 g.',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 276,  kSulfate: 410,  feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9,  naMolybdate: 1 },
        T2: { mgSulfate: 873,  kSulfate: 1297, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9,  naMolybdate: 1 },
        T3: { mgSulfate: 723,  kSulfate: 1689, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9,  naMolybdate: 1 },
        T4: { mgSulfate: 1171, kSulfate: 2929, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9,  naMolybdate: 1 },
        T5: { mgSulfate: 1000, kSulfate: 5500, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 11, naMolybdate: 1 },
      },
      sidedress: {
        T1: { actisol_g: 57,  farine_g:   84 },
        T2: { actisol_g: 180, farine_g:  267 },
        T3: { actisol_g: 467, farine_g:  695 },
        T4: { actisol_g: 755, farine_g: 1125 },
        T5: { actisol_g: 0,   farine_g: 2000 },
      },
      foliaire: {
        masterVol: 15, backpacks: 1, area: '383 m²',
        A: [
          { name: 'MnSO₄ (31.5% Mn)', master: '22 g' },
          { name: 'ZnSO₄ (35.5% Zn)', master: '22 g' },
          { name: 'Solubore (20.5% B)', master: '7 g' },
          { name: 'CuSO₄ (25% Cu)', master: '2 g', note: 'réduit 4→2 g 2026-05-05 — toxicité Cu observée (taches noires) sans yucca, local pooling concentre ~150-200 ppm Cu effective' },
          { name: 'Molybdate de sodium (39.6% Mo)', master: '1 g' },
          { name: 'FeSO₄·7H₂O (20% Fe)', master: '80 g' },
        ],
        B: [
          { name: 'CaCl₂·2H₂O', master: '100 g', note: 'Ecocert vérifié ; 2×/semaine ; sans surfactant — coverage cuticulaire ~0.15 ; bypass Ca racinaire pour défense botrytis' },
        ],
      },
    },
  },
  {
    retired: '2026-05-28',
    recipe: 'STORED_RECIPE.tomato.{fertigation, sidedress, foliaire}',
    summary: 'Stratégie anti-botrytis T5 : Mg/K coupés (antagonisme Ca), borax remis, farine bump, spray B CaCl₂ ré-ajouté',
    reason: 'Pivot stratégique : défense Ca contre botrytis + vigueur de la plante (farine ↑). (1) Fertigation T5 : MgSO₄ 2800 → 1000 g et K₂SO₄ 7000 → 5500 g — Mg et K en excès gênent l\'absorption racinaire du Ca (antagonisme cationique au membrane). Borax remis à 11 g (était retiré 2026-05-23) — B aide à la cicatrisation des lésions, bon contre la propagation botrytis. Cuve maître 170 L → 110 L sur cycle 5 jours (au lieu de 7) : assure que la dose hebdomadaire complète est livrée pendant les 5 premiers jours ; jours 6-7 fertigation à eau claire. Oligos Fe / Zn / Mn / Cu / Mo inchangés. (2) Sidedress T5 : Actisol 5-3-2 retiré (était déjà gaté par ca-aware-product-gate sur sol Ca-saturé — STORED s\'aligne désormais sur FP_RECIPE_T5) ; farine de plumes 1341 → 2000 g par planche pour vigueur additionnelle. (3) Foliaire : spray B CaCl₂·2H₂O 100 g / 15 L réintroduit (cible foliar-ce-under-burn-cap burn cap 0,67 %), 2×/semaine, sans surfactant — coverage cuticulaire ~0.15, livraison ~17 mg Ca/m²/sem, bypass des obstacles racinaires de Ca pour défense botrytis. Source CaCl₂ vérifiée Ecocert (était la raison du retrait 2026-05-06). Modèle Ca recipe (data.js + computeFoliarSupply) reste gated/todo — STORED audit-trail ouvert avant le pipeline de rendu. T1-T4 inchangés sur les trois canaux — pivot appliqué seulement au stage courant T5.',
    replacedBy: 'STORED_RECIPE.tomato.fertigation.T5 = { mgSulfate: 1000, kSulfate: 5500, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 11, naMolybdate: 1 } (cuve 110 L / 5 jours) ; STORED_RECIPE.tomato.sidedress.T5 = { actisol_g: 0, farine_g: 2000 } ; STORED_RECIPE.tomato.foliaire.B = [{ name: \'CaCl₂·2H₂O\', master: \'100 g\', note: \'Ecocert vérifié ; 2×/sem ; sans surfactant — coverage 0.15\' }].',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 276,  kSulfate: 410,  feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9, naMolybdate: 1 },
        T2: { mgSulfate: 873,  kSulfate: 1297, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9, naMolybdate: 1 },
        T3: { mgSulfate: 723,  kSulfate: 1689, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9, naMolybdate: 1 },
        T4: { mgSulfate: 1171, kSulfate: 2929, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9, naMolybdate: 1 },
        T5: { mgSulfate: 2800, kSulfate: 7000, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, naMolybdate: 1 },
      },
      sidedress: {
        T1: { actisol_g: 57,  farine_g:   84 },
        T2: { actisol_g: 180, farine_g:  267 },
        T3: { actisol_g: 467, farine_g:  695 },
        T4: { actisol_g: 755, farine_g: 1125 },
        T5: { actisol_g: 900, farine_g: 1341 },
      },
      foliaire: {
        masterVol: 15, backpacks: 1, area: '383 m²',
        A: [
          { name: 'MnSO₄ (31.5% Mn)', master: '22 g' },
          { name: 'ZnSO₄ (35.5% Zn)', master: '22 g' },
          { name: 'Solubore (20.5% B)', master: '7 g' },
          { name: 'CuSO₄ (25% Cu)', master: '2 g', note: 'réduit 4→2 g 2026-05-05 — toxicité Cu observée (taches noires) sans yucca, local pooling concentre ~150-200 ppm Cu effective' },
          { name: 'Molybdate de sodium (39.6% Mo)', master: '1 g' },
          { name: 'FeSO₄·7H₂O (20% Fe)', master: '80 g' },
        ],
      },
    },
  },
  {
    retired: '2026-05-23',
    recipe: 'STORED_RECIPE.tomato.fertigation.T5',
    summary: 'T5 revu PA Taillon : MgSO₄ 1396→2800 g, K₂SO₄ 3489→7000 g, borax retiré',
    reason: 'Nouvelle recommandation PA Taillon (Climax Conseils, 2026-05-23) pour le pic de production T5 — MgSO₄ et K₂SO₄ doublés (1396 → 2800 g et 3489 → 7000 g par cycle de mélange) ; borax retiré du canal fertigation (B continue d\'être livré via le foliaire Solubore 7 g / 15 L). Oligos Fe / Zn / Mn / Cu / Mo inchangés. T1-T4 inchangés — bascule appliquée seulement au stage courant.',
    replacedBy: 'STORED_RECIPE.tomato.fertigation.T5 = { mgSulfate: 2800, kSulfate: 7000, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, naMolybdate: 1 } — borax retiré.',
    fullSnapshot: {
      fertigation: {
        T1: { mgSulfate: 276,  kSulfate: 410,  feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9, naMolybdate: 1 },
        T2: { mgSulfate: 873,  kSulfate: 1297, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9, naMolybdate: 1 },
        T3: { mgSulfate: 723,  kSulfate: 1689, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9, naMolybdate: 1 },
        T4: { mgSulfate: 1171, kSulfate: 2929, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9, naMolybdate: 1 },
        T5: { mgSulfate: 1396, kSulfate: 3489, feSulfate: 20, znSulfate: 4, mnSulfate: 7, cuSulfate: 1, borax: 9, naMolybdate: 1 },
      },
      sidedress: {
        T1: { actisol_g: 57,  farine_g:   84 },
        T2: { actisol_g: 180, farine_g:  267 },
        T3: { actisol_g: 467, farine_g:  695 },
        T4: { actisol_g: 755, farine_g: 1125 },
        T5: { actisol_g: 900, farine_g: 1341 },
      },
      foliaire: {
        masterVol: 15, backpacks: 1, area: '383 m²',
        A: [
          { name: 'MnSO₄ (31.5% Mn)', master: '22 g' },
          { name: 'ZnSO₄ (35.5% Zn)', master: '22 g' },
          { name: 'Solubore (20.5% B)', master: '7 g' },
          { name: 'CuSO₄ (25% Cu)', master: '2 g', note: 'réduit 4→2 g 2026-05-05 — toxicité Cu observée (taches noires) sans yucca, local pooling concentre ~150-200 ppm Cu effective' },
          { name: 'Molybdate de sodium (39.6% Mo)', master: '1 g' },
          { name: 'FeSO₄·7H₂O (20% Fe)', master: '80 g' },
        ],
      },
    },
  },
  {
    retired: '2026-05-08',
    recipe: 'TOMATO_STAGES const (memoized snapshot of computeStageRecipe)',
    summary: 'Indirection vestigiale supprimée — computeStageRecipe() appelée directement',
    snapshot: {
      structure: 'const TOMATO_STAGES = { T1: computeStageRecipe(T1), ..., T5: computeStageRecipe(T5) }',
    },
    reason: 'Vestigial indirection from mass-balance refactor — redundant with computeStageRecipe(). Made the stored-vs-FP-drift check meaningless because stored = computed by construction. Path A cleanup: drop the const, call the function directly, retire the drift check.',
    replacedBy: 'Direct calls to computeStageRecipe(stage) at every reader site.',
  },
  {
    retired: '2026-05-07',
    recipe: 'TOMATO_STAGES.T6 + TOMATO_SIDEDRESS.T6 (fin de saison stage, weeks 24-28)',
    summary: 'Stage T6 (fin de saison, sem 24-28) supprimé — T5 étendu',
    snapshot: {
      TOMATO_STAGES_T6: { mgSulfate: 700, kSulfate: 1745 },  // pre-mass-balance values
      TOMATO_SIDEDRESS_T6: { actisol_g: 0, farine_g: 0 },
      stageYield_T6: 0.7,
      rationale: 'Implemented OAQ §4.3.2 end-of-season fertilizer reduction (~50% cut)',
    },
    reason: 'Mass-balance refactor superseded the heuristic. Plants still remove K via fruit at end-of-season — arbitrary 50% fertigation cut has no first-principles basis. T5 now runs to crop-out at sem 28.',
    replacedBy: 'T5 extended to cover weeks 19-28; mass-balance recipe applies uniformly through end of cycle.',
  },
  {
    retired: '2026-05-07',
    recipe: 'TOMATO_STAGES (hand-set Haifa-anchored values × multipliers)',
    summary: 'TOMATO_STAGES valeurs dérivées (mass-balance) au lieu de hand-set',
    snapshot: {
      T1: { mgSulfate: 276, kSulfate: 410 },
      T2: { mgSulfate: 873, kSulfate: 1297 },
      T3: { mgSulfate: 723, kSulfate: 1689 },
      T4: { mgSulfate: 1171, kSulfate: 2929 },
      T5: { mgSulfate: 1396, kSulfate: 3489 },
      T6: { mgSulfate: 700,  kSulfate: 1745 },
    },
    reason: 'Replaced by computeStageRecipe() — pure mass-balance derivation from offtake (fruit + biomass) − sidedress − compost. Hand-set values had no first-principles justification.',
    replacedBy: 'computeStageRecipe(stage) using RECIPE_INPUTS + mass-balance formula',
  },
  {
    retired: '2026-05-07',
    recipe: 'getMultK / getMultMg fertigation multipliers',
    summary: 'Multiplicateurs K (1.2×) / Mg (2.0×) ramenés à 1.0×',
    snapshot: { K: 1.2, Mg: 2.0 },
    reason: 'Reverted from policy bumps (1.2× K, 2× Mg) back to 1.0× as part of mass-balance refactor. Multipliers themselves now obsolete since TOMATO_STAGES is computed.',
    replacedBy: 'TOMATO_STAGES values now derived directly; multipliers held at 1.0 as no-ops pending removal.',
  },
  {
    retired: '2026-05-06',
    recipe: 'FOLIAR.tomato.B (CaCl₂ anti-BER spray)',
    summary: 'Spray B (CaCl₂ anti-BER) retiré',
    snapshot: { product: 'CaCl₂·2H₂O 100 g per 15 L spray, even-week alternation' },
    reason: 'Teris industrial-grade Ecocert listing not verified (audit Finding 9, ecocert-only-products). BER prevention now via ventilation + humidity management.',
    replacedBy: 'Climate control protocol on Climat page',
  },
  {
    retired: '2026-05-06',
    recipe: 'FOLIAR.tomato.A Cu dose',
    summary: 'Dose Cu réduite 4 g → 2 g par 15 L',
    snapshot: { CuSO4: '4 g per 15 L spray' },
    reason: 'Cu toxicity observed in image diagnostic; no surfactant in current Spray A so leaf burn risk higher than budget. Cut to 2 g.',
    replacedBy: 'CuSO₄ 2 g per 15 L (current STORED_RECIPE.tomato.foliaire.A)',
  },
  // Add new entries above this line as recipes are retired.
];
