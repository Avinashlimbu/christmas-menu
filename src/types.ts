// The shape of src/data/menu.json. TypeScript checks the JSON against these.
export type DishData = {
  id: string // stable key for saved hearts; never change it once guests may have hearted it
  name: string // English
  jp?: string // Japanese name (katakana is fine) shown under the English name
  description?: string // Japanese, です/ます; leave out for simple items like drinks
  tag?: string // small circled label, e.g. ベジ
  highlight?: boolean // mustard highlighter swipe on the name
}

export type CourseData = {
  name: string
  jp: string
  icon?: 'momo' | 'roast' | 'cake'
  layout?: 'table' // compact two-column list: no numbers, descriptions or hearts (drinks)
  note?: string // taped P.S. note shown after this course
  dishes: DishData[]
}

export type HeaderData = {
  date: string
  title: string
  subtitle: string
  jpTitle: string
  hello: string
}

export type LocationData = {
  name: string
  jp: string
  hint: string
  jpHint: string
  mapsUrl: string
}

// Network name only. The password never goes in the repo: it lives on the printed QR card.
export type WifiData = {
  network: string
  hint: string
  jpHint: string
}

// Postmark on the envelope. partyDate is the Tokyo calendar date, YYYY-MM-DD.
export type CountdownData = {
  partyDate: string
  daysToGo: string // "18 days to go"
  dayToGo: string // "1 day to go"
  jpDaysToGo: string // {n} is replaced with the number
  today: string
  jpToday: string
  after: string // shown once the party is over
  jpAfter: string
}

// Hearts: guests' favorite dishes, saved on their own phone only.
export type HeartsData = {
  label: string // screen-reader label on the heart button
  count: string // {n} is replaced with the number
  jpCount: string
}

export type FooterData = {
  signature: string
  thanks: string
}

export type EnvelopeData = {
  to: string // written on the envelope
  hint: string // "tap to open"
  jpHint: string
  seal: string // initials on the wax seal
  letter: string // on the card that slides out when it opens; \n starts a new line
}

export type NoteData = {
  message: string // English
  jpMessage: string
  from: string
  hint: string // "tap to continue"
}

type ChoiceData = { label: string; jp: string }

export type ChooseData = {
  title: string
  menu: ChoiceData
  gallery: ChoiceData
}

export type Menu = {
  envelope: EnvelopeData
  note: NoteData
  choose: ChooseData
  location: LocationData
  wifi: WifiData
  countdown: CountdownData
  header: HeaderData
  courses: CourseData[]
  hearts: HeartsData
  footer: FooterData
}

// One entry in src/data/photos.json (written by the photo-prep subagent).
export type PhotoData = {
  file: string // e.g. photos/2024/2024-01.jpg, relative to public/
  year: number
  caption: string // optional, "" shows "Christmas 2024"
}
