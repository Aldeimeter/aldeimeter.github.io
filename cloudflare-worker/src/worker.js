const RU_COUNTRIES = ["RU"];
const COOKIE_NAME = "lang_pref";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

function getCookie(request, name) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? match[1] : null;
}

function addLangCookie(headers, value) {
  headers.append(
    "Set-Cookie",
    `${COOKIE_NAME}=${value}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax`
  );
  return headers;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Only the two language entry points are in scope — everything else
    // (assets, images, other routes) passes straight through untouched.
    if (path !== "/" && path !== "/ru" && path !== "/ru/") {
      return fetch(request);
    }

    if (path === "/ru" || path === "/ru/") {
      const originResponse = await fetch(request);
      const headers = addLangCookie(new Headers(originResponse.headers), "ru");
      return new Response(originResponse.body, {
        status: originResponse.status,
        statusText: originResponse.statusText,
        headers,
      });
    }

    // path === "/" — only auto-redirect on a true first visit. Once a
    // lang_pref cookie exists (set by a prior visit to either "/" or "/ru",
    // or by an explicit click on the nav language switcher), it always wins
    // over geo, so navigating "back to English" from /ru never loops.
    const existingPref = getCookie(request, COOKIE_NAME);

    if (!existingPref) {
      const country = request.cf?.country;
      if (RU_COUNTRIES.includes(country)) {
        const headers = addLangCookie(new Headers(), "ru");
        headers.set("Location", `${url.origin}/ru`);
        return new Response(null, { status: 302, headers });
      }
    }

    const originResponse = await fetch(request);
    const headers = addLangCookie(new Headers(originResponse.headers), "en");
    return new Response(originResponse.body, {
      status: originResponse.status,
      statusText: originResponse.statusText,
      headers,
    });
  },
};
