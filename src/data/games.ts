import { Game } from '../types';

export const GAMES: Game[] = [
  {
    id: '1',
    title: 'Hide and Seek',
    description: 'A classic game of stealth and searching.',
    category: 'indoor',
    minPlayers: 2,
    duration: '15-30 mins',
    difficulty: 'easy',
    image: 'https://picsum.photos/seed/hide/800/600',
    instructions: [
      'Choose one person to be "It".',
      'The "It" person closes their eyes and counts to 50.',
      'Everyone else finds a hiding spot.',
      'The "It" person tries to find everyone.',
      'The last person found becomes the next "It".'
    ]
  },
  {
    id: '2',
    title: 'Tag',
    description: 'Run, dodge, and tag your friends!',
    category: 'outdoor',
    minPlayers: 3,
    duration: '10-20 mins',
    difficulty: 'easy',
    image: 'https://picsum.photos/seed/tag/800/600',
    instructions: [
      'One person is "It".',
      'The "It" person chases others to touch them.',
      'If touched, that person becomes "It".',
      'Safe zones can be established where "It" cannot tag anyone.'
    ]
  },
  {
    id: '3',
    title: 'Scavenger Hunt',
    description: 'Find a list of items hidden around the house.',
    category: 'indoor',
    minPlayers: 1,
    duration: '30-60 mins',
    difficulty: 'medium',
    image: 'https://picsum.photos/seed/hunt/800/600',
    instructions: [
      'Create a list of items to find (e.g., something red, a spoon, a blue sock).',
      'Set a timer.',
      'Players race to find all items on the list.',
      'The first one back with all items wins!'
    ]
  },
  {
    id: '4',
    title: 'Red Rover',
    description: 'A team game of strength and strategy.',
    category: 'outdoor',
    minPlayers: 6,
    duration: '20-40 mins',
    difficulty: 'medium',
    image: 'https://picsum.photos/seed/rover/800/600',
    instructions: [
      'Divide into two teams.',
      'Teams stand in lines facing each other, holding hands.',
      'One team calls: "Red Rover, Red Rover, let [Name] come over!"',
      'The named person runs and tries to break through the other team\'s line.',
      'If they break through, they take a player back to their team. If not, they join that team.'
    ]
  },
  {
    id: '5',
    title: 'Musical Chairs',
    description: 'Don\'t be the one without a seat when the music stops!',
    category: 'indoor',
    minPlayers: 3,
    duration: '15-20 mins',
    difficulty: 'easy',
    image: 'https://picsum.photos/seed/chairs/800/600',
    instructions: [
      'Set up chairs in a circle, one fewer than the number of players.',
      'Play music and have players walk around the chairs.',
      'Stop the music suddenly.',
      'Everyone must try to sit in a chair.',
      'The person left standing is out. Remove one chair and repeat.'
    ]
  },
  {
    id: '6',
    title: 'Obstacle Course',
    description: 'Navigate through a series of fun challenges.',
    category: 'outdoor',
    minPlayers: 1,
    duration: '30-60 mins',
    difficulty: 'hard',
    image: 'https://picsum.photos/seed/obstacle/800/600',
    instructions: [
      'Set up stations (e.g., crawl under a table, jump over a rope, spin 3 times).',
      'Time each player as they complete the course.',
      'The fastest time wins!',
      'Make sure to include safety padding for any jumps.'
    ]
  },
  {
    id: '7',
    title: 'Hopscotch',
    description: 'A classic sidewalk game of hopping and balance.',
    category: 'outdoor',
    minPlayers: 1,
    duration: '10-20 mins',
    difficulty: 'easy',
    image: 'https://picsum.photos/seed/hopscotch/800/600',
    instructions: [
      'Draw a hopscotch grid on the ground with chalk.',
      'Toss a small stone into the first square.',
      'Hop through the course, skipping the square with the stone.',
      'Pick up the stone on your way back.',
      'Repeat for all squares!'
    ]
  },
  {
    id: '8',
    title: 'Pillow Fort',
    description: 'Build the ultimate secret base!',
    category: 'indoor',
    minPlayers: 1,
    duration: '60-120 mins',
    difficulty: 'medium',
    image: 'https://picsum.photos/seed/fort/800/600',
    instructions: [
      'Gather all the pillows and blankets in the house.',
      'Use chairs and sofas as structural supports.',
      'Drape blankets over the supports to create walls and a roof.',
      'Fill the inside with cozy items.',
      'Enjoy your secret hideout!'
    ]
  }
];
