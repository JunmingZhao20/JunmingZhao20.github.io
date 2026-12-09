---
layout: portfolio
permalink: /publications/
title: Publications
description: Publications by Junming Zhao.
nav: false
nav_order: 2
---

{% if site.bib_search %}
<label for="bibsearch" class="research-filter-label">Filter publications</label>
{% include bib_search.liquid %}
{% endif %}

{% include research_list.liquid %}
