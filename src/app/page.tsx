"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TeamCardThree from '@/components/sections/team/TeamCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Award, Heart, Clock, Star, Sunrise, Sparkles, ChefHat, MessageSquare, Users, Handshake, MapPin } from "lucide-react";

const assetMap: { id: string; url: string; alt?: string }[] = [
  {
    "id": "hero-bakery",
    "url": "https://images.pexels.com/photos/32459865/pexels-photo-32459865.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Inviting bakery interior showcasing a variety of fresh breads and pastries on display in a warm setting."
  },
  {
    "id": "about-baking",
    "url": "https://images.pexels.com/photos/34363022/pexels-photo-34363022.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Close-up of hands rolling dough with a pin on a flour-dusted wooden table."
  },
  {
    "id": "croissant-product",
    "url": "https://images.pexels.com/photos/6205522/pexels-photo-6205522.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Crop anonymous female employee in apron putting tasty pastries with tongs on plate in bakery"
  },
  {
    "id": "sourdough-product",
    "url": "https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Close-up of two freshly baked loaves with crispy crust, ideal for food and still life photography."
  },
  {
    "id": "pastry-product",
    "url": "https://images.pexels.com/photos/4906454/pexels-photo-4906454.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Assorted yummy sweets and bakery products places on counter of confectionery shop in daytime"
  },
  {
    "id": "feature-ingredients",
    "url": "https://images.pexels.com/photos/6287327/pexels-photo-6287327.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Close-up of homemade pasta dough with fresh tomatoes and ingredients in a rustic kitchen setting."
  },
  {
    "id": "feature-oven",
    "url": "https://images.pexels.com/photos/16791094/pexels-photo-16791094.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Delicious traditional flatbread baking over an open flame in Malatya, Türkiye, showcasing local culinary heritage."
  },
  {
    "id": "feature-craft",
    "url": "https://images.pexels.com/photos/6061894/pexels-photo-6061894.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Woman preparing dough with herb filling for homemade pastry in modern kitchen."
  },
  {
    "id": "testimonial-1",
    "url": "https://images.pexels.com/photos/3801426/pexels-photo-3801426.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Positive young woman in uniform smiling while standing at counter desk in  cafe"
  },
  {
    "id": "testimonial-2",
    "url": "https://images.pexels.com/photos/6670973/pexels-photo-6670973.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Close-up of a smiling man with a beard in natural light indoors."
  },
  {
    "id": "testimonial-3",
    "url": "https://images.pexels.com/photos/34345272/pexels-photo-34345272.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "smiling woman professional portrait - Photo by Roman Biernacki"
  },
  {
    "id": "testimonial-4",
    "url": "https://images.pexels.com/photos/3777570/pexels-photo-3777570.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "A confident businessman smiling in a black suit with an outdoor background."
  },
  {
    "id": "team-baker-1",
    "url": "https://images.pexels.com/photos/7552730/pexels-photo-7552730.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Hands holding color swatches over cupcakes and packaging in a bright setting."
  },
  {
    "id": "team-baker-2",
    "url": "https://images.pexels.com/photos/5560022/pexels-photo-5560022.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "From above of crop attentive African American girl in chef uniform preparing delicious chocolate treat above saucer"
  },
  {
    "id": "team-owner",
    "url": "https://images.pexels.com/photos/7552730/pexels-photo-7552730.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Hands holding color swatches over cupcakes and packaging in a bright setting."
  },
  {
    "id": "contact-bakery",
    "url": "https://images.pexels.com/photos/28125904/pexels-photo-28125904.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Street view of Vesuvio Bakery with green awning and outdoor seating. Iconic urban charm."
  },
  {
    "id": "local-cafe-logo",
    "url": "https://images.pexels.com/photos/16012040/pexels-photo-16012040.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Close-up of a coffee cup on a wooden table in a cozy cafe setting."
  },
  {
    "id": "restaurant-logo",
    "url": "https://images.pexels.com/photos/4473358/pexels-photo-4473358.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Asian woman in apron holding tablet in front of a blue door with signage."
  },
  {
    "id": "hotel-logo",
    "url": "https://images.pexels.com/photos/6899531/pexels-photo-6899531.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Chic and modern interior lounge featuring floral decor, velvet sofa, and stylish lighting."
  },
  {
    "id": "catering-logo",
    "url": "https://images.pexels.com/photos/6867964/pexels-photo-6867964.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "A delivery sticker featuring a scooter on a motorcycle's metallic surface."
  },
  {
    "id": "grocery-logo",
    "url": "https://images.pexels.com/photos/8805430/pexels-photo-8805430.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "A woman examining a selection of olives in a gourmet food store with a variety of options."
  },
  {
    "id": "bistro-logo",
    "url": "https://images.pexels.com/photos/586561/pexels-photo-586561.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Elegant black and white capture of Parisian bistro chairs outside a cafe, showcasing classic French style."
  },
  {
    "id": "market-logo",
    "url": "https://images.pexels.com/photos/2893525/pexels-photo-2893525.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Close-up of fresh green bell peppers and chili peppers, showcasing vibrant and organic produce in a market setting."
  }
];

export default function Home() {
  // Asset resolution helper function
  const resolveAsset = (assetId: string) => {
    const asset = assetMap.find(a => a.id === assetId);
    return {
      url: asset?.url ?? "/public/images/placeholder.webp",
      alt: asset?.alt ?? "Decorative image"
    };
  };

  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          navItems={[
            { name: "About", id: "about" },
            { name: "Products", id: "products" },
            { name: "Gallery", id: "gallery" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Golden Crust Bakery"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Artisan Bakery Since 1985"
          description="Fresh baked breads, pastries, and desserts made daily with traditional methods and the finest ingredients"
          tag="Family Owned"
          tagIcon={Award}
          buttons={[
            { text: "View Menu", href: "products" },
            { text: "Visit Us", href: "contact" }
          ]}
          imageSrc={resolveAsset("hero-bakery").url}
          imageAlt={resolveAsset("hero-bakery").alt}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Our Story"
          description="Three generations of baking excellence, bringing you the authentic taste of traditional European bakery craftsmanship"
          tag="Heritage"
          tagIcon={Heart}
          bulletPoints={[
            {
              title: "Traditional Methods",
              description: "Time-honored techniques passed down through generations",
              icon: Clock
            },
            {
              title: "Premium Ingredients",
              description: "Sourced locally and imported from the finest suppliers",
              icon: Star
            },
            {
              title: "Daily Fresh",
              description: "Everything baked fresh daily before dawn",
              icon: Sunrise
            }
          ]}
          imageSrc={resolveAsset("about-baking").url}
          imageAlt={resolveAsset("about-baking").alt}
          imagePosition="right"
          buttons={[{ text: "Our Process", href: "gallery" }]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardThree
          title="What Makes Us Special"
          description="Discover the craftsmanship and dedication behind every item we create"
          tag="Quality"
          tagIcon={Sparkles}
          features={[
            {
              id: "01",
              title: "Organic Ingredients",
              description: "We use only certified organic flour, natural yeast, and premium ingredients",
              imageSrc: resolveAsset("feature-ingredients").url,
              imageAlt: resolveAsset("feature-ingredients").alt
            },
            {
              id: "02",
              title: "Wood-Fired Ovens",
              description: "Traditional brick ovens create that perfect crust and authentic flavor",
              imageSrc: resolveAsset("feature-oven").url,
              imageAlt: resolveAsset("feature-oven").alt
            },
            {
              id: "03",
              title: "Master Craftmanship",
              description: "Each loaf shaped by hand with decades of baking expertise",
              imageSrc: resolveAsset("feature-craft").url,
              imageAlt: resolveAsset("feature-craft").alt
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Fresh Daily Selection"
          description="Handcrafted breads, pastries, and treats baked fresh every morning"
          tag="Menu"
          tagIcon={ChefHat}
          products={[
            {
              id: "1",
              brand: "Golden Crust",
              name: "Butter Croissants",
              price: "$3.50",
              rating: 5,
              reviewCount: "240",
              imageSrc: resolveAsset("croissant-product").url,
              imageAlt: resolveAsset("croissant-product").alt
            },
            {
              id: "2",
              brand: "Golden Crust",
              name: "Sourdough Loaves",
              price: "$8.00",
              rating: 5,
              reviewCount: "189",
              imageSrc: resolveAsset("sourdough-product").url,
              imageAlt: resolveAsset("sourdough-product").alt
            },
            {
              id: "3",
              brand: "Golden Crust",
              name: "French Pastries",
              price: "$4.25",
              rating: 5,
              reviewCount: "156",
              imageSrc: resolveAsset("pastry-product").url,
              imageAlt: resolveAsset("pastry-product").alt
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardTwo
          title="What Our Customers Say"
          description="Real reviews from our loyal customers who love our fresh baked goods"
          tag="Reviews"
          tagIcon={MessageSquare}
          testimonials={[
            {
              id: "1",
              name: "Maria Rodriguez",
              role: "Local Resident",
              testimonial: "The best bakery in town! Their sourdough bread is absolutely incredible and the croissants are perfection. I come here every weekend.",
              imageSrc: resolveAsset("testimonial-1").url,
              imageAlt: resolveAsset("testimonial-1").alt
            },
            {
              id: "2",
              name: "James Patterson",
              role: "Restaurant Owner",
              testimonial: "We've been sourcing our bread from Golden Crust for 5 years. Consistent quality, always fresh, and their customer service is outstanding.",
              imageSrc: resolveAsset("testimonial-2").url,
              imageAlt: resolveAsset("testimonial-2").alt
            },
            {
              id: "3",
              name: "Sarah Chen",
              role: "Food Blogger",
              testimonial: "As a food critic, I'm impressed by their commitment to traditional baking methods. Every bite tells a story of craftsmanship and passion.",
              imageSrc: resolveAsset("testimonial-3").url,
              imageAlt: resolveAsset("testimonial-3").alt
            },
            {
              id: "4",
              name: "Michael Thompson",
              role: "Chef",
              testimonial: "Golden Crust supplies our restaurant with the finest artisan breads. Their consistency and quality are unmatched in the region.",
              imageSrc: resolveAsset("testimonial-4").url,
              imageAlt: resolveAsset("testimonial-4").alt
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardThree
          title="Meet Our Bakers"
          description="The passionate artisans who bring you fresh baked goods every day"
          tag="Team"
          tagIcon={Users}
          members={[
            {
              id: "1",
              name: "Giuseppe Romano",
              role: "Head Baker",
              imageSrc: resolveAsset("team-baker-1").url,
              imageAlt: resolveAsset("team-baker-1").alt
            },
            {
              id: "2",
              name: "Claire Dubois",
              role: "Pastry Chef",
              imageSrc: resolveAsset("team-baker-2").url,
              imageAlt: resolveAsset("team-baker-2").alt
            },
            {
              id: "3",
              name: "Robert Wilson",
              role: "Owner",
              imageSrc: resolveAsset("team-owner").url,
              imageAlt: resolveAsset("team-owner").alt
            }
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Trusted by Local Businesses"
          description="Proud to serve cafes, restaurants, and hotels throughout the region"
          tag="Partners"
          tagIcon={Handshake}
          logos={[
            resolveAsset("local-cafe-logo").url,
            resolveAsset("restaurant-logo").url,
            resolveAsset("hotel-logo").url,
            resolveAsset("catering-logo").url,
            resolveAsset("grocery-logo").url,
            resolveAsset("bistro-logo").url,
            resolveAsset("market-logo").url
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Visit Us"
          tagIcon={MapPin}
          title="Fresh Baked Daily"
          description="Stop by our bakery for the freshest selection or get updates on daily specials and seasonal offerings delivered to your inbox."
          inputPlaceholder="Enter your email"
          buttonText="Get Updates"
          termsText="Subscribe to receive daily specials and baking tips. Unsubscribe anytime."
          imageSrc={resolveAsset("contact-bakery").url}
          imageAlt={resolveAsset("contact-bakery").alt}
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Golden Crust Bakery"
          columns={[
            {
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Story", href: "about" },
                { label: "Meet the Team", href: "team" }
              ]
            },
            {
              items: [
                { label: "Fresh Breads", href: "products" },
                { label: "Pastries", href: "products" },
                { label: "Daily Specials", href: "products" }
              ]
            },
            {
              items: [
                { label: "Visit Us", href: "contact" },
                { label: "Catering", href: "contact" },
                { label: "Wholesale", href: "contact" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}