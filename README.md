# ✨ Emmaverse: how to update your website

Your website: **https://emmajuniverse.github.io/emmaverse/**

There are two copies of your website:

- **The practice copy** is on your computer. Only you can see it.
- **The real website** is on the internet. Anyone can see it.

You change the practice copy, check it, and then send it to the real website.

---

## Add a new game

The example below uses a game called **Cat Chase**. Use your own game's name instead.

### Step 1: Get the latest copy

1. Open **GitHub Desktop**.
2. At the top, check that **Current repository** says **emmaverse**.
3. Click **Fetch origin**. If the button changes to **Pull origin**, click it too.

### Step 2: Get your game out of Scratch

Scratch can't give you a web page by itself. You first get your game from Scratch (this step), then a free tool called **TurboWarp Packager** turns it into an HTML file (step 3).

Pick **one** of these ways.

**Way A: save a file (works for any of your games)**

1. Go to https://scratch.mit.edu and sign in.
2. Click your username at the top right, then **My Stuff**.
3. Find your game and click **See inside**.
4. In the menu at the top, click **File → Save to your computer**.
5. You now have a file ending in `.sb3`, probably in your **Downloads** folder.

If you use the Scratch app instead of the website, open your game and do step 4.

**Way B: copy the link (only for games you have shared)**

1. Open your game's page on Scratch.
2. Copy the address at the top of the browser. It looks like `https://scratch.mit.edu/projects/1083921048/`.

With Way B, you get the version that is on Scratch now, so save your latest changes in Scratch first.

### Step 3: Package it into an HTML file

1. Go to https://packager.turbowarp.org
2. Under **Select Project**, do the one that matches step 2:
   - **Way A:** click **File**, then choose your `.sb3` file.
   - **Way B:** click **Scratch Project ID or URL**, delete what is in the box, and paste your link.
3. Click **Load Project** and wait. A big game can take a little while.
4. Scroll down to **Environment** and check that **Plain HTML (standalone, works anywhere)** is selected. You can leave all the other settings alone.
5. Click **Package** and wait.
6. The file should start downloading. If it doesn't, click the **Download** link under the Package button.
7. If a box asks where to save it, choose **Downloads**.

You now have a file named after your game, like `Potion Shop.html`. Double-click it to check that it opens and plays: click the green flag.

Only package games that are yours. If your game uses other people's art, music or code, give them credit in your game.

### Step 4: Put it in your website

1. In GitHub Desktop, click the **Repository** menu, then **Show in Finder**.
2. Open the **projects** folder.
3. Make a new folder (**File → New Folder**). This is your game's **folder name**:
   - use small letters
   - use `-` instead of spaces
   - for example: `cat-chase`
4. Drag the `.html` file from **Downloads** into your new folder.
5. Rename it to `index.html`: click the file once, press **Return**, type the new name, press **Return** again. (If you couldn't see `.html` on the end of the old name, just type `index`.)

### Step 5: Add it to the list

1. Go back to the main **emmaverse** folder.
2. Right-click **projects.js** and choose **Open With → TextEdit**.
3. In TextEdit, click **Edit → Substitutions** and make sure **Smart Quotes** is **not** ticked. (Curly quotes “ ” break the website. You need straight ones " ".)
4. Find the line `const PROJECTS = [`. Add your game on the line **just below it**:

```js
  { id: "cat-chase", title: "Cat Chase", emoji: "🐱", description: "Catch the mouse!" },
```

5. Save with **Command + S**.

What the parts mean:

| Part | What to type |
|---|---|
| `id` | Your folder name. It must match **exactly**. |
| `title` | The name people see |
| `emoji` | The picture on the card (press **Control + Command + Space** to pick one) |
| `description` | A short sentence about your game |

Keep all the `"` marks, the commas, and the `{ }` brackets. With two games it looks like this (newest at the top):

```js
const PROJECTS = [
  { id: "space-hop", title: "Space Hop", emoji: "🚀", description: "Jump between planets!" },
  { id: "cat-chase", title: "Cat Chase", emoji: "🐱", description: "Catch the mouse!" },
];
```

### Step 6: Try it on your computer

1. In the **emmaverse** folder, double-click **start-website.command**.
2. A Terminal window opens, then your website opens in your web browser. **Leave the Terminal window open** while you're testing.
3. Click your new game and play it. Check the back button too.
4. If you change something, save it, then press **Command + Shift + R** in the browser.
5. When you're finished, close the Terminal window.

### Step 7: Send it to the real website

1. Go back to **GitHub Desktop**. Your changes are listed on the left.
2. In the small **Summary** box at the bottom left, write what you did, like `Add Cat Chase`.
3. Click **Commit to main**.
4. Click **Push origin** at the top.
5. Wait a few minutes, then open your website and press **Command + Shift + R**.

🎉 Done!

---

## Change or remove a game

- **New version of a game:** do steps 1 to 3, replace the old `index.html` in that game's folder, then do steps 6 and 7.
- **Change a name or description:** edit `projects.js`, then do steps 6 and 7.
- **Remove a game:** delete its line in `projects.js` and its folder in `projects`, then do steps 6 and 7.

## If something goes wrong

| What you see | What to check |
|---|---|
| "There's a typo in projects.js" | Look for a missing `"`, `,`, `{` or `}`, or curly quotes. |
| "First project coming soon!" | Your line isn't in `projects.js`, or you haven't saved it. |
| An error page where the game should be | The folder name must match `id`, and the file must be called `index.html`. |
| The real website hasn't changed | Did you click **Commit to main** *and* **Push origin**? Then wait a few minutes. |
| A Mac message about "developer tools" | Ask a grown-up to click **Install**, then try again. |
| GitHub won't accept a very big file | Files over 100 MB are too big. Ask for help. |

Stuck? Don't push. Ask for help first: nothing changes on the real website until you push.

## Stay safe

Everything you push can be seen by anyone. Use your first name only, and don't put your school, address, or photos of yourself or friends in your games.

---

## One-time setup (for a grown-up)

1. Make sure the GitHub account used on this computer can push to `emmajuniverse/emmaverse`.
2. Install GitHub Desktop from https://desktop.github.com, sign in, and use **File → Clone repository** to copy `emmaverse` onto this computer.
3. After the first push, on github.com go to the repository's **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
