/**
 * seedData.js
 *
 * Self-contained grocery seed data for the Frontend API Resilience Layer.
 * Guarantees that even if all backend APIs and public static fetches are unreachable,
 * the application continues to have complete, realistic, consistent English data.
 */

export const INITIAL_CATEGORIES = [
    { id: 1, category: "Organic Vegetables" },
    { id: 2, category: "Fresh Bakery" },
    { id: 3, category: "Fruit Juices" },
    { id: 4, category: "Beverages & Dairy" },
    { id: 5, category: "Meat & Seafood" },
    { id: 6, category: "Sweets & Honey" },
    { id: 7, category: "Fresh Fruits" }
];

export const INITIAL_BRANDS = [
    { id: 1, brand: "Organic Valley" },
    { id: 2, brand: "Sunstar" },
    { id: 3, brand: "Amber Jar" },
    { id: 4, brand: "Heinz" },
    { id: 5, brand: "Fresh Nature" },
    { id: 6, brand: "Pure Harvest" },
    { id: 7, brand: "Love Corn" }
];

export const INITIAL_USERS = [
    {
        id: 1,
        name: "FoodMart Admin",
        email: "admin@foodmart.com",
        password: "admin",
        phone: "+1 (415) 555-0148",
        address: "123 Market Street, Suite 400, San Francisco, CA",
        country: "United States",
        avatar: "reviewer-1.jpg",
        level: 1
    },
    {
        id: 2,
        name: "Green Valley Organic Farm",
        email: "seller@foodmart.com",
        password: "seller",
        phone: "+1 (503) 555-0192",
        address: "456 Orchard Lane, Portland, OR",
        country: "United States",
        avatar: "reviewer-2.jpg",
        level: 2
    },
    {
        id: 3,
        name: "Emily Carter",
        email: "user@foodmart.com",
        password: "user",
        phone: "+1 (206) 555-0164",
        address: "789 Oak Avenue, Seattle, WA",
        country: "United States",
        avatar: "reviewer-3.jpg",
        level: 0
    }
];

export const INITIAL_PRODUCTS = [
    {
        id: 1,
        name: "Organic Vine Tomatoes",
        price: 4.5,
        image: '["thumb-tomatoes.png","product-thumb-2.png"]',
        idCategory: 1,
        idBrand: 5,
        idUser: 2,
        companyProfile: "Fresh Nature Farm",
        detail: "Juicy organic red vine tomatoes rich in lycopene and vitamin C. Harvested fresh daily from certified farms, ideal for salads and homemade sauces.",
        status: 1
    },
    {
        id: 2,
        name: "Organic Baby Cucumbers",
        price: 3.2,
        image: '["thumb-cucumber.png","thumb-herb.jpg"]',
        idCategory: 1,
        idBrand: 1,
        idUser: 2,
        companyProfile: "Organic Valley",
        detail: "Crisp, naturally sweet organic baby cucumbers packed with refreshing hydration. Grown completely free of synthetic fertilizers and pesticides.",
        status: 1
    },
    {
        id: 3,
        name: "Fresh Rosemary & Herbs",
        price: 2.8,
        image: '["thumb-herb.jpg","thumb-tomatoes.png"]',
        idCategory: 1,
        idBrand: 5,
        idUser: 2,
        companyProfile: "Fresh Nature Farm",
        detail: "Aromatic fresh rosemary and culinary herb bundles that bring bright, savory depth to roasted meats, vegetables, and artisanal sauces.",
        status: 1
    },
    {
        id: 4,
        name: "Heinz Classic Tomato Ketchup",
        price: 4.2,
        image: '["thumb-tomatoketchup.png","product-thumb-2.png"]',
        idCategory: 1,
        idBrand: 4,
        idUser: 2,
        companyProfile: "Heinz Global",
        detail: "Iconic Heinz tomato ketchup crafted from sun-ripened red tomatoes with a perfectly balanced tangy-sweet flavor for every family meal.",
        status: 1
    },
    {
        id: 5,
        name: "Crunchy Butter Biscuits",
        price: 5.5,
        image: '["thumb-biscuits.png","product-large-1.jpg"]',
        idCategory: 2,
        idBrand: 2,
        idUser: 2,
        companyProfile: "Sunstar Bakery",
        detail: "Golden-baked butter biscuits with a delicate crunch and rich creamery aroma. The perfect companion for afternoon tea or warm milk.",
        status: 1
    },
    {
        id: 6,
        name: "Love Corn Sea Salt",
        price: 4.0,
        image: '["product-large-1.jpg","product-large-2.jpg"]',
        idCategory: 2,
        idBrand: 7,
        idUser: 2,
        companyProfile: "Love Corn Snacks",
        detail: "Crunchy roasted corn kernels lightly dusted with natural sea salt. Low-calorie, fiber-rich, and plant-based for smart everyday snacking.",
        status: 1
    },
    {
        id: 7,
        name: "Love Corn Smoked BBQ",
        price: 4.5,
        image: '["product-large-2.jpg","product-large-3.jpg"]',
        idCategory: 2,
        idBrand: 7,
        idUser: 2,
        companyProfile: "Love Corn Snacks",
        detail: "Bold, smoky BBQ-seasoned crunchy corn kernels made with 100% natural, gluten-free ingredients for an irresistible savory crunch.",
        status: 1
    },
    {
        id: 8,
        name: "Crunchy Whole Grain Cereals",
        price: 3.8,
        image: '["product-large-4.jpg","product-large-5.jpg"]',
        idCategory: 2,
        idBrand: 2,
        idUser: 2,
        companyProfile: "Sunstar Bakery",
        detail: "Wholesome toasted whole-wheat and organic oat cereal bites providing clean, steady energy to fuel your morning.",
        status: 1
    },
    {
        id: 9,
        name: "Sunstar 100% Fresh Orange Juice",
        price: 5.8,
        image: '["thumb-orange-juice.png","product-thumb-1.png"]',
        idCategory: 3,
        idBrand: 2,
        idUser: 2,
        companyProfile: "Sunstar Beverages",
        detail: "100% cold-pressed fresh orange juice with no added sugar or preservatives, bursting with natural vitamin C to support daily immunity.",
        status: 1
    },
    {
        id: 10,
        name: "Sunstar Fresh Melon Juice",
        price: 6.5,
        image: '["product-thumb-1.png","thumb-orange-juice.png"]',
        idCategory: 3,
        idBrand: 2,
        idUser: 2,
        companyProfile: "Sunstar Beverages",
        detail: "Refreshing sweet cantaloupe melon blended with tropical fruit nectar for an instant cooling boost on warm summer days.",
        status: 1
    },
    {
        id: 11,
        name: "Summer Tropical Fruit Smoothie",
        price: 7.2,
        image: '["product-large-3.jpg","thumb-raspberries.png"]',
        idCategory: 3,
        idBrand: 2,
        idUser: 2,
        companyProfile: "Sunstar Beverages",
        detail: "Velvety tropical fruit smoothie blending wild berries, ripe mango, and fresh passion fruit, naturally rich in antioxidants.",
        status: 1
    },
    {
        id: 12,
        name: "100% Organic Whole Milk",
        price: 4.8,
        image: '["thumb-milk.png","product-thumbnail-5.jpg"]',
        idCategory: 4,
        idBrand: 1,
        idUser: 2,
        companyProfile: "Organic Valley Dairy",
        detail: "100% pasteurized organic whole milk sourced from pasture-raised cows, rich in natural protein and calcium with a clean, creamy taste.",
        status: 1
    },
    {
        id: 13,
        name: "Organic Almond Milk",
        price: 5.6,
        image: '["thumb-milk.png","thumb-biscuits.png"]',
        idCategory: 4,
        idBrand: 1,
        idUser: 2,
        companyProfile: "Organic Valley Dairy",
        detail: "Smooth, unsweetened plant-based milk crafted from roasted organic almonds. Dairy-free, lactose-free, and naturally heart-healthy.",
        status: 1
    },
    {
        id: 14,
        name: "Wild Tuna in Olive Oil",
        price: 8.9,
        image: '["thumb-tuna.jpg","product-thumbnail-1.jpg"]',
        idCategory: 5,
        idBrand: 6,
        idUser: 2,
        companyProfile: "Pure Harvest Meats",
        detail: "Wild-caught ocean tuna packed in extra virgin olive oil. A savory, ready-to-eat source of lean protein and Omega-3 fatty acids.",
        status: 1
    },
    {
        id: 15,
        name: "Premium White Tuna Fillets",
        price: 9.5,
        image: '["thumb-tuna.jpg","thumb-herb.jpg"]',
        idCategory: 5,
        idBrand: 6,
        idUser: 2,
        companyProfile: "Pure Harvest Meats",
        detail: "Hand-selected solid white albacore tuna fillets prepared to European culinary standards, offering firm texture and delicate ocean flavor.",
        status: 1
    },
    {
        id: 16,
        name: "Pure Forest Wildflower Honey",
        price: 12.5,
        image: '["thumb-honey.jpg","product-thumb-11.jpg"]',
        idCategory: 6,
        idBrand: 3,
        idUser: 2,
        companyProfile: "Amber Jar Co.",
        detail: "Unfiltered raw wildflower honey harvested from pristine forest apiaries, glowing with rich amber color and beneficial natural enzymes.",
        status: 1
    },
    {
        id: 17,
        name: "Amber Jar Pure Blossom Honey",
        price: 14.0,
        image: '["product-thumb-11.jpg","product-thumb-12.jpg"]',
        idCategory: 6,
        idBrand: 3,
        idUser: 2,
        companyProfile: "Amber Jar Co.",
        detail: "Artisanal Amber Jar blossom honey gathered at peak spring bloom for a fragrant floral aroma and clean, silky sweetness.",
        status: 1
    },
    {
        id: 18,
        name: "Amber Jar Premium Wild Honey",
        price: 13.5,
        image: '["product-thumb-12.jpg","product-thumb-13.jpg"]',
        idCategory: 6,
        idBrand: 3,
        idUser: 2,
        companyProfile: "Amber Jar Co.",
        detail: "Thick, golden wild honey with complex floral notes—wonderful drizzled over warm pancakes, yogurt bowls, or herbal tea.",
        status: 1
    },
    {
        id: 19,
        name: "Amber Jar Raw Honeycomb",
        price: 18.0,
        image: '["product-thumb-13.jpg","product-thumb-14.jpg"]',
        idCategory: 6,
        idBrand: 3,
        idUser: 2,
        companyProfile: "Amber Jar Co.",
        detail: "Whole raw honeycomb straight from the hive, packed with pure nectar, tender beeswax, and natural propolis for a gourmet pairing.",
        status: 1
    },
    {
        id: 20,
        name: "Crispy Sea Salt Potato Chips",
        price: 3.6,
        image: '["thumb-junk.jpg","thumb-biscuits.png"]',
        idCategory: 6,
        idBrand: 2,
        idUser: 2,
        companyProfile: "Sunstar Snacks",
        detail: "Thinly sliced kettle-cooked potato chips lightly seasoned with pink sea salt, crafted without artificial colors or preservatives.",
        status: 1
    },
    {
        id: 21,
        name: "Fresh Cavendish Bananas",
        price: 3.0,
        image: '["thumb-bananas.png","product-thumbnail-2.jpg"]',
        idCategory: 7,
        idBrand: 5,
        idUser: 2,
        companyProfile: "Fresh Nature Farm",
        detail: "Naturally ripened sweet Cavendish bananas rich in potassium, magnesium, and dietary fiber for convenient, wholesome energy.",
        status: 1
    },
    {
        id: 22,
        name: "Fresh Organic Raspberries",
        price: 7.5,
        image: '["thumb-raspberries.png","product-thumbnail-3.jpg"]',
        idCategory: 7,
        idBrand: 5,
        idUser: 2,
        companyProfile: "Fresh Nature Farm",
        detail: "Plump, ruby-red organic raspberries hand-picked at peak ripeness with a vibrant sweet-tart flavor ideal for desserts and smoothies.",
        status: 1
    },
    {
        id: 23,
        name: "Organic Hass Avocados",
        price: 5.5,
        image: '["thumb-avocado.png","product-thumbnail-4.jpg"]',
        idCategory: 7,
        idBrand: 1,
        idUser: 2,
        companyProfile: "Organic Valley",
        detail: "Creamy, buttery organic Hass avocados packed with heart-healthy monounsaturated fats—perfect for toast, guacamole, and fresh salads.",
        status: 1
    }
];

export const INITIAL_BLOGS = [
    {
        id: 1,
        title: "Chinese Char Siu Inspired Honey Baked Ham",
        description: "This year, instead of buying an expensive ready-made roast, craft your own glossy, sweet-and-savory char siu honey baked ham right at home.",
        content: "Char siu inspired honey baked ham brings together classic Western holiday comfort with rich, aromatic Asian glaze flavors.<br/><br/>Brushing raw wildflower honey and fragrant five-spice char siu marinade onto the roast creates a golden caramelized crust while keeping every slice tender and juicy inside.<br/><br/>Use Amber Jar pure honey and farm-fresh pork ham for the deepest, most memorable flavor at your next family dinner!",
        image: "post-thumb-1.jpg",
        createdAt: "2025-06-12",
        updatedAt: "2025-06-15",
        author: "Chef Gordon",
        idAuth: 1
    },
    {
        id: 2,
        title: "Easiest Ever Instant Pot Italian Osso Buco",
        description: "Melt-in-your-mouth Italian braised beef shanks in a rich organic tomato and wine sauce using just 6 fresh ingredients in one hour.",
        content: "Osso Buco is a beloved specialty of Lombardy, Italy. Slow-braised beef shanks simmer gently with organic red tomatoes, white wine, crisp celery, and sweet carrots until fork-tender.<br/><br/>The secret to its unforgettable aroma is tying a fresh bundle of rosemary and thyme sprigs directly into the braising pot.<br/><br/>Serve alongside crusty garlic sourdough bread and a glass of chilled fresh-pressed orange juice for a warm, comforting family meal.",
        image: "post-thumb-2.jpg",
        createdAt: "2025-05-28",
        updatedAt: "2025-05-30",
        author: "Chef Mario",
        idAuth: 1
    },
    {
        id: 3,
        title: "Pan-Seared Beef Tenderloin with Fresh Farm Herbs",
        description: "Buttery, fork-tender beef tenderloin seared with aromatic garden rosemary and paired with a colorful artisanal sauce board.",
        content: "Beef tenderloin is the most succulent and delicate cut of beef. When pan-seared in grass-fed butter alongside freshly harvested organic rosemary sprigs, your kitchen immediately fills with bistro-worthy aroma.<br/><br/>Season simply with flaky sea salt and freshly cracked black pepper to highlight the meat's natural sweetness, and pair with baby cucumber salad and organic vine tomatoes.",
        image: "post-thumb-3.jpg",
        createdAt: "2025-05-15",
        updatedAt: "2025-05-18",
        author: "FoodMart Kitchen",
        idAuth: 1
    },
    {
        id: 4,
        title: "The Crispiest, Easiest Golden Roasted Potatoes",
        description: "Master British-style roasted potatoes with ultra-crunchy golden crusts and cloud-soft, fluffy centers every single time.",
        content: "Golden roasted potatoes are the ultimate side dish for any dinner table. To achieve shattering crispness on the outside while keeping a pillowy interior, parboil the potatoes in salted water and gently shake them in the colander to roughen their edges before tossing in extra virgin olive oil.<br/><br/>Finish straight out of the oven with flaky sea salt and chopped fresh herbs for irresistible savory flavor.",
        image: "post-thumb-1.jpg",
        createdAt: "2025-04-20",
        updatedAt: "2025-04-22",
        author: "Sarah Jenkins, RD",
        idAuth: 1
    },
    {
        id: 5,
        title: "10 Organic Superfoods to Naturally Boost Immunity",
        description: "Discover antioxidant-rich fresh berries, raw wildflower honey, and vibrant organic greens that support everyday vitality.",
        content: "A thriving lifestyle begins with clean, nutrient-dense whole ingredients. Fresh organic raspberries, crisp cucumbers, creamy Hass avocados, and raw honey deliver essential vitamins A, C, and E alongside healthy fats.<br/><br/>Explore FoodMart's daily fresh produce aisles to keep your kitchen stocked with certified organic essentials for the whole family!",
        image: "post-thumb-2.jpg",
        createdAt: "2025-04-05",
        updatedAt: "2025-04-08",
        author: "Dr. Emily Green",
        idAuth: 1
    }
];

export const INITIAL_ORDERS = [
    {
        id: 1001,
        orderCode: 1001,
        userId: 3,
        name: "Emily Carter",
        email: "user@foodmart.com",
        phone: "+1 (206) 555-0164",
        address: "789 Oak Avenue, Seattle, WA",
        description: "ORD-1001",
        total: 24.8,
        date: new Date(Date.now() - 86400000 * 2).toISOString(),
        updatedAt: new Date(Date.now() - 86400000 * 2).toLocaleDateString('en-US'),
        status: "In Transit",
        paymentMethod: "Online Payment (QR)",
        orderDetails: [
            {
                product: {
                    id: 1,
                    name: "Organic Vine Tomatoes",
                    price: 4.5,
                    image: '["thumb-tomatoes.png"]'
                },
                quantity: 2
            },
            {
                product: {
                    id: 23,
                    name: "Organic Hass Avocados",
                    price: 5.5,
                    image: '["thumb-avocado.png"]'
                },
                quantity: 2
            },
            {
                product: {
                    id: 12,
                    name: "100% Organic Whole Milk",
                    price: 4.8,
                    image: '["thumb-milk.png"]'
                },
                quantity: 1
            }
        ]
    },
    {
        id: 1002,
        orderCode: 1002,
        userId: 3,
        name: "Emily Carter",
        email: "user@foodmart.com",
        phone: "+1 (206) 555-0164",
        address: "789 Oak Avenue, Seattle, WA",
        description: "ORD-1002",
        total: 19.1,
        date: new Date(Date.now() - 86400000 * 5).toISOString(),
        updatedAt: new Date(Date.now() - 86400000 * 5).toLocaleDateString('en-US'),
        status: "Delivered",
        paymentMethod: "Cash on Delivery (COD)",
        orderDetails: [
            {
                product: {
                    id: 9,
                    name: "Sunstar 100% Fresh Orange Juice",
                    price: 5.8,
                    image: '["thumb-orange-juice.png"]'
                },
                quantity: 2
            },
            {
                product: {
                    id: 22,
                    name: "Fresh Organic Raspberries",
                    price: 7.5,
                    image: '["thumb-raspberries.png"]'
                },
                quantity: 1
            }
        ]
    }
];
