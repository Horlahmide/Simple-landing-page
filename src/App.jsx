import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturesSection from "./components/FeaturesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import "./App.css";

// Import testimonial avatars
import avatar1 from "./assets/square-pic.jpg";
import avatar2 from "./assets/square-pic-2.jpg";
import avatar3 from "./assets/potrait-pic-2 (1).jpg";
import avatar4 from "./assets/potrait-pic-2 (2).jpg";

function App() {
  // Hero section data
  const heroData = {
    title: "Manage Your Projects with TaskFlow",
    description:
      "Collaborate, organize, and deliver projects faster. Keep your team in sync with the all-in-one project management platform.",
    buttonText: "Get Started Free",
  };

  // Features data
  const featuresData = [
    {
      title: "Easy Task Management",
      description:
        "Create, assign, and track tasks with simple drag-and-drop interface.",
      icon: "check_circle",
    },
    {
      title: "Real-time Collaboration",
      description:
        "Work together seamlessly with instant updates and team comments.",
      icon: "groups",
    },
    {
      title: "Beautiful Dashboards",
      description:
        "Get insights with customizable dashboards and detailed analytics.",
      icon: "dashboard",
    },
    {
      title: "Mobile Friendly",
      description:
        "Access your projects anywhere, anytime with our mobile app.",
      icon: "phone_iphone",
    },
    {
      title: "Integrations",
      description:
        "Connect with your favorite tools and automate your workflow.",
      icon: "integration_instructions",
    },
    {
      title: "Security First",
      description:
        "Enterprise-grade security to keep your data safe and protected.",
      icon: "security",
    },
  ];

  // Testimonials data
  const testimonialsData = [
    {
      name: "Sarah Johnson",
      role: "Project Manager, Tech Co",
      message:
        "TaskFlow has transformed how our team works. We're now 40% more productive and deliveries are always on time!",
      image: avatar1,
    },
    {
      name: "Michael Chen",
      role: "Startup Founder",
      message:
        "The best investment we made for our growing team. Simple yet powerful. Highly recommended!",
      image: avatar2,
    },
    {
      name: "Emily Rodriguez",
      role: "Scrum Master, Design Agency",
      message:
        "We tried other tools, but TaskFlow stands out with its intuitive interface and amazing support.",
      image: avatar3,
    },
    {
      name: "David Williams",
      role: "CTO, Enterprise Solutions",
      message:
        "Perfect for managing complex projects across multiple teams. The integration options are fantastic.",
      image: avatar4,
    },
  ];

  // CTA section data
  const ctaData = {
    heading: "Ready to Transform Your Project Management?",
    text: "Join thousands of teams using TaskFlow to deliver better results, faster.",
    buttonText: "Start Your Free Trial Today",
  };

  return (
    <>
      <Navbar />
      <Hero
        title={heroData.title}
        description={heroData.description}
        buttonText={heroData.buttonText}
      />
      <FeaturesSection features={featuresData} />
      <TestimonialsSection testimonials={testimonialsData} />
      <CTASection
        heading={ctaData.heading}
        text={ctaData.text}
        buttonText={ctaData.buttonText}
      />
      <Footer />
    </>
  );
}

export default App;
