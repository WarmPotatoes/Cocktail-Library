/* Recipes published from the admin page. The admin page rewrites this file; edit recipes there. */
const PUBLISHED_RECIPES = [
  {
    "id": "naked-and-famous",
    "name": "Naked and Famous",
    "spirit": "mezcal",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "bitter",
      "smoky"
    ],
    "glass": "coupe",
    "color": "#ef7424",
    "ice": "None",
    "garnish": "None, or a thin lime wheel",
    "ingredients": [
      {
        "name": "Mezcal",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Aperol",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Yellow Chartreuse",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake hard for about 12 seconds.",
      "Double strain into a chilled coupe."
    ],
    "notes": "Equal parts, so it's easy to remember and scale. If you can't find yellow Chartreuse, try a mix of green Chartreuse and honey syrup, though it will taste a little different.",
    "created": 1796389413067
  },
  {
    "id": "aviation",
    "name": "Aviation",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "herbal",
      "citrusy"
    ],
    "glass": "coupe",
    "color": "#b9a6d6",
    "ice": "None (served up)",
    "garnish": "Brandied cherry",
    "ingredients": [
      {
        "name": "Plymouth Gin",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Luxardo Maraschino Liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Crème Yvette",
        "amount": 0.5,
        "unit": "tsp"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until well chilled.",
      "Strain into a chilled coupe and drop in the cherry."
    ],
    "notes": "The Death & Co spec, from Death & Co: Modern Classic Cocktails (2014). The half teaspoon of Crème Yvette gives it the pale sky colour; crème de violette works in its place.",
    "created": 1796389413068
  },
  {
    "id": "cosmopolitan",
    "name": "Cosmopolitan",
    "spirit": "vodka",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "fruity",
      "citrusy"
    ],
    "glass": "martini",
    "color": "#e0607a",
    "ice": "None (served up)",
    "garnish": "Orange peel",
    "ingredients": [
      {
        "name": "Citrus vodka",
        "amount": 40,
        "unit": "ml"
      },
      {
        "name": "Cointreau",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Cranberry juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake hard until well chilled.",
      "Strain into a chilled martini glass and express an orange peel over the top."
    ],
    "created": 1796389413069
  },
  {
    "id": "french-75",
    "name": "French 75",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour",
      "bubbly"
    ],
    "flavors": [
      "bubbly",
      "tart",
      "citrusy",
      "refreshing"
    ],
    "glass": "wine",
    "color": "#f1e6a6",
    "ice": "None (served up)",
    "garnish": "Lemon twist",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 10,
        "unit": "ml"
      },
      {
        "name": "Champagne or dry sparkling wine",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add the gin, lemon juice and syrup to a shaker with ice and shake.",
      "Strain into a chilled flute.",
      "Top with the sparkling wine and add a lemon twist."
    ],
    "created": 1796389413070
  },
  {
    "id": "moscow-mule",
    "name": "Moscow Mule",
    "spirit": "vodka",
    "method": "built",
    "styles": [
      "bubbly"
    ],
    "flavors": [
      "refreshing",
      "spiced",
      "citrusy"
    ],
    "glass": "highball",
    "color": "#e8e2a0",
    "ice": "Fresh cubes",
    "garnish": "Lime wedge, mint sprig",
    "ingredients": [
      {
        "name": "Vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Ginger beer",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add the vodka and lime juice to a glass filled with ice.",
      "Top with ginger beer and stir gently.",
      "Garnish with a lime wedge."
    ],
    "notes": "Traditionally served in a copper mug.",
    "created": 1796389413071
  },
  {
    "id": "mai-tai",
    "name": "Mai Tai",
    "spirit": "rum",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "fruity",
      "citrusy"
    ],
    "glass": "rocks",
    "color": "#d98a3a",
    "ice": "Crushed",
    "garnish": "Mint sprig, lime wheel",
    "ingredients": [
      {
        "name": "Aged rum",
        "amount": 40,
        "unit": "ml"
      },
      {
        "name": "Orange curaçao",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Orgeat",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 20,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until well chilled.",
      "Strain over crushed ice and garnish with a mint sprig and lime wheel."
    ],
    "created": 1796389413072
  },
  {
    "id": "sidecar",
    "name": "Sidecar",
    "spirit": "brandy",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "citrusy",
      "boozy"
    ],
    "glass": "coupe",
    "color": "#e0a23c",
    "ice": "None (served up)",
    "garnish": "Orange peel",
    "ingredients": [
      {
        "name": "Cognac",
        "amount": 50,
        "unit": "ml"
      },
      {
        "name": "Cointreau",
        "amount": 20,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 20,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until well chilled.",
      "Double strain into a chilled coupe and express an orange peel over the top."
    ],
    "created": 1796389413073
  },
  {
    "id": "sazerac",
    "name": "Sazerac",
    "spirit": "whiskey",
    "method": "stirred",
    "styles": [
      "spirit-forward"
    ],
    "flavors": [
      "boozy",
      "herbal",
      "spiced"
    ],
    "glass": "rocks",
    "color": "#b5651d",
    "ice": "None (served neat)",
    "garnish": "Lemon peel",
    "ingredients": [
      {
        "name": "Rye whiskey",
        "amount": 50,
        "unit": "ml"
      },
      {
        "name": "Sugar cube",
        "amount": 1,
        "unit": "piece"
      },
      {
        "name": "Peychaud's bitters",
        "amount": 3,
        "unit": "dash"
      },
      {
        "name": "Absinthe, to rinse",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Rinse a chilled rocks glass with absinthe and discard the excess.",
      "Muddle the sugar cube with the bitters in a mixing glass, add the rye and ice, and stir until chilled.",
      "Strain into the rinsed glass and express a lemon peel over the top."
    ],
    "created": 1796389413074
  },
  {
    "id": "dark-n-stormy",
    "name": "Dark 'n' Stormy",
    "spirit": "rum",
    "method": "built",
    "styles": [
      "bubbly"
    ],
    "flavors": [
      "refreshing",
      "spiced",
      "bubbly"
    ],
    "glass": "highball",
    "color": "#a2551f",
    "ice": "Fresh cubes",
    "garnish": "Lime wedge",
    "ingredients": [
      {
        "name": "Ginger beer",
        "amount": 100,
        "unit": "ml"
      },
      {
        "name": "Dark rum",
        "amount": 50,
        "unit": "ml"
      }
    ],
    "steps": [
      "Fill a highball with ice and add the ginger beer.",
      "Float the dark rum on top.",
      "Garnish with a lime wedge."
    ],
    "created": 1796389413075
  },
  {
    "id": "caipirinha",
    "name": "Caipirinha",
    "spirit": "rum",
    "method": "built",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "citrusy",
      "refreshing"
    ],
    "glass": "rocks",
    "color": "#dfe6a2",
    "ice": "Crushed",
    "garnish": "Lime wedge",
    "ingredients": [
      {
        "name": "Cachaça",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Lime wedges",
        "amount": 4,
        "unit": "piece"
      },
      {
        "name": "Sugar",
        "amount": 2,
        "unit": "barspoon"
      }
    ],
    "steps": [
      "Muddle the lime wedges with the sugar in a rocks glass.",
      "Add the cachaça and fill with crushed ice.",
      "Stir well and garnish with a lime wedge."
    ],
    "notes": "Cachaça is a Brazilian cane spirit, so it is filed under rum here.",
    "created": 1796389413076
  },
  {
    "id": "pisco-sour",
    "name": "Pisco Sour",
    "spirit": "brandy",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "creamy",
      "citrusy"
    ],
    "glass": "coupe",
    "color": "#ecdf9c",
    "ice": "None (served up)",
    "garnish": "Angostura drops on the foam",
    "ingredients": [
      {
        "name": "Pisco",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 20,
        "unit": "ml"
      },
      {
        "name": "Egg white",
        "amount": 1,
        "unit": "piece"
      }
    ],
    "steps": [
      "Add everything to a shaker without ice and shake hard to build the foam.",
      "Add ice and shake again until chilled.",
      "Double strain into a coupe and dot the foam with Angostura bitters."
    ],
    "created": 1796389413077
  },
  {
    "id": "clover-club",
    "name": "Clover Club",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "fruity",
      "creamy"
    ],
    "glass": "coupe",
    "color": "#e58aa0",
    "ice": "None (served up)",
    "garnish": "Raspberries",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Raspberry syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Egg white",
        "amount": 1,
        "unit": "piece"
      }
    ],
    "steps": [
      "Add everything to a shaker without ice and shake hard.",
      "Add ice and shake again until chilled.",
      "Double strain into a chilled coupe."
    ],
    "created": 1796389413078
  },
  {
    "id": "cuba-libre",
    "name": "Cuba Libre",
    "spirit": "rum",
    "method": "built",
    "styles": [
      "bubbly"
    ],
    "flavors": [
      "refreshing",
      "sweet",
      "citrusy"
    ],
    "glass": "highball",
    "color": "#7a4a2a",
    "ice": "Fresh cubes",
    "garnish": "Lime wedge",
    "ingredients": [
      {
        "name": "White rum",
        "amount": 50,
        "unit": "ml"
      },
      {
        "name": "Cola",
        "amount": 120,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Fill a highball with ice and add the rum and lime juice.",
      "Top with cola and stir gently.",
      "Garnish with a lime wedge."
    ],
    "created": 1796389413079
  },
  {
    "id": "americano",
    "name": "Americano",
    "spirit": "aperitif",
    "method": "built",
    "styles": [
      "bitter",
      "bubbly"
    ],
    "flavors": [
      "bitter",
      "refreshing",
      "bubbly"
    ],
    "glass": "highball",
    "color": "#c4281f",
    "ice": "Fresh cubes",
    "garnish": "Orange slice",
    "ingredients": [
      {
        "name": "Campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Sweet vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Soda water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add the Campari and vermouth to a glass filled with ice.",
      "Top with soda water and stir gently.",
      "Garnish with an orange slice."
    ],
    "created": 1796389413080
  },
  {
    "id": "love-and-murder",
    "name": "Love and Murder",
    "spirit": "aperitif",
    "method": "shaken",
    "styles": [
      "sour",
      "bitter"
    ],
    "flavors": [
      "bitter",
      "herbal",
      "tart"
    ],
    "glass": "coupe",
    "color": "#d6453a",
    "ice": "None (served up)",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Green Chartreuse",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake hard until well chilled.",
      "Double strain into a chilled coupe."
    ],
    "notes": "By Nick Bennett at Porchlight, New York. An equal-parts sour. The source page is written for Faccia Brutto's aperitivo and Centerbe with ½ oz syrup; with Campari and Chartreuse it calls for ¾ oz. A pinch of salt or 4 drops of saline rounds it out. With Aperol in place of Campari it is sweeter, so use about ⅓ oz of 2:1 syrup; Génépy for Chartreuse is lighter. Source: More Savory Goods.",
    "created": 1796389413100
  },
  {
    "id": "electric-campari-sour",
    "name": "Electric Campari Sour",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour",
      "bitter"
    ],
    "flavors": [
      "bitter",
      "citrusy",
      "tart",
      "spiced"
    ],
    "glass": "coupe",
    "color": "#d9453a",
    "ice": "None (served up)",
    "garnish": "A dusting of sansho or black pepper",
    "art": ["foam"],
    "ingredients": [
      {
        "name": "Gin",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Campari",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Egg white",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with a pinch of sansho, without ice, and dry shake.",
      "Add ice and shake again until cold.",
      "Strain into a chilled coupe and dust with more sansho."
    ],
    "notes": "Made with Japanese gin and yuzu juice; lemon stands in for yuzu, and black pepper for sansho. Aperol can replace Campari. Source: More Savory Goods.",
    "created": 1796389413101
  },
  {
    "id": "queens-park-swizzle",
    "name": "Queen's Park Swizzle",
    "spirit": "rum",
    "method": "built",
    "styles": [
      "sour"
    ],
    "flavors": [
      "minty",
      "refreshing",
      "spiced"
    ],
    "glass": "highball",
    "color": "#c9a24a",
    "ice": "Crushed ice",
    "garnish": "Mint sprig",
    "ingredients": [
      {
        "name": "Demerara rum",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Mint leaves",
        "amount": 7,
        "unit": "leaves"
      },
      {
        "name": "Angostura bitters",
        "amount": 5,
        "unit": "dash"
      }
    ],
    "steps": [
      "Gently press the mint in the glass with the syrup.",
      "Add the rum and lime, then fill with crushed ice.",
      "Swizzle until the glass frosts, top with more ice and the bitters, and add a mint sprig."
    ],
    "notes": "A Trinidad classic from the Queen's Park Hotel. Havana Club 3 works for the rum, with about ½ oz of 2:1 syrup. Source: The Educated Barfly.",
    "created": 1796389413102
  },
  {
    "id": "royal-bermuda-yacht-club",
    "name": "Royal Bermuda Yacht Club",
    "spirit": "rum",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "spiced",
      "citrusy",
      "tart"
    ],
    "glass": "coupe",
    "color": "#d89a3a",
    "ice": "None (served up)",
    "garnish": "Lime wheel",
    "ingredients": [
      {
        "name": "Aged rum",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Velvet falernum",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Orange curaçao",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until well chilled.",
      "Strain into a chilled coupe."
    ],
    "notes": "A Trader Vic recipe. Falernum is the one bottle you may need to find. Source: The Educated Barfly.",
    "created": 1796389413103
  },
  {
    "id": "montana",
    "name": "Montana",
    "spirit": "rum",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "fruity"
    ],
    "glass": "coupe",
    "color": "#e8d8a0",
    "ice": "None (served up)",
    "garnish": "Dehydrated lime, optional",
    "ingredients": [
      {
        "name": "White rum",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Kirschwasser",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a chilled glass."
    ],
    "notes": "A Daiquiri with a cherry-brandy twist. Needs kirschwasser. Source: The Educated Barfly.",
    "created": 1796389413104
  },
  {
    "id": "the-smash",
    "name": "The Smash",
    "spirit": "brandy",
    "method": "built",
    "styles": [
      "sour"
    ],
    "flavors": [
      "minty",
      "refreshing",
      "citrusy"
    ],
    "glass": "rocks",
    "color": "#c98a3a",
    "ice": "Crushed ice",
    "garnish": "Mint sprig",
    "ingredients": [
      {
        "name": "Cognac or brandy",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Mint leaves",
        "amount": 7,
        "unit": "leaves"
      },
      {
        "name": "Lemon wedges",
        "amount": 4,
        "unit": "piece"
      },
      {
        "name": "Sugar cube",
        "amount": 1,
        "unit": "piece"
      }
    ],
    "steps": [
      "Muddle the lemon, sugar and mint in a glass.",
      "Add the brandy and ice and stir.",
      "Garnish with a mint sprig."
    ],
    "notes": "From Jerry Thomas's 1862 bartender's guide, an ancestor of the Mint Julep and Whiskey Smash. Source: The Educated Barfly.",
    "created": 1796389413105
  },
  {
    "id": "mezcal-rickey",
    "name": "Mezcal Rickey",
    "spirit": "mezcal",
    "method": "shaken",
    "styles": [
      "sour",
      "bubbly"
    ],
    "flavors": [
      "smoky",
      "refreshing",
      "tart",
      "bubbly"
    ],
    "glass": "highball",
    "color": "#d8e0b0",
    "ice": "Fresh ice",
    "garnish": "Lime wheel",
    "ingredients": [
      {
        "name": "Mezcal",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Soda water",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "steps": [
      "Shake the mezcal, lime and syrup with ice.",
      "Strain over fresh ice in a tall glass.",
      "Top with soda water and add a lime wheel."
    ],
    "notes": "Espolòn works in place of mezcal, without the smoke. Source: The Educated Barfly.",
    "created": 1796389413106
  },
  {
    "id": "quick-and-dirty-gimlet",
    "name": "Quick & Dirty Gimlet",
    "spirit": "gin",
    "method": "stirred",
    "styles": [
      "spirit-forward",
      "sour"
    ],
    "flavors": [
      "citrusy",
      "tart",
      "dry"
    ],
    "glass": "coupe",
    "color": "#d6e6a8",
    "ice": "None (served up)",
    "garnish": "Lime wheel",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Cocchi Americano",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Quick lime cordial",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Make the cordial: stir equal weights of lime juice and sugar until dissolved.",
      "Stir everything with ice until cold.",
      "Strain into a chilled coupe."
    ],
    "notes": "By Leandro DiMonriva, after Briggs Brown. Dry vermouth can stand in for Cocchi Americano. Source: The Educated Barfly.",
    "created": 1796389413107
  },
  {
    "id": "industry-sour",
    "name": "Industry Sour",
    "spirit": "aperitif",
    "method": "shaken",
    "styles": [
      "sour",
      "bitter"
    ],
    "flavors": [
      "bitter",
      "herbal",
      "minty"
    ],
    "glass": "coupe",
    "color": "#7a4a2a",
    "ice": "None (served up)",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Fernet-Branca",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Green Chartreuse",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake hard.",
      "Double strain into a chilled coupe."
    ],
    "notes": "By Ted Kilgore, St. Louis. Génépy stands in for Chartreuse; with 2:1 syrup use about ½ oz plus a splash of water. Source: The Educated Barfly and More Savory Goods.",
    "created": 1796389413108
  },
  {
    "id": "leap-year-cocktail",
    "name": "Leap Year Cocktail",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "spirit-forward"
    ],
    "flavors": [
      "boozy",
      "citrusy",
      "sweet"
    ],
    "glass": "coupe",
    "color": "#e0a24a",
    "ice": "None (served up)",
    "garnish": "Lemon twist",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Grand Marnier",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Sweet vermouth",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Double strain into a chilled coupe and add a lemon twist."
    ],
    "notes": "Harry Craddock created it for the Leap Year of 1928. Orange curaçao stands in for Grand Marnier. Source: The Educated Barfly.",
    "created": 1796389413109
  },
  {
    "id": "improved-whiskey-daisy-no-3",
    "name": "Improved Whiskey Daisy No. 3",
    "spirit": "whiskey",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "citrusy",
      "sweet",
      "spiced"
    ],
    "glass": "coupe",
    "color": "#d68a2e",
    "ice": "None (served up)",
    "garnish": "Lemon twist",
    "ingredients": [
      {
        "name": "Bourbon",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Rye whiskey",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Orgeat",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Double strain into a chilled coupe and add a lemon twist."
    ],
    "notes": "Rye plus J.P. Wiser's cover the two whiskeys. Needs orgeat. Source: The Educated Barfly.",
    "created": 1796389413110
  },
  {
    "id": "japanese-highball",
    "name": "Japanese Highball",
    "spirit": "whiskey",
    "method": "built",
    "styles": [
      "bubbly"
    ],
    "flavors": [
      "refreshing",
      "dry",
      "bubbly"
    ],
    "glass": "highball",
    "color": "#e8c878",
    "ice": "Clear ice",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Japanese whisky",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Soda water",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "steps": [
      "Chill the glass with ice and pour off the melt.",
      "Add the whisky, then top with very cold soda water.",
      "Stir once, gently."
    ],
    "notes": "Nikka Days is a good fit. Pour the soda down the side of the glass to keep the bubbles. Source: The Educated Barfly.",
    "created": 1796389413111
  },
  {
    "id": "gimlet-highball",
    "name": "Gimlet Highball",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour",
      "bubbly"
    ],
    "flavors": [
      "refreshing",
      "tart",
      "bubbly"
    ],
    "glass": "highball",
    "color": "#d6e6a8",
    "ice": "Fresh ice",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 10,
        "unit": "ml"
      },
      {
        "name": "Soda water",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "steps": [
      "Shake the gin, lime and syrup with ice.",
      "Strain over fresh ice in a tall glass.",
      "Top with soda water."
    ],
    "notes": "By Kiyoshi Shimbashi at Sanlúcar Bar. Syrup is about 2 barspoons. Source: The Educated Barfly.",
    "created": 1796389413112
  },
  {
    "id": "black-manhattan",
    "name": "Black Manhattan",
    "spirit": "whiskey",
    "method": "stirred",
    "styles": [
      "spirit-forward",
      "bitter"
    ],
    "flavors": [
      "boozy",
      "bitter",
      "rich"
    ],
    "glass": "coupe",
    "color": "#4a2418",
    "ice": "None (served up)",
    "garnish": "Brandied cherry",
    "ingredients": [
      {
        "name": "Rye whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Averna",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Angostura bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "steps": [
      "Add everything to a mixing glass with ice.",
      "Stir until cold.",
      "Strain into a chilled coupe and add a cherry."
    ],
    "notes": "By Todd Smith at Bourbon & Branch, 2005: a Manhattan with amaro in place of vermouth. Amaro Montenegro is lighter and more floral than Averna. Source: More Savory Goods.",
    "created": 1796389413113
  },
  {
    "id": "enzoni",
    "name": "Enzoni",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour",
      "bitter"
    ],
    "flavors": [
      "bitter",
      "fruity",
      "tart"
    ],
    "glass": "rocks",
    "color": "#b9473a",
    "ice": "One large cube",
    "garnish": "Skewered green grapes",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Green grapes",
        "amount": 5,
        "unit": "piece"
      }
    ],
    "steps": [
      "Muddle the grapes with the syrup in a shaker.",
      "Add the gin, Campari, lemon and ice, and shake.",
      "Double strain over a large cube."
    ],
    "notes": "By Vincenzo Errico. Aperol works for Campari, but cut the syrup to about ¼ oz. Source: More Savory Goods.",
    "created": 1796389413114
  },
  {
    "id": "siesta",
    "name": "Siesta",
    "spirit": "tequila",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "citrusy",
      "bitter"
    ],
    "glass": "coupe",
    "color": "#e86a4a",
    "ice": "None (served up)",
    "garnish": "Lime twist",
    "ingredients": [
      {
        "name": "Tequila blanco",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Campari",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Fresh grapefruit juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Rich syrup (2:1)",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a chilled coupe and add a lime twist."
    ],
    "notes": "By Katie Stipe, 2006. A few drops of saline are optional. With 1:1 simple syrup, use about ¾ oz. Aperol can replace Campari, with about ⅓ oz of rich syrup. Source: More Savory Goods.",
    "created": 1796389413115
  },
  {
    "id": "amaretto-sour-with-campari",
    "name": "Amaretto Sour with Campari",
    "spirit": "aperitif",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "sweet",
      "tart",
      "bitter"
    ],
    "glass": "rocks",
    "color": "#c8683a",
    "ice": "Fresh ice",
    "garnish": "Brandied cherry",
    "art": ["foam", "cherry"],
    "ingredients": [
      {
        "name": "Amaretto",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Campari",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "name": "Egg white",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker without ice and dry shake.",
      "Add ice and shake again until cold.",
      "Strain over fresh ice and add a cherry."
    ],
    "notes": "Aperol works for the Campari. Source: More Savory Goods.",
    "created": 1796389413116
  },
  {
    "id": "aperitivo-and-soda",
    "name": "Aperitivo and Soda",
    "spirit": "aperitif",
    "method": "shaken",
    "styles": [
      "bitter",
      "bubbly"
    ],
    "flavors": [
      "bitter",
      "refreshing",
      "bubbly"
    ],
    "glass": "highball",
    "color": "#e8643a",
    "ice": "Fresh ice",
    "garnish": "Lemon twist",
    "ingredients": [
      {
        "name": "Campari",
        "amount": 75,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Soda water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "steps": [
      "Shake the aperitif and lemon with ice.",
      "Strain over fresh ice.",
      "Top with soda water and add a lemon twist."
    ],
    "notes": "Written with a bitter red aperitif (Faccia Brutto preferred) and yuzu juice; lemon stands in for yuzu. Drier aperitifs work best, so Campari over Aperol, but Aperol still makes a softer, sweeter version. Source: More Savory Goods.",
    "created": 1796389413117
  },
  {
    "id": "irish-coffee",
    "name": "Irish Coffee",
    "spirit": "whiskey",
    "method": "built",
    "styles": [
      "rich"
    ],
    "flavors": [
      "coffee",
      "creamy",
      "rich"
    ],
    "glass": "wine",
    "color": "#6a3a1e",
    "ice": "None",
    "garnish": "Freshly grated nutmeg",
    "ingredients": [
      {
        "name": "Irish whiskey",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Hot coffee, sweetened",
        "amount": 120,
        "unit": "ml"
      },
      {
        "name": "Heavy cream, lightly whipped",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Warm a stemmed glass with hot water, then empty it.",
      "Add the whiskey and sweetened coffee and stir.",
      "Float lightly whipped cream over the back of a spoon and grate nutmeg on top."
    ],
    "notes": "The Dead Rabbit version. J.P. Wiser's stands in for Irish whiskey. Traditionally served in a mug or stemmed glass. Source: The Educated Barfly.",
    "created": 1796389413118
  },
  {
    "id": "hemingway-daiquiri",
    "name": "Hemingway Daiquiri",
    "spirit": "rum",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "citrusy",
      "refreshing"
    ],
    "glass": "coupe",
    "color": "#f0c8c0",
    "ice": "None (served up)",
    "garnish": "None",
    "ingredients": [
      {
        "name": "White rum",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Fresh grapefruit juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Maraschino liqueur",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a chilled coupe."
    ],
    "notes": "La Floridita No. 3. There is no sugar; the maraschino sweetens it. Source: The Educated Barfly.",
    "created": 1796389413119
  },
  {
    "id": "ward-eight",
    "name": "Ward Eight",
    "spirit": "whiskey",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "fruity",
      "citrusy"
    ],
    "glass": "coupe",
    "color": "#c8403a",
    "ice": "None (served up)",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Rye whiskey",
        "amount": 52.5,
        "unit": "ml"
      },
      {
        "name": "Grenadine",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Fresh orange juice",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a chilled coupe."
    ],
    "notes": "A Boston classic, here in Chad Arnholt's proportions. Use the homemade grenadine from the Prep section. Source: The Educated Barfly.",
    "created": 1796389413120
  },
  {
    "id": "bushwick",
    "name": "Bushwick",
    "spirit": "whiskey",
    "method": "stirred",
    "styles": [
      "spirit-forward",
      "bitter"
    ],
    "flavors": [
      "boozy",
      "bitter",
      "herbal"
    ],
    "glass": "coupe",
    "color": "#7a2a22",
    "ice": "None (served up)",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Rye whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Sweet vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Amaro Lucano",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "name": "Maraschino liqueur",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a mixing glass with ice.",
      "Stir until cold.",
      "Strain into a chilled coupe."
    ],
    "notes": "By Phil Ward at Mayahuel, 2009. Amaro Montenegro stands in for Lucano. Source: The Educated Barfly.",
    "created": 1796389413121
  },
  {
    "id": "joy-division",
    "name": "Joy Division",
    "spirit": "gin",
    "method": "stirred",
    "styles": [
      "spirit-forward"
    ],
    "flavors": [
      "boozy",
      "dry",
      "herbal"
    ],
    "glass": "coupe",
    "color": "#e8e0b0",
    "ice": "None (served up)",
    "garnish": "Orange twist",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Dry vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Cointreau",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Absinthe",
        "amount": 3,
        "unit": "dash"
      }
    ],
    "steps": [
      "Add everything to a mixing glass with ice.",
      "Stir until cold.",
      "Strain into a chilled coupe and add an orange twist."
    ],
    "notes": "By Phil Ward at Death & Co, 2008. Orange curaçao stands in for Cointreau. Source: The Educated Barfly.",
    "created": 1796389413122
  },
  {
    "id": "army-and-navy",
    "name": "Army & Navy",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "sweet",
      "spiced"
    ],
    "glass": "coupe",
    "color": "#e8d8a0",
    "ice": "None (served up)",
    "garnish": "Lemon twist",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Orgeat",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Angostura bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a chilled coupe and add a lemon twist."
    ],
    "notes": "A 1948 David Embry recipe, a gin sour with orgeat. Source: The Educated Barfly.",
    "created": 1796389413123
  },
  {
    "id": "trinidad-sour",
    "name": "Trinidad Sour",
    "spirit": "aperitif",
    "method": "shaken",
    "styles": [
      "sour",
      "bitter"
    ],
    "flavors": [
      "bitter",
      "spiced",
      "tart"
    ],
    "glass": "coupe",
    "color": "#a83a22",
    "ice": "None (served up)",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Angostura bitters",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Rye whiskey",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Orgeat",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a chilled coupe."
    ],
    "notes": "By Giuseppe Gonzalez at Clover Club, about 2008. Bitters are the base, so it uses about 1½ oz per drink and a bottle goes fast. Source: The Educated Barfly.",
    "created": 1796389413124
  },
  {
    "id": "rye-revival",
    "name": "Rye Revival",
    "spirit": "whiskey",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "fruity",
      "spiced"
    ],
    "glass": "coupe",
    "color": "#8a2a4a",
    "ice": "None (served up)",
    "garnish": "Lemon half-wheel",
    "ingredients": [
      {
        "name": "Rye whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Crème de mûre",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Angostura bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a glass and add a lemon half-wheel."
    ],
    "notes": "By Leandro DiMonriva. Crème de mûre is blackberry liqueur. Source: The Educated Barfly.",
    "created": 1796389413125
  },
  {
    "id": "pago-pago",
    "name": "Pago Pago",
    "spirit": "rum",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "fruity",
      "herbal"
    ],
    "glass": "coupe",
    "color": "#d8e08a",
    "ice": "None (served up)",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Aged rum",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Green Chartreuse",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Crème de cacao",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "name": "Fresh pineapple chunks",
        "amount": 80,
        "unit": "g"
      }
    ],
    "steps": [
      "Muddle the pineapple in a shaker.",
      "Add the other ingredients and ice, and shake.",
      "Double strain into a chilled coupe."
    ],
    "notes": "A tiki drink. Génépy stands in for Chartreuse. About half a cup of cubed pineapple. Source: The Educated Barfly.",
    "created": 1796389413126
  },
  {
    "id": "prince-henry-punch",
    "name": "Prince Henry Punch",
    "spirit": "rum",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "fruity",
      "spiced"
    ],
    "glass": "rocks",
    "color": "#c0384a",
    "ice": "Crushed ice",
    "garnish": "Mint sprig",
    "ingredients": [
      {
        "name": "Rhum agricole",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Aged rum",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Green Chartreuse",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Raspberry syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Angostura bitters",
        "amount": 6,
        "unit": "dash"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain over crushed ice and add a mint sprig."
    ],
    "notes": "Havana Club 3 stands in for the agricole and Génépy for Chartreuse. Source: The Educated Barfly.",
    "created": 1796389413127
  },
  {
    "id": "closing-argument",
    "name": "Closing Argument",
    "spirit": "mezcal",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "smoky",
      "herbal",
      "tart"
    ],
    "glass": "coupe",
    "color": "#c8d890",
    "ice": "None (served up)",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Mezcal",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Maraschino liqueur",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Green Chartreuse",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a chilled coupe."
    ],
    "notes": "An equal-parts riff on the Last Word. The Ultima Palabra adds ¾ oz of pineapple juice. Génépy stands in for Chartreuse. Source: More Savory Goods.",
    "created": 1796389413128
  },
  {
    "id": "western-sour",
    "name": "Western Sour",
    "spirit": "whiskey",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "citrusy",
      "spiced"
    ],
    "glass": "rocks",
    "color": "#e8a84a",
    "ice": "One large cube",
    "garnish": "Lime coin",
    "ingredients": [
      {
        "name": "Bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Fresh grapefruit juice, acid-adjusted",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Velvet falernum",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Cane syrup",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add 4 g citric acid per 100 g of grapefruit juice and stir to dissolve.",
      "Shake everything with ice.",
      "Strain over a large cube and express a lime coin."
    ],
    "notes": "A pinch of salt or a dash of saline finishes it. Source: More Savory Goods.",
    "created": 1796389413129
  },
  {
    "id": "nuclear-daiquiri",
    "name": "Nuclear Daiquiri",
    "spirit": "rum",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "herbal",
      "citrusy"
    ],
    "glass": "coupe",
    "color": "#a8e03a",
    "ice": "None (served up)",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Overproof rum",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Green Chartreuse",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Velvet falernum",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a chilled coupe."
    ],
    "notes": "By Gregor de Gruyther at Lab Bar, London. Génépy stands in for Chartreuse. Source: More Savory Goods.",
    "created": 1796389413130
  },
  {
    "id": "white-negroni-sour",
    "name": "White Negroni Sour",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour",
      "bitter"
    ],
    "flavors": [
      "bitter",
      "tart",
      "herbal"
    ],
    "glass": "rocks",
    "color": "#e8dc8a",
    "ice": "One large cube",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Cocchi Americano",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Navy-strength gin",
        "amount": 37.5,
        "unit": "ml"
      },
      {
        "name": "Suze",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Gum syrup",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice and a few dashes of foaming bitters, if you have them.",
      "Shake hard.",
      "Strain over a large cube."
    ],
    "notes": "By Orlando Franklin McCray, 2022. Source: More Savory Goods.",
    "created": 1796389413131
  },
  {
    "id": "ferrarita",
    "name": "Ferrarita",
    "spirit": "aperitif",
    "method": "shaken",
    "styles": [
      "sour",
      "bitter"
    ],
    "flavors": [
      "bitter",
      "citrusy",
      "herbal"
    ],
    "glass": "coupe",
    "color": "#8a2a22",
    "ice": "None (served up)",
    "garnish": "Lime coin",
    "ingredients": [
      {
        "name": "Fernet-Branca",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Campari",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Cointreau",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Double strain into a chilled coupe and express a lime coin."
    ],
    "notes": "Equal parts. Orange curaçao stands in for Cointreau. Source: More Savory Goods.",
    "created": 1796389413132
  },
  {
    "id": "yuzu-salty-dog",
    "name": "Yuzu Salty Dog",
    "spirit": "gin",
    "method": "built",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "citrusy",
      "refreshing"
    ],
    "glass": "rocks",
    "color": "#e8b0a0",
    "ice": "One large cube",
    "garnish": "Salt rim",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 37.5,
        "unit": "ml"
      },
      {
        "name": "Fresh grapefruit juice",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Matcha",
        "amount": 0.25,
        "unit": "tsp"
      }
    ],
    "steps": [
      "Build the juices and syrup in a salt-rimmed glass.",
      "Shake the gin with the matcha and ice, then strain over a large cube.",
      "Stir gently."
    ],
    "notes": "After Julia Momose. Made with Japanese gin and yuzu juice; lemon stands in for yuzu. The matcha is a quarter teaspoon. Source: More Savory Goods.",
    "created": 1796389413133
  },
  {
    "id": "prize-fighter-no-1",
    "name": "Prize Fighter No. 1",
    "spirit": "aperitif",
    "method": "shaken",
    "styles": [
      "bitter"
    ],
    "flavors": [
      "bitter",
      "minty",
      "herbal"
    ],
    "glass": "coupe",
    "color": "#4a2418",
    "ice": "None (served up)",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Fernet-Branca",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Sweet vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Mint leaves",
        "amount": 7,
        "unit": "leaves"
      },
      {
        "name": "Lemon wedges",
        "amount": 3,
        "unit": "piece"
      }
    ],
    "steps": [
      "Muddle the mint and lemon wedges with the syrup.",
      "Add the rest and ice, and shake.",
      "Double strain into a chilled coupe."
    ],
    "notes": "By Nicholas Jarrett at Clover Club; the vermouth is Carpano Antica. Source: The Educated Barfly.",
    "created": 1796389413134
  },
  {
    "id": "20th-century",
    "name": "20th Century",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "citrusy",
      "sweet"
    ],
    "glass": "coupe",
    "color": "#e8d89a",
    "ice": "None (served up)",
    "garnish": "Lemon coin",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Cocchi Americano",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "White crème de cacao",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a small coupe and express a lemon coin."
    ],
    "notes": "A modern take on the 1937 classic, with Japanese gin and yuzu; lemon stands in for yuzu. Lillet works for Cocchi Americano. Source: More Savory Goods.",
    "created": 1796389413135
  },
  {
    "id": "matcha-old-fashioned",
    "name": "Matcha Old Fashioned",
    "spirit": "whiskey",
    "method": "built",
    "styles": [
      "spirit-forward"
    ],
    "flavors": [
      "boozy",
      "sweet",
      "herbal"
    ],
    "glass": "rocks",
    "color": "#8a9a3a",
    "ice": "One large cube",
    "garnish": "Lemon peel",
    "ingredients": [
      {
        "name": "Japanese whisky",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Honey syrup (1:1)",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Matcha",
        "amount": 1.5,
        "unit": "g"
      }
    ],
    "steps": [
      "Chill the whisky beforehand if you can.",
      "Add the whisky and honey syrup to a matcha bowl, sift in the matcha and whisk until fully mixed.",
      "Pour over one large piece of ice and add a lemon peel."
    ],
    "notes": "Rich and matcha-forward at first, then it opens up as the ice melts. Use 1:1 honey syrup rather than 2:1; the extra water helps the matcha whisk in. Nikka Days is a good whisky here. Source: More Savory Goods.",
    "created": 1796389413200
  },
  {
    "id": "bamboo-grove",
    "name": "Bamboo Grove",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "herbal",
      "citrusy",
      "tart"
    ],
    "glass": "rocks",
    "color": "#b5c75a",
    "ice": "One large cube",
    "garnish": "Lemon peel",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice or yuzu juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Orgeat",
        "amount": 20,
        "unit": "ml"
      },
      {
        "name": "Matcha",
        "amount": 0.25,
        "unit": "tsp"
      }
    ],
    "steps": [
      "Add the matcha to a shaker first, then everything else.",
      "Dry shake or use a milk frother to mix the matcha in fully.",
      "Shake with ice until cold and pour into a teacup or rocks glass over a large cube. Add a lemon peel."
    ],
    "notes": "Nutty and floral from the orgeat and gin, with grassy, lightly bitter matcha. Written with Japanese gin and yuzu super juice; Beefeater and lemon are the easy swaps. Source: More Savory Goods.",
    "created": 1796389413201
  },
  {
    "id": "matcha-lift",
    "name": "Matcha Lift",
    "spirit": "rum",
    "method": "shaken",
    "styles": [
      "rich"
    ],
    "flavors": [
      "creamy",
      "sweet",
      "fruity",
      "bubbly"
    ],
    "glass": "highball",
    "color": "#c9b86a",
    "ice": "None",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Dark rum",
        "amount": 37.5,
        "unit": "ml"
      },
      {
        "name": "Licor 43",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Banana liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Heavy cream",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Matcha",
        "amount": 0.25,
        "unit": "tsp"
      },
      {
        "name": "Soda water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything except the soda to a shaker with ice and shake until cold.",
      "Pour the drink into a fizz glass or tumbler, then pour in some soda.",
      "Wait about 15 seconds for the foam to settle, then add a little more soda to lift it over the rim."
    ],
    "notes": "A creamy, fizzy drink. The matcha on the page is cacao-forward; a grassier matcha lets the rum and banana come through more. Source: More Savory Goods.",
    "created": 1796389413202
  },
  {
    "id": "matcha-medicine",
    "name": "Matcha Medicine",
    "spirit": "rum",
    "method": "shaken",
    "styles": [],
    "flavors": [
      "fruity",
      "sweet",
      "herbal",
      "refreshing"
    ],
    "glass": "highball",
    "color": "#d6b84a",
    "ice": "Pebble ice",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Dark rum",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Pineapple juice",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Fresh orange juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Cream of coconut",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Coconut water",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Matcha",
        "amount": 2,
        "unit": "g"
      }
    ],
    "steps": [
      "Shake the rum, pineapple juice, orange juice and cream of coconut with ice until cold.",
      "Whisk the matcha into the coconut water until frothy.",
      "Fill a tall glass with pebble ice, pour in the cocktail, then layer the matcha over the top."
    ],
    "notes": "A tropical drink with the sweetness dialled back. The matcha brings earthy bitterness against the sweet base. Source: More Savory Goods.",
    "created": 1796389413203
  },
  {
    "id": "tea-ceremony",
    "name": "Tea Ceremony",
    "spirit": "whiskey",
    "method": "stirred",
    "styles": [
      "spirit-forward"
    ],
    "flavors": [
      "herbal",
      "sweet",
      "rich"
    ],
    "glass": "rocks",
    "color": "#c8a85a",
    "ice": "One large cube",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Japanese whisky",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "White crème de cacao",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Warm coconut water",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Matcha",
        "amount": 2,
        "unit": "barspoon"
      }
    ],
    "steps": [
      "Stir the whisky and crème de cacao with ice until cold.",
      "Whisk the matcha into the warm coconut water until foamy.",
      "Add a large cube to a rocks glass, pour in the whisky base and layer the matcha over the top. Stir briefly."
    ],
    "notes": "Warm, slightly sweet whisky with cacao behind it, and bitter, toasted matcha on top. Source: More Savory Goods.",
    "created": 1796389413204
  },
  {
    "id": "speak-low",
    "name": "Speak Low",
    "spirit": "rum",
    "method": "shaken",
    "styles": [
      "spirit-forward"
    ],
    "flavors": [
      "herbal",
      "sweet",
      "boozy"
    ],
    "glass": "rocks",
    "color": "#b08a4a",
    "ice": "Fresh cubes",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Aged rum",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "White rum",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "PX sherry",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Matcha",
        "amount": 1,
        "unit": "tsp"
      }
    ],
    "steps": [
      "Whisk the matcha with the two rums in a bowl, or use a milk frother.",
      "Strain into a shaker, add the PX sherry and fill with ice.",
      "Shake until cold and pour into a rocks glass with ice."
    ],
    "notes": "By Shingo Gokan, who won the 2012 Bacardi competition with it before opening the Speak Low bar in Shanghai. A rum old fashioned with matcha and sherry as the sweetener: velvety, nutty and not too sweet. Source: More Savory Goods.",
    "created": 1796389413205
  },
  {
    "id": "rum-matcha-sour",
    "name": "Rum Matcha Sour",
    "spirit": "rum",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "herbal",
      "fruity"
    ],
    "glass": "rocks",
    "color": "#a8c25a",
    "ice": "Pebble ice",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Rhum agricole",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Orgeat",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Coconut liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Matcha",
        "amount": 0.5,
        "unit": "tsp"
      }
    ],
    "steps": [
      "Fine strain the matcha into a shaker so it does not clump, then add everything else.",
      "Add pebble ice and shake hard for 20 to 30 seconds.",
      "Dump into a glass and top with more pebble ice."
    ],
    "notes": "By Leandro diMonriva. A whip shake with crushed ice in the tin. Havana Club 3 stands in for the agricole. Source: The Educated Barfly.",
    "created": 1796389413206
  },
  {
    "id": "green-banana",
    "name": "Green Banana",
    "spirit": "rum",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "tart",
      "fruity",
      "herbal"
    ],
    "art": [
      "foam"
    ],
    "glass": "coupe",
    "color": "#c8d86a",
    "ice": "None (served up)",
    "garnish": "A sprinkle of matcha",
    "ingredients": [
      {
        "name": "Rum",
        "amount": 60,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 22,
        "unit": "ml"
      },
      {
        "name": "Banana liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Banana oleo-saccharum",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Matcha",
        "amount": 0.25,
        "unit": "tsp"
      },
      {
        "name": "Egg white",
        "amount": 1,
        "unit": "piece"
      }
    ],
    "steps": [
      "Add everything to a shaker and dry shake for 8 to 10 seconds.",
      "Add one large ice cube and one small cube, and shake until the small cube has melted.",
      "Double strain into a chilled coupe and sprinkle matcha on top."
    ],
    "notes": "An original by Leandro DiMonriva. The oleo-saccharum is banana peel macerated in sugar. Source: The Educated Barfly.",
    "created": 1796389413207
  },
  {
    "id": "hishimochi-bitters-and-soda",
    "name": "Hishimochi Bitters and Soda",
    "spirit": "aperitif",
    "method": "built",
    "styles": [
      "bubbly",
      "bitter"
    ],
    "flavors": [
      "bitter",
      "herbal",
      "refreshing",
      "bubbly"
    ],
    "glass": "highball",
    "color": "#d58aa0",
    "ice": "Pebble ice",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Matcha",
        "amount": 0.25,
        "unit": "tsp"
      },
      {
        "name": "Hot water",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 22,
        "unit": "ml"
      },
      {
        "name": "Soda water",
        "amount": 90,
        "unit": "ml"
      },
      {
        "name": "Peychaud's bitters",
        "amount": 6,
        "unit": "dash"
      }
    ],
    "steps": [
      "Fill a Collins glass with pebble ice.",
      "Whisk the matcha with the hot water into a paste, then whisk in the syrup.",
      "Pour the water out of the glass, then add the matcha mixture.",
      "Pour the soda in slowly so it layers on top, add more ice and dash the bitters over the top."
    ],
    "notes": "By Julia Momosé of Kumiko in Chicago, from her book The Way of the Cocktail. A zero-spirit layered drink named after the pink, white and green Girls' Day sweet. Source: The Educated Barfly.",
    "created": 1796389413208
  },
  {
    "id": "hoji-wari",
    "name": "Hoji-Wari",
    "spirit": "whiskey",
    "method": "built",
    "styles": [],
    "flavors": [
      "refreshing",
      "dry"
    ],
    "glass": "highball",
    "color": "#a8683a",
    "ice": "One large ice spear",
    "garnish": "Lemon coin",
    "ingredients": [
      {
        "name": "Japanese whisky",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Green tea umeshu, optional",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Hojicha cordial",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "steps": [
      "Make the cordial: steep 15 g hojicha in 500 ml hot water for 10 minutes and strain. Stir in 75 g sugar and 2.5 g citric acid until dissolved, and keep it in the fridge.",
      "Add the whisky, umeshu and cordial to a highball glass.",
      "Add a large ice spear, give it a brief stir and express a lemon coin."
    ],
    "notes": "Mizuwari is the Japanese way of cutting whisky with water; this swaps the water for hojicha cordial. Roasty and nutty, with the tea doing most of the talking. Keep the citric acid in the cordial so it does not go flat. Source: More Savory Goods.",
    "created": 1796389413209
  },
  {
    "id": "all-in",
    "name": "All In",
    "spirit": "whiskey",
    "method": "stirred",
    "styles": [
      "spirit-forward",
      "bitter"
    ],
    "flavors": [
      "boozy",
      "bitter",
      "dry",
      "rich"
    ],
    "glass": "rocks",
    "color": "#9e3426",
    "ice": "One large cube",
    "garnish": "Lemon coin",
    "ingredients": [
      {
        "name": "Rye whiskey",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Dry vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Campari",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Crème de cacao",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a mixing glass with ice.",
      "Stir until cold.",
      "Strain over a large cube and express a lemon coin over the top."
    ],
    "notes": "By Natasha David. A Boulevardier with dry vermouth in place of sweet and a little crème de cacao, so it ends lighter and drier, with dark chocolate on the finish. Source: More Savory Goods.",
    "created": 1796389413210
  },
  {
    "id": "bitter-mai-tai",
    "name": "Bitter Mai Tai",
    "spirit": "aperitif",
    "method": "shaken",
    "styles": [
      "sour",
      "bitter"
    ],
    "flavors": [
      "bitter",
      "tart",
      "fruity",
      "citrusy"
    ],
    "glass": "highball",
    "color": "#c8402f",
    "ice": "Crushed ice",
    "garnish": "Mint sprig",
    "ingredients": [
      {
        "name": "Campari",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Aged Jamaican rum",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Dry curaçao",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Orgeat",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lime juice",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Pour into a glass filled with crushed ice and add a mint sprig."
    ],
    "notes": "It started at Dram, a now-closed bar in Brooklyn. The Mai Tai shape of rum, curaçao, lime and orgeat, with a full 1½ oz of Campari in the lead. Source: More Savory Goods.",
    "created": 1796389413211
  },
  {
    "id": "necromancer",
    "name": "Necromancer",
    "spirit": "aperitif",
    "method": "shaken",
    "styles": [
      "sour"
    ],
    "flavors": [
      "herbal",
      "tart",
      "citrusy"
    ],
    "glass": "coupe",
    "color": "#cfe0a8",
    "ice": "None (served up)",
    "garnish": "None",
    "ingredients": [
      {
        "name": "Absinthe",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Lillet Blanc",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Elderflower liqueur",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Gin",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a chilled coupe."
    ],
    "notes": "A close cousin of the Corpse Reviver No. 2 that flips it: a full measure of absinthe and only a dash of gin. The elderflower softens the anise, so it drinks smoother than it reads. Source: More Savory Goods.",
    "created": 1796389413212
  },
  {
    "id": "pamplemousse-75",
    "name": "Pamplemousse 75",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour",
      "bubbly"
    ],
    "flavors": [
      "bubbly",
      "citrusy",
      "bitter",
      "refreshing"
    ],
    "glass": "wine",
    "color": "#f0a08a",
    "ice": "None (served up)",
    "garnish": "Grapefruit peel",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Fresh grapefruit juice, acid-adjusted",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Simple syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Campari",
        "amount": 1,
        "unit": "barspoon"
      },
      {
        "name": "Sparkling wine",
        "amount": 1,
        "unit": "top"
      }
    ],
    "steps": [
      "Add 4 g citric acid per 100 ml of grapefruit juice and stir to dissolve.",
      "Shake the gin, grapefruit, syrup and Campari with ice.",
      "Strain into a flute, top with sparkling wine and add a grapefruit peel."
    ],
    "notes": "A French 75 with grapefruit in place of lemon. The citric acid brings the grapefruit up to lemon's sourness, and the barspoon of Campari makes it taste more like grapefruit. Source: More Savory Goods.",
    "created": 1796389413213
  },
  {
    "id": "peach-15",
    "name": "Peach 15",
    "spirit": "brandy",
    "method": "shaken",
    "styles": [
      "sour",
      "bubbly"
    ],
    "flavors": [
      "fruity",
      "bubbly",
      "refreshing",
      "tart"
    ],
    "glass": "highball",
    "color": "#f2b27a",
    "ice": "Fresh ice",
    "garnish": "Mint sprig and peach slices",
    "ingredients": [
      {
        "name": "Cognac",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Peach liqueur",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "Prosecco",
        "amount": 1,
        "unit": "top"
      }
    ],
    "steps": [
      "Shake the cognac, peach liqueur and lemon with ice.",
      "Strain into a tall glass over fresh ice.",
      "Top with Prosecco and add mint and peach slices."
    ],
    "notes": "Giovanni Bonizonni's recipe, by way of Difford's Guide. This version uses more peach liqueur than the original and a drier Prosecco. Source: More Savory Goods.",
    "created": 1796389413214
  },
  {
    "id": "jasmine",
    "name": "Jasmine",
    "spirit": "gin",
    "method": "shaken",
    "styles": [
      "sour",
      "bitter"
    ],
    "flavors": [
      "tart",
      "citrusy",
      "bitter",
      "refreshing"
    ],
    "glass": "coupe",
    "color": "#f2a8a0",
    "ice": "None (served up)",
    "garnish": "Lemon twist",
    "ingredients": [
      {
        "name": "Gin",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "name": "Cointreau",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "name": "Campari",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until cold.",
      "Strain into a chilled coupe and add a lemon twist."
    ],
    "notes": "By Paul Harrington, named for a regular called Matt Jasmine, so there is no jasmine in it. The small dose of Campari tastes more like grapefruit than bitter. 3 drops of saline are optional. More Savory Goods tops it with a jasmine tea foam made in a cream whipper; this is the original without it. Source: More Savory Goods.",
    "created": 1796389413215
  },
  {
    "id": "aperitiki",
    "name": "Aperitiki",
    "spirit": "aperitif",
    "method": "built",
    "styles": [
      "bitter"
    ],
    "flavors": [
      "bitter",
      "fruity",
      "refreshing",
      "creamy"
    ],
    "glass": "highball",
    "color": "#ee8a4a",
    "ice": "Fresh ice",
    "garnish": "None",
    "art": [
      "foam"
    ],
    "ingredients": [
      {
        "name": "Campari",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Pineapple juice",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "steps": [
      "Shake the pineapple juice hard in a sealed jar or shaker, or froth it for about 5 seconds, until foamy.",
      "Add the Campari and half the juice to a highball glass with ice.",
      "Froth the rest of the juice again and pour it on top."
    ],
    "notes": "A two-ingredient, low-alcohol take on the Jungle Bird's Campari and pineapple. Written for any bitter red aperitif; Aperol makes it sweeter and softer. Source: More Savory Goods.",
    "created": 1796389413216
  }
];
