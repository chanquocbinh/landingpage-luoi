import { Close } from "@/components/sections/Close";
import { Connect } from "@/components/sections/Connect";
import { Core } from "@/components/sections/Core";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { MacTools } from "@/components/sections/MacTools";
import { Media } from "@/components/sections/Media";
import { Money } from "@/components/sections/Money";
import { Nav } from "@/components/sections/Nav";
import { Privacy } from "@/components/sections/Privacy";
import { ToolCatalog } from "@/components/sections/ToolCatalog";
import { Widgets } from "@/components/sections/Widgets";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="noi-dung">
        <Hero />
        <Core />
        <ToolCatalog />
        <Media />
        <Work />
        <Connect />
        <Money />
        <MacTools />
        <Widgets />
        <Privacy />
        <Close />
      </main>
      <Footer />
    </>
  );
}
