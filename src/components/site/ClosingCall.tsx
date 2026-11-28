import { closingContent } from "@/content/ely";
import { ContactLink } from "./ContactLink";

export function ClosingCall() {
  return (
    <section className="closing-call" aria-labelledby="closing-title">
      <div className="content-width">
        <h2 id="closing-title">{closingContent.title}</h2>
        <p>{closingContent.description}</p>
        <ContactLink location="fechamento">{closingContent.cta}</ContactLink>
      </div>
    </section>
  );
}
