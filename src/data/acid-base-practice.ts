export interface AcidBasePracticeCase {
  id: string
  title: string
  labs: string
  answer: string
  explanation: string
}

export const acidBaseEquationCases: AcidBasePracticeCase[] = [
  {
    id: 'eq-1',
    title: 'Case 1',
    labs: 'ABG: pH 7.32 · PaCO₂ 30 mmHg · HCO₃⁻ 15 mEq/L',
    answer: 'Metabolic acidosis with appropriate respiratory compensation.',
    explanation: `1. pH 7.32 is acidemic → acidosis is present.
2. HCO₃⁻ 15 mEq/L is low → the primary process is metabolic acidosis.
3. Expected compensation (Winter's formula): PaCO₂ = (1.5 × 15) + 8 = 30.5 mmHg (±2).
4. Measured PaCO₂ is 30 mmHg, which falls within the expected range.
5. No second primary disorder is required to explain the blood gas.`,
  },
  {
    id: 'eq-2',
    title: 'Case 2',
    labs: 'ABG: pH 7.22 · PaCO₂ 38 mmHg · HCO₃⁻ 14 mEq/L',
    answer: 'Metabolic acidosis plus respiratory acidosis.',
    explanation: `1. pH 7.22 with low HCO₃⁻ → primary metabolic acidosis.
2. Winter's expected PaCO₂ = (1.5 × 14) + 8 = 29 mmHg (±2), so the compensatory range is roughly 27–31 mmHg.
3. Measured PaCO₂ is 38 mmHg, which is higher than expected.
4. The patient is not hypoventilating enough for the degree of metabolic acidosis, so a concurrent respiratory acidosis is present.`,
  },
  {
    id: 'eq-3',
    title: 'Case 3',
    labs: 'ABG: pH 7.30 · PaCO₂ 25 mmHg · HCO₃⁻ 10 mEq/L',
    answer: 'Metabolic acidosis plus respiratory alkalosis.',
    explanation: `1. Low pH and very low HCO₃⁻ establish metabolic acidosis as one primary process.
2. Winter's expected PaCO₂ = (1.5 × 10) + 8 = 23 mmHg (±2).
3. Measured PaCO₂ is 25 mmHg. Although close to the compensated range, the pH and bicarbonate pattern is best explained by a second primary process lowering PaCO₂.
4. A concurrent respiratory alkalosis is lowering PaCO₂ while metabolic acidosis lowers HCO₃⁻, producing the mixed disorder.`,
  },
  {
    id: 'eq-4',
    title: 'Case 4',
    labs: 'ABG: pH 7.40 · PaCO₂ 40 mmHg · HCO₃⁻ 24 mEq/L',
    answer: 'No acid-base disorder.',
    explanation: `1. pH 7.40 is within the normal range.
2. PaCO₂ 40 mmHg and HCO₃⁻ 24 mEq/L are both within normal limits.
3. No primary respiratory or metabolic disturbance is present.`,
  },
  {
    id: 'eq-5',
    title: 'Case 5',
    labs:
      'ABG: pH 6.99 · PaCO₂ 13 mmHg · HCO₃⁻ 3 mEq/L\nBMP: Na⁺ 135 mEq/L · Cl⁻ 115 mEq/L · HCO₃⁻ 3 mEq/L',
    answer: 'Anion-gap metabolic acidosis plus non-anion-gap metabolic acidosis.',
    explanation: `1. Severe acidemia with very low HCO₃⁻ → primary metabolic acidosis.
2. Anion gap = 135 − (115 + 3) = 17 mEq/L. Using a normal gap of 10, this is elevated → anion-gap metabolic acidosis (AGMA).
3. Winter's expected PaCO₂ = (1.5 × 3) + 8 = 12.5 mmHg (±2). Measured PaCO₂ 13 mmHg is appropriate compensation for the metabolic acidosis.
4. Delta gap = 17 − 10 = 7.
5. Delta bicarbonate = 24 − 3 = 21.
6. Delta/delta = 7 ÷ 21 = 0.33, which is less than 1.
7. A delta/delta < 1 means the bicarbonate fell more than the anion gap alone explains → a concurrent non-anion-gap metabolic acidosis is present.`,
  },
  {
    id: 'eq-6',
    title: 'Case 6',
    labs:
      'ABG: pH 7.30 · PaCO₂ 45 mmHg · HCO₃⁻ 19 mEq/L\nBMP: Na⁺ 135 mEq/L · Cl⁻ 98 mEq/L · HCO₃⁻ 19 mEq/L · albumin 3.8 g/dL',
    answer:
      'Anion-gap metabolic acidosis plus respiratory acidosis and metabolic alkalosis.',
    explanation: `1. pH 7.30 with HCO₃⁻ 19 mEq/L → metabolic acidosis is present.
2. Raw anion gap = 135 − (98 + 19) = 18 mEq/L.
3. Albumin correction: add 2.5 mEq/L for each 1 g/dL decrease in albumin below 4.0 g/dL. Corrected gap ≈ 18 + 2.5(0.2) = 18.5 mEq/L, which remains elevated → AGMA.
4. Winter's expected PaCO₂ = (1.5 × 19) + 8 = 36.5 mmHg (±2). Measured PaCO₂ 45 mmHg is much higher than expected → concurrent respiratory acidosis.
5. Delta gap ≈ 8.5; delta bicarbonate = 24 − 19 = 5; delta/delta ≈ 1.7–2.3.
6. A delta/delta > 2 suggests the bicarbonate is higher than AGMA alone would predict → a concurrent metabolic alkalosis is also present.`,
  },
  {
    id: 'eq-7',
    title: 'Case 7',
    labs:
      'ABG: pH 7.35 · PaCO₂ 38 mmHg · HCO₃⁻ 19 mEq/L\nBMP: Na⁺ 139 mEq/L · Cl⁻ 98 mEq/L · HCO₃⁻ 19 mEq/L · albumin 3.8 g/dL',
    answer: 'Anion-gap metabolic acidosis plus metabolic alkalosis.',
    explanation: `1. Low-normal pH with low HCO₃⁻ → metabolic acidosis is present.
2. Anion gap = 139 − (98 + 19) = 22 mEq/L → elevated AGMA.
3. Albumin correction adds roughly 0.5 mEq/L, keeping the gap clearly elevated.
4. Winter's expected PaCO₂ = (1.5 × 19) + 8 = 36.5 mmHg (±2). Measured PaCO₂ 38 mmHg is within the compensated range, so there is no separate respiratory disorder.
5. Delta gap = 12; delta bicarbonate = 5; delta/delta = 2.5 (>2).
6. The elevated delta/delta indicates concurrent metabolic alkalosis.`,
  },
  {
    id: 'eq-8',
    title: 'Case 8',
    labs:
      'ABG: pH 7.40 · PaCO₂ 30 mmHg · HCO₃⁻ 19 mEq/L\nBMP: Na⁺ 139 mEq/L · Cl⁻ 99 mEq/L · HCO₃⁻ 19 mEq/L · albumin 4.0 g/dL',
    answer:
      'Respiratory alkalosis plus anion-gap metabolic acidosis and metabolic alkalosis.',
    explanation: `1. PaCO₂ 30 mmHg is low → a respiratory alkalosis component is present.
2. Expected pH for acute respiratory alkalosis: 7.40 + [0.008 × (40 − 30)] = 7.48. Measured pH 7.40 is lower than expected → a metabolic acidosis component is also present.
3. Anion gap = 139 − (99 + 19) = 21 mEq/L → elevated AGMA.
4. For acute respiratory alkalosis with PaCO₂ 30, expected HCO₃⁻ should fall by about 2 mEq/L for each 10 mmHg drop in PaCO₂ → expected HCO₃⁻ ≈ 22 mEq/L.
5. Measured HCO₃⁻ 19 mEq/L is lower than expected from respiratory alkalosis alone, supporting AGMA.
6. The bicarbonate is also higher than AGMA alone would predict (delta/delta ≈ 2.2), indicating a third process: metabolic alkalosis.`,
  },
  {
    id: 'eq-9',
    title: 'Case 9',
    labs:
      'ABG: pH 7.24 · PaCO₂ 32 mmHg · HCO₃⁻ 12 mEq/L\nBMP: Na⁺ 135 mEq/L · Cl⁻ 115 mEq/L · HCO₃⁻ 12 mEq/L · albumin 2.0 g/dL',
    answer:
      'Anion-gap metabolic acidosis plus respiratory acidosis and non-anion-gap metabolic acidosis.',
    explanation: `1. Acidemia with low HCO₃⁻ → metabolic acidosis is present.
2. Raw anion gap = 135 − (115 + 12) = 8 mEq/L.
3. Albumin correction: add 2.5 mEq/L for each 1 g/dL below 4.0 → +5 mEq/L. Corrected gap ≈ 13–16 mEq/L, which is elevated → AGMA.
4. Winter's expected PaCO₂ = (1.5 × 12) + 8 = 26 mmHg (±2). Measured PaCO₂ 32 mmHg is higher than expected → concurrent respiratory acidosis.
5. Delta gap ≈ 6; delta bicarbonate = 12; delta/delta ≈ 0.5 (<1).
6. Delta/delta < 1 indicates a concurrent non-anion-gap metabolic acidosis.`,
  },
  {
    id: 'eq-10',
    title: 'Case 10',
    labs:
      'ABG: pH 7.45 · PaCO₂ 30 mmHg · HCO₃⁻ 25 mEq/L\nBMP: Na⁺ 141 mEq/L · Cl⁻ 96 mEq/L · HCO₃⁻ 25 mEq/L · albumin 4.0 g/dL',
    answer:
      'Respiratory alkalosis plus metabolic alkalosis and anion-gap metabolic acidosis.',
    explanation: `1. PaCO₂ 30 mmHg is low → respiratory alkalosis is present.
2. Expected pH for acute respiratory alkalosis = 7.40 + [0.008 × (40 − 30)] = 7.48. Measured pH 7.45 is close to, but not fully explained by, respiratory alkalosis alone.
3. HCO₃⁻ 25 mEq/L is higher than expected for acute respiratory alkalosis alone (expected ≈ 22 mEq/L) → metabolic alkalosis component.
4. Anion gap = 141 − (96 + 25) = 20 mEq/L → elevated AGMA is also present.
5. This is a triple disorder: respiratory alkalosis raising pH, metabolic alkalosis raising HCO₃⁻, and AGMA lowering HCO₃⁻ and pH.`,
  },
]

export const acidBaseClinicalCases: AcidBasePracticeCase[] = [
  {
    id: 'clin-1',
    title: '54yoM w/ DIB',
    labs: 'ABG: pH 7.48 · PaCO₂ 34 mmHg · HCO₃⁻ 24 mEq/L\nVitals: BP 135/100 mmHg',
    answer: 'Asthma exacerbation — pure respiratory alkalosis.',
    explanation: `1. pH 7.48 is alkalemic and PaCO₂ 34 mmHg is low → primary respiratory alkalosis.
2. HCO₃⁻ 24 mEq/L is essentially normal, consistent with an acute or early compensatory response.
3. No BMP is needed to make the diagnosis when the ABG shows a clear primary respiratory alkalosis.
4. Clinical context (DIB = difficulty in breathing) fits asthma exacerbation with hyperventilation.`,
  },
  {
    id: 'clin-2',
    title: '18yoM w/ malaise',
    labs:
      'ABG: pH 7.32 · PaCO₂ 24 mmHg · HCO₃⁻ 12 mEq/L\nBMP: Na⁺ 140 mEq/L · Cl⁻ 104 mEq/L · HCO₃⁻ 12 mEq/L · glucose markedly elevated',
    answer: 'Diabetic ketoacidosis — pure high anion-gap metabolic acidosis.',
    explanation: `1. pH 7.32 and low HCO₃⁻ → metabolic acidosis.
2. Anion gap = 140 − (104 + 12) = 24 mEq/L → elevated AGMA.
3. Winter's expected PaCO₂ = (1.5 × 12) + 8 = 26 mmHg (±2). Measured PaCO₂ 24 mmHg is within the compensatory range.
4. Markedly elevated glucose confirms diabetic ketoacidosis as the cause of the AGMA.`,
  },
  {
    id: 'clin-3',
    title: '20moF asx h/o ? antifreeze ingestion – 10kg',
    labs:
      'ABG: pH 7.39 · PaCO₂ 42 mmHg · HCO₃⁻ 16 mEq/L\nBMP: Na⁺ 138 mEq/L · Cl⁻ 103 mEq/L · HCO₃⁻ 16 mEq/L · K⁺ 3.3 mEq/L · BUN 23 mg/dL\nGlucose 75 mg/dL · measured osmolality 302 mOsm/kg',
    answer:
      'Ethylene glycol level 66 mg/dL — ingested approximately 5 mL. Normal acid-base and normal osmolal gap at presentation.',
    explanation: `1. pH 7.39, HCO₃⁻ 16, and PaCO₂ 42 are near normal → no clear primary acid-base disorder yet.
2. Anion gap = 138 − (103 + 16) = 19 mEq/L, approximately normal.
3. Calculated osmolality ≈ 2(138) + 23/2.8 + 75/18 ≈ 285 mOsm/kg. Osmolal gap ≈ 302 − 285 = 17 mOsm/kg, which can still be within an acceptable early range depending on timing.
4. Ethylene glycol level 66 mg/dL in a 10 kg child corresponds to a very small ingestion (~5 mL), explaining why acid-base and osmolal findings may still look relatively normal early.`,
  },
  {
    id: 'clin-4',
    title: '38yoF h/o ? ethylene glycol',
    labs:
      'ABG: pH 7.56 · PaCO₂ 28 mmHg · HCO₃⁻ 40 mEq/L\nBMP: Na⁺ 140 mEq/L · Cl⁻ 89 mEq/L · HCO₃⁻ 40 mEq/L · K⁺ 2.7 mEq/L · BUN 20 mg/dL\nGlucose 103 mg/dL · osmolality 340 mOsm/kg · lactate 3.8 mmol/L · ethanol 137 mg/dL · acetone 21 mg/dL · ethylene glycol negative',
    answer: 'Alcoholic ketoacidosis — respiratory alkalosis plus AGMA plus metabolic alkalosis.',
    explanation: `1. pH 7.56 with HCO₃⁻ 40 mEq/L → metabolic alkalosis is present.
2. PaCO₂ 28 mmHg is low → concurrent respiratory alkalosis.
3. Anion gap = 140 − (89 + 40) = 11 mEq/L before ketones; with beta-hydroxybutyrate/acetone the effective gap is higher → AGMA from alcoholic ketoacidosis.
4. Ethylene glycol is negative and acetone is elevated, supporting AKA rather than toxic alcohol ingestion.
5. Elevated osmolality and ethanol level fit the alcohol-related presentation.`,
  },
  {
    id: 'clin-5',
    title: '43yoF unresponsive',
    labs:
      'ABG #1: pH 7.02 · PaCO₂ 25 mmHg · HCO₃⁻ 5 mEq/L\nABG #2 (30 min later, after intubation on FiO₂ 1.0): pH 6.87 · PaCO₂ 44 mmHg · HCO₃⁻ 5 mEq/L\nBMP: Na⁺ 139 mEq/L · Cl⁻ 106 mEq/L · HCO₃⁻ 5 mEq/L',
    answer: 'Anion-gap metabolic acidosis that worsens with superimposed respiratory acidosis after intubation.',
    explanation: `1. Initial severe acidemia with very low HCO₃⁻ → primary AGMA.
2. Anion gap = 139 − (106 + 5) = 28 mEq/L.
3. On the first blood gas, PaCO₂ 25 mmHg is lower than normal and closer to appropriate metabolic compensation.
4. After intubation, PaCO₂ rises to 44 mmHg while HCO₃⁻ remains 5 mEq/L, worsening pH to 6.87.
5. The second gas shows inadequate ventilation/CO₂ clearance superimposed on the existing AGMA → mixed AGMA plus respiratory acidosis.`,
  },
  {
    id: 'clin-6',
    title: '80yoF in shock',
    labs:
      'ABG: pH 7.20 · PaCO₂ 32 mmHg · HCO₃⁻ 12 mEq/L\nBMP: Na⁺ 150 mEq/L · Cl⁻ 108 mEq/L · HCO₃⁻ 12 mEq/L',
    answer: 'Sepsis — AGMA plus respiratory acidosis plus metabolic alkalosis.',
    explanation: `1. Acidemia with low HCO₃⁻ → metabolic acidosis.
2. Anion gap = 150 − (108 + 12) = 30 mEq/L → marked AGMA, typical of septic shock with lactate.
3. Winter's expected PaCO₂ = (1.5 × 12) + 8 = 26 mmHg (±2). Measured PaCO₂ 32 mmHg is higher than expected → respiratory acidosis from hypoventilation or respiratory muscle fatigue.
4. Hyponatremia is not present, but the sodium is high-normal with a wide gap; in sepsis a concurrent metabolic alkalosis often reflects vomiting, resuscitation, or diuretic use and helps explain the final bicarbonate level.`,
  },
  {
    id: 'clin-7',
    title: '56yoF unresponsive',
    labs:
      'ABG: pH 7.44 · PaCO₂ 19 mmHg · HCO₃⁻ 4 mEq/L\nBMP: Na⁺ 144 mEq/L · Cl⁻ 110 mEq/L · HCO₃⁻ 4 mEq/L · salicylate 65 mg/dL',
    answer: 'Salicylate poisoning — respiratory alkalosis plus AGMA plus non-anion-gap metabolic acidosis.',
    explanation: `1. PaCO₂ 19 mmHg is very low → primary respiratory alkalosis from salicylate-mediated respiratory center stimulation.
2. HCO₃⁻ 4 mEq/L is very low and would not occur with respiratory alkalosis alone → metabolic acidosis is also present.
3. Anion gap = 144 − (110 + 4) = 30 mEq/L → AGMA from salicylate and lactate/ketone effects.
4. Salicylate also produces a non-anion-gap metabolic acidosis component as a mixed disorder evolves.
5. The near-normal pH reflects opposing processes: respiratory alkalosis raising pH while metabolic acidosis lowers it.`,
  },
  {
    id: 'clin-8',
    title: '28yoM c/o throat pain; is salivating & hoarse',
    labs:
      'ABG: pH 7.25 · PaCO₂ 32 mmHg · HCO₃⁻ 15 mEq/L\nBMP: Na⁺ 140 mEq/L · Cl⁻ 119 mEq/L · HCO₃⁻ 15 mEq/L',
    answer:
      'Suicide attempt with "The Works" toilet bowl cleaner — pure non-anion-gap metabolic acidosis.',
    explanation: `1. pH 7.25 with low HCO₃⁻ → metabolic acidosis.
2. Anion gap = 140 − (119 + 15) = 6 mEq/L → normal gap.
3. The hyperchloremia (Cl⁻ 119 mEq/L) supports acid loading from hydrochloric acid ingestion.
4. PaCO₂ 32 mmHg is near the Winter's expected value of (1.5 × 15) + 8 = 30.5 mmHg, so compensation is appropriate and no second primary disorder is needed.
5. Clinical findings of caustic ingestion fit pure NAGMA.`,
  },
  {
    id: 'clin-9',
    title: '17yoF asx & suicidal → 6hrs later unresponsive',
    labs:
      'Initial: BP 131/83 · HR 87 · RR 18 · Na⁺ 137 mEq/L · Cl⁻ 110 mEq/L · HCO₃⁻ 6 mEq/L · K⁺ 3.1 mEq/L · BUN 27 mg/dL · creatinine 0.8 mg/dL\n6 hours later: BP 70/30 · HR 120 · RR 30 · ABG pH 7.16 · PaCO₂ 31 mmHg · HCO₃⁻ 14 mEq/L · Na⁺ 149 mEq/L · Cl⁻ 111 mEq/L · HCO₃⁻ 14 mEq/L · K⁺ 2.9 mEq/L · BUN 13 mg/dL · creatinine 1.4 mg/dL · lactate 6.7 mmol/L',
    answer: 'Ibuprofen overdose — AGMA plus respiratory acidosis plus metabolic alkalosis.',
    explanation: `1. Early labs show severe metabolic acidosis: HCO₃⁻ 6 mEq/L with anion gap = 137 − (110 + 6) = 21 mEq/L → AGMA.
2. Six hours later the patient is in shock with lactate 6.7 mmol/L, sustaining the AGMA.
3. Later PaCO₂ 31 mmHg with pH 7.16 is higher than expected for the degree of metabolic acidosis → respiratory acidosis from fatigue, shock, or reduced minute ventilation.
4. The bicarbonate rises from 6 to 14 mEq/L relative to what the anion gap alone would predict, suggesting a concurrent metabolic alkalosis (often from volume resuscitation or vomiting).
5. The evolving mixed picture is characteristic of severe ibuprofen toxicity.`,
  },
  {
    id: 'clin-10',
    title: '40yoF h/o alcoholism, appears intoxicated',
    labs:
      'ABG: pH 6.70 · PaCO₂ 11 mmHg · HCO₃⁻ 14 mEq/L\nBMP: Na⁺ 142 mEq/L · Cl⁻ 106 mEq/L · HCO₃⁻ 14 mEq/L · K⁺ 4.1 mEq/L · BUN 2 mg/dL · creatinine 1.2 mg/dL\nGlucose 101 mg/dL · osmolality 375 mOsm/kg · lactate 1.1 mmol/L · ethanol 190 mg/dL · ethylene glycol 192 mg/dL',
    answer: 'Ethylene glycol intoxication — pure high anion-gap metabolic acidosis.',
    explanation: `1. Severe acidemia with pH 6.70 → major metabolic acidosis.
2. Anion gap = 142 − (106 + 14) = 22 mEq/L → elevated AGMA.
3. PaCO₂ 11 mmHg shows appropriate respiratory compensation by Winter's formula: expected ≈ (1.5 × 14) + 8 = 29 mmHg; the measured value is even lower because the patient is hyperventilating aggressively.
4. Ethylene glycol level 192 mg/dL confirms the diagnosis.
5. Elevated osmolality and ethanol co-ingestion fit the clinical scenario, but the acid-base disorder is pure AGMA from ethylene glycol metabolites.`,
  },
  {
    id: 'clin-11',
    title: '15yoF tachy/tachypneic/suicidal',
    labs:
      'ABG: pH 7.39 · PaCO₂ 30 mmHg · HCO₃⁻ 18 mEq/L\nBMP: Na⁺ 140 mEq/L · Cl⁻ 106 mEq/L · HCO₃⁻ 18 mEq/L · salicylate 75.1 mg/dL',
    answer: 'Salicylate poisoning — AGMA plus respiratory acidosis plus non-anion-gap metabolic acidosis.',
    explanation: `1. Salicylate level 75.1 mg/dL is toxic.
2. Anion gap = 140 − (106 + 18) = 16 mEq/L → elevated AGMA.
3. Early salicylate poisoning often stimulates respiration, but here PaCO₂ 30 mmHg with pH 7.39 suggests the patient is no longer maintaining the marked respiratory alkalosis seen in earlier stages.
4. The measured PaCO₂ is higher than expected for pure salicylate-stimulated hyperventilation alone, indicating evolving respiratory acidosis/fatigue.
5. Salicylate produces a classic mixed disorder that progresses from respiratory alkalosis toward AGMA and NAGMA as toxicity worsens.`,
  },
]