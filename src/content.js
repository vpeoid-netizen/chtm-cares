export const nav = [
  { href: "#brief", label: "The practice" },
  { href: "#gap", label: "The gap" },
  { href: "#system", label: "The system" },
  { href: "#awards", label: "Twelve doors" },
  { href: "#record", label: "The record" },
  { href: "#evidence", label: "Photographs" },
  { href: "#changed", label: "What changed" },
  { href: "#sources", label: "Sources" },
]

export const criteria = [
  {
    code: "01",
    title: "A calendar for thanks",
    text: "CARES takes instruments the university already trusts — the IPCR and the Student Evaluation of Teachers — and builds a college recognition calendar around them: on the spot, every semester, and once a year at Gawad Marhayon. Twelve doors cover chairs, faculty, non-teaching staff, academic-support personnel, utility staff, job-order and contract personnel, and long service. Judgment is weighted, shared, and appealable.",
  },
  {
    code: "02",
    title: "Run by offices already there",
    text: "A second college can adopt the policy with the appraisal system and the offices it already has. The Dean, the Administrative Officer V, and the HRM Officer sit on the committee. Plaques, certificates, and tokens come from approved college funds. Monetary incentives stay with the university PRAISE. Civil Service rules already ask agencies to recognize people on the spot, alongside planned ceremonies. CARES writes that rule down where the work happens.",
  },
  {
    code: "03",
    title: "Every role has a door",
    text: "The practice lives in one college, and it reaches teaching and non-teaching personnel on permanent, temporary, and casual appointments, plus special recognition for job-order and contract personnel and for student organizations. The college’s case note records more than 50 recognitions in 2026. College results are designed to become the nomination base for university PRAISE.",
  },
]

export const gapPoints = [
  {
    kicker: "Before 2026",
    title: "Recognition waited for the university.",
    text: "CHTM had no college awards policy and no college awarding ceremony. Personnel were seen, if they were seen, at the university Program on Awards and Incentives for Service Excellence — PRAISE — during Parangal, the Awards Night of the Charter Anniversary.",
  },
  {
    kicker: "The missed standard",
    title: "The Civil Service already asked for timeliness.",
    text: "CSC Memorandum Circular No. 1, s. 2001 tells every agency to build its own PRAISE, to reward performance and exemplary behavior, and to institutionalize on-the-spot recognition alongside planned ceremonies. A charter-night rite honors that principle once a year. A college that teaches service needs a nearer clock.",
  },
  {
    kicker: "The industry fact",
    title: "Hospitality is a profession built on recognition.",
    text: "CHTM prepares graduates for tourism and hospitality, including the Department of Tourism’s Filipino Brand of Service Excellence: warmth, courtesy, and the sense of being attended to. The same college had no standing way to attend to its own faculty, staff, and utility personnel.",
  },
]

export const moves = [
  {
    n: "01",
    title: "Name the absence",
    text: "The college treated the missing policy as the problem, not the missing trophies. University PRAISE stayed in place. CARES was written to complement it and to give the college a defensible list of people to nominate upward.",
  },
  {
    n: "02",
    title: "Write the weights",
    text: "Each regular award has qualifications, a point system, a selection sequence, and a named committee. Where students, peers, or clients hold part of the score, the policy states how many of them are asked. Ties are allowed, and research and extension use plus factors only to separate equals, so junior faculty are not locked out.",
  },
  {
    n: "03",
    title: "Open a door for every role",
    text: "Faculty honors sit beside honors for department chairs, unit heads, non-teaching personnel, support-to-academic-operations staff, administrative staff, utility and janitorial personnel, and service milestones. Job-order and contract personnel are outside the regular awards and inside the on-the-spot awards.",
  },
  {
    n: "04",
    title: "Confer while the act is fresh",
    text: "On-the-spot commendations may be given after the college flag ceremony or at the next official activity, once the Dean, the Administrative Officer, or the HRM Officer has validated the act. Teaching excellence is settled every semester from the official SET. Gawad Marhayon gathers the year.",
  },
  {
    n: "05",
    title: "Keep a way to disagree",
    text: "An affected person may appeal in writing within five working days. A panel chaired by the Dean, with the HRM Officer and one neutral senior colleague, decides within ten working days. Committee members inhibit when they have an interest. The secretariat inhibits if nominated. Records follow data-privacy rules.",
  },
]

export const awards = [
  {
    id: "chair",
    name: "Outstanding College Department Chair of the Year",
    door: "Academic leadership",
    who: "A designated department chair with a permanent or temporary faculty appointment, at least one year as chair in the period, and at least a Very Satisfactory rating.",
    weights: [
      ["IPCR rating", "50%"],
      ["Peer evaluation by five colleagues", "25%"],
      ["Student evaluation by ten students", "25%"],
    ],
    judges:
      "College Faculty President, Human Resource Management Officer, and one senior faculty representative from each department.",
    why: "Leadership is scored by colleagues and students, not by the chair’s form alone.",
  },
  {
    id: "unit",
    name: "Outstanding College Unit or Office Head of the Year",
    door: "Non-teaching leadership",
    who: "A non-teaching unit or office head with a permanent or casual appointment, at least one year in the post, and at least a Very Satisfactory rating.",
    weights: [
      ["IPCR rating", "50%"],
      ["Peer evaluation by five colleagues", "25%"],
      ["Client or stakeholder evaluation by ten clients", "25%"],
    ],
    judges:
      "Administrative Officer V, Human Resource Management Officer, and one senior non-teaching representative.",
    why: "The same leadership standard applies to the offices that keep the college running.",
  },
  {
    id: "faculty",
    name: "Outstanding College Faculty of the Year",
    door: "Instruction, research, extension, service",
    who: "Teaching personnel with a permanent or temporary appointment, at least one academic year of service, and at least a Very Satisfactory rating.",
    weights: [["IPCR rating for the period", "100%"]],
    judges: "Two department chairs and the Human Resource Management Officer.",
    why: "The highest IPCR becomes the college’s nominee for Outstanding Faculty of the Year at the university. A tie may produce more than one awardee.",
  },
  {
    id: "nonteaching",
    name: "Outstanding College Non-Teaching Personnel of the Year",
    door: "Administration and support",
    who: "Non-teaching personnel with a permanent or casual appointment, at least one year of service, and at least a Very Satisfactory rating.",
    weights: [["IPCR rating for the period", "100%"]],
    judges: "Administrative Officer V and the Human Resource Management Officer.",
    why: "Administrative excellence is ranked on the same official performance record as faculty excellence.",
  },
  {
    id: "sto",
    name: "Outstanding Support to Academic Operations Personnel",
    door: "The people beside the classroom",
    who: "Non-teaching personnel whose work directly supports classes, faculty, and academic units, with at least one year of service and a Very Satisfactory rating.",
    weights: [["IPCR rating for the period", "100%"]],
    judges:
      "Two department chairs, the Administrative Officer V, and the Human Resource Management Officer.",
    why: "Academic support is named as its own honor, so it is not folded into a generic staff award.",
  },
  {
    id: "admin",
    name: "Best College Administrative Staff",
    door: "Front-line office work",
    who: "Non-teaching personnel in administrative or clerical work, permanent or casual, with at least one year of service and a Very Satisfactory rating.",
    weights: [
      ["IPCR rating", "50%"],
      ["Peer evaluation by five non-teaching colleagues", "25%"],
      ["Client evaluation by ten students or faculty", "25%"],
    ],
    judges:
      "Administrative Officer V, one senior non-teaching representative, and the Human Resource Management Officer.",
    why: "Half the score is the official record. Half is the judgment of peers and of the people served.",
  },
  {
    id: "teaching",
    name: "Excellence in Teaching Award",
    door: "The student as evaluator",
    who: "Teaching personnel who handled at least one course in the semester and completed the official Student Evaluation of Teachers.",
    weights: [["Student Evaluation of Teachers for the semester", "100%"]],
    judges: "Two department chairs and the College Faculty President.",
    why: "Granted every semester, including summer when classes run. The highest SET rating wins. This is the award conferred on Ms. Ariane P. Abundabar for Academic Year 2025–2026.",
  },
  {
    id: "research",
    name: "Excellence in Research Award",
    door: "MFO 3 — Research Services",
    who: "Teaching personnel with a validated IPCR and research work such as proposals, publication, presentation, or research-based extension.",
    weights: [["IPCR rating under MFO 3, Research Services", "100%"]],
    judges: "Two department chairs and the Research Coordinator.",
    why: "The awardee must have accomplishments in every mandatory IPCR indicator. Publications, conference papers, completed projects, and grants are plus factors for ties, because those outputs are not required of every Instructor and Assistant Professor.",
  },
  {
    id: "extension",
    name: "Excellence in Extension Award",
    door: "MFO 4 — Extension and Community Services",
    who: "Teaching personnel with a validated IPCR and extension work such as training, outreach, or partnerships with communities and industry.",
    weights: [["IPCR rating under MFO 4, Extension and Community Services", "100%"]],
    judges: "Two department chairs and the Extension Coordinator.",
    why: "Lead roles, community training, linkages with local governments and industry, and prior recognition are plus factors for ties. Extension is a college honor of its own.",
  },
  {
    id: "spot",
    name: "Special Awards and On-the-Spot Commendations",
    door: "The week the act happens",
    who: "Any teaching or non-teaching personnel, including job-order and contract-of-service appointments, for an exceptional act beyond ordinary duties.",
    weights: [
      ["Validated meritorious act", "Dean, Administrative Officer V, or HRM Officer"],
    ],
    judges: "Endorsed by any personnel member, student, or unit head, then approved by the College Dean.",
    why: "Examples written into the policy include Best Job Order Employee, Best Contract of Service personnel, and Best ASEAN Attire. The 6 April 2026 rite conferred Best in ASEAN Attire, consistent with the revised civil-service dress code the policy cites.",
  },
  {
    id: "higos",
    name: "College Higos Award",
    door: "Utility and janitorial personnel",
    who: "Utility or janitorial personnel with at least four months of service and at least a Very Satisfactory rating.",
    weights: [
      ["Performance survey of ten personnel and ten students", "100%"],
    ],
    judges:
      "Administrative Officer V, the General Services Unit Coordinator, and the Human Resource Management Officer.",
    why: "The survey covers cleanliness, order, punctuality, discipline, responsiveness, and quality of service. The award is conferred with the on-the-spot recognitions. The policy uses the name Higos and does not expand it as an acronym.",
  },
  {
    id: "service",
    name: "Service Award",
    door: "Years kept",
    who: "Permanent teaching or non-teaching personnel at 5, 10, 15, 20, 25, 30, 35, or 40 years of continuous satisfactory service, with no pending administrative case.",
    weights: [["Validated official service record", "Milestone years"]],
    judges: "College Dean, Administrative Officer V, and the Human Resource Management Officer.",
    why: "Loyalty is recognized on a schedule, from the service record, and conferred at Gawad Marhayon.",
  },
]

export const recordItems = [
  {
    title: "Excellence in Teaching",
    text: "Ms. Ariane P. Abundabar, for the highest Teaching Effectiveness Evaluation in Academic Year 2025–2026.",
  },
  {
    title: "Outstanding IPCR, CY 2025",
    text: "Recognition of personnel whose Individual Performance Commitment and Review stood out for the calendar year.",
  },
  {
    title: "Internal quality audit",
    text: "Commendation for an internal quality audit with zero findings.",
  },
  {
    title: "Coaches",
    text: "Commendations for coaching performance at the 10th National Tourism and Hospitality Summit and at the ParSU Culture and Arts Festival and Competition 2026.",
  },
  {
    title: "Student organization",
    text: "Appreciation for the college organization that supported the university’s 25th Charter Anniversary. Photographs from the day also show certificates for the College Student Council and the Association of Hospitality Management Students.",
  },
  {
    title: "Best in ASEAN Attire",
    text: "A special commendation conferred the same morning, later named in the policy as an on-the-spot award.",
  },
]

export const photos = [
  {
    src: "/photos/cares-1.jpg",
    alt: "Four people at the San Jose Campus records corridor. A woman in a light dress holds a Certificate of Commendation. A man in an embroidered barong stands beside her.",
    caption:
      "Certificate of Commendation for Ms. Ariane P. Abundabar, recognized for the highest teaching-effectiveness rating. Excellence in Teaching is conferred each semester.",
  },
  {
    src: "/photos/cares-2.jpg",
    alt: "Three people in the campus corridor. The person in the center holds a framed Certificate of Commendation.",
    caption:
      "A Certificate of Commendation conferred in the corridor beside the Records Office. The rite happens in the working building.",
  },
  {
    src: "/photos/cares-3.jpg",
    alt: "Three people posing. The woman in the center holds a framed Certificate of Commendation.",
    caption:
      "A commendation conferred with teaching and non-teaching colleagues beside the recipient.",
  },
  {
    src: "/photos/cares-4.jpg",
    alt: "Four people, including a woman in a navy uniform and flight cap, holding a Certificate of Appreciation for the College Student Council.",
    caption:
      "Certificate of Appreciation for the College Student Council, for support during a university celebration. Student organizations are inside the culture, not beside it.",
  },
  {
    src: "/photos/cares-5.jpg",
    alt: "Four people. A woman in a navy hospitality uniform holds a Certificate of Appreciation for the Association of Hospitality Management Students.",
    caption:
      "Certificate of Appreciation for the Association of Hospitality Management Students, received in uniform — the college’s own service identity, worn for conferment.",
  },
  {
    src: "/photos/cares-6.jpg",
    alt: "Five people in front of a projector screen bearing the university seal. The person in the center holds a Certificate of Appreciation.",
    caption:
      "Conferment in the college hall, with the Partido State University seal on the screen behind the recipient.",
  },
  {
    src: "/photos/cares-7.jpg",
    alt: "Five colleagues in Filipiniana and formal attire. The woman in the center holds a Certificate of Appreciation.",
    caption:
      "Faculty and staff receive appreciation together. The rite mixes barong, Filipiniana, and ordinary office dress — a college, not a pageant.",
  },
  {
    src: "/photos/cares-8.jpg",
    alt: "Six people. Four hold certificates of appreciation or commendation. One man holds two certificates.",
    caption:
      "Commendations for coaches and contributors to the National Tourism and Hospitality Summit and the ParSU Culture and Arts Festival and Competition.",
  },
  {
    src: "/photos/cares-9.jpg",
    alt: "Five people holding certificates of commendation in front of a projector screen.",
    caption:
      "Further commendations. Several recipients hold their own certificates, so the honor is personal and documented.",
  },
  {
    src: "/photos/cares-10.jpg",
    alt: "Eight people standing in a row. Six hold Certificates of Commendation. The group includes men and women in office and Filipiniana dress.",
    caption:
      "Teaching and non-teaching personnel with Certificates of Commendation. The photograph is the simplest evidence of breadth: the line is not a row of faculty stars alone.",
  },
]

export const pipeline = [
  { title: "Evidence already required", text: "IPCR, SET, service record, and — where the award asks — peers, students, and clients." },
  { title: "CARES committee", text: "Screens eligibility, computes the published weights, and inhibits on conflict of interest." },
  { title: "Dean’s approval", text: "The College Dean approves the list. Appeals go to a separate panel within five working days." },
  { title: "Conferment", text: "On the spot, at the semester’s teaching award, or at the annual Gawad Marhayon." },
  { title: "University PRAISE", text: "College results are a basis for nomination to Parangal. Monetary incentives are not given twice." },
]

export const stewards = [
  {
    name: "Niño R. Rebuya, PhD",
    role: "College Dean",
    detail: "Writer, initiator, and champion. Signed Office Order No. 062, s. 2026.",
  },
  {
    name: "Gloria C. Pascua, PhD",
    role: "Administrative Officer V and Planning Coordinator",
    detail: "Co-author of the policy. Sits on the committees for non-teaching, administrative, utility, and service awards.",
  },
  {
    name: "April C. Intia, CHRA",
    role: "Administrative Officer IV and HRM Officer II",
    detail: "Co-author of the policy and member of every selection committee. The HR unit keeps the secretariat.",
  },
  {
    name: "Michael A. Clores, PhD",
    role: "Vice President for Academic Affairs",
    detail: "Noted the policy, placing a college instrument under the academic leadership of the university.",
  },
]

export const sources = [
  {
    title: "Office Order No. 062, s. 2026",
    detail:
      "College of Hospitality and Tourism Management, San Jose Campus. Issued 21 April 2026 by the College Dean. Adopts and implements the CARES Policy. Campus Records Management Unit received it the same day.",
    href: "/documents/office-order-062-s-2026.pdf",
    kind: "Document in this portfolio",
  },
  {
    title: "CARES Policy",
    detail:
      "Full text prepared by the Dean, the Administrative Officer V, and the HRM Officer II. Rationale, legal bases, twelve awards, committee duties, grievance, ethics, and data privacy. This page summarizes that text and does not replace it.",
    kind: "College policy, Office of the Dean",
  },
  {
    title: "On-the-Spot Recognition and Quarterly Excellence Awards",
    detail:
      "College narrative of the 6 April 2026 rite, including the Excellence in Teaching Award to Ms. Ariane P. Abundabar and the other commendations listed in the record.",
    kind: "College narrative",
  },
  {
    title: "CARES in context",
    detail:
      "College case note stating that more than 50 recognitions were conferred in 2026, and that the practice is linked to IPCR results and to the college’s physical targets. The note does not publish a scored before-and-after table. This portfolio does not invent one.",
    kind: "College case note",
  },
  {
    title: "San Jose Campus profile",
    detail:
      "Official account of CHTM, the BSTM and BSHM programs, AACCUP Level III re-accreditation, certificates of program compliance, and the college’s service-oriented goal.",
    href: "https://parsu.edu.ph/san-jose-campus",
    kind: "parsu.edu.ph",
  },
  {
    title: "Pag-Omaw 2026",
    detail:
      "A separate college rite, held on 5 May 2026, to appreciate host training establishments. It is not a CARES award. It is cited here as evidence that the college’s culture of thanks also extends to industry partners.",
    href: "https://parsu.edu.ph/component/content/article/parsu-chtm-holds-pag-omaw-2026-strengthens-industry-linkages-with-htes?Itemid=449&catid=11",
    kind: "ParSU news, 6 May 2026",
  },
  {
    title: "CSC Memorandum Circular No. 1, s. 2001",
    detail:
      "Program on Awards and Incentives for Service Excellence. Requires an agency system, performance-based awards, and on-the-spot recognition as well as planned ceremonies. Encourages non-monetary awards.",
    href: "https://www.csc.gov.ph/phocadownload/userupload/irmo/mc/2001/mc1s2001.pdf",
    kind: "Civil Service Commission",
  },
  {
    title: "ParSU PRAISE",
    detail:
      "Approved by CSC Regional Office V on 19 February 2024 and by the Board of Regents through Resolution No. 27, s. 2024 on 22 May 2024, as cited in the CARES legal bases.",
    kind: "Cited in the CARES Policy",
  },
]
