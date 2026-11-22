```JSON
{
  "workbench.colorCustomizations": {
    "editor.background": "#212121",
    "editor.foreground": "#9e9a93",
    "editorGutter.background": "#212121",
    "editorLineNumber.foreground": "#5c5c5c",
    "editorLineNumber.activeForeground": "#9e9a93"
  },
  "editor.semanticTokenColorCustomizations": {
    "enabled": true,
    "rules": {
      "comment": "#f0f0f0",
      "function": "#f5c542",
      "string": "#c4af7b",
      "variable": "#7da8a0",
      "variable.defaultLibrary": "#c094b8",
      "variable.readonly": "#c094b8",
      "parameter": "#d49b72",
      "property": "#d49b72"
    }
  },
  "editor.tokenColorCustomizations": {
    "textMateRules": [
      {
        "scope": ["comment", "punctuation.definition.comment"],
        "settings": { "foreground": "#f0f0f0" }
      },
      {
        "scope": ["entity.name.function", "support.function"],
        "settings": { "foreground": "#f5c542" }
      },
      {
        "scope": ["string.quoted.double", "string.quoted.double punctuation.definition.string"],
        "settings": { "foreground": "#c4af7b" }
      },
      {
        "scope": ["string.quoted.single"],
        "settings": { "foreground": "#a6b384" }
      },
      {
        "scope": ["variable.language"],
        "settings": { "foreground": "#c094b8" }
      },
      {
        "scope": ["variable", "variable.other"],
        "settings": { "foreground": "#7da8a0" }
      },
      {
        "scope": ["entity.other.attribute-name", "variable.parameter", "variable.other.member"],
        "settings": { "foreground": "#d49b72" }
      },
      {
        "scope": ["keyword", "storage.type", "keyword.operator"],
        "settings": { "foreground": "#b06373" }
      },
      {
        "scope": ["string.unquoted", "constant.other", "support.constant"],
        "settings": { "foreground": "#9e9a93" }
      }
    ]
  }
}

```

![[Pasted image 20261122214626.png]]