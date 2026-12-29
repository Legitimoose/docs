# Writing Command Pages

A command page is a page located in `/docs/commands/`. These pages document all the technical aspects about a command.

When writing command pages, follow the instructions listed below:
- The markdown file of a command page must be named exactly as the command.
- Multiple commands cannot be grouped into one single markdown file, no matter how small they are. You must separate them into each of their own files. 
  * Grouping them must be done outside of the commands directory by referencing the individual command files instead by either linking to the pages or using the [`@include` markdown extension](https://vitepress.dev/guide/markdown#markdown-file-inclusion).
- You must write down examples on how to use the command if it is complex enough, otherwise it isn't needed.
- The contents of these pages must be purely technical and not include guides on how to use it except for the short examples at the bottom of the page to show the syntax and some behaviours.
- You must include the proper region markers so other pages can easily include them in their content.
- You must follow the style guide to know proper formatting and other stuff.

## Style Guide
### Page Layout
Each command page follows this layout:
- **`h1` Title of the Command**
  * Append the lowest rank required to use the command here if there is any.
  * Use the rank components located inside `/docs/components/ranks/...`
- One line summary of the command.
- Extra description about the command.
- An image if necessary.
- An info block containing additional info such as:
  * Whether this can be used inside a data pack.
  * If the features of this command are documented inside another page like [`/worldsettings`](/commands/worldsettings).
  * The lowest world role needed to use this command.
  * The lowest rank needed to use this command.
    * Specify if it's an individual player or if everyone in the world can use it if the owner of the world has that rank.
- **`h3` Aliases**
- A dotted list of the command aliases.
- **`h2` Syntax**
- An MCFunction code block containing the syntax of the command.
- **`h2 or h3` Arguments**
- The arguments of this command. If this section is short enough, use a heading 3, but if it's long enough like in [`/http`](/commands/http), use a heading 2.
- **`h2` Behaviour**
- Specifies how the command behaves in different situations, how it errors, etc.
- **`h2` Examples**
- A list of code blocks or code groups with a matching description above it showing an example on how to use the command.
### Writing Aliases
When writing aliases, just follow the format below:
```md
### Aliases
- `/alias`
- `/anotheralias`
...
```

### Writing Syntax
The syntax of commands used here is a modified version of how the [Minecraft Wiki](https://minecraft.wiki/w/Commands#Syntax) does it.

| Decorator     | Meaning       |
| :-----------: | :------------ |
| `entry`<br />`(entry\|entry)`<br />`(entry\|entry\|entry)`<br />... | The entry or one of the entries. |
| `entry`<br />`[entry\|entry]`<br />`[entry\|entry\|entry]`<br />... | Nothing, the entry, or one of the entries. |
| `-> command` | Goes back to the arguments of the command |
| `-> [command]` | Nothing or goes back to the arguments of the command. |
| `..` | Start of a subcommand list |
| `\| command` | A subcommand / argument / subargument |

| Entry | Meaning |
| :---: | :------ |
| `plain text` | The entry literally. | 
| `<argument name>` | An appropriate value or multiple appropriate values depending on the type of this argument. |
#### Example:
![Syntax Example](./syntax_example.png)
### Writing Arguments
The title of an argument should be 1 level below the heading of the arguments. It should also include the arrows. If there are duplicate names of the argument, include the previous subcommand in the title to differentiate them. For example, the titles of the command below would be:
```mcfunction
my-command subcommand1 <my_argument> subcommand2 <my_argument>
```
- `subcommand1 <my_argument>`
- `subcommand2 <my_argument>`

If the arguments are part of a subcommand instead, also include the subcommand in the title like so:
```mcfunction
my-command ..
  | foo <bar>
  | fizz <buzz>
```
- `foo <bar>`
- `fizz <buzz>`

If a subcommand has multiple arguments following it, they can be grouped into one title and block:

```mcfunction
my-command subcommand <arg1> <arg2> [<optional_arg3>]
```
- `subcommand <arg1> <arg2> [<optional_arg3>]`

When there are nested subcommands, make sure to nest the arguments too by changing the level of the heading depending on how nested it is. For example:
```mcfunction
my-command ..
  | foo <bar>
    | fizz <buzz>
  | oof
    | shiver <metimbers>
      | reef <moose>
```

Would be formatted like:

```md
### Arguments
#### `foo <bar> ..`
##### `.. fizz <buzz>`

#### `oof ..`
##### `.. shiver <metimbers> ..`
###### `.. reef <moose>`

#### `[optional literal]`
```

The description of an argument should be a dotted list with the following:
- Description of the command. If it is already self-explanatory, may be excluded.
- If this argument supports any extra features from Legitimoose such as MiniMessage formatting. May be combined with the argument type line if it is straightforward.
- The argument type with a link redirecting to the correct argument type in `https://minecraft.wiki/w/Argument_types`.
  * Append whether this is optional or not.
  * Not needed if the argument is a literal.
- How this command behaves if the argument is optional. If there are no behavioral changes, this may be excluded.

#### Examples:
![Argument Example 1](./argument_example1.png)
![Argument Example 2](./argument_example2.png)
![Argument Example 3](./argument_example3.png)

### Writing Behaviour
This section does not have a strict format to it. Just please make sure that it is easy to follow by using easy to read sentences, formatting, and adding proper headings to section things into chunks.

### Writing Examples
Use a dotted list of descriptions and code blocks or groups to section things off and keep things tidy. For example:
```md
## Examples
- A descriptive description for this example
‍ ```mcfunction
 my-command @a does @n[name="things"]
‍ ```

- Description of another example with multiple code blocks combined into a code group:
::: code-group

‍ ```mcfunction [filename.mcfunction]
 // Call other_file.mcfunction
 function ns:other_file
‍ ```

‍ ```mcfunction [other_file.mcfunction]
 say Hi! I got called :D
‍ ```
:::

<!--The code blocks in this example are indented by one space to prevent them breaking the formatting of this code block.-->
```
## Template
We've provided a template to see the full formatted structure of a command page for you to understand it better or copy some of its contents too.

Its source code is also included below the page.

[Click this to see the command page template.](./template.md)