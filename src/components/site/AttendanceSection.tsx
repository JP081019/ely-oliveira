import { attendanceContent, attendanceDetails, initialConversation } from "@/content/ely";
import { SiteIcon } from "@/components/ui/SiteIcon";
import { ContactLink } from "./ContactLink";

const detailLabels = {
  sessionPrice: "Valor por sessão",
  payment: "Formas de pagamento",
  packages: "Pacotes",
  duration: "Duração",
  scheduling: "Agendamento",
  cancellation: "Cancelamento",
} satisfies Record<keyof typeof attendanceDetails, string>;

export function AttendanceSection() {
  const confirmedDetails = (Object.keys(detailLabels) as (keyof typeof detailLabels)[]).flatMap(key => {
    const detail = attendanceDetails[key];
    return detail?.status === "approved" && detail.text.trim() ? [{ key, text: detail.text }] : [];
  });

  return (
    <section id="atendimento" className="attendance-section section-space" data-chapter aria-labelledby="attendance-title">
      <div className="content-width">
        <div className="attendance-top">
          <span className="section-label">Atendimento</span>
          <span className="online-tag"><SiteIcon name="camera-video" size={19} />100% online</span>
        </div>
        <div className="attendance-layout">
          <div className="attendance-heading">
            <h2 id="attendance-title">{attendanceContent.title}</h2>
            <div className="attendance-detail"><SiteIcon name="people" size={24} /><p>Atendimento individual e para casais.</p></div>
          </div>
          <div className="attendance-copy">
            <div className="attendance-topic">
              <h3>Atendimento 100% online</h3>
              <p>{attendanceContent.paragraphs[0]}</p>
            </div>
            <div className="attendance-topic">
              <h3>Acompanhamento individualizado</h3>
              {attendanceContent.paragraphs.slice(1).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="attendance-topic">
              <h3>Valores e condições</h3>
              <p>{attendanceContent.values}</p>
              {confirmedDetails.length > 0 ? (
                <dl className="attendance-conditions">
                  {confirmedDetails.map(({ key, text }) => (
                    <div key={key}><dt>{detailLabels[key]}</dt><dd>{text}</dd></div>
                  ))}
                </dl>
              ) : null}
            </div>
            <div className="attendance-invitation">
              <h3>{initialConversation.status === "approved" ? initialConversation.text : attendanceContent.question}</h3>
              <p>{attendanceContent.invitation}</p>
              <div className="attendance-actions">
                <ContactLink location="atendimento">{attendanceContent.cta}</ContactLink>
                <ContactLink location="atendimento-duvidas" className="contact-button-light">{attendanceContent.questionsCta}</ContactLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
