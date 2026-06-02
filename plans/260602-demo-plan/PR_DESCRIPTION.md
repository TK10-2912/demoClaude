Title: feat(example): add hello endpoint skeleton and demo plan

Summary:
- Adds a minimal example HTTP endpoint at `example/hello/index.js` returning `{ hello: "world" }`.
- Adds a simple unit test at `example/hello/test.js`.
- Adds a demo plan at `plans/260602-demo-plan/plan.md` describing the `/ck:plan` → `/ck:cook` handoff.
- Adds local safe hook config and .env example under `.claude/` to demonstrate notifications setup without exposing secrets.

Files changed:
- .claude/.env (example, commented)
- .claude/settings.local.json (enable notify hook locally)
- plans/260602-demo-plan/plan.md (demo plan)
- example/hello/index.js (server handler)
- example/hello/test.js (unit test)

How to create the branch and PR (run locally):

```powershell
# create a branch and commit only the demo files
git checkout -b demo/hello-endpoint
git add .claude/.env .claude/settings.local.json plans/260602-demo-plan/plan.md example/hello/index.js example/hello/test.js
git commit -m "feat(example): add hello endpoint skeleton, demo plan, and local hook config"

# push branch to origin (if remote exists)
git push -u origin demo/hello-endpoint

# create a PR via GitHub CLI (optional)
gh pr create --title "feat(example): add hello endpoint skeleton" --body-file plans/260602-demo-plan/PR_DESCRIPTION.md --base main --head demo/hello-endpoint --draft
```

Notes:
- The repository as downloaded may not be a Git checkout (no `.git` present). If so, initialize Git and add the remote before pushing:

```powershell
git init
git remote add origin <your-remote-url>
```

Replace `<your-remote-url>` with your GitHub repo URL.
