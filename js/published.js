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
        "name": "Gin",
        "amount": 45,
        "unit": "ml"
      },
      {
        "name": "Maraschino liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "name": "Fresh lemon juice",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Add everything to a shaker with ice.",
      "Shake until well chilled.",
      "Double strain into a chilled coupe."
    ],
    "notes": "The original recipe adds a little crème de violette for the pale sky colour; without it the drink is still a classic.",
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
  }
];
