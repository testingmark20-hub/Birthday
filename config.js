/**
 * ============================================================
 *  BIRTHDAY WEBSITE CONFIGURATION
 *  Edit any text, names, dates, or photo paths below!
 *  Save the file and refresh index.html to see your changes.
 * ============================================================
 */
window.BIRTHDAY_CONFIG = {
  // General
  pageTitle: "Happy Birthday!",
  recipientName: "Kanha",
  senderName: "Someone Who Adores You",
  birthdayDate: {
    monthName: "December",
    year: 2026,
    day: 22,
  },

  // Page 1: Cover / Hero
  cover: {
    badgeText: "MY BOY", // e.g. "MY BOY", "MY GIRL", "BESTIE"
    stampText: "HBD",
    heroPhoto: "assets/photos/hero.jpg",
    heroCaption: "always my favorite view",
    nextHint: "Tap anywhere or click Next to begin →",
  },

  // Page 2: Blow Out the Candles
  candles: {
    titleBefore: "Blow out the Candles !!!",
    titleAfter: "Yay!! Happy Birthdayyy",
    hintBefore: "Click on the cake",
    hintAfter: "Make a wish... ✨",
    nextButton: "Open your surprise →",
  },

  // Page 3: Accept Your Gifts?
  accept: {
    question: "Accept your gifts?",
    yesLabel: "YES",
    noLabel: "NO",
    tryAgainTitle: "Please try again",
    tryAgainButton: "OKAY",
  },

  // Page 4: Choose Your Gift
  chooseGift: {
    title: "Yay! Choose your gift",
    gifts: [
      { id: "letter", label: "Gift 1" },
      { id: "flowers", label: "Gift 2" },
      { id: "scrapbook", label: "Gift 3" },
    ],
  },

  // Gift 1: Heartfelt Letter
  letter: {
    salutation: "My Dearest Kanha, 🥹❤️",
    paragraphs: [
      "I have been trying to find the right words to tell you how much you mean to me🥹, and I keep coming back to the simplest truth: you make my ordinary days feel extraordinary. ✨🫶🏻",
      "From the way you laugh at your own jokes before you even finish telling them, to the quiet warmth you bring into every room, you are effortlessly wonderful. 🥺❤️",
      "I hope this year brings you gentle mornings, big adventures, and every little dream you've been carrying in your heart. 🌷✨ Thank you for being exactly who you are. 🧿💗",
    ],
    closing: "Forever yours, ♾️",
    signature: "With all my love ♥️🫂",
    photos: [
      { src: "assets/photos/letter-1.jpg", caption: "my favorite memory" },
      { src: "assets/photos/letter-2.jpg", caption: "always smiling" },
    ],
  },

  // Gift 2: Flowers & Filmstrip
  flowers: {
    title: "Some flowers for you!!",
    subtitle: "Picked with love, just for you 🌸",
    filmstripPhotos: [
      { src: "assets/photos/strip-1.jpg", caption: "frame 01" },
      { src: "assets/photos/strip-2.jpg", caption: "frame 02" },
      { src: "assets/photos/strip-3.jpg", caption: "frame 03" },
    ],
  },

  // Gift 3: Open Scrapbook Journal
  scrapbook: {
    stampTitle: "Birthday Boy",
    quote: "You have a way of making ordinary moments feel special",
    photos: [
      { src: "assets/photos/scrap-1.jpg", caption: "sweetest day" },
      { src: "assets/photos/scrap-2.jpg", caption: "us ♡" },
      { src: "assets/photos/scrap-3.jpg", caption: "best moments" },
    ],
    journalHeading: "Happy Birthday to my special person 🫶🏻🥹",
    journalParagraphs: [
      "makes my world feel brighter just by being in it ❤️🧿.",
      "I don't say it enough, but I'm endlessly grateful for your kindness, your laugh, and the way you care🥹❤️.",
      "On your special day, I wish you everything you love💗, chased down with joy, peace, and memories we haven't even made yet.",
      "Thank you for being my favorite person to celebrate—today and always. 🫶🏻🥹🧿",
    ],
  },

  // Optional Background Music
  music: {
    // 1. Put your MP3/M4A/WAV file inside assets/music/ (for example: assets/music/song.mp3)
    // 2. Set audioUrl below to "assets/music/song.mp3"
    // Leave "" (or if the file isn't added yet) to play the built-in music-box melody.
    audioUrl: "assets/music/birthday.mp3",
    volume: 0.7,
    autoplayOnFirstTap: true,
    label: "Music",
  },
};
