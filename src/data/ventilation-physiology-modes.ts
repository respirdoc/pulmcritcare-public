import { teachingLesson } from './teaching-page'

export const ventilationPhysiologyModesLesson = teachingLesson(
  'ventilation-physiology-and-modes',
  'Physiology and modes of mechanical ventilation',
  'Name the breath by how it starts, how gas is delivered, and how inspiration ends. The brand name is not the physiology.',
  6.5,
  {
    bedside:
      'Read four phases before you touch a setting: initiation, delivery, cycling, and expiration. Then name the control variable, the breath sequence, and the targeting scheme. In ARDS, tidal volume is 6 ml per kilogram of predicted body weight and plateau pressure is no more than 30 cm of water. Outside that protocol, the order set sets the volume, the rate, the inspiratory time, and the PEEP. Local protocols own those exact settings.',
    rounds:
      '“Volume-targeted, adaptive, patient-triggered. Peak is high and plateau is not. Expiratory flow has not returned to zero, so total PEEP is higher than the PEEP on the screen. I am lengthening expiration before I raise the rate. The order set sets the new rate and the PEEP.”',
    mechanism:
      'Positive-pressure ventilation is not how a person normally breathes. It can collapse dependent lung, overdistend open lung, and raise pressure in the chest enough to cut venous return. A breath is a trigger, a delivery, a cycle, and an expiration. Pressure, flow, volume, and time describe that breath on any machine. Wattley and Camporota, Journal of the Intensive Care Society, 2026, is the source for the physiology and the mode framework on this page. The ARDSNet numbers below are from that trial, not from the review’s own data.',
    algorithm: [
      'Name initiation, delivery, cycling, and expiration. Do not start from the trade name on the screen.',
      'Say whether the machine is controlling pressure or volume and flow, whether the breath is spontaneous, assisted, intermittent mandatory, or mandatory, and whether the target adapts.',
      'In ARDS, start at 6 ml per kilogram of predicted body weight and keep plateau pressure no more than 30 cm of water. The step rules and the trial endpoint are on Ventilator management.',
      'When that protocol does not apply, the order set sets the tidal volume, the rate, the inspiratory time, and the PEEP.',
      'If expiratory flow has not returned to zero, total PEEP is set PEEP plus auto-PEEP. Lengthen expiration before you add rate.',
      'Do not pick airway pressure release ventilation or a closed-loop mode because the name sounds safer. The review does not show a consistent mortality benefit for either, and the order set decides whether your unit uses them.',
    ],
    table: {
      caption: 'Relationships you will calculate',
      headers: ['Quantity', 'Relationship'],
      rows: [
        ['Total PEEP', 'Extrinsic PEEP plus intrinsic PEEP'],
        [
          'Resistance, passive',
          '(Peak inspiratory pressure − plateau pressure) / flow',
        ],
        [
          'Static compliance',
          'Tidal volume / (plateau pressure − total end-expiratory pressure)',
        ],
        [
          'Dynamic compliance',
          'Tidal volume / (peak inspiratory pressure − end-expiratory pressure)',
        ],
        ['Time constant', 'Compliance × resistance'],
        [
          'ARDS tidal volume and plateau',
          '6 ml per kilogram predicted body weight. Plateau no more than 30 cm of water. ARDSNet, NEJM 2000. Step rules are on Ventilator management',
        ],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: 'A new intubation, or a ventilated patient whose mode name nobody in the room can translate. The screen may say pressure control, volume control, pressure support, SIMV, PRVC, AutoFlow, APRV, or a closed-loop label. Read the waveforms and the set targets first.',
      },
      {
        heading: 'The breath cycle',
        body: `Each breath has four phases.

Initiation is time, a patient effort, or both. Patient triggering uses pressure, flow, or the diaphragm’s electrical signal, as in neurally adjusted ventilatory assist. The trigger has to see a real effort. An insensitive trigger adds work and asynchrony. A trigger that is too sensitive fires on leaks, cardiac oscillations, or circuit noise.

Delivery is the inspiration. The ventilator targets a pressure or a volume. In volume control it targets a flow pattern, constant or decelerating, and airway pressure is whatever the mechanics require. In pressure control it targets a pressure, flow is highest at the start and then falls, and the rise time is how fast that pressure is reached. In both, the machine is delivering flow. In pressure control it changes flow moment to moment to hold the pressure.

Cycling ends inspiration. Time, a delivered volume, or a fall in inspiratory flow can do it. In pressure support, flow cycling is usually at 25% of peak inspiratory flow, and that threshold can be changed.

Expiration is usually passive, from elastic recoil, against resistance and PEEP. Its length is what is left after the rate and the inspiratory time. Flow-controlled expiration exists and is not expected everyday practice.`,
      },
      {
        heading: 'PEEP and the airway pressures',
        body: `Dependent lung collapses when muscle tone is gone, the patient is supine, and the weight of the lung is on the dependent units. Some of that lung is atelectatic. Some is consolidated: the volume is still there, but it is full of liquid or cells, so the gas volume is small.

PEEP is there to oppose collapse, hold end-expiratory volume, raise functional residual capacity, and, when it is set for that patient, reduce the opening and closing that injures lung. There is no single best PEEP. The balance is recruitment against overdistension, oxygenation, carbon dioxide, and the effect of pressure on the heart and the great vessels. The order set sets the PEEP.

The PEEP on the ventilator is the extrinsic PEEP, measured at the airway opening. If expiratory flow is still going when the next breath starts, alveolar pressure at end-expiration is higher. That extra pressure is intrinsic PEEP, or auto-PEEP. Total PEEP is extrinsic PEEP plus intrinsic PEEP.

Peak inspiratory pressure is the highest airway pressure during inspiration. Flow, the flow shape, rise time, airway calibre, and a blocked tube all change it. It is not alveolar pressure.

Plateau pressure is measured when flow has stopped at the end of inspiration, in a patient who is not fighting the breath. It is the pressure that distends the respiratory system, not the pressure spent on resistance.`,
      },
      {
        heading: 'Resistance, compliance, elastance, and time constants',
        body: `Resistance opposes flow through the airways and the tube. It is present only while gas is moving. In a passive patient, resistance is (peak inspiratory pressure − plateau pressure) / flow. Airway disease, bronchospasm, secretions, and a narrow or blocked tube raise it.

A short end-inspiratory occlusion, about 3 to 5 seconds, splits that pressure. P0 is the peak just before flow is zero. P1 is the pressure after the fast drop, when the resistive pressure has gone. P2 is the plateau after the pressure has finished settling, the static elastic recoil. The slow fall from P1 to P2 is stress relaxation of lung and chest wall. (P0 − P1) / flow is the airway piece. (P1 − P2) / flow is the tissue piece. (P0 − P2) / flow is both.

Elastance is recoil. Compliance is the inverse: volume gained for a pressure. More open units mean higher compliance, so compliance is a stand-in for aerated volume, with one limit. The number on the ventilator is lung plus chest wall. The same airway pressure is not the same transpulmonary pressure. A stiff chest wall, as in obesity or a tight abdomen, takes more of that pressure. A compliant chest wall and a stiff lung pass more of it to the lung. Separating the two needs an esophageal pressure. The review states that distinction and does not give a cutoff. Driving pressure is the airway version of that stretch, plateau minus total PEEP. Transpulmonary pressure is the lung version. How they come apart is on [Driving pressure and transpulmonary pressure](/topics/respiratory-failure/driving-pressure-vs-transpulmonary-pressure).

Static compliance is tidal volume / (plateau pressure − total end-expiratory pressure), measured at zero flow. Dynamic compliance is tidal volume / (peak inspiratory pressure − end-expiratory pressure), so resistance is still in the number. In injured lung even the static number is an average of regions that do not match.

A time constant is compliance times resistance. It is how fast a unit fills and empties. Obstruction makes long time constants. Stiff injured lung makes short ones. A lung with both, which is ordinary in ARDS and in obstructive disease, traps gas in the slow units and leaves the fast units unevenly filled.`,
      },
      {
        heading: 'What to individualize',
        body: `When to intubate is not a single gas or a single rate. The review’s reading of sepsis guidance is repeated reassessment, not a fixed trigger. Some observational studies associate later intubation with worse outcomes. Those studies are confounded by how sick the patient already is. They do not make an early-versus-late rule.

In ARDS, the ARDSNet ARMA trial showed improved survival with a lower tidal volume based on predicted body weight and with plateau pressure limited to 30 cm of water or less. The volume in that protocol is 6 ml per kilogram of predicted body weight. Keep plateau pressure no more than 30 cm of water. Height, sex, the step-down to 4 ml/kg, and the mortality endpoint are on Ventilator management.

Outside ARDS, the review says lower tidal volumes have been associated with better outcomes in many ventilated patients, with a smaller effect, and that who you include matters. It cites a meta-analysis and a randomized trial in the same sentence. That is not a starting volume for a normal lung. The order set sets the volume when the ARDSNet protocol does not apply.

ICU-ROX and UK-ROX did not show a clear mortality advantage for conservative oxygen over usual care across broad ventilated ICU populations. The review’s practical reading is to avoid unnecessary hyperoxia. It does not print an oxygen target. The order set sets FiO2.

Higher PEEP can improve oxygenation in some patients with moderate to severe ARDS and in lung that can be recruited. The ALVEOLI trial did not show a consistent mortality benefit when higher PEEP was applied across ARDS without that selection. The review’s account of later guidelines is that ESICM did not recommend routine higher PEEP in ARDS of every severity, and that the ATS guideline recommends higher PEEP only in moderate to severe ARDS. The order set sets the PEEP.

The authors’ reading, which they mark as interpretation, is that protective ventilation is a framework: low tidal volumes, avoidance of injurious pressure, less unnecessary hyperoxia, and PEEP and mode chosen for the mechanics, the gas exchange, the effort, and the context.`,
      },
      {
        heading: 'Naming the mode',
        body: `Chatburn’s taxonomic attribute grouping uses three words.

The control variable is what the ventilator directly controls: pressure, or volume and flow.

The breath sequence is spontaneous, assisted, intermittent mandatory, or mandatory.

The targeting scheme is how the target is hit. Set-point means the clinician’s targets are delivered without adaptation. Dual control can switch between pressure and volume inside a breath, as when a pressure-supported breath is extended until a volume is reached. Servo means assistance follows effort, as in proportional assist ventilation and neurally adjusted ventilatory assist. Adaptive means the next breath changes, as in pressure-regulated volume control, where the last breath’s compliance resets the pressure for the volume you set. Bio-variable modes add deliberate breath-to-breath variation. The review calls that academic and rarely used. Optimal targeting picks a pattern for a goal, such as a target minute ventilation. Intelligent targeting uses rules or an automated logic, as in SmartCare or IntelliVent-ASV.

Trade names hide these three words. Say the three words.`,
      },
      {
        heading: 'Pressure control and volume control',
        body: `In pressure control the clinician sets inspiratory pressure, PEEP, rate, and inspiratory time. Tidal volume and flow then depend on resistance, compliance, and, if the patient is triggering, effort. Flow usually decelerates. Pressure control can limit the peak you set and may feel more synchronous. It does not guarantee the tidal volume. The review says the decelerating flow is thought to be more physiological than a volume-control square wave and may improve gas distribution in a poorly compliant lung. That is a physiologic claim, not a survival result.

In volume control the clinician sets tidal volume and usually flow or inspiratory time. The volume is delivered. Airway pressure rises if compliance falls or resistance rises. Classic volume control uses a square-wave flow. Many ventilators can also decelerate. The review’s downside is higher strain and less even flow in badly injured lung. Use it when you need the volume or the minute ventilation held, and watch the pressure.

The order set sets which of these you start with, and the numbers.`,
      },
      {
        heading: 'Assisted and mandatory breaths',
        body: `Spontaneous breaths are triggered and cycled by the patient. The machine may supply only PEEP or CPAP, or it may offset the tube resistance.

Assisted breaths add support to a patient trigger. Pressure support is the usual ICU form: a set pressure above PEEP for the inspiration the patient starts. It can unload work and still leave the muscles active, which is why it is used in weaning. Proportional assist and neurally adjusted ventilatory assist scale the help to effort.

Intermittent mandatory ventilation guarantees a set number of mandatory breaths and allows spontaneous breaths between them. In synchronized IMV, patient effort inside a trigger window can start the mandatory breath. Outside that window the spontaneous breaths are often pressure-supported, and an expiratory window lets the patient breathe without forcing a mandatory breath. Unsynchronized IMV delivers the mandatory breath on the clock, stacks breaths, and adds work. The review calls it largely obsolete.

Mandatory breaths come whether or not the patient is trying. Early severe failure, bad dyssynchrony, and a need for tight control of carbon dioxide are the situations the review names. That often means deep sedation, and sometimes a neuromuscular blocker. A blocker is not a routine partner to the ventilator. The ACURASYS trial suggested benefit from early neuromuscular blockade in severe ARDS. The larger ROSE trial did not confirm a gain in mortality or in ventilator-free days from routine early continuous blockade. Deep sedation is associated with harm, and a long block contributes to weakness. The order set sets sedation and any blocker.`,
      },
      {
        heading: 'Airway pressure release ventilation',
        body: `Airway pressure release ventilation is a pressure-controlled mode with a long high pressure, meant to hold alveoli open and raise mean airway pressure, and a short release that clears carbon dioxide. The idea is less cyclic collapse and less overdistension. Spontaneous breathing can continue through the cycle, which may match ventilation to perfusion, keep the diaphragm working, and reduce the need for deep sedation or a blocker.

The release is kept short and fit to the mechanics. The review says it is often ended when expiratory flow has fallen to about 75% of peak expiratory flow, so the lung does not empty, intrinsic PEEP remains, and derecruitment is limited. As compliance improves and time constants get longer, that release has to be lengthened. The order set, if your unit uses this mode, sets the high pressure, the low pressure, and the times.

The review’s account of the clinical data is that oxygenation can improve and ventilator-free days can increase compared with conventional lung-protective ventilation in ARDS, and that a consistent mortality benefit has not been demonstrated. Do not start it for a survival claim.`,
      },
      {
        heading: 'Closed-loop modes',
        body: `Closed-loop modes change the breath from measured mechanics to hit a minute ventilation and to limit the patient’s work. The clinician sets the goal, such as a target minute ventilation, and the pressure and volume limits. The machine then moves tidal volume, pressure support, and rate.

Adaptive support ventilation does this from compliance and resistance. IntelliVent-ASV also moves oxygen and PEEP. SmartCare adjusts pressure support during weaning. The review says these are most used for weaning.

Trials of adaptive support ventilation have shown shorter weaning than conventional pressure support in selected patients. Reviews of automated weaning, including SmartCare, find that it may shorten weaning and ventilation, and that the evidence is heterogeneous and of mixed quality. Against a clinician- or physiotherapist-run protocol, SmartCare has not consistently shortened weaning or ventilation. No automated system in that comparison has beaten skilled, protocolised weaning. The order set decides whether the mode is available. It does not replace the weaning plan on the weaning page.`,
      },
      {
        heading: 'The error',
        body: `Calling peak pressure the alveolar pressure. Adding rate while expiratory flow never reaches zero. Treating one PEEP as correct for every ARDS lung. Trusting pressure control to hold the tidal volume, or trusting volume control while the pressure climbs. A trigger that ignores the patient, or one that fires on the heartbeat. Unsynchronized mandatory breaths stacked on an effort. A neuromuscular blocker as a routine, because an older trial suggested benefit. An advanced mode chosen for a mortality benefit the review does not show.`,
      },
      {
        heading: 'Who to call',
        body: `Respiratory therapy for the mode the order set names and for a pause you cannot get. The ICU senior when plateau is over 30 cm of water and the volume is already at the protocol floor, or when auto-PEEP is causing shock. The airway team for a displaced tube or a pneumothorax. Those crises are on Ventilator troubleshooting.`,
      },
      {
        heading: 'Source',
        body: `Wattley B, Camporota L. JICS education: mechanical ventilation – physiology, mechanism and modes. Journal of the Intensive Care Society. 2026 Jul 31. Online ahead of print. doi: [10.1177/17511437261470614](https://doi.org/10.1177/17511437261470614). PMID [42542730](https://pubmed.ncbi.nlm.nih.gov/42542730/). PMCID [PMC13427949](https://pmc.ncbi.nlm.nih.gov/articles/PMC13427949/).

This is the first of four parts. The authors’ later parts are lung-protective ventilation in ARDS, difficult weaning and extubation, and V-V ECMO. The ARDSNet volume, the plateau limit of 30 cm of water, and the predicted-body-weight formula are from the Acute Respiratory Distress Syndrome Network, New England Journal of Medicine, 2000. Local protocols own the trigger, the targets, the rate, the times, and the PEEP.`,
      },
    ],
    caseStem:
      'Obstructive disease. Volume-targeted adaptive ventilation. Peak airway pressure is 46 cm of water, plateau pressure is 22 cm of water, and expiratory flow is still going when the next breath starts. Someone asks for a higher rate to fix the carbon dioxide, and someone else asks to switch to airway pressure release ventilation because it “protects the lung.”',
    caseMove:
      'The gap from peak to plateau is resistance, not a stiff lung. Flow that never returns to zero is intrinsic PEEP, so total PEEP is the set PEEP plus that auto-PEEP. Lengthen expiration. The order set sets the new rate. Adaptive targeting means the pressure can change on the next breath to chase the set volume, so watch both. Airway pressure release ventilation has not shown a consistent mortality benefit. Do not change to it to treat gas trapping.',
    questions: [
      {
        prompt: 'What is total PEEP?',
        choices: [
          'Extrinsic PEEP plus intrinsic PEEP.',
          'Peak inspiratory pressure minus plateau pressure.',
          'The set tidal volume divided by the inspiratory flow.',
          'Plateau pressure during flow.',
        ],
        answer: 'A',
        why: 'Wattley and Camporota, Journal of the Intensive Care Society, 2026. Total PEEP is the set PEEP plus auto-PEEP from gas still leaving the lung. The order set sets the extrinsic PEEP.',
      },
      {
        prompt: 'Which statement matches pressure-controlled ventilation?',
        choices: [
          'Inspiratory pressure, PEEP, rate, and inspiratory time are set, and tidal volume is not guaranteed.',
          'Tidal volume is guaranteed, and airway pressure cannot rise.',
          'Every pressure-controlled breath cycles when flow falls to 25% of peak.',
          'Respiratory mechanics do not change the delivered volume.',
        ],
        answer: 'A',
        why: 'The review: pressure control sets inspiratory pressure, PEEP, rate, and inspiratory time. Volume and flow follow mechanics and effort. The usual 25% flow cycle is pressure support, not every pressure-controlled breath.',
      },
      {
        prompt: 'What does the review say about mortality with airway pressure release ventilation?',
        choices: [
          'A consistent mortality benefit has not been demonstrated.',
          'It is the default mode because every ARDS trial showed lower mortality.',
          'It forbids spontaneous breathing for the whole cycle.',
          'The release should continue until expiratory flow is zero.',
        ],
        answer: 'A',
        why: 'Wattley and Camporota, 2026, on the clinical data: oxygenation and ventilator-free days may improve, and a consistent mortality benefit has not been shown. The release is often stopped near 75% of peak expiratory flow, not at zero. The order set decides if the mode is used.',
      },
    ],
    pearls: [
      'Four phases, then three taxonomic words. The trade name comes last.',
      'Total PEEP is set PEEP plus auto-PEEP.',
      '6 ml/kg predicted body weight and plateau no more than 30 cm of water are the ARDSNet rules. The order set sets everything else.',
    ],
    pitfalls: [
      'Peak pressure is not plateau pressure.',
      'Pressure control does not hold the tidal volume.',
      'A shorter wean in a selected closed-loop trial is not a mortality result, and it has not replaced a protocol run by people who know the patient.',
    ],
    related: [
      {
        href: '/topics/respiratory-failure/driving-pressure-vs-transpulmonary-pressure',
        label: 'Driving pressure and transpulmonary pressure',
      },
      { href: '/topics/respiratory-failure/ventilator-management', label: 'Ventilator management' },
      { href: '/topics/respiratory-failure/ventilator-waveforms', label: 'Ventilator waveforms' },
      { href: '/topics/respiratory-failure/weaning-and-extubation', label: 'Weaning' },
      { href: '/topics/respiratory-failure/ards-management-icu', label: 'ARDS' },
      { href: '/topics/simulators/vent', label: 'Ventilator lab' },
    ],
  },
)
