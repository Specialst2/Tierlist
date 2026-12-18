const characters = [
  ['captain-america', 'Sam Wilson / Captain America'],
  ['steve-rogers', 'Steve Rogers'],
  ['thor', 'Thor Odinson'],
  ['ant-man', 'Scott Lang / Ant-Man'],
  ['shang-chi', 'Shang-Chi'],
  ['falcon', 'Joaquin Torres / Falcon'],

  ['yelena-belova', 'Yelena Belova'],
  ['bucky-barnes', 'Bucky Barnes / Winter Soldier'],
  ['us-agent', 'John Walker / U.S. Agent'],
  ['red-guardian', 'Alexei Shostakov / Red Guardian'],
  ['ghost', 'Ava Starr / Ghost'],
  ['sentry', 'Bob Reynolds / Sentry / The Void'],

  ['mister-fantastic', 'Reed Richards / Mister Fantastic'],
  ['invisible-woman', 'Sue Storm / Invisible Woman'],
  ['human-torch', 'Johnny Storm / Human Torch'],
  ['the-thing', 'Ben Grimm / The Thing'],

  ['professor-x', 'Charles Xavier / Professor X'],
  ['magneto', 'Erik Lehnsherr / Magneto'],
  ['cyclops', 'Scott Summers / Cyclops'],
  ['beast', 'Hank McCoy / Beast'],
  ['nightcrawler', 'Kurt Wagner / Nightcrawler'],
  ['mystique', 'Raven Darkholme / Mystique'],
  ['gambit', 'Remy LeBeau / Gambit'],
  ['wolverine', 'Logan / Wolverine'],

  ['spider-man', 'Peter Parker / Spider-Man (Tobey Maguire)'],
  ['deadpool', 'Wade Wilson / Deadpool'],

  ['black-panther', 'Shuri / Black Panther'],
  ['mbaku', "M'Baku"],

  ['namor', 'Namor'],
  ['namora', 'Namora'],
  ['attuma', 'Attuma'],

  ['loki', 'Loki'],
  ['peggy-carter', 'Peggy Carter'],
  ['stature', 'Cassie Lang / Stature'],
  ['hawkeye', 'Kate Bishop / Hawkeye'],

  ['doctor-doom', 'Victor von Doom / Doctor Doom'],
] as const

export const topic = {
  id: 'avengers-doomsday',
  title: 'Doomsday tier list',
  items: characters.map(([id, name]) => ({ id, name, icon: `./icons/${id}.svg` })),
}
