import { catalog } from '../../shared/catalog.js';
import { tshirtFront, tshirtBack } from '../assets/imgs/png/tshirt/index';
import {
  hoodieFront,
  hoodieLeft,
  hoodieRight,
  hoodieBack,
} from '../assets/imgs/png/hoodie/index';
import {
  hatFront,
  hatBack,
  hatRight,
  hatLeft,
} from '../assets/imgs/png/hat/index';
import { capFront, capBack } from '../assets/imgs/png/cap/index';
import { bagFront, bagBack } from '../assets/imgs/png/bag/index';
import { cupFront, cupBack } from '../assets/imgs/png/cup/index';
import { stickerFront } from '../assets/imgs/png/sticker/index';
import { bottleFront } from '../assets/imgs/png/bottle/index';
import {
  Bag,
  Bottle,
  Cap,
  Cups,
  Hat,
  Hoodie,
  Stickers,
  Tshirt,
} from '../assets/imgs/png/index.js';

const catalogImages = [Tshirt, Hoodie, Hat, Cap, Bag, Cups, Stickers, Bottle];
export const productsData = catalog.map((product, index) => ({
  ...product,
  img: catalogImages[index],
}));

export const productImages: Record<number, Record<string, string>> = {
  1: { front: tshirtFront, back: tshirtBack },
  2: {
    front: hoodieFront,
    back: hoodieBack,
    left_sleeve: hoodieLeft,
    right_sleeve: hoodieRight,
  },
  3: {
    front: hatFront,
    back: hatBack,
    left_sleeve: hatLeft,
    right_sleeve: hatRight,
  },
  4: { front: capFront, back: capBack },
  5: { front: bagFront, back: bagBack },
  6: { front: cupFront, back: cupBack },
  7: { front: stickerFront },
  8: { front: bottleFront },
};
