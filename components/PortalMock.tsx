/* Portail client de dépôt de pièces, aux cinq étapes du parcours
   (à fournir, envoi, vérification, refusée, complet).
   Reproduction fidèle de la maquette Claude Design (thème C · Produit),
   en vrai HTML pour rester net à toutes les tailles d'écran.
   Cabinet et personnes fictifs. L'étape est pilotée par la page. */

import type { CSSProperties, ReactNode } from "react";

const SANS = "system-ui, 'Segoe UI', Roboto, 'Noto Sans', sans-serif";

const t = {
  pageBg: "#F6F7F9",
  headerBg: "#FFFFFF",
  surface: "#FFFFFF",
  ink: "#101828",
  muted: "#5B6474",
  faint: "#98A0B0",
  rule: "#E4E7EC",
  accent: "#1C3557",
  green: "#1B6F6C",
  sage: "#8FC0BC",
  slotBg: "#F1F3F7",
  red: "#B42318",
  dashed: "#C8CEDA",
};

export type Step = "depart" | "envoi" | "attente" | "refus" | "complet";

type PState = "todo" | "uploading" | "pending" | "valid" | "rejected";

type PieceStatus = {
  state: PState;
  file?: string;
  fileMeta?: string;
  recap?: string;
  motif?: string;
  note?: string;
  pct?: number;
  replaceable?: boolean;
};

const BASE = [
  { id: "identite", name: "Pièce d'identité", desc: "Carte d'identité ou passeport en cours de validité, recto et verso." },
  { id: "domicile", name: "Justificatif de domicile", desc: "Facture d'électricité, de gaz ou d'eau de moins de trois mois." },
  { id: "rib", name: "Relevé d'identité bancaire", desc: "À votre nom, au format IBAN." },
] as const;

type PieceId = (typeof BASE)[number]["id"];

const CNI = { file: "piece_identite.jpg", fileMeta: "2,4 Mo" };
const RIB = { file: "rib_claire_rousseau.pdf", fileMeta: "94 Ko" };
const RECAP = "Validée le 16 septembre par Léa Vaugrenard";

/* Les cinq étapes du parcours, reprises de la maquette Claude Design. */
const SCENARIOS: Record<Step, { open: PieceId | null; st: Record<PieceId, PieceStatus> }> = {
  depart: {
    open: "identite",
    st: { identite: { state: "todo" }, domicile: { state: "todo" }, rib: { state: "todo" } },
  },
  envoi: {
    open: "identite",
    st: {
      identite: { state: "uploading", ...CNI, pct: 46 },
      domicile: { state: "todo" },
      rib: { state: "todo" },
    },
  },
  attente: {
    open: "identite",
    st: {
      identite: {
        state: "pending",
        ...CNI,
        fileMeta: "2,4 Mo · déposée le 18 septembre à 09 h 12",
        replaceable: true,
        note: "Bien arrivée. Réponse sous 24 heures ouvrées, vous n'avez rien de plus à faire.",
        recap: "Reçue le 18 septembre · réponse sous 24 heures",
      },
      domicile: { state: "todo" },
      rib: { state: "valid", ...RIB, recap: RECAP },
    },
  },
  refus: {
    open: "domicile",
    st: {
      identite: { state: "valid", ...CNI, recap: RECAP },
      domicile: {
        state: "rejected",
        file: "facture_edf_mai.pdf",
        fileMeta: "288 Ko",
        recap: "Envoi du 14 septembre refusé",
        motif: "La facture date de plus de trois mois. Envoyez-nous la plus récente.",
      },
      rib: { state: "valid", ...RIB, recap: RECAP },
    },
  },
  complet: {
    open: null,
    st: {
      identite: { state: "valid", ...CNI, recap: RECAP },
      domicile: { state: "valid", file: "facture_electricite.pdf", fileMeta: "310 Ko", recap: "Validée le 18 septembre par Léa Vaugrenard" },
      rib: { state: "valid", ...RIB, recap: RECAP },
    },
  },
};

const META: Record<PState, string> = {
  todo: "À fournir",
  uploading: "Envoi en cours",
  pending: "En cours de vérification",
  valid: "Validé",
  rejected: "À refaire",
};

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg
      width={15}
      height={15}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      {children}
    </svg>
  );
}

function ChipIcon({ state }: { state: PState }) {
  if (state === "valid")
    return (
      <Glyph>
        <circle cx={8} cy={8} r={6.2} />
        <path d="M5.4 8.2l1.9 1.9 3.3-3.9" />
      </Glyph>
    );
  if (state === "pending")
    return (
      <Glyph>
        <path d="M13.6 6.4A5.9 5.9 0 0 0 3.3 4.6" />
        <path d="M2.4 9.6a5.9 5.9 0 0 0 10.3 1.8" />
        <path d="M13.7 3.1v3.3h-3.3M2.3 12.9V9.6h3.3" />
      </Glyph>
    );
  if (state === "uploading")
    return (
      <Glyph>
        <circle cx={8} cy={8} r={6.2} />
        <path d="M8 11V5.2M5.7 7.4L8 5.1l2.3 2.3" />
      </Glyph>
    );
  return (
    <Glyph>
      <path d="M8 2.6l5.6 9.7H2.4z" />
      <path d="M8 6.5v2.6" />
      <path d="M8 10.8v.2" />
    </Glyph>
  );
}

function Chip({ state }: { state: PState }) {
  const red = state === "rejected" || state === "todo";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        padding: "5px 11px 5px 9px",
        borderRadius: 999,
        background: red ? "rgba(180,35,24,0.07)" : "rgba(27,111,108,0.09)",
        color: red ? t.red : t.green,
      }}
    >
      <span style={{ flex: "none", width: 15, height: 15, display: "inline-flex" }}>
        <ChipIcon state={state} />
      </span>
      <span style={{ fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
        {META[state]}
      </span>
    </span>
  );
}

function FileIcon({ file }: { file: string }) {
  if (/\.(jpe?g|png|heic)$/i.test(file))
    return (
      <svg width="26" height="32" viewBox="1 0 26 28" aria-hidden="true" style={{ display: "block" }}>
        <rect x="3" y="1.5" width="22" height="25" rx="3" fill="#1B6F6C" />
        <path d="M25 8.5V4a2.5 2.5 0 0 0-2.5-2.5H18z" fill="#12504E" />
        <circle cx="11" cy="12" r="2" fill="#FFFFFF" />
        <path d="M6.5 21.5l4.2-5 2.6 3 2.6-3.4 5.6 5.4z" fill="#FFFFFF" />
      </svg>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/portail/icon-pdf.svg" alt="" style={{ width: 26, height: 32, display: "block" }} />
  );
}

const capStyle: CSSProperties = {
  fontSize: 10,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: t.muted,
  fontWeight: 600,
};

export default function PortalMock({ step = "refus" }: { step?: Step }) {
  const sc = SCENARIOS[step];
  const pieces = BASE.map((b) => ({ ...b, ...sc.st[b.id] }));
  const validCount = pieces.filter((p) => p.state === "valid").length;
  const todo = pieces.filter((p) => p.state === "todo" || p.state === "rejected").length;
  const done = validCount === 3;

  let title: string;
  if (done) title = "Bonjour Claire, votre dossier est prêt à être transmis.";
  else if (todo === 0) title = "Bonjour Claire, vos pièces sont en cours de vérification.";
  else title = `Bonjour Claire, il vous reste ${["", "une pièce", "deux pièces", "trois pièces"][todo]} à déposer.`;

  let reason: string;
  if (done) reason = "Vos trois pièces sont validées. Léa reçoit votre dossier dès que vous appuyez sur le bouton.";
  else if (todo === 0) reason = "Vos pièces sont en cours de vérification. Nous vous prévenons dès qu'elles sont validées.";
  else reason = todo === 1
    ? "Vous pourrez transmettre votre dossier une fois cette pièce déposée."
    : "Vous pourrez transmettre votre dossier une fois ces pièces déposées.";

  const submitFg = done ? "#FFFFFF" : t.faint;

  return (
    <div
      style={{
        background: t.pageBg,
        color: t.ink,
        fontFamily: SANS,
        fontSize: 13.5,
        lineHeight: 1.45,
        fontVariantNumeric: "tabular-nums",
        WebkitFontSmoothing: "antialiased",
        textAlign: "left",
      }}
    >
      {/* En-tête du cabinet */}
      <div
        className="px-4 sm:px-10"
        style={{
          background: t.headerBg,
          borderBottom: `1px solid ${t.rule}`,
          paddingTop: 12,
          paddingBottom: 12,
        }}
      >
        <div
          style={{
            maxWidth: 1060,
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "4px 20px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/portail/logo-nexora-compact.svg"
            alt="Nexora Assurances"
            className="h-[34px] sm:h-[42px]"
            style={{ width: "auto", display: "block" }}
          />
          <span style={{ fontSize: 12, color: t.muted }}>
            Lien privé · Claire Rousseau
          </span>
        </div>
      </div>

      <div
        className="px-4 sm:px-10"
        style={{ maxWidth: 1060 + 80, margin: "0 auto", paddingTop: 24, paddingBottom: 22 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 9 }}>
          <span
            style={{
              fontFamily: "ui-monospace, 'SFMono-Regular', Menlo, monospace",
              fontSize: 11.5,
              fontWeight: 600,
              letterSpacing: "0.02em",
            }}
          >
            NX-2418
          </span>
          <span
            style={{
              width: 3,
              height: 3,
              borderRadius: "50%",
              background: "rgba(15,23,42,0.28)",
            }}
          />
          <span style={capStyle}>Dossier prévoyance</span>
        </div>

        <p
          className="text-[22px] sm:text-[25px]"
          style={{
            margin: "0 0 6px",
            lineHeight: 1.12,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            textWrap: "pretty",
          }}
        >
          {title}
        </p>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            margin: "3px 0 18px",
            padding: "6px 12px",
            border: "1px solid rgba(15,23,42,0.10)",
            borderRadius: 4,
            background: "#fff",
          }}
        >
          <span style={{ color: t.green, fontSize: 12, lineHeight: 1, fontWeight: 700 }}>
            ✓
          </span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Progression enregistrée
          </span>
          <span
            className="hidden sm:block"
            style={{ width: 1, height: 12, background: "rgba(15,23,42,0.12)" }}
          />
          <span className="hidden sm:inline" style={{ fontSize: 12.5, color: t.muted }}>
            {done ? "Plus rien à déposer" : "Revenez sur ce lien quand vous voulez"}
          </span>
        </div>

        <div style={{ paddingBottom: 12 }}>
          <span style={{ fontSize: 17, fontWeight: 650, letterSpacing: "-0.01em" }}>
            {validCount} pièce{validCount > 1 ? "s" : ""} validée{validCount > 1 ? "s" : ""} sur 3
          </span>
        </div>

        <div
          style={{
            height: 4,
            background: t.rule,
            borderRadius: 8,
            overflow: "hidden",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${Math.round((validCount / 3) * 100)}%`,
              background: t.green,
              transition: "width 400ms ease",
            }}
          />
        </div>

        {/* Liste des pièces */}
        <div
          style={{
            background: t.surface,
            border: `1px solid ${t.rule}`,
            borderRadius: 8,
            boxShadow: "0 1px 2px rgba(16, 24, 40, 0.05)",
            overflow: "hidden",
          }}
        >
          {pieces.map((p, i) => {
            const locked = p.state === "valid";
            const open = !locked && sc.open === p.id;
            const strong = p.state === "todo" || p.state === "uploading" || p.state === "rejected";
            const edge =
              p.state === "rejected"
                ? t.red
                : p.state === "valid"
                  ? t.sage
                  : open || p.state === "uploading" || p.state === "pending"
                    ? t.accent
                    : "transparent";
            const numColor =
              p.state === "valid" ? t.green : p.state === "rejected" ? t.red : open ? t.accent : t.faint;
            const metaColor =
              p.state === "rejected"
                ? t.red
                : p.state === "valid"
                  ? t.green
                  : p.state === "pending" || p.state === "uploading"
                    ? t.accent
                    : t.muted;
            const showDrop = open && (p.state === "todo" || p.state === "rejected");
            return (
              <div
                key={p.id}
                style={{
                  borderTop: i === 0 ? 0 : `1px solid ${t.rule}`,
                  borderLeft: `2px solid ${edge}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    padding: open ? "14px 16px 8px 13px" : "14px 16px 14px 13px",
                  }}
                >
                  <span
                    style={{
                      flex: "none",
                      width: 15,
                      fontSize: 12,
                      fontWeight: 700,
                      color: numColor,
                      paddingTop: 2,
                    }}
                  >
                    {i + 1}
                  </span>
                  <span
                    style={{
                      flex: 1,
                      minWidth: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: strong ? 650 : 500,
                        letterSpacing: "-0.01em",
                        color: strong ? t.ink : t.muted,
                      }}
                    >
                      {p.name}
                    </span>
                    {p.recap && (
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: p.state === "rejected" || p.state === "valid" ? 600 : 400,
                          color: metaColor,
                        }}
                      >
                        {p.recap}
                      </span>
                    )}
                    {/* Sur mobile, le statut passe sous le titre */}
                    <span className="sm:hidden" style={{ marginTop: 7 }}>
                      <Chip state={p.state} />
                    </span>
                  </span>
                  <span
                    className="hidden sm:flex"
                    style={{
                      flex: "none",
                      width: 196,
                      justifyContent: "flex-end",
                      alignItems: "center",
                      paddingTop: 3,
                    }}
                  >
                    <Chip state={p.state} />
                  </span>
                  <span
                    style={{
                      flex: "none",
                      width: 8,
                      height: 8,
                      marginTop: 12,
                      borderRight: `1.5px solid ${t.faint}`,
                      borderBottom: `1.5px solid ${t.faint}`,
                      transform: open ? "rotate(-135deg)" : "rotate(45deg)",
                      visibility: locked ? "hidden" : "visible",
                    }}
                  />
                </div>

                {open && (
                  <div
                    className="pl-[40px] pr-4 sm:pr-[18px]"
                    style={{
                      paddingBottom: 15,
                      display: "flex",
                      flexDirection: "column",
                      gap: 9,
                    }}
                  >
                    {(p.state === "todo" || p.state === "uploading") && (
                      <p style={{ margin: "-3px 0 0", fontSize: 12.5, lineHeight: 1.45, color: t.muted, maxWidth: "62ch" }}>
                        {p.desc}
                      </p>
                    )}
                    {p.motif && (
                      <p style={{ margin: "-3px 0 0", fontSize: 13, lineHeight: 1.45, maxWidth: "68ch" }}>
                        {p.motif}
                      </p>
                    )}
                    {p.file && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "8px 14px",
                          flexWrap: "wrap",
                        }}
                      >
                        <span style={{ minWidth: 0, display: "flex", alignItems: "center", gap: 12 }}>
                          <FileIcon file={p.file} />
                          <span style={{ minWidth: 0, fontSize: 12.5 }}>
                            {p.file} <span style={{ color: t.muted }}>· {p.fileMeta}</span>
                          </span>
                        </span>
                        {p.replaceable && (
                          <span
                            style={{
                              flex: "none",
                              fontSize: 12,
                              fontWeight: 600,
                              color: "#FFFFFF",
                              background: t.ink,
                              borderRadius: 8,
                              padding: "5px 11px",
                            }}
                          >
                            Remplacer
                          </span>
                        )}
                      </div>
                    )}
                    {p.state === "uploading" && (
                      <div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 12,
                            fontSize: 12,
                            color: t.muted,
                            marginBottom: 5,
                          }}
                        >
                          <span>Envoi en cours, ne fermez pas cette page.</span>
                          <span>{p.pct} %</span>
                        </div>
                        <div style={{ height: 3, background: t.rule, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${p.pct}%`, background: t.accent }} />
                        </div>
                      </div>
                    )}
                    {p.note && (
                      <p style={{ margin: 0, fontSize: 12.5, color: t.muted, maxWidth: "68ch" }}>
                        {p.note}
                      </p>
                    )}
                    {showDrop && (
                      <div
                        style={{
                          border: `1px dashed ${t.dashed}`,
                          borderRadius: 8,
                          padding: "15px 14px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 5,
                          textAlign: "center",
                        }}
                      >
                        <span
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 5,
                            background: t.slotBg,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 13,
                            color: t.muted,
                          }}
                        >
                          ↑
                        </span>
                        <span style={{ fontSize: 13.5 }}>
                          Déposez votre fichier ici, ou{" "}
                          <span
                            style={{
                              textDecoration: "underline",
                              textUnderlineOffset: 2,
                              fontWeight: 600,
                              color: t.accent,
                            }}
                          >
                            parcourir
                          </span>
                        </span>
                        <span style={{ fontSize: 11.5, color: t.muted }}>
                          PDF, JPG ou PNG · 10 Mo maximum
                        </span>
                      </div>
                    )}
                    {showDrop && p.id === "identite" && (
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 9,
                          fontSize: 12.5,
                          color: t.muted,
                          marginTop: -2,
                        }}
                      >
                        <span
                          style={{
                            flex: "none",
                            width: 15,
                            height: 15,
                            borderRadius: 3,
                            background: t.accent,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <span
                            style={{
                              width: 7,
                              height: 4,
                              borderLeft: "1.6px solid #fff",
                              borderBottom: "1.6px solid #fff",
                              transform: "rotate(-45deg) translate(0.5px, -1px)",
                            }}
                          />
                        </span>
                        Mon recto et mon verso sont sur un seul et même fichier
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bouton de transmission, désactivé tant que les trois pièces ne sont pas validées */}
        <div
          style={{
            marginTop: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 9,
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              background: done ? "#136B5B" : "#F4F5F7",
              color: submitFg,
              border: `1px solid ${done ? "#0F5748" : t.rule}`,
              borderRadius: 8,
              boxShadow: done
                ? "inset 0 1px 0 rgba(255,255,255,0.14), 0 1px 2px rgba(16,24,40,0.12)"
                : "none",
              fontSize: 15,
              fontWeight: 650,
              letterSpacing: "-0.01em",
              padding: "12px 30px",
            }}
          >
            <span
              style={{
                flex: "none",
                width: 18,
                height: 18,
                borderRadius: "50%",
                border: `1.5px solid ${done ? "rgba(255,255,255,0.9)" : t.faint}`,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 5,
                  borderLeft: `1.8px solid ${done ? "rgba(255,255,255,0.9)" : t.faint}`,
                  borderBottom: `1.8px solid ${done ? "rgba(255,255,255,0.9)" : t.faint}`,
                  transform: "rotate(-45deg) translate(1px, -1px)",
                }}
              />
            </span>
            Transmettre mon dossier
          </span>
          <p style={{ margin: 0, fontSize: 12.5, color: t.muted, maxWidth: "46ch" }}>
            {reason}
          </p>
        </div>

        <p
          style={{
            margin: "18px 0 0",
            paddingTop: 9,
            borderTop: `1px solid ${t.rule}`,
            fontSize: 12,
            color: t.muted,
          }}
        >
          Votre interlocutrice{" "}
          <strong style={{ color: t.ink, fontWeight: 600 }}>Léa Vaugrenard</strong>
          {" · 03 20 44 81 67 · "}
          <span
            style={{
              color: t.accent,
              textDecoration: "underline",
              textUnderlineOffset: 2,
              overflowWrap: "anywhere",
            }}
          >
            lea.vaugrenard@nexora-assurances.fr
          </span>
        </p>
        <p style={{ margin: "4px 0 0", fontSize: 11, color: t.muted }}>
          Fichiers hébergés en France, supprimés 30 jours après la clôture du
          dossier · Lien valable jusqu&apos;au 1 janvier 2027.
        </p>
      </div>

      {/* Pied de page légal du cabinet (mentions ORIAS et ACPR obligatoires) */}
      <div
        className="px-4 sm:px-10"
        style={{
          borderTop: `1px solid ${t.rule}`,
          background: t.headerBg,
          paddingTop: 14,
          paddingBottom: 18,
        }}
      >
        <div
          style={{
            maxWidth: 1060,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: 11,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: "8px 24px",
            }}
          >
            <p style={{ margin: 0, fontSize: 12, color: t.muted }}>
              <strong style={{ color: t.ink, fontWeight: 600 }}>
                Nexora Assurances
              </strong>{" "}
              · 18 rue Nationale, 59800 Lille
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "6px 16px",
                fontSize: 12,
                color: t.muted,
              }}
            >
              <span>Mentions légales</span>
              <span>Politique de confidentialité</span>
              <span>Conditions générales</span>
            </div>
          </div>
          <div style={{ height: 1, background: t.rule }} />
          <p
            style={{
              margin: "-3px 0 0",
              fontSize: 11,
              color: t.muted,
              lineHeight: 1.5,
              maxWidth: "96ch",
            }}
          >
            Léa Vaugrenard, courtière en assurances · SARL au capital de 5 000 €
            · SIREN 000 000 000 · Immatriculée à l&apos;ORIAS sous le n° 00 000
            000 (www.orias.fr) · Sous le contrôle de l&apos;ACPR, 4 place de
            Budapest, 75009 Paris.
          </p>
        </div>
      </div>
    </div>
  );
}
