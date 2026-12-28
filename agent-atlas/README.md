# Agent Atlas

Download [agent-atlas.html](https://raw.githubusercontent.com/zwong83/skill-library/main/agent-atlas/agent-atlas.html) and open it in a browser. The single file works offline. Only links to GitHub need a network connection.

If you have the repository locally, you can also open [index.html](index.html) directly. Choose **Overview** to follow the delivery sequence or press **/** to search for an agent, skill or topic. Select a node to see its connections, workflow, inputs and outputs.

## Updating the atlas

From the repository root, use Python 3.10 or later to rebuild and verify both the catalog and the offline edition.

```sh
python agent-atlas/build_atlas.py
python agent-atlas/build_atlas.py --check
```

The generator reads the repository’s manifests and Codex adapters. Update `ROLES` for direct and conditional skill assignments, and `GUIDES` for workflows without inline numbered steps. Update the stage, delegation and handoff rules in `atlas.js` when workflow ownership changes. The original agent and skill instructions govern execution.
