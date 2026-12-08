# AI Builder

My path from integration developer to AI automation builder, one exercise at a time.

I used to connect systems with Java and Apache Camel. Now I'm learning to use AI and LLMs to automate the everyday work of small businesses: emails, viewing requests, invoices and planning. This repo holds my exercises, from the first shell commands up to working AI automations.

🌐 **My site:** [shahinbayvari.github.io](https://shahinbayvari.github.io), built in ab01.

## How it works

The exercises were designed with Claude and follow the style of coding school 42:

- **Small modules (`abNN`)**, each made of exercises (`exNN`) that build on each other
- **A subject per module** in [`subjects/`](subjects) that describes what to build
- **An evaluation after each module.** A module only counts once it passes.
- **AI may help write the code, but I have to be able to explain every line**

## The running theme: Makelaardij Voorbeeld

Most exercises use the same made-up Dutch estate agency, **Makelaardij Voorbeeld**. Its listings, viewing requests, invoices and customers are all fake. Step by step, the exercises grow into a complete "AI front office" for the agency. Because all the data is synthetic, everything can stay public.

## Progress

| Module | Topic | Status |
|--------|-------|--------|
| [ab00](#ab00--terminal--git) | Terminal & Git | ✅ passed |
| [ab01](#ab01--personal-site-v0) | Personal site | ✅ passed |
| ab02 | JavaScript basics | ⏳ next |

## ab00 · Terminal & Git

📁 [Solutions](ab00) · 📄 [Subject](subjects/ab00/subject.pdf)

**What:** small Bash scripts that build an office folder structure, count Markdown files, filter viewing requests out of an inbox, greet someone from an environment variable and print recent Git history. Plus the Git basics around them: `.gitignore`, `.gitattributes`, a real merge commit and a public repo.

**Why:** everything after this lives in a terminal and on GitHub. Every API key in later modules reaches the code the same way `AB_NAME` does in `greet.sh`.

**How:** only the tools each exercise allows (`mkdir`, `find`, `grep`, `sort`, `git log` and bash builtins). I worked inside WSL on the Linux file system, with LF line endings, and committed each exercise separately.

**Run them** from the repo root:

```bash
(cd "$(mktemp -d)" && "$OLDPWD/ab00/ex01/office.sh" && ls -A office)  # builds office/ in a temp folder
ab00/ex02/count_md.sh                          # number of .md files in the repo
ab00/ex03/viewings.sh subjects/ab00/inbox.txt  # viewing requests, sorted, no duplicates
AB_NAME=Ilse ab00/ex04/greet.sh                # Hello, Ilse!
ab00/ex05/history.sh                           # last 5 commits
```

## ab01 · Personal Site v0

🌐 [Live site](https://shahinbayvari.github.io) · 📁 [Repository](https://github.com/shahinbayvari/shahinbayvari.github.io) · 📄 [Subject](subjects/ab01/subject.pdf)

**What:** a one-page personal site in hand-written HTML and CSS: about, skills and project cards, plus a custom 404 page. It has no JavaScript, no frameworks and no third-party requests, so it needs no cookie banner.

**Why:** it's the link on every application, and it grows a new project card after every module. It's also the first place I show that I take "where does the data go?" seriously.

**How:** semantic HTML that passes the W3C validators, all colours in CSS custom properties, a mobile-first layout with Flexbox and Grid, a skip link and visible focus, and GitHub Pages deploying straight from `main`. Lighthouse (mobile) scores 100 in all four categories.

**Run it locally:**

```bash
git clone https://github.com/shahinbayvari/shahinbayvari.github.io.git
cd shahinbayvari.github.io
python3 -m http.server 8000   # then open http://localhost:8000
```

## Repo layout

```
ab00/        my solutions, one folder per exercise
subjects/    the subject PDF for each module (plus test data)
```
