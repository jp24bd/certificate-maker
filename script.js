window.jsPDF = window.jspdf.jsPDF;

document.getElementById('generate-pdf').addEventListener('click', function () {
    const certificate = document.getElementById('certificate');
    html2canvas(certificate, {
        scale: 2, // Higher scale for better quality
        useCORS: true // Enable CORS for images
    }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('l', 'mm', 'a4');
        const width = pdf.internal.pageSize.getWidth();
        const height = pdf.internal.pageSize.getHeight();
        pdf.addImage(imgData, 'PNG', 0, 0, width, height);
        pdf.save('certificate.pdf');
    });
});

document.getElementById('generate-jpeg').addEventListener('click', function () {
    const certificate = document.getElementById('certificate');
    html2canvas(certificate, {
        scale: 2, // Higher scale for better quality
        useCORS: true // Enable CORS for images
    }).then(canvas => {
        const imgData = canvas.toDataURL('image/jpeg', 1.0); // 1.0 for maximum quality
        const link = document.createElement('a');
        link.download = 'certificate.jpeg';
        link.href = imgData;
        link.click();
    });
});

document.getElementById('name').addEventListener('input', function() {
    document.getElementById('recipient-name').innerText = this.value;
});

document.getElementById('duration').addEventListener('input', function() {
    document.getElementById('duration-text').innerText = "Duration: " + this.value;
});