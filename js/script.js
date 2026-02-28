// ==== Simulation score dynamique sur Dashboard ====
document.addEventListener('DOMContentLoaded', () => {
    const scoreElement = document.getElementById('score');
    if(scoreElement){
        let score = 0;
        const target = 72; // Score simulé
        const interval = setInterval(() => {
            if(score < target){
                score++;
                scoreElement.textContent = score + '%';
            } else {
                clearInterval(interval);
            }
        }, 20);
    }
});

// ==== Animation des boutons (optionnel) ====
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'scale(1.05)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'scale(1)';
    });
});




// ===== INSCRIPTION =====
// const registerForm = document.getElementById("registerForm");

// if (registerForm) {
//     registerForm.addEventListener("submit", function(e) {
//         e.preventDefault();

//         const name = document.getElementById("name").value;
//         const email = document.getElementById("email").value;
//         const password = document.getElementById("password").value;

//         // Vérifier si utilisateur existe déjà
//         if(localStorage.getItem("user")){
//             document.getElementById("message").textContent = 
//                 "Un utilisateur est déjà enregistré. Veuillez vous connecter.";
//             return;
//         }

//         const user = {
//             name: name,
//             email: email,
//             password: password
//         };

//         localStorage.setItem("user", JSON.stringify(user));
//         localStorage.setItem("loggedIn", "true");

//         alert("Inscription réussie !");
//         window.location.href = "login.html";
//     });
// }



// ===== PROTECTION PAGE =====
// if (window.location.pathname.includes("new-audit.html")) {
//     if(localStorage.getItem("loggedIn") !== "true"){
//         window.location.href = "login.html";
//     }
// }

// ===== DECONNEXION =====
const logoutBtn = document.getElementById("logoutBtn");
if(logoutBtn){
    logoutBtn.addEventListener("click", function(){
        localStorage.setItem("loggedIn", "false");
        window.location.href = "index.html";
    });
}

// ===== LANCER AUDIT =====
const startAuditBtn = document.getElementById("startAuditBtn");

if(startAuditBtn){

    startAuditBtn.addEventListener("click", function(){

        const url = document.getElementById("appUrl").value;

        if(!url){
            alert("Veuillez entrer une URL valide.");
            return;
        }

        document.getElementById("loading").classList.remove("d-none");

        // Simulation 3 secondes
        setTimeout(function(){

            const score = Math.floor(Math.random() * 41) + 60;
            const vulnerabilities = Math.floor(Math.random() * 10) + 1;
            const critical = Math.floor(Math.random() * 3);

            const today = new Date();
            const date = today.toLocaleDateString();

            const newAudit = {
                url: url,
                score: score,
                vulnerabilities: vulnerabilities,
                critical: critical,
                date: date
            };

            let audits = JSON.parse(localStorage.getItem("audits")) || [];
            audits.push(newAudit);

            localStorage.setItem("audits", JSON.stringify(audits));

            window.location.href = "dashboard.html";

        }, 3000);

    });
}


// ===== DASHBOARD DYNAMIQUE =====
// if (window.location.pathname.includes("dashboard.html")) {

//     if(localStorage.getItem("loggedIn") !== "true"){
//         window.location.href = "login.html";
//     }

//     let audits = JSON.parse(localStorage.getItem("audits")) || [];

//     if(audits.length > 0){

//         const lastAudit = audits[audits.length - 1];

//         document.getElementById("scoreDisplay").textContent = lastAudit.score + "%";
//         document.getElementById("vulnCount").textContent = lastAudit.vulnerabilities;
//         document.getElementById("criticalCount").textContent = lastAudit.critical;

//         const table = document.getElementById("vulnerabilityTable");

//         const vulnNames = [
//             "Injection SQL",
//             "Cross-Site Scripting (XSS)",
//             "Mauvaise configuration serveur",
//             "Mot de passe faible",
//             "Absence HTTPS"
//         ];

//         for(let i = 0; i < lastAudit.vulnerabilities; i++){

//             let level = "Moyen";
//             let levelClass = "text-warning";

//             if(i < lastAudit.critical){
//                 level = "Critique";
//                 levelClass = "text-danger";
//             }

//             const row = `
//                 <tr>
//                     <td>${vulnNames[i]}</td>
//                     <td class="${levelClass}">${level}</td>
//                     <td>Vulnérabilité détectée lors de l'analyse automatique</td>
//                 </tr>
//             `;

//             table.innerHTML += row;
//         }
//     }
// }