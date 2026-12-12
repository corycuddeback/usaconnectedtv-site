/*
  USA Connected TV — Industry Solutions content
  ------------------------------------------------
  One entry per industry. The Solutions page, every industry address
  (/solutions/<slug>/) and the homepage banner are all built from this list.

  To add an industry:
    1. Add an entry below (slug = the web address, e.g. "rv-dealers").
    2. Copy the folder solutions/gyms/ to solutions/<slug>/ (no edits needed).
*/
window.USA_INDUSTRIES = [
  {
    slug: "gyms",
    name: "Gyms & Fitness",
    pitch: "We reach the people in your area who are ready to get in shape, from New Year’s resolution-makers to everyday lifters, on the streaming shows they watch on their big-screen TV.",
    groups: [
      {
        title: "People just getting started",
        why: "Households shopping for their first workout clothes and fitness books. They’re the strongest January joiners, so we put you in front of them in December.",
        audiences: ["Exercise & Fitness – New to Category Browsers", "Women’s Athletic Apparel – New to Category", "Exercise & Fitness Books", "Health, Fitness and Dieting eBooks"]
      },
      {
        title: "Already living the lifestyle",
        why: "People who already train and track what they eat. They’re the ones most likely to switch gyms for a better one.",
        audiences: ["Exercise and Fitness Enthusiasts", "Interested in Health, Fitness & Dieting", "Interested in App – Health & Fitness", "Meal Replacement Shakes"]
      },
      {
        title: "Working out at home today",
        why: "They stream workout videos and fitness shows. A real gym is their natural next step.",
        audiences: ["Favorite Streaming Genre – Fitness", "Exercise & Fitness Amazon Video Channel Streamers", "Fitness and Yoga Movies and TV", "Audio Streaming – Fitness Enthusiasts"]
      },
      {
        title: "Buying gear and supplements",
        why: "Gym bags, training clothes, fitness trackers, pre-workout and protein: the things people buy when they have somewhere to go work out.",
        audiences: ["Gym Drawstring Bags", "Men’s Workout & Training T-Shirts", "Fitness Trackers", "Sports Nutrition Pre-Workout Products", "Sports Nutrition Protein Bars"]
      },
      {
        title: "Yoga, spin and class lovers",
        why: "For studios and gyms with group classes, we add the people buying yoga mats, yoga wear and indoor cycling gear.",
        audiences: ["Yoga Enthusiasts", "Yoga Mats", "Women’s Yoga Leggings", "Bike Resistance Trainers"]
      }
    ]
  },
  {
    slug: "jewelry",
    name: "Jewelry Stores",
    pitch: "We reach the people in your area who are shopping for jewelry, getting engaged or married, and buying luxury watches, on the streaming shows they watch on their big-screen TV.",
    groups: [
      {
        title: "Shopping for jewelry right now",
        why: "People actively browsing rings, necklaces, earrings and bracelets, for themselves or as a gift.",
        audiences: ["Jewelry", "Women’s Rings", "Women’s Necklaces", "Women’s Earrings", "Men’s Jewelry"]
      },
      {
        title: "Couples getting engaged and married",
        why: "Engagement-ring shoppers and couples with an active wedding registry, from the proposal all the way to the big day.",
        audiences: ["Engagement Rings", "Active Wedding Registry", "Wedding Products", "Weddings Books"]
      },
      {
        title: "Luxury shoppers and big gift-givers",
        why: "People who buy premium brands and expensive gifts. They’re the strongest audience for the holidays and Valentine’s Day.",
        audiences: ["Predicted Luxury Brands Gifter", "Luxury Stores Customers", "Predicted Luxury Fashion Enthusiast", "Luxury Car Owners"]
      },
      {
        title: "Fine watch buyers",
        why: "High-end watch enthusiasts, plus first-time watch buyers who are often shopping for a gift.",
        audiences: ["Predicted Luxury Watch Enthusiast", "Men’s Wrist Watches", "Women’s Wrist Watches", "Watches – New to Category"]
      },
      {
        title: "Gift moments all year",
        why: "We time your ads to the occasions that sell jewelry: Valentine’s Day, Father’s Day, and new parents shopping for a push present.",
        audiences: ["Valentine’s Day Gifts", "Father’s Day Gifts", "Baby Gift Sets", "Baby Keepsake Products"]
      }
    ]
  },
  {
    slug: "hvac",
    name: "HVAC",
    pitch: "We reach homeowners in your service area whose house isn’t heating or cooling right, plus the people who just moved in and inherited someone else’s system.",
    results: {
      title: "Real results: a residential HVAC and plumbing client, October 2026",
      intro: "Their :30 commercial ran on Prime Video, Tubi, The Roku Channel and 38 other streaming networks, aimed at homeowners Amazon had seen shopping for heating and home-repair products.",
      stats: [
        ["200,138", "commercials aired"],
        ["73,863", "households reached"],
        ["433", "offline conversions: households that visited their website after seeing the commercial, measured by Amazon"],
        ["47", "QR code scans straight from the TV screen"]
      ],
      image: "/dashboard-hvac-oct.jpg",
      imageAlt: "USA Connected TV client dashboard for a home services client, October 1–31, 2026: 200,138 impressions, 73,863 households reached, 433 off-Amazon conversions, 47 QR code scans, 41 streaming networks",
      caption: "The client’s October dashboard. Client name hidden; cost is private to each client.",
      offer: "300,000 commercials runs $7,500, with Amazon-measured reporting on households reached and website visits.",
      book: "https://calendly.com/usaconnectedtv"
    },
    groups: [
      {
        title: "Homeowners only",
        why: "Every campaign starts with homeowners in your service area. Renters call the landlord. Homeowners call you.",
        audiences: ["Predicted Homeowners", "Interested in Home Improvement", "Interested in DIY Home Improvement"]
      },
      {
        title: "Houses that aren’t heating right",
        why: "In fall and winter, we find people buying space heaters, thermostats and furnace filters. When the space heater comes out, the furnace isn’t keeping up.",
        audiences: ["Indoor Space Heaters", "Indoor Electric Space Heaters", "Home Thermostats & Accessories", "Furnace Filters"]
      },
      {
        title: "Houses that aren’t cooling right",
        why: "In spring and summer, window units and tower fans mean no central air, or central air that can’t keep up. A strong audience for ductless mini-splits.",
        audiences: ["Room Air Conditioners", "Through-the-Wall Air Conditioners", "Household Window Fans", "Household Tower Fans"]
      },
      {
        title: "New homeowners",
        why: "People who just moved in and are finding out what’s wrong with the house, including an old system they didn’t choose.",
        audiences: ["Recent Movers (1 Month)", "Recent Movers (3 Months)", "Recently Moved", "New Home Buyers"]
      },
      {
        title: "Ready to upgrade",
        why: "Smart-home, energy-conscious and clean-air shoppers. Prime prospects for heat pumps, high-efficiency systems and indoor air quality.",
        audiences: ["Home Automation Enthusiasts", "Home Automation Hubs & Controllers", "Green Home and Garden", "Home Charcoal Air Purifiers"]
      }
    ]
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    pitch: "We reach homeowners in your service area who are fighting a clog, a leak, or a dead water heater right now, before they call someone else.",
    groups: [
      {
        title: "Fighting a clog right now",
        why: "The strongest plumbing signal there is. When the drain cleaner fails and the drain snake comes out, the next call is a plumber.",
        audiences: ["Chemical Drain Openers", "Interested in Chemical Drain Openers", "Drain Augers", "Kitchen Drains & Strainers"]
      },
      {
        title: "Leaks and repairs",
        why: "Running toilets, dripping faucets, and homeowners attempting real plumbing work they may not finish.",
        audiences: ["Toilet Repair Kits", "Rough Plumbing and Building Supplies", "Bathroom Sink Faucets & Parts", "Bathtub & Shower Diverter Valves"]
      },
      {
        title: "Big-ticket jobs",
        why: "A water heater that died or is leaking means a $1,500 to $4,000 install, and many new toilets are put in by a plumber.",
        audiences: ["Water Heaters", "Toilets"]
      },
      {
        title: "Homeowners and new movers",
        why: "Every campaign is limited to homeowners, plus people who just moved in and are discovering the house’s plumbing problems.",
        audiences: ["Predicted Homeowners", "Recent Movers (1 Month)", "Recent Movers (3 Months)", "New Home Buyers"]
      },
      {
        title: "Remodels and water quality",
        why: "For plumbers who do bathroom remodels, high-end fixtures, or whole-house filtration and softeners.",
        audiences: ["Bathroom Vanities", "Bathroom Vessel Sinks", "Touchless Kitchen Sink Faucets", "Showerhead Filters", "Replacement Under-Sink Water Filters"]
      }
    ]
  },
  {
    slug: "casinos",
    name: "Casinos & Resorts",
    pitch: "We fill your showroom, restaurants, spa, and golf course with locals who love exactly what you’re offering, on the streaming shows they watch at home.",
    groups: [
      {
        title: "Fans of the acts on your stage",
        why: "Tell us who’s coming to your showroom and we reach fans of that artist and genre, from classic rock and country to R&B and lounge.",
        audiences: ["Music Enthusiasts", "Music Videos and Concerts", "Audio Streaming – Bon Jovi", "Audio Streaming – Frank Sinatra", "Country Music Enthusiasts"]
      },
      {
        title: "Comedy and stage-show fans",
        why: "Stand-up lovers for your comedy nights, and theater and musical fans for Broadway-style productions.",
        audiences: ["Interested in Entertainment – Stand-Up Comedy", "Favorite Streaming Genre – Comedy", "Broadway Musical Media", "Interested in Performing Arts – Drama & Theater"]
      },
      {
        title: "Food and wine lovers",
        why: "People who cook, read about food and wine, and make a night of a great dinner out. Built for your restaurants.",
        audiences: ["Interested in Cookbooks, Food & Wine"]
      },
      {
        title: "Spa and self-care regulars",
        why: "Premium skin care shoppers and salon-and-spa fans, the guests most likely to book a treatment.",
        audiences: ["Interested in Beauty Products – Professional Salon & Spa", "Interested in Facial Treatments & Masks", "Premium Shoppers of Skin Care (US)"]
      },
      {
        title: "Golfers",
        why: "People buying clubs, bags and golf apparel, plus new golfers just getting into the game. Built for resorts with a course.",
        audiences: ["Interested in Sports – Golf", "Complete Golf Club Sets", "Golf Club Bags", "Men’s Golf Clothing", "Golf Purchasers – New to Category Browsers"]
      }
    ]
  },
  {
    slug: "personal-injury",
    name: "Personal Injury Law",
    pitch: "The more someone drives, the more likely they are to be in an accident. We put your firm in front of the drivers, riders, and commuters in your market who spend the most time on the road.",
    groups: [
      {
        title: "High-mileage drivers",
        why: "Gig drivers, delivery drivers, commuters and salespeople: the people buying phone mounts, seat cushions and car organizers because they practically live in their cars.",
        audiences: ["Cell Phone Car Cradles & Mounts", "Automotive Seat Cushions", "Automotive Consoles & Organizers", "Pizza Delivery Bags", "Automotive Warning & Emergency Lights"]
      },
      {
        title: "Dash cam buyers",
        why: "Safety-conscious drivers. Many buy a dash camera right after an accident or an insurance dispute.",
        audiences: ["Car On-Dash Mounted Cameras"]
      },
      {
        title: "Motorcycle riders",
        why: "Riders buying helmets, protective gear and parts. For firms that take motorcycle cases.",
        audiences: ["Motorcycle & Powersports Helmets", "Motorcycle and Powersports Parts and Accessories", "Motorcycle Protective Pants & Chaps"]
      },
      {
        title: "Bicycle commuters",
        why: "Adults riding on the road, often to work, buying bikes, helmets and lights. For firms that take bike accident cases.",
        audiences: ["Bikes", "Comfort Bikes", "Bike Helmets & Accessories", "Bike Lights & Reflectors"]
      },
      {
        title: "Families on the road",
        why: "Parents buying car seat accessories: families who drive every day with the people who matter most in the back seat.",
        audiences: ["Child Safety Car Seat Accessories", "Car Seat Automotive Seat Protector", "Car Seat Strap & Belt Covers"]
      }
    ]
  },
  {
    slug: "casual-dining",
    name: "Casual Dining",
    pitch: "We fill your tables with locals who love a great meal out, matched to your menu, on the streaming shows they watch on their big-screen TV.",
    groups: [
      {
        title: "Food lovers",
        why: "People who love trying new food and flavors, the natural crowd for a sit-down restaurant.",
        audiences: ["Foodies", "Recipes & Cooking", "Fish & Seafood", "Pasta & Noodles"]
      },
      {
        title: "Cuisine fans",
        why: "Households already into a specific kind of food, matched to your menu.",
        audiences: ["Italian", "Mexican", "Middle Eastern", "Pizza"]
      },
      {
        title: "Health-conscious diners",
        why: "Guests looking for lighter options, a fit for restaurants with healthy menus.",
        audiences: ["Low Carb", "Sugar Free", "Diet & Nutrition"]
      },
      {
        title: "Gift givers",
        why: "People who buy restaurant gift cards, bringing new guests through your door.",
        audiences: ["Restaurant Gift Card Buyers"]
      },
      {
        title: "Drinks and nightlife",
        why: "Adults who enjoy wine, beer and drinks, a match for bar and grill restaurants.",
        audiences: ["Wine", "Beer", "Coffee"]
      }
    ]
  },
  {
    slug: "specialty-retail",
    name: "Specialty Retail",
    pitch: "We reach the shoppers in your area who are already buying what you sell, on the streaming shows they watch at home, and give them a reason to come into your store.",
    groups: [
      {
        title: "Fashion",
        why: "Shoppers actively browsing and buying clothing right now, ready for a reason to come into the store.",
        audiences: ["Men’s Clothing", "Women’s Clothing", "Shoes"]
      },
      {
        title: "Sporting goods",
        why: "Households already shopping for gear, a natural match for sporting goods and outdoor stores.",
        audiences: ["Golf", "Fishing"]
      },
      {
        title: "Beauty and personal care",
        why: "Shoppers in the market for beauty products, ideal for salons, boutiques and beauty retailers.",
        audiences: ["Makeup", "Skincare"]
      },
      {
        title: "Home and garden",
        why: "People upgrading their homes right now, ready for home decor, kitchen and bedding stores.",
        audiences: ["Kitchen", "Bedding"]
      },
      {
        title: "Entertainment",
        why: "Families and gamers shopping for fun, a fit for toy, game and hobby shops.",
        audiences: ["Toys", "Games"]
      }
    ]
  }
];
