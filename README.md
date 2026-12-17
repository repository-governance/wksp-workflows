# wksp-workflows
Reusable GitHub Actions workflows for repository-governance SBB repositories

## Design

This public repository contains reusable workflow definitions and their non-secret
support code. SBB repositories keep only small caller workflows; credentials and
privileged repository mutations remain in the private `wksp-api` repository.

Workflows are called with `workflow_call`. Callers must explicitly grant only the
permissions required by the selected workflow. Keep job IDs stable when those jobs
produce required status checks.

## Current scaffold

- `.github/workflows/validate-archimate.yml`: central model-validation workflow.
- `validators/archimate/`: pinned validator package and tests.

The validator accepts a caller-relative model path, defaulting to
`source/design.archimate`. Reusable workflows are versioned centrally; callers
should use a reviewed release ref rather than copying workflow implementation.
