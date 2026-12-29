I asked a colleague to print our schedule before we left for a workshop. Every sheet had an empty inch along the top. On the first page I could just make out the bottom of a button.

The fixed header had come along for the ride. Our print styles hid its contents, but left the backdrop in place.

## One sheet, two questions

Now I print a page to PDF early in a project. What disappeared? What followed me onto the second page?

```css
@media print {
  header, nav { display: none; }
  article { max-width: none; }
}
```

That snippet worked for the schedule. On an invoice, the header might hold the most important thing on the page. I still check the sheet.
