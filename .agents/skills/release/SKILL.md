---
name: release
description: >-
  Create and publish Hongdown patch releases from maintenance branches and
  major or minor releases from main. Use when compiling Sacho fragments,
  tagging a release, bumping the next version, or merging a release forward.
---

Release Hongdown
================

Patch releases come from `X.Y-maintenance`.  Major and minor releases come
from `main`, with a patch version of zero.  Tags use the bare version
(e.g., `1.2.3`) and the tag message `Hongdown 1.2.3`.


Prepare the release
-------------------

1.  Check out the release branch and update it. Verify the push remote with
    `git remote -v` and use its name in the commands below.

2.  Run `mise install`.  If this clone needs the Sacho merge drivers, run
    `mise exec -- sacho init --no-interactive --integration-executable sacho`.

3.  Confirm that *changes.d/next* matches the version in *Cargo.toml*.
    Review the release notes and run the tests and quality checks.

    ~~~~ bash
    mise exec -- sacho preview
    mise run test
    mise run check
    ~~~~

4.  Compile the release and review the resulting GitHub release body. The
    commands below use `1.2.3` as the release version.

    ~~~~ bash
    mise exec -- sacho release
    mise exec -- sacho show 1.2.3 --skip-heading --no-word-wrap
    ~~~~

    For an intentional release without changelog entries, use
    `sacho release --allow-empty` after confirming the empty release is
    intended.

5.  Commit the dated changelog, consumed fragments, and removed next-version
    file together.  Tag that commit.  Follow *AI\_POLICY.md* for commit
    trailers.

    ~~~~ bash
    git add -- CHANGES.md changes.d
    git commit -m "Release 1.2.3"
    git tag -m "Hongdown 1.2.3" 1.2.3
    ~~~~


Start the next version
----------------------

On the release branch, use `mise run bump-version <version>` to open the
next development cycle.  Use the next patch version for a maintenance branch
(e.g., `1.2.4`) or the next planned minor or major version for `main`.
The task updates *Cargo.toml*, *Cargo.lock*, *changes.d/next*, and *CHANGES.md*.
Commit the version bump with `[ci skip]` in the commit body and push both the
tag and the branch.

~~~~ bash
git push origin 1.2.3 1.2-maintenance
~~~~

After a major or minor release, also create the new maintenance branch from
the release tag.  Follow the same version-bump steps on that branch for its
first patch version.

~~~~ bash
git switch -c 1.3-maintenance 1.3.0
mise run bump-version 1.3.1
~~~~

Commit the version bump and push `1.3-maintenance`.


Merge patch releases forward
----------------------------

Merge the release tag into the next newer maintenance branch. Resolve any
conflicts while retaining the receiving branch's Cargo version, fragments,
and *changes.d/next*. Keep the incoming dated release section in *CHANGES.md*.

Use `sacho carry` to include the patch entries in the receiving maintenance
branch's next release. Check for an existing `carried-from-<version>.md`
fragment first, since running `carry` again replaces that fragment. Review
the merged changelog and fragments before completing the merge.

~~~~ bash
mise exec -- sacho carry 1.2.3
mise exec -- sacho sync
mise exec -- sacho fmt
mise exec -- sacho preview
mise run check
mise run test
~~~~

Cut a patch release on that branch and continue the cascade.  On `main`,
merge the last release tag and keep its dated section alongside the existing
fragments for the upcoming major or minor release.  Run `sacho sync`,
`mise run check`, and `mise run test` before completing the merge and pushing.

If a receiving branch predates Sacho, follow that branch's release instructions
and reconcile its changelog during the merge.
