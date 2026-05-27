import os
from fpdf import FPDF
from datetime import datetime


def create_pdf_report(interview: dict, output_path: str) -> str:
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    pdf = FPDF()
    pdf.add_page()
    pdf.set_auto_page_break(auto=True, margin=15)
    pdf.set_font('Arial', 'B', 16)
    pdf.cell(0, 10, 'Interview Performance Report', ln=True, align='C')
    pdf.ln(8)

    pdf.set_font('Arial', 'B', 12)
    pdf.cell(0, 8, f"Title: {interview.get('title', 'Interview')}", ln=True)
    pdf.cell(0, 8, f"Date: {interview.get('created_at', '').strftime('%Y-%m-%d %H:%M:%S') if hasattr(interview.get('created_at'), 'strftime') else interview.get('created_at', '')}", ln=True)
    pdf.cell(0, 8, f"Overall Score: {interview.get('overall_score', 0)}%", ln=True)
    pdf.ln(5)

    pdf.set_font('Arial', 'B', 12)
    pdf.cell(0, 8, 'Section Scores', ln=True)
    pdf.set_font('Arial', '', 11)
    for name, value in interview.get('section_scores', {}).items():
        pdf.cell(0, 7, f"- {name.replace('_', ' ').title()}: {value}%", ln=True)
    pdf.ln(5)

    pdf.set_font('Arial', 'B', 12)
    pdf.cell(0, 8, 'Recommendations', ln=True)
    pdf.set_font('Arial', '', 11)
    feedback = interview.get('feedback', 'No feedback available.')
    pdf.multi_cell(0, 7, feedback)
    pdf.ln(5)

    pdf.set_font('Arial', 'B', 12)
    pdf.cell(0, 8, 'Transcript', ln=True)
    pdf.set_font('Arial', '', 10)
    pdf.multi_cell(0, 6, interview.get('transcript', 'No transcript stored.'))

    pdf.output(output_path)
    return output_path
