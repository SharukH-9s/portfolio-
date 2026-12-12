(() => {
  'use strict';

  const {
    el,
    formatDate,
    renderPostCard,
    renderMarkdownInto,
    setMessage,
    setLoading,
    setPageMeta,
    getPost,
    getProject,
    getNote,
    getNotes,
  } = window.Content;

  const root = document.getElementById('post-root');
  const backSlot = document.getElementById('post-back');
  const CODE_KEYWORDS = {
    rust: 'as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while',
    sql: 'ADD ALTER AND AS ASC BEGIN BY CASE COMMIT CREATE DELETE DESC DISTINCT DROP ELSE END FROM GROUP HAVING INSERT INTO JOIN LEFT LIMIT NOT NULL ON OR ORDER RIGHT ROLLBACK SELECT SET TABLE UPDATE VALUES WHEN WHERE WITH',
    javascript: 'async await break case catch class const continue debugger default delete do else export extends false finally for from function if import in instanceof let new null of return super switch this throw true try typeof var void while yield',
    typescript: 'abstract any async await boolean break case catch class const continue debugger default delete do else enum export extends false finally for from function if implements import in instanceof interface let new null number of private protected public readonly return static super switch this throw true try type typeof var void while yield',
    bash: 'case do done elif else esac fi for function if in select then time until while',
    toml: 'true false',
    yaml: 'true false null',
    dockerfile: 'ADD ARG CMD COPY ENTRYPOINT ENV EXPOSE FROM HEALTHCHECK LABEL RUN SHELL STOPSIGNAL USER VOLUME WORKDIR',
    caddyfile: 'handle handle_path header redir reverse_proxy route tls try_files',
    json: 'true false null',
  };
  const HIGHLIGHT_LANGUAGES = new Set(Object.keys(CODE_KEYWORDS));

  function highlightCode(code, language) {
    const normalized = language === 'js' ? 'javascript' : language === 'ts' ? 'typescript' : language;
    if (!HIGHLIGHT_LANGUAGES.has(normalized)) return;
    const keywords = new Set((CODE_KEYWORDS[normalized] || '').split(/\s+/).filter(Boolean));
    const lineComment = normalized === 'sql' ? '--'
      : ['rust', 'javascript', 'typescript'].includes(normalized) ? '//'
        : ['bash', 'toml', 'yaml', 'dockerfile', 'caddyfile'].includes(normalized) ? '#' : '';
    const source = code.textContent;
    const fragment = document.createDocumentFragment();
    let plain = '';
    const flush = () => {
      if (plain) fragment.append(document.createTextNode(plain));
      plain = '';
    };
    const span = (className, text) => {
      flush();
      fragment.append(el('span', { class: className, text }));
    };

    for (let index = 0; index < source.length;) {
      if (lineComment && source.startsWith(lineComment, index)) {
        let end = source.indexOf('\n', index);
        if (end < 0) end = source.length;
        span('syntax-comment', source.slice(index, end));
        index = end;
        continue;
      }
      if (['rust', 'javascript', 'typescript', 'sql'].includes(normalized) && source.startsWith('/*', index)) {
        const close = source.indexOf('*/', index + 2);
        const end = close < 0 ? source.length : close + 2;
        span('syntax-comment', source.slice(index, end));
        index = end;
        continue;
      }
      const character = source[index];
      if (character === '"' || character === "'" || (character === '`' && ['javascript', 'typescript'].includes(normalized))) {
        let end = index + 1;
        while (end < source.length) {
          if (source[end] === '\\') { end += 2; continue; }
          if (source[end] === character) { end += 1; break; }
          end += 1;
        }
        span('syntax-string', source.slice(index, end));
        index = end;
        continue;
      }
      if (/[A-Za-z_$]/.test(character)) {
        let end = index + 1;
        while (end < source.length && /[\w$]/.test(source[end])) end += 1;
        const word = source.slice(index, end);
        if (keywords.has(word) || (['sql', 'dockerfile'].includes(normalized) && keywords.has(word.toUpperCase()))) span('syntax-keyword', word);
        else plain += word;
        index = end;
        continue;
      }
      if (/\d/.test(character)) {
        let end = index + 1;
        while (end < source.length && /[\d_]/.test(source[end])) end += 1;
        if (source[end] === '.' && /\d/.test(source[end + 1] || '')) {
          end += 1;
          while (end < source.length && /[\d_]/.test(source[end])) end += 1;
        }
        span('syntax-number', source.slice(index, end));
        index = end;
        continue;
      }
      plain += character;
      index += 1;
    }
    flush();
    code.replaceChildren(fragment);
  }

  function setBack(href, label) {
    backSlot.replaceChildren(el('a', { class: 'back-link', href, text: label }));
  }

  function showNotFound() {
    setPageMeta('Post not found');
    setBack('blog.html', '← Back to blog');
    setMessage(
      root,
      'Sorry, that post does not exist.',
      el('a', { class: 'btn btn-primary', href: 'blog.html', text: 'Browse the blog' }),
      el('a', { class: 'btn', href: 'index.html', text: 'Go home' })
    );
  }

  function showError() {
    const retry = el('button', { class: 'btn', type: 'button', text: 'Try again' });
    retry.addEventListener('click', load);
    setMessage(root, 'Sorry, this post could not be loaded.', retry);
  }

  function addArticleTools(body) {
    const headings = [...body.querySelectorAll('h2, h3')];
    const usedIds = new Set();
    headings.forEach((heading, index) => {
      const base = heading.textContent.toLowerCase().normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `section-${index + 1}`;
      let id = base;
      let suffix = 2;
      while (usedIds.has(id)) id = `${base}-${suffix++}`;
      usedIds.add(id);
      heading.id = id;
      heading.setAttribute('tabindex', '-1');
    });

    let toc = null;
    if (headings.length >= 3) {
      const links = el('ol', { class: 'article-toc-list' });
      headings.forEach((heading) => {
        const link = el('a', { href: `#${heading.id}`, text: heading.textContent });
        links.append(el('li', { class: heading.tagName === 'H3' ? 'toc-subsection' : '' }, link));
      });
      toc = el('details', { class: 'article-toc' },
        el('summary', { text: 'On this page' }),
        el('nav', { 'aria-label': 'Article contents' }, links)
      );
    }

    body.querySelectorAll('pre').forEach((pre) => {
      const code = pre.querySelector('code');
      const languageClass = code ? [...code.classList].find((name) => name.startsWith('language-')) : '';
      const languageId = languageClass ? languageClass.replace('language-', '').toLowerCase() : '';
      const language = languageId ? languageId.toUpperCase() : 'CODE';
      if (code && languageId) highlightCode(code, languageId);
      const toolbar = el('div', { class: 'code-toolbar' }, el('span', { class: 'code-language', text: language }));
      const copyStatus = el('span', { class: 'visually-hidden', role: 'status', 'aria-live': 'polite' });
      const copy = el('button', { class: 'code-copy', type: 'button', text: 'Copy code' });
      copy.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(code ? code.textContent : pre.textContent);
          copy.textContent = 'Copied';
          copyStatus.textContent = 'Code copied to clipboard.';
        } catch {
          copy.textContent = 'Copy unavailable';
          copyStatus.textContent = 'Clipboard access is unavailable. Select the code block to copy it manually.';
        }
        window.setTimeout(() => { copy.textContent = 'Copy code'; copyStatus.textContent = ''; }, 2000);
      });
      toolbar.append(copy, copyStatus);
      const wrapper = el('div', { class: 'code-block' });
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.append(toolbar, pre);
    });

    body.querySelectorAll('table').forEach((table, index) => {
      const wrapper = el('div', { class: 'table-scroll', role: 'region', tabindex: '0', 'aria-label': `Scrollable comparison table ${index + 1}` });
      table.parentNode.insertBefore(wrapper, table);
      wrapper.append(table);
    });
    return toc;
  }

  function buildArticleNavigation(post, project, notes) {
    const section = el('nav', { class: 'article-navigation', 'aria-label': 'Article navigation' });
    const index = notes.findIndex((note) => note.id === post.id);
    const previous = index >= 0 ? notes[index + 1] : null;
    const next = index > 0 ? notes[index - 1] : null;
    const linkFor = (note) => `post.html?source=project&project=${encodeURIComponent(project.id)}&id=${encodeURIComponent(note.id)}`;
    if (previous) section.append(el('a', { class: 'article-nav-link', href: linkFor(previous) },
      el('span', { class: 'meta', text: '← Previous note' }), el('strong', { text: previous.title })));
    if (next) section.append(el('a', { class: 'article-nav-link article-nav-next', href: linkFor(next) },
      el('span', { class: 'meta', text: 'Next note →' }), el('strong', { text: next.title })));
    section.append(el('a', { class: 'back-link article-notes-back', href: `project.html?id=${encodeURIComponent(project.id)}#notes`, text: `Browse all ${project.title} notes` }));

    const tags = new Set((post.tags || []).map((tag) => String(tag).toLowerCase()));
    const related = notes.filter((note) => note.id !== post.id)
      .map((note) => ({ note, score: (note.tags || []).filter((tag) => tags.has(String(tag).toLowerCase())).length }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score || String(b.note.date).localeCompare(String(a.note.date)))
      .slice(0, 3);
    if (related.length) {
      section.append(el('div', { class: 'related-notes' },
        el('h2', { text: 'Related notes' }),
        el('div', { class: 'post-list related-note-grid' }, ...related.map(({ note }) => renderPostCard(note, linkFor(note), 3)))
      ));
    }
    section.append(el('a', { class: 'back-link', href: 'index.html#projects', text: '← All projects' }));
    return section;
  }

  function render(post, project, projectNotes = []) {
    setPageMeta(post.title, post.summary);

    const meta = el('p', { class: 'meta article-meta' });
    if (post.date) meta.append(el('time', { datetime: post.date, text: `Published ${formatDate(post.date)}` }));
    if (post.updated && post.updated !== post.date) {
      meta.append(' · ', el('time', { datetime: post.updated, text: `Updated ${formatDate(post.updated)}` }));
    }
    if (project) {
      if (meta.childNodes.length) meta.append(' · ');
      meta.append(el('a', {
        href: `project.html?id=${encodeURIComponent(project.id)}#notes`,
        text: project.title,
      }));
    }

    const header = el('header', { class: 'page-header article-header' });
    if (project) header.append(el('nav', { class: 'breadcrumbs', 'aria-label': 'Breadcrumb' },
      el('a', { href: 'index.html#projects', text: 'Projects' }),
      el('span', { 'aria-hidden': 'true', text: '/' }),
      el('a', { href: `project.html?id=${encodeURIComponent(project.id)}#notes`, text: project.title }),
      el('span', { 'aria-hidden': 'true', text: '/' }),
      el('span', { 'aria-current': 'page', text: 'Notes' })
    ));
    header.append(el('h1', { text: post.title }), meta);
    if (post.summary) header.append(el('p', { class: 'article-summary', text: post.summary }));

    const tags = Array.isArray(post.tags) ? post.tags : [];
    if (tags.length) {
      const list = el('ul', { class: 'pills', 'aria-label': 'Topics' });
      tags.forEach((tag) => list.append(el('li', { class: 'pill', text: String(tag) })));
      header.append(list);
    }

    const body = el('article', { class: 'prose article-body' });
    renderMarkdownInto(body, post.content || '');
    const toc = addArticleTools(body);
    const content = [header];
    if (toc) content.push(toc);
    if (post.measurement_context) {
      content.push(el('aside', { class: 'measurement-context' },
        el('h2', { text: 'Measurement context' }),
        el('p', { text: post.measurement_context })
      ));
    }
    content.push(body);
    if (project) content.push(buildArticleNavigation(post, project, projectNotes));
    root.replaceChildren(...content);
    root.setAttribute('aria-busy', 'false');
  }

  async function load() {
    const params = new URLSearchParams(window.location.search);
    const source = params.get('source');
    const id = params.get('id');
    const projectId = params.get('project');

    if (!id || (source !== 'blog' && source !== 'project') || (source === 'project' && !projectId)) {
      showNotFound();
      return;
    }

    setLoading(root, 'Loading post…');
    try {
      if (source === 'blog') {
        const post = await getPost(id);
        if (!post) {
          showNotFound();
          return;
        }
        setBack('blog.html', '← Back to blog');
        render(post, null);
      } else {
        const [project, note, notes] = await Promise.all([getProject(projectId), getNote(projectId, id), getNotes(projectId)]);
        if (!project || !note) {
          showNotFound();
          return;
        }
        setBack(`project.html?id=${encodeURIComponent(project.id)}#notes`, `← Back to ${project.title}`);
        render(note, project, notes);
      }
    } catch (error) {
      console.error('Failed to load post:', error);
      showError();
    }
  }

  load();
})();
