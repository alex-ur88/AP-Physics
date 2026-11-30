"""Static source parsing; does not launch or inspect a browser."""
from html.parser import HTMLParser
from pathlib import Path

VOID = set('area base br col embed hr img input link meta param source track wbr'.split())

class Structure(HTMLParser):
    def __init__(self, filename):
        super().__init__(convert_charrefs=True)
        self.filename = filename
        self.stack = []
        self.errors = []

    def handle_starttag(self, tag, attrs):
        if tag not in VOID:
            self.stack.append(tag)

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        if not self.stack or self.stack[-1] != tag:
            self.errors.append(f'{self.filename}:{self.getpos()[0]} unexpected </{tag}>; open stack {self.stack[-5:]}')
        else:
            self.stack.pop()

root = Path(__file__).resolve().parent.parent / 'dist'
errors = []
for page in root.glob('*.html'):
    parser = Structure(page.name)
    parser.feed(page.read_text())
    parser.close()
    errors.extend(parser.errors)
    if parser.stack:
        errors.append(f'{page.name}: unclosed {parser.stack}')
if errors:
    raise AssertionError('\n'.join(errors))
print('HTML nesting checks passed for every generated page.')
