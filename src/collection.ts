export const brand = 'Chamrosh Gallery';
export const brandFa = 'چمروش';

export type Work = { title:string, alt:string, caption?:string };
export type Show = {
  slug:string, title:string, theme:string, focus:string, cover:string, series:string,
  /** Colour taken from the show's own artwork, and the text colour that reads on it. */
  colour:string, on:string,
  note:string, story:string, museum:string[], plates:Work[], coverAlt:string
};

export const shows:Show[] = [
  {
    slug:'the-weight-of-nothing', title:'The Weight of Nothing', theme:'Sculpture that contradicts what it is made of', focus:'Sculpture',
    cover:'weight', series:'weight', colour:'#43525f', on:'#ffffff', museum:[],
    coverAlt:'A pale stone feather several metres tall, balanced on its tip beside a grey sea, with one person looking up at it',
    note:'A marble pillow appears soft enough to sleep on. A feather the height of a house stands on its tip by the shore.',
    story:'In each of these imagined sculptures, you recognise the material just before the object contradicts what it should weigh. The study asks what a sculptor could do with that moment of doubt.',
    plates:[
      {title:'Soft Stone', alt:'A creased marble pillow hovering above the floor of a sunlit hall', caption:'The dent in the middle suggests someone has just got up.'},
      {title:'A Way Through', alt:'A bronze figure striding out of a glass block on a desert plain', caption:'Half of him is still inside. The shadow has already left.'},
      {title:'A Draught in Stone', alt:'A marble curtain lifting from a brass rail in a vaulted room', caption:'Someone has left a window open for several hundred years.'},
      {title:'Return Flight', alt:'A bronze staircase that loops over and joins its own first step', caption:'Climb for as long as you like. You arrive where you started.'},
      {title:'The First Crack', alt:'A huge cracked egg floating above a pink desert at dusk', caption:'Whatever is inside has decided to wait until dark.'},
      {title:'Between the Sheets', alt:'A standing woman made of stacked green glass, lit from one side', caption:'From the front she is a figure. From the side she is a stack of glass.'}
    ]
  },
  {
    slug:'gardens-of-memory', title:'Gardens of Memory', theme:'Persia, India and the imagined landscape', focus:'Painting and manuscript art',
    cover:'garden', series:'garden', colour:'#1f5a4c', on:'#ffffff', museum:['m38009','m446580','m452168'],
    coverAlt:'Two deer by a flowering tree and a winding stream, with a turquoise pavilion in the hills',
    note:'An orchard can be a private refuge, a place to hold court or a landscape imagined from a great distance. What does a painter let us see beyond the garden wall?',
    story:'Begin at the edges of these paintings. A cropped terrace, the line of a carpet or a gap between trees sets out a route for the eye. Moving from Tabriz to the Punjab Hills, this proposed exhibition pairs intimate gatherings with scenes of royal ceremony.',
    plates:[
      {title:'The Water Between', alt:'A blue channel cuts through a walled garden towards a lit pavilion at dusk', caption:'At dusk, the last path through the garden is the one made of water.'},
      {title:'The Heron’s Hour', alt:'A seated woman in profile looks across a lotus pond towards a white heron', caption:'A small movement on the water is enough to hold an entire court at bay.'},
      {title:'The Orchard Above', alt:'Winged figures gather around a flowering tree against deep blue and gold clouds', caption:'A tree takes root in the night sky. Its falling petals could be mistaken for stars.'},
      {title:'A Thread of Indigo', alt:'Camels cross a rocky landscape beneath a distant walled settlement', caption:'From high above, the caravan is a line of stitches drawing one ridge towards the next.'},
      {title:'A Measure of Water', alt:'Musicians and dancers share a tiled courtyard with a pool', caption:'The dancers break the symmetry of the courtyard for the length of a song.'},
      {title:'The Simurgh’s Shadow', alt:'A great bird with streaming feathers flies above animals and flowering trees', caption:'Every creature occupies its own patch of ground. Only the Simurgh can see the garden whole.'}
    ]
  },
  {
    slug:'bodies-in-translation', title:'Bodies in Translation', theme:'What a still image can hold of a performance', focus:'Dance and photography',
    cover:'bodies', series:'bodies', colour:'#9c1c28', on:'#ffffff', museum:[],
    coverAlt:'A dancer in red leaping across a concrete courtyard, trailing a long red cloth',
    note:'Red cloth extends the arc of a leap. A turning body leaves a trace in the dark.',
    story:'A performance is over as soon as it happens. These studies look for the part a photograph can keep: a line of cloth, a handful of dust, two people leaning until neither could stand alone.',
    plates:[
      {title:'A Body Keeps Time', alt:'A dancer reaching upwards, with earlier positions of the same movement fading behind', caption:'Read it from left to right and you can count the beats.'},
      {title:'The Eye of the Cloth', alt:'An aerial dancer curled inside a hoop, circled by pale fabric', caption:'The hoop is still. Everything around it is turning.'},
      {title:'Counterweight', alt:'Two dancers, one in black and one in white, leaning apart with joined hands', caption:'If either of them lets go, both of them fall.'},
      {title:'Flight of Iron', alt:'A dancer in a rust-coloured suit stretched across a steel stairwell', caption:'The building was made for walking down. He has other ideas.'},
      {title:'Trace Element', alt:'A dancer sweeping an arc of white powder through the dark', caption:'For half a second the gesture has a body of its own.'},
      {title:'The Black Tide', alt:'An aerial dancer hanging in black silk against a warm amber wall', caption:'The silk arrives a moment after she does.'}
    ]
  },
  {
    slug:'the-geometry-of-silence', title:'The Geometry of Silence', theme:'Abstraction, repetition and the architecture of form', focus:'Ceramics and abstraction',
    cover:'geometry', series:'silence', colour:'#dd9a34', on:'#111111', museum:['m450436'],
    coverAlt:'Vermilion disc and a cream arch above a fan of fine lines on textured blue and ochre planes',
    note:'What happens to a pattern when we see just one piece of it? A single star from a tiled wall gives this exhibition its starting point.',
    story:'Look first at the rim of the tile and imagine the missing neighbours. Then turn to the paintings, where an arch, a stair or a border has been lifted out of the building it belonged to and left to stand on its own.',
    plates:[
      {title:'An Arch Learns to Lean', alt:'Coloured slabs interrupt a sequence of arches', caption:'Remove the columns and an arch starts to read as a gesture.'},
      {title:'Once a Border', alt:'Fragments of a red, blue and ivory carpet pattern float on ochre', caption:'The carpet comes apart at its edges. A border becomes a motif in its own right.'},
      {title:'The Missing Neighbour', alt:'A blue lattice of ochre and rust stars fades into ivory, leaving a single red diamond', caption:'Where the grid dissolves, the eye continues drawing it.'},
      {title:'A Narrow Interval', alt:'Rust, plum and midnight-blue arches meet a pale strip of worn plaster', caption:'One fine line of light runs along the foot of the wall, tying the doorways together.'},
      {title:'Four Bodies', alt:'Overlapping circles of gold, blue, red and ivory intersect a row of fine parallel lines', caption:'Each circle appears to follow a different clock. The lines briefly bring them into time.'},
      {title:'Noon, Reduced', alt:'A deep blue diagonal shadow cuts across pale architectural steps', caption:'The courtyard has almost disappeared. Its sharpest edge belongs to the sun.'}
    ]
  },
  {
    slug:'traces-of-elsewhere', title:'Traces of Elsewhere', theme:'Identity, displacement and the landscapes we carry', focus:'Photography',
    cover:'traces', series:'traces', colour:'#a5502a', on:'#ffffff', museum:[],
    coverAlt:'A white curtain lifts through an open window overlooking a coastal town',
    note:'Sometimes the strongest memory of a place is a movement. A curtain lifts, a train slows or a figure shifts at the edge of a roof.',
    story:'This study for a photography exhibition follows people who are between places, and the rooms they have just left. Nothing here explains where anyone is going. Each picture offers a different way of remembering where they were.',
    plates:[
      {title:'Salt Line', alt:'A faded coastal house stands on an empty stretch of shore', caption:'Salt has worked its way into the paint. The house has begun to take on the colour of the sea.'},
      {title:'Between Services', alt:'A solitary traveller walks along a wet platform as a train approaches at blue hour', caption:'For a few minutes the traveller has an address between two cities.'},
      {title:'The Last Glass of Tea', alt:'Light falls through lace onto a patterned carpet in an empty Tehran sitting room', caption:'The tea is still on the table. The room offers no other clue to the length of the absence.'},
      {title:'A Second Exposure', alt:'An old photograph of two people rests on a sunlit windowsill', caption:'The window lends a new landscape to a small photograph each morning.'},
      {title:'The City from One Roof', alt:'A lone figure looks out across rooftops towards distant mountains', caption:'The mountains would be easy to draw from memory. It is the nearest street that keeps changing.'},
      {title:'What Was Packed', alt:'A worn leather suitcase sits in a patch of sun beside a doorway', caption:'The closed case leaves the direction of travel undecided.'}
    ]
  }
];

/** Public-domain works from The Metropolitan Museum of Art, used as references only. */
export const museum:Record<string,Work & {credit:string}> = {
  m38009:{title:'Raja Balwant Singh’s Vision of Krishna and Radha', credit:'Attributed to Nainsukh, c. 1745–50', alt:'A ruler and a divine couple on either side of a terrace in the Punjab Hills'},
  m446580:{title:'Prince Dara Shiku and Companions Resting', credit:'Attributed to India, 19th century', alt:'A gathering in a landscape, in ink, opaque watercolour and gold on paper'},
  m452168:{title:'The Coronation of the Infant Shapur II', credit:'Attributed to Muzaffar ’Ali, c. 1525–30', alt:'A Persian court gathered around an infant in a page from the Shahnama of Shah Tahmasp'},
  m450436:{title:'Star-Shaped Tile', credit:'Iran, probably Kashan, 13th–14th century', alt:'Eight-pointed ceramic star with blue, turquoise and lustre decoration'}
};
export const museumUrl = (k:string)=>'https://www.metmuseum.org/art/collection/search/'+k.slice(1);
