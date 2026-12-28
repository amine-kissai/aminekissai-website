"""Loads the documents AImine may answer from.

They are small enough to be sent whole with every question, so there is no
vector database and no search step that could miss a passage.
"""

import re
from dataclasses import dataclass
from pathlib import Path

FOLDER = Path(__file__).resolve().parent.parent / "knowledge"
FIGURES = re.compile(r"\s*<!-- figures -->(.*?)<!-- /figures -->", re.S)


@dataclass(frozen=True)
class Document:
    id: str
    titles: dict[str, str]
    url: str
    text: str

    def as_source(self, lang: str) -> dict[str, str]:
        url = self.url
        if lang == "fr" and url.startswith("/"):
            url = f"/fr{url}".replace("/fr/#", "/fr#")
        return {"title": self.titles[lang], "url": url}


def load_documents(show_error_figures: bool) -> dict[str, Document]:
    documents = {}
    for path in sorted(FOLDER.glob("*.md")):
        _, header, body = path.read_text(encoding="utf-8").split("---\n", 2)
        meta = dict(line.split(": ", 1) for line in header.strip().splitlines())
        body = FIGURES.sub(r" \1" if show_error_figures else "", body)
        documents[path.stem] = Document(
            id=path.stem,
            titles={"en": meta["title_en"], "fr": meta["title_fr"]},
            url=meta["url"],
            text=body.strip(),
        )
    return documents
