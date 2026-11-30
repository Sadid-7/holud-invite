// ─────────────────────────────────────────────────────────────────────────────
//  All the words, dates, places and photos on the invitation live here.
//  Each English line has a Bangla twin ending in "Bn".
//  Dates are YYYY-MM-DD and times are 24-hour, Bangladesh time (+06:00).
// ─────────────────────────────────────────────────────────────────────────────

const unsplash = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=70`

export const photos = [
  unsplash('photo-1760080839561-6b1228ed2e60'),
  unsplash('photo-1705059215278-9c156bfe777b'),
  unsplash('photo-1767824122846-aba83bbfb716'),
  unsplash('photo-1652943055585-0b932b58b7ea'),
  unsplash('photo-1575343661961-396d02abf317'),
  unsplash('photo-1493728695749-5a3603bd6908'),
]

export const content = {
  utcOffset: '+06:00',

  opening: {
    kicker: 'The palki has arrived', kickerBn: 'পালকি এসেছে',
    event: 'Biye', eventBn: 'শুভ বিবাহ',
    names: 'Nusrat & Tahmid', namesBn: 'নুসরাত ও তাহমিদ',
    dateLine: 'Sunday · 17 January 2027', dateLineBn: 'রবিবার · ১৭ জানুয়ারি ২০২৭',
    hint: 'Pull the tassel', hintBn: 'ঝালর টানুন',
  },

  hero: {
    badge: 'Shubho Bibaho', badgeBn: 'শুভ বিবাহ',
    names: 'Nusrat & Tahmid', namesBn: 'নুসরাত ও তাহমিদ',
    text: 'With the blessings of our families, we invite you to our nikah and wedding feast.',
    textBn: 'পরিবারের দোয়ায়, আমাদের আকদ ও বিয়ের দাওয়াতে আপনাকে সাদর আমন্ত্রণ।',
    dateLine: 'Sunday, 17 January 2027', dateLineBn: 'রবিবার, ১৭ জানুয়ারি ২০২৭',
    photo: { src: photos[0], alt: 'The couple' },
  },

  countdown: {
    label: 'Counting down', labelBn: 'দিন গুনছি',
    title: 'Until the palki arrives', titleBn: 'পালকি আসার অপেক্ষায়',
    done: 'Today, the palki arrives!', doneBn: 'আজ পালকি আসছে!',
    date: '2027-01-17', time: '19:00',
    calTitle: 'Biye · Nusrat & Tahmid', calPlace: 'Lalbagh Pavilion, Old Dhaka',
  },

  procession: {
    label: 'Bor-jatri', labelBn: 'বরযাত্রী',
    title: 'The procession', titleBn: 'বরযাত্রা',
    stops: [
      { title: 'The groom sets out', titleBn: 'বর রওনা দিলেন',
        text: 'In a cream panjabi and a red pagri, on a white ghora decked in gold.',
        textBn: 'ক্রিম পাঞ্জাবি আর লাল পাগড়িতে, সোনালি সাজের সাদা ঘোড়ায়।' },
      { title: 'Gate-dhora', titleBn: 'গেট ধরা',
        text: "The bride's cousins block the gate until the groom pays up. Bargaining is expected.",
        textBn: 'কনের কাজিনরা গেট আটকে রাখে, টাকা না দিলে ঢোকা যাবে না। দরদাম চলবেই।' },
      { title: 'The nikah', titleBn: 'আকদ',
        text: 'After Maghrib, with both families present and many duas.',
        textBn: 'মাগরিবের পর, দুই পরিবারের উপস্থিতিতে আর অনেক দোয়ায়।' },
      { title: 'Rukhsati by palki', titleBn: 'পালকিতে বিদায়',
        text: 'The bride leaves in the palki, carried towards her new home.',
        textBn: 'নতুন ঘরের পথে পালকিতে চড়ে কনের বিদায়।' },
    ],
  },

  events: {
    label: 'The celebrations', labelBn: 'অনুষ্ঠানমালা',
    title: 'Order of the wedding', titleBn: 'বিয়ের দিনক্ষণ',
    events: [
      { name: 'Mehedi Night', nameBn: 'মেহেদি সন্ধ্যা', weekday: 'Wednesday', weekdayBn: 'বুধবার',
        date: '2027-01-13', time: '19:00', hours: 4,
        venue: "Bride's home, Mirpur DOHS", venueBn: 'কনের বাড়ি, মিরপুর ডিওএইচএস',
        description: "Henna, fuchka and the cousins' dance.", descriptionBn: 'মেহেদি, ফুচকা আর কাজিনদের নাচ।' },
      { name: 'Gaye Holud', nameBn: 'গায়ে হলুদ', weekday: 'Friday', weekdayBn: 'শুক্রবার',
        date: '2027-01-15', time: '16:00', hours: 6,
        venue: 'Holud Bagan, Uttara', venueBn: 'হলুদ বাগান, উত্তরা',
        description: 'Turmeric, songs and sweets. Wear yellow.', descriptionBn: 'হলুদ, গান আর মিষ্টি। হলুদ পোশাকে আসুন।' },
      { name: 'Nikah & Biye', nameBn: 'আকদ ও বিয়ে', weekday: 'Sunday', weekdayBn: 'রবিবার',
        date: '2027-01-17', time: '19:00', hours: 5, highlight: true,
        venue: 'Lalbagh Pavilion, Old Dhaka', venueBn: 'লালবাগ প্যাভিলিয়ন, পুরান ঢাকা',
        description: 'Nikah after Maghrib, then dinner.', descriptionBn: 'মাগরিবের পর আকদ, তারপর নৈশভোজ।' },
      { name: 'Bou Bhat', nameBn: 'বৌভাত', weekday: 'Tuesday', weekdayBn: 'মঙ্গলবার',
        date: '2027-01-19', time: '13:00', hours: 4,
        venue: 'Chowdhury Bari, Old Dhaka', venueBn: 'চৌধুরী বাড়ি, পুরান ঢাকা',
        description: "Lunch at the groom's family home.", descriptionBn: 'বরের বাড়িতে দুপুরের খাবার।' },
    ],
  },

  venue: {
    label: 'The venue', labelBn: 'অনুষ্ঠানস্থল',
    venue: 'Lalbagh Pavilion', venueBn: 'লালবাগ প্যাভিলিয়ন',
    address: 'Lalbagh Road, Old Dhaka 1211', addressBn: 'লালবাগ রোড, পুরান ঢাকা ১২১১',
    dateLine: 'Sunday, 17 January 2027', dateLineBn: 'রবিবার, ১৭ জানুয়ারি ২০২৭',
    timeLine: 'Nikah after Maghrib', timeLineBn: 'মাগরিবের পর আকদ',
    note: 'Prayer space is available. Parking at the east gate.', noteBn: 'নামাজের ব্যবস্থা আছে। পূর্ব গেটে পার্কিং।',
    mapsQuery: '', // optional: exact Google Maps search text
    mapsLink: '',  // optional: a Google Maps share link
  },

  rsvp: {
    label: 'Kindly reply', labelBn: 'উত্তর দিন',
    title: 'Will you join us?', titleBn: 'আপনি কি আসছেন?',
    intro: 'Please reply by 1 January 2027.', introBn: 'অনুগ্রহ করে ১ জানুয়ারি ২০২৭-এর মধ্যে জানান।',
    success: 'Your reply is in. Keep us in your duas.', successBn: 'আপনার উত্তর পেয়েছি। দোয়ায় রাখবেন।',
    event: 'Biye · Nusrat & Tahmid',
    maxGuests: 10,
    // Where replies go (all free). Fill in ONE of these:
    //   provider 'formsubmit' + endpoint: your email address      → replies arrive by email
    //   provider 'formspree'  + endpoint: https://formspree.io/f/xxxx
    //   provider 'sheets'     + endpoint: a Google Apps Script web-app URL
    provider: 'formsubmit',
    endpoint: '',
    // Optional WhatsApp number with country code, e.g. 8801712345678.
    // Adds a "Reply on WhatsApp" link, and is used if no endpoint is set.
    whatsapp: '8801959694769',
  },

  gallery: {
    label: 'Moments', labelBn: 'মুহূর্ত',
    title: 'Red, gold and lapis', titleBn: 'লাল, সোনা আর নীল',
    items: [
      { caption: 'Mehedi and the ring', captionBn: 'মেহেদি আর আংটি', src: photos[0] },
      { caption: 'Roses for the stage', captionBn: 'মঞ্চের গোলাপ', src: photos[1] },
      { caption: 'The tray of rings', captionBn: 'আংটির ডালা', src: photos[2] },
      { caption: 'Signing the kabin', captionBn: 'কাবিননামায় সই', src: photos[3] },
      { caption: 'A promise', captionBn: 'একটি প্রতিশ্রুতি', src: photos[4] },
      { caption: 'Zari and silk', captionBn: 'জরি আর রেশম', src: photos[5] },
    ],
  },

  closing: {
    line: 'Bismillah', lineBn: 'বিসমিল্লাহ',
    names: 'Nusrat & Tahmid', namesBn: 'নুসরাত ও তাহমিদ',
    dateLine: '17 · 01 · 2027', dateLineBn: '১৭ · ০১ · ২০২৭',
    message: 'Your presence and your duas are the only gifts we ask for.',
    messageBn: 'আপনার উপস্থিতি আর দোয়াই আমাদের সবচেয়ে বড় উপহার।',
    families: 'The families of Rahman and Chowdhury', familiesBn: 'রহমান ও চৌধুরী পরিবার',
    share: "You're invited to the wedding of Nusrat & Tahmid", shareBn: 'নুসরাত ও তাহমিদের বিয়েতে আপনাকে দাওয়াত',
    footer: 'Nusrat & Tahmid · 2027', footerBn: 'নুসরাত ও তাহমিদ · ২০২৭',
    calTitle: 'Biye · Nusrat & Tahmid', calPlace: 'Lalbagh Pavilion, Old Dhaka',
    date: '2027-01-17', time: '19:00',
  },
}
