export const profile = {
  name: "Sehar Tariq",
  handle: "@sehar.exe",
  role: "AI student, machine learning & applied research",
  location: "Islamabad, Pakistan",
  email: "sehartariq119@gmail.com",
  phone: "+92 340 9510105",
  github: "https://github.com/Sehartariq",
  linkedin: "https://www.linkedin.com/in/sehar-tariq-170937350/",
  resume: "/SeharTariq_CV.pdf",
  tagline:
    "Undergraduate AI student building applied ML & NLP systems, from a healthcare chatbot that answers from real documents to a classifier that reads vital signs. Currently looking for internships & entry-level roles in AI/ML, data science, and research.",
  status: "open to work",
};

// The seed packet at the top of the page.
export const seedPacket = {
  title: "Sehar's garden",
  rows: [
    { label: "planted", value: "Sep 2023" },
    { label: "blooms", value: "Jun 2027" },
    { label: "projects with demos", value: "3" },
    { label: "certificates", value: "3" },
  ],
};

export const skills = [
  {
    group: "Programming",
    items: ["Python", "JavaScript", "SQL & database design", "Git & GitHub"],
  },
  {
    group: "Web & Backend",
    items: [
      "React & Next.js",
      "Node.js & REST APIs",
      "HTML & CSS",
      "JWT login & user roles (RBAC)",
      "Postman",
    ],
  },
  {
    group: "ML / DL",
    items: [
      "Scikit-learn",
      "TensorFlow & Keras",
      "OpenCV",
      "Explainable AI (SHAP)",
    ],
  },
  {
    group: "NLP & Chatbots",
    items: [
      "RAG pipelines",
      "FAISS vector search",
      "Prompt design (Groq API)",
      "Gradio & Streamlit",
    ],
  },
  {
    group: "Data Analysis",
    items: [
      "Pandas & NumPy",
      "SPSS & R",
      "Matplotlib & Seaborn",
      "MS Office",
    ],
  },
  {
    group: "Research",
    items: [
      "Research methodology",
      "Scientific writing",
      "Survey design",
      "Presenting to non-technical people",
    ],
  },
];

// ─────────────────────────────────────────────────────────────
// PROJECTS
// To add an image: drop the file in /public/projects/ then set
//   image: "/projects/your-file.jpg"
// To add a video: drop an mp4 in /public/projects/ then set
//   video: "/projects/your-file.mp4"
// You can set BOTH, or neither (the card just won't show that part).
// Leave them as null if you don't have media yet.
// caption is the handwritten line under the video or image.
// icon is a drawn icon, see the names in icons.js.
// ─────────────────────────────────────────────────────────────
export const projects = [
  {
    id: "01",
    name: "Oncology RAG-based Chatbot",
    date: "Sep 2025",
    location: "Islamabad",
    icon: "stethoscope",
    image: "/projects/oncobot-demo.jpg",
    video: "/projects/oncobot-demo.mp4",
    caption: "OncoBot summing up a medical report",
    blurb:
      "A chatbot that answers medical questions from uploaded documents, using Retrieval-Augmented Generation (RAG).",
    points: [
      "Reads scanned documents with OCR (PyTesseract) and voice with speech-to-text",
      "Finds the right passages with FAISS and answers through the Groq API",
      "Chat interface built in Gradio",
      "Working prototype presented to faculty and peers",
    ],
    stack: ["Python", "RAG", "FAISS", "Groq API", "OCR", "Gradio"],
    link: "https://github.com/Sehartariq/RAG-based-oncology-assistant-chatbot",
  },
  {
    id: "02",
    name: "Intelligent Activity Recognition & Physiological Estimation",
    date: "Jan 2026",
    location: "Islamabad",
    icon: "heart",
    image: "/projects/health-demo.jpg",
    video: "/projects/health-demo.mp4",
    caption: "the dashboard reading a pulse signal",
    blurb:
      "Works out what someone is doing, and estimates their vital signs, from a PPG pulse signal.",
    points: [
      "MLP deep learning model with 75% accuracy on activity classification",
      "Heart rate & SpO2 estimation from PPG signals via neural networks",
      "SHAP shows which features drive each prediction",
      "Streamlit dashboard that shows predictions in real time",
    ],
    stack: ["Python", "TensorFlow/Keras", "SHAP", "Streamlit", "Signal Processing"],
    link: "https://github.com/Sehartariq/intelligent-activity-recognition-and-physiological-monitoring-system-MLP",
  },
  {
    id: "03",
    name: "Digital Stopwatch in x86 Assembly",
    date: "2025",
    location: "Islamabad",
    icon: "stopwatch",
    image: "/projects/stopwatch-demo.jpg",
    video: "/projects/stopwatch-demo.mp4",
    caption: "start, pause and reset, all in Assembly",
    blurb:
      "A stopwatch written from scratch in x86 Assembly, with no libraries to lean on.",
    points: [
      "Keeps counting while it listens for key presses",
      "MM:SS display timed with BIOS interrupts",
      "Keyboard controls: S = start, P = pause, R = reset, Q = quit",
      "Runs in EMU8086: open stopwatch.asm and press F5 to emulate",
    ],
    stack: ["x86 Assembly", "EMU8086", "BIOS Interrupts"],
    link: "https://github.com/Sehartariq/digital-stopwatch-Assembly",
  },
];

export const experience = [
  {
    role: "AI Intern",
    org: "Special Communications Organization (SCO)",
    location: "Rawalakot, AJK",
    period: "Jun 2025 – Sep 2025",
    points: [
      "Developed a RAG chatbot that finds oncology information, and later grew it into the full prototype above",
      "Built and tested how it takes in documents and searches them, with guidance from senior staff",
      "Turned an internal prototype into a system ready to demo",
    ],
  },
];

export const education = [
  {
    school: "Air University",
    location: "Islamabad, Pakistan",
    degree: "BS Artificial Intelligence",
    period: "Sep 2023 – Jun 2027 (expected)",
  },
  {
    school: "Govt. Post Graduate College",
    location: "Rawalakot, AJK",
    degree: "F.Sc. (Pre-Medical)",
    period: "Sep 2019 – Jun 2022",
  },
];

export const activities = [
  "Usher, Indus AI Week 2026, Pakistan",
  "Decor team member, Air University campus events",
  "Workshop: Vibecoding with Google Antigravity, GDGOC DevSummit 2026, Bahria University Islamabad",
];

export const languages = ["English (Fluent)", "Urdu (Native)"];

// ─────────────────────────────────────────────────────────────
// CERTIFICATES — how to add your own:
//
// 1. Put the certificate image or PDF-exported-as-image in
//    /public/certificates/  (e.g. public/certificates/spss.jpg)
//    Tip: if you only have a PDF, screenshot it or export page 1
//    as a .jpg/.png — much faster to load than embedding a PDF.
//
// 2. Add a new object to the array below, copy-paste one of the
//    existing ones and just change the four fields:
//      title  -> name of the course/certificate
//      issuer -> who issued it
//      date   -> when you got it
//      image  -> the path from step 1, starting with "/certificates/"
//
// That's it — the Certificates section on the site reads this
// array automatically and adds a new card for each entry.
// ─────────────────────────────────────────────────────────────
export const certificates = [
  {
    title: "Systematic Review and Meta-Analysis",
    issuer: "Multiomics",
    date: "Oct 2025",
    image: "/certificates/systematicReview.png", // e.g. "/certificates/systematic-review.jpg"
  },
  {
    title: "Scientific Writing Internship Program (Cohort 6)",
    issuer: "Multiomics",
    date: "Aug – Nov 2025",
    image: "/certificates/ScientificWriting.png",
  },
  {
    title: "Data Analysis Through SPSS & R",
    issuer: "Multiomics",
    date: "Aug – Sep 2025",
    image: "/certificates/DataAnalysis_certificate.png",
  },
];

// ─────────────────────────────────────────────────────────────
// ART CORNER
// - instagram: your art page link
// - doodle.image: path to today's doodle. To update it yourself:
//     1. Export/save your new doodle as an image
//     2. Replace the file at public/doodle-of-the-day.jpg
//        (keep the exact same filename — then you never have to
//        touch the code again, just overwrite the file)
//     3. Update doodle.caption and doodle.date below if you want
// ─────────────────────────────────────────────────────────────
export const art = {
  instagram: "https://www.instagram.com/_s3hr.x/",
  doodle: {
    image: "/doodle-of-the-day.jpeg", // set to "/doodle-of-the-day.jpg" once you add the file
    caption: "a little something I sketched today",
    date: "today",
  },
};

// ─────────────────────────────────────────────────────────────
// "CURRENTLY..." PANEL — edit anytime, it's just text
// ─────────────────────────────────────────────────────────────
export const currently = {
  reading: "a few research papers on LLMs and RAG pipelines",
  making: "a tiny Streamlit dashboard for fun",
  listening: "lofi beats while I debug",
  feeling: "curious",
};

// ─────────────────────────────────────────────────────────────
// THOUGHT OF THE DAY — add as many as you like, one shows per
// day (it cycles automatically based on the date, so it changes
// on its own — no need to update it daily unless you want to).
// ─────────────────────────────────────────────────────────────
export const thoughts = [
  "Obsession beats Talent.",
  "Create before you critique.",
  "Make it. Then make it better.",
  "Debug. Draw. Repeat.",
  "Nothing is wasted if it teaches you what not to do next.",
  "But why did curiosity kill the cat?",
  "You are allowed to make things nobody asked for.",
  "Rest is part of the process, not a break from it.",
  "Maybe I AM a robot",
  "Plotting secret World Domination.",
  "Make it weird. Make it yours. Make it slightly concerning.",
  "Your next idea might be the good one.",
  "Go make something unnecessarily cool.",
  "Be sure to touch some grass today",
  "Stay weird.",
  "Ask the question you're afraid sounds too simple.",
  "Somewhere out there, a semicolon is missing and she doesn't know it yet."
];

// ─────────────────────────────────────────────────────────────
// INSPIRATION SHELF — books, papers, artists, anything that
// inspires you. Edit freely, any length.
// ─────────────────────────────────────────────────────────────
export const shelf = [
  {
    title: "Attention Is All You Need",
    by: "Vaswani et al.",
    note: "the paper that keeps giving",
    icon: "paper",
  },
  {
    title: "Howl's Moving Castle",
    by: "Studio Ghibli",
    note: "the reason this site looks like this",
    icon: "clapper",
  },
  {
    title: "The Alignment Problem",
    by: "Brian Christian",
    note: "made me think differently about ML ethics",
    icon: "book",
  },
  {
    title: "Sketchbook doodles",
    by: "me, always",
    note: "half my ideas start as a margin drawing",
    icon: "pencil",
  },
];

// ─────────────────────────────────────────────────────────────
// GUESTBOOK / LEAVE-A-NOTE
// Uses Formspree (free) to email messages straight to you —
// no database needed. To activate:
//   1. Go to https://formspree.io, sign up free
//   2. Create a new form, copy the endpoint it gives you
//      (looks like "https://formspree.io/f/xxxxxxxx")
//   3. Paste it below as formEndpoint
// Until you do that, the form will show a friendly "not set up
// yet" message instead of failing silently.
// ─────────────────────────────────────────────────────────────
export const guestbook = {
  formEndpoint: "https://formspree.io/f/xwlevvjj", // e.g. "https://formspree.io/f/abcdwxyz"
};

// ─────────────────────────────────────────────────────────────
// LOFI MUSIC TOGGLE
// Add a royalty-free lofi mp3 (Pixabay Music and YouTube Audio
// Library both have free tracks you can download) to
// /public/audio/lofi.mp3 — the toggle button will pick it up
// automatically. Leave as null to hide the button.
// ─────────────────────────────────────────────────────────────
export const music = {
  src: null, // e.g. "/audio/lofi.mp3"
};
