const showBtn = document.querySelector(".show-btn");
const waterSection = document.querySelector(".water-section");

const searchBtn = document.getElementById("searchBtn");
const areaSelect = document.getElementById("areaSelect");
const cardsContainer = document.getElementById("cardsContainer");
const noResults = document.getElementById("noResults");


// الانتقال إلى نقاط المياه

showBtn.addEventListener("click", function () {

    waterSection.scrollIntoView({
        behavior: "smooth"
    });

});


// عرض نقاط المياه

function displayWaterPoints() {

    const waterPoints =
        JSON.parse(localStorage.getItem("waterPoints")) || [];

    const selectedArea = areaSelect.value;
    const areaText =
        areaSelect.selectedOptions[0].textContent.trim();

    const selectedType =
        document.getElementById("typeSelect").value;

    const selectedStatus =
        document.getElementById("statusSelect").value;
    cardsContainer.innerHTML = "";
    let count = 0;

    waterPoints.forEach(function (point) {
        // فلترة حسب المنطقة
        if (
            selectedArea !== "all" &&
            selectedArea !== point.area &&
            areaText !== point.area
        ) {
            return;
        }

        // فلترة حسب نوع المياه
        if (
            selectedType !== "all" &&
            selectedType !== point.type
        ) {
            return;
        }

        // فلترة حسب حالة المياه
        if (
            selectedStatus !== "all" &&
            selectedStatus !== point.status
        ) {
            return;
        }

        const card = document.createElement("div");

        card.className = "water-card";

        let statusText = "";

        if (point.status === "available") {

            statusText = "متوفرة";

        } else if (point.status === "soon") {

            statusText = "قريباً";

        } else if (point.status === "empty") {

            statusText = "نفدت المياه";

        } else {

            statusText = "لن تأتي اليوم ";

        }

        card.innerHTML = `
            <h3></h3>

            <p class="area"></p>

            <p class="time"></p>

            <p class="type"></p>

            <span class="status"></span>
        `;

        card.querySelector("h3").textContent =
            point.name;

        card.querySelector(".area").textContent =
            "📍 المنطقة: " + point.area;

        card.querySelector(".time").textContent =
            "🕐 موعد التوزيع: " + point.time;

        card.querySelector(".type").textContent =
            "💧 نوع المياه: " + point.type;

        const status = card.querySelector(".status");

        status.textContent = statusText;

        status.classList.add(point.status);

        cardsContainer.appendChild(card);

        count++;

    });

    noResults.hidden = count !== 0;
    // عرض عدد نتائج البحث

    document.getElementById("resultsCount").textContent =
        "عدد نقاط التوزيع المطابقة: " + count;

}


// البحث حسب المنطقة

searchBtn.addEventListener("click", function () {

    displayWaterPoints();

});


// التحديث التلقائي عند تغيير البيانات

window.addEventListener("storage", function (event) {

    if (event.key === "waterPoints") {

        displayWaterPoints();

    }

});


// تحديث البيانات عند العودة للصفحة

window.addEventListener("pageshow", displayWaterPoints);


// تشغيل الصفحة

displayWaterPoints();
// إعادة تعيين فلاتر البحث

document.getElementById("resetBtn").addEventListener("click", function () {

    areaSelect.value = "all";

    document.getElementById("typeSelect").value = "all";

    document.getElementById("statusSelect").value = "all";

    displayWaterPoints();

});