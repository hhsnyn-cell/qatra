// التحقق من تسجيل الدخول
if (sessionStorage.getItem("isLoggedIn") !== "true") {
    window.location.replace("login.html");
}
const waterForm = document.getElementById("waterForm");
const pointName = document.getElementById("pointName");
const pointArea = document.getElementById("pointArea");
const pointTime = document.getElementById("pointTime");
const waterType = document.getElementById("waterType");
const pointStatus = document.getElementById("pointStatus");
const saveBtn = document.getElementById("saveBtn");
const pointsContainer = document.getElementById("pointsContainer");

const totalPoints = document.getElementById("totalPoints");
const availablePoints = document.getElementById("availablePoints");
const emptyPoints = document.getElementById("emptyPoints");

const logoutBtn = document.getElementById("logoutBtn");

let waterPoints =
    JSON.parse(localStorage.getItem("waterPoints")) || [];

let editIndex = -1;


// حفظ البيانات

function saveData() {

    localStorage.setItem(
        "waterPoints",
        JSON.stringify(waterPoints)
    );

}


// تحديث الإحصائيات

function updateStatistics() {

    totalPoints.textContent = waterPoints.length;

    availablePoints.textContent = waterPoints.filter(
        point => point.status === "available"
    ).length;

    emptyPoints.textContent = waterPoints.filter(
        point => point.status === "empty"
    ).length;

}


// عرض نقاط التوزيع

function displayPoints() {

    pointsContainer.innerHTML = "";

    if (waterPoints.length === 0) {

        pointsContainer.textContent =
            "لا توجد نقاط توزيع مضافة حالياً";

        updateStatistics();

        return;
    }

    waterPoints.forEach(function (point, index) {

        let statusText = "";

        if (point.status === "available") {

            statusText = "متوفرة";

        } else if (point.status === "soon") {

            statusText = "قريباً";

        } else if(point.status=="empty")

            statusText = "نفدت المياه";

         else {
            statusText="لن تأتي اليوم";

        }

        const card = document.createElement("div");

        card.className = "water-card";

        card.innerHTML = `
            <h3></h3>

            <p class="area"></p>

            <p class="time"></p>

            <p class="type"></p>

            <span class="status"></span>

            <div class="card-actions">

                <button type="button" class="edit-btn">
                    تعديل
                </button>

                <button type="button" class="delete-btn">
                    حذف
                </button>

            </div>
        `;

        card.querySelector("h3").textContent = point.name;

        card.querySelector(".area").textContent =
            "📍 المنطقة: " + point.area;

        card.querySelector(".time").textContent =
            "🕐 موعد التوزيع: " + point.time;

        card.querySelector(".type").textContent =
            "💧 نوع المياه: " + point.type;

        const status = card.querySelector(".status");

        status.textContent = statusText;
        status.classList.add(point.status);

        card.querySelector(".edit-btn").onclick = function () {
            editPoint(index);
        };

        card.querySelector(".delete-btn").onclick = function () {
            deletePoint(index);
        };

        pointsContainer.appendChild(card);

    });

    updateStatistics();

}


// إضافة وتعديل نقطة توزيع

waterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const point = {

        name: pointName.value.trim(),
        area: pointArea.value,
        time: pointTime.value,
        type: waterType.value,
        status: pointStatus.value

    };

    if (
        !point.name ||
        !point.area ||
        !point.time ||
        !point.type ||
        !point.status
    ) {

        alert("يرجى تعبئة جميع الحقول");

        return;
    }

    if (editIndex === -1) {

        waterPoints.push(point);

    } else {

        waterPoints[editIndex] = point;

        editIndex = -1;

        saveBtn.textContent = "إضافة نقطة توزيع";

    }

    saveData();

    displayPoints();

    waterForm.reset();

});


// تعديل نقطة توزيع

function editPoint(index) {

    const point = waterPoints[index];

    pointName.value = point.name;
    pointArea.value = point.area;
    pointTime.value = point.time;
    waterType.value = point.type;
    pointStatus.value = point.status;

    editIndex = index;

    saveBtn.textContent = "حفظ التعديلات";

    waterForm.scrollIntoView({

        behavior: "smooth"

    });

}


// حذف نقطة توزيع

function deletePoint(index) {

    if (confirm("هل أنت متأكد من حذف نقطة التوزيع؟")) {

        waterPoints.splice(index, 1);

        editIndex = -1;

        waterForm.reset();

        saveBtn.textContent = "إضافة نقطة توزيع";

        saveData();

        displayPoints();

    }

}


// تسجيل الخروج

logoutBtn.addEventListener("click", function () {

    sessionStorage.removeItem("isLoggedIn");

    window.location.replace("login.html");

});


// تشغيل الصفحة

displayPoints();