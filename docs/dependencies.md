# Data path configuration

There are no injected dependencies. The package resolves its default `./data` directory against `appDir`.
Directory creation is the responsibility of consuming code.

## Integration with the it.rocks framework

The framework supplies the path during dependency binding.
[`configPath`](https://github.com/itrocks-ts/config) resolves the configured path against its declaring YAML file.
The framework supplies `../data` relative to `appDir` when the setting is absent.

## Configuration outside the it.rocks framework

Call `setDataPath(path, base?)` before opening data files, as shown in the
[standalone usage example](../README.md#usage-outside-the-itrocks-framework).
