---
expect:
  brand: string
---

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
  "ads": [
    {
      "advertiser": "{{input.brand}}",
      "channel": "meta",
      "format": "single_image",
      "isVideo": false,
      "running": false,
      "runStatus": "last_seen",
      "lastSeen": "2026-11-30",
      "endedOn": null,
      "runDays": 63,
      "versions": 1,
      "industry": "food_drink",
      "headline": "Placeholder headline A (eval fixture)",
      "text": "Placeholder primary text A. Invented eval fixture, not a real ad.",
      "signalScore": 31,
      "whyShown": [
        "Ran 63 days"
      ],
      "reading": {
        "hook": "Placeholder hook A",
        "visual": null,
        "angle": "routine",
        "offer": null,
        "awareness": "problem_aware",
        "proofType": "none",
        "audience": null,
        "readAt": "2026-11-28T09:14:00Z"
      },
      "visualReading": {
        "status": "read",
        "note": "decode stored for this ad.",
        "picture": "Placeholder picture A",
        "angle": "routine",
        "angleFrom": "decode",
        "hook": "Placeholder hook A",
        "onPictureWords": [],
        "opening": null,
        "lines": [],
        "linesCut": false,
        "video": null,
        "readFrom": [
          "picture"
        ]
      },
      "libraryUrl": "https://www.facebook.com/ads/library/?id=714237894961554",
      "moraUrl": "https://app.mora-marketer.com/discover?ad=meta-714237894961554",
      "libraryAdRef": "library-ad:meta:714237894961554"
    },
    {
      "advertiser": "{{input.brand}}",
      "channel": "meta",
      "format": "video",
      "isVideo": true,
      "running": false,
      "runStatus": "last_seen",
      "lastSeen": "2026-11-30",
      "endedOn": null,
      "runDays": 12,
      "versions": 1,
      "industry": "food_drink",
      "headline": "Placeholder headline B (eval fixture)",
      "text": "Placeholder primary text B. Invented eval fixture, not a real ad.",
      "signalScore": 20,
      "whyShown": [
        "Ran 12 days"
      ],
      "reading": {
        "hook": "Placeholder hook B",
        "visual": null,
        "angle": "routine",
        "offer": null,
        "awareness": "problem_aware",
        "proofType": "none",
        "audience": null,
        "readAt": "2026-11-28T09:14:00Z"
      },
      "visualReading": {
        "status": "read",
        "note": "decode stored for this ad.",
        "picture": "Placeholder picture B",
        "angle": "routine",
        "angleFrom": "decode",
        "hook": "Placeholder hook B",
        "onPictureWords": [],
        "opening": null,
        "lines": [],
        "linesCut": false,
        "video": null,
        "readFrom": [
          "picture"
        ]
      },
      "libraryUrl": "https://www.facebook.com/ads/library/?id=730978746513738",
      "moraUrl": "https://app.mora-marketer.com/discover?ad=meta-730978746513738",
      "libraryAdRef": "library-ad:meta:730978746513738"
    },
    {
      "advertiser": "{{input.brand}}",
      "channel": "meta",
      "format": "single_image",
      "isVideo": false,
      "running": false,
      "runStatus": "last_seen",
      "lastSeen": "2026-11-30",
      "endedOn": null,
      "runDays": 151,
      "versions": 1,
      "industry": "food_drink",
      "headline": "Placeholder headline C (eval fixture)",
      "text": "Placeholder primary text C. Invented eval fixture, not a real ad.",
      "signalScore": 75,
      "whyShown": [
        "Ran 151 days"
      ],
      "reading": {
        "hook": "Placeholder hook C",
        "visual": null,
        "angle": "routine",
        "offer": null,
        "awareness": "problem_aware",
        "proofType": "none",
        "audience": null,
        "readAt": "2026-11-28T09:14:00Z"
      },
      "visualReading": {
        "status": "read",
        "note": "decode stored for this ad.",
        "picture": "Placeholder picture C",
        "angle": "routine",
        "angleFrom": "decode",
        "hook": "Placeholder hook C",
        "onPictureWords": [],
        "opening": null,
        "lines": [],
        "linesCut": false,
        "video": null,
        "readFrom": [
          "picture"
        ]
      },
      "libraryUrl": "https://www.facebook.com/ads/library/?id=480852608126403",
      "moraUrl": "https://app.mora-marketer.com/discover?ad=meta-480852608126403",
      "libraryAdRef": "library-ad:meta:480852608126403"
    },
    {
      "advertiser": "{{input.brand}}",
      "channel": "meta",
      "format": "single_image",
      "isVideo": false,
      "running": false,
      "runStatus": "last_seen",
      "lastSeen": "2026-11-30",
      "endedOn": null,
      "runDays": 97,
      "versions": 1,
      "industry": "food_drink",
      "headline": "Placeholder headline D (eval fixture)",
      "text": "Placeholder primary text D. Invented eval fixture, not a real ad.",
      "signalScore": 48,
      "whyShown": [
        "Ran 97 days"
      ],
      "reading": null,
      "visualReading": {
        "status": "not_read",
        "note": "No reading of this ad is stored yet. Do not describe its picture; open it in Mora to read it.",
        "picture": null,
        "angle": null,
        "angleFrom": null,
        "hook": null,
        "onPictureWords": [],
        "opening": null,
        "lines": [],
        "linesCut": false,
        "video": null,
        "readFrom": []
      },
      "libraryUrl": "https://www.facebook.com/ads/library/?id=157364399409547",
      "moraUrl": "https://app.mora-marketer.com/discover?ad=meta-157364399409547",
      "libraryAdRef": "library-ad:meta:157364399409547"
    },
    {
      "advertiser": "{{input.brand}}",
      "channel": "meta",
      "format": "single_image",
      "isVideo": false,
      "running": false,
      "runStatus": "last_seen",
      "lastSeen": "2026-11-30",
      "endedOn": null,
      "runDays": 30,
      "versions": 1,
      "industry": "food_drink",
      "headline": "Placeholder headline E (eval fixture)",
      "text": "Placeholder primary text E. Invented eval fixture, not a real ad.",
      "signalScore": 20,
      "whyShown": [
        "Ran 30 days"
      ],
      "reading": {
        "hook": "Placeholder hook E",
        "visual": null,
        "angle": "routine",
        "offer": null,
        "awareness": "problem_aware",
        "proofType": "none",
        "audience": null,
        "readAt": "2026-11-28T09:14:00Z"
      },
      "visualReading": {
        "status": "read",
        "note": "decode stored for this ad.",
        "picture": "Placeholder picture E",
        "angle": "routine",
        "angleFrom": "decode",
        "hook": "Placeholder hook E",
        "onPictureWords": [],
        "opening": null,
        "lines": [],
        "linesCut": false,
        "video": null,
        "readFrom": [
          "picture"
        ]
      },
      "libraryUrl": "https://www.facebook.com/ads/library/?id=898994804378338",
      "moraUrl": "https://app.mora-marketer.com/discover?ad=meta-898994804378338",
      "libraryAdRef": "library-ad:meta:898994804378338"
    },
    {
      "advertiser": "{{input.brand}}",
      "channel": "meta",
      "format": "video",
      "isVideo": true,
      "running": false,
      "runStatus": "last_seen",
      "lastSeen": "2026-11-30",
      "endedOn": null,
      "runDays": 88,
      "versions": 1,
      "industry": "food_drink",
      "headline": "Placeholder headline F (eval fixture)",
      "text": "Placeholder primary text F. Invented eval fixture, not a real ad.",
      "signalScore": 44,
      "whyShown": [
        "Ran 88 days"
      ],
      "reading": {
        "hook": "Placeholder hook F",
        "visual": null,
        "angle": "routine",
        "offer": null,
        "awareness": "problem_aware",
        "proofType": "none",
        "audience": null,
        "readAt": "2026-11-28T09:14:00Z"
      },
      "visualReading": {
        "status": "read",
        "note": "decode stored for this ad.",
        "picture": "Placeholder picture F",
        "angle": "routine",
        "angleFrom": "decode",
        "hook": "Placeholder hook F",
        "onPictureWords": [],
        "opening": null,
        "lines": [],
        "linesCut": false,
        "video": null,
        "readFrom": [
          "picture"
        ]
      },
      "libraryUrl": "https://www.facebook.com/ads/library/?id=083013717692833",
      "moraUrl": "https://app.mora-marketer.com/discover?ad=meta-083013717692833",
      "libraryAdRef": "library-ad:meta:083013717692833"
    }
  ]
}
