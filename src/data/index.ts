export const SERVICES = [
  { slug: "website-designing", title: "Website Designing", img: "/assets/images/website_design.jpg", desc: "Stunning, conversion-optimised websites engineered for performance and brand authority." },
  { slug: "software-development", title: "Software Development", img: "/assets/images/software_design.jpg", desc: "Bespoke software solutions from robust backends to elegant interfaces that scale." },
  { slug: "instagram-poster-design", title: "Instagram Poster Design", img: "/assets/images/instagram_poster.png", desc: "Scroll-stopping visual content crafted to amplify engagement and elevate your brand presence." },
  { slug: "logo-design", title: "Logo Design", img: "/assets/images/logo_design.png", desc: "Iconic brand marks that communicate identity, values, and vision at a single glance." },
  { slug: "app-design", title: "App Design", img: "/assets/images/app_design.png", desc: "Intuitive mobile and web app interfaces designed for delight, usability, and conversion." },
  { slug: "branding-identity", title: "Branding & Identity", img: "/assets/images/branding_identity.png", desc: "Cohesive visual identity systems from brand assets to launch-ready collateral that build instant recognition." },
  { slug: "web-hosting-maintenance", title: "Web Hosting & Maintenance", img: "/assets/images/domain_hosting_seo.png", desc: "Managed web hosting with ongoing maintenance, domain setup, premium DNS, security checks, backups, and SEO foundations that keep your website fast, visible, and trusted." },
  { slug: "whatsapp-marketing", title: "WhatsApp Marketing", img: "/assets/images/whatsapp_marketing.png", desc: "Personalised WhatsApp campaigns that reach customers directly and convert at exceptional rates." },
  { slug: "social-media-marketing", title: "Social Media Marketing", img: "/assets/images/social_media_marketing.png", desc: "Strategic social media management that builds community, drives engagement, and accelerates growth." },
  { slug: "google-business-setup", title: "Google Business Setup", img: "/assets/images/google_business_profile___business_email_setup.png", desc: "Optimised Google Business and professional email configuration to dominate local search." },
  { slug: "ai-chatbot-integration", title: "AI Chatbot Integration", img: "/assets/images/ai_chatbot_integration.png", desc: "Intelligent, conversational AI bots that automate support, qualify leads, and delight customers 24/7." },
  { slug: "api-integration-automation", title: "API Integration & Automation", img: "/assets/images/api_integration___automation.jpg", desc: "Seamless third-party integrations and workflow automation that eliminate bottlenecks and scale operations." },
  { slug: "e-commerce-development", title: "E-Commerce Development", img: "/assets/images/e_commerce_website.png", desc: "High-converting e-commerce platforms engineered for seamless shopping experiences and maximum revenue." },
]

export const SERVICE_DETAILS = [
  {
    slug: "website-designing",
    title: "Website Designing Packages",
    price: "Starting from ₹2,499",
    summary: "Professional website packages for creators, startups, and growing brands.",
    packages: [
      {
        name: "Portfolio Website",
        price: "Starting from ₹2,499",
        description: "Ideal for individuals, freelancers, and creators who want to showcase their work with clarity and professionalism. This package focuses on clean design, smooth navigation, and a strong personal brand presence.",
        includes: ["Up to 5 Pages (Home, About, Portfolio, Services, Contact)", "Mobile Responsive Design", "Clean & Modern UI", "Contact Form Integration", "Social Media Integration", "Basic SEO Setup", "Fast Loading Performance"],
      },
      {
        name: "Basic Website",
        price: "Starting from ₹2,999",
        description: "Designed for small businesses and startups looking to establish a credible online presence. This package delivers a professional website with essential features to present your services effectively.",
        includes: ["Up to 6 Pages", "Mobile Responsive Design", "Professional Layout & Structure", "Contact Form + WhatsApp Integration", "Basic SEO Optimization", "Speed Optimization"],
      },
      {
        name: "Standard Website",
        price: "Starting from ₹3,999",
        description: "A complete business website solution with enhanced design and performance. Built to engage users, improve interaction, and convert visitors into customers.",
        includes: ["Up to 8 Pages", "Custom UI/UX Design", "Advanced Animations & Interactions", "WhatsApp Chat Integration", "On-Page SEO Optimization", "Performance Optimization", "Google Analytics Setup"],
      },
      {
        name: "Premium Website",
        price: "Starting from ₹6,499",
        description: "A high-end, fully customized website crafted for brands that demand excellence. This package delivers premium design, advanced functionality, and a strong focus on conversions and scalability.",
        includes: ["Up to 12 Pages", "Fully Custom UI/UX Design", "Advanced Animations & Micro Interactions", "Lead Capture Forms & Conversion Optimization", "WhatsApp + Email Integration", "Advanced SEO Setup", "Speed & Performance Optimization", "Security Enhancements", "Priority Support"],
      },
    ],
    addons: ["Extra Page - ₹150/page", "Blog Setup - ₹999", "Payment Gateway Integration - ₹2,499", "Admin Panel Setup - ₹3,499"],
  },
  { slug: "software-development", title: "Software Development", price: "Custom Pricing (Starting from ₹19,999)", summary: "We develop robust, scalable software solutions engineered to streamline operations and accelerate business growth. From custom dashboards to enterprise-grade systems, our solutions are built with clean architecture, high security standards, and future-ready scalability in mind." },
  { slug: "instagram-poster-design", title: "Instagram Poster Design", price: "₹599 (2 Designs)", summary: "Stand out on social media with high-impact, professionally designed Instagram creatives. We design visually engaging posters that align with your brand tone, capture attention instantly, and improve engagement across your audience." },
  { slug: "logo-design", title: "Logo Design", price: "Starting from ₹499", summary: "Your logo is the face of your brand. We design memorable, timeless logos that communicate your brand's essence with clarity and sophistication. Each concept is strategically crafted to ensure uniqueness, versatility, and strong visual identity." },
  { slug: "app-design", title: "App Design (UI/UX)", price: "Starting from ₹9,999", summary: "We design intuitive, user-centric mobile and web app interfaces that enhance user experience and maximize engagement. Our UI/UX process focuses on usability, aesthetics, and seamless interaction to create delightful digital experiences." },
  { slug: "branding-identity", title: "Branding & Identity", price: "Starting from ₹1,899", summary: "Build a powerful and consistent brand presence with our complete branding solutions. We create cohesive visual identity systems including color palettes, typography, brand guidelines, and marketing assets that ensure your brand stands out and remains instantly recognizable across all platforms." },
  {
    slug: "web-hosting-maintenance",
    title: "Web Hosting & Maintenance",
    price: "3 Pricing Tiers",
    summary: "We provide secure, high-performance hosting and ongoing maintenance to ensure your website remains fast, reliable, and protected at all times.",
    tiers: [
      { name: "Basic Hosting", price: "₹2,499/year", description: "Reliable hosting with essential performance and uptime." },
      { name: "Standard Hosting + Maintenance", price: "₹3,999/year", description: "Includes backups, updates, and basic security monitoring." },
      { name: "Premium Hosting + Maintenance", price: "₹5,999/year", description: "Advanced security, priority support, performance optimization, and regular monitoring." },
    ],
  },
  { slug: "whatsapp-marketing", title: "WhatsApp Marketing", price: "Starting from ₹1,499", summary: "Reach your customers directly with personalized WhatsApp campaigns designed to boost engagement and conversions. We set up automated workflows, broadcast systems, and targeted messaging strategies for maximum impact." },
  { slug: "social-media-marketing", title: "Social Media Marketing", price: "Starting from ₹2,999/month", summary: "Grow your brand presence with strategic social media management. We create engaging content, manage posting schedules, and optimize campaigns to build a strong community and drive consistent growth." },
  { slug: "google-business-setup", title: "Google Business Setup", price: "₹999", summary: "Enhance your local visibility with a professionally optimized Google Business profile. We ensure your business is fully configured, verified, and optimized to rank higher in local search results." },
  { slug: "ai-chatbot-integration", title: "AI Chatbot Integration", price: "Starting from ₹4,999", summary: "Automate customer interactions with intelligent AI chatbots that handle inquiries, qualify leads, and provide 24/7 support-improving efficiency and customer satisfaction." },
  { slug: "api-integration-automation", title: "API Integration & Automation", price: "Starting from ₹4,999", summary: "Streamline your business processes with seamless API integrations and automation workflows. We connect your tools and systems to eliminate manual tasks and improve operational efficiency." },
  { slug: "e-commerce-development", title: "E-Commerce Development", price: "Starting from ₹9,999", summary: "We build high-converting e-commerce platforms with secure payment gateways, smooth user experience, and scalable architecture-designed to maximize sales and customer retention." },
]

export const PROJECTS = [
  { icon: "PAY", name: "Monisha Payroll System", client: "Monisha Security Agency", tag: "Software", desc: "Custom payroll management system for a growing security firm with automated payslips, attendance tracking, tax compliance, and an employee management portal.", tech: ["React", "Node.js", "PostgreSQL", "PDF Engine"] },
  { icon: "ECM", name: "Yazhini's Soap Store", client: "Yazhini's Enterprise", tag: "E-Commerce", desc: "Premium e-commerce storefront for artisanal soap products with product catalogues, secure payment gateway, order management, and WhatsApp integration.", tech: ["Shopify", "Custom Theme", "Payment Gateway", "WhatsApp API"] },
  { icon: "WEB", name: "Shree Maruthi Constructions", client: "Shree Maruthi Construction", tag: "Website", desc: "Professional corporate website showcasing project portfolios, services, and inquiry management for an established construction company. SEO-optimised for local search.", tech: ["HTML/CSS", "JavaScript", "SEO", "CMS"] },
  { icon: "SEC", name: "A9 Security Portal", client: "A9 Security & Allied Services", tag: "Website", desc: "Corporate identity website for a professional security firm with service listings, client portal, deployment tracking, and inquiry management.", tech: ["React", "Firebase", "Tailwind", "Admin Panel"] },
  { icon: "ID", name: "Monisha Security Website", client: "Monisha Security Agency", tag: "Website", desc: "Full brand overhaul and corporate website for a multi-branch security agency with automated HR workflows, client onboarding, and a professional brand identity.", tech: ["Next.js", "Framer Motion", "CMS", "SEO"] },
  { icon: "EC", name: "Hot Wheels", client: "M Raju", tag: "E-Commerce Website", desc: "A polished car-toys e-commerce website built to present collectible products with strong visual appeal, clear browsing, and a purchase-ready customer journey.", tech: [] },
  { icon: "3D", name: "Akkara Designs", client: "S Suresh", tag: "3D AI Architect Website", desc: "A premium architecture-focused web experience shaped around 3D presentation, AI-assisted design storytelling, and an elegant portfolio flow for high-value project inquiries.", tech: [] },
  { icon: "LG", name: "Selvam Garments", client: "J R Selvakumar", tag: "Logo Design", desc: "A refined logo identity designed for a garments brand, balancing memorability, commercial clarity, and versatile use across packaging, signage, and digital channels.", tech: [] },
  { icon: "PF", name: "NspTechra", client: "Poorini V", tag: "Portfolio Website", desc: "A clean personal portfolio website crafted to showcase skills, work, and professional credibility with a focused layout and confident brand presence.", tech: [] },
]

export const TESTIMONIALS = [
  { name: "J R Selvakumar", role: "Director - Monisha Security Agency", service: "Payroll Software", quote: "Tempest transformed our entire payroll process. What used to take days is now done in minutes. The software is incredibly intuitive, and the team's attention to detail is second to none. Exceptional value, exceptional work." },
  { name: "B Lakshmi", role: "Founder - Yazhini's Enterprise", service: "E-Commerce Website", quote: "Our online store built by Tempest has exceeded every expectation. Orders are flowing in, the design represents our brand beautifully, and customers consistently compliment how easy it is to shop. Highly professional team." },
  { name: "R Shenthil", role: "Director - Shree Maruthi Construction", service: "Construction Website", quote: "We needed a website that reflected the stature of our firm. Tempest delivered beyond what we imagined - a powerful, SEO-driven website that has brought us genuine business inquiries every week." },
  { name: "Yuvaraj", role: "MD - A9 Security & Allied Services", service: "A9 Security Website", quote: "From the initial consultation to the final launch, Tempest was professional, responsive, and truly understood our industry. Our website now commands the trust and authority our brand deserves." },
  { name: "J R Selvakumar", role: "Director - Monisha Security Agency", service: "Corporate Website", quote: "We've worked with Tempest on multiple projects and they never disappoint. Their ability to blend stunning design with solid technical execution is rare. They are our go-to partner for all things digital." },
  { name: "M Raju", role: "Owner - Hot Wheels", service: "E-Commerce Website", quote: "Tempest gave our car-toys store the premium look we wanted. The product presentation feels sharp, the shopping flow is simple, and the site has helped customers understand our collection much faster." },
  { name: "S Suresh", role: "Founder - Akkara Designs", service: "3D AI Architect Website", quote: "Our architecture work needed a website that felt modern, visual, and technically refined. Tempest delivered a polished experience that presents our concepts with the level of quality our clients expect." },
  { name: "J R Selvakumar", role: "Founder - Selvam Garments", service: "Logo Design", quote: "The logo Tempest created for Selvam Garments feels clean, confident, and easy to remember. It works beautifully across our brand materials and gives the business a more established identity." },
  { name: "Poorini V", role: "Founder - NspTechra", service: "Portfolio Website", quote: "Tempest shaped my portfolio into a professional digital presence with clarity and elegance. The website now communicates my work, personality, and credibility in a way that feels truly premium." },
]

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Reviews", href: "#testimonials" },
]

export const STATS = [
  { count: 50, suffix: "+", label: "Projects Delivered" },
  { count: 30, suffix: "+", label: "Happy Clients" },
  { count: 13, suffix: "+", label: "Services Offered" },
  { count: 100, suffix: "%", label: "Client Satisfaction" },
]

export const WHY_CARDS = [
  { icon: "01", title: "Speed Without Compromise", desc: "We deliver with disciplined planning, focused execution, and quality checks at every milestone." },
  { icon: "02", title: "Strategy-Led Design", desc: "Every interface decision is shaped around your audience, business goals, and conversion intent." },
  { icon: "03", title: "End-to-End Security", desc: "SSL, secure deployment practices, backups, and trust signals are built into the delivery process." },
  { icon: "04", title: "Future-Ready Technology", desc: "We choose modern, scalable foundations that support growth instead of slowing your company later." },
  { icon: "05", title: "Transparent Partnership", desc: "Clear timelines, direct communication, and complete visibility keep your project moving confidently." },
  { icon: "06", title: "Measurable Growth", desc: "Creative decisions are connected to business outcomes such as leads, retention, visibility, and revenue." },
  { icon: "07", title: "Premium Brand Discipline", desc: "Your visuals, messaging, website, and customer journey are shaped into one consistent brand experience." },
  { icon: "08", title: "Launch-Ready Confidence", desc: "Every build is prepared for real users with responsive polish, performance checks, and guided post-launch support." },
  { icon: "09", title: "Conversion-Focused Craft", desc: "We shape content, layout, and interaction around the actions that matter most: inquiries, purchases, trust, and repeat engagement." },
  { icon: "10", title: "Long-Term Digital Care", desc: "After launch, we help your digital presence stay refined, secure, and relevant as your audience and business needs evolve." },
]
