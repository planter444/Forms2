import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import ParticleBackground from "../components/ParticleBackground";
import { Sun, Utensils, Battery, Building2, Briefcase, Microscope, Tv, DollarSign, Package, Wrench, Sprout, Droplets, Zap, Building, HandHeart, GraduationCap, Recycle, Car, Plug, Lightbulb, Activity, Globe, FileText } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || ""; // Use proxy in dev, direct URL in production

// Icon mapping for business types
const iconMap = {
  solar: Sun,
  cooking: Utensils,
  battery: Battery,
  factory: Building2,
  consulting: Briefcase,
  research: Microscope,
  media: Tv,
  finance: DollarSign,
  distribution: Package,
  installation: Wrench,
  agriculture: Sprout,
  water: Droplets,
  electrical: Zap,
  government: Building,
  ngo: HandHeart,
  university: GraduationCap,
  biogas: Recycle,
  mobility: Car,
  grid: Plug,
  pure: Lightbulb,
  efficiency: Activity,
  crosscutting: Globe,
  default: FileText
};

// Add animation styles
const animationStyles = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes breathe {
    0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(5, 150, 105, 0.7); }
    50% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(5, 150, 105, 0); }
  }
  @keyframes borderSpin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

// Helper function to convert hex to RGB with opacity
const hexToRgba = (hex, opacity) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

const useScrollReveal = ({ threshold = 0.15, rootMargin = "0px 0px -50px 0px" } = {}) => {
  const [inView, setInView] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !inView) {
          setInView(true);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, inView]);

  return [elementRef, inView];
};

const getAnimationClass = (style, inView) => {
  if (!inView) return "opacity-0";
  
  switch (style) {
    case "fade-up":
      return "opacity-100 translate-y-0 transition-all duration-600";
    case "fade-in":
      return "opacity-100 transition-all duration-600";
    case "slide-left":
      return "opacity-100 translate-x-0 transition-all duration-600";
    case "slide-right":
      return "opacity-100 translate-x-0 transition-all duration-600";
    case "zoom-in":
      return "opacity-100 scale-100 transition-all duration-600";
    default:
      return "opacity-100 translate-y-0 transition-all duration-600";
  }
};

const getInitialClass = (style) => {
  switch (style) {
    case "fade-up":
      return "opacity-0 translate-y-8";
    case "fade-in":
      return "opacity-0";
    case "slide-left":
      return "opacity-0 -translate-x-8";
    case "slide-right":
      return "opacity-0 translate-x-8";
    case "zoom-in":
      return "opacity-0 scale-95";
    default:
      return "opacity-0 translate-y-8";
  }
};

const AnimatedSection = ({ children, settings, id, className = "", style = {} }) => {
  const [ref, inView] = useScrollReveal();
  const animationEnabled = settings?.animation?.enabled !== false;
  const isMobile = window.innerWidth < 768;
  const animationConfig = isMobile ? settings?.animation?.mobile : settings?.animation?.desktop;
  const animationStyle = animationConfig?.style || "fade-up";
  const animationDuration = animationConfig?.duration || (isMobile ? 500 : 600);

  const sectionStyle = {
    scrollMarginTop: "80px",
    ...style
  };

  if (!animationEnabled) {
    return <section id={id} className={className} style={sectionStyle}>{children}</section>;
  }

  return (
    <section id={id} className={className} style={sectionStyle}>
      <div
        ref={ref}
        className={`${getInitialClass(animationStyle)} ${inView ? getAnimationClass(animationStyle, inView) : ""}`}
        style={{ transitionDuration: `${animationDuration}ms`, transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)" }}
      >
        {children}
      </div>
    </section>
  );
};

const StaggeredItem = ({ children, settings, index, className = "", enabled = true, customStaggerDelay = null }) => {
  const [ref, inView] = useScrollReveal();
  const animationEnabled = enabled && settings?.animation?.enabled !== false;
  const isMobile = window.innerWidth < 768;
  const animationConfig = isMobile ? settings?.animation?.mobile : settings?.animation?.desktop;
  const animationStyle = animationConfig?.style || "fade-up";
  const animationDuration = animationConfig?.duration || (isMobile ? 500 : 600);
  const staggerDelay = customStaggerDelay !== null ? customStaggerDelay : (animationConfig?.stagger || 500);
  const delay = index * staggerDelay;

  if (!animationEnabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={`${getInitialClass(animationStyle)} ${inView ? getAnimationClass(animationStyle, inView) : ""} ${className}`}
      style={{
        transitionDuration: `${animationDuration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)"
      }}
    >
      {children}
    </div>
  );
};

const AboutItem = ({ item, index }) => {
  const [ref, inView] = useScrollReveal({ threshold: 0.2 });
  
  return (
    <div
      ref={ref}
      className={`text-left transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <h3 className="text-xl font-semibold mb-2" style={{ color: "#064e3b" }}>
        {item.title || item}
      </h3>
      {item.description && (
        <p className="text-base leading-relaxed" style={{ color: "#4b5563" }}>
          {item.description}
        </p>
      )}
    </div>
  );
};

const AboutSection = ({ settings }) => {
  // Use settings from admin panel if available, otherwise use defaults
  const items = settings?.aboutItems || [
    {
      title: "Kenya–China B2B Linkages",
      description: "Building direct business-to-business connections between Kenyan and Chinese enterprises to foster trade, investment, and knowledge exchange across the renewable energy sector."
    },
    {
      title: "Technology Transfer",
      description: "Sharing knowledge, skills and innovations to accelerate clean energy adoption through collaborative research, training programs, and technical assistance between Kenya and China."
    },
    {
      title: "Investment Opportunities",
      description: "Attracting and facilitating cross-border investment in renewable energy projects, connecting Chinese capital with Kenyan market opportunities for solar, wind, and other clean energy solutions."
    },
    {
      title: "Local Manufacturing & Assembly",
      description: "Promoting local production and assembly of renewable energy technologies to reduce costs, create jobs, and build Kenya's manufacturing capacity in the clean energy sector."
    },
    {
      title: "Skills Development",
      description: "Building technical capacity and expertise through training programs, workshops, and partnerships that develop local talent in renewable energy installation, maintenance, and management."
    },
    {
      title: "Standards & Quality Assurance",
      description: "Ensuring products meet international standards for safety and efficiency through collaborative certification processes, quality control frameworks, and technical guidelines."
    },
    {
      title: "Renewable Energy Collaboration",
      description: "Joint research, development and deployment of clean energy solutions, including pilot projects, demonstration sites, and policy dialogues that advance Kenya's renewable energy agenda."
    },
    {
      title: "Technology Partnership & B2B Opportunities",
      description: "This platform creates comprehensive opportunities for Kenyan businesses to partner with Chinese technology providers, investors, and manufacturers. Through our business database, companies can showcase their capabilities, explore joint ventures, licensing agreements, distribution partnerships, and technology transfer arrangements. The partnership facilitates market access for Chinese clean energy technologies in Kenya while enabling Kenyan enterprises to access world-class solutions, funding mechanisms, and technical expertise to scale their operations and contribute to Kenya's renewable energy targets."
    }
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#064e3b" }}>About the Partnership</h2>
        <p className="mt-4 text-lg max-w-3xl mx-auto" style={{ color: "#065f46" }}>
          The Kenya–China Renewable Energy Partnership focuses on strengthening collaboration across key areas:
        </p>
      </div>
      <div className="space-y-8 max-w-4xl mx-auto">
        {items.map((item, index) => (
          <AboutItem key={index} item={item} index={index} />
        ))}
      </div>
    </div>
  );
};

const WriNav = ({ settings, overHero = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const lastScrollY = useRef(0);
  const primaryColor = overHero ? "#ffffff" : "#8bc046";
  const textColor = overHero ? "#ffffff" : "#064e3b";
  const backgroundColor = "#f0fdf4";
  const borderColor = overHero ? "rgba(255,255,255,0.3)" : "#a7f3d0";
  const navOpacity = overHero ? 1 : 0.85;
  const slideDirection = "left";

  const navItems = [
    { label: "About", href: "#about", to: null },
    { label: "Areas", href: "#areas", to: null },
    { label: "B2B", href: "#opportunities", to: null },
    { label: "Events", href: "#events", to: null },
    { label: "Partners", href: "#partners", to: null },
    { label: "Resources", href: "#resources", to: null },
    { label: "Database", href: "#business-database", to: null }
  ];

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        if (currentY < 60) {
          setNavHidden(false);
        } else if (currentY > lastScrollY.current) {
          // Scrolling down - hide nav
          setNavHidden(true);
        } else {
          // Scrolling up - show nav
          setNavHidden(false);
        }
        lastScrollY.current = currentY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (item) => {
    setMenuOpen(false);
    if (item.href) {
      const el = document.querySelector(item.href);
      if (el) {
        el.scrollIntoView({ behavior: "auto" });
      }
    }
  };

  const glassStyle = {
    backgroundColor: overHero ? "rgba(0,0,0,0.25)" : `${backgroundColor}${Math.round(navOpacity * 255).toString(16).padStart(2, "0")}`,
    backdropFilter: overHero ? "blur(8px)" : "blur(12px)",
    WebkitBackdropFilter: overHero ? "blur(8px)" : "blur(12px)",
    borderColor
  };

  return (
    <>
      <style>{`
        @keyframes navSlideInLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes navSlideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes navFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
      <div
        className={`left-0 right-0 z-50 px-4 ${overHero ? "absolute" : "sticky"} top-3 md:top-0`}
        style={{
          paddingTop: overHero ? undefined : "0.5rem",
          transform: !overHero && navHidden ? "translateY(-140%)" : "translateY(0)",
          transition: "transform 200ms ease",
          pointerEvents: !overHero && navHidden ? "none" : "auto",
          visibility: !overHero && navHidden ? "hidden" : "visible"
        }}
      >
        <header
          id="top"
          className={`mx-auto ${overHero ? "max-w-6xl" : "max-w-5xl"} rounded-2xl border shadow-lg`}
          style={{ ...glassStyle }}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <span className="text-lg md:text-xl font-bold whitespace-nowrap" style={{ color: primaryColor }}>
              Africa–China Partnership
            </span>

            <nav className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) =>
                item.to ? (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="rounded-full px-3 py-2 text-xs md:text-sm font-medium transition hover:opacity-80"
                    style={{ color: textColor }}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(item);
                    }}
                    className="rounded-full px-3 py-2 text-xs md:text-sm font-medium transition hover:opacity-80"
                    style={{ color: textColor }}
                  >
                    {item.label}
                  </a>
                )
              )}
            </nav>

            <button
              type="button"
              className="rounded-xl border p-2 lg:hidden"
              style={{ borderColor, color: textColor }}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? (
                  <path d="M6 6l12 12M6 18L18 6" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </header>

        {menuOpen ? (
          <>
            <div
              className="fixed inset-0 z-40 lg:hidden"
              style={{ backgroundColor: "rgba(0,0,0,0.25)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", animation: "navFadeIn 0.2s ease-out" }}
              onClick={() => setMenuOpen(false)}
            />
            <nav
              className="fixed top-0 z-50 h-screen w-72 border-r shadow-2xl lg:hidden"
              style={{
                backgroundColor: "rgba(0,0,0,0.5)",
                backdropFilter: "blur(22px)",
                WebkitBackdropFilter: "blur(22px)",
                borderColor: "rgba(255,255,255,0.18)",
                [slideDirection === "left" ? "left" : "right"]: 0,
                animation: `${slideDirection === "left" ? "navSlideInLeft" : "navSlideInRight"} 0.3s ease-out`
              }}
            >
              <div className="flex items-center justify-between border-b px-4 py-4" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
                <span className="text-lg font-bold" style={{ color: "#ffffff" }}>Menu</span>
                <button
                  type="button"
                  className="rounded-xl border p-2"
                  style={{ borderColor: "rgba(255,255,255,0.3)", color: "#ffffff" }}
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 6l12 12M6 18L18 6" />
                  </svg>
                </button>
              </div>
              <div className="flex flex-col gap-1 p-4">
                {navItems.map((item) =>
                  item.to ? (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="rounded-xl px-4 py-3 text-sm font-medium transition hover:opacity-80"
                      style={{ color: "#ffffff" }}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleClick(item);
                      }}
                      className="rounded-xl px-4 py-3 text-sm font-medium transition hover:opacity-80"
                      style={{ color: "#ffffff" }}
                    >
                      {item.label}
                    </a>
                  )
                )}
              </div>
            </nav>
          </>
        ) : null}
      </div>
    </>
  );
};

const technologyAreas = [
  { id: "solar", title: "Solar", description: "Solar PV systems, components, and manufacturing" },
  { id: "energy-storage", title: "Energy Storage", description: "Battery systems and energy storage solutions" },
  { id: "e-mobility", title: "E-Mobility", description: "Electric vehicles and charging infrastructure" },
  { id: "pure", title: "Productive Use of Renewable Energy (PURE)", description: "Solar-powered appliances and productive equipment" },
  { id: "green-manufacturing", title: "Green Manufacturing", description: "Sustainable manufacturing and assembly" },
  { id: "other", title: "Other Renewable Energy Technologies", description: "Wind, hydro, biomass, and other clean energy tech" }
];

const b2bOpportunities = [
  "Technology partnerships",
  "Suppliers/distributors",
  "Investment",
  "Financing",
  "Manufacturing/assembly",
  "Technical partnerships",
  "Market entry"
];

const organisationTypes = [
  "Company",
  "Government Agency",
  "Research Institution",
  "NGO/Non-profit",
  "Financial Institution",
  "Development Partner",
  "Industry Association",
  "Other"
];

const technologySectors = [
  "Solar PV",
  "Energy Storage",
  "E-Mobility",
  "PURE",
  "Green Manufacturing",
  "Wind",
  "Hydro",
  "Biomass",
  "Other"
];

const areasOfInterest = [
  "Technology Transfer",
  "Investment Opportunities",
  "Market Entry",
  "Manufacturing Partnership",
  "Distribution Partnership",
  "Technical Collaboration",
  "Skills Development",
  "Standards & Quality Assurance",
  "Policy & Regulation",
  "Other"
];

const resourceTypes = [
  "Report",
  "Policy Brief",
  "Research",
  "Publication",
  "Event Report",
  "Other"
];

const WriPartnershipPage = () => {
  const [settings, setSettings] = useState(null);
  const [overHero, setOverHero] = useState(true);
  const [enquiries, setEnquiries] = useState([]);
  const [businesses, setBusinesses] = useState(null); // Initialize as null instead of []
  const [businessesLoading, setBusinessesLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [partners, setPartners] = useState([]);
  const [resources, setResources] = useState([]);
  const [surveyForm, setSurveyForm] = useState({});
  const [surveySubmitting, setSurveySubmitting] = useState(false);
  const [surveySuccess, setSurveySuccess] = useState(false);
  const [surveyStarted, setSurveyStarted] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [surveyQuestions, setSurveyQuestions] = useState([]);
  const [businessFilters, setBusinessFilters] = useState({
    country: "",
    technology: "",
    organisation_type: "",
    nature_of_business: "",
    partnership_interest: ""
  });
  useEffect(() => {
    window.scrollTo(0, 0);

    // Inject animation styles
    const style = document.createElement('style');
    style.textContent = animationStyles;
    document.head.appendChild(style);

    // Enable instant scrolling for smooth performance
    document.documentElement.style.scrollBehavior = 'auto';

    const loadSettings = async () => {
      try {
        const response = await fetch(`${API_URL}/api/wri/public/settings`);
        const data = await response.json();
        
        // The API returns { wri: { hero: {...} } }
        if (data.wri) {
          setSettings(data.wri);
        }
      } catch (error) {
        console.error("Error loading WRI settings:", error);
      }
    };
    loadSettings();
    fetchEvents();
    fetchPartners();
    fetchResources();

    // Scroll detection for navigation color change - throttled for performance
    let scrollTimeout;
    const handleScroll = () => {
      if (scrollTimeout) return;
      scrollTimeout = setTimeout(() => {
        scrollTimeout = null;
        const heroSection = document.getElementById('hero');
        if (heroSection) {
          const heroRect = heroSection.getBoundingClientRect();
          const heroBottom = heroRect.bottom;
          const heroTop = heroRect.top;
          // Consider over hero if hero section is still visible in viewport
          const isOverHero = heroBottom > 0 && heroTop < window.innerHeight;
          setOverHero(prev => prev === isOverHero ? prev : isOverHero);
        }
      }, 16); // ~60fps throttle
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Always fetch businesses on mount
    fetchBusinesses();
  }, []); // Empty dependency - only run on mount

  useEffect(() => {
    // Refetch when filters change, but only if at least one filter has a value
    const hasFilters = businessFilters.country || businessFilters.technology || businessFilters.organisation_type || businessFilters.nature_of_business || businessFilters.partnership_interest;
    if (hasFilters) {
      fetchBusinesses(businessFilters);
    } else {
      // If all filters are cleared, fetch all businesses
      fetchBusinesses();
    }
  }, [businessFilters.country, businessFilters.technology, businessFilters.organisation_type, businessFilters.nature_of_business, businessFilters.partnership_interest]);

  useEffect(() => {
    fetchEvents();
    fetchPartners();
    fetchResources();
    fetchSurveyQuestions();
  }, []);

  const fetchBusinesses = async (filters = {}) => {
    try {
      setBusinessesLoading(true);
      // Generate unique request ID for cache busting
      const requestId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      // Only include non-empty filter values
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value && value.trim() !== "") {
          params.append(key, value);
        }
      });
      params.append('_t', requestId);
      params.append('_r', Math.random().toString(36).substr(2, 9));
      
      const queryString = params.toString();
      const url = `${API_URL}/api/wri/public/businesses?${queryString}`;
      
      const response = await fetch(url, {
        cache: 'no-store'
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Only update state if we have valid data
      if (Array.isArray(data)) {
        setBusinesses(data);
      } else {
        console.error("Invalid data format received:", data);
        setBusinesses([]);
      }
    } catch (error) {
      console.error("Error fetching businesses:", error);
      setBusinesses([]);
    } finally {
      setBusinessesLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await fetch(`${API_URL}/api/wri/public/events`);
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  const fetchPartners = async () => {
    try {
      const response = await fetch(`${API_URL}/api/wri/public/partners`);
      const data = await response.json();
      setPartners(data);
    } catch (error) {
      console.error("Error fetching partners:", error);
    }
  };

  const fetchResources = async () => {
    try {
      const response = await fetch(`${API_URL}/api/wri/public/resources`);
      const data = await response.json();
      setResources(data);
    } catch (error) {
      console.error("Error fetching resources:", error);
    }
  };

  const fetchSurveyQuestions = async () => {
    try {
      const response = await fetch(`${API_URL}/api/wri/public/survey-questions`);
      const data = await response.json();
      setSurveyQuestions(data);
    } catch (error) {
      console.error("Error fetching survey questions:", error);
    }
  };

  const handleSurveySubmit = async (e) => {
    e.preventDefault();
    setSurveySubmitting(true);
    try {
      // Extract dynamic question responses for JSONB storage
      const responsesJsonb = {};
      Object.keys(surveyForm).forEach(key => {
        if (key.startsWith('question_')) {
          responsesJsonb[key] = surveyForm[key];
        }
      });

      // For new dynamic survey, only send responses_jsonb
      const payload = {
        responses_jsonb: responsesJsonb
      };

      const response = await fetch(`${API_URL}/api/wri/survey`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setSurveySuccess(true);
        setShowSuccessPopup(true);
        setSurveyForm({});
        setOtherInputs({});
      } else {
        const errorData = await response.json();
        console.error("Survey submission error:", errorData);
      }
    } catch (error) {
      console.error("Error submitting survey:", error);
    } finally {
      setSurveySubmitting(false);
    }
  };

  const handleCheckboxChange = (field, value) => {
    setSurveyForm(prev => {
      const currentValues = Array.isArray(prev[field]) ? prev[field] : [];
      const newValue = currentValues.includes(value)
        ? currentValues.filter(item => item !== value)
        : [...currentValues, value];
      
      return { ...prev, [field]: newValue };
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  return (
    <div style={{ color: "#064e3b" }}>
      <WriNav settings={settings} overHero={overHero} />

      <section 
        id="hero" 
        className="relative min-h-screen flex flex-col justify-center px-4 overflow-hidden pt-20"
        style={{
          backgroundImage: settings?.realHero?.realDesktopBackgroundImageUrl 
            ? `url(${settings?.realHero?.realDesktopBackgroundImageUrl})` 
            : "linear-gradient(135deg, #059669 0%, #10b981 50%, #065f46 100%)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        {/* Mobile background overlay */}
        <div 
          className="md:hidden absolute inset-0"
          style={{
            backgroundImage: settings?.realHero?.realMobileBackgroundImageUrl 
              ? `url(${settings?.realHero?.realMobileBackgroundImageUrl})` 
              : "none",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        
        {/* Overlay with color */}
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundColor: hexToRgba(
              settings?.realHero?.realOverlayColor || "#000000",
              settings?.realHero?.realOverlayOpacity ?? 0.3
            )
          }} 
        />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 drop-shadow-lg">
            {settings?.realHero?.realTitle || "Africa–China Renewable Energy Partnership"}
          </h1>
          <p className="text-lg md:text-xl mb-6 max-w-3xl mx-auto drop-shadow-md">
            {settings?.realHero?.realSubtitle || "Connecting Kenya's Renewable Energy Sector with Chinese Technology, Investment and Business Opportunities."}
          </p>
          <p className="text-base md:text-lg mb-10 max-w-3xl mx-auto drop-shadow-md opacity-90">
            {settings?.realHero?.realIntroduction || "A dedicated hub facilitating B2B linkages, partnership enquiries, events, business opportunities, knowledge sharing, and stakeholder engagement between Kenya and China in the renewable energy sector."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                const link = settings?.hero?.primaryCtaLink || "#survey";
                if (link.startsWith("#")) {
                  scrollToSection(link.substring(1));
                } else {
                  window.open(link, "_blank");
                }
              }}
              className="px-7 py-2 md:px-10 md:py-4 mx-auto md:mx-0 rounded-full font-bold text-white transition hover:scale-105 shadow-xl"
              style={{ backgroundColor: "#ffffff", color: "#059669", width: "auto" }}
            >
              {settings?.hero?.primaryCta || "KEREA Survey"}
            </button>
            <button
              onClick={() => {
                const link = settings?.hero?.secondaryCtaLink || "#business-database";
                if (link.startsWith("#")) {
                  scrollToSection(link.substring(1));
                } else {
                  window.open(link, "_blank");
                }
              }}
              className="px-6 py-3 md:px-10 md:py-4 rounded-full font-bold border-2 border-white text-white transition hover:scale-105 backdrop-blur-sm"
            >
              {settings?.hero?.secondaryCta || "Browse Business Database"}
            </button>
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24 px-4" style={{ backgroundColor: "#f0fdf4", scrollMarginTop: "80px" }}>
        <div className="mx-auto max-w-6xl">
          <AboutSection settings={settings} />
        </div>
      </section>

      <section id="areas" className="py-16 md:py-24 px-4" style={{ backgroundColor: "#ffffff", scrollMarginTop: "80px" }}>
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#064e3b" }}>Technology & Business Areas</h2>
            <p className="mt-4 text-lg max-w-3xl mx-auto" style={{ color: "#065f46" }}>
              Explore the key technology sectors and business areas where Kenya and China can collaborate.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {technologyAreas.map((area, index) => {
              const colors = [
                { bg: "#f0fdf4", border: "#a7f3d0", text: "#065f46" },
                { bg: "#eff6ff", border: "#bfdbfe", text: "#1d4ed8" },
                { bg: "#ffffff", border: "#e5e7eb", text: "#15803d" },
                { bg: "#f7fee7", border: "#d9f99d", text: "#3f6212" },
                { bg: "#f0f9ff", border: "#bae6fd", text: "#0c4a6e" },
                { bg: "#fafaf9", border: "#e7e5e4", text: "#15803d" }
              ];
              const color = colors[index % colors.length];

              // Icons for different technology areas
              const getIcon = (title) => {
                const lowerTitle = title.toLowerCase();
                if (lowerTitle.includes("solar")) {
                  return (
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  );
                } else if (lowerTitle.includes("storage") || lowerTitle.includes("battery")) {
                  return (
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  );
                } else if (lowerTitle.includes("mobility") || lowerTitle.includes("electric") || lowerTitle.includes("e-mobility")) {
                  return (
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                    </svg>
                  );
                } else if (lowerTitle.includes("productive") || lowerTitle.includes("pure")) {
                  return (
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  );
                } else if (lowerTitle.includes("manufacturing") || lowerTitle.includes("green")) {
                  return (
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  );
                } else if (lowerTitle.includes("other") || lowerTitle.includes("cross")) {
                  return (
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  );
                } else if (lowerTitle.includes("wind")) {
                  return (
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                    </svg>
                  );
                } else if (lowerTitle.includes("biogas") || lowerTitle.includes("bio")) {
                  return (
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                    </svg>
                  );
                } else if (lowerTitle.includes("hydro") || lowerTitle.includes("water")) {
                  return (
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 14.66V20a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2h2.5l2-3.87a1 1 0 011.74 0L10.5 4H14a2 2 0 012 2v.66" />
                    </svg>
                  );
                } else if (lowerTitle.includes("geothermal")) {
                  return (
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                    </svg>
                  );
                } else {
                  return (
                    <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  );
                }
              };

              return (
                <StaggeredItem key={area.id} settings={settings} index={index} enabled={false}>
                  <div className="rounded-2xl border p-6 shadow-sm hover:shadow-lg transition-shadow hover:scale-105 flex flex-col" style={{ backgroundColor: color.bg, borderColor: color.border, minHeight: "200px" }}>
                    <div className={`flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'} md:justify-start`} style={{ color: color.text }}>
                      {getIcon(area.title)}
                    </div>
                    <h3 className="text-xl font-semibold" style={{ color: color.text }}>{area.title}</h3>
                    <p className="mt-2 text-sm md:text-base flex-grow" style={{ color: "#065f46" }}>{area.description}</p>
                  </div>
                </StaggeredItem>
              );
            })}
          </div>
        </div>
      </section>

      <section id="events" className="py-16 md:py-24 px-4" style={{ backgroundColor: "#f0fdf4", scrollMarginTop: "80px" }}>
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#064e3b" }}>Events</h2>
            <p className="mt-4 text-lg max-w-3xl mx-auto" style={{ color: "#065f46" }}>
              Stay informed about upcoming events, business opportunities, partnership engagements and activities connecting Kenya and China.
            </p>
          </div>
          {events.length === 0 ? (
            <p className="text-center py-8" style={{ color: "#065f46" }}>No events scheduled at this time.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {events.map((event, index) => (
                <StaggeredItem key={event.id} settings={settings} index={index} enabled={false}>
                  <div className="rounded-2xl border bg-white shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col" style={{ borderColor: "#a7f3d0", minHeight: "400px" }}>
                    <div className="h-48 overflow-hidden flex-shrink-0 relative" style={{ backgroundColor: "transparent" }}>
                      {event.image_url ? (
                        <>
                          {/* Blurred background image - covers entire container */}
                          <img 
                            src={event.image_url} 
                            alt="" 
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              filter: 'blur(25px)',
                              transform: 'scale(1.3)'
                            }}
                          />
                          {/* Foreground sharp image - fills one dimension based on aspect ratio */}
                          <img 
                            src={event.image_url} 
                            alt={event.title} 
                            style={{
                              position: 'absolute',
                              top: '50%',
                              left: '50%',
                              transform: 'translate(-50%, -50%)',
                              maxWidth: '100%',
                              maxHeight: '100%',
                              width: 'auto',
                              height: 'auto',
                              objectFit: 'contain'
                            }}
                            onLoad={(e) => {
                              const img = e.target;
                              const container = img.parentElement;
                              const containerWidth = container.offsetWidth;
                              const containerHeight = container.offsetHeight;
                              const imgWidth = img.naturalWidth;
                              const imgHeight = img.naturalHeight;
                              
                              const containerAspect = containerWidth / containerHeight;
                              const imgAspect = imgWidth / imgHeight;
                              
                              if (imgAspect > containerAspect) {
                                // Landscape image - fill width, blur top/bottom
                                img.style.width = '100%';
                                img.style.height = 'auto';
                                img.style.maxHeight = '100%';
                              } else {
                                // Portrait image - fill height, blur left/right
                                img.style.height = '100%';
                                img.style.width = 'auto';
                                img.style.maxWidth = '100%';
                              }
                            }}
                          />
                        </>
                      ) : (
                        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e0f2f1' }}>
                          <svg className="w-16 h-16 mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: "#065f46" }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <p className="text-sm opacity-50" style={{ color: "#065f46" }}>Event Image</p>
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="text-xl font-semibold" style={{ color: "#064e3b" }}>{event.title}</h3>
                      <div className="mt-2 flex items-center gap-2 text-sm" style={{ color: "#065f46" }}>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {formatDate(event.event_date)}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-sm" style={{ color: "#065f46" }}>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {event.location}
                      </div>
                      <p className="mt-3 text-sm flex-grow whitespace-pre-wrap" style={{ color: "#064e3b" }}>{event.description}</p>
                      {event.registration_link && (
                        <a
                          href={event.registration_link.startsWith("http") ? event.registration_link : `https://${event.registration_link}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-block rounded-full px-6 py-2 text-sm font-semibold text-white transition hover:scale-105"
                          style={{ backgroundColor: "#8bc046" }}
                        >
                          Event Details
                        </a>
                      )}
                    </div>
                  </div>
                </StaggeredItem>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="survey" className="py-16 md:py-24 px-4" style={{ backgroundColor: "#ffffff", scrollMarginTop: "80px" }}>
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-0 relative">
            {/* Vertical separator line */}
            <div className="hidden lg:block absolute left-3/5 top-0 bottom-0 w-px bg-gray-200 z-10"></div>
            
            {/* Survey Section - Left (60%) */}
            <div className="lg:col-span-3 lg:pr-12">
              {!surveyStarted ? (
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#064e3b" }}>KEREA Survey</h2>
                  <p className="text-lg mb-2" style={{ color: "#065f46" }}>
                    Kenya Renewable Energy Association Survey on Kenya–China Business & Partnership Engagement
                  </p>
                  <p className="text-sm mb-8" style={{ color: "#065f46" }}>
                    Estimated completion time: 5–7 minutes
                  </p>
                  <div className="flex justify-center">
                    <button
                      onClick={() => setSurveyStarted(true)}
                      className="relative px-8 py-4 rounded-full font-bold text-white transition hover:scale-105 shadow-xl"
                      style={{ backgroundColor: "#8bc046", animation: "breathe 2s ease-in-out infinite" }}
                    >
                      <span className="relative z-10">Start Now</span>
                      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-white opacity-50" style={{ animation: "borderSpin 2s linear infinite" }}></div>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#064e3b" }}>KEREA Survey</h2>
                    <p className="mt-4 text-lg" style={{ color: "#065f46" }}>
                      Kenya Renewable Energy Association Survey on Kenya–China Business & Partnership Engagement
                    </p>
                  </div>

                  <form onSubmit={handleSurveySubmit} className="space-y-8">
                    {surveyQuestions && surveyQuestions.length > 0 ? (() => {
                      // Group questions by section_order
                      const groupedQuestions = {};
                      surveyQuestions.forEach(q => {
                        if (!groupedQuestions[q.section_order]) {
                          groupedQuestions[q.section_order] = [];
                        }
                        groupedQuestions[q.section_order].push(q);
                      });

                      return Object.entries(groupedQuestions).map(([sectionNum, questions]) => (
                        <StaggeredItem key={`section-${sectionNum}`} settings={settings} index={parseInt(sectionNum) - 1} enabled={false}>
                          <div className="rounded-2xl border p-6" style={{ backgroundColor: "#ffffff", borderColor: "#a7f3d0" }}>
                            <h3 className="text-xl font-semibold mb-4" style={{ color: "#064e3b" }}>Section {sectionNum}</h3>
                            <div className="space-y-4">
                              {questions.map((question) => (
                                <div key={question.id}>
                                  <label className="block text-sm font-medium mb-2" style={{ color: "#064e3b" }}>
                                    {question.question_text} {question.required && "*"}
                                  </label>
                                  {question.question_type === "text" && (
                                    <input
                                      type="text"
                                      required={question.required}
                                      value={surveyForm[`question_${question.id}`] || ""}
                                      onChange={(e) => setSurveyForm({ ...surveyForm, [`question_${question.id}`]: e.target.value })}
                                      className="w-full rounded-lg border px-3 py-2"
                                      style={{ borderColor: "#a7f3d0", backgroundColor: "#ffffff" }}
                                    />
                                  )}
                                  {question.question_type === "email" && (
                                    <input
                                      type="email"
                                      required={question.required}
                                      value={surveyForm[`question_${question.id}`] || ""}
                                      onChange={(e) => setSurveyForm({ ...surveyForm, [`question_${question.id}`]: e.target.value })}
                                      className="w-full rounded-lg border px-3 py-2"
                                      style={{ borderColor: "#a7f3d0", backgroundColor: "#ffffff" }}
                                    />
                                  )}
                                  {question.question_type === "tel" && (
                                    <input
                                      type="tel"
                                      required={question.required}
                                      value={surveyForm[`question_${question.id}`] || ""}
                                      onChange={(e) => setSurveyForm({ ...surveyForm, [`question_${question.id}`]: e.target.value })}
                                      className="w-full rounded-lg border px-3 py-2"
                                      style={{ borderColor: "#a7f3d0", backgroundColor: "#ffffff" }}
                                    />
                                  )}
                                  {question.question_type === "textarea" && (
                                    <textarea
                                      required={question.required}
                                      value={surveyForm[`question_${question.id}`] || ""}
                                      onChange={(e) => setSurveyForm({ ...surveyForm, [`question_${question.id}`]: e.target.value })}
                                      className="w-full rounded-lg border px-3 py-2"
                                      style={{ borderColor: "#a7f3d0", backgroundColor: "#ffffff" }}
                                      rows={3}
                                    />
                                  )}
                                  {question.question_type === "radio" && (
                                    <div className="space-y-2">
                                      {question.options.map((option, optIndex) => (
                                        <label key={optIndex} className="flex items-center gap-2 text-sm" style={{ color: "#065f46" }}>
                                          <input
                                            type="radio"
                                            name={`question_${question.id}`}
                                            required={question.required}
                                            checked={surveyForm[`question_${question.id}`] === option}
                                            onChange={() => setSurveyForm({ ...surveyForm, [`question_${question.id}`]: option })}
                                          />
                                          {option}
                                        </label>
                                      ))}
                                      {surveyForm[`question_${question.id}`] === "Other" && (
                                        <textarea
                                          placeholder="Please specify"
                                          value={surveyForm[`question_${question.id}_other`] || ""}
                                          onChange={(e) => setSurveyForm({ ...surveyForm, [`question_${question.id}_other`]: e.target.value })}
                                          className="mt-2 w-full rounded-lg border px-3 py-2 text-sm"
                                          style={{ borderColor: "#a7f3d0", backgroundColor: "#ffffff" }}
                                          rows={2}
                                        />
                                      )}
                                    </div>
                                  )}
                                  {question.question_type === "checkbox" && (
                                    <div className="space-y-2">
                                      {question.options.map((option, optIndex) => (
                                        <label key={optIndex} className="flex items-center gap-2 text-sm" style={{ color: "#065f46" }}>
                                          <input
                                            type="checkbox"
                                            checked={Array.isArray(surveyForm[`question_${question.id}`]) ? surveyForm[`question_${question.id}`].includes(option) : false}
                                            onChange={() => {
                                              const currentValues = Array.isArray(surveyForm[`question_${question.id}`]) ? surveyForm[`question_${question.id}`] : [];
                                              if (currentValues.includes(option)) {
                                                setSurveyForm({ ...surveyForm, [`question_${question.id}`]: currentValues.filter(v => v !== option) });
                                              } else {
                                                setSurveyForm({ ...surveyForm, [`question_${question.id}`]: [...currentValues, option] });
                                              }
                                            }}
                                          />
                                          {option}
                                        </label>
                                      ))}
                                      {Array.isArray(surveyForm[`question_${question.id}`]) && surveyForm[`question_${question.id}`].includes("Other") && (
                                        <textarea
                                          placeholder="Please specify"
                                          value={surveyForm[`question_${question.id}_other`] || ""}
                                          onChange={(e) => setSurveyForm({ ...surveyForm, [`question_${question.id}_other`]: e.target.value })}
                                          className="mt-2 w-full rounded-lg border px-3 py-2 text-sm"
                                          style={{ borderColor: "#a7f3d0", backgroundColor: "#ffffff" }}
                                          rows={2}
                                        />
                                      )}
                                    </div>
                                  )}
                                  {question.question_type === "scale" && (
                                    <div className="space-y-2">
                                      <div className="flex items-center gap-4">
                                        <span className="text-sm" style={{ color: "#065f46" }}>1 (Lowest)</span>
                                        <input
                                          type="range"
                                          min="1"
                                          max="10"
                                          required={question.required}
                                          value={surveyForm[`question_${question.id}`] || 5}
                                          onChange={(e) => setSurveyForm({ ...surveyForm, [`question_${question.id}`]: parseInt(e.target.value) })}
                                          className="flex-1"
                                        />
                                        <span className="text-sm" style={{ color: "#065f46" }}>10 (Highest)</span>
                                      </div>
                                      <div className="text-center font-bold" style={{ color: "#064e3b" }}>
                                        {surveyForm[`question_${question.id}`] || 5}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </StaggeredItem>
                      ));
                    })() : (
                      <div className="text-center py-8" style={{ color: "#065f46" }}>
                        Loading survey questions...
                      </div>
                    )}

                    <StaggeredItem settings={settings} index={4} enabled={false}>
                      <button
                        type="submit"
                        disabled={surveySubmitting}
                        className="w-full rounded-full py-3 text-lg font-semibold text-white disabled:opacity-50 transition hover:scale-105"
                        style={{ backgroundColor: "#8bc046" }}
                      >
                        {surveySubmitting ? "Submitting..." : "Submit Survey"}
                      </button>
                    </StaggeredItem>
                  </form>
                </>
              )}
            </div>

            {/* Support Section - Right (40%) */}
            {settings?.support?.enabled !== false && (
              <div className="lg:col-span-2 lg:pl-12">
                <div className="rounded-2xl border p-6 h-full flex flex-col sticky top-24" style={{ backgroundColor: "#ffffff", borderColor: "#a7f3d0" }}>
                  <div className="text-center mb-6">
                    <svg className="w-12 h-12 mx-auto mb-3" style={{ color: "#8bc046" }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <h3 className="text-xl font-semibold mb-2" style={{ color: "#064e3b" }}>Need Support?</h3>
                    <p className="text-sm" style={{ color: "#065f46" }}>
                      Have questions or need assistance? Reach out to us directly.
                    </p>
                  </div>
                  <div className="flex-1 flex flex-col justify-end">
                    <p className="text-center text-sm mb-4" style={{ color: "#065f46" }}>
                      Send us an email for general inquiries or support
                    </p>
                    <a
                      href={`mailto:${settings?.support?.email || "info@kerea.org"}`}
                      className="block w-full text-center px-6 py-3 rounded-full font-bold text-white transition hover:scale-105"
                      style={{ backgroundColor: "#8bc046" }}
                    >
                      {settings?.support?.email || "info@kerea.org"}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {showSuccessPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl border p-8 text-center max-w-md mx-4" style={{ backgroundColor: "#ffffff", borderColor: "#a7f3d0" }}>
            <svg className="w-16 h-16 mx-auto mb-4" style={{ color: "#8bc046" }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-2xl font-semibold mb-2" style={{ color: "#064e3b" }}>Thank You!</h3>
            <p className="mb-6" style={{ color: "#065f46" }}>Your survey response has been submitted successfully.</p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowSuccessPopup(false)}
                className="px-6 py-2 rounded-full font-semibold text-white transition hover:scale-105"
                style={{ backgroundColor: "#8bc046" }}
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowSuccessPopup(false);
                  setSurveyStarted(false);
                  setSurveySuccess(false);
                  setSurveyForm({});
                  setOtherInputs({});
                }}
                className="px-6 py-2 rounded-full font-semibold text-white transition hover:scale-105"
                style={{ backgroundColor: "#065f46" }}
              >
                Submit Again
              </button>
            </div>
          </div>
        </div>
      )}

      <section id="partners" className="py-16 md:py-24 px-4" style={{ backgroundColor: "#f0fdf4", scrollMarginTop: "80px" }}>
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#064e3b" }}>Partners & Stakeholders</h2>
            <p className="mt-4 text-lg max-w-3xl mx-auto" style={{ color: "#065f46" }}>
              Approved organisations and partners participating in the Kenya–China Renewable Energy Partnership.
            </p>
          </div>
          {partners.length === 0 ? (
            <p className="text-center py-8" style={{ color: "#065f46" }}>No partners listed at this time.</p>
          ) : (
            <div className="relative overflow-hidden">
              <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
                {partners.map((partner, index) => (
                  <StaggeredItem key={partner.id} settings={settings} index={index} enabled={false}>
                    <div className="flex-shrink-0 w-64 snap-center flex flex-col items-center justify-center text-center px-4">
                      <div className="h-36 w-36 flex items-center justify-center">
                        {partner.logo_url ? (
                          <img src={partner.logo_url} alt={partner.name} className="h-32 w-32 object-contain" />
                        ) : (
                          <svg className="w-16 h-16" style={{ color: "#065f46", opacity: 0.5 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                        )}
                      </div>
                      <h3 className="mt-5 font-semibold text-lg" style={{ color: "#064e3b" }}>{partner.name}</h3>
                      {partner.website_url && (
                        <a
                          href={partner.website_url.startsWith("http") ? partner.website_url : `https://${partner.website_url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 text-sm font-medium underline underline-offset-4 transition hover:opacity-70"
                          style={{ color: "#065f46" }}
                        >
                          Visit Website
                        </a>
                      )}
                    </div>
                  </StaggeredItem>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="resources" className="py-16 md:py-24 px-4" style={{ backgroundColor: "#ffffff", scrollMarginTop: "80px" }}>
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#064e3b" }}>Resources</h2>
            <p className="mt-4 text-lg max-w-3xl mx-auto" style={{ color: "#065f46" }}>
              Access reports, policy briefs, research, publications, and event reports.
            </p>
          </div>
          {resources.length === 0 ? (
            <p className="text-center py-8" style={{ color: "#065f46" }}>No resources available at this time.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {resources.map((resource, index) => (
                <StaggeredItem key={resource.id} settings={settings} index={index} enabled={false}>
                  <div className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow-lg transition-shadow" style={{ borderColor: "#a7f3d0" }}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="inline-block rounded-full px-3 py-1 text-xs font-semibold" style={{ backgroundColor: "#f0fdf4", color: "#065f46" }}>
                          {resource.resource_type}
                        </span>
                        <h3 className="mt-3 text-lg font-semibold" style={{ color: "#064e3b" }}>{resource.title}</h3>
                        <p className="mt-2 text-sm" style={{ color: "#065f46" }}>{resource.description}</p>
                      </div>
                      <div className="ml-4 flex flex-col gap-2">
                        {resource.file_url && (
                          <a
                            href={resource.file_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:scale-105"
                            style={{ backgroundColor: "#059669" }}
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Download
                          </a>
                        )}
                        {resource.external_url && (
                          <a
                            href={resource.external_url.startsWith("http") ? resource.external_url : `https://${resource.external_url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:scale-105"
                            style={{ backgroundColor: "#6b7280" }}
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            View
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </StaggeredItem>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="business-database" className="py-16 md:py-24 px-4" style={{ backgroundColor: "#f0fdf4", scrollMarginTop: "80px" }}>
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#064e3b" }}>Business Database</h2>
            <p className="mt-4 text-lg max-w-3xl mx-auto" style={{ color: "#065f46" }}>
              Search the directory of participating businesses approved for public display.
            </p>
          </div>
          <div className="rounded-2xl border p-6 mb-8" style={{ backgroundColor: "#f0fdf4", borderColor: "#a7f3d0" }}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "#064e3b" }}>Country</label>
                <input
                  type="text"
                  value={businessFilters.country}
                  onChange={(e) => setBusinessFilters({ ...businessFilters, country: e.target.value })}
                  placeholder="Filter by country"
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2"
                  style={{ borderColor: "#a7f3d0", backgroundColor: "#ffffff" }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "#064e3b" }}>Technology</label>
                <select
                  value={businessFilters.technology}
                  onChange={(e) => setBusinessFilters({ ...businessFilters, technology: e.target.value })}
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2"
                  style={{ borderColor: "#a7f3d0", backgroundColor: "#ffffff" }}
                >
                  <option value="">All technologies</option>
                  <option value="Solar PV">Solar PV</option>
                  <option value="Wind Power">Wind Power</option>
                  <option value="Hydropower">Hydropower</option>
                  <option value="Geothermal">Geothermal</option>
                  <option value="Biomass">Biomass</option>
                  <option value="Energy Storage">Energy Storage</option>
                  <option value="Grid Solutions">Grid Solutions</option>
                  <option value="E-Mobility">E-Mobility</option>
                  <option value="PURE">PURE</option>
                  <option value="Green Manufacturing">Green Manufacturing</option>
                  <option value="Wind">Wind</option>
                  <option value="Hydro">Hydro</option>
                  <option value="Biomass">Biomass</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "#064e3b" }}>Organisation Type</label>
                <select
                  value={businessFilters.organisation_type}
                  onChange={(e) => setBusinessFilters({ ...businessFilters, organisation_type: e.target.value })}
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2"
                  style={{ borderColor: "#a7f3d0", backgroundColor: "#ffffff" }}
                >
                  <option value="">All types</option>
                  <option value="Company">Company</option>
                  <option value="Government Agency">Government Agency</option>
                  <option value="Research Institution">Research Institution</option>
                  <option value="NGO/Non-profit">NGO/Non-profit</option>
                  <option value="Financial Institution">Financial Institution</option>
                  <option value="Development Partner">Development Partner</option>
                  <option value="Industry Association">Industry Association</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "#064e3b" }}>Nature of Business</label>
                <input
                  type="text"
                  value={businessFilters.nature_of_business}
                  onChange={(e) => setBusinessFilters({ ...businessFilters, nature_of_business: e.target.value })}
                  placeholder="Filter by business nature"
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2"
                  style={{ borderColor: "#a7f3d0", backgroundColor: "#ffffff" }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "#064e3b" }}>Partnership Interest</label>
                <input
                  type="text"
                  value={businessFilters.partnership_interest}
                  onChange={(e) => setBusinessFilters({ ...businessFilters, partnership_interest: e.target.value })}
                  placeholder="Filter by interest"
                  className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2"
                  style={{ borderColor: "#a7f3d0", backgroundColor: "#ffffff" }}
                />
              </div>
            </div>
          </div>
          {businessesLoading || businesses === null ? (
            <p className="text-center py-8" style={{ color: "#065f46" }}>Loading businesses...</p>
          ) : businesses.length === 0 ? (
            <p className="text-center py-8" style={{ color: "#065f46" }}>No businesses found matching your filters.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {businesses.map((business) => (
                <div key={business.id} className="rounded-2xl border p-6 shadow-sm hover:shadow-lg transition-shadow" style={{ backgroundColor: "#f0fdf4", borderColor: "#a7f3d0" }}>
                  {business.logo_url ? (
                    <img src={business.logo_url} alt={business.name} className="h-20 w-20 object-contain" />
                  ) : business.icon_name ? (
                    <div className="h-20 w-20 flex items-center justify-center rounded-xl" style={{ backgroundColor: "#e0f2f1" }}>
                      {(() => {
                        const IconComponent = iconMap[business.icon_name] || iconMap.default;
                        return <IconComponent size={48} style={{ color: "#000000" }} />;
                      })()}
                    </div>
                  ) : (
                    <div className="h-20 w-20 flex items-center justify-center rounded-xl" style={{ backgroundColor: "#e0f2f1" }}>
                      <FileText size={48} style={{ color: "#000000" }} />
                    </div>
                  )}
                  <h3 className="mt-4 text-lg font-semibold" style={{ color: "#064e3b" }}>{business.name}</h3>
                  <p className="mt-1 text-sm" style={{ color: "#065f46" }}>{business.country}</p>
                  <p className="mt-1 text-sm" style={{ color: "#065f46" }}>{business.technology}</p>
                  <p className="mt-1 text-sm" style={{ color: "#065f46" }}>{business.organisation_type}</p>
                  <p className="mt-2" style={{ color: "#064e3b" }}>{business.description}</p>
                  {business.website_url && (
                    <a
                      href={business.website_url.startsWith("http") ? business.website_url : `https://${business.website_url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block rounded-full px-6 py-2 text-sm font-semibold text-white transition hover:scale-105"
                      style={{ backgroundColor: "#8bc046" }}
                    >
                      Visit Website
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="py-12 px-4" style={{ backgroundColor: "#064e3b", color: "#ffffff" }}>
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-semibold">Africa–China Renewable Energy Partnership</h3>
              <p className="mt-2" style={{ color: "#a7f3d0" }}>
                {settings?.footer?.description || "A dedicated platform connecting Kenya's renewable energy sector with Chinese technology, investment, and business opportunities."}
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Quick Links</h3>
              <ul className="mt-2 space-y-2">
                {settings?.quickLinks?.map((link, index) => (
                  <li key={index}>
                    <a
                      href={/^(https?:|mailto:|#|\/)/.test(link.url) ? link.url : `https://${link.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:opacity-80"
                      style={{ color: "#a7f3d0" }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    onClick={() => scrollToSection("business-database")}
                    className="transition hover:opacity-80"
                    style={{ color: "#a7f3d0" }}
                  >
                    Business Database
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Contact</h3>
              <p className="mt-2" style={{ color: "#a7f3d0" }}>
                <a
                  href={`mailto:${settings?.footer?.contactEmail || "info@kerea.org"}`}
                  className="transition hover:opacity-80"
                  style={{ color: "#a7f3d0" }}
                >
                  {settings?.footer?.contactEmail || "info@kerea.org"}
                </a>
              </p>
            </div>
          </div>
          <div className="mt-8 border-t pt-8 text-center" style={{ borderColor: "#a7f3d0", color: "#a7f3d0" }}>
            <p>© 2026 Kenya Renewable Energy Association (KEREA). All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WriPartnershipPage;
