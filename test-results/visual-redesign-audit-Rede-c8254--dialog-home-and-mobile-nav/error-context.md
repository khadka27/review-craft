# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual/redesign-audit.spec.ts >> Redesigned Editor Multi-Viewport Screenshot & UX Audit >> verifies authentic local brand logos across mega menus, directory, studio dialog, home, and mobile nav
- Location: tests/visual/redesign-audit.spec.ts:280:3

# Error details

```
Test timeout of 45000ms exceeded.
```

```
Error: locator.click: Test timeout of 45000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Chat Platforms' })

```

# Page snapshot

```yaml
- generic [ref=f3e1]:
  - navigation [ref=f3e2]:
    - generic [ref=f3e4]:
      - link [ref=f3e6] [cursor=pointer]:
        - /url: ""
        - img "ReviewCraft Logo" [ref=f3e7]
      - button "Open main menu" [active] [ref=f3e9]
  - generic [ref=f3e14]:
    - region "Create review mockups for your next design" [ref=f3e15]:
      - generic [ref=f3e17]:
        - generic [ref=f3e18]:
          - generic [ref=f3e19]:
            - generic [ref=f3e20]: Your creative workspace
            - generic [ref=f3e21]: Simulated prototypes for design & testing only
          - heading "Create review mockups for your next design" [level=1] [ref=f3e25]
          - paragraph [ref=f3e26]: Build fictional review cards and testimonial layouts for prototypes, client presentations and UI tests. Choose a template and preview your design in ReviewCraft.
          - generic [ref=f3e27]:
            - link "Create a review card" [ref=f3e28] [cursor=pointer]:
              - /url: review-card-generator
            - link "Browse templates" [ref=f3e31] [cursor=pointer]:
              - /url: platforms/reviews
            - link "Start customizing below ↓" [ref=f3e34] [cursor=pointer]:
              - /url: "#generator-top"
          - paragraph [ref=f3e35]: Browser-based tools · Free to get started · No installation required
        - generic "Popular chat and review platform icons" [ref=f3e37]:
          - generic [ref=f3e38]:
            - generic [ref=f3e39]: Popular Chat & Review Interfaces
            - generic [ref=f3e40]: Drag or hover
          - generic [ref=f3e43]:
            - link [ref=f3e47] [cursor=pointer]:
              - /url: platform/google
              - img "Google Reviews" [ref=f3e48]
            - link [ref=f3e50] [cursor=pointer]:
              - /url: chat/whatsapp
              - img "WhatsApp" [ref=f3e51]
            - link [ref=f3e53] [cursor=pointer]:
              - /url: platform/trustpilot
              - img "Trustpilot" [ref=f3e54]
            - link [ref=f3e56] [cursor=pointer]:
              - /url: chat/discord
              - img "Discord" [ref=f3e57]
            - link [ref=f3e59] [cursor=pointer]:
              - /url: platform/amazon
              - img "Amazon" [ref=f3e60]
            - link [ref=f3e62] [cursor=pointer]:
              - /url: chat/messenger
              - img "Messenger" [ref=f3e63]
            - link [ref=f3e65] [cursor=pointer]:
              - /url: platform/yelp
              - img "Yelp" [ref=f3e66]
            - link [ref=f3e68] [cursor=pointer]:
              - /url: chat/telegram
              - img "Telegram" [ref=f3e69]
            - link [ref=f3e71] [cursor=pointer]:
              - /url: platform/shopify
              - img "Shopify" [ref=f3e72]
            - link [ref=f3e74] [cursor=pointer]:
              - /url: chat/slack
              - img "Slack" [ref=f3e75]
            - link [ref=f3e77] [cursor=pointer]:
              - /url: platform/instagram
              - img "Instagram" [ref=f3e78]
            - link [ref=f3e80] [cursor=pointer]:
              - /url: chat/imessage
              - img "iMessage" [ref=f3e81]
    - main [ref=f3e84]:
      - generic [ref=f3e86]:
        - generic [ref=f3e87]: "Load Example:"
        - button "Restaurant" [ref=f3e90] [cursor=pointer]
        - button "SaaS Product" [ref=f3e91] [cursor=pointer]
        - button "Dental / Clinic" [ref=f3e92] [cursor=pointer]
        - button "Long Text QA" [ref=f3e93] [cursor=pointer]
        - button "Large Text QA" [ref=f3e94] [cursor=pointer]
        - button "Share Preset" [ref=f3e97] [cursor=pointer]
      - generic [ref=f3e105]:
        - generic [ref=f3e106]:
          - generic [ref=f3e107]:
            - generic [ref=f3e108]: RC
            - button "Switch platform" [ref=f3e109]:
              - generic [ref=f3e110]: Reddit
          - generic [ref=f3e113]:
            - button "Reset mockup" [ref=f3e114]
            - button "Export" [ref=f3e118]
        - main "Live preview workspace" [ref=f3e124]:
          - generic [ref=f3e125]:
            - generic [ref=f3e126]:
              - button [ref=f3e127]
              - button [ref=f3e130]
              - button [ref=f3e133]
            - button "Switch preview to dark mode" [ref=f3e137]
            - button "Toggle device frame" [ref=f3e144]
          - article [ref=f3e164]:
            - generic [ref=f3e166]:
              - img "r/design_systems" [ref=f3e168]
              - generic [ref=f3e169]:
                - generic [ref=f3e170]: r/design_systems
                - generic [ref=f3e172]:
                  - generic [ref=f3e173]: u/alexvance
                  - generic [ref=f3e174]: ·
                  - generic [ref=f3e175]: 1 month ago
            - heading "Outstanding design and build quality" [level=3] [ref=f3e180]
            - paragraph [ref=f3e181]: The review mockup generator works seamlessly for prototyping product landing pages and client feedback presentations.
            - generic [ref=f3e182]:
              - generic [ref=f3e183]: "42"
              - generic [ref=f3e187]: Comments · 7
              - generic [ref=f3e188]: Share · 3
          - generic [ref=f3e189]:
            - button "Zoom out" [ref=f3e190]
            - generic [ref=f3e194]: 39%
            - button "Zoom in" [ref=f3e195]
            - button "Fit" [ref=f3e200]
            - button "Fullscreen preview" [ref=f3e201]
        - generic:
          - region "Mobile property editor" [ref=f3e207]:
            - generic [ref=f3e208]:
              - generic [ref=f3e209]:
                - generic [ref=f3e210]: Content
                - generic [ref=f3e211]: (Peek)
              - generic [ref=f3e213]:
                - button "Expand bottom sheet" [ref=f3e214]
                - button "Collapse bottom sheet" [disabled] [ref=f3e217]
            - generic [ref=f3e221]:
              - generic [ref=f3e222]:
                - generic [ref=f3e223]: Fill with fictional sample
                - button "Randomize" [ref=f3e224]
              - generic [ref=f3e231]:
                - generic [ref=f3e232]: Reviewer / Author Name
                - textbox [ref=f3e233]: Alex Vance
              - generic [ref=f3e234]:
                - generic [ref=f3e235]: Username / Role
                - textbox [ref=f3e236]: alexvance
              - generic [ref=f3e237]:
                - generic [ref=f3e238]:
                  - generic [ref=f3e239]: Rating
                  - generic [ref=f3e240]: 5 / 5
                - slider [ref=f3e241]: "5"
              - generic [ref=f3e242]:
                - generic [ref=f3e243]: Headline / Title
                - textbox [ref=f3e244]: Outstanding design and build quality
              - generic [ref=f3e245]:
                - generic [ref=f3e246]: Review / Post Body
                - textbox [ref=f3e247]: The review mockup generator works seamlessly for prototyping product landing pages and client feedback presentations.
              - generic [ref=f3e248]:
                - generic [ref=f3e249]:
                  - generic [ref=f3e250]: Likes
                  - spinbutton [ref=f3e251]: "42"
                - generic [ref=f3e252]:
                  - generic [ref=f3e253]: Replies
                  - spinbutton [ref=f3e254]: "7"
                - generic [ref=f3e255]:
                  - generic [ref=f3e256]: Shares
                  - spinbutton [ref=f3e257]: "3"
          - navigation "Mobile editor sections" [ref=f3e258]:
            - button "Content" [ref=f3e259]
            - button "Design" [ref=f3e264]
            - button "Device" [ref=f3e272]
            - button "Media" [ref=f3e276]
            - button "Settings" [ref=f3e282]
    - generic [ref=f3e287]:
      - region "Start with a familiar platform." [ref=f3e288]:
        - generic [ref=f3e289]:
          - generic [ref=f3e290]:
            - generic [ref=f3e291]:
              - paragraph [ref=f3e292]: Featured Platforms
              - heading "Start with a familiar platform." [level=2] [ref=f3e293]
            - link "Browse all 117 templates" [ref=f3e294] [cursor=pointer]:
              - /url: platforms
          - generic [ref=f3e297]:
            - link "Google Reviews Business Reviews" [ref=f3e298] [cursor=pointer]:
              - /url: platform/google
              - generic [ref=f3e301]:
                - generic [ref=f3e302]: Google Reviews
                - generic [ref=f3e303]: Business Reviews
            - link "Amazon E-Commerce" [ref=f3e304] [cursor=pointer]:
              - /url: platform/amazon
              - generic [ref=f3e307]:
                - generic [ref=f3e308]: Amazon
                - generic [ref=f3e309]: E-Commerce
            - link "Trustpilot Business Reviews" [ref=f3e310] [cursor=pointer]:
              - /url: platform/trustpilot
              - generic [ref=f3e313]:
                - generic [ref=f3e314]: Trustpilot
                - generic [ref=f3e315]: Business Reviews
            - link "WhatsApp Chat Messaging" [ref=f3e316] [cursor=pointer]:
              - /url: chat/whatsapp
              - generic [ref=f3e319]:
                - generic [ref=f3e320]: WhatsApp Chat
                - generic [ref=f3e321]: Messaging
            - link "Instagram Social Media" [ref=f3e322] [cursor=pointer]:
              - /url: platform/instagram
              - generic [ref=f3e325]:
                - generic [ref=f3e326]: Instagram
                - generic [ref=f3e327]: Social Media
            - link "Messenger Chat Messaging" [ref=f3e328] [cursor=pointer]:
              - /url: chat/messenger
              - generic [ref=f3e331]:
                - generic [ref=f3e332]: Messenger Chat
                - generic [ref=f3e333]: Messaging
            - link "Telegram Chat Messaging" [ref=f3e334] [cursor=pointer]:
              - /url: chat/telegram
              - generic [ref=f3e337]:
                - generic [ref=f3e338]: Telegram Chat
                - generic [ref=f3e339]: Messaging
            - link "Discord DM Chat Messaging" [ref=f3e340] [cursor=pointer]:
              - /url: chat/discord
              - generic [ref=f3e343]:
                - generic [ref=f3e344]: Discord DM Chat
                - generic [ref=f3e345]: Messaging
            - link "YouTube Social Media" [ref=f3e346] [cursor=pointer]:
              - /url: platform/youtube
              - generic [ref=f3e349]:
                - generic [ref=f3e350]: YouTube
                - generic [ref=f3e351]: Social Media
            - link "Shopify E-Commerce" [ref=f3e352] [cursor=pointer]:
              - /url: platform/shopify
              - generic [ref=f3e355]:
                - generic [ref=f3e356]: Shopify
                - generic [ref=f3e357]: E-Commerce
            - link "Airbnb Travel & Hospitality" [ref=f3e358] [cursor=pointer]:
              - /url: platform/airbnb
              - generic [ref=f3e361]:
                - generic [ref=f3e362]: Airbnb
                - generic [ref=f3e363]: Travel & Hospitality
            - link "Apple App Store Apps & Entertainment" [ref=f3e364] [cursor=pointer]:
              - /url: platform/appstore
              - generic [ref=f3e367]:
                - generic [ref=f3e368]: Apple App Store
                - generic [ref=f3e369]: Apps & Entertainment
      - region "Find the perfect starting point." [ref=f3e370]:
        - generic [ref=f3e371]:
          - generic [ref=f3e372]:
            - generic [ref=f3e373]:
              - paragraph [ref=f3e374]: EXPLORE THE ECOSYSTEM
              - heading "Find the perfect starting point." [level=2] [ref=f3e375]
              - paragraph [ref=f3e376]: Explore platform-inspired interface templates across review, messaging, social media, e-commerce and other supported categories.
            - searchbox "Search platforms, templates and tools" [ref=f3e379]
          - tablist "Platform categories" [ref=f3e380]:
            - tab "All Platforms 117" [selected] [ref=f3e381] [cursor=pointer]:
              - generic [ref=f3e382]: All Platforms
              - generic [ref=f3e383]: "117"
            - tab "Business Reviews 13" [ref=f3e384] [cursor=pointer]:
              - generic [ref=f3e385]: Business Reviews
              - generic [ref=f3e386]: "13"
            - tab "Messaging 11" [ref=f3e387] [cursor=pointer]:
              - generic [ref=f3e388]: Messaging
              - generic [ref=f3e389]: "11"
            - tab "Social Media 13" [ref=f3e390] [cursor=pointer]:
              - generic [ref=f3e391]: Social Media
              - generic [ref=f3e392]: "13"
            - tab "E-Commerce 17" [ref=f3e393] [cursor=pointer]:
              - generic [ref=f3e394]: E-Commerce
              - generic [ref=f3e395]: "17"
            - tab "Software & B2B 5" [ref=f3e396] [cursor=pointer]:
              - generic [ref=f3e397]: Software & B2B
              - generic [ref=f3e398]: "5"
            - tab "Travel & Hospitality 5" [ref=f3e399] [cursor=pointer]:
              - generic [ref=f3e400]: Travel & Hospitality
              - generic [ref=f3e401]: "5"
            - tab "Apps & Entertainment 4" [ref=f3e402] [cursor=pointer]:
              - generic [ref=f3e403]: Apps & Entertainment
              - generic [ref=f3e404]: "4"
            - tab "Employment & Careers 2" [ref=f3e405] [cursor=pointer]:
              - generic [ref=f3e406]: Employment & Careers
              - generic [ref=f3e407]: "2"
            - tab "Local Services 1" [ref=f3e408] [cursor=pointer]:
              - generic [ref=f3e409]: Local Services
              - generic [ref=f3e410]: "1"
            - tab "Financial Sandboxes 39" [ref=f3e411] [cursor=pointer]:
              - generic [ref=f3e412]: Financial Sandboxes
              - generic [ref=f3e413]: "39"
            - tab "Invoice Demos 3" [ref=f3e414] [cursor=pointer]:
              - generic [ref=f3e415]: Invoice Demos
              - generic [ref=f3e416]: "3"
            - link "AI Generator" [ref=f3e417] [cursor=pointer]:
              - /url: ai-generator
          - generic [ref=f3e420]:
            - link "Google Reviews Google Maps review card with 5-star rating, Local Guide badge, photo thumbnails, and owner reply. Business Reviews Open template" [ref=f3e421] [cursor=pointer]:
              - /url: platform/google
              - generic [ref=f3e426]:
                - heading "Google Reviews" [level=3] [ref=f3e428]
                - paragraph [ref=f3e431]: Google Maps review card with 5-star rating, Local Guide badge, photo thumbnails, and owner reply.
              - generic [ref=f3e432]:
                - generic [ref=f3e433]: Business Reviews
                - generic [ref=f3e434]: Open template
            - link "Amazon Amazon verified product review card with orange stars, product variation line, and helpful count. E-Commerce Open template" [ref=f3e435] [cursor=pointer]:
              - /url: platform/amazon
              - generic [ref=f3e440]:
                - heading "Amazon" [level=3] [ref=f3e442]
                - paragraph [ref=f3e445]: Amazon verified product review card with orange stars, product variation line, and helpful count.
              - generic [ref=f3e446]:
                - generic [ref=f3e447]: E-Commerce
                - generic [ref=f3e448]: Open template
            - link "Trustpilot Trustpilot emerald star-tile review card with verified order context and company response block. Business Reviews Open template" [ref=f3e449] [cursor=pointer]:
              - /url: platform/trustpilot
              - generic [ref=f3e454]:
                - heading "Trustpilot" [level=3] [ref=f3e456]
                - paragraph [ref=f3e459]: Trustpilot emerald star-tile review card with verified order context and company response block.
              - generic [ref=f3e460]:
                - generic [ref=f3e461]: Business Reviews
                - generic [ref=f3e462]: Open template
            - link "Yelp Yelp consumer review card with red star badges, reviewer city/stat counts, and photo strip. Business Reviews Open template" [ref=f3e463] [cursor=pointer]:
              - /url: platform/yelp
              - generic [ref=f3e468]:
                - heading "Yelp" [level=3] [ref=f3e470]
                - paragraph [ref=f3e473]: Yelp consumer review card with red star badges, reviewer city/stat counts, and photo strip.
              - generic [ref=f3e474]:
                - generic [ref=f3e475]: Business Reviews
                - generic [ref=f3e476]: Open template
            - link "WhatsApp Chat WhatsApp mobile & web chat layout with wallpaper pattern, double-check ticks, reply quotes, and composer. Messaging Open template" [ref=f3e477] [cursor=pointer]:
              - /url: chat/whatsapp
              - generic [ref=f3e482]:
                - heading "WhatsApp Chat" [level=3] [ref=f3e484]
                - paragraph [ref=f3e487]: WhatsApp mobile & web chat layout with wallpaper pattern, double-check ticks, reply quotes, and composer.
              - generic [ref=f3e488]:
                - generic [ref=f3e489]: Messaging
                - generic [ref=f3e490]: Open template
            - link "Messenger Chat Facebook Messenger conversation UI with signature vibrant blue outgoing bubbles and quick reactions. Messaging Open template" [ref=f3e491] [cursor=pointer]:
              - /url: chat/messenger
              - generic [ref=f3e496]:
                - heading "Messenger Chat" [level=3] [ref=f3e498]
                - paragraph [ref=f3e501]: Facebook Messenger conversation UI with signature vibrant blue outgoing bubbles and quick reactions.
              - generic [ref=f3e502]:
                - generic [ref=f3e503]: Messaging
                - generic [ref=f3e504]: Open template
            - link "Instagram DM Chat Instagram Direct chat thread with gradient purple/blue outgoing bubbles and compact header actions. Messaging Open template" [ref=f3e505] [cursor=pointer]:
              - /url: chat/instagram
              - generic [ref=f3e510]:
                - heading "Instagram DM Chat" [level=3] [ref=f3e512]
                - paragraph [ref=f3e515]: Instagram Direct chat thread with gradient purple/blue outgoing bubbles and compact header actions.
              - generic [ref=f3e516]:
                - generic [ref=f3e517]: Messaging
                - generic [ref=f3e518]: Open template
            - link "Discord DM Chat Discord direct message thread with flat grouped messages, dark slate chrome, and emoji pills. Messaging Open template" [ref=f3e519] [cursor=pointer]:
              - /url: chat/discord
              - generic [ref=f3e524]:
                - heading "Discord DM Chat" [level=3] [ref=f3e526]
                - paragraph [ref=f3e529]: Discord direct message thread with flat grouped messages, dark slate chrome, and emoji pills.
              - generic [ref=f3e530]:
                - generic [ref=f3e531]: Messaging
                - generic [ref=f3e532]: Open template
            - link "Instagram Instagram feed post and comment thread UI with square/portrait media frame and caption. Social Media Open template" [ref=f3e533] [cursor=pointer]:
              - /url: platform/instagram
              - generic [ref=f3e538]:
                - heading "Instagram" [level=3] [ref=f3e540]
                - paragraph [ref=f3e543]: Instagram feed post and comment thread UI with square/portrait media frame and caption.
              - generic [ref=f3e544]:
                - generic [ref=f3e545]: Social Media
                - generic [ref=f3e546]: Open template
            - link "X / Twitter X timeline post with reply, repost, like, bookmark, and view engagement counters. Social Media Open template" [ref=f3e547] [cursor=pointer]:
              - /url: platform/twitter
              - generic [ref=f3e552]:
                - heading "X / Twitter" [level=3] [ref=f3e554]
                - paragraph [ref=f3e557]: X timeline post with reply, repost, like, bookmark, and view engagement counters.
              - generic [ref=f3e558]:
                - generic [ref=f3e559]: Social Media
                - generic [ref=f3e560]: Open template
            - link "TikTok TikTok vertical creator overlay and side-rail comment preview. Social Media Open template" [ref=f3e561] [cursor=pointer]:
              - /url: platform/tiktok
              - generic [ref=f3e566]:
                - heading "TikTok" [level=3] [ref=f3e568]
                - paragraph [ref=f3e571]: TikTok vertical creator overlay and side-rail comment preview.
              - generic [ref=f3e572]:
                - generic [ref=f3e573]: Social Media
                - generic [ref=f3e574]: Open template
            - link "YouTube YouTube video watch comment thread with pinned creator heart and thumbs-up counters. Social Media Open template" [ref=f3e575] [cursor=pointer]:
              - /url: platform/youtube
              - generic [ref=f3e580]:
                - heading "YouTube" [level=3] [ref=f3e582]
                - paragraph [ref=f3e585]: YouTube video watch comment thread with pinned creator heart and thumbs-up counters.
              - generic [ref=f3e586]:
                - generic [ref=f3e587]: Social Media
                - generic [ref=f3e588]: Open template
            - link "Shopify Modern DTC storefront product review widget compatible with Shopify themes. E-Commerce Open template" [ref=f3e589] [cursor=pointer]:
              - /url: platform/shopify
              - generic [ref=f3e594]:
                - heading "Shopify" [level=3] [ref=f3e596]
                - paragraph [ref=f3e599]: Modern DTC storefront product review widget compatible with Shopify themes.
              - generic [ref=f3e600]:
                - generic [ref=f3e601]: E-Commerce
                - generic [ref=f3e602]: Open template
            - link "Airbnb Airbnb guest stay review card with host-location metadata, tenure badge, and star row. Travel & Hospitality Open template" [ref=f3e603] [cursor=pointer]:
              - /url: platform/airbnb
              - generic [ref=f3e608]:
                - heading "Airbnb" [level=3] [ref=f3e610]
                - paragraph [ref=f3e613]: Airbnb guest stay review card with host-location metadata, tenure badge, and star row.
              - generic [ref=f3e614]:
                - generic [ref=f3e615]: Travel & Hospitality
                - generic [ref=f3e616]: Open template
            - link "G2 G2 B2B SaaS review card with coral stars, likes/dislikes structure, and company size badge. Software & B2B Open template" [ref=f3e617] [cursor=pointer]:
              - /url: platform/g2
              - generic [ref=f3e622]:
                - heading "G2" [level=3] [ref=f3e624]
                - paragraph [ref=f3e627]: G2 B2B SaaS review card with coral stars, likes/dislikes structure, and company size badge.
              - generic [ref=f3e628]:
                - generic [ref=f3e629]: Software & B2B
                - generic [ref=f3e630]: Open template
            - link "Apple App Store iOS App Store editorial/classic review card with developer response block. Apps & Entertainment Open template" [ref=f3e631] [cursor=pointer]:
              - /url: platform/appstore
              - generic [ref=f3e636]:
                - heading "Apple App Store" [level=3] [ref=f3e638]
                - paragraph [ref=f3e641]: iOS App Store editorial/classic review card with developer response block.
              - generic [ref=f3e642]:
                - generic [ref=f3e643]: Apps & Entertainment
                - generic [ref=f3e644]: Open template
          - generic [ref=f3e645]:
            - generic [ref=f3e646]:
              - generic [ref=f3e647]:
                - button "Show all 117 platforms" [ref=f3e648] [cursor=pointer]
                - link "View All Platforms" [ref=f3e651] [cursor=pointer]:
                  - /url: platforms
              - paragraph [ref=f3e654]: Showing 16 of 117 matching interfaces
            - navigation "Platform category directories" [ref=f3e655]:
              - generic [ref=f3e656]: "Browse hubs:"
              - link "Social Media UI Mockups" [ref=f3e657] [cursor=pointer]:
                - /url: platforms/social-media
              - link "Messaging & Chat Mockup Tools" [ref=f3e658] [cursor=pointer]:
                - /url: platforms/messaging
              - link "Business Review UI Mockups" [ref=f3e659] [cursor=pointer]:
                - /url: platforms/reviews
              - link "E-Commerce Product Review UI" [ref=f3e660] [cursor=pointer]:
                - /url: platforms/ecommerce
              - link "Employment & Workplace UI Mockups" [ref=f3e661] [cursor=pointer]:
                - /url: platforms/employment
              - link "Software, SaaS & Launch Mockups" [ref=f3e662] [cursor=pointer]:
                - /url: platforms/software
              - link "Local Services & Home Pro UI" [ref=f3e663] [cursor=pointer]:
                - /url: platforms/local-services
              - link "Travel & Hospitality Review UI" [ref=f3e664] [cursor=pointer]:
                - /url: platforms/travel
              - link "Apps, Gaming & Entertainment UI" [ref=f3e665] [cursor=pointer]:
                - /url: platforms/entertainment
              - link "Payment Educational Sandboxes" [ref=f3e666] [cursor=pointer]:
                - /url: platforms/payments
              - link "Sample Invoice & Document Mockups" [ref=f3e667] [cursor=pointer]:
                - /url: platforms/invoices
    - region "Everything you need to bring an interface to life." [ref=f3e668]:
      - generic [ref=f3e669]:
        - generic [ref=f3e670]:
          - paragraph [ref=f3e671]: WORKSPACE CAPABILITIES
          - heading "Everything you need to bring an interface to life." [level=2] [ref=f3e672]
          - paragraph [ref=f3e673]: Structured controls, multi-platform tokens, responsive device frames, and crisp local exports designed into one unified workspace.
        - generic [ref=f3e674]:
          - generic [ref=f3e675]:
            - generic [ref=f3e676]:
              - generic [ref=f3e677]:
                - generic [ref=f3e678]:
                  - generic [ref=f3e679]: Properties
                  - generic [ref=f3e681]: Live
                - generic [ref=f3e682]:
                  - generic [ref=f3e683]: Star Rating
                  - generic [aria-hidden] [ref=f3e684]:
                    - generic [ref=f3e685]: ★
                    - generic [ref=f3e686]: ★
                    - generic [ref=f3e687]: ★
                    - generic [ref=f3e688]: ★
                    - generic [ref=f3e689]: ★
                - generic [ref=f3e690]:
                  - generic [ref=f3e691]: Viewport
                  - generic [ref=f3e692]:
                    - generic [ref=f3e693]: 390px
                    - generic [ref=f3e694]: Desktop
              - generic [ref=f3e695]:
                - generic [ref=f3e696]:
                  - generic [ref=f3e699]:
                    - generic [ref=f3e700]: Jordan Blake
                    - generic [ref=f3e701]: Sample Review Layout
                  - generic [ref=f3e702]: Simulated
                - paragraph [ref=f3e703]: “Clean typography hierarchy and readable contrast across narrow mobile layouts.”
            - generic [ref=f3e704]:
              - heading "Interactive customization" [level=3] [ref=f3e705]
              - paragraph [ref=f3e706]: Adjust supported content, typography, colors, images and interface properties through an intuitive visual workspace with live undo and redo history.
          - generic [ref=f3e733]:
            - heading "Multi-platform design" [level=3] [ref=f3e734]
            - paragraph [ref=f3e735]: Explore interface patterns from a growing collection of 117 supported review, messaging, social, e-commerce and travel platforms.
          - generic [ref=f3e736]:
            - generic [ref=f3e737]:
              - generic [ref=f3e738]: 390px
              - generic [ref=f3e745]: Desktop 1440px
            - generic [ref=f3e752]:
              - heading "Responsive previews" [level=3] [ref=f3e753]
              - paragraph [ref=f3e754]: Evaluate line wrapping, header spacing, and device bezels across mobile, tablet, and desktop frames.
          - generic [ref=f3e755]:
            - generic [ref=f3e756]:
              - generic [ref=f3e757]: Export Image
              - generic [ref=f3e762]:
                - generic [ref=f3e763]: PNG
                - generic [ref=f3e764]: JPEG
                - generic [ref=f3e765]: WEBP
            - generic [ref=f3e766]:
              - heading "High-quality exports" [level=3] [ref=f3e767]
              - paragraph [ref=f3e768]: Save clearly labeled visual demonstrations in PNG, JPEG, or WebP for Figma slides, documentation, and classroom decks.
          - generic [ref=f3e769]:
            - generic [ref=f3e770]:
              - generic [ref=f3e771]: Light
              - generic [ref=f3e775]: Dark
            - generic [ref=f3e779]:
              - heading "Theme customization" [level=3] [ref=f3e780]
              - paragraph [ref=f3e781]: Switch between light and dark preview themes to check contrast compliance across platform design systems.
          - generic [ref=f3e782]:
            - generic [ref=f3e783]:
              - heading "Browser-based workspace — zero installation required" [level=3] [ref=f3e784]
              - paragraph [ref=f3e785]: Open any template directly in your web browser, save drafts locally via browser storage, and export graphics client-side without installing plugins or creating an account.
            - generic [ref=f3e786]:
              - generic [ref=f3e787]: No Sign-Up
              - generic [ref=f3e790]: Client-Side Export
              - generic [ref=f3e793]: Local Drafts
    - region "A better way to explore digital interfaces." [ref=f3e796]:
      - generic [ref=f3e798]:
        - generic [ref=f3e799]:
          - paragraph [ref=f3e800]: WHAT IS REVIEWCRAFT?
          - heading "A better way to explore digital interfaces." [level=2] [ref=f3e801]
          - generic [ref=f3e802]:
            - paragraph [ref=f3e803]: ReviewCraft is an independent, browser-based visual prototyping platform that brings customizable interface templates, interactive previews and educational resources into one creative workspace.
            - paragraph [ref=f3e804]: Explore review layouts, messaging interfaces, social media compositions, marketplace components and other digital interface patterns without rebuilding every component from scratch.
            - paragraph [ref=f3e805]: Whether you're designing a new product, testing responsive layouts or preparing an educational demonstration, ReviewCraft provides a practical starting point for visual experimentation.
          - link "Learn About ReviewCraft" [ref=f3e807] [cursor=pointer]:
            - /url: about
        - generic [ref=f3e811]:
          - generic [ref=f3e812]:
            - generic [ref=f3e813]: Interface Anatomy · Layered Components
            - generic [ref=f3e814]: Real-shaped copy vs Lorem Ipsum
          - generic [ref=f3e815]:
            - generic [ref=f3e816]:
              - generic [ref=f3e817]:
                - generic [ref=f3e818]: AL
                - generic [ref=f3e819]:
                  - generic [ref=f3e820]: Alex Lin · Prototype
                  - generic [ref=f3e821]: Profile & Metadata Slot
              - generic [ref=f3e822]: 1 · Header
            - generic [ref=f3e823]:
              - generic [aria-hidden] [ref=f3e824]:
                - text: ★★★★★
                - generic [ref=f3e825]: "5.0"
              - generic [ref=f3e826]: 2 · Rating Scale
            - generic [ref=f3e827]:
              - generic [ref=f3e828]:
                - generic [ref=f3e829]: 3 · Line-Length & Wrapping Test
                - generic [ref=f3e830]: 420ch
              - paragraph [ref=f3e831]: Test how realistic customer feedback wraps across compact 390px viewports and desktop testimonial grids.
            - generic [ref=f3e832]:
              - generic [ref=f3e833]: SIMULATED MOCKUP — NOT A REAL REVIEW
              - generic [ref=f3e834]: 4 · Clear Attribution
    - region "From idea to interface in four steps." [ref=f3e835]:
      - generic [ref=f3e836]:
        - generic [ref=f3e837]:
          - paragraph [ref=f3e838]: HOW IT WORKS
          - heading "From idea to interface in four steps." [level=2] [ref=f3e839]
          - paragraph [ref=f3e840]: Move from template selection to responsive verification and crisp image export in minutes.
        - generic [ref=f3e841]:
          - generic [ref=f3e842]:
            - generic [ref=f3e843]:
              - generic [ref=f3e844]: STEP 01
              - heading "Choose a platform" [level=3] [ref=f3e845]
              - paragraph [ref=f3e846]: Browse available interface categories and select a starting template.
            - generic [ref=f3e847]: +114 more
          - generic [ref=f3e852]:
            - generic [ref=f3e853]:
              - generic [ref=f3e854]: STEP 02
              - heading "Make it yours" [level=3] [ref=f3e855]
              - paragraph [ref=f3e856]: Customize supported content, appearance and layout settings.
            - generic [ref=f3e857]:
              - generic [ref=f3e858]: "Name: Maya Patel"
              - generic [ref=f3e859]:
                - generic [ref=f3e860]: "Theme: Light / Dark"
                - generic [ref=f3e861]: ★★★★★
          - generic [ref=f3e862]:
            - generic [ref=f3e863]:
              - generic [ref=f3e864]: STEP 03
              - heading "Preview your design" [level=3] [ref=f3e865]
              - paragraph [ref=f3e866]: Evaluate the interface across available preview settings and device sizes.
            - generic [ref=f3e867]:
              - generic [ref=f3e868]: Mobile 390px
              - generic [ref=f3e869]: ↔
              - generic [ref=f3e870]: Desktop
          - generic [ref=f3e871]:
            - generic [ref=f3e872]:
              - generic [ref=f3e873]: STEP 04
              - heading "Export your work" [level=3] [ref=f3e874]
              - paragraph [ref=f3e875]: Save a clearly identified visual prototype for legitimate creative and educational projects.
            - generic [ref=f3e876]:
              - generic [ref=f3e877]: mockup-demo.png
              - generic [ref=f3e878]: Download
    - region "Built for every interface category." [ref=f3e879]:
      - generic [ref=f3e880]:
        - generic [ref=f3e881]:
          - generic [ref=f3e882]:
            - paragraph [ref=f3e883]: INTERFACE SHOWCASES
            - heading "Built for every interface category." [level=2] [ref=f3e884]
          - tablist "Interface category showcases" [ref=f3e885]:
            - tab "Reviews" [selected] [ref=f3e886] [cursor=pointer]
            - tab "Chat & Messaging" [ref=f3e887] [cursor=pointer]
            - tab "Social Media" [ref=f3e888] [cursor=pointer]
            - tab "E-Commerce" [ref=f3e889] [cursor=pointer]
            - tab "Payments & Invoices" [ref=f3e890] [cursor=pointer]
        - generic [ref=f3e892]:
          - generic [ref=f3e893]:
            - text: Review Interface Design
            - heading "Explore the anatomy of customer feedback." [level=3] [ref=f3e894]
            - paragraph [ref=f3e895]: Customize review cards, rating components, feedback layouts and content hierarchy for interface prototyping and design testing across Google Reviews, Trustpilot, Yelp, G2, and Airbnb patterns.
            - link "Explore Review Tools" [ref=f3e897] [cursor=pointer]:
              - /url: platforms/reviews
          - generic [ref=f3e900]:
            - generic [ref=f3e901]:
              - generic [ref=f3e904]:
                - generic [ref=f3e905]: Google Reviews UI
                - generic [ref=f3e906]: Local Guide & Owner Reply
              - generic [ref=f3e907]: ★★★★★
              - paragraph [ref=f3e908]: Sample card with timestamp, photo attachment thumbnails, and business reply box.
            - generic [ref=f3e909]:
              - generic [ref=f3e912]:
                - generic [ref=f3e913]: Trustpilot Tile UI
                - generic [ref=f3e914]: Star Tile & Review Heading
              - generic [aria-hidden] [ref=f3e915]:
                - generic [ref=f3e916]: ★
                - generic [ref=f3e917]: ★
                - generic [ref=f3e918]: ★
                - generic [ref=f3e919]: ★
                - generic [ref=f3e920]: ★
              - paragraph [ref=f3e921]: Emerald star tiles paired with concise title and date-of-experience layout.
    - region "Built for curious minds and creative teams." [ref=f3e922]:
      - generic [ref=f3e923]:
        - generic [ref=f3e924]:
          - generic [ref=f3e925]:
            - paragraph [ref=f3e926]: WHO USES REVIEWCRAFT
            - heading "Built for curious minds and creative teams." [level=2] [ref=f3e927]
          - generic [ref=f3e928]:
            - generic [ref=f3e929]:
              - heading "UI/UX Designers" [level=3] [ref=f3e937]
              - paragraph [ref=f3e938]: Prototype review sections, social cards, and chat flows before full visual specs.
            - generic [ref=f3e939]:
              - heading "Frontend Developers" [level=3] [ref=f3e945]
              - paragraph [ref=f3e946]: Inspect text truncation, card breakpoints, and dark/light tokens directly in the browser.
            - generic [ref=f3e947]:
              - heading "Product Teams" [level=3] [ref=f3e953]
              - paragraph [ref=f3e954]: Align stakeholders around concrete interface examples during sprint planning and critiques.
            - generic [ref=f3e955]:
              - heading "Educators & Students" [level=3] [ref=f3e960]
              - paragraph [ref=f3e961]: Illustrate interface anatomy, contrast standards, and consumer UX patterns in coursework.
            - generic [ref=f3e962]:
              - heading "Content Creators" [level=3] [ref=f3e966]
              - paragraph [ref=f3e967]: Generate crisp fictional tutorial graphics for blog posts, slides, and design breakdowns.
            - generic [ref=f3e968]:
              - heading "Quality Assurance Teams" [level=3] [ref=f3e973]
              - paragraph [ref=f3e974]: Stress-test component wrapping with multi-line copy and mobile 390px layouts.
            - generic [ref=f3e975]:
              - heading "Marketing & Creative Teams" [level=3] [ref=f3e980]
              - paragraph [ref=f3e981]: Prepare clear campaign mockups and fictional case studies for internal approvals.
        - generic [ref=f3e982]:
          - generic [ref=f3e983]:
            - paragraph [ref=f3e984]: PRACTICAL WORKFLOWS
            - heading "Make your next project easier." [level=2] [ref=f3e985]
          - generic [ref=f3e986]:
            - generic [ref=f3e993]:
              - heading "Interface prototyping" [level=3] [ref=f3e994]
              - paragraph [ref=f3e995]: Explore design concepts and component proportions before full front-end build-out.
            - generic [ref=f3e1000]:
              - heading "Responsive testing" [level=3] [ref=f3e1001]
              - paragraph [ref=f3e1002]: Evaluate text wrapping, padding, and badge alignment across 390px and desktop screens.
            - generic [ref=f3e1008]:
              - heading "Design presentations" [level=3] [ref=f3e1009]
              - paragraph [ref=f3e1010]: Communicate visual product ideas through clearly labeled design demonstrations.
            - generic [ref=f3e1015]:
              - heading "Component documentation" [level=3] [ref=f3e1016]
              - paragraph [ref=f3e1017]: Illustrate reusable review, chat, and rating patterns inside design system docs.
            - generic [ref=f3e1023]:
              - heading "Classroom education" [level=3] [ref=f3e1024]
              - paragraph [ref=f3e1025]: Teach UI hierarchy, ethical social proof design, and WCAG star contrast accessibility.
            - generic [ref=f3e1032]:
              - heading "Software development" [level=3] [ref=f3e1033]
              - paragraph [ref=f3e1034]: Prepare realistic sample payloads and visual reference targets during implementation.
            - generic [ref=f3e1042]:
              - heading "Creative portfolios" [level=3] [ref=f3e1043]
              - paragraph [ref=f3e1044]: Present fictional concept case studies with disciplined layout details.
    - region "Creative freedom. Responsible design." [ref=f3e1045]:
      - generic [ref=f3e1047]:
        - generic [ref=f3e1048]:
          - generic [ref=f3e1049]: RESPONSIBLE DESIGN & PRIVACY
          - heading "Creative freedom. Responsible design." [level=2] [ref=f3e1053]
          - paragraph [ref=f3e1054]: ReviewCraft is built for legitimate visual prototyping, interface testing, educational demonstrations and creative design workflows.
        - generic [ref=f3e1055]:
          - generic [ref=f3e1056]:
            - generic [ref=f3e1057]: Clear boundaries & independence
            - paragraph [ref=f3e1063]: Generated examples must not be represented as genuine customer endorsements, authentic private conversations, completed financial transactions or official documents. ReviewCraft is an independent tool not affiliated with the third-party platforms shown.
          - generic [ref=f3e1064]:
            - generic [ref=f3e1065]: Client-side mockup rendering
            - paragraph [ref=f3e1070]: Mockup composition, uploaded preview avatars, and image exports execute inside your browser with local storage drafts—without storing your template inputs on our servers.
          - generic [ref=f3e1071]:
            - link "Acceptable Use Policy" [ref=f3e1072] [cursor=pointer]:
              - /url: acceptable-use
            - link "Privacy Policy" [ref=f3e1073] [cursor=pointer]:
              - /url: privacy-policy
            - link "Editorial Policy" [ref=f3e1074] [cursor=pointer]:
              - /url: editorial-policy
            - link "Platform Independence Disclaimer" [ref=f3e1075] [cursor=pointer]:
              - /url: disclaimer
    - region "Learn. Explore. Design better." [ref=f3e1076]:
      - generic [ref=f3e1077]:
        - generic [ref=f3e1078]:
          - generic [ref=f3e1079]:
            - generic [ref=f3e1080]: DESIGN GUIDES & JOURNAL
            - heading "Learn. Explore. Design better." [level=2] [ref=f3e1083]
            - paragraph [ref=f3e1084]: Discover practical tutorials, platform interface breakdowns, design systems and accessibility resources.
          - generic [ref=f3e1085]:
            - link "Browse All Guides (30)" [ref=f3e1086] [cursor=pointer]:
              - /url: guides
            - link "Journal (15)" [ref=f3e1089] [cursor=pointer]:
              - /url: blog
        - generic [ref=f3e1092]:
          - article [ref=f3e1093]:
            - link "UI/UX Prototyping 12 min read The Complete Guide to Designing Review UI Mockups for Web & Mobile What review mockups are, when to use them, and how to design review cards that test well - with examples from 38 platform layouts. ReviewCraft Design Team · 2026-08-14" [ref=f3e1094] [cursor=pointer]:
              - /url: guides/review-mockups
              - generic [ref=f3e1095]: UI/UX Prototyping
              - generic [ref=f3e1118]:
                - generic [ref=f3e1119]: UI/UX Prototyping
                - generic [aria-hidden] [ref=f3e1120]: ·
                - generic [ref=f3e1121]: 12 min read
              - heading "The Complete Guide to Designing Review UI Mockups for Web & Mobile" [level=3] [ref=f3e1122]
              - paragraph [ref=f3e1123]: What review mockups are, when to use them, and how to design review cards that test well - with examples from 38 platform layouts.
              - generic [ref=f3e1124]: ReviewCraft Design Team · 2026-08-14
          - article [ref=f3e1128]:
            - link "Design Strategy 14 min read Principles of Social Proof Interface Design & Layout Hierarchy An in-depth exploration of visual hierarchy, component density, and layout balance when presenting social proof UI in product landing pages. ReviewCraft Research · 2026-08-14" [ref=f3e1129] [cursor=pointer]:
              - /url: guides/social-proof-design
              - generic [ref=f3e1130]: Design Strategy
              - generic [ref=f3e1149]:
                - generic [ref=f3e1150]: Design Strategy
                - generic [aria-hidden] [ref=f3e1151]: ·
                - generic [ref=f3e1152]: 14 min read
              - heading "Principles of Social Proof Interface Design & Layout Hierarchy" [level=3] [ref=f3e1153]
              - paragraph [ref=f3e1154]: An in-depth exploration of visual hierarchy, component density, and layout balance when presenting social proof UI in product landing pages.
              - generic [ref=f3e1155]: ReviewCraft Research · 2026-08-14
          - article [ref=f3e1159]:
            - link "UI/UX Design 10 min read Designing Effective Customer Review Cards in Modern UI Systems Step-by-step technical breakdown of constructing modular, reusable review card components in Figma, React, and Tailwind CSS. ReviewCraft Engineering · 2026-08-14" [ref=f3e1160] [cursor=pointer]:
              - /url: guides/review-ui-design
              - generic [ref=f3e1161]: UI/UX Design
              - generic [ref=f3e1184]:
                - generic [ref=f3e1185]: UI/UX Design
                - generic [aria-hidden] [ref=f3e1186]: ·
                - generic [ref=f3e1187]: 10 min read
              - heading "Designing Effective Customer Review Cards in Modern UI Systems" [level=3] [ref=f3e1188]
              - paragraph [ref=f3e1189]: Step-by-step technical breakdown of constructing modular, reusable review card components in Figma, React, and Tailwind CSS.
              - generic [ref=f3e1190]: ReviewCraft Engineering · 2026-08-14
        - generic [ref=f3e1194]:
          - generic [ref=f3e1195]: "Specialized guides & hubs:"
          - link "US FTC Review Rule Explained" [ref=f3e1196] [cursor=pointer]:
            - /url: blog/are-fake-reviews-illegal-us-ftc-rule
          - link "Review Card Generator" [ref=f3e1197] [cursor=pointer]:
            - /url: review-card-generator
          - link "Google Review Mockup" [ref=f3e1198] [cursor=pointer]:
            - /url: google-review-mockup
          - link "Star Rating WCAG Tool" [ref=f3e1199] [cursor=pointer]:
            - /url: star-rating-component-generator
          - link "Review UI Testing" [ref=f3e1200] [cursor=pointer]:
            - /url: review-ui-testing
          - link "US Hub" [ref=f3e1201] [cursor=pointer]:
            - /url: us
          - link "UK Hub" [ref=f3e1202] [cursor=pointer]:
            - /url: gb
          - link "CA Hub" [ref=f3e1203] [cursor=pointer]:
            - /url: ca
          - link "AU Hub" [ref=f3e1204] [cursor=pointer]:
            - /url: au
    - region "Answers to common questions" [ref=f3e1205]:
      - generic [ref=f3e1207]:
        - generic [ref=f3e1208]:
          - paragraph [ref=f3e1209]: FREQUENTLY ASKED QUESTIONS
          - heading "Answers to common questions" [level=2] [ref=f3e1210]
          - paragraph [ref=f3e1211]: Details on browser-based prototyping, supported exports, mobile previews, privacy, and responsible mockup guidelines.
          - link "Still have a question? Contact Support" [ref=f3e1213] [cursor=pointer]:
            - /url: contact
        - generic [ref=f3e1217]:
          - generic [ref=f3e1218]:
            - button "What is ReviewCraft?" [expanded] [ref=f3e1219]
            - region "What is ReviewCraft?" [ref=f3e1223]: ReviewCraft is an independent, browser-based visual prototyping platform for creating customizable review cards, messaging conversations, social media posts, marketplace layouts, and educational UI mockups.
          - button "What types of interface mockups can I create?" [ref=f3e1225]
          - button "Is ReviewCraft free to use?" [ref=f3e1230]
          - button "Which platforms are supported?" [ref=f3e1235]
          - button "Do I need to install software?" [ref=f3e1240]
          - button "Can I customize text, colors and images?" [ref=f3e1245]
          - button "Does ReviewCraft support mobile previews?" [ref=f3e1250]
          - button "What image export formats are available?" [ref=f3e1255]
          - button "Can I use ReviewCraft for educational projects?" [ref=f3e1260]
          - button "Can generated examples be published as genuine reviews?" [ref=f3e1265]
          - button "Are payment and invoice demonstrations valid financial records?" [ref=f3e1270]
          - button "Is ReviewCraft affiliated with the supported platforms?" [ref=f3e1275]
          - button "How does ReviewCraft handle uploaded content?" [ref=f3e1280]
          - button "How can I request a new platform?" [ref=f3e1285]
          - button "How can I report a technical issue?" [ref=f3e1290]
    - region "Your next great design starts here." [ref=f3e1294]:
      - generic [ref=f3e1297]:
        - generic [ref=f3e1298]:
          - paragraph [ref=f3e1299]: START PROTOTYPING
          - heading "Your next great design starts here." [level=2] [ref=f3e1300]
          - paragraph [ref=f3e1301]: Explore platform-inspired interfaces, customize visual components and bring your next creative idea to life with ReviewCraft.
        - generic [ref=f3e1302]:
          - link "Start Creating" [ref=f3e1303] [cursor=pointer]:
            - /url: "#generator-top"
          - link "Explore All Platforms" [ref=f3e1306] [cursor=pointer]:
            - /url: platforms
  - contentinfo [ref=f3e1309]:
    - generic [ref=f3e1310]:
      - generic [ref=f3e1312]:
        - generic [ref=f3e1313]:
          - heading "Your next design starts here." [level=2] [ref=f3e1314]
          - paragraph [ref=f3e1315]: Explore creative tools, build interface mockups and discover practical design resources.
        - generic [ref=f3e1316]:
          - link "Explore All Tools" [ref=f3e1317] [cursor=pointer]:
            - /url: studio
          - link "Browse UI Guides" [ref=f3e1321] [cursor=pointer]:
            - /url: guides
      - generic [ref=f3e1322]:
        - generic [ref=f3e1325]:
          - link [ref=f3e1326] [cursor=pointer]:
            - /url: ""
            - img "ReviewCraft" [ref=f3e1327]
          - paragraph [ref=f3e1328]: Design. Prototype. Create.
          - paragraph [ref=f3e1329]: ReviewCraft is an independent visual prototyping platform for designers, developers, educators and creative professionals.
          - generic [ref=f3e1330]:
            - link "Contact ReviewCraft support" [ref=f3e1331] [cursor=pointer]:
              - /url: contact
              - generic [ref=f3e1335]: Contact
            - link "Explore UI guides" [ref=f3e1336] [cursor=pointer]:
              - /url: guides
              - generic [ref=f3e1339]: Resources
        - generic [ref=f3e1341]:
          - generic [ref=f3e1342]:
            - button "Review tools" [ref=f3e1343] [cursor=pointer]
            - generic:
              - list:
                - listitem [ref=f3e1347]:
                  - link "Google Reviews" [ref=f3e1348] [cursor=pointer]:
                    - /url: platform/google
                - listitem [ref=f3e1350]:
                  - link "Amazon" [ref=f3e1351] [cursor=pointer]:
                    - /url: platform/amazon
                - listitem [ref=f3e1353]:
                  - link "Trustpilot" [ref=f3e1354] [cursor=pointer]:
                    - /url: platform/trustpilot
                - listitem [ref=f3e1356]:
                  - link "Yelp" [ref=f3e1357] [cursor=pointer]:
                    - /url: platform/yelp
                - listitem [ref=f3e1359]:
                  - link "Shopify" [ref=f3e1360] [cursor=pointer]:
                    - /url: platform/shopify
                - listitem [ref=f3e1362]:
                  - link "ProductReview.com.au" [ref=f3e1363] [cursor=pointer]:
                    - /url: platform/productreview
                - listitem [ref=f3e1365]:
                  - link "View all review platforms" [ref=f3e1366] [cursor=pointer]:
                    - /url: "#platforms"
          - generic [ref=f3e1370]:
            - button "Chat and messaging" [ref=f3e1371] [cursor=pointer]
            - generic:
              - list:
                - listitem [ref=f3e1375]:
                  - link "WhatsApp" [ref=f3e1376] [cursor=pointer]:
                    - /url: chat/whatsapp
                - listitem [ref=f3e1378]:
                  - link "Messenger" [ref=f3e1379] [cursor=pointer]:
                    - /url: chat/messenger
                - listitem [ref=f3e1381]:
                  - link "Instagram DM" [ref=f3e1382] [cursor=pointer]:
                    - /url: chat/instagram
                - listitem [ref=f3e1384]:
                  - link "Telegram" [ref=f3e1385] [cursor=pointer]:
                    - /url: chat/telegram
                - listitem [ref=f3e1387]:
                  - link "Discord DM" [ref=f3e1388] [cursor=pointer]:
                    - /url: chat/discord
                - listitem [ref=f3e1390]:
                  - link "iMessage" [ref=f3e1391] [cursor=pointer]:
                    - /url: chat/imessage
                - listitem [ref=f3e1393]:
                  - link "X Direct Messages" [ref=f3e1394] [cursor=pointer]:
                    - /url: chat/twitter
                - listitem [ref=f3e1396]:
                  - link "View all chat platforms" [ref=f3e1397] [cursor=pointer]:
                    - /url: chat
          - generic [ref=f3e1401]:
            - button "More tools" [ref=f3e1402] [cursor=pointer]
            - generic:
              - list:
                - listitem [ref=f3e1406]:
                  - link "Social media mockups" [ref=f3e1407] [cursor=pointer]:
                    - /url: platform/instagram
                - listitem [ref=f3e1409]:
                  - link "E-commerce tools" [ref=f3e1410] [cursor=pointer]:
                    - /url: platform/amazon
                - listitem [ref=f3e1412]:
                  - link "Payment sandbox" [ref=f3e1413] [cursor=pointer]:
                    - /url: payment
                - listitem [ref=f3e1415]:
                  - link "Sample invoice tools" [ref=f3e1416] [cursor=pointer]:
                    - /url: bill-generator
                - listitem [ref=f3e1418]:
                  - link "AI tools" [ref=f3e1419] [cursor=pointer]:
                    - /url: ai-generator
                - listitem [ref=f3e1421]:
                  - link "Star rating accessibility tool" [ref=f3e1422] [cursor=pointer]:
                    - /url: star-rating-component-generator
                - listitem [ref=f3e1424]:
                  - link "Multi-device studio" [ref=f3e1425] [cursor=pointer]:
                    - /url: studio
                - listitem [ref=f3e1427]:
                  - link "All platforms" [ref=f3e1428] [cursor=pointer]:
                    - /url: "#platforms"
          - generic [ref=f3e1432]:
            - button "Resources" [ref=f3e1433] [cursor=pointer]
            - generic:
              - list:
                - listitem [ref=f3e1437]:
                  - link "Blog and articles" [ref=f3e1438] [cursor=pointer]:
                    - /url: blog
                - listitem [ref=f3e1440]:
                  - link "UI guides" [ref=f3e1441] [cursor=pointer]:
                    - /url: guides
                - listitem [ref=f3e1443]:
                  - link "Design tutorials" [ref=f3e1444] [cursor=pointer]:
                    - /url: guides/review-mockups
                - listitem [ref=f3e1446]:
                  - link "Review UI testing" [ref=f3e1447] [cursor=pointer]:
                    - /url: review-ui-testing
                - listitem [ref=f3e1449]:
                  - link "Review design system" [ref=f3e1450] [cursor=pointer]:
                    - /url: review-design-system
                - listitem [ref=f3e1452]:
                  - link "Platform resources" [ref=f3e1453] [cursor=pointer]:
                    - /url: google-review-mockup
                - listitem [ref=f3e1455]:
                  - link "Help and support" [ref=f3e1456] [cursor=pointer]:
                    - /url: contact
          - generic [ref=f3e1458]:
            - button "Company" [ref=f3e1459] [cursor=pointer]
            - generic:
              - list:
                - listitem [ref=f3e1463]:
                  - link "About ReviewCraft" [ref=f3e1464] [cursor=pointer]:
                    - /url: about
                - listitem [ref=f3e1466]:
                  - link "Contact" [ref=f3e1467] [cursor=pointer]:
                    - /url: contact
                - listitem [ref=f3e1469]:
                  - link "Editorial policy" [ref=f3e1470] [cursor=pointer]:
                    - /url: editorial-policy
                - listitem [ref=f3e1472]:
                  - link "Acceptable use" [ref=f3e1473] [cursor=pointer]:
                    - /url: acceptable-use
                - listitem [ref=f3e1475]:
                  - link "Privacy policy" [ref=f3e1476] [cursor=pointer]:
                    - /url: privacy-policy
                - listitem [ref=f3e1478]:
                  - link "Terms of use" [ref=f3e1479] [cursor=pointer]:
                    - /url: terms
      - generic [ref=f3e1481]:
        - generic [ref=f3e1482]:
          - button "Explore all platforms" [ref=f3e1483] [cursor=pointer]
          - link "Platform directory" [ref=f3e1487] [cursor=pointer]:
            - /url: "#platforms"
        - generic:
          - generic:
            - generic [ref=f3e1491]:
              - generic [ref=f3e1492]:
                - link "Business reviews" [ref=f3e1493] [cursor=pointer]:
                  - /url: platforms/reviews
                - generic [ref=f3e1494]: "13"
              - list [ref=f3e1495]:
                - listitem [ref=f3e1496]:
                  - link "Google Reviews" [ref=f3e1497] [cursor=pointer]:
                    - /url: platform/google
                - listitem [ref=f3e1498]:
                  - link "Google Australia" [ref=f3e1499] [cursor=pointer]:
                    - /url: platform/google-au
                - listitem [ref=f3e1500]:
                  - link "Trustpilot" [ref=f3e1501] [cursor=pointer]:
                    - /url: platform/trustpilot
                - listitem [ref=f3e1502]:
                  - link "Yelp" [ref=f3e1503] [cursor=pointer]:
                    - /url: platform/yelp
                - listitem [ref=f3e1504]:
                  - link "Better Business Bureau (BBB)" [ref=f3e1505] [cursor=pointer]:
                    - /url: platform/bbb
                - listitem [ref=f3e1506]:
                  - link "Consumer Reports" [ref=f3e1507] [cursor=pointer]:
                    - /url: platform/consumerreports
                - listitem [ref=f3e1508]:
                  - link "Angi" [ref=f3e1509] [cursor=pointer]:
                    - /url: platform/angi
                - listitem [ref=f3e1510]:
                  - link "ProductReview.com.au" [ref=f3e1511] [cursor=pointer]:
                    - /url: platform/productreview
                - listitem [ref=f3e1512]:
                  - link "hipages" [ref=f3e1513] [cursor=pointer]:
                    - /url: platform/hipages
                - listitem [ref=f3e1514]:
                  - link "Airtasker" [ref=f3e1515] [cursor=pointer]:
                    - /url: platform/airtasker
                - listitem [ref=f3e1516]:
                  - link "Oneflare" [ref=f3e1517] [cursor=pointer]:
                    - /url: platform/oneflare
                - listitem [ref=f3e1518]:
                  - link "Word of Mouth" [ref=f3e1519] [cursor=pointer]:
                    - /url: platform/wordofmouth
                - listitem [ref=f3e1520]:
                  - link "Reviews.io" [ref=f3e1521] [cursor=pointer]:
                    - /url: platform/reviews-io
            - generic [ref=f3e1522]:
              - generic [ref=f3e1523]:
                - link "E-commerce" [ref=f3e1524] [cursor=pointer]:
                  - /url: platforms/ecommerce
                - generic [ref=f3e1525]: "17"
              - list [ref=f3e1526]:
                - listitem [ref=f3e1527]:
                  - link "Amazon" [ref=f3e1528] [cursor=pointer]:
                    - /url: platform/amazon
                - listitem [ref=f3e1529]:
                  - link "Shopify" [ref=f3e1530] [cursor=pointer]:
                    - /url: platform/shopify
                - listitem [ref=f3e1531]:
                  - link "Walmart" [ref=f3e1532] [cursor=pointer]:
                    - /url: platform/walmart
                - listitem [ref=f3e1533]:
                  - link "eBay" [ref=f3e1534] [cursor=pointer]:
                    - /url: platform/ebay
                - listitem [ref=f3e1535]:
                  - link "Etsy" [ref=f3e1536] [cursor=pointer]:
                    - /url: platform/etsy
                - listitem [ref=f3e1537]:
                  - link "Best Buy" [ref=f3e1538] [cursor=pointer]:
                    - /url: platform/bestbuy
                - listitem [ref=f3e1539]:
                  - link "AliExpress" [ref=f3e1540] [cursor=pointer]:
                    - /url: platform/aliexpress
                - listitem [ref=f3e1541]:
                  - link "Alibaba" [ref=f3e1542] [cursor=pointer]:
                    - /url: platform/alibaba
                - listitem [ref=f3e1543]:
                  - link "Flipkart" [ref=f3e1544] [cursor=pointer]:
                    - /url: platform/flipkart
                - listitem [ref=f3e1545]:
                  - link "Daraz" [ref=f3e1546] [cursor=pointer]:
                    - /url: platform/daraz
                - listitem [ref=f3e1547]:
                  - link "Taobao" [ref=f3e1548] [cursor=pointer]:
                    - /url: platform/taobao
                - listitem [ref=f3e1549]:
                  - link "JD.com" [ref=f3e1550] [cursor=pointer]:
                    - /url: platform/jd
                - listitem [ref=f3e1551]:
                  - link "Temu" [ref=f3e1552] [cursor=pointer]:
                    - /url: platform/temu
                - listitem [ref=f3e1553]:
                  - link "SHEIN" [ref=f3e1554] [cursor=pointer]:
                    - /url: platform/shein
                - listitem [ref=f3e1555]:
                  - link "Target" [ref=f3e1556] [cursor=pointer]:
                    - /url: platform/target
                - listitem [ref=f3e1557]:
                  - link "Costco" [ref=f3e1558] [cursor=pointer]:
                    - /url: platform/costco
                - listitem [ref=f3e1559]:
                  - link "Vinted" [ref=f3e1560] [cursor=pointer]:
                    - /url: platform/vinted
            - generic [ref=f3e1561]:
              - generic [ref=f3e1562]:
                - link "Chat and messaging" [ref=f3e1563] [cursor=pointer]:
                  - /url: platforms/messaging
                - generic [ref=f3e1564]: "11"
              - list [ref=f3e1565]:
                - listitem [ref=f3e1566]:
                  - link "WhatsApp Chat" [ref=f3e1567] [cursor=pointer]:
                    - /url: chat/whatsapp
                - listitem [ref=f3e1568]:
                  - link "Messenger Chat" [ref=f3e1569] [cursor=pointer]:
                    - /url: chat/messenger
                - listitem [ref=f3e1570]:
                  - link "Instagram DM Chat" [ref=f3e1571] [cursor=pointer]:
                    - /url: chat/instagram
                - listitem [ref=f3e1572]:
                  - link "Telegram Chat" [ref=f3e1573] [cursor=pointer]:
                    - /url: chat/telegram
                - listitem [ref=f3e1574]:
                  - link "Discord DM Chat" [ref=f3e1575] [cursor=pointer]:
                    - /url: chat/discord
                - listitem [ref=f3e1576]:
                  - link "X DM Chat" [ref=f3e1577] [cursor=pointer]:
                    - /url: chat/twitter
                - listitem [ref=f3e1578]:
                  - link "iMessage Chat" [ref=f3e1579] [cursor=pointer]:
                    - /url: chat/imessage
                - listitem [ref=f3e1580]:
                  - link "Signal Chat" [ref=f3e1581] [cursor=pointer]:
                    - /url: chat/signal
                - listitem [ref=f3e1582]:
                  - link "Slack Chat" [ref=f3e1583] [cursor=pointer]:
                    - /url: chat/slack
                - listitem [ref=f3e1584]:
                  - link "Microsoft Teams Chat" [ref=f3e1585] [cursor=pointer]:
                    - /url: chat/microsoft-teams
                - listitem [ref=f3e1586]:
                  - link "Snapchat Chat" [ref=f3e1587] [cursor=pointer]:
                    - /url: chat/snapchat
            - generic [ref=f3e1588]:
              - generic [ref=f3e1589]:
                - link "Social media" [ref=f3e1590] [cursor=pointer]:
                  - /url: platforms/social-media
                - generic [ref=f3e1591]: "13"
              - list [ref=f3e1592]:
                - listitem [ref=f3e1593]:
                  - link "Facebook" [ref=f3e1594] [cursor=pointer]:
                    - /url: platform/facebook
                - listitem [ref=f3e1595]:
                  - link "Instagram" [ref=f3e1596] [cursor=pointer]:
                    - /url: platform/instagram
                - listitem [ref=f3e1597]:
                  - link "X / Twitter" [ref=f3e1598] [cursor=pointer]:
                    - /url: platform/twitter
                - listitem [ref=f3e1599]:
                  - link "TikTok" [ref=f3e1600] [cursor=pointer]:
                    - /url: platform/tiktok
                - listitem [ref=f3e1601]:
                  - link "YouTube" [ref=f3e1602] [cursor=pointer]:
                    - /url: platform/youtube
                - listitem [ref=f3e1603]:
                  - link "Reddit" [ref=f3e1604] [cursor=pointer]:
                    - /url: platform/reddit
                - listitem [ref=f3e1605]:
                  - link "Discord" [ref=f3e1606] [cursor=pointer]:
                    - /url: platform/discord
                - listitem [ref=f3e1607]:
                  - link "LinkedIn" [ref=f3e1608] [cursor=pointer]:
                    - /url: platform/linkedin
                - listitem [ref=f3e1609]:
                  - link "Xiaohongshu (Little Red Book)" [ref=f3e1610] [cursor=pointer]:
                    - /url: platform/xiaohongshu
                - listitem [ref=f3e1611]:
                  - link "Pinterest" [ref=f3e1612] [cursor=pointer]:
                    - /url: platform/pinterest
                - listitem [ref=f3e1613]:
                  - link "Threads" [ref=f3e1614] [cursor=pointer]:
                    - /url: platform/threads
                - listitem [ref=f3e1615]:
                  - link "Twitch" [ref=f3e1616] [cursor=pointer]:
                    - /url: platform/twitch
                - listitem [ref=f3e1617]:
                  - link "Bluesky" [ref=f3e1618] [cursor=pointer]:
                    - /url: platform/bluesky
            - generic [ref=f3e1619]:
              - generic [ref=f3e1620]:
                - link "Employment" [ref=f3e1621] [cursor=pointer]:
                  - /url: platforms/employment
                - generic [ref=f3e1622]: "2"
              - list [ref=f3e1623]:
                - listitem [ref=f3e1624]:
                  - link "Glassdoor" [ref=f3e1625] [cursor=pointer]:
                    - /url: platform/glassdoor
                - listitem [ref=f3e1626]:
                  - link "Indeed" [ref=f3e1627] [cursor=pointer]:
                    - /url: platform/indeed
            - generic [ref=f3e1628]:
              - generic [ref=f3e1629]:
                - link "Local services" [ref=f3e1630] [cursor=pointer]:
                  - /url: platforms/local-services
                - generic [ref=f3e1631]: "1"
              - list [ref=f3e1632]:
                - listitem [ref=f3e1633]:
                  - link "Houzz" [ref=f3e1634] [cursor=pointer]:
                    - /url: platform/houzz
            - generic [ref=f3e1635]:
              - generic [ref=f3e1636]:
                - link "Software" [ref=f3e1637] [cursor=pointer]:
                  - /url: platforms/software
                - generic [ref=f3e1638]: "5"
              - list [ref=f3e1639]:
                - listitem [ref=f3e1640]:
                  - link "G2" [ref=f3e1641] [cursor=pointer]:
                    - /url: platform/g2
                - listitem [ref=f3e1642]:
                  - link "Capterra" [ref=f3e1643] [cursor=pointer]:
                    - /url: platform/capterra
                - listitem [ref=f3e1644]:
                  - link "Clutch" [ref=f3e1645] [cursor=pointer]:
                    - /url: platform/clutch
                - listitem [ref=f3e1646]:
                  - link "Fiverr" [ref=f3e1647] [cursor=pointer]:
                    - /url: platform/fiverr
                - listitem [ref=f3e1648]:
                  - link "Product Hunt" [ref=f3e1649] [cursor=pointer]:
                    - /url: platform/product-hunt
            - generic [ref=f3e1650]:
              - generic [ref=f3e1651]:
                - link "Travel" [ref=f3e1652] [cursor=pointer]:
                  - /url: platforms/travel
                - generic [ref=f3e1653]: "5"
              - list [ref=f3e1654]:
                - listitem [ref=f3e1655]:
                  - link "Airbnb" [ref=f3e1656] [cursor=pointer]:
                    - /url: platform/airbnb
                - listitem [ref=f3e1657]:
                  - link "Booking.com" [ref=f3e1658] [cursor=pointer]:
                    - /url: platform/booking
                - listitem [ref=f3e1659]:
                  - link "TripAdvisor" [ref=f3e1660] [cursor=pointer]:
                    - /url: platform/tripadvisor
                - listitem [ref=f3e1661]:
                  - link "Dianping" [ref=f3e1662] [cursor=pointer]:
                    - /url: platform/dianping
                - listitem [ref=f3e1663]:
                  - link "Trip.com" [ref=f3e1664] [cursor=pointer]:
                    - /url: platform/tripcom
            - generic [ref=f3e1665]:
              - generic [ref=f3e1666]:
                - link "Entertainment" [ref=f3e1667] [cursor=pointer]:
                  - /url: platforms/entertainment
                - generic [ref=f3e1668]: "4"
              - list [ref=f3e1669]:
                - listitem [ref=f3e1670]:
                  - link "Apple App Store" [ref=f3e1671] [cursor=pointer]:
                    - /url: platform/appstore
                - listitem [ref=f3e1672]:
                  - link "Google Play Store" [ref=f3e1673] [cursor=pointer]:
                    - /url: platform/playstore
                - listitem [ref=f3e1674]:
                  - link "Steam" [ref=f3e1675] [cursor=pointer]:
                    - /url: platform/steam
                - listitem [ref=f3e1676]:
                  - link "IMDb" [ref=f3e1677] [cursor=pointer]:
                    - /url: platform/imdb
            - generic [ref=f3e1678]:
              - generic [ref=f3e1679]:
                - link "Payment education" [ref=f3e1680] [cursor=pointer]:
                  - /url: platforms/payments
                - generic [ref=f3e1681]: "39"
              - list [ref=f3e1682]:
                - listitem [ref=f3e1683]:
                  - link "Paytm Sandbox" [ref=f3e1684] [cursor=pointer]:
                    - /url: payment/paytm
                - listitem [ref=f3e1685]:
                  - link "Stripe Sandbox" [ref=f3e1686] [cursor=pointer]:
                    - /url: payment/stripe
                - listitem [ref=f3e1687]:
                  - link "Google Pay Sandbox" [ref=f3e1688] [cursor=pointer]:
                    - /url: payment/googlepay
                - listitem [ref=f3e1689]:
                  - link "BHIM UPI Sandbox" [ref=f3e1690] [cursor=pointer]:
                    - /url: payment/upi
                - listitem [ref=f3e1691]:
                  - link "PhonePe Sandbox" [ref=f3e1692] [cursor=pointer]:
                    - /url: payment/phonepay
                - listitem [ref=f3e1693]:
                  - link "Google Wallet Sandbox" [ref=f3e1694] [cursor=pointer]:
                    - /url: payment/googlewallet
                - listitem [ref=f3e1695]:
                  - link "Apple Pay Sandbox" [ref=f3e1696] [cursor=pointer]:
                    - /url: payment/applepay
                - listitem [ref=f3e1697]:
                  - link "Venmo Sandbox" [ref=f3e1698] [cursor=pointer]:
                    - /url: payment/venmo
                - listitem [ref=f3e1699]:
                  - link "Fonepay Sandbox" [ref=f3e1700] [cursor=pointer]:
                    - /url: payment/fonepay
                - listitem [ref=f3e1701]:
                  - link "Cash App Sandbox" [ref=f3e1702] [cursor=pointer]:
                    - /url: payment/cashapp
                - listitem [ref=f3e1703]:
                  - link "BHIM Sandbox" [ref=f3e1704] [cursor=pointer]:
                    - /url: payment/bhim
                - listitem [ref=f3e1705]:
                  - link "PhonePe (Alias) Sandbox" [ref=f3e1706] [cursor=pointer]:
                    - /url: payment/phonepay
                - listitem [ref=f3e1707]:
                  - link "GPay (Alias) Sandbox" [ref=f3e1708] [cursor=pointer]:
                    - /url: payment/googlepay
                - listitem [ref=f3e1709]:
                  - link "PayPal Sandbox" [ref=f3e1710] [cursor=pointer]:
                    - /url: payment/paypal
                - listitem [ref=f3e1711]:
                  - link "Zelle Sandbox" [ref=f3e1712] [cursor=pointer]:
                    - /url: payment/zelle
                - listitem [ref=f3e1713]:
                  - link "Interac e-Transfer Sandbox" [ref=f3e1714] [cursor=pointer]:
                    - /url: payment/interac
                - listitem [ref=f3e1715]:
                  - link "Wero Sandbox" [ref=f3e1716] [cursor=pointer]:
                    - /url: payment/wero
                - listitem [ref=f3e1717]:
                  - link "iDEAL Sandbox" [ref=f3e1718] [cursor=pointer]:
                    - /url: payment/ideal
                - listitem [ref=f3e1719]:
                  - link "Bancontact Sandbox" [ref=f3e1720] [cursor=pointer]:
                    - /url: payment/bancontact
                - listitem [ref=f3e1721]:
                  - link "Bizum Sandbox" [ref=f3e1722] [cursor=pointer]:
                    - /url: payment/bizum
                - listitem [ref=f3e1723]:
                  - link "Satispay Sandbox" [ref=f3e1724] [cursor=pointer]:
                    - /url: payment/satispay
                - listitem [ref=f3e1725]:
                  - link "BLIK Sandbox" [ref=f3e1726] [cursor=pointer]:
                    - /url: payment/blik
                - listitem [ref=f3e1727]:
                  - link "MB WAY Sandbox" [ref=f3e1728] [cursor=pointer]:
                    - /url: payment/mbway
                - listitem [ref=f3e1729]:
                  - link "TWINT Sandbox" [ref=f3e1730] [cursor=pointer]:
                    - /url: payment/twint
                - listitem [ref=f3e1731]:
                  - link "Swish Sandbox" [ref=f3e1732] [cursor=pointer]:
                    - /url: payment/swish
                - listitem [ref=f3e1733]:
                  - link "Vipps Sandbox" [ref=f3e1734] [cursor=pointer]:
                    - /url: payment/vipps
                - listitem [ref=f3e1735]:
                  - link "MobilePay Sandbox" [ref=f3e1736] [cursor=pointer]:
                    - /url: payment/mobilepay
                - listitem [ref=f3e1737]:
                  - link "stc pay Sandbox" [ref=f3e1738] [cursor=pointer]:
                    - /url: payment/stcpay
                - listitem [ref=f3e1739]:
                  - link "KNET Sandbox" [ref=f3e1740] [cursor=pointer]:
                    - /url: payment/knet
                - listitem [ref=f3e1741]:
                  - link "PayShap Sandbox" [ref=f3e1742] [cursor=pointer]:
                    - /url: payment/payshap
                - listitem [ref=f3e1743]:
                  - link "PayID Australia Sandbox" [ref=f3e1744] [cursor=pointer]:
                    - /url: payment/payid
                - listitem [ref=f3e1745]:
                  - link "Afterpay Sandbox" [ref=f3e1746] [cursor=pointer]:
                    - /url: payment/afterpay
                - listitem [ref=f3e1747]:
                  - link "Zip Pay Sandbox" [ref=f3e1748] [cursor=pointer]:
                    - /url: payment/zip
                - listitem [ref=f3e1749]:
                  - link "Osko Sandbox" [ref=f3e1750] [cursor=pointer]:
                    - /url: payment/osko
                - listitem [ref=f3e1751]:
                  - link "BPAY Sandbox" [ref=f3e1752] [cursor=pointer]:
                    - /url: payment/bpay
                - listitem [ref=f3e1753]:
                  - link "Beem Sandbox" [ref=f3e1754] [cursor=pointer]:
                    - /url: payment/beem
                - listitem [ref=f3e1755]:
                  - link "Alipay Sandbox" [ref=f3e1756] [cursor=pointer]:
                    - /url: payment/alipay
                - listitem [ref=f3e1757]:
                  - link "WeChat Pay Sandbox" [ref=f3e1758] [cursor=pointer]:
                    - /url: payment/wechatpay
                - listitem [ref=f3e1759]:
                  - link "UnionPay Sandbox" [ref=f3e1760] [cursor=pointer]:
                    - /url: payment/unionpay
            - generic [ref=f3e1761]:
              - generic [ref=f3e1762]:
                - link "Sample invoices" [ref=f3e1763] [cursor=pointer]:
                  - /url: platforms/invoices
                - generic [ref=f3e1764]: "3"
              - list [ref=f3e1765]:
                - listitem [ref=f3e1766]:
                  - link "Amazon-Style Sample Invoice" [ref=f3e1767] [cursor=pointer]:
                    - /url: bill-generator
                - listitem [ref=f3e1768]:
                  - link "Walmart-Style Sample Invoice" [ref=f3e1769] [cursor=pointer]:
                    - /url: bill-generator
                - listitem [ref=f3e1770]:
                  - link "Custom Product Sample Bill" [ref=f3e1771] [cursor=pointer]:
                    - /url: bill-generator
      - generic [ref=f3e1772]:
        - generic [ref=f3e1773]: Regional resources
        - navigation "Regional resources" [ref=f3e1778]:
          - link "United States" [ref=f3e1779] [cursor=pointer]:
            - /url: us
          - link "United Kingdom" [ref=f3e1780] [cursor=pointer]:
            - /url: gb
          - link "Canada" [ref=f3e1781] [cursor=pointer]:
            - /url: ca
          - link "Australia" [ref=f3e1782] [cursor=pointer]:
            - /url: au
      - generic [ref=f3e1784]: ReviewCraft
      - generic [ref=f3e1785]:
        - paragraph [ref=f3e1786]: ReviewCraft is an independent visual prototyping platform and is not affiliated with or endorsed by the platforms represented in its templates. Generated examples are fictional demonstrations.
        - generic [ref=f3e1787]:
          - generic [ref=f3e1788]:
            - generic [ref=f3e1789]: © 2026 ReviewCraft. All rights reserved.
            - navigation "Language switcher" [ref=f3e1790]:
              - generic [ref=f3e1791]: "Language:"
              - link "English" [ref=f3e1796] [cursor=pointer]:
                - /url: ""
              - link "Deutsch" [ref=f3e1797] [cursor=pointer]:
                - /url: de
              - link "Français" [ref=f3e1798] [cursor=pointer]:
                - /url: fr
              - link "Español" [ref=f3e1799] [cursor=pointer]:
                - /url: es
              - link "Italiano" [ref=f3e1800] [cursor=pointer]:
                - /url: it
          - generic [ref=f3e1801]:
            - link "Privacy" [ref=f3e1802] [cursor=pointer]:
              - /url: privacy-policy
            - link "Terms" [ref=f3e1803] [cursor=pointer]:
              - /url: terms
            - link "Disclaimer" [ref=f3e1804] [cursor=pointer]:
              - /url: disclaimer
            - button "Cookie settings" [ref=f3e1805] [cursor=pointer]
            - button "Back to top" [ref=f3e1806] [cursor=pointer]
  - alert [ref=f3e1810]
```

# Test source

```ts
  282 |   }) => {
  283 |     // 1. Static asset integrity check: every /brands/* path in registry exists on disk
  284 |     const brandsTs = fs.readFileSync(
  285 |       path.join(process.cwd(), "src/config/platform-brands.ts"),
  286 |       "utf8"
  287 |     );
  288 |     const assetPaths = Array.from(
  289 |       new Set([...brandsTs.matchAll(/["'](\/brands\/[^"']+)["']/g)].map((m) => m[1]))
  290 |     );
  291 |     expect(assetPaths.length).toBeGreaterThan(50);
  292 |     for (const relPath of assetPaths) {
  293 |       const diskPath = path.join(process.cwd(), "public", relPath.replace(/^\/+/, ""));
  294 |       expect(fs.existsSync(diskPath), `Missing brand asset on disk: ${diskPath}`).toBeTruthy();
  295 |     }
  296 | 
  297 |     const assertBrandImagesLoaded = async (scopeSelector: string) => {
  298 |       await expect
  299 |         .poll(
  300 |           async () =>
  301 |             page.evaluate((sel) => {
  302 |               const root = document.querySelector(sel) || document;
  303 |               const imgs = Array.from(root.querySelectorAll<HTMLImageElement>('img[src*="/brands/"]'));
  304 |               return {
  305 |                 total: imgs.length,
  306 |                 broken: imgs
  307 |                   .filter((img) => !img.complete || img.naturalWidth === 0)
  308 |                   .map((img) => img.getAttribute("src")),
  309 |               };
  310 |             }, scopeSelector),
  311 |           { timeout: 6000, message: `Waiting for all brand logos inside ${scopeSelector}` }
  312 |         )
  313 |         .toEqual(expect.objectContaining({ broken: [] }));
  314 | 
  315 |       const count = await page.evaluate((sel) => {
  316 |         const root = document.querySelector(sel) || document;
  317 |         return root.querySelectorAll('img[src*="/brands/"]').length;
  318 |       }, scopeSelector);
  319 |       expect(count, `Expected brand logos inside ${scopeSelector}`).toBeGreaterThan(0);
  320 |     };
  321 | 
  322 |     // 2. Desktop mega menus ("Chat Platforms" & "Review Mockups")
  323 |     await page.setViewportSize({ width: 1440, height: 900 });
  324 |     await page.goto("/home", { waitUntil: "domcontentloaded" });
  325 |     const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
  326 |     await acceptCookies.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
  327 |     if (await acceptCookies.isVisible().catch(() => false)) {
  328 |       await acceptCookies.click();
  329 |     }
  330 | 
  331 |     // Check Homepage Platform Grid & Popular USA logos
  332 |     await page.locator("#platforms").scrollIntoViewIfNeeded();
  333 |     await page.waitForTimeout(300);
  334 |     await assertBrandImagesLoaded("#platforms");
  335 |     await page.screenshot({
  336 |       path: path.join(SCREENSHOT_DIR, "brand-home-desktop.png"),
  337 |       fullPage: false,
  338 |     });
  339 | 
  340 |     // Scroll back to top & open Chat Platforms mega menu
  341 |     await page.evaluate(() => window.scrollTo(0, 0));
  342 |     await page.getByRole("button", { name: "Chat Platforms" }).click();
  343 |     await page.waitForTimeout(250);
  344 |     await assertBrandImagesLoaded("nav");
  345 |     await page.screenshot({
  346 |       path: path.join(SCREENSHOT_DIR, "brand-megamenu-desktop.png"),
  347 |       fullPage: false,
  348 |     });
  349 | 
  350 |     // Open Review Mockups mega menu and verify all category logos
  351 |     await page.getByRole("button", { name: "Review Mockups" }).click();
  352 |     await page.waitForTimeout(250);
  353 |     await assertBrandImagesLoaded("nav");
  354 | 
  355 |     // Open Payment Mockups mega menu and verify all regional payment logos
  356 |     await page.getByRole("button", { name: "Payment Mockups" }).click();
  357 |     await page.waitForTimeout(250);
  358 |     await assertBrandImagesLoaded("nav");
  359 | 
  360 |     // 3. Payment Directory page (/payment)
  361 |     await page.goto("/payment", { waitUntil: "domcontentloaded" });
  362 |     await page.waitForTimeout(400);
  363 |     await assertBrandImagesLoaded("main");
  364 |     await page.screenshot({
  365 |       path: path.join(SCREENSHOT_DIR, "brand-directory-desktop.png"),
  366 |       fullPage: false,
  367 |     });
  368 | 
  369 |     // 4. Studio Platform Command Dialog (/studio)
  370 |     await page.goto("/studio", { waitUntil: "domcontentloaded" });
  371 |     await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
  372 |     await page.getByRole("button", { name: "Switch platform" }).click();
  373 |     await expect(page.getByRole("dialog", { name: "Select platform template" })).toBeVisible();
  374 |     await page.waitForTimeout(250);
  375 |     await assertBrandImagesLoaded('[role="dialog"]');
  376 |     await page.getByRole("button", { name: "Close platform switcher" }).click();
  377 | 
  378 |     // 5. Mobile navigation drawer (390px)
  379 |     await page.setViewportSize({ width: 390, height: 844 });
  380 |     await page.goto("/home", { waitUntil: "domcontentloaded" });
  381 |     await page.getByRole("button", { name: "Open main menu" }).click();
> 382 |     await page.getByRole("button", { name: "Chat Platforms" }).click();
      |                                                                ^ Error: locator.click: Test timeout of 45000ms exceeded.
  383 |     await page.waitForTimeout(250);
  384 |     await assertBrandImagesLoaded("nav");
  385 |     await page.screenshot({
  386 |       path: path.join(SCREENSHOT_DIR, "brand-mobile-nav.png"),
  387 |       fullPage: false,
  388 |     });
  389 |   });
  390 | 
  391 |   test("verifies Phase 1 & 2 18 new platforms, category hubs, alias search, and sitemap coverage", async ({
  392 |     page,
  393 |     request,
  394 |   }) => {
  395 |     test.setTimeout(120_000);
  396 |     const newRoutes = [
  397 |       "/chat/signal",
  398 |       "/chat/slack",
  399 |       "/chat/microsoft-teams",
  400 |       "/chat/snapchat",
  401 |       "/platform/pinterest",
  402 |       "/platform/threads",
  403 |       "/platform/twitch",
  404 |       "/platform/bluesky",
  405 |       "/platform/glassdoor",
  406 |       "/platform/indeed",
  407 |       "/platform/temu",
  408 |       "/platform/shein",
  409 |       "/platform/target",
  410 |       "/platform/costco",
  411 |       "/platform/vinted",
  412 |       "/platform/product-hunt",
  413 |       "/platform/houzz",
  414 |       "/platform/reviews-io",
  415 |     ];
  416 | 
  417 |     // Check sitemap includes category directories + Phase 1/2 routes
  418 |     const smRes = await request.get("/sitemap.xml");
  419 |     expect(smRes.status()).toBe(200);
  420 |     const smXml = await smRes.text();
  421 |     for (const expectedUrl of ["/platforms", "/platforms/social-media", "/chat/slack", "/platform/glassdoor", "/platform/pinterest"]) {
  422 |       expect(smXml).toContain(expectedUrl);
  423 |     }
  424 | 
  425 |     await page.setViewportSize({ width: 1280, height: 800 });
  426 | 
  427 |     // Check /platforms hub & sample category directory
  428 |     for (const hubRoute of ["/platforms", "/platforms/social-media", "/platforms/employment"]) {
  429 |       await page.goto(hubRoute, { waitUntil: "domcontentloaded" });
  430 |       await expect(page.locator("h1").first()).toBeVisible();
  431 |       await expect
  432 |         .poll(
  433 |           async () =>
  434 |             page.evaluate(() =>
  435 |               Array.from(document.querySelectorAll<HTMLImageElement>('img[src*="/brands/"]'))
  436 |                 .filter((img) => !img.complete || img.naturalWidth === 0)
  437 |                 .map((img) => img.src)
  438 |             ),
  439 |           { timeout: 6000 }
  440 |         )
  441 |         .toEqual([]);
  442 |       if (hubRoute === "/platforms") {
  443 |         await page.screenshot({
  444 |           path: path.join(SCREENSHOT_DIR, "platforms-category-hub.png"),
  445 |           fullPage: false,
  446 |         });
  447 |       }
  448 |     }
  449 | 
  450 |     // Check all 18 new platform routes render cleanly with zero overflow & capture key previews
  451 |     const seenTitles = new Set<string>();
  452 |     for (const route of newRoutes) {
  453 |       await page.goto(route, { waitUntil: "domcontentloaded" });
  454 |       await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
  455 |       const title = await page.title();
  456 |       expect(title.length).toBeGreaterThan(20);
  457 |       expect(seenTitles.has(title)).toBeFalsy();
  458 |       seenTitles.add(title);
  459 | 
  460 |       const overflow = await page.evaluate(
  461 |         () => document.documentElement.scrollWidth > window.innerWidth + 2
  462 |       );
  463 |       expect(overflow, `Overflow on ${route}`).toBeFalsy();
  464 | 
  465 |       if (route === "/chat/slack") {
  466 |         await page.locator('[data-studio-ready="true"]').scrollIntoViewIfNeeded();
  467 |         await page.screenshot({
  468 |           path: path.join(SCREENSHOT_DIR, "phase1-slack-chat.png"),
  469 |           fullPage: false,
  470 |         });
  471 |       }
  472 |       if (route === "/chat/snapchat") {
  473 |         await page.locator('[data-studio-ready="true"]').scrollIntoViewIfNeeded();
  474 |         await page.screenshot({
  475 |           path: path.join(SCREENSHOT_DIR, "phase1-snapchat-chat.png"),
  476 |           fullPage: false,
  477 |         });
  478 |       }
  479 |       if (route === "/platform/glassdoor") {
  480 |         await page.locator('[data-studio-ready="true"]').scrollIntoViewIfNeeded();
  481 |         await page.screenshot({
  482 |           path: path.join(SCREENSHOT_DIR, "phase2-glassdoor-desktop.png"),
```