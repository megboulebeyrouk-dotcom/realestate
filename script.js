// بيانات العقارات الفاخرة باللغتين
const propertiesData = {
    ar: [
        { id: 1, title: "فيلا رويال الملكية مع مسبح خاص", type: "villa", price: "4,500,000 ر.س", tag: "فيلا حصرية", link: "property-details.html" },
        { id: 2, title: "شقة بنتهاوس مودرن بإطلالة بانورامية", type: "apartment", price: "1,850,000 ر.س", tag: "شقة فاخرة", link: "property-details.html" },
        { id: 3, title: "فيلا الكوليزيوم بتصميم معماري إيطالي", type: "villa", price: "6,200,000 ر.س", tag: "فيلا حصرية", link: "property-details.html" }
    ],
    en: [
        { id: 1, title: "Royal Villa with Private Infinite Pool", type: "villa", price: "4,500,000 SAR", tag: "Exclusive Villa", link: "property-details.html" },
        { id: 2, title: "Modern Penthouse with Panoramic View", type: "apartment", price: "1,850,000 SAR", tag: "Luxury Apartment", link: "property-details.html" },
        { id: 3, title: "The Coliseum Villa with Italian Design", type: "villa", price: "6,200,000 SAR", tag: "Exclusive Villa", link: "property-details.html" }
    ]
};

// النصوص الثابتة للواجهات وصفحة التفاصيل حسب اللغة المعروضة
const uiTexts = {
    ar: {
        title: "عقارات استثنائية لحياة فاخرة",
        sub: "نقدم لك أرقى الفيلات والتصاميم المعمارية الحديثة",
        filterBtn: "تصفية العقارات",
        viewMore: "عرض التفاصيل الفاخرة ←",
        empty: "لا توجد نتائج مطابقة لبحثك.",
        detTitle: "فيلا رويال الملكية مع مسبح خاص",
        specTitle: "المواصفات والمميزات:",
        lblArea: "المساحة:",
        lblSuites: "الأجنحة:",
        lblFacilities: "المرافق:",
        lblLocation: "الموقع:",
        detTag: "عرض حصري",
        priceTitle: "4,500,000 ر.س",
        detDesc: "تم تصميم هذه الفيلا الاستثنائية لتوفر أعلى مستويات الرفاهية والخصوصية، مع واجهات زجاجية ممتدة تسمح بدخول الإضاءة الطبيعية وإطلالات ساحرة على المسبح والحدائق المحيطة.",
        chatBtn: "تواصل مع مستشارنا العقاري"
    },
    en: {
        title: "Exceptional Properties for Luxury Living",
        sub: "We offer you the finest villas and modern architectural designs",
        filterBtn: "Filter Properties",
        viewMore: "View Luxury Details ←",
        empty: "No matching properties found.",
        detTitle: "Royal Villa with Private Infinite Pool",
        specTitle: "Specifications & Features:",
        lblArea: "Area:",
        lblSuites: "Suites:",
        lblFacilities: "Facilities:",
        lblLocation: "Location:",
        detTag: "Exclusive Offer",
        priceTitle: "4,500,000 SAR",
        detDesc: "This exceptional villa is designed to provide the highest levels of luxury and privacy, featuring expansive glass facades that invite natural light and stunning views of the pool and surrounding gardens.",
        chatBtn: "Contact Our Real Estate Consultant"
    }
};

let currentLang = "ar";

function displayProperties(data) {
    const grid = document.getElementById("propertiesGrid");
    if (!grid) return; // للتأكد أن الكود لا يتوقف إذا كنا في صفحة التفاصيل
    grid.innerHTML = "";

    if (data.length === 0) {
        grid.innerHTML = `<p style="text-align:center; width:100%; color:#c5a880;">${uiTexts[currentLang].empty}</p>`;
        return;
    }

    data.forEach(item => {
        const card = `
            <div class="property-card" style="cursor: pointer;">
                <div class="property-info">
                    <span class="property-tag">${item.tag}</span>
                    <h3>${item.title}</h3>
                    <p class="property-price">${item.price}</p>
                    <a href="${item.link}" class="whatsapp-btn">${uiTexts[currentLang].viewMore}</a>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

function filterProperties() {
    const filterEl = document.getElementById("typeFilter");
    if (!filterEl) return;
    const selectedType = filterEl.value;
    const allItems = propertiesData[currentLang];
    
    if (selectedType === "all") {
        displayProperties(allItems);
    } else {
        const filtered = allItems.filter(p => p.type === selectedType);
        displayProperties(filtered);
    }
}

// دالة تحويل اللغة وتحديث نصوص صفحة التفاصيل أيضاً تلقائياً
function toggleLanguage() {
    currentLang = currentLang === "ar" ? "en" : "ar";
    
    const htmlTag = document.getElementById("mainHtml");
    if (currentLang === "en") {
        htmlTag.setAttribute("dir", "ltr");
        htmlTag.setAttribute("lang", "en");
        document.getElementById("langBtn").innerText = "العربية";
    } else {
        htmlTag.setAttribute("dir", "rtl");
        htmlTag.setAttribute("lang", "ar");
        document.getElementById("langBtn").innerText = "English";
    }

    // تحديث نصوص الصفحة الرئيسية إن وجدت
    if (document.getElementById("heroTitle")) document.getElementById("heroTitle").innerText = uiTexts[currentLang].title;
    if (document.getElementById("heroSub")) document.getElementById("heroSub").innerText = uiTexts[currentLang].sub;
    if (document.getElementById("filterBtn")) document.getElementById("filterBtn").innerText = uiTexts[currentLang].filterBtn;

    // تحديث نصوص صفحة التفاصيل الفخمة إن وجدت
    if (document.getElementById("detTitle")) document.getElementById("detTitle").innerText = uiTexts[currentLang].detTitle;
    if (document.getElementById("specTitle")) document.getElementById("specTitle").innerText = uiTexts[currentLang].specTitle;
    if (document.getElementById("detTag")) document.getElementById("detTag").innerText = uiTexts[currentLang].detTag;
    if (document.getElementById("priceTitle")) document.getElementById("priceTitle").innerText = uiTexts[currentLang].priceTitle;
    if (document.getElementById("detDesc")) document.getElementById("detDesc").innerText = uiTexts[currentLang].detDesc;
    if (document.getElementById("chatBtn")) document.getElementById("chatBtn").innerText = uiTexts[currentLang].chatBtn;

    filterProperties();
}

window.onload = function() {
    displayProperties(propertiesData[currentLang]);
};