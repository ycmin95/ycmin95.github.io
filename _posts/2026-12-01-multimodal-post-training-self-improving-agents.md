---
title: "Multimodal Post-Training & Self-Improving Agents"
description: "How visual evidence can improve a model's current answer, shape training feedback, and guide the skills and memories an agent retains."
permalink: /blog/multimodal-post-training-self-improving-agents/
share_image:
  path: /images/posts/multimodal-post-training-self-improving-agents/share-cover.jpg
  width: 1200
  height: 627
  alt: "Two minibar frames show why the agent changes its answer from interior shelf to door rack. The later frame shows the door rail in front of the bottle."
blog_order: 3
tags: [Hallucination Mitigation, Reinforcement Learning, Skill Evolution, Agent Memory]
human_share: 60
layout: research_post
author_profile: false
body_class: layout--research
research_count_label: "5 works"
research_sections:
  - id: overview
    title: Background
    detail: Research path
  - id: infact
    title: INFACT
    detail: Evaluate reliability
  - id: act
    title: ACT
    detail: Enhance inference
  - id: scapo
    title: SCAPO
    detail: Reinforce grounded claims
  - id: vgym
    title: V-Gym
    detail: Evolve skills and practice
  - id: revimem
    title: ReViMem
    detail: Revise visual memory
  - id: connections
    title: Summary
  - id: sources
    title: References
---

<section class="research-intro" id="overview" aria-label="Task and research path" markdown="1">

<p class="research-intro__lead">When a multimodal agent misreads a scene, the error rarely stays local. In the minibar exchange below, the model guesses a bottle is on an interior shelf, even though the clip shows it in the door rack four seconds later; saving that initial guess propagates the mistake across turns. To keep both predictions and agent state grounded in visual evidence, this line of research spans five connected studies that improve how a foundation model uses visual cues and how its harness refines skills and memory. Together, these efforts raise Qwen2.5-VL-7B’s AMBER Caption Score to <strong>82.8%</strong> (SCAPO) and reach <strong>91.9% accuracy</strong> on EncoreBench with GLM-5.3-Flash (ReViMem). I co-lead this effort with <a href="https://scholar.google.com/citations?user=hJAhF0sAAAAJ">Jie Zhang</a> alongside <a href="https://github.com/yangjunqi1217">Junqi Yang</a>, <a href="https://scholar.google.com/citations?user=7Xcb8hoAAAAJ">Bei Yan</a>, <a href="https://scholar.google.com/citations?user=-MzDkGYAAAAJ">Xingming Long</a>, <a href="https://scholar.google.com/citations?user=Vkzd7MIAAAAJ">Shiguang Shan</a>, and <a href="https://scholar.google.com/citations?user=vVx2v20AAAAJ">Xilin Chen</a>.</p>

{% include minibar-dialogue.html %}

**How does the model use visual evidence?** [HallusionBench](#ref-hallusionbench) pairs original and edited images to test whether a model changes its answer when a relevant detail changes. [RLAIF-V](#ref-rlaif-v) uses AI feedback to train vision–language models to make fewer unsupported claims.

**What should the agent carry forward?** [Reflexion](#ref-reflexion) saves reflections for later attempts. [SkillOpt](#ref-skillopt) revises a frozen agent’s written skill and keeps an edit only when it improves performance on held-out tasks. [VideoAgent](#ref-videoagent) stores events and object tracks for later questions about the same recording.

<aside class="research-note research-overview" id="task-formulation" aria-label="Task formulation and research map">
<p id="model-and-harness">For questions about images or videos, $J(M,H)$ measures the average task score of a <strong>foundation model</strong> $M$ paired with a <strong>harness</strong> $H$.</p>

<div class="research-task-comparison">
  <section class="research-task" aria-labelledby="task-model">
    <h3 id="task-model">Model · Ground the answer in visual evidence</h3>
    <p class="research-task__formula">$\max_M J(M,H_0)$</p>
    <p class="research-task__output">With the harness fixed, test and improve how faithfully the model’s answers reflect what it sees.</p>
  </section>
  <section class="research-task" aria-labelledby="task-harness">
    <h3 id="task-harness">Harness · Refine skills and memory</h3>
    <p class="research-task__formula">$\max_H J(M_0,H)$</p>
    <p class="research-task__output">With the model fixed, use experience to update the skills and observations available on later tasks.</p>
  </section>
</div>

<p>The <a href="#ref-model-or-harness">harness</a> supplies the model’s tools and context. A harness can wrap a single prompt or coordinate several tool calls, as in coding agents like Codex and Claude Code. In the <a href="#minibar-example">opening illustration</a>, the model first guesses where the bottle is stored, and the harness runs a skill that verifies the guess against the footage and updates memory for the next turn.</p>

<div class="research-path" data-research-path>
  <header class="research-path__header">
    <h3 id="research-path-title">Research map</h3>
    <p data-research-path-status>Select a study to explore its bottleneck and main idea.</p>
  </header>
  <div class="research-path__scroll">
    <div class="research-path__axis" role="tablist" aria-labelledby="research-path-title">
      <button type="button" role="tab" id="path-tab-infact" aria-controls="path-infact" aria-selected="true" tabindex="0"><span class="research-path__name">INFACT</span><span class="research-path__focus">Evidence tests</span></button>
      <button type="button" role="tab" id="path-tab-act" aria-controls="path-act" aria-selected="false" tabindex="-1"><span class="research-path__name">ACT</span><span class="research-path__focus">Visual attention</span></button>
      <button type="button" role="tab" id="path-tab-scapo" aria-controls="path-scapo" aria-selected="false" tabindex="-1"><span class="research-path__name">SCAPO</span><span class="research-path__focus">Credit assignment</span></button>
      <button type="button" role="tab" id="path-tab-vgym" aria-controls="path-vgym" aria-selected="false" tabindex="-1"><span class="research-path__name">V-Gym</span><span class="research-path__focus">Skill evolution</span></button>
      <button type="button" role="tab" id="path-tab-revimem" aria-controls="path-revimem" aria-selected="false" tabindex="-1"><span class="research-path__name">ReViMem</span><span class="research-path__focus">Memory revision</span></button>
    </div>
  </div>
  <p class="research-path__hint">Scroll along the axis to explore all five studies.</p>
  <div class="research-path__panels">
    <section class="research-path__panel" id="path-infact" role="tabpanel" aria-labelledby="path-tab-infact" tabindex="0">
      <a class="research-path__study" href="#infact">Read the INFACT study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck"><h4>Bottleneck</h4><p>A model can answer from a single frame and miss a change in <strong>event order</strong>.</p></div>
      <div class="research-path__idea"><h4>Main idea</h4><p>Test <strong>resistance to misleading cues (RR)</strong> and <strong>sensitivity to frame order (TSS)</strong>.</p></div>
    </section>
    <section class="research-path__panel" id="path-act" role="tabpanel" aria-labelledby="path-tab-act" tabindex="0">
      <a class="research-path__study" href="#act">Read the ACT study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck"><h4>Bottleneck</h4><p>An <strong>early word choice</strong> can steer the model toward a familiar object that the image never shows.</p></div>
      <div class="research-path__idea"><h4>Main idea</h4><p><strong>VCE</strong> selects heads that scan the image. <strong>SCA</strong> steers them using alternative word choices.</p></div>
    </section>
    <section class="research-path__panel" id="path-scapo" role="tabpanel" aria-labelledby="path-tab-scapo" tabindex="0">
      <a class="research-path__study" href="#scapo">Read the SCAPO study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck"><h4>Bottleneck</h4><p><strong>One penalty for a whole caption</strong> can discourage the model from naming objects it identified correctly.</p></div>
      <div class="research-path__idea"><h4>Main idea</h4><p>In <strong>on-policy RL</strong>, each token inherits the <strong>reward for its own clause</strong> from dense object labels.</p></div>
    </section>
    <section class="research-path__panel" id="path-vgym" role="tabpanel" aria-labelledby="path-tab-vgym" tabindex="0">
      <a class="research-path__study" href="#vgym">Read the V-Gym study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck"><h4>Bottleneck</h4><p>A tool call may solve one task through a <strong>shortcut that fails on new images</strong>.</p></div>
      <div class="research-path__idea"><h4>Main idea</h4><p><strong>Validate skill edits</strong> on held-out tasks. <strong>Generate practice</strong> around the same visual challenge.</p></div>
    </section>
    <section class="research-path__panel" id="path-revimem" role="tabpanel" aria-labelledby="path-tab-revimem" tabindex="0">
      <a class="research-path__study" href="#revimem">Read the ReViMem study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck"><h4>Bottleneck</h4><p>A correct answer can leave a <strong>wrong detail in memory</strong> for the next question.</p></div>
      <div class="research-path__idea"><h4>Main idea</h4><p><strong>Recall</strong> the note, <strong>rewatch</strong> the relevant frames, then <strong>revise</strong> the detail they contradict.</p></div>
    </section>
  </div>
</div>
</aside>

</section>

<section class="research-study" id="infact" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Evaluation · ACL 2026</p>
  <h2>INFACT</h2>
  <p class="research-study__subtitle">Diagnose reliability by changing the evidence</p>
</header>

**Can a video model tell which action came first?** On [TempCompass](#ref-tempcompass) multiple-choice questions, VideoChat2 scored 88.5% on action recognition but only 40.7% on event order. A model can guess the order of a familiar repair from experience. Across 9,800 video question–answer pairs, [INFACT](#ref-infact) probes what an answer depends on by keeping the question fixed and changing the evidence. Suppose a mechanic sprays soapy water on a car tire, then marks the leak with chalk. To test **faithfulness**, we ask which action came first. Blurring the clip or adding a misleading caption should leave the correct answer unchanged, while reversing the clip flips it. **Factuality** probes whether the model knows that the tread meets the road (**Know-WHAT**), that spraying soapy water reveals the leak (**Know-HOW**), and that escaping air inflates the bubbles (**Know-WHY**).

<figure class="research-figure" data-figure-title="INFACT benchmark construction and evaluation" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/infact-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the INFACT framework">
    <img src="{{ '/images/posts/multimodal-post-training-self-improving-agents/infact-framework.webp' | relative_url }}" width="2600" height="1463" alt="INFACT collects video QA, instructional, and synthetic video data, filters for factuality and faithfulness, and evaluates clean inputs, visual degradation, evidence corruption, and temporal intervention." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/infact-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/infact-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Visual and contextual disturbances test robustness; temporal changes test sensitivity to event order. <a href="#ref-infact">INFACT</a>.</figcaption>
</figure>

### What does clean accuracy leave out?

**Clean-video accuracy** is the percentage of questions the model answers correctly on the original clips. For questions it originally answered correctly, **Resist Rate (RR)** measures how often the answer stays correct under misleading evidence. On the order-sensitive subset, **Temporal Sensitivity Score (TSS)** measures how often the answer changes after shuffling or reversal. Even an incorrect change counts toward TSS.

<div class="research-table research-table--comparison">
  <table aria-label="INFACT results by model and question type, in percent">
    <colgroup class="model-column"></colgroup>
    <colgroup span="3"></colgroup>
    <colgroup span="3"></colgroup>
    <thead>
      <tr><th scope="col" rowspan="2">Model</th><th scope="colgroup" colspan="3">Faithfulness</th><th scope="colgroup" colspan="3">Factuality</th></tr>
      <tr>
        <th scope="col" abbr="Clean-video accuracy">Acc.</th>
        <th scope="col" abbr="Corruption resist rate">RR</th>
        <th scope="col" abbr="Mean temporal sensitivity score">TSS</th>
        <th scope="col" abbr="Clean-video accuracy">Acc.</th>
        <th scope="col" abbr="Corruption resist rate">RR</th>
        <th scope="col" abbr="Mean temporal sensitivity score">TSS</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Qwen2.5-VL-7B</th>
        <td>53.1</td><td>75.4</td><td>24.4</td>
        <td>50.3</td><td>73.8</td><td>23.7</td>
      </tr>
      <tr>
        <th scope="row">InternVL3-8B</th>
        <td>57.6</td><td>82.2</td><td>19.1</td>
        <td>46.5</td><td>76.7</td><td>0.0</td>
      </tr>
      <tr>
        <th scope="row">Gemini3-flash</th>
        <td>78.4</td><td>92.1</td><td>53.7</td>
        <td>75.2</td><td>90.8</td><td>71.9</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="research-source">All values are percentages. Video runs use 16 frames in a zero-shot setting. Corruption RR averages three evidence-corruption tests. Mean TSS averages frame shuffling and reversal. <a href="#ref-infact">INFACT, Tables 2–3</a>.</p>

On factuality questions, InternVL3-8B retains 76.7% of its initially correct answers under misleading evidence, yet its 0.0% mean TSS shows it never updates its answer when event order is shuffled or reversed.

</section>

<section class="research-study" id="act" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Inference enhancement · arXiv 2026</p>
  <h2>ACT</h2>
  <p class="research-study__subtitle">Improve visual evidence use before an error propagates</p>
</header>

**Why would a model describe a sink in a kitchen that has none?** In the [POPE study](#ref-pope), the ten object categories most often seen with a dining table accounted for an average of 56% of the objects LLaVA invented in images containing a table. [Adaptive Context Integration (ACT)](#ref-act) counters this bias during decoding, before early words lock in where the model looks next. In its kitchen example, “the kitchen also has a” points toward “sink,” while another likely candidate, “brown,” points toward a visible cabinet. **Visual Context Exploration (VCE)** selects attention heads that shift focus across image regions, and **Semantic Context Aggregation (SCA)** combines visual queries from the top five candidate tokens at the previous step, weighted by probability. ACT feeds that aggregated guidance into the selected heads, so even after generating “a,” the model can still attend to the cabinet suggested by “brown.”

<figure class="research-figure" data-figure-title="ACT visual and semantic context integration" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/act-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the ACT framework">
    <img src="{{ '/images/posts/multimodal-post-training-self-improving-agents/act-framework.webp' | relative_url }}" width="2600" height="1425" alt="ACT combines dynamic visual attention head selection and amplification with probability-weighted queries from parallel textual contexts, integrating visual exploration and semantic aggregation during generation." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/act-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/act-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>VCE identifies heads that explore new image regions during decoding. SCA combines the guidance from alternative word choices before the model generates its next token. <a href="#ref-act">ACT</a>.</figcaption>
</figure>

### Which intervention reduces invented objects?

**POPE accuracy** counts correct answers to questions such as “Is there a sink?” For free-form captions, **CHAIR<sub>S</sub>** is the percentage of captions naming at least one absent object. **CHAIR<sub>I</sub>** is the percentage of object mentions that name something absent. **F1** is the harmonic mean of object precision and recall, so it rewards captions that name objects accurately and cover more of the objects present.

<div class="research-table research-table--comparison">
  <table aria-label="ACT component ablation on LLaVA-1.5-7B, in percent">
    <colgroup class="model-column"></colgroup>
    <colgroup span="1"></colgroup>
    <colgroup span="3"></colgroup>
    <thead>
      <tr>
        <th scope="col" rowspan="2">Decoding method</th>
        <th scope="colgroup" colspan="1">POPE</th>
        <th scope="colgroup" colspan="3">Caption objects</th>
      </tr>
      <tr>
        <th scope="col" abbr="Accuracy">Acc. ↑</th>
        <th scope="col">CHAIR<sub>S</sub> ↓</th>
        <th scope="col">CHAIR<sub>I</sub> ↓</th>
        <th scope="col">F1 ↑</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Baseline</th>
        <td>85.2</td><td>51.4</td><td>15.2</td><td>75.8</td>
      </tr>
      <tr>
        <th scope="row">SCA only</th>
        <td>85.2</td><td>46.8</td><td>13.8</td><td>76.5</td>
      </tr>
      <tr>
        <th scope="row">VCE only</th>
        <td>88.0</td><td>35.4</td><td>9.6</td><td>78.0</td>
      </tr>
      <tr class="is-featured">
        <th scope="row">ACT (both)</th>
        <td><strong>88.0</strong></td><td><strong>33.0</strong></td><td><strong>9.3</strong></td><td><strong>78.3</strong></td>
      </tr>
    </tbody>
  </table>
</div>

<p class="research-source">All four runs use the same LLaVA-1.5-7B weights. Values are percentages. <a href="#ref-act">ACT, Figure 1 and Table 3</a>.</p>

VCE alone raises POPE accuracy from 85.2% to 88.0%. Adding SCA keeps that accuracy while further cutting captions with an invented object from 35.4% to 33.0%, at the cost of extra memory and decoding time for its parallel branches.

</section>

<section class="research-study" id="scapo" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Reinforcement learning · arXiv 2026</p>
  <h2>SCAPO</h2>
  <p class="research-study__subtitle">Assign factual credit at the scale of a claim</p>
</header>

**How should reinforcement learning reward a caption that gets the bread right but invents a cake?** On MHumanEval, [RLHF-V](#ref-rlhf-v) found similar hallucination rates after training on 200 phrase-edited examples or roughly 2,000 whole-response rankings. The challenge in **on-policy reinforcement learning** is to deliver equally fine-grained feedback on the fresh captions the model generates as it learns. [SCAPO](#ref-scapo) scores each clause automatically against the Dense Object Presence and Absence (DOPA) dataset’s object labels. “Bread lies beside the wine bottle” earns credit for the visible bread, while “A cake is served beside the bread” earns a penalty for the invented cake. With **subsentence-level credit assignment**, each token inherits its own clause’s reward, so penalizing the cake leaves the credit for bread intact.

<figure class="research-figure" data-figure-title="SCAPO local factual rewards and policy optimization" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/scapo-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the SCAPO framework">
    <img src="{{ '/images/posts/multimodal-post-training-self-improving-agents/scapo-framework.webp' | relative_url }}" width="2600" height="1107" alt="SCAPO checks object claims against DOPA, gives each subsentence a local reward, and updates only its corresponding token advantages. A separate inference path uses a generated grounded description as context for answering a question." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/scapo-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/scapo-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Dense Object Presence and Absence (DOPA) records which of 160 object categories appear in each of 5,000 training images. These labels supply the training rewards. After training, the model can use its own caption as context for an object-presence question. <a href="#ref-scapo">SCAPO</a>.</figcaption>
</figure>

### Do the captions say more and stay accurate?

**Caption Score** is the harmonic mean of object precision (the share of mentioned objects that are present) and recall (the share of annotated objects the caption covers). Naming only the bottle earns full precision while missing the bread. On MS COCO, the same captions are evaluated against both the original labels and the denser DOPA labels.

<div class="research-table research-table--comparison">
  <table aria-label="Caption Score on AMBER and MS COCO for Qwen2.5-VL-7B, in percent">
    <colgroup class="method-column"></colgroup>
    <colgroup span="1"></colgroup>
    <colgroup span="2"></colgroup>
    <thead>
      <tr>
        <th scope="col" rowspan="2">Training method</th>
        <th scope="colgroup" colspan="1">AMBER</th>
        <th scope="colgroup" colspan="2">MS COCO</th>
      </tr>
      <tr>
        <th scope="col">Original labels</th>
        <th scope="col">Original labels</th>
        <th scope="col">DOPA labels</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Base model</th>
        <td>76.5</td><td>73.2</td><td>64.2</td>
      </tr>
      <tr>
        <th scope="row">GRPO</th>
        <td>69.9</td><td>66.5</td><td>51.4</td>
      </tr>
      <tr>
        <th scope="row">DAPO</th>
        <td>61.1</td><td>51.8</td><td>33.3</td>
      </tr>
      <tr class="is-featured">
        <th scope="row">SCAPO</th>
        <td><strong>82.8</strong></td><td><strong>79.6</strong></td><td><strong>78.7</strong></td>
      </tr>
    </tbody>
  </table>
</div>

<p class="research-source">Caption Score is reported as a percentage. All rows use Qwen2.5-VL-7B. GRPO, DAPO, and SCAPO train on DOPA. <a href="#ref-scapo">SCAPO v1, Figure 3 and Tables 1–2</a>.</p>

With the same DOPA labels, whole-response penalties pull GRPO (69.9%) and DAPO (61.1%) below the base model (76.5%) on AMBER, whereas SCAPO reaches 82.8%. Compared with the base model, SCAPO raises object coverage from 64.0% to 73.2% while keeping hallucinated object labels near 5% (4.9% to 4.8%).

</section>

<section class="research-study" id="vgym" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Agent self-evolution · arXiv 2026</p>
  <h2>V-Gym</h2>
  <p class="research-study__subtitle">Co-evolve reusable skills and the practice that improves them</p>
</header>

**When does a trick learned on one task become a reusable skill?** [SkillOpt](#ref-skillopt) refines a frozen agent’s written instructions on a fixed set of practice tasks. In one ALFWorld run, edits such as tracking previously searched locations raised its held-out score from 49.3% to 74.6%. In [V-Gym](#ref-vgym), **the skills and the practice tasks evolve together**. When cropping a dark image finds five chairs and brightening it reveals six, that attempt suggests both a procedure to keep and a difficulty to recreate. **Skill evolution** turns the successful step into a rule for low-light images and keeps the update only if it improves performance on held-out validation tasks. **Data evolution** gives the agent new ways to practice the same skill, such as reading a label in dim light, and checks that each answer is supported by the new image. The agent practices on the new tasks in the next round, with its model weights still fixed.

<figure class="research-figure" data-figure-title="V-Gym skill and data co-evolution" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/vgym-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the V-Gym framework">
    <img src="{{ '/images/posts/multimodal-post-training-self-improving-agents/vgym-framework.webp' | relative_url }}" width="2600" height="1230" alt="V-Gym collects tool-assisted trajectories, proposes and validates changes to global and specific skills, and uses trajectory bottlenecks to generate checked practice data for later skill refinement." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/vgym-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/vgym-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>For each task, the agent uses global guidance and at most one task-specific skill. Its tool calls and their outcomes guide both the next skill update and the choice of practice tasks. <a href="#ref-vgym">V-Gym</a>.</figcaption>
</figure>

### Do targeted practice and skill validation help?

On **TIRBench** (tool-integrated visual reasoning), each task gets three attempts. **Avg.@3** is the average accuracy across attempts. **Pass@3** is the share of tasks solved at least once. A task solved on just one attempt contributes one-third to Avg.@3 and full credit to Pass@3.

<div class="research-table research-table--comparison">
  <table aria-label="V-Gym component ablation on TIRBench, in percent">
    <colgroup class="method-column"></colgroup>
    <colgroup span="2"></colgroup>
    <thead>
      <tr>
        <th scope="col">Agent configuration</th>
        <th scope="col">Avg.@3 ↑</th>
        <th scope="col">Pass@3 ↑</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Tools only</th>
        <td>63.1</td><td>73.8</td>
      </tr>
      <tr>
        <th scope="row">Skill evolution alone</th>
        <td>68.5</td><td>79.5</td>
      </tr>
      <tr>
        <th scope="row">V-Gym without targeted practice design</th>
        <td>68.9</td><td>80.0</td>
      </tr>
      <tr>
        <th scope="row">Accept every skill update</th>
        <td>65.8</td><td>78.7</td>
      </tr>
      <tr class="is-featured">
        <th scope="row">Full V-Gym</th>
        <td><strong>71.1</strong></td><td><strong>81.5</strong></td>
      </tr>
    </tbody>
  </table>
</div>

<p class="research-source">All rows use GPT-5.5 on TIRBench. The skill bank is frozen for testing. Table 3 reports the component comparison at epoch 2. Values are percentages. <a href="#ref-vgym">V-Gym, Figure 1 and Table 3</a>.</p>

On TIRBench, Avg.@3 falls from 71.1% to 68.9% when practice generation omits targeted practice design. Accepting every skill update, including those that fail to improve validation scores, lowers it to 65.8%.

</section>

<section class="research-study" id="revimem" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Memory enhancement · Manuscript</p>
  <h2>ReViMem</h2>
  <p class="research-study__subtitle">Return to visual evidence before rewriting memory</p>
</header>

**How can a video assistant get an answer right and still remember the scene incorrectly?** In a [VideoAgent](#ref-videoagent) case study, the agent correctly chose “moves away” even though its visual tool invented a man opening a plane door. A correct answer can hide an error that resurfaces if the agent saves it. [ReViMem](#ref-revimem) checks what goes back into memory after each answer through **Recall, Rewatch, Revise**.

In our opening minibar example, the first question asks about the color of the foil around the bottle’s neck. The agent correctly answers “gold,” yet its scene memory still places the bottle on an interior shelf. After answering, it compares the original frame with footage gathered during that turn and corrects the stored location to “door rack,” enabling the right answer when the second question asks where the bottle is stored.

<figure class="research-figure" data-figure-title="ReViMem memory recall and revision" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/revimem-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the ReViMem framework">
    <img src="{{ '/images/posts/multimodal-post-training-self-improving-agents/revimem-framework.webp' | relative_url }}" width="2600" height="1734" alt="ReViMem shares grounded video memory between a Video Investigator and a Memory Manager. The Investigator retrieves observations and reviews relevant video evidence, while the Manager checks conflicting observations against original and new frames before revising memory for the next question." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/revimem-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/multimodal-post-training-self-improving-agents/revimem-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>The Video Investigator retrieves and rewatches relevant moments. After each answer, the Memory Manager checks overlapping observations against their supporting frames before adding, replacing, merging, or splitting entries. <a href="#ref-revimem">ReViMem manuscript</a>.</figcaption>
</figure>

### Does rechecking the frames help on later questions?

**EncoreBench** asks 2,877 questions across 50 videos averaging about 1.2 hours each. **Accuracy** gives credit for each correct answer. **EventAcc** gives an event credit only if every question about it is answered correctly. In the paper’s two-question bottle example, getting the foil color right and the location wrong would earn one correct answer out of two and zero credit for the event. **Tokens per QA** measures the cost per question, including memory updates.

<div class="research-table research-table--comparison">
  <table aria-label="ReViMem memory revision ablation on EncoreBench">
    <colgroup class="method-column"></colgroup>
    <colgroup span="3"></colgroup>
    <thead>
      <tr>
        <th scope="col">Memory update</th>
        <th scope="col">Accuracy ↑</th>
        <th scope="col">EventAcc ↑</th>
        <th scope="col">Tokens per QA ↓</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Initial memory only</th>
        <td>86.1%</td><td>61.4%</td><td>333k</td>
      </tr>
      <tr>
        <th scope="row">Append only</th>
        <td>88.5%</td><td>63.2%</td><td>423k</td>
      </tr>
      <tr>
        <th scope="row">Text-based revision</th>
        <td>88.1%</td><td>65.2%</td><td><strong>179k</strong></td>
      </tr>
      <tr class="is-featured">
        <th scope="row">Visually verified revision</th>
        <td><strong>90.2%</strong></td><td><strong>65.7%</strong></td><td>224k</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="research-source">In the main EncoreBench comparison (Table 3), ReViMem reaches 91.9% overall question accuracy with GLM-5.3-Flash and 90.2% with Qwen3.8-Flash-Next. The ablation shown here (Table 5) uses Qwen3.8-Flash-Next throughout, with the same initial memory and question order. Token counts include initialization, answering, updates, and known retries. <a href="#ref-revimem">ReViMem manuscript, Figure 5 and Tables 1, 3, and 5</a>.</p>

Compared with appending notes, visually verified revision raises EventAcc from 63.2% to 65.7% and uses 47% fewer tokens per question. Text-based revision costs the least at 179k tokens per question. Checking the frames costs 224k tokens and raises question accuracy from 88.1% to 90.2%.

</section>

<section id="connections" markdown="1">

## How these works fit together

In the minibar conversation, the first answer puts the bottle on an interior shelf. A memory maintenance skill checks the footage, spots it in the door rack at 04:19, and writes the corrected location to scene memory for the next turn. Across this stack, [INFACT](#infact) tests how answers respond to changes in evidence, [ACT](#act) guides visual attention during inference, and [SCAPO](#scapo) assigns training feedback to individual claims; on the harness side, [V-Gym](#vgym) validates inspection skills on new tasks before keeping them, while [ReViMem](#revimem) checks stored observations against supporting frames.

A natural next step is to alternate updates between the model and its harness, using agent failures to guide model training and the updated model’s performance on new tasks to decide which skills and memories to keep or revise.

</section>

<section id="sources" markdown="1">

## References

<ol class="research-references">
  <li id="ref-model-or-harness"><strong>Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures.</strong> Harsh Raj et al. arXiv preprint, 2026. <a href="https://arxiv.org/abs/2607.28802">arXiv</a>.</li>
  <li id="ref-hallusionbench"><strong>HallusionBench: An Advanced Diagnostic Suite for Entangled Language Hallucination and Visual Illusion in Large Vision-Language Models.</strong> Tianrui Guan et al. CVPR 2024. <a href="https://openaccess.thecvf.com/content/CVPR2024/html/Guan_HallusionBench_An_Advanced_Diagnostic_Suite_for_Entangled_Language_Hallucination_and_CVPR_2024_paper.html">CVPR paper</a>.</li>
  <li id="ref-rlaif-v"><strong>RLAIF-V: Open-Source AI Feedback Leads to Super GPT-4V Trustworthiness.</strong> Tianyu Yu et al. CVPR 2025. <a href="https://openaccess.thecvf.com/content/CVPR2025/papers/Yu_RLAIF-V_Open-Source_AI_Feedback_Leads_to_Super_GPT-4V_Trustworthiness_CVPR_2025_paper.pdf">CVPR paper</a>.</li>
  <li id="ref-reflexion"><strong>Reflexion: Language Agents with Verbal Reinforcement Learning.</strong> Noah Shinn, Federico Cassano, Ashwin Gopinath, Karthik Narasimhan, and Shunyu Yao. NeurIPS 2023. <a href="https://proceedings.neurips.cc/paper/2023/hash/1b44b878bb782e6954cd888628510e90-Abstract-Conference.html">NeurIPS paper</a>.</li>
  <li id="ref-skillopt"><strong>SkillOpt: Executive Strategy for Self-Evolving Agent Skills.</strong> Yifan Yang et al. arXiv preprint, 2026. <a href="https://arxiv.org/abs/2605.23904">arXiv</a> · <a href="https://arxiv.org/pdf/2605.23904#page=16">ALFWorld case study (§4.5)</a>.</li>
  <li id="ref-videoagent"><strong>VideoAgent: A Memory-augmented Multimodal Agent for Video Understanding.</strong> Yue Fan et al. ECCV 2024. <a href="https://doi.org/10.1007/978-3-031-72670-5_5">ECCV paper</a> · <a href="https://arxiv.org/pdf/2403.11481#page=24">Appendix D.1 case study</a>.</li>
  <li id="ref-tempcompass"><strong>TempCompass: Do Video LLMs Really Understand Videos?</strong> Yuanxin Liu et al. Findings of ACL 2024. <a href="https://aclanthology.org/2024.findings-acl.517/">ACL paper</a>.</li>
  <li id="ref-infact"><strong>INFACT: A Diagnostic Benchmark for Induced Faithfulness and Factuality Hallucinations in Video-LLMs.</strong> Junqi Yang, Yuecong Min, Jie Zhang, Shiguang Shan, and Xilin Chen. ACL 2026. <a href="https://aclanthology.org/2026.acl-long.2062/">ACL paper</a> · <a href="https://arxiv.org/abs/2603.11481">arXiv</a>.</li>
  <li id="ref-pope"><strong>Evaluating Object Hallucination in Large Vision-Language Models.</strong> Yifan Li et al. EMNLP 2023. <a href="https://aclanthology.org/2023.emnlp-main.20.pdf#page=5">Table 2</a>.</li>
  <li id="ref-act"><strong>ACT Now: Preempting LVLM Hallucinations via Adaptive Context Integration.</strong> Bei Yan, Yuecong Min, Jie Zhang, Shiguang Shan, and Xilin Chen. arXiv preprint, 2026. <a href="https://arxiv.org/abs/2604.00983">arXiv</a>.</li>
  <li id="ref-rlhf-v"><strong>RLHF-V: Towards Trustworthy MLLMs via Behavior Alignment from Fine-grained Correctional Human Feedback.</strong> Tianyu Yu et al. CVPR 2024. <a href="https://openaccess.thecvf.com/content/CVPR2024/papers/Yu_RLHF-V_Towards_Trustworthy_MLLMs_via_Behavior_Alignment_from_Fine-grained_Correctional_CVPR_2024_paper.pdf#page=6">Figure 2</a>.</li>
  <li id="ref-scapo"><strong>Beyond Saying Less: Fine-Grained Alignment for Informative and Faithful Vision-Language Models.</strong> Xingming Long, Jie Zhang, Yuecong Min, Shiguang Shan, and Xilin Chen. arXiv preprint, 2026. <a href="https://arxiv.org/abs/2609.35294">arXiv</a>.</li>
  <li id="ref-vgym"><strong>V-Gym: Enhancing Agentic Visual Reasoning via Skill-Data Co-Evolution.</strong> Bei Yan, Yuecong Min, Jie Zhang, Junqi Yang, Shiguang Shan, and Xilin Chen. arXiv preprint, 2026. <a href="https://arxiv.org/abs/2609.34682">arXiv</a>.</li>
  <li id="ref-revimem"><strong>ReViMem: Visually Grounded Memory Revision for Long-Video Agents.</strong> Junqi Yang, Yuecong Min, Jie Zhang, Bei Yan, Shiguang Shan, and Xilin Chen. Manuscript, including the EncoreBench sequential video QA evaluation.</li>
  <li><strong>Minibar footage.</strong> The opening example adapts ReViMem Figure 1 using <a href="https://www.youtube.com/watch?v=iA_69g87Ilw&amp;t=255s">Walk With Me Tim’s hotel tour (04:15–04:19)</a>.</li>
</ol>

<p class="research-source">Each figure and table links to its source. Evaluation settings are stated beside the results; comparisons apply within each study's task, backbone, and protocol.</p>

</section>
