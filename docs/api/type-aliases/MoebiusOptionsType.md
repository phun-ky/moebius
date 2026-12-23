[@phun-ky/moebius](../index.md) / MoebiusOptionsType

# Type Alias: MoebiusOptionsType

```ts
type MoebiusOptionsType = {
  colorNames?: MoebiusColorNamesType | false;
};
```

Defined in: [types/index.ts:70](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L70)

Options for `Moebius()`.

## Properties

### colorNames?

```ts
colorNames?: MoebiusColorNamesType | false;
```

Defined in: [types/index.ts:75](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L75)

Color names to match colors against. Left out or `false`, no list is
loaded, no request is made and every color's `name` is `''`.
