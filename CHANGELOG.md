# Decision log

## 2026-12-15 - Syncing task branches with the upstream repository

- **Did:** Updated the parent repository copy and synchronized the `main` and `routing` branches after the parent repository was changed.
- **Options considered:** Updating task branches directly from `upstream`, or first updating `main` and then merging it into task branches.
- **Decision & justification:** Before starting the third and subsequent tasks, create or switch to the task branch explicitly and synchronize it with the corresponding branch from `upstream`.
- **Concepts explained:** Use `git switch --track origin/<branch-name>` when the local task branch does not exist yet. Use `git fetch upstream` to update upstream references. Use `git merge upstream/<branch-name> --allow-unrelated-histories` if the template and the repository have unrelated histories. Use `git push --force-with-lease origin <branch-name>` only when the remote task branch must be fully replaced, and never use a force push without checking the current repository state.
- **TODO:** Apply this synchronization process before starting the third and subsequent tasks.
