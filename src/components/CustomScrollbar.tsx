import React, { forwardRef } from 'react';

interface CustomScrollbarProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

const CustomScrollbar = forwardRef<HTMLDivElement, CustomScrollbarProps>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <>
        <style>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
            height: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(107, 99, 240, 0.3);
            border-radius: 8px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(107, 99, 240, 0.6);
          }
        `}</style>
        <div ref={ref} className={`custom-scrollbar ${className}`} {...props}>
          {children}
        </div>
      </>
    );
  }
);

export default CustomScrollbar;