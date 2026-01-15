let downloadMode = false;

// When user clicks Download Syllabus btn
document.querySelector(".openDownloadForm").addEventListener("click", () => {
    downloadMode = true;
    document.querySelector("input[name='source']").value = "Download Syllabus";
});

// When user clicks Book Call btn
document.querySelectorAll(".openBookCall").forEach(btn => {
    btn.addEventListener("click", () => {
        downloadMode = false;
        document.querySelector("input[name='source']").value = "Book a Call";
    });
});

// Submit form
document.getElementById("bookCallForm").addEventListener("submit", function(e) {
    e.preventDefault();

    bootstrap.Modal.getInstance(document.getElementById("bookCallModal")).hide();

    // success alert
    const alert = document.createElement("div");
    alert.className = "alert alert-success text-center";
    alert.style.position = "fixed";
    alert.style.top = "20px";
    alert.style.left = "50%";
    alert.style.transform = "translateX(-50%)";
    alert.style.zIndex = "9999";
    alert.innerHTML = "Your response has been submitted.<br>Our coordinator will connect with you shortly.";
    document.body.appendChild(alert);

    setTimeout(() => alert.remove(), 3500);

    // Download after success
    if (downloadMode) {
        setTimeout(() => {
            const link = document.createElement('a');
            link.href = './syllabus/UIUX-Design-Development.pdf';
            link.download = 'UIUX-Design-Development-Syllabus.pdf';
            link.click();
        }, 800);
    }

    downloadMode = false;
});
