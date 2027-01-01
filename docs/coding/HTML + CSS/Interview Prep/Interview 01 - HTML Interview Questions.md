# Doc Interview 01 — HTML Interview Questions

## Q1. What happens when a browser receives an HTML file?

A server sends your page to the browser as plain text — a stream of characters. The browser has to turn that text into pixels on screen. It does it in seven steps.

1. **Receive:** the browser gets the HTML as raw bytes from the server.
2. **Parse HTML and build the DOM:** it reads the tags and turns each one into a node. Together the nodes form a tree of objects called the DOM (Document Object Model).
3. **Build the CSSOM:** while parsing, it finds the CSS and builds a second tree, the CSSOM (CSS Object Model), which holds all the styling rules.
4. **Build the render tree:** it combines the DOM and the CSSOM. This tree contains only what will actually be visible. Anything with `display: none` is left out, and so are things like the `<head>`.
5. **Layout:** it calculates the size and position of every element. This step is also called reflow when it runs again later.
6. **Paint:** it fills in the visuals — colors, text, borders, shadows, and images. The page is painted in separate layers.
7. **Composite:** the layers are stacked in the right order, using the GPU, to produce the final image on screen.

**Why two separate trees:** HTML and CSS arrive as separate files and are parsed separately. The DOM describes what the content is, and the CSSOM describes how it should look. The browser merges them only once both are ready.

**Real-world effect:** CSS blocks rendering. The browser won't paint until the CSSOM is ready, which avoids a flash of unstyled content.

**Common mix-up:** the phase is called **paint**, not repaint. Repaint is what happens later, when something changes and the browser has to paint again.

**Why it matters — the earlier the step that reruns, the more costly the change:**

| What you change | Steps that rerun | Cost |
| --- | --- | --- |
| Width, height, margin, font size | Layout, paint, composite | Most expensive |
| Color, background, shadow | Paint, composite | Medium |
| Transform, opacity | Composite only | Cheapest |

```css
/* Triggers layout: geometry changes, so other elements may shift */
.box { width: 400px; }

/* Triggers paint only: no geometry change */
.box { background-color: red; }

/* Triggers composite only: smoothest for animations */
.box { transform: translateX(100px); opacity: 0.5; }
```

**One-line version:** the browser parses HTML into the DOM, CSS into the CSSOM, merges them into the render tree, then does layout, paint, and composite.

---

## Q2. What is the DOM, and how is it built?

An HTML file is just text, and text can't be changed while the page is running. But websites need to react — a button click changes a heading, a form shows an error, a menu opens. The DOM is what makes that possible.

**What it is:**

- DOM stands for Document Object Model.
- It's a live, in-memory version of your page, built by the browser from your HTML.
- Every tag becomes an object (a node) with properties and methods, so JavaScript can read it, change it, and react to it.
- Technically it's an API: a standard interface that lets languages like JavaScript talk to the page.

**How it's built:**

- The browser parses the HTML and creates a node for each piece.
- The nodes form a tree. The `document` is at the top, then `html`, then `head` and `body`, branching down to every tag.
- Each node has parents, children, and siblings.
- It isn't only tags: text and comments become nodes too.

**The DOM is not your HTML file:**

- It's built from the file, but it's separate from it.
- When JavaScript changes the DOM, the page updates on screen, but the HTML file on the server stays the same. Refresh, and the change is gone.
- That's why "view source" and the Elements panel in DevTools can show different things.

**Common mix-up:** the browser does understand HTML, since it parses it. The DOM exists because objects can be changed while the page runs, and plain text can't.

```html
<h1 id="title">Hello</h1>
<button id="btn">Change</button>

<script>
  const title = document.getElementById("title");   // find the node
  const btn = document.getElementById("btn");

  btn.addEventListener("click", () => {
    title.textContent = "Hi there!";                // change the DOM
    title.style.color = "blue";                     // change a property
  });
</script>
```

Clicking the button changes the heading's text and color on screen. Only the DOM changes. The HTML file stays exactly as written.

**One-line version:** the DOM is a live tree of objects the browser builds from your HTML, so JavaScript can change the page.

---

## Q3. What steps does the browser take to display the page on screen? (rendering pipeline)

The browser has the HTML and CSS as plain text, but the screen needs actual pixels. This is the full journey from text to pixels, and why it matters when you change something on a live page.

**The steps, in order:**

1. **DOM:** the HTML is parsed into a tree of objects.
2. **CSSOM:** the CSS is parsed into a second tree of styling rules.
3. **Render tree:** the DOM and CSSOM are merged. It contains only what will actually be visible. Anything with `display: none` is left out, and so are things like the `head`.
4. **Layout:** the browser calculates the size and position of every element. This step is also called reflow when it runs again later.
5. **Paint:** the browser fills in the visuals: colors, text, borders, shadows, and images. The page is painted in separate layers.
6. **Composite:** the layers are stacked in the right order, using the GPU, to produce the final image on screen.

**Why it matters: the earlier the step that reruns, the more costly the change.**

| What you change | Steps that rerun | Cost |
| --- | --- | --- |
| Width, height, margin, font size | Layout, paint, composite | Most expensive |
| Color, background, shadow | Paint, composite | Medium |
| Transform, opacity | Composite only | Cheapest |

```css
/* Triggers layout: geometry changes, so other elements may shift */
.box { width: 400px; }

/* Triggers paint only: no geometry change */
.box { background-color: red; }

/* Triggers composite only: smoothest for animations */
.box { transform: translateX(100px); opacity: 0.5; }
```

**Why animations should use transform and opacity:** they skip layout and paint, so only the composite step reruns. That's why they stay smooth.

**Common mix-ups:**

- The phase is called **paint**, not repaint. Repaint is what happens later when something changes.
- Composite isn't the only step that reruns after a change. It's just the last one.

**One-line version:** the browser builds the DOM and CSSOM, merges them into the render tree, then does layout, paint, and composite, and changes that trigger earlier steps cost more.

---

## Q4. What is HTML, and why is it important?

HTML is a language we use to label content with tags, so the browser knows which piece is a heading, a paragraph, or an image. The "hypertext" part means those pages can link to each other.

**Key points:**

- HTML stands for HyperText Markup Language.
- "Hypertext" means text that can link to other text, so you can jump from one page to another with a click. Links aren't limited to pages — you can link to a spot within the same page, to a file, an email address, even a phone number.
- "Markup" means annotating content with tags that describe its meaning and structure, so browsers, search engines, and assistive tools know what each piece is.
- It's not a programming language. It has no logic like conditions or loops. It's declarative: you declare what things are.
- The classic three-layer framing: HTML is the structure, CSS is the styling, JavaScript is the behavior. HTML is the foundation, the one thing every web page must have, while CSS and JavaScript are layered on top. Even bigger technologies like React end up as HTML in the browser.
- Frameworks like React boil down to HTML, CSS, and JavaScript in the browser.

**Common mix-up:** HTML is the foundation, but browsers understand more than just HTML. They also run CSS and JavaScript. So a tighter version is that HTML is the one thing every web page must have, with CSS and JavaScript layered on top.

**One-line version:** HTML is a markup language that labels content with tags so the browser knows what each piece is, and every web page is built on it.

---

## Q5. What is the purpose of `<head>` and `<body>`?

The `head` holds information about the page, not the page's visible content. The `body` holds everything the user actually sees and interacts with.

**`<head>` contains:**

- The `title`, which shows in the browser tab, in bookmarks, and as the clickable headline in search results (so it matters for SEO). It's not displayed on the page itself.
- The character encoding.
- The viewport setting for mobile sizing.
- Links to CSS files and scripts (stylesheets, fonts, icons, preloads).
- It's not about hiding things — it's about describing the page and loading what it needs. Scripts can also go at the end of the body.

**`<body>` contains:**

- Everything the user sees and interacts with: headings, paragraphs, images, links, forms, and so on.

**One-line version:** head is metadata and resources, body is visible content.

---

## Q6. What is the difference between `<title>` and `<h1>`?

The `title` tag lives in the `head`. It sets the text shown in the browser tab, in bookmarks, and as the clickable headline in search results, so it matters for SEO. It's not displayed on the page itself.

The `h1` tag lives in the `body`. It labels the main heading of the page, the visible headline visitors read, and the convention is one `h1` per page describing the main topic.

They're often similar, but they don't have to match.

**Common mix-up:** the title goes in the *head* section, not the "heading" section. The tag called "heading" is the `h1` through `h6` family, so it's easy to mix up, and worth keeping straight in an interview.

**One-line version:** title is for the browser and search engines, h1 is for the reader on the page.

---

## Q7. What are elements and attributes?

An element is the complete building block of an HTML page: the opening tag, the content inside, and the closing tag. For example, a button with the text "Submit" is one element.

Attributes are extra settings or information added to an element. They always go inside the opening tag, as a name and a value, like `type="submit"` or `id="b1"`. An element can have several attributes, separated by spaces.

**Two special cases worth knowing:**

- **Boolean attributes**, like `required` and `disabled`, need no value. If they're present, they're on.
- **Void elements**, like `img`, `br`, and `input`, have no content and no closing tag, so they're a single tag carrying their attributes. For example, an `img` tag carries its `src` and `alt` as attributes, and that's the whole element.

**Common mix-up:** attributes always go in the opening tag, never the closing one.

```html
<button type="submit" id="b1">Submit</button>
<img src="photo.jpg" alt="A photo" />
```

**One-line version:** the element is the whole thing, and attributes are the settings inside its opening tag.

---

## Q8. What is the difference between block and inline elements?

Block elements, like `div`, `p`, and the headings, always start on a new line and take the full available width by default. You can set their width, height, and vertical margins. Even if you type two block elements side by side in your code, the browser stacks them on separate lines — the layout depends on the element type, not on how you typed it.

Inline elements, like `span`, `a`, `strong`, and `em`, don't start a new line. They take only as much width as their content needs and flow along inside the surrounding text. Width and height settings don't apply to them, and vertical margins don't push other lines away.

**Other key points:**

- Blocks can contain inline elements, like a `span` inside a paragraph, but not the other way around, with the `a` tag as a modern exception — an anchor can wrap block content in modern HTML.
- The `img` tag is a special case called inline-block: it flows inline but accepts width and height.
- CSS `display` can change any element's behavior.

**One-line version:** block elements take their own line, inline elements flow within the line.

---

## Q9. What is the difference between `<div>` and `<span>`?

Both are generic containers with no meaning of their own. `div` is block-level, used for grouping larger chunks — wrapping a card, a section of layout, or a set of elements so you can style or position them together. `span` is inline, used for marking a small piece of text inside a line, like coloring one word in a sentence, without breaking the flow.

**Key point:** because they carry no meaning, they're a last resort. If a semantic tag fits — like `header`, `nav`, or `strong` — use that instead, and reach for `div` and `span` only when nothing else describes the content.

**One-line version:** div groups blocks, span targets inline text, and both are fallbacks when no semantic tag fits.

---

## Q10. What are semantic HTML elements? Give examples.

Semantic HTML means using tags that describe the meaning and role of the content, instead of generic containers like `div` and `span`. It's about labeling content correctly.

**Common semantic tags:**

- `header`: the intro or top area of a page or section
- `nav`: navigation links
- `main`: the main content of the page
- `article`: self-contained content, like a blog post
- `section`: a themed group of related content
- `aside`: side content, like a sidebar
- `footer`: the closing area of a page or section

**Why it matters:**

- **Accessibility:** screen readers use these tags to help users navigate.
- **SEO:** search engines understand the page structure better.
- **Readability:** developers can read the code faster than a pile of divs.

A page built from only divs is technically valid, but it tells the browser nothing. Semantic tags give the same layout meaning.

**Common mix-up:** the word is "semantic HTML," not "semantic AI." And "semantics" is the word for this meaning-based labeling.

**One-line version:** semantic HTML gives your layout meaning, not just structure.

---

## Q11. What is the difference between `id` and `class`?

**`id`:**

- A unique identifier: only one element on a page should have a given id.
- An element can have only one id.
- Used to target one specific element in CSS or JavaScript.
- Also works as a link anchor: a link to `#contact` jumps to the element with that id.

**`class`:**

- A reusable label: many elements can share the same class name.
- An element can have multiple classes, separated by spaces.
- Used to apply the same styling or behavior to a group of elements. For example, give ten paragraphs the class "highlight" and style them all at once in CSS.

**Common mix-up:** an element can have multiple classes but only one id. And both are used by CSS and JavaScript to find and select elements.

**One-line version:** id points to one specific element, class labels a group of them.

---

## Q12. What is the difference between `<br>` and `<p>`?

`br` is a void element — a single tag with no content and no closing tag — and it just forces a line break inside text. `p` is a regular element with an opening tag, content, and a closing tag, and it represents a whole paragraph.

**The key idea is meaning.** `p` is semantic: it says "this is a paragraph," and browsers add spacing above and below it by default. `br` only breaks the line, with no extra spacing and no meaning. So use `p` to separate paragraphs, and `br` only when the line break is part of the content itself, like lines in a poem or an address.

**Common mix-up:** using multiple `br` tags to create vertical space between sections. That's a bad habit, since spacing belongs in CSS using margin or padding.

**One-line version:** `p` is a paragraph with meaning and spacing, `br` is just a line break.

---

## Q13. What is the difference between `<em>` and `<i>`, and between `<strong>` and `<b>`?

**`em`:** marks stress emphasis. Browsers show it in italics by default, and assistive tools can use the meaning. If a screen reader is set up to express it, it will stress that word.

**`strong`:** marks strong importance. Same idea — a screen reader can express it if configured — and the default look is bold.

**`i`:** marks text that's set apart from the surrounding text, like a foreign phrase, a technical term, or a character's thoughts. It looks italic, but it adds no emphasis and a screen reader does nothing special with it. In HTML5 it's not purely visual — it has a subtle meaning (alternate voice or mood).

**`b`:** draws attention to text, like a keyword, without adding importance. It looks bold, and a screen reader does nothing special with it either. In HTML5 it's for drawing attention without added importance.

**The takeaway:**

- `em` and `strong` are about meaning (emphasis and importance). They carry meaning that assistive technology can use, but whether the voice actually changes depends on the screen reader and its settings. Saying "it literally changes the voice" overstates it.
- `i` and `b` are mostly about appearance, with a subtle role. They do have a meaning in HTML5, but it's subtler.
- If you only want a look, use CSS instead.

**Common mix-up:** `i` marks set-apart text (alternate voice), not emphasis. `em` is the one about stress. And `b` draws attention without importance, while `strong` signals importance.

**One-line version:** `em` and `strong` say why the text matters, `i` and `b` just set it apart.

---

## Q14. What are HTML entities?

HTML entities are codes that let you display characters that would otherwise be read as HTML syntax, or that aren't on your keyboard.

**Format:** an ampersand, then a name, then a semicolon. There are also numeric versions, like `&#169;` for the copyright symbol.

**Why they're needed:**

- **Escaping:** typing a less-than sign directly can make the browser think a tag is starting, so you use an entity to show it as plain text.
- **Special symbols:** characters like the copyright sign, euro sign, or arrows aren't on a normal keyboard.

**Common ones:**

- `&lt;` and `&gt;`: less-than and greater-than
- `&amp;`: the ampersand itself
- `&quot;`: a double quote
- `&copy;`: the copyright symbol
- `&nbsp;`: a non-breaking space, which the browser won't collapse or wrap at

**Key detail:** HTML normally squashes multiple spaces into one, so `&nbsp;` is how you force extra space. And the "non-breaking" part matters: it's a space the browser won't wrap at.

**One-line version:** entities are safe codes for characters that HTML would otherwise misread or that you can't easily type.

---

## Q15. How do you write a comment in HTML?

The syntax is `<!-- comment -->`: opening angle bracket, exclamation mark, two dashes, your comment, two dashes, closing angle bracket. The symbol you might forget is the exclamation mark.

**Key details:**

- A comment works for single or multiple lines.
- The browser ignores it completely, so it doesn't show on the page.
- But it's not private: anyone can see it using "View Source" or DevTools, so never put passwords or secrets in a comment.
- Comments are useful for explaining code, leaving notes for yourself, or temporarily disabling a piece of HTML without deleting it.
- In VS Code, the shortcut is Ctrl + / (or Command + / on a Mac), and it wraps the selected lines in a comment.
- You can't nest comments. The first closing `-->` ends the comment, so anything after it would show up on the page.

**One-line version:** HTML comments use `<!-- -->`, are ignored by the browser, but are visible to anyone who views the source.

---

## Q16. What is the difference between `<link>`, `<a>`, and `<span>`?

**`<link>`:**

- Goes in the `head` section.
- Connects external resources the page needs, like a CSS file or a Google Font.
- It's a void element, with no content and no closing tag.
- It works behind the scenes and isn't visible or clickable. It creates no clickable element.

**`<a>` (anchor):**

- Creates a clickable hyperlink using the `href` attribute.
- Lets the user navigate to another website, a file, or a spot on the same page (or even an email address).
- It has content between its tags, the clickable text or image.

**`<span>`:**

- A generic inline container with no meaning of its own.
- Used to style or target a piece of text inside a line.

**The key difference:** `link` connects resources to the page behind the scenes, while `a` gives the user something to click to navigate.

**Common mix-up:** JavaScript is not attached with `link`. JavaScript uses the `script` tag with a `src` attribute. `link` is for stylesheets, fonts, and icons. And this question mixes three tags that don't really compare to each other, so a cleaner phrasing is: "What is the purpose of the link, a, and span tags?"

**One-line version:** link connects resources behind the scenes, a is a clickable link, span is an inline container.

---

## Q17. What is the purpose of the `alt` attribute on `<img>`?

The `alt` attribute, short for alternative text, gives a text description of an image. It's required on every `img` tag for valid HTML.

**Purposes:**

- **Fallback:** if the image fails to load — because the file is missing, the link is broken, or the browser can't display it — the alt text shows in its place.
- **Accessibility:** screen readers read the alt text aloud so blind and low-vision users know what the image shows, even when the image loads fine.
- **SEO:** search engines can't see images, so alt text helps them understand the image and can help it appear in image search.

**Good practice:**

- Describe what matters about the image, briefly, like "golden retriever catching a frisbee".
- Skip phrases like "image of", since screen readers already announce it's an image.
- For purely decorative images, use an empty alt (`alt=""`) so screen readers skip it. Leaving alt out entirely is worse, because some screen readers then read the file name aloud.

**One-line version:** alt is the text stand-in for an image, for when it can't be seen.

---

## Q18. What is the purpose of forms in HTML?

A form collects user input and submits it to a server, bundling all the entered data into a single request.

**How it works:**

- The `form` tag is the container, and the inputs inside it — like text boxes, checkboxes, and buttons — are what the user fills in.
- A submit button triggers the sending.
- The `action` attribute says where the data goes, and the `method` attribute says how it's sent. (Covered in later questions.)

**Key detail:** Each input needs a `name` attribute. Without a name, its value is left out of the submitted data. That's a classic beginner bug.

**Examples:** login pages, sign-up pages, search boxes, checkout pages, and contact forms.

**One-line version:** a form gathers user input into one bundle and sends it to the server.

---

## Q19. What is the difference between GET and POST?

GET and POST are the two common values of a form's `method` attribute, which controls how the data is sent. The `action` attribute is separate and says where it goes.

**GET:**

- Data is appended to the URL, so it's visible.
- Meant for asking the server for something, like a search.
- Results can be bookmarked, shared, and cached.
- URLs have a length limit, so it's not for large data.
- Never use it for passwords or other sensitive details.

**POST:**

- Data is sent in the body of the request, so it isn't visible in the URL.
- Meant for sending data that changes something, like logging in, signing up, submitting a comment, or uploading a file.
- No practical size limit like GET.
- Results can't be bookmarked or shared by link.
- It isn't automatically secure; real protection comes from HTTPS.

**Common mix-up:** the method isn't about whether you see a new page. Either one can lead to a new page, since the server responds either way. Also, POST isn't automatically secure — it just keeps the data out of the URL. Real security comes from HTTPS, which encrypts the data either way.

**One-line version:** GET puts data in the URL for public lookups, POST puts it in the body for submitting and changing things.

---

## Q20. What are the `action`, `method`, and `enctype` attributes on a form?

**`action`:** the URL where the form data is sent.

**`method`:** how the data is sent — GET puts it in the URL, POST puts it in the request body.

**`enctype`:** short for encoding type. It tells the browser how to package the form data before sending it.

- The default is `application/x-www-form-urlencoded`, which sends fields as simple name and value pairs. It's fine for ordinary text forms, so most forms never set it.
- For file uploads, set it to `multipart/form-data`. It only applies with POST.
- Without it, the browser sends only the file's name as text, not the file contents, so the server never receives the file.
- A third option, `text/plain`, exists but is rarely used.

**The upload pattern:** file input + method POST + enctype `multipart/form-data`.

**One-line version:** action is where, method is how, and enctype is the packaging, which must be `multipart/form-data` for file uploads.

---

## Q21. What are the HTML5 input types?

**Classic types (not new in HTML5):**

- `text`: a single-line text box
- `password`: hides what the user types
- `radio`: choose exactly one option from a group; radios share the same `name` attribute
- `checkbox`: choose any number of options
- `file`: pick a file from the computer
- `submit`: the button that sends the form
- `reset`: clears the form
- `hidden`: holds data the user doesn't see

**HTML5 additions:**

- `email`: expects an email address, with built-in validation
- `number`: numeric input
- `date`, `time`, and `datetime-local`: pickers for dates and times
- `tel`: phone numbers
- `url`: web addresses
- `range`: a slider
- `color`: a color picker
- `search`: a search box

**Why the new ones matter:** they give you built-in validation, specialized pickers, and better keyboards on phones.

**Not an input type:** `select` is its own tag, a dropdown menu.

**Common mix-up:** `radio` is the input type for choosing one option out of several. `select` is a different thing — its own tag for a dropdown.

**One-line version:** the `type` attribute decides what kind of input the user gets, and HTML5 added many types with validation and pickers built in.

---

## Q22. What do `required`, `readonly`, and `disabled` do?

These three are attributes you add to form inputs to control how the user can interact with them.

**`required`:**

- The user must fill in the field before the form can be submitted.
- Otherwise the browser shows an error.
- It's for fields like email on a sign-up form.

**`readonly`:**

- The user can't edit the value.
- The field looks normal, and the user can click into it and select the text.
- Its value is sent with the form.

**`disabled`:**

- The user can't edit it either.
- The field is grayed out, and the user can't click into it or focus on it.
- Its value is not sent with the form.

**The key difference:** `readonly` sends its value to the server, and `disabled` doesn't.

**Example:** an auto-generated user ID the server needs but the user shouldn't change fits `readonly`. If the user doesn't need to see it at all, an `input` of type `hidden` also works.

**Security note:** `readonly` and `hidden` values can still be edited with DevTools, so the server should never blindly trust them. Treat these as convenience, not protection.

**Common mix-up:** `readonly` and `disabled` both stop editing, so they sound the same. The difference is whether the data gets submitted.

**One-line version:** required means must fill in, readonly means can't edit but still sent, disabled means can't edit and not sent.

---

## Q23. What is the difference between `placeholder` and `value`?

Both are attributes on form inputs that deal with the text inside the field, but one is a hint and the other is real data.

**`placeholder`:**

- Hint text shown only while the field is empty, like "Enter your password".
- Tells the user what belongs in the field.
- Disappears as soon as the user starts typing.
- Never submitted with the form.
- Shouldn't replace a label, since it vanishes while typing and is poor for accessibility.

**`value`:**

- The actual content of the field.
- Holds whatever the user types, so for a password field it holds the password.
- Can also be set in the HTML as a pre-filled default, like a username already shown, which the user can edit.
- This is what gets submitted with the form.

**The key difference:** placeholder is a temporary hint, value is the real data that gets sent.

**Common mix-up:** the value attribute isn't only what the user types. You can also set it in your HTML as a pre-filled default. In JavaScript, the input's `value` property holds whatever is currently in the field.

**One-line version:** placeholder guides the user, value is what the server receives.

---

## Q24. What is the purpose of the `<label>` tag?

Every form input needs a name the user can see and a screen reader can announce, like "Email" or "Password". The `label` tag is how you attach that name to an input.

**How it connects:**

- The input gets an `id`, and the label gets a `for` attribute with the same value. The two are then linked.
- The other way is to wrap the input inside the `label` tag, so no `id` or `for` is needed. The `id` and `for` approach is the most common.

**What it does:**

- **Focus:** clicking the label puts the cursor in the matching input.
- **Bigger click target:** for checkboxes and radio buttons, clicking the label toggles them, which is much easier than hitting the tiny box.
- **Accessibility:** a screen reader reads the label aloud when the user reaches the input. Without one, they'd just hear "edit text".

**Label versus placeholder:** a label is the proper name for a field and stays visible. A placeholder is only a hint and vanishes as you type, so it shouldn't replace a label.

**One-line version:** label gives an input a visible, clickable, screen-reader-friendly name.

---

## Q25. What does the `novalidate` attribute do?

Browsers validate form data on their own before submitting. They check things like required fields, email format, and number ranges, and they block the submit with an error message if something is wrong. `novalidate` is how you turn that off.

**What it is:**

- A boolean attribute, so you write it with no value.
- It goes on the opening `form` tag.
- It disables the browser's built-in validation, so bad input — like an invalid email or an empty required field — passes through.

**Why use it:**

- You want to handle validation yourself with JavaScript, with your own custom error messages.
- You're testing how your server handles bad data.

**Related attribute:** `formnovalidate` goes on a submit button to skip validation for just that button, like a "Save draft" option.

**Security note:** browser validation is a convenience, not security. It's easy to bypass, so the server must always validate the data again.

**One-line version:** `novalidate` turns off the browser's built-in form validation.

---

## Q26. How do you upload a file using an HTML form?

Uploading a file means sending the actual file contents to the server, not just its name. A normal form can't do that on its own, so you need a specific setup.

**The three pieces:**

- **An `input` of type `file`:** this gives the user a button to pick a file from their computer.
- **Method set to POST:** files are too big to go in a URL.
- **Enctype set to `multipart/form-data`:** this splits the data into multiple parts so the file contents can travel along with the regular text fields. Without it, only the file name is sent. A good memory hook is "multipart".

**Also remember:** the file input needs a `name` attribute, like any other input, or it won't be included.

**Useful extras:**

- `multiple`: lets the user pick more than one file.
- `accept`: limits the file types, like images only.

**Related:** we covered enctype in Q20, so this question is really the practical use of it.

```html
<form action="/upload" method="post" enctype="multipart/form-data">
  <label for="file">Choose a file:</label>
  <input type="file" id="file" name="file" accept="image/*" />
  <button type="submit">Upload</button>
</form>
```

**One-line version:** file upload is an `input` of type `file`, plus POST, plus enctype `multipart/form-data`.

---

## Q27. What is the `<canvas>` element?

HTML on its own can only describe content — it can't draw pictures. The `canvas` element gives you a blank drawing area on the page, and JavaScript does the actual drawing. Think of canvas as the paper and JavaScript as the pen.

**What it is:**

- A rectangular, bitmap (pixel-based) drawing area placed in the body.
- It starts empty, and HTML can't draw on it.
- JavaScript draws on it: shapes, lines, text, images, charts, games, and animations.

**The three steps: canvas, then context, then draw.**

1. Select the canvas element and store it in a variable.
2. Call `getContext("2d")` on it. This gives you the "pen", an object with the drawing methods.
3. Use those methods to draw.

```html
<canvas id="myCanvas" width="300" height="150"></canvas>

<script>
  // 1. Select the canvas
  const canvas = document.getElementById("myCanvas");

  // 2. Get the drawing context (the pen)
  const ctx = canvas.getContext("2d");

  // 3. Draw
  ctx.fillStyle = "blue";
  ctx.fillRect(20, 20, 100, 60);   // x, y, width, height
</script>
```

This draws a blue rectangle, 100 wide and 60 tall, starting 20 pixels from the left and 20 from the top.

**Key idea:** canvas is pixel-based. Once something is drawn, the canvas doesn't remember it as an object — it's just colored pixels. To move a shape, you erase and redraw it.

**Good to know:** set the size with the `width` and `height` attributes on the canvas tag, not with CSS, because CSS sizing can stretch the drawing and make it blurry.

**One-line version:** canvas is a blank pixel-based area, and JavaScript draws on it through `getContext("2d")`.

---

## Q28. What is SVG?

Sometimes you need graphics on a page that stay sharp at any size, like logos, icons, and simple illustrations. SVG is built for that. Canvas draws with pixels, but SVG describes shapes with math, so it can be scaled up or down without losing quality.

**What it is:**

- SVG stands for Scalable Vector Graphics.
- It's XML-based markup, so you write it with tags — no JavaScript needed to draw.
- It's vector-based: shapes are described by instructions, like "a circle at this point with this radius", so the browser redraws them crisply at any size.
- Common shapes are `circle`, `rect`, `line`, and `path`.

```html
<svg width="200" height="100" viewBox="0 0 200 100">
  <rect x="10" y="10" width="80" height="50" fill="blue" />
  <circle cx="150" cy="40" r="30" fill="orange" />
</svg>
```

This draws a blue rectangle and an orange circle. The rect is placed with x and y, width and height. The circle is placed by its center point, cx and cy, and its radius, r.

**Key strengths:**

- **Sharp at any size:** no blurring when zoomed or scaled.
- **Every shape is an element:** the page remembers each one, so you can style it with CSS, animate it, and attach click events directly.
- **Small files:** usually tiny for simple graphics like logos and icons.
- **Flexible use:** you can write it inline in your HTML, or load it with an `img` tag or in CSS.

**SVG versus canvas:**

- **SVG:** vector-based, each shape is an object, scales cleanly. Best for logos, icons, and charts.
- **Canvas:** pixel-based, drawn with JavaScript, shapes aren't remembered. Best for games and heavy animation.

**Common mix-up:** SVG isn't strictly "no JavaScript." You write SVG as markup, so no JavaScript is needed to draw, but JavaScript and CSS can still control it.

**One-line version:** SVG is markup-based vector graphics that stay sharp at any size, and every shape is an element you can style and control.

---

## Q29. What are plug-ins in HTML, and what's used for them today?

In the early days of the web, browsers couldn't play video, audio, or interactive content on their own. To show that kind of content, the browser handed it to a separate add-on program called a plug-in.

**What plug-ins were:**

- Small add-on programs, like Flash or Java applets, that the browser relied on to display certain content.
- Used for audio, video, games, animations, and PDFs.
- Placed on the page with the `object` or `embed` tags.
- The visitor had to install the plug-in first.

**Why they're legacy:**

- They were slow and could crash.
- They caused security problems.
- They didn't work on phones.
- Flash was shut down at the end of 2020, and modern browsers dropped plug-in support.

**What replaced them:** native HTML5 tags that work in every browser with nothing to install.

- `audio` and `video`: for media
- `canvas` and `svg`: for graphics and animation
- `iframe`: for embedding other pages, like a YouTube player or a map

**Suggested wording for your notes:** plug-ins are outdated add-ons for playing media and embedded content, and native HTML5 tags have replaced them.

**One-line version:** plug-ins were add-ons the browser needed to play media, and HTML5 made them unnecessary.

---

## Q30. How do you embed audio and video in HTML?

In the plug-in days, playing media meant installing add-ons like Flash. Now HTML5 has built-in tags for it, so audio and video work in any modern browser with nothing to install.

**The tags:**

- `audio`: embeds a sound file.
- `video`: embeds a video file.
- Both need the `controls` attribute to show play, pause, and volume buttons. Without it, the player is there but the user can't operate it.

**Pointing to the file, two ways:**

- **Simple:** put a `src` attribute directly on the `audio` or `video` tag.
- **Flexible:** nest one or more `source` tags inside, each with its own `src` and `type`, like `video/mp4`. The browser checks them from top to bottom and plays the first format it supports. This matters because not every browser supports every format, so put your preferred format first and backups after it.

**Fallback text:** anything written between the opening and closing tags is shown only if the browser can't play any of the sources.

```html
<video controls width="400">
  <source src="movie.mp4" type="video/mp4" />
  <source src="movie.webm" type="video/webm" />
  Your browser doesn't support this video.
</video>

<audio controls>
  <source src="song.mp3" type="audio/mpeg" />
  <source src="song.ogg" type="audio/ogg" />
  Your browser doesn't support this audio.
</audio>
```

The video tries the mp4 first, then the webm, and shows the fallback sentence only if both fail. The audio works the same way with mp3 and ogg.

**One-line version:** use the audio and video tags with controls, list one or more source tags so the browser can pick a format it supports, and add fallback text for the rest.

---

## Q31. What attributes can you use on the `<video>` tag?

The audio and video tags work with just a file and controls, but attributes let you decide how the media behaves: whether it plays by itself, repeats, loads early, or shows a thumbnail first.

**The attributes:**

- `controls`: shows the play, pause, and volume buttons.
- `autoplay`: starts the video as soon as the page loads. It's a simple on/off attribute with no values.
- `muted`: starts the video silent. Most browsers block autoplay with sound, so autoplay usually needs muted.
- `loop`: repeats the video when it ends.
- `poster`: an image shown before the video plays, like a thumbnail.
- `preload`: tells the browser how much to load before the user presses play. It has three values:
  - `none`: loads nothing until the user clicks play.
  - `metadata`: loads only basic info, like the duration.
  - `auto`: loads the whole video when the page loads.
- `playsinline`: keeps the video from jumping to full screen on iPhones, often used with autoplay.

**Not an attribute:** `source` is a tag nested inside `video`, not an attribute.

```html
<!-- A normal video with a thumbnail -->
<video controls poster="thumbnail.jpg" preload="metadata" width="400">
  <source src="movie.mp4" type="video/mp4" />
  Your browser doesn't support this video.
</video>

<!-- A silent, looping background video that starts by itself -->
<video autoplay muted loop playsinline>
  <source src="background.mp4" type="video/mp4" />
</video>
```

The first video shows a thumbnail, loads only its basic info, and waits for the user to press play. The second starts on its own, silent, and loops forever.

**Common mix-ups:**

- The attribute is `muted`, not `mute`.
- `autoplay` and `preload` are different things. Autoplay decides whether it starts by itself, and preload decides how much to load beforehand.

**One-line version:** controls, autoplay, muted, loop, poster, and preload shape how a video behaves, and autoplay usually needs muted.

---

## Q32. How do you embed a YouTube video in a web page?

Some content lives on another website, like a YouTube video or a map. You can't just copy it into your page, so you use an `iframe`, which is a window that loads another page inside yours. YouTube gives you an embed link made for exactly this.

**The tag:**

- `iframe`: embeds another web page or player inside your page.

**The attributes:**

- `src`: the address of the content to load. It's `src`, not `href`, because `href` is for links on the `a` tag, while `src` loads something into the page.
- `width` and `height`: the size of the embedded player.
- `title`: describes the video for screen readers, so always include it.
- `allowfullscreen`: enables the full screen button.
- `allow`: a list of permissions the player may use, like autoplay, picture-in-picture, accelerometer, and gyroscope (motion sensors on mobile).

**The embed link format:** the `src` isn't the normal watch link. It uses `youtube.com/embed/` followed by the video ID. The video ID is the string of letters after "v=" in the normal video link.

```html
<iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="My YouTube video"
  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
></iframe>
```

Replace `VIDEO_ID` with the real ID. For example, if the normal link ends in `v=abc123`, the src becomes `https://www.youtube.com/embed/abc123`.

**Good to know:** the iframe isn't only for YouTube. It can embed maps, other web pages, and more.

**One-line version:** use an iframe with a src pointing to `youtube.com/embed/VIDEO_ID`, plus width, height, title, and allowfullscreen.

---

## Q33. What is `<!DOCTYPE html>`, and why does a page need it?

Browsers have been around since the 1990s, and over the years the rules for how pages are laid out have changed. Old pages were written for older, quirkier behavior, and the browser needs a signal to know which rules your page expects. The doctype is that signal.

**What it is:**

- A declaration, not a tag, even though it looks like a void element.
- It's an instruction to the browser, and it isn't part of the DOM tree like a normal element.
- In HTML5 it's simply `<!DOCTYPE html>`. Older HTML versions had long, complicated doctypes with web addresses in them.
- It's not case sensitive, so uppercase and lowercase both work.
- It must be the very first thing in the file, before the `html` tag.

**What it does:** it tells the browser to render the page in **standards mode**, following the modern HTML and CSS rules.

**What happens without it:** the browser falls back to **quirks mode**, which imitates the old, inconsistent behavior of 1990s browsers.

- The page doesn't break completely.
- You'll typically see small layout oddities, like different box sizing or spacing.
- They can be annoying to debug because nothing throws an error.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My page</title>
  </head>
  <body>
    <h1>Hello</h1>
  </body>
</html>
```

The doctype sits on the very first line, above the `html` tag. That one line is what keeps the page in standards mode.

**Common mix-ups:**

- It's not an HTML tag. It's a declaration to the browser.
- It doesn't say which version of HTML you use in any detailed way. In HTML5 it just means "use modern standards mode."

**One-line version:** the doctype is the first line of an HTML file that tells the browser to use standards mode instead of quirks mode.

---

## Q34. What does `<meta name="viewport">` do?

Phones have small screens, but the web was built for desktops. To keep old, desktop-only sites usable, mobile browsers pretend the screen is much wider than it really is. The viewport meta tag is how your page tells the browser, "I'm built for mobile, use the real screen width."

**What it is:**

- A meta tag that goes in the `head`.
- It controls the viewport, which is the visible area of the page on the user's screen.
- The standard version is `<meta name="viewport" content="width=device-width, initial-scale=1">`.

**Breaking down the content:**

- `width=device-width`: lay the page out at the device's real screen width.
- `initial-scale=1`: no zoom when the page first loads.

**What happens without it:**

- Mobile browsers pretend the screen is about 980 pixels wide.
- They lay the page out like a desktop and then shrink it to fit the phone, so everything looks zoomed out and tiny.

**Why it matters for responsive design:**

- Media queries check the screen width, like "under 600 pixels, use the mobile layout."
- Without the tag, the phone reports about 980 pixels instead of its real width, so the mobile rules never kick in.
- Your responsive CSS can be perfect and still fail on phones. That's why it's one of the first things to check when a mobile layout looks wrong.

**Real-world example:** the "Request desktop site" option in a phone browser's menu. It makes the browser ignore the tag's instructions and use a wider, fixed layout width, and it usually sends a desktop browser identity so some sites serve their full desktop version.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My page</title>
  </head>
  <body>
    <h1>Hello</h1>
  </body>
</html>
```

```css
/* Only works on phones because of the viewport tag */
@media (max-width: 600px) {
  body { font-size: 18px; }
}
```

The viewport tag sits in the head. Without it, the media query would never match on a phone, because the phone would report about 980 pixels.

**Common mix-up:** the viewport tag doesn't make a site responsive by itself. It only lets the browser use the real screen width, so your responsive CSS can do its job.

**One-line version:** the viewport meta tag tells mobile browsers to use the device's real width, so responsive layouts work.

---

## Q35. What is the difference between `defer` and `async` on a `<script>` tag?

When the browser reads your HTML and reaches a script tag, its default behavior is to stop parsing, download the script, run it, and only then continue. That blocks the page from building. Scripts that touch the DOM can also fail if they run before the elements exist. `defer` and `async` are two ways to avoid that.

**Normal script (no attribute):**

- Parsing pauses while the script downloads and runs.
- If it's in the head, it runs before the DOM is built, so selecting elements fails.

**`defer`:**

- The script downloads in parallel while the HTML is being parsed, so nothing is blocked.
- It runs only after the HTML is fully parsed and the DOM is built.
- Deferred scripts run in the order they appear in your file.
- Best for scripts that need the DOM or depend on each other.
- Works only on external scripts, the ones with a `src` attribute.

**`async`:**

- The script also downloads in parallel.
- It runs the moment the download finishes, even if the HTML isn't fully parsed, which pauses parsing briefly while it runs.
- Async scripts run in whatever order they finish, not file order.
- Best for independent scripts, like analytics or ads, that don't need the DOM or other scripts.

**Comparison:**

|  | Blocks parsing during download | Blocks parsing while running | Runs in file order | Waits for DOM |
| --- | --- | --- | --- | --- |
| Normal | Yes | Yes | Yes | No |
| defer | No | No | Yes | Yes |
| async | No | Yes | No | No |

```html
<head>
  <!-- Needs the DOM, and must run in order: use defer -->
  <script src="app.js" defer></script>

  <!-- Independent, order doesn't matter: use async -->
  <script src="analytics.js" async></script>
</head>
```

With `defer`, `app.js` can safely select elements, because it only runs once the DOM is ready. The analytics script runs whenever it arrives, since it doesn't depend on anything.

**Common mix-ups:**

- The attribute is spelled `defer`.
- `defer` is not "run later whenever": it runs after parsing, in order. `async` is not "faster defer": it can run before the DOM is ready.
- `defer` and `async` only work with `src`. Inline scripts ignore them.

**One-line version:** defer waits for the DOM and keeps order, async runs as soon as it's downloaded and keeps no order.

---

## Common Mistakes

- Thinking the DOM is the HTML file — the file is text, the DOM is the living tree.
- Confusing layout and paint — layout decides where and how big, paint fills in colors and images.
- Calling the phase "repaint" instead of "paint".
- Forgetting that `readonly` sends its value but `disabled` doesn't.
- Using `placeholder` as a replacement for `label`.
- Forgetting `name` on inputs, so their values never get submitted.
- Uploading files without `enctype="multipart/form-data"`, so only the filename is sent.
- Forgetting the viewport meta tag, so responsive CSS never kicks in on phones.
- Using `mute` instead of `muted`, or `href` instead of `src` on an iframe.
- Using `br` tags for vertical spacing instead of CSS margin/padding.

## Try It Yourself

1. Pick any five questions and answer them aloud without looking.
2. For each question that has a code example, type the example yourself and run it in a browser.
3. Open DevTools on a real page and find the DOM tree, the render tree info, and the network requests for CSS and scripts.
4. Build a tiny page with a form (text, email, file upload, submit) and verify GET vs POST and the file upload behavior.
5. Add a video with autoplay and confirm it only autoplays when muted.

## Summary

- 35 HTML interview questions covering the browser pipeline, the DOM, rendering, HTML basics, forms, media, graphics, doctype, viewport, and script loading.
- Each question has a corrected answer, key details, common mix-ups, and a code example where it helps.
- The big traps: paint vs repaint, readonly vs disabled, placeholder vs value, muted vs mute, src vs href, and the viewport tag for responsive CSS.

## Next Step

HTML interview prep is complete. Next: CSS interview questions in `Interview 02 - CSS Interview Questions.md`, then keep building and practicing.

---

## In Your Own Words

1. In your own words, what happens from the moment a browser receives an HTML file to the moment you see the page?

<details>
<summary>Show Answer</summary>

**Sample Answer:** The browser receives the HTML as text, parses it into the DOM, parses CSS into the CSSOM, merges them into the render tree (only visible elements), then does layout (size and position), paint (colors, text, images), and composite (stacking layers into the final image). CSS blocks rendering until the CSSOM is ready. Changes that trigger earlier steps cost more to re-run.

</details>

2. What is the DOM, and why is it not the same as your HTML file?

<details>
<summary>Show Answer</summary>

**Sample Answer:** The DOM is a live tree of objects the browser builds from your HTML, so JavaScript can read and change the page at runtime. It's separate from the HTML file: changing the DOM updates the screen but not the file on the server, and a refresh reverts it. Text and comments become nodes too, and each element is an object with properties and methods.

</details>

3. Explain the difference between `readonly` and `disabled`, and give an example of when to use each.

<details>
<summary>Show Answer</summary>

**Sample Answer:** Both stop the user from editing, but `readonly` keeps the field looking normal, lets the user focus and select it, and sends its value to the server. `disabled` grays it out, blocks focus, and doesn't send the value. Use `readonly` for an auto-generated user ID the server needs but the user shouldn't change; use `disabled` when the field shouldn't be used at all. Remember both can be edited in DevTools, so the server must validate.

</details>

4. Why does a form's file upload fail if you forget `enctype="multipart/form-data"`?

<details>
<summary>Show Answer</summary>

**Sample Answer:** Without `multipart/form-data`, the browser sends only the file's name as plain text, not the file contents, so the server never receives the file. The full recipe is: an `input` of type `file`, method set to POST, and enctype set to `multipart/form-data`. The file input also needs a `name` attribute or it won't be included.

</details>

5. Why should animations use `transform` and `opacity` instead of properties like `width` or `left`?

<details>
<summary>Show Answer</summary>

**Sample Answer:** Changing width or left triggers layout (recalculating size and position), then paint, then composite — the most expensive chain, and it can shift other elements (a reflow). Changing transform or opacity skips layout and paint and only reruns composite, which stacks the already-painted layers on the GPU, so the animation stays smooth.

</details>

---

## Cheat Sheet (Quick Recall)

- **Browser pipeline:** HTML -> DOM, CSS -> CSSOM, combine -> render tree, then layout, paint, composite.
- **DOM:** live tree of objects built from HTML; not the file; JS can change it.
- **Render tree:** DOM + CSSOM merged, only visible elements.
- **Cost rule:** layout (width/height/margin) most expensive, paint (color) medium, composite (transform/opacity) cheapest.
- **HTML:** markup language, labels content; structure (HTML) vs styling (CSS) vs behavior (JS).
- **head:** metadata/resources (title, viewport, CSS, scripts). **body:** visible content.
- **title:** tab/SEO/bookmarks (head). **h1:** main page heading (body), one per page.
- **Element:** opening tag + content + closing tag. **Attribute:** name="value" in opening tag. Boolean (required) and void (img, br, input) elements.
- **Block:** new line, full width, width/height/margins. **Inline:** flows in text, no width/height. img is inline-block.
- **div:** block container. **span:** inline container. Both last resort; prefer semantic tags.
- **Semantic tags:** header, nav, main, article, section, aside, footer.
- **id:** unique, one per element, anchor target (#id). **class:** reusable, multiple per element.
- **br:** void, line break, no meaning. **p:** paragraph, semantic, has spacing.
- **em/strong:** meaning (emphasis/importance), assistive tech can use. **i/b:** subtle meaning, mostly appearance; CSS for pure styling.
- **Entities:** `&name;` (e.g. `&lt;`, `&gt;`, `&amp;`, `&copy;`, `&nbsp;`); numeric `&#169;`.
- **Comment:** `<!-- -->`; ignored by browser, visible in source, can't nest.
- **link:** head, external resource, void. **a:** clickable link (href). **span:** inline container.
- **alt:** fallback + accessibility + SEO; empty alt for decorative.
- **Form:** collects input, submits to server; inputs need `name`.
- **GET:** data in URL, public lookups, bookmarkable. **POST:** data in body, changes data, no size limit.
- **action:** where. **method:** how. **enctype:** packaging; `multipart/form-data` for uploads.
- **Input types:** classic (text, password, radio, checkbox, file, submit, reset, hidden) + HTML5 (email, number, date/time, tel, url, range, color, search). `select` is a tag, not a type.
- **required:** must fill. **readonly:** can't edit, still sent. **disabled:** can't edit, not sent, grayed.
- **placeholder:** hint, vanishes on typing, not submitted. **value:** real data, submitted.
- **label:** for/id or wrapping; focus, bigger click target, a11y.
- **novalidate:** on form, disables browser validation; `formnovalidate` on button.
- **File upload:** `input type="file"` + POST + `enctype="multipart/form-data"`; `multiple`, `accept`.
- **canvas:** pixel-based blank area; JS draws via `getContext("2d")`; size via width/height attributes.
- **SVG:** vector markup, sharp at any size; shapes are elements; circle, rect, line, path.
- **Plug-ins:** legacy (Flash); replaced by audio, video, canvas, svg, iframe.
- **audio/video:** controls; source tags for format fallback; fallback text.
- **Video attrs:** controls, autoplay, muted, loop, poster, preload (none/metadata/auto), playsinline. source is a tag.
- **YouTube:** iframe, src = `youtube.com/embed/VIDEO_ID`, width, height, title, allowfullscreen, allow.
- **DOCTYPE:** `<!DOCTYPE html>` first line; standards mode; without it, quirks mode.
- **Viewport:** `<meta name="viewport" content="width=device-width, initial-scale=1">`; real screen width; responsive CSS depends on it.
- **defer:** downloads in parallel, runs after DOM, in order, external only. **async:** runs on download, pauses parsing, no order. Normal blocks.

---

## Predict the Output — HTML Parsing & Behavior Tracing

For each snippet, predict the **repaired DOM / execution order** before opening the trace. Browsers never throw on bad HTML — they repair it.

### H1 — An unclosed paragraph before a `<div>`

```html
<div class="a">
  <p>Hello
  <div class="b">World</div>
</div>
```

<details>
<summary>Trace & answer</summary>

A `<div>` is not allowed inside an open `<p>` in the parser's content model. When the parser meets `<div class="b">` while `<p>` is open, it **auto-closes the `<p>` first**, then opens the div.

**Repaired DOM:**

```text
div.a
├── p  ("Hello")
└── div.b ("World")
```

No error is shown; the missing `</p>` is implied.

📖 Lesson: browser auto-repair in Module 1 (the "browser fixes your mistakes" note).

</details>

### H2 — A block element inside a paragraph

```html
<p>before <div>inside?</div> after</p>
```

<details>
<summary>Trace & answer</summary>

The parser closes the open `<p>` at the `<div>` start tag. The div becomes a **sibling**, not a child. The words "after" become a text node after the div, and the final stray `</p>` has no open paragraph to close, so it is ignored.

**Repaired DOM:**

```text
p   ("before ")
div ("inside?")
text (" after")
```

**Takeaway:** never put `<div>`/headings/lists inside `<p>`; use a `<div>` wrapper when the content is block-level.

📖 Lesson: HTML content-model rules and parser repair.

</details>

### H3 — Two deferred scripts in order

```html
<head>
  <script src="a.js" defer></script>
  <script src="b.js" defer></script>
</head>
```

`a.js` contains `console.log("A")`; `b.js` contains `console.log("B")`.

<details>
<summary>Trace & answer</summary>

`defer` scripts download in parallel while the HTML parses, but **execute only after parsing finishes, in document order**, before `DOMContentLoaded`.

**Output:** `A` then `B` — guaranteed order even if `b.js` finishes downloading first. (Without `defer`, a normal script blocks parsing and runs immediately at its position; `async` scripts run as soon as they download, with no order guarantee.)

📖 Lesson: Q35 defer vs async in this file; Module 1 async/defer note.

</details>

### H4 — Duplicate IDs

```html
<div id="box">first</div>
<div id="box">second</div>
<script>
  console.log(document.getElementById("box").textContent);
  console.log(document.querySelectorAll("#box").length);
</script>
```

<details>
<summary>Trace & answer</summary>

IDs must be unique, but the browser does not enforce it. `getElementById` returns the **first** matching element; the CSS selector engine used by `querySelectorAll` happily matches every element with that ID.

**Output:** `first` then `2`.

**Takeaway:** duplicate IDs are invalid HTML and break anchors, labels, and `getElementById` assumptions — use classes for reusable styling and keep IDs unique.

📖 Lesson: id vs class in the Cheat Sheet above.

</details>
