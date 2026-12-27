# planpicker.nz

Compares New Zealand broadband plans by total cost. Mobile plans will come later.

The current plans are samples with made-up providers and prices.

## Run it

    npm install
    npm run dev

- `npm test` checks the cost calculations
- `npm run build` checks every plan file and builds the site into `dist/`
- `npm run prices` lists plans not checked in the last 30 days

## Add or update a plan

Open `/admin` and choose **Sign In Using Access Token**. Use a fine-grained GitHub token limited to
this repo, with **Contents: Read and write**. Saving commits straight to `main`, so run `git pull`
before working on the files locally.

Add the provider first if it isn't listed. Prices are in NZD and include GST. Change
**Price last checked** each time you check a plan.

You can also edit the files in `src/content/` by hand.

The fields are defined in `src/content.config.ts`, and the form in `src/lib/admin-config.ts` must match them. The build fails if one is missing or invalid.
While any sample plan remains, the site shows a test banner and asks search engines not to list it.

## Still to do

- Real plan data
- Hosting on the VPS, updating itself only when the GitHub check passes
- Mobile plans
