import React from 'react';
import { SectionContent, Feature } from '../types';

interface ContentBlockProps {
  block: SectionContent;
  onFeatureClick?: (feature: Feature) => void;
}

export const ContentBlock: React.FC<ContentBlockProps> = ({ block, onFeatureClick }) => {
  switch (block.type) {
    case 'text':
      return (
        <div className="mb-6">
          {block.heading && (
            <h3 className="text-2xl font-bold mb-3 text-ink-800 border-b border-parchment-400 pb-1 inline-block">
              {block.heading}
            </h3>
          )}
          <p className="text-lg leading-8 text-justify whitespace-pre-line">
            {block.body}
          </p>
        </div>
      );
    
    case 'list':
      return (
        <ul className="list-none pl-4 space-y-2 my-4 bg-parchment-100/50 p-6 rounded-lg border border-parchment-300">
          {block.items?.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-red-800 mt-1.5 text-xs">◆</span>
              <span className="text-lg text-justify">{item}</span>
            </li>
          ))}
        </ul>
      );

    case 'table':
      return (
        <div className="overflow-x-auto my-6 border border-ink-900 rounded-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-ink-900 text-parchment-100">
                {block.tableData?.headers.map((h, i) => (
                  <th key={i} className="p-3 font-bold border-r border-parchment-600 last:border-0 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-parchment-50">
              {block.tableData?.rows.map((row, i) => (
                <tr key={i} className="border-b border-parchment-300 last:border-0 hover:bg-parchment-100 transition-colors">
                  {row.map((cell, j) => (
                    <td key={j} className="p-3 border-r border-parchment-300 last:border-0 align-top">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'feature-block':
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
          {block.features?.map((feature, i) => (
            <div 
              key={i} 
              onClick={() => feature.detailedContent && onFeatureClick?.(feature)}
              className={`
                bg-white/40 p-5 rounded border border-parchment-400 shadow-sm transition-all relative overflow-hidden group
                ${feature.detailedContent ? 'cursor-pointer hover:shadow-lg hover:bg-white/60 hover:-translate-y-1' : ''}
              `}
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-red-900/80"></div>
              <h4 className="text-xl font-bold text-red-950 mb-2 pl-3 group-hover:text-red-700 transition-colors">
                {feature.name}
              </h4>
              <p className="text-md text-ink-800 pl-3 leading-relaxed">{feature.description}</p>
              {feature.tags && (
                <div className="mt-3 pl-3 flex flex-wrap gap-2">
                  {feature.tags.map((tag, t) => (
                    <span key={t} className="px-2 py-0.5 bg-parchment-300 text-ink-900 text-xs rounded-full font-bold border border-parchment-500">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {feature.detailedContent && (
                <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-serif text-ink-600 italic">
                  클릭하여 자세히 보기...
                </div>
              )}
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
};