
const form = document.getElementById("enquiryForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("successMessage").innerText =
        "Thank you! Your enquiry has been submitted successfully.";

    form.reset();

});

// Full Page Background Animation

function updateBackground() {

    const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    let progress = totalHeight > 0
        ? window.scrollY / totalHeight
        : 0;

    progress = Math.max(0, Math.min(1, progress));

    document.documentElement.style.setProperty(
        "--progress",
        progress
    );
}

window.addEventListener("scroll", updateBackground);

window.addEventListener("resize", updateBackground);

updateBackground();