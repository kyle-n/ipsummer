# OpenTelemetry Integration

This project includes OpenTelemetry for tracking user interactions and application telemetry.

## Features

- **Client-side tracing** using OpenTelemetry Web SDK
- **Event tracking** for user interactions (e.g., Deploy Now button clicks)
- **Console output** for development (traces appear in browser console)

## How It Works

1. **Initialization**: OpenTelemetry is initialized when the app loads via the `TelemetryProvider` component in `layout.tsx`
2. **Event Logging**: User interactions are logged using the `logEvent` function from `telemetry.ts`
3. **Current Events Tracked**:
   - `deploy_now_clicked`: Fires when user clicks the "Deploy Now" button

## Viewing Traces

In development, traces are exported to the browser console using `ConsoleSpanExporter`. Open your browser's Developer Tools Console to see the telemetry data.

## Production Configuration

For production, you'll want to replace the `ConsoleSpanExporter` in `app/telemetry.ts` with an OTLP exporter:

```typescript
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";

const exporter = new OTLPTraceExporter({
  url: "https://your-collector-endpoint/v1/traces",
  headers: {
    // Add any required authentication headers
  },
});
```

### Supported Backends

- **Jaeger**: Open-source distributed tracing
- **Zipkin**: Distributed tracing system
- **Honeycomb**: Observability platform
- **New Relic**: Application performance monitoring
- **Datadog**: Monitoring and analytics
- **Any OTLP-compatible collector**

## Adding New Events

To track additional user interactions:

```typescript
import { logEvent } from "./telemetry";

// Example: Track a button click
const handleClick = () => {
  logEvent("button_clicked", {
    buttonName: "submit",
    timestamp: Date.now(),
  });
};
```

## Dependencies

- `@opentelemetry/api`
- `@opentelemetry/sdk-trace-web`
- `@opentelemetry/context-zone`
- `@opentelemetry/exporter-trace-otlp-http` (for production)
