/**
 * ============================================================
 * DATABASE SEED SCRIPT (WITH VALID PHOTOS)
 * ============================================================
 * Usage: npx prisma db seed
 */

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// --- DATA: Hangman Words (20 items) ---
const hangmanWords = [
  "JAVASCRIPT", "TYPESCRIPT", "REACT", "DATABASE", "ALGORITHM",
  "PYRAMID", "GALAXY", "ORCHESTRA", "VOLCANO", "ELEPHANT",
  "QUANTUM", "JUPITER", "MICROPHONE", "SANDWICH", "BUTTERFLY",
  "PINEAPPLE", "SKYSCRAPER", "BICYCLE", "UNIVERSE", "CHAMPION"
];

// --- DATA: Achievements (6 items) ---
// Used reliable CDN icons for achievements
const achievementsList = [
  { 
    name: "First Steps", 
    description: "Complete your first game.", 
    photoUrl: "https://cdn-icons-png.flaticon.com/512/3112/3112946.png", // Trophy
    gameType: "Quiz", 
    score: 10 
  },
  { 
    name: "Quiz Master", 
    description: "Score 100% on a hard quiz.", 
    photoUrl: "https://cdn-icons-png.flaticon.com/512/2058/2058768.png", // Brain/Bulb
    gameType: "Quiz", 
    score: 100 
  },
  { 
    name: "Social Butterfly", 
    description: "Add 5 friends.", 
    photoUrl: "https://cdn-icons-png.flaticon.com/512/3050/3050525.png", // Friends
    gameType: "Quiz", 
    score: 50 
  },
  { 
    name: "Big Spender", 
    description: "Buy an item from the shop.", 
    photoUrl: "https://cdn-icons-png.flaticon.com/512/1041/1041888.png", // Money Bag
    gameType: "HungMan", 
    score: 20 
  },
  { 
    name: "Night Owl", 
    description: "Win a game after midnight.", 
    photoUrl: "https://cdn-icons-png.flaticon.com/512/1809/1809597.png", // Moon
    gameType: "HungMan", 
    score: 30 
  },
  { 
    name: "Veteran", 
    description: "Reach a high score.", 
    photoUrl: "https://cdn-icons-png.flaticon.com/512/6469/6469223.png", // Star Badge
    gameType: "Quiz", 
    score: 500 
  }
];

// --- DATA: Accessories / Shop (4 items) ---
// Used abstract colorful images to represent frames/backgrounds since specific transparent PNGs are hard to hotlink reliably.
const accessoriesList = [
  { 
    name: "Default Style", price: 0, 
    framePhoto: "https://cdn-icons-png.flaticon.com/512/13663/13663363.png", // Simple circle frame
    backgroundPhoto: null 
  },
  { 
    name: "Neon Blue Frame", price: 150, 
    framePhoto: "https://cdn-icons-png.flaticon.com/512/13663/13663336.png", // Blueish frame
    backgroundPhoto: null 
  },
  { 
    name: "Golden Halo", price: 500, 
    framePhoto: "https://cdn-icons-png.flaticon.com/512/13663/13663339.png", // Golden element
    backgroundPhoto: null 
  },
  { 
    name: "Cyberpunk Aura", price: 300, 
    framePhoto: null, 
    backgroundPhoto: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80" // Cyberpunk BG
  }
];

// --- DATA: Quiz Packs (9 Packs) ---
// Used High Quality Unsplash Images
const quizPacksData = [
  // 1. TECH
  {
    title: "Code Masters 101",
    description: "Programming terminology and history.",
    category: "Technology",
    publishStatus: "public",
    coverUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
    questions: [
      { text: "What does HTML stand for?", answer: "HyperText Markup Language" },
      { text: "Which language is used for web styling?", answer: "CSS" },
      { text: "Output of 2 + '2' in JS?", answer: "22" },
      { text: "Symbol for comments in Python?", answer: "#" },
      { text: "What does SQL stand for?", answer: "Structured Query Language" },
      { text: "Who owns GitHub?", answer: "Microsoft" },
      { text: "Creator of Linux?", answer: "Linus Torvalds" },
      { text: "Symbol for jQuery?", answer: "$" },
      { text: "React data passing mechanism?", answer: "Props" },
      { text: "Standard HTTP port?", answer: "80" }
    ]
  },
  // 2. GEOGRAPHY
  {
    title: "World Explorer",
    description: "Capitals and Landmarks.",
    category: "Geography",
    publishStatus: "public",
    coverUrl: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=600&q=80",
    questions: [
      { text: "Capital of Japan?", answer: "Tokyo" },
      { text: "Largest Ocean?", answer: "Pacific" },
      { text: "Country with most lakes?", answer: "Canada" },
      { text: "Longest River?", answer: "Nile" },
      { text: "Where is the Eiffel Tower?", answer: "France" },
      { text: "Smallest continent?", answer: "Australia" },
      { text: "Largest Desert?", answer: "Antarctic" },
      { text: "Capital of Egypt?", answer: "Cairo" },
      { text: "Sunshine State?", answer: "Florida" },
      { text: "Mt. Everest location?", answer: "Himalayas" }
    ]
  },
  // 3. SCIENCE
  {
    title: "Science Lab",
    description: "Physics, Chem, and Bio.",
    category: "Science",
    publishStatus: "public",
    coverUrl: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=600&q=80",
    questions: [
      { text: "Symbol for Gold?", answer: "Au" },
      { text: "Hardest natural substance?", answer: "Diamond" },
      { text: "Bones in adult human?", answer: "206" },
      { text: "Gas plants absorb?", answer: "Carbon Dioxide" },
      { text: "Speed of light?", answer: "299,792 km/s" },
      { text: "Theory of Relativity author?", answer: "Einstein" },
      { text: "Center of an atom?", answer: "Nucleus" },
      { text: "Red Planet?", answer: "Mars" },
      { text: "Photosynthesis agent?", answer: "Chlorophyll" },
      { text: "Boiling point of water (C)?", answer: "100" }
    ]
  },
  // 4. MOVIES
  {
    title: "Cinema Buff",
    description: "Famous movies and actors.",
    category: "Movies",
    publishStatus: "public",
    coverUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80",
    questions: [
      { text: "Who played Iron Man?", answer: "Robert Downey Jr." },
      { text: "Highest grossing movie (2009)?", answer: "Avatar" },
      { text: "Lion King villain?", answer: "Scar" },
      { text: "Director of Jurassic Park?", answer: "Steven Spielberg" },
      { text: "Toy Story main cowboy?", answer: "Woody" },
      { text: "Matrix protagonist?", answer: "Neo" },
      { text: "Wizard of Oz dog?", answer: "Toto" },
      { text: "Titanic director?", answer: "James Cameron" },
      { text: "Shrek's wife?", answer: "Fiona" },
      { text: "Dark Knight villain?", answer: "Joker" }
    ]
  },
  // 5. HISTORY
  {
    title: "Time Traveler",
    description: "Historical events and figures.",
    category: "History",
    publishStatus: "public",
    coverUrl: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=600&q=80",
    questions: [
      { text: "First US President?", answer: "George Washington" },
      { text: "Year WWII ended?", answer: "1945" },
      { text: "Who discovered America (1492)?", answer: "Columbus" },
      { text: "Ancient Egyptian writing?", answer: "Hieroglyphs" },
      { text: "First man on moon?", answer: "Neil Armstrong" },
      { text: "French female warrior/saint?", answer: "Joan of Arc" },
      { text: "Builder of Great Wall?", answer: "China" },
      { text: "Year of US Independence?", answer: "1776" },
      { text: "Ship Titanic sank in?", answer: "1912" },
      { text: "Julius Caesar's empire?", answer: "Roman" }
    ]
  },
  // 6. SPORTS
  {
    title: "Sports Arena",
    description: "Global sports trivia.",
    category: "Sports",
    publishStatus: "public",
    coverUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80",
    questions: [
      { text: "Soccer world cup frequency?", answer: "4 years" },
      { text: "Usain Bolt's sport?", answer: "Sprinting" },
      { text: "Number of rings in Olympic logo?", answer: "5" },
      { text: "Basketball team 'Lakers' city?", answer: "Los Angeles" },
      { text: "Sport with 'Love' score?", answer: "Tennis" },
      { text: "Super Bowl sport?", answer: "American Football" },
      { text: "Tiger Woods sport?", answer: "Golf" },
      { text: "Standard soccer team size?", answer: "11" },
      { text: "Tour de France sport?", answer: "Cycling" },
      { text: "Muhammad Ali's sport?", answer: "Boxing" }
    ]
  },
  // 7. SPACE
  {
    title: "Cosmic Voyage",
    description: "Planets, stars, and galaxies.",
    category: "Science",
    publishStatus: "public",
    coverUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
    questions: [
      { text: "Closest star to Earth?", answer: "Sun" },
      { text: "Largest planet?", answer: "Jupiter" },
      { text: "Galaxy we live in?", answer: "Milky Way" },
      { text: "Planet with rings?", answer: "Saturn" },
      { text: "First satellite?", answer: "Sputnik" },
      { text: "Hottest planet?", answer: "Venus" },
      { text: "Study of stars?", answer: "Astronomy" },
      { text: "NASA country?", answer: "USA" },
      { text: "Dwarf planet?", answer: "Pluto" },
      { text: "Force keeping us on ground?", answer: "Gravity" }
    ]
  },
  // 8. ANIMALS
  {
    title: "Wild Kingdom",
    description: "Fauna from around the globe.",
    category: "General",
    publishStatus: "public",
    coverUrl: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=600&q=80",
    questions: [
      { text: "Fastest land animal?", answer: "Cheetah" },
      { text: "Largest land animal?", answer: "Elephant" },
      { text: "Bird that cannot fly?", answer: "Ostrich" },
      { text: "King of the jungle?", answer: "Lion" },
      { text: "Animal with a pouch?", answer: "Kangaroo" },
      { text: "Tallest animal?", answer: "Giraffe" },
      { text: "Only flying mammal?", answer: "Bat" },
      { text: "Slowest animal?", answer: "Sloth" },
      { text: "Bear native to China?", answer: "Panda" },
      { text: "Group of wolves?", answer: "Pack" }
    ]
  },
  // 9. SECRET (Private)
  {
    title: "Area 51 Secrets",
    description: "Classified information. Authorized personnel only.",
    category: "Gaming",
    publishStatus: "private",
    coverUrl: "https://images.unsplash.com/photo-1520034475321-cbe63696469a?w=600&q=80",
    questions: [
      { text: "Area 51 state?", answer: "Nevada" },
      { text: "1947 UFO incident?", answer: "Roswell" },
      { text: "Agency admitting it exists?", answer: "CIA" },
      { text: "Dry lake bed name?", answer: "Groom Lake" },
      { text: "Public allowed to tour?", answer: "False" },
      { text: "Alien movie 1996?", answer: "Independence Day" },
      { text: "Code for 'U'?", answer: "Uniform" },
      { text: "Meaning of Top Secret?", answer: "Highest Classification" },
      { text: "Men in Black basis?", answer: "Government Agents" },
      { text: "Naruto run event year?", answer: "2019" }
    ]
  }
];

// --- MAIN SEED FUNCTION ---
async function main() {
  console.log('🌱 Starting Schema-Compatible Seeding with Valid Photos...');

  try {
    // ==========================================
    // 1. CREATE USERS (2 Admins, 3 Mods, 10 Players)
    // ==========================================
    const adminHash = await bcrypt.hash("admin123", 10);
    const modHash = await bcrypt.hash("mod123", 10);
    const playerHash = await bcrypt.hash("player123", 10);

    // --- Admins ---
    const admins = [
      { username: "SystemAdmin", email: "admin@system.com" },
      { username: "AdminPro", email: "pro@admin.com" }
    ];

    for (const u of admins) {
      await prisma.user.upsert({
        where: { email: u.email },
        update: {},
        create: { 
            username: u.username, 
            email: u.email, 
            password: adminHash, 
            role: "ADMIN" 
        }
      });
    }
    console.log('✅ 2 Admins Created.');

    // --- Moderators ---
    const mods = [
      { username: "ModOne", email: "mod1@game.com" },
      { username: "ModTwo", email: "mod2@game.com" },
      { username: "ModThree", email: "mod3@game.com" }
    ];

    for (const u of mods) {
      await prisma.user.upsert({
        where: { email: u.email },
        update: {},
        create: { 
            username: u.username, 
            email: u.email, 
            password: modHash, 
            role: "MODERATOR" 
        }
      });
    }
    console.log('✅ 3 Moderators Created.');

    // --- Players (10) ---
    const players = [];
    for (let i = 1; i <= 10; i++) {
      const isZero = i === 1;
      const coins = isZero ? 0 : Math.floor(Math.random() * 500) + 50;
      const hungScore = isZero ? 0 : Math.floor(Math.random() * 20);
      const questionScore = isZero ? 0 : Math.floor(Math.random() * 1000);
      
      // DiceBear API for unique, valid avatars
      const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=Player${i}`;

      const p = await prisma.user.upsert({
        where: { email: `player${i}@game.com` },
        update: {}, 
        create: { 
          username: `Player${i}`, 
          email: `player${i}@game.com`, 
          password: playerHash, 
          role: "PLAYER",
          userProfile: {
            create: {
                displayName: `Player ${i}`,
                bio: isZero ? "I am new here!" : `I love gaming!`,
                avatarUrl: avatarUrl, // Valid Avatar
                coins: coins,
                hungScore: hungScore,
                questionScore: questionScore,
                status: "offline"
            }
          }
        }
      });
      players.push(p);
    }
    console.log('✅ 10 Players Created (With Valid Avatars).');

    const sysAdmin = await prisma.user.findUnique({ where: { email: "admin@system.com" } });

    // ==========================================
    // 2. HANGMAN WORDS (20)
    // ==========================================
    for (const w of hangmanWords) {
      await prisma.word.upsert({
        where: { text: w },
        update: {},
        create: { text: w, addedById: sysAdmin.id }
      });
    }
    console.log('✅ 20 Hangman Words Created.');

    // ==========================================
    // 3. ACHIEVEMENTS & ACCESSORIES
    // ==========================================
    for (const a of achievementsList) {
      const existing = await prisma.achievement.findFirst({ where: { name: a.name } });
      if (!existing) {
        await prisma.achievement.create({ 
          data: {
            name: a.name,
            description: a.description,
            photoUrl: a.photoUrl,
            gameType: a.gameType,
            score: a.score,
            adderId: sysAdmin.id
          } 
        });
      }
    }
    console.log('✅ 6 Achievements Created (Valid Icons).');

    for (const acc of accessoriesList) {
      const existing = await prisma.accessory.findFirst({ where: { name: acc.name } });
      if (!existing) {
        await prisma.accessory.create({ 
          data: {
            name: acc.name,
            price: acc.price,
            framePhoto: acc.framePhoto,
            backgroundPhoto: acc.backgroundPhoto,
            adderId: sysAdmin.id
          } 
        });
      }
    }
    console.log('✅ 4 Accessories Created (Valid Photos).');

    // ==========================================
    // 4. QUIZ PACKS (9)
    // ==========================================
    for (const pack of quizPacksData) {
      const existingPack = await prisma.quizPack.findFirst({ where: { title: pack.title } });
      if (!existingPack) {
        await prisma.quizPack.create({
          data: {
            title: pack.title,
            description: pack.description,
            coverUrl: pack.coverUrl,
            publishStatus: pack.publishStatus,
            adderId: sysAdmin.id,
            category: pack.category,
            questions: {
              create: pack.questions.map(q => ({
                text: q.text,
                answer: q.answer
              }))
            }
          }
        });
      }
    }
    console.log('✅ 9 Quiz Packs Created (Valid Cover Photos).');

  } catch (error) {
    console.error("❌ Seeding Failed:", error);
    process.exit(1);
  }
}

main()
  .finally(async () => {
    await prisma.$disconnect();
    console.log('🌱 Seeding Process Complete.');
  });