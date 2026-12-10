// ============================================================
//  EDIT THIS FILE to change company details and product info.
//  Every design reads from this one file.
//  Keep product text at overview level (no detailed scope).
//  'details' is shown on each product's page (Explore).
//  'screenshots': put images in assets/products/<product-id>/ and list them here.
// ============================================================

window.SITE = {
  company: {
    name: 'GT Solutions', // <- change to your company name
    tagline: 'Simple, reliable software for temples, finance and small businesses.',
    // Leave a value empty ('') to hide it from the website.
    whatsapp: '',                    // <- WhatsApp number with country code, no + or spaces, e.g. '919876543210'
    phone: '',                       // <- e.g. '+91 98765 43210'
    email: '',                       // <- e.g. 'contact@yourcompany.com'
    city: 'Tamil Nadu, India',
  },

  // What the company does besides its own products
  services: [
    { icon: '📱', title: 'Mobile App Development', text: 'Fast, reliable mobile apps that are easy for anyone to use.' },
    { icon: '🌐', title: 'Web Application Development', text: 'Secure web apps and dashboards your team can open from any browser.' },
    { icon: '🧩', title: 'Custom Business Software', text: 'Software shaped around the way your business already works.' },
    { icon: '☁️', title: 'Cloud & Data Backup', text: 'Your data stored safely in the cloud and backed up regularly.' },
    { icon: '🔐', title: 'Security & Data Privacy', text: 'Private, secure access built in from day one.' },
    { icon: '🛠️', title: 'Support & Training', text: 'Setup, staff training in Tamil or English, and ongoing updates.' },
  ],

  process: [
    { title: 'Understand', text: 'We learn how your work is done today.' },
    { title: 'Design', text: 'We plan the solution and show you before building.' },
    { title: 'Build & test', text: 'We build in small steps and test with you.' },
    { title: 'Launch & support', text: 'We launch, train your team and keep improving.' },
  ],

  // General capabilities only (no specific tools or frameworks)
  tech: ['Android Apps', 'iOS Apps', 'Web Applications', 'Cloud Hosting', 'Secure Databases', 'Role-based Access', 'Automatic Backups', 'Reports & Exports', 'WhatsApp Integration', 'Tamil & English'],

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
      summary: 'A simple app that helps temples manage devotees, poojais and funds, in Tamil and English.',
      platforms: ['Android', 'Web'],
      status: 'Available',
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
        moreFeatures: [
          { title: 'Donation Receipts', text: 'Give devotees a proper receipt for every donation.' },
          { title: 'Festival & Event Tracking', text: 'Keep festival collections and spending separate and clear.' },
        ],
        benefits: [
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
      summary: 'Loan collection management for small finance teams, on the web and on mobile.',
      platforms: ['Android', 'Web'],
      status: 'Demo on request',
      webAppUrl: '',
      highlights: [
        { title: 'Customer & Loan Records', text: 'Borrowers and loans organised in one place.' },
        { title: 'Collection Tracking', text: 'Know what has been collected and what is due.' },
        { title: 'Team Access', text: 'Separate access for owners and collectors.' },
        { title: 'Clear Reports', text: 'Simple summaries for better decisions.' },
      ],
      whoFor: 'Small finance and daily-collection businesses.',
      languages: ['English', 'Tamil'],
      screenshots: [
        { src: 'assets/products/vasool-pro/dashboard.png', title: 'Dashboard', text: 'Today\'s collection, dues, overdue amounts and cash in hand, all on one screen. Charts show how collections are moving day by day and month by month.' },
        { src: 'assets/products/vasool-pro/customers-kyc.png', title: 'Customers', text: 'Every borrower with their ID, mobile number, area, number of loans and KYC status. Search by name, mobile, area or loan number.' },
        { src: 'assets/products/vasool-pro/loans.png', title: 'Loans', text: 'Daily, weekly, monthly EMI and pawn loans in one list, with principal, outstanding and overdue amounts for each loan.' },
        { src: 'assets/products/vasool-pro/field-collections.png', title: 'Quick Collection', text: 'Collectors find a customer and record a payment in seconds, then see everything they have collected today.' },
        { src: 'assets/products/vasool-pro/reports-analytics.png', title: 'Reports', text: 'Collections, staff collections, outstanding and overdue loans for any date range. Export to Excel, CSV or PDF.' },
      ],
      details: {
        overview: 'Vasool Pro helps small finance businesses move from paper registers to a simple app. Owners see collections as they happen, and collectors always know who to visit and how much is due.',
        moreFeatures: [
          { title: 'Due Lists', text: 'A clear list of who is due today and who is overdue.' },
          { title: 'Collection History', text: 'Every payment for a customer, always at hand.' },
        ],
        benefits: [
          'Less paperwork and fewer mistakes',
          'Real-time view of the day\'s collection',
          'Better follow-up on pending dues',
          'Owners stay in control of the team',
        ],
        steps: [
          { title: 'Add customers & loans', text: 'Bring in your existing borrowers and loan details.' },
          { title: 'Collect in the field', text: 'Collectors record payments on their phone.' },
          { title: 'Track from the office', text: 'Owners follow collections and dues in one place.' },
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
      status: 'Demo on request',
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
      status: 'Demo on request',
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
