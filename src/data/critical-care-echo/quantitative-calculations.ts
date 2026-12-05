export const quantitative_calculationsContent = `## Learning Objectives

1. Apply the **continuity equation** to calculate aortic valve area (AVA).
2. Compute stroke volume from cross-sectional area and VTI.
3. Derive regurgitant volume (RVol), regurgitant fraction (RF), and effective regurgitant orifice area (EROA).
4. Use the **PISA** method—including angle correction—for regurgitant flow quantification.

## Clinical Context

Quantitative echocardiography underpins board questions and ICU valvular decision-making. Numbers fail when flow is low, jets are eccentric, windows are poor, or assumptions are violated. Always reconcile quantitative results with **mechanism**, **loading conditions**, and **clinical severity**.

---

## Continuity Equation

Flow is conserved across a closed system (no shunt, no intervening regurgitation between the two measurement sites):

| Concept | Equation |
| --- | --- |
| General continuity | Area₁ × Velocity₁ = Area₂ × Velocity₂ |
| Using VTI (preferred for stroke volume work) | Area₁ × VTI₁ = Area₂ × VTI₂ |
| Aortic valve area | **AVA = (Area_LVOT × VTI_LVOT) / VTI_AV** |

Where:

- **Area_LVOT = πr²** (or **0.785 × d²**, with *d* = LVOT diameter)
- VTI_LVOT is measured with **pulsed-wave Doppler** in the LVOT
- VTI_AV is measured with **continuous-wave Doppler** through the aortic valve

### Worked example — aortic stenosis

**Question.** Calculate aortic valve area.

| Given | Value |
| --- | --- |
| LVOT diameter | 1.9 cm |
| LVOT VTI | 21 cm |
| AV mean gradient | 25 mmHg |
| AV VTI | 76 cm |

**Solution**

| Step | Calculation |
| --- | --- |
| 1. LVOT radius | 1.9 / 2 = 0.95 cm |
| 2. Area_LVOT | π × (0.95)² ≈ **2.8 cm²** |
| 3. Continuity | 2.8 × 21 = Area_AV × 76 |
| 4. Simplify | 58.8 = Area_AV × 76 → 60 ≈ Area_AV × 76 *(rounded as in source notes)* |
| 5. AVA | 60 / 76 ≈ **0.79 cm²** |

> **Board pearl.** LVOT diameter error is squared (πr²). A 1 mm diameter error produces a large AVA error. Measure mid-systole in PLAX, inner-edge to inner-edge at the annulus, and average several beats when irregular.

---

## Pulsed-Doppler Stroke Volume Method

Stroke volume at a given site:

| Form | Equation |
| --- | --- |
| Basic | **SV = CSA × VTI** |
| Expanded | SV = (πd² / 4) × VTI = (πr²) × VTI |
| Bedside shortcut | **SV = 0.785 × d² × VTI** |

Typical LVOT workflow:

1. Measure LVOT diameter (PLAX).
2. Trace LVOT VTI (PW Doppler, sample volume ~0.5 cm from the annulus toward the LV).
3. Compute SV_LVOT = 0.785 × d² × VTI_LVOT.
4. Cardiac output = SV × heart rate (when appropriate).

### Regurgitation by Doppler volumetric comparison

When one valve is regurgitant and a second valve is competent (no significant regurgitation or stenosis at the comparison site):

| Parameter | Equation | Meaning |
| --- | --- | --- |
| **RVol** | SV_regurgitant valve − SV_competent valve | Volume of blood leaking per beat |
| **RF** | RVol / SV_regurgitant valve | Fraction of total stroke volume that regurgitates |
| **EROA** | RVol / VTI_regurgitant jet | Effective orifice of the regurgitant leak |

---

## Volumetric Method (2D / Simpson volumes)

| Parameter | Equation |
| --- | --- |
| **SV_LV** | End-diastolic LV volume − end-systolic LV volume |
| **RVol** | SV_LV − SV_forward *(forward SV measured by Doppler at a competent site)* |
| **EROA** | RVol / VTI_regurgitant jet |

Use when Doppler comparison sites are unreliable, but remember volume tracing error is common with foreshortened apexes and irregular rhythms.

---

## PISA Method

Proximal isovelocity surface area estimates instantaneous regurgitant flow from the first aliasing radius.

| Parameter | Equation |
| --- | --- |
| **Regurgitant flow (RFlow)** | **2πr² × V_aliasing** |
| **EROA** | **(RFlow / V_RegJet) × (α / 180)** |
| **RVol** | **EROA × VTI_RegJet** |

Where:

- **r** = radius from orifice to first alias (aliasing velocity set on the color baseline)
- **V_aliasing** = aliasing velocity (Nyquist limit after baseline shift)
- **V_RegJet** = peak velocity of the regurgitant jet (CW Doppler)
- **α / 180** = angle correction when the isovelocity surface is not a full hemisphere

### Angle correction for mitral stenosis

In MS, the proximal convergence zone is constrained by the funnel geometry of the stenotic orifice. Measure the funnel angle (α) and apply **α / 180** so EROA is not overestimated.

### Angle correction for mitral regurgitation

When the first alias forms only a **partial** sphere (leaflet constraint), correct by the included angle α rather than assuming a full 180° hemisphere.

> **ICU pearl.** PISA underestimates severity with multiple jets, noncircular orifices, constrained flow, and incorrect aliasing velocity. Never hang a management decision on a single radius.

---

## Quick Reference Card

| Goal | Core equation |
| --- | --- |
| AVA (continuity) | AVA = (CSA_LVOT × VTI_LVOT) / VTI_AV |
| Stroke volume | SV = 0.785 × d² × VTI |
| RVol (Doppler comparison) | SV_reg − SV_competent |
| RVol (LV volumes) | SV_LV − SV_forward |
| RF | RVol / SV_reg |
| EROA (volumetric) | RVol / VTI_jet |
| PISA flow | 2πr² × V_alias |
| EROA (PISA) | (RFlow / V_jet) × (α / 180) |
| RVol (PISA) | EROA × VTI_jet |

### Common pitfalls

| Pitfall | Consequence | Fix |
| --- | --- | --- |
| Wrong LVOT diameter | Large AVA / SV error | Remeasure carefully; avoid including cusps |
| Sample volume too far from annulus | Underestimated VTI_LVOT | Park PW sample just proximal to AV |
| Ignoring angle α on PISA | Wrong EROA | Apply α/180 for constrained surfaces |
| Using continuity across a regurgitant intervalve segment | Invalid flow conservation | Choose competent comparison sites |
| Single-frame severity in shock | Load-dependent under/overcall | Integrate with clinical phenotype and re-scan after resuscitation |

> **Board pearl.** Integrate quantitative thresholds with mechanism and clinical severity. A single number rarely makes the management decision alone.
`
