import { useEffect, useRef, useState } from 'react';
import '../Css/My_portifolio.css';
import HomeHeroImage from '../assets/Images/HomeHero.png';
import Image2 from '../assets/Images/Image18.jpg';
import Resume from '../assets/Images/JagadeeshKotniResume.pdf';
import SanchariScreenshot from '../assets/Images/project-screenshots/sanchari.png';
import CreatorLearnScreenshot from '../assets/Images/project-screenshots/creatorlearn.png';
import JobFinderScreenshot from '../assets/Images/project-screenshots/job-finder.png';
import CurioScreenshot from '../assets/Images/project-screenshots/curio.png';
import '@fortawesome/fontawesome-free/css/all.min.css';
import emailjs from 'emailjs-com';

const My_Portfolio = () => {
  useEffect(() => {
    const menu = document.querySelector('#menu-bars');
    const header = document.querySelector('header');

    menu.onclick = () => {
      menu.classList.toggle('fa-times');
      header.classList.toggle('active');
      menu.setAttribute('aria-expanded', String(header.classList.contains('active')));
    };

    window.onscroll = () => {
      menu.classList.remove('fa-times');
      header.classList.remove('active');
      menu.setAttribute('aria-expanded', 'false');
    };

    const cursor1 = document.querySelector('.cursor-1');
    const cursor2 = document.querySelector('.cursor-2');

    window.onmousemove = (e) => {
      cursor1.style.top = `${e.pageY}px`;
      cursor1.style.left = `${e.pageX}px`;
      cursor2.style.top = `${e.pageY}px`;
      cursor2.style.left = `${e.pageX}px`;
    };

    document.querySelectorAll('a').forEach((link) => {
      link.onmouseenter = () => {
        cursor1.classList.add('active');
        cursor2.classList.add('active');
      };

      link.onmouseleave = () => {
        cursor1.classList.remove('active');
        cursor2.classList.remove('active');
      };
    });
  }, []);

  const form = useRef();
  const [isDarkTheme, setIsDarkTheme] = useState(
    () => window.localStorage.getItem('portfolio-theme') === 'dark'
  );
  const [activeProject, setActiveProject] = useState(0);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);
  const [isCarouselFocused, setIsCarouselFocused] = useState(false);

  const projects = [
    {
      number: '01',
      category: 'Travel & Hospitality',
      icon: 'fas fa-plane',
      title: 'Sanchari Travel Hub',
      tagline: 'One platform for buses, rides, hotels and packages.',
      repoUrl: 'https://github.com/KotniJagadeesh20/sanchari-travel-platform.git',
      image: SanchariScreenshot,
      imageAlt: 'Sanchari Travel Hub project preview',
      tags: ['Spring Boot', 'React', 'TypeScript', 'JWT', 'Eureka', 'API Gateway', 'Resilience4j'],
      description:
        'Bus booking service in a travel platform built with Spring Boot microservices and a React frontend. Users can search routes, book, cancel and view their bookings in one place.',
      details: {
        description:
          'Sanchari Travel Hub brings bus booking together with other travel services, letting travelers find routes and manage their bookings through one platform.',
        features: [
          'Search buses by source and destination, ignoring case and extra spaces',
          'Book and cancel trips, with checks so users can only cancel their own bookings',
          'Browse buses publicly; login is required only to book or cancel',
          'My Bookings combines bus trips with the platform’s other booking types',
        ],
        sectionTitle: 'What I built',
        backend:
          'Built a Spring Boot bus-booking microservice with JWT security, registered with Eureka and accessed through an API Gateway. Added ownership checks for cancellations and route matching that ignores capitalization and extra spaces. Connected React and TypeScript screens to the real backend, replacing placeholder data. Built a gateway aggregator that calls bus, ride, hotel and package services in parallel, using Resilience4j timeouts and circuit breakers while returning partial results when a service is unavailable.',
      },
    },
    {
      number: '02',
      category: 'EdTech & Creator Tools',
      icon: 'fas fa-book-open',
      title: 'CreatorLearn (Learn Creator Kit)',
      tagline: 'A multi-role course platform with a RAG-based AI tutor.',
      repoUrl: 'https://github.com/KotniJagadeesh20/learner-creator-kit-backend.git',
      image: CreatorLearnScreenshot,
      imageAlt: 'CreatorLearn course platform project preview',
      tags: ['Java', 'Spring Boot', 'PostgreSQL', 'pgvector', 'Spring AI', 'Spring Security', 'React', 'TypeScript', 'Docker', 'AWS'],
      description:
        'A course platform where creators publish video courses, learners track their progress, and an AI tutor answers questions from the course content. Built as a modular Spring Boot monolith.',
      details: {
        description:
          'CreatorLearn brings course creation, learner progress and an AI tutor together in one platform, with separate access for learners, creators and admins.',
        features: [
          'Three roles: learner, creator and admin, each with their own access',
          'Course authoring with direct video upload to Cloudflare Stream',
          'Progress tracking, with automatic course completion',
          'AI tutor that answers questions using the course content (RAG)',
          'Secure login with rotating refresh tokens',
        ],
        sectionTitle: 'What I built',
        backend:
          'Built a modular Spring Boot monolith with 8 backend modules. Implemented JWT authentication with rotating refresh tokens and role-based access control at route and service layers. Created the course-authoring pipeline with direct-to-Cloudflare-Stream video upload and progress tracking. Built a RAG tutor with Spring AI and pgvector, using OpenAI embeddings and Whisper transcription, with Anthropic Claude generating answers.',
      },
    },
    {
      number: '03',
      category: 'Jobs & Recruitment',
      icon: 'fas fa-briefcase',
      title: 'Job Alert System',
      tagline: "Finds jobs that match your skills, so you don't scan listings by hand.",
      repoUrl: 'https://github.com/KotniJagadeesh20/Job-Finder.git',
      image: JobFinderScreenshot,
      imageAlt: 'Job Alert System project preview',
      tags: ['Python', 'FastAPI', 'Playwright', 'PostgreSQL', 'Gemini Embeddings', 'React', 'Vite'],
      description:
        "A self-hosted tool that collects job listings from several recruitment platforms, matches them to a candidate's skills with AI embeddings, and shows the results in a filterable web app.",
      details: {
        description:
          'Job Alert System gathers job listings and uses semantic matching to surface relevant roles, so candidates can browse tailored results instead of scanning listings by hand.',
        features: [
          'Automatically collect job listings from multiple recruitment platforms',
          'Semantically match your skills with job descriptions, not just keywords',
          'Filter by location, experience, role and posting date',
          'Normalize locations offline, so searches like “Hyderabad” and “Hyd” line up',
        ],
        sectionTitle: 'What I built',
        backend:
          'Built a Python job-collection pipeline with Playwright and a FastAPI service that cleans listings and stores them in PostgreSQL. Integrated Gemini embeddings to score how well each job matches a candidate’s skills. Added filters for location, experience, role and posting date, with offline location normalization that stores country and city separately. Built a React and Vite frontend to browse and filter matches.',
      },
    },
    {
      number: '04',
      category: 'Creator Platform',
      icon: 'fas fa-layer-group',
      title: 'Curio',
      tagline: 'Create. Organize. Publish. Discover.',
      repoUrl: 'https://github.com/KotniJagadeesh20/Curio',
      image: CurioScreenshot,
      imageAlt: 'Curio creator publishing platform',
      tags: ['Spring Boot', 'PostgreSQL', 'JDBC', 'Flyway'],
      description:
        'A creator-first platform for publishing knowledge and experiences. Creators organize content into collections, modules and pages, and share it on a public profile.',
      details: {
        description:
          'Curio lets a creator build one public portfolio of everything they publish, instead of keeping notes in a private workspace. A creator can publish across topics such as tech, fitness, travel or recipes. Each collection has its own link, and visitors can browse everything from the creator’s profile. Pages are built from flexible content blocks, so creators can customize how each page looks.',
        features: [
          'Creator profile with a shareable public URL',
          'Hierarchical content: pages inside modules, modules inside collections',
          'Block-based page builder with more than 20 block types, including text, code, images, tables and embeds',
          'Publish a collection, module or page to the profile, with version history and restore',
          'Access control, so creators manage only their own content',
        ],
        backend:
          'Spring Boot REST API for collections, modules, pages, profiles and versions, backed by PostgreSQL with plain-SQL data access (JDBC) and Flyway migrations. Session-based authentication validates the signed session cookie, with a CSRF Origin filter and ownership checks on every query. A content codec converts between the editor’s block model and stored page content, with size limits and validation. Handle and slug rules include reserved handles, handle history with redirects, and unique page slugs per collection. Integration tests with JUnit 5 against embedded PostgreSQL cover access control, publishing, public pages and schema constraints.',
      },
    },
  ];

  useEffect(() => {
    if (isCarouselHovered || isCarouselFocused || projects.length < 2) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveProject((currentProject) => (currentProject + 1) % projects.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isCarouselFocused, isCarouselHovered, projects.length]);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_5ds46sm',
        'template_d7i8y6b',
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          console.log('SUCCESS!');
          alert('Email sent Successfully');
        },
        (error) => {
          console.log('FAILED...', error.text);
          alert('Failed to send Email..! Try again');
        }
      );
    e.target.reset();
  };

  return (
    <div data-theme={isDarkTheme ? 'dark' : 'light'}>
      <div className="cursor-1"></div>
      <div className="cursor-2"></div>
      <button
        id="menu-bars"
        className="fas fa-bars"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded="false"
      ></button>

      {/* Header section */}
      <header>
        <a href="#" className="logo">
          JK<span>.</span>
        </a>

        <nav className="navbar">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#portfolio">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${isDarkTheme ? 'light' : 'dark'} theme`}
            aria-pressed={isDarkTheme}
            title={`Switch to ${isDarkTheme ? 'light' : 'dark'} theme`}
            onClick={() => {
              const nextTheme = !isDarkTheme;
              window.localStorage.setItem('portfolio-theme', nextTheme ? 'dark' : 'light');
              setIsDarkTheme(nextTheme);
            }}
          >
            <i className={`fas fa-${isDarkTheme ? 'sun' : 'moon'}`} aria-hidden="true"></i>
          </button>
          <a href={Resume} className="nav-resume" download>
            Download Resume
          </a>
        </div>
      </header>

      {/* Home section */}
      <section className="home" id="home">
        <div className="content">
          <span className="hi">Hello, I&apos;m</span>
          <h1>Kotni Jagadeesh</h1>
          <p className="info">Software Engineer | Java &amp; Spring Boot Developer</p>
          <p className="text">
            I build backend applications with Java, Spring Boot, and REST APIs.
          </p>
          <div className="home-actions">
            <a href="#portfolio" className="btn">
              View Projects <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
            <a href={Resume} className="btn btn-outline" download>
              <i className="fas fa-download" aria-hidden="true"></i> Download Resume
            </a>
          </div>
          <div className="home-socials">
            <a
              href="https://github.com/KotniJagadeesh20"
              target="_blank"
              rel="noopener noreferrer"
              className="fab fa-github"
              aria-label="GitHub"
            ></a>
            <a
              href="https://www.linkedin.com/in/jagadeesh-kotni-194a6b260"
              target="_blank"
              rel="noopener noreferrer"
              className="fab fa-linkedin"
              aria-label="LinkedIn"
            ></a>
            <a
              href="https://www.instagram.com/jagadeesh_kotni"
              target="_blank"
              rel="noopener noreferrer"
              className="fab fa-instagram"
              aria-label="Instagram"
            ></a>
            <a
              href="https://x.com/JKotni86757"
              target="_blank"
              rel="noopener noreferrer"
              className="fab fa-x-twitter"
              aria-label="X"
            ></a>
            <a
              href="mailto:jagadeeshkotni20@gmail.com"
              className="fas fa-envelope"
              aria-label="Email Jagadeesh"
            ></a>
          </div>
        </div>
        <div className="image">
          <div className="hero-photo">
            <img src={HomeHeroImage} alt="Jagadeesh smiling at a cafe" />
          </div>
          <div className="hero-skills" aria-label="Featured skills">
            <div className="hero-skill">
              <i className="fas fa-leaf" aria-hidden="true"></i>
              <div><strong>Spring Boot</strong><span>Build. Secure. Scale.</span></div>
            </div>
            <div className="hero-skill">
              <i className="fas fa-cube" aria-hidden="true"></i>
              <div><strong>Microservices</strong><span>Modular. Resilient.</span></div>
            </div>
            <div className="hero-skill">
              <i className="fab fa-aws" aria-hidden="true"></i>
              <div><strong>Cloud</strong><span>Cloud for what&apos;s next.</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* About section */}
      <section className="about" id="about">
        <h1 className="heading">
          about <span>me</span>
        </h1>
        <div className="row-1">
          <div className="image">
            <img src={Image2} alt="Jagadeesh image" />
          </div>
          <div className="content">
            <h3>
              My name is Kotni Jagadeesh &amp; I am a Junior Software Engineer specializing in
              Backend Development.
            </h3>
            <p>
              Hi, I&apos;m Kotni Jagadeesh, a Junior Software Engineer with a strong interest in backend
              engineering and distributed systems. I specialize in building scalable applications
              using Java, Spring Boot, REST APIs, MySQL, and Spring Security. I enjoy designing clean
              software architectures, developing secure backend services, and continuously learning
              modern technologies such as Microservices, Docker, AWS, System Design, and CI/CD. I
              believe in writing maintainable, production-ready code and solving real-world problems
              through software. Currently, I am expanding my expertise in cloud technologies and
              large-scale system design while building projects that reflect industry best practices.
            </p>
            <div className="box-container">
              <div className="box">
                <p>
                  <span>Language :</span> English, Telugu
                </p>
                <p>
                  <span>Work :</span> Software Engineer
                </p>
              </div>
              <div className="box">
                <p>
                  <span>Email :</span> jagadeeshkotni20@gmail.com
                </p>
                <p>
                  <span>Location :</span> Hyderabad, India
                </p>
              </div>
            </div>
            <a href={Resume} className="btn" download>
              Download CV
            </a>
            &nbsp;&nbsp;
            <a href="#contact" className="btn">
              Hire me
            </a>
          </div>
        </div>

      </section>

      <section className="technical-skills-section" id="skills">
        <h1 className="heading"><span>My</span> Skills</h1>
        <div className="technical-skills-grid">
          <article className="technical-skill-card">
            <h2>Languages</h2>
            <div className="technical-skill-tags">
              <span><i className="fas fa-mug-hot" aria-hidden="true"></i>Java</span>
              <span><i className="fas fa-database" aria-hidden="true"></i>SQL</span>
              <span><i className="fab fa-js" aria-hidden="true"></i>JavaScript</span>
            </div>
          </article>

          <article className="technical-skill-card">
            <h2>Backend</h2>
            <div className="technical-skill-tags">
              <span><i className="fas fa-leaf" aria-hidden="true"></i>Spring Boot</span>
              <span><i className="fas fa-leaf" aria-hidden="true"></i>Spring MVC</span>
              <span><i className="fas fa-shield-alt" aria-hidden="true"></i>Spring Security</span>
              <span><i className="fas fa-cog" aria-hidden="true"></i>REST APIs</span>
              <span><i className="fas fa-gem" aria-hidden="true"></i>Hibernate</span>
              <span><i className="fas fa-database" aria-hidden="true"></i>JPA</span>
              <span><i className="fas fa-asterisk" aria-hidden="true"></i>JWT Authentication</span>
              <span><i className="fas fa-stream" aria-hidden="true"></i>Kafka</span>
            </div>
          </article>

          <article className="technical-skill-card">
            <h2>Database</h2>
            <div className="technical-skill-tags">
              <span><i className="fas fa-database" aria-hidden="true"></i>MySQL</span>
            </div>
          </article>

          <article className="technical-skill-card">
            <h2>Cloud &amp; DevOps</h2>
            <div className="technical-skill-tags">
              <span><i className="fab fa-aws" aria-hidden="true"></i>AWS</span>
              <span><i className="fab fa-docker" aria-hidden="true"></i>Docker</span>
              <span><i className="fab fa-git-alt" aria-hidden="true"></i>Git</span>
              <span><i className="fab fa-github" aria-hidden="true"></i>GitHub</span>
            </div>
          </article>

          <article className="technical-skill-card">
            <h2>Architecture &amp; Concepts</h2>
            <div className="technical-skill-tags">
              <span><i className="fas fa-cube" aria-hidden="true"></i>Microservices</span>
              <span><i className="fas fa-project-diagram" aria-hidden="true"></i>System Design</span>
              <span><i className="fas fa-layer-group" aria-hidden="true"></i>OOP</span>
              <span><i className="fas fa-puzzle-piece" aria-hidden="true"></i>Design Patterns</span>
              <span><i className="fas fa-share-alt" aria-hidden="true"></i>Data Structures</span>
              <span><i className="fas fa-exclamation-triangle" aria-hidden="true"></i>Algorithms</span>
              <span><i className="fas fa-th-large" aria-hidden="true"></i>MVC Architecture</span>
            </div>
          </article>

          <article className="technical-skill-card">
            <h2>AI</h2>
            <div className="technical-skill-tags">
              <span><i className="fas fa-brain" aria-hidden="true"></i>RAG</span>
              <span><i className="fas fa-magic" aria-hidden="true"></i>MCP</span>
            </div>
          </article>
        </div>
      </section>

      {/* Experience section */}
      <section className="experience" id="experience">
        <h1 className="heading">
          <span>My</span> Experience
        </h1>

        <div className="box-container">
          <div className="box">
            <div className="content">
              <span>July 2025 - Present</span>
              <h3>Software Engineer</h3>
              <h4>Picktime</h4>
              <p>
          Working as a Software Engineer, developing scalable backend applications and
                enterprise solutions using Java and Spring Boot.
              </p>
              <ul>
                <li>Develop and maintain backend services using Java and Spring Boot.</li>
                <li>Design and implement RESTful APIs for business applications.</li>
                <li>Build database-driven applications using MySQL, JPA, and Hibernate.</li>
                <li>Participate in debugging, testing, and production issue resolution.</li>
                <li>
                  Collaborate with cross-functional teams to deliver new features and product
                  enhancements.
                </li>
                <li>
                  Follow software engineering best practices including code reviews, Git workflows,
                  and clean architecture.
                </li>
              </ul>
            </div>
          </div>

          <div className="box">
            <div className="content">
              <span>December 2024 - June 2025</span>
              <h3>Software Engineer Intern</h3>
              <h4>Picktime</h4>
              <p>
                Started my professional journey as a Software Engineer Intern, contributing to
                backend development while learning enterprise software development practices.
              </p>
              <ul>
                <li>Assisted in backend application development using Java.</li>
                <li>Implemented bug fixes and feature enhancements.</li>
                <li>Worked with Spring Boot-based applications.</li>
                <li>Collaborated with senior engineers to understand software architecture.</li>
                <li>
                  Learned version control, debugging techniques, and development workflows.
                </li>
                <li>
                  Contributed to delivering reliable and maintainable backend features.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section" id="what-i-build">
        <div className="portfolio-intro build-section-intro">
          <p className="portfolio-kicker"><span></span> What I build <span></span></p>
          <h1>Backends that power real products</h1>
          <p className="portfolio-subtitle">
            From secure REST APIs to AI integrations, here&apos;s where I put my skills to work.
          </p>
        </div>

        <h1 className="heading skills-heading"><span>What</span> I build</h1>

        <div className="skills-container">
          <article className="skill-card skill-card-featured">
            <i className="fas fa-server skill-card-icon" aria-hidden="true"></i>
            <h3>Backend development</h3>
            <p>Scalable, maintainable applications with a layered architecture.</p>
            <div className="skill-tags">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>Spring MVC</span>
            </div>
          </article>

          <article className="skill-card skill-card-featured">
            <i className="fas fa-robot skill-card-icon" aria-hidden="true"></i>
            <h3>AI integrations</h3>
            <p>Assistants connected to external tools and knowledge sources.</p>
            <div className="skill-tags">
              <span>MCP</span>
              <span>RAG</span>
            </div>
          </article>

          <article className="skill-card">
            <i className="fas fa-code skill-card-icon" aria-hidden="true"></i>
            <h3>REST APIs</h3>
            <p>Validation, exception handling and clean frontend integration.</p>
          </article>

          <article className="skill-card">
            <i className="fas fa-shield-alt skill-card-icon" aria-hidden="true"></i>
            <h3>Security</h3>
            <p>Spring Security, JWT, role-based access and secure authentication.</p>
          </article>

          <article className="skill-card">
            <i className="fas fa-project-diagram skill-card-icon" aria-hidden="true"></i>
            <h3>System design</h3>
            <p>Learning and building microservices and event-driven applications.</p>
          </article>

          <article className="skill-card">
            <i className="fas fa-cloud skill-card-icon" aria-hidden="true"></i>
            <h3>Cloud and DevOps</h3>
            <p>AWS, Docker, Git and GitHub workflows.</p>
          </article>
        </div>
      </section>

      {/* Education section */}
      <section className="education" id="education">
        <h1 className="heading">
          <span>My</span> Education
        </h1>
        <div className="box-container">
          <div className="box">
            <div className="content">
              <i className="fas fa-graduation-cap education-icon" aria-hidden="true"></i>
              <span>2019-2023</span>
              <h3>University College of Engineering, Narasaraopet</h3>
              <h3>B.Tech - Electronics and Communication Engineering</h3>
              <h3>CGPA : 6.75</h3>
            </div>
          </div>
          <div className="box">
            <div className="content">
              <i className="fas fa-graduation-cap education-icon" aria-hidden="true"></i>
              <span>2018-2019</span>
              <h3>Gayatri Junior College</h3>
              <h3>GPA : 9.88</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio section */}
      <section className="portfolio" id="portfolio">
        <div className="portfolio-intro">
          <p className="portfolio-kicker"><span></span> Selected work <span></span></p>
          <h1>Projects that turn ideas into products</h1>
          <p className="portfolio-subtitle">
            A showcase of real-world applications I have built, solving meaningful problems with
            clean design and scalable technology.
          </p>
        </div>
        <div
          className="portfolio-carousel"
          role="region"
          aria-label="Project carousel"
          aria-roledescription="carousel"
          onMouseEnter={() => setIsCarouselHovered(true)}
          onMouseLeave={() => setIsCarouselHovered(false)}
          onFocusCapture={() => setIsCarouselFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsCarouselFocused(false);
            }
          }}
        >
          <div className="portfolio-stage" aria-live="off">
            {projects.map((project, index) => {
              const isActive = index === activeProject;
              const isPrevious = index === (activeProject - 1 + projects.length) % projects.length;
              const isNext = index === (activeProject + 1) % projects.length;
              const position = isActive
                ? 'active'
                : isPrevious
                  ? 'previous'
                  : isNext
                    ? 'next'
                    : 'hidden';

              return (
                <article
                  className={`project-card is-${position}`}
                  key={project.title}
                  aria-label={`${project.title}, project ${index + 1} of ${projects.length}`}
                  aria-hidden={!isActive}
                  inert={!isActive}
                >
                  <div className="project-image-wrap">
                    <span className="project-number">{project.number}<i></i></span>
                    <img src={project.image} alt={project.imageAlt} />
                  </div>
                  <div className="project-content">
                    <p className="project-category"><i className={project.icon}></i>{project.category}</p>
                    <h2>{project.title}</h2>
                    {project.tagline && <p className="project-tagline">{project.tagline}</p>}
                    <p className="project-summary">{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    {project.details && (
                      <details className="project-details">
                        <summary>Explore project details</summary>
                        <p>{project.details.description}</p>
                        <h3>Key features</h3>
                        <ul>
                          {project.details.features.map((feature) => <li key={feature}>{feature}</li>)}
                        </ul>
                        <h3>{project.details.sectionTitle || 'Backend'}</h3>
                        <p>{project.details.backend}</p>
                      </details>
                    )}
                    <a className="project-link" href={project.repoUrl} target="_blank" rel="noreferrer">
                      <i className="fab fa-github"></i> View on GitHub
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="portfolio-pagination" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button
                className={`portfolio-dot${index === activeProject ? ' is-active' : ''}`}
                key={project.title}
                type="button"
                aria-label={`Show ${project.title}`}
                aria-pressed={index === activeProject}
                onClick={() => setActiveProject(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section className="contact" id="contact">
        <h1 className="heading">
          <span>contact</span> me
        </h1>
        <div className="icons-container">
          <div className="icons">
            <i className="fas fa-envelope"></i>
            <h3>My email</h3>
            <p>jagadeeshkotni20@gmail.com</p>
          </div>
          <div className="icons">
            <i className="fas fa-map-marker-alt"></i>
            <h3>My location</h3>
            <p>Hyderabad, India</p>
          </div>
        </div>

        <div className="row">
          <form ref={form} onSubmit={sendEmail} autoComplete="off">
            <input type="text" placeholder="Subject" name="Subject" className="box" />
            <input type="text" placeholder="Name" name="Name" className="box" />
            <input type="email" placeholder="E-mail" name="Email" className="box" />
            <textarea placeholder="message" name="Message" cols="30" rows="30"></textarea>
            <input type="submit" className="btn" value="Send Email" />
          </form>
          <iframe
  className="map"
  src="https://www.google.com/maps?q=Hyderabad,India&output=embed"
  allowFullScreen
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
  title="Hyderabad, India Location"
></iframe>
        </div>
      </section>
    </div>
  );
};

export default My_Portfolio;
