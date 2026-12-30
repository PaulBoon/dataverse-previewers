# Dataverse RDF Previewer

A React-based previewer for RDF files hosted by Dataverse. It retrieves the file
using Dataverse's external-tool parameters and renders it through five views:

- **Overview** (default): counts unique subjects, predicates, and objects across
  all loaded quads, including those outside the Resources preview. The top ten
  RDF classes are ranked by distinct subjects and properties by quad count.
  Select a class to see properties of its members. Each property shows the
  literal datatypes and resource kinds present in the current selection. Select
  a property to see its top values and their frequencies: literals with their
  datatype or language, IRIs as prefixed names linking to the full IRI, and
  blank nodes counted together in one row. Use **Show more** below the list to
  load up to ten additional values at a time. If a property has no literal
  values and links to resources described in the file, the property list
  switches to the outgoing properties of those resources. If some linked
  resources have no outgoing statements in the loaded data, **Values** lists
  them alongside the linked properties. If none are described, **Values**
  lists all the links without drilling down.
  Use the path above the list to return to an earlier level. If more than ten
  properties are available, **All properties** expands the list without changing
  the class, path, or property selection.
  Without a class selection, exploration starts from the entire loaded dataset.
- **Source**: syntax-highlighted text, up to 10,000 lines per page. **Find in source**
  searches the full file for literal text, ignoring case. It jumps to the first
  match; use **Previous match** and **Next match** to move between occurrences.
  Parse diagnostics link to the original line on the right page.
- **Resources**: subject cards with shortened IRIs, linked resources, and literals,
  up to 1,000 statements per page. Follow links to local resources and blank nodes across
  pages. External links end with a small external-link icon.
- **Graph**: a Sigma.js (WebGL2) graph with an initial circular layout of up to
  60 nodes. Use the Layout selector to switch to **Force directed**, with
  all matching nodes from a selectable number of Store quads: **10,000 by default**,
  with options for 25,000, 50,000, 100,000, 150,000, and 200,000. Higher limits may be
  slow. The quad limit is applied before building, transferring, or laying out the
  graph. ForceAtlas2 runs 100
  iterations in an inline background worker; a status message indicates computation,
  and changing the filter/layout or leaving the tab cancels the previous worker.
  Filter nodes by label to choose the starting nodes, scroll to zoom, and drag the
  background to pan. Arrows show relationship direction. Hover nodes or edges for
  full values or predicate IRIs. Exploration tools:
  - **Type styling**: resources are colored by their most common `rdf:type` (top 8
    types; others share one color), classes used as `rdf:type` objects are dark and
    larger, untyped resources are blue circles, literals orange squares, and blank
    nodes diamonds. Node size grows with the number of connections. Click a legend
    entry to highlight that type.
  - **Focus and dim**: click a node to bring it, its neighbors, and connecting edges
    and labels in front of the dimmed graph. Hover a node or edge to bring its label
    to the front, even if the item is dimmed. Click the background or press Escape
    to clear the selection.
  - **Inspector**: select a node or edge to see its RDF details beside the graph
    (below it on narrow screens). Node details include the full value, RDF types,
    literal language and datatype, and a paged list of incoming and outgoing
    relationships from the current graph model, including hidden neighbors. Edge
    details show the subject, predicate, object, and graph name. Select an endpoint
    or neighbor to jump to it.
  - **Neighborhood expansion**: double-click a node, or use the inspector button, to add
    up to 50 hidden neighbors at a time from the loaded graph model around it.
  - **Search and jump**: search any node of the loaded graph model by label or full
    value; selecting a result reveals it if hidden, focuses it, and centers the view.
  - **Reset graph** discards expansions and revealed nodes.
- **SPARQL**: write queries in a syntax-highlighted editor and run SELECT, ASK,
  DESCRIBE, and CONSTRUCT queries with Comunica against all loaded quads.
  By default, queries are limited to 32,768 characters and 15 seconds. A timeout
  stops the query without discarding the preview or downloading the file again.
  Displayed output is capped at 1,000 rows.

Source Find, the Resources filter, and both Graph search fields accept up to
2,048 characters by default.

RDF parsing and the source model are powered by N3. SPARQL queries are powered
by Comunica. The Graph view is loaded when its tab is first selected; the
SPARQL editor is loaded on tab selection and the Comunica engine is deferred
until the first query runs. The application is built with Vite and produces `RDFPreview.html`,
`rdf.js`, `rdf.css`, and stable-named lazy-loaded JavaScript chunks under `js/`.
Every distributed JavaScript filename starts with `rdf`.
For the default setup, deploy all files under `dist/` together. The asset list
is in `previewer-meta.yml`. For a smaller deployment, see
[Disabling Graph or SPARQL](#disabling-graph-or-sparql).

The JavaScript distribution files are:

- `rdf.js`: the initial React application and the RDF loading logic.
- `rdf.worker.js`: the background RDF worker, stored separately so it can load
  additional modules safely.
- `rdf-GraphView.js`: Sigma and the Graph view; loaded only when the Graph tab is
  first selected.
- `rdf-SparqlView.js`: the SPARQL editor and results UI; loaded only when the
  SPARQL tab is first selected.
- `rdf-sparql.worker.js`: the dedicated query worker, started on the first
  SPARQL query. It keeps a copy of the loaded quads so it can be stopped
  independently of the preview.
- `rdf-index-browser.js`: the large browser-specific Comunica engine bundle;
  loaded by the query worker only when that first query is executed.
- `rdfxml-parser.js` and `rdf-jsonld-parser.js`: format-specific parser entry
  points, loaded by the RDF worker only for matching responses.
- `rdf-parser-common.js`: shared dependencies for the RDF/XML and JSON-LD parsers.

Consequently, opening the previewer does not download Graph or Comunica code.
Opening the SPARQL tab downloads only its editor; Comunica is not downloaded
until the user runs a query. The stable filenames make the files easier to
deploy alongside the external previewer, but deployments must replace the
enabled assets together so all lazy-loaded files stay in sync.

Supported RDF formats are Turtle, N-Triples, N-Quads, TriG, RDF/XML, and JSON-LD.
The response content type takes precedence. If it is generic or missing, the
previewer checks for XML markup or JSON across download chunks. It buffers
only an ambiguous opening, up to 65,536 UTF-16 code units. If the opening
is still ambiguous at that limit or at end of file, it defaults to Turtle.
The text `RDF` in a Turtle IRI or literal does not indicate RDF/XML.
Relative IRIs use the final response URL as their base. JSON-LD remote contexts
are disabled: inline contexts work, but a context URL produces a clear parse
diagnostic instead of triggering an additional network request.

## Keyboard and screen reader navigation

Tab to the view tabs, then use **Left** and **Right** (or **Home** and **End**) to
move between them. Press **Enter** or **Space** to open the focused tab, then
press **Tab** to enter its panel. Source includes line numbers in the reading
order and announces search match positions. Pagination controls announce their
purpose and page ranges. SPARQL announces a result summary without reading the
entire result table.

To explore relationships without using the graph canvas, use **Search and jump**
and select a result. Focus moves to the Inspector, where you can read the node
details and follow its relationships.

## Configuring limits without rebuilding

The build ships an empty `rdf-preview-config.json` (`{}`) next to
`RDFPreview.html`. Deploy it in the same directory as the HTML file (not in
`js/`) so the browser receives a successful response even when you use all
defaults. To customize the preview, edit the deployed file and include only
the settings you want to change. This example shows the defaults:

```json
{
  "maxDownloadMiB": 25,
  "maxQuads": 200000,
  "maxSearchLength": 2048,
  "maxSparqlQueryLength": 32768,
  "sparqlTimeoutSeconds": 15
}
```

| Setting | Accepted range | Applies to |
| --- | ---: | --- |
| `maxDownloadMiB` | 1–100 | RDF response size after HTTP decompression, in MiB |
| `maxQuads` | 1–500,000 | Distinct quads retained in the RDF Store |
| `maxSearchLength` | 1–8,192 | Source Find, Resources filter, and Graph search fields |
| `maxSparqlQueryLength` | 1–131,072 | SPARQL query length |
| `sparqlTimeoutSeconds` | 1–120 | SPARQL deadline in seconds, including query worker startup |

Use JSON integers. Text lengths are measured in UTF-16 code units, as in HTML
input length limits. Page sizes, the Graph quad selector, and the SPARQL result
row cap are not configurable.

The preview loads this same-origin file once per page load. Serve it with
`Cache-Control: no-cache`, then reload the preview after editing it. Missing
settings use their defaults. A missing file, failed request, or request that
does not finish within three seconds uses all defaults without a preview error.
A malformed config or invalid settings still produce a browser-console warning.
URL parameters cannot override these settings.

Keep customized settings as part of your deployment configuration. The
repository's preview deployment script preserves an existing config file.
If you copy built files manually, do not overwrite your config with the empty
one. The config is publicly readable; do not put credentials in it. Higher
limits can increase browser memory and CPU use.

### Disabling Graph or SPARQL

Set either setting to the JSON boolean `false` in the same deployed
`rdf-preview-config.json`, then reload. Both default to `true`.

```json
{
  "enableGraph": false,
  "enableSparql": false
}
```

Disabled tabs are hidden and their JavaScript is never requested. Overview,
Resources, and Source still work. You can also leave the following files out
of your deployment, or remove them if they were previously deployed:

| Disabled view | Files to omit |
| --- | --- |
| Graph | `js/rdf-GraphView.js` (includes Sigma and the layout worker) |
| SPARQL | `js/rdf-SparqlView.js`, `js/rdf-sparql.worker.js`, `js/rdf-index-browser.js` |

Keep all other files and the deployment configuration. The build still
produces the full bundle; no rebuild is needed to omit the optional files.
Restore those files before re-enabling a view. If the config file is missing
or unreadable, both views default to enabled.

## Languages

The interface language comes from the `locale` URL parameter that Dataverse
adds to the previewer URL (for example `locale=nl`), as in the other
previewers. If that parameter is missing or has no translation, the browser's
preferred languages (`navigator.languages`) are tried in order, then English.
For example, with `locale=it` and a browser set to Dutch, the preview is shown
in Dutch. English (`en`), Dutch (`nl`), French (`fr`), Spanish (`es`),
German (`de`), and Arabic (`ar`) are included. Translations are plain JSON files deployed next to
`RDFPreview.html`:

```text
RDFPreview.html
rdf-i18n-en.json
rdf-i18n-nl.json
rdf-i18n-fr.json
rdf-i18n-es.json
rdf-i18n-de.json
rdf-i18n-ar.json
```

They are separate from the shared `i18n/<locale>.json` files used by the
jQuery previewers. `rdf-i18n-en.json` lists the available languages in
`@metadata.locales`. The preview only requests a translation file for a
language in that list, so unsupported languages do not cause 404 requests.
Region codes fall back to the language (`nl_BE` uses `nl`), and anything else
falls back to English. The requested region is still used for `lang` and
number formatting; for example, `ar_LB` uses the Arabic file with Arabic-Indic
digits. Messages missing from a translation are shown in
English. A failed or slow (over three seconds) translation request also falls
back to English without a preview error.

### Right-to-left languages

Arabic, Hebrew, Persian, Urdu, and other right-to-left languages set
`dir="rtl"` on the page, which mirrors the layout. Tab arrow keys follow the
visual direction. RDF content stays left-to-right: source code, SPARQL queries
and results, IRIs, prefixed names, datatypes, and language tags. Literal values
and graph labels are isolated, so Arabic and Latin text are not mixed up. The
direction comes from the browser's `Intl.Locale` text info, or from a built-in
list of right-to-left languages if that is unavailable.

The Arabic translation is Modern Standard Arabic and covers all Arabic regions,
including the Levant (`ar_LB`, `ar_SY`, `ar_JO`, `ar_PS`). Use `ar`, not the
ISO 639-3 dialect code `apc`: Dataverse and browsers do not reliably support
`apc` for plural rules or number formatting. A regional variant, such as
`rdf-i18n-ar_LB.json`, can be added like any other language if needed.

### Adding or changing a language

No rebuild is needed:

1. Copy `rdf-i18n-en.json` to `rdf-i18n-<locale>.json`, for example
   `rdf-i18n-de.json` or `rdf-i18n-pt_BR.json`, and translate the values. Do not
   change the keys. Omit `@metadata.locales`; only the English file uses it.
2. Add the locale to `@metadata.locales` in the deployed `rdf-i18n-en.json`.
   Use the form `language` or `language_REGION` (for example `pt_BR`).
3. Serve the files with `Cache-Control: no-cache` and reload the preview.

Unlike `rdf-preview-config.json`, the translation files are replaced when the
previewer is republished. Keep local translations with your deployment
configuration and reapply them, or contribute them to the repository.

Messages use the jquery.i18n syntax of the other previewers. `$1`, `$2`, … are
parameters; keep all of them. `{{PLURAL:$1|one|other}}` selects a form using
the language's plural rules, in CLDR order (`zero`, `one`, `two`, `few`, `many`,
`other`, limited to the categories the language uses). Explicit forms such as
`{{PLURAL:$1|0=none|one item|$1 items}}` take precedence. Numbers are formatted
for the selected language. Messages are always shown as plain text, not HTML.

To include a language in the repository build, add the file to `src/public/`,
add its locale to `@metadata.locales` in `src/public/rdf-i18n-en.json`, and add
it to `files` in `previewer-meta.yml`. `npm test` checks that every listed
translation has the same keys and parameters as English. Errors reported by the
RDF parsers and Comunica are shown in their original English.

## Large files

The response is decoded and parsed incrementally in an inline Web Worker, keeping
the UI responsive without requiring an extra deployed worker file. Quads are loaded
into an N3 Store in that worker; by default, parsing stops at **200,000 distinct quads** or
the first parse error, but the worker continues downloading the original source
up to the **25 MiB preview limit**. If the decoded HTTP response exceeds that
limit, the preview cancels the download. For Turtle, N-Triples, N-Quads, TriG,
and RDF/XML, the tabs show the quads parsed so far and the source read within
the limit, with a partial-preview notice. The cutoff can end in the middle of
a statement or source line. JSON-LD can require context from later in the file
and shows an error instead. Download the original file from Dataverse to view
the full file. The header shows loading progress and the loaded count, and the
preview reports when either limit is reached. The Resources and Source tabs can
be opened while the file loads and parses. Their placeholders also appear while
the selected view is being prepared, even if the file has already loaded. The
placeholders pulse gently unless reduced motion is enabled. Closing the preview
terminates the worker.

Resources pages through all statements in the Store. Its filter searches across
all pages: a matching subject shows all its statements, while a matching predicate
or value shows only matching statements. The circular Graph preview uses only the
**first 10,000 distinct quads** and defaults to a 60-node circular overview. Force directed removes
the node limit but starts with the same **10,000-quad subset**. Its Quad limit
selector allows larger subsets, up to the **200,000-quad Store limit** (or the
number actually loaded, if smaller). Larger graph models are prepared on demand in
the loading worker; the most recent model is cached for its selected limit without
downloading or parsing the file again. Returning to 10,000 uses the original
preview subset. The Store remains in that worker until the preview closes.

Source retains the downloaded text in the worker and renders only the current page,
with a skeleton while the next page is loaded and highlighted.
In both tabs, use **First**, **Previous**, **Next**, or **Last**, or enter a page
number and select **Go**.
Syntax after the first parse error, the 200,000-quad Store limit, or the 25 MiB
download limit is not validated. Use a full RDF tool to analyze the full file.

## Design

Core logic and worker integration are split across `src/core/` and the UI modules:

- `dataverse.js` resolves callback or direct parameters and retrieves the file.
- `parse.js` parses RDF with N3 and returns quads, prefixes, and diagnostics.
- `load.js` streams decoded RDF into a capped Store and prepares bounded view data.
  It lazily selects N3, RDF/XML, or JSON-LD parsing based on the response.
- `rdf.worker.js` retrieves and parses the file off the main thread.
- `useRdfPreviewWorker.js` owns the React-side loading worker lifecycle and
  asynchronous requests for the Overview, Graph, and SPARQL views.
- `model.js` groups resources, formats RDF terms, and builds graph data. It also
  provides the shared longest-prefix formatter used by SPARQL results.
- `graph.js` indexes graph models (labels, neighbors, `rdf:type` styling) and prepares,
  expands, and searches the Graphology graph used by Sigma.
- `views/useSigmaGraph.js` manages the Sigma renderer and layout worker lifecycle;
  `views/graph-renderer.js` contains the Sigma rendering configuration.
- `layout.worker.js` computes the force-directed node positions.
- `sparql.js` executes and serializes bounded Comunica query results.
  `sparql-constants.js` holds the result cap without importing Comunica into the view.
- `i18n.js` selects and loads the translation files and formats messages. Workers
  receive the active messages from the main thread.
- `model.test.js` verifies the parser/model behavior.

Static files copied unchanged to the root of `dist/`, such as the
translations and `rdf-preview-config.json`, live in `src/public/`. That keeps
them under `checkdir: ./src`, so CI rebuilds when they change.


## Development

```bash
npm install
npm start
npm test
npm run build
```

In normal use, Dataverse opens `RDFPreview.html` with a base64-encoded
`callback` URL. The previewer calls that URL to obtain the signed URL for the
file. Older integrations may pass `siteUrl` and `fileid` directly; these remain
supported as a development and compatibility fallback.

For local development, run `npm start` and open the Vite URL with the fallback
parameters, for example:

```text
http://localhost:5173/RDFPreview.html?siteUrl=https://demo.dataverse.org&fileid=123
```

This local URL may not retrieve the file unless the Dataverse server permits the
Vite development origin through its CORS configuration. The deployed previewer
has the same browser CORS requirements. 

### Testing tips

For testing the previewer without deploying on a Dataverse instance, use Python's built-in web server as a temporary mock serving a copy of `dist`, plus a fake Dataverse file-access URL. 

You can create it like this to test the Arabic translation for instance:

```
cd ~/git/gdcc/dataverse-previewers/previewers/react-source/rdf-previewer
npm run build

# Copy the build and add a fake Dataverse file endpoint
rm -rf /tmp/rdf-mock && mkdir -p /tmp/rdf-mock/api/access/datafile
cp -r dist/* /tmp/rdf-mock/
cat > /tmp/rdf-mock/api/access/datafile/1 <<'EOF'
@prefix ex: <http://example.org/> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
ex:alice a ex:Person ; rdfs:label "أليس"@ar , "Alice"@en ; ex:knows ex:bob .
ex:bob a ex:Person ; rdfs:label "Bob" ; ex:age 42 .
EOF

# Serve it (Ctrl+C to stop)
cd /tmp/rdf-mock && python3 -m http.server 4182 --bind 127.0.0.1
```

Where the code is in `~/git/gdcc/dataverse-previewers`, so change it to where you have the previewers. 
If the parsing fails, this is probably because the shell (oh-my-zsh)did some escaping with that `cat` command. Just edit the file instead and make sure the content is correct Turtle. 


Then open:
```
http://127.0.0.1:4182/RDFPreview.html?siteUrl=http://127.0.0.1:4182&fileid=1
```

Add `&locale=ar` to test the Dataverse parameter for Arabic, or leave it out to test detection from the browser's languages. 
