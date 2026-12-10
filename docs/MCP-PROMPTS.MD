## MCP Setup 

#### Harness: Grok Cli | Grok 4.7 | auto-review mode

#### Prompt 1:  MCP Setup
```
Lets intergrate the Storyblok MCP Server; Following guidance avaiable here https://www.storyblok.com/docs/tooling/mcp-server/setup.md; follow the setup instructions for this client.

Ensure that the client is authenticated and tools can be called.

Do not create any content models, components or page structures for this specific task
```


#### Prompt 2: Content Model Setup - V1
```
TASK: CREATE THE STORYBLOK CONTENT MODEL

Use the Storyblok MCP to create the content model below.

This is content modelling in Storyblok only. Do not create, edit or write any components in the codebase.

BUILD ORDER
Create the blocks in this order, so nested blocks exist before they are referenced:

1. persona (content type)
2. persona_profile (nestable block)
3. hero (nestable block)
4. home (content type)


1. PERSONA (persona) - content type
Fields:
- title: text, required
- image: image asset, required
- body: richtext, required

Create a "Personas" folder to hold all Persona stories. The folder will not have a root page.

2. PERSONA PROFILE (persona_profile) - nestable block

Only used nested inside other blocks and not directly on a page.
Fields:
- header: text, required
- description: text, required
- image: image, required
- cta: link, required. Links to the corresponding persona story only. 

3. HERO (hero) - nestable block
Fields:
- hero_text: text, required, maximum 100 characters
- image: image asset, required
- persona_profiles: blocks, optional. Only allow persona_profile blocks. Can be empty to start.

4. HOME (home) - content type

Fields:
- body: blocks, optional. Only allow hero blocks.

VALIDATION

When finished, retrieve the blocks from the Storyblok block library and confirm;
- All  blocks exist with the correct type (content type or nestable)
- Every field has the correct type and required setting as described
- hero_text has a 100-character limit
- persona_profiles only accepts persona_profile blocks and can be empty
- The Personas folder exists and has no root page

Report the results, including anything that could not be created or does not match this spec.

```