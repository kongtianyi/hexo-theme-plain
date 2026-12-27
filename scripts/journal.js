'use strict';

const { stripHTML, unescapeHTML, url_for } = require('hexo-util');
const fs = require('node:fs');
const path = require('node:path');

// Inline the local artwork so the cat can react to a click, even in a file:// preview.
hexo.extend.helper.register('plain_desk', () =>
  fs.readFileSync(path.join(hexo.theme_dir, 'source/plain/desk.svg'), 'utf8'));

function text(html) {
  return unescapeHTML(stripHTML((html || '').replace(/<br\s*\/?>|<\/(?:p|li|h\d)>/gi, ' ')))
    .replace(/\s+/g, ' ').trim();
}

function matchesTopic(post, names) {
  const includes = item => names.includes(item.name);
  return post.tags.some(includes) || post.categories.some(includes);
}

function section(post) {
  const { sections, default_section } = hexo.theme.config;
  for (const [name, matches] of Object.entries(sections)) {
    if (matchesTopic(post, matches)) return name;
  }
  return default_section;
}

hexo.extend.helper.register('plain_slot', function (slot) {
  return hexo.extend.filter.execSync('plain:' + slot, '', { context: this, args: [this.page] });
});

hexo.extend.helper.register('post_section', section);
hexo.extend.helper.register('is_diary', post => matchesTopic(post, ['日记']));
// Match the homepage order even when two posts share a timestamp.
hexo.extend.helper.register('plain_neighbors', function(post) {
  const posts = this.site.posts.sort(this.config.index_generator.order_by).toArray();
  const index = posts.findIndex(item => item.path === post.path);
  return index < 0 ? {} : { prev: posts[index - 1], next: posts[index + 1] };
});
hexo.extend.helper.register('post_excerpt', post => {
  const excerpt = text(post.description || post.excerpt || post.content);
  return excerpt.length > 78 ? excerpt.slice(0, 77) + '…' : excerpt;
});
hexo.extend.helper.register('plain_title', function() {
  const { page } = this;
  if (this.is_category()) return '分类 · ' + page.category;
  if (this.is_tag()) return '标签 · ' + page.tag;
  if (this.is_archive()) return ['归档', page.year, page.month].filter(Boolean).join(' · ');
  if (this.is_home()) return this.config.title;
  if (page.type === 'categories') return '分类';
  if (page.type === 'tags') return '标签';
  return page.title || this.config.author;
});

// A same-origin script also works when the preview is opened directly from disk.
hexo.extend.generator.register('plain-search', function(locals) {
  const posts = locals.posts.sort(this.config.index_generator.order_by).map(post => ({
    title: post.title,
    path: url_for.call(this, post.path, { relative: false }),
    date: post.date.format('YYYY-MM-DD'),
    tags: [...post.categories.map(c => c.name), ...post.tags.map(t => t.name), section(post)].join(' '),
    // Include Markdown image titles before stripping their HTML attributes.
    text: text(post.content.replace(/<img\b[^>]*?\stitle="([^"]*)"[^>]*>/gi, ' $1 '))
  }));
  return { path: 'plain/search.js', data: 'window.postIndex = ' + JSON.stringify(posts) + ';' };
});
