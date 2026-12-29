import { faqs, professionals, steps } from "@/content/site";
import { ButtonLink, Section, SectionHeading, ui } from "./ui";

export function TeamCards() {
  return <div className={`${ui.grid} ${ui.two}`}>{professionals.map(person => <article id={person.id} key={person.id} className={ui.card}>
    <div className={ui.initials} aria-hidden="true">{person.initials}</div>
    <div className={ui.stack}><h3>{person.name}</h3><p className={ui.small}>{person.note}</p><ButtonLink href="/contacto/" variant="secondary">Resuelve tus dudas</ButtonLink></div>
  </article>)}</div>;
}
export function ProcessSection() {
  return <Section><SectionHeading eyebrow="El primer paso" title="Empezar puede ser una conversación." /><div className={`${ui.grid} ${ui.three}`}>{steps.map((step, index) => <article className={`${ui.card} ${ui.stack}`} key={step.title}><span className={ui.number} aria-hidden="true">0{index + 1}</span><h3>{step.title}</h3><p className={ui.small}>{step.text}</p></article>)}</div></Section>;
}
export function FAQSection() {
  return <Section tone="surface"><div className={`${ui.grid} ${ui.two}`}><SectionHeading eyebrow="Resolvemos tus dudas" title="Antes de dar el primer paso." description="Información para que puedas preguntar y decidir con calma." /><div className={ui.faq}>{faqs.map(faq => <details key={faq.id}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></div></Section>;
}
