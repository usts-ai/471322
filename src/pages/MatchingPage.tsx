import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import ProfileCard from '../components/ProfileCard';
import ActionButtons from '../components/ActionButtons';
import BottomNavigation from '../components/BottomNavigation';

interface Profile {
  id: number;
  name: string;
  age: number;
  location: string;
  bio: string;
  image: string;
  category: 'A' | 'B';
}

const mockProfiles: Profile[] = [
  {
    id: 1,
    name: 'Sophie',
    age: 28,
    location: 'Paris, France',
    bio: 'Passionnée par la photographie et les voyages. J\'aime découvrir de nouveaux endroits et partager des moments authentiques.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop',
    category: 'A',
  },
  {
    id: 2,
    name: 'Lucas',
    age: 32,
    location: 'Lyon, France',
    bio: 'Développeur créatif, amoureux de la technologie et des innovations. Toujours prêt pour de nouvelles aventures.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    category: 'B',
  },
  {
    id: 3,
    name: 'Emma',
    age: 26,
    location: 'Marseille, France',
    bio: 'Designer graphique avec une passion pour l\'art moderne. J\'adore créer et m\'inspirer de la beauté qui m\'entoure.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop',
    category: 'A',
  },
  {
    id: 4,
    name: 'Thomas',
    age: 30,
    location: 'Toulouse, France',
    bio: 'Entrepreneur et passionné de sport. J\'aime les défis et les projets qui ont du sens.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop',
    category: 'B',
  },
  {
    id: 5,
    name: 'Léa',
    age: 29,
    location: 'Nice, France',
    bio: 'Chef cuisinière amoureuse de la gastronomie française. Partageons de bons moments autour d\'un repas.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop',
    category: 'A',
  },
  {
    id: 6,
    name: 'Alexandre',
    age: 31,
    location: 'Bordeaux, France',
    bio: 'Architecte avec une vision moderne. Passionné par l\'urbanisme et le design durable.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop',
    category: 'B',
  },
];

const MatchingPage: React.FC = () => {
  const [profiles, setProfiles] = useState<Profile[]>(mockProfiles);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState<number[]>([]);

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right') {
      setMatches([...matches, profiles[currentIndex].id]);
    }
    setCurrentIndex((prev) => prev + 1);
  };

  const handlePass = () => {
    handleSwipe('left');
  };

  const handleLike = () => {
    handleSwipe('right');
  };

  const currentProfiles = profiles.slice(currentIndex, currentIndex + 3).reverse();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pb-24">
      <Header />
      
      <div className="pt-20 sm:pt-24 pb-32 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-md mx-auto"
        >
          {currentIndex < profiles.length ? (
            <div className="relative h-[500px] sm:h-[550px] md:h-[600px] lg:h-[700px]">
              <AnimatePresence>
                {currentProfiles.map((profile, index) => (
                  <ProfileCard
                    key={profile.id}
                    profile={profile}
                    onSwipe={handleSwipe}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-12 sm:py-20 px-4"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center"
              >
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
                Plus de profils pour le moment
              </h2>
              <p className="text-base sm:text-lg text-gray-600 mb-8">
                Revenez plus tard pour découvrir de nouvelles personnes !
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setCurrentIndex(0);
                  setProfiles([...mockProfiles]);
                }}
                className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold shadow-lg"
              >
                Recharger les profils
              </motion.button>
            </motion.div>
          )}

          {currentIndex < profiles.length && (
            <ActionButtons onPass={handlePass} onLike={handleLike} />
          )}

          {matches.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 text-center"
            >
              <p className="text-gray-600">
                <span className="font-bold text-pink-600">{matches.length}</span> match{matches.length > 1 ? 'es' : ''} trouvé{matches.length > 1 ? 's' : ''} !
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default MatchingPage;