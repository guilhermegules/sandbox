import re
import unittest
from pathlib import Path
from urllib.parse import unquote, urlsplit

COURSE = Path(__file__).resolve().parent
INDEX = COURSE / "README.md"
TOPICS = (
    "01-algorithms/01-introduction/README.md",
    "01-algorithms/02-binary-search/README.md",
    "01-algorithms/03-growth-rates/README.md",
    "01-algorithms/04-selection-sort/README.md",
    "01-algorithms/05-insertion-sort/README.md",
    "01-algorithms/06-recursion/README.md",
    "01-algorithms/07-towers-of-hanoi/README.md",
    "01-algorithms/08-merge-sort/README.md",
    "01-algorithms/09-quicksort/README.md",
    "01-algorithms/10-graph-representation/README.md",
    "01-algorithms/11-breadth-first-search/README.md",
    "01-algorithms/12-further-practice/README.md",
    "02-cryptography/01-early-cryptography/README.md",
    "02-cryptography/02-ciphers-and-keys/README.md",
    "02-cryptography/03-challenge-history/README.md",
    "02-cryptography/04-public-keys/README.md",
    "02-cryptography/05-modular-arithmetic/README.md",
    "02-cryptography/06-randomized-algorithms/README.md",
    "03-information-theory/01-early-communication/README.md",
    "03-information-theory/02-modern-communication/README.md",
)


def prose(path: Path) -> str:
    markdown = path.read_text(encoding="utf-8")
    return re.sub(r"(?ms)^(```|~~~).*?^\1[ \t]*$|`[^`\n]*`", "", markdown)


def destinations(path: Path) -> list[str]:
    return re.findall(r"\]\(([^\s)]+)\)", prose(path))


def is_reading(link: str) -> bool:
    url = urlsplit(link)
    host = (url.hostname or "").rstrip(".")
    return (
        url.scheme == "https"
        and bool(host)
        and host != "khanacademy.org"
        and not host.endswith(".khanacademy.org")
    )


class CourseTests(unittest.TestCase):
    def test_order(self) -> None:
        indexed = [link for link in destinations(INDEX) if not urlsplit(link).scheme]
        on_disk = {path.relative_to(COURSE).as_posix() for path in COURSE.glob("*/*/README.md")}

        self.assertEqual(indexed, list(TOPICS), str(INDEX))
        self.assertSetEqual(on_disk, set(TOPICS))

    def test_navigation(self) -> None:
        for name in ("README.md", *TOPICS):
            with self.subTest(path=name):
                path = COURSE / name
                links = destinations(path)

                if path != INDEX:
                    self.assertIn("../../README.md", links)
                    self.assertTrue(any(map(is_reading, links)), "Missing external reading")
                for link in links:
                    url = urlsplit(link)
                    if not url.scheme:
                        target = (path.parent / unquote(url.path)).resolve()
                        self.assertFalse(url.netloc, link)
                        self.assertTrue(target.is_relative_to(COURSE), link)
                        self.assertTrue(target.exists(), link)

    def test_sections(self) -> None:
        expected = ["Concept", "Worked example", "Try it", "Further reading"]
        for name in TOPICS:
            with self.subTest(path=name):
                text = prose(COURSE / name)
                headings = re.findall(r"^## (.+)$", text, re.MULTILINE)
                body = re.sub(r"\]\([^)]*\)|https?://\S+", "", text)

                self.assertEqual(headings, expected)
                self.assertNotRegex(body, r"--|[–—]")

    def test_examples(self) -> None:
        examples = [
            path for path in COURSE.glob("*/*/*.py")
            if not path.name.startswith("test_")
        ]
        for example in examples:
            with self.subTest(path=example):
                commands = (example.parent / "README.md").read_text(encoding="utf-8").splitlines()
                sibling = example.with_name(f"test_{example.name}")

                self.assertTrue(sibling.is_file(), str(sibling))
                self.assertIn(f"python3 -B {example.name}", commands)
                self.assertIn("python3 -B -m unittest -v", commands)
        self.assertEqual(len(examples), 10, examples)
