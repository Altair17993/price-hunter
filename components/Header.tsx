import React from 'react';
import { ShoppingCart, User, Award } from 'lucide-react';
import { UserProfile, UserPlan } from '../types';

interface HeaderProps {
  user: UserProfile;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onReset }) => {
  return (
    <header className="bg-amazon-dark text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={onReset}>
          <div className="relative">
            <ShoppingCart className="w-8 h-8 text-amazon-accent" />
            <div className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-xl font-bold leading-none">Amazon Price Hunter</h1>
            <span className="text-xs text-gray-400 uppercase tracking-wider">Beta</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Plan Badge */}
          <div className={`hidden md:flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
            user.plan === UserPlan.PREMIUM 
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
              : 'bg-gray-700 text-gray-300'
          }`}>
            <Award className="w-3 h-3" />
            {user.plan}
          </div>

          {/* Search Counter */}
          <div className="text-sm text-right">
            <div className="text-gray-400 text-xs">Búsquedas</div>
            <div className={`font-mono font-bold ${user.searchCount >= user.maxFreeSearches ? 'text-red-400' : 'text-amazon-accent'}`}>
              {user.searchCount}/{user.maxFreeSearches}
            </div>
          </div>

          <div className="bg-gray-700 p-2 rounded-full">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </header>
  );
};