import type { Prescription } from "@/lib/client-medical";

function waitForImages(root: HTMLElement): Promise<void> {
  const images = Array.from(root.querySelectorAll("img"));
  if (images.length === 0) return Promise.resolve();

  return Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete) return resolve();
          let done = false;
          const finish = () => {
            if (done) return;
            done = true;
            resolve();
          };
          img.addEventListener("load", finish, { once: true });
          img.addEventListener("error", finish, { once: true });
          // A broken image must not block the whole export.
          setTimeout(finish, 5000);
        }),
    ),
  ).then(() => undefined);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  const img = new Image();
  img.src = src;
  if (typeof img.decode === "function") {
    return img.decode().then(() => img);
  }
  return new Promise((resolve, reject) => {
    img.onload = () => resolve(img);
    img.onerror = reject;
  });
}

/**
 * Render only the prescription document element to a real, downloadable PDF.
 * Unlike window.print(), this never includes the dashboard website around it.
 * html-to-image uses the browser's own renderer, so Tailwind colors, QR code
 * and Arabic text are captured exactly as the user sees them.
 */
export async function exportPrescriptionPdf(root: HTMLElement, rx: Prescription) {
  const [{ jsPDF }, { toPng }] = await Promise.all([import("jspdf"), import("html-to-image")]);

  await waitForImages(root);

  const dataUrl = await toPng(root, {
    backgroundColor: "#ffffff",
    pixelRatio: 2,
    cacheBust: true,
    width: root.scrollWidth,
    height: root.scrollHeight,
  });
  const image = await loadImage(dataUrl);
  if (image.naturalWidth === 0 || image.naturalHeight === 0) {
    throw new Error("Prescription document could not be rendered");
  }

  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imageWidth = pageWidth;
  const imageHeight = (image.naturalHeight * imageWidth) / image.naturalWidth;

  pdf.setProperties({
    title: `Paw-M Prescription ${rx.rxNumber}`,
    subject: "Veterinary medical prescription",
  });

  let position = 0;
  let heightLeft = imageHeight;
  pdf.addImage(dataUrl, "PNG", 0, position, imageWidth, imageHeight, undefined, "FAST");
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position -= pageHeight;
    pdf.addPage();
    pdf.addImage(dataUrl, "PNG", 0, position, imageWidth, imageHeight, undefined, "FAST");
    heightLeft -= pageHeight;
  }

  const safeCode = rx.rxNumber.replace(/[^A-Za-z0-9._-]/g, "_");
  pdf.save(`Paw-M-${safeCode}.pdf`);
}
