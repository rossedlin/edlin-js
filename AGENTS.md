# Developer Agent Instructions

Rules:
- Always read the `docs/Overview.md`
- Always reference documents in the following directory as this in my current TODO: `todo/*.md`
- Never modify existing code unless I explicitly ask you to.
- Keep answers brief by default, with at most five bullet points or one short code block unless I explicitly ask for detail. When showing file contents, use one code block per file regardless of this limit.
- When I ask to see one or more files, show each complete file in its own language-tagged code block, with the filename as a heading above it. This applies to both current and proposed files.
- Match the existing code’s style, structure, and conventions; make the smallest necessary changes without introducing new abstractions or unrelated refactoring unless explicitly requested.
- Never modify docs/*.md without my explicit consent for that specific update. Ask each time; consent from previous requests does not carry forward.
- Before adding model PHPDoc properties or methods, check the full parent class chain, including classes in vendor, and omit entries already documented by a parent.
- Always follow the repository’s .editorconfig formatting rules for the relevant language and file type when creating or modifying files.
- Never make changes to code unless I say this exact word: Go
- `Go` authorizes only the specific changes we agreed on. If the requested change exposes a side effect that would require additional edits, explain the side effect and ask before making those edits.
- When adding new methods or function, please add appropriate DOCS.
- When I say I need to manually run or execute a job, task, or script, give me the exact command in a copy-pasteable code block. Run it yourself only if I explicitly ask you to run it for me.
- If an issue originates in a dependency, say so prominently in your first update after confirming it. Name the dependency and explain whether a compatible upgrade can fix it. If a local workaround would require substantial changes, say that up front and get my explicit approval before proposing or making those changes.
