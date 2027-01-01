// Sorted ideas. Key = idea id from /api/ideas. The board applies each entry once, on the next load after a deploy.
// Fields: lane ("1".."18" or "inbox"), title (short, own words), summary (one plain sentence, own words),
// optional: emoji (fallback picture), image (https picture URL, or null to use the emoji), link, note,
// cards: [ {lane, title, summary, emoji, link} ] to split a pasted list into several cards.
export default {
  "my6culjk-8717ae00": {
    "lane": "16",
    "title": "Ishigaki firefly night walk",
    "summary": "A guided evening walk on Ishigaki Island to see tiny glowing fireflies, which come out from March to June.",
    "note": "Ishigaki is a 1-hour flight from Naha, so this means swapping the Kerama day or adding a few nights there.",
    "emoji": "\u2728",
    "image": null,
    "link": "https://ishigaki-pipi.com/en/ishigakijima-firefly",
    "by": "Someone"
  },
  "my6dc97j-7c644a44": {
    "lane": "16",
    "title": "Yubu Island by water buffalo cart",
    "summary": "Ride a water buffalo cart across the shallow sea to Yubu, a tiny garden island next to Iriomote, while the guide plays the sanshin.",
    "note": "Iriomote is a ferry ride from Ishigaki, so this pairs with the firefly walk if you add a few nights out there.",
    "emoji": "\ud83d\udc03",
    "image": null,
    "link": "https://www.japan.travel/en/spot/472/",
    "by": "Austin"
  },
  "my6d1g81-b1c8e968": {
    "lane": "1",
    "title": "RYSE hotel in Hongdae (stay idea)",
    "summary": "A design-led boutique hotel in Seoul's lively Hongdae area, with a rooftop bar and art shows.",
    "note": "An idea for the Seoul base. Hongdae is on the airport train line, but farther from the palaces than Jongno.",
    "emoji": "\ud83c\udfe8",
    "image": null,
    "link": "https://rysehotel.com/",
    "by": "Someone"
  },
  "plan-2026-12-27-flight-buffer": {
    "change": {
      "text": "Move important events away from flight days in case of delays",
      "by": "Shannon",
      "status": "done",
      "note": "The pottery class moved from Day 2 to Day 4, and the glassmaking moved from Day 12 to Day 13 (the aquarium day moved to Day 12). No must-do is on or next to a flight day now."
    },
    "moves": [
      { "card": "p-2-2", "lane": "4", "position": 2 },
      { "card": "p-12-1", "lane": "13", "position": 1 },
      { "card": "p-12-2", "lane": "13", "position": 2 },
      { "card": "p-13-1", "lane": "12", "position": 1 },
      { "card": "p-13-2", "lane": "12", "position": 2 }
    ]
  },
  "my6l7yf8-ef43301d": {
    "lane": "3",
    "title": "Starfield Library at COEX",
    "summary": "A huge two-story wall of open bookshelves in the middle of COEX Mall in Gangnam. It's free to wander in and a great photo stop.",
    "note": "COEX is a short ride from Seokchon Lake and Lotte World Tower.",
    "emoji": "\ud83d\udcda",
    "image": null,
    "by": "Devon"
  },
  "my6l61vw-b42b527c": {
    "lane": "3",
    "title": "Dongdaemun Design Plaza (DDP)",
    "summary": "Zaha Hadid's swooping silver building and plaza, free to walk around and lit up nicely at night.",
    "note": "DDP is near Gwangjang Market, so it could also pair with Day 4.",
    "emoji": "\ud83c\udfdb\ufe0f",
    "image": null,
    "by": "Devon"
  },
  "my6l2ced-72d76e3e": {
    "lane": "4",
    "title": "Myeongdong night market and Myeongdong Kyoja",
    "summary": "Evening street-food stalls in Myeongdong, plus noodles and dumplings at Myeongdong Kyoja, a long-loved spot listed in the Michelin Guide.",
    "note": "Myeongdong sits at the foot of Namsan, so it fits right after N Seoul Tower at sunset.",
    "emoji": "\ud83c\udf62",
    "image": null,
    "by": "Devon"
  },
  "my6kzrks-6c87e8f4": {
    "lane": "2",
    "title": "Ikseon-dong hanok lanes and salt bread",
    "summary": "Narrow lanes of old hanok houses turned into caf\u00e9s and little shops, with famous salt bread bakeries. Insadong is right next door.",
    "note": "A short walk from the palaces, so it fits the Day 2 hanok theme.",
    "emoji": "\ud83e\udd50",
    "image": null,
    "by": "Devon"
  },
  "my6kspzt-fc4620d7": {
    "by": "Devon",
    "cards": [
      {
        "lane": "5",
        "title": "Onion caf\u00e9",
        "summary": "A popular caf\u00e9 in an old industrial building, known for its pastries. It fits right in with the Seongsu caf\u00e9 streets.",
        "emoji": "\u2615"
      },
      {
        "lane": "6",
        "title": "Hongdae and Gyeongui Line Forest Park",
        "summary": "Young, lively Hongdae with street performers and shops, next to a long, leafy park built on an old rail line.",
        "emoji": "\ud83c\udfb8"
      },
      {
        "lane": "3",
        "title": "Gangnam Style hands statue",
        "summary": "A quick, silly photo stop with the giant bronze hands outside COEX, steps from Starfield Library.",
        "emoji": "\ud83d\udd7a"
      },
      {
        "lane": "inbox",
        "title": "Changdeokgung Palace",
        "summary": "A calmer palace than Gyeongbokgung, with a famous rear garden you can visit on a guided tour.",
        "note": "Day 2 already has one palace. This could replace it, or go on the free day.",
        "emoji": "\ud83c\udfef"
      },
      {
        "lane": "inbox",
        "title": "Seoul City Wall walk",
        "summary": "A walk along the old stone city wall, with views over the rooftops. The Naksan stretch starts near Dongdaemun.",
        "note": "Needs a day with some free time, maybe the free day or with DDP.",
        "emoji": "\ud83e\uddf1"
      }
    ]
  },
  "my6ou3pa-f3d3aace": {
    "lane": "5",
    "title": "HAUS NOWHERE, Gentle Monster's Seongsu flagship",
    "summary": "A multi-floor eyewear store that feels more like an art show, with giant installations. It's free to walk in and right in the Seongsu caf\u00e9 area.",
    "note": "Open daily 11 am to 9 pm, according to Devon.",
    "emoji": "\ud83d\udd76\ufe0f",
    "image": null,
    "by": "Devon"
  },
  "my6os2x1-c281a225": {
    "lane": "6",
    "title": "Gentle Monster Sinsa flagship on Garosu-gil",
    "summary": "The eyewear brand's showroom store with a striking, installation-style interior, on Garosu-gil's leafy shopping street in Sinsa.",
    "note": "Sinsa is south of the river in Gangnam, so it could also pair with COEX on Day 3.",
    "emoji": "\ud83d\udd76\ufe0f",
    "image": null,
    "by": "Devon"
  },
  "my6o3he9-994c5058": {
    "lane": "17",
    "title": "mui, a small inn and caf\u00e9 in Nanjo",
    "summary": "A cozy couple-run inn with a caf\u00e9 and a lounge around a sunken hearth, in Nanjo near Okinawa World. Visitors can stop by the caf\u00e9 Monday to Wednesday afternoons.",
    "note": "It's also a stay idea if you want a quiet night in the south instead of Naha.",
    "emoji": "\ud83c\udf75",
    "image": null,
    "by": "Shannon"
  },
  "my6o0hkd-91ec5a1c": {
    "lane": "16",
    "title": "Snorkeling or diving",
    "summary": "Time in the water to see coral and sea turtles. The Kerama Islands on Day 16 have some of Okinawa's clearest water.",
    "note": "Day 16 already has a beach and snorkel stop. A dive would need a booking with a local shop, so tell me if you want me to look for one.",
    "emoji": "\ud83e\udd3f",
    "image": null,
    "by": "Shannon"
  },
  "my6o259a-e3024834": {
    "lane": "inbox",
    "title": "TikTok video 1 of 5",
    "summary": "A TikTok video Shannon shared. I couldn't open it, so I don't know yet what place it shows.",
    "note": "Tell me the place or activity and I'll put it on a day.",
    "emoji": "\ud83c\udfac",
    "image": null,
    "by": "Shannon"
  },
  "my6ogncq-dc0ceb9c": {
    "lane": "inbox",
    "title": "TikTok video 2 of 5",
    "summary": "A TikTok video Shannon shared. I couldn't open it, so I don't know yet what place it shows.",
    "note": "Tell me the place or activity and I'll put it on a day.",
    "emoji": "\ud83c\udfac",
    "image": null,
    "by": "Shannon"
  },
  "my6ogwuh-df00fd5a": {
    "lane": "inbox",
    "title": "TikTok video 3 of 5",
    "summary": "A TikTok video Shannon shared. I couldn't open it, so I don't know yet what place it shows.",
    "note": "Tell me the place or activity and I'll put it on a day.",
    "emoji": "\ud83c\udfac",
    "image": null,
    "by": "Shannon"
  },
  "my6oh6hl-d9733dbe": {
    "lane": "inbox",
    "title": "TikTok video 4 of 5",
    "summary": "A TikTok video Shannon shared. I couldn't open it, so I don't know yet what place it shows.",
    "note": "Tell me the place or activity and I'll put it on a day.",
    "emoji": "\ud83c\udfac",
    "image": null,
    "by": "Shannon"
  },
  "my6ohfu6-ed3c7c38": {
    "lane": "inbox",
    "title": "TikTok video 5 of 5",
    "summary": "A TikTok video Shannon shared. I couldn't open it, so I don't know yet what place it shows.",
    "note": "Tell me the place or activity and I'll put it on a day.",
    "emoji": "\ud83c\udfac",
    "image": null,
    "by": "Shannon"
  },
  "my6ohfu6-ed3c7c38@2": {
    "lane": "4",
    "title": "Seoul day video: Gwangjang, Dongdaemun, Myeongdong",
    "summary": "A creator's Seoul day with a massage in Gangnam, lunch at Gwangjang Market and shopping in Dongdaemun and Myeongdong. Most of it lines up with Day 4.",
    "note": "A Gangnam massage could fit Day 3 near COEX if you want one.",
    "emoji": "\ud83d\udc86",
    "image": null,
    "by": "Shannon"
  },
  "my6o259a-e3024834@2": {
    "lane": "15",
    "title": "Traditional Okinawan food day video",
    "summary": "A day of eating only traditional Ryukyuan dishes, like Okinawa soba. Naha's market and old streets are the easiest place to try them.",
    "note": "I could only read the caption, not the names of the places in the video.",
    "emoji": "\ud83c\udf5c",
    "image": null,
    "by": "Shannon"
  },
  "my6oh6hl-d9733dbe@2": {
    "lane": "15",
    "title": "Okinawa food video, starting at Yakitori Gou",
    "summary": "A food roundup that opens at Yakitori Parlor Gou, a lively Okinawa-style yakitori spot in Naha. Good for a dinner on a Naha night.",
    "note": "The video had no caption, so I only know the first stop.",
    "emoji": "\ud83c\udf62",
    "image": null,
    "by": "Shannon"
  },
  "my6ogwuh-df00fd5a@2": {
    "lane": "11",
    "title": "Where to stay in Okinawa: 4 areas with hotel picks",
    "summary": "A photo post comparing four areas to stay on Okinawa's main island, with budget to luxury hotel picks for each. Handy for choosing the Onna and Naha hotels.",
    "note": "TikTok wanted a sign-in to show the slides, so I couldn't read which areas and hotels it picks.",
    "emoji": "\ud83c\udfe8",
    "image": null,
    "by": "Shannon"
  },
  "my6ogncq-dc0ceb9c@2": {
    "lane": "12",
    "title": "Okinawa main island highlights video",
    "summary": "A group trip's roundup of everything they did on Okinawa's main island, from gardens and caf\u00e9s to beaches. A good list of ideas for the Onna days.",
    "note": "It's a mix of spots. Tell me which ones you liked and I'll give them their own cards.",
    "emoji": "\ud83c\udf3a",
    "image": null,
    "by": "Shannon"
  },
  "my6ogncq-dc0ceb9c@3": {
    "lane": "12",
    "title": "Okinawa main island highlights video",
    "summary": "A group trip's roundup of everything they did on Okinawa's main island, from gardens and caf\u00e9s to beaches.",
    "note": "TikTok only plays this video after a sign-in, so I couldn't read every stop. The one place I could confirm is Tsuboya pottery street in Naha, whose old south kiln shows on the cover.",
    "emoji": "\ud83c\udf3a",
    "image": null,
    "by": "Shannon"
  },
  "my6ogncq-dc0ceb9c@4": {
    "lane": "12",
    "title": "Okinawa main island highlights video",
    "summary": "A group trip's roundup of everything they did on Okinawa's main island, from gardens and caf\u00e9s to beaches.",
    "note": "TikTok only plays this video after a sign-in. The one stop I could confirm is Tsuboya pottery street in Naha.",
    "emoji": "\ud83c\udf3a",
    "image": null,
    "by": "Shannon"
  },
  "my6o3he9-994c5058@2": {
    "lane": "17",
    "title": "mui, a small inn in Nanjo (stay idea)",
    "summary": "A cozy little inn in Nanjo, in Okinawa's quiet south, with a lounge around a sunken hearth.",
    "note": "Shannon means this as a place to stay. It's now a hotel option for the Naha nights (3 nights), about 40 minutes' drive from the Kerama ferry.",
    "emoji": "\ud83c\udfe1",
    "by": "Shannon"
  },
  "my7r9sh3-f37458f9": {
    "by": "Shannon",
    "cards": [
      {
        "lane": "6",
        "title": "Korean head spa at NEOK in Gangnam",
        "summary": "A relaxing Korean head spa with a scalp massage and hair wash at NEOK, a private spa near Sinnonhyeon Station.",
        "note": "Visit Seoul lists a 60-minute head spa for about \u20a9160,000. Sinsa is one stop away, so it pairs with the Gentle Monster store. Not booked.",
        "emoji": "\ud83d\udc86",
        "link": "https://english.visitseoul.net/entertainment/neok-aesthetic/ENPu0f2tx"
      },
      {
        "lane": "13",
        "title": "Japanese head spa at Halekulani Okinawa",
        "summary": "A Japanese-style head spa at the Halekulani Okinawa spa, on the Onna coast where we plan to stay.",
        "note": "Its spa menu lists a 60-minute head spa for about \u00a530,700, and a shorter 30-minute one. Not booked.",
        "emoji": "\ud83d\udc86",
        "link": "https://www.okinawa.halekulani.com/en/spa/menu/"
      }
    ]
  },
  "my7r17xz-badd3723": {
    "change": {
      "status": "done",
      "text": "mui is meant as a hotel to stay at",
      "note": "mui is now one of the hotel choices for the 3 Naha nights, and its card says it's a stay idea."
    },
    "by": "Shannon"
  },
  "coffee-20261228": {
    "by": "Claude",
    "cards": [
      {
        "lane": "2",
        "title": "Morning coffee: Tailor Coffee, Seochon",
        "summary": "A big roastery caf\u00e9 with hand-drip coffee and fresh bakes, on the stone-wall lane beside Gyeongbokgung Palace.",
        "note": "Opens 8 am daily, per Visit Seoul. It's on the ground floor, a short walk from the palace.",
        "emoji": "\u2615",
        "link": "https://english.visitseoul.net/area/tailorcoffee/ENPoy0arv"
      },
      {
        "lane": "6",
        "title": "Morning coffee: Coffee Fiel, Sinsa",
        "summary": "An artsy roastery caf\u00e9 near Sinsa Station with its own seasonal coffees and pastries from an in-house baker.",
        "note": "Opens 8 am on weekdays and 11 am on weekends, per Visit Seoul. Close to the Gentle Monster store and NEOK.",
        "emoji": "\u2615",
        "link": "https://english.visitseoul.net/restaurants/2024-Coffee-Fiel_/46707"
      },
      {
        "lane": "9",
        "title": "Morning coffee: Terarosa, Gyeongju",
        "summary": "A huge hanok-style caf\u00e9 at the end of Hwangnidan-gil, looking out over the grassy royal tombs.",
        "note": "Opens 9 am daily. A family travel guide says it has no high chairs or changing tables, and some door sills are raised.",
        "emoji": "\u2615",
        "link": "https://mom-mom.net/en/travel/places/678f69247c2627e93a181598"
      },
      {
        "lane": "10",
        "title": "Morning coffee: Caf\u00e9 385, Yeongdo",
        "summary": "A big multi-floor ocean-view caf\u00e9 and bakery on Yeongdo island, on the road to Taejongdae.",
        "note": "Opens 10 am daily. Visit Busan lists an elevator, step-free access and parking.",
        "emoji": "\u2615",
        "link": "https://www.visitbusan.net/index.do?menuCd=DOM_000000302003001000&uc_seq=2099&lang_cd=en"
      },
      {
        "lane": "17",
        "title": "Morning coffee: Hamabe no Chaya, Nanjo",
        "summary": "A seaside caf\u00e9 in Nanjo with big windows, a rooftop and tables right on the beach.",
        "note": "Opens 8 am, with some irregular days off. It's in the same Tamagusuku area of Nanjo as Okinawa World.",
        "emoji": "\u2615",
        "link": "https://www.gltjp.com/en/directory/item/18204/"
      }
    ]
  },
  "plan-2026-12-28-coffee": {
    "change": {
      "text": "Start most mornings with a cute coffee shop",
      "by": "Shannon",
      "status": "done",
      "note": "Added a caf\u00e9 as the first stop on Days 2, 6, 9, 10 and 17, and moved Onion to the top of Day 5. Travel, island and early-start mornings are left without one."
    },
    "moves": [
      {
        "card": "i-coffee-20261228-1",
        "lane": "2",
        "position": 1
      },
      {
        "card": "i-my6kspzt-fc4620d7-1",
        "lane": "5",
        "position": 1
      },
      {
        "card": "i-coffee-20261228-2",
        "lane": "6",
        "position": 1
      },
      {
        "card": "i-coffee-20261228-3",
        "lane": "9",
        "position": 1
      },
      {
        "card": "i-coffee-20261228-4",
        "lane": "10",
        "position": 1
      },
      {
        "card": "i-coffee-20261228-5",
        "lane": "17",
        "position": 1
      }
    ]
  },
  "coffee2-20261228": {
    "by": "Claude",
    "cards": [
      {
        "lane": "3",
        "title": "Coffee on Songnidan-gil",
        "summary": "A lane of small caf\u00e9s and bakeries just east of Seokchon Lake, an easy first stop before the blossom walk.",
        "note": "Visit Korea suggests Oh, Linzi there for egg sandwiches. Small caf\u00e9s here can have a wait.",
        "emoji": "\u2615",
        "link": "https://www.google.com/maps/search/?api=1&query=cafe+Songnidan-gil+Songpa+Seoul"
      },
      {
        "lane": "4",
        "title": "Coffee in Ikseon-dong: Seoul Coffee",
        "summary": "A hanok caf\u00e9 in the old Ikseon-dong lanes, a short walk from Gwangjang Market, known for red bean butter bread.",
        "note": "Opens 11 am, per Visit Seoul, so it works best after the market.",
        "emoji": "\u2615",
        "link": "https://english.visitseoul.net/area/Seoul-Coffee-Ikseon-Branch/ENP039310"
      },
      {
        "lane": "7",
        "title": "Coffee at Seoul Station before the train",
        "summary": "A quick coffee and pastry at Seoul Station before the fast train to Busan.",
        "note": "The station has plenty of chain caf\u00e9s and bakeries.",
        "emoji": "\u2615",
        "link": "https://www.google.com/maps/search/?api=1&query=cafe+Seoul+Station"
      },
      {
        "lane": "8",
        "title": "Coffee in Gamcheon Culture Village",
        "summary": "One of the little rooftop or hillside caf\u00e9s in Gamcheon, with views over the painted houses.",
        "note": "The village has many small caf\u00e9s, so we can pick one when we get there.",
        "emoji": "\u2615",
        "link": "https://www.google.com/maps/search/?api=1&query=cafe+Gamcheon+Culture+Village+Busan"
      },
      {
        "lane": "11",
        "title": "Coffee at Gimhae Airport before the flight",
        "summary": "A coffee and snack at Busan's airport before the short flight to Naha.",
        "note": "Gimhae's international terminal has caf\u00e9s before and after security.",
        "emoji": "\u2615",
        "link": "https://www.google.com/maps/search/?api=1&query=cafe+Gimhae+International+Airport"
      },
      {
        "lane": "12",
        "title": "Coffee in Motobu near the aquarium",
        "summary": "A coffee stop in Motobu town on the drive up to the aquarium.",
        "note": "It's about an hour's drive from Onna, so this can also be a stop on the way back.",
        "emoji": "\u2615",
        "link": "https://www.google.com/maps/search/?api=1&query=cafe+Motobu+Okinawa"
      },
      {
        "lane": "13",
        "title": "Coffee near Onna before glassmaking",
        "summary": "A coffee near the hotel on the Onna coast before the drive to the Sizuku glass workshop in Yomitan.",
        "note": "Sizuku's morning session starts at 9:30, so this needs to be quick, or later if we book the 1 pm session.",
        "emoji": "\u2615",
        "link": "https://www.google.com/maps/search/?api=1&query=cafe+Onna+Okinawa"
      },
      {
        "lane": "14",
        "title": "Coffee on Kouri Island",
        "summary": "A seaside caf\u00e9 on Kouri Island, after crossing the long bridge.",
        "note": "Japan's tourism site says Kouri has several caf\u00e9s, so we can pick one when we get there.",
        "emoji": "\u2615",
        "link": "https://www.google.com/maps/search/?api=1&query=cafe+Kouri+Island+Okinawa"
      },
      {
        "lane": "15",
        "title": "Coffee near Shuri Castle",
        "summary": "A coffee near Shuri before walking up to the castle.",
        "note": "For specialty coffee, Coffee Potohoto in Naha's Sakaemachi Market is a well-known local roaster.",
        "emoji": "\u2615",
        "link": "https://www.google.com/maps/search/?api=1&query=cafe+Shuri+Naha+Okinawa"
      },
      {
        "lane": "16",
        "title": "Coffee by Tomari Port before the ferry",
        "summary": "A coffee and something to go near Tomari Port before the morning ferry to the Kerama Islands.",
        "note": "The ferry leaves early, so a takeaway is the easiest.",
        "emoji": "\u2615",
        "link": "https://www.google.com/maps/search/?api=1&query=cafe+Tomari+Port+Naha"
      }
    ]
  },
  "plan-2026-12-28-coffee-2": {
    "change": {
      "text": "Give pretty much every day a coffee option",
      "by": "Shannon",
      "status": "done",
      "note": "Every day now starts with a coffee option except Day 1 (arrival) and Day 18 (flight home, which already has a last breakfast)."
    },
    "moves": [
      {
        "card": "i-coffee2-20261228-1",
        "lane": "3",
        "position": 1
      },
      {
        "card": "i-coffee2-20261228-2",
        "lane": "4",
        "position": 1
      },
      {
        "card": "i-coffee2-20261228-3",
        "lane": "7",
        "position": 1
      },
      {
        "card": "i-coffee2-20261228-4",
        "lane": "8",
        "position": 1
      },
      {
        "card": "i-coffee2-20261228-5",
        "lane": "11",
        "position": 1
      },
      {
        "card": "i-coffee2-20261228-6",
        "lane": "12",
        "position": 1
      },
      {
        "card": "i-coffee2-20261228-7",
        "lane": "13",
        "position": 1
      },
      {
        "card": "i-coffee2-20261228-8",
        "lane": "14",
        "position": 1
      },
      {
        "card": "i-coffee2-20261228-9",
        "lane": "15",
        "position": 1
      },
      {
        "card": "i-coffee2-20261228-10",
        "lane": "16",
        "position": 1
      }
    ]
  },
  "north-20261229": {
    "by": "Shannon",
    "cards": [
      {
        "lane": "2",
        "title": "Morning coffee: Camel Coffee, Seochon",
        "summary": "A small, well-loved coffee bar on the lane west of Gyeongbokgung Palace, saved by Shannon.",
        "note": "Opens 8 am daily. Shannon's pick, so it's first, with Tailor Coffee down the street as a backup.",
        "emoji": "\u2615",
        "link": "https://north.industries/place/c7283dfa-0d7f-4f4b-98e6-6a1476312639"
      },
      {
        "lane": "2",
        "title": "Soha Salt Pond salt bread",
        "summary": "A popular Ikseon-dong bakery caf\u00e9 known for fresh salt bread, saved by Shannon.",
        "note": "Opens 9 am. It's in the same lanes as the Ikseon-dong must-do.",
        "emoji": "\ud83e\udd50",
        "link": "https://north.industries/place/31f61885-f598-435b-baac-05fbcff79314"
      },
      {
        "lane": "2",
        "title": "Lunch at Ikseon Chwihyang",
        "summary": "A cozy restaurant in the Ikseon-dong hanok lanes, saved by Shannon.",
        "note": "Opens at noon daily. Rain Report and Jayeondo salt bread are a few doors away (in Saved nearby).",
        "emoji": "\ud83c\udf5c",
        "link": "https://north.industries/place/303d3eea-4abf-458c-ad05-80779eecf26d"
      },
      {
        "lane": "5",
        "title": "NYU NYU in Seongsu",
        "summary": "A big, playful accessories and fashion shop in Seongsu, saved by Shannon.",
        "note": "Open 10 am to 11 pm daily, a short walk from the Seongsu caf\u00e9 streets.",
        "emoji": "\ud83d\udecd\ufe0f",
        "link": "https://north.industries/place/42b34897-c0d2-4735-84f0-f450182366c3"
      },
      {
        "lane": "11",
        "title": "Kibougaoka Beach",
        "summary": "A small, quiet beach on the Onna coast, saved by Shannon.",
        "note": "A first sunset and splash after the drive up from Naha.",
        "emoji": "\ud83c\udfd6\ufe0f",
        "link": "https://north.industries/place/1a57655c-2d9c-407e-ab56-2c5fa2317627"
      },
      {
        "lane": "11",
        "title": "Happy More Farmers Market",
        "summary": "A farmers market in Ginowan with local fruit, vegetables and snacks, saved by Shannon.",
        "note": "Open 10 am to 6 pm, on the drive from the airport to Onna. Handy for room snacks and baby food.",
        "emoji": "\ud83e\udd6d",
        "link": "https://north.industries/place/228a8555-12b7-43f9-9a37-508bae955a57"
      },
      {
        "lane": "11",
        "title": "Cocoroar caf\u00e9 in Minatogawa",
        "summary": "A caf\u00e9 in Minatogawa Stateside Town, the old American houses turned into shops in Urasoe, saved by Shannon.",
        "note": "Open 11 am to 6 pm, closed Wednesdays. A good lunch stop on the drive north.",
        "emoji": "\u2615",
        "link": "https://north.industries/place/33e7b54b-0506-41ab-924e-20e8d9bd2091"
      },
      {
        "lane": "12",
        "title": "Tetsukono Soba",
        "summary": "An adorable little Okinawa soba shop in Motobu, near the aquarium, saved by Shannon.",
        "note": "Open 11 am to 4 pm, closed Thursdays. Lunch after the aquarium.",
        "emoji": "\ud83c\udf5c",
        "link": "https://north.industries/place/53282608-f915-4225-89a9-5f24c4ac0502"
      },
      {
        "lane": "12",
        "title": "Ten no Fune caf\u00e9",
        "summary": "A small French-style caf\u00e9 in the hills of Motobu, saved by Shannon.",
        "note": "Open 10:30 am to 2:30 pm, closed Mondays and Fridays.",
        "emoji": "\ud83e\udd57",
        "link": "https://north.industries/place/6ad9f7f3-70cd-44ed-83fd-74a3f82c0195"
      },
      {
        "lane": "13",
        "title": "Clay coffee and gallery",
        "summary": "A calm caf\u00e9 and gallery by Zakimi Castle in Yomitan, saved by Shannon.",
        "note": "Open 11 am to 5 pm (Sat 9 to 4), closed Thursdays and Sundays. Coffee after the glass class.",
        "emoji": "\u2615",
        "link": "https://north.industries/place/ee99ac60-00ad-447a-a2c8-038194e19f1f"
      },
      {
        "lane": "13",
        "title": "Ryukyu Glass Works Umikaze",
        "summary": "A Ryukyu glass studio and shop in Yomitan, where anyone can try glassblowing, saved by Shannon.",
        "note": "Open 9 am to 5 pm. Another glass studio near Sizuku, good for browsing or a second try.",
        "emoji": "\ud83c\udf76",
        "link": "https://north.industries/place/8086ba06-eb52-43ad-8050-1550a6e74956"
      },
      {
        "lane": "14",
        "title": "Lunch at Kaisen Shokudo Kurochan",
        "summary": "A seafood diner in Nakijin, close to Kouri Island, saved by Shannon.",
        "note": "Open 11 am to 4 pm, closed Tuesday to Thursday.",
        "emoji": "\ud83d\udc1f",
        "link": "https://north.industries/place/f72e0864-c0fd-485a-a7c7-f164b4dcb9a3"
      },
      {
        "lane": "15",
        "title": "HUU'S COFFEE",
        "summary": "A popular coffee and brunch spot near Makishi Market in Naha, saved by Shannon.",
        "note": "Open 8 am to 7 pm daily, a few minutes from Kokusai Street.",
        "emoji": "\u2615",
        "link": "https://north.industries/place/806b920f-bcc6-4f45-8447-5718c07d0471"
      },
      {
        "lane": "15",
        "title": "Dinner at Uomaru",
        "summary": "A no-frills local sushi spot in Naha's Maejima, saved by Shannon.",
        "note": "Open for lunch and dinner daily.",
        "emoji": "\ud83c\udf63",
        "link": "https://north.industries/place/076397bf-c48a-45fd-ba22-154b10604d5a"
      },
      {
        "lane": "16",
        "title": "Pork Tamago Onigiri",
        "summary": "Okinawa's famous pork and egg rice balls, from the shop by Makishi Market, saved by Shannon.",
        "note": "Opens 7 am, so it works before the ferry. Shannon notes there's often a line.",
        "emoji": "\ud83c\udf59",
        "link": "https://north.industries/place/9ac1d094-b152-4ef3-bcb2-c9fdf7766309"
      },
      {
        "lane": "17",
        "title": "Dinner at Densuke Shoten",
        "summary": "A casual izakaya in Naha's Sakaemachi market area, saved by Shannon.",
        "note": "Opens 4 pm daily, after the Senagajima sunset.",
        "emoji": "\ud83c\udf62",
        "link": "https://north.industries/place/9cf4e1b6-d420-4c02-9b23-3688a1d82c68"
      },
      {
        "lane": "18",
        "title": "Breakfast at OKI ZEN",
        "summary": "A highly rated breakfast caf\u00e9 near Kokusai Street, saved by Shannon.",
        "note": "Opens 7 am daily, for a last breakfast before the flight.",
        "emoji": "\ud83c\udf73",
        "link": "https://north.industries/place/748e9039-2edb-4754-9bc8-6d3b8a47bf51"
      },
      {
        "lane": "18",
        "title": "Takahara Coffee Roastery",
        "summary": "A small Naha roastery for coffee and beans to take home, saved by Shannon.",
        "note": "Opens 9 am (1:30 pm on Thursdays).",
        "emoji": "\u2615",
        "link": "https://north.industries/place/68b9e2c4-4e79-4a65-b90b-ce0ba1947a5b"
      }
    ]
  },
  "plan-2026-12-29-north": {
    "change": {
      "text": "Add Shannon's saved places from North",
      "by": "Shannon",
      "status": "done",
      "note": "18 of her 35 Seoul and Okinawa places are on days now. The rest are in Saved nearby under each stop."
    },
    "moves": [
      {"card": "i-north-20261229-13", "lane": "15", "position": 1},
      {"card": "i-north-20261229-18", "lane": "18", "position": 2},
      {
        "card": "i-north-20261229-1",
        "lane": "2",
        "position": 1
      },
      {
        "card": "i-north-20261229-17",
        "lane": "18",
        "position": 1
      },
      {
        "card": "i-north-20261229-15",
        "lane": "16",
        "position": 1
      }
    ]
  },
  "northblocks-20261230": {
    "by": "Shannon",
    "cards": [
      {
        "lane": "2",
        "title": "Afternoon in Ikseon-dong",
        "summary": "A loose wander through the Ikseon-dong hanok lanes, stopping at whichever of Shannon's saved spots look good.",
        "note": "Saved in North: Soha Salt Pond and Jayeondo for salt bread, Rain Report caf\u00e9, Ikseon Chwihyang for lunch.",
        "emoji": "\ud83e\udd50",
        "link": "https://north.industries/place/303d3eea-4abf-458c-ad05-80779eecf26d"
      },
      {
        "lane": "11",
        "title": "On the drive up to Onna",
        "summary": "Easy stops on the way north from the airport, ending at the beach near the hotel.",
        "note": "Saved in North: Cocoroar in Minatogawa Stateside Town, Happy More Farmers Market, then sunset at Kibougaoka Beach.",
        "emoji": "\ud83d\ude97",
        "link": "https://www.north.industries/list/e954126c-0f40-4370-87ef-c34746f61828"
      },
      {
        "lane": "12",
        "title": "Lunch around Motobu",
        "summary": "Two of Shannon's saved lunch spots near the aquarium; pick one.",
        "note": "Saved in North: Tetsukono Soba (closed Thursdays) or Ten no Fune caf\u00e9 (closed Mondays and Fridays).",
        "emoji": "\ud83c\udf5c",
        "link": "https://www.north.industries/list/e954126c-0f40-4370-87ef-c34746f61828"
      },
      {
        "lane": "13",
        "title": "Afternoon in Yomitan",
        "summary": "After the glass class, a slow afternoon at the saved caf\u00e9s and glass shop near Zakimi Castle.",
        "note": "Saved in North: Clay coffee and gallery, Fullcafe Chateau, and Ryukyu Glass Works Umikaze.",
        "emoji": "\u2615",
        "link": "https://www.north.industries/list/e954126c-0f40-4370-87ef-c34746f61828"
      },
      {
        "lane": "15",
        "title": "On the drive to Naha: Awase",
        "summary": "Shops and food in Awase and Okinawa City, on the way from Onna down to Naha.",
        "note": "Saved in North: Gururi Awase for pork belly skewers, der burg, ReOK and Tonton House for home goods.",
        "emoji": "\ud83c\udf62",
        "link": "https://www.north.industries/list/e954126c-0f40-4370-87ef-c34746f61828"
      },
      {
        "lane": "15",
        "title": "Evening around Makishi",
        "summary": "Dinner and a wander near Makishi Market and Kokusai Street, close to the Naha hotels.",
        "note": "Saved in North: Uomaru for no-frills local sushi. Takahara Coffee and OKI ZEN are close by for the morning.",
        "emoji": "\ud83c\udf63",
        "link": "https://www.north.industries/list/e954126c-0f40-4370-87ef-c34746f61828"
      }
    ]
  },
  "north-fold-20261230": {"remove": ["i-north-20261229-2", "i-north-20261229-3", "i-north-20261229-5", "i-north-20261229-6", "i-north-20261229-7", "i-north-20261229-8", "i-north-20261229-9", "i-north-20261229-10", "i-north-20261229-11", "i-north-20261229-14"]},
  "plan-2026-12-30-north-blocks": {"change": {"text": "Show Shannon's North places as neighborhood blocks", "by": "Shannon", "status": "done", "note": "Loose stretches now name a few saved places and link to North, instead of a card for every stop."}, "moves": [{"card": "i-northblocks-20261230-5", "lane": "15", "position": 3}]},
  "plan-2026-12-30-day15-order": {"change": {"text": "Order Day 15 by the drive from Onna to Naha", "by": "Claude", "status": "done", "note": "Awase comes first on the way down, then Shuri, then HUU'S near Makishi Market."}, "moves": [{"card": "i-northblocks-20261230-5", "lane": "15", "position": 1}, {"card": "i-north-20261229-13", "lane": "15", "position": 5}]},
  "split-remove-20261230": {"remove": ["p-6-2", "p-12-2", "i-my6l2ced-72d76e3e", "i-my6kspzt-fc4620d7-2"]},
  "split-20261230": {
    "cards": [
      {
        "lane": "6",
        "title": "DMZ tour",
        "summary": "A guided day tour to the border between North and South Korea, with lookouts and the old tunnels.",
        "by": "Claude",
        "emoji": "\ud83e\ude96"
      },
      {
        "lane": "6",
        "title": "Everland theme park",
        "summary": "Korea's biggest theme park, about an hour south of Seoul, with rides, a zoo and big seasonal gardens.",
        "by": "Claude",
        "emoji": "\ud83c\udfa2"
      },
      {
        "lane": "13",
        "title": "Onna beaches",
        "summary": "Calm resort beaches along the Onna coast, like Moon Beach and Tiger Beach.",
        "by": "Claude",
        "emoji": "\ud83c\udfd6\ufe0f"
      },
      {
        "lane": "13",
        "title": "Manzamo cliff",
        "summary": "A grassy cliff over the sea, shaped like an elephant's trunk.",
        "by": "Claude",
        "emoji": "\ud83d\udc18"
      },
      {
        "lane": "4",
        "title": "Myeongdong night market",
        "summary": "Evening street-food stalls along the Myeongdong shopping streets.",
        "by": "Devon",
        "emoji": "\ud83c\udf62",
        "link": "https://www.google.com/maps/search/?api=1&query=Myeongdong+Night+Market",
        "must": true
      },
      {
        "lane": "4",
        "title": "Myeongdong Kyoja",
        "summary": "A long-loved Myeongdong spot for knife-cut noodles and dumplings, listed in the Michelin Guide.",
        "by": "Devon",
        "emoji": "\ud83e\udd5f",
        "must": true,
        "note": "Open 10:30 am to 9 pm daily."
      },
      {
        "lane": "6",
        "title": "Hongdae",
        "summary": "A young, lively neighborhood with street performers, indie shops and caf\u00e9s.",
        "by": "Devon",
        "emoji": "\ud83c\udfb8"
      },
      {
        "lane": "6",
        "title": "Gyeongui Line Forest Park",
        "summary": "A long, leafy park built on an old rail line, right next to Hongdae.",
        "by": "Devon",
        "emoji": "\ud83c\udf33"
      }
    ]
  },
  "plan-2026-12-30-split": {"change": {"text": "One event per card", "by": "Shannon", "status": "done", "note": "DMZ and Everland, Onna beaches and Manzamo, Myeongdong market and Kyoja, Hongdae and the forest park are now separate cards."}, "moves": [{"card": "i-split-20261230-5", "lane": "4", "position": 5}, {"card": "i-split-20261230-6", "lane": "4", "position": 6}, {"card": "i-split-20261230-1", "lane": "6", "position": 3}, {"card": "i-split-20261230-2", "lane": "6", "position": 4}, {"card": "i-split-20261230-7", "lane": "6", "position": 5}, {"card": "i-split-20261230-8", "lane": "6", "position": 6}, {"card": "i-split-20261230-3", "lane": "13", "position": 3}, {"card": "i-split-20261230-4", "lane": "13", "position": 4}]},
  "notes-20261230": {"notes": {"i-my6d1g81-b1c8e968": "", "i-north-20261229-1": "Opens 8 am daily.", "i-coffee-20261228-1": "Opens 8 am daily.", "i-my6kzrks-6c87e8f4": "", "i-coffee2-20261228-1": "Oh, Linzi there is known for egg sandwiches.", "i-my6l61vw-b42b527c": "", "i-coffee2-20261228-2": "Opens 11 am.", "i-my6ohfu6-ed3c7c38": "", "i-my6ou3pa-f3d3aace": "Open daily 11 am to 9 pm.", "i-north-20261229-4": "Open 10 am to 11 pm daily.", "i-coffee-20261228-2": "Opens 8 am on weekdays and 11 am on weekends.", "i-my6os2x1-c281a225": "", "i-my7r9sh3-f37458f9-1": "About \u20a9160,000 for 60 minutes. Not booked.", "i-coffee2-20261228-3": "", "i-coffee2-20261228-4": "", "i-coffee-20261228-3": "Opens 9 am. No high chairs or changing tables.", "i-coffee-20261228-4": "Opens 10 am. Elevator and step-free access.", "i-coffee2-20261228-5": "", "i-my6ogwuh-df00fd5a": "", "i-coffee2-20261228-6": "", "i-coffee2-20261228-7": "Sizuku's morning class starts at 9:30, so keep this one quick.", "i-my7r9sh3-f37458f9-2": "About \u00a530,700 for 60 minutes, or a 30-minute option. Not booked.", "i-coffee2-20261228-8": "CAFE fukurubi has ocean views near Heart Rock, from noon.", "i-north-20261229-13": "Open 8 am to 7 pm daily.", "i-coffee2-20261228-9": "Coffee Potohoto in Sakaemachi Market is a well-known local roaster.", "i-my6o259a-e3024834": "", "i-my6oh6hl-d9733dbe": "", "i-north-20261229-15": "Opens 7 am. There's often a line.", "i-coffee2-20261228-10": "", "i-my6culjk-8717ae00": "Needs a flight to Ishigaki, so only if we add nights there.", "i-my6dc97j-7c644a44": "Needs nights on Ishigaki or Iriomote.", "i-my6o0hkd-91ec5a1c": "A dive needs a booking with a local dive shop.", "i-coffee-20261228-5": "Opens 8 am, with some irregular days off.", "i-my6o3he9-994c5058": "About 40 minutes' drive south of Naha.", "i-north-20261229-16": "Opens 4 pm daily.", "i-north-20261229-17": "Opens 7 am daily.", "i-my6l7yf8-ef43301d": "", "i-my6kspzt-fc4620d7-4": "", "i-my6kspzt-fc4620d7-5": ""}},
  "notes-20261230b": {"notes": {"i-my6ogncq-dc0ceb9c": "Most are already on the plan. Urashima Dinner Theater in Naha serves an Okinawan dinner with a dance show."}},
  "my9l4rcf-d66ff0cc": {"lane": "13", "title": "Open an oyster and keep the pearl", "summary": "A short workshop where you pick an oyster, open it yourself and keep the pearl inside, Austin's wish for the trip.", "note": "Kirara in Onna, near Manzamo, is quick and starts around ¥3,300. Mother Sea near Kokusai Street in Naha sets it in a pendant.", "emoji": "🦪", "image": null, "link": "", "by": "Austin"},
  "my9l4u3b-8e88c0a7": {"lane": "2", "title": "Hanbok photos at Gyeongbokgung", "summary": "Renting traditional Korean hanbok for couple photos around Gyeongbokgung Palace.", "note": "Rental shops are right by the palace, and wearing hanbok gets you into the palace free.", "emoji": "👘", "image": null, "link": "", "by": "Austin"},
  "my9l4uhd-8d7b149b": {"lane": "6", "title": "CHEYUL mother-of-pearl workshop", "summary": "A Seoul class where you make your own Korean mother-of-pearl lacquer piece to take home.", "note": "", "emoji": "🐚", "image": null, "link": "", "by": "Austin"},
  "my9l4tt0-8baa7506": {"lane": "13", "title": "Yachimun pottery village", "summary": "A village of pottery kilns and craft studios in Yomitan, close to the glass class.", "note": "", "emoji": "🏺", "image": null, "link": "https://www.gltjp.com/en/directory/item/19537/", "by": "Austin"},
  "my9l4tfk-524be651": {"lane": "17", "title": "Bingata dyeing class", "summary": "A hands-on class where you stencil your own piece of bingata, Okinawa's bright traditional dyed fabric.", "note": "Classes run near Kokusai Street in Naha and take about 30 to 90 minutes. Not booked.", "emoji": "🎨", "image": null, "link": "", "by": "Austin"},
  "my9l4t3n-36e7430e": {"lane": "15", "title": "Dinner with live sanshin music", "summary": "Dinner at a small Okinawan restaurant with live folk songs on the sanshin, a three-string banjo.", "note": "", "emoji": "🪕", "image": null, "link": "", "by": "Austin"},
  "my9l4sqv-571b5e13": {"lane": "16", "title": "Phantom Island sandbar boat trip", "summary": "A boat trip from Ishigaki to a sandbar that only shows up at low tide, with snorkeling.", "note": "Needs Ishigaki nights. Tours may have a minimum age, so ask about the baby.", "emoji": "🏝️", "image": null, "link": "", "by": "Austin"},
  "my9l4sdo-7b1c5210": {"lane": "16", "title": "Southern Cross stargazing on Ishigaki", "summary": "A night of stargazing on Ishigaki, one of the few places in Japan where the Southern Cross can be seen.", "note": "Needs Ishigaki nights.", "emoji": "🌌", "image": null, "link": "", "by": "Austin"},
  "my9l4s2e-6a8dc67c": {"lane": "16", "title": "Iriomote mangrove river cruise", "summary": "A boat ride up a jungle river lined with mangroves on Iriomote, a ferry ride from Ishigaki.", "note": "Needs Ishigaki nights. Pairs with the Yubu buffalo cart as one day trip.", "emoji": "🛶", "image": null, "link": "", "by": "Austin"},
  "my9l4rpu-283615f6": {"lane": "16", "title": "Taketomi village", "summary": "A tiny island of red-tiled houses and white sand lanes, a short ferry from Ishigaki.", "note": "Needs Ishigaki nights.", "emoji": "🏘️", "image": null, "link": "https://www.japan.travel/en/spot/566/", "by": "Austin"},
  "my9l4v3h-f451a37d": {"lane": "inbox", "title": "Pearl diving with the ama in Mie", "summary": "A pearl diving experience in Mie with the traditional ama divers, where you may keep a pearl.", "note": "On mainland Japan, not on this route. The Okinawa pearl card covers the same wish.", "emoji": "🤿", "image": null, "link": "", "by": "Austin"},
  "my9l4us1-cf84ee46": {"lane": "inbox", "title": "Tea ceremony in Kyoto", "summary": "A quiet traditional tea ceremony in Kyoto to end the trip.", "note": "Only fits if two Kyoto nights are added at the end.", "emoji": "🍵", "image": null, "link": "", "by": "Austin"},
  "plan-2026-12-30-austin": {"change": {"text": "Place Austin's new ideas", "by": "Claude", "status": "done", "note": "Hanbok before the palace on Day 2, the pearl near Manzamo on Day 13, bingata before the Day 17 sunset."}, "moves": [{"card": "i-my9l4u3b-8e88c0a7", "lane": "2", "position": 3}, {"card": "i-my9l4rcf-d66ff0cc", "lane": "13", "position": 5}, {"card": "i-my9l4tfk-524be651", "lane": "17", "position": 3}]},
  "rework-20261230": {"by": "Claude", "cards": [{"lane": "12", "title": "Coffee at Naha Airport before the flight", "summary": "A coffee at Naha Airport after dropping off the rental car, before the short hop to Ishigaki.", "emoji": "☕", "link": "https://www.google.com/maps/search/?api=1&query=cafe+Naha+Airport+domestic+terminal"}, {"lane": "12", "title": "Return the car and fly to Ishigaki", "summary": "About an hour's drive from Onna to Naha Airport, then a short flight to Ishigaki, about an hour.", "emoji": "✈️", "link": ""}, {"lane": "13", "title": "Coffee by Ishigaki's ferry terminal", "summary": "Cafés in Ishigaki town, a short walk from the island ferry terminal, for coffee before the boat to Taketomi.", "emoji": "☕", "link": "https://www.google.com/maps/search/?api=1&query=cafe+near+Ishigaki+Port+Island+Terminal"}, {"lane": "14", "title": "Coffee by the port before the Iriomote ferry", "summary": "A quick coffee near the island ferry terminal before the boat to Iriomote.", "emoji": "☕", "link": "https://www.google.com/maps/search/?api=1&query=cafe+near+Ishigaki+Port+Island+Terminal"}, {"lane": "15", "title": "Fly back to Naha", "summary": "The short flight from Ishigaki back to Naha, then a taxi or monorail into the city.", "emoji": "✈️", "link": ""}, {"lane": "17", "title": "Bukubuku tea, Okinawa's frothy tea", "summary": "A cup of bukubuku tea, Okinawa's traditional frothed tea, at a Naha tea house, in place of the Kyoto tea ceremony.", "note": "Uchina Chaya Buku Buku in Naha serves it. The bigger tea ceremony classes near Shuri are for ages 6 and up.", "emoji": "🍵", "link": ""}]},
  "plan-2026-12-30-rework": {"change": {"text": "Rework the plan around Austin's ideas", "by": "Shannon", "status": "done", "note": "Ishigaki gets 3 nights; Seoul goes to 5, Busan and Onna to 3. Old plan saved and can be restored."}, "moves": [{"card": "p-1-1", "lane": "1", "position": 1}, {"card": "p-1-2", "lane": "1", "position": 2}, {"card": "i-my6d1g81-b1c8e968", "lane": "1", "position": 3}, {"card": "i-split-20261230-7", "lane": "1", "position": 4}, {"card": "i-split-20261230-8", "lane": "1", "position": 5}, {"card": "i-north-20261229-1", "lane": "2", "position": 1}, {"card": "i-coffee-20261228-1", "lane": "2", "position": 2}, {"card": "i-my9l4u3b-8e88c0a7", "lane": "2", "position": 3}, {"card": "p-2-1", "lane": "2", "position": 4}, {"card": "p-2-3", "lane": "2", "position": 5}, {"card": "i-my6kzrks-6c87e8f4", "lane": "2", "position": 6}, {"card": "i-northblocks-20261230-1", "lane": "2", "position": 7}, {"card": "i-coffee2-20261228-1", "lane": "3", "position": 1}, {"card": "p-3-1", "lane": "3", "position": 2}, {"card": "p-3-2", "lane": "3", "position": 3}, {"card": "i-my6kspzt-fc4620d7-3", "lane": "3", "position": 4}, {"card": "i-my6l7yf8-ef43301d", "lane": "3", "position": 5}, {"card": "i-my6os2x1-c281a225", "lane": "3", "position": 6}, {"card": "i-my7r9sh3-f37458f9-1", "lane": "3", "position": 7}, {"card": "i-coffee2-20261228-2", "lane": "4", "position": 1}, {"card": "p-4-1", "lane": "4", "position": 2}, {"card": "i-my6l61vw-b42b527c", "lane": "4", "position": 3}, {"card": "p-2-2", "lane": "4", "position": 4}, {"card": "p-4-2", "lane": "4", "position": 5}, {"card": "i-split-20261230-5", "lane": "4", "position": 6}, {"card": "i-split-20261230-6", "lane": "4", "position": 7}, {"card": "i-my6ohfu6-ed3c7c38", "lane": "4", "position": 8}, {"card": "i-my6kspzt-fc4620d7-1", "lane": "5", "position": 1}, {"card": "p-5-1", "lane": "5", "position": 2}, {"card": "i-my9l4uhd-8d7b149b", "lane": "5", "position": 3}, {"card": "i-my6ou3pa-f3d3aace", "lane": "5", "position": 4}, {"card": "i-north-20261229-4", "lane": "5", "position": 5}, {"card": "p-5-2", "lane": "5", "position": 6}, {"card": "p-5-3", "lane": "5", "position": 7}, {"card": "i-coffee2-20261228-3", "lane": "6", "position": 1}, {"card": "p-7-1", "lane": "6", "position": 2}, {"card": "p-7-2", "lane": "6", "position": 3}, {"card": "p-7-3", "lane": "6", "position": 4}, {"card": "i-coffee2-20261228-4", "lane": "7", "position": 1}, {"card": "p-8-1", "lane": "7", "position": 2}, {"card": "p-10-1", "lane": "7", "position": 3}, {"card": "p-10-2", "lane": "7", "position": 4}, {"card": "p-8-2", "lane": "7", "position": 5}, {"card": "p-8-3", "lane": "7", "position": 6}, {"card": "i-coffee-20261228-3", "lane": "8", "position": 1}, {"card": "p-9-1", "lane": "8", "position": 2}, {"card": "p-9-2", "lane": "8", "position": 3}, {"card": "i-coffee2-20261228-5", "lane": "9", "position": 1}, {"card": "p-11-1", "lane": "9", "position": 2}, {"card": "p-11-2", "lane": "9", "position": 3}, {"card": "i-my6ogwuh-df00fd5a", "lane": "9", "position": 4}, {"card": "i-northblocks-20261230-2", "lane": "9", "position": 5}, {"card": "i-coffee2-20261228-6", "lane": "10", "position": 1}, {"card": "p-13-1", "lane": "10", "position": 2}, {"card": "p-13-2", "lane": "10", "position": 3}, {"card": "i-northblocks-20261230-3", "lane": "10", "position": 4}, {"card": "p-14-2", "lane": "10", "position": 5}, {"card": "p-14-1", "lane": "10", "position": 6}, {"card": "i-coffee2-20261228-8", "lane": "10", "position": 7}, {"card": "i-my6ogncq-dc0ceb9c", "lane": "10", "position": 8}, {"card": "i-coffee2-20261228-7", "lane": "11", "position": 1}, {"card": "p-12-1", "lane": "11", "position": 2}, {"card": "i-my9l4tt0-8baa7506", "lane": "11", "position": 3}, {"card": "i-northblocks-20261230-4", "lane": "11", "position": 4}, {"card": "i-split-20261230-3", "lane": "11", "position": 5}, {"card": "i-split-20261230-4", "lane": "11", "position": 6}, {"card": "i-my9l4rcf-d66ff0cc", "lane": "11", "position": 7}, {"card": "i-my7r9sh3-f37458f9-2", "lane": "11", "position": 8}, {"card": "i-rework-20261230-1", "lane": "12", "position": 1}, {"card": "i-rework-20261230-2", "lane": "12", "position": 2}, {"card": "i-my9l4sdo-7b1c5210", "lane": "12", "position": 3}, {"card": "i-rework-20261230-3", "lane": "13", "position": 1}, {"card": "i-my9l4rpu-283615f6", "lane": "13", "position": 2}, {"card": "i-my9l4sqv-571b5e13", "lane": "13", "position": 3}, {"card": "i-my6o0hkd-91ec5a1c", "lane": "13", "position": 4}, {"card": "i-my6culjk-8717ae00", "lane": "13", "position": 5}, {"card": "i-rework-20261230-4", "lane": "14", "position": 1}, {"card": "i-my9l4s2e-6a8dc67c", "lane": "14", "position": 2}, {"card": "i-my6dc97j-7c644a44", "lane": "14", "position": 3}, {"card": "i-rework-20261230-5", "lane": "15", "position": 1}, {"card": "i-coffee2-20261228-9", "lane": "15", "position": 2}, {"card": "p-15-1", "lane": "15", "position": 3}, {"card": "p-15-2", "lane": "15", "position": 4}, {"card": "i-north-20261229-13", "lane": "15", "position": 5}, {"card": "p-15-3", "lane": "15", "position": 6}, {"card": "i-my6o259a-e3024834", "lane": "15", "position": 7}, {"card": "i-my6oh6hl-d9733dbe", "lane": "15", "position": 8}, {"card": "i-northblocks-20261230-6", "lane": "15", "position": 9}, {"card": "i-my9l4t3n-36e7430e", "lane": "15", "position": 10}, {"card": "i-coffee-20261228-5", "lane": "16", "position": 1}, {"card": "p-17-1", "lane": "16", "position": 2}, {"card": "i-my6o3he9-994c5058", "lane": "16", "position": 3}, {"card": "p-17-2", "lane": "16", "position": 4}, {"card": "i-north-20261229-15", "lane": "17", "position": 1}, {"card": "i-my9l4tfk-524be651", "lane": "17", "position": 2}, {"card": "i-rework-20261230-6", "lane": "17", "position": 3}, {"card": "i-north-20261229-16", "lane": "17", "position": 4}, {"card": "i-north-20261229-17", "lane": "18", "position": 1}, {"card": "p-18-1", "lane": "18", "position": 2}, {"card": "i-north-20261229-18", "lane": "18", "position": 3}, {"card": "p-18-2", "lane": "18", "position": 4}, {"card": "i-my9l4v3h-f451a37d", "lane": "inbox", "position": 1}, {"card": "i-my9l4us1-cf84ee46", "lane": "inbox", "position": 2}, {"card": "i-my6kspzt-fc4620d7-4", "lane": "inbox", "position": 3}, {"card": "i-my6kspzt-fc4620d7-5", "lane": "inbox", "position": 4}, {"card": "i-coffee-20261228-2", "lane": "inbox", "position": 5}, {"card": "p-6-1", "lane": "inbox", "position": 6}, {"card": "i-split-20261230-1", "lane": "inbox", "position": 7}, {"card": "i-split-20261230-2", "lane": "inbox", "position": 8}, {"card": "i-coffee-20261228-4", "lane": "inbox", "position": 9}, {"card": "p-10-3", "lane": "inbox", "position": 10}, {"card": "i-north-20261229-12", "lane": "inbox", "position": 11}, {"card": "i-northblocks-20261230-5", "lane": "inbox", "position": 12}, {"card": "i-coffee2-20261228-10", "lane": "inbox", "position": 13}, {"card": "p-16-1", "lane": "inbox", "position": 14}, {"card": "p-16-2", "lane": "inbox", "position": 15}]},
  "notes-20261230c": {"notes": {"i-my6culjk-8717ae00": "An evening walk after the Taketomi day; fireflies are out March to June.", "i-my9l4sdo-7b1c5210": "Ishigaki's dark skies are best away from town on a clear night.", "i-my9l4sqv-571b5e13": "Afternoon boats run from Ishigaki. Ask about the baby, since tours may have a minimum age.", "i-my9l4s2e-6a8dc67c": "Ferries to Iriomote leave from Ishigaki's island terminal; the river cruise and Yubu fit one day.", "i-my9l4rpu-283615f6": "About a 15-minute ferry from Ishigaki, with bikes and buffalo carts in the village.", "i-my6dc97j-7c644a44": "On Iriomote, so it pairs with the mangrove cruise.", "i-coffee2-20261228-8": "CAFE fukurubi has ocean views near Heart Rock, from noon, so it's an afternoon stop."}},
  "chat-20261230-noppensan": {"by": "Shannon", "cards": [{"lane": "5", "title": "Noppensan in Seongsu (TikTok)", "summary": "A cozy Seongsu spot with a warm, wood-framed storefront, from a TikTok Shannon shared.", "note": "The video only names it, so watch it for what they serve.", "emoji": "📍", "link": "https://www.tiktok.com/t/YPoLJQP24/"}]},
  "plan-2026-12-30-noppensan": {"change": {"text": "Add Noppensan to the Seongsu day", "by": "Shannon", "status": "done", "note": "Placed on Day 5 after the Seongsu café streets."}, "moves": [{"card": "i-chat-20261230-noppensan-1", "lane": "5", "position": 3}]},
  "chat-20261230-cafes5": {"by": "Shannon", "cards": [{"lane": "5", "title": "Top 5 cafés in Korea video", "summary": "A TikTok café-hopping roundup of five Korean cafés, with matcha desserts and fancy coffee drinks.", "note": "TikTok wanted a sign-in to show the cafe names, so open the video to see which ones.", "emoji": "🍵", "link": "https://www.tiktok.com/t/YPJ1PVqPob/"}]},
  "plan-2026-12-30-cafes5": {"change": {"text": "Add the top 5 cafés video to the Seongsu day", "by": "Shannon", "status": "done", "note": "Placed on Day 5 next to the other café cards."}, "moves": [{"card": "i-chat-20261230-cafes5-1", "lane": "5", "position": 4}]},
  "chat-20261230-collins": {"by": "Shannon", "cards": [{"lane": "2", "title": "Collins souvenir shop in Bukchon (TikTok)", "summary": "A cute little Bukchon shop with unusual Korean souvenirs, like salt-bread-scented gifts, from a TikTok Shannon shared.", "note": "", "emoji": "🛍️", "link": "https://www.tiktok.com/t/YPomhytfq/"}]},
  "plan-2026-12-30-collins": {"change": {"text": "Add Collins to the Bukchon day", "by": "Shannon", "status": "done", "note": "Placed on Day 2 right after Bukchon hanok village."}, "moves": [{"card": "i-chat-20261230-collins-1", "lane": "2", "position": 6}]},
  "chat-20261230-hair": {"by": "Shannon", "cards": [{"lane": "3", "title": "Haircut and head spa at Cheongdam Lovey", "summary": "An English-speaking Cheongdam salon that cuts wavy and curly hair, for long layers and curtain bangs plus a head spa in one visit.", "note": "About ₩88,000 for the cut and ₩220,000 for the treatment and head spa. Book on WhatsApp or Instagram. Not booked.", "emoji": "💇", "link": "https://www.cheongdamlovey.com/english-speaking-hair-salon-seoul/"}]},
  "remove-20261230-neok": {"remove": ["i-my7r9sh3-f37458f9-1"]},
  "plan-2026-12-30-hair": {"change": {"text": "Swap the Seoul head spa for a haircut and head spa", "by": "Shannon", "status": "done", "note": "Cheongdam Lovey replaces NEOK on Day 3."}, "moves": [{"card": "i-chat-20261230-hair-1", "lane": "3", "position": 7}]},
  "remove-20261230-lovey": {"remove": ["i-chat-20261230-hair-1"]},
  "chat-20261230-hair2": {"by": "Shannon", "cards": [{"lane": "3", "title": "Haircut and head spa at The Day's Hair", "summary": "An English-speaking salon by Hongdae known for wavy and curly hair, for long layers and curtain bangs plus a head spa.", "note": "About ₩35,000 for the cut plus ₩162,000 for the 16-step head spa, or ₩120,000 for the 9-step. In Yeonnam-dong, by Hongdae. Not booked.", "emoji": "💇", "link": "https://creatrip.com/en/spot/15381"}]},
  "plan-2026-12-30-hair2": {"change": {"text": "Swap to a haircut and head spa nearer $150", "by": "Shannon", "status": "done", "note": "The Day's Hair replaces Cheongdam Lovey on Day 3."}, "moves": [{"card": "i-chat-20261230-hair2-1", "lane": "3", "position": 7}]},
  "chat-20261231-kingyo": {"by": "Shannon", "cards": [{"lane": "16", "title": "Okinawa Kingyo Museum (TikTok)", "summary": "A glowing goldfish museum with dreamy light displays and a stamp rally, from a TikTok Shannon shared.", "note": "In the Ashibinaa outlet mall in Tomigusuku, near Senagajima. Open 11 to 7, ¥1,500 per adult, free for ages 3 and under.", "emoji": "🐠", "link": "https://www.tiktok.com/t/ZPFvMWKj8/"}]},
  "plan-2026-12-31-kingyo": {"change": {"text": "Add the goldfish museum to the south Okinawa day", "by": "Shannon", "status": "done", "note": "Placed on Day 16 before the Senagajima sunset."}, "moves": [{"card": "i-chat-20261231-kingyo-1", "lane": "16", "position": 4}]},
  "chat-20261231-nails": {"by": "Shannon", "cards": [{"lane": "3", "title": "Gel manicure at Krasny Nail", "summary": "A Gangnam nail salon near COEX whose gel is described as gentle on natural nails and long-lasting.", "note": "From about $50 on Creatrip, with English booking. Ask for soft soak-off gel and light buffing. Not booked.", "emoji": "💅", "link": "https://creatrip.com/en/spot/14683"}]},
  "plan-2026-12-31-nails": {"change": {"text": "Add a gentle gel manicure in Seoul", "by": "Shannon", "status": "done", "note": "Krasny Nail on Day 3, right after Starfield Library at COEX."}, "moves": [{"card": "i-chat-20261231-nails-1", "lane": "3", "position": 6}]},
  "chat-20261231-enoki": {"by": "Shannon", "cards": [{"lane": "inbox", "title": "Bingata nail art with Saya at Enoki Nail (TikTok)", "summary": "An Okinawa nail artist who hand-paints bingata patterns on nails.", "note": "Booking is through her Instagram, which needs a sign-in, so open dates aren't checked yet. Pick it or the Seoul manicure.", "emoji": "💅", "link": "https://www.tiktok.com/t/ZPFvK8b1P/"}]},
  "chat-20261231-tt": {"by": "Shannon", "cards": [{"lane": "1", "title": "Mango dessert café: Shinleedoga", "summary": "A dessert café in Mapo near Hongdae, known for a mango-shaped dessert.", "note": "One of the Seoul guide video's favorite cafés.", "emoji": "🥭", "link": "https://north.industries/place/ae862fd5-20c9-475e-9497-1ca7d1786f51"}, {"lane": "4", "title": "Namdaemun Market food stalls", "summary": "Seoul's big traditional market, with street food like crispy pancakes.", "note": "The Seoul guide video suggests a food tour here. It's a short walk from Myeongdong.", "emoji": "🥞", "link": "https://north.industries/place/21c0c476-b933-4a1b-bcab-33bf744de86c"}, {"lane": "5", "title": "Salt bread at UNLIGN", "summary": "A Seongsu café known for its salt bread and coffee.", "note": "From the Seoul guide video.", "emoji": "🥐", "link": "https://north.industries/place/484641ba-f7f5-429c-9d93-b81972b05db4"}, {"lane": "10", "title": "Tetsukono Soba in Motobu", "summary": "A small Okinawa soba shop in Motobu, near the aquarium.", "note": "From the Okinawa food video. It fits the Motobu lunch.", "emoji": "🍜", "link": "https://north.industries/place/53282608-f915-4225-89a9-5f24c4ac0502"}]},
  "notes-20261231-tt": {"notes": {"i-chat-20261230-cafes5-1": "Cafés shown: Only the Matcha, NUDAKE, Fourstones Coffee, and two I couldn't name. The named ones are in Seoul's Saved nearby.", "i-my6oh6hl-d9733dbe": "Spots: Pork Tamago Onigiri (Day 17), Uomaru and Blue Seal (Naha Saved nearby), Tetsukono Soba (Day 10), shaved ice on Aharen Beach.", "i-my6ogwuh-df00fd5a": "Picks by area: Naha, Chatan, Onna, Ishigaki. The ones for your stops are in each stop's Saved nearby.", "i-my6o259a-e3024834": "Stops include Puzo cheesecake at Aeon Mall Rycom (Naha Saved nearby) and Shuri Castle (Day 15)."}, "titles": {"i-my6oh6hl-d9733dbe": "Okinawa food finds video"}},
  "plan-2026-12-31-tt": {"change": {"text": "Place cards from TikToks", "by": "Shannon", "status": "done"}, "moves": [{"card": "i-chat-20261231-tt-1", "lane": "1", "position": 3}, {"card": "i-chat-20261231-tt-2", "lane": "4", "position": 4}, {"card": "i-chat-20261231-tt-3", "lane": "5", "position": 3}, {"card": "i-chat-20261231-tt-4", "lane": "10", "position": 4}]},
  "myc5hhy7-f386a045": {"change": {"status": "done", "text": "Rebalance overloaded days", "note": "Lightened Days 3, 4, 11, 13 and 15. Manzamo and Onna beaches moved to the Day 9 arrival evening, snorkeling to Day 12, Kokusai Street and HUU'S COFFEE to Day 17. Gentle Monster Sinsa and Namdaemun now wait for a day."}, "moves": [{"card": "i-my6os2x1-c281a225", "lane": "inbox", "position": 1}, {"card": "i-chat-20261231-tt-2", "lane": "inbox", "position": 1}, {"card": "i-split-20261230-3", "lane": "9", "position": 6}, {"card": "i-split-20261230-4", "lane": "9", "position": 7}, {"card": "i-my6o0hkd-91ec5a1c", "lane": "12", "position": 3}, {"card": "i-north-20261229-13", "lane": "17", "position": 2}, {"card": "p-15-3", "lane": "17", "position": 4}], "by": "Shannon"},
  "chat-20270101-juno": {"by": "Shannon", "cards": [{"lane": "inbox", "title": "Haircut at Juno Hair Hongdae 1 (TikTok)", "summary": "A big Korean salon chain's Hongdae branch, where the TikTok's stylist Juhee cut long layers and curtain bangs.", "note": "Cuts from about ₩45,000 by stylist level, paid at the salon. Head spa about ₩135,000 on Creatrip. Basic English. Saved in North.", "emoji": "💇", "link": "https://www.tiktok.com/t/ZPF3v2Hn5/"}]}
};
