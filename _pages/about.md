---
permalink: /
title: ""
excerpt: ""
author_profile: true
body_class: layout--about
research_previews:
  - url: /blog/scalable-sign-language-translation/
    media: translation
    label: Sign Language Translation
  - url: /blog/sign-language-interaction-and-generation/
    media: articulation
    label: Sign Articulation in 3D
  - url: /blog/multimodal-post-training-self-improving-agents/
    media: agents
    label: Self-Improving Agents
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

# `>_` About Me

I am an Assistant Research Fellow in the Visual Information Processing and Learning ([VIPL](https://vipl.ict.ac.cn/)) group at the Institute of Computing Technology (ICT), Chinese Academy of Sciences (CAS). I received my Ph.D. from ICT, CAS in 2024, under the supervision of Prof. [Xilin Chen](https://scholar.google.com/citations?user=vVx2v20AAAAJ&hl=en&oi=ao). I also had close collaboration with Prof. [Jie Zhang](https://scholar.google.com/citations?user=hJAhF0sAAAAJ) and Prof. [Xiujuan Chai](https://scholar.google.com/citations?user=ZcL91HsAAAAJ). My research interests focus on human-centered interaction with computational systems across physical and cyber spaces, particularly in fine-grained body language understanding and human-in-the-loop agentic systems. **As we move toward AGI, I’m excited to explore what makes collaboration between people and intelligent agents effective in both cyberspace and the physical world.** I’m seeking collaborators to deploy sign language technologies that let Deaf signers and hearing nonsigners converse in their preferred languages, and to develop agentic frameworks that make human–AI interaction more reliable in everyday settings.
{: .about-bio}

<section class="research-roles" aria-labelledby="research-roles-title">
  <h2 id="research-roles-title">Open to research roles in North America</h2>
  <p class="research-roles__locations"><strong>Preferred locations</strong> · Greater Seattle and the San Francisco Bay Area</p>
  <p>My work spans <strong>computer vision and multimodal learning</strong>, from recognizing human gestures in video to studying how vision-language models interpret what they see. I’d like to <strong>build, train, and optimize multimodal agents</strong> for more natural human–AI interaction.</p>
  <a href="mailto:ycmin.cs@gmail.com">ycmin.cs@gmail.com</a>
</section>



<!-- ![Collaboration](images/collaboration.jpg) -->

<!-- During my time pursuing a Ph.D., I focus on efficient visual sequence recognition algorithm designs. For short-term recognition tasks 
(including gesture and isolated sign language recognition), we propose several approaches to adopt the sparse point cloud sequence sampled from 
the depth video for recognition. Compared to video-based algorithms, the point-cloud-based algorithm is more efficient and more sensitive to distance changes, 
and shows effectiveness in gesture recognition and action recognition tasks. After that, I am interested in long-term recognition (i.e., Continuous Sign Language Recognition (CSLR)) 
and find that current approaches are inefficient. Training a video-based CSLR model needs more than 70 hours, which is unbearable :( !!! After several attempts, we attribute the 
overfitting of the powerful alignment module to the major problem of the CTC-based CSLR optimization, which leads to insufficient training of the feature extractor. Several 
constraints are proposed to make the training process more efficient and are adopted by recent CSLR works. I am trying to provide more insights into this phenomenon. -->

<!-- I am looking for a suitable job (vision-based or sequence-based). I believe the job hunting is a two-way selection process. 
If there is a suitable position, please feel free to contact me :)

My research interest includes neural machine translation and computer vision. I have published more than 100 papers at the top international AI conferences with total <a href='https://scholar.google.com/citations?user=qc2906sAAAAJ'>google scholar citations <strong><span id='total_cit'>260000+</span></strong></a> (You can also use google scholar badge <a href='https://scholar.google.com/citations?user=qc2906sAAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>). -->


{% include research-previews.html %}

# 🔥 News

{% include recent-list.html items=site.data.news label="news" %}

# 📝 Publications

{% assign publication_years = site.data.publications | sort: 'year' | reverse %}
{% assign papers = '' | split: ',' %}
{% for group in publication_years %}
  {% assign papers = papers | concat: group.papers %}
{% endfor %}

{% assign preprints = site.data.preprints | sort: 'submitted' | reverse %}
{% capture preprint_list %}{% if preprints.size > 0 %}
<h2 id="arxiv-preprints">arXiv Preprints</h2>
<ul class="recent-list">
  {% for preprint in preprints %}
  <li>{{ preprint.citation | markdownify }}</li>
  {% endfor %}
</ul>
{% endif %}{% endcapture %}
{% include recent-list.html items=papers label="publications" extra=preprint_list %}

# 🎖 Honors and Awards

- ICCV 2025 **Multimodal Sign Language Recognition** <span class="award-result">Challenge <span class="award-ribbon"><i class="fas fa-trophy" aria-hidden="true"></i> 1st Place</span></span>
  - Achieved top performance in signer-independent and unseen sentence sub-tasks.
- WWW 2025 **Cross-View Isolated Sign Language Recognition** <span class="award-result">Challenge <span class="award-ribbon"><i class="fas fa-trophy" aria-hidden="true"></i> 1st Place</span></span>
  - Achieved top performance in RGB and RGB-D tracks.
- **Chinese Academy of Sciences (CAS) President’s Award, Excellence Prize**, <span class="award-result">2023 <span class="award-ribbon"><i class="fas fa-medal" aria-hidden="true"></i> Top 1%</span></span>
- **National Scholarship for Doctoral Students (China)**, <span class="award-result">2022 <span class="award-ribbon"><i class="fas fa-medal" aria-hidden="true"></i> Top 3%</span></span>

# 📖 <span id="-educations">Education</span>
{: #-education}
- 2017.09 - 2024.1, I was a Ph.D. student at Institute of Computing Technology, CAS, under the supervision of Prof. [Xilin Chen](https://scholar.google.com/citations?user=vVx2v20AAAAJ&hl=en&oi=ao).
- 2013.09 - 2017.07, I was an undergraduate at Shandong University, Weihai.

# ✒️ Academic Services
- Invited journal reviewer for
IEEE TPAMI / IEEE TMM / IEEE TIP / PR ...
- Invited conference reviewer for
CVPR'22 /ACM MM'22 / ECCV'22 / CVPR'23 ...

# ⚙️ Misc
- A summary of papers on gesture and sign language recognition. [![](https://img.shields.io/github/stars/ycmin95/awesome-Gesture-Sign-Language-Recognition?style=social&label=Awesome-Gesture-Sign-Language-Recognition Stars)](https://github.com/ycmin95/awesome-Gesture-Sign-Language-Recognition)
- A simple tool to visualize the main keywords of accepted papers for the recent Computer Vision conferences [![](https://img.shields.io/github/stars/ycmin95/CVPaperStatistics?style=social&label=CVPaperStatistics Stars)](https://github.com/ycmin95/CVPaperStatistics)


<!-- # 💬 Invited Talks
- *2021.06*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
- *2021.03*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.  \| [\[video\]](https://github.com/)

# 💻 Internships
- *2019.05 - 2020.02*, [Lorem](https://github.com/), China. -->
