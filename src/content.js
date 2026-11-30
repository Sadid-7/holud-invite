// ─────────────────────────────────────────────────────────────────────────────
//  All the words, dates, places and photos on the invitation live here.
//  Dates are YYYY-MM-DD and times are 24-hour, Bangladesh time (+06:00).
//  Photos live in public/photos — swap a file or change a path below.
// ─────────────────────────────────────────────────────────────────────────────

const photo = (n, alt) => ({ src: `/photos/p${String(n).padStart(2, '0')}.jpg`, alt })

export const content = {
  opening: {
    invitedBn: 'আপনি আমন্ত্রিত',
    invitedEn: 'You are invited to the Gaye Holud of',
    names: 'Nusrat & Tahmid',
    dateLine: 'Friday · 15 January 2027',
    hint: 'Tap the knot to open',
    petals: true,          // marigold petals fall when the envelope opens
    rememberOpened: false, // true = skip the envelope on reload in the same tab
  },

  hero: {
    eyebrowBn: 'গায়ে হলুদ',
    eyebrowEn: 'Gaye Holud',
    first: 'Nusrat',
    second: 'Tahmid',
    announcement: 'With turmeric, songs and the people we love most, our families invite you to the holud of their children.',
    dateLine: 'Friday, 15 January 2027',
    timePlace: '4 PM onwards · Uttara, Dhaka',
    photo: photo(1, 'Alta-painted feet and a yellow saree'),
    showGarland: true,
  },

  countdown: {
    date: '2027-01-15',
    time: '16:00',
    utcOffset: '+06:00',
    eyebrowBn: 'আর মাত্র',
    title: 'Until the turmeric comes out',
    doneMessage: 'Today is the holud. See you there!',
    banglaNumerals: false,
    showCalendar: true,
    calendarTitle: 'Gaye Holud · Nusrat & Tahmid',
    calendarPlace: 'Shapla Convention Hall, Sector 7, Uttara, Dhaka',
  },

  story: {
    eyebrowBn: 'আমাদের গল্প',
    title: 'How we got here',
    intro: "Two families from the same neighbourhood in Mirpur, one wrong number, and a cup of cha that went cold because we couldn't stop talking.",
    chapters: [
      { label: '2019', title: 'A wrong number', caption: 'The first hello',
        text: "Tahmid dialled Nusrat's cousin to ask about a cricket match. Nusrat answered instead, and told him the score.",
        photo: photo(8, 'Hands on a dholki, wrapped in marigolds') },
      { label: '2023', title: 'Two families, one table', caption: 'Eid in Mirpur',
        text: 'Our mothers met over shemai at Eid and decided, quietly, that this would happen. We pretended not to know.',
        photo: photo(14, 'A feast laid out on a patterned rug') },
      { label: '2027', title: 'Now, the turmeric', caption: 'Holud evening',
        text: 'Come sing with us, eat too many pitha, and help us start this with a little yellow on our cheeks.',
        photo: photo(4, 'A tray of turmeric paste and bowls for the holud') },
    ],
  },

  events: {
    eyebrowBn: 'অনুষ্ঠানসূচি',
    title: 'The week, day by day',
    utcOffset: '+06:00',
    events: [
      { name: 'Mehedi Night', nameBn: 'মেহেদি সন্ধ্যা', weekday: 'Wed',
        date: '2027-01-13', time: '19:00', hours: 4,
        venue: "Bride's home, Mirpur DOHS",
        description: "Henna, fuchka and the cousins' dance rehearsal. Ladies' evening." },
      { name: 'Gaye Holud', nameBn: 'গায়ে হলুদ', weekday: 'Fri',
        date: '2027-01-15', time: '16:00', hours: 6, highlight: true,
        venue: 'Shapla Convention Hall, Uttara',
        description: 'Wear yellow or green. Turmeric, songs, sweets, and a stage covered in marigolds.' },
      { name: 'Nikah & Biye', nameBn: 'আকদ ও বিয়ে', weekday: 'Sun',
        date: '2027-01-17', time: '19:00', hours: 5,
        venue: 'Raowa Convention Hall, Mohakhali',
        description: 'Nikah after Maghrib, followed by dinner.' },
      { name: 'Bou Bhat', nameBn: 'বৌভাত', weekday: 'Tue',
        date: '2027-01-19', time: '13:00', hours: 4,
        venue: "Groom's family, Bashundhara R/A",
        description: "Lunch reception at the groom's home." },
    ],
  },

  venue: {
    eyebrowBn: 'ঠিকানা',
    label: 'The venue',
    venue: 'Shapla Convention Hall',
    address: 'House 12, Road 7, Sector 7, Uttara, Dhaka 1230',
    dateLine: 'Friday, 15 January 2027',
    timeLine: '4 PM until late',
    note: 'Parking is available in the basement. From the airport, it is about 15 minutes by car.',
    mapsQuery: '', // optional: exact Google Maps search text
    mapsLink: '',  // optional: a Google Maps share link
  },

  rsvp: {
    eyebrowBn: 'উত্তর দিন',
    title: 'Will you come?',
    intro: 'Help us plan the holud bowls and the biryani. Kindly reply by',
    deadline: '5 January 2027.',
    event: 'Gaye Holud · Nusrat & Tahmid',
    askGuests: true,
    maxGuests: 10,
    successTitle: 'Thank you, {name}',
    successText: 'Your reply is in. Wear something yellow and bring your best singing voice.',
    // Where replies go. With no endpoint, "Send RSVP" opens WhatsApp to this
    // number with the reply pre-written (country code, digits only).
    whatsapp: '8801959694769',
    // Optional instead: provider 'formspree' + endpoint 'https://formspree.io/f/xxxx',
    // or provider 'sheets' + endpoint: a Google Apps Script web-app URL.
    provider: 'formspree',
    endpoint: '',
  },

  gallery: {
    eyebrowBn: 'হলুদের মুহূর্ত',
    title: 'Moments in yellow',
    // ratio = width ÷ height of the frame (0.75 portrait, 1 square)
    items: [
      { caption: 'Marigolds, by the basket', ratio: 0.85, photo: photo(2, 'Baskets of marigold petals') },
      { caption: 'Petals for the entrance', ratio: 0.7, photo: photo(9, 'Baskets of marigold and rose petals') },
      { caption: 'The holud stage', ratio: 0.72, photo: photo(7, 'A stage hung with yellow drapes and marigolds') },
      { caption: 'Garlands, strung by the cousins', ratio: 0.75, photo: photo(10, 'Marigold garlands draped over an urn') },
      { caption: 'A cloud of yellow', ratio: 0.8, photo: photo(12, 'Guests dancing in yellow colour powder') },
      { caption: 'Jasmine gajra for everyone', ratio: 0.9, photo: photo(6, 'Clay bowls of jasmine gajra') },
      { caption: 'Parasols overhead', ratio: 0.68, photo: photo(5, 'Paper parasols and marigold strings under a chandelier') },
      { caption: 'Under the open sky', ratio: 0.7, photo: photo(13, 'Yellow chairs set out under a yellow canopy') },
      { caption: 'The feast', ratio: 0.8, photo: photo(3, 'A table of holud dishes') },
      { caption: 'Under the chhata', ratio: 0.66, photo: photo(11, 'Embroidered umbrellas held over the guests') },
      { caption: 'Gold and fairy lights', ratio: 0.66, photo: photo(15, 'A lounge under gold drapes and fairy lights') },
      { caption: 'The house, lit up', ratio: 0.75, photo: photo(16, 'Fairy lights cascading down the house') },
    ],
  },

  closing: {
    messageBn: 'আপনার উপস্থিতিই আমাদের আনন্দ',
    message: 'Come with a happy heart and something yellow to wear. The turmeric, the sweets and the songs are on us.',
    names: 'Nusrat & Tahmid',
    dateLine: 'Friday · 15 January 2027 · Dhaka',
    families: 'With love, from the families of Mr & Mrs Rahman and Mr & Mrs Chowdhury',
    showShare: true,
    shareText: "You're invited to the Gaye Holud of Nusrat & Tahmid 💛",
    calendarTitle: 'Gaye Holud · Nusrat & Tahmid',
    date: '2027-01-15',
    time: '16:00',
    place: 'Shapla Convention Hall, Uttara, Dhaka',
    footer: 'Nusrat & Tahmid · 2027',
  },
}
