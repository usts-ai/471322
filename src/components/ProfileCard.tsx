import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';

interface Profile {
  id: number;
  name: string;
  age: number;
  location: string;
  bio: string;
  image: string;
  category: 'A' | 'B';
}

interface ProfileCardProps {
  profile: Profile;
  onSwipe: (direction: 'left' | 'right') => void;
  index: number;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onSwipe, index }) => {
  const [exitX, setExitX] = useState(0);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 100) {
      setExitX(info.offset.x > 0 ? 200 : -200);
      onSwipe(info.offset.x > 0 ? 'right' : 'left');
    }
  };

  const likeOpacity = useTransform(x, [0, 150], [0, 1]);
  const passOpacity = useTransform(x, [-150, 0], [1, 0]);

  return (
    <motion.div
      style={{
        x,
        rotate,
        opacity,
        zIndex: 10 - index,
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={{ x: exitX, opacity: exitX !== 0 ? 0 : 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="absolute w-full max-w-sm mx-auto cursor-grab active:cursor-grabbing touch-none"
      whileDrag={{ cursor: 'grabbing', scale: 1.05 }}
    >
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="relative h-[500px] sm:h-[550px] md:h-[600px]">
          <motion.img
            src={profile.image}
            alt={profile.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <motion.div
            style={{ opacity: likeOpacity }}
            className="absolute top-4 right-4 sm:top-8 sm:right-8 bg-green-500 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full font-bold text-lg sm:text-xl transform rotate-12 border-2 sm:border-4 border-white shadow-lg"
          >
            LIKE
          </motion.div>
          
          <motion.div
            style={{ opacity: passOpacity }}
            className="absolute top-4 left-4 sm:top-8 sm:left-8 bg-red-500 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full font-bold text-lg sm:text-xl transform -rotate-12 border-2 sm:border-4 border-white shadow-lg"
          >
            PASS
          </motion.div>
          
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 mb-2"
            >
              <h2 className="text-2xl sm:text-3xl font-bold">{profile.name}</h2>
              <span className="text-lg sm:text-xl">{profile.age}</span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-2 mb-3"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-base sm:text-lg">{profile.location}</span>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm sm:text-base leading-relaxed line-clamp-3"
            >
              {profile.bio}
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full"
            >
              <span className="text-sm font-semibold">Profil {profile.category}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileCard;