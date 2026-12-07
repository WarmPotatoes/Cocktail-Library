/* My bar: what you own → what you can make, plus the content that goes with it:
   mixer and bubbly swaps, "easy drink" rules, look-alike drink notes and prep swaps.
   Loads after data.js and barcatalog.js. */

/* ---------- ingredient name → key ----------
   A recipe ingredient is turned into a key (or a list of keys, any one of which will do).
   `null` means a staple we assume you have (ice, sugar, eggs, fresh mint, citrus fruit). */
const KEY_RULES = [
  [/cherry heering|cherry liqueur/, "cherry-liqueur"], [/demerara rum/, "rum"], [/cognac/, "cognac"], [/apple brandy/, "apple-brandy"],
  [/^(ice|water|salt|sugar(?! syrup| snap)( cube)?|cherr(y|ies)|raspberries|cocktail onion|olive)s?\b/, null],
  // Fresh things are no longer assumed: you add them to your bar like a bottle.
  [/^(whole )?eggs?( (whites?|yolks?))?$/, "egg"], [/^mint( (leaves|leaf|sprigs?))?$/, "mint"],
  [/^limes?( (wedges?|wheels?|coins?|twists?|peels?|slices?|shells?|halves|half))?$/, "lime"],
  [/^lemons?( (wedges?|wheels?|coins?|twists?|peels?|slices?|halves|half))?$|^lemon coin with a bit of pith$/, "lemon"],
  [/^(long )?(blood )?oranges?( (wedges?|wheels?|coins?|twists?|peels?|slices?|crescents?|halves|half))?$/, "orange"],
  [/^grapefruits?( (wedges?|wheels?|coins?|twists?|peels?|slices?))?$/, "grapefruit"],
  [/bourbon or rye/, ["bourbon", "rye"]],
  [/yellow chartreuse/, "yellow-chartreuse"], [/green chartreuse|chartreuse/, "green-chartreuse"],
  [/g[eé]n[eé]py/, "genepy"], [/b[eé]n[eé]dictine/, "benedictine"],
  [/maraschino/, "maraschino"], [/elderflower|st[- ]germain/, "elderflower-liqueur"],
  [/coffee liqueur|kahl[uú]a|tia maria/, "coffee-liqueur"], [/amaretto/, "amaretto"],
  [/cr[eè]me de cacao/, "creme-de-cacao"], [/cr[eè]me de menthe|mint liqueur|get 27/, "creme-de-menthe"],
  [/violette/, "creme-de-violette"], [/cassis/, "creme-de-cassis"], [/peach (liqueur|schnapps)/, "peach-liqueur"], [/falernum/, "falernum"],
  [/cointreau|triple sec|cura[cç]ao|grand marnier|orange liqueur/, "orange-liqueur"],
  [/montenegro/, "amaro-montenegro"], [/nonino/, "amaro-nonino"], [/averna/, "averna"], [/cynar/, "cynar"], [/fernet/, "fernet"],
  [/\bamaro\b/, "amaro"], [/campari/, "campari"], [/aperol/, "aperol"], [/select aperitivo/, "select-aperitivo"],
  [/sweet vermouth|rosso|vermouth rosso/, "sweet-vermouth"], [/dry vermouth/, "dry-vermouth"], [/blanc vermouth|bianco/, "blanc-vermouth"], [/lillet/, "lillet-blanc"],
  [/champagne|prosecco|cava\b|sparkling wine|cr[eé]mant/, "sparkling-wine"],
  [/peychaud/, "peychauds"], [/orange bitters/, "orange-bitters"], [/angostura/, "angostura"], [/bitters/, "aromatic-bitters"],
  [/absinthe|pastis|herbsaint|ricard/, "absinthe"],
  [/simple syrup|sugar syrup|rich syrup|cane syrup|gum syrup|gomme/, "simple-syrup"], [/demerara|brown sugar syrup|turbinado/, "demerara-syrup"], [/honey syrup/, "honey-syrup"], [/agave (syrup|nectar)/, "agave-syrup"],
  [/maple syrup/, "maple-syrup"],
  [/grenadine/, "grenadine"], [/orgeat/, "orgeat"], [/raspberry syrup/, "raspberry-syrup"], [/ginger syrup/, "ginger-syrup"],
  [/lime juice/, "lime-juice"], [/lemon juice/, "lemon-juice"], [/orange juice/, "orange-juice"], [/grapefruit juice/, "grapefruit-juice"],
  [/pineapple juice/, "pineapple-juice"], [/cranberry juice/, "cranberry-juice"],
  [/grapefruit soda/, "grapefruit-soda"], [/soda water|club soda|sparkling water|seltzer/, "soda-water"], [/ginger beer/, "ginger-beer"],
  [/ginger ale/, "ginger-ale"], [/\bcola\b|coca/, "cola"], [/tonic/, "tonic"], [/lemon.?lime soda|sprite|7.?up/, "lemon-lime-soda"],
  [/liqueur|cordial|schnapps/, "herbal-liqueur"],
  [/espresso|cold brew/, "espresso"],
  [/aged rum|a[nñ]ejo rum|gold rum/, "aged-rum"], [/dark rum/, "dark-rum"], [/white rum|light rum|silver rum/, "white-rum"], [/spiced rum/, "spiced-rum"],
  [/cacha[cç]a/, "cachaca"], [/\brum\b/, "rum"],
  [/tequila blanco|blanco|silver tequila/, "tequila-blanco"], [/reposado/, "tequila-reposado"], [/a[nñ]ejo/, "tequila-anejo"], [/tequila/, "tequila"],
  [/mezcal/, "mezcal"], [/pisco/, "pisco"], [/cognac/, "cognac"], [/applejack|calvados/, "apple-brandy"], [/brandy/, "brandy"],
  [/\bbourbon/, "bourbon"], [/\brye/, "rye"], [/scotch/, "scotch"], [/irish whisk/, "irish-whiskey"], [/japanese whisk/, "japanese-whisky"],
  [/whisk(e)?y/, "whiskey"], [/genever/, "genever"], [/\bgin\b/, "gin"], [/vodka/, "vodka"],
];

const BAR_ASSUMED = "ice, water, sugar and salt";

/* ---------- plain spirit names for recipe cards ----------
   Only base spirits are simplified: the brand goes, the age and style stay
   ("Elijah Craig 12-Year Bourbon" → "12-year bourbon", "Plymouth Gin" → "Plymouth gin").
   Absinthe, fruit brandies and vermouth are shortened the same way: absinthe is just absinthe,
   a fruit brandy is named for its fruit, and a vermouth by its style.
   Every other ingredient keeps the name the recipe gives it. */
const SPIRIT_NAMES = [
  // absinthe
  [/absinthe/, "Absinthe"],
  // fruit brandies, named for the fruit (Calvados keeps its name: it is a style, like Plymouth gin)
  [/apple brandy/, "Apple brandy"], [/pear brandy/, "Pear brandy"], [/kirsch vieux/, "Aged kirsch"], [/kirsch/, "Kirsch"],
  [/\b(vsop|vs|xo) calvados/, (m) => `${m[1].toUpperCase()} Calvados`], [/calvados/, "Calvados"],
  [/acholado pisco/, "Acholado pisco"], [/pisco/, "Pisco"],
  // vermouth, by style: dry (incl. extra dry), blanc/bianco (sweet white), sweet (red), amber, rosé
  [/house sweet vermouth|americano/, null], [/punt e mes/, "Bitter red vermouth"],
  [/ros[eé] vermouth|vermouth ros[eé]|rosato/, "Rosé vermouth"], [/ambrato|amber vermouth/, "Amber vermouth"],
  [/extra dry vermouth|vermouth extra dry/, "Extra dry vermouth"], [/dolin dry|noilly prat|dry vermouth/, "Dry vermouth"],
  [/blanc vermouth|bianco vermouth|vermouth bianco/, "Blanc vermouth"],
  [/carpano antica|vermouth di torino|dolin rouge|martini (sweet|& rossi rosso)|sweet vermouth/, "Sweet vermouth"],
  // gin
  [/sloe gin/, "Sloe gin"], [/old tom/, "Old Tom gin"], [/navy-strength gin/, "Navy-strength gin"],
  [/barrel-aged genever/, "Barrel-aged genever"], [/genever/, "Genever"], [/genevieve/, "Genever-style gin"],
  [/plymouth gin/, "Plymouth gin"], [/dorothy parker|aviation|junipero/, "American gin"], [/botanist/, "Dry gin"],
  [/london dry|beefeater|tanqueray|bombay|ford.?s gin|fords gin|old raj|westbourne/, "London dry gin"], [/\bgin\b/, "Gin"],
  // vodka
  [/chocolate vodka/, "Chocolate vodka"], [/citrus vodka/, "Citrus vodka"], [/vodka/, "Vodka"],
  // rhum agricole and cachaça
  [/100-proof agricole blanc/, "100-proof rhum agricole blanc"], [/agricole ambre|ambre rhum agricole/, "Rhum agricole ambré"],
  [/agricole blanc/, "Rhum agricole blanc"], [/rhum agricole/, "Rhum agricole"], [/rhum barbancourt/, "Haitian rhum"],
  [/amburana/, "Amburana-aged cachaça"], [/cacha[cç]a/, "Cachaça"],
  // rum
  [/el dorado (high-strength )?151|lemon hart 151/, "151-proof Demerara rum"], [/el dorado (\d+)-year/, (m) => `${m[1]}-year Demerara rum`],
  [/lemon hart|demerara rum/, "Demerara rum"], [/smith & cross/, "Navy-strength Jamaican rum"], [/aged jamaican rum/, "Aged Jamaican rum"],
  [/appleton white/, "Jamaican white rum"], [/appleton/, "Jamaican rum"], [/plantation barbados (\d+)-year/, (m) => `${m[1]}-year Barbados rum`],
  [/mount gay/, "Barbados rum"], [/barbancourt white/, "Haitian white rum"], [/barbancourt/, "Haitian rum"], [/scarlet ibis/, "Trinidad rum"],
  [/ron del barrilito/, "Puerto Rican rum"], [/black strap|blackstrap/, "Blackstrap rum"], [/black seal|dark rum/, "Dark rum"],
  [/santa teresa 1796/, "Solera rum"], [/single-barrel rum/, "Single-barrel rum"], [/overproof rum/, "Overproof rum"],
  [/white rum|bacardi|ca[nñ]a brava/, "White rum"], [/(\d+)-year rum/, (m) => `${m[1]}-year rum`],
  [/aged rum|reserva|aniversario/, "Aged rum"], [/\brum\b/, "Rum"],
  // tequila and mezcal
  [/tapatio 110/, "110-proof blanco tequila"], [/a[nñ]ejo tequila/, "Añejo tequila"], [/reposado/, "Reposado tequila"],
  [/blanco|plata|platinum|silver tequila/, "Blanco tequila"], [/tequila/, "Tequila"],
  [/crema de mezcal/, "Crema de mezcal"], [/joven mezcal/, "Joven mezcal"], [/mezcal/, "Mezcal"],
  // whiskey
  [/old weller antique 107/, "107-proof wheated bourbon"], [/old grand-dad 114/, "114-proof bourbon"], [/stagg/, "Barrel-proof bourbon"],
  [/single-barrel bourbon/, "Single-barrel bourbon"], [/(\d+)-year bourbon/, (m) => `${m[1]}-year bourbon`], [/bourbon or rye/, "Bourbon or rye"],
  [/bourbon/, "Bourbon"], [/rittenhouse 100/, "100-proof rye"], [/(\d+)-year rye/, (m) => `${m[1]}-year rye`], [/\brye\b/, "Rye"],
  [/laphroaig (\d+)|bowmore (\d+)|caol ila (\d+)|port charlotte (\d+)/, (m) => `${m.slice(1).find(Boolean)}-year Islay scotch`],
  [/springbank (\d+)/, (m) => `${m[1]}-year Campbeltown scotch`], [/highland park (\d+)/, (m) => `${m[1]}-year Island scotch`],
  [/macallan.*?(\d+)-year/, (m) => `${m[1]}-year Speyside scotch`], [/compass box|famous grouse/, "Blended scotch"], [/scotch/, "Scotch"],
  [/redbreast (\d+)/, (m) => `${m[1]}-year pot still Irish whiskey`], [/knappogue castle (\d+)/, (m) => `${m[1]}-year single malt Irish whiskey`],
  [/irish whisk/, "Irish whiskey"], [/(yamazaki|hakushu|hakashu) (\d+)/, (m) => `${m[2]}-year Japanese whisky`], [/japanese whisk/, "Japanese whisky"],
  [/wheat whiskey/, "Wheat whiskey"], [/silver oat/, "Unaged oat whiskey"], [/^whisk(e)?y$/, "Whiskey"],
];
const SPIRIT_SKIP = /bitters|liqueur|shrubb|cr[eé]ole|cognac|syrup/;
const PROPER_START = /^(Old Tom|Plymouth|American|London|Demerara|Jamaican|Barbados|Haitian|Trinidad|Puerto|Islay|Campbeltown|Island|Speyside|Irish|Japanese|Genever|Añejo|Amburana|Cachaça|Navy|Calvados|VSOP|VS |XO )/;
const lowerLead = (s) => (PROPER_START.test(s) || /^\d/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
function plainSpirit(name) {
  const n = String(name).toLowerCase().replace(/[–—]/g, "-");
  if (SPIRIT_SKIP.test(n)) return null;
  for (const [re, label] of SPIRIT_NAMES) {
    const m = n.match(re);
    if (m) return typeof label === "function" ? label(m) : label;
  }
  return null;
}
function plainIngredient(name) {
  const raw = String(name).replace(/[–—]/g, "-");
  // "Plymouth Gin, Scarlet Ibis Rum, … or Hine H Cognac": a choice of base spirits
  if (/^plymouth, beefeater london dry, or tanqueray/i.test(raw)) return "Plymouth or London dry gin";
  const parts = raw.split(/,\s*(?:or\s+)?|\s+or\s+/).filter(Boolean);
  if (parts.filter(plainSpirit).length > 1) {
    const out = parts.map((p, i) => { const s = plainSpirit(p); return s ? (i ? lowerLead(s) : s) : p; });
    return out.length === 2 ? out.join(" or ") : out.slice(0, -1).join(", ") + ", or " + out[out.length - 1];
  }
  const inf = raw.match(/^(.+?)-infused (.+)$/i);
  if (inf) {
    const s = plainSpirit(inf[2]);
    if (!s) return name;
    let flavor = inf[1].charAt(0) + inf[1].slice(1).toLowerCase();
    for (const w of ["Granny Smith", "Earl Grey", "Earl", "Scarlet Glow", "Thai", "Fuji", "Lapsang Souchong", "Szechuan", "Summer Royale", "Queen"]) flavor = flavor.replace(new RegExp(w, "i"), w);
    return `${flavor}-infused ${lowerLead(s)}`;
  }
  // keep a serving note on the end: "St. George Absinthe (scant)" → "Absinthe (scant)"
  const tail = raw.match(/(,\s*to rinse|\s+\([^)]*\))$/i);
  const s = plainSpirit(tail ? raw.slice(0, -tail[0].length) : raw);
  return s ? s + (tail ? tail[0] : "") : name;
}
/* Unique names for a recipe card, in recipe order. */
const plainIngredients = (r) => [...new Set(r.ingredients.map((x) => plainIngredient(x.name)))];
/* The spirits a card shortened, as the recipe writes them, for the recipe's notes. */
// A change of capitals only ("Dry Vermouth" → "Dry vermouth") is not a shorter name.
const sameName = (a, b) => a.toLowerCase() === String(b).replace(/[–—]/g, "-").toLowerCase();
const shortenedSpirits = (r) => [...new Set(r.ingredients.map((x) => x.name).filter((n) => !sameName(plainIngredient(n), n)))];

const cleanName = (n) => String(n).toLowerCase().replace(/\(.*?\)/g, " ").replace(/,.*$/, "").replace(/\bfresh\b/g, " ").replace(/\s+/g, " ").trim();
/* → null (staple) | array of keys (any one will do) */
function keysFor(name) {
  const n = cleanName(name);
  for (const [re, key] of KEY_RULES) if (re.test(n)) return key === null ? null : Array.isArray(key) ? key : [key];
  return ["x:" + n];
}

/* ---------- swaps the bar maths will accept ----------
   requirement key → keys that can stand in for it, with what changes in the drink. */
const SUBS = {
  "green-chartreuse": [
    { key: "genepy", note: "Drier and lighter than Chartreuse, with less sweetness and a gentler herbal edge." },
    { key: "herbal-liqueur", note: "Another herbal liqueur: a different flavour, so taste and adjust the sweetness." },
  ],
  "yellow-chartreuse": [
    { key: "genepy", note: "Much drier than Yellow Chartreuse; add a barspoon of honey or syrup to balance." },
    { key: "benedictine", note: "Honeyed and warmly spiced; less herbal, still balanced." },
    { key: "herbal-liqueur", note: "A different herbal liqueur: taste and adjust the sweetness." },
  ],
  bourbon: [
    { key: "rye", note: "Spicier and drier than bourbon, with less vanilla and caramel." },
    { key: "canadian-whisky", note: "Lighter and softer than bourbon." },
    { key: "whiskey", note: "A different whiskey: the drink works, but the flavour moves with it." },
  ],
  rye: [
    { key: "bourbon", note: "Rounder and sweeter than rye, with less pepper and spice." },
    { key: "canadian-whisky", note: "Softer and a little sweeter than rye." },
    { key: "whiskey", note: "A different whiskey: the drink works, but the flavour moves with it." },
  ],
  "tequila-blanco": [
    { key: "tequila-reposado", note: "A touch of oak and vanilla; slightly rounder, less peppery." },
    { key: "tequila", note: "Aged tequila is softer and woodier than blanco." },
  ],
  "white-rum": [{ key: "rum", note: "Aged or dark rum brings caramel and molasses, so the drink is richer and darker." }],
  "aged-rum": [{ key: "dark-rum", note: "Heavier and more molasses-led." }, { key: "rum", note: "A white rum is lighter and grassier, with less toffee." }],
  "dark-rum": [{ key: "aged-rum", note: "Smoother and less treacly." }, { key: "rum", note: "A lighter rum makes a lighter drink." }],
  rum: [{ key: "cachaca", note: "Grassy and funky, like a raw-cane rum." }],
  cognac: [{ key: "brandy", note: "Usually fruitier and less oaky than Cognac." }],
  angostura: [{ key: "aromatic-bitters", note: "Any aromatic bitters does the same job, with a slightly different spice." }],
  peychauds: [{ key: "angostura", note: "Warmer and spicier than Peychaud's, which is lighter and more floral." }],
  "orange-bitters": [{ key: "angostura", note: "Warm spice in place of orange." }],
  campari: [{ key: "red-bitter", note: "A Campari-style red bitter: close, a little sweeter or drier." }, { key: "aperol", note: "Much lighter and sweeter, with half the bitterness." }],
  aperol: [{ key: "select-aperitivo", note: "A bit more bitter, with rhubarb." }, { key: "campari", note: "Much more bitter and stronger." }],
  "simple-syrup": [{ key: "demerara-syrup", note: "Adds caramel and molasses." }, { key: "honey-syrup", note: "Adds honey; a little floral." }, { key: "agave-syrup", note: "Slightly earthy; use a touch less, it is sweeter." }, { key: "maple-syrup", note: "Woody and toasty; best with whiskey and aged rum." }],
  "demerara-syrup": [{ key: "simple-syrup", note: "Cleaner and lighter; you lose the caramel. Brown sugar syrup keeps some of it." }, { key: "maple-syrup", note: "Woody and toasty, very good with whiskey. Use a touch less." }, { key: "agave-syrup", note: "Earthier and a little sweeter; use a touch less." }, { key: "honey-syrup", note: "Floral rather than caramel." }],
  "honey-syrup": [{ key: "simple-syrup", note: "Same sweetness without the honey flavour." }, { key: "agave-syrup", note: "Similar body, earthier and less floral." }, { key: "maple-syrup", note: "Deeper and toasty." }],
  "agave-syrup": [{ key: "simple-syrup", note: "Same sweetness, without the agave flavour." }, { key: "honey-syrup", note: "Floral instead of earthy." }, { key: "maple-syrup", note: "Woody; works with aged tequila." }],
  "maple-syrup": [{ key: "demerara-syrup", note: "Caramel instead of wood; the closest swap." }, { key: "simple-syrup", note: "Cleaner and lighter. Brown sugar syrup is closer." }, { key: "honey-syrup", note: "Floral instead of woody." }],
  "lime-juice": [{ key: "lemon-juice", note: "Softer and rounder than lime, less sharp. Use a little less syrup." }],
  "lemon-juice": [{ key: "lime-juice", note: "Sharper and more bitter than lemon. Add a touch more syrup." }],
  "ginger-beer": [{ key: "ginger-ale", note: "Sweeter with much less spice; add a squeeze of lime and a little less syrup." }],
  "soda-water": [{ key: "tonic", note: "Adds sweetness and a bitter quinine edge; drop any syrup." }, { key: "lemon-lime-soda", note: "Sweet and lemony; leave out the syrup." }],
  tonic: [{ key: "soda-water", note: "Drier and cleaner, with no bitterness. Add a dash of bitters." }],
  cola: [{ key: "ginger-ale", note: "Lighter and spicier, with none of the caramel." }],
  "sparkling-wine": [{ key: "soda-water", note: "Keeps the fizz but loses the wine; add a splash of dry white wine if you have it." }],
  "dry-vermouth": [{ key: "blanc-vermouth", note: "Sweeter and rounder, less bone-dry." }, { key: "lillet-blanc", note: "Fruitier and honeyed." }],
  "sweet-vermouth": [{ key: "blanc-vermouth", note: "Lighter and lower in colour, with a vanilla sweetness." }],
};

/* Plain sugar syrups. Simple syrup is only sugar and water, so a recipe never counts as missing one:
   if you have none of these, simple syrup is the swap. */
const SWEETENER_KEYS = new Set(["simple-syrup", "demerara-syrup", "honey-syrup", "agave-syrup", "maple-syrup"]);
const EASY_SYRUP = { via: "Simple syrup (sugar and water)", note: "Easy to make: stir equal weights of sugar and hot water until clear." };
/* Swaps you can always make from the cupboard. */
const isEasySyrup = (name) => /^(rich )?(simple|brown sugar|white sugar|sugar) syrup\b/i.test(String(name).trim());

/* A key is "had" when anything you own provides it. Returns { missing:[ingredient], swaps:[{ing, via, note}] }. */
function barStatus(recipe, owned) {
  const provided = new Set(owned.flatMap((o) => o.provides));
  const ownerOf = (k) => owned.find((o) => o.provides.includes(k));
  const missing = [], swaps = [];
  let have = 0;
  for (const ing of recipe.ingredients) {
    const keys = keysFor(ing.name);
    if (!keys) continue;
    if (keys.some((k) => provided.has(k))) { have++; continue; }
    let hit = null;
    for (const k of keys) {
      for (const s of SUBS[k] || []) if (provided.has(s.key)) { hit = { ing: ing.name, via: ownerOf(s.key).name, note: s.note }; break; }
      if (hit) break;
    }
    if (!hit && keys.some((k) => SWEETENER_KEYS.has(k))) hit = { ing: ing.name, ...EASY_SYRUP };
    if (hit) { swaps.push(hit); have++; } else missing.push(ing.name);
  }
  return { missing, swaps, have };
}

/* Things you can pick when adding a bottle that isn't in the catalog. */
const CUSTOM_TYPES = [
  ["Gin", ["gin"]], ["Vodka", ["vodka"]], ["White rum", ["white-rum", "rum"]], ["Aged rum", ["aged-rum", "rum"]], ["Dark rum", ["dark-rum", "rum"]],
  ["Tequila blanco", ["tequila-blanco", "tequila"]], ["Tequila reposado", ["tequila-reposado", "tequila"]], ["Mezcal", ["mezcal"]],
  ["Bourbon", ["bourbon", "whiskey"]], ["Rye whiskey", ["rye", "whiskey"]], ["Scotch", ["scotch", "whiskey"]], ["Other whiskey", ["whiskey"]],
  ["Cognac or brandy", ["brandy"]], ["Orange liqueur", ["orange-liqueur"]], ["Herbal liqueur", ["herbal-liqueur"]], ["Other liqueur", []],
  ["Amaro", ["amaro"]], ["Red bitter (Campari-style)", ["red-bitter"]], ["Sweet vermouth", ["sweet-vermouth"]], ["Dry vermouth", ["dry-vermouth"]],
  ["Sparkling wine", ["sparkling-wine"]], ["Bitters", ["aromatic-bitters"]], ["Soda water", ["soda-water"]], ["Tonic", ["tonic"]],
  ["Ginger beer", ["ginger-beer"]], ["Cola", ["cola"]], ["Juice", []], ["Syrup", []],
];

/* ---------- easy drinks ----------
   One base spirit, plus citrus, a sweetener or a mixer, in four ingredients or fewer. */
const EASY_BASES = new Set(["gin", "vodka", "rum", "white-rum", "aged-rum", "dark-rum", "spiced-rum", "cachaca", "tequila", "tequila-blanco", "tequila-reposado", "mezcal",
  "whiskey", "bourbon", "rye", "scotch", "irish-whiskey", "japanese-whisky", "brandy", "cognac", "pisco"]);
const EASY_PARTNERS = new Set(["lime-juice", "lemon-juice", "orange-juice", "grapefruit-juice", "pineapple-juice", "cranberry-juice", "simple-syrup", "demerara-syrup", "honey-syrup",
  "agave-syrup", "grenadine", "soda-water", "ginger-beer", "ginger-ale", "cola", "tonic", "lemon-lime-soda", "grapefruit-soda", "angostura", "aromatic-bitters", "orange-bitters", "orange-liqueur",
  "egg", "mint", "lime", "lemon", "orange", "grapefruit"]);
function isEasy(recipe) {
  const keys = recipe.ingredients.map((i) => keysFor(i.name)).filter(Boolean).map((k) => k[0]);
  if (!keys.length || keys.length > 4) return false;
  const bases = keys.filter((k) => EASY_BASES.has(k));
  return bases.length === 1 && keys.every((k) => EASY_BASES.has(k) || EASY_PARTNERS.has(k));
}

/* ---------- mixers, bubbles and prepared syrups: bottle-style entries with swaps ----------
   Shown in a recipe's "Bottles & swaps" block. `prep` links to the how-to-make-it guide. */
Object.assign(BOTTLES, {
  "soda-water": {
    title: "Soda water", kind: "Club soda · sparkling water",
    look: { shape: "soda", fill: "#e4eef2", label: "#3b6f8f", cap: "#c9ced1" },
    about: "Neutral fizz. It stretches a drink without adding flavour, so the spirit still leads. Fresh bottles keep the most bubbles.",
    swaps: [
      { name: "Sparkling mineral water", tag: "Slightly salty", note: "Same fizz with a faint mineral edge. Coarser bubbles, and a touch savoury." },
      { name: "Tonic water", tag: "Sweeter, bitter", note: "Adds sugar and quinine bitterness, so it becomes a different drink. Leave out any syrup." },
      { name: "Lemon-lime soda", tag: "Much sweeter", note: "Sweet and citrusy. Skip the syrup and add a little more lime." },
    ],
  },
  "ginger-beer": {
    title: "Ginger beer", kind: "Spicy ginger soda",
    look: { shape: "soda", fill: "#e5d58a", label: "#8a3a14", cap: "#c9b48a" },
    about: "Fiery, cloudy and not very sweet. The reason a Mule bites back. Look for a brewed one rather than a sweet, flat one.",
    examples: ["Fever-Tree", "Q Mixers", "Gosling’s", "Reed’s"],
    swaps: [
      { name: "Ginger ale", tag: "Milder, sweeter", note: "Far less spice and more sugar. Squeeze in extra lime and trim any syrup." },
      { name: "Soda water + ginger syrup", tag: "Fresher", note: "½ oz ginger syrup and 3 oz soda. Cleaner and sharper; you control the heat." },
    ],
  },
  "ginger-ale": {
    title: "Ginger ale", kind: "Mild ginger soda",
    look: { shape: "soda", fill: "#ecdc9a", label: "#2f6b3a", cap: "#d8d8d8" },
    about: "Gentle, sweet ginger flavour. Easy-drinking, but it will not bring the heat of ginger beer.",
    swaps: [
      { name: "Ginger beer", tag: "Spicier", note: "More ginger bite and less sweetness. Drier, more assertive." },
    ],
  },
  cola: {
    title: "Cola", kind: "Soda",
    look: { shape: "soda", fill: "#4a2a17", label: "#b3202a", cap: "#c9c9c9" },
    about: "Caramel, vanilla and a little citrus. It makes the drink sweet, so the lime has to be generous.",
    swaps: [
      { name: "Mexican cola (cane sugar)", tag: "Cleaner", note: "Less cloying than corn-syrup cola, with brighter citrus." },
      { name: "Zero-sugar cola", tag: "Drier, thinner", note: "Less sugar and body. Add a little extra lime to make up for it." },
      { name: "Ginger ale", tag: "No cola flavour", note: "Lighter and spicier, with none of the caramel. Makes a different drink." },
    ],
  },
  tonic: {
    title: "Tonic water", kind: "Quinine soda",
    look: { shape: "soda", fill: "#e9f0ea", label: "#2b5d7b", cap: "#c9ced1" },
    about: "Sweet and bitter in one. Better tonic makes a far better highball; avoid anything that has gone flat.",
    swaps: [
      { name: "Soda water + dash of bitters", tag: "Drier", note: "Fizz without the sugar. Add a dash of bitters for the bitter edge." },
    ],
  },
  "sparkling-wine": {
    title: "Champagne or dry sparkling wine", kind: "Sparkling wine · Brut",
    look: { shape: "sparkling", fill: "#e9e3a6", label: "#1e2a44", cap: "#c9a64a" },
    about: "Dry and toasty, with fine bubbles. Brut keeps the drink crisp; sweeter styles will make it sticky.",
    swaps: [
      { name: "Prosecco", tag: "Fruitier, softer", note: "Pear and apple, with larger bubbles. The most affordable swap. Pick Brut." },
      { name: "Cava", tag: "Drier, earthier", note: "More mineral and a little yeasty. Crisp and good value." },
      { name: "Crémant", tag: "Closest", note: "Champagne-method sparkling wine at a lower price. Nearly the same drink." },
      { name: "Dry cider", tag: "Different drink", note: "Apple and tannin in place of wine. Best in a Collins-style long drink." },
    ],
  },
  orgeat: {
    title: "Orgeat", kind: "Almond syrup", prep: "orgeat",
    look: { shape: "tall", fill: "#ece3cf", label: "#8a5a2b", cap: "#8a5a2b" },
    about: "Sweet almond syrup with a trace of orange blossom. It adds the nutty, creamy backbone in a Mai Tai. The orange blossom water in homemade orgeat adds a delicate floral note; rose water is the usual stand-in.",
    swaps: [
      { name: "Bottled orgeat (Small Hand Foods, Liquid Alchemist)", tag: "Easiest", note: "Check the label says almonds, as some cheaper ones are mostly sugar." },
      { name: "Amaretto + simple syrup", tag: "Boozier, nuttier", note: "⅓ oz amaretto and 1 tsp simple syrup for every ½ oz orgeat. Bolder and a touch bitter-almond." },
      { name: "Homemade, with rose water", tag: "Floral twist", note: "Replace the orange blossom water with half as much rose water. Rose is stronger, so go gently." },
    ],
  },
  grenadine: {
    title: "Grenadine", kind: "Pomegranate syrup", prep: "grenadine",
    look: { shape: "tall", fill: "#a31d34", label: "#f3ecd5", cap: "#2b2b2b" },
    about: "Real grenadine is tart and fruity, made from pomegranate. The supermarket one is mostly red sugar syrup. Homemade versions add a drop of orange blossom water for fragrance; rose water works too.",
    swaps: [
      { name: "Pomegranate molasses + simple syrup", tag: "Tart", note: "1 tsp molasses stirred into ½ oz simple syrup. Deeper, more sour, and cheaper to keep around." },
      { name: "Raspberry syrup", tag: "Fruitier", note: "Berry in place of pomegranate. Good in a Clover Club; brighter and less tart." },
      { name: "Cherry or cranberry juice + simple syrup", tag: "Quick fix", note: "Equal parts. Redder and thinner; fine for colour and fruit." },
    ],
  },
  "egg-white": {
    title: "Egg white", kind: "Foam",
    look: { shape: "tall", fill: "#f4efe0", label: "#8f8a78", cap: "#d6d0bd" },
    about: "Adds a silky body and a pale foam. It has almost no flavour of its own; shake it hard, once without ice first.",
    swaps: [
      { name: "Aquafaba (chickpea water)", tag: "Vegan", note: "1 oz for one egg white. Slightly less stable foam; it can taste faintly of chickpeas." },
      { name: "Pasteurised liquid egg white", tag: "Safer", note: "About 1 oz per white. Identical result, no cracking." },
      { name: "Leave it out", tag: "Thinner", note: "The drink is still balanced, just less silky and without the foam." },
    ],
  },
  "raspberry-syrup": {
    title: "Raspberry syrup", kind: "Fruit syrup",
    look: { shape: "tall", fill: "#b3224a", label: "#f3ecd5", cap: "#2b2b2b" },
    about: "Tart-sweet berry. Easy to make by simmering raspberries with sugar.",
    swaps: [
      { name: "Grenadine", tag: "Tart, red", note: "Pomegranate rather than berry. Tarter and a bit deeper." },
      { name: "Muddled raspberries + simple syrup", tag: "Fresher", note: "Muddle 6 raspberries with ⅓ oz syrup. Brighter; double strain out the seeds." },
    ],
  },
});
Object.assign(INGREDIENT_BOTTLE, {
  "soda water": "soda-water", "club soda": "soda-water", "sparkling water": "soda-water",
  "ginger beer": "ginger-beer", "ginger ale": "ginger-ale", "cola": "cola", "tonic": "tonic", "tonic water": "tonic",
  "champagne or dry sparkling wine": "sparkling-wine", "champagne": "sparkling-wine", "sparkling wine": "sparkling-wine",
  "orgeat": "orgeat", "grenadine": "grenadine", "egg white": "egg-white", "raspberry syrup": "raspberry-syrup",
});

/* ---------- look-alike drinks: one note on what really changes the flavour ---------- */
const COMPARE = [
  { ids: ["whiskey-sour", "pisco-sour", "clover-club", "daiquiri"], title: "Sour family",
    note: "All four are spirit, citrus and sugar. The base spirit changes the character: bourbon is vanilla and oak, pisco is grape and flowers, gin is botanical, rum is cane. Egg white (Whiskey Sour, Pisco Sour, Clover Club) adds silk and foam, not flavour. The Clover Club's raspberry is what turns it pink and fruity." },
  { ids: ["old-fashioned", "sazerac"], also: ["Mezcal Old Fashioned", "Oaxaca Old Fashioned", "Rum Old Fashioned"], title: "Old Fashioned and relatives",
    note: "Spirit, sugar and bitters is the whole formula. Move the spirit and the drink moves with it: mezcal brings smoke, aged rum brings toffee. The Sazerac swaps Angostura for Peychaud’s (lighter, cherry and anise), and an absinthe rinse is what makes it taste of liquorice." },
  { ids: ["daiquiri", "caipirinha", "mojito", "cuba-libre"], title: "Rum and lime",
    note: "Rum, lime and sweetener in four different forms. The Daiquiri is shaken and served up. The Caipirinha swaps in cachaça (grassier) and muddles the whole lime, peel included, which adds a bitter, oily edge. The Mojito adds mint and soda, and the Cuba Libre tops it all with cola, which is what makes it taste of caramel." },
  { ids: ["margarita", "sidecar", "cosmopolitan"], title: "Orange liqueur sours",
    note: "Spirit, orange liqueur and citrus, in the same pattern. Tequila and lime give a Margarita its agave edge; Cognac and lemon make a Sidecar rounder and fruitier; vodka with cranberry and lime makes the Cosmopolitan crisper and tart-sweet. The base spirit is what you taste first." },
  { ids: ["moscow-mule", "dark-n-stormy"], also: ["Kentucky Mule", "Mezcal Mule"], title: "Ginger beer highballs",
    note: "Both are ginger beer and lime. The Moscow Mule uses vodka, which stays out of the way. The Dark ’n’ Stormy floats dark rum on top, so molasses and spice sit over the ginger. Switching the spirit makes another Mule." },
  { ids: ["negroni", "americano"], also: ["Negroni Sbagliato", "Boulevardier"], title: "Bitter red drinks",
    note: "Campari and sweet vermouth in both. The Negroni adds gin and is stirred over ice, so it is strong and aromatic. The Americano adds soda instead, so it is long, light and much lower in alcohol. Whiskey instead of gin makes a Boulevardier." },
  { ids: ["last-word", "naked-and-famous", "aviation"], title: "Equal-parts cousins",
    note: "A spirit, a herbal or fruit liqueur and citrus, in near-equal parts. The Last Word is gin, Chartreuse and maraschino with lime; the Naked and Famous swaps in mezcal, Aperol and Yellow Chartreuse for smoke and bitter orange. The Aviation keeps gin and maraschino but uses lemon, so it is lighter and floral." },
  { ids: ["martini", "manhattan"], title: "Stirred classics",
    note: "Both are a spirit and a vermouth, stirred. The Martini is gin and dry vermouth, so it is crisp and botanical. The Manhattan is rye and sweet vermouth with bitters, so it is spicy and rich. The vermouth style matters as much as the spirit." },
  { ids: ["aperol-spritz", "americano"], title: "Bitter bubbles",
    note: "Both are a bitter aperitivo topped with fizz. The Spritz uses Aperol and prosecco, so it is sweeter and orange-led. The Americano uses Campari and sweet vermouth with soda, so it is more bitter and more herbal." },
  { ids: ["margarita", "paloma"], title: "Tequila and citrus",
    note: "Both are tequila and lime. The Margarita adds orange liqueur and is shaken and served short. The Paloma is built tall with grapefruit soda, so it is fizzier, bitter-sweet and lighter." },
  { ids: ["french-75", "mojito"], also: ["Tom Collins", "Old Cuban"], title: "Fizz on top",
    note: "A French 75 is a Tom Collins with Champagne instead of soda: gin, lemon and sugar topped with wine bubbles. The Old Cuban plays the same trick on a Mojito. Wine adds dryness and a toasty edge that soda cannot." },
  { ids: ["mai-tai", "daiquiri"], title: "Tiki and classic",
    note: "A Daiquiri is rum, lime and sugar. The Mai Tai builds on it with orange curaçao and orgeat, which add orange peel and nutty almond, and it uses a richer aged rum." },
];

/* ---------- prep guide extras: swaps for what goes in, and notes on unusual ingredients ---------- */
const PREP_EXTRAS = {
  "simple-syrup": { swaps: [
    { name: "Granulated sugar, shaken", tag: "No heat", note: "Equal weights of sugar and room-temperature water in a jar, shaken until clear. Same result, takes five minutes." },
    { name: "Agave syrup (1:1 with water)", tag: "Earthier", note: "Pairs well with tequila and mezcal; use slightly less." },
  ] },
  "demerara-syrup": { swaps: [
    { name: "Light brown sugar", tag: "Close", note: "A bit more molasses, a little less clean. Use the same weights." },
    { name: "Maple syrup", tag: "Woody", note: "Use 2:3 maple to water for a lighter, woodier sweetener. Excellent with whiskey." },
  ] },
  "honey-syrup": { swaps: [
    { name: "Agave syrup", tag: "Neutral", note: "Same body without the honey flavour. Use a bit less." },
    { name: "Maple syrup", tag: "Woody", note: "Deeper and toasty. Best with whiskey and aged rum." },
  ] },
  "ginger-syrup": { swaps: [
    { name: "Ginger cordial", tag: "Shop-bought", note: "Look for one made with real ginger, such as Fever-Tree or Bundaberg concentrate. Sweeter, so use a little less." },
    { name: "Ginger beer, reduced", tag: "Mild", note: "Simmer 400 ml ginger beer down to 100 ml. Softer heat, caramel notes." },
  ] },
  "cinnamon-syrup": { swaps: [
    { name: "Ground cinnamon in syrup", tag: "Quick", note: "½ tsp ground cinnamon whisked into 100 ml warm 1:1 syrup, then strained through a coffee filter. Gritty if not filtered." },
  ] },
  grenadine: {
    terms: [{ term: "Orange blossom water", text: "A fragrant water distilled from bitter-orange flowers. It adds a floral, perfumed note that makes the syrup smell fresher and less sugary. A quarter teaspoon is plenty. Look for it in the baking or international aisle." }],
    swaps: [
      { name: "Rose water (for orange blossom water)", tag: "Floral swap", note: "Use half as much, because rose is stronger and tastes soapy fast. It pushes the syrup towards Turkish delight." },
      { name: "Leave it out", tag: "Plainer", note: "The syrup is still good. It just tastes of pomegranate with less perfume." },
      { name: "Cherry juice (for pomegranate juice)", tag: "Sweeter", note: "Use unsweetened tart cherry juice. A rounder, darker syrup, and a little less sour." },
    ],
  },
  orgeat: {
    terms: [{ term: "Orange blossom water", text: "A fragrant water distilled from bitter-orange flowers. In orgeat it lifts the almond, adding a floral, marzipan-like note that is the signature of the syrup. Without it, orgeat tastes flat and simply sweet." }],
    swaps: [
      { name: "Rose water (for orange blossom water)", tag: "Floral swap", note: "Use half as much, because rose is stronger and can taste soapy. It gives a slightly more Middle Eastern, nougat-like syrup." },
      { name: "Leave it out", tag: "Plainer", note: "Still a good almond syrup, with less perfume and complexity. A drop of almond extract can fill the gap." },
      { name: "Blanched hazelnuts or cashews", tag: "Different nut", note: "Same method. Hazelnut is toasty and more buttery; cashew is milder and creamier. Not a Mai Tai any more, but delicious." },
    ],
  },
  "lime-cordial": { swaps: [
    { name: "Rose’s lime cordial", tag: "Store-bought", note: "Sweeter and less fresh. Use a little less, and add a squeeze of fresh lime." },
    { name: "Lime juice + simple syrup", tag: "Quick fix", note: "Equal parts juice and 1:1 syrup. Brighter and less aromatic, because there is no zest." },
  ] },
  "oleo-saccharum": { swaps: [
    { name: "Citrus peel + simple syrup", tag: "Quick", note: "Steep peels in warm 1:1 syrup for 30 minutes. Less oily and intense, much faster." },
    { name: "Limoncello (for lemon juice)", tag: "Boozy", note: "Stir in limoncello at the end for a sweeter, alcoholic punch base." },
  ] },
};

/* ---------- typed-in bottles ---------- */
const KEY_PARENTS = {
  rye: ["whiskey"], bourbon: ["whiskey"], scotch: ["whiskey"], "irish-whiskey": ["whiskey"], "japanese-whisky": ["whiskey"], "canadian-whisky": ["whiskey"],
  "white-rum": ["rum"], "aged-rum": ["rum"], "dark-rum": ["rum"], "spiced-rum": ["rum"],
  "tequila-blanco": ["tequila"], "tequila-reposado": ["tequila"], "tequila-anejo": ["tequila"], cognac: ["brandy"],
  genepy: ["herbal-liqueur"], benedictine: ["herbal-liqueur"], campari: ["red-bitter"], "select-aperitivo": ["red-bitter"],
  "amaro-montenegro": ["amaro"], "amaro-nonino": ["amaro"], averna: ["amaro"], cynar: ["amaro"], fernet: ["amaro"],
  peychauds: ["aromatic-bitters"], angostura: ["aromatic-bitters"], champagne: ["sparkling-wine"],
};
/* What a typed-in bottle can stand in for, from the words in its name. */
function providesFor(text) {
  const keys = keysFor(text);
  const out = new Set(["x:" + cleanName(text)]);
  if (keys) for (const k of keys) if (!k.startsWith("x:")) { out.add(k); (KEY_PARENTS[k] || []).forEach((p) => out.add(p)); }
  return [...out];
}
const plain = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/whiskey/g, "whisky").replace(/ñ/g, "n");
const tokensOf = (s) => (plain(s).match(/[a-z0-9]+/g) || []).map((t) => t.replace(/^(\d+)(yr|yrs|year|years|yo|y)$/, "$1"));
const FILLER = new Set(["the", "a", "and", "of", "bottle", "fresh"]);
/* Best catalog bottle for a typed name, or null when nothing fits. Every word typed has to appear in the bottle's name, kind or id. */
const KIND_WORDS = new Set(["gin", "vodka", "rum", "whisky", "bourbon", "rye", "scotch", "tequila", "mezcal", "liqueur", "bitter", "bitters", "aperitif", "aperitivo", "amaro", "syrup", "juice", "vermouth", "brandy", "cognac", "wine", "soda", "mixer", "spirit", "cordial"]);
function matchCatalog(text, catalog) {
  const all = tokensOf(text).filter((t) => !FILLER.has(t));
  const find = (want) => {
    if (!want.length) return null;
    let best = null, bestScore = Infinity;
    for (const item of catalog) {
      const nameT = tokensOf(item.name), pool = new Set([...nameT, ...tokensOf(item.kind), ...tokensOf(item.id)]);
      const has = (t) => pool.has(t) || (t.length >= 4 && [...pool].some((p) => p.startsWith(t) || (p.length >= 4 && t.startsWith(p))));
      if (!want.every(has)) continue;
      const extra = nameT.filter((t) => !want.includes(t) && !FILLER.has(t)).length;
      if (extra < bestScore) { best = item; bestScore = extra; }
    }
    return best;
  };
  // Every word typed must fit. Failing that, drop trailing "kind" words ("Suze bitter aperitif" → "Suze").
  let hit = find(all);
  for (let n = all.length; !hit && n > 1 && KIND_WORDS.has(all[n - 1]); n--) hit = find(all.slice(0, n - 1));
  return hit;
}
