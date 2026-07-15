package com.edusphere.infrastructure.reports;

import com.edusphere.core.domain.Payment;
import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

public class PdfGenerator {

    public static byte[] generatePaymentReceipt(Payment payment) {
        Document document = new Document();
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            PdfWriter.getInstance(document, out);
            document.open();

            // Font Styles
            Font titleFont = new Font(Font.HELVETICA, 20, Font.BOLD);
            Font headerFont = new Font(Font.HELVETICA, 12, Font.BOLD);
            Font normalFont = new Font(Font.HELVETICA, 10, Font.NORMAL);

            // Title
            Paragraph title = new Paragraph("EduSphere ERP - Fee Payment Receipt", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            title.setSpacingAfter(20);
            document.add(title);

            // Table
            PdfPTable table = new PdfPTable(2);
            table.setWidthPercentage(100);
            table.setSpacingAfter(20);

            // Add Details
            addTableCell(table, "Transaction ID", headerFont);
            addTableCell(table, payment.getTransactionId(), normalFont);

            addTableCell(table, "Student Name", headerFont);
            addTableCell(table, payment.getFee().getStudent().getUser().getFirstName() + " " + payment.getFee().getStudent().getUser().getLastName(), normalFont);

            addTableCell(table, "Roll Number", headerFont);
            addTableCell(table, payment.getFee().getStudent().getRollNumber(), normalFont);

            addTableCell(table, "Fee Category", headerFont);
            addTableCell(table, payment.getFee().getFeeCategory().getName(), normalFont);

            addTableCell(table, "Amount Paid", headerFont);
            addTableCell(table, "$" + payment.getAmount().toString(), normalFont);

            addTableCell(table, "Payment Date", headerFont);
            addTableCell(table, payment.getPaymentDate().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")), normalFont);

            addTableCell(table, "Payment Method", headerFont);
            addTableCell(table, payment.getPaymentMethod(), normalFont);

            addTableCell(table, "Status", headerFont);
            addTableCell(table, payment.getStatus(), normalFont);

            document.add(table);

            // Thank you message
            Paragraph footer = new Paragraph("Thank you for your payment. This is a computer-generated receipt.", normalFont);
            footer.setAlignment(Element.ALIGN_CENTER);
            document.add(footer);

            document.close();
        } catch (Exception e) {
            e.printStackTrace();
        }

        return out.toByteArray();
    }

    private static void addTableCell(PdfPTable table, String text, Font font) {
        table.addCell(new Paragraph(text, font));
    }
}
