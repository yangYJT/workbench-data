window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.digest = {
  "date": "20261204",
  "generatedAt": "2026-12-03T16:26:04.569Z",
  "papers": [
    {
      "title": "Grounded Policy Learning for Computer Use Agents",
      "link": "http://arxiv.org/abs/2612.04357v1",
      "published": "2026-12-02",
      "summary": "Multi-modal large language models have given rise to computer use agents (CUAs) that perceive screenshots and operate real desktop applications over long horizons. However, these agents frequently take actions that are plausible for the task at hand but not grounded in the given screen. We attribute this behavior to imitation learning on human demonstrations, in which nearly every action has its intended effect. The agent can therefore predict the next action from the instruction and its previous actions without reading the current screen. To address this, we introduce Grounded Policy Learning (GPL), a simple, yet effective reinforcement learning framework that rewards a CUA for actions that"
    },
    {
      "title": "FLIP: Fast and Accurate Global Lipschitz Estimation for Large Feedforward Networks",
      "link": "http://arxiv.org/abs/2612.04353v1",
      "published": "2026-12-02",
      "summary": "The Lipschitz constant of neural networks is widely used in robustness, control, generalization bounds, and training stability. As modern neural networks continue to scale, existing methods for Lipschitz estimation are either very time-consuming or overly loose. In this work, we focus on both fast and accurate Lipschitz estimation for large feedforward neural networks. We first reformulate the well-known semidefinite program (SDP) framework into an explicit recursive form, and introduce a key theoretical result, bound backpropagation: the SDP objective has upper and lower bounds that can be propagated backward along the recursive computation graph and depend only on partial variables. Levera"
    },
    {
      "title": "Double Conditioning Architecture: A Hybrid Neural Approach for Refining Multi-Horizon Demand Forecasts",
      "link": "http://arxiv.org/abs/2612.04348v1",
      "published": "2026-12-02",
      "summary": "Multi-horizon demand forecasting presents challenges related to temporal accuracy and cumulative demand volume estimation, even when forecasts are already available. This study proposes Double Conditioning Architecture (DCA), a hybrid and modular neural architecture designed to refine existing forecasts through double conditioning, volumetric adjustment, and deviation control relative to an external predictive signal. The evaluation involved nine heterogeneous datasets, three temporal partitions, and a twelve-period forecasting horizon, considering three neural configurations: DNN- LSTM-DCA, TCN-Transformer-DCA, and TSMixer-TimeXer-DCA. The initial predictive signal was obtained using Overal"
    },
    {
      "title": "SpatialDarwin: Harness Evolution for Spatial Reasoning",
      "link": "http://arxiv.org/abs/2612.04338v1",
      "published": "2026-12-02",
      "summary": "Spatial reasoning remains challenging for frontier vision-language models (VLMs). Recent hand-designed harnesses substantially improve spatial reasoning, suggesting that much of the gap is procedural, not perceptual: the model often sees the right evidence but combines it wrongly. We study whether autonomous harness evolution, which has improved other reasoning-heavy tasks, can close this gap, and what it discovers when it does. In SpatialDarwin, a VLM coding agent evolves the spatial reasoning harness around a frozen policy under three conditions: prompt-alone, prompt-and-tools, and prompt + tools + code. Evolution improves held-out performance in every condition. Across independent runs, t"
    },
    {
      "title": "Inferring cognitive profiles with cognition-conditioned deep inverse planning",
      "link": "http://arxiv.org/abs/2612.04336v1",
      "published": "2026-12-02",
      "summary": "Bounded rationality proposes that humans think and act as best they can given limited cognitive resources. For example, to solve complex problems, people routinely engage in subtasking, in which they chain together solutions to simpler subtasks. But the boundedly rational solution to a task depends on a person's cognitive profile, the individual factors that determine what they find rewarding or cognitively effortful. This makes it hard to use bounded rationality to analyze human behavior in naturalistic tasks, as it requires computing optimal solutions under many different candidate profiles. Our method, cognition-conditioned deep inverse planning (CCDIP), addresses this by training a singl"
    },
    {
      "title": "AfterMath: Predicting 3D World Motion from Human and Robot Actions",
      "link": "http://arxiv.org/abs/2612.04328v1",
      "published": "2026-12-02",
      "summary": "Anticipating how the world will respond to our actions is a central aspect of physical intelligence. We study this problem through action-conditioned 3D point trajectory prediction: given an initial image, its 3D pointmap, and a sequence of intended human or robot motions, we predict how points in the scene will move. We present AfterMath, which repurposes a pretrained video diffusion backbone to forecast these trajectories in a single forward pass, without iterative denoising. On a single RTX PRO 6000 Blackwell, AfterMath forecasts 21 future frames in one second, with peak GPU memory usage of 8.7 GB. We represent actions through the 3D surface geometry of human hands and robot arms, providi"
    },
    {
      "title": "Actor-Critic Neural Control Barrier Functions for Metric Temporal Logic Tasks",
      "link": "http://arxiv.org/abs/2612.04327v1",
      "published": "2026-12-02",
      "summary": "Recent works have developed control barrier function (CBF) based methods for enforcing safety and temporal constraints in robotic systems. However, synthesizing feedback controllers for nonlinear systems under metric temporal logic specifications remains challenging, due to the stringent timing requirements in metric temporal logic. The problem is especially difficult when both the controller and the certificate for satisfying the formula must be learned from data. In this paper, we propose an Actor-Critic Neural Control Barrier Function (AC-CBF) framework for jointly learning feedback policies and neural CBF certificates that satisfy a subclass of metric temporal logic tasks. We focus on sp"
    },
    {
      "title": "Rebalance to Retrieve: Closed-Loop Semantic Supplementation for Image-Text Matching",
      "link": "http://arxiv.org/abs/2612.04324v1",
      "published": "2026-12-02",
      "summary": "Image-text matching compares two representations tacitly assumed to describe the same content at comparable granularity. They usually do not: a caption names a handful of concepts while its image affords many more, or the reverse. We formalise this as semantic coverage imbalance and make it measurable. Our Coverage-Balance Estimator projects both modalities onto one shared dictionary of dynamic semantic atoms and combines a mass gap with a content gap. We instantiate the balance estimator using a lever-inspired formulation in which own-side salience supplies the arm and cross-modal support supplies the force, yielding a statistic that is provably symmetric, approximately scale-invariant, exa"
    },
    {
      "title": "What the Judge Sees Decides What It Measures: Checking Training Labels with LLM Judges on Verifiable Financial QA",
      "link": "http://arxiv.org/abs/2612.04322v1",
      "published": "2026-12-02",
      "summary": "LLM judges and model agreement are increasingly used as inexpensive substitutes for answer keys, yet it is often unclear what these signals actually measure. We study this question using 19,269 financial QA items whose reference answers can be verified by executing their calculations, together with constructed wrong answers. Five LLM judges score answer support and question determinacy. We find that what a judge sees can change the construct it measures. When the stated answer is visible, a question intended to measure whether the context determines a unique answer also discriminates correct from wrong answers; for the larger tested judges, its normalized wrong-answer discrimination reaches "
    },
    {
      "title": "Unwrite: Deleting Records from Linear Attention Memory without Replay",
      "link": "http://arxiv.org/abs/2612.04321v1",
      "published": "2026-12-02",
      "summary": "Deleting a record read at inference time is important for language model assistants when a user has entered wrong or sensitive information. Softmax attention can drop the keys and values of the record, but linear attention mixes every token into fixed-size recurrent states without per-token entries. We identify two limitations of the existing remedies: (i) replay reprocesses everything read after the record, and (ii) cheaper remedies subtract a difference saved when the record is read and miss the record's effect on later tokens. We propose Unwrite, which addresses both limitations by maintaining the record-free state alongside the model as it reads the text. Specifically, Unwrite runs the m"
    }
  ],
  "ph": [
    {
      "title": "Wiro AI",
      "link": "https://www.producthunt.com/products/wiro-ai",
      "published": "2026-11-20",
      "desc": "AI agents with their own computer do the work you outsource Discussion | Link"
    },
    {
      "title": "siliXon",
      "link": "https://www.producthunt.com/products/silixon",
      "published": "2026-12-02",
      "desc": "Design and order circuit boards from ChatGPT or Claude Discussion | Link"
    },
    {
      "title": "Eevi",
      "link": "https://www.producthunt.com/products/eevi",
      "published": "2026-12-01",
      "desc": "An AI language tutor you talk with, now with Apple CarPlay Discussion | Link"
    },
    {
      "title": "Capstacker",
      "link": "https://www.producthunt.com/products/capstacker",
      "published": "2026-12-02",
      "desc": "Hire execs and senior talent. Pay on results. Discussion | Link"
    },
    {
      "title": "CreateOS Sandbox OSS",
      "link": "https://www.producthunt.com/products/createos",
      "published": "2026-12-01",
      "desc": "Open-source sandboxes for AI agents. Fast and secure. Discussion | Link"
    },
    {
      "title": "Faraday for iPhone",
      "link": "https://www.producthunt.com/products/faraday-4",
      "published": "2026-11-30",
      "desc": "The quickest, most organised inbox ever built. Now on iOS! Discussion | Link"
    },
    {
      "title": "Dark Studio",
      "link": "https://www.producthunt.com/products/dark-studio",
      "published": "2026-12-02",
      "desc": "Turns AI agents into skilled video editors Discussion | Link"
    },
    {
      "title": "Waku Agent",
      "link": "https://www.producthunt.com/products/waku-one",
      "published": "2026-12-02",
      "desc": "Say it once on your phone, and every AI agent remembers Discussion | Link"
    },
    {
      "title": "Rook for Agent Assurance",
      "link": "https://www.producthunt.com/products/lambdatest",
      "published": "2026-11-26",
      "desc": "Test your AI agents across workflows, tools and actions Discussion | Link"
    },
    {
      "title": "hiCreator",
      "link": "https://www.producthunt.com/products/hicreator",
      "published": "2026-11-23",
      "desc": "Turn a product link into a signed influencer campaign Discussion | Link"
    }
  ],
  "showhn": [
    {
      "title": "Show HN: ArchLang – floor plans as code, compiled to SVG/DXF/PDF",
      "url": "https://playground.archlang.uk/",
      "score": 61,
      "comments": 20
    },
    {
      "title": "Show HN: Nixorium – NixOS fleet management, in daily use in my school's labs",
      "url": "https://github.com/giovantenne/nixorium",
      "score": 17,
      "comments": 13
    },
    {
      "title": "Show HN: misa77 – Up to 3x faster decompression than zstd, with better ratios",
      "url": "https://github.com/welcome-to-the-sunny-side/misa77/tree/main",
      "score": 168,
      "comments": 55
    },
    {
      "title": "Show HN: Simulating a 1975 dungeon board game to fix its class balance",
      "url": "https://github.com/someben/dungeon-bang",
      "score": 71,
      "comments": 18
    },
    {
      "title": "Show HN: HyScribe – A drop-in replacement for WordPress, written in Rust",
      "url": "https://github.com/hyscaler/HyScribe",
      "score": 76,
      "comments": 58
    },
    {
      "title": "Show HN: Firakit, 793 two-tone SVG icons and name-based SVG avatars",
      "url": "https://firicon.vercel.app",
      "score": 2,
      "comments": 0
    },
    {
      "title": "Show HN: Fuck it – how I surrendered my privacy to agents",
      "url": "https://dthree.github.io/posts/surrendered-my-privacy-to-agents/",
      "score": 4,
      "comments": 0
    },
    {
      "title": "Show HN: Open-source guitar practice studio with stem extraction and NAM rigs",
      "url": "https://guitarist.tools",
      "score": 167,
      "comments": 51
    },
    {
      "title": "Show HN: Who owes whom in the AI buildout, mapped from SEC filings",
      "url": "https://data.beetl.io/ai-bubble/",
      "score": 2,
      "comments": 0
    },
    {
      "title": "Show HN: Sprite32 – Open-source diffusion model for 32×32 sprites, from scratch",
      "url": "https://sprite32.com",
      "score": 2,
      "comments": 1
    }
  ],
  "hn": [
    {
      "title": "Bayer's 'Feed a Bee' campaign was used to fight bee protections",
      "url": "https://www.grilled.media/feed-a-bee/",
      "score": 194,
      "comments": 57
    },
    {
      "title": "Cloudflare will be fully post-quantum in 2027",
      "url": "https://blog.cloudflare.com/project-quantum-leap/",
      "score": 412,
      "comments": 206
    },
    {
      "title": "I wish we’d stop talking about how we’re going to cure cancer",
      "url": "https://www.science.org/content/blog-post/stop-it-just-stop-it",
      "score": 945,
      "comments": 498
    },
    {
      "title": "Transferring Human Thoughts into Qwen",
      "url": "https://ruxytrace.com/research/thought-transfer/",
      "score": 91,
      "comments": 29
    },
    {
      "title": "NSA advises immediate transition to post-quantum cryptography",
      "url": "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/",
      "score": 2578,
      "comments": 1226
    },
    {
      "title": "Show HN: ArchLang – floor plans as code, compiled to SVG/DXF/PDF",
      "url": "https://playground.archlang.uk/",
      "score": 61,
      "comments": 20
    },
    {
      "title": "Show HN: Nixorium – NixOS fleet management, in daily use in my school's labs",
      "url": "https://github.com/giovantenne/nixorium",
      "score": 17,
      "comments": 13
    },
    {
      "title": "Anatomy of an AI Kill Chain",
      "url": "https://ai-killchain.airwars.org",
      "score": 412,
      "comments": 307
    },
    {
      "title": "Show HN: misa77 – Up to 3x faster decompression than zstd, with better ratios",
      "url": "https://github.com/welcome-to-the-sunny-side/misa77/tree/main",
      "score": 168,
      "comments": 55
    },
    {
      "title": "Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth",
      "url": "https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html",
      "score": 943,
      "comments": 209
    },
    {
      "title": "Show HN: Simulating a 1975 dungeon board game to fix its class balance",
      "url": "https://github.com/someben/dungeon-bang",
      "score": 71,
      "comments": 18
    },
    {
      "title": "What to Make of the NSA Advisory",
      "url": "https://words.filippo.io/nsa-advisory/",
      "score": 1072,
      "comments": 310
    }
  ],
  "hf": [
    {
      "id": "Amazon-FMR/Ergo",
      "url": "https://huggingface.co/Amazon-FMR/Ergo",
      "likes": 1878,
      "downloads": 10312
    },
    {
      "id": "baidu/Unlimited-SVG",
      "url": "https://huggingface.co/baidu/Unlimited-SVG",
      "likes": 1511,
      "downloads": 20060
    },
    {
      "id": "thinkingmachines/Inkling-2-Mini",
      "url": "https://huggingface.co/thinkingmachines/Inkling-2-Mini",
      "likes": 3972,
      "downloads": 300528
    },
    {
      "id": "prism-ml/Ternary-Bonsai-2.5-27B-GGUF",
      "url": "https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF",
      "likes": 1117,
      "downloads": 962541
    },
    {
      "id": "kandinskylab/Kandinsky-ImageSR-2.0",
      "url": "https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0",
      "likes": 596,
      "downloads": 7870
    },
    {
      "id": "ISTA-DASLab/Inkling-2-Mini-GSQ-RCO-GGUF",
      "url": "https://huggingface.co/ISTA-DASLab/Inkling-2-Mini-GSQ-RCO-GGUF",
      "likes": 470,
      "downloads": 261617
    },
    {
      "id": "Lightricks/LTX-2.5",
      "url": "https://huggingface.co/Lightricks/LTX-2.5",
      "likes": 13856,
      "downloads": 3030400
    },
    {
      "id": "SulphurAI/Sulphur-3",
      "url": "https://huggingface.co/SulphurAI/Sulphur-3",
      "likes": 1356,
      "downloads": 1189108
    }
  ],
  "github": [
    {
      "name": "wrong-nebula/forma",
      "url": "https://github.com/wrong-nebula/forma",
      "stars": 3695,
      "desc": "A 1.2 MB pure-Rust rewrite of headless Blender built for AI agents — 3D B-rep modeling engine, CLI, and MCP server"
    },
    {
      "name": "mxhm11cr/WSM",
      "url": "https://github.com/mxhm11cr/WSM",
      "stars": 1950,
      "desc": "Run macOS applications on your Windows desktop, with a background runtime and integrated app windows."
    },
    {
      "name": "SandBar-developer/VIctory-SandBar",
      "url": "https://github.com/SandBar-developer/VIctory-SandBar",
      "stars": 328,
      "desc": "VIctory continued: a unified-memory / resizable-BAR memory model for running an Xbox Series title on PC (D3D12)"
    },
    {
      "name": "matheusmongarde/zapflow",
      "url": "https://github.com/matheusmongarde/zapflow",
      "stars": 305,
      "desc": "🤖 Seu WhatsApp virou CRM. Grátis e open source: atendimento, funil Kanban, Pix, agenda e agentes de IA (Claude, GPT, Ge"
    },
    {
      "name": "theNetworkChuck/the-burrow",
      "url": "https://github.com/theNetworkChuck/the-burrow",
      "stars": 237,
      "desc": "A local-first family portal and 1920x1080 kitchen wall dashboard you can run anywhere and shape with AI."
    },
    {
      "name": "RyouDYFZ/RecognizeMe",
      "url": "https://github.com/RyouDYFZ/RecognizeMe",
      "stars": 221,
      "desc": "Unlock your Mac with a glance👀"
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
    },
    {
      "name": "yaojingang/boss-ai",
      "url": "https://github.com/yaojingang/boss-ai",
      "stars": 49,
      "desc": "BOSS AI｜团队 AI 工作台账与 OKR 目标管理。汇总 Codex、Claude Code 用量、任务与产出，支持日报、价值评估、Git / Skill / Agent 接入和企业独立部署。"
    }
  ],
  "errors": []
};
