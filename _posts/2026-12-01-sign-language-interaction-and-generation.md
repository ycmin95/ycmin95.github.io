---
title: "From Sign Articulation to Embodied Interaction"
description: "Separating sign articulation from viewpoint and appearance, naming the movement in language, generating 3D motion from text, and reconstructing a recorded sign from two camera views."
permalink: /blog/sign-language-interaction-and-generation/
share_image:
  path: /images/posts/sign-language-interaction-and-generation/share-cover.jpg
  width: 1200
  height: 627
  alt: "An ASL signer touches the thumb to the chin for mother. Beside the video, Signocchio shows the same pose from the side, with the thumb in orange."
blog_order: 2
tags: [Motion Reconstruction, Generative Augmentation, Motion Generation, Knowledge Distillation]
human_share: 60
layout: research_post
author_profile: false
body_class: layout--research
research_count_label: "5 works"
research_sections:
  - id: overview
    title: Background
    detail: Research path
  - id: visl
    title: ViSL
    detail: Viewpoint invariance
  - id: easl
    title: EASL
    detail: Appearance synthesis
  - id: lexsign
    title: LexSign
    detail: Action descriptions
  - id: signtorial
    title: SignTorial
    detail: Motion generation
  - id: signocchio
    title: Signocchio
    detail: Agentic motion reconstruction
  - id: connections
    title: Summary
  - id: sources
    title: References
---

<section class="research-intro" id="overview" aria-label="Task and research path" markdown="1">

<p class="research-intro__lead">Signing requires fine-grained coordination of the hands, face, and body. Which fingers bend, which way the palm faces, or when the two hands meet can distinguish one sign from another. In the American Sign Language clips below, the telling detail is where the thumb lands. Both signs use an open hand, with the thumb touching the chin for <em>mother</em> and the forehead for <em>father</em>. We combined <strong>43,619 videos</strong> of American and Chinese Sign Language with movement descriptions and high-fidelity 3D motion reconstructions to build <strong>SignCampus</strong>, a platform that gives learners fine-grained guidance on handshape, palm orientation, and hand placement. I co-lead this project with <a href="https://scholar.google.com/citations?user=vVx2v20AAAAJ">Xilin Chen</a>, working with <a href="https://openreview.net/profile?id=~Honggang_Zou1">Honggang Zou</a>, <a href="https://scholar.google.com/citations?user=-Be47NQAAAAJ">Yuting Peng</a>, <a href="https://dblp.org/pid/388/7608.html">Zixi Nan</a>, Deaf community members, and teachers at special education schools.</p>

{% assign opener_figure = '/images/posts/sign-language-interaction-and-generation/mother-father-from-video-to-avatar' | relative_url %}
<figure class="research-figure" id="thumb-contact-example" data-figure-title="Where does the thumb land?" data-figure-source-label="Open animation">
  <a href="{{ opener_figure }}.webp" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the thumb contact comparison">
    {% include research-opener-picture.html base=opener_figure still="png" mobile_height="535" mobile_still_height="1378" alt="Two ASL signers bring the thumb to the chin for mother and to the forehead for father. The Signocchio panel shows the thumb in orange. At each pause, the source frame stays still as the virtual camera moves around the reconstructed hand and face, then returns to the front." %}
  </a>
  <div class="research-figure__actions">
    <a href="{{ opener_figure }}.webp" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
  </div>
  <figcaption>The clips come from SignSchool and ASLBricks via <a href="#ref-wlasl">WLASL</a>. The orange thumb marks the point to watch in the SMPL-X reconstruction of the SignSchool signer. When the video pauses, the virtual camera moves 65° around the held pose and returns to the front.</figcaption>
</figure>

**Which changes in a signing video matter for recognition?** A palm can appear edge-on because the signer turned their wrist or because the camera moved. A recognizer needs to pick up a meaningful wrist turn while identifying the same sign from a new viewpoint.

**How can we recover the movement between two handshapes?** A short description may say where the hand should land and leave out how the wrist turns or when the fingers open along the way. A motion generator has to fill in those details. When we have a recording, we can check the wrist turn and the timing of the fingers against what the signer actually did.

<aside class="research-note research-overview" id="task-formulation" aria-label="Task formulations and research path" markdown="1">

Given a signing video, we aim to identify the sign and describe how the signer performs it. The sign label and description can guide a 3D motion generator. When two cameras record the same performance, we can also reconstruct its motion directly.

<div class="research-task-comparison">
  <section class="research-task" aria-labelledby="task-perception">
    <h3 id="task-perception">Isolate &amp; describe · Video to articulation</h3>
    <p class="research-task__formula">$X(M;\, v, a) \longrightarrow (D,\, g)$</p>
    <p class="research-task__output">Across changes in viewpoint $v$ and appearance $a$, description $D$ captures the movement and gloss $g$ labels the sign.</p>
  </section>
  <section class="research-task" aria-labelledby="task-generation">
    <h3 id="task-generation">Generate &amp; reconstruct · 3D signing motion</h3>
    <p class="research-task__formula">$(D,\,g) \to M_{\mathrm{gen}}, \quad (X_f,\,X_s) \to M_{\mathrm{fit}}$</p>
    <p class="research-task__output">Generate motion from a description and sign label, or fit it to front and side recordings of the same sign.</p>
  </section>
</div>

<div class="research-path" data-research-path>
  <header class="research-path__header">
    <h3 id="research-path-title">Research path</h3>
    <p data-research-path-status>Select a study to explore its bottleneck and main idea.</p>
  </header>
  <div class="research-path__scroll">
    <div class="research-path__axis" role="tablist" aria-labelledby="research-path-title">
      <button type="button" role="tab" id="path-tab-visl" aria-controls="path-visl" aria-selected="true" tabindex="0"><span class="research-path__name">ViSL</span><span class="research-path__focus">Viewpoint</span></button>
      <button type="button" role="tab" id="path-tab-easl" aria-controls="path-easl" aria-selected="false" tabindex="-1"><span class="research-path__name">EASL</span><span class="research-path__focus">Appearance</span></button>
      <button type="button" role="tab" id="path-tab-lexsign" aria-controls="path-lexsign" aria-selected="false" tabindex="-1"><span class="research-path__name">LexSign</span><span class="research-path__focus">Articulation</span></button>
      <button type="button" role="tab" id="path-tab-signtorial" aria-controls="path-signtorial" aria-selected="false" tabindex="-1"><span class="research-path__name">SignTorial</span><span class="research-path__focus">Generation</span></button>
      <button type="button" role="tab" id="path-tab-signocchio" aria-controls="path-signocchio" aria-selected="false" tabindex="-1"><span class="research-path__name">Signocchio</span><span class="research-path__focus">Reconstruction</span></button>
    </div>
  </div>
  <p class="research-path__hint">Scroll along the axis to explore all five studies.</p>
  <div class="research-path__panels">
    <section class="research-path__panel" id="path-visl" role="tabpanel" aria-labelledby="path-tab-visl" tabindex="0">
      <a class="research-path__study" href="#visl">Read the ViSL study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck"><h4>Bottleneck</h4><p>Frontal training videos leave <strong>other camera angles</strong> underrepresented.</p></div>
      <div class="research-path__idea"><h4>Main idea</h4><p><strong>Virtual 3D viewpoints</strong> expand coverage while direct 2D estimates anchor learning.</p></div>
    </section>
    <section class="research-path__panel" id="path-easl" role="tabpanel" aria-labelledby="path-tab-easl" tabindex="0">
      <a class="research-path__study" href="#easl">Read the EASL study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck"><h4>Bottleneck</h4><p>Varying RGB appearance across <strong>every frame</strong> is computationally expensive.</p></div>
      <div class="research-path__idea"><h4>Main idea</h4><p>Synthesize <strong>pose-conditioned keyframes</strong>, propagate features, and verify keypoints on outputs.</p></div>
    </section>
    <section class="research-path__panel" id="path-lexsign" role="tabpanel" aria-labelledby="path-tab-lexsign" tabindex="0">
      <a class="research-path__study" href="#lexsign">Read the LexSign study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck"><h4>Bottleneck</h4><p><strong>Gloss labels</strong> name the category while hiding how the hands actually move.</p></div>
      <div class="research-path__idea"><h4>Main idea</h4><p>Align <strong>lexical action descriptions</strong> with local video snippets and spatial regions.</p></div>
    </section>
    <section class="research-path__panel" id="path-signtorial" role="tabpanel" aria-labelledby="path-tab-signtorial" tabindex="0">
      <a class="research-path__study" href="#signtorial">Read the SignTorial study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck"><h4>Bottleneck</h4><p>Detailed hand specifications help learning, but are <strong>too verbose as prompts</strong>.</p></div>
      <div class="research-path__idea"><h4>Main idea</h4><p>Distill a <strong>rich-text teacher</strong> into a generator driven by <strong>short summaries</strong>.</p></div>
    </section>
    <section class="research-path__panel" id="path-signocchio" role="tabpanel" aria-labelledby="path-tab-signocchio" tabindex="0">
      <a class="research-path__study" href="#signocchio">Read the Signocchio study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck"><h4>Bottleneck</h4><p>Motion blur and overlapping hands can hide <strong>which fingers bend</strong> and where the hands meet.</p></div>
      <div class="research-path__idea"><h4>Main idea</h4><p>Fit one motion to <strong>two camera views</strong>, then refine the joints and frames where the fit loses a detail.</p></div>
    </section>
  </div>
</div>
</aside>

Our [companion article on sign language translation]({{ '/blog/scalable-sign-language-translation/' | relative_url }}) covers how continuous signing is translated into written sentences.

</section>

<section class="research-study" id="visl" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Multi-view synthesis and recognition · ICRA 2026</p>
  <h2>ViSL</h2>
  <p class="research-study__subtitle">Change the camera while preserving the action</p>
</header>

**Can a recognizer learn to read signs from the side using only frontal training clips?** On [MM-WLAuslan](#ref-mm-wlauslan), UMDR’s average top-1 accuracy falls from 84.07% on the front view to 22.82% on the left-front and right-front views of the same performances. [ViSL](#ref-visl) reconstructs the signer’s movement in 3D and projects it through virtual cameras. Through **dual-stream contrastive learning**, the recognizer learns to match the same sign across the observed and synthetic views. At test time, it needs only the 2D keypoints from a single camera.

<figure class="research-figure" data-figure-title="ViSL dual-stream framework" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/sign-language-interaction-and-generation/visl-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the ViSL framework">
    <img src="{{ '/images/posts/sign-language-interaction-and-generation/visl-framework.webp' | relative_url }}" width="2600" height="1227" alt="ViSL aligns a primary stream of direct 2D keypoints with a lifting stream of projected 3D poses using cross-view, cross-stream, and class-proxy contrastive objectives. Inference retains the primary stream." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/sign-language-interaction-and-generation/visl-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/sign-language-interaction-and-generation/visl-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Direct 2D observations and synthetic viewpoints share training; inference uses the primary stream. <a href="#ref-visl">ViSL</a>.</figcaption>
</figure>

### Does synthetic viewpoint diversity transfer?

On MM-WLAuslan, training uses frontal-view videos, with side-view validation for model selection and side-view testing.

<div class="research-table">
  <table role="table" aria-label="ViSL cross-view recognition results">
    <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Model</th><th scope="col" role="columnheader">Side-view test top-1 ↑</th></tr></thead>
    <tbody role="rowgroup">
      <tr role="row"><th scope="row" role="rowheader">Primary stream baseline</th><td role="cell" data-label="Side-view test top-1 ↑">45.53%</td></tr>
      <tr role="row"><th scope="row" role="rowheader">Lifting stream + view augmentation</th><td role="cell" data-label="Side-view test top-1 ↑">52.75%</td></tr>
      <tr role="row" class="is-featured"><th scope="row" role="rowheader">ViSL</th><td role="cell" data-label="Side-view test top-1 ↑"><strong>67.14%</strong></td></tr>
    </tbody>
  </table>
</div>

<p class="research-source"><a href="#ref-visl">ViSL</a> reports isolated-sign recognition accuracy in Auslan, averaged over the in-the-wild, synthetic-background, studio, and temporal-disturbance subsets of MM-WLAuslan.</p>

ViSL reaches 67.14% top-1 accuracy on the side-view test, **21.61 percentage points above the primary-stream baseline**. With only 2D keypoints at inference, it also scores **about 9.2 points higher** than our best multimodal submission to the [WWW 2025 CV-ISLR challenge](#ref-www-cv-islr) on the same test. The augmented lifting stream alone reaches 52.75%, though it also uses a different pose representation. For RGB video, the challenge is to preserve the signer’s pose as clothing, lighting, and backgrounds change.

</section>

<section class="research-study" id="easl" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Multi-background generation and rendering · Manuscript</p>
  <h2>EASL</h2>
  <p class="research-study__subtitle">Vary appearance while preserving the sign</p>
</header>

**Can a recognizer identify the same sign across changes in clothing, lighting, and background?** To learn this **appearance invariance**, [EASL](#ref-easl) selects the frames the recognizer relies on most and generates new appearances for each one while holding its projected pose fixed. Difference propagation attention then uses the poses in neighboring frames to carry the keyframes’ appearance features through the clip, so only the selected frames need rendering.

<figure class="research-figure" data-figure-title="EASL controllable image generation" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/sign-language-interaction-and-generation/easl-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the EASL generation pipeline">
    <img src="{{ '/images/posts/sign-language-interaction-and-generation/easl-framework.webp' | relative_url }}" width="2600" height="1156" alt="EASL combines projected pose conditions with prompts for signer appearance, illumination, style and background, producing sign images under varied visual conditions." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/sign-language-interaction-and-generation/easl-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/sign-language-interaction-and-generation/easl-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Pose controls geometry; text varies signer appearance, lighting, and background. <a href="#ref-easl">EASL</a>.</figcaption>
</figure>

### Sparse or full-length synthesis at the same budget?

On [MM-WLAuslan](#ref-mm-wlauslan), both strategies generate the same number of frames. One renders complete clips. The other spends that budget on selected keyframes.

<div class="research-table research-table--responsive">
  <table role="table" aria-label="EASL equal-budget synthetic augmentation comparison">
    <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Generated frames</th><th scope="col" role="columnheader">Full-length top-1 ↑</th><th scope="col" role="columnheader">Keyframe top-1 ↑</th></tr></thead>
    <tbody role="rowgroup">
      <tr role="row"><th scope="row" role="rowheader">8,000</th><td role="cell" data-label="Full-length top-1 ↑">43.30%</td><td role="cell" data-label="Keyframe top-1 ↑">44.48%</td></tr>
      <tr role="row"><th scope="row" role="rowheader">20,000</th><td role="cell" data-label="Full-length top-1 ↑">44.04%</td><td role="cell" data-label="Keyframe top-1 ↑">46.20%</td></tr>
      <tr role="row"><th scope="row" role="rowheader">60,000</th><td role="cell" data-label="Full-length top-1 ↑">43.07%</td><td role="cell" data-label="Keyframe top-1 ↑">48.21%</td></tr>
      <tr role="row"><th scope="row" role="rowheader">80,000</th><td role="cell" data-label="Full-length top-1 ↑">46.51%</td><td role="cell" data-label="Keyframe top-1 ↑">49.00%</td></tr>
      <tr role="row" class="is-featured"><th scope="row" role="rowheader">100,000</th><td role="cell" data-label="Full-length top-1 ↑">47.77%</td><td role="cell" data-label="Keyframe top-1 ↑"><strong>50.05%</strong></td></tr>
    </tbody>
  </table>
</div>

<p class="research-source"><a href="#ref-easl">EASL</a> reports average accuracy across four side-view test subsets. The budget counts generated frames, rather than end-to-end runtime. This RGB configuration differs from ViSL's skeleton-based evaluation.</p>

Keyframes yield higher recognition accuracy at all five budgets. With just 60,000 generated frames, they already reach **48.21% top-1 accuracy**, above the 47.77% achieved by full-length synthesis with 100,000 frames. At 100,000 frames each, the keyframe advantage is **2.28 percentage points**.

</section>

<section class="research-study" id="lexsign" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Fine-grained action data · IJCV 2026</p>
  <h2>LexSign</h2>
  <p class="research-study__subtitle">Make the structure of a sign explicit</p>
</header>

**What can “thumb to chin” teach a recognizer that the label *mother* leaves out?** In the [opening clips](#thumb-contact-example), the place where the thumb lands distinguishes *mother* from *father*. [LexSign](#ref-lexsign) puts details like this into words using dictionary entries checked against video and descriptions drawn from multiple performances of a sign. The dataset pairs 7,756 descriptions with 43,619 videos across 3,878 glosses from American and Chinese sign language resources. Its **Hierarchical Action-Language Interaction (HALI)** method aligns a whole description with a clip and individual phrases with the times and regions where the corresponding movement occurs.

<figure class="research-figure" data-figure-title="LexSign data construction" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/sign-language-interaction-and-generation/lexsign-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the LexSign data construction framework">
    <img src="{{ '/images/posts/sign-language-interaction-and-generation/lexsign-framework.webp' | relative_url }}" width="2600" height="1106" alt="LexSign combines dictionary descriptions checked by people with descriptions generated from multiple video instances and summarized by a language model." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/sign-language-interaction-and-generation/lexsign-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/sign-language-interaction-and-generation/lexsign-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Dictionary curation and multi-video annotation provide complementary action descriptions. <a href="#ref-lexsign">LexSign</a>.</figcaption>
</figure>

### Can a model name a sign and describe how it is made?

[LexSign-Bench](#ref-lexsign) asks two four-choice questions about each video. One asks for the gloss. The other asks which description matches the signer’s movement. Together, the American Sign Language (ASL) and Chinese Sign Language (CSL) splits contain 14,496 questions. Each covers 300 glosses. Chance accuracy is 25%.

<div class="research-table research-table--responsive research-table--three-metrics">
  <table role="table" aria-label="LexSign-Bench zero-shot accuracy by language and task">
    <colgroup span="1"></colgroup>
    <colgroup span="3"></colgroup>
    <colgroup span="3"></colgroup>
    <thead role="rowgroup">
      <tr role="row">
        <th scope="col" role="columnheader" rowspan="2">Model</th>
        <th scope="colgroup" role="columnheader" colspan="3">ASL</th>
        <th scope="colgroup" role="columnheader" colspan="3">CSL</th>
      </tr>
      <tr role="row">
        <th scope="col" role="columnheader">Overall</th>
        <th scope="col" role="columnheader">Description</th>
        <th scope="col" role="columnheader">Gloss</th>
        <th scope="col" role="columnheader">Overall</th>
        <th scope="col" role="columnheader">Description</th>
        <th scope="col" role="columnheader">Gloss</th>
      </tr>
    </thead>
    <tbody role="rowgroup">
      <tr role="row" class="is-featured">
        <th scope="row" role="rowheader">GPT-5.5</th>
        <td role="cell" data-label="ASL overall">67.5%</td>
        <td role="cell" data-label="ASL description">65.6%</td>
        <td role="cell" data-label="ASL gloss">69.4%</td>
        <td role="cell" data-label="CSL overall">69.7%</td>
        <td role="cell" data-label="CSL description">80.1%</td>
        <td role="cell" data-label="CSL gloss">59.3%</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">GPT-5</th>
        <td role="cell" data-label="ASL overall">65.0%</td>
        <td role="cell" data-label="ASL description">62.6%</td>
        <td role="cell" data-label="ASL gloss">67.4%</td>
        <td role="cell" data-label="CSL overall">—</td>
        <td role="cell" data-label="CSL description">—</td>
        <td role="cell" data-label="CSL gloss">—</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">Gemini 2.5 Pro</th>
        <td role="cell" data-label="ASL overall">58.8%</td>
        <td role="cell" data-label="ASL description">58.0%</td>
        <td role="cell" data-label="ASL gloss">59.6%</td>
        <td role="cell" data-label="CSL overall">—</td>
        <td role="cell" data-label="CSL description">—</td>
        <td role="cell" data-label="CSL gloss">—</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">Qwen-VL-Max</th>
        <td role="cell" data-label="ASL overall">43.7%</td>
        <td role="cell" data-label="ASL description">48.3%</td>
        <td role="cell" data-label="ASL gloss">39.2%</td>
        <td role="cell" data-label="CSL overall">39.3%</td>
        <td role="cell" data-label="CSL description">49.8%</td>
        <td role="cell" data-label="CSL gloss">28.8%</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">InternVL3.5-8B</th>
        <td role="cell" data-label="ASL overall">36.1%</td>
        <td role="cell" data-label="ASL description">38.7%</td>
        <td role="cell" data-label="ASL gloss">33.5%</td>
        <td role="cell" data-label="CSL overall">30.1%</td>
        <td role="cell" data-label="CSL description">35.2%</td>
        <td role="cell" data-label="CSL gloss">25.1%</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">Qwen2.5-VL-7B</th>
        <td role="cell" data-label="ASL overall">37.3%</td>
        <td role="cell" data-label="ASL description">40.5%</td>
        <td role="cell" data-label="ASL gloss">34.1%</td>
        <td role="cell" data-label="CSL overall">31.4%</td>
        <td role="cell" data-label="CSL description">36.6%</td>
        <td role="cell" data-label="CSL gloss">26.1%</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">LLaVA-OneVision-7B</th>
        <td role="cell" data-label="ASL overall">36.8%</td>
        <td role="cell" data-label="ASL description">39.3%</td>
        <td role="cell" data-label="ASL gloss">34.3%</td>
        <td role="cell" data-label="CSL overall">36.4%</td>
        <td role="cell" data-label="CSL description">46.8%</td>
        <td role="cell" data-label="CSL gloss">26.0%</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="research-source">Zero-shot accuracy. Description scores correct choices of a movement description, and gloss scores correct choices of a sign label. Overall averages the two. A dash marks an unreported result. <a href="#ref-lexsign">LexSign, Tables 2–3</a>.</p>

GPT-5.5 led on both languages. On CSL, it was **20.8 percentage points** more accurate at selecting the movement description than the gloss. On ASL, gloss recognition had a slight edge (3.8 points).

### Does describing the action help recognition?

On [WLASL-2000](#ref-wlasl), we train the same recognizer with gloss labels alone, add alignment between whole clips and descriptions, then test the full hierarchical objective.

<div class="research-table research-table--responsive">
  <table role="table" aria-label="LexSign recognition results on WLASL-2000">
    <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Training supervision</th><th scope="col" role="columnheader">Per-instance top-1 ↑</th><th scope="col" role="columnheader">Per-class top-1 ↑</th></tr></thead>
    <tbody role="rowgroup">
      <tr role="row"><th scope="row" role="rowheader">Recognition baseline</th><td role="cell" data-label="Per-instance top-1 ↑">58.34%</td><td role="cell" data-label="Per-class top-1 ↑">55.54%</td></tr>
      <tr role="row"><th scope="row" role="rowheader">Baseline + global alignment</th><td role="cell" data-label="Per-instance top-1 ↑">60.66%</td><td role="cell" data-label="Per-class top-1 ↑">58.17%</td></tr>
      <tr role="row" class="is-featured"><th scope="row" role="rowheader">Baseline + HALI</th><td role="cell" data-label="Per-instance top-1 ↑"><strong>61.39%</strong></td><td role="cell" data-label="Per-class top-1 ↑"><strong>59.04%</strong></td></tr>
    </tbody>
  </table>
</div>

<p class="research-source"><a href="#ref-lexsign">LexSign</a> evaluates supervised isolated-sign recognition on WLASL-2000 using a visual encoder pre-trained on OpenASL and How2Sign. Descriptions are manually curated by default.</p>

Aligning whole descriptions with clips raises per-instance top-1 accuracy from 58.34% to 60.66%. Matching phrases to local movements adds another 0.73 points. The full model gains **3.05 percentage points per instance** over the baseline, and **3.50 points** when each sign class counts equally.

</section>

<section class="research-study" id="signtorial" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Fine-grained motion generation · Manuscript</p>
  <h2>SignTorial</h2>
  <p class="research-study__subtitle">Learn from detailed instructions, generate from a short description</p>
</header>

**How much does a learner have to write to generate a sign in 3D?** “Bring the thumb to the chin” gives the hand a destination but leaves much of the finger and wrist motion implicit. Building on text-to-pose work such as [Progressive Transformers](#ref-progressive-transformers), [SignTorial](#ref-signtorial) uses **privileged text distillation** to learn from details a learner can omit. During training, a teacher sees detailed motion annotations alongside the short description. A student sees the short description and learns from the teacher’s motion features. At inference, the student takes a summary and a target length to generate a 3D sequence.

<figure class="research-figure" data-figure-title="SignTorial training and inference" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/sign-language-interaction-and-generation/signtorial-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the SignTorial framework">
    <img src="{{ '/images/posts/sign-language-interaction-and-generation/signtorial-framework.webp' | relative_url }}" width="2600" height="1405" alt="SignTorial combines a semantically aligned motion autoencoder, a teacher with structured text, a summary-only student trained through distillation, and iterative flow-based motion generation." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/sign-language-interaction-and-generation/signtorial-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/sign-language-interaction-and-generation/signtorial-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Structured text supervises the teacher; the student generates motion from a summary and target length. <a href="#ref-signtorial">SignTorial</a>.</figcaption>
</figure>

### What transfers from the teacher?

WLASL-Gen pairs 13,355 reconstructed motions across 2,000 [WLASL](#ref-wlasl) glosses with descriptions from two sources. [LexSign](#ref-lexsign) provides a dictionary description matched by gloss. Following [HandX](#ref-handx), we extract geometric cues from each clip’s 3D motion, including finger flexion, wrist trajectories, and hand contact. A language model combines the lexical reference with these cues to write detailed annotations for the teacher and a short summary for the student.

All three students below receive the same short inputs at test time. Lower FID means the generated motions more closely match the distribution of recorded motions. R-Precision and CLIP-Score measure how well motion matches text.

<div class="research-table research-table--responsive research-table--three-metrics">
  <table role="table" aria-label="SignTorial distillation ablation on WLASL-Gen">
    <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Student training</th><th scope="col" role="columnheader">FID ↓</th><th scope="col" role="columnheader">R-Precision top-1 ↑</th><th scope="col" role="columnheader">CLIP-Score ↑</th></tr></thead>
    <tbody role="rowgroup">
      <tr role="row"><th scope="row" role="rowheader">Without distillation</th><td role="cell" data-label="FID ↓">23.030</td><td role="cell" data-label="R-Precision top-1 ↑">0.583</td><td role="cell" data-label="CLIP-Score ↑">0.574</td></tr>
      <tr role="row"><th scope="row" role="rowheader">Feature distillation</th><td role="cell" data-label="FID ↓">3.297</td><td role="cell" data-label="R-Precision top-1 ↑">0.730</td><td role="cell" data-label="CLIP-Score ↑">0.700</td></tr>
      <tr role="row" class="is-featured"><th scope="row" role="rowheader">Channel-correlation distillation</th><td role="cell" data-label="FID ↓"><strong>3.268</strong></td><td role="cell" data-label="R-Precision top-1 ↑"><strong>0.746</strong></td><td role="cell" data-label="CLIP-Score ↑"><strong>0.706</strong></td></tr>
    </tbody>
  </table>
</div>

<p class="research-source"><a href="#ref-signtorial">SignTorial</a> reports mean scores on WLASL-Gen. Train, validation, and test splits contain 1,000, 400, and 600 disjoint glosses, with 8,244, 2,121, and 2,990 motions, respectively.</p>

On 600 glosses held out from training, matching the teacher’s features reduces FID from **23.030 to 3.297**. Teaching the student the correlations between feature channels yields a similar FID (3.268) and the highest mean top-1 retrieval precision (0.746). The detailed annotations improve motion generation even when the person supplying the prompt never writes them.

</section>

<section class="research-study" id="signocchio" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Video-based 3D motion reconstruction · Manuscript</p>
  <h2>Signocchio</h2>
  <p class="research-study__subtitle">Reconstruct 3D signing motion with agent-guided local edits</p>
</header>

**How can we recover a signer’s handshape when fast motion blurs the fingers in both views?** Just as [AffHandGen](#ref-affhandgen) used descriptions of a person’s grip to reconstruct partly hidden hands more accurately, [Signocchio](#ref-signocchio) draws on the surrounding gesture to infer a handshape obscured by motion blur. Its **agent-guided local refinement** starts with a single SMPL-X fit to synchronized front and side videos. When that fit shows the index finger curling during a wrist turn, the agent looks to the clearer frames on either side and, if both show the signer pointing, proposes that the finger stayed extended through the turn. To test this hypothesis, the optimizer refits only the affected finger joints over that interval, and Signocchio checks whether the revised motion agrees with both views without introducing implausible bends, hand intersections, or jitter.

{% assign signocchio_framework = '/images/posts/sign-language-interaction-and-generation/signocchio-framework' | relative_url %}
<figure class="research-figure" id="signocchio-framework" data-figure-title="Signocchio reconstruction and local refinement" data-figure-source-label="Open animated WebP">
  <a href="{{ signocchio_framework }}.webp" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the Signocchio framework">
    <picture data-play-when-visible>
      <source media="print, (prefers-reduced-motion: reduce)" srcset="{{ signocchio_framework }}.png">
      <source data-opening-frame media="(scripting: enabled)" srcset="{{ signocchio_framework }}.png">
      <img src="{{ signocchio_framework }}.webp" width="1487" height="839" alt="Synchronized front and side views guide a 3D fit. Two hand close-ups show the agent’s proposed edits, followed by before-and-after comparisons of the blue index finger and the hand intersection marked in red." loading="lazy" decoding="async">
    </picture>
  </a>
  <div class="research-figure__actions">
    <a href="{{ signocchio_framework }}.webp" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ signocchio_framework }}.webp" target="_blank" rel="noopener">Open animated WebP</a>
  </div>
  <figcaption>Follow the blue index finger through the hand turn, then the red patch where the two hand meshes intersect. The animation shows each proposed edit and replays the fits before and after refinement side by side. <a href="#ref-signocchio">Signocchio</a>.</figcaption>
</figure>

### What changes when the hands are refit?

Three clips of the same signer from [NationalCSL-DP](#ref-nationalcsl-dp) show how Signocchio refines two kinds of motion. For **arm movements with a held handshape**, the agent uses clear frames from both views to identify which fingers stay bent or extended. The optimizer favors those bend ranges as the hands move, preserving the cupped shape through the rise and fall in the first clip and keeping both index fingers upright through the rapid exchange in the third. For **transitions between handshapes**, the agent identifies which finger changes position and adjusts its target bend range for each phase. In the middle clip, this lets the refined fit follow the middle finger from extension beside the head to a curl toward the thumb as the hands close.

{% assign signocchio_qualitative = '/images/posts/sign-language-interaction-and-generation/signocchio-qualitative' | relative_url %}
<figure class="research-figure" id="signocchio-qualitative" data-figure-title="Handshape before and after local refinement" data-figure-source-label="Open animated WebP">
  <a href="{{ signocchio_qualitative }}.webp" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the Signocchio handshape comparisons">
    <picture data-play-when-visible>
      <source media="print, (prefers-reduced-motion: reduce)" srcset="{{ signocchio_qualitative }}.png" width="1360" height="2220">
      <source data-opening-frame media="(scripting: enabled)" srcset="{{ signocchio_qualitative }}-opening.png" width="1360" height="452">
      <img src="{{ signocchio_qualitative }}.webp" width="1360" height="452" alt="Three columns labeled Source video, Initial fit (OSX), and Refined fit (Signocchio). The signer alternates two cupped hands, opens and closes the fingers beside the head, then points both index fingers up while the hands rapidly switch height. In each clip the video pauses while both meshes turn." loading="lazy" decoding="async">
    </picture>
  </a>
  <div class="research-figure__actions">
    <a href="{{ signocchio_qualitative }}.webp" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ signocchio_qualitative }}.webp" target="_blank" rel="noopener">Open animated WebP</a>
  </div>
  <figcaption>The middle column shows the two-view fit initialized by OSX. The right column shows Signocchio’s local refinement. Both meshes play in sync with the video at 0.4× speed. </figcaption>
</figure>

</section>

<section id="connections" markdown="1">

## How these works fit together

In the opening clips, the thumb touches the chin for *mother* and the forehead for *father*. Training across camera angles and backgrounds helps a recognizer pick out that difference. A phrase such as “touch your thumb to your chin” gives a motion generator a target, while Signocchio reconstructs the shape and path of the signer’s hand from two camera views. We brought these descriptions and detailed 3D motions together in **SignCampus** so learners can read how to form a sign, watch it in 3D, and see which part of their own movement to adjust.

</section>

<section id="sources" markdown="1">

## References

<ol class="research-references">
  <li id="ref-mm-wlauslan"><strong>MM-WLAuslan: Multi-View Multi-Modal Word-Level Australian Sign Language Recognition Dataset.</strong> Xin Shen et al. NeurIPS 2024. <a href="https://arxiv.org/abs/2410.19488">Paper</a>.</li>
  <li id="ref-wlasl"><strong>Word-level Deep Sign Language Recognition from Video: A New Large-scale Dataset and Methods Comparison.</strong> Dongxu Li, Cristian Rodriguez Opazo, Xin Yu, and Hongdong Li. WACV 2020. <a href="https://openaccess.thecvf.com/content_WACV_2020/papers/Li_Word-level_Deep_Sign_Language_Recognition_from_Video_A_New_Large-scale_WACV_2020_paper.pdf">WACV paper</a>.</li>
  <li id="ref-progressive-transformers"><strong>Progressive Transformers for End-to-End Sign Language Production.</strong> Ben Saunders, Necati Cihan Camgoz, and Richard Bowden. ECCV 2020. <a href="https://www.ecva.net/papers/eccv_2020/papers_ECCV/html/1430_ECCV_2020_paper.php">ECCV paper</a>.</li>
  <li id="ref-visl"><strong>Learning View-Invariant Sign Language Representations via Dual-Stream Contrastive Learning.</strong> Yuting Peng, Yuecong Min, and Xilin Chen. ICRA 2026, pp. 2401-2408. <a href="https://doi.org/10.1109/ICRA57385.2026.11696855">ICRA paper</a>.</li>
  <li id="ref-www-cv-islr"><strong>Synthetic View Augmentation for Sign Language Recognition.</strong> Yuting Peng, Peiqi Jiao, Honggang Zou, Yuecong Min, and Xilin Chen. WWW Companion 2025, pp. 2448–2452. <a href="https://doi.org/10.1145/3701716.3717520">ACM paper</a>.</li>
  <li id="ref-easl"><strong>Efficient Generative Augmentation for In-the-Wild Sign Language Recognition.</strong> Manuscript.</li>
  <li id="ref-lexsign"><strong>LexSign: Learning Sign Language from Lexical Descriptions.</strong> Yuecong Min, Honggang Zou, Peiqi Jiao, and Xilin Chen. International Journal of Computer Vision, 134, article 487, 2026. Yuecong Min and Honggang Zou contributed equally. <a href="https://doi.org/10.1007/s11263-026-03075-9">IJCV paper</a>.</li>
  <li id="ref-handx"><strong>HandX: Scaling Bimanual Motion and Interaction Generation.</strong> Zimu Zhang et al. CVPR 2026, pp. 2274–2284.</li>
  <li id="ref-signtorial"><strong>SignTorial: Privileged Text Distillation for Fine-Grained Sign Language Generation.</strong> Zixi Nan, Yuecong Min, Honggang Zou, and Xilin Chen. Manuscript.</li>
  <li id="ref-affhandgen"><strong>Affordance-Guided Diffusion Prior for 3D Hand Reconstruction.</strong> Naru Suzuki, Takehiko Ohkawa, Tatsuro Banno, Jihyun Lee, Ryosuke Furuta, and Yoichi Sato. ECCV 2026. <a href="https://arxiv.org/pdf/2510.00506v3">Paper</a>.</li>
  <li id="ref-signocchio"><strong>Signocchio: Reconstructing Faithful and Natural 3D Signing Motion from Video.</strong> Zixi Nan, Yuecong Min, and Xilin Chen. Manuscript.</li>
  <li id="ref-nationalcsl-dp"><strong>A large dataset covering the Chinese national sign language for dual-view isolated sign language recognition.</strong> Peng Jin, Hongkai Li, et al. Scientific Data, 12, article 660, 2025. <a href="https://doi.org/10.1038/s41597-025-04986-x">Paper</a> · <a href="https://figshare.com/articles/media/NationalCSL-DP/27261843">Dataset</a>.</li>
</ol>

</section>
