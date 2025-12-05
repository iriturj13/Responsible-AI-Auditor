export interface AuditFinding {
  category: string;
  issue: string;
  explanation: string;
}

export interface AuditResult {
  findings: AuditFinding[];
  revisedVersion: string;
}

export enum AuditStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}