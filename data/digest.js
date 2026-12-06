window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.digest = {
  "date": "20261206",
  "generatedAt": "2026-12-06T03:02:54.430Z",
  "papers": [
    {
      "title": "Agentic Geometric Perception",
      "link": "http://arxiv.org/abs/2612.06322v1",
      "published": "2026-12-03",
      "summary": "AI agents enable a new paradigm of problem solving in which they dynamically compose tools, inspect intermediate results, and adapt their strategies rather than following a fixed procedure. We explore this capability in geometric perception, the recovery of 3D structure and motion from visual observations, where images and videos captured in the wild may require different sources of evidence and reasoning strategies. Existing methods, whether feed-forward, optimization-based, or their combination, follow inference procedures designed in advance, limiting their ability to handle unexpected inputs and to correct errors. We introduce Agentic Geometric Perception, a formulation in which an agent",
      "cats": [
        "cs.CV",
        "cs.AI"
      ],
      "projectUrl": "https://agentic-geometric-perception.github.io",
      "primaryCat": "cs.AI"
    },
    {
      "title": "LiteCa: Memory-Efficient Feature Caching for Diffusion Acceleration",
      "link": "http://arxiv.org/abs/2612.06318v1",
      "published": "2026-12-03",
      "summary": "Feature caching accelerates Diffusion Transformers (DiTs) by reusing intermediate features across timesteps. Recently, forecasting-based methods have shown that module features evolve predictably across timesteps, enabling temporal extrapolation for feature forecasting. However, storing module-level features and their historical states introduces substantial cache memory overhead. To solve this problem, we propose LiteCa, a training-free and plug-and-play memory-efficient feature caching framework. We observe that the Adaptive Layer Normalization (AdaLN) modulation parameters exhibit a low-rank structure, enabling LiteCa to build a more compact cache representation with an adjustable rank fo",
      "cats": [
        "cs.CV",
        "cs.AI"
      ],
      "projectUrl": "https://samynhn.github.io/LiteCa/",
      "primaryCat": "cs.AI"
    },
    {
      "title": "Training Expressive Video Diffusion World Models from Scratch in Under 50 GPU Hours",
      "link": "http://arxiv.org/abs/2612.06312v1",
      "published": "2026-12-03",
      "summary": "Autoregressive video diffusion has emerged as a promising approach for training expressive world models which can simulate complex interactions in dynamic environments. However, existing video diffusion models are typically highly expensive to train, which can often limit open-source research to fine-tuning of existing models or inference-time approaches with limited flexibility. In this work, we introduce WDDQ, a computationally efficient training recipe for a world model for Minecraft. In particular, we develop an autoencoder with a highly compressed latent space, a high-fidelity causal diffusion decoder, and a world model architecture combining an efficient masked predictor with a diffusi",
      "cats": [
        "cs.CV",
        "cs.AI"
      ],
      "projectUrl": "http://plan-lab.github.io/wddq",
      "primaryCat": "cs.AI"
    },
    {
      "title": "Introspective Features for Failure Prediction in Vision-Language-Action Models",
      "link": "http://arxiv.org/abs/2612.06308v1",
      "published": "2026-12-03",
      "summary": "Existing approaches for failure prediction in vision-language-action models (VLAs) rely on information derived from policy inputs, outputs, and latent representations. However, the predictive value of relationships among internal signals, such as attention weights, value vectors, and hidden states, and their evolution during execution remains underexplored. We hypothesize that these patterns can support early and accurate prediction of a VLA's eventual failure. To capture these patterns, we introduce WAIT features, a set of hypothesis-driven introspective features organized around four categories: World Sensitivity, Attention-Attribution Agreement, Internal Coordination, and Temporal Consist",
      "cats": [
        "cs.RO",
        "cs.AI",
        "cs.LG"
      ],
      "projectUrl": "",
      "primaryCat": "cs.AI"
    },
    {
      "title": "MINDI: The Missing Instance Dimension in Visual Foundation Models",
      "link": "http://arxiv.org/abs/2612.06304v1",
      "published": "2026-12-03",
      "summary": "Modern visual foundation models have demonstrated remarkable semantic representation capabilities. Yet, their dense features often lack the instance-level discrimination needed to separate individual objects, particularly those belonging to the same category. As a result, extracting instance-level predictions from frozen backbones commonly requires sophisticated task-specific decoders. We challenge this paradigm with MINDI, a representation-learning framework that explicitly incorporates category-agnostic instance discrimination into visual foundation models while preserving their semantic capabilities. By jointly optimizing instance discrimination and semantic knowledge distillation, MINDI ",
      "cats": [
        "cs.CV",
        "cs.AI"
      ],
      "projectUrl": "",
      "primaryCat": "cs.AI"
    },
    {
      "title": "Self-Reinforcing Creativity in Diffusion Generative Models",
      "link": "http://arxiv.org/abs/2612.06302v1",
      "published": "2026-12-03",
      "summary": "Creativity is commonly understood as the production of content that is both novel and meaningful. While existing diffusion models can synthesize images that appear to generalize beyond the training data, their creative capacity remains limited. In this paper, we present a method for fine-tuning a diffusion model to generate highly creative image samples that extend beyond its initial output distribution. This is achieved by rewarding the model for generating images that are perceptually distant from its original outputs, using a distance function derived from the model itself. At the same time, we keep its distribution close to the pre-trained one through a KL penalty. Despite using no exter",
      "cats": [
        "cs.CV",
        "cs.AI",
        "cs.GR",
        "cs.LG"
      ],
      "projectUrl": "https://mayavishnevsky.github.io/reinforcing-creativity/",
      "primaryCat": "cs.AI"
    },
    {
      "title": "Linear? Representation? Hypothesis?",
      "link": "http://arxiv.org/abs/2612.06321v1",
      "published": "2026-12-03",
      "summary": "Uses of the linear representation hypothesis (LRH) combine different, often implicit assumptions about what \"linear\" and \"representation\" mean, yielding hypotheses with distinct empirical claims. Building on prior work, we develop a framework that organizes these claims into seven categories and defines assessment criteria for each. Applying these criteria clarifies when studies invoking the LRH provide evidence for the same claim and when they address different questions. The evidence broadly supports linear decodability, with more variable findings for geometry, transfer, and behavioral control. We illustrate these distinctions through experiments on number representations, finding accurat",
      "cats": [
        "cs.CL"
      ],
      "projectUrl": "",
      "primaryCat": "cs.CL"
    },
    {
      "title": "Learning to Learn Experiential Knowledge",
      "link": "http://arxiv.org/abs/2612.06319v1",
      "published": "2026-12-03",
      "summary": "Language models remain limited at improving across a stream of tasks by learning from experience. We study experiential knowledge accumulation: converting earlier task trajectories into reusable knowledge in free-form text that improves performance on later tasks. Although memory harnesses and workflows are effective, they are insufficient alone: models often fail to abstract rules or procedures that are salient for reuse, and instead record task-specific details that do not generalize to future tasks. We therefore propose to learn the memory update policy from outcomes on later tasks, using a minimal harness that leaves the model free to decide what to retain. Our method, NoteTaker, trains ",
      "cats": [
        "cs.CL",
        "cs.LG"
      ],
      "projectUrl": "",
      "primaryCat": "cs.CL"
    },
    {
      "title": "PLAIDEval: A Prompt-Level Axis-controlled Instruction Dataset for Instruction Following with Uniform Evaluation Verifiers",
      "link": "http://arxiv.org/abs/2612.06258v1",
      "published": "2026-12-03",
      "summary": "Instruction-following (IF) is a popular task for evaluating Large Language Models (LLMs). IF benchmarks use different constraint vocabularies (e.g. answer in under 100 words) and scorers, making their scores difficult to compare. We analyze 11 IF benchmarks to identify gaps in what they test and instantiate a shared suite of 78 constraint types from the instructions for comparison on a common scale. Reasoning directives and in-context examples are rare, while unsolvable instructions are nearly absent. To address these gaps, we introduce PLAIDEval, a benchmark of 1,450 items in five splits: Base, Reason, ICL, Agentic, and Unsolvable. A synthetic pipeline generates each instruction together wi",
      "cats": [
        "cs.CL"
      ],
      "projectUrl": "",
      "primaryCat": "cs.CL"
    },
    {
      "title": "Rethinking Text Simplification Evaluation as Preference Learning",
      "link": "http://arxiv.org/abs/2612.06254v1",
      "published": "2026-12-03",
      "summary": "Learned evaluation metrics have recently become a promising direction for Text Simplification, yet they formulate evaluation as the prediction of absolute targets, such as human quality ratings, reading levels, or edit quality. We instead formulate simplification evaluation as a preference learning problem and introduce the SIMPLE Score (SImplicity Metric via Preference LEarning), a reference-free learned metric that jointly predicts an interpretable quality score and its uncertainty. Experiments across multiple evaluation benchmarks show that SIMPLE consistently outperforms previous metrics, achieving the strongest agreement with human judgments, better capturing human perceptions of simpli",
      "cats": [
        "cs.CL"
      ],
      "projectUrl": "",
      "primaryCat": "cs.CL"
    },
    {
      "title": "Take It with a Grain of Salt: When Watermarking Undermines Uncertainty Quantification for LLMs",
      "link": "http://arxiv.org/abs/2612.06243v1",
      "published": "2026-12-03",
      "summary": "Uncertainty quantification (UQ) methods detect hallucinations by assigning each LLM response a confidence score based on its token probabilities, self-consistency among sampled responses, or the model's self-assessment. Regulation increasingly requires watermarking of LLM-generated text, which changes how the model selects tokens and thereby alters the signals that UQ methods rely on. We evaluate UQ on watermarked LLMs and find that its performance can drop considerably when confidence scores are computed from watermarked token probabilities or from repeated generations that share the same watermark key, two settings that users of commercial APIs may face. Under SynthID and GumbelSoft, mean ",
      "cats": [
        "cs.CL",
        "cs.AI",
        "cs.LG"
      ],
      "projectUrl": "",
      "primaryCat": "cs.CL"
    },
    {
      "title": "Path Grammars: Separating Surface Order from Structure in Incremental Syntax",
      "link": "http://arxiv.org/abs/2612.06231v1",
      "published": "2026-12-03",
      "summary": "Human sentence processing is incremental, but phrase-structure grammars are usually given a semantics in which the order of rule applications plays no role. In this paper we introduce Path Grammars, a family of rewriting systems in which derivations follow a stack-controlled path traversing a phrase-structure tree from left to right. At each branching node, one child expands immediately while its right sister waits on a control stack, emitting words in surface order and maintaining a connected partial tree throughout. We prove that basic Path Grammars derive exactly the unlabelled derivation trees of context-free grammars. Extending the item structure with slashed categories (carrying filler",
      "cats": [
        "cs.CL"
      ],
      "projectUrl": "",
      "primaryCat": "cs.CL"
    },
    {
      "title": "EvEgoIMU: Event-based Egocentric-Inertial 3D Human Motion Capture",
      "link": "http://arxiv.org/abs/2612.06320v1",
      "published": "2026-12-03",
      "summary": "Egocentric 3D human motion capture is a fundamental and challenging problem. While RGB-based methods achieve high accuracy under favorable conditions, they degrade during fast movements, low-light conditions and severe occlusions. Alternative visual sensors like event cameras offer high temporal resolution and illumination robustness; however, visual-only modalities remain inherently vulnerable to occluded or out-of-frame body parts. Conversely, inertial measurement units (IMUs) provide motion cues independent of visibility but lack spatial visual context. To address these limitations, we propose EvEgoIMU for a sensing setting that combines a body-facing monocular event camera with sparse bo",
      "cats": [
        "cs.CV"
      ],
      "projectUrl": "https://wataru823.github.io/EvEgoIMU/",
      "primaryCat": "cs.CV"
    },
    {
      "title": "LoopDrive: Compact End-to-End Autonomous Driving with Selectively Looped Transformers",
      "link": "http://arxiv.org/abs/2612.06316v1",
      "published": "2026-12-03",
      "summary": "End-to-end autonomous driving increasingly relies on Transformer architectures, yet their growing parameter count and inference cost remain major obstacles to real-time deployment. We investigate whether looped Transformers, which reuse a small set of blocks across computation steps, can reduce model size and inference cost without sacrificing driving performance. Taking a strong Transformer-based driving architecture as our testbed, we systematically introduce looping into its perception, trajectory generation, and trajectory scoring modules. We find that looping is effective for perception and trajectory generation, reducing model size and computation while retaining competitive driving pe",
      "cats": [
        "cs.CV",
        "cs.RO"
      ],
      "projectUrl": "https://victorvv-1024.github.io/LoopDrive/",
      "primaryCat": "cs.CV"
    },
    {
      "title": "ControlEarth: Controllable Ultra-High-Resolution Image Generation for Earth Observation",
      "link": "http://arxiv.org/abs/2612.06315v1",
      "published": "2026-12-03",
      "summary": "Training models to interpret Earth observation (EO) imagery requires diverse images paired with reliable annotations, motivating controllable synthesis as a scalable source of supervision. Useful synthetic EO scenes require radiometric realism, accurate semantic layouts, and long-range spatial context, yet pixel-aligned control at $4096\\times4096$ poses substantial spatial-conditioning and attention-memory bottlenecks. We introduce ControlEarth, a framework for direct 4K EO image generation guided by semantic layouts, injecting regional category prompts and structural conditions into a pretrained multimodal flow-matching Transformer. Its Memory-Efficient Regional Hybrid Attention (MERHA) dec",
      "cats": [
        "cs.CV"
      ],
      "projectUrl": "",
      "primaryCat": "cs.CV"
    },
    {
      "title": "ScaleTok: How Should Latent Token Budgets Scale for Diffusion Transformers?",
      "link": "http://arxiv.org/abs/2612.06314v1",
      "published": "2026-12-03",
      "summary": "Training generative vision models natively across multiple resolutions and aspect ratios is costly with standard patch-based tokenizers. The visual token count grows linearly with image area, while the cost of computing self-attention scores in a diffusion transformer (DiT) grows quadratically with token count. We introduce ScaleTok, a continuous visual tokenizer that decouples latent sequence length from the patch grid. Its Continuous Aspect-Aware Positional Embeddings (CAPE) crop a shared coordinate grid to each aspect ratio before interpolation, enabling us to compare fixed, square-root, and linear allocation while training a single tokenizer per configuration jointly across four ImageNet",
      "cats": [
        "cs.CV"
      ],
      "projectUrl": "https://scaletok.github.io/",
      "primaryCat": "cs.CV"
    },
    {
      "title": "Sphere Encoders for One-Step Text-to-Image Generation",
      "link": "http://arxiv.org/abs/2612.06311v1",
      "published": "2026-12-03",
      "summary": "One-step text-to-image generators are typically distilled or fine-tuned from pretrained multi-step diffusion models, as training them from scratch remains challenging. Sphere encoders are an emerging alternative to diffusion that natively support fast, single-step generation. We extend the sphere approach to text-to-image generation while leveraging the latent space of a standard frozen visual encoder. To achieve strong single-pass performance, we introduce a new self-compression loss that trains the one-step prediction to match the model's current few-step generation from the same starting point, resulting in single-pass images that match the quality of a more expensive multi-step pipeline.",
      "cats": [
        "cs.CV",
        "cs.LG"
      ],
      "projectUrl": "https://sphere-encoder.github.io/t2i",
      "primaryCat": "cs.LG"
    },
    {
      "title": "Low-entanglement tensor-network reservoir computing with memory provided by width",
      "link": "http://arxiv.org/abs/2612.06309v1",
      "published": "2026-12-03",
      "summary": "We treat the simulation of a quantum reservoir by matrix product density operators at small bond dimension $χ$ as a reservoir in its own right, not as an approximation of the original quantum reservoir, and call it the tensor-network reservoir computer (TNRC). The quantum reservoir is an Ising chain that receives the input at one end. With the standard truncation of the singular values, which follows the singular value decomposition after each two-site gate, the TNRC with $χ\\geq 2$ is chaotic in all our tests and thus does not forget its initial condition; \\textit{i.e.} it lacks the echo-state property that a reservoir requires. We introduce a tapered truncation, which damps the kept singula",
      "cats": [
        "quant-ph",
        "cs.LG"
      ],
      "projectUrl": "",
      "primaryCat": "cs.LG"
    },
    {
      "title": "Multi-circuit learning of a differentiable noise model and its identifiability from Fisher information",
      "link": "http://arxiv.org/abs/2612.06305v1",
      "published": "2026-12-03",
      "summary": "We present a method for learning a generic, device-wide Markovian noise model end-to-end from the counts of many structurally different circuits at once, since the output of a single circuit leaves such a model underdetermined. Every channel, attached to a qubit or a coupler, is a completely positive and trace-preserving map of a prescribed Kraus rank, and the circuits are simulated by a differentiable matrix product density operator. On Google's Quantum Virtual Machine, whose true noise is known, the model trained on many circuits of 10 qubits predicts held-out counts better than every single-circuit model in every comparison, and its mean total-variation distance to the true distributions ",
      "cats": [
        "quant-ph",
        "cs.LG"
      ],
      "projectUrl": "",
      "primaryCat": "cs.LG"
    },
    {
      "title": "What Extra Euler Steps Reveal About Residual Networks: Feature Dynamics in Weight-Tied and Untied Stages",
      "link": "http://arxiv.org/abs/2612.06303v1",
      "published": "2026-12-03",
      "summary": "Residual blocks compute x + f(x), the form of one explicit Euler step, but whether trained residual networks behave as integrators of an ordinary differential equation (ODE) is still debated. We probe trained networks at inference without retraining: each block is applied R times with step 1/R, which keeps the integration horizon and only refines the resolution. On ConvNeXt, Swin and ResNet, 128-fold refinement costs less than one ImageNet top-1 point, whereas changing the horizon drops accuracy to about 1% and interpolating the weights of consecutive blocks costs 8 to 23 points. A trained stage is therefore a sequence of one ODE per block, not a single ODE with weights that vary smoothly in",
      "cats": [
        "cs.LG"
      ],
      "projectUrl": "https://github.com/jaume2000/dynamics_skip_nn",
      "primaryCat": "cs.LG"
    },
    {
      "title": "Cost-Effective Maintenance of Requirements-Test Alignment via Quantized LLMs",
      "link": "http://arxiv.org/abs/2612.06203v1",
      "published": "2026-12-03",
      "summary": "Large Language Models (LLMs) have recently shown promise for automating requirements-test (RT) trace generation, a task that supports software maintenance and evolution by maintaining alignment between requirements and testing artifacts. However, the computational cost of deploying full-precision LLMs can limit their practical use in development environments. In this paper, we investigate whether quantized LLMs, which use lower-precision weights to reduce memory and computational requirements and enable deployment on consumer-grade desktop hardware, can provide a more efficient alternative while preserving trace generation efficacy. Using the open-weight Mistral-7B model, we compare three qu",
      "cats": [
        "cs.SE"
      ],
      "projectUrl": "",
      "primaryCat": "cs.SE"
    },
    {
      "title": "Compose: Orchestrating Coding Agents for Large-Scale Multi-Repository Code Migrations",
      "link": "http://arxiv.org/abs/2612.06202v1",
      "published": "2026-12-03",
      "summary": "Code migrations recur as platforms, dependencies, and architectural requirements change, and they are costly in legacy code. When each owning team migrates its own code, teams repeat the same reasoning, implementation, and validation, and the migration is complete only when every team finds time for it among its other work. Coding agents can adapt edits to each codebase, but the user directing a migration must still coordinate their work and review the resulting changes across repositories. We present Compose, an agentic system for centralized coordination of code migrations. A contract derived from the user's instructions records the migration goal and constraints, while coding agents make ",
      "cats": [
        "cs.SE"
      ],
      "projectUrl": "",
      "primaryCat": "cs.SE"
    },
    {
      "title": "Style or Signature? Emoji Fingerprints of AI Coding Agents in Pull Requests",
      "link": "http://arxiv.org/abs/2612.06172v1",
      "published": "2026-12-03",
      "summary": "AI coding agents now open millions of pull requests (PRs) on GitHub, and their descriptions often contain emoji. If each agent uses emoji in its own way, emoji could act as a fingerprint that reveals which agent wrote a PR. However, many of these emoji come from templates: footers, title prefixes and other text that the tool or its configuration adds to many PRs, rather than text the agent writes for that PR. A fingerprint built on templates would reflect the tool's signature, not the agent's style. We examine this distinction on AIDev, a corpus of 7.69M PRs from six AI coding agents, using a strict detector of Unicode emoji and GitHub shortcodes (ASCII emoticons excluded) and a frequency-ba",
      "cats": [
        "cs.AI",
        "cs.CL",
        "cs.SE"
      ],
      "projectUrl": "",
      "primaryCat": "cs.SE"
    },
    {
      "title": "PQCMigrate-Bench: Can LLM Agents perform Real-World Post-Quantum Cryptographic Migrations?",
      "link": "http://arxiv.org/abs/2612.06106v1",
      "published": "2026-12-03",
      "summary": "Software that relies on public-key cryptography must migrate to post-quantum cryptography (PQC). Migration requires changes to how software generates and encodes keys, which algorithms it offers to peers, and how it derives shared secrets and produces signatures. Because systems upgrade at different times, migrated software must remain compatible with peers that still use classical algorithms. We present PQCMigrate-Bench, a benchmark of 22 tasks built from real-world PQC changes in 17 open-source repositories spanning nine programming languages. The tasks include bindings to existing PQC libraries, extensions of protocols and key formats, and protocol redesigns. We evaluate GLM 5.3 Flash and",
      "cats": [
        "cs.CR",
        "cs.SE"
      ],
      "projectUrl": "",
      "primaryCat": "cs.SE"
    },
    {
      "title": "Not Affected, Says Who? An Empirical Study of the Transparency and Verifiability of Vulnerability Exploitability eXchange (VEX) Claims",
      "link": "http://arxiv.org/abs/2612.06042v1",
      "published": "2026-12-03",
      "summary": "Context: Software suppliers publish Vulnerability Exploitability eXchange (VEX) documents: machine-readable software artifacts that tell downstream tools a product is not affected by a known vulnerability. Scanners and pipelines act on them automatically, so their quality decides which vulnerabilities engineers see. Objective: We assess VEX artifacts as engineering outputs: are their claims explained, consistent across suppliers, verifiable, and stable over time? Method: Using a tested open-source mining pipeline, we analyzed the complete VEX repositories of Red Hat, SUSE and Ubuntu, covering 94,681 vulnerabilities (CVEs) and over 108 million \"not affected\" statements, and compared suppliers",
      "cats": [
        "cs.SE",
        "cs.CR"
      ],
      "projectUrl": "https://doi.org/10.5281/zenodo.24634828",
      "primaryCat": "cs.SE"
    },
    {
      "title": "Who Checks the Model Checkers: Hardened Testing of TLA+ Tools",
      "link": "http://arxiv.org/abs/2612.06013v1",
      "published": "2026-12-03",
      "summary": "In 2026, frontier AI tools have adopted the TLA+ trifecta (TLC, Apalache, and TLAPS) for protocol verification, alongside Lean 4. As LLMs rely on the verdicts of model checkers and proof assistants to guide specification and verification, these formal verification tools must themselves be as free of bugs as possible. Until recently, soundness and completeness issues in these tools were mostly found by human experts. A bug in a verification tool has two consequences: (1) a false negative may misguide AI-driven proof search, and, more importantly, (2) a false positive may give designers false confidence in a protocol, which an attacker's AI tool can exploit. We present FuzzTLA -- a framework f",
      "cats": [
        "cs.SE",
        "cs.LO"
      ],
      "projectUrl": "",
      "primaryCat": "cs.SE"
    },
    {
      "title": "RoboLINE: Learning Interaction-Aware Navigation from Egocentric Human Videos",
      "link": "http://arxiv.org/abs/2612.06297v1",
      "published": "2026-12-03",
      "summary": "For general-purpose and humanoid robots to be useful in human-centric worlds (e.g., homes, clinics, and offices), they must be able to navigate safely in dynamic, multi-person environments and interact with people during an ongoing task. While existing works study social navigation or conversational interaction in isolation, we address both together and formulate this fundamental capability as interaction-aware navigation, pursuing a destination while orienting toward live speakers within a natural reaction window even when the speaker is independent of the destination. We present RoboLINE, the first multimodal framework for learning this task. Learning this capability presents three key cha",
      "cats": [
        "cs.RO",
        "cs.AI",
        "cs.CV",
        "cs.HC"
      ],
      "projectUrl": "https://research.nvidia.com/labs/amri/projects/RoboLINE",
      "primaryCat": "cs.HC"
    },
    {
      "title": "Compensating for Time Delay in Risk-Sensitive Teleoperation",
      "link": "http://arxiv.org/abs/2612.06236v1",
      "published": "2026-12-03",
      "summary": "Teleoperated robots are subject to bidirectional network delay: the operator's downlink observations and uplink commands reach their destinations late. This work posits that operators compensate for the downlink delay by forming an uncertain belief about the undelayed state and choosing a risk-sensitive action for that state. The robot must then compensate for the uplink delay by using a human model to predict the operator's undelayed action. Because the state is uncertain, every operator action is a decision under risk. Human models that assume a (noisy-)rational operator or require substantial prior data do not account for the operator's risk preferences, which can lead to robot execution ",
      "cats": [
        "cs.RO",
        "cs.HC"
      ],
      "projectUrl": "",
      "primaryCat": "cs.HC"
    },
    {
      "title": "DarijaEEG: An EEG Corpus of Imagined and Articulated Speech in Moroccan Darija, with a Reproducible Decoding Benchmark",
      "link": "http://arxiv.org/abs/2612.06184v1",
      "published": "2026-12-03",
      "summary": "Objective. Imagined-speech brain-computer interfaces are evaluated almost entirely on Indo-European languages and on corpora recorded in a single session. We release DarijaEEG, to our knowledge the first EEG corpus of imagined and articulated speech in Moroccan Darija, together with a reproducible decoding benchmark. Approach. One native speaker produced fifteen care-giving words, imagined and articulated, fifteen times each per condition in each of eight sessions on separate days: 1797 imagined and 1796 articulated trials of 64-channel EEG with synchronised audio, released in XDF and BIDS. The benchmark predefines leave-one-session-out and sub-block partitions, balanced accuracy reported wi",
      "cats": [
        "cs.HC",
        "cs.CL",
        "cs.LG"
      ],
      "projectUrl": "",
      "primaryCat": "cs.HC"
    },
    {
      "title": "Testing a Safety-Critical Matching Component of an LLM-Based Simulated Patient: Blind Test Sets, Overfitted Cut-offs and a Cascade",
      "link": "http://arxiv.org/abs/2612.05991v1",
      "published": "2026-12-03",
      "summary": "Components that decide what an LLM application may say are ordinary software and need tests, but their correct behaviour is defined by meaning, so no specification lists their inputs. We report a case study of testing one such component: the matcher in Rapport, a spoken simulated psychiatric patient, which decides which of the patient's memories a student's question is about. If it misses a question about suicidal thoughts, plans or means, the code can let the patient deny something it should disclose. Of the 8 bugs logged during the simulator's evaluation, 4 were matching faults, including all 3 rated major; each was fixed by adding keywords and a regression test for one wording. We built t",
      "cats": [
        "cs.SE",
        "cs.CL",
        "cs.HC"
      ],
      "projectUrl": "",
      "primaryCat": "cs.HC"
    },
    {
      "title": "TraceMetis: Towards Agent Comprehensibility",
      "link": "http://arxiv.org/abs/2612.05953v1",
      "published": "2026-12-03",
      "summary": "Large language model (LLM) agents now carry out tasks that span hundreds of steps over hours or days, and people increasingly review such runs only at milestones or after they finish. To trust a run, a reviewer must tell which subgoals the agent pursued, which attempts failed, why it changed approach, and what caveats qualify its result; we call this property agent comprehensibility. The trace of a run records every action, yet it answers none of these questions directly: it interleaves actions from different goals, scatters actions serving the same goal across the log, and provides no grouping between a single action and the whole run. Following evidence that people understand purposeful ac",
      "cats": [
        "cs.AI",
        "cs.HC",
        "cs.SE"
      ],
      "projectUrl": "https://tencent.github.io/TraceMetis",
      "primaryCat": "cs.HC"
    },
    {
      "title": "Where Did This Come From, and Why? Giving Agents the Computation and Intent Behind Every Output with marimo-lens",
      "link": "http://arxiv.org/abs/2612.05904v1",
      "published": "2026-12-03",
      "summary": "Analysts delegate data work to coding agents and ask for changes by pointing at an output, such as a chart bar or a report number. Yet current tools pass the agent only that output, often as a screenshot, and leave out how it was computed and why. Without the earlier requests behind the computation, the agent can satisfy a new request but silently undo an earlier one. Drawing on 7,293 Observable notebook histories, we therefore introduce Lens, which builds and navigates an extended provenance graph, the Lens graph, spanning view, computation, and intent. With Lens, analysts point at outputs through its interface, and agents call Lens tools to read the computation and earlier requests behind ",
      "cats": [
        "cs.HC",
        "cs.AI"
      ],
      "projectUrl": "https://github.com/marimo-team/marimo-lens",
      "primaryCat": "cs.HC"
    }
  ],
  "papersByCat": {
    "cs.AI": 6,
    "cs.CL": 6,
    "cs.CV": 6,
    "cs.LG": 6,
    "cs.SE": 6,
    "cs.HC": 6
  },
  "funding": [
    {
      "title": "The Week’s 10 Biggest Funding Rounds: Pair Of $3B AI Megadeals Lead Busy Lineup",
      "link": "https://news.crunchbase.com/venture/biggest-startup-rounds-cognition-baseten/",
      "date": "2026-12-04",
      "desc": "This week brought a bevy of ultra-large funding rounds, primarily for startups with an AI bent.",
      "source": "Crunchbase News"
    },
    {
      "title": "Biotech Startup Funding Hits Highest Level In Four Years",
      "link": "https://news.crunchbase.com/health-wellness-biotech/startup-funding-2026-ai-isomorphic-data/",
      "date": "2026-12-04",
      "desc": "Companies at the intersection of biotech and AI have raised about $15 billion this year. That’s more than double last year’s total, and the highest on record by a long shot.",
      "source": "Crunchbase News"
    },
    {
      "title": "Why European Founders Should Go To Silicon Valley Early",
      "link": "https://news.crunchbase.com/startups/why-european-founders-should-go-to-silicon-valley-early/",
      "date": "2026-12-04",
      "desc": "Silicon Valley's best investors have decided they can back Europe from California. What does that mean for European founders?",
      "source": "Crunchbase News"
    },
    {
      "title": "Exclusive: Brazil’s Fly Media Raises $10M To Bring Its Animated Characters To The U.S.",
      "link": "https://news.crunchbase.com/media-entertainment/fly-media-brazil-malu-sinistra-ai-youtube-influencers/",
      "date": "2026-12-03",
      "desc": "Malu Sinistra’s bid to become Brazil’s biggest influencer began in a series of short videos. Her animated soap opera now runs for half an hour or more each week on YouTube, and fans ask about her clothes and her life, ac",
      "source": "Crunchbase News"
    },
    {
      "title": "11 Companies Raised More Than Half Of November’s $50B In Startup Funding",
      "link": "https://news.crunchbase.com/venture/november-2026-global-startup-funding-anthropic-ipo-numbers/",
      "date": "2026-12-03",
      "desc": "Global venture funding rose 18% year over year to $50 billion in November, Crunchbase data shows. More than half of that money went to just 11 AI-related companies, each of which raised at least $500 million after alread",
      "source": "Crunchbase News"
    },
    {
      "title": "The Frontier Is Now Priced. Next Comes The Hard Part.",
      "link": "https://news.crunchbase.com/ai/anthropic-ipo-analysis-economic-impact-pricing-ai-alexander-kardos-nyheim-thomson-reuters-safe-sign-technologies/",
      "date": "2026-12-03",
      "desc": "Capability describes what a system can do on its best day. Economic value depends on what it does every time, especially in complex settings where mistakes are expensive.",
      "source": "Crunchbase News"
    },
    {
      "title": "Biotech Megarounds Are On The Rise, Boosted By AI",
      "link": "https://news.crunchbase.com/health-wellness-biotech/ai-megarounds-big-deals-data/",
      "date": "2026-12-02",
      "desc": "This year has delivered a record-setting biotech round, and eight of the largest biotech funding rounds in the Crunchbase dataset closed in 2026 or 2025.",
      "source": "Crunchbase News"
    },
    {
      "title": "If Your Startup Can't Survive Your Week Off, You Built A Job, Not A Company",
      "link": "https://news.crunchbase.com/workplace/startup-founder-leadership-advice-how-to-take-a-december-vacation/",
      "date": "2026-12-02",
      "desc": "A company that can run for a week without its founder is worth more than one that can't.",
      "source": "Crunchbase News"
    },
    {
      "title": "India gives global startup investors a clearer tax playbook after Tiger Global setback",
      "link": "https://techcrunch.com/2026/12/04/india-gives-global-startup-investors-a-clearer-tax-playbook-after-tiger-global-setback/",
      "date": "2026-12-04",
      "desc": "Months of industry lobbying have led to clarity on how overseas investors claim tax treaty benefits in India.",
      "source": "TechCrunch Startups"
    },
    {
      "title": "A former textile factory in Lithuania aims to become Europe's largest tech campus",
      "link": "https://techcrunch.com/2026/12/04/a-former-textile-factory-in-lithuania-aims-to-become-europes-largest-tech-campus/",
      "date": "2026-12-04",
      "desc": "Tech Zity Vilnius has officially opened its first two buildings in a former textile factory, as Lithuania's startup scene produces bigger companies in need of room to grow.",
      "source": "TechCrunch Startups"
    },
    {
      "title": "T. Rowe Price raises $880M for late-stage startups",
      "link": "https://techcrunch.com/2026/12/03/t-rowe-price-raises-880m-for-late-stage-startups/",
      "date": "2026-12-04",
      "desc": "T. Rowe Price, the 89-year-old firm best known for mutual funds, just raised about $880 million to buy into big startups like Anthropic and Databricks before they go public.",
      "source": "TechCrunch Startups"
    },
    {
      "title": "Inference startup Baseten raises $3B at $30B valuation",
      "link": "https://techcrunch.com/2026/12/03/inference-startup-baseten-raises-3b-at-30b-valuation/",
      "date": "2026-12-03",
      "desc": "This latest raise comes just six months after its last mega-raise and represents more than double a bump in valuation.",
      "source": "TechCrunch Startups"
    },
    {
      "title": "Vibe-coding startups look to advertising for growth, but spam risks loom",
      "link": "https://techcrunch.com/2026/12/03/vibe-coding-startups-look-to-advertising-for-growth-but-spam-risks-loom/",
      "date": "2026-12-03",
      "desc": "Google-backed Emergent and Silicon Valley startup Replit are integrating Google Ads into their AI coding platforms to help users attract customers.",
      "source": "TechCrunch Startups"
    },
    {
      "title": "Cognition reaches $78B valuation just 3 months after hitting $48B",
      "link": "https://techcrunch.com/2026/12/03/cognition-reaches-78b-valuation-just-3-months-after-hitting-48b/",
      "date": "2026-12-03",
      "desc": "Every few months in 2026, Cognition has raised a mega-round at a giant leap in valuation. The company says its annualized revenue run rate is now pacing at $1.4 billion.",
      "source": "TechCrunch Startups"
    },
    {
      "title": "Aikido quadruples its valuation to $4B, becoming Europe's most valuable cybersecurity startup",
      "link": "https://techcrunch.com/2026/12/03/aikido-quadruples-its-valuation-to-4b-becoming-europes-most-valuable-cybersecurity-startup/",
      "date": "2026-12-03",
      "desc": "Aikido's revenue has grown 400% in 10 months to about $100 million.",
      "source": "TechCrunch Startups"
    },
    {
      "title": "Tiger Global in talks to back India's BharatPe at a steep valuation cut",
      "link": "https://techcrunch.com/2026/12/02/tiger-global-in-talks-to-back-indias-bharatpe-at-a-steep-valuation-cut/",
      "date": "2026-12-03",
      "desc": "BharatPe is seeking around $100 million in fresh funding at different valuations for existing and new investors.",
      "source": "TechCrunch Startups"
    },
    {
      "title": "Magamac: Modular Automated Games and Manufacturing AI Civilization",
      "link": "https://news.ycombinator.com/item?id=43052204",
      "date": "2025-02-14",
      "desc": "",
      "points": 1,
      "source": "Hacker News"
    },
    {
      "title": "Show HN: Zyler – AI agent for marketing data that doesn't hallucinate",
      "link": "https://www.zyler.ai",
      "date": "2025-06-24",
      "desc": "",
      "points": 7,
      "source": "Hacker News"
    },
    {
      "title": "Pinecone raised $28M to bring search into the AI age",
      "link": "https://www.pinecone.io/learn/funding-search-ai-age/",
      "date": "2022-03-29",
      "desc": "",
      "points": 3,
      "source": "Hacker News"
    },
    {
      "title": "Meet PipeCandy, AI tipster for sales execs, that raised seed funding",
      "link": "https://www.techinasia.com/pipecandy-ai-for-sales-seed-funding",
      "date": "2017-03-09",
      "desc": "",
      "points": 2,
      "source": "Hacker News"
    },
    {
      "title": "Looking for a cofounder to replace finance ERPs",
      "link": "https://news.ycombinator.com/item?id=33157376",
      "date": "2022-10-10",
      "desc": "",
      "points": 7,
      "source": "Hacker News"
    },
    {
      "title": "Looking for someone to take over / acquire an early AI infra product (Rayrift)",
      "link": "https://news.ycombinator.com/item?id=46835090",
      "date": "2026-01-31",
      "desc": "",
      "points": 1,
      "source": "Hacker News"
    },
    {
      "title": "Raised $450k for my startup, here are the lessons I’ve learned along the way",
      "link": "https://www.omnisearch.ai/blog/funding-lessons",
      "date": "2022-01-05",
      "desc": "",
      "points": 5,
      "source": "Hacker News"
    },
    {
      "title": "Colab a platform to automate complex design tasks has raised $72M",
      "link": "https://www.startuphub.ai/ai-news/funding-round/2025/colab-raises-72m-to-advance-its-ai-engineering-platform/",
      "date": "2025-11-11",
      "desc": "",
      "points": 1,
      "source": "Hacker News"
    },
    {
      "title": "Discuss HN: Will 100M token LLMs replace most programmers?",
      "link": "https://news.ycombinator.com/item?id=41408657",
      "date": "2024-08-31",
      "desc": "",
      "points": 3,
      "source": "Hacker News"
    },
    {
      "title": "Ask HN: Advice on early-stage Hard-Tech funding requirements",
      "link": "https://news.ycombinator.com/item?id=41430288",
      "date": "2024-09-03",
      "desc": "",
      "points": 1,
      "source": "Hacker News"
    }
  ],
  "ph": [
    {
      "title": "SHOTCOUNT",
      "link": "https://www.producthunt.com/products/shotcount",
      "published": "2026-11-29",
      "desc": "AI that counts every basketball shot, live, from your phone Discussion | Link"
    },
    {
      "title": "Hannes Free Music Tools",
      "link": "https://www.producthunt.com/products/hannes-free-music-tools",
      "published": "2026-11-29",
      "desc": "8 instant Rust-WASM browser music tools Discussion | Link"
    },
    {
      "title": "AsoX",
      "link": "https://www.producthunt.com/products/asox",
      "published": "2026-12-04",
      "desc": "ASO with Apple Ads data for indie iOS & Android developers Discussion | Link"
    },
    {
      "title": "Automono",
      "link": "https://www.producthunt.com/products/automono",
      "published": "2026-11-18",
      "desc": "A black & white print of every iPhone photo, automatically Discussion | Link"
    },
    {
      "title": "DockDoor Pro",
      "link": "https://www.producthunt.com/products/dockdoor-pro",
      "published": "2026-12-01",
      "desc": "A Mac Dock with window previews, on every display Discussion | Link"
    },
    {
      "title": "Excalideo",
      "link": "https://www.producthunt.com/products/excalideo",
      "published": "2026-11-30",
      "desc": "The video editor for humans and AI agents Discussion | Link"
    },
    {
      "title": "CybeDefend Open Source",
      "link": "https://www.producthunt.com/products/cybedefend",
      "published": "2026-11-09",
      "desc": "The open source Snyk alternative your coding agent runs Discussion | Link"
    },
    {
      "title": "Toat",
      "link": "https://www.producthunt.com/products/toat",
      "published": "2026-12-01",
      "desc": "AI assistant with its own phone, so you can put yours down Discussion | Link"
    },
    {
      "title": "Wispr Flow Canto-2",
      "link": "https://www.producthunt.com/products/wisprflow",
      "published": "2026-11-24",
      "desc": "Wispr Flow's new speech model, 10x bigger than Canto-1 Discussion | Link"
    },
    {
      "title": "Deskora",
      "link": "https://www.producthunt.com/products/deskora-desktop-effects-for-mac",
      "published": "2026-12-03",
      "desc": "Animated seasonal effects over your Mac desktop Discussion | Link"
    }
  ],
  "showhn": [
    {
      "title": "Show HN: Bebox – back end in a box, inside a single process",
      "url": "https://bebox.run",
      "score": 8,
      "comments": 0
    },
    {
      "title": "Show HN: Photonic Reservoir Compressor – Hybrid Sin Optical and RANS Compression",
      "url": "https://github.com/synthesis496/photonic-reservoir-compressor/",
      "score": 2,
      "comments": 0
    },
    {
      "title": "Show HN: D20 Bench – Code-Graded Benchmark for LLMs as 5E Game Masters",
      "url": "https://d20bench.com",
      "score": 24,
      "comments": 1
    },
    {
      "title": "Show HN: Scene.p10node – A handbook of camera angles, shots and film technique",
      "url": "https://scene.p10node.org/en",
      "score": 151,
      "comments": 17
    },
    {
      "title": "Show HN: Post-quantum secure boot for the ESP32 and Pico 2",
      "url": "https://github.com/microtun/microtun-boot",
      "score": 82,
      "comments": 28
    },
    {
      "title": "Show HN: Ibex a C++ engine for Polars and standalone DSL",
      "url": "https://ibexlang.org/polars.html",
      "score": 24,
      "comments": 7
    },
    {
      "title": "Show HN: Study with a pen and paper, using AI as a tutor and grader",
      "url": "https://github.com/nichochar/ari",
      "score": 6,
      "comments": 1
    },
    {
      "title": "Show HN: Job Board for Bicycle Jobs",
      "url": "https://bikejobboard.com/",
      "score": 2,
      "comments": 0
    },
    {
      "title": "Show HN: Keep the AI polish. Show your human thinking for social media posts",
      "url": "https://original-thinking.github.io/",
      "score": 4,
      "comments": 0
    },
    {
      "title": "Show HN: Kapelle – Terminal chat room for your agents",
      "url": "https://github.com/EdwardLiuyc/kapelle",
      "score": 4,
      "comments": 2
    }
  ],
  "hn": [
    {
      "title": "Owls in Towels",
      "url": "https://owlsintowels.org/",
      "score": 159,
      "comments": 16
    },
    {
      "title": "Joint statement from Anthropic and OpenAI on recent advances in cryptography",
      "url": "https://www.anthropic.com/news/joint-statement-cryptography",
      "score": 939,
      "comments": 676
    },
    {
      "title": "The bitter lesson for agent memory",
      "url": "https://hatchery.build/blog/the-bitter-lesson-for-agent-memory",
      "score": 134,
      "comments": 43
    },
    {
      "title": "Linux 7.3 on a stock 4 MB Macintosh Plus",
      "url": "https://github.com/ActionRetro/nugget-linux",
      "score": 61,
      "comments": 15
    },
    {
      "title": "OpenBridge, a modern standard for industrial UIs",
      "url": "https://www.openbridge.no",
      "score": 210,
      "comments": 37
    },
    {
      "title": "I gave Claude a $100 drone and some instructions",
      "url": "https://oleksgorpynich.com/blog/claude-drone",
      "score": 44,
      "comments": 10
    },
    {
      "title": "Open Music Theory",
      "url": "https://viva.pressbooks.pub/openmusictheory/",
      "score": 23,
      "comments": 4
    },
    {
      "title": "Your Attention Costs $100k",
      "url": "https://tornikeo.com/your-attention-costs-100k/",
      "score": 1064,
      "comments": 447
    },
    {
      "title": "Show HN: Bebox – back end in a box, inside a single process",
      "url": "https://bebox.run",
      "score": 8,
      "comments": 0
    },
    {
      "title": "NSF – Accelerated Bachelor's to PhD (AccelPhD)",
      "url": "https://www.nsf.gov/funding/opportunities/accelphd-accelerated-bachelors-phd",
      "score": 8,
      "comments": 4
    },
    {
      "title": "OpenSSH: \"switch default key type generated to ECDSA NISTP384\"",
      "url": "https://github.com/openssh/openssh-portable/commit/5b63da24d393ec5f08ec4371e09b692fc86587a8",
      "score": 562,
      "comments": 288
    },
    {
      "title": "DKIM was introduced at a unlucky time; or, happy 20 years of CVE-2008-0166",
      "url": "https://dreamstation.systems/personal/dkimdebian.html",
      "score": 182,
      "comments": 30
    }
  ],
  "hf": [],
  "github": [
    {
      "name": "wrong-nebula/forma",
      "url": "https://github.com/wrong-nebula/forma",
      "stars": 9956,
      "desc": "A 1.2 MB pure-Rust rewrite of headless Blender built for AI agents — 3D B-rep modeling engine, CLI, and MCP server"
    },
    {
      "name": "mxhm11cr/WSM",
      "url": "https://github.com/mxhm11cr/WSM",
      "stars": 3797,
      "desc": "Run macOS applications on your Windows desktop, with a background runtime and integrated app windows."
    },
    {
      "name": "gamingwithhomie/larp",
      "url": "https://github.com/gamingwithhomie/larp",
      "stars": 2452,
      "desc": "larp (CNF Build) - GPL-3.0-or-later Xbox Series to Windows D3D12 compatibility layer source (commit 1c2a608). No game fi"
    },
    {
      "name": "openai/mcpfs",
      "url": "https://github.com/openai/mcpfs",
      "stars": 1781,
      "desc": "MCP Filesystem Tools"
    },
    {
      "name": "luka0x12/Lyra",
      "url": "https://github.com/luka0x12/Lyra",
      "stars": 1649,
      "desc": "A 326M-parameter decoder-only Transformer trained from scratch on 6.4B tokens using a single RTX 3060 Ti. Includes the f"
    },
    {
      "name": "Futureppo/fuck_baidunetdisk",
      "url": "https://github.com/Futureppo/fuck_baidunetdisk",
      "stars": 1166,
      "desc": "去你妈的限速，百度网盘不限速下载！"
    },
    {
      "name": "Wangdev0/ebti",
      "url": "https://github.com/Wangdev0/ebti",
      "stars": 1162,
      "desc": "Open-source market event engine. Solana, Robinhood Chain, and file imports become one record: who, action, asset, time, "
    },
    {
      "name": "seeARMS/keystone",
      "url": "https://github.com/seeARMS/keystone",
      "stars": 1102,
      "desc": "A free, open-source virtual AI Key and AI Port for UniFi Protect: plain-English search, event descriptions and third-par"
    },
    {
      "name": "rinbayconra1977/mit-institute-free-ai-api",
      "url": "https://github.com/rinbayconra1977/mit-institute-free-ai-api",
      "stars": 1082,
      "desc": "Massachusetts Institute of Technology - Institute of AI. Free AI API: all top models (Claude, GPT, GLM) via one OpenAI-c"
    },
    {
      "name": "okimesem1983/blender-ai-mcp-addon",
      "url": "https://github.com/okimesem1983/blender-ai-mcp-addon",
      "stars": 1070,
      "desc": "AI assistant and MCP server for Blender: visual chat, scene tools, multi-agent workflows. Works with ChatGPT/GPT, Claude"
    }
  ],
  "ai": [
    {
      "name": "pihedy/laravel-cobol",
      "url": "https://github.com/pihedy/laravel-cobol",
      "stars": 222,
      "desc": "The COBOL framework for ambitious mainframe applications. AI-first, 1959-ready. Ship confidently. Understand optionally."
    },
    {
      "name": "BarrierPupa58/Upscayl",
      "url": "https://github.com/BarrierPupa58/Upscayl",
      "stars": 212,
      "desc": "Free AI image upscaler for Windows. Real-ESRGAN models, GPU acceleration and batch mode. Upscale 4× (or 16×) offline wit"
    },
    {
      "name": "PrivateInverter/ComfyUI",
      "url": "https://github.com/PrivateInverter/ComfyUI",
      "stars": 212,
      "desc": "Node-based GUI, API and backend for diffusion models. Build image, video and audio pipelines on a graph and run them 100"
    },
    {
      "name": "Oiltheexemplify/ai-crypto-signals",
      "url": "https://github.com/Oiltheexemplify/ai-crypto-signals",
      "stars": 180,
      "desc": "AI crypto signal bot for Windows. Real time entries, take profit and stop loss for BTC, ETH and top altcoins. Works as a"
    },
    {
      "name": "Onyxoacolander/ai-image-upscaler",
      "url": "https://github.com/Onyxoacolander/ai-image-upscaler",
      "stars": 179,
      "desc": "Free AI image upscaler for Windows. Upscale photos up to 4x with a local model. No cloud, no upload limits, no account."
    },
    {
      "name": "ammarkassabli/ai-site-cloner",
      "url": "https://github.com/ammarkassabli/ai-site-cloner",
      "stars": 121,
      "desc": "AI Site Cloner: Pixel-Accurate Next.js Replication with Spec-Gated AI Builders"
    }
  ],
  "skillsReal": [
    {
      "name": "academy-guide",
      "url": "https://github.com/anthropics/skills/tree/main/skills/academy-guide"
    },
    {
      "name": "algorithmic-art",
      "url": "https://github.com/anthropics/skills/tree/main/skills/algorithmic-art"
    },
    {
      "name": "brand-guidelines",
      "url": "https://github.com/anthropics/skills/tree/main/skills/brand-guidelines"
    },
    {
      "name": "canvas-design",
      "url": "https://github.com/anthropics/skills/tree/main/skills/canvas-design"
    },
    {
      "name": "claude-api",
      "url": "https://github.com/anthropics/skills/tree/main/skills/claude-api"
    },
    {
      "name": "discernment-nudge",
      "url": "https://github.com/anthropics/skills/tree/main/skills/discernment-nudge"
    },
    {
      "name": "doc-coauthoring",
      "url": "https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring"
    },
    {
      "name": "docx",
      "url": "https://github.com/anthropics/skills/tree/main/skills/docx"
    },
    {
      "name": "frontend-design",
      "url": "https://github.com/anthropics/skills/tree/main/skills/frontend-design"
    },
    {
      "name": "internal-comms",
      "url": "https://github.com/anthropics/skills/tree/main/skills/internal-comms"
    },
    {
      "name": "mcp-builder",
      "url": "https://github.com/anthropics/skills/tree/main/skills/mcp-builder"
    },
    {
      "name": "pdf",
      "url": "https://github.com/anthropics/skills/tree/main/skills/pdf"
    },
    {
      "name": "pptx",
      "url": "https://github.com/anthropics/skills/tree/main/skills/pptx"
    },
    {
      "name": "skill-creator",
      "url": "https://github.com/anthropics/skills/tree/main/skills/skill-creator"
    },
    {
      "name": "slack-gif-creator",
      "url": "https://github.com/anthropics/skills/tree/main/skills/slack-gif-creator"
    },
    {
      "name": "theme-factory",
      "url": "https://github.com/anthropics/skills/tree/main/skills/theme-factory"
    },
    {
      "name": "web-artifacts-builder",
      "url": "https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder"
    },
    {
      "name": "webapp-testing",
      "url": "https://github.com/anthropics/skills/tree/main/skills/webapp-testing"
    },
    {
      "name": "xlsx",
      "url": "https://github.com/anthropics/skills/tree/main/skills/xlsx"
    }
  ],
  "skillCandidates": [
    {
      "name": "code-yeongyu/oh-my-openagent",
      "url": "https://github.com/code-yeongyu/oh-my-openagent",
      "stars": 71333,
      "desc": "OmO: Just type \"mass ulw\" keyword with your prompt. Now you are the master of graph engineering.",
      "updated": "2026-12-06"
    },
    {
      "name": "ayghri/i-have-adhd",
      "url": "https://github.com/ayghri/i-have-adhd",
      "stars": 64692,
      "desc": "A skill to stop your coding agent from burying the answer. ADHD-friendly output.",
      "updated": "2026-12-06"
    },
    {
      "name": "coreyhaines31/marketingskills",
      "url": "https://github.com/coreyhaines31/marketingskills",
      "stars": 64592,
      "desc": "Marketing skills for Claude Code and AI agents. CRO, copywriting, SEO, analytics, and growth engineering.",
      "updated": "2026-12-05"
    },
    {
      "name": "K-Dense-AI/scientific-agent-skills",
      "url": "https://github.com/K-Dense-AI/scientific-agent-skills",
      "stars": 59672,
      "desc": "Turn any AI agent into an AI Scientist. The #1 Agent Skills library for science, used by 250,000+ scientists worldwide. ",
      "updated": "2026-11-30"
    },
    {
      "name": "obsidianmd/obsidian-skills",
      "url": "https://github.com/obsidianmd/obsidian-skills",
      "stars": 56478,
      "desc": "Teach your agent to use Obsidian and open formats including Markdown, Bases, JSON Canvas.",
      "updated": "2026-11-26"
    },
    {
      "name": "wshobson/agents",
      "url": "https://github.com/wshobson/agents",
      "stars": 43249,
      "desc": "Plugins, agents, skills, and commands for Claude Code, Codex CLI, Cursor, OpenCode, Antigravity CLI, GitHub Copilot, and",
      "updated": "2026-12-02"
    },
    {
      "name": "upstash/context7",
      "url": "https://github.com/upstash/context7",
      "stars": 65948,
      "desc": "Context7 Platform -- Up-to-date docs for AI agents",
      "updated": "2026-12-05"
    },
    {
      "name": "sansan0/TrendRadar",
      "url": "https://github.com/sansan0/TrendRadar",
      "stars": 64105,
      "desc": "⭐AI-driven public opinion & trend monitor with multi-platform aggregation, RSS, web search, MCP & smart alerts.🎯 告别信息过载",
      "updated": "2026-11-29"
    },
    {
      "name": "ChromeDevTools/chrome-devtools-mcp",
      "url": "https://github.com/ChromeDevTools/chrome-devtools-mcp",
      "stars": 61026,
      "desc": "Chrome DevTools for coding agents",
      "updated": "2026-12-03"
    },
    {
      "name": "DeusData/codebase-memory-mcp",
      "url": "https://github.com/DeusData/codebase-memory-mcp",
      "stars": 49663,
      "desc": "Local code intelligence for developers and AI agents. Connect code, docs and infrastructure in a persistent graph, with ",
      "updated": "2026-12-05"
    },
    {
      "name": "reactive-resume/reactive-resume",
      "url": "https://github.com/reactive-resume/reactive-resume",
      "stars": 46393,
      "desc": "A one-of-a-kind resume builder that keeps your privacy in mind. Completely secure, customizable, portable, open-source a",
      "updated": "2026-12-03"
    }
  ],
  "errors": [
    "Hugging Face: Command failed: curl.exe -sS --max-time 30 -H User-Agent: workbench-intel/1.0 -L https://huggingface.co/api/models?sort=trendingScore&direction=-1&limit=8\ncurl: (35) Send failure: Connection was reset\r\n"
  ]
};
