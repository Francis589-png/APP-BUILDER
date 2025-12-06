import { cn } from "@/lib/utils";

const IdeLogo = ({
  name,
  children,
  className,
}: {
  name: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className="flex flex-col items-center gap-2 text-center">
    <div
      className={cn(
        "flex h-16 w-16 items-center justify-center rounded-lg bg-card-foreground/5 p-2",
        className
      )}
    >
      {children}
    </div>
    <span className="text-xs text-muted-foreground">{name}</span>
  </div>
);

export function IdeLogos() {
  return (
    <div className="flex items-center justify-center gap-6 md:gap-8">
      <IdeLogo name="Android Studio">
        <svg
          role="img"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full fill-current text-[#3DDC84]"
        >
          <title>Android Studio</title>
          <path d="M16.33,2.54a1,1,0,0,0-1.39.33L5,20.67a1,1,0,0,0,.17,1.16,1,1,0,0,0,1.22.17L21.33,7.06A1,1,0,0,0,22,6a1,1,0,0,0-1-1L16.33,2.54M7.1,3.22A1,1,0,0,0,6,2a1,1,0,0,0-1,1L2.54,7.67a1,1,0,0,0,0,1.15,1,1,0,0,0,.71.71l.71.17,11.2,11.2a1,1,0,0,0,1.42,0,1,1,0,0,0,0-1.42L5.37,8.22,7.1,3.22Z" />
        </svg>
      </IdeLogo>
      <IdeLogo name="Visual Studio Code">
        <svg
          role="img"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full fill-current text-[#007ACC]"
        >
          <title>Visual Studio Code</title>
          <path d="M23.15 2.587L18.44 0l-1.51 1.037.333 3.395 2.834 2.146-3.82 2.657-3.69-2.582.49-4.597L9.444 0l-8.57 5.787L0 18.212l3.125 3.193 1.455-1.018.02-4.137-2.61-1.89L6.9 9.58l.102 9.42 2.45 2.99H24z" />
        </svg>
      </IdeLogo>
      <IdeLogo name="Xcode">
        <svg
          role="img"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full fill-current text-[#147EFB]"
        >
          <title>Xcode</title>
          <path d="M13.23.33a.6.6 0 0 0-.6.6v7.35l-2.07-2.06a.6.6 0 0 0-.85 0l-1.8 1.8a.6.6 0 0 0 0 .85l2.07 2.07H2.67a.6.6 0 0 0-.6.6v1.8a.6.6 0 0 0 .6.6h7.4l-2.08 2.07a.6.6 0 0 0 0 .85l1.8 1.8a.6.6 0 0 0 .85 0l2.07-2.07v7.35a.6.6 0 0 0 .6.6h1.8a.6.6 0 0 0 .6-.6v-7.35l2.07 2.07a.6.6 0 0 0 .85 0l1.8-1.8a.6.6 0 0 0 0-.85L18.9 13.2h2.44a.6.6 0 0 0 .6-.6v-1.8a.6.6 0 0 0-.6-.6H18.9L21.33 8.7a.6.6 0 0 0 0-.85l-1.8-1.8a.6.6 0 0 0-.85 0L16.63 8.1V.93a.6.6 0 0 0-.6-.6h-1.8a.6.6 0 0 0-.6.6v7.35L11.57.33a.6.6 0 0 0-.42-.16.6.6 0 0 0-.43.16z" />
        </svg>
      </IdeLogo>
    </div>
  );
}
