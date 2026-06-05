import sys
from pathlib import Path


def read_txt(path: Path) -> str:
    return path.read_text(encoding="utf-8", errors="ignore")


def read_docx(path: Path) -> str:
    try:
        from docx import Document
    except Exception as exc:
        raise RuntimeError(f"python-docx unavailable: {exc}")
    document = Document(str(path))
    return "\n".join(paragraph.text for paragraph in document.paragraphs if paragraph.text.strip())


def read_pdf(path: Path) -> str:
    try:
        from pypdf import PdfReader
    except Exception as exc:
        raise RuntimeError(f"pypdf unavailable: {exc}")
    reader = PdfReader(str(path))
    chunks = []
    for page in reader.pages:
        chunks.append(page.extract_text() or "")
    return "\n".join(chunks)


def main() -> int:
    if len(sys.argv) < 2:
        print("", end="")
        return 0

    path = Path(sys.argv[1])
    suffix = path.suffix.lower()
    try:
        if suffix in {".txt", ".md"}:
            content = read_txt(path)
        elif suffix == ".docx":
            content = read_docx(path)
        elif suffix == ".pdf":
            content = read_pdf(path)
        else:
            content = ""
        print(content, end="")
        return 0
    except Exception as exc:
        print(f"[extract-error] {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
