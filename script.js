const slider = document.getElementById("intensity");
const valueDisplay = document.getElementById("intensityBadge");

slider.oninput = () => {
    valueDisplay.innerText = slider.value;
};

function analyze() {

    const workout = document.getElementById("workout").value;
    const location = document.getElementById("location").value;
    const intensity = parseInt(slider.value);
    const text = document.getElementById("description").value.toLowerCase();

    let risk = "Low";
    let riskClass = "low";

    if (intensity >= 8) {
        risk = "High";
        riskClass = "high";
    } else if (intensity >= 5) {
        risk = "Medium";
        riskClass = "medium";
    }

    if ((location === "Knee" || location === "Ankle") && intensity > 5) {
        risk = "High";
        riskClass = "high";
    }

    if (location === "Back" && intensity > 6) {
        risk = "High";
        riskClass = "high";
    }

    let injury = "General fatigue";
    if (location === "Knee") injury = "Runner’s knee / ligament strain";
    if (location === "Ankle") injury = "Sprain";
    if (location === "Shoulder") injury = "Rotator cuff strain";
    if (location === "Back") injury = "Muscle strain";

    let cause = "General strain";
    if (text.includes("running")) cause = "Overuse";
    if (text.includes("jump") || text.includes("landing")) cause = "Impact stress";
    if (text.includes("twist") || text.includes("rolled")) cause = "Sprain";
    if (text.includes("lifting") || text.includes("gym")) cause = "Overload / poor form";

    let recovery = "";
    if (risk === "Low") {
        recovery = "Continue carefully, stretch, hydrate.";
    } else if (risk === "Medium") {
        recovery = "Reduce intensity, ice, rest.";
    } else {
        recovery = "STOP training. Apply PRICE protocol.";
    }

    const result = document.getElementById("result");
    result.classList.remove("hidden", "low", "medium", "high");
    result.classList.add(riskClass);

    // Update risk label with icon
    const riskIcon = document.getElementById("riskIcon");
    let icon = "";
    if (risk === "Low") icon = '<i class="fa-solid fa-check"></i>';
    else if (risk === "Medium") icon = '<i class="fa-solid fa-exclamation"></i>';
    else icon = '<i class="fa-solid fa-xmark"></i>';
    
    riskIcon.innerHTML = icon;

    document.getElementById("riskLevel").innerText = "Risk: " + risk;
    document.getElementById("injury").innerText = injury;
    document.getElementById("cause").innerText = cause + " (" + workout + ")";
    document.getElementById("recovery").innerText = recovery;

    // Scroll to result
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}