/* Sample classics. Common published specs, shipped as placeholder content
   for the owner to replace with their own house specs. Measures are stored in ml. */

const SPIRITS = [
  { id: "gin", label: "Gin" },
  { id: "whiskey", label: "Whiskey" },
  { id: "rum", label: "Rum" },
  { id: "tequila", label: "Tequila" },
  { id: "mezcal", label: "Mezcal" },
  { id: "vodka", label: "Vodka" },
  { id: "brandy", label: "Brandy" },
  { id: "aquavit", label: "Aquavit" },
  { id: "aperitif", label: "Aperitif" },
];

const STYLES = [
  { id: "spirit-forward", label: "Spirit-forward" },
  { id: "sour", label: "Sour" },
  { id: "bitter", label: "Bitter" },
  { id: "bubbly", label: "Bubbly" },
  { id: "rich", label: "Rich" },
];

/* Flavours: searchable words, separate from the five Styles. `words` are what people type. */
const FLAVORS = [
  { id: "refreshing", label: "Refreshing", words: ["refreshing", "fresh", "crisp", "light", "summer", "summery", "thirst", "easy"] },
  { id: "boozy", label: "Boozy", words: ["boozy", "strong", "stiff", "spirit-forward", "spirituous", "potent", "punchy"] },
  { id: "tart", label: "Tart", words: ["tart", "sour", "acidic", "sharp", "zesty", "tangy"] },
  { id: "citrusy", label: "Citrusy", words: ["citrus", "citrusy", "lemony", "limey", "zingy"] },
  { id: "bitter", label: "Bitter", words: ["bitter", "bittersweet", "aperitivo", "aperitif"] },
  { id: "sweet", label: "Sweet", words: ["sweet", "sweeter", "sugary"] },
  { id: "herbal", label: "Herbal", words: ["herbal", "herby", "botanical", "aromatic"] },
  { id: "spiced", label: "Spiced", words: ["spicy", "spiced", "spice", "warm", "warming", "peppery"] },
  { id: "rich", label: "Rich", words: ["rich", "decadent", "dessert", "indulgent", "heavy"] },
  { id: "creamy", label: "Creamy", words: ["creamy", "frothy", "foamy", "silky", "velvety", "smooth"] },
  { id: "bubbly", label: "Bubbly", words: ["bubbly", "fizzy", "sparkling", "fizz", "spritz", "long"] },
  { id: "fruity", label: "Fruity", words: ["fruity", "fruit", "juicy"] },
  { id: "minty", label: "Minty", words: ["mint", "minty"] },
  { id: "salty", label: "Salty", words: ["salty", "salt", "savoury", "savory", "briny"] },
  { id: "dry", label: "Dry", words: ["dry", "crisp"] },
  { id: "coffee", label: "Coffee", words: ["coffee", "espresso", "caffeine", "roasty"] },
  { id: "smoky", label: "Smoky", words: ["smoky", "smokey", "smoke", "peaty"] },
];

const METHODS = [
  { id: "stirred", label: "Stirred" },
  { id: "shaken", label: "Shaken" },
  { id: "built", label: "Built" },
];

const GLASSES = [
  { id: "rocks", label: "Rocks" },
  { id: "coupe", label: "Coupe" },
  { id: "martini", label: "Martini" },
  { id: "highball", label: "Highball" },
  { id: "wine", label: "Wine" },
];

const UNITS = ["ml", "oz", "dash", "barspoon", "drop", "leaves", "pinch", "piece", "tsp", "g", "top", "rinse", "rim", "splash", "part"];

/* Where a recipe comes from: the owner's own, the sample classics, or a book collection. */
const SOURCES = [
  { id: "house", label: "House recipes" },
  { id: "classic", label: "Classic specs" },
  { id: "deathandco", label: "Death & Co" },
];

const i = (name, amount, unit = "ml") => ({ name, amount, unit });

const SAMPLE_RECIPES = [
  {
    id: "negroni", flavors: ["bitter", "boozy", "herbal", "citrusy"], name: "Negroni", spirit: "gin", styles: ["spirit-forward", "bitter"],
    method: "stirred", glass: "rocks", color: "#b8271f", art: ["orange-peel"], ice: "One large cube", garnish: "Orange peel",
    ingredients: [i("Gin", 30), i("Campari", 30), i("Sweet vermouth", 30)],
    steps: ["Add everything to a mixing glass with ice.", "Stir until well chilled, about 20 seconds.", "Strain over a large cube and express the orange peel over the top."],
  },
  {
    id: "martini", flavors: ["boozy", "dry", "herbal", "salty"], name: "Martini", spirit: "gin", styles: ["spirit-forward"],
    method: "stirred", glass: "martini", color: "#e9e6cf", art: ["olive"], ice: "None (served up)", garnish: "Lemon twist or olive",
    ingredients: [i("Gin", 60), i("Dry vermouth", 15), i("Orange bitters", 1, "dash")],
    steps: ["Add everything to a mixing glass with ice.", "Stir until very cold, 25 to 30 seconds.", "Strain into a chilled glass and garnish."],
  },
  {
    id: "old-fashioned", flavors: ["boozy", "spiced", "sweet", "rich", "bitter"], name: "Old Fashioned", spirit: "whiskey", styles: ["spirit-forward"],
    method: "stirred", glass: "rocks", color: "#c0702a", art: ["orange-peel"], ice: "One large cube", garnish: "Orange peel",
    ingredients: [i("Bourbon or rye", 60), i("Demerara syrup (2:1)", 7.5), i("Angostura bitters", 2, "dash")],
    steps: ["Add everything to a mixing glass with ice.", "Stir until chilled and slightly diluted.", "Strain over a large cube and express the orange peel."],
  },
  {
    id: "manhattan", flavors: ["boozy", "spiced", "rich", "sweet", "bitter"], name: "Manhattan", spirit: "whiskey", styles: ["spirit-forward"],
    method: "stirred", glass: "coupe", color: "#8a2c1b", art: ["cherry"], ice: "None (served up)", garnish: "Brandied cherry",
    ingredients: [i("Rye whiskey", 60), i("Sweet vermouth", 30), i("Angostura bitters", 2, "dash")],
    steps: ["Add everything to a mixing glass with ice.", "Stir until well chilled.", "Strain into a chilled coupe and drop in the cherry."],
  },
  {
    id: "daiquiri", flavors: ["refreshing", "tart", "citrusy"], name: "Daiquiri", spirit: "rum", styles: ["sour"],
    method: "shaken", glass: "coupe", color: "#e4e8c0", art: ["lime-wheel"], ice: "None (served up)", garnish: "Lime wheel (optional)",
    ingredients: [i("White rum", 60), i("Fresh lime juice", 22.5), i("Simple syrup (1:1)", 15)],
    steps: ["Add everything to a shaker with ice.", "Shake hard for 10 to 12 seconds.", "Double strain into a chilled coupe."],
  },
  {
    id: "margarita", flavors: ["tart", "citrusy", "refreshing", "salty"], name: "Margarita", spirit: "tequila", styles: ["sour"],
    method: "shaken", glass: "rocks", color: "#d9e19c", art: ["salt", "lime-wheel"], ice: "Fresh cubes", garnish: "Half salt rim, lime wheel",
    ingredients: [i("Tequila blanco", 60), i("Fresh lime juice", 30), i("Cointreau", 22.5)],
    steps: ["Salt half the rim of the glass and fill it with ice.", "Shake everything hard with ice.", "Strain over the fresh ice."],
  },
  {
    id: "whiskey-sour", flavors: ["tart", "creamy", "citrusy"], name: "Whiskey Sour", spirit: "whiskey", styles: ["sour"],
    method: "shaken", glass: "rocks", color: "#e5bd62", art: ["foam"], ice: "Fresh cubes", garnish: "Angostura drops on the foam",
    ingredients: [i("Bourbon", 60), i("Fresh lemon juice", 30), i("Simple syrup (1:1)", 22.5), i("Egg white", 1, "piece")],
    steps: ["Dry shake everything without ice to build the foam.", "Add ice and shake again until cold.", "Strain over fresh ice and dot the foam with bitters."],
  },
  {
    id: "mojito", flavors: ["refreshing", "minty", "citrusy", "bubbly"], name: "Mojito", spirit: "rum", styles: ["sour", "bubbly"],
    method: "built", glass: "highball", color: "#cfe2b0", art: ["mint"], ice: "Crushed", garnish: "Mint sprig",
    ingredients: [i("White rum", 60), i("Fresh lime juice", 22.5), i("Simple syrup (1:1)", 15), i("Mint", 8, "leaves"), i("Soda water", 30)],
    steps: ["Gently press the mint with the syrup in the glass.", "Add rum and lime, fill with crushed ice and swizzle.", "Top with soda and more crushed ice; garnish with mint."],
  },
  {
    id: "paloma", flavors: ["refreshing", "citrusy", "fruity", "salty", "bubbly"], name: "Paloma", spirit: "tequila", styles: ["sour", "bubbly"],
    method: "built", glass: "highball", color: "#f2b49c", art: ["salt"], ice: "Fresh cubes", garnish: "Grapefruit wedge, salt rim (optional)",
    ingredients: [i("Tequila blanco", 60), i("Fresh lime juice", 15), i("Salt", 1, "pinch"), i("Grapefruit soda", 120)],
    steps: ["Add tequila, lime and salt to an ice-filled glass.", "Top with grapefruit soda.", "Stir once gently and garnish."],
  },
  {
    id: "aperol-spritz", flavors: ["bubbly", "refreshing", "bitter", "fruity"], name: "Aperol Spritz", spirit: "aperitif", styles: ["bitter", "bubbly"],
    method: "built", glass: "wine", color: "#ef7424", art: ["orange-wheel"], ice: "Fresh cubes", garnish: "Orange slice",
    ingredients: [i("Prosecco", 90), i("Aperol", 60), i("Soda water", 30)],
    steps: ["Fill a wine glass with ice.", "Add prosecco, then Aperol, then soda.", "Stir once and garnish with an orange slice."],
  },
  {
    id: "last-word", flavors: ["herbal", "tart", "sweet"], name: "Last Word", spirit: "gin", styles: ["sour"],
    method: "shaken", glass: "coupe", color: "#c4d47f", art: [], ice: "None (served up)", garnish: "None",
    ingredients: [i("Gin", 22.5), i("Green Chartreuse", 22.5), i("Maraschino liqueur", 22.5), i("Fresh lime juice", 22.5)],
    steps: ["Add everything to a shaker with ice.", "Shake hard until cold.", "Double strain into a chilled coupe."],
  },
  {
    id: "espresso-martini", flavors: ["coffee", "rich", "sweet", "creamy"], name: "Espresso Martini", spirit: "vodka", styles: ["rich"],
    method: "shaken", glass: "coupe", color: "#3a2316", art: ["crema"], ice: "None (served up)", garnish: "Three coffee beans",
    ingredients: [i("Vodka", 45), i("Fresh espresso", 30), i("Coffee liqueur", 22.5), i("Simple syrup (1:1)", 7.5)],
    steps: ["Pull the espresso and let it cool slightly.", "Shake everything very hard with ice for a thick crema.", "Double strain into a chilled coupe and float the beans."],
  },
].map((r) => ({ ...r, sample: true }));

/* ---------- bottles ----------
   One entry per bottled ingredient. `look` drives the drawn bottle (generic shapes, no brand marks).
   `swaps` compare each alternative to this bottle, in the drink. Base spirits (`spirit: true`) carry no
   swaps: another gin is still gin, and a different spirit makes a different drink, which belongs in RIFFS. `scarce` flags hard-to-find bottles. */
const BOTTLES = {
  /* Sweeteners: a card for each, linking to its Prep recipe where there is one. */
  "simple-syrup": {
    title: "Simple syrup", kind: "Sweetener · sugar and water", prep: "simple-syrup",
    look: { shape: "dasher", fill: "#eee8d0", label: "#e8dcc0", cap: "#8a6a2f" },
    about: "The neutral sweetener. Equal weights of sugar and hot water, stirred until clear; 2:1 is richer.",
    swaps: [
      { name: "Demerara syrup", tag: "Richer", note: "Adds caramel and molasses. Lovely in stirred drinks." },
      { name: "Honey syrup", tag: "Floral", note: "Adds honey. Use a mild one so it doesn’t take over." },
      { name: "Agave syrup", tag: "Earthier", note: "Slightly sweeter, so use a touch less. Good with tequila and mezcal." },
      { name: "Maple syrup", tag: "Woody", note: "Toasty and rich. Best with whiskey and aged rum; use a touch less." },
    ],
  },
  "demerara-syrup": {
    title: "Demerara syrup", kind: "Sweetener · raw cane sugar", prep: "demerara-syrup",
    look: { shape: "dasher", fill: "#b3782e", label: "#e8dcc0", cap: "#8a6a2f" },
    about: "A 2:1 syrup of demerara sugar: caramel and a little molasses. The standard in an Old Fashioned.",
    swaps: [
      { name: "Brown sugar syrup", tag: "Close", note: "Light brown sugar made the same way. A bit more molasses, same weights." },
      { name: "Simple syrup", tag: "Cleaner", note: "Same sweetness with none of the caramel. Use rich 2:1 if the recipe is stirred." },
      { name: "Maple syrup", tag: "Woody", note: "Toasty and rich, excellent with whiskey. Use a touch less." },
      { name: "Agave syrup", tag: "Earthier", note: "A little sweeter and earthy; use a touch less." },
    ],
  },
  "honey-syrup": {
    title: "Honey syrup", kind: "Sweetener · honey and water", prep: "honey-syrup",
    look: { shape: "dasher", fill: "#e8b02a", label: "#e8dcc0", cap: "#8a6a2f" },
    about: "Honey thinned with hot water so it mixes cold. Floral, rounder than sugar.",
    swaps: [
      { name: "Simple syrup", tag: "Plainer", note: "Same sweetness without the honey." },
      { name: "Agave syrup", tag: "Earthier", note: "Similar body, less floral." },
      { name: "Maple syrup", tag: "Woody", note: "Deeper and toasty. Best with whiskey and aged rum." },
    ],
  },
  "agave-syrup": {
    title: "Agave syrup", kind: "Sweetener · agave nectar",
    look: { shape: "dasher", fill: "#d8a83a", label: "#e8dcc0", cap: "#8a6a2f" },
    about: "Bought, not made: agave nectar, often cut 1:1 with water. Sweeter than sugar, a little earthy.",
    swaps: [
      { name: "Simple syrup", tag: "Plainer", note: "Same job without the agave note. Use a little more." },
      { name: "Honey syrup", tag: "Floral", note: "Floral instead of earthy." },
      { name: "Maple syrup", tag: "Woody", note: "Works well with aged tequila." },
    ],
  },
  "maple-syrup": {
    title: "Maple syrup", kind: "Sweetener · bought",
    look: { shape: "dasher", fill: "#9a5a1f", label: "#e8dcc0", cap: "#5b3a1a" },
    about: "Pure maple syrup, not pancake syrup. Woody and toasty; use a touch less than simple syrup.",
    swaps: [
      { name: "Demerara syrup", tag: "Close", note: "Caramel instead of wood; the closest swap." },
      { name: "Brown sugar syrup", tag: "Close", note: "Light brown sugar, 2:1 with hot water." },
      { name: "Simple syrup", tag: "Plainer", note: "Cleaner and lighter, with none of the maple." },
    ],
  },
  "london-dry-gin": {
    spirit: true, title: "London dry gin", kind: "Gin",
    look: { shape: "tall", fill: "#dfe8ea", label: "#1f4e79", cap: "#8a1c1c" },
    about: "Juniper first, then citrus peel and dry spice. No sugar.",
    examples: ["Beefeater", "Tanqueray", "Sipsmith"],
  },
  campari: {
    title: "Campari", kind: "Red bitter aperitivo",
    look: { shape: "tall", fill: "#c0191c", label: "#f1ece0", cap: "#e9e4d8" },
    about: "Bitter orange peel and gentian, with a lot of sugar holding it up.",
    swaps: [
      { name: "Select Aperitivo", tag: "Softer", note: "Venetian red bitter. Less bitter, more rhubarb and vanilla." },
      { name: "Contratto Bitter", tag: "Drier", note: "Less sugary, more gentian and bitter orange. A leaner Negroni." },
      { name: "Aperol", tag: "Much lighter", note: "Sweeter, orange-forward, half the bitterness. Makes a far softer drink." },
    ],
  },
  "sweet-vermouth": {
    title: "Sweet vermouth", kind: "Fortified wine · keep in the fridge",
    look: { shape: "wine", fill: "#5e1f10", label: "#ece1c6", cap: "#b08a3a" },
    about: "Red-style vermouth: dried fruit, vanilla, bitter herbs. Fades within a month or two once open.",
    examples: ["Cocchi Vermouth di Torino", "Martini & Rossi Rosso"],
    swaps: [
      { name: "Carpano Antica Formula", tag: "Richer", note: "Heavy vanilla and cocoa. Can take over a Negroni; lovely in a Manhattan." },
      { name: "Punt e Mes", tag: "More bitter", note: "Quinine edge, less sweetness. A drier, more bitter drink." },
    ],
  },
  "dry-vermouth": {
    title: "Dry vermouth", kind: "Fortified wine · keep in the fridge",
    look: { shape: "wine", fill: "#e3dfbf", label: "#2d4a3a", cap: "#c9c3a4" },
    about: "Pale, dry and herbal: white flowers, citrus, a saline edge.",
    examples: ["Dolin Dry", "Noilly Prat Original Dry"],
    swaps: [
      { name: "Blanc vermouth", tag: "Sweeter", note: "Vanilla and flowers, softer. A rounder, less bone-dry Martini." },
      { name: "Lillet Blanc", tag: "Fruitier", note: "Honeyed, orange and quinine. Points the drink toward a Vesper." },
    ],
  },
  "orange-bitters": {
    title: "Orange bitters", kind: "Bitters",
    look: { shape: "dasher", fill: "#c7661a", label: "#f3e9cf", cap: "#2b2b2b" },
    about: "Dried orange peel and spice. Seasons the drink rather than flavouring it.",
    examples: ["Regans’ Orange Bitters No. 6", "Angostura Orange"],
    swaps: [
      { name: "Angostura aromatic", tag: "Warmer", note: "Clove and cinnamon instead of orange. Darker, spicier finish." },
    ],
  },
  angostura: {
    title: "Angostura bitters", kind: "Aromatic bitters",
    look: { shape: "dasher", fill: "#4d170e", label: "#f2ead2", cap: "#e8c53a", wrap: true },
    about: "Clove, cinnamon and gentian. The default dash in stirred drinks.",
    swaps: [
      { name: "Peychaud’s", tag: "Lighter", note: "Anise and cherry, less spice. Brighter and a little floral." },
      { name: "Orange bitters", tag: "Brighter", note: "Citrus instead of warm spice. A fresher, lighter drink." },
    ],
  },
  bourbon: {
    spirit: true, title: "Bourbon", kind: "American whiskey",
    look: { shape: "whiskey", fill: "#b45f1c", label: "#efe6d2", cap: "#1c1c1c" },
    about: "Corn-led: caramel, vanilla, baking spice. Rounder and sweeter than rye.",
    examples: ["Buffalo Trace", "Wild Turkey 101", "Maker’s Mark"],
  },
  rye: {
    spirit: true, title: "Rye whiskey", kind: "American whiskey",
    look: { shape: "whiskey", fill: "#a8521c", label: "#e6dcc6", cap: "#6b1a14" },
    about: "Spicy and dry: pepper, clove, a herbal edge. The classic Manhattan whiskey.",
    examples: ["Rittenhouse", "Wild Turkey Rye", "Old Overholt"],
  },
  "white-rum": {
    spirit: true, title: "White rum", kind: "Rum",
    look: { shape: "tall", fill: "#e6ebe6", label: "#d7a531", cap: "#2b2b2b" },
    about: "Light and clean, a little grassy and sweet. Lightly aged, then filtered.",
    examples: ["Plantation 3 Stars", "Havana Club 3 Años", "Bacardí Carta Blanca"],
  },
  "tequila-blanco": {
    spirit: true, title: "Tequila blanco", kind: "Tequila · 100% agave only",
    look: { shape: "tall", fill: "#e4ebe4", label: "#2e6b4f", cap: "#c9b48a" },
    about: "Unaged: cooked agave, white pepper, citrus. Check the label says 100% agave.",
    examples: ["Olmeca Altos", "El Tesoro", "Fortaleza"],
  },
  cointreau: {
    title: "Cointreau", kind: "Orange liqueur (triple sec)",
    look: { shape: "square", fill: "#cf7f22", label: "#b2271e", cap: "#2b2b2b" },
    about: "Clean, dry orange peel at full strength. Sweetens the sour and adds body.",
    swaps: [
      { name: "Dry curaçao", tag: "Richer", note: "Bittersweet orange on a brandy base (Pierre Ferrand). Darker and rounder." },
      { name: "Grand Marnier", tag: "Heavier", note: "Cognac and orange, sweeter and oakier. A Cadillac-style Margarita." },
      { name: "Agave syrup", tag: "No orange", note: "Skip the liqueur and use ½ oz agave syrup (1:1). That makes it a Tommy’s Margarita." },
    ],
  },
  prosecco: {
    title: "Prosecco", kind: "Sparkling wine · Brut or Extra Dry",
    look: { shape: "sparkling", fill: "#7d8f4e", label: "#f2ead2", cap: "#c9a64a" },
    about: "Fruity, light Italian sparkling wine: pear, apple, white flowers.",
    swaps: [
      { name: "Cava", tag: "Drier", note: "More mineral, less fruit. A crisper spritz." },
      { name: "Crémant or Champagne", tag: "Sharper", note: "Toasty, finer bubbles, more acid. Pricier for a long drink." },
    ],
  },
  aperol: {
    title: "Aperol", kind: "Orange aperitivo",
    look: { shape: "tall", fill: "#ef6c1d", label: "#f2e8d6", cap: "#e0d4bd" },
    about: "Bitter orange and rhubarb, gentle and sweet. About half Campari’s strength.",
    swaps: [
      { name: "Select Aperitivo", tag: "More bitter", note: "Deeper red, rhubarb and juniper. The Venetian spritz." },
      { name: "Campari", tag: "Much more bitter", note: "Stronger and drier. A Campari Spritz is its own, grown-up drink." },
    ],
  },
  "green-chartreuse": {
    title: "Green Chartreuse", kind: "Herbal liqueur", scarce: true,
    look: { shape: "squat", fill: "#7ea734", label: "#f3ecd5", cap: "#2b2b2b" },
    about: "Intensely herbal, minty and strong, with real sweetness. Allocated and often hard to find.",
    swaps: [
      { name: "Génépy", tag: "Drier", note: "Alpine wormwood and chamomile, lighter and less sweet. The easiest find." },
      { name: "Strega", tag: "Sweeter", note: "Saffron, mint and vanilla, golden. Ease the maraschino back a little." },
      { name: "Yellow Chartreuse", tag: "Softer", note: "Honeyed and lower proof. Same scarcity problem." },
    ],
  },
  "yellow-chartreuse": {
    title: "Yellow Chartreuse", kind: "Herbal liqueur", scarce: true,
    look: { shape: "squat", fill: "#e2b43a", label: "#f3ecd5", cap: "#2b2b2b" },
    about: "Honey, saffron and soft herbs. Sweeter and gentler than Green Chartreuse, and also allocated, so often hard to find.",
    swaps: [
      { name: "Strega", tag: "Closest", note: "Golden, with saffron, mint and vanilla. A little sweeter, so it swaps in at the same measure." },
      { name: "Bénédictine", tag: "Rounder", note: "Honeyed and warmly spiced, less herbal. Easy to find and lovely with smoke and Aperol." },
      { name: "Génépy", tag: "Drier", note: "Alpine wormwood and chamomile, much less sweet. Add 1 tsp of honey syrup to balance." },
      { name: "Green Chartreuse", tag: "Stronger", note: "Sharper, more herbal and higher proof. Use two-thirds the amount, plus a little honey syrup. Same scarcity problem." },
    ],
  },
  maraschino: {
    title: "Maraschino liqueur", kind: "Cherry liqueur",
    look: { shape: "tall", fill: "#e9ece6", label: "#7a1520", cap: "#7a1520", wrap: true },
    about: "Funky, nutty cherry-pit and flowers. Not the red syrup from a cherry jar.",
    examples: ["Luxardo Maraschino", "Maraska"],
    swaps: [
      { name: "Kirsch", tag: "Much drier", note: "Unsweetened cherry brandy. Add a barspoon of syrup to balance." },
    ],
  },
  vodka: {
    spirit: true, title: "Vodka", kind: "Neutral spirit",
    look: { shape: "tall", fill: "#e8eef2", label: "#2b3b52", cap: "#c4c9cc" },
    about: "Neutral; texture matters more than flavour. Any clean mid-shelf bottle works.",
    examples: ["Ketel One", "Absolut", "Belvedere"],
  },
  "coffee-liqueur": {
    title: "Coffee liqueur", kind: "Liqueur",
    look: { shape: "square", fill: "#2a1a12", label: "#e9d9b4", cap: "#c9b48a" },
    about: "Sweet roasted coffee and vanilla.",
    examples: ["Kahlúa", "Tia Maria"],
    swaps: [
      { name: "Cold brew liqueur", tag: "Less sweet", note: "More coffee, less sugar (Mr Black). Bump the syrup up a little." },
    ],
  },
  "grapefruit-soda": {
    title: "Grapefruit soda", kind: "Soda",
    look: { shape: "soda", fill: "#f0b49a", label: "#2f7d4f", cap: "#d8d8d8" },
    about: "Bittersweet grapefruit soda. Pick one made with real juice.",
    examples: ["Jarritos Toronja", "Fever-Tree Pink Grapefruit", "Squirt"],
    swaps: [
      { name: "Fresh grapefruit + soda", tag: "Fresher", note: "2 oz pink grapefruit juice, ¼ oz syrup, top with soda. Brighter and less sweet." },
    ],
  },
};

/* Ingredient name (lower case) → bottle id. User recipes that use the same names pick these up too. */
const INGREDIENT_BOTTLE = {
  "gin": "london-dry-gin", "london dry gin": "london-dry-gin",
  "campari": "campari",
  "sweet vermouth": "sweet-vermouth",
  "dry vermouth": "dry-vermouth",
  "orange bitters": "orange-bitters",
  "angostura bitters": "angostura", "angostura": "angostura",
  "bourbon": "bourbon", "bourbon or rye": "bourbon",
  "rye whiskey": "rye", "rye": "rye",
  "white rum": "white-rum",
  "tequila blanco": "tequila-blanco", "tequila": "tequila-blanco",
  "cointreau": "cointreau", "triple sec": "cointreau",
  "prosecco": "prosecco",
  "aperol": "aperol",
  "green chartreuse": "green-chartreuse",
  "yellow chartreuse": "yellow-chartreuse",
  "maraschino liqueur": "maraschino", "maraschino": "maraschino",
  "vodka": "vodka",
  "coffee liqueur": "coffee-liqueur",
  "grapefruit soda": "grapefruit-soda",
};

/* Riffs: named drinks one change away from the spec. An empty `from` means an addition. */
/* House recipes that are riffs on another drink on the site: riff id -> parent id.
   Riffs stay out of the main list but show up in search and on the parent's page.
   Kept here, not in published.js, so publishing from admin never wipes it.
   (Death & Co riffs carry their own `riffOf` in js/deathandco.js.) */
const RIFF_OF = {
  "hemingway-daiquiri": "daiquiri",
  "nuclear-daiquiri": "daiquiri",
  "montana": "daiquiri",
  "black-manhattan": "manhattan",
  "matcha-old-fashioned": "old-fashioned",
  "naked-and-famous": "last-word",
  "closing-argument": "last-word",
  "enzoni": "negroni",
  "white-negroni-sour": "dc-white-negroni",
  "ferrarita": "margarita",
  "gimlet-highball": "dc-gimlet",
  "quick-and-dirty-gimlet": "dc-gimlet",
  "mezcal-rickey": "dc-gin-rickey",
  "bushwick": "dc-brooklyn",
  "all-in": "dc-boulevardier",
  "bitter-mai-tai": "dc-mai-tai",
  "necromancer": "dc-corpse-reviver-2",
  "pamplemousse-75": "dc-french-75",
};

const RIFFS = {
  negroni: [
    { name: "Boulevardier", from: "Gin", to: "Bourbon or rye", note: "Warmer and rounder. Many bars run the whiskey a little heavier, at 1½ oz." },
    { name: "Negroni Sbagliato", from: "Gin", to: "Prosecco", note: "Lighter, fizzy and lower in alcohol. Built in the glass." },
    { name: "Mezcal Negroni", from: "Gin", to: "Mezcal", note: "Smoke against the bitter orange." },
  ],
  martini: [
    { name: "Vodka Martini", from: "Gin", to: "Vodka", note: "Cleaner and softer; the vermouth shows more." },
    { name: "Gibson", from: "Olive", to: "Cocktail onion", note: "Same drink, savoury pickled garnish." },
    { name: "50/50 Martini", from: "2 oz / ½ oz", to: "Equal gin and vermouth", note: "Lower in alcohol and more aromatic." },
  ],
  "old-fashioned": [
    { name: "Oaxaca Old Fashioned", from: "Whiskey", to: "Reposado tequila + mezcal", note: "Agave syrup instead of demerara. Smoky, earthy, still spirit-forward." },
    { name: "Rum Old Fashioned", from: "Whiskey", to: "Aged rum", note: "Toffee and vanilla. Try orange bitters alongside the Angostura." },
    { name: "Brandy Old Fashioned", from: "Whiskey", to: "Brandy", note: "Fruitier. The Wisconsin style muddles fruit and tops with soda." },
  ],
  manhattan: [
    { name: "Rob Roy", from: "Rye", to: "Blended Scotch", note: "Malty and a little smoky, softer spice." },
    { name: "Perfect Manhattan", from: "Sweet vermouth", to: "Half sweet, half dry", note: "Drier and brighter, less syrupy." },
    { name: "Black Manhattan", from: "Sweet vermouth", to: "Averna", note: "Darker and more bitter: cola, orange and herbs." },
  ],
  daiquiri: [
    { name: "Hemingway Daiquiri", from: "Simple syrup", to: "Maraschino + grapefruit", note: "Drier and sharper, with a cherry-pit edge." },
  ],
  margarita: [
    { name: "Tommy’s Margarita", from: "Cointreau", to: "Agave syrup", note: "½ oz agave syrup, no orange. Cleaner and more agave-forward; usually no salt." },
    { name: "Mezcal Margarita", from: "Tequila", to: "Mezcal", note: "Smoky. Half and half with tequila is a good start." },
    { name: "Spicy Margarita", from: "", to: "Muddled jalapeño", note: "Two or three slices in the shaker. Double strain the seeds out." },
  ],
  "whiskey-sour": [
    { name: "New York Sour", from: "", to: "Red wine float", note: "Pour ½ oz dry red over a spoon on top. Tannic and fruity." },
    { name: "Gold Rush", from: "Syrup + egg white", to: "Honey syrup", note: "No foam, richer honey sweetness. Served over a large cube." },
  ],
  mojito: [
    { name: "Old Cuban", from: "Soda water", to: "Champagne", note: "With aged rum and Angostura, served up in a coupe. Drier and more elegant." },
  ],
  paloma: [
    { name: "Mezcal Paloma", from: "Tequila", to: "Mezcal", note: "Smoke and grapefruit get on very well." },
  ],
  "aperol-spritz": [
    { name: "Campari Spritz", from: "Aperol", to: "Campari", note: "More bitter and stronger. Drier, more grown-up." },
    { name: "Hugo", from: "Aperol", to: "Elderflower liqueur + mint", note: "Floral and fresh instead of bitter." },
  ],
  "last-word": [
    { name: "Final Ward", from: "Gin and lime", to: "Rye and lemon", note: "Spicier and a little rounder, same equal-parts build." },
    { name: "Naked and Famous", from: "Gin, Chartreuse, maraschino", to: "Mezcal, Yellow Chartreuse, Aperol", note: "Equal parts with lime. Smoky, bittersweet, and no Green Chartreuse needed." },
  ],
  "espresso-martini": [
    { name: "Cold brew Espresso Martini", from: "Fresh espresso", to: "Cold brew concentrate", note: "Smoother, with a thinner crema. Much easier for a crowd." },
    { name: "Rum Espresso Martini", from: "Vodka", to: "Aged rum", note: "Toffee and vanilla under the coffee. A dessert-leaning drink." },
    { name: "Tequila Espresso Martini", from: "Vodka", to: "Reposado tequila", note: "Agave and light oak against the roast." },
    { name: "Carajillo", from: "Vodka + coffee liqueur", to: "Licor 43", note: "Vanilla-citrus liqueur shaken with espresso, served on ice." },
  ],
};
