// Собрано из данных приложения: полки карусели и три бесплатных рецепта.
export const RING = {"veg": ["tomato", "cucumber", "carrot", "pepper", "broccoli", "salad", "potato", "onion"], "fruit": ["banana", "apple", "orange", "grapes", "strawberry", "avocado", "lemon"], "dairy": ["milk", "eggs", "butter", "cheese", "yogurt", "feta", "quark"], "bread": ["bread", "baguette", "croissant", "cookies", "chocolate", "honey"], "drink": ["coffee", "tea", "juice", "water", "wine", "pasta", "rice"]};
export const RECIPES = [
 {
  "id": "shakshuka",
  "t": 20,
  "eur": 1.8,
  "kc": 460,
  "prot": 27,
  "n": {
   "ru": "Шакшука с фетой и шпинатом",
   "en": "Shakshuka with feta and spinach",
   "de": "Shakshuka mit Feta und Spinat"
  },
  "st": {
   "ru": [
    "Обжарьте лук и чеснок 3 минуты.",
    "Добавьте томаты, паприку и кумин, тушите 5 минут.",
    "Вмешайте шпинат, сделайте в соусе ямки и вбейте яйца.",
    "Накройте крышкой на 5–6 минут, посыпьте фетой."
   ],
   "en": [
    "Fry the onion and garlic for 3 minutes.",
    "Add the tomatoes, paprika and cumin and simmer for 5 minutes.",
    "Stir in the spinach, make wells in the sauce and crack in the eggs.",
    "Cover for 5–6 minutes and sprinkle with feta."
   ],
   "de": [
    "Zwiebel und Knoblauch 3 Minuten anbraten.",
    "Tomaten, Paprikapulver und Kreuzkümmel dazugeben, 5 Minuten köcheln.",
    "Spinat unterrühren, Mulden in die Soße drücken und die Eier hineinschlagen.",
    "5–6 Minuten zugedeckt garen, mit Feta bestreuen."
   ]
  },
  "ing": [
   {
    "id": "eggs",
    "u": "шт",
    "q": 4,
    "need": {
     "ru": "4 шт",
     "en": "4 pcs",
     "de": "4 Stk."
    }
   },
   {
    "id": "tomatocan",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "400 г",
     "en": "400 g",
     "de": "400 g"
    }
   },
   {
    "id": "spinach",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "150 г",
     "en": "150 g",
     "de": "150 g"
    }
   },
   {
    "id": "feta",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "80 г",
     "en": "80 g",
     "de": "80 g"
    }
   },
   {
    "id": "onion",
    "u": "шт",
    "q": 1,
    "need": {
     "ru": "100 г",
     "en": "100 g",
     "de": "100 g"
    }
   },
   {
    "id": "garlic",
    "u": "шт",
    "q": 1,
    "need": {
     "ru": "10 г",
     "en": "10 g",
     "de": "10 g"
    }
   },
   {
    "id": "paprika",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "4 г",
     "en": "4 g",
     "de": "4 g"
    }
   },
   {
    "id": "cumin",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "2 г",
     "en": "2 g",
     "de": "2 g"
    }
   },
   {
    "id": "salt",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "4 г",
     "en": "4 g",
     "de": "4 g"
    }
   },
   {
    "id": "oliveoil",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "20 г",
     "en": "20 g",
     "de": "20 g"
    }
   }
  ]
 },
 {
  "id": "carbonara",
  "t": 20,
  "eur": 1.3,
  "kc": 735,
  "prot": 34,
  "n": {
   "ru": "Паста карбонара",
   "en": "Pasta carbonara",
   "de": "Spaghetti Carbonara"
  },
  "st": {
   "ru": [
    "Сварите спагетти в подсоленной воде.",
    "Обжарьте бекон до хруста.",
    "Взбейте яйцо с сыром и перцем.",
    "Смешайте горячую пасту с беконом, снимите с огня и вмешайте яичную смесь."
   ],
   "en": [
    "Cook the spaghetti in salted water.",
    "Fry the bacon until crisp.",
    "Whisk the egg with the cheese and pepper.",
    "Toss the hot pasta with the bacon, take off the heat and stir in the egg mixture."
   ],
   "de": [
    "Spaghetti in Salzwasser kochen.",
    "Speck knusprig braten.",
    "Ei mit Käse und Pfeffer verquirlen.",
    "Heiße Nudeln mit dem Speck mischen, vom Herd nehmen und die Eimischung unterrühren."
   ]
  },
  "ing": [
   {
    "id": "spaghetti",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "200 г",
     "en": "200 g",
     "de": "200 g"
    }
   },
   {
    "id": "bacon",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "100 г",
     "en": "100 g",
     "de": "100 g"
    }
   },
   {
    "id": "eggs",
    "u": "шт",
    "q": 2,
    "need": {
     "ru": "2 шт",
     "en": "2 pcs",
     "de": "2 Stk."
    }
   },
   {
    "id": "gratedcheese",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "50 г",
     "en": "50 g",
     "de": "50 g"
    }
   },
   {
    "id": "blackpepper",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "2 г",
     "en": "2 g",
     "de": "2 g"
    }
   },
   {
    "id": "salt",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "4 г",
     "en": "4 g",
     "de": "4 g"
    }
   }
  ]
 },
 {
  "id": "oatbowl",
  "t": 10,
  "eur": 1.25,
  "kc": 523,
  "prot": 14,
  "n": {
   "ru": "Овсянка на овсяном молоке с бананом",
   "en": "Oat-milk porridge with banana",
   "de": "Haferbrei mit Hafermilch und Banane"
  },
  "st": {
   "ru": [
    "Залейте овсянку овсяным молоком и варите 4–5 минут, помешивая.",
    "Добавьте корицу.",
    "Нарежьте банан кружочками.",
    "Выложите кашу в тарелку, сверху банан, голубику и рубленые орехи."
   ],
   "en": [
    "Cook the oats in the oat milk for 4–5 minutes, stirring.",
    "Stir in the cinnamon.",
    "Slice the banana.",
    "Spoon into a bowl and top with banana, blueberries and chopped nuts."
   ],
   "de": [
    "Haferflocken in der Hafermilch 4–5 Minuten unter Rühren köcheln.",
    "Zimt einrühren.",
    "Banane in Scheiben schneiden.",
    "In eine Schale geben, mit Banane, Heidelbeeren und gehackten Nüssen belegen."
   ]
  },
  "ing": [
   {
    "id": "oats",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "120 г",
     "en": "120 g",
     "de": "120 g"
    }
   },
   {
    "id": "oatmilk",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "400 г",
     "en": "400 g",
     "de": "400 g"
    }
   },
   {
    "id": "banana",
    "u": "г",
    "q": 200,
    "need": {
     "ru": "200 г",
     "en": "200 g",
     "de": "200 g"
    }
   },
   {
    "id": "blueberry",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "100 г",
     "en": "100 g",
     "de": "100 g"
    }
   },
   {
    "id": "nuts",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "30 г",
     "en": "30 g",
     "de": "30 g"
    }
   },
   {
    "id": "cinnamon",
    "u": "уп",
    "q": 1,
    "need": {
     "ru": "2 г",
     "en": "2 g",
     "de": "2 g"
    }
   }
  ]
 }
];
// порядок картинок в img/products.webp, по 20 в ряду, клетка 144 px
export const PICS = "allpurpose almonds apple applepastry asparagus avocado bacon baguette bakingpaper banana basil basmati bathclean batteries bay beans bedsheet beef beer beer0 beet blackpepper blueberry bread broccoli butter cabbage cake camembert capsules carrot catfood catlitter cauliflower celery cheese cheeseswirl cherries cherrytom chicken chickpeas chili chips chocdark chocmilk chocnut chocolate cinnamon cleaner clingfilm coconut coffee coffeebeans coffeeinst coldcuts conditioner cookies corn cornflakes cottage cottonpads cottonswabs cream creamcheese croissant cucumber cumin curry deo diapers dishsalt dishsoap dishtabs dogfood draincleaner drinkyog eggplant eggs energy facemask fennel feta fish fishsticks flour foil freezerbags fries frozberries frozveg fusilli garlic garlicpow ginger glassclean gnocchi gouda grapes gratedcheese gummies ham handsoap honey hummus iceberg icecream icetea jam juice juiceapple juicemulti juiceorange kaki kefir ketchup kitchenroll kiwi lasagne laundry laundrygel laundrypow lebkuchen leek lemon lentils lime mandarin mango marjoram mayo meatany milk milk15 milk35 milklf milkrice mince mincebeef mincechick mincemix minceturkey mouthwash mozzarella muesli mushrooms mustard napkins nutmeg nuts nutspread oatmilk oats oliveoil onion onionred orange oregano pannacotta paprika parmesan pasta pastasauce peach peanutbutter pear peas penne pepper peppgreen peppred peppyellow pesto pils pineapple pizza pollock pork potato pretzels proteinpud pudding pumpkin quark radish raspberry razors rice ricebags rinseaid risotto rolls rucola rye sage salad saladcaesar saladgreek saladmix saladready saladshrimp salami salmon salt sauerkraut sausage sekt shampoo showergel shrimp soda softener sourcherry sourcream soy spaghetti spinach sponges springonion strawberry sugar sweetpot tea teablack teagreen teaherb tissues toast tofu toiletpaper tomato tomatocan tomvine toothbrush toothpaste tortellini trashbags tuna turkey turmeric vegmix vegoil vinegar water watermelon watersp waterstill wcclean weizen wetwipes wholegrain wine winered winerose winewhite wraps yogfruit yoggreek yogplain yogurt zucchini".split(' ');
