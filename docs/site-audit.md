# Site Audit Notes

Content and design research performed during the PulmCritCare redesign (June 2026).

## PulmCritCare (www.pulmcritcare.com)

**Platform:** Google Sites (migrated from prior Hugo theme in git history)

**Navigation structure:**
- Home
- Topics
- Resources
- Updates

**Clinical topics identified:**
1. Acid-Base Disorders
2. Airway Management
3. POCUS (Point-of-Care Ultrasound)

**Design tokens (legacy site):**
- Primary blue: `#519abe` / `rgba(81,154,190,1)`
- Accent link blue: `#417b98`
- Font: Lato
- Dark nav: `#212121`

**Curated resources preserved:**
EMCrit, PulmCCM, REBEL EM, ALiEM, Critical Care Reviews, LITFL, Surviving Sepsis, ARDSNet, ICU One Pager, and textbook references.

## FocusU (focusu.com) — Design Inspiration

**Visual language mirrored in the redesign:**
- Typography: Epilogue (Regular, Medium, SemiBold, Bold)
- Calming blues: Bondi blue palette (`#0098B8`, `#e4faff`, `#d0f7ff`)
- Soft lavenders: `#f2eff7`, `#6d50a1`
- Warm accent: `#FC7B36`
- Cream/warm backgrounds: `#fff9f3`, `#fcf0e1`
- Generous whitespace and rounded cards (`border-radius: 16–24px`)
- Hero: large headline, supporting subcopy, dual CTAs
- Premium, calm, trustworthy aesthetic

## Scraping method

Firecrawl was not available in this environment. Content was gathered via:
- Direct HTML fetch with browser user-agent
- Git history recovery (`Documents/pulmcritcare/pulmcritcare/exampleSite/`)
- FocusU theme CSS extraction from `style.css`