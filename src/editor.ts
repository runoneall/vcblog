/// <reference lib="dom" />
import { css } from "@codemirror/lang-css";
import { javascript, scopeCompletionSource } from "@codemirror/lang-javascript";
import { markdown } from "@codemirror/lang-markdown";
import { Compartment, EditorState } from "@codemirror/state";
import { githubDark } from "@fsegurai/codemirror-theme-github-dark";
import { githubLight } from "@fsegurai/codemirror-theme-github-light";
import { EditorView, basicSetup } from "codemirror";

const editors: EditorView[] = [];

const theme_compartment = new Compartment();
const theme_extension = () =>
  window.matchMedia("(prefers-color-scheme: dark)").matches
    ? githubDark
    : githubLight;

const language_extension = (lang?: string) => {
  switch (lang) {
    case "markdown":
      return markdown();

    case "css":
      return css();

    case "javascript":
      return [
        javascript(),
        javascript().language.data.of({
          autocomplete: scopeCompletionSource(window),
        }),
      ];

    default:
      return [];
  }
};

document
  .querySelectorAll<HTMLTextAreaElement>("textarea[data-editor]")
  .forEach((editor) => {
    if (editor.dataset.mounted) return;
    editor.dataset.mounted = "true";

    const mount = document.createElement("div");
    editor.insertAdjacentElement("afterend", mount);

    editors.push(
      new EditorView({
        parent: mount,

        state: EditorState.create({
          doc: editor.value,
          extensions: [
            basicSetup,

            EditorView.lineWrapping,
            EditorView.theme({
              ".cm-lineWrapping": {
                wordBreak: "break-all",
              },
            }),

            theme_compartment.of(theme_extension()),
            language_extension(editor.dataset.language),

            EditorView.updateListener.of((update) => {
              if (update.docChanged) editor.value = update.state.doc.toString();
            }),
          ],
        }),
      }),
    );
  });

window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", () => {
    editors.forEach((editor) => {
      editor.dispatch({
        effects: theme_compartment.reconfigure(theme_extension()),
      });
    });
  });
