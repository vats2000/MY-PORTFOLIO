import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[80svh] flex-col items-start justify-center gap-8 px-gut">
      <h1 className="text-title">This page is not here.</h1>
      <ButtonLink href="/">Back to the portfolio</ButtonLink>
    </main>
  );
}
