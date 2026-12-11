/** The GONDI API's origin, for authentication and the lending API alike; `GONDI_URL` overrides it. */
export const apiDomain = () => process.env.GONDI_URL ?? 'https://api.gondi.xyz';
