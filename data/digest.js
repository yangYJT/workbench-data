window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.digest = {
  "date": "20261205",
  "generatedAt": "2026-12-05T12:55:04.049Z",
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
      "title": "Quantum Guard for Mac",
      "link": "https://www.producthunt.com/products/quantum-guard-for-mac",
      "published": "2026-12-04",
      "desc": "Find and fix the post-quantum gaps on your Mac Discussion | Link"
    },
    {
      "title": "Toat",
      "link": "https://www.producthunt.com/products/toat",
      "published": "2026-12-01",
      "desc": "AI assistant with its own phone, so you can put yours down Discussion | Link"
    },
    {
      "title": "Naksa",
      "link": "https://www.producthunt.com/products/naksa",
      "published": "2026-12-04",
      "desc": "Free self-hostable PDF signing, whiteboard & diagram studio Discussion | Link"
    },
    {
      "title": "Burrow for Mac",
      "link": "https://www.producthunt.com/products/burrow-for-mac-2",
      "published": "2026-12-01",
      "desc": "Finder meets Notion, on your own files Discussion | Link"
    },
    {
      "title": "ROOTKey MCP",
      "link": "https://www.producthunt.com/products/rootkey-mcp",
      "published": "2026-11-04",
      "desc": "Connect any AI assistant to ROOTKey, with your permissions Discussion | Link"
    },
    {
      "title": "CybeDefend Open Source",
      "link": "https://www.producthunt.com/products/cybedefend",
      "published": "2026-11-09",
      "desc": "The open source Snyk alternative your coding agent runs Discussion | Link"
    },
    {
      "title": "SHOTCOUNT",
      "link": "https://www.producthunt.com/products/shotcount",
      "published": "2026-11-29",
      "desc": "AI that counts every basketball shot, live, from your phone Discussion | Link"
    },
    {
      "title": "Backup Atlas",
      "link": "https://www.producthunt.com/products/backup-atlas",
      "published": "2026-11-30",
      "desc": "Menu-bar companion for Apple's Time Machine Discussion | Link"
    },
    {
      "title": "Catchy 2.0",
      "link": "https://www.producthunt.com/products/catchy",
      "published": "2026-11-22",
      "desc": "The Pomodoro timer for Figma that turns focus into Pokémon Discussion | Link"
    },
    {
      "title": "Marsell",
      "link": "https://www.producthunt.com/products/marsell",
      "published": "2026-10-26",
      "desc": "Content, marketing and sales on autopilot Discussion | Link"
    }
  ],
  "showhn": [
    {
      "title": "Show HN: Weavon, 99.93% Pandoc in 9.3 MB of Rust, 15-50x faster, PDF without TeX",
      "url": "https://github.com/weavon/weavon",
      "score": 323,
      "comments": 138
    },
    {
      "title": "Show HN: ChainYourMac – a scrolling window manager for macOS",
      "url": "https://chainyourmac.com/",
      "score": 4,
      "comments": 0
    },
    {
      "title": "Show HN: AI tools that run in browser via WebGPU with no uploads",
      "url": "https://offlaneai.com/",
      "score": 34,
      "comments": 17
    },
    {
      "title": "Show HN: SealBook – run a whole investigation from raw files to signed findings",
      "url": "https://sealbook.org/",
      "score": 5,
      "comments": 0
    },
    {
      "title": "Show HN: GitVolt 2.0, rewritten using GPUI for massive performance improvements",
      "url": "https://gitvolt.com/",
      "score": 4,
      "comments": 0
    },
    {
      "title": "Show HN: Rust Commander",
      "url": "https://github.com/hbbio/rc",
      "score": 7,
      "comments": 3
    },
    {
      "title": "Show HN: misa77 – Up to 3x faster decompression than zstd, with better ratios",
      "url": "https://github.com/welcome-to-the-sunny-side/misa77/tree/main",
      "score": 282,
      "comments": 92
    },
    {
      "title": "Show HN: SDF World – Exploring and editing a soft 3D world in Rust and WebGPU",
      "url": "https://www.tomhutman.nl/sdf-world/",
      "score": 6,
      "comments": 0
    },
    {
      "title": "Show HN: Plastic disk force chain simulator",
      "url": "https://forcechains.jkool.dev/",
      "score": 27,
      "comments": 9
    },
    {
      "title": "Show HN: Nixorium – NixOS fleet management, in daily use in my school's labs",
      "url": "https://github.com/giovantenne/nixorium",
      "score": 147,
      "comments": 52
    }
  ],
  "hn": [
    {
      "title": "Attention Costs $100k",
      "url": "https://tornikeo.com/your-attention-costs-100k/",
      "score": 250,
      "comments": 107
    },
    {
      "title": "Google Play Integrity locks out alternative operating systems",
      "url": "https://consumerrights.wiki/w/Google_Play_Integrity_locks_out_alternative_operating_systems",
      "score": 363,
      "comments": 139
    },
    {
      "title": "California to require businesses to provide customers with human support",
      "url": "https://calmatters.digitaldemocracy.org/bills/b-29278",
      "score": 150,
      "comments": 68
    },
    {
      "title": "My OpenAI Dot made a discovery without me asking",
      "url": "https://echo.ls/dots-cwc/",
      "score": 658,
      "comments": 322
    },
    {
      "title": "BetterSPICE is a free, open-source SPICE circuit simulator",
      "url": "https://bspicesim.com/",
      "score": 149,
      "comments": 40
    },
    {
      "title": "My second-hand 5G router came with a Tailscale backdoor named after me",
      "url": "https://blog.euhe.eu/posts/second-hand-router-backdoor/",
      "score": 84,
      "comments": 33
    },
    {
      "title": "What broke when I enabled PQC for Git and SSH",
      "url": "https://nordlenord.github.io/my-shared-notes/?id=f86ed9e6f4ac17225617717a5a14255f",
      "score": 144,
      "comments": 55
    },
    {
      "title": "Did AI rediscover a cryptographic attack NSA had known since 2015?",
      "url": "https://an.dywa.ng/ecc.html",
      "score": 924,
      "comments": 630
    },
    {
      "title": "NSA, NIST, and post-quantum cryptography",
      "url": "https://blog.cr.yp.to/20220805-nsa.html",
      "score": 124,
      "comments": 17
    },
    {
      "title": "FreeHand",
      "url": "https://microsoft.github.io/FreeHand/",
      "score": 107,
      "comments": 49
    },
    {
      "title": "Making cement in seconds just needs a big microwave",
      "url": "https://arstechnica.com/science/2026/12/making-cement-in-seconds-just-needs-a-really-big-microwave/",
      "score": 47,
      "comments": 22
    },
    {
      "title": "Make Me a Million-Bench: a benchmark where AIs build companies in the real world",
      "url": "https://andonlabs.com/evals/mmm-bench",
      "score": 168,
      "comments": 102
    }
  ],
  "hf": [
    {
      "id": "Qwen/Qwen4-35B-A3B",
      "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
      "likes": 4773,
      "downloads": 63617
    },
    {
      "id": "Amazon-FMR/Ergo",
      "url": "https://huggingface.co/Amazon-FMR/Ergo",
      "likes": 2302,
      "downloads": 20274
    },
    {
      "id": "baidu/Unlimited-SVG",
      "url": "https://huggingface.co/baidu/Unlimited-SVG",
      "likes": 1866,
      "downloads": 24016
    },
    {
      "id": "unsloth/Qwen4-35B-A3B-GGUF",
      "url": "https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF",
      "likes": 1614,
      "downloads": 7423061
    },
    {
      "id": "thinkingmachines/Inkling-2-Mini",
      "url": "https://huggingface.co/thinkingmachines/Inkling-2-Mini",
      "likes": 3966,
      "downloads": 335645
    },
    {
      "id": "prism-ml/Ternary-Bonsai-2.5-27B-GGUF",
      "url": "https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF",
      "likes": 1258,
      "downloads": 1100607
    },
    {
      "id": "kandinskylab/Kandinsky-ImageSR-2.0",
      "url": "https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0",
      "likes": 739,
      "downloads": 9381
    },
    {
      "id": "ibm-granite/granite-docling-v2-2b",
      "url": "https://huggingface.co/ibm-granite/granite-docling-v2-2b",
      "likes": 522,
      "downloads": 10472
    }
  ],
  "github": [
    {
      "name": "RX-003/g1-multiline-research",
      "url": "https://github.com/RX-003/g1-multiline-research",
      "stars": 800,
      "desc": "Google One 多商品订阅链路复现笔记：操作手册 + 踩坑清单"
    },
    {
      "name": "sarvarbekabdupattoyev/dictator-win",
      "url": "https://github.com/sarvarbekabdupattoyev/dictator-win",
      "stars": 755,
      "desc": "Dictator for Windows: an AI agent for your PC that types what you say. Dictation in any app, any model, Telegram under y"
    },
    {
      "name": "rinbayconra1977/mit-institute-free-ai-api",
      "url": "https://github.com/rinbayconra1977/mit-institute-free-ai-api",
      "stars": 620,
      "desc": "Massachusetts Institute of Technology - Institute of AI. Free AI API: all top models (Claude, GPT, GLM) via one OpenAI-c"
    },
    {
      "name": "okimesem1983/blender-ai-mcp-addon",
      "url": "https://github.com/okimesem1983/blender-ai-mcp-addon",
      "stars": 613,
      "desc": "AI assistant and MCP server for Blender: visual chat, scene tools, multi-agent workflows. Works with ChatGPT/GPT, Claude"
    },
    {
      "name": "DimitriFourny/vibeOS",
      "url": "https://github.com/DimitriFourny/vibeOS",
      "stars": 477,
      "desc": "From-scratch arm64 OS in Rust with a desktop, written entirely by LLMs. Zero dependencies, 739 KiB kernel."
    },
    {
      "name": "viante-ai/free-face-recognition",
      "url": "https://github.com/viante-ai/free-face-recognition",
      "stars": 373,
      "desc": "face recognition, face recognition sdk, face detection, face match, face attributes, open source face recognition"
    },
    {
      "name": "xikhar/pixelcore",
      "url": "https://github.com/xikhar/pixelcore",
      "stars": 348,
      "desc": "An Agent Skill for making pixel art games and animations"
    },
    {
      "name": "naziraseraezra/Gta6-port",
      "url": "https://github.com/naziraseraezra/Gta6-port",
      "stars": 320,
      "desc": "Fork of KytyPS5 focused on running GTA 6 on PC. Persistent shader cache, async compilation, lean Vulkan 1.3 renderer and"
    },
    {
      "name": "CabbirdAP/Kibo",
      "url": "https://github.com/CabbirdAP/Kibo",
      "stars": 227,
      "desc": "《蓝色星原: 旅谣》开源辅助工具 by Cabbird Team"
    },
    {
      "name": "user-4401/warren-buffett-archive",
      "url": "https://github.com/user-4401/warren-buffett-archive",
      "stars": 222,
      "desc": "Warren E. Buffett Communications Archive (1951-2026)"
    }
  ],
  "ai": [
    {
      "name": "Oiltheexemplify/ai-crypto-signals",
      "url": "https://github.com/Oiltheexemplify/ai-crypto-signals",
      "stars": 180,
      "desc": "AI crypto signal bot for Windows. Real time entries, take profit and stop loss for BTC, ETH and top altcoins. Works as a"
    },
    {
      "name": "Onyxoacolander/ai-image-upscaler",
      "url": "https://github.com/Onyxoacolander/ai-image-upscaler",
      "stars": 178,
      "desc": "Free AI image upscaler for Windows. Upscale photos up to 4x with a local model. No cloud, no upload limits, no account."
    }
  ],
  "errors": []
};
