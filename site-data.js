// ============================================================
//  EDIT THIS FILE to change company details and product info.
//  Every design reads from this one file.
//  Keep product text at overview level (no detailed scope).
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
      tamil: 'பூஜை டிராக்கர் ப்ரோ',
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
    },
    {
      id: 'vasool-pro',
      name: 'Vasool Pro',
      tamil: 'வசூல் ப்ரோ',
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
    },
    {
      id: 'finance-pro',
      name: 'Finance Pro',
      tamil: 'ஃபைனான்ஸ் ப்ரோ',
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
    },
    {
      id: 'insurance-agent-pro',
      name: 'Insurance Agent Pro',
      tamil: 'இன்சூரன்ஸ் ஏஜென்ட் ப்ரோ',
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
    },
  ],
};
