import jsPDF from "jspdf";
import type { Profile, CareerMatch } from "./careerEngine";

const PRIMARY: [number, number, number] = [33, 38, 89];      // deep indigo
const ACCENT: [number, number, number] = [232, 145, 30];     // amber
const TEXT: [number, number, number] = [30, 30, 50];
const MUTED: [number, number, number] = [100, 100, 120];
const BG: [number, number, number] = [250, 248, 240];

export function generateCareerPDF(profile: Profile, matches: CareerMatch[], message: { title: string; body: string }) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 48;
  let y = 0;

  const newPageIfNeeded = (needed: number) => {
    if (y + needed > pageH - margin) {
      doc.addPage();
      y = margin;
    }
  };

  // ---- Cover
  doc.setFillColor(...PRIMARY);
  doc.rect(0, 0, pageW, 280, "F");
  doc.setFillColor(...ACCENT);
  doc.rect(0, 270, pageW, 6, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("PATHFINDER · CAREER REPORT", margin, 70);

  doc.setFontSize(36);
  doc.text(profile.name, margin, 130);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(13);
  doc.setTextColor(255, 255, 255);
  doc.text("Your personalized path forward, built on your", margin, 165);
  doc.text("stream, marks, interests & dreams.", margin, 184);

  doc.setFontSize(10);
  doc.setTextColor(232, 145, 30);
  doc.text(new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }), margin, 240);

  y = 320;

  // ---- Profile snapshot
  doc.setTextColor(...TEXT);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Profile Snapshot", margin, y);
  y += 24;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...MUTED);
  const snap = [
    `Stream: ${profile.stream}`,
    `12th Marks: ${profile.marks}%`,
    `Confusion Level: ${profile.confusion}/10`,
    `Interests: ${profile.interests.join(", ") || "—"}`,
    `Skills: ${profile.skills.join(", ") || "—"}`,
    `Dream Career: ${profile.dream || "—"}`,
  ];
  for (const line of snap) {
    const wrapped = doc.splitTextToSize(line, pageW - margin * 2);
    doc.text(wrapped, margin, y);
    y += wrapped.length * 14 + 4;
  }

  y += 16;
  // Motivation box
  doc.setFillColor(...BG);
  const boxY = y;
  doc.roundedRect(margin, boxY, pageW - margin * 2, 110, 10, 10, "F");
  doc.setTextColor(...PRIMARY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  const titleLines = doc.splitTextToSize(message.title, pageW - margin * 2 - 24);
  doc.text(titleLines, margin + 16, boxY + 26);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...TEXT);
  const bodyLines = doc.splitTextToSize(message.body, pageW - margin * 2 - 24);
  doc.text(bodyLines.slice(0, 4), margin + 16, boxY + 26 + titleLines.length * 16 + 8);
  y = boxY + 130;

  // ---- Matches
  matches.forEach((c, idx) => {
    newPageIfNeeded(220);

    doc.setFillColor(...ACCENT);
    doc.circle(margin + 12, y + 10, 12, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(String(idx + 1), margin + 8, y + 14);

    doc.setTextColor(...PRIMARY);
    doc.setFontSize(16);
    doc.text(c.title, margin + 36, y + 14);

    doc.setTextColor(...ACCENT);
    doc.setFontSize(11);
    doc.text(`${c.match}% match`, pageW - margin, y + 14, { align: "right" });
    y += 28;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...TEXT);
    const desc = doc.splitTextToSize(c.description, pageW - margin * 2);
    doc.text(desc, margin, y);
    y += desc.length * 13 + 6;

    doc.setTextColor(...MUTED);
    doc.setFontSize(9);
    doc.text(`Growth: ${c.growth}`, margin, y);
    y += 12;
    doc.text(`Salary: ${c.avgSalary}`, margin, y);
    y += 18;

    // Courses
    newPageIfNeeded(120);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...PRIMARY);
    doc.text("COURSES", margin, y);
    y += 14;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...TEXT);
    for (const course of c.courses) {
      newPageIfNeeded(40);
      doc.setFont("helvetica", "bold");
      doc.text(`• ${course.name}`, margin + 4, y);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(...MUTED);
      doc.text(`  ${course.duration} — ${course.scope}`, margin + 4, y + 11);
      doc.setTextColor(...TEXT);
      y += 26;
    }

    // Roadmap
    newPageIfNeeded(80);
    y += 4;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...PRIMARY);
    doc.text("ROADMAP", margin, y);
    y += 14;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...TEXT);
    c.roadmap.forEach((step, i) => {
      newPageIfNeeded(20);
      const wrapped = doc.splitTextToSize(`${i + 1}. ${step}`, pageW - margin * 2 - 10);
      doc.text(wrapped, margin + 4, y);
      y += wrapped.length * 12 + 4;
    });

    // Govt jobs
    if (c.govtJobs && c.govtJobs.length) {
      newPageIfNeeded(40);
      y += 4;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(...PRIMARY);
      doc.text("GOVT JOB OPTIONS", margin, y);
      y += 14;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...TEXT);
      const jobsLine = doc.splitTextToSize(c.govtJobs.join(" · "), pageW - margin * 2);
      doc.text(jobsLine, margin + 4, y);
      y += jobsLine.length * 12;
    }

    y += 24;
    // separator
    if (idx < matches.length - 1) {
      doc.setDrawColor(220, 215, 200);
      doc.setLineWidth(0.5);
      doc.line(margin, y - 12, pageW - margin, y - 12);
    }
  });

  // ---- Footer on every page
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text("PathFinder · Career guidance for Indian students", margin, pageH - 20);
    doc.text(`Page ${i} of ${pageCount}`, pageW - margin, pageH - 20, { align: "right" });
  }

  doc.save(`PathFinder-Report-${profile.name.replace(/\s+/g, "-")}.pdf`);
}
