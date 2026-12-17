"""The TypeScript release workflow's npm publish and the package's publishable metadata (#238).

R-WEB-007.C7: after the GitHub release, a job in the environment `npm` with `id-token: write` publishes the
archive with `npm publish --provenance` through npm trusted publishing, with no npm token, and skips a
version the registry already has. F-17.C8 and ADR-23.D2: the package is publishable as `mockitdown`, and
npm's provenance needs its `repository` to name this GitHub repository.
"""

import json
import re
import unittest

from tests.helpers import ROOT

try:
    import yaml  # PyYAML comes with pymdown-extensions, the `markdown` extra
except ImportError:  # pragma: no cover
    yaml = None

REPO = ROOT.parent
WORKFLOW = REPO / ".github" / "workflows" / "release-ts.yml"
PACKAGE = REPO / "typescript" / "package.json"


def _version(text: str) -> tuple[int, ...]:
    return tuple(int(n) for n in re.findall(r"\d+", text)[:3])


@unittest.skipUnless(yaml, "PyYAML is not installed")
class ReleaseTsPublishJob(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.text = WORKFLOW.read_text(encoding="utf-8")
        cls.flow = yaml.safe_load(cls.text)
        cls.jobs = cls.flow["jobs"]
        cls.publish = cls.jobs["publish"]
        cls.script = "\n".join(s.get("run", "") for s in cls.publish["steps"])

    def test_the_publish_job_follows_the_github_release(self):  # R-WEB-007.C7
        self.assertEqual(self.publish["needs"], "release")
        release_runs = "\n".join(s.get("run", "") for s in self.jobs["release"]["steps"])
        self.assertIn("gh release create", release_runs)
        self.assertNotIn("npm publish", release_runs)

    def test_environment_npm_and_id_token_write_on_a_github_hosted_runner(self):  # R-WEB-007.C7, ADR-23.D2
        env = self.publish["environment"]
        self.assertEqual(env["name"] if isinstance(env, dict) else env, "npm")
        self.assertEqual(self.publish["permissions"], {"id-token": "write", "contents": "read"})
        self.assertEqual(self.publish["runs-on"], "ubuntu-latest")

    def test_no_npm_token_anywhere(self):  # R-WEB-007.C7, ADR-23.O3
        self.assertNotRegex(self.text, r"NPM_TOKEN|NODE_AUTH_TOKEN|_authToken|registry-url")
        secrets = set(re.findall(r"secrets\.([A-Za-z_]+)", self.text))
        self.assertEqual(secrets, {"GITHUB_TOKEN"})
        self.assertNotRegex(self.text, r"\bvars\.")

    def test_node_22_14_and_npm_11_5_1_or_later(self):  # R-WEB-007.C7
        setup = [s for s in self.publish["steps"] if str(s.get("uses", "")).startswith("actions/setup-node@")]
        self.assertEqual(len(setup), 1)
        node = str(setup[0]["with"]["node-version"])
        self.assertRegex(node, r"^\d+\.\d+\.\d+$", "a pinned Node version")
        self.assertGreaterEqual(_version(node), (22, 14, 0))
        self.assertIn("npm install -g npm@11", self.script)

    def test_publishes_the_release_archive_with_provenance(self):  # R-WEB-007.C7
        self.assertRegex(self.script, r'npm publish "\./mockitdown-\$v\.tgz" --provenance --access public')
        uploads = [s for s in self.jobs["release"]["steps"] if str(s.get("uses", "")).startswith("actions/upload-artifact@")]
        downloads = [s for s in self.publish["steps"] if str(s.get("uses", "")).startswith("actions/download-artifact@")]
        self.assertEqual(len(uploads), 1)
        self.assertEqual(len(downloads), 1)
        self.assertEqual(uploads[0]["with"]["name"], downloads[0]["with"]["name"])
        self.assertIn("mockitdown-${{ env.VERSION }}.tgz", uploads[0]["with"]["path"])

    def test_a_version_already_on_the_registry_is_skipped_with_a_notice(self):  # R-WEB-007.C7, ADR-23.C3
        check = self.script.index('npm view "mockitdown@$v" version')
        notice = self.script.index("::notice::", check)
        skip = self.script.index("exit 0", notice)
        self.assertLess(skip, self.script.index("npm publish"))

    def test_the_release_notes_give_both_install_commands(self):  # R-WEB-007.C8
        notes = "\n".join(s.get("run", "") for s in self.jobs["release"]["steps"] if "gh release create" in s.get("run", ""))
        self.assertIn('npm install mockitdown@${VERSION}', notes)
        self.assertIn("npm install https://github.com/${GITHUB_REPOSITORY}/releases/download/${GITHUB_REF_NAME}/mockitdown-${VERSION}.tgz", notes)


class PublishablePackage(unittest.TestCase):
    def setUp(self):
        self.pkg = json.loads(PACKAGE.read_text(encoding="utf-8"))

    def test_named_mockitdown_and_not_private(self):  # F-17.C8
        self.assertEqual(self.pkg["name"], "mockitdown")
        self.assertNotIn("private", self.pkg)
        self.assertEqual(self.pkg.get("publishConfig", {}).get("access", "public"), "public")

    def test_the_repository_names_this_github_repository(self):  # npm provenance checks it against the workflow's repository
        repo = self.pkg["repository"]
        self.assertEqual(repo["type"], "git")
        self.assertRegex(repo["url"], r"^(git\+)?https://github\.com/bbogovich/mockitdown(\.git)?$")
        self.assertEqual(repo["directory"], "typescript")


if __name__ == "__main__":
    unittest.main()
