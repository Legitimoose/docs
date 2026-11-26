# Using Custom Components

There are several components that are ready to be used in pages. Use them when a page can use it to keep styling and code consistent across pages.

These components are registered globally on the whole site so you do not need to import them in a page one by one.

Feel free to make a pull request adding new components that editors may use! Make sure they have a clear purpose and general instead of very specific to a single page.

## General Components
### `Copyable`
Makes text content able to be copied when clicked.
- Usage: `<Copyable>Copy me!</Copyable>`
- Example: <Copyable>Copy me!</Copyable>

### `ExternalLink`
Standardizes commonly used external links (Discord, YouTube, etc.)

We have several URLs defined in our config to ensure pages are consistent. You can find them [here](https://github.com/Legitimoose/docs/blob/main/docs/.vitepress/config.mts#L25-L30).

- Usage: `<ExternalLink name="<config-link-name>" label="My Link" />`
- Example: <ExternalLink name="discord" label="Discord Server" /> (`<ExternalLink name="discord" label="Discord Server" />`)

## Rank Components
These are clickable components stylized to look like the actual ranks on the server, along with redirecting to the store ranks page when clicked.

- `<AM />` <AM />
- `<FM />` <FM />
- `<FM2 />` <FM2 />
- `<XM />` <XM />