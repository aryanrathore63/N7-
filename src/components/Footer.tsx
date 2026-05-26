const footerLinks = {
  Solutions: [
    'Core Banking CB7',
    'Digital Banking N7',
    'Open Banking',
    'Loan Origination System',
    'Loan Management System',
    'Digital Transformation',
  ],
  'N7 Banking': ['About Us', 'Solutions', 'Contact', 'Company', 'Careers', 'Insights', 'Core Team'],
  'Our Socials': ['LinkedIn', 'X'],
};

const offices = [
  ['London', 'Linktia Infosystems Ltd — CB7, 26 Main Road Sundridge, TN14 6EP, England, United Kingdom.'],
  ['Dubai', 'Linktia Infosystems Ltd — CB7, Jumeirah Business Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates.'],
  ['Pune', 'Linktia Infosystems Ltd — CB7, Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India.'],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#001014] section-pad">
      <div className="site-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_0.9fr_0.9fr_0.8fr]">
          <div className="flex flex-col justify-between">
            <p className="text-[120px] font-semibold leading-none text-[#00b4fd] sm:text-[160px]">N7</p>
            <p className="max-w-[340px] text-[11px] leading-[1.8] text-[#e9f4f9]/55">
              Copyright © 2022 by Linktia Infosystems Limited — CB7 and N7 as Commercial Brand — Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="mb-5 text-[13px] font-medium text-[#e9f4f9] uppercase tracking-[0.18em]">
                {title}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="flex items-center justify-between gap-3 text-[13px] leading-[1.6] text-[#e9f4f9]/65 transition hover:text-[#e9f4f9]">
                      <span>{link}</span>
                      <span className="text-[#00b4fd]">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-3">
          {offices.map(([city, address]) => (
            <div key={city}>
              <p className="mb-3 text-[13px] font-medium text-[#e9f4f9]">{city}</p>
              <p className="text-[12px] leading-[1.8] text-[#e9f4f9]/55">{address}</p>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
