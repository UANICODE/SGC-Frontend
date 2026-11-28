// lib/seasonal/messages.ts

// ============================================
// DETEÇÃO DE CELEBRAÇÕES
// ============================================

/** 25 de dezembro — dia inteiro */
export function isChristmasDay(): boolean {
  const now = new Date();
  return now.getMonth() === 11 && now.getDate() === 25;
}

/**
 * Fim de ano — da meia-noite de 31 dez até às 04:00 de 1 jan.
 * Cobre:
 *  - 31 dez, 00:00 → 23:59:59 (todo o dia 31)
 *  - 1 jan, 00:00 → 03:59:59 (madrugada do dia 1)
 */
export function isNewYearCelebration(): boolean {
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();
  const hours = now.getHours();

  // 31 de dezembro — dia inteiro
  if (month === 11 && day === 31) return true;

  // 1 de janeiro — 00:00 até 03:59
  if (month === 0 && day === 1 && hours < 4) return true;

  return false;
}

/** 1 de janeiro, 00:00–04:00 — mensagens de "Feliz Ano Novo" */
export function isNewYearMidnight(): boolean {
  const now = new Date();
  return (
    now.getMonth() === 0 &&
    now.getDate() === 1 &&
    now.getHours() < 4
  );
}

// ============================================
// MENSAGENS SAZONAIS
// ============================================

export function getSeasonalMessages(attendantName: string): string[] | null {
  const now = new Date();
  const month = now.getMonth(); // 11 = dezembro, 0 = janeiro
  const day = now.getDate();
  const hours = now.getHours();
  const minutes = now.getMinutes();

  // ============================================
  // 1–5 DEZEMBRO — Entrada no mês
  // ============================================
  if (month === 11 && day >= 1 && day <= 5) {
    return [
      `Dezembro chegou, ${attendantName} ✨`,
      "Dezembro é feito de oportunidades.",
      "Começa o mês que todos esperam.",
      "O ano está a fechar. Tu ainda podes brilhar.",
      "Que este mês seja o teu melhor mês.",
    ];
  }

  // ============================================
  // 6–19 DEZEMBRO — Natal a chegar
  // ============================================
  if (month === 11 && day >= 6 && day <= 19) {
    return [
      `Boas festas, ${attendantName} 🎄`,
      "O Natal está a chegar. Sente-se no ar.",
      "Cada cliente leva um pouco de ti.",
      "Dezembro é feito de pequenos gestos.",
      "O melhor presente é um atendimento bem dado.",
      "Que a magia desta época passe por aqui.",
      "Sorri. É quase Natal. E o cliente sente.",
    ];
  }

  // ============================================
  // 20–25 DEZEMBRO — Feliz Natal
  // ============================================
  if (month === 11 && day >= 20 && day <= 25) {
    return [
      `Feliz Natal, ${attendantName} 🎄`,
      "O Natal chegou. Que o teu dia seja especial.",
      "Hoje o balcão também é uma mesa de festa.",
      "Cada cliente que atendes leva um pouco de ti.",
      "O melhor presente é um atendimento bem dado.",
      "Que a magia desta época passe por aqui.",
      "Sorri. É Natal. E o cliente sente.",
      "Que o teu esforço deste ano seja celebrado.",
      "Boas festas. E boas vendas.",
    ];
  }

  // ============================================
  // 26–30 DEZEMBRO — Fim do ano a chegar
  // ============================================
  if (month === 11 && day >= 26 && day <= 30) {
    return [
      `Bem-vindo ao fecho, ${attendantName} 🥂`,
      "O Natal passou. O Ano Novo está a chegar.",
      "Últimos dias para fechar o ano em grande.",
      "O que fizeste este ano tem valor. Continua.",
      "A reta final é onde os grandes se destacam.",
      "Faltam poucos dias. Faz cada um contar.",
    ];
  }

  // ============================================
  // 31 DEZEMBRO — Último dia do ano
  // ============================================
  if (month === 11 && day === 31) {
    return [
      `Último dia, ${attendantName} `,
      "É hoje. O último dia do ano.",
      "Fecha o ano como um campeão.",
      "Cada minuto conta. Cada venda conta.",
      "O ano acaba hoje. Faz valer cada hora.",
      "Termina em grande. O próximo ano espera por ti.",
      "O que fizeres hoje, lembrarás para sempre.",
      "Faz deste dia o teu melhor dia do ano.",
    ];
  }

  // ============================================
  // 1 JANEIRO — 00:00–03:59 (madrugada de Ano Novo)
  // ============================================
  if (month === 0 && day === 1 && hours < 4) {
    return [
      `FELIZ ANO NOVO, ${attendantName} 🎆`,
      "O novo ano começou. E tu estás aqui.",
      "Novo ano. Novas metas. Mesmo foco.",
      "O futuro começa agora. E começa contigo.",
      "Que este ano te traga tudo o que mereces.",
      "Bem-vindo ao novo capítulo.",
      "O primeiro dia do resto da tua vida.",
      "Que nunca te falte garra para continuar.",
      "Feliz ano novo. E boas vendas.",
    ];
  }

  // ============================================
  // 1–6 JANEIRO — Resto do período de Ano Novo
  // ============================================
  if (month === 0 && day >= 1 && day <= 6) {
    return [
      `Feliz Ano Novo, ${attendantName} 🎉`,
      "O novo ano começou. E tu estás aqui.",
      "Que este ano seja o teu melhor ano.",
      "Novo ano. Novas metas. Mesmo foco.",
      "O futuro começa agora. E começa contigo.",
      "Que este ano te traga tudo o que mereces.",
      "Bem-vindo ao novo capítulo.",
      "O primeiro dia do resto da tua vida.",
      "Que nunca te falte garra para continuar.",
      "Ano novo. Energia nova. Resultados novos.",
      "Feliz ano novo. E boas vendas.",
    ];
  }

  // ============================================
  // FORA DO PERÍODO — mensagens originais
  // ============================================
  return null;
}