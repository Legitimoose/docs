---
title: /http
---

<script setup>
  import FM2 from '#components/ranks/FM2.vue';
</script>

# `/http` <FM2 />
<!-- #region main  -->
<!-- #region summary -->
Sends an HTTP request to an external server.
<!-- #endregion summary -->

::: info
- This can be used inside datapacks/command blocks.
- Requires admin or higher to be run.
- For <FM2 /> owned worlds and above only.
:::

## Syntax
```mcfunction:line-numbers
http ..
  body ..
    value <value> -> http
    storage <storage_namespace> <storage_path> -> http

  headers ..
    value <value> -> http
    storage <storage_namespace> <storage_path> -> http

  callback <function> -> http

  store <storage_namespace> <storage_path> -> http

  send <url> [<method>]
```
Where `-> http` represents the start of another subcommand that is required.

## Arguments
### `http body ..`
#### `.. value <value>`
- The body of the HTTP request as a string.
- A [quotable phrase string](https://minecraft.wiki/w/Argument_types#brigadier:string).
#### `.. storage <storage_namespace> <storage_path>`
- The namespace and path of a storage to be set as the body of the HTTP request. If given a non-string object, it will encode the NBT data as JSON. (Does not change headers though)
- `<storage_namespace>` - A [resource location](https://minecraft.wiki/w/Argument_types#resource_location).
- `<storage_path>` - An [NBT path](https://minecraft.wiki/w/Argument_types#nbt_path). Accepts `{}` for the root element.

### `http headers ..`
#### `.. value <value>`
- The headers of the HTTP request as an NBT compound. Only string values are kept.
- An [NBT compound tag](https://minecraft.wiki/w/Argument_types#nbt_compound_tag).
#### `.. storage <storage_namespace> <storage_path>`
- The namespace and path of a storage to be set as headers of the HTTP request. Only string values are kept.
- `<storage_namespace>` - A [resource location](https://minecraft.wiki/w/Argument_types#resource_location).
- `<storage_path>` - An [NBT path](https://minecraft.wiki/w/Argument_types#nbt_path). Accepts `{}` for the root element.

### `http callback <function>`
- Function(s) to call when the request has been fulfilled. (Called with server context, like /schedule)
- A [function](https://minecraft.wiki/w/Argument_types#function). 

### `http store <storage_namespace> <storage_path>`
- The namespace and path of a storage where the response data will be stored.
- `<storage_namespace>` - A [resource location](https://minecraft.wiki/w/Argument_types#resource_location).
- `<storage_path>` - An [NBT path](https://minecraft.wiki/w/Argument_types#nbt_path). Accepts `{}` for the root element.

### `http send <url> [<method>]`
- Sends the HTTP request to the specified URL.
- `<url>` - A [quotable phrase string](https://minecraft.wiki/w/Argument_types#brigadier:string).
- `[<method>]` - A [single word string](https://minecraft.wiki/w/Argument_types#brigadier:string). Optional. Defaults to `POST` if there is a body, otherwise `GET`.

<!-- #endregion main  -->

## Behaviour
### Storage
When specifying a storage to `/http store`, it populates the storage with data depending on if the request was successfully fulfilled (errored or not), or if there was an internal Java exception.

If the request was successfully fulfilled, the storage will be filled with the following data:
```ts
{
  status_code: int,
  response: any // The response body. If the response body can be parsed to NBT, it will be. Otherwise, fallbacks to a string.
}
```

However, if there was an internal exception such as requesting to an unknown host or the request timed out, it will instead fill the storage will the following data:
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
The `/http` command has several limits put to prevent abuse such as throttling, data size, and more.
#### Rate Limits
There is a hard 50 millisecond rate limit set in the `/http` command. This cooldown is shared across the whole instance.

Trying to send requests too quickly will result in a command error and abort all operations such as storage writing and calling callback functions.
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
#### Nested HTTP callbacks
If you have a callback function in an `/http` command that also runs another `/http` command, the callback of that command will not be able to run another `/http` command.

For example:
::: code-group

```mcfunction [root_request.mcfunction]
# This will run
http callback ns:callback_request send "https://example.com"
```

```mcfunction [callback_request.mcfunction]
# This is called by `root_request.mcfunction` and will run.
http callback ns:callback_request2 send "https://example.com"
```

```mcfunction [callback_request2.mcfunction]
# This is called by `callback_request.mcfunction` but it will not run.
http send "https://example.com"
```
:::

### User Agent Header
The server imposes a custom user agent that cannot be overriden even if specified in headers.

This user agent header is formatted as this:
- `Legitimoose-HTTP-Command/1.0 (https://legitimoose.com; world:<world_uuid>)`
- Where `<world_uuid>` is the UUID of the world.

## Examples

- Send a plain GET request to an external server.
```mcfunction
http send "https://example.com" 
```

- Sending a POST request to an external server with a body stored in storage.
```mcfunction
http body storage ns:fetch data send "https://example.com" POST
```

- Specifying a callback function to run when the request has been fulfilled
::: code-group
```mcfunction [send_request.mcfunction]
http callback ns:request_callback send "https://example.com"
```

```mcfunction [request_callback.mcfunction]
# This runs when the HTTP request in `ns:send_request` has been fulfilled.
tellraw @a "Request is done!"
```
:::

- Getting a random world from a third party API, storing it in storage, then printing it to chat.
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