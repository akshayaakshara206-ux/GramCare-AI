 function checkSymptoms() {
    let symptom = document.getElementById("symptom").value.toLowerCase();

    if (symptom === "fever") {
        alert("Possible cause: Viral Fever.\nPlease drink plenty of water and consult a doctor if the fever continues.");
    } 
    else if (symptom === "cough") {
        alert("Possible cause: Common Cold.\nIf the cough lasts for several days or gets worse, consult a doctor.");
    } 
    else if (symptom === "headache") {
        alert("Possible cause: Stress or Migraine.\nTake adequate rest and stay hydrated.");
    } 
    else {
        alert("Please consult a doctor for a proper diagnosis.");
    }
} 
    
function medicineReminder() {
    let medicine = document.getElementById("medicine").value;
    let time = document.getElementById("time").value;

    if (medicine && time) {
        alert("✅ Reminder saved!\n\nMedicine: " + medicine + "\nTime: " + time);
    } else {
        alert("Please enter medicine name and time.");
    }
} 

function healthTips() {
    alert(
        "Daily Health Tips:\n\n" +
        "• Drink 2-3 liters of water 💧\n" +
        "• Eat healthy food 🥗\n" +
        "• Exercise 30 minutes 🚶\n" +
        "• Sleep 7-8 hours 😴"
    );
}