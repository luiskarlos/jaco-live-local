#!/usr/bin/env bash
# ============================================================
# deploy.sh — Local 1A site, push to GitHub + (optional) Pages
#
# What it does:
#   1. Sanity checks (gh installed, authenticated, correct folder).
#   2. Cleans up any partial .git state.
#   3. Asks if you want clean URLs (renames site/ -> docs/).
#   4. git init, configure author, commit everything.
#   5. gh repo create --public --push.
#   6. Activates GitHub Pages from the right folder.
#   7. Prints the live URL.
#
# Usage:
#   ./deploy.sh
# ============================================================

set -euo pipefail

REPO_OWNER="luiskarlos"
REPO_NAME="jaco-live-local"
REPO_DESC="Local 1A — Live Jacó · sitio estático bilingüe (ES/EN)"
COMMIT_MSG="Initial commit: Local 1A landing site (bilingual ES/EN)"
GIT_USER_NAME="Luis Karlos"
GIT_USER_EMAIL="luiskarlos@gmail.com"

# ---- pretty output ----
b() { printf '\033[1m%s\033[0m\n' "$*"; }
ok() { printf '\033[32m✓\033[0m %s\n' "$*"; }
warn() { printf '\033[33m!\033[0m %s\n' "$*"; }
err() { printf '\033[31m✗\033[0m %s\n' "$*" >&2; }
ask() { printf '\033[36m?\033[0m %s ' "$*"; read -r REPLY; }

step() { echo; b "==> $*"; }

# ---- 1. Sanity checks ----
step "1/6  Sanity checks"

if ! command -v git >/dev/null 2>&1; then
  err "git is not installed."
  exit 1
fi
ok "git found ($(git --version))"

if ! command -v gh >/dev/null 2>&1; then
  err "gh (GitHub CLI) is not installed. Install from https://cli.github.com/"
  exit 1
fi
ok "gh found ($(gh --version | head -1))"

if ! gh auth status >/dev/null 2>&1; then
  err "gh is not authenticated. Run:  gh auth login"
  exit 1
fi
ok "gh authenticated as $(gh api user --jq .login)"

# Verify we're in the project root (look for site/index.html as a tell)
if [[ ! -f "site/index.html" ]]; then
  err "site/index.html not found. Run this script from the project root."
  err "Current dir: $(pwd)"
  exit 1
fi
ok "in project root: $(pwd)"

# Check the repo doesn't already exist on GitHub
if gh repo view "${REPO_OWNER}/${REPO_NAME}" >/dev/null 2>&1; then
  err "Repo ${REPO_OWNER}/${REPO_NAME} already exists on GitHub."
  err "If you want to start over, delete it first:"
  err "  gh repo delete ${REPO_OWNER}/${REPO_NAME} --yes"
  exit 1
fi
ok "repo ${REPO_OWNER}/${REPO_NAME} is available"

# ---- 2. Clean partial state ----
step "2/6  Clean partial state"
if [[ -d ".git" ]]; then
  warn "found existing .git — removing for a clean start"
  rm -rf .git
fi
ok "ready for git init"

# ---- 3. Decide URL style ----
step "3/6  GitHub Pages URL style"
echo "GitHub Pages can serve from / or /docs (no other folders)."
echo "Your site is in /site, so options are:"
echo "  A) keep /site  → URL: https://${REPO_OWNER}.github.io/${REPO_NAME}/site/"
echo "  B) rename to /docs (clean URL) → https://${REPO_OWNER}.github.io/${REPO_NAME}/"
ask "Rename site/ to docs/ for the clean URL? [Y/n]"
case "${REPLY:-Y}" in
  [Nn]*)
    PAGES_PATH="/"
    SITE_FOLDER="site"
    ok "keeping site/ — URL will end in /site/"
    ;;
  *)
    if [[ -d "site" && ! -d "docs" ]]; then
      mv site docs
      ok "renamed site/ → docs/"
    elif [[ -d "docs" ]]; then
      warn "docs/ already exists; assuming you've renamed it before"
    fi
    # Update README references that still say "site/" (best effort)
    if [[ -f "README.md" ]]; then
      sed -i.bak 's|site/|docs/|g; s|`site`|`docs`|g; s|/site/|/|g' README.md && rm -f README.md.bak
    fi
    PAGES_PATH="/docs"
    SITE_FOLDER="docs"
    ;;
esac

# ---- 4. Init repo + commit ----
step "4/6  Initialize repo and commit"
git init -b main >/dev/null
git config user.name "${GIT_USER_NAME}"
git config user.email "${GIT_USER_EMAIL}"
ok "git init'd as branch 'main'"

git add -A
COMMIT_FILE_COUNT=$(git diff --cached --name-only | wc -l | tr -d ' ')
echo "  staged ${COMMIT_FILE_COUNT} files"

git commit -m "${COMMIT_MSG}" >/dev/null
ok "first commit created"

# ---- 5. Confirm before going public ----
step "5/6  Push to GitHub"
echo "About to create PUBLIC repo: ${REPO_OWNER}/${REPO_NAME}"
echo "Files will be visible to anyone on the internet."
echo "Excluded by .gitignore:"
echo "  - Local 1A.pdf  (contract w/ cedulas)"
echo "  - images/original/  (5-6 MB raw photos)"
echo "  - plans/preview-*.png, redesign-*.png  (screenshots)"
ask "Continue and create public repo? [y/N]"
if [[ ! "${REPLY:-N}" =~ ^[Yy] ]]; then
  err "aborted by user"
  exit 1
fi

gh repo create "${REPO_OWNER}/${REPO_NAME}" \
  --public \
  --description "${REPO_DESC}" \
  --source=. \
  --remote=origin \
  --push
ok "repo created and code pushed"

REPO_URL="https://github.com/${REPO_OWNER}/${REPO_NAME}"

# ---- 6. Activate GitHub Pages ----
step "6/6  Activate GitHub Pages"
echo "Enabling Pages from branch=main path=${PAGES_PATH}..."
if gh api -X POST "repos/${REPO_OWNER}/${REPO_NAME}/pages" \
     -f "source[branch]=main" \
     -f "source[path]=${PAGES_PATH}" \
     >/dev/null 2>&1; then
  ok "Pages enabled"
else
  warn "couldn't enable Pages automatically (token may lack 'pages' scope)"
  echo "  Activate manually: ${REPO_URL}/settings/pages"
  echo "  Source: 'Deploy from a branch' · Branch: main · Folder: ${PAGES_PATH}"
fi

if [[ "${PAGES_PATH}" == "/docs" ]]; then
  LIVE_URL="https://${REPO_OWNER}.github.io/${REPO_NAME}/"
else
  LIVE_URL="https://${REPO_OWNER}.github.io/${REPO_NAME}/${SITE_FOLDER}/"
fi

# ---- summary ----
echo
b "Done."
echo "  Repo:    ${REPO_URL}"
echo "  Pages:   ${REPO_URL}/settings/pages"
echo "  Live:    ${LIVE_URL}"
echo "  (Pages can take 1-3 minutes for the first build.)"
echo
echo "Open repo:    gh repo view --web"
echo "Tail build:   gh run watch  # if Pages uses Actions"
