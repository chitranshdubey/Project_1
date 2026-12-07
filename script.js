
const papers = [
  {
    id: 1,
    title: "AlexNet",
    year: 2012,
    topic: "Vision",
    description: "A deep learning model that became very good at recognising images.",
    importance: "It helped make deep learning popular.",
    link: "https://proceedings.neurips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html"
  },
  {
    id: 2,
    title: "Generative Adversarial Networks",
    year: 2014,
    topic: "Vision",
    description: "Two AI networks work against each other to create realistic data.",
    importance: "It helped improve AI image generation.",
    link: "https://arxiv.org/abs/1406.2661"
  },
  {
    id: 3,
    title: "ResNet",
    year: 2015,
    topic: "Vision",
    description: "A neural network design that makes it easier to train very deep networks.",
    importance: "It improved computer vision systems.",
    link: "https://arxiv.org/abs/1512.03385"
  },
  {
    id: 4,
    title: "Attention Is All You Need",
    year: 2017,
    topic: "Language",
    description: "Introduced the Transformer model, which uses attention to understand words.",
    importance: "Transformers are used in many modern AI models.",
    link: "https://arxiv.org/abs/1706.03762"
  },
  {
    id: 5,
    title: "BERT",
    year: 2018,
    topic: "Language",
    description: "An AI model that learns meaning from the words around a missing word.",
    importance: "It improved how computers understand language.",
    link: "https://arxiv.org/abs/1810.04805"
  },
  {
    id: 6,
    title: "GPT-3",
    year: 2020,
    topic: "Language",
    description: "A large language model that can perform tasks from a few examples.",
    importance: "It showed the power of large language models.",
    link: "https://arxiv.org/abs/2005.14165"
  },
  {
    id: 7,
    title: "Training Language Models with Human Feedback",
    year: 2022,
    topic: "Learning",
    description: "Uses human feedback to make AI answers more useful.",
    importance: "This idea helped develop helpful AI assistants.",
    link: "https://arxiv.org/abs/2203.02155"
  },
  {
    id: 8,
    title: "LLaMA",
    year: 2023,
    topic: "Language",
    description: "A family of language models made for research and development.",
    importance: "It supported the growth of open language models.",
    link: "https://arxiv.org/abs/2302.13971"
  }
];


const paperList = document.getElementById("paperList");
const savedList = document.getElementById("savedList");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");


let savedPapers = JSON.parse(localStorage.getItem("savedPapers")) || [];


function displayPapers(list, area) {
  area.innerHTML = "";

  list.forEach(function(paper) {
    const card = document.createElement("div");
    card.className = "card";

    let buttonText = "Save Paper";

    if (savedPapers.includes(paper.id)) {
      buttonText = "Remove Saved Paper";
    }

    card.innerHTML = `
      <h3>${paper.title}</h3>
      <p><b>Year:</b> ${paper.year}</p>
      <p><b>Topic:</b> ${paper.topic}</p>
      <p>${paper.description}</p>
      <p><b>Why it matters:</b> ${paper.importance}</p>
      <button onclick="savePaper(${paper.id})">${buttonText}</button>
      <p><a href="${paper.link}" target="_blank" rel="noopener">Read Research Paper</a></p>
    `;

    area.appendChild(card);
  });
}


function searchPapers() {
  const word = searchBox.value.toLowerCase();
  const selectedCategory = categoryBox.value;

  const result = papers.filter(function(paper) {
    const matchesName = paper.title.toLowerCase().includes(word);
    const matchesCategory =
      selectedCategory === "All" || paper.topic === selectedCategory;

    return matchesName && matchesCategory;
  });

  displayPapers(result, paperList);

  if (result.length === 0) {
    document.getElementById("noResults").textContent = "No papers found.";
  } else {
    document.getElementById("noResults").textContent = "";
  }
}


function savePaper(id) {
  if (savedPapers.includes(id)) {
    savedPapers = savedPapers.filter(function(paperId) {
      return paperId !== id;
    });
  } else {
    savedPapers.push(id);
  }

  localStorage.setItem("savedPapers", JSON.stringify(savedPapers));

  updatePage();
}


function updatePage() {
  searchPapers();

  const savedItems = papers.filter(function(paper) {
    return savedPapers.includes(paper.id);
  });

  displayPapers(savedItems, savedList);
}


function showBeginnerPath() {
  const beginnerPapers = papers.slice(0, 4);
  displayPapers(beginnerPapers, document.getElementById("beginnerList"));
}


function showTimeline() {
  const sortedPapers = [...papers].sort(function(a, b) {
    return a.year - b.year;
  });

  const timeline = document.getElementById("timelineList");

  sortedPapers.forEach(function(paper) {
    timeline.innerHTML += `
      <div class="timelineItem">
        <b>${paper.year}</b> - ${paper.title}
      </div>
    `;
  });
}


searchBox.addEventListener("input", searchPapers);
categoryBox.addEventListener("change", searchPapers);


document.getElementById("clearButton").addEventListener("click", function() {
  savedPapers = [];
  localStorage.removeItem("savedPapers");
  updatePage();
});


showBeginnerPath();
showTimeline();
updatePage();
