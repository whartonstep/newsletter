# STEP Newsletters

This repo holds two newsletters. Each has its own link, and neither page links to the other:

| Newsletter | Link to send | Folder |
|---|---|---|
| First-Years | https://whartonstep.github.io/newsletter/ | `first-years/` |
| Leadership | https://whartonstep.github.io/newsletter/leadership/ | `leadership/` |

Each link always shows that newsletter's newest issue; older ones are under **Past issues**.

Neither link is password-protected: anyone who has a link can open it. The leadership pages ask search
engines not to list them, but that only keeps them out of Google; it doesn't lock them.

## What's in this repo

Each newsletter's folder holds everything for that newsletter, and the two folders are set up the same way:

| Path | What it is |
|---|---|
| `first-years/`, `leadership/` | One folder per newsletter. The folder an issue sits in decides which newsletter it belongs to. |
| ↳ `_posts/` | The issues, one file per week |
| ↳ `new-issue-template.md` | Copy this to start a new issue |
| ↳ `index.html` | The newsletter's link: always shows the newest issue |
| ↳ `archive.html` | The **Past issues** page |
| `assets/` | Styles (`style.css`), the script that builds "In this issue" (`issue.js`), and the images used in issues |
| ↳ `flyers/` | Event flyers |
| ↳ `photos/` | Cohort Director pictures and other photos |
| `_layouts/`, `_includes/` | The page design both newsletters share |
| `_config.yml` | Newsletter names, links and settings |

Names that start with `_` are ones GitHub Pages looks for by that exact name. They build the site but
aren't pages themselves. Don't rename those, or the `first-years` and `leadership` folders: the site depends on their names.

## Posting this week's issue (about 5 minutes, all in the browser)

1. Open that newsletter's folder (`first-years` or `leadership`), open `new-issue-template.md`, and copy everything in it.
2. In the same folder, open `_posts` and click **Add file → Create new file**.
3. Name the file with the issue date, for example `2026-12-14-first-years-newsletter.md`
   or `2026-12-14-leadership-newsletter.md`. **The date in the name sets the issue date.**
4. Paste the template, replace the placeholder text, and click **Commit changes**.
5. Wait about a minute, then refresh the site. Email the link to the right list.

Optional sections: if there's nothing for a section one week (for example leadership's **Birthdays**
under Fun Stuff), just delete it from that issue. "In this issue" updates itself.

## Adding flyers and photos

1. Save the flyer as a JPG or PNG (from Canva: **Share → Download → JPG**). Name it with the event date,
   like `2026-12-04-day-of-service.jpg`.
2. On GitHub, open the `assets/flyers` folder (or `assets/photos` for Cohort Director pictures), click
   **Add file → Upload files**, drag the image in, and commit.
3. In the issue, put this line right under the event's date line:

   ```
   {% include flyer.html file="2026-12-04-day-of-service.jpg" alt="Day of Service flyer: Dec 4, 1–4 PM" %}
   ```

   For a photo, use `photo.html` instead of `flyer.html`. The `alt` text is read aloud by screen readers; describe what the flyer says.

Flyers show to the right of the event on a computer and full width on a phone. Clicking one opens it full size.
Only use images STEP made or has permission to use: this site is public. Cartoon characters (Peanuts, etc.) can't go on it.

## Formatting cheat sheet

| You type | You get |
|---|---|
| `## 1. STEP Events & Announcements` | A navy section bar (like the Resource Hub) |
| `### Event name` | An item in the section; it's added to "In this issue" automatically |
| `{: .new}` on the line right under a `###` | A red **New** tag on that item, and a red dot next to it in "In this issue" |
| `**Tue, Nov 17 · 6:30 PM · JMHH G50**` right under the title | The date/place line in blue |
| `**bold**` | **bold** |
| `[RSVP here](https://link){: .btn}` | A red button |
| `[text](https://link)` | A normal link |
| `> text` | A light-blue note box |
| `- item` | A bullet list |

Fixing a typo after posting: open the issue's file in its `_posts` folder, click the pencil icon, edit, commit.

## How it works

GitHub Pages builds the site with Jekyll automatically on every commit; there is nothing to install.
Newsletter names and links are set in `_config.yml` under `sections`. Styles are in `assets/style.css` and copy the Resource Hub's colors. The logo and favicon are
loaded from the Resource Hub (`whartonstep.github.io/resourcehub/images/`), so keep those files in place there.
