# Using Custom Components

There are several components that are ready to be used in pages. Use them when a page can use it to keep styling and code consistent across pages.

These components are registered globally on the whole site so you do not need to import them in a page one by one.

## General Components
### `Copyable`
Makes its text content be able to be copied when clicked.
- Usage: `<Copyable>Copy me!</Copyable>`
- Example: <Copyable>Copy me!</Copyable>

### `ExternalLink`
Standardizes how config links are used in this site.

We have several links defined in our config to ensure multiple pages are consistent with their common links. You can find them [here](https://github.com/Legitimoose/docs/blob/main/docs/.vitepress/config.mts#L25-L30).

- Usage: `<ExternalLink name="<config-link-name>" label="My Link" />`
- Example: <ExternalLink name="discord" label="Discord Server" /> (`<ExternalLink name="discord" label="Discord Server" />`)

## Rank Components
These are components stylized to look like the actual ranks in the server, along with it redirecting to the store ranks site.

- `<AM />` <AM />
- `<FM />` <FM />
- `<FM2 />` <FM2 />
- `<XM />` <XM />

Feel free to make a pull request adding new components that editors may use! Make sure they have a clear purpose and general instead of very specific to a single page.