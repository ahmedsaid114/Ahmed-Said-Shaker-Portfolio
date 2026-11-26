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
      tags: ["ASP.NET Core Web API", "EF Core", "Scalar", "SQL Server"]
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
      tags: ["ASP.NET Core Web API", "EF Core", "Scalar", "SQL Server"]
    }
  ]
};
