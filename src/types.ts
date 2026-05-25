/**
 * Types definition for Fontenelle Academy Business WhatsApp E-Book & Playbook
 */

export interface ScriptScenario {
  id: number;
  category: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  categoryLabel: string;
  title: string;
  wrongApproach: string;
  whyWrong: string;
  correctApproach: string;
  whyCorrect: string;
  tip?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'client' | 'advisor' | 'system';
  text: string;
  timestamp: string;
  isCipStage?: 'concordar' | 'identificar' | 'ponto_de_vista' | 'complete';
}

export interface AuditQuestion {
  id: number;
  text: string;
  description: string;
  points: number; // 2 for frequent, 1 for sometimes, 0 for controlled
}

export interface ConversationAuditItem {
  id: number;
  text: string;
  isChecked: boolean;
}

export interface BookPage {
  id: number;
  title: string;
  section: string;
  pageNum: number;
}
