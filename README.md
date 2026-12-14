# JavaScript Lessons

A small website that teaches the basics of JavaScript. It has a homepage and three lessons. Each lesson explains a topic with examples and has a built-in code runner, so readers can type JavaScript, click **Run**, and see the output right on the page.

**Live site:** https://sswan3.github.io/Javascript_lessons/

## Lessons

| Lesson | Topics |
| --- | --- |
| Lesson 1 | Variables (`let`, `const`), data types, `console.log`, `if` / `else if` / `else`, `switch` |
| Lesson 2 | (add topic) |
| Lesson 3 | (add topic) |

Each lesson ends with a short practice exercise to try in the code runner.

## Built with

- HTML
- CSS
- JavaScript (no libraries or frameworks)
- Hosted on GitHub Pages

## How the code runner works

The runner lives in `scripts/runner.js` and is shared by all three lessons.

1. When the user clicks **Run**, the script reads the code from the textarea using `.value`.
2. It clears the output area.
3. It turns the user's code into a function with the `Function` constructor.
4. Before running it, it temporarily replaces `console.log` with a custom function that adds each logged message to the output area (a `<pre>` element) instead of the browser console.
5. It runs the user's code, then restores the original `console.log`.
6. If the code has an error, the error message is shown in the output area.

## Security notes

Running user-written code with `Function` (or `eval`) is a form of code injection, so I thought about when it is safe:

- Users only run their own code, in their own browser. They could do the same thing in the browser's developer console.
- The site is static. There is no server, database, login, or user data that the code could reach.
- Output is written with `textContent`, not `innerHTML`, so anything a user prints is shown as plain text and is never turned into HTML. This avoids cross-site scripting (XSS).

If this site ever loaded code from a URL or from other users, or stored user data, the code would need to run in an isolated sandbox (for example a sandboxed `<iframe>` on a separate domain).

## Known limitations

- An infinite loop (for example `while (true) {}`) freezes the page. `try...catch` cannot stop this. A fix would be running code in a Web Worker with a timeout.
- The output area shows only the first value passed to `console.log`.

## Project structure

```
index.html          Homepage with links to the lessons
lessons/
  lesson1.html
  lesson2.html
  lesson3.html
scripts/
  runner.js         Shared code runner
styles/
  style.css         Shared styles
images/
```

## Running it locally

No setup is needed. Download or clone the repository and open `index.html` in a web browser.

## What I learned

I started this project with no experience in HTML, CSS, or JavaScript. Along the way I learned:

- How HTML pages are structured and linked together, including relative paths like `../`
- How to style pages with CSS and share one stylesheet across pages
- How to use the DOM to read input and update the page (`getElementById`, `querySelector`, `.value`, `textContent`)
- How events work with `addEventListener`
- How to run code from a string and capture its output by overriding `console.log`
- Why `defer` matters when loading scripts
- How to deploy a site with GitHub Pages
