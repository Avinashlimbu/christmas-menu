// The shape of src/data/menu.json. TypeScript checks the JSON against these.
export type DishData = {
  name: string // English
  description: string // Japanese, です/ます
  tag?: string // small circled label, e.g. ベジ
  highlight?: boolean // mustard highlighter swipe on the name
}

export type CourseData = {
  name: string
  jp: string
  icon?: 'momo' | 'roast' | 'cake'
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

export type FooterData = {
  signature: string
  thanks: string
}

export type EnvelopeData = {
  to: string // written on the envelope
  hint: string // "tap to open"
  jpHint: string
  seal: string // initials on the wax seal
}

export type Menu = {
  envelope: EnvelopeData
  header: HeaderData
  courses: CourseData[]
  footer: FooterData
}
