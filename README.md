# TINEXT

Greetings, developer!

? What is Tinext?

- Tinext is a library ecosystem designed to make coding shorter, cleaner, and easier across different programming languages.
- Tinext supports different languages, from JavaScript to Python. Currently, JavaScript and CSS are available. I'm also developing "web.js" for writing HTML using shorthand elements.
- Tinext also introduces backend utilities, allowing developers to easily send and retrieve data from their own backends. A dedicated backend library is also in development to simplify backend coding.

# tiny.js

- "tiny.js" is designed for JavaScript.
- It uses short, efficient, and convenient syntax to simplify common JavaScript operations.

* Example

Vanilla JavaScript:

document.getElementById("text");

With tiny.js:

t.id("text");

? How to import tiny.js

Simply write:

import t from "./your_path_here";

? How to connect your JavaScript file to HTML

Use the following script tag:

<script type="module" src="your_path_here"></script>

! Note: Don't forget to include "type="module"" when using ES module imports.

# stiler.js

- "stiler.js" is built for css.
- It still uses short sytan to design your HTML elements.
- "stiler.js" uses JavaScript instead of CSS.
- "stiler.js" isn't complete, but I'll try to complete it when possible.

* Example

Vanilla JavaScript:

text.style.color = "red";

CSS:

#text {
    color: red;
}

With stiler.js:

st.color(text, "red")

on the other hand, it can also be:

st.css(text, {
    color: "red" 
})

? How to import stiler.js

Just type:

import st from "./your_path_here";

? How to connect your JavaScript file to HTML

It has the same element and attributes requirements as tiny.js:

<script type="module" src="your_path_here"></script>

! Note: Don't forget to include "type="module"" when using ES module imports. 

# web.js

- "web.js" is designed to make HTML elements shorten and more usable.
- It only contains several elements for now.
- This includes <text>,<part>,<layer>,<timer>,<prompt>, and <sheet>.

* Example

HTML + CSS:

<h1 style="color:black">Hello</h1>

With web.js:

<text txtcol="black">Hello</text>

? How to import web.js

Simply doing this:

<script src="./your_path_here/web.js"></script>

! Note: web.js is already ready, you don't need to connect it with other JavaScript to execute.

# animatiny.js

- animatiny.js is built for CSS animation but animating inside JavaScript.
- It only has limited but clean syntax to be used directly.
- by using keyframes(), you could control the CSS animation more neat and not much chaotic.

* Example

CSS:

@keyframes box {
    from { left: 100px },
    to { left: 0px }
}

With animatiny.js:

const animId = at.keyframes(box, [
    { left: "100px" },
    { left: "0px" }
]);

at.play(animId);

- animatiny.js already have an built-in play(), playing it automatically

? How to import animatiny.js

By doing:

import at from "./your_path_here/animatiny.js";

? How to connect your JavaScript file to HTML

It has the same element and attributes requirements as tiny.js and stiler.js:

<script type="module" src="your_path_here"></script>

! Note: Don't forget to include "type="module"" when using ES module imports. 
! Note: animatiny.js wasn't fully tested, you might encounter weird bugs that wasn't suppose to be there.

# Current Languages Available

• tiny.js - published
• stiler.js - published
• web.js - published
• animatiny.js - published
• tiny.ts - planning
• tinpy - planning
• tinyc - planning
• tinycpp - planning
• tinych - planning
• shophp - planning
• shava - planning

For syntax help, you can download the language on tinext you want to learn on the "tinyhelp" directory. 
