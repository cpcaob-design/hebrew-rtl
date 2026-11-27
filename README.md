# hebrew-rtl

A Claude Code mod that displays Hebrew text right-to-left in the conversation, in the Claude desktop app (Code tab) and the mobile app.

Without it, a Hebrew line that opens with an English word, a file name, inline code or a number is laid out left-to-right, and its words come out in the wrong order. The mod adds an invisible RIGHT-TO-LEFT MARK (U+200F) at the start of every mostly-Hebrew line of Claude's replies and of your own messages, after any markdown prefix (list marker, heading, quote), and in each Hebrew table cell. Code blocks and English lines are left untouched. The change is display-only: what is sent to the model is not modified.

**Limit:** the prompt box (where you type) keeps the app's own behaviour; mods cannot change it.

## Install

At the prompt of a terminal session:

```
/plugin install hebrew-rtl --marketplace cpcaob-design/hebrew-rtl
```

From a shell:

```
claude plugin install hebrew-rtl --marketplace cpcaob-design/hebrew-rtl
```

Answer `y` to add the marketplace, then pick the user scope. In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `cpcaob-design/hebrew-rtl`, then **Add plugin**.

---

## עברית

מוד ל־Claude Code שמציג טקסט בעברית מימין לשמאל בשיחה, באפליקציית Claude לשולחן העבודה (לשונית Code) ובאפליקציה לטלפון. שורה בעברית שמתחילה במילה באנגלית, בשם קובץ או במספר מוצגת סוף סוף בסדר הנכון. קטעי קוד ושורות באנגלית לא משתנים. ההתקנה בשורה אחת (למעלה).

License: MIT
