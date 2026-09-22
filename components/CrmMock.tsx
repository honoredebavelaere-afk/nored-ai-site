"use client";

/* Tableau de bord du courtier, reproduit d'après sa base NocoDB de démonstration
   (thème sombre, deux tables : Pièces et Dossiers). En HTML pour rester net.
   Les lignes Rousseau suivent l'étape affichée sur le portail client. */

import { useState } from "react";
import type { Step } from "./PortalMock";

type Tone = "green" | "red" | "blue" | "amber" | "grey" | "violet";

const TONES: Record<Tone, string> = {
  green: "bg-[#12372A] text-[#7FD8A8]",
  red: "bg-[#3D1A1A] text-[#F29B92]",
  blue: "bg-[#172B4D] text-[#8DB6FF]",
  amber: "bg-[#3A2E12] text-[#F2C86B]",
  violet: "bg-[#2B2146] text-[#BFA8FF]",
  grey: "bg-[#2A2C31] text-[#D5D7DC]",
};

function Tag({ tone = "grey", children }: { tone?: Tone; children: string }) {
  return (
    <span
      className={`inline-block align-middle max-w-full truncate rounded-md px-2 py-0.5 text-[12px] leading-5 ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}

function DocIcon({ img }: { img?: boolean }) {
  if (img)
    return (
      <svg width="16" height="20" viewBox="3 1 22 26" role="img" aria-label="Image" className="block">
        <rect x="3" y="1.5" width="22" height="25" rx="3" fill="#1B6F6C" />
        <path d="M25 8.5V4a2.5 2.5 0 0 0-2.5-2.5H18z" fill="#12504E" />
        <circle cx="11" cy="12" r="2" fill="#FFFFFF" />
        <path d="M6.5 21.5l4.2-5 2.6 3 2.6-3.4 5.6 5.4z" fill="#FFFFFF" />
      </svg>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/portail/icon-pdf.svg" alt="PDF" width={16} height={20} className="block" />
  );
}

/* ── Table Pièces ── */

type Statut = "Validée" | "Refusée" | "Reçue" | "À fournir" | "Envoi en cours";

type PieceRow = {
  dossier: string;
  piece: string;
  statut: Statut;
  doc: boolean;
  motif?: string;
  action: string;
  focus?: boolean;
};

const STATUT_TONE: Record<Statut, Tone> = {
  Validée: "green",
  Refusée: "red",
  Reçue: "blue",
  "À fournir": "amber",
  "Envoi en cours": "violet",
};

const VALIDEE = "Pièce validée, cliente notifiée";
const RAPPEL = "Rappel automatique programmé à J+3";

/* Les trois pièces de Claire Rousseau, à chaque étape du portail. */
const ROUSSEAU_PIECES: Record<Step, Omit<PieceRow, "dossier" | "focus">[]> = {
  depart: [
    { piece: "Pièce d'identité", statut: "À fournir", doc: false, action: "Lien du portail envoyé à la cliente" },
    { piece: "Justificatif domicile", statut: "À fournir", doc: false, action: RAPPEL },
    { piece: "RIB", statut: "À fournir", doc: false, action: RAPPEL },
  ],
  envoi: [
    { piece: "Pièce d'identité", statut: "Envoi en cours", doc: false, action: "Dépôt en cours depuis son téléphone" },
    { piece: "Justificatif domicile", statut: "À fournir", doc: false, action: RAPPEL },
    { piece: "RIB", statut: "À fournir", doc: false, action: RAPPEL },
  ],
  attente: [
    { piece: "Pièce d'identité", statut: "Reçue", doc: true, action: "À vérifier, Léa est prévenue" },
    { piece: "Justificatif domicile", statut: "À fournir", doc: false, action: RAPPEL },
    { piece: "RIB", statut: "Validée", doc: true, action: VALIDEE },
  ],
  refus: [
    { piece: "Pièce d'identité", statut: "Validée", doc: true, action: VALIDEE },
    { piece: "Justificatif domicile", statut: "Refusée", doc: true, motif: "Périmé", action: "Motif affiché sur son lien, relance à J+3" },
    { piece: "RIB", statut: "Validée", doc: true, action: VALIDEE },
  ],
  complet: [
    { piece: "Pièce d'identité", statut: "Validée", doc: true, action: VALIDEE },
    { piece: "Justificatif domicile", statut: "Validée", doc: true, action: "Nouvelle facture validée, cliente notifiée" },
    { piece: "RIB", statut: "Validée", doc: true, action: VALIDEE },
  ],
};

const AUTRES_PIECES: PieceRow[] = [
  { dossier: "Ould-Amara Yanis", piece: "Justificatif domicile", statut: "Refusée", doc: true, motif: "Illisible", action: "Message de refus envoyé" },
  { dossier: "Ould-Amara Yanis", piece: "Questionnaire santé", statut: "Refusée", doc: true, motif: "Non signé", action: "Message de refus envoyé" },
  { dossier: "Charpentier Béatrice", piece: "Pièce d'identité", statut: "Validée", doc: true, action: VALIDEE },
  { dossier: "Charpentier Béatrice", piece: "Avis d'imposition", statut: "Reçue", doc: true, action: "Accusé de réception envoyé" },
  { dossier: "Charpentier Béatrice", piece: "Mandat signé", statut: "Reçue", doc: true, action: "Accusé de réception envoyé" },
  { dossier: "Da Silva Manuel", piece: "Bulletins de salaire", statut: "À fournir", doc: false, action: RAPPEL },
  { dossier: "Da Silva Manuel", piece: "Justificatif pro", statut: "À fournir", doc: false, action: RAPPEL },
];

/* ── Table Dossiers (d'après la vue 01_Dossiers de la base de démo) ── */

type DossierRow = {
  nom: string;
  prenom: string;
  produit: string;
  produitTone: Tone;
  statut: string;
  statutTone: Tone;
  prime: string;
  relances: number;
  action: string;
  focus?: boolean;
};

const ROUSSEAU_DOSSIER: Record<Step, Pick<DossierRow, "statut" | "statutTone" | "relances" | "action">> = {
  depart: { statut: "Pièces en attente", statutTone: "amber", relances: 0, action: "Portail pièces ouvert, lien envoyé" },
  envoi: { statut: "Pièces en attente", statutTone: "amber", relances: 0, action: "Dépôt en cours sur le portail" },
  attente: { statut: "Pièces en attente", statutTone: "amber", relances: 1, action: "Pièce d'identité reçue, à vérifier" },
  refus: { statut: "Pièces en attente", statutTone: "red", relances: 2, action: "Motif de refus affiché à la cliente" },
  complet: { statut: "Pièces reçues", statutTone: "blue", relances: 2, action: "Dossier complet, prêt pour signature" },
};

const DOSSIERS: DossierRow[] = [
  { nom: "Marchand", prenom: "Camille", produit: "Santé-Mutuelle", produitTone: "blue", statut: "Formulaire rempli", statutTone: "grey", prime: "1 150,00 €", relances: 0, action: "Devis généré et envoyé au client" },
  { nom: "Ferrand", prenom: "Thomas", produit: "Emprunteur", produitTone: "amber", statut: "Formulaire rempli", statutTone: "grey", prime: "2 480,00 €", relances: 0, action: "Devis généré et envoyé au client" },
  { nom: "Lemoine", prenom: "Sabrina", produit: "Prévoyance", produitTone: "violet", statut: "Devis envoyé", statutTone: "amber", prime: "1 840,00 €", relances: 2, action: "Relance 2 envoyée le 15/09" },
  { nom: "Bonnet", prenom: "Alexandre", produit: "Auto", produitTone: "grey", statut: "Devis envoyé", statutTone: "amber", prime: "720,00 €", relances: 1, action: "Relance 1 envoyée le 13/09" },
  { nom: "Nguyen", prenom: "Hélène", produit: "Habitation", produitTone: "grey", statut: "Devis envoyé", statutTone: "amber", prime: "410,00 €", relances: 2, action: "Relance 2 envoyée le 14/09" },
  { nom: "Da Silva", prenom: "Manuel", produit: "Emprunteur", produitTone: "amber", statut: "Devis accepté", statutTone: "blue", prime: "3 250,00 €", relances: 1, action: "Portail pièces ouvert, lien envoyé" },
  { nom: "Rousseau", prenom: "Claire", produit: "Prévoyance", produitTone: "violet", ...ROUSSEAU_DOSSIER.refus, prime: "2 100,00 €", focus: true },
  { nom: "Ould-Amara", prenom: "Yanis", produit: "Santé-Mutuelle", produitTone: "blue", statut: "Pièces en attente", statutTone: "red", prime: "980,00 €", relances: 3, action: "Message de refus envoyé au client" },
  { nom: "Charpentier", prenom: "Béatrice", produit: "Épargne-Vie", produitTone: "green", statut: "Pièces reçues", statutTone: "blue", prime: "5 400,00 €", relances: 2, action: "Dossier complet, transmis à Léa" },
  { nom: "Perrin", prenom: "Laurent", produit: "Auto", produitTone: "grey", statut: "À signer", statutTone: "violet", prime: "860,00 €", relances: 1, action: "Bulletin d'adhésion envoyé" },
  { nom: "Fontaine", prenom: "Nadia", produit: "Santé-Mutuelle", produitTone: "blue", statut: "Signé", statutTone: "green", prime: "1 320,00 €", relances: 1, action: "Contrat signé, fiche à jour" },
  { nom: "Girard", prenom: "Étienne", produit: "Épargne-Vie", produitTone: "green", statut: "Signé", statutTone: "green", prime: "7 800,00 €", relances: 3, action: "Contrat signé, fiche à jour" },
  { nom: "Moreau", prenom: "Kévin", produit: "Habitation", produitTone: "grey", statut: "Perdu", statutTone: "grey", prime: "390,00 €", relances: 5, action: "5 relances sans réponse, clôturé" },
];

const TH = "px-3 py-2 text-left text-[12px] font-medium text-[#9A9DA4] whitespace-nowrap border-b border-r border-[#2A2C31]";
const TDBASE = "px-3 py-2 text-[13px] whitespace-nowrap align-middle border-b border-r border-[#232428]";
const TD = `${TDBASE} text-[#E4E5E8]`;
const TDLINK = `${TDBASE} text-[#7FA8FF]`;
const TDN = "px-3 py-2 text-[12px] text-[#6E7178] tabular-nums align-middle border-b border-r border-[#232428] w-10";

/* Ligne du dossier suivi : rouge quand une pièce est refusée, bleue sinon.
   La clé change avec l'étape, ce qui rejoue le flash de mise à jour. */
function rowClass(focus: boolean | undefined, step: Step) {
  if (!focus) return "";
  return `crm-flash ${step === "refus" ? "bg-[#2A1B1D]" : "bg-[#18223A]"}`;
}

function PiecesTable({ step }: { step: Step }) {
  const rows: PieceRow[] = [
    ...ROUSSEAU_PIECES[step].map((r) => ({ ...r, dossier: "Rousseau Claire", focus: true })),
    ...AUTRES_PIECES,
  ];
  return (
    <table className="w-full min-w-[860px] border-separate border-spacing-0">
      <thead>
        <tr>
          <th className={TH}>#</th>
          <th className={TH}>Dossier</th>
          <th className={TH}>Pièce</th>
          <th className={TH}>Statut</th>
          <th className={`${TH} text-center`}>Document</th>
          <th className={TH}>Motif de refus</th>
          <th className={`${TH} border-r-0`}>Dernière action automatique</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={r.focus ? `${i}-${step}` : i} className={rowClass(r.focus, step)}>
            <td className={TDN}>{i + 1}</td>
            <td className={TDLINK}>{r.dossier}</td>
            <td className={TD}><Tag>{r.piece}</Tag></td>
            <td className={TD}><Tag tone={STATUT_TONE[r.statut]}>{r.statut}</Tag></td>
            <td className={`${TD} text-center`}>
              {r.doc && (
                <span className="inline-flex align-middle">
                  <DocIcon img={r.dossier === "Rousseau Claire" && r.piece === "Pièce d'identité"} />
                </span>
              )}
            </td>
            <td className={TD}>{r.motif && <Tag tone="grey">{r.motif}</Tag>}</td>
            <td className={`${TDBASE} border-r-0 text-[#C9CBD0]`}>{r.action}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* Totaux calculés à partir des lignes, pour rester cohérents avec le tableau. */
const euros = (v: string) => Number(v.replace(/[^\d,]/g, "").replace(",", "."));
// Formatage manuel : toLocaleString peut différer entre serveur et navigateur.
const fmt = (n: number) => `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")},00 €`;

function ProductionSummary() {
  const signe = DOSSIERS.filter((d) => d.statut === "Signé");
  const enCours = DOSSIERS.filter((d) => d.statut !== "Signé" && d.statut !== "Perdu");
  const sum = (rows: DossierRow[]) => fmt(rows.reduce((t, d) => t + euros(d.prime), 0));
  const kpis = [
    { label: "Primes signées", value: sum(signe), tone: "text-[#7FD8A8]" },
    { label: "Primes en cours", value: sum(enCours), tone: "text-[#E4E5E8]" },
    { label: "Dossiers actifs", value: String(enCours.length), tone: "text-[#E4E5E8]" },
  ];
  return (
    <div className="grid grid-cols-3 border-b border-[#2A2C31] min-w-[900px]">
      {kpis.map((k) => (
        <div key={k.label} className="px-4 py-3 border-r border-[#232428] last:border-r-0">
          <div className="text-[12px] text-[#9A9DA4]">{k.label}</div>
          <div className={`mt-0.5 text-[18px] font-semibold tabular-nums ${k.tone}`}>{k.value}</div>
        </div>
      ))}
    </div>
  );
}

function ProductionView({ step }: { step: Step }) {
  return (
    <>
      <ProductionSummary />
      <DossiersTable step={step} />
    </>
  );
}

function DossiersTable({ step }: { step: Step }) {
  const rows = DOSSIERS.map((r) => (r.focus ? { ...r, ...ROUSSEAU_DOSSIER[step] } : r));
  return (
    <table className="w-full min-w-[900px] border-separate border-spacing-0">
      <thead>
        <tr>
          <th className={TH}>#</th>
          <th className={TH}>Nom</th>
          <th className={TH}>Prénom</th>
          <th className={TH}>Produit</th>
          <th className={TH}>Statut pipeline</th>
          <th className={`${TH} text-right`}>Prime annuelle</th>
          <th className={`${TH} text-center`}>Relances</th>
          <th className={`${TH} border-r-0`}>Dernière action automatique</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={r.focus ? `${r.nom}-${step}` : r.nom} className={rowClass(r.focus, step)}>
            <td className={TDN}>{i + 1}</td>
            <td className={TDLINK}>{r.nom}</td>
            <td className={TD}>{r.prenom}</td>
            <td className={TD}><Tag tone={r.produitTone}>{r.produit}</Tag></td>
            <td className={TD}><Tag tone={r.statutTone}>{r.statut}</Tag></td>
            <td className={`${TD} text-right tabular-nums`}>{r.prime}</td>
            <td className={`${TD} text-center`}>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2A2C31] px-1.5 text-[11px] tabular-nums">
                {r.relances}
              </span>
            </td>
            <td className={`${TDBASE} border-r-0 text-[#C9CBD0]`}>{r.action}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const TABS = [
  { key: "pieces", label: "Pièces", count: "32 lignes" },
  { key: "production", label: "Production", count: "13 lignes" },
] as const;

export default function CrmMock({ step = "refus" }: { step?: Step }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("pieces");
  const current = TABS.find((t) => t.key === tab)!;

  return (
    <div className="bg-[#141518] text-left">
      <div className="flex items-center gap-1 border-b border-[#2A2C31] px-3 py-2" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
              tab === t.key
                ? "bg-[#23324F] text-[#9DBBFF]"
                : "text-[#9A9DA4] hover:bg-[#1F2024] hover:text-[#E4E5E8]"
            }`}
          >
            {t.label}
          </button>
        ))}
        <span className="ml-auto hidden sm:block text-[12px] text-[#6E7178]">
          Mis à jour automatiquement
        </span>
      </div>

      <div className="overflow-x-auto">
        {tab === "pieces" ? <PiecesTable step={step} /> : <ProductionView step={step} />}
      </div>

      <div className="px-3 py-2 text-[12px] text-[#6E7178]">{current.count}</div>
    </div>
  );
}
