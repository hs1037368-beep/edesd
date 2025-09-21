// AI Visual के लिए अपनी इमेज यहाँ डालें
const myVisualImages = [
    'image/gen1.jpg',
    'image/gen2.jpg',
    'image/gen3.jpg',
    'image/gen4.jpg',
    'image/gen5.jpg'
];

// AI Generative Video Section के लिए अपनी वीडियो फाइल्स यहाँ डालें
const myAiVideos = [
    'videos/explainer1.mp4',
    'videos/explainer2.mp4',
    'videos/explainer3.mp4',
    'videos/explainer4.mp4'
];

// ===== UTILITY & OTHER FUNCTIONS =====

function showSection(targetId) {
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    const target = document.querySelector(targetId);
    if (target) {
        target.classList.add('active');
    }
    if (targetId === '#dashboard') window.renderDashboard();
    if (targetId === '#calculator' && !window.locationDetected) window.autoDetectLocation();
}

function showMessage(message, type = '') {
    const box = document.getElementById('messageBox');
    box.textContent = message;
    box.className = 'message-box';
    if (type) {
        box.classList.add(type);
    }
    box.classList.add('show');
    setTimeout(() => {
        box.classList.remove('show');
    }, 4000);
}

function resetAll() {
    document.getElementById("bill").value = 2000;
    document.getElementById("budget").value = "";
    document.getElementById("roofArea").value = "";
    document.getElementById("addressInput").value = "";
    document.getElementById("results").style.display = "none";
    document.getElementById("subsidy-results").style.display = "none";
    document.getElementById("gamification-results").style.display = "none";
    document.getElementById("weather-info").style.display = "none";
    document.getElementById("emiChart").style.display = "none";
    document.getElementById("emi-title").style.display = "none";
    document.getElementById("aqi-container").style.display = "none";
    document.getElementById("pollutionChart").style.display = "none";
    document.getElementById("pollution-title").style.display = "none";
    if (window.chart) window.chart.destroy();
    if (window.pollutionChart) window.pollutionChart.destroy();
    window.drawnItems.clearLayers();
    showMessage("Form has been reset.", 'success');
}

function displayResults(data) {
    const resultsEl = document.getElementById("results");
    resultsEl.style.display = "grid";

    resultsEl.innerHTML = `
        <div class="result-stat-card">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" /></svg>
            <h3 data-lang-key="stat_size_value">${data.requiredKw} kW</h3>
            <p data-lang-key="stat_size">System Size</p>
        </div>
        <div class="result-stat-card">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 8.25H9m6 3H9m3 6l-3-3h1.5a3 3 0 100-6M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <h3 data-lang-key="stat_cost_value">₹${data.installCost.toLocaleString()}</h3>
            <p data-lang-key="stat_cost">Total Cost</p>
        </div>
        <div class="result-stat-card">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" /></svg>
            <h3 data-lang-key="stat_savings_value">₹${data.monthlySavings.toLocaleString()}</h3>
            <p data-lang-key="stat_savings">Monthly Savings</p>
        </div>
        <div class="result-stat-card">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
            <h3 data-lang-key="stat_payback_value">${data.payback} yrs</h3>
            <p data-lang-key="stat_payback">Payback</p>
        </div>
        <div class="result-stat-card">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>
            <h3 data-lang-key="stat_co2_value">${data.co2} t/yr</h3>
            <p data-lang-key="stat_co2">CO₂ Saved</p>
        </div>
        <div class="result-stat-card">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.182 8.682a4.5 4.5 0 01-6.364 0l-1.818-1.818a4.5 4.5 0 016.364 0l1.818 1.818zM15.182 8.682L19.364 12.864a4.5 4.5 0 010 6.364l-1.818 1.818a4.5 4.5 0 01-6.364 0l-4.182-4.182a4.5 4.5 0 010-6.364l6.364-6.364a4.5 4.5 0 016.364 0z" /></svg>
            <h3 data-lang-key="stat_trees_value">${data.trees}</h3>
            <p data-lang-key="stat_trees">Trees Equivalent</p>
        </div>
    `;
    
    const emiChartEl = document.getElementById("emiChart"), emiTitleEl = document.getElementById("emi-title");
    emiChartEl.style.display = 'block';
    emiTitleEl.style.display = 'block';

    const emi12 = (data.finalCostAfterSubsidy / 12).toFixed(0);
    const emi24 = (data.finalCostAfterSubsidy / 24).toFixed(0);
    const emi36 = (data.finalCostAfterSubsidy / 36).toFixed(0);

    if (window.chart) window.chart.destroy();
    window.chart = new Chart(emiChartEl.getContext("2d"), {
        type: "bar",
        data: {
            labels: ["12 EMI", "24 EMI", "36 EMI"],
            datasets: [{
                label: "Monthly Payment (₹)",
                data: [emi12, emi24, emi36],
                backgroundColor: ["#ff9d00", "#00c6ff", "#0072ff"]
            }]
        }
    });

    if (data.aqiData && data.aqiData.aqi) {
        window.displayPollutionChart(data.aqiData.aqi, data.co2);
    }
    
    window.changeLanguage(window.currentLanguage);
}

function displaySubsidyResults(subsidyInfo, totalCost, loanInfo) {
    const subsidyEl = document.getElementById("subsidy-results");
    subsidyEl.style.display = "block";
    
    if (!subsidyInfo.isEligible) {
        subsidyEl.innerHTML = `
            <div class="gamification-results-card" style="border-left: 4px solid #ff3860;">
                <h3 data-lang-key="subsidy_title">❌ Not Eligible for Subsidy</h3>
                <p data-lang-key="not_eligible_reason">Your electricity bill is very low, which suggests solar energy might not be the most economical option for you right now.</p>
            </div>
        `;
    } else {
        let loanDetails = '';
        if (loanInfo.bankName !== 'No Loan') {
            const monthlyEMI = loanInfo.monthlyEMI.toFixed(0);
            loanDetails = `<p data-lang-key="loan_emi">Your estimated <strong>${loanInfo.bankName}</strong> EMI is <strong>₹${monthlyEMI.toLocaleString()}/month</strong> for a period of ${loanInfo.loanTenure} years.</p>`;
        }
        
        subsidyEl.innerHTML = `
            <div class="gamification-results-card">
                <h3 data-lang-key="subsidy_title">💰 Your Subsidy Potential</h3>
                <p data-lang-key="subsidy_scheme">Based on your details, you may be eligible for the <strong>${subsidyInfo.schemeName}</strong>.</p>
                <p data-lang-key="subsidy_amount">Estimated Subsidy Amount: <strong>₹${subsidyInfo.subsidyAmount.toLocaleString()}</strong></p>
                <p data-lang-key="subsidy_cost_after">Cost after subsidy: <strong>₹${(totalCost - subsidyInfo.subsidyAmount).toLocaleString()}</strong></p>
                ${loanDetails}
                <p class="small-text" data-lang-key="subsidy_note">This is an estimate. Final amount may vary. Apply on the official government portal.</p>
            </div>
        `;
    }
    window.changeLanguage(window.currentLanguage);
}

function checkSubsidyEligibility(state, income, monthlyBill, systemSize, totalCost) {
    let subsidyAmount = 0;
    let schemeName = "No specific scheme found";
    let isEligible = false;

    if (monthlyBill >= 500) {
        isEligible = true;
    } else {
        return { isEligible: false, schemeName, subsidyAmount: 0 };
    }

    if (state === 'MP') {
        if (income <= 25000 && systemSize <= 3) {
            subsidyAmount = Math.min(60000, totalCost * 0.4);
            schemeName = "PM Surya Ghar (Madhya Pradesh)";
        } else if (systemSize > 3 && systemSize <= 10) {
            subsidyAmount = Math.min(78000, totalCost * 0.3);
            schemeName = "PM Surya Ghar (Madhya Pradesh)";
        }
    } else if (state === 'UP') {
        if (income <= 20000) {
            subsidyAmount = Math.min(50000, totalCost * 0.35);
            schemeName = "UP Solar Rooftop Subsidy Scheme";
        }
    } else if (state === 'GUJ') {
        if (systemSize <= 3) {
            subsidyAmount = Math.min(80000, totalCost * 0.5);
            schemeName = "Gujarat Solar Subsidy Scheme";
        }
    }
    
    return { isEligible, schemeName, subsidyAmount };
}

function getLoanInfo(bank, costAfterSubsidy) {
    if (bank === 'NONE') {
        return { bankName: 'No Loan', loanAmount: 0, loanTenure: 0, monthlyEMI: 0 };
    }

    let loanRate = 0;
    let loanTenure = 5;
    const loanAmount = costAfterSubsidy;

    if (bank === 'SBI') {
        loanRate = 8.5;
    } else if (bank === 'HDFC') {
        loanRate = 9.2;
    } else if (bank === 'PNB') {
        loanRate = 8.8;
    }

    const monthlyRate = loanRate / 12 / 100;
    const numberOfMonths = loanTenure * 12;
    const monthlyEMI = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths) / (Math.pow(1 + monthlyRate, numberOfMonths) - 1);
    
    return { bankName: bank, loanAmount, loanTenure, monthlyEMI };
}

function updateGamificationResults(data) {
    const annualKwh = data.requiredKw * 4.5 * 365;
    const roverDays = (annualKwh / 2.5).toFixed(0); 
    const issSeconds = ((data.requiredKw / 120) * 3600).toFixed(0); 
    const gamificationEl = document.getElementById("gamification-results");
    gamificationEl.style.display = "block";
    gamificationEl.innerHTML = `
        <div class="gamification-results-card">
            <h3 data-lang-key="gamify_title">🚀 Your Mission Impact</h3>
            <p data-lang-key="gamify_rover">Your annual energy could power NASA's <strong>Perseverance Rover on Mars for ${roverDays} days!</strong></p>
            <p data-lang-key="gamify_iss">It could also power the <strong>International Space Station for ${issSeconds} seconds!</strong></p>
            <button class="btn" style="width:auto; margin-top:15px;" onclick="showColonistModal()" data-lang-key="gamify_button">Activate Solar Colonist Mode</button>
        </div>`;
    window.changeLanguage(window.currentLanguage);
}

function showColonistModal() {
    if (!window.lastCalc) { window.showMessage('Please calculate your Earth-based system first!', 'error'); return; }
    const kw = parseFloat(window.lastCalc.requiredKw);
    document.getElementById('mars-kw').textContent = `${(kw * 2.3).toFixed(2)} kW`;
    document.getElementById('mars-battery').textContent = `${(kw * 10 * 5).toFixed(1)} kWh`;
    document.getElementById('moon-kw').textContent = `${(kw * 1.1).toFixed(2)} kW`;
    document.getElementById('moon-battery').textContent = `${(kw * 10 * 20).toFixed(1)} kWh`;
    document.getElementById('colonist-modal').style.display = 'flex';
}

function closeColonistModal() {
    document.getElementById('colonist-modal').style.display = 'none';
}

function updateCommunityData(data) {
    window.communityData.push(data);
    if (document.querySelector('#dashboard').classList.contains('active')) {
        window.renderDashboard();
    }
}

function renderDashboard() {
    let totalCo2 = 0, totalTrees = 0;
    window.communityData.forEach(item => {
        totalCo2 += item.co2;
        totalTrees += item.trees;
    });
    document.getElementById("totalCo2").textContent = `${totalCo2.toFixed(1)} t/yr`;
    document.getElementById("totalTrees").textContent = totalTrees;
    document.getElementById("totalUsers").textContent = window.communityData.length;
    if (window.communityData.length > 0) {
        const latest = window.communityData[window.communityData.length - 1];
        L.circleMarker([latest.lat, latest.lon], {
            radius: 8, fillColor: "#ff9d00", color: "#fff", weight: 1, opacity: 1, fillOpacity: 0.8
        }).addTo(window.communityMap);
    }
}

function displayAqiResults(aqiData) {
    const aqiContainer = document.getElementById('aqi-container');
    const aqiEl = document.getElementById('aqi-results');
    if (!aqiData || typeof aqiData.aqi === 'undefined') {
        aqiContainer.style.display = 'none';
        return;
    }
    let quality = '';
    let color = '';
    if (aqiData.aqi <= 50) {
        quality = 'Good'; color = '#23d160';
    } else if (aqiData.aqi <= 100) {
        quality = 'Moderate'; color = '#ff9d00';
    } else {
        quality = 'Unhealthy'; color = '#ff3860';
    }
    aqiEl.innerHTML = `
        <p style="margin-bottom: 0.5rem;"><strong>City:</strong> ${aqiData.city.split(',')[0]}</p>
        <h3 style="font-size: 2.5rem; color: ${color}; margin: 0.5rem 0;">${aqiData.aqi}</h3>
        <p style="color: ${color};"><strong>${quality}</strong></p>
    `;
    aqiContainer.style.display = 'block';
}

function displayPollutionChart(aqi, co2Saved) {
    const pollutionChartEl = document.getElementById("pollutionChart");
    const pollutionTitleEl = document.getElementById("pollution-title");
    pollutionChartEl.style.display = 'block';
    pollutionTitleEl.style.display = 'block';
    const aqiReduction = co2Saved * 5; 
    const newAqi = Math.max(0, (aqi - aqiReduction));
    if (window.pollutionChart) {
        window.pollutionChart.destroy();
    }
    window.pollutionChart = new Chart(pollutionChartEl.getContext("2d"), {
        type: "doughnut",
        data: {
            labels: ["Remaining AQI", "AQI Reduced by Solar"],
            datasets: [{
                label: "Air Quality Index (AQI)",
                data: [newAqi, aqiReduction],
                backgroundColor: ["#ff9d00", "#23d160"],
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'top' },
                title: { display: true, text: `Original AQI: ${aqi}` }
            }
        }
    });
}

const translations = {
    nav_home: { en: "Home", hi: "होम" },
    nav_dashboard: { en: "Mission Control", hi: "मिशन कंट्रोल" },
    nav_calculator: { en: "Calculator", hi: "कैलकुलेटर" },
    nav_chatbot: { en: "AI Chatbot", hi: "AI चैटबॉट" },
    nav_ai_explainer: { en: "Solar Analysis", hi: "सोलर विश्लेषण" },
    nav_ai_visual: { en: "Your Solar Vision", hi: "आपका सोलर विजन" },
    nav_ai_video: { en: "Installation Preview", hi: "इंस्टॉलेशन पूर्वावलोकन" },
    nav_help: { en: "Help", hi: "सहायता" },
    nav_contact: { en: "Contact", hi: "संपर्क" },
    login_welcome: { en: "Welcome! Please log in to continue.", hi: "स्वागत है! जारी रखने के लिए कृपया लॉग इन करें।" },
    login_btn: { en: "Login", hi: "लॉग इन करें" },
    home_title: { en: "Light up Your Future with Solar Energy!", hi: "सौर ऊर्जा से अपने भविष्य को रोशन करें!" },
    home_subtitle: { en: "Reduce your electricity bills, protect the environment, and move towards a self-reliant energy future. Our 'SOLAR FOR ALL' calculator and AI will guide you every step of the way.", hi: "अपने बिजली के बिल कम करें, पर्यावरण की रक्षा करें और आत्मनिर्भर ऊर्जा भविष्य की ओर बढ़ें। हमारा 'सोलर फॉर ऑल' कैलकुलेटर और AI हर कदम पर आपका मार्गदर्शन करेंगे।" },
};

function changeLanguage(lang) {
    window.currentLanguage = lang;
    document.querySelectorAll('[data-lang-key]').forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (translations[key] && translations[key][lang]) {
            let text = translations[key][lang];
            
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = text;
            } else {
                element.innerHTML = text;
            }
        }
    });
}

// Making functions globally accessible so they can be called from main.js
window.showSection = showSection;
window.showMessage = showMessage;
window.resetAll = resetAll;
window.displayResults = displayResults;
window.displaySubsidyResults = displaySubsidyResults;
window.checkSubsidyEligibility = checkSubsidyEligibility;
window.getLoanInfo = getLoanInfo;
window.updateGamificationResults = updateGamificationResults;
window.showColonistModal = showColonistModal;
window.closeColonistModal = closeColonistModal;
window.updateCommunityData = updateCommunityData;
window.renderDashboard = renderDashboard;
window.displayAqiResults = displayAqiResults;
window.displayPollutionChart = displayPollutionChart;
window.changeLanguage = changeLanguage;