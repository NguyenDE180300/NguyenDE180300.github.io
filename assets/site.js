const projects = [
  {
    number: "02", name: "Lightweight Small Object Detection", short: "YOLOv8-P2 · Adaptive SRM",
    description: "Tests YOLOv8 feature-fusion variants and includes experiment scripts and a Jetson inference prototype.",
    categories: ["vision", "research"], tags: ["YOLOv8", "Small objects", "Edge inference"],
    metric: "10 experiment cases · 3 seeds", caveat: "Random crop split; assess generalization with source-level splits.",
    repo: "https://github.com/NguyenDE180300/Lightweight-small-obj-detection"
  },
  {
    number: "03", name: "LungHeroes AI Health Platform", short: "RAG · Chest X-ray · OCR",
    description: "Vietnamese health assistant with RAG, a chest X-ray API with Grad-CAM, and medicine OCR for reminder suggestions.",
    categories: ["applied", "health"], tags: ["Vietnamese RAG", "DenseNet-121", "PaddleOCR"],
    metric: "3 connected AI workflows", caveat: "Research prototype; model thresholds and health outputs require appropriate validation.",
    repo: "https://github.com/NguyenDE180300/LungHeroes-AI-Health-Platform"
  },
  {
    number: "04", name: "Vietnam Financial News–Market Pipeline", short: "Kafka · Spark · Azure Data Lake",
    description: "Ingests Vietnamese financial news and VN30 data, then builds validated point-in-time event windows.",
    categories: ["systems", "applied"], tags: ["Bronze / Silver / Gold", "Ticker NER", "Event study"],
    metric: "44K+ Gold rows documented", caveat: "The pipeline does not establish market predictability or causation.",
    repo: "https://github.com/NguyenDE180300/Vietnam-financial-news-market-pipeline"
  },
  {
    number: "05", name: "Video Human Tracking & Re-Identification", short: "YOLO11n · Multi-tracker benchmark",
    description: "Benchmarks ByteTrack, BoT-SORT with and without ReID, DeepSORT, and StrongSORT with RTS/FIR smoothing.",
    categories: ["vision", "research"], tags: ["MOT", "ReID", "RTS / FIR"],
    metric: "5 tracker variants", caveat: "Metrics use one MOT17 training sequence; they are not official benchmark scores.",
    repo: "https://github.com/NguyenDE180300/Video-Human-Tracking-and-Re-Identification-System"
  },
  {
    number: "06", name: "Text2Sign", short: "Vietnamese text → sign animation",
    description: "Links Vietnamese text processing to pose conversion, retargeting, and browser-based sign animation.",
    categories: ["multimodal", "applied"], tags: ["NLP", "3D pose", "Blender"],
    metric: "Text-to-animation workflow", caveat: "Model weights and datasets are external; there is no end-to-end setup yet.",
    repo: "https://github.com/NguyenDE180300/Text2Sign"
  },
  {
    number: "07", name: "Road Crack Segmentation", short: "DeepCrack · Swin-UNet · LM-Net",
    description: "Compares road-crack segmentation models, attention and feature fusion, and loss functions in notebooks.",
    categories: ["vision", "research"], tags: ["Semantic segmentation", "Transformers", "Loss ablations"],
    metric: "6+ model families", caveat: "Uses external datasets and varied settings; results are not a unified benchmark.",
    repo: "https://github.com/NguyenDE180300/Road-Crack-Segmentation"
  },
  {
    number: "08", name: "Bee Swarming Audio Classification", short: "MFCC · Acoustic ML",
    description: "Classifies bee-audio segments using MFCC features and compares seven baseline models.",
    categories: ["research", "applied"], tags: ["Audio classification", "MFCC", "Scikit-learn"],
    metric: "2 MFCC datasets · 7 baselines", caveat: "Classifies segments; does not predict swarm onset. Audio files are not included.",
    repo: "https://github.com/NguyenDE180300/Predictive-Analysis-of-Bee-Swarming-Behavior-Using-Machine-Learning"
  },
  {
    number: "09", name: "Plant Leaf Disease Classification", short: "CNNs · Vision Transformers · Handcrafted features",
    description: "Compares handcrafted features, CNNs, ViT, Swin Transformer, and leaf segmentation across notebooks.",
    categories: ["vision", "research"], tags: ["18 classes", "Transfer learning", "Segmentation"],
    metric: "Classical ML · CNN · ViT", caveat: "Dataset and checkpoints are missing; PDF and CSV results need reconciliation.",
    repo: "https://github.com/NguyenDE180300/Research-on-AI-Applications-for-Plant-Leaf-Disease-Detection-and-Classification"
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
