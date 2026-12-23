// EDIT HERE: restaurant name, WhatsApp, pricing, delivery zones, menu items and add-ons.
// Demo rates only. Replace with actual restaurant pricing; set demoMode to false before launch.
const SETTINGS = {
  "brand": {
    "ar": "بيت زيتون",
    "en": "Bayt Zaytoun"
  },
  "developerName": "KouraWeb",
  "developerWhatsapp": "96179177905",
  "developerPhone": "+961 79 17 79 05",
  "orderWhatsapp": "96179177905",
  "demoMode": true,
  "currency": {
    "ar": "ل.ل.",
    "en": "LBP"
  },
  "maxQty": 99,
  "zones": [
    {
      "id": "near",
      "name": {
        "ar": "المنطقة القريبة",
        "en": "Nearby area"
      },
      "fee": 100000
    },
    {
      "id": "extended",
      "name": {
        "ar": "المنطقة الأبعد",
        "en": "Extended area"
      },
      "fee": 200000
    },
    {
      "id": "other",
      "name": {
        "ar": "منطقة أخرى",
        "en": "Other area"
      },
      "fee": null
    }
  ]
};

const MENU = [
  {
    "id": "mezze",
    "name": {
      "ar": "المقبلات",
      "en": "Mezze"
    },
    "description": {
      "ar": "بداية شهية على الطريقة اللبنانية.",
      "en": "A delicious start, the Lebanese way."
    },
    "photo": "assets/food-0.webp",
    "items": [
      {
        "id": "mezze-1",
        "name": {
          "ar": "حمص بالشمندر",
          "en": "Beetroot Hummus"
        },
        "description": {
          "ar": "حمص ناعم، شمندر مشوي، زيت زيتون",
          "en": "Creamy hummus, roasted beetroot and olive oil"
        },
        "price": 280000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "mezze-2",
        "name": {
          "ar": "متبل الباذنجان",
          "en": "Moutabbal"
        },
        "description": {
          "ar": "باذنجان مشوي على النار، طحينة وحامض",
          "en": "Fire-roasted eggplant, tahini and lemon"
        },
        "price": 320000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "mezze-3",
        "name": {
          "ar": "ورق عنب",
          "en": "Stuffed Grape Leaves"
        },
        "description": {
          "ar": "أرز، بقدونس، طماطم ودبس رمان",
          "en": "Rice, parsley, tomatoes and pomegranate molasses"
        },
        "price": 350000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "mezze-4",
        "name": {
          "ar": "بطاطا حرة",
          "en": "Batata Harra"
        },
        "description": {
          "ar": "بطاطا مقرمشة، كزبرة وثوم وفلفل",
          "en": "Crispy potatoes, coriander, garlic and chili"
        },
        "price": 240000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "mezze-5",
        "name": {
          "ar": "كبة مقلية",
          "en": "Fried Kibbeh"
        },
        "description": {
          "ar": "برغل ولحم وصنوبر، ٤ قطع",
          "en": "Bulgur, meat and pine nuts, 4 pieces"
        },
        "price": 390000,
        "minQty": 1,
        "extras": []
      }
    ]
  },
  {
    "id": "grill",
    "name": {
      "ar": "المشاوي",
      "en": "Charcoal Grill"
    },
    "description": {
      "ar": "مشاوي على الفحم مع نكهة البيت.",
      "en": "Charcoal-grilled favorites with a homemade touch."
    },
    "photo": "assets/food-1.webp",
    "items": [
      {
        "id": "grill-1",
        "name": {
          "ar": "شيش طاووق",
          "en": "Shish Tawook"
        },
        "description": {
          "ar": "دجاج متبّل، ثومية وخضار مشوية",
          "en": "Marinated chicken, garlic sauce and grilled vegetables"
        },
        "price": 690000,
        "minQty": 1,
        "extras": [
          {
            "id": "bread",
            "name": {
              "ar": "خبز إضافي",
              "en": "Extra bread"
            },
            "price": 30000
          }
        ]
      },
      {
        "id": "grill-2",
        "name": {
          "ar": "كفتة على الفحم",
          "en": "Grilled Kafta"
        },
        "description": {
          "ar": "لحم متبّل بالبقدونس والبصل",
          "en": "Seasoned meat with parsley and onions"
        },
        "price": 760000,
        "minQty": 1,
        "extras": [
          {
            "id": "bread",
            "name": {
              "ar": "خبز إضافي",
              "en": "Extra bread"
            },
            "price": 30000
          }
        ]
      },
      {
        "id": "grill-3",
        "name": {
          "ar": "شقف لحم",
          "en": "Grilled Meat Skewers"
        },
        "description": {
          "ar": "قطع لحم طرية، بصل وسماق",
          "en": "Tender meat, onions and sumac"
        },
        "price": 950000,
        "minQty": 1,
        "extras": [
          {
            "id": "bread",
            "name": {
              "ar": "خبز إضافي",
              "en": "Extra bread"
            },
            "price": 30000
          }
        ]
      },
      {
        "id": "grill-4",
        "name": {
          "ar": "طبق مشاوي مشكّلة",
          "en": "Mixed Grill Platter"
        },
        "description": {
          "ar": "طاووق وكفتة وشقف مع مخللات",
          "en": "Chicken, kafta and meat skewers with pickles"
        },
        "price": 1250000,
        "minQty": 1,
        "extras": [
          {
            "id": "bread",
            "name": {
              "ar": "خبز إضافي",
              "en": "Extra bread"
            },
            "price": 30000
          }
        ]
      }
    ]
  },
  {
    "id": "salads",
    "name": {
      "ar": "السلطات",
      "en": "Salads"
    },
    "description": {
      "ar": "خضار موسمية وأعشاب طازجة.",
      "en": "Seasonal vegetables and fresh herbs."
    },
    "photo": "assets/food-2.webp",
    "items": [
      {
        "id": "salads-1",
        "name": {
          "ar": "فتوش بيت زيتون",
          "en": "Bayt Zaytoun Fattoush"
        },
        "description": {
          "ar": "خضار، خبز محمّص ودبس رمان",
          "en": "Vegetables, toasted bread and pomegranate molasses"
        },
        "price": 330000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "salads-2",
        "name": {
          "ar": "تبولة",
          "en": "Tabbouleh"
        },
        "description": {
          "ar": "بقدونس، نعناع، برغل وحامض",
          "en": "Parsley, mint, bulgur and lemon"
        },
        "price": 350000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "salads-3",
        "name": {
          "ar": "سلطة حلوم",
          "en": "Halloumi Salad"
        },
        "description": {
          "ar": "جبنة حلوم مشوية، جرجير وطماطم",
          "en": "Grilled halloumi, arugula and tomatoes"
        },
        "price": 470000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "salads-4",
        "name": {
          "ar": "سلطة جرجير",
          "en": "Arugula Salad"
        },
        "description": {
          "ar": "جرجير، رمان وجوز",
          "en": "Arugula, pomegranate and walnuts"
        },
        "price": 390000,
        "minQty": 1,
        "extras": []
      }
    ]
  },
  {
    "id": "wraps",
    "name": {
      "ar": "السندويشات",
      "en": "Wraps"
    },
    "description": {
      "ar": "لقمة سريعة بطعم غني.",
      "en": "A quick bite packed with flavor."
    },
    "photo": "assets/food-3.webp",
    "items": [
      {
        "id": "wraps-1",
        "name": {
          "ar": "شاورما دجاج",
          "en": "Chicken Shawarma"
        },
        "description": {
          "ar": "دجاج متبّل، ثومية ومخلّل",
          "en": "Marinated chicken, garlic sauce and pickles"
        },
        "price": 370000,
        "minQty": 1,
        "extras": [
          {
            "id": "fries",
            "name": {
              "ar": "بطاطا إضافية",
              "en": "Extra fries"
            },
            "price": 100000
          },
          {
            "id": "sauce",
            "name": {
              "ar": "صلصة إضافية",
              "en": "Extra sauce"
            },
            "price": 30000
          }
        ]
      },
      {
        "id": "wraps-2",
        "name": {
          "ar": "شاورما لحم",
          "en": "Beef Shawarma"
        },
        "description": {
          "ar": "لحم، طرطور، بقدونس وبصل",
          "en": "Beef, tahini sauce, parsley and onions"
        },
        "price": 440000,
        "minQty": 1,
        "extras": [
          {
            "id": "fries",
            "name": {
              "ar": "بطاطا إضافية",
              "en": "Extra fries"
            },
            "price": 100000
          },
          {
            "id": "sauce",
            "name": {
              "ar": "صلصة إضافية",
              "en": "Extra sauce"
            },
            "price": 30000
          }
        ]
      },
      {
        "id": "wraps-3",
        "name": {
          "ar": "فلافل",
          "en": "Falafel Wrap"
        },
        "description": {
          "ar": "فلافل مقرمشة، خضار وطرطور",
          "en": "Crispy falafel, vegetables and tahini sauce"
        },
        "price": 260000,
        "minQty": 1,
        "extras": [
          {
            "id": "fries",
            "name": {
              "ar": "بطاطا إضافية",
              "en": "Extra fries"
            },
            "price": 100000
          },
          {
            "id": "sauce",
            "name": {
              "ar": "صلصة إضافية",
              "en": "Extra sauce"
            },
            "price": 30000
          }
        ]
      },
      {
        "id": "wraps-4",
        "name": {
          "ar": "حلوم مشوي",
          "en": "Grilled Halloumi Wrap"
        },
        "description": {
          "ar": "حلوم، بندورة، نعناع وزيت زيتون",
          "en": "Halloumi, tomatoes, mint and olive oil"
        },
        "price": 340000,
        "minQty": 1,
        "extras": [
          {
            "id": "fries",
            "name": {
              "ar": "بطاطا إضافية",
              "en": "Extra fries"
            },
            "price": 100000
          },
          {
            "id": "sauce",
            "name": {
              "ar": "صلصة إضافية",
              "en": "Extra sauce"
            },
            "price": 30000
          }
        ]
      }
    ]
  },
  {
    "id": "desserts",
    "name": {
      "ar": "الحلويات",
      "en": "Desserts"
    },
    "description": {
      "ar": "ختام حلو لكل وجبة.",
      "en": "A sweet finish to every meal."
    },
    "photo": "assets/food-4.webp",
    "items": [
      {
        "id": "desserts-1",
        "name": {
          "ar": "كنافة بالجبنة",
          "en": "Cheese Knefeh"
        },
        "description": {
          "ar": "كنافة ساخنة مع القطر",
          "en": "Warm knefeh with sugar syrup"
        },
        "price": 380000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "desserts-2",
        "name": {
          "ar": "بقلاوة بالفستق",
          "en": "Pistachio Baklava"
        },
        "description": {
          "ar": "رقائق ذهبية وفستق حلبي",
          "en": "Golden pastry layers with pistachios"
        },
        "price": 360000,
        "minQty": 4,
        "extras": []
      },
      {
        "id": "desserts-3",
        "name": {
          "ar": "مهلبية",
          "en": "Mouhalabieh"
        },
        "description": {
          "ar": "حليب، ماء زهر وفستق",
          "en": "Milk pudding with orange blossom and pistachios"
        },
        "price": 250000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "desserts-4",
        "name": {
          "ar": "رز بحليب",
          "en": "Rice Pudding"
        },
        "description": {
          "ar": "أرز بالحليب والقرفة",
          "en": "Creamy rice pudding with cinnamon"
        },
        "price": 220000,
        "minQty": 1,
        "extras": []
      }
    ]
  },
  {
    "id": "drinks",
    "name": {
      "ar": "المشروبات",
      "en": "Drinks"
    },
    "description": {
      "ar": "انتعاش بنكهة مختلفة.",
      "en": "Refreshing drinks with a Lebanese touch."
    },
    "photo": "assets/food-5.webp",
    "items": [
      {
        "id": "drinks-1",
        "name": {
          "ar": "ليموناضة بالنعناع",
          "en": "Mint Lemonade"
        },
        "description": {
          "ar": "ليمون طازج ونعناع",
          "en": "Fresh lemon and mint"
        },
        "price": 190000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "drinks-2",
        "name": {
          "ar": "عصير برتقال",
          "en": "Orange Juice"
        },
        "description": {
          "ar": "برتقال معصور طازجاً",
          "en": "Freshly squeezed orange juice"
        },
        "price": 230000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "drinks-3",
        "name": {
          "ar": "قهوة لبنانية",
          "en": "Lebanese Coffee"
        },
        "description": {
          "ar": "قهوة على الطريقة التقليدية",
          "en": "Traditional Lebanese-style coffee"
        },
        "price": 120000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "drinks-4",
        "name": {
          "ar": "شاي بالأعشاب",
          "en": "Herbal Tea"
        },
        "description": {
          "ar": "نعناع أو زهورات",
          "en": "Mint or mixed herbal infusion"
        },
        "price": 100000,
        "minQty": 1,
        "extras": []
      },
      {
        "id": "drinks-5",
        "name": {
          "ar": "مياه معدنية",
          "en": "Mineral Water"
        },
        "description": {
          "ar": "عبوة صغيرة",
          "en": "Small bottle"
        },
        "price": 70000,
        "minQty": 1,
        "extras": []
      }
    ]
  }
];
