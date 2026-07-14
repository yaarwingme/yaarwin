type PageLayoutProps = {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
};

export default function PageLayout({ children, title, subtitle }: PageLayoutProps) {
  return (
    <>
      <section className="relative pt-32 pb-12 bg-yaar-black overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-yaar-green/10 rounded-full blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-yaar-white text-center">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-lg text-gray-400 text-center max-w-2xl mx-auto">{subtitle}</p>
          )}
        </div>
      </section>
      <section className="bg-yaar-black py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">{children}</div>
      </section>
    </>
  );
}
