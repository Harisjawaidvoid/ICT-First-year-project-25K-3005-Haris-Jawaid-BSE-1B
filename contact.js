const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    const firstName = document.querySelector("input[placeholder='First name']").value.trim();
    const lastName = document.querySelector("input[placeholder='Last name']").value.trim();
    const email = document.querySelector("input[placeholder='Your email']").value.trim();
    const phone = document.querySelector("input[placeholder='Phone number']").value.trim();
    const message = document.querySelector("textarea").value.trim();

    if (!firstName || !lastName || !email || !phone || !message) {
        alert("❗ Please fill in all fields.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("❗ Please enter a valid email address.");
        return;
    }

    if (!/^\d+$/.test(phone)) {
        alert("❗ Phone number should contain digits only.");
        return;
    }

    if (phone.length < 7) {
        alert("❗ Phone number is too short.");
        return;
    }

    alert("✅ Your message has been submitted successfully!");

    form.reset();
});
