import { MenuItem, GalleryPost } from "./types";

const imgBirianiFoil = "https://lh3.googleusercontent.com/d/1y8oem5J7Xu_rwOoSoP27ddwFm__BCJBk";
const imgGrandBiriani = "https://lh3.googleusercontent.com/d/14nDQNwPAHV1eYji7KYq22tkNuFs3jhKy";
const imgUgaliKisamvu = "https://lh3.googleusercontent.com/d/1xZbgZHpH1TfJemQQ5RLfYaAq3PlTo0IJ";
const imgChapatiStew = "https://lh3.googleusercontent.com/d/1l2iOV8adFD_oql9Lzbt6-LqxasPxjA4d";
const imgFriedFish = "https://lh3.googleusercontent.com/d/1AWfiUF-gthh53q6W8mau_IvXuSpiXZGU";
const imgGrilledFish = "https://lh3.googleusercontent.com/d/1u_KaWedfhMbhLHkvb9XlpR2M2OIC-7w_";
const imgSharingPlatter = "https://lh3.googleusercontent.com/d/1LsS7JI5VtXf4S9N4s6drq9A3AnKmHH1o";
const imgChipsMeat = "https://lh3.googleusercontent.com/d/1Jnej4G6SzXQOEWNTGtU7ysLdDhlWJiip";
const imgBirianiNgombe = "https://lh3.googleusercontent.com/d/117NFnyYDFafQyqA-kxLJDA0PmmM4GZQw";

export const ALL_MENU: MenuItem[] = [
  // 1. Vyakula vya Mchana / Usiku (Lunch & Dinner)
  {
    id: 1,
    cat: "Mchana & Usiku",
    name: "Ugali mbogamboga",
    price: 3000,
    time: 10,
    kcal: 380,
    desc: "Ugali mtamu moto unaosindikizwa na mboga za majani safi, kisamvu au maharage",
    badge: "Popular",
    emoji: "🥣",
    tags: ["Vegan", "Local"],
    image: imgUgaliKisamvu
  },
  {
    id: 2,
    cat: "Mchana & Usiku",
    name: "Wali/Pilau mbogamboga",
    price: 5000,
    time: 10,
    kcal: 450,
    desc: "Wali mweupe au pilau yenye harufu nzuri ikisindikizwa na mchuzi wa mboga za majani",
    badge: null,
    emoji: "🍚",
    tags: ["Vegan", "Local"]
  },
  {
    id: 3,
    cat: "Mchana & Usiku",
    name: "Ugali lishe mbogamboga",
    price: 4000,
    time: 12,
    kcal: 420,
    desc: "Ugali wa unga wa dona wenye virutubisho vingi, ukisindikizwa na mbogamboga fresh",
    badge: "Afya",
    emoji: "🥣",
    tags: ["Vegan", "Local"],
    image: imgUgaliKisamvu
  },
  {
    id: 4,
    cat: "Mchana & Usiku",
    name: "Ugali ng'ombe",
    price: 5000,
    time: 12,
    kcal: 580,
    desc: "Ugali safi wa moto unaoandaliwa na mchuzi mtamu wa nyama ya ng'ombe",
    badge: "Bestseller",
    emoji: "🥩",
    tags: ["Halal", "Local"]
  },
  {
    id: 5,
    cat: "Mchana & Usiku",
    name: "Wali ng'ombe",
    price: 7000,
    time: 10,
    kcal: 620,
    desc: "Wali mweupe wa kiwango cha juu ukiwa na mchuzi wa nyama ya ng'ombe laini",
    badge: "Popular",
    emoji: "🍛",
    tags: ["Halal", "Local"]
  },
  {
    id: 6,
    cat: "Mchana & Usiku",
    name: "Pilau ng'ombe",
    price: 7000,
    time: 15,
    kcal: 650,
    desc: "Wali wa pilau uliopikwa kwa viungo asilia na vipande vya nyama ya ng'ombe",
    badge: "Popular",
    emoji: "🍚",
    tags: ["Halal", "Local"]
  },
  {
    id: 7,
    cat: "Mchana & Usiku",
    name: "Wali mshale",
    price: 7000,
    time: 12,
    kcal: 590,
    desc: "Wali mtamu uliopikwa kwa utaalamu maalum kwa ladha ya kipekee kabisa",
    badge: null,
    emoji: "🍚",
    tags: ["Local"]
  },
  {
    id: 8,
    cat: "Mchana & Usiku",
    name: "Wali kuku kisasa robo",
    price: 7000,
    time: 15,
    kcal: 680,
    desc: "Wali mweupe uliopambwa na robo ya kuku wa kisasa wa kukaanga au mchuzi",
    badge: null,
    emoji: "🍗",
    tags: ["Halal"]
  },
  {
    id: 9,
    cat: "Mchana & Usiku",
    name: "Wali/Pilau kuku kisasa robo",
    price: 9000,
    time: 15,
    kcal: 740,
    desc: "Wali au pilau yenye ladha nzuri ikisindikizwa na kuku wa kisasa robo",
    badge: "Tamuu",
    emoji: "🍛",
    tags: ["Halal"]
  },
  {
    id: 10,
    cat: "Mchana & Usiku",
    name: "Ugali kuku kienyeji robo",
    price: 9000,
    time: 18,
    kcal: 690,
    desc: "Ugali wa moto ukiwa na mchuzi mzito wa kuku mtamu wa kienyeji robo",
    badge: "Signature",
    emoji: "🥣",
    tags: ["Halal", "Local"]
  },
  {
    id: 11,
    cat: "Mchana & Usiku",
    name: "Ugali samaki Sangara",
    price: 13000,
    time: 20,
    kcal: 750,
    desc: "Ugali safi ukiwa na samaki mkubwa wa Sangara wa mchuzi au kukaanga",
    badge: null,
    emoji: "🐟",
    tags: ["Local"]
  },
  {
    id: 12,
    cat: "Mchana & Usiku",
    name: "Ugali kibambala",
    price: 13000,
    time: 20,
    kcal: 720,
    desc: "Ugali wa kitamaduni ukiandaliwa na samaki kavu mtamu wa Kibambala",
    badge: "Asili",
    emoji: "🥣",
    tags: ["Local"]
  },
  {
    id: 13,
    cat: "Mchana & Usiku",
    name: "Wali kibambala",
    price: 15000,
    time: 18,
    kcal: 780,
    desc: "Wali mweupe wa kiwango ukiandaliwa na samaki mtamu wa Kibambala wa mchuzi au kavu",
    badge: null,
    emoji: "🍚",
    tags: ["Local"]
  },
  {
    id: 14,
    cat: "Mchana & Usiku",
    name: "Wali/Pilau kuku kienyeji nusu",
    price: 17000,
    time: 22,
    kcal: 1050,
    desc: "Chaguo kubwa la wali au pilau likisindikizwa na nusu nzima ya kuku mtamu wa kienyeji",
    badge: "Double",
    emoji: "🍛",
    tags: ["Halal", "Local"]
  },
  {
    id: 15,
    cat: "Mchana & Usiku",
    name: "Ugali sato wa mchuzi",
    price: 28000,
    time: 25,
    kcal: 1100,
    desc: "Ugali wa kipekee uandaliwao na Sato mzima fresh wa mchuzi mnene wa nyanya na vitunguu",
    badge: "Premium",
    emoji: "🐟",
    tags: ["Local"]
  },
  {
    id: 16,
    cat: "Mchana & Usiku",
    name: "Wali/Pilau Sato mchuzi",
    price: 30000,
    time: 25,
    kcal: 1180,
    desc: "Wali au Pilau maalum uandaliwao na Sato mkubwa mzima wa mchuzi mtamu toka ziwani",
    badge: "Premium",
    emoji: "🍛",
    tags: ["Local"]
  },
  {
    id: 17,
    cat: "Mchana & Usiku",
    name: "Makande (Jumatano tu)",
    price: 3000,
    time: 5,
    kcal: 410,
    desc: "Chakula asilia cha makande kilichochemshwa na kupikwa kwa utaalamu siku ya Jumatano tu",
    badge: "Jumatano Tu",
    emoji: "🌽",
    tags: ["Vegan", "Local"]
  },

  // 2. Biriani Special
  {
    id: 18,
    cat: "Biriani Special",
    name: "Biriani Ng'ombe",
    price: 10000,
    time: 15,
    kcal: 850,
    desc: "Wali wa biriani wenye rangi na harufu nzuri sana ukiwa na mchuzi mzito wa nyama ya ng'ombe",
    badge: "Popular",
    emoji: "🍛",
    tags: ["Halal"],
    image: imgBirianiNgombe
  },
  {
    id: 19,
    cat: "Biriani Special",
    name: "Biriani kuku kisasa robo",
    price: 10000,
    time: 15,
    kcal: 890,
    desc: "Biriani ya kiwango cha juu ikiandaliwa na kuku robo wa kisasa mwenye viungo vya kutosha",
    badge: "Bestseller",
    emoji: "🍛",
    tags: ["Halal"],
    image: imgBirianiFoil
  },
  {
    id: 20,
    cat: "Biriani Special",
    name: "Biriani kuku kienyeji robo",
    price: 12000,
    time: 18,
    kcal: 840,
    desc: "Biriani maalum ikisindikizwa na kuku mtamu wa kienyeji robo mwenye mchuzi wa viungo asilia",
    badge: "Special",
    emoji: "🍛",
    tags: ["Halal", "Local"],
    image: imgBirianiFoil
  },
  {
    id: 21,
    cat: "Biriani Special",
    name: "Biriani nyama ya Mbuzi",
    price: 13000,
    time: 20,
    kcal: 910,
    desc: "Wali laini wa biriani ukiambatana na mchuzi mzito na mtamu wa nyama ya Mbuzi laini",
    badge: "Signature",
    emoji: "🍛",
    tags: ["Halal"]
  },

  // 3. Mchemsho & Makange
  {
    id: 22,
    cat: "Mchemsho & Makange",
    name: "Mchemsho Nyama",
    price: 10000,
    time: 15,
    kcal: 540,
    desc: "Supu safi iliyochemshwa na mbogamboga, viazi mbatata, ndizi na vipande laini vya nyama ya ng'ombe",
    badge: "Afya",
    emoji: "🥣",
    tags: ["Halal", "GF"],
    image: imgChapatiStew,
    videoUrl: "https://docs.google.com/uc?export=download&id=1IzJzOZy4cVChK5X4VFnBeSOgD9CHnGVp"
  },
  {
    id: 23,
    cat: "Mchemsho & Makange",
    name: "Mchemsho Kuku kienyeji robo",
    price: 12000,
    time: 20,
    kcal: 580,
    desc: "Supu ya kuku kienyeji robo iliyochemshwa na ndizi, viazi, karoti na viungo vya afya",
    badge: "Afya",
    emoji: "🥣",
    tags: ["Halal", "GF", "Local"]
  },
  {
    id: 24,
    cat: "Mchemsho & Makange",
    name: "Makange ya Vitunguu (Fringe)",
    price: 8000,
    time: 15,
    kcal: 490,
    desc: "Makange ya kitamu sana yaliyokaangwa kwa vitunguu vingi, pilipili hoho na nyanya",
    badge: null,
    emoji: "🍳",
    tags: ["Halal", "Local"]
  },
  {
    id: 25,
    cat: "Mchemsho & Makange",
    name: "Samaki sato (Makange/Mchuzi)",
    price: 25000,
    time: 25,
    kcal: 890,
    desc: "Sato mkubwa mzima aliyepikwa kwa mtindo wa makange kavu au mchuzi mzito asilia",
    badge: "Premium",
    emoji: "🐟",
    tags: ["Local"]
  },
  {
    id: 26,
    cat: "Mchemsho & Makange",
    name: "Kuku kisasa nusu",
    price: 16000,
    time: 20,
    kcal: 980,
    desc: "Nusu nzima ya kuku wa kisasa iliyotayarishwa kwa mchemsho mnene au makange asilia",
    badge: null,
    emoji: "🍗",
    tags: ["Halal"]
  },
  {
    id: 27,
    cat: "Mchemsho & Makange",
    name: "Kuku mzima kisasa",
    price: 32000,
    time: 35,
    kcal: 1960,
    desc: "Kuku mzima kabisa wa kisasa aliyepikwa kwa makange au mchemsho maalum kwa ajili ya kikundi au familia",
    badge: "Sharing",
    emoji: "🐔",
    tags: ["Halal"]
  },
  {
    id: 28,
    cat: "Mchemsho & Makange",
    name: "Kuku kienyeji nusu",
    price: 20000,
    time: 25,
    kcal: 920,
    desc: "Nusu ya kuku mtamu wa kienyeji aliyepikwa kwa makange ya kukaanga au mchemsho laini wa supu",
    badge: null,
    emoji: "🍗",
    tags: ["Halal", "Local"]
  },
  {
    id: 29,
    cat: "Mchemsho & Makange",
    name: "Kuku mzima kienyeji",
    price: 40000,
    time: 40,
    kcal: 1840,
    desc: "Kuku mzima kabisa wa kienyeji aliyepikwa kwa utaalamu mkubwa wa makange au supu asilia ya Mbeya",
    badge: "Sharing",
    emoji: "🐔",
    tags: ["Halal", "Local"],
    image: imgGrandBiriani
  },

  // 4. Choma Choma (Grilled)
  {
    id: 30,
    cat: "Choma Choma",
    name: "Mishikaki ya ng'ombe (kijiti)",
    price: 500,
    time: 8,
    kcal: 90,
    desc: "Kijiti kimoja cha mshikaki wa nyama ya ng'ombe iliyochomwa vizuri kwenye mkaa",
    badge: "Kila Kijiti",
    emoji: "🍢",
    tags: ["Halal", "GF"]
  },
  {
    id: 31,
    cat: "Choma Choma",
    name: "Mishikaki ya kuku",
    price: 1000,
    time: 8,
    kcal: 110,
    desc: "Mshikaki mtamu wa vipande vya nyama ya kuku vilivyochomwa kwa viungo safi",
    badge: null,
    emoji: "🍢",
    tags: ["Halal", "GF"]
  },
  {
    id: 32,
    cat: "Choma Choma",
    name: "Soseji ndogo",
    price: 1000,
    time: 5,
    kcal: 150,
    desc: "Soseji ndogo iliyokaangwa vizuri kwa ajili ya vitafunwa au nyongeza ya chakula",
    badge: null,
    emoji: "🌭",
    tags: []
  },
  {
    id: 33,
    cat: "Choma Choma",
    name: "Mshikaki wa firigisi",
    price: 2000,
    time: 10,
    kcal: 180,
    desc: "Mshikaki maalum wa firigisi za kuku zilizoungwa na kuchomwa mkaa",
    badge: "Ladha",
    emoji: "🍢",
    tags: ["Halal"]
  },
  {
    id: 34,
    cat: "Choma Choma",
    name: "Soseji kubwa",
    price: 3000,
    time: 5,
    kcal: 280,
    desc: "Soseji kubwa ya kiwango cha juu iliyokaangwa, yenye nyama nyingi na ladha murua",
    badge: null,
    emoji: "🌭",
    tags: []
  },
  {
    id: 35,
    cat: "Choma Choma",
    name: "Kuku wa kisasa robo choma",
    price: 4000,
    time: 15,
    kcal: 350,
    desc: "Robo ya kuku wa kisasa iliyochomwa kwenye mkaa kwa viungo maalum asilia",
    badge: null,
    emoji: "🍗",
    tags: ["Halal", "GF"]
  },
  {
    id: 36,
    cat: "Choma Choma",
    name: "Kuku wa kienyeji robo choma",
    price: 6000,
    time: 18,
    kcal: 320,
    desc: "Robo ya kuku mtamu wa kienyeji choma yenye harufu na ladha nzuri ya moshi",
    badge: "Chaguo Bora",
    emoji: "🍗",
    tags: ["Halal", "GF", "Local"]
  },
  {
    id: 37,
    cat: "Choma Choma",
    name: "Mbuzi portion moja choma",
    price: 7000,
    time: 20,
    kcal: 480,
    desc: "Nyama tamu sana ya Mbuzi iliyoungwa na kuchomwa vizuri kwa mkaa, ikikatwa vipande laini",
    badge: "Bestseller",
    emoji: "🥩",
    tags: ["Halal", "GF"]
  },
  {
    id: 38,
    cat: "Choma Choma",
    name: "Samaki wa kukaanga",
    price: 20000,
    time: 20,
    kcal: 820,
    desc: "Samaki mzima mkubwa aliyekaangwa vizuri kwa mafuta safi hadi kuwa mkavu na mtamu",
    badge: null,
    emoji: "🐟",
    tags: ["Local"],
    image: imgFriedFish
  },
  {
    id: 39,
    cat: "Choma Choma",
    name: "Mafuta / Mzuzu choma",
    price: 1000,
    time: 8,
    kcal: 220,
    desc: "Mzuzu au ndizi tamu zilizochomwa mkaa, nyongeza nzuri sana ya choma",
    badge: null,
    emoji: "🍌",
    tags: ["Vegan", "GF"]
  },

  // 5. Chips & Snacks
  {
    id: 40,
    cat: "Chips & Snacks",
    name: "Chips kavu",
    price: 2000,
    time: 8,
    kcal: 400,
    desc: "Chips safi za viazi mbatata zilizokaangwa kwa mafuta safi hadi ziwe za dhahabu",
    badge: "Classic",
    emoji: "🍟",
    tags: []
  },
  {
    id: 41,
    cat: "Chips & Snacks",
    name: "Chips yai",
    price: 3000,
    time: 10,
    kcal: 580,
    desc: "Chips kavu zilizochanganywa na mayai mawili mapya na kukaangwa kuwa zege",
    badge: "Bestseller",
    emoji: "🍳",
    tags: []
  },
  {
    id: 42,
    cat: "Chips & Snacks",
    name: "Chips vuruga mishikaki/soseji",
    price: 10000,
    time: 15,
    kcal: 890,
    desc: "Chips zilizovurugwa kwa mchuzi mnene, mishikaki na vipande vya soseji safi",
    badge: "Popular",
    emoji: "🍲",
    tags: [],
    image: imgChipsMeat
  },
  {
    id: 43,
    cat: "Chips & Snacks",
    name: "Chips vuruga kuku kisasa",
    price: 10000,
    time: 15,
    kcal: 920,
    desc: "Chips vuruga tamu sana zenye mchuzi mwingi na kuku laini wa kisasa robo",
    badge: "Tamuu",
    emoji: "🍲",
    tags: ["Halal"]
  },
  {
    id: 44,
    cat: "Chips & Snacks",
    name: "Chips vuruga ng'ombe",
    price: 12000,
    time: 15,
    kcal: 950,
    desc: "Chips vuruga zilizojaa mchuzi mzito na vipande vingi vya nyama laini ya ng'ombe",
    badge: null,
    emoji: "🍲",
    tags: ["Halal"]
  },
  {
    id: 45,
    cat: "Chips & Snacks",
    name: "Chips vuruga Mbuzi",
    price: 13000,
    time: 15,
    kcal: 980,
    desc: "Chips vuruga za kiwango cha juu zikiambatana na mchuzi mtamu na nyama ya Mbuzi choma",
    badge: "Special",
    emoji: "🍲",
    tags: ["Halal"]
  },
  {
    id: 46,
    cat: "Chips & Snacks",
    name: "Chips vuruga kuku kienyeji",
    price: 13000,
    time: 18,
    kcal: 930,
    desc: "Chips vuruga maalum zikiwa na mchuzi mzito na kuku mtamu wa kienyeji robo",
    badge: "Chaguo la Wengi",
    emoji: "🍲",
    tags: ["Halal", "Local"]
  },

  // 6. Vitafunwa (Breakfast & Snacks)
  {
    id: 47,
    cat: "Vitafunwa",
    name: "Maandazi (Kila moja)",
    price: 1000,
    time: 2,
    kcal: 210,
    desc: "Andazi laini la hamira lililokaangwa vizuri, zuri kwa chai ya asubuhi",
    badge: null,
    emoji: "🫓",
    tags: ["Local"]
  },
  {
    id: 48,
    cat: "Vitafunwa",
    name: "Vitumbua (Kila moja)",
    price: 1000,
    time: 2,
    kcal: 190,
    desc: "Kitumbua cha unga wa mchele kilichokaangwa kikawa laini na kitamu sana",
    badge: null,
    emoji: "🥯",
    tags: ["Local"]
  },
  {
    id: 49,
    cat: "Vitafunwa",
    name: "Mkate wa kumimina",
    price: 1000,
    time: 2,
    kcal: 220,
    desc: "Mkate asilia wa kumimina uliookwa kwa sifa asili na ladha ya nazi",
    badge: null,
    emoji: "🍞",
    tags: ["Local"]
  },
  {
    id: 50,
    cat: "Vitafunwa",
    name: "Sambusa (Kila moja)",
    price: 1000,
    time: 2,
    kcal: 110,
    desc: "Sambusa ya pembe tatu iliyojaa nyama ya kusaga yenye viungo murua",
    badge: null,
    emoji: "🥟",
    tags: ["Halal"]
  },
  {
    id: 51,
    cat: "Vitafunwa",
    name: "Chapati za maji",
    price: 1000,
    time: 4,
    kcal: 180,
    desc: "Chapati nyepesi sana na laini zilizopikwa kwa sufuria asilia",
    badge: null,
    emoji: "🥞",
    tags: []
  },
  {
    id: 52,
    cat: "Vitafunwa",
    name: "Chapati ya kusukuma",
    price: 1000,
    time: 5,
    kcal: 290,
    desc: "Chapati ya ngano iliyosukumwa na kupikwa kwa tabaka laini za mafuta safi",
    badge: "Classic",
    emoji: "🫓",
    tags: ["Local"]
  },
  {
    id: 53,
    cat: "Vitafunwa",
    name: "Kababu (Kila moja)",
    price: 2000,
    time: 3,
    kcal: 240,
    desc: "Kababu ya kusaga iliyojazwa viungo vya kitunguu saumu, tangawizi na mayai",
    badge: null,
    emoji: "🍢",
    tags: ["Halal"]
  },
  {
    id: 54,
    cat: "Vitafunwa",
    name: "Tambi plain",
    price: 4000,
    time: 8,
    kcal: 380,
    desc: "Tambi rahisi zilizochemshwa na kukaangwa kwa kiasi cha chumvi na siagi",
    badge: null,
    emoji: "🍝",
    tags: []
  },
  {
    id: 55,
    cat: "Vitafunwa",
    name: "Tambi za nyama",
    price: 8000,
    time: 12,
    kcal: 590,
    desc: "Tambi tamu sana zilizopikwa na nyama ya kusaga na mchuzi mnene wa nyanya",
    badge: "Popular",
    emoji: "🍝",
    tags: ["Halal"]
  },

  // 7. Vinywaji (Drinks)
  {
    id: 56,
    cat: "Vinywaji",
    name: "Chai ya maziwa",
    price: 1000,
    time: 4,
    kcal: 140,
    desc: "Chai tamu ya moto iliyotengenezwa kwa maziwa fresh na viungo vya chai",
    badge: null,
    emoji: "☕",
    tags: []
  },
  {
    id: 57,
    cat: "Vinywaji",
    name: "Maziwa fresh (Kikombe)",
    price: 2000,
    time: 3,
    kcal: 160,
    desc: "Maziwa safi ya ng'ombe yaliyochemshwa vizuri na kuandaliwa yakiwa ya moto",
    badge: "Afya",
    emoji: "🥛",
    tags: ["GF"]
  },

  // 8. Ofa Maalum & Platters (Special Offers)
  {
    id: 58,
    cat: "Ofa Maalum",
    name: "Visinia Platter",
    price: 30000,
    time: 25,
    kcal: 1800,
    desc: "Mchanganyiko maalum wa nyama ya choma, pilau pambe, viazi, na kachumbari safi",
    badge: "Sharing",
    emoji: "🫕",
    tags: ["Halal", "Local"],
    image: imgSharingPlatter
  },
  {
    id: 59,
    cat: "Ofa Maalum",
    name: "Family Combo Box",
    price: 150000,
    time: 45,
    kcal: 6500,
    desc: "Platter kubwa sana inayotosha watu 10 hadi 15. Inajumuisha wali, pilau, kuku kienyeji wawili, nyama choma, ndizi na soda",
    badge: "Family Special",
    emoji: "🎉",
    tags: ["Halal", "Local"],
    image: imgGrandBiriani
  },
  {
    id: 60,
    cat: "Ofa Maalum",
    name: "Platter la Punguzo",
    price: 50000,
    time: 30,
    kcal: 3200,
    desc: "Platter kwa ajili ya watu 4–6, wakati mwingine inapatikana kwa TZS 40,000 pekee — ulizia unapoweka order",
    badge: "Ofa Maalum",
    emoji: "🍽️",
    tags: ["Halal", "Local"]
  }
];

export const CATS = ["All", "Mchana & Usiku", "Biriani Special", "Mchemsho & Makange", "Choma Choma", "Chips & Snacks", "Vitafunwa", "Vinywaji", "Ofa Maalum"];
export const FILTERS = ["Halal", "GF", "Vegan", "Popular", "Local"];

export const GALLERY_POSTS: GalleryPost[] = [
  {
    emoji: "🎉",
    caption: "Sherehe kubwa ya harusi tuliyofanya catering ya wageni 800! Chakula kilikuwa moto na huduma ya kiwango cha juu. #Harusi #GoodChoiceCatering",
    likes: 428,
    category: "weddings",
    mediaType: "image",
    mediaUrl: imgGrandBiriani
  },
  {
    emoji: "👰",
    caption: "Kuhakikisha kila mgeni anafurahia mlo maalum wa harusi. Tazama maandalizi ya jikoni na huduma yetu ya VIP. #WeddingVibes #MbeyaEvents",
    likes: 312,
    category: "weddings",
    mediaType: "video",
    mediaUrl: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-chef-preparing-a-fresh-vegetable-salad-41712-large.mp4"
  },
  {
    emoji: "🍲",
    caption: "Platter maalum na buffet ya harusi za Kitanzania — kuanzia pilau pambe hadi mbuzi choma ya kifalme.",
    likes: 215,
    category: "weddings",
    mediaType: "image",
    mediaUrl: imgBirianiFoil
  },
  {
    emoji: "🏢",
    caption: "Huduma ya chakula cha mchana (Corporate Lunch Buffet) kwa ajili ya mkutano mkuu wa kibiashara. Professional and prompt!",
    likes: 189,
    category: "corporate",
    mediaType: "image",
    mediaUrl: imgSharingPlatter
  },
  {
    emoji: "💼",
    caption: "Hot buffet setups for dynamic corporate dinners. We handle everything from hot trays to fine dining cutlery. #BusinessDinner",
    likes: 145,
    category: "corporate",
    mediaType: "video",
    mediaUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-buffet-table-with-hot-food-dishes-40157-large.mp4"
  },
  {
    emoji: "🤝",
    caption: "Executive board meeting platter packages delivered straight to your office. Keep your team energized!",
    likes: 124,
    category: "corporate",
    mediaType: "image",
    mediaUrl: imgChipsMeat
  },
  {
    emoji: "🕌",
    caption: "Iftari Maalum ya Jamii — Maandalizi mazuri ya tende, sambusa, uji safi, na vinywaji vya asili kwa ajili ya kufuturu pamoja.",
    likes: 389,
    category: "ramadan",
    mediaType: "image",
    mediaUrl: imgChapatiStew
  },
  {
    emoji: "🌙",
    caption: "Mlo moto wa supu ya mboga na mchemsho maalum ukisafirishwa kwa ajili ya Iftari ya upendo na amani. #RamadanKareem",
    likes: 298,
    category: "ramadan",
    mediaType: "video",
    mediaUrl: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-serving-soup-from-a-hot-pot-40158-large.mp4"
  },
  {
    emoji: "👨‍👩‍👧‍👦",
    caption: "Mikusanyiko ya familia ni bora zaidi tukiwa na Visinia Platter kubwa na Family Combo Box yetu ya kufurahisha wote. #FamilyFirst",
    likes: 476,
    category: "family",
    mediaType: "image",
    mediaUrl: imgUgaliKisamvu
  },
  {
    emoji: "🎉",
    caption: "Kushiriki chakula kwa pamoja huleta furaha zaidi! Mikono inayojipatia kuku choma na pilau pambe kwenye sherehe ya nyumbani.",
    likes: 342,
    category: "family",
    mediaType: "video",
    mediaUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-hands-of-people-sharing-food-at-a-party-40155-large.mp4"
  },
  {
    emoji: "🫕",
    caption: "Visinia ya leo — grand platter ready for our esteemed guests! #Mbeya #TraditionalFood",
    likes: 142,
    category: "regular",
    mediaType: "image",
    mediaUrl: imgFriedFish
  },
  {
    emoji: "🍚",
    caption: "Pilau Pambe inaonekana vizuri leo asubuhi jikoni kwetu. Karibuni kula chakula kilichoandaliwa kwa upendo!",
    likes: 98,
    category: "regular",
    mediaType: "image",
    mediaUrl: imgGrilledFish
  },
  {
    emoji: "🥩",
    caption: "Nyama choma fresh and sizzling right from our volcanic stone grill. Kila bite ina ladha ya asili!",
    likes: 213,
    category: "regular",
    mediaType: "image",
    mediaUrl: imgSharingPlatter
  }
];
