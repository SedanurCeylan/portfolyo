import { interfaceCopy } from "@/data/interfaceCopy";
import { projectsByLanguage } from "@/data/projects";

export const defaultSiteContent = {
  "tr": {
    "hero": {
      "firstName": "Sedanur",
      "lastName": "Ceylan",
      "role": "Bilgisayar Mühendisi",
      "fields": "Siber Güvenlik · Yazılım · Veri Analizi",
      "projects": "Projeler",
      "cv": "CV",
      "network": "Proje Ağı"
    },
    "about": {
      "label": "Hakkımda",
      "title": "Merhaba, ben Sedanur.",
      "body": "Siber güvenlik, yazılım geliştirme ve veri analizi alanlarında deneyim sahibi bir bilgisayar mühendisiyim. Güvenlik operasyonları, log ve alarm analizi, tehdit tespiti ve yazılım geliştirme süreçlerinde görev aldım.",
      "body2": "Bilgisayar mühendisliği alanında tezli yüksek lisansıma devam ediyorum. Teknik yetkinliklerimi ve analitik problem çözme becerilerimi geliştirmeyi sürdürüyorum.",
      "location": "Isparta, Türkiye",
      "image": "/foto.jpeg",
      "skills": [
        "Splunk SIEM",
        "ASP.NET",
        "Next.js",
        "GAN"
      ]
    },
    "experience": {
      "label": "03 / Deneyim",
      "title": "Çalışma geçmişi",
      "open": "Detayı aç",
      "items": [
        {
          "period": "11.2026",
          "company": "MetaCyber",
          "role": "SOC Analisti (L1) · COP31 · Proje Bazlı",
          "text": "COP31 – BM İklim Değişikliği Konferansı kapsamında SIEM ile güvenlik olaylarını izledim; log ve alarm analizi, tehdit tespiti ve olay incelemelerinde görev aldım. Ağ ve uç nokta güvenliği analizleri ile olay raporlamasına katkı sağladım.",
          "tags": [
            "SIEM",
            "SOC",
            "Incident Analysis"
          ]
        },
        {
          "period": "09.2025 — 09.2026",
          "company": "Deep Think Technology",
          "role": "Bilgisayar Mühendisi",
          "text": "TÜBİTAK destekli Ar-Ge projesinde veri toplama, analiz ve görüntü işleme süreçleri; Nextion arayüzleri ve ASP.NET uygulamaları.",
          "tags": [
            "Computer Vision",
            "Data Analysis",
            "Embedded UI",
            "ASP.NET"
          ]
        },
        {
          "period": "10.2024 — 01.2025",
          "company": "Newky Bilgisayar ve Ağ Güvenliği",
          "role": "Stajyer Mühendis",
          "text": "Otomotiv sistemlerine yönelik saldırı veri setlerinde zafiyet ve tehdit sınıflandırması.",
          "tags": [
            "Automotive Security",
            "Dataset Analysis",
            "Threat Classification"
          ]
        },
        {
          "period": "07.2023 — 08.2023",
          "company": "İnterProbe Bilgi Teknolojileri",
          "role": "Stajyer Mühendis",
          "text": "Siber Operasyonlar Merkezi'nde OSINT tabanlı tehdit verisi toplama ve değerlendirme.",
          "tags": [
            "OSINT",
            "Threat Intelligence",
            "SOC"
          ]
        },
        {
          "period": "07.2022 — 08.2022",
          "company": "Bilgi Teknolojileri ve İletişim Kurumu (BTK)",
          "role": "Stajyer Mühendis",
          "text": "Sunucu sistemleri, kötü amaçlı yazılımlar ve sızma testleri üzerine eğitim aldım. Fetih Cyber Talimhane platformunda siber saldırı senaryolarını inceledim.",
          "tags": [
            "Penetration Testing",
            "Malware",
            "Server Systems"
          ]
        }
      ]
    },
    "education": {
      "label": "04 / Eğitim",
      "title": "Akademik altyapı.",
      "items": [
        {
          "period": "01.2026 — Günümüz",
          "degree": "Bilgisayar Mühendisliği",
          "type": "Tezli Yüksek Lisans",
          "school": "Isparta Uygulamalı Bilimler Üniversitesi"
        },
        {
          "period": "10.2020 — 06.2024",
          "degree": "Bilgisayar Mühendisliği",
          "type": "Lisans · GNO 3.10",
          "school": "Süleyman Demirel Üniversitesi"
        }
      ]
    },
    "footer": {
      "label": "Bir sonraki projede",
      "line1": "Birlikte değer",
      "line2": "üretelim.",
      "mailLabel": "E-posta gönder",
      "email": "sdnrcyln2@gmail.com",
      "github": "https://github.com/SedanurCeylan",
      "instagram": "",
      "linkedin": "https://www.linkedin.com/in/sedanur-ceylan-190702/",
      "top": "Başa dön"
    },
    "skills": {
      "label": "Beceriler",
      "subtitle": "Üretirken kullandığım teknolojiler.",
      "categories": [
        {
          "key": "security",
          "title": "Siber Güvenlik",
          "skills": [
            "Splunk SIEM",
            "Splunk SOAR",
            "VMware Carbon Black EDR",
            "Cisco XDR"
          ]
        },
        {
          "key": "languages",
          "title": "Programlama Dilleri",
          "skills": [
            "C#",
            "JavaScript",
            "HTML5",
            "CSS3 / SCSS"
          ]
        },
        {
          "key": "web",
          "title": "Web Teknolojileri",
          "skills": [
            "React",
            "Next.js",
            "Bootstrap",
            "ASP.NET"
          ]
        },
        {
          "key": "tools",
          "title": "Araçlar ve Sistemler",
          "skills": [
            "Linux",
            "Git",
            "Arduino",
            "QT Creator",
            "Nextion Editor"
          ]
        }
      ]
    },
    "publications": {
      "label": "Yayınlar",
      "title": "Araştırmadan yayına.",
      "items": [
        {
          "period": "13.12.2024",
          "title": "Cyber Security Training with Generative Artificial Intelligence Supported Web Platform Using IoT Cyber Threat Scenarios",
          "organization": "2024 Cyber Awareness and Research Symposium (CARS), IEEE",
          "text": "IoT ağ trafiği veri kümeleri ön işlenerek GAN modeliyle sentetik normal ve zararlı trafik örnekleri üretildi. Bu örnekler web platformunda siber tehditleri tanıma ve sınıflandırma senaryolarında kullanıldı.",
          "url": "https://ieeexplore.ieee.org/document/10778718"
        }
      ]
    },
    "certifications": {
      "label": "Eğitimler ve Sertifikalar",
      "title": "Sürekli öğrenme.",
      "items": [
        {
          "title": "TURKCELL 4.0 Geleceği Yazanlar Frontend Bootcamp",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "Siber Vatan Bootcamp",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "BTK Siber Güvenlik Eğitimi ve Fetih Siber Eğitim Programı",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "Robot Uygulamaları (e-devlet)",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "Siber Vatan: Beyaz Şapkalı Hacker ve Linux, Penetrasyon Testi, Kötü Amaçlı Yazılım Analizi ve Tersine Mühendislik, Uygulamalı Web Güvenliği",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "Siber Güvenlik Kümesi Yaz Kampı — Ağ ve Uygulama Penetrasyon Testi",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "Derin Öğrenme ile Görüntü İşleme: Python OpenCV Keras (Gİ-2)",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        }
      ]
    }
  },
  "en": {
    "hero": {
      "firstName": "Sedanur",
      "lastName": "Ceylan",
      "role": "Computer Engineer",
      "fields": "Cybersecurity · Software · Data Analysis",
      "projects": "Projects",
      "cv": "CV",
      "network": "Project Network"
    },
    "about": {
      "label": "About",
      "title": "Hi, I'm Sedanur.",
      "body": "I am a computer engineer with experience in cybersecurity, software development and data analysis. My work spans security operations, log and alert analysis, threat detection and software development.",
      "body2": "I am pursuing a thesis-based master’s degree in computer engineering while continuing to develop my technical and analytical problem-solving skills.",
      "location": "Isparta, Türkiye",
      "image": "/foto.jpeg",
      "skills": [
        "Splunk SIEM",
        "ASP.NET",
        "Next.js",
        "GAN"
      ]
    },
    "experience": {
      "label": "03 / Experience",
      "title": "Work history",
      "open": "Open details",
      "items": [
        {
          "period": "11.2026",
          "company": "MetaCyber",
          "role": "SOC Analyst (L1) · COP31 · Project-based",
          "text": "Monitored security events through SIEM for COP31, the UN Climate Change Conference. Performed log and alert analysis, threat detection and incident investigation, contributing to network and endpoint security analysis and incident reporting.",
          "tags": [
            "SIEM",
            "SOC",
            "Incident Analysis"
          ]
        },
        {
          "period": "09.2025 — 09.2026",
          "company": "Deep Think Technology",
          "role": "Computer Engineer",
          "text": "Data collection, analysis and computer-vision workflows in a TÜBİTAK-funded R&D project; Nextion interfaces and ASP.NET applications.",
          "tags": [
            "Computer Vision",
            "Data Analysis",
            "Embedded UI",
            "ASP.NET"
          ]
        },
        {
          "period": "10.2024 — 01.2025",
          "company": "Newky Bilgisayar ve Ağ Güvenliği",
          "role": "Engineering Intern",
          "text": "Vulnerability and threat classification across automotive attack datasets.",
          "tags": [
            "Automotive Security",
            "Dataset Analysis",
            "Threat Classification"
          ]
        },
        {
          "period": "07.2023 — 08.2023",
          "company": "InterProbe Information Technologies",
          "role": "Engineering Intern",
          "text": "OSINT-based threat data collection and assessment within the Security Operations Center.",
          "tags": [
            "OSINT",
            "Threat Intelligence",
            "SOC"
          ]
        },
        {
          "period": "07.2022 — 08.2022",
          "company": "Bilgi Teknolojileri ve İletişim Kurumu (BTK)",
          "role": "Engineering Intern",
          "text": "Trained in server systems, malware and penetration testing. Studied cyberattack scenarios on the Fetih Cyber Talimhane platform.",
          "tags": [
            "Penetration Testing",
            "Malware",
            "Server Systems"
          ]
        }
      ]
    },
    "education": {
      "label": "04 / Education",
      "title": "Academic foundation.",
      "items": [
        {
          "period": "01.2026 — Present",
          "degree": "Computer Engineering",
          "type": "M.Sc. · Thesis",
          "school": "Isparta University of Applied Sciences"
        },
        {
          "period": "10.2020 — 06.2024",
          "degree": "Computer Engineering",
          "type": "B.Sc. · GPA 3.10",
          "school": "Süleyman Demirel University"
        }
      ]
    },
    "footer": {
      "label": "For the next project",
      "line1": "Let's create",
      "line2": "value together.",
      "mailLabel": "Send an email",
      "email": "sdnrcyln2@gmail.com",
      "github": "https://github.com/SedanurCeylan",
      "instagram": "",
      "linkedin": "https://www.linkedin.com/in/sedanur-ceylan-190702/",
      "top": "Back to top"
    },
    "skills": {
      "label": "Skills",
      "subtitle": "Technologies I use to build products.",
      "categories": [
        {
          "key": "security",
          "title": "Cybersecurity",
          "skills": [
            "Splunk SIEM",
            "Splunk SOAR",
            "VMware Carbon Black EDR",
            "Cisco XDR"
          ]
        },
        {
          "key": "languages",
          "title": "Programming Languages",
          "skills": [
            "C#",
            "JavaScript",
            "HTML5",
            "CSS3 / SCSS"
          ]
        },
        {
          "key": "web",
          "title": "Web Technologies",
          "skills": [
            "React",
            "Next.js",
            "Bootstrap",
            "ASP.NET"
          ]
        },
        {
          "key": "tools",
          "title": "Tools and Systems",
          "skills": [
            "Linux",
            "Git",
            "Arduino",
            "QT Creator",
            "Nextion Editor"
          ]
        }
      ]
    },
    "publications": {
      "label": "Publications",
      "title": "From research to publication.",
      "items": [
        {
          "period": "13.12.2024",
          "title": "Cyber Security Training with Generative Artificial Intelligence Supported Web Platform Using IoT Cyber Threat Scenarios",
          "organization": "2024 Cyber Awareness and Research Symposium (CARS), IEEE",
          "text": "Preprocessed IoT network traffic datasets and generated synthetic normal and malicious traffic with a GAN model. Used these samples in web-based cyber threat recognition and classification scenarios.",
          "url": "https://ieeexplore.ieee.org/document/10778718"
        }
      ]
    },
    "certifications": {
      "label": "Training and Certificates",
      "title": "Continuous learning.",
      "items": [
        {
          "title": "TURKCELL 4.0 Geleceği Yazanlar Frontend Bootcamp",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "Siber Vatan Bootcamp",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "BTK Siber Güvenlik Eğitimi ve Fetih Siber Eğitim Programı",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "Robot Uygulamaları (e-devlet)",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "Siber Vatan: Beyaz Şapkalı Hacker ve Linux, Penetrasyon Testi, Kötü Amaçlı Yazılım Analizi ve Tersine Mühendislik, Uygulamalı Web Güvenliği",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "Siber Güvenlik Kümesi Yaz Kampı — Ağ ve Uygulama Penetrasyon Testi",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        },
        {
          "title": "Derin Öğrenme ile Görüntü İşleme: Python OpenCV Keras (Gİ-2)",
          "organization": "",
          "period": "",
          "text": "",
          "url": ""
        }
      ]
    }
  }
};

defaultSiteContent.tr.projects = projectsByLanguage.tr;
defaultSiteContent.en.projects = projectsByLanguage.en;

for (const language of ["tr", "en"]) {
  const t = defaultSiteContent[language];
  t.interface = interfaceCopy[language];
  t.brand = { initials: "SC", copyright: "© 2026 Sedanur Ceylan" };
  t.appearance = { heroBackground: "/meadow-wallpaper.jpg", projectsBackground: "/meadow-wallpaper.jpg", footerBackground: "/meadow-wallpaper.jpg" };
  t.skills.title = language === "tr" ? "FİKİRLERİ ÜRÜNE\nDÖNÜŞTÜREN BECERİLER" : "SKILLS THAT TURN\nIDEAS INTO PRODUCTS";
  t.seo = { title: "Sedanur Ceylan | " + t.hero.role, description: t.about.body, image: "/og.png" };
  t.sections = [
    { key: "hero", title: "Karşılama", visible: true },
    { key: "skills", title: "Beceriler", visible: true },
    { key: "about", title: "Hakkımda", visible: true },
    { key: "projects", title: "Projeler", visible: true },
    { key: "experience", title: "Deneyim", visible: true },
    { key: "education", title: "Eğitim", visible: true },
    { key: "publications", title: "Yayınlar", visible: true },
    { key: "certifications", title: "Sertifikalar", visible: true }
  ];
  t.footer.visible = true;
  t.projects = t.projects.map(project => ({ ...project, visible: project.visible !== false, featured: Boolean(project.featured), externalUrl: project.externalUrl || "", github: project.github || "", link: project.link || "", linkLabel: project.linkLabel || "", gallery: [] }));
}

for (const language of ["tr", "en"]) {
  const t = defaultSiteContent[language];
  delete t.hero.projects;
  delete t.hero.cv;
  delete t.hero.network;
  delete t.experience.open;
  delete t.interface.skills;
}
