const projects = [
  {
    number: "02", name: "Lightweight Small Object Detection", short: "YOLOv8-P2 · Adaptive SRM",
    description: "Explores feature-guidance and fusion variants for small-object detection, with experiment orchestration and a workstation-to-Jetson inference prototype.",
    categories: ["vision", "research"], tags: ["YOLOv8", "Small objects", "Edge inference"],
    metric: "10 experiment cases · 3 seeds", caveat: "The documented split is crop-level random; validate across source images before making generalization claims.",
    repo: "https://github.com/NguyenDE180300/Lightweight-small-obj-detection", mark: "P2", kind: "object"
  },
  {
    number: "03", name: "VietMed AI Health Platform", short: "RAG · Chest X-ray · OCR",
    description: "A Vietnamese health-assistant prototype combining retrieval workflows, a chest X-ray API with Grad-CAM, and medication OCR that returns reminder suggestions for user confirmation.",
    categories: ["applied", "health"], tags: ["Vietnamese RAG", "DenseNet-121", "PaddleOCR"],
    metric: "3 connected AI workflows", caveat: "Research prototype; model thresholds and health outputs require appropriate validation.",
    repo: "https://github.com/NguyenDE180300/VietMed-AI-Health-Platform", mark: "VM", kind: "health"
  },
  {
    number: "04", name: "Vietnam Financial News–Market Pipeline", short: "Kafka · Spark · Azure Data Lake",
    description: "Collects Vietnamese financial news, extracts VN30 tickers, validates market data, and builds point-in-time news–market event windows.",
    categories: ["systems", "applied"], tags: ["Bronze / Silver / Gold", "Ticker NER", "Event study"],
    metric: "44K+ Gold rows documented", caveat: "A data and analysis pipeline; it does not claim to predict stock direction or prove news caused a price move.",
    repo: "https://github.com/NguyenDE180300/Vietnam-financial-news-market-pipeline", mark: "VNM", kind: "data"
  },
  {
    number: "05", name: "Video Human Tracking & Re-Identification", short: "YOLO11n · Multi-tracker benchmark",
    description: "Compares ByteTrack, BoT-SORT, BoT-SORT with ReID, DeepSORT, and StrongSORT, with offline RTS and FIR box-smoothing experiments.",
    categories: ["vision", "research"], tags: ["MOT", "ReID", "RTS / FIR"],
    metric: "5 tracker variants", caveat: "Reported metrics are local sanity checks on one MOT17 training sequence, not official MOTChallenge scores.",
    repo: "https://github.com/NguyenDE180300/Video-Human-Tracking-and-Re-Identification-System", mark: "ID", kind: "tracking"
  },
  {
    number: "06", name: "Text2Sign", short: "Vietnamese text → sign animation",
    description: "An experimental pipeline linking Vietnamese tokenization, SMPLer-X pose data, AMASS conversion, X-Bot retargeting, and a browser animation viewer.",
    categories: ["multimodal", "applied"], tags: ["NLP", "3D pose", "Blender"],
    metric: "Text-to-animation workflow", caveat: "The components are not yet a single turnkey end-to-end application; model weights and data remain external.",
    repo: "https://github.com/NguyenDE180300/Text2Sign", mark: "T2S", kind: "sign"
  },
  {
    number: "07", name: "Road Crack Segmentation", short: "DeepCrack · Swin-UNet · LM-Net",
    description: "Notebook experiments comparing pixel-level road-crack segmentation architectures, attention/fusion strategies, and segmentation losses.",
    categories: ["vision", "research"], tags: ["Semantic segmentation", "Transformers", "Loss ablations"],
    metric: "6+ model families explored", caveat: "Research notebooks use external data and varied settings; results are not yet a unified benchmark.",
    repo: "https://github.com/NguyenDE180300/Road-Crack-Segmentation", mark: "01", kind: "road"
  },
  {
    number: "08", name: "Bee Swarming Audio Classification", short: "MFCC · Acoustic ML",
    description: "Classifies audio segments as swarming or non-swarming and includes a reproducible baseline comparison on the available MFCC feature tables.",
    categories: ["research", "applied"], tags: ["Audio classification", "MFCC", "Scikit-learn"],
    metric: "2 MFCC datasets · 7 baselines", caveat: "The labels support segment classification, not forecasting swarm onset; source audio is not included.",
    repo: "https://github.com/NguyenDE180300/Predictive-Analysis-of-Bee-Swarming-Behavior-Using-Machine-Learning", mark: "MF", kind: "audio"
  },
  {
    number: "09", name: "Plant Leaf Disease Classification", short: "CNNs · Vision Transformers · Handcrafted features",
    description: "Research notebooks spanning handcrafted descriptors, CNN deep features, end-to-end CNNs, ViT, Swin Transformer, and leaf segmentation experiments.",
    categories: ["vision", "research"], tags: ["18 classes", "Transfer learning", "Segmentation"],
    metric: "Classical ML → CNN / ViT", caveat: "The full dataset and model checkpoints are absent; archived PDF and CSV results need reconciliation.",
    repo: "https://github.com/NguyenDE180300/Research-on-AI-Applications-for-Plant-Leaf-Disease-Detection-and-Classification", mark: "LEAF", kind: "leaf"
  }
];

const grid = document.querySelector("#project-grid");
const search = document.querySelector("#project-search");
const emptyState = document.querySelector("#empty-state");
const visibleCount = document.querySelector("#visible-count");
const featuredCard = document.querySelector(".feature-project");
let activeFilter = "all";

function makeCard(project) {
  const tags = project.tags.map(tag => `<span>${tag}</span>`).join("");
  return `<article class="project-card" data-categories="${project.categories.join(" ")}">
    <div class="card-visual visual-${project.kind}"><span class="visual-mark">${project.mark}</span><span class="visual-label">${project.short}</span><span class="visual-index">${project.number}</span><div class="visual-lines"></div><div class="visual-orb"></div></div>
    <div class="card-content"><div class="card-kicker"><span>${project.number} / PROJECT</span><span class="card-arrow" aria-hidden="true">↗</span></div>
      <h3><a href="${project.repo}" target="_blank" rel="noreferrer">${project.name}</a></h3>
      <p class="card-subtitle">${project.short}</p><p class="card-description">${project.description}</p>
      <div class="tag-row card-tags">${tags}</div><div class="card-metric">${project.metric}</div>
      <p class="card-caveat">${project.caveat}</p>
      <a class="card-link" href="${project.repo}" target="_blank" rel="noreferrer">VIEW PROJECT <span aria-hidden="true">↗</span></a>
    </div>
  </article>`;
}

function updateProjects() {
  const query = search.value.trim().toLowerCase();
  const featuredCategories = ["vision", "applied"];
  const featuredText = "impact of dicom preprocessing strategies on chest x-ray abnormality detection medical computer vision dicom object detection apweb-waim 2026";
  const showFeatured = (activeFilter === "all" || featuredCategories.includes(activeFilter)) && featuredText.includes(query);
  featuredCard.hidden = !showFeatured;
  const visible = projects.filter(project => {
    const matchesFilter = activeFilter === "all" || project.categories.includes(activeFilter);
    const haystack = [project.name, project.short, project.description, ...project.tags].join(" ").toLowerCase();
    return matchesFilter && haystack.includes(query);
  });
  grid.innerHTML = visible.map(makeCard).join("");
  const totalVisible = visible.length + Number(showFeatured);
  visibleCount.textContent = String(totalVisible).padStart(2, "0");
  emptyState.hidden = totalVisible !== 0;
}

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach(item => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    updateProjects();
  });
});

search.addEventListener("input", updateProjects);
document.querySelector("#year").textContent = new Date().getFullYear();
updateProjects();
