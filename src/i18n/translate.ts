import en from './en.js';

export function translate(locale: string, source: string) {
  if (locale === 'en') return (en as Record<string, string>)[source] ?? source;
  return source === 'One size' ? 'Універсальний' : source;
}

export function productCount(locale: string, count: number) {
  const form = new Intl.PluralRules(locale).select(count);
  const word =
    locale === 'en'
      ? form === 'one'
        ? 'product'
        : 'products'
      : {
          zero: 'товарів',
          two: 'товари',
          one: 'товар',
          few: 'товари',
          many: 'товарів',
          other: 'товару',
        }[form];
  return `${count} ${word}`;
}
