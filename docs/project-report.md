# Bakerz Bite — Aptech eProject Report

## 1. Problem Definition
Bakerz Bite is a bakery and café that offers freshly prepared cakes, pastries,
cookies, pies and handcrafted beverages. The website provides an attractive
online catalogue where visitors can explore products, view ingredients, discover
merchandise and offers, view the bakery gallery, contact the business and submit
feedback.

## 2. Objectives
- Present the bakery and its product range in a professional responsive website.
- Help visitors browse products by category and search for specific items.
- Show product photos, descriptions, prices and ingredient specifications.
- Promote branded merchandise and store offers.
- Provide gallery, About Us, Contact Us, FAQ and Sitemap sections.
- Collect customer feedback and ratings.
- Display visitor count and a continuously scrolling date/time/location ticker.

## 3. Functional Requirements Mapping
| Aptech requirement | Implementation |
|---|---|
| Logo and banner | Header brand mark and video hero banner |
| Cakes, pastries, cookies, pies | Product catalogue with category filters |
| Product popup and ingredients | Detail modal with image, description, price and ingredients |
| Merchandise mugs, bags, glasses, trays | Merchandise view |
| Product filters | Category chips, keyword search, maximum-price slider and sorting controls |
| Gallery | Responsive image gallery |
| Feedback and rating | Star rating and feedback form; saved locally |
| Sitemap, Gallery, About, FAQ, Contact | Dedicated separate HTML files and sitemap links |
| About and Contact information | About and Contact views with email, address and phone |
| Offers | Offers view with sample promotions |
| Uniform colors and smooth navigation | Shared CSS theme, active navigation, smooth scrolling, animated reveal, hover transitions, scroll progress and back-to-top control |
| Date, time and location ticker | JavaScript date/time and HTML5 Geolocation API |
| Visitor count | Browser-local visitor counter using localStorage |
| Hover and clicked menu colors | CSS hover and active navigation classes |

## 4. Design Specifications
- Theme: warm cream, dark chocolate brown, muted rust and warm golden accents.
- Typography: Playfair Display for headings and DM Sans for body text.
- Layout: responsive CSS Grid and Flexbox.
- Navigation: separate HTML pages; each menu link opens its own HTML document. This is a deliberate student-requested variation from the original brief, which specifies an SPA.
- Hero: muted, looping bakery video with a dark overlay and poster fallback.
- Product cards: image, category, name, short description, price and rounded detail action. Cards animate on reveal and hover.

## 5. Hardware and Software Requirements
### Hardware
- Intel Core i3/i5 processor or higher
- 8 GB RAM or above
- SVGA display, 500 GB hard disk, mouse and keyboard

### Software
- Operating system: Windows
- Browsers: Chrome, Edge, Firefox or Safari
- Frontend: HTML5, CSS3, JavaScript
- Data sample: JSON
- Editor: Visual Studio Code (recommended)

## 6. Main Modules
1. Home and hero banner
2. Product catalogue and filtering
3. Product detail popup
4. Merchandise
5. Offers
6. Gallery
7. About Us
8. Contact Us
9. FAQ
10. Feedback and rating
11. Sitemap
12. Visitor counter and live ticker

## 7. Flowchart — Product Browsing
```mermaid
flowchart TD
 A([Start]) --> B[Open Bakerz Bite]
 B --> C[Choose Products]
 C --> D[Select Category or Search]
 D --> E[View Product Cards]
 E --> F{Select a Product?}
 F -- No --> D
 F -- Yes --> G[Open Product Details Popup]
 G --> H[Read Description and Ingredients]
 H --> I[Close Popup or Contact Bakery]
 I --> J([End])
```

## 8. Data Flow Diagram — Level 0
```mermaid
flowchart LR
 V[Website Visitor] -->|Browse, search, feedback| W((Bakerz Bite Website))
 W -->|Product details, offers, pages| V
 W <-->|Read/write demo data| L[(Browser localStorage)]
 W -->|Request location permission| G[HTML5 Geolocation]
 G -->|Coordinates or permission result| W
```

## 9. Test Data and Test Cases
| Test | Input / Action | Expected result |
|---|---|---|
| T01 | Open index.html | Home page loads |
| T02 | Click Products | Product catalogue appears |
| T03 | Choose Cakes filter | Only cake products appear |
| T04 | Search “cookie” | Matching cookie products appear |
| T05 | Sort low to high | Lowest price appears first |
| T05a | Move maximum-price slider | Products above selected price are hidden |
| T05b | Clear filters | Category, search, sort and price return to defaults |
| T06 | Click a product card | Detail popup opens |
| T06a | Click gallery photo | Large lightbox image opens and closes with Escape or close button |
| T06b | Scroll down the page | Progress bar updates and back-to-top button appears |
| T07 | Check ingredients | Ingredient list is visible |
| T08 | Open Merchandise | Mug, bag, glass and tray appear |
| T09 | Submit empty contact form | Browser validation prevents submission |
| T10 | Submit valid contact form | Demo confirmation appears |
| T11 | Submit feedback with rating | Feedback appears in the feedback list |
| T12 | Refresh page | Visitor count increments; saved feedback remains |
| T13 | Allow location permission | Ticker shows coordinates |
| T14 | Deny location permission | Ticker displays permission message |
| T15 | Resize browser | Layout adapts for mobile/tablet |

## 10. Installation Instructions
1. Extract the project ZIP.
2. Open the project folder in Visual Studio Code.
3. Run `index.html` with Live Server, or open it directly in a browser.
4. Allow location access if you want the ticker to show coordinates.
5. Ensure internet access for remote images, fonts and the Pexels video.

## 11. Assumptions and Limitations
- Product names, prices, contact details and offers are demonstration content.
- The contact form is a front-end demo and is not connected to a backend or email.
- Feedback and visitor count use localStorage and are limited to the current browser.
- The student requested separate HTML files for each page. This differs from the original Aptech brief, which explicitly specifies a Single-Page-Application. Confirm with the instructor which navigation architecture is expected for final evaluation.
- Online media requires an active internet connection.

## 12. Conclusion
The Bakerz Bite project demonstrates a responsive bakery website with product
catalogue, filtering, product specifications, merchandise, offers, gallery,
contact information, FAQ, sitemap, feedback, visitor count and a live ticker.
