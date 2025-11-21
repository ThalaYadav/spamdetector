 const fraudNumbers = [
        "9876543210",
        "9998887776",
        "9123456789"
    ];

    const spamKeywords = [
        "win",
        "won",
        "lottery",
        "free",
        "block your sim",
        "atm blocked",
        "account suspended",
        "click the link",
        "verify urgent",
        "kyc"
    ];

    function checkPhone() {
        const number = document.getElementById("phoneInput").value.trim();
        const result = document.getElementById("phoneResult");

        if (fraudNumbers.includes(number)) {
            result.innerHTML = "⚠️ This number is reported as FRAUD!";
            result.style.background = "#ffcccc";
        } else if (number.length >= 10) {
            result.innerHTML = "✅ This number seems safe (Not in fraud list)";
            result.style.background = "#d4ffd4";
        } else {
            result.innerHTML = "❗ Invalid number format";
            result.style.background = "#fff3cd";
        }
    }

    function checkMessage() {
        const message = document.getElementById("messageInput").value.toLowerCase();
        const result = document.getElementById("msgResult");

        let score = 0;
        spamKeywords.forEach(word => {
            if (message.includes(word)) score++;
        });

        if (score >= 3) {
            result.innerHTML = "🚨 HIGH RISK: This message is likely FRAUD.";
            result.style.background = "#ffb3b3";
        } else if (score === 1 || score === 2) {
            result.innerHTML = "⚠️ Could be spam. Be careful!";
            result.style.background = "#ffe8a1";
        } else {
            result.innerHTML = "✅ Looks safe. No spam patterns found.";
            result.style.background = "#d4ffd4";
        }
    }