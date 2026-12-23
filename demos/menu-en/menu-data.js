// Edit this file to customize the restaurant and its menu. Sample content only.
const RESTAURANT = {
  name: "Bayt Zaytoun",
  englishName: "BAYT ZAYTOUN",
  brandMark: "Z",
  cuisine: "Lebanese Kitchen",
  englishCuisine: "LEBANESE KITCHEN",
  headline: "From the heart of Lebanon,\nto your table.",
  tagline: "Authentic flavors, fresh ingredients, and dishes made with love.",
  location: "Lebanon",
  whatsapp: "+961 79 17 79 05", // KouraWeb number; used by all WhatsApp links.
  currency: "LBP"
};

const MENU = [
  {id:"mezze", title:"Mezze", subtitle:"SMALL PLATES", photo:0, description:"A delicious start, the Lebanese way.", dishes:[
    ["Beetroot Hummus","Creamy hummus, roasted beetroot and olive oil",280000],
    ["Moutabbal","Fire-roasted eggplant, tahini and lemon",320000],
    ["Stuffed Grape Leaves","Rice, parsley, tomatoes and pomegranate molasses",350000],
    ["Batata Harra","Crispy potatoes, coriander, garlic and chili",240000],
    ["Fried Kibbeh","Bulgur, meat and pine nuts, 4 pieces",390000]
  ]},
  {id:"grill", title:"Charcoal Grill", subtitle:"FROM THE GRILL", photo:1, description:"Charcoal-grilled favorites with a homemade touch.", dishes:[
    ["Shish Tawook","Marinated chicken, garlic sauce and grilled vegetables",690000],
    ["Grilled Kafta","Seasoned meat with parsley and onions",760000],
    ["Grilled Meat Skewers","Tender meat, onions and sumac",950000],
    ["Mixed Grill Platter","Chicken, kafta and meat skewers with pickles",1250000]
  ]},
  {id:"salads", title:"Salads", subtitle:"FRESH & SEASONAL", photo:2, description:"Seasonal vegetables and fresh herbs.", dishes:[
    ["Bayt Zaytoun Fattoush","Vegetables, toasted bread and pomegranate molasses",330000],
    ["Tabbouleh","Parsley, mint, bulgur and lemon",350000],
    ["Halloumi Salad","Grilled halloumi, arugula and tomatoes",470000],
    ["Arugula Salad","Arugula, pomegranate and walnuts",390000]
  ]},
  {id:"wraps", title:"Wraps", subtitle:"QUICK BITES", photo:3, description:"A quick bite packed with flavor.", dishes:[
    ["Chicken Shawarma","Marinated chicken, garlic sauce and pickles",370000],
    ["Beef Shawarma","Beef, tahini sauce, parsley and onions",440000],
    ["Falafel Wrap","Crispy falafel, vegetables and tahini sauce",260000],
    ["Grilled Halloumi Wrap","Halloumi, tomatoes, mint and olive oil",340000]
  ]},
  {id:"desserts", title:"Desserts", subtitle:"SWEET TREATS", photo:4, description:"A sweet finish to every meal.", dishes:[
    ["Cheese Knefeh","Warm knefeh with sugar syrup",380000],
    ["Pistachio Baklava","Golden pastry layers with pistachios",360000],
    ["Mouhalabieh","Milk pudding with orange blossom and pistachios",250000],
    ["Rice Pudding","Creamy rice pudding with cinnamon",220000]
  ]},
  {id:"drinks", title:"Drinks", subtitle:"REFRESHMENTS", photo:5, description:"Refreshing drinks with a Lebanese touch.", dishes:[
    ["Mint Lemonade","Fresh lemon and mint",190000],
    ["Orange Juice","Freshly squeezed orange juice",230000],
    ["Lebanese Coffee","Traditional Lebanese-style coffee",120000],
    ["Herbal Tea","Mint or mixed herbal infusion",100000],
    ["Mineral Water","Small bottle",70000]
  ]}
];
