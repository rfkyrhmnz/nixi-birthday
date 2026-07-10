export const CONFIG = {
  // The secret PIN code to unlock the birthday wishes
  correctPin: "1212",

  // Cute messages shown during the loading screen animation
  loadingMessages: [
    "Preparing something special for you...",
    "Baking sweet wishes...",
    "Sprinkling sparkles and stardust...",
    "Wrapping secrets in shiny paper...",
    "Adding extra love and warm hugs...",
    "Almost ready to celebrate!"
  ],

  // Birthday wish details
  birthdayWish: {
    title: "Happy Birthday, Nixie 🎂",
    subtitle: "semoga hari ini jadi hari yang paling indah untukmu",
    letter: `My Dearest Nixie, 🌸

Happy Birthday to the sweetest sister anyone could ever ask for.

Today is all about celebrating you and the wonderful person you are becoming. Watching you grow, learn, and chase your dreams has been one of the greatest joys in my life. You bring happiness wherever you go, and your smile has a way of making every day brighter.

Thank you for being such a caring, strong, and amazing sister. Your kindness, determination, and beautiful heart inspire the people around you more than you know.

As you begin another year of your journey, I hope your days are filled with love, laughter, and unforgettable moments. May every goal you set become a reality, and may every challenge make you even stronger.

Never forget how special you are and how much you are loved. No matter how old you get, I will always be proud to call you my little sister.

Happy Birthday once again. May this year bring you endless happiness and countless reasons to smile.

With all my love,

Your Brother ❤️`,
    
    // Interactive questions/wishes Nixie can pop or click
    balloons: [
      { id: 1, color: "#ff8da1", text: "Wishing you endless happiness! 🌸" },
      { id: 2, color: "#e068a0", text: "May all your dreams come true! ✨" },
      { id: 3, color: "#ffb3c6", text: "Healthy, wealthy, and strong! 💪" },
      { id: 4, color: "#f8a5c2", text: "Lots of sweet smiles today! 😊" },
      { id: 5, color: "#ffccd5", text: "Always stay awesome! 🌟" },
    ]
  },

  // Digital Bouquet flowers
  bouquet: [
    {
      id: 'sunflower',
      name: 'Bunga Matahari',
      emoji: '🌻',
      color: '#FFD700',
      glow: 'rgba(255, 215, 0, 0.6)',
      meaning: 'Seperti bunga matahari yang selalu menghadap cahaya, kamu selalu membawa kebahagiaan ke mana pun kamu pergi! ☀️'
    },
    {
      id: 'rose',
      name: 'Bunga Mawar',
      emoji: '🌹',
      color: '#FF4B6E',
      glow: 'rgba(255, 75, 110, 0.6)',
      meaning: 'Mawar merah untukmu — lambang cinta dan kekaguman yang tulus dari hati yang paling dalam. ❤️'
    },
    {
      id: 'tulip',
      name: 'Bunga Tulip',
      emoji: '🌷',
      color: '#FF85A1',
      glow: 'rgba(255, 133, 161, 0.6)',
      meaning: 'Tulip lembut ini melambangkan keanggunan dan kecantikanmu yang membuat semua orang kagum. 🌸'
    },
    {
      id: 'daisy',
      name: 'Bunga Daisy',
      emoji: '🌼',
      color: '#FFFACD',
      glow: 'rgba(255, 250, 205, 0.7)',
      meaning: 'Daisy putih melambangkan kemurnian dan kesenangan — persis seperti senyummu yang mencerahkan hari! 🌼'
    },
    {
      id: 'cherry',
      name: 'Bunga Sakura',
      emoji: '🌸',
      color: '#FFB7C5',
      glow: 'rgba(255, 183, 197, 0.6)',
      meaning: 'Sakura yang mekar sebentar tapi indahnya tak terlupakan — seperti momen-momen berharga bersama kamu. 🌸'
    },
  ],

  // Polaroid Gallery photos
  polaroids: [
    { src: '/polaroid_1.png', caption: ' ✨' },
    { src: '/polaroid_2.png', caption: '' },
    { src: '/polaroid_3.png', caption: '' },
  ],

  // Favorite songs (Spotify-style player)
  // Replace the `src` paths with real audio files you put in /public/audio/
  favSongs: [
    {
      id: 1,
      title: 'Just the Way You Are',
      artist: 'Bruno Mars',
      cover: '�',
      coverImage: 'https://i.scdn.co/image/ab67616d00001e027039c1c841fc3dfa2ad8a0d8',
      coverGradient: 'linear-gradient(135deg, #f9a8d4 0%, #f97316 100%)',
      src: '/audio/Bruno Mars - Just The Way You Are (Lyrics) - Dan Music.mp3',
    },
    {
      id: 2,
      title: 'Beauty and a Beat',
      artist: 'Justin Bieber, Nicki Minaj',
      cover: '🎵',
      coverImage: 'https://i.scdn.co/image/ab67616d00001e026c20c4638a558132ba95bc39',
      coverGradient: 'linear-gradient(135deg, #6d28d9 0%, #ec4899 100%)',
      src: '/audio/Justin Bieber, Nicki Minaj – Beauty And A Beat (Lyrics) - Latin City.mp3',
    },
    {
      id: 3,
      title: 'Superpowers',
      artist: 'Daniel Caesar',
      cover: '🎵',
      coverImage: 'https://i.scdn.co/image/ab67616d00001e027c68face1dc58127f3a7b1cc',
      coverGradient: 'linear-gradient(135deg, #0ea5e9 0%, #14b8a6 100%)',
      src: '/audio/DanielCaesar- Superpowers (Lyrics) - Dan Music.mp3',
    },
  ],

  appreciation: {
    title: 'Appreciation Letter',
    content: `Happy birthday, Nixie. Looking back at how much you’ve grown, I am just so incredibly proud of you. Nggak kerasa ya, waktu cepat banget berlalu dan sekarang kamu udah tumbuh jadi sosok yang luar biasa hebat. Makasih ya udah selalu kuat dan nggak menyerah menghadapi segala pasang surutnya hidup selama ini. Aku tahu perjalanannya nggak selalu mudah, but you handled it with so much grace.

Your resilience, your strength, and your kind heart inspire me every single day. Di tengah semua hal berat yang harus kamu lalui, kamu tetap bisa jadi orang yang baik dan peduli sama sekitar. Bersyukur banget, like seriously, beyond words, punya adik kayak kamu dalam hidup ini. You’ve brought so much light and joy into our family.

Di hari ulang tahunmu ini, aku cuma mau kamu tahu kalau semua usaha dan kerja kerasmu selama hidup ini sangat-sangat berharga. Please be kinder to yourself and celebrate how far you’ve come. Di tahun yang baru ini, aku doakan semoga kamu selalu dikelilingi kebahagiaan, kedamaian, dan kemudahan dalam segala urusan.

No matter how big you get or where life takes you, remember that I’ll always be here to support you, back you up, and lift you up, no matter what. Selamat ulang tahun, Nixie. You deserve all the beautiful things this world has to offer. Love you to the moon and back! 🤍✨`,
  },
};
