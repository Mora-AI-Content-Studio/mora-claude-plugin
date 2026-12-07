{
  "count": 6,
  "workspace": {
    "id": "6f1c2a4e-8b3d-4c7a-9e21-3d5b7f0a9c12",
    "name": "Morrow Bend Coffee",
    "isActive": true,
    "isDefault": true
  },
  "note": null,
  "limits": "Stored ads from Mora's shared ad library (Meta including US-only ads, Google, LinkedIn, TikTok). Run length is what the advertiser did, not a result: the library holds no spend, reach or performance. Google ads are held as a picture of the ad (a search ad as a picture of the search result) without their words as text, so a worded search matches a Google ad by its advertiser (`matchedBy: advertiser`) or by the words read off its picture (`matchedBy: picture`, `pictureWords`), never by text of its own; Google dates begin 25 Oct 2021, so an older Google ad ran at least since then (`startIsFloor`); TikTok covers ads shown in Europe and the UK and is inspiration only (Mora buys ads on Meta, Google and LinkedIn); LinkedIn start dates may be missing. A signal score and its reasons are an estimate from what the libraries publish (run length, how often Meta shows the ad, copies, channels), never results; a reading (hook, angle, offer) exists for only some ads, so say how many were read; a `quickAngle` is the angle alone from a quick read of the picture (no hook or offer), so call it a quick read, never a full one.",
  "patterns": {
    "ads": 6,
    "advertisers": 1,
    "read": 5,
    "channels": [
      {
        "label": "meta",
        "count": 6
      }
    ],
    "formats": {
      "video": 2,
      "static": 4
    },
    "medianRunDays": 75.5,
    "runKnown": 6,
    "hooks": [
      {
        "text": "Placeholder hook C",
        "advertiser": "{{input.brand}}",
        "channel": "meta",
        "runDays": 151
      },
      {
        "text": "Placeholder hook D",
        "advertiser": "{{input.brand}}",
        "channel": "meta",
        "runDays": 97
      }
    ],
    "angles": [
      {
        "label": "routine",
        "count": 5
      }
    ],
    "awareness": [
      {
        "label": "problem_aware",
        "count": 5
      }
    ],
    "proof": [],
    "offers": [],
    "ctas": [
      {
        "label": "Shop now",
        "count": 4
      },
      {
        "label": "Learn more",
        "count": 2
      }
    ],
    "landingPages": [],
    "basis": "Counts are of these 6 stored ads, not of the market. Angles, awareness, proof and offers come from the 5 that have been read; the other 1 are not counted there. Opening lines are each ad's own words. Run length is what the advertiser did, never a result."
  },
  "looks": {
    "read": 5,
    "wordsOnly": 0,
    "angleOnly": 0,
    "notRead": 1,
    "pictures": [],
    "shots": [],
    "onPictureWords": []
  }
}
