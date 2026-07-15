package com.edusphere.infrastructure.reports;

import com.edusphere.application.dto.StudentResponse; // Let's define this or write it to handle student details.
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import java.io.ByteArrayOutputStream;
import java.util.List;

public class ExcelGenerator {

    public static byte[] generateStudentsExcel(List<StudentResponse> students) {
        try (Workbook workbook = new XSSFWorkbook(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Sheet sheet = workbook.createSheet("Students List");

            // Header Style
            Font headerFont = workbook.createFont();
            headerFont.setBold(true);
            headerFont.setColor(IndexedColors.WHITE.getIndex());

            CellStyle headerCellStyle = workbook.createCellStyle();
            headerCellStyle.setFont(headerFont);
            headerCellStyle.setFillForegroundColor(IndexedColors.DARK_BLUE.getIndex());
            headerCellStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            // Row 0: Headers
            String[] columns = {"ID", "Roll Number", "Admission Number", "First Name", "Last Name", "Email", "Branch", "Semester", "Section"};
            Row headerRow = sheet.createRow(0);

            for (int i = 0; i < columns.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(columns[i]);
                cell.setCellStyle(headerCellStyle);
            }

            // Fill Data
            int rowIdx = 1;
            for (StudentResponse student : students) {
                Row row = sheet.createRow(rowIdx++);

                row.createCell(0).setCellValue(student.getId());
                row.createCell(1).setCellValue(student.getRollNumber());
                row.createCell(2).setCellValue(student.getAdmissionNumber());
                row.createCell(3).setCellValue(student.getFirstName());
                row.createCell(4).setCellValue(student.getLastName());
                row.createCell(5).setCellValue(student.getEmail());
                row.createCell(6).setCellValue(student.getBranchName());
                row.createCell(7).setCellValue(student.getSemester());
                row.createCell(8).setCellValue(student.getSection());
            }

            // Auto-size columns
            for (int i = 0; i < columns.length; i++) {
                sheet.autoSizeColumn(i);
            }

            workbook.write(out);
            return out.toByteArray();
        } catch (Exception e) {
            e.printStackTrace();
            return new byte[0];
        }
    }
}
