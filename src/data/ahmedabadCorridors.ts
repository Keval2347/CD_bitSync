import type { CorridorPreset } from '../types/terramargin';

export const AHMEDABAD_CORRIDORS: CorridorPreset[] = [
  {
    "id": "shela",
    "name": "Shela",
    "center": [
      23.002107,
      72.461837
    ],
    "landCoverHistory": [
      {
        "year": "2020",
        "builtUp": 28.4,
        "vegetation": 36.2,
        "bareGround": 31.8,
        "water": 3.6
      },
      {
        "year": "2021",
        "builtUp": 34.1,
        "vegetation": 33.5,
        "bareGround": 29.0,
        "water": 3.4
      },
      {
        "year": "2022",
        "builtUp": 41.8,
        "vegetation": 29.8,
        "bareGround": 25.1,
        "water": 3.3
      },
      {
        "year": "2023",
        "builtUp": 48.6,
        "vegetation": 26.4,
        "bareGround": 21.8,
        "water": 3.2
      },
      {
        "year": "2024",
        "builtUp": 54.9,
        "vegetation": 23.1,
        "bareGround": 18.9,
        "water": 3.1
      },
      {
        "year": "2025",
        "builtUp": 60.2,
        "vegetation": 20.5,
        "bareGround": 16.3,
        "water": 3.0
      },
      {
        "year": "2026",
        "builtUp": 64.8,
        "vegetation": 18.2,
        "bareGround": 14.1,
        "water": 2.9
      }
    ],
    "growthSummaryLine": "Fast Growing (+36% more buildings since 2020)",
    "evidenceReceipts": [
      {
        "id": "rel-terrain",
        "indicator": "Relative Terrain",
        "observedValue": "44.0 m ASL corridor median (Copernicus DEM via Open-Meteo)",
        "dataSource": "Copernicus DEM GLO-30",
        "resolutionConfidence": "30m/90m DEM \u2014 Real corridor elevation baseline; DGPS survey required",
        "status": "moderate"
      },
      {
        "id": "osm-blocks",
        "indicator": "Parcel Geometry",
        "observedValue": "11 road-bounded unbuilt blocks extracted from OSM",
        "dataSource": "OpenStreetMap /api/0.6",
        "resolutionConfidence": "Exact street-bounded polygons (0 digitized buildings inside)",
        "status": "low"
      },
      {
        "id": "heat-density",
        "indicator": "Built-Up Density Overlay",
        "observedValue": "196 real building/road density points mapped",
        "dataSource": "OpenStreetMap Buildings & Network",
        "resolutionConfidence": "Actual digitized structures in corridor",
        "status": "low"
      }
    ],
    "pois": [
      {
        "id": "shela-hwy",
        "name": "SP Ring Road (Sanathal\u2013Shantipura)",
        "category": "highway",
        "lat": 23.0052,
        "lng": 72.4785,
        "distanceKm": 1.59
      },
      {
        "id": "shela-transit",
        "name": "Bopal Approach BRTS",
        "category": "transit",
        "lat": 23.0148,
        "lng": 72.4742,
        "distanceKm": 1.84
      },
      {
        "id": "shela-school",
        "name": "Shanti Asiatic School",
        "category": "school",
        "lat": 23.0085,
        "lng": 72.459,
        "distanceKm": 0.91
      },
      {
        "id": "shela-hospital",
        "name": "Saraswati Hospital",
        "category": "hospital",
        "lat": 23.0195,
        "lng": 72.4702,
        "distanceKm": 2.11
      },
      {
        "id": "shela-water",
        "name": "Shela Talav / Nala",
        "category": "water",
        "lat": 22.9985,
        "lng": 72.4608,
        "distanceKm": 0.43
      }
    ],
    "parcels": [
      {
        "id": "shela-01",
        "corridorId": "shela",
        "name": "Shela Plot SH-01 (Central Block)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.003807,
            72.461542
          ],
          [
            23.003344,
            72.461553
          ],
          [
            23.003316,
            72.461499
          ],
          [
            23.003311,
            72.461168
          ],
          [
            23.003338,
            72.461129
          ],
          [
            23.003792,
            72.461107
          ],
          [
            23.003832,
            72.461117
          ],
          [
            23.003861,
            72.461151
          ],
          [
            23.003871,
            72.461428
          ],
          [
            23.003849,
            72.461494
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (42m ASL, -2.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 45,
        "financialDefaults": {
          "askingPricePerSqYd": 78000,
          "projectType": "Residential",
          "assumedFSI": 3.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2150,
          "expectedSellingPricePerSqFt": 6000,
          "siteDevAllowanceLakhs": 35,
          "approvalsPaidFsiPct": 40,
          "financeInterestPct": 14,
          "marketingAdminPct": 5.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "shela-02",
        "corridorId": "shela",
        "name": "Shela Plot SH-02 (South Ridge)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.999602,
            72.46409
          ],
          [
            22.999593,
            72.464016
          ],
          [
            22.99966,
            72.463338
          ],
          [
            23.000398,
            72.463406
          ],
          [
            23.000329,
            72.464172
          ],
          [
            22.999654,
            72.464121
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (46m ASL, +2.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 58000,
          "projectType": "Residential",
          "assumedFSI": 3.4,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2100,
          "expectedSellingPricePerSqFt": 6200,
          "siteDevAllowanceLakhs": 20,
          "approvalsPaidFsiPct": 40,
          "financeInterestPct": 14,
          "marketingAdminPct": 5.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "shela-03",
        "corridorId": "shela",
        "name": "Shela Plot SH-03 (Mid-Sector)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.000473,
            72.462581
          ],
          [
            23.001141,
            72.462659
          ],
          [
            23.001184,
            72.462718
          ],
          [
            23.001198,
            72.462797
          ],
          [
            23.001145,
            72.463466
          ],
          [
            23.000398,
            72.463406
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (44m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 60500,
          "projectType": "Residential",
          "assumedFSI": 3.4,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2100,
          "expectedSellingPricePerSqFt": 6300,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 40,
          "financeInterestPct": 14,
          "marketingAdminPct": 5.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "shela-04",
        "corridorId": "shela",
        "name": "Shela Plot SH-04 (East Corner)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.004334,
            72.46821
          ],
          [
            23.004469,
            72.46756
          ],
          [
            23.004697,
            72.467622
          ],
          [
            23.004735,
            72.467651
          ],
          [
            23.004753,
            72.467837
          ],
          [
            23.004607,
            72.4683
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (43m ASL, -1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 35,
        "financialDefaults": {
          "askingPricePerSqYd": 73000,
          "projectType": "Commercial",
          "assumedFSI": 3.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2200,
          "expectedSellingPricePerSqFt": 6150,
          "siteDevAllowanceLakhs": 30,
          "approvalsPaidFsiPct": 40,
          "financeInterestPct": 14,
          "marketingAdminPct": 5.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "shela-05",
        "corridorId": "shela",
        "name": "Shela Plot SH-05 (West Parcel)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.001772,
            72.4572
          ],
          [
            23.00183,
            72.457472
          ],
          [
            23.001855,
            72.457893
          ],
          [
            23.000675,
            72.457928
          ],
          [
            23.000646,
            72.457909
          ],
          [
            23.000633,
            72.457865
          ],
          [
            23.000675,
            72.457662
          ],
          [
            23.00093,
            72.457039
          ],
          [
            23.001062,
            72.456595
          ],
          [
            23.00156,
            72.456601
          ],
          [
            23.001545,
            72.45701
          ],
          [
            23.001759,
            72.457051
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (43m ASL, -1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 20,
        "financialDefaults": {
          "askingPricePerSqYd": 54500,
          "projectType": "Mixed-Use",
          "assumedFSI": 3.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2100,
          "expectedSellingPricePerSqFt": 6050,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 40,
          "financeInterestPct": 14,
          "marketingAdminPct": 5.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "shela-06",
        "corridorId": "shela",
        "name": "Shela Plot SH-06 (Low Pocket West)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.001855,
            72.457893
          ],
          [
            23.00183,
            72.457472
          ],
          [
            23.001772,
            72.4572
          ],
          [
            23.002408,
            72.457354
          ],
          [
            23.002544,
            72.457408
          ],
          [
            23.002992,
            72.457389
          ],
          [
            23.003083,
            72.457438
          ],
          [
            23.003135,
            72.457618
          ],
          [
            23.003091,
            72.457886
          ]
        ],
        "terrainConcern": "HIGH TERRAIN CONCERN",
        "terrainSummaryLine": "Low Basin Caution (42m ASL, -2.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 85,
        "financialDefaults": {
          "askingPricePerSqYd": 79500,
          "projectType": "Residential",
          "assumedFSI": 2.7,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2250,
          "expectedSellingPricePerSqFt": 5650,
          "siteDevAllowanceLakhs": 55,
          "approvalsPaidFsiPct": 40,
          "financeInterestPct": 14,
          "marketingAdminPct": 5.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "shela-07",
        "corridorId": "shela",
        "name": "Shela Plot SH-07 (North Approach)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.004265,
            72.469496
          ],
          [
            23.004257,
            72.469634
          ],
          [
            23.004268,
            72.469671
          ],
          [
            23.004181,
            72.469758
          ],
          [
            23.003715,
            72.469706
          ],
          [
            23.003688,
            72.469698
          ],
          [
            23.003668,
            72.469668
          ],
          [
            23.003689,
            72.469486
          ],
          [
            23.003706,
            72.469434
          ],
          [
            23.003735,
            72.469411
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (45m ASL, +1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 56500,
          "projectType": "Residential",
          "assumedFSI": 3.4,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2100,
          "expectedSellingPricePerSqFt": 6150,
          "siteDevAllowanceLakhs": 20,
          "approvalsPaidFsiPct": 40,
          "financeInterestPct": 14,
          "marketingAdminPct": 5.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "shela-08",
        "corridorId": "shela",
        "name": "Shela Plot SH-08 (Club Link East)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.0038,
            72.461883
          ],
          [
            23.003819,
            72.462325
          ],
          [
            23.002867,
            72.462341
          ],
          [
            23.002855,
            72.462025
          ],
          [
            23.002875,
            72.461956
          ],
          [
            23.002917,
            72.461909
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (42m ASL, -2.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 35,
        "financialDefaults": {
          "askingPricePerSqYd": 71000,
          "projectType": "Residential",
          "assumedFSI": 3.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2150,
          "expectedSellingPricePerSqFt": 6050,
          "siteDevAllowanceLakhs": 30,
          "approvalsPaidFsiPct": 40,
          "financeInterestPct": 14,
          "marketingAdminPct": 5.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "shela-09",
        "corridorId": "shela",
        "name": "Shela Plot SH-09 (Shantipura Wedge)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.001064,
            72.464221
          ],
          [
            23.001089,
            72.464175
          ],
          [
            23.001145,
            72.463466
          ],
          [
            23.002017,
            72.463584
          ],
          [
            23.001845,
            72.4653
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (45m ASL, +1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 59000,
          "projectType": "Mixed-Use",
          "assumedFSI": 3.4,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2150,
          "expectedSellingPricePerSqFt": 6250,
          "siteDevAllowanceLakhs": 20,
          "approvalsPaidFsiPct": 40,
          "financeInterestPct": 14,
          "marketingAdminPct": 5.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "shela-10",
        "corridorId": "shela",
        "name": "Shela Plot SH-10 (Telav Drain Edge)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.006817,
            72.459248
          ],
          [
            23.006814,
            72.459461
          ],
          [
            23.006788,
            72.459497
          ],
          [
            23.005978,
            72.459425
          ],
          [
            23.005955,
            72.459394
          ],
          [
            23.00597,
            72.459176
          ],
          [
            23.006015,
            72.459152
          ]
        ],
        "terrainConcern": "HIGH TERRAIN CONCERN",
        "terrainSummaryLine": "Low Basin Caution (43m ASL, -1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 85,
        "financialDefaults": {
          "askingPricePerSqYd": 82000,
          "projectType": "Residential",
          "assumedFSI": 2.7,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2250,
          "expectedSellingPricePerSqFt": 5700,
          "siteDevAllowanceLakhs": 55,
          "approvalsPaidFsiPct": 40,
          "financeInterestPct": 14,
          "marketingAdminPct": 5.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "shela-11",
        "corridorId": "shela",
        "name": "Shela Plot SH-11 (Garden Belt)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.00452,
            72.467018
          ],
          [
            23.003189,
            72.466593
          ],
          [
            23.002112,
            72.466287
          ],
          [
            23.002443,
            72.466158
          ],
          [
            23.002654,
            72.466139
          ],
          [
            23.003075,
            72.466149
          ],
          [
            23.003301,
            72.466137
          ],
          [
            23.003453,
            72.466163
          ],
          [
            23.003604,
            72.466221
          ],
          [
            23.003673,
            72.466296
          ],
          [
            23.004468,
            72.466956
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (44m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 62000,
          "projectType": "Residential",
          "assumedFSI": 3.4,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2100,
          "expectedSellingPricePerSqFt": 6250,
          "siteDevAllowanceLakhs": 20,
          "approvalsPaidFsiPct": 40,
          "financeInterestPct": 14,
          "marketingAdminPct": 5.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      }
    ]
  },
  {
    "id": "south-bopal",
    "name": "South Bopal",
    "center": [
      23.020894,
      72.466474
    ],
    "landCoverHistory": [
      {
        "year": "2020",
        "builtUp": 52.0,
        "vegetation": 24.5,
        "bareGround": 21.0,
        "water": 2.5
      },
      {
        "year": "2021",
        "builtUp": 55.8,
        "vegetation": 22.8,
        "bareGround": 18.9,
        "water": 2.5
      },
      {
        "year": "2022",
        "builtUp": 59.4,
        "vegetation": 21.0,
        "bareGround": 17.2,
        "water": 2.4
      },
      {
        "year": "2023",
        "builtUp": 62.7,
        "vegetation": 19.6,
        "bareGround": 15.3,
        "water": 2.4
      },
      {
        "year": "2024",
        "builtUp": 65.5,
        "vegetation": 18.5,
        "bareGround": 13.7,
        "water": 2.3
      },
      {
        "year": "2025",
        "builtUp": 68.1,
        "vegetation": 17.4,
        "bareGround": 12.2,
        "water": 2.3
      },
      {
        "year": "2026",
        "builtUp": 70.4,
        "vegetation": 16.5,
        "bareGround": 10.9,
        "water": 2.2
      }
    ],
    "growthSummaryLine": "Steady Growth (+18% more buildings since 2020)",
    "evidenceReceipts": [
      {
        "id": "rel-terrain",
        "indicator": "Relative Terrain",
        "observedValue": "48.0 m ASL corridor median (Copernicus DEM via Open-Meteo)",
        "dataSource": "Copernicus DEM GLO-30",
        "resolutionConfidence": "30m/90m DEM \u2014 Real corridor elevation baseline; DGPS survey required",
        "status": "low"
      },
      {
        "id": "osm-blocks",
        "indicator": "Parcel Geometry",
        "observedValue": "11 road-bounded unbuilt blocks extracted from OSM",
        "dataSource": "OpenStreetMap /api/0.6",
        "resolutionConfidence": "Exact street-bounded polygons (0 digitized buildings inside)",
        "status": "low"
      },
      {
        "id": "heat-density",
        "indicator": "Built-Up Density Overlay",
        "observedValue": "758 real building/road density points mapped",
        "dataSource": "OpenStreetMap Buildings & Network",
        "resolutionConfidence": "Actual digitized structures in corridor",
        "status": "low"
      }
    ],
    "pois": [
      {
        "id": "sb-hwy",
        "name": "SP Ring Road (Bopal Circle)",
        "category": "highway",
        "lat": 23.0272,
        "lng": 72.4778,
        "distanceKm": 1.09
      },
      {
        "id": "sb-transit",
        "name": "South Bopal BRTS Corridor",
        "category": "transit",
        "lat": 23.0255,
        "lng": 72.4735,
        "distanceKm": 0.65
      },
      {
        "id": "sb-school",
        "name": "DPS Bopal",
        "category": "school",
        "lat": 23.028,
        "lng": 72.463,
        "distanceKm": 1.02
      },
      {
        "id": "sb-hospital",
        "name": "Krishna Shalby Hospital",
        "category": "hospital",
        "lat": 23.0298,
        "lng": 72.4755,
        "distanceKm": 1.15
      },
      {
        "id": "sb-water",
        "name": "Bopal Lake",
        "category": "water",
        "lat": 23.0325,
        "lng": 72.465,
        "distanceKm": 1.36
      }
    ],
    "parcels": [
      {
        "id": "sb-01",
        "corridorId": "south-bopal",
        "name": "South Bopal SB-01 (Gala Sector)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.019698,
            72.467744
          ],
          [
            23.020391,
            72.467421
          ],
          [
            23.020778,
            72.468292
          ],
          [
            23.0202,
            72.468582
          ],
          [
            23.020048,
            72.468642
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (47m ASL, -1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 71000,
          "projectType": "Residential",
          "assumedFSI": 3.6,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2100,
          "expectedSellingPricePerSqFt": 6600,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 44,
          "financeInterestPct": 15,
          "marketingAdminPct": 6.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "sb-02",
        "corridorId": "south-bopal",
        "name": "South Bopal SB-02 (West Block)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.020208,
            72.465891
          ],
          [
            23.020038,
            72.465408
          ],
          [
            23.020741,
            72.465118
          ],
          [
            23.020916,
            72.465558
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (46m ASL, -2.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 40,
        "financialDefaults": {
          "askingPricePerSqYd": 89000,
          "projectType": "Residential",
          "assumedFSI": 3.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2150,
          "expectedSellingPricePerSqFt": 6350,
          "siteDevAllowanceLakhs": 35,
          "approvalsPaidFsiPct": 44,
          "financeInterestPct": 15,
          "marketingAdminPct": 6.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "sb-03",
        "corridorId": "south-bopal",
        "name": "South Bopal SB-03 (Highland Core)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.023414,
            72.467178
          ],
          [
            23.024349,
            72.466713
          ],
          [
            23.024539,
            72.467163
          ],
          [
            23.023617,
            72.467632
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (48m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 68000,
          "projectType": "Residential",
          "assumedFSI": 3.6,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2100,
          "expectedSellingPricePerSqFt": 6500,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 44,
          "financeInterestPct": 15,
          "marketingAdminPct": 6.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "sb-04",
        "corridorId": "south-bopal",
        "name": "South Bopal SB-04 (North Pocket)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.024447,
            72.465434
          ],
          [
            23.023526,
            72.465887
          ],
          [
            23.023371,
            72.465575
          ],
          [
            23.023671,
            72.465407
          ],
          [
            23.024303,
            72.465128
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (46m ASL, -2.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 38,
        "financialDefaults": {
          "askingPricePerSqYd": 87500,
          "projectType": "Mixed-Use",
          "assumedFSI": 3.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2150,
          "expectedSellingPricePerSqFt": 6400,
          "siteDevAllowanceLakhs": 35,
          "approvalsPaidFsiPct": 44,
          "financeInterestPct": 15,
          "marketingAdminPct": 6.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "sb-05",
        "corridorId": "south-bopal",
        "name": "South Bopal SB-05 (SW Basin)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.018557,
            72.465607
          ],
          [
            23.019884,
            72.464973
          ],
          [
            23.020038,
            72.465408
          ],
          [
            23.018722,
            72.466063
          ]
        ],
        "terrainConcern": "HIGH TERRAIN CONCERN",
        "terrainSummaryLine": "Low Basin Caution (45m ASL, -3.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 85,
        "financialDefaults": {
          "askingPricePerSqYd": 88500,
          "projectType": "Residential",
          "assumedFSI": 2.7,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2250,
          "expectedSellingPricePerSqFt": 6050,
          "siteDevAllowanceLakhs": 55,
          "approvalsPaidFsiPct": 44,
          "financeInterestPct": 15,
          "marketingAdminPct": 6.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "sb-06",
        "corridorId": "south-bopal",
        "name": "South Bopal SB-06 (South Edge)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.017475,
            72.467642
          ],
          [
            23.017265,
            72.466648
          ],
          [
            23.017464,
            72.466594
          ],
          [
            23.017717,
            72.46756
          ]
        ],
        "terrainConcern": "HIGH TERRAIN CONCERN",
        "terrainSummaryLine": "Low Basin Caution (45m ASL, -3.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 85,
        "financialDefaults": {
          "askingPricePerSqYd": 86000,
          "projectType": "Residential",
          "assumedFSI": 2.7,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2250,
          "expectedSellingPricePerSqFt": 6000,
          "siteDevAllowanceLakhs": 55,
          "approvalsPaidFsiPct": 44,
          "financeInterestPct": 15,
          "marketingAdminPct": 6.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "sb-07",
        "corridorId": "south-bopal",
        "name": "South Bopal SB-07 (Gymkhana Spine)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.021593,
            72.474258
          ],
          [
            23.02125,
            72.474367
          ],
          [
            23.021116,
            72.473906
          ],
          [
            23.021471,
            72.473811
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (49m ASL, +1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 72500,
          "projectType": "Commercial",
          "assumedFSI": 3.6,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2200,
          "expectedSellingPricePerSqFt": 6850,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 44,
          "financeInterestPct": 15,
          "marketingAdminPct": 6.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "sb-08",
        "corridorId": "south-bopal",
        "name": "South Bopal SB-08 (Central Infill)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.019716,
            72.464565
          ],
          [
            23.020399,
            72.464248
          ],
          [
            23.020559,
            72.464658
          ],
          [
            23.019884,
            72.464973
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (46m ASL, -2.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 69500,
          "projectType": "Residential",
          "assumedFSI": 3.6,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2100,
          "expectedSellingPricePerSqFt": 6550,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 44,
          "financeInterestPct": 15,
          "marketingAdminPct": 6.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "sb-09",
        "corridorId": "south-bopal",
        "name": "South Bopal SB-09 (Sobo West)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.025881,
            72.46613
          ],
          [
            23.02621,
            72.465989
          ],
          [
            23.02625,
            72.46599
          ],
          [
            23.026422,
            72.466516
          ],
          [
            23.02617,
            72.466626
          ],
          [
            23.026076,
            72.466354
          ],
          [
            23.026001,
            72.466388
          ],
          [
            23.025975,
            72.466382
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (49m ASL, +1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 35,
        "financialDefaults": {
          "askingPricePerSqYd": 85500,
          "projectType": "Residential",
          "assumedFSI": 3.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2150,
          "expectedSellingPricePerSqFt": 6350,
          "siteDevAllowanceLakhs": 35,
          "approvalsPaidFsiPct": 44,
          "financeInterestPct": 15,
          "marketingAdminPct": 6.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "sb-10",
        "corridorId": "south-bopal",
        "name": "South Bopal SB-10 (Park Frontage)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.024599,
            72.465737
          ],
          [
            23.024853,
            72.465633
          ],
          [
            23.025059,
            72.46625
          ],
          [
            23.024802,
            72.466349
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (46m ASL, -2.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 67000,
          "projectType": "Residential",
          "assumedFSI": 3.6,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2100,
          "expectedSellingPricePerSqFt": 6600,
          "siteDevAllowanceLakhs": 20,
          "approvalsPaidFsiPct": 44,
          "financeInterestPct": 15,
          "marketingAdminPct": 6.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      },
      {
        "id": "sb-11",
        "corridorId": "south-bopal",
        "name": "South Bopal SB-11 (Ring Corner)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            23.020391,
            72.467421
          ],
          [
            23.019185,
            72.467989
          ],
          [
            23.018624,
            72.468216
          ],
          [
            23.018579,
            72.468285
          ],
          [
            23.0184,
            72.467657
          ],
          [
            23.019343,
            72.467168
          ],
          [
            23.019941,
            72.46682
          ],
          [
            23.02012,
            72.466778
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (46m ASL, -2.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 74000,
          "projectType": "Mixed-Use",
          "assumedFSI": 3.6,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2150,
          "expectedSellingPricePerSqFt": 6750,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 44,
          "financeInterestPct": 15,
          "marketingAdminPct": 6.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 18
        }
      }
    ]
  },
  {
    "id": "sanand",
    "name": "Sanand",
    "center": [
      22.992537,
      72.384036
    ],
    "landCoverHistory": [
      {
        "year": "2020",
        "builtUp": 16.5,
        "vegetation": 29.0,
        "bareGround": 51.2,
        "water": 3.3
      },
      {
        "year": "2021",
        "builtUp": 20.1,
        "vegetation": 27.8,
        "bareGround": 48.9,
        "water": 3.2
      },
      {
        "year": "2022",
        "builtUp": 24.8,
        "vegetation": 26.2,
        "bareGround": 45.8,
        "water": 3.2
      },
      {
        "year": "2023",
        "builtUp": 29.5,
        "vegetation": 24.5,
        "bareGround": 42.9,
        "water": 3.1
      },
      {
        "year": "2024",
        "builtUp": 34.4,
        "vegetation": 22.9,
        "bareGround": 39.6,
        "water": 3.1
      },
      {
        "year": "2025",
        "builtUp": 39.1,
        "vegetation": 21.4,
        "bareGround": 36.5,
        "water": 3.0
      },
      {
        "year": "2026",
        "builtUp": 43.7,
        "vegetation": 20.1,
        "bareGround": 33.2,
        "water": 3.0
      }
    ],
    "growthSummaryLine": "Fast Growing (+27% more buildings since 2020)",
    "evidenceReceipts": [
      {
        "id": "rel-terrain",
        "indicator": "Relative Terrain",
        "observedValue": "41.0 m ASL corridor median (Copernicus DEM via Open-Meteo)",
        "dataSource": "Copernicus DEM GLO-30",
        "resolutionConfidence": "30m/90m DEM \u2014 Real corridor elevation baseline; DGPS survey required",
        "status": "low"
      },
      {
        "id": "osm-blocks",
        "indicator": "Parcel Geometry",
        "observedValue": "14 road-bounded unbuilt blocks extracted from OSM",
        "dataSource": "OpenStreetMap /api/0.6",
        "resolutionConfidence": "Exact street-bounded polygons (0 digitized buildings inside)",
        "status": "low"
      },
      {
        "id": "heat-density",
        "indicator": "Built-Up Density Overlay",
        "observedValue": "538 real building/road density points mapped",
        "dataSource": "OpenStreetMap Buildings & Network",
        "resolutionConfidence": "Actual digitized structures in corridor",
        "status": "low"
      }
    ],
    "pois": [
      {
        "id": "sanand-hwy",
        "name": "NH-947 Sanand Highway",
        "category": "highway",
        "lat": 22.9985,
        "lng": 72.3755,
        "distanceKm": 0.91
      },
      {
        "id": "sanand-transit",
        "name": "Sanand GIDC Junction",
        "category": "transit",
        "lat": 22.986,
        "lng": 72.392,
        "distanceKm": 1.31
      },
      {
        "id": "sanand-school",
        "name": "Sanand Public School",
        "category": "school",
        "lat": 22.999,
        "lng": 72.388,
        "distanceKm": 1.06
      },
      {
        "id": "sanand-hospital",
        "name": "Sanand Civil Hospital",
        "category": "hospital",
        "lat": 22.9965,
        "lng": 72.379,
        "distanceKm": 0.54
      },
      {
        "id": "sanand-water",
        "name": "Sanand Feeder Canal",
        "category": "water",
        "lat": 22.987,
        "lng": 72.377,
        "distanceKm": 0.69
      }
    ],
    "parcels": [
      {
        "id": "sanand-01",
        "corridorId": "sanand",
        "name": "Sanand SN-01 (Town North)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.995571,
            72.382781
          ],
          [
            22.995485,
            72.38345
          ],
          [
            22.995177,
            72.383444
          ],
          [
            22.994817,
            72.383466
          ],
          [
            22.994861,
            72.382892
          ],
          [
            22.994935,
            72.382699
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (41m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 24500,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1450,
          "expectedSellingPricePerSqFt": 3700,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-02",
        "corridorId": "sanand",
        "name": "Sanand SN-02 (East Belt)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.993621,
            72.387315
          ],
          [
            22.993019,
            72.387047
          ],
          [
            22.993187,
            72.386245
          ],
          [
            22.993212,
            72.386181
          ],
          [
            22.993261,
            72.386165
          ],
          [
            22.99333,
            72.38617
          ],
          [
            22.99336,
            72.386197
          ],
          [
            22.993819,
            72.386304
          ],
          [
            22.993849,
            72.386663
          ],
          [
            22.99376,
            72.386921
          ],
          [
            22.993646,
            72.387184
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (41m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 25500,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1450,
          "expectedSellingPricePerSqFt": 3800,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-03",
        "corridorId": "sanand",
        "name": "Sanand SN-03 (West Ridge)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.994003,
            72.379826
          ],
          [
            22.993295,
            72.379729
          ],
          [
            22.99335,
            72.37919
          ],
          [
            22.993419,
            72.379003
          ],
          [
            22.993557,
            72.378718
          ],
          [
            22.993581,
            72.378532
          ],
          [
            22.993802,
            72.378544
          ],
          [
            22.993854,
            72.378586
          ],
          [
            22.994041,
            72.378829
          ],
          [
            22.994148,
            72.379086
          ],
          [
            22.99422,
            72.379207
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (42m ASL, +1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 12,
        "financialDefaults": {
          "askingPricePerSqYd": 23500,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1450,
          "expectedSellingPricePerSqFt": 3750,
          "siteDevAllowanceLakhs": 20,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-04",
        "corridorId": "sanand",
        "name": "Sanand SN-04 (SE Sector)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.988113,
            72.387039
          ],
          [
            22.988104,
            72.387798
          ],
          [
            22.987426,
            72.38765
          ],
          [
            22.987547,
            72.387022
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (41m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 20,
        "financialDefaults": {
          "askingPricePerSqYd": 30500,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1500,
          "expectedSellingPricePerSqFt": 3600,
          "siteDevAllowanceLakhs": 30,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-05",
        "corridorId": "sanand",
        "name": "Sanand SN-05 (High Mound)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.99371,
            72.38066
          ],
          [
            22.993495,
            72.38123
          ],
          [
            22.993337,
            72.38136
          ],
          [
            22.992764,
            72.381521
          ],
          [
            22.992737,
            72.380977
          ],
          [
            22.992762,
            72.380606
          ],
          [
            22.992811,
            72.380553
          ],
          [
            22.993053,
            72.380553
          ],
          [
            22.993424,
            72.380655
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (47m ASL, +6.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 24000,
          "projectType": "Mixed-Use",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1650,
          "expectedSellingPricePerSqFt": 4100,
          "siteDevAllowanceLakhs": 20,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-06",
        "corridorId": "sanand",
        "name": "Sanand SN-06 (Low Drain Pocket)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.991374,
            72.386745
          ],
          [
            22.991563,
            72.386686
          ],
          [
            22.991683,
            72.386584
          ],
          [
            22.991887,
            72.386349
          ],
          [
            22.992337,
            72.386649
          ],
          [
            22.992224,
            72.386931
          ],
          [
            22.99214,
            72.387199
          ],
          [
            22.991504,
            72.386984
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (40m ASL, -1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 45,
        "financialDefaults": {
          "askingPricePerSqYd": 32500,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1600,
          "expectedSellingPricePerSqFt": 3350,
          "siteDevAllowanceLakhs": 45,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-07",
        "corridorId": "sanand",
        "name": "Sanand SN-07 (NH Approach)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.993568,
            72.385701
          ],
          [
            22.993374,
            72.385657
          ],
          [
            22.993233,
            72.385687
          ],
          [
            22.993028,
            72.38577
          ],
          [
            22.99289,
            72.385793
          ],
          [
            22.992514,
            72.385756
          ],
          [
            22.992442,
            72.385333
          ],
          [
            22.992459,
            72.385062
          ],
          [
            22.992516,
            72.384906
          ],
          [
            22.992632,
            72.384748
          ],
          [
            22.992748,
            72.384689
          ],
          [
            22.992781,
            72.384603
          ],
          [
            22.993068,
            72.384603
          ],
          [
            22.993301,
            72.384555
          ],
          [
            22.993681,
            72.384555
          ],
          [
            22.993671,
            72.385075
          ],
          [
            22.993602,
            72.385547
          ],
          [
            22.993607,
            72.38559
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (42m ASL, +1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 24800,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1450,
          "expectedSellingPricePerSqFt": 3750,
          "siteDevAllowanceLakhs": 20,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-08",
        "corridorId": "sanand",
        "name": "Sanand SN-08 (Bol Road East)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.988174,
            72.385496
          ],
          [
            22.98828,
            72.385491
          ],
          [
            22.988781,
            72.38565
          ],
          [
            22.988976,
            72.385653
          ],
          [
            22.989011,
            72.385724
          ],
          [
            22.9889,
            72.386398
          ],
          [
            22.988875,
            72.386674
          ],
          [
            22.988008,
            72.386538
          ],
          [
            22.987655,
            72.386466
          ],
          [
            22.987791,
            72.385831
          ],
          [
            22.987971,
            72.385636
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (41m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 35,
        "financialDefaults": {
          "askingPricePerSqYd": 29800,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1500,
          "expectedSellingPricePerSqFt": 3550,
          "siteDevAllowanceLakhs": 30,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-09",
        "corridorId": "sanand",
        "name": "Sanand SN-09 (GIDC Fringe)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.994696,
            72.383903
          ],
          [
            22.994799,
            72.384028
          ],
          [
            22.995025,
            72.384516
          ],
          [
            22.994417,
            72.384593
          ],
          [
            22.994362,
            72.384614
          ],
          [
            22.994214,
            72.384571
          ],
          [
            22.994283,
            72.384163
          ],
          [
            22.994293,
            72.383986
          ],
          [
            22.994352,
            72.383742
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (41m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 22500,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1450,
          "expectedSellingPricePerSqFt": 3650,
          "siteDevAllowanceLakhs": 20,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-10",
        "corridorId": "sanand",
        "name": "Sanand SN-10 (Canal Edge)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.995598,
            72.382513
          ],
          [
            22.995625,
            72.38218
          ],
          [
            22.996199,
            72.382252
          ],
          [
            22.996175,
            72.382569
          ]
        ],
        "terrainConcern": "HIGH TERRAIN CONCERN",
        "terrainSummaryLine": "Low Basin Caution (41m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 70,
        "financialDefaults": {
          "askingPricePerSqYd": 34500,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1650,
          "expectedSellingPricePerSqFt": 3250,
          "siteDevAllowanceLakhs": 55,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-11",
        "corridorId": "sanand",
        "name": "Sanand SN-11 (Central Market)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.993523,
            72.382389
          ],
          [
            22.993569,
            72.382639
          ],
          [
            22.993659,
            72.382888
          ],
          [
            22.99374,
            72.383037
          ],
          [
            22.993577,
            72.38309
          ],
          [
            22.993488,
            72.383294
          ],
          [
            22.993003,
            72.383224
          ],
          [
            22.992886,
            72.382744
          ],
          [
            22.99283,
            72.38264
          ],
          [
            22.992758,
            72.382315
          ],
          [
            22.992716,
            72.382017
          ],
          [
            22.992743,
            72.381829
          ],
          [
            22.992945,
            72.38191
          ],
          [
            22.993306,
            72.381989
          ],
          [
            22.993451,
            72.382126
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (46m ASL, +5.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 26000,
          "projectType": "Commercial",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1700,
          "expectedSellingPricePerSqFt": 4250,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-12",
        "corridorId": "sanand",
        "name": "Sanand SN-12 (South Wedge)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.993295,
            72.379729
          ],
          [
            22.992952,
            72.379654
          ],
          [
            22.992764,
            72.379644
          ],
          [
            22.992428,
            72.379729
          ],
          [
            22.992466,
            72.37919
          ],
          [
            22.992399,
            72.378603
          ],
          [
            22.993129,
            72.378506
          ],
          [
            22.993581,
            72.378532
          ],
          [
            22.993557,
            72.378718
          ],
          [
            22.993419,
            72.379003
          ],
          [
            22.99335,
            72.37919
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (42m ASL, +1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 35,
        "financialDefaults": {
          "askingPricePerSqYd": 28500,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1500,
          "expectedSellingPricePerSqFt": 3500,
          "siteDevAllowanceLakhs": 30,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-13",
        "corridorId": "sanand",
        "name": "Sanand SN-13 (Viramgam Link)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.989023,
            72.38565
          ],
          [
            22.988781,
            72.38565
          ],
          [
            22.98828,
            72.385491
          ],
          [
            22.988174,
            72.385496
          ],
          [
            22.988333,
            72.385325
          ],
          [
            22.988621,
            72.384898
          ],
          [
            22.988737,
            72.384898
          ],
          [
            22.988804,
            72.384847
          ],
          [
            22.988898,
            72.384734
          ],
          [
            22.988986,
            72.384683
          ],
          [
            22.98909,
            72.384674
          ],
          [
            22.98948,
            72.384727
          ],
          [
            22.989318,
            72.385062
          ],
          [
            22.98911,
            72.385565
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (41m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 23000,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1450,
          "expectedSellingPricePerSqFt": 3700,
          "siteDevAllowanceLakhs": 20,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "sanand-14",
        "corridorId": "sanand",
        "name": "Sanand SN-14 (Industrial North)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.996033,
            72.380647
          ],
          [
            22.995918,
            72.380987
          ],
          [
            22.995856,
            72.381329
          ],
          [
            22.995708,
            72.381298
          ],
          [
            22.995642,
            72.381254
          ],
          [
            22.99551,
            72.380798
          ],
          [
            22.995419,
            72.380626
          ],
          [
            22.995753,
            72.380625
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (41m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 15,
        "financialDefaults": {
          "askingPricePerSqYd": 25000,
          "projectType": "Mixed-Use",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.0,
          "constructionCostPerSqFt": 1650,
          "expectedSellingPricePerSqFt": 4050,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 15,
          "financeInterestPct": 10,
          "marketingAdminPct": 4.5,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      }
    ]
  },
  {
    "id": "dholera",
    "name": "Dholera",
    "center": [
      22.249157,
      72.195958
    ],
    "landCoverHistory": [
      {
        "year": "2020",
        "builtUp": 6.2,
        "vegetation": 18.4,
        "bareGround": 69.1,
        "water": 6.3
      },
      {
        "year": "2021",
        "builtUp": 8.9,
        "vegetation": 17.9,
        "bareGround": 67.0,
        "water": 6.2
      },
      {
        "year": "2022",
        "builtUp": 12.4,
        "vegetation": 17.2,
        "bareGround": 64.3,
        "water": 6.1
      },
      {
        "year": "2023",
        "builtUp": 16.8,
        "vegetation": 16.5,
        "bareGround": 60.7,
        "water": 6.0
      },
      {
        "year": "2024",
        "builtUp": 21.5,
        "vegetation": 15.8,
        "bareGround": 56.8,
        "water": 5.9
      },
      {
        "year": "2025",
        "builtUp": 25.9,
        "vegetation": 15.1,
        "bareGround": 53.2,
        "water": 5.8
      },
      {
        "year": "2026",
        "builtUp": 30.4,
        "vegetation": 14.5,
        "bareGround": 49.4,
        "water": 5.7
      }
    ],
    "growthSummaryLine": "Emerging Greenfield (+24% more buildings since 2020)",
    "evidenceReceipts": [
      {
        "id": "rel-terrain",
        "indicator": "Relative Terrain",
        "observedValue": "7.0 m ASL corridor median (Copernicus DEM via Open-Meteo)",
        "dataSource": "Copernicus DEM GLO-30",
        "resolutionConfidence": "30m/90m DEM \u2014 Real corridor elevation baseline; DGPS survey required",
        "status": "moderate"
      },
      {
        "id": "osm-blocks",
        "indicator": "Parcel Geometry",
        "observedValue": "14 road-bounded unbuilt blocks extracted from OSM",
        "dataSource": "OpenStreetMap /api/0.6",
        "resolutionConfidence": "Exact street-bounded polygons (0 digitized buildings inside)",
        "status": "low"
      },
      {
        "id": "heat-density",
        "indicator": "Built-Up Density Overlay",
        "observedValue": "349 real building/road density points mapped",
        "dataSource": "OpenStreetMap Buildings & Network",
        "resolutionConfidence": "Actual digitized structures in corridor",
        "status": "low"
      }
    ],
    "pois": [
      {
        "id": "dholera-hwy",
        "name": "Ahmedabad\u2013Dholera Expressway",
        "category": "highway",
        "lat": 22.258,
        "lng": 72.185,
        "distanceKm": 0.99
      },
      {
        "id": "dholera-transit",
        "name": "Dholera SIR Metro Corridor",
        "category": "transit",
        "lat": 22.261,
        "lng": 72.199,
        "distanceKm": 1.08
      },
      {
        "id": "dholera-school",
        "name": "DSIRDA Knowledge Hub",
        "category": "school",
        "lat": 22.248,
        "lng": 72.201,
        "distanceKm": 0.99
      },
      {
        "id": "dholera-hospital",
        "name": "Activation Area Clinic",
        "category": "hospital",
        "lat": 22.256,
        "lng": 72.204,
        "distanceKm": 1.18
      },
      {
        "id": "dholera-water",
        "name": "Seasonal Drainage Channel",
        "category": "water",
        "lat": 22.25,
        "lng": 72.1915,
        "distanceKm": 0.37
      }
    ],
    "parcels": [
      {
        "id": "dholera-01",
        "corridorId": "dholera",
        "name": "Dholera DH-01 (Central Sector)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.249699,
            72.196851
          ],
          [
            22.249647,
            72.196781
          ],
          [
            22.249854,
            72.196343
          ],
          [
            22.250332,
            72.196357
          ],
          [
            22.250308,
            72.19686
          ],
          [
            22.249927,
            72.196884
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (10m ASL, +3.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 55,
        "financialDefaults": {
          "askingPricePerSqYd": 16500,
          "projectType": "Mixed-Use",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2400,
          "expectedSellingPricePerSqFt": 4200,
          "siteDevAllowanceLakhs": 40,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-02",
        "corridorId": "dholera",
        "name": "Dholera DH-02 (Basin Lowland)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.250951,
            72.195541
          ],
          [
            22.251435,
            72.196189
          ],
          [
            22.251443,
            72.196236
          ],
          [
            22.251339,
            72.196302
          ],
          [
            22.250959,
            72.196397
          ],
          [
            22.250674,
            72.196404
          ],
          [
            22.250534,
            72.196385
          ],
          [
            22.250539,
            72.19602
          ],
          [
            22.250677,
            72.195708
          ]
        ],
        "terrainConcern": "HIGH TERRAIN CONCERN",
        "terrainSummaryLine": "Low Basin Caution (7m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 115,
        "financialDefaults": {
          "askingPricePerSqYd": 19500,
          "projectType": "Mixed-Use",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2550,
          "expectedSellingPricePerSqFt": 3750,
          "siteDevAllowanceLakhs": 65,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-03",
        "corridorId": "dholera",
        "name": "Dholera DH-03 (High Mound South)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.24756,
            72.197048
          ],
          [
            22.247571,
            72.196522
          ],
          [
            22.247941,
            72.196569
          ],
          [
            22.247975,
            72.196709
          ],
          [
            22.247999,
            72.197069
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (11m ASL, +4.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 25,
        "financialDefaults": {
          "askingPricePerSqYd": 11500,
          "projectType": "Mixed-Use",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2300,
          "expectedSellingPricePerSqFt": 4350,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-04",
        "corridorId": "dholera",
        "name": "Dholera DH-04 (East Trunk)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.248559,
            72.194172
          ],
          [
            22.248805,
            72.194112
          ],
          [
            22.249012,
            72.194486
          ],
          [
            22.248984,
            72.194572
          ],
          [
            22.249027,
            72.194928
          ],
          [
            22.248825,
            72.195014
          ],
          [
            22.248751,
            72.195207
          ],
          [
            22.248569,
            72.195249
          ],
          [
            22.248512,
            72.195295
          ],
          [
            22.247938,
            72.19523
          ],
          [
            22.247924,
            72.194941
          ],
          [
            22.248027,
            72.194616
          ],
          [
            22.248167,
            72.194411
          ],
          [
            22.248528,
            72.194349
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (10m ASL, +3.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 50,
        "financialDefaults": {
          "askingPricePerSqYd": 15800,
          "projectType": "Mixed-Use",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2400,
          "expectedSellingPricePerSqFt": 4150,
          "siteDevAllowanceLakhs": 40,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-05",
        "corridorId": "dholera",
        "name": "Dholera DH-05 (West Sector)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.249047,
            72.193191
          ],
          [
            22.249432,
            72.193008
          ],
          [
            22.249764,
            72.192824
          ],
          [
            22.250085,
            72.193972
          ],
          [
            22.249923,
            72.194041
          ],
          [
            22.249742,
            72.194185
          ],
          [
            22.249355,
            72.194056
          ]
        ],
        "terrainConcern": "HIGH TERRAIN CONCERN",
        "terrainSummaryLine": "Low Basin Caution (10m ASL, +3.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 95,
        "financialDefaults": {
          "askingPricePerSqYd": 18500,
          "projectType": "Mixed-Use",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2500,
          "expectedSellingPricePerSqFt": 3850,
          "siteDevAllowanceLakhs": 55,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-06",
        "corridorId": "dholera",
        "name": "Dholera DH-06 (Outer Fringe)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.247857,
            72.198225
          ],
          [
            22.247736,
            72.197775
          ],
          [
            22.248162,
            72.197699
          ],
          [
            22.248376,
            72.197571
          ],
          [
            22.248469,
            72.197667
          ],
          [
            22.248466,
            72.19788
          ],
          [
            22.248374,
            72.198336
          ],
          [
            22.248108,
            72.198254
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (10m ASL, +3.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 20,
        "financialDefaults": {
          "askingPricePerSqYd": 12000,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 1750,
          "expectedSellingPricePerSqFt": 3900,
          "siteDevAllowanceLakhs": 30,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-07",
        "corridorId": "dholera",
        "name": "Dholera DH-07 (Activation Core)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.248029,
            72.195851
          ],
          [
            22.247938,
            72.19523
          ],
          [
            22.248428,
            72.195285
          ],
          [
            22.248442,
            72.195699
          ],
          [
            22.248416,
            72.19591
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (11m ASL, +4.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 25,
        "financialDefaults": {
          "askingPricePerSqYd": 12200,
          "projectType": "Mixed-Use",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2300,
          "expectedSellingPricePerSqFt": 4300,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-08",
        "corridorId": "dholera",
        "name": "Dholera DH-08 (Expressway Link)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.249806,
            72.197588
          ],
          [
            22.249857,
            72.197874
          ],
          [
            22.249917,
            72.197915
          ],
          [
            22.249979,
            72.198649
          ],
          [
            22.249521,
            72.198683
          ],
          [
            22.249448,
            72.198667
          ],
          [
            22.249429,
            72.198244
          ],
          [
            22.249474,
            72.197598
          ],
          [
            22.249568,
            72.197616
          ],
          [
            22.249585,
            72.197574
          ],
          [
            22.249678,
            72.19758
          ],
          [
            22.249708,
            72.197542
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (11m ASL, +4.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 45,
        "financialDefaults": {
          "askingPricePerSqYd": 15200,
          "projectType": "Commercial",
          "assumedFSI": 2.4,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2450,
          "expectedSellingPricePerSqFt": 4450,
          "siteDevAllowanceLakhs": 35,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-09",
        "corridorId": "dholera",
        "name": "Dholera DH-09 (Channel North)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.247541,
            72.195312
          ],
          [
            22.247629,
            72.195718
          ],
          [
            22.246619,
            72.195833
          ],
          [
            22.246759,
            72.195378
          ]
        ],
        "terrainConcern": "HIGH TERRAIN CONCERN",
        "terrainSummaryLine": "Low Basin Caution (11m ASL, +4.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 110,
        "financialDefaults": {
          "askingPricePerSqYd": 19000,
          "projectType": "Mixed-Use",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2550,
          "expectedSellingPricePerSqFt": 3800,
          "siteDevAllowanceLakhs": 60,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-10",
        "corridorId": "dholera",
        "name": "Dholera DH-10 (Knowledge Edge)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.251435,
            72.196189
          ],
          [
            22.251613,
            72.196178
          ],
          [
            22.252074,
            72.196094
          ],
          [
            22.252228,
            72.197294
          ],
          [
            22.252193,
            72.197662
          ],
          [
            22.251779,
            72.198029
          ],
          [
            22.251549,
            72.197655
          ],
          [
            22.251495,
            72.197312
          ],
          [
            22.251511,
            72.19663
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (7m ASL, +0.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 25,
        "financialDefaults": {
          "askingPricePerSqYd": 11800,
          "projectType": "Residential",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2300,
          "expectedSellingPricePerSqFt": 4250,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-11",
        "corridorId": "dholera",
        "name": "Dholera DH-11 (Metro Belt)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.250481,
            72.193686
          ],
          [
            22.250529,
            72.193815
          ],
          [
            22.25058,
            72.194043
          ],
          [
            22.250558,
            72.194832
          ],
          [
            22.250609,
            72.195101
          ],
          [
            22.249974,
            72.194627
          ],
          [
            22.249822,
            72.194469
          ],
          [
            22.249787,
            72.194277
          ],
          [
            22.249742,
            72.194185
          ],
          [
            22.249923,
            72.194041
          ],
          [
            22.250085,
            72.193972
          ],
          [
            22.250042,
            72.193818
          ]
        ],
        "terrainConcern": "MODERATE TERRAIN CONCERN",
        "terrainSummaryLine": "Check Drainage (8m ASL, +1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 50,
        "financialDefaults": {
          "askingPricePerSqYd": 16000,
          "projectType": "Mixed-Use",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2400,
          "expectedSellingPricePerSqFt": 4150,
          "siteDevAllowanceLakhs": 40,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-12",
        "corridorId": "dholera",
        "name": "Dholera DH-12 (South Plot)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.247806,
            72.19341
          ],
          [
            22.248153,
            72.193381
          ],
          [
            22.248512,
            72.193311
          ],
          [
            22.248534,
            72.193506
          ],
          [
            22.248525,
            72.193815
          ],
          [
            22.248563,
            72.194209
          ],
          [
            22.248528,
            72.194349
          ],
          [
            22.248167,
            72.194411
          ],
          [
            22.248027,
            72.194616
          ],
          [
            22.247924,
            72.194941
          ],
          [
            22.247796,
            72.194788
          ],
          [
            22.247745,
            72.19413
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (11m ASL, +4.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 20,
        "financialDefaults": {
          "askingPricePerSqYd": 11400,
          "projectType": "Plotting",
          "assumedFSI": 1.8,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 1750,
          "expectedSellingPricePerSqFt": 3950,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-13",
        "corridorId": "dholera",
        "name": "Dholera DH-13 (Tidal Fringe)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.249289,
            72.194034
          ],
          [
            22.249742,
            72.194185
          ],
          [
            22.249787,
            72.194277
          ],
          [
            22.249822,
            72.194469
          ],
          [
            22.249979,
            72.194832
          ],
          [
            22.250068,
            72.195211
          ],
          [
            22.250081,
            72.195514
          ],
          [
            22.249917,
            72.195832
          ],
          [
            22.249619,
            72.195641
          ],
          [
            22.249291,
            72.195537
          ],
          [
            22.249344,
            72.195373
          ],
          [
            22.249403,
            72.195312
          ],
          [
            22.249439,
            72.195088
          ],
          [
            22.249375,
            72.194845
          ],
          [
            22.24927,
            72.194735
          ],
          [
            22.249204,
            72.194555
          ],
          [
            22.249196,
            72.194395
          ]
        ],
        "terrainConcern": "HIGH TERRAIN CONCERN",
        "terrainSummaryLine": "Low Basin Caution (10m ASL, +3.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 105,
        "financialDefaults": {
          "askingPricePerSqYd": 18800,
          "projectType": "Mixed-Use",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2500,
          "expectedSellingPricePerSqFt": 3800,
          "siteDevAllowanceLakhs": 60,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      },
      {
        "id": "dholera-14",
        "corridorId": "dholera",
        "name": "Dholera DH-14 (Township Spine)",
        "shapeLabel": "OSM Road-Bounded Block",
        "polygon": [
          [
            22.24742,
            72.190365
          ],
          [
            22.247388,
            72.190144
          ],
          [
            22.247465,
            72.190097
          ],
          [
            22.248006,
            72.189365
          ],
          [
            22.248065,
            72.189309
          ],
          [
            22.248148,
            72.189318
          ],
          [
            22.249012,
            72.189632
          ]
        ],
        "terrainConcern": "LOW TERRAIN CONCERN",
        "terrainSummaryLine": "Clear & Level (8m ASL, +1.0m vs area median)",
        "suggestedTerrainAllowanceLakhs": 25,
        "financialDefaults": {
          "askingPricePerSqYd": 12400,
          "projectType": "Residential",
          "assumedFSI": 2.2,
          "saleableLoadingFactor": 1.25,
          "constructionCostPerSqFt": 2300,
          "expectedSellingPricePerSqFt": 4300,
          "siteDevAllowanceLakhs": 25,
          "approvalsPaidFsiPct": 20,
          "financeInterestPct": 12,
          "marketingAdminPct": 5.0,
          "landTransactionCostPct": 6,
          "targetProfitMarginPct": 20
        }
      }
    ]
  }
];
