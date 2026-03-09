document.addEventListener("DOMContentLoaded", function () {

    const user = {
        name: "Abhishek Mohite",
        email: "abhishek@example.com",
        mobile: "+91 9021371522",
        education: "B.Tech (CSE)",
        linkedin: "https://linkedin.com/in/yourprofile",
        github: "https://github.com/yourprofile",
        location: "Pune, Maharashtra, India"
    };
    function bindTextByClass(className, value) {
        document.querySelectorAll(`.${className}`).forEach(el => {
            el.textContent = value;
        });
    }

    function bindLinkByClass(className, value) {
        document.querySelectorAll(`.${className}`).forEach(el => {
            el.href = value;
        });
    }
    bindTextByClass("user-name", user.name);
    bindTextByClass("user-email", user.email);
    bindTextByClass("user-mobile", user.mobile);
    bindTextByClass("user-education", user.education);
    bindTextByClass("user-location", user.location);

    bindLinkByClass("user-linkedin", user.linkedin);
    bindLinkByClass("user-github", user.github);

    document.querySelectorAll(".mail-link").forEach(function (link) {
        link.href = "mailto:" + user.email;
    });

    // =====================
    // SKILLS
    // =====================
    const skills = [
        { name: "Java", type: "Backend", icon: "code-2" },
        { name: "Spring Boot", type: "Backend", icon: "layers" },
        { name: "React", type: "Frontend", icon: "globe" },
        { name: "JavaScript", type: "Frontend", icon: "terminal" },
        { name: "MySQL", type: "Database", icon: "database" },
        { name: "AWS", type: "Cloud", icon: "cpu" },
        { name: "Python", type: "Backend", icon: "code-2" },
        { name: "Angular", type: "Frontend", icon: "globe" }
    ];

    const skillsContainer = document.getElementById("skills-container");

    if (skillsContainer) {
        skills.forEach(skill => {
            skillsContainer.innerHTML += `
                <div class="skill-card glass p-4 rounded-2xl flex items-center gap-4 group cursor-default fade-up">
                    <div class="skill-icon-bg p-3 rounded-xl bg-[#00ff9d]/10 text-[#00ff9d]">
                        <i data-lucide="${skill.icon}" class="w-5 h-5"></i>
                    </div>
                    <div>
                        <h3 class="font-medium">${skill.name}</h3>
                        <p class="text-xs text-white/40">${skill.type}</p>
                    </div>
                </div>
            `;
        });
    }

    // =====================
    // EXPERIENCE
    // =====================
    const experiences = [
        {
            title: "Full Stack Development",
            role: "Java Full Stack Trainee",
            duration: "Present",
            points: [
                "Building scalable web applications using Java, Spring Boot, and React.",
                "Implementing RESTful APIs and managing MySQL databases.",
                "Focused on writing clean, maintainable code."
            ]
        },
        {
            title: "Backend Development Internship",
            role: "Java Backend Intern",
            duration: "Jan 2024 – Jun 2024",
            points: [
                "Developed RESTful APIs using Spring Boot following layered architecture.",
                "Integrated MySQL database with JPA & Hibernate for CRUD operations.",
                "Implemented JWT-based authentication and role-based authorization."
                // "Optimized SQL queries and improved API response time by 25%."
            ]
        }
    ];

    const expContainer = document.getElementById("experience-container");

    if (expContainer) {
        experiences.forEach(exp => {
            expContainer.innerHTML += `
                <div class="relative pl-8 border-l-2 border-[#00ff9d]/30 fade-up">
                    <div class="absolute -left-[9px] top-0 w-4 h-4 bg-[#00ff9d] rounded-full"></div>
                    <div class="glass p-8 rounded-3xl">
                        <h3 class="text-2xl font-bold text-[#00ff9d]">${exp.title}</h3>
                        <p class="text-white/60 font-medium mb-4">${exp.role}</p>
                        <ul class="space-y-3">
                            ${exp.points.map(point => `
                                <li class="flex items-start gap-3 text-white/70">
                                    <div class="mt-1.5 w-1.5 h-1.5 bg-[#00ff9d] rounded-full shrink-0"></div>
                                    ${point}
                                </li>
                            `).join("")}
                        </ul>
                    </div>
                </div>
            `;
        });
    }

    // =====================
    // CERTIFICATIONS
    // =====================
    const certifications = [
        {
            title: "AWS Cloud Practitioner Essentials",
            issuer: "Amazon Web Services"
        },
        {
            title: "AWS Academy Graduate – Cloud Foundations",
            issuer: "Amazon Web Services"
        }
    ];

    const certContainer = document.getElementById("cert-container");

    if (certContainer) {
        certifications.forEach(cert => {
            certContainer.innerHTML += `
                <div class="glass p-6 rounded-2xl flex items-center gap-6 group fade-up">
                    <div class="w-16 h-16 bg-[#00ff9d]/10 rounded-2xl flex items-center justify-center text-[#00ff9d]">
                        <i data-lucide="award" class="w-8 h-8"></i>
                    </div>
                    <div>
                        <h3 class="font-bold text-lg">${cert.title}</h3>
                        <p class="text-white/40 text-sm">${cert.issuer}</p>
                    </div>
                </div>
            `;
        });
    }

    // =====================
    // PROJECTS DATA
    // =====================
    const projects = [
        {
            title: "E-Commerce Platform",
            description: "A full-featured e-commerce solution with React frontend and Spring Boot backend.",
            image: "https://picsum.photos/seed/shop/800/600",
            link: "#",
            tech: ["React", "Spring Boot", "MySQL", "Tailwind"],
            delay: ""
        },
        {
            title: "Inventory Management System",
            description: "Real-time inventory tracking system with automated reporting and dashboard.",
            image: "https://picsum.photos/seed/inventory/800/600",
            link: "#",
            tech: ["Java", "Hibernate", "MySQL", "Bootstrap"],
            delay: "delay-1"
        },
        {
            title: "Portfolio Website",
            description: "A futuristic, responsive portfolio built with React and Framer Motion.",
            image: "https://picsum.photos/seed/portfolio/800/600",
            link: "https://portfolio-sepia-eta-42.vercel.app/",
            tech: ["React", "Motion", "Tailwind"],
            delay: "delay-2"
        }
    ];

    const projectsContainer = document.getElementById("projects-container");

    if (projectsContainer) {

        projects.forEach(project => {

            projectsContainer.innerHTML += `
            <div class="glass rounded-3xl overflow-hidden group fade-up ${project.delay}">
                
                <div class="relative h-48 overflow-hidden">
                    <img src="${project.image}" 
                         alt="${project.title}"
                         class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                    
                    <div class="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <a href="${project.link}" target="_blank"
                           class="p-3 bg-[#00ff9d] text-[#0a0a0f] rounded-full hover:scale-110 transition-transform">
                            <i data-lucide="external-link" class="w-6 h-6"></i>
                        </a>
                    </div>
                </div>

                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2 group-hover:text-[#00ff9d] transition-colors">
                        ${project.title}
                    </h3>

                    <p class="text-white/60 text-sm mb-4 line-clamp-2">
                        ${project.description}
                    </p>

                    <div class="flex flex-wrap gap-2">
                        ${project.tech.map(tech => `
                            <span
                                class="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-white/5 border border-white/10 rounded-md text-white/40">
                                ${tech}
                            </span>
                        `).join("")}
                    </div>
                </div>

            </div>
        `;
        });

        // IMPORTANT: Re-render lucide icons after injecting HTML
        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    }

    // =====================
    // OBSERVER + EFFECTS
    // =====================

    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function () {
        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.classList.add('bg-[#0a0a0f]/80', 'backdrop-blur-md', 'border-b', 'border-white/5', 'py-3');
            navbar.classList.remove('bg-transparent', 'py-4');
        } else {
            navbar.classList.remove('bg-[#0a0a0f]/80', 'backdrop-blur-md', 'border-b', 'border-white/5', 'py-3');
            navbar.classList.add('bg-transparent', 'py-4');
        }
    });

    const fadeElements = document.querySelectorAll('.fade-up, .fade-scale');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));

    // refresh icons AFTER rendering
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

});