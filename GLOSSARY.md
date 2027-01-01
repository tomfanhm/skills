# Skills Repository

Canonical vocabulary for authoring, organizing, and distributing reusable agent skills in this repository.

## Language

**Skill**:
A self-contained capability package stored in its own directory under `skills/` with a `SKILL.md` entry point.
_Avoid_: Plugin, prompt, macro, template

**Entry Point**:
The `SKILL.md` file at the root of a **Skill** directory, containing YAML frontmatter and top-level instructions.
_Avoid_: Manifest, config, README

**Trigger**:
A distinct user intent or task condition described in a **Skill**'s frontmatter `description` that causes an agent to load the **Skill**.
_Avoid_: Keyword, hook, matcher

**Reference**:
Supplemental documentation inside a **Skill**'s `references/` directory, loaded on demand via a pointer from the **Entry Point**.
_Avoid_: Attachment, extra doc, appendix

**Invocation Mode**:
Whether a **Skill** can be loaded autonomously by the model (**Model-Invoked**) or only explicitly by the user (**User-Invoked**).
_Avoid_: Activation mode, visibility

**Model-Invoked**:
An **Invocation Mode** where the agent sees the **Skill**'s `description` in context and may load the **Entry Point** automatically when a **Trigger** matches.
_Avoid_: Auto-skill, passive skill

**User-Invoked**:
An **Invocation Mode** (`disable-model-invocation: true`) where only the user can invoke the **Skill** directly, keeping its `description` out of default agent context.
_Avoid_: Manual skill, hidden skill

**Catalog**:
The **Available Skills** table in the root `README.md` that indexes every published **Skill** in this repository.
_Avoid_: Registry, index, directory
