"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="blurBottom"
        cardStyle="glass-depth"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        { name: "Sobre Nosotros", id: "#about" },
        { name: "Servicios", id: "#features" },
        { name: "Testimonios", id: "#testimonials" },
        { name: "Contacto", id: "#contact" },
      ]}
      brandName="BE STRONGER"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{ variant: "sparkles-gradient" }}
      title="Libera Tu Verdadero Potencial Humano"
      description="Coaching de rendimiento de élite para quienes exigen excelencia. Optimizamos tu fisiología, mentalidad y recuperación para superar a la competencia."
      tag="RENDIMIENTO DE ÉLITE"
      buttons={[
        { text: "Empezar Coaching", href: "#contact" },
        { text: "Nuestra Metodología", href: "#about" },
      ]}
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-stretching_23-2149142342.jpg", imageAlt: "Rendimiento Dinámico" },
        { imageSrc: "http://img.b2bpic.net/free-photo/portrait-youg-afro-american-sports-man-doing-pushup-exercise_171337-8271.jpg", imageAlt: "Enfoque Muscular" },
        { imageSrc: "http://img.b2bpic.net/free-photo/abstract-background-with-colorful-lights_23-2147881558.jpg", imageAlt: "Desenfoque de Movimiento" },
        { imageSrc: "http://img.b2bpic.net/free-photo/3d-gym-equipment_23-2151114233.jpg", imageAlt: "Instalaciones de Gimnasio" },
        { imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-stretching_23-2148267181.jpg", imageAlt: "Movimiento de Sprint" },
        { imageSrc: "http://img.b2bpic.net/free-photo/physical-activity-stats-around-person_23-2150163347.jpg", imageAlt: "Análisis de Pulso" },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Coaching de Rendimiento Basado en Ciencia"
      buttons={[
        { text: "Conoce a los Entrenadores", href: "#contact" },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        { title: "Datos Fisiológicos", description: "Monitoreo continuo y análisis de tus métricas de rendimiento.", imageSrc: "http://img.b2bpic.net/free-photo/data-stats-around-person-doing-physical-activity_23-2150165183.jpg", imageAlt: "Datos" },
        { title: "Nutrición Personalizada", description: "Planificación de comidas de precisión adaptada a tus necesidades metabólicas exactas.", imageSrc: "http://img.b2bpic.net/free-photo/healthy-food-with-dumbbells-wooden-background_23-2147882203.jpg", imageAlt: "Nutrición" },
        { title: "Protocolos de Recuperación", description: "Coaching sobre sueño, control de la inflamación y recuperación del SNC.", imageSrc: "http://img.b2bpic.net/free-photo/still-life-foam-roller_23-2151817394.jpg", imageAlt: "Recuperación" },
      ]}
      title="Optimización Integral"
      description="Cerramos la brecha entre el esfuerzo amateur y los resultados de élite mediante metodologías avanzadas."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="depth-3d"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        { id: "m1", value: "15%", description: "Aumento Promedio V02 Max" },
        { id: "m2", value: "22%", description: "Aceleración de Recuperación" },
        { id: "m3", value: "400+", description: "Atletas de Élite Entrenados" },
      ]}
      title="Resultados Comprobados"
      description="Los números definen la verdad. Estos son los resultados que entregamos a nuestros clientes."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      textboxLayout="split"
      useInvertedBackground={true}
      animationType="depth-3d"
      testimonials={[
        { id: "t1", name: "Juan Pérez", role: "Atleta Pro", testimonial: "Extraordinaria atención, las terapias de rehabilitación insuperables!!!", imageSrc: "http://img.b2bpic.net/free-photo/handsome-dark-skinned-tired-male-jogger-having-rest-riverside-after-every-morning-outdoor-workout-sitting-pavement-thinking-about-his-future-career-looking-serious-sad-thoughtful_273609-1180.jpg" },
        { id: "t2", name: "María Gómez", role: "Triatleta", testimonial: "Excelente trato por parte de los instructores, siempre al pendiente de ti.", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-sportive-girl-posing-with-crossed-arms-dark-wall_176420-624.jpg" },
        { id: "t3", name: "Carlos Ruiz", role: "Ejecutivo", testimonial: "Excelente servicio y trato personalizado", imageSrc: "http://img.b2bpic.net/free-photo/modern-businessman-low-angle-view-confident-handsome-man-elegant-suit-looking-away-while-standing-outdoors-against-skyscraper-background_613910-20119.jpg" },
      ]}
      title="Testimonios de Clientes"
      description="Descubre por qué los de alto rendimiento confían en BE STRONGER."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={["PerformLab", "EliteSports", "PulseMetrics", "CoreFitness", "BioMedica", "ActionSync", "PeakPerformance"]}
      title="Con la Confianza de Líderes de la Industria"
      description="Estamos orgullosos de asociarnos con los laboratorios de bienestar y rendimiento más innovadores."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        { id: "q1", title: "¿Para quién es esto?", content: "Nuestro coaching es para personas de alto rendimiento, atletas de élite y ejecutivos decididos a llevar su salud al siguiente nivel." },
        { id: "q2", title: "¿Cómo empezamos?", content: "Programa una llamada de descubrimiento inicial donde revisaremos tus metas actuales de rendimiento y tu historial." },
        { id: "q3", title: "¿Es esto remoto?", content: "Sí, trabajamos con clientes de élite a nivel mundial utilizando herramientas digitales de monitoreo para brindar coaching en tiempo real." },
      ]}
      title="Preguntas Frecuentes"
      description="Clarificamos nuestro proceso para ayudarte a comenzar."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{ variant: "sparkles-gradient" }}
      tag="EMPIEZA AHORA"
      title="Reclama Tu Estatus de Élite"
      description="Contacto: C. Francia 1623 | Tel: 33 2042 2195 | Horario: Lun-Vie 7am-9pm, Sáb 8am-2pm. Sitio web: bestronger.mx"
      buttons={[{ text: "Reservar Consulta", href: "#" }]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        { items: [{ label: "Servicios", href: "#features" }, { label: "Sobre Nosotros", href: "#about" }, { label: "Contacto", href: "#contact" }] },
        { items: [{ label: "Dirección: C. Francia 1623", href: "#" }, { label: "Tel: 33 2042 2195", href: "tel:3320422195" }, { label: "Web: bestronger.mx", href: "https://bestronger.mx" }] },
      ]}
      logoText="BE STRONGER"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}