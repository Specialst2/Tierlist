const characters = [
  'Doctor Doom', 'Thor', 'Captain America', 'Loki', 'Black Panther',
  'Steve Rogers', 'Shang-Chi', 'Ant-Man', 'Bucky Barnes', 'Yelena Belova',
  'Mister Fantastic', 'Invisible Woman', 'Human Torch', 'The Thing',
  'Namor', "M'Baku", 'Falcon', 'Red Guardian', 'Ghost', 'U.S. Agent',
  'Sentry', 'Professor X', 'Magneto', 'Cyclops', 'Mystique', 'Beast',
  'Nightcrawler', 'Gambit',
]

export const topic = {
  id: 'avengers-doomsday',
  title: 'Doomsday tier list',
  items: characters.map(name => {
    const id = name.toLowerCase().replace(/['.]/g, '').replaceAll(' ', '-')
    return { id, name, icon: `./icons/${id}.svg` }
  }),
}
