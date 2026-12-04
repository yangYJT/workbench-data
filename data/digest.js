window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.digest = {
  "date": "20261204",
  "generatedAt": "2026-12-04T13:51:47.798Z",
  "papers": [
    {
      "title": "Agentic Geometric Perception",
      "link": "http://arxiv.org/abs/2612.06322v1",
      "published": "2026-12-03",
      "summary": "AI agents enable a new paradigm of problem solving in which they dynamically compose tools, inspect intermediate results, and adapt their strategies rather than following a fixed procedure. We explore this capability in geometric perception, the recovery of 3D structure and motion from visual observations, where images and videos captured in the wild may require different sources of evidence and reasoning strategies. Existing methods, whether feed-forward, optimization-based, or their combination, follow inference procedures designed in advance, limiting their ability to handle unexpected inputs and to correct errors. We introduce Agentic Geometric Perception, a formulation in which an agent"
    },
    {
      "title": "Linear? Representation? Hypothesis?",
      "link": "http://arxiv.org/abs/2612.06321v1",
      "published": "2026-12-03",
      "summary": "Uses of the linear representation hypothesis (LRH) combine different, often implicit assumptions about what \"linear\" and \"representation\" mean, yielding hypotheses with distinct empirical claims. Building on prior work, we develop a framework that organizes these claims into seven categories and defines assessment criteria for each. Applying these criteria clarifies when studies invoking the LRH provide evidence for the same claim and when they address different questions. The evidence broadly supports linear decodability, with more variable findings for geometry, transfer, and behavioral control. We illustrate these distinctions through experiments on number representations, finding accurat"
    },
    {
      "title": "Learning to Learn Experiential Knowledge",
      "link": "http://arxiv.org/abs/2612.06319v1",
      "published": "2026-12-03",
      "summary": "Language models remain limited at improving across a stream of tasks by learning from experience. We study experiential knowledge accumulation: converting earlier task trajectories into reusable knowledge in free-form text that improves performance on later tasks. Although memory harnesses and workflows are effective, they are insufficient alone: models often fail to abstract rules or procedures that are salient for reuse, and instead record task-specific details that do not generalize to future tasks. We therefore propose to learn the memory update policy from outcomes on later tasks, using a minimal harness that leaves the model free to decide what to retain. Our method, NoteTaker, trains "
    },
    {
      "title": "LiteCa: Memory-Efficient Feature Caching for Diffusion Acceleration",
      "link": "http://arxiv.org/abs/2612.06318v1",
      "published": "2026-12-03",
      "summary": "Feature caching accelerates Diffusion Transformers (DiTs) by reusing intermediate features across timesteps. Recently, forecasting-based methods have shown that module features evolve predictably across timesteps, enabling temporal extrapolation for feature forecasting. However, storing module-level features and their historical states introduces substantial cache memory overhead. To solve this problem, we propose LiteCa, a training-free and plug-and-play memory-efficient feature caching framework. We observe that the Adaptive Layer Normalization (AdaLN) modulation parameters exhibit a low-rank structure, enabling LiteCa to build a more compact cache representation with an adjustable rank fo"
    },
    {
      "title": "Training Expressive Video Diffusion World Models from Scratch in Under 50 GPU Hours",
      "link": "http://arxiv.org/abs/2612.06312v1",
      "published": "2026-12-03",
      "summary": "Autoregressive video diffusion has emerged as a promising approach for training expressive world models which can simulate complex interactions in dynamic environments. However, existing video diffusion models are typically highly expensive to train, which can often limit open-source research to fine-tuning of existing models or inference-time approaches with limited flexibility. In this work, we introduce WDDQ, a computationally efficient training recipe for a world model for Minecraft. In particular, we develop an autoencoder with a highly compressed latent space, a high-fidelity causal diffusion decoder, and a world model architecture combining an efficient masked predictor with a diffusi"
    },
    {
      "title": "Introspective Features for Failure Prediction in Vision-Language-Action Models",
      "link": "http://arxiv.org/abs/2612.06308v1",
      "published": "2026-12-03",
      "summary": "Existing approaches for failure prediction in vision-language-action models (VLAs) rely on information derived from policy inputs, outputs, and latent representations. However, the predictive value of relationships among internal signals, such as attention weights, value vectors, and hidden states, and their evolution during execution remains underexplored. We hypothesize that these patterns can support early and accurate prediction of a VLA's eventual failure. To capture these patterns, we introduce WAIT features, a set of hypothesis-driven introspective features organized around four categories: World Sensitivity, Attention-Attribution Agreement, Internal Coordination, and Temporal Consist"
    },
    {
      "title": "MINDI: The Missing Instance Dimension in Visual Foundation Models",
      "link": "http://arxiv.org/abs/2612.06304v1",
      "published": "2026-12-03",
      "summary": "Modern visual foundation models have demonstrated remarkable semantic representation capabilities. Yet, their dense features often lack the instance-level discrimination needed to separate individual objects, particularly those belonging to the same category. As a result, extracting instance-level predictions from frozen backbones commonly requires sophisticated task-specific decoders. We challenge this paradigm with MINDI, a representation-learning framework that explicitly incorporates category-agnostic instance discrimination into visual foundation models while preserving their semantic capabilities. By jointly optimizing instance discrimination and semantic knowledge distillation, MINDI "
    },
    {
      "title": "Self-Reinforcing Creativity in Diffusion Generative Models",
      "link": "http://arxiv.org/abs/2612.06302v1",
      "published": "2026-12-03",
      "summary": "Creativity is commonly understood as the production of content that is both novel and meaningful. While existing diffusion models can synthesize images that appear to generalize beyond the training data, their creative capacity remains limited. In this paper, we present a method for fine-tuning a diffusion model to generate highly creative image samples that extend beyond its initial output distribution. This is achieved by rewarding the model for generating images that are perceptually distant from its original outputs, using a distance function derived from the model itself. At the same time, we keep its distribution close to the pre-trained one through a KL penalty. Despite using no exter"
    },
    {
      "title": "RoboLINE: Learning Interaction-Aware Navigation from Egocentric Human Videos",
      "link": "http://arxiv.org/abs/2612.06297v1",
      "published": "2026-12-03",
      "summary": "For general-purpose and humanoid robots to be useful in human-centric worlds (e.g., homes, clinics, and offices), they must be able to navigate safely in dynamic, multi-person environments and interact with people during an ongoing task. While existing works study social navigation or conversational interaction in isolation, we address both together and formulate this fundamental capability as interaction-aware navigation, pursuing a destination while orienting toward live speakers within a natural reaction window even when the speaker is independent of the destination. We present RoboLINE, the first multimodal framework for learning this task. Learning this capability presents three key cha"
    },
    {
      "title": "Not All Tokens Are Worth Seeing: The Role of Background Tokens in Object-Centric Video Reasoning",
      "link": "http://arxiv.org/abs/2612.06293v1",
      "published": "2026-12-03",
      "summary": "Many visual question answering (VQA) tasks on video depend on how specific objects move, change and interact, such as which one moved, what hit it, how many landed in a basket, or whether what happened was physically plausible. A person could answer such questions from a clip that shows only the objects, with everything else blanked out. Is that enough for a video language model (VLM), and if not, what else does it need to see? To address this question, we analyze object-centric reasoning in VLMs, tracing which visual tokens carry information about individual objects. For this analysis, we build two synthetic video benchmarks with training splits and exact per-object masks, one on physical p"
    }
  ],
  "ph": [
    {
      "title": "SoduWork",
      "link": "https://www.producthunt.com/products/soduwork",
      "published": "2026-11-03",
      "desc": "AI that works for every role Discussion | Link"
    },
    {
      "title": "finerd split",
      "link": "https://www.producthunt.com/products/finerd-split",
      "published": "2026-11-27",
      "desc": "An AI agent for splitting expenses in your group chat Discussion | Link"
    },
    {
      "title": "Pictory",
      "link": "https://www.producthunt.com/products/pictory",
      "published": "2026-11-27",
      "desc": "Make complete videos in Pictory, Claude, or ChatGPT Discussion | Link"
    },
    {
      "title": "Otari by Mozilla AI",
      "link": "https://www.producthunt.com/products/mozilla-ai",
      "published": "2026-07-02",
      "desc": "Every model and tool your agents need Discussion | Link"
    },
    {
      "title": "Dots for ChatGPT Plus",
      "link": "https://www.producthunt.com/products/dots-by-openai",
      "published": "2026-12-03",
      "desc": "Your always-on AI agent now available on ChatGPT Plus Discussion | Link"
    },
    {
      "title": "Google Search Console AI Insights",
      "link": "https://www.producthunt.com/products/google",
      "published": "2026-12-02",
      "desc": "Track your website's visibility in Google AI Search Discussion | Link"
    },
    {
      "title": "Mikama for Stripe",
      "link": "https://www.producthunt.com/products/mikama-for-stripe",
      "published": "2026-11-04",
      "desc": "Turn your Stripe Dashboard into a full set of books Discussion | Link"
    },
    {
      "title": "Duospot",
      "link": "https://www.producthunt.com/products/duospot",
      "published": "2026-12-03",
      "desc": "Leave a photo in the spot it was taken Discussion | Link"
    },
    {
      "title": "Capies",
      "link": "https://www.producthunt.com/products/capies",
      "published": "2026-12-03",
      "desc": "Your desktop companion for a smoother workflow Discussion | Link"
    },
    {
      "title": "Zeniscan",
      "link": "https://www.producthunt.com/products/zeniscan",
      "published": "2026-11-27",
      "desc": "Accessibility risk scan & AI agent readiness, in 5 minutes Discussion | Link"
    }
  ],
  "showhn": [
    {
      "title": "Show HN: Everglow – a private AI journal for iPhone that cites your own entries",
      "url": "https://apps.apple.com/us/app/everglow-ai-journal-diary/id6775044981",
      "score": 3,
      "comments": 1
    },
    {
      "title": "Show HN: ArchLang – floor plans as code, compiled to SVG/DXF/PDF",
      "url": "https://playground.archlang.uk/",
      "score": 252,
      "comments": 67
    },
    {
      "title": "Show HN: Custom X64-86 Operating System Written from Scratch",
      "url": "https://github.com/adriantips/boltossource",
      "score": 52,
      "comments": 28
    },
    {
      "title": "Show HN: misa77 – Up to 3x faster decompression than zstd, with better ratios",
      "url": "https://github.com/welcome-to-the-sunny-side/misa77/tree/main",
      "score": 275,
      "comments": 89
    },
    {
      "title": "Show HN: Nixorium – NixOS fleet management, in daily use in my school's labs",
      "url": "https://github.com/giovantenne/nixorium",
      "score": 144,
      "comments": 52
    },
    {
      "title": "Show HN: Taskusanakirja – fastest Finnish to English dictionary",
      "url": "https://taskusanakirja.com/",
      "score": 3,
      "comments": 0
    },
    {
      "title": "Show HN: Simulating a 1975 dungeon board game to fix its class balance",
      "url": "https://github.com/someben/dungeon-bang",
      "score": 121,
      "comments": 47
    },
    {
      "title": "Show HN: ArkType 3.0 – Set-theoretic precompiled TS validator",
      "url": "https://arktype.io/docs/blog/3.0",
      "score": 46,
      "comments": 13
    },
    {
      "title": "Show HN: Even More Gestures – Mac trackpad gestures with presets for 60 apps",
      "url": "https://github.com/parterburn/even-more-gestures",
      "score": 23,
      "comments": 5
    },
    {
      "title": "Show HN: Open-source guitar practice studio with stem extraction and NAM rigs",
      "url": "https://guitarist.tools",
      "score": 181,
      "comments": 56
    }
  ],
  "hn": [
    {
      "title": "Why Aren't We Working Less?",
      "url": "https://teodordermendzhiev.com/writing/why-arent-we-working-less/",
      "score": 29,
      "comments": 7
    },
    {
      "title": "How I almost found the eMudhra d=4 Private Key",
      "url": "https://blog.hboeck.de/archives/910-How-I-almost-found-the-eMudhra-d4-Private-Key.html",
      "score": 200,
      "comments": 35
    },
    {
      "title": "An OS with no threads: The Actor Model",
      "url": "https://www.timdbg.com/posts/dbgos-actor-model/",
      "score": 124,
      "comments": 55
    },
    {
      "title": "Avoiding embarrassment is getting expensive",
      "url": "https://tornikeo.com/avoiding-embarrassment/",
      "score": 207,
      "comments": 120
    },
    {
      "title": "Keeping HTTPS Connections Safe in Chrome",
      "url": "https://blog.google/security/keeping-https-connections-safe-in-chrome/",
      "score": 352,
      "comments": 189
    },
    {
      "title": "Got PQC?",
      "url": "https://www.gotpqc.com",
      "score": 25,
      "comments": 7
    },
    {
      "title": "How far behind are open-weight models?",
      "url": "https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html",
      "score": 720,
      "comments": 570
    },
    {
      "title": "Rex is now available to everyone",
      "url": "https://www.superlogical.com/updates/rex-available-to-everyone",
      "score": 941,
      "comments": 326
    },
    {
      "title": "Intellectual Debt After Generative AI",
      "url": "https://www.noemamag.com/intellectual-debt-after-generative-ai/",
      "score": 254,
      "comments": 213
    },
    {
      "title": "Memtest86+ v9.10 adds NUMA support for multi-socket servers",
      "url": "https://github.com/memtest86plus/memtest86plus/releases/tag/v9.10",
      "score": 117,
      "comments": 4
    },
    {
      "title": "Unmodified 748B DeepSeek-v4.1-Flash on one RTX 4090",
      "url": "https://axel-labs.com/research/deepseek-v4-1-flash-on-one-rtx-4090",
      "score": 359,
      "comments": 88
    },
    {
      "title": "I quit big tech to build with AI",
      "url": "https://drawsolve.com/blog/building-with-ai",
      "score": 693,
      "comments": 346
    }
  ],
  "hf": [
    {
      "id": "Qwen/Qwen4-35B-A3B",
      "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
      "likes": 3212,
      "downloads": 12
    },
    {
      "id": "Amazon-FMR/Ergo",
      "url": "https://huggingface.co/Amazon-FMR/Ergo",
      "likes": 2138,
      "downloads": 10312
    },
    {
      "id": "baidu/Unlimited-SVG",
      "url": "https://huggingface.co/baidu/Unlimited-SVG",
      "likes": 1711,
      "downloads": 20060
    },
    {
      "id": "unsloth/Qwen4-35B-A3B-GGUF",
      "url": "https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF",
      "likes": 970,
      "downloads": 0
    },
    {
      "id": "thinkingmachines/Inkling-2-Mini",
      "url": "https://huggingface.co/thinkingmachines/Inkling-2-Mini",
      "likes": 4091,
      "downloads": 300528
    },
    {
      "id": "prism-ml/Ternary-Bonsai-2.5-27B-GGUF",
      "url": "https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF",
      "likes": 1194,
      "downloads": 962541
    },
    {
      "id": "kandinskylab/Kandinsky-ImageSR-2.0",
      "url": "https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0",
      "likes": 683,
      "downloads": 7870
    },
    {
      "id": "Lightricks/LTX-2.5",
      "url": "https://huggingface.co/Lightricks/LTX-2.5",
      "likes": 13997,
      "downloads": 3030400
    }
  ],
  "github": [
    {
      "name": "wrong-nebula/forma",
      "url": "https://github.com/wrong-nebula/forma",
      "stars": 6822,
      "desc": "A 1.2 MB pure-Rust rewrite of headless Blender built for AI agents — 3D B-rep modeling engine, CLI, and MCP server"
    },
    {
      "name": "mxhm11cr/WSM",
      "url": "https://github.com/mxhm11cr/WSM",
      "stars": 2857,
      "desc": "Run macOS applications on your Windows desktop, with a background runtime and integrated app windows."
    },
    {
      "name": "luka0x12/Lyra",
      "url": "https://github.com/luka0x12/Lyra",
      "stars": 1140,
      "desc": "A 326M-parameter decoder-only Transformer trained from scratch on 6.4B tokens using a single RTX 3060 Ti. Includes the f"
    },
    {
      "name": "RX-003/g1-multiline-research",
      "url": "https://github.com/RX-003/g1-multiline-research",
      "stars": 649,
      "desc": "Google One 多商品订阅链路复现笔记：操作手册 + 踩坑清单"
    },
    {
      "name": "sarvarbekabdupattoyev/dictator-win",
      "url": "https://github.com/sarvarbekabdupattoyev/dictator-win",
      "stars": 546,
      "desc": "Dictator for Windows: an AI agent for your PC that types what you say. Dictation in any app, any model, Telegram under y"
    },
    {
      "name": "matheusmongarde/zapflow",
      "url": "https://github.com/matheusmongarde/zapflow",
      "stars": 339,
      "desc": "🤖 Seu WhatsApp virou CRM. Grátis e open source: atendimento, funil Kanban, Pix, agenda e agentes de IA (Claude, GPT, Ge"
    },
    {
      "name": "VRonGitHub/RustCord",
      "url": "https://github.com/VRonGitHub/RustCord",
      "stars": 332,
      "desc": "Lightweight native Discord client for Windows, Linux and macOS, written in Rust. No Electron, no browser engine."
    },
    {
      "name": "TeacherPinpoint/LocalSend",
      "url": "https://github.com/TeacherPinpoint/LocalSend",
      "stars": 215,
      "desc": "Open-source AirDrop alternative. Encrypted device-to-device transfers over the local network — no server, no account, no"
    },
    {
      "name": "ObsidianPacker/Stirling-PDF",
      "url": "https://github.com/ObsidianPacker/Stirling-PDF",
      "stars": 214,
      "desc": "Privacy-first PDF toolbox with 50+ tools: merge, split, compress, OCR, convert, sign and redact. Runs 100% locally on Wi"
    },
    {
      "name": "cementostrichsport/Optimizer",
      "url": "https://github.com/cementostrichsport/Optimizer",
      "stars": 213,
      "desc": "Portable Windows tweaker: disable telemetry, manage services and startup, remove preinstalled apps, edit hosts, switch D"
    }
  ],
  "ai": [
    {
      "name": "BarrierPupa58/Upscayl",
      "url": "https://github.com/BarrierPupa58/Upscayl",
      "stars": 213,
      "desc": "Free AI image upscaler for Windows. Real-ESRGAN models, GPU acceleration and batch mode. Upscale 4× (or 16×) offline wit"
    }
  ],
  "errors": []
};
