"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Sparkles, Smile, Star, Mail } from 'lucide-react';

export default function LuxuryDentistPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="smallMedium"
      sizing="mediumLargeSizeMediumTitles"
      background="aurora"
      cardStyle="layered-gradient"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Luxury Dental Care"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Schedule Consultation",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="California's Premier Luxury Dental Practice"
          description="Experience world-class cosmetic and restorative dentistry with cutting-edge technology. Our award-winning dentists are committed to creating stunning smiles with personalized care and exceptional attention to detail."
          tag="Excellence Since 2005"
          tagIcon={Sparkles}
          background={{ variant: "glowing-orb" }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/dentist/hero/hero1.avif"
          imageAlt="Modern luxury dental practice with state-of-the-art equipment"
          imagePosition="right"
          kpis={[
            { value: "5000+", label: "Satisfied Patients" },
            { value: "99.8%", label: "Satisfaction Rate" },
            { value: "15+", label: "Industry Awards" }
          ]}
          enableKpiAnimation={true}
          buttons={[
            { text: "View Our Services", href: "#services" },
            { text: "Book Your Visit", href: "#contact" }
          ]}
          mediaAnimation="slide-up"
        />
      </div>

      <div id="services" data-section="services">
        <ProductCardTwo
          title="Our Signature Services"
          description="From cosmetic enhancement to restorative excellence, our comprehensive services transform smiles and improve oral health with precision and artistry."
          tag="Premium Dental Services"
          tagIcon={Smile}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          useInvertedBackground={true}
          products={[
            { id: "1", brand: "Cosmetic", name: "Smile Design & Whitening", price: "From $500", rating: 5, reviewCount: "234", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/dentist/services/service1.avif" },
            { id: "2", brand: "Restorative", name: "Dental Implants & Crowns", price: "From $1,200", rating: 5, reviewCount: "312", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/dentist/services/service2.avif" },
            { id: "3", brand: "Advanced", name: "Orthodontics & Aligners", price: "From $800", rating: 5, reviewCount: "289", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/dentist/services/service3.avif" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[{ type: "text", content: "Trusted Excellence in Dental Care Across California" }]}
          useInvertedBackground={false}
          buttons={[{ text: "Meet Our Team", href: "#testimonials" }]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardOne
          title="Why Choose Our Luxury Practice"
          description="We combine artistic excellence with scientific precision, utilizing the latest technology and techniques."
          tag="Premium Dental Excellence"
          tagIcon={Star}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          useInvertedBackground={true}
          features={[
            { title: "Digital Technology", description: "3D imaging and computer-aided design.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/dentist/about/about1.avif" },
            { title: "Master Craftsmanship", description: "Award-winning dentists with decades of experience.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/dentist/about/about2.avif" }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="What Our Patients Say"
          description="Discover why hundreds of California's discerning patients trust us."
          tag="Patient Reviews"
          showRating={true}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            { id: "1", name: "Jennifer Martinez", handle: "@jmartinez", testimonial: "The most professional and caring dental experience I've ever had.", rating: 5 },
            { id: "2", name: "Robert Chen", handle: "@robertc", testimonial: "Finally found a dentist who understands aesthetics and function.", rating: 5 },
            { id: "3", name: "Sarah Williams", handle: "@swilliams", testimonial: "This is the place where art meets science.", rating: 5 }
          ]}
        />
      </div>

      <div id="appointment" data-section="appointment">
        <ContactCTA
          tag="Appointment"
          title="Ready for a Radiant Smile?"
          description="Book your priority appointment today and start your journey to optimal oral health."
          buttons={[{ text: "Book Now", href: "#contact" }]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get In Touch"
          tagIcon={Mail}
          title="Schedule Your Luxury Dental Experience"
          description="Connect with our team to discuss your smile goals."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/dentist/contact/contact.avif"
          background={{ variant: "plain" }}
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Luxury Dental Care California"
          columns={[
            {
              title: "Contact",              items: [
                { label: "123 Dental Lane, CA", href: "#" },
                { label: "(555) 123-4567", href: "tel:5551234567" },
                { label: "Mon-Fri: 9am-6pm", href: "#" }
              ]
            },
            {
              title: "Services",              items: [{ label: "Cosmetic", href: "#services" }, { label: "Implants", href: "#services" }]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}