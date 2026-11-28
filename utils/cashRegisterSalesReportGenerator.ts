// utils/reports/cashRegisterSalesReportGenerator.ts
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { CashRegisterSale } from "@/types/restaurant/admin/cash-register";

interface ReportOptions {
  establishmentName: string;
  establishmentAddress?: string;
  establishmentPhone?: string;
  primaryColor: string;
  secondaryColor: string;
  cashRegisterInfo?: {
    openedAt: string;
    closedAt?: string;
    totalSales: number;
  };
  attendantName?: string;
  logoBase64?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const cleanHex = (hex || "#4F46E5").replace("#", "");
  const bigint = parseInt(cleanHex, 16);
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
}

function formatCurrency(value: number): string {
  if (value === null || value === undefined) return "0.00 MT";
  return value.toFixed(2) + " MT";
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("pt-MZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function generateCashRegisterSalesPDF(
  sales: CashRegisterSale[],
  options: ReportOptions
): string {
  const doc = new jsPDF("p", "mm", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const primaryRGB = hexToRgb(options.primaryColor);
  const secondaryRGB = hexToRgb(options.secondaryColor);

  // ============================================================
  // 1. CABEÇALHO
  // ============================================================

  if (options.logoBase64) {
    try {
      doc.addImage(options.logoBase64, "PNG", pageWidth / 2 - 20, 8, 40, 16);
    } catch (e) {
      // continua sem logo
    }
  }

  const headerOffset = options.logoBase64 ? 28 : 14;

  doc.setFontSize(18);
  doc.setTextColor(primaryRGB[0], primaryRGB[1], primaryRGB[2]);
  doc.setFont("helvetica", "bold");
  doc.text(
    "Relatório de Vendas do Caixa",
    pageWidth / 2,
    headerOffset,
    { align: "center" }
  );

  doc.setFontSize(11);
  doc.setTextColor(secondaryRGB[0], secondaryRGB[1], secondaryRGB[2]);
  doc.setFont("helvetica", "normal");
  doc.text(
    options.establishmentName || "Sistema",
    pageWidth / 2,
    headerOffset + 7,
    { align: "center" }
  );

  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  let infoY = headerOffset + 13;
  if (options.establishmentAddress) {
    doc.text(options.establishmentAddress, pageWidth / 2, infoY, {
      align: "center",
    });
    infoY += 4;
  }
  if (options.establishmentPhone) {
    doc.text(`Tel: ${options.establishmentPhone}`, pageWidth / 2, infoY, {
      align: "center",
    });
    infoY += 4;
  }

  // Linha separadora
  doc.setDrawColor(primaryRGB[0], primaryRGB[1], primaryRGB[2]);
  doc.setLineWidth(0.5);
  doc.line(20, infoY + 2, pageWidth - 20, infoY + 2);

  let yOffset = infoY + 10;

  // ============================================================
  // 2. INFO DO CAIXA
  // ============================================================

  if (options.cashRegisterInfo) {
    doc.setFontSize(9);
    doc.setTextColor(60, 60, 60);
    doc.setFont("helvetica", "normal");
    doc.text(
      `Abertura: ${formatDate(options.cashRegisterInfo.openedAt)}`,
      14,
      yOffset
    );
    if (options.cashRegisterInfo.closedAt) {
      doc.text(
        `Fecho: ${formatDate(options.cashRegisterInfo.closedAt)}`,
        pageWidth - 14,
        yOffset,
        { align: "right" }
      );
    }
    yOffset += 5;
    if (options.attendantName) {
      doc.text(`Operador: ${options.attendantName}`, 14, yOffset);
      yOffset += 5;
    }
    doc.text(
      `Gerado em: ${formatDate(new Date().toISOString())}`,
      14,
      yOffset
    );
    yOffset += 8;
  }

  // ============================================================
  // 3. CARDS DE RESUMO
  // ============================================================

  const totalVendas = sales.length;
  const totalReceita = sales.reduce((s, sale) => s + sale.total, 0);
  const totalDesconto = sales.reduce((s, sale) => s + sale.discount, 0);
  const salesWithProfit = sales.filter(
    (s) => s.profit !== null && s.profit !== undefined
  );
  const totalLucro: number | null =
    salesWithProfit.length === 0
      ? null
      : salesWithProfit.reduce((sum, s) => sum + (s.profit ?? 0), 0);

  const cards: { label: string; value: string }[] = [
    { label: "Total de Vendas", value: totalVendas.toString() },
    { label: "Receita Total", value: formatCurrency(totalReceita) },
    { label: "Descontos", value: formatCurrency(totalDesconto) },
    {
      label: "Lucro Total",
      value: totalLucro === null ? "Indisponível" : formatCurrency(totalLucro),
    },
  ];

  const cardWidth = (pageWidth - 28 - 3 * 4) / 4;
  const cardHeight = 18;

  cards.forEach((card, index) => {
    const x = 14 + index * (cardWidth + 4);
    const bgRGB: [number, number, number] = [
      Math.round(255 * 0.92 + primaryRGB[0] * 0.08),
      Math.round(255 * 0.92 + primaryRGB[1] * 0.08),
      Math.round(255 * 0.92 + primaryRGB[2] * 0.08),
    ];
    doc.setFillColor(bgRGB[0], bgRGB[1], bgRGB[2]);
    doc.rect(x, yOffset, cardWidth, cardHeight, "F");
    doc.setDrawColor(primaryRGB[0], primaryRGB[1], primaryRGB[2]);
    doc.setLineWidth(0.3);
    doc.rect(x, yOffset, cardWidth, cardHeight, "D");
    doc.setFontSize(6.5);
    doc.setTextColor(100, 100, 100);
    doc.setFont("helvetica", "normal");
    doc.text(card.label, x + 3, yOffset + 6);
    doc.setFontSize(9);
    doc.setTextColor(primaryRGB[0], primaryRGB[1], primaryRGB[2]);
    doc.setFont("helvetica", "bold");
    doc.text(card.value, x + 3, yOffset + 14);
  });

  yOffset += cardHeight + 8;

  // ============================================================
  // 4. TABELA DE ITENS VENDIDOS
  // ============================================================

  // Achatar vendas em itens
  const allItems = sales.flatMap((sale) =>
    (sale.items || []).map((item) => ({
      productName: item.productName,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      subtotal: item.subtotal,
      saleNumber: sale.saleNumber,
      attendantName: sale.attendantName,
    }))
  );

  if (allItems.length > 0) {
    const tableData = allItems.map((item, index) => [
      (index + 1).toString(),
      item.productName,
      item.quantity.toString(),
      formatCurrency(item.unitPrice),
      formatCurrency(item.subtotal),
    ]);

    autoTable(doc, {
      startY: yOffset,
      head: [["#", "Produto", "Qtd", "Preço Unit.", "Subtotal"]],
      body: tableData,
      theme: "striped",
      headStyles: {
        fillColor: [primaryRGB[0], primaryRGB[1], primaryRGB[2]],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        fontSize: 8,
      },
      styles: {
        fontSize: 7.5,
        cellPadding: 2,
      },
      columnStyles: {
        0: { cellWidth: 12, halign: "center" },
        1: { cellWidth: 80 },
        2: { cellWidth: 20, halign: "center" },
        3: { cellWidth: 30, halign: "right" },
        4: { cellWidth: 30, halign: "right" },
      },
      margin: { left: 14, right: 14 },
    });

    yOffset = (doc as any).lastAutoTable?.finalY + 8 || yOffset + 40;

    // ============================================================
    // 5. TOTALIZADOR
    // ============================================================

    if (yOffset > pageHeight - 30) {
      doc.addPage();
      yOffset = 20;
    }

    const totalItens = allItems.length;
    const totalQuantidade = allItems.reduce((s, i) => s + i.quantity, 0);
    const totalSubtotal = allItems.reduce((s, i) => s + i.subtotal, 0);

    doc.setFillColor(primaryRGB[0], primaryRGB[1], primaryRGB[2]);
    doc.roundedRect(14, yOffset, pageWidth - 28, 18, 3, 3, "F");

    doc.setFontSize(8);
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "normal");
    doc.text(
      `${totalItens} itens | ${totalQuantidade} unidades`,
      20,
      yOffset + 7
    );

    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text(
      `TOTAL: ${formatCurrency(totalSubtotal)}`,
      pageWidth - 20,
      yOffset + 12,
      { align: "right" }
    );
  } else {
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(120, 120, 120);
    doc.text("Nenhum item encontrado para este caixa.", pageWidth / 2, yOffset + 20, {
      align: "center",
    });
  }

  // ============================================================
  // 6. RODAPÉ
  // ============================================================

  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(150, 150, 150);
    doc.setFont("helvetica", "italic");
    doc.text(
      `SGC - Sistema de Gestão Comercial | ${options.establishmentName || "Sistema"} | ${new Date().toLocaleString("pt-MZ")}`,
      pageWidth / 2,
      pageHeight - 8,
      { align: "center" }
    );
    doc.text(
      `Página ${i}/${pageCount}`,
      pageWidth - 14,
      pageHeight - 8,
      { align: "right" }
    );
  }

  return doc.output("datauristring");
}