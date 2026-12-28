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
  }
};
