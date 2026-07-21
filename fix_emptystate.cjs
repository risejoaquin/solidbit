const fs = require('fs');

const emptyStateCode = `import React from 'react';
import { Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

export function EmptyState({ 
  title, 
  description, 
  actionText, 
  actionLink 
}: { 
  title: string, 
  description: string, 
  actionText?: string, 
  actionLink?: string 
}) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6">
        <Terminal size={40} className="text-white/20" strokeWidth={1.5} />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-white mb-2">{title}</h2>
      <p className="text-white/50 mb-8 max-w-sm font-light">{description}</p>
      {actionText && actionLink && (
        <Link to={actionLink} className="bg-white text-black px-6 py-3 rounded-xl font-medium hover:bg-white/90 transition-colors">
          {actionText}
        </Link>
      )}
    </div>
  );
}
`;

fs.writeFileSync('src/components/EmptyState.tsx', emptyStateCode);
console.log("Fixed EmptyState.tsx");
