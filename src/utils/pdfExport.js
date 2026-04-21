import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const buildHeader = (doc, title, subtitle) => {
  doc.setFontSize(18);
  doc.text(title, 40, 40);
  doc.setFontSize(11);
  doc.setTextColor('#555555');
  doc.text(subtitle, 40, 58);
  doc.setTextColor('#000000');
};

export const downloadStudentListPDF = (students, searchTerm = '') => {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  buildHeader(doc, 'Student Results', `Generated on ${new Date().toLocaleString()}${searchTerm ? ` • Search: ${searchTerm}` : ''}`);

  const tableColumn = [
    'Roll No',
    'Student Name',
    'Email',
    'Course',
    'Phone',
    'Status',
    'Enrollment Date'
  ];

  const tableRows = students.map((student) => [
    student.rollNo || '-',
    student.name || '-',
    student.email || '-',
    student.course || '-',
    student.phone || '-',
    student.status || '-',
    student.enrollmentDate ? new Date(student.enrollmentDate).toLocaleDateString() : '-'
  ]);

  autoTable(doc, {
    startY: 80,
    head: [tableColumn],
    body: tableRows,
    styles: { fontSize: 10, cellPadding: 6 },
    headStyles: { fillColor: [102, 126, 234], textColor: 255 },
    alternateRowStyles: { fillColor: [245, 245, 245] },
    theme: 'striped',
    margin: { left: 40, right: 40 }
  });

  doc.save(`students-export-${Date.now()}.pdf`);
};

export const downloadCourseEnrollmentPDF = (course, students, searchTerm = '') => {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  buildHeader(doc, `${course.name} Enrollment`, `Course code: ${course.code} • Teacher: ${course.teacher} • ${course.category} • Generated on ${new Date().toLocaleDateString()}${searchTerm ? ` • Search: ${searchTerm}` : ''}`);

  const tableColumn = ['Roll No', 'Name', 'Status'];
  const tableRows = students.map((student) => [student.rollNo || '-', student.name || '-', student.status || '-']);

  if (tableRows.length === 0) {
    doc.setFontSize(12);
    doc.text('No students found for this course.', 40, 100);
  } else {
    autoTable(doc, {
      startY: 90,
      head: [tableColumn],
      body: tableRows,
      styles: { fontSize: 11, cellPadding: 6 },
      headStyles: { fillColor: [102, 126, 234], textColor: 255 },
      alternateRowStyles: { fillColor: [245, 245, 245] },
      theme: 'striped',
      margin: { left: 40, right: 40 }
    });
  }

  doc.save(`${course.code.replace(/\W+/g, '_')}-enrollment-${Date.now()}.pdf`);
};
