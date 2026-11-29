// ─────────────────────────────────────────────────────────────
//  MFM TAMPA FLORIDA — Single Source of Truth for all site content
//  Edit this file to update any text, times, contacts, etc.
// ─────────────────────────────────────────────────────────────

export const CHURCH = {
  name: 'Mountain of Fire and Miracles Ministries',
  shortName: 'MFM Tampa Florida',
  tagline: 'Tampa, Florida',
  location: 'Tampa, Florida',
  address: '4618 North Florida Avenue, Tampa, FL 33603',
  phone: '+1 (346) 302-9156',
  email: 'mfmtampaflorida@gmail.com',
  website: 'https://www.mfmtampaflorida.org',
  copyright: '© 2025 Mountain of Fire And Miracles Ministries (MFM) Tampa, Florida. All Rights Reserved.',
}

export const PASTOR = {
  name: 'Pastor Kehinde Olajide',
  title: 'Assistant Senior Regional Overseer (A.S.R.O) MFM, Tampa, Florida.',
  cell: '+1 (346) 302-9156',
  services: 'Pastoral Counseling and Prayer Available',
  greeting: `Greetings in the name of our Lord Jesus Christ! I warmly welcome you to Mountain of Fire and Miracles Ministries Tampa, Florida.`,
  message: `This is the day the Lord has made, and we will rejoice and be glad in it. Your visit here is not a coincidence.`,
  paragraphs: [
    `Greetings in the name of our Lord Jesus Christ,`,
    `I warmly welcome you to Mountain of Fire and Miracles Ministries Tampa, Florida. This is the day the Lord has made, and we will rejoice and be glad in it. I truly thank God for His faithfulness and for guiding you here at this very moment. Your visit is not a coincidence.`,
    `My prayer for you is simple. As you connect with us, may you experience God in a real and personal way. May His peace meet you where you are, His power strengthen you, and His love restore every part of your life that needs healing. The Bible reminds us in Isaiah 55:6–7 to seek the Lord while He may be found and to return to Him, because He is always ready to show mercy and give a fresh start.`,
    `We are living in a time where it is important to stay close to God and be spiritually aware. As we see the signs around us, we are reminded that God is calling His people nearer to Him.`,
    `No matter what you may be going through, Jesus is able to save, heal, and deliver. At MFM Tampa, we are a family that believes in the power of prayer and the reality of changed lives. We trust God every day for freedom, restoration, and victory.`,
    `If you are looking for a place to worship or a community where you can grow and encounter God, I personally invite you to join us. You will always be welcome here.`,
    `Please check our bulletin for service times. Counseling and deliverance are also available to support you.`,
    `I look forward to welcoming you in person.`,
  ],
  signature: 'May the Lord bless you richly,',
  signatureName: 'Pastor Kehinde Olajide',
}

export const GENERAL_OVERSEER = {
  name: 'Dr. Daniel Kolawole Olukoya',
  initials: 'DKO',
  title: 'General Overseer and Founder',
  degree: 'First Class Honours in Microbiology — University of Lagos, Nigeria',
  phd: 'Ph.D. in Molecular Genetics — University of Reading, United Kingdom',
  publications: 'Over 80 scientific publications',
  family: 'Married to Pastor Folashade Olukoya',
  bio: `Dr. D.K. Olukoya's life and ministry is devoted to the revival of Apostolic signs, Holy Ghost fireworks, and the unlimited demonstration of God's power to deliver to the uttermost. He teaches that holiness within and without is the greatest spiritual insecticide and a condition for Heaven. As a Prophet, Evangelist, Teacher, Role Model, and Preacher of the Word, he continues to spread the message of God's power to restore, break yokes, and bring salvation to all nations.`,
  quote: 'Holiness within and without is the greatest spiritual insecticide and a condition for Heaven.',
}

// ── Web3Forms access key — every website form (Contact, Deliverance) emails
//    its submissions to the inbox this key was registered with.
export const WEB3FORMS_KEY = 'f42eff97-7491-4e37-b37b-6c43e0797da4'

// ── Google Form alternative for sharing event photos — uploads land in the
//    church's Google Drive (uploaders must sign in to Google).
export const PHOTO_SHARE_GOOGLE_FORM =
  'https://docs.google.com/forms/d/e/1FAIpQLSfEfW4YKUKdOH_cVKjpTP91N143qfzHzm-W7GyItS4MXPCXCw/viewform'

// ── Declaration over MFM by the General Overseer (homepage band) ────────
export const DECLARATION = [
  { lead: 'A sanctuary of', word: 'Peace' },
  { lead: 'A sanctuary of', word: 'Power' },
  { lead: 'A citadel of',   word: 'Glory' },
  { lead: 'A citadel of',   word: 'Deliverance' },
  { lead: 'A center for',   word: 'Evangelism' },
]

export const STATS = [
  { num: 1989, suffix: '', label: 'Year Founded' },
  { num: 140,  suffix: '+', label: 'Nations Reached' },
  { num: 11,   suffix: '', label: 'Active Ministries' },
  { num: 6,    suffix: '', label: 'Services Per Week' },
]

export const SERVICES = [
  {
    day: 'Sundays',
    name: 'Sunday Worship Service',
    time: '10:00 AM (ET)',
    icon: '🙏',
    image: '/service-sunday-worship.jpg',
  },
  {
    day: 'Tuesdays',
    name: 'Personal Prayer and Bible Study',
    time: '7:00 PM (ET)',
    icon: '📖',
    image: '/service-bible-study.jpg',
  },
  {
    day: 'Wednesdays',
    name: 'Manna Water Service (Online)',
    time: '7:00 PM (ET)',
    icon: '💧',
    note: 'Watch from home on MFM HQ YouTube',
    noteHref: 'https://www.youtube.com/@MFMMinistries',
    image: '/3 manna water service.jpg',
  },
  {
    day: '1st Saturday / Month',
    name: 'Power Must Change Hands (PMCH)',
    time: '10:00 AM (ET)',
    icon: '⚡',
    note: 'Streamed from MFM Lagos Headquarters',
    image: '/service-pmch.jpg',
  },
]

// ── Featured weekly program (homepage spotlight + Services page) ─────────
export const FEATURED_PROGRAM = {
  title: 'The Mountain of Bring Your Problems to God',
  presentedBy: 'Mountain of Fire and Miracles Ministries, Tampa, Florida presents',
  schedule: 'Every Thursday',
  time: '7:00 PM (ET)',
  venue: '4618 North Florida Avenue, Tampa, FL 33603',
  description:
    'Whatever you are carrying, you do not have to carry it alone. Come up to the mountain every Thursday night and lay your burdens before the Lord. It is an evening of prayer, worship and the Word, set aside for anyone who needs God to step into their situation.',
  scripture: {
    text: 'Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.',
    reference: 'Psalm 55:22 (KJV)',
  },
  instagram: { handle: '@mfmtampaflorida', href: 'https://www.instagram.com/mfmtampaflorida/' },
  eventbriteUrl: 'https://www.eventbrite.com/e/mountain-of-fire-and-miracles-ministries-tampa-florida-tickets-2002810199220',
  image: '/bring-your-problems-to-god-flyer.png',
}

// ── Online-only programs (streamed on social media, not held on-site) ──────
export const ONLINE_PROGRAMS = [
  {
    name: 'Hour of Deliverance Power',
    platform: 'Facebook Live',
    days: 'Tuesday, Thursday, Friday',
    time: '12:00 Noon (ET)',
    description: 'A midday hour of targeted, aggressive deliverance prayer — streamed live so you can join from wherever you are.',
    // TODO: swap for a direct link to the specific Live stream/video if one is provided.
    watchHref: 'https://www.facebook.com/mfmtampaflorida/',
  },
]

// ── Themed Sundays — the focus of each Sunday service in the month ─────────
export const THEMED_SUNDAYS = [
  { week: '1st Sunday',   theme: 'Thanksgiving / Welfare Sunday' },
  { week: '2nd Sunday',   theme: 'Evangelism Sunday' },
  { week: '3rd Sunday',   theme: 'Church Building Maintenance Sunday' },
  { week: 'Last Sunday',  theme: 'Monthly Deliverance Weekend', note: 'Friday – Sunday' },
]

export const MINISTRIES = [
  {
    id: 'men-of-valor',
    name: 'Men of Valor',
    subtitle: "Men's Ministry",
    icon: 'sword',
    image: '/men-of-valor-ministry.jpg',
    tagline: 'Raising mighty men of God — in the home, in the church, and in the world.',
    description: "Men of Valor exists because MFM believes that the transformation of a nation begins with the transformation of its men. Every man carries a God-given responsibility — as a father, a husband, a son, a leader, a warrior in the spiritual realm. Men of Valor is designed to awaken that responsibility, equip men with biblical tools for spiritual warfare, and build a brotherhood of accountability, integrity, and purpose. When men rise to their calling, families are healed, children are protected, and communities are transformed.",
    details: [
      'Periodic meetings for fellowship, teaching, and strategic prayer',
      'Training in spiritual leadership for the home and the church',
      'Focus on raising Godly children through biblical principles',
      'Brotherhood and accountability among men of all ages',
    ],
    membership: 'Every man in the church is automatically a member. There is no dedicated Expectant Fathers ministry yet — expectant fathers currently fellowship here.',
    scripture: '"Be watchful, stand firm in the faith, act like men, be strong." — 1 Corinthians 16:13',
  },
  {
    id: 'glorious-women',
    name: 'Women Foundation, Tampa, Florida',
    subtitle: "Women's Ministry",
    icon: 'flower',
    image: '/glorious-women-ministry.jpg',
    tagline: 'Knowing God. Filled with His Spirit. Doing His Will. Loving His People.',
    description: "Women Foundation, Tampa, Florida is built on four unshakeable pillars — Knowing God's Word, being Filled with God's Spirit, Doing God's Will, and Loving God's People — captured in the acronym KFDL. This ministry exists to impact the lives of women at every stage of their journey: spiritually, physically, and financially. It addresses the unique challenges women face as mothers, wives, daughters, and leaders, and equips them to be transforming forces in their families and communities. A woman walking in her God-given identity changes everything around her.",
    details: [
      'Spirit-filled programs addressing spiritual, physical, and financial growth',
      "Focus on the woman's calling as mother, wife, and spiritual force in the home",
      'Regular fellowship and discipleship for women of all ages',
      "KFDL: Know God's Word · Filled with His Spirit · Do His Will · Love His People",
    ],
    membership: 'Every woman in the church is automatically a member. There is no dedicated Expectant Mothers ministry yet — expectant mothers currently fellowship here.',
    scripture: '"She is clothed with strength and dignity; she can laugh at the days to come." — Proverbs 31:25',
  },
  {
    id: 'children-church',
    name: 'Children',
    subtitle: 'Raising Kingdom Champions from Childhood',
    icon: 'sparkle',
    image: '/children.jpg',
    tagline: 'Building a foundation of faith that will last a lifetime.',
    description: "Children are not the church of tomorrow — they are the church of today. The MFM Tampa Florida Children's Ministry is dedicated to nurturing the faith of every child, leading them into a personal relationship with Jesus Christ as their Savior, and instilling the values of holiness and obedience to God from an early age. We believe that a child who encounters the living God is equipped to face every challenge the world will bring. The seeds planted in a child's heart during these early years become the convictions that anchor them through every storm of life.",
    details: [
      'Age-appropriate Bible teaching and spiritual formation',
      "Helping children understand God's nature, character, and love",
      'Emphasis on personal salvation and the joy of daily holiness',
      'Safe, nurturing environment that makes faith real and exciting',
    ],
    membership: 'Open to all children in the MFM Tampa Florida family',
    scripture: '"Train up a child in the way he should go: and when he is old, he will not depart from it." — Proverbs 22:6',
  },
  {
    id: 'youth-church',
    name: 'Youth Church',
    subtitle: 'Empowering the Next Generation',
    icon: 'flame',
    image: '/youth-church-flyer.jpg',
    // A flyer with text on it — show it whole instead of cropping to fill
    imageFit: 'contain' as const,
    tagline: 'Young, on fire, and on purpose — for the glory of God.',
    description: "Youth Church at MFM Tampa Florida understands the unique pressures facing teenagers and young people in this generation. Identity crises, the pull of social media, peer pressure, moral confusion — these are real and formidable. Youth Church exists to give young people an anchor: a clear identity in Christ, a community that holds them accountable, and a vision for their lives that is bigger than anything the world is offering. We are raising a generation of young men and women who know who they are, know whose they are, and will not be moved.",
    details: [
      'Meets every Sunday at 10:30 AM, upstairs. Come grow, connect and be empowered!',
      'Emotional, spiritual, and physical empowerment for teens and youths',
      'Helping youth discover and live out their God-given identity in Christ',
      'Navigating modern challenges: technology, culture, relationships, and purpose',
      'Dynamic worship, fellowship, and targeted prayer for young people',
    ],
    membership: 'Open to teens and youths in the MFM Tampa Florida family',
    scripture: '"Remember now your Creator in the days of your youth." — Ecclesiastes 12:1',
  },
  {
    id: 'young-adults-church',
    name: 'Young Adults Church',
    subtitle: 'Equipping the Rising Generation of Leaders',
    icon: 'sprout',
    image: '/young-adults-ministry.jpg',
    tagline: 'Purpose-driven, Spirit-filled, and ready to lead.',
    description: "Young Adults Church exists for the season of life between youth and full adulthood — college, first jobs, early careers, and the search for direction and purpose. This is a season where the decisions made shape the rest of a person's life: who to marry, what to build a career on, how to steward independence in a way that honors God. Young Adults Church gives this generation biblical grounding, mentorship, and a community of peers pursuing God together, so they step into full adulthood already anchored in Christ.",
    details: [
      'Teaching on purpose, calling, career, and God-honoring independence',
      'Mentorship and peer community for singles and young couples alike',
      'Practical discipleship for the transition into full adult responsibility',
      'Dynamic worship and fellowship tailored to young adults',
    ],
    membership: 'Open to young adults in the MFM Tampa Florida family',
    scripture: '"Let no one despise your youth, but be an example." — 1 Timothy 4:12',
  },
  {
    id: 'music-ministry',
    name: 'Choir',
    subtitle: 'Worship That Ushers in the Presence of God',
    icon: 'music',
    image: '/choir.jpg',
    tagline: 'When the music plays, heaven opens and chains fall off.',
    description: "Music is not merely entertainment — it is a spiritual weapon. At MFM Tampa Florida, the Choir understands that anointed worship prepares the ground for miracles. Music has always been a carrier of healing, deliverance, and the presence of God. The Choir is called to lift the name of Jesus in a way that opens the heavens, draws the Holy Spirit, and creates an atmosphere in which lives are changed. If you have ever been in a service where the music brought you to tears or broke something loose inside you, you understand exactly why this ministry exists.",
    details: [
      'Leading the congregation in anointed, Spirit-filled worship',
      'Addressing physical and emotional needs through the choir',
      'Creating an atmosphere of praise that precedes breakthroughs',
      'Serving in Sunday services, special programs, and deliverance nights',
    ],
    membership: 'Open to all who have a gift for music and a heart for worship',
    scripture: '"Let everything that has breath praise the Lord." — Psalm 150:6',
  },
  {
    id: 'gen-218',
    name: 'GEN 2:18',
    subtitle: 'Preparing Singles for the Journey to Marriage',
    icon: 'ring',
    image: '/gen-218-ministry.jpg',
    tagline: 'It is not good for man to be alone — and God has a plan for your story.',
    description: 'GEN 2:18 takes its name from the profound declaration in Genesis 2:18 — "It is not good that the man should be alone." This non-denominational movement exists to prepare singles for marriage and to support those in every stage of single life. Whether you are navigating single parenthood, waiting with hope in your twenties, or finding yourself single again later in life — GEN 2:18 is a community that understands your journey and offers biblical guidance, emotional support, and a circle of people walking the same road.',
    details: [
      'Serving single parents, adult singles (30+), due singles (25–29), young singles (18–24), and teens',
      "Biblical teaching on relationships, identity, and God's plan for marriage",
      'Emotional support and community for every stage of single life',
      'Non-denominational — open to all singles seeking Godly guidance',
    ],
    membership: 'Open to all singles — regardless of age or background',
    scripture: '"It is not good that the man should be alone; I will make him a helper suitable for him." — Genesis 2:18',
  },
  {
    id: 'welfare',
    name: 'Welfare',
    subtitle: 'Meeting the Practical Needs of the Church Family',
    icon: 'heart',
    image: '/welfare.jpg',
    tagline: 'Making sure no one in the house of God carries a practical burden alone.',
    description: "The Welfare Ministry exists to meet the practical, everyday needs that arise within the church family — because faith is lived out not only in the sanctuary but in the ordinary struggles of daily life. Whether it is a family facing financial hardship, a member without transportation to service, or a need that has gone unspoken out of pride or fear, Welfare stands ready to respond with the love of Christ in a tangible way. This ministry believes that caring for the body is part of caring for the soul.",
    details: [
      'Identifying and responding to material and financial needs within the church',
      'Coordinating support during times of hardship, loss, or transition',
      'Working closely with the Thanksgiving/Welfare Sunday offering to meet needs',
      'Ensuring every member knows help is available — no one has to ask twice',
    ],
    membership: 'Open to all with a heart to serve and give practically to others',
    scripture: '"Pure religion and undefiled before God and the Father is this, To visit the fatherless and widows in their affliction." — James 1:27',
  },
  {
    id: 'we-care',
    name: 'We Care',
    subtitle: 'A Ministry of Comfort, Visitation, and Presence',
    icon: 'care',
    image: '/we-care-ministry.jpg',
    tagline: 'Showing up for one another — in sickness, in loss, and in every season that is hard to walk alone.',
    description: "We Care is the arm of the church devoted to comfort and presence — visiting the sick, checking in on members who have been absent, standing with families through bereavement, and simply making sure no one at MFM Tampa Florida feels forgotten. In a world that moves fast and often overlooks the quietly struggling, We Care slows down to notice, to call, to show up. It is the practical expression of being the hands and feet of Christ to one another.",
    details: [
      'Hospital and home visitations for members who are sick or recovering',
      'Reaching out to members who have missed services or gone quiet',
      'Standing with families through bereavement and difficult seasons',
      'Following up with prayer, calls, and visits so no one is forgotten',
    ],
    membership: 'Open to all with a heart for compassion and consistent follow-up',
    scripture: '"Bear ye one another\'s burdens, and so fulfil the law of Christ." — Galatians 6:2',
  },
  {
    id: 'prayer-and-intercession',
    name: 'Prayer and Intercession',
    subtitle: 'Standing in the Gap for the Church and the Nations',
    icon: 'pray',
    image: '/prayer-and-intercession-ministry.jpg',
    tagline: 'The engine room of the church — where heaven is moved on behalf of others.',
    description: "The Prayer and Intercession Ministry is the engine room of MFM Tampa Florida. While the whole church is called to pray, intercessors carry a specific assignment: to stand in the gap for the pastor, the members, the city of Tampa, and the nations — often for burdens that are never spoken from the pulpit. This ministry covers every service in prayer before it begins, holds the ropes for members going through personal battles, and contends for revival, healing, and breakthrough on behalf of others.",
    details: [
      'Covering every service, program, and outreach in prayer',
      'Interceding for the pastor, church members, and specific prayer requests',
      'Participating in prayer chains, prayer walks, and all-night vigils',
      'Standing in the gap for the city of Tampa and the nations of the world',
    ],
    membership: 'Open to committed intercessors with a burden for prayer',
    scripture: '"And I sought for a man among them, that should make up the hedge, and stand in the gap before me for the land." — Ezekiel 22:30',
  },
  {
    id: 'technical-and-audiovisual',
    name: 'Technical and Audiovisual',
    subtitle: 'Serving Behind the Scenes So the Word Reaches Every Ear',
    icon: 'broadcast',
    image: '/technical-audiovisual-ministry.jpg',
    tagline: 'Every sound, every stream, every slide — stewarded with excellence for the glory of God.',
    description: "The Technical and Audiovisual Ministry works quietly behind the scenes so that every service runs in decency and order. From sound and projection to livestreaming and recording, this team ensures that the Word preached in the sanctuary reaches every ear clearly — whether a member is seated in the front row or watching from another state. It is a ministry of excellence, precision, and service, powered by a conviction that nothing done for God should be done carelessly.",
    details: [
      'Managing sound, projection, and lighting for every service and program',
      'Livestreaming services so members and visitors abroad can watch and worship',
      'Recording and archiving sermons, testimonies, and special programs',
      'Maintaining and troubleshooting all church media and technical equipment',
    ],
    membership: 'Open to those with a gift or interest in sound, media, or technical serving',
    scripture: '"Let all things be done decently and in order." — 1 Corinthians 14:40',
  },
]

// ── Departments and Units — serving arms of the church ──────────────────────
export const DEPARTMENTS_AND_UNITS = [
  'Welfare and We Care',
  'Prayer and Intercession',
  'Evangelism',
  'Technical and Audiovisual',
  'Choir',
  'Ushering',
]

export const PRAYER_LINE = {
  anchor: 'Dr. D.K. Olukoya, the General Overseer, and other Anointed Pastors',
  morningSession: '6:00 AM – 7:00 AM (EST)',
  eveningSession: '11:00 PM – 12:00 Midnight (EST)',
  numbers: [
    { label: 'Primary Line',  number: '605-477-3738' },
    { label: 'Alternate',     number: '+1 605-562-3155' },
    { label: 'Toll-Free',     number: '+1 712-770-4047' },
    { label: 'Toll-Free',     number: '+1 712-770-4051' },
    { label: 'Toll-Free',     number: '+1 712-770-4056' },
    { label: 'Toll-Free',     number: '+1 712-770-4062' },
    { label: 'Toll-Free',     number: '+1 712-770-4068' },
  ],
  prayerCity: {
    name: 'MFM Prayer City',
    schedule: 'Week-End Deliverance Service (Friday – Sunday)',
    address: '10000 Kleckly Dr, Houston, Texas',
  },
}

export const SOCIAL_LINKS = [
  { label: 'YouTube (MFM Tampa)', href: 'https://www.youtube.com/@mfm-tampaflorida4355',            platform: 'youtube'   as const },
  { label: 'Facebook',            href: 'https://www.facebook.com/mfmtampaflorida/',                platform: 'facebook'  as const },
  { label: 'Instagram',           href: 'https://www.instagram.com/mfmtampaflorida/',                platform: 'instagram' as const },
  { label: 'YouTube (MFM HQ)',    href: 'https://www.youtube.com/@MFMMinistries',                    platform: 'youtube'   as const },
]

// ── Major MFM USA sister-ministry platforms ─────────────────────────────────
export const SISTER_MINISTRIES = [
  { label: 'MFM USA',                          href: 'https://mfmamerica.org',        description: 'The official platform of MFM branches across the United States.' },
  { label: 'MFM Mega Region 2',                href: 'https://mfmmegaregion2usa.org', description: 'MFM Mega Region 2 USA — coordinating MFM branches across the region.' },
  { label: 'MFM Americas Youth',               href: 'https://mfmym.org',             description: 'MFM Americas Youth Ministries — raising young people across the Americas.' },
  { label: 'MFM Mega Region 2 Youth Church',   href: 'https://mfmmegaregion2yc.org',  description: 'The Youth Church platform for MFM Mega Region 2 USA.' },
]

// ── Deliverance signup ───────────────────────────────────────────────────────
export const DELIVERANCE = {
  intro: 'If you are carrying a burden that will not lift — sickness, bondage, an oppression you cannot name — you do not have to carry it alone. Fill out the form below and one of our ministers will follow up with you.',
  formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfQl0kOXv0nh7wfdIsaAwPVh7zUBAI-57fYrYSN-1TrsODKHQ/viewform',
  // The on-page form posts straight into the Google Form above, so responses
  // still land in its linked sheet. IDs come from the form's own field data —
  // if a question is added or rebuilt in Google Forms, update these.
  formFields: {
    name:   'entry.160446061',
    mobile: 'entry.86043608',
    email:  'entry.2113979486',
    reason: 'entry.1020246183',
  },
  // Upcoming special deliverance program (shown above the signup form).
  // Set to null once the event has passed.
  upcoming: {
    label: 'Special Program',
    title: 'Last Deliverance Session for 2026',
    dates: 'November 27–29, 2026',
    sessions: [
      { day: 'Friday',   date: 'Nov. 27', time: '11:00 PM' },
      { day: 'Saturday', date: 'Nov. 28', time: '2:00 PM' },
      { day: 'Sunday',   date: 'Nov. 29', time: '10:00 AM' },
    ],
    scripture: 'If the Son therefore shall make you free, ye shall be free indeed.',
    scriptureRef: 'John 8:36 (KJV)',
    invitation: 'Come and receive freedom, restoration, and breakthrough before the year ends!',
  } as {
    label: string
    title: string
    dates: string
    sessions: { day: string; date: string; time: string }[]
    scripture: string
    scriptureRef: string
    invitation: string
  } | null,
  areas: ['Sickness and Health', 'Marriage and Family', 'Finances and Career', 'Spiritual Attack', 'Dreams', 'Addiction', 'Fear and Anxiety', 'Something Else'],
}

// ── Global Programs ─────────────────────────────────────────────────────────
// status 'coming-soon' shows a "Coming Soon" graphic in place of the image.
export type GlobalProgram = {
  id: string
  label: string
  name: string
  when: string
  venue?: string
  address?: string
  description: string
  status: 'coming-soon' | 'ongoing'
  startDate?: string
  link: string | null
  image: string | null
}

export const GLOBAL_PROGRAMS: GlobalProgram[] = [
  {
    id: 'pray-your-way-2027',
    label: 'Global Program · Coming Soon',
    name: 'Pray Your Way to 2027',
    when: 'Begins Thursday, December 24, 2026',
    description: 'As the year draws to a close, MFM branches all over the world will join together in prayer to close 2026 with thanksgiving and step into 2027 under the covering of God. Mark your calendar and get ready to pray your way into the new year with us.',
    status: 'coming-soon',
    startDate: 'Dec 24',
    link: null,
    image: null,
  },
  {
    id: 'command-the-year-2027',
    label: 'Global Program · Coming Soon',
    name: 'COMMAND THE YEAR 2027 WITH THE GENERAL OVERSEER!',
    when: 'Saturday, January 16 – Sunday, January 17, 2027.',
    venue: 'MFM Prayer City America',
    address: '10,000 Kleckley Drive, Houston, Texas, TX 77075, USA.',
    description: 'Begin the new year in the presence of God with the General Overseer of MFM worldwide. Join believers from MFM branches across America at Prayer City as we take charge of 2027 through prayer and the Word.',
    status: 'coming-soon',
    startDate: 'Jan 16',
    link: null,
    image: '/command-the-year-2027-flyer.png',
  },
]

export const HISTORY_TIMELINE = [
  {
    year: '1989',
    text: "Dr. D.K. Olukoya summons a prayer meeting in his living room. 24 brethren attend. The power of God descends and verifiable miracles begin.",
  },
  {
    year: 'Early 1990s',
    text: "Rapid growth compels moves to 60 Old Yaba Road, Yaba, Lagos, then to 13 Olasimbo Street, Onike — an abandoned slum transformed by God's power.",
  },
  {
    year: 'April 24, 1994',
    text: "The first official service of Mountain of Fire and Miracles Ministries is held. The name was revealed to DKO during prayer.",
  },
  {
    year: 'Global Expansion',
    text: "From London to America, Canada, Europe, the Caribbean, Africa, and Asia — MFM branches on every continent, one of the fastest-growing churches of this generation.",
  },
  {
    year: 'Today · Tampa, FL',
    text: "MFM Tampa Florida continues the mission under Pastor Kehinde Olajide, delivering souls and building an aggressive end-time army for the Lord.",
    highlight: true,
  },
]

export const MISSION_GOALS = [
  'To propagate the gospel of our Lord Jesus Christ all over the world.',
  'To bring together children of God who are lost in dead churches.',
  'To deliver those who have become slaves to Pastors, Prophets, and Apostles.',
  'To purify the Pentecostal dirtiness of this age.',
  'To build up prayer eagles.',
  'To train believers to receive the Holy Ghost baptism and fire as well as a daily walk and relationship with the Holy Spirit.',
  'To turn the joy of our enemies to sorrow — a deliverance ministry wherever MFM is established.',
  'To build up heaven-bound and aggressive Christians. The priority in MFM is for people to make heaven.',
  'To train believers in the art and science of spiritual warfare — an aggressive and victorious army for the Lord.',
  'To build an aggressive end-time army for the Lord.',
]

// ── Bookshop / Resources — MFM books available through the ministry ────────
export const BOOKSHOP = {
  intro: 'MFM books and prayer resources by Dr. D.K. Olukoya are available through the MFM Bookstand, and select titles can be purchased directly on Amazon.',
  books: [
    { title: 'Prayer Rain', author: 'Dr. D.K. Olukoya', price: 'Amazon', href: 'https://www.amazon.com/Prayer-Rain-Daniel-Olukoya-ebook/dp/B004UIGFJI/', cover: '/book-covers/prayer-rain.jpg' },
    { title: '101 Weapons of Spiritual Warfare', author: 'Dr. D.K. Olukoya', price: 'Amazon', href: 'https://www.amazon.com/101-Weapons-Spiritual-Warfare-Olukoya-ebook/dp/B00H8BPHMA/', cover: '/book-covers/101-weapons-spiritual-warfare.jpg' },
    { title: 'The Battle for Destiny', author: 'Dr. D.K. Olukoya', price: 'Amazon', href: 'https://www.amazon.com/Battle-Destiny-Dr-D-Olukoya/dp/9789201419/', cover: '/book-covers/battle-for-destiny.jpg' },
    { title: 'Deliverance from Spirit Husband and Spirit Wife', author: 'Dr. D.K. Olukoya', price: 'Amazon', href: 'https://www.amazon.com/Deliverance-Spirit-Husband-Wife-ebook/dp/B005DF6YSO/', cover: '/book-covers/deliverance-spirit-husband-spirit-wife.jpg' },
    { title: 'Prayers to Overcome the Battles of Life', author: 'Dr. D.K. Olukoya', price: 'Amazon', href: 'https://www.amazon.com/Prayers-overcome-battles-life-Olukoya/dp/9789201907/', cover: '/book-covers/prayers-to-overcome-battles-of-life.jpg' },
    { title: 'Deliverance Navigator', author: 'Dr. D.K. Olukoya', price: 'Amazon', href: 'https://www.amazon.com/Deliverance-Navigator-Dr-D-Olukoya-ebook/dp/B073H3565Z/', cover: '/book-covers/deliverance-navigator.jpg' },
    { title: 'Dream Pointer', author: 'Dr. D.K. Olukoya', price: 'Amazon', href: 'https://www.amazon.com/Dream-Pointer-Dr-D-Olukoya-ebook/dp/B06XRH413Z/', cover: '/book-covers/dream-pointer.jpg' },
    { title: 'Deliverance Through the Watches (Mega 12-in-1)', author: 'Dr. D.K. Olukoya', price: 'Amazon', href: 'https://www.amazon.com/Deliverance-Through-Watches-Mega-12-ebook/dp/B07K5JFK8B/', cover: '/book-covers/deliverance-through-the-watches.jpg' },
  ],
  amazonAuthorHref: 'https://www.amazon.com/stores/Dr-D-K-Olukoya/author/B00M6U2B4U?ref=sr_ntt_srch_lnk_1&qid=1785985292&sr=8-1&shoppingPortalEnabled=true&ccs_id=0380880b-228c-47ab-9d63-3f1c002d85c2',
}

export const NAV_LINKS = [
  { label: 'Home',        href: '/' },
  { label: 'About',       href: '/about' },
  { label: 'Pastor',      href: '/pastor' },
  { label: 'Ministries',  href: '/ministries' },
  { label: 'Services',    href: '/services' },
  { label: 'Deliverance', href: '/deliverance' },
  { label: 'Blog',        href: '/blog' },
  { label: 'Media',       href: '/media' },
  { label: 'Prayer Line', href: '/prayer-line' },
  { label: 'Contact',     href: '/contact' },
]

// ── Secondary footer links — kept out of the primary nav to avoid clutter ──
export const FOOTER_EXTRA_LINKS = [
  { label: 'Global Programs', href: '/global-programs' },
  { label: 'Bookshop',        href: '/bookshop' },
]

// ── Categorized navbar structure — groups render as hover dropdowns ──
export interface NavLink { label: string; href: string }
export interface NavGroup { label: string; children: NavLink[] }
export type NavEntry = NavLink | NavGroup

export const NAV_GROUPS: NavEntry[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    children: [
      { label: 'About Us',    href: '/about' },
      { label: 'Our Pastor',  href: '/pastor' },
    ],
  },
  { label: 'Ministries', href: '/ministries' },
  {
    label: 'Worship',
    children: [
      { label: 'Weekly Services',  href: '/services' },
      { label: 'Deliverance',      href: '/deliverance' },
      { label: 'Global Programs',  href: '/global-programs' },
    ],
  },
  { label: 'Blog', href: '/blog' },
  {
    label: 'Media',
    children: [
      { label: 'Media and Live', href: '/media' },
      { label: 'Photo Gallery',  href: '/gallery' },
    ],
  },
  {
    label: 'Connect',
    children: [
      { label: 'Prayer Line', href: '/prayer-line' },
      { label: 'Contact',     href: '/contact' },
      { label: 'Bookshop',    href: '/bookshop' },
    ],
  },
]

export interface MediaBlock {
  afterParagraph: number
  type: 'image' | 'video'
  src: string
  alt?: string
  caption?: string
}

export interface BlogPost {
  slug: string
  title: string
  category: string
  date: string
  excerpt: string
  body: string[]
  readTime: string
  coverImage: string | null
  mediaBlocks: MediaBlock[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'gods-unique-plan-for-your-life',
    title: 'God’s Unique Plan for Your Life: Finding Purpose, Hope and Direction in God',
    category: 'Spiritual Growth',
    date: 'August 20, 2026',
    excerpt: 'What will happen to me? Who will I marry? Will I succeed? These questions feel natural in uncertain seasons — but beneath every one of them is a reassuring truth: your life is not an accident, and God has a unique plan for it.',
    body: [
      'There are moments in life when we find ourselves asking difficult questions.',
      '**What will happen to me? Who will I marry? Will I succeed? What career should I choose? Will my dreams come true? What if I fail? What is God’s plan for my life?**',
      'These questions are natural, especially when the future feels uncertain.',
      'But beneath all our questions is a reassuring truth: **your life is not an accident. God sees you, knows you, and has a purpose for your life.**',
      'Psalm 139:16 reminds us that God saw us before we were born and that our days were already known to Him. This means that our lives are not simply a collection of random events. There is a divine intention behind them.',
      '## Be of Good Cheer',
      'Knowing that God has a plan does not mean that life will always be easy.',
      'Jesus acknowledged this in John 16:33: *“In the world you will have tribulation; but be of good cheer; I have overcome the world.”*',
      'Faith does not promise a life without challenges. Instead, it gives us confidence that we do not face those challenges alone.',
      'There may be seasons of uncertainty, disappointment, waiting, or failure. Yet we can remain hopeful because our circumstances do not have the final word.',
      '**God does.**',
      '## It’s About You',
      'God’s plan is personal.',
      'It is easy to compare our journey with someone else’s and wonder why their life seems to be moving faster. Someone else may appear to have the career, relationship, finances, opportunities, or success we desire.',
      'But your journey is uniquely yours.',
      'The presentation repeatedly brings the focus back to the individual: **“It’s about you.”** It reminds us to stop measuring our lives solely by external expectations and instead discover what God is doing within us.',
      '### Jesus, Your Firm Foundation',
      'A meaningful life needs a strong foundation.',
      'The presentation expresses this through the declaration:',
      '**“Jesus, you’re my firm foundation.”**',
      '1 Corinthians 15:10 reminds us that what we are is ultimately connected to the grace of God.',
      'When Christ becomes our foundation, our identity is no longer built entirely on achievements, possessions, relationships, status, or the opinions of others.',
      'We can build with confidence because our foundation is secure.',
      '### Grow Firm Roots',
      'A tree can only stand through the storms when its roots run deep.',
      'In the same way, our spiritual lives require deep roots.',
      'Hebrews 6:19 describes hope as *“an anchor of the soul”*—something firm and secure.',
      'Being rooted in God means developing a faith that can withstand changing circumstances. It means learning to trust God not only when everything makes sense, but also when it doesn’t.',
      '**Strong faith is not the absence of uncertainty. It is choosing to remain anchored despite it.**',
      '## Put Your Hope in God’s Word',
      'There will be seasons when you don’t know what comes next.',
      'During those seasons, hope becomes essential.',
      'Psalm 130:5 points us toward waiting for the Lord and placing our hope in His Word.',
      'God’s Word gives us something to hold onto when circumstances change. It reminds us that our present situation is not necessarily the conclusion of our story.',
      'You may not know **how** everything will work out.',
      'But you can choose to trust **Who** holds your future.',
      '## A Living Hope',
      'Hope is more than positive thinking.',
      'For a believer, hope is anchored in the faithfulness of God.',
      'Hebrews 10:23 encourages us to hold firmly to our profession of faith without wavering because God is faithful to His promises.',
      'This is the confidence of a living hope: even when circumstances are uncertain, God remains faithful.',
      'You may be waiting for an opportunity.',
      'You may be praying about your career.',
      'You may be trusting God for direction.',
      'You may be rebuilding after failure.',
      'Whatever season you are in, **do not let uncertainty convince you that your future has disappeared.**',
      '## You Have a Future',
      'Proverbs 23:18 offers a simple but powerful reminder: there is a future, and our hope will not be cut off.',
      'Your current chapter is not your entire story.',
      'A difficult season does not mean a defeated life.',
      'A delayed answer does not mean a denied future.',
      'A failure does not mean the end of your purpose.',
      'Sometimes God is doing work in us before He does work through us.',
      'That is why patience, faith, and trust matter.',
      '## God Has a Plan for You',
      'One of the most familiar promises in Scripture is found in Jeremiah 29:11:',
      '**God declares that He knows the plans He has for His people—plans for their welfare, hope, and a future.**',
      'This verse reminds us that God’s intentions are not rooted in destruction but in hope.',
      'His plan may not always look the way we imagined.',
      'It may not follow our preferred timeline.',
      'It may even take us through unexpected places.',
      'But God’s plan remains greater than the limited picture we can see today.',
      'The question, therefore, is not simply:',
      '**“What is going to happen to me?”**',
      'It is also:',
      '**“God, what are You doing in me, and how can I follow You?”**',
      '## Be Confident in What God Has Started',
      'Philippians 1:6 gives another reason for confidence: the God who began a good work in us is faithful to continue it.',
      'You may not feel finished.',
      'You may not have everything figured out.',
      'You may still be growing, learning, healing, questioning, and discovering your purpose.',
      'That’s okay.',
      'God is still working.',
      'Your journey does not have to be perfect for God to be present in it.',
      '## Five Prayers for God’s Unique Plan for Your Life',
      'The presentation closes with five prayer points that provide a practical response to everything explored throughout the message.',
      '### 1. The Prayer of Thanksgiving',
      'Thank God for where you are, where you have been, and where He is taking you.',
      'Thanksgiving shifts our attention from what we lack to the faithfulness of God.',
      '### 2. The Prayer of Forgiveness',
      'Ask God for forgiveness for the things that have taken you away from His will.',
      'Forgiveness allows us to release the weight of yesterday and move forward with a renewed heart.',
      '### 3. The Prayer for Your Foundation',
      'Ask God to establish your life on a firm spiritual foundation.',
      'Pray for a deeper relationship with Christ and the strength to remain rooted when life becomes difficult.',
      '### 4. The Prayer of Enquiry',
      'Ask God for wisdom and direction.',
      'Instead of making every decision based solely on fear, pressure, or what everyone else is doing, learn to ask:',
      '**“God, what is Your will for me?”**',
      '### 5. The Prayer of Faith',
      'Finally, pray for the faith to trust God’s plan—even when you cannot see the whole picture.',
      'Faith means moving forward with confidence in God rather than certainty about every detail.',
      '## Your Story Is Still Being Written',
      'You may not know exactly where your life is heading.',
      'You may have questions about your career, relationships, dreams, purpose, finances, or future.',
      'But you don’t need to have every answer today.',
      'What you need is a firm foundation, a living hope, and the faith to keep walking with God.',
      'Your story is still being written.',
      'And if God has begun a good work in you, you can trust Him with the chapters you haven’t seen yet.',
      '**Be of good cheer. Grow firm roots. Put your hope in His Word. Hold on to your faith.**',
      'Above all, remember:',
      '### God has a unique plan for your life.',
      'And you can trust Him with it.',
    ],
    readTime: '6 min read',
    coverImage: '/a6e259f47a4b3371c1f753aa26b582c7.jpg',
    mediaBlocks: [
      {
        afterParagraph: 10,
        type: 'image',
        src: '/blog-gods-unique-plan-good-cheer.png',
        alt: 'Be of Good Cheer — John 16:33',
        caption: 'John 16:33 — “Be of good cheer; I have overcome the world.”',
      },
    ],
  },
  {
    slug: 'power-of-prayer-and-fasting',
    title: 'The Power of Prayer and Fasting',
    category: 'Spiritual Growth',
    date: 'May 25, 2025',
    excerpt: 'Have you ever prayed until your knees ached and your voice gave out — and still nothing changed? The answer may not be more prayer. It may be the one spiritual weapon you have not yet combined with it.',
    body: [
      'Have you ever found yourself on your knees, tears streaming down your face, crying out to God — and feeling like your prayers were hitting the ceiling? Like something invisible was blocking your words from reaching heaven? You are not alone. Many believers have been in that place — faithful, consistent, desperate — and yet the breakthrough never seemed to come. The problem was not their faith. The problem was the weapon they were not yet using.',
      'Prayer and fasting is one of the oldest and most powerful spiritual disciplines recorded in the Bible. From Moses who fasted forty days on Mount Sinai as he received the law, to Daniel who fasted for twenty-one days until the angel broke through the warfare and delivered God\'s answer, to Esther who called an entire nation to fast before she walked into the king\'s court and saved her people — the pattern is unmistakable. When the situation is impossible, when the enemy is strong, when ordinary prayer seems insufficient — God\'s answer has always been: fast.',
      'There is a reason why fasting works in ways that prayer alone sometimes does not. When you deny your physical body — its cravings, its comforts, its constant demands — something shifts in the spiritual realm. The noise of the world grows quieter. The voice of God becomes clearer. Your spirit, no longer competing with the appetite of the flesh, rises to a new level of sensitivity and authority. Fasting is not about punishing yourself. It is about positioning yourself.',
      '"Howbeit this kind goeth not out but by prayer and fasting." (Matthew 17:21). Jesus said those words after His disciples had tried and failed to cast out a demon that had tormented a child from birth. They had prayed. They had commanded. And yet the child remained bound. Jesus did not rebuke their faith — He identified the weapon they were missing. There are situations in your life — in your family, in your health, in your finances, in your destiny — that will not respond to casual prayer. They require the combined force of prayer and fasting.',
      'Think of someone you know who has struggled with the same problem for years. Maybe it is you. A sickness that refuses to leave. A marriage that seems cursed. A child who has strayed so far it feels irreversible. A financial ceiling that cannot be broken no matter how hard you work. These are not random misfortunes — they are often the result of spiritual strongholds, ancestral ties, or demonic assignments operating in your bloodline for generations. The good news is that those strongholds are not stronger than a fasted believer who prays in the name of Jesus.',
      'At MFM Tampa Florida, fasting is not a once-a-year spiritual exercise — it is a lifestyle. Our members participate in monthly corporate fasts, personal fasts, and special targeted fasting programs for specific breakthroughs. We have witnessed marriages on the verge of collapse be completely restored. We have seen medical reports reversed. We have seen children lost in addiction return home weeping and surrendered. None of these testimonies came from passive, comfortable religion. They came from men and women who decided that their situation was worth fighting for — on their knees, with empty stomachs, and full hearts.',
      'If you have been waiting for a sign to start, this is it. You do not need a special title or a theological degree to fast. You need a willing heart and a desperate hunger for God that surpasses your hunger for food. Start small — skip one meal and dedicate that time to prayer. Then build from there. Let the discipline grow, and watch how God begins to move in ways that will leave you breathless. The breakthrough you have been waiting for may be just one fast away.',
    ],
    readTime: '8 min read',
    coverImage: '/blog-prayer-and-fasting.jpg',
    mediaBlocks: [],
  },
  {
    slug: 'deliverance-what-it-means',
    title: 'Deliverance: What It Means and Why It Matters',
    category: 'Deliverance',
    date: 'May 10, 2025',
    excerpt: 'You have tried harder. You have confessed more. You have repeated the same prayer a hundred times. And yet the same patterns return. There is a name for what you are dealing with — and there is a solution more powerful than willpower.',
    body: [
      'There is a particular kind of pain that is very difficult to explain to someone who has not felt it. It is the pain of knowing exactly what you should do — and being unable to do it. You know you should forgive, but the bitterness rises every time. You know you should be free from that habit, but the pull is overwhelming. You know God has a plan for your life, but every time you take a step forward, something drags you two steps back. You have prayed. You have confessed. You have tried harder. And yet the cycle continues. If this sounds familiar, this article is for you.',
      'The word "deliverance" is one of the most misunderstood in the Christian vocabulary. Many people associate it with dramatic scenes — screaming, falling, violent manifestations. And while deliverance can sometimes be intense, at its core it is simply this: freedom. It is the removal of every spiritual, emotional, or demonic weight that is preventing you from walking fully in your God-given identity and destiny. Jesus did not come to make you a better version of your bound self. He came to set you completely free.',
      'In Luke 4:18, Jesus stood in the synagogue and read from the scroll of Isaiah: "The Spirit of the Lord is upon me, because he hath anointed me to preach the gospel to the poor; he hath sent me to heal the brokenhearted, to preach deliverance to the captives, and recovering of sight to the blind, to set at liberty them that are bruised." This was not a metaphor. This was His mission statement. If Jesus came to preach deliverance to the captives, it means there are captives who need deliverance — even among those who call themselves His children.',
      'Bondage does not always look like addiction or obvious sin. Sometimes it looks like persistent failure in a specific area of life — every business you start collapses, every relationship you enter ends in heartbreak, every opportunity slips through your fingers. Sometimes it looks like unexplained sickness that medicine cannot diagnose. Sometimes it looks like depression or deep torment that lifts briefly but always returns. These patterns often have spiritual roots — generational curses, ancestral covenants, ungodly soul ties — that need to be broken through targeted, scripture-based deliverance.',
      'One of the greatest lies the enemy has planted in the Church is shame. The lie that says: "If you were truly spiritual, you would not need deliverance. Only weak Christians struggle like this." But look at how many mighty men and women in the Bible needed a direct intervention from God to break free from something that had them bound. Do not let shame keep you from the freedom that Christ already purchased at Calvary. The cross was not just for forgiveness — it was for total liberation.',
      'At MFM Tampa Florida, deliverance is not a side ministry — it is central to who we are. Every Friday night, our doors are open for deliverance services where believers receive targeted, scripture-based, prayer-backed freedom in the name of Jesus. Our ministers are trained and anointed to address the roots of bondage — not just the symptoms. We have seen people walk in carrying burdens they had carried for twenty, thirty, forty years — and walk out with a lightness in their step they had never known as adults.',
      'If you are struggling with patterns that will not break, we want you to know: there is nothing wrong with coming for help. There is nothing wrong with saying, "I need more than I currently have." That humility is not weakness — it is wisdom. Come to MFM Tampa Florida this Friday night. Come as you are, with the full weight of what you have been carrying. You may leave with the testimony that changes the rest of your life.',
    ],
    readTime: '8 min read',
    coverImage: '/blog-deliverance.jpg',
    mediaBlocks: [],
  },
  {
    slug: 'prayer-city-experience',
    title: 'The MFM Prayer City Experience',
    category: 'Events',
    date: 'April 28, 2025',
    excerpt: 'Thousands have made the journey to MFM Prayer City in Houston, Texas, carrying things they had carried for decades. Few leave the same. Here is what to expect when you decide to go.',
    body: [
      'The first time you pull into the grounds of MFM Prayer City in Houston, Texas, something shifts. It is not dramatic at first — just a feeling. Like the air is different. Like the atmosphere itself has been saturated with something you cannot name but can unmistakably feel. You have driven for hours, perhaps, or flown in from another state. Your body is tired. But something in your spirit begins to wake up the moment you arrive, as though it recognizes what is coming.',
      'MFM Prayer City is located at 10000 Kleckly Dr, Houston, Texas — one of the most powerful spiritual grounds in North America. Every weekend, believers from across the United States, and some from other countries, converge on this ground for a program that runs from Friday evening through Sunday morning. They come from different backgrounds, different states, different levels of faith. But they all arrive with one thing in common: a need that has not been met anywhere else. A need that has brought them to their knees before a God they believe can do what nothing else has done.',
      'The sessions themselves are unlike anything most believers have experienced in their home churches. The worship is deep and sustained — not a quick three songs before a sermon, but extended, Spirit-led worship that softens the heart and opens the atmosphere for God to move. The prayer is intense and targeted, led by anointed ministers trained in the full gospel of deliverance and healing. The Word is preached without apology — not to make you comfortable, but to make you free. There are moments in these sessions when the entire congregation is on its face, crying out to God in a way that feels ancient, necessary, and undeniably real.',
      'People come to Prayer City carrying things they have never told anyone. Marriages on the verge of collapse. Medical diagnoses that have stolen all hope. Children who have broken their parents\' hearts into pieces. Financial disasters that have left families in ruins. Addictions that have cost people everything. And in that atmosphere — prayer, the Word, the Spirit — something begins to happen. The things they came carrying begin to lift. Not always instantly. Sometimes it takes the whole weekend. But by Sunday morning, something has changed.',
      'The testimonies that emerge from Prayer City are staggering in their number and detail. Tumors detected on scans that disappeared entirely on subsequent imaging. Marriages that were days from divorce court now restored and thriving. Individuals who arrived suicidal and left with a reason to live. These are not exaggerations — they are documented testimonies from real people who drove or flew to Houston not knowing if anything would happen, and encountered a God who showed up for them in the most personal and specific ways.',
      'If you have never attended a Prayer City program, understand this: it is not just an event — it is an encounter. You will not simply hear about God; you will meet Him. Many who attend once return again and again, not because of a schedule or a program, but because they have tasted something at Prayer City that they cannot find elsewhere: the tangible, undeniable presence of the living God moving among His people.',
      'MFM Tampa Florida regularly organizes group trips to Prayer City. If you would like to join our next trip, or simply want more information about upcoming programs, please reach out to us. Do not let another season pass while the very breakthrough you need is available to you. Pack your bag. Make the journey. God is already there, waiting.',
    ],
    readTime: '8 min read',
    coverImage: '/blog-prayer-city-experience.jpg',
    mediaBlocks: [],
  },
  {
    slug: 'end-times-are-you-ready',
    title: 'End Times: Are You Ready?',
    category: 'Prophecy',
    date: 'April 15, 2025',
    excerpt: 'The news headlines read like the pages of Revelation. Something is building in the earth — and Jesus told us to watch for it. The signs are multiplying daily. Are you ready for what is coming?',
    body: [
      'Turn on the news on any given day and you will be confronted with a world that seems to be accelerating toward something. Wars breaking out in multiple regions simultaneously. Natural disasters at a frequency and scale that was unthinkable a generation ago. Political instability. Economic uncertainty. A moral landscape that has shifted so dramatically in such a short time that many older believers genuinely cannot recognize the world they are now living in. There is a deep, collective unease — a sense that something is coming, even among people who do not believe in God. What does the Bible say about this moment?',
      '"Now learn a parable of the fig tree; When his branch is yet tender, and putteth forth leaves, ye know that summer is nigh." (Matthew 24:32). The Lord Jesus Himself told His disciples — and by extension, us — to watch for the signs of His return. He did not leave us in the dark. He gave us a detailed description of what the world would look like in the season of His coming. And as you read Matthew 24, as you read Daniel, as you read Revelation — it becomes impossible not to notice how precisely the world of today matches the descriptions given two thousand years ago.',
      'Wars and rumors of wars. Pestilences — the world has just lived through a global pandemic that shut down civilization and killed millions. Earthquakes in diverse places. The love of many growing cold. The rise of false prophets. The normalization of what God calls abomination. The persecution of believers. The falling away from faith — what the Bible calls the great apostasy — happening in real time, as churches empty and Christian values are increasingly treated as social liabilities. These are not distant prophecies. They are the daily news cycle.',
      'But here is what separates the believer from the fearful: we were told this was coming. God did not allow these events to blindside His people. He gave us a map. He told us that when we see these things begin to happen, we are to "look up, and lift up your heads; for your redemption draweth nigh." (Luke 21:28). The end times are not a message of doom for the child of God — they are a message of imminent reunion. Our King is coming back. And those who are ready have every reason to look forward with hope rather than backward with fear.',
      'But — and this is critical — the question is not whether Jesus is coming. The question is whether you will be ready when He comes. "Watch therefore: for ye know not what hour your Lord doth come." (Matthew 24:42). Readiness is not passive. You do not simply wait for Jesus by sitting still. Readiness means a life of holiness — free from the stains the world tries to smear on your identity. It means an active prayer life that keeps your spirit sharp and attuned to God\'s voice. It means souls brought into the kingdom — because how will your family, your colleagues, your neighbors be ready if no one tells them?',
      'At MFM Tampa Florida, we preach an end-time message designed not to frighten people into religion, but to awaken people to reality. The reality that this life is brief and the next is eternal. The reality that what you do with the time remaining in this age matters more than anything else you could possibly pursue. If you are not yet saved, today — this very moment — is your opportunity. The Bible does not promise you tomorrow.',
      'We do not know the day or the hour. But we know it is close. The signs are everywhere. Do not let busyness, distraction, or the comfort of a settled life cause you to sleep through one of the most significant moments in all of human history. Wake up. Look up. Get ready. And if you need help getting ready, MFM Tampa Florida is here — a community of believers who take the return of Jesus not as a theory, but as the most certain event on the horizon.',
    ],
    readTime: '8 min read',
    coverImage: '/blog-end-times.jpg',
    mediaBlocks: [],
  },
  {
    slug: 'holiness-the-standard-of-heaven',
    title: 'Holiness: The Standard of Heaven',
    category: 'Spiritual Growth',
    date: 'March 30, 2025',
    excerpt: 'Holiness is not a list of rules. It is not a performance for Sunday morning. It is the most powerful spiritual protection available to a believer — and it begins not with what you do, but with who you let God make you.',
    body: [
      'Most people who grew up in the church have a complicated relationship with the word "holiness." For many, it conjures images of rigid, joyless religion — a list of dos and don\'ts that nobody could fully keep, a standard that existed mainly to make you feel like a failure. They were taught that holiness was about outward conformity: what you wore, what music you listened to, which places you avoided. And while those things have their place, they completely missed the heart of what God means when He calls His people to be holy. True holiness is not a performance. It is a transformation.',
      '"Follow peace with all men, and holiness, without which no man shall see the Lord." (Hebrews 12:14). Those are not gentle, optional words. "Without which no man shall see the Lord." Holiness is not a spiritual bonus for high achievers. It is the entrance requirement for the presence of God. And yet, rather than terrifying us, that verse should give us profound hope — because the God who requires holiness is the same God who offers to produce it in us. He does not set the standard and leave us to reach it alone. He sets the standard and then moves into us to meet it Himself.',
      'Dr. D.K. Olukoya, the General Overseer of MFM Worldwide, often declares that "holiness within and without is the greatest spiritual insecticide." That statement is not merely poetic — it is a revelation. In the natural world, insects are pests: they carry disease, they corrupt, they feed on what is decaying. In the spiritual realm, demonic forces operate the same way — they are drawn to corruption, they feed on spiritual filth, and they are always looking for open doors. Holiness closes those doors. A holy life is a protected life. The enemy cannot find his way in.',
      'Think about the areas of your life where you have given the enemy the most room. If you are honest, you will find that those areas involve some form of spiritual compromise. The entertainment you allow yourself to consume. The conversations you permit in your space. The relationships that pull you in a direction you know is wrong. The thoughts you entertain in private, when no one is watching. The secret struggles that shame keeps hidden. These are not just personal weaknesses — they are open gates. And as long as those gates remain open, the enemy will keep walking through them.',
      'But holiness is not only defensive — it is also deeply intimate. When you pursue holiness, you are not just protecting yourself from the enemy; you are drawing closer to God. The closer you come to Him, the more His character becomes yours. You begin to love what He loves, hate what He hates, grieve what He grieves. Your prayer life deepens because you are no longer approaching God as a stranger. Your worship becomes genuine because you are no longer living a double life. Your peace becomes unshakeable because there is nothing in the shadows of your heart that the enemy can use to torment you.',
      'Holiness is also the most countercultural choice a believer can make in this generation. The world is racing in the opposite direction — toward more permissiveness, more tolerance of what God calls sin, more blurring of every moral line. To live a holy life today will cost you something. It may cost you certain friendships, certain entertainment, certain pleasures the world cannot understand why you would give up. But the cost of holiness is infinitely smaller than the cost of compromise. Ask anyone who has spent years living in the middle — neither fully in the world nor fully surrendered to God — and they will tell you: it is the loneliest, most miserable place to be.',
      'Begin today. Not with a rigid set of rules, but with a conversation with the Holy Spirit. Ask Him to show you the areas of your life that need to be surrendered. Ask Him for the grace to let them go. Ask Him to fill every empty space with His presence. Holiness is not achieved overnight — it is a daily journey, a daily choice, a daily surrender. But every step you take toward holiness is a step toward the God who loved you enough to die for you, and who desires nothing more than to see you fully free, fully His, and fully alive.',
    ],
    readTime: '8 min read',
    coverImage: '/blog-holiness.jpg',
    mediaBlocks: [],
  },
  {
    slug: 'building-an-aggressive-prayer-life',
    title: 'Building an Aggressive Prayer Life',
    category: 'Prayer',
    date: 'March 12, 2025',
    excerpt: 'Passive prayer produces passive results. If you have been praying the same gentle, routine prayers and seeing little change, something needs to shift — and this article will show you exactly how to start.',
    body: [
      'There is a version of prayer that most of us grew up with — quiet, polite, orderly. You bow your head, you say your words, you say amen, and you hope for the best. There is nothing wrong with reverence. But if that is the only mode of prayer you have, you are bringing a whisper to a war. The Bible never describes prayer as a polite religious exercise. It describes it as warfare. It describes it as wrestling. It describes it as the mechanism by which the kingdom of God is advanced on earth and by which the plans of the enemy are torn down. That kind of prayer is not quiet. That kind of prayer is aggressive.',
      '"The effectual fervent prayer of a righteous man availeth much." (James 5:16). Every word in that verse matters. Effectual — it works. Fervent — it burns with intensity and passion. Righteous — it comes from a life that is in right standing with God. It does not say the long prayer, or the theological prayer, or the eloquent prayer. It says the fervent prayer. The prayer that is hot. The prayer that means what it says. The prayer that will not stop until something moves. That is the prayer that avails much.',
      'MFM was born in prayer. In 1989, Dr. D.K. Olukoya gathered a small group of believers in his living room — not with a grand ministry plan or a large budget, but with a commitment to pray with an intensity that most churches were not willing to sustain. Out of that first prayer meeting emerged a ministry that today spans over 150 countries, with documented miracles that defy medical and scientific explanation. The foundation of all of it was not strategy, not talent, not funding — it was aggressive, persistent, faith-filled prayer. That DNA is in everything MFM does, including MFM Tampa Florida.',
      'Building an aggressive prayer life begins with understanding what prayer actually is. It is not a religious duty to be checked off a list. It is communication with the Almighty God who holds every atom of the universe in place, and who has invited you — by the blood of Jesus — into His throne room. When you understand that, prayer stops being a chore and becomes a privilege. You stop watching the clock because you are in the presence of Someone who loves you completely and has the power to change everything about your situation.',
      'Practically, here is how to begin. First: set a prayer time and protect it ferociously. The enemy will fill every minute of your day if you do not deliberately carve out time for God. Second: use prayer points — specific, targeted petitions rather than vague generalities. "Lord bless me" is a prayer. "Every power assigned to frustrate my destiny this season, be paralyzed now in the name of Jesus" — that is a prayer point. Be specific. Be direct. Third: pray in the Spirit. Allow the Holy Spirit to pray through you when your natural words run out, when you do not know what to pray, when the situation is too deep for language. Let Him intercede through you.',
      'Many believers carry the same testimony: they started taking their prayer life seriously, and within weeks, things began to shift. Not always in the ways they expected. Sometimes the breakthrough came first in their own heart — a peace that replaced anxiety, a clarity that replaced confusion, a boldness that replaced fear. Sometimes it was external — a door shut for years suddenly opened, a relationship broken for a decade began to heal, a sickness that had defied treatment began to respond. God is not slow. He is waiting for His people to show up with the kind of prayer that means business.',
      'At MFM Tampa Florida, we offer multiple prayer opportunities every week. Our morning prayer line runs from 6:00–7:00 AM EST, Monday through Friday — join by phone and spend the first hour of your day in the presence of God before the world can get to you. Our Friday night revival services, deliverance nights, and crossover programs are all built on extended, aggressive, corporate prayer. There is something that happens when people pray together — with one voice, one focus, one desperate hunger for God — that releases an authority solitary prayer alone cannot match. Come and join us. Let your prayer life be transformed. And watch what God does with a person who simply refuses to stop.',
    ],
    readTime: '8 min read',
    coverImage: '/blog-aggressive-prayer-life.jpg',
    mediaBlocks: [],
  },
]

// ── Event Gallery ────────────────────────────────────────────────────────
// Each event is an album on /gallery. Drop photos in /public/gallery/<slug>/
// and list them in `photos` — the page handles layout, captions and the
// lightbox. An event with no photos shows "coming soon" tiles instead.
export interface GalleryPhoto {
  src: string
  caption?: string
  /** Optional chapter of the event (e.g. "Worship") — albums with moments get filter chips */
  moment?: string
}

export interface GalleryEvent {
  slug: string
  label: string
  title: string
  tagline: string
  date: string
  venue: string
  summary: string[]
  facts: { label: string; value: string }[]
  /** Order of the filter chips; only used when photos carry a `moment` */
  moments?: string[]
  photos: GalleryPhoto[]
}

export const GALLERY_EVENTS: GalleryEvent[] = [
  {
    slug: 'crusade',
    label: 'The Crusade',
    title: 'The Great Florida Deliverance Crusade',
    tagline: 'Expect. Receive. Testify.',
    date: 'Sunday, September 20, 2026',
    venue: 'Yuengling Center — USF, Tampa, FL',
    summary: [
      'Believers from across Tampa and beyond filled the Yuengling Center for an evening of aggressive worship, fervent prayer, and the ministration of the Word by Dr Daniel Olukoya, General Overseer of Mountain of Fire and Miracles Ministries Worldwide.',
      'Chains were broken, bodies were touched, and destinies were restored. These are the moments we captured of a night Florida will not forget.',
    ],
    facts: [
      { label: 'Minister', value: 'Dr Daniel Olukoya' },
      { label: 'Hosts',    value: 'Pst Kehinde Olajide · Pst Olumide Oni' },
      { label: 'Hashtag',  value: '#FloridaDeliveranceCrusade' },
    ],
    moments: ['Worship', 'The Word', 'Prayer', 'Testimonies', 'Fellowship'],
    photos: [
      { src: '/gallery/crusade/welcome-sign.jpg', moment: 'Fellowship', caption: 'A warm welcome at the doors of the Yuengling Center' },
      { src: '/gallery/crusade/dr-olukoya-preaching.jpg', moment: 'The Word', caption: 'Dr Daniel Olukoya ministers the Word' },
      { src: '/gallery/crusade/hands-stretched.jpg', moment: 'Prayer', caption: 'Hands stretched out in faith across the arena' },
      { src: '/gallery/crusade/banner-dance.jpg', moment: 'Worship', caption: 'Dancing before the Lord with the golden banner' },
      { src: '/gallery/crusade/choir-sings.jpg', moment: 'Worship', caption: 'The choir lifts its voice in praise' },
      { src: '/gallery/crusade/altar-prayer.jpg', moment: 'Prayer', caption: 'Believers on their knees at the altar' },
      { src: '/gallery/crusade/victory-dance.jpg', moment: 'Testimonies', caption: 'A victory dance after a testimony of deliverance' },
      { src: '/gallery/crusade/pastors-in-worship.jpg', moment: 'Worship', caption: 'Pastors leading the congregation in praise' },
      { src: '/gallery/crusade/praying-hands-bw.jpg', moment: 'Prayer', caption: 'Lost in prayer' },
      { src: '/gallery/crusade/joyful-praise.jpg', moment: 'Worship', caption: 'Joy unspeakable' },
      { src: '/gallery/crusade/pastors-gather.jpg', moment: 'Fellowship', caption: 'Pastors from across the region, gathered as one' },
      { src: '/gallery/crusade/tears-of-release-bw.jpg', moment: 'Prayer', caption: 'Tears of release' },
      { src: '/gallery/crusade/arms-lifted.jpg', moment: 'Worship', caption: 'Arms lifted high in thanksgiving' },
      { src: '/gallery/crusade/worship-leader.jpg', moment: 'Worship', caption: 'Leading the house into worship' },
      { src: '/gallery/crusade/banner-dance-stage.jpg', moment: 'Worship', caption: 'Praise in motion before the stage' },
      { src: '/gallery/crusade/choir-procession.jpg', moment: 'Worship', caption: 'The choir moves down to the floor in celebration' },
      { src: '/gallery/crusade/choir-bw.jpg', moment: 'Worship', caption: 'Choir ministration' },
      { src: '/gallery/crusade/band.jpg', moment: 'Worship', caption: 'The band carrying the sound of worship' },
      { src: '/gallery/crusade/ministering-in-song.jpg', moment: 'Worship', caption: 'Ministering in song from the pulpit' },
      { src: '/gallery/crusade/worship-leader-wide.jpg', moment: 'Worship', caption: 'A voice raised to heaven' },
      { src: '/gallery/crusade/clapping-in-praise.jpg', moment: 'Worship', caption: 'Clapping in praise' },
      { src: '/gallery/crusade/eyes-closed-worship.jpg', moment: 'Worship', caption: 'Eyes closed, heart open' },
      { src: '/gallery/crusade/standing-in-praise.jpg', moment: 'Worship', caption: 'On their feet in praise' },
      { src: '/gallery/crusade/elder-praise.jpg', moment: 'Worship', caption: 'Praise from a grateful heart' },
      { src: '/gallery/crusade/hands-raised.jpg', moment: 'Worship', caption: 'Hands raised in surrender' },
      { src: '/gallery/crusade/hand-lifted.jpg', moment: 'Worship', caption: 'A hand lifted in the crowd' },
      { src: '/gallery/crusade/raised-hand.jpg', moment: 'Worship', caption: 'Reaching toward heaven' },
      { src: '/gallery/crusade/the-word.jpg', moment: 'The Word', caption: 'The congregation stands for the Word' },
      { src: '/gallery/crusade/call-to-the-altar.jpg', moment: 'The Word', caption: 'A call that stirred the whole arena' },
      { src: '/gallery/crusade/listening.jpg', moment: 'The Word', caption: 'Hearts attentive to the message' },
      { src: '/gallery/crusade/reflection.jpg', moment: 'The Word', caption: 'Taking the Word to heart' },
      { src: '/gallery/crusade/taking-notes.jpg', moment: 'The Word', caption: 'Writing down what God is saying' },
      { src: '/gallery/crusade/sermon-notes-bw.jpg', moment: 'The Word', caption: 'Sermon notes on deliverance' },
      { src: '/gallery/crusade/intercession-bw.jpg', moment: 'Prayer', caption: 'Standing in the gap' },
      { src: '/gallery/crusade/interceding-together.jpg', moment: 'Prayer', caption: 'Interceding together' },
      { src: '/gallery/crusade/surrender.jpg', moment: 'Prayer', caption: 'Total surrender' },
      { src: '/gallery/crusade/open-hands.jpg', moment: 'Prayer', caption: 'Open hands, ready to receive' },
      { src: '/gallery/crusade/ready-to-serve.jpg', moment: 'Prayer', caption: 'Ready to serve' },
      { src: '/gallery/crusade/testimony-line.jpg', moment: 'Testimonies', caption: 'Lining up to share what God has done' },
      { src: '/gallery/crusade/testimony.jpg', moment: 'Testimonies', caption: "A testimony of God's faithfulness" },
      { src: '/gallery/crusade/elder-testifies.jpg', moment: 'Testimonies', caption: 'An elder gives glory to God' },
      { src: '/gallery/crusade/elder-testimony.jpg', moment: 'Testimonies', caption: 'Every testimony a seed of faith' },
      { src: '/gallery/crusade/fellowship.jpg', moment: 'Fellowship', caption: 'Strangers became family' },
      { src: '/gallery/crusade/pastors-greet.jpg', moment: 'Fellowship', caption: 'Warm greetings among ministers' },
      { src: '/gallery/crusade/joyful-reunion.jpg', moment: 'Fellowship', caption: 'Laughter and fellowship' },
      { src: '/gallery/crusade/pastor-in-white.jpg', moment: 'Fellowship', caption: 'Ready to serve the crusade' },
      { src: '/gallery/crusade/the-yuengling-center-at-usf-ready-for-the-crusad.jpg', moment: 'Fellowship', caption: 'The Yuengling Center at USF, ready for the crusade' },
      { src: '/gallery/crusade/guests-take-their-places-on-the-arena-floor.jpg', moment: 'Fellowship', caption: 'Guests take their places on the arena floor' },
      { src: '/gallery/crusade/a-radiant-smile-in-the-crowd.jpg', moment: 'Fellowship', caption: 'A radiant smile in the crowd' },
      { src: '/gallery/crusade/standing-tall-for-the-opening-of-the-service.jpg', moment: 'Fellowship', caption: 'Standing tall for the opening of the service' },
      { src: '/gallery/crusade/a-minister-among-the-crowd.jpg', moment: 'Fellowship', caption: 'A minister among the crowd' },
      { src: '/gallery/crusade/ministers-standing-in-worship.jpg', moment: 'Worship', caption: 'Ministers standing in worship' },
      { src: '/gallery/crusade/the-choir-in-burgundy-rows-deep-on-the-arena-flo.jpg', moment: 'Worship', caption: 'The choir in burgundy, rows deep on the arena floor' },
      { src: '/gallery/crusade/the-choir-stands-in-worship.jpg', moment: 'Worship', caption: 'The choir stands in worship' },
      { src: '/gallery/crusade/the-whole-arena-on-its-feet.jpg', moment: 'Worship', caption: 'The whole arena on its feet' },
      { src: '/gallery/crusade/rejoicing-with-the-choir.jpg', moment: 'Worship', caption: 'Rejoicing with the choir' },
      { src: '/gallery/crusade/a-hand-lifted-high-in-praise.jpg', moment: 'Worship', caption: 'A hand lifted high in praise' },
      { src: '/gallery/crusade/the-choir-ministers-from-the-stage.jpg', moment: 'Worship', caption: 'The choir ministers from the stage' },
      { src: '/gallery/crusade/ministering-from-the-lectern.jpg', moment: 'The Word', caption: 'Ministering from the lectern' },
    ],
  },
  {
    slug: 'church-dedication',
    label: 'Church Dedication',
    title: 'Church Property Dedication Service',
    tagline: 'Arise, Shine; For Thy Light Is Come',
    date: 'Saturday, September 19, 2026',
    venue: 'MFM Tampa Florida Regional Headquarters',
    summary: [
      'On the eve of the Great Florida Deliverance Crusade, the MFM Tampa Florida family gathered with thanksgiving to dedicate our new church building to the service of Almighty God and the advancement of His Kingdom.',
      'The ribbon was cut, the plaque unveiled, and the house was committed to the Lord by Dr D.K. Olukoya, General Overseer of MFM Worldwide. "Arise, shine; for thy light is come" (Isaiah 60:1). Relive the worship, the prayers and the joy of that day.',
    ],
    facts: [
      { label: 'Dedicated by', value: 'Dr D.K. Olukoya, General Overseer, MFM Worldwide' },
      { label: 'Host Pastor',  value: 'Pastor Kehinde Julius Olajide' },
      { label: 'Theme',        value: 'Isaiah 60:1' },
    ],
    moments: ['The Dedication', 'Worship', 'Prayer', 'Ministrations', 'Fellowship'],
    photos: [
      { src: '/gallery/church-dedication/dedication-plaque.jpg', moment: 'The Dedication', caption: "The dedication plaque, To the glory of God" },
      { src: '/gallery/church-dedication/ribbon-at-the-doors.jpg', moment: 'The Dedication', caption: "Red ribbon across the doors, ready to be cut" },
      { src: '/gallery/church-dedication/general-overseer-arrives.jpg', moment: 'The Dedication', caption: "Dr D.K. Olukoya steps through the doors" },
      { src: '/gallery/church-dedication/unveiling-the-plaque.jpg', moment: 'The Dedication', caption: "Unveiling the dedication plaque" },
      { src: '/gallery/church-dedication/choir-ministers.jpg', moment: 'Worship', caption: "The choir ministers in song" },
      { src: '/gallery/church-dedication/church-building.jpg', moment: 'The Dedication', caption: "MFM Tampa Florida Regional Headquarters" },
      { src: '/gallery/church-dedication/choir-rejoices.jpg', moment: 'Worship', caption: "Rejoicing in the house of the Lord" },
      { src: '/gallery/church-dedication/golden-scissors.jpg', moment: 'The Dedication', caption: "The golden scissors for the ribbon cutting" },
      { src: '/gallery/church-dedication/hands-to-heaven.jpg', moment: 'Prayer', caption: "Hands lifted to heaven" },
      { src: '/gallery/church-dedication/generations-together.jpg', moment: 'Fellowship', caption: "Generations together in the house of God" },
      { src: '/gallery/church-dedication/host-pastor-and-wife.jpg', moment: 'Ministrations', caption: "Pastor Kehinde Julius Olajide and his wife at the pulpit" },
      { src: '/gallery/church-dedication/joyful-embrace.jpg', moment: 'Fellowship', caption: "A joyful embrace" },
      { src: '/gallery/church-dedication/guest-at-the-ribbon.jpg', moment: 'The Dedication', caption: "A guest pauses at the ribboned doors" },
      { src: '/gallery/church-dedication/gathering-under-the-tent.jpg', moment: 'The Dedication', caption: "Guests gather under the tent outside" },
      { src: '/gallery/church-dedication/prayer-under-the-tent.jpg', moment: 'The Dedication', caption: "Prayer before the doors were opened" },
      { src: '/gallery/church-dedication/prayer-of-dedication.jpg', moment: 'The Dedication', caption: "A prayer of dedication" },
      { src: '/gallery/church-dedication/dedicating-the-house.jpg', moment: 'The Dedication', caption: "Committing the house to the Lord" },
      { src: '/gallery/church-dedication/sanctuary-prepared.jpg', moment: 'The Dedication', caption: "The sanctuary, prepared for worship" },
      { src: '/gallery/church-dedication/pastors-office.jpg', moment: 'The Dedication', caption: "The welcome area" },
      { src: '/gallery/church-dedication/choir-sings.jpg', moment: 'Worship', caption: "Voices raised together" },
      { src: '/gallery/church-dedication/choir-in-praise.jpg', moment: 'Worship', caption: "Praise from the choir stand" },
      { src: '/gallery/church-dedication/choir-lifts-voices.jpg', moment: 'Worship', caption: "Lifting voices in worship" },
      { src: '/gallery/church-dedication/choir-worships.jpg', moment: 'Worship', caption: "Worship in lavender" },
      { src: '/gallery/church-dedication/choir-singer.jpg', moment: 'Worship', caption: "Lost in song" },
      { src: '/gallery/church-dedication/choir-director.jpg', moment: 'Worship', caption: "The choir director leads with joy" },
      { src: '/gallery/church-dedication/choir-director-praise.jpg', moment: 'Worship', caption: "Leading the choir with all his heart" },
      { src: '/gallery/church-dedication/keyboardist.jpg', moment: 'Worship', caption: "At the keys" },
      { src: '/gallery/church-dedication/worship-in-song.jpg', moment: 'Worship', caption: "Worship in song" },
      { src: '/gallery/church-dedication/dancing-before-the-lord.jpg', moment: 'Worship', caption: "Dancing before the Lord" },
      { src: '/gallery/church-dedication/hand-raised-in-song.jpg', moment: 'Worship', caption: "A hand raised in song" },
      { src: '/gallery/church-dedication/dancing-in-the-pews.jpg', moment: 'Worship', caption: "Dancing in the pews" },
      { src: '/gallery/church-dedication/sanctuary-in-praise.jpg', moment: 'Worship', caption: "The whole sanctuary in praise" },
      { src: '/gallery/church-dedication/arms-raised.jpg', moment: 'Prayer', caption: "Arms raised in surrender" },
      { src: '/gallery/church-dedication/hand-lifted.jpg', moment: 'Prayer', caption: "Calling on the name of the Lord" },
      { src: '/gallery/church-dedication/deep-in-prayer.jpg', moment: 'Prayer', caption: "Deep in prayer" },
      { src: '/gallery/church-dedication/heads-bowed.jpg', moment: 'Prayer', caption: "Heads bowed before God" },
      { src: '/gallery/church-dedication/elder-in-prayer.jpg', moment: 'Prayer', caption: "An elder pours out her heart" },
      { src: '/gallery/church-dedication/hands-clasped.jpg', moment: 'Prayer', caption: "Hands clasped in agreement" },
      { src: '/gallery/church-dedication/hands-behind.jpg', moment: 'Prayer', caption: "A quiet moment of prayer" },
      { src: '/gallery/church-dedication/hands-at-rest.jpg', moment: 'Prayer', caption: "Hands at rest" },
      { src: '/gallery/church-dedication/prayer-with-programme.jpg', moment: 'Prayer', caption: "Praying with the programme in hand" },
      { src: '/gallery/church-dedication/congregation-prays.jpg', moment: 'Prayer', caption: "The congregation in prayer" },
      { src: '/gallery/church-dedication/congregation-worships.jpg', moment: 'Prayer', caption: "Standing together in worship" },
      { src: '/gallery/church-dedication/congregation-stands.jpg', moment: 'Prayer', caption: "On their feet before the Lord" },
      { src: '/gallery/church-dedication/host-pastor-speaks.jpg', moment: 'Ministrations', caption: "The host pastor addresses the church" },
      { src: '/gallery/church-dedication/pulpit-address.jpg', moment: 'Ministrations', caption: "Words of thanksgiving from the pulpit" },
      { src: '/gallery/church-dedication/minister-at-pulpit.jpg', moment: 'Ministrations', caption: "A minister brings the Word" },
      { src: '/gallery/church-dedication/minister-speaks.jpg', moment: 'Ministrations', caption: "Sharing from the pulpit" },
      { src: '/gallery/church-dedication/minister-praises.jpg', moment: 'Ministrations', caption: "Giving glory to God" },
      { src: '/gallery/church-dedication/hand-raised-at-pulpit.jpg', moment: 'Ministrations', caption: "A hand raised from the pulpit" },
      { src: '/gallery/church-dedication/pulpit-view.jpg', moment: 'Ministrations', caption: "The General Overseer and the Spanish interpreter" },
      { src: '/gallery/church-dedication/minister-addresses.jpg', moment: 'Ministrations', caption: "Pastor Olumide Oni praying" },
      { src: '/gallery/church-dedication/minister-in-song.jpg', moment: 'Ministrations', caption: "The Principal Regional Overseer (P.R.O.) of Mega Region" },
      { src: '/gallery/church-dedication/minister-and-mc.jpg', moment: 'Ministrations', caption: "From the pulpit and the floor" },
      { src: '/gallery/church-dedication/mc-at-the-lectern.jpg', moment: 'Ministrations', caption: "The Spanish interpreter" },
      { src: '/gallery/church-dedication/ministering-in-song.jpg', moment: 'Ministrations', caption: "Ministering in song" },
      { src: '/gallery/church-dedication/minister-at-lectern.jpg', moment: 'Ministrations', caption: "A soloist ministering in Haitian Creole" },
      { src: '/gallery/church-dedication/bouquet-welcome.jpg', moment: 'Fellowship', caption: "A bouquet of welcome" },
      { src: '/gallery/church-dedication/pastors-laugh.jpg', moment: 'Fellowship', caption: "Laughter among ministers" },
      { src: '/gallery/church-dedication/little-guest.jpg', moment: 'Fellowship', caption: "Our youngest guest" },
      { src: '/gallery/church-dedication/greeting-the-children.jpg', moment: 'Fellowship', caption: "A warm greeting for the children" },
      { src: '/gallery/church-dedication/programmes-shared.jpg', moment: 'Fellowship', caption: "Programmes handed out at the door" },
      { src: '/gallery/church-dedication/programme-of-event.jpg', moment: 'Fellowship', caption: "The Church Property Dedication programme" },
      { src: '/gallery/church-dedication/programmes-in-hand.jpg', moment: 'Fellowship', caption: "Programmes in hand" },
      { src: '/gallery/church-dedication/all-smiles.jpg', moment: 'Fellowship', caption: "All smiles" },
      { src: '/gallery/church-dedication/mfm-tampa-florida-from-across-the-street.jpg', moment: 'The Dedication', caption: 'MFM Tampa Florida from across the street' },
      { src: '/gallery/church-dedication/the-church-on-dedication-day.jpg', moment: 'The Dedication', caption: 'The church on dedication day' },
      { src: '/gallery/church-dedication/the-doors-dressed-for-dedication.jpg', moment: 'The Dedication', caption: 'The doors, dressed for dedication' },
      { src: '/gallery/church-dedication/dr-olukoya-arrives.jpg', moment: 'The Dedication', caption: 'Dr D.K. Olukoya arrives' },
      { src: '/gallery/church-dedication/greeted-on-arrival.jpg', moment: 'The Dedication', caption: 'Greeted on arrival' },
      { src: '/gallery/church-dedication/ministers-gather-under-the-tent.jpg', moment: 'The Dedication', caption: 'Ministers gather under the tent' },
      { src: '/gallery/church-dedication/guests-gather-outside-the-doors.jpg', moment: 'The Dedication', caption: 'Guests gather outside the doors' },
      { src: '/gallery/church-dedication/a-crowd-under-the-tent.jpg', moment: 'The Dedication', caption: 'A crowd under the tent' },
      { src: '/gallery/church-dedication/at-the-ribboned-doors.jpg', moment: 'The Dedication', caption: 'At the ribboned doors' },
      { src: '/gallery/church-dedication/phones-up-to-capture-the-moment.jpg', moment: 'The Dedication', caption: 'Phones up to capture the moment' },
      { src: '/gallery/church-dedication/looking-on-as-the-house-is-dedicated.jpg', moment: 'The Dedication', caption: 'Looking on as the house is dedicated' },
      { src: '/gallery/church-dedication/witnesses-to-the-dedication.jpg', moment: 'The Dedication', caption: 'Witnesses to the dedication' },
      { src: '/gallery/church-dedication/dr-olukoya-prays-beside-the-plaque.jpg', moment: 'The Dedication', caption: 'Dr D.K. Olukoya prays beside the plaque' },
      { src: '/gallery/church-dedication/bible-in-hand-at-the-dedication.jpg', moment: 'The Dedication', caption: 'Bible in hand at the dedication' },
      { src: '/gallery/church-dedication/touring-the-new-building.jpg', moment: 'The Dedication', caption: 'Touring the new building' },
      { src: '/gallery/church-dedication/a-tour-of-the-new-church-building.jpg', moment: 'The Dedication', caption: 'A tour of the new church building' },
      { src: '/gallery/church-dedication/the-general-overseer-all-smiles.jpg', moment: 'The Dedication', caption: 'The General Overseer, all smiles' },
      { src: '/gallery/church-dedication/walking-through-the-new-offices.jpg', moment: 'The Dedication', caption: 'Walking through the new offices' },
      { src: '/gallery/church-dedication/stepping-into-a-newly-dedicated-room.jpg', moment: 'The Dedication', caption: 'Stepping into a newly dedicated room' },
      { src: '/gallery/church-dedication/dr-olukoya-at-the-door.jpg', moment: 'The Dedication', caption: 'Dr D.K. Olukoya at the door' },
      { src: '/gallery/church-dedication/dr-olukoya-visits-the-media-room.jpg', moment: 'The Dedication', caption: 'Dr D.K. Olukoya visits the media room' },
      { src: '/gallery/church-dedication/in-the-media-room.jpg', moment: 'The Dedication', caption: 'In the media room' },
      { src: '/gallery/church-dedication/the-host-pastor-shows-the-new-office.jpg', moment: 'The Dedication', caption: 'The host pastor shows the new office' },
      { src: '/gallery/church-dedication/dr-olukoya-with-the-host-pastor-and-his-wife.jpg', moment: 'The Dedication', caption: 'Dr D.K. Olukoya with the host pastor and his wife' },
      { src: '/gallery/church-dedication/a-blessing-from-the-general-overseer.jpg', moment: 'The Dedication', caption: 'A blessing from the General Overseer' },
      { src: '/gallery/church-dedication/the-choir-led-by-its-director.jpg', moment: 'Worship', caption: 'The choir, led by its director' },
      { src: '/gallery/church-dedication/the-choir-lifts-its-voice.jpg', moment: 'Worship', caption: 'The choir lifts its voice' },
      { src: '/gallery/church-dedication/the-choir-in-procession.jpg', moment: 'Worship', caption: 'The choir in procession' },
      { src: '/gallery/church-dedication/smiles-in-the-choir.jpg', moment: 'Worship', caption: 'Smiles in the choir' },
      { src: '/gallery/church-dedication/a-choir-member-sings-with-passion.jpg', moment: 'Worship', caption: 'A choir member sings with passion' },
      { src: '/gallery/church-dedication/singing-with-joy.jpg', moment: 'Worship', caption: 'Singing with joy' },
      { src: '/gallery/church-dedication/choir-voices-at-the-front.jpg', moment: 'Worship', caption: 'Choir voices at the front' },
      { src: '/gallery/church-dedication/singers-in-lavender.jpg', moment: 'Worship', caption: 'Singers in lavender' },
      { src: '/gallery/church-dedication/the-choir-director-in-full-flow.jpg', moment: 'Worship', caption: 'The choir director in full flow' },
      { src: '/gallery/church-dedication/the-choir-dances-in-praise.jpg', moment: 'Worship', caption: 'The choir dances in praise' },
      { src: '/gallery/church-dedication/the-choir-rejoices.jpg', moment: 'Worship', caption: 'The choir rejoices' },
      { src: '/gallery/church-dedication/dancing-with-the-choir.jpg', moment: 'Worship', caption: 'Dancing with the choir' },
      { src: '/gallery/church-dedication/the-sanctuary-comes-alive.jpg', moment: 'Worship', caption: 'The sanctuary comes alive' },
      { src: '/gallery/church-dedication/joyful-steps.jpg', moment: 'Worship', caption: 'Joyful steps' },
      { src: '/gallery/church-dedication/dancing-in-every-row.jpg', moment: 'Worship', caption: 'Dancing in every row' },
      { src: '/gallery/church-dedication/laughter-in-the-choir.jpg', moment: 'Worship', caption: 'Laughter in the choir' },
      { src: '/gallery/church-dedication/a-hand-raised-in-worship.jpg', moment: 'Worship', caption: 'A hand raised in worship' },
      { src: '/gallery/church-dedication/pastors-rejoicing-in-the-sanctuary.jpg', moment: 'Worship', caption: 'Pastors rejoicing in the sanctuary' },
      { src: '/gallery/church-dedication/ministers-worshipping-with-the-congregation.jpg', moment: 'Worship', caption: 'Ministers worshipping with the congregation' },
      { src: '/gallery/church-dedication/hands-raised-in-praise.jpg', moment: 'Worship', caption: 'Hands raised in praise' },
      { src: '/gallery/church-dedication/standing-in-praise.jpg', moment: 'Worship', caption: 'Standing in praise' },
      { src: '/gallery/church-dedication/singing-along-in-the-pews.jpg', moment: 'Worship', caption: 'Singing along in the pews' },
      { src: '/gallery/church-dedication/dancing-in-the-pews-2.jpg', moment: 'Worship', caption: 'Dancing in the pews' },
      { src: '/gallery/church-dedication/joy-on-every-face.jpg', moment: 'Worship', caption: 'Joy on every face' },
      { src: '/gallery/church-dedication/arms-raised-in-celebration.jpg', moment: 'Worship', caption: 'Arms raised in celebration' },
      { src: '/gallery/church-dedication/dancing-before-the-lord-2.jpg', moment: 'Worship', caption: 'Dancing before the Lord' },
      { src: '/gallery/church-dedication/celebrating-in-the-sanctuary.jpg', moment: 'Worship', caption: 'Celebrating in the sanctuary' },
      { src: '/gallery/church-dedication/hands-raised-in-surrender.jpg', moment: 'Prayer', caption: 'Hands raised in surrender' },
      { src: '/gallery/church-dedication/the-sanctuary-in-prayer.jpg', moment: 'Prayer', caption: 'The sanctuary in prayer' },
      { src: '/gallery/church-dedication/praying-together-in-the-pews.jpg', moment: 'Prayer', caption: 'Praying together in the pews' },
      { src: '/gallery/church-dedication/a-family-in-prayer.jpg', moment: 'Prayer', caption: 'A family in prayer' },
      { src: '/gallery/church-dedication/head-bowed-in-prayer.jpg', moment: 'Prayer', caption: 'Head bowed in prayer' },
      { src: '/gallery/church-dedication/the-choir-joins-hands-in-prayer.jpg', moment: 'Prayer', caption: 'The choir joins hands in prayer' },
      { src: '/gallery/church-dedication/hands-joined-in-agreement.jpg', moment: 'Prayer', caption: 'Hands joined in agreement' },
      { src: '/gallery/church-dedication/praying-in-agreement.jpg', moment: 'Prayer', caption: 'Praying in agreement' },
      { src: '/gallery/church-dedication/eyes-closed-in-prayer.jpg', moment: 'Prayer', caption: 'Eyes closed in prayer' },
      { src: '/gallery/church-dedication/opening-the-service-from-the-pulpit.jpg', moment: 'Ministrations', caption: 'Opening the service from the pulpit' },
      { src: '/gallery/church-dedication/dr-olukoya-ministers-from-the-pulpit.jpg', moment: 'Ministrations', caption: 'Dr D.K. Olukoya ministers from the pulpit' },
      { src: '/gallery/church-dedication/the-host-pastor-and-his-wife-address-the-church.jpg', moment: 'Ministrations', caption: 'The host pastor and his wife address the church' },
      { src: '/gallery/church-dedication/bringing-a-word-from-the-pulpit.jpg', moment: 'Ministrations', caption: 'Bringing a word from the pulpit' },
      { src: '/gallery/church-dedication/a-minister-at-the-pulpit.jpg', moment: 'Ministrations', caption: 'A minister at the pulpit' },
      { src: '/gallery/church-dedication/ministering-from-the-lectern-and-the-pulpit.jpg', moment: 'Ministrations', caption: 'Ministering from the lectern and the pulpit' },
      { src: '/gallery/church-dedication/the-sanctuary-during-a-ministration.jpg', moment: 'Ministrations', caption: 'The sanctuary during a ministration' },
      { src: '/gallery/church-dedication/an-address-from-the-lectern.jpg', moment: 'Ministrations', caption: 'An address from the lectern' },
      { src: '/gallery/church-dedication/the-congregation-listens.jpg', moment: 'Ministrations', caption: 'The congregation listens' },
      { src: '/gallery/church-dedication/young-people-listening-intently.jpg', moment: 'Ministrations', caption: 'Young people listening intently' },
      { src: '/gallery/church-dedication/listening-to-the-word.jpg', moment: 'Ministrations', caption: 'Listening to the Word' },
      { src: '/gallery/church-dedication/listening-closely.jpg', moment: 'Ministrations', caption: 'Listening closely' },
      { src: '/gallery/church-dedication/listening-attentively.jpg', moment: 'Ministrations', caption: 'Listening attentively' },
      { src: '/gallery/church-dedication/ushers-ready-at-the-roadside.jpg', moment: 'Fellowship', caption: 'Ushers ready at the roadside' },
      { src: '/gallery/church-dedication/waiting-to-welcome-guests.jpg', moment: 'Fellowship', caption: 'Waiting to welcome guests' },
      { src: '/gallery/church-dedication/a-volunteer-on-duty-outside.jpg', moment: 'Fellowship', caption: 'A volunteer on duty outside' },
      { src: '/gallery/church-dedication/ministers-outside-the-building.jpg', moment: 'Fellowship', caption: 'Ministers outside the building' },
      { src: '/gallery/church-dedication/a-bouquet-from-our-youngest-guest.jpg', moment: 'Fellowship', caption: 'A bouquet from our youngest guest' },
      { src: '/gallery/church-dedication/the-host-pastor-and-his-wife-with-a-young-guest.jpg', moment: 'Fellowship', caption: 'The host pastor and his wife with a young guest' },
      { src: '/gallery/church-dedication/our-youngest-guest.jpg', moment: 'Fellowship', caption: 'Our youngest guest' },
      { src: '/gallery/church-dedication/welcoming-guests-into-the-sanctuary.jpg', moment: 'Fellowship', caption: 'Welcoming guests into the sanctuary' },
      { src: '/gallery/church-dedication/an-usher-hands-out-the-programme.jpg', moment: 'Fellowship', caption: 'An usher hands out the programme' },
      { src: '/gallery/church-dedication/joy-among-the-ministers.jpg', moment: 'Fellowship', caption: 'Joy among the ministers' },
      { src: '/gallery/church-dedication/a-volunteer-shares-a-word.jpg', moment: 'Fellowship', caption: 'A volunteer shares a word' },
      { src: '/gallery/church-dedication/our-ask-me-volunteer.jpg', moment: 'Fellowship', caption: 'Our Ask Me volunteer' },
      { src: '/gallery/church-dedication/catching-up-in-the-foyer.jpg', moment: 'Fellowship', caption: 'Catching up in the foyer' },
      { src: '/gallery/church-dedication/a-word-between-sisters.jpg', moment: 'Fellowship', caption: 'A word between sisters' },
      { src: '/gallery/church-dedication/guests-in-the-lounge.jpg', moment: 'Fellowship', caption: 'Guests in the lounge' },
      { src: '/gallery/church-dedication/sisters-beneath-the-general-overseer-s-portrait.jpg', moment: 'Fellowship', caption: "Sisters beneath the General Overseer's portrait" },
      { src: '/gallery/church-dedication/ministers-share-a-light-moment.jpg', moment: 'Fellowship', caption: 'Ministers share a light moment' },
      { src: '/gallery/church-dedication/all-smiles-in-the-lounge.jpg', moment: 'Fellowship', caption: 'All smiles in the lounge' },
      { src: '/gallery/church-dedication/guests-look-on.jpg', moment: 'Fellowship', caption: 'Guests look on' },
      { src: '/gallery/church-dedication/conversations-between-ministers.jpg', moment: 'Fellowship', caption: 'Conversations between ministers' },
      { src: '/gallery/church-dedication/two-pastors-share-a-laugh.jpg', moment: 'Fellowship', caption: 'Two pastors share a laugh' },
      { src: '/gallery/church-dedication/smiles-between-ministers.jpg', moment: 'Fellowship', caption: 'Smiles between ministers' },
      { src: '/gallery/church-dedication/a-minister-and-his-wife-in-the-front-row.jpg', moment: 'Fellowship', caption: 'A minister and his wife in the front row' },
      { src: '/gallery/church-dedication/the-host-pastor-and-his-wife.jpg', moment: 'Fellowship', caption: 'The host pastor and his wife' },
      { src: '/gallery/church-dedication/the-host-pastor-s-wife-all-smiles.jpg', moment: 'Fellowship', caption: "The host pastor's wife, all smiles" },
      { src: '/gallery/church-dedication/smiles-in-the-hallway.jpg', moment: 'Fellowship', caption: 'Smiles in the hallway' },
      { src: '/gallery/church-dedication/greetings-in-the-hallway.jpg', moment: 'Fellowship', caption: 'Greetings in the hallway' },
      { src: '/gallery/church-dedication/a-young-guest-arrives.jpg', moment: 'Fellowship', caption: 'A young guest arrives' },
      { src: '/gallery/church-dedication/dressed-for-the-occasion.jpg', moment: 'Fellowship', caption: 'Dressed for the occasion' },
      { src: '/gallery/church-dedication/a-family-worships-together.jpg', moment: 'Fellowship', caption: 'A family worships together' },
      { src: '/gallery/church-dedication/a-couple-in-the-congregation.jpg', moment: 'Fellowship', caption: 'A couple in the congregation' },
      { src: '/gallery/church-dedication/a-smile-in-the-pews.jpg', moment: 'Fellowship', caption: 'A smile in the pews' },
      { src: '/gallery/church-dedication/a-mother-in-israel.jpg', moment: 'Fellowship', caption: 'A mother in Israel' },
      { src: '/gallery/church-dedication/a-bright-smile.jpg', moment: 'Fellowship', caption: 'A bright smile' },
      { src: '/gallery/church-dedication/taking-it-all-in.jpg', moment: 'Fellowship', caption: 'Taking it all in' },
      { src: '/gallery/church-dedication/a-warm-smile.jpg', moment: 'Fellowship', caption: 'A warm smile' },
      { src: '/gallery/church-dedication/a-friend-of-the-church.jpg', moment: 'Fellowship', caption: 'A friend of the church' },
      { src: '/gallery/church-dedication/young-adults-in-the-congregation.jpg', moment: 'Fellowship', caption: 'Young adults in the congregation' },
      { src: '/gallery/church-dedication/youth-in-the-house.jpg', moment: 'Fellowship', caption: 'Youth in the house' },
      { src: '/gallery/church-dedication/smiles-from-the-young-adults.jpg', moment: 'Fellowship', caption: 'Smiles from the young adults' },
      { src: '/gallery/church-dedication/glad-to-be-here.jpg', moment: 'Fellowship', caption: 'Glad to be here' },
      { src: '/gallery/church-dedication/all-smiles-from-the-youth.jpg', moment: 'Fellowship', caption: 'All smiles from the youth' },
      { src: '/gallery/church-dedication/joy-in-the-congregation.jpg', moment: 'Fellowship', caption: 'Joy in the congregation' },
      { src: '/gallery/church-dedication/friends-in-the-pews.jpg', moment: 'Fellowship', caption: 'Friends in the pews' },
      { src: '/gallery/church-dedication/settling-in-for-the-service.jpg', moment: 'Fellowship', caption: 'Settling in for the service' },
    ],
  },
]

// ── Event replays — full services embedded on the homepage ──
export const EVENT_REPLAYS = [
  {
    videoId: 'GMse2IaNGN4',
    badge: 'Crusade Replay',
    title: 'The Great Florida Deliverance Crusade',
    date: 'September 20, 2026 · Yuengling Center, USF',
    desc: 'Relive the full crusade with Dr Daniel Olukoya: worship, prayer, healing, and deliverance.',
    gallerySlug: 'crusade',
  },
  {
    videoId: 'hErvfwfnF8w',
    badge: 'Church Dedication',
    title: 'Dedication Ceremony of MFM Tampa',
    date: 'September 19, 2026 · Dr Daniel Olukoya',
    desc: 'Watch the dedication of our house of worship to the Lord, set apart for His glory.',
    gallerySlug: 'church-dedication',
  },
]

export const MINISTRY_PROJECTS = [
  // Men of Valor
  { id: 1,  ministryId: 'men-of-valor',        title: 'Men of Valor Prayer Night',        date: 'March 2025',     description: 'Men gathered for intense warfare prayer and spiritual breakthrough.',                        image: '/new Logo mfm.png' },
  // Women Foundation, Tampa, Florida
  { id: 3,  ministryId: 'glorious-women',      title: 'KFDL Women\'s Conference',         date: 'February 2025',  description: 'Spirit-filled conference equipping women in every area of their God-given calling.',          image: '/new Logo mfm.png' },
  // Children's Ministry
  { id: 5,  ministryId: 'children-church',     title: 'Children\'s Dedication Service',   date: 'December 2024',  description: 'Children celebrated and dedicated to the Lord by their families.',                          image: null },
  { id: 6,  ministryId: 'children-church',     title: 'Kingdom Kids Camp',                date: 'Coming Soon',    description: 'A fun-filled day of games, worship, and learning the Word of God.',                         image: null },
  // Youth Church
  { id: 7,  ministryId: 'youth-church',        title: 'Youth Empowerment Summit',         date: 'January 2025',   description: 'Teens and youths encountered God and discovered their God-given purpose.',                  image: null },
  { id: 8,  ministryId: 'youth-church',        title: 'Youth Outreach Day',               date: 'Coming Soon',    description: 'Taking the gospel to the streets of Tampa with energy and love.',                         image: null },
  // Young Adults Church
  { id: 15, ministryId: 'young-adults-church', title: 'Young Adults Purpose Summit',      date: 'Coming Soon',    description: 'Young adults gathered to hear teaching on calling, career, and God-honoring independence.',   image: null },
  // Music Ministry
  { id: 9,  ministryId: 'music-ministry',     title: 'MFM Worship Night',                date: 'Coming Soon',    description: 'An evening of anointed worship that opens the heavens and breaks every chain.',              image: null },
  { id: 10, ministryId: 'music-ministry',     title: 'Praise and Deliverance Concert',   date: 'Coming Soon',    description: 'Music as a weapon — a full night of praise preceding signs and wonders.',                   image: null },
  // GEN 2:18
  { id: 11, ministryId: 'gen-218',            title: 'GEN 2:18 Singles Gathering',       date: 'Coming Soon',    description: 'Biblical teaching on identity, purpose, and God\'s design for love and marriage.',            image: null },
  { id: 12, ministryId: 'gen-218',            title: 'Valentine Purity Gala',            date: 'Coming Soon',    description: 'An evening celebrating purity, purpose, and preparation for God\'s best.',                   image: null },
  // Welfare
  { id: 16, ministryId: 'welfare',                    title: 'Welfare Outreach Drive',           date: 'Coming Soon',    description: 'Meeting practical and material needs within the church family.',                            image: null },
  // We Care
  { id: 17, ministryId: 'we-care',                    title: 'Hospital and Home Visitations',    date: 'Ongoing',        description: 'Comforting and checking in on members who are sick, absent, or grieving.',                   image: null },
  // Prayer and Intercession
  { id: 18, ministryId: 'prayer-and-intercession',    title: 'All-Night Prayer Vigil',           date: 'Coming Soon',    description: 'Intercessors gathered to stand in the gap for the church and the nations.',                  image: null },
  // Technical and Audiovisual
  { id: 19, ministryId: 'technical-and-audiovisual',  title: 'Livestream and Media Team',        date: 'Ongoing',        description: 'Serving behind the scenes so every service reaches every ear clearly.',                     image: null },
]

// ── Featured Videos ──────────────────────────────────────────────────────
// NOTE: videoId must be a real, embeddable YouTube video ID — verify with
// https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json
// (200 + JSON = embeddable; 401 = embedding disabled by owner; 404 = ID doesn't exist)
// before adding one here. The previous placeholder IDs in this file all
// 404'd and have been removed rather than left broken.
export const FEATURED_VIDEOS = [
  {
    videoId: 'i93Z5IpwE44',
    title: 'MFM Manna Water — Dr D.K. Olukoya',
    desc: 'A Manna Water service from MFM Ministries HQ, ministered by Dr. D.K. Olukoya.',
    channelUrl: 'https://www.youtube.com/@MFMMinistries',
  },
]

export const YOUTUBE_CHANNELS = [
  {
    name: 'MFM Tampa Florida',
    handle: '@mfm-tampaflorida4355',
    url: 'https://www.youtube.com/@mfm-tampaflorida4355',
    description: 'Our own channel: Sunday services, crusade replays, and special programs from MFM Tampa Florida.',
    badge: 'Our Channel',
    featured: true,
    videos: [
      { videoId: 'GMse2IaNGN4', title: 'The Great Florida Deliverance Crusade' },
    ],
  },
  {
    name: 'MFM Ministries (HQ)',
    handle: '@MFMMinistries',
    url: 'https://www.youtube.com/@MFMMinistries',
    description: 'Official channel of Mountain of Fire and Miracles Ministries. Live services, prayer programs, and messages from Dr. D.K. Olukoya.',
    badge: 'Official HQ',
    featured: true,
    videos: [
      { videoId: 'i93Z5IpwE44', title: 'MFM Manna Water — Dr D.K. Olukoya' },
    ],
  },
]

export const LIVE_SCHEDULE = [
  { day: 'Sundays',              service: 'Sunday Worship Service',            time: '10:00 AM ET', streamed: true  },
  { day: 'Tuesdays',             service: 'Personal Prayer and Bible Study',   time: '7:00 PM ET',  streamed: false },
  { day: 'Tue / Thu / Fri',      service: 'Hour of Deliverance Power (Online)', time: '12:00 Noon ET', streamed: true  },
  { day: 'Wednesdays',           service: 'Manna Water Service (Online)',      time: '7:00 PM ET',  streamed: true  },
  { day: 'Thursdays',            service: 'The Mountain of Bring Your Problems to God', time: '7:00 PM ET', streamed: false },
  { day: '1st Saturday / Month', service: 'Power Must Change Hands',           time: '10:00 AM ET', streamed: true  },
  { day: 'Last Sunday / Month',  service: 'Monthly Deliverance Weekend',       time: 'Fri – Sun',   streamed: false },
]
