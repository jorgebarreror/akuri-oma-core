# Calendar

## What it is

A **shared scheduling system** that lets users create, view, and manage events — appointments, showings, inspections, and meetings. It aggregates events from multiple sources and provides a unified view.

## What it does

- **Event CRUD**: Create, read, update, and delete calendar events
- **Calendar Aggregation**: Combine events from different modules (appointments, tasks, deadlines)
- **User Settings**: Per-user calendar preferences (timezone, default view)
- **Responsive Views**: Desktop grid, tablet, and mobile agenda layouts

## How it's implemented

1. **CalendarController** handles event CRUD endpoints
2. **CalendarEventEntity** stores events with title, start/end times, attendees, and metadata
3. **CalendarUserSettingsEntity** stores per-user preferences
4. **CalendarAggregatorService** combines events from multiple sources into a unified feed
5. Frontend provides responsive views: desktop grid, tablet sidebar, mobile agenda

## Why it matters

- **Productivity**: Users see all their commitments in one place
- **Coordination**: Team members can see each other's availability
- **Integration**: Events from different modules (inspections, closings, meetings) appear together
- **Accessibility**: Responsive design works on any device

## Technical reasons

- Aggregation service decouples the calendar from specific event sources
- User settings entity allows per-user customization without global configuration
- The calendar module is independent — other modules create events through ports
