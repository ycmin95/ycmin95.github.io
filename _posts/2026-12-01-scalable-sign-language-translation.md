---
title: "Toward Scalable Sign Language Translation"
description: "A research path from efficient skeleton modeling to visual-language alignment, progressive pre-training, and evidence-grounded annotation at scale."
permalink: /blog/scalable-sign-language-translation/
share_image:
  path: /images/posts/scalable-sign-language-translation/share-cover.jpg
  width: 1200
  height: 627
  alt: "A signer in a restaurant conversation, alongside close-ups of the handshape and facial landmarks."
blog_order: 1
tags: [Efficient Learning, Vision-Language Pre-training, Contrastive Learning, Agentic Annotation]
human_share: 70
layout: research_post
author_profile: false
body_class: layout--research
# subtitle: "Five studies connecting efficient visual models, better supervision, and scalable data construction."
research_sections:
  - id: overview
    title: Background
    detail: Research path
  - id: cosign
    title: CoSign
    detail: Efficient visual modeling
  - id: vap
    title: VAP
    detail: Learning from sentence pairs
  - id: monocl
    title: MonoCL
    detail: Refining the alignment
  - id: pro-slp
    title: Pro-SLP
    detail: Progressive pre-training
  - id: signscout
    title: SignScout
    detail: Scaling annotation
  - id: connections
    title: Summary
  - id: sources
    title: References
---

<section class="research-intro" id="overview" aria-label="Task and research path" markdown="1">

<p class="research-intro__lead">Sign language translation turns signing video into written language. It requires reading subtle hand, face, and body movements across time, handling variation across signers and viewpoints, and translating between signing and written-language grammar, often without precise video–text alignment. Without additional manual annotation, we built a Chinese Sign Language dataset spanning <strong>over 4,000 hours</strong> of television broadcasts and videos of everyday signing, and our progressive pre-training method achieved <strong>over 30 BLEU-4</strong> on the CSL-Daily test set. We deployed our sign language translation system at an industry partner's <a href="https://mp.weixin.qq.com/s/Itv1ZCNdM1-PdBNxhck_Qw">developer conference</a>. I co-lead this project with <a href="https://scholar.google.com/citations?user=vVx2v20AAAAJ">Xilin Chen</a>, in collaboration with <a href="https://scholar.google.com/citations?user=47hdL4wAAAAJ">Peiqi Jiao</a>, <a href="https://openreview.net/profile?id=~Weihan_Li10">Weihan Li</a>, and industry partners.</p>

{% assign opener_figure = '/images/posts/scalable-sign-language-translation/sign-language-understanding-en' | relative_url %}
<figure class="research-figure" data-figure-title="Sign language understanding in the wild" data-figure-source-label="Open animation">
  <a href="{{ opener_figure }}.webp" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the sign language understanding example">
    {% include research-opener-picture.html base=opener_figure still="png" mobile_height="1528" alt="A restaurant conversation illustrates fine-grained hand motion, facial cues, rapid changes across successive frames, and different camera viewpoints." %}
  </a>
  <div class="research-figure__actions">
    <a href="{{ opener_figure }}.webp" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
  </div>
  <figcaption>Hand motion and facial cues convey meaning across time and viewpoints.</figcaption>
</figure>

Scaling translation requires affordable models and reliable supervision. Our work moves from efficient skeleton encoders to learning from sentence pairs, then to larger, more varied datasets and automated annotation.

<aside class="research-note research-overview" id="task-and-research-path" aria-label="Task formulations and research progression" markdown="1">

Given a signing video $X=(x_1,\ldots,x_T)$, **continuous sign language recognition (CSLR)** predicts *glosses* (sign labels), while **sign language translation (SLT)** produces a sentence in the target language.

<div class="research-task-comparison">
  <section class="research-task" aria-labelledby="task-cslr">
    <h3 id="task-cslr">CSLR predicts glosses from video</h3>
    <p class="research-task__formula">$\hat{G}=\arg\max_G P(G\mid X)$</p>
    <p class="research-task__output">$G$ follows the order of signing.</p>
  </section>
  <section class="research-task" aria-labelledby="task-slt">
    <h3 id="task-slt">SLT translates video into a sentence</h3>
    <p class="research-task__formula">$\hat{Y}=\arg\max_Y P(Y\mid X)$</p>
    <p class="research-task__output">$Y$ follows target grammar.</p>
  </section>
</div>

SLT does not require gloss supervision, and the target sentence can differ in length and signing order.

<div class="research-path" data-research-path>
  <header class="research-path__header">
    <h3 id="research-path-title">Research progression</h3>
    <p data-research-path-status>Select a study to explore its bottleneck and main idea.</p>
  </header>
  <div class="research-path__scroll">
    <div class="research-path__axis" role="tablist" aria-labelledby="research-path-title">
      <button type="button" role="tab" id="path-tab-cosign" aria-controls="path-cosign" aria-selected="true" tabindex="0">
        <span class="research-path__name">CoSign</span><span class="research-path__focus">Compute</span>
      </button>
      <button type="button" role="tab" id="path-tab-vap" aria-controls="path-vap" aria-selected="false" tabindex="-1">
        <span class="research-path__name">VAP</span><span class="research-path__focus">Pre-training</span>
      </button>
      <button type="button" role="tab" id="path-tab-monocl" aria-controls="path-monocl" aria-selected="false" tabindex="-1">
        <span class="research-path__name">MonoCL</span><span class="research-path__focus">Alignment</span>
      </button>
      <button type="button" role="tab" id="path-tab-pro-slp" aria-controls="path-pro-slp" aria-selected="false" tabindex="-1">
        <span class="research-path__name">Pro-SLP</span><span class="research-path__focus">Scaling</span>
      </button>
      <button type="button" role="tab" id="path-tab-signscout" aria-controls="path-signscout" aria-selected="false" tabindex="-1">
        <span class="research-path__name">SignScout</span><span class="research-path__focus">Annotation</span>
      </button>
    </div>
  </div>
  <p class="research-path__hint">Scroll along the axis to explore all five studies.</p>
  <div class="research-path__panels">
    <section class="research-path__panel" id="path-cosign" role="tabpanel" aria-labelledby="path-tab-cosign" tabindex="0">
      <a class="research-path__study" href="#cosign">Read the CoSign study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck">
        <h4>Bottleneck</h4>
        <p>Repeated training becomes expensive when visual models incur <strong>high computational costs</strong>.</p>
      </div>
      <div class="research-path__idea">
        <h4>Main idea</h4>
        <p><strong>Compact skeleton representations</strong> reduce recognition cost while preserving key hand, face, and body cues.</p>
      </div>
    </section>
    <section class="research-path__panel" id="path-vap" role="tabpanel" aria-labelledby="path-tab-vap" tabindex="0">
      <a class="research-path__study" href="#vap">Read the VAP study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck">
        <h4>Bottleneck</h4>
        <p><strong>Manual gloss annotation</strong> limits the amount of labeled data available for learning.</p>
      </div>
      <div class="research-path__idea">
        <h4>Main idea</h4>
        <p>Aligning video and text tokens yields <strong>pseudo glosses</strong> in video order.</p>
      </div>
    </section>
    <section class="research-path__panel" id="path-monocl" role="tabpanel" aria-labelledby="path-tab-monocl" tabindex="0">
      <a class="research-path__study" href="#monocl">Read the MonoCL study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck">
        <h4>Bottleneck</h4>
        <p>Initial token matches can be <strong>noisy or incomplete</strong> and inconsistent with temporal signing order.</p>
      </div>
      <div class="research-path__idea">
        <h4>Main idea</h4>
        <p><strong>Monotonic and flexible objectives</strong> jointly refine temporal order and preserve semantic coverage.</p>
      </div>
    </section>
    <section class="research-path__panel" id="path-pro-slp" role="tabpanel" aria-labelledby="path-tab-pro-slp" tabindex="0">
      <a class="research-path__study" href="#pro-slp">Read the Pro-SLP study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck">
        <h4>Bottleneck</h4>
        <p>Larger datasets introduce more <strong>variation in signing style</strong> and visual expression.</p>
      </div>
      <div class="research-path__idea">
        <h4>Main idea</h4>
        <p><strong>Progressive pre-training</strong> learns shared motion first, then aligns diverse visual expressions with language.</p>
      </div>
    </section>
    <section class="research-path__panel" id="path-signscout" role="tabpanel" aria-labelledby="path-tab-signscout" tabindex="0">
      <a class="research-path__study" href="#signscout">Read the SignScout study <span aria-hidden="true">↗</span></a>
      <div class="research-path__bottleneck">
        <h4>Bottleneck</h4>
        <p>Associating the right signer, text, and time interval makes <strong>reliable annotation costly at scale</strong>.</p>
      </div>
      <div class="research-path__idea">
        <h4>Main idea</h4>
        <p><strong>Adaptive annotation policies</strong> route between structured decisions and agentic planning based on scene difficulty and budget.</p>
      </div>
    </section>
  </div>
</div>

</aside>

</section>

<section class="research-study" id="cosign" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Efficient visual modeling · ICCV 2023</p>
  <h2>CoSign</h2>
  <p class="research-study__subtitle">Make the visual encoder affordable</p>
</header>

Pre-training on raw RGB video took approximately **two weeks on 64 A100 GPUs** in the longest full-precision (FP32) run reported by [SSVP-SLT (ACL 2024)](#ref-ssvp-slt). Skeleton sequences offer a compact representation of motion that can be extracted once and reused across runs. Our earlier work, [CoSign (ICCV 2023)](#ref-cosign), learns from body, hand, mouth, and face keypoints. Its **complementary regularization** applies paired feature masks and requires the resulting subsets to produce consistent predictions, encouraging the model to use facial and body cues alongside the hands.

<figure class="research-figure" data-figure-title="CoSign framework" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/scalable-sign-language-translation/cosign-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the CoSign framework">
    <img src="{{ '/images/posts/scalable-sign-language-translation/cosign-framework.webp' | relative_url }}" width="2600" height="1073" alt="CoSign separates body, hand, mouth, and face keypoints into group-specific graph convolutions, then applies complementary feature masks and consistency regularization around a temporal recognition module." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/scalable-sign-language-translation/cosign-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/scalable-sign-language-translation/cosign-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Complementary feature subsets provide consistent supervision across body regions.</figcaption>
</figure>


### Recognition quality and computational cost

In [CoSign's PHOENIX14 comparison](#ref-cosign), CoSign-1s uses approximately **1/32 of the model FLOPs** and **one-tenth of the training time** of [SMKD (ICCV 2021)](#ref-smkd), with test WER increasing by 0.2 percentage points. Training memory falls from 21.5 GB to 6.5 GB even with a larger batch size (8 vs. 2). Adding motion streams in CoSign-2s lowers test WER to **20.1%** while keeping FLOPs and training time at a fraction of SMKD. FLOPs are measured for a 100-frame sequence; training uses cached inputs on one RTX 3090. These costs cover the recognizer and exclude pose extraction from RGB video.

<div class="research-table research-table--metrics research-table--responsive research-table--three-metrics research-table--efficiency">
  <table role="table" aria-label="CoSign recognition quality and computational cost">
    <thead role="rowgroup"><tr role="row">
      <th scope="col" role="columnheader">Model</th>
      <th scope="col" role="columnheader">Test WER ↓</th>
      <th scope="col" role="columnheader">FLOPs ↓</th>
      <th scope="col" role="columnheader">Training time ↓</th>
    </tr></thead>
    <tbody role="rowgroup">
      <tr role="row">
        <th scope="row" role="rowheader"><a href="#ref-smkd">SMKD</a>, RGB input</th>
        <td role="cell" data-label="Test WER ↓">21.0%</td>
        <td role="cell" data-label="FLOPs ↓">183.2 G</td>
        <td role="cell" data-label="Training time ↓">~19.5 h</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">CoSign-1s, skeleton input</th>
        <td role="cell" data-label="Test WER ↓">21.2%</td>
        <td role="cell" data-label="FLOPs ↓">5.8 G</td>
        <td role="cell" data-label="Training time ↓">~2.0 h</td>
      </tr>
      <tr role="row" class="is-featured">
        <th scope="row" role="rowheader">CoSign-2s, skeleton + motion</th>
        <td role="cell" data-label="Test WER ↓"><strong>20.1%</strong></td>
        <td role="cell" data-label="FLOPs ↓">30.1 G</td>
        <td role="cell" data-label="Training time ↓">~4.5 h</td>
      </tr>
    </tbody>
  </table>
</div>


CoSign underpins our later work on [VAP](#ref-vap), [S²Net](#ref-s2net), and [ViSL](#ref-visl); [Uni-Sign (ICLR 2025)](#ref-uni-sign) also adopts its pose and temporal encoders. The remaining dependence on manually annotated glosses led us to explore learning from sentence pairs.

</section>

<section class="research-study" id="vap" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Visual-language pre-training · ECCV 2024</p>
  <h2>VAP</h2>
  <p class="research-study__subtitle">Derive pseudo glosses from video and text</p>
</header>

A translation conveys what someone signed, but can follow a different word order. [Visual Alignment Pre-training (VAP)](#ref-vap) learns **pseudo glosses** from paired sentences. Its CoSign-1s encoder matches each visual token to its closest text token, then reads the matches in video order and merges consecutive repeats. We train mBART to reconstruct the sentence from this sequence before fine-tuning the full model for video-to-text translation.

<figure class="research-figure" data-figure-title="VAP framework" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/scalable-sign-language-translation/vap-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the VAP framework">
    <img src="{{ '/images/posts/scalable-sign-language-translation/vap-framework.webp' | relative_url }}" width="2600" height="1248" alt="VAP matches visual and text tokens in both directions, trains with a contrastive alignment loss, and uses a shallow translation module for auxiliary sentence supervision." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/scalable-sign-language-translation/vap-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/scalable-sign-language-translation/vap-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Token alignment and sentence prediction jointly train the visual encoder.</figcaption>
</figure>


### What does the pre-training objective contribute?

In [VAP's PHOENIX14T ablation](#ref-vap), a freshly initialized shallow decoder isolates the contribution of visual pre-training before mBART fine-tuning. Token alignment raised test BLEU-4 from 19.72 to 22.94; adding translation supervision brought it to **24.62**, a **4.90-point** gain over direct training. Separately, running the full pipeline on OpenASL took about 4.5 days on one NVIDIA A800 GPU.

<div class="research-table research-table--metrics">
  <table role="table" aria-label="VAP pre-training objective ablation">
    <thead role="rowgroup"><tr role="row">
      <th scope="col" role="columnheader">Visual pre-training</th>
      <th scope="col" role="columnheader">Test BLEU-4 ↑</th>
    </tr></thead>
    <tbody role="rowgroup">
      <tr role="row">
        <th scope="row" role="rowheader">Direct translation training without pre-training</th>
        <td role="cell" data-label="Test BLEU-4 ↑">19.72</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">Fine-grained alignment objective</th>
        <td role="cell" data-label="Test BLEU-4 ↑">22.94</td>
      </tr>
      <tr role="row" class="is-featured">
        <th scope="row" role="rowheader">Fine-grained alignment + auxiliary translation</th>
        <td role="cell" data-label="Test BLEU-4 ↑"><strong>24.62</strong></td>
      </tr>
    </tbody>
  </table>
</div>

For full translation training, using the pseudo glosses as CTC targets and initializing the classifier with word embeddings gave **26.14 test BLEU-4** on PHOENIX14T, within **0.86 points** of training with manual glosses (27.00).

[Guo et al.](#ref-pgg-slt) and [Jang et al.](#ref-litfic) subsequently used VAP as a state-of-the-art gloss-free baseline on How2Sign. Because VAP matches tokens independently, it can still misplace or miss signs, leaving room to improve alignment across the sequence.

</section>

<section class="research-study" id="monocl" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Alignment objectives</p>
  <h2>MonoCL</h2>
  <p class="research-study__subtitle">Improve what the alignment objective rewards</p>
</header>

[Monotonic Contrastive Learning (MonoCL)](#ref-monocl) refines these matches. We select candidate words by sentence importance and visual evidence, order them by the signing sequence, and filter out those a recognition model cannot confidently align. A **monotonic alignment loss** preserves reliable matches in signing order; a **flexible correspondence loss** recovers plausible matches lost during filtering. A separate objective uses mouth and face movements to supervise words omitted from the refined sequence.

<figure class="research-figure" data-figure-title="MonoCL framework" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/scalable-sign-language-translation/monocl-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the MonoCL framework">
    <img src="{{ '/images/posts/scalable-sign-language-translation/monocl-framework.webp' | relative_url }}" width="2600" height="1229" alt="Three panels show how MonoCL selects and filters candidate words, refines their alignment with the video, and uses the refined pseudo glosses and facial cues to pre-train the visual encoder before translation fine-tuning." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/scalable-sign-language-translation/monocl-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/scalable-sign-language-translation/monocl-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Pseudo-gloss selection, alignment refinement, and facial-cue supervision.</figcaption>
</figure>


### Performance across the training pipeline

Starting from VAP pseudo glosses on PHOENIX14T, we add each component while keeping downstream training and decoding fixed. Selection and filtering provide the largest BLEU-4 gain (+1.22), followed by alignment refinement (+0.52) and facial-cue supervision (+0.24). The full pipeline reaches **26.67 BLEU-4** and **51.71 ROUGE**, gains of 1.98 and 2.03 points over the baseline.

<div class="research-table research-table--metrics research-table--responsive">
  <table role="table" aria-label="Cumulative MonoCL training pipeline results on the PHOENIX14T test set">
    <thead role="rowgroup"><tr role="row">
      <th scope="col" role="columnheader">Training pipeline (cumulative)</th>
      <th scope="col" role="columnheader">Test BLEU-4 ↑</th>
      <th scope="col" role="columnheader">Test ROUGE ↑</th>
    </tr></thead>
    <tbody role="rowgroup">
      <tr role="row">
        <th scope="row" role="rowheader">Baseline with VAP pseudo glosses</th>
        <td role="cell" data-label="Test BLEU-4 ↑">24.69</td>
        <td role="cell" data-label="Test ROUGE ↑">49.68</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">Add pseudo-gloss selection and filtering</th>
        <td role="cell" data-label="Test BLEU-4 ↑">25.91</td>
        <td role="cell" data-label="Test ROUGE ↑">50.92</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">Add MonoCL alignment refinement</th>
        <td role="cell" data-label="Test BLEU-4 ↑">26.43</td>
        <td role="cell" data-label="Test ROUGE ↑">51.54</td>
      </tr>
      <tr role="row" class="is-featured">
        <th scope="row" role="rowheader">Add supervision from face and mouth cues</th>
        <td role="cell" data-label="Test BLEU-4 ↑"><strong>26.67</strong></td>
        <td role="cell" data-label="Test ROUGE ↑"><strong>51.71</strong></td>
      </tr>
    </tbody>
  </table>
</div>

Better alignment within a video–sentence pair still leaves cross-signer and cross-source variation unresolved as training collections grow.

</section>

<section class="research-study" id="pro-slp" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Progressive pre-training</p>
  <h2>Pro-SLP</h2>
  <p class="research-study__subtitle">Learn shared motion before aligning diverse expressions</p>
</header>

To study this variation at scale, we built **CSL-Atlas** from nine television programs across seven regions of China. It contains 1,385,292 video–sentence pairs spanning 3,868.9 hours. [**Progressive Sign Language Pre-training (Pro-SLP)**](#ref-pro-slp) first learns shared motion through a student–teacher model in which the student sees partial views (hands, face, or body) and the teacher sees the full skeleton sequence. A second stage aligns visual tokens with text, where a shared temporal encoder captures common patterns and video-routed low-rank experts adapt to differences across sources without region or program labels.

<figure class="research-figure" data-figure-title="Pro-SLP framework" data-figure-source-label="View PDF">
  <a href="{{ '/images/posts/scalable-sign-language-translation/pro-slp-framework-en.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the Pro-SLP framework">
    <picture>
      <source media="(max-width: 600px)" srcset="{{ '/images/posts/scalable-sign-language-translation/pro-slp-framework-en-mobile.webp' | relative_url }}" width="912" height="2744">
      <img src="{{ '/images/posts/scalable-sign-language-translation/pro-slp-framework-en.webp' | relative_url }}" width="2312" height="1224" alt="The student matches predictions for global, face, hand, and body sequences to the teacher’s prediction for the full skeleton. The teacher initializes the second stage. A video router weights low-rank experts whose outputs are added to a shared feed-forward branch. The resulting visual tokens support bidirectional text alignment and sentence prediction." loading="lazy" decoding="async">
    </picture>
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/scalable-sign-language-translation/pro-slp-framework-en.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/scalable-sign-language-translation/pro-slp-framework-en.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Pro-SLP first learns shared motion, then adapts visual features for language alignment.</figcaption>
</figure>


### What happens when pre-training data scales?

To evaluate how Pro-SLP scales, we increased the data available to both training stages from 400 to 3,200 hours. On CSL-Daily, translation improved by **4.86 BLEU-4 points**, from 24.25 to 29.11, while continuous recognition WER fell from 29.1% to 26.9%. For isolated signs, top-1 accuracy on NMFs-CSL also rose from 65.43% to 81.23%.

<div class="research-table research-table--metrics research-table--responsive research-table--three-metrics">
  <table role="table" aria-label="Pro-SLP pre-training data scaling">
    <thead role="rowgroup"><tr role="row">
      <th scope="col" role="columnheader">Pre-training data</th>
      <th scope="col" role="columnheader">NMFs-CSL<span>Top-1 accuracy ↑</span></th>
      <th scope="col" role="columnheader">CSL-Daily<span>Recognition WER ↓</span></th>
      <th scope="col" role="columnheader">CSL-Daily<span>Translation BLEU-4 ↑</span></th>
    </tr></thead>
    <tbody role="rowgroup">
      <tr role="row">
        <th scope="row" role="rowheader">400 h</th>
        <td role="cell" data-label="NMFs-CSL · Top-1 ↑">65.43%</td>
        <td role="cell" data-label="CSL-Daily · WER ↓">29.1%</td>
        <td role="cell" data-label="CSL-Daily · BLEU-4 ↑">24.25</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">800 h</th>
        <td role="cell" data-label="NMFs-CSL · Top-1 ↑">72.89%</td>
        <td role="cell" data-label="CSL-Daily · WER ↓">27.9%</td>
        <td role="cell" data-label="CSL-Daily · BLEU-4 ↑">26.77</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">1,600 h</th>
        <td role="cell" data-label="NMFs-CSL · Top-1 ↑">77.21%</td>
        <td role="cell" data-label="CSL-Daily · WER ↓">27.3%</td>
        <td role="cell" data-label="CSL-Daily · BLEU-4 ↑">28.55</td>
      </tr>
      <tr role="row" class="is-featured">
        <th scope="row" role="rowheader">3,200 h</th>
        <td role="cell" data-label="NMFs-CSL · Top-1 ↑"><strong>81.23%</strong></td>
        <td role="cell" data-label="CSL-Daily · WER ↓"><strong>26.9%</strong></td>
        <td role="cell" data-label="CSL-Daily · BLEU-4 ↑"><strong>29.11</strong></td>
      </tr>
    </tbody>
  </table>
</div>

Extending this scale of training beyond broadcast sources requires a broader supply of reliably paired videos and sentences.

</section>

<section class="research-study" id="signscout" markdown="1">

<header class="research-study__header">
  <p class="research-post__eyebrow">Scalable data construction</p>
  <h2>SignScout</h2>
  <p class="research-study__subtitle">Scale annotation with scene-adaptive policies</p>
</header>

[How2Sign](#ref-how2sign), [OpenASL](#ref-openasl), and [YouTube-SL-25](#ref-youtube-sl25) have expanded sign–text resources through controlled recordings and captioned online videos. Their supplied transcripts or captions provide useful supervision, but people in less constrained interactions may take turns or sign simultaneously. These interactions are difficult to annotate because the available text may not match the active signer or signing interval. [SignScout](#ref-signscout) addresses this gap by jointly identifying **who is signing, what they are saying, and when**. To evaluate these multi-signer settings systematically, we also constructed **InterASL**, a new benchmark spanning five interaction levels.

SignScout gathers scene evidence from speech transcripts, on-screen text, sampled frames, and pose tracks. A learned router uses this evidence and the remaining compute budget to choose a policy. The Structured Decision Policy (SDP) selects evidence, groups it by signer and utterance, and locates the signing interval. For ambiguous scenes, the Agentic Planning Policy (APP) resolves these decisions jointly. A shared executor returns annotations linked to the source video.

<div class="research-figure-pair research-figure-pair--signscout">
<figure class="research-figure" data-figure-title="SignScout framework" data-figure-source-label="View PDF">
  <h3 class="research-figure__title">SignScout framework</h3>
  <a href="{{ '/images/posts/scalable-sign-language-translation/signscout-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the SignScout framework">
    <img src="{{ '/images/posts/scalable-sign-language-translation/signscout-framework.webp' | relative_url }}" width="2181" height="2600" alt="SignScout partitions a long video into scene windows, routes clear scenes to the Structured Decision Policy and ambiguous scenes to the Agentic Planning Policy, and produces an annotation identifying the signer, associated text, and signing interval." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/scalable-sign-language-translation/signscout-framework.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/scalable-sign-language-translation/signscout-framework.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Both policies use shared evidence and produce the same signer–text–time record.</figcaption>
</figure>
<figure class="research-figure" data-figure-title="Five interaction levels in InterASL" data-figure-source-label="View PDF">
  <h3 class="research-figure__title">Five interaction levels</h3>
  <a href="{{ '/images/posts/scalable-sign-language-translation/signscout-interaction-levels-rows.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog" aria-label="Enlarge the five interaction levels in InterASL">
    <img src="{{ '/images/posts/scalable-sign-language-translation/signscout-interaction-levels-rows.webp' | relative_url }}" width="1800" height="2235" alt="The five InterASL levels are segmented demonstration (F1), continuous discourse (F2), sequential presentations (F3), turn-taking interaction (F4), and coordinated signing (F5). Example frames and timelines show signer identity and active signing spans." loading="lazy" decoding="async">
  </a>
  <div class="research-figure__actions">
    <a href="{{ '/images/posts/scalable-sign-language-translation/signscout-interaction-levels-rows.pdf' | relative_url }}" data-figure-open aria-haspopup="dialog">Enlarge figure</a>
    <a href="{{ '/images/posts/scalable-sign-language-translation/signscout-interaction-levels-rows.pdf' | relative_url }}" target="_blank" rel="noopener">View PDF</a>
  </div>
  <figcaption>Five interaction levels, from segmented demonstrations to coordinated signing. Colored bars show when each person is signing.</figcaption>
</figure>
</div>


### Annotation quality at a lower processing cost

On unsegmented test videos, SignScout reduced online processing time by **34% on OpenASL and 49% on InterASL** relative to running APP on every scene. Joint Annotation Quality (JAQ) scores timing, signer localization, text accuracy, and coverage of the people signing. With adaptive routing, JAQ rose by 0.06 points on OpenASL and fell by 0.07 on InterASL. Real-Time Factor (RTF) measures online processing time per unit of video duration and excludes offline evidence extraction. The comparison allows at most one APP call per scene.

<div class="research-table research-table--metrics research-table--responsive">
  <table role="table" aria-label="SignScout annotation quality and processing time">
    <thead role="rowgroup"><tr role="row">
      <th scope="col" role="columnheader">Annotation policy</th>
      <th scope="col" role="columnheader">OpenASL<span>JAQ ↑</span></th>
      <th scope="col" role="columnheader">OpenASL<span>RTF ↓</span></th>
      <th scope="col" role="columnheader">InterASL<span>JAQ ↑</span></th>
      <th scope="col" role="columnheader">InterASL<span>RTF ↓</span></th>
    </tr></thead>
    <tbody role="rowgroup">
      <tr role="row">
        <th scope="row" role="rowheader">SignScout-D (SDP only)</th>
        <td role="cell" data-label="OpenASL · JAQ ↑">41.98</td>
        <td role="cell" data-label="OpenASL · RTF ↓"><strong>0.11</strong></td>
        <td role="cell" data-label="InterASL · JAQ ↑">20.85</td>
        <td role="cell" data-label="InterASL · RTF ↓"><strong>0.11</strong></td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">SignScout-A (APP only)</th>
        <td role="cell" data-label="OpenASL · JAQ ↑">55.34</td>
        <td role="cell" data-label="OpenASL · RTF ↓">0.41</td>
        <td role="cell" data-label="InterASL · JAQ ↑"><strong>25.23</strong></td>
        <td role="cell" data-label="InterASL · RTF ↓">0.39</td>
      </tr>
      <tr role="row" class="is-featured">
        <th scope="row" role="rowheader">SignScout (adaptive routing)</th>
        <td role="cell" data-label="OpenASL · JAQ ↑"><strong>55.40</strong></td>
        <td role="cell" data-label="OpenASL · RTF ↓">0.27</td>
        <td role="cell" data-label="InterASL · JAQ ↑">25.16</td>
        <td role="cell" data-label="InterASL · RTF ↓">0.20</td>
      </tr>
    </tbody>
  </table>
</div>

SDP alone is faster but loses annotation quality on both datasets. Adaptive routing reserves the extra computation for scenes that benefit from joint planning.

</section>

<section id="connections" markdown="1">

## How these works fit together

To make larger training collections useful, we use efficient encoders to reduce the cost of experimentation, improve supervision through better alignment, and extend data coverage through adaptive annotation. Together, these components powered the sign language translation system deployed at an industry partner's developer conference ([event coverage](https://mp.weixin.qq.com/s/Itv1ZCNdM1-PdBNxhck_Qw)). The next challenge is to understand spontaneous signed conversations across signing styles and use the surrounding dialogue to interpret signs beyond the training vocabulary.

</section>

<section id="sources" markdown="1">

## References

<ol class="research-references">
  <li id="ref-cosign"><strong>CoSign: Exploring Co-occurrence Signals in Skeleton-based Continuous Sign Language Recognition.</strong> Peiqi Jiao, Yuecong Min, Yanan Li, Xiaotao Wang, Lei Lei, and Xilin Chen. ICCV 2023. <a href="https://openaccess.thecvf.com/content/ICCV2023/html/Jiao_CoSign_Exploring_Co-occurrence_Signals_in_Skeleton-based_Continuous_Sign_Language_Recognition_ICCV_2023_paper.html">ICCV paper</a>.</li>
  <li id="ref-vap"><strong>Visual Alignment Pre-training for Sign Language Translation.</strong> Peiqi Jiao, Yuecong Min, and Xilin Chen. ECCV 2024. <a href="https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/5894_ECCV_2024_paper.php">ECCV paper</a>.</li>
  <li id="ref-smkd"><strong>Self-Mutual Distillation Learning for Continuous Sign Language Recognition.</strong> Aiming Hao, Yuecong Min, and Xilin Chen. ICCV 2021. <a href="https://openaccess.thecvf.com/content/ICCV2021/html/Hao_Self-Mutual_Distillation_Learning_for_Continuous_Sign_Language_Recognition_ICCV_2021_paper.html">ICCV paper</a>.</li>
  <li id="ref-ssvp-slt"><strong>Towards Privacy-Aware Sign Language Translation at Scale.</strong> Phillip Rust, Bowen Shi, Skyler Wang, Necati Cihan Camgoz, and Jean Maillard. ACL 2024. <a href="https://aclanthology.org/2024.acl-long.467/">ACL paper</a> · <a href="https://arxiv.org/abs/2402.09611">arXiv</a>. The compute discussion cites the longest FP32 pre-training run reported in the paper's limitations section.</li>
  <li id="ref-s2net"><strong>S²Net: Skeleton-aware SlowFast Network for Efficient Sign Language Recognition.</strong> Yifan Yang, Yuecong Min, and Xilin Chen. ACCV 2024. <a href="https://openaccess.thecvf.com/content/ACCV2024/html/Yang_S2Net_Skeleton-aware_SlowFast_Network_for_Efficient_Sign_Language_Recognition_ACCV_2024_paper.html">ACCV paper</a>.</li>
  <li id="ref-visl"><strong>Learning View-Invariant Sign Language Representations via Dual-Stream Contrastive Learning.</strong> Yuting Peng, Yuecong Min, and Xilin Chen. ICRA 2026. <a href="https://doi.org/10.1109/ICRA57385.2026.11696855">ICRA paper</a>.</li>
  <li id="ref-uni-sign"><strong>Uni-Sign: Toward Unified Sign Language Understanding at Scale.</strong> Zecheng Li, Wengang Zhou, Weichao Zhao, Kepeng Wu, Hezhen Hu, and Houqiang Li. ICLR 2025. <a href="https://arxiv.org/abs/2501.15187">arXiv</a> · <a href="https://github.com/ZechengLi19/Uni-Sign#-acknowledgement">Official implementation</a>. The implementation acknowledges that its pose and temporal encoders are derived from CoSign.</li>
  <li id="ref-pgg-slt"><strong>Bridging Sign and Spoken Languages: Pseudo Gloss Generation for Sign Language Translation.</strong> Jianyuan Guo, Peike Li, and Trevor Cohn. NeurIPS 2025. <a href="https://papers.nips.cc/paper_files/paper/2025/hash/6fca3ed3c54ffeae947ae668a0841ab2-Abstract-Conference.html">NeurIPS paper</a> · <a href="https://arxiv.org/abs/2505.15438">arXiv</a>.</li>
  <li id="ref-litfic"><strong>Lost in Translation, Found in Context: Sign Language Translation with Contextual Cues.</strong> Youngjoon Jang, Haran Raajesh, Liliane Momeni, Gül Varol, and Andrew Zisserman. CVPR 2025. <a href="https://www.robots.ox.ac.uk/~vgg/research/litfic/">Project page</a> · <a href="https://arxiv.org/abs/2501.09754">arXiv</a>.</li>
  <li id="ref-monocl"><strong>Monotonic Contrastive Learning for Gloss-free Sign Language Translation.</strong> Peiqi Jiao, Yuecong Min, and Xilin Chen. Manuscript. <a href="https://github.com/VIPL-SLP/MonoCL">Pseudo-gloss release</a>.</li>
  <li id="ref-pro-slp"><strong>Progressive Visual Pre-training on Multi-Source Heterogeneous Sign Language Data</strong> (基于多源异质手语数据的渐进式视觉表征预训练). Peiqi Jiao, Yuecong Min, and Xilin Chen. Manuscript.</li>
  <li id="ref-signscout"><strong>SignScout: Towards Agentic Sign Language Annotation in the Wild.</strong> Weihan Li, Yuecong Min, Peiqi Jiao, and Xilin Chen. Manuscript.</li>
  <li id="ref-how2sign"><strong>How2Sign: A Large-Scale Multimodal Dataset for Continuous American Sign Language.</strong> Amanda Duarte, Shruti Palaskar, Lucas Ventura, Deepti Ghadiyaram, Kenneth DeHaan, Florian Metze, Jordi Torres, and Xavier Giro-i-Nieto. CVPR 2021. <a href="https://openaccess.thecvf.com/content/CVPR2021/html/Duarte_How2Sign_A_Large-Scale_Multimodal_Dataset_for_Continuous_American_Sign_Language_CVPR_2021_paper.html">CVPR paper</a>.</li>
  <li id="ref-openasl"><strong>Open-Domain Sign Language Translation Learned from Online Video.</strong> Bowen Shi, Diane Brentari, Gregory Shakhnarovich, and Karen Livescu. EMNLP 2022. <a href="https://aclanthology.org/2022.emnlp-main.427/">EMNLP paper</a>.</li>
  <li id="ref-youtube-sl25"><strong>YouTube-SL-25: A Large-Scale, Open-Domain Multilingual Sign Language Parallel Corpus.</strong> Garrett Tanzer and Biao Zhang. ICLR 2025. <a href="https://proceedings.iclr.cc/paper_files/paper/2025/hash/cbbb65dc108e8ac2f82cba25bc5992fc-Abstract-Conference.html">ICLR paper</a>.</li>
</ol>

<p class="research-source">Evaluation settings are stated beside each table. Training runtimes reflect different datasets and configurations and are not directly comparable.</p>

</section>
