import BrandLogo from "./brand-logo.tsx";

export default function AppFooter() {
  return (
    <footer className="border-t bg-foreground pb-20 text-background md:pb-0 dark:bg-card dark:text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <BrandLogo />
        <p className="font-serif text-lg italic opacity-80">
          {'"Two are better than one." Ecclesiastes 4:9'}
        </p>
        <p className="text-sm opacity-60">
          {`© ${new Date().getFullYear()} Covenant. Made for the church family.`}
        </p>
      </div>
    </footer>
  );
}
