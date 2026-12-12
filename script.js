
/* =========================================
   SHIVARAM GANGULA - PORTFOLIO JAVASCRIPT
   ========================================= */

/* PROJECT INFORMATION */

const projects = {

    sentinelsoc: {
        number: "PROJECT / 01",
        title: "SentinelSOC",
        subtitle: "Advanced SIEM & Threat Detection Platform",

        introduction:
            "SentinelSOC is a Python-based security monitoring platform developed to understand how SOC teams collect security events, identify suspicious authentication activity and manage potential security incidents.",

        problem:
            "Repeated failed login attempts can indicate brute-force attacks. Security analysts need a way to identify suspicious authentication patterns, generate alerts and investigate potentially malicious activity.",

        why:
            "I built SentinelSOC to gain practical experience with security monitoring, threat detection and incident management by developing my own security monitoring application instead of relying only on theoretical learning.",

        objective:
            "Develop a centralized security monitoring platform that detects suspicious login activity, identifies potential brute-force attacks and helps analysts manage security alerts.",

        tools: [
            "Python",
            "Flask",
            "REST APIs",
            "SQLite",
            "HTML",
            "CSS",
            "JavaScript",
            "Pytest",
            "VirusTotal API"
        ],

        implementation: [
            "Developed a security monitoring application using Python and Flask.",
            "Implemented authentication event monitoring to identify repeated failed login attempts.",
            "Created brute-force detection logic using source IP addresses and login activity within a defined time window.",
            "Implemented HIGH, MEDIUM and LOW severity classification for generated alerts.",
            "Added duplicate alert detection to avoid unnecessary repeated notifications.",
            "Developed alert filtering and incident status management for New, Investigating and Resolved states.",
            "Implemented CSV export functionality for security alert records.",
            "Integrated VirusTotal API functionality to support IP address and indicator reputation checks.",
            "Created automated tests using Pytest to validate application functionality."
        ],

        skills: [
            "Authentication log analysis",
            "Brute-force attack detection",
            "Security event monitoring",
            "Alert severity classification",
            "Incident tracking",
            "REST API development",
            "Database operations",
            "Application testing and debugging"
        ],

        outcome:
            "Developed a functional security monitoring platform capable of identifying repeated failed login attempts, generating severity-based alerts and providing investigation and alert management features.",

        impact:
            "The project demonstrates how authentication events can be monitored and correlated to identify suspicious activity. It provides practical exposure to security monitoring workflows commonly used in SOC environments.",

        realWorld:
            "SOC analysts monitor authentication logs and investigate unusual login patterns. SentinelSOC demonstrates a simplified version of this workflow through event monitoring, detection logic, severity classification and incident tracking.",

        evidence: [
            "SentinelSOC dashboard screenshot",
            "Detected brute-force alert screenshot",
            "HIGH, MEDIUM and LOW alert classification",
            "Alert filtering interface",
            "Incident status management",
            "CSV export output",
            "GitHub source code and repository"
        ],

        repository: null,
        demo: null,
        documentation: null
    },

    forensight: {
        number: "PROJECT / 02",
        title: "ForenSight",
        subtitle: "Digital Forensics & Incident Reconstruction Platform",

        introduction:
            "ForenSight is a digital forensics platform developed to bring evidence management, memory analysis, Windows Event Log investigation, network analysis and incident reconstruction into one application.",

        problem:
            "Digital forensic investigations involve examining different types of evidence. Investigators need to preserve evidence integrity, analyze system activity and organize findings to understand what happened during a security incident.",

        why:
            "I built ForenSight to understand how digital forensic investigators examine compromised systems and analyze digital evidence. I wanted to combine different forensic investigation activities into one practical platform.",

        objective:
            "Develop a centralized forensic investigation platform that can manage digital evidence, analyze suspicious system activity, support incident reconstruction and generate investigation reports.",

        tools: [
            "Python",
            "Flask",
            "SQLite",
            "Volatility 3",
            "Scapy",
            "Windows Event Logs",
            "SHA-256",
            "HTML",
            "CSS",
            "JavaScript",
            "Pytest"
        ],

        implementation: [
            "Developed an evidence management system to upload, store and verify digital evidence.",
            "Implemented SHA-256 hashing to support evidence integrity verification.",
            "Integrated Volatility 3 for memory forensic analysis and suspicious process examination.",
            "Developed Windows Event Log analysis functionality to investigate authentication and system activities.",
            "Implemented network packet analysis functionality using Scapy to examine PCAP files and identify suspicious connections.",
            "Created case management functionality to organize evidence and investigation activities.",
            "Implemented investigation timelines to organize relevant forensic findings.",
            "Added IOC tracking to support the investigation of suspicious indicators.",
            "Developed PDF forensic report generation containing investigation details and analysis results.",
            "Organized forensic results into a centralized application."
        ],

        skills: [
            "Digital evidence handling",
            "SHA-256 integrity verification",
            "Memory forensics",
            "Volatility 3 analysis",
            "Windows Event Log investigation",
            "Network packet analysis",
            "PCAP investigation",
            "IOC tracking",
            "Incident reconstruction",
            "Forensic report generation"
        ],

        outcome:
            "Developed a centralized digital forensics application supporting evidence management, memory analysis, Windows Event Log investigation, network analysis, case tracking, investigation timelines and PDF report generation.",

        impact:
            "The project demonstrates how multiple forensic investigation activities can be organized into one workflow while maintaining a focus on evidence integrity and investigation documentation.",

        realWorld:
            "Digital forensic investigators examine system memory, event logs, network traffic and other evidence to understand security incidents. ForenSight demonstrates a practical workflow for organizing and analyzing these evidence sources.",

        evidence: [
            "ForenSight dashboard screenshot",
            "Uploaded evidence and SHA-256 verification results",
            "Volatility 3 memory analysis results",
            "Windows Event Log analysis results",
            "Network packet analysis results",
            "Case management interface",
            "Investigation timeline",
            "Generated PDF forensic reports",
            "GitHub source code and repository"
        ],

        repository: null,
        demo: null,
        documentation: null
    }
};


/* ELEMENT REFERENCES */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

const toast = document.getElementById("toast");


/* MOBILE NAVIGATION */

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* PROJECT DETAIL VIEW */

function createList(items) {

    return `
        <ul>
            ${items.map(item => `<li>${item}</li>`).join("")}
        </ul>
    `;

}


function createEvidence(items) {

    return `
        <div class="modal-evidence">

            ${items.map(item => `
                <div class="evidence-item">

                    <strong>${item}</strong>

                    <span>Project evidence</span>

                    <a href="#" class="evidence-placeholder"
                       data-evidence="${item}">
                       Add evidence URL ↗
                    </a>

                </div>
            `).join("")}

        </div>
    `;

}


function openProject(projectId) {

    const project = projects[projectId];

    if (!project) return;

    modalContent.innerHTML = `

        <span class="modal-project-label">
            ${project.number}
        </span>

        <h2 class="modal-title" id="modalTitle">
            ${project.title}
        </h2>

        <p class="modal-subtitle">
            ${project.subtitle}
        </p>

        <p class="modal-intro">
            ${project.introduction}
        </p>


        <div class="modal-section">

            <h3>01. The Problem</h3>

            <p>${project.problem}</p>

        </div>


        <div class="modal-section">

            <h3>02. Why I Built This</h3>

            <p>${project.why}</p>

        </div>


        <div class="modal-section">

            <h3>03. Project Objective</h3>

            <p>${project.objective}</p>

        </div>


        <div class="modal-section">

            <h3>04. Tools & Technologies</h3>

            <div class="tag-list">

                ${project.tools.map(tool => `
                    <span>${tool}</span>
                `).join("")}

            </div>

        </div>


        <div class="modal-section">

            <h3>05. What I Actually Did</h3>

            ${createList(project.implementation)}

        </div>


        <div class="modal-section">

            <h3>06. Skills Developed</h3>

            ${createList(project.skills)}

        </div>


        <div class="modal-section">

            <h3>07. Project Outcome</h3>

            <p>${project.outcome}</p>

        </div>


        <div class="modal-section">

            <h3>08. Real-World Relevance</h3>

            <p>${project.realWorld}</p>

        </div>


        <div class="modal-section">

            <h3>09. Project Impact</h3>

            <p>${project.impact}</p>

        </div>


        <div class="modal-section">

            <h3>10. Project Evidence</h3>

            <p>
                The following evidence areas are reserved for actual
                screenshots, documentation and source code.
            </p>

            ${createEvidence(project.evidence)}

        </div>


        <div class="modal-section">

            <h3>Project Resources</h3>

            <p>
                Add your verified repository, demonstration and
                technical documentation links when available.
            </p>

            <div class="modal-footer-links">

                <a href="#" class="evidence-placeholder"
                   data-evidence="${project.title} GitHub repository">
                   GitHub Repository ↗
                </a>

                <a href="#" class="evidence-placeholder"
                   data-evidence="${project.title} Demo">
                   Project Demo ↗
                </a>

                <a href="#" class="evidence-placeholder"
                   data-evidence="${project.title} Technical documentation">
                   Documentation ↗
                </a>

            </div>

        </div>

    `;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    modalClose.focus();

}


/* OPEN PROJECT BUTTONS */

document.querySelectorAll(".project-open").forEach(button => {

    button.addEventListener("click", () => {

        const projectId = button.dataset.project;

        openProject(projectId);

    });

});


/* CLOSE PROJECT MODAL */

function closeModal() {

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

}


modalClose.addEventListener("click", closeModal);


modal.addEventListener("click", event => {

    if (event.target.hasAttribute("data-close-modal")) {

        closeModal();

    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape" && modal.classList.contains("open")) {

        closeModal();

    }

});


/* PLACEHOLDER LINK HANDLING */

document.addEventListener("click", event => {

    const placeholder = event.target.closest(".evidence-placeholder");

    if (!placeholder) return;

    event.preventDefault();

    const evidenceName =
        placeholder.dataset.evidence || "Project evidence";

    showToast(
        `Add your actual ${evidenceName} link here.`
    );

});


/* TOAST NOTIFICATION */

let toastTimeout;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


/* SCROLL REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* SCROLL PROGRESS */

const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {

    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        scrollable > 0
            ? (window.scrollY / scrollable) * 100
            : 0;

    scrollProgress.style.width = `${progress}%`;

}, { passive: true });


/* ACTIVE NAVIGATION */

const sections = document.querySelectorAll("main section[id]");

const navItems = document.querySelectorAll(".nav-links a[href^='#']");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navItems.forEach(link => {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === `#${entry.target.id}`) {

                        link.classList.add("active");

                    }

                });

            }

        });

    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => {

        sectionObserver.observe(section);

    });

}


/* AUTOMATIC COPYRIGHT YEAR */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* INITIALIZATION */

console.log(
    "%c SHIVARAM.G | CYBERSECURITY PORTFOLIO ",
    "background:#46ddb0;color:#08120f;font-weight:bold;padding:8px;"
);

console.log("Portfolio initialized successfully.");
