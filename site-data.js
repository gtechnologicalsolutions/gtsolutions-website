// ============================================================
//  EDIT THIS FILE to change company details and product info.
//  Every design reads from this one file.
//  Keep product text at overview level (no detailed scope).
//  'details' is shown on each product's page (Explore).
//  'details.custom' shows a 'customised for you' box on the product page.
//  'preview: true' adds the animated app preview to that product's page.
// ============================================================

window.SITE = {
  company: {
    name: 'GT Solutions', // <- change to your company name
    tagline: 'Simple, reliable software for temples, finance and small businesses.',
    // Leave a value empty ('') to hide it from the website.
    whatsapp: '919566956465',        // <- WhatsApp number with country code, no + or spaces, e.g. '919876543210'
    phone: '+91 95669 56465',         // <- e.g. '+91 98765 43210'
    email: 'staia.p2026@gmail.com', // <- e.g. 'contact@yourcompany.com'
    city: 'Coimbatore & Erode, Tamil Nadu',
    // Office addresses. Leave street empty ('') until an address is confirmed; the city still shows.
    offices: [
      { city: 'Erode', street: '8/325 Sri Priya Nagar, RS Road, Kommakovil', locality: 'Perundurai', district: 'Erode', pin: '638052' },
      { city: 'Coimbatore', street: '', locality: '', district: 'Coimbatore', pin: '' }, // <- add the address once confirmed
    ],
    // Short facts shown with the founders in the About section
    facts: [
      { value: '3', label: 'Founders' },
      { value: '1 year', label: 'Building software together' },
      { value: '4', label: 'Projects so far' },
    ],
  },

  // The people behind the company (About section)
  founders: [
    {
      name: 'Arjuneeswaran Gurumurthy',
      role: 'Software Development',
      bio: 'Builds our apps end to end, from the screens your team taps every day to the servers and data behind them.',
      exp: ['Experienced in Full Stack Development', 'Android apps, web apps and cloud databases', 'Leads the design and development of our products'],
    },
    {
      name: 'Gowtham Somasundaram',
      role: 'Quality Analyst, Finance & Insurance',
      bio: 'Makes sure every app works right before it reaches you, and brings real finance and insurance know-how to the apps we build.',
      exp: ['Experienced in Quality Analysis (Testing)', 'Experienced in the Finance & Insurance field', 'Tests every update before it goes live'],
    },
    {
      name: 'Nithis Somasundaram',
      role: 'Accounting & Finance',
      bio: 'Brings an accountant\'s eye to our finance apps, so the figures and reports match the way accounts are really kept.',
      exp: ['Experienced in Accounting & Finance', 'Shapes the reports and statements in our finance apps', 'Checks that every total adds up the right way'],
    },
  ],

  // What the company does besides its own products
  services: [
    { icon: '📱', title: 'Mobile App Development', text: 'Fast, reliable mobile apps that are easy for anyone to use.' },
    { icon: '🌐', title: 'Web Application Development', text: 'Secure web apps and dashboards your team can open from any browser.' },
    { icon: '🖥️', title: 'Website Development', text: 'Business websites, web pages, online stores and booking sites. Mobile-friendly and fast.', link: '#/websites' },
    { icon: '🧩', title: 'Custom Business Software', text: 'ERP, CRM, HRMS, inventory and billing software, shaped around the way you work.', link: '#/software' },
    { icon: '☁️', title: 'Cloud & Data Backup', text: 'Your data stored safely in the cloud and backed up regularly.' },
    { icon: '🔐', title: 'Security & Data Privacy', text: 'Private, secure access built in from day one.' },
    { icon: '🛠️', title: 'Support & Training', text: 'Setup, staff training in Tamil or English, and ongoing updates.' },
  ],

  // Business software we build to order. cat: sales | stock | team | field
  software: [
    { cat: 'sales', title: 'CRM', text: 'Customers, enquiries and follow-ups' },
    { cat: 'sales', title: 'Order Tracking', text: 'Every order, from booking to delivery' },
    { cat: 'sales', title: 'Booking & Appointments', text: 'Dates, time slots and reminders' },
    { cat: 'stock', title: 'Inventory Management', text: 'Stock in, stock out and low stock' },
    { cat: 'stock', title: 'Billing & POS', text: 'Quick bills at the counter' },
    { cat: 'stock', title: 'Accounts & Reports', text: 'Income, expenses and balances' },
    { cat: 'team', title: 'ERP', text: 'Your whole business in one system' },
    { cat: 'team', title: 'HRMS', text: 'Staff details, leave and attendance' },
    { cat: 'team', title: 'Admin Panels & Dashboards', text: 'Today\'s numbers on one screen' },
    { cat: 'field', title: 'Loan Collection', text: 'Dues, collectors and overdues' },
    { cat: 'field', title: 'School Management', text: 'Students, fees and attendance' },
    { cat: 'field', title: 'Clinic Management', text: 'Patients, visits and bills' },
  ],

  // Types of website we build. cat: basics | selling | portals | special. key picks the icon in the design.
  websites: [
    { key: 'static', cat: 'basics', title: 'Static Website', text: 'Fast, simple pages with fixed content. Low cost and quick to launch.', goodFor: 'Small shops, personal profiles' },
    { key: 'dynamic', cat: 'basics', title: 'Dynamic Website', text: 'Update text, photos and offers yourself from an easy admin panel.', goodFor: 'Growing businesses, schools' },
    { key: 'business', cat: 'basics', title: 'Business / Corporate Website', text: 'Your company, services, team and contact details in one professional site.', goodFor: 'Companies, firms, agencies' },
    { key: 'landing', cat: 'basics', title: 'Landing Page', text: 'One focused page for an offer, launch or ad campaign that turns visitors into enquiries.', goodFor: 'Promotions, events, ads' },
    { key: 'portfolio', cat: 'basics', title: 'Portfolio Website', text: 'Show your work with galleries, projects and client stories.', goodFor: 'Photographers, designers, builders' },
    { key: 'blog', cat: 'basics', title: 'Blog & News Website', text: 'Articles with categories, search and easy publishing.', goodFor: 'Writers, media, communities' },
    { key: 'ecommerce', cat: 'selling', title: 'E-commerce Website', text: 'An online store with products, cart, payments and order tracking.', goodFor: 'Retail, home businesses, brands' },
    { key: 'booking', cat: 'selling', title: 'Booking & Appointment Website', text: 'Customers pick a date and time slot online; you see every booking.', goodFor: 'Clinics, salons, halls' },
    { key: 'restaurant', cat: 'selling', title: 'Restaurant & Menu Website', text: 'Menu, photos, location and orders straight to WhatsApp.', goodFor: 'Hotels, cafes, caterers' },
    { key: 'realestate', cat: 'selling', title: 'Real Estate Listing Website', text: 'Property listings with photos, filters and enquiry forms.', goodFor: 'Builders, property agents' },
    { key: 'portal', cat: 'portals', title: 'Customer / Member Portal', text: 'A secure login where each customer sees only their own records.', goodFor: 'Finance, insurance, clubs' },
    { key: 'directory', cat: 'portals', title: 'Job & Directory Portal', text: 'Listings people can search, post and apply to.', goodFor: 'Job boards, associations' },
    { key: 'webapp', cat: 'portals', title: 'Web Application & Dashboard', text: 'Management systems with reports, roles and live data.', goodFor: 'Offices, operations teams' },
    { key: 'elearning', cat: 'portals', title: 'Educational / E-learning Website', text: 'Courses, lessons and student logins in one place.', goodFor: 'Schools, coaching centres' },
    { key: 'pwa', cat: 'portals', title: 'Progressive Web App (PWA)', text: 'A website that installs on the phone like an app and loads fast on slow networks.', goodFor: 'Field teams, frequent users' },
    { key: 'temple', cat: 'special', title: 'Temple & Trust Website', text: 'Poojai timings, festivals, gallery and donation details for devotees.', goodFor: 'Temples, trusts, mutts' },
    { key: 'multilang', cat: 'special', title: 'Multi-language Website', text: 'English and Tamil (or more) with a simple language switch.', goodFor: 'Local and regional audiences' },
    { key: 'redesign', cat: 'special', title: 'Redesign & Maintenance', text: 'Refresh an old website, plus hosting, updates and backups after launch.', goodFor: 'Any existing website' },
  ],

  // What customers say. Keep these real: only words a customer actually said.
  // 'who' is shown without a name unless the customer agrees to be named.
  testimonials: [
    {
      quote: 'This app has been really useful for our temple. It even works out how many more days we can keep the poojais going with the funds we have. Ours is a small temple, and the app is helping us run it well.',
      who: 'Temple committee, Tamil Nadu',
      product: 'poojai-tracker-pro',
    },
  ],

  // Questions customers often ask. Shown in the FAQ section on the home page.
  faqs: [
    { q: 'Can my staff use the app in Tamil?', a: 'Yes. Every app works in English and Tamil, and each person can switch to the language they are comfortable with.' },
    { q: 'Does it work on the phone and on the computer?', a: 'Our apps run on Android phones and in any web browser, so your team can use the phone in the field and the computer in the office. Insurance Agent Pro is web only.' },
    { q: 'Can you change the app to fit the way we work?', a: 'Yes. We set up each app around your work: your plans, receipts, reports and team roles. If you need something new, we can build it for you.' },
    { q: 'Is our data safe?', a: 'Your data is kept in the cloud with secure logins and regular backups. Each person sees only what you allow them to see, and your data is never shared or sold.' },
    { q: 'How do I see a demo?', a: 'Message us on WhatsApp or call us. We will show you the app working on your own phone, free of charge.' },
    { q: 'How much does it cost?', a: 'It depends on the product and how much we customise it for you. Tell us about your business and we will give you a clear quote after a free demo.' },
    { q: 'Do you help after the app is set up?', a: 'Yes. We set up the app, train your staff in Tamil or English, and keep it updated. You can reach us on WhatsApp whenever you need help.' },
    { q: 'Can you build ERP, CRM or HRMS software?', a: 'Yes. We build it around your business instead of giving you a fixed package. You can start with one part, such as billing or inventory, and add the rest as you grow.' },
    { q: 'Do you also build websites?', a: 'Yes. We build every kind of website, from a simple business site to online stores, booking sites and customer portals.' },
  ],

  process: [
    { title: 'Understand', text: 'We learn how your work is done today.' },
    { title: 'Design', text: 'We plan the solution and show you before building.' },
    { title: 'Build & test', text: 'We build in small steps and test with you.' },
    { title: 'Launch & support', text: 'We launch, train your team and keep improving.' },
  ],

  // General capabilities only (no specific tools or frameworks)
  tech: ['Android Apps', 'iOS Apps', 'Web Applications', 'Cloud Hosting', 'Secure Databases', 'Role-based Access', 'Automatic Backups', 'Reports & Exports', 'WhatsApp Integration', 'English & Tamil UI'],

  industries: [
    { icon: '🛕', title: 'Temples & Trusts' },
    { icon: '🏦', title: 'Finance & Collections' },
    { icon: '🛡️', title: 'Insurance Agencies' },
    { icon: '🏪', title: 'Shops & Small Businesses' },
  ],

  products: [
    {
      id: 'poojai-tracker-pro',
      name: 'Poojai Tracker Pro',
      icon: '🪔',
      accent: '#b7410e',
      category: 'Temple Management',
      summary: 'A temple management app for devotees, poojais and funds, customised to each temple\'s needs.',
      platforms: ['Android', 'Web'],
      status: 'In daily use',        // shown on the product page and card. 'In daily use' gets a green live dot
      webAppUrl: '',                 // <- fill in once the web app is live
      highlights: [
        { title: 'Devotee Management', text: 'Keep devotees and families organised in one place.' },
        { title: 'Collections & Expenses', text: 'See the temple\'s money clearly at any time.' },
        { title: 'Poojai Planning', text: 'Stay on top of regular and special poojais.' },
        { title: 'Reports & Reminders', text: 'Timely reminders and easy reports for the committee.' },
      ],
      whoFor: 'Temple trustees, poosaris and committee members.',
      languages: ['English', 'Tamil'],
      details: {
        overview: 'Poojai Tracker Pro replaces the notebooks and loose receipts most temples still use. Trustees get one clear view of devotees, upcoming poojais and every rupee that comes in or goes out, so the committee always has an up-to-date picture.',
        custom: {
          title: 'Customised for your temple',
          text: 'Every temple works differently. We shape Poojai Tracker Pro around your poojais, festivals, donation types, receipts and committee, so the app fits the way your temple already runs.',
        },
        moreFeatures: [
          { title: 'Donation Receipts', text: 'Give devotees a proper receipt for every donation.' },
          { title: 'Festival & Event Tracking', text: 'Keep festival collections and spending separate and clear.' },
          { title: 'Poojai Fund Forecast', text: 'See how many more days of poojai the funds on hand can cover, so the committee can plan ahead.' },
        ],
        benefits: [
          'Customised to your temple\'s needs',
          'No more notebooks or lost receipts',
          'Transparent accounts for trustees and devotees',
          'Fewer missed poojais and special dates',
          'Easy to use for staff of any age',
        ],
        steps: [
          { title: 'Set up your temple', text: 'We add your temple, poojais and committee members.' },
          { title: 'Record daily activity', text: 'Staff note devotees, donations and expenses as they happen.' },
          { title: 'Review anytime', text: 'Trustees check reports and balances from their phone.' },
        ],
      },
    },
    {
      id: 'vasool-pro',
      name: 'Vasool Pro',
      icon: '💰',
      accent: '#0f766e',
      category: 'Loan Collection',
      summary: 'Collection management for daily, weekly, bi-weekly, monthly and interest-only loans, on mobile and the web.',
      platforms: ['Android', 'Web'],
      status: 'In daily use',
      webAppUrl: '',
      highlights: [
        { title: 'Every Collection Plan', text: 'Daily, weekly, bi-weekly, monthly and interest-only loans in one app.' },
        { title: 'Fixed-Day Plans', text: 'Run plans like a 100-day daily collection, with each day\'s due worked out for you.' },
        { title: 'Due & Overdue Tracking', text: 'See who has paid, who is due today and who has missed a collection.' },
        { title: 'Collector Access', text: 'Collectors record payments in the field and owners see them straight away.' },
      ],
      whoFor: 'Daily-collection, weekly-collection and small finance businesses.',
      preview: true,                 // animated app preview on the product page (true / false)
      languages: ['English', 'Tamil'],
      details: {
        overview: 'Vasool Pro is built for collection businesses. Set up daily, weekly, bi-weekly, monthly or interest-only loans, including fixed plans such as a 100-day daily collection, and the app works out what is due on each day. Collectors know who to visit and how much to collect, and owners see every collection as it happens.',
        plans: { title: 'Collection plans', items: ['Daily', 'Weekly', 'Bi-Weekly', 'Monthly', 'Interest Only', '100-Day Plans'] },
        moreFeatures: [
          { title: 'Interest-Only Loans', text: 'Collect only the interest each period while the principal stays clear.' },
          { title: 'Clear Reports', text: 'Daily collection, outstanding and overdue summaries for the owner.' },
        ],
        benefits: [
          'One app for every collection plan',
          'No manual working-out of daily or weekly dues',
          'Missed collections spotted the same day',
          'Owners stay in control of the team',
        ],
        steps: [
          { title: 'Add customers & loans', text: 'Choose the plan: daily, weekly, bi-weekly, monthly or interest only.' },
          { title: 'Collect in the field', text: 'Collectors see today\'s dues and record each payment on their phone.' },
          { title: 'Track from the office', text: 'Owners follow collections, dues and overdues in one place.' },
        ],
      },
    },
    {
      id: 'finance-pro',
      name: 'Finance Pro',
      icon: '📊',
      accent: '#7e22ce',
      category: 'Finance & Accounts',
      summary: 'Keep track of your business finances with clear, simple reports.',
      platforms: ['Android', 'Web'],
      status: 'Coming soon',
      webAppUrl: '',
      highlights: [
        { title: 'Income & Expenses', text: 'Record transactions in seconds.' },
        { title: 'Accounts Overview', text: 'All your balances at a glance.' },
        { title: 'Reports', text: 'Reports you can share or print.' },
        { title: 'Secure & Backed Up', text: 'Your data stays private and safe.' },
      ],
      whoFor: 'Shop owners and small businesses.',
      languages: ['English', 'Tamil'],
      details: {
        overview: 'Finance Pro gives shop owners and small businesses a simple way to record money in and money out, and to see how the business is doing without needing accounting knowledge.',
        moreFeatures: [
          { title: 'Categories', text: 'Group spending and income the way your business thinks.' },
          { title: 'Monthly Summary', text: 'See how each month compares at a glance.' },
        ],
        benefits: [
          'Know where your money goes',
          'Save time on daily bookkeeping',
          'Reports ready when you need them',
          'Works on both phone and computer',
        ],
        steps: [
          { title: 'Set up your accounts', text: 'Add your cash, bank and other accounts.' },
          { title: 'Record transactions', text: 'Note income and expenses in a few taps.' },
          { title: 'See the picture', text: 'Check balances and reports whenever you like.' },
        ],
      },
    },
    {
      id: 'insurance-agent-pro',
      name: 'Insurance Agent Pro',
      icon: '🛡️',
      accent: '#334155',
      category: 'Insurance Agency',
      summary: 'A secure office app for insurance agents to manage clients, policies and renewals.',
      platforms: ['Web'],
      status: 'Coming soon',
      webAppUrl: '',
      highlights: [
        { title: 'Client Management', text: 'Clients and their documents in one secure place.' },
        { title: 'Policies & Renewals', text: 'Stay ahead of every renewal.' },
        { title: 'Collections & Earnings', text: 'Premiums and earnings in one view.' },
        { title: 'Secure by Design', text: 'Private data with safe access.' },
      ],
      whoFor: 'Independent insurance agents.',
      languages: ['English', 'Tamil'],
      details: {
        overview: 'Insurance Agent Pro is a private digital office for independent agents. Clients, policies and renewal dates live in one secure place, so you can serve clients better and never miss a renewal.',
        moreFeatures: [
          { title: 'Renewal Reminders', text: 'Know which policies are coming up for renewal.' },
          { title: 'Client History', text: 'Every policy and payment for a client in one view.' },
        ],
        benefits: [
          'Never miss a renewal date',
          'Find any client detail in seconds',
          'A clear view of premiums and earnings',
          'Client data kept private and secure',
        ],
        steps: [
          { title: 'Add your clients', text: 'Bring in clients and their existing policies.' },
          { title: 'Stay on top of renewals', text: 'See what is due this month and follow up.' },
          { title: 'Grow your business', text: 'Track earnings and serve more clients with less effort.' },
        ],
      },
    },
  ],
};
