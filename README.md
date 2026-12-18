# Free UTM Builder for Google Analytics 4 (GA4)

**Live tool:** https://losangelesseoinc.com/tools/utm-builder/

A free UTM link builder from [Los Angeles SEO Inc](https://losangelesseoinc.com), an SEO agency in Los Angeles since 2013. It builds clean tracking links and warns you about the mistakes that make GA4 show traffic as "Unassigned".

![Free UTM Builder for GA4](banner.png)

![Screenshot of the UTM builder](screenshot.png)

## Features

- **8 presets:** Google Business Profile, Facebook ad, Instagram bio, email newsletter, Google Ads, print / QR code, LinkedIn post and text message, each with a short tip
- **All six UTM fields:** `utm_source`, `utm_medium`, `utm_campaign`, `utm_id`, `utm_term`, `utm_content`
- **GA4 checks:** warns when the medium isn't one GA4 sorts into a channel by default, when the medium is missing, and when mixed case would create duplicate rows
- **Clean links:** lowercase and space-to-hyphen options, and existing UTM tags in a pasted URL are replaced, not duplicated
- **Recent links:** the last 8 copied links are kept in your browser only (`localStorage`), and any of them can be loaded back into the form

## Run it yourself

No build step and no dependencies. Open `index.html`, or add these three files to any site:

```html
<link rel="stylesheet" href="utm-builder.css">
<div class="laseo-tool" id="laseo-tool-utm"><div class="lt-app"></div></div>
<script src="utm-builder.js"></script>
```

It runs entirely in the browser: no server calls, no cookies, no tracking.

## More free tools

Schema markup generator, SEO audit, website speed test, broken link checker, redirect checker and SEO ROI calculator: https://losangelesseoinc.com/tools/

## License

MIT, see [LICENSE](LICENSE).
