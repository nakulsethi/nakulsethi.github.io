/* edit.js — the editor page (edit.html).
   It shows the lists from content.js as forms, and Publish writes a new content.js
   to the GitHub repository, which republishes the site. */

(function () {
  "use strict";

  /* ── Settings ─────────────────────────────────────────────────────────── */

  var REPO = "nakulsethi/nakulsethi.github.io";
  var BRANCH = "main";
  var FILE = "content.js";
  var FILE_START =
    "// content.js — everything the site shows for About, Coursework, Clubs and Projects.\n" +
    "// The easy way to change it is the editor page (edit.html), which rewrites this file for you.\n" +
    "window.SITE = ";

  // The boxes each kind of entry has: [key, label, kind, hint]
  var BOX_FIELDS = function (first, second) {
    return [
      ["name", first, "text"],
      ["detail", second, "text"],
      ["note", "Small note (optional)", "text"],
      ["link", "Link (optional)", "text", "A web address starting with https://. Makes the box clickable."],
    ];
  };
  var FIELDS = {
    coursework: BOX_FIELDS("Class", "Where / course number"),
    clubs: BOX_FIELDS("Club", "Your role"),
    projects: [
      ["title", "Title", "text"],
      ["featured", "Highlight this project on the home page", "check"],
      ["role", "Your role", "text"],
      ["year", "Year", "text"],
      ["summary", "One-sentence summary", "area", "Shown in the project's box and at the top of its page."],
      ["tags", "Tags", "text", "Separate with commas. The first three show in the box."],
      ["source", "Link to the code (optional)", "text"],
      ["live", "Link to the live site (optional)", "text"],
      ["cover", "Picture for the box (optional)", "text", "The path of a picture in the media folder, e.g. media/projects/my-project/cover.jpg"],
      ["body", "Write-up", "tall",
        "Leave a blank line between paragraphs. Start a line with ## for a heading, or - for a bullet. " +
        "Link: [words](https://…)   Bold: **words**   Picture: ![what it shows](media/projects/my-project/01.jpg) Caption"],
      ["reminder", "Note to self (not shown on the site)", "area"],
    ],
  };
  var BLANK = {
    coursework: { name: "", detail: "", note: "", link: "" },
    clubs: { name: "", detail: "", note: "", link: "" },
    projects: {
      id: "", title: "", role: "", year: String(new Date().getFullYear()), summary: "", tags: "",
      featured: false, source: "", live: "", cover: "", body: "", reminder: "",
    },
  };
  var TITLE_KEY = { coursework: "name", clubs: "name", projects: "title" };

  /* ── State ────────────────────────────────────────────────────────────── */

  var store = {
    get: function (key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set: function (key, value) { try { localStorage.setItem(key, value); } catch (e) { /* not remembered */ } },
    remove: function (key) { try { localStorage.removeItem(key); } catch (e) { /* nothing to remove */ } },
  };

  var data = null;        // what the forms show
  var published = "";     // the same data as last loaded/published, as text, to spot changes
  var open = {};          // which entries are unfolded, so redrawing keeps them open
  var busy = false;
  var loadedVersion = "";  // GitHub's fingerprint of the content.js these forms started from

  var $ = function (id) { return document.getElementById(id); };

  function clean(source) {
    source = source && typeof source === "object" ? source : {};
    var list = function (kind) {
      return (Array.isArray(source[kind]) ? source[kind] : []).map(function (item) {
        var copy = {};
        item = item && typeof item === "object" ? item : {};
        Object.keys(BLANK[kind]).forEach(function (key) {
          // Every box holds text, except the highlight tick.
          if (typeof BLANK[kind][key] === "boolean") copy[key] = Boolean(item[key]);
          else copy[key] = item[key] == null || typeof item[key] === "object" ? BLANK[kind][key] : String(item[key]);
        });
        return copy;
      });
    };
    return {
      about: typeof source.about === "string" ? source.about : "",
      coursework: list("coursework"),
      clubs: list("clubs"),
      projects: list("projects"),
    };
  }

  function status(text, isError) {
    $("status").textContent = text;
    $("status").classList.toggle("error", Boolean(isError));
  }

  function changed() {
    return JSON.stringify(data) !== published;
  }

  function refreshBar() {
    var dirty = changed();
    $("discard").hidden = !dirty;
    $("publish").disabled = busy || !dirty;
    if (!busy) status(dirty ? "You have changes that are not published yet." : "Everything is published.");
  }

  function remember() {
    if (changed()) store.set("editor-draft", JSON.stringify({ version: loadedVersion, data: data }));
    else store.remove("editor-draft");
    refreshBar();
  }

  /* ── Forms ────────────────────────────────────────────────────────────── */

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) { node.setAttribute(key, attrs[key]); });
    [].concat(children == null ? [] : children).forEach(function (child) {
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function whereLabel(kind, item, index) {
    if (kind === "coursework") return index < 7 ? "home + list" : "list only";
    if (kind === "projects") return item.featured ? "highlight" : "more projects";
    return "";
  }

  function field(kind, item, index, spec, summaryName, summaryWhere) {
    var key = spec[0], id = kind + "-" + index + "-" + key;
    var input;
    if (spec[2] === "check") {
      input = el("input", { type: "checkbox", id: id });
      input.checked = Boolean(item[key]);
    } else if (spec[2] === "text") {
      input = el("input", { type: "text", id: id });
      input.value = item[key];
    } else {
      input = el("textarea", { id: id, class: spec[2] === "tall" ? "tall" : "" });
      input.value = item[key];
    }
    input.addEventListener("input", function () {
      item[key] = spec[2] === "check" ? input.checked : input.value;
      if (key === TITLE_KEY[kind]) summaryName.textContent = item[key] || "(untitled)";
      summaryWhere.textContent = whereLabel(kind, item, index);
      remember();
    });
    var wrap = spec[2] === "check"
      ? el("div", { class: "field check" }, el("label", { for: id }, [input, spec[1]]))
      : el("div", { class: "field" }, [el("label", { for: id }, spec[1]), input]);
    if (spec[3]) wrap.appendChild(el("p", { class: "hint" }, spec[3]));
    return wrap;
  }

  function draw(kind) {
    var holder = $(kind);
    holder.replaceChildren.apply(holder, data[kind].map(function (item, index) {
      var name = el("span", { class: "name" }, item[TITLE_KEY[kind]] || "(untitled)");
      var where = el("span", { class: "where" }, whereLabel(kind, item, index));
      var button = function (label, title, action) {
        var b = el("button", { class: "mini", type: "button", title: title, "aria-label": title }, label);
        b.addEventListener("click", function (event) {
          event.preventDefault();   // do not fold/unfold the entry
          action();
          draw(kind);
          remember();
        });
        return b;
      };
      var move = function (to) {
        return function () {
          if (to < 0 || to >= data[kind].length) return;
          data[kind].splice(to, 0, data[kind].splice(index, 1)[0]);
        };
      };
      var summary = el("summary", {}, [
        name, where,
        button("↑", "Move up", move(index - 1)),
        button("↓", "Move down", move(index + 1)),
        button("Delete", "Delete", function () { data[kind].splice(index, 1); }),
      ]);
      var fields = el("div", { class: "fields" }, FIELDS[kind].map(function (spec) {
        return field(kind, item, index, spec, name, where);
      }));
      var entry = el("details", { class: "item" }, [summary, fields]);
      entry.open = open[kind] === item;
      entry.addEventListener("toggle", function () {
        if (entry.open) open[kind] = item;
        else if (open[kind] === item) open[kind] = null;
      });
      return entry;
    }));
  }

  function drawAll() {
    $("about").value = data.about;
    ["coursework", "clubs", "projects"].forEach(draw);
    refreshBar();
  }

  /* ── Turning the forms into content.js ────────────────────────────────── */

  // Each project needs a short name for its address: project.html?id=<this>.
  // Existing ones never change (so links keep working); new ones come from the title.
  function giveIds() {
    var used = {};
    data.projects.forEach(function (p) { if (p.id) used[p.id] = true; });
    data.projects.forEach(function (p) {
      if (p.id) return;
      var base = String(p.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "project";
      var id = base, n = 2;
      while (used[id]) id = base + "-" + n++;
      used[id] = true;
      p.id = id;
    });
  }

  function problems() {
    var found = [];
    data.coursework.forEach(function (c, i) { if (!c.name.trim()) found.push("Class " + (i + 1) + " has no name."); });
    data.clubs.forEach(function (c, i) { if (!c.name.trim()) found.push("Club " + (i + 1) + " has no name."); });
    data.projects.forEach(function (p, i) { if (!p.title.trim()) found.push("Project " + (i + 1) + " has no title."); });
    return found;
  }

  function fileText() {
    giveIds();
    return FILE_START + JSON.stringify(data, null, 2) + ";\n";
  }

  function parseFile(text) {
    var start = text.indexOf("window.SITE");
    var body = text.slice(text.indexOf("=", start) + 1).trim().replace(/;$/, "");
    return clean(JSON.parse(body));
  }

  /* ── Talking to GitHub ────────────────────────────────────────────────── */

  var API = "https://api.github.com/repos/" + REPO + "/contents/" + FILE;

  function github(method, body) {
    return fetch(API + (method === "GET" ? "?ref=" + BRANCH + "&t=" + Date.now() : ""), {
      method: method,
      headers: {
        Authorization: "Bearer " + store.get("editor-key"),
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      body: body ? JSON.stringify(body) : undefined,
    }).then(function (response) {
      if (response.ok) return response.json();
      var reasons = {
        401: "GitHub did not accept the key. Open Publishing setup and paste a new one.",
        403: "The key is not allowed to change the site. Check that Contents is set to Read and write.",
        404: "The key cannot see the site's repository. Check which repository it was made for.",
        409: "The site changed somewhere else while you were editing. Reload this page and try again.",
        422: "GitHub refused the change. Reload this page and try again.",
      };
      throw new Error(reasons[response.status] || "GitHub answered with error " + response.status + ".");
    });
  }

  // Text ⇄ base64 that survives accents, dashes and other non-English characters.
  function toBase64(text) {
    var bytes = new TextEncoder().encode(text), binary = "";
    bytes.forEach(function (b) { binary += String.fromCharCode(b); });
    return btoa(binary);
  }
  function fromBase64(base64) {
    var binary = atob(base64.replace(/\s/g, ""));
    var bytes = Uint8Array.from(binary, function (c) { return c.charCodeAt(0); });
    return new TextDecoder().decode(bytes);
  }

  function publish() {
    var found = problems();
    if (found.length) return status(found[0], true);
    if (!store.get("editor-key")) {
      $("settings").open = true;
      $("key").focus();
      return status("Add your key under Publishing setup first (one time), or use Download file.", true);
    }
    busy = true;
    refreshBar();
    status("Publishing…");
    var text = fileText();
    // Publishing on top of the version these forms started from means GitHub refuses the change
    // (instead of silently overwriting) if the site was edited somewhere else in the meantime.
    (loadedVersion ? Promise.resolve({ sha: loadedVersion }) : github("GET"))
      .then(function (current) {
        return github("PUT", {
          message: "content: update from the editor page",
          content: toBase64(text),
          sha: current.sha,
          branch: BRANCH,
        });
      })
      .then(function (result) {
        loadedVersion = (result.content && result.content.sha) || "";
        published = JSON.stringify(data);
        busy = false;
        drawAll();
        remember();
        status("Published. The site updates in about a minute.");
      })
      .catch(function (error) {
        busy = false;
        refreshBar();
        status(error.message === "Failed to fetch" ? "Could not reach GitHub. Check your connection and try again." : error.message, true);
      });
  }

  function download() {
    var found = problems();
    if (found.length) return status(found[0], true);
    var link = el("a", { href: URL.createObjectURL(new Blob([fileText()], { type: "text/javascript" })), download: FILE });
    document.body.appendChild(link);
    link.click();
    link.remove();
    status("Downloaded content.js — replace the one in the site folder with it.");
  }

  /* ── Start-up ─────────────────────────────────────────────────────────── */

  function start(source, note, version) {
    data = clean(source);
    published = JSON.stringify(data);
    loadedVersion = version || "";
    var draft = null;
    try { draft = JSON.parse(store.get("editor-draft")); } catch (e) { draft = null; }
    if (draft && draft.data) {
      data = clean(draft.data);
      // The unpublished changes were made on an older copy of the site.
      if (version && draft.version && draft.version !== version) {
        note = "The site was changed somewhere else since you made these unpublished changes. " +
          "Publish replaces the site's content with what is shown here; Undo my changes shows the site as it is now.";
      }
    } else {
      store.remove("editor-draft");
    }
    drawAll();
    if (note) status(note, true);
  }

  function showKeyState() {
    $("key-state").textContent = store.get("editor-key") ? "— key saved in this browser" : "— not set up yet";
  }

  $("about").addEventListener("input", function () {
    data.about = $("about").value;
    remember();
  });

  document.querySelectorAll("[data-add]").forEach(function (button) {
    button.addEventListener("click", function () {
      var kind = button.getAttribute("data-add");
      var item = JSON.parse(JSON.stringify(BLANK[kind]));
      data[kind].push(item);
      open[kind] = item;
      draw(kind);
      remember();
      var first = $(kind + "-" + (data[kind].length - 1) + "-" + TITLE_KEY[kind]);
      if (first) first.focus();
    });
  });

  $("publish").addEventListener("click", publish);
  $("download").addEventListener("click", download);
  $("discard").addEventListener("click", function () {
    data = clean(JSON.parse(published));
    store.remove("editor-draft");
    drawAll();
  });
  $("save-key").addEventListener("click", function () {
    var key = $("key").value.trim();
    if (!key) return;
    store.set("editor-key", key);
    $("key").value = "";
    showKeyState();
    status(store.get("editor-key") ? "Key saved. You can publish now." : "This browser would not store the key.", !store.get("editor-key"));
  });
  $("forget-key").addEventListener("click", function () {
    store.remove("editor-key");
    showKeyState();
  });

  showKeyState();

  // With a key, read the newest content straight from GitHub (the live site can lag a minute
  // behind). Without one, use the content.js this page loaded.
  if (store.get("editor-key")) {
    github("GET")
      .then(function (file) { start(parseFile(fromBase64(file.content)), "", file.sha); })
      .catch(function (error) {
        start(window.SITE, "Showing the site's copy. " +
          (error.message === "Failed to fetch" ? "Could not reach GitHub." : error.message));
      });
  } else {
    start(window.SITE);
  }
})();
