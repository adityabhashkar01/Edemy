import PDFDocument from "pdfkit";
import cloudinary from "./cloudinary.js";
import streamifier from "streamifier";
import path from "path";
import fs from "fs";

export const generateCertificate = async ({ userName, courseTitle }) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        layout: "landscape",
        size: "A4",
      });

      const buffers = [];
      doc.on("data", buffers.push.bind(buffers));
      doc.on("end", async () => {
        try {
          const pdfBuffer = Buffer.concat(buffers);

          const uploadStream = cloudinary.uploader.upload_stream(
            {
              folder: "certificates",
              resource_type: "raw", // REQUIRED for PDF
              format: "pdf",
            },
            (error, result) => {
              if (error) return reject(error);
              resolve(result.secure_url); //  FINAL URL
            }
          );

          streamifier.createReadStream(pdfBuffer).pipe(uploadStream);
        } catch (err) {
          reject(err);
        }
      });

      // ================= CERTIFICATE DESIGN =================

      const jumpLine = (lines) => {
        for (let i = 0; i < lines; i++) doc.moveDown();
      };

      doc.rect(0, 0, doc.page.width, doc.page.height).fill("#fff");

      const distanceMargin = 18;

      doc
        .fillAndStroke("#0e8cc3")
        .lineWidth(20)
        .lineJoin("round")
        .rect(
          distanceMargin,
          distanceMargin,
          doc.page.width - distanceMargin * 2,
          doc.page.height - distanceMargin * 2
        )
        .stroke();

      // Header image - skip if not exists
      const headerImagePath = path.join(process.cwd(), "assets/winners.png");
      if (fs.existsSync(headerImagePath)) {
        doc.image(headerImagePath, doc.page.width / 2 - 70, 60, {
          fit: [140, 70],
        });
      }

      jumpLine(5);

      doc
        .fontSize(10)
        .fill("#021c27")
        .text("Super Course for Awesomes", { align: "center" });

      jumpLine(2);

      doc.fontSize(16).text("CERTIFICATE OF COMPLETION", { align: "center" });

      jumpLine(1);

      doc.fontSize(10).text("Presented to", { align: "center" });

      jumpLine(2);

      doc.fontSize(24).text(userName.toUpperCase(), { align: "center" });

      jumpLine(1);

      doc
        .fontSize(10)
        .text(`Successfully completed the course "${courseTitle}".`, {
          align: "center",
        });

      jumpLine(6);

      // Signatures
      const lineSize = 174;
      const y = 390;

      const drawSign = (x, name, role) => {
        doc
          .moveTo(x, y)
          .lineTo(x + lineSize, y)
          .strokeOpacity(0.2)
          .stroke();

        doc
          .fontSize(10)
          .text(name, x, y + 10, { width: lineSize, align: "center" });

        doc
          .fontSize(10)
          .text(role, x, y + 25, { width: lineSize, align: "center" });
      };

      drawSign(128, "John Doe", "Associate Professor");
      drawSign(334, userName, "Student");
      drawSign(540, "Jane Doe", "Director");

      // Validation link
      const link = "https://validate-your-certificate.hello/verify";
      const linkWidth = doc.widthOfString(link);

      doc.fontSize(10).text(link, doc.page.width / 2 - linkWidth / 2, 448, {
        underline: true,
      });

      // QR Code - skip if not exists
      const qrImagePath = path.join(process.cwd(), "assets/qr.png");
      if (fs.existsSync(qrImagePath)) {
        doc.image(qrImagePath, doc.page.width / 2 - 30, doc.page.height - 100, {
          fit: [60, 60],
        });
      }

      // ======================================================

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};
