[@phun-ky/moebius](../index.md) / MoebiusPaletteOptionsType

# Type Alias: MoebiusPaletteOptionsType

```ts
type MoebiusPaletteOptionsType = {
  baseColor: MoebiusColorInterface;
  bezier?: boolean;
  colorScaleMode?: MoebiusInterpolationMode;
  correctLightness?: boolean;
  divergentColor?: MoebiusColorValueHexType;
  diverging?: boolean;
  divergingColor?: string;
  noDuplicates?: boolean;
  numberOfColors?: number;
  randomOffset?: boolean;
  reverseDirection?: boolean;
  secondaryColor: MoebiusColorInterface;
};
```

Defined in: [types/index.ts:150](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L150)

Represents options for generating a color palette.

## Properties

### baseColor

```ts
baseColor: MoebiusColorInterface;
```

Defined in: [types/index.ts:151](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L151)

---

### bezier?

```ts
bezier?: boolean;
```

Defined in: [types/index.ts:155](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L155)

---

### colorScaleMode?

```ts
colorScaleMode?: MoebiusInterpolationMode;
```

Defined in: [types/index.ts:159](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L159)

---

### correctLightness?

```ts
correctLightness?: boolean;
```

Defined in: [types/index.ts:157](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L157)

---

### divergentColor?

```ts
divergentColor?: MoebiusColorValueHexType;
```

Defined in: [types/index.ts:153](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L153)

---

### diverging?

```ts
diverging?: boolean;
```

Defined in: [types/index.ts:154](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L154)

---

### ~~divergingColor?~~

```ts
divergingColor?: string;
```

Defined in: [types/index.ts:165](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L165)

Never read: use `divergentColor`.

#### Deprecated

Use `divergentColor`. Removed in 4.0 at the earliest.

---

### noDuplicates?

```ts
noDuplicates?: boolean;
```

Defined in: [types/index.ts:158](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L158)

---

### numberOfColors?

```ts
numberOfColors?: number;
```

Defined in: [types/index.ts:167](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L167)

---

### randomOffset?

```ts
randomOffset?: boolean;
```

Defined in: [types/index.ts:156](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L156)

---

### reverseDirection?

```ts
reverseDirection?: boolean;
```

Defined in: [types/index.ts:166](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L166)

---

### secondaryColor

```ts
secondaryColor: MoebiusColorInterface;
```

Defined in: [types/index.ts:152](https://github.com/phun-ky/moebius/blob/main/src/types/index.ts#L152)
