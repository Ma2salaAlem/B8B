# Gojo · Stays, events and tours in Ethiopia

## File structure

```text
Gojo/
├── app/
│   ├── page.tsx               App Router entry for /
│   ├── layout.tsx             Metadata and global stylesheet
│   ├── icon.svg               Gojo mark
│   ├── travel.css             Themes, event cards and tour directory
│   ├── account.css            Woven borders, account controls and responsive login
│   └── globals.css            Tailwind theme, responsive layouts and motion
├── components/
│   ├── Gojo.tsx             Stays, Events, Tours, Saved and My Bookings
│   ├── TiletBorder.tsx        Repeating SVG borders and woven footer background
│   ├── AuthModal.tsx          Login, registration, demo codes and password reset
│   ├── AccountFields.tsx      Account type, password and profile settings
│   ├── Navigation.tsx         Navigation and language and currency menus
│   ├── Hero.tsx               Destination gallery
│   ├── SearchBar.tsx          Search fields and mobile search dialog
│   ├── Calendar.tsx           Check-in and check-out picker
│   ├── CategoryBar.tsx        Category strip and filters
│   ├── PropertyGrid.tsx       Cards, wish list and swipeable carousels
│   ├── Guest.tsx              Stay details, demo checkout and confirmation
│   ├── Amounts.tsx            Nightly prices, taxes, fees and receipts
│   ├── Atlas.tsx              District selector and interactive sample map
│   ├── Mail.tsx               Local conversations and simulated host replies
│   ├── StayTools.tsx          Quick filters and private listing drafts
│   ├── ActivityBooking.tsx    Hike, event and tour checkout
│   ├── Payment.tsx            Shared payment options and demo receipt
│   ├── Discover.tsx           Events, operator filters, itineraries and enquiries
│   └── Shared.tsx             Logo, woven motif, dialog and guest counter
├── lib/
│   ├── stays.ts               19 bilingual listings, amenities and Lucide icons
│   ├── locale.tsx             Preferences, labels and browser storage
│   ├── theme.ts               Initial color scheme and stored theme preference
│   ├── account.ts             Demo profile, initials and phone number validation
│   ├── experiences.ts         Bilingual events, trail facts and operator profiles
│   ├── packages.ts            Itineraries, prices and tour matching
│   └── booking.ts             Search, date checks, availability and pricing
├── public/images/             51 local WebP images
├── next.config.ts             Local build settings
├── postcss.config.mjs         Tailwind CSS v4 PostCSS plugin
├── tsconfig.json              Strict TypeScript
├── package.json               Scripts and dependencies
├── package-lock.json          Pinned dependency tree
├── THIRD-PARTY-NOTICES.txt    Licenses for bundled fonts and UI libraries
└── ASSETS.md                  Image credits, paths and generation prompts
```

## Tailwind configuration

Edit [app/globals.css](app/globals.css) for the Tailwind v4 theme. [postcss.config.mjs](postcss.config.mjs) loads `@tailwindcss/postcss`. Components can use utilities such as `bg-forest`, `text-rust` and `shadow-glass`. The header logo is in [Shared.tsx](components/Shared.tsx).

[TiletBorder.tsx](components/TiletBorder.tsx) draws the woven SVG bands beneath the navigation (10px), on the hero (9px), in dialogs (8px) and above the footer (18px). Its diamond and cross motifs repeat at a fixed size across the screen. [account.css](app/account.css) sets the footer background pattern to 6.7% opacity.

```css
@import "tailwindcss";
@import "@fontsource-variable/plus-jakarta-sans/wght.css";
@import "@fontsource-variable/noto-sans-ethiopic/wght.css";
@import "@fontsource-variable/lora/wght-italic.css";

@theme {
  --color-paper: #faf9f6;
  --color-obsidian: #0f1115;
  --color-forest: #1b4332;
  --color-gold: #d4af37;
  --color-rust: #b85d3b;
  --color-ink: #182921;
  --color-muted: #626b65;
  --color-line: #e2e4dc;
  --color-sage: #edf3ec;
  --color-honey: #ffda88;
  --font-sans: "Plus Jakarta Sans Variable", "Noto Sans Ethiopic Variable", system-ui, sans-serif;
  --font-accent: "Lora Variable", "Noto Sans Ethiopic Variable", Georgia, serif;
  --shadow-glass: 0 10px 32px #172a2016, 0 2px 6px #162e2210;
}
```

## Open the preview

Double-click the separately supplied `Gojo.html` to open the interactive demo in a modern web browser. Its scripts, styles, fonts and images are embedded. If a preview pane blocks JavaScript, open the file directly in Edge, Chrome, Firefox or Safari.

## Run the Next.js project

Install Node.js 20.9 or later and npm. Extract the ZIP and open a terminal in the Gojo directory that contains `package.json`. Use the following commands in Windows PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [the development server](http://127.0.0.1:3101/). On macOS or Linux use `npm` in place of `npm.cmd`. No environment variables, API keys or accounts are required. The dependency install needs internet access.

For a local production build, run the following commands with port 3100 free.

```powershell
npm.cmd run build
npm.cmd start
```

The [production preview](http://127.0.0.1:3100/) binds to this computer only. Press Ctrl+C in its terminal to stop it.

## Explore the demo

1. Choose **Neighborhoods → Bole** or search for a city and two future dates. Select **Map** to open a price pin. On a phone, tap **Where to?** to open all fields.
2. Open Bole Skyline Penthouse. Browse the three images, save the stay with the heart and review the nightly price, cleaning fee and service fee.
3. Continue to checkout, choose a payment option and use the sample code **482136**. Open the confirmation to message the host. Find the reservation in **My Bookings**. Cancel it to make those dates available again.
4. Switch between English and አማርኛ using the globe. Use the currency menu to switch ETB and USD. Open the profile icon to reach **Saved** and **My Bookings**.
5. Choose **Stays** and **All stays** to browse the seven categories. Swipe the categories or use the arrows to see more. Use Filters for beds, prices and amenities.

6. Open **Events → Hiking** to browse five trails. Filter by difficulty and duration. Choose **Join Hike** to set a start date, change the group size and simulate checkout.
7. Under **Tours**, choose a tour type and a region. **View Packages** shows only matching packages, ordered by price per traveler. Choose one to see each day's plan and inclusions, then select **Book now**. Activity totals use the package price times the group size.
8. Use **Contact Operator** to edit and copy an enquiry. The external contact page needs internet access. No message is sent automatically. Gojo follows your device theme until you choose a mode with the sun and moon switch. Your browser remembers that choice when storage is available.
9. Direct links on the local production preview include [Events](http://127.0.0.1:3100/#events), [Hiking](http://127.0.0.1:3100/#hiking) and [Tours](http://127.0.0.1:3100/#tours).

## Try the demo account

Open the profile icon at the top right. Choose **Sign Up** and then **Traveler / Guest** or **Host / Tour Operator**. Add a display name to personalize the avatar. Use made-up details throughout.

- For phone access leave the prefix at +251 and enter a nine-digit sample number. Enter any six digits on the next screen. No SMS is sent.
- For email access use a sample address such as `guest@example.com` and a made-up password of six or more characters. **Forgot Password?** simulates a reset with any six digits and a new demo password. No email is sent.
- **Continue with Google** and **Continue with Apple** create a local demonstration profile without contacting the providers.
- Refresh to check the initials, then open **Profile Settings** to change the display name or role. **Log Out** removes the session. Guest bookings and favorites remain in this browser.

The local session contains only a display name, role and sign-in method. A blank name on email access defaults to a name derived from the part before the @ sign. Passwords and codes are never stored. This prototype has no server-side accounts or access control. Roles do not grant privileges. Real authentication would require an identity service.

## Scope and editing

- The 12 fictional properties span ten Ethiopian destinations. All hosts, verification badges, ratings, prices and availability are sample data. The imagery was generated for this concept. See [ASSETS.md](ASSETS.md).
- Prices are stored in ETB. The illustrative conversion uses 160 ETB per USD. The sample quote applies 15% VAT to the nightly subtotal. The original 12 stays also include a cleaning fee and an 8% service fee. City homes have neither fee. Older receipts keep their recorded totals. USD displays are rounded to cents. Edit [lib/booking.ts](lib/booking.ts) to change pricing.
- The localized date picker uses the Gregorian calendar. Review Amharic copy with a fluent editor before public launch.
- Telebirr, CBE Birr, M-Pesa, bank transfer, Chapa and Visa / Mastercard are simulated payment options. The app collects no card numbers or wallet credentials, moves no money and creates no live reservations.
- Map pins and directions are illustrative. Host replies are simulated on this device. The browser stores listing drafts, sample chats, saved stays, trips and preferences locally when permitted. They are separate for each browser, port and offline file. There is no shared booking database, identity service or live inventory.
- To replace a listing, edit [lib/stays.ts](lib/stays.ts) and its three WebP files in [public/images](public/images). The naming scheme is `<listing ID>-<image index>.webp` with indexes 0 to 2. The additional city homes reuse existing photos through the gallery mapping in `lib/stays.ts`. The separate HTML preview is a snapshot. Edit the Next.js source and use the development server for ongoing changes.

## Destination and contact references

The listings use real destinations with fictional prices, sample dates, approximate elevations and illustrative itineraries. They are unsuitable for route planning or checking current access. Elevations indicate a point along a route, with no claim about elevation gain. Wildlife sightings vary.

- For Entoto and Wenchi, see [Encyclopaedia Aethiopica on Entoto](https://www.habeshahistory.com/encyclopedia/ntotto-p0355-b-y2270-v2), [Visit Ethiopia on Wenchi](https://www.visitethiopia.et/space/wonchi-crater-lake) and the [Ministry of Agriculture lake inventory](https://www.moa.gov.et/wp-content/uploads/2025/09/FINAL_VERSION_FAMP.pdf#page=328).
- For park landscapes, see the [Simien Mountains trekking guide](https://www.africanworldheritagesites.org/assets/files/Trekking_Guide_to_Simien_Mountains_National_Park.pdf#page=8) and [Bale Mountains National Park](https://balemountains.org/the-park/). The [Oromia Tourism Commission](https://oromiatourismcommission.et/destinations/mumbai/) describes the Portuguese Bridge above the Jemma gorge.
- Contact links lead to [Awaze Tours](https://www.awazetours.com/about.html), [Rotate Ethiopia Tours](https://www.rotateethiopiatours.com/contact-us/), [Alpha's 2merkato business listing](https://www.2merkato.com/directory/17112-alpha-tour-and-travel-agency) and [Ethio Hiking](https://ethiohikingtours.com/contact-us/). These links provide contact information only. Gojo has no operator partnerships or verification process. The verification badges, ratings, prices and package details are demo content.
