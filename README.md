# Doomsday deaths tier list

[Open the board](https://specialst2.github.io/Tierlist/).

Drag a death into a tier or back to Unranked. On touchscreens, hold the card briefly before dragging. You can also focus a card with Tab and use the arrow keys. Up and Down change tiers. Left and Right change the order.

The board saves your rankings in this browser.

Select **Download PNG** to save the title and all six tiers as an image. The image leaves out unranked cards.

## Change the topic

Edit [src/topic.ts](src/topic.ts). Give each topic a unique ID so its rankings stay separate. Set the title and provide a stable ID, display name, and icon URL for each item. Put local SVG files in [public/icons](public/icons).

## Run locally

Use Node.js 24. Run `npm ci` and `npm run dev`. Run `npm run build` to check TypeScript and build the static site.

## Publish a new board

Push the source changes to main. Run `npm run deploy` with write access to the repository. The command builds the site and publishes the output to the gh-pages branch.
