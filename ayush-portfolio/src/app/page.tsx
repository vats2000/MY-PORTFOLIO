import { Channels } from "@/components/sections/channels";
import { Contact } from "@/components/sections/contact";
import { Cut } from "@/components/sections/cut";
import { Experience } from "@/components/sections/experience";
import { Growth } from "@/components/sections/growth";
import { Hero } from "@/components/sections/hero";
import { Reels } from "@/components/sections/reels";
import { Work } from "@/components/sections/work";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Reels />
        <Growth />
        <Channels />
        <Cut />
        <Work />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
