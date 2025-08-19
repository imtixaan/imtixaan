// Enhanced Professional PDF Generator for IMTIXAANO F8
// Fixed version with proper icon encoding and text alternatives

function generateEnhancedProfessionalPDF(userData, quizData, resultsData) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4'
    });
    
    // Define enhanced colors and styling
    const colors = {
        primary: '#10B981',
        primaryDark: '#059669',
        primaryLight: '#D1FAE5',
        secondary: '#3B82F6',
        secondaryLight: '#DBEAFE',
        accent: '#F59E0B',
        accentLight: '#FEF3C7',
        dark: '#1F2937',
        medium: '#6B7280',
        light: '#F9FAFB',
        white: '#FFFFFF',
        correct: '#10B981',
        wrong: '#EF4444',
        border: '#E5E7EB'
    };
    
    const logoUrl = 'https://res.cloudinary.com/dsnlshm9k/image/upload/v1753346290/imt2_oxonpp.png';
    
    // Page dimensions and layout (A4 in points: 595.28 x 841.89)
    const pageWidth = 595.28;
    const pageHeight = 841.89;
    const margin = 40;
    const contentWidth = pageWidth - (2 * margin);
    const headerHeight = 70;
    const footerHeight = 40;
    const usableHeight = pageHeight - headerHeight - footerHeight - (2 * margin);
    
    let currentY = margin + headerHeight;
    let pageNumber = 1;
    
    // Helper functions for enhanced design
    function addGradientBackground(x, y, width, height, color1, color2) {
        const steps = 15;
        const stepHeight = height / steps;
        
        for (let i = 0; i < steps; i++) {
            const ratio = i / steps;
            const r1 = parseInt(color1.slice(1, 3), 16);
            const g1 = parseInt(color1.slice(3, 5), 16);
            const b1 = parseInt(color1.slice(5, 7), 16);
            const r2 = parseInt(color2.slice(1, 3), 16);
            const g2 = parseInt(color2.slice(3, 5), 16);
            const b2 = parseInt(color2.slice(5, 7), 16);
            
            const r = Math.round(r1 + (r2 - r1) * ratio);
            const g = Math.round(g1 + (g2 - g1) * ratio);
            const b = Math.round(b1 + (b2 - b1) * ratio);
            
            doc.setFillColor(r, g, b);
            doc.rect(x, y + i * stepHeight, width, stepHeight, 'F');
        }
    }
    
    function addShadowBox(x, y, width, height, radius = 4, shadowOffset = 2) {
        // Shadow
        doc.setFillColor(200, 200, 200);
        doc.roundedRect(x + shadowOffset, y + shadowOffset, width, height, radius, radius, 'F');
        
        // Main box
        doc.setFillColor(255, 255, 255);
        doc.roundedRect(x, y, width, height, radius, radius, 'F');
        
        // Border
        doc.setDrawColor(229, 231, 235);
        doc.setLineWidth(0.5);
        doc.roundedRect(x, y, width, height, radius, radius, 'S');
    }
    
    function checkPageBreak(requiredHeight) {
        if (currentY + requiredHeight > pageHeight - footerHeight - margin) {
            addEnhancedFooter();
            doc.addPage();
            pageNumber++;
            addEnhancedHeader();
            currentY = margin + headerHeight + 20;
            return true;
        }
        return false;
    }
    
    function addEnhancedHeader() {
        // Header gradient background
        addGradientBackground(0, 0, pageWidth, headerHeight, colors.primary, colors.primaryDark);
        
        // Logo
        try {
            doc.addImage(logoUrl, 'PNG', margin, 15, 40, 40);
        } catch (e) {
            // Fallback if logo fails to load
            doc.setFillColor(255, 255, 255);
            doc.circle(margin + 20, 35, 20, 'F');
            doc.setTextColor(colors.primary);
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('F8', margin + 20, 40, { align: 'center' });
        }
        
        // Main title - REMOVED PROBLEMATIC ICON
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.text('IMTIXAAN SHAHAADI', margin + 60, 30);
        
        // Subtitle
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text('NATIIJADA RASMIGA EE IMTIXAANKA', margin + 60, 50);
        
        // Date and time
        const now = new Date();
        const dateStr = now.toLocaleDateString('so-SO');
        const timeStr = now.toLocaleTimeString('so-SO');
        doc.setFontSize(10);
        doc.text(`${dateStr} - ${timeStr}`, pageWidth - margin, 35, { align: 'right' });
    }
    
    function addEnhancedFooter() {
        const footerY = pageHeight - footerHeight;
        
        // Footer background
        doc.setFillColor(249, 250, 251);
        doc.rect(0, footerY, pageWidth, footerHeight, 'F');
        
        // Footer border
        doc.setDrawColor(229, 231, 235);
        doc.setLineWidth(0.5);
        doc.line(margin, footerY, pageWidth - margin, footerY);
        
        // Footer content
        doc.setTextColor(107, 114, 128);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        
        doc.text('IMTIXAAN SHAHAADI FASLKA 8', margin, footerY + 20);
        doc.text('WAXAA SOO SAARAY CABDALLA A. SHARIIF', pageWidth/2, footerY + 20, { align: 'center' });
        
        doc.setFont('helvetica', 'bold');
        doc.text(`Bog ${pageNumber}`, pageWidth - margin, footerY + 20, { align: 'right' });
    }
    
    function addEnhancedUserInfoSection() {
        const sectionHeight = 100;
        checkPageBreak(sectionHeight);
        
        // Section title - REPLACED ICON WITH TEXT
        doc.setTextColor(31, 41, 55);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('MACLUUMAADKA XOGTA IMTIXANKAAGA', margin, currentY);
        currentY += 25;
        
        // Main info box
        const boxHeight = 75;
        addShadowBox(margin, currentY, contentWidth, boxHeight, 6, 2);
        
        // Info box header
        doc.setFillColor(209, 250, 229);
        doc.roundedRect(margin, currentY, contentWidth, 25, 6, 6, 'F');
        doc.rect(margin, currentY + 19, contentWidth, 6, 'F');
        
        doc.setTextColor(5, 150, 105);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('FAAHFAAHIN GUUD', margin + 15, currentY + 17);
        
        // Info content with precise positioning
        const infoStartY = currentY + 40;
        doc.setTextColor(31, 41, 55);
        doc.setFontSize(10);
        
        // Left column labels
        doc.setFont('helvetica', 'bold');
        doc.text('Magaca :', margin + 15, infoStartY);
        doc.text('Maadada:', margin + 15, infoStartY + 15);
        doc.text('Imtixaanka:', margin + 15, infoStartY + 30);
        
        // Left column values
        doc.setFont('helvetica', 'normal');
        doc.text(userData.username || 'N/A', margin + 120, infoStartY);
        doc.text(userData.subject || 'N/A', margin + 120, infoStartY + 15);
        doc.text(userData.examType || 'N/A', margin + 120, infoStartY + 30);
        
        // Right column labels (with prominent visitor count)
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(59, 130, 246); // Blue highlight for visits
        doc.text('La booqday:(Maadadan):', margin + 280, infoStartY);
        
        doc.setFontSize(10);
        doc.setTextColor(31, 41, 55);
        doc.text('Taariikhda:', margin + 280, infoStartY + 15);
        doc.text('Waqtiga:', margin + 280, infoStartY + 30);
        
        // Right column values
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(11);
        doc.setTextColor(59, 130, 246);
        doc.text(`${userData.visits || 0} jeer`, margin + 420, infoStartY);
        
        doc.setFontSize(10);
        doc.setTextColor(31, 41, 55);
        doc.text(new Date().toLocaleDateString('so-SO'), margin + 420, infoStartY + 15);
        doc.text(new Date().toLocaleTimeString('so-SO'), margin + 420, infoStartY + 30);
        
        currentY += boxHeight + 20;
    }
    
    function addEnhancedScoreBoxes() {
        const sectionHeight = 120;
        checkPageBreak(sectionHeight);
        
        // Section title - REPLACED ICON WITH TEXT
        doc.setTextColor(31, 41, 55);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('NATIIJADA GUUD', margin, currentY);
        currentY += 25;
        
        const boxWidth = (contentWidth - 40) / 3;
        const boxHeight = 80;
        const boxSpacing = 20;
        
        // Correct answers box
        const correctX = margin;
        addShadowBox(correctX, currentY, boxWidth, boxHeight, 8, 2);
        addGradientBackground(correctX, currentY, boxWidth, 25, colors.correct, colors.primaryDark);
        
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('SAX', correctX + boxWidth/2, currentY + 17, { align: 'center' });
        
        doc.setTextColor(16, 185, 129);
        doc.setFontSize(32);
        doc.setFont('helvetica', 'bold');
        doc.text(resultsData.correct.toString(), correctX + boxWidth/2, currentY + 50, { align: 'center' });
        
        doc.setTextColor(107, 114, 128);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.text('Jawaabaha Saxda ah', correctX + boxWidth/2, currentY + 65, { align: 'center' });
        
        // Wrong answers box
        const wrongX = margin + boxWidth + boxSpacing;
        addShadowBox(wrongX, currentY, boxWidth, boxHeight, 8, 2);
        addGradientBackground(wrongX, currentY, boxWidth, 25, colors.wrong, '#DC2626');
        
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('QALAD', wrongX + boxWidth/2, currentY + 17, { align: 'center' });
        
        doc.setTextColor(239, 68, 68);
        doc.setFontSize(32);
        doc.setFont('helvetica', 'bold');
        doc.text(resultsData.wrong.toString(), wrongX + boxWidth/2, currentY + 50, { align: 'center' });
        
        doc.setTextColor(107, 114, 128);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.text('Jawaabaha Qaldan', wrongX + boxWidth/2, currentY + 65, { align: 'center' });
        
        // Percentage box
        const percentX = margin + 2 * (boxWidth + boxSpacing);
        addShadowBox(percentX, currentY, boxWidth, boxHeight, 8, 2);
        addGradientBackground(percentX, currentY, boxWidth, 25, colors.accent, '#D97706');
        
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('BOQOLKIIBA', percentX + boxWidth/2, currentY + 17, { align: 'center' });
        
        doc.setTextColor(245, 158, 11);
        doc.setFontSize(28);
        doc.setFont('helvetica', 'bold');
        doc.text(`${resultsData.percentage}%`, percentX + boxWidth/2, currentY + 50, { align: 'center' });
        
        doc.setTextColor(107, 114, 128);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.text('Guud Ahaan', percentX + boxWidth/2, currentY + 65, { align: 'center' });
        
        currentY += boxHeight + 20;
    }
    
    function addEnhancedSummarySection() {
        const sectionHeight = 80;
        checkPageBreak(sectionHeight);
        
        // Summary box
        addShadowBox(margin, currentY, contentWidth, 60, 8, 2);
        addGradientBackground(margin, currentY, contentWidth, 25, colors.secondaryLight, colors.secondary);
        
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('SOOKOOBID', margin + 15, currentY + 17);
        
        // Summary content
        doc.setTextColor(31, 41, 55);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        
        const totalQuestions = resultsData.questions.length;
        const correctAnswers = resultsData.correct;
        const wrongAnswers = resultsData.wrong;
        const percentage = resultsData.percentage;
        
        const summaryText = `Su'aalaha: ${totalQuestions} • Saxda ah: ${correctAnswers} • Qaladka ah: ${wrongAnswers} • Guud ahaan: ${percentage}%`;
        doc.text(summaryText, margin + 15, currentY + 40);
        
        // Performance indicator - REPLACED ICONS WITH TEXT
        let performanceText = '';
        let performanceColor = [107, 114, 128];
        
        if (percentage >= 90) {
            performanceText = 'AAD U FIICAN';
            performanceColor = [16, 185, 129];
        } else if (percentage >= 75) {
            performanceText = 'FIICAN';
            performanceColor = [16, 185, 129];
        } else if (percentage >= 60) {
            performanceText = 'DHAXDHAXAAD';
            performanceColor = [245, 158, 11];
        } else {
            performanceText = 'LIITA';
            performanceColor = [239, 68, 68];
        }
        
        doc.setTextColor(performanceColor[0], performanceColor[1], performanceColor[2]);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.text(performanceText, pageWidth - margin - 15, currentY + 40, { align: 'right' });
        
        currentY += 80;
    }
    
    function addEnhancedResultsTable() {
        const sectionHeight = 50;
        checkPageBreak(sectionHeight);
        
        // Section title - REPLACED ICON WITH TEXT
        doc.setTextColor(31, 41, 55);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('FAAHFAAHINTA SU\'AALAHA', margin, currentY);
        currentY += 25;
        
        const tableHeaderHeight = 30;
        const rowHeight = 22;
        
        // Calculate how many rows can fit on current page
        const availableHeight = pageHeight - footerHeight - margin - currentY;
        const maxRowsPerPage = Math.floor((availableHeight - tableHeaderHeight) / rowHeight);
        
        function drawTableHeader() {
            // Table header
            addGradientBackground(margin, currentY, contentWidth, tableHeaderHeight, colors.secondary, colors.primaryDark);
            
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(11);
            doc.setFont('helvetica', 'bold');
            
            const colWidths = [50, 150, 150, 80];
            let xPos = margin + 10;
            
            doc.text('#', xPos, currentY + 20);
            xPos += colWidths[0];
            doc.text('Jawaabtaada', xPos, currentY + 20);
            xPos += colWidths[1];
            doc.text('Jawaabta Saxda ah', xPos, currentY + 20);
            xPos += colWidths[2];
            doc.text('Xaalad', xPos, currentY + 20);
            
            currentY += tableHeaderHeight;
        }
        
        // Draw initial table header
        drawTableHeader();
        
        // Table rows
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        
        let rowsDrawn = 0;
        
        resultsData.questions.forEach((question, index) => {
            // Check if we need a new page
            if (rowsDrawn >= maxRowsPerPage) {
                addEnhancedFooter();
                doc.addPage();
                pageNumber++;
                addEnhancedHeader();
                currentY = margin + headerHeight + 20;
                drawTableHeader();
                rowsDrawn = 0;
            }
            
            // Alternate row colors
            if (index % 2 === 0) {
                doc.setFillColor(249, 250, 251);
            } else {
                doc.setFillColor(255, 255, 255);
            }
            doc.rect(margin, currentY, contentWidth, rowHeight, 'F');
            
            // Row border
            doc.setDrawColor(229, 231, 235);
            doc.setLineWidth(0.2);
            doc.line(margin, currentY + rowHeight, pageWidth - margin, currentY + rowHeight);
            
            // Row content
            doc.setTextColor(31, 41, 55);
            const colWidths = [50, 150, 150, 80];
            let xPos = margin + 10;
            
            // Question number
            doc.setFont('helvetica', 'bold');
            doc.text(`${index + 1}`, xPos, currentY + 14);
            xPos += colWidths[0];
            
            // User answer
            doc.setFont('helvetica', 'normal');
            const userAnswer = question.userAnswer || 'Ma jawaabin';
            const truncatedUserAnswer = userAnswer.length > 30 ? userAnswer.substring(0, 30) + '...' : userAnswer;
            doc.text(truncatedUserAnswer, xPos, currentY + 14);
            xPos += colWidths[1];
            
            // Correct answer
            const correctAnswer = question.correctAnswer.length > 30 ? question.correctAnswer.substring(0, 30) + '...' : question.correctAnswer;
            doc.text(correctAnswer, xPos, currentY + 14);
            xPos += colWidths[2];
            
            // Status badge - REPLACED ICONS WITH TEXT
            const isCorrect = question.isCorrect;
            const badgeWidth = 60;
            const badgeHeight = 14;
            const badgeX = xPos + 10;
            const badgeY = currentY + 4;
            
            if (isCorrect) {
                doc.setFillColor(209, 250, 229);
                doc.setTextColor(5, 150, 105);
            } else {
                doc.setFillColor(254, 242, 242);
                doc.setTextColor(239, 68, 68);
            }
            
            doc.roundedRect(badgeX, badgeY, badgeWidth, badgeHeight, 3, 3, 'F');
            
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(8);
            doc.text(isCorrect ? 'SAX' : 'QALAD', badgeX + badgeWidth/2, badgeY + 9, { align: 'center' });
            
            currentY += rowHeight;
            rowsDrawn++;
        });
        
        currentY += 20;
    }
    
    // Generate the enhanced PDF
    addEnhancedHeader();
    addEnhancedUserInfoSection();
    addEnhancedScoreBoxes();
    addEnhancedSummarySection();
    addEnhancedResultsTable();
    addEnhancedFooter();
    
    return doc;
}

// Enhanced integration function
function generateAndDownloadEnhancedPDF(isAutoDownload = false) {
    try {
        // Show loading state
        const generateBtn = document.getElementById('generate-pdf-btn');
        if (generateBtn) {
            generateBtn.innerHTML = '<div class="loading-spinner"></div> Sameynaya PDF...';
            generateBtn.disabled = true;
        }
        
        // Collect enhanced data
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
        
        // Generate enhanced PDF
        const doc = generateEnhancedProfessionalPDF(userData, questions, resultsData);
        
        // Create enhanced filename
        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
        const filename = `IMTIXAAN_${userData.username}_${userData.subject}_${timestamp}.pdf`;
        
        setTimeout(() => {
            if (isAutoDownload) {
                doc.save(filename);
            } else {
                // Create blob URL for preview
                const pdfBlob = doc.output('blob');
                const blobUrl = URL.createObjectURL(pdfBlob);
                
                // Clean up previous blob URL
                if (window.currentPdfBlobUrl) {
                    URL.revokeObjectURL(window.currentPdfBlobUrl);
                }
                window.currentPdfBlobUrl = blobUrl;
                
                // Create enhanced download link
                const downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = filename;
                downloadLink.className = 'enhanced-download-link';
                downloadLink.style.cssText = `
                    margin-top: 15px;
                    padding: 12px 24px;
                    background: linear-gradient(135deg, #10B981, #059669);
                    color: white;
                    text-decoration: none;
                    border-radius: 8px;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
                    transition: all 0.3s ease;
                    font-weight: 600;
                `;
                downloadLink.innerHTML = `<i class="fas fa-download"></i> Soo dejiso PDF (${filename})`;
                
                // Add hover effect
                downloadLink.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-2px)';
                    this.style.boxShadow = '0 6px 16px rgba(16, 185, 129, 0.4)';
                });
                
                downloadLink.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                    this.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
                });
                
                // Update download container
                const container = document.getElementById('pdf-download-link-container');
                if (container) {
                    container.innerHTML = '';
                    container.appendChild(downloadLink);
                }
            }
            
            // Reset button state
            if (generateBtn) {
                generateBtn.innerHTML = '<i class="fas fa-check-circle"></i> PDF la sameeyay!';
                generateBtn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
                generateBtn.disabled = false;
                
                setTimeout(() => {
                    generateBtn.innerHTML = '<i class="fas fa-file-pdf"></i> Diyaari PDF';
                    generateBtn.style.background = '';
                }, 3000);
            }
        }, 500);
        
        return doc;
        
    } catch (error) {
        console.error('Enhanced PDF generation error:', error);
        
        // Reset button on error
        const generateBtn = document.getElementById('generate-pdf-btn');
        if (generateBtn) {
            generateBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Khalad ayaa dhacay';
            generateBtn.style.background = '#EF4444';
            generateBtn.disabled = false;
            
            setTimeout(() => {
                generateBtn.innerHTML = '<i class="fas fa-file-pdf"></i> Samee PDF Qurux badan';
                generateBtn.style.background = '';
            }, 3000);
        }
        
        alert('Khalad ayaa ka dhacay sameynta PDF-ka. Fadlan isku day mar kale.');
        return null;
    }
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        generateEnhancedProfessionalPDF, 
        generateAndDownloadEnhancedPDF 
    };
}

