import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float } from '@react-three/drei';
import { Eye, ArrowLeft, ArrowRight, X } from 'lucide-react';

const PortfolioSection = styled.section`
  padding: 6rem 2rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  position: relative;
  overflow: hidden;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const SectionTitle = styled(motion.h2)`
  font-size: clamp(2.5rem, 4vw, 3.5rem);
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

const SectionSubtitle = styled(motion.p)`
  font-size: 1.2rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const PortfolioItem = styled(motion.div)`
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(196, 164, 132, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
    border-color: rgba(196, 164, 132, 0.3);
  }
`;

const ThreeDPreview = styled.div`
  height: 250px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  position: relative;
  overflow: hidden;
`;

const ProjectInfo = styled.div`
  padding: 1.5rem;
`;

const ProjectTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const ProjectCategory = styled.p`
  color: #c4a484;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const ProjectDescription = styled.p`
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 1rem;
`;

const ViewButton = styled.button`
  background: linear-gradient(135deg, #c4a484 0%, #a88a6a 100%);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(196, 164, 132, 0.3);
  }
`;

const Modal = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 2rem;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 20px;
  max-width: 90vw;
  max-height: 90vh;
  overflow: hidden;
  position: relative;
`;

const ModalImage = styled.div`
  width: 100%;
  height: 400px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  position: relative;
`;

const ModalInfo = styled.div`
  padding: 2rem;
`;

const ModalTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

const ModalDescription = styled.p`
  color: #666;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const ModalFeatures = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const FeatureItem = styled.div`
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 10px;
  text-align: center;
`;

const FeatureLabel = styled.div`
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const FeatureValue = styled.div`
  color: #c4a484;
  font-size: 0.9rem;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;

  &:hover {
    background: white;
    transform: scale(1.1);
  }
`;

const NavigationButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const NavButton = styled.button`
  background: linear-gradient(135deg, #c4a484 0%, #a88a6a 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(196, 164, 132, 0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

// 3D Room Components
const LivingRoom = () => (
  <Float speed={2} rotationIntensity={0.3} floatIntensity={0.3}>
    {/* Floor */}
    <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[8, 8]} />
      <meshStandardMaterial color="#8B4513" />
    </mesh>
    {/* Walls */}
    <mesh position={[0, 1, -4]}>
      <boxGeometry args={[8, 4, 0.2]} />
      <meshStandardMaterial color="#F5F5DC" />
    </mesh>
    <mesh position={[-4, 1, 0]}>
      <boxGeometry args={[0.2, 4, 8]} />
      <meshStandardMaterial color="#F5F5DC" />
    </mesh>
    {/* Sofa */}
    <mesh position={[0, -0.5, -2]}>
      <boxGeometry args={[3, 1, 1]} />
      <meshStandardMaterial color="#8B0000" />
    </mesh>
    {/* Coffee Table */}
    <mesh position={[0, -0.8, -1]}>
      <boxGeometry args={[1.5, 0.1, 1]} />
      <meshStandardMaterial color="#654321" />
    </mesh>
    {/* Lamp */}
    <mesh position={[2, 0, -2]}>
      <cylinderGeometry args={[0.1, 0.1, 2]} />
      <meshStandardMaterial color="#FFD700" />
    </mesh>
  </Float>
);

const Kitchen = () => (
  <Float speed={2} rotationIntensity={0.3} floatIntensity={0.3}>
    {/* Floor */}
    <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[6, 6]} />
      <meshStandardMaterial color="#696969" />
    </mesh>
    {/* Cabinets */}
    <mesh position={[0, 0, -2.5]}>
      <boxGeometry args={[5, 2, 0.5]} />
      <meshStandardMaterial color="#8B4513" />
    </mesh>
    {/* Countertop */}
    <mesh position={[0, 0.5, -2.5]}>
      <boxGeometry args={[5, 0.1, 0.6]} />
      <meshStandardMaterial color="#F5F5DC" />
    </mesh>
    {/* Island */}
    <mesh position={[0, -0.5, 0]}>
      <boxGeometry args={[2, 1, 1]} />
      <meshStandardMaterial color="#8B4513" />
    </mesh>
  </Float>
);

const Bedroom = () => (
  <Float speed={2} rotationIntensity={0.3} floatIntensity={0.3}>
    {/* Floor */}
    <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[6, 6]} />
      <meshStandardMaterial color="#F5DEB3" />
    </mesh>
    {/* Bed */}
    <mesh position={[0, -0.3, -1]}>
      <boxGeometry args={[3, 0.6, 2]} />
      <meshStandardMaterial color="#4169E1" />
    </mesh>
    {/* Nightstand */}
    <mesh position={[-1.5, -0.5, -1]}>
      <boxGeometry args={[0.8, 1, 0.8]} />
      <meshStandardMaterial color="#8B4513" />
    </mesh>
    {/* Wardrobe */}
    <mesh position={[2, 0, 0]}>
      <boxGeometry args={[1, 3, 2]} />
      <meshStandardMaterial color="#8B4513" />
    </mesh>
  </Float>
);

const portfolioItems = [
  {
    id: 1,
    title: "Modern Living Room",
    category: "Residential",
    description: "Contemporary living space with premium materials and elegant lighting design.",
    features: {
      "Style": "Modern Contemporary",
      "Area": "450 sq ft",
      "Duration": "8 weeks",
      "Budget": "$45,000"
    },
    component: LivingRoom
  },
  {
    id: 2,
    title: "Luxury Kitchen",
    category: "Residential",
    description: "High-end kitchen renovation with custom cabinetry and premium appliances.",
    features: {
      "Style": "Luxury Modern",
      "Area": "320 sq ft",
      "Duration": "12 weeks",
      "Budget": "$65,000"
    },
    component: Kitchen
  },
  {
    id: 3,
    title: "Master Bedroom Suite",
    category: "Residential",
    description: "Elegant bedroom design with custom furniture and sophisticated color palette.",
    features: {
      "Style": "Classic Elegant",
      "Area": "380 sq ft",
      "Duration": "6 weeks",
      "Budget": "$35,000"
    },
    component: Bedroom
  },
  {
    id: 4,
    title: "Corporate Office",
    category: "Commercial",
    description: "Professional workspace design focusing on productivity and modern aesthetics.",
    features: {
      "Style": "Corporate Modern",
      "Area": "2,500 sq ft",
      "Duration": "16 weeks",
      "Budget": "$180,000"
    },
    component: LivingRoom
  },
  {
    id: 5,
    title: "Boutique Hotel Lobby",
    category: "Hospitality",
    description: "Luxurious hotel lobby with custom lighting and premium finishes.",
    features: {
      "Style": "Luxury Hospitality",
      "Area": "800 sq ft",
      "Duration": "20 weeks",
      "Budget": "$250,000"
    },
    component: Kitchen
  },
  {
    id: 6,
    title: "Penthouse Interior",
    category: "Luxury",
    description: "Ultra-premium penthouse design with exclusive materials and custom artwork.",
    features: {
      "Style": "Ultra Luxury",
      "Area": "3,200 sq ft",
      "Duration": "24 weeks",
      "Budget": "$450,000"
    },
    component: Bedroom
  }
];

const Portfolio = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const openModal = (item) => {
    setSelectedItem(item);
    setCurrentIndex(portfolioItems.findIndex(i => i.id === item.id));
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  const nextItem = () => {
    const nextIndex = (currentIndex + 1) % portfolioItems.length;
    setCurrentIndex(nextIndex);
    setSelectedItem(portfolioItems[nextIndex]);
  };

  const prevItem = () => {
    const prevIndex = currentIndex === 0 ? portfolioItems.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setSelectedItem(portfolioItems[prevIndex]);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <PortfolioSection id="portfolio">
      <Container>
        <SectionHeader>
          <SectionTitle
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Our Portfolio
          </SectionTitle>
          <SectionSubtitle
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Discover our collection of stunning interior design projects that showcase creativity, 
            craftsmanship, and attention to detail.
          </SectionSubtitle>
        </SectionHeader>

        <PortfolioGrid
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {portfolioItems.map((item, index) => (
            <PortfolioItem
              key={item.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              onClick={() => openModal(item)}
            >
              <ThreeDPreview>
                <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[10, 10, 5]} intensity={0.8} />
                  <item.component />
                  <Environment preset="sunset" />
                  <OrbitControls 
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                  />
                </Canvas>
              </ThreeDPreview>
              <ProjectInfo>
                <ProjectTitle>{item.title}</ProjectTitle>
                <ProjectCategory>{item.category}</ProjectCategory>
                <ProjectDescription>{item.description}</ProjectDescription>
                <ViewButton>
                  <Eye size={16} />
                  View Details
                </ViewButton>
              </ProjectInfo>
            </PortfolioItem>
          ))}
        </PortfolioGrid>
      </Container>

      <AnimatePresence>
        {selectedItem && (
          <Modal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ModalContent>
              <CloseButton onClick={closeModal}>
                <X size={20} />
              </CloseButton>
              <ModalImage>
                <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[10, 10, 5]} intensity={0.8} />
                  <selectedItem.component />
                  <Environment preset="sunset" />
                  <OrbitControls 
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                  />
                </Canvas>
              </ModalImage>
              <ModalInfo>
                <ModalTitle>{selectedItem.title}</ModalTitle>
                <ModalDescription>{selectedItem.description}</ModalDescription>
                <ModalFeatures>
                  {Object.entries(selectedItem.features).map(([key, value]) => (
                    <FeatureItem key={key}>
                      <FeatureLabel>{key}</FeatureLabel>
                      <FeatureValue>{value}</FeatureValue>
                    </FeatureItem>
                  ))}
                </ModalFeatures>
                <NavigationButtons>
                  <NavButton onClick={prevItem} disabled={portfolioItems.length === 1}>
                    <ArrowLeft size={16} />
                    Previous
                  </NavButton>
                  <NavButton onClick={nextItem} disabled={portfolioItems.length === 1}>
                    Next
                    <ArrowRight size={16} />
                  </NavButton>
                </NavigationButtons>
              </ModalInfo>
            </ModalContent>
          </Modal>
        )}
      </AnimatePresence>
    </PortfolioSection>
  );
};

export default Portfolio;
