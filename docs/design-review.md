# What should a customer remember about BySaether?

A customer should leave knowing who can build their website, what that person has shipped, and how to reach him. The strongest sales argument is that William can take a complicated task and make it feel straightforward on a phone. The site should let people check that for themselves.

## Where the previous draft lost the customer

The saved draft had a clear offer, good product imagery and a useful promise of direct contact with William. Then the visitor had to pass five product stories before learning how a commission works. The first example was an unreleased Mac app with illustrated rankings. A local business owner could reasonably wonder whether BySaether takes on websites at all.

Skando ASO shows how a Mac app helps developers choose search terms and write a listing for each market. Let visitors switch between the actual Keywords and Listings windows, using the same sample app in both. The [landing page](https://skando.app/) gives them somewhere to follow up. ReciGrab earns a second slot because it solves an entirely different problem, following a recipe with messy hands.

This assessment uses the saved draft’s page structure and copy. The checked-out homepage still had the rotating project carousel. The personal portfolio stays separate.

## What the winners do differently

Award records establish the recognition and published scores. The judgments about why a particular interaction works are my interpretation, informed by the makers’ accounts where available. An award by itself gives no evidence of sales or conversion lift.

### General sites

**Rijksmuseum Collection Online** won both the jury and public votes for [Best User Interface at the 2025 Webbys](https://winners.webbyawards.com/2025/websites-and-mobile-sites/features-design/best-user-interface/333807/rijksmuseum-collection-online). The [museum describes](https://www.rijksmuseum.nl/en/press/press-releases/rijksmuseum-launches-collection-online) a collection of 800,000 digitised works. Its cleverest decision is to give someone who knows no artists a job they can do immediately. Pick pieces, compare them and hang a personal exhibition. A vast catalogue becomes usable through one small decision. For BySaether, the equivalent is seeing one site in two sizes before deciding whether to browse more products.

**Explore Primland** won [CSS Design Awards Website of the Day](https://www.cssdesignawards.com/sites/explore-primland/48816/) with a final judges’ score of 8.28. [Outpost’s brief](https://outpost.design/work/primland-explore/) was to help people explore mountain homes remotely. A buyer can move from the estate map to an amenity, a specific home and its floor plan. The map answers a buying question that a photo gallery leaves open. This is a particularly useful reference for property work. If a buyer has one home to consider, a clear listing and a viewing link may do more than an elaborate map.

**Grungeology** won [CSS Design Awards Website of the Day](https://www.cssdesignawards.com/sites/grungeology/48328/). A listener can enter the history of Nirvana through a place, then discover archival material, sound and a panoramic view. The geography gives unrelated media a common structure. BySaether can borrow the sense of place much more lightly. Three Norwegian peaks connect William’s interest in aerial filming to his work with software. Anyone in a hurry can scroll straight past them.

### Software and studios

**Vizcom** won [CSS Design Awards Website of the Day](https://www.cssdesignawards.com/sites/vizcom/48900/) with a score of 8.25. [OFF+BRAND explains](https://www.itsoffbrand.com/our-work/vizcom) that visitors had struggled to understand the product quickly. Watching a car sketch become a render teaches the workflow in seconds. The important part is that the visitor can describe the change afterward. With ReciGrab, the same test is whether someone can explain how a saved post becomes a recipe they can cook from.

**Osmo** earned [Website of the Day](https://cssdesignawards.com/sites/osmo/48491/) with a score of 8.37. Its [resource library](https://www.osmo.supply/product/vault) lets developers preview motion, try a component and choose how to use it. The visitor gets to judge the thing being sold in its working medium. For BySaether, real product links and inspectable layouts carry more weight than a list of frameworks.

**Lusion v3** earned [Awwwards Site of the Day](https://www.awwwards.com/sites/lusion-v3) with 8.25. The award page highlights the reactive cursor and scroll animation alongside the work itself. The studio demonstrates its interaction skills before a visitor opens a project. Its scorecard also assigns 30% to usability and 20% to creativity. For a studio selling to local businesses, the takeaway is to make one memorable interaction optional. Keep the offer, navigation and inquiry route available immediately.

## What changes for a Norwegian customer

[Overbord](https://overbord.no/) puts work and contact side by side. [Avent](https://avent.no/prosjekter) explains a driving school site through what parents look up on a phone in the evening. [Gasta’s Kviknes Hotel case](https://en.gasta.no/prosjekt/kviknes) connects the atmosphere of the hotel to practical room information and booking. These are local comparisons, separate from the award sample.

That suggests a useful rule for choosing future work. Publish a client case when you can name the visitor, the decision they came to make and the design change that helped. A screenshot showing how someone finds a price and requests a visit is enough to start. Get permission before sharing client material. Once a commissioned website can answer those questions, give it the first slot and move Skando into the product collection.

## What to measure

The current figures belong in the expanded product section. [RevenueCat defines active customers](https://www.revenuecat.com/docs/dashboard-and-metrics/charts/active-customers-chart) through recorded SDK activity. The 158 figure covers the connected apps for the 28 days ending 18 December 2026. It cannot establish ReciGrab’s share, paid accounts or business clients. Chrome’s 10 weekly users use a [different measure](https://developer.chrome.com/docs/webstore/metrics/). The install export’s last observation was 26 on 16 December. Adding those daily observations would not establish unique users. Keep revenue, trials and subscriber counts private.

Before pitching, show the Norwegian page to a business owner for ten seconds. Ask what they could hire William for. Then ask them to find a website example and start an inquiry without help. If they only remember the mountain, revise the offer. After launch, the useful measure is the number of relevant website inquiries and which examples people mention in them.

## Artwork

The Skando windows come from the Mac app’s store screenshot demo in `aso-toolkit`. Tiny Rungs and its rankings are sample data. ReciGrab, OneSet, CodeCore and Ferne use the monorepo’s English store artwork, with the OneSet daily view from its iOS baseline. Ferne also uses original full-size captures where the store artwork crops the phone. The CodeGrab images show the extension overlay running on a local example order page with fictional orders.

The three point-cloud illustrations are stylised projections of open [Kartverket elevation data](https://www.kartverket.no/en/api-and-data/terms-of-use), © Kartverket, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Each uses a 12 km square sampled at 8 m intervals in UTM zone 32N. The viewing angle, vertical scale, lighting and particle texture are artistic choices. They are illustrations for the studio, unsuitable for navigation.

## What makes the motion worth keeping?

| Before | After | Why |
| --- | --- | --- |
| Arrow buttons cycle through three views | A single peak reacts to a pointer, tap and scroll. See `app/terrain.ts:30` and `app/StudioMotion.tsx:177`. | A visitor can play with the landscape without wondering whether another slide contains important information. |
| Five projects travel horizontally in the prototype | Skando recedes as ReciGrab arrives on a normal vertical scroll. See `app/StudioMotion.tsx:71` and `app/page.module.css:247`. | The visitor can go straight to a service, reverse direction or skip to contact. |
| Two preview buttons replace the image | The Mac window stays in place as the visitor switches between Keywords and Listings. See `SkandoPreview` in `app/StudioControls.tsx`. | The same sample app ties the search data to the draft listing. |
| The same hover treatment across unrelated elements | A small dot becomes a labelled cursor over project links. Scrolling from websites to apps narrows the stack of screens into a phone. The cursor can rest anywhere in the section. | The cursor indicates what opens. The outlines illustrate the difference between the services. |

### Verdict

**Performance.** [Gabriel Norman’s account of Gucci Beauty Wishes](https://tympanus.net/codrops/2026/02/27/gabriel-norman-from-gaming-culture-to-high-end-interactive-experiences/) describes how the Awwwards and FWA winner places particles at different distances from the camera and how in-store tablets shaped the implementation. The interesting part is that the particles belong to the scene. Here the projected terrain supplies depth, height and light to each point. The browser fetches one relief map. The frame loop in `app/StudioMotion.tsx:118` stops when the motion settles, and a static image remains available without WebGL.

**Timing and reversibility.** [Reksa Andhika’s account of Understanding Neurodiversity](https://tympanus.net/codrops/2025/05/02/developer-spotlight-reksa-andhika/) singles out the challenge of playing its CSS Design Awards winning story smoothly in both directions. The practical test here is to go halfway through a transition and change direction. Scroll position determines the state of the mountain and project frames. The 560 ms Skando transition gives the eye time to follow the change of view. Clicking again can reverse it immediately. The press itself responds in 100 ms.

**Continuity.** In [Nathan Dallaire’s account of Metalab](https://tympanus.net/codrops/2026/01/08/from-whats-a-string-to-sites-of-the-day-nathan-dallaires-high-end-web-experiences/), the Awwwards winner uses windows to connect a studio with very different clients. The framing is the part to borrow. A rounded opening first appears as the mountain pulls back, then returns as the next project covers the previous one. Each product keeps its own colours.

**Accessibility.** [Lusion’s award entry](https://www.awwwards.com/sites/lusion-v3) highlights both cursor and scroll work. Those effects can demonstrate craft, but a customer on a phone needs the same information. Every example has a conventional link, both Skando controls have accessible names, and the menu works from the keyboard. Reduced motion disables the animation controller and sticky scenes, including when the preference changes mid-visit. See `app/StudioMotion.tsx:14` and `app/page.module.css:215`.

**Approve for local review.** The most useful next test is still whether a prospective customer can find an example and start a conversation without an explanation.
