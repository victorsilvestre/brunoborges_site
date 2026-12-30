import { MARATONA } from '@/site.config';

export const BREVO_CAMPAIGNS: Record<string, { listIdEnv: string }> = {
  [MARATONA.campanha]: { listIdEnv: 'BREVO_LIST_ID' },
  'lista-espera-mentoria': { listIdEnv: 'BREVO_LIST_ID_MENTORIA' },
};
