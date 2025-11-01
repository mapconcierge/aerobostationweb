(() => {
  const waypointTypes = {
    TAKEOFF: {
      label: "離陸地点",
      command: 84,
      cssClass: "takeoff"
    },
    TRANSITION_TO_FW: {
      label: "固定翼切り替え",
      command: 3000,
      cssClass: "transition-fw",
      transitionState: 4
    },
    WAYPOINT: {
      label: "経由地点",
      command: 16,
      cssClass: "waypoint"
    },
    TRANSITION_TO_MC: {
      label: "回転翼切り替え",
      command: 3000,
      cssClass: "transition-mc",
      transitionState: 3
    },
    LAND: {
      label: "着陸地点",
      command: 85,
      cssClass: "land"
    }
  };

  const planSchema = {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "https://example.org/schemas/qgc-plan-vtol.schema.json",
    "title": "QGroundControl PLAN (VTOL-capable) schema",
    "type": "object",
    "additionalProperties": false,
    "required": ["fileType", "version", "groundStation", "mission"],
    "properties": {
      "fileType": { "const": "Plan" },
      "version": { "type": "integer", "minimum": 1 },
      "groundStation": { "type": "string", "minLength": 1 },
      "mission": { "$ref": "#/$defs/mission" },
      "geoFence": { "$ref": "#/$defs/geoFence" },
      "rallyPoints": { "$ref": "#/$defs/rallyPoints" }
    },
    "$defs": {
      "latitude": { "type": "number", "minimum": -90, "maximum": 90 },
      "longitude": { "type": "number", "minimum": -180, "maximum": 180 },
      "altitude": { "type": "number" },
      "latlon": {
        "type": "array",
        "prefixItems": [
          { "$ref": "#/$defs/latitude" },
          { "$ref": "#/$defs/longitude" }
        ],
        "items": false,
        "minItems": 2,
        "maxItems": 2
      },
      "homePosition": {
        "type": "array",
        "prefixItems": [
          { "$ref": "#/$defs/latitude" },
          { "$ref": "#/$defs/longitude" },
          { "$ref": "#/$defs/altitude" }
        ],
        "items": false,
        "minItems": 3,
        "maxItems": 3
      },
      "mission": {
        "type": "object",
        "additionalProperties": false,
        "required": ["version", "items"],
        "properties": {
          "version": { "type": "integer", "minimum": 1 },
          "firmwareType": { "type": "integer", "minimum": 0 },
          "vehicleType": { "type": "integer", "minimum": 0 },
          "cruiseSpeed": { "type": "number" },
          "hoverSpeed": { "type": "number" },
          "plannedHomePosition": { "$ref": "#/$defs/homePosition" },
          "items": {
            "type": "array",
            "minItems": 1,
            "items": {
              "oneOf": [
                { "$ref": "#/$defs/simpleItem" },
                { "$ref": "#/$defs/complexItem" }
              ]
            }
          }
        }
      },
      "simpleItem": {
        "type": "object",
        "additionalProperties": false,
        "required": ["type", "doJumpId", "autoContinue", "command", "frame", "params"],
        "properties": {
          "type": { "const": "SimpleItem" },
          "doJumpId": { "type": "integer", "minimum": 0 },
          "autoContinue": { "type": "boolean" },
          "command": { "type": "integer", "minimum": 0 },
          "frame": { "type": "integer", "minimum": 0 },
          "params": {
            "type": "array",
            "minItems": 7,
            "maxItems": 7,
            "items": {
              "anyOf": [
                { "type": "number" },
                { "type": "null" }
              ]
            }
          },
          "Altitude": { "type": "number" },
          "AltitudeMode": { "type": "integer" },
          "AMSLAltAboveTerrain": {
            "anyOf": [
              { "type": "number" },
              { "type": "null" }
            ]
          }
        }
      },
      "complexItem": {
        "type": "object",
        "additionalProperties": false,
        "required": ["type", "complexItemType", "version"],
        "properties": {
          "type": { "const": "ComplexItem" },
          "complexItemType": {
            "type": "string",
            "enum": ["survey"]
          },
          "version": { "type": "integer", "minimum": 1 },
          "angle": { "type": "number" },
          "entryLocation": { "type": "integer" },
          "flyAlternateTransects": { "type": "boolean" },
          "splitConcavePolygons": { "type": "boolean" },
          "polygon": {
            "type": "array",
            "minItems": 3,
            "items": { "$ref": "#/$defs/latlon" }
          },
          "TransectStyleComplexItem": { "$ref": "#/$defs/transectStyleComplexItem" }
        }
      },
      "transectStyleComplexItem": {
        "type": "object",
        "additionalProperties": false,
        "required": ["version", "CameraCalc"],
        "properties": {
          "version": { "type": "integer", "minimum": 1 },
          "CameraCalc": { "$ref": "#/$defs/cameraCalc" },
          "Items": {
            "type": "array",
            "minItems": 1,
            "items": { "$ref": "#/$defs/simpleItem" }
          },
          "CameraShots": { "type": "integer", "minimum": 0 },
          "CameraTriggerInTurnAround": { "type": "boolean" },
          "FollowTerrain": { "type": "boolean" },
          "TurnAroundDistance": { "type": "number" },
          "VisualTransectPoints": {
            "type": "array",
            "items": { "$ref": "#/$defs/latlon" }
          }
        }
      },
      "cameraCalc": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "version",
          "CameraName",
          "FocalLength",
          "SensorWidth",
          "SensorHeight",
          "ImageWidth",
          "ImageHeight",
          "DistanceToSurface",
          "FrontalOverlap",
          "SideOverlap",
          "Landscape"
        ],
        "properties": {
          "version": { "type": "integer", "minimum": 1 },
          "CameraName": { "type": "string" },
          "FocalLength": { "type": "number" },
          "SensorWidth": { "type": "number" },
          "SensorHeight": { "type": "number" },
          "ImageWidth": { "type": "integer", "minimum": 1 },
          "ImageHeight": { "type": "integer", "minimum": 1 },
          "DistanceToSurface": { "type": "number" },
          "FrontalOverlap": { "type": "number", "minimum": 0, "maximum": 100 },
          "SideOverlap": { "type": "number", "minimum": 0, "maximum": 100 },
          "AdjustedFootprintFrontal": { "type": "number" },
          "AdjustedFootprintSide": { "type": "number" },
          "ImageDensity": { "type": "number" },
          "Landscape": { "type": "boolean" },
          "MinTriggerInterval": { "type": "number" },
          "ValueSetIsDistance": { "type": "boolean" }
        }
      },
      "geoFence": {
        "type": "object",
        "additionalProperties": false,
        "required": ["version", "circles", "polygons"],
        "properties": {
          "version": { "type": "integer", "minimum": 1 },
          "circles": { "type": "array", "items": { "type": "object" } },
          "polygons": {
            "type": "array",
            "items": { "type": "array", "items": { "$ref": "#/$defs/latlon" } }
          }
        }
      },
      "rallyPoints": {
        "type": "object",
        "additionalProperties": false,
        "required": ["version", "points"],
        "properties": {
          "version": { "type": "integer", "minimum": 1 },
          "points": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": ["latitude", "longitude", "altitude"],
              "properties": {
                "latitude": { "$ref": "#/$defs/latitude" },
                "longitude": { "$ref": "#/$defs/longitude" },
                "altitude": { "$ref": "#/$defs/altitude" }
              }
            }
          }
        }
      }
    }
  };

  const defaultPlanEnvelope = {
    fileType: "Plan",
    version: 1,
    groundStation: "AeroboStationWeb"
  };

  const fallbackLocation = {
    lat: 35.68307,
    lng: 139.741357
  };

  const state = {
    waypoints: [],
    pendingAddType: null,
    selectedWaypointId: null,
    map: null,
    mapReady: false,
    routeSource: null,
    elevationChart: null,
    elevationTileCache: new Map(),
    ajv: new Ajv7({ allErrors: true, strict: false }),
    validator: null
  };

  const addStatus = () => document.getElementById("add-status");
  const validationStatus = () => document.getElementById("validation-output");
  const createWaypointId = () => (window.crypto?.randomUUID ? crypto.randomUUID() : `wp-${Date.now()}-${Math.random().toString(16).slice(2)}`);

  document.addEventListener("DOMContentLoaded", () => {
    state.validator = state.ajv.compile(planSchema);
    setupMap();
    setupUI();
    initChart();
    updateProfile();
  });

  function setupMap() {
    state.map = new maplibregl.Map({
      container: "map",
      style: {
        version: 8,
        sources: {
          osm: {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "© OpenStreetMap contributors"
          }
        },
        layers: [
          {
            id: "osm",
            type: "raster",
            source: "osm",
            minzoom: 0,
            maxzoom: 19
          }
        ]
      },
      center: [fallbackLocation.lng, fallbackLocation.lat],
      zoom: 15
    });

    state.map.addControl(new maplibregl.NavigationControl(), "top-right");

    state.map.on("load", () => {
      state.mapReady = true;
      state.map.addSource("flight-route", {
        type: "geojson",
        data: emptyRoute()
      });

      state.map.addLayer({
        id: "flight-route-line",
        type: "line",
        source: "flight-route",
        paint: {
          "line-color": "#38bdf8",
          "line-width": 3,
          "line-opacity": 0.85
        }
      });

      state.routeSource = state.map.getSource("flight-route");
      refreshRoute();
      centerMapOnInitialLocation();
    });

    state.map.on("click", (event) => {
      if (!state.pendingAddType) {
        return;
      }
      const altitudeInput = document.getElementById("default-altitude");
      const altitudeValue = parseFloat(altitudeInput.value);
      const altitude = Number.isFinite(altitudeValue) ? altitudeValue : 30;
      const { lng, lat } = event.lngLat;
      addWaypoint(state.pendingAddType, lat, lng, altitude);
      const typeLabel = waypointTypes[state.pendingAddType]?.label ?? "ウェイポイント";
      addStatus().textContent = `${typeLabel} を追加しました。`;
      setPendingAddType(null);
    });
  }

  function centerMapOnInitialLocation() {
    if (!state.map) return;

    const applyLocation = (lng, lat) => {
      state.map.easeTo({ center: [lng, lat], zoom: 15 });
    };

    if (!navigator.geolocation) {
      applyLocation(fallbackLocation.lng, fallbackLocation.lat);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        applyLocation(longitude, latitude);
      },
      () => {
        applyLocation(fallbackLocation.lng, fallbackLocation.lat);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  }

  function setupUI() {
    const buttonGroup = document.getElementById("waypoint-buttons");
    buttonGroup.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-type]");
      if (!button) return;
      const type = button.dataset.type;
      if (state.pendingAddType === type) {
        setPendingAddType(null);
      } else {
        setPendingAddType(type);
        addStatus().textContent = `${waypointTypes[type].label} を追加するために地図をクリックしてください。`;
      }
    });

    document.getElementById("save-plan").addEventListener("click", () => {
      savePlanToFile();
    });

    document.getElementById("clear-plan").addEventListener("click", () => {
      if (!state.waypoints.length) return;
      if (confirm("すべてのウェイポイントを削除しますか？")) {
        clearWaypoints();
      }
    });

    const loadInput = document.getElementById("load-plan");
    loadInput.addEventListener("change", async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const json = JSON.parse(text);
        if (!state.validator(json)) {
          const message = state.ajv.errorsText(state.validator.errors, { separator: "\n" });
          validationStatus().textContent = `読み込みエラー: ${message}`;
          return;
        }
        loadPlan(json);
        validationStatus().textContent = `${file.name} を読み込みました。`;
      } catch (error) {
        console.error(error);
        validationStatus().textContent = `読み込みに失敗しました: ${error.message}`;
      } finally {
        event.target.value = "";
      }
    });
  }

  function initChart() {
    const ctx = document.getElementById("elevationChart");
    state.elevationChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: [],
        datasets: [
          {
            label: "地形 (m)",
            data: [],
            borderColor: "#38bdf8",
            backgroundColor: "rgba(56, 189, 248, 0.2)",
            fill: true,
            tension: 0.3
          },
          {
            label: "飛行高度 (m)",
            data: [],
            borderColor: "#f97316",
            backgroundColor: "rgba(249, 115, 22, 0.15)",
            fill: false,
            tension: 0.3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            title: { display: true, text: "距離 (km)" }
          },
          y: {
            title: { display: true, text: "高度 (m)" }
          }
        },
        plugins: {
          legend: {
            labels: {
              color: "#e2e8f0"
            }
          }
        }
      }
    });
  }

  function setPendingAddType(type) {
    state.pendingAddType = type;
    const buttons = document.querySelectorAll("#waypoint-buttons button");
    buttons.forEach((button) => {
      button.classList.toggle("active", button.dataset.type === type);
    });
    if (!type) {
      addStatus().textContent = "";
    }
  }

  function addWaypoint(type, lat, lon, altitude, options = {}) {
    const waypoint = {
      id: createWaypointId(),
      type,
      lat,
      lon,
      altitude: Number.isFinite(altitude) ? altitude : 30,
      marker: null
    };
    const insertIndex = Number.isInteger(options.index) ? options.index : state.waypoints.length;
    state.waypoints.splice(insertIndex, 0, waypoint);
    createMarkerForWaypoint(waypoint);
    selectWaypoint(waypoint.id);
    refreshRoute();
    updateWaypointList();
    updateProfile();
    return waypoint;
  }

  function createMarkerForWaypoint(waypoint) {
    if (!state.mapReady) {
      state.map.once("load", () => createMarkerForWaypoint(waypoint));
      return;
    }
    const element = document.createElement("div");
    element.className = `marker ${waypointTypes[waypoint.type]?.cssClass ?? "waypoint"}`;
    element.title = waypointTypes[waypoint.type]?.label ?? "ウェイポイント";
    const marker = new maplibregl.Marker({ element, draggable: true })
      .setLngLat([waypoint.lon, waypoint.lat])
      .addTo(state.map);

    marker.on("dragend", () => {
      const position = marker.getLngLat();
      waypoint.lat = position.lat;
      waypoint.lon = position.lng;
      updateWaypointList();
      refreshRoute();
      updateProfile();
    });

    element.addEventListener("click", (event) => {
      event.stopPropagation();
      selectWaypoint(waypoint.id);
    });

    waypoint.marker = marker;
    updateMarkerSelection();
  }

  function updateMarkerSelection() {
    state.waypoints.forEach((wp) => {
      if (!wp.marker) return;
      const el = wp.marker.getElement();
      if (el) {
        el.classList.toggle("selected", state.selectedWaypointId === wp.id);
      }
    });
  }

  function selectWaypoint(waypointId) {
    state.selectedWaypointId = waypointId;
    updateWaypointList();
    updateMarkerSelection();
  }

  function refreshRoute() {
    if (!state.routeSource) return;
    const coordinates = state.waypoints.map((wp) => [wp.lon, wp.lat]);
    state.routeSource.setData({
      type: "FeatureCollection",
      features: coordinates.length > 1
        ? [{ type: "Feature", geometry: { type: "LineString", coordinates }, properties: {} }]
        : []
    });
  }

  function updateWaypointList() {
    const list = document.getElementById("waypoint-list");
    list.innerHTML = "";
    state.waypoints.forEach((wp, index) => {
      const card = document.createElement("article");
      card.className = "waypoint-card";
      if (wp.id === state.selectedWaypointId) {
        card.classList.add("selected");
      }

      const header = document.createElement("header");
      header.innerHTML = `<span>${index + 1}. ${waypointTypes[wp.type]?.label ?? "ウェイポイント"}</span>`;
      const altitudeDisplay = document.createElement("span");
      altitudeDisplay.textContent = `${wp.altitude.toFixed(1)} m`;
      header.appendChild(altitudeDisplay);

      const meta = document.createElement("div");
      meta.className = "waypoint-meta";
      meta.innerHTML = `
        <span>緯度: ${wp.lat.toFixed(5)}</span>
        <span>経度: ${wp.lon.toFixed(5)}</span>
      `;

      const altitudeRow = document.createElement("div");
      altitudeRow.className = "waypoint-altitude";
      const altitudeLabel = document.createElement("label");
      altitudeLabel.textContent = "高度 (m)";
      altitudeLabel.setAttribute("for", `altitude-${wp.id}`);
      const altitudeInput = document.createElement("input");
      altitudeInput.id = `altitude-${wp.id}`;
      altitudeInput.type = "number";
      altitudeInput.value = wp.altitude;
      altitudeInput.step = "0.1";
      altitudeInput.addEventListener("change", () => {
        const newValue = parseFloat(altitudeInput.value);
        if (Number.isFinite(newValue)) {
          wp.altitude = newValue;
          refreshRoute();
          updateWaypointList();
          updateProfile();
        }
      });
      altitudeRow.appendChild(altitudeLabel);
      altitudeRow.appendChild(altitudeInput);

      const actions = document.createElement("div");
      actions.className = "card-actions";
      const upButton = document.createElement("button");
      upButton.textContent = "▲";
      upButton.title = "上へ移動";
      upButton.disabled = index === 0;
      upButton.addEventListener("click", (event) => {
        event.stopPropagation();
        if (index === 0) return;
        swapWaypoints(index, index - 1);
      });

      const downButton = document.createElement("button");
      downButton.textContent = "▼";
      downButton.title = "下へ移動";
      downButton.disabled = index === state.waypoints.length - 1;
      downButton.addEventListener("click", (event) => {
        event.stopPropagation();
        if (index === state.waypoints.length - 1) return;
        swapWaypoints(index, index + 1);
      });

      const removeButton = document.createElement("button");
      removeButton.textContent = "削除";
      removeButton.title = "ウェイポイントを削除";
      removeButton.addEventListener("click", (event) => {
        event.stopPropagation();
        removeWaypoint(index);
      });

      actions.appendChild(upButton);
      actions.appendChild(downButton);
      actions.appendChild(removeButton);

      card.appendChild(header);
      card.appendChild(meta);
      card.appendChild(altitudeRow);
      card.appendChild(actions);

      card.addEventListener("click", () => {
        selectWaypoint(wp.id);
        if (state.mapReady && wp.marker) {
          state.map.flyTo({ center: [wp.lon, wp.lat], zoom: Math.max(state.map.getZoom(), 12) });
        }
      });

      list.appendChild(card);
    });
  }

  function swapWaypoints(i, j) {
    const temp = state.waypoints[i];
    state.waypoints[i] = state.waypoints[j];
    state.waypoints[j] = temp;
    refreshRoute();
    updateWaypointList();
    updateProfile();
  }

  function removeWaypoint(index) {
    const [removed] = state.waypoints.splice(index, 1);
    if (removed?.marker) {
      removed.marker.remove();
    }
    if (state.selectedWaypointId === removed?.id) {
      state.selectedWaypointId = null;
    }
    refreshRoute();
    updateWaypointList();
    updateMarkerSelection();
    updateProfile();
  }

  function clearWaypoints() {
    state.waypoints.forEach((wp) => {
      wp.marker?.remove();
    });
    state.waypoints = [];
    state.selectedWaypointId = null;
    refreshRoute();
    updateWaypointList();
    updateMarkerSelection();
    updateProfile();
  }

  function loadPlan(plan) {
    clearWaypoints();
    const items = plan?.mission?.items ?? [];
    const waypoints = [];
    items.forEach((item) => {
      if (item.type !== "SimpleItem") return;
      const type = resolveWaypointType(item);
      const lat = item.params?.[4];
      const lon = item.params?.[5];
      const alt = item.params?.[6];
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
      waypoints.push({ type, lat, lon, altitude: Number.isFinite(alt) ? alt : 30 });
    });

    waypoints.forEach((wp) => addWaypoint(wp.type, wp.lat, wp.lon, wp.altitude));
    fitMapToWaypoints();
  }

  function resolveWaypointType(item) {
    switch (item.command) {
      case 84:
        return "TAKEOFF";
      case 85:
        return "LAND";
      case 3000:
        return item.params?.[0] === 4 ? "TRANSITION_TO_FW" : "TRANSITION_TO_MC";
      case 16:
      default:
        return "WAYPOINT";
    }
  }

  function fitMapToWaypoints() {
    if (!state.mapReady || state.waypoints.length === 0) return;
    const bounds = new maplibregl.LngLatBounds();
    state.waypoints.forEach((wp) => bounds.extend([wp.lon, wp.lat]));
    state.map.fitBounds(bounds, { padding: 60, duration: 800 });
  }

  function savePlanToFile() {
    if (!state.waypoints.length) {
      validationStatus().textContent = "ウェイポイントがありません。";
      return;
    }
    const plan = buildPlan();
    if (!state.validator(plan)) {
      const message = state.ajv.errorsText(state.validator.errors, { separator: "\n" });
      validationStatus().textContent = `保存エラー: ${message}`;
      return;
    }
    const blob = new Blob([JSON.stringify(plan, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `flight-${new Date().toISOString().slice(0, 10)}.plan`;
    anchor.click();
    URL.revokeObjectURL(url);
    validationStatus().textContent = "プランをエクスポートしました。";
  }

  function buildPlan() {
    const items = state.waypoints.map((wp, index) => buildSimpleItem(wp, index + 1));
    const plannedHome = state.waypoints.length ? [
      state.waypoints[0].lat,
      state.waypoints[0].lon,
      state.waypoints[0].altitude
    ] : undefined;

    return {
      ...defaultPlanEnvelope,
      mission: {
        version: 2,
        plannedHomePosition: plannedHome,
        items
      }
    };
  }

  function buildSimpleItem(waypoint, doJumpId) {
    const baseParams = [0, 0, 0, 0, waypoint.lat, waypoint.lon, waypoint.altitude];
    const type = waypoint.type;
    if (type === "TRANSITION_TO_FW" || type === "TRANSITION_TO_MC") {
      baseParams[0] = waypointTypes[type].transitionState;
    }
    return {
      type: "SimpleItem",
      doJumpId,
      autoContinue: true,
      command: waypointTypes[type].command,
      frame: 3,
      params: baseParams,
      Altitude: waypoint.altitude,
      AltitudeMode: 1,
      AMSLAltAboveTerrain: null
    };
  }

  function emptyRoute() {
    return { type: "FeatureCollection", features: [] };
  }

  async function updateProfile() {
    const placeholder = document.getElementById("profile-empty");
    if (state.waypoints.length < 2) {
      placeholder.hidden = false;
      state.elevationChart.data.labels = [];
      state.elevationChart.data.datasets[0].data = [];
      state.elevationChart.data.datasets[1].data = [];
      state.elevationChart.update();
      return;
    }
    placeholder.hidden = true;
    const samples = buildSamplePoints(state.waypoints);
    const elevations = await Promise.all(samples.map(async (sample) => {
      try {
        const elevation = await getElevation(sample.lat, sample.lon);
        return {
          ...sample,
          ground: elevation
        };
      } catch (error) {
        console.warn("Elevation fetch failed", error);
        return {
          ...sample,
          ground: null
        };
      }
    }));

    const labels = elevations.map((s) => (s.distance / 1000).toFixed(2));
    const groundData = elevations.map((s) => (Number.isFinite(s.ground) ? s.ground : null));
    const flightData = elevations.map((s) => s.flightAltitude);

    state.elevationChart.data.labels = labels;
    state.elevationChart.data.datasets[0].data = groundData;
    state.elevationChart.data.datasets[1].data = flightData;
    state.elevationChart.update();
  }

  function buildSamplePoints(waypoints) {
    const samples = [];
    let cumulativeDistance = 0;
    for (let i = 0; i < waypoints.length - 1; i += 1) {
      const start = waypoints[i];
      const end = waypoints[i + 1];
      const segmentDistance = haversineDistance(start.lat, start.lon, end.lat, end.lon);
      const steps = Math.max(2, Math.ceil(segmentDistance / 200));
      const startStep = i === 0 ? 0 : 1;
      for (let j = startStep; j <= steps; j += 1) {
        const t = j / steps;
        const point = interpolateWaypoint(start, end, t);
        samples.push({
          ...point,
          distance: cumulativeDistance + segmentDistance * t
        });
      }
      cumulativeDistance += segmentDistance;
    }
    return samples;
  }

  function interpolateWaypoint(start, end, t) {
    return {
      lat: start.lat + (end.lat - start.lat) * t,
      lon: start.lon + (end.lon - start.lon) * t,
      flightAltitude: start.altitude + (end.altitude - start.altitude) * t
    };
  }

  function haversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  async function getElevation(lat, lon) {
    const tileZoom = 14;
    const tileInfo = getTileIndices(lat, lon, tileZoom);
    const key = `${tileZoom}/${tileInfo.x}/${tileInfo.y}`;
    if (!state.elevationTileCache.has(key)) {
      const tile = await fetchElevationTile(tileZoom, tileInfo.x, tileInfo.y);
      state.elevationTileCache.set(key, tile);
    }
    const tile = state.elevationTileCache.get(key);
    if (!tile) return null;
    const { data, width, height } = tile;
    const pixelX = Math.min(width - 1, Math.max(0, Math.floor(tileInfo.pixelX)));
    const pixelY = Math.min(height - 1, Math.max(0, Math.floor(tileInfo.pixelY)));
    const index = (pixelY * width + pixelX) * 4;
    const r = data[index];
    const g = data[index + 1];
    const b = data[index + 2];
    const value = r * 65536 + g * 256 + b;
    if (value === 0 || value === 16777215 || value >= 8388608) {
      return null;
    }
    return value * 0.01 - 1000;
  }

  function getTileIndices(lat, lon, zoom) {
    const tileCount = 2 ** zoom;
    const radLat = (lat * Math.PI) / 180;
    const x = ((lon + 180) / 360) * tileCount;
    const y = (1 - Math.log(Math.tan(radLat) + 1 / Math.cos(radLat)) / Math.PI) / 2 * tileCount;
    const tileX = Math.floor(x);
    const tileY = Math.floor(y);
    const pixelX = (x - tileX) * 256;
    const pixelY = (y - tileY) * 256;
    return { x: tileX, y: tileY, pixelX, pixelY };
  }

  async function fetchElevationTile(z, x, y) {
    const url = `https://cyberjapandata.gsi.go.jp/xyz/dem_png/${z}/${x}/${y}.png`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`タイルの取得に失敗しました (${response.status})`);
    }
    const blob = await response.blob();
    const { data, width, height } = await rasterizeBlob(blob);
    return { data, width, height };
  }

  async function rasterizeBlob(blob) {
    if (typeof createImageBitmap === "function") {
      const bitmap = await createImageBitmap(blob);
      const canvas = document.createElement("canvas");
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const context = canvas.getContext("2d");
      context.drawImage(bitmap, 0, 0);
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      return { data: imageData.data, width: canvas.width, height: canvas.height };
    }
    const image = await blobToImage(blob);
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0);
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    return { data: imageData.data, width: canvas.width, height: canvas.height };
  }

  function blobToImage(blob) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(blob);
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.onload = () => {
        URL.revokeObjectURL(url);
        resolve(image);
      };
      image.onerror = (error) => {
        URL.revokeObjectURL(url);
        reject(error);
      };
      image.src = url;
    });
  }
})();
