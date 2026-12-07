type PageHeroProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  minHeightClassName?: string;
};

export default function PageHero({
  title,
  subtitle,
  children,
  minHeightClassName = "min-h-[55vh]",
}: PageHeroProps) {
  return (
    <section
      className={`flex items-center justify-center bg-[#f7f2df] ${minHeightClassName}`}
    >
      <div className="mx-auto max-w-5xl px-6 py-20 text-center text-slate-900">
        <h1 className="text-4xl font-semibold leading-tight md:text-5xl lg:text-7xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-slate-700">
            {subtitle}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}

