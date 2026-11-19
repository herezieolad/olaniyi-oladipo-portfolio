const projects = {
  "3605-apache": {
    course: "CSCE 3605 · Systems Programming",
    title: "Apache Server Configuration & Hardening",
    kind: "Lab 3 practicum",
    summary: "Installed and verified Apache on Ubuntu, tested directory-browsing behavior, then hardened the server configuration.",
    highlights: [
      "Verified the Apache service by loading the default server page in a browser.",
      "Renamed the default index file to observe automatic directory listings.",
      "Disabled directory indexes and confirmed the server returned a 403 Forbidden response.",
      "Set ServerTokens Prod and ServerSignature Off to reduce version details exposed in error pages."
    ],
    skills: ["Apache", "Ubuntu Server", "HTTP", "Server hardening"],
    images: [
      { src: "assets/lab3-apache.png", alt: "Apache default landing page" },
      { src: "assets/lab3-directory.png", alt: "Directory listing after renaming the index file" },
      { src: "assets/lab3-forbidden.png", alt: "403 Forbidden response after disabling directory indexes" },
      { src: "assets/lab3-signature.png", alt: "Forbidden page with server signature details concealed" }
    ],
    file: "Lab 3 Practicum.docx",
    fileLabel: "Download original lab report (DOCX)"
  },
  "3605-vm": {
    course: "CSCE 3605 · Systems Programming",
    title: "Ubuntu Virtual Machine Setup",
    kind: "Lab 0 practicum",
    summary: "Set up an Ubuntu 26.04 LTS virtual machine in VMware Fusion as the Linux environment for subsequent systems coursework.",
    highlights: [
      "Created and started an Ubuntu virtual machine in VMware Fusion.",
      "Verified the virtual-machine environment and required system identity."
    ],
    skills: ["Ubuntu", "VMware Fusion", "Virtual machines"],
    images: [{ src: "assets/lab0-vm.png", alt: "Ubuntu virtual machine running in VMware Fusion" }],
    file: "Lab_0_Practicum_Olaniyi_Oladipo.docx",
    fileLabel: "Download original lab report (DOCX)"
  },
  "3605-filesystem": {
    course: "CSCE 3605 · Systems Programming",
    title: "Filesystem, Processes & Automation",
    kind: "Lab 2",
    summary: "A Linux systems lab guide covering file permissions, hard links, process control, scheduling priority, and cron-based task automation.",
    highlights: [
      "Modify file and directory permissions with chmod, chgrp, and umask.",
      "Create and remove hard links.",
      "Monitor processes and send signals with ps, top, and kill.",
      "Adjust process priority and schedule tasks with crontab."
    ],
    skills: ["Linux", "Filesystem permissions", "Processes", "Cron"],
    file: "csce3605_lab_02-2025.docx",
    fileLabel: "Download original lab guide (DOCX)"
  },
  "3605-deployment": {
    course: "CSCE 3605 · Systems Programming",
    title: "Ubuntu Server Deployment",
    kind: "Lab 3",
    summary: "A practical guide to creating a VMware virtual machine and installing Ubuntu Server with network access and OpenSSH.",
    highlights: [
      "Configure virtual-machine storage, memory, and network adapter settings.",
      "Install Ubuntu Server and configure its initial system settings.",
      "Enable OpenSSH during setup for remote administration."
    ],
    skills: ["Ubuntu Server", "VMware", "Networking", "SSH"],
    file: "csce3605_lab_03-2025.docx",
    fileLabel: "Download original lab guide (DOCX)"
  },
  "3605-practicum": {
    course: "CSCE 3605 · Systems Programming",
    title: "Lab 2 Practicum Report",
    kind: "Lab 2 · Practicum",
    summary: "The submitted practicum report for Linux filesystem, process-control, scheduling, and task-automation exercises.",
    highlights: [
      "The report is available to read in the embedded PDF viewer below.",
      "The original PDF can also be opened in a separate browser tab."
    ],
    skills: ["Linux", "System administration", "Technical reporting"],
    file: "CSCE 3605 Lab 2 Practicum - Olaniyi Oladipo.pdf",
    fileLabel: "Open original PDF in a new tab"
  },
  "3605-week7": {
    course: "CSCE 3605 · Systems Programming",
    title: "Week 7 Assignment",
    kind: "Course assignment",
    summary: "Submitted CSCE 3605 assignment, available as an in-page PDF preview.",
    highlights: ["Review the submitted assignment in the PDF viewer below."],
    skills: ["Systems programming", "Coursework"],
    file: "CSCE 3605 WK 7 ASSIGNMENT.pdf",
    fileLabel: "Open original PDF in a new tab"
  },
  "3530-server": {
    course: "CSCE 3530 · Introduction to Computer Networks",
    title: "Web Server, Scaling & Throughput Analysis",
    kind: "Assignment 3",
    summary: "Implemented and tested a Python web server, then measured request throughput, latency, and scaling behavior.",
    highlights: [
      "Created a Python web server and tested successful and not-found responses.",
      "Collected repeated measurements of latency and throughput.",
      "Compared performance as request load changed."
    ],
    skills: ["Python", "HTTP", "Web servers", "Performance measurement"],
    images: [
      { src: "assets/3530/web-server.png", alt: "Web server assignment output" },
      { src: "assets/3530/performance.png", alt: "Throughput measurement runs" }
    ],
    file: "assets/3530/Assignment 3 - Olaniyi Oladipo (Complete).pdf",
    fileLabel: "Open complete assignment PDF in a new tab",
    source: "assets/3530/web-server.py",
    sourceLabel: "View Python web server source"
  },
  "3530-report": {
    course: "CSCE 3530 · Introduction to Computer Networks",
    title: "Network Performance Report",
    kind: "Assignment 3 · Technical report",
    summary: "Report documenting the web-server assignment, measurements, and performance analysis.",
    highlights: ["Read the complete report in the embedded PDF viewer below."],
    skills: ["Network performance", "Measurement", "Technical reporting"],
    file: "assets/3530/Assignment 3 Report-Olaniyi Oladipo.pdf",
    fileLabel: "Open original PDF in a new tab"
  },
  "3530-numerical": {
    course: "CSCE 3530 · Introduction to Computer Networks",
    title: "Networking Numerical Problems",
    kind: "Assignment 4",
    summary: "Submitted numerical-problems assignment for CSCE 3530.",
    highlights: ["Review the submitted problems and solutions in the PDF viewer below."],
    skills: ["Computer networks", "Quantitative problem solving"],
    file: "assets/3530/Assignment 4 - Numerical Problems.pdf",
    fileLabel: "Open original PDF in a new tab"
  },
  "3530-traceroute": {
    course: "CSCE 3530 · Introduction to Computer Networks",
    title: "Network Path & Connectivity Measurements",
    kind: "Ping & traceroute assignment",
    summary: "Collected network diagnostics across home, hotspot, and Verizon connections at different times of day, comparing routes and connectivity behavior.",
    highlights: [
      "Compared routes to destinations in the United States and United Kingdom.",
      "Collected measurements across different connection types and times of day.",
      "Recorded a ping/traceroute result that illustrates how a path measurement can behave unexpectedly."
    ],
    skills: ["Ping", "Traceroute", "Network diagnostics", "Measurement"],
    images: [
      { src: "assets/3530/Home_Afternoon_US_MIT_Traceroute.png", alt: "Afternoon traceroute from home to MIT" },
      { src: "assets/3530/Verizon_Afternoon_UK_Cambridge_Traceroute.png", alt: "Afternoon traceroute on Verizon to Cambridge" },
      { src: "assets/3530/Home_Night_MIT_Ping_Traceroute_Paradox.png", alt: "Night ping and traceroute result" }
    ]
  },
  "google-professional": {
    course: "Google · Coursera",
    title: "Google IT Support Professional Certificate",
    kind: "Professional Certificate · Completed Nov 9, 2026",
    summary: "Completed Google's six-course IT Support Professional Certificate, covering technical support, networking, operating systems, administration, security, and career preparation.",
    highlights: [
      "Technical Support Fundamentals",
      "The Bits and Bytes of Computer Networking",
      "Operating Systems and You: Becoming a Power User",
      "System Administration and IT Infrastructure Services",
      "IT Security: Defense against the digital dark arts",
      "Accelerate Your Job Search with AI"
    ],
    skills: ["IT support", "Networking", "Linux", "System administration", "Security"],
    file: "assets/certificates/Coursera FWWYMH1DW9Z2.pdf",
    fileLabel: "Open certificate in a new tab"
  },
  "google-fundamentals": {
    course: "Google · Coursera",
    title: "Technical Support Fundamentals",
    kind: "Google IT Support · Course 1",
    summary: "Introduces computer hardware, software, troubleshooting, and the foundational skills used in IT support.",
    highlights: ["Course certificate completed Nov 9, 2026."],
    skills: ["IT support", "Troubleshooting", "Hardware", "Software"],
    file: "assets/certificates/Coursera NF4SF3LW55JH-2.pdf",
    fileLabel: "Open certificate in a new tab"
  },
  "google-networking": {
    course: "Google · Coursera",
    title: "The Bits and Bytes of Computer Networking",
    kind: "Google IT Support · Course 2",
    summary: "Covers networking concepts including protocols, addressing, routing, and the infrastructure that connects computer systems.",
    highlights: ["Course certificate completed Nov 7, 2026."],
    skills: ["Networking", "TCP/IP", "Routing", "Infrastructure"],
    file: "assets/certificates/Coursera RYGIZ1701Q2X.pdf",
    fileLabel: "Open certificate in a new tab"
  },
  "google-os": {
    course: "Google · Coursera",
    title: "Operating Systems and You: Becoming a Power User",
    kind: "Google IT Support · Course 3",
    summary: "Explores operating-system concepts and practical administration skills across Windows and Linux environments.",
    highlights: ["Course certificate completed Nov 8, 2026."],
    skills: ["Linux", "Windows", "Operating systems", "Administration"],
    file: "assets/certificates/Coursera M1FR7OG0H13C.pdf",
    fileLabel: "Open certificate in a new tab"
  },
  "google-sysadmin": {
    course: "Google · Coursera",
    title: "System Administration and IT Infrastructure Services",
    kind: "Google IT Support · Course 4",
    summary: "Covers system administration and the services and infrastructure used to support an organization's IT environment.",
    highlights: ["Course certificate completed Nov 9, 2026."],
    skills: ["System administration", "IT infrastructure", "Services"],
    file: "assets/certificates/Coursera ME4VOMDRRB7A.pdf",
    fileLabel: "Open certificate in a new tab"
  },
  "google-career": {
    course: "Google · Coursera",
    title: "Accelerate Your Job Search with AI",
    kind: "Google IT Support · Course 6",
    summary: "A Google Career Certificate course focused on applying AI tools to job-search preparation and career development.",
    highlights: ["Course certificate completed Nov 9, 2026."],
    skills: ["Career development", "Generative AI", "Job search"],
    file: "assets/certificates/Coursera 4JPLBNN9R6WF-2.pdf",
    fileLabel: "Open certificate in a new tab"
  }
};

const root = document.querySelector("#project-content");
const project = projects[new URLSearchParams(location.search).get("id")];

function addText(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

if (!project) {
  document.title = "Project not found | Olaniyi Oladipo";
  root.replaceChildren(
    addText("p", "eyebrow", "Portfolio"),
    addText("h1", "detail-title", "Project not found"),
    addText("p", "detail-summary", "This portfolio item may have moved. Return to the portfolio to choose another project.")
  );
  const back = document.createElement("a");
  back.className = "detail-button primary";
  back.href = "index.html#work";
  back.textContent = "Back to portfolio";
  root.append(back);
} else {
  document.title = `${project.title} | Olaniyi Oladipo`;
  root.replaceChildren();

  const intro = document.createElement("section");
  intro.className = "detail-intro";
  intro.append(
    addText("p", "eyebrow", project.course),
    addText("p", "detail-kind", project.kind),
    addText("h1", "detail-title", project.title),
    addText("p", "detail-summary", project.summary)
  );

  const skillList = document.createElement("div");
  skillList.className = "tags detail-tags";
  project.skills.forEach((skill) => skillList.append(addText("span", "", skill)));
  intro.append(skillList);
  root.append(intro);

  const overview = document.createElement("section");
  overview.className = "detail-section";
  overview.append(addText("h2", "", "Project overview"));
  const points = document.createElement("ul");
  project.highlights.forEach((highlight) => points.append(addText("li", "", highlight)));
  overview.append(points);
  root.append(overview);

  if (project.images?.length) {
    const gallery = document.createElement("section");
    gallery.className = "detail-section";
    gallery.append(addText("h2", "", "Work & evidence"));
    const galleryGrid = document.createElement("div");
    galleryGrid.className = "detail-gallery";
    project.images.forEach((image) => {
      const figure = document.createElement("figure");
      const img = document.createElement("img");
      img.src = image.src;
      img.alt = image.alt;
      img.loading = "lazy";
      figure.append(img, addText("figcaption", "", image.alt));
      galleryGrid.append(figure);
    });
    gallery.append(galleryGrid);
    root.append(gallery);
  }

  if (project.file) {
    const attachment = document.createElement("section");
    attachment.className = "detail-section attachment-section";
    attachment.append(addText("h2", "", "Original submission"));

    if (project.file.toLowerCase().endsWith(".pdf")) {
      const viewer = document.createElement("iframe");
      viewer.className = "pdf-viewer";
      viewer.src = project.file;
      viewer.title = `PDF preview: ${project.title}`;
      viewer.loading = "lazy";
      attachment.append(viewer);

      const openLink = document.createElement("a");
      openLink.className = "detail-button";
      openLink.href = project.file;
      openLink.target = "_blank";
      openLink.rel = "noopener noreferrer";
      openLink.textContent = project.fileLabel;
      attachment.append(openLink);
    } else {
      attachment.append(addText("p", "attachment-note", "You can review the project summary and screenshots above without downloading the Word document. The original file is available if you need it."));
      const download = document.createElement("a");
      download.className = "detail-button";
      download.href = project.file;
      download.setAttribute("download", "");
      download.textContent = project.fileLabel;
      attachment.append(download);
    }

    if (project.source) {
      const sourceLink = document.createElement("a");
      sourceLink.className = "detail-button";
      sourceLink.href = project.source;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";
      sourceLink.textContent = project.sourceLabel;
      attachment.append(sourceLink);
    }
    root.append(attachment);
  }

  const footer = document.createElement("a");
  footer.className = "detail-back";
  footer.href = "index.html#work";
  footer.textContent = "← Back to all coursework and credentials";
  root.append(footer);
}
