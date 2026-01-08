import React from 'react';
import { Sparkles } from 'lucide-react';

import type { CategoryHeaderProps } from './types';

const CategoryHeader: React.FC<CategoryHeaderProps> = ({ name, isAI }) => {
  return (
    <div className='flex items-center justify-center gap-2 mb-6'>
      {isAI && <Sparkles className='w-5 h-5 text-primary' />}
      <h3
        className={`text-lg font-display font-semibold transition-colors ${
          isAI ? 'text-primary' : 'text-foreground group-hover:text-primary'
        }`}
      >
        {name}
      </h3>
    </div>
  );
};

export default CategoryHeader;
