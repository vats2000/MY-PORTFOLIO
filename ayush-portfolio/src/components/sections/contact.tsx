import { CopyButton } from "@/components/copy-button";
import { Loop } from "@/components/loop";
import { external } from "@/components/ui/external";
import { credits, profile } from "@/content/portfolio";

const email = profile.email.join("");

/** The studio paper again, with one thing left to do. Then the credits. */
export function Contact() {
  return (
    <footer>
      <section
        id="contact"
        className="flex flex-col bg-apricot px-gut pt-[clamp(36px,min(6vw,9svh),96px)] pb-[clamp(28px,3.4vw,56px)] lg:min-h-[min(calc(100svh-var(--bar)),62rem)]"
      >
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
          <h2 className="max-w-[9.6em] text-title">Ready to scale your brand’s content?</h2>
          <div className="lg:pt-2">
            <p className="text-lead font-medium">{profile.open}</p>
            <p className="mt-5 flex flex-wrap gap-x-7 gap-y-1 font-semibold">
              <a href={profile.phone.href} className="link py-2">
                {profile.phone.label}
              </a>
              <a href={profile.linkedin} {...external} className="link py-2">
                LinkedIn
              </a>
              <a href={profile.resume} className="link py-2">
                Resume
              </a>
            </p>
          </div>
        </div>

        {/* The address is as wide as the page. Its size comes from the width, so both lines land on the edges */}
        <div className="@container mt-auto pt-[clamp(48px,min(7vw,7svh),110px)]">
          <div className="relative [--mail:calc(100cqw/6.306)]">
            <a
              href={`mailto:${email}`}
              className="-ml-[0.0147em] block text-[length:var(--mail)] leading-[0.92] font-[640] tracking-[-0.055em] decoration-[0.045em] underline-offset-[0.12em] hover:underline"
            >
              {profile.email[0]}
              <span className="block text-right">{profile.email[1]}</span>
            </a>
            <div className="mt-7 min-[77rem]:absolute min-[77rem]:bottom-[calc(var(--mail)*0.2)] min-[77rem]:left-0 min-[77rem]:mt-0">
              <CopyButton text={email}>Copy email</CopyButton>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Credits" className="on-ink grid bg-ink text-milk lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)]">
        <Loop
          name="end-reel"
          width={720}
          height={960}
          label="Clips from the work on this page, cut together"
          className="aspect-3/4 w-full object-cover lg:sticky lg:top-bar lg:aspect-auto lg:h-[calc(100svh-var(--bar))]"
        />
        <div className="flex flex-col px-gut pt-16 pb-7 lg:min-h-[calc(100svh-var(--bar))] lg:px-[clamp(28px,4vw,72px)] lg:pt-[clamp(28px,7svh,96px)] lg:pb-5">
          <dl className="grid grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] gap-x-5 gap-y-10 lg:gap-x-7 lg:gap-y-[clamp(14px,3.7svh,48px)]">
            {credits.map(({ role, names }) => (
              <div key={role} className="contents">
                <dt className="pt-[0.35em] text-right text-ash-lit lg:pt-[0.55em]">{role}</dt>
                <dd className="grid gap-2 text-name lg:gap-[clamp(3px,0.9svh,9px)] lg:text-[length:clamp(1.25rem,min(2.6vw,4.1svh),3rem)]">
                  {names.map(({ name, href }) =>
                    href ? (
                      <a key={name} href={href} {...external} className="link justify-self-start">
                        {name}
                      </a>
                    ) : (
                      <span key={name}>{name}</span>
                    ),
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-small text-ash-lit lg:mt-auto lg:pt-6">
            <a href={`mailto:${email}`} className="link py-2.5 text-body font-semibold text-milk">
              {email}
            </a>
            {profile.counted}
            <a href="#main" className="link py-2.5 text-milk">
              Back to top
            </a>
          </p>
        </div>
      </section>
    </footer>
  );
}
