# Posting to the blog

Each post is one Markdown file in `_posts`, named `YYYY-MM-DD-short-title.md`:

    ---
    title: The title
    description: One sentence for the card on the blog page and for link previews.
    ---

    Write here. `## Heading`, `- [ ] to-do`, `> quote`, links and tables all work.

    ![What the picture shows](/Moss-Website/images/blog/picture.webp)

- **With Claude:** "write a blog post about …" in this project; it goes live when pushed.
- **On GitHub:** open `_posts`, Add file › Create new file, paste the lines above, commit. It's live in about a minute.
- A date in the future keeps a post hidden. It doesn't appear by itself that day: the site has to be rebuilt by another push.
- A draft goes in `_drafts` (no date in the name). It isn't shown on the site, but this repository is public, so it can be read here.

Pictures go in `images/blog`. Preview with `jekyll serve` (Jekyll 3.10, jekyll-feed).
