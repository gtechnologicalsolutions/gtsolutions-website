// ============================================================
//  EDIT THIS FILE to change company details and product info.
//  Everything on the website is built from this data.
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
    { icon: '📱', title: 'Mobile App Development', text: 'Android and iOS apps built with React Native, fast, offline-friendly and easy to use.' },
    { icon: '🌐', title: 'Web Application Development', text: 'Secure web apps and dashboards your team can open from any browser.' },
    { icon: '🧩', title: 'Custom Business Software', text: 'Software shaped around how your business actually works: billing, collections, ledgers, CRM.' },
    { icon: '☁️', title: 'Cloud & Data Backup', text: 'Cloud databases, automatic backups and Google Drive sync, so data is never lost.' },
    { icon: '🔐', title: 'Security & Data Privacy', text: 'Encrypted data, role-based logins and private storage, built in from day one.' },
    { icon: '🛠️', title: 'Support & Training', text: 'Setup, training for your staff in Tamil or English, and ongoing updates.' },
  ],

  process: [
    { title: 'Understand', text: 'We sit with you and learn how your work is done today.' },
    { title: 'Design', text: 'We plan the screens and flow, and show you before building.' },
    { title: 'Build & test', text: 'We build in small steps and you try each one on your phone.' },
    { title: 'Launch & support', text: 'We install it, train your team and keep improving it.' },
  ],

  tech: ['React Native', 'Expo', 'React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'Supabase', 'Prisma', 'Redis', 'Android', 'Vercel', 'GitHub Actions'],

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
      tamil: 'பூஜை டிராக்கர் ப்ரோ',
      icon: '🪔',
      accent: '#b7410e',
      category: 'Temple Management',
      summary: 'Run your temple\'s devotees, poojai schedule, collections and expenses from one phone app, in Tamil and English.',
      platforms: ['Android', 'Web'],
      status: 'Available',
      webAppUrl: '',                 // <- fill in once the web app is live
      highlights: [
        { title: 'Devotee directory', text: 'Families, members, photos and contact details in one place, with search.' },
        { title: 'Payment IN & OUT ledger', text: 'Record donations and expenses with receipt photos. See the temple balance at any time.' },
        { title: 'Weekday poojai coverage', text: 'A devotee pays for Tuesday and Friday poojais? The app works out exactly how many, e.g. "2 Tuesday & 1 Friday".' },
        { title: 'Reminders & notifications', text: 'Get a phone notification one week before a devotee\'s paid poojais run out, so you can follow up in time.' },
        { title: 'Digital receipts on WhatsApp', text: 'Send a neat receipt to the devotee on WhatsApp in one tap.' },
        { title: 'Sacred calendar', text: 'Recurring weekly poojais plus Ammavasai, Pournami, Pradosham and Sashti.' },
        { title: 'Reports', text: 'Export statements to PDF, Excel and Word for the temple committee.' },
        { title: 'Backups', text: 'One-tap backup to your phone or Google Drive, so data is never lost.' },
      ],
      whoFor: 'Temple trustees, poosaris and committee members who manage daily poojai funds.',
    },
    {
      id: 'vasool-pro',
      name: 'Vasool Pro',
      tamil: 'வசூல் ப்ரோ',
      icon: '💰',
      accent: '#0f766e',
      category: 'Loan Collection',
      summary: 'Daily and weekly loan collection management for small finance teams, on the web and on Android.',
      platforms: ['Android', 'Web'],
      status: 'Demo on request',
      webAppUrl: '',
      highlights: [
        { title: 'Customers & loans', text: 'Keep every customer, loan and guarantor organised with their documents.' },
        { title: 'Daily / weekly schedules', text: 'Repayment schedules and interest calculated automatically.' },
        { title: 'Field collection', text: 'Collectors record payments on their phone; the owner sees them instantly.' },
        { title: 'Team roles', text: 'Owner and collector logins for a team of 2–5 people, each seeing only what they should.' },
        { title: 'Dues & overdue tracking', text: 'Know who is due today and who is behind, at a glance.' },
        { title: 'Safe history', text: 'Financial entries are reversed, never deleted, so the records always add up.' },
      ],
      whoFor: 'Small finance and daily-collection businesses.',
    },
    {
      id: 'finance-pro',
      name: 'Finance Pro',
      tamil: 'ஃபைனான்ஸ் ப்ரோ',
      icon: '📊',
      accent: '#1d4ed8',
      category: 'Finance & Accounts',
      // <- replace this description with Finance Pro's real features
      summary: 'Track income, expenses and accounts for your business, with clear reports.',
      platforms: ['Android', 'Web'],
      status: 'Demo on request',
      webAppUrl: '',
      highlights: [
        { title: 'Income & expenses', text: 'Record every transaction in seconds.' },
        { title: 'Accounts overview', text: 'See balances across accounts in one dashboard.' },
        { title: 'Reports', text: 'Monthly and yearly reports you can share or print.' },
        { title: 'Secure & backed up', text: 'Your data stays private and safely backed up.' },
      ],
      whoFor: 'Shop owners and small businesses that want clean books.',
    },
    {
      id: 'insurance-agent-pro',
      name: 'Insurance Agent Pro',
      tamil: 'இன்சூரன்ஸ் ஏஜென்ட் ப்ரோ',
      icon: '🛡️',
      accent: '#1e3a8a',
      category: 'Insurance Agency',
      summary: 'A private office for insurance agents: clients, policies, KYC, renewals, commissions and claims in one secure app.',
      platforms: ['Web'],
      status: 'Demo on request',
      webAppUrl: '',
      highlights: [
        { title: 'Clients & KYC vault', text: 'Upload KYC once and reuse it; every version kept safely.' },
        { title: 'Policies & renewals', text: 'All policies with nominees and documents; renewal reminders so nothing lapses.' },
        { title: 'Collections & receipts', text: 'Record premium collections and give PDF receipts.' },
        { title: 'Remittances', text: 'Track what has been paid to each insurer.' },
        { title: 'Commissions & TDS', text: 'Commission and TDS worked out with the correct rates for each period.' },
        { title: 'Expenses & claims', text: 'Track office expenses and follow each claim to the end.' },
        { title: 'Bank-grade security', text: 'Encrypted PAN, strong passwords and verified sign-in.' },
      ],
      whoFor: 'Independent LIC and general insurance agents.',
    },
  ],
};
