import jsPDF from "jspdf";

// Pass "order" with items including "name" from frontend
export const downloadBillPDF = (order) => {
  if (!order) return;

  const doc = new jsPDF();

  const generatePDF = () => {
    let y = 50;

    // ===== Header =====
    doc.setFontSize(16);
    doc.setTextColor("#16a34a");
    doc.setFont("helvetica", "bold");
    doc.text("Blue Sky Resturant", 105, y, { align: "center" });

    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
    doc.text("Address line here", 105, y + 6, { align: "center" });
    doc.text("Phone: 0700-000-000", 105, y + 12, { align: "center" });

    y += 20;
    doc.setLineWidth(0.5);
    doc.line(15, y, 195, y);
    y += 10;

    // ===== Order Info =====
    const formattedDate = new Date(order.created_at).toLocaleString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Order Receipt", 15, y);
    y += 8;

    doc.setFont("helvetica", "normal");
    doc.text(`Order ID: ${String(order.id)}`, 15, y); y += 6;
    doc.text(`Customer: ${String(order.customer_name)}`, 15, y); y += 6;
    doc.text(`Phone: ${String(order.customer_phone)}`, 15, y); y += 6;
    doc.text(`Date: ${formattedDate}`, 15, y); y += 8;

    // ===== Items Table Header =====
    doc.setFillColor(243, 244, 246);
    doc.rect(15, y, 180, 7, "F");
    doc.setFont("helvetica", "bold");
    doc.text("Item", 17, y + 5);
    doc.text("Qty", 130, y + 5);
    doc.text("Total", 175, y + 5);
    y += 12;

    // ===== Items =====
    doc.setFont("helvetica", "normal");
    order.items.forEach((item) => {
      const name = String(item.name || "Unnamed Item"); // use frontend "name"
      const qty = String(item.quantity || "0");
      const total = `AFG ${((item.price || 0) * (item.quantity || 0)).toFixed(2)}`;

      if (y > 280) {
        doc.addPage();
        y = 20;
      }

      doc.text(name, 17, y);
      doc.text(qty, 130, y);
      doc.text(total, 175, y);
      y += 6;
    });

    y += 4;
    doc.setFont("helvetica", "bold");
    doc.text(`Total: AFG ${(order.total_price || 0).toFixed(2)}`, 175, y);

    // ===== Footer =====
    y += 10;
    doc.setFont("helvetica", "italic");
    doc.setFontSize(10);
    doc.text("Thank you for your order! Visit us again.", 105, y, { align: "center" });

    // ===== Save PDF =====
    doc.save(`Order_${order.id}.pdf`);
  };

  // ===== Add Logo =====
  const img = new Image();
  img.src = "/images/9.png"; // your logo path
  img.onload = function () {
    doc.addImage(img, "PNG", 80, 10, 50, 30);
    generatePDF(); // now items will show correctly
  };
  img.onerror = function () {
    console.warn("Logo not loaded, generating PDF without logo.");
    generatePDF();
  };
};
