import Link from "next/link";
import { Botanical } from "@/components/botanical";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return <><main id="main-content" className="not-found section-shell"><Botanical/><span className="annotation">An unwritten page · 404</span><h1>This path is<br/><em>still growing.</em></h1><p>The entry you’re looking for isn’t in this journal.</p><Link href="/" className="button button-primary">Return to the journal</Link></main><Footer/></>;
}
