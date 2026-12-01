export const projectsByLanguage = {
  "tr": [
    {
      "no": "01",
      "slug": "iot-siber-guvenlik",
      "featured": true,
      "title": "IoT Siber Güvenlik Platformu",
      "type": "TÜBİTAK 2209-A",
      "image": "/11.jpeg",
      "meta": "GAN · IoT · ASP.NET",
      "technologies": [
        "GAN",
        "IoT",
        "ASP.NET"
      ],
      "text": "Yapay zekâ destekli siber güvenlik eğitim ve test platformu.",
      "github": "https://github.com/SedanurCeylan/tubitakprojesi",
      "link": "https://ieeexplore.ieee.org/document/10778718",
      "linkLabel": "Makale"
    },
    {
      "no": "02",
      "slug": "kripto-paneli",
      "title": "Kripto Para Takip Platformu",
      "type": "Turkcell 4.0 Frontend Bootcamp",
      "image": "/1.jpeg",
      "meta": "Next.js · Firebase · API",
      "technologies": [
        "Next.js",
        "Firebase",
        "API"
      ],
      "text": "CoinMarketCap verileriyle piyasa takibi, favoriler, portföy yönetimi ve kullanıcı doğrulama.",
      "github": "https://github.com/SedanurCeylan/TurkcellFinal",
      "link": "https://cryptoproject-ten.vercel.app/en",
      "linkLabel": "Canlı site"
    },
    {
      "no": "03",
      "slug": "eticaret-sistemi",
      "title": "E-Ticaret Yönetim Sistemi",
      "type": "Web sistemleri",
      "image": "/yakında.jpg",
      "meta": "ASP.NET · EF Core · Identity",
      "technologies": [
        "ASP.NET 9",
        "EF Core",
        "SQLite",
        "Identity"
      ],
      "text": "Ürün listeleme, sepet, sipariş ve admin paneli; Code-First veri modeli ve Identity kullanıcı yönetimi.",
      "github": "https://github.com/SedanurCeylan/eticaret-v1",
      "link": "https://youtu.be/MT3d4ME_MZc",
      "linkLabel": "Demo"
    }
  ],
  "en": [
    {
      "no": "01",
      "slug": "iot-siber-guvenlik",
      "featured": true,
      "title": "IoT Cybersecurity Platform",
      "type": "TÜBİTAK 2209-A",
      "image": "/11.jpeg",
      "meta": "GAN · IoT · ASP.NET",
      "technologies": [
        "GAN",
        "IoT",
        "ASP.NET"
      ],
      "text": "An AI-powered cybersecurity education and testing platform.",
      "github": "https://github.com/SedanurCeylan/tubitakprojesi",
      "link": "https://ieeexplore.ieee.org/document/10778718",
      "linkLabel": "Publication"
    },
    {
      "no": "02",
      "slug": "kripto-paneli",
      "title": "Cryptocurrency Tracking Platform",
      "type": "Turkcell 4.0 Frontend Bootcamp",
      "image": "/1.jpeg",
      "meta": "Next.js · Firebase · API",
      "technologies": [
        "Next.js",
        "Firebase",
        "API"
      ],
      "text": "Market tracking with CoinMarketCap data, favorites, portfolio management and user authentication.",
      "github": "https://github.com/SedanurCeylan/TurkcellFinal",
      "link": "https://cryptoproject-ten.vercel.app/en",
      "linkLabel": "Live site"
    },
    {
      "no": "03",
      "slug": "eticaret-sistemi",
      "title": "E-commerce Management System",
      "type": "Web systems",
      "image": "/yakında.jpg",
      "meta": "ASP.NET · EF Core · Identity",
      "technologies": [
        "ASP.NET 9",
        "EF Core",
        "SQLite",
        "Identity"
      ],
      "text": "Product listings, cart, orders and administration with a Code-First data model and Identity user management.",
      "github": "https://github.com/SedanurCeylan/eticaret-v1",
      "link": "https://youtu.be/MT3d4ME_MZc",
      "linkLabel": "Demo"
    }
  ]
};

export function getFeaturedProject(language) {
 const projects = projectsByLanguage[language] ?? projectsByLanguage.tr;
 return projects.find(project => project.featured) ?? projects[0];
}
