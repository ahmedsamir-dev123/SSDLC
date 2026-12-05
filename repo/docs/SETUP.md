# Setup (about 15 minutes)
1. github.com > New repository `ssdlc-factory`, Public, then upload all files from this folder (Add file > Upload files; keep .github folder).
2. Settings > Pages > Source: GitHub Actions.
3. Settings > Environments > New `production` > Required reviewers: add yourself. (HUMAN GATE)
4. Settings > Rules > Rulesets > New branch ruleset, target `main`: Require a pull request, Require status checks (test, secret-scan), Block force pushes. (PROTECTED BRANCH)
5. Settings > Actions > General > Workflow permissions: Read repository contents only. (LEAST PRIVILEGE)
6. Settings > Secrets and variables: keep empty. No tokens in code. (SECRETS HANDLING)
7. Settings > Code security: turn on Dependabot alerts, secret scanning, push protection. (PINNED/UPDATED DEPENDENCIES)
8. Edit .github/CODEOWNERS: put your GitHub username.
9. Create issue from the Ticket template, e.g. "Add a first post to the site". Assign it to Copilot (Assignees > Copilot). It opens a PR.
10. Audit log: Settings > Audit log (orgs) or Actions run summaries + PR timeline + Deployments tab for a personal repo.
