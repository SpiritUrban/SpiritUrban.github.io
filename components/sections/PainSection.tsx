import { Sign } from "./HomeArt";
import type { PainBlock } from "@/data/types";
import "@/styles/sections/pain.css";

export function PainSection({ block }: { block: PainBlock }) {
  return (
    <section className="section pain-section">
      <div className="container">
        {block.label && <p className="eyebrow">{block.label}</p>}
        <h2>{block.title}</h2>
        <div className="pain-grid">
          {block.items.map((item, index) => (
            <article key={item} className="pain-card">
              <Sign group="pain" index={index} />
              <p>{item}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}