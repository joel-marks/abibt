# Issues found in the source site

Logged 2026-12-20 during capture. Nothing is fixed (CLAUDE.md rules 1 and 2). Quotes are verbatim.

## Links
1. Home testimonials: "Ruth Hallam", "Mark Collins" and "Sarah Wolfe" all link to http://richardagnew.co.uk, Richard Agnew's site. Looks like a copy-paste error. **Resolved 2026-12-21 at Joel's request:** the three names are now plain text (CLAUDE.md D30).
2. "John Turner" links to https://simplyorganise.co.uk/, which presents a self-signed certificate (browsers will warn); over http it returns 404. **Link removed 2026-12-21 at Joel's request** (CLAUDE.md D30).
3. "Richard Agnew" links to http, not https (it redirects).
4. The "Contact" menu item links to `http://abiboughtonthomas.com#contact` (http, no slash). The Training page link uses `https://abiboughtonthomas.com/#contact`.
5. LinkedIn is linked two ways: `https://www.linkedin.com/in/abiboughtonthomas/` (menu) and `https://linkedin.com/in/abiboughtonthomas/` (the contact sentence; on the live site, the "LinkedIn contact" button).
6. The share sidebar (About, Training) has `href="#"` and `href=""` links that work only with JavaScript.
7. Every page loads Leaflet 0.7.3 from `cdn.leafletjs.com` over http. The domain no longer resolves, and no map is shown anywhere.

## Text: home
8. "I have an toolbox of strategies"
9. "solutions focused therapy" (elsewhere "Solution Focused")
10. "cognitive behavioral therapy" (US spelling; elsewhere British, e.g. "organised")
11. Double space: "to enjoy the journey.  Choice is found"
12. "Increase your self knowledge" (self-knowledge)
13. Testimonial (Sarah Wolfe): "understanding to any problem", "explaining in a clear way as to how", "I would and have recommended", "referring to her all the times", "2020!!!"

## Text: about
14. "evidenced-based" (evidence-based)
15. Double space: "positive growth.  On my journey"
16. Inconsistent capitals in qualifications: "Level 3 certificate", "Advanced Certificate", "Mindfulness and Meditation Teacher training"
17. "Solutions Academy" in the list, "SolutionsAcademy" on the badge image.

## Text: training
18. "Delivered by face to face or by Zoom"

## Structure and behaviour
19. The footer is empty: no copyright line, links or contact details, only a dark bar.
20. There is no contact page or form. "Contact" scrolls to the "Let’s Talk" section, whose only route is LinkedIn. No email address or phone number appears.
21. On the homepage both "Home" and "Contact" are marked as the current menu item.
22. Homepage has two `<h1>`s (hero and "Let’s Talk").
23. The LinkedIn menu item is an icon with no accessible name.
24. Content images, including the two accreditation badges, have empty alt text.
25. No favicon (`/favicon.ico` returns an empty 200) and no meta description on any page. Descriptions added 2026-12-21 (docs/client-signoff.md #15).
26. Below 981px the header is not sticky; it scrolls away with the page.
27. Mark Collins and Sarah Wolfe have generic avatar illustrations, not photos.
28. Four category archives are reachable but empty (docs/inventory.md).
29. A "Pin It" button and share bar (Monarch plugin) overlay content; on mobile the "Share This" bar covers body text on Training.

## Found or decided during the build (2026-12-20)
30. Colours changed for contrast, in case the client wants them back (CLAUDE.md D4, D19, D32): the Training link, the Training title, and the darker photo behind the homepage title. See docs/client-signoff.md #5 and #6.
31. The favicon (the logo's feathers) is new; the live site has none (#25). See docs/client-signoff.md #13.
32. The pages announce a large preview image to social networks (`twitter:card`), but none is named. Copied as it was at first; since 2026-12-21 each page names one (CLAUDE.md D41).
33. A contact form has been added (CLAUDE.md D26, D35), which answers #20. The site has no privacy notice; one is recommended (docs/client-signoff.md #3).
