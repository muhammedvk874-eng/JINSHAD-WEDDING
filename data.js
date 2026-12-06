var APP_DATA = {
  "scenes": [
    {
      "id": "0-view-1",
      "name": "VIEW 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": 0.003321139321126765,
        "pitch": 0.013683150851939274,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.9031765746845402,
          "pitch": 0.03728165435011377,
          "rotation": 3.141592653589793,
          "target": "1-view-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-view-2",
      "name": "VIEW 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": -0.013265818493898962,
        "pitch": -0.033954768806076174,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.8928851323681517,
          "pitch": 0.00021936521004661813,
          "rotation": 3.141592653589793,
          "target": "0-view-1"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
