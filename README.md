# Sadak Alert

Low-cost, real-time traffic management during sudden road condition changes.

## Problem

Heavy rain, waterlogging, accidents, road blockages and construction change road conditions suddenly. This causes congestion and delays. Affordable real-time monitoring is not available, so disruptions are detected late, commuters are not updated on time, and traffic authorities struggle to decide quickly.

## Solution

Sadak Alert uses commuters' phones as sensors instead of expensive cameras or hardware.

1. **Report:** a commuter taps a road on the map and reports waterlogging, an accident, a blockage or construction.
2. **Verify:** a report becomes verified once 3 people confirm it, which filters out false reports.
3. **Re-route:** each report changes the cost of that road, and the best route is recalculated instantly using Dijkstra's algorithm.
4. **Act:** the authority dashboard shows active reports, lets officials confirm them, send alerts to commuters, and mark roads cleared.

## Features

- Interactive road map (schematic map of central Dehradun)
- Best-route finder with time saved compared with the usual route
- Crowd verification (3 confirmations)
- Authority dashboard with alerts and statistics
- "Simulate heavy rain" button for demos
- Light and dark mode, works on mobile

## Run it

Open `index.html` in any browser. No install or build step is needed.

## Tech

HTML, CSS and vanilla JavaScript in a single file. Route calculation uses Dijkstra's algorithm on a road graph.

## Limitations and next steps

This is a frontend prototype. Reports are kept in the browser only. Planned next steps:

- Real GPS location and live map tiles
- A database (for example Firebase or Supabase) so all users share one live map
- SMS and push alerts
- Rainfall and weather data to predict waterlogging
