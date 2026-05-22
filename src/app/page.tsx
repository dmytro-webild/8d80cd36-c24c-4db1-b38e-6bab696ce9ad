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
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="BE STRONGER"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "sparkles-gradient",
      }}
      title="Unleash Your True Human Potential"
      description="Elite performance coaching for those who demand excellence. We optimize physiology, mindset, and recovery to help you outperform the competition."
      tag="ELITE PERFORMANCE"
      buttons={[
        {
          text: "Start Coaching",
          href: "#contact",
        },
        {
          text: "Learn Our Methodology",
          href: "#about",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-stretching_23-2149142342.jpg",
          imageAlt: "Dynamic Performance",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-youg-afro-american-sports-man-doing-pushup-exercise_171337-8271.jpg",
          imageAlt: "Muscle Focus",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-background-with-colorful-lights_23-2147881558.jpg",
          imageAlt: "Motion Blur",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-gym-equipment_23-2151114233.jpg",
          imageAlt: "Gym Facility",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-stretching_23-2148267181.jpg",
          imageAlt: "Sprint Movement",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/physical-activity-stats-around-person_23-2150163347.jpg",
          imageAlt: "Pulse Analytics",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Science-Based Performance Coaching"
      buttons={[
        {
          text: "Meet The Coaches",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Physiological Data",
          description: "Continuous monitoring and analysis of your performance metrics.",
          imageSrc: "http://img.b2bpic.net/free-photo/data-stats-around-person-doing-physical-activity_23-2150165183.jpg",
          imageAlt: "Data",
        },
        {
          title: "Custom Nutrition",
          description: "Precision meal planning tailored to your exact metabolic needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/healthy-food-with-dumbbells-wooden-background_23-2147882203.jpg",
          imageAlt: "Nutrition",
        },
        {
          title: "Recovery Protocols",
          description: "Sleep, inflammation management, and CNS recovery coaching.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-foam-roller_23-2151817394.jpg",
          imageAlt: "Recovery",
        },
      ]}
      title="Comprehensive Optimization"
      description="We bridge the gap between amateur effort and elite results through advanced methodologies."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="depth-3d"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "15%",
          description: "Avg. V02 Max Increase",
        },
        {
          id: "m2",
          value: "22%",
          description: "Recovery Speed Up",
        },
        {
          id: "m3",
          value: "400+",
          description: "Elite Athletes Coached",
        },
      ]}
      title="Proven Performance Results"
      description="Numbers define the truth. Here is the impact we deliver to our clients."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Johnathan Doe",
          role: "Pro Athlete",
          testimonial: "BE STRONGER fundamentally changed how I train and recover. My performance levels have never been this consistent.",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-dark-skinned-tired-male-jogger-having-rest-riverside-after-every-morning-outdoor-workout-sitting-pavement-thinking-about-his-future-career-looking-serious-sad-thoughtful_273609-1180.jpg",
        },
        {
          id: "t2",
          name: "Sarah Smith",
          role: "Triathlete",
          testimonial: "The precision of their data-driven approach is unmatched. I finally feel like I have an elite team behind me.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-sportive-girl-posing-with-crossed-arms-dark-wall_176420-624.jpg",
        },
        {
          id: "t3",
          name: "Michael Chen",
          role: "Executive",
          testimonial: "I needed to perform at work as hard as I do in the gym. This coaching program helped me balance both perfectly.",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-businessman-low-angle-view-confident-handsome-man-elegant-suit-looking-away-while-standing-outdoors-against-skyscraper-background_613910-20119.jpg",
        },
        {
          id: "t4",
          name: "Emma Watson",
          role: "Professional Runner",
          testimonial: "Their recovery protocols saved my season. I am now stronger and faster than I was three years ago.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-redhead-bearded-male-eyeglasses-dressed-elegant-wool-suit-grey-background_613910-15599.jpg",
        },
        {
          id: "t5",
          name: "David V.",
          role: "Performance Enthusiast",
          testimonial: "Hands down the most professional performance coaching in the industry.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-athletic-man-black-background_613910-9870.jpg",
        },
      ]}
      title="Client Success Stories"
      description="See why high-performers trust BE STRONGER with their legacy."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "PerformLab",
        "EliteSports",
        "PulseMetrics",
        "CoreFitness",
        "BioMedica",
        "ActionSync",
        "PeakPerformance",
      ]}
      title="Trusted By Industry Leaders"
      description="We are proud to partner with the world's most innovative performance and wellness labs."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Who is this for?",
          content: "Our coaching is for high-performers, elite athletes, and driven executives ready to take their health to the next level.",
        },
        {
          id: "q2",
          title: "How do we start?",
          content: "Schedule an initial discovery call where we'll review your current performance goals and history.",
        },
        {
          id: "q3",
          title: "Is this remote?",
          content: "Yes, we work with elite clients globally using digital monitoring tools to provide real-time coaching.",
        },
      ]}
      title="Common Questions"
      description="Clarifying our process to help you get started."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="GET STARTED"
      title="Claim Your Elite Status"
      description="Stop guessing your progress and start optimizing. Get in touch with our team today."
      buttons={[
        {
          text: "Book Consultation",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="BE STRONGER"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
