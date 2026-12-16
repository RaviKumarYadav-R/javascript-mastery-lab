# DOM, Events, Accessibility, and Security

## 1. DOM updates

Prefer creating nodes and assigning text for untrusted content.

```js
const item = document.createElement("li");
item.textContent = userSuppliedLabel;
document.querySelector("#items").append(item);
```

Avoid inserting untrusted strings through `innerHTML`. It can turn data into executable markup and create cross-site scripting vulnerabilities.

## 2. Event propagation

Events can capture down the tree, reach the target, then bubble up. Delegation uses bubbling to handle events from dynamic descendants.

```js
document.querySelector("#items").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='remove']");
  if (!button || !event.currentTarget.contains(button)) return;
  const row = button.closest("[data-item-id]");
  row?.remove();
});
```

Do not assume `event.target` is always the button; nested icons may be the target.

## 3. Forms and accessible interaction

- Associate labels with controls.
- Use semantic buttons and links.
- Keep focus visible.
- Provide errors in text, not color alone.
- Preserve keyboard operation.
- Announce important asynchronous status changes appropriately.

## 4. Storage boundaries

localStorage and sessionStorage are synchronous string stores. They can be unavailable or throw due to browser policy or quota. Never store secrets or session tokens in localStorage without understanding the XSS threat model.

## 5. Same-origin policy and CORS

Same-origin policy restricts cross-origin script access. CORS is a server-controlled mechanism that allows selected cross-origin reads. CORS is not authentication and does not protect an API from non-browser clients.

## Exercises

1. Build a list with event delegation and keyboard-accessible controls.
2. Render user text safely and demonstrate an unsafe alternative in a disposable local example.
3. Add accessible validation to a form.
4. Persist preferences while handling storage exceptions.
5. Explain the difference between CORS, authentication and authorization.

## Review checklist

- [ ] Untrusted text is rendered as text.
- [ ] Controls work with keyboard and screen-reader semantics.
- [ ] Event handlers tolerate nested event targets.
- [ ] Storage failures are handled.
- [ ] Server authorization does not depend on CORS.
