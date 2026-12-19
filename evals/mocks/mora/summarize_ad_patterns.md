{
  "count": 34,
  "workspace": {
    "id": "6f1c2a4e-8b3d-4c7a-9e21-3d5b7f0a9c12",
    "name": "Morrow Bend Coffee",
    "isActive": true,
    "isDefault": true
  },
  "note": null,
  "limits": "Stored ads from Mora's shared ad library (Meta including US-only ads, Google, LinkedIn, TikTok). Run length is what the advertiser did, not a result: the library holds no spend, reach or performance. Google ads are held as a picture of the ad (a search ad as a picture of the search result) without their words as text, so a worded search matches a Google ad by its advertiser (`matchedBy: advertiser`) or by the words read off its picture (`matchedBy: picture`, `pictureWords`), never by text of its own; Google dates begin 25 Oct 2021, so an older Google ad ran at least since then (`startIsFloor`); TikTok covers ads shown in Europe and the UK and is inspiration only (Mora buys ads on Meta, Google and LinkedIn); LinkedIn start dates may be missing. A signal score and its reasons are an estimate from what the libraries publish (run length, how often Meta shows the ad, copies, channels), never results; a reading (hook, angle, offer) exists for only some ads, so say how many were read; a `quickAngle` is the angle alone from a quick read of the picture (no hook or offer), so call it a quick read, never a full one.",
  "patterns": {
    "ads": 34,
    "advertisers": 9,
    "read": 11,
    "channels": [
      {
        "label": "meta",
        "count": 26
      },
      {
        "label": "tiktok",
        "count": 5
      },
      {
        "label": "linkedin",
        "count": 3
      }
    ],
    "formats": {
      "video": 9,
      "static": 25
    },
    "medianRunDays": 88,
    "runKnown": 31,
    "hooks": [
      {
        "text": "Roasted Monday. At your door Thursday.",
        "advertiser": "Harbor Lane Roasters",
        "channel": "meta",
        "runDays": 214
      },
      {
        "text": "Never run out of coffee again",
        "advertiser": "Cinder Peak Coffee",
        "channel": "meta",
        "runDays": 163
      },
      {
        "text": "POV: your coffee knows your schedule better than you do.",
        "advertiser": "Pale Fox Coffee Club",
        "channel": "tiktok",
        "runDays": 97
      }
    ],
    "angles": [
      {
        "label": "freshness_proof",
        "count": 5
      },
      {
        "label": "convenience",
        "count": 4
      },
      {
        "label": "identity",
        "count": 2
      }
    ],
    "awareness": [
      {
        "label": "problem_aware",
        "count": 7
      },
      {
        "label": "solution_aware",
        "count": 4
      }
    ],
    "proof": [
      {
        "label": "roast_date",
        "count": 3
      }
    ],
    "offers": [
      {
        "text": "30% off first bag",
        "advertiser": "Harbor Lane Roasters"
      },
      {
        "text": "free shipping",
        "advertiser": "Cinder Peak Coffee"
      },
      {
        "text": "2 free bags",
        "advertiser": "Pale Fox Coffee Club"
      }
    ],
    "ctas": [
      {
        "label": "Shop now",
        "count": 14
      },
      {
        "label": "Subscribe",
        "count": 9
      },
      {
        "label": "Learn more",
        "count": 6
      }
    ],
    "landingPages": [
      {
        "label": "harborlaneroasters.example",
        "count": 8
      },
      {
        "label": "cinderpeak.example",
        "count": 6
      }
    ],
    "basis": "Counts are of these 34 stored ads, not of the market. Angles, awareness, proof and offers come from the 11 that have been read; the other 23 are not counted there. Opening lines are each ad's own words. Run length is what the advertiser did, never a result."
  },
  "looks": {
    "read": 9,
    "wordsOnly": 12,
    "angleOnly": 4,
    "notRead": 9,
    "pictures": [
      {
        "label": "Product bag on a doorstep",
        "count": 3
      },
      {
        "label": "Handheld kitchen video",
        "count": 3
      }
    ],
    "shots": [
      {
        "label": "close_up",
        "count": 4
      },
      {
        "label": "handheld",
        "count": 5
      }
    ],
    "onPictureWords": [
      {
        "advertiser": "Harbor Lane Roasters",
        "channel": "meta",
        "words": [
          "ROASTED MONDAY",
          "30% OFF FIRST BAG"
        ],
        "moraUrl": "https://app.mora-marketer.com/discover?ad=meta-1"
      },
      {
        "advertiser": "Cinder Peak Coffee",
        "channel": "meta",
        "words": [
          "NEVER RUN OUT"
        ],
        "moraUrl": "https://app.mora-marketer.com/discover?ad=meta-2"
      }
    ]
  }
}
