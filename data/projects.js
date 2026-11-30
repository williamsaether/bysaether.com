const projects = [
  {
    "id": "codecore",
    "categories": ["App"],
    "name": "CodeCore",
    "short": "A QR and Barcode App",
    "description": "A barcode and QR code scanning app for organizing, saving, and accessing codes effortlessly.",
    "techStack": [
      "React Native",
      "Expo"
    ],
    "logoURL": "/images/codecore/logo.svg",
    "squareLogoURL": "/images/codecore/logo.svg",
    "showURL": '/images/codecore/overview.webp',
    "websiteLink": "https://codecore.bysaether.com",
    "appStore": {
      "apple": "https://apps.apple.com/app/codecore/id6739577598",
      "google": "https://play.google.com/store/apps/details?id=com.bysaether.codecore"
    },
    "details": {
      "overview": "CodeCore is designed to simplify the way you interact with barcodes and QR codes. With CodeCore, users can scan codes, assign them names, pin important ones, and organize them into lists.",
      "features": [
        "Scan barcodes and QR codes instantly.",
        "Save and organize codes into customizable lists.",
        "Pin your most-used codes for quick access.",
        "Open codes directly in supported websites, alternatively with device browser."
      ],
      "goals": "CodeCore was created with users in mind. It's a user-friendly, efficient, and visually appealing tool. And unlike other scanning apps, we don't push ads in your face."
    },
    "screenshots": [
      '/images/codecore/screenshots/home.webp',
      '/images/codecore/screenshots/mycodes.webp',
      '/images/codecore/screenshots/scanner.webp',
      '/images/codecore/screenshots/history.webp',
      '/images/codecore/screenshots/settings.webp',
    ]
  },
  {
    "id": "codegrab",
    "categories": ["Extension"],
    "name": "CodeGrab",
    "short": "Smart QR & Barcode Extension",
    "description": "Right-click to generate a QR or barcode from any number on a website, with domain-specific memory and offline capability.",
    "techStack": [
      "Chrome Extension",
      "Shadow DOM"
    ],
    "logoURL": "/images/codegrab/logo.svg",
    "squareLogoURL": "/images/codegrab/logo.svg",
    "showURL": "/images/codegrab/screenshots/screenshot1.webp",
    "websiteLink": "https://github.com/williamsaether/CodeGrab",
    "appStore": {
      "apple": "",
      "google": "",
      "chrome": "https://chromewebstore.google.com/detail/codegrab/doijgnjlnohblbcidlgnmkpjnfppcalp"
    },
    "details": {
      "overview": "CodeGrab is a lightweight browser extension that lets you instantly convert numbers or strings from any webpage into scannable barcodes or QR codes. Built with productivity in mind, it offers smart domain-based memory so you don’t have to keep selecting the same values over and over again.",
      "features": [
        "Right-click any number or string on a webpage to generate a QR code or barcode.",
        "Auto-memory: Remembers selectors for known websites to auto-generate codes.",
        "Minimized overlay UI that runs in a fully isolated Shadow DOM.",
        "Manual input mode for generating custom codes.",
        "Copy or download the generated codes as PNG.",
        "Fully client-side: No data is collected or sent anywhere.",
        "Powered by open-source libraries: finder, QRCode, JsBarcode."
      ],
      "goals": "The goal with CodeGrab was to create a fast, minimal, and private tool that lives in your browser. It’s ideal for logistics, verification, testing, or just quickly generating scannable codes without leaving the page."
    },
    "screenshots": [
      "/images/codegrab/screenshots/screenshot1.webp",
      "/images/codegrab/screenshots/screenshot2.webp",
    ]
  },
  {
    "id": "bysaether",
    "categories": ["Website","Design"],
    "name": "BySaether",
    "short": "Portfolio Website and Design",
    "description": "BySaether.com is a portfolio website for showcasing various projects to the public.",
    "techStack": [
      "Next.js",
      "React",
      "Vercel",
      "Adobe Illustrator",
    ],
    "logoURL": "/images/bysaether.svg",
    "squareLogoURL": "/images/bysaether-short.svg",
    "showURL": "/images/frontpage.webp",
    "websiteLink": "https://bysaether.com",
    "details": {
      "overview": "The BySaether website serves as the digital portfolio for BySaether, highlighting the company's projects, achievements, and brand identity. The design reflects a clean and professional style, showcasing both functionality and aesthetics.",
      "features": [
        "Static site generated with Next.js for performance and SEO.",
        "Custom design showcasing BySaether's branding.",
        "Dynamic projects page with filtering options.",
        "Contact form integrated with Mailgun"
      ],
      "design": {
        "primaryColors": ["#bfe2ff","#3da1ff","#fff"]
      }
    },
  },
  {
    "id": "portfolio",
    "categories": ["Design","Website"],
    "name": "William Sæther",
    "short": "Personal Portfolio Website",
    "description": "A personal portfolio website showcasing education, experience, and projects in a clean, interactive format.",
    "techStack": [
      "Next.js",
      "React",
      "Framer Motion",
      "Tailwind CSS",
      "Vercel"
    ],
    "logoURL": "/images/portfolio/bysaether.svg",
    "squareLogoURL": "/images/bysaether-short.svg",
    "showURL": "/images/portfolio/screenshots/frontpage.webp",
    "websiteLink": "https://william.bysaether.com",
    "details": {
      "overview": "William’s personal portfolio website is designed to highlight his background, experience, and projects in a structured and interactive way. It’s built as a modern, lightweight, and responsive static site with smooth animations and clean typography.",
      "features": [
        "Timeline-based sections for education and work experience.",
        "Dynamic project showcases with links to live demos and GitHub repositories.",
        "Framer Motion animations for smooth interactions.",
        "Fully responsive design optimized for both desktop and mobile.",
        "Hosted on Vercel for fast global performance."
      ],
      "goals": "The goal with william.bysaether.com is to provide a professional yet personal platform to showcase William’s work, attract opportunities, and build a cohesive digital identity alongside BySaether."
    },
    "screenshots": [
      "/images/portfolio/screenshots/frontpage.webp",
      "/images/portfolio/screenshots/projects.webp",
      "/images/portfolio/screenshots/experience.webp",
      "/images/portfolio/screenshots/education.webp"
    ]
  },
  {
    "id": "recigrab",
    "categories": ["App"],
    "name": "ReciGrab",
    "short": "Recipe Extraction & Cooking App",
    "description": "An app that turns social media recipes into clean, structured cooking instructions optimized for meal prep and daily cooking.",
    "techStack": [
      "React Native",
      "Expo",
      "SQLite",
      "OpenAI API"
    ],
    "logoURL": "/images/recigrab/logo.svg",
    "squareLogoURL": "/images/recigrab/logo.svg",
    "showURL": "/images/recigrab/overview.webp",
    "websiteLink": "https://recigrab.bysaether.com",
    "appStore": {
      "apple": "https://apps.apple.com/app/recigrab/id6756504828",
      "google": "https://play.google.com/store/apps/details?id=com.williamsaether.recigrab"
    },
    "details": {
      "overview": "ReciGrab is built for people who save recipes from Instagram, but want a clean and practical cooking experience. The app extracts ingredients and instructions using AI, then presents them in a structured, distraction-free format designed for real-world cooking and meal prep.",
      "features": [
        "Import recipes directly from social media and other web links.",
        "AI-powered extraction of ingredients and step-by-step instructions.",
        "Adjustable serving sizes with dynamic ingredient scaling.",
        "Categorization by meal type",
        "Dedicated cooking mode.",
        "Offline-first design using local storage."
      ],
      "goals": "The goal of ReciGrab is to remove friction between discovering recipes and actually cooking them. Instead of scrolling through videos or captions in the kitchen, or not knowing where to save social media recipes, users get a clean, reliable recipe format that supports everyday use."
    },
    "screenshots": [
      "/images/recigrab/screenshots/home.webp",
      "/images/recigrab/screenshots/recipes-order.webp",
      "/images/recigrab/screenshots/scan.webp",
      "/images/recigrab/screenshots/recipe-scroll.webp",
      "/images/recigrab/screenshots/cooking-mode.webp",
      "/images/recigrab/screenshots/search.webp",
      "/images/recigrab/screenshots/settings.webp",
      "/images/recigrab/screenshots/settings-conversion.webp",
    ]
  },
  {
    "id": "oneset",
    "categories": ["App"],
    "name": "OneSet",
    "short": "Workout Streaks",
    "description": "A minimal fitness streak app for building consistency with one quick set at a time.",
    "techStack": [
      "React Native",
      "Expo",
      "SQLite",
      "RevenueCat",
      "WidgetKit"
    ],
    "logoURL": "/images/oneset/logo-1024.png",
    "squareLogoURL": "/images/oneset/logo-1024.png",
    "showURL": "/images/oneset/overview.webp",
    "websiteLink": "https://oneset.bysaether.com",
    "appStore": {
      "apple": "https://apps.apple.com/app/oneset/id6779372858",
      "google": "https://play.google.com/store/apps/details?id=com.williamsaether.oneset"
    },
    "details": {
      "overview": "OneSet is built around a simple idea: doing one small activity consistently is better than overplanning and doing nothing. Users can track recurring activities like pushups, pullups, situps, squats, or anything custom, then build streaks through a fast daily flow.",
      "features": [
        "Track one or more recurring activities with daily, every-other-day, or custom schedules.",
        "Build streaks and view progress over time with calendar history.",
        "Set lightweight reminders that fit naturally into the day.",
        "Use Home Screen and Lock Screen widgets to keep streaks visible.",
        "Pause activities without losing the overall setup.",
        "Offline-first design with local storage."
      ],
      "goals": "The goal with OneSet is to make consistency feel easy. Instead of turning fitness tracking into a complex routine, the app focuses on one clear action, quick completion, and enough visibility to keep the habit alive."
    },
    "screenshots": [
      "/images/oneset/screenshots/home.webp",
      "/images/oneset/screenshots/setup.webp",
      "/images/oneset/screenshots/history-all.webp",
      "/images/oneset/screenshots/history-situps.webp",
      "/images/oneset/screenshots/homescreen-due.webp",
      "/images/oneset/screenshots/lock-screen.webp",
    ]
  },
  {
    "id": "ferne",
    "categories": ["App"],
    "name": "Ferne",
    "short": "Someday Places",
    "description": "A calm globe of the places you want to see someday, saved from the travel reels you love.",
    "techStack": [
      "React Native",
      "Expo",
      "SQLite",
      "MapLibre",
      "RevenueCat"
    ],
    "logoURL": "/images/ferne/logo-1024.png",
    "squareLogoURL": "/images/ferne/logo-1024.png",
    "showURL": "/images/ferne/overview.webp",
    "websiteLink": "https://ferne.bysaether.com",
    "appStore": {
      "apple": "https://apps.apple.com/app/ferne/id6839841784",
      "google": "https://play.google.com/store/apps/details?id=com.bysaether.ferne"
    },
    "details": {
      "overview": "Ferne turns saved travel reels into a personal map. Share a post from Instagram, TikTok or Facebook, and Ferne finds the places in it and puts them on your own globe, grouped by country, with the cover of the post you saved them from.",
      "features": [
        "Share a reel or paste a link, and Ferne finds the places in it.",
        "A drawn globe that zooms from the whole world down to the streets.",
        "Every place keeps the post it came from, with notes and links to Apple Maps and Google Maps.",
        "Mark places and countries as been.",
        "Share a list as text, or as a file for Google My Maps.",
        "No account: places are stored on the phone."
      ],
      "goals": "Ferne is for the someday trips, not this weekend. The goal is to keep the places people save from social media in one calm place, so they are there when it is time to plan."
    },
    "screenshots": [
      "/images/ferne/screenshots/globe.webp",
      "/images/ferne/screenshots/review.webp",
      "/images/ferne/screenshots/place.webp",
      "/images/ferne/screenshots/places.webp",
      "/images/ferne/screenshots/oia.webp",
      "/images/ferne/screenshots/countries.webp",
    ]
  },
]

export default projects;