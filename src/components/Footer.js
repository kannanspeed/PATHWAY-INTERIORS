import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin, ArrowUp } from 'lucide-react';

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  color: white;
  padding: 4rem 2rem 2rem;
  position: relative;
  overflow: hidden;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 3rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const FooterSection = styled.div`
  z-index: 2;
`;

const FooterTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: #c4a484;
  margin-bottom: 1.5rem;
  font-family: 'Playfair Display', serif;
`;

const FooterText = styled.p`
  color: #ccc;
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const FooterLink = styled.a`
  color: #ccc;
  text-decoration: none;
  display: block;
  margin-bottom: 0.8rem;
  transition: color 0.3s ease;

  &:hover {
    color: #c4a484;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialIcon = styled(motion.a)`
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: linear-gradient(135deg, #c4a484 0%, #a88a6a 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(196, 164, 132, 0.4);
  }
`;

const ContactInfo = styled.div`
  margin-bottom: 1rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #ccc;
  margin-bottom: 0.8rem;
`;

const BottomFooter = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Copyright = styled.p`
  color: #999;
  font-size: 0.9rem;
`;

const ScrollToTop = styled(motion.button)`
  background: linear-gradient(135deg, #c4a484 0%, #a88a6a 100%);
  color: white;
  border: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(196, 164, 132, 0.3);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(196, 164, 132, 0.4);
  }
`;

const BackgroundDecoration = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
`;

const DecorativeShape = styled(motion.div)`
  position: absolute;
  background: linear-gradient(135deg, rgba(196, 164, 132, 0.05) 0%, rgba(230, 211, 184, 0.05) 100%);
  border-radius: 50%;
`;

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <FooterContainer>
      <BackgroundDecoration>
        <DecorativeShape
          style={{
            width: '200px',
            height: '200px',
            top: '10%',
            right: '10%',
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <DecorativeShape
          style={{
            width: '150px',
            height: '150px',
            bottom: '20%',
            left: '5%',
          }}
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </BackgroundDecoration>

      <Container>
        <FooterGrid>
          <FooterSection>
                                    <FooterTitle>PATHWAY INTERIORS</FooterTitle>
            <FooterText>
              Creating extraordinary interior experiences that reflect your unique vision 
              and exceed your expectations. We transform spaces into timeless works of art.
            </FooterText>
            <SocialLinks>
              <SocialIcon
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Facebook size={20} />
              </SocialIcon>
              <SocialIcon
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Instagram size={20} />
              </SocialIcon>
              <SocialIcon
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Twitter size={20} />
              </SocialIcon>
              <SocialIcon
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Linkedin size={20} />
              </SocialIcon>
            </SocialLinks>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Our Services</FooterTitle>
            <FooterLink href="#services">Interior Design Consultation</FooterLink>
            <FooterLink href="#services">Full Home Renovation</FooterLink>
            <FooterLink href="#services">Luxury Furniture Design</FooterLink>
            <FooterLink href="#services">Commercial Design</FooterLink>
            <FooterLink href="#services">Premium Materials</FooterLink>
            <FooterLink href="#services">Project Management</FooterLink>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Quick Links</FooterTitle>
            <FooterLink href="#hero">Home</FooterLink>
            <FooterLink href="#about">About Us</FooterLink>
            <FooterLink href="#portfolio">Portfolio</FooterLink>
            <FooterLink href="#contact">Contact</FooterLink>
            <FooterLink href="#services">Services</FooterLink>
            <FooterLink href="#portfolio">Projects</FooterLink>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Contact Information</FooterTitle>
            <ContactInfo>
              <ContactItem>
                <span>📍</span>
                <span>123 Design Street, Luxury City, LC 12345</span>
              </ContactItem>
              <ContactItem>
                <span>📞</span>
                <span>+1 (555) 123-4567</span>
              </ContactItem>
              <ContactItem>
                <span>✉️</span>
                <span>info@pathwayinteriors.com</span>
              </ContactItem>
              <ContactItem>
                <span>🕒</span>
                <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
              </ContactItem>
            </ContactInfo>
          </FooterSection>
        </FooterGrid>

        <BottomFooter>
                                <Copyright>
                        © 2024 Pathway Interiors. All rights reserved. | Privacy Policy | Terms of Service
                      </Copyright>
          <ScrollToTop
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={20} />
          </ScrollToTop>
        </BottomFooter>
      </Container>
    </FooterContainer>
  );
};

export default Footer;
