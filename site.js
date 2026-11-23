/* site.js — builds the Coursework, Clubs and Projects boxes and the project pages
   from the lists in content.js. You should not need to edit this file:
   change the content with the editor page (edit.html) instead. */

(function () {
  "use strict";

  var site = window.SITE;
  if (!site) return;

  var HOME_CLASS_LIMIT = 7;   // how many classes the home page shows before "(see all)"
  var LONG_TITLE = 16;        // box titles longer than this are set smaller so they fit

  /* ── Small helpers ────────────────────────────────────────────────────── */

  // el("p", { class: "small" }, "text" or [children])
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (attrs[key] !== "" && attrs[key] != null) node.setAttribute(key, attrs[key]);
    });
    [].concat(children == null ? [] : children).forEach(function (child) {
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  // Only ordinary web, mail and same-site addresses become links. The browser itself works out
  // what kind of address it is, so disguised script addresses cannot slip through.
  function safeUrl(url) {
    url = String(url || "").replace(/[\u0000-\u0020\u007f]+/g, function (gap, at, all) {
      return at === 0 || at + gap.length === all.length ? "" : "%20";
    });
    if (!url || url.indexOf("\\") !== -1) return "";
    var parsed;
    try {
      parsed = new URL(url, location.href);
    } catch (e) {
      return "";
    }
    if (parsed.protocol === "mailto:") return url;
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      // Full web addresses are fine; anything else must stay on this site.
      return /^https?:\/\//i.test(url) || parsed.host === location.host ? url : "";
    }
    return parsed.protocol === "file:" && location.protocol === "file:" && !/^[a-z][a-z0-9+.-]*:/i.test(url) ? url : "";
  }

  function external(attrs, url) {
    if (/^https?:/i.test(url)) {
      attrs.target = "_blank";
      attrs.rel = "noopener";
    }
    return attrs;
  }

  function tagList(project) {
    return String(project.tags || "").split(",").map(function (t) { return t.trim(); }).filter(Boolean);
  }

  function fill(id, nodes) {
    var target = document.getElementById(id);
    if (!target) return null;
    target.replaceChildren.apply(target, nodes);
    return target;
  }

  /* ── Boxes ────────────────────────────────────────────────────────────── */

  // Small square box used for classes and clubs.
  function infoBox(item) {
    var body = [
      el("h3", { class: String(item.name).length > LONG_TITLE ? "long" : "" }, item.name),
      el("p", {}, item.detail || ""),
    ];
    if (item.note) body.push(el("p", { class: "small" }, item.note));
    var link = safeUrl(item.link);
    return el("li", {}, link
      ? el("a", external({ class: "box", href: link }, link), body)
      : el("div", { class: "box" }, body));
  }

  // Wide box on the full coursework page.
  function classBox(item) {
    var link = safeUrl(item.link);
    var title = link ? el("a", external({ class: "mark", href: link }, link), item.name) : item.name;
    var body = [el("h3", {}, title), el("p", {}, item.detail || "")];
    if (item.note) body.push(el("p", { class: "small" }, item.note));
    return el("li", {}, el("div", { class: "box" }, body));
  }

  function projectBox(project) {
    var body = [
      el("h3", {}, project.title),
      el("p", {}, tagList(project).slice(0, 3).join(" · ")),
    ];
    var cover = safeUrl(project.cover);
    if (cover) body.push(el("img", { src: cover, alt: project.title, loading: "lazy" }));
    body.push(el("p", { class: "small" }, [
      (project.summary || "") + " ",
      el("span", { class: "mark" }, "Learn More..."),
    ]));
    return el("li", {}, el("a", { class: "box", href: "project.html?id=" + encodeURIComponent(project.id) }, body));
  }

  /* ── Project write-ups ────────────────────────────────────────────────────
     The write-up is plain text with a few simple marks:
       ## Heading            a section heading
       (blank line)          starts a new paragraph
       - item                a bullet list (one item per line)
       [words](https://…)    a link
       **words**             bold
       ![what it shows](media/projects/name/01.jpg) Caption     a picture            */

  function inline(text) {
    var nodes = [];
    var pattern = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
    var last = 0;
    var match;
    while ((match = pattern.exec(text))) {
      if (match.index > last) nodes.push(text.slice(last, match.index));
      if (match[3]) {
        nodes.push(el("strong", {}, match[3]));
      } else {
        var url = safeUrl(match[2]);
        nodes.push(url ? el("a", external({ class: "mark", href: url }, url), match[1]) : match[1]);
      }
      last = pattern.lastIndex;
    }
    if (last < text.length) nodes.push(text.slice(last));
    return nodes;
  }

  function writeUp(text) {
    // Group the lines into blocks: a heading is always its own block, bullets group together,
    // and a blank line ends whatever came before.
    var blocks = [];
    var current = null;
    String(text || "").replace(/\r/g, "").split("\n").forEach(function (raw) {
      var line = raw.trim();
      if (!line) { current = null; return; }
      var kind = /^#{2,3} /.test(line) ? "heading" : line.indexOf("- ") === 0 ? "list" : "text";
      if (!current || kind === "heading" || current.kind !== kind) {
        current = { kind: kind, lines: [] };
        blocks.push(current);
      }
      current.lines.push(line);
      if (kind === "heading") current = null;
    });

    return blocks.map(function (block) {
      var first = block.lines[0];
      if (block.kind === "heading") {
        return first.indexOf("### ") === 0 ? el("h3", {}, first.slice(4)) : el("h2", {}, first.slice(3));
      }
      if (block.kind === "list") {
        return el("ul", {}, block.lines.map(function (line) { return el("li", {}, inline(line.slice(2))); }));
      }
      var picture = block.lines.length === 1 && /^!\[([^\]]*)\]\(([^)\s]+)\)\s*(.*)$/.exec(first);
      if (picture) {
        var src = safeUrl(picture[2]);
        if (!src) return null;
        var parts = [el("img", { src: src, alt: picture[1], loading: "lazy" })];
        if (picture[3]) parts.push(el("figcaption", {}, picture[3]));
        return el("figure", {}, parts);
      }
      return el("p", {}, inline(block.lines.join(" ")));
    }).filter(Boolean);
  }

  /* ── Home page ────────────────────────────────────────────────────────── */

  var about = document.getElementById("about");
  if (about) about.textContent = site.about || "";

  function section(sectionId, listId, items, makeBox) {
    var holder = document.getElementById(sectionId);
    if (!holder) return;
    holder.hidden = items.length === 0;   // an empty section disappears, along with its nav link
    document.querySelectorAll('.nav a[href$="#' + sectionId + '"]').forEach(function (a) {
      a.parentNode.hidden = items.length === 0;
    });
    fill(listId, items.map(makeBox));
  }

  var classes = site.coursework || [];
  var projects = site.projects || [];
  section("coursework", "coursework-list", classes.slice(0, HOME_CLASS_LIMIT), infoBox);
  section("clubs", "clubs-list", site.clubs || [], infoBox);
  section("work", "work-list", projects.filter(function (p) { return p.featured; }), projectBox);
  section("more-work", "more-work-list", projects.filter(function (p) { return !p.featured; }), projectBox);

  /* ── Coursework page ──────────────────────────────────────────────────── */

  fill("coursework-all", classes.map(classBox));

  /* ── Project page (project.html?id=…) ─────────────────────────────────── */

  var page = document.getElementById("project");
  if (page) {
    var wanted = new URLSearchParams(location.search).get("id");
    var project = projects.filter(function (p) { return p.id === wanted; })[0];
    var back = el("a", { class: "mark small", href: "index.html" }, "← All projects");

    if (!project) {
      document.title = "Project not found / Nakul Sethi";
      page.replaceChildren(back, el("h1", {}, "Project not found"),
        el("p", {}, "There is no project at this address."));
      return;
    }

    document.title = project.title + " / Nakul Sethi";
    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", project.summary || "");

    var parts = [back, el("h1", {}, project.title)];
    var roleYear = [project.role, project.year].filter(Boolean).join(" · ");
    // The role line always follows the title (even when empty) so the spacing stays the same.
    parts.push(el("p", {}, roleYear));
    if (project.summary) parts.push(el("p", {}, project.summary));
    if (tagList(project).length) parts.push(el("p", { class: "subtitle center" }, tagList(project).join(" · ")));
    var links = [["Source ↗", safeUrl(project.source)], ["Live ↗", safeUrl(project.live)]]
      .filter(function (link) { return link[1]; });
    if (links.length) {
      parts.push(el("ul", { class: "links subtitle" }, links.map(function (link) {
        return el("li", {}, el("a", external({ href: link[1] }, link[1]), link[0]));
      })));
    }
    page.replaceChildren.apply(page, parts.concat(writeUp(project.body)));
  }
})();
