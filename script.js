const phone = "918122394305";

// Show options
document.getElementById("mainButton").addEventListener("click", function () {
    document.getElementById("popup").classList.toggle("hidden");
});

// Open WhatsApp
document.getElementById("whatsappButton").addEventListener("click", function () {
    window.open("https://wa.me/" + phone, "_blank");
});

// Copy number
document.getElementById("copyButton").addEventListener("click", async function () {

    try {
        await navigator.clipboard.writeText("+" + phone);

        document.getElementById("result").textContent =
            "Number copied successfully! ❤️";

    } catch (error) {

        document.getElementById("result").textContent =
            "Copy unavailable. Please try again.";
    }
});