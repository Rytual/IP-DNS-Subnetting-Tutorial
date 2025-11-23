export enum ModuleType {
  INTRO = 'INTRO',
  IP_ADDRESSING = 'IP_ADDRESSING',
  SUBNETTING = 'SUBNETTING',
  DNS = 'DNS',
  SWITCHING = 'SWITCHING',
  TROUBLESHOOTING = 'TROUBLESHOOTING'
}

export interface Section {
  id: string;
  title: string;
  content: string; // Markdown-like text
  visualType: 'network-basic' | 'ip-binary' | 'subnet-calc' | 'dns-flow' | 'switch-mac' | 'none';
}

export interface Module {
  id: ModuleType;
  title: string;
  description: string;
  sections: Section[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}
