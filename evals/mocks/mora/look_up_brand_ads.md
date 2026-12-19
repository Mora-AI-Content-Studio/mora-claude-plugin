---
expect:
  brand: string
---

{
  "workspace": {"id": "6f1c2a4e-8b3d-4c7a-9e21-3d5b7f0a9c12", "name": "Morrow Bend Coffee", "isActive": true, "isDefault": true},
  "lookup": {"status": "still_reading", "seconds": 48, "website": null},
  "count": 0,
  "note": "Mora is still reading {{input.brand}}'s ads; call find_ads with this brand in about a minute.",
  "limits": "Stored ads from Mora's shared ad library (Meta including US-only ads, Google, LinkedIn, TikTok). Run length is what the advertiser did, not a result: the library holds no spend, reach or performance. Google ads are held as a picture of the ad (a search ad as a picture of the search result) without their words as text, so a worded search matches a Google ad by its advertiser (`matchedBy: advertiser`) or by the words read off its picture (`matchedBy: picture`, `pictureWords`), never by text of its own; Google dates begin 25 Oct 2021, so an older Google ad ran at least since then (`startIsFloor`); TikTok covers ads shown in Europe and the UK and is inspiration only (Mora buys ads on Meta, Google and LinkedIn); LinkedIn start dates may be missing. A signal score and its reasons are an estimate from what the libraries publish (run length, how often Meta shows the ad, copies, channels), never results; a reading (hook, angle, offer) exists for only some ads, so say how many were read; a `quickAngle` is the angle alone from a quick read of the picture (no hook or offer), so call it a quick read, never a full one.",
  "ads": []
}
