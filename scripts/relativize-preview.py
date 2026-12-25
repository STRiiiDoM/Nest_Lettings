"""Rewrites a `next build` static export so it works from any folder (used by build-preview.sh).

- HTML: root-relative links and assets become relative to each page; internal links point at index.html.
- JS: the webpack public path and /images/ /videos/ strings read a base worked out in the browser.
- A small script makes link clicks do full page loads, because the client router expects the site root.
"""
import pathlib
import re
import sys

PLACEHOLDER = "https://nl-preview.invalid/"
root = pathlib.Path(sys.argv[1])
ASSET = re.compile(r"\.[a-z0-9]{2,5}$", re.I)


def map_path(path: str) -> str:
    """'/properties/?a=1#x' -> 'properties/index.html?a=1#x' (no leading slash)."""
    m = re.match(r"^/([^?#]*)(.*)$", path)
    p, rest = m.group(1), m.group(2)
    if ASSET.search(p):
        return p + rest
    if p and not p.endswith("/"):
        p += "/"
    return p + "index.html" + rest


HEAD = """<script>(function(){var b=new URL(%s,location.href).href;self.__NL_BASE=b;
function m(p){var x=p.match(/^\\/([^?#]*)(.*)$/),q=x[1];if(!/\\.[a-z0-9]{2,5}$/i.test(q)){if(q&&q.slice(-1)!=="/")q+="/";q+="index.html"}return b+q+x[2]}
window.addEventListener("click",function(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
var a=e.target.closest&&e.target.closest("a[href]");if(!a||a.target||a.hasAttribute("download"))return;
var r=a.getAttribute("href");if(!r||r.charAt(0)==="#"||/^[a-z][a-z0-9+.-]*:/i.test(r))return;
var u=r.charAt(0)==="/"&&r.charAt(1)!=="/"?m(r):a.href;e.preventDefault();e.stopPropagation();location.assign(u)},true)})();</script>"""

attr = re.compile(r'((?:href|src|poster)=\\?")(/(?!/)[^"\\]*)')
asset_str = re.compile(r'(\\?")/(images|videos)/')

# Square brackets in folder names upset some static hosts, so rename the dynamic route's chunk folder.
for d in sorted(root.glob("_next/static/chunks/app/**/[[]*[]]"), reverse=True):
    d.rename(d.with_name(d.name.strip("[]") + "_"))


def fix_brackets(s: str) -> str:
    return s.replace("%5Bslug%5D", "slug_").replace("[slug]/page-", "slug_/page-")


for f in root.rglob("*.html"):
    depth = len(f.relative_to(root).parts) - 1
    rel = "../" * depth or "./"
    s = fix_brackets(f.read_text())
    s = s.replace(PLACEHOLDER, rel)
    s = s.replace('\\"' + PLACEHOLDER.rstrip("/") + '\\"', '\\"' + rel.rstrip("/") + '\\"')  # flight assetPrefix
    if PLACEHOLDER.rstrip("/") in s:
        sys.exit(f"Unhandled placeholder in {f}")
    s = attr.sub(lambda m: m.group(1) + rel + map_path(m.group(2)), s)
    s = asset_str.sub(lambda m: m.group(1) + rel + m.group(2) + "/", s)
    s = s.replace("<head>", "<head>" + HEAD % ('"' + rel + '"'), 1)
    f.write_text(s)

for f in (root / "_next").rglob("*.js"):
    s = fix_brackets(f.read_text())
    s = s.replace('"' + PLACEHOLDER + '_next/"', '(self.__NL_BASE+"_next/")')
    s = re.sub(r'"/(images|videos)/', r'self.__NL_BASE+"\1/', s)
    if PLACEHOLDER in s:
        sys.exit(f"Unhandled placeholder in {f}")
    f.write_text(s)

for f in (root / "_next").rglob("*.css"):
    s = f.read_text().replace(PLACEHOLDER + "_next/static/media/", "../media/")
    if PLACEHOLDER in s:
        sys.exit(f"Unhandled placeholder in {f}")
    f.write_text(s)

for f in root.rglob("*.txt"):  # RSC payloads; the preview does full page loads instead
    if f.name != "robots.txt":
        f.unlink()
print("Relativized", root)

# Short description for the preview host's search.
idx = root / "index.html"
meta = ('<meta name="claude:search" content="Preview of the Nest Lettings website, a lettings and property management '
        'agency site with homes to rent, landlord services, fees pages and a contact form. Cream and navy design with '
        'a video hero, property cards and a WhatsApp button.">')
s = idx.read_text()
if 'name="claude:search"' not in s:
    idx.write_text(s.replace("</title>", "</title>" + meta, 1))

# Some hosts reserve names that start with "_", so rename those folders and files and their references.
RENAMES = {"_next/": "nx/", "_not-found/": "not-found_/", "pages/_error-": "pages/error_-", "pages/_app-": "pages/app_-",
           "_buildManifest.js": "buildManifest_.js", "_ssgManifest.js": "ssgManifest_.js"}
for f in list(root.rglob("*")):
    if f.is_file() and f.suffix in {".html", ".js", ".css", ".json", ".txt", ".xml"}:
        s = f.read_text()
        t = s
        for a, b in RENAMES.items():
            t = t.replace(a, b)
        if t != s:
            f.write_text(t)
for f in [p for p in root.rglob("*") if p.is_file()]:
    rel_path = f.relative_to(root).as_posix()
    new = rel_path
    for a, b in RENAMES.items():
        new = new.replace(a, b)
    if new != rel_path:
        dest = root / new
        dest.parent.mkdir(parents=True, exist_ok=True)
        f.rename(dest)
for d in sorted((p for p in root.rglob("*") if p.is_dir()), key=lambda p: -len(p.parts)):
    if not any(d.iterdir()):
        d.rmdir()
bad = [p for p in root.rglob("*") if any(part.startswith("_") for part in p.relative_to(root).parts)]
if bad:
    sys.exit(f"Still has _ names: {bad[:5]}")
