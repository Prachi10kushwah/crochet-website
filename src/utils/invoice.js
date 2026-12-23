export const downloadOrderInvoice = (order) => {
  const itemsRows = (order.items || [])
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 8px;border-bottom:1px solid #E8CFC0;">
          <strong>${item.name}</strong><br/>
          <span style="color:#5C6B66;font-size:12px;">Color: ${item.selectedColor || "Default"}${
        item.customNote ? ` • Note: ${item.customNote}` : ""
      }</span>
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #E8CFC0;text-align:center;">${item.qty}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #E8CFC0;text-align:right;">₹${item.price}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #E8CFC0;text-align:right;">₹${item.price * item.qty}</td>
      </tr>`
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>YarnBloom Invoice - ${order.id}</title>
</head>
<body style="font-family:Arial,sans-serif;background:#FDECE2;color:#11231e;padding:32px;">
  <div style="max-width:700px;margin:0 auto;background:#FFF8F3;border:1px solid #E8CFC0;border-radius:16px;padding:32px;">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #E8CFC0;padding-bottom:16px;">
      <div>
        <h1 style="margin:0;font-size:28px;color:#11231e;">YarnBloom</h1>
        <p style="margin:4px 0 0;font-size:12px;color:#6F4E37;">Handmade with Love, Crafted to Bloom</p>
      </div>
      <div style="text-align:right;">
        <p style="margin:0;font-weight:bold;font-size:16px;">ORDER RECEIPT</p>
        <p style="margin:4px 0 0;font-size:12px;color:#5C6B66;">${order.id} • ${order.date}</p>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;gap:16px;margin-top:20px;font-size:13px;">
      <div>
        <p style="margin:0 0 4px;font-weight:bold;color:#6F4E37;">Billed & Shipped To:</p>
        <p style="margin:0;font-weight:bold;">${order.shippingDetails?.fullName || "Customer"}</p>
        <p style="margin:2px 0 0;color:#5C6B66;">${order.shippingDetails?.address || ""}</p>
        <p style="margin:2px 0 0;color:#5C6B66;">${order.shippingDetails?.city || ""} - ${order.shippingDetails?.pincode || ""}</p>
      </div>
      <div style="text-align:right;">
        <p style="margin:0 0 4px;font-weight:bold;color:#6F4E37;">Payment Details:</p>
        <p style="margin:0;">Method: ${order.paymentMethod || "Cash on Delivery"}</p>
        <p style="margin:2px 0 0;">Status: ${order.paymentStatus || "Confirmed"}</p>
        ${order.paymentRef ? `<p style="margin:2px 0 0;font-size:11px;color:#5C6B66;">Ref: ${order.paymentRef}</p>` : ""}
      </div>
    </div>

    <table style="width:100%;border-collapse:collapse;margin-top:24px;font-size:13px;">
      <thead>
        <tr style="background:#FDECE2;text-align:left;">
          <th style="padding:10px 8px;">Item</th>
          <th style="padding:10px 8px;text-align:center;">Qty</th>
          <th style="padding:10px 8px;text-align:right;">Price</th>
          <th style="padding:10px 8px;text-align:right;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${itemsRows}
      </tbody>
    </table>

    <div style="margin-top:20px;margin-left:auto;max-width:260px;font-size:13px;">
      <div style="display:flex;justify-content:space-between;padding:4px 0;color:#5C6B66;">
        <span>Subtotal</span><span>₹${order.subtotal}</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:4px 0;color:#5C6B66;">
        <span>Shipping</span><span>${order.shipping === 0 ? "Free" : `₹${order.shipping}`}</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:8px 0 0;border-top:2px solid #E8CFC0;font-size:16px;font-weight:bold;">
        <span>Total Paid</span><span>₹${order.total}</span>
      </div>
    </div>

    <p style="margin-top:28px;text-align:center;font-size:12px;color:#5C6B66;">
      Thank you for supporting handmade crochet artistry on YarnBloom!
    </p>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `YarnBloom-Receipt-${order.id}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
