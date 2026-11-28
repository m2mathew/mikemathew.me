---
title: /colophon
subtitle: "How this site is made"
layout: base
permalink: 'about/colophon/index.html'
eleventyNavigation:
  key: /colophon
  parent: Home
---

- Eleventy (11ty) static site generator
- Netlify for deployment
- Custom font "Clauthbound" from Dan Cedarholm.
  - Follow Dan's projects and work at https://simplebits.com/.
  - I'm also a fly on the wall in Prof. Cedarholm's "Secret Club". Worth it.

This site is mostly HTML and CSS, the excellent base ingredients for any good website. Some bits of JavaScript appear here and there, but hopefully it all still works even if you have JS disabled.

RSS is a work in progress, but it will be set up soon!

### Nitty-Gritty Details

1. Open up terminal (usually Warp these days)
2. Go to directory for this project
3. Run `npm install` to install dependencies
4. Run `npm start` to start the development server
5. `code .` to open the project in Visual Studio Code
6. _[type, type, type]_
7. Save work and commit
8. `git push`
9. Bump the version and run `npm i` again
10. Push to remote, which auto-kicks off a new build in Netlify.
