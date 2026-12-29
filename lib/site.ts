export const site = {
  name: 'O-Max Staffing',
  tagline: 'Staff your office the smart way',
  mission:
    'Empowering skilled professionals through impactful outsourcing opportunities.',
  description:
    'O-Max Staffing builds dedicated bilingual teams in the Dominican Republic and Colombia for U.S. companies — and meaningful careers for skilled professionals.',
  phoneDR: '+1 (809) 841-1009',
  phoneDRHref: 'tel:+18098411009',
  phoneCO: '+57 315 915-5928',
  phoneCOHref: 'tel:+573159155928',
  emailSales: 'info@omaxstaffing.com',
  emailJobs: 'apply@omaxstaffing.com',
  whatsappDR: 'https://wa.me/message/XKORSIQNGS6PO1',
  whatsappCO: 'https://wa.me/message/NTOT7DBTUHZTB1',
  clientLogin: 'https://clients.omaxstaffing.com',
  applyUrl: 'https://clients.omaxstaffing.com/apply',
  openPositions: 'https://clients.omaxstaffing.com/jobs',
  socials: [
    { name: 'Instagram', href: 'https://www.instagram.com/omaxstaffingrd/' },
    { name: 'LinkedIn', href: 'https://do.linkedin.com/company/o-max-staffing' },
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100091641924726' },
    { name: 'WhatsApp', href: 'https://wa.me/message/XKORSIQNGS6PO1' }
  ],
  offices: [
    {
      city: 'Santiago de los Caballeros',
      country: 'Dominican Republic',
      lines: [
        'Calle Sánchez 77, Santiago de los Caballeros 51000',
        'C7VX+5CV, Av. Franco Bidó, Santiago de los Caballeros 51000'
      ]
    },
    {
      city: 'Puerto Plata',
      country: 'Dominican Republic',
      lines: ['Av. Manolo Tavarez Justo 1, Puerto Plata 57000']
    },
    {
      city: 'Bogotá',
      country: 'Colombia',
      lines: ['Ac. 85 #12-66, Bogotá, Colombia']
    }
  ],
  stats: [
    { value: '850+', label: 'Employees throughout our 5 offices' },
    { value: '5', label: 'Offices in Puerto Plata, Santiago & Bogotá' },
    { value: '10+', label: 'Years of operation driven by excellence' },
    { value: '100+', label: 'Happy clients that trust us' }
  ]
} as const;

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' }
] as const;

export const employeeQuotes = [
  {
    quote:
      'Working with O-Max Staffing has helped me grow professionally while collaborating with U.S.-based companies.',
    name: 'Ana Bell P.',
    role: 'Account Receivable Assistant',
    initials: 'AB'
  },
  {
    quote: 'O-Max gave me the opportunity of actually growing in a US-based company.',
    name: 'Eliezer T.',
    role: 'CFO Assistant',
    initials: 'ET'
  },
  {
    quote:
      "We have built an approachable, supportive, and committed community. Everyone's helping each other succeed.",
    name: 'Mayerling R.',
    role: 'Office Manager',
    initials: 'MR'
  }
] as const;

export const clientQuotes = [
  {
    quote:
      'O-Max gave us a full back-office team in two weeks. Costs dropped 55% and accuracy went up. It felt like hiring locally — without the headaches.',
    name: 'U.S. Home Services Operator',
    detail: 'Client since 2022 · 12 dedicated staff'
  },
  {
    quote:
      'Their agents communicate flawlessly in English and Spanish. Our response times halved and CSAT is at an all-time high.',
    name: 'E-commerce Brand Owner',
    detail: 'Client since 2023 · Support team of 8'
  }
] as const;
