BALAJI PET SHOP WEBSITE - MERGED BUILD

HOW TO TEST ON ANDROID
1. Extract this ZIP file completely.
2. Open the extracted Balaji_Pet_Shop_Website folder in Acode.
3. Open index.html in your browser.
4. Tap Dogs, Cats, Food or Accessories. Pages open in the same browser tab.
5. The category-page brand/logo links return to index.html. The menu also links to all pages.

CATEGORY PAGE FEATURES
- Responsive layout based on the supplied test.zip templates.
- Search filters the visible product cards.
- Category tiles and filter chips filter products.
- Inquiry buttons open a quick WhatsApp & Call inquiry modal for each item.
- Favourite buttons toggle their selected state.
- Menu opens links to Home, Dogs, Cats, Food and Accessories.

FILES
index.html                 Original homepage preserved from main.zip.
dogs.html                  Replaced with the Dogs page from test.zip, integrated into the site.
cats.html                  Replaced with the Cats page from test.zip, integrated into the site.
food.html                  Replaced with the Food page from test.zip, integrated into the site.
accessories.html           Replaced with the Accessories page from test.zip, integrated into the site.
css/category.css           Original shared category stylesheet retained.
images/                    Original images folder retained.

NOTES
- The original homepage, its inline styles/scripts, and the remaining main.zip files are preserved.
- Category product photos are served from Unsplash and need an internet connection.
- Cart has been removed; all category pages are mobile-optimized with direct Inquiry support.

- Prices and ratings removed from dogs.html, cats.html, food.html, and accessories.html.
- Added details.html with demo product/animal profiles and direct WhatsApp/Call inquiry.


GOOGLE REVIEWS SECTION (V3 UPDATE)
- The homepage footer now retains the Facebook, YouTube, Instagram and WhatsApp panel.
- The old shop-information card and Quick Links panel have been removed from the footer.
- A Google Reviews panel has been added. Its View Reviews button opens an on-page dialog and does not redirect visitors away from the website.
- Live Google review text, ratings and customer photos are not populated yet. They require authorized Google Business Profile API access and a secure server-side integration. Do not place private API credentials in frontend HTML/JavaScript.


GOOGLE BUSINESS PROFILE REVIEWS - SECURE INTEGRATION

WHAT IS INCLUDED
- Animated, mobile-responsive Google reviews dialog in index.html.
- Rating summary, reviewer name, star rating, review text, date, optional owner reply, rating filter and paginated Load more button.
- Reviews open and remain inside the website; no Google Maps redirect is used by the review cards.
- A Node.js backend proxy in server/server.js keeps OAuth secrets off the public website.
- The backend requests 50 reviews per page from the verified Google Business Profile Reviews API.

IMPORTANT: LIVE GOOGLE DATA IS NOT YET AUTHENTICATED
The code is prepared, but it cannot display live Google reviews until the business owner completes Google's API access and OAuth setup and the hosting server is configured. The old public profile share URL is not an OAuth credential or a Business Profile location ID.

GOOGLE REQUIREMENTS
1. The Google Business Profile location must be verified and managed by the Google account used for OAuth.
2. Request and receive access to the Google Business Profile APIs for a Google Cloud project.
3. Enable the Business Profile API and configure an OAuth consent screen and OAuth client.
4. Authorize the owner account with the scope https://www.googleapis.com/auth/business.manage and obtain a refresh token.
5. Find the account ID and verified location ID for Balaji Pet Shop & Dog Kennel - Lucknow.
6. Deploy this Node server on a host that supports Node.js. Set the five GOOGLE_* environment variables from server/.env.example in the host's private environment settings. Do not publish the .env file or send secrets in chat.
7. Serve the website and /api/google-reviews through the same domain (or configure a secure same-origin reverse proxy).

RUNNING LOCALLY (FOR A DEVELOPER)
1. Install Node.js 18 or newer.
2. Open a terminal in the server folder and run: npm install
3. Copy .env.example to .env and fill in the credentials privately.
4. Run: npm start
5. Open http://localhost:3000/index.html
Without credentials, the website shows a clear connection setup message instead of fake reviews.

DATA AND PHOTO LIMITATIONS
- The Business Profile Reviews API returns paginated review data (up to 50 per page), including rating, reviewer, comment and owner reply when present.
- The review-list endpoint does not provide customer-uploaded review photos. This build does not invent or substitute photos.
- Google Places API is not used because it returns at most five reviews and has separate billing requirements.
- Google may require attribution and policy-compliant display of review content. The UI displays reviewer attribution alongside each review.

OFFLINE TESTING
The animated UI can be opened offline, but actual Google reviews require an internet connection and the configured backend. Opening index.html directly from a phone file manager does not run the Node backend.

LATEST UPDATE - CONTACT MENU & SOCIAL FOOTER
--------------------------------------------
- The homepage header Contact Us button now opens an animated contact panel.
- The mobile navigation Contact item opens the same contact panel.
- Call Us and WhatsApp use the shop number already present in the project: +91 77558 40778.
- Visit Us opens the existing Balaji Pet Shop Alambagh/Lucknow Google Maps search.
- Email Us is shown but intentionally disabled until the shop's correct email address is provided. No email address has been invented.
- The footer now has a Follow Us on panel with Facebook, YouTube, Instagram and WhatsApp labels, alongside the Google Reviews card.
- Instagram and WhatsApp links remain configured. Facebook and YouTube links remain placeholders until their profile URLs are supplied.
- The displayed 4.9 (61 Reviews) figure is the value shown in the supplied design reference; it is not a live Google API value. Live Google review retrieval still requires the server-side Google Business Profile API connection described earlier.
- Only index.html and this README were changed for this update. Category pages and shared category styling were left unchanged.
