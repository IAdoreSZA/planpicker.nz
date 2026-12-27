# planpicker.nz

Compares New Zealand broadband plans by total cost. Mobile plans will come later.

The current plans are samples with made-up providers and prices.

## Run it

    npm install
    npm run dev

- `npm test` checks the cost calculations
- `npm run build` checks every plan file and builds the site into `dist/`
- `npm run prices` lists plans not checked in the last 30 days

## Add a plan

1. Add the provider to `src/content/providers/` if it isn't there.
2. Copy a file in `src/content/plans/` and give it a new name.
3. Fill it in from the provider's website. Prices are in NZD and include GST.
4. Set `sample` to `false`, `sourceUrl` to the plan's page and `lastChecked` to today.

The fields are defined in `src/content.config.ts`. The build fails if one is missing or invalid.
While any sample plan remains, the site shows a test banner and asks search engines not to list it.

## Still to do

- An easy way to enter plans without logging in to the VPS
- Real plan data
- Hosting on the VPS
- Mobile plans
