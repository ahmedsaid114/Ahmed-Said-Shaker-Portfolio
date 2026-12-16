// Add new portfolio entries to both lists below. Fill repoUrl and/or liveUrl
// when you have a public GitHub repository or a deployed demo.
window.portfolioProjects = {
  en: [
    {
      number: "01", type: "E-COMMERCE", title: "E-Commerce Web Application",
      description: "An ASP.NET Core MVC shopping platform with separate experiences for administrators, customers, and identity flows.",
      points: ["Product, brand, category, and cart management backed by SQL Server.", "EF Core code-first migrations and a generic Repository pattern.", "OTP account verification, custom validation, and administration screens."],
      tags: ["ASP.NET Core MVC", "EF Core", "SQL Server", "Identity"],
      repoUrl: "https://github.com/ahmedsaid114/EcommerceSystem"
    },
    {
      number: "02", type: "CINEMA / BOOKING", title: "CineVerse — Cinema Ticket Booking",
      description: "A cinema ticket booking web application with role-based access and a structured data layer.",
      points: ["Customer, Admin, and SuperAdmin areas protected by server-side authorization.", "EF Core migrations, seeded roles, Repository and Unit of Work patterns.", "Stripe checkout webhooks for ticket orders, plus SMTP notifications."],
      tags: [".NET 10", "ASP.NET Core MVC", "Identity", "Stripe"],
      repoUrl: "https://github.com/ahmedsaid114/TaskCinema16"
    },
    {
      number: "03", type: "HEALTHCARE", title: "Hospital Management System",
      description: "An MVC application for managing doctors and appointments through clear, task-focused workflows.",
      points: ["CRUD workflows for doctors and appointments.", "EF Core code-first data layer with SQL Server."],
      tags: ["ASP.NET Core MVC", "EF Core", "SQL Server"],
      repoUrl: "https://github.com/ahmedsaid114/task11"
    },
    {
      number: "04", type: "PRODUCTIVITY", title: "ToDo Task Manager",
      description: "A task management application with CRUD workflows and file attachments.",
      points: ["Create, update, and organize tasks with titles, descriptions, and deadlines.", "Upload and download task attachments with server-side validation."],
      tags: ["ASP.NET Core MVC", "Identity", "SQL Server"],
      repoUrl: "https://github.com/ahmedsaid114/ToDoTask"
    },
    {
      number: "05", type: "BOOKSTORE / API", title: "BookStoreSystem — Backend Web API",
      description: "An API-only bookstore backend built for structured catalog and shopping workflows.",
      points: ["Books, reviews, cart, wishlist, and order endpoints with DTOs.", "Identity roles, EF Core, SQL Server, OpenAPI, and Scalar documentation."],
      tags: ["ASP.NET Core Web API", "EF Core", "Scalar", "SQL Server"],
      repoUrl: "https://github.com/ahmedsaid114/BookStoreSystem"
    },
    {
      number: "06", type: "AIRLINE / BOOKING", title: "NileWings — Domestic Airline System",
      description: "A domestic airline backend covering flight search, booking, ticketing, and loyalty, built on a fully modeled database.",
      points: ["Distance-based pricing from route kilometres, with a 15-minute seat hold and optimistic concurrency.", "21-table SQL Server schema designed from a Chen-notation ERD, with EF Core migrations and a generic Repository pattern.", "Loyalty points ledger and Identity roles for admins, booking agents, and customers."],
      tags: [".NET 10", "ASP.NET Core MVC", "EF Core", "SQL Server", "Identity"],
      repoUrl: "https://github.com/ahmedsaid114/nilewings-airline"
    },
    {
      number: "07", type: "E-COMMERCE / BILINGUAL", title: "Lam3et Raml — Resin Art Store",
      description: "A bilingual Arabic/English storefront for a handmade resin art studio, with a session cart, order tracking, and a full admin dashboard.",
      points: ["Session cart, checkout with a deposit, and order tracking by order number.", "Admin dashboard with Identity roles for products, categories, orders, customers, content, and site settings.", "Full right-to-left layout, with every UI string localized through .resx resources."],
      tags: [".NET 10", "ASP.NET Core MVC", "EF Core", "SQL Server", "Identity"],
      repoUrl: "https://github.com/ahmedsaid114/lam3et-raml"
    }
  ],
  ar: [
    {
      number: "01", type: "تجارة إلكترونية", title: "تطبيق متجر إلكتروني",
      description: "منصة تسوق باستخدام ASP.NET Core MVC، مع مسارات منفصلة للإدارة والعملاء والهوية.",
      points: ["إدارة المنتجات والعلامات التجارية والتصنيفات والسلة عبر SQL Server.", "استخدام EF Core Code First وGeneric Repository.", "التحقق من الحساب عبر OTP والتحقق من المدخلات وصفحات الإدارة."],
      tags: ["ASP.NET Core MVC", "EF Core", "SQL Server", "Identity"],
      repoUrl: "https://github.com/ahmedsaid114/EcommerceSystem"
    },
    {
      number: "02", type: "حجز سينما", title: "CineVerse — حجز تذاكر السينما",
      description: "تطبيق لحجز تذاكر السينما مع صلاحيات حسب الدور وبنية بيانات منظمة.",
      points: ["مناطق Customer وAdmin وSuperAdmin محمية بصلاحيات من الخادم.", "EF Core Migrations وأدوار مهيأة وRepository وUnit of Work.", "ربط Stripe Checkout لطلبات التذاكر وإشعارات البريد الإلكتروني."],
      tags: [".NET 10", "ASP.NET Core MVC", "Identity", "Stripe"],
      repoUrl: "https://github.com/ahmedsaid114/TaskCinema16"
    },
    {
      number: "03", type: "رعاية صحية", title: "نظام إدارة مستشفى",
      description: "تطبيق MVC لإدارة الأطباء والمواعيد من خلال إجراءات واضحة.",
      points: ["عمليات CRUD للأطباء والمواعيد.", "طبقة بيانات EF Core Code First مع SQL Server."],
      tags: ["ASP.NET Core MVC", "EF Core", "SQL Server"],
      repoUrl: "https://github.com/ahmedsaid114/task11"
    },
    {
      number: "04", type: "إدارة المهام", title: "مدير مهام ToDo",
      description: "تطبيق لإدارة المهام وإرفاق الملفات بها.",
      points: ["إنشاء المهام وتعديلها وتنظيمها بالعناوين والوصف والمواعيد.", "رفع المرفقات وتنزيلها مع التحقق من البيانات على الخادم."],
      tags: ["ASP.NET Core MVC", "Identity", "SQL Server"],
      repoUrl: "https://github.com/ahmedsaid114/ToDoTask"
    },
    {
      number: "05", type: "متجر كتب / API", title: "BookStoreSystem — باك إند API",
      description: "باك إند لمتجر كتب، مبني كـ API لدعم الكتالوج والتسوق.",
      points: ["مسارات للكتب والتقييمات والسلة والمفضلة والطلبات باستخدام DTOs.", "Identity Roles وEF Core وSQL Server وتوثيق OpenAPI وScalar."],
      tags: ["ASP.NET Core Web API", "EF Core", "Scalar", "SQL Server"],
      repoUrl: "https://github.com/ahmedsaid114/BookStoreSystem"
    },
    {
      number: "06", type: "طيران / حجوزات", title: "NileWings — نظام طيران داخلي",
      description: "باك إند لشركة طيران داخلية يغطي البحث عن الرحلات والحجز وإصدار التذاكر ونقاط الولاء، على قاعدة بيانات مصممة بالكامل.",
      points: ["تسعير حسب مسافة الرحلة بالكيلومتر، مع حجز مؤقت للمقعد لمدة 15 دقيقة وتحكم في التزامن.", "قاعدة بيانات SQL Server من 21 جدولًا مبنية على ERD بتدوين Chen، مع EF Core Migrations وGeneric Repository.", "سجل نقاط الولاء وأدوار Identity للمدير وموظف الحجوزات والعميل."],
      tags: [".NET 10", "ASP.NET Core MVC", "EF Core", "SQL Server", "Identity"],
      repoUrl: "https://github.com/ahmedsaid114/nilewings-airline"
    },
    {
      number: "07", type: "متجر فني / لغتين", title: "Lam3et Raml — متجر أعمال الراتنج",
      description: "متجر ثنائي اللغة (عربي/إنجليزي) لاستوديو أعمال راتنج يدوية، مع سلة جلسة وتتبع للطلبات ولوحة إدارة كاملة.",
      points: ["سلة محفوظة في الجلسة، وإتمام الطلب بدفعة مقدمة، وتتبع الطلب برقمه.", "لوحة إدارة بأدوار Identity للمنتجات والتصنيفات والطلبات والعملاء والمحتوى وإعدادات الموقع.", "تصميم كامل من اليمين إلى اليسار، مع تعريب كل نصوص الواجهة عبر ملفات .resx."],
      tags: [".NET 10", "ASP.NET Core MVC", "EF Core", "SQL Server", "Identity"],
      repoUrl: "https://github.com/ahmedsaid114/lam3et-raml"
    }
  ]
};
