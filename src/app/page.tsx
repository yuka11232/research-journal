import { About } from "@/components/about";
import { Engagement, Recognition } from "@/components/engagement";
import { Contact, Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Research } from "@/components/research";

export default function Home() {
  return <><main id="main-content"><Hero/><About/><Projects/><Research/><Engagement/><Recognition/><Contact/></main><Footer/></>;
}
