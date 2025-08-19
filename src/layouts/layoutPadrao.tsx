import React from "react";

type LayoutProps = {
  children: React.ReactNode;
};

export function LayoutPadrao({ children }: LayoutProps) {
  return (
    <div className="prose lg:prose-xl font-sans mx-auto px-4 bg-primary min-h-screen">
      {children}
    </div>
  );
}
