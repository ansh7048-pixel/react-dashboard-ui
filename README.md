# React Dashboard UI - Practice Project

> Academic / practice project for learning React components and dashboard layout. Not production software.

## Overview
A dashboard interface starter with KPI stat cards and a reusable component structure, using sample data that can later be replaced by API responses.

## Problem
Admin dashboards must present key numbers clearly at a glance. This project practises component design, layout and data-driven rendering in React.

## Features
- Sidebar and top-bar layout concept
- KPI stat cards (users, orders, revenue, alerts)
- Reusable StatCard component rendered from a data array
- Recent-activity section concept
- Responsive grid layout

## Tech stack
React, JavaScript, CSS, Vite (recommended setup)

## Architecture
Dashboard.jsx composes StatCard components from a stats array. Keeping data separate from presentation makes it easy to swap sample data for fetch() calls to a FastAPI/Node backend.

## Setup
1. Create a Vite React app: npm create vite@latest dashboard -- --template react
2. Copy Dashboard.jsx into src/ and render it from App.jsx.
3. Run: npm install, then npm run dev.

## Future scope
- Charts with Recharts, dark/light theme toggle
- Live data from a REST API with loading/error states
- Routing, authentication pages and role-based views
