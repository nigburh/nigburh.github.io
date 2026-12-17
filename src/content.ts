export const EMAIL = 'hn@nigbur-codesolutions.com'

export interface Service {
  icon: string
  title: string
  text: string
}

export const SERVICES: Service[] = [
  { icon: '</>', title: 'Individuelle Software', text: 'Maßgeschneiderte Lösungen, die genau zu Ihren Prozessen passen.' },
  { icon: '∑', title: 'Datenanalyse', text: 'Aus Daten Erkenntnisse gewinnen – mit intelligenten Algorithmen.' },
  { icon: '▢', title: 'App-Entwicklung', text: 'Anwendungen für Mobilgeräte und Desktop.' },
  { icon: '✦', title: 'KI-Apps', text: 'Entwicklung von Anwendungen mit künstlicher Intelligenz.' },
  { icon: '◎', title: 'Digitale Strategie', text: 'Beratung und Konzeption Ihrer digitalen Vorhaben.' },
  { icon: '⛨', title: 'Cyber Security', text: 'Beratung rund um die Sicherheit Ihrer Systeme.' },
]

export const EXPERTISE = ['Telematik', 'IoT', 'KI', 'Cyber Security']
