/* Sources of the pictures that are not in photos.ts: the cans, the logo, the 3D scans and the typefaces. */
const C = 'https://commons.wikimedia.org/wiki/File:', BYSA = 'https://creativecommons.org/licenses/by-sa/4.0/', CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/'
export type CanSource = { title: string; author: string; licence: string; licenceUrl: string; page: string; cans: string[] }

/** The label of each can was unrolled from one of these photographs and wrapped around a 3D can. */
export const CAN_SOURCES: CanSource[] = [
  { title: 'Monster Basic', author: 'Mathious Ier', licence: 'CC0', licenceUrl: CC0, page: C + 'Monster_Basic.jpg', cans: ['original-green'] },
  { title: 'Monster Zero Sucre', author: 'Mathious Ier', licence: 'CC0', licenceUrl: CC0, page: C + 'Monster_Zero_Sucre.jpg', cans: ['ultra-white'] },
  { title: 'Monster Mango Loco', author: 'Mathious Ier', licence: 'CC0', licenceUrl: CC0, page: C + 'Monster_Mango_Loco.jpg', cans: ['mango-loco'] },
  { title: 'Monster Energy Ultra Strawberry Dreams', author: 'AhmedMX', licence: 'CC0', licenceUrl: CC0, page: C + 'Monster_Energy_Ultra_Strawberry_Dreams.jpg', cans: ['ultra-strawberry-dreams'] },
  { title: 'Monster Energy drinks 09', author: 'Oto Zapletal', licence: 'CC BY-SA 4.0', licenceUrl: BYSA, page: C + 'Monster_Energy_drinks_09.jpg', cans: ['pacific-punch', 'khaotic', 'monarch', 'pipeline-punch', 'ultra-watermelon', 'ultra-paradise', 'ultra-fiesta-mango', 'nitro-super-dry'] },
  { title: 'Collectionofmonsterenergyinkherson', author: 'MoleyN88', licence: 'CC BY-SA 4.0', licenceUrl: BYSA, page: C + 'Collectionofmonsterenergyinkherson.jpg', cans: ['ultra-red', 'ultra-gold', 'java-mean-bean', 'reserve-white-pineapple', 'rehab-tea-lemonade'] },
]
export const LOGO = C + 'Logo_Monster_Energy.webp'
export const FONTS = [
  { name: 'Archivo', author: 'Omnibus-Type', licence: 'SIL Open Font License 1.1', url: 'https://fonts.google.com/specimen/Archivo' },
  { name: 'Inter', author: 'Rasmus Andersson', licence: 'SIL Open Font License 1.1', url: 'https://fonts.google.com/specimen/Inter' },
  { name: 'Chivo Mono', author: 'Omnibus-Type', licence: 'SIL Open Font License 1.1', url: 'https://fonts.google.com/specimen/Chivo+Mono' },
  { name: 'Permanent Marker', author: 'Font Diner', licence: 'Apache License 2.0', url: 'https://fonts.google.com/specimen/Permanent+Marker' },
]
export const SCANS = ['fern_02', 'food_kiwi_01', 'food_lime_01', 'food_lychee_01', 'food_pomegranate_01', 'lemon', 'brown_mud_dry', 'concrete_wall_006'].map(id => ({ id, url: 'https://polyhaven.com/a/' + id }))
