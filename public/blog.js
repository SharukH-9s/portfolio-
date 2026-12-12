(() => {
  'use strict';

  const { el, getPosts, renderPostCard, setMessage, setLoading } = window.Content;
  const container = document.getElementById('blog-content');

  async function load() {
    setLoading(container, 'Loading posts…');
    try {
      const posts = await getPosts();
      if (!posts.length) {
        setMessage(container, 'No posts yet. Check back soon.');
        return;
      }
      const controls = el('div', { class: 'note-controls', role: 'search' });
      const search = el('input', { type: 'search', id: 'blog-search', placeholder: 'Search titles, summaries, and tags', autocomplete: 'off' });
      const tagFilter = el('select', { id: 'blog-tag' }, el('option', { value: '', text: 'All topics' }));
      [...new Set(posts.flatMap((post) => post.tags || []))].sort((a, b) => a.localeCompare(b))
        .forEach((tag) => tagFilter.append(el('option', { value: tag, text: tag })));
      const reset = el('button', { class: 'btn', type: 'button', text: 'Reset filters' });
      controls.append(
        el('label', {}, el('span', { text: 'Search posts' }), search),
        el('label', {}, el('span', { text: 'Filter by topic' }), tagFilter),
        reset
      );
      const status = el('p', { class: 'meta', role: 'status', 'aria-live': 'polite' });
      const featured = posts.filter((post) => post.featured === true);
      const featuredList = el('div', { class: 'post-list featured-note-grid' });
      featured.forEach((post) => featuredList.append(renderPostCard(post, `post.html?source=blog&id=${encodeURIComponent(post.id)}`)));
      const list = el('div', { class: 'post-list note-grid' });
      function update() {
        const query = search.value.trim().toLowerCase();
        const selectedTag = tagFilter.value;
        const matches = posts.filter((post) => {
          const searchable = `${post.title} ${post.summary} ${(post.tags || []).join(' ')}`.toLowerCase();
          return (!query || searchable.includes(query)) && (!selectedTag || (post.tags || []).includes(selectedTag));
        });
        list.replaceChildren(...matches.map((post) => renderPostCard(post, `post.html?source=blog&id=${encodeURIComponent(post.id)}`)));
        status.textContent = `${matches.length} ${matches.length === 1 ? 'post' : 'posts'}`;
        if (!matches.length) list.append(el('div', { class: 'state-box note-empty' }, el('p', { text: 'No posts match these filters.' })));
      }
      search.addEventListener('input', update);
      tagFilter.addEventListener('change', update);
      reset.addEventListener('click', () => { search.value = ''; tagFilter.value = ''; update(); search.focus(); });
      update();
      const nodes = [controls, status];
      if (featured.length) nodes.push(el('section', { class: 'detail-section' }, el('h2', { text: 'Featured writing' }), featuredList));
      nodes.push(el('section', { class: 'detail-section' }, el('h2', { text: 'All posts' }), list));
      container.replaceChildren(...nodes);
      container.setAttribute('aria-busy', 'false');
    } catch (error) {
      console.error('Failed to load posts:', error);
      const retry = el('button', { class: 'btn', type: 'button', text: 'Try again' });
      retry.addEventListener('click', load);
      setMessage(container, 'Sorry, the posts could not be loaded.', retry);
    }
  }

  load();
})();
