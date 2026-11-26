# Ahmed Said Shaker — Portfolio

A responsive bilingual (English / Arabic) personal portfolio built from the supplied CV. The page layout and styling are in `index.html`; project details and their repository / demo links are kept separately in `projects.js` to make updates easier.

## Preview

Extract the ZIP first, then open `index.html` in a browser. No build tools or backend are required.

## Publish on GitHub Pages

The repository includes a GitHub Actions workflow in `.github/workflows/pages.yml`. After pushing the `main` branch, set the repository's Pages source to **GitHub Actions** in Settings → Pages. GitHub will then publish the portfolio and run future deployments on each push.

## Add or update a project

Edit `projects.js` and add one item to both the `en` and `ar` lists. Each item has a title, description, feature list, tags, and optional `repoUrl` / `liveUrl` fields. The first four projects already link to the GitHub repositories listed in the CV. To publish an update, commit and push the changed file; GitHub Pages automatically republishes the site. You do not upload the whole project again.

## Personal photo

Save the photo as `assets/profile-photo.jpg`. The hero profile card will show it automatically; until then it displays the initials AS.

## CV

The Download CV buttons open `assets/Ahmed-Said-Shaker-CV.pdf`.

## Update profile links

The provided CV did not include LinkedIn, GitHub, or email addresses, so the site only links to the phone number printed on the CV. Add any public profile links to the contact section after providing them.
