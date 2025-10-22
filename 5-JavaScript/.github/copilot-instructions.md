# Copilot Instructions for This Codebase

## Overview
This workspace contains a collection of standalone HTML files demonstrating basic JavaScript concepts. Each file is self-contained and does not rely on external dependencies, build tools, or frameworks.

## Architecture & Structure
- All files are located in the root directory and named according to their lesson or concept (e.g., `J1-FirstProgram.html`, `J5-Addition.html`).
- Each file typically includes inline JavaScript within `<script>` tags and basic HTML structure.
- There are no shared modules, components, or cross-file dependencies.

## Developer Workflows
- **No build or test process:** Files are intended to be opened directly in a web browser for immediate feedback.
- **Debugging:** Use browser developer tools (F12) to inspect console output, debug JavaScript, and view DOM changes.
- **Editing:** Make changes directly in the HTML files. Save and refresh the browser to see updates.

## Project-Specific Patterns
- JavaScript is written inline within `<script>` tags in each HTML file.
- Some files use event attributes (e.g., `onload`, `onclick`) directly in HTML elements to trigger JavaScript functions.
- File naming convention follows `J[number]-[concept].html` for easy identification of topics.

## Examples
- `J16-Function3-onload.html`: Demonstrates using the `onload` attribute to trigger a function when the page loads.
- `J5-Addition.html`: Shows basic arithmetic operations in JavaScript.
- `J13-getElementById.html`: Illustrates DOM manipulation using `getElementById`.

## Integration Points
- No external libraries or APIs are used.
- No package managers or configuration files are present.

## How to Extend
- To add a new example, create a new HTML file following the naming convention and include your JavaScript in a `<script>` tag.
- Keep each file self-contained for clarity and ease of use.

## Key Files
- All HTML files in the root directory are equally important and demonstrate different JavaScript concepts.

---

For questions or improvements, clarify which concept or file you are working on. This will help tailor instructions or code changes to your needs.
