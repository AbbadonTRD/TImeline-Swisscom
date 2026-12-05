import React, { useState } from 'react';
import { Phone, Network, Tv, Globe, Wifi, Radio, Building, Users } from 'lucide-react';

const iconMap = {
  Phone,
  Network,
  Tv,
  Globe,
  Wifi,
  Radio,
  Building,
  Users
};

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  category: string;
  icon: keyof typeof iconMap;
  isLeft?: boolean;
  isLast?: boolean;
}

export default function TimelineItem({
  year,
  title,
  description,
  category,
  icon,
  isLeft = false,
  isLast = false
}: TimelineItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = iconMap[icon];

  const cardContent = (align: 'left' | 'right') => (
    <div
      className={`
        p-3 sm:p-4 md:p-6 rounded-lg bg-white
        shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)]
        transition-all duration-300 ease-in-out
        hover:shadow-lg cursor-pointer hover:scale-105
        border border-gray-100 hover:border-[#0060AE]
        ${isExpanded ? 'shadow-lg border-[#0060AE] scale-105' : ''}
        ${align === 'left' ? 'ml-auto mr-2 sm:mr-4 md:mr-6' : 'ml-2 sm:ml-4 md:ml-6'}
      `}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className={`flex items-center gap-2 ${align === 'left' ? 'justify-end' : 'justify-start'} mb-1 md:mb-2`}>
        {align === 'right' && <div className="w-4 md:w-5 h-px bg-[#0060AE]/40" />}
        <span className="text-[9px] md:text-[11px] uppercase tracking-[0.2em] text-[#0060AE]/50 font-['Trebuchet_MS']">
          {category}
        </span>
        {align === 'left' && <div className="w-4 md:w-5 h-px bg-[#0060AE]/40" />}
      </div>
      <h3 className={`text-[#0F2B71] font-bold text-sm sm:text-base md:text-xl mb-0.5 md:mb-2 ${align === 'left' ? 'text-right' : ''} font-['Trebuchet_MS']`}>
        {year}
      </h3>
      <h4 className={`text-[#0060AE] font-semibold text-xs sm:text-sm md:text-base mb-0.5 md:mb-2 ${align === 'left' ? 'text-right' : ''} font-['Trebuchet_MS']`}>
        {title}
      </h4>
      <p className={`
        text-gray-600 text-xs sm:text-sm md:text-base ${align === 'left' ? 'text-right' : ''} font-['Trebuchet_MS']
        transition-all duration-300 ease-in-out
        ${isExpanded ? 'max-h-96 opacity-100 mt-1 md:mt-2' : 'max-h-0 opacity-0 overflow-hidden'}
      `}>
        {description}
      </p>
    </div>
  );

  return (
    <div className="relative flex items-center min-h-[80px] md:min-h-[120px]">
      {/* Icon overlapping the timeline */}
      <div className="absolute left-1/2 transform -translate-x-1/2 z-20">
        <div className={`
          w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full
          bg-gradient-to-r from-[#0060AE] to-[#FF0000]
          transition-all duration-300 ease-in-out
          hover:scale-110 hover:shadow-lg
          ${isExpanded ? 'scale-110 shadow-lg' : ''}
        `}>
          <div className="absolute inset-0.5 sm:inset-1 bg-white rounded-full flex items-center justify-center">
            <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#0060AE]" />
          </div>
        </div>
      </div>

      {/* Content cards - alternating on all screen sizes */}
      <div className="w-full flex justify-center items-center">
        <div className={`w-[calc(50%-1rem)] sm:w-[calc(50%-1.25rem)] md:w-[calc(50%-1.5rem)] ${!isLeft ? 'pr-2 sm:pr-4 md:pr-6' : ''}`}>
          {isLeft && cardContent('left')}
        </div>

        <div className="w-8 sm:w-10 md:w-12 flex-shrink-0" />

        <div className={`w-[calc(50%-1rem)] sm:w-[calc(50%-1.25rem)] md:w-[calc(50%-1.5rem)] ${isLeft ? 'pl-2 sm:pl-4 md:pl-6' : ''}`}>
          {!isLeft && cardContent('right')}
        </div>
      </div>
    </div>
  );
}
