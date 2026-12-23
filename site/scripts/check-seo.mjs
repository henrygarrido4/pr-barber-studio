// Compare the built metadata with the static HTML, without running client scripts.
import fs from 'node:fs';
import path from 'node:path';

// Astro escapes text and attributes differently (e.g. &amp; in a title, &#38; in og:title).
const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
const decode = (s) => s.replace(/&(amp|quot|apos|lt|gt|nbsp|#\d+);/g,
  (_, key) => entities[key] ?? String.fromCodePoint(Number(key.slice(1))));
const text = (s) => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

export function checkSearchMetadata({ html, p, lang, en, published, site, dist, ids, titles, descriptions, errors }) {
  const fail = (message) => errors.push(`${p}: ${message}`);
  const meta = Object.fromEntries([...html.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g)]
    .map(([, key, value]) => [key, decode(value)]));
  const title = text(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? '');
  const description = meta.description;
  if (!title || titles.has(title)) fail('empty or duplicate title');
  if (!description?.trim() || descriptions.has(description)) fail('empty or duplicate description');
  titles.add(title);
  descriptions.add(description);

  if (meta['og:url'] !== site + p || meta['og:locale'] !== lang.replace('-', '_') ||
      meta['og:locale:alternate'] !== (published ? (p === en ? 'es_US' : 'en_US') : undefined)) fail('OG URL or locale mismatch');
  for (const prefix of ['og', 'twitter']) {
    if (meta[prefix + ':title'] !== title || meta[prefix + ':description'] !== description) fail(`${prefix} snippet mismatch`);
  }
  const image = meta['og:image'];
  if (!image?.startsWith(site + '/_astro/') || !fs.existsSync(path.join(dist, image.slice(site.length))) ||
      !(Number(meta['og:image:width']) > 0 && Number(meta['og:image:height']) > 0) || !meta['og:image:alt']?.trim() ||
      meta['twitter:image'] !== image || meta['twitter:image:alt'] !== meta['og:image:alt']) fail('missing or inconsistent social image');

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocks.length !== 1) return fail('expected one JSON-LD graph');
  let data;
  try { data = JSON.parse(blocks[0][1]); }
  catch (error) { return fail(`invalid JSON-LD (${error.message})`); }
  const nodes = data['@graph'];
  if (data['@context'] !== 'https://schema.org' || !Array.isArray(nodes)) return fail('invalid schema graph');
  if (/"(Review|AggregateRating|Rating|review|aggregateRating|reviewRating|ratingValue)"|★/.test(JSON.stringify(data))) fail('review, rating or owner marker in JSON-LD');
  const find = (type) => nodes.find((node) => node['@type'] === type);
  const page = find(en === '/faq/' ? 'FAQPage' : 'WebPage');
  if (!page || page.url !== site + p || page['@id'] !== site + p + '#webpage' || page.inLanguage !== lang ||
      page.name !== title || page.description !== description) return fail('page schema disagrees with head');

  const businessId = site + '/#business';
  const shop = find('HairSalon');
  const headerBook = (html.match(/<a [^>]*>/g) ?? []).find((tag) =>
    tag.includes('data-event="squire_booking_click"') && tag.includes('data-cta-location="header"'));
  const booking = headerBook?.match(/href="([^"]+)"/)?.[1];
  if (en === '/' || en === '/visit/') {
    const a = shop?.address;
    const footer = html.match(/<footer\b[^>]*>(.*?)<\/footer>/s)?.[1] ?? '';
    // Astro can add scoped data attributes to each line break in the footer.
    const address = text(footer.match(/<address\b[^>]*>(.*?)<\/address>/s)?.[1]?.replace(/<br\b[^>]*>/gi, ' ') ?? '');
    if (shop?.['@id'] !== businessId || !a || address !== `${shop.name} ${a.streetAddress} ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}` ||
        !footer.includes(`href="tel:${shop.telephone}"`)) fail('HairSalon identity, address or phone differs from footer');
    const map = decode(html.match(/<iframe [^>]*src="([^"]+)"/)?.[1] ?? '');
    if (!URL.canParse(map) || !/^\d+$/.test(new URL(map).searchParams.get('cid') ?? '')) fail('missing Google Maps shop pin');
    const directions = [...html.matchAll(/<a [^>]*data-event="directions_click"[^>]*>/g)];
    const destination = a && `${shop.name}, ${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}`;
    if (!directions.length || directions.some(([tag]) => {
      const href = decode(tag.match(/href="([^"]+)"/)?.[1] ?? '');
      if (!URL.canParse(href)) return true;
      const url = new URL(href);
      return url.origin + url.pathname !== 'https://www.google.com/maps/dir/' ||
        !url.searchParams.get('destination_place_id') || url.searchParams.get('destination') !== destination;
    })) fail('directions lack a place ID or differ from the postal address');
  }
  if (shop || en === '/book/') {
    if (!booking || (shop ?? page).potentialAction?.target !== decode(booking)) fail('reservation target differs from shop CTA');
  }
  if (en === '/about/') {
    const person = find('Person');
    if (person?.worksFor?.['@id'] !== businessId || person.image) fail('invalid barber reference or portrait');
  }

  const main = html.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1] ?? '';
  const visible = text(main);
  const profile = html.match(/<footer\b.*?href="(https:\/\/www\.instagram\.com\/[^"]+)"/s)?.[1];
  if (!profile || (['/', '/book/', '/about/', '/gallery/'].includes(en) && !main.includes(`href="${profile}"`)))
    fail('missing or inconsistent Instagram link');
  if (en === '/about/' && !find('Person')?.sameAs?.includes(profile)) fail('Instagram does not match the barber profile');
  if (en === '/book/' && (!main.includes(`href="${booking}"`) || !main.includes('href="tel:')))
    fail('booking page needs both SQUIRE and a call link');
  const services = nodes.filter((node) => node['@type'] === 'Service');
  const menuRows = (main.match(/<tr\b[^>]*>.*?<\/tr>/gs) ?? []).filter((row) => row.includes('data-service-id='));
  if (en === '/services/' && services.length !== menuRows.length) fail('service count differs from menu');
  // The fade guide asks which service to choose. Johnny has not assigned it a SQUIRE menu item.
  if (en === '/services/fades/') {
    if (services.length || page.mainEntity?.length) fail('unconfirmed SQUIRE association on fade guide');
  } else if (en.startsWith('/services/') && !services.length) fail('missing service schema');
  if (new Set(services.map((s) => s['@id'])).size !== services.length) fail('duplicate service ID');
  for (const service of services) {
    if (!URL.canParse(service.url)) { fail(`invalid service URL for ${service.name}`); continue; }
    const url = new URL(service.url);
    const target = ids.get(url.pathname);
    if (url.origin !== site || !target || (url.hash && !target.has(url.hash.slice(1)))) fail(`invalid service URL ${service.url}`);
    if (!visible.includes(service.name) || !visible.includes(service.serviceType) || service.provider?.['@id'] !== businessId ||
        !page.mainEntity?.some((ref) => ref['@id'] === service['@id'])) fail(`service mismatch for ${service.name}`);
    const [offer, inShop] = Array.isArray(service.offers) ? service.offers : [service.offers];
    if (en === '/services/') {
      const row = menuRows.find((row) => text(row).startsWith(service.name));
      if (url.hash && !row?.split('>')[0].includes(`id="${url.hash.slice(1)}"`)) fail(`service link points to the wrong row for ${service.name}`);
      const price = row && !row.includes('data-placeholder="star"') ? text(row).match(/\$(\d+(?:\.\d+)?)/)?.[1] : undefined;
      if (!row || (price ? Number(price) !== Number(offer?.price) : !!offer)) fail(`offer differs from approved menu price for ${service.name}`);
      const secondPrice = row && text(row).match(/\$(\d+) (?:in shop|en el local)/)?.[1];
      if (secondPrice ? Number(secondPrice) !== Number(inShop?.price) : !!inShop) fail(`in-shop price mismatch for ${service.name}`);
    }
    if (offer && (offer.priceCurrency !== 'USD' || !visible.includes('$' + Number(offer.price)) ||
        offer.seller?.['@id'] !== businessId || !html.includes(`href="${offer.url}"`))) fail(`offer mismatch for ${service.name}`);
    if (inShop && (inShop.priceCurrency !== 'USD' || !visible.includes('$' + Number(inShop.price)) ||
        inShop.availableAtOrFrom?.['@id'] !== businessId || inShop.seller?.['@id'] !== businessId))
      fail(`in-shop offer mismatch for ${service.name}`);
  }
  if (en === '/faq/') {
    const answers = [...main.matchAll(/<details\b[^>]*>\s*<summary>(.*?)<\/summary>(.*?)<\/details>/gs)]
      .filter(([block]) => !block.includes('data-placeholder="star"'))
      .map(([, q, a]) => [text(q), text(a)]);
    const schemaAnswers = page.mainEntity?.map((q) => [q.name, q.acceptedAnswer?.text]);
    if (!answers.length || JSON.stringify(answers) !== JSON.stringify(schemaAnswers)) fail('FAQ schema differs from approved visible answers');
  }
}
