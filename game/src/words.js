// The Vowel Thief — the word bank.
//
// Every entry is an ordinary English word plus a clue written for this game.
// The clue must be solvable from the consonant skeleton alone: it names what
// the thing is or does, never the word itself, and never a rhyming giveaway.
// Words are grouped by length so the early game stays friendly and the
// late game (longer words, bigger points) feels earned.

export const WORD_BANK = [
  // ---- 4 letters: warm-up round, quick wins ----
  { w: 'LION', clue: 'Big cat with a mane that roars on the savanna.' },
  { w: 'FROG', clue: 'It croaks, hops, and starts life as a tadpole.' },
  { w: 'BEAR', clue: 'Furry forest animal that loves honey and hibernates.' },
  { w: 'WOLF', clue: 'It hunts in a pack and howls at the moon.' },
  { w: 'MOON', clue: 'It lights the night sky and pulls the tides.' },
  { w: 'STAR', clue: 'It twinkles after dark; the sun is one.' },
  { w: 'SHIP', clue: 'It sails the sea carrying cargo or passengers.' },
  { w: 'FISH', clue: 'It swims, has gills, and never blinks.' },
  { w: 'BOOK', clue: 'It has pages, a cover, and a story inside.' },
  { w: 'DOOR', clue: 'You knock on it before you walk through it.' },
  { w: 'CAKE', clue: 'You blow out candles on it at a birthday.' },
  { w: 'RAIN', clue: 'It falls from clouds and makes you open an umbrella.' },
  { w: 'SNOW', clue: 'White flakes that fall in winter and melt in spring.' },
  { w: 'FIRE', clue: 'It burns, gives warmth, and needs oxygen.' },
  { w: 'WIND', clue: 'You cannot see it, but you feel it push the trees.' },
  { w: 'SONG', clue: 'You hum it, sing it, or play it on the radio.' },
  { w: 'KING', clue: 'He wears a crown and rules a kingdom.' },
  { w: 'TREE', clue: 'It grows leaves, gives shade, and drops seeds.' },
  { w: 'BIRD', clue: 'It has feathers, a beak, and most of them fly.' },
  { w: 'ROCK', clue: 'Hard, heavy, and older than every mountain trail.' },
  { w: 'GOLD', clue: 'Shiny yellow metal that pirates bury in chests.' },
  { w: 'JUMP', clue: 'What you do to leave the ground without wings.' },
  { w: 'PLAY', clue: 'What children do in a park and actors do on stage.' },
  { w: 'FAST', clue: 'The opposite of slow; a cheetah is one.' },
  { w: 'LAKE', clue: 'A still body of water, smaller than a sea.' },
  { w: 'MILK', clue: 'White drink that comes from a cow.' },
  { w: 'EGGS', clue: 'You crack them into a pan for breakfast.' },
  { w: 'COAT', clue: 'You wear it when the weather turns cold.' },
  { w: 'HATS', clue: 'You put them on your head; a cap is one.' },
  { w: 'DESK', clue: 'You sit at it to write, study, or work.' },

  // ---- 5 letters: the heart of the game ----
  { w: 'TIGER', clue: 'Orange big cat with black stripes.' },
  { w: 'EAGLE', clue: 'Bird of prey with a hooked beak and sharp eyes.' },
  { w: 'OCEAN', clue: 'The huge salty water that covers most of Earth.' },
  { w: 'RIVER', clue: 'It flows to the sea and you can fish in it.' },
  { w: 'PIANO', clue: 'You press its black and white keys to make music.' },
  { w: 'GUITAR', clue: 'Six-string instrument you strum or pluck.' },
  { w: 'CLOUD', clue: 'White fluff in the sky that can bring rain.' },
  { w: 'STORM', clue: 'Thunder, lightning, and heavy rain all at once.' },
  { w: 'LIGHT', clue: 'It lets you see; the sun and lamps give it.' },
  { w: 'NIGHT', clue: 'The dark half of the day, when stars come out.' },
  { w: 'WORLD', clue: 'The planet we live on, all of it at once.' },
  { w: 'HEART', clue: 'It beats in your chest about a hundred thousand times a day.' },
  { w: 'BRAIN', clue: 'It thinks, remembers, and sits inside your skull.' },
  { w: 'HORSE', clue: 'You ride it, it gallops, and it wears horseshoes.' },
  { w: 'SNAKE', clue: 'Long, legless reptile that hisses and sheds skin.' },
  { w: 'APPLE', clue: 'Red or green fruit; one a day keeps the doctor away.' },
  { w: 'BREAD', clue: 'You slice it, toast it, and spread butter on it.' },
  { w: 'SUGAR', clue: 'Sweet white crystals you stir into tea.' },
  { w: 'MUSIC', clue: 'Melody and rhythm you listen or dance to.' },
  { w: 'DANCE', clue: 'You move your body to the beat of a song.' },
  { w: 'SMILE', clue: 'You do it with your lips when you are happy.' },
  { w: 'LAUGH', clue: 'The sound you make when something is funny.' },
  { w: 'DREAM', clue: 'A story your mind plays while you sleep.' },
  { w: 'SLEEP', clue: 'You close your eyes and do it for eight hours.' },
  { w: 'WATER', clue: 'You drink it, swim in it, and it falls as rain.' },
  { w: 'EARTH', clue: 'Our home planet, third from the sun.' },
  { w: 'MARCH', clue: 'The third month; soldiers also do it in step.' },
  { w: 'PLANT', clue: 'It grows from a seed in soil toward the light.' },
  { w: 'STONE', clue: 'A small piece of rock, sometimes skipped on water.' },
  { w: 'CANDLE', clue: 'Wax stick with a flame you light in the dark.' },

  // ---- 6 letters: streak territory ----
  { w: 'BANANA', clue: 'Yellow fruit that monkeys love and you peel.' },
  { w: 'ORANGE', clue: 'Round citrus fruit and also the name of its colour.' },
  { w: 'GARDEN', clue: 'A fenced patch where flowers and vegetables grow.' },
  { w: 'BRIDGE', clue: 'It carries a road across a river or a gap.' },
  { w: 'CASTLE', clue: 'Stone fortress where a king or queen once lived.' },
  { w: 'DRAGON', clue: 'Fire-breathing beast of legend with wings and scales.' },
  { w: 'PIRATE', clue: 'Sailor with a parrot, a map, and a hidden treasure.' },
  { w: 'ROCKET', clue: 'It blasts off into space on a pillar of fire.' },
  { w: 'PLANET', clue: 'A world that orbits a star; Mars is one.' },
  { w: 'BUTTER', clue: 'You spread it on toast; it melts in a hot pan.' },
  { w: 'CHEESE', clue: 'It comes from milk; mice are said to love it.' },
  { w: 'POCKET', clue: 'A small pouch sewn into your clothes for keys.' },
  { w: 'JACKET', clue: 'You wear it over a shirt when it is chilly.' },
  { w: 'WINTER', clue: 'The coldest season, when snow falls and days are short.' },
  { w: 'SUMMER', clue: 'The hottest season, with long days and holidays.' },
  { w: 'AUTUMN', clue: 'The season when leaves turn gold and fall.' },
  { w: 'SPRING', clue: 'The season when flowers bloom and birds return.' },
  { w: 'CIRCUS', clue: 'Big top tent with clowns, acrobats, and lions.' },
  { w: 'MIRROR', clue: 'It shows your reflection when you look into it.' },
  { w: 'WINDOW', clue: 'Glass opening in a wall that lets in light.' },
  { w: 'PILLOW', clue: 'Soft cushion you rest your head on at night.' },
  { w: 'BLANKET', clue: 'Thick cover that keeps you warm in bed.' },
  { w: 'KITTEN', clue: 'A baby cat, small, fluffy, and full of mischief.' },
  { w: 'PENGUIN', clue: 'Flightless bird that waddles on ice in the south.' },
  { w: 'VOLCANO', clue: 'Mountain that can erupt with lava and ash.' },
  { w: 'DESERT', clue: 'Dry sandy land where cacti survive and rain rarely falls.' },
  { w: 'FOREST', clue: 'A large area thick with trees and wild animals.' },
  { w: 'ISLAND', clue: 'Land surrounded on every side by water.' },
  { w: 'LETTER', clue: 'You write it, seal it, and post it to a friend.' },
  { w: 'NUMBER', clue: 'You count with it; seven is one.' },

  // ---- 7 letters: the Thief's favourites ----
  { w: 'COMPUTER', clue: 'Machine that runs programs and remembers your files.' },
  { w: 'TELESCOPE', clue: 'You point it at the sky to see distant stars.' },
  { w: 'RAINBOW', clue: 'Arch of colours that appears after rain in sunlight.' },
  { w: 'BUTTERFLY', clue: 'Insect with coloured wings that was once a caterpillar.' },
  { w: 'SUNFLOWER', clue: 'Tall yellow flower that turns to follow the sun.' },
  { w: 'STRAWBERRY', clue: 'Red heart-shaped berry with seeds on the outside.' },
  { w: 'CHOCOLATE', clue: 'Sweet brown treat made from cocoa beans.' },
  { w: 'ADVENTURE', clue: 'An exciting journey full of risks and surprises.' },
  { w: 'TREASURE', clue: 'Gold and jewels buried or hidden by pirates.' },
  { w: 'MYSTERY', clue: 'A puzzle nobody can explain yet; a detective solves it.' },
  { w: 'FIREWORKS', clue: 'They burst in the night sky in showers of colour.' },
  { w: 'MOUNTAIN', clue: 'Tall rocky peak that climbers dream of reaching.' },
  { w: 'LIBRARY', clue: 'Quiet building full of books you may borrow.' },
  { w: 'TEACHER', clue: 'They explain, ask questions, and grade your homework.' },
  { w: 'DOCTOR', clue: 'They listen to your heartbeat and make you well.' },
  { w: 'AIRPLANE', clue: 'It carries passengers through the sky with wings.' },
  { w: 'ELEPHANT', clue: 'Huge grey animal with a trunk and big ears.' },
  { w: 'CROCODILE', clue: 'Armoured river reptile with a long snout and many teeth.' },
  { w: 'KANGAROO', clue: 'Australian jumper that carries its baby in a pouch.' },
  { w: 'OCTOPUS', clue: 'Sea creature with eight arms and three hearts.' },
  { w: 'LIGHTHOUSE', clue: 'Tall tower whose beam warns ships away from rocks.' },
  { w: 'WATERFALL', clue: 'A river that suddenly drops off a cliff.' },
  { w: 'SNOWFLAKE', clue: 'No two of these frozen crystals are ever alike.' },
  { w: 'MOONLIGHT', clue: 'The pale glow the moon lends to a dark night.' },
  { w: 'STARFISH', clue: 'Five-armed sea creature that is not a fish at all.' },
  { w: 'BACKPACK', clue: 'Bag you carry on both shoulders to school or a hike.' },
  { w: 'PLAYGROUND', clue: 'Place with swings and slides where children play.' },
  { w: 'BIRTHDAY', clue: 'The day you celebrate the anniversary of your birth.' },
  { w: 'HALLOWEEN', clue: 'Night of costumes, pumpkins, and trick-or-treating.' },
  { w: 'CHRISTMAS', clue: 'December holiday with a tree, gifts, and carols.' },

  // ---- 8 letters: jackpot words, big points ----
  { w: 'KEYBOARD', clue: 'You type on its rows of letter keys.' },
  { w: 'TELEPHONE', clue: 'You hold it to your ear to talk to someone far away.' },
  { w: 'BICYCLE', clue: 'Two-wheeled ride you pedal with your feet.' },
  { w: 'HELICOPTER', clue: 'Aircraft that lifts off with spinning blades.' },
  { w: 'DINOSAUR', clue: 'Giant reptile that ruled Earth long before people.' },
  { w: 'PINEAPPLE', clue: 'Spiky tropical fruit with sweet yellow flesh.' },
  { w: 'WATERMELON', clue: 'Big green fruit with red flesh and black seeds.' },
  { w: 'CINNAMON', clue: 'Warm brown spice that flavours rolls and apples.' },
  { w: 'UMBRELLA', clue: 'You open it above your head when rain falls.' },
  { w: 'TOOTHBRUSH', clue: 'You use it twice a day to clean your teeth.' },
  { w: 'BLACKBERRY', clue: 'Dark purple berry that grows on thorny bushes.' },
  { w: 'GRASSHOPPER', clue: 'Green insect that jumps high and sings in summer.' },
  { w: 'HIPPOPOTAMUS', clue: 'Huge river animal with a giant mouth.' },
  { w: 'CHAMELEON', clue: 'Lizard that changes colour to match its branch.' },
  { w: 'SCARECROW', clue: 'Straw figure standing in a field to frighten birds.' },
  { w: 'FIREFLY', clue: 'Tiny beetle whose tail glows in the summer dark.' },
  { w: 'JELLYFISH', clue: 'Soft sea creature with stinging tentacles.' },
  { w: 'SEAHORSE', clue: 'Tiny fish that swims upright and curls its tail.' },
  { w: 'SNOWMAN', clue: 'You roll it from snow and give it a carrot nose.' },
  { w: 'CAMPING', clue: 'Sleeping outdoors in a tent under the stars.' },
];

// Pick `count` words without repeating any, shortest first so the game
// warms up before the long jackpot words arrive. `seed` makes the pick
// deterministic for screenshots; without it the pick is random.
export function pickWords(seed) {
  const pool = [...WORD_BANK].sort((a, b) => a.w.length - b.w.length || a.w.localeCompare(b.w));
  let rand = Math.random;
  if (seed !== undefined && seed !== null) {
    let s = Number(seed) >>> 0 || 1;
    rand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  // Shuffle inside each length band so the order feels fresh every game
  // while the difficulty curve (short → long) stays intact.
  const bands = {};
  for (const entry of pool) {
    const len = entry.w.length;
    (bands[len] ??= []).push(entry);
  }
  const picked = [];
  for (const len of Object.keys(bands).map(Number).sort((a, b) => a - b)) {
    const band = bands[len];
    for (let i = band.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [band[i], band[j]] = [band[j], band[i]];
    }
    picked.push(...band);
  }
  return picked;
}
