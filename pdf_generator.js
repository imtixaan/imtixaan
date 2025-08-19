// Professional PDF Generator for IMTIXAANO F8
// This replaces the obfuscated PDF generation functionality with a clean, professional design

function generateProfessionalPDF(userData, quizData, resultsData) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Define colors and styling
    const colors = {
        primary: '#10B981',      // Green
        secondary: '#3B82F6',    // Blue  
        accent: '#F59E0B',       // Orange
        dark: '#1F2937',         // Dark gray
        light: '#F9FAFB',        // Light gray
        white: '#FFFFFF',
        correct: '#10B981',      // Green for correct answers
        wrong: '#EF4444'         // Red for wrong answers
    };
    
    const logoUrl = 'https://res.cloudinary.com/dsnlshm9k/image/upload/v1753346290/imt2_oxonpp.png';
    
    // Page dimensions
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - (2 * margin);
    
    let currentY = margin;
    
    // Helper functions
    function addHeader() {
        // Header background
        doc.setFillColor(colors.primary);
        doc.rect(0, 0, pageWidth, 40, 'F');
        
        // Logo placeholder (will be replaced with actual logo)
        doc.setFillColor(colors.white);
        doc.circle(30, 20, 8, 'F');
        
        // Header text
        doc.setTextColor(colors.white);
        doc.setFontSize(20);
        doc.setFont('helvetica', 'bold');
        doc.text('✍️ IMTIXAANO F8', 50, 25);
        
        currentY = 50;
    }
    
    function addFooter(pageNum) {
        const footerY = pageHeight - 20;
        
        // Footer background
        doc.setFillColor(colors.light);
        doc.rect(0, footerY - 10, pageWidth, 20, 'F');
        
        // Footer content
        doc.setTextColor(colors.dark);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        
        // Left side - Date
        const currentDate = new Date().toLocaleDateString('so-SO');
        doc.text(`Taariikhda: ${currentDate}`, margin, footerY);
        
        // Center - Title
        doc.text('NATIIJADA IMTIXAANKA', pageWidth/2, footerY, { align: 'center' });
        
        // Right side - Page number
        doc.text(`Bog ${pageNum}`, pageWidth - margin, footerY, { align: 'right' });
    }
    
    function addUserInfoBox() {
        // User info box
        doc.setFillColor(colors.light);
        doc.roundedRect(margin, currentY, contentWidth, 40, 5, 5, 'F');
        
        // Border
        doc.setDrawColor(colors.primary);
        doc.setLineWidth(2);
        doc.roundedRect(margin, currentY, contentWidth, 40, 5, 5, 'S');
        
        // User info content
        doc.setTextColor(colors.dark);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        
        doc.text('MACLUUMAADKA ISTICMAALAHA', margin + 10, currentY + 15);
        
        doc.setFont('helvetica', 'normal');
        doc.text(`Magaca: ${userData.username}`, margin + 10, currentY + 25);
        doc.text(`Maadada: ${userData.subject}`, margin + 10, currentY + 35);
        doc.text(`Nooca Imtixaanka: ${userData.examType}`, margin + 200, currentY + 25);
        doc.text(`Booqashooyinka: ${userData.visits}`, margin + 200, currentY + 35);
        
        currentY += 50;
    }
    
    function addScoreBoxes() {
        const boxWidth = (contentWidth - 20) / 3;
        const boxHeight = 50;
        
        // Correct answers box
        doc.setFillColor(colors.correct);
        doc.roundedRect(margin, currentY, boxWidth, boxHeight, 5, 5, 'F');
        doc.setTextColor(colors.white);
        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.text(resultsData.correct.toString(), margin + boxWidth/2, currentY + 20, { align: 'center' });
        doc.setFontSize(12);
        doc.text('SAX', margin + boxWidth/2, currentY + 35, { align: 'center' });
        
        // Wrong answers box
        doc.setFillColor(colors.wrong);
        doc.roundedRect(margin + boxWidth + 10, currentY, boxWidth, boxHeight, 5, 5, 'F');
        doc.setTextColor(colors.white);
        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.text(resultsData.wrong.toString(), margin + boxWidth + 10 + boxWidth/2, currentY + 20, { align: 'center' });
        doc.setFontSize(12);
        doc.text('QALAD', margin + boxWidth + 10 + boxWidth/2, currentY + 35, { align: 'center' });
        
        // Percentage box
        doc.setFillColor(colors.primary);
        doc.roundedRect(margin + 2*boxWidth + 20, currentY, boxWidth, boxHeight, 5, 5, 'F');
        doc.setTextColor(colors.white);
        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.text(`${resultsData.percentage}%`, margin + 2*boxWidth + 20 + boxWidth/2, currentY + 20, { align: 'center' });
        doc.setFontSize(12);
        doc.text('GUUD AHAAN', margin + 2*boxWidth + 20 + boxWidth/2, currentY + 35, { align: 'center' });
        
        currentY += 70;
    }
    
    function addResultsTable() {
        // Table header
        doc.setFillColor(colors.primary);
        doc.rect(margin, currentY, contentWidth, 20, 'F');
        
        doc.setTextColor(colors.white);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        
        const colWidths = [40, 80, 80, 60];
        let xPos = margin + 5;
        
        doc.text('Su\'aasha', xPos, currentY + 13);
        xPos += colWidths[0];
        doc.text('Jawaabtaada', xPos, currentY + 13);
        xPos += colWidths[1];
        doc.text('Jawaabta Saxda ah', xPos, currentY + 13);
        xPos += colWidths[2];
        doc.text('Xaalad', xPos, currentY + 13);
        
        currentY += 20;
        
        // Table rows
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        
        resultsData.questions.forEach((question, index) => {
            // Check if we need a new page
            if (currentY > pageHeight - 60) {
                doc.addPage();
                addHeader();
                addFooter(doc.internal.getNumberOfPages());
                currentY = 60;
            }
            
            // Alternate row colors
            if (index % 2 === 0) {
                doc.setFillColor(colors.light);
                doc.rect(margin, currentY, contentWidth, 15, 'F');
            }
            
            // Row content
            doc.setTextColor(colors.dark);
            xPos = margin + 5;
            
            doc.text(`${index + 1}`, xPos, currentY + 10);
            xPos += colWidths[0];
            
            const userAnswer = question.userAnswer || 'Ma jawaabin';
            doc.text(userAnswer.substring(0, 25) + (userAnswer.length > 25 ? '...' : ''), xPos, currentY + 10);
            xPos += colWidths[1];
            
            const correctAnswer = question.correctAnswer.substring(0, 25) + (question.correctAnswer.length > 25 ? '...' : '');
            doc.text(correctAnswer, xPos, currentY + 10);
            xPos += colWidths[2];
            
            // Status with color
            const isCorrect = question.isCorrect;
            doc.setTextColor(isCorrect ? colors.correct : colors.wrong);
            doc.setFont('helvetica', 'bold');
            doc.text(isCorrect ? 'SAX' : 'QALAD', xPos, currentY + 10);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(colors.dark);
            
            currentY += 15;
        });
    }
    
    function addSummarySection() {
        currentY += 10;
        
        // Summary box
        doc.setFillColor(colors.secondary);
        doc.roundedRect(margin, currentY, contentWidth, 30, 5, 5, 'F');
        
        doc.setTextColor(colors.white);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('KOOBKA GUUD', margin + 10, currentY + 15);
        
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        const totalQuestions = resultsData.questions.length;
        const correctAnswers = resultsData.correct;
        const wrongAnswers = resultsData.wrong;
        const percentage = resultsData.percentage;
        
        doc.text(`Wadarta Su\'aalaha: ${totalQuestions} | Saxda ah: ${correctAnswers} | Qaldanka ah: ${wrongAnswers} | Boqolkiiba: ${percentage}%`, 
                margin + 10, currentY + 25);
        
        currentY += 40;
    }
    
    // Generate PDF
    addHeader();
    addUserInfoBox();
    addScoreBoxes();
    addSummarySection();
    addResultsTable();
    addFooter(1);
    
    return doc;
}

// Function to integrate with existing system
function generateAndDownloadProfessionalPDF(isAutoDownload = false) {
    try {
        // Collect data from existing variables
        const userData = {
            username: userName || 'N/A',
            subject: selectedSheet || 'N/A',
            examType: examType || 'N/A',
            visits: subjectVisitCount || 0
        };
        
        const resultsData = {
            correct: score,
            wrong: questions.length - score,
            percentage: Math.round((score / questions.length) * 100),
            questions: questions.map((question, index) => ({
                question: question.question,
                userAnswer: userAnswers[index] || 'Ma jawaabin',
                correctAnswer: question.correctAnswer,
                isCorrect: userAnswers[index] === question.correctAnswer
            }))
        };
        
        // Generate PDF
        const doc = generateProfessionalPDF(userData, questions, resultsData);
        
        // Create filename
        const timestamp = new Date().toISOString().slice(0, 10);
        const filename = `IMTIXAAN_${userData.username}_${userData.subject}_${timestamp}.pdf`;
        
        if (isAutoDownload) {
            doc.save(filename);
        } else {
            // Create blob URL for preview
            const pdfBlob = doc.output('blob');
            const blobUrl = URL.createObjectURL(pdfBlob);
            
            // Clean up previous blob URL
            if (currentPdfBlobUrl) {
                URL.revokeObjectURL(currentPdfBlobUrl);
            }
            currentPdfBlobUrl = blobUrl;
            
            // Create download link
            const downloadLink = document.createElement('a');
            downloadLink.href = blobUrl;
            downloadLink.download = filename;
            downloadLink.textContent = `📄 Soo dejiso ${filename}`;
            downloadLink.className = 'btn btn-primary';
            downloadLink.style.marginTop = '10px';
            
            // Update download container
            const container = document.getElementById('pdf-download-link-container');
            if (container) {
                container.innerHTML = '';
                container.appendChild(downloadLink);
            }
            
            // Show success message
            const generateBtn = document.getElementById('generate-pdf-btn');
            if (generateBtn) {
                const originalText = generateBtn.innerHTML;
                generateBtn.innerHTML = '<i class="fas fa-check"></i> PDF la sameeyay!';
                generateBtn.style.backgroundColor = colors.correct;
                
                setTimeout(() => {
                    generateBtn.innerHTML = originalText;
                    generateBtn.style.backgroundColor = '';
                }, 3000);
            }
        }
        
        return doc;
        
    } catch (error) {
        console.error('PDF generation error:', error);
        alert('Khalad ayaa ka dhacay sameynta PDF-ka. Fadlan isku day mar kale.');
        return null;
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateProfessionalPDF, generateAndDownloadProfessionalPDF };
}

