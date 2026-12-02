#!/usr/bin/env bash
# Push gate checks that look at what changed since <base>. Run by CI and by .githooks/pre-push.
#   scripts/quality-checks.sh <secrets|format|commits|tests-hint|all> [base-ref]   (default base: origin/main)
#   scripts/quality-checks.sh commit-msg <message-file>                            (from .githooks/commit-msg)
set -euo pipefail

# --- repo-specific ---------------------------------------------------------------------------
FORMAT_GLOBS=('src/*.ts' 'test/*.ts')                      # files Prettier must accept once touched
LOGIC_GLOBS=('src/*.ts' ':!src/*.spec.ts' ':!src/scripts/*') # changed logic → expect a changed test
TEST_GLOBS=('src/*.spec.ts' 'test/*.ts')
# ---------------------------------------------------------------------------------------------

COMMIT_RE='^((feat|fix|chore|docs|refactor|test|perf|build|ci|style|revert|deploy)(\([a-z0-9._/-]+\))?!?: .+|Revert ".+"|Merge .+|(fixup|squash)! .+)$'
COMMIT_HELP="Commit messages must look like 'fix: …' or 'feat(bookings): …' (types: feat fix chore docs refactor test perf build ci style revert deploy)."

CHECK=${1:?usage: quality-checks.sh <secrets|format|commits|tests-hint|all> [base-ref]}
if [[ $CHECK == commit-msg ]]; then
  subject=$(grep -v '^#' "${2:?message file}" | head -1)
  [[ $subject =~ $COMMIT_RE ]] && exit 0
  echo "✗ $COMMIT_HELP"; echo "  got: $subject"; exit 1
fi
BASE=$(git merge-base "${2:-origin/main}" HEAD)
FAIL=0

fail() { if [[ -n ${GITHUB_ACTIONS:-} ]]; then echo "::error::$*"; else echo "✗ $*"; fi; FAIL=1; }
warn() { if [[ -n ${GITHUB_ACTIONS:-} ]]; then echo "::warning::$*"; else echo "! $*"; fi; }
changed() { git diff --name-only --diff-filter=ACMR "$BASE" HEAD -- "$@"; }

check_secrets() {
  local files hits
  files=$(changed | grep -E '(^|/)\.env(\.[^/]*)?$|\.(pem|key|p12|pfx)$|(^|/)id_(rsa|ed25519|ecdsa)$' \
    | grep -vE '\.example$|(^|/)env\.[a-z.]*\.example$' || true)
  [[ -z $files ]] || fail "Secret-looking files added (keep them out of git, add to .gitignore):"$'\n'"$files"

  # Added lines only. Put "allow-secret" on a line to accept a known false positive.
  hits=$(git diff -U0 "$BASE" HEAD -- . ':!package-lock.json' ':!eslint-suppressions.json' ':!graphify-out' \
    | grep -E '^\+' | grep -vE '^\+\+\+' | grep -v 'allow-secret' \
    | grep -E -- '-----BEGIN [A-Z ]*PRIVATE KEY-----|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{40,}|(sk|rk|rzp)_live_[A-Za-z0-9]{10,}|xox[abprs]-[A-Za-z0-9-]{10,}|mongodb(\+srv)?://[^:/@ "]+:[^@ "]+@|(AccountKey|accesskey)=[A-Za-z0-9+/=]{20,}|AIza[0-9A-Za-z_-]{35}' \
    | cut -c1-120 || true)
  [[ -z $hits ]] || fail "Possible secrets in added lines (move them to .env / server env):"$'\n'"$hits"
}

check_format() {
  local files
  files=$(changed "${FORMAT_GLOBS[@]}" || true)
  [[ -z $files ]] && return 0
  # shellcheck disable=SC2086
  npx --no-install prettier --check $files || fail "Run: npx prettier --write <files above>"
}

check_commits() {
  local sha subject bad=''
  while read -r sha subject; do
    [[ $subject =~ $COMMIT_RE ]] || bad+="$sha $subject"$'\n'
  done < <(git log --no-merges --format='%h %s' "$BASE"..HEAD)
  [[ -z $bad ]] || fail "$COMMIT_HELP Reword these (git rebase -i):"$'\n'"$bad"
}

check_tests_hint() {   # advisory only, never fails the push
  local logic tests
  logic=$(changed "${LOGIC_GLOBS[@]}" || true)
  tests=$(changed "${TEST_GLOBS[@]}" || true)
  if [[ -n $logic && -z $tests ]]; then
    warn "Logic changed but no test changed — add or update a test if behaviour changed:"$'\n'"$logic"
  fi
}

case $CHECK in
  secrets) check_secrets ;;
  format) check_format ;;
  commits) check_commits ;;
  tests-hint) check_tests_hint ;;
  all) check_secrets; check_format; check_commits; check_tests_hint ;;
  *) echo "unknown check: $CHECK"; exit 2 ;;
esac
exit $FAIL
