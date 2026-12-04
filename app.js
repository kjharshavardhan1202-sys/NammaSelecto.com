const R={amazon:["Amazon",92,"https://www.amazon.in/s?k="],flipkart:["Flipkart",90,"https://www.flipkart.com/search?q="],myntra:["Myntra",88,"https://www.myntra.com/"],ajio:["AJIO",84,"https://www.ajio.com/search/?text="],tatacliq:["Tata CLiQ",86,"https://www.tatacliq.com/search/?searchCategory=all&text="],meesho:["Meesho",74,"https://www.meesho.com/search?q="],croma:["Croma",89,"https://www.croma.com/searchB?q="],reliance:["Reliance Digital",87,"https://www.reliancedigital.in/search?q="],nykaa:["Nykaa",90,"https://www.nykaa.com/search/result/?q="],firstcry:["FirstCry",85,"https://www.firstcry.com/search?q="],decathlon:["Decathlon",91,"https://www.decathlon.in/search?query="],crossword:["Crossword",83,"https://www.crossword.in/search?q="]};

const E=["amazon","flipkart","croma","reliance","tatacliq"];
const F=["amazon","flipkart","myntra","ajio","meesho","tatacliq"];

const C={
Laptops:["💻",E],
Mobiles:["📱",E],
Headphones:["🎧",E],
Smartwatches:["⌚",E],
Tablets:["📲",E],
Shoes:["👟",F],
Bags:["🎒",F],
Clothing:["👕",F],
"Home Appliances":["🏠",E],
Beauty:["💄",["amazon","nykaa","myntra","tatacliq","meesho"]],
Sports:["🏏",["amazon","flipkart","decathlon","myntra"]],
Accessories:["🕶️",["amazon","flipkart","myntra","meesho","ajio"]],
Books:["📚",["amazon","flipkart","crossword"]],
Toys:["🧸",["amazon","flipkart","firstcry","meesho"]]
};

// category, brand, name, price, trust, specifications, emoji
const P=[
["Laptops","HP","Pavilion 15 (Ryzen 5)",56990,86,"Processor:Ryzen 5 7530U|RAM:16GB DDR4|Storage:512GB SSD|Display:15.6″ FHD IPS|Battery:Up to 8 hrs|Weight:1.75 kg","💻"],
["Laptops","Lenovo","IdeaPad Slim 3 (i5)",52490,84,"Processor:Intel Core i5-12450H|RAM:16GB|Storage:512GB SSD|Display:15.6″ FHD|Battery:Up to 9 hrs|Weight:1.62 kg","💻"],
["Laptops","Apple","MacBook Air M2",94990,95,"Processor:Apple M2|RAM:8GB|Storage:256GB SSD|Display:13.6″ Liquid Retina|Battery:Up to 18 hrs|Weight:1.24 kg","💻"],
["Laptops","ASUS","TUF Gaming F15",69990,85,"Processor:Core i5-11400H|GPU:RTX 3050|RAM:16GB|Storage:512GB SSD|Display:15.6″ 144Hz|Weight:2.3 kg","💻"],
["Mobiles","Samsung","Galaxy S24 FE 5G",49999,88,"Display:6.7″ AMOLED 120Hz|Chipset:Exynos 2400e|RAM/Storage:8GB/128GB|Camera:50MP + 12MP + 8MP|Battery:4700mAh","📱"],
["Mobiles","Apple","iPhone 15",64900,94,"Display:6.1″ Super Retina|Chipset:A16 Bionic|Storage:128GB|Camera:48MP + 12MP|Battery:All-day","📱"],
["Mobiles","OnePlus","Nord CE4 5G",24999,83,"Display:6.7″ AMOLED 120Hz|Chipset:Snapdragon 7 Gen 3|RAM/Storage:8GB/128GB|Camera:50MP|Battery:5500mAh","📱"],
["Mobiles","Redmi","Note 13 5G",16999,80,"Display:6.67″ AMOLED|Chipset:Dimensity 6080|RAM/Storage:6GB/128GB|Camera:108MP|Battery:5000mAh","📱"],
["Headphones","Sony","WH-1000XM5",26990,93,"Type:Over-ear ANC|Battery:30 hrs|Connectivity:Bluetooth 5.2|Driver:30mm|Weight:250 g","🎧"],
["Headphones","boAt","Rockerz 450",1499,76,"Type:On-ear|Battery:15 hrs|Connectivity:Bluetooth 5.0|Driver:40mm|Weight:300 g","🎧"],
["Headphones","JBL","Tune 770NC",7999,85,"Type:Over-ear ANC|Battery:70 hrs|Connectivity:Bluetooth 5.3|Driver:40mm","🎧"],
["Headphones","Apple","AirPods Pro (2nd gen)",22900,94,"Type:In-ear ANC|Battery:6 hrs (30 with case)|Chip:H2|Charging:USB-C, MagSafe","🎧"],
["Smartwatches","Apple","Watch SE (2nd gen)",24900,92,"Display:Retina LTPO|Battery:18 hrs|Sensors:Heart rate, accelerometer|Water:50 m","⌚"],
["Smartwatches","Noise","ColorFit Pro 5",3999,74,"Display:1.85″ AMOLED|Battery:7 days|Calling:Bluetooth|Water:IP68","⌚"],
["Smartwatches","Samsung","Galaxy Watch6",24999,88,"Display:1.5″ AMOLED|Battery:40 hrs|Sensors:BIA, ECG, HR|Water:5ATM","⌚"],
["Tablets","Apple","iPad 10th Gen",34900,93,"Display:10.9″ Liquid Retina|Chip:A14 Bionic|Storage:64GB|Battery:Up to 10 hrs","📲"],
["Tablets","Samsung","Galaxy Tab S9 FE",32999,87,"Display:10.9″ 90Hz|Chip:Exynos 1380|RAM/Storage:6GB/128GB|S Pen:Included","📲"],
["Tablets","Lenovo","Tab M10 Plus (3rd gen)",15999,78,"Display:10.6″ 2K|RAM/Storage:4GB/128GB|Battery:7700mAh|Speakers:Quad","📲"],
["Shoes","Nike","Revolution 7 Running",3995,89,"Type:Running|Upper:Breathable mesh|Sole:Foam midsole|Fit:Regular","👟"],
["Shoes","Puma","Softride Enzo",2799,84,"Type:Running|Upper:Mesh|Sole:SoftFoam+|Fit:Regular","👟"],
["Shoes","Adidas","Duramo SL",3499,86,"Type:Running|Upper:Textile|Sole:Lightmotion|Fit:True to size","👟"],
["Shoes","Bata","Formal Derby Leather",2199,79,"Type:Formal|Upper:Leather|Sole:Rubber|Closure:Lace-up","👟"],
["Bags","Wildcraft","Laptop Backpack 35L",1899,81,"Capacity:35 L|Fits:Up to 15.6″ laptop|Material:Polyester|Features:Rain cover","🎒"],
["Bags","American Tourister","Cabin Trolley 55cm",3999,87,"Type:Hard-shell cabin|Wheels:4 spinner|Lock:TSA|Warranty:3 years","🎒"],
["Bags","Skybags","Casual Backpack 28L",1299,77,"Capacity:28 L|Material:Polyester|Compartments:3|Features:Padded straps","🎒"],
["Clothing","Levi’s","511 Slim Fit Jeans",2999,88,"Fit:Slim|Fabric:Stretch denim|Rise:Mid|Care:Machine wash","👕"],
["Clothing","H&M","Regular Fit Cotton T-shirt",799,82,"Fit:Regular|Fabric:100% cotton|Neck:Round|Care:Machine wash","👕"],
["Clothing","W","Women’s Printed Kurta",899,75,"Fit:Straight|Fabric:Cotton blend|Sleeve:3/4|Care:Hand wash","👕"],
["Home Appliances","LG","7 kg Front Load Washer",33990,90,"Capacity:7 kg|Type:Front load|Motor:Inverter Direct Drive|Rating:5 star","🏠"],
["Home Appliances","Philips","Air Fryer HD9252",8995,89,"Capacity:4.1 L|Power:1400 W|Tech:Rapid Air|Warranty:2 years","🏠"],
["Home Appliances","Samsung","253L Double Door Fridge",27990,88,"Capacity:253 L|Type:Frost free|Compressor:Digital Inverter|Rating:3 star","🏠"],
["Home Appliances","Dyson","V8 Cordless Vacuum",34900,91,"Run time:40 min|Bin:0.54 L|Filtration:Whole-machine|Weight:2.6 kg","🏠"],
["Beauty","Lakmé","Absolute Matte Lipstick",495,80,"Type:Lipstick|Finish:Matte|Weight:3.7 g|Skin type:All","💄"],
["Beauty","Neutrogena","Hydro Boost Gel",899,88,"Type:Moisturiser|Key ingredient:Hyaluronic acid|Size:50 g|Skin type:Dry","💄"],
["Beauty","Maybelline","Fit Me Foundation",549,84,"Type:Foundation|Finish:Natural matte|Size:30 ml|Skin type:Normal to oily","💄"],
["Sports","Yonex","Astrox Badminton Racquet",2899,87,"Weight:3U|Frame:Graphite|Balance:Head heavy|Grip:G4","🏏"],
["Sports","Cosco","Size 5 Football",649,78,"Size:5|Material:PU|Use:Outdoor|Bladder:Butyl","🏏"],
["Sports","Decathlon","Domyos Yoga Mat 8mm",999,86,"Thickness:8 mm|Material:NBR foam|Size:173×61 cm|Grip:Non-slip","🏏"],
["Accessories","Ray-Ban","Wayfarer Sunglasses",8990,90,"Frame:Acetate|Lens:G-15|UV protection:100%|Fit:Medium","🕶️"],
["Accessories","Fastrack","Leather Wallet",699,76,"Material:Leather|Slots:6 cards|Closure:Bi-fold|Type:Men","🕶️"],
["Accessories","Anker","65W GaN Charger",2999,90,"Output:65 W|Ports:2 USB-C + 1 USB-A|Tech:GaN|Use:Laptop and phone","🕶️"],
["Books","James Clear","Atomic Habits",499,95,"Author:James Clear|Format:Paperback|Pages:320|Language:English","📚"],
["Books","Morgan Housel","The Psychology of Money",349,93,"Author:Morgan Housel|Format:Paperback|Pages:252|Language:English","📚"],
["Books","Paulo Coelho","The Alchemist",299,92,"Author:Paulo Coelho|Format:Paperback|Pages:208|Language:English","📚"],
["Toys","LEGO","Classic Creative Bricks",2499,92,"Pieces:790|Age:4+|Theme:Classic|Material:ABS plastic","🧸"],
["Toys","Hot Wheels","20-Car Gift Pack",1599,86,"Cars:20|Age:3+|Scale:1:64|Material:Die-cast metal","🧸"],
["Toys","Funskool","Monopoly Board Game",899,83,"Players:2–6|Age:8+|Type:Board game|Play time:60+ min","🧸"]
].map((a,i)=>({id:i,cat:a[0],brand:a[1],name:a[2],price:a[3],trust:a[4],spec:a[5].split("|").map(s=>s.split(/:(.*)/s).slice(0,2)),em:a[6]}));

const EXTRA_PRODUCTS=[
["Laptops","Dell","Inspiron 15 (i5)",58990,86,"Processor:Intel Core i5|RAM:16GB|Storage:512GB SSD|Display:15.6″ FHD|OS:Windows 11","💻"],
["Laptops","Acer","Aspire 5 (i5)",54990,84,"Processor:Intel Core i5|RAM:16GB|Storage:512GB SSD|Display:15.6″ FHD|OS:Windows 11","💻"],
["Laptops","ASUS","Vivobook 15 (Ryzen 7)",62990,88,"Processor:AMD Ryzen 7|RAM:16GB|Storage:512GB SSD|Display:15.6″ FHD|OS:Windows 11","💻"],
["Laptops","Lenovo","LOQ 15 (Gaming)",74990,87,"Processor:Intel Core i5|GPU:NVIDIA GeForce RTX|RAM:16GB|Storage:512GB SSD|Display:15.6″ 144Hz","💻"],
["Laptops","HP","15s (Ryzen 5)",48990,82,"Processor:AMD Ryzen 5|RAM:8GB|Storage:512GB SSD|Display:15.6″ FHD|OS:Windows 11","💻"],
["Laptops","MSI","Modern 14",57990,83,"Processor:Intel Core i5|RAM:16GB|Storage:512GB SSD|Display:14″ FHD|Weight:1.4 kg","💻"],

["Mobiles","Google","Pixel 8a 5G",39999,91,"Display:6.1″ OLED|Chipset:Google Tensor G3|RAM/Storage:8GB/128GB|Camera:64MP + 13MP|OS:Android","📱"],
["Mobiles","OnePlus","12R 5G",39999,89,"Display:6.78″ AMOLED 120Hz|Chipset:Snapdragon 8 Gen 2|RAM/Storage:8GB/128GB|Battery:5500mAh|Charging:100W","📱"],
["Mobiles","Xiaomi","14 Civi",42999,86,"Display:6.55″ AMOLED|Chipset:Snapdragon 8s Gen 3|RAM/Storage:8GB/256GB|Camera:50MP triple|Battery:4700mAh","📱"],
["Mobiles","Motorola","Edge 50 Pro",31999,87,"Display:6.7″ pOLED 144Hz|Chipset:Snapdragon 7 Gen 3|RAM/Storage:8GB/256GB|Camera:50MP|Battery:4500mAh","📱"],
["Mobiles","Vivo","V30 5G",33999,84,"Display:6.78″ AMOLED|Chipset:Snapdragon 7 Gen 3|RAM/Storage:8GB/128GB|Camera:50MP dual|Battery:5000mAh","📱"],
["Mobiles","iQOO","Neo 9 Pro",35999,88,"Display:6.78″ AMOLED 144Hz|Chipset:Snapdragon 8 Gen 2|RAM/Storage:8GB/256GB|Camera:50MP|Battery:5160mAh","📱"],

["Headphones","Sennheiser","Accentum Wireless",9990,89,"Type:Over-ear wireless|Battery:Up to 50 hrs|Connectivity:Bluetooth|ANC:Hybrid ANC|Charging:USB-C","🎧"],
["Headphones","JBL","Live 660NC",6999,84,"Type:Over-ear ANC|Battery:Up to 50 hrs|Connectivity:Bluetooth 5.0|Voice assistant:Supported","🎧"],
["Headphones","boAt","Nirvana 751 ANC",2999,78,"Type:Over-ear ANC|Battery:Up to 65 hrs|Connectivity:Bluetooth|Charging:USB-C","🎧"],
["Headphones","Bose","QuietComfort Headphones",24900,94,"Type:Over-ear ANC|Battery:Up to 24 hrs|Connectivity:Bluetooth|Modes:Quiet and Aware","🎧"],
["Headphones","Realme","Buds Air 5 Pro",4999,83,"Type:True wireless|ANC:Up to 50dB|Battery:Up to 40 hrs with case|Connectivity:Bluetooth 5.3","🎧"],
["Headphones","Sony","WF-C700N",7990,87,"Type:True wireless|ANC:Noise cancelling|Battery:Up to 15 hrs with case|Connectivity:Bluetooth","🎧"],

["Smartwatches","Amazfit","GTS 4 Mini",6999,85,"Display:1.65″ AMOLED|Battery:Up to 15 days|Sensors:Heart rate and SpO2|Water:5 ATM","⌚"],
["Smartwatches","Garmin","Forerunner 55",19990,91,"Display:1.04″ transflective|Battery:Up to 2 weeks|GPS:Built-in|Features:Running metrics","⌚"],
["Smartwatches","Fire-Boltt","Phoenix Pro",1999,73,"Display:1.39″ round|Battery:Up to 7 days|Calling:Bluetooth|Features:Activity tracking","⌚"],
["Smartwatches","Noise","ColorFit Ultra 3",2999,77,"Display:1.96″ AMOLED|Battery:Up to 7 days|Calling:Bluetooth|Water:IP68","⌚"],
["Smartwatches","Fossil","Gen 6 Smartwatch",14995,86,"Display:AMOLED|OS:Wear OS|Connectivity:Bluetooth and Wi-Fi|Sensors:Heart rate","⌚"],
["Smartwatches","Amazfit","Bip 5",3999,81,"Display:1.91″ LCD|Battery:Up to 10 days|GPS:Built-in|Calling:Bluetooth","⌚"],
["Smartwatches","Samsung","Galaxy Fit3",4999,85,"Display:1.6″ AMOLED|Battery:Up to 13 days|Sensors:Heart rate and sleep|Water:5 ATM","⌚"],

["Tablets","Xiaomi","Pad 6",26999,88,"Display:11″ 144Hz|Chip:Snapdragon 870|RAM/Storage:8GB/256GB|Battery:8840mAh","📲"],
["Tablets","OnePlus","Pad Go",19999,84,"Display:11.35″ 2.4K|Chip:MediaTek Helio G99|RAM/Storage:8GB/128GB|Battery:8000mAh","📲"],
["Tablets","Lenovo","Tab P12",24999,86,"Display:12.7″ 3K|Chip:MediaTek Dimensity 7050|RAM/Storage:8GB/128GB|Pen:Supported","📲"],
["Tablets","Samsung","Galaxy Tab A9+",21999,83,"Display:11″ LCD 90Hz|Chip:Snapdragon 695|RAM/Storage:8GB/128GB|Speakers:Quad","📲"],
["Tablets","Apple","iPad Air 11-inch",59900,94,"Display:11″ Liquid Retina|Chip:Apple M2|Storage:128GB|Battery:Up to 10 hrs","📲"],
["Tablets","Xiaomi","Redmi Pad SE",12999,80,"Display:11″ FHD+ 90Hz|Chip:Snapdragon 680|RAM/Storage:6GB/128GB|Battery:8000mAh","📲"],
["Tablets","HONOR","Pad 9",22999,84,"Display:12.1″ 2.5K|Chip:Snapdragon 6 Gen 1|RAM/Storage:8GB/256GB|Speakers:Eight speakers","📲"],

["Shoes","Adidas","Runfalcon 3.0",2999,85,"Type:Running|Upper:Mesh|Sole:Cloudfoam|Fit:Regular","👟"],
["Shoes","ASICS","Gel-Contend 8",4999,90,"Type:Running|Upper:Engineered mesh|Cushioning:GEL technology|Sole:Rubber","👟"],
["Shoes","Skechers","Go Walk Flex",3999,87,"Type:Walking|Upper:Mesh|Cushioning:Lightweight foam|Closure:Slip-on","👟"],
["Shoes","Puma","Smashic Sneakers",2499,82,"Type:Casual sneakers|Upper:Synthetic leather|Sole:Rubber|Closure:Lace-up","👟"],
["Shoes","Campus","Oxyfit Running Shoes",1499,78,"Type:Running|Upper:Mesh|Sole:Lightweight EVA|Fit:Regular","👟"],
["Shoes","Reebok","Energen Plus",3299,84,"Type:Running|Upper:Mesh|Midsole:FuelFoam|Closure:Lace-up","👟"],

["Bags","American Tourister","Rex 28L Backpack",1799,84,"Capacity:28 L|Material:Polyester|Compartments:Multiple|Use:College and travel","🎒"],
["Bags","Safari","Thorium Cabin Trolley",3499,85,"Type:Hard-shell trolley|Size:Cabin|Wheels:360° spinner|Lock:Combination","🎒"],
["Bags","Skybags","Brat Backpack 22L",999,78,"Capacity:22 L|Material:Polyester|Compartments:Multiple|Use:Daily","🎒"],
["Bags","Gear","Classic Anti-theft Backpack",1499,82,"Capacity:25 L|Material:Polyester|Feature:Hidden pockets|Fits:15.6″ laptop","🎒"],
["Bags","Wildcraft","Unisex Laptop Backpack",2299,85,"Capacity:30 L|Material:Polyester|Fits:15.6″ laptop|Feature:Water-resistant","🎒"],
["Bags","Safari","Pentagon 55cm Trolley",2999,83,"Type:Hard-shell trolley|Size:Cabin|Wheels:Four wheels|Handle:Telescopic","🎒"],
["Bags","F Gear","Stark Laptop Backpack",1299,79,"Capacity:25 L|Material:Polyester|Fits:15.6″ laptop|Compartments:Multiple","🎒"],

["Clothing","Roadster","Men's Solid Casual Shirt",999,82,"Fit:Regular|Fabric:Cotton blend|Sleeve:Full sleeve|Care:Machine wash","👕"],
["Clothing","Allen Solly","Men's Slim Fit Chinos",1799,86,"Fit:Slim|Fabric:Cotton blend|Closure:Button and zip|Care:Machine wash","👕"],
["Clothing","BIBA","Printed Straight Kurta",1299,84,"Fit:Straight|Fabric:Cotton|Sleeve:3/4|Care:Machine wash","👕"],
["Clothing","Puma","Men's Logo Hoodie",1999,85,"Fit:Regular|Fabric:Cotton blend|Sleeve:Full sleeve|Care:Machine wash","👕"],
["Clothing","Levi’s","Men's Graphic T-shirt",1199,87,"Fit:Regular|Fabric:Cotton|Neck:Round|Care:Machine wash","👕"],
["Clothing","H&M","Women’s Wide Leg Trousers",1499,83,"Fit:Wide leg|Fabric:Polyester blend|Rise:High waist|Care:Machine wash","👕"],
["Clothing","US Polo Assn.","Men's Polo T-shirt",1399,86,"Fit:Slim|Fabric:Cotton pique|Neck:Collared|Care:Machine wash","👕"],

["Home Appliances","Prestige","Deluxe Plus Gas Stove",3999,84,"Burners:3|Top:Glass|Ignition:Manual|Body:Powder-coated","🏠"],
["Home Appliances","Bajaj","1500W Room Heater",1999,80,"Power:1500 W|Type:Radiant heater|Safety:Overheat protection|Settings:Two heat modes","🏠"],
["Home Appliances","Voltas","1.5 Ton Inverter AC",35990,88,"Capacity:1.5 ton|Type:Split inverter|Rating:5 star|Features:Copper condenser","🏠"],
["Home Appliances","IFB","6.5 kg Top Load Washer",14990,85,"Capacity:6.5 kg|Type:Top load|Wash programs:Multiple|Features:Auto tub clean","🏠"],
["Home Appliances","Havells","Crisp Plus Air Fryer",6999,86,"Capacity:4 L|Power:1400 W|Controls:Digital|Features:Air frying","🏠"],
["Home Appliances","Philips","HL7707 Mixer Grinder",5999,87,"Power:750 W|Jars:4|Speed:3 speeds|Features:Overload protection","🏠"],

["Beauty","The Ordinary","Niacinamide 10% + Zinc 1%",600,88,"Type:Face serum|Key ingredient:Niacinamide|Size:30 ml|Use:Skincare","💄"],
["Beauty","Cetaphil","Gentle Skin Cleanser",399,89,"Type:Cleanser|Skin type:Sensitive|Size:125 ml|Use:Daily cleansing","💄"],
["Beauty","Maybelline","Colossal Kajal",199,82,"Type:Kajal|Finish:Matte black|Wear:Long-lasting|Use:Eye makeup","💄"],
["Beauty","Minimalist","Vitamin C 10% Face Serum",699,87,"Type:Face serum|Key ingredient:Vitamin C|Size:30 ml|Use:Skincare","💄"],
["Beauty","Mamaearth","Ubtan Face Wash",249,78,"Type:Face wash|Key ingredients:Turmeric and saffron|Size:100 ml|Use:Daily cleansing","💄"],
["Beauty","Nivea","Soft Light Moisturiser",249,84,"Type:Moisturiser|Texture:Light cream|Size:100 ml|Skin type:All","💄"],
["Beauty","L’Oréal Paris","Extraordinary Oil Serum",499,85,"Type:Hair serum|Use:Hair smoothing|Size:100 ml|Finish:Shine","💄"],

["Sports","Cosco","Basketball Size 7",899,82,"Size:7|Material:Rubber|Use:Indoor and outdoor|Surface:Textured grip","🏏"],
["Sports","Nivia","Storm Football Boots",1499,83,"Type:Football shoes|Upper:Synthetic|Sole:Studded|Use:Firm ground","🏏"],
["Sports","Decathlon","Kipsta Football",799,86,"Size:5|Material:Polyurethane|Use:Training|Bladder:Butyl","🏏"],
["Sports","Strauss","Adjustable Dumbbell Set",1999,84,"Type:Strength training|Weight:Adjustable set|Material:Cast iron|Use:Home workout","🏏"],
["Sports","Boldfit","Resistance Bands Set",499,81,"Type:Resistance bands|Material:Latex|Set:Multiple resistance levels|Use:Fitness","🏏"],
["Sports","Yonex","Mavis 350 Shuttlecock",699,88,"Type:Nylon shuttlecock|Speed:Medium|Pack:6 pieces|Use:Badminton","🏏"],
["Sports","Nivia","Yoga Mat 6mm",599,80,"Thickness:6 mm|Material:PVC|Surface:Textured|Use:Yoga and exercise","🏏"],

["Accessories","Portronics","Konnect L USB-C Cable",299,82,"Type:USB-C cable|Length:1.2 m|Feature:Fast charging|Connector:USB-A to USB-C","🕶️"],
["Accessories","Logitech","M331 Silent Mouse",899,89,"Type:Wireless mouse|Connectivity:2.4GHz USB receiver|Buttons:3|Feature:Silent clicks","🕶️"],
["Accessories","JBL","Go 3 Bluetooth Speaker",2999,88,"Type:Portable speaker|Battery:Up to 5 hrs|Water:IP67|Connectivity:Bluetooth","🕶️"],
["Accessories","boAt","Stone 350 Speaker",1499,80,"Type:Portable speaker|Battery:Up to 12 hrs|Water:IPX7|Connectivity:Bluetooth","🕶️"],
["Accessories","SanDisk","Ultra 128GB USB Drive",899,87,"Capacity:128GB|Interface:USB 3.0|Compatibility:USB-A devices|Use:File storage","🕶️"],
["Accessories","Noise","Air Buds Mini",999,76,"Type:True wireless earbuds|Connectivity:Bluetooth|Battery:With charging case|Controls:Touch","🕶️"],
["Accessories","Portronics","MODESK Universal Stand",499,81,"Type:Desk stand|Material:ABS|Compatibility:Phones and tablets|Feature:Adjustable angle","🕶️"],

["Books","Robert T. Kiyosaki","Rich Dad Poor Dad",299,91,"Author:Robert T. Kiyosaki|Format:Paperback|Genre:Personal finance|Language:English","📚"],
["Books","George Orwell","1984",249,93,"Author:George Orwell|Format:Paperback|Genre:Dystopian fiction|Language:English","📚"],
["Books","Yuval Noah Harari","Sapiens",499,92,"Author:Yuval Noah Harari|Format:Paperback|Genre:History|Language:English","📚"],
["Books","Robin Sharma","The Monk Who Sold His Ferrari",199,89,"Author:Robin Sharma|Format:Paperback|Genre:Self-help|Language:English","📚"],
["Books","A.P.J. Abdul Kalam","Wings of Fire",250,94,"Author:A.P.J. Abdul Kalam|Format:Paperback|Genre:Autobiography|Language:English","📚"],
["Books","Matt Haig","The Midnight Library",399,88,"Author:Matt Haig|Format:Paperback|Genre:Fiction|Language:English","📚"],
["Books","Dale Carnegie","How to Win Friends and Influence People",299,93,"Author:Dale Carnegie|Format:Paperback|Genre:Self-help|Language:English","📚"],

["Toys","LEGO","City Police Car Chase",1299,90,"Pieces:About 90|Age:5+|Theme:LEGO City|Material:ABS plastic","🧸"],
["Toys","Mattel","UNO Card Game",149,91,"Players:2–10|Age:7+|Type:Card game|Play time:15–30 min","🧸"],
["Toys","Funskool","Jenga Classic",499,86,"Players:1+|Age:6+|Type:Stacking game|Material:Wood","🧸"],
["Toys","Hot Wheels","Track Builder Starter Set",999,87,"Age:5+|Type:Track set|Compatibility:Hot Wheels cars|Material:Plastic","🧸"],
["Toys","Play-Doh","Modelling Compound 10-pack",399,82,"Pack:10 tubs|Age:2+|Type:Modelling compound|Use:Creative play","🧸"],
["Toys","Hasbro","Connect 4 Game",599,88,"Players:2|Age:6+|Type:Strategy game|Play time:10 min","🧸"],
["Toys","Nerf","N Series Blaster",1499,84,"Age:8+|Type:Foam dart blaster|Includes:Blaster and darts|Use:Outdoor play","🧸"],

["Laptops","HP","Victus 15 Gaming Laptop",72990,88,"Processor:Intel Core i5|GPU:RTX 3050|RAM:16GB|Storage:512GB SSD|Display:15.6-inch FHD","💻"],
["Laptops","Acer","Swift Go 14 OLED",74990,89,"Processor:Intel Core Ultra 5|RAM:16GB|Storage:512GB SSD|Display:14-inch OLED|Weight:1.3 kg","💻"],
["Laptops","ASUS","Zenbook 14 OLED",89990,91,"Processor:Intel Core Ultra 5|RAM:16GB|Storage:512GB SSD|Display:14-inch OLED|Feature:Compact design","💻"],
["Mobiles","Samsung","Galaxy A55 5G",36999,88,"Display:6.6-inch AMOLED 120Hz|Chipset:Exynos 1480|RAM/Storage:8GB/128GB|Camera:50MP|Battery:5000mAh","📱"],
["Mobiles","Nothing","Phone (2a)",23999,85,"Display:6.7-inch AMOLED 120Hz|Chipset:Dimensity 7200 Pro|RAM/Storage:8GB/128GB|Camera:50MP dual|Battery:5000mAh","📱"],
["Mobiles","POCO","X6 Pro 5G",26999,87,"Display:6.67-inch AMOLED 120Hz|Chipset:Dimensity 8300 Ultra|RAM/Storage:8GB/256GB|Camera:64MP|Battery:5000mAh","📱"],
["Headphones","Sony","WH-CH720N",8990,88,"Type:Over-ear wireless ANC|Battery:Up to 35 hrs|Connectivity:Bluetooth|Microphone:Built-in","🎧"],
["Headphones","JBL","Tune 520BT",2999,82,"Type:On-ear wireless|Battery:Up to 57 hrs|Connectivity:Bluetooth 5.3|Charging:USB-C","🎧"],
["Headphones","Samsung","Galaxy Buds FE",7999,86,"Type:True wireless|ANC:Active noise cancelling|Battery:Up to 30 hrs with case|Connectivity:Bluetooth","🎧"],
["Smartwatches","Apple","Watch Series 9 GPS",41900,94,"Display:Always-On Retina|Chip:S9 SiP|Sensors:Heart rate and temperature|Water:50 metres","⌚"],
["Smartwatches","OnePlus","Watch 2",24999,89,"Display:1.43-inch AMOLED|OS:Wear OS|Battery:Up to 100 hours smart mode|GPS:Dual-frequency","⌚"],
["Smartwatches","Huawei","Watch Fit 3",10999,86,"Display:1.82-inch AMOLED|Battery:Up to 10 days|Sensors:Heart rate and SpO2|GPS:Built-in","⌚"],
["Tablets","Samsung","Galaxy Tab S9",62999,92,"Display:11-inch Dynamic AMOLED 2X|Chip:Snapdragon 8 Gen 2|RAM/Storage:8GB/128GB|Accessory:S Pen","📲"],
["Tablets","Lenovo","Tab M11",17999,82,"Display:11-inch WUXGA|Chip:MediaTek Helio G88|RAM/Storage:8GB/128GB|Accessory:Pen support","📲"],
["Tablets","OnePlus","Pad 2",39999,90,"Display:12.1-inch 3K 144Hz|Chip:Snapdragon 8 Gen 3|RAM/Storage:8GB/128GB|Battery:9510mAh","📲"],
["Shoes","Nike","Air Max SC",6995,89,"Type:Casual sneakers|Upper:Leather and textile|Cushioning:Air unit|Closure:Lace-up","👟"],
["Shoes","ASICS","Jolt 4 Running Shoes",3499,87,"Type:Running|Upper:Engineered mesh|Midsole:AMPLIFOAM|Sole:Rubber","👟"],
["Shoes","Skechers","Summits Slip-ins",5999,88,"Type:Walking|Upper:Mesh|Cushioning:Memory Foam|Closure:Slip-on","👟"],
["Bags","Samsonite","Octolite Cabin Trolley",6999,90,"Type:Hard-shell cabin trolley|Wheels:Double spinner|Lock:Combination lock|Use:Travel","🎒"],
["Bags","Safari","Rover Laptop Backpack",1599,83,"Capacity:26 L|Fits:15.6-inch laptop|Material:Polyester|Feature:Padded straps","🎒"],
["Bags","Wildcraft","Wiki 45 Rucksack",3499,85,"Capacity:45 L|Material:Polyester|Feature:Adjustable straps|Use:Trekking","🎒"],
["Clothing","Levi’s","Men's 501 Original Jeans",3499,89,"Fit:Regular straight|Fabric:Cotton denim|Rise:Mid rise|Closure:Button fly","👕"],
["Clothing","Nike","Dri-FIT Training T-shirt",1495,87,"Fit:Regular|Fabric:Polyester|Technology:Dri-FIT|Use:Training","👕"],
["Clothing","Zara","Basic Oversized T-shirt",1590,83,"Fit:Oversized|Fabric:Cotton|Neck:Crew neck|Sleeve:Short sleeve","👕"],
["Home Appliances","IFB","23L Convection Microwave Oven",11990,87,"Capacity:23 L|Type:Convection|Power:Microwave cooking|Features:Auto cook menus","🏠"],
["Home Appliances","Dyson","Purifier Cool Gen1",29900,90,"Type:Air purifier and fan|Filtration:HEPA filtration|Coverage:Room dependent|Features:Air quality sensing","🏠"],
["Home Appliances","Philips","5000 Series Garment Steamer",4999,85,"Type:Handheld garment steamer|Power:1400 W|Water tank:Removable|Use:Fabric care","🏠"],
["Beauty","Cetaphil","Moisturising Cream",699,89,"Type:Moisturiser|Skin type:Dry and sensitive|Size:250 g|Use:Daily skin care","💄"],
["Beauty","The Ordinary","Hyaluronic Acid 2% + B5",750,88,"Type:Face serum|Key ingredient:Hyaluronic acid|Size:30 ml|Use:Hydration","💄"],
["Beauty","Neutrogena","Ultra Sheer Dry Touch Sunscreen SPF 50+",599,87,"Type:Sunscreen|SPF:50+|Texture:Dry touch|Size:50 ml","💄"],
["Sports","Decathlon","Quechua NH100 Hiking Backpack 20L",999,86,"Capacity:20 L|Type:Hiking backpack|Compartments:Main and side pockets|Use:Day hikes","🏏"],
["Sports","Nivia","G-5000 Badminton Racquet",1199,83,"Type:Badminton racquet|Frame:Aluminium|Weight:Lightweight|Use:Recreational play","🏏"],
["Sports","Boldfit","Yoga Blocks Set",599,82,"Type:Yoga blocks|Material:High-density foam|Pack:2 blocks|Use:Yoga support","🏏"],
["Accessories","Logitech","Pebble Keys 2 K380s Keyboard",2995,89,"Type:Wireless keyboard|Connectivity:Bluetooth|Layout:Compact|Compatibility:Multiple devices","🕶️"],
["Accessories","Anker","PowerCore 20000 Power Bank",3999,89,"Capacity:20000mAh|Ports:USB-A and USB-C|Feature:Fast charging|Use:Portable charging","🕶️"],
["Accessories","SanDisk","Ultra microSDXC 256GB",1999,88,"Capacity:256GB|Format:microSDXC|Use:Storage expansion|Feature:High capacity","🕶️"],
["Books","Viktor E. Frankl","Man's Search for Meaning",299,94,"Author:Viktor E. Frankl|Format:Paperback|Genre:Psychology and memoir|Language:English","📚"],
["Books","J.R.R. Tolkien","The Hobbit",399,93,"Author:J.R.R. Tolkien|Format:Paperback|Genre:Fantasy|Language:English","📚"],
["Books","Cal Newport","Deep Work",399,91,"Author:Cal Newport|Format:Paperback|Genre:Productivity|Language:English","📚"],
["Toys","LEGO","Technic Monster Jam Megalodon",2499,91,"Pieces:About 260|Age:7+|Theme:Technic|Material:ABS plastic","🧸"],
["Toys","Mattel","Barbie Fashion Doll",799,88,"Type:Fashion doll|Age:3+|Includes:Doll and outfit|Material:Plastic and fabric","🧸"],
["Toys","Hasbro","Play-Doh Kitchen Creations Set",999,86,"Type:Creative play set|Age:3+|Includes:Play-Doh tools and tubs|Use:Creative play","🧸"]
];

// Add more marketplace-style catalogue entries.
EXTRA_PRODUCTS.push(
["Laptops","Apple","MacBook Air 13-inch M3",114900,94,"Processor:Apple M3|Memory:8GB unified memory|Storage:256GB SSD|Display:13.6-inch Liquid Retina|OS:macOS","💻"],
["Laptops","HP","Pavilion Plus 14 OLED",84990,88,"Processor:Intel Core i5|Memory:16GB|Storage:512GB SSD|Display:14-inch OLED|OS:Windows 11","💻"],
["Laptops","ASUS","Vivobook S 15 OLED",89990,89,"Processor:Intel Core Ultra|Memory:16GB|Storage:512GB SSD|Display:15.6-inch OLED|OS:Windows 11","💻"],
["Laptops","Acer","Swift Go 14 OLED",79990,87,"Processor:Intel Core Ultra 5|Memory:16GB|Storage:512GB SSD|Display:14-inch OLED|OS:Windows 11","💻"],
["Laptops","Lenovo","IdeaPad Slim 5",69990,86,"Processor:AMD Ryzen 7|Memory:16GB|Storage:512GB SSD|Display:14-inch WUXGA|OS:Windows 11","💻"],
["Mobiles","Samsung","Galaxy S24 Ultra 5G",109999,95,"Display:6.8-inch Dynamic AMOLED 2X|Chipset:Snapdragon 8 Gen 3|Camera:200MP main|Storage:256GB|Battery:5000mAh","📱"],
["Mobiles","Apple","iPhone 16",69900,94,"Display:6.1-inch Super Retina XDR|Chipset:A18|Camera:48MP Fusion|Storage:128GB|OS:iOS","📱"],
["Mobiles","OnePlus","Nord 4 5G",29999,88,"Display:6.74-inch AMOLED 120Hz|Chipset:Snapdragon 7+ Gen 3|Memory:8GB|Storage:256GB|Battery:5500mAh","📱"],
["Mobiles","Motorola","Edge 50 Fusion 5G",22999,86,"Display:6.7-inch pOLED 144Hz|Chipset:Snapdragon 7s Gen 2|Camera:50MP|Storage:128GB|Battery:5000mAh","📱"],
["Mobiles","POCO","X6 Pro 5G",24999,87,"Display:6.67-inch AMOLED 120Hz|Chipset:Dimensity 8300 Ultra|Memory:8GB|Storage:256GB|Battery:5000mAh","📱"],
["Headphones","Sony","WH-CH720N Wireless",8990,88,"Type:Over-ear wireless ANC|Battery:Up to 35 hours|Connectivity:Bluetooth|Microphone:Built-in|Charging:USB-C","🎧"],
["Headphones","JBL","Tune 770NC",6999,86,"Type:Over-ear adaptive ANC|Battery:Up to 70 hours|Connectivity:Bluetooth 5.3|Microphone:Built-in|Charging:USB-C","🎧"],
["Headphones","boAt","Nirvana Ion TWS",1999,79,"Type:True wireless earbuds|Battery:Up to 120 hours claimed with case|Connectivity:Bluetooth|Mic:Quad microphones|Charging:USB-C","🎧"],
["Headphones","Samsung","Galaxy Buds FE",6999,87,"Type:In-ear true wireless|ANC:Active noise cancellation|Connectivity:Bluetooth|Microphone:Multiple microphones|Case:Charging case","🎧"],
["Headphones","Nothing","Ear (a)",7999,86,"Type:True wireless earbuds|ANC:Adaptive noise cancellation|Connectivity:Bluetooth|Battery:Up to 42.5 hours with case|Charging:USB-C","🎧"],
["Smartwatches","Apple","Watch Series 10 GPS",46900,94,"Display:Always-On Retina OLED|Sensors:Heart rate and temperature|Water:50m|Connectivity:GPS|Compatibility:iPhone","⌚"],
["Smartwatches","OnePlus","Watch 2",24999,89,"Display:1.43-inch AMOLED|Platform:Wear OS|Battery:Up to 100 hours in smart mode claimed|GPS:Dual-frequency|Water:5ATM and IP68","⌚"],
["Smartwatches","Samsung","Galaxy Watch7",29999,90,"Display:Super AMOLED|Platform:Wear OS|Sensors:Heart rate and wellness|GPS:Built-in|Water:5ATM","⌚"],
["Smartwatches","Amazfit","Bip 5",4999,82,"Display:1.91-inch LCD|Battery:Up to 10 days claimed|GPS:Built-in|Calling:Bluetooth|Water:IP68","⌚"],
["Smartwatches","Noise","ColorFit Pro 5 Max",4999,78,"Display:AMOLED|Calling:Bluetooth calling|Health:Heart rate and SpO2|Battery:Varies by use|Water:IP68","⌚"],
["Tablets","Apple","iPad Air 11-inch M2",59900,94,"Chip:Apple M2|Display:11-inch Liquid Retina|Storage:128GB|Connectivity:Wi-Fi|OS:iPadOS","📲"],
["Tablets","Samsung","Galaxy Tab S9",59999,92,"Display:11-inch Dynamic AMOLED 2X|Chipset:Snapdragon 8 Gen 2|Memory:8GB|Storage:128GB|S Pen:Included","📲"],
["Tablets","OnePlus","Pad 2",39999,90,"Display:12.1-inch 3K 144Hz|Chipset:Snapdragon 8 Gen 3|Memory:8GB|Storage:128GB|Battery:9510mAh","📲"],
["Tablets","Xiaomi","Pad 6",26999,87,"Display:11-inch 2.8K 144Hz|Chipset:Snapdragon 870|Memory:8GB|Storage:256GB|Battery:8840mAh","📲"],
["Tablets","Lenovo","Tab P12",24999,85,"Display:12.7-inch 3K|Chipset:MediaTek Dimensity 7050|Memory:8GB|Storage:128GB|Accessory:Pen support","📲"],
["Shoes","Nike","Air Max SC",5995,88,"Type:Casual sneakers|Upper:Leather and textile|Cushioning:Air unit|Closure:Lace-up|Use:Everyday wear","👟"],
["Shoes","Adidas","Runfalcon 3.0",3499,85,"Type:Running shoes|Upper:Mesh|Midsole:Cloudfoam|Closure:Lace-up|Use:Road running","👟"],
["Shoes","ASICS","Gel-Contend 8",4999,89,"Type:Running shoes|Cushioning:GEL technology|Upper:Engineered mesh|Outsole:Rubber|Use:Road running","👟"],
["Shoes","Puma","Smashic Unisex Sneakers",2999,83,"Type:Casual sneakers|Upper:Synthetic|Sole:Rubber|Closure:Lace-up|Use:Casual wear","👟"],
["Shoes","Skechers","Go Walk Flex",4999,87,"Type:Walking shoes|Upper:Mesh|Insole:Cushioned|Closure:Slip-on|Use:Walking","👟"],
["Bags","American Tourister","Molecule 32L Backpack",1999,85,"Capacity:32 L|Material:Polyester|Laptop sleeve:Yes|Compartments:Multiple|Use:College and travel","🎒"],
["Bags","Safari","Rover 55cm Cabin Trolley",2999,84,"Type:Cabin trolley|Shell:Hard case|Wheels:Spinner wheels|Handle:Telescopic|Use:Travel","🎒"],
["Bags","Skybags","Brat Backpack 28L",1399,82,"Capacity:28 L|Material:Polyester|Compartments:Multiple|Straps:Padded|Use:College","🎒"],
["Bags","Wildcraft","Wiki 45L Rucksack",2999,87,"Capacity:45 L|Material:Polyester|Compartments:Multiple|Back:Supportive padded back|Use:Travel and trekking","🎒"],
["Bags","Puma","Phase Backpack",1499,83,"Capacity:Everyday backpack|Material:Polyester|Compartment:Main and front pocket|Straps:Adjustable|Use:Casual","🎒"],
["Clothing","Levi’s","501 Original Fit Jeans",3999,90,"Fit:Original straight fit|Fabric:Denim|Rise:Mid rise|Closure:Button fly|Care:Machine wash","👕"],
["Clothing","Nike","Dri-FIT Training T-shirt",1795,87,"Fabric:Polyester blend|Technology:Dri-FIT moisture management|Fit:Regular|Sleeve:Short sleeve|Use:Training","👕"],
["Clothing","Adidas","Essentials 3-Stripes T-shirt",1499,85,"Fabric:Cotton blend|Fit:Regular|Sleeve:Short sleeve|Neck:Crew neck|Use:Casual","👕"],
["Clothing","H&M","Relaxed Fit Hoodie",1999,84,"Fit:Relaxed|Fabric:Cotton blend|Sleeve:Long sleeve|Hood:Drawstring hood|Care:Machine wash","👕"],
["Clothing","Puma","Active Essentials Joggers",1799,83,"Fabric:Polyester blend|Fit:Regular|Waist:Elasticated|Pockets:Side pockets|Use:Sportswear","👕"],
["Home Appliances","LG","1.5 Ton 5 Star Split AC",41990,90,"Capacity:1.5 ton|Type:Split inverter AC|Energy rating:5 star model dependent|Cooling:Variable speed|Filter:Air filtration","🏠"],
["Home Appliances","Samsung","8 kg Front Load Washing Machine",36990,89,"Capacity:8 kg|Type:Front load|Motor:Digital Inverter|Programs:Multiple wash cycles|Feature:Steam wash on select models","🏠"],
["Home Appliances","Philips","Air Fryer NA231/00",9995,88,"Capacity:6.2 L|Technology:Rapid Air|Controls:Digital|Power:Model dependent|Use:Air frying","🏠"],
["Home Appliances","Prestige","Svachh 5L Pressure Cooker",1999,85,"Capacity:5 L|Material:Aluminium|Lid:Outer lid|Base:Induction compatible model dependent|Use:Cooking","🏠"],
["Home Appliances","Dyson","V12 Detect Slim Vacuum",54900,92,"Type:Cordless vacuum|Feature:Laser dust detection|Filtration:Whole-machine filtration|Runtime:Up to 60 minutes claimed|Use:Home cleaning","🏠"],
["Beauty","Cetaphil","Moisturising Cream 250g",1199,89,"Type:Moisturising cream|Size:250 g|Use:Dry and sensitive skin|Texture:Rich cream|Care:External use","💄"],
["Beauty","The Ordinary","Hyaluronic Acid 2% + B5",750,90,"Type:Hydrating serum|Key ingredient:Hyaluronic acid|Size:30 ml|Use:Hydration|Care:Patch test recommended","💄"],
["Beauty","Neutrogena","Ultra Sheer Dry-Touch SPF 50+",599,88,"Type:Sunscreen|SPF:50+|Finish:Dry touch|Size:Measurement varies|Use:Sun protection","💄"],
["Beauty","Maybelline","Lash Sensational Mascara",499,85,"Type:Mascara|Finish:Volumising|Brush:Fan effect brush|Shade:Variant dependent|Use:Eye makeup","💄"],
["Beauty","Lakmé","9 to 5 Primer + Matte Lip Color",599,84,"Type:Matte lipstick|Finish:Matte|Texture:Creamy|Shade:Variant dependent|Use:Lip makeup","💄"],
["Sports","Decathlon","Quechua NH Escape 500 32L",2999,90,"Capacity:32 L|Use:Hiking and travel|Compartments:Multiple|Back:Ventilated design|Material:Polyester","🏏"],
["Sports","Yonex","Nanoray Light 18i Badminton Racquet",1499,86,"Type:Badminton racquet|Frame:Graphite composite|Weight:Lightweight|Grip:Factory grip|Use:Recreational play","🏏"],
["Sports","Nivia","Storm Football Size 5",899,83,"Size:5|Material:PU|Bladder:Butyl|Use:Training and recreation|Surface:Suitable surface dependent","🏏"],
["Sports","Boldfit","Yoga Blocks Set of 2",499,82,"Quantity:2 blocks|Material:Foam|Use:Yoga support|Surface:Textured|Care:Wipe clean","🏏"],
["Sports","Cosco","Cricket Tennis Ball Pack",399,80,"Type:Tennis cricket ball|Pack:Multi-pack|Material:Rubber|Use:Practice|Colour:Variant dependent","🏏"],
["Accessories","Logitech","Pebble Keys 2 K380s",3295,90,"Type:Wireless keyboard|Connectivity:Bluetooth|Layout:Compact|Battery:AAA batteries|Compatibility:Multiple devices","🕶️"],
["Accessories","Anker","PowerCore 20000 Power Bank",2999,89,"Capacity:20000mAh|Ports:USB-A and USB-C variants|Charging:Power delivery depends on model|Protection:MultiProtect|Use:Portable charging","🕶️"],
["Accessories","SanDisk","Ultra 128GB microSDXC",899,87,"Capacity:128GB|Format:microSDXC|Speed class:Model dependent|Use:Phones and cameras|Adapter:Bundle dependent","🕶️"],
["Accessories","boAt","Stone 350 Bluetooth Speaker",1499,83,"Type:Portable Bluetooth speaker|Connectivity:Bluetooth|Battery:Up to 12 hours claimed|Water:IPX7 rating|Use:Portable audio","🕶️"],
["Accessories","JBL","Go 4 Portable Speaker",3999,88,"Type:Portable Bluetooth speaker|Connectivity:Bluetooth|Water and dust:IP67|Battery:Up to 7 hours claimed|Use:Portable audio","🕶️"],
["Books","Dale Carnegie","How to Win Friends and Influence People",299,94,"Author:Dale Carnegie|Format:Paperback|Genre:Self-help|Language:English|Subject:Communication","📚"],
["Books","George Orwell","1984",249,92,"Author:George Orwell|Format:Paperback|Genre:Dystopian fiction|Language:English|Subject:Classic literature","📚"],
["Books","Robert T. Kiyosaki","Rich Dad Poor Dad",299,91,"Author:Robert T. Kiyosaki|Format:Paperback|Genre:Personal finance|Language:English|Subject:Money mindset","📚"],
["Books","Yuval Noah Harari","Sapiens",499,93,"Author:Yuval Noah Harari|Format:Paperback|Genre:History|Language:English|Subject:Human history","📚"],
["Books","Robin Sharma","The Monk Who Sold His Ferrari",199,89,"Author:Robin Sharma|Format:Paperback|Genre:Personal development|Language:English|Subject:Motivation","📚"],
["Toys","LEGO","City Police Car",999,89,"Type:Building set|Pieces:Varies by set|Age:Age guidance on box|Theme:LEGO City|Material:ABS plastic","🧸"],
["Toys","Hot Wheels","5-Car Pack",499,87,"Type:Die-cast toy cars|Pack:5 cars|Scale:1:64|Age:3+|Material:Die-cast metal and plastic","🧸"],
["Toys","Mattel","UNO Card Game",199,90,"Type:Card game|Players:2–10|Age:7+|Play time:About 30 minutes|Contents:UNO deck","🧸"],
["Toys","Funskool","Jenga Classic Game",599,86,"Type:Wooden stacking game|Players:1+|Age:6+|Contents:Wooden blocks|Use:Family game","🧸"],
["Toys","Hasbro","Connect 4 Game",799,87,"Type:Strategy board game|Players:2|Age:6+|Contents:Grid and discs|Use:Family game","🧸"]
);

P.push(...EXTRA_PRODUCTS.map((a,i)=>({
id:P.length+i,
cat:a[0],
brand:a[1].trim(),
name:a[2],
price:a[3],
trust:a[4],
spec:a[5].split("|").map(s=>s.split(/:(.*)/s).slice(0,2)),
em:a[6] || (C[a[0]] && C[a[0]][0]) || "🛍️"
})));

const pexels=ids=>ids.map(photo=>{
const [id,extension="jpeg"]=String(photo).split(".");
return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${extension}?auto=compress&cs=tinysrgb&w=900`;
});
const unsplash=ids=>ids.map(photo=>`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=900&q=85`);
const PRODUCT_IMAGES={
Laptops:pexels(["6893890","20432893","13736497","15399855","35296240","6611936","3747070","19935029","29249664","10655906","5474290","5793947","1604025","15940010","5942722","9263102","1181449","265144","6001241","7241679","8424478","8532766","11129922","37368295"]),
Headphones:[...pexels(["210927","7772548","10885667","8866731","11599421","8553999","33797659","5650531","3081173","14741306","17941534","7561900"]),...unsplash(["photo-1505740420928-5e560c06d30e","photo-1484704849700-f032a568e944","photo-1546435770-a3e426bf472b","photo-1583394838336-acd977736f90","photo-1590658268037-6bf12165a8df","photo-1618366712010-f4ae9c647dcb"])],
Smartwatches:[...pexels(["31406895","1697570","380782","39947015","30094119","31642725","5081914","5083218","31406903","18662969","8217286","14691503","11700618"]),...unsplash(["photo-1523275335684-37898b6baf30","photo-1524805444758-089113d48a6d","photo-1508685096489-7aacd43bd3b1","photo-1544117519-31a4b719223d","photo-1434493789847-2f02dc6ca35d"])],
Tablets:[...pexels(["9784245","5407212","9784235","16313516","3205504","25809238","59143","31145644","4872048","25809251","12902994","6476590","7191984"]),...unsplash(["photo-1544244015-0df4b3ffc6b0","photo-1561154464-82e9adf32764","photo-1589739900243-4b52cd9b104e","photo-1542751371-adc38448a05e","photo-1585790050230-5dd28404ccb9"])],
Shoes:[...pexels(["1027130","4901935","8117154","17695225","260044","40059921","4729488","631986","2043476","12210270","27658707","9992899"]),...unsplash(["photo-1542291026-7eec264c27ff","photo-1543163521-1bf539c55dd2","photo-1495555961986-6d4c1ecb7be3","photo-1460353581641-37baddab0fa2","photo-1552346154-21d32810aba3","photo-1600185365483-26d7a4cc7519"])],
Bags:[...pexels(["9629915","4907460","37580640","6633602","5352628","14967410","36931056","18101857","4015175","6535352","11499403","6726195","6650001"]),...unsplash(["photo-1553062407-98eeb64c6a62","photo-1622560480654-d96214fdc887","photo-1581605405669-fcdf81165afa","photo-1590874103328-eac38a683ce7","photo-1548036328-c9fa89d128fa"])],
Clothing:[...pexels(["8387807","5560194","36730419","16891088","37420545","14428671","8619007","7147540","9225880","32969128","6593777"]),...unsplash(["photo-1521572163474-6864f9cf17ab","photo-1521572163474-6864f9cf17ab","photo-1483985988355-763728e1935b","photo-1551028719-00167b16eac5","photo-1434389677669-e08b4cac3105","photo-1485230895905-ec40ba36b9bc","photo-1523381210434-271e8be1f52b"])],
Beauty:[...pexels(["23228944","5632335","5632333","16008945","4482931","30836145","4735904","7440140","4612122","12115040","30809943","6568231"]),...unsplash(["photo-1608248543803-ba4f8c70ae0b","photo-1596462502278-27bfdc403348","photo-1522335789203-aabd1fc54bc9","photo-1598440947619-2c35fc9aa908","photo-1612817288484-6f916006741a","photo-1601049541289-9b1b7bbbfe19"])],
Toys:[...pexels(["4491702","18403861","4491701","6693300","3661452","7234448","37983582","8535603","3661357","34949118","5875642","14007163","26337010"]),...unsplash(["photo-1594787318286-3d835c1d207f","photo-1566576912321-d58ddd7a6088","photo-1596461404969-9ae70f2830c1","photo-1558060370-d644479cb6f7","photo-1560961911-ba7ef651a56c"])]
};
const PRODUCT_PHOTO_RULES={
Mobiles:[
{match:/Samsung/i,images:pexels(["28687649","47261","214488"])},
{match:/Apple/i,images:pexels(["29020349","34018284"])},
{match:/OnePlus/i,images:pexels(["20326655","3999536","3999587"])},
{match:/Redmi/i,images:pexels(["6901037"])},
{match:/Google/i,images:pexels(["24181865"])},
{match:/Xiaomi/i,images:pexels(["12563780"])},
{match:/Motorola/i,images:pexels(["35229446","32171277"])},
{match:/Vivo/i,images:pexels(["32335308"])},
{match:/iQOO/i,images:pexels(["32665239"])},
{match:/Nothing/i,images:pexels(["32890114"])},
{match:/POCO/i,images:pexels(["26799685","26799727"])}
],
Sports:[
{match:/basketball/i,images:pexels(["13179883","965622","5331954"])},
{match:/football boots/i,images:pexels(["1198169","18798601"])},
{match:/football/i,images:pexels(["29920213","38259022","9405210","30612723"])},
{match:/badminton|shuttlecock|racquet/i,images:[...pexels(["12887109","2202685","35300321"]),...unsplash(["photo-1626224583764-f87db24ac4ea"])]},
{match:/yoga blocks?/i,images:["images/products/sports/yoga-blocks.jpg"]},
{match:/yoga mat/i,images:pexels(["15641820","6303447","6246682"])},
{match:/hiking|trekking|rucksack/i,images:pexels(["6395044","27769600"])},
{match:/cricket/i,images:pexels(["28758998","29920213","38259022"])},
{match:/running/i,images:unsplash(["photo-1461896836934-ffe607ba8211","photo-1552674605-db6ffd4facb5"])},
{match:/dumbbell|resistance|fitness|workout/i,images:pexels(["6951787","25596879","3653771","5037407","4716814","6740821"])}
],
Accessories:[
{match:/sunglasses|wayfarer|eyewear/i,images:["images/products/accessories/sunglasses.jpg"]},
{match:/wallet/i,images:["images/products/accessories/wallet.jpg"]},
{match:/speaker/i,images:["images/products/accessories/speaker.jpg"]},
{match:/earbud|headphone/i,images:["images/products/accessories/earbuds.jpg"]},
{match:/usb[\s-]?c cable/i,images:["images/products/accessories/cable.jpg"]},
{match:/power bank/i,images:["images/products/accessories/power-bank.jpg"]},
{match:/mouse/i,images:["images/products/accessories/mouse.jpg"]},
{match:/keyboard/i,images:["images/products/accessories/keyboard.jpg"]},
{match:/charger/i,images:["images/products/accessories/charger.jpg"]},
{match:/flash drive|usb drive|usb stick/i,images:["images/products/accessories/usb-drive.jpg"]},
{match:/micro\s?sd|memory card/i,images:["images/products/accessories/microsd.jpg"]},
{match:/stand/i,images:["images/products/accessories/stand.jpg"]}
],
"Home Appliances":[
{match:/air fryer/i,images:["images/products/home-appliances/air-fryer.jpg"]},
{match:/gas stove/i,images:["images/products/home-appliances/gas-stove.jpg"]},
{match:/pressure cooker/i,images:["images/products/home-appliances/pressure-cooker.jpg"]},
{match:/washer|washing machine/i,images:["images/products/home-appliances/washer.jpg"]},
{match:/fridge|refrigerator/i,images:["images/products/home-appliances/fridge.jpg"]},
{match:/vacuum/i,images:["images/products/home-appliances/vacuum.jpg"]},
{match:/purifier/i,images:["images/products/home-appliances/air-purifier.jpg"]},
{match:/microwave/i,images:["images/products/home-appliances/microwave.jpg"]},
{match:/mixer grinder|mixer/i,images:["images/products/home-appliances/mixer.jpg"]},
{match:/room heater/i,images:["images/products/home-appliances/room-heater.jpg"]},
{match:/air conditioner|\bac\b/i,images:["images/products/home-appliances/air-conditioner.jpg"]},
{match:/garment steamer|steamer/i,images:["images/products/home-appliances/garment-steamer.jpg"]}
]
};
const BOOK_COVER_IMAGES={
"Atomic Habits":"https://covers.openlibrary.org/b/id/12539702-L.jpg?default=false",
"The Psychology of Money":"https://covers.openlibrary.org/b/id/10389354-L.jpg?default=false",
"The Alchemist":"https://covers.openlibrary.org/b/isbn/9780008144227-L.jpg?default=false",
"Rich Dad Poor Dad":"https://covers.openlibrary.org/b/id/8315603-L.jpg?default=false",
"1984":"https://covers.openlibrary.org/b/id/15281890-L.jpg?default=false",
"Sapiens":"https://covers.openlibrary.org/b/id/8634250-L.jpg?default=false",
"The Monk Who Sold His Ferrari":"https://covers.openlibrary.org/b/id/48817-L.jpg?default=false",
"Wings of Fire":"https://covers.openlibrary.org/b/id/9153819-L.jpg?default=false",
"The Midnight Library":"https://covers.openlibrary.org/b/id/10313767-L.jpg?default=false",
"How to Win Friends and Influence People":"https://covers.openlibrary.org/b/isbn/9780671027032-L.jpg?default=false",
"Man's Search for Meaning":"https://covers.openlibrary.org/b/isbn/9780807014271-L.jpg?default=false",
"The Hobbit":"https://covers.openlibrary.org/b/id/14627509-L.jpg?default=false",
"Deep Work":"https://covers.openlibrary.org/b/id/7988607-L.jpg?default=false"
};
const DEDICATED_IMAGE_CATEGORIES=new Set(["Mobiles","Sports","Accessories","Home Appliances","Books"]);
const localStockPhoto=photo=>{
if(!photo)return null;
let match=photo.match(/images\.pexels\.com\/photos\/(\d+)\/pexels-photo-\d+\.([a-z0-9]+)/i);
if(match)return `images/products/catalog/pexels-${match[1]}.${match[2]}`;
match=photo.match(/images\.unsplash\.com\/([^?]+)/i);
if(match)return `images/products/catalog/unsplash-${match[1]}.jpg`;
return photo;
};
const photoIndexes={};
const PHOTOS=Object.fromEntries(P.map(p=>{
const rule=(PRODUCT_PHOTO_RULES[p.cat]||[]).find(item=>item.match.test(`${p.brand} ${p.name} ${p.spec.map(s=>s.join(" ")).join(" ")}`));
const bucket=rule?`${p.cat}:${rule.match}`:p.cat;
const pool=rule?rule.images:DEDICATED_IMAGE_CATEGORIES.has(p.cat)?[]:(PRODUCT_IMAGES[p.cat]||[]);
const index=photoIndexes[bucket]||0;
photoIndexes[bucket]=index+1;
const photo=pool.length?pool[index%pool.length]:null;
return [p.id,p.cat==="Books"?BOOK_COVER_IMAGES[p.name]||null:localStockPhoto(photo)];
}));

const $=id=>document.getElementById(id);
const inr=n=>"₹"+Math.round(n).toLocaleString("en-IN");
let cat="All",cmp=[];

const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

const img=p=>{
const h=(p.id*47+p.name.length*13)%360;
const a=`hsl(${(h+30)%360},70%,52%)`;
const b=`hsl(${(h+30)%360},70%,34%)`;
const d="#1f2433";
const n=p.name,c=p.cat;
let s="";

if(c==="Laptops"){
s=`<rect x="90" y="26" width="120" height="74" rx="7" fill="${d}"/><rect x="97" y="33" width="106" height="60" rx="3" fill="${a}"/><rect x="66" y="100" width="168" height="10" rx="5" fill="#cfd3de"/>`;
}else if(c==="Mobiles"){
s=`<rect x="116" y="12" width="68" height="118" rx="13" fill="${d}"/><rect x="121" y="19" width="58" height="104" rx="9" fill="${a}"/><circle cx="150" cy="27" r="3" fill="${d}"/>`;
}else if(c==="Headphones"){
s=`<path d="M98 86A52 52 0 0 1 202 86" stroke="${d}" stroke-width="9" fill="none"/><rect x="86" y="76" width="26" height="46" rx="12" fill="${a}"/><rect x="188" y="76" width="26" height="46" rx="12" fill="${a}"/>`;
}else if(c==="Smartwatches"){
s=`<rect x="130" y="6" width="40" height="132" rx="10" fill="${d}"/><rect x="113" y="38" width="74" height="70" rx="20" fill="#2b3145"/><rect x="119" y="44" width="62" height="58" rx="15" fill="${a}"/>`;
}else if(c==="Tablets"){
s=`<rect x="66" y="16" width="168" height="118" rx="12" fill="${d}"/><rect x="75" y="25" width="150" height="100" rx="4" fill="${a}"/>`;
}else if(c==="Shoes"){
s=`<path d="M64 104V66Q98 70 118 54L140 76Q180 78 228 98V108H64Z" fill="${a}"/><rect x="60" y="104" width="172" height="14" rx="7" fill="#fff"/><path d="M122 64l12 12M134 62l12 12M146 70l10 10" stroke="#fff" stroke-width="3"/>`;
}else if(c==="Bags"){
s=`<path d="M126 48Q150 8 174 48" stroke="${d}" stroke-width="8" fill="none"/><rect x="98" y="42" width="104" height="88" rx="22" fill="${a}"/><rect x="117" y="88" width="66" height="32" rx="9" fill="${b}"/>`;
}else if(c==="Clothing"){
s=`<path d="M104 28l30-10q16 18 32 0l30 10 24 34-24 12-8-12v62h-76V62l-8 12-24-12z" fill="${a}"/>`;
}else if(c==="Home Appliances"){
const x=n.toLowerCase();
if(x.includes("air fryer")){
s=`<rect x="91" y="24" width="118" height="105" rx="18" fill="#252b3c"/><rect x="105" y="37" width="90" height="44" rx="9" fill="#414b60"/><circle cx="150" cy="59" r="5" fill="#aab5c9"/><rect x="111" y="88" width="78" height="31" rx="8" fill="#111827"/><path d="M126 99h48" stroke="#9aa6bc" stroke-width="4" stroke-linecap="round"/>`;
}else if(x.includes("pressure cooker")){
s=`<path d="M99 62h102l-8 61h-86z" fill="#bdc7d4" stroke="#667386" stroke-width="4"/><path d="M91 59h118M119 49h62" stroke="#3d4859" stroke-width="6" stroke-linecap="round"/><rect x="137" y="34" width="26" height="15" rx="6" fill="#3d4859"/><path d="M118 123h64" stroke="#3d4859" stroke-width="7" stroke-linecap="round"/>`;
}else if(x.includes("gas stove")){
s=`<rect x="58" y="29" width="184" height="96" rx="12" fill="#30394a"/><rect x="69" y="39" width="162" height="74" rx="8" fill="#d9e0e9"/><circle cx="112" cy="72" r="21" fill="none" stroke="#465267" stroke-width="6"/><circle cx="185" cy="72" r="21" fill="none" stroke="#465267" stroke-width="6"/><path d="M102 116h96" stroke="#30394a" stroke-width="7"/>`;
}else if(x.includes("heater")){
s=`<rect x="100" y="15" width="100" height="125" rx="14" fill="#e9edf4" stroke="#818da1" stroke-width="4"/><path d="M120 43v68M137 43v68M154 43v68M171 43v68" stroke="#ef8554" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="28" r="5" fill="#5b6679"/>`;
}else if(x.includes("steamer")){
s=`<path d="M110 101q0-24 20-30V53q0-22 22-22t22 22v18q17 8 17 30v28h-81z" fill="#f3f5f8" stroke="#7e8ba0" stroke-width="4"/><rect x="128" y="102" width="50" height="19" rx="8" fill="${a}"/><path d="M136 22q-9-10 0-19M151 22q-9-10 0-19M166 22q-9-10 0-19" stroke="#aab4c3" stroke-width="3" stroke-linecap="round"/>`;
}else if(x.includes("washing machine")||x.includes("washer")){
s=`<rect x="92" y="8" width="116" height="132" rx="9" fill="#e9edf4" stroke="#9ba7ba" stroke-width="3"/><rect x="105" y="20" width="90" height="18" rx="4" fill="#c6cfdd"/><circle cx="150" cy="88" r="38" fill="#68758a" stroke="#dce3ed" stroke-width="7"/><circle cx="150" cy="88" r="27" fill="#9fc4d5"/>`;
}else if(x.includes("fridge")){
s=`<rect x="105" y="7" width="90" height="134" rx="8" fill="#e8edf4" stroke="#aab4c3" stroke-width="3"/><path d="M105 63h90" stroke="#aab4c3" stroke-width="3"/><path d="M180 27v24M180 77v39" stroke="#657186" stroke-width="4" stroke-linecap="round"/>`;
}else if(x.includes("microwave")){
s=`<rect x="67" y="29" width="166" height="91" rx="10" fill="#dce2eb" stroke="#8995a8" stroke-width="4"/><rect x="80" y="41" width="111" height="67" rx="5" fill="#202b3b"/><rect x="197" y="42" width="25" height="8" rx="3" fill="#77849a"/><circle cx="209" cy="68" r="7" fill="#7b879b"/><circle cx="209" cy="92" r="7" fill="#7b879b"/>`;
}else if(/(^|\s)ac(\s|$)|air conditioner/.test(x)){
s=`<rect x="55" y="38" width="190" height="70" rx="12" fill="#f2f5f9" stroke="#9ba7ba" stroke-width="3"/><path d="M75 84h150M85 91h130" stroke="#8b9aaf" stroke-width="4" stroke-linecap="round"/><circle cx="220" cy="55" r="4" fill="#6e7c91"/>`;
}else if(x.includes("mixer")){
s=`<path d="M105 43h90l-8 76h-74z" fill="#e7edf5" stroke="#8794a8" stroke-width="3"/><rect x="117" y="18" width="66" height="27" rx="7" fill="#424d61"/><rect x="123" y="61" width="54" height="48" rx="8" fill="#bac7d8"/><path d="M130 72h40" stroke="#7c899d" stroke-width="3"/>`;
}else if(x.includes("vacuum")){
s=`<path d="M150 26v65M150 40l34 30" stroke="#3e4b60" stroke-width="12" stroke-linecap="round"/><rect x="132" y="84" width="36" height="48" rx="12" fill="${a}"/><path d="M150 18l-9 13h18z" fill="#3e4b60"/>`;
}else if(x.includes("purifier")){
s=`<rect x="105" y="12" width="90" height="126" rx="15" fill="#e8edf4" stroke="#aab4c3" stroke-width="3"/><path d="M122 91h56M122 101h56M122 111h56" stroke="#9aa8bb" stroke-width="4"/><circle cx="150" cy="38" r="10" fill="${a}"/>`;
}else{
s=`<rect x="111" y="27" width="78" height="105" rx="12" fill="#e8edf4" stroke="#9ba7ba" stroke-width="3"/><rect x="126" y="13" width="48" height="18" rx="5" fill="#8794a8"/><path d="M126 77h48" stroke="#9ba7ba" stroke-width="4"/>`;
}
}else if(c==="Beauty"){
s=`<rect x="104" y="60" width="92" height="60" rx="12" fill="${a}"/><rect x="110" y="44" width="80" height="20" rx="8" fill="${d}"/><rect x="122" y="80" width="56" height="22" rx="4" fill="#fff"/>`;
}else if(c==="Sports"){
const productName=n.toLowerCase();
if(productName.includes("yoga mat")){
s=`<rect x="67" y="54" width="166" height="65" rx="10" fill="${a}"/><ellipse cx="67" cy="86" rx="19" ry="33" fill="${b}"/><ellipse cx="67" cy="86" rx="9" ry="24" fill="${a}"/><path d="M105 62v48M125 62v48M145 62v48M165 62v48M185 62v48" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>`;
}else if(productName.includes("yoga block")){
s=`<path d="M70 55l42-18 48 18-42 20z" fill="#f0a45d"/><path d="M70 55v48l48 22V75z" fill="#d27c42"/><path d="M118 75l42-20v48l-42 22z" fill="#b96635"/><path d="M158 68l35-15 38 17-37 17z" fill="#8eb5cf"/><path d="M158 68v39l36 19V87z" fill="#6394b5"/><path d="M194 87l37-17v39l-37 17z" fill="#477b9d"/>`;
}else if(productName.includes("resistance band")){
s=`<ellipse cx="105" cy="77" rx="36" ry="48" fill="none" stroke="#e15c68" stroke-width="12"/><ellipse cx="150" cy="77" rx="36" ry="48" fill="none" stroke="#4b9bce" stroke-width="12"/><ellipse cx="195" cy="77" rx="30" ry="42" fill="none" stroke="#70b77b" stroke-width="12"/>`;
}else if(productName.includes("dumbbell")){
s=`<rect x="105" y="69" width="90" height="12" rx="6" fill="#414b60"/><rect x="82" y="47" width="28" height="56" rx="7" fill="#59667d"/><rect x="190" y="47" width="28" height="56" rx="7" fill="#59667d"/>`;
}else if(productName.includes("hiking backpack")){
s=`<path d="M115 45q35-35 70 0l22 76H93z" fill="${a}"/><path d="M130 35q20-20 40 0M115 72h70v35h-70z" stroke="#fff" stroke-width="4" fill="none"/><rect x="137" y="83" width="26" height="20" rx="5" fill="${b}"/>`;
}else if(productName.includes("badminton")||productName.includes("shuttlecock")){
if(productName.includes("shuttlecock")){
s=`<path d="M126 29q24 14 48 0l-10 58h-28z" fill="#fff" stroke="${d}" stroke-width="3"/><path d="M129 37l21 49M139 34l11 52M149 34v52M159 34l-9 52M169 37l-19 49" stroke="${a}" stroke-width="2"/><path d="M138 89h24l-4 30h-16z" fill="${d}"/>`;
}else{
s=`<ellipse cx="150" cy="58" rx="34" ry="44" stroke="${a}" stroke-width="7" fill="none"/><path d="M150 14v88M120 40h60M118 60h64M124 80h52" stroke="#fff" stroke-width="1.5"/><rect x="145" y="102" width="10" height="36" rx="4" fill="${d}"/>`;
}
}else if(productName.includes("football boots")){
s=`<path d="M63 101V69q30 6 53-18l26 22q37 1 87 27v10H63z" fill="${a}"/><path d="M61 106h174" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M126 59l12 12M139 56l12 12M152 65l11 10" stroke="#fff" stroke-width="3"/>`;
}else if(productName.includes("basketball")){
s=`<circle cx="150" cy="72" r="48" fill="#e8893c" stroke="${d}" stroke-width="4"/><path d="M150 24v96M102 72h96M117 37q33 35 0 70M183 37q-33 35 0 70" fill="none" stroke="${d}" stroke-width="4"/>`;
}else if(productName.includes("cricket")){
s=`<circle cx="150" cy="72" r="46" fill="#d84e52" stroke="${d}" stroke-width="4"/><path d="M118 36q34 36 0 72M182 36q-34 36 0 72" fill="none" stroke="#fff" stroke-width="3"/>`;
}else if(productName.includes("football")){
s=`<circle cx="150" cy="75" r="48" fill="#ffffff" stroke="${d}" stroke-width="4"/><path d="M150 48l22 16-8 26h-28l-8-26z" fill="${d}"/><path d="M150 48l-15-20M172 64l25-8M164 90l13 24M136 90l-13 24M128 64l-25-8" stroke="${d}" stroke-width="4" fill="none"/>`;
}else{
s=`<circle cx="150" cy="70" r="38" fill="${a}" stroke="${d}" stroke-width="4"/><path d="M125 45l50 50M175 45l-50 50" stroke="#fff" stroke-width="4"/>`;
}
}else if(c==="Accessories"){
const productName=n.toLowerCase();
if(productName.includes("sunglasses")){
s=`<ellipse cx="115" cy="76" rx="32" ry="25" fill="${d}"/><ellipse cx="185" cy="76" rx="32" ry="25" fill="${d}"/><path d="M146 71q4-8 8 0M83 69 60 59M217 69l23-10" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round"/>`;
}else if(productName.includes("wallet")){
s=`<rect x="79" y="34" width="142" height="86" rx="13" fill="${b}"/><path d="M81 57h133v63H92q-11 0-11-11z" fill="${a}"/><rect x="166" y="72" width="55" height="28" rx="7" fill="${d}"/><circle cx="183" cy="86" r="3" fill="#fff"/>`;
}else if(productName.includes("speaker")){
s=`<rect x="98" y="27" width="104" height="101" rx="19" fill="${d}"/><circle cx="150" cy="75" r="31" fill="${a}"/><circle cx="150" cy="75" r="19" fill="${d}"/><circle cx="150" cy="75" r="8" fill="${a}"/><circle cx="150" cy="112" r="3" fill="#fff"/>`;
}else if(productName.includes("earbud")||productName.includes("buds")){
s=`<rect x="101" y="77" width="98" height="51" rx="18" fill="#fff" stroke="#69758a" stroke-width="4"/><path d="M122 47q0-17 15-17t15 17v29h-13V49q-2-7-5 0v15h-12zM161 47q0-17 15-17t15 17v29h-13V49q-2-7-5 0v15h-12z" fill="${a}" stroke="${d}" stroke-width="3"/>`;
}else if(productName.includes("keyboard")){
s=`<rect x="62" y="39" width="176" height="77" rx="10" fill="${d}"/><path d="M78 54h14m9 0h14m9 0h14m9 0h14m9 0h14m9 0h14m-120 17h14m9 0h14m9 0h14m9 0h14m9 0h14m9 0h14M80 89h20m8 0h20m8 0h50" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
}else if(productName.includes("mouse")){
s=`<path d="M150 23q47 0 47 48v20q0 40-47 40t-47-40V71q0-48 47-48z" fill="#f8f9fb" stroke="${d}" stroke-width="5"/><path d="M150 26v43" stroke="${d}" stroke-width="4"/><rect x="145" y="37" width="10" height="17" rx="5" fill="${a}"/>`;
}else if(productName.includes("cable")){
s=`<path d="M107 48v24q0 38 42 38t42-38V49" fill="none" stroke="${a}" stroke-width="10" stroke-linecap="round"/><rect x="97" y="27" width="20" height="31" rx="5" fill="${d}"/><rect x="183" y="29" width="19" height="27" rx="4" fill="${d}"/><path d="M102 28h10M188 29h9" stroke="#cbd2de" stroke-width="4"/>`;
}else if(productName.includes("charger")){
s=`<rect x="101" y="38" width="98" height="83" rx="13" fill="${a}"/><rect x="126" y="22" width="9" height="23" rx="3" fill="${d}"/><rect x="165" y="22" width="9" height="23" rx="3" fill="${d}"/><rect x="129" y="57" width="42" height="13" rx="5" fill="${d}"/><path d="M135 94h30" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
}else if(productName.includes("power bank")){
s=`<rect x="72" y="44" width="156" height="66" rx="16" fill="${d}"/><rect x="79" y="51" width="142" height="52" rx="11" fill="${a}"/><rect x="97" y="38" width="22" height="8" rx="2" fill="${d}"/><rect x="126" y="38" width="22" height="8" rx="2" fill="${d}"/><circle cx="190" cy="77" r="4" fill="#fff"/><text x="145" y="88" font-size="8" font-weight="700" text-anchor="middle" fill="#fff">20,000 mAh</text>`;
}else if(productName.includes("microsd")){
s=`<path d="M96 27h77l31 30v67H96z" fill="${d}"/><path d="M105 35h64l26 25v55h-90z" fill="${a}"/><path d="M169 35v25h26" fill="#fff" fill-opacity=".26"/><path d="M112 98h10v15h-10zm15 0h10v15h-10zm15 0h10v15h-10zm15 0h10v15h-10zm15 0h10v15h-10z" fill="#d9b45b"/><text x="150" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">microSD</text>`;
}else if(productName.includes("usb")){
s=`<rect x="103" y="49" width="105" height="61" rx="12" fill="${a}"/><rect x="83" y="62" width="30" height="35" rx="3" fill="#cbd2de"/><path d="M88 66v27m8-27v27" stroke="#8995a8" stroke-width="3"/><circle cx="185" cy="79" r="5" fill="#fff"/><path d="M133 66h35M133 78h35M133 90h23" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
}else if(productName.includes("stand")){
s=`<rect x="127" y="20" width="46" height="82" rx="7" fill="${d}"/><rect x="133" y="26" width="34" height="68" rx="4" fill="${a}"/><path d="M150 102v22m-32 0h64m-50 0 18-21 18 21" fill="none" stroke="#606d81" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
}else{
s=`<rect x="104" y="36" width="92" height="72" rx="12" fill="#f4f5f8"/><circle cx="128" cy="72" r="8" fill="${a}"/><circle cx="150" cy="72" r="8" fill="${a}"/><circle cx="172" cy="72" r="8" fill="${d}"/>`;
}
}else if(c==="Books"){
const titleLines=[];
let line="";
n.split(/\s+/).forEach(word=>{
if(line&&(line+" "+word).length>18){titleLines.push(line);line=word;}
else line=line?`${line} ${word}`:word;
});
if(line)titleLines.push(line);
const titleMarkup=titleLines.map((titleLine,index)=>`<tspan x="150" dy="${index?13:0}">${esc(titleLine)}</tspan>`).join("");
const titleY=74-Math.max(0,titleLines.length-1)*6;
s=`<rect x="75" y="7" width="150" height="130" rx="5" fill="${a}"/><rect x="75" y="7" width="14" height="130" fill="${b}"/><path d="M97 22h111M97 122h111" stroke="#fff" stroke-opacity=".4" stroke-width="2"/><text x="150" y="${titleY}" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">${titleMarkup}</text>`;
}else{
s=`<rect x="96" y="78" width="60" height="34" rx="3" fill="#e53935"/><rect x="150" y="78" width="58" height="34" rx="3" fill="#fbc02d"/><rect x="120" y="44" width="60" height="34" rx="3" fill="#1e88e5"/>`;
}

const label=c==="Books"?`<text x="150" y="126" font-size="7" font-weight="700" text-anchor="middle" fill="#fff">${esc(p.brand)}</text>`:`<text x="150" y="145" font-size="10" font-weight="700" text-anchor="middle" fill="#1f2433">${esc(p.brand.toUpperCase())}</text>`;
return "data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},70%,90%)"/><stop offset="1" stop-color="hsl(${(h+50)%360},65%,78%)"/></linearGradient></defs><rect width="300" height="150" fill="url(#g)"/>${s}${label}</svg>`);
};

function fb(e,i){
e.onerror=null;
e.classList.add("fallback-image");
e.alt=`Product illustration for ${P[i].brand} ${P[i].name}`;
e.src=img(P[i]);
}

const col=s=>s>=85?"var(--ok)":s>=75?"var(--wa)":"var(--bad)";

// Add a real product-page URL here when you have verified it.
// If a URL is blank, Nammaselecto.com opens that retailer's search results for the product.
const PRODUCT_URLS={
  // Example format:
  // "Galaxy S24 FE 5G": { amazon:"https://www.amazon.in/dp/REAL_ASIN", flipkart:"https://www.flipkart.com/REAL_PRODUCT_URL" }
};

const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const finalTrust=p=>Math.round(offers(p).reduce((sum,o)=>sum+o.finalTrust,0)/offers(p).length);

const offers=p=>C[p.cat][1].map((k,i)=>{
const r=R[k];
const v=((p.id*7+i*13)%9)-4;
const exactUrl=PRODUCT_URLS[p.name]?.[k];
const deliveryDays=1+((p.id*3+i*5)%5);
const refundReliability=clamp(r[1]-((p.id+i*2)%7),62,98);
const reviewAuthenticity=clamp(r[1]-((p.id*3+i)%10),58,98);
const deliveryScore=100-(deliveryDays-1)*7;
return {
k,
n:r[0],
t:r[1],
pr:Math.round(p.price*(1+v/100)/10)*10,
u:exactUrl||r[2]+encodeURIComponent(p.brand+" "+p.name),
deliveryDays,
refundReliability,
reviewAuthenticity,
returnDays:["Shoes","Clothing"].includes(p.cat)?7:p.cat==="Beauty"?0:10,
stock:(p.id+i*2)%13===0?"Limited stock":"In stock",
finalTrust:Math.round(r[1]*.4+refundReliability*.25+reviewAuthenticity*.2+deliveryScore*.15)
};
}).sort((a,b)=>a.pr-b.pr);

const trustBadge=(s,l)=>`<span class="ts" title="Illustrative demo estimate, not independently verified"><i style="background:${col(s)}"></i>${l||"Trust"} ${s}/100</span>`;

function priceHistory(p){
const values=Array.from({length:8},(_,i)=>Math.round(p.price*(1+((((p.id+3)*17+i*11)%13)-6)/100)/10)*10);
const min=Math.min(...values),max=Math.max(...values);
const points=values.map((value,i)=>{
const x=20+i*47;
const y=95-((value-min)/(max-min||1))*65;
return `${x},${y.toFixed(1)}`;
}).join(" ");
const current=values[values.length-1];
return `<svg class="history-chart" viewBox="0 0 370 120" role="img" aria-label="Illustrative eight-week price trend, currently ${inr(current)}"><defs><linearGradient id="priceFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#756ce0" stop-opacity=".2"/><stop offset="1" stop-color="#756ce0" stop-opacity="0"/></linearGradient></defs><path d="M20 95 ${points.replace(/ /g," L")} L370 112 L20 112Z" fill="url(#priceFill)"/><polyline points="${points}" fill="none" stroke="#635bdb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${points.split(" ").map(point=>{const [x,y]=point.split(",");return `<circle cx="${x}" cy="${y}" r="3" fill="#635bdb"/>`;}).join("")}</svg><div class="history-labels"><span>8 weeks ago</span><span>${inr(min)} low</span><span>Now ${inr(current)}</span></div>`;
}

function chips(){
const all=["All",...Object.keys(C)];
$("chips").innerHTML=all.map(c=>{
const count=c==="All"?P.length:P.filter(p=>p.cat===c).length;
return `<button class="chip ${c===cat?"on":""}" type="button" data-c="${esc(c)}" aria-pressed="${c===cat}" aria-label="${esc(c)}: ${count} products">${c==="All"?"✨":C[c][0]} ${esc(c)} <span class="chip-count">${count}</span></button>`;
}).join("");
}

function list(){
const q=$("q").value.trim().toLowerCase();
const mn=$("mn").value===""?0:Number($("mn").value);
const mx=$("mx").value===""?Infinity:Number($("mx").value);
const so=$("so").value;

let r=P.filter(p=>
(cat==="All"||p.cat===cat)&&
p.price>=mn&&p.price<=mx&&
(!q||(p.name+" "+p.brand+" "+p.cat).toLowerCase().includes(q))
);

r.sort((a,b)=>
so==="lo"?a.price-b.price:
so==="hi"?b.price-a.price:
finalTrust(b)-finalTrust(a)
);

$("cnt").textContent=r.length+" product"+(r.length===1?"":"s");
$("grid").innerHTML=r.length?r.map(card).join(""):'<div class="empty" style="grid-column:1/-1">No products match. Try another search or widen your budget.</div>';
}

function card(p){
const o=offers(p);
return `<article class="card">
<button class="product-image-button" type="button" data-detail="${p.id}" aria-label="View details for ${esc(p.brand)} ${esc(p.name)}"><img class="product-image${p.cat==="Books"?" book-cover":""}" loading="lazy" decoding="async" alt="${p.cat==="Books"?"Book cover":"Representative product photo"} for ${esc(p.brand)} ${esc(p.name)}" src="${PHOTOS[p.id]||img(p)}" onerror="fb(this,${p.id})"></button>
<div class="cb">
<span class="br">${esc(p.brand)} · ${esc(p.cat)}</span>
<button class="nm" type="button" data-detail="${p.id}">${esc(p.name)}</button>
<div class="pr">${inr(o[0].pr)} <small>best of ${o.length} stores</small></div>
<div class="product-trust">${trustBadge(finalTrust(p),"Estimated trust")}</div>
<label class="cmp"><input type="checkbox" data-cmp="${p.id}" ${cmp.includes(p.id)?"checked":""}> Add to compare</label>
<div class="acts">
<button class="btn" data-sp="${p.id}">Specifications ▾</button>
<button class="btn pri" data-sh="${p.id}">Compare stores</button>
</div>
<div class="pan" id="sp${p.id}">
<table>${p.spec.map(s=>`<tr><td>${esc(s[0])}</td><td>${esc(s[1])}</td></tr>`).join("")}</table>
<button class="btn detail-compare" type="button" data-detail="${p.id}">Full product details</button>
</div>
<div class="pan" id="sh${p.id}">
${o.map(x=>`<div class="rt"><span>${esc(x.n)} ${trustBadge(x.t,"Store")}</span><span><b>${inr(x.pr)}</b><a href="${x.u}" target="_blank" rel="noopener noreferrer">Check store ↗</a></span><div class="rt-metrics"><span>Delivery <b>${x.deliveryDays} day${x.deliveryDays===1?"":"s"}</b></span><span>Refund reliability <b>${x.refundReliability}/100</b></span><span>Returns <b>${x.returnDays?x.returnDays+" days":"Not estimated"}</b></span><span>Availability <b>${x.stock}</b></span></div></div>`).join("")}
</div>
</div>
</article>`;
}

function tray(){
$("tray").classList.toggle("show",cmp.length>0);
document.body.classList.toggle("has-compare",cmp.length>0);
$("tl").textContent=cmp.length+" of 3 selected"+(cmp.length<2?" – pick at least 2":"");
$("tg").disabled=cmp.length<2;
}

function showCmp(){
const ps=cmp.map(i=>P[i]);
const ks=[...new Set(ps.flatMap(p=>p.spec.map(s=>s[0])))];
const low=Math.min(...ps.map(p=>offers(p)[0].pr));
const top=Math.max(...ps.map(finalTrust));

let h=`<table class="ct"><tr><th></th>${ps.map(p=>`<th><img class="${p.cat==="Books"?"book-cover":""}" alt="" src="${PHOTOS[p.id]||img(p)}" onerror="fb(this,${p.id})" style="width:100%;max-width:170px;border-radius:8px;display:block"><br>${esc(p.brand)}<br>${esc(p.name)}</th>`).join("")}</tr>`;

h+=`<tr><td>Best price</td>${ps.map(p=>{
const v=offers(p)[0].pr;
return `<td class="${v===low?"best":""}">${inr(v)}</td>`;
}).join("")}</tr>`;

h+=`<tr><td>Estimated trust score</td>${ps.map(p=>`<td class="${finalTrust(p)===top?"best":""}">${finalTrust(p)}/100</td>`).join("")}</tr>`;

h+=`<tr><td>Cheapest at</td>${ps.map(p=>`<td>${offers(p)[0].n}</td>`).join("")}</tr>`;

h+=ks.map(k=>`<tr><td>${esc(k)}</td>${ps.map(p=>`<td>${esc((p.spec.find(s=>s[0]===k)||[])[1]||"–")}</td>`).join("")}</tr>`).join("")+"</table>";

$("mb").innerHTML=h;
$("modal").classList.add("show");
}

function showDetails(id){
const p=P[id];
if(!p)return;
const o=offers(p);
const best=o[0];
const score=finalTrust(p);
$("productDetail").innerHTML=`<div class="product-modal-header"><div><span class="eyebrow">${esc(p.cat)} · ${esc(p.brand)}</span><h2>${esc(p.name)}</h2><span class="ts"><i style="background:${col(score)}"></i>Estimated trust score ${score}/100</span></div><button class="btn icon-btn" type="button" data-close-product aria-label="Close product details">✕</button></div><p class="trust-method">Demo estimate, not a verified trust rating. Each retailer score weights retailer baseline (40%), estimated refund reliability (25%), review signal (20%) and delivery estimate (15%). The product score is the average across listed retailers.</p><div class="product-details"><div><img class="detail-image${p.cat==="Books"?" book-cover":""}" loading="lazy" decoding="async" alt="${p.cat==="Books"?"Book cover":"Representative product photo"} for ${esc(p.brand)} ${esc(p.name)}" src="${PHOTOS[p.id]||img(p)}" onerror="fb(this,${p.id})"><div class="detail-overview"><span class="detail-price">${inr(best.pr)}</span><span class="ts">Best estimate · ${esc(best.n)}</span></div><p class="detail-copy">${esc(p.brand)} ${esc(p.name)} is listed in ${esc(p.cat)}. Compare estimated store offers, product specifications and decision signals before visiting a retailer.</p><div class="detail-actions"><button class="btn pri" type="button" data-compare-detail="${p.id}">Add to compare</button><button class="btn" type="button" data-scroll-stores>Compare stores</button></div><table class="product-specs"><caption>Product specifications</caption><tbody>${p.spec.map(s=>`<tr><td>${esc(s[0])}</td><td>${esc(s[1])}</td></tr>`).join("")}</tbody></table></div><div><section class="detail-section" id="detailStores"><h3>Retailer comparison</h3><p>Illustrative estimates only. Confirm current price, delivery, stock and policies on the retailer site.</p><div class="detail-retailers">${o.map(x=>`<article class="retailer-card"><div class="retailer-top"><div><b>${esc(x.n)}</b><div class="retailer-price">${inr(x.pr)}</div></div>${trustBadge(x.finalTrust,"Estimated trust")}</div><div class="retailer-metrics"><span>Retailer baseline<b>${x.t}/100</b></span><span>Delivery estimate<b>${x.deliveryDays} day${x.deliveryDays===1?"":"s"}</b></span><span>Refund reliability (est.)<b>${x.refundReliability}/100</b></span><span>Review signal (est.)<b>${x.reviewAuthenticity}/100</b></span><span>Return window<b>${x.returnDays?x.returnDays+" days":"Not estimated"}</b></span><span>Availability<b>${x.stock}</b></span></div><a href="${x.u}" target="_blank" rel="noopener noreferrer">Check ${esc(x.n)} ↗</a></article>`).join("")}</div></section><section class="detail-section"><h3>Price history</h3><p>Illustrative eight-week trend based on demo values; Nammaselecto.com is not connected to a live price-history feed.</p>${priceHistory(p)}</section></div></div>`;
$("productModal").classList.add("show");
}

function addChatMessage(text,kind){
const node=document.createElement("div");
node.className=`chat-bubble ${kind}`;
node.textContent=text;
$("chatMessages").appendChild(node);
$("chatMessages").scrollTop=$("chatMessages").scrollHeight;
}

function recommend(query){
const text=query.toLowerCase();
const synonyms={laptop:"Laptops",computer:"Laptops",mobile:"Mobiles","mobile phone":"Mobiles",phone:"Mobiles",earbuds:"Headphones",headphone:"Headphones",watch:"Smartwatches",tablet:"Tablets",shoe:"Shoes",sneakers:"Shoes",bag:"Bags",backpack:"Bags",clothes:"Clothing",shirt:"Clothing",appliance:"Home Appliances","home appliance":"Home Appliances",makeup:"Beauty",skincare:"Beauty",lipstick:"Beauty",sportswear:"Sports",accessory:"Accessories",sunglasses:"Accessories",book:"Books",toy:"Toys",game:"Toys"};
let category=Object.keys(C).find(name=>text.includes(name.toLowerCase()));
if(!category)category=Object.keys(synonyms).find(word=>text.includes(word));
if(category&&synonyms[category])category=synonyms[category];
const budgetMatch=text.match(/(?:under|below|max(?:imum)?|budget(?: of)?|₹|rs\.?)\s*₹?\s*([\d,]+(?:\.\d+)?)\s*(k)?/i);
let budget=budgetMatch?Number(budgetMatch[1].replace(/,/g,"")):Infinity;
if(budgetMatch&&budgetMatch[2])budget*=1000;
const words=text.replace(/under|below|maximum|budget|recommend|suggest|best|good|cheap|cheapest|trusted|for|me|a|an|the|with|₹|rs\.?|[\d,]+k?/gi," ").split(/\s+/).filter(w=>w.length>2);
let candidates=P.filter(p=>(!category||p.cat===category)&&p.price<=budget);
if(!category&&words.length){
const scored=candidates.map(p=>({p,match:words.reduce((count,w)=>count+((`${p.brand} ${p.name} ${p.cat} ${p.spec.map(s=>s.join(" ")).join(" ")}`).toLowerCase().includes(w)?1:0),0)})).filter(item=>item.match>0);
if(scored.length)candidates=scored.map(item=>item.p);
}
const cheapest=/cheap|cheapest|lowest|low price/.test(text);
candidates.sort((a,b)=>cheapest?a.price-b.price:finalTrust(b)-finalTrust(a)||a.price-b.price);
return {category,budget,products:candidates.slice(0,3)};
}

function handleChat(query){
const clean=query.trim();
if(!clean)return;
addChatMessage(clean,"user");
const result=recommend(clean);
if(!result.products.length){
addChatMessage(result.budget<Infinity?`I couldn't find a ${result.category||"matching"} option under ${inr(result.budget)} in this demo catalogue. Try a higher budget or another category.`:"I couldn't find a close match. Try a category such as laptops, shoes, books or beauty, and include a budget if you have one.","bot");
return;
}
const intro=result.category?`Here are a few picks in ${result.category.toLowerCase()}${result.budget<Infinity?` under ${inr(result.budget)}`:""}, ranked by estimated trust.`:"Here are a few catalogue picks based on your request:";
const answer=document.createElement("div");
answer.className="chat-bubble bot";
answer.textContent=intro;
const cards=document.createElement("div");
cards.className="chat-recommendations";
result.products.forEach(p=>{
const item=document.createElement("div");
item.className="chat-product";
item.innerHTML=`<span><b>${esc(p.brand)} ${esc(p.name)}</b><small>${inr(offers(p)[0].pr)} · ${finalTrust(p)}/100 estimated trust</small></span><button type="button" data-detail="${p.id}">Details</button>`;
cards.appendChild(item);
});
$("chatMessages").append(answer,cards);
$("chatMessages").scrollTop=$("chatMessages").scrollHeight;
}

document.addEventListener("click",e=>{
const target=e.target;
const t=target.closest("button");

if(t&&t.dataset.c){
cat=t.dataset.c;
chips();
list();
}

if(t&&t.dataset.sp)$("sp"+t.dataset.sp).classList.toggle("open");
if(t&&t.dataset.sh)$("sh"+t.dataset.sh).classList.toggle("open");
if(t&&t.dataset.detail!==undefined)showDetails(+t.dataset.detail);

if(t&&t.id==="tc"){
cmp=[];
list();
tray();
}

if(t&&t.id==="tg"&&cmp.length>1)showCmp();

if((t&&t.id==="mc")||target.id==="modal")$("modal").classList.remove("show");
if((t&&t.dataset.closeProduct!==undefined)||target.id==="productModal")$("productModal").classList.remove("show");

if(t&&t.id==="rs"){
$("q").value="";
$("mn").value="";
$("mx").value="";
$("so").value="rel";
cat="All";
chips();
list();
}

if(t&&t.dataset.compareDetail!==undefined){
const id=+t.dataset.compareDetail;
if(!cmp.includes(id)){
if(cmp.length>=3){
window.alert("You can compare up to 3 products.");
return;
}
cmp.push(id);
}
tray();
list();
showDetails(id);
}

if(t&&t.dataset.scrollStores!==undefined)$("detailStores").scrollIntoView({behavior:"smooth",block:"start"});

if(t&&t.id==="chatToggle"){
const panel=$("chatPanel");
panel.hidden=!panel.hidden;
t.setAttribute("aria-expanded",String(!panel.hidden));
if(!panel.hidden)$("chatInput").focus();
}
if(t&&t.id==="chatClose"){
$("chatPanel").hidden=true;
$("chatToggle").setAttribute("aria-expanded","false");
}
});

document.addEventListener("change",e=>{
const t=e.target;

if(t.dataset.cmp!==undefined){
const i=+t.dataset.cmp;

if(t.checked){
if(cmp.length>=3){
t.checked=false;
alert("You can compare up to 3 products.");
return;
}
cmp.push(i);
}else{
cmp=cmp.filter(x=>x!==i);
}
tray();
}

if(["mn","mx","so"].includes(t.id))list();
});

["q","mn","mx"].forEach(i=>$(i).addEventListener("input",list));
$("chatForm").addEventListener("submit",e=>{
e.preventDefault();
const input=$("chatInput");
handleChat(input.value);
input.value="";
});
document.addEventListener("keydown",e=>{
if(e.key==="Escape"){
$("modal").classList.remove("show");
$("productModal").classList.remove("show");
}
 });

const themeToggle=$("themeToggle");
const themeIcon=themeToggle.querySelector("span");
const themeMeta=document.querySelector('meta[name="theme-color"]');
const savedTheme=localStorage.getItem("smartcart-theme");
const initialTheme=savedTheme==="dark"||(savedTheme!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light";
function setTheme(theme,persist){
const dark=theme==="dark";
document.documentElement.dataset.theme=theme;
themeIcon.textContent=dark?"☀":"☾";
const label=dark?"Switch to light theme":"Switch to dark theme";
themeToggle.setAttribute("aria-label",label);
themeToggle.title=label;
themeToggle.setAttribute("aria-pressed",String(dark));
themeMeta.setAttribute("content",dark?"#11131a":"#f7f8fb");
if(persist)localStorage.setItem("smartcart-theme",theme);
}
setTheme(initialTheme,false);
themeToggle.addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark",true));

$("catalogueSummary").textContent=`Browse ${P.length} hand-picked products across ${Object.keys(C).length} categories. Scores and offers are illustrative demo estimates.`;
chips();
list();
tray();