const FIRST_NAMES = [
  'Priya', 'Anjali', 'Sunita', 'Deepa', 'Kavita', 'Meena', 'Asha', 'Rekha', 'Shilpa', 'Nisha',
  'Wei', 'Mei', 'Lin', 'Fang', 'Xin', 'Hui', 'Yan', 'Ying', 'Na', 'Jing',
  'Maria', 'Isabella', 'Sofia', 'Camila', 'Valentina', 'Yuki', 'Keiko', 'Haruka', 'Sakura', 'Akiko',
  'Fatima', 'Aisha', 'Nadia', 'Leila', 'Zara', 'Svetlana', 'Natasha', 'Elena', 'Olga', 'Irina',
  'Arjun', 'Rahul', 'Vikram', 'Rohan', 'Nikhil', 'Sanjay', 'Deepak', 'Amit', 'Vivek', 'Ravi',
  'Hao', 'Ming', 'Jun', 'Bo', 'Wei', 'Carlos', 'Miguel', 'Diego', 'Andres', 'Felipe',
  'Kwame', 'Kofi', 'Emeka', 'Tariq', 'Omar', 'Ahmed', 'Hassan', 'Pavel', 'Dmitri', 'Ivan',
  'Hiroshi', 'Kenji', 'Takeshi', 'Yoshi', 'Ryo', 'Jae', 'Min', 'Hyun', 'Sung', 'Jin',
]

const LAST_NAMES = [
  'Sharma', 'Patel', 'Singh', 'Gupta', 'Kumar', 'Joshi', 'Verma', 'Das', 'Rao', 'Mehta',
  'Chen', 'Wang', 'Liu', 'Zhang', 'Wu', 'Yang', 'Li', 'Zhou', 'Huang', 'Lin',
  'Rodriguez', 'Garcia', 'Martinez', 'Lopez', 'Hernandez', 'Gonzalez', 'Perez', 'Flores', 'Torres', 'Reyes',
  'Tanaka', 'Yamamoto', 'Suzuki', 'Kobayashi', 'Ito', 'Watanabe', 'Sato', 'Nakamura', 'Hayashi', 'Kato',
  'Hassan', 'Al-Hassan', 'Ibrahim', 'Petrov', 'Ivanov', 'Volkov', 'Novak', 'Kowalski', 'Kim', 'Park',
  'Asante', 'Okonkwo', 'Mensah', 'Shah', 'Iyer', 'Nair', 'Reddy', 'Kapoor', 'Bose', 'Popova',
]

const EMPLOYERS = [
  { name: 'Google LLC',           ein: '77-0493581' },
  { name: 'Meta Platforms',       ein: '20-1288776' },
  { name: 'Microsoft Corp',       ein: '91-1144442' },
  { name: 'Amazon.com Inc',       ein: '91-1646860' },
  { name: 'Apple Inc',            ein: '94-2404110' },
  { name: 'Salesforce Inc',       ein: '94-3171935' },
  { name: 'Stripe Inc',           ein: '26-3297083' },
  { name: 'Airbnb Inc',           ein: '26-3051428' },
  { name: 'Uber Technologies',    ein: '45-2647441' },
  { name: 'Netflix Inc',          ein: '77-0468657' },
  { name: 'OpenAI LLC',           ein: '83-2237038' },
  { name: 'Databricks Inc',       ein: '47-2337408' },
  { name: 'Palantir Technologies',ein: '68-0551271' },
  { name: 'Snowflake Inc',        ein: '46-0636374' },
  { name: 'Figma Inc',            ein: '45-5111722' },
  { name: 'Notion Labs',          ein: '82-4254552' },
  { name: 'Coinbase Inc',         ein: '45-4532218' },
  { name: 'Twilio Inc',           ein: '26-3311916' },
  { name: 'Datadog Inc',          ein: '47-1836492' },
  { name: 'Robinhood Markets',    ein: '47-4428421' },
]

const COUNTRIES = [
  'India', 'India', 'India', 'India', 'India', 'India', 'India',
  'China', 'China', 'China', 'China',
  'Mexico', 'Brazil', 'Canada', 'Japan', 'South Korea',
  'Philippines', 'Nigeria', 'Ghana', 'Egypt',
  'Russia', 'UAE', 'Turkey', 'Pakistan', 'Ukraine',
]

const JOB_ROLES = [
  { title: 'Software Engineer III',      soc: '15-1252', socLabel: 'Software Developers',      wageLevel: 'Level III' },
  { title: 'Senior Software Engineer',   soc: '15-1252', socLabel: 'Software Developers',      wageLevel: 'Level III' },
  { title: 'Staff Engineer',             soc: '15-1252', socLabel: 'Software Developers',      wageLevel: 'Level IV'  },
  { title: 'Product Manager II',         soc: '11-2021', socLabel: 'Marketing Managers',       wageLevel: 'Level II'  },
  { title: 'Senior Data Scientist',      soc: '15-2051', socLabel: 'Data Scientists',          wageLevel: 'Level III' },
  { title: 'ML Engineer',                soc: '15-2051', socLabel: 'Data Scientists',          wageLevel: 'Level III' },
  { title: 'Solutions Architect',        soc: '15-1299', socLabel: 'Computer Occupations',     wageLevel: 'Level II'  },
  { title: 'Principal Engineer',         soc: '15-1252', socLabel: 'Software Developers',      wageLevel: 'Level IV'  },
  { title: 'Backend Engineer',           soc: '15-1252', socLabel: 'Software Developers',      wageLevel: 'Level II'  },
  { title: 'Hardware Engineer',          soc: '17-2061', socLabel: 'Hardware Engineers',       wageLevel: 'Level II'  },
  { title: 'AI Safety Researcher',       soc: '15-2051', socLabel: 'Data Scientists',          wageLevel: 'Level IV'  },
  { title: 'Principal Data Engineer',    soc: '15-1243', socLabel: 'Database Architects',      wageLevel: 'Level III' },
  { title: 'DevOps Engineer',            soc: '15-1244', socLabel: 'Network Support Specialists', wageLevel: 'Level II' },
  { title: 'Security Engineer',          soc: '15-1212', socLabel: 'Info Security Analysts',   wageLevel: 'Level III' },
  { title: 'Frontend Engineer',          soc: '15-1252', socLabel: 'Software Developers',      wageLevel: 'Level II'  },
]

const WORKSITES = [
  'Mountain View, CA', 'Menlo Park, CA', 'Redmond, WA', 'Seattle, WA', 'Cupertino, CA',
  'San Francisco, CA', 'New York, NY', 'Austin, TX', 'Boston, MA', 'Chicago, IL',
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function generateClient(i) {
  const firstName = FIRST_NAMES[i % FIRST_NAMES.length]
  const lastName  = LAST_NAMES[(i * 17 + 11) % LAST_NAMES.length]
  const employer  = EMPLOYERS[(i * 3 + 1) % EMPLOYERS.length]
  const country   = COUNTRIES[(i * 7 + 2) % COUNTRIES.length]
  const role      = JOB_ROLES[(i * 4) % JOB_ROLES.length]
  const worksite  = WORKSITES[(i * 6 + 1) % WORKSITES.length]

  const name     = `${firstName} ${lastName}`
  const initials = `${firstName[0]}${lastName[0]}`
  const dob      = `${MONTHS[(i * 3) % 12]} ${1 + (i % 28)}, ${1983 + (i % 15)}`

  const isDraftNoPassport = (i % 20 >= 13 && i % 20 < 17) && i % 5 === 0
  const passport = isDraftNoPassport
    ? '—'
    : `${LETTERS[(i * 3) % 26]}${String(1000000 + i * 7919).slice(0, 7)}`
  const passExp  = passport === '—' ? '—' : `${MONTHS[(i * 5) % 12]} ${2026 + (i % 4)}`

  const statusRoll = i % 20
  let status, pct, sig, flags, submittedAt

  if (statusRoll < 8) {
    status = 'Ready'; pct = 100; sig = 'Signed'; flags = []; submittedAt = null

  } else if (statusRoll < 13) {
    const hr = 9 + (i % 8)
    const mn = String((i * 7) % 60).padStart(2, '0')
    const ampm = i % 2 === 0 ? 'AM' : 'PM'
    status = 'Submitted'; pct = 100; sig = 'Signed'; flags = []
    submittedAt = `Mar ${1 + (i % 3)}, 2026 · ${hr}:${mn} ${ampm}`

  } else if (statusRoll < 17) {
    status = 'Draft'; pct = 30 + (i % 45); sig = 'Not sent'; submittedAt = null
    const flagKind = i % 4
    if (flagKind === 0)
      flags = [{ type: 'warning', field: 'passport', msg: 'Passport not uploaded. Beneficiary notified.' }]
    else if (flagKind === 1)
      flags = [{ type: 'warning', field: 'wageLevel', msg: 'Wage level requires attorney determination before submission.' }]
    else if (flagKind === 2)
      flags = [{ type: 'warning', field: 'sig', msg: 'G-28 not sent — employer HR contact email is missing.' }]
    else
      flags = []

  } else {
    status = 'Needs Review'; pct = 72 + (i % 22); sig = i % 2 === 0 ? 'Pending' : 'Signed'; submittedAt = null
    const flagKind = i % 3
    if (flagKind === 0)
      flags = [{ type: 'warning', field: 'soc', msg: `SOC ${role.soc} may not align with '${role.title}' duties. Attorney confirmation required.` }]
    else if (flagKind === 1)
      flags = [{ type: 'error', field: 'wageLevel', msg: `OEWS prevailing wage for ${role.soc} may require Level ${role.wageLevel === 'Level II' ? 'III' : 'II'} — compliance review risk.` }]
    else
      flags = [{ type: 'error', field: 'passport', msg: `Name mismatch: HRIS vs. passport. Confirm legal name before submission.` }]
  }

  return {
    id: i + 13,
    name, initials,
    employer: employer.name, ein: employer.ein,
    country, citizenship: country,
    dob, passport, passExp,
    jobTitle: role.title, soc: role.soc, socLabel: role.socLabel,
    wageLevel: (status === 'Draft' && i % 5 === 0) ? '—' : role.wageLevel,
    worksite,
    status, pct, sig, flags, submittedAt,
    batchNum: status === 'Submitted' ? 1 : null,
  }
}

export const CLIENTS_SEED_BASE = [
  {
    id: 1, name: 'Priya Sharma', initials: 'PS',
    employer: 'Google LLC', ein: '77-0493581',
    country: 'India', citizenship: 'India',
    dob: 'Mar 15, 1995', passport: 'L5839201', passExp: 'Jan 2029',
    jobTitle: 'Software Engineer III', soc: '15-1252', socLabel: 'Software Developers',
    wageLevel: 'Level III', worksite: 'Mountain View, CA',
    status: 'Ready', pct: 100, sig: 'Signed', flags: [], submittedAt: null,
  },
  {
    id: 2, name: 'Wei Chen', initials: 'WC',
    employer: 'Meta Platforms', ein: '20-1288776',
    country: 'China', citizenship: 'China',
    dob: 'Jul 8, 1992', passport: 'E87654321', passExp: 'Oct 2027',
    jobTitle: 'Product Manager II', soc: '11-2021', socLabel: 'Marketing Managers',
    wageLevel: 'Level II', worksite: 'Menlo Park, CA',
    status: 'Ready', pct: 100, sig: 'Signed', flags: [], submittedAt: null,
  },
  {
    id: 3, name: 'Arjun Patel', initials: 'AP',
    employer: 'Microsoft Corp', ein: '91-1144442',
    country: 'India', citizenship: 'India',
    dob: 'Nov 22, 1990', passport: 'J2948371', passExp: 'Sep 2026',
    jobTitle: 'Senior Data Scientist', soc: '15-2051', socLabel: 'Data Scientists',
    wageLevel: 'Level III', worksite: 'Redmond, WA',
    status: 'Needs Review', pct: 85, sig: 'Pending',
    flags: [{ type: 'error', field: 'passport', msg: "Name mismatch: HRIS shows 'Arjun K. Patel' vs. passport 'Arjun Kumar Patel'. Confirm legal name before submission." }],
    submittedAt: null,
  },
  {
    id: 4, name: 'Maria Rodriguez', initials: 'MR',
    employer: 'Amazon.com Inc', ein: '91-1646860',
    country: 'Mexico', citizenship: 'Mexico',
    dob: 'Apr 3, 1994', passport: 'G29384710', passExp: 'Mar 2028',
    jobTitle: 'Solutions Architect', soc: '15-1299', socLabel: 'Computer Occupations',
    wageLevel: 'Level II', worksite: 'Seattle, WA',
    status: 'Ready', pct: 100, sig: 'Signed', flags: [], submittedAt: null,
  },
  {
    id: 5, name: 'Kwame Asante', initials: 'KA',
    employer: 'Salesforce Inc', ein: '94-3171935',
    country: 'Ghana', citizenship: 'Ghana',
    dob: 'Feb 14, 1988', passport: '—', passExp: '—',
    jobTitle: 'Principal Engineer', soc: '15-1252', socLabel: 'Software Developers',
    wageLevel: '—', worksite: 'San Francisco, CA',
    status: 'Draft', pct: 60, sig: 'Not sent',
    flags: [
      { type: 'warning', field: 'passport', msg: 'Passport not uploaded. Beneficiary notified on Feb 28.' },
      { type: 'warning', field: 'wageLevel', msg: 'Wage level requires attorney determination before submission.' },
    ],
    submittedAt: null,
  },
  {
    id: 6, name: 'Yuki Tanaka', initials: 'YT',
    employer: 'Apple Inc', ein: '94-2404110',
    country: 'Japan', citizenship: 'Japan',
    dob: 'Sep 18, 1991', passport: 'TK2837465', passExp: 'Jun 2028',
    jobTitle: 'Hardware Engineer', soc: '17-2061', socLabel: 'Hardware Engineers',
    wageLevel: 'Level II', worksite: 'Cupertino, CA',
    status: 'Submitted', pct: 100, sig: 'Signed', flags: [], submittedAt: 'Mar 2, 2026 · 9:14 AM', batchNum: 1,
  },
  {
    id: 7, name: 'Ahmed Hassan', initials: 'AH',
    employer: 'Stripe Inc', ein: '26-3297083',
    country: 'Egypt', citizenship: 'Egypt',
    dob: 'Dec 29, 1993', passport: 'A12847361', passExp: 'Nov 2027',
    jobTitle: 'Backend Engineer', soc: '15-1252', socLabel: 'Software Developers',
    wageLevel: 'Level II', worksite: 'San Francisco, CA',
    status: 'Ready', pct: 100, sig: 'Signed', flags: [], submittedAt: null,
  },
  {
    id: 8, name: 'Svetlana Popova', initials: 'SP',
    employer: 'Airbnb Inc', ein: '26-3051428',
    country: 'Russia', citizenship: 'Russia',
    dob: 'Jun 7, 1989', passport: '7238471052', passExp: 'Feb 2027',
    jobTitle: 'UX Research Lead', soc: '15-1255', socLabel: 'Web Developers',
    wageLevel: 'Level III', worksite: 'San Francisco, CA',
    status: 'Needs Review', pct: 92, sig: 'Signed',
    flags: [{ type: 'warning', field: 'soc', msg: "SOC 15-1255 (Web Developers) may not align with 'UX Research Lead' duties. Attorney confirmation required before submission." }],
    submittedAt: null,
  },
  {
    id: 9, name: 'Carlos Mendez', initials: 'CM',
    employer: 'Uber Technologies', ein: '45-2647441',
    country: 'Brazil', citizenship: 'Brazil',
    dob: 'Aug 11, 1995', passport: 'FN3827461', passExp: 'Apr 2029',
    jobTitle: 'ML Engineer', soc: '15-2051', socLabel: 'Data Scientists',
    wageLevel: '—', worksite: 'San Francisco, CA',
    status: 'Draft', pct: 45, sig: 'Not sent',
    flags: [
      { type: 'warning', field: 'sig', msg: 'G-28 not sent — employer HR contact email is missing.' },
      { type: 'warning', field: 'wageLevel', msg: 'Wage level requires attorney determination.' },
    ],
    submittedAt: null,
  },
  {
    id: 10, name: 'Lin Zhao', initials: 'LZ',
    employer: 'Netflix Inc', ein: '77-0468657',
    country: 'China', citizenship: 'China',
    dob: 'Mar 25, 1990', passport: 'E12938471', passExp: 'Dec 2027',
    jobTitle: 'Content Strategist', soc: '27-3041', socLabel: 'Editors',
    wageLevel: 'Level II', worksite: 'Los Gatos, CA',
    status: 'Submitted', pct: 100, sig: 'Signed', flags: [], submittedAt: 'Mar 1, 2026 · 2:47 PM', batchNum: 1,
  },
  {
    id: 11, name: 'Fatima Al-Hassan', initials: 'FA',
    employer: 'OpenAI LLC', ein: '83-2237038',
    country: 'UAE', citizenship: 'UAE',
    dob: 'Oct 5, 1996', passport: 'A18273648', passExp: 'Aug 2028',
    jobTitle: 'AI Safety Researcher', soc: '15-2051', socLabel: 'Data Scientists',
    wageLevel: 'Level IV', worksite: 'San Francisco, CA',
    status: 'Ready', pct: 100, sig: 'Signed', flags: [], submittedAt: null,
  },
  {
    id: 12, name: 'Ravi Kumar', initials: 'RK',
    employer: 'Databricks Inc', ein: '47-2337408',
    country: 'India', citizenship: 'India',
    dob: 'Jan 17, 1987', passport: 'Z1234567', passExp: 'Jul 2026',
    jobTitle: 'Principal Data Engineer', soc: '15-1243', socLabel: 'Database Architects',
    wageLevel: 'Level II', worksite: 'San Francisco, CA',
    status: 'Needs Review', pct: 78, sig: 'Pending',
    flags: [
      { type: 'error', field: 'wageLevel', msg: 'OEWS prevailing wage for 15-1243 in SF is Level III. Current Level II entry may trigger a compliance review.' },
      { type: 'warning', field: 'passport', msg: 'Passport expires Jul 2026 — within 6 months of anticipated H-1B start date. Renewal recommended.' },
    ],
    submittedAt: null,
  },
]

const GENERATED = Array.from({ length: 308 }, (_, i) => generateClient(i))

export const CLIENTS_SEED = [...CLIENTS_SEED_BASE, ...GENERATED]

export const STATUS_META = {
  'Ready':       { bg: 'var(--c-success-bg)',  border: 'var(--c-success-border)',  text: 'var(--c-success-text)',  dot: 'var(--c-success)'  },
  'Submitted':   { bg: 'var(--c-info-bg)',     border: 'var(--c-info-border)',     text: 'var(--c-info-text)',     dot: 'var(--c-info)'     },
  'Needs Review':{ bg: 'var(--c-warning-bg)',  border: 'var(--c-warning-border)',  text: 'var(--c-warning-text)',  dot: 'var(--c-warning)'  },
  'Draft':       { bg: 'var(--c-neutral-bg)',  border: 'var(--c-border)',          text: 'var(--c-neutral-text)',  dot: 'var(--c-text-tertiary)' },
}
