window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.digest = {
  "date": "20261204",
  "generatedAt": "2026-12-04T03:13:38.068Z",
  "papers": [
    {
      "title": "The Economics of LLM-Driven Program Search: What Model, Method, and Budget Achieve",
      "link": "http://arxiv.org/abs/2612.04951v1",
      "published": "2026-12-03",
      "summary": "LLM-driven program search has produced strong scientific and engineering results. Its outcome depends on three inputs, the model that proposes changes, the search method that selects parents, and the compute budget. Earlier works mostly vary one input at a time and use different computational cost units, tasks and scoring, so they cannot show how to divide a budget among them. We present, to our knowledge, the most thorough controlled evaluation of all three, spanning 20 tasks in six domains, seven search methods (three open evolutionary systems, four simple controls) and nine models from three families, all scored in one shared environment. Half the tasks, including popular ones, are too sa"
    },
    {
      "title": "Predict the Product, Not the Observation: Product-Level World Models for Coding Agents",
      "link": "http://arxiv.org/abs/2612.04946v1",
      "published": "2026-12-03",
      "summary": "World models predict how an environment changes in response to actions, helping LLM agents plan and learn. Existing agent world models mostly predict the next observation. For coding agents, however, observations often fail to reflect meaningful changes in program behavior: an edit returns the same confirmation whether or not it fixes a bug, and local tests can disagree with official outcomes. We argue that world models for coding agents should forecast the state of the product these agents build: whether the code passes official tests and how the rendered program behaves. We propose PreVision, a training approach that internalizes product-level world modeling to guide action selection. By w"
    },
    {
      "title": "GeoProblem Factory: A Visual Interaction System for Solvable and Controllable Geometric Problem Generation by Leveraging Symbolic Deduction Engine",
      "link": "http://arxiv.org/abs/2612.04943v1",
      "published": "2026-12-03",
      "summary": "We propose a novel system, GeoProblem Factory, designed to effectively generate high-quality geometry problems for intelligent education. The system enables to efficiently produce batches of geometry problems for teachers and students, either to save time and manual effort or to support personalized learning. Generating geometry problems is particularly challenging, as it requires ensuring both solvability and controllability from a pedagogical perspective. To address these issues, we adopt a state-of-the-art pipeline method based on a symbolic deduction engine and develop a visual interaction demo. This demo allows users to easily refine the generated problems through visual operations. It "
    },
    {
      "title": "NaijaWeb: Advancing Pretraining for Low-Resource Nigerian Languages with a Quality-Filtered Web Corpus",
      "link": "http://arxiv.org/abs/2612.04941v1",
      "published": "2026-12-03",
      "summary": "To advance pretraining for low-resource languages, we construct NaijaWeb, a filtered and cleaned corpus of 527.4M tokens (856,317 documents) in Hausa, Igbo and Yorùbá. We process Common Crawl snapshots from 2024 to 2026, filter and deduplicate them, and remove machine-translated localisation sites, which we screen manually. Next, we recruit native-speaker annotators to label documents as keep or drop, and train a classifier on these labels to select high-quality documents. To test this selection, we pretrain a small language model on it and on a random sample of the same size from the deduplicated pool, and compare the loss on held-out sets in the three languages: our selection has lower los"
    },
    {
      "title": "Copanion: Towards a Trustworthy Autonomous Research Agent",
      "link": "http://arxiv.org/abs/2612.04936v1",
      "published": "2026-12-03",
      "summary": "Autonomous research is attracting growing interest, with promising progress toward accelerating scientific discovery and AI research and development. However, current systems can stagnate in local exploration and produce hallucinated or insufficiently validated findings. Their expanding research trajectories also make it difficult for researchers to assess progress, scrutinize evidence, and intervene effectively. To address these challenges, we propose three core principles for Trustworthy Auto-Research: Self-Improvement, Auditability, and Human Agency. Guided by these principles, we introduce Copanion, an AI research agent that combines autonomous exploration with effective, intermittent hu"
    },
    {
      "title": "PingParty: Real-Time Coordination of Embodied Agent Teams",
      "link": "http://arxiv.org/abs/2612.04935v1",
      "published": "2026-12-03",
      "summary": "Embodied foundation-model teams are mostly evaluated in worlds that pause while agents think, isolating paused task capability while hiding the physical cost of deliberation and communication. For real-time tasks, teams must act in small time frames while agents still share private observations about the environment, creating a speed-expressiveness tension seldom covered by existing benchmarks. Our work aims to fill this gap. Here we introduce PingParty, a benchmark that tests the behavior for collaborative tasks when the world keeps running while multiple agents decide, where the action of an agent is based on an expired world state due to its own decision latency. In both a 120 Hz 2-4 play"
    },
    {
      "title": "Learning Memory Update Policies for Streaming Video Understanding through Reinforcement Learning",
      "link": "http://arxiv.org/abs/2612.04928v1",
      "published": "2026-12-03",
      "summary": "Streaming video understanding requires compact memory that preserves useful information as new observations arrive. Existing training-free methods often compress visual memory using heuristic criteria, while conventional KV-cache pruning has limited applicability to the linear-attention layers of hybrid backbones. We propose MURL (Memory Update Reinforcement Learning), a framework that learns visual-token retention policies for recursive memory updates through reinforcement learning. With the vision-language backbone frozen, a lightweight selector scores tokens from retained history and newly arrived observations. A history gate combines current contextual scores with stored importance estim"
    },
    {
      "title": "Shifted in Training, Recovered at Inference: Recentering Thinking Models in Privileged On-Policy Self-Distillation",
      "link": "http://arxiv.org/abs/2612.04920v1",
      "published": "2026-12-03",
      "summary": "On-policy self-distillation (OPSD) has recently emerged as a popular post-training method for large language models (LLMs). However, when applied directly to thinking models with long chain-of-thought reasoning, it exhibits several critical issues, particularly performance degradation, reference hallucination, and suppressed reconsideration. We identify an activation offset in the OPSD-trained student whose removal mitigates these issues, and show how to measure it: when the student and its original base model are run on a small set of shared prefixes, each consisting of a held-out question followed by a pre-written answer, their averaged residual streams over a fixed token span differ mainl"
    },
    {
      "title": "Glance: Visualising Reddit with Topics Over Time",
      "link": "http://arxiv.org/abs/2612.04910v1",
      "published": "2026-12-03",
      "summary": "As more and more information is collected on the internet, it gets harder to keep up with all the news, developments and discussions pouring in across a multitude of domains including technology, politics, health, sports, etc. and follow a topic of interest. It is even harder to translate that information into valuable insights. With Glance, our motive is to detect and keep track of emerging topics on Reddit, while extracting more useful and hidden information by leveraging user feedback and other linked content so that individuals or organizations are able to stay on top of trends, plan ahead and make data-informed decisions."
    },
    {
      "title": "CROSS-TRACE: Cost-Sensitive Linkage Auditing for Heterogeneous Security Alerts under Uncertain Evidence",
      "link": "http://arxiv.org/abs/2612.04900v1",
      "published": "2026-12-03",
      "summary": "Two security monitors may report alarms without recording whether they refer to the same event. We study the cost of checking those links before deciding whether the monitors' combined benign false-alarm rate meets a specified limit. Using constructed pairings of HAI industrial scores and CIC-IDS2017 network scores, we examine exact finite-population bounds when the second monitor's alarm total is uncertain and some linkage replies may be incorrect. A cost-sensitive planner chooses the next record to inspect, but its predictions cannot alter the conditions for a valid decision. With 400 constructed benign pairs, the same marginal alarm counts allow combined false-positive rates between 5.25%"
    }
  ],
  "ph": [
    {
      "title": "Dark Studio",
      "link": "https://www.producthunt.com/products/dark-studio",
      "published": "2026-12-02",
      "desc": "Turns AI agents into skilled video editors Discussion | Link"
    },
    {
      "title": "BiteBye",
      "link": "https://www.producthunt.com/products/bitebye",
      "published": "2026-06-01",
      "desc": "Catch nail biting in real time with your webcam Discussion | Link"
    },
    {
      "title": "athletedata MCP",
      "link": "https://www.producthunt.com/products/athletedata-mcp",
      "published": "2026-11-30",
      "desc": "Garmin, WHOOP and 40+ apps, all inside Claude and ChatGPT Discussion | Link"
    },
    {
      "title": "hiCreator",
      "link": "https://www.producthunt.com/products/hicreator",
      "published": "2026-11-23",
      "desc": "Turn a product link into a signed influencer campaign Discussion | Link"
    },
    {
      "title": "AltaSec",
      "link": "https://www.producthunt.com/products/altasec",
      "published": "2026-11-02",
      "desc": "Quality and security testing for AI chat and voice agents Discussion | Link"
    },
    {
      "title": "Rook for Agent Assurance",
      "link": "https://www.producthunt.com/products/lambdatest",
      "published": "2026-11-26",
      "desc": "Test your AI agents across workflows, tools and actions Discussion | Link"
    },
    {
      "title": "Reverbot",
      "link": "https://www.producthunt.com/products/reverbot",
      "published": "2026-12-02",
      "desc": "Voice assistant that answers in your earbuds, hands-free Discussion | Link"
    },
    {
      "title": "Backdrop",
      "link": "https://www.producthunt.com/products/backdrop",
      "published": "2026-12-01",
      "desc": "Create AI coworkers for any workflow Discussion | Link"
    },
    {
      "title": "Dockito",
      "link": "https://www.producthunt.com/products/dockito",
      "published": "2026-12-01",
      "desc": "Every document your product needs. Discussion | Link"
    },
    {
      "title": "SPHEREx Space",
      "link": "https://www.producthunt.com/products/spherex-space",
      "published": "2026-11-15",
      "desc": "Hunt for Planet Nine in NASA's infrared sky Discussion | Link"
    }
  ],
  "showhn": [
    {
      "title": "Show HN: ArchLang – floor plans as code, compiled to SVG/DXF/PDF",
      "url": "https://playground.archlang.uk/",
      "score": 195,
      "comments": 57
    },
    {
      "title": "Show HN: Nixorium – NixOS fleet management, in daily use in my school's labs",
      "url": "https://github.com/giovantenne/nixorium",
      "score": 130,
      "comments": 49
    },
    {
      "title": "Show HN: misa77 – Up to 3x faster decompression than zstd, with better ratios",
      "url": "https://github.com/welcome-to-the-sunny-side/misa77/tree/main",
      "score": 263,
      "comments": 87
    },
    {
      "title": "Show HN: ArkType 3.0 – Set-theoretic precompiled TS validator",
      "url": "https://arktype.io/docs/blog/3.0",
      "score": 38,
      "comments": 8
    },
    {
      "title": "Show HN: Simulating a 1975 dungeon board game to fix its class balance",
      "url": "https://github.com/someben/dungeon-bang",
      "score": 115,
      "comments": 44
    },
    {
      "title": "Show HN: Even More Gestures – Mac trackpad gestures with presets for 60 apps",
      "url": "https://github.com/parterburn/even-more-gestures",
      "score": 20,
      "comments": 4
    },
    {
      "title": "Show HN: Open-source guitar practice studio with stem extraction and NAM rigs",
      "url": "https://guitarist.tools",
      "score": 175,
      "comments": 54
    },
    {
      "title": "Show HN: Pryzmera – Fast PDF viewer fully rendering on the GPU",
      "url": "https://pryzmera.com/",
      "score": 161,
      "comments": 69
    },
    {
      "title": "Show HN: Fuck it – how I surrendered my privacy to agents",
      "url": "https://dthree.github.io/posts/surrendered-my-privacy-to-agents/",
      "score": 13,
      "comments": 6
    },
    {
      "title": "Show HN: Self-hosted Docker image registry. One container, two simple accounts",
      "url": "https://github.com/dellarb/registreasy",
      "score": 49,
      "comments": 32
    }
  ],
  "hn": [
    {
      "title": "I quit big tech to build with AI",
      "url": "https://drawsolve.com/blog/building-with-ai",
      "score": 161,
      "comments": 104
    },
    {
      "title": "Unmodified 748B DeepSeek-v4.1-Flash on one RTX 4090",
      "url": "https://axel-labs.com/research/deepseek-v4-1-flash-on-one-rtx-4090",
      "score": 230,
      "comments": 50
    },
    {
      "title": "How far behind are open-weight models?",
      "url": "https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html",
      "score": 550,
      "comments": 451
    },
    {
      "title": "Rex is now available to everyone",
      "url": "https://www.superlogical.com/updates/rex-available-to-everyone",
      "score": 695,
      "comments": 243
    },
    {
      "title": "Qwen4-35B-A3B",
      "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
      "score": 136,
      "comments": 23
    },
    {
      "title": "Post-quantum key exchange in Tailscale v1.106",
      "url": "https://tailscale.com/blog/pqc-key-exchange",
      "score": 340,
      "comments": 55
    },
    {
      "title": "Cloudflare will be fully post-quantum in 2027",
      "url": "https://blog.cloudflare.com/project-quantum-leap/",
      "score": 773,
      "comments": 411
    },
    {
      "title": "Laravel for COBOL",
      "url": "https://github.com/pihedy/laravel-cobol",
      "score": 393,
      "comments": 122
    },
    {
      "title": "MiniMax-M4, an open-weight, natively multimodal Mixture-of-Experts model",
      "url": "https://github.com/MiniMax-AI/MiniMax-M4",
      "score": 431,
      "comments": 148
    },
    {
      "title": "Prelude 9B open European model",
      "url": "https://openeurollm.eu/blog/prelude-announcement",
      "score": 827,
      "comments": 207
    },
    {
      "title": "How to hard-fork to save most funds in a quantum emergency (2024)",
      "url": "https://ethresear.ch/t/how-to-hard-fork-to-save-most-users-funds-in-a-quantum-emergency/18901",
      "score": 139,
      "comments": 46
    },
    {
      "title": "Man hooks up his 1994 Jeep Cherokee to ChatGPT",
      "url": "https://www.thedrive.com/news/man-hooks-up-his-1994-jeep-cherokee-to-chatgpt-and-the-results-are-astounding",
      "score": 184,
      "comments": 103
    }
  ],
  "hf": [
    {
      "id": "Amazon-FMR/Ergo",
      "url": "https://huggingface.co/Amazon-FMR/Ergo",
      "likes": 2044,
      "downloads": 10312
    },
    {
      "id": "baidu/Unlimited-SVG",
      "url": "https://huggingface.co/baidu/Unlimited-SVG",
      "likes": 1612,
      "downloads": 20060
    },
    {
      "id": "thinkingmachines/Inkling-2-Mini",
      "url": "https://huggingface.co/thinkingmachines/Inkling-2-Mini",
      "likes": 4045,
      "downloads": 300528
    },
    {
      "id": "Qwen/Qwen4-35B-A3B",
      "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
      "likes": 684,
      "downloads": 12
    },
    {
      "id": "prism-ml/Ternary-Bonsai-2.5-27B-GGUF",
      "url": "https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF",
      "likes": 1178,
      "downloads": 962541
    },
    {
      "id": "kandinskylab/Kandinsky-ImageSR-2.0",
      "url": "https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0",
      "likes": 662,
      "downloads": 7870
    },
    {
      "id": "Lightricks/LTX-2.5",
      "url": "https://huggingface.co/Lightricks/LTX-2.5",
      "likes": 13949,
      "downloads": 3030400
    },
    {
      "id": "ibm-granite/granite-docling-v2-2b",
      "url": "https://huggingface.co/ibm-granite/granite-docling-v2-2b",
      "likes": 425,
      "downloads": 6054
    }
  ],
  "github": [
    {
      "name": "wrong-nebula/forma",
      "url": "https://github.com/wrong-nebula/forma",
      "stars": 5450,
      "desc": "A 1.2 MB pure-Rust rewrite of headless Blender built for AI agents — 3D B-rep modeling engine, CLI, and MCP server"
    },
    {
      "name": "mxhm11cr/WSM",
      "url": "https://github.com/mxhm11cr/WSM",
      "stars": 2325,
      "desc": "Run macOS applications on your Windows desktop, with a background runtime and integrated app windows."
    },
    {
      "name": "luka0x12/Lyra",
      "url": "https://github.com/luka0x12/Lyra",
      "stars": 691,
      "desc": "A 326M-parameter decoder-only Transformer trained from scratch on 6.4B tokens using a single RTX 3060 Ti. Includes the f"
    },
    {
      "name": "RX-003/g1-multiline-research",
      "url": "https://github.com/RX-003/g1-multiline-research",
      "stars": 449,
      "desc": "Google One 多商品订阅链路复现笔记：AI 可执行手册 + 踩坑清单"
    },
    {
      "name": "GTA-VI-Port-Download/.github",
      "url": "https://github.com/GTA-VI-Port-Download/.github",
      "stars": 400,
      "desc": "Grand Theft Auto VI takes players to Leonida, a fictional state inspired by Florida, where sun-soaked coastlines meet cr"
    },
    {
      "name": "matheusmongarde/zapflow",
      "url": "https://github.com/matheusmongarde/zapflow",
      "stars": 324,
      "desc": "🤖 Seu WhatsApp virou CRM. Grátis e open source: atendimento, funil Kanban, Pix, agenda e agentes de IA (Claude, GPT, Ge"
    },
    {
      "name": "TeacherPinpoint/LocalSend",
      "url": "https://github.com/TeacherPinpoint/LocalSend",
      "stars": 216,
      "desc": "Open-source AirDrop alternative. Encrypted device-to-device transfers over the local network — no server, no account, no"
    },
    {
      "name": "ObsidianPacker/Stirling-PDF",
      "url": "https://github.com/ObsidianPacker/Stirling-PDF",
      "stars": 215,
      "desc": "Privacy-first PDF toolbox with 50+ tools: merge, split, compress, OCR, convert, sign and redact. Runs 100% locally on Wi"
    },
    {
      "name": "cementostrichsport/Optimizer",
      "url": "https://github.com/cementostrichsport/Optimizer",
      "stars": 214,
      "desc": "Portable Windows tweaker: disable telemetry, manage services and startup, remove preinstalled apps, edit hosts, switch D"
    },
    {
      "name": "PrivateInverter/ComfyUI",
      "url": "https://github.com/PrivateInverter/ComfyUI",
      "stars": 214,
      "desc": "Node-based GUI, API and backend for diffusion models. Build image, video and audio pipelines on a graph and run them 100"
    }
  ],
  "ai": [
    {
      "name": "BarrierPupa58/Upscayl",
      "url": "https://github.com/BarrierPupa58/Upscayl",
      "stars": 214,
      "desc": "Free AI image upscaler for Windows. Real-ESRGAN models, GPU acceleration and batch mode. Upscale 4× (or 16×) offline wit"
    }
  ],
  "errors": []
};
