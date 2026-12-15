# Source and validation

This directory vendors the locally installed UI/UX Pro Max skill, based on [Next Level Builder's UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill). The upstream MIT notice is retained in [LICENSE](../LICENSE). The installed snapshot did not record an upstream commit, so this distribution does not claim an exact upstream revision.

Local additions cover screenshot-guided refinements, consistent layout and component-family geometry, and rendered-app verification. Command examples resolve from the installed skill directory rather than depending on a particular plugin layout. Existing search data and runtime behavior are retained.

The snapshot includes the five runtime/validation Python scripts, searchable data, references, and standalone runtime/data tests. Four upstream packaging/catalog-maintenance test modules require repository-wide tools absent from the installed skill and are not included: `test_catalog_refresh.py`, `test_catalog_summary_line_endings.py`, `test_relevance_evaluator.py`, and `test_skill_script_paths.py`.

From this skill directory, validate the bundled data and run the standalone tests with Python 3:

```text
python scripts/validate_data.py
python -m unittest discover -s scripts/tests
python scripts/search.py "dense enterprise dashboard" --domain style -n 2
```

This skill's MIT notice applies to its upstream material; it does not assign a license to the rest of the repository. Font catalog licensing metadata is retained in `data/google-font-licenses.json`.
