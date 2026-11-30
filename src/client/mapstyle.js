const src = 'openmaptiles';
const road = (id, classes, color, w) => ({ id, type: 'line', source: src, 'source-layer': 'transportation', filter: ['in', ['get', 'class'], ['literal', classes]], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': color, 'line-width': ['interpolate', ['exponential', 1.5], ['zoom'], 9, w * .25, 13, w, 18, w * 9] } });
const text = (id, layer, size, min, extra) => ({ id, type: 'symbol', source: src, 'source-layer': layer, minzoom: min, layout: { 'text-field': ['get', 'name'], 'text-font': ['Noto Sans Regular'], 'text-size': size, ...extra }, paint: { 'text-color': '#4d5244', 'text-halo-color': '#e9dfc4', 'text-halo-width': 1.4 } });
export const mapStyle = {
  version: 8, glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: { [src]: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } },
  layers: [
    { id: 'land', type: 'background', paint: { 'background-color': '#e6dabb' } },
    { id: 'park', type: 'fill', source: src, 'source-layer': 'park', paint: { 'fill-color': '#cdcf9f' } },
    { id: 'wood', type: 'fill', source: src, 'source-layer': 'landcover', filter: ['in', ['get', 'class'], ['literal', ['wood', 'grass']]], paint: { 'fill-color': '#cdcf9f', 'fill-opacity': .7 } },
    { id: 'water', type: 'fill', source: src, 'source-layer': 'water', paint: { 'fill-color': '#a3bab4', 'fill-outline-color': ['step', ['zoom'], '#a3bab4', 6, '#5d756f'] } },
    { id: 'building', type: 'fill', source: src, 'source-layer': 'building', minzoom: 13, paint: { 'fill-color': '#d3c193', 'fill-outline-color': '#ad986a' } },
    road('minor', ['minor', 'service'], '#c8b88d', .8), road('mid', ['secondary', 'tertiary'], '#a8966b', 1.2), road('major', ['primary', 'trunk', 'motorway'], '#8c7850', 1.8),
    text('street', 'transportation_name', 12, 13, { 'symbol-placement': 'line' }), text('place', 'place', 14, 8, {}),
  ],
};
