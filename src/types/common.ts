export type KeysTemplateType<T extends Record<string, string>> = T[keyof T];

import type { BUTTON_COLOR_VARIANTS, ELEMENT_SIZES, ICONS_PICKER } from '~constants';

export type ElementSizeType = keyof typeof ELEMENT_SIZES;

export type IconPickerType = keyof typeof ICONS_PICKER;
export type ButtonColorVariantType = keyof typeof BUTTON_COLOR_VARIANTS;
