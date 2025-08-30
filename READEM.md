# GenZScript Transpiler

A fun transpiler that converts Gen Z slang into JavaScript.

## Usage

Create a `genz.config.json` file in your project directory with the following format:

```json
{
  "inputDir": "./src",
  "outputDir": "./dist",
  "fileExtension": ".genz"
}
```

Run the transpiler:

```bash
genzscript
```

You can also pass command-line arguments to override the config:

```bash
genzscript ./src ./dist .genz
```

## License

[MIT License](https://github.com/ermi111/genzscript?tab=MIT-1-ov-file)
