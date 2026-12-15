import React from 'react';
import {
  Apple,
  BookOpen,
  Calendar,
  Camera,
  Coffee,
  Crown,
  Dog,
  Flower2,
  Gift,
  Hammer,
  Languages,
  LayoutGrid,
  Music,
  Shirt,
  Sprout,
  Trophy,
  Utensils,
  Waves,
  Wine,
  Wrench,
} from 'lucide-react';

interface WindowIconProps {
  id: number;
  className?: string;
}

export const WindowIcon: React.FC<WindowIconProps> = ({ id, className = 'w-5 h-5' }) => {
  switch (id) {
    case 1:
      return <Calendar className={className} />;
    case 2:
      return <Trophy className={className} />;
    case 3:
      return <Music className={className} />;
    case 4:
      return <Gift className={className} />;
    case 5:
      return <Coffee className={className} />;
    case 6:
      return <Waves className={className} />;
    case 7:
      return <Flower2 className={className} />;
    case 8:
      return <Sprout className={className} />;
    case 9:
      return <BookOpen className={className} />;
    case 10:
      return <LayoutGrid className={className} />;
    case 11:
      return <Wrench className={className} />;
    case 12:
      return <Apple className={className} />;
    case 13:
      return <Languages className={className} />;
    case 14:
      return <Shirt className={className} />;
    case 15:
      return <Dog className={className} />;
    case 16:
      return <Camera className={className} />;
    case 17:
      return <Hammer className={className} />;
    case 18:
      return <Crown className={className} />;
    case 19:
      return <Utensils className={className} />;
    case 20:
      return <Wine className={className} />;
    default:
      return <Calendar className={className} />;
  }
};
