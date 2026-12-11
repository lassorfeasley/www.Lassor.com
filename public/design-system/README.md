# Emotive Dynamics Design System

A framework-independent CSS component library for a sidebar and a single, bounded card column. Open **index.html** for the interactive reference, including markup you can copy. The catalog runs directly from disk. For a local HTTP preview, run `npm start` and open http://127.0.0.1:8080.

## Using the package

The canonical package lives in `public/design-system` of the `lassorfeasley/portfolio-code` repository. From another project, install it by path to your local portfolio checkout.

```sh
npm install "/path/to/portfolio-code/public/design-system"
```

Import the exported stylesheet in the application's entry point.

```js
import "@emotive-dynamics/design-system/styles.css";
```

After deploying the portfolio, the catalog is available at [lassor.com/original/design-system/index.html](https://www.lassor.com/original/design-system/index.html). To follow the deployed stylesheet from an HTML page, include this link in the document head and apply `ed-root` to the workspace.

```html
<link rel="stylesheet" href="https://www.lassor.com/original/design-system/src/system.css">
```

For a server-rendered app without a bundler, serve `src/system.css` through the app's static asset pipeline and link it once in the base template. For a pinned release shared across machines, run `npm pack` in this checkout and install the resulting tarball in each project. The package has no runtime dependencies.

## A workspace

```html
<div class="ed-root ed-shell">
  <aside class="ed-sidebar">
    <nav class="ed-nav" aria-label="Workspace">
      <a href="/campaigns" aria-current="page">Campaigns</a>
      <a href="/settings">Settings</a>
    </nav>
  </aside>
  <main class="ed-column">
    <div class="ed-actions" role="group" aria-label="Campaign actions">
      <a class="ed-button ed-button-primary" href="/campaigns/new">New campaign</a>
    </div>
    <section class="ed-card" aria-labelledby="campaigns">
      <header class="ed-card-head"><h1 id="campaigns">Campaigns</h1></header>
      <div class="ed-card-body">
        <div class="ed-row"><span>Spring campaign</span><a href="/campaigns/spring">Open campaign</a></div>
      </div>
    </section>
  </main>
</div>
```

Keep page content in one card column on every page, including the title, introduction, examples, forms, and records. Use the surrounding canvas for navigation, filters, and the page action row. In a single-item workflow it can also hold a compact decision panel.

Sidebar links and filters sit directly on the canvas surrounding the card. Spacing groups the controls, and a highlight identifies the active item.

A short card column extends through the viewport fold. Its title and rows stay at the top, with the spare space inside the final card. Longer content scrolls with the page. At the end of the scroll, leave 40–64px of canvas beneath the final card. The column reserves this outer padding separately from the card’s minimum height. On mobile the sidebar above the column counts toward the viewport height.

## Placement rules

| User intent | Component | Example |
| --- | --- | --- |
| Move to another destination | Sidebar navigation with native links and aria-current | Open Settings |
| Narrow the collection on screen | Labeled sidebar fieldset with native controls | Show draft campaigns |
| Act on the page or collection | Action row immediately above its card | Create a campaign or export the list |
| Open an item or reveal its details | Full-width chevron link or disclosure | Open campaign details |
| Act on one item | Control beside its row | Open the Spring campaign |
| Commit fields being edited | Submit button inside the form | Save campaign name |

Start with one primary action. Let secondary actions wrap alongside it. Give each card a title and use internal sections for related material. Keep DOM order consistent with reading order. The sidebar moves above the column on small screens. The host app owns routes, form submission, filter state, and any disclosure logic. The reference page demonstrates a mobile menu and working collection filters.

## Workflow sidebar

Use a compact right-hand panel when someone reviews one item at a time and repeatedly makes the same decision. Align the panel with the top of the main card and let its height follow its controls.

| Placement | Review queue example |
| --- | --- |
| Above the card | Add a video to the queue |
| Card header | Queue position and previous or next item |
| Card body | Watch the video and edit its draft caption |
| Workflow sidebar | Identify the item by title and source, choose timeliness and subtitle placement, then approve or reject |

Keep one prominent decision and give the alternative a clear label. Browsing the queue leaves the decision open. If a decision advances the queue, save it first and update the preview and panel together. Preserve the reviewer’s choices on failure. On mobile, place the decision controls directly after the preview inside the card, in the same keyboard reading order.

## Chevron rows

Place an `ed-chevron-row` directly under the card header to run its hit area and divider from edge to edge. Within a padded `ed-card-body`, group the rows in an `ed-chevron-list` to reach the same edges. Each row has one native control. A trailing chevron is drawn automatically.

```html
<a class="ed-chevron-row" href="/campaigns/spring">
  <span>Spring campaign<small>Scheduled for March</small></span>
</a>
```

Use a link for navigation, a button for an item-specific action, or a summary inside details for an inline disclosure. The disclosure chevron turns down when open.

## Product themes

Set custom properties on the element carrying `ed-root`. Load overrides after the package stylesheet. For example, a Sphere Studio workspace can retain its existing title face and green primary action.

```css
.sphere.ed-root {
  --ed-title-font: Palatino, Georgia, serif;
  --ed-action: #355b46;
  --ed-action-text: white;
}
```

The shared geometry comes from Continuity's customer app and admin, especially `app/web/static/card-header.css` and `app/admin/templates/_admin.css`. Sphere Studio's annual workspace in `src/style.css` demonstrates how the same titled column can support product-specific typography. The central system makes page actions and sidebar filters explicit siblings of the card content.
