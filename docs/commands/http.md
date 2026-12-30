---
title: /http
---

# `/http` <FM2 />
<!-- #region main  -->
<!-- #region summary -->
Sends an HTTP request to an external server.
<!-- #endregion summary -->

::: info
- This can be used inside datapacks/command blocks.
- Requires admin or higher to be ran (See [Roles and Permissions](/management/roles_and_permissions.md)).
- For <FM2 /> owned worlds and above only.
:::

## Syntax
```mcfunction
http ..
  | body ..
    | value <value> -> http
    | storage <storage_namespace> <storage_path> -> http
  | headers ..
    | value <value> -> http
    | storage <storage_namespace> <storage_path> -> http
  | callback <function> -> http
  | store <storage_namespace> <storage_path> -> http
  | send <url> [<method>]
```

## Arguments
### `http body ..`
#### `.. value <value>`
- The body of the HTTP request as a string.
- A [quotable phrase string](https://minecraft.wiki/w/Argument_types#minecraft:quoted_string).
#### `.. storage <storage_namespace> <storage_path>`
- The namespace and path of a storage to be set as the body of the HTTP request. If given a non-string object, it will encode the NBT data as JSON (This does not change the headers, though.).
- `<storage_namespace>` - A [resource location](https://minecraft.wiki/w/Argument_types#minecraft:resource_location).
- `<storage_path>` - An [NBT path](https://minecraft.wiki/w/Argument_types#minecraft:nbt_path). Accepts `{}` for the root element.

### `http headers ..`
#### `.. value <value>`
- The headers of the HTTP request as an NBT compound. Only string values are kept.
- An [NBT compound tag](https://minecraft.wiki/w/Argument_types#minecraft:nbt_compound_tag).
#### `.. storage <storage_namespace> <storage_path>`
- The namespace and path of a storage to be set as headers of the HTTP request. Only string values are kept.
- `<storage_namespace>` - A [resource location](https://minecraft.wiki/w/Argument_types#minecraft:resource_location).
- `<storage_path>` - An [NBT path](https://minecraft.wiki/w/Argument_types#minecraft:nbt_path). Accepts `{}` for the root element.

### `http callback <function>`
- Function(s) to call when the request has been fulfilled. (called with server context, like `/schedule`)
- A [function](https://minecraft.wiki/w/Argument_types#minecraft:function). 

### `http store <storage_namespace> <storage_path>`
- The namespace and path of a storage where the response data will be stored.
- `<storage_namespace>` - A [resource location](https://minecraft.wiki/w/Argument_types#minecraft:resource_location).
- `<storage_path>` - An [NBT path](https://minecraft.wiki/w/Argument_types#minecraft:nbt_path). Accepts `{}` for the root element.

### `http send <url> [<method>]`
- Sends the HTTP request to the specified URL.
- `<url>` - A [quotable phrase string](https://minecraft.wiki/w/Argument_types#minecraft:quoted_string).
- `[<method>]` - A [single word string](https://minecraft.wiki/w/Argument_types#minecraft:word). Optional. Defaults to `POST` if there is a body, otherwise `GET`.

<!-- #endregion main  -->

## Behaviour
### Storage
When specifying a storage to `/http store`, it populates the storage with data depending on whether the request was fulfilled (even with an HTTP error status) or failed with an internal Java exception.

If the request was successfully fulfilled, the storage will be filled with the following data:
```ts
{
  status_code: int,
  response: any // The response body. If the response body can be parsed to NBT, it will be. Otherwise, it fallbacks to a string.
}
```

However, if there was an internal exception such as a request to an unknown host or a request timeout, it will instead fill the storage with the following data:
```ts
{
  status_code: int, // Normally -1, but could be set if it's a "Response too large" error
  error: {
    message: string,
    type: string // The Java exception
  }
}
```

### Callbacks
The function callback specified in `/http` will run with the server context, just like when using the `/schedule` command. It's run after the storage is set.

### Limitations
The `/http` command has several limits in place to prevent abuse, including throttling, data size limits, and more.
#### Rate Limits
There is a hard 50 millisecond rate limit set in the `/http` command. This cooldown is shared across the whole instance.

Trying to send requests too quickly will result in a command error and abort all operations, such as storage writing and calling callback functions.
#### Response body size
The server will abort storing the response body into storage if it exceeds 10,000 characters.

When this happens, the server will write a Java exception error into the storage instead:
```ts
{
  status_code: int,
  error: {
    message: "Response body too large to store in storage (max 10,000 characters)",
    type: "Exception"
  }
}
```

### User Agent Header
The server imposes a custom user agent that cannot be overridden even if specified in headers.

This user agent header is formatted as this:
- `Legitimoose-HTTP-Command/1.0 (https://legitimoose.com; world:<world_uuid>)`
- Where `<world_uuid>` is the UUID of the world.

## Examples

- Send a plain GET request to an external server.
```mcfunction
http send "https://example.com" 
```

- Send a POST request to an external server with a body stored in storage.
```mcfunction
http body storage ns:fetch data send "https://example.com" POST
```

- Specify a callback function to run when the request has been fulfilled
::: code-group
```mcfunction [send_request.mcfunction]
http callback ns:request_callback send "https://example.com"
```

```mcfunction [request_callback.mcfunction]
# This runs when the HTTP request in `ns:send_request` has been fulfilled.
tellraw @a "Request is done!"
```
:::

- Get a random world from a third-party API, store it in storage, then print it to chat
::: code-group
```mcfunction [send_request.mcfunction]
http \
  store ns:fetch data \
  callback ns:print_response \
  send "https://api.legiti.dev/v4/worlds/random?project=name,description"
```

```mcfunction [print_response.mcfunction]
tellraw @a { storage: "ns:fetch", nbt: "data.response" }
```
:::