export type CertificateManagementRole =
  | 'Participante'
  | 'Monitor'
  | 'Organizador'
  | 'Palestrante'
  | 'Ministrante'
  | 'Moderador';
export type CertificateManagementStatus = 'Pendente' | 'Assinado';

export interface CertificateManagementItem {
  id: string;
  source?: 'event' | 'activity';
  activityId?: number;
  activityName?: string;
  title: string;
  participantName: string;
  participantEmail: string;
  role: CertificateManagementRole;
  status: CertificateManagementStatus;
  hours?: number;
  location?: string;
  issueDate: string;
  imageUrl?: string;
  templateUrl?: string | null;
  certificadoTemplate?: string | null;
  template?: string | null;
  assinadoEm?: string | null;
  assinadoPor?: string | null;
  /** Segunda assinatura, quando outro organizador também assinou. */
  assinadoEm2?: string | null;
  assinadoPor2?: string | null;
  hash?: string | null;
}

export interface CertificatePageResponse {
  items: CertificateManagementItem[];
  hasMore: boolean;
}

export interface CertificateGroupStat {
  key: string;
  source: 'event' | 'activity';
  activityId: number | null;
  label: string;
  total: number;
  pending: number;
  signed: number;
  roles: { role: CertificateManagementRole; count: number }[];
}

export type CertificateSignatureType = 'evento' | 'atividade' | 'convidado';

export interface SignedCertificateSummary {
  tipo: CertificateSignatureType;
  certificadoId: number;
  titular: string;
  codigoVerificacao: string;
}

export interface CertificateBatchSignResult {
  assinados: number;
  assinante: string;
  certificados: SignedCertificateSummary[];
}

// Resultado do envio dos certificados por e-mail (rota POST
// /event/:id/certificate/send-emails).
export interface CertificateEmailSendResult {
  enviados: number;
  falhas: { destinatario: string; motivo: string }[];
  ignoradosSemAssinatura: number;
  ignoradosConvidados: number;
}

// Resultado da verificação pública de autenticidade de um certificado
// (rota GET /certificate/verify/:codigo). Só retorna quando o certificado é válido.
export interface CertificateVerification {
  tipo: string;
  titular: string;
  referente: string;
  emitidoEm: string;
  assinadoEm: string | null;
  assinadoPor: string;
  assinadoPorEmail?: string | null;
  assinadoEm2?: string | null;
  assinadoPor2?: string | null;
  hash: string;
}

export interface CertificateVerificationResult {
  message: string;
  data: CertificateVerification;
}

// Item individual retornado por POST /activity/:id/certificate/participants
// (um por participante com presença confirmada na atividade).
export interface ActivityCertificateIssuance {
  usuarioId: number;
  name: string;
  email: string;
  role: CertificateManagementRole;
  alreadyIssued: boolean;
  issueDate: string;
  // Sem fileUrl: o PDF é gerado sob demanda via GET /certificate/:id/pdf,
  // não fica mais disponível no ato da emissão.
}

export interface GenerateActivityCertificatesResult {
  issued: number;
  alreadyIssued: number;
  certificates: ActivityCertificateIssuance[];
}
