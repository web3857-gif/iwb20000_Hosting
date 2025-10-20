let appsData = [
    {
        name: "AI Writer",
        company: "OpenAI",
        website: "https://openai.com",
        isFree: "Free",
        domain: "Education",
        description: "A tool for generating human-like text based on input prompts.",
        logo: "logo.png",
        audio: "seed_audio.mp3",
        video: "seed_video.mp4"
    },
    {
        name: "VisionAI",
        company: "Google",
        website: "https://ai.google",
        isFree: "Paid",
        domain: "Robotics",
        description: "A computer vision service for analyzing images and videos.",
        logo: "logo.png",
        audio: "vision_audio.mp3",
        video: "vision_video.mp4"
    },
    {
        name: "HealthAI",
        company: "HealthTech",
        website: "https://healthtech.ai",
        isFree: "Free",
        domain: "Healthcare",
        description: "AI-powered diagnostics and health monitoring tools.",
        logo: "health_logo.png",
        audio: "health_audio.mp3",
        video: "health_video.mp4"
    },
    {
        name: "EcomAI",
        company: "ShopSmart",
        website: "https://shopsmart.com",
        isFree: "Paid",
        domain: "E-Commerce",
        description: "AI tools for personalized shopping experiences.",
        logo: "ecom_logo.png",
        audio: "ecom_audio.mp3",
        video: "ecom_video.mp4"
    },
    {
        name: "TranslateAI",
        company: "LinguaTech",
        website: "https://linguatech.ai",
        isFree: "Free",
        domain: "Language",
        description: "Real-time language translation and text-to-speech services.",
        logo: "translate_logo.png",
        audio: "translate_audio.mp3",
        video: "translate_video.mp4"
    }
];

function renderApps() {
    const tbody = document.querySelector("#appsContainer tbody");

    if (!tbody) {
        console.warn("The appsContainer or its tbody element is not found in the DOM.");
        return;
    }

    tbody.innerHTML = ""; // مسح المحتوى الحالي

    appsData.forEach((app, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${app.name}</td>
            <td>${app.company}</td>
            <td><a href="${app.website}" target="_blank">Visit</a></td>
            <td>${app.isFree}</td>
            <td>${app.domain}</td>
            <td><button class="details-btn" data-index="${index}">Show Details</button></td>
        `;

        tbody.appendChild(row);
    });

    // إضافة مستمعي الأحداث لأزرار التفاصيل
    document.querySelectorAll(".details-btn").forEach(button => {
        button.addEventListener("click", (e) => {
            const index = e.target.getAttribute("data-index");
            toggleDetails(index);
        });
    });
}

function toggleDetails(index) {
    const app = appsData[index];
    const existingRow = document.getElementById("details" + index);

    if (existingRow) {
        // إذا كان الصف موجودًا، قم بتبديل العرض
        existingRow.remove();
    } else {
        // إنشاء صف جديد للتفاصيل
        const newRow = document.createElement("tr");
        newRow.id = "details" + index;
        newRow.innerHTML = `
            <td colspan="6">
                <div style="padding: 10px; background-color: #f9f9f9; border: 1px solid #ddd;">
                    <p><strong>الوصف:</strong> ${app.description}</p>
                    <img src="${app.logo}" alt="${app.name} logo" width="100">
                    <audio controls src="${app.audio}"></audio>
                    <video controls width="200">
                        <source src="${app.video}" type="video/mp4">
                    </video>
                </div>
            </td>
        `;

        // إدراج الصف الجديد مباشرةً بعد الصف الحالي
        const currentRow = document.querySelector(`#appsContainer tbody tr:nth-child(${parseInt(index) + 1})`);
        currentRow.parentNode.insertBefore(newRow, currentRow.nextSibling);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // تحميل البيانات من التخزين المحلي إذا كانت موجودة
    const storedApps = localStorage.getItem("appsData");
    if (storedApps) {
        appsData = JSON.parse(storedApps);
    }

    renderApps();

    let form = document.getElementById("appForm");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            // جمع بيانات النموذج
            let name = document.getElementById("appName").value;
            let company = document.getElementById("company").value;
            let website = document.getElementById("website").value;
            let isFree = document.getElementById("isFree").value;
            let domain = document.getElementById("domain").value;
            let description = document.getElementById("description").value;

            // إنشاء سجل جديد
            const newApp = {
                name: name,
                company: company,
                website: website,
                isFree: isFree,
                domain: domain,
                description: description,
                logo: "logo.png", // يمكن تحسينه لاحقًا لقبول ملفات مرفوعة
                audio: "seed_audio.mp3",
                video: "seed_video.mp4"
            };

            // إضافة السجل الجديد إلى البيانات
            appsData.push(newApp);

            // حفظ البيانات في التخزين المحلي
            localStorage.setItem("appsData", JSON.stringify(appsData));

            // الانتقال إلى صفحة التطبيقات
            window.location.href = "apps.html";
        });
    }
});
